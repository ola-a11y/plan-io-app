import { useTheme } from "../contexts/ThemeContext";
import { useLanguage } from "../contexts/LanguageContext";
import { useUI } from "../contexts/UIContext"; 
import {
  MdOutlineLightMode,
  MdDarkMode,
  MdTranslate,
  MdMenu, 
} from "react-icons/md";
import { FaHandPeace } from "react-icons/fa6";
import { texts } from "../translations";

const Header = ({ greeting, userName, onChangeName }) => {
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage } = useLanguage();
  const { setIsSidebarOpen } = useUI(); 
  const t = texts[language];

  const openMobileMenu = () => {
    setIsSidebarOpen(true); 
  };

  return (
    <div className="flex justify-between items-center mb-6">
      <button
        onClick={openMobileMenu}
        className="mr-2 p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 md:hidden" 
      >
        <MdMenu size={24} />
      </button>

      <h1
        className="text-base lg:text-2xl font-bold cursor-pointer hover:opacity-80 flex" 
        onClick={onChangeName}
      >
        {greeting}, <span className="flex items-center">{userName} <FaHandPeace className="text-yellow-400" /></span>
      </h1>

      <div className="flex items-center gap-2">
        <button
          onClick={toggleTheme}
          className="px-2 lg:px-3 py-1 rounded border dark:border-gray-600"
        >
          {theme === "light" ? (
            <span className="flex items-center gap-1">
              <MdDarkMode className="text-indigo-400" />
              <span className="hidden sm:inline">{t.header.dark}</span>
            </span>
          ) : (
            <span className="flex items-center gap-1">
              <MdOutlineLightMode className="text-orange-300" />
              <span className="hidden sm:inline">{t.header.light}</span>
            </span>
          )}
        </button>
        <button
          onClick={toggleLanguage}
          className="flex items-center gap-1 p-2 rounded bg-gray-200 dark:bg-gray-700"
        >
          <MdTranslate />
          <span className="hidden sm:inline">{t.header.lang}</span>
        </button>
      </div>
    </div>
  );
};

export default Header;





