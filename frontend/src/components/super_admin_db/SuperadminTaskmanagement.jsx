import React, { useState, useEffect } from "react";
import "./SuperadminTaskManagement.css";
import superAdminCRUD from "../../services/superAdminCRUD";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";

export default function SuperadminTaskManagement() {
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [taskData, setTaskData] = useState({
    taskName: "",
    description: "",
    assignedTo: "",
    status: "pending",
    dueDate: "",
    projectId: "",
  });

  // Fetch tasks and projects from database
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await superAdminCRUD.getTasks();
      setTasks(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching tasks:", error);
      setLoading(false);
    }
  };

  const fetchProjects = async () => {
    try {
      const data = await superAdminCRUD.getProjects();
      setProjects(data);
    } catch (error) {
      console.error("Error fetching projects:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
    fetchProjects();
  }, []);

  const statusOptions = [
    "pending",
    "in-progress",
    "completed",
  ];

  const managersList = [
    "John Manager",
    "Sarah Lead",
    "Mike Director",
    "Lisa Supervisor"
  ];

  const teamMembersList = [
    "Alice Developer",
    "Bob Designer",
    "Carol Tester",
    "David Analyst"
  ];

  const openAddModal = () => {
    setTaskData({
      taskName: "",
      description: "",
      assignedTo: "",
      status: "pending",
      dueDate: "",
      projectId: "",
    });
    setEditIndex(null);
    setShowTaskModal(true);
  };

  const openEditModal = (index) => {
    const task = tasks[index];
    setTaskData({
      taskName: task.taskName || "",
      description: task.description || "",
      assignedTo: task.assignedTo || "",
      status: task.status || "pending",
      dueDate: task.dueDate || "",
      projectId: task.projectId || "",
    });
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

  const handleAddTask = async () => {
    try {
      // Convert status to match database enum values
      const statusMap = {
        'pending': 'Not Started',
        'in-progress': 'In Progress',
        'in progress': 'In Progress',
        'completed': 'Completed',
        'assign': 'Assign to Someone'
      };

      // Transform data to match backend API expectations
      const apiTaskData = {
        project_id: taskData.projectId,
        task_name: taskData.taskName,
        description: taskData.description,
        handled_by: taskData.assignedTo || taskData.handledBy,
        status: statusMap[taskData.status?.toLowerCase()] || 'Not Started',
        end_date: taskData.dueDate || taskData.endDate
      };

      if (editIndex !== null) {
        const task = tasks[editIndex];
        await superAdminCRUD.updateTask(task.id, apiTaskData);
        alert('Task updated successfully!');
      } else {
        await superAdminCRUD.createTask(apiTaskData);
        alert('Task created successfully!');
      }
      
      // Refresh tasks from database
      await fetchTasks();
      setShowTaskModal(false);
    } catch (error) {
      console.error('Error saving task:', error);
      alert('Failed to save task. Please try again.');
    }
  };

  const handleDelete = async (index) => {
    if (window.confirm("Are you sure to delete this task?")) {
      try {
        const task = tasks[index];
        await superAdminCRUD.deleteTask(task.id);
        
        // Refresh tasks from database
        await fetchTasks();
        alert('Task deleted successfully!');
      } catch (error) {
        console.error('Error deleting task:', error);
        alert('Failed to delete task. Please try again.');
      }
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e) => e.preventDefault();

  return (
    <div className="task-container">
      <div className="task-header">
        <h2>Super Admin Task Management</h2>
        <button className="add-task-btn" onClick={openAddModal}>
          <FaPlus /> Create Task
        </button>
      </div>

      <div className="table-wrapper">
        <table className="task-table">
          <thead>
            <tr>
              <th>Project Name</th>
              <th>Task Name</th>
              <th>Created By</th>
              <th>Handled By</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ textAlign: "center" }}>
                  No tasks found.
                </td>
              </tr>
            ) : (
              tasks.map((t) => (
                <tr key={t.id || t.taskName}>
                  <td>{t.projectName || t.projectId || '-'}</td>
                  <td>{t.taskName || '-'}</td>
                  <td>{t.createdBy || t.assignedTo || '-'}</td>
                  <td>{t.assignedTo || '-'}</td>
                  <td>
                    <span
                      className={`status-badge ${(t.status || 'pending')
                        .replace(/\s+/g, "-")
                        .toLowerCase()}`}
                    >
                      {t.status || 'pending'}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`priority-badge ${(t.priority || 'medium').toLowerCase()}`}
                    >
                      {t.priority || 'Medium'}
                    </span>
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

      {showTaskModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editIndex !== null ? "Edit Task" : "Create Task"}</h3>
              <button className="close-btn" onClick={closeModal}>
                ×
              </button>
            </div>

            <div className="modal-body-grid">
              <div className="form-row">
                <label>Project Name</label>
                <select
                  value={taskData.projectId}
                  onChange={(e) => handleChange("projectId", e.target.value)}
                >
                  <option value="">Select Project</option>
                  {projects.map((project) => (
                    <option key={project.id} value={project.id}>
                      {project.projectName}
                    </option>
                  ))}
                </select>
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
                <label>Created By</label>
                <select
                  value={taskData.createdBy}
                  onChange={(e) => handleChange("createdBy", e.target.value)}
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
                <label>Handled By</label>
                <select
                  value={taskData.handledBy}
                  onChange={(e) => handleChange("handledBy", e.target.value)}
                >
                  <option value="">Select Team Member</option>
                  {teamMembersList.map((member) => (
                    <option key={member} value={member}>
                      {member}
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
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>

              <div className="form-row">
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
                <label>Upload File (JPG, PDF, Word)</label>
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
                    accept=".jpg,.jpeg,.png,.pdf,.doc,.docx"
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
                {editIndex !== null ? "Update Task" : "Add Task"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
