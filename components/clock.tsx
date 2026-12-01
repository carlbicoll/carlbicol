"use client";

import { useEffect, useState } from "react";

type ClockProps = {
  timeZone: string;
  className?: string;
};

export default function Clock({ timeZone, className }: ClockProps) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone,
    });

    const tick = () => setTime(formatter.format(new Date()));
    tick();

    const interval = window.setInterval(tick, 15_000);
    return () => window.clearInterval(interval);
  }, [timeZone]);

  return (
    <span className={className} suppressHydrationWarning>
      {time ?? "--:--"}
    </span>
  );
}
