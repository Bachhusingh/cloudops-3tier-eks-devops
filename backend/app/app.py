
import os

import psycopg
from psycopg.rows import dict_row
from flask import Flask, jsonify, request
from prometheus_flask_exporter import PrometheusMetrics

app = Flask(__name__)
metrics = PrometheusMetrics(app)

metrics.info(
    "cloudops_app_info",
    "CloudOps Application Information",
    version="1.0.0"
)

def get_db_connection():
    return psycopg.connect(
        host=os.getenv("DB_HOST", "localhost"),
        dbname=os.getenv("DB_NAME", "cloudops"),
        user=os.getenv("DB_USER", "cloudops"),
        password=os.getenv("DB_PASSWORD", "cloudops123"),
        port=os.getenv("DB_PORT", "5432"),
        row_factory=dict_row
    )


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "CloudOps Task Manager API",
        "status": "running"
    })


@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "healthy"}), 200


@app.route("/api/tasks", methods=["GET"])
def get_tasks():
    with get_db_connection() as conn:
        with conn.cursor() as cursor:
            cursor.execute(
                "SELECT * FROM tasks ORDER BY id"
            )
            tasks = cursor.fetchall()

    return jsonify(tasks), 200


@app.route("/api/tasks", methods=["POST"])
def create_task():
    data = request.get_json()

    if not data or not data.get("title"):
        return jsonify({"error": "Task title is required"}), 400

    with get_db_connection() as conn:
        with conn.cursor() as cursor:
            cursor.execute(
                """
                INSERT INTO tasks (title, description)
                VALUES (%s, %s)
                RETURNING *
                """,
                (data["title"], data.get("description", ""))
            )
            task = cursor.fetchone()

    return jsonify(task), 201

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=False)
