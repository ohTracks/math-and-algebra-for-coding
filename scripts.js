function day1() {
    const number = Number(document.getElementById("dayOneInput").value); // get input value

    const result1 = number >= -10; // return true or false
    const result2 = Math.abs(number); // distance to 0
    // display results
    document.getElementById("absResult1").textContent = result1;
    document.getElementById("absResult2").textContent = result2;
}

function dayTwo() {
    let balance = Number(document.getElementById("initialBalance").value);

    balance = balance - 35
    balance = balance + 20
    balance = balance -(-10);

    document.getElementById("day2Result").textContent = `Balance = $${balance}`
}

function dayThree() {
    let boxes = Number(document.getElementById("boxes").value);
    let itemsByBoxes = Number(document.getElementById("itemsByBoxes").value);
    let total = boxes * itemsByBoxes;

    document.getElementById("day3Result").textContent = total;

}