// pages/PimPage.js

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
    // Simpan berhasil bila diarahkan ke halaman detail employee
    await this.page.waitForURL(/viewPersonalDetails/);
  }

  async gotoEmployeeList() {
    await this.page.goto('/web/index.php/pim/viewEmployeeList');
    await this.searchButton.waitFor({ state: 'visible' });
  }

  async searchByName(name) {
    await this.employeeNameInput.fill(name);

    // Dropdown autocomplete dapat menutupi tombol Search,
    // jadi ditutup lebih dulu dengan Escape
    await this.page.keyboard.press('Escape');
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