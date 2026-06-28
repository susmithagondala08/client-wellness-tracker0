import React, { useState, useEffect } from 'react';
import { 
  Save, 
  Undo2, 
  User, 
  Phone, 
  Mail, 
  Award, 
  Calendar, 
  CheckSquare, 
  Sparkles, 
  HelpCircle,
  Clock,
  CheckCircle2,
  ListRestart
} from 'lucide-react';
import { Client } from '../types';

interface ClientFormProps {
  existingClient?: Client | null;
  onSaveComplete: () => void;
  onCancel: () => void;
}

// Preset persona portfolios that are generated automatically when clicked
const MOCK_PRESETS = [
  {
    name: "Genevieve Dubois",
    email: "g.dubois@wellness.hyu.org",
    phone: "+1-555-4819",
    wellnessGoal: "Improve cardiac output rhythm, reduce stress response cortisol, and normalize heart-rate variability indicators.",
    programmeType: "Yoga & Meditation",
    sessionAttendance: 10,
    progressMilestone: "Sustained mindful meditation baseline logs. Breathing cadences optimized during state trials.",
    status: "Active" as const,
    durationMonths: 1
  },
  {
    name: "Brandon Vance",
    email: "b.vance@wellness.hyu.org",
    phone: "+1-555-6325",
    wellnessGoal: "Skeletal muscle hypertrophy progress, increase squats load index safely, and trim general body fat by 4%.",
    programmeType: "Personal Training",
    sessionAttendance: 18,
    progressMilestone: "Elevated compound squat loading by 15kg. Visible muscular endurance and posture gains documented.",
    status: "Active" as const,
    durationMonths: 3
  },
  {
    name: "Yuki Takahashi",
    email: "y.takahashi@wellness.hyu.org",
    phone: "+1-555-8812",
    wellnessGoal: "Strengthen transverse abdominis, re-align thoracic spinal frame, and relieve work-desk posture exhaustion.",
    programmeType: "Pilates Reformer",
    sessionAttendance: 8,
    progressMilestone: "Completed alignment setup. Thoracic muscle stiffness pain index dropped searchably from 8/10 to 3/10.",
    status: "Active" as const,
    durationMonths: 2
  },
  {
    name: "Elena Rostova",
    email: "e.rostova@wellness.hyu.org",
    phone: "+1-555-1492",
    wellnessGoal: "Alleviate lower back sciatica aggravation, improve core balance, and optimize physical rotation index.",
    programmeType: "Physiotherapy Active Care",
    sessionAttendance: 4,
    progressMilestone: "Completed posture assessment with clear articular range improvements logged.",
    status: "Active" as const,
    durationMonths: 1
  }
];

export default function ClientForm({ existingClient, onSaveComplete, onCancel }: ClientFormProps) {
  const isEditMode = !!existingClient;

  // Form State
  const [clientName, setClientName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [wellnessGoal, setWellnessGoal] = useState('');
  const [programmeType, setProgrammeType] = useState('Personal Training');
  const [sessionAttendance, setSessionAttendance] = useState(0);
  const [progressMilestone, setProgressMilestone] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [renewalDate, setRenewalDate] = useState('');
  const [status, setStatus] = useState<'Active' | 'Completed' | 'Pending'>('Active');

  // Tracking Auto-generation state modifiers to respect manual override input
  const [isEmailTouched, setIsEmailTouched] = useState(false);
  const [isPhoneTouched, setIsPhoneTouched] = useState(false);
  const [isGoalTouched, setIsGoalTouched] = useState(false);
  const [isMilestoneTouched, setIsMilestoneTouched] = useState(false);

  // Validation State
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [generalError, setGeneralError] = useState('');
  const [showAutoAlert, setShowAutoAlert] = useState(false);
  const [autoAlertText, setAutoAlertText] = useState('');

  // Pre-fill fields on Mode load or Init
  useEffect(() => {
    if (existingClient) {
      setClientName(existingClient.client_name);
      setEmail(existingClient.email);
      setPhone(existingClient.phone);
      setWellnessGoal(existingClient.wellness_goal);
      setProgrammeType(existingClient.programme_type);
      setSessionAttendance(existingClient.session_attendance);
      setProgressMilestone(existingClient.progress_milestone);
      setStartDate(existingClient.start_date);
      setEndDate(existingClient.end_date);
      setRenewalDate(existingClient.renewal_date);
      setStatus(existingClient.status);
      
      setIsEmailTouched(true);
      setIsPhoneTouched(true);
      setIsGoalTouched(true);
      setIsMilestoneTouched(true);
    } else {
      // Set default dates for new client (Today as start, 3 months from now as end)
      const today = new Date('2026-06-15');
      const formattedToday = today.toISOString().split('T')[0];
      setStartDate(formattedToday);
      
      const future = new Date('2026-06-15');
      future.setMonth(future.getMonth() + 3);
      const formattedFuture = future.toISOString().split('T')[0];
      setEndDate(formattedFuture);

      // Renewal date defaults to end date minus 7 days
      const renewal = new Date(future);
      renewal.setDate(renewal.getDate() - 7);
      const renewalFormatted = renewal.toISOString().split('T')[0];
      setRenewalDate(renewalFormatted);
    }
  }, [existingClient]);

  // Automated Timeline & Date Recalculator
  useEffect(() => {
    if (!startDate || isEditMode) return;

    const start = new Date(startDate);
    const end = new Date(startDate);

    let monthsDuration = 3;
    if (programmeType === 'Yoga & Meditation' || programmeType === 'Physiotherapy Active Care' || programmeType === 'Nutrition Coaching') {
      monthsDuration = 1;
    } else if (programmeType === 'Pilates Reformer' || programmeType === 'HIIT & Conditioning') {
      monthsDuration = 2;
    } else {
      monthsDuration = 3;
    }

    end.setMonth(end.getMonth() + monthsDuration);
    const endF = end.toISOString().split('T')[0];
    setEndDate(endF);

    // Renewal date is auto-set to exactly 7 days before programme end date (triggers warn banner)
    const renewal = new Date(end);
    renewal.setDate(renewal.getDate() - 7);
    const renewalF = renewal.toISOString().split('T')[0];
    setRenewalDate(renewalF);

    triggerFeedbackNotice('End and Renewal dates populated automatically.');
  }, [startDate, programmeType, isEditMode]);

  // Trigger brief micro-notification UI when automatic generation occurs
  const triggerFeedbackNotice = (text: string) => {
    setAutoAlertText(text);
    setShowAutoAlert(true);
  };

  useEffect(() => {
    if (showAutoAlert) {
      const timer = setTimeout(() => {
        setShowAutoAlert(false);
      }, 2800);
      return () => clearTimeout(timer);
    }
  }, [showAutoAlert]);

  // Helper template seeder to trigger complete auto fill list
  const applyPresetProfile = (preset: typeof MOCK_PRESETS[0]) => {
    setClientName(preset.name);
    setEmail(preset.email);
    setPhone(preset.phone);
    setWellnessGoal(preset.wellnessGoal);
    setProgrammeType(preset.programmeType);
    setSessionAttendance(preset.sessionAttendance);
    setProgressMilestone(preset.progressMilestone);
    setStatus(preset.status);

    setIsEmailTouched(true);
    setIsPhoneTouched(true);
    setIsGoalTouched(true);
    setIsMilestoneTouched(true);

    // Set dates automatically starting today
    const start = new Date('2026-06-15');
    const formattedStart = start.toISOString().split('T')[0];
    setStartDate(formattedStart);

    const end = new Date(start);
    end.setMonth(end.getMonth() + preset.durationMonths);
    const formattedEnd = end.toISOString().split('T')[0];
    setEndDate(formattedEnd);

    const renewal = new Date(end);
    renewal.setDate(renewal.getDate() - 7);
    const formattedRenewal = renewal.toISOString().split('T')[0];
    setRenewalDate(formattedRenewal);

    triggerFeedbackNotice(`Applied complete profile of ${preset.name} automatically!`);
  };

  // Handle client name typing to auto-generate corresponding email and telephone parameters
  const handleNameInputChange = (val: string) => {
    setClientName(val);
    if (isEditMode) return;

    if (!isEmailTouched) {
      if (!val.trim()) {
        setEmail('');
      } else {
        const parts = val.trim().toLowerCase().split(/\s+/);
        const namePart = parts.length > 0 ? parts.join('.') : 'client';
        setEmail(`${namePart}@wellness.hyu.org`);
      }
    }

    if (!isPhoneTouched) {
      if (!val.trim()) {
        setPhone('');
      } else {
        // Generate consistent telephone indicator based on character codes sum
        let hashValue = 0;
        for (let i = 0; i < val.length; i++) hashValue += val.charCodeAt(i);
        const code = String(1000 + (hashValue % 9000));
        setPhone(`+1-555-${code}`);
      }
    }
  };

  // Handle programme selection change to auto-fill smart objectives
  const handleProgrammeInputChange = (val: string) => {
    setProgrammeType(val);
    if (isEditMode) return;

    if (!isGoalTouched) {
      if (val === 'Weight Management') {
        setWellnessGoal('Reduce total fat metrics, decline visceral index, and improve cardio respiratory threshold.');
      } else if (val === 'Pilates Reformer') {
        setWellnessGoal('Strengthen transverse abdominal muscle walls, elevate back posture, and reduce sciatic tension.');
      } else if (val === 'Yoga & Meditation') {
        setWellnessGoal('Coordinate deep stress coping parameters, normalize daily bio-rhythms, and reduce sleepless fatigue.');
      } else if (val === 'Personal Training') {
        setWellnessGoal('Elevate musculoskeletal power levels, correct mechanics during squats, and support hypertrophy of 3kg.');
      } else if (val === 'HIIT & Conditioning') {
        setWellnessGoal('Increase maximal VO2 capacity indexes and boost cellular metabolic rates safely.');
      } else if (val === 'Physiotherapy Active Care') {
        setWellnessGoal('Re-establish shoulder alignment mobility, decrease dynamic friction pain, and correct articulation.');
      } else if (val === 'Nutrition Coaching') {
        setWellnessGoal('Manage custom low glycemic meal plans, align macros structure, and track persistent hydration levels.');
      }
    }

    if (!isMilestoneTouched) {
      if (val === 'Physiotherapy Active Care' || val === 'Pilates Reformer') {
        setProgressMilestone('Completed spinal posture baseline alignment check. Mobility profile stable.');
      } else {
        setProgressMilestone('Awaiting standard baseline nutritional and health consultation protocol.');
      }
    }
  };

  // Validation function
  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!clientName.trim()) newErrors.clientName = 'Client Name is required';
    else if (clientName.trim().length < 3) newErrors.clientName = 'Name must be at least 3 characters';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) newErrors.email = 'Email Address is required';
    else if (!emailRegex.test(email.trim())) newErrors.email = 'Please provide a valid email format';

    const phoneRegex = /^\+?[\d- \(\)]{7,20}$/;
    if (!phone.trim()) newErrors.phone = 'Phone Number is required';
    else if (!phoneRegex.test(phone.trim())) newErrors.phone = 'Please provide a valid phone format';

    if (!startDate) newErrors.startDate = 'Start date is required';
    if (!endDate) newErrors.endDate = 'End date is required';
    if (!renewalDate) newErrors.renewalDate = 'Renewal date is required';

    if (startDate && endDate && new Date(endDate) < new Date(startDate)) {
      newErrors.endDate = 'End date must be after or on the start date';
    }

    if (endDate && renewalDate && new Date(renewalDate) < new Date(startDate)) {
      newErrors.renewalDate = 'Renewal date must be after or on the start date';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSaving(true);
    setGeneralError('');

    const payload = {
      client_name: clientName,
      email,
      phone,
      wellness_goal: wellnessGoal || 'Improve general wellness',
      programme_type: programmeType,
      session_attendance: Number(sessionAttendance),
      progress_milestone: progressMilestone || 'Assessment Pending',
      start_date: startDate,
      end_date: endDate,
      renewal_date: renewalDate,
      status
    };

    try {
      const url = isEditMode ? `/api/clients/${existingClient.id}` : '/api/clients';
      const method = isEditMode ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        onSaveComplete();
      } else {
        const errorData = await response.json();
        setGeneralError(errorData.error || 'Failed to save client details.');
      }
    } catch (err) {
      setGeneralError('Cannot connect to database. Please verify backend status.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 max-w-4xl mx-auto w-full relative" id="client-form-panel">
      
      {/* Floating Auto-generation alert notification */}
      {showAutoAlert && (
        <div className="fixed top-6 right-6 z-50 bg-emerald-900 border border-emerald-800 text-white rounded-xl shadow-lg px-4 py-3 text-xs font-semibold flex items-center gap-2 animate-bounce">
          <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{autoAlertText}</span>
        </div>
      )}

      {/* Upper Title Block */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={onCancel}
          className="p-2 bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900 rounded-lg transition-all cursor-pointer"
          title="Back to directory"
        >
          <Undo2 className="w-4 h-4" />
        </button>
        <div>
          <span className="text-xs font-bold text-emerald-600 tracking-wider uppercase flex items-center gap-1.5 mb-0.5">
            <Sparkles className="w-3.5 h-3.5" /> 
            {isEditMode ? 'Modify Registry' : 'Establish Portfolio'}
          </span>
          <h1 className="text-2xl font-extrabold text-slate-900 leading-tight">
            {isEditMode ? `Edit Client: ${existingClient.client_name}` : 'Register New Wellness Client'}
          </h1>
          <p className="text-slate-500 text-xs mt-1">
            Fill in the parameters below. Some fields are generated automatically to optimize active admin workflows.
          </p>
        </div>
      </div>

      {/* QUICK PRESET GENERATORS BOARD - ONLY SHOWN IN NEW CLIENT MODE */}
      {!isEditMode && (
        <div className="mb-6 bg-slate-50 border border-slate-200 rounded-2xl p-4 shadow-xs" id="presets-autogen-block">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
            <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-widest leading-none">
              Auto-generate client profile presets
            </h4>
          </div>
          <p className="text-xs text-slate-500 mb-4">
            Select an active clinical persona below to generate and auto-fill the register registry fields completely:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {MOCK_PRESETS.map((preset, index) => (
              <div 
                key={index}
                onClick={() => applyPresetProfile(preset)}
                className="bg-white hover:bg-emerald-50/20 hover:border-emerald-200 border border-slate-200 p-3 rounded-xl transition-all shadow-xs cursor-pointer select-none group flex flex-col justify-between text-left"
              >
                <div>
                  <h5 className="text-xs font-extrabold text-slate-800 group-hover:text-emerald-700 transition-colors uppercase font-mono truncate">
                    {preset.name}
                  </h5>
                  <p className="text-[10px] text-slate-400 mt-1 uppercase font-bold font-mono tracking-tight text-slate-500 bg-slate-50 p-1 rounded border border-slate-100">
                    {preset.programmeType}
                  </p>
                </div>
                <span className="text-[9px] font-mono font-bold text-emerald-600 mt-2 block hover:underline">
                  ⚡ Auto-fill profile
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {generalError && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-100 text-xs text-red-700 font-semibold mb-6 animate-fade-in shadow-sm">
          ⚠️ {generalError}
        </div>
      )}

      {/* Main Form Entry */}
      <form onSubmit={handleSubmit} className="bg-white border border-slate-100 shadow-sm shadow-slate-100 rounded-2xl overflow-hidden">
        
        {/* Section 1: Client Bio (Header Accent) */}
        <div className="bg-slate-50/70 py-4 px-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-widest flex items-center gap-2">
            <User className="w-4 h-4 text-emerald-600" />
            <span>Personal Details & Identity</span>
          </h3>
          <span className="text-[10px] font-mono text-slate-500 font-bold uppercase">
            ID: {isEditMode ? `#CRAW-${String(existingClient.id).padStart(4, '0')}` : 'Generated Automatically'}
          </span>
        </div>

        {/* Section 1 Fields */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-5 border-b border-slate-100">
          
          {/* Client Name */}
          <div className="space-y-1.5 col-span-1 md:col-span-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center justify-between gap-1">
              <span>Client Name <span className="text-red-500">*</span></span>
              {!isEditMode && (
                <span className="text-[9px] text-slate-400 font-normal">
                  (Generating email and phone automatically)
                </span>
              )}
            </label>
            <div className="relative">
              <input
                type="text"
                value={clientName}
                onChange={(e) => handleNameInputChange(e.target.value)}
                placeholder="First Name & Last Name"
                className={`w-full pl-10 pr-4 py-2.5 outline-none rounded-lg border text-sm transition-all text-slate-900 font-medium ${
                  errors.clientName ? 'border-red-400 focus:ring-2 focus:ring-red-500/10' : 'border-slate-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/10'
                }`}
                id="form-client-name"
              />
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
            {errors.clientName && <p className="text-[10px] text-red-600 font-bold">{errors.clientName}</p>}
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center justify-between">
              <span>Email Address <span className="text-red-500">*</span></span>
              {!isEditMode && !isEmailTouched && clientName.trim() && (
                <span className="text-[9px] text-emerald-600 bg-emerald-50 px-1 border border-emerald-100 rounded font-bold font-mono">
                  Auto-populated
                </span>
              )}
            </label>
            <div className="relative">
              <input
                type="text"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setIsEmailTouched(true);
                }}
                placeholder="name@organization.com"
                className={`w-full pl-10 pr-4 py-2.5 outline-none rounded-lg border text-sm transition-all text-slate-900 font-medium ${
                  errors.email ? 'border-red-400 focus:ring-2 focus:ring-red-500/10' : 'border-slate-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/10'
                }`}
                id="form-client-email"
              />
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
            {errors.email && <p className="text-[10px] text-red-600 font-bold">{errors.email}</p>}
          </div>

          {/* Phone */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center justify-between">
              <span>Phone Number <span className="text-red-500">*</span></span>
              {!isEditMode && !isPhoneTouched && clientName.trim() && (
                <span className="text-[9px] text-emerald-600 bg-emerald-50 px-1 border border-emerald-100 rounded font-bold font-mono">
                  Auto-populated
                </span>
              )}
            </label>
            <div className="relative">
              <input
                type="text"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setIsPhoneTouched(true);
                }}
                placeholder="+1-555-0100"
                className={`w-full pl-10 pr-4 py-2.5 outline-none rounded-lg border text-sm transition-all text-slate-900 font-medium ${
                  errors.phone ? 'border-red-400 focus:ring-2 focus:ring-red-500/10' : 'border-slate-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/10'
                }`}
                id="form-client-phone"
              />
              <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
            {errors.phone && <p className="text-[10px] text-red-600 font-bold">{errors.phone}</p>}
          </div>
        </div>

        {/* Section 2: Goals & Attendance */}
        <div className="bg-slate-50/70 py-4 px-6 border-b border-slate-100">
          <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-widest flex items-center gap-2">
            <Award className="w-4 h-4 text-emerald-600" />
            <span>Wellness Goals & Active Programme Details</span>
          </h3>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-5 border-b border-slate-100">
          
          {/* Programme Type */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center justify-between">
              <span>Programme Type</span>
              {!isEditMode && (
                <span className="text-[9px] text-slate-400 font-normal">
                  (Auto-calculates timelines)
                </span>
              )}
            </label>
            <select
              value={programmeType}
              onChange={(e) => handleProgrammeInputChange(e.target.value)}
              className="w-full px-4 py-2.5 bg-white border border-slate-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/10 outline-none rounded-lg text-sm text-slate-900 font-medium transition-all"
              id="form-program-type"
            >
              <option value="Weight Management">Weight Management Programme</option>
              <option value="Pilates Reformer">Pilates Reformer (Rehab/Core)</option>
              <option value="Yoga & Meditation">Yoga & Meditation (Mindfulness)</option>
              <option value="Personal Training">Personal Training (1-on-1 Conditioning)</option>
              <option value="HIIT & Conditioning">HIIT & Athletic Conditioning</option>
              <option value="Physiotherapy Active Care">Physiotherapy Active Care / Injury Recovery</option>
              <option value="Nutrition Coaching">Nutrition Coaching / Meal Planning</option>
            </select>
          </div>

          {/* Session Attendance (Count) */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center justify-between">
              <span>Sessions Attended (Completed Count)</span>
              <span className="text-[10px] text-slate-400 font-normal">Min 0</span>
            </label>
            <input
              type="number"
              min="0"
              value={sessionAttendance}
              onChange={(e) => setSessionAttendance(Math.max(0, parseInt(e.target.value) || 0))}
              className="w-full px-4 py-2.5 outline-none rounded-lg border border-slate-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/10 text-sm text-slate-900 font-medium font-mono"
              id="form-client-attendance"
            />
          </div>

          {/* Wellness Goal */}
          <div className="space-y-1.5 col-span-1 md:col-span-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center justify-between">
              <span>Target Wellness Goal</span>
              {!isEditMode && !isGoalTouched && (
                <span className="text-[9px] text-emerald-600 bg-emerald-50 px-1 rounded border border-emerald-100 font-bold font-mono">
                  Auto-populated
                </span>
              )}
            </label>
            <input
              type="text"
              value={wellnessGoal}
              onChange={(e) => {
                setWellnessGoal(e.target.value);
                setIsGoalTouched(true);
              }}
              placeholder="e.g., Lower visceral fat index by 5%, relieve lower back sciatica pain, improve daily sleep patterns"
              className="w-full px-4 py-2.5 outline-none rounded-lg border border-slate-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/10 text-sm text-slate-900 font-medium placeholder-slate-400"
              id="form-wellness-goal"
            />
          </div>

          {/* Progress Milestone description */}
          <div className="space-y-1.5 col-span-1 md:col-span-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center justify-between">
              <span>Recent Progress Milestones</span>
              {!isEditMode && !isMilestoneTouched && (
                <span className="text-[9px] text-emerald-600 bg-emerald-50 px-1 rounded border border-emerald-100 font-bold font-mono">
                  Auto-populated
                </span>
              )}
            </label>
            <textarea
              rows={2}
              value={progressMilestone}
              onChange={(e) => {
                setProgressMilestone(e.target.value);
                setIsMilestoneTouched(true);
              }}
              placeholder="Record incremental indicators. e.g., Completed reform alignment check with full clearance. Flexion improved by 15deg."
              className="w-full px-4 py-2.5 outline-none rounded-lg border border-slate-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/10 text-sm text-slate-900 font-medium placeholder-slate-400"
              id="form-milestones"
            />
          </div>
        </div>

        {/* Section 3: Dates & Status */}
        <div className="bg-slate-50/70 py-4 px-6 border-b border-slate-100">
          <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-widest flex items-center gap-2">
            <Calendar className="w-4 h-4 text-emerald-600" />
            <span>Timeline, Milestones & Status Controls</span>
          </h3>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Start Date */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
              Start Date <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className={`w-full px-4 py-2.5 outline-none rounded-lg border text-sm text-slate-900 font-medium font-mono ${
                errors.startDate ? 'border-red-400' : 'border-slate-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/10'
              }`}
              id="form-start-date"
            />
            {errors.startDate && <p className="text-[10px] text-red-600 font-bold">{errors.startDate}</p>}
          </div>

          {/* End Date */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center justify-between">
              <span>End Date <span className="text-red-500">*</span></span>
              {!isEditMode && (
                <span className="text-[9px] text-emerald-600 bg-emerald-50 px-1 rounded border border-emerald-100 font-bold font-mono">
                  Auto
                </span>
              )}
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className={`w-full px-4 py-2.5 outline-none rounded-lg border text-sm text-slate-900 font-medium font-mono ${
                errors.endDate ? 'border-red-400' : 'border-slate-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/10'
              }`}
              id="form-end-date"
            />
            {errors.endDate && <p className="text-[10px] text-red-600 font-bold">{errors.endDate}</p>}
          </div>

          {/* Renewal Date */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center justify-between">
              <span>Renewal Alert Date <span className="text-red-500">*</span></span>
              {!isEditMode && (
                <span className="text-[9px] text-emerald-600 bg-emerald-50 px-1 rounded border border-emerald-100 font-bold font-mono">
                  End - 7d
                </span>
              )}
            </label>
            <input
              type="date"
              value={renewalDate}
              onChange={(e) => setRenewalDate(e.target.value)}
              className={`w-full px-4 py-2.5 outline-none rounded-lg border text-sm text-slate-900 font-medium font-mono ${
                errors.renewalDate ? 'border-red-400' : 'border-slate-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/10'
              }`}
              id="form-renewal-date"
            />
            {errors.renewalDate && <p className="text-[10px] text-red-600 font-bold">{errors.renewalDate}</p>}
          </div>

          {/* Status */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Status Flag
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as any)}
              className={`w-full px-4 py-2.5 bg-white border outline-none rounded-lg text-sm font-bold font-mono ${
                status === 'Active' 
                  ? 'border-emerald-200 focus:border-emerald-600 bg-emerald-50/20 text-emerald-700' 
                  : status === 'Completed'
                    ? 'border-blue-200 focus:border-blue-600 bg-blue-50/20 text-blue-700'
                    : 'border-amber-200 focus:border-amber-600 bg-amber-50/20 text-amber-700'
              }`}
              id="form-client-status"
            >
              <option value="Active" className="text-emerald-700 font-semibold font-mono">Active</option>
              <option value="Completed" className="text-blue-700 font-semibold font-mono">Completed</option>
              <option value="Pending" className="text-amber-700 font-semibold font-mono">Pending</option>
            </select>
          </div>
        </div>

        {/* Form Action submission block */}
        <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-3.5">
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2.5 bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-800 rounded-lg text-xs font-bold transition-all cursor-pointer"
            id="form-cancel"
          >
            Cancel
          </button>
          
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 active:translate-y-px text-white rounded-lg text-xs font-bold transition-all shadow-md shadow-emerald-600/10 flex items-center gap-2 cursor-pointer"
            id="form-submit"
          >
            {saving ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>{isEditMode ? 'Save Client Updates' : 'Commit Registration'}</span>
              </>
            )}
          </button>
        </div>

      </form>
    </div>
  );
}
