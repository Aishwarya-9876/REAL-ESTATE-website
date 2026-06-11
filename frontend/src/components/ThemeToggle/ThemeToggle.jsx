import { FiSun, FiMoon } from 'react-icons/fi';
import { useTheme } from '../../context/ThemeContext';
import './ThemeToggle.css';

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
      <div className={`theme-toggle__track ${isDark ? 'dark' : ''}`}>
        <div className="theme-toggle__thumb">
          {isDark ? <FiMoon /> : <FiSun />}
        </div>
      </div>
    </button>
  );
};

export default ThemeToggle;
