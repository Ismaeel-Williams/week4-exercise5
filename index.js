// TODO: Create a multiline string using template literals 
let multilinestring = `lorem ipsum dolor sit amet, 
consectetur adipiscing
elit.`

// TODO: Create a function that uses template literals for HTML generation 
let templateLiteralHTML = (title, content) => {
  return `<h1>${title}</h1>
<p>${content}</p>`;
};

// TODO: Convert regular functions to arrow functions
function greet1(name) {
  return `Hello, ${name}!`;
}

const greet2 = (name) => `Hello, ${name}!`;

// TODO: Use arrow functions with array methods
let names = ['John', 'Angela', 'Dev', 'Matthew'];
names.forEach((name) => console.log(`Hello, ${name}!`));