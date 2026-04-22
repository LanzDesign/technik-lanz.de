import React, { useState, useEffect, useRef } from "react";
import "./ThemeToggle.css";

const THEMES = [
  { key: "dark",     label: "dark",     icon: "●" },
  { key: "light",    label: "light",    icon: "○" },
  { key: "terminal", label: "terminal", icon: "_" },
];

const ThemeToggle = () => {
  const [theme, setTheme] = useState("dark");
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const saved = localStorage.getItem("theme") || "dark";
    applyTheme(saved);
    setTheme(saved);
  }, []);

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const applyTheme = (t) => {
    document.body.classList.remove("light-mode", "terminal-mode");
    if (t === "light")    document.body.classList.add("light-mode");
    if (t === "terminal") document.body.classList.add("terminal-mode");
  };

  const switchTheme = (t) => {
    applyTheme(t);
    setTheme(t);
    localStorage.setItem("theme", t);
    setOpen(false);
  };

  const current = THEMES.find((t) => t.key === theme) || THEMES[0];

  return (
    <div className="theme-picker" ref={ref}>
      <button
        className={`theme-toggle theme-toggle--${theme}`}
        onClick={() => setOpen((o) => !o)}
        aria-label="Theme wechseln"
        title={`Aktuell: ${theme}`}
      >
        <span className="theme-toggle__icon">{current.icon}</span>
      </button>

      {open && (
        <div className="theme-menu">
          <div className="theme-menu__label">// theme</div>
          {THEMES.map((t) => (
            <button
              key={t.key}
              className={`theme-menu__item${theme === t.key ? " theme-menu__item--active" : ""}`}
              onClick={() => switchTheme(t.key)}
            >
              <span className="theme-menu__item-icon">{t.icon}</span>
              {t.label}
              {theme === t.key && <span className="theme-menu__item-cursor">_</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ThemeToggle;
