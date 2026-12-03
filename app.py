import re
from urllib.parse import urlparse

from flask import Flask, jsonify, render_template, request

app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = 16 * 1024

MAX_NAME_LENGTH = 80
MAX_BIO_LENGTH = 240
MAX_IMAGE_URL_LENGTH = 2048


def valid_image_url(value):
    if not value:
        return True

    if len(value) > MAX_IMAGE_URL_LENGTH:
        return False

    parsed = urlparse(value)
    return (
        parsed.scheme in {"http", "https"}
        and bool(parsed.netloc)
        and bool(re.fullmatch(r"[A-Za-z0-9.-]+(?::\d{1,5})?", parsed.netloc))
    )


@app.get("/")
def index():
    return render_template("index.html")


@app.post("/generate")
def generate_profile():
    full_name = request.form.get("fullName", "").strip()
    bio = request.form.get("bio", "").strip()
    image_url = request.form.get("imageUrl", "").strip()

    errors = {}
    if not full_name:
        errors["fullName"] = "Please enter your full name."
    elif len(full_name) > MAX_NAME_LENGTH:
        errors["fullName"] = f"Your name must be {MAX_NAME_LENGTH} characters or fewer."

    if not bio:
        errors["bio"] = "Please add a short bio."
    elif len(bio) > MAX_BIO_LENGTH:
        errors["bio"] = f"Your bio must be {MAX_BIO_LENGTH} characters or fewer."

    if not valid_image_url(image_url):
        errors["imageUrl"] = "Enter a valid image URL beginning with http:// or https://."

    if errors:
        return jsonify({"errors": errors}), 400

    return jsonify(
        {
            "profile": {
                "fullName": full_name,
                "bio": bio,
                "imageUrl": image_url,
            }
        }
    )


@app.errorhandler(413)
def request_too_large(_error):
    return jsonify({"message": "The submitted form is too large."}), 413


if __name__ == "__main__":
    app.run(debug=True)
