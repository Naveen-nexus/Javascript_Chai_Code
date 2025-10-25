//*******************functions**************

//jo bhi hame code kikha hai 9 10 line ka usko ek package me likh diya hai hai aur vo kaam ho jayega

function sayMyName(){  //jo bhi hai vo hai vo hai function ki defination 
    console.log("N");
    console.log("A");
    console.log("V");
    console.log("E");
    console.log("E");
    console.log("N");
}
sayMyName() //calling

function addTwonumber(number1, number2){ //parameters
    return number1 + number2;
}
const result = addTwonumber(3, 4);
console.log("Result:", result); // arguments


function loginusermessage(username){
    if(username===undefined){ //ye ham ese bhi use kar sakte hai if(!username){}
        console.log("please enter a username")
        return   //ye hamne user kiya kyoki hamko niche wwala return nahi karwana  
    }
    return`${username} just logged in `
}
console.log(loginusermessage("hitesh"))

//agar kuch pass hi nahi karte to aata hai undefined
//if-else se ham check kar sakte hai





//********************part-2 function with object and array****************************


function calculateCartprice(...num1){
    return num1
}

console.log(calculateCartprice(200, 100,400))
//kya problem and kese isko sahi kare
//rest operator ka use karke ...

//jitna bhi item aapke pass mila hai usko aap ek bundle me pack karo aur mujko dedo
//now iska answer ayega vo ayega array

//jitna chaiye app maal bhejiye aap cart me daliye mai atleat unko ek array me daal paya hu
//array ke sath me loop lagana sikh jaunga aur unko add kar dunga
//[200, 100, 400]

const user =
{
    username: "naveen",
    price: 199
} //ye bana liye hamne object

//object ko function me kese pass kiya jata hai use kiya jata hai
function handleObject(anyobject){
    console.log(`username is ${anyobject.username} and price i ${anyobject.price}`);
}
//handleObject(user)
handleObject({
    username: "sam",
    price: 299
})

//array ko function me pass karna hai
const mynewArray = [200, 400, 100 , 600]
function returnsecondvalue(getArray){
    return getArray[1]
}
console.log(returnsecondvalue(mynewArray));
console.log(returnsecondvalue([200, 400, 500, 1000]));