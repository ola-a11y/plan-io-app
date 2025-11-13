import Sidebar from "./Component/Sidebar";
import TodoPanel from "./pages/TodoPanel";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import { TaskProvider } from "./contexts/TaskContext";
import { UIProvider } from "./contexts/UIContext"; // 1. 👈 استيراد

const App = () => {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <TaskProvider>
          <UIProvider> {/* 2. 👈 إضافة الـ Provider الجديد */}
            <div className="min-h-screen flex relative dark:bg-gray-800 dark:text-white"> {/* 3. 👈 إضافة "relative" */}
              <Sidebar />
              <TodoPanel />
            </div>
          </UIProvider>
        </TaskProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default App;