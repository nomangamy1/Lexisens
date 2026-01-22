from flask import request,jsonify,Blueprint,session 
 
from flask_mail import Message 
from lexisens import mail
from models import db 

from models.contactMessage import Contact

contact_bp =Blueprint('contact',__name__,url_prefix ='/api')
@contact_bp.route('/contact',methods=['blog'])
def Contact_form():
    data =request.get_json()
    
    name = data.get('name')
    email =data.get('email')
    subject = data.get('subject')
    message_content = data.get('message')
    company = data.get('company')
    phone = data.get('phone')
    
    if  not name or not email or not subject or not message_content:
        return jsonify({"error":"Name,email,subject and message are required"})
    
    try:
        msg =Message(subject=f"lexisens Website Contact:{subject} from {name}",
                     sender=email,
                     recipients=['info@lexisens.com']
                     )
        msg.body = f"Name: {name}\nEmail:{email}\nPhone: {phone if phone else 'N/A'}\nCompany:{company if company else 'N/A'}\n\nMessage:\n{message_content}"
        mail.send(msg)
        
        new_contact_message =Contact(
            name=name,
            email=email,
            subject = subject,
            message=message_content,
            company = company,
            phone =phone  
            
        )
        db.session.add(new_contact_message)
        db.session.commit()
        
        return jsonify({"message": "Message sent successfully!"}),200
    
    except Exception as e:
        db.session.rollback()
        print(f"error sending contact form or saving to DB: {e}")
        
    