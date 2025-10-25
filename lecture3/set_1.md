# projects related to DOM

## projects link
[click](https://stackblitz.com/edit/dom-project-chaiaurcode?file=index.html)

# solution code

## projects 1

```javascript
console.log("Naveen kumar")
//colors change karana to hame aata hai dom aur body ke andar style daal denge aur color daal denege

//step-1 sabse pahele hamko sare element ko select karna pdega
// better kya rahega ki mai sabko ek sath select kar lu baad me sake uper loop laga sakhu
// step-2 body ko select karna padega
const buttons = document.querySelectorAll('.button');
//ye sare buttons hamne select kar liye hai
//aab kya chaiye body bhi chaiye kyo ki varible  me hold karna hain
const body = document.querySelector('body');
//aab klya hai mai buttons ke uper loop bhi laga sakta hu

//events: => browser ke uper bhaout sare eventsb hote hai
buttons.forEach(function (button) {
  console.log(button);
  button.addEventListener('click', function (e) {
    console.log(e);
    console.log(e.target);
    if (e.target.id == 'grey') {
      body.style.backgroundColor = e.target.id;
    }
    if (e.target.id == 'white') {
      body.style.backgroundColor = e.target.id;
    }
    if (e.target.id == 'blue') {
      body.style.backgroundColor = e.target.id;
    }
    if (e.target.id == 'yellow') {
      body.style.backgroundColor = e.target.id;
    }
    if (e.target.id == 'purple') {
      body.style.backgroundColor = e.target.id;
    }
  });
});
//for each loop lageyenge buttons par uske baad me ham callback function bhi to likh sakte hai kiske uper butons pe

//ham ek button pe ham ek event listener lagayenge means jab ham button pe click karenege to kya hoga

//kese lagate hai kisi bhi laga sakte hai
//ek event ho gaya aur ek function bhi ho gaya par jab eke event hota hai usko hamne sath me carry karna hota hai

//event.target kis target se ye event aaya hai
//event.target lagate hi pata chal jata hai ki event aa kaha se raha hai means color pe click karenge to pata chal jayega ki kaha se aaya hai

//abb pata lag gaya hai ki event.target hai au uske andar mai id nikal sakta hu kese nikalunga id dot lagake
// if- else se laga ke kar sakte hai

```