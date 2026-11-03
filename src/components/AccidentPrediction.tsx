import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Brain,
  Calendar,
  Clock,
  Cloud,
  Gauge,
  MapPin,
  RefreshCw,
  Target,
  TrendingUp,
} from 'lucide-react';
import axios from 'axios';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

interface Prediction {
  id: string;
  city: string;
  riskScore: number;
  riskLevel: string;
  weatherCondition: string;
  features: {
    speed: number;
    density: number;
    weather: number;
    time: number;
  };
  timestamp: string;
}

type RiskFilter = 'all' | 'high' | 'moderate' | 'low';
type SortOrder = 'risk-desc' | 'risk-asc' | 'city';

const riskColors = {
  high: '#ef4444',
  moderate: '#f97316',
  low: '#22c55e',
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function parsePrediction(value: unknown, index: number): Prediction | null {
  if (!isRecord(value) || !isRecord(value.features)) return null;

  const { city, riskScore, confidence, riskLevel, weatherCondition, timestamp } = value;
  const { speed, density, weather, time } = value.features;
  if (
    typeof city !== 'string' ||
    typeof riskScore !== 'number' ||
    !Number.isFinite(riskScore) ||
    typeof confidence !== 'number' ||
    !Number.isFinite(confidence) ||
    typeof riskLevel !== 'string' ||
    typeof weatherCondition !== 'string' ||
    typeof timestamp !== 'string' ||
    typeof speed !== 'number' ||
    !Number.isFinite(speed) ||
    typeof density !== 'number' ||
    !Number.isFinite(density) ||
    typeof weather !== 'number' ||
    !Number.isFinite(weather) ||
    typeof time !== 'number' ||
    !Number.isFinite(time)
  ) {
    return null;
  }

  return {
    id: `${city}-${timestamp}-${index}`,
    city,
    riskScore: Math.max(0, Math.min(100, Math.round(riskScore))),
    riskLevel,
    weatherCondition,
    features: {
      speed,
      density,
      weather,
      time,
    },
    timestamp,
  };
}

function getRiskCategory(score: number): Exclude<RiskFilter, 'all'> {
  if (score >= 70) return 'high';
  if (score >= 40) return 'moderate';
  return 'low';
}

function getRiskColorClass(score: number) {
  if (score >= 70) return 'text-red-600 bg-red-100';
  if (score >= 40) return 'text-orange-600 bg-orange-100';
  return 'text-green-600 bg-green-100';
}

function formatTime(timestamp: string) {
  const date = new Date(timestamp);
  return Number.isNaN(date.getTime()) ? timestamp : date.toLocaleTimeString();
}

export default function AccidentPrediction() {
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [lastUpdated, setLastUpdated] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState('');
  const [dataSource, setDataSource] = useState<'backend' | 'demo'>('backend');
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [cityFilter, setCityFilter] = useState('all');
  const [riskFilter, setRiskFilter] = useState<RiskFilter>('all');
  const [sortOrder, setSortOrder] = useState<SortOrder>('risk-desc');

  const fetchPredictions = useCallback(async (showLoading: boolean) => {
    if (showLoading) setIsRefreshing(true);
    try {
      const predictionEndpoint = import.meta.env.DEV
        ? 'http://localhost:5000/api/predict'
        : '/api/predict';
      const response = await axios.get<unknown>(predictionEndpoint);
      if (!Array.isArray(response.data)) {
        throw new Error('The prediction service returned an unexpected response.');
      }

      const parsed = response.data
        .map(parsePrediction)
        .filter((prediction): prediction is Prediction => prediction !== null);
      if (parsed.length !== response.data.length) {
        throw new Error('Some prediction records were incomplete and could not be displayed.');
      }

      setPredictions(parsed);
      setLastUpdated(new Date().toLocaleTimeString());
      setDataSource(response.headers['x-traap-data-source'] === 'demo' ? 'demo' : 'backend');
      setErrorMessage('');
    } catch (error) {
      console.error('Error fetching accident predictions:', error);
      setErrorMessage(
        axios.isAxiosError(error)
          ? error.response
            ? 'The prediction service returned an error. Please try again.'
            : 'Could not connect to the prediction service. Check that the backend and ML service are running.'
          : error instanceof Error
            ? error.message
            : 'Unable to load predictions. Please try again.',
      );
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void fetchPredictions(false);
    const interval = window.setInterval(() => {
      void fetchPredictions(false);
    }, 15000);
    return () => window.clearInterval(interval);
  }, [fetchPredictions]);

  const cityOptions = useMemo(
    () => [...new Set(predictions.map((prediction) => prediction.city))].sort(),
    [predictions],
  );

  const visiblePredictions = useMemo(() => predictions
    .filter((prediction) => cityFilter === 'all' || prediction.city === cityFilter)
    .filter((prediction) => riskFilter === 'all' || getRiskCategory(prediction.riskScore) === riskFilter)
    .sort((a, b) => {
      if (sortOrder === 'city') return a.city.localeCompare(b.city);
      return sortOrder === 'risk-desc'
        ? b.riskScore - a.riskScore
        : a.riskScore - b.riskScore;
    }), [cityFilter, predictions, riskFilter, sortOrder]);

  const averageRisk = visiblePredictions.length > 0
    ? Math.round(visiblePredictions.reduce((sum, prediction) => sum + prediction.riskScore, 0) / visiblePredictions.length)
    : 0;
  const highRiskCount = visiblePredictions.filter((prediction) => prediction.riskScore >= 70).length;
  const highRiskShare = visiblePredictions.length > 0
    ? Math.round((highRiskCount / visiblePredictions.length) * 100)
    : 0;
  const riskDistribution = [
    { name: 'High', value: visiblePredictions.filter((item) => item.riskScore >= 70).length, color: riskColors.high },
    { name: 'Moderate', value: visiblePredictions.filter((item) => item.riskScore >= 40 && item.riskScore < 70).length, color: riskColors.moderate },
    { name: 'Low', value: visiblePredictions.filter((item) => item.riskScore < 40).length, color: riskColors.low },
  ].filter((item) => item.value > 0);

  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="mb-8">
        <div className="mb-2 flex items-center space-x-3">
          <Brain size={32} className="text-purple-600" />
          <h2 className="text-3xl font-bold text-gray-900">Accident Prediction</h2>
        </div>
        <p className="text-gray-600">AI-powered accident prediction and prevention system</p>
        <p className="mt-2 text-xs text-gray-500">
          {dataSource === 'demo'
            ? 'Vercel demo predictions · Sample data, not live model output'
            : 'Local backend model output · Traffic/weather feed uses mock data · Risk score is an estimate'}
          {' · '}Refreshes every 15 seconds
        </p>
      </div>

      {errorMessage && (
        <div role="alert" className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          <span>
            {errorMessage}
            {predictions.length > 0 && <span className="ml-1">Showing the last successful snapshot.</span>}
          </span>
          <button
            type="button"
            onClick={() => void fetchPredictions(true)}
            disabled={isRefreshing}
            className="inline-flex items-center gap-2 rounded-md bg-white px-3 py-1.5 font-semibold text-red-700 shadow-sm hover:bg-red-100 disabled:opacity-60"
          >
            <RefreshCw size={14} className={isRefreshing ? 'animate-spin' : ''} />
            Retry
          </button>
        </div>
      )}

      {/* Summary Stats */}
      <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-4">
        <div className="rounded-lg bg-white p-6 shadow-md">
          <div className="mb-2 flex items-center space-x-2">
            <Target size={20} className="text-blue-600" />
            <span className="text-sm font-medium text-gray-600">Matching Predictions</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{visiblePredictions.length}</p>
        </div>
        <div className="rounded-lg bg-white p-6 shadow-md">
          <div className="mb-2 flex items-center space-x-2">
            <AlertTriangle size={20} className="text-red-600" />
            <span className="text-sm font-medium text-gray-600">High Risk</span>
          </div>
          <p className="text-3xl font-bold text-red-600">{highRiskCount}</p>
          <p className="mt-1 text-xs text-gray-500">{highRiskShare}% of matching predictions</p>
        </div>
        <div className="rounded-lg bg-white p-6 shadow-md">
          <div className="mb-2 flex items-center space-x-2">
            <TrendingUp size={20} className="text-green-600" />
            <span className="text-sm font-medium text-gray-600">Average Risk Probability</span>
          </div>
          <p className="text-3xl font-bold text-green-600">{averageRisk}%</p>
        </div>
        <div className="rounded-lg bg-white p-6 shadow-md">
          <div className="mb-2 flex items-center space-x-2">
            <Calendar size={20} className="text-purple-600" />
            <span className="text-sm font-medium text-gray-600">Last Updated</span>
          </div>
          <p className="text-lg font-bold text-gray-900">{lastUpdated || (isLoading ? 'Loading...' : 'Not available')}</p>
        </div>
      </div>

      {/* Live Analytics */}
      <div className="mb-8 grid grid-cols-1 gap-6 xl:grid-cols-2">
        <section className="rounded-xl border border-gray-100 bg-white p-6 shadow-lg">
          <div className="mb-5 flex items-start justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Current risk by city</h3>
              <p className="text-sm text-gray-500">Use the city filter below to focus predictions</p>
            </div>
            <Gauge size={20} className="text-purple-600" aria-hidden="true" />
          </div>
          {visiblePredictions.length > 0 ? (
            <div className="h-64 w-full" aria-label="Bar chart comparing current risk by city">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={visiblePredictions} margin={{ top: 8, right: 12, left: -16, bottom: 4 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="city" tick={{ fontSize: 12 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} tickFormatter={(value: number) => `${value}%`} />
                  <Tooltip formatter={(value) => [`${value}%`, 'Risk probability']} />
                  <Bar
                    dataKey="riskScore"
                    name="Risk probability"
                    radius={[6, 6, 0, 0]}
                  >
                    {visiblePredictions.map((prediction) => (
                      <Cell key={prediction.id} fill={riskColors[getRiskCategory(prediction.riskScore)]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="flex h-64 items-center justify-center text-sm text-gray-500">
              {isLoading ? 'Loading live city risk...' : 'No predictions match the selected filters.'}
            </div>
          )}
          <div className="mt-2 flex flex-wrap gap-4 text-xs text-gray-600">
            {Object.entries(riskColors).map(([level, color]) => (
              <span key={level} className="flex items-center gap-2 capitalize">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: color }} />
                {level} risk
              </span>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-gray-100 bg-white p-6 shadow-lg">
          <div className="mb-5 flex items-start justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Risk distribution</h3>
              <p className="text-sm text-gray-500">Breakdown of the current filtered snapshot</p>
            </div>
            <AlertTriangle size={20} className="text-orange-500" aria-hidden="true" />
          </div>
          {riskDistribution.length > 0 ? (
            <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-2">
              <div className="h-56 min-w-0" aria-label="Pie chart showing current risk distribution">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={riskDistribution}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={55}
                      outerRadius={85}
                      paddingAngle={4}
                    >
                      {riskDistribution.map((item) => (
                        <Cell key={item.name} fill={item.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-4">
                {riskDistribution.map((item) => (
                  <div key={item.name} className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                      {item.name} risk
                    </span>
                    <span className="font-semibold text-gray-900">{item.value} <span className="font-normal text-gray-500">{item.value === 1 ? 'prediction' : 'predictions'}</span></span>
                  </div>
                ))}
                <p className="border-t border-gray-100 pt-3 text-xs leading-relaxed text-gray-500">
                  Risk groups use the dashboard thresholds: high ≥70%, moderate 40–69%, low &lt;40%.
                </p>
              </div>
            </div>
          ) : (
            <div className="flex h-64 items-center justify-center text-sm text-gray-500">
              {isLoading ? 'Loading risk distribution...' : 'Risk distribution will appear when predictions are available.'}
            </div>
          )}
        </section>
      </div>

      {/* Predictions List */}
      <section className="rounded-xl bg-white p-6 shadow-lg">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Active Predictions</h3>
            <p className="mt-1 text-sm text-gray-500">
              {visiblePredictions.length} of {predictions.length} current predictions
            </p>
          </div>
          <button
            type="button"
            onClick={() => void fetchPredictions(true)}
            disabled={isRefreshing}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw size={16} className={isRefreshing ? 'animate-spin' : ''} />
            Refresh
          </button>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-3 md:grid-cols-3">
          <label className="text-sm font-medium text-gray-700">
            City
            <select
              value={cityFilter}
              onChange={(event) => setCityFilter(event.target.value)}
              className="mt-1.5 w-full rounded-lg border border-gray-300 bg-white p-2.5 font-normal focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-100"
            >
              <option value="all">All cities</option>
              {cityOptions.map((city) => <option key={city} value={city}>{city}</option>)}
            </select>
          </label>
          <label className="text-sm font-medium text-gray-700">
            Risk level
            <select
              value={riskFilter}
              onChange={(event) => setRiskFilter(event.target.value as RiskFilter)}
              className="mt-1.5 w-full rounded-lg border border-gray-300 bg-white p-2.5 font-normal focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-100"
            >
              <option value="all">All risk levels</option>
              <option value="high">High (70%+)</option>
              <option value="moderate">Moderate (40–69%)</option>
              <option value="low">Low (under 40%)</option>
            </select>
          </label>
          <label className="text-sm font-medium text-gray-700">
            Sort
            <select
              value={sortOrder}
              onChange={(event) => setSortOrder(event.target.value as SortOrder)}
              className="mt-1.5 w-full rounded-lg border border-gray-300 bg-white p-2.5 font-normal focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-100"
            >
              <option value="risk-desc">Highest risk first</option>
              <option value="risk-asc">Lowest risk first</option>
              <option value="city">City name</option>
            </select>
          </label>
        </div>

        {visiblePredictions.length === 0 ? (
          <p className="rounded-lg bg-gray-50 px-4 py-8 text-center text-sm text-gray-500">
            {isLoading ? 'Loading live predictions...' : predictions.length === 0 ? 'No live predictions are available yet.' : 'No predictions match these filters.'}
          </p>
        ) : (
          <div className="space-y-4">
            {visiblePredictions.map((prediction) => (
              <article key={prediction.id} className="rounded-lg border border-gray-200 p-6 transition-shadow duration-200 hover:shadow-md">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center space-x-3">
                    <MapPin size={20} className="text-purple-600" aria-hidden="true" />
                    <h4 className="font-semibold text-gray-900">{prediction.city}</h4>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 text-xs text-gray-500">
                      <Clock size={13} aria-hidden="true" /> {formatTime(prediction.timestamp)}
                    </span>
                    <span className={`rounded-full px-3 py-1 text-sm font-medium ${getRiskColorClass(prediction.riskScore)}`}>
                      {getRiskCategory(prediction.riskScore)} risk
                    </span>
                  </div>
                </div>

                <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <p className="mb-1 text-sm text-gray-500">Risk probability</p>
                    <p className="text-xl font-bold text-gray-900">{prediction.riskScore}%</p>
                  </div>
                  <div>
                    <p className="mb-1 text-sm text-gray-500">Traffic density</p>
                    <p className="text-xl font-bold text-blue-600">{Math.round(prediction.features.density * 200)} <span className="text-sm font-medium">vehicles/km</span></p>
                  </div>
                  <div>
                    <p className="mb-1 text-sm text-gray-500">Weather</p>
                    <p className="flex items-center gap-2 font-semibold text-gray-900">
                      <Cloud size={16} className="text-gray-500" aria-hidden="true" />{prediction.weatherCondition}
                    </p>
                  </div>
                  <div>
                    <p className="mb-1 text-sm text-gray-500">Average speed</p>
                    <p className="font-semibold text-gray-900">{prediction.features.speed} km/h</p>
                  </div>
                </div>

                <div className="mb-3 h-3 w-full rounded-full bg-gray-200" role="progressbar" aria-label={`${prediction.city} risk probability`} aria-valuenow={prediction.riskScore} aria-valuemin={0} aria-valuemax={100}>
                  <div
                    className={`h-3 rounded-full transition-all duration-500 ${
                      prediction.riskScore >= 70 ? 'bg-red-500' :
                      prediction.riskScore >= 40 ? 'bg-orange-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${prediction.riskScore}%` }}
                  />
                </div>

                <details className="mt-4 border-t border-gray-100 pt-3">
                  <summary className="cursor-pointer text-sm font-medium text-purple-700 hover:text-purple-900">
                    Inspect model inputs
                  </summary>
                  <div className="mt-3 grid grid-cols-1 gap-3 text-sm sm:grid-cols-3">
                    <p className="rounded-md bg-gray-50 p-3 text-gray-600">
                      Traffic density <span className="block font-semibold text-gray-900">{Math.round(prediction.features.density * 200)} vehicles/km</span>
                    </p>
                    <p className="rounded-md bg-gray-50 p-3 text-gray-600">
                      Weather input code <span className="block font-semibold text-gray-900">{prediction.features.weather}</span>
                    </p>
                    <p className="rounded-md bg-gray-50 p-3 text-gray-600">
                      Prediction hour <span className="block font-semibold text-gray-900">{prediction.features.time}:00</span>
                    </p>
                  </div>
                </details>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
