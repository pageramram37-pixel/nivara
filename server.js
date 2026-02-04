const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const path = require("path");

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

/* =====================
   DATABASE (MEMORY)
===================== */

let users = [
  { username: "admin", password: "admin123", role: "admin" },
  { username: "Kaushal", password: "Kaushal123", role: "user" }
];

let courses = [
  { id: 1, title: "SEE Mathematics", desc: "Chapter-wise SEE math" }
];

/* =====================
   HOME
===================== */

app.get("/", (req, res) => {
   res.sendFile(path.join(__dirname, "public", "index.html"));
});

/* =====================
   REGISTER USER (B)
===================== */

app.get("/register", (req, res) => {
   res.sendFile(path.join(__dirname, "public", "register.html"));
});

app.post("/register", (req, res) => {
const { username, password } = req.body;

if (users.find(u => u.username === username)) {
  return res.send("❌ User already exists <br><a href='/'>Back</a>");
}

users.push({ username, password, role: "user" });
res.send("✅ User Registered <br><a href='/'>Login</a>");
});

/* =====================
   LOGIN
===================== */

app.post("/login", (req, res) => {
const { username, password } = req.body;

const user = users.find(
   u => u.username === username && u.password === password
);

if (!user) {
   return res.send("❌ Invalid login <br><a href='/'>Back</a>");
}

if (user.role === "admin")
   res.sendFile(__dirname + "/admin-dashboard.html");
else
   res.sendFile(__dirname + "/user-dashboard.html");
});

/* =====================
   USER DASHBOARD
===================== */

app.get("/dashboard", (req, res) => {
   res.sendFile(path.join(__dirname, "public", "dashboard.html"));
});

/* =====================
   ADMIN PANEL (C)
===================== */

app.get("/admin", (req, res) => {
   res.sendFile(path.join(__dirname, "public", "admin.html"));
});

/* =====================
   ADD COURSE
===================== */

app.post("/add-course", (req, res) => {
courses.push({
  id: Date.now(),
  title: req.body.title,
  desc: req.body.desc
});
res.redirect("/admin");
});

/* =====================
   DELETE COURSE
===================== */

app.post("/delete-course", (req, res) => {
courses = courses.filter(c => c.id != req.body.id);
res.redirect("/admin");
});

/* =====================
   SUBSCRIBE
===================== */

app.post("/subscribe", (req, res) => {
  // After payment success
  const user = users.find(u => u.username === req.body.username);
  if (user) {
    user.isPremium = true;
    res.send("Premium Activated");
  } else {
    res.send("User not found");
  }
});

/* =====================
   SERVER
===================== */

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
   console.log("NIVARA running on port", PORT);
});
