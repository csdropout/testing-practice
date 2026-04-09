import reverseString from "../modules/reverseString.js";

it("Reverse string", () => {
    expect(reverseString("tom")).toBe("mot");
})

it("Input not string", () => {
    expect(() => reverseString(1)).toThrow(TypeError)
})