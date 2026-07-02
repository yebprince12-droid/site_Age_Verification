let getUserAge = document.getElementById("getUserAge");
let showResult = document.getElementById("showResult");
let submitBtn = document.getElementById("submitBtn");
let age;

submitBtn.onclick = function () {
  age = getUserAge.value;
  age = Number(age);
  if (age >= 100) {
    showResult.textContent = `You are too old for this man!`;
  } else if (age >= 18) {
    showResult.textContent = `You are allowed to enter bro!`;
  } else if (age <= 0) {
    showResult.textContent = `Man stop lying how can a person be this old, are you growing backwards`;
  } else if (age < 18) {
    showResult.textContent = `You must be 18 to Enter this site!`;
  }
};
