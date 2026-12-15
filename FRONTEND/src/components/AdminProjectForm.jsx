import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Upload, X, CheckCircle, AlertCircle, Loader2, Link as LinkIcon, User, Code, FileText } from 'lucide-react';
import './AdminProjectForm.css';

const CLOUDINARY_UPLOAD_PRESET = 'lexisens_uploads';
const CLOUDINARY_CLOUD_NAME = 'dpho03yqo';

const AdminProjectForm = ({ projectToEdit, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    technology: '', 
    developer: '',  
    image: '', 
    link: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  useEffect(() => {
    if (projectToEdit && projectToEdit.id) { 
      setFormData(projectToEdit);
    } else {
      setFormData({ name: '', description: '', technology: '', developer: '', image: '', link: '' });
      setImageFile(null);
    }
  }, [projectToEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const uploadImageToCloudinary = async (file) => {
    if (!file) return null;

    setLoading(true);
    const data = new FormData();
    data.append('file', file);
    data.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
    data.append('cloud_name', CLOUDINARY_CLOUD_NAME);

    try {
      const response = await axios.post(
        `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
        data
      );
      setLoading(false);
      return response.data.secure_url; 
    } catch (err) {
      console.error('Cloudinary upload error:', err);
      setError('Failed to upload image. Please try again.');
      setLoading(false);
      return null;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      let imageUrl = formData.image; 
      if (imageFile) {
        imageUrl = await uploadImageToCloudinary(imageFile);
        if (!imageUrl) {
          return;
        }
      }

      const token = localStorage.getItem('adminToken');
      if (!token) {
        setError("Authentication token not found. Please log in.");
        setLoading(false);
        return;
      }

      const config = {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      };

      let response;
      if (projectToEdit && projectToEdit.id) { 
        response = await axios.put(
          `/api/admin/projects/${projectToEdit.id}`,
          { ...formData, image: imageUrl },
          config
        );
      } else {
        response = await axios.post(
          '/api/admin/projects', 
          { ...formData, image: imageUrl },
          config
        );
      }

      setLoading(false);
      if (typeof onSuccess === 'function') {
        onSuccess(response.data.project || response.data);
      }
    } catch (err) {
      setLoading(false);
      console.error('Project submission error:', err);
      setError(err.response?.data?.message || 'An error occurred during submission.');
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setFormData(prev => ({ ...prev, image: '' }));
  };

  return (
    <div className="admin-form-container">
      <div className="admin-form-card">
        <div className="admin-form-header">
          <h2 className="admin-form-title">
            {projectToEdit && projectToEdit.id ? 'Edit Project' : 'Create New Project'}
          </h2>
          <p className="admin-form-subtitle">
            {projectToEdit && projectToEdit.id 
              ? 'Update your project details below' 
              : 'Fill in the details to create a new project'
            }
          </p>
        </div>

        {error && (
          <div className="admin-alert admin-alert-error">
            <AlertCircle className="admin-alert-icon" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="admin-form">
          <div className="admin-form-grid">
            <div className="admin-form-group">
              <label htmlFor="name" className="admin-form-label">
                <FileText className="admin-form-label-icon" />
                Project Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="admin-form-input"
                placeholder="Enter project name"
                required
              />
            </div>

            <div className="admin-form-group">
              <label htmlFor="developer" className="admin-form-label">
                <User className="admin-form-label-icon" />
                Developer
              </label>
              <input
                type="text"
                id="developer"
                name="developer"
                value={formData.developer}
                onChange={handleChange}
                className="admin-form-input"
                placeholder="Developer name"
                required
              />
            </div>

            <div className="admin-form-group admin-form-group-full">
              <label htmlFor="description" className="admin-form-label">
                <FileText className="admin-form-label-icon" />
                Description
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="admin-form-textarea"
                placeholder="Describe your project"
                rows={4}
                required
              />
            </div>

            <div className="admin-form-group">
              <label htmlFor="technology" className="admin-form-label">
                <Code className="admin-form-label-icon" />
                Technologies Used
              </label>
              <input
                type="text"
                id="technology"
                name="technology"
                value={formData.technology}
                onChange={handleChange}
                className="admin-form-input"
                placeholder="React, Node.js, MongoDB..."
              />
            </div>

            <div className="admin-form-group">
              <label htmlFor="link" className="admin-form-label">
                <LinkIcon className="admin-form-label-icon" />
                Project Link
              </label>
              <input
                type="url"
                id="link"
                name="link"
                value={formData.link}
                onChange={handleChange}
                className="admin-form-input"
                placeholder="https://your-project.com"
              />
            </div>

            <div className="admin-form-group admin-form-group-full">
              <label htmlFor="imageFile" className="admin-form-label">
                <Upload className="admin-form-label-icon" />
                Project Image
              </label>
              
              <div className="admin-file-upload">
                <input
                  type="file"
                  id="imageFile"
                  name="imageFile"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="admin-file-input"
                />
                <label htmlFor="imageFile" className="admin-file-label">
                  <Upload className="admin-file-upload-icon" />
                  <span>Choose an image</span>
                  <span className="admin-file-help">PNG, JPG up to 10MB</span>
                </label>
              </div>

              {formData.image && !imageFile && (
                <div className="admin-current-image">
                  <span className="admin-current-image-text">Current image:</span>
                  <div className="admin-current-image-link">
                    <a 
                      href={formData.image} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="admin-link"
                    >
                      {formData.image.substring(0, Math.min(formData.image.length, 40))}...
                    </a>
                    <button
                      type="button"
                      onClick={removeImage}
                      className="admin-remove-btn"
                    >
                      <X className="admin-remove-icon" />
                    </button>
                  </div>
                </div>
              )}

              {imageFile && (
                <div className="admin-new-image">
                  <CheckCircle className="admin-success-icon" />
                  <span>New image selected: {imageFile.name}</span>
                  <button
                    type="button"
                    onClick={() => setImageFile(null)}
                    className="admin-remove-btn"
                  >
                    <X className="admin-remove-icon" />
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="admin-form-actions">
            <button 
              type="submit" 
              disabled={loading}
              className="admin-submit-btn"
            >
              {loading ? (
                <>
                  <Loader2 className="admin-loading-icon" />
                  {projectToEdit && projectToEdit.id ? 'Updating...' : 'Creating...'}
                </>
              ) : (
                <>
                  <CheckCircle className="admin-submit-icon" />
                  {projectToEdit && projectToEdit.id ? 'Update Project' : 'Create Project'}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminProjectForm;