const base_url = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@2024-03-06/v1/currencies/eur.json";

const dropdownMenu = document.querySelectorAll(".toAndFromContainer select")
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
msg.innerText = "1 EUR = 89.93449162 INR";

for(let select of dropdownMenu) {
    for(let currCode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;
        if(select.name === "from" && currCode === "EUR") {
            newOption.selected = "selected";
        }
        if(select.name === "to" && currCode === "INR") {
            newOption.selected = "selected";
        }
        select.append(newOption);
    }

    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    });
}

const updateFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
};

async function fetchRates () {
    const result = await fetch(base_url);
    const data = await result.json();
    rates = data.eur;
}

fetchRates();

function convertCurrency(amount, from, to) {
    if (from === to) return amount;

    if (from === "EUR") {
        return amount * rates[to.toLowerCase()];
    }

    if (to === "EUR") {
        return amount / rates[from.toLowerCase()];
    }

    return (amount / rates[from.toLowerCase()]) * rates[to.toLowerCase()];
    }

btn.addEventListener("click", (evt) => {
    evt.preventDefault();
    let amount = document.querySelector(".inputAmount");
    let amtVal = amount.value;
    let from = fromCurr.value;
    let to = toCurr.value;
    if (!amtVal || amtVal <= 0) {
        msg.innerText = "Please enter a valid amount";
        return;
    }

    let result = convertCurrency(amtVal, from, to);
    msg.innerText = `${amtVal} ${from} = ${result.toFixed(8)} ${to}`;
})

document.querySelector("#exchangeIcon").addEventListener("click", () => {
  let temp = fromCurr.value;
  fromCurr.value = toCurr.value;
  toCurr.value = temp;

  updateFlag(fromCurr);
  updateFlag(toCurr);
});