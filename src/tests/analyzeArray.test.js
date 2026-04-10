import analyzeArray from "../modules/analyzeArray.js";

it("Returns average of array", () => {
  expect(analyzeArray([1, 2, 3]).average).toBeCloseTo(2);
});

it("Retuns length of array", () => {
  expect(analyzeArray([2, 5, 7, 10, 0, -1]).length).toBe(6);
});

it("Returns min of array", () => {
  expect(analyzeArray([-1, 0, 100, 21, -10, 0]).min).toBe(-10);
});

it("Return max of array", () => {
  expect(analyzeArray([-1, 0, 100, 21, -10, 0]).max).toBe(100);
});

it("Returns object", () => {
  expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
    average: 4,
    min: 1,
    max: 8,
    length: 6,
  });
});

it("Fields of object are null if input array is empty", () => {
  expect(analyzeArray([])).toEqual({
    average: null,
    min: null,
    max: null,
    length: 0,
  });
});