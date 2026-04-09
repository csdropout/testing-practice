export default function reverseString(string) {
    if (typeof string !== "string") {
        throw new TypeError("Input must be of type of string");
    }
    let reversedString = "";
    for (let i = string.length - 1; i >= 0; i--) {
        reversedString += string[i];
    }
    return reversedString;
}