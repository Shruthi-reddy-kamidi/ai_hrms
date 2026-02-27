import React, { useState } from "react";
import "./EmployeeProjectManagement.css";

export default function EmployeeProjectManagement() {
  const employeeName = "Prathap"; // Simulate logged-in employee

  const initialProjects = [
    {
      projectName: "Website Redesign",
      clientName: "ABC Corp",
      projectBudget: "50000",
      priority: "High",
      startDate: "2025-10-01",
      endDate: "2025-12-01",
      milestone: "Design Phase",
      description: "Redesign company website to modern UI",
      projectHandledBy: "John Doe",
      teamMembers: ["Prathap", "Anita"],
      tasks: [
        { name: "Create wireframes", completed: true },
        { name: "Design mockups", completed: false },
        { name: "Develop front-end", completed: false },
      ],
    },
    {
      projectName: "Mobile App Development",
      clientName: "XYZ Ltd",
      projectBudget: "120000",
      priority: "Medium",
      startDate: "2025-09-15",
      endDate: "2026-01-30",
      milestone: "Development Phase",
      description: "Develop Android & iOS mobile app",
      projectHandledBy: "Manju",
      teamMembers: ["Pavan", "Ravi"],
      tasks: [
        { name: "Set up project repo", completed: true },
        { name: "Develop login module", completed: false },
        { name: "API integration", completed: false },
      ],
    },
  ];

  const [projects, setProjects] = useState(initialProjects);
  const [filterAssignedOnly, setFilterAssignedOnly] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const isOverdue = (endDate) => new Date(endDate) < new Date();
  const isUpcoming = (endDate) => {
    const today = new Date();
    const dateDiff = (new Date(endDate) - today) / (1000 * 60 * 60 * 24);
    return dateDiff >= 0 && dateDiff <= 7;
  };

  const toggleTask = (projIdx, taskIdx) => {
    const updatedProjects = [...projects];
    updatedProjects[projIdx].tasks[taskIdx].completed =
      !updatedProjects[projIdx].tasks[taskIdx].completed;
    setProjects(updatedProjects);
  };

  const calculateProgress = (tasks) => {
    if (tasks.length === 0) return 0;
    const completed = tasks.filter((t) => t.completed).length;
    return Math.round((completed / tasks.length) * 100);
  };

  const filteredProjects = projects.filter((p) => {
    const matchesSearch = p.projectName
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesAssignment = filterAssignedOnly
      ? p.teamMembers.includes(employeeName)
      : true;
    return matchesSearch && matchesAssignment;
  });

  return (
    <div className="employee-dashboard-container">
      <h2>Employee Project Dashboard</h2>

      <div className="dashboard-controls">
        <input
          type="text"
          placeholder="Search by project name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <label>
          <input
            type="checkbox"
            checked={filterAssignedOnly}
            onChange={(e) => setFilterAssignedOnly(e.target.checked)}
          />
          Show My Projects Only
        </label>
      </div>

      <div className="project-cards">
        {filteredProjects.length === 0 ? (
          <p>No projects found.</p>
        ) : (
          filteredProjects.map((p, idx) => {
            const progress = calculateProgress(p.tasks);
            return (
              <div
                key={idx}
                className={`project-card ${
                  isOverdue(p.endDate)
                    ? "overdue"
                    : isUpcoming(p.endDate)
                    ? "upcoming"
                    : ""
                }`}
              >
                <h3>{p.projectName}</h3>
                <p>
                  <strong>Client:</strong> {p.clientName}
                </p>
                <p>
                  <strong>Handled By:</strong> {p.projectHandledBy}
                </p>
                <p>
                  <strong>Team:</strong> {p.teamMembers.join(", ")}
                </p>
                <p>
                  <strong>Budget:</strong> ₹{p.projectBudget}
                </p>
                <p>
                  <strong>Priority:</strong> {p.priority}
                </p>
                <p>
                  <strong>Milestone:</strong> {p.milestone}
                </p>
                <p>
                  <strong>Description:</strong> {p.description}
                </p>
                <p>
                  <strong>Start Date:</strong> {p.startDate} |{" "}
                  <strong>End Date:</strong> {p.endDate}{" "}
                  {isOverdue(p.endDate) && (
                    <span className="status-overdue">Overdue</span>
                  )}
                  {isUpcoming(p.endDate) && !isOverdue(p.endDate) && (
                    <span className="status-upcoming">Deadline Soon</span>
                  )}
                </p>

                {/* Task List */}
                <div className="task-list">
                  <strong>Tasks:</strong>
                  {p.tasks.map((task, tIdx) => (
                    <div key={tIdx} className="task-item">
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => toggleTask(idx, tIdx)}
                      />
                      <span className={task.completed ? "completed" : ""}>
                        {task.name}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Progress Bar */}
                <div className="progress-bar-container">
                  <span>Progress: {progress}%</span>
                  <div className="progress-bar">
                    <div
                      className="progress-bar-filled"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
