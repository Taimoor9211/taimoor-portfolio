import { useEffect, useState } from "react";

const format = (timeZone) =>
  new Date().toLocaleTimeString("en-GB", { timeZone, hour: "2-digit", minute: "2-digit", second: "2-digit" });

/** Current time (HH:MM:SS) in the given time zone, updated every second. */
const useLocalTime = (timeZone = "Asia/Karachi") => {
  const [time, setTime] = useState(() => format(timeZone));

  useEffect(() => {
    const id = setInterval(() => setTime(format(timeZone)), 1000);
    return () => clearInterval(id);
  }, [timeZone]);

  return time;
};

export default useLocalTime;
