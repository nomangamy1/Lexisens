from extensions import db 

from datetime import datetime



class AboutContent(db.Model):
    id = db.Column(db.Integer,primary_key=True)
    title =db.Column(db.String(255),nullable=False,default='About us')
    our_story =db.Column(db.Text,nullable=False)
    what_we_do=db.Column(db.Text,nullable=False)
    founder_message =db.Column(db.Text,nullable=False)
    founder_name =db.Column(db.String(255),nullable=False,default='Ian k Chege')
    updated_at =db.Column(db.DateTime,default=datetime.utcnow,onupdate=datetime.utcnow)
    
    
    
    def to_dict(self):
        return{
            'id':self.id,
            'title':self.title,
            'our_story':self.our_story,
            'what_we_do':self.what_we_do,
            'founder_message':self.founder_message,
            'founder_name':self.founder_name,
            'updated_at': self.updated_at.isoformat()
        }
        
    def __repr__(self):
            return f"<AboutContent{self.title}>"