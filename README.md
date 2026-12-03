# Cardly — User Profile Card Generator

A polished, responsive profile card generator built with Python, Flask, HTML, CSS, and vanilla JavaScript. Enter a name and short bio, optionally add a photo URL, and preview your card without creating an account or storing data.

## Features

- Responsive layout with a modern gradient background and animated card preview.
- Flask `POST` endpoint with server-side validation and JSON responses.
- Accessible validation messages and a live bio character count.
- A built-in illustrated avatar appears when no photo is supplied or the image cannot load.
- Reset clears the form and returns the preview to its initial state.
- No database, account, or third-party image service is required.

## Requirements

- Python 3.9 or newer
- pip

## Run locally

Open PowerShell in the project directory and run:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
python app.py
```

If PowerShell prevents activation, allow it for the current terminal session and activate again:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\.venv\Scripts\Activate.ps1
```

Then open <http://127.0.0.1:5000>.

## Submit a profile

The page submits `fullName`, `bio`, and `imageUrl` to `POST /generate` using `multipart/form-data`. Successful requests return the validated profile as JSON. Invalid fields return a JSON `errors` object with an HTTP 400 status. The profile only exists in the current page; the application does not persist submissions.

## Project structure

```text
.
├── app.py
├── requirements.txt
├── README.md
├── static/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── script.js
└── templates/
    └── index.html
```

## Deployment note

`python app.py` is intended for local development. For a production deployment, use a production WSGI server and set `debug=False`.
