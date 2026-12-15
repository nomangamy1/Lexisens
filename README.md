# Lexisens

Lexisens is a Flask and React platform for publishing ideas on machine learning,
artificial intelligence, philosophy, and leadership.

## Render deployment

1. Push this repository to GitHub.
2. In Render, choose **New > Blueprint** and select the repository.
3. Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in the Render service environment.
4. Set Cloudinary variables if image uploads are required.
5. Deploy. The build script builds React, installs Python dependencies, and applies migrations.

By default, the service uses SQLite. It will launch without a database resource, but SQLite
data may be lost when Render replaces or redeploys the instance. For persistent production
data, later create or attach PostgreSQL and set `DATABASE_URL` to its internal connection URL.

After deployment:

- Public site: `https://your-service.onrender.com`
- Admin login: `https://your-service.onrender.com/admin-login`
- Dashboard: `https://your-service.onrender.com/AdminDashboard`
