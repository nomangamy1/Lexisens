// src/components/BlogList.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom'; // Import Link for navigation
import { useSearchParams } from 'react-router-dom';
import './BlogList.css'; // Create this CSS file for styling

const BlogList = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchParams] = useSearchParams();
  const searchQuery = (searchParams.get('q') || '').trim().toLowerCase();

  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get('/api/blogs'); 
        setBlogs(response.data);
      } catch (err) {
        console.error('Error fetching blogs:', err);
        setError('Failed to load blog posts. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  if (loading) {
    return <div className="blog-list-container"><p>Loading blog posts...</p></div>;
  }

  if (error) {
    return <div className="blog-list-container"><p className="error-message">{error}</p></div>;
  }

  if (blogs.length === 0) {
    return <div className="blog-list-container"><p>No blog posts found.</p></div>;
  }

  const filteredBlogs = blogs.filter(blog => {
    if (!searchQuery) return true;
    return [blog.title, blog.author, blog.category, blog.content]
      .filter(Boolean)
      .some(value => value.toLowerCase().includes(searchQuery));
  });

  if (filteredBlogs.length === 0) {
    return (
      <div className="blog-list-container">
        <h2 className="blog-list-title">Latest Insights and Blogs</h2>
        <p>No blog posts match "{searchQuery}".</p>
      </div>
    );
  }

  return (
    <div className="blog-list-container">
      <h2 className="blog-list-title">Latest Insights and Blogs</h2>
      <div className="blogs-grid">
        {filteredBlogs.map(blog => (
          <div key={blog.id} className="blog-card">
            {blog.image && (
              <div className="blog-card-image-container">
                <img src={blog.image} alt={blog.title} className="blog-card-image" />
              </div>
            )}
            <div className="blog-card-content">
              <Link to={`/blogs/${blog.id}`} className="blog-card-title-link">
                <h3 className="blog-card-title">{blog.title}</h3>
              </Link>
              <p className="blog-card-meta">
                By {blog.author || 'Anonymous'} on {new Date(blog.created_at).toLocaleDateString()}
              </p>
              <p className="blog-card-category">{blog.category}</p>
              <p className="blog-card-excerpt">
                {blog.content.length > 150
                  ? `${blog.content.substring(0, 150)}...`
                  : blog.content}
              </p>
              <Link to={`/blogs/${blog.id}`} className="read-more-link">Read More</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogList;