export type MatchPredictionRequest = {
  home_team: string;
  away_team: string;
  neutral: boolean;
  tournament: string;
};

export type MatchPredictionResponse = {
  prediction: string;
  confidence: number;
  model: string;
};

export type AssociationRule = {
  antecedents: string;
  consequents: string;
  support: number;
  confidence: number;
  lift: number;
}
