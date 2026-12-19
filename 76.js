const pipe = (...fns) => (initialVal) => fns.reduce((val, fn) => fn(val), initialVal);

const add5 = x => x + 5;
const double = x => x * 2;
console.log(pipe(add5, double)(10)); // (10 + 5) * 2 = 30
