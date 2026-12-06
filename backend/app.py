from flask import Flask, request, jsonify
from flask_cors import CORS
import requests
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app=app, header='Access-Control-Allow-Origin', origin=['http://127.0.0.1:5173/*', 'http://localhost:5137/*'])

url = 'https://www.googleapis.com/books/v1/volumes'

SUBJECTS = ['FICÇAO', 'FICCAO', 'ROMANCE', 'AÇÃO', 'MISTÉRIO', 'TERROR', 'SUSPENSE']

@app.route('/', methods=['GET', 'POST'])
def index():
  if request.method == 'POST':
    print(request.content_type)
    query = request.get_json()

    q = ''

    for word in query['query'].split():
      if word.upper() in SUBJECTS:
        q = f' subject:${word}'

    params = {
      'q': query['query'] + q,
      'printType': 'books',
      'orderBy': 'relevance',
      'maxResults': 40,
      'langRestrict': 'pt',
      'key': os.environ['GOOLE_API_KEY'],
      'fields': 'items(id,volumeInfo(title,authors,publishedDate,imageLinks/thumbnail))'
    }

    response = requests.get(url, params=params, timeout=5)
    response.raise_for_status()
    data = response.json().get('items', [])

    books = []
    for book in data:
      info = book.get('volumeInfo', {})
      img = info.get('imageLinks', {}).get('thumbnail', '')

      books.append({
        'id': book.get('id'),
        'title': info.get('title', ''),
        'publish': info.get('publishedDate', ''),
        'image': img,
        'authors': info.get('authors', []),
      })

    return books
  
  return 

if __name__ == '__main__':
  app.run(debug=True, port=5000)