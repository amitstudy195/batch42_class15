// function with type annotation

function add(a:number, b:number):number {
    return a+b;
}

// call the function
let result = add(10, 50);
 console.log(result);

//  object type annotation

let user: {name:string, country:string} = {
    name:"rama",
    country:'india'
};

console.log(user.name);
console.log(user.country);

//  array type annotation
let marks :number[] = [90, 91, 99];

// loop through array
for (let mark in marks){
    console.log(mark);
    
}
for (let mark of marks){
    console.log(mark);
    
}

// function returning object
function getProfile():{name:string, age:number}{
    return {
        name:"rama",
        age:99
    }
}
let profile = getProfile();

console.log(profile.age);
console.log(profile.name);

// arrow function
const sum = (a:number , b:number):number => {
    return a + b
};
console.log(sum(10,20));

// calculate total price
function getTotalPrice(prices:number[]):number{
    let total = 0;
    for(let price of prices){
        total += price;
    }
    return total
}
let total = getTotalPrice([100, 200, 300, 400]);
console.log(total);
