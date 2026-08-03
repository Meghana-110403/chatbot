export function ThemeToggle({ theme, setTheme }) {
    const isDark = theme === 'dark';

    function toggleTheme() {
        setTheme(isDark ? 'light' : 'dark');
    }

    return (
        <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-pressed={isDark}
        >
            <span className="theme-toggle-icon theme-toggle-icon-sun">☀</span>
            <span className="theme-toggle-icon theme-toggle-icon-moon">☾</span>
            <span
                className="theme-toggle-knob"
                style={{ transform: isDark ? 'translateX(26px)' : 'translateX(0)' }}
            />
        </button>
    );
}