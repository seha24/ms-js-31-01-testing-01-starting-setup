// util.js

export const generateText = (name, age) => {
  // Returns output text
  return `${name} (${age} years old)`;
};

export const createElement = (type, text, className) => {
  // Creates a new HTML element and returns it
  const newElement = document.createElement(type);
  newElement.classList.add(className);
  newElement.textContent = text;
  return newElement;
};

export const validateInput = (text, notEmpty, isNumber) => {
  // Validate user input with two pre-defined rules
  if (!text) {
    return false;
  }
  if (notEmpty && text.trim().length === 0) {
    return false;
  }
  if (isNumber && isNaN(+text)) {
    // Note: I fixed a small bug here (+text === NaN doesn't work in JS)
    return false;
  }
  return true;
};

export const checkAndGenerate = (name, age) => {
  if (!validateInput(name, true, false) || !validateInput(age, false, true)) //
  {
    return false;
  }
  return generateText(name, age);
};
