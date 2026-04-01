// Import currencycodes from ./currencycode.js
import { currencyCountryCodes } from "./currencycode.js";

// UI
let currencySelects = document.querySelectorAll(".row select"),
  inputcurrency = document.getElementById("amount"),
  result = document.getElementById("output");

// looping currencyCountryCodes keys and it will plug in select elements
const entries = Object.entries(currencyCountryCodes);

console.log(entries);

for (let i = 0; i < entries.length; i++) {
  currencySelects[0].innerHTML += `<option value="${entries[i][0]}">${entries[i][0]}</option>`;
  currencySelects[1].innerHTML += `<option value="${entries[i][0]}">${entries[i][0]}</option>`;
  console.log(entries[i][0]);
}

// async function showdata() {
//   const host = "api.frankfurter.app";
//   let input_currency_val = inputcurrency.value;
//   let apikey = 'b7aa97b8ebd638772380cf06';
//   let urlapi = `https://v6.exchangerate-api.com/${apikey}/latest/USD`;
//   const response = await fetchData(urlapi);
// //   result.value = Object.values(response.rates)[0];
// console.log(response);

// }

document.getElementById("btn").addEventListener("click", convertCurrency);

// function fetchData(url) {
//   return new Promise((resolve, reject) => {
//     fetch(url)
//       .then((res) => resolve(res.json()))
//       .catch((err) => reject(err));
//   });
// }

// showdata();


// Function to fetch and populate currency dropdown menus
// async function fetchCurrencies() {
//   const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
//   const data = await response.json();
//   const currencies = Object.keys(data.rates);
//   const selectFrom = document.getElementById('from');
//   const selectTo = document.getElementById('to');

//   currencies.forEach(currency => {
//       selectFrom.innerHTML += <option value="${currency}">${currency}</option>;
//       selectTo.innerHTML += <option value="${currency}">${currency}</option>;
//   });
// }

// Function to convert currency based on selected currencies and amount
async function convertCurrency() {
  const amount_val = parseFloat(inputcurrency.value);
  const fromCurrency = document.getElementById('from').value;
  const toCurrency = document.getElementById('to').value;

  const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${fromCurrency}`);
  const data = await response.json();
  const rate = data.rates[toCurrency];

  if (amount_val === '') {
    alert('Please enter an amount'); // Show an alert
    // Or update result.value with a custom message
    // result.value = 'Please enter an amount';
  } else if (fromCurrency === toCurrency) {
    alert("Cannot convert to the same currency");
  } else if (!rate) {
    alert("Could not find that currency, please try again.");
  } else {
    const convertedAmount = amount_val * rate;
    result.value = `${amount_val} ${fromCurrency} = ${convertedAmount.toFixed(2)} ${toCurrency}`;
  }
}
