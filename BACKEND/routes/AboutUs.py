from flask import Blueprint,jsonify,request
from extensions import db 
from models.AboutUs import AboutContent
from decorators import admin_required 
about_bp =Blueprint('about',__name__)
admin_content_bp = Blueprint('admin_content',__name__)

@about_bp.route('/about',methods=['GET'])
def get_about_content():
    content = AboutContent.query.first()
    if content:
        return jsonify(content.to_dict()),200
    else:
        return jsonify({'message':"About Us not found"}),404
#this is for the admin dashboard to update the About Us content    
@admin_content_bp.route('/about',methods=['PUT'])
@admin_required
def update_about_content():
    data = request.get_json()
    content= AboutContent.query.first()
    if not content:
        content = AboutContent()
        db.session.add(content)
    required_fields = ['our_story','what_we_do','founder_message']
    for field in required_fields:
         if field not in data or not data[field]:
             return jsonify({'message':f"'{field}'is requied and cannot be empty"}),400
    max_lengths ={
        'title':255,
        'our_story':5000,
        'what_we_do':2000,
        'founder_message':3000,
    }
    for field,max_len in max_lengths.items():
        if field in data and len(data[field]) > max_len:
            return jsonify({"message": f"'{field}' exceeds maximum length of {max_len} characters"}),400
    if data:
        content.title =data.get('title', content.title)
        content.our_story =data.get('our_story', content.our_story)
        content.what_we_do =data.get('what_we_do', content.what_we_do)
        content.founder_message =data.get('founder_message', content.founder_message)
    try:
        db.session.commit()
        return jsonify(content.to_dict()),200
    except Exception as e:
        db.session.rollback()
        return jsonify({"message":"Error updating About us Content","error":str(e)}),500


    
    
    