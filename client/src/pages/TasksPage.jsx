// import { useEffect, useState } from "react";
// import Layout from "../components/layouts/Layout";
// import api from "../services/api";
// import { toast } from "react-hot-toast";
// import {
//   FaTasks,
//   FaCheck,
//   FaTrash,
//   FaCalendar,
//   FaFileAlt,
//   FaHourglassHalf,
// } from "react-icons/fa";

// const TASKS_CACHE_KEY = "chitchat_tasks_cache";

// const getCachedTasks = () => {
//   try {
//     const cachedData = localStorage.getItem(
//       TASKS_CACHE_KEY
//     );

//     if (!cachedData) {
//       return [];
//     }

//     const parsedData = JSON.parse(cachedData);

//     return parsedData.tasks || [];
//   } catch (error) {
//     console.error(
//       "Tasks cache parse error:",
//       error
//     );

//     return [];
//   }
// };

// function TasksPage() {
//   const [tasks, setTasks] =
//   useState(() => getCachedTasks());

//   const fetchTasks = async () => {
//   try {

//     // =========================
//     // OFFLINE → LOAD CACHE
//     // =========================

//     if (!navigator.onLine) {
//       const cachedData =
//         localStorage.getItem(TASKS_CACHE_KEY);

//       if (cachedData) {
//         try {
//           const parsedData =
//             JSON.parse(cachedData);

//           setTasks(parsedData.tasks || []);
//         } catch (error) {
//           console.error(
//             "Tasks cache parse error:",
//             error
//           );

//           setTasks([]);
//         }
//       } else {
//         setTasks([]);
//       }

//       return;
//     }

//     // =========================
//     // ONLINE → API
//     // =========================

//     const { data } = await api.get("/tasks");

//     if (data.success) {
//       const latestTasks = data.tasks || [];

//       setTasks(latestTasks);

//       localStorage.setItem(
//         TASKS_CACHE_KEY,
//         JSON.stringify({
//           tasks: latestTasks,
//           cachedAt: Date.now(),
//         })
//       );
//     }
//   } catch (error) {
//     console.error(
//       "Fetch tasks error:",
//       error
//     );

//     // =========================
//     // NETWORK ERROR → CACHE
//     // =========================

//     const cachedData =
//       localStorage.getItem(TASKS_CACHE_KEY);

//     if (cachedData) {
//       try {
//         const parsedData =
//           JSON.parse(cachedData);

//         setTasks(parsedData.tasks || []);

//         return;
//       } catch (cacheError) {
//         console.error(
//           "Tasks cache parse error:",
//           cacheError
//         );
//       }
//     }

//     if (navigator.onLine) {
//       toast.error(
//         error.response?.data?.message ||
//           "Failed to load tasks"
//       );
//     }
//   } 
// };

//   useEffect(() => {
//     fetchTasks();
//   }, []);

//   const completeTask = async (taskId) => {
//   if (!navigator.onLine) {
//     toast.error(
//       "You're offline. Connect to the internet to complete this task."
//     );
//     return;
//   }

//   try {
//     await api.put(
//       `/tasks/${taskId}/complete`
//     );

//     setTasks((prev) => {
//       const updatedTasks = prev.map((task) =>
//         task._id === taskId
//           ? { ...task, completed: true }
//           : task
//       );

//       localStorage.setItem(
//         TASKS_CACHE_KEY,
//         JSON.stringify({
//           tasks: updatedTasks,
//           cachedAt: Date.now(),
//         })
//       );

//       return updatedTasks;
//     });

//     toast.success("Task completed ✅");
//   } catch (error) {
//     toast.error(
//       error.response?.data?.message ||
//         "Failed to complete task"
//     );
//   }
// };

//  const deleteTask = async (taskId) => {
//   if (!navigator.onLine) {
//     toast.error(
//       "You're offline. Connect to the internet to delete this task."
//     );
//     return;
//   }

//   try {
//     await api.delete(`/tasks/${taskId}`);

//     setTasks((prev) => {
//       const updatedTasks = prev.filter(
//         (task) => task._id !== taskId
//       );

//       localStorage.setItem(
//         TASKS_CACHE_KEY,
//         JSON.stringify({
//           tasks: updatedTasks,
//           cachedAt: Date.now(),
//         })
//       );

//       return updatedTasks;
//     });

//     toast.success("Task deleted");
//   } catch (error) {
//     toast.error(
//       error.response?.data?.message ||
//         "Failed to delete task"
//     );
//   }
// };

//   const pendingCount = tasks.filter(
//     (task) => !task.completed
//   ).length;

//   return (
//     <Layout>
//       <div className="max-w-2xl mx-auto py-5 px-3 sm:px-0">

//         {/* HEADER */}
//         <div className="flex items-center gap-3 mb-6">
//           <FaTasks className="text-blue-600 text-2xl" />

//           <h1 className="text-3xl font-bold">
//             Tasks
//           </h1>

//           {pendingCount > 0 && (
//             <span className="min-w-6 h-6 px-2 flex items-center justify-center rounded-full bg-red-500 text-white text-xs font-bold">
//               {pendingCount}
//             </span>
//           )}
//         </div>

//         {/* CONTENT */}
//         {tasks.length === 0 ? (
//           <div className="text-center py-12 text-gray-500 dark:text-gray-400">
//             <FaTasks
//               className="mx-auto mb-3 opacity-40"
//               size={35}
//             />

//             <p className="font-medium">
//               No tasks yet.
//             </p>

//             <p className="text-sm mt-1">
//               Create a task from a message.
//             </p>
//           </div>
//         ) : (
//           <div className="space-y-3">
//             {tasks.map((task) => (
//               <div
//                 key={task._id}
//                 className={`
//                   border-b
//                   border-gray-200
//                   dark:border-gray-800
//                   py-4
//                   ${
//                     task.completed
//                       ? "opacity-70"
//                       : ""
//                   }
//                 `}
//               >
//                 <div className="flex items-start justify-between gap-4">

//                   <div className="flex-1 min-w-0">

//                     <h3
//                       className={`
//                         font-semibold
//                         flex
//                         items-start
//                         gap-2
//                         ${
//                           task.completed
//                             ? "line-through text-gray-400"
//                             : "text-gray-900 dark:text-white"
//                         }
//                       `}
//                     >
//                       <FaFileAlt className="mt-1 shrink-0" />

//                       <span className="break-words">
//                         {task.title || task.text}
//                       </span>
//                     </h3>

//                     {task.deadline && (
//                       <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 flex items-center gap-2">
//                         <FaCalendar />

//                         {new Date(
//                           task.deadline
//                         ).toLocaleString()}
//                       </p>
//                     )}

//                     <div className="mt-3">
//                       {task.completed ? (
//                         <span className="text-sm text-green-600 font-medium flex items-center gap-2">
//                           <FaCheck />
//                           Completed
//                         </span>
//                       ) : (
//                         <span className="text-sm text-orange-500 font-medium flex items-center gap-2">
//                           <FaHourglassHalf />
//                           Pending
//                         </span>
//                       )}
//                     </div>
//                   </div>

//                   <div className="flex items-center gap-2">

//                     {!task.completed && (
//                       <button
//                         onClick={() =>
//                           completeTask(task._id)
//                         }
//                         className="
//                           bg-green-600
//                           hover:bg-green-700
//                           text-white
//                           px-3
//                           py-2
//                           rounded-lg
//                           text-sm
//                           flex
//                           items-center
//                           gap-2
//                           transition
//                         "
//                       >
//                         <FaCheck size={12} />

//                         <span className="hidden sm:inline">
//                           Complete
//                         </span>
//                       </button>
//                     )}

//                     {task.completed && (
//                       <button
//                         onClick={() =>
//                           deleteTask(task._id)
//                         }
//                         className="
//                           w-9
//                           h-9
//                           flex
//                           items-center
//                           justify-center
//                           text-gray-400
//                           hover:text-red-500
//                           transition
//                         "
//                         title="Delete task"
//                       >
//                         <FaTrash />
//                       </button>
//                     )}

//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}

//       </div>
//     </Layout>
//   );
// }

// export default TasksPage;


import Layout from "../components/layouts/Layout";
import { FaTasks, FaHourglassHalf } from "react-icons/fa";

function TasksPage() {
  return (
    <Layout>
      <div className="max-w-2xl mx-auto py-5 px-3 sm:px-0">

        <div className="flex items-center gap-3 mb-6">
          <FaTasks className="text-blue-600 text-2xl" />
          <h1 className="text-3xl font-bold">
            Tasks
          </h1>
        </div>

        <div className="border border-blue-200 dark:border-blue-900 bg-blue-50 dark:bg-blue-950/30 rounded-xl p-6 text-center">

          <FaHourglassHalf
            className="mx-auto text-blue-600 mb-4"
            size={35}
          />

          <h2 className="text-xl font-semibold mb-2">
            Chat-to-Task Detection
          </h2>

          <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 mb-4">
            In Development
          </span>

          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            We're currently working on this feature.
            It will help users identify actionable tasks
            directly from chat messages.
          </p>

          <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mt-4">
            Coming in Next Semester
          </p>

        </div>
      </div>
    </Layout>
  );
}

export default TasksPage;
