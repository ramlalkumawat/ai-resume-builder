// Custom hook mirrors React state into Local Storage whenever the value changes.
import { useEffect, useState } from "react";
import { loadFromStorage, saveToStorage } from "../utils/storage";

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => loadFromStorage(key, initialValue));

  useEffect(() => {
    saveToStorage(key, value);
  }, [key, value]);

  return [value, setValue];
}
