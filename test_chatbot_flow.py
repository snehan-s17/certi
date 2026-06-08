import urllib.request
import json

url = "http://127.0.0.1:5000/api/chat"

def query_chat(message):
    data = json.dumps({"message": message}).encode('utf-8')
    req = urllib.request.Request(url, data=data, headers={'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(req) as response:
            res_data = json.loads(response.read().decode('utf-8'))
            print(f"Query: {message}")
            print(f"Response: {json.dumps(res_data, indent=2)}")
            print("-" * 50)
    except Exception as e:
        print(f"Query: {message} -> Error: {e}")
        print("-" * 50)

print("Testing chatbot queries...")
query_chat("What model is used?")
query_chat("What libraries are used?")
