
import { useEffect, useState } from "react";

function ConnectionStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return (
    <div
      style={{
        padding: "10px 16px",
        textAlign: "center",
        fontWeight: "600",
        backgroundColor: isOnline ? "#123d2a" : "#7f1d1d",
        color: "#ffffff",
        borderRadius: "8px",
        margin: "10px",
      }}
      role="status"
    >
      {isOnline
        ? "✓ You are online. All services are available."
        : "⚠ You are offline. Some features may not work."}
    </div>
  );
}

export default ConnectionStatus;
