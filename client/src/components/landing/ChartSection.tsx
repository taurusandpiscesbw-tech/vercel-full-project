import { useState } from "react";
import { motion } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const data7d_before = [
  { name: 'Mon', queries: 24, qualified: 2, time: 12 },
  { name: 'Tue', queries: 28, qualified: 3, time: 14 },
  { name: 'Wed', queries: 35, qualified: 4, time: 18 },
  { name: 'Thu', queries: 30, qualified: 3, time: 15 },
  { name: 'Fri', queries: 22, qualified: 2, time: 11 },
  { name: 'Sat', queries: 15, qualified: 1, time: 8 },
  { name: 'Sun', queries: 10, qualified: 1, time: 5 },
];

const data7d_after = [
  { name: 'Mon', queries: 12, qualified: 8, time: 2 },
  { name: 'Tue', queries: 15, qualified: 10, time: 3 },
  { name: 'Wed', queries: 18, qualified: 12, time: 3 },
  { name: 'Thu', queries: 14, qualified: 9, time: 2 },
  { name: 'Fri', queries: 10, qualified: 7, time: 2 },
  { name: 'Sat', queries: 8, qualified: 5, time: 1 },
  { name: 'Sun', queries: 6, qualified: 4, time: 1 },
];

const data30d_before = Array.from({ length: 15 }, (_, i) => ({
    name: `Day ${i * 2 + 1}`,
    queries: Math.floor(Math.random() * 20) + 20,
    qualified: Math.floor(Math.random() * 3) + 1,
    time: Math.floor(Math.random() * 10) + 10,
}));

const data30d_after = Array.from({ length: 15 }, (_, i) => ({
    name: `Day ${i * 2 + 1}`,
    queries: Math.floor(Math.random() * 10) + 5,
    qualified: Math.floor(Math.random() * 8) + 4,
    time: Math.floor(Math.random() * 2) + 1,
}));

export default function ChartSection() {
  const [range, setRange] = useState("7d");
  const [scenario, setScenario] = useState("before");

  const getData = () => {
    if (range === "7d") return scenario === "before" ? data7d_before : data7d_after;
    return scenario === "before" ? data30d_before : data30d_after;
  };

  return (
    <section className="py-24 bg-slate-50 border-t border-slate-100">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-12">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">
              Reduce low-quality enquiries.
              <br className="hidden md:block" />
              Increase qualified conversations.
            </h2>
            <p className="text-slate-500">
               Illustrative example. Your results depend on traffic + offer.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 bg-white p-2 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex gap-2">
                <button
                    onClick={() => setRange("7d")}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${range === "7d" ? "bg-slate-100 text-slate-900" : "text-slate-500 hover:text-slate-900"}`}
                >
                    7 Days
                </button>
                <button
                    onClick={() => setRange("30d")}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${range === "30d" ? "bg-slate-100 text-slate-900" : "text-slate-500 hover:text-slate-900"}`}
                >
                    30 Days
                </button>
            </div>
            <div className="w-[1px] h-8 bg-slate-200 hidden sm:block" />
            <div className="flex gap-2">
                <button
                    onClick={() => setScenario("before")}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${scenario === "before" ? "bg-red-50 text-red-600 border border-red-100" : "text-slate-500 hover:text-slate-900"}`}
                >
                    Before
                </button>
                <button
                    onClick={() => setScenario("after")}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${scenario === "after" ? "bg-emerald-50 text-emerald-600 border border-emerald-100" : "text-slate-500 hover:text-slate-900"}`}
                >
                    After
                </button>
            </div>
          </div>
        </div>

        <Card className="shadow-xl shadow-slate-200/50 border-slate-100 overflow-hidden">
          <CardContent className="p-6 md:p-10">
            <div className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={getData()}
                  margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorQueries" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#94a3b8" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorQualified" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#635bff" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#635bff" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorTime" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="name" 
                    stroke="#cbd5e1" 
                    tick={{fill: '#64748b', fontSize: 12}}
                    tickLine={false}
                    axisLine={false}
                    dy={10}
                  />
                  <YAxis 
                    stroke="#cbd5e1"
                    tick={{fill: '#64748b', fontSize: 12}}
                    tickLine={false}
                    axisLine={false}
                    dx={-10}
                  />
                  <Tooltip 
                    contentStyle={{ 
                        backgroundColor: 'white', 
                        borderRadius: '8px', 
                        border: '1px solid #e2e8f0',
                        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                    }} 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="queries" 
                    name="Low-quality enquiries"
                    stroke="#94a3b8" 
                    fillOpacity={1} 
                    fill="url(#colorQueries)" 
                    strokeWidth={2}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="time" 
                    name="Time spent (hrs)"
                    stroke="#ef4444" 
                    fillOpacity={1} 
                    fill="url(#colorTime)" 
                    strokeWidth={2}
                    strokeDasharray="5 5"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="qualified" 
                    name="Qualified leads"
                    stroke="#635bff" 
                    fillOpacity={1} 
                    fill="url(#colorQualified)" 
                    strokeWidth={3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
