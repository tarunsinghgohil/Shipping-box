import React, { createContext, useContext, useEffect, useState } from 'react';
import axios from 'axios';

export type Box = {
  id: string;
  receiver: string;
  weight: number;
  colorRgb: string;
  country: string;
  cost: number;
  isoColor?: string;
};

type Context = {
  boxes: Box[];
  addBox: (b: Omit<Box,'id'|'cost'> & { weight: number }) => Promise<void>;
  reload: () => Promise<void>;
};

const BoxesContext = createContext<Context | undefined>(undefined);

export const BoxesProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [boxes, setBoxes] = useState<Box[]>([]);

  async function reload() {
    try {
      const res = await axios.get('/api/boxes');
      setBoxes(res.data || []);
      localStorage.setItem('boxes', JSON.stringify(res.data || []));
    } catch (e) {
      // fallback to localStorage
      const raw = localStorage.getItem('boxes');
      if (raw) setBoxes(JSON.parse(raw));
    }
  }

  useEffect(() => {
    reload();
  }, []);

  async function addBox(b: Omit<Box,'id'|'cost'> & { weight: number }) {
    // compute id & cost here
    const id = (Date.now() + Math.random()).toString(36);
    const multiplier = (()=>{
      const m:Record<string,number>= {
        Sweden: Number(import.meta.env.VITE_SWEDEN) || 7.35,
        China: Number(import.meta.env.VITE_CHINA) || 11.53,
        Brazil: Number(import.meta.env.VITE_BRAZIL) || 15.63,
        Australia: Number(import.meta.env.VITE_AUSTRALIA) || 50.09
      };
      return m[b.country] ?? 0;
    })();
    const cost = Number((b.weight * multiplier).toFixed(2));
    const box = { id, cost, ...b };

    try {
      await axios.post('/api/boxes', box);
      setBoxes(prev => {
        const next = [...prev, box];
        localStorage.setItem('boxes', JSON.stringify(next));
        return next;
      });
    } catch (e) {
      // fallback: save to localStorage only
      setBoxes(prev => {
        const next = [...prev, box];
        localStorage.setItem('boxes', JSON.stringify(next));
        return next;
      });
    }
  }

  return <BoxesContext.Provider value={{boxes, addBox, reload}}>{children}</BoxesContext.Provider>
}

export const useBoxes = () => {
  const ctx = useContext(BoxesContext);
  if (!ctx) throw new Error('useBoxes must be used inside BoxesProvider');
  return ctx;
}
