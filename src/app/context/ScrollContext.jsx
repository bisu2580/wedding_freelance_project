'use client';
import React, { createContext, useCallback, useContext, useState } from "react";

const ScrollContext = createContext();

export const useScrollContext = () => useContext(ScrollContext);
export const ScrollProvider = ({ children }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [active,setActive]=useState("home-page");
  const setNavbarScrolled = useCallback((scrolled) => {
    setIsScrolled(scrolled);
  }, []);
  const setActiveSectionId=useCallback((id)=>{
    setActive(id);
  },[])

  return (
    <ScrollContext.Provider value={{ isScrolled, setNavbarScrolled,active,setActiveSectionId }}>
      {children}
    </ScrollContext.Provider>
  );
};
