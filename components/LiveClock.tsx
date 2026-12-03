"use client";

import { useEffect, useState } from "react";

export function LiveClock() {
  const [time, setTime] = useState("--:--:--");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Yangon",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="live-clock">
      <span className="clock-dot" aria-hidden="true" />
      <span className="clock-label">Yangon</span>
      <time>{time}</time>
    </span>
  );
}
