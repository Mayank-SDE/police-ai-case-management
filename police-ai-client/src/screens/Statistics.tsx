import { useEffect, useState } from "react";
import {
  PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis,
  ResponsiveContainer, Legend, LineChart, Line,
  PieLabelRenderProps
} from "recharts";
import Loader from "../components/Loader";

// --- Interfaces for Data Types ---
interface CaseItem {
  uniqueId: number;
  title: string;
  forceLevel: string;
  priority: "High" | "Medium" | "Low";
  dateOfIncident: string;
  status: string;
  race: string;
  agencyInvolved: string;
  city: string;
}

interface ChartDataItem {
  name: string;
  value: number;
}

interface BarDataItem {
  label: string;
  count: number;
}

interface LineDataItem {
  month: string;
  count: number;
}

// --- Colors for charts ---
const COLORS = ["#ef4444", "#facc15", "#10b981", "#3b82f6", "#8b5cf6", "#ec4899"];

const Statistics = () => {
  const [cases, setCases] = useState<CaseItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCases = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/cases");
        const data = await response.json();
        setCases(data);
      } catch (error) {
        console.error("Error fetching cases:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCases();
  }, []);

  // --- Data Processing ---

  const priorityData: ChartDataItem[] = [
    { name: "High", value: cases.filter((c) => c.priority === "High").length },
    { name: "Medium", value: cases.filter((c) => c.priority === "Medium").length },
    { name: "Low", value: cases.filter((c) => c.priority === "Low").length },
  ];

  const forceLevelCounts: Record<string, number> = {};
  cases.forEach((c) => {
    forceLevelCounts[c.forceLevel] = (forceLevelCounts[c.forceLevel] || 0) + 1;
  });
  const forceLevelData: BarDataItem[] = Object.keys(forceLevelCounts).map((key) => ({
    label: key,
    count: forceLevelCounts[key],
  }));

  const raceCounts: Record<string, number> = {};
  cases.forEach((c) => {
    raceCounts[c.race] = (raceCounts[c.race] || 0) + 1;
  });
  const raceData: ChartDataItem[] = Object.keys(raceCounts).map((key) => ({
    name: key,
    value: raceCounts[key],
  }));

  const statusCounts: Record<string, number> = {};
  cases.forEach((c) => {
    statusCounts[c.status] = (statusCounts[c.status] || 0) + 1;
  });
  const statusData: ChartDataItem[] = Object.keys(statusCounts).map((key) => ({
    name: key,
    value: statusCounts[key],
  }));

  const monthCounts: Record<string, number> = {};
  cases.forEach((c) => {
    const month = new Date(c.dateOfIncident).toLocaleString('default', { month: 'short', year: 'numeric' });
    monthCounts[month] = (monthCounts[month] || 0) + 1;
  });
  const monthData: LineDataItem[] = Object.keys(monthCounts).map((key) => ({
    month: key,
    count: monthCounts[key],
  })).sort((a, b) => new Date(a.month).getTime() - new Date(b.month).getTime());

  if (loading) return <Loader />;

  return (
    <div className="p-6 animate-fade-in">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-8 text-center">
        📊 Advanced Statistics & Deep Insights
      </h1>

      <ChartContainer title="Priority Distribution">
        <PieResponsive data={priorityData} />
      </ChartContainer>

      <ChartContainer title="Force Level Analysis">
        <BarResponsive data={forceLevelData} />
      </ChartContainer>

      <ChartContainer title="Race/Ethnicity Distribution">
        <PieResponsive data={raceData} />
      </ChartContainer>

      <ChartContainer title="Case Status (Open/Closed)">
        <PieResponsive data={statusData} />
      </ChartContainer>

      <ChartContainer title="Cases Over Time">
        <LineResponsive data={monthData} />
      </ChartContainer>
    </div>
  );
};

export default Statistics;

// --- Chart Components (FULLY TYPED) ---

interface ChartContainerProps {
  title: string;
  children: React.ReactNode;
}

const ChartContainer = ({ title, children }: ChartContainerProps) => (
  <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg mb-10 max-w-5xl mx-auto">
    <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
      {title}
    </h2>
    {children}
  </div>
);

interface PieResponsiveProps {
  data: ChartDataItem[];
}

const PieResponsive = ({ data }: PieResponsiveProps) => (
  <ResponsiveContainer width="100%" height={300}>
    <PieChart>
      <Pie
        data={data}
        dataKey="value"
        nameKey="name"
        cx="50%"
        cy="50%"
        outerRadius={120}
        label={({ name, percent }: PieLabelRenderProps) =>
          percent !== undefined ? `${name} ${(percent * 100).toFixed(0)}%` : name
        }
      >
        {data.map((_, index) => (
          <Cell key={index} fill={COLORS[index % COLORS.length]} />
        ))}
      </Pie>
      <Tooltip />
      <Legend />
    </PieChart>
  </ResponsiveContainer>
);

interface BarResponsiveProps {
  data: BarDataItem[];
}

const BarResponsive = ({ data }: BarResponsiveProps) => (
  <ResponsiveContainer width="100%" height={300}>
    <BarChart data={data}>
      <XAxis dataKey="label" stroke="#8884d8" />
      <YAxis />
      <Tooltip />
      <Legend />
      <Bar dataKey="count" fill="#6366f1" radius={[10, 10, 0, 0]} />
    </BarChart>
  </ResponsiveContainer>
);

interface LineResponsiveProps {
  data: LineDataItem[];
}

const LineResponsive = ({ data }: LineResponsiveProps) => (
  <ResponsiveContainer width="100%" height={300}>
    <LineChart data={data}>
      <XAxis dataKey="month" stroke="#8884d8" />
      <YAxis />
      <Tooltip />
      <Legend />
      <Line type="monotone" dataKey="count" stroke="#10b981" strokeWidth={3} />
    </LineChart>
  </ResponsiveContainer>
);
