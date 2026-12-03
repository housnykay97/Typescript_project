let student : {
    name : string;
    age : number;
    course : string;
    isEnrolled : boolean
} = {
    name : "Hussna",
    age : 20,
    course : "Comp Science",
    isEnrolled : true
}

let student2 = {
    name : "Jane",
    age : 20
}

console.log(student)
console.log(student2)


function displayStudent(student: {name: string; age: number; course: string}):void{
    console.log(student.name)
    console.log(student.age)
    console.log(student.course)
}


displayStudent({
    name: "Anne",
    age : 25,
    course : "Software Eng"
})


function createStudent():{name : string; age : number;} {
    return {
        name : "Jack",
        age : 21
    }
}


type Username = string

let name1 : Username = "Anne"
let name2 : string

type Scores = number[]

let scores : Scores = [70, 80, 90]


interface Person {
    name : string;
    age : number;
    job_title : string
}


interface Teacher extends Person {
    teacher_id : number;
    subjects : string[]
}


let person1 : Person = {
    name : "Alex",
    age : 27,
    job_title : "SRE Engineer"
}


let teacher : Teacher  ={
    name : "Mary",
    age : 40,
    job_title : 'Teacher',
    teacher_id : 12,
    subjects : ['English','French']
}

console.log(teacher)


type Vehicle = {
    readonly no_of_doors : number;
    engine_size ? : string
}

type Toyota = {
    yom : number
}


type Premio = Toyota & Vehicle

let car1 : Premio ={
    no_of_doors : 4,
    engine_size : " 2000CC",
    yom : 2018
}
