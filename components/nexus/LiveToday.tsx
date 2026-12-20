"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { NexusApiClient } from "@/lib/api/client";
import type { Phase6Place, Phase6Profile } from "@/lib/api/contracts";
import { useNexusAuth } from "@/lib/auth/AuthProvider";
import { coordinates, distanceKm, greeting, type Point } from "@/lib/domain/campus";
import { CampusPoint } from "./CampusPoint";

function pin(place?: Phase6Place) {
  if (!place) return null;
  const { latitude, longitude } = place;
  return latitude != null && longitude != null
    ? { latitude, longitude } : coordinates(place.address);
}

export function LiveToday() {
  const { apiClient, firebaseUser } = useNexusAuth();
  if (!apiClient || !firebaseUser) return <p role="status">Connecting to Nexus…</p>;
  return <Dashboard key={firebaseUser.uid} client={apiClient} />;
}

function Dashboard({ client }: { client: NexusApiClient }) {
  const [profile, setProfile] = useState<Phase6Profile>();
  const [places, setPlaces] = useState<Phase6Place[]>([]);
  const [time, setTime] = useState("");
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    let active = true;
    const timer = setInterval(() => setNow(new Date()), 60000);
    Promise.all([
      client.request<Phase6Profile>("/api/v1/profile"),
      client.request<Phase6Place[]>("/api/v1/places"),
    ]).then(([user, saved]) => {
      if (!active) return;
      setProfile(user.data);
      setTime(user.data.collegeStart ?? "");
      setPlaces(saved.data);
    }).catch(() => { if (active) setFailed(true); });
    return () => { active = false; clearInterval(timer); };
  }, [client, retry]);

  async function savePoint(place: Phase6Place, point: Point) {
    const { label, role, address, travelMode, isDefaultOrigin } = place;
    const { data } = await client.request<Phase6Place>("/api/v1/places/" + place.id, {
      method: "PUT",
      body: JSON.stringify({ label, role, address, travelMode, isDefaultOrigin, ...point }),
    });
    setPlaces(current => current.map(item => item.id === place.id ? data : item));
  }

  async function saveTime() {
    setSaving(true);
    setFeedback("");
    try {
      const { data } = await client.request<Phase6Profile>("/api/v1/profile", {
        method: "PUT", body: JSON.stringify({ ...profile, collegeStart: time || null }),
      });
      if ((data.collegeStart ?? "") !== time) throw new Error();
      setProfile(data);
      setFeedback(time ? "Start time saved." : "Start time cleared.");
    } catch {
      setFeedback("Couldn't save your start time. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  if (failed) return <div className="today-page">
    <p role="alert">Couldn’t load your profile and places.</p>
    <button className="quiet-button" onClick={() => { setFailed(false); setRetry(retry + 1); }}>Retry</button>
  </div>;
  if (!profile) return <div className="today-page" role="status">Loading your day…</div>;

  const home = places.find(item => item.role === "home");
  const campus = places.find(item => item.role === "campus");
  const a = pin(home);
  const b = pin(campus);
  const km = a && b ? distanceKm(a, b) : null;
  const timeZone = profile.timezone;
  const hour = Number(now.toLocaleString("en-GB", { timeZone, hour: "2-digit", hourCycle: "h23" }));

  return <div className="today-page">
    <header className="today-heading"><div>
      <p className="page-kicker">{now.toLocaleDateString("en-GB", { timeZone, dateStyle: "full" })}</p>
      <h1>{greeting(profile.displayName, hour)}</h1>
      <p>{profile.collegeStart ? "College usually starts at " + profile.collegeStart + " · " + timeZone
        : "Set your usual start time and check your commute."}</p>
    </div></header>
    <section className="campus-panel" aria-label="College commute">
      <div>
        <p className="page-kicker">Home → Campus</p>
        <h2 aria-live="polite">{km === null ? "Confirm both locations to see your distance"
          : (km < 1 ? Math.round(km * 1000) + " m" : km.toFixed(1) + " km") + " straight-line distance"}</h2>
        {km === 0 && <p>Both pins match. Use precise coordinates for separate locations in the same town.</p>}
      </div>
      <div className="campus-locations">
        {[home, campus].map((place, i) => {
          const label = i ? "Campus" : "Home";
          return <div key={label}>
            <h3>{label}</h3>
            {place ? <>
              <p>{place.address}</p>
              <CampusPoint label={label} point={pin(place)} onSelect={value => savePoint(place, value)} />
            </> : <Link href="/app/settings">Add {label} in Settings</Link>}
          </div>;
        })}
      </div>
      <div>
        <label htmlFor="college-start">What time does college start?</label>
        <div className="campus-row">
          <input type="time" id="college-start" value={time} disabled={saving}
            onChange={event => { setTime(event.target.value); setFeedback(""); }} />
          <button disabled={saving || time === (profile.collegeStart ?? "")} onClick={saveTime}>
            {saving ? "Saving…" : "Save time"}
          </button>
        </div>
        <small role="status">{feedback || "Usual start time · " + timeZone}</small>
      </div>
      <div className="campus-row">
        <Link href="/app/calendar">Open calendar</Link>
        <Link href="/app/context">Plan a commute</Link>
        <Link href="/app/settings">Edit profile and places</Link>
      </div>
    </section>
  </div>;
}
