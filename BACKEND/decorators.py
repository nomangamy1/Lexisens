from functools import wraps 
from flask import session,jsonify 
from flask_jwt_extended import  get_jwt_identity,verify_jwt_in_request, get_jwt 
from models.user import User
def admin_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        try:
            verify_jwt_in_request()
            claims =get_jwt()
            if not claims.get('is_Admin'):
                return jsonify({'message':'Admin acccess required'}),403
            user_id = get_jwt_identity()
        except Exception as e:
            print (f"JWT verification failed: {e}")
            return jsonify({'message':'Admin access required'}),403
        
        return f(*args, **kwargs)
    return decorated_function


