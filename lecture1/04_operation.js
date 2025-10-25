//*************************** Operations *************************** 

let value = 3;
let negvalue =  -value; 
console.log(negvalue);

console.log(2 + 3); //binary operator
console.log(2 - 3);
console.log(2 * 3);
console.log(10 / 3);
console.log(10 % 3); //modulus operator gives remainder 
console.log(2 ** 3); //exponentiation operator means 2^3


let str1 = "hello";
let str2 = " Naveen";

let str3 = str1 + str2; //concatenation
console.log(str3)



//problem kaha aati hai jab hum addition karte hai number aur string ka
console.log(1 +"2");
console.log("1" +2 +2 ); //jab bhi string aayega to uske baad ke sare addition concatenation ho jayega
console.log(1 + 2 + "2");// jab bhi string last me aayega to uske phale vale sare number  add jo jayene


//not use this kind of operations
console(+true)
console(+ "") //NaN

let num1, num2 , num3
num1 = num2 = num3 = 2+2;  //not use this bacause it is difficult to read

// prefix or postfix in javacript 
let gamecounter = 100;
gamecounter++;
++gamecounter;
console.log(gamecounter);