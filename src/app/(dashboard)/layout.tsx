"use client";

import Navigation from "@/components/Navigation";
import { Flame, Coins, Zap, Gift, Timer } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { user, isLoggedIn, claimDailyReward } = useAuth();
  const router = useRouter();
  const [timeLeft, setTimeLeft] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login");
    }
  }, [isLoggedIn, router]);

  useEffect(() => {
    const updateTimer = () => {
      if (!user?.lastRewardClaimed) {
        setTimeLeft(null);
        return;
      }
      const lastClaim = new Date(user.lastRewardClaimed);
      const nextClaim = new Date(lastClaim.getTime() + 24 * 60 * 60 * 1000);
      const diff = nextClaim.getTime() - new Date().getTime();

      if (diff <= 0) {
        setTimeLeft(null);
      } else {
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        setTimeLeft(`${hours}h ${mins}m`);
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 60000);
    return () => clearInterval(interval);
  }, [user?.lastRewardClaimed]);

  if (!isLoggedIn) {
    return <div style={{ minHeight: "100vh", background: "var(--bg)" }} />;
  }

  const handleClaim = () => {
    if (!timeLeft) {
      const ok = claimDailyReward();
      if (ok) alert("Reward claimed! +50 Coins 🪙");
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Navigation />

      <div className="main-content" style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        transition: "margin-left 0.3s ease"
      }}>
        {/* Top Bar */}
        <header style={{
          position: "sticky", top: 0, zIndex: 40,
          background: "rgba(19, 31, 36, 0.85)", backdropFilter: "blur(12px)",
          borderBottom: "2px solid var(--border)",
          padding: "12px 24px",
          display: "flex", alignItems: "center", justifyContent: "space-between"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <button 
              onClick={handleClaim}
              style={{
                display: "flex", alignItems: "center", gap: "8px",
                padding: "8px 12px", borderRadius: "12px",
                background: timeLeft ? "var(--surface)" : "var(--gold)", 
                border: "2px solid var(--border)",
                borderBottom: timeLeft ? "2px solid var(--border)" : "4px solid var(--gold-dark)",
                fontWeight: 800, fontSize: "0.75rem", 
                color: timeLeft ? "var(--text-muted)" : "var(--bg)",
                transition: "all 0.2s",
                cursor: timeLeft ? "default" : "pointer"
              }}
            >
              {timeLeft ? <Timer size={16} /> : <Gift size={16} />}
              <span className="hide-mobile">{timeLeft ? timeLeft : "Get Reward"}</span>
              {!timeLeft && <span className="mobile-only" style={{ display: "none" }}>Ready</span>}
            </button>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <Flame size={18} className="flame-icon" style={{ color: "var(--orange)" }} fill="currentColor" />
              <span style={{ fontWeight: 800, fontSize: "0.85rem", color: "var(--orange)" }}>{user?.streak || 1}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <Coins size={18} style={{ color: "var(--gold)" }} fill="currentColor" />
              <span style={{ fontWeight: 800, fontSize: "0.85rem", color: "var(--gold)" }}>{user?.coins || 0}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <Zap size={18} style={{ color: "var(--cyan)" }} fill="currentColor" />
              <span style={{ fontWeight: 800, fontSize: "0.85rem", color: "var(--cyan)" }}>{user?.xp || 0}</span>
            </div>

            <div style={{ width: "1px", height: "24px", background: "var(--border)" }} className="hide-mobile" />

            <Link href="/profile" style={{
              width: "36px", height: "36px", borderRadius: "50%",
              background: "linear-gradient(135deg, var(--cyan), var(--purple))",
              border: "2px solid var(--green)", overflow: "hidden",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontWeight: 900, fontSize: "0.9rem", color: "white"
            }}>
              {user?.username?.charAt(0).toUpperCase() || "?"}
            </Link>
          </div>
        </header>

        <main style={{ flex: 1, padding: "0" }}>
          {children}
        </main>
      </div>
    </div>
  );
}
