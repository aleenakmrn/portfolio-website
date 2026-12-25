'use client';

import { useEffect, useState } from 'react';

export function useFinePointer() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const coarseQuery = window.matchMedia('(pointer: coarse)');
    const update = () => setEnabled(!coarseQuery.matches);
    update();
    coarseQuery.addEventListener('change', update);
    return () => coarseQuery.removeEventListener('change', update);
  }, []);

  return enabled;
}
