import { useState, useCallback } from 'react';

export function useToggle(initialState = false) {
  const [state, setState] = useState(initialState);
  
  const toggle = useCallback(() => setState(prev => !prev), []);
  const open = useCallback(() => setState(true), []);
  const close = useCallback(() => setState(false), []);
  
  return [state, toggle, { open, close, set: setState }];
}
