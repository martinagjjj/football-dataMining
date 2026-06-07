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
  team_profiles?: {
    home_team: TeamProfile | null;
    away_team: TeamProfile | null;
  };
  head_to_head?: HeadToHead;
};

export type TeamProfile = {
  team: string;
  attack: number;
  defense: number;
  midfield: number;
  form: number;
  tactics: number;
};

export type HeadToHead = {
  total_matches: number;
  home_team_wins: number;
  away_team_wins: number;
  draws: number;
  avg_goals_scored: number;
  most_common_result: string;
};

export type AssociationRule = {
  antecedents: string;
  consequents: string;
  support: number;
  confidence: number;
  lift: number;
  explanation?: string;
}
