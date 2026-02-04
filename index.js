function convertToCelsius(f) {
  return (f - 32) / 1.8;
}
// below is just checking my function is correct.
console.log(convertToCelsius(85));

function describeTemperature(f) {
  const c = convertToCelsius(f);

  let description = "";

  if (c < 0) {
    description = "very cold";
  } else if (c < 20) {
    description = "cold";
  } else if (c < 30) {
    description = "warm";
  } else if (c < 40) {
    description = "hot";
  } else {
    description = "very hot";
  }

  return `${f}°F is ${c}°C. The temperature is ${description}.`;
}

// below is just checking my function is correct.
console.log(describeTemperature(45));

const f = prompt("Please provide temperature in °F");
const description = describeTemperature(f);
alert(description);
