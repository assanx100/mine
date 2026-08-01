import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { Property } from '../types';
import {
  getStoredProperties,
  savePropertiesToStorage,
  resetPropertiesStorage,
} from '../services/storage';

interface PropertyContextValue {
  properties: Property[];
  saveProperty: (property: Property) => void;
  deleteProperty: (id: string) => void;
  resetData: () => void;
}

const PropertyContext = createContext<PropertyContextValue | undefined>(undefined);

export const PropertyProvider = ({ children }: { children: ReactNode }) => {
  const [properties, setProperties] = useState<Property[]>(() => getStoredProperties());

  const saveProperty = (propertyToSave: Property) => {
    const exists = properties.some((p) => p.id === propertyToSave.id);
    const updated = exists
      ? properties.map((p) => (p.id === propertyToSave.id ? propertyToSave : p))
      : [propertyToSave, ...properties];

    setProperties(updated);
    savePropertiesToStorage(updated);
  };

  const deleteProperty = (id: string) => {
    const updated = properties.filter((p) => p.id !== id);
    setProperties(updated);
    savePropertiesToStorage(updated);
  };

  const resetData = () => {
    const reset = resetPropertiesStorage();
    setProperties(reset);
  };

  return (
    <PropertyContext.Provider value={{ properties, saveProperty, deleteProperty, resetData }}>
      {children}
    </PropertyContext.Provider>
  );
};

export const useProperties = (): PropertyContextValue => {
  const context = useContext(PropertyContext);
  if (!context) {
    throw new Error('useProperties must be used within a PropertyProvider');
  }
  return context;
};
