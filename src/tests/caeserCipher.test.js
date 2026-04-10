import caeserCipher from "../modules/caeserCipher.js";

it("Shift uppercase letters", () => {
    expect(caeserCipher("ABC", 1)).toBe("BCD");
})

it("Shift lowercase letters", () => {
    expect(caeserCipher("efg", 3)).toBe("hij");
})

it("Negative shift factor", () => {
    expect(caeserCipher("tuv", -3)).toBe("qrs");
})

it("Wrapping from z to a", () => {
    expect(caeserCipher("xyz", 3)).toBe("abc");
})

it("Wrapping from Z to A", () => {
    expect(caeserCipher("XYZ", 3)).toBe("ABC");
})

it("Wrapping from a to z", () => {
    expect(caeserCipher("abc", -4)).toBe("wxy");
})

it("Wrapping from A to Z", () => {
    expect(caeserCipher("ABC", -4)).toBe("WXY");
})

it("Punctuation, spaces, non-alphabetical characters", () => {
    expect(caeserCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
})