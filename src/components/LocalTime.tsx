"use client";

import { useEffect, useState } from "react";

const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Karachi",
  hour: "2-digit",
  minute: "2-digit",
});

export function LocalTime() {
  const [time, setTime] = useState("");

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    function update() {
      const now = Date.now();
      setTime(clock.format(now));
      timer = setTimeout(update, 60_000 - (now % 60_000));
    }
    update();
    return () => clearTimeout(timer);
  }, []);

  return <time dateTime={time || undefined}>{time && `${time} PKT`}</time>;
}
