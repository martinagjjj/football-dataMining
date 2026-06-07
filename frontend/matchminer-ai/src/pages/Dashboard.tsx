import { motion } from 'motion/react';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Trophy, Target, Globe2, Activity, Play } from 'lucide-react';
import { useState, useEffect } from 'react';

const STATS = [
  { label: 'Total Matches', value: '45,212', icon: Activity, change: '+124 this year' },
  { label: 'Total Goals', value: '124,533', icon: Target, change: '2.75 avg per match' },
  { label: 'WC 2026 Contenders', value: '48', icon: Trophy, change: 'Expanded format' },
  { label: 'Draw Percentage', value: '23.1%', icon: Globe2, change: 'Consistent historically' },
];

const RESULT_DISTRIBUTION = [
  { name: 'Home Wins', value: 48.5, color: '#00ff88' },
  { name: 'Away Wins', value: 28.4, color: '#00e5ff' },
  { name: 'Draws', value: 23.1, color: '#94a3b8' },
];

const GOALS_OVER_TIME = [
  { year: '2018', goals: 2840 },
  { year: '2019', goals: 2950 },
  { year: '2020', goals: 2100 },
  { year: '2021', goals: 3105 },
  { year: '2022', goals: 3250 },
  { year: '2023', goals: 3400 },
];

const TOP_NATIONS = [
  { name: 'Brazil', wins: 645 },
  { name: 'Germany', wins: 580 },
  { name: 'Argentina', wins: 540 },
  { name: 'England', wins: 512 },
  { name: 'France', wins: 480 },
];

const HOME_AWAY_COMPARISON = [
  { category: 'World Cup', home: 54, away: 22 },
  { category: 'Friendlies', home: 44, away: 28 },
  { category: 'Euro', home: 51, away: 25 },
  { category: 'Copa America', home: 58, away: 19 },
];

export function Dashboard() {
  const [ticker, setTicker] = useState("SIMULATING RECENT HISTORICAL DATA");
  
  useEffect(() => {
    const messages = [
      "LIVE: 2026 World Cup Groups Synchronized",
      "NEW PATTERN DETECTED: World Cup Knockouts -> 55% Draw at HT",
      "DATA MINING COMPLETE: Analyzed 45,212 historic matches",
      "MONTE CARLO READY: 2026 Host Nation Simulator Online",
      "LIFT 2.15: Home Team Red Card -> Away Win"
    ];
    let i = 0;
    const interval = setInterval(() => {
      i = (i + 1) % messages.length;
      setTicker(messages[i]);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* 2026 Special Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-brand-card to-brand-bg border border-[#fbbf24]/30 p-6 flex flex-col md:flex-row items-center justify-between gap-4 shadow-lg shadow-[#fbbf24]/5">
        <div className="absolute -left-12 -top-12 opacity-10 pointer-events-none">
          <Globe2 className="w-48 h-48 text-[#fbbf24]" />
        </div>
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#fbbf24]/10 border border-[#fbbf24]/20 px-3 py-1 text-xs font-semibold text-[#fbbf24] tracking-widest uppercase mb-2">
             <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#fbbf24] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#fbbf24]"></span>
              </span>
             Active Event
          </div>
          <h2 className="font-display text-2xl font-bold text-text-primary">2026 World Cup Protocol Enabled</h2>
          <p className="text-text-secondary mt-1">Our ML engine is now heavily weighted towards current tournament variables.</p>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">
          <div>
            <h1 className="font-display text-4xl font-bold tracking-tight text-text-primary">Global Analytics Overview</h1>
            <p className="text-text-secondary mt-1">Comprehensive ML insights derived from historical football data mining.</p>
          </div>
          
          <div className="flex items-center gap-3 bg-brand-card border border-brand-accent px-4 py-2 rounded-full shadow-sm max-w-sm overflow-hidden w-full md:w-auto">
            <span className="relative flex h-3 w-3 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-green"></span>
            </span>
            <span className="text-xs font-mono text-text-secondary truncate w-full">{ticker}</span>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-brand-accent bg-brand-card p-6 shadow-lg transition-all hover:border-brand-green/50 hover:shadow-brand-green/10"
          >
            <div className="flex items-center justify-between z-10">
              <span className="font-medium text-text-secondary">{stat.label}</span>
              <div className="rounded-lg bg-brand-accent p-2 transition-colors group-hover:bg-brand-green/20 group-hover:text-brand-green">
                <stat.icon className="h-5 w-5" />
              </div>
            </div>
            <div className="z-10">
              <div className="font-display text-3xl font-bold text-text-primary tracking-tight">{stat.value}</div>
              <div className="mt-1 text-xs font-medium text-brand-green">{stat.change}</div>
            </div>
            
            {/* Decorative background gradient */}
            <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-brand-green/5 blur-2xl transition-all group-hover:bg-brand-green/10" />
            <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-brand-green to-brand-blue transition-all duration-500 group-hover:w-full" />
          </motion.div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        
        {/* Match Results Distribution */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="rounded-2xl border border-brand-accent bg-brand-card p-6 shadow-lg"
        >
          <h3 className="mb-6 font-display text-lg font-semibold text-text-primary">Match Results Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={RESULT_DISTRIBUTION}
                  innerRadius={70}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {RESULT_DISTRIBUTION.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--theme-card)', borderColor: 'var(--theme-border)', borderRadius: '12px' }}
                  itemStyle={{ color: 'var(--theme-text-primary)' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 flex justify-center gap-6">
            {RESULT_DISTRIBUTION.map(item => (
              <div key={item.name} className="flex items-center gap-2 text-sm font-medium">
                <div className="h-3 w-3 rounded-full shadow-sm" style={{ backgroundColor: item.color }} />
                <span className="text-text-secondary">{item.name} ({item.value}%)</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Goals Over Time */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="rounded-2xl border border-brand-accent bg-brand-card p-6 shadow-lg"
        >
          <h3 className="mb-6 font-display text-lg font-semibold text-text-primary">Historical Goal Volume</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={GOALS_OVER_TIME}>
                <defs>
                  <linearGradient id="colorGoals" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00e5ff" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#00e5ff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--theme-border)" vertical={false} />
                <XAxis dataKey="year" stroke="var(--theme-text-muted)" tickLine={false} axisLine={false} />
                <YAxis stroke="var(--theme-text-muted)" tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--theme-card)', borderColor: 'var(--theme-border)', borderRadius: '12px' }}
                  itemStyle={{ color: '#00e5ff' }}
                />
                <Area type="monotone" dataKey="goals" stroke="#00e5ff" strokeWidth={3} fillOpacity={1} fill="url(#colorGoals)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Top Winning Nations */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
          className="rounded-2xl border border-brand-accent bg-brand-card p-6 shadow-lg flex flex-col"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display text-lg font-semibold text-text-primary">Historical Dominance</h3>
            <span className="text-xs text-text-muted uppercase tracking-wider font-bold">Interactive</span>
          </div>
          <div className="flex-1 min-h-[256px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={TOP_NATIONS} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--theme-border)" horizontal={false} />
                <XAxis type="number" stroke="var(--theme-text-muted)" tickLine={false} axisLine={false} />
                <YAxis dataKey="name" type="category" stroke="var(--theme-text-secondary)" tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--theme-card)', borderColor: 'var(--theme-border)', borderRadius: '12px' }}
                  cursor={{ fill: 'var(--theme-border)', opacity: 0.4 }}
                />
                <Bar dataKey="wins" fill="#00ff88" radius={[0, 4, 4, 0]} barSize={24} className="cursor-pointer hover:opacity-80 transition-opacity" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Home vs Away Comparison */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7 }}
          className="rounded-2xl border border-brand-accent bg-brand-card p-6 shadow-lg"
        >
          <h3 className="mb-6 font-display text-lg font-semibold text-text-primary">Home Advantage by Tournament</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={HOME_AWAY_COMPARISON} margin={{ top: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--theme-border)" vertical={false} />
                <XAxis dataKey="category" stroke="var(--theme-text-secondary)" tickLine={false} axisLine={false} />
                <YAxis stroke="var(--theme-text-muted)" tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--theme-card)', borderColor: 'var(--theme-border)', borderRadius: '12px' }}
                  cursor={{ fill: 'var(--theme-border)', opacity: 0.4 }}
                />
                <Bar dataKey="home" name="Home Win %" fill="#00ff88" radius={[4, 4, 0, 0]} />
                <Bar dataKey="away" name="Away Win %" fill="#00e5ff" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
