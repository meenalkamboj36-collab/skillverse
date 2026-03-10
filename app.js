const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const path = require("path");

const authRoutes = require("./routes/authRoutes");
const postRoutes = require("./routes/postRoutes");
const chatRoutes = require("./routes/chatRoutes"); // ✅ support/chat routes

const app = express();

/* =========================
   MIDDLEWARE
========================= */
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.use(
  session({
    secret: "skillverse_secret_key",
    resave: false,
    saveUninitialized: false
  })
);

/* ✅ Make session + flash message available in all EJS views */
app.use((req, res, next) => {
  res.locals.session = req.session;
  res.locals.successMessage = req.session.successMessage || null;
  // show once
  req.session.successMessage = null;
  next();
});

/* =========================
   VIEW ENGINE
========================= */
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

/* =========================
   LOGIN GUARD
========================= */
function requireLogin(req, res, next) {
  if (req.session && req.session.user) return next();
  return res.redirect("/login");
}

/* =========================
   HOME (LOGIN FIRST)
========================= */
app.get("/", (req, res) => {
  if (req.session && req.session.user) return res.redirect("/explore");
  return res.redirect("/login");
});

/* =========================
   ROUTES
========================= */
app.use(authRoutes);                 // login/register/logout are open
app.use(requireLogin, postRoutes);   // explore/create/mentors etc protected
app.use(requireLogin, chatRoutes);   // ✅ support protected

/* =========================
   404 (MUST BE LAST)
========================= */
app.use((req, res) => {
  res.status(404).send("Page Not Found");
});

/* =========================
   DB + SERVER
========================= */
mongoose
  .connect("mongodb://127.0.0.1:27017/skillverse")
  .then(() => {
    console.log("✅ MongoDB Connected");
    app.listen(3000, () =>
      console.log("✅ Server running at http://localhost:3000")
    );
  })
  .catch((err) => console.error("❌ MongoDB error:", err));