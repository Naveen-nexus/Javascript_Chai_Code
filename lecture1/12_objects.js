//******************Objects in javascript******************//

//Objects are key value pairs
//Objects are reference type 

//two ways to declare object
/*1=> literal ki tarikha se
  2=> using new keyword constructor ki tarikha se
*/  


//singleton  ==>jab bhi hum ek object ko literal ki traikha se banate hai to singleton nahi banta hai
//constructor ==> se banega to hamesa singleton banega

//1=> Object literal ki tarikha se

Object.create // isi ko bola jata hai constructor method ke through isime singleton banta hai
const JsUser = {
    name :" Naveen",
    "fullname" : "Naveen Kumar", //isko dot se access nahi kar sakte hai
    age: 20,
    location : "India",
    email: "nk7378541@gmail.com",
    isloggedIn : false,
    lastLoginDays : ["Monday", "saturday"]
};

//object ko access kese karna hai
console.log(JsUser.email); //ase bhi access kar sakte hai par iske alawa bh ek tarika hai isko hi use karenge 
console.log(JsUser["email"]); //ye bbhi sahi hai


//how to declare a symbol
const mysym = Symbol("key1");

//symbol ko as a key use karna hai
//question :- ek symbol lo usko object ki keys me add karo aur mujko  print kar ke do
const JsUser1 = {
    name :" Naveen",
    mysym : "mykey1",
}
console.log(JsUser1.mysym); //answer mykey1
console.log(typeof JsUser.mysym); //answer string

//ye to string de raha hai par hume symbol chahiye
//to hume square bracket use karna padega
const JsUser2   = {
    name :" Naveen",
    [mysym] : "mykey1", //ab ye symbol ban gaya hai
}
console.log(JsUser2[mysym]); //answer mykey1
console.log(typeof JsUser2[mysym]); //answer symbol


//object ki value ko access karne ke liye
JsUser.email = "nk7378567891@gmail.com" // email ko change karna hai
Object.freeze(JsUser); //freeze karne ke baad object ki value change nahi kar sakte hai
JsUser.email = "nk7378567891@gmail.com" //freeze karne ke baad object ki value change nahi kar sakte hai
console.log(JsUser.email); //answer nk7378541@gmail.com


JsUser.greeting = function(){ //object ke andar function add karna hai
    console.log("Hello JS User");
}
JsUser.greetingtwo = function(){ //object ke andar function add karna hai
    console.log(`Hello JS User ${this.name}`); //this keyword ka use kar ke object ki value ko access kar sakte hai
}
console.log(JsUser.greeting()); //Hello JS User
console.log(JsUser.greeting); // aayega function (anonymous function) function executte nahi hua hai function ka reference aaya hai



//************************part 2**************************

//2=> Object constructor ki tarikha se
const tinderuser = new Object(); //ye ek empty object ban gaya hai  //singleton
const tinderUser = {}; //ye bhi ek empty object ban gaya hai   //non singleton

tinderUser.id = "123abc"; //object me key value pair add karna hai
tinderUser.name = "Naveen";
tinderUser.isLoggedIn = false;

console.log(tinderUser); //{}     


const regularUser = {
    email : "somee@gmail.com",
    fullname : {    //object ke andar object
        userfullname : {
            firstname : "Naveen",
            lastname : "Kumar"
        }
}
}
console.log(regularUser.fullname.userfullname.firstname); //Naveen


const obj1 = {1:"a", 2:"b", 3:"c"}; //object me key hamesa string hi hoti hai
const obj2 = {4:"a", 5:"b", 6:"c"}; //object me key hamesa string hi hoti hai
const obj4 = {7:"a", 8:"b", 9:"c"}; //object me key hamesa string hi hoti hai

//combine two objects
// const obj3 = Object.assign({}, obj1, obj2, obj4) //  jayada use nahi karenge  {}=>target and obj1 ye sab =>source and destination

const obj3 = {...obj1, ...obj2} // spread operator ka use karke 
console.log(obj3);


//jab database se values aayegi to is tarike se aayegi 
//arrays ke andar bhout sari objects hai 
const user = [
    {
        id :1,
        email:"N@gmail.com"
    },
    {
        id :1,
        email:"N@gmail.com"
    },
]
// agar values print karni hai to is tarike se kar sakte hai
//maan lo hamko forst value acess krna hai to first value kya hai object hai to do operator ka use karke ha access kar sakte hai
user[1].email
console.log(tinderUser);

//jab ham print karva rahe hai fior expampe keys to kiski keys chaiye tinderuser ke uper 
//to maje ki baat hai ki output value mili hai uska datatype hai vo hai arrays ki uspe ham loop laga sakte hai 
console.log(Object.keys(tinderUser));
console.log(Object.values(tinderUser));