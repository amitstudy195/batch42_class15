// number data type
// we can store
// integers
// floating numbers
// negative numbers

let age:number = 30;
let price: number = 99.99;
let temperature: number = -5;
console.log(age, price, temperature);

// string data type
// stores text or characters

let firstName: string = "venkat";
let lastName: string = 'rama';

// template 







let isLoggedIn: boolean = true;
let isAdmin: boolean = false;

if(isLoggedIn){
    console.log("User is logged in");
    
}

// array data types
// 1) using []

let marks: number[] = [90, 91, 99, 100];
console.log(marks);

// 2) using Array<>

let mobiles: Array<string> = ["oppo", "vivo", "samsung"];
console.log(mobiles);

// 3) mixed array 
let mixedArray:(string | number)[] = ["venkat", 24, "bangalore"];
console.log(mixedArray);

// tuple data type....fixed number of elements and fixed types 
let student:[number, string] = [101, "venkat"];
console.log(student);

// any data type..
// used when we don't know the type

let value:any = 100;
value = "venkat";
value = true;




