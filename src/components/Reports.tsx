import { useMemo, useState } from "react";
import {
  AlertTriangle,
  BarChart3,
  CheckCircle,
  CloudRain,
  Download,
  FileText,
  Filter,
  TrendingUp,
} from "lucide-react";
import {
  Area,
  AreaChart,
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
} from "recharts";

interface ReportData {
  totalAccidents: number;
  predictedAccidents: number;
  preventedAccidents: number;
  accuracy: number;
  avgRiskScore: number;
}

interface Period {
  value: PeriodKey;
  label: string;
}

type PeriodKey = "week" | "month" | "year";
type VolumeMetric = "totalAccidents" | "predictedAccidents" | "preventedAccidents";

const reportData: Record<PeriodKey, ReportData> = {
  week: { totalAccidents: 234, predictedAccidents: 189, preventedAccidents: 45, accuracy: 87, avgRiskScore: 42 },
  month: { totalAccidents: 1024, predictedAccidents: 856, preventedAccidents: 168, accuracy: 84, avgRiskScore: 45 },
  year: { totalAccidents: 12847, predictedAccidents: 10234, preventedAccidents: 2613, accuracy: 82, avgRiskScore: 48 },
};

const cityFactors: Record<string, { volume: number; accuracy: number; risk: number }> = {
  all: { volume: 1, accuracy: 0, risk: 0 },
  Delhi: { volume: 0.28, accuracy: -2, risk: 12 },
  Mumbai: { volume: 0.23, accuracy: 1, risk: 8 },
  Bangalore: { volume: 0.18, accuracy: 2, risk: 1 },
  Chennai: { volume: 0.12, accuracy: 3, risk: -9 },
  Hyderabad: { volume: 0.11, accuracy: 1, risk: -3 },
  Pune: { volume: 0.08, accuracy: -1, risk: -5 },
};

const periods: Period[] = [
  { value: "week", label: "This Week" },
  { value: "month", label: "This Month" },
  { value: "year", label: "This Year" },
];

const cities = ["all", "Delhi", "Mumbai", "Bangalore", "Chennai", "Hyderabad", "Pune"];
const volumeMetricLabels: Record<VolumeMetric, string> = {
  totalAccidents: "Accidents",
  predictedAccidents: "Predicted",
  preventedAccidents: "Prevented",
};

const riskColors = ["#7c3aed", "#f97316", "#22c55e"];

function downloadCsv(filename: string, rows: string[][]) {
  const csv = rows
    .map((row) => row.map((value) => `"${value.replace(/"/g, '""')}"`).join(","))
    .join("\r\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export default function Reports(): JSX.Element {
  const [selectedPeriod, setSelectedPeriod] = useState<PeriodKey>("week");
  const [selectedCity, setSelectedCity] = useState<string>("all");
  const [volumeMetric, setVolumeMetric] = useState<VolumeMetric>("totalAccidents");
  const [selectedInsight, setSelectedInsight] = useState<string | null>(null);
  const [exportMessage, setExportMessage] = useState("");
  const [selectedTrendPeriod, setSelectedTrendPeriod] = useState<string | null>(null);

  const currentData = useMemo(() => {
    const base = reportData[selectedPeriod];
    const factor = cityFactors[selectedCity];
    return {
      totalAccidents: Math.round(base.totalAccidents * factor.volume),
      predictedAccidents: Math.round(base.predictedAccidents * factor.volume),
      preventedAccidents: Math.round(base.preventedAccidents * factor.volume),
      accuracy: Math.max(0, Math.min(100, base.accuracy + factor.accuracy)),
      avgRiskScore: Math.max(0, Math.min(100, base.avgRiskScore + factor.risk)),
    };
  }, [selectedCity, selectedPeriod]);

  const periodData = useMemo(() => {
    const labelsByPeriod: Record<PeriodKey, string[]> = {
      week: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      month: ["Week 1", "Week 2", "Week 3", "Week 4"],
      year: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    };
    const riskPatterns: Record<PeriodKey, number[]> = {
      week: [30, 45, 38, 50, 55, 60, 42],
      month: [38, 44, 49, 45],
      year: [35, 38, 42, 40, 46, 51, 56, 53, 49, 45, 43, 48],
    };
    const labels = labelsByPeriod[selectedPeriod];
    const risks = riskPatterns[selectedPeriod];
    return labels.map((label, index) => {
      const periodFactor = 0.72 + ((index * 17 + 13) % 42) / 100;
      const risk = Math.max(0, Math.min(100, risks[index] + cityFactors[selectedCity].risk));
      return {
        label,
        risk,
        totalAccidents: Math.round((currentData.totalAccidents / labels.length) * periodFactor),
        predictedAccidents: Math.round((currentData.predictedAccidents / labels.length) * periodFactor),
        preventedAccidents: Math.round((currentData.preventedAccidents / labels.length) * periodFactor),
      };
    });
  }, [currentData, selectedCity, selectedPeriod]);

  const volumeData = useMemo(
    () => periodData.map((item) => ({ name: item.label, value: item[volumeMetric] })),
    [periodData, volumeMetric],
  );
  const riskDistribution = [
    { name: "Predicted", value: currentData.predictedAccidents },
    { name: "Prevented", value: currentData.preventedAccidents },
  ].filter((item) => item.value > 0);

  const weatherMultiplier = selectedCity === "Mumbai" ? 1.35 : selectedCity === "Delhi" ? 1.15 : selectedCity === "Chennai" ? 0.82 : 1;
  const weatherData = [
    { name: "Clear", impact: Math.round(18 * weatherMultiplier) },
    { name: "Rain", impact: Math.round(46 * weatherMultiplier) },
    { name: "Fog", impact: Math.round(34 * weatherMultiplier) },
    { name: "Severe", impact: Math.round(67 * weatherMultiplier) },
  ];

  const handleExportCsv = () => {
    setExportMessage("");
    try {
      downloadCsv(`traffic-report-${selectedCity}-${selectedPeriod}.csv`, [
        ["Report", "Value", "Period", "City"],
        ["Total Accidents", String(currentData.totalAccidents), selectedPeriod, selectedCity],
        ["Predicted Accidents", String(currentData.predictedAccidents), selectedPeriod, selectedCity],
        ["Prevented Accidents", String(currentData.preventedAccidents), selectedPeriod, selectedCity],
        ["Accuracy (%)", String(currentData.accuracy), selectedPeriod, selectedCity],
        ["Average Risk Score (%)", String(currentData.avgRiskScore), selectedPeriod, selectedCity],
        [],
        ["Period", "Accidents", "Predicted", "Prevented", "Risk Score"],
        ...periodData.map((item) => [
          item.label,
          String(item.totalAccidents),
          String(item.predictedAccidents),
          String(item.preventedAccidents),
          String(item.risk),
        ]),
      ]);
      setExportMessage("CSV report downloaded.");
    } catch (error) {
      console.error("Could not export CSV report:", error);
      setExportMessage("Could not create the CSV report. Please try again.");
    }
  };

  const handleExportPdf = async () => {
    setExportMessage("");
    try {
      const { jsPDF } = await import("jspdf");
      const pdf = new jsPDF();
      pdf.setFontSize(18);
      pdf.text("TRAAP Traffic Analytics Report", 14, 20);
      pdf.setFontSize(10);
      pdf.text(`Period: ${periods.find((period) => period.value === selectedPeriod)?.label ?? selectedPeriod}`, 14, 30);
      pdf.text(`City: ${selectedCity === "all" ? "All Cities" : selectedCity}`, 14, 36);
      pdf.text("Illustrative sample estimates; not live verified incident counts.", 14, 44);
      pdf.setFontSize(12);
      pdf.text("Summary", 14, 58);
      pdf.setFontSize(10);
      [
        `Total accidents: ${currentData.totalAccidents.toLocaleString()}`,
        `Predicted accidents: ${currentData.predictedAccidents.toLocaleString()}`,
        `Prevented accidents: ${currentData.preventedAccidents.toLocaleString()}`,
        `Accuracy: ${currentData.accuracy}%`,
        `Average risk score: ${currentData.avgRiskScore}%`,
      ].forEach((line, index) => pdf.text(line, 14, 66 + index * 7));
      pdf.setFontSize(12);
      pdf.text("Period breakdown", 14, 110);
      pdf.setFontSize(10);
      pdf.text("Period     Accidents     Predicted     Prevented     Risk", 14, 118);
      periodData.forEach((item, index) => {
        pdf.text(
          `${item.label}     ${item.totalAccidents}     ${item.predictedAccidents}     ${item.preventedAccidents}     ${item.risk}%`,
          14,
          126 + index * 7,
        );
      });
      pdf.save(`traffic-report-${selectedCity}-${selectedPeriod}.pdf`);
      setExportMessage("PDF report downloaded.");
    } catch (error) {
      console.error("Could not export PDF report:", error);
      setExportMessage("Could not create the PDF report. Please try again.");
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="mb-8">
        <div className="mb-2 flex items-center space-x-3">
          <BarChart3 size={32} className="text-purple-600" />
          <h2 className="text-3xl font-bold text-gray-900">Reports &amp; Analytics</h2>
        </div>
        <p className="text-gray-600">Explore traffic patterns and performance metrics</p>
        <p className="mt-2 text-xs text-gray-500">
          Mock dashboard analytics · Values are sample estimates, not live verified incident counts
        </p>
      </div>

      <div className="mb-8 rounded-xl bg-white p-6 shadow-lg">
        <div className="mb-4 flex items-center space-x-4">
          <Filter size={20} className="text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900">Report Filters</h3>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="report-period" className="mb-2 block text-sm font-medium text-gray-700">Time Period</label>
            <select
              id="report-period"
              value={selectedPeriod}
              onChange={(event) => {
                setSelectedPeriod(event.target.value as PeriodKey);
                setSelectedInsight(null);
              }}
              className="w-full rounded-lg border border-gray-300 p-3 focus:border-transparent focus:ring-2 focus:ring-purple-500"
            >
              {periods.map((period) => <option key={period.value} value={period.value}>{period.label}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="report-city" className="mb-2 block text-sm font-medium text-gray-700">City</label>
            <select
              id="report-city"
              value={selectedCity}
              onChange={(event) => {
                setSelectedCity(event.target.value);
                setSelectedInsight(null);
              }}
              className="w-full rounded-lg border border-gray-300 p-3 focus:border-transparent focus:ring-2 focus:ring-purple-500"
            >
              {cities.map((city) => <option key={city} value={city}>{city === "all" ? "All Cities" : city}</option>)}
            </select>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {periods.map((period) => (
            <button
              type="button"
              key={period.value}
              onClick={() => {
                setSelectedPeriod(period.value);
                setSelectedInsight(null);
              }}
              aria-pressed={selectedPeriod === period.value}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 ${
                selectedPeriod === period.value ? "bg-purple-700 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {period.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-5">
        <div className="rounded-lg bg-white p-6 shadow-md">
          <div className="mb-2 flex items-center space-x-2">
            <AlertTriangle size={20} className="text-red-600" />
            <span className="text-sm font-medium text-gray-600">Total Accidents</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{currentData.totalAccidents.toLocaleString()}</p>
        </div>
        <div className="rounded-lg bg-white p-6 shadow-md">
          <div className="mb-2 flex items-center space-x-2">
            <TrendingUp size={20} className="text-blue-600" />
            <span className="text-sm font-medium text-gray-600">Predicted</span>
          </div>
          <p className="text-3xl font-bold text-blue-600">{currentData.predictedAccidents.toLocaleString()}</p>
        </div>
        <div className="rounded-lg bg-white p-6 shadow-md">
          <div className="mb-2 flex items-center space-x-2">
            <CheckCircle size={20} className="text-green-600" />
            <span className="text-sm font-medium text-gray-600">Prevented</span>
          </div>
          <p className="text-3xl font-bold text-green-600">{currentData.preventedAccidents.toLocaleString()}</p>
        </div>
        <div className="rounded-lg bg-white p-6 shadow-md">
          <div className="mb-2 flex items-center space-x-2">
            <BarChart3 size={20} className="text-purple-600" />
            <span className="text-sm font-medium text-gray-600">Accuracy</span>
          </div>
          <p className="text-3xl font-bold text-purple-600">{currentData.accuracy}%</p>
        </div>
        <div className="rounded-lg bg-white p-6 shadow-md">
          <div className="mb-2 flex items-center space-x-2">
            <TrendingUp size={20} className="text-orange-600" />
            <span className="text-sm font-medium text-gray-600">Avg Risk</span>
          </div>
          <p className="text-3xl font-bold text-orange-600">{currentData.avgRiskScore}%</p>
        </div>
      </div>

      <section className="mb-8 rounded-xl bg-white p-6 shadow-lg">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Interactive Analytics</h3>
            <p className="text-sm text-gray-500">
              {selectedCity === "all" ? "All cities" : selectedCity} · {periods.find((period) => period.value === selectedPeriod)?.label}
            </p>
          </div>
          {selectedInsight && (
            <p role="status" className="rounded-lg bg-purple-50 px-3 py-2 text-sm text-purple-800">{selectedInsight}</p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <article className="rounded-xl border border-gray-100 p-4">
            <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
              <div>
                <h4 className="font-semibold text-gray-900">Incident volume</h4>
                <p className="text-xs text-gray-500">Select a metric and click a bar for details</p>
              </div>
              <select
                aria-label="Select incident chart metric"
                value={volumeMetric}
                onChange={(event) => setVolumeMetric(event.target.value as VolumeMetric)}
                className="rounded-lg border border-gray-200 px-2 py-1.5 text-xs text-gray-700"
              >
                {Object.entries(volumeMetricLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            </div>
            <div className="h-64" aria-label="Interactive incident volume bar chart">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={volumeData} margin={{ top: 8, right: 12, left: -16, bottom: 4 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(value) => [Number(value).toLocaleString(), volumeMetricLabels[volumeMetric]]} />
                  <Bar
                    dataKey="value"
                    name={volumeMetricLabels[volumeMetric]}
                    fill="#7c3aed"
                    radius={[5, 5, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {volumeData.map((item) => (
                <button
                  type="button"
                  key={item.name}
                  onClick={() => setSelectedInsight(`${item.name}: ${item.value.toLocaleString()} ${volumeMetricLabels[volumeMetric].toLowerCase()}`)}
                  className="rounded-md bg-purple-50 px-2.5 py-1.5 text-xs font-medium text-purple-800 hover:bg-purple-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
                >
                  {item.name}: {item.value.toLocaleString()}
                </button>
              ))}
            </div>
          </article>

          <article className="rounded-xl border border-gray-100 p-4">
            <div className="mb-4">
              <h4 className="font-semibold text-gray-900">Risk score trend</h4>
              <p className="text-xs text-gray-500">Hover over points to inspect each interval</p>
            </div>
            <div className="h-64" aria-label="Risk score area chart">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={periodData} margin={{ top: 8, right: 12, left: -16, bottom: 4 }}>
                  <defs>
                    <linearGradient id="reportRiskGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} tickFormatter={(value: number) => `${value}%`} />
                  <Tooltip formatter={(value) => [`${value}%`, "Risk score"]} />
                  <Area type="monotone" dataKey="risk" stroke="#10b981" strokeWidth={3} fill="url(#reportRiskGradient)" activeDot={{ r: 6 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {periodData.map((item) => (
                <button
                  type="button"
                  key={item.label}
                  aria-pressed={selectedTrendPeriod === item.label}
                  onClick={() => {
                    setSelectedTrendPeriod(item.label);
                    setSelectedInsight(`${item.label}: ${item.risk}% average risk score`);
                  }}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                    selectedTrendPeriod === item.label ? "bg-emerald-100 text-emerald-900" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {item.label}: {item.risk}%
                </button>
              ))}
            </div>
          </article>

          <article className="rounded-xl border border-gray-100 p-4">
            <div className="mb-4">
              <h4 className="font-semibold text-gray-900">Accident breakdown</h4>
              <p className="text-xs text-gray-500">Predicted and prevented counts within the selected total</p>
            </div>
            <div className="grid grid-cols-1 items-center gap-2 sm:grid-cols-2">
              <div className="h-56 min-w-0" aria-label="Prediction outcome donut chart">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={riskDistribution}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={55}
                      outerRadius={85}
                      paddingAngle={3}
                      onClick={(entry) => setSelectedInsight(`${entry.name}: ${Number(entry.value).toLocaleString()} incidents`)}
                      cursor="pointer"
                    >
                      {riskDistribution.map((item, index) => <Cell key={item.name} fill={riskColors[index % riskColors.length]} />)}
                    </Pie>
                    <Tooltip formatter={(value) => [Number(value).toLocaleString(), "Incidents"]} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-3">
                {riskDistribution.map((item, index) => (
                  <button
                    type="button"
                    key={item.name}
                    onClick={() => setSelectedInsight(`${item.name}: ${item.value.toLocaleString()} incidents`)}
                    className="flex w-full items-center justify-between gap-3 rounded-lg p-2 text-left hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
                  >
                    <span className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="h-3 w-3 rounded-full" style={{ backgroundColor: riskColors[index % riskColors.length] }} />
                      {item.name}
                    </span>
                    <span className="font-semibold text-gray-900">{item.value.toLocaleString()}</span>
                  </button>
                ))}
              </div>
            </div>
          </article>

          <article className="rounded-xl border border-gray-100 p-4">
            <div className="mb-4 flex items-start gap-3">
              <CloudRain size={19} className="mt-0.5 text-blue-600" aria-hidden="true" />
              <div>
                <h4 className="font-semibold text-gray-900">Weather impact index</h4>
                <p className="text-xs text-gray-500">Illustrative relative impact · click a bar to inspect</p>
              </div>
            </div>
            <div className="h-64" aria-label="Weather impact bar chart">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weatherData} layout="vertical" margin={{ top: 4, right: 12, left: 8, bottom: 4 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                  <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} />
                  <YAxis type="category" dataKey="name" width={58} tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(value) => [`${value}/100`, "Impact index"]} />
                  <Bar
                    dataKey="impact"
                    name="Impact index"
                    radius={[0, 5, 5, 0]}
                  >
                    {weatherData.map((item, index) => <Cell key={item.name} fill={["#22c55e", "#3b82f6", "#94a3b8", "#ef4444"][index]} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {weatherData.map((item) => (
                <button
                  type="button"
                  key={item.name}
                  onClick={() => setSelectedInsight(`${item.name}: ${item.impact}/100 illustrative impact index`)}
                  className="rounded-md bg-blue-50 px-2.5 py-1.5 text-xs font-medium text-blue-800 hover:bg-blue-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  {item.name}: {item.impact}
                </button>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="rounded-xl bg-white p-6 shadow-lg print:hidden">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Export Reports</h3>
            <p className="mt-1 text-sm text-gray-500">Export the currently selected period and city</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleExportPdf}
              className="flex items-center space-x-2 rounded-lg bg-purple-600 px-4 py-2 text-white transition-colors hover:bg-purple-700"
            >
              <Download size={16} />
              <span>Export PDF</span>
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              className="flex items-center space-x-2 rounded-lg bg-green-600 px-4 py-2 text-white transition-colors hover:bg-green-700"
            >
              <FileText size={16} />
              <span>Export CSV</span>
            </button>
          </div>
        </div>
        {exportMessage && <p role="status" className="mb-3 text-sm text-gray-600">{exportMessage}</p>}
        <p className="text-xs text-gray-500">
          CSV and PDF exports use the currently selected city and period.
        </p>
      </section>
    </div>
  );
}
