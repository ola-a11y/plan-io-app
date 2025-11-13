import { useState, useRef, useEffect } from "react";
import Header from "../Component/Header";
import TaskInput from "../Component/tasks/TaskInput";
import TaskList from "../Component/tasks/TaskList";
import { format } from "date-fns";
import { enUS, ar } from "date-fns/locale";
import { useTasks } from "../contexts/TaskContext";
import { useLanguage } from "../contexts/LanguageContext";
import { texts } from "../translations";
import Swal from "sweetalert2"; 
import { useTheme } from "../contexts/ThemeContext"; 

const locales = {
  en: enUS,
  ar: ar,
};

const TodoPanel = () => {
  const { language } = useLanguage();
  const { theme } = useTheme(); 
  const t = texts[language];

  const today = new Date();
  const hour = today.getHours();
  const greeting =
    hour < 12
      ? t.greeting.morning
      : hour < 18
      ? t.greeting.afternoon
      : t.greeting.evening;
  const [userName, setUserName] = useState("");
  const [newTask, setNewTask] = useState("");
  const [editingTask, setEditingTask] = useState(null);
  const [showPicker, setShowPicker] = useState(false);
  const inputRef = useRef(null);
  const { state, dispatch } = useTasks();

  useEffect(() => {

    document.body.setAttribute("data-theme", theme);

    const savedName = localStorage.getItem("todoUserName");
    if (savedName) {
      setUserName(savedName);
    } else {
      Swal.fire({
        title: t.user.promptName,
        input: "text",
        inputPlaceholder: language === "en" ? "Enter your name" : "أدخل اسمك",
        confirmButtonText: language === "en" ? "Save" : "حفظ",
        allowOutsideClick: false, 
        inputValidator: (value) => {
          if (!value) {
            return language === "en"
              ? "Please enter your name!"
              : "الرجاء إدخال اسمك!";
          }
        },
      }).then((result) => {
        if (result.isConfirmed) {
          localStorage.setItem("todoUserName", result.value);
          setUserName(result.value);
        }
      });
    }
  }, [t, theme]); 


  const handleChangeName = () => {
    Swal.fire({
      title: t.user.promptNewName,
      input: "text",
      inputValue: userName, 
      confirmButtonText: language === "en" ? "Update" : "تحديث",
      showCancelButton: true,
      cancelButtonText: language === "en" ? "Cancel" : "إلغاء",
    }).then((result) => {
      if (result.isConfirmed && result.value) {
        localStorage.setItem("todoUserName", result.value);
        setUserName(result.value);
      }
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;

    if (editingTask) {
      dispatch({
        type: "UPDATE_TASK",
        payload: { id: editingTask, text: newTask },
      });
      setEditingTask(null);
    } else {
      dispatch({
        type: "ADD_TASK",
        payload: {
          listId: state.activeList,
          text: newTask,
          date: new Date().toISOString(),
        },
      });
    }
    setNewTask("");
    setShowPicker(false);
    inputRef.current?.focus();
  };

  const formattedDate = format(today, "EEEE, d MMMM yyyy", {
    locale: locales[language],
  });

  return (
    <main className="flex-1 p-8">
      <Header
        greeting={greeting}
        userName={userName}
        onChangeName={handleChangeName}
      />
      <p className="mb-4 text-gray-500">
        {t.date.todayIs} {formattedDate}
      </p>
      <TaskInput
        newTask={newTask}
        setNewTask={setNewTask}
        handleSubmit={handleSubmit}
        showPicker={showPicker}
        setShowPicker={setShowPicker}
        inputRef={inputRef}
      />
      <TaskList
        setEditingTask={setEditingTask}
        setNewTask={setNewTask}
        inputRef={inputRef}
      />
    </main>
  );
};

export default TodoPanel;
