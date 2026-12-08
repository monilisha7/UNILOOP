import React, { useState } from 'react';
import { ShieldCheck, User, Mail, Lock, Eye, EyeOff, Building, BookOpen, Calendar, Phone, Sparkles, Check, ArrowRight, AlertCircle } from 'lucide-react';
import { UserProfile } from '../types';

interface SignUpPageProps {
  onRegisterSuccess: (user: UserProfile) => void;
  onNavigateToLogin: () => void;
  onNavigateToMarketplace: () => void;
}

export const SignUpPage: React.FC<SignUpPageProps> = ({
  onRegisterSuccess,
  onNavigateToLogin,
  onNavigateToMarketplace,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [studentId, setStudentId] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [college, setCollege] = useState('');
  const [branch, setBranch] = useState('');
  const [year, setYear] = useState('');
  const [phone, setPhone] = useState('');
  const [termsAgree, setTermsAgree] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const calculateStrength = (pwd: string) => {
    if (!pwd) return { score: 0, label: 'None', color: 'text-slate-500' };
    let s = 0;
    if (pwd.length >= 6) s++;
    if (pwd.length >= 8) s++;
    if (/[A-Z]/.test(pwd) && /[a-z]/.test(pwd)) s++;
    if (/[0-9]/.test(pwd)) s++;
    if (/[^A-Za-z0-9]/.test(pwd)) s++;

    if (s <= 2) return { score: 1, label: 'Weak', color: 'text-rose-400' };
    if (s <= 4) return { score: 2, label: 'Medium', color: 'text-amber-400' };
    return { score: 3, label: 'Strong', color: 'text-lime-400' };
  };

  const strength = calculateStrength(password);

  const handleQuickFill = (type: 'bca' | 'btech') => {
    if (type === 'bca') {
      setFullName('Vaibhav Sharma');
      setEmail('vaibhav.bca24@campus.edu');
      setStudentId('REG-2024-BCA-1142');
      setPassword('CampusLoop@2025');
      setConfirmPassword('CampusLoop@2025');
      setCollege('Vellore Institute of Technology (VIT)');
      setBranch('BCA AI & ML');
      setYear('3rd Year');
      setPhone('+91 98765 43210');
      setTermsAgree(true);
    } else {
      setFullName('Sneha Kulkarni');
      setEmail('sneha.cse23@mit.edu');
      setStudentId('REG-2023-CSE-0891');
      setPassword('CampusLoop@2025');
      setConfirmPassword('CampusLoop@2025');
      setCollege('Manipal Institute of Technology');
      setBranch('B.Tech Computer Science');
      setYear('4th Year');
      setPhone('+91 91234 56780');
      setTermsAgree(true);
    }
    setErrors({});
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!fullName.trim()) newErrors.fullName = 'Full Name is required.';
    if (!email.trim()) {
      newErrors.email = 'College email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!studentId.trim()) {
      newErrors.studentId = 'Student Registration ID is required.';
    }

    if (!password) {
      newErrors.password = 'Password is required.';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters.';
    }

    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match.';
    }

    if (!college.trim()) newErrors.college = 'College or University Name is required.';
    if (!branch.trim()) newErrors.branch = 'Course / Branch is required.';
    if (!year) newErrors.year = 'Please select your current academic year.';

    if (!termsAgree) {
      newErrors.terms = 'Please accept the campus community guidelines.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!validate()) return;

  setIsLoading(true);

  try {
    const response = await fetch('http://localhost:4000/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: fullName.trim(),
        email: email.trim(),
        studentId: studentId.trim(),
        password,
        confirmPassword,
        campus: college.trim(),
        branch: branch.trim(),
        year: year.trim(),
        phone: phone.trim(),
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
        bio: `${branch.trim()} student at ${college.trim()}`,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Registration failed.');
    }

    localStorage.setItem('uniloop_auth_session', JSON.stringify(data));

    onRegisterSuccess(data.user);

  } catch (error: any) {
    alert(error.message || 'Unable to connect to the server.');
    console.error('Registration error:', error);
  } finally {
    setIsLoading(false);
  }
};

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="bg-[#0F1E42]/80 border border-white/10 rounded-3xl p-6 sm:p-10 backdrop-blur-xl shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-lime-400 mx-auto shadow-lg shadow-blue-500/20">
            <User className="w-5 h-5" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Student Registration</h1>
          <p className="text-xs text-slate-300">
            Create your campus profile to buy, sell, and loop verified college items.
          </p>
        </div>

        {/* Quick Demo Pre-fill */}
        <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
          <span className="text-[11px] font-bold text-cyan-300 block">⚡ Quick-Fill Sample Student Profile</span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => handleQuickFill('bca')}
              className="flex-1 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-[11px] font-semibold transition-colors"
            >
              Fill Sample (BCA AI & ML)
            </button>
            <button
              type="button"
              onClick={() => handleQuickFill('btech')}
              className="flex-1 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-[11px] font-semibold transition-colors"
            >
              Fill Sample (B.Tech CSE)
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="font-bold text-slate-300">Full Name *</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
              />
              {errors.fullName && <span className="text-rose-400 text-[11px]">{errors.fullName}</span>}
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-300">College Email *</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@college.edu"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
              />
              {errors.email && <span className="text-rose-400 text-[11px]">{errors.email}</span>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="font-bold text-slate-300">University Registration ID *</label>
              <input
                type="text"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                placeholder="e.g. REG-2024-BCA-1142"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-cyan-300 font-mono font-bold focus:outline-none focus:border-cyan-400"
              />
              {errors.studentId && <span className="text-rose-400 text-[11px]">{errors.studentId}</span>}
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-300">Contact Number (Optional)</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="font-bold text-slate-300">College Name *</label>
              <input
                type="text"
                value={college}
                onChange={(e) => setCollege(e.target.value)}
                placeholder="e.g. Vellore Institute of Technology"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white focus:outline-none focus:border-cyan-400"
              />
              {errors.college && <span className="text-rose-400 text-[11px]">{errors.college}</span>}
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-300">Branch *</label>
              <input
                type="text"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                placeholder="e.g. BCA AI & ML"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white focus:outline-none focus:border-cyan-400"
              />
              {errors.branch && <span className="text-rose-400 text-[11px]">{errors.branch}</span>}
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-bold text-slate-300">Academic Year *</label>
            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#070D20] border border-white/15 text-white focus:outline-none focus:border-cyan-400"
            >
              <option value="">Select your year</option>
              <option value="First Year">First Year</option>
              <option value="Second Year">Second Year</option>
              <option value="Third Year">Third Year</option>
              <option value="Fourth Year">Fourth Year</option>
              <option value="Other">Other</option>
            </select>
            {errors.year && <span className="text-rose-400 text-[11px]">{errors.year}</span>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="font-bold text-slate-300">Password *</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a strong password"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white pr-9 focus:outline-none focus:border-cyan-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {password && (
                <div className="text-[11px] flex items-center justify-between pt-0.5">
                  <span className="text-slate-400">Strength:</span>
                  <span className={`font-bold ${strength.color}`}>{strength.label}</span>
                </div>
              )}
              {errors.password && <span className="text-rose-400 text-[11px]">{errors.password}</span>}
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-300">Confirm Password *</label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white pr-9 focus:outline-none focus:border-cyan-400"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-white"
                >
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.confirmPassword && (
                <span className="text-rose-400 text-[11px]">{errors.confirmPassword}</span>
              )}
            </div>
          </div>

          <div className="space-y-1 pt-1">
            <div className="flex items-start">
              <input
                type="checkbox"
                id="terms"
                checked={termsAgree}
                onChange={(e) => setTermsAgree(e.target.checked)}
                className="accent-lime-400 rounded mt-0.5"
              />
              <label htmlFor="terms" className="ml-2 text-slate-300 font-medium text-xs">
                I agree to the UNILOOP Campus Community guidelines.
              </label>
            </div>
            {errors.terms && <span className="text-rose-400 text-[11px] block">{errors.terms}</span>}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-xs shadow-lg shadow-blue-500/25 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            {isLoading ? <span>Registering Student ID...</span> : <span>Complete Student Registration</span>}
          </button>
        </form>

        <div className="pt-2 text-center text-xs text-slate-400 border-t border-white/10">
          <span>Already have an account? </span>
          <button onClick={onNavigateToLogin} className="text-lime-400 font-bold hover:underline">
            Sign In with Existing ID
          </button>
        </div>

      </div>
    </div>
  );
};
