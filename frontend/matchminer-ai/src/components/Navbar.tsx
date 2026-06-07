import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Activity, LayoutDashboard, BrainCircuit, Network, LineChart, Trophy } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

const NAV_ITEMS = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'World Cup 2026', path: '/world-cup', icon: Trophy, highlight: true },
  { name: 'Match Prediction', path: '/prediction', icon: BrainCircuit },
  { name: 'Association Rules', path: '/rules', icon: Network },
  { name: 'Statistics', path: '/statistics', icon: LineChart },
];

export function Navbar() {
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-brand-accent bg-brand-dark/80 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-green to-brand-blue shadow-[0_0_15px_rgba(0,255,136,0.5)]">
            <Activity className="h-6 w-6 text-brand-dark" />
          </div>
          <span className="font-display text-xl font-bold tracking-tight text-text-primary">
            Match<span className="text-brand-green">Miner</span> AI
          </span>
        </div>

        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                  isActive 
                    ? item.highlight ? 'text-[#fbbf24]' : 'text-text-primary' 
                    : item.highlight ? 'text-[#fbbf24]/70 hover:text-[#fbbf24] hover:bg-[#fbbf24]/10' : 'text-text-secondary hover:bg-brand-accent hover:text-text-primary'
                }`}
              >
                <Icon className={`h-4 w-4 ${item.highlight && !isActive ? 'animate-pulse' : ''}`} />
                <span className="whitespace-nowrap">{item.name}</span>
                {isActive && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className={`absolute bottom-0 left-0 h-0.5 w-full ${item.highlight ? 'bg-[#fbbf24] shadow-[0_-2px_10px_rgba(251,191,36,0.5)]' : 'bg-brand-green shadow-[0_-2px_10px_rgba(0,255,136,0.5)]'}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </Link>
            );
          })}
          
          <div className="ml-2 pl-4 flex items-center border-l border-brand-accent">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
}
