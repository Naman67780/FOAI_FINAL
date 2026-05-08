import { Sun, Moon, Satellite } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Header() {
  const { theme, toggle } = useTheme();

  return (
    <div className="card flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
      {/* Left — branding */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-coral-500 flex items-center justify-center shadow-sm flex-shrink-0">
          <Satellite className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="label-tag mb-0.5">Mission Control Dashboard</p>
          <h1 className="text-lg sm:text-xl font-bold text-navy-900 dark:text-gray-100 leading-tight">
            Real-Time ISS &amp; News Intelligence
          </h1>
        </div>
      </div>

      {/* Right — theme toggle */}
      <button
        onClick={toggle}
        className="btn-coral self-start sm:self-auto flex items-center gap-2 whitespace-nowrap"
        aria-label="Toggle theme"
        id="theme-toggle-btn"
      >
        {theme === 'light' ? (
          <>
            <Moon className="w-4 h-4" />
            Switch to Dark
          </>
        ) : (
          <>
            <Sun className="w-4 h-4" />
            Switch to Light
          </>
        )}
      </button>
    </div>
  );
}
