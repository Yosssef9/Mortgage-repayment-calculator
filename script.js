let form = document.querySelector("form");
let MortgageAmountInput = document.querySelector(".MortgageAmount input");
let MortgageTermInput = document.querySelector(".MortgageTerm input");
let InterestRateInput = document.querySelector(".InterestRate input");
let radioBtnErrorMsg = document.querySelector("#radioBtnErrorMsg");
let numberInputs = document.querySelectorAll(`input[type="number"]`);
let radioInputs = document.querySelectorAll(`input[type="radio"]`);
let inputTags = document.querySelectorAll(`.inputTag`);

form.addEventListener("submit", (e) => {
  e.preventDefault();

  let isValid = true;
  numberInputs.forEach((input) => {
    let errorMsg = input.closest("div").nextElementSibling;

    if (input.value.trim() == "") {
      inputTags.forEach((tag) => {
        tag.style.color = "hsl(0, 0%, 100%)";
        tag.style.backgroundColor = "red";
      });
      errorMsg.style.display = "inline";
      isValid = false;
    } else {
      errorMsg.style.display = "none";
    }
  });
  let checkedRadio = [...radioInputs].find((input) => input.checked);
  if (!checkedRadio) {
    radioBtnErrorMsg.style.display = "inline";
    isValid = false;
  } else {
    radioBtnErrorMsg.style.display = "none";
  }

  if (isValid) {
    let calculateMortgageResults = calculateMortgage(
      MortgageAmountInput.value,
      InterestRateInput.value,
      MortgageTermInput.value,
      checkedRadio.dataset.type
    );
    console.log(calculateMortgageResults);
    let results = document.querySelector(".results");
    results.classList.add("active");
    if (checkedRadio.dataset.type == "Repayment") {
      results.innerHTML = `
        <div class="main-text">
          <h1>Your results</h1>
          <p>
            Your results are shown below based on the information you provided.
            To adjust the results, edit the form and click “calculate
            repayments” again.
          </p>
        </div>

        <div class="resultsContainer">
          <div class="resultCard">
            <p>Your Monthly Repayments</p>
            <div class="monthlyRepayments">$1${calculateMortgageResults.monthly.toFixed(
              2
            )}</div>
            <div class="line"></div>
            <p>Total you'll repay over the term</p>
            <div class="totalRepayOverTheTerm">$${calculateMortgageResults.total.toFixed(
              2
            )}</div>
          </div>
        </div>
    `;
    } else {
      results.innerHTML = `
        <div class="main-text">
          <h1>Your results</h1>
          <p>
            Your results are shown below based on the information you provided.
            To adjust the results, edit the form and click “calculate
            repayments” again.
          </p>
        </div>

        <div class="resultsContainer">
          <div class="resultCard">
            <p>Your Monthly Repayments</p>
            <div class="monthlyRepayments">$1${calculateMortgageResults.monthly.toFixed(
              2
            )}</div>
            
          </div>
        </div>
    `;
    }

    // console.log(MortgageAmountInput.value);
    // console.log(MortgageTermInput.value);
    // console.log(InterestRateInput.value);
    // console.log(checkedRadio.dataset.type);
  }
});

function calculateMortgage(amount, annualRate, years, type) {
  amount = parseFloat(amount);
  annualRate = parseFloat(annualRate);
  years = parseFloat(years);
  const monthlyRate = annualRate / 100 / 12;
  const numberOfPayments = years * 12;

  if (type === "Repayment") {
    // Repayment calculation
    const monthly =
      (amount * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments))) /
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

    const total = monthly * numberOfPayments;
    return { monthly, total };
  }

  if (type === "InterestOnly") {
    // Interest-only calculation
    const monthly = amount * monthlyRate;

    return { monthly };
  }
}

// Example usage:
// console.log(calculateMortgage(300000, 0.0525, 25, "repayment"));
// // { monthly: 1797.74..., total: 539322.94... }

// console.log(calculateMortgage(300000, 0.0525, 25, "interestOnly"));
// { monthly: 1312.50, totalInterest: 393750, totalWithPrincipal: 693750 }

let clearAll = document.querySelector("#clearAll");

clearAll.addEventListener("click", (e) => {
  e.preventDefault();
  let results = document.querySelector(".results");
  results.classList.remove("active");
  numberInputs.forEach((input) => {
    input.value = "";
  });
  let checkedRadio = [...radioInputs].find((input) => input.checked);
  if (checkedRadio) {
    checkedRadio.checked = false;
  }
  results.innerHTML = `
     <img src="./assets/images/illustration-empty.svg" alt="" />
        <h1>Results shown here</h1>
        <p>
          Complete the form and click “calculate repayments” to see what your
          monthly repayments would be.
        </p>
    `;
});
