import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

import en from "./messages/en.json";
import id from "./messages/id.json";

export const LOCALES = ["id", "en"] as const;
export type Locale = (typeof LOCALES)[number];

type Leaves<T> = {
  [K in keyof T & string]: T[K] extends string ? K : `${K}.${Leaves<T[K]>}`;
}[keyof T & string];

/** Every valid translation key, derived from the Indonesian messages. */
export type MessageKey = Leaves<typeof id>;

// `typeof id` makes the type check fail when en.json is missing a key.
const messages: Record<Locale, typeof id> = { id, en };

const STORAGE_KEY = "lumora.locale";
const DEFAULT_LOCALE: Locale = "id";

type I18n = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: MessageKey, values?: Record<string, string | number>) => string;
};

const I18nContext = createContext<I18n | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);

  // Restore the language chosen in a previous session.
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((saved) => {
        if (saved === "id" || saved === "en") setLocaleState(saved);
      })
      .catch(() => {});
  }, []);

  const value = useMemo<I18n>(
    () => ({
      locale,
      setLocale: (next) => {
        setLocaleState(next);
        AsyncStorage.setItem(STORAGE_KEY, next).catch(() => {});
      },
      t: (key, values) => {
        const text = key
          .split(".")
          .reduce<any>((node, part) => node[part], messages[locale]) as string;
        return text.replace(/\{(\w+)\}/g, (match, name) => String(values?.[name] ?? match));
      },
    }),
    [locale]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useI18n must be used inside I18nProvider");
  return context;
}
