@checkout
Feature: Checkout
  As a shopper
  I want a validated checkout flow
  So that I can complete a demonstration purchase

  @smoke @positive
  Scenario: Checkout finishes with valid customer information
    Given the shopper is signed in with the standard demo account
    And the shopper has "Sauce Labs Backpack" in the cart
    When the shopper starts checkout
    And the shopper enters fictional customer details
    And the shopper continues to the order overview
    Then the order overview should contain "Sauce Labs Backpack"
    When the shopper finishes the checkout
    Then the checkout confirmation should appear

  @negative
  Scenario: First name is required at checkout
    Given the shopper is signed in with the standard demo account
    And the shopper has "Sauce Labs Backpack" in the cart
    When the shopper starts checkout
    And the shopper continues with empty customer information
    Then the checkout should show "First Name is required"

  @negative
  Scenario: Last name is required at checkout
    Given the shopper is signed in with the standard demo account
    And the shopper has "Sauce Labs Backpack" in the cart
    When the shopper starts checkout
    And the shopper enters details without last name
    Then the checkout should show "Last Name is required"

  @negative
  Scenario: Postal code is required at checkout
    Given the shopper is signed in with the standard demo account
    And the shopper has "Sauce Labs Backpack" in the cart
    When the shopper starts checkout
    And the shopper enters details without postal code
    Then the checkout should show "Postal Code is required"

  Scenario: Checkout can be cancelled before customer information
    Given the shopper is signed in with the standard demo account
    And the shopper has "Sauce Labs Backpack" in the cart
    When the shopper starts checkout
    And the shopper cancels checkout
    Then the shopper should return to the cart
