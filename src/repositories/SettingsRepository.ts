import AsyncStorage from '@react-native-async-storage/async-storage';
import type { UserSettings } from '../types/settings';

const SETTINGS_STORAGE_KEY = '@settings';

const createDefaultSettings = (): UserSettings => {
  const now = new Date().toISOString();

  return {
    currency: 'EUR',
    weeklyBudget: 0,
    language: 'de',
    createdAt: now,
    updatedAt: now,
  };
};

const mergeWithDefaults = (
  settings: Partial<UserSettings> | null | undefined,
): UserSettings => {
  const defaults = createDefaultSettings();

  if (!settings) {
    return defaults;
  }

  return {
    currency: settings.currency ?? defaults.currency,
    weeklyBudget: settings.weeklyBudget ?? defaults.weeklyBudget,
    language: settings.language ?? defaults.language,
    createdAt: settings.createdAt ?? defaults.createdAt,
    updatedAt: settings.updatedAt ?? defaults.updatedAt,
  };
};

export interface SettingsRepository {
  getSettings(): Promise<UserSettings>;
  saveSettings(settings: UserSettings): Promise<void>;
}

class AsyncStorageSettingsRepository implements SettingsRepository {
  async getSettings(): Promise<UserSettings> {
    const raw = await AsyncStorage.getItem(SETTINGS_STORAGE_KEY);

    if (!raw) {
      const defaults = createDefaultSettings();
      await AsyncStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(defaults));
      return defaults;
    }

    try {
      const parsed = JSON.parse(raw) as Partial<UserSettings>;
      const merged = mergeWithDefaults(parsed);
      return merged;
    } catch {
      const defaults = createDefaultSettings();
      await AsyncStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(defaults));
      return defaults;
    }
  }

  async saveSettings(settings: UserSettings): Promise<void> {
    const normalized = mergeWithDefaults(settings);
    await AsyncStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(normalized));
  }
}

let repository: SettingsRepository = new AsyncStorageSettingsRepository();

export const setSettingsRepository = (nextRepository: SettingsRepository): void => {
  repository = nextRepository;
};

export const getSettings = async (): Promise<UserSettings> => {
  return repository.getSettings();
};

export const saveSettings = async (settings: UserSettings): Promise<void> => {
  await repository.saveSettings(settings);
};
