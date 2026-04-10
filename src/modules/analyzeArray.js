export default function analyzeArray(array) {
  let sum = 0;
  let length = array.length;
  let min = array[0];
  let max = array[0];

  for (let x of array) {
    if (x < min) { min = x }
    if (x > max) { max = x }
    sum += x;
  }

  let average;
  if (length === 0) {
    average = null;
    min = null;
    max = null;
  } else {
    average = sum / length
  }

  return {length, average, min, max};
}
