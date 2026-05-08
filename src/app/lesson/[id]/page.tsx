"use client";

import { useState, use } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, AlertCircle, ChevronRight, Heart, Zap, Star } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

const lessonContent: Record<number, { title: string; instruction: string; objective: string; hint: string; check: (code: string) => boolean; starter: string }> = {
  1: { title: "Hello World", instruction: "console.log() prints messages to the console. It's your window into what your code is doing.", objective: "Use console.log to print \"Hello World\"", hint: "console.log(\"Hello World\")", check: (c) => c.includes("console.log"), starter: "// Type your first line of code!\n" },
  2: { title: "Variables", instruction: "Variables store data. Use 'let' for values that change, 'const' for values that stay the same.", objective: "Create a variable called 'name' and set it to your name", hint: "let name = \"Luki\"", check: (c) => c.includes("let ") || c.includes("const ") || c.includes("var "), starter: "// Create a variable\n" },
  // ... (keeping other lessons content)
};

const defaultLesson = { title: "Lesson", instruction: "Write some code!", objective: "Complete the task", hint: "Try your best!", check: (c: string) => c.length > 10, starter: "// Start coding\n" };

export default function LessonPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const lessonId = parseInt(resolvedParams.id, 10);
  const lesson = lessonContent[lessonId] || defaultLesson;

  const router = useRouter();
  const { completeLesson, getNextLesson, user } = useAuth();
  const [code, setCode] = useState(lesson.starter);
  const [status, setStatus] = useState<"typing" | "success" | "error">("typing");
  const [hearts, setHearts] = useState(user?.hearts || 5);
  const [showHint, setShowHint] = useState(false);
  const [earnedStars, setEarnedStars] = useState(3);
  const [activeTab, setActiveTab] = useState<"instructions" | "editor">("instructions");

  const handleCheck = () => {
    if (lesson.check(code)) {
      setStatus("success");
      completeLesson(lessonId, earnedStars);
    } else {
      setStatus("error");
      setEarnedStars((s) => Math.max(1, s - 1));
      setHearts((h) => Math.max(0, h - 1));
    }
  };

  const handleContinue = () => {
    const next = getNextLesson();
    if (next > lessonId) {
      router.push(`/lesson/${next}`);
    } else {
      router.push("/");
    }
  };

  return (
    <div className="lesson-container">
      {/* Header */}
      <header style={{ padding: "12px 20px", display: "flex", alignItems: "center", gap: "12px", borderBottom: "2px solid var(--border)" }}>
        <button onClick={() => router.push("/")} style={{ width: "36px", height: "36px", borderRadius: "10px", background: "var(--surface)", border: "2px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-muted)" }}>
          <X size={18} />
        </button>
        <div style={{ flex: 1, height: "10px", background: "var(--surface)", borderRadius: "5px", overflow: "hidden" }}>
          <motion.div initial={{ width: "33%" }} animate={{ width: status === "success" ? "100%" : "33%" }} style={{ height: "100%", background: status === "success" ? "var(--green)" : "var(--cyan)" }} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
          <Heart size={20} fill="var(--pink)" style={{ color: "var(--pink)" }} />
          <span style={{ fontWeight: 900, fontSize: "0.9rem", color: "var(--pink)" }}>{hearts}</span>
        </div>
      </header>

      {/* Mobile Tabs */}
      <div className="mobile-tabs" style={{ display: "none" }}>
        <button className={`mobile-tab ${activeTab === "instructions" ? "active" : ""}`} onClick={() => setActiveTab("instructions")}>Instructions</button>
        <button className={`mobile-tab ${activeTab === "editor" ? "active" : ""}`} onClick={() => setActiveTab("editor")}>Code Editor</button>
      </div>

      {/* Main Content */}
      <main className="lesson-main">
        {/* Left: Instructions */}
        <div className={`instructions-panel ${activeTab !== "instructions" ? "hide-mobile" : ""}`}>
          <div>
            <div style={{ fontSize: "0.65rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--green)", marginBottom: "4px" }}>Lesson {lessonId}</div>
            <h1 style={{ fontSize: "1.5rem", fontWeight: 900 }}>{lesson.title}</h1>
          </div>
          <div style={{ background: "var(--surface)", borderRadius: "16px", padding: "16px", border: "2px solid var(--border)", fontSize: "0.95rem", lineHeight: 1.6, color: "var(--text-light)" }}>{lesson.instruction}</div>
          <div style={{ background: "rgba(28, 176, 246, 0.05)", borderRadius: "16px", padding: "16px", border: "2px solid rgba(28, 176, 246, 0.1)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "6px" }}>
              <Zap size={14} style={{ color: "var(--cyan)" }} />
              <span style={{ fontSize: "0.7rem", fontWeight: 800, textTransform: "uppercase", color: "var(--cyan)" }}>Objective</span>
            </div>
            <p style={{ fontSize: "0.9rem", fontWeight: 700 }}>{lesson.objective}</p>
          </div>
          {status !== "success" && (
            <button onClick={() => setShowHint(!showHint)} style={{ padding: "10px", borderRadius: "10px", background: "var(--surface)", border: "2px solid var(--border)", fontWeight: 800, fontSize: "0.75rem", color: "var(--gold)" }}>
              💡 {showHint ? "Hide Hint" : "Show Hint"}
            </button>
          )}
          {showHint && <div style={{ background: "rgba(255, 200, 0, 0.05)", borderRadius: "10px", padding: "12px", border: "2px solid rgba(255, 200, 0, 0.1)", fontFamily: "monospace", fontSize: "0.8rem", color: "var(--gold)" }}>{lesson.hint}</div>}
          
          <div className="mobile-only" style={{ display: "none" }}>
            <button className="btn-duo btn-cyan" style={{ width: "100%" }} onClick={() => setActiveTab("editor")}>Start Coding <ChevronRight size={18} /></button>
          </div>
        </div>

        {/* Right: Editor */}
        <div className={`editor-panel ${activeTab !== "editor" ? "hide-mobile" : ""}`}>
          <div style={{ flex: 1, borderRadius: "16px", background: "#0d1117", border: "2px solid var(--border)", padding: "16px", position: "relative" }}>
             <textarea
              value={code}
              onChange={(e) => { setCode(e.target.value); if (status === "error") setStatus("typing"); }}
              style={{ width: "100%", height: "100%", background: "transparent", color: "var(--green)", border: "none", resize: "none", outline: "none", fontSize: "0.95rem", lineHeight: 1.6, fontFamily: "monospace" }}
              spellCheck={false}
            />
          </div>
          <div style={{ height: "100px", borderRadius: "16px", background: "#0d1117", border: "2px solid var(--border)", padding: "12px", overflowY: "auto" }}>
            <div style={{ fontSize: "0.6rem", fontWeight: 800, textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "4px" }}>Console</div>
            <div style={{ fontFamily: "monospace", fontSize: "0.85rem" }}>
              {status === "success" && <span style={{ color: "var(--green)" }}>{"> ✓ Correct!"}</span>}
              {status === "error" && <span style={{ color: "var(--pink)" }}>{"> ✗ Try again."}</span>}
              {status === "typing" && <span style={{ color: "var(--text-muted)", opacity: 0.5 }}>{"> waiting..."}</span>}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer style={{ padding: "16px 20px", borderTop: "2px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between", background: status === "success" ? "rgba(88, 204, 2, 0.05)" : status === "error" ? "rgba(255, 75, 126, 0.05)" : "var(--bg-light)" }}>
        <div style={{ flex: 1 }}>
          <AnimatePresence mode="wait">
            {status === "success" && (
              <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Check size={24} style={{ color: "var(--green)" }} />
                <div style={{ fontWeight: 900, fontSize: "1rem", color: "var(--green)" }}>Good job!</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <button onClick={status === "success" ? handleContinue : handleCheck} className="btn-duo" style={{ padding: "12px 32px", fontSize: "0.9rem", background: status === "success" ? "var(--green)" : status === "error" ? "var(--pink)" : "var(--green)", color: "white" }}>
          {status === "success" ? "Continue" : "Check"} <ChevronRight size={18} />
        </button>
      </footer>

    </div>
  );
}
