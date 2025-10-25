const accountId = 1442333
let accountEmail = "nk7378541@gmail.com"
var accountPassword = "2123"
accountCity = "New york"  /*not preferred way to declare variable without let, var or const keyword*/
let accountState;  /*undefined variable*/
/*
 constant declare karne ek hi tarika hai const keyword ka use karke uska matlab  isko change nahi kar sakte
 ->variable declare karne ke 2 tarike hai let, var
 ->hum var use nahi karenge kyuki usme kuch issues hote hai kyoki wo scope me problem hota hai
 ->par let me scope ka problem nahi hota hai 
 */

 /* not to use var, use let and const only bacause issue in block and funtional scope*/


// accountID =2  not allowed

// let matlab isko change kar sakte
// var ko use nahi karna hai

console.log(accountId);
console.table([accountId, accountEmail, accountPassword, accountCity , accountState]);
console

