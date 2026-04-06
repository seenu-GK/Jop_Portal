import { useRef } from "react";

function useThrottle(fn, delay = 300) {
  const lastCall = useRef(0);

  return (...args) => {
    const now = Date.now();
    if (now - lastCall.current >= delay) {
      lastCall.current = now;
      fn(...args);
    }
  };
}

export default useThrottle;