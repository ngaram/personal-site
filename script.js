const themeBtn = document.getElementById("themeBtn");


// تغییر تم سایت
themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    themeBtn.textContent = isDark ? "☀" : "☾";

    localStorage.setItem(
        "portfolio-theme",
        isDark ? "dark" : "light"
    );

});


// ذخیره و بازیابی تم انتخاب‌شده
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark");

    themeBtn.textContent = "☀";

}