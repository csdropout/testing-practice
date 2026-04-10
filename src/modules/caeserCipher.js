export default function caeserCipher(string, shiftFactor) {
  const shift = shiftFactor % 26;
  console.log(shift);
  let cipherString = "";
  for (let i = 0; i < string.length; i++) {
    if (!/^[A-Za-z]+$/.test(string[i])) {
      cipherString += string[i];
      continue;
    }
    let code = string.charCodeAt(i);
    let shiftedCode = code + shift;
    if (97 <= code && code <= 122) {
      if (shiftedCode > 122) {
        shiftedCode = 96 + (shiftedCode - 122);
      } else if (shiftedCode < 97) {
        shiftedCode = 123 - (97 - shiftedCode);
      }
    } else if (65 <= code && code <= 90) {
      if (shiftedCode > 90) {
        shiftedCode = 64 + (shiftedCode - 90);
      } else if (shiftedCode < 65) {
        shiftedCode = 91 - (65 - shiftedCode);
      }
    }
    let char = String.fromCharCode(shiftedCode);
    cipherString += char;
  }
  return cipherString;
}
