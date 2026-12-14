function validateLogin(login, password) {
    if (login === "" || password === "") {
        return "Заполните оба поля";
    }
    if (login === "ivanov" && password === "student123") {
        return "Добро пожаловать!";
    }
    return "Неверный логин или пароль";
}

console.log(validateLogin("", ""));
console.log(validateLogin("ivanov", "wrong"));
console.log(validateLogin("ivanov", "student123"));

const grades = [
    { subject: "Английский язык", semester: 1, grade: 5 },
    { subject: "ООП", semester: 2, grade: 4 },
    { subject: "Математика", semester: 2, grade: 3 },
    { subject: "Основы информационной безопасности", semester: 2, grade: 5 },
    { subject: "Проектирование интерфейсов", semester: 3, grade: 5 },
    { subject: "Базы данных", semester: 4, grade: 4 },
    { subject: "Операционные системы", semester: 4, grade: 5 }
];

function getGradesBySemester(grades, semester) {
    return grades.filter(function(item) {
        return item.semester === semester;
    });
}

function getAverageGrade(grades) {
    if (grades.length === 0) return 0;
    const sum = grades.reduce(function(acc, item) {
        return acc + item.grade;
    }, 0);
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

function getGradesBySemesters(grades, semesters) {
    return grades.filter(function(item) {
        return semesters.includes(item.semester);
    });
}

function getYearAverage(grades, semesters) {
    const yearGrades = getGradesBySemesters(grades, semesters);
    return getAverageGrade(yearGrades);
}

const SELECTED_YEAR_SEMESTERS = [3, 4];
const selectedYearGrades = getGradesBySemesters(grades, SELECTED_YEAR_SEMESTERS);

console.log("=== Годовой итог ===");
console.log("Семестры выбранного учебного года:", SELECTED_YEAR_SEMESTERS.join(", "));
console.log(
    "Оценки, вошедшие в расчёт:",
    selectedYearGrades.map(function(item) {
        return item.subject + " (" + item.semester + " сем.): " + item.grade;
    }).join("; ")
);
console.log("Итог за выбранный учебный год:", getYearAverage(grades, SELECTED_YEAR_SEMESTERS));

const gradesAfterOtherYearEdit = grades.map(function(item) {
    if (item.semester === 1) {
        return Object.assign({}, item, { grade: 2 });
    }
    return item;
});

console.log("=== Самопроверка: оценка 1-го курса изменена с 5 на 2 ===");
console.log("Итог за 1-й курс до изменения:", getYearAverage(grades, [1, 2]));
console.log("Итог за 1-й курс после изменения:", getYearAverage(gradesAfterOtherYearEdit, [1, 2]));
console.log(
    "Итог за выбранный (2-й) курс после изменения — должен остаться прежним:",
    getYearAverage(gradesAfterOtherYearEdit, SELECTED_YEAR_SEMESTERS)
);

console.log("--- Итоговые проверки ---");
console.log("Оценки за 2 семестр:", getGradesBySemester(grades, 2));
console.log("Средний балл за 1 семестр:", getAverageGradeBySemester(grades, 1));
console.log("Лучший предмет:", getBestSubject(grades));
console.log("Оценки за 1 семестр:", getGradesBySemester(grades, 1));
console.log("Средний балл:", getAverageGrade(grades));