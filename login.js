
// Auto redirect if already logged in
if (localStorage.getItem("loggedInUser") && window.location.pathname.includes("login.html")) {
    window.location.href = "dashboard.html";
}

// ================= REGISTER =================
function register() {
    let username = document.getElementById("regUsername").value.trim();
    let password = document.getElementById("regPassword").value.trim();
    let message = document.getElementById("message");

    if (username === "" || password === "") {
        message.innerText = "All fields are required!";
        return;
    }

    if (password.length < 6) {
        message.innerText = "Password must be at least 6 characters!";
        return;
    }

    if (localStorage.getItem(username)) {
        message.innerText = "Username already exists!";
        return;
    }

    // Store user as object
    let user = {
        username: username,
        password: btoa(password) // simple encoding
    };

    localStorage.setItem(username, JSON.stringify(user));
    message.style.color = "green";
    message.innerText = "Registration successful!";
}

// ================= LOGIN =================
function login() {
    let username = document.getElementById("loginUsername").value.trim();
    let password = document.getElementById("loginPassword").value.trim();
    let message = document.getElementById("message");

    let storedUser = localStorage.getItem(username);

    if (!storedUser) {
        message.innerText = "User not found!";
        return;
    }

    let user = JSON.parse(storedUser);

    if (user.password === btoa(password)) {
        localStorage.setItem("loggedInUser", username);
        window.location.href = "dashboard.html";
    } else {
        message.innerText = "Incorrect password!";
    }
}

// ================= CHECK AUTH =================
function checkAuth() {
    let user = localStorage.getItem("loggedInUser");

    if (!user) {
        window.location.href = "login.html";
    } else {
        document.getElementById("welcomeUser").innerText =
            "Hello, " + user + " 👋";
    }
}

// ================= LOGOUT =================
function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
}
