# Project Requirements & Context — Swag Labs Smoke Test Framework

## 1. Project Context & Application Overview
* **Application Name:** Swag Labs (SauceDemo) — an e-commerce demo web application (`https://www.saucedemo.com/`).
* **What We Are Doing:** Automating the critical end-to-end **Smoke Test Suite** (Login → Product Selection → Cart Management → Checkout Validation → Order Completion) using **Playwright** and **JavaScript**.
* **Goal:** Provide a fast, simple, beginner-friendly smoke test suite inside a **single test file (`smoke.spec.js`)** that can be executed with one command locally or inside a **CI/CD pipeline** (e.g., Jenkins, GitHub Actions) to confirm core application health after every build or deployment.
* **Design Pattern:** Page Object Model (POM) — separates UI locators and actions from test logic so the code stays clean, reusable, and easy to maintain.

---

## 2. Framework Structure & File Responsibilities

```text
├── config/
│   ├── credentials.json      # Stores login credentials (username & password)
│   └── testData.json         # Stores app URL, product names, and customer checkout data
├── pages/
│   ├── LoginPage.js          # Locators & methods for Login page (enter credentials, verify URL/title, click login)
│   ├── ProductPage.js        # Locators & methods for Product/Inventory page (list check, count, add to cart)
│   ├── CartPage.js           # Locators & methods for Cart page (verify count/item, remove item, continue/checkout)
│   └── CheckoutPage.js       # Locators & methods for Checkout pages (step one, validation error, overview, complete)
├── tests/
│   └── smoke.spec.js         # Single Smoke Test Suite combining all 5 critical flows using describe + beforeEach
├── utilis/
│   └── testHelper.js         # Reusable helper functions (e.g., loginAsStandardUser) to avoid repeating login steps
├── playwright.config.js      # Playwright runner configuration (browsers, base URL, timeouts, reporters)
├── package.json              # Project dependencies and npm shortcut scripts (e.g., npm run test:smoke)
└── requirements.md           # This file — documents project context, data config, and test requirements
