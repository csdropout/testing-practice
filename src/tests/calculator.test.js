import calculator from "../modules/calculator.js";

it("Addition", () => {
    expect(calculator.add(1, 2)).toBe(3);
})

it("Subtraction", () => {
    expect(calculator.subtract(6, -12)).toBe(18);
})

it("Division", () => {
    expect(calculator.divide(3, 2)).toBeCloseTo(1.5);
})

it("Multiplication", () => {
    expect(calculator.multiply(2, 4)).toBe(8);
})