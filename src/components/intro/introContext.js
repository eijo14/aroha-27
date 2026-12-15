import { createContext, useContext } from 'react';

// The one shared layout id: the intro seal and the header seal use it so
// Motion treats them as a single travelling element.
export const SHARED_LOGO_ID = 'scms-institutional-seal';

export const IntroContext = createContext(null);

const FALLBACK = {
  show: false,
  phase: 'done',
  reduced: false,
  logoReady: true,
  headerLogoLive: true,
  hold: false,
  skip: () => {},
};

export function useIntro() {
  return useContext(IntroContext) ?? FALLBACK;
}
