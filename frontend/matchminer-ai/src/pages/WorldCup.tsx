import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Sparkles, Activity, ShieldAlert, BarChart3, Globe, Target, Flame, Shield, Footprints, Network } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell, ScatterChart, Scatter, ZAxis } from 'recharts';

type AnalyticsData = {
  favorites: any[];
  attackingTeams: any[];
  defensiveTeams: any[];
  goldenBoot: any[];
};

type SimulationResult = {
  champion: string;
  probabilities: { name: string; chance: number; color: string }[];
  logs: string[];
  bracket: {
    quarterFinals: string[];
    semiFinals: string[];
    final: string[];
  };
};

export function WorldCup() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loadingAnalytics, setLoadingAnalytics] = useState(true);

  const [isSimulating, setIsSimulating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<SimulationResult | null>(null);

  useEffect(() => {
    axios.get('/api/worldcup/analytics').then(res => {
      setData(res.data);
      setLoadingAnalytics(false);
    });
  }, []);

  const runSimulation = () => {
    setIsSimulating(true);
    setProgress(0);
    setResult(null);

    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          finalizeSimulation();
          return 100;
        }
        return p + 10;
      });
    }, 150);
  };

  const finalizeSimulation = async () => {
    try {
      const res = await axios.post('/api/worldcup/simulate');
      setResult(res.data);
    } catch (e) {
      console.error(e);
    }
    setIsSimulating(false);
  };

  if (loadingAnalytics || !data) {
    return (
      <div className="flex items-center justify-center h-96">
        <Activity className="h-8 w-8 animate-spin text-brand-green" />
      </div>
    );
  }

  const { favorites, attackingTeams, defensiveTeams, goldenBoot } = data;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Overview Headings */}
      <div className="flex flex-col gap-2">
        <h1 className="font-display text-4xl font-bold tracking-tight text-text-primary">World Cup 2026 Predictions</h1>
        <p className="text-text-secondary mt-1">Aggregated analytics and model projections for the upcoming tournament.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* World Cup 2026 Favorites */}
        <div className="space-y-4 lg:col-span-2">
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-[#fbbf24]" />
            <h2 className="font-display text-xl font-bold text-text-primary">Tournament Favorites</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-4">
            {favorites.map((fav: any, i: number) => (
              <motion.div 
                key={fav.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative overflow-hidden rounded-2xl border border-brand-accent bg-brand-card p-5 hover:border-[#fbbf24]/50 transition-colors shadow-lg group"
              >
                <div 
                  className="absolute -right-4 -top-4 opacity-10 blur-2xl rounded-full w-24 h-24 pointer-events-none transition-opacity group-hover:opacity-20" 
                  style={{ backgroundColor: fav.color }} 
                />
                <div className="text-4xl mb-3">{fav.flag}</div>
                <div className="font-display font-bold text-text-primary text-xl tracking-tight mb-1">{fav.name}</div>
                <div className="text-sm text-text-secondary">Expected Value</div>
                <div className="text-[#fbbf24] font-mono text-2xl font-bold mt-1">{fav.chance.toFixed(1)}%</div>
                <div className="text-xs text-brand-green font-medium mt-1">{fav.change}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Most Goals Predicted */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Flame className="h-5 w-5 text-red-500" />
            <h2 className="font-display text-xl font-bold text-text-primary">Most Attacking Output Predicted</h2>
          </div>
          <div className="rounded-2xl border border-brand-accent bg-brand-card shadow-lg p-5 flex flex-col justify-center h-full">
            <div className="space-y-4">
              {attackingTeams.map((team: any, i: number) => (
                <div key={team.name} className="flex items-center gap-4">
                  <div className="text-text-muted font-mono font-bold w-4">{team.rank}.</div>
                  <div className="flex-1 font-medium text-text-primary">{team.name}</div>
                  <div className="flex flex-col items-end">
                    <div className="text-sm font-bold" style={{ color: team.color }}>{team.stats} {team.label}</div>
                    <div className="text-xs text-text-muted">{team.sub_label}</div>
                  </div>
                  <div className="w-16 h-1.5 rounded-full bg-brand-bg overflow-hidden hidden sm:block">
                    <motion.div 
                      className="h-full rounded-full" 
                      style={{ backgroundColor: team.color, width: `${(team.stats / 3.0) * 100}%` }}
                      initial={{ width: 0 }}
                      animate={{ width: `${(team.stats / 3.0) * 100}%` }}
                      transition={{ delay: i * 0.1, duration: 1 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Best Defenses Predicted */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-brand-blue" />
            <h2 className="font-display text-xl font-bold text-text-primary">Strongest Defenses</h2>
          </div>
          <div className="rounded-2xl border border-brand-accent bg-brand-card shadow-lg p-5 flex flex-col justify-center h-full">
            <div className="space-y-4">
              {defensiveTeams.map((team: any, i: number) => (
                <div key={team.name} className="flex items-center gap-4">
                  <div className="text-text-muted font-mono font-bold w-4">{team.rank}.</div>
                  <div className="flex-1 font-medium text-text-primary">{team.name}</div>
                  <div className="flex flex-col items-end">
                    <div className="text-sm font-bold" style={{ color: team.color }}>{team.stats} {team.label}</div>
                    <div className="text-xs text-text-muted">{team.sub_label}</div>
                  </div>
                  <div className="w-16 h-1.5 rounded-full bg-brand-bg overflow-hidden hidden sm:block">
                    {/* Reverse scale for defense, lower is better, so 1.0 is full width, fill from right maybe? Or just direct */}
                    <motion.div 
                      className="h-full rounded-full" 
                      style={{ backgroundColor: team.color, width: `${(1.0 / team.stats) * 30}%` }}
                      initial={{ width: 0 }}
                      animate={{ width: `${(1.0 / team.stats) * 30}%` }}
                      transition={{ delay: i * 0.1, duration: 1 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Golden Boot Prediction */}
        <div className="space-y-4 lg:col-span-2 mt-4">
          <div className="flex items-center gap-2">
            <Footprints className="h-5 w-5 text-[#fbbf24]" />
            <h2 className="font-display text-xl font-bold text-text-primary">Golden Boot Team Predictions (Total Goals)</h2>
          </div>
          <div className="h-64 rounded-2xl border border-brand-accent bg-brand-card shadow-lg p-5">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={goldenBoot} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--theme-border)" horizontal={false} vertical={true} />
                <YAxis type="category" dataKey="name" stroke="var(--theme-text-primary)" tickLine={false} axisLine={false} fontWeight="500" width={80} />
                <XAxis type="number" stroke="var(--theme-text-muted)" tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--theme-card)', borderColor: 'var(--theme-border)', borderRadius: '12px' }}
                  cursor={{ fill: 'var(--theme-border)', opacity: 0.4 }}
                  formatter={(value: number) => [`${value} Goals`, 'Prediction']}
                />
                <Bar dataKey="predictedGoals" radius={[0, 4, 4, 0]} barSize={24} className="cursor-pointer hover:opacity-80 transition-opacity">
                  {goldenBoot.map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Simulator Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-card via-brand-bg to-brand-accent border border-brand-accent p-8 md:p-12 shadow-2xl">
        <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
          <Globe className="w-64 h-64 text-brand-green" />
        </div>
        
        <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center justify-between">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-brand-green/10 border border-brand-green/20 px-3 py-1 text-xs font-semibold text-brand-green tracking-widest uppercase">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-green"></span>
              </span>
              2026 World Cup Edition
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-text-primary leading-tight">
              Monte Carlo Tournament Simulator
            </h1>
            <p className="text-text-secondary text-lg">
              Project the 2026 World Cup outcome by running our Random Forest model across 10,000 distinct tournament bracket permutations.
            </p>
          </div>

          <button
            onClick={runSimulation}
            disabled={isSimulating}
            className="group relative flex-shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-brand-green to-brand-blue p-[1px] font-medium transition-all hover:shadow-[0_0_40px_rgba(0,255,136,0.4)] disabled:opacity-50 disabled:hover:shadow-none"
          >
            <div className="flex h-full w-full items-center justify-center gap-3 rounded-[15px] bg-brand-card px-8 py-5 transition-all group-hover:bg-opacity-0 group-hover:text-brand-bg">
              {isSimulating ? (
                <Activity className="h-6 w-6 animate-pulse text-white group-hover:text-brand-bg" />
              ) : (
                <Sparkles className="h-6 w-6 text-white group-hover:text-brand-bg" />
              )}
              <span className="text-lg font-bold text-white group-hover:text-brand-bg">
                {isSimulating ? `Simulating... ${progress}%` : 'Run 10,000 Simulations'}
              </span>
            </div>
          </button>
        </div>

        {isSimulating && (
          <div className="mt-8 relative z-10">
            <div className="h-2 w-full overflow-hidden rounded-full bg-brand-bg shadow-inner border border-brand-accent">
              <motion.div 
                className="h-full bg-gradient-to-r from-brand-blue via-brand-green to-brand-green"
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
            <div className="mt-4 flex flex-col gap-2 font-mono text-sm text-text-muted">
              <AnimatePresence>
                {progress > 10 && <motion.div initial={{opacity:0, x:-10}} animate={{opacity:1, x:0}}>- Initializing bracket combinations...</motion.div>}
                {progress > 30 && <motion.div initial={{opacity:0, x:-10}} animate={{opacity:1, x:0}}>- Evaluating group stage differentials...</motion.div>}
                {progress > 60 && <motion.div initial={{opacity:0, x:-10}} animate={{opacity:1, x:0}}>- Resolving knockout stage penalty shootouts...</motion.div>}
                {progress > 85 && <motion.div initial={{opacity:0, x:-10}} animate={{opacity:1, x:0}}>- Aggregating final probabilities...</motion.div>}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>

      <AnimatePresence>
        {result && !isSimulating && (
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            {/* Champion Card */}
            <div className="col-span-1 flex flex-col gap-6">
              <div className="rounded-3xl border border-[#fbbf24]/30 bg-gradient-to-b from-[#fbbf24]/10 to-brand-card p-8 shadow-[0_0_40px_rgba(251,191,36,0.1)] relative overflow-hidden h-full flex flex-col justify-center text-center group cursor-pointer hover:border-[#fbbf24]/60 transition-colors">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#fbbf24] to-transparent opacity-50" />
                
                <div className="mx-auto bg-[#fbbf24]/20 p-4 rounded-full mb-6 border border-[#fbbf24]/30 shadow-inner group-hover:scale-110 transition-transform">
                  <Trophy className="w-16 h-16 text-[#fbbf24]" />
                </div>
                
                <h3 className="text-sm font-bold tracking-widest text-text-muted uppercase mb-2">Projected 2026 Champion</h3>
                <div className="font-display text-5xl font-extrabold text-text-primary drop-shadow-md mb-2">
                  {result.champion}
                </div>
                <div className="text-[#fbbf24] font-mono text-xl font-medium mt-4">
                  {result.probabilities[0].chance.toFixed(1)}% Win Prob.
                </div>
              </div>
            </div>

            {/* Probabilities Chart */}
            <div className="col-span-1 lg:col-span-2 rounded-3xl border border-brand-accent bg-brand-card p-6 shadow-xl flex flex-col">
              <div className="flex items-center gap-3 mb-6">
                <Network className="w-6 h-6 text-brand-blue" />
                <h3 className="font-display text-xl font-bold text-text-primary">Simulated Knockout Pathway</h3>
              </div>
              
              <div className="flex-1 w-full flex items-center justify-center p-4">
                {/* Simplified Bracket Visualization */}
                <div className="w-full flex items-stretch justify-between h-full gap-4 relative">
                  
                  {/* Quarterfinals */}
                  <div className="flex flex-col justify-around w-1/3">
                    <div className="text-center text-xs text-text-muted mb-2 font-bold uppercase tracking-wider">Quarterfinals</div>
                    {[0, 2, 4, 6].map(i => (
                      <div key={i} className="flex flex-col gap-1 border border-brand-accent rounded p-2 bg-brand-bg shadow-sm">
                        <div className="text-sm font-medium hover:text-brand-green cursor-pointer transition-colors">{result.bracket.quarterFinals[i]}</div>
                        <div className="border-t border-brand-accent my-1"></div>
                        <div className="text-sm font-medium hover:text-brand-green cursor-pointer transition-colors">{result.bracket.quarterFinals[i+1]}</div>
                      </div>
                    ))}
                  </div>

                  {/* Semifinals */}
                  <div className="flex flex-col justify-around w-1/3 py-8">
                    <div className="text-center text-xs text-text-muted mb-2 font-bold uppercase tracking-wider">Semifinals</div>
                    {[0, 2].map(i => (
                      <div key={i} className="flex flex-col gap-1 border border-brand-accent rounded p-3 bg-brand-bg shadow-sm">
                        <div className="text-sm font-bold text-brand-blue hover:text-brand-green cursor-pointer transition-colors">{result.bracket.semiFinals[i]}</div>
                        <div className="border-t border-brand-accent my-1"></div>
                        <div className="text-sm font-bold text-brand-blue hover:text-brand-green cursor-pointer transition-colors">{result.bracket.semiFinals[i+1]}</div>
                      </div>
                    ))}
                  </div>

                  {/* Final */}
                  <div className="flex flex-col justify-center w-1/3 py-16">
                    <div className="text-center text-xs text-text-muted mb-2 font-bold uppercase tracking-wider">World Cup Final</div>
                    <div className="flex flex-col gap-1 border-2 border-[#fbbf24]/50 rounded-xl p-4 bg-brand-card shadow-[0_0_15px_rgba(251,191,36,0.1)]">
                      <div className="text-base font-bold text-white hover:text-[#fbbf24] cursor-pointer transition-colors">{result.bracket.final[0]}</div>
                      <div className="border-t border-brand-accent my-2"></div>
                      <div className="text-base font-bold text-white hover:text-[#fbbf24] cursor-pointer transition-colors">{result.bracket.final[1]}</div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
