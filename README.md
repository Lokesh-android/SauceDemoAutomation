# SauceDemo Automation Framework

## Project Overview

This project is an end-to-end test automation framework developed using **Playwright with JavaScript** to automate the SauceDemo web application.

The framework follows the **Page Object Model (POM)** design pattern to maintain reusable, scalable, and maintainable test scripts. It is designed to validate critical application functionalities and improve testing efficiency.

**Application URL:** https://www.saucedemo.com/

## Technology Stack

- **Automation Tool:** Playwright
- **Programming Language:** JavaScript
- **Runtime Environment:** Node.js
- **Design Pattern:** Page Object Model (POM)
- **Test Runner:** Playwright Test
- **Version Control:** Git and GitHub
- **CI/CD:** GitHub Actions

## Key Features

- End-to-end web application testing.
- Page Object Model implementation.
- Reusable page classes and test methods.
- Automated execution of test scenarios.
- Test execution across supported browsers.
- HTML test reports.
- GitHub Actions workflow integration.

## Project Structure

```text
SauceDemoAutomation/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── data/
│
├── pages/
│
├── tests/
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.js
└── README.md
```

## Test Scenarios

The framework covers the following application modules:

### 1. Login Module
- Verify login with valid credentials.
- Verify login with invalid credentials.
- Validate error messages for incorrect login details.
- Verify login functionality with empty fields.

### 2. Product / Inventory Module
- Verify successful navigation to the inventory page.
- Validate product details.
- Verify product sorting functionality.
- Validate Add to Cart functionality.

### 3. Shopping Cart Module
- Verify products are added to the shopping cart.
- Validate product details in the cart.
- Verify product removal functionality.
- Verify navigation between inventory and cart pages.

### 4. Checkout Module
- Verify checkout functionality.
- Validate customer information fields.
- Verify order summary.
- Validate successful order completion.

*Note: The scenarios listed above should reflect the test cases currently implemented in the framework.*

## Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- Visual Studio Code
- Git

## Installation and Setup

**1. Clone the repository**

```bash
git clone https://github.com/Lokesh-android/SauceDemoAutomation.git
```

**2. Navigate to the project directory**

```bash
cd SauceDemoAutomation
```

**3. Install dependencies**

```bash
npm install
```

**4. Install Playwright browsers**

```bash
npx playwright install
```

## Test Execution

**Run all test cases**

```bash
npx playwright test
```

**Run tests in headed mode**

```bash
npx playwright test --headed
```

**Run tests in debug mode**

```bash
npx playwright test --debug
```

**Run tests in Chromium**

```bash
npx playwright test --project=chromium
```

**View the HTML report**

```bash
npx playwright show-report
```

## Test Reports

Playwright generates test execution reports that help identify:

- Passed test cases.
- Failed test cases.
- Execution time.
- Error details.
- Screenshots and traces, when configured.

The HTML report can be viewed using:

```bash
npx playwright show-report
```

## CI/CD Integration

The project includes a GitHub Actions workflow for running Playwright automation tests through a CI/CD pipeline.

The workflow is configured in:

```text
.github/workflows/playwright.yml
```

It can be used to execute automated tests through GitHub Actions, subject to the workflow configuration.

## Version Control

Git is used to manage source code changes, and GitHub is used to maintain the project repository.

**GitHub Repository:**  
https://github.com/Lokesh-android/SauceDemoAutomation

