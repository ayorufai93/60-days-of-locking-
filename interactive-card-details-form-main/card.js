const form = document.querySelector('.form-container');
const thankYou = document.querySelector('.thank');
const confirmBtn = document.querySelector('.confirm-btn');

console.log(form);
console.log(thankYou);
console.log(confirmBtn);

//error messages
const cardName = document.querySelector("#ch");
const cardNumber = document.querySelector("#cn");

const monthInput = document.querySelector(".date-inputs input:first-child");
const yearInput = document.querySelector(".date-inputs input:last-child");

const cvcInput = document.querySelector(".cvc-input");

const numberError = document.querySelector(".number-error");
const dateError = document.querySelector(".date-error");
const cvcError = document.querySelector(".cvc-error");

confirmBtn.addEventListener("click", function (e) {
  e.preventDefault();

  let isValid = true;

  // CARD NUMBER
  if (cardNumber.value.trim() === "") {
    numberError.style.display = "block";
    numberError.textContent = "Can't be blank";
    isValid = false;

  } else if (!/^\d+$/.test(cardNumber.value)) {
    numberError.style.display = "block";
    numberError.textContent = "Wrong format, numbers only";
    isValid = false;

  } else {
    numberError.style.display = "none";
  }

  // DATE
  if (
    monthInput.value.trim() === "" ||
    yearInput.value.trim() === ""
  ) {
    dateError.style.display = "block";
    isValid = false;

  } else {
    dateError.style.display = "none";
  }

  // CVC
  if (cvcInput.value.trim() === "") {
    cvcError.style.display = "block";
    isValid = false;

  } else {
    cvcError.style.display = "none";
  }

  // ONLY SHOW THANK YOU IF VALID
  if (isValid === true) {
    form.style.display = "none";
    thankYou.style.display = "flex";
  }
});





