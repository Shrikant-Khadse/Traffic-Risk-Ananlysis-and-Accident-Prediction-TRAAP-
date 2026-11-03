import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  Car,
  Check,
  ChevronDown,
  CloudRain,
  MapPin,
  Search,
  Users,
  X,
} from 'lucide-react';

type TimeRange = 'today' | 'week' | 'month';
type RiskFilter = 'all' | 'high' | 'medium' | 'low';
type SortBy = 'risk' | 'accidents' | 'name';

interface CitySnapshot {
  riskScore: number;
  accidents: number;
  riskChange: number;
}

interface RiskHotspot {
  name: string;
  riskScore: number;
}

interface CityData {
  name: string;
  population: string;
  vehicles: string;
  weather: string;
  snapshots: Record<TimeRange, CitySnapshot>;
  weeklyTrend: number[];
  hotspots: RiskHotspot[];
}

interface CitiesProps {
  onViewCityAlerts: (city: string) => void;
}

const cities: CityData[] = [
  {
    name: 'Delhi',
    population: '32.9M',
    vehicles: '12.5M',
    weather: 'Clear',
    snapshots: {
      today: { riskScore: 87, accidents: 145, riskChange: 8 },
      week: { riskScore: 82, accidents: 921, riskChange: 5 },
      month: { riskScore: 78, accidents: 3842, riskChange: -3 },
    },
    weeklyTrend: [55, 62, 58, 71, 66, 78, 87],
    hotspots: [
      { name: 'Ring Road', riskScore: 92 },
      { name: 'ITO Crossing', riskScore: 84 },
      { name: 'Outer Ring Road', riskScore: 73 },
    ],
  },
  {
    name: 'Mumbai',
    population: '20.4M',
    vehicles: '8.2M',
    weather: 'Heavy rain',
    snapshots: {
      today: { riskScore: 72, accidents: 98, riskChange: -6 },
      week: { riskScore: 76, accidents: 643, riskChange: -4 },
      month: { riskScore: 79, accidents: 2715, riskChange: 2 },
    },
    weeklyTrend: [81, 76, 80, 74, 77, 74, 72],
    hotspots: [
      { name: 'Western Express Highway', riskScore: 86 },
      { name: 'Bandra Junction', riskScore: 77 },
      { name: 'Eastern Freeway', riskScore: 64 },
    ],
  },
  {
    name: 'Bangalore',
    population: '13.2M',
    vehicles: '6.8M',
    weather: 'Foggy',
    snapshots: {
      today: { riskScore: 45, accidents: 67, riskChange: 1 },
      week: { riskScore: 44, accidents: 432, riskChange: 2 },
      month: { riskScore: 42, accidents: 1824, riskChange: -1 },
    },
    weeklyTrend: [39, 42, 44, 43, 46, 44, 45],
    hotspots: [
      { name: 'Outer Ring Road', riskScore: 71 },
      { name: 'Silk Board Junction', riskScore: 68 },
      { name: 'Whitefield Main Road', riskScore: 54 },
    ],
  },
  {
    name: 'Chennai',
    population: '11.5M',
    vehicles: '5.1M',
    weather: 'Partly cloudy',
    snapshots: {
      today: { riskScore: 23, accidents: 34, riskChange: -4 },
      week: { riskScore: 26, accidents: 221, riskChange: -3 },
      month: { riskScore: 29, accidents: 986, riskChange: -5 },
    },
    weeklyTrend: [37, 34, 31, 33, 28, 27, 23],
    hotspots: [
      { name: 'Anna Salai', riskScore: 48 },
      { name: 'T. Nagar', riskScore: 39 },
      { name: 'OMR Junction', riskScore: 33 },
    ],
  },
  {
    name: 'Kolkata',
    population: '14.8M',
    vehicles: '4.9M',
    weather: 'Humid',
    snapshots: {
      today: { riskScore: 56, accidents: 78, riskChange: 5 },
      week: { riskScore: 52, accidents: 501, riskChange: 3 },
      month: { riskScore: 49, accidents: 2096, riskChange: 1 },
    },
    weeklyTrend: [43, 46, 49, 47, 51, 53, 56],
    hotspots: [
      { name: 'A. J. C. Bose Road', riskScore: 67 },
      { name: 'Park Street', riskScore: 58 },
      { name: 'Howrah Bridge Approach', riskScore: 51 },
    ],
  },
  {
    name: 'Hyderabad',
    population: '10.2M',
    vehicles: '4.2M',
    weather: 'Clear',
    snapshots: {
      today: { riskScore: 38, accidents: 45, riskChange: 0 },
      week: { riskScore: 39, accidents: 297, riskChange: 1 },
      month: { riskScore: 37, accidents: 1284, riskChange: -2 },
    },
    weeklyTrend: [36, 38, 37, 40, 39, 38, 38],
    hotspots: [
      { name: 'HITEC City Road', riskScore: 58 },
      { name: 'Jubilee Hills Checkpost', riskScore: 46 },
      { name: 'Mehdipatnam Junction', riskScore: 41 },
    ],
  },
];

const rangeLabels: Record<TimeRange, string> = {
  today: 'Today',
  week: 'This week',
  month: 'This month',
};

function getRiskLevel(score: number): Exclude<RiskFilter, 'all'> {
  if (score >= 70) return 'high';
  if (score >= 40) return 'medium';
  return 'low';
}

function getRiskColor(score: number) {
  if (score >= 70) return 'text-red-600 bg-red-100';
  if (score >= 40) return 'text-orange-600 bg-orange-100';
  return 'text-green-600 bg-green-100';
}

function getTrendIcon(change: number) {
  if (change > 0) return <ArrowUp size={16} className="text-red-500" aria-hidden="true" />;
  if (change < 0) return <ArrowDown size={16} className="text-green-500" aria-hidden="true" />;
  return <span className="h-2.5 w-2.5 rounded-full bg-gray-400" aria-hidden="true" />;
}

export default function Cities({ onViewCityAlerts }: CitiesProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [timeRange, setTimeRange] = useState<TimeRange>('today');
  const [riskFilter, setRiskFilter] = useState<RiskFilter>('all');
  const [sortBy, setSortBy] = useState<SortBy>('risk');
  const [selectedCities, setSelectedCities] = useState<string[]>([]);
  const [selectedCity, setSelectedCity] = useState<CityData | null>(null);
  const [selectionMessage, setSelectionMessage] = useState('');

  const filteredCities = cities
    .filter((city) => city.name.toLowerCase().includes(searchTerm.trim().toLowerCase()))
    .filter((city) => riskFilter === 'all' || getRiskLevel(city.snapshots[timeRange].riskScore) === riskFilter)
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return sortBy === 'risk'
        ? b.snapshots[timeRange].riskScore - a.snapshots[timeRange].riskScore
        : b.snapshots[timeRange].accidents - a.snapshots[timeRange].accidents;
    });

  const toggleCityComparison = (cityName: string) => {
    setSelectionMessage('');
    setSelectedCities((current) => {
      if (current.includes(cityName)) return current.filter((name) => name !== cityName);
      if (current.length >= 3) {
        setSelectionMessage('Compare up to three cities at a time.');
        return current;
      }
      return [...current, cityName];
    });
  };

  const comparisonCities = selectedCities
    .map((name) => cities.find((city) => city.name === name))
    .filter((city): city is CityData => city !== undefined);

  return (
    <div className="flex-1 p-6 overflow-y-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Cities Overview</h2>
        <p className="text-gray-600">Monitor traffic risk across major cities</p>
      </div>

      <div className="mb-2 rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-800">
        City metrics and time-range trends are Mock sample data, not live traffic measurements.
      </div>

      <div className="mb-6 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
        <div className="relative md:col-span-2 xl:col-span-1">
          <label htmlFor="city-search" className="sr-only">Search cities</label>
          <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" aria-hidden="true" />
          <input
            id="city-search"
            type="search"
            placeholder="Search cities..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 focus:border-transparent focus:ring-2 focus:ring-purple-500"
          />
        </div>
        <label className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-600">
          <span className="shrink-0">Time range</span>
          <select
            aria-label="Select city metrics time range"
            value={timeRange}
            onChange={(event) => setTimeRange(event.target.value as TimeRange)}
            className="min-w-0 flex-1 bg-transparent py-3 font-medium text-gray-800 focus:outline-none"
          >
            <option value="today">Today</option>
            <option value="week">This week</option>
            <option value="month">This month</option>
          </select>
        </label>
        <label className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-600">
          <span className="shrink-0">Risk level</span>
          <select
            aria-label="Filter cities by risk level"
            value={riskFilter}
            onChange={(event) => setRiskFilter(event.target.value as RiskFilter)}
            className="min-w-0 flex-1 bg-transparent py-3 font-medium text-gray-800 focus:outline-none"
          >
            <option value="all">All levels</option>
            <option value="high">High risk</option>
            <option value="medium">Medium risk</option>
            <option value="low">Low risk</option>
          </select>
        </label>
        <label className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-600">
          <span className="shrink-0">Sort by</span>
          <select
            aria-label="Sort cities"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value as SortBy)}
            className="min-w-0 flex-1 bg-transparent py-3 font-medium text-gray-800 focus:outline-none"
          >
            <option value="risk">Highest risk</option>
            <option value="accidents">Most accidents</option>
            <option value="name">City name</option>
          </select>
        </label>
      </div>

      {selectedCities.length > 0 && (
        <section aria-label="City comparison" className="mb-6 rounded-xl border border-purple-100 bg-white p-5 shadow-sm">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-semibold text-gray-900">City comparison</h3>
              <p className="text-xs text-gray-500">Comparing sample metrics for {rangeLabels[timeRange].toLowerCase()}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setSelectedCities([]);
                setSelectionMessage('');
              }}
              className="text-sm font-medium text-purple-700 hover:text-purple-900"
            >
              Clear comparison
            </button>
          </div>
          <div className={`grid grid-cols-1 gap-4 ${comparisonCities.length > 1 ? 'sm:grid-cols-2 lg:grid-cols-3' : ''}`}>
            {comparisonCities.map((city) => {
              const snapshot = city.snapshots[timeRange];
              return (
                <div key={city.name} className="rounded-lg bg-gray-50 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-semibold text-gray-900">{city.name}</span>
                    <button
                      type="button"
                      onClick={() => toggleCityComparison(city.name)}
                      aria-label={`Remove ${city.name} from comparison`}
                      className="rounded p-1 text-gray-400 hover:bg-gray-200 hover:text-gray-700"
                    >
                      <X size={16} />
                    </button>
                  </div>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="text-gray-600">Risk score</span>
                    <span className="font-semibold text-gray-900">{snapshot.riskScore}%</span>
                  </div>
                  <div className="mb-3 h-2 rounded-full bg-gray-200">
                    <div className={`h-2 rounded-full ${snapshot.riskScore >= 70 ? 'bg-red-500' : snapshot.riskScore >= 40 ? 'bg-orange-500' : 'bg-green-500'}`} style={{ width: `${snapshot.riskScore}%` }} />
                  </div>
                  <p className="text-sm text-gray-600">Accidents: <span className="font-semibold text-gray-900">{snapshot.accidents.toLocaleString()}</span></p>
                </div>
              );
            })}
          </div>
        </section>
      )}
      {selectionMessage && <p role="status" className="mb-4 text-sm text-amber-700">{selectionMessage}</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCities.map((city) => {
          const snapshot = city.snapshots[timeRange];
          const trendLabel = snapshot.riskChange > 0
            ? `Risk up ${snapshot.riskChange}%`
            : snapshot.riskChange < 0
              ? `Risk down ${Math.abs(snapshot.riskChange)}%`
              : 'Risk unchanged';

          return (
            <article key={city.name} className="group rounded-xl border border-gray-100 bg-white p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
              <div className="mb-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setSelectedCity(city)}
                  className="flex items-center space-x-3 rounded-md text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
                  aria-label={`View ${city.name} details`}
                >
                  <MapPin size={24} className="text-purple-600" aria-hidden="true" />
                  <h3 className="text-xl font-bold text-gray-900">{city.name}</h3>
                </button>
                <span className="flex items-center gap-1" title={trendLabel} aria-label={trendLabel}>
                  {getTrendIcon(snapshot.riskChange)}
                  <span className={`text-xs font-medium ${snapshot.riskChange > 0 ? 'text-red-600' : snapshot.riskChange < 0 ? 'text-green-600' : 'text-gray-500'}`}>
                    {snapshot.riskChange > 0 ? '+' : ''}{snapshot.riskChange}%
                  </span>
                </span>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Users size={16} className="text-gray-500" aria-hidden="true" />
                    <span className="text-sm text-gray-600">Population</span>
                  </div>
                  <span className="font-semibold text-gray-900">{city.population}</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Car size={16} className="text-gray-500" aria-hidden="true" />
                    <span className="text-sm text-gray-600">Vehicles</span>
                  </div>
                  <span className="font-semibold text-gray-900">{city.vehicles}</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle size={16} className="text-gray-500" aria-hidden="true" />
                    <span className="text-sm text-gray-600">Accidents · {rangeLabels[timeRange]}</span>
                  </div>
                  <span className="font-semibold text-gray-900">{snapshot.accidents.toLocaleString()}</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <CloudRain size={16} className="text-gray-500" aria-hidden="true" />
                    <span className="text-sm text-gray-600">Weather</span>
                  </div>
                  <span className="font-medium text-gray-800">{city.weather}</span>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Risk Score</span>
                    <span className={`rounded-full px-3 py-1 text-sm font-semibold ${getRiskColor(snapshot.riskScore)}`}>
                      {snapshot.riskScore}%
                    </span>
                  </div>
                  <div
                    className="h-2 w-full rounded-full bg-gray-200"
                    role="progressbar"
                    aria-label={`${city.name} risk score`}
                    aria-valuenow={snapshot.riskScore}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${
                        snapshot.riskScore >= 70 ? 'bg-red-500' :
                        snapshot.riskScore >= 40 ? 'bg-orange-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${snapshot.riskScore}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                  <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-600">
                    <input
                      type="checkbox"
                      checked={selectedCities.includes(city.name)}
                      onChange={() => toggleCityComparison(city.name)}
                      className="h-4 w-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                    />
                    Compare
                  </label>
                  <button
                    type="button"
                    onClick={() => setSelectedCity(city)}
                    className="text-sm font-semibold text-purple-700 hover:text-purple-900 focus:outline-none focus-visible:underline"
                  >
                    City details
                    <ChevronDown size={14} className="ml-1 inline -rotate-90" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {filteredCities.length === 0 && (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center">
          <Search className="mx-auto mb-3 text-gray-400" size={28} aria-hidden="true" />
          <h3 className="font-semibold text-gray-900">No cities match these filters</h3>
          <p className="mt-1 text-sm text-gray-500">Try another search or risk level.</p>
          <button
            type="button"
            onClick={() => {
              setSearchTerm('');
              setRiskFilter('all');
            }}
            className="mt-4 text-sm font-semibold text-purple-700 hover:text-purple-900"
          >
            Clear search and risk filter
          </button>
        </div>
      )}

      {selectedCity && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/50 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedCity(null);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="city-detail-title"
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <div className="mb-2 flex items-center gap-2 text-sm font-medium text-purple-700">
                  <MapPin size={16} aria-hidden="true" /> City overview
                </div>
                <h3 id="city-detail-title" className="text-2xl font-bold text-gray-900">{selectedCity.name}</h3>
                <p className="mt-1 text-sm text-gray-500">Illustrative traffic snapshot · {rangeLabels[timeRange]}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCity(null)}
                aria-label="Close city details"
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900"
              >
                <X size={20} />
              </button>
            </div>

            {(() => {
              const snapshot = selectedCity.snapshots[timeRange];
              return (
                <>
                  <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    <div className="rounded-lg bg-gray-50 p-3">
                      <p className="text-xs text-gray-500">Risk score</p>
                      <p className="mt-1 text-xl font-bold text-gray-900">{snapshot.riskScore}%</p>
                    </div>
                    <div className="rounded-lg bg-gray-50 p-3">
                      <p className="text-xs text-gray-500">Accidents</p>
                      <p className="mt-1 text-xl font-bold text-gray-900">{snapshot.accidents.toLocaleString()}</p>
                    </div>
                    <div className="rounded-lg bg-gray-50 p-3">
                      <p className="text-xs text-gray-500">Vehicles</p>
                      <p className="mt-1 text-xl font-bold text-gray-900">{selectedCity.vehicles}</p>
                    </div>
                    <div className="rounded-lg bg-gray-50 p-3">
                      <p className="text-xs text-gray-500">Weather</p>
                      <p className="mt-1 text-base font-bold text-gray-900">{selectedCity.weather}</p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <div className="mb-3 flex items-center justify-between">
                      <h4 className="font-semibold text-gray-900">Illustrative 7-day risk trend</h4>
                      <span className="text-xs text-gray-500">Risk score</span>
                    </div>
                    <div className="flex h-28 items-end gap-2 rounded-lg bg-gray-50 px-4 pt-4">
                      {selectedCity.weeklyTrend.map((score, index) => (
                        <div key={`${selectedCity.name}-${index}`} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                          <span className="text-[10px] text-gray-500">{score}%</span>
                          <div
                            className={`w-full rounded-t transition-all ${
                              score >= 70 ? 'bg-red-400' : score >= 40 ? 'bg-orange-400' : 'bg-green-400'
                            }`}
                            style={{ height: `${score}%` }}
                            title={`Day ${index + 1}: ${score}% risk`}
                          />
                          <span className="text-[10px] text-gray-500">D{index + 1}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="mb-3 font-semibold text-gray-900">Risk hotspots</h4>
                    <ul className="space-y-2">
                      {selectedCity.hotspots.map((hotspot) => (
                        <li key={hotspot.name} className="flex items-center justify-between rounded-lg border border-gray-100 px-3 py-2">
                          <span className="flex items-center gap-2 text-sm text-gray-700">
                            <MapPin size={15} className="text-gray-400" aria-hidden="true" />
                            {hotspot.name}
                          </span>
                          <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${getRiskColor(hotspot.riskScore)}`}>
                            {hotspot.riskScore}% risk
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
                    <span className="flex items-center gap-2 text-sm text-gray-600">
                      <CloudRain size={16} aria-hidden="true" />
                      Current weather: {selectedCity.weather}
                    </span>
                    <button
                      type="button"
                      onClick={() => onViewCityAlerts(selectedCity.name)}
                      className="inline-flex items-center gap-2 rounded-lg bg-purple-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-purple-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2"
                    >
                      <Check size={16} aria-hidden="true" />
                      View {selectedCity.name} alerts
                    </button>
                  </div>
                </>
              );
            })()}
          </section>
        </div>
      )}
    </div>
  );
}
