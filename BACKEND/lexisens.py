import os 
import pytest 
from flask import Flask,jsonify 
from dotenv import load_dotenv 
from models.subscriber import PushSubscription 
from models.contactMessage import Contact
from models.blog import Blog
from models.user import User  
from models.projects import Project
load_dotenv()
from config import Development
from flask_cors import CORS
from extensions import db 
from flask_jwt_extended import JWTManager
from flask_migrate import Migrate
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address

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
    

def lexisens(): 
    app = Flask(__name__)
    app.config['LIMITER_STORAGE_URL'] = "redis://localhost:6379"
    limiter.init_app(app) 
    
    app.config.from_object(Development)
    db.init_app(app)
    migrate =Migrate(app,db)
    CORS(app, supports_credentials=True,origins=["http://localhost:3000"])
    app.config["JWT_SECRET_KEY"] = os.getenv("JWT_SECRET_KEY")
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
    app.register_blueprint(admin_blog_bp,url_prefix='/api')
    app.register_blueprint(admin_auth_bp)
    app.register_blueprint(public_project_bp,url_prefix='/api')
    

    print("\n--- Begin flask url Map")
    for rule in  app.url_map.iter_rules():
        print(f"Endpoint: {rule.endpoint},Methods:{rule.methods},Rule {rule.rule}")
    print("--end of flask url map--\n")
    

    return app


    




