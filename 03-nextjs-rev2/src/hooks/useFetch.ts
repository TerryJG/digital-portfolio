"use client";
import { useState, useEffect } from "react";
import dayjs from "dayjs";

type UseFetchOptions = {
  forceEndpoint?: boolean;
  forceLocalStorage?: boolean;
};

type UseFetchReturn<T> = {
  data: T | null;
  loading: boolean;
  error: string | null;
};

type CachedData<T> = {
  data: T;
  timestamp: string;
};

const STORAGE_KEY = "api_cache";
const hoursBeforeDataTurnsRotten = 24;

function getFromLocalStorage<T>(endpoint: string): T | null {
  try {
    const cache = localStorage.getItem(STORAGE_KEY);
    if (!cache) return null;

    const parsedCache = JSON.parse(cache);
    const cachedItem: CachedData<T> | undefined = parsedCache[endpoint];

    if (!cachedItem) return null;

    // Check if data is stale (older than 24 hours)
    const cachedTime = dayjs(cachedItem.timestamp);
    const now = dayjs();
    const hoursDiff = now.diff(cachedTime, "hour");

    if (hoursDiff >= hoursBeforeDataTurnsRotten) {
      // Data is stale, remove it
      delete parsedCache[endpoint];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(parsedCache));
      return null;
    }

    return cachedItem.data;
  } catch {
    return null;
  }
}

function saveToLocalStorage<T>(endpoint: string, data: T): void {
  try {
    const cache = localStorage.getItem(STORAGE_KEY);
    const parsedCache = cache ? JSON.parse(cache) : {};

    const cachedData: CachedData<T> = {
      data,
      timestamp: dayjs().toISOString(),
    };

    parsedCache[endpoint] = cachedData;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(parsedCache));
  } catch (error) {
    console.error("Failed to save to localStorage:", error);
  }
}

export function useFetch<T>(endpoint: string, options: UseFetchOptions = {}): UseFetchReturn<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      setError(null);

      // Force local storage
      if (options.forceLocalStorage) {
        const cachedData = getFromLocalStorage<T>(endpoint);
        if (cachedData) {
          setData(cachedData);
          setLoading(false);
          return;
        } else {
          setError("No cached data available");
          setLoading(false);
          return;
        }
      }

      // Check local storage first (will return null if stale)
      if (!options.forceEndpoint) {
        const cachedData = getFromLocalStorage<T>(endpoint);
        if (cachedData) {
          setData(cachedData);
          setLoading(false);
          return;
        }
      }

      // Fetch from endpoint
      try {
        const response = await fetch(endpoint);
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        const fetchedData = await response.json();
        setData(fetchedData);

        // Only save to localStorage if not forcing endpoint-only behavior
        if (!options.forceEndpoint) {
          saveToLocalStorage(endpoint, fetchedData);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [endpoint, options.forceEndpoint, options.forceLocalStorage]);

  return { data, loading, error };
}
