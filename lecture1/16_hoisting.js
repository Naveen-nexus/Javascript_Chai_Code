let a = 10
const b = 20
var c = 30



//kahani me dikkat aati hai jab aata hau curly brackets
//global scope AND block scope
// jo bhi curly brackets me likhte hai vo hota hai block scope
// jo bharah likte hai vo hota hai global scope
{
    // block scope
    //jo yaha likte hai vo bahar nahi jana chaiye

}
//console.log(a);
// console.log(b);
// console.log(c);

//jab hum browser ke andar jate hai right click karke inspect karte hai yaha jake console me scope dekenge aur check karege
// jab aap node dwwara check karte hai to vo alag hai 



// nested scope
function one(){
    const username = "naveen"

    function two(){
        const website = "youtube"
        console.log(username);
    }
    console.log(website);

    two()
}

one()

//  yaha sabse bada kaun hai ONE aur ye TWO ahi vo chota hai jo two hai vo one se icecream maang sakta haimatlab jitne bhi variable hai iske andar jitne bhi variable hai vo maang sakta haiuske liye vo hi global hai

// jo andar ka function hai vo bahar ke variable ko acces kar pata hai  

//if-else

    if(true){
        const username = "naveen "
        if(username === "Naveen "){
            const website = " youtube"
            console.log(username + website);
        }
        console.log(website); // 1 error
    }
console.log(username) // 2 error



//**************Interesting*****************

//is trarike se bhi function mante hue dikhai denge
function addone(num){
    return num+1

}

addone(5)

//iss tarike se bhi
const addtwo = function(num){
    return num+2;

}
addtwo(5)