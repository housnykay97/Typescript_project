"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let student = {
    name: "Hussna",
    age: 20,
    course: "Comp Science",
    isEnrolled: true
};
let student2 = {
    name: "Jane",
    age: 20
};
console.log(student);
console.log(student2);
function displayStudent(student) {
    console.log(student.name);
    console.log(student.age);
    console.log(student.course);
}
displayStudent({
    name: "Anne",
    age: 25,
    course: "Software Eng"
});
function createStudent() {
    return {
        name: "Jack",
        age: 21
    };
}
let name1 = "Anne";
let name2;
let scores = [70, 80, 90];
let person1 = {
    name: "Alex",
    age: 27,
    job_title: "SRE Engineer"
};
let teacher = {
    name: "Mary",
    age: 40,
    job_title: "Teacher",
    teacher_id: 12,
    subjects: ["English", "French"]
};
console.log(teacher);
//# sourceMappingURL=objects.js.map