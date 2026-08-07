import React, { createContext, useContext, useState, useEffect } from 'react';
import { AccessibilitySettings } from '../types/accessibility';

interface AccessibilityContextType {
  settings: AccessibilitySettings;
  toggleHighContrast: () => void;
  toggleLargeText: () => void;
  toggleReducedMotion: () => void;
  toggleVoiceReadout: () => void;
  toggleWheelchairMode: () => void;
}

const defaultSettings: AccessibilitySettings = {
  highContrast: false,
  largeText: false,
  reducedMotion: false,
  voiceReadout: false,
  wheelchairMode: false,
};

const AccessibilityContext = createContext<AccessibilityContextType>({
  settings: defaultSettings,
  toggleHighContrast: () => {},
  toggleLargeText: () => {},
  toggleReducedMotion: () => {},
  toggleVoiceReadout: () => {},
  toggleWheelchairMode: () => {},
});

export const AccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<AccessibilitySettings>(() => {
    const saved = localStorage.getItem('guideeye_accessibility');
    return saved ? JSON.parse(saved) : defaultSettings;
  });

  useEffect(() => {
    localStorage.setItem('guideeye_accessibility', JSON.stringify(settings));

    const root = document.documentElement;
    if (settings.highContrast) root.classList.add('high-contrast');
    else root.classList.remove('high-contrast');

    if (settings.largeText) root.classList.add('large-text');
    else root.classList.remove('large-text');

    if (settings.reducedMotion) root.classList.add('reduced-motion');
    else root.classList.remove('reduced-motion');
  }, [settings]);

  const toggleHighContrast = () => setSettings((s) => ({ ...s, highContrast: !s.highContrast }));
  const toggleLargeText = () => setSettings((s) => ({ ...s, largeText: !s.largeText }));
  const toggleReducedMotion = () => setSettings((s) => ({ ...s, reducedMotion: !s.reducedMotion }));
  const toggleVoiceReadout = () => setSettings((s) => ({ ...s, voiceReadout: !s.voiceReadout }));
  const toggleWheelchairMode = () => setSettings((s) => ({ ...s, wheelchairMode: !s.wheelchairMode }));

  return (
    <AccessibilityContext.Provider
      value={{
        settings,
        toggleHighContrast,
        toggleLargeText,
        toggleReducedMotion,
        toggleVoiceReadout,
        toggleWheelchairMode,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => useContext(AccessibilityContext);
