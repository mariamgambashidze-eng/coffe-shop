//  #1
// let age = prompt("Enter your age");
// console.log("you entered " + Number(age) + " for age");
// let year = prompt("Enter current year");
// console.log("Your entered " + Number(year) + " year for current year");
// let birthYear = prompt("Enter your birth year");
// console.log("You entered " + Number(birthYear) + " for your birth year");
 

//       #2
// let age = prompt("Enter  your age");
// let yesOrNo = confirm("are you student?");
// if(age >= 18 && yesOrNo) console.log("You can use student discount");
// else console.log("You can't use student discount");



//      #3
// let price = prompt("Enter your order's full price: ");
// let fullPrice = Number(price);
// let promoCode = confirm("Do you have a Promo Code?");
// if(fullPrice >= 100 && promoCode) console.log("You can use 20% discount");
// else if (fullPrice >= 100 && !promoCode) console.log("You can use 10% discount");
// else if (fullPrice >= 50 && fullPrice <100 && promoCode) 
//     console.log("You can use 5% discount")
// else console.log("You can't have any discount offer");


//      #4

// const age = prompt("Enter your age: ");
// let yourAge = Number(age);
// const experience = prompt("Enter your years of experince");
// let experienceYear = Number(experience);
// const yourStatus = confirm("Do you have a VIP status?");
// if(yourAge >=18 && experienceYear >= 2) console.log("You can take part in the tournament");
// else if(yourAge >=18 && experienceYear < 2) console.log("You can take part in the starters tournament");
// else if(yourAge < 18 && yourStatus) console.log("You can take part in special children tournament");
// else console.log("registration is unavailable")


 
//      #5

// const _number = prompt("enter first number");
// let number1 = Number(_number);
// let _number2 = prompt("enter second number");
// let number2 =  Number(_number2);


// const operation = prompt("enter operation park: / * + - %");
// switch (operation) {
//     case '*': console.log(number1 * number2); break;
//     case '+': console.log(number1 + number2); break;
//     case '-': console.log(number1 - number2); break;
//     case '/': 
//     if( number2 == 0 ) {
//         console.log("we can''t divide by 0"); 
//         break;
//     }
//     else {
//         console.log(number1 / number2);
//         break;
//     }
//     default: console.log("wrong operation");
// }
 


//       #6

const age = prompt("enter your age");
let yourAge = Number(age);
(yourAge >= 18) ? console.log("სრულწლოვანი ხართ") : console.log("არასრულწლოვანი ხართ");


