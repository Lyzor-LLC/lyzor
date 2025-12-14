import type { Member } from "@/types/member";

export const members: Member[] = [
  {
    name: "lockfile",
    link: "https://doxiado.dev/",
    github: "doxiado-dev",
    discord_id: "344131223230087177",
    projects: [
      {
        name: "Lyzor LLC",
        description:
          "Lyzor LLC operates digital products ranging from Discord Bots to full fledged apps.",
        url: "https://lyzor.netlify.app/",
        icon: ".../../../../public/icon.png",
        type: "website" as const,
      },
    ],
  },
  {
    name: "yan",
    link: "https://nova.dev",
    github: "sombrasvivasss",
    discord_id: "1318015940780363821",
  },
  {
    name: "derreick",
    link: "https://duckccy.dev",
    github: "derreick",
    discord_id: "1124737231496683543",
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