import { useEffect, useRef } from "react";

export function useDropdown(close) {
  const dropdown = useRef();

  useEffect(() => {
    function handleClickOutside(e) {
      if (!dropdown.current.contains(e.target)) {
        close();    
      }
    }
    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  return { dropdown };
}
