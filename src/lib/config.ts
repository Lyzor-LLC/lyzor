import type { Member } from "@/types/member";

export const members: Member[] = [
  {
    name: "beirut",
    link: "https://beirut.cat/",
    github: "lockfilement",
    discord_id: "344131223230087177",
    projects: [
      {
        name: "Lyzor LLC",
        description:
          "Lyzor LLC operates digital products ranging from Discord Bots to full fledged apps.",
        url: "https://lyzor.netlify.app/",
        icon: "https://raw.githubusercontent.com/lockfilement/lyzor/refs/heads/main/public/icon.png?token=GHSAT0AAAAAADXDU6Z57BXXH6RNBGEKUYJ22POWZOA",
        type: "website" as const,
      },
      {
        name: "lowest",
        description:
          "An all in one bot dedicated to providing the best experience to the best servers on Discord.",
        url: "https://lowest.pro/",
        icon: "https://avatars.githubusercontent.com/u/192934364?s=400&u=1c99b5e31d4b38c3e632821fa16ff502cecb3d5f&v=4",
        type: "website" as const,
      },
    ],
  },
  {
    name: "alex",
    link: "https://xanaxx.vercel.app/",
    github: "sombrasvivasss",
    discord_id: "1436451809903382599",
  },
  {
    name: "tim",
    link: "https://github.com/qqsmu",
    github: "qqsmu",
    discord_id: "1328497824760856606",
  },
 
].sort((a, b) => {
  const topOrder = ["beirut", "alex", "tim"];
  if (topOrder.includes(a.name) && topOrder.includes(b.name)) return topOrder.indexOf(a.name) - topOrder.indexOf(b.name);
  if (topOrder.includes(a.name)) return -1;
  if (topOrder.includes(b.name)) return 1;
  return (b.projects?.length || 0) - (a.projects?.length || 0);
});
