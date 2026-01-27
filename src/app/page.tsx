"use client";

import { useEffect, useState } from "react";

type HealthResponse = {
  status: string;
  db?: { status: string; checkedAt: string } | null;
  message?: string;
};

export default function Home() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/health")
      .then((res) => res.json())
      .then((data: HealthResponse) => setHealth(data))
      .catch(() => setHealth({ status: "error", message: "Fetch failed" }))
      .finally(() => setLoading(false));
  }, []);

  const isOk = health?.status === "ok" && health?.db != null;

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-col items-center gap-8 p-16">
        <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
          Licorice Memorial CRM
        </h1>

        {loading ? (
          <p className="text-zinc-500">Checking health...</p>
        ) : (
          <div className="flex flex-col items-center gap-4 rounded-xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex items-center gap-3">
              <span
                className={`inline-block h-4 w-4 rounded-full ${isOk ? "bg-green-500" : "bg-red-500"}`}
              />
              <span className="text-xl font-medium text-black dark:text-zinc-50">
                Health: {isOk ? "OK" : "NG"}
              </span>
            </div>

            {health?.db && (
              <p className="text-sm text-zinc-500">
                DB status: {health.db.status} — Last checked:{" "}
                {new Date(health.db.checkedAt).toLocaleString()}
              </p>
            )}

            {health?.message && (
              <p className="text-sm text-red-500">{health.message}</p>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
