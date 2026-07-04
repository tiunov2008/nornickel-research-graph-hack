"""Assistant-agent loop: a tool-using chat agent over the shared OpenAI LLM client.

The agent issues iterative ``chat.completions.create`` calls with OpenAI
function-calling (``tools=...``); each ``tool_call`` is dispatched to the
matching GraphQL-backed tool registered below. The conversation ends as
soon as the assistant replies with a plain text answer, which is forwarded
to the caller for the Flask layer to render / parse.
"""

from __future__ import annotations

import json
import logging
from pathlib import Path
from typing import Any

from assistant_agent.app.tools.find_experiments import (
    experiment_search,
    experiment_search_desc,
)
from assistant_agent.app.tools.get_entity_graph import (
    get_entity_by_id,
    get_entity_by_id_desc,
    get_entity_relations,
    get_entity_relations_desc,
)
from assistant_agent.app.tools.search_entities import (
    graph_search,
    graph_search_desc,
)
from assistant_agent.llm_client import build_llm_client
from assistant_agent.logging_config import (
    configure_logging,
    get_logger,
    log_event,
    preview,
)


SYSTEM_PROMPT = (
    Path(__file__).resolve().parents[1] / "prompts" / "agent.md"
).read_text(encoding="utf-8").strip()

logger = get_logger("nornickel.assistant_agent.core")


MAX_ITERATIONS = 8


_TOOL_DESCRIPTIONS = (
    graph_search_desc,
    experiment_search_desc,
    get_entity_by_id_desc,
    get_entity_relations_desc,
)


_TOOL_REGISTRY: dict[str, Any] = {
    "graph_search": graph_search,
    "experiment_search": experiment_search,
    "get_entity_by_id": get_entity_by_id,
    "get_entity_relations": get_entity_relations,
}


def _build_openai_tools() -> list[dict[str, Any]]:
    return [
        {
            "type": "function",
            "function": {
                "name": desc["name"],
                "description": desc["description"].strip(),
                "parameters": desc["input_schema"],
            },
        }
        for desc in _TOOL_DESCRIPTIONS
    ]


OPENAI_TOOLS = _build_openai_tools()


def _message_from_assistant(choice: Any) -> dict[str, Any]:
    """Build the assistant message dict OpenAI expects in turn-by-turn loops.

    Includes ``tool_calls`` (if any) so that the following ``tool`` role
    messages line up with ``tool_call_id``.
    """
    message = getattr(choice, "message", None)
    if message is None:
        return {"role": "assistant", "content": ""}

    payload: dict[str, Any] = {"role": "assistant"}

    content = getattr(message, "content", None)
    payload["content"] = content if content is not None else ""

    tool_calls = getattr(message, "tool_calls", None) or []
    if tool_calls:
        payload["tool_calls"] = [
            {
                "id": tool_call.id,
                "type": "function",
                "function": {
                    "name": tool_call.function.name,
                    "arguments": tool_call.function.arguments or "{}",
                },
            }
            for tool_call in tool_calls
        ]

    return payload


def _tool_message(call_id: str, content: str) -> dict[str, Any]:
    return {"role": "tool", "tool_call_id": call_id, "content": content}


def _run_tool(name: str, raw_arguments: str) -> str:
    tool = _TOOL_REGISTRY[name]

    try:
        arguments = json.loads(raw_arguments) if raw_arguments else {}
    except json.JSONDecodeError:
        arguments = {}

    if not isinstance(arguments, dict):
        arguments = {}

    result = tool(**arguments)

    try:
        return json.dumps(result, ensure_ascii=False, default=str)
    except TypeError:
        return str(result)


def run_agent(question: str, request_id: str | None = None) -> str:
    """Run the assistant loop for a single user question.

    Returns the assistant's final text. Callers (Flask route) handle JSON
    extraction and error envelopes.
    """
    client = build_llm_client()

    messages: list[dict[str, Any]] = [
        {"role": "system", "content": SYSTEM_PROMPT},
        {"role": "user", "content": question},
    ]

    for iteration in range(1, MAX_ITERATIONS + 1):
        log_event(
            logger,
            "agent.llm.iteration",
            level=logging.DEBUG,
            request_id=request_id,
            iteration=iteration,
            message_count=len(messages),
        )

        response = client.complete_raw(
            messages=messages,
            tools=OPENAI_TOOLS,
            tool_choice="auto",
        )

        choices = getattr(response, "choices", None) or []
        if not choices:
            log_event(
                logger,
                "agent.llm.no_choice",
                level=logging.ERROR,
                request_id=request_id,
                iteration=iteration,
            )
            return json.dumps(
                {
                    "status": "error",
                    "answer": "Ассистент не вернул ответ от LLM.",
                    "highlightedNodeIds": [],
                    "highlightedEdgeIds": [],
                    "sources": [],
                },
                ensure_ascii=False,
            )

        choice = choices[0]
        finish_reason = getattr(choice, "finish_reason", None)
        assistant_message = _message_from_assistant(choice)
        messages.append(assistant_message)

        tool_calls = assistant_message.get("tool_calls") or []
        if not tool_calls:
            final_text = assistant_message.get("content", "") or ""
            log_event(
                logger,
                "agent.llm.response",
                level=logging.DEBUG,
                request_id=request_id,
                iteration=iteration,
                finish_reason=finish_reason,
                raw_response=preview(final_text),
            )
            return final_text

        for call in tool_calls:
            tool_name = call["function"]["name"]
            tool_input = call["function"]["arguments"]

            log_event(
                logger,
                "agent.tool.call",
                level=logging.DEBUG,
                request_id=request_id,
                iteration=iteration,
                tool_name=tool_name,
                tool_input=preview(tool_input),
            )

            try:
                if tool_name not in _TOOL_REGISTRY:
                    raise ValueError(f"Unknown tool: {tool_name}")
                result_text = _run_tool(tool_name, tool_input)
            except Exception as error:
                log_event(
                    logger,
                    "agent.tool.error",
                    level=logging.ERROR,
                    request_id=request_id,
                    iteration=iteration,
                    tool_name=tool_name,
                    error_type=type(error).__name__,
                    error_message=str(error),
                    exc_info=True,
                )
                raise

            log_event(
                logger,
                "agent.tool.result",
                level=logging.DEBUG,
                request_id=request_id,
                iteration=iteration,
                tool_name=tool_name,
                tool_result=preview(result_text),
            )

            messages.append(_tool_message(call["id"], result_text))

    log_event(
        logger,
        "agent.llm.max_iterations_reached",
        level=logging.ERROR,
        request_id=request_id,
        max_iterations=MAX_ITERATIONS,
    )
    return json.dumps(
        {
            "status": "error",
            "answer": "Агент не смог завершить запрос за отведенное число итераций.",
            "highlightedNodeIds": [],
            "highlightedEdgeIds": [],
            "sources": [],
        },
        ensure_ascii=False,
    )


if __name__ == "__main__":
    configure_logging()
    run_agent(input("Вы: "))
