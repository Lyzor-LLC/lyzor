import type { Member } from "@/types/member";

export const members: Member[] = [
  {
    name: "lockfile",
    link: "https://doxiado.dev/",
    github: "lockfilement",
    discord_id: "344131223230087177",
    projects: [
      {
        name: "Lyzor LLC",
        description:
          "Lyzor LLC operates digital products ranging from Discord Bots to full fledged apps.",
        url: "https://lyzor.netlify.app/",
        icon: "https://raw.githubusercontent.com/lockfilement/lyzor/refs/heads/main/public/icon.png?token=GHSAT0AAAAAADRHGZI47EOLTKPVF53K3LAO2KDMZLQ",
        type: "website" as const,
      },
    ],
  },
  {
    name: "yan",
    link: "https://xanaxx.vercel.app/",
    github: "sombrasvivasss",
    discord_id: "1436451809903382599",
  },
  {
    name: "derreick",
    link: "https://www.bender.ink/",
    github: "derreick",
    discord_id: "1124737231496683543",
    projects: [
      {
        name: "Bender LLC",
        description:
          "bender is Discord's premier all-in-one app",
        url: "https://www.bender.ink/",
        icon: "https://cdn.discordapp.com/avatars/642932959749472296/4e86cfc97851fa95a2eaff2910fe52a2.png?size=4096",
        type: "website" as const,
      },
    ],
  },
  {
    name: "cache",
    link: "https://dsc.gg/curebot",
    github: "x2dh",
    discord_id: "1243274323402293259",
  },
 
].sort((a, b) => {
  const topOrder = ["lockfile", "yan", "derreick"];
  if (topOrder.includes(a.name) && topOrder.includes(b.name)) return topOrder.indexOf(a.name) - topOrder.indexOf(b.name);
  if (topOrder.includes(a.name)) return -1;
  if (topOrder.includes(b.name)) return 1;
  return (b.projects?.length || 0) - (a.projects?.length || 0);
});
