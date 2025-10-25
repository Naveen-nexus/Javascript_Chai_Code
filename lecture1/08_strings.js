// *************Strings*************

const name1 = "Naveen";
const repoCount = 34

console.log(name1  + repoCount);  //Naveen34


// ye plus se concatenate karte hai ye purana ho gaya hai ab hum use karenge backtick(``)

console.log(`Hello ${name1} your repo count is ${repoCount}`); //Hello Naveen your repo count is 34

// ye backtick ka use karne ke liye humko keyboard me 1 se upar left side me milta hai
//how to declare a string  in javastring

const gamename = new String("Naveen") //string ek objectb hai

console.log(typeof gamename); //object
console.log(gamename[0]);
console.log(gamename.length);
console.log(gamename.toUpperCase());
console.log(gamename.toLowerCase());
console.log(gamename.indexOf('N'));
console.log(gamename.charAt(2));

const newstring = gamename.substring(0,4)
console.log(newstring);

const anotherstring = gamename.slice(-8, 4)
console.log(anotherstring);

const newstring1 = gamename.slice(0,4)
console.log(newstring1);    