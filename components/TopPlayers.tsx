import { cn } from "@/lib/utils";

function Avatar({ name }: { name: string }) {
  const initials = name.substring(0, 2).toUpperCase();
  return (
    <div className="w-full h-full flex items-center justify-center font-bold text-muted-foreground text-2xl tracking-widest">
      {initials}
    </div>
  );
}

function PlayerCard({ rank, name, opened, prize, isFirst }: { rank: string, name: string, opened: string, prize: string, isFirst: boolean }) {
  return (
    <div className={cn(
      "flex flex-col items-center p-8 rounded-xl border border-border bg-card text-card-foreground shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg w-full",
      isFirst ? "xl:-translate-y-6 xl:hover:-translate-y-8 xl:border-primary/50" : ""
    )}>
      <div className="flex items-center space-x-2 mb-8">
         <span className={cn(
           "font-bold uppercase tracking-widest text-sm",
           isFirst ? "text-primary" : "text-muted-foreground"
         )}>
           {rank} Place
         </span>
      </div>
      <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-muted flex items-center justify-center mb-6 overflow-hidden border-4 border-background shadow-sm">
        <Avatar name={name} />
      </div>
      <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight mb-4 text-center">{name}</h3>
      <p className="text-muted-foreground font-medium mb-10 tracking-wide text-xs sm:text-sm text-center">OPENED {opened}</p>
      
      <div className={cn(
        "w-full py-4 px-4 sm:px-6 text-center rounded-lg border transition-colors",
        isFirst ? "bg-primary/10 border-primary/20 text-primary hover:bg-primary/20" : "bg-secondary/30 border-border text-secondary-foreground hover:bg-secondary/50"
      )}>
        <p className="text-[10px] sm:text-xs uppercase font-bold opacity-80 mb-1 tracking-widest">Grand Prize</p>
        <p className="text-xl sm:text-2xl font-black">{prize}</p>
      </div>
    </div>
  );
}

export function TopPlayers() {
  return (
    <div className="grid grid-cols-4 md:grid-cols-8 xl:grid-cols-12 gap-5 items-end max-w-6xl mx-auto w-full">
      {/* 2nd Place */}
      <div className="col-span-4 xl:col-span-4 order-2 xl:order-1">
        <PlayerCard rank="2nd" name="GRU" opened="$51,420" prize="$10,000" isFirst={false} />
      </div>
      
      {/* 1st Place */}
      <div className="col-span-4 md:col-span-8 xl:col-span-4 order-1 xl:order-2">
        <PlayerCard rank="1st" name="DR. NEFARIO" opened="$51,420" prize="$25,000" isFirst={true} />
      </div>

      {/* 3rd Place */}
      <div className="col-span-4 md:col-span-4 xl:col-span-4 order-3 xl:order-3">
        <PlayerCard rank="3rd" name="VEKTOR" opened="$51,420" prize="$5,000" isFirst={false} />
      </div>
    </div>
  );
}
