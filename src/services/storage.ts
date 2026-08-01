import type { Property } from '../types';
import { PROPERTIES } from '../data/properties';

const STORAGE_KEY = 'dariagadir_properties_data_v1';

export const getStoredProperties = (): Property[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(PROPERTIES));
      return PROPERTIES;
    }
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : PROPERTIES;
  } catch (err) {
    console.error('Error reading properties from localStorage:', err);
    return PROPERTIES;
  }
};

export const savePropertiesToStorage = (properties: Property[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(properties));
  } catch (err) {
    console.error('Error saving properties to localStorage:', err);
  }
};

export const resetPropertiesStorage = (): Property[] => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(PROPERTIES));
  } catch (err) {
    console.error('Error resetting properties:', err);
  }
  return PROPERTIES;
};

