import { useState } from 'react';
import type { FormEvent } from 'react';
import { Lock, Mail, ShieldAlert, ArrowLeft, ShieldCheck, Home } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface AdminLoginProps {
  onBackToClient: () => void;
}

export const AdminLogin = ({ onBackToClient }: AdminLoginProps) => {
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    // Small delay for a realistic auth flow
    setTimeout(() => {
      const valid = login(email, password);
      if (!valid) {
        setError('Identifiants incorrects. Veuillez réessayer.');
        setIsSubmitting(false);
      }
    }, 350);
  };

  return (
    <div className="min-h-screen bg-dark flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-20">
        <img
          src="https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=2000&q=80"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-dark/70 via-dark/85 to-dark" />

      <div className="relative z-10 bg-white/95 backdrop-blur-md rounded-3xl max-w-md w-full shadow-2xl border border-white/10 p-8 space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-16 h-16 bg-ocean/10 text-ocean rounded-2xl flex items-center justify-center mx-auto border border-ocean/20">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <span className="font-serif font-bold text-3xl text-dark block">
            dariagadir<span className="text-sand">.</span>
          </span>
          <h2 className="text-xl font-bold text-dark">Espace Administration Sécurisé</h2>
          <p className="text-xs text-slate-500">
            Accès réservé. Veuillez vous authentifier pour gérer les villas et appartements.
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="bg-red-50 text-red-600 border border-red-200 text-xs rounded-xl p-3 flex items-start space-x-2 animate-fade-in">
            <ShieldAlert className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-dark uppercase tracking-wider mb-1.5 flex items-center space-x-1">
              <Mail className="w-3.5 h-3.5 text-ocean" />
              <span>Adresse Email</span>
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-dark focus:ring-2 focus:ring-ocean focus:outline-none"
              placeholder="votre-email@dariagadir.com"
              autoComplete="username"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-dark uppercase tracking-wider mb-1.5 flex items-center space-x-1">
              <Lock className="w-3.5 h-3.5 text-ocean" />
              <span>Mot de passe</span>
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-dark focus:ring-2 focus:ring-ocean focus:outline-none"
              placeholder="••••••••"
              autoComplete="current-password"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-ocean hover:bg-[#0b3d68] disabled:opacity-60 text-white font-bold py-3.5 rounded-2xl shadow-lg transition-all transform hover:scale-[1.01] cursor-pointer"
          >
            {isSubmitting ? 'Vérification...' : 'Se Connecter au Dashboard'}
          </button>
        </form>

        {/* Back Link */}
        <div className="pt-2 text-center border-t border-slate-100 flex items-center justify-between">
          <button
            onClick={onBackToClient}
            className="text-xs text-slate-500 hover:text-dark inline-flex items-center space-x-1 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Retour au site public</span>
          </button>
          <span className="text-[10px] text-slate-400 flex items-center space-x-1">
            <Home className="w-3 h-3" />
            <span>dariagadir.com</span>
          </span>
        </div>
      </div>
    </div>
  );
};