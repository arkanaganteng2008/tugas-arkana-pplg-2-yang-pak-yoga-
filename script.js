function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "" || pass === "") {
        alert("username dan password harus diisi");
        return;
    }

    // login sederhana
    localStorage.setItem("login", "yes");
    window.location.href = "home.html";
}

function register() {
    let user = document.getElementById("regUser").value;
    let pass = document.getElementById("regPass").value;
    let pass2 = document.getElementById("regPass2").value;

    if (user === "" || pass === "" || pass2 === "") {
        alert("semua data harus diisi");
        return;
    }

    if (pass !== pass2) {
        alert("password tidak sama!");
        return;
    }

    // Simpan user ke localStorage (sistem sederhana)
    localStorage.setItem("username", user);
    localStorage.setItem("password", pass);

    alert("berhasil daftar!");
    window.location.href = "login.html";
}

function showPassword() {
    let pass = document.getElementById("password");
    pass.type = pass.type === "password" ? "text" : "password";
}

function showRegPass() {
    let pass = document.getElementById("regPass");
    pass.type = pass.type === "password" ? "text" : "password";
}

function showRegPass2() {
    let pass = document.getElementById("regPass2");
    pass.type = pass.type === "password" ? "text" : "password";
}