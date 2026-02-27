import React, { useState, useEffect } from "react";
import "./SuperAdminProjectManagement.css";
import superAdminCRUD from "../../services/superAdminCRUD";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";

export default function SuperAdminProjectManagement() {
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  
  const teamMembersList = [
    'ES001', 'ES002', 'ES003', 'ES004', 'ES005',
    'ES006', 'ES007', 'ES008', 'ES009', 'ES010', 'ES011'
  ];

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [projectData, setProjectData] = useState({
    projectName: "",
    description: "",
    startDate: "",
    endDate: "",
    status: "active",
  });

  // Fetch projects from database
  const fetchProjects = async () => {
    try {
      setLoading(true);
      const data = await superAdminCRUD.getProjects();
      setProjects(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching projects:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const openAddModal = () => {
    setProjectData({
      projectName: "",
      description: "",
      startDate: "",
      endDate: "",
      status: "active",
    });
    setEditIndex(null);
    setShowProjectModal(true);
  };

  const openEditModal = (index) => {
    setProjectData({ ...projects[index] });
    setEditIndex(index);
    setShowProjectModal(true);
  };

  const closeModal = () => setShowProjectModal(false);

  const handleChange = (key, value) => {
    setProjectData((prev) => ({ ...prev, [key]: value }));
  };

  const handleFileChange = (key, file) => {
    setProjectData((prev) => ({ ...prev, [key]: file }));
  };

  const handleAddProject = async () => {
    try {
      // Convert ISO dates to YYYY-MM-DD format for database
      const formatDate = (dateString) => {
        if (!dateString) return null;
        const date = new Date(dateString);
        return date.toISOString().split('T')[0];
      };

      // Map status values to database enum values
      const statusMap = {
        'active': 'Active',
        'Active': 'Active',
        'completed': 'Completed',
        'Completed': 'Completed',
        'on hold': 'On Hold',
        'on-hold': 'On Hold',
        'On Hold': 'On Hold',
        'cancelled': 'Cancelled',
        'Cancelled': 'Cancelled'
      };

      const apiData = {
        project_name: projectData.projectName,
        description: projectData.description,
        start_date: formatDate(projectData.startDate),
        end_date: formatDate(projectData.endDate),
        status: statusMap[projectData.status] || 'Active',
        client_name: projectData.clientName || '',
        project_budget: projectData.projectBudget || 0,
        priority: projectData.priority || 'Medium',
        project_handled_by: projectData.projectHandledBy || '',
        team_members: JSON.stringify(projectData.teamMembers || [])
      };
      
      if (editIndex !== null) {
        const project = projects[editIndex];
        await superAdminCRUD.updateProject(project.id, apiData);
        alert('Project updated successfully!');
      } else {
        await superAdminCRUD.createProject(apiData);
        alert('Project created successfully!');
      }
      
      // Refresh projects from database
      await fetchProjects();
      setShowProjectModal(false);
    } catch (error) {
      console.error('Error saving project:', error);
      alert('Failed to save project. Please try again.');
    }
  };

  const handleDelete = async (index) => {
    if (window.confirm("Are you sure to delete this project?")) {
      try {
        const project = projects[index];
        await superAdminCRUD.deleteProject(project.id);
        
        // Refresh projects from database
        await fetchProjects();
        alert('Project deleted successfully!');
      } catch (error) {
        console.error('Error deleting project:', error);
        alert('Failed to delete project. Please try again.');
      }
    }
  };

  const handleDrop = (e, key) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(key, e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e) => e.preventDefault();

  return (
    <div className="project-container">
      <div className="project-header">
        <h2>Super Admin Project Management</h2>
        <button className="add-project-btn" onClick={openAddModal}>
          <FaPlus /> Create Project
        </button>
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
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ textAlign: "center" }}>
                  No projects found.
                </td>
              </tr>
            ) : (
              projects.map((p, idx) => (
                <tr key={idx}>
                  <td>{p.projectName || '-'}</td>
                  <td>{p.client_name || '-'}</td>
                  <td>{p.project_budget ? `₹${Number(p.project_budget).toLocaleString()}` : '-'}</td>
                  <td>{p.priority || '-'}</td>
                  <td>{p.project_handled_by || '-'}</td>
                  <td>
                    {p.team_members ? 
                      (typeof p.team_members === 'string' ? 
                        JSON.parse(p.team_members).join(', ') : 
                        Array.isArray(p.team_members) ? p.team_members.join(', ') : '-'
                      ) : '-'
                    }
                  </td>
                  <td>
                    <div className="row-actions">
                      <button
                        className="icon-btn small"
                        onClick={() => openEditModal(idx)}
                        title="Edit Project"
                      >
                        <FaEdit />
                      </button>
                      <button
                        className="icon-btn small delete"
                        onClick={() => handleDelete(idx)}
                        title="Delete Project"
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

      {/* ADD / EDIT PROJECT MODAL */}
      {showProjectModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editIndex !== null ? "Edit Project" : "Create Project"}</h3>
              <button className="close-btn" onClick={closeModal}>
                ×
              </button>
            </div>

            <div className="modal-body-grid">
              {/* Form fields aligned left */}
              {[
                ["Priority", "priority", "select", ["High", "Medium", "Low"]],
                ["Project Name", "projectName", "text"],
                ["Client Name", "clientName", "text"],
                ["Client Number", "clientNumber", "text"],
                ["Email ID", "email", "email"],
                ["Project Budget", "projectBudget", "number"],
                ["PIP Name", "pipName", "text"],
                ["Milestone", "milestone", "text"],
              ].map(([label, key, type, options]) => (
                <div key={key} className="form-row">
                  <label>{label}</label>
                  {type === "select" ? (
                    <select
                      value={projectData[key]}
                      onChange={(e) => handleChange(key, e.target.value)}
                    >
                      {options.map((opt) => (
                        <option key={opt}>{opt}</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type={type}
                      value={projectData[key]}
                      onChange={(e) => handleChange(key, e.target.value)}
                    />
                  )}
                </div>
              ))}

              <div className="form-row">
                <label>SOP & EOP File (Drag & Drop)</label>
                <div
                  className="drop-zone"
                  onDrop={(e) => handleDrop(e, "sopFile")}
                  onDragOver={handleDragOver}
                >
                  {projectData.sopFile
                    ? projectData.sopFile.name
                    : "Drop or click to upload file"}
                </div>
              </div>

              <div className="form-row">
                <label>Start Date</label>
                <input
                  type="date"
                  value={projectData.startDate}
                  onChange={(e) => handleChange("startDate", e.target.value)}
                />
              </div>

              <div className="form-row">
                <label>End Date</label>
                <input
                  type="date"
                  value={projectData.endDate}
                  onChange={(e) => handleChange("endDate", e.target.value)}
                />
              </div>

              <div className="form-row">
                <label>Project Description</label>
                <textarea
                  value={projectData.description}
                  onChange={(e) => handleChange("description", e.target.value)}
                />
              </div>

              <div className="form-row">
                <label>Project Handled By</label>
                <input
                  type="text"
                  value={projectData.projectHandledBy}
                  onChange={(e) =>
                    handleChange("projectHandledBy", e.target.value)
                  }
                />
              </div>

              <div className="form-row">
                <label>Team Members</label>
                <select
                  multiple
                  value={projectData.teamMembers}
                  onChange={(e) =>
                    handleChange(
                      "teamMembers",
                      Array.from(
                        e.target.selectedOptions,
                        (option) => option.value
                      )
                    )
                  }
                >
                  {teamMembersList.map((member) => (
                    <option key={member} value={member}>
                      {member}
                    </option>
                  ))}
                </select>
                <small>
                  Hold Ctrl (Windows) or Cmd (Mac) to select multiple
                </small>
              </div>

              <div className="form-row">
                <label>Company Logo</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    handleFileChange("companyLogo", e.target.files[0])
                  }
                />
              </div>
            </div>

            <div className="modal-actions">
              <button className="modal-btn cancel" onClick={closeModal}>
                Cancel
              </button>
              <button className="modal-btn" onClick={handleAddProject}>
                {editIndex !== null ? "Update Project" : "Add Project"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
