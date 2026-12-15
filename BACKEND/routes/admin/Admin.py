from email.mime import image
import cloudinary 
import cloudinary.uploader
from models.blog import Blog 
from config import Config
from decorators import admin_required 
from flask import Blueprint, request, jsonify, session
from flask_login import current_user,LoginManager ,logout_user 
from models.user import User 
from extensions import db    
from werkzeug.security import check_password_hash
from flask_jwt_extended import create_access_token,jwt_required,get_jwt_identity,get_jwt
from datetime import timedelta
from models.AboutUs import AboutContent
from models.projects import Project
from werkzeug.security import check_password_hash 

cloudinary.config(
    cloud_name=Config.CLOUD_NAME,
    api_key=Config.API_KEY,
    api_secret=Config.API_SECRET,
    secure=Config.SECURE
)

admin_projects_bp = Blueprint('projects',__name__,url_prefix ='/api/admin')
admin_blog_bp = Blueprint('blog',__name__,url_prefix='/api/admin')
admin_auth_bp = Blueprint('admin', __name__, url_prefix='/api/admin')
@admin_auth_bp.route('/signin', methods=['POST'])
def sign_in():
    data = request.get_json()
    email = data.get('email', '').strip().lower()
    password = data.get('password')

    if not email or not password:
        return jsonify({"message": "Email and password are required"}), 400

    user = User.query.filter_by(email=email).first()

    if not user or not check_password_hash(user.password_hash, password) or not user.is_Admin:
               return jsonify({"message": "Unauthorized acccess","isAdmin":False}), 401
    access_Token = create_access_token(identity = str(user.id),
                                       additional_claims={'is_Admin':user.is_Admin},
                                       expires_delta = timedelta(hours=1)
                                        )
    return jsonify(token=access_Token), 200
@admin_auth_bp.route('/check-admin',methods=['GET'])
@jwt_required(optional=True)
def check_admin_status():
    user_identity =get_jwt_identity()
    if user_identity:
        claims =get_jwt()
        if claims and claims.get('is_Admin'):
            return jsonify({"isAdmin":True,"message":"admin status confirmed"}),200
        else:
            return jsonify({"isAdmin":False,"message":"Forbidden :Not an admin"}),401
        
    else:
        return jsonify({"isAdmin":False,"Message":"unauthorized!!!"}),401

            
@admin_blog_bp.route('/blogs',methods=['GET'])
def get_all_blogs():
    blogs= Blog.query.all()
    return jsonify([blog.to_dict() for blog in blogs])

@admin_blog_bp.route('/blog/<int:blog_id>',methods=['GET'])
def get_blog(blog_id):
    blog = Blog.query.get_or_404(blog_id)
    return jsonify(blog.to_dict())

@admin_blog_bp.route('/blogs',methods=['POST'])
@admin_required
def create_blog():
    data =request.get_json()
    if not data or not  all(key in data for key in ['title','content','author',]):
        return jsonify({'message': 'Missing data'}),400
    
    new_blog = Blog(title=data['title'],
                    content=data['content'],
                    author=data['author'],
                    category=data.get('category', 'General'),
                    image=data.get('image')
                    )
    db.session.add(new_blog)
    db.session.commit()
    return jsonify(new_blog.to_dict()), 201


@admin_blog_bp.route('/blogs/<int:blog_id>',methods=['PUT'])
@admin_required
def update_blog(blog_id):
    blog =Blog.query.get_or_404(blog_id)
    data = request.get_json()
    
    if 'title' in data:
        blog.title = data['title']
    if 'content' in data:
        blog.content =data['content']
    if 'author' in data:
        blog.author = data['author']
    if 'category' in data:
        blog.category = data['category']
    if 'image' in data:
        blog.image = data['image']
        
    
    db.session.commit()
    return jsonify(blog.to_dict())

@admin_blog_bp.route('/blogs/<int:blog_id>',methods=['DELETE'])
@admin_required
def delete_blog(blog_id):
    blog = Blog.query.get_or_404(blog_id)
    db.session.delete(blog)
    db.session.commit()
    return jsonify({'message':'blog Deleted'}),204

@admin_projects_bp.route('/projects',methods=['POST'])
@admin_required
def create_project():
    data = request.get_json()
    if not data or not all(key in data for key in ['name','description','technology','developer','image','link']):
        return jsonify({'message': 'mising data required'}),400
    image = data.get('image')
    image_url = None 
    if image:
        try:
            upload_result = cloudinary.uploader.upload(image)
            image_url = upload_result.get('secure_url')
        except Exception as e:
            print(f"Cloudinary upload error: {e}")
            return jsonify({'message':  f"Image upload failed: {str(e)}"}), 500
    else:
        pass 
    if  not image_url and image :
        return jsonify({'message':'Image upload failed'}),500
    
    new_project = Project(name=data['name'],
        description=data['description'],
        technology=data['technology'],
        developer=data['developer'],
        image=image_url or data['image'],
        link=data['link'],
    )
    
    db.session.add(new_project)
    db.session.commit()
    return jsonify({'message':'project created','project':new_project.to_dict()}),201

@admin_projects_bp.route('/projects',methods=['GET'])
@admin_required
def get_all_admin_projects():
    projects =Project.query.order_by(Project.id.desc()).all()
    return jsonify([project.to_dict() for project in projects]),200


@admin_projects_bp.route('/project/<int:project_id>',methods=['DELETE'])
@admin_required
def del_project(project_id):
    project =Project.query.get_or_404(project_id)
    
    
    db.session.delete(project)
    db.session.commit()
    return jsonify({'message':'Project deleted'}),200

@admin_projects_bp.route('/projects/<int:project_id>',methods=['PUT'])
@admin_required
def update_project(project_id):
    project =Project.query.get_or_404(project_id)
    data =request.get_json()
    if 'name' in data:
        project.name =data['name']
    if 'description' in data:    
        project.description = data['description']
    if 'technology' in data:
        project.technology =data['technology']
    if 'developer' in data:
        project.developer = data['developer']
    if 'image' in data: 
        project.image = data.get('image',project.image)
    if 'link' in data:
        project.link =data.get('link',project.link)
    
    db.session.commit()
    return jsonify({'message': 'Project updated successfully' ,'project':project.to_dict()}),200

@admin_auth_bp.route('/signout', methods=['POST']) 
def signOut():

    return jsonify({"message": "Logout successful"}), 200    
    