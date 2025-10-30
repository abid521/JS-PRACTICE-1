function printMyname(name, age) {
  console.log(`my name is ${name}`);
  console.log(`my age is ${age} years old `);
}

printMyname("Abid", 18);

let myName = (name, age) => {
  console.log(`my name is ${name}`);
  console.log(`my age is ${age} years old `);
};

myName("abid", 18);

function sum(a, b) {
  console.log(a + b);
}

sum(5, 6);

function sum2(a, b) {
  let sum = a + b;
  return sum;
}

let val = sum2(5, 5);

console.log(val);

function sum2(a, b) {
  return a + b;
}

let val = sum2(5, 5);

console.log(val);

let mul = (a, b) => {
  return a * b;
};

let result = mul(5, 5);

console.log(result);

function vovels(str) {
  let count = 0;
  for (let str1 of str) {
    if (
      str1 === "a" ||
      str1 === "e" ||
      str1 === "i" ||
      str1 === "o" ||
      str1 === "u"
    ) {
      count++;
    }
  }
  return count;
}

console.log(vovels("hello"));

function countVovels(str) {
  let count = 0;

  for (char of str) {
    if (
      char === "a" ||
      char === "e" ||
      char === "i" ||
      char === "o" ||
      char === "u"
    ) {
      count++;
    }
  }
  return count;
}

let result = countVovels("how are you brother");

console.log(result);

let countVovels = (str) => {
  let count = 0;
  for (char of str) {
    if (
      char === "a" ||
      char === "e" ||
      char === "i" ||
      char === "o" ||
      char === "u"
    ) {
      count++;
    }
  }
  return count;
};

let result = countVovels("abid");

console.log(result);

let arr = [1, 2, 3, 4];

arr.forEach((val, idx, arr) => {
  console.log(val, idx, arr);
});

let arr = [2, 3, 4, 5, 6, 7, 8, 9];

arr.forEach((val) => {
  console.log(val * val);
});

let num = [9, 8, 7];

let squares = (num) => {
  console.log(num * num);
};

num.forEach(squares);

let arr = [1, 2, 3, 4, 5, 6];

let newArr = arr.map((val) => {
  return val / 2;
});

console.log(arr);
console.log(newArr);

let arr = [99, 88, 44, 567, 58, 666, 753, 951, 753, 951, 753, 852, 4698, 1356];
let evenArr = arr.filter((val) => {
  return val > 1000;
});

console.log(arr);
console.log(evenArr);

let arr = [10, 2, 3];

let sub = arr.reduce((prev, curr) => {
  return prev - curr;
});

console.log(sub);

let arr2 = [1, 2, 3, 4];

let sum = arr2.reduce((prev, curr) => {
  return prev + curr;
});

console.log(sum);

let arr = [101, 2, 3];
let bigNo = arr.reduce((prev, curr) => {
  return prev > curr ? prev : curr;
});

console.log(bigNo);

let arr2 = [101, 2, 3];
let smallNo = arr.reduce((prev, curr) => {
  return prev < curr ? prev : curr;
});

console.log(smallNo);

let marks = [97, 64, 32, 49, 99, 96, 86];
let toppers = marks.filter((val) => {
  return val >= 90;
});

console.log(toppers);

let n = prompt("enter your num");

let arr = [];
for (let i = 1; i <= n; i++) {
  arr[i - 1] = i;
}
console.log(arr);

let sum = arr.reduce((prev, curr) => {
  return prev + curr;
});
console.log(`the sum is ${sum}`);

let product = arr.reduce((prev, curr) => {
  return prev * curr;
});

console.log(`the product is ${product}`);
