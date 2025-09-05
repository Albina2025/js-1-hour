//function declaration
function greet (name) {
    console.log('Hello from', name); 
}

//function expression
const greet2 = function (name) {
    console.log('2 hello from', name);
}

greet = 'Max'
greet = ' Elena'

// console.log(typeof greet);

//strelochnyi function

// const arror = (name) => console.log('hello from', name);
// arror ('max')


// const pow2 = (num) => num ** 2
// console.log(pow2(5));

const pow2 = (num = 2) => num ** 2
// console.log(pow2());

//console.log([1, 2, 3, 4, 5].map(pow2));
//console.log([1, 2, 3, 4, 5].filter((n) => (n %= 2)));

function sumAll(...all) {
    // let res = 0
    // for (let n of all) {
    //     res += n
    // }
    // return res
    return all.reduce((acc,n) => {
        return(acc += n)
    }, 10)
}

// console.log(sumAll(1, 2, 3));
// console.log(sumAll(1, 2, 3, 4, 5));

function createMamber(firstName) {
    return function(lastName) {
        console.log(firstName + '' + lastName);
    }
}

const logWithLastName = createMamber('John')
logWithLastName('Doe')
logWithLastName('Smith')