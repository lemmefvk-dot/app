"use client";

import { motion } from "framer-motion";
import { Users, Trophy, Crown, MessageSquare, Swords, Shield, ChevronRight, Star } from "lucide-react";

const guilds = [
  { id: 1, name: "Script Wizards", members: 1240, rank: 4, type: "Coding", active: true, color: "var(--cyan)" },
  { id: 2, name: "Pixel Pioneers", members: 850, rank: 12, type: "Design", active: false, color: "var(--purple)" },
  { id: 3, name: "VFX Vanguard", members: 2100, rank: 2, type: "VFX", active: false, color: "var(--green)" },
];

const topMembers = [
  { name: "xCoder_Pro", xp: "12,400", rank: 1 },
  { name: "ByteQueen", xp: "11,200", rank: 2 },
  { name: "You", xp: "4,540", rank: 8 },
];

export default function Guilds() {
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "40px 32px 100px" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "32px" }}>
        <div>
          <h1 style={{ fontSize: "2rem", fontWeight: 900 }}>Guilds</h1>
          <p style={{ color: "var(--text-muted)", fontWeight: 700 }}>Team up, compete, and climb the ranks together.</p>
        </div>
        <button className="btn-duo btn-green" style={{ fontSize: "0.85rem" }}>
          <Users size={18} /> Find Guild
        </button>
      </div>

      {/* Your Guild */}
      <div className="card" style={{
        marginBottom: "28px", padding: "0", overflow: "hidden",
        border: "2px solid rgba(28, 176, 246, 0.3)"
      }}>
        <div style={{
          background: "linear-gradient(135deg, rgba(28, 176, 246, 0.15), rgba(206, 130, 255, 0.1))",
          padding: "28px 28px 20px"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <div style={{
              width: "64px", height: "64px", borderRadius: "20px",
              background: "linear-gradient(135deg, var(--cyan), var(--purple))",
              display: "flex", alignItems: "center", justifyContent: "center",
              borderBottom: "4px solid var(--cyan-dark)"
            }}>
              <Shield size={32} />
            </div>
            <div style={{ flex: 1 }}>
              <h2 style={{ fontSize: "1.5rem", fontWeight: 900 }}>Script Wizards</h2>
              <div style={{ display: "flex", gap: "16px", marginTop: "4px" }}>
                <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "4px" }}>
                  <Users size={14} /> 1,240 Members
                </span>
                <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--gold)", display: "flex", alignItems: "center", gap: "4px" }}>
                  <Trophy size={14} /> Rank #4 Global
                </span>
              </div>
            </div>
            <button className="btn-duo btn-outline" style={{ padding: "10px 16px", fontSize: "0.8rem" }}>
              <MessageSquare size={16} /> Chat
            </button>
          </div>
        </div>

        {/* Top members */}
        <div style={{ padding: "20px 28px" }}>
          <div style={{ fontSize: "0.7rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-muted)", marginBottom: "12px" }}>
            Top Members This Week
          </div>
          {topMembers.map((m, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: "12px",
              padding: "10px 12px", borderRadius: "12px",
              background: m.name === "You" ? "rgba(28, 176, 246, 0.08)" : "transparent",
              border: m.name === "You" ? "2px solid rgba(28, 176, 246, 0.15)" : "2px solid transparent",
              marginBottom: "4px"
            }}>
              <div style={{
                width: "28px", height: "28px", borderRadius: "50%",
                background: i === 0 ? "var(--gold)" : i === 1 ? "#c0c0c0" : "var(--surface-light)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontWeight: 900, fontSize: "0.75rem", color: i < 2 ? "var(--bg)" : "var(--text-muted)"
              }}>
                {i < 2 ? <Crown size={14} /> : m.rank}
              </div>
              <span style={{ flex: 1, fontWeight: 800, color: m.name === "You" ? "var(--cyan)" : "var(--text-white)" }}>
                {m.name}
              </span>
              <span style={{ fontWeight: 800, fontSize: "0.85rem", color: "var(--text-muted)" }}>{m.xp} XP</span>
            </div>
          ))}
        </div>
      </div>

      {/* Weekly Tournament Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          background: "linear-gradient(135deg, var(--gold), var(--orange))",
          borderRadius: "20px", padding: "28px 32px",
          borderBottom: "4px solid var(--gold-dark)",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          marginBottom: "28px"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div style={{ fontSize: "2.5rem" }}>⚔️</div>
          <div>
            <h3 style={{ fontSize: "1.3rem", fontWeight: 900, color: "var(--bg)" }}>Weekly Tournament</h3>
            <p style={{ fontSize: "0.9rem", fontWeight: 700, color: "rgba(0,0,0,0.5)" }}>Your guild is ranked #4 — 2 days left!</p>
          </div>
        </div>
        <button className="btn-duo" style={{
          background: "var(--bg)", color: "var(--gold)",
          borderBottom: "4px solid black", fontSize: "0.85rem"
        }}>
          <Swords size={18} /> Battle
        </button>
      </motion.div>

      {/* Browse Guilds */}
      <h2 style={{ fontSize: "1.2rem", fontWeight: 900, marginBottom: "16px" }}>Discover Guilds</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {guilds.map((guild) => (
          <div key={guild.id} className="card" style={{
            display: "flex", alignItems: "center", gap: "16px",
            padding: "20px 24px", cursor: "pointer"
          }}>
            <div style={{
              width: "48px", height: "48px", borderRadius: "14px",
              background: guild.active ? guild.color : "var(--surface-light)",
              display: "flex", alignItems: "center", justifyContent: "center",
              borderBottom: guild.active ? "3px solid rgba(0,0,0,0.2)" : "none"
            }}>
              <Shield size={24} style={{ color: guild.active ? "white" : "var(--text-muted)" }} />
            </div>
            <div style={{ flex: 1 }}>
              <h3 style={{ fontWeight: 800, color: "var(--text-white)" }}>{guild.name}</h3>
              <div style={{ display: "flex", gap: "12px", fontSize: "0.8rem", fontWeight: 700, color: "var(--text-muted)" }}>
                <span>{guild.members} members</span>
                <span>#{guild.rank} rank</span>
                <span style={{
                  padding: "1px 8px", borderRadius: "6px",
                  background: "var(--bg)", fontSize: "0.65rem", fontWeight: 800,
                  textTransform: "uppercase", letterSpacing: "0.08em"
                }}>{guild.type}</span>
              </div>
            </div>
            {guild.active && (
              <span style={{ fontSize: "0.7rem", fontWeight: 800, color: "var(--green)", textTransform: "uppercase" }}>Joined</span>
            )}
            <ChevronRight size={20} style={{ color: "var(--text-muted)" }} />
          </div>
        ))}
      </div>
    </div>
  );
}
