"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid, ScrollText, Trophy, User, ShoppingBag,
  Settings, LogOut
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const navItems = [
  { href: "/", label: "Learn", icon: LayoutGrid },
  { href: "/quests", label: "Quests", icon: ScrollText },
  { href: "/leaderboard", label: "Leaderboard", icon: Trophy },
  { href: "/shop", label: "Shop", icon: ShoppingBag },
  { href: "/profile", label: "Profile", icon: User },
];

/* ── 3-leaf clover SVG ── */
function CloverIcon({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <path d="M50 10 C35 10, 22 23, 22 38 C22 50, 35 56, 50 48 C65 56, 78 50, 78 38 C78 23, 65 10, 50 10Z" fill="var(--green)" />
      <path d="M25 50 C12 45, 2 55, 5 68 C8 78, 22 85, 32 78 C40 72, 38 60, 25 50Z" fill="var(--green)" />
      <path d="M75 50 C88 45, 98 55, 95 68 C92 78, 78 85, 68 78 C60 72, 62 60, 75 50Z" fill="var(--green)" />
      <path d="M48 55 Q50 75, 52 90 Q50 92, 48 90 Q46 75, 48 55Z" fill="var(--green-dark)" />
      <path d="M50 20 L50 42" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
      <path d="M30 55 L45 50" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
      <path d="M70 55 L55 50" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
    </svg>
  );
}

export default function Navigation() {
  const pathname = usePathname();
  const { user, logout, isLoggedIn } = useAuth();

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="sidebar">
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px", padding: "4px 12px", marginBottom: "32px" }}>
          <CloverIcon size={38} />
          <span style={{ fontWeight: 900, fontSize: "1.4rem", letterSpacing: "-0.03em", color: "var(--green)" }} className="sidebar-title">
            Luki
          </span>
        </Link>

        <nav style={{ flex: 1, display: "flex", flexDirection: "column", gap: "4px" }}>
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link key={item.href} href={item.href}>
                <div className={`sidebar-link ${isActive ? "active" : ""}`}>
                  <item.icon size={22} />
                  <span>{item.label}</span>
                </div>
              </Link>
            );
          })}
        </nav>

        {isLoggedIn && (
          <div className="sidebar-streak" style={{
            background: "var(--surface)", borderRadius: "16px", padding: "16px",
            display: "flex", alignItems: "center", gap: "12px",
            border: "2px solid var(--border)", marginBottom: "12px"
          }}>
            <div className="flame-icon" style={{ fontSize: "1.8rem" }}>🔥</div>
            <div className="streak-info">
              <div style={{ fontWeight: 800, fontSize: "1.1rem", color: "var(--orange)" }}>
                {user?.streak || 1} Day Streak
              </div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 700 }}>Keep it going!</div>
            </div>
          </div>
        )}

        {isLoggedIn ? (
          <button
            onClick={logout}
            className="sidebar-link"
            style={{ color: "var(--text-muted)", width: "100%" }}
          >
            <LogOut size={20} />
            <span>Log Out</span>
          </button>
        ) : (
          <Link href="/login">
            <div className="sidebar-link" style={{ color: "var(--green)" }}>
              <User size={20} />
              <span>Log In</span>
            </div>
          </Link>
        )}
      </aside>

      {/* Mobile Navigation Bar */}
      <div className="mobile-nav" style={{ display: "none" }}>
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link key={item.href} href={item.href} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
              <div style={{
                color: isActive ? "var(--green)" : "var(--text-muted)",
                transition: "all 0.2s"
              }}>
                <item.icon size={24} />
              </div>
              <span style={{
                fontSize: "0.65rem",
                fontWeight: 800,
                color: isActive ? "var(--green)" : "var(--text-muted)",
                textTransform: "uppercase",
                letterSpacing: "0.05em"
              }}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </>
  );
}
