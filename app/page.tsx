import { CountdownTimer } from "@/components/CountdownTimer";
import { TopPlayers } from "@/components/TopPlayers";
import { LeaderboardTable } from "@/components/LeaderboardTable";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-background pt-16 pb-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <CountdownTimer />
        <div className="mt-24 mb-16">
          <TopPlayers />
        </div>
        <div className="mt-16">
          <LeaderboardTable />
        </div>
      </div>
    </div>
  );
}
