//let and const
{
    let name = "xyx";
    name = "abec";
    console.log("Inside block scope :" , name);
}
function letscope()
{
    let name = "xyx";
    name = "abec";
    console.log("Inside function scope :" , name);
}
letscope();
console.log("Outside block and function scope :" , name);

fun();
function fun()
{
    console.log("function padho");
    
}
fun();

// non hosted function

f();
const f = function fun()
 {
     console.log("function padho");
 }
f();
   
//iife - jaise hi function bana usse call kr liya
// 

//rest parameter

const sum = (...args) =>{
    let sumofnaturalnumber  =0 ;
    args.forEach((e) => sumofnaturalnumber += e);
    return sumofnaturalnumber;
}
const output = sum(1,2,3,4);
console.log(output);

//default parameter
const add = (a, b,c=0) => a+b+c ;
console.log(add(1,2));
console.log(1,2,3);

//hosted variable 
//temporal dead zone
