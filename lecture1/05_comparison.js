// console.log(2 >3); //false
// console.log(2 <3); //true
// console.log(2 >=3); //false
// console.log(3 >=3); //true
// console.log(2 <=3); //true
// console.log(3 <=3); //true      


// problem kaha aati hai jab hum comparison nahi  karte same data types

console.log("2" > 1); //true
console.log("02" > 1); //true

//javascript ne automatically convert kar diya string ko number me to 2>1 true aaya

//problem pata kya hai jab is tarah se comparison hota hai to comparison predictable result nahi deta hai
//to isliye hum hamesha same data types ka comparison karenge

//is tarah ke comparison ko avoid karna chaiye
console.log(null>0);
console.log(null==0)
console.log(null>=0); //conversion ka problem aa jata hai

//the reason is that an equality check == and comparison > <>= <= work differently.
//comparison convert null  to a null to number , treating it as 0.
//that's why(3) null>=0 is true and (1) null >= is false


console.log(undefined==0); //false
console.log(undefined>0);   //false
console.log(undefined>=0);  //false


//undefined ko kisi bhi value se compare karege to false hi aayega
//till here!

//====
console.log("2"===2); //false
console.log("2"==2);  //true