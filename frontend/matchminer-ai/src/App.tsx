import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { MatchPrediction } from './pages/MatchPrediction';
import { AssociationRules } from './pages/AssociationRules';
import { Statistics } from './pages/Statistics';
import { WorldCup } from './pages/WorldCup';
import { ThemeProvider } from './components/ThemeProvider';

export default function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="matchminer-theme">
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="world-cup" element={<WorldCup />} />
            <Route path="prediction" element={<MatchPrediction />} />
            <Route path="rules" element={<AssociationRules />} />
            <Route path="statistics" element={<Statistics />} />
          </Route>
        </Routes>
      </Router>
    </ThemeProvider>
  );
}
