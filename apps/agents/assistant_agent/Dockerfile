FROM python:3.13-slim

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

WORKDIR /app

COPY apps/agents/assistant_agent/requirements.txt ./assistant_agent/requirements.txt
RUN pip install --no-cache-dir -r assistant_agent/requirements.txt

COPY apps/agents/assistant_agent ./assistant_agent
COPY apps/agents/shared ./shared

EXPOSE 8067

CMD ["python", "-m", "assistant_agent.app.main"]
