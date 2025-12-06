from flask import Flask, render_template, request, redirect, session, url_for
from werkzeug.utils import secure_filename
import mysql.connector
import os

app = Flask(__name__)
app.secret_key = "supersecretkey123"

app.config['UPLOAD_FOLDER'] = "static/uploads"
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)


# ============================================
#  KONEKSI DATABASE
# ============================================
def get_db():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="",
        database="jurnalistik",
        port=3306
    )


# ==========================
# SEARCH ROUTE
# ==========================
@app.route("/search")
def search():
    query = request.args.get("q")

    if not query:
        return render_template("search_result.html", artikel_list=[], query="")

    conn = get_db()
    cursor = conn.cursor(dictionary=True)

    sql = """
        SELECT * FROM artikel 
        WHERE judul LIKE %s OR kategori LIKE %s OR isi LIKE %s
        ORDER BY tanggal DESC
    """
    params = (f"%{query}%", f"%{query}%", f"%{query}%")

    cursor.execute(sql, params)
    artikel_list = cursor.fetchall()

    cursor.close()
    conn.close()

    return render_template("search_result.html", artikel_list=artikel_list, query=query)



# ============================================
#  HALAMAN PUBLIK
# ============================================
@app.route("/")
def index():
    db = get_db()
    cursor = db.cursor(dictionary=True)

    cursor.execute("""
        SELECT * FROM artikel
        WHERE status='published'
        ORDER BY id DESC
        LIMIT 10
    """)
    artikel_list = cursor.fetchall()

    cursor.close()
    db.close()

    return render_template("index.html", artikel_list=artikel_list)



@app.route("/artikel/<int:id>")
def artikel_detail(id):
    db = get_db()
    cursor = db.cursor(dictionary=True)

    cursor.execute("SELECT * FROM artikel WHERE id = %s", (id,))
    artikel = cursor.fetchone()

    cursor.close()
    db.close()

    if not artikel:
        return "Artikel tidak ditemukan", 404

    print("ISI ARTIKEL:", artikel["isi"])  # <-- DEBUG

    return render_template("artikel_detail.html", artikel=artikel)





# ============================================
#  LOGIN ADMIN (TERSEMBUNYI)
# ============================================
@app.route("/admin-login-8347", methods=["GET", "POST"])
def admin_login():
    # Jika sudah login → langsung masuk dashboard
    if "admin" in session:
        return redirect(url_for("admin_dashboard"))

    if request.method == "POST":
        username = request.form["username"]
        password = request.form["password"]

        # sistem login sederhana
        if username == "admin" and password == "123":
            session["admin"] = username
            return redirect(url_for("admin_dashboard"))
        else:
            return render_template("admin_login.html", error="Username atau password salah!")

    return render_template("admin_login.html")


# ============================================
#  MIDDLEWARE ANTIBYPASS UNTUK ADMIN
# ============================================
def admin_only():
    if "admin" not in session:
        return False
    return True


# ============================================
#  DASHBOARD ADMIN
# ============================================
@app.route("/admin/dashboard")
def admin_dashboard():
    if not admin_only():
        return redirect(url_for("admin_login"))

    db = get_db()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM artikel ORDER BY id DESC")
    data = cursor.fetchall()
    cursor.close()
    db.close()

    return render_template("admin_dashboard.html", artikel=data)


# ============================================
#  TAMBAH ARTIKEL
# ============================================
@app.route("/admin/artikel/tambah", methods=["GET", "POST"])
def tambah_artikel():
    if not admin_only():
        return redirect(url_for("admin_login"))

    db = get_db()
    cursor = db.cursor(dictionary=True)

    if request.method == "POST":
        judul = request.form["judul"]
        kategori = request.form["kategori"]
        isi = request.form["isi"]
        penulis = request.form.get("penulis", "Admin")
        status = request.form.get("status", "draft")
        tags = request.form.get("tags", "")

        # Upload file gambar
        file = request.files.get("gambar")
        filename = None

        if file and file.filename != "":
            filename = secure_filename(file.filename)

            upload_path = os.path.join(app.config["UPLOAD_FOLDER"], filename)

            # pastikan folder ada
            if not os.path.exists(app.config["UPLOAD_FOLDER"]):
                os.makedirs(app.config["UPLOAD_FOLDER"])

            file.save(upload_path)

        # INSERT database
        cursor.execute("""
            INSERT INTO artikel (judul, kategori, isi, gambar, penulis, status, tags, created_at)
            VALUES (%s, %s, %s, %s, %s, %s, %s, NOW())
        """, (judul, kategori, isi, filename, penulis, status, tags))

        db.commit()
        cursor.close()
        db.close()

        return redirect(url_for("admin_dashboard"))

    return render_template("tambah_artikel.html")



# ============================================
#  EDIT ARTIKEL
# ============================================
@app.route("/admin/artikel/edit/<int:id>", methods=["GET", "POST"])
def edit_artikel(id):
    if not admin_only():
        return redirect(url_for("admin_login"))

    db = get_db()
    cursor = db.cursor(dictionary=True)

    # Ambil data lama untuk ditampilkan
    cursor.execute("SELECT * FROM artikel WHERE id=%s", (id,))
    artikel = cursor.fetchone()

    if request.method == "POST":
        judul = request.form["judul"]
        kategori = request.form["kategori"]
        isi = request.form["isi"]

        # --- PROSES FILE GAMBAR ---
        gambar_file = request.files.get("gambar")

        if gambar_file and gambar_file.filename != "":
            filename = secure_filename(gambar_file.filename)
            file_path = os.path.join(app.config["UPLOAD_FOLDER"], filename)
            gambar_file.save(file_path)

            gambar_baru = filename
        else:
            # Jika tidak mengupload baru → gunakan gambar lama
            gambar_baru = artikel["gambar"]

        # UPDATE DATABASE
        cursor.execute("""
            UPDATE artikel
            SET judul=%s, kategori=%s, isi=%s, gambar=%s
            WHERE id=%s
        """, (judul, kategori, isi, gambar_baru, id))

        db.commit()
        cursor.close()
        db.close()

        return redirect(url_for("admin_dashboard"))

    # Render form edit
    cursor.close()
    db.close()
    return render_template("edit_artikel.html", artikel=artikel)


    # AMBIL DATA UNTUK FORM EDIT
    cursor.execute("SELECT * FROM artikel WHERE id=%s", (id,))
    data = cursor.fetchone()
    cursor.close()
    db.close()

    return render_template("edit_artikel.html", artikel=data)


# ============================================
#  HAPUS ARTIKEL
# ============================================
@app.route("/admin/artikel/hapus/<int:id>", methods=["GET", "POST"])
def hapus_artikel(id):
    if not admin_only():
        return redirect(url_for("admin_login"))

    db = get_db()
    cursor = db.cursor()
    cursor.execute("DELETE FROM artikel WHERE id=%s", (id,))
    db.commit()
    cursor.close()
    db.close()

    return redirect(url_for("admin_dashboard"))


# ============================================
#  LOGOUT ADMIN
# ============================================
@app.route("/admin/logout")
def admin_logout():
    session.pop("admin", None)
    return redirect(url_for("admin_login"))


# ============================================
#  HALAMAN PUBLIK TAMBAHAN
# ============================================
@app.route("/tafsir")
def tafsir():
    db = get_db()
    cursor = db.cursor(dictionary=True)

    cursor.execute("""
        SELECT * FROM artikel 
        WHERE kategori LIKE '%Tafsir%' AND status='published'
        ORDER BY id DESC
    """)
    artikel_list = cursor.fetchall()

    cursor.close()
    db.close()

    return render_template("tafsir.html", artikel_list=artikel_list)


@app.route("/khazanah")
def khazanah():
    db = get_db()
    cursor = db.cursor(dictionary=True)
    # ambil semua artikel kategori Khazanah yang published
    cursor.execute("""
        SELECT * FROM artikel
        WHERE kategori = %s AND status = 'published'
        ORDER BY id DESC
    """, ("Khazanah",))
    artikel_list = cursor.fetchall()
    cursor.close()
    db.close()
    return render_template("khazanah.html", artikel_list=artikel_list)



@app.route("/kirim_tulisan")
def kirim_tulisan():
    return render_template("kirim_tulisan.html")

@app.route("/profile")
def profile():
    return render_template("profile.html")

@app.route("/contact")
def contact():
    return render_template("contact.html")

@app.route('/visi')
def visi():
    return render_template('visi.html')

@app.route('/sejarah')
def sejarah():
    return render_template('sejarah.html')

@app.route('/kritik')
def kritik():
    return render_template('kritik.html')


# ============================================
#  RUN SERVER
# ============================================
if __name__ == "__main__":
    app.run(debug=True)
