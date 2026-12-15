from flask import Blueprint,request,jsonify 
from extensions import db 
import re
import logging 
from models.subscriber import PushSubscription
from lexisens import limiter 

homepage_bp = Blueprint('homepage',__name__)
@limiter.limit("5/minute")
@homepage_bp.route('/api/status',methods=['GET'])
def homepage():
    return jsonify({"message":"Karibu Lexisens"}),200


@homepage_bp.route('/api/subscribe',methods=['POST'])
def subscribe_email():
    subscription_info= request.get_json()
    email = subscription_info.get('email')
    if not email:
        return jsonify({"message": "Email is required"}), 400
    if not re.match(r"[^@]+@[^@]+\.[^@]+", email):
        return jsonify({"message": "Invalid email format"}), 400
    try:
        existing_subscriber = PushSubscription.query.filter_by(email=email).first()
        if existing_subscriber:
            return jsonify({"message": "Email is already subscribed"}), 400
        new_subscription = PushSubscription(email=email, subscription_info=subscription_info)
        db.session.add(new_subscription)
        db.session.commit()
        return jsonify({"message": "Subscription successful"}), 201
    except Exception as e:
        db.session.rollback()
        logging.error(f"Error subscribing email: {e}")
        return jsonify({"message":"An error occurred while subscribing"}),500

@homepage_bp.route('/api/solutions', methods=['GET'])
def get_solutions():
    try:
        solutions = [
            {"id": 1, "name": "Machine Learning & AI", "description": "Clear lessons on intelligent systems, practical machine learning, and responsible AI."},
            {"id": 2, "name": "Philosophy", "description": "Questions and reflections on ethics, meaning, technology, and human progress."},
            {"id": 3, "name": "Leadership", "description": "Thoughtful ideas for building trust, making decisions, and leading with purpose."},
            ]
        return jsonify(solutions), 200
    except Exception as e:
        logging.error(f"Error fetching solutions: {e}")
        return jsonify({"message": "An error occurred while fetching solutions"}), 500
@homepage_bp.route('/api/services', methods=['GET'])
def get_services():
    try:
        services = [
            {"id": 1, "name": "AI Education", "description": "Accessible explanations that turn complex AI concepts into useful understanding."},
            {"id": 2, "name": "Research Notes", "description": "Summaries and perspectives on emerging ideas in machine learning and technology."},
            {"id": 3, "name": "Leadership Essays", "description": "Practical lessons for personal growth, responsible action, and stronger communities."},
            {"id": 4, "name": "Philosophical Reflections", "description": "Long-form thinking on ethics, purpose, intelligence, and the human condition."},
        ]
        return jsonify(services), 200
    except Exception as e:
        logging.error(f"Error fetching services: {e}")
        return jsonify({"message": "An error occurred while fetching services"}), 500