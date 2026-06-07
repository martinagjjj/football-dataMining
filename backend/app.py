from pathlib import Path

import joblib
import pandas as pd
from flask import Flask, jsonify, request
from flask_cors import CORS
from sklearn.preprocessing import LabelEncoder

BASE_DIR = Path(__file__).resolve().parent.parent
DATASET_PATH = BASE_DIR / "datasets" / "results_cleaned.csv"
MODEL_PATH = BASE_DIR / "models" / "random_forest_model.pkl"
METRICS_PATH = BASE_DIR / "results" / "model_comparison.csv"
ASSOCIATION_RULES_PATH = (
    BASE_DIR / "results" / "apriori" / "best_association_rules_readable.csv"
)
TOP_ATTACKING_TEAMS_PATH = BASE_DIR / "results" / "apriori" / "top_attacking_teams.csv"
TOP_DEFENSIVE_TEAMS_PATH = BASE_DIR / "results" / "apriori" / "top_defensive_teams.csv"
WORLDCUP_2026_FAVORITES_PATH = (
    BASE_DIR / "results" / "apriori" / "worldcup_2026_favorites.csv"
)
TEAM_STATISTICS_PATH = BASE_DIR / "results" / "apriori" / "team_statistics.csv"

FEATURE_COLUMNS = ["home_team", "away_team", "tournament", "neutral", "year", "month"]
ENCODED_COLUMNS = ["home_team", "away_team", "tournament"]
TARGET_LABELS = {
    0: "Away Win",
    1: "Draw",
    2: "Home Win",
}

app = Flask(__name__)
CORS(app)

model = joblib.load(MODEL_PATH)
results_df = pd.read_csv(DATASET_PATH)
team_statistics_df = (
    pd.read_csv(TEAM_STATISTICS_PATH) if TEAM_STATISTICS_PATH.exists() else pd.DataFrame()
)
label_encoders = {}

for column in ENCODED_COLUMNS:
    encoder = LabelEncoder()
    encoder.fit(results_df[column])
    label_encoders[column] = encoder


def read_csv_records(path):
    return pd.read_csv(path).where(pd.notnull, None).to_dict(orient="records")


def encode_category(column, value):
    encoder = label_encoders[column]
    if value not in set(encoder.classes_):
        allowed_values = sorted(encoder.classes_.tolist())
        raise ValueError(
            f"Unknown {column}: {value}. Use one of the values from results_cleaned.csv.",
        )
    return int(encoder.transform([value])[0])


def parse_bool(value):
    if isinstance(value, bool):
        return value
    if isinstance(value, str):
        normalized = value.strip().lower()
        if normalized in {"true", "1", "yes"}:
            return True
        if normalized in {"false", "0", "no"}:
            return False
    raise ValueError("neutral must be a boolean.")


def parse_int_field(payload, field):
    try:
        return int(payload[field])
    except (KeyError, TypeError, ValueError):
        raise ValueError(f"{field} must be provided as an integer.")


def prediction_label(value):
    if isinstance(value, str):
        return value
    return TARGET_LABELS.get(int(value), str(value))


def normalize(value, minimum, maximum):
    if pd.isna(value) or maximum == minimum:
        return 0.0
    return float(max(0, min(100, ((value - minimum) / (maximum - minimum)) * 100)))


def get_team_profile(team):
    if team_statistics_df.empty:
        return None

    matches = team_statistics_df[team_statistics_df["team"] == team]
    if matches.empty:
        return None

    row = matches.iloc[0]
    max_goals_scored = team_statistics_df["avg_goals_scored"].max()
    max_goals_conceded = team_statistics_df["avg_goals_conceded"].max()
    min_goal_difference = team_statistics_df["goal_difference_per_match"].min()
    max_goal_difference = team_statistics_df["goal_difference_per_match"].max()
    max_matches = team_statistics_df["total_matches"].max()

    conceded_score = 100 - normalize(
        row["avg_goals_conceded"],
        0,
        max_goals_conceded,
    )

    return {
        "team": team,
        "attack": normalize(row["avg_goals_scored"], 0, max_goals_scored),
        "defense": float(max(0, min(100, conceded_score))),
        "midfield": normalize(
            row["goal_difference_per_match"],
            min_goal_difference,
            max_goal_difference,
        ),
        "form": float(max(0, min(100, row["win_rate"] * 100))),
        "tactics": normalize(row["total_matches"], 0, max_matches),
    }


def get_head_to_head(home_team, away_team):
    matches = results_df[
        (
            (results_df["home_team"] == home_team)
            & (results_df["away_team"] == away_team)
        )
        | (
            (results_df["home_team"] == away_team)
            & (results_df["away_team"] == home_team)
        )
    ]

    home_wins = matches[
        (
            (matches["home_team"] == home_team)
            & (matches["result"] == "Home Win")
        )
        | (
            (matches["away_team"] == home_team)
            & (matches["result"] == "Away Win")
        )
    ]
    away_wins = matches[
        (
            (matches["home_team"] == away_team)
            & (matches["result"] == "Home Win")
        )
        | (
            (matches["away_team"] == away_team)
            & (matches["result"] == "Away Win")
        )
    ]
    draws = matches[matches["result"] == "Draw"]
    total_matches = int(len(matches))

    if total_matches == 0:
        return {
            "total_matches": 0,
            "home_team_wins": 0,
            "away_team_wins": 0,
            "draws": 0,
            "avg_goals_scored": 0.0,
            "most_common_result": "No matches",
        }

    scorelines = (
        matches["home_score"].astype(int).astype(str)
        + "-"
        + matches["away_score"].astype(int).astype(str)
        + " "
        + matches["result"]
    )

    return {
        "total_matches": total_matches,
        "home_team_wins": int(len(home_wins)),
        "away_team_wins": int(len(away_wins)),
        "draws": int(len(draws)),
        "avg_goals_scored": float(
            (matches["home_score"] + matches["away_score"]).mean()
        ),
        "most_common_result": scorelines.mode().iloc[0],
    }


@app.route("/predict", methods=["POST"])
def predict():
    payload = request.get_json(silent=True) or {}
    missing_fields = [field for field in FEATURE_COLUMNS if field not in payload]
    if missing_fields:
        return jsonify({"error": "Missing required fields.", "fields": missing_fields}), 400

    try:
        home_team = encode_category("home_team", payload["home_team"])
        away_team = encode_category("away_team", payload["away_team"])
        tournament = encode_category("tournament", payload["tournament"])
        neutral = parse_bool(payload["neutral"])
        year = parse_int_field(payload, "year")
        month = parse_int_field(payload, "month")
    except ValueError as exc:
        return jsonify({"error": str(exc)}), 400

    if month < 1 or month > 12:
        return jsonify({"error": "month must be between 1 and 12."}), 400

    features = pd.DataFrame(
        [[home_team, away_team, tournament, neutral, year, month]],
        columns=FEATURE_COLUMNS,
    )

    prediction_raw = model.predict(features)[0]
    prediction = prediction_label(prediction_raw)

    probabilities = {}
    if hasattr(model, "predict_proba"):
        probability_values = model.predict_proba(features)[0]
        probabilities = {
            prediction_label(class_value): float(probability)
            for class_value, probability in zip(model.classes_, probability_values)
        }

    return jsonify(
        {
            "prediction": prediction,
            "probabilities": probabilities,
            "team_profiles": {
                "home_team": get_team_profile(payload["home_team"]),
                "away_team": get_team_profile(payload["away_team"]),
            },
            "head_to_head": get_head_to_head(payload["home_team"], payload["away_team"]),
        }
    )


@app.route("/metrics", methods=["GET"])
def metrics():
    return jsonify({"metrics": read_csv_records(METRICS_PATH)})


@app.route("/association-rules", methods=["GET"])
def association_rules():
    return jsonify({"association_rules": read_csv_records(ASSOCIATION_RULES_PATH)})


@app.route("/team-statistics", methods=["GET"])
def team_statistics():
    response = {
        "top_attacking_teams": read_csv_records(TOP_ATTACKING_TEAMS_PATH),
        "top_defensive_teams": read_csv_records(TOP_DEFENSIVE_TEAMS_PATH),
        "worldcup_2026_favorites": read_csv_records(WORLDCUP_2026_FAVORITES_PATH),
    }

    if TEAM_STATISTICS_PATH.exists():
        response["team_statistics"] = read_csv_records(TEAM_STATISTICS_PATH)

    return jsonify(response)


if __name__ == "__main__":
    app.run(debug=True)
