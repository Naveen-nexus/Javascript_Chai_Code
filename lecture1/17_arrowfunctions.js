//*****************this keyword************

//this keyword kya karta hai current context ke bare me bata hai

//arrow function:=>
    const user ={
        username : "naveen",
        price : 999 ,

        welcomeMessage : function(){
            console.log(`${this.username} , welcome to website`);
        }
    }

// username.welcomeMessage()
// username.username="sam"

console.log(this);