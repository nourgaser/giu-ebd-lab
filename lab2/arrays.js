const grades = [40, 55, 78, 90, 100];

grades.forEach(grade => { console.log(grade) });

const gradesWithBonus = grades.map(grade => grade + 5);
console.log(gradesWithBonus);

const passingGrades = grades.filter(g => g >= 50);
console.log(passingGrades);