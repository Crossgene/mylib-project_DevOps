const { expect } = require("chai");
const mylib = require("../mylib");

describe("mylib arithmetic operations", function () {

  before(function () {
    console.log(">>> Starting mylib test suite");
  });

  after(function () {
    console.log(">>> Finished mylib test suite");
  });

  it("add(a, b) should return sum", function () {
    expect(mylib.add(2, 3)).to.equal(5);
  });

  it("subtract(a, b) should return difference", function () {
    expect(mylib.subtract(7, 2)).to.equal(5);
  });

  it("multiply(a, b) should return product", function () {
    expect(mylib.multiply(3, 4)).to.equal(12);
  });

  it("divide(a, b) should return quotient for non-zero divisor", function () {
    expect(mylib.divide(10, 2)).to.equal(5);
  });

  it("divide(a, b) should throw when divisor is zero", function () {
    expect(() => mylib.divide(10, 0)).to.throw("ZeroDivisionError");
  });

});
