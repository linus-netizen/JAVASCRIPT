
const stallName = "MAMA AKOS KITCHEN";

const price = 25;

let qty = 2 ;

console.log(stallName, price, qty);

// operations

const subtotal = price * qty ;
console.log(subtotal) ;

const message = `you ordered ${qty} plates at GHC${price} each for GHC${subtotal}.`;
console.log(message);



 function addTwoNumbers(num1,num2) {

    // let num1 = 5;
    // let num2 = 10;

    let sum = num1 + num2;

    const mess = `The sum of the two numbers are ${sum}.`;
    console.log(mess);

    function addThreeNumbers(a,b,c) {
        let sum3  = a + b + c;
        const mess3 = `the sum of the three numbers are ${sum3}.`;
        console.log(mess3)

        return (addThreeNumbers);
    }

    addThreeNumbers(10,20,30);

}

addTwoNumbers(10,20);



// arrow function

// const greetings =()=>{}

const divThree =(x,y,z)=>{
    let divof3 = x / y /z ;
    console.log( `The division of the three numbers are ${divof3}`);

    
}
divThree(100,2,2);

