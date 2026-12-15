from flask import jsonify ,Blueprint 
from models.blog import Blog 

public_blog_bp =Blueprint('public_blog',__name__,url_prefix='/api/blogs')

@public_blog_bp.route('/',methods=['GET'], strict_slashes=False)
def  get_all_public_blogs():
    
    blogs = Blog.query.order_by(Blog.created_at.desc()).all()
    return jsonify([blog.to_dict() for blog in blogs])


@public_blog_bp.route('/<int:blog_id>', methods=['GET'])
def get_public_blog(blog_id):
    blog =Blog.query.get_or_404(blog_id)
    return jsonify(blog.to_dict())