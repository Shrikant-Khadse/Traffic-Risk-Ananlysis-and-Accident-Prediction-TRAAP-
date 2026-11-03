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
  const [isAlertsCollapsed, setIsAlertsCollapsed] = React.useState(false);
  const [alertsCityFilter, setAlertsCityFilter] = React.useState<string | undefined>();

  const renderMainContent = () => {
    switch (activeView) {
      case 'cities':
        return (
          <Cities
            onViewCityAlerts={(city) => {
              setAlertsCityFilter(city);
              setActiveView('alerts');
            }}
          />
        );
      case 'live-traffic':
        return <LiveTraffic />;
      case 'accident-prediction':
        return <AccidentPrediction />;
      case 'weather':
        return <WeatherConditions />;
      case 'alerts':
        return <Alerts initialCity={alertsCityFilter} />;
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
    <div className="min-h-screen bg-gray-50 flex flex-col sm:flex-row">
      <Sidebar
        activeView={activeView}
        onViewChange={(view) => {
          setAlertsCityFilter(undefined);
          setActiveView(view);
        }}
      />
      <main className="flex-1 flex flex-col lg:flex-row">
        <div className="flex-1 min-w-0">
          {renderMainContent()}
        </div>
        <div
          className={`shrink-0 border-t border-gray-200 bg-gray-50 transition-[width] duration-300 ease-in-out lg:border-l lg:border-t-0 ${
            isAlertsCollapsed
              ? 'w-full lg:w-16'
              : 'w-full lg:w-[420px] xl:w-[460px]'
          }`}
        >
          <AlertsPanel
            isCollapsed={isAlertsCollapsed}
            onToggle={() => setIsAlertsCollapsed((collapsed) => !collapsed)}
          />
        </div>
      </main>
    </div>
  );
}

export default App;