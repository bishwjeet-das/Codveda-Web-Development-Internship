const UNIT_KEY = "skycast_unit";
const RECENT_KEY = "skycast_recent_cities";
const MAX_RECENT = 4;

export function loadUnit() {
  try {
    const saved = localStorage.getItem(UNIT_KEY);
    return saved === "F" ? "F" : "C";
  } catch {
    return "C";
  }
}

export function saveUnit(unit) {
  try {
    localStorage.setItem(UNIT_KEY, unit);
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

export function loadRecentCities() {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveRecentCity(city, existing = []) {
  const cityName = (city?.name || "").toLowerCase();
  const cityCountry = (city?.country || "").toLowerCase();
  const key = `${cityName}-${cityCountry}`;
  const updated = [
    city,
    ...existing.filter((item) => {
      const n = (item?.name || "").toLowerCase();
      const c = (item?.country || "").toLowerCase();
      return `${n}-${c}` !== key;
    }),
  ].slice(0, MAX_RECENT);

  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage errors
  }

  return updated;
}
