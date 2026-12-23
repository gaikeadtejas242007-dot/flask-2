from flask import Flask ,render_template,request

app=Flask(__name__)

@app.route("/")
def function ():
  return render_template("index.html")

@app.route("/products")
def products():
  return render_template("products.html")

@app.route("/about")
def about():
  return render_template("about.html")

@app.route("/cart")
def cart():
  return render_template("cart.html")

@app.route("/login")
def login():
  return render_template("login.html")

@app.route("/register")
def register():
  return render_template("register.html")



if __name__=="__main__":
  app.run(debug=True)