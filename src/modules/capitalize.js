export default function capitalize(string) {
    if (typeof string !== "string") {
        return null;
    }
    let firstChar = string.charAt(0).toUpperCase();
    let capitalized = firstChar.concat(string.slice(1));
    return capitalized;
}