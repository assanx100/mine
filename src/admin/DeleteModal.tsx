import { AlertTriangle, X } from 'lucide-react';
import type { Property } from '../types';

interface DeleteModalProps {
  property: Property;
  onConfirm: () => void;
  onCancel: () => void;
}

export const DeleteModal = ({ property, onConfirm, onCancel }: DeleteModalProps) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark/75 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-100 p-6 space-y-5">
        <div className="flex justify-between items-start">
          <div className="w-12 h-12 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <button onClick={onCancel} className="p-2 text-slate-400 hover:text-dark">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div>
          <h3 className="text-lg font-bold text-dark">Confirmer la suppression</h3>
          <p className="text-xs text-slate-600 mt-1">
            Voulez-vous vraiment supprimer le bien{' '}
            <span className="font-semibold text-dark">"{property.title}"</span> ? Cette action est
            définitive et irréversible.
          </p>
        </div>

        <div className="flex space-x-3 pt-2">
          <button
            onClick={onCancel}
            className="w-1/2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-2.5 rounded-xl text-xs transition-colors"
          >
            Annuler
          </button>
          <button
            onClick={onConfirm}
            className="w-1/2 bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 rounded-xl text-xs shadow-md transition-colors"
          >
            Supprimer définitivement
          </button>
        </div>
      </div>
    </div>
  );
};
