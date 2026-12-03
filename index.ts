let x : number = 25

console.log(x)


let name : string = "Andrew"

let y = 34
let lang = "Typescript"
let is_student = true

let numbers : number[] = [10, 20, 30, 40, 50]


numbers.push(60)
numbers.push(70)

console.log(numbers)


//type inference
let bools = [true, false, false]


//union
let arr : (string | number | boolean)[] = [
    "Steve", 23, true, "Max", "Anne", false, 34.89
]


//tuple
let arr2 : [ string, boolean, number] = ["Jane", false, 500]