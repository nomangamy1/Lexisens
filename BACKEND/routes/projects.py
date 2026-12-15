from flask import jsonify,Blueprint 

from models.projects import Project
 
 
public_project_bp = Blueprint('public_projects',__name__)


@public_project_bp.route('/public_projects',methods=['GET'])
def get_all_projects():

    projects = Project.query.order_by(Project.id.desc()).all()
    return jsonify([project.to_dict() for project in projects])

@public_project_bp.route('/projects/<int:project_id>',methods=['GET'])
def get_public_project(project_id):
    
    project = Project.query.get_or_404(project_id)
    return jsonify(project.to_dict())
