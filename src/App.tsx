import { useCallback, useEffect, useMemo, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PropertyCard } from './components/PropertyCard';
import { ImageGalleryModal } from './components/ImageGalleryModal';
import { BookingModal } from './components/BookingModal';
import { WhyUsSection } from './components/WhyUsSection';
import { Footer } from './components/Footer';

import { AdminHeader } from './admin/AdminHeader';
import { AdminDashboard } from './admin/AdminDashboard';
import { AdminLogin } from './admin/AdminLogin';

import { useAuth } from './context/AuthContext';
import { useProperties } from './context/PropertyContext';

import type { Property, SearchFilter } from './types';
import { SlidersHorizontal, Sparkles } from 'lucide-react';

const ADMIN_HASH = '#/admin';

function AppRoutes() {
  const { isAuthenticated, logout } = useAuth();
  const { properties, saveProperty, deleteProperty, resetData } = useProperties();

  const [viewMode, setViewMode] = useState<'client' | 'admin'>(() =>
    window.location.hash.startsWith(ADMIN_HASH) ? 'admin' : 'client',
  );

  const [activeTab, setActiveTab] = useState<'all' | 'villa' | 'apartment'>('all');
  const [searchFilter, setSearchFilter] = useState<SearchFilter | null>(null);

  const [selectedGalleryProperty, setSelectedGalleryProperty] = useState<Property | null>(null);
  const [selectedBookingProperty, setSelectedBookingProperty] = useState<Property | null>(null);

  // Hidden admin section reachable only via the #/admin URL (or protected button)
  useEffect(() => {
    const syncViewFromHash = () => {
      setViewMode(window.location.hash.startsWith(ADMIN_HASH) ? 'admin' : 'client');
    };
    window.addEventListener('hashchange', syncViewFromHash);
    return () => window.removeEventListener('hashchange', syncViewFromHash);
  }, []);

  const openAdmin = useCallback(() => {
    window.location.hash = ADMIN_HASH;
  }, []);

  const backToClient = useCallback(() => {
    setViewMode('client');
    window.location.hash = '';
  }, []);

  const handleLogout = () => {
    logout();
    backToClient();
  };

  const handleHeroSearch = (filter: SearchFilter) => {
    setSearchFilter(filter);
    setActiveTab(filter.type);
  };

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      if (activeTab !== 'all' && property.type !== activeTab) return false;
      if (searchFilter && searchFilter.guests > property.maxGuests) return false;
      return true;
    });
  }, [properties, activeTab, searchFilter]);

  const handleOpenDirectWhatsApp = () => {
    const text = encodeURIComponent(
      'Bonjour dariagadir, je souhaite vous contacter pour des informations sur vos villas et appartements.',
    );
    window.open(`https://wa.me/212600000000?text=${text}`, '_blank');
  };

  // -------------------------------------------------------------
  // ADMIN SECTION (protected, hidden from clients)
  // -------------------------------------------------------------
  if (viewMode === 'admin') {
    if (!isAuthenticated) {
      return <AdminLogin onBackToClient={backToClient} />;
    }

    return (
      <div className="min-h-screen bg-slate-50 text-dark flex flex-col font-sans">
        <AdminHeader onBackToClient={backToClient} onResetData={resetData} onLogout={handleLogout} />
        <main className="flex-1">
          <AdminDashboard
            properties={properties}
            onSaveProperty={saveProperty}
            onDeleteProperty={deleteProperty}
            onPreviewProperty={(prop) => setSelectedGalleryProperty(prop)}
          />
        </main>

        <ImageGalleryModal
          property={selectedGalleryProperty}
          onClose={() => setSelectedGalleryProperty(null)}
          onOpenBooking={(prop) => setSelectedBookingProperty(prop)}
        />

        <BookingModal
          property={selectedBookingProperty}
          onClose={() => setSelectedBookingProperty(null)}
        />
      </div>
    );
  }

  // -------------------------------------------------------------
  // CLIENT SHOWCASE & BOOKING LANDING SITE VIEW
  // -------------------------------------------------------------
  return (
    <div className="min-h-screen bg-cream text-dark flex flex-col antialiased selection:bg-sand selection:text-black">
      <Navbar
        onFilterChange={(filter) => {
          setActiveTab(filter);
          const el = document.getElementById('properties');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenWhatsAppDirect={handleOpenDirectWhatsApp}
        onOpenAdmin={openAdmin}
      />

      <HeroSection onSearch={handleHeroSearch} />

      {/* SECTION 2: FEATURED PROPERTIES (Filterable Grid) */}
      <section id="properties" className="py-20 px-4 md:px-12 bg-[#F9F8F6]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-sand font-semibold text-xs uppercase tracking-widest bg-ocean/10 text-ocean px-4 py-1.5 rounded-full border border-ocean/20">
                Catalogue d'Exception
              </span>
              <h2 className="text-3xl md:text-5xl font-bold font-serif text-dark mt-3">
                Nos Hébergements à <span className="italic font-normal text-ocean">Agadir</span>
              </h2>
              <p className="text-slate-600 text-sm md:text-base mt-2">
                Découvrez nos villas privées avec piscine et appartements modernes situés dans les
                plus beaux lieux de la région.
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center space-x-2 bg-white p-1.5 rounded-2xl shadow-sm border border-slate-200 self-start md:self-auto">
              <button
                onClick={() => {
                  setActiveTab('all');
                  setSearchFilter(null);
                }}
                className={`px-5 py-2.5 rounded-xl text-xs md:text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === 'all'
                    ? 'bg-ocean text-white shadow-md'
                    : 'text-slate-600 hover:text-dark hover:bg-slate-50'
                }`}
              >
                Tous ({properties.length})
              </button>

              <button
                onClick={() => {
                  setActiveTab('villa');
                  setSearchFilter(null);
                }}
                className={`px-5 py-2.5 rounded-xl text-xs md:text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === 'villa'
                    ? 'bg-ocean text-white shadow-md'
                    : 'text-slate-600 hover:text-dark hover:bg-slate-50'
                }`}
              >
                Villas de Luxe ({properties.filter((p) => p.type === 'villa').length})
              </button>

              <button
                onClick={() => {
                  setActiveTab('apartment');
                  setSearchFilter(null);
                }}
                className={`px-5 py-2.5 rounded-xl text-xs md:text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === 'apartment'
                    ? 'bg-ocean text-white shadow-md'
                    : 'text-slate-600 hover:text-dark hover:bg-slate-50'
                }`}
              >
                Appartements Modernes ({properties.filter((p) => p.type === 'apartment').length})
              </button>
            </div>
          </div>

          {/* Applied Filter Banner Notice */}
          {searchFilter && (
            <div className="mb-8 p-4 bg-ocean/5 border border-ocean/20 rounded-2xl flex items-center justify-between">
              <div className="flex items-center space-x-3 text-xs md:text-sm text-ocean">
                <SlidersHorizontal className="w-4 h-4 flex-shrink-0" />
                <span>
                  Filtre actif : {searchFilter.guests} personnes min. | Du {searchFilter.checkIn}{' '}
                  au {searchFilter.checkOut}
                </span>
              </div>
              <button
                onClick={() => setSearchFilter(null)}
                className="text-xs text-slate-500 hover:text-dark underline cursor-pointer"
              >
                Réinitialiser les filtres
              </button>
            </div>
          )}

          {/* Properties Responsive Grid */}
          {filteredProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  onOpenGallery={setSelectedGalleryProperty}
                  onOpenBookingModal={setSelectedBookingProperty}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-4 max-w-lg mx-auto my-12">
              <Sparkles className="w-10 h-10 text-sand mx-auto" />
              <h3 className="text-xl font-bold text-dark">
                Aucune propriété disponible pour ces critères
              </h3>
              <p className="text-slate-500 text-xs">
                Essayez de réduire le nombre de personnes ou de changer le type de bien pour voir
                l'ensemble de nos offres.
              </p>
              <button
                onClick={() => {
                  setActiveTab('all');
                  setSearchFilter(null);
                }}
                className="bg-ocean text-white font-semibold px-6 py-2.5 rounded-xl text-xs cursor-pointer"
              >
                Voir tous les hébergements
              </button>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 5: WHY CHOOSE DARIAGADIR */}
      <WhyUsSection />

      {/* SECTION 6: FOOTER */}
      <Footer onFilterChange={setActiveTab} onOpenAdmin={openAdmin} />

      {/* SECTION 3: LIGHTBOX / GALLERY MODAL */}
      <ImageGalleryModal
        property={selectedGalleryProperty}
        onClose={() => setSelectedGalleryProperty(null)}
        onOpenBooking={(prop) => setSelectedBookingProperty(prop)}
      />

      {/* SECTION 4: BOOKING / WHATSAPP MODAL */}
      <BookingModal
        property={selectedBookingProperty}
        initialCheckIn={searchFilter?.checkIn}
        initialCheckOut={searchFilter?.checkOut}
        initialGuests={searchFilter?.guests}
        onClose={() => setSelectedBookingProperty(null)}
      />
    </div>
  );
}

export default AppRoutes;
