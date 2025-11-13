import { useLanguage } from "../contexts/LanguageContext";
import { texts } from "../translations";
import { useTasks } from "../contexts/TaskContext";
import { useUI } from "../contexts/UIContext";
import Swal from "sweetalert2"; 
import {
  MdKeyboardArrowLeft,
  MdKeyboardArrowRight,
  MdAdd,
  MdClose,
} from "react-icons/md";
import { FaTrash, FaHouseUser, FaCheckCircle, FaCalendarDay } from "react-icons/fa";

const Sidebar = () => {
  const { isSidebarOpen, setIsSidebarOpen } = useUI();

  const { language } = useLanguage();
  const { state, dispatch } = useTasks();
  const t = texts[language].sidebar;

  const allListIds = Object.keys(state.lists);
  const protectedLists = ["home", "completed", "today"];

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen); 
  };
  const closeSidebar = () => {
    setIsSidebarOpen(false); 
  };

  const handleListClick = (listId) => {
    dispatch({ type: "SET_ACTIVE_LIST", payload: listId });
    if (window.innerWidth < 768) {
      closeSidebar();
    }
  };

  const handleCreateList = () => {
    Swal.fire({
      title: language === "en" ? "New List" : "قائمة جديدة",
      input: "text",
      inputPlaceholder:
        language === "en" ? "Enter list name" : "أدخل اسم القائمة",
      confirmButtonText: language === "en" ? "Create" : "إنشاء",
      showCancelButton: true,
      cancelButtonText: language === "en" ? "Cancel" : "إلغاء",
      inputValidator: (value) => {
        if (!value || value.trim() === "") {
          return language === "en"
            ? "Please enter a name!"
            : "الرجاء إدخال اسم!";
        }
      },
    }).then((result) => {
      if (result.isConfirmed && result.value) {
        const name = result.value;
        const newList = {
          id: Date.now().toString(),
          name: name,
          taskIds: [],
        };
        dispatch({ type: "ADD_LIST", payload: newList });
        dispatch({ type: "SET_ACTIVE_LIST", payload: newList.id });

        if (window.innerWidth < 768) {
          closeSidebar();
        }
      }
    });
  };

  const handleDeleteList = (e, listId, listName) => {
    e.stopPropagation(); 
    Swal.fire({
      title: language === "en" ? "Are you sure?" : "هل أنت متأكد؟",
      text:
        language === "en"
          ? `You won't be able to revert this!`
          : "لن تتمكن من التراجع عن هذا!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: language === "en" ? "Yes, delete it!" : "نعم، احذفها!",
      cancelButtonText: language === "en" ? "Cancel" : "إلغاء",
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch({ type: "REMOVE_LIST", payload: listId });

        Swal.fire(
          language === "en" ? "Deleted!" : "تم الحذف!",
          language === "en"
            ? "Your list has been deleted."
            : "تم حذف القائمة.",
          "success"
        );
      }
    });
  };

  const listIcons = {
    home: <FaHouseUser />,
    completed: <FaCheckCircle />,
    today: <FaCalendarDay />,
  };

  return (
    <>
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/50 md:hidden"
          onClick={closeSidebar}
        ></div>
      )}

      <aside
        className={`bg-white dark:bg-gray-900 shadow-md p-4 flex flex-col justify-between
          transition-all duration-300
          fixed z-30 inset-y-0 left-0 w-64
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:relative md:translate-x-0 md:inset-y-auto md:left-auto
          ${isSidebarOpen ? "md:w-64" : "md:w-20"}
        `}
      >
        <div>
          <div className="flex items-center mb-6">
            {isSidebarOpen && (
              <div className="font-bold text-lg">Plan.io</div>
            )}
            <button
              onClick={toggleSidebar}
              className="ml-auto p-1 rounded hidden md:block hover:bg-gray-200 dark:hover:bg-gray-700"
            >
              {isSidebarOpen ? (
                <MdKeyboardArrowLeft size={20} />
              ) : (
                <MdKeyboardArrowRight size={20} />
              )}
            </button>
            <button
              onClick={closeSidebar}
              className="ml-auto p-1 rounded md:hidden hover:bg-gray-200 dark:hover:bg-gray-700"
            >
              <MdClose size={20} />
            </button>
          </div>

          <div className="mb-4">
            {isSidebarOpen ? (
              <p className="font-semibold mb-2">{t.private}</p>
            ) : (
              <hr className="my-2 border-gray-600" />
            )}
            <ul>
              {allListIds.map((listId) => {
                const list = state.lists[listId];
                if (!list) return null;
                const isActive = state.activeList === list.id;
                const iconColorClass = isActive
                  ? "text-cyan-500" 
                  : "text-gray-500 dark:text-gray-400";
                const listBgClass = isActive
                  ? "bg-gray-100 dark:bg-gray-700"
                  : "hover:bg-gray-100 dark:hover:bg-gray-700";
                const isProtected = protectedLists.includes(list.id);

                return (
                  <li
                    key={list.id}
                    className={`flex items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded my-1 cursor-pointer ${listBgClass} ${
                      isActive ? "bg-gray-100 dark:bg-gray-700" : ""
                    } `}
                    onClick={() => handleListClick(list.id)}
                    title={!isSidebarOpen ? t[list.id] || list.name : ""}
                  >
                    <span
                      className={`flex-shrink-0 ${
                        !isSidebarOpen ? "mx-auto" : ""
                      } ${iconColorClass}`}
                    >
                      {listIcons[list.id] || ""}
                    </span>
                    {isSidebarOpen && (
                      <>
                        <span className="flex-1 ml-2 overflow-hidden text-ellipsis whitespace-nowrap">
                          {t[list.id] || list.name}
                        </span>
                        <span className="text-sm bg-gray-200 dark:bg-gray-700 px-2 rounded mx-2">
                          {list.taskIds.length}
                        </span>
                        {!isProtected ? (
                          <button
                            onClick={(e) =>
                              handleDeleteList(e, list.id, list.name)
                            }
                            className="text-red-500 opacity-60 hover:opacity-100"
                          >
                            <FaTrash />
                          </button>
                        ) : (
                          <span className="w-6"></span>
                        )}
                      </>
                    )}
                  </li>
                );
              })}
            </ul>

            <button
              onClick={handleCreateList}
              className={`mt-2 text-blue-500 w-full p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 flex ${
                isSidebarOpen ? "justify-start" : "justify-center"
              }`}
            >
              <MdAdd size={20} />
              {isSidebarOpen && <span className="ml-2">{t.newList}</span>}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;










