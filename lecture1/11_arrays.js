// ****************Arrays*******************

const myArr = [0,1,2,3,4,5]
const myHeros = ["saktiman"]

console.log(myArr[0])
//array  me jab copy operation karenge to hamesa shallow copy baneyega
//shallow copy :- same refernce point karte hai matlab ek array me changes karenge to dusre array me bhi changes ho jayega
//deep copy :- alag alag reference point karte hai matlab ek array me changes karenge to dusre array me changes nahi hoga


//Array methods

myArr.push(6);
myArr.unshift(9);
myArr.shift();
myArr.pop();
console.log(myArr.indexOf(3)); //3 ka index kya hai
console.log(myArr.includes(3)); //3 array me hai ki nahi

console.log(myArr);
console.log(typeof newArr);


//slice , splice

console.log("A ", myArr);
const newArr = myArr.slice(1,4); //1 se 4 index ke beech ka array dega 4 index include nahi hoga section of array deta hai
console.log("B ", newArr);
console.log("C ", myArr);
myArr.splice(1,2); //1 index se start karke 2 element ko remove kar dega
console.log("D ", myArr);




// **************************Array part 2*************************

 const marvelHeros = ["thor", "ironman", "spiderman", ]
 const dcHeros = ["batman", "superman", "flash", "aquaman"]

 marvelHeros.push(dc_Heros) //array ke andar array add ho gaya
 console.log(marvelHeros);
 console.log(marvelHeros[3][1]); //superman
