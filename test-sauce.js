const { Builder } = require("selenium-webdriver");
const { expect } = require("chai");
require("chromedriver");

const LoginPage = require("../pages/LoginPage");
const ProductsPage = require("../pages/ProductsPage");

describe("Saucedemo Automation Test", function () {
  let driver;

  before(async function () {
    driver = await new Builder().forBrowser("chrome").build();
    await driver.get("https://www.saucedemo.com/");
  });

  after(async function () {
    await driver.quit();
  });

  it("Login sukses dan sort produk A-Z", async function () {
    const loginPage = new LoginPage(driver);
    const productsPage = new ProductsPage(driver);

    await loginPage.login("standard_user", "secret_sauce");

    const url = await driver.getCurrentUrl();
    expect(url).to.include("inventory");

    await productsPage.sortByNameAZ();
    const isSorted = await productsPage.verifySortedAZ();

    expect(isSorted).to.equal(true);
  });
});