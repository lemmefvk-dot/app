"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { User, Lock, ArrowRight, Eye, EyeOff, AlertCircle } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

/* ── Clover SVG ── */
function CloverLogo({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <path d="M50 10 C35 10, 22 23, 22 38 C22 50, 35 56, 50 48 C65 56, 78 50, 78 38 C78 23, 65 10, 50 10Z" fill="var(--green)" />
      <path d="M25 50 C12 45, 2 55, 5 68 C8 78, 22 85, 32 78 C40 72, 38 60, 25 50Z" fill="var(--green)" />
      <path d="M75 50 C88 45, 98 55, 95 68 C92 78, 78 85, 68 78 C60 72, 62 60, 75 50Z" fill="var(--green)" />
      <path d="M48 55 Q50 75, 52 90 Q50 92, 48 90 Q46 75, 48 55Z" fill="var(--green-dark)" />
    </svg>
  );
}

export default function Login() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const { login, signup, socialLogin, guestLogin } = useAuth();
  const router = useRouter();

  const handleSocialLogin = (provider: string) => {
    // Mock social login for now
    socialLogin(provider);
    router.push("/");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!username.trim() || !password.trim()) {
      setError("Please fill in all fields.");
      return;
    }
    if (password.length < 4) {
      setError("Password must be at least 4 characters.");
      return;
    }

    if (mode === "login") {
      const ok = login(username.trim(), password);
      if (ok) {
        router.push("/");
      } else {
        setError("Invalid username or password.");
      }
    } else {
      const ok = signup(username.trim(), password);
      if (ok) {
        router.push("/");
      } else {
        setError("Username already taken. Try another.");
      }
    }
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "var(--bg)", padding: "32px"
    }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          width: "100%", maxWidth: "420px",
          background: "var(--bg-light)", borderRadius: "24px",
          border: "2px solid var(--border)", padding: "48px 40px",
          position: "relative", overflow: "hidden"
        }}
      >
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "16px" }}>
            <CloverLogo size={72} />
          </div>
          <h1 style={{ fontSize: "2rem", fontWeight: 900, color: "var(--green)", marginBottom: "4px" }}>
            Luki Coding
          </h1>
          <p style={{ color: "var(--text-muted)", fontWeight: 700, fontSize: "0.9rem" }}>
            {mode === "login" ? "Welcome back! Continue your journey." : "Create your account and start learning."}
          </p>
        </div>

        {/* Mode Tabs */}
        <div style={{
          display: "flex", background: "var(--bg)", borderRadius: "14px",
          padding: "4px", marginBottom: "28px"
        }}>
          {(["login", "signup"] as const).map((m) => (
            <button
              key={m}
              onClick={() => { setMode(m); setError(""); }}
              style={{
                flex: 1, padding: "10px", borderRadius: "10px",
                fontWeight: 800, fontSize: "0.9rem", textTransform: "uppercase",
                letterSpacing: "0.05em",
                background: mode === m ? "var(--green)" : "transparent",
                color: mode === m ? "white" : "var(--text-muted)",
                borderBottom: mode === m ? "3px solid var(--green-dark)" : "none",
                transition: "all 0.2s"
              }}
            >
              {m === "login" ? "Log In" : "Sign Up"}
            </button>
          ))}
        </div>

        {/* Error */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              display: "flex", alignItems: "center", gap: "10px",
              background: "rgba(255, 75, 126, 0.1)", border: "2px solid rgba(255, 75, 126, 0.2)",
              borderRadius: "14px", padding: "12px 16px", marginBottom: "20px",
              fontSize: "0.85rem", fontWeight: 700, color: "var(--pink)"
            }}
          >
            <AlertCircle size={18} /> {error}
          </motion.div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div style={{ position: "relative" }}>
            <User size={20} style={{
              position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)",
              color: "var(--text-muted)"
            }} />
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={{
                width: "100%", padding: "16px 16px 16px 48px",
                borderRadius: "14px", border: "2px solid var(--border)",
                background: "var(--bg)", color: "var(--text-white)",
                fontSize: "1rem", fontWeight: 700, fontFamily: "inherit",
                outline: "none", transition: "border-color 0.2s"
              }}
              onFocus={(e) => e.target.style.borderColor = "var(--green)"}
              onBlur={(e) => e.target.style.borderColor = "var(--border)"}
            />
          </div>

          <div style={{ position: "relative" }}>
            <Lock size={20} style={{
              position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)",
              color: "var(--text-muted)"
            }} />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: "100%", padding: "16px 48px 16px 48px",
                borderRadius: "14px", border: "2px solid var(--border)",
                background: "var(--bg)", color: "var(--text-white)",
                fontSize: "1rem", fontWeight: 700, fontFamily: "inherit",
                outline: "none", transition: "border-color 0.2s"
              }}
              onFocus={(e) => e.target.style.borderColor = "var(--green)"}
              onBlur={(e) => e.target.style.borderColor = "var(--border)"}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: "absolute", right: "16px", top: "50%", transform: "translateY(-50%)",
                color: "var(--text-muted)", background: "none", border: "none", cursor: "pointer"
              }}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <button
            type="submit"
            className="btn-duo btn-green"
            style={{ width: "100%", marginTop: "8px", fontSize: "1rem", padding: "16px" }}
          >
            {mode === "login" ? "Log In" : "Create Account"} <ArrowRight size={20} />
          </button>
        </form>

        {/* Separator */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", margin: "24px 0" }}>
          <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
          <span style={{ fontSize: "0.75rem", fontWeight: 800, color: "var(--text-muted)", textTransform: "uppercase" }}>or continue with</span>
          <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
        </div>

        {/* Social Logins */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "12px" }}>
          <button onClick={() => handleSocialLogin("google")} className="btn-duo btn-outline" style={{ padding: "12px", borderRadius: "14px", fontSize: "0.85rem", gap: "8px" }}>
             <svg width="20" height="20" viewBox="0 0 24 24">
                <path fill="#EA4335" d="M12.48 10.92v3.28h7.84c-.24 1.84-2.16 5.48-7.84 5.48-4.88 0-8.88-4.04-8.88-9s4-9 8.88-9c2.76 0 4.6 1.16 5.64 2.16l2.56-2.48C19.04 1.48 16.04 0 12.48 0 5.84 0 .48 5.36.48 12s5.36 12 12 12c6.92 0 11.52-4.88 11.52-11.72 0-.8-.08-1.4-.2-2.08h-11.32z"/>
             </svg>
             Google
          </button>
          <button onClick={() => handleSocialLogin("github")} className="btn-duo btn-outline" style={{ padding: "12px", borderRadius: "14px", fontSize: "0.85rem", gap: "8px" }}>
             <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
             </svg>
             Github
          </button>
          <button onClick={() => handleSocialLogin("apple")} className="btn-duo btn-outline" style={{ padding: "12px", borderRadius: "14px", fontSize: "0.85rem", gap: "8px" }}>
             <svg width="20" height="20" viewBox="0 0 384 512" fill="currentColor">
                <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-31.4-97.3-83.8-97.7-142.2zM281 67.1c16.3-21.1 13.2-44.9 13.2-44.9s-25.1 2.4-42.5 23.3c-16.3 21-12.3 43-12.3 43s24.6 1.1 41.6-21.4z"/>
             </svg>
             Apple
          </button>
          <button onClick={() => handleSocialLogin("youtube")} className="btn-duo btn-outline" style={{ padding: "12px", borderRadius: "14px", fontSize: "0.85rem", gap: "8px" }}>
             <svg width="20" height="20" viewBox="0 0 24 24" fill="#FF0000">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
             </svg>
             YouTube
          </button>
        </div>

        {/* Footer */}
        <p style={{ textAlign: "center", marginTop: "24px", fontSize: "0.85rem", fontWeight: 700, color: "var(--text-muted)" }}>
          {mode === "login" ? "Don't have an account? " : "Already have an account? "}
          <button
            onClick={() => { setMode(mode === "login" ? "signup" : "login"); setError(""); }}
            style={{ color: "var(--cyan)", fontWeight: 800, background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: "inherit" }}
          >
            {mode === "login" ? "Sign Up" : "Log In"}
          </button>
        </p>

        <div style={{ display: "flex", justifyContent: "center", marginTop: "16px" }}>
          <button
            onClick={() => { guestLogin(); router.push("/"); }}
            style={{
              fontSize: "0.8rem", fontWeight: 800, color: "var(--text-muted)",
              textDecoration: "underline", textUnderlineOffset: "4px",
              opacity: 0.8, transition: "opacity 0.2s"
            }}
            onMouseEnter={(e) => e.currentTarget.style.opacity = "1"}
            onMouseLeave={(e) => e.currentTarget.style.opacity = "0.8"}
          >
            Continue as Guest
          </button>
        </div>

        {/* Decorative glow */}
        <div style={{
          position: "absolute", top: "-60px", right: "-60px",
          width: "160px", height: "160px", borderRadius: "50%",
          background: "var(--green-glow)", filter: "blur(60px)", pointerEvents: "none"
        }} />
      </motion.div>
    </div>
  );
}
