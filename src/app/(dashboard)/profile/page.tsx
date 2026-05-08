"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Flame, Trophy, Zap, Award, Star, BookOpen, 
  Calendar, ChevronRight, Gift, Check, Edit3, 
  Save, X, Camera, User, Info, Loader2
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const dailyRewards = [
  { day: 1, coins: 20, claimed: true },
  { day: 2, coins: 30, claimed: true },
  { day: 3, coins: 50, claimed: false, current: true },
  { day: 4, coins: 50, claimed: false },
  { day: 5, coins: 75, claimed: false },
  { day: 6, coins: 100, claimed: false },
  { day: 7, coins: 250, claimed: false, special: true },
];

const badges = [
  { name: "First Steps", emoji: "👶", earned: true },
  { name: "Speed Demon", emoji: "⚡", earned: true },
  { name: "Streak Master", emoji: "🔥", earned: true },
  { name: "Bug Hunter", emoji: "🐛", earned: true },
  { name: "Night Owl", emoji: "🦉", earned: false },
  { name: "Perfect Score", emoji: "💎", earned: false },
  { name: "Boss Slayer", emoji: "💀", earned: false },
  { name: "Social Butterfly", emoji: "🦋", earned: false },
];

export default function Profile() {
  const { user, updateProfile, claimDailyReward } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [editData, setEditData] = useState({
    username: user?.username || "",
    bio: user?.bio || "Learning to code at Luki Coding! ☘️",
    avatar: user?.avatar || ""
  });

  const handleSave = () => {
    updateProfile(editData);
    setIsEditing(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check file size (limit to 1MB for localStorage safety)
    if (file.size > 1024 * 1024) {
      alert("Photo is too large! Please choose one under 1MB.");
      return;
    }

    setIsUploading(true);
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      setEditData({ ...editData, avatar: base64 });
      setIsUploading(false);
    };
    reader.readAsDataURL(file);
  };

  const isRewardClaimedToday = () => {
    if (!user?.lastRewardClaimed) return false;
    const lastClaim = new Date(user.lastRewardClaimed);
    const diff = new Date().getTime() - lastClaim.getTime();
    return diff < 24 * 60 * 60 * 1000;
  };

  return (
    <div className="content-wrapper">
      
      {/* Profile Header */}
      <motion.div
        layout
        className="card"
        style={{ marginBottom: "28px", padding: "32px", position: "relative", overflow: "hidden" }}
      >
        <AnimatePresence mode="wait">
          {!isEditing ? (
            <motion.div
              key="view"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "28px" }}
            >
              {/* Avatar View */}
              <div style={{ position: "relative" }}>
                <div style={{
                  width: "120px", height: "120px", borderRadius: "50%",
                  background: user?.avatar ? `url(${user.avatar})` : "linear-gradient(135deg, var(--cyan), var(--purple))",
                  backgroundSize: "cover", backgroundPosition: "center",
                  border: "4px solid var(--green)", display: "flex",
                  alignItems: "center", justifyContent: "center",
                  fontSize: "3rem", fontWeight: 900, boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
                  color: "white"
                }}>
                  {!user?.avatar && (user?.username?.charAt(0).toUpperCase() || "?")}
                </div>
                <motion.div 
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  style={{
                    position: "absolute", bottom: "4px", right: "4px",
                    background: "var(--green)", borderRadius: "12px",
                    padding: "4px 12px", fontSize: "0.8rem", fontWeight: 900,
                    border: "3px solid var(--surface)", color: "white"
                  }}>
                  Lv.{user?.level || 1}
                </motion.div>
              </div>

              {/* Info View */}
              <div style={{ flex: 1, minWidth: "200px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "4px" }}>
                  <h1 style={{ fontSize: "2rem", fontWeight: 900 }}>{user?.username}</h1>
                  <button 
                    onClick={() => {
                      setEditData({
                        username: user?.username || "",
                        bio: user?.bio || "Learning to code at Luki Coding! ☘️",
                        avatar: user?.avatar || ""
                      });
                      setIsEditing(true);
                    }}
                    style={{ padding: "8px", borderRadius: "50%", background: "var(--bg)", border: "2px solid var(--border)", color: "var(--cyan)" }}
                  >
                    <Edit3 size={16} />
                  </button>
                </div>
                <p style={{ color: "var(--text-light)", fontWeight: 700, fontSize: "1rem", marginBottom: "8px", maxWidth: "400px" }}>
                  {user?.bio || "Learning to code at Luki Coding! ☘️"}
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--text-muted)", fontSize: "0.85rem", fontWeight: 700 }}>
                  <Calendar size={14} /> Joined May 2026
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="edit"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              style={{ display: "flex", flexDirection: "column", gap: "24px" }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
                 {/* Avatar Edit */}
                 <div style={{ position: "relative" }}>
                   <div 
                     onClick={() => fileInputRef.current?.click()}
                     style={{ 
                        width: "100px", height: "100px", borderRadius: "50%", 
                        background: editData.avatar ? `url(${editData.avatar})` : "var(--bg)", 
                        backgroundSize: "cover", backgroundPosition: "center",
                        border: "3px dashed var(--border)", display: "flex", 
                        alignItems: "center", justifyContent: "center", color: "var(--text-muted)",
                        cursor: "pointer", transition: "all 0.2s", overflow: "hidden"
                      }}
                   >
                     {!editData.avatar && (isUploading ? <Loader2 size={24} className="animate-spin" /> : <Camera size={24} />)}
                     <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", opacity: 0, transition: "opacity 0.2s" }} onMouseEnter={(e) => e.currentTarget.style.opacity = "1"} onMouseLeave={(e) => e.currentTarget.style.opacity = "0"}>
                        <Camera size={24} color="white" />
                     </div>
                   </div>
                   <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleFileChange} 
                    accept="image/*" 
                    style={{ display: "none" }} 
                   />
                 </div>
                 <div>
                    <h2 style={{ fontSize: "1.5rem", fontWeight: 900 }}>Edit Profile</h2>
                    <p style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--text-muted)" }}>Change how others see you</p>
                 </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div>
                  <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.8rem", fontWeight: 800, color: "var(--text-muted)", marginBottom: "8px", textTransform: "uppercase" }}>
                    <User size={14} /> Username
                  </label>
                  <input 
                    type="text" 
                    value={editData.username}
                    onChange={(e) => setEditData({...editData, username: e.target.value})}
                    style={{ width: "100%", padding: "12px 16px", borderRadius: "12px", background: "var(--bg)", border: "2px solid var(--cyan)", color: "white", fontSize: "1rem", fontWeight: 700, outline: "none" }}
                  />
                </div>
                <div>
                  <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.8rem", fontWeight: 800, color: "var(--text-muted)", marginBottom: "8px", textTransform: "uppercase" }}>
                    <Info size={14} /> Bio
                  </label>
                  <textarea 
                    value={editData.bio}
                    onChange={(e) => setEditData({...editData, bio: e.target.value})}
                    style={{ width: "100%", height: "80px", padding: "12px 16px", borderRadius: "12px", background: "var(--bg)", border: "2px solid var(--border)", color: "white", fontSize: "1rem", fontWeight: 700, outline: "none", resize: "none" }}
                    placeholder="Tell us about yourself..."
                  />
                </div>
              </div>

              <div style={{ display: "flex", gap: "12px" }}>
                <button onClick={handleSave} className="btn-duo btn-green" style={{ flex: 1, padding: "12px" }}>
                  <Save size={18} /> Save Changes
                </button>
                <button onClick={() => setIsEditing(false)} className="btn-duo btn-outline" style={{ padding: "12px 24px" }}>
                  <X size={18} /> Cancel
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Rest of the page (Stats, Rewards, Badges) */}
      <div className="responsive-grid" style={{ marginBottom: "28px" }}>
        {[
          { icon: Flame, label: "Day Streak", value: user?.streak || 1, color: "var(--orange)" },
          { icon: Zap, label: "Total XP", value: user?.xp || 0, color: "var(--cyan)" },
          { icon: BookOpen, label: "Lessons", value: user?.completedLessons.length || 0, color: "var(--green)" },
          { icon: Trophy, label: "Global Rank", value: "#242", color: "var(--gold)" },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="card"
            style={{ textAlign: "center", padding: "20px 16px" }}
          >
            <stat.icon size={24} style={{ color: stat.color, marginBottom: "8px" }} fill="currentColor" />
            <div style={{ fontSize: "1.5rem", fontWeight: 900, color: "var(--text-white)" }}>{stat.value}</div>
            <div style={{ fontSize: "0.7rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em" }}>{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="card" style={{ marginBottom: "28px", padding: "28px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
          <h2 style={{ fontSize: "1.2rem", fontWeight: 900, display: "flex", alignItems: "center", gap: "10px" }}>
            <Gift size={22} style={{ color: "var(--gold)" }} /> Daily Rewards
          </h2>
          <span style={{ fontSize: "0.8rem", fontWeight: 800, color: "var(--orange)" }}>New reward every 24h</span>
        </div>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "center" }}>
          {dailyRewards.map((r, i) => (
            <div key={i} style={{ width: "80px", height: "100px", borderRadius: "16px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "6px", background: r.claimed ? "rgba(88, 204, 2, 0.1)" : r.current ? "rgba(28, 176, 246, 0.1)" : "var(--bg)", border: r.current ? "3px solid var(--cyan)" : r.claimed ? "2px solid rgba(88, 204, 2, 0.2)" : "2px solid var(--border)", position: "relative", overflow: "hidden" }}>
              <span style={{ fontSize: "0.6rem", fontWeight: 800, textTransform: "uppercase", color: "var(--text-muted)", letterSpacing: "0.08em" }}>Day {r.day}</span>
              {r.claimed ? <div style={{ width: "28px", height: "28px", borderRadius: "50%", background: "var(--green)", display: "flex", alignItems: "center", justifyContent: "center" }}><Check size={16} strokeWidth={4} color="white" /></div> : r.special ? <span style={{ fontSize: "1.5rem" }}>🎁</span> : <span style={{ fontSize: "1.2rem" }}>🪙</span>}
            </div>
          ))}
        </div>
        <button onClick={claimDailyReward} disabled={isRewardClaimedToday()} className={`btn-duo ${isRewardClaimedToday() ? "btn-outline" : "btn-cyan"}`} style={{ width: "100%", marginTop: "16px", fontSize: "0.9rem", opacity: isRewardClaimedToday() ? 0.6 : 1 }}>
          <Gift size={18} /> {isRewardClaimedToday() ? "Already Claimed" : "Claim Daily Reward (+50 Coins)"}
        </button>
      </div>

      <div className="card" style={{ padding: "28px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
          <h2 style={{ fontSize: "1.2rem", fontWeight: 900, display: "flex", alignItems: "center", gap: "10px" }}>
            <Award size={22} style={{ color: "var(--purple)" }} /> Badges
          </h2>
          <span style={{ fontSize: "0.8rem", fontWeight: 800, color: "var(--text-muted)" }}>{badges.filter(b => b.earned).length} / 8 Earned</span>
        </div>
        <div className="responsive-grid">
          {badges.map((b, i) => (
            <div key={i} style={{ padding: "16px", borderRadius: "16px", background: "var(--bg)", border: b.earned ? "2px solid var(--gold)" : "2px solid var(--border)", textAlign: "center", opacity: b.earned ? 1 : 0.35, boxShadow: b.earned ? "0 0 15px var(--gold-glow)" : "none" }}>
              <div style={{ fontSize: "2rem", marginBottom: "6px" }}>{b.emoji}</div>
              <div style={{ fontSize: "0.75rem", fontWeight: 800, color: b.earned ? "var(--text-white)" : "var(--text-muted)" }}>{b.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
