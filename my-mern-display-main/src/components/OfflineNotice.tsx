import { useEffect, useState } from "react";
import { WifiOff } from "lucide-react";

export default function OfflineNotice() {
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    const updateOnlineStatus = () => {
      setIsOnline(navigator.onLine);
    };

    updateOnlineStatus();

    window.addEventListener("online", updateOnlineStatus);
    window.addEventListener("offline", updateOnlineStatus);

    return () => {
      window.removeEventListener("online", updateOnlineStatus);
      window.removeEventListener("offline", updateOnlineStatus);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 z-[9999] flex w-max max-w-[90%] -translate-x-1/2 items-center gap-3 rounded-xl border border-orange-300 bg-orange-50 px-5 py-3 text-sm font-medium text-orange-800 shadow-xl dark:border-orange-800 dark:bg-slate-900 dark:text-orange-300"
    >
      <WifiOff size={18} />

      <span>You are offline. Viewing available cached content.</span>
    </div>
  );
}
