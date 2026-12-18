import { useEffect, useState } from "react";

const useDebounce = (query, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(query);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(query);
    }, delay);
    return () => {
      clearTimeout(timer);
    };
  }, [query, delay]);

  return debouncedValue;
};

export default useDebounce;
