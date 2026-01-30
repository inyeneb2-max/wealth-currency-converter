const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const getBtn = document.querySelector("form button");
const amount = document.querySelector(".amount input");
const exchangeRateTxt = document.querySelector(".exchange-rate");
const dropList = document.querySelectorAll("form select"); // Moved up for clarity

// 1. Populate Dropdowns AND Add Change Listeners
for (let i = 0; i < dropList.length; i++) {
  for (let currency_code in country_list) {
    let selected =
      i == 0
        ? currency_code == "USD"
          ? "selected"
          : ""
        : currency_code == "NGN"
          ? "selected"
          : "";
    let optionTag = `<option value="${currency_code}" ${selected}>${currency_code}</option>`;
    dropList[i].insertAdjacentHTML("beforeend", optionTag);
  }

  // THIS WAS MISSING: Listen for changes to update the flag
  dropList[i].addEventListener("change", (e) => {
    loadFlag(e.target);
  });
}

// 2. The Flag Loading Logic
function loadFlag(element) {
  for (let code in country_list) {
    if (code == element.value) {
      let imgTag = element.parentElement.querySelector("img");
      let countryCode = country_list[code];
      imgTag.src = `https://flagcdn.com/w40/${countryCode.toLowerCase()}.png`;
    }
  }
}

// 3. Fetching rates from API
async function getExchangeRate() {
  let amountVal = amount.value;
  if (amountVal == "" || amountVal == "0") {
    amount.value = "1";
    amountVal = 1;
  }
  exchangeRateTxt.innerText = "Getting rate...";

  // NOTE: Make sure to replace YOUR_API_KEY with your actual key!
  let url = `https://v6.exchangerate-api.com/v6/f430529006c9bda34c03aeaa/latest/${fromCurr.value}`;

  try {
    let response = await fetch(url);
    let result = await response.json();
    let exchangeRate = result.conversion_rates[toCurr.value];
    let totalRate = (amountVal * exchangeRate).toFixed(2);
    exchangeRateTxt.innerText = `${amountVal} ${fromCurr.value} = ${totalRate} ${toCurr.value}`;
  } catch (error) {
    exchangeRateTxt.innerText = "Error: API limit reached or invalid key";
  }
}

getBtn.addEventListener("click", (e) => {
  e.preventDefault();
  getExchangeRate();
});

window.addEventListener("load", () => {
  getExchangeRate();
});
