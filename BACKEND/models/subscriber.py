from sqlite3 import Date
from xmlrpc.client import DateTime
from sqlalchemy import JSON
from extensions import db 
from datetime import datetime
class PushSubscription(db.Model):
    __tablename__ = 'subscribers'
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False)
    subscription_info = db.Column(JSON ,nullable=False)
    subscribed_at = db.Column(db.DateTime, default=db.func.current_timestamp())


    def to_dict(self):
        return {
            'id': self.id,
            'email': self.email,
            'subscription_info': self.subscription_info,
            'subscribed_at': self.subscribed_at.isoformat()
        }

    def __repr__(self):
        return f'<PushSubscription {self.email}>'