"use client";

import { useMemo, useState } from "react";
import { usePoints } from "./hooks/useMapPoints";
import dynamic from "next/dynamic";
import TableData from "./components/TableData";
import Filter from "./components/Filter";
const MapData = dynamic(() => import('./components/MapData'), { ssr: false });

export default function Home() {
  const [operatorFilter, setOperatorFilter] = useState<string>('All');
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const { points, isLoading, error } = usePoints();

  const operators = useMemo(() => {
    const s = new Set(points.map((p) => p.operator));
    return ['All', ...Array.from(s)];
  }, [points]);

  const filtered = useMemo(() => {
    return operatorFilter === 'All'
      ? points
      : points.filter((p) => p.operator === operatorFilter);
  }, [points, operatorFilter]);

  return (
    <main className="p-10 mx-auto">
      <div>
        <h1 className="text-2xl font-semibold mb-4">Signal Coverage Points</h1>
        <Filter 
          operators={operators}
          selected={operatorFilter}
          onChange={setOperatorFilter}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Table */}
        <div className="h-[500px] overflow-auto">
          <div className="overflow-x-auto bg-white rounded shadow">
            <TableData
              data={filtered}
              loading={isLoading}
              selectedId={selectedId}
              onSelect={setSelectedId}
            />
          </div>
        </div>
        {/* Map  */}
        <div>
          <MapData 
            points={filtered}
            selectedId={selectedId}
          />
        </div>
      </div>
    </main>
  );
}
