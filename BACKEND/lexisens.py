import os 
import pytest 
from flask import Flask,jsonify,send_from_directory
from dotenv import load_dotenv 
import click
from models.subscriber import PushSubscription 
from models.contactMessage import Contact
from models.blog import Blog
from models.user import User  
from models.projects import Project
from models.AboutUs import AboutContent
load_dotenv()
from config import Development
from flask_cors import CORS
from extensions import db 
from flask_jwt_extended import JWTManager
from flask_migrate import Migrate
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address
from werkzeug.security import generate_password_hash

limiter = Limiter(
        key_func = get_remote_address,
        default_limits=["200 per day", "50 per hour"]
    )

from routes.projects import public_project_bp
from routes.admin.Admin import admin_auth_bp
from routes.admin.Admin import admin_blog_bp
from routes.AboutUs import about_bp
from routes.AboutUs import admin_content_bp
from routes.admin.Admin import admin_projects_bp
from routes.homepage import homepage_bp
from routes.blog import public_blog_bp
    

def lexisens():
    frontend_build = os.path.abspath(
        os.path.join(os.path.dirname(__file__), "..", "FRONTEND", "build")
    )
    app = Flask(__name__, static_folder=None)
    app.config['LIMITER_STORAGE_URL'] = os.getenv("LIMITER_STORAGE_URL", "memory://")
    limiter.init_app(app)

    app.config.from_object(Development)
    if os.getenv("FLASK_ENV") == "production":
        from config import Production
        app.config.from_object(Production)
    db.init_app(app)
    with app.app_context():
        if not AboutContent.query.first():
            default_about = AboutContent(
                title="About Lexisens",
                our_story="Lexisens is a personal platform for sharing ideas at the intersection of machine learning, artificial intelligence, philosophy, and good leadership.",
                what_we_do="We explore practical AI, responsible technology, philosophical questions, and leadership principles through clear writing, research notes, and honest reflection.",
                founder_message="Technology matters most when it expands human understanding and helps people lead responsibly. Through Lexisens, I share ideas that connect technical progress with wisdom and purpose.",
                founder_name="Ian Chege"
            )
            db.session.add(default_about)
            db.session.commit()
    admin_email = os.getenv("ADMIN_EMAIL")
    admin_password = os.getenv("ADMIN_PASSWORD")
    if admin_email and admin_password:
        with app.app_context():
            admin = User.query.filter_by(email=admin_email.strip().lower()).first()
            if not admin:
                admin = User(
                    email=admin_email.strip().lower(),
                    password_hash=generate_password_hash(admin_password),
                    is_Admin=True
                )
                db.session.add(admin)
            else:
                admin.password_hash = generate_password_hash(admin_password)
                admin.is_Admin = True
            db.session.commit()

    @app.cli.command("create-admin")
    @click.option("--email", prompt=True)
    @click.password_option()
    def create_admin(email, password):
        with app.app_context():
            admin = User.query.filter_by(email=email.lower()).first()
            if admin:
                admin.password_hash = generate_password_hash(password)
                admin.is_Admin = True
            else:
                admin = User(
                    email=email.lower(),
                    password_hash=generate_password_hash(password),
                    is_Admin=True
                )
                db.session.add(admin)
            db.session.commit()
            click.echo("Admin account created or updated.")
    migrate =Migrate(app,db)
    cors_origins = os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",")
    CORS(app, supports_credentials=True, origins=cors_origins)
    app.config["JWT_SECRET_KEY"] = os.getenv("JWT_SECRET_KEY") or app.config.get("JWT_SECRET_KEY") or "change-this-in-production"
    jwt =JWTManager(app)
    @jwt.unauthorized_loader
    def unauthorized_response(callback):
        print(f"DEBUG: Unauthorized attempt - {callback}")
        return jsonify({"message": "Missing Authorization Header or Invalid Token"}), 401

    @jwt.invalid_token_loader
    def invalid_token_response(callback):
        print(f"DEBUG: Invalid Token attempt - {callback}")
        return jsonify({"message": f"Signature verification failed: {callback}"}), 422
    @jwt.expired_token_loader
    def expired_token_response(callback):
        print(f"DEBUG: Expired Token attempt - {callback}")
        return jsonify({"message": "Token has expired"}), 401
   
    app.register_blueprint(homepage_bp)
    app.register_blueprint(about_bp,url_prefix='/api')
    app.register_blueprint(admin_projects_bp)
    app.register_blueprint(admin_content_bp,url_prefix='/api')
    app.register_blueprint(admin_blog_bp)
    app.register_blueprint(admin_auth_bp)
    app.register_blueprint(public_project_bp,url_prefix='/api')
    app.register_blueprint(public_blog_bp)

    frontend_build = os.path.abspath(
        os.path.join(app.root_path, "..", "FRONTEND", "build")
    )

    @app.route("/", defaults={"path": ""})
    @app.route("/<path:path>")
    def serve_frontend(path):
        if path.startswith("api/"):
            return jsonify({"message": "API endpoint not found"}), 404
        candidate = os.path.join(frontend_build, path)
        if path and os.path.isfile(candidate):
            return send_from_directory(frontend_build, path)
        index_file = os.path.join(frontend_build, "index.html")
        if os.path.isfile(index_file):
            return send_from_directory(frontend_build, "index.html")
        return jsonify({"message": "Frontend build not found"}), 404
    

    print("\n--- Begin flask url Map")
    for rule in  app.url_map.iter_rules():
        print(f"Endpoint: {rule.endpoint},Methods:{rule.methods},Rule {rule.rule}")
    print("--end of flask url map--\n")
    

    return app


    




