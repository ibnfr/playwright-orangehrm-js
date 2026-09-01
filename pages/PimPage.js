const { expect } = require('@playwright/test');

class PimPage {
  constructor(page) {
    this.page = page;

    // Navigasi
    this.pimMenu = page.getByRole('link', { name: 'PIM' });
    this.addEmployeeTab = page.getByRole('link', { name: 'Add Employee' });
    this.employeeListTab = page.getByRole('link', { name: 'Employee List' });

    // Form Add Employee
    this.firstNameInput = page.getByPlaceholder('First Name');
    this.middleNameInput = page.getByPlaceholder('Middle Name');
    this.lastNameInput = page.getByPlaceholder('Last Name');
    this.saveButton = page.getByRole('button', { name: 'Save' });
    this.fieldErrors = page.locator('.oxd-input-field-error-message');

    // Employee List
    this.employeeNameInput = page
      .locator('.oxd-input-group')
      .filter({ hasText: 'Employee Name' })
      .getByRole('textbox');
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.resetButton = page.getByRole('button', { name: 'Reset' });

    this.recordsFound = page.locator('.orangehrm-horizontal-padding span');
    this.resultRows = page.locator('.oxd-table-card');
    // Pesan di area tabel berupa <span>, sedangkan toast berupa <p>
    this.noRecordsMessage = page.locator('span').filter({ hasText: 'No Records Found' });
    this.autocompleteDropdown = page.locator('.oxd-autocomplete-dropdown');
  }

  async gotoAddEmployee() {
    await this.page.goto('/web/index.php/pim/addEmployee');
    await this.saveButton.waitFor({ state: 'visible' });
  }

  async createEmployee(firstName, lastName) {
    await this.gotoAddEmployee();
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.saveButton.click();

    // expect().toHaveURL() hanya mem-polling URL, sedangkan waitForURL
    // ikut menunggu event "load" yang bisa menggantung di site demo.
    await expect(this.page).toHaveURL(/viewPersonalDetails/, { timeout: 45000 });
  }

  async gotoEmployeeList() {
    await this.page.goto('/web/index.php/pim/viewEmployeeList');
    await this.searchButton.waitFor({ state: 'visible' });
  }

  async searchByName(name) {
    await this.employeeNameInput.fill(name);

    // Pilih dari dropdown bila muncul. Escape tidak dipakai karena
    // pada komponen autocomplete dapat ikut mengosongkan input.
    const option = this.autocompleteDropdown.getByRole('option').first();
    await option.waitFor({ state: 'visible', timeout: 3000 }).catch(() => {});
    if (await option.isVisible()) {
      await option.click();
    } else {
      await this.employeeNameInput.blur();
    }

    // Pastikan nilai tidak hilang sebelum Search ditekan
    if ((await this.employeeNameInput.inputValue()).trim() === '') {
      await this.employeeNameInput.fill(name);
    }

    await this.searchButton.click();
  }

  async resetFilter() {
    await this.resetButton.click();
  }

  async getResultCount() {
    return this.resultRows.count();
  }
}

module.exports = { PimPage };