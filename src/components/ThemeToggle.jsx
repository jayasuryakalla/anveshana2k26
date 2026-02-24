import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [isLight, setIsLight] = useState(() => {
    try {
      const savedTheme = localStorage.getItem("theme");
      if (savedTheme === "light") return true;
      if (savedTheme === "dark") return false;

      // No valid saved theme, check system
      if (
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: light)").matches
      ) {
        return true;
      }
    } catch (e) {}
    // Default fallback
    return false;
  });

  useEffect(() => {
    if (isLight) {
      document.body.classList.add("light-theme");
    } else {
      document.body.classList.remove("light-theme");
    }
  }, [isLight]);

  // Listen for system theme changes if no local preference is set
  useEffect(() => {
    if (!window.matchMedia) return;

    const mediaQuery = window.matchMedia("(prefers-color-scheme: light)");

    const listener = (e) => {
      const savedTheme = localStorage.getItem("theme");
      const hasForcedPreference =
        savedTheme === "light" || savedTheme === "dark";

      // Only auto-switch if user hasn't forced a valid preference
      if (!hasForcedPreference) {
        setIsLight(e.matches);
      }
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", listener);
      listener({ matches: mediaQuery.matches });
      return () => mediaQuery.removeEventListener("change", listener);
    } else if (mediaQuery.addListener) {
      mediaQuery.addListener(listener);
      listener({ matches: mediaQuery.matches });
      return () => mediaQuery.removeListener(listener);
    }
  }, []);

  const toggleTheme = (e) => {
    const isChecked = e.target.checked;
    setIsLight(isChecked);
    try {
      localStorage.setItem("theme", isChecked ? "light" : "dark");
    } catch (e) {}
  };

  return (
    <div className="theme-switch-wrapper floating-toggle">
      <label className="theme-switch" htmlFor="checkbox-theme">
        <input
          type="checkbox"
          id="checkbox-theme"
          className="theme-checkbox"
          checked={isLight}
          onChange={toggleTheme}
        />
        <div className="slider round">
          <div className="knob">
            <i className="fas fa-moon"></i>
            <i className="fas fa-sun"></i>
          </div>
        </div>
      </label>
    </div>
  );
}
