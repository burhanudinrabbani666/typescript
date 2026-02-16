let userName: string; // Assigment Type
let userAge = 40; // TS known the type as initial value

function add(a: number, b: number) {
  return a + b;
}

const total = add(14, 20);
console.log(total);
console.log(total + 20);
