import urllib.request
import json

url = "http://127.0.0.1:5000/api/chat"
data = json.dumps({"message": "What model is used?"}).encode('utf-8')
req = urllib.request.Request(url, data=data, headers={'Content-Type': 'application/json'})

try:
    with urllib.request.urlopen(req) as response:
        print(response.read().decode('utf-8'))
except Exception as e:
    print(f"Error: {e}")
