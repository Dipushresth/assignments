import axios from "axios";
import api from "./axios";

export async function getWeather(city, unit, signal) {
  try {
    const res = await api.get("/weather", {
      params: { q: city, units: unit },
      signal,
    });
    return res.data;
  } catch (err) {
    if (axios.isCancel(err)) {
      err.name = "AbortError";
      throw err;
    }
    if (err.response?.status === 404) throw new Error("City not found.");
    if (err.response?.status === 401) throw new Error("Check your API key.");
    throw new Error("Could not load the weather.");
  }
}
