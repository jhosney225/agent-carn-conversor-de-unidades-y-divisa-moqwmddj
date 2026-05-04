```javascript
// Conversor de Unidades y Divisas
// Archivo: index.js
// Ejecutar con: node index.js

const readline = require('readline');

// Tasas de cambio (actualizadas a 2024)
const exchangeRates = {
  USD: 1.0,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 149.50,
  MXN: 17.05,
  ARS: 835.00,
  BRL: 4.97,
  CAD: 1.36,
  CHF: 0.88,
  CNY: 7.24,
  INR: 83.12,
  AUD: 1.52,
};

// Conversiones de unidades (a unidad base)
const unitConversions = {
  length: {
    base: 'meter',
    units: {
      meter: 1,
      kilometer: 1000,
      centimeter: 0.01,
      millimeter: 0.001,
      mile: 1609.34,
      yard: 0.9144,
      foot: 0.3048,
      inch: 0.0254,
    },
  },
  weight: {
    base: 'kilogram',
    units: {
      kilogram: 1,
      gram: 0.001,
      milligram: 0.000001,
      pound: 0.453592,
      ounce: 0.0283495,
      ton: 1000,
    },
  },
  temperature: {
    base: 'celsius',
    units: {
      celsius: true,
      fahrenheit: true,
      kelvin: true,
    },
  },
  volume: {
    base: 'liter',
    units: {
      liter: 1,
      milliliter: 0.001,
      gallon: 3.78541,
      pint: 0.473176,
      cup: 0.236588,
      tablespoon: 0.0147868,
      teaspoon: 0.00492892,
    },
  },
};

// Funciones de conversión
function convertLength(value, fromUnit, toUnit) {
  const meters = value * unitConversions.length.units[fromUnit.toLowerCase()];
  return meters / unitConversions.length.units[toUnit.toLowerCase()];
}

function convertWeight(value, fromUnit, toUnit) {
  const kilograms = value * unitConversions.weight.units[fromUnit.toLowerCase()];
  return kilograms / unitConversions.weight.units[toUnit.toLowerCase()];
}

function convertVolume(value, fromUnit, toUnit) {
  const liters = value * unitConversions.volume.units[fromUnit.toLowerCase()];
  return liters / unitConversions.volume.units[toUnit.toLowerCase()];
}

function convertTemperature(value, fromUnit, toUnit) {
  fromUnit = fromUnit.toLowerCase();
  toUnit = toUnit.toLowerCase();

  let celsius;

  // Convertir a Celsius primero
  if (fromUnit === 'celsius') {
    celsius = value;
  } else if (fromUnit === 'fahrenheit') {
    celsius = ((value - 32) * 5) / 9;
  } else if (fromUnit === 'kelvin') {
    celsius = value - 273.15;
  }

  // Convertir de Celsius a destino
  if (toUnit === 'celsius') {
    return celsius;
  } else if (toUnit === 'fahrenheit') {
    return (celsius * 9) / 5 + 32;
  } else if (toUnit === 'kelvin') {
    return celsius + 273.15;
  }
}

function convertCurrency(value, fromCurrency, toCurrency) {
  fromCurrency = fromCurrency.toUpperCase();
  toCurrency = toCurrency.toUpperCase();

  if (!exchangeRates[fromCurrency] || !exchangeRates[toCurrency]) {
    throw new Error('Moneda no soportada');
  }

  const usd = value / exchangeRates[fromCurrency];
  return usd * exchangeRates[toCurrency];
}

// Interfaz de usuario
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function showMenu() {
  console.log('\n=== CONVERSOR DE UNIDADES Y DIVISAS ===');
  console.log('1. Convertir Longitud');
  console.log('2. Convertir Peso');
  console.log('3. Convertir Volumen');
  console.log('4. Convertir Temperatura');
  console.log('5. Convertir Moneda');
  console.log('6. Ver Tasas de Cambio');
  console.log('7. Salir');
  console.log('=====================================\n');
}

function showLengthUnits() {
  console.log('\nUnidades de Longitud disponibles:');
  console.log(Object.keys(unitConversions.length.units).join(', '));
}

function showWeightUnits() {
  console.log('\nUnidades de Peso disponibles:');
  console.log(Object.keys(unitConversions.weight.units).join(', '));
}

function showVolumeUnits() {
  console.log('\nUnidades de Volumen disponibles:');
  console.log(Object.keys(unitConversions.volume.units).join(', '));
}

function showTemperatureUnits() {
  console.log('\nUnidades de Temperatura disponibles:');
  console.log(Object.keys(unitConversions.temperature.units).join(', '));
}

function showCurrencies() {
  console.log('\nMonedas disponibles:');
  console.log(Object.keys(exchangeRates