let count = 0;

const countNum = document.getElementById("count");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");

increaseBtn.addEventListener("click", function () {
  count++;
  countNum.textContent = count;
});

decreaseBtn.addEventListener("click", function () {
  if (count > 0) {
    count--;
    countNum.textContent = count;
  }
});

resetBtn.addEventListener("click", function () {
  count = 0;
  countNum.textContent = count;
});
