import { useState } from "react";
import "../employee_db/EmployeeTaskManagement.css";

export default function EmployeeTaskManagement() {
  // Demo tasks
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Prepare monthly report",
      description: "Compile data from all departments for October.",
      status: "In Progress",
      priority: "High",
      comments: ["Started collecting data from Sales team."],
      dueDate: "2025-10-31",
    },
    {
      id: 2,
      title: "Update client presentation",
      description: "Add recent project updates to the deck.",
      status: "Pending",
      priority: "Medium",
      comments: [],
      dueDate: "2025-10-28",
    },
    {
      id: 3,
      title: "Team meeting preparation",
      description: "Prepare agenda and action items for Monday meeting.",
      status: "Completed",
      priority: "Low",
      comments: ["Agenda shared with team."],
      dueDate: "2025-10-25",
    },
  ]);

  const [newComment, setNewComment] = useState({}); // store comments per task

  const handleCommentSubmit = (taskId) => {
    if (!newComment[taskId]) return;
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId
          ? { ...task, comments: [...task.comments, newComment[taskId]] }
          : task
      )
    );
    setNewComment({ ...newComment, [taskId]: "" });
  };

  const handleStatusChange = (taskId, status) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) => (task.id === taskId ? { ...task, status } : task))
    );
  };

  return (
    <div className="task-management-container">
      <h2>Employee Task Management</h2>
      <div className="tasks-list">
        {tasks.map((task) => (
          <div key={task.id} className="task-card">
            <div className="task-header">
              <h3>{task.title}</h3>
              <span className={`status ${task.status.toLowerCase()}`}>
                {task.status}
              </span>
            </div>
            <p>{task.description}</p>
            <p>
              <strong>Priority:</strong> {task.priority}
            </p>
            <p>
              <strong>Due Date:</strong> {task.dueDate}
            </p>

            <div className="status-update">
              <label>Update Status:</label>
              <select
                value={task.status}
                onChange={(e) => handleStatusChange(task.id, e.target.value)}
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <div className="comments-section">
              <h4>Comments</h4>
              <ul>
                {task.comments.map((comment, idx) => (
                  <li key={idx}>{comment}</li>
                ))}
              </ul>
              <input
                type="text"
                placeholder="Add comment..."
                value={newComment[task.id] || ""}
                onChange={(e) =>
                  setNewComment({ ...newComment, [task.id]: e.target.value })
                }
              />
              <button onClick={() => handleCommentSubmit(task.id)}>Add</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
