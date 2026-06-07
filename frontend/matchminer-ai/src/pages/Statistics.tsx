import { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { motion } from 'motion/react';
import { Database, Calendar, Users, Activity } from 'lucide-react';

const STATS_SUMMARY = [
  { label: 'Total Tournaments', value: '142', icon: Database },
  { label: 'Total Countries', value: '254', icon: Users },
  { label: 'Highest Scoring', value: 'Brazil (2,304)', icon: Activity },
  { label: 'Years of Data', value: '150+', icon: Calendar },
];

const CORRELATION_DATA = [
  { var1: 'HomeRank', var2: 'AwayRank', value: 0.1 },
  { var1: 'HomeRank', var2: 'HomeGoals', value: -0.4 },
  { var1: 'HomeRank', var2: 'AwayGoals', value: 0.3 },
  { var1: 'AwayRank', var2: 'HomeGoals', value: 0.35 },
  { var1: 'AwayRank', var2: 'AwayGoals', value: -0.38 },
  { var1: 'HomeGoals', var2: 'AwayGoals', value: -0.05 },
];

export function Statistics() {
  const d3Container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (d3Container.current) {
      d3Container.current.innerHTML = '';
      
      const width = 400;
      const height = 400;
      const margin = { top: 30, right: 30, bottom: 80, left: 80 };

      const svg = d3.select(d3Container.current)
        .append("svg")
        .attr("width", "100%")
        .attr("height", "100%")
        .attr("viewBox", `0 0 ${width + margin.left + margin.right} ${height + margin.top + margin.bottom}`)
        .append("g")
        .attr("transform", `translate(${margin.left},${margin.top})`);

      const vars = Array.from(new Set(CORRELATION_DATA.flatMap(d => [d.var1, d.var2])));
      
      const x = d3.scaleBand()
        .range([0, width])
        .domain(vars)
        .padding(0.05);
        
      const y = d3.scaleBand()
        .range([height, 0])
        .domain(vars)
        .padding(0.05);

      const colorScale = d3.scaleLinear<string>()
        .range(["#1a2333", "#00ff88"])
        .domain([-1, 1]);

      // Axes
      svg.append("g")
        .style("font-size", 12)
        .style("color", "#94a3b8")
        .attr("transform", `translate(0,${height})`)
        .call(d3.axisBottom(x).tickSize(0))
        .select(".domain").remove();

      svg.append("g")
        .style("font-size", 12)
        .style("color", "#94a3b8")
        .call(d3.axisLeft(y).tickSize(0))
        .select(".domain").remove();

      // Squares
      svg.selectAll()
        .data(CORRELATION_DATA, (d: any) => d.var1+':'+d.var2)
        .join("rect")
        .attr("x", d => x(d.var1) as number)
        .attr("y", d => y(d.var2) as number)
        .attr("rx", 4)
        .attr("ry", 4)
        .attr("width", x.bandwidth())
        .attr("height", y.bandwidth())
        .style("fill", d => colorScale(d.value))
        .style("stroke-width", 4)
        .style("stroke", "none")
        .style("opacity", 0)
        .transition()
        .duration(800)
        .style("opacity", 1);
        
      // Also add inverse pairs to make it mirror for display if needed
      // (Simplified visual map for the sake of presentation)
    }
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="font-display text-3xl font-bold tracking-tight">Advanced Analytics & Correlations</h1>
        <p className="text-text-secondary">Deep dive into massive historical sets and feature correlations.</p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {STATS_SUMMARY.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center gap-4 rounded-xl border border-brand-accent bg-brand-card p-4 shadow-sm"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-accent">
              <stat.icon className="h-6 w-6 text-brand-green" />
            </div>
            <div>
              <div className="text-sm text-text-muted">{stat.label}</div>
              <div className="font-display text-xl font-bold text-text-primary">{stat.value}</div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-brand-accent bg-brand-card p-6"
        >
          <h3 className="mb-6 font-display text-lg font-semibold text-text-primary">Feature Correlation Heatmap (D3.js)</h3>
          <div className="aspect-square w-full sm:aspect-video" ref={d3Container} />
          <div className="mt-4 text-xs text-text-muted flex justify-between">
            <span>-1.0 (Inverse)</span>
            <span className="text-brand-green">1.0 (Direct)</span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl border border-brand-accent bg-brand-card p-6 flex flex-col justify-center"
        >
          <div className="space-y-6">
            <h3 className="font-display text-lg font-semibold text-text-primary">Dataset Integrity</h3>
            <p className="text-text-secondary leading-relaxed">
              The machine learning model operates on over <strong className="text-text-primary">45,000 matches</strong> cleaned and preprocessed for optimal predictive performance. Missing values were imputed using mean substitution for continuous variables and mode substitution for categoricals.
            </p>
            <div className="space-y-3 pt-4 border-t border-brand-accent">
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">Total Rows:</span>
                <span className="font-mono text-text-primary">45,212</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">Features Used:</span>
                <span className="font-mono text-text-primary">14 Base + 22 Engineered</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">Model Accuracy (Test):</span>
                <span className="font-mono text-brand-green">68.4%</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

    </div>
  );
}
