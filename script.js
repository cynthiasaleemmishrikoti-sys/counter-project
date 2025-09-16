let count = 0; // Initial number

function increase() {
  count++;
  document.getElementById("number").innerText = count;
}

function decrease() {
  count--;
  document.getElementById("number").innerText = count;
}
