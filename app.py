from flask import Flask, jsonify, render_template, request, Response
import requests
import random

app = Flask(__name__)

anime_cache = {}

@app.route('/')
def home():
    return render_template("index.html")


# ====== GALLERY (only 4 categories) ======
@app.route('/api/anime')
def get_anime():
    category = request.args.get('type', 'waifu')

    waifu_map = {
        "cat": "neko",
        "flower": "waifu",
        "sweets": "waifu",
        "hearts": "waifu"
    }

    category_key = waifu_map.get(category, "waifu")
    api_url = f"https://api.waifu.pics/sfw/{category_key}"

    response = requests.get(api_url)
    data = response.json()

    return jsonify({"image": data["url"]})



if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
