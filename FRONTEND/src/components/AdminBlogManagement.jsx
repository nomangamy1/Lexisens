import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AdminBlogManagement.css';

const AdminBlogManagement = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingBlogId, setEditingBlogId] = useState(null);
  const [editBlogData, setEditBlogData] = useState({
    title: '',
    author: '',
    content: '',
    image: '',
    category: ''
  });

  const [creatingNewBlog, setCreatingNewBlog] = useState(false);
  const [newBlogData, setNewBlogData] = useState({
    title: '',
    author: '',
    content: '',
    image: '',
    category: ''
  });

  const fetchBlogs = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('adminToken');
      const config = {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      };
      const response = await axios.get('/api/admin/blogs', config);
      setBlogs(Array.isArray(response.data) ? response.data : (response.data.blogs || []));
    } catch (err) {
      console.error('Error fetching blogs for admin:', err);
      setError('Failed to load blog posts for management.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleEditBlogClick = (blog) => {
    setEditingBlogId(blog.id);
    setEditBlogData({
      title: blog.title,
      author: blog.author || '',
      content: blog.content,
      image: blog.image || '',
      category: blog.category || ''
    });
    setCreatingNewBlog(false);
  };

  const handleUpdateBlog = async (e, blogId) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('adminToken');
      if (!token) {
        setError("Authentication token not found. Please log in again.");
        setLoading(false);
        return;
      }

      const config = {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      };

      await axios.put(`/api/admin/blogs/${blogId}`, editBlogData, config);
      setEditingBlogId(null);
      fetchBlogs();
    } catch (err) {
      console.error('Error updating blog:', err);
      setError(err.response?.data?.message || 'Failed to update blog.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteBlog = async (blogId) => {
    if (window.confirm('Are you sure you want to delete this blog post?')) {
      setLoading(true);
      setError(null);
      try {
        const token = localStorage.getItem('adminToken');
        if (!token) {
          setError("Authentication token not found. Please log in again.");
          setLoading(false);
          return;
        }

        const config = {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        };

        await axios.delete(`/api/admin/blogs/${blogId}`, config);
        fetchBlogs();
      } catch (err) {
        console.error('Error deleting blog:', err);
        setError(err.response?.data?.message || 'Failed to delete blog.');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleCreateNewBlog = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('adminToken');
      if (!token) {
        setError("Authentication token not found. Please log in again.");
        setLoading(false);
        return;
      }

      const config = {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      };

      await axios.post('/api/admin/blogs', newBlogData, config);
      setNewBlogData({
        title: '',
        author: '',
        content: '',
        image: '',
        category: ''
      });
      setCreatingNewBlog(false); 
      fetchBlogs();
    } catch (err) {
      console.error('Error creating blog:', err);
      setError(err.response?.data?.message || 'Failed to create blog post.');
    } finally {
      setLoading(false);
    }
  };

  if (loading && blogs.length === 0) {
    return (
      <div className="admin-blog-container">
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Loading blog posts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-blog-container">
      <div className="admin-header">
        <h1 className="admin-title">Blog Management</h1>
        <p className="admin-subtitle">Create, edit, and manage your blog posts</p>
      </div>

      {error && (
        <div className="error-alert">
          <div className="error-content">
            <span className="error-icon">⚠</span>
            <span>{error}</span>
          </div>
        </div>
      )}

      <div className="admin-content">
        {creatingNewBlog ? (
          <div className="form-card">
            <div className="form-header">
              <h2>Create New Blog Post</h2>
              <p>Fill out the form below to create a new blog post</p>
            </div>
            
            <form className="blog-form" onSubmit={handleCreateNewBlog}>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="newBlogTitle" className="form-label">
                    Title
                    <span className="required">*</span>
                  </label>
                  <input
                    id="newBlogTitle"
                    type="text"
                    className="form-input"
                    value={newBlogData.title}
                    onChange={e => setNewBlogData(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Enter blog title"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="newBlogAuthor" className="form-label">
                    Author
                  </label>
                  <input
                    id="newBlogAuthor"
                    type="text"
                    className="form-input"
                    value={newBlogData.author}
                    onChange={e => setNewBlogData(prev => ({ ...prev, author: e.target.value }))}
                    placeholder="Enter author name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="newBlogCategory" className="form-label">
                    Category
                  </label>
                  <input
                    id="newBlogCategory"
                    type="text"
                    className="form-input"
                    value={newBlogData.category}
                    onChange={e => setNewBlogData(prev => ({ ...prev, category: e.target.value }))}
                    placeholder="Enter category"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="newBlogImage" className="form-label">
                    Featured Image URL
                  </label>
                  <input
                    id="newBlogImage"
                    type="url"
                    className="form-input"
                    value={newBlogData.image}
                    onChange={e => setNewBlogData(prev => ({ ...prev, image: e.target.value }))}
                    placeholder="https://example.com/image.jpg"
                  />
                </div>
              </div>

              <div className="form-group full-width">
                <label htmlFor="newBlogContent" className="form-label">
                  Content
                  <span className="required">*</span>
                </label>
                <textarea
                  id="newBlogContent"
                  className="form-textarea"
                  value={newBlogData.content}
                  onChange={e => setNewBlogData(prev => ({ ...prev, content: e.target.value }))}
                  placeholder="Write your blog content here..."
                  rows="8"
                  required
                />
              </div>

              <div className="form-actions">
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  onClick={() => setCreatingNewBlog(false)}
                  disabled={loading}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="btn btn-primary" 
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <div className="btn-spinner"></div>
                      Creating...
                    </>
                  ) : (
                    'Create Blog Post'
                  )}
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="create-section">
            <button 
              className="btn btn-primary create-btn" 
              onClick={() => {
                setCreatingNewBlog(true);
                setEditingBlogId(null);
                setNewBlogData({
                  title: '', 
                  author: '', 
                  content: '', 
                  image: '', 
                  category: ''
                });
              }}
            >
              <span className="btn-icon">+</span>
              Create New Blog Post
            </button>
          </div>
        )}

        <div className="blogs-section">
          <div className="section-header">
            <h2>Existing Blog Posts</h2>
            <span className="blog-count">{blogs.length} posts</span>
          </div>

          {blogs.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📝</div>
              <h3>No blog posts yet</h3>
              <p>Create your first blog post to get started</p>
              <button 
                className="btn btn-primary" 
                onClick={() => {
                  setCreatingNewBlog(true);
                  setEditingBlogId(null);
                }}
              >
                Create Your First Post
              </button>
            </div>
          ) : (
            <div className="blogs-grid">
              {blogs.map(blog => (
                <div key={blog.id} className="blog-card">
                  {editingBlogId === blog.id ? (
                    <div className="edit-form-wrapper">
                      <div className="form-header">
                        <h3>Edit Blog Post</h3>
                      </div>
                      
                      <form 
                        className="blog-form" 
                        onSubmit={(e) => handleUpdateBlog(e, blog.id)}
                      >
                        <div className="form-grid">
                          <div className="form-group">
                            <label htmlFor={`editBlogTitle-${blog.id}`} className="form-label">
                              Title
                              <span className="required">*</span>
                            </label>
                            <input
                              id={`editBlogTitle-${blog.id}`}
                              type="text"
                              className="form-input"
                              value={editBlogData.title}
                              onChange={e => setEditBlogData(prev => ({ ...prev, title: e.target.value }))}
                              required
                            />
                          </div>

                          <div className="form-group">
                            <label htmlFor={`editBlogAuthor-${blog.id}`} className="form-label">
                              Author
                            </label>
                            <input
                              id={`editBlogAuthor-${blog.id}`}
                              type="text"
                              className="form-input"
                              value={editBlogData.author}
                              onChange={e => setEditBlogData(prev => ({ ...prev, author: e.target.value }))}
                            />
                          </div>

                          <div className="form-group">
                            <label htmlFor={`editBlogCategory-${blog.id}`} className="form-label">
                              Category
                            </label>
                            <input
                              id={`editBlogCategory-${blog.id}`}
                              type="text"
                              className="form-input"
                              value={editBlogData.category}
                              onChange={e => setEditBlogData(prev => ({ ...prev, category: e.target.value }))}
                            />
                          </div>

                          <div className="form-group">
                            <label htmlFor={`editBlogImage-${blog.id}`} className="form-label">
                              Image URL
                            </label>
                            <input
                              id={`editBlogImage-${blog.id}`}
                              type="url"
                              className="form-input"
                              value={editBlogData.image}
                              onChange={e => setEditBlogData(prev => ({ ...prev, image: e.target.value }))}
                            />
                          </div>
                        </div>

                        <div className="form-group full-width">
                          <label htmlFor={`editBlogContent-${blog.id}`} className="form-label">
                            Content
                            <span className="required">*</span>
                          </label>
                          <textarea
                            id={`editBlogContent-${blog.id}`}
                            className="form-textarea"
                            value={editBlogData.content}
                            onChange={e => setEditBlogData(prev => ({ ...prev, content: e.target.value }))}
                            rows="6"
                            required
                          />
                        </div>

                        <div className="form-actions">
                          <button 
                            type="button" 
                            className="btn btn-secondary" 
                            onClick={() => setEditingBlogId(null)}
                            disabled={loading}
                          >
                            Cancel
                          </button>
                          <button 
                            type="submit" 
                            className="btn btn-success" 
                            disabled={loading}
                          >
                            {loading ? (
                              <>
                                <div className="btn-spinner"></div>
                                Saving...
                              </>
                            ) : (
                              'Save Changes'
                            )}
                          </button>
                        </div>
                      </form>
                    </div>
                  ) : (
                    <div className="blog-preview">
                      {blog.image && (
                        <div className="blog-image">
                          <img 
                            src={blog.image} 
                            alt={blog.title}
                            onError={(e) => {
                              e.target.style.display = 'none';
                            }}
                          />
                        </div>
                      )}
                      
                      <div className="blog-content">
                        <div className="blog-meta">
                          {blog.category && (
                            <span className="blog-category">{blog.category}</span>
                          )}
                          <span className="blog-date">
                            {new Date(blog.createdAt).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric'
                            })}
                          </span>
                        </div>
                        
                        <h3 className="blog-title">{blog.title}</h3>
                        
                        {blog.author && (
                          <p className="blog-author">By {blog.author}</p>
                        )}
                        
                        <p className="blog-excerpt">
                          {blog.content.length > 120 
                            ? `${blog.content.substring(0, 120)}...`
                            : blog.content
                          }
                        </p>
                        
                        <div className="blog-actions">
                          <button
                            className="btn btn-outline"
                            onClick={() => handleEditBlogClick(blog)}
                            disabled={loading}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-destructive"
                            onClick={() => handleDeleteBlog(blog.id)}
                            disabled={loading}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminBlogManagement;