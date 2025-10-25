//**********************if else statement*************

//if statements

if(condition){

}
else if (condition){

}
else{

}
 //comparsion operator
 //<, >, <= ,>= , == , !=, ====

 if(2 === "2"){
    console.log("execute");
 }
 if(2!=2){
    console.log("less than 50");
 }

 const score = 200 

//  if(score > 100){
//     const power  ="fly"
//     console.log(`user power ${power}`)
//  }

//shorthand notation 

const balance = 100

if(balance >500) console.log("test");

const balance1 = 750;
if(balance >30000){
    comsole.log("good")
}
else{
    console.log("not good")
}


const userloggedIn = true;
const debitcard = true;
const loggedinfromgoogle =true;

if(userloggedIn && debitcard){
    console.log("allow to buy course");
}

if(userloggedIn || loggedinfromgoogle ){
    console.log("user logegd in");
}


//switch statement
switch (key){
    case value:
    break;

    default:
    break;
}

//falsey values in javascript
//false, 0 , -0, bigint, 0n, "", null, undefined, NaN

//truthy values in javascript
//"0", 'false', " ", [], {}, function(){}

