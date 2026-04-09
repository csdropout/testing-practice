import capitalize from "../modules/capitalize.js";

it("Capitalize first letter of a string", () => {
    expect(capitalize("yes some string")).toBe("Yes some string");
})

it("Work on string with nonalphabetic first character", () => {
    expect(capitalize("1two3")).toBe("1two3");
})

it("non string input", () => {
    expect(capitalize(12)).toBeNull();
})

it("string length 1", () => {
    expect(capitalize("h")).toBe("H");
})