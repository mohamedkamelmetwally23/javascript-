function type(val) {
  return typeof val;
}
//////////////////////////////////////////
function sum(num1, num2) {
  return num1 + num2;
}
function sub(num1, num2) {
  return num1 - num2;
}
function multi(num1, num2) {
  return num1 * num2;
}
function divis(num1, num2) {
  return num1 / num2;
}
//////////////////////////////////////////

function isNanValue(value) {
  return Number.isNaN(value);
}
//////////////////////////////////////////

function cheekEven(num) {
  if (num % 2 === 0) {
    return true;
  } else return false;
}
//////////////////////////////////////////

function concat(value1, value2) {
  return `${value1} ${value2}`;
}
//////////////////////////////////////////

function upercase(value) {
  if (typeof value !== String) {
    return " it is number not string";
  }
  return value.toUpperCase();
}
//////////////////////////////////////////

function stringIndex(str, index) {
  return str[index];
}
//////////////////////////////////////////

function greet(name) {
  return `Hello ${name}`;
}
//////////////////////////////////////////

function checkValue(val) {
  return val == null;
}
//////////////////////////////////////////

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
//////////////////////////////////////////

function checknumber(number) {
  if (number == 0) {
    return "zero";
  } else if (number > 0) {
    return "postive";
  } else {
    return "navtive";
  }
}
//////////////////////////////////////////
function safeEval(expression) {
  try {
    const result = Function('"use strict";return (' + expression + ")")();

    return result;
  } catch (error) {
    return "Error: " + error.message;
  }
}
