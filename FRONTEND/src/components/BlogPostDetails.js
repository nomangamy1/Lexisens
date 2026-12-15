import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';
import './BlogPostDetails.css';

const BlogPostDetail = () => {
  const { blogId } = useParams(); // Matches the :blogId in your App.jsx route
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlog = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(`/api/blogs/${blogId}`);
        setBlog(response.data);
      } catch (err) {
        console.error('Error fetching blog post:', err);
        setError('Failed to load blog post. It might not exist or there was a network error.');
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [blogId]); // Re-run effect if blogId changes (e.g., navigating from one blog to another)

  if (loading) {
    return <div className="blog-detail-container"><p>Loading blog post...</p></div>;
  }

  if (error) {
    return <div className="blog-detail-container"><p className="error-message">{error}</p></div>;
  }

  if (!blog) {
    return <div className="blog-detail-container"><p>Blog post not found.</p></div>;
  }

  return (
    <div className="blog-detail-container">
      <h1 className="blog-detail-title">{blog.title}</h1>
      {blog.image && (
        <div className="blog-detail-image-container">
          <img src={blog.image} alt={blog.title} className="blog-detail-image" />
        </div>
      )}
      <p className="blog-detail-meta">
        By {blog.author || 'Anonymous'} on {new Date(blog.created_at).toLocaleDateString()}
      </p>
      {blog.category && <p className="blog-detail-category">Category: {blog.category}</p>}
      <div className="blog-detail-content">
        {/* You might want to use a library like 'dompurify' if 'blog.content' can contain unsafe HTML from user input */}
        {/* For now, assuming content is plain text or sanitized HTML */}
        <p>{blog.content}</p>
      </div>
      {/* Optionally, add a back button */}
      <Link to="/blogs" className="back-to-blogs-link">← Back to all Blogs</Link>
    </div>
  );
};

export default BlogPostDetail;