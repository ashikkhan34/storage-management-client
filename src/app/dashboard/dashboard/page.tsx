"use client";

import useAxios from "@/app/hooks/useAxios";
import useFavorites from "@/app/hooks/useFavorite";
import useFiles from "@/app/hooks/useFile";
import useNotes from "@/app/hooks/useNote";
import useUsers from "@/app/hooks/useUser";

import { FileText, StickyNote, Users, Heart, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from "recharts";

export default function Page() {
  const [activity, setActivity] = useState<any[]>([]);
  const axios = useAxios();

  const { files, loading, error } = useFiles();
  const { notes } = useNotes();
  const { users } = useUsers();
  const { favorites } = useFavorites();

  // ---------------- FETCH ACTIVITY ----------------
  const fetchActivity = async () => {
    try {
      const res = await axios.get("/activity/recent");
      setActivity(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchActivity();
  }, []);

  const recentActivity = activity
    ?.slice()
    .sort(
      (a: any, b: any) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );

  // ---------------- STATS ----------------
  const stats = [
    { title: "Files", value: files?.length || 0, icon: FileText },
    { title: "Notes", value: notes?.length || 0, icon: StickyNote },
    { title: "Users", value: users?.length || 0, icon: Users },
    { title: "Favorites", value: favorites?.length || 0, icon: Heart },
  ];

  const chartData = [
    { name: "Mon", files: 4 },
    { name: "Tue", files: 7 },
    { name: "Wed", files: 5 },
    { name: "Thu", files: 9 },
    { name: "Fri", files: 6 },
    { name: "Sat", files: 11 },
    { name: "Sun", files: 8 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-6 md:p-10">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* HEADER */}
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-indigo-600 bg-clip-text text-transparent">
            Dashboard
          </h1>
          <p className="text-slate-500 mt-1">
            Real-time storage & activity overview
          </p>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="flex items-center gap-2 text-slate-600">
            <Loader2 className="animate-spin h-4 w-4" />
            Loading data...
          </div>
        )}

        {/* ERROR */}
        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-2xl">{error}</div>
        )}

        {/* STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="bg-white/70 backdrop-blur-xl rounded-3xl p-6 shadow-md border border-white/50 hover:scale-[1.02] transition"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-slate-500">{item.title}</p>
                    <h2 className="text-3xl font-bold text-slate-900 mt-2">
                      {item.value}
                    </h2>
                  </div>

                  <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-slate-900 to-indigo-600 flex items-center justify-center text-white shadow-lg">
                    <Icon className="h-6 w-6" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CHART */}
        <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-7 shadow-md border border-white/50">
          <h3 className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-indigo-600 bg-clip-text text-transparent mb-6">
            Upload Analytics
          </h3>

          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} barSize={38}>
                <CartesianGrid vertical={false} opacity={0.1} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="files" radius={[14, 14, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={
                        entry.files >= 10
                          ? "#4f46e5"
                          : entry.files >= 7
                            ? "#6366f1"
                            : "#a5b4fc"
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* SUMMARY + STORAGE */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* SUMMARY */}
          <div className="lg:col-span-2 bg-white/70 backdrop-blur-xl rounded-3xl p-6 shadow-md border border-white/50">
            <h3 className="text-xl font-semibold text-slate-900">
              Quick Summary
            </h3>

            <div className="mt-5 space-y-4">
              <div className="flex justify-between">
                <span>Total Files</span>
                <span className="font-semibold">{files?.length || 0}</span>
              </div>

              <div className="flex justify-between">
                <span>Total Notes</span>
                <span className="font-semibold">{notes?.length || 0}</span>
              </div>

              <div className="flex justify-between">
                <span>Favorites</span>
                <span className="font-semibold">{favorites?.length || 0}</span>
              </div>

              <div className="flex justify-between">
                <span>Users</span>
                <span className="font-semibold">{users?.length || 0}</span>
              </div>
            </div>
          </div>

          {/* STORAGE */}
          <div className="bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-800 text-white rounded-3xl p-6 shadow-xl">
            <h3 className="text-xl font-semibold">Storage Status</h3>

            <p className="mt-3 text-sm text-slate-200">
              Track usage and activity in real-time.
            </p>

            <div className="mt-6 h-3 bg-white/20 rounded-full overflow-hidden">
              <div className="h-full w-1/3 bg-gradient-to-r from-indigo-400 to-cyan-300 rounded-full" />
            </div>

            <p className="mt-2 text-sm text-slate-200">
              33% used • synced live
            </p>
          </div>
        </div>

        {/* ACTIVITY FEED */}
        <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-6 shadow-md border border-white/50">
          <div className="flex justify-between items-center mb-5">
            <h3 className="text-xl font-semibold text-slate-900">
              Recent Activity
            </h3>

            <span className="text-sm text-slate-500">Live API Feed</span>
          </div>

          <div className="space-y-4">
            {recentActivity?.slice(0, 10).map((item: any, i: number) => (
              <div
                key={i}
                className="flex justify-between items-center border-b border-slate-200/60 pb-3 hover:bg-white/60 px-2 rounded-xl transition"
              >
                <div>
                  <p className="font-medium text-slate-900 capitalize">
                    {item.type}: {item.name}
                  </p>

                  <p className="text-xs text-slate-400">
                    {new Date(item.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
