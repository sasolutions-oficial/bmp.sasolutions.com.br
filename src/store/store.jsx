/* eslint-disable react-hooks/exhaustive-deps */
import { createContext, useState, useContext, useMemo, useEffect } from "react";

const StoreContext = createContext();

export const createStore = (initialState, options = {}) => {
  const { storageKey } = options;

  const StoreProvider = ({ children }) => {
    const [state, setState] = useState(() => {
      if (storageKey) {
        const savedData = sessionStorage.getItem(storageKey);
        if (savedData) {
          return JSON.parse(savedData);
        }
      }
      return initialState;
    });

    const set = (newState) => {
      setState((prev) => ({ ...prev, ...newState }));
    };

    useEffect(() => {
      if (storageKey) {
        sessionStorage.setItem(storageKey, JSON.stringify(state));
      }
    }, [state, storageKey]);

    return (
      <StoreContext.Provider value={{ state, set }}>
        {children}
      </StoreContext.Provider>
    );
  };

  const useStore = (selector = (s) => s) => {
    const { state, set } = useContext(StoreContext);
    const selectedState = useMemo(() => selector(state), [state, selector]);

    if (typeof selectedState === "object" && selectedState !== null) {
      return { ...selectedState, set };
    }

    return [selectedState, set];
  };

  return { StoreProvider, useStore };
};
