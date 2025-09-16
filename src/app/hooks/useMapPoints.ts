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
        return () => controller.abort();
    }, []);

    return { points, isLoading, error };
}