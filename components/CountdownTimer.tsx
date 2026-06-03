"use client";
import { useEffect, useState } from "react";

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 5,
    hours: 6,
    minutes: 13,
    seconds: 10,
  });

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;
        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours--;
            } else {
              hours = 23;
              if (days > 0) {
                days--;
              }
            }
          }
        }
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num: number) => num.toString().padStart(2, "0");

  if (!mounted) {
    return (
      <div className="flex flex-col items-center justify-center space-y-12 opacity-0">
        <h2 className="text-muted-foreground text-2xl tracking-widest uppercase font-semibold">
          Leaderboard Ends In
        </h2>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center space-y-12">
      <h2 className="text-muted-foreground text-xl md:text-2xl tracking-widest uppercase font-semibold text-center">
        Leaderboard Ends In
      </h2>
      <div className="flex items-center space-x-4 sm:space-x-8 md:space-x-12">
        {[
          { label: "Days", value: timeLeft.days },
          { label: "Hours", value: timeLeft.hours },
          { label: "Minutes", value: timeLeft.minutes },
          { label: "Seconds", value: timeLeft.seconds },
        ].map((item) => (
          <div key={item.label} className="flex flex-col items-center space-y-4 md:space-y-6">
            <span className="text-5xl sm:text-7xl md:text-8xl xl:text-[10rem] font-black tracking-tighter text-foreground tabular-nums leading-none">
              {formatNumber(item.value)}
            </span>
            <span className="text-muted-foreground uppercase tracking-[0.1em] md:tracking-[0.2em] text-xs sm:text-sm md:text-lg font-medium">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
