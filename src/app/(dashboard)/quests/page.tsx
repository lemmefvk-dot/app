"use client";

import { motion } from "framer-motion";
import { Target, Flame, BookOpen, Trophy, Swords, Clock, Check, Gift, ChevronRight } from "lucide-react";

const dailyQuests = [
  { title: "Complete 3 Lessons", progress: 3, total: 3, reward: 50, done: true },
  { title: "Earn 100 XP", progress: 72, total: 100, reward: 25, done: false },
  { title: "Beat a Boss Level", progress: 0, total: 1, reward: 100, done: false },
];

const weeklyQuests = [
  { title: "Complete 20 Lessons", progress: 12, total: 20, reward: 300, done: false },
  { title: "Maintain a 7-Day Streak", progress: 5, total: 7, reward: 500, done: false },
  { title: "Win 3 Guild Battles", progress: 1, total: 3, reward: 400, done: false },
];

const specialQuests = [
  { title: "Speed Run: Variables", desc: "Complete the entire Variables unit under 5 minutes", reward: 200, icon: Clock, color: "var(--cyan)" },
  { title: "Boss Rush", desc: "Defeat 3 Boss Levels in a row without losing hearts", reward: 500, icon: Swords, color: "var(--pink)" },
  { title: "Perfect Score", desc: "Get 3 stars on 10 lessons in a row", reward: 750, icon: Trophy, color: "var(--gold)" },
];

function QuestCard({ quest, type }: { quest: typeof dailyQuests[0]; type: string }) {
  const pct = Math.round((quest.progress / quest.total) * 100);
  return (
    <div className="card" style={{ display: "flex", alignItems: "center", gap: "16px", padding: "18px 20px" }}>
      <div style={{
        width: "44px", height: "44px", borderRadius: "14px",
        background: quest.done ? "var(--green)" : "var(--bg)",
        border: quest.done ? "none" : "2px solid var(--border)",
        display: "flex", alignItems: "center", justifyContent: "center"
      }}>
        {quest.done ? <Check size={22} strokeWidth={4} /> : <Target size={20} style={{ color: "var(--text-muted)" }} />}
      </div>

      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 800, fontSize: "0.95rem", marginBottom: "6px", color: quest.done ? "var(--green)" : "var(--text-white)" }}>
          {quest.done ? "✅ " : ""}{quest.title}
        </div>
        <div style={{ height: "6px", background: "var(--bg)", borderRadius: "3px", overflow: "hidden" }}>
          <div style={{
            height: "100%", width: `${pct}%`, borderRadius: "3px",
            background: quest.done ? "var(--green)" : "var(--cyan)",
            transition: "width 0.5s ease"
          }} />
        </div>
        <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--text-muted)", marginTop: "4px" }}>
          {quest.progress} / {quest.total}
        </div>
      </div>

      <div style={{
        padding: "6px 14px", borderRadius: "10px",
        background: quest.done ? "rgba(88, 204, 2, 0.15)" : "rgba(255, 200, 0, 0.1)",
        fontWeight: 800, fontSize: "0.8rem",
        color: quest.done ? "var(--green)" : "var(--gold)"
      }}>
        {quest.done ? "Claimed" : `+${quest.reward} 🪙`}
      </div>
    </div>
  );
}

export default function Quests() {
  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "40px 32px 100px" }}>
      <div style={{ marginBottom: "32px" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: 900 }}>Quests</h1>
        <p style={{ color: "var(--text-muted)", fontWeight: 700 }}>Complete challenges to earn bonus coins and XP.</p>
      </div>

      {/* Daily */}
      <div style={{ marginBottom: "36px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "14px" }}>
          <h2 style={{ fontSize: "1.1rem", fontWeight: 900, display: "flex", alignItems: "center", gap: "8px" }}>
            <Flame size={20} style={{ color: "var(--orange)" }} /> Daily Quests
          </h2>
          <span style={{ fontSize: "0.75rem", fontWeight: 800, color: "var(--text-muted)" }}>Resets in 8h</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {dailyQuests.map((q, i) => <QuestCard key={i} quest={q} type="daily" />)}
        </div>
      </div>

      {/* Weekly */}
      <div style={{ marginBottom: "36px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "14px" }}>
          <h2 style={{ fontSize: "1.1rem", fontWeight: 900, display: "flex", alignItems: "center", gap: "8px" }}>
            <Trophy size={20} style={{ color: "var(--gold)" }} /> Weekly Quests
          </h2>
          <span style={{ fontSize: "0.75rem", fontWeight: 800, color: "var(--text-muted)" }}>Resets in 2d</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {weeklyQuests.map((q, i) => <QuestCard key={i} quest={q} type="weekly" />)}
        </div>
      </div>

      {/* Special Challenges */}
      <div>
        <h2 style={{ fontSize: "1.1rem", fontWeight: 900, marginBottom: "14px", display: "flex", alignItems: "center", gap: "8px" }}>
          ⚡ Special Challenges
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "14px" }}>
          {specialQuests.map((q, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="card"
              style={{ cursor: "pointer" }}
            >
              <div style={{
                width: "48px", height: "48px", borderRadius: "14px",
                background: "var(--bg)", border: "2px solid var(--border)",
                display: "flex", alignItems: "center", justifyContent: "center",
                marginBottom: "14px"
              }}>
                <q.icon size={24} style={{ color: q.color }} />
              </div>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: "4px" }}>{q.title}</h3>
              <p style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--text-muted)", lineHeight: 1.5, marginBottom: "14px" }}>{q.desc}</p>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontWeight: 800, fontSize: "0.85rem", color: "var(--gold)" }}>+{q.reward} 🪙</span>
                <ChevronRight size={18} style={{ color: "var(--text-muted)" }} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
