for(let i=1;i<=5;i++){
    console.log(i)
}

//star
for(let i=4;i<=4;i++){
    let star= "";
    for(let j=1; j<=i; j++){
        star= star+"*"
        }
    console.log(star)
}
//multiple
    let multiple= 1;
for (let i = 5; i>=1; i--) {
        //let number = +0;
    multiple= multiple*i;
    console.log(multiple);
}

for(let i=5; i>=1;i--){
   let star="";
    for(let j=1; j<=i; j++){
        star= star+"*"
}
    
 console.log(star)
}

let n= 5;
for(let i=1; i<=n; i++) { 
    let star= " ";
for(j=1; j<=n; j++) { 
        star= star + "*"
    }
    console.log(star);
}

// EXAMPLE 
function sayHello() {
   console.log("Hello, JavaScript!");
}

sayHello(); // function call


function HELLOSHIWALI(){
  console.log(" HELLO SHIWALI");
}
HELLOSHIWALI();

// no parameters function
function age(){
    console.log("my is 21")
}
age();


// with  parameters function
//function sum(a,b){
  //  console.log(a+b);
//}
//sum(5,6)


function fruit1(fruit1){
    for(let i=0;i<=3;i++){
    console.log(fruit1[i]);
    }
}

fruit1(["Apple", "Banana","Mango"]);

//return value fuction
function multiple1(e,f){
    return e*f;
}
let result= multiple1(20,5);
console.log(result);

// star pattern
function starpattern(n) {
    for(let i=1; i<=6; i++){
        star= " ";
    for(j=1; j<=i; j++){
        star = star+"*";
    }
    console.log(star);
    }
}
starpattern(6)

function addnumber(x,y){
    return x+y;
}
let result1 = addnumber(5,9);
console.log(result1);     //nrml tarika


function addnumber1(a,b){
    console.log(a+b)
}
addnumber1(10,20);  // console tarika


const addnumber2 =(t,e) => t+e;
console.log(addnumber2(13,14));  //arrow function

// divide
function dividenumber1(d,f){
    console.log(d/f)
    }
    dividenumber1(12,6);

    //subtraction
    function subtacnumber(d1,f1){
        console.log(d1-f1)
    }
    subtacnumber(8,4)

    // multiple
    function multiple1(d2,f2){
        console.log(d2*f2)
    }
    multiple1(2,3)

//divide
    function divide2(g1,h1){
        return g1/h1;
    }
    let result2= divide2(6,3)
    console.log(result2)

    // subtraction
    function subtacnumber1(g2,h2){
        return g2-h2;
    }
    let result3=subtacnumber1(6,3)
    console.log(result3)

    //multiple
    function multiple2(g3,h3){
        return g3*h3;
    }
    let result4= multiple2(2,2)
    console.log(result4)

   function table(n) {
    for(let i=10; i>=1; i--){
        console.log(n*i)
    }
   }
   table(5)

   //let number= prompt("enter num");
        //if(number %2 ==0){
          //  console.log("true");
        //}
        //else{
      //     console.log("false");
    // }


function isEven(num){
    return num%2 ==0
}
isEven(10);
isEven(17);
//.........

function isNmber(number2){
    return number2%3 ==0
}
isNmber(9);
isNmber(18);

let arrsay = [5,4,3,2,1];
console.log(arrsay[2]); 

// data aray
let data =[namee="shiwali", age ="22", address="xyz"]
console.log(data[1]);
console.log(data[0]);


let colors=["green","blue","red"]
   console.log(colors[2]);

// add arrary
   let arr = [10,20,30,40];
   let sum1 = 0;
    for(let i=0; i<=3; i++){
        sum1 += arr[i];
    }
    console.log("sum1 =",sum1);

    // smallest number
    let arr1 =[3,5,7]
    let smallest = arr1[0]
    for(let i=0; i<arr1.length; i++){
        if(arr1[i] < smallest){
         smallest = arr1[i]
        }
    }
    console.log(smallest);

    //change the array
    let marks = [60, 70, 80];
marks[1] = 75;

console.log(marks); 


// looping array 
let colors1 = ["Red", "Blue", "Green"];

for (let i = 0; i < colors1.length; i++) {
    console.log(colors1[i]);
}

let stars = ["*", "**", "***", "****"];

for (let i = 0; i < stars.length; i++) {
    console.log(stars[i]);
}

// reverse
let arrr = [1, 2, 3, 4, 5];

for (let i = arrr.length - 1; i >= 0; i--) {
    console.log(arrr[i]);
}
/// odd & even
 let arr2 = [1, 2, 3, 4, 5, 6];
let even = 0, odd = 0;

for (let i = 0; i < arr2.length; i++) {
    if (arr2[i] % 2 === 0)
        even++;
    else
        odd++;
}

console.log("Even:", even);
console.log("Odd:", odd);




//objects
//obj me hum kese bhi chej ko key:value ke form me save kerte h

// const student = ["Ashish", 26, 24, "pass"]

const student = {
    name:"Ashish",
    rollno:26,
    age:23,
    status: "passed"
}

console.log(student.age);


const objarr = [
    {name:"shiwali", age:21 },
    {name:"shipali", age:19}
]

console.log(objarr[0].name);


//map, filter, arrow function

// function add(a,b){
//     return a+b;
// }

// const add = (a,b) => a+b; 



const arr4 = [1,3,5,7]    //output 1, 6,10,14
const double = arr4.map(s => s*2);
console.log(double);

