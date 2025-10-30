import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";
import Insights from "./components/Insights";
import "./App.css";
import { PlusCircle, ListTodo, BarChart3, RotateCcw } from "lucide-react";

const API_URL = "http://localhost:5001/api";

function App() {
  const [tasks, setTasks] = useState([]);
  const [insights, setInsights] = useState(null);
  const [view, setView] = useState("tasks"); // 'tasks', 'create', 'insights'
  const [filterStatus, setFilterStatus] = useState("");
  const [filterPriority, setFilterPriority] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("dueDate");

  // 🔄 Fetch tasks with filters
  const fetchTasks = useCallback(async () => {
    try {
      const params = {};
      if (filterStatus) params.status = filterStatus;
      if (filterPriority) params.priority = filterPriority;
      if (sortBy) params.sortBy = sortBy;

      const response = await axios.get(`${API_URL}/tasks`, { params });
      setTasks(response.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  }, [filterStatus, filterPriority, sortBy]);

  // 💡 Fetch insights
  const fetchInsights = async () => {
    try {
      const response = await axios.get(`${API_URL}/insights`);
      setInsights(response.data);
    } catch (error) {
      console.error("Error fetching insights:", error);
    }
  };

  // ⏱ Load initial data
  useEffect(() => {
    fetchTasks();
    fetchInsights();
  }, [fetchTasks]);

  // ➕ Create Task
  const handleTaskCreated = async (newTask) => {
    try {
      await axios.post(`${API_URL}/tasks`, newTask);
      fetchTasks();
      fetchInsights();
      setView("tasks");
    } catch (error) {
      console.error("Error creating task:", error);
    }
  };

  // 🔄 Update Task
  const handleUpdateTask = async (id, updates) => {
    try {
      await axios.patch(`${API_URL}/tasks/${id}`, updates);
      fetchTasks();
      fetchInsights();
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  // ❌ Delete Task (you can remove this if you don’t want delete)
  const handleDeleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/tasks/${id}`);
      fetchTasks();
      fetchInsights();
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  // 🔁 Reset Filters
  const handleResetFilters = () => {
    setFilterStatus("");
    setFilterPriority("");
    setSearchTerm("");
    setSortBy("dueDate");
    fetchTasks();
    fetchInsights();
  };

  // 📊 Derived Data
  const completedTasks = tasks.filter((t) => t.status === "Done").length;
  const completionPercent = tasks.length
    ? Math.round((completedTasks / tasks.length) * 100)
    : 0;

  // 🔍 Search Filter
  const filteredTasks = tasks.filter((t) =>
    t.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🧠 Task Tracker with Smart Insights</h1>
        <nav className="nav-tabs">
          <button
            className={view === "create" ? "active" : ""}
            onClick={() => setView("create")}
          >
            <PlusCircle size={18} /> Create
          </button>
          <button
            className={view === "tasks" ? "active" : ""}
            onClick={() => setView("tasks")}
          >
            <ListTodo size={18} /> Tasks
          </button>
          <button
            className={view === "insights" ? "active" : ""}
            onClick={() => setView("insights")}
          >
            <BarChart3 size={18} /> Insights
          </button>
        </nav>
      </header>

      {/* Progress Bar */}
      <div className="progress-container">
        <div className="progress-label">
          <span>Progress: {completionPercent}% completed</span>
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${completionPercent}%` }}
          ></div>
        </div>
      </div>

      {/* --- View Panels --- */}
      {view === "create" && (
        <div className="panel">
          <TaskForm onTaskCreated={handleTaskCreated} />
        </div>
      )}

      {view === "tasks" && (
        <div className="panel">
          <div className="filters">
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="">All Statuses</option>
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="Done">Done</option>
            </select>
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
            >
              <option value="">All Priorities</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="dueDate">Sort by Due Date</option>
              <option value="priority">Sort by Priority</option>
            </select>
            {/* 🔁 Reset Filters Button */}
            <button className="reset-btn" onClick={handleResetFilters}>
              <RotateCcw size={16} /> Reset
            </button>
          </div>

          <TaskList
            tasks={filteredTasks}
            onUpdateTask={handleUpdateTask}
            onDeleteTask={handleDeleteTask}
          />
        </div>
      )}

      {view === "insights" && (
        <div className="panel">
          <Insights insights={insights} />
        </div>
      )}
    </div>
  );
}

export default App;
