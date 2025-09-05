const topNamber = 42

//number = 52 // error

let lastName = 'Smith'

lastName = 'Jones'

let _$lastName_$5 = ''
// let 5error // error

// operators

let currentYear = 2024
const birthYear = 1993

let age = currentYear - birthYear

age++
age += 1
age = age + 1
age -= 3

// console.log(age > 31);
// console.log(age === '31');

//datatypes
// console.log(typeof false);
// console.log(typeof 'Vladilen');
// console.log(typeof 42.42);
// console.log(typeof { a: 1});
// console.log(typeof undefined);
// console.log(null);
// console.log(typeof Symbol('a'));
// console.log(typeof BigInt(10));
// console.log(10/ undefined);

//if statement
const myStatus = 'pending' // ready, pending,  failed  (готово, ожидание, не удалось)

// if (myStatus === 'ready') {
//     console.log('lets go');    
// }else if (myStatus === 'pending') {
//     console.log('be prepared' ); //быть готовым
// } else {
//     console.log('failed');
// }

//function

function calcAge(yaer) {
    const date = new Date().getFullYear() - year
    if (date <= 0) {
        return 'you are not born yet'
    }
    return date
}

// console.log(calcAge(2020));


//array [massiv]
const cars = ['Tesla', 'Porshe', 'BMW']

// console.log(cars.length);
// console.log(cars[cars.length - 1]);

// for (let i = 0; i < cars.length; i++) {
//     const car = cars[is]

//     console.log(car.toUpperCase());
// }

for (let car of cars) {
    //console.log(cars);
}

cars.push('Audi') //tolkat
cars.unshift('Lambo') //otkluchat

const lastCar = cars.pop() //vytalkivat
const firstCar = cars.shift() //cdvigat

//console.log(cars, lastCar); //last-poslednyi
// console.log(cars.toSorted);



//objects

const person = {
    firstName: 'Vladilen',
    lastName: 'Minin',
    year: 1993,
    langs: ['en', 'ru', 'de'],
    isProgrammer: true,
    greet() {
        console.log('hello prom person');
    },
}

const key = 'year'
// console.log(person.firstName);
console.log(person[key]);

person.greet()
