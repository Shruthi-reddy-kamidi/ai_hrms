import React, { useState, useEffect } from "react";
import "./AdminProjectManagement.css";
import * as projectsApi from "./projectsApi";

export default function AdminProjectManagement() {
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch projects on component mount
  useEffect(() => {
    fetchProjectsData();
  }, []);

  const fetchProjectsData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await projectsApi.getProjects();
      console.log('Fetched projects data:', data);
      setProjects(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Error fetching projects:', err);
      setError(err.message || 'Failed to fetch projects');
      setProjects([]);
    } finally {
      setLoading(false);
    }
  };

  const demoProjects = [
    {
      priority: "High",
      projectName: "Website Redesign",
      clientName: "ABC Corp",
      clientNumber: "9876543210",
      email: "contact@abc.com",
      projectBudget: "50000",
      pipName: "PIP-001",
      milestone: "Design Phase",
      startDate: "2025-10-01",
      endDate: "2025-12-01",
      description: "Redesign company website to modern UI",
      projectHandledBy: "John Doe",
      teamMembers: ["Prathap", "Anita"],
    },
    {
      priority: "Medium",
      projectName: "Mobile App Development",
      clientName: "XYZ Ltd",
      clientNumber: "9123456780",
      email: "info@xyz.com",
      projectBudget: "120000",
      pipName: "PIP-002",
      milestone: "Development Phase",
      startDate: "2025-09-15",
      endDate: "2026-01-30",
      description: "Develop Android & iOS mobile app",
      projectHandledBy: "Manju",
      teamMembers: ["Pavan", "Ravi"],
    },
    {
      priority: "Low",
      projectName: "Marketing Campaign",
      clientName: "MNO Inc",
      clientNumber: "9988776655",
      email: "marketing@mno.com",
      projectBudget: "30000",
      pipName: "PIP-003",
      milestone: "Planning Phase",
      startDate: "2025-11-01",
      endDate: "2025-12-15",
      description: "Social media marketing campaign",
      projectHandledBy: "Ravi",
      teamMembers: ["Anita", "Prathap"],
    },
  ];

  // Filter projects by priority
  const filteredProjects =
    priorityFilter === "All"
      ? projects
      : projects.filter((p) => p.priority === priorityFilter);

  // Check if project is overdue
  const isOverdue = (endDate) => new Date(endDate) < new Date();

  return (
    <div className="admin-project-container">
      <div className="project-header">
        <h2>Admin Project Management</h2>
        <div className="filter">
          <label>Filter by Priority: </label>
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
          >
            <option>All</option>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="project-table">
          <thead>
            <tr>
              <th>Project Name</th>
              <th>Client Name</th>
              <th>Budget</th>
              <th>Priority</th>
              <th>Handled By</th>
              <th>Team Members</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredProjects.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ textAlign: "center" }}>
                  No projects found.
                </td>
              </tr>
            ) : (
              filteredProjects.map((p, idx) => (
                <tr key={idx} className={isOverdue(p.endDate) ? "overdue" : ""}>
                  <td>{p.projectName}</td>
                  <td>{p.clientName || "-"}</td>
                  <td>₹{p.projectBudget || 0}</td>
                  <td>{p.priority}</td>
                  <td>{p.projectHandledBy || "-"}</td>
                  <td>{Array.isArray(p.teamMembers) ? p.teamMembers.join(", ") : (typeof p.teamMembers === 'string' ? p.teamMembers : "-")}</td>
                  <td>{isOverdue(p.endDate) ? "Overdue" : "On Track"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
