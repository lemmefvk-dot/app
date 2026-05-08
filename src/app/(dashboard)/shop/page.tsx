"use client";

import { motion } from "framer-motion";
import { Coins, Shield, Zap, Palette, Ghost, Sparkles, Timer, Star } from "lucide-react";

const shopItems = [
  { id: 1, name: "Streak Freeze", desc: "Protect your streak for one missed day.", price: 500, icon: Shield, color: "var(--cyan)", tag: "Popular" },
  { id: 2, name: "Double XP (1hr)", desc: "Earn 2x experience for the next hour.", price: 800, icon: Zap, color: "var(--green)", tag: null },
  { id: 3, name: "Neon Editor Theme", desc: "Unlock a glowing neon theme for your code editor.", price: 1500, icon: Palette, color: "var(--purple)", tag: "New" },
  { id: 4, name: "Ghost Avatar", desc: "A rare animated ghost avatar frame.", price: 2500, icon: Ghost, color: "var(--text-muted)", tag: "Rare" },
  { id: 5, name: "Sparkle Effect", desc: "Sparkles burst when you complete a lesson.", price: 1200, icon: Sparkles, color: "var(--gold)", tag: null },
  { id: 6, name: "Timer Boost", desc: "Extra 30 seconds on timed challenges.", price: 300, icon: Timer, color: "var(--orange)", tag: null },
];

export default function Shop() {
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "40px 32px 100px" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "32px" }}>
        <div>
          <h1 style={{ fontSize: "2rem", fontWeight: 900 }}>The Vault</h1>
          <p style={{ color: "var(--text-muted)", fontWeight: 700 }}>Spend your hard-earned coins on power-ups and cosmetics.</p>
        </div>
        <div style={{
          display: "flex", alignItems: "center", gap: "8px",
          padding: "12px 24px", borderRadius: "16px",
          background: "var(--surface)", border: "2px solid var(--border)"
        }}>
          <Coins size={22} style={{ color: "var(--gold)" }} fill="currentColor" />
          <span style={{ fontWeight: 900, fontSize: "1.3rem", color: "var(--gold)" }}>1,240</span>
        </div>
      </div>

      {/* Items Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "20px" }}>
        {shopItems.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="card"
            style={{ position: "relative", overflow: "hidden" }}
          >
            {item.tag && (
              <div style={{
                position: "absolute", top: "16px", right: "16px",
                padding: "4px 10px", borderRadius: "8px",
                background: item.tag === "Rare" ? "var(--purple)" : item.tag === "New" ? "var(--green)" : "var(--cyan)",
                fontSize: "0.65rem", fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.1em"
              }}>
                {item.tag}
              </div>
            )}

            <div style={{
              width: "56px", height: "56px", borderRadius: "16px",
              background: "var(--bg)", border: "2px solid var(--border)",
              display: "flex", alignItems: "center", justifyContent: "center",
              marginBottom: "16px"
            }}>
              <item.icon size={28} style={{ color: item.color }} />
            </div>

            <h3 style={{ fontSize: "1.1rem", fontWeight: 800, marginBottom: "4px" }}>{item.name}</h3>
            <p style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text-muted)", marginBottom: "20px", lineHeight: "1.4" }}>
              {item.desc}
            </p>

            <button className="btn-duo" style={{
              width: "100%", padding: "12px",
              background: item.price <= 1240 ? "var(--green)" : "var(--surface-light)",
              borderBottom: item.price <= 1240 ? "4px solid var(--green-dark)" : "4px solid var(--bg)",
              color: item.price <= 1240 ? "white" : "var(--text-muted)",
              fontSize: "0.85rem"
            }}>
              <Coins size={16} fill="currentColor" /> {item.price}
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
