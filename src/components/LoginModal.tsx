import React, { useState } from "react";
import { X, Lock, Mail, ShieldAlert, KeyRound, UserCheck, UserPlus, Phone, User as UserIcon } from "lucide-react";
import { User } from "../types";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: User) => void;
}

interface RegisteredUser {
  username: string;
  fullName: string;
  whatsapp: string;
  password: string;
  role: 'user';
}

export default function LoginModal({ isOpen, onClose, onLoginSuccess }: LoginModalProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  
  // Login fields
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  
  // Sign Up fields
  const [signUpFullName, setSignUpFullName] = useState("");
  const [signUpUsername, setSignUpUsername] = useState("");
  const [signUpWhatsapp, setSignUpWhatsapp] = useState("");
  const [signUpPassword, setSignUpPassword] = useState("");
  const [signUpConfirmPassword, setSignUpConfirmPassword] = useState("");

  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  // Retrieve registered users from localStorage
  const getRegisteredUsers = (): RegisteredUser[] => {
    try {
      const usersStr = localStorage.getItem("glass_registered_users");
      if (usersStr) {
        return JSON.parse(usersStr);
      }
    } catch (e) {
      console.error("Gagal membaca daftar user terdaftar:", e);
    }
    return [];
  };

  // Save registered users to localStorage
  const saveRegisteredUsers = (users: RegisteredUser[]) => {
    try {
      localStorage.setItem("glass_registered_users", JSON.stringify(users));
    } catch (e) {
      console.error("Gagal menyimpan daftar user terdaftar:", e);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    setIsLoading(true);

    // Simulate a brief elegant loading effect for verification feedback
    await new Promise((resolve) => setTimeout(resolve, 800));

    if (isSignUp) {
      // SIGN UP WORKFLOW - only requires Username, Whatsapp number and Password
      if (!signUpUsername.trim() || !signUpWhatsapp.trim() || !signUpPassword.trim()) {
        setErrorMsg("Isi semua kolom dulu ya, jangan sampai ada yang kosong!");
        setIsLoading(false);
        return;
      }

      const users = getRegisteredUsers();
      const existingUser = users.find(
        (u) => u.username.toLowerCase() === signUpUsername.toLowerCase().trim()
      );

      if (existingUser || signUpUsername.toLowerCase().trim() === "admin") {
        setErrorMsg("Username sudah terdaftar! Pake yang lain atau langsung masuk aja.");
        setIsLoading(false);
        return;
      }

      // Automatically derive nice full name from username
      const emailPart = signUpUsername.trim().split("@")[0];
      const derivedFullName = emailPart.charAt(0).toUpperCase() + emailPart.slice(1);

      // Register new user
      const newUser: RegisteredUser = {
        username: signUpUsername.trim(),
        fullName: derivedFullName,
        whatsapp: signUpWhatsapp.trim(),
        password: signUpPassword,
        role: 'user',
      };

      const updatedUsers = [...users, newUser];
      saveRegisteredUsers(updatedUsers);

      // Save session info
      const loggedUser: User = {
        username: newUser.username,
        role: "user",
        token: `sandbox_jwt_token_${newUser.username}`,
        fullName: newUser.fullName,
        whatsapp: newUser.whatsapp
      };

      localStorage.setItem("user_token", loggedUser.token || "");
      localStorage.setItem("user_info", JSON.stringify(loggedUser));
      
      // Auto pre-fill checkout contact info
      localStorage.setItem("user_full_name", newUser.fullName);
      localStorage.setItem("user_contact", newUser.whatsapp);

      setSuccessMsg("Pendaftaran berhasil! Akun loe udah aktif.");
      
      // Brief delay to let the user see success message before logging in
      await new Promise((resolve) => setTimeout(resolve, 600));
      
      onLoginSuccess(loggedUser);
      onClose();
    } else {
      // LOGIN WORKFLOW
      const cleanUsername = username.trim();

      // Check Admin
      if (cleanUsername === "admin@glasseats.com" || cleanUsername === "admin") {
        if (password === "password123") {
          const adminUser: User = { 
            username: "Admin", 
            role: "admin", 
            token: "sandbox_jwt_token_admin" 
          };
          localStorage.setItem("user_token", adminUser.token);
          localStorage.setItem("user_info", JSON.stringify(adminUser));
          onLoginSuccess(adminUser);
          onClose();
        } else {
          setErrorMsg("Sandi admin salah!");
        }
      } else {
        // Check Registered Users in Local Database
        const users = getRegisteredUsers();
        const matchedUser = users.find(
          (u) => u.username.toLowerCase() === cleanUsername.toLowerCase()
        );

        if (matchedUser) {
          if (matchedUser.password === password) {
            const loggedUser: User = {
              username: matchedUser.username,
              role: "user",
              token: `sandbox_jwt_token_${matchedUser.username}`,
              fullName: matchedUser.fullName,
              whatsapp: matchedUser.whatsapp
            };
            localStorage.setItem("user_token", loggedUser.token || "");
            localStorage.setItem("user_info", JSON.stringify(loggedUser));
            
            // Auto pre-fill checkout contact info
            localStorage.setItem("user_full_name", matchedUser.fullName);
            localStorage.setItem("user_contact", matchedUser.whatsapp);

            onLoginSuccess(loggedUser);
            onClose();
          } else {
            setErrorMsg("Sandi loe salah nih, coba diingat-ingat lagi!");
          }
        } else {
          // Fallback frictionless automatic guest registration for unregistered logins to prevent barrier
          const guestUser: User = { 
            username: username || "Guest", 
            role: "user", 
            token: "sandbox_jwt_token_guest" 
          };
          localStorage.setItem("user_token", guestUser.token);
          localStorage.setItem("user_info", JSON.stringify(guestUser));
          onLoginSuccess(guestUser);
          onClose();
        }
      }
    }

    setIsLoading(false);
  };

  const prefillAdmin = () => {
    setIsSignUp(false);
    setUsername("admin@glasseats.com");
    setPassword("password123");
    setIsLoading(false);
    setErrorMsg("");
    setSuccessMsg("");
  };

  const prefillGuest = () => {
    setIsSignUp(false);
    setUsername("guest@example.com");
    setPassword("guestpass");
    setIsLoading(false);
    setErrorMsg("");
    setSuccessMsg("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      
      {/* Box Glass */}
      <div className="relative w-full max-w-md glass-panel-heavy rounded-3xl p-8 flex flex-col gap-5 shadow-[0_25px_60px_rgba(0,0,0,0.8)] border border-white/10 max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Head */}
        <div className="text-center flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center text-white mb-2 shadow-inner">
            {isSignUp ? (
              <UserPlus className="w-5.5 h-5.5 animate-pulse" />
            ) : (
              <Lock className="w-5.5 h-5.5 animate-pulse" />
            )}
          </div>
          <h3 className="font-display font-semibold text-xl text-white">
            {isSignUp ? "Daftar Akun Baru" : "Pintu Masuk Gaul"}
          </h3>
          <p className="text-xs text-neutral-400">
            {isSignUp 
              ? "Daftar akun biar gampang ngelacak orderan loe otomatis pake nomor WhatsApp."
              : "Masuk buat ngatur menu admin atau kepoin semua riwayat pesanan loe."}
          </p>
        </div>

        {/* Toggle Login vs Sign Up */}
        <div className="flex bg-black/40 p-1 rounded-xl border border-white/5">
          <button
            type="button"
            onClick={() => { setIsSignUp(false); setErrorMsg(""); setSuccessMsg(""); }}
            className={`flex-1 py-1.5 text-center text-xs font-extrabold rounded-lg transition-all cursor-pointer ${!isSignUp ? "bg-emerald-500 text-black shadow-md" : "text-neutral-400 hover:text-white"}`}
          >
            Masuk
          </button>
          <button
            type="button"
            onClick={() => { setIsSignUp(true); setErrorMsg(""); setSuccessMsg(""); }}
            className={`flex-1 py-1.5 text-center text-xs font-extrabold rounded-lg transition-all cursor-pointer ${isSignUp ? "bg-emerald-500 text-black shadow-md" : "text-neutral-400 hover:text-white"}`}
          >
            Daftar Akun
          </button>
        </div>

        {/* Error notification */}
        {errorMsg && (
          <div className="flex items-start gap-2 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-semibold">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Success notification */}
        {successMsg && (
          <div className="flex items-start gap-2 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
            <UserCheck className="w-4 h-4 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          
          {isSignUp ? (
            <>
              {/* Sign Up: Username */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-emerald-800/80 uppercase tracking-widest">
                  Username Pilihan Loe
                </label>
                <div className="relative">
                  <input
                    id="signup-username-input"
                    type="text"
                    required
                    placeholder="cth: saca atau saca123"
                    value={signUpUsername}
                    onChange={(e) => setSignUpUsername(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 text-xs text-emerald-950 font-semibold rounded-xl glass-input focus:border-emerald-500/40"
                  />
                  <UserIcon className="absolute left-3.5 top-3 w-4 h-4 text-emerald-800/60" />
                </div>
              </div>

              {/* Sign Up: Nomor HP */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-emerald-800/80 uppercase tracking-widest">
                  Nomor HP / WhatsApp (Penting buat Lacak & Order)
                </label>
                <div className="relative">
                  <input
                    id="signup-whatsapp-input"
                    type="tel"
                    required
                    placeholder="cth: 08123456789"
                    value={signUpWhatsapp}
                    onChange={(e) => setSignUpWhatsapp(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 text-xs text-emerald-950 font-semibold rounded-xl glass-input focus:border-emerald-500/40"
                  />
                  <Phone className="absolute left-3.5 top-3 w-4 h-4 text-emerald-800/60" />
                </div>
              </div>

              {/* Sign Up: Sandi */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-emerald-800/80 uppercase tracking-widest">
                  Sandi Rahasia
                </label>
                <div className="relative">
                  <input
                    id="signup-password-input"
                    type="password"
                    required
                    placeholder="Minimal 4 karakter"
                    value={signUpPassword}
                    onChange={(e) => setSignUpPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 text-xs text-emerald-950 font-semibold rounded-xl glass-input focus:border-emerald-500/40"
                  />
                  <Lock className="absolute left-3.5 top-3 w-4 h-4 text-emerald-800/60" />
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Username Input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-emerald-800/80 uppercase tracking-widest">
                  Username Loe
                </label>
                <div className="relative">
                  <input
                    id="login-username-input"
                    type="text"
                    required
                    placeholder="cth: saca atau saca123"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 text-xs text-emerald-950 font-semibold rounded-xl glass-input focus:border-emerald-500/40"
                  />
                  <UserIcon className="absolute left-3.5 top-3 w-4 h-4 text-emerald-800/60" />
                </div>
              </div>

              {/* Password Input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-emerald-800/80 uppercase tracking-widest">
                  Sandi Rahasia
                </label>
                <div className="relative">
                  <input
                    id="login-password-input"
                    type="password"
                    required
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 text-xs text-emerald-950 font-semibold rounded-xl glass-input focus:border-emerald-500/40"
                  />
                  <Lock className="absolute left-3.5 top-3 w-4 h-4 text-emerald-800/60" />
                </div>
              </div>
            </>
          )}

          <button
            id="login-submit-button"
            type="submit"
            disabled={isLoading}
            className="orange-glow-btn w-full mt-2 py-3 rounded-xl text-white text-xs font-bold uppercase tracking-wider select-none cursor-pointer"
          >
            {isLoading 
              ? (isSignUp ? "Lagi Didaftarin..." : "Lagi Di-cek...") 
              : (isSignUp ? "Gaskeun Daftar" : "Gaskeun Masuk")}
          </button>
        </form>

        {/* Separator / Sandbox helper */}
        <div className="border-t border-emerald-500/10 pt-5 flex flex-col gap-3">
          <p className="text-[10px] font-semibold text-emerald-800/60 uppercase tracking-wider text-center">
            Tombol Pintas (Buat Nyoba)
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              id="login-prefill-admin"
              type="button"
              onClick={prefillAdmin}
              className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-[10px] font-bold text-emerald-800 hover:bg-emerald-500/10 border border-emerald-500/20 transition-all text-center cursor-pointer"
            >
              <KeyRound className="w-3.5 h-3.5 text-emerald-600" />
              <span>Akun Admin</span>
            </button>
            <button
              id="login-prefill-guest"
              type="button"
              onClick={prefillGuest}
              className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-[10px] font-bold text-emerald-800 hover:bg-emerald-500/10 border border-emerald-500/20 transition-all text-center cursor-pointer"
            >
              <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Akun Tamu</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

