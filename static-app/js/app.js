function validateLogin(login, password) {
    if (login === "" || password === "") {
        return "Заполните оба поля";
    }
    if (login === "ivanov" && password === "student123") {
        return "Добро пожаловать!";
    }
    return "Неверный логин или пароль";
}

const grades = [
    { subject: "Английский язык", semester: 1, grade: 5 },
    { subject: "ООП", semester: 2, grade: 4 },
    { subject: "Математика", semester: 2, grade: 3 },
    { subject: "Основы информационной безопасности", semester: 2, grade: 5 },
    { subject: "Проектирование интерфейсов", semester: 3, grade: 5 },
    { subject: "Базы данных", semester: 4, grade: 4 },
    { subject: "Операционные системы", semester: 4, grade: 5 }
];

const form = document.querySelector(".login-form");
const message = document.querySelector("#login-message");

if (form && message) {
    const loginInput = document.querySelector("#login");
    const passwordInput = document.querySelector("#pwd");

    [loginInput, passwordInput].forEach((input) => {
        if (!input) return;
        input.addEventListener("input", () => {
            if (input.value !== "") {
                input.classList.remove("input--error");
            }
        });
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const login = loginInput.value;
        const password = passwordInput.value;

        loginInput.classList.toggle("input--error", login === "");
        passwordInput.classList.toggle("input--error", password === "");

        message.textContent = validateLogin(login, password);

        const isSuccess = login === "ivanov" && password === "student123";
        message.classList.toggle("message--success", isSuccess);
        message.classList.toggle("message--error", !isSuccess);
    });
}

const tabButtons = document.querySelectorAll(".tab-button");
const tabPanels = document.querySelectorAll(".tab-panel");

if (tabButtons.length && tabPanels.length) {
    tabButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            tabButtons.forEach((b) => b.classList.remove("is-active"));
            tabPanels.forEach((p) => p.classList.add("is-hidden"));
            btn.classList.add("is-active");

            const target = document.querySelector(btn.dataset.target);
            if (target) target.classList.remove("is-hidden");
        });
    });
}

const list = document.querySelector("#grades-list");

if (list) {
    grades.forEach((g) => {
        const item = document.createElement("li");
        item.textContent = `${g.subject} — ${g.grade}`;
        list.appendChild(item);
    });
}