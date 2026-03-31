/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect } from 'react';

export const useEffectAsync = (effect, deps) => {
  useEffect(() => {
    effect();
  }, deps);
};

export const useEffectAsyncTimed = (effect, deps, int) => {
  useEffect(() => {
    effect();
      const interval = setInterval(() => {
        effect();
    }, int);

    return () => clearInterval(interval);
  }, deps);
};
