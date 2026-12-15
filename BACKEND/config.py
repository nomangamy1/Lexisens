import os 

def database_uri():
    uri = os.environ.get(
        'SQLALCHEMY_DATABASE_URI',
        os.environ.get('DATABASE_URL', 'sqlite:///lexisens.db')
    )
    if uri.startswith('postgres://'):
        uri = uri.replace('postgres://', 'postgresql://', 1)
    return uri

category = ["Machine Learning & AI", "Philosophy", "Leadership"]


class Config: 
    SECRET_KEY = os.environ.get('SECRET_KEY')
    SQLALCHEMY_DATABASE_URI = database_uri()
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SESSION_COOKIE_SECURE = True
    REMEMBER_COOKIE_SECURE = True
    SESSION_COOKIE_HTTPONLY = True
    REMEMBER_COOKIE_HTTPONLY = True
    SESSION_COOKIE_SAMESITE = 'Lax'
    CLOUD_NAME = os.environ.get('CLOUD_NAME')
    API_KEY = os.environ.get('API_KEY')
    API_SECRET = os.environ.get('API_SECRET')
    SECURE = True 
    
    
class Development(Config):
    DEBUG = True
    SQLALCHEMY_DATABASE_URI = database_uri()
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    JWT_SECRET_KEY = "JWT_SECRET"
class Production(Config):
    DEBUG = False
    SQLALCHEMY_DATABASE_URI = database_uri()
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SECRET_KEY = os.environ.get('SECRET_KEY')     
    JWT_SECRET_KEY = os.environ.get('JWT_SECRET_KEY')
class Testing(Config):
    TESTING = True
    SQLALCHEMY_DATABASE_URI = 'SQLALCHEMY_DATABASE_URI'
    WTF_CSRF_ENABLED = False
    SQLALCHEMY_TRACK_MODIFICATIONS = False  