from flask import Flask
from flask_cors import CORS

from apps.agents.ingest_agent.api.routes import ingest_bp
from apps.agents.shared.logging_config import configure_logging


def create_app() -> Flask:
    configure_logging()

    app = Flask(__name__)
    # CORS for browser uploads from the Next.js web app on :3067.
    # Only the upload route is exposed to be conservative; we can broaden
    # this when more browser-driven tooling ships.
    CORS(
        app,
        resources={r"/ingest/*": {"origins": ["http://localhost:3067"]}},
        supports_credentials=False,
    )
    app.register_blueprint(ingest_bp)

    @app.get("/health")
    def health():
        return {"status": "ok"}

    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000, debug=True)
