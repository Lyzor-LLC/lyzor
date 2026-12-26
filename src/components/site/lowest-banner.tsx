export type Guild = { id: string; name: string; members: number; icon: string | null };

type Props = {
  live: { users: number; servers: number; commands: number } | null;
  guilds: Guild[];
};

const compact = (n: number) =>
  new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(n).toLowerCase();

// Cover art for lowest, drawn in code. Sizes use cqw so it scales like a picture.
export function LowestBanner({ live, guilds }: Props) {
  return (
    <div aria-hidden className="lw">
      <div className="lw-stage">
        <span className="lw-streak lw-streak-a" />
        <span className="lw-streak lw-streak-b" />

        <div className="lw-copy">
          <p className="lw-title">
            Everything your
            <br />
            server <em>needs.</em>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://lowest.pro/api/lowest/logo.png" alt="" />
          </p>
          <p className="lw-text">
            Moderation, security, voice channels
            <br />
            and music, all in one bot.
          </p>
          <div className="lw-buttons">
            <span>Add lowest</span>
            <span>See the commands</span>
          </div>
          {live && (
            <p className="lw-stats">
              <b>{compact(live.users)}</b> people in chat · <b>{live.servers}</b> servers ·{" "}
              <b>{compact(live.commands)}</b> commands
            </p>
          )}
        </div>

        {guilds.length > 0 && (
          <ul className="lw-guilds">
            {guilds.map((guild) => (
              <li key={guild.id}>
                {guild.icon ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={guild.icon} alt="" />
                ) : (
                  <i>{guild.name[0].toUpperCase()}</i>
                )}
                <span>
                  {guild.name}
                  <small>{compact(guild.members)} members</small>
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
