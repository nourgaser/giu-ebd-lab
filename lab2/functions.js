function square(a) {
    return a * a;
}

// Arrow function
const square2 = a => a * a;

const applyOperation = (n, doOperation) => {
    return doOperation(n);
}

console.log(applyOperation(5, square));
console.log(applyOperation(5, x => x + 10));
console.log(applyOperation(5, function (x) { return x / 10 }));
