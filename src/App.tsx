import React from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import AlertsPanel from './components/AlertsPanel';
import Cities from './components/Cities';
import LiveTraffic from './components/LiveTraffic';
import AccidentPrediction from './components/AccidentPrediction';
import WeatherConditions from './components/WeatherConditions';
import Alerts from './components/Alerts';
import Reports from './components/Reports';
import KnowledgeBase from './components/KnowledgeBase';
import Settings from './components/Settings';

export type ActiveView = 'dashboard' | 'cities' | 'live-traffic' | 'accident-prediction' | 'weather' | 'alerts' | 'reports' | 'knowledge-base' | 'settings';

function App() {
  const [activeView, setActiveView] = React.useState<ActiveView>('dashboard');

  const renderMainContent = () => {
    switch (activeView) {
      case 'cities':
        return <Cities />;
      case 'live-traffic':
        return <LiveTraffic />;
      case 'accident-prediction':
        return <AccidentPrediction />;
      case 'weather':
        return <WeatherConditions />;
      case 'alerts':
        return <Alerts />;
      case 'reports':
        return <Reports />;
      case 'knowledge-base':
        return <KnowledgeBase />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar activeView={activeView} onViewChange={setActiveView} />
      <main className="flex-1 flex">
        {renderMainContent()}
        <AlertsPanel />
      </main>
    </div>
  );
}

export default App;