from extensions import db

class Project(db.Model):
    __tablename__ = 'projects'
    
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    description = db.Column(db.Text, nullable=False)
    technology =db.Column(db.String(255),nullable=True)
    developer = db.Column(db.String(100),nullable =False)
    image = db.Column(db.String(200), nullable=True)
    link = db.Column(db.String(200), nullable=True)
    
    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'technology':self.technology,
            'developer':self.developer,
            'description': self.description,
            'image': self.image,
            'link': self.link
        }

    def __repr__(self):
        return f'<Project {self.name}>'