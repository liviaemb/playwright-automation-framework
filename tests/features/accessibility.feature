@accessibility
Feature: Automated accessibility checks

  Scenario: Login form has no critical WCAG violations detected by axe
    Given the shopper opens the SauceDemo login page
    Then axe should detect no critical WCAG violations

  Scenario: Product catalog has no critical WCAG violations detected by axe
    Given the shopper is signed in with the standard demo account
    Then the product catalog should contain six items
    And axe should detect no critical WCAG violations
