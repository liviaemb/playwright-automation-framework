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

  @negative @data-driven @regression
  Scenario Outline: Checkout validates mandatory customer fields
    Given the shopper is signed in with the standard demo account
    And the shopper has "Sauce Labs Backpack" in the cart
    When the shopper starts checkout
    And the shopper submits customer details "<firstName>" "<lastName>" "<postalCode>"
    Then the checkout should show "<error>"

    Examples:
      | firstName | lastName | postalCode | error                  |
      | empty     | Example  | 12345      | First Name is required |
      | Taylor    | empty    | 12345      | Last Name is required  |
      | Taylor    | Example  | empty      | Postal Code is required|

  Scenario: Checkout can be cancelled before customer information
    Given the shopper is signed in with the standard demo account
    And the shopper has "Sauce Labs Backpack" in the cart
    When the shopper starts checkout
    And the shopper cancels checkout
    Then the shopper should return to the cart
