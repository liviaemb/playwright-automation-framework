@smoke @authentication
Feature: User authentication
  As a shopper using the public demonstration store
  I want to sign in with a valid demo account
  So that I can see the available products

  Scenario: Standard user can sign in and view the product catalog
    Given the shopper opens the SauceDemo login page
    When the shopper signs in with the standard demo account
    Then the product catalog should be visible
