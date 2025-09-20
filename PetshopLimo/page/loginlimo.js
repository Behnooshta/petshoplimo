let isSignup = true;

function toggleForm() {
    isSignup = !isSignup;
    document.getElementById("form-title").textContent = isSignup
        ? "ثبت‌نام در پت شاپ لیمو "
        : "ورود به پت شاپ لیمو ";
    document.querySelector("button[type='submit']").textContent = isSignup
        ? "ثبت‌نام "
        : "ورود ";
    document.getElementById("name-field").style.display = isSignup ? "block" : "none";
    document.querySelector(".btn-link").textContent = isSignup
        ? "ورود به پت شاپ لیمو "
        : "ثبت نام در پت شاپ لیمو ";
    document.getElementById("message").textContent = "";
}

// ✅ وقتی فرم ارسال میشه
document.getElementById("user-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    // اعتبارسنجی رمز عبور
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
    if (!passwordRegex.test(password)) {
        message.textContent = "رمز عبور باید حداقل ۸ کاراکتر و شامل عدد و حرف باشد.";
        message.classList.replace("text-success", "text-danger");
        return;
    }

    if (isSignup) {
        // حالت ثبت‌نام
        if (localStorage.getItem(username)) {
            message.textContent = "این نام کاربری قبلاً ثبت شده است.";
            message.classList.replace("text-success", "text-danger");
            return;
        }

        const userData = { name, username, password };
        localStorage.setItem(username, JSON.stringify(userData));
        message.textContent = "ثبت‌نام با موفقیت انجام شد!";
        message.classList.replace("text-danger", "text-success");

        setTimeout(() => {
            window.location.href = "petshop.html";
        }, 1000);

    } else {
        // حالت ورود
        const storedUser = localStorage.getItem(username);

        if (!storedUser) {
            message.textContent = "نام کاربری یافت نشد.";
            message.classList.replace("text-success", "text-danger");
            return;
        }

        const user = JSON.parse(storedUser);

        if (user.password !== password) {
            message.textContent = "رمز عبور اشتباه است.";
            message.classList.replace("text-success", "text-danger");
            return;
        }

        message.textContent = " خوش آمدی ${user.name}! ورود موفقیت‌آمیز بود.";
        message.classList.replace("text-danger", "text-success");

        setTimeout(() => {
            window.location.href = "petshop.html";
        }, 1000);
    }
});

// ✅ نمایش/مخفی کردن رمز عبور
document.addEventListener("DOMContentLoaded", () => {
    const passwordInput = document.getElementById("password");
    const togglePassword = document.getElementById("togglePassword");
    const messageBox = document.getElementById("message");

    togglePassword.addEventListener("click", () => {
        const isHidden = passwordInput.type === "password";
        passwordInput.type = isHidden ? "text" : "password";
        togglePassword.textContent = isHidden ? "🙈" : "👁";
    });

    const urlParams = new URLSearchParams(window.location.search);
    const msg = urlParams.get("message");
    if (msg) {
        messageBox.textContent = decodeURIComponent(msg);
        messageBox.classList.add("text-danger");
    }
});