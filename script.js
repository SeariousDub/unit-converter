/*
1 metre = 3.281 feet
1 litre = 0.264 gallon
1 kilogram = 2.204 pound

1 foot = 0,304 metres
1 gallon = 3.785 litres
1 pound = 0,453 kilograms
*/

let inputEl = document.getElementById("input-el")
const convertBtn = document.getElementById("convert-btn")
const lengthCon = document.getElementById("metres-feet")
const volCon = document.getElementById("litres-gallons")
const massCon = document.getElementById("kilos-pounds")

const conversionRates = {
    metreToFeet: 3.281,
    litreToGallon: 0.264,
    kilogramToPound: 2.204,
}

convertBtn.addEventListener("click", function() {
    let value = Number(inputEl.value)

    let feet = (value * conversionRates.metreToFeet).toFixed(3)
    let metres = (value / conversionRates.metreToFeet).toFixed(3)

    let litres = (value / conversionRates.litreToGallon).toFixed(3)
    let gallons = (value * conversionRates.litreToGallon).toFixed(3)

    let pounds = (value * conversionRates.kilogramToPound).toFixed(3)
    let kilograms = (value / conversionRates.kilogramToPound).toFixed(3)

    lengthCon.textContent = `${value} metres = ${feet} feet | ${value} feet = ${metres} metres`
    volCon.textContent = `${value} litres = ${gallons} gallons | ${value} gallons = ${litres} litres`
    massCon.textContent = `${value} kilograms = ${pounds} pounds | ${value} pounds = ${kilograms} kilograms`
})