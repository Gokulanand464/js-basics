/*console.log("Hello, World!")
alert("good morning")
document.write("welcome to js basics")*/
/*const pi=3.14
console.log(typeof(pi))
console.log(pi)

var name="nandana"

let profession="student"

console.log(2**5)

let a=2
a+=3
console.log(a)

let flag1=true
let flag2=false

console.log(flag1 || flag2)

console.log(flag1 == flag2)

let n1=10
let n2="10"
console.log(n1 ===n2)

let x=40
let y=20
if(x>y){
    console.log(`${x} is greater than ${y}`)
}
else{
    console.log(`${y} is greater than ${x}`)
}

let time=new Date().getHours()
console.log(time)
if(time<12){
    console.log("Good morning")
}
else if(time<18){
    console.log("Good afternoon")
}
else{
    console.log("Good night")
}

//*****loops*****/
/*let sum=0

let sum1=0
for(let i=2;i<=10;i++){
    if(i%2==0)
    {    
    sum1=sum1+i
    }
}
console.log(sum1)

let student={
    name:"nandana",
    age:20,
    profession:"student"
}
console.log(student)
console.log(student.name)
student.age=21
console.log(student.age)

let arr=[1,2,3,4,5]
console.log(arr)
console.log(arr[2])
arr.push(6)
console.log(arr)
for(let i=0;i<arr.length;i++){
    console.log(arr[i]);
}
*/


/* functions


function summ(l){
    let sum3=0
    for(let i=0;i<l;i++){
        if(i%2==0){
    sum3=sum3+i
        }
  
} 
  return sum3
}
const a=summ(20)
console.log(a)


function voting(age){
    if(age>=18){
        return "eligible to vote"
    }
    else{
        return "not eligible to vote"
    }
}
const result=voting(17)
console.log(result)
*/

//array of objects

/*const employees=[
    {name:"nandana",age:20,profession:"student"},
    {name:"aashirvad",age:22,profession:"no job"},
    {name:"kohli",age:37,profession:"cricketer"}
]




let display=(val)=>{
    console.log(val)
}
employees.forEach(display)
let number=[10,20,30,40,50]
number.forEach(add5)
function add5(val){
    console.log(val+5)
}

//arrow functions
let add=(n)=>{
    let sum=0
    for(let i=0;i<n;i++)
    {if(i%2==0){
        sum=sum+i
}
}
return sum
}
console.log(add(20))

/*const x=document.getElementsByClassName("intro");
document.getElementById("demo").innerHTML='the first paragraph with class "intro" is:'+x[0].innerHTML;*/
const output=document.querySelector("#output")
output.textContent="hello abc"

function displayDate(){
    document.getElementById("demo").innerHTML=Date();

}
