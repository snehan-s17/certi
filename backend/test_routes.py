import urllib.request, json, time

BASE = "http://127.0.0.1:5000"

def post(url, body, token=None):
    data = json.dumps(body).encode()
    headers = {"Content-Type": "application/json"}
    if token:
        headers["Authorization"] = "Bearer " + token
    req = urllib.request.Request(url, data=data, headers=headers, method="POST")
    try:
        r = urllib.request.urlopen(req)
        return json.loads(r.read()), r.getcode()
    except urllib.error.HTTPError as e:
        return json.loads(e.read()), e.code

def get(url, token=None):
    headers = {}
    if token:
        headers["Authorization"] = "Bearer " + token
    req = urllib.request.Request(url, headers=headers)
    try:
        r = urllib.request.urlopen(req)
        return json.loads(r.read()), r.getcode()
    except urllib.error.HTTPError as e:
        return json.loads(e.read()), e.code

# Health check
resp, code = get(BASE + "/")
print("[ ] Health check GET /  ->  " + str(code) + ("  OK" if code == 200 else "  FAIL"))

# Register unique user
ts = str(int(time.time()))
email = "autotest" + ts + "@certiguard.com"
uname = "autotest" + ts

resp, code = post(BASE + "/api/auth/register", {
    "full_name": "Auto Test",
    "username": uname,
    "email": email,
    "password": "SecurePass1!"
})
has_token = "access_token" in resp
has_user  = "user" in resp
print("[ ] POST /api/auth/register  ->  " + str(code) + ("  OK" if code == 201 else "  FAIL"))
print("    access_token present: " + str(has_token))
print("    user present:         " + str(has_user))

token = resp.get("access_token", "")

# Login
resp2, code2 = post(BASE + "/api/auth/login", {"email": email, "password": "SecurePass1!"})
token = resp2.get("access_token", token)
print("[ ] POST /api/auth/login     ->  " + str(code2) + ("  OK" if code2 == 200 else "  FAIL"))
print("    access_token present: " + str("access_token" in resp2))

# Protected routes
routes = [
    ("GET",  "/api/user/profile"),
    ("GET",  "/api/certificates"),
    ("GET",  "/api/history"),
    ("GET",  "/api/history/stats"),
]

for method, path in routes:
    r, c = get(BASE + path, token)
    status = "OK" if c < 400 else "FAIL"
    print("[ ] " + method + " " + path + "  ->  " + str(c) + "  " + status)

print("\nAll route checks complete.")
