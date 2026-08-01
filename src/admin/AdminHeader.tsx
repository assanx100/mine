import { ExternalLink, LogOut, RefreshCw, UserCheck } from 'lucide-react';

interface AdminHeaderProps {
  onBackToClient: () => void;
  onResetData: () => void;
  onLogout: () => void;
}

export const AdminHeader = ({ onBackToClient, onResetData, onLogout }: AdminHeaderProps) => {
  return (
    <header className="bg-dark text-white border-b border-white/10 sticky top-0 z-40 px-4 md:px-8 py-4 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand & Admin Badge */}
        <div className="flex items-center space-x-3">
          <span className="font-serif font-bold text-2xl text-white">
            dariagadir<span className="text-sand">.</span>
          </span>
          <span className="bg-sand/20 border border-sand/40 text-sand text-xs px-2.5 py-1 rounded-full font-semibold">
            Admin
          </span>
        </div>

        {/* Right Actions */}
        <div className="flex items-center space-x-3">
          <button
            onClick={onBackToClient}
            className="hidden sm:flex items-center space-x-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-all"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Voir le site public</span>
          </button>

          <button
            onClick={onResetData}
            title="Restaurer la liste initiale de démonstration"
            className="flex items-center space-x-1.5 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 text-xs font-semibold px-3 py-2 rounded-xl transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Réinitialiser les données de démonstration</span>
          </button>

          <div className="h-6 w-px bg-white/15 hidden sm:block" />

          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-ocean rounded-full flex items-center justify-center text-sand font-bold text-xs">
              <UserCheck className="w-4 h-4" />
            </div>

            <button
              onClick={onLogout}
              className="bg-red-500/20 hover:bg-red-600 hover:text-white text-red-300 text-xs font-semibold px-3 py-2 rounded-xl transition-all flex items-center space-x-1"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Déconnexion</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
