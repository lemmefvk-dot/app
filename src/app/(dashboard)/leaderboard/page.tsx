"use client";

import { motion } from "framer-motion";
import { Trophy, Crown, TrendingUp, TrendingDown, Minus } from "lucide-react";

const players = [
  { rank: 1, name: "xCoder_Pro", xp: "12,450", trend: "up", league: "Diamond" },
  { rank: 2, name: "PixelNinja", xp: "11,200", trend: "up", league: "Diamond" },
  { rank: 3, name: "ByteQueen", xp: "10,890", trend: "down", league: "Diamond" },
  { rank: 4, name: "ScriptLord", xp: "9,340", trend: "same", league: "Gold" },
  { rank: 5, name: "NeonHacker", xp: "8,920", trend: "up", league: "Gold" },
  { rank: 6, name: "CodeZen", xp: "7,100", trend: "down", league: "Gold" },
  { rank: 7, name: "LoopMaster", xp: "6,800", trend: "same", league: "Gold" },
  { rank: 8, name: "Creator_Zero (You)", xp: "4,540", trend: "up", league: "Silver", isYou: true },
  { rank: 9, name: "BinaryBoss", xp: "4,200", trend: "down", league: "Silver" },
  { rank: 10, name: "StackFloww", xp: "3,950", trend: "same", league: "Silver" },
];

const medalColors: Record<number, string> = {
  1: "var(--gold)",
  2: "#c0c0c0",
  3: "#cd7f32",
};

export default function Leaderboard() {
  return (
    <div className="content-wrapper">
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <Trophy size={48} style={{ color: "var(--gold)", marginBottom: "12px" }} />
        <h1 style={{ fontSize: "2rem", fontWeight: 900 }}>Leaderboard</h1>
        <p style={{ color: "var(--text-muted)", fontWeight: 700 }}>Top coders this week — climb to Diamond League!</p>
      </div>

      {/* League Tabs */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "28px", justifyContent: "center" }}>
        {["Diamond", "Gold", "Silver", "Bronze"].map((league, i) => (
          <button key={league} style={{
            padding: "8px 20px", borderRadius: "12px", fontWeight: 800, fontSize: "0.8rem",
            background: i === 0 ? "var(--cyan)" : "var(--surface)",
            color: i === 0 ? "white" : "var(--text-muted)",
            border: i === 0 ? "none" : "2px solid var(--border)",
            borderBottom: i === 0 ? "3px solid var(--cyan-dark)" : "none"
          }}>
            {league}
          </button>
        ))}
      </div>

      {/* Leaderboard List */}
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {players.map((player, i) => (
          <motion.div
            key={player.rank}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.04 }}
            className="card"
            style={{
              display: "flex", alignItems: "center", gap: "16px",
              padding: "16px 20px",
              background: player.isYou ? "rgba(28, 176, 246, 0.1)" : "var(--surface)",
              border: player.isYou ? "2px solid rgba(28, 176, 246, 0.3)" : "2px solid var(--border)"
            }}
          >
            {/* Rank */}
            <div style={{
              width: "36px", height: "36px", borderRadius: "50%",
              background: medalColors[player.rank] || "var(--bg)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontWeight: 900, fontSize: "0.85rem",
              color: player.rank <= 3 ? "var(--bg)" : "var(--text-muted)",
              border: player.rank > 3 ? "2px solid var(--border)" : "none"
            }}>
              {player.rank <= 3 ? <Crown size={16} /> : player.rank}
            </div>

            {/* Avatar circle */}
            <div style={{
              width: "40px", height: "40px", borderRadius: "50%",
              background: player.isYou ? "linear-gradient(135deg, var(--cyan), var(--purple))" : "var(--bg)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontWeight: 900, fontSize: "0.9rem",
              border: player.isYou ? "3px solid var(--green)" : "2px solid var(--border)"
            }}>
              {player.name.charAt(0)}
            </div>

            {/* Name */}
            <span style={{ flex: 1, fontWeight: 800, color: player.isYou ? "var(--cyan)" : "var(--text-white)" }}>
              {player.name}
            </span>

            {/* Trend */}
            {player.trend === "up" && <TrendingUp size={18} style={{ color: "var(--green)" }} />}
            {player.trend === "down" && <TrendingDown size={18} style={{ color: "var(--pink)" }} />}
            {player.trend === "same" && <Minus size={18} style={{ color: "var(--text-muted)" }} />}

            {/* XP */}
            <span style={{ fontWeight: 800, fontSize: "0.9rem", color: "var(--text-muted)", minWidth: "80px", textAlign: "right" }}>
              {player.xp} XP
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
