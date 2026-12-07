# PageFind 📚

### Find your next read.

PageFind is a book discovery platform designed to help readers search and explore books through an intuitive web experience.

The application uses external APIs to retrieve book information, combining a React frontend with a Flask backend.

🇧🇷 O PageFind é uma plataforma de descoberta de livros que permite pesquisar e explorar livros por meio de uma interface web intuitiva.

---

## ✨ Features

- Search for books by title and keywords
- Retrieve book information through the Google Books API
- Display book search results
- React-based user interface

## 🛠️ Built With

**Frontend**
- React
- JavaScript
- Vite

**Backend**
- Python
- Flask

**External APIs**
- Google Books API

## 🚀 Getting Started

### Prerequisites

- Python 3.10 or later
- Node.js and npm

### Installation

Clone the repository:

```bash
git clone https://github.com/dvnascimento/pagefind.git
```

Navigate to the project directory:

```bash
cd pagefind
```

### Backend setup

```bash
cd backend
python -m venv .venv
```

Activate the virtual environment:

Windows:
```bash
.venv\Scripts\activate
```

Linux / macOS:
```bash
source .venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start Flask:

```bash
python app.py
```

### Frontend setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local address provided by Vite in your browser.

## 🗺️ Roadmap

- [x] Set up frontend and backend
- [x] Integrate Google Books API
- [x] Implement book search
- [ ] Create individual book detail pages
- [ ] Improve search relevance
- [ ] Explore AI-powered book recommendations

## 🎯 Purpose

PageFind is a personal project created to practice full-stack development, API integration, and building applications with Python and React.

It is also an opportunity to explore how artificial intelligence and machine learning can improve book discovery in the future.

---

<sub>Built with curiosity. ✦</sub>
