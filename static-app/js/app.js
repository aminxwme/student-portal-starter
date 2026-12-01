function validateLogin(login,password){
    if(login === "" || password === ""){
        return "Заполните оба поля";
    }
    if(login === "ivanov" && password === "student123"){
        return "Добро пожаловать!";
    }
    return "Неверный логин или пароль";
}

console.log(validateLogin("", ""));

console.log(validateLogin("ivanov", "wrong"));

console.log(validateLogin("ivanov", "student123"));

const grades = [
    { subject: "Проектирование интерфейсов" , semester: 3 ,grade: 5},
    {subject: "ООП" , semester: 2 , grade: 4},
    {subject: "Математика", semester: 2 , grade:3},
    {subject: "Основы информационной безопасности", semester:2 , grade: 5},
    {subject: "Английский язык" , semester: 1 ,grade: 5}
];

function getGradesBySemester(grades, semester){
    return grades.filter(function(item){
        return item.semester === semester;
    });
}

function getAverageGrade(grades){
    if(grades.length === 0) return 0;
    const sum = grades.reduce(function(acc,item){
        return acc + item.grade;
    },0);
    return sum / grades.length;
}


function getAverageGradeBySemester(grades, semester) {
    const semesterGrades = getGradesBySemester(grades, semester);
    return getAverageGrade(semesterGrades);
}

function getBestSubject(grades) {
    if (grades.length === 0) return null;
    return grades.reduce(function(best, current) {
        return (current.grade > best.grade) ? current : best;
    });
}


console.log("--- Итоговые проверки ---");
console.log("Оценки за 2 семестр:", getGradesBySemester(grades, 2));


console.log("Средний балл за 1 семестр:", getAverageGradeBySemester(grades, 1));
console.log("Лучший предмет:", getBestSubject(grades));

console.log("Оценки за 1 семестр:", getGradesBySemester(grades, 1));
console.log("Средний балл:", getAverageGrade(grades));

const form = document.querySelector(".login-form");
const message = document.querySelector("#login-message");

if (form) {
    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const loginInput = document.querySelector("#login");
        const passwordInput = document.querySelector("#pwd");
        const login = loginInput.value;
        const password = passwordInput.value;

        
        message.textContent = validateLogin(login, password);

        const isSuccess = login === "ivanov" && password === "student123";
        message.classList.toggle("message--success", isSuccess);
        message.classList.toggle("message--error", !isSuccess);
                
        loginInput.classList.toggle("input--error", login === "");
        passwordInput.classList.toggle("input--error", password === "");
    });
}

const tabButtons = document.querySelectorAll(".tab-button");
const tabPanels = document.querySelectorAll(".tab-panel");

if (tabButtons.length > 0) {
    tabButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            
            tabButtons.forEach((b) => b.classList.remove("is-active"));
            
            tabPanels.forEach((p) => p.classList.add("is-hidden"));
            
            
            btn.classList.add("is-active");
            document.querySelector(btn.dataset.target).classList.remove("is-hidden");
        });
    });
}

const list = document.querySelector("#grades-list");
if (list && typeof grades !== 'undefined') {
    grades.forEach((g) => {
        const item = document.createElement("li");
        item.textContent = `${g.subject} — ${g.grade}`;
        list.appendChild(item);
    });
}