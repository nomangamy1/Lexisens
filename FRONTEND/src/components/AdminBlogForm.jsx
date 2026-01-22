import React from 'react';

function AdminBlogForm() {
  return (
    <div className="admin-form-container">
      <h3>Create New Blog Post</h3>
      <form>
        <div>
          <label>Title:</label>
          <input type="text" placeholder="Blog Title" />
        </div>
        <div>
          <label>Content:</label>
          <textarea placeholder="Blog Content"></textarea>
        </div>
        <div>
          <label>Author:</label>
          <input type="text" placeholder="Author Name" />
        </div>
        <button type="submit">Submit Blog</button>
      </form>
    </div>
  );
}

export default AdminBlogForm;