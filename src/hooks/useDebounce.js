import { useRef, useEffect } from "react";

export default function useDebounce(callback, delay = 600) {
  const timer = useRef();

  const debouncedFunction = (...args) => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      callback(...args);
    }, delay);
  };

  // cleanup on unmount
  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  return debouncedFunction;
}
