from flask import Flask, render_template, request, jsonify
from urllib.parse import urlparse

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/profile", methods=["POST"])
def create_profile():

    data = request.get_json()

    if not data:
        return jsonify({"error": "Invalid request data"}), 400

    name = data.get("name", "").strip()
    bio = data.get("bio", "").strip()
    image_url = data.get("image_url", "").strip()

    # Validate required fields
    if not name or not bio or not image_url:
        return jsonify({
            "error": "All fields are required."
        }), 400

    # Validate bio length
    if len(bio) > 200:
        return jsonify({
            "error": "Bio must not exceed 200 characters."
        }), 400

    # Validate HTTPS image URL
    parsed_url = urlparse(image_url)

    if (
        parsed_url.scheme != "https"
        or not parsed_url.netloc
        or not parsed_url.hostname
    ):
        return jsonify({
            "error": "Image URL must start with https://"
        }), 400

    # Return profile information
    profile = {
        "name": name,
        "bio": bio,
        "image_url": image_url
    }

    return jsonify({
        "message": "Profile created successfully!",
        "profile": profile
    }), 200


if __name__ == "__main__":
    app.run(debug=True)
