"use client"
import { useState, useEffect } from "react";

type UseFetchOptions = {
  forceEndpoint?: boolean;
  forceLocalStorage?: boolean;
};

type UseFetchReturn<T> = {
  data: T | null;
  loading: boolean;
  error: string | null;
};

const STORAGE_KEY = "api_cache";


function getFromLocalStorage<T>(endpoint: string): T | null {
  try {
    const cache = localStorage.getItem(STORAGE_KEY);
    if (!cache) return null;

    const parsedCache = JSON.parse(cache);
    return parsedCache[endpoint] || null;
  } catch {
    return null;
  }
}


function saveToLocalStorage<T>(endpoint: string, data: T): void {
  try {
    const cache = localStorage.getItem(STORAGE_KEY);
    const parsedCache = cache ? JSON.parse(cache) : {};
    parsedCache[endpoint] = data;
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

      // Check local storage first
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
        saveToLocalStorage(endpoint, fetchedData);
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
