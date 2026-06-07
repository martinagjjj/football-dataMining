import { useEffect, useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Search, Info, ArrowRight, TrendingUp, ScatterChart as ScatterIcon } from 'lucide-react';
import { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ZAxis } from 'recharts';
import axios from 'axios';
import type { AssociationRule } from '../types';

export function AssociationRules() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState<{key: keyof AssociationRule, direction: 'asc'|'desc'}>({ key: 'lift', direction: 'desc' });
  const [rules, setRules] = useState<AssociationRule[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    axios.get('http://127.0.0.1:5000/association-rules')
      .then(response => {
        setRules(response.data.association_rules || []);
        setError(null);
      })
      .catch(() => {
        setError('Failed to fetch association rules. The analytics server might be down.');
      });
  }, []);

  const filteredRules = useMemo(() => {
    return rules.filter(rule => 
      rule.antecedents.toLowerCase().includes(searchTerm.toLowerCase()) || 
      rule.consequents.toLowerCase().includes(searchTerm.toLowerCase())
    ).sort((a, b) => {
      const aVal = a[sortConfig.key];
      const bVal = b[sortConfig.key];
      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [rules, searchTerm, sortConfig]);

  const homeAdvantageRule = rules.find(rule => rule.antecedents.includes('home_advantage')) || rules[0];
  const highScoringRule = rules.find(rule => rule.antecedents.includes('high_scoring')) || rules[1];
  const neutralVenueRule = rules.find(rule => rule.antecedents.includes('neutral_venue')) || rules[2];

  const handleSort = (key: keyof AssociationRule) => {
    setSortConfig({
      key, 
      direction: sortConfig.key === key && sortConfig.direction === 'desc' ? 'asc' : 'desc'
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-2">
        <h1 className="font-display text-4xl font-bold tracking-tight">Association Rule Mining</h1>
        <p className="text-text-secondary">Discover hidden patterns using Apriori algorithm on historical match data.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Rule Insight Cards */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-brand-accent bg-brand-card p-6 shadow-lg shadow-brand-green/5">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-brand-green/10 p-2 rounded-lg">
              <Info className="h-5 w-5 text-brand-green" />
            </div>
            <h3 className="font-display font-semibold text-text-primary">Home Advantage</h3>
          </div>
          <p className="text-sm text-text-secondary">{homeAdvantageRule?.explanation || 'Loading mined association rule...'}</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-2xl border border-brand-accent bg-brand-card p-6 shadow-lg shadow-brand-blue/5">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-brand-blue/10 p-2 rounded-lg">
              <TrendingUp className="h-5 w-5 text-brand-blue" />
            </div>
            <h3 className="font-display font-semibold text-text-primary">High Scoring Matches</h3>
          </div>
          <p className="text-sm text-text-secondary">{highScoringRule?.explanation || 'Loading mined association rule...'}</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="rounded-2xl border border-brand-accent bg-brand-card p-6 shadow-lg shadow-text-muted/5">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-brand-accent/50 p-2 rounded-lg">
              <ScatterIcon className="h-5 w-5 text-text-muted" />
            </div>
            <h3 className="font-display font-semibold text-text-primary">Neutral Venues</h3>
          </div>
          <p className="text-sm text-text-secondary">{neutralVenueRule?.explanation || 'Loading mined association rule...'}</p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Scatterplot visualization */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} 
          animate={{ opacity: 1, scale: 1 }} 
          className="xl:col-span-1 rounded-2xl border border-brand-accent bg-brand-card p-6 flex flex-col"
        >
          <h3 className="mb-4 font-display text-sm font-semibold text-text-primary">Support vs Confidence map</h3>
          <div className="h-72 w-full mt-auto">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 10, right: 10, bottom: 10, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--theme-border)" />
                <XAxis type="number" dataKey="support" name="Support" stroke="var(--theme-text-muted)" tickLine={false} axisLine={false} tickFormatter={(val) => val.toFixed(2)} />
                <YAxis type="number" dataKey="confidence" name="Confidence" stroke="var(--theme-text-muted)" tickLine={false} axisLine={false} tickFormatter={(val) => val.toFixed(2)} />
                <ZAxis type="number" dataKey="lift" range={[100, 500]} />
                <Tooltip 
                  cursor={{ strokeDasharray: '3 3', stroke: 'var(--theme-border)' }} 
                  contentStyle={{ backgroundColor: 'var(--theme-card)', borderColor: 'var(--theme-border)', borderRadius: '12px' }}
                  itemStyle={{ color: 'var(--theme-green)' }}
                />
                <Scatter data={rules} fill="var(--theme-green)" fillOpacity={0.7} />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Data Table */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} 
          animate={{ opacity: 1, scale: 1 }}
          className="xl:col-span-2 flex flex-col rounded-2xl border border-brand-accent bg-brand-card overflow-hidden shadow-lg"
        >
          <div className="border-b border-brand-accent p-4 bg-brand-bg/50">
            <div className="relative">
              <input
                type="text"
                placeholder="Search mined associations..."
                className="w-full rounded-lg bg-brand-card border border-brand-accent px-4 py-2 pl-10 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:ring-1 focus:ring-brand-green"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-text-muted" />
            </div>
          </div>
          {error && (
            <div className="px-4 py-3 text-sm text-red-400 border-b border-red-500/20 bg-red-500/10">
              {error}
            </div>
          )}
          
          <div className="flex-1 overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-brand-bg text-text-muted">
                <tr>
                  <th className="px-6 py-4 font-medium">Mapped Rule</th>
                  <th className="px-6 py-4 font-medium cursor-pointer hover:text-text-primary transition-colors" onClick={() => handleSort('support')}>
                    Support {sortConfig.key === 'support' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                  </th>
                  <th className="px-6 py-4 font-medium cursor-pointer hover:text-text-primary transition-colors" onClick={() => handleSort('confidence')}>
                    Confidence {sortConfig.key === 'confidence' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                  </th>
                  <th className="px-6 py-4 font-medium cursor-pointer hover:text-text-primary transition-colors" onClick={() => handleSort('lift')}>
                    Lift {sortConfig.key === 'lift' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-accent text-text-secondary">
                {filteredRules.map((rule, idx) => (
                  <tr key={idx} className="transition-colors hover:bg-brand-accent/50 group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="font-medium text-text-primary">{rule.antecedents}</span>
                        <ArrowRight className="h-4 w-4 text-brand-green/60" />
                        <span className="text-brand-green bg-brand-green/10 px-2 py-0.5 rounded text-xs font-semibold">{rule.consequents}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-mono">{rule.support.toFixed(3)}</td>
                    <td className="px-6 py-4 font-mono">{(rule.confidence * 100).toFixed(1)}%</td>
                    <td className="px-6 py-4 font-mono font-semibold text-brand-blue">{rule.lift.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredRules.length === 0 && (
              <div className="p-12 text-center text-text-muted flex flex-col items-center gap-3">
                <Search className="h-8 w-8 opacity-20" />
                No rules found matching "{searchTerm}".
              </div>
            )}
          </div>
        </motion.div>
      </div>

    </div>
  );
}
