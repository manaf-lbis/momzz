import React, { useRef, useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../../shared/hooks/useAuth';
import { Navbar } from '../../../shared/components/navbar/Navbar';
import {
  Car,
  Package,
  ShoppingCart,
  Users,
  KeyRound,
  LogOut,
  ChevronRight,
  Camera,
  X,
  Lock,
  Loader2,
  Phone,
  Calendar,
  FileText,
  Database,
  Bot,
  Copy,
  Check,
  Eye,
  EyeOff,
  ShieldCheck,
  RefreshCw,
  AlertCircle,
  Wallet,
  Snowflake,
  TreePine,
  Sparkles,
} from 'lucide-react';
import { useAppDispatch } from '../../../shared/hooks/useAppDispatch';
import { logout, updateUser } from '../../auth/store/authSlice';
import {
  useLogoutApiMutation,
  useGetMeQuery,
  useChangePasswordMutation,
  useUpdateProfileImageMutation,
  useGetMcpTokenStatusQuery,
  useGenerateMcpTokenMutation,
  useRevokeMcpTokenMutation,
} from '../../auth/api/authApi';
import { ImageCropperModal } from '../../../shared/components/common/ImageCropperModal';
import { motion, AnimatePresence } from 'framer-motion';
import { Meteors } from '../../../shared/components/magicui/Meteors';
import { AnimatedThemeToggle } from '../../../shared/components/magicui/AnimatedThemeToggle';
import { PageHeader } from '../../../shared/components/common/PageHeader';
import { useTheme, SnowIntensity } from '../../auth/context/ThemeContext';
import {
  ChristmasLightsBar,
  ChristmasCountdownBadge,
} from '../../../shared/components/christmas/SantaClausIllustration';

export const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();
  const {
    christmasMode,
    toggleChristmasMode,
    snowEnabled,
    toggleSnow,
    snowIntensity,
    setSnowIntensity,
  } = useTheme();
  const dispatch = useAppDispatch();
  const [logoutApi, { isLoading: isLoggingOut }] = useLogoutApiMutation();
  const { data: meData } = useGetMeQuery();
  const [changePasswordMutation, { isLoading: isChangingPassword }] = useChangePasswordMutation();
  const [updateProfileImage] = useUpdateProfileImageMutation();
  const profileImageInputRef = useRef<HTMLInputElement>(null);

  const currentUser = meData?.data || user;

  // State
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [cropSource, setCropSource] = useState<string | null>(null);

  // MCP Token Integration State & Hooks
  const { data: mcpData, isLoading: isLoadingMcp, refetch: refetchMcp } = useGetMcpTokenStatusQuery();
  const [generateMcpToken, { isLoading: isGeneratingMcp }] = useGenerateMcpTokenMutation();
  const [revokeMcpToken, { isLoading: isRevokingMcp }] = useRevokeMcpTokenMutation();
  const [newlyGeneratedSecret, setNewlyGeneratedSecret] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [showSecret, setShowSecret] = useState(false);
  const [isConfirmRevokeOpen, setIsConfirmRevokeOpen] = useState(false);
  const [mcpMsg, setMcpMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const mcpServerUrl = `${window.location.protocol}//${window.location.hostname}:4000/mcp`;

  const copyToClipboard = (text: string, fieldName: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleGenerateToken = async () => {
    setMcpMsg(null);
    try {
      const res = await generateMcpToken().unwrap();
      setNewlyGeneratedSecret(res.data.clientSecret);
      setShowSecret(true);
      setMcpMsg({ type: 'success', text: 'New MCP token generated! Copy your Client Secret now.' });
      refetchMcp();
    } catch (err: any) {
      setMcpMsg({ type: 'error', text: err?.data?.message || 'Failed to generate MCP token.' });
    }
  };

  const handleRevokeToken = async () => {
    setMcpMsg(null);
    try {
      await revokeMcpToken().unwrap();
      setNewlyGeneratedSecret(null);
      setIsConfirmRevokeOpen(false);
      setMcpMsg({ type: 'success', text: 'MCP access token revoked successfully.' });
      refetchMcp();
    } catch (err: any) {
      setMcpMsg({ type: 'error', text: err?.data?.message || 'Failed to revoke token.' });
    }
  };


  const handleLogout = async () => {
    try {
      await logoutApi().unwrap();
    } catch (e) {
    } finally {
      dispatch(logout());
      navigate('/login');
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const res = await changePasswordMutation({ currentPassword, newPassword }).unwrap();
      setSuccessMsg(res.message || 'Password changed successfully!');
      setCurrentPassword('');
      setNewPassword('');
      setTimeout(() => {
        setSuccessMsg('');
        setIsPasswordModalOpen(false);
      }, 1500);
    } catch (err: any) {
      setErrorMsg(err?.data?.message || 'Failed to change password.');
    }
  };

  const handleImageSelection = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setCropSource(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSquareCropComplete = async (croppedBase64: string) => {
    try {
      const response = await updateProfileImage({ image: croppedBase64 }).unwrap();
      dispatch(updateUser(response.data));
    } catch (err: any) {
      alert(err?.data?.message || 'Could not upload profile photo.');
    }
  };

  const initialLetter = currentUser?.name ? currentUser.name.trim().charAt(0).toUpperCase() : 'U';

  const memberSince = currentUser?.createdAt
    ? new Intl.DateTimeFormat('en-IN', { month: 'short', year: 'numeric' }).format(
        new Date(currentUser.createdAt)
      )
    : 'Recent';

  return (
    <div className="min-h-screen glass-canvas text-slate-900 dark:text-white flex flex-col selection:bg-amber-400/20 transition-colors duration-200">
      {/* Ambient background aura */}
      <div className="glass-ambient-glow" aria-hidden="true" />

      <Navbar glass />

      <main className="app-container relative z-10 flex-1 py-4 pb-36 sm:pb-40 md:pb-16 space-y-4">
        {/* Header with seamless Back Button */}
        <PageHeader
          backTo="/dashboard"
          title="Profile & Preferences"
          description={
            christmasMode
              ? 'Holiday Edition • Account settings, snow animation & theme appearance'
              : 'Account settings, theme appearance, and garage access'
          }
        />

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* ── LEFT COLUMN: Identity & Quick Toggles ── */}
          <div className="lg:col-span-5 space-y-4">
            {/* Identity Card */}
            <section
              className={`relative overflow-hidden rounded-3xl glass-modern-card p-5 shadow-xl space-y-4 transition-colors ${
                christmasMode ? 'border border-red-500/20 dark:border-emerald-400/20' : ''
              }`}
            >
              {christmasMode && (
                <ChristmasLightsBar className="-mx-5 -mt-5 mb-2 border-b border-slate-200/40 dark:border-white/5 pb-2" />
              )}
              <div className="flex flex-col items-center text-center space-y-3">
                {/* Avatar with Camera Trigger */}
                <div className="relative group">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden bg-gradient-to-br from-amber-400/20 to-slate-200 dark:from-slate-700 dark:to-slate-800 border-2 border-amber-400/40 flex items-center justify-center font-black text-2xl text-slate-800 dark:text-white shadow-xl">
                    {currentUser?.profileImageUrl ? (
                      <img
                        src={currentUser.profileImageUrl}
                        alt={currentUser.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <span>{initialLetter}</span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => profileImageInputRef.current?.click()}
                    className="absolute bottom-0 right-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full glass-gold-btn text-slate-950 flex items-center justify-center shadow-lg active:scale-90 transition cursor-pointer"
                    title="Update photo"
                  >
                    <Camera className="w-3.5 h-3.5 stroke-[2.5]" />
                  </button>
                </div>

                {/* Name, Role & Mobile */}
                <div>
                  <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                    {currentUser?.name || 'Technician'}
                  </h2>
                  <div className="flex items-center justify-center gap-2 mt-1">
                    <span className="px-2 py-0.5 rounded-md bg-amber-400/15 text-amber-700 dark:text-amber-300 font-mono font-black text-[10px] uppercase tracking-wider border border-amber-400/30">
                      {currentUser?.role || 'WORKER'}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                      {currentUser?.mobile || 'No Mobile'}
                    </span>
                  </div>
                  <p className="text-[10px] font-mono text-slate-400 dark:text-slate-500 mt-2 flex items-center justify-center gap-1">
                    <Calendar className="w-3 h-3 text-slate-400 dark:text-slate-500" />
                    <span>Member since {memberSince}</span>
                  </p>

                  {currentUser?.role === 'WORKER' && (
                    <div className="mt-2.5 pt-2 border-t border-slate-100 dark:border-white/5 flex items-center justify-center gap-2">
                      <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">Daily Wage:</span>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/25">
                        ₹{currentUser?.dailyWage || 0}/day
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="pt-3 border-t border-slate-200/80 dark:border-white/[0.06] grid grid-cols-2 gap-2">
                {currentUser?.role === 'WORKER' && (
                  <div className="col-span-2">
                    <button
                      onClick={() => navigate('/payroll')}
                      className="w-full py-2 px-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer shadow-xs"
                    >
                      <Wallet className="w-3.5 h-3.5" />
                      <span>My Wage Ledger & Earnings</span>
                    </button>
                  </div>
                )}
                <button
                  onClick={() => setIsPasswordModalOpen(true)}
                  className="py-2 px-3 rounded-xl glass-ghost-btn text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer shadow-2xs"
                >
                  <KeyRound className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
                  <span>Security</span>
                </button>
                <button
                  onClick={() => setIsLogoutModalOpen(true)}
                  className="py-2 px-3 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 text-rose-600 dark:text-rose-300 font-bold text-xs flex items-center justify-center gap-1.5 transition active:scale-95 border border-rose-500/30 cursor-pointer shadow-2xs"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Logout</span>
                </button>
              </div>

              <input
                ref={profileImageInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageSelection}
              />
            </section>

            {/* Appearance & App Preferences */}
            <section
              className={`rounded-3xl glass-modern-card shadow-xl overflow-hidden divide-y divide-slate-200/60 dark:divide-white/[0.06] transition-colors ${
                christmasMode ? 'border border-red-500/20 dark:border-emerald-400/20' : ''
              }`}
            >
              {christmasMode && (
                <div className="px-4 py-2.5 bg-slate-100/80 dark:bg-white/[0.04] flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>Holiday Settings</span>
                  </span>
                  <ChristmasCountdownBadge />
                </div>
              )}

              {/* MagicUI Style Theme Switcher */}
              <AnimatedThemeToggle variant="large-card" />

              {/* Snowfall Animation Controller (On / Off) */}
              <button
                type="button"
                role="switch"
                aria-checked={snowEnabled}
                onClick={toggleSnow}
                className="w-full flex items-center justify-between gap-3 cursor-pointer px-4 py-3.5 transition-colors hover:bg-slate-100/80 dark:hover:bg-white/5 focus:outline-none text-left"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      snowEnabled
                        ? 'bg-sky-500/15 text-sky-600 dark:text-sky-300'
                        : 'bg-slate-200/70 dark:bg-white/5 text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    <Snowflake className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">
                      Snow Animation
                    </p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">
                      {snowEnabled ? 'Falling snow is ON' : 'Falling snow is OFF'}
                    </p>
                  </div>
                </div>

                <div
                  className={`relative flex h-6 w-12 shrink-0 items-center rounded-full p-0.5 transition-colors ${
                    snowEnabled
                      ? 'bg-emerald-600 dark:bg-emerald-500'
                      : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                >
                  <motion.div
                    className="h-5 w-5 rounded-full bg-white shadow-md flex items-center justify-center"
                    animate={{ x: snowEnabled ? 24 : 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  >
                    <Snowflake
                      className={`w-3 h-3 ${
                        snowEnabled ? 'text-sky-500' : 'text-slate-400'
                      }`}
                    />
                  </motion.div>
                </div>
              </button>

              {/* Snow Intensity Selector (shown when Snow Animation is ON) */}
              {snowEnabled && (
                <div className="px-4 py-3 flex items-center justify-between gap-3 bg-slate-50/60 dark:bg-white/[0.02]">
                  <span className="text-[11px] font-mono font-bold text-slate-600 dark:text-slate-300">
                    Snowfall Intensity
                  </span>
                  <div className="inline-flex rounded-xl p-0.5 bg-slate-200/80 dark:bg-white/10 border border-slate-300/60 dark:border-white/10">
                    {(['gentle', 'normal', 'blizzard'] as SnowIntensity[]).map((level) => {
                      const active = snowIntensity === level;
                      return (
                        <button
                          key={level}
                          type="button"
                          onClick={() => setSnowIntensity(level)}
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                            active
                              ? 'bg-sky-600 text-white shadow-xs'
                              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          {level}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Christmas Theme Controller (On / Off) */}
              <button
                type="button"
                role="switch"
                aria-checked={christmasMode}
                onClick={toggleChristmasMode}
                className="w-full flex items-center justify-between gap-3 cursor-pointer px-4 py-3.5 transition-colors hover:bg-slate-100/80 dark:hover:bg-white/5 focus:outline-none text-left"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      christmasMode
                        ? 'bg-red-500/15 text-red-600 dark:text-red-400'
                        : 'bg-slate-200/70 dark:bg-white/5 text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    <TreePine className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">
                      Christmas Theme
                    </p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">
                      {christmasMode ? 'Festive holiday theme active' : 'Standard theme active'}
                    </p>
                  </div>
                </div>

                <div
                  className={`relative flex h-6 w-12 shrink-0 items-center rounded-full p-0.5 transition-colors ${
                    christmasMode
                      ? 'bg-red-600 dark:bg-red-500'
                      : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                >
                  <motion.div
                    className="h-5 w-5 rounded-full bg-white shadow-md flex items-center justify-center"
                    animate={{ x: christmasMode ? 24 : 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  >
                    <TreePine
                      className={`w-3 h-3 ${
                        christmasMode ? 'text-emerald-600' : 'text-slate-400'
                      }`}
                    />
                  </motion.div>
                </div>
              </button>

              {/* Terms & Conditions */}
              <Link
                to="/terms"
                className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-100/80 dark:hover:bg-white/5 transition active:scale-[0.99] group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-amber-400/15 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                      Terms & Conditions
                    </p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">
                      Workshop policies & terms of service
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 dark:text-slate-500 group-hover:text-amber-500 transition-colors shrink-0" />
              </Link>
            </section>
          </div>

          {/* ── RIGHT COLUMN: Modules & Hotline ── */}
          <div className="lg:col-span-7 space-y-4">
            <section className="rounded-3xl glass-modern-card shadow-xl p-4 sm:p-5 space-y-3.5 transition-colors">
              <div className="pb-2 border-b border-slate-200/80 dark:border-white/[0.06]">
                <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-tight">
                  Workshop Operations & Modules
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                  Quick navigation across garage tools
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {/* 1. Vehicle Archives */}
                <button
                  onClick={() => navigate('/jobs?view=all', { state: { view: 'all' } })}
                  className="p-3.5 rounded-2xl bg-slate-50 hover:bg-slate-100 dark:bg-white/[0.02] dark:hover:bg-white/5 border border-slate-200/80 dark:border-white/[0.06] hover:border-amber-400/40 transition text-left flex items-start gap-3 group cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-xl bg-sky-500/15 text-sky-500 dark:text-sky-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Car className="w-4.5 h-4.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-amber-500 dark:group-hover:text-amber-300 transition-colors">
                      Vehicle Archives
                    </h4>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                      Lifetime service records
                    </p>
                  </div>
                </button>

                {/* 2. Work Logs */}
                <button
                  onClick={() => navigate('/work-logs')}
                  className="p-3.5 rounded-2xl bg-slate-50 hover:bg-slate-100 dark:bg-white/[0.02] dark:hover:bg-white/5 border border-slate-200/80 dark:border-white/[0.06] hover:border-amber-400/40 transition text-left flex items-start gap-3 group cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-xl bg-amber-400/15 text-amber-500 dark:text-amber-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <FileText className="w-4.5 h-4.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-amber-500 dark:group-hover:text-amber-300 transition-colors">
                      Work Activity Logs
                    </h4>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                      Technician task history
                    </p>
                  </div>
                </button>

                {/* Admin Modules */}
                {isAdmin && (
                  <>
                    <button
                      onClick={() => navigate('/inventory')}
                      className="p-3.5 rounded-2xl bg-slate-50 hover:bg-slate-100 dark:bg-white/[0.02] dark:hover:bg-white/5 border border-slate-200/80 dark:border-white/[0.06] hover:border-emerald-400/40 transition text-left flex items-start gap-3 group cursor-pointer"
                    >
                      <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-500 dark:text-emerald-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                        <Package className="w-4.5 h-4.5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-emerald-500 dark:group-hover:text-emerald-300 transition-colors">
                          Inventory Stock
                        </h4>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                          Spare parts & catalog stock
                        </p>
                      </div>
                    </button>

                    <button
                      onClick={() => navigate('/sales')}
                      className="p-3.5 rounded-2xl bg-slate-50 hover:bg-slate-100 dark:bg-white/[0.02] dark:hover:bg-white/5 border border-slate-200/80 dark:border-white/[0.06] hover:border-rose-400/40 transition text-left flex items-start gap-3 group cursor-pointer"
                    >
                      <div className="w-9 h-9 rounded-xl bg-rose-500/15 text-rose-500 dark:text-rose-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                        <ShoppingCart className="w-4.5 h-4.5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-rose-500 dark:group-hover:text-rose-300 transition-colors">
                          POS Billing
                        </h4>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                          Invoices & payment receipts
                        </p>
                      </div>
                    </button>

                    <button
                      onClick={() => navigate('/admin/users')}
                      className="p-3.5 rounded-2xl bg-slate-50 hover:bg-slate-100 dark:bg-white/[0.02] dark:hover:bg-white/5 border border-slate-200/80 dark:border-white/[0.06] hover:border-purple-400/40 transition text-left flex items-start gap-3 group cursor-pointer"
                    >
                      <div className="w-9 h-9 rounded-xl bg-purple-500/15 text-purple-500 dark:text-purple-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                        <Users className="w-4.5 h-4.5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-purple-500 dark:group-hover:text-purple-300 transition-colors">
                          Staff Matrix
                        </h4>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                          Worker logins & control center
                        </p>
                      </div>
                    </button>
                  </>
                )}
              </div>
            </section>

            {/* ── AI & MCP INTEGRATION SECTION (NAVIGATES TO DEDICATED /tokens PAGE) ── */}
            <section className="rounded-3xl glass-modern-card shadow-xl p-4 sm:p-5 space-y-3 transition-colors border border-amber-400/25 relative overflow-hidden group">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-amber-400/15 text-amber-500 dark:text-amber-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-xs">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-tight flex items-center gap-2">
                      <span>AI & MCP Access Tokens</span>
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                      Connect Claude Desktop, Cursor, and LLM coding assistants
                    </p>
                  </div>
                </div>

                {/* Status Badge */}
                {mcpData?.data?.hasToken && !mcpData?.data?.isRevoked ? (
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-mono text-[10px] font-bold border border-emerald-500/30 flex items-center gap-1.5 shadow-2xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Active
                  </span>
                ) : mcpData?.data?.isRevoked ? (
                  <span className="px-2.5 py-1 rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-400 font-mono text-[10px] font-bold border border-rose-500/30">
                    Revoked
                  </span>
                ) : (
                  <span className="px-2.5 py-1 rounded-full bg-amber-400/15 text-amber-600 dark:text-amber-400 font-mono text-[10px] font-bold border border-amber-400/30">
                    Not Setup
                  </span>
                )}
              </div>

              <div className="pt-2 flex items-center justify-between gap-3 border-t border-slate-200/80 dark:border-white/[0.06]">
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  Client ID: <span className="font-bold text-slate-900 dark:text-white">{currentUser?.mobile}</span>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/tokens')}
                  className="py-2 px-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-sm active:scale-95 transition cursor-pointer"
                >
                  <span>Manage Tokens</span>
                  <ChevronRight className="w-3.5 h-3.5 stroke-[2.5]" />
                </button>
              </div>
            </section>


            {/* Support Hotline Banner */}
            <section className="rounded-3xl glass-modern-card p-4 shadow-xl flex items-center justify-between gap-3 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-500 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <Phone className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">Workshop Support Hotline</h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">+91 9747382525</p>
                </div>
              </div>
              <a
                href="tel:+919747382525"
                className="px-3 py-1.5 rounded-xl bg-emerald-500 text-white dark:text-slate-950 font-black text-xs hover:bg-emerald-600 dark:hover:bg-emerald-400 transition active:scale-95 shadow-xs"
              >
                Call
              </a>
            </section>
          </div>
        </div>
      </main>

      {/* Logout Modal */}
      <AnimatePresence>
        {isLogoutModalOpen && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 pb-24 sm:pb-4 bg-black/60 dark:bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-sm rounded-3xl bg-white dark:bg-[#0f0f1e] border border-slate-200 dark:border-white/12 shadow-2xl p-6 text-center space-y-4"
            >
              <div>
                <h3 className="text-base font-black text-slate-900 dark:text-white">Sign Out</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Are you sure you want to log out of MOMZ'Z OS?</p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setIsLogoutModalOpen(false)}
                  className="py-2.5 px-4 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100 hover:bg-slate-200 dark:bg-white/5 text-slate-700 dark:text-slate-300 font-bold text-xs dark:hover:bg-white/10 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={isLoggingOut}
                  onClick={handleLogout}
                  className="py-2.5 px-4 rounded-xl bg-rose-500 hover:bg-rose-400 text-white font-black text-xs shadow-md shadow-rose-500/25 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {isLoggingOut ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : null}
                  <span>Sign Out</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Change Password Modal */}
      <AnimatePresence>
        {isPasswordModalOpen && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 pb-24 sm:pb-4 bg-black/60 dark:bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-sm rounded-3xl bg-white dark:bg-[#0f0f1e] border border-slate-200 dark:border-white/12 shadow-2xl p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <Lock className="w-4 h-4 text-amber-500 dark:text-amber-400" /> Change Password
                </h3>
                <button
                  onClick={() => setIsPasswordModalOpen(false)}
                  className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {errorMsg && (
                <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-600 dark:text-rose-300 text-xs font-mono">
                  {errorMsg}
                </div>
              )}

              {successMsg && (
                <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-300 text-xs font-mono">
                  {successMsg}
                </div>
              )}

              <form onSubmit={handleChangePassword} className="space-y-3">
                <div>
                  <label className="text-[10px] font-mono text-slate-500 dark:text-slate-400 uppercase">Current Password</label>
                  <input
                    type="password"
                    required
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full mt-1 px-3 py-2 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-bold text-slate-900 dark:text-white outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-mono text-slate-500 dark:text-slate-400 uppercase">New Password</label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full mt-1 px-3 py-2 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-bold text-slate-900 dark:text-white outline-none focus:border-amber-400"
                  />
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="submit"
                    disabled={isChangingPassword}
                    className="flex-1 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs transition cursor-pointer"
                  >
                    {isChangingPassword ? 'Saving...' : 'Update Password'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPasswordModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 font-bold text-xs"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Revoke MCP Token Confirmation Modal */}
      <AnimatePresence>
        {isConfirmRevokeOpen && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 pb-24 sm:pb-4 bg-black/60 dark:bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-sm rounded-3xl bg-white dark:bg-[#0f0f1e] border border-slate-200 dark:border-white/12 shadow-2xl p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-black text-rose-600 dark:text-rose-400 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-rose-500" /> Revoke MCP Access
                </h3>
                <button
                  onClick={() => setIsConfirmRevokeOpen(false)}
                  className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Are you sure you want to revoke this MCP token? Any AI client (Claude Desktop, Cursor, etc.) currently using this Client Secret will immediately lose access to Momzz APIs.
              </p>

              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsConfirmRevokeOpen(false)}
                  className="py-2.5 px-4 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100 hover:bg-slate-200 dark:bg-white/5 text-slate-700 dark:text-slate-300 font-bold text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={isRevokingMcp}
                  onClick={handleRevokeToken}
                  className="py-2.5 px-4 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-black text-xs shadow-md shadow-rose-500/25 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {isRevokingMcp ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : null}
                  <span>Yes, Revoke</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Image Cropper Modal */}
      {cropSource && (
        <ImageCropperModal
          isOpen={!!cropSource}
          imageSrc={cropSource}
          onCropComplete={(base64) => {
            handleSquareCropComplete(base64);
            setCropSource(null);
          }}
          onClose={() => setCropSource(null)}
        />
      )}

    </div>
  );
};
