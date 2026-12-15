def test_homepage(client):
    response = client.get('/')

    assert response.status_code == 200
    assert b'<div id="root"></div>' in response.data


def test_status(client):
    response = client.get('/api/status')

    assert response.status_code == 200
    assert response.get_json() == {"message": "Karibu Lexisens"}
