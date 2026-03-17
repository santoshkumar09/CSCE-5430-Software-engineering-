def get_token(client):
    client.post("/api/auth/register", json={"email": "u@u.com", "password": "Password1"})
    res = client.post("/api/auth/login", json={"email": "u@u.com", "password": "Password1"})
    return res.json()["access_token"]

def auth_headers(client):
    return {"Authorization": f"Bearer {get_token(client)}"}

def test_create_job(client):
    headers = auth_headers(client)
    res = client.post("/api/jobs/", json={"company_name": "Google", "job_title": "SWE"}, headers=headers)
    assert res.status_code == 201
    assert res.json()["company_name"] == "Google"

def test_list_jobs(client):
    headers = auth_headers(client)
    client.post("/api/jobs/", json={"company_name": "Meta", "job_title": "DS"}, headers=headers)
    res = client.get("/api/jobs/", headers=headers)
    assert res.status_code == 200
    assert len(res.json()) >= 1

def test_update_job_status(client):
    headers = auth_headers(client)
    job = client.post("/api/jobs/", json={"company_name": "Amazon", "job_title": "SDE"}, headers=headers).json()
    res = client.put(f"/api/jobs/{job['id']}", json={"status": "Applied"}, headers=headers)
    assert res.json()["status"] == "Applied"

def test_delete_job(client):
    headers = auth_headers(client)
    job = client.post("/api/jobs/", json={"company_name": "Netflix", "job_title": "Eng"}, headers=headers).json()
    res = client.delete(f"/api/jobs/{job['id']}", headers=headers)
    assert res.status_code == 204

def test_analytics(client):
    headers = auth_headers(client)
    client.post("/api/jobs/", json={"company_name": "Apple", "job_title": "Eng"}, headers=headers)
    res = client.get("/api/jobs/analytics", headers=headers)
    assert res.status_code == 200
    assert "total_jobs" in res.json()
