"use client";

import { useEffect, useState } from "react";
import { PointType } from "../types/type";

export function usePoints() {
    const [points, setPoints] = useState<PointType[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const controller = new AbortController();

        const load = async () => {
            setIsLoading(true);
            try {
                const res = await fetch("/data.json", { signal: controller.signal });
                if (!res.ok) throw new Error(`Failed to load data.json: ${res.status}`);
                const data = (await res.json()) as PointType[];
                setPoints(data);
            } catch (e: unknown) {
                if (e instanceof Error && e.name !== "AbortError") {
                    setError(e.message);
                }
            } finally {
                setIsLoading(false);
            }
        };

        load();

        // simulate realtime updates
        const interval = setInterval(() => {
            setPoints((prev) => {
                if (prev.length === 0  || prev.length >= 100) return prev;

                const newPoint: PointType = {
                    id: prev.length + 1,
                    operator: prev[Math.floor(Math.random() * prev.length)].operator,
                    rsrq: -5 - Math.floor(Math.random() * 15),
                    lat: -3.0 + (Math.random() * -0.5),
                    lng: 113.0 + Math.random(),
                };

                return [...prev, newPoint];
            });
        }, 3000);


        return () => {
            controller.abort();
            clearInterval(interval);
        }
            
    }, []);

    return { points, isLoading, error };
}