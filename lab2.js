// 1) Capitalize first letter of each word
function capitalizeWords(str) {
  let words = str.split(" ");
  let result = [];

  for (let i = 0; i < words.length; i++) {
    let word = words[i];
    result.push(word[0].toUpperCase() + word.slice(1));
  }

  return result.join(" ");
}

// 2) Merge two sorted arrays
function mergeSortedArrays(arr1, arr2) {
  let result = [];
  let i = 0,
    j = 0;

  while (i < arr1.length && j < arr2.length) {
    if (arr1[i] < arr2[j]) {
      result.push(arr1[i]);
      i++;
    } else {
      result.push(arr2[j]);
      j++;
    }
  }

  while (i < arr1.length) {
    result.push(arr1[i]);
    i++;
  }

  while (j < arr2.length) {
    result.push(arr2[j]);
    j++;
  }

  return result;
}

// 3) Sum of squares (using reduce)
function sumOfSquares(arr) {
  return arr.reduce((sum, num) => sum + num * num, 0);
}

// 4) Filter array (no built-in methods)
function filterArray(arr, callback) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    if (callback(arr[i])) {
      result.push(arr[i]);
    }
  }

  return result;
}

// 5) Map array (no built-in methods)
function mapArray(arr, callback) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    result.push(callback(arr[i]));
  }

  return result;
}

// 6) Reduce array (no built-in methods)
function reduceArray(arr, callback, initialValue) {
  let accumulator = initialValue;

  for (let i = 0; i < arr.length; i++) {
    accumulator = callback(accumulator, arr[i]);
  }

  return accumulator;
}

// 7) forEach array (no built-in methods)
function forEachArray(arr, callback) {
  for (let i = 0; i < arr.length; i++) {
    callback(arr[i]);
  }
}

// 8) Find max number
function findMax(arr) {
  return Math.max(...arr);
}

// 9) Merge two objects
function mergeObjects(obj1, obj2) {
  return { ...obj1, ...obj2 };
}

// 10) Invert object keys and values
function invertObject(obj) {
  let result = {};

  for (let key in obj) {
    result[obj[key]] = key;
  }

  return result;
}

// 11) Omit keys from object
function omitKeys(obj, keys) {
  let result = {};

  for (let key in obj) {
    if (!keys.includes(key)) {
      result[key] = obj[key];
    }
  }

  return result;
}

// 12) Pick specific keys from object
function pickKeys(obj, keys) {
  let result = {};

  for (let i = 0; i < keys.length; i++) {
    if (keys[i] in obj) {
      result[keys[i]] = obj[keys[i]];
    }
  }

  return result;
}

// 13) Reverse array
function reverseArray(arr) {
  let result = [];

  for (let i = arr.length - 1; i >= 0; i--) {
    result.push(arr[i]);
  }

  return result;
}

// 14) Count occurrences
function countOccurrences(arr, value) {
  let count = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === value) {
      count++;
    }
  }

  return count;
}
