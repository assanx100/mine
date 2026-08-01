import { useMemo, useState } from 'react';
import {
  Building2,
  Home,
  Hotel,
  Plus,
  Search,
  Edit3,
  Trash2,
  MapPin,
  Waves,
  Wifi,
  Wind,
  SlidersHorizontal,
  Eye,
} from 'lucide-react';
import type { Property } from '../types';
import { PropertyFormModal } from './PropertyFormModal';
import { DeleteModal } from './DeleteModal';

interface AdminDashboardProps {
  properties: Property[];
  onSaveProperty: (property: Property) => void;
  onDeleteProperty: (id: string) => void;
  onPreviewProperty: (property: Property) => void;
}

export const AdminDashboard = ({
  properties,
  onSaveProperty,
  onDeleteProperty,
  onPreviewProperty,
}: AdminDashboardProps) => {
  const [activeTypeTab, setActiveTypeTab] = useState<'all' | 'villa' | 'apartment'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [deletingProperty, setDeletingProperty] = useState<Property | null>(null);

  const totalCount = properties.length;
  const villasCount = properties.filter((p) => p.type === 'villa').length;
  const apartmentsCount = properties.filter((p) => p.type === 'apartment').length;

  const filteredList = useMemo(() => {
    return properties.filter((p) => {
      if (activeTypeTab !== 'all' && p.type !== activeTypeTab) return false;
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase();
        return (
          p.title.toLowerCase().includes(query) || p.location.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [properties, activeTypeTab, searchTerm]);

  const handleOpenAddForm = () => {
    setEditingProperty(null);
    setIsFormOpen(true);
  };

  const handleOpenEditForm = (property: Property) => {
    setEditingProperty(property);
    setIsFormOpen(true);
  };

  const handleConfirmDelete = () => {
    if (deletingProperty) {
      onDeleteProperty(deletingProperty.id);
      setDeletingProperty(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-dark pb-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 space-y-8">
        {/* Title & Top Action */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-serif text-dark">Tableau de Bord Admin</h1>
            <p className="text-xs md:text-sm text-slate-500 mt-1">
              Gérez vos villas, appartements, tarifs et galeries photos/vidéos pour le site
              dariagadir.
            </p>
          </div>

          <button
            onClick={handleOpenAddForm}
            className="bg-ocean hover:bg-[#0b3d68] text-white font-semibold px-5 py-3 rounded-2xl flex items-center justify-center space-x-2 shadow-lg transition-all transform hover:scale-[1.02] cursor-pointer"
          >
            <Plus className="w-5 h-5 text-sand" />
            <span>+ Ajouter un nouveau bien</span>
          </button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm flex items-center space-x-4">
            <div className="p-4 bg-ocean/10 text-ocean rounded-2xl">
              <Building2 className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs text-slate-400 uppercase font-semibold">
                Total Hébergements
              </span>
              <div className="text-3xl font-extrabold text-dark mt-0.5">{totalCount}</div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm flex items-center space-x-4">
            <div className="p-4 bg-amber-500/10 text-amber-600 rounded-2xl">
              <Home className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs text-slate-400 uppercase font-semibold">Villas de Luxe</span>
              <div className="text-3xl font-extrabold text-dark mt-0.5">{villasCount}</div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm flex items-center space-x-4">
            <div className="p-4 bg-emerald-500/10 text-emerald-600 rounded-2xl">
              <Hotel className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs text-slate-400 uppercase font-semibold">
                Appartements Modernes
              </span>
              <div className="text-3xl font-extrabold text-dark mt-0.5">{apartmentsCount}</div>
            </div>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white p-4 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2 w-full md:w-auto">
            <button
              onClick={() => setActiveTypeTab('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTypeTab === 'all'
                  ? 'bg-ocean text-white shadow'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Tous ({totalCount})
            </button>
            <button
              onClick={() => setActiveTypeTab('villa')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTypeTab === 'villa'
                  ? 'bg-ocean text-white shadow'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Villas ({villasCount})
            </button>
            <button
              onClick={() => setActiveTypeTab('apartment')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTypeTab === 'apartment'
                  ? 'bg-ocean text-white shadow'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Appartements ({apartmentsCount})
            </button>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Rechercher par titre ou quartier..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-xs text-dark focus:ring-2 focus:ring-ocean focus:outline-none"
            />
          </div>
        </div>

        {/* Properties Table */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100">
                  <th className="py-4 px-6">Propriété</th>
                  <th className="py-4 px-4">Type</th>
                  <th className="py-4 px-4">Quartier</th>
                  <th className="py-4 px-4">Tarif (DH)</th>
                  <th className="py-4 px-4">Équipements</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 text-xs">
                {filteredList.length > 0 ? (
                  filteredList.map((property) => (
                    <tr key={property.id} className="hover:bg-slate-50/60 transition-colors group">
                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-3">
                          <div className="w-14 h-14 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0 border border-slate-200">
                            <img
                              src={property.images[0]}
                              alt={property.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <span className="font-bold text-dark text-sm block group-hover:text-ocean transition-colors">
                              {property.title}
                            </span>
                            <span className="text-[11px] text-slate-400 font-medium">
                              {property.bedrooms} Ch. • {property.bathrooms} SDB •{' '}
                              {property.maxGuests} Max
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            property.type === 'villa'
                              ? 'bg-ocean/10 text-ocean border border-ocean/20'
                              : 'bg-amber-500/10 text-amber-600 border border-amber-500/20'
                          }`}
                        >
                          {property.type === 'villa' ? 'Villa' : 'Appartement'}
                        </span>
                      </td>

                      <td className="py-4 px-4">
                        <div className="flex items-center space-x-1 text-slate-600">
                          <MapPin className="w-3.5 h-3.5 text-sand flex-shrink-0" />
                          <span>{property.location}</span>
                        </div>
                      </td>

                      <td className="py-4 px-4">
                        <div className="font-extrabold text-dark text-sm">
                          {property.priceDH} DH
                        </div>
                        <div className="text-[10px] text-slate-400">
                          ~{property.priceEUR} € / nuit
                        </div>
                      </td>

                      <td className="py-4 px-4">
                        <div className="flex items-center space-x-2 text-slate-500">
                          {property.hasPool && (
                            <span title="Piscine">
                              <Waves className="w-3.5 h-3.5 text-ocean" />
                            </span>
                          )}
                          {property.hasWifi && (
                            <span title="WiFi">
                              <Wifi className="w-3.5 h-3.5 text-ocean" />
                            </span>
                          )}
                          {property.hasAC && (
                            <span title="Climatisation">
                              <Wind className="w-3.5 h-3.5 text-ocean" />
                            </span>
                          )}
                        </div>
                      </td>

                      <td className="py-4 px-6 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            onClick={() => onPreviewProperty(property)}
                            className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl transition-colors"
                            title="Aperçu rapide"
                          >
                            <Eye className="w-4 h-4" />
                          </button>

                          <button
                            onClick={() => handleOpenEditForm(property)}
                            className="p-2 bg-ocean/10 hover:bg-ocean hover:text-white text-ocean rounded-xl transition-colors font-semibold flex items-center space-x-1"
                            title="Éditer le bien"
                          >
                            <Edit3 className="w-4 h-4" />
                            <span className="hidden lg:inline text-xs">Éditer</span>
                          </button>

                          <button
                            onClick={() => setDeletingProperty(property)}
                            className="p-2 bg-red-50 hover:bg-red-600 hover:text-white text-red-600 rounded-xl transition-colors font-semibold flex items-center space-x-1"
                            title="Supprimer le bien"
                          >
                            <Trash2 className="w-4 h-4" />
                            <span className="hidden lg:inline text-xs">Supprimer</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-400">
                      <SlidersHorizontal className="w-8 h-8 mx-auto mb-2 opacity-50" />
                      <span>Aucun hébergement ne correspond à vos filtres.</span>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modals */}
      {isFormOpen && (
        <PropertyFormModal
          propertyToEdit={editingProperty}
          onSave={(savedProp) => {
            onSaveProperty(savedProp);
            setIsFormOpen(false);
          }}
          onClose={() => setIsFormOpen(false)}
        />
      )}

      {deletingProperty && (
        <DeleteModal
          property={deletingProperty}
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeletingProperty(null)}
        />
      )}
    </div>
  );
};
