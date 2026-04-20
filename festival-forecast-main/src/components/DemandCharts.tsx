import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend, Area, AreaChart } from "recharts";
import { MonthlyData } from "@/data/agriculturalData";

interface DemandChartProps {
  data: MonthlyData[];
  productName: string;
}

export const DemandBarChart = ({ data, productName }: DemandChartProps) => (
  <div className="bg-card rounded-xl border border-border p-6">
    <h3 className="text-lg font-serif mb-4">Monthly Demand — {productName}</h3>
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(40 20% 88%)" />
        <XAxis dataKey="month" tick={{ fontSize: 12 }} />
        <YAxis tick={{ fontSize: 12 }} />
        <Tooltip
          contentStyle={{
            background: "hsl(40 30% 97%)",
            border: "1px solid hsl(40 20% 88%)",
            borderRadius: "8px",
            fontSize: "13px",
          }}
        />
        <Bar dataKey="demand" fill="hsl(150 35% 25%)" radius={[4, 4, 0, 0]} name="Actual Demand" />
        <Bar dataKey="predictedDemand" fill="hsl(42 85% 55%)" radius={[4, 4, 0, 0]} name="Predicted" />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

export const DemandTrendChart = ({ data, productName }: DemandChartProps) => (
  <div className="bg-card rounded-xl border border-border p-6">
    <h3 className="text-lg font-serif mb-4">Demand Trend & Festival Impact</h3>
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(40 20% 88%)" />
        <XAxis dataKey="month" tick={{ fontSize: 12 }} />
        <YAxis tick={{ fontSize: 12 }} />
        <Tooltip
          contentStyle={{
            background: "hsl(40 30% 97%)",
            border: "1px solid hsl(40 20% 88%)",
            borderRadius: "8px",
            fontSize: "13px",
          }}
        />
        <Legend />
        <Area type="monotone" dataKey="demand" stroke="hsl(150 35% 25%)" fill="hsl(150 35% 25% / 0.2)" name="Demand" />
        <Area type="monotone" dataKey="marketPrice" stroke="hsl(16 60% 50%)" fill="hsl(16 60% 50% / 0.15)" name="Market Price" />
      </AreaChart>
    </ResponsiveContainer>
  </div>
);

export const RainfallChart = ({ data }: { data: MonthlyData[] }) => (
  <div className="bg-card rounded-xl border border-border p-6">
    <h3 className="text-lg font-serif mb-4">Rainfall vs Demand Correlation</h3>
    <ResponsiveContainer width="100%" height={250}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(40 20% 88%)" />
        <XAxis dataKey="month" tick={{ fontSize: 12 }} />
        <YAxis yAxisId="left" tick={{ fontSize: 12 }} />
        <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12 }} />
        <Tooltip contentStyle={{ background: "hsl(40 30% 97%)", border: "1px solid hsl(40 20% 88%)", borderRadius: "8px", fontSize: "13px" }} />
        <Legend />
        <Line yAxisId="left" type="monotone" dataKey="demand" stroke="hsl(150 35% 25%)" strokeWidth={2} name="Demand" />
        <Line yAxisId="right" type="monotone" dataKey="rainfall" stroke="hsl(210 70% 50%)" strokeWidth={2} name="Rainfall (mm)" />
      </LineChart>
    </ResponsiveContainer>
  </div>
);
