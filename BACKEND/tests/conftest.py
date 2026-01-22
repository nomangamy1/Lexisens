import pytest 

from lexisens import lexisens as flask_app 

@pytest.fixture #fixture ensures that the app is created once per test session 

def lexisens():
    
    lexisens = flask_app()
    lexisens.config.update({
        "TESTING": True,
    })
    return lexisens




@pytest.fixture 
def client(lexisens):
    return lexisens.test_client()