let score = "33abc";

console.log(typeof score); // first method
console.log(typeof (score)); //second method

let valueINnumber = Number(score); //consversion from string to number
console.log(typeof valueINnumber);
console.log(valueINnumber);


//jab hum aise string ko number me convert karte hai jaise "33" to wo easily convert ho jata hai to 33  "33"=> 33
//par jab hum aise string ko number me convert karte hai jisme kuch alphabet bhi hote hai jaise "33abc" to wo convert nahi hota hai to NaN(Not a Number) deta hai "33abc"=> NaN
//Nan ka type bhi number hi hota hai
//true => 1; false => 0


let isloggedIN = 1

let booleanIsloggedIN = Boolean(isloggedIN) //conversion from number to boolean
console.log(booleanIsloggedIN);
console.log(typeof booleanIsloggedIN);

//jab hum 1 ko boolean me convert karte hai to wo true deta hai aur 0 ko convert karte hai to false deta hai
//jab humne empty string ko use kiya to value aayi false
//  "" => false
//"naveen" => true;

let someNumber = 33;

let stringNumber = String(someNumber) //conversion from number to string
console.log(stringNumber);
console.log(typeof stringNumber);





