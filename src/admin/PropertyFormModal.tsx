import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent, DragEvent, FormEvent } from 'react';
import {
  X,
  Plus,
  Trash2,
  Image as ImageIcon,
  Video,
  Sparkles,
  UploadCloud,
  Link2,
  Star,
  ShieldAlert,
} from 'lucide-react';
import type { Property, PropertyType } from '../types';

interface PropertyFormModalProps {
  propertyToEdit: Property | null;
  onSave: (property: Property) => void;
  onClose: () => void;
}

interface MediaItem {
  id: string;
  kind: 'image' | 'video';
  url: string;
  isObjectUrl: boolean;
}

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80';

const MAX_VIDEO_BASE64_BYTES = 1.5 * 1024 * 1024;

const readImageAsDataUrl = (file: File, maxDim = 1600): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error);
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        if (scale === 1 || !img.width || !img.height) {
          resolve(reader.result as string);
          return;
        }
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => resolve(reader.result as string);
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });

const readVideoAsDataUrl = (file: File): Promise<string | null> =>
  new Promise((resolve, reject) => {
    if (file.size > MAX_VIDEO_BASE64_BYTES) {
      resolve(null);
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error);
    reader.onload = () => resolve(reader.result as string);
    reader.readAsDataURL(file);
  });

export const PropertyFormModal = ({
  propertyToEdit,
  onSave,
  onClose,
}: PropertyFormModalProps) => {
  const isEditing = Boolean(propertyToEdit);

  const [title, setTitle] = useState('');
  const [type, setType] = useState<PropertyType>('villa');
  const [location, setLocation] = useState('');
  const [priceDH, setPriceDH] = useState(2000);
  const [bedrooms, setBedrooms] = useState(3);
  const [bathrooms, setBathrooms] = useState(2);
  const [maxGuests, setMaxGuests] = useState(6);

  const [hasPool, setHasPool] = useState(true);
  const [hasWifi, setHasWifi] = useState(true);
  const [hasAC, setHasAC] = useState(true);
  const [hasParking, setHasParking] = useState(true);
  const [hasSeaView, setHasSeaView] = useState(false);

  const [media, setMedia] = useState<MediaItem[]>([]);
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [isDragOver, setIsDragOver] = useState(false);
  const [formError, setFormError] = useState('');
  const [storageWarning, setStorageWarning] = useState('');

  const [description, setDescription] = useState('');
  const [badge, setBadge] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (propertyToEdit) {
      setTitle(propertyToEdit.title);
      setType(propertyToEdit.type);
      setLocation(propertyToEdit.location);
      setPriceDH(propertyToEdit.priceDH);
      setBedrooms(propertyToEdit.bedrooms);
      setBathrooms(propertyToEdit.bathrooms);
      setMaxGuests(propertyToEdit.maxGuests);
      setHasPool(propertyToEdit.hasPool);
      setHasWifi(propertyToEdit.hasWifi);
      setHasAC(propertyToEdit.hasAC);
      setHasParking(propertyToEdit.hasParking ?? false);
      setHasSeaView(propertyToEdit.hasSeaView ?? false);
      setDescription(propertyToEdit.description);
      setBadge(propertyToEdit.badge || '');

      const imageItems: MediaItem[] = propertyToEdit.images.map((url) => ({
        id: `media-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
        kind: 'image',
        url,
        isObjectUrl: url.startsWith('blob:'),
      }));

      const existingVideo = propertyToEdit.videoUrl || '';
      if (existingVideo.startsWith('data:') || existingVideo.startsWith('blob:')) {
        setMedia([
          ...imageItems,
          {
            id: `media-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
            kind: 'video',
            url: existingVideo,
            isObjectUrl: existingVideo.startsWith('blob:'),
          },
        ]);
        setVideoUrl('');
      } else {
        setMedia(imageItems);
        setVideoUrl(existingVideo);
      }
    } else {
      setMedia([]);
      setImageUrlInput('');
      setVideoUrl('');
      setFormError('');
      setStorageWarning('');
    }
  }, [propertyToEdit]);

  const addFiles = (fileList: FileList | File[]) => {
    const files = Array.from(fileList);
    for (const file of files) {
      const isImage = file.type.startsWith('image/');
      const isVideo = file.type.startsWith('video/');
      if (!isImage && !isVideo) continue;

      const id = `media-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
      const objectUrl = URL.createObjectURL(file);
      setMedia((prev) => [
        ...prev,
        { id, kind: isVideo ? 'video' : 'image', url: objectUrl, isObjectUrl: true },
      ]);

      const loadDataUrl = isImage ? readImageAsDataUrl(file) : readVideoAsDataUrl(file);
      loadDataUrl
        .then((dataUrl) => {
          if (!dataUrl) return;
          setMedia((prev) =>
            prev.map((m) => (m.id === id ? { ...m, url: dataUrl, isObjectUrl: false } : m)),
          );
          URL.revokeObjectURL(objectUrl);
        })
        .catch(() => {
          // keep the object URL preview when conversion fails
        });
    }
  };

  const handleFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) {
      addFiles(e.target.files);
    }
    e.target.value = '';
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files?.length) {
      addFiles(e.dataTransfer.files);
    }
  };

  const removeMedia = (id: string) => {
    setMedia((prev) => {
      const target = prev.find((m) => m.id === id);
      if (target?.isObjectUrl) {
        URL.revokeObjectURL(target.url);
      }
      return prev.filter((m) => m.id !== id);
    });
  };

  const setCoverImage = (id: string) => {
    setMedia((prev) => {
      const idx = prev.findIndex((m) => m.id === id);
      if (idx <= 0 || prev[idx].kind !== 'image') return prev;
      const next = [...prev];
      const [item] = next.splice(idx, 1);
      next.unshift(item);
      return next;
    });
  };

  const handleAddImageUrl = () => {
    const url = imageUrlInput.trim();
    if (!url) return;
    setMedia((prev) => [
      ...prev,
      { id: `media-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`, kind: 'image', url, isObjectUrl: false },
    ]);
    setImageUrlInput('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    const images = media.filter((m) => m.kind === 'image').map((m) => m.url);
    const uploadedVideo = media.find((m) => m.kind === 'video');
    const finalVideoUrl = uploadedVideo?.url || videoUrl.trim() || undefined;

    if (images.length === 0) {
      setFormError('Veuillez ajouter au moins une photo (import direct ou lien URL).');
      return;
    }

    const hasSessionOnlyVideo =
      finalVideoUrl?.startsWith('blob:') || media.some((m) => m.kind === 'video' && m.isObjectUrl);

    const updatedProperty: Property = {
      id: propertyToEdit ? propertyToEdit.id : `prop-${Date.now()}`,
      title: title.trim() || 'Nouveau bien',
      type,
      location: location.trim() || 'Agadir',
      priceDH: Number(priceDH),
      priceEUR: Math.round(Number(priceDH) / 10),
      bedrooms: Number(bedrooms),
      bathrooms: Number(bathrooms),
      maxGuests: Number(maxGuests),
      hasPool,
      hasWifi,
      hasAC,
      hasParking,
      hasSeaView,
      images: images.length > 0 ? images : [FALLBACK_IMAGE],
      videoUrl: finalVideoUrl,
      description: description.trim() || "Superbe bien d'exception à Agadir.",
      badge: badge.trim() || undefined,
      featured: propertyToEdit ? propertyToEdit.featured : true,
      createdAt: propertyToEdit?.createdAt || new Date().toISOString(),
    };

    try {
      onSave(updatedProperty);
      if (hasSessionOnlyVideo) {
        setStorageWarning(
          'Bien enregistré. Note : la vidéo importée est trop volumineuse pour le stockage local (localStorage) et ne sera visible que pendant cette session.',
        );
      }
    } catch {
      setFormError(
        'Enregistrement impossible : le stockage local est saturé. Supprimez des médias ou réduisez la taille des fichiers avant de réessayer.',
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark/80 backdrop-blur-md animate-fade-in">
      <div className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-slate-100 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-dark text-white p-6 relative flex items-center justify-between border-b border-white/10 flex-shrink-0">
          <div>
            <span className="text-sand text-xs font-bold uppercase tracking-wider block">
              {isEditing ? 'Éditer la propriété' : 'Nouveau bien'}
            </span>
            <h2 className="text-2xl font-bold font-serif">
              {isEditing ? propertyToEdit?.title : 'Ajouter un Hébergement'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Basic Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-dark uppercase tracking-wider mb-1">
                Titre du bien *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="ex: Villa Ocean Breeze & Infinity Pool"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-dark focus:ring-2 focus:ring-ocean focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-dark uppercase tracking-wider mb-1">
                Type de Hébergement *
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as PropertyType)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-dark focus:ring-2 focus:ring-ocean focus:outline-none"
              >
                <option value="villa">Villa de Luxe</option>
                <option value="apartment">Appartement Moderne</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-dark uppercase tracking-wider mb-1">
                Quartier / Localisation *
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="ex: Taghazout Bay, Marina Agadir, Sonaba..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-dark focus:ring-2 focus:ring-ocean focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-dark uppercase tracking-wider mb-1">
                Prix par nuit (DH) *
              </label>
              <input
                type="number"
                value={priceDH}
                onChange={(e) => setPriceDH(Number(e.target.value))}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-dark focus:ring-2 focus:ring-ocean focus:outline-none"
                required
              />
              <span className="text-[10px] text-slate-400 mt-1 block">
                Équivaut à environ ~{Math.round(priceDH / 10)} €
              </span>
            </div>
          </div>

          {/* Specs / Capacity */}
          <div className="grid grid-cols-3 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <div>
              <label className="block text-[11px] font-bold text-dark uppercase mb-1">Chambres</label>
              <input
                type="number"
                min={1}
                value={bedrooms}
                onChange={(e) => setBedrooms(Number(e.target.value))}
                className="w-full bg-white border border-slate-200 rounded-xl p-2 text-xs text-center font-bold"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-dark uppercase mb-1">Salles de bain</label>
              <input
                type="number"
                min={1}
                value={bathrooms}
                onChange={(e) => setBathrooms(Number(e.target.value))}
                className="w-full bg-white border border-slate-200 rounded-xl p-2 text-xs text-center font-bold"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-dark uppercase mb-1">Capacité Max</label>
              <input
                type="number"
                min={1}
                value={maxGuests}
                onChange={(e) => setMaxGuests(Number(e.target.value))}
                className="w-full bg-white border border-slate-200 rounded-xl p-2 text-xs text-center font-bold"
              />
            </div>
          </div>

          {/* Amenities */}
          <div>
            <label className="block text-xs font-bold text-dark uppercase tracking-wider mb-2">
              Équipements & Prestations
            </label>
            <div className="flex flex-wrap gap-4 text-xs font-medium text-slate-700 bg-cream p-4 rounded-2xl border border-sand/30">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasPool}
                  onChange={(e) => setHasPool(e.target.checked)}
                  className="rounded text-ocean focus:ring-ocean"
                />
                <span>Piscine Privée</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasWifi}
                  onChange={(e) => setHasWifi(e.target.checked)}
                  className="rounded text-ocean focus:ring-ocean"
                />
                <span>WiFi Haut Débit</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasAC}
                  onChange={(e) => setHasAC(e.target.checked)}
                  className="rounded text-ocean focus:ring-ocean"
                />
                <span>Climatisation</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasParking}
                  onChange={(e) => setHasParking(e.target.checked)}
                  className="rounded text-ocean focus:ring-ocean"
                />
                <span>Parking Sécurisé</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasSeaView}
                  onChange={(e) => setHasSeaView(e.target.checked)}
                  className="rounded text-ocean focus:ring-ocean"
                />
                <span>Vue sur Mer</span>
              </label>
            </div>
          </div>

          {/* Media Section */}
          <div className="space-y-4 border-t border-slate-100 pt-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-ocean flex items-center space-x-1.5">
              <ImageIcon className="w-4 h-4" />
              <span>Photos & Vidéos (import direct depuis l'appareil)</span>
            </h3>

            {/* Drag & Drop Zone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragOver(true);
              }}
              onDragLeave={() => setIsDragOver(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`cursor-pointer rounded-2xl border-2 border-dashed p-8 text-center transition-all ${
                isDragOver
                  ? 'border-ocean bg-ocean/5 scale-[1.01]'
                  : 'border-slate-300 hover:border-ocean hover:bg-ocean/5'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,video/*"
                multiple
                onChange={handleFileInputChange}
                className="hidden"
              />
              <UploadCloud
                className={`w-10 h-10 mx-auto mb-3 ${isDragOver ? 'text-ocean' : 'text-slate-400'}`}
              />
              <p className="text-sm font-bold text-dark">
                Glissez-déposez vos photos & vidéos ici
              </p>
              <p className="text-xs text-slate-500 mt-1 mb-4">
                ou cliquez pour parcourir (JPG, PNG, GIF, WEBP, MP4, MOV, WEBM...)
              </p>
              <span className="inline-flex items-center space-x-1.5 bg-ocean text-white text-xs font-semibold px-5 py-2.5 rounded-xl shadow-md">
                <Plus className="w-4 h-4" />
                <span>Parcourir depuis l'appareil</span>
              </span>
            </div>

            {/* Media Preview Gallery */}
            {media.length > 0 && (
              <div>
                <label className="block text-xs font-semibold text-dark mb-2">
                  Galerie de médias ({media.length})
                  <span className="text-slate-400 font-normal"> — survolez pour afficher les actions</span>
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                  {media.map((item, idx) => (
                    <div
                      key={item.id}
                      className="relative group aspect-square rounded-xl overflow-hidden border border-slate-200 bg-black"
                    >
                      {item.kind === 'image' ? (
                        <img src={item.url} alt="Média" className="w-full h-full object-cover" />
                      ) : (
                        <video
                          src={item.url}
                          className="w-full h-full object-cover"
                          muted
                          playsInline
                          preload="metadata"
                        />
                      )}

                      {/* Cover badge */}
                      {item.kind === 'image' && idx === 0 && (
                        <span className="absolute top-1 left-1 bg-sand text-black text-[9px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded-md flex items-center space-x-0.5 shadow">
                          <Star className="w-2.5 h-2.5 fill-current" />
                          <span>Principale</span>
                        </span>
                      )}

                      {/* Video badge */}
                      {item.kind === 'video' && (
                        <span className="absolute top-1 left-1 bg-ocean/90 text-white text-[9px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded-md flex items-center space-x-0.5 shadow">
                          <Video className="w-2.5 h-2.5" />
                          <span>Vidéo</span>
                        </span>
                      )}

                      {/* Session-only badge for oversized videos */}
                      {item.kind === 'video' && item.isObjectUrl && (
                        <span className="absolute bottom-1 left-1 right-1 bg-black/70 text-white text-[8px] text-center px-1 py-0.5 rounded">
                          Session uniquement
                        </span>
                      )}

                      {/* Hover overlay actions */}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-1.5">
                        {item.kind === 'image' && idx !== 0 && (
                          <button
                            type="button"
                            onClick={() => setCoverImage(item.id)}
                            title="Définir comme photo principale"
                            className="p-1.5 bg-white/90 hover:bg-sand text-dark rounded-full"
                          >
                            <Star className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => removeMedia(item.id)}
                          title="Supprimer ce média"
                          className="p-1.5 bg-red-600 hover:bg-red-700 text-white rounded-full"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Always-visible X (top right) */}
                      <button
                        type="button"
                        onClick={() => removeMedia(item.id)}
                        title="Supprimer ce média"
                        className="absolute top-1 right-1 bg-red-600 text-white p-1 rounded-full shadow-md opacity-90 hover:opacity-100"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
                <p className="text-[10px] text-slate-400 mt-1.5">
                  La première photo sert de couverture sur le site public. Cliquez sur l'étoile d'une autre photo pour la définir en couverture.
                </p>
              </div>
            )}

            {/* Add image by URL (optional) */}
            <div>
              <label className="block text-xs font-semibold text-dark mb-1 flex items-center space-x-1">
                <Link2 className="w-3.5 h-3.5 text-ocean" />
                <span>Ajouter une photo par lien URL (optionnel)</span>
              </label>
              <div className="flex space-x-2">
                <input
                  type="url"
                  value={imageUrlInput}
                  onChange={(e) => setImageUrlInput(e.target.value)}
                  placeholder="Coller l'URL d'une photo..."
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-dark focus:ring-2 focus:ring-ocean focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddImageUrl}
                  className="bg-ocean hover:bg-[#0b3d68] text-white px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1"
                >
                  <Plus className="w-4 h-4" />
                  <span>Ajouter</span>
                </button>
              </div>
            </div>

            {/* Video link (YouTube / MP4) */}
            <div>
              <label className="block text-xs font-semibold text-dark mb-1 flex items-center space-x-1">
                <Video className="w-3.5 h-3.5 text-ocean" />
                <span>Lien vidéo / visite virtuelle (YouTube ou MP4 — optionnel)</span>
              </label>
              <input
                type="url"
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                placeholder="https://www.youtube.com/embed/... ou https://.../video.mp4"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-dark focus:ring-2 focus:ring-ocean focus:outline-none"
              />
            </div>
          </div>

          {/* Description & Badge */}
          <div className="space-y-4 border-t border-slate-100 pt-4">
            <div>
              <label className="block text-xs font-bold text-dark uppercase tracking-wider mb-1">
                Badge Personnalisé (Optionnel)
              </label>
              <input
                type="text"
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                placeholder="ex: Coup de Cœur, Exclusivité, Rooftop Privé..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-dark focus:ring-2 focus:ring-ocean focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-dark uppercase tracking-wider mb-1">
                Description Détaillée *
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Décrivez les atouts majeurs, le style architectural et le confort du bien..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-dark focus:ring-2 focus:ring-ocean focus:outline-none"
                required
              />
            </div>
          </div>

          {/* Form error */}
          {formError && (
            <div className="bg-red-50 text-red-600 border border-red-200 text-xs rounded-xl p-3 flex items-start space-x-2">
              <ShieldAlert className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>{formError}</span>
            </div>
          )}

          {/* Storage warning */}
          {storageWarning && (
            <div className="bg-amber-50 text-amber-700 border border-amber-200 text-xs rounded-xl p-3">
              {storageWarning}
            </div>
          )}

          {/* Actions */}
          <div className="flex space-x-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="w-1/2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 rounded-xl text-xs transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="w-1/2 bg-ocean hover:bg-[#0b3d68] text-white font-bold py-3 rounded-xl text-xs shadow-md transition-colors flex items-center justify-center space-x-1.5"
            >
              <Sparkles className="w-4 h-4 text-sand" />
              <span>{isEditing ? 'Enregistrer les modifications' : "Créer l'hébergement"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
