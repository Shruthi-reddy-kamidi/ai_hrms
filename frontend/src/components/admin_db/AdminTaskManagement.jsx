import React, { useState, useMemo, useEffect } from "react";
import "./AdminTaskManagement.css";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import * as tasksApi from "./tasksApi";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function HRTaskManagement() {
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState({
    employee: "",
    status: "",
    priority: "",
  });
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch tasks on component mount
  useEffect(() => {
    fetchTasksData();
  }, []);

  const fetchTasksData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await tasksApi.getTasks();
      console.log('Fetched tasks data:', data);
      setTasks(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Error fetching tasks:', err);
      setError(err.message || 'Failed to fetch tasks');
      setTasks([]);
    } finally {
      setLoading(false);
    }
  };

  // Fallback demo tasks
  const demoTasks = [
    {
      projectName: "Website Redesign",
      taskName: "Update homepage UI",
      assignedBy: "Manager1",
      employee: "Prathap",
      status: "In Progress",
      priority: "High",
      comments: "Working on new layout",
      startDate: "2025-10-20",
      endDate: "2025-10-28",
      description: "Redesign homepage for better UX",
      completionPercentage: 50,
      file: null,
    },
    {
      projectName: "Mobile App Launch",
      taskName: "Test login flow",
      assignedBy: "Manager2",
      employee: "Manju",
      status: "Not Started",
      priority: "Medium",
      comments: "",
      startDate: "2025-10-22",
      endDate: "2025-10-30",
      description: "Ensure login works on all devices",
      completionPercentage: 0,
      file: null,
    },
  ];

  const employeesList = ["Prathap", "Manju", "Pavan", "Ravi", "Anita"];
  const managersList = ["TL1", "TL2", "Manager1", "Manager2"];
  const statusOptions = ["Not Started", "In Progress", "Completed", "Blocked"];
  const priorityOptions = ["High", "Medium", "Low"];

  const [taskData, setTaskData] = useState({
    priority: "Medium",
    projectName: "",
    taskName: "",
    assignedBy: "",
    employee: "",
    status: "Not Started",
    comments: "",
    startDate: "",
    endDate: "",
    description: "",
    completionPercentage: 0,
    file: null,
  });

  const openAddModal = () => {
    setTaskData({
      priority: "Medium",
      projectName: "",
      taskName: "",
      assignedBy: "",
      employee: "",
      status: "Not Started",
      comments: "",
      startDate: "",
      endDate: "",
      description: "",
      completionPercentage: 0,
      file: null,
    });
    setEditIndex(null);
    setShowTaskModal(true);
  };

  const openEditModal = (index) => {
    setTaskData({ ...tasks[index] });
    setEditIndex(index);
    setShowTaskModal(true);
  };

  const closeModal = () => setShowTaskModal(false);

  const handleChange = (key, value) => {
    setTaskData((prev) => ({ ...prev, [key]: value }));
  };

  const handleFileChange = (file) => {
    setTaskData((prev) => ({ ...prev, file }));
  };

  const handleAddTask = () => {
    if (editIndex !== null) {
      const updated = [...tasks];
      updated[editIndex] = taskData;
      setTasks(updated);
    } else {
      setTasks((prev) => [...prev, taskData]);
    }
    setShowTaskModal(false);
  };

  const handleDelete = (index) => {
    if (window.confirm("Are you sure to delete this task?")) {
      setTasks((prev) => prev.filter((_, i) => i !== index));
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e) => e.preventDefault();

  const isOverdue = (task) => {
    if (!task.endDate) return false;
    const today = new Date();
    const end = new Date(task.endDate);
    return today > end && task.status !== "Completed";
  };

  // Filtered tasks based on search & filters
  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      const matchesSearch =
        t.taskName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.projectName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesEmployee = filter.employee
        ? t.employee === filter.employee
        : true;
      const matchesStatus = filter.status ? t.status === filter.status : true;
      const matchesPriority = filter.priority
        ? t.priority === filter.priority
        : true;
      return (
        matchesSearch && matchesEmployee && matchesStatus && matchesPriority
      );
    });
  }, [tasks, searchTerm, filter]);

  // Chart Data
  const chartData = useMemo(() => {
    const completed = tasks.filter((t) => t.status === "Completed").length;
    const inProgress = tasks.filter((t) => t.status === "In Progress").length;
    const overdue = tasks.filter((t) => isOverdue(t)).length;
    return {
      labels: ["Completed", "In Progress", "Overdue"],
      datasets: [
        {
          label: "Tasks",
          data: [completed, inProgress, overdue],
          backgroundColor: ["#4caf50", "#2196f3", "#f44336"],
        },
      ],
    };
  }, [tasks]);

  return (
    <div className="task-container">
      <div className="task-header">
        <h2>HR Task Management Dashboard</h2>
        <button className="add-task-btn" onClick={openAddModal}>
          <FaPlus /> Assign Task
        </button>
      </div>

      {/* Filters & Search */}
      <div className="filters">
        <input
          type="text"
          placeholder="Search by task or project..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          value={filter.employee}
          onChange={(e) =>
            setFilter((prev) => ({ ...prev, employee: e.target.value }))
          }
        >
          <option value="">All Employees</option>
          {employeesList.map((emp) => (
            <option key={emp} value={emp}>
              {emp}
            </option>
          ))}
        </select>
        <select
          value={filter.status}
          onChange={(e) =>
            setFilter((prev) => ({ ...prev, status: e.target.value }))
          }
        >
          <option value="">All Status</option>
          {statusOptions.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <select
          value={filter.priority}
          onChange={(e) =>
            setFilter((prev) => ({ ...prev, priority: e.target.value }))
          }
        >
          <option value="">All Priorities</option>
          {priorityOptions.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </div>

      {/* Analytics Chart */}
      <div className="chart-container">
        <Bar data={chartData} options={{ responsive: true }} />
      </div>

      <div className="table-wrapper">
        <table className="task-table">
          <thead>
            <tr>
              <th>Project</th>
              <th>Task</th>
              <th>Assigned By</th>
              <th>Employee</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Progress</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTasks.length === 0 ? (
              <tr>
                <td colSpan={8} style={{ textAlign: "center" }}>
                  No tasks found.
                </td>
              </tr>
            ) : (
              filteredTasks.map((t, idx) => (
                <tr
                  key={idx}
                  className={`row-${t.priority.toLowerCase()} ${
                    isOverdue(t) ? "row-overdue" : ""
                  }`}
                >
                  <td>{t.projectName}</td>
                  <td>{t.taskName}</td>
                  <td>{t.assignedBy}</td>
                  <td>{t.employee}</td>
                  <td>
                    <span
                      className={`status-badge ${t.status
                        .replace(/\s+/g, "-")
                        .toLowerCase()}`}
                    >
                      {t.status}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`priority-badge ${t.priority.toLowerCase()}`}
                    >
                      {t.priority}
                    </span>
                  </td>
                  <td>
                    <div className="progress-bar">
                      <div
                        className="progress-filled"
                        style={{ width: `${t.completionPercentage}%` }}
                      >
                        {t.completionPercentage}%
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="row-actions">
                      <button
                        className="icon-btn small"
                        onClick={() => openEditModal(idx)}
                        title="Edit Task"
                      >
                        <FaEdit />
                      </button>
                      <button
                        className="icon-btn small delete"
                        onClick={() => handleDelete(idx)}
                        title="Delete Task"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal for Add/Edit Task */}
      {showTaskModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editIndex !== null ? "Edit Task" : "Assign Task"}</h3>
              <button className="close-btn" onClick={closeModal}>
                ×
              </button>
            </div>

            <div className="modal-body-grid">
              <div className="form-row">
                <label>Project Name</label>
                <input
                  type="text"
                  value={taskData.projectName}
                  onChange={(e) => handleChange("projectName", e.target.value)}
                />
              </div>

              <div className="form-row">
                <label>Task Name</label>
                <input
                  type="text"
                  value={taskData.taskName}
                  onChange={(e) => handleChange("taskName", e.target.value)}
                />
              </div>

              <div className="form-row">
                <label>Assigned By</label>
                <select
                  value={taskData.assignedBy}
                  onChange={(e) => handleChange("assignedBy", e.target.value)}
                >
                  <option value="">Select Manager/TL</option>
                  {managersList.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-row">
                <label>Employee</label>
                <select
                  value={taskData.employee}
                  onChange={(e) => handleChange("employee", e.target.value)}
                >
                  <option value="">Select Employee</option>
                  {employeesList.map((emp) => (
                    <option key={emp} value={emp}>
                      {emp}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-row">
                <label>Status</label>
                <select
                  value={taskData.status}
                  onChange={(e) => handleChange("status", e.target.value)}
                >
                  {statusOptions.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="form-row">
                <label>Priority</label>
                <select
                  value={taskData.priority}
                  onChange={(e) => handleChange("priority", e.target.value)}
                >
                  {priorityOptions.map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
              </div>

              <div className="form-row">
                <label>Completion %</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={taskData.completionPercentage}
                  onChange={(e) =>
                    handleChange("completionPercentage", e.target.value)
                  }
                />
              </div>

              <div className="form-row full-width">
                <label>Comments</label>
                <textarea
                  value={taskData.comments}
                  onChange={(e) => handleChange("comments", e.target.value)}
                />
              </div>

              <div className="form-row">
                <label>Start Date</label>
                <input
                  type="date"
                  value={taskData.startDate}
                  onChange={(e) => handleChange("startDate", e.target.value)}
                />
              </div>

              <div className="form-row">
                <label>End Date</label>
                <input
                  type="date"
                  value={taskData.endDate}
                  onChange={(e) => handleChange("endDate", e.target.value)}
                />
              </div>

              <div className="form-row full-width">
                <label>Task Description</label>
                <textarea
                  value={taskData.description}
                  onChange={(e) => handleChange("description", e.target.value)}
                />
              </div>

              <div className="form-row full-width">
                <label>Upload File</label>
                <div
                  className="drop-zone"
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                >
                  {taskData.file
                    ? taskData.file.name
                    : "Drop or click to upload"}
                  <input
                    type="file"
                    onChange={(e) => handleFileChange(e.target.files[0])}
                  />
                </div>
              </div>
            </div>

            <div className="modal-actions">
              <button className="modal-btn cancel" onClick={closeModal}>
                Cancel
              </button>
              <button className="modal-btn" onClick={handleAddTask}>
                {editIndex !== null ? "Update Task" : "Assign Task"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
