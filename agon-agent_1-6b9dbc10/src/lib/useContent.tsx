import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Content } from '../types';

type State = { data: Content | null; loading: boolean; error: string };
const ContentContext = createContext<State>({ data:null, loading:true, error:'' });
export function ContentProvider({ children }:{ children:ReactNode }) {
  const [state, setState] = useState<State>({ data:null, loading:true, error:'' });
  useEffect(() => {
    let active = true;
    fetch('/api/content').then(async r => { const body = await r.json(); if (!r.ok) throw new Error(body.error || 'Unable to load studio data'); return body; })
      .then(data => active && setState({ data, loading:false, error:'' }))
      .catch(error => active && setState({ data:null, loading:false, error:error.message }));
    return () => { active = false; };
  }, []);
  return <ContentContext.Provider value={state}>{children}</ContentContext.Provider>;
}
export const useContent = () => useContext(ContentContext);
