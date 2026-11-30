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