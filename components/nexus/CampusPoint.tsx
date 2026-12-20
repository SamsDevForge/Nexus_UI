"use client";

import { useState } from "react";
import { useNexusAuth } from "@/lib/auth/AuthProvider";
import { coordinates, type Point } from "@/lib/domain/campus";
import "./campus.css";

type Match = Point & { name: string; region?: string; country: string };

export function CampusPoint({ label, point, onSelect }: {
  label: string;
  point: Point | null;
  onSelect: (value: Point) => Promise<void>;
}) {
  const { apiClient } = useNexusAuth();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Match[]>([]);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [editing, setEditing] = useState(false);
  const pair = coordinates(query);

  async function choose(value: Point) {
    setBusy(true);
    try {
      await onSelect({ latitude: value.latitude, longitude: value.longitude });
      setEditing(false);
      setQuery("");
      setResults([]);
      setMessage("");
    } catch {
      setMessage("Couldn’t save this location. Try again.");
    } finally {
      setBusy(false);
    }
  }

  async function search() {
    if (!apiClient) return;
    if (pair) return choose(pair);
    if (/^[\d\s.,+\-]+$/.test(query)) {
      setMessage("Check the coordinates. Use latitude, longitude in decimal degrees.");
      return;
    }
    setBusy(true);
    setMessage("");
    setResults([]);
    try {
      const { data } = await apiClient.request<Match[]>("/api/public-context/search", {
        method: "POST", body: JSON.stringify({ query: query.trim() }),
      });
      setResults(data);
      if (!data.length) setMessage("No matches. Try a nearby town or paste coordinates.");
    } catch {
      setMessage("Search unavailable. Try again or paste coordinates.");
    } finally {
      setBusy(false);
    }
  }

  return <div className="campus-point">
    {point && <div className="campus-row">
      <small>{point.latitude.toFixed(5)}, {point.longitude.toFixed(5)}</small>
      <button type="button" disabled={busy} onClick={() => setEditing(!editing)}>
        {editing ? "Cancel" : "Change location"}
      </button>
    </div>}
    {(!point || editing) && <>
      <div className="campus-row">
        <input value={query} disabled={busy} maxLength={80} aria-label={label + " location"}
          placeholder="Town or latitude, longitude"
          onKeyDown={event => {
            if (event.key === "Enter") {
              event.preventDefault();
              if (query.trim().length >= 3) void search();
            }
          }}
          onChange={event => {
            setQuery(event.target.value);
            setResults([]);
            setMessage("");
          }} />
        <button type="button" disabled={busy || query.trim().length < 3} onClick={search}>
          {busy ? "Working…" : pair ? "Use coordinates" : "Search"}
        </button>
      </div>
      <small>Search sends your query to Open-Meteo for approximate town centers. For an exact pin, paste coordinates from Maps.</small>
      {message && <p role="status">{message}</p>}
      {results.map(hit => <button key={[hit.latitude, hit.longitude, hit.name].join(",")}
        type="button" disabled={busy} onClick={() => choose(hit)}>
        {[hit.name, hit.region, hit.country].filter(Boolean).join(", ")} · {hit.latitude}, {hit.longitude}
      </button>)}
    </>}
  </div>;
}
