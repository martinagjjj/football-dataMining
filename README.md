# MatchMiner AI: Football Data Mining

MatchMiner AI is a football analytics project that combines data mining, machine learning, association rule mining, and a React dashboard. The backend serves real project artifacts from the local dataset, trained model, and generated result CSV files. The frontend visualizes predictions, association rules, World Cup insights, and statistics.

## Project Structure

```text
football-data-mining/
├── backend/
│   ├── app.py
│   └── requirements.txt
├── datasets/
│   └── results_cleaned.csv
├── frontend/
│   └── matchminer-ai/
├── models/
│   └── random_forest_model.pkl
├── notebooks/
├── results/
│   ├── model_comparison.csv
│   └── apriori/
│       ├── best_association_rules_readable.csv
│       ├── team_statistics.csv
│       ├── top_attacking_teams.csv
│       ├── top_defensive_teams.csv
│       └── worldcup_2026_favorites.csv
└── README.md
```

## What Uses Real Data

The backend loads and serves these real project files:

- `datasets/results_cleaned.csv`
- `models/random_forest_model.pkl`
- `results/model_comparison.csv`
- `results/apriori/best_association_rules_readable.csv`
- `results/apriori/team_statistics.csv`
- `results/apriori/top_attacking_teams.csv`
- `results/apriori/top_defensive_teams.csv`
- `results/apriori/worldcup_2026_favorites.csv`

The prediction page uses the trained Random Forest model and real historical/team statistics from the backend.

## Backend Setup

From the project root:

```bash
cd /Users/martinagj/Desktop/football-data-mining
```

If using the existing virtual environment:

```bash
source venv/bin/activate
pip install -r backend/requirements.txt
```

Or install directly into your current Python environment:

```bash
pip install -r backend/requirements.txt
```

Backend dependencies:

```text
Flask
flask-cors
pandas
scikit-learn
joblib
```

## Run the Backend

From the project root:

```bash
python backend/app.py
```

The backend runs at:

```text
http://127.0.0.1:5000
```

The root URL `/` is not a page. This is expected because the backend is API-only.

## Backend API Endpoints

### Predict Match Result

```http
POST /predict
```

Example:

```bash
curl -X POST http://127.0.0.1:5000/predict \
  -H "Content-Type: application/json" \
  -d '{
    "home_team": "Brazil",
    "away_team": "Germany",
    "tournament": "FIFA World Cup",
    "neutral": true,
    "year": 2026,
    "month": 6
  }'
```

Example response:

```json
{
  "prediction": "Draw",
  "probabilities": {
    "Away Win": 0.29,
    "Draw": 0.38,
    "Home Win": 0.33
  }
}
```

The actual response also includes team profiles and head-to-head statistics used by the frontend.

### Model Metrics

```http
GET /metrics
```

Test:

```bash
curl http://127.0.0.1:5000/metrics
```

### Association Rules

```http
GET /association-rules
```

Test:

```bash
curl http://127.0.0.1:5000/association-rules
```

### Team Statistics

```http
GET /team-statistics
```

Test:

```bash
curl http://127.0.0.1:5000/team-statistics
```

## Frontend Setup

Open a second terminal and run:

```bash
cd /Users/martinagj/Desktop/football-data-mining/frontend/matchminer-ai
npm install
```

If `node_modules` already exists, you can skip `npm install`.

## Run the Frontend

In the frontend directory:

```bash
npm run dev
```

The frontend runs at:

```text
http://localhost:3000
```

Keep both servers running:

- Backend: `http://127.0.0.1:5000`
- Frontend: `http://localhost:3000`

The frontend calls the backend for real predictions and real association rules.

## How to Test the App

### 1. Test Prediction Page

Open:

```text
http://localhost:3000/prediction
```

Use:

```text
Home Team: Brazil
Away Team: Germany
Tournament Framework: World Cup 2026 (Group Stage)
Neutral venue: checked
```

Expected model output based on the current trained model:

```text
Prediction: Draw
Win Probability: 38.0%
```

Expected real historical head-to-head data:

```text
Total Matches: 6
Brazil Wins: 3
Draws: 1
Germany Wins: 2
Avg Goals Scored: 3.83
Most Common Result: 0-1 Away Win
```

### 2. Test Association Rules Page

Open:

```text
http://localhost:3000/rules
```

The table should show real rules such as:

```text
home_advantage, high_scoring -> home_win
home_win, neutral_venue -> high_scoring
home_win -> home_advantage
```

Search examples:

```text
neutral
high_scoring
draw
away_win
```

If you search for old mock terms like `red card`, the table should show no results because that rule is not in the real CSV.

## Troubleshooting

### Backend `Not Found` at `/`

This is normal. Use API routes such as:

```text
http://127.0.0.1:5000/metrics
http://127.0.0.1:5000/association-rules
http://127.0.0.1:5000/team-statistics
```

### `/predict` Shows `Method Not Allowed` in Browser

This is normal. `/predict` accepts `POST`, not browser address-bar `GET` requests. Test it using the frontend, `curl`, Postman, or Thunder Client.

### Frontend Still Shows Old Mock Data

Restart the frontend dev server:

```bash
cd frontend/matchminer-ai
npm run dev
```

Then hard refresh the browser:

```text
Cmd + Shift + R
```

### Frontend Cannot Fetch Backend Data

Make sure the backend is running:

```bash
python backend/app.py
```

Then test:

```bash
curl http://127.0.0.1:5000/metrics
```

If this fails, the frontend cannot reach the backend either.

## Notes

- The trained model expects encoded values for `home_team`, `away_team`, and `tournament`.
- The backend recreates the same `LabelEncoder` mappings from `datasets/results_cleaned.csv`.
- Unknown teams or tournaments return a validation error instead of inventing fake encodings.
- CORS is enabled so the React frontend can call the Flask backend.
