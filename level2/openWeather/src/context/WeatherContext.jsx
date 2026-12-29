import { createContext, useContext, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import useDebounce from "../hooks/useDebounce";
import { getWeather } from "../api/weather";

const WeatherContext = createContext();

export function WeatherProvider({ children }) {
  const [query, setQuery] = useState("Kathmandu");
  const [unit, setUnit] = useState("metric");
  const city = useDebounce(query.trim(), 600);

  const { data, isLoading, error } = useQuery({
    queryKey: ["weather", city.toLowerCase(), unit],
    queryFn: ({ signal }) => getWeather(city, unit, signal),
    enabled: city.length >= 2,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });

  const value = {
    query,
    setQuery,
    unit,
    setUnit,
    weather: data ?? null,
    loading: isLoading,
    error: error?.message ?? "",
  };

  return (
    <WeatherContext.Provider value={value}>{children}</WeatherContext.Provider>
  );
}

export function useWeather() {
  return useContext(WeatherContext);
}
