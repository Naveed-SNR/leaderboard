const tableData = [
  { rank: 1, name: "DR. NEFARIO", opened: "$51,420", prize: "$25,000" },
  { rank: 2, name: "GRU", opened: "$51,420", prize: "$10,000" },
  { rank: 3, name: "VEKTOR", opened: "$51,420", prize: "$5,000" },
  { rank: 4, name: "LUCY WILDE", opened: "$40,100", prize: "$2,500" },
  { rank: 5, name: "MINION KEVIN", opened: "$35,000", prize: "$1,000" },
  { rank: 6, name: "MINION STUART", opened: "$30,000", prize: "$500" },
  { rank: 7, name: "MINION BOB", opened: "$25,000", prize: "$250" },
  { rank: 8, name: "EL MACHO", opened: "$20,000", prize: "$100" },
];

function Avatar({ name }: { name: string }) {
  const initials = name.substring(0, 2).toUpperCase();
  return (
    <div className="w-full h-full flex items-center justify-center font-bold text-muted-foreground text-sm tracking-wider bg-muted">
      {initials}
    </div>
  );
}

export function LeaderboardTable() {
  return (
    <div className="w-full max-w-6xl mx-auto overflow-hidden rounded-xl border border-border bg-card/70 backdrop-blur-md shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left border-collapse min-w-[600px]">
          <thead className="bg-muted/30 text-muted-foreground font-semibold uppercase tracking-wider text-xs border-b border-border">
            <tr>
              <th className="px-6 sm:px-8 py-5 w-20 sm:w-24 text-center">Rank</th>
              <th className="px-6 sm:px-8 py-5">Player</th>
              <th className="px-6 sm:px-8 py-5 text-right">Opened</th>
              <th className="px-6 sm:px-8 py-5 text-right">Prize</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {tableData.map((row) => (
              <tr key={row.rank} className="hover:bg-muted/50 transition-colors group">
                <td className="px-6 sm:px-8 py-5 whitespace-nowrap text-center">
                  <div className="font-bold text-lg text-muted-foreground group-hover:text-foreground transition-colors inline-block w-8">
                    {row.rank}
                  </div>
                </td>
                <td className="px-6 sm:px-8 py-5 whitespace-nowrap">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden border border-border">
                      <Avatar name={row.name} />
                    </div>
                    <span className="font-bold text-foreground tracking-tight text-sm sm:text-base">{row.name}</span>
                  </div>
                </td>
                <td className="px-6 sm:px-8 py-5 whitespace-nowrap text-right font-medium text-muted-foreground text-sm sm:text-base">
                  {row.opened}
                </td>
                <td className="px-6 sm:px-8 py-5 whitespace-nowrap text-right font-black text-foreground text-sm sm:text-base">
                  {row.prize}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
