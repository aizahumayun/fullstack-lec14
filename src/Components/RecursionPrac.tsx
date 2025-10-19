import React from "react";

const RecursionPrac = () => {
  //recursive function
  const getFactorial = (n: number): number => {
    if (n == 0) return 1;
    return n * getFactorial(n - 1);
  };
  //create function in iterative way
  const mul = (x: number, y: number): number => {
    //declaree and initialize acumulater
    let result = 0;
    for (let i = 1; i <= y; i++) {
      result = result + x;
    }
    console.log(result);
    return result;
  };
  //now write the mul function in a recursive way
  const multiply = (a: number, b: number): number => {
    if (b == 1) return a;
    return a + multiply(a, b - 1);
  };
  //write the exponential function in a iterative way
  const exponential = (x: number, y: number): number => {
    //declaree and initialize acumulater
    let result = 1;
    for (let i = 1; i <= y; i++) {
      result = result * x;
    }
    console.log(result);
    return result;
  };
  //write the exponential function in a recursive way this type
  const powerOf = (x: number, y: number): number => {
    if (y == 1) return x;
    return x * powerOf(x, y - 1);
  };
  //write a function in a iterative way that prints the counting n times
  const print = (n: number): void => {
    for (let i = 1; i <= n; i++) {
      console.log(i);
    }
    return;
  };
  //write a function in a recursive way that prints the counting n times
  const printNoInRecursive = (n: number): void => {
    if (n == 0) return;
    printNoInRecursive(n - 1);
    console.log(n);
  };
  //write a function that return f(5) = 1+2+3+4+5 = 15 in a iterative way
  const addNNo = (n: number): number => {
    //declare and initialize acumulater
    let result = 0;

    for (let i = 1; i <= n; i++) {
      result = result + i;
    }
    console.log(result);
    return result;
  };
  //write a function that return f(5) = 1+2+3+4+5 = 15 in a recursive  way
  const addNNoRecursive = (n: number): number => {
    if (n == 1) return 1;
    return n + addNNoRecursive(n - 1);
  };
  //print the number from N to 1 in iterative way
  const printDec = (n: number): void => {
    for (let i = 10; i >= n; i--) {
      console.log(i);
    }
    return;
  };
  //print the number from N to 1 in iterative way
  const printNoDecInRecursive = (n: number): void => {
    if (n == 0) return;
    console.log(n);
    printNoDecInRecursive(n - 1);
  };
  //Sum of digits of a number in iterative way
  const sumDigitsIterative = (n: number): number => {
    let sum = 0
    for(let i = n; i >0; i = Math.floor(i/10)){
      sum += i % 10
    }
    console.log(sum)
    return sum
  }
  //Sum of digits of a number in recursive way
  const sumDigitsRecursive = (n:number): number => {
    if(n == 0) return 0
    return n% 10 + sumDigitsRecursive(Math.floor(n/10))
  }
  return (
    <div className="flex gap-4 flex-wrap">
      <button
        onClick={() => console.log(getFactorial(5))}
        className="bg-green-300 p-2"
      >
        click me
      </button>
      <button onClick={() => mul(2, 5)} className="bg-green-300 p-2">
        mul
      </button>
      <button
        onClick={() => console.log(multiply(3, 5))}
        className="bg-green-300 p-2"
      >
        multiply
      </button>
      <button onClick={() => exponential(2, 5)} className="bg-green-300 p-2">
        exponential
      </button>
      <button
        onClick={() => console.log(powerOf(2, 5))}
        className="bg-green-300 p-2"
      >
        Power Of
      </button>
      <button onClick={() => print(10)} className="bg-green-300 p-2">
        Print Counting
      </button>
      <button
        onClick={() => printNoInRecursive(10)}
        className="bg-green-300 p-2"
      >
        Print Counting in Recursive
      </button>
      <button onClick={() => addNNo(5)} className="bg-green-300 p-2">
        Add N numbers
      </button>
      <button
        onClick={() => console.log(addNNoRecursive(5))}
        className="bg-green-300 p-2"
      >
        Add N numbers in recursive
      </button>
      <button onClick={() => printDec(1)} className="bg-green-300 p-2">
        Des order No
      </button>
      <button
        onClick={() => printNoDecInRecursive(10)}
        className="bg-green-300 p-2"
      >
        dec No in Recursive
      </button>
      <button
        onClick={() => sumDigitsIterative(1234)}
        className="bg-green-300 p-2"
      >
        Sum of digits
      </button>
      <button
        onClick={() => console.log(sumDigitsRecursive(1234))}
        className="bg-green-300 p-2"
      >
        Sum digits Recursive
      </button>
    </div>
  );
};

export default RecursionPrac;
