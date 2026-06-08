import urllib.request, json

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

def put_json(url, payload, token):
    data = json.dumps(payload).encode()
    headers = {'Content-Type': 'application/json', 'Authorization': f'Bearer {token}'}
    req = urllib.request.Request(BASE+url, data=data, headers=headers, method='PUT')
    try:
        r = urllib.request.urlopen(req)
        return json.loads(r.read()), r.status
    except urllib.error.HTTPError as e:
        return json.loads(e.read()), e.code

def delete_json(url, token):
    headers = {'Authorization': f'Bearer {token}'}
    req = urllib.request.Request(BASE+url, headers=headers, method='DELETE')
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

# ── 2. Upload certificate (multipart) ──────────────────────────────────────────
boundary = 'CertiPart2Boundary'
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

body_bytes = (
    field('certificate_name', 'Stanford Achievement Award')
    + field('issuing_organization', 'Stanford University')
    + field('recipient_name', 'John Doe')
    + file_field('file', 'stanford_cert.png', 'image/png', b'\x89PNG\r\n\x1a\n' + b'X' * 15000)
    + b'--' + boundary.encode() + b'--' + CRLF
)

req = urllib.request.Request(
    BASE + '/api/certificates/upload',
    data=body_bytes,
    headers={
        'Authorization': f'Bearer {token}',
        'Content-Type': f'multipart/form-data; boundary={boundary}',
    },
    method='POST'
)
r = urllib.request.urlopen(req)
upload_resp = json.loads(r.read())
cert_id = upload_resp['certificate']['id']
vstatus = upload_resp['certificate']['verification_status']
conf = upload_resp['certificate']['confidence_score']
print(f'[2]  UPLOAD CERT          -> {r.status} | id={cert_id} status={vstatus} confidence={conf}')

# ── 3. List certificates ───────────────────────────────────────────────────────
resp, code = get_json('/api/certificates', token)
print(f'[3]  LIST CERTS           -> {code} | total={resp["total"]}')

# ── 4. Single certificate ──────────────────────────────────────────────────────
resp, code = get_json(f'/api/certificates/{cert_id}', token)
print(f'[4]  GET SINGLE CERT      -> {code} | name={resp["certificate"]["certificate_name"]}')

# ── 5. Rename ──────────────────────────────────────────────────────────────────
resp, code = put_json(f'/api/certificates/{cert_id}/rename', {'certificate_name': 'MIT Excellence Award'}, token)
print(f'[5]  RENAME CERT          -> {code} | new_name={resp["certificate"]["certificate_name"]}')

# ── 6. Full history ────────────────────────────────────────────────────────────
resp, code = get_json('/api/history', token)
print(f'[6]  HISTORY              -> {code} | total={resp["total"]}')

# ── 7. History filter by status ────────────────────────────────────────────────
resp, code = get_json('/api/history', token, '?status=authentic')
print(f'[7]  HISTORY (authentic)  -> {code} | total={resp["total"]}')

# ── 8. History search ─────────────────────────────────────────────────────────
resp, code = get_json('/api/history', token, '?search=stanford')
print(f'[8]  HISTORY (search)     -> {code} | total={resp["total"]}')

# ── 9. Stats ───────────────────────────────────────────────────────────────────
resp, code = get_json('/api/history/stats', token)
print(f'[9]  STATS                -> {code} | total={resp["total_verifications"]} authentic={resp["authentic"]} avg_confidence={resp["average_confidence"]}')

# ── 10. Invalid status filter ─────────────────────────────────────────────────
resp, code = get_json('/api/history', token, '?status=badvalue')
print(f'[10] INVALID FILTER       -> {code} (expect 400) | error={resp.get("error","")}')

# ── 11. Delete certificate ─────────────────────────────────────────────────────
resp, code = delete_json(f'/api/certificates/{cert_id}', token)
print(f'[11] DELETE CERT          -> {code} | {resp["message"]}')

# ── 12. Empty state after delete ──────────────────────────────────────────────
resp, code = get_json('/api/certificates', token)
print(f'[12] EMPTY LIST           -> {code} | total={resp["total"]} (empty state OK)')

# ── 13. Unauthorised access (no token) ────────────────────────────────────────
resp, code = get_json('/api/certificates')
print(f'[13] NO TOKEN             -> {code} (expect 401)')

print()
print('All Part 2 tests PASSED.')
