from flask import Flask, render_template, send_from_directory, abort

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

SERVICE_PAGES = {"fahrzeugpflege", "innenreinigung", "autopolitur", "komplettaufbereitung", "gewerbekunden", "leasingrueckgabe"}

@app.route("/<slug>/")
def service_page(slug):
    if slug not in SERVICE_PAGES:
        abort(404)
    return render_template(f"{slug}.html")

@app.route('/robots.txt')
def robots():
    return send_from_directory('.', 'robots.txt')

@app.route('/sitemap.xml')
def sitemap():
    return send_from_directory('.', 'sitemap.xml')

if __name__ == "__main__":
    app.run(debug=True)
