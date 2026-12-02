/*
  Ejercicio 04 - Conversor de temperaturas
  Dos arrow functions: celsiusAFahrenheit y fahrenheitACelsius.
  F = (C × 9 / 5) + 32 ; C = (F - 32) × 5 / 9
*/

const celsiusAFahrenheit = (celsius) => (celsius * 9 / 5) + 32;

const fahrenheitACelsius = (fahrenheit) => (fahrenheit - 32) * 5 / 9;

console.log(`0 °C = ${celsiusAFahrenheit(0)} °F`);
console.log(`25 °C = ${celsiusAFahrenheit(25)} °F`);
console.log(`100 °C = ${celsiusAFahrenheit(100)} °F`);
console.log(`32 °F = ${fahrenheitACelsius(32)} °C`);
console.log(`212 °F = ${fahrenheitACelsius(212)} °C`);
