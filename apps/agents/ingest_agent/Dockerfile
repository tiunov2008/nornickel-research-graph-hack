FROM python:3.13-slim

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

WORKDIR /app

COPY apps/agents/ingest_agent/requirements.txt ./ingest_agent/requirements.txt
RUN pip install --no-cache-dir -r ingest_agent/requirements.txt

COPY apps/agents/ingest_agent ./apps/agents/ingest_agent
COPY apps/agents/shared ./apps/agents/shared

# Mirror the repository layout under /app/apps so that production code
# (which uses `from apps.agents.ingest_agent...` imports everywhere) can
# resolve the package from the container's WORKDIR without rewriting
# every import site.
COPY apps/agents/ingest_agent ./ingest_agent
COPY apps/agents/shared ./shared

EXPOSE 8000

CMD ["python", "-m", "ingest_agent.main"]
