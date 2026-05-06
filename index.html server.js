<!DOCTYPE html>
<html lang="pl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Logowanie / Login 2.0</title>

<style>
*{box-sizing:border-box}
body {
    margin: 0;
    font-family: Arial, sans-serif;
    background: radial-gradient(circle at 30% 20%, #1a1a1a, #000);
    overflow: hidden;
    color: white;
}

/* --- TŁO ANIMACJE --- */
.line {
    position: absolute;
    width: 2px;
    height: 200px;
    background: linear-gradient(to bottom, transparent, rgba(255,255,255,0.6), transparent);
    animation: moveLine 8s linear infinite;
}

@keyframes moveLine {
    0% { transform: translateY(100vh); opacity:0; }
    20% { opacity:1 }
    100% { transform: translateY(-200px); opacity:0 }
}

.particle {
    position: absolute;
    width: 3px;
    height: 3px;
    background: white;
    border-radius: 50%;
    animation: floatParticle 10s linear infinite;
}

@keyframes floatParticle {
    from { transform: translateY(100vh); opacity:0 }
    20% { opacity:1 }
    to { transform: translateY(-10vh); opacity:0 }
}

.glow {
    position: absolute;
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(255,255,255,0.08), transparent);
    animation: pulse 8s infinite alternate;
}

@keyframes pulse {
    from { transform: scale(1); opacity: 0.2; }
    to { transform: scale(1.7); opacity: 0.05; }
}

/* --- UI --- */
.container {
    position: relative;
    z-index: 2;
    width: 100%;
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
}

.login-box {
    background: rgba(0,0,0,0.6);
    backdrop-filter: blur(20px);
    padding: 45px;
    border-radius: 20px;
    box-shadow: 0 20px 60px rgba(0,0,0,0.8);
    width: 360px;
    text-align: center;
    border: 1px solid rgba(255,255,255,0.08);
    animation: fadeIn 1s ease;
}

@keyframes fadeIn {
    from { opacity:0; transform: translateY(30px);} 
    to { opacity:1; transform: translateY(0);} 
}

h2 { margin-bottom: 10px; letter-spacing:1px }

p {
    color: #aaa;
    font-size: 13px;
    margin-bottom: 20px;
}

.input-group {
    position: relative;
}

input {
    width: 100%;
    padding: 12px;
    margin: 12px 0;
    border-radius: 10px;
    border: 1px solid rgba(255,255,255,0.1);
    background: rgba(255,255,255,0.05);
    color: white;
    transition: 0.3s;
}

input:focus {
    border-color: white;
    box-shadow: 0 0 10px rgba(255,255,255,0.2);
    outline: none;
}

button {
    width: 100%;
    padding: 12px;
    border: none;
    border-radius: 10px;
    background: linear-gradient(135deg, #ffffff, #cccccc);
    color: black;
    cursor: pointer;
    transition: 0.3s;
    font-weight: bold;
}

button:hover { 
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(255,255,255,0.2);
}

.google-btn {
    margin-top: 12px;
    background: black;
    color: white;
    border: 1px solid rgba(255,255,255,0.2);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
}

.google-btn:hover {
    background: #111;
}

.toggle {
    margin-top: 15px;
    font-size: 12px;
    cursor: pointer;
    color: #888;
}

.toggle:hover { color:white }

footer {
    position: absolute;
    bottom: 10px;
    width: 100%;
    text-align: center;
    font-size: 11px;
    color: #666;
    z-index: 2;
}

.success { color: lightgreen; }
.error { color: red; }

</style>
</head>

<body>

<!-- Linie -->
<div class="line" style="left:10%; animation-delay:0s;"></div>
<div class="line" style="left:25%; animation-delay:2s;"></div>
<div class="line" style="left:40%; animation-delay:4s;"></div>
<div class="line" style="left:60%; animation-delay:1s;"></div>
<div class="line" style="left:80%; animation-delay:3s;"></div>

<!-- Particles -->
<div class="particle" style="left:15%; animation-delay:1s"></div>
<div class="particle" style="left:35%; animation-delay:3s"></div>
<div class="particle" style="left:55%; animation-delay:5s"></div>
<div class="particle" style="left:75%; animation-delay:2s"></div>
<div class="particle" style="left:90%; animation-delay:4s"></div>

<!-- Glow -->
<div class="glow" style="top:10%; left:10%;"></div>
<div class="glow" style="top:60%; left:70%;"></div>

<div class="container">
<div class="login-box">

<h2 id="title">Zaloguj się / Login</h2>
<p id="desc">Najpierw się zaloguj / Please log in first</p>

<input id="email" type="text" placeholder="E-mail / Email">
<input id="password" type="password" placeholder="Hasło / Password">

<button onclick="login()">Zaloguj / Login</button>

<button class="google-btn" onclick="googleLogin()">
<svg width="18" height="18" viewBox="0 0 48 48">
<path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.2 3.6l6.85-6.85C35.64 2.7 30.2 0 24 0 14.64 0 6.4 5.8 2.9 14.1l7.98 6.2C12.6 13.1 17.9 9.5 24 9.5z"/>
<path fill="#4285F4" d="M46.1 24.5c0-1.6-.14-3.13-.4-4.6H24v9h12.4c-.53 2.9-2.18 5.4-4.65 7.1l7.2 5.6c4.2-3.9 6.65-9.6 6.65-17.1z"/>
<path fill="#FBBC05" d="M10.88 28.3a14.5 14.5 0 010-8.6l-7.98-6.2A24 24 0 000 24c0 3.9.94 7.6 2.9 10.5l7.98-6.2z"/>
<path fill="#34A853" d="M24 48c6.2 0 11.4-2 15.2-5.5l-7.2-5.6c-2 1.4-4.6 2.2-8 2.2-6.1 0-11.3-3.6-13.1-8.8l-7.98 6.2C6.4 42.2 14.64 48 24 48z"/>
</svg>
Google Login
</button>

<div class="toggle" onclick="toggleMode()" id="toggleText">
Nie masz konta? Zarejestruj się / No account? Register
</div>

<div id="message"></div>

</div>
</div>

<footer>
Strona posiada zabezpieczenia przed włamaniami / This website is protected against unauthorized access
</footer>

<script>
let isLogin = true;

function toggleMode() {
    isLogin = !isLogin;

    document.getElementById("title").innerText = isLogin
        ? "Zaloguj się / Login"
        : "Rejestracja / Register";

    document.getElementById("desc").innerText = isLogin
        ? "Najpierw się zaloguj / Please log in first"
        : "Utwórz konto / Create account";

    document.getElementById("toggleText").innerText = isLogin
        ? "Nie masz konta? Zarejestruj się / No account? Register"
        : "Masz konto? Zaloguj się / Already have an account? Login";

    document.getElementById("message").innerHTML = "";
}

function login() {
    const email = document.getElementById("email").value;
    const pass = document.getElementById("password").value;
    const stored = JSON.parse(localStorage.getItem("user"));

    if (!isLogin) {
        localStorage.setItem("user", JSON.stringify({ email, pass }));
        showMessage("Konto utworzone! / Account created!", "success");
        return;
    }

    if (stored && stored.email === email && stored.pass === pass) {
        showMessage("Zalogowano! / Logged in!", "success");
    } else {
        showMessage("Błędne dane / Invalid credentials", "error");
    }
}

function googleLogin() {
    showMessage("Google login wymaga backendu (OAuth)", "error");
}

function showMessage(text, type) {
    document.getElementById("message").innerHTML = `<div class="${type}">${text}</div>`;
}
</script>

</body>
</html>

<!-- ================= BACKEND (Node.js + Google OAuth) =================
ZAPISZ JAKO: server.js

1. npm init -y
2. npm install express passport passport-google-oauth20 express-session

const express = require('express');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const session = require('express-session');

const app = express();

app.use(session({ secret: 'secret', resave: false, saveUninitialized: true }));
app.use(passport.initialize());
app.use(passport.session());

passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((obj, done) => done(null, obj));

passport.use(new GoogleStrategy({
    clientID: 'TWOJE_GOOGLE_CLIENT_ID',
    clientSecret: 'TWOJE_GOOGLE_CLIENT_SECRET',
    callbackURL: 'http://localhost:3000/auth/google/callback'
}, (accessToken, refreshToken, profile, done) => {
    return done(null, profile);
}));

app.get('/auth/google',
    passport.authenticate('google', { scope: ['profile', 'email'] })
);

app.get('/auth/google/callback',
    passport.authenticate('google', { failureRedirect: '/' }),
    (req, res) => {
        res.redirect('/success');
    }
);

app.get('/success', (req, res) => {
    res.send('Zalogowano przez Google!');
});

app.listen(3000, () => console.log('Server działa na http://localhost:3000'));

================= FRONTEND ZMIANA =================
Zamień funkcję googleLogin() na:

function googleLogin() {
    window.location.href = "http://localhost:3000/auth/google";
}

==================================================
-->
