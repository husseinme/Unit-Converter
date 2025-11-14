const unitInput = document.getElementById("unit-input");
const convertBtn = document.getElementById("convert-btn");
const lengthInfo = document.getElementById("length-info");
const volumeInfo = document.getElementById("volume-info");
const massInfo = document.getElementById("mass-info");
let inputValue = "";

convertBtn.addEventListener("click", () => {
  getInput();
  unitInput.value = "";
});

function getInput() {
  inputValue = unitInput.value;
  if (inputValue === "") {
    console.log("No Input");
    return; 
  } 
  updateInfo(inputValue); 
}

function updateInfo() {
  convertLength(inputValue); 
  convertVolume(inputValue);
  convertMass(inputValue);
}

function convertLength(num) {

  const feet = num * 3.281;
  const meters = num / 3.281;

  lengthInfo.innerText = `${num} meters = ${feet.toFixed(3)} feet | ${num} feet = ${meters.toFixed(3)} meters`;
}
function convertVolume(num) {

  const gallons = num / 3.785;
  const liters = num * 3.785;

  volumeInfo.innerText = `${num} liters = ${gallons.toFixed(3)} gallons | ${num} gallons = ${liters.toFixed(3)} liters`;
}
function convertMass(num) {

  const kilograms = num / 2.205;
  const pounds = num * 2.205;

  massInfo.innerText = `${num} kilograms = ${pounds.toFixed(3)} pounds | ${num} pounds = ${kilograms.toFixed(3)} kilograms`;
}