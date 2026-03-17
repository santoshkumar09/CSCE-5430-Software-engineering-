def test_register_and_login(client):
    res = client.post("/api/auth/register", json={"email": "test@example.com", "password": "Password1"})
    assert res.status_code == 201
    assert res.json()["email"] == "test@example.com"

    res = client.post("/api/auth/login", json={"email": "test@example.com", "password": "Password1"})
    assert res.status_code == 200
    assert "access_token" in res.json()

def test_register_duplicate(client):
    client.post("/api/auth/register", json={"email": "a@b.com", "password": "Password1"})
    res = client.post("/api/auth/register", json={"email": "a@b.com", "password": "Password1"})
    assert res.status_code == 400

def test_weak_password(client):
    res = client.post("/api/auth/register", json={"email": "x@x.com", "password": "weak"})
    assert res.status_code == 400

def test_invalid_login(client):
    res = client.post("/api/auth/login", json={"email": "no@no.com", "password": "Password1"})
    assert res.status_code == 401
