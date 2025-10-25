//************* Part 3 of object***************

//jab ham react padenge to vaha se object milega us object ko destructure karke uski values leni hai
 const course ={
    coursename: "js in hindi",
    price:"999",
    courseinstructor: "Hitesh"
 }
 //agar values ko use karna hai to kese use karenge
 //course.courseinstructor ye sahi hai par hum use nahi karte

 const{courseinstructor}= course
 console.log(courseinstructor);  //ye use karte hai


 //basic methods of React

const navbar =({company}) =>{  //{company} ye dikh jaye to samaj lena hai ki destructuring ke ja rahin hai

}

navbar(company="naveen")



//***********************API**********************

// API=> jab bhi apko apna kaam kisi aur ke sar pe daal dena hai usi ko api kahte hai
//JOSN => javascript object notation

//API kuch nahi hai aapke pass kuch values aati haai backend se unn values ko aap kese likte hai
//abb values aati hai jo=son me

//json kese dikta hai {}
// {
//     "name":"naveen",
//     "cousename":"js in hindi",
//     "price" :"free"
// }
//isme key bhi aur value bhi string hoti hai

//ab karna kya sikhna hai ape ke andar ya javascript ke andar fetch method call karunga aur ye data mil jayega is tarike se value milti hai
//abb mujko object samaj aat hai to mai isko convert kar lunga object ke andar ek ek values nikal lunga


//kai baar aese milegi
//array ke hisab me milti hai

// {
//     {},
//     {},
//     {}
// }
