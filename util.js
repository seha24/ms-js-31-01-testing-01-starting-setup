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
  // Check if it's actually missing (null/undefined)
  if (text === null || text === undefined) {
    return false;
  }
  // Check for empty string if required
  if (notEmpty && text.trim().length === 0) {
    return false;
  }
  // Check if it's a valid number if required
  if (isNumber && (text === '' || isNaN(+text))) {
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
