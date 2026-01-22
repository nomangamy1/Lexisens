from extensions import db 

from datetime import datetime

class Blog(db.Model):
    __tablename__ = 'Blog'
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(255), nullable=False)
    content = db.Column(db.Text, nullable=False)
    author = db.Column(db.String(100), nullable=False)
    category = db.Column(db.String(255),nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    
    def __repr__(self):
       return f'<blog {self.title}>' 
   
    def to_dict(self):
        return{
            'id':self.id,
            'title':self.title,
            'content':self.content,
            'author':self.author,
            'createdAt':self.created_at.isoformat(),
            'updatedAt':self.updated_at.isoformat()
        }