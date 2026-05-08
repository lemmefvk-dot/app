"use client";

import { motion } from "framer-motion";
import { Check, Lock, Skull, Zap, Star, ChevronLeft, BookOpen, Award, Crown } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { use } from "react";

const courseData: Record<string, { name: string; color: string; darkColor: string; glowColor: string; emoji: string; units: { title: string; lessons: { id: number; title: string; status: string; stars?: number }[] }[] }> = {
  "1": {
    name: "Coding Kingdom", color: "var(--green)", darkColor: "var(--green-dark)", glowColor: "var(--green-glow)", emoji: "🏰",
    units: [
      {
        title: "The Foundations",
        lessons: [
          { id: 1, title: "Hello World", status: "completed", stars: 3 },
          { id: 2, title: "Variables", status: "completed", stars: 3 },
          { id: 3, title: "Data Types", status: "completed", stars: 2 },
          { id: 4, title: "Operators", status: "current" },
          { id: 5, title: "Strings", status: "locked" },
          { id: 6, title: "Boss: First App", status: "boss-locked" },
        ]
      }
    ]
  },
  "coding": {
    name: "Coding Kingdom", color: "var(--green)", darkColor: "var(--green-dark)", glowColor: "var(--green-glow)", emoji: "🏰",
    units: [
      {
        title: "The Foundations",
        lessons: [
          { id: 1, title: "Hello World", status: "completed", stars: 3 },
          { id: 2, title: "Variables", status: "completed", stars: 3 },
          { id: 3, title: "Data Types", status: "completed", stars: 2 },
          { id: 4, title: "Operators", status: "current" },
          { id: 5, title: "Strings", status: "locked" },
          { id: 6, title: "Boss: First App", status: "boss-locked" },
        ]
      }
    ]
  }
};

const getOffset = (i: number) => {
  const pattern = [0, 55, 75, 55, 0, -55, -75, -55];
  return pattern[i % pattern.length];
};

export default function CoursePath({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const course = courseData[resolvedParams.id] || courseData["coding"];

  return (
    <div style={{ maxWidth: "700px", margin: "0 auto", padding: "40px 32px 120px" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "40px" }}>
        <button
          onClick={() => router.push("/")}
          style={{
            width: "44px", height: "44px", borderRadius: "14px",
            background: "var(--surface)", border: "2px solid var(--border)",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "var(--text-muted)"
          }}
        >
          <ChevronLeft size={22} />
        </button>
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: "1.6rem", fontWeight: 900 }}>{course.emoji} {course.name}</h1>
          <p style={{ color: "var(--text-muted)", fontWeight: 700, fontSize: "0.9rem" }}>Master the fundamentals of programming</p>
        </div>
      </div>

      {/* Units */}
      {course.units.map((unit, ui) => (
        <div key={ui}>
          {/* Unit banner */}
          <div style={{
            background: "var(--surface)", borderRadius: "16px",
            padding: "16px 24px", marginBottom: "48px",
            border: "2px solid var(--border)",
            display: "flex", alignItems: "center", justifyContent: "space-between"
          }}>
            <div>
              <div style={{ fontSize: "0.7rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", color: course.color, marginBottom: "2px" }}>
                Unit {ui + 1}
              </div>
              <div style={{ fontSize: "1rem", fontWeight: 800, color: "var(--text-white)" }}>{unit.title}</div>
            </div>
            <button className="btn-duo btn-outline" style={{ padding: "8px 16px", fontSize: "0.75rem" }}>
              <BookOpen size={14} /> Guide
            </button>
          </div>

          {/* Lesson Path */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "28px", marginBottom: "64px" }}>
            {unit.lessons.map((lesson, i) => {
              const offset = getOffset(i);
              const isCompleted = lesson.status === "completed";
              const isCurrent = lesson.status === "current";
              const isLocked = lesson.status === "locked" || lesson.status === "boss-locked";
              const isBoss = lesson.status.includes("boss");

              return (
                <motion.div
                  key={lesson.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  style={{
                    display: "flex", flexDirection: "column", alignItems: "center",
                    transform: `translateX(${offset}px)`
                  }}
                >
                  <Link href={isLocked ? "#" : `/lesson/${lesson.id}`} style={{ pointerEvents: isLocked ? "none" : "auto" }}>
                    <div
                      className={`lesson-node ${isCompleted ? "completed" : ""} ${isCurrent ? "current" : ""} ${isLocked && !isBoss ? "locked" : ""} ${isBoss ? "boss" : ""}`}
                      style={isLocked && isBoss ? { opacity: 0.4, cursor: "not-allowed" } : {}}
                    >
                      {isCompleted && (
                        <>
                          <Check size={28} strokeWidth={4} style={{ color: "var(--bg)" }} />
                          <div style={{ position: "absolute", bottom: "-26px", display: "flex", gap: "2px" }}>
                            {[1, 2, 3].map(s => (
                              <Star key={s} size={13} fill={s <= (lesson.stars || 0) ? "var(--gold)" : "var(--surface)"} style={{ color: s <= (lesson.stars || 0) ? "var(--gold)" : "var(--surface)" }} />
                            ))}
                          </div>
                        </>
                      )}
                      {isCurrent && <Zap size={32} fill="white" style={{ color: "white" }} />}
                      {isLocked && !isBoss && <Lock size={24} style={{ color: "var(--text-muted)" }} />}
                      {isBoss && <Skull size={36} style={{ color: "white" }} />}

                      {isCurrent && (
                        <svg className="progress-ring" width="92" height="92">
                          <circle cx="46" cy="46" r="43" fill="none" stroke="var(--green)" strokeWidth="3" strokeDasharray="270" strokeDashoffset="200" strokeLinecap="round" />
                        </svg>
                      )}
                    </div>
                  </Link>
                  <div style={{
                    marginTop: isCompleted ? "30px" : "12px",
                    fontSize: "0.8rem", fontWeight: 800, textAlign: "center",
                    color: isLocked ? "var(--text-muted)" : isCurrent ? "var(--green)" : "var(--text-light)"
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
  );
}
