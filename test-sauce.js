const { Builder } = require("selenium-webdriver");
const { expect } = require("chai");
require("chromedriver");

const LoginPage = require("../pages/LoginPage");
const ProductsPage = require("../pages/ProductsPage");

describe("Saucedemo Automation - Improve with Hooks", function () {
  let driver;
  let loginPage;
  let productsPage;

  // 🔹 Jalan 1x sebelum semua test
  before(async function () {
    driver = await new Builder().forBrowser("chrome").build();
    loginPage = new LoginPage(driver);
    productsPage = new ProductsPage(driver);
  });

  // 🔹 Jalan sebelum setiap test
  beforeEach(async function () {
    await driver.get("https://www.saucedemo.com/");
  });

  // 🔹 Test Case
  it("Sukses login dan sort produk A-Z", async function () {
    await loginPage.login("standard_user", "secret_sauce");

    const currentUrl = await driver.getCurrentUrl();
    expect(currentUrl).to.include("inventory");

    await productsPage.sortByNameAZ();
    const isSorted = await productsPage.verifySortedAZ();

    expect(isSorted).to.equal(true);
  });

  // 🔹 Jalan 1x setelah semua test
  after(async function () {
    await driver.quit();
  });
});
