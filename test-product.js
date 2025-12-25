const { By } = require("selenium-webdriver");
const { Select } = require("selenium-webdriver/lib/select");

class ProductsPage {
  constructor(driver) {
    this.driver = driver;
    this.sortDropdown = By.className("product_sort_container");
    this.productNames = By.className("inventory_item_name");
  }

  async sortByNameAZ() {
    const dropdown = await this.driver.findElement(this.sortDropdown);
    const select = new Select(dropdown);
    await select.selectByVisibleText("Name (A to Z)");
  }

  async verifySortedAZ() {
    const elements = await this.driver.findElements(this.productNames);
    const actualNames = [];

    for (const el of elements) {
      actualNames.push(await el.getText());
    }

    const sortedNames = [...actualNames].sort();
    return JSON.stringify(actualNames) === JSON.stringify(sortedNames);
  }
}

module.exports = ProductsPage;