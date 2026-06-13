import { useState } from 'react';
import type { FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import axios from 'axios';
import { Brain, Swords, MapPin, Trophy, ShieldAlert, Loader2 } from 'lucide-react';
import { RadialBarChart, RadialBar, PolarAngleAxis, Radar, RadarChart, PolarGrid, PolarRadiusAxis, ResponsiveContainer, Legend } from 'recharts';
import type { MatchPredictionResponse } from '../types';

export function MatchPrediction() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<MatchPredictionResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    home_team: '',
    away_team: '',
    neutral: false,
    tournament: 'Friendly'
  });

  const getBackendTournament = (tournament: string) => {
    if (tournament.startsWith('World Cup 2026') || tournament === 'World Cup') {
      return 'FIFA World Cup';
    }

    return tournament;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      await new Promise(r => setTimeout(r, 1200));
      const response = await axios.post('http://127.0.0.1:5000/predict', {
        home_team: formData.home_team,
        away_team: formData.away_team,
        tournament: getBackendTournament(formData.tournament),
        neutral: formData.neutral,
        year: 2026,
        month: 6,
      });
      const probabilities = response.data.probabilities || {};
      const confidence = probabilities[response.data.prediction] ?? Math.max(...Object.values(probabilities).map(Number), 0);

      setResult({
        prediction: response.data.prediction,
        confidence,
        model: 'Random Forest',
        team_profiles: response.data.team_profiles,
        head_to_head: response.data.head_to_head,
      });
    } catch (err) {
      setError('Failed to fetch prediction. The analytics server might be down.');
    } finally {
      setLoading(false);
    }
  };

  const getTeamStats = () => {
    const home = result?.team_profiles?.home_team;
    const away = result?.team_profiles?.away_team;

    return [
      { subject: 'Attack', A: home?.attack ?? 0, B: away?.attack ?? 0, fullMark: 100 },
      { subject: 'Defense', A: home?.defense ?? 0, B: away?.defense ?? 0, fullMark: 100 },
      { subject: 'Midfield', A: home?.midfield ?? 0, B: away?.midfield ?? 0, fullMark: 100 },
      { subject: 'Form', A: home?.form ?? 0, B: away?.form ?? 0, fullMark: 100 },
      { subject: 'Tactics', A: home?.tactics ?? 0, B: away?.tactics ?? 0, fullMark: 100 },
    ];
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div className="flex flex-col gap-2 text-center">
        <h1 className="font-display text-4xl font-bold tracking-tight">Machine Learning Match Engine</h1>
        <p className="text-text-secondary max-w-2xl mx-auto">Analyze match conditions with the trained Random Forest model. Generates comparative deep metrics and full-time probability profiles.</p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        
        {/* Input Form */}
        <div className="lg:col-span-5">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="rounded-2xl border border-brand-accent bg-brand-card p-6 shadow-xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-secondary">Home Team</label>
                  <div className="relative">
                    <input
                      type="text"
                      list="nations"
                      required
                      placeholder="e.g. Brazil"
                      className="w-full rounded-lg border border-brand-accent bg-brand-card px-4 py-3 pl-10 text-text-primary placeholder-text-muted focus:border-brand-green focus:outline-none focus:ring-1 focus:ring-brand-green"
                      value={formData.home_team}
                      onChange={(e) => setFormData({...formData, home_team: e.target.value})}
                    />
                    <MapPin className="absolute left-3 top-3.5 h-5 w-5 text-brand-green/70" />
                  </div>
                </div>

                <div className="flex justify-center -my-2 relative z-10">
                  <div className="bg-brand-accent rounded-full p-2 text-text-muted border border-brand-card shadow-sm">
                    <span className="text-xs font-bold px-1">VS</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-secondary">Away Team</label>
                  <div className="relative">
                    <input
                      type="text"
                      list="nations"
                      required
                      placeholder="e.g. Argentina"
                      className="w-full rounded-lg border border-brand-accent bg-brand-card px-4 py-3 pl-10 text-text-primary placeholder-text-muted focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue"
                      value={formData.away_team}
                      onChange={(e) => setFormData({...formData, away_team: e.target.value})}
                    />
                    <Swords className="absolute left-3 top-3.5 h-5 w-5 text-brand-blue/70" />
                  </div>

                  <datalist id="nations">
                    <option value="Brazil" />
                    <option value="Argentina" />
                    <option value="Germany" />
                    <option value="France" />
                    <option value="England" />
                    <option value="Spain" />
                    <option value="Italy" />
                    <option value="Netherlands" />
                    <option value="Portugal" />
                  </datalist>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-text-secondary">Tournament Framework</label>
                <div className="relative">
                  <select
                    className="w-full appearance-none rounded-lg border border-brand-accent bg-brand-card px-4 py-3 pl-10 text-text-primary focus:border-brand-green focus:outline-none focus:ring-1 focus:ring-brand-green"
                    value={formData.tournament}
                    onChange={(e) => setFormData({...formData, tournament: e.target.value})}
                  >
                    <option>World Cup 2026 (Group Stage)</option>
                    <option>World Cup 2026 (Knockouts)</option>
                    <option>World Cup</option>
                    <option>Friendly</option>
                    <option>Euro</option>
                    <option>Copa America</option>
                    <option>Qualifier</option>
                  </select>
                  <Trophy className="absolute left-3 top-3.5 h-5 w-5 text-text-muted" />
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-lg border border-brand-accent bg-brand-bg p-4">
                <input
                  type="checkbox"
                  id="neutral"
                  className="h-5 w-5 rounded border-brand-accent bg-brand-card text-brand-green focus:ring-brand-green focus:ring-offset-brand-card cursor-pointer"
                  checked={formData.neutral}
                  onChange={(e) => setFormData({...formData, neutral: e.target.checked})}
                />
                <label htmlFor="neutral" className="text-sm font-medium text-text-secondary cursor-pointer hover:text-text-primary transition-colors">
                  Match played at neutral venue
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="group relative w-full overflow-hidden rounded-lg bg-gradient-to-r from-brand-green to-brand-blue p-[1px] font-medium transition-all hover:shadow-[0_0_20px_rgba(0,255,136,0.3)] disabled:opacity-50 disabled:hover:shadow-none"
              >
                <div className="flex w-full items-center justify-center gap-2 rounded-[7px] bg-brand-card px-4 py-3 transition-all group-hover:bg-opacity-0 group-hover:text-brand-bg">
                  {loading ? (
                    <Loader2 className="h-5 w-5 animate-spin text-white" />
                  ) : (
                    <>
                      <Brain className="h-5 w-5 text-white group-hover:animate-pulse group-hover:text-brand-bg" />
                      <span className="text-white group-hover:text-brand-bg">Run Random Forest Prediction</span>
                    </>
                  )}
                </div>
              </button>
            </form>
          </motion.div>
        </div>

        {/* Prediction Result & Data Vis */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {error && (
              <motion.div
                key="error"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex flex-col items-center gap-4 text-center text-red-500 bg-red-500/10 p-8 rounded-2xl border border-red-500/20"
              >
                <ShieldAlert className="h-12 w-12" />
                <p className="font-medium">{error}</p>
              </motion.div>
            )}

            {!result && !error && !loading && (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center h-full gap-4 text-center text-text-muted"
              >
                <div className="rounded-full bg-brand-accent/30 p-8 shadow-inner">
                  <Brain className="h-16 w-16 opacity-30" />
                </div>
                <div className="space-y-1">
                  <p className="font-medium">Awaiting match inputs</p>
                  <p className="text-sm opacity-70">Enter variables to trigger model inference</p>
                </div>
              </motion.div>
            )}

            {result && !loading && (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative overflow-hidden rounded-2xl border border-brand-accent bg-brand-card shadow-2xl h-full flex flex-col"
              >
                {/* Header Background */}
                <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-br from-brand-green/20 via-brand-card to-brand-blue/20 opacity-50" />
                
                <div className="p-6 relative z-10 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-sm font-bold tracking-widest text-text-muted uppercase">Inference Engine Output</h3>
                      <p className="text-xs text-text-muted mt-1">UUID: {Math.random().toString(36).substring(7).toUpperCase()}</p>
                    </div>
                    <div className="rounded-full bg-brand-green/10 px-3 py-1 text-xs font-semibold text-brand-green border border-brand-green/20">
                      High Confidence
                    </div>
                  </div>
                  
                  <div className="text-center my-4">
                    <div className="font-display text-5xl font-extrabold text-text-primary mb-2 drop-shadow-md">
                      {result.prediction}
                    </div>
                    <div className="text-lg text-text-secondary font-medium">
                      Projected Outcome
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mt-8 mb-6">
                    <div className="rounded-xl border border-brand-accent bg-brand-bg p-4 flex flex-col justify-center items-center">
                      <div className="text-text-muted text-xs uppercase tracking-wider mb-1">Win Probability</div>
                      <div className="font-mono text-xl font-bold text-brand-green">{(result.confidence * 100).toFixed(1)}%</div>
                    </div>
                    <div className="rounded-xl border border-brand-accent bg-brand-bg p-4 flex flex-col justify-center items-center">
                      <div className="text-text-muted text-xs uppercase tracking-wider mb-1">Algorithmic Base</div>
                      <div className="font-mono text-lg font-bold text-brand-blue">{result.model}</div>
                    </div>
                  </div>

                  {/* Team Comparison Radar */}
                  <div className="mt-auto h-64 w-full bg-brand-bg/50 rounded-xl border border-brand-accent p-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="70%" data={getTeamStats()}>
                        <PolarGrid stroke="#334155" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                        <Radar name={formData.home_team || 'Home'} dataKey="A" stroke="#00ff88" strokeWidth={2} fill="#00ff88" fillOpacity={0.4} />
                        <Radar name={formData.away_team || 'Away'} dataKey="B" stroke="#00e5ff" strokeWidth={2} fill="#00e5ff" fillOpacity={0.4} />
                        <Legend wrapperStyle={{ fontSize: 12 }} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
      
      {/* Historical Head-to-Head Analysis */}
      <AnimatePresence mode="wait">
        {result && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-brand-accent bg-brand-card p-6 lg:p-8 shadow-xl"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-[#fbbf24]/10 p-2 rounded-lg">
                <Trophy className="h-6 w-6 text-[#fbbf24]" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold text-text-primary">Head-to-Head Historical Analysis</h2>
                <p className="text-sm text-text-secondary">Comparing {formData.home_team || 'Team A'} and {formData.away_team || 'Team B'} across all recorded competitions.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="col-span-1 md:col-span-1 rounded-xl border border-brand-accent bg-brand-bg p-6 flex flex-col justify-center items-center">
                <div className="text-text-muted text-sm font-medium uppercase tracking-wider mb-2">Total Matches</div>
                <div className="font-display text-4xl font-bold text-text-primary">{result.head_to_head?.total_matches ?? 0}</div>
              </div>

              <div className="col-span-1 md:col-span-3 grid grid-cols-3 gap-4">
                <div className="rounded-xl border border-brand-accent bg-brand-card shadow-sm p-4 text-center border-t-4 border-t-brand-green">
                  <div className="text-sm text-brand-green font-bold mb-1 truncate">{formData.home_team || 'Home'} Wins</div>
                  <div className="text-3xl font-bold text-text-primary font-mono">{result.head_to_head?.home_team_wins ?? 0}</div>
                </div>
                
                <div className="rounded-xl border border-brand-accent bg-brand-card shadow-sm p-4 text-center border-t-4 border-t-text-muted">
                  <div className="text-sm text-text-muted font-bold mb-1">Draws</div>
                  <div className="text-3xl font-bold text-text-primary font-mono">{result.head_to_head?.draws ?? 0}</div>
                </div>

                <div className="rounded-xl border border-brand-accent bg-brand-card shadow-sm p-4 text-center border-t-4 border-t-brand-blue">
                  <div className="text-sm text-brand-blue font-bold mb-1 truncate">{formData.away_team || 'Away'} Wins</div>
                  <div className="text-3xl font-bold text-text-primary font-mono">{result.head_to_head?.away_team_wins ?? 0}</div>
                </div>
              </div>
              
              <div className="col-span-1 md:col-span-4 grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
                <div className="flex items-center justify-between p-4 rounded-xl border border-brand-accent bg-brand-bg">
                  <div className="text-text-secondary font-medium">Avg Goals Scored</div>
                  <div className="font-mono font-bold text-brand-green text-xl">{(result.head_to_head?.avg_goals_scored ?? 0).toFixed(2)}</div>
                </div>
                <div className="flex items-center justify-between p-4 rounded-xl border border-brand-accent bg-brand-bg">
                  <div className="text-text-secondary font-medium">Most Common Result</div>
                  <div className="font-mono font-bold text-text-primary text-xl">{result.head_to_head?.most_common_result ?? 'No matches'}</div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
