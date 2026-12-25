function day1() {
  const number1 = Number(document.getElementById("dayOneInput").value); // get input value

  const result1 = number1 >= -10; // return true or false
  const result2 = Math.abs(number1); // distance to 0
  // display results
  document.getElementById("absResult1").textContent = result1;
  document.getElementById("absResult2").textContent = result2;
}

function dayTwo() {
  let balance = Number(document.getElementById("initialBalance").value);

  balance = balance - 35;
  balance = balance + 20;
  balance = balance - -10;

  document.getElementById("day2Result").textContent = `Balance = $${balance}`;
}

function dayThree() {
  let boxes = Number(document.getElementById("boxes").value);
  let itemsByBoxes = Number(document.getElementById("itemsByBoxes").value);
  let total = boxes * itemsByBoxes;

  document.getElementById("day3Result").textContent = total;
}

function dayFour() {
  let number2 = Number(document.getElementById("day4Input").value);
  let result;

  if (number2 % 2 !== 0) {
    result = "Impar";
    document.getElementById("day4Result").textContent = result;
  } else {
    result = "Par";
    document.getElementById("day4Result").textContent = result;
  }
}

function dayFive() {
  const inPar = document.getElementById("inParentheses").value;
  const outPar = document.getElementById("outParentheses").value;

  const expression = `(${inPar}) ${outPar}`;

  const result = eval(expression);

  document.getElementById("day5Result").textContent =
    `${expression} = ${result}`;

  console.log(expression);
  console.log(result);
}
