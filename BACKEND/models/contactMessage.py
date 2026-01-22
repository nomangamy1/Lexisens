from extensions import db 
class Contact(db.Model):
    __tablename__ ='ContactMessage'
    id = db.Column(db.Integer,nullable=False,primary_key=True)
    name =db.Column(db.String(30),nullable =False)
    email =db.Column(db.String(40),nullable =False)
    subject =db.Column(db.String(30),nullable=False)
    message_content =db.Column(db.String(1000),nullable=False)
    company =db.Column(db.String(40),nullable=True)
    phone = db.Column(db.String(14),nullable=True)
    
    def __repr__(self):
        return f"<contactMessage {self.name}>"
      
  