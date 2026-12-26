const API = "https://lowest.pro/api/lowest";

export type Live = { users: number; servers: number; commands: number };
export type Guild = { id: string; name: string; members: number; icon: string | null };

// Real numbers from lowest. If the API is down the page hides them.
export async function getLive(revalidate = 300): Promise<Live | null> {
  try {
    const res = await fetch(`${API}/live`, { next: { revalidate } });
    if (!res.ok) return null;
    const data = await res.json();
    return typeof data.users === "number" && typeof data.servers === "number" && typeof data.commands === "number"
      ? { users: data.users, servers: data.servers, commands: data.commands }
      : null;
  } catch {
    return null;
  }
}

// The three biggest servers lowest lists publicly.
export async function getGuilds(revalidate = 300): Promise<Guild[]> {
  try {
    const res = await fetch(`${API}/guilds/top`, { next: { revalidate } });
    const data = res.ok ? await res.json() : [];
    return Array.isArray(data) ? data.slice(0, 3) : [];
  } catch {
    return [];
  }
}
