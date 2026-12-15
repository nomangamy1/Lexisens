import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import AdminProjectForm from './AdminProjectForm'; 
import {AdvancedImage } from "@cloudinary/react"; 
import {useNavigate} from 'react-router-dom';
import {cld} from '../App';
import { thumbnail } from '@cloudinary/url-gen/actions/resize';
import { auto } from '@cloudinary/url-gen/qualifiers/quality';
import { auto as autoFormat } from "@cloudinary/url-gen/qualifiers/format";

const AdminProjectManagement = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingProject, setEditingProject] = useState(null); 
  const navigate = useNavigate();


  const fetchProjects = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('adminToken');
      if (!token){
        setError("Admin login required. Please log in again.")
        setLoading(false)
        navigate('/admin-login');
        return;
      }
      const config ={
        headers:{
          'Authorization':`Bearer ${token}`

        }
      }

      const response = await axios.get('/api/admin/projects', config);


      setProjects(response.data);
    } catch (err) {
      console.error('Error fetching projects for admin:', err);
      setError('Failed to load projects for management.');
      localStorage.removeItem('adminToken');
      navigate('/admin-login');
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const handleEditClick = (project) => {
    setEditingProject(project);
  };

  const handleDeleteClick = async (projectId) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        setLoading(true);
        const token = localStorage.getItem('adminToken'); 
        if (!token) {
          setError("Authentication token not found. Please log in again.");
          setLoading(false);
          navigate('/admin-login');
          return;
        }

        const config = {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        };

        await axios.delete(`/api/admin/project/${projectId}`, config);
        alert('Project deleted successfully!');
        fetchProjects();
      } catch (err) {
        console.error('Error deleting project:', err);
        setError(err.response?.data?.message || 'Failed to delete project.');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleFormSuccess = (submittedProject) => {
    alert(editingProject ? 'Project updated successfully!' : 'Project created successfully!');
    setEditingProject(null); // Exit editing/creation mode
    fetchProjects(); // Re-fetch all projects to show the latest changes
  };

  if (loading) return <p>Loading projects...</p>;
  if (error) return <p className="error-message">{error}</p>;

  return (
    <div className="dashboard-section project-management-section">
      <h3>Manage Portfolio Projects</h3>

      {editingProject || editingProject !== null ? ( // If editingProject is an object (edit mode) or an empty object (create mode)
        <AdminProjectForm projectToEdit={editingProject} onSuccess={handleFormSuccess} />
      ) : (
        <button className="btn btn-primary create-project-btn" onClick={() => setEditingProject({})}>
          Add New Project
        </button>
      )}

      <h4 style={{ marginTop: '30px' }}>Your Existing Projects</h4>
      {projects.length === 0 ? (
        <p className="no-projects-message">No projects yet. Click "Add New Project" above!</p>
      ) : (
        <ul className="project-list">
          {projects.map(project => (
            <li key={project.id} className="project-item">
              <h4>{project.name}</h4>
              <p>{project.description.substring(0, 150)}{project.description.length > 150 ? '...' : ''}</p>
              {project.image &&(
                <AdvancedImage
                  cldImg={cld.image(project.image)
                    
                    .resize(thumbnail().width(100).height(auto()))
                    .quality(auto())
                    .format(autoFormat())
                  }
                className="project-image"
                alt ={project.name}
                />
              )}
              {project.link && <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">View Project</a>}
              <div className="project-actions">
                <button className="btn btn-info" onClick={() => handleEditClick(project)}>Edit</button>
                <button className="btn btn-danger" onClick={() => handleDeleteClick(project.id)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AdminProjectManagement;