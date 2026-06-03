"use client";
import { useEffect, useState } from "react";

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 5,
    hours: 6,
    minutes: 13,
    seconds: 10,
  });

  useEffect(() => {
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

  return (
    <div className="flex flex-col items-center justify-center space-y-8 md:space-y-10">
      <h2 className="text-muted-foreground text-lg md:text-xl tracking-widest uppercase font-semibold text-center">
        Leaderboard Ends In
      </h2>
      <div className="flex items-center space-x-3 sm:space-x-6 md:space-x-10" suppressHydrationWarning>
        {[
          { label: "Days", value: timeLeft.days },
          { label: "Hours", value: timeLeft.hours },
          { label: "Minutes", value: timeLeft.minutes },
          { label: "Seconds", value: timeLeft.seconds },
        ].map((item) => (
          <div key={item.label} className="flex flex-col items-center space-y-3 md:space-y-4">
            <span className="text-4xl sm:text-6xl md:text-7xl xl:text-[8rem] font-black tracking-tighter text-foreground tabular-nums leading-none">
              {formatNumber(item.value)}
            </span>
            <span className="text-muted-foreground uppercase tracking-[0.1em] md:tracking-[0.15em] text-[10px] sm:text-xs md:text-sm font-medium">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
