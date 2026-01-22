from flask import Blueprint,request,jsonify 
from extensions import db 
import re
import logging 
from models.subscriber import PushSubscription
from lexisens import limiter 

homepage_bp = Blueprint('homepage',__name__)
@limiter.limit("5/minute")
@homepage_bp.route('/',methods=['GET'])
def homepage():
    return jsonify({"message":"Karibu Lexisens"}),200


@homepage_bp.route('/subscribe',methods=['POST'])
def subscribe_email():
    subscription_info= request.get_json()
    email = subscription_info.get('email')
    if not email:
        return jsonify({"message": "Email is required"}), 400
    if not subscription_info or not subscription_info.get('endpoint'):
        return jsonify({"message":'Subscription information is required'}),400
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

@homepage_bp.route('/solutions', methods=['GET'])
def get_solutions():
    try:
        solutions = [
            {"id": 1, "name": "Point Of Sales Systems", "description": "This is a simple system for managing sales transactions."},
            {"id": 2, "name": "Web Development", "description": "from simple portifolio websites for individuals to complex e-commerce platforms for businesses."},
            {"id": 3, "name": "Software Development", "description": "we develop custom software solutions tailored to meet specific business needs, ensuring efficiency and scalability."},
            {"id": 4, "name": "Mobile App Development", "description": "we create user-friendly mobile applications for both Android and iOS platforms, enhancing user engagement and accessibility."},
            {"id": 5, "name": "E-commerce Solutions", "description": "we build robust e-commerce platforms that facilitate online sales, providing businesses with a comprehensive digital storefront."},
            ]
        return jsonify(solutions), 200
    except Exception as e:
        logging.error(f"Error fetching solutions: {e}")
        return jsonify({"message": "An error occurred while fetching solutions"}), 500
@homepage_bp.route('/services', methods=['GET'])
def get_services():
    try:
        services = [
            {"id": 1, "name": "Model Training", "description": "we provide comprehensive model training services to ensure optimal performance of AI systems."},
            {"id": 2, "name": "Data Annotation", "description": "we offer precise data annotation services to enhance the quality of training datasets."},
            {"id": 3, "name": "API Development", "description": "we specialize in developing robust APIs that facilitate seamless integration of AI models into applications."},
            {"id": 4, "name": "Artificial Intelligence Consultations", "description": "we offer foundation knowledge to students who want to join the field of Artificial intelligence and Machine learning."},
            {"id": 5, "name": "Natural Language Processing Consultations", "description": "we provide expert guidance on NLP techniques and applications."},
            {"id": 6, "name": "Machine Learning Consultations", "description": "we offer insights and strategies for implementing machine learning solutions effectively."}
        ]
        return jsonify(services), 200
    except Exception as e:
        logging.error(f"Error fetching services: {e}")
        return jsonify({"message": "An error occurred while fetching services"}), 500