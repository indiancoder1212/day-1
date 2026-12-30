
// 1. Function to check Whether the given Value(input) is empty or not. 
function checkempty(value){
   value= String(value).trim();
   if (value === ''){
    return true;
   }
   else{
    return false;
   }
}
//usage:
const test01 = document.getElementById("test01");
const Name = document.getElementById("Username").value;
if (checkempty(Name)){
    test01.innerText = "Username is empty";
}
else{
    test01.innerText = "checkempty function is success";
}
//-------------------------------------------------------------------------------


// 2. FUnction to check whether the given email(input) is valid or not.
function checkemail(value){
  if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)){
    return true;
  }
  else{
    return false;
  }
}
//usage:
let email = 'abc@mail.com';
if (checkemail(email)){
    document.getElementById('test02').innerText = 'email function is working';
}
//-------------------------------------------------------------------------------

//3.  Function to check length of a given value(input) upto max and min (by default =0) required characters required value
function checklength(value,max, min =0){
    const length = String(value).length;
    max = Number(max);
    min = Number(min);
    return length <= max && length >= min;
}
//usage:
if (checklength('Saksham', 15)){
    document.getElementById('test03').innerText= "length check function is working"
}
//---------------------------------------------------------------------------------

//4. function to take input of user name from user/database and make a greeting 
function greeting(name){
    const value = 'Welcome ' + name;
    const element = document.getElementById("test04");
    element.innerHTML = '<h2><u>'+value+'</u></h2>';
    element.style.border= '1px solid black';
    element.style.marginRight = "25%";
    element.style.marginLeft = "25%";
    element.style.width = "50%";
    element.style.backgroundColor = "yellow";
}
//usage:
greeting('Saksham')
//--------------------------------------------------------------------------------------

//5. function act as calculator
function calculate(a,b,r){
    a = Number(a);
    b = Number(b);
    switch(r){
        case "+":
            return a + b;
        case "-":
            return a - b;
        case "*":
            return a * b;
        case "/":
            return b === 0 ? "Cannot divide by zero" : a / b;
        default:
            return "wrong input";
    }
}
//usage
const result = calculate(24, 25, "*");
document.getElementById('test05').innerText = "result is : " + result;
