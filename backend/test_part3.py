import urllib.request, json, time, os

BASE = 'http://127.0.0.1:5000'

def post_json(url, payload, token=None):
    data = json.dumps(payload).encode()
    headers = {'Content-Type': 'application/json'}
    if token:
        headers['Authorization'] = f'Bearer {token}'
    req = urllib.request.Request(BASE+url, data=data, headers=headers, method='POST')
    try:
        r = urllib.request.urlopen(req)
        return json.loads(r.read()), r.status
    except urllib.error.HTTPError as e:
        return json.loads(e.read()), e.code

def get_json(url, token=None, qs=''):
    headers = {}
    if token:
        headers['Authorization'] = f'Bearer {token}'
    req = urllib.request.Request(BASE+url+qs, headers=headers, method='GET')
    try:
        r = urllib.request.urlopen(req)
        return json.loads(r.read()), r.status
    except urllib.error.HTTPError as e:
        return json.loads(e.read()), e.code

# ── 1. Login ───────────────────────────────────────────────────────────────────
resp, code = post_json('/api/auth/login', {'email': 'test@certiguard.com', 'password': 'SecurePass1'})
assert code == 200, f'Login failed: {resp}'
token = resp['token']
print(f'[1]  LOGIN                -> {code} OK')

# ── 2. Upload and Verify (multipart) ──────────────────────────────────────────
boundary = 'CertiPart3Boundary'
CRLF = b'\r\n'

def field(name, value):
    return (
        b'--' + boundary.encode() + CRLF
        + b'Content-Disposition: form-data; name="' + name.encode() + b'"' + CRLF
        + CRLF
        + value.encode() + CRLF
    )

def file_field(name, fname, ctype, data):
    return (
        b'--' + boundary.encode() + CRLF
        + b'Content-Disposition: form-data; name="' + name.encode()
        + b'"; filename="' + fname.encode() + b'"' + CRLF
        + b'Content-Type: ' + ctype.encode() + CRLF
        + CRLF
        + data + CRLF
    )

# Let's use a dummy image but it will fail OCR likely and be marked suspicious, which is fine to test the pipeline.
body_bytes = (
    field('certificate_name', 'Tech Diploma 2026')
    + file_field('file', 'cert3.png', 'image/png', b'\x89PNG\r\n\x1a\n' + b'X' * 5000)
    + b'--' + boundary.encode() + b'--' + CRLF
)

req = urllib.request.Request(
    BASE + '/api/verify',
    data=body_bytes,
    headers={
        'Authorization': f'Bearer {token}',
        'Content-Type': f'multipart/form-data; boundary={boundary}',
    },
    method='POST'
)
try:
    r = urllib.request.urlopen(req)
    upload_resp = json.loads(r.read())
    status_code = r.status
except urllib.error.HTTPError as e:
    upload_resp = json.loads(e.read())
    status_code = e.code

vstatus = upload_resp.get('result')
conf = upload_resp.get('confidence')
report = upload_resp.get('report_url')
print(f'[2]  UPLOAD & VERIFY      -> {status_code} | status={vstatus} confidence={conf} report={report}')

print()
if status_code in [200, 201]:
    print('Part 3 Verify endpoint SUCCESS.')
else:
    print('Part 3 Verify endpoint FAILED:', upload_resp)
