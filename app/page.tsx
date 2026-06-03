import { CountdownTimer } from "@/components/CountdownTimer";
import { TopPlayers } from "@/components/TopPlayers";
import { LeaderboardTable } from "@/components/LeaderboardTable";
import { ClientErrorBoundary } from "@/components/ClientErrorBoundary";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-transparent  pt-32 pb-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <ClientErrorBoundary>
          <CountdownTimer />
        </ClientErrorBoundary>
        <div className="mt-36 mb-16">
          <ClientErrorBoundary>
            <TopPlayers />
          </ClientErrorBoundary>
        </div>
        <div className="mt-16">
          <ClientErrorBoundary>
            <LeaderboardTable />
          </ClientErrorBoundary>
        </div>
      </div>
    </div>
  );
}
