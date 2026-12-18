# juice-shop-QA-security-testing

# Automated Quality and Security Testing of Web Applications in a CI/CD Pipeline

![E2E Tests](https://github.com/giwrgoss124-netizen/juice-shop-QA-security-testing/actions/workflows/e2e.yml/badge.svg)

**Αυτοματοποιημένος Έλεγχος Ποιότητας και Ασφάλειας Διαδικτυακών Εφαρμογών σε CI/CD Pipeline**

Department of Computer Engineering, University of West Attica (ΠΑΔΑ)
Author: Georgios Skouloufianakis
· Supervisor: Anargyros Tsadimas

## Overview
A framework for automated quality and security testing of web applications, integrated into a CI/CD pipeline, using [OWASP Juice Shop](https://github.com/juice-shop/juice-shop) as the target application.

## Tech stack
- **Target app:** OWASP Juice Shop (Docker)
- **E2E testing:** Playwright (JavaScript, Page Object Model)
- **DAST:** OWASP ZAP *(planned)*
- **CI/CD:** GitHub Actions *(planned)*

## Status
- [x] Juice Shop running in Docker
- [x] Playwright project with Page Object Model
- [x] E2E test scenarios
- [x] CI/CD pipeline (GitHub Actions) – E2E stage
- [ ] DAST with OWASP ZAP
- [ ] Deployment & runtime security
- [ ] Evaluation

## Run locally
Prerequisites: Docker, Node.js

```bash
docker run -d --name juice-shop -p 127.0.0.1:3000:3000 bkimminich/juice-shop
npm ci
npx playwright install
npx playwright test
```

## Project structure
```
pages/   Page Objects
tests/   E2E test scenarios
```