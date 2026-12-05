from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app=app, header='Access-Control-Allow-Origin', origin='http://127.0.0.1:5173/')

@app.route('/', methods=['GET', 'POST'])
def index():
  if request.method == 'POST':
    print(request.content_type)
    query = request.get_json()
    
    return 'nice'
  return 'hi'

if __name__ == '__main__':
  app.run(debug=True, port=5000)