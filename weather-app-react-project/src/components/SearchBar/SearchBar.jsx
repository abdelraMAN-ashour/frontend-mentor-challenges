import { useMemo, useRef, useState } from "react";
import { useFetch } from "../../hooks/useFetch";
import { searchCity } from "../../services/geoApi";
import styles from "./SearchBar.module.css";
import { useMenu } from "../../hooks/useMenu";
import { useDropdown } from "../../hooks/useDropdown";

export default function SearchBar({ onSelectCity ,onShowError,onNoSearch}) {
  const [searchString, setSearchString] = useState("");
  const {show,open:openMenu ,close}=useMenu();
  const {dropdown}=useDropdown(close);
  const input = useRef();
  const { data, loading, error } = useFetch(
    useMemo(() => searchCity(searchString), [searchString]),
    [],
  );

  const [curOption, setCurOption] = useState(null);

  function handleSearch() {
    if(!error){
      if(!curOption)onNoSearch(true)
        else {
          onNoSearch(false);
          onSelectCity(curOption);
      }
    }
    else onShowError()
  }

  function handleSelectOption(option) {
    setSearchString("");
    input.current.value = option?.name;
    setCurOption(option);
  }

  function handleChangeSearch(e) {
    setCurOption(null);
    setSearchString(e.target.value.trim());
  }

  return (
    <div className={styles.container} ref={dropdown}>
      <label className={styles.inputContainer}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="21"
          height="21"
          fill="none"
          viewBox="0 0 21 21"
        >
          <path
            fill="#D4D3D9"
            d="M19.844 18.82c.195.196.195.508 0 .664l-.899.899c-.156.195-.468.195-.664 0l-4.726-4.727a.63.63 0 0 1-.117-.351v-.508c-1.446 1.21-3.282 1.953-5.313 1.953A8.119 8.119 0 0 1 0 8.625C0 4.172 3.633.5 8.125.5c4.453 0 8.125 3.672 8.125 8.125 0 2.031-.781 3.906-1.992 5.313h.508c.117 0 .234.078.351.156l4.727 4.726ZM8.125 14.875a6.243 6.243 0 0 0 6.25-6.25c0-3.438-2.813-6.25-6.25-6.25a6.243 6.243 0 0 0-6.25 6.25 6.219 6.219 0 0 0 6.25 6.25Z"
          />
        </svg>
        <input
          ref={input}
          autoComplete="off"
          onChange={handleChangeSearch}
          type="text"
          name="city"
          id="city"
          placeholder="Search for a place..."
          onFocus={openMenu}
          
        />
      </label>
      <button onClick={handleSearch}>Search</button>
      {loading && searchString !== "" && (
        <div className={styles.options}>
          <LoadingCities />
        </div>
      )}
      {(data.results &&searchString!==''&& show)&& (
        <div className={styles.options}>
          {data.results.map((option) => {
            return (
              <button
                key={option.id}
                onClick={() => handleSelectOption(option)}
              >
                <span>
                  {option.name}, {option.country}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function LoadingCities() {
  return (
    <div className={styles.loading}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        fill="none"
        viewBox="0 0 16 16"
      >
        <path
          fill="#fff"
          d="M9.25 1.5c0 .719-.563 1.25-1.25 1.25-.719 0-1.25-.531-1.25-1.25C6.75.812 7.281.25 8 .25c.688 0 1.25.563 1.25 1.25ZM8 13.25c.688 0 1.25.563 1.25 1.25 0 .719-.563 1.25-1.25 1.25-.719 0-1.25-.531-1.25-1.25 0-.688.531-1.25 1.25-1.25ZM15.75 8c0 .719-.563 1.25-1.25 1.25-.719 0-1.25-.531-1.25-1.25 0-.688.531-1.25 1.25-1.25.688 0 1.25.563 1.25 1.25Zm-13 0c0 .719-.563 1.25-1.25 1.25C.781 9.25.25 8.719.25 8c0-.688.531-1.25 1.25-1.25.688 0 1.25.563 1.25 1.25Zm.625-5.844c.719 0 1.25.563 1.25 1.25 0 .719-.531 1.25-1.25 1.25-.688 0-1.25-.531-1.25-1.25 0-.687.563-1.25 1.25-1.25Zm9.219 9.219c.687 0 1.25.531 1.25 1.25 0 .688-.563 1.25-1.25 1.25-.719 0-1.25-.563-1.25-1.25 0-.719.531-1.25 1.25-1.25Zm-9.219 0c.719 0 1.25.531 1.25 1.25 0 .688-.531 1.25-1.25 1.25-.688 0-1.25-.563-1.25-1.25 0-.719.563-1.25 1.25-1.25Z"
        />
      </svg>
      <span>Search in progress</span>
    </div>
  );
}
