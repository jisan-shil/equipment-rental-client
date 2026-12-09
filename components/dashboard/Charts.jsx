"use client";

import {
  Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart,
  Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";

const COLORS = [
  "var(--color-primary)",
  "var(--color-accent)",
  "var(--color-info)",
  "var(--color-warning)",
  "var(--color-success)",
  "var(--color-error)",
];
const tick = { fill: "currentColor", fontSize: 12 };
const tooltipStyle = {
  background: "var(--color-base-100)",
  border: "1px solid var(--color-base-300)",
  borderRadius: 8,
  color: "var(--color-base-content)",
};

export function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-4 rounded-box border border-base-300 bg-base-100 p-5 shadow-sm">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-primary/10 text-xl text-primary">
        <Icon />
      </span>
      <div>
        <p className="text-sm opacity-70">{label}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  );
}

export function ChartCard({ title, children }) {
  return (
    <div className="rounded-box border border-base-300 bg-base-100 p-5 shadow-sm">
      <h3 className="mb-4 font-semibold">{title}</h3>
      <div className="h-72 w-full">{children}</div>
    </div>
  );
}

export function BarBox({ data, xKey, dataKey, name }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-base-300)" />
        <XAxis dataKey={xKey} tick={tick} stroke="var(--color-base-300)" />
        <YAxis tick={tick} stroke="var(--color-base-300)" allowDecimals={false} />
        <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--color-base-200)" }} />
        <Bar dataKey={dataKey} name={name} fill="var(--color-primary)" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function LineBox({ data, xKey, dataKey, name }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-base-300)" />
        <XAxis dataKey={xKey} tick={tick} stroke="var(--color-base-300)" />
        <YAxis tick={tick} stroke="var(--color-base-300)" />
        <Tooltip contentStyle={tooltipStyle} />
        <Line
          type="monotone"
          dataKey={dataKey}
          name={name}
          stroke="var(--color-accent)"
          strokeWidth={3}
          dot={{ r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function DonutBox({ data }) {
  if (!data?.length) {
    return <p className="grid h-full place-items-center text-sm opacity-60">No data yet</p>;
  }
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={3}>
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} stroke="none" />
          ))}
        </Pie>
        <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: "var(--color-base-content)" }} />
        <Legend wrapperStyle={{ fontSize: 12 }} />
      </PieChart>
    </ResponsiveContainer>
  );
}