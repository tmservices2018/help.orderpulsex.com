'use client'

import { createContext, useContext } from 'react'

/** Public-site features that the admin can switch on or off under SEO & scripts. */
const Features = createContext({ voiceSearch: false })

export function FeaturesProvider({ voiceSearch, children }: { voiceSearch: boolean; children: React.ReactNode }) {
  return <Features.Provider value={{ voiceSearch }}>{children}</Features.Provider>
}

export const useFeatures = () => useContext(Features)
