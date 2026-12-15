import React, { useState } from 'react';
import axios from 'axios';
import './AdminBlogForm.css';

function AdminBlogForm({ onSuccess }) {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    author: '',
    category: 'General',
    image: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    const token = localStorage.getItem('adminToken');
    if (!token) {
      setError('Authentication token not found. Please log in again.');
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post('/api/admin/blogs', formData, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      setFormData({ title: '', content: '', author: '', category: 'General', image: '' });
      setSuccess('Blog post published successfully.');
      if (typeof onSuccess === 'function') {
        onSuccess(response.data);
      }
    } catch (submissionError) {
      setError(submissionError.response?.data?.message || 'Failed to publish blog post.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="blog-admin-form">
      <div className="blog-admin-form-header">
        <h3>Create New Blog Post</h3>
        <p>Publish an article for Machine Learning &amp; AI, Philosophy, or Leadership.</p>
      </div>
      {error && <p className="blog-form-alert blog-form-alert-error">{error}</p>}
      {success && <p className="blog-form-alert blog-form-alert-success">{success}</p>}
      <form onSubmit={handleSubmit} className="blog-form-grid">
        <div className="blog-form-field blog-form-field-wide">
          <label htmlFor="blog-title">Title</label>
          <input id="blog-title" name="title" value={formData.title} onChange={handleChange} placeholder="A clear, compelling title" required />
        </div>
        <div className="blog-form-field blog-form-field-wide">
          <label htmlFor="blog-content">Content</label>
          <textarea id="blog-content" name="content" value={formData.content} onChange={handleChange} placeholder="Write or paste the full article..." required />
        </div>
        <div className="blog-form-field">
          <label htmlFor="blog-author">Author</label>
          <input id="blog-author" name="author" value={formData.author} onChange={handleChange} placeholder="Author name" required />
        </div>
        <div className="blog-form-field">
          <label htmlFor="blog-category">Category</label>
          <select id="blog-category" name="category" value={formData.category} onChange={handleChange}>
            <option value="General">General</option>
            <option value="Machine Learning & AI">Machine Learning &amp; AI</option>
            <option value="Philosophy">Philosophy</option>
            <option value="Leadership">Leadership</option>
          </select>
        </div>
        <div className="blog-form-field blog-form-field-wide">
          <label htmlFor="blog-image">Featured image URL <span>(optional)</span></label>
          <input id="blog-image" name="image" value={formData.image} onChange={handleChange} placeholder="https://example.com/article-cover.jpg" />
        </div>
        <div className="blog-form-actions blog-form-field-wide">
          <button type="submit" className="blog-form-submit" disabled={loading}>
            {loading ? 'Publishing...' : 'Publish Blog'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default AdminBlogForm;