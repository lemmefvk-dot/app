"use client";

import { motion } from "framer-motion";
import { Check, Star, Lock, Crown, Skull, Zap, BookOpen, Trophy } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

/* ── All lessons in order ── */
const units = [
  {
    id: 1, title: "Unit 1: The Foundations", subtitle: "Learn variables, types, and your first script",
    color: "var(--green)", darkColor: "var(--green-dark)", glowColor: "var(--green-glow)",
    lessons: [
      { id: 1, title: "Hello World" },
      { id: 2, title: "Variables" },
      { id: 3, title: "Data Types" },
      { id: 4, title: "Operators" },
      { id: 5, title: "Strings" },
      { id: 6, title: "Boss: First App", boss: true },
    ],
  },
  {
    id: 2, title: "Unit 2: Control Flow", subtitle: "Master logic with conditionals and loops",
    color: "var(--cyan)", darkColor: "var(--cyan-dark)", glowColor: "var(--cyan-glow)",
    lessons: [
      { id: 7, title: "If Statements" },
      { id: 8, title: "Else & Elif" },
      { id: 9, title: "While Loops" },
      { id: 10, title: "For Loops" },
      { id: 11, title: "Boss: Logic Maze", boss: true },
    ],
  },
];

const getOffset = (index: number) => {
  const pattern = [0, 40, 60, 40, 0, -40, -60, -40];
  return pattern[index % pattern.length];
};

export default function Home() {
  const { user, isLessonCompleted, getNextLesson } = useAuth();
  const nextLessonId = getNextLesson();

  function getLessonStatus(lessonId: number, isBoss: boolean): string {
    if (isLessonCompleted(lessonId)) return "completed";
    if (lessonId === nextLessonId) return "current";
    if (isBoss) return "boss-locked";
    return "locked";
  }

  return (
    <div className="home-container">
      {/* ═══ LEFT: Learning Path ═══ */}
      <div className="main-path">
        {/* Welcome Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: "linear-gradient(135deg, var(--green), var(--cyan))",
            borderRadius: "24px", padding: "28px",
            marginBottom: "48px", position: "relative", overflow: "hidden",
            borderBottom: "4px solid var(--green-dark)"
          }}
        >
          <div style={{ position: "relative", zIndex: 1 }}>
            <h1 style={{ fontSize: "1.5rem", fontWeight: 900, color: "white", marginBottom: "4px" }}>
              Welcome, {user?.username || "Explorer"}! ☘️
            </h1>
            <p style={{ color: "rgba(255,255,255,0.8)", fontWeight: 700, fontSize: "0.9rem" }}>
              {user?.completedLessons.length || 0} lessons completed · Level {user?.level || 1}
            </p>
          </div>
          <div style={{ position: "absolute", right: "-20px", top: "-20px", width: "100px", height: "100px", borderRadius: "50%", background: "rgba(255,255,255,0.1)" }} />
        </motion.div>

        {/* Units */}
        {units.map((unit) => (
          <div key={unit.id} style={{ marginBottom: "64px" }}>
            <div style={{
              background: "var(--surface)", borderRadius: "20px",
              padding: "20px", marginBottom: "40px",
              border: "2px solid var(--border)",
              display: "flex", alignItems: "center", justifyContent: "space-between"
            }}>
              <div style={{ flex: 1, paddingRight: "12px" }}>
                <div style={{ fontSize: "0.65rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", color: unit.color, marginBottom: "4px" }}>
                  {unit.title}
                </div>
                <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--text-light)", lineHeight: 1.4 }}>
                  {unit.subtitle}
                </div>
              </div>
              <div className="btn-duo btn-outline" style={{ padding: "10px 16px", fontSize: "0.75rem", flexShrink: 0 }}>
                <BookOpen size={16} /> <span className="hide-mobile" style={{ marginLeft: "4px" }}>Guide</span>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "28px", position: "relative" }}>
              {unit.lessons.map((lesson, i) => {
                const status = getLessonStatus(lesson.id, !!lesson.boss);
                const isCompleted = status === "completed";
                const isCurrent = status === "current";
                const isLocked = status === "locked" || status === "boss-locked";
                const isBoss = !!lesson.boss;
                const stars = user?.starsByLesson[lesson.id] || 0;
                const offset = getOffset(i);

                return (
                  <motion.div
                    key={lesson.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    style={{
                      display: "flex", flexDirection: "column", alignItems: "center",
                      transform: `translateX(${offset}px)`, position: "relative"
                    }}
                  >
                    <Link href={isLocked ? "#" : `/lesson/${lesson.id}`} style={{ pointerEvents: isLocked ? "none" : "auto" }}>
                      <div
                        className={`lesson-node ${isCompleted ? "completed" : ""} ${isCurrent ? "current" : ""} ${isLocked && !isBoss ? "locked" : ""} ${isBoss && !isCompleted ? "boss" : ""}`}
                      >
                        {isCompleted && (
                          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                            <Check size={28} strokeWidth={4} style={{ color: "var(--bg)" }} />
                            <div style={{ position: "absolute", bottom: "-26px", display: "flex", gap: "2px" }}>
                              {[1, 2, 3].map((s) => (
                                <Star key={s} size={12}
                                  fill={s <= stars ? "var(--gold)" : "var(--surface)"}
                                  style={{ color: s <= stars ? "var(--gold)" : "var(--surface)" }}
                                />
                              ))}
                            </div>
                          </div>
                        )}
                        {isCurrent && <Zap size={28} fill="white" style={{ color: "white" }} />}
                        {isLocked && !isBoss && <Lock size={22} style={{ color: "var(--text-muted)" }} />}
                        {isBoss && !isCompleted && <Skull size={32} style={{ color: "white" }} />}
                        {isCurrent && (
                          <svg className="progress-ring" width="82" height="82" style={{ top: "-6px", left: "-6px" }}>
                            <circle cx="41" cy="41" r="38" fill="none" stroke="var(--green)" strokeWidth="3" strokeDasharray="238" strokeDashoffset="180" strokeLinecap="round" />
                          </svg>
                        )}
                      </div>
                    </Link>
                    <div style={{
                      marginTop: isCompleted ? "32px" : "12px",
                      fontSize: "0.75rem", fontWeight: 800,
                      color: isLocked ? "var(--text-muted)" : isCurrent ? "var(--green)" : "var(--text-light)",
                      textAlign: "center", maxWidth: "100px"
                    }}>
                      {lesson.title}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* ═══ RIGHT: Sidebar Widgets ═══ */}
      <div className="side-widgets">
        <div className="card">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
            <h3 style={{ fontSize: "1rem", fontWeight: 800 }}>Daily Quests</h3>
            <span style={{ fontSize: "0.7rem", fontWeight: 800, color: "var(--green)", textTransform: "uppercase" }}>
              {Math.min(user?.completedLessons.length || 0, 3)}/3
            </span>
          </div>
          {[
            { label: "Complete 3 lessons", total: 3 },
            { label: "Earn 100 XP", total: 100 },
          ].map((q, i) => {
            const progress = i === 0
              ? Math.min((user?.completedLessons.length || 0) / q.total * 100, 100)
              : Math.min((user?.xp || 0) / q.total * 100, 100);
            return (
              <div key={i} style={{ marginBottom: "12px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                  <span style={{ fontSize: "0.8rem", fontWeight: 700, color: progress >= 100 ? "var(--green)" : "var(--text-light)" }}>{q.label}</span>
                </div>
                <div style={{ height: "6px", background: "var(--bg)", borderRadius: "3px", overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${progress}%`, background: progress >= 100 ? "var(--green)" : "var(--cyan)", borderRadius: "3px" }} />
                </div>
              </div>
            );
          })}
        </div>

        <div className="card">
          <h3 style={{ fontSize: "1rem", fontWeight: 800, marginBottom: "16px" }}>Leaderboard</h3>
          {[
            { name: "xCoder_Pro", xp: "2,450", color: "var(--gold)" },
            { name: "You", xp: `${user?.xp || 0}`, color: "var(--cyan)", isYou: true },
          ].map((p, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: "10px", padding: "8px",
              background: p.isYou ? "rgba(28, 176, 246, 0.1)" : "transparent",
              borderRadius: "10px", marginBottom: "4px"
            }}>
              <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: p.color || "var(--surface-light)", color: "var(--bg)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: "0.7rem" }}>{i + 1}</div>
              <span style={{ flex: 1, fontWeight: 800, fontSize: "0.85rem" }}>{p.name}</span>
              <span style={{ fontWeight: 800, fontSize: "0.8rem", color: "var(--text-muted)" }}>{p.xp} XP</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
