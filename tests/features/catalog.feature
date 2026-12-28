@catalog
Feature: Product catalog
  As an authenticated shopper
  I want to browse and sort the product catalog
  So that I can find suitable items

  @smoke
  Scenario: Standard catalog displays six products
    Given the shopper is signed in with the standard demo account
    Then the product catalog should contain six items

  @sorting
  Scenario: Sort products by name ascending
    Given the shopper is signed in with the standard demo account
    When the shopper selects the "Name (A to Z)" sorting option
    Then the products should be sorted by name ascending

  @sorting
  Scenario: Sort products by name descending
    Given the shopper is signed in with the standard demo account
    When the shopper selects the "Name (Z to A)" sorting option
    Then the products should be sorted by name descending

  @sorting
  Scenario: Sort products by price ascending
    Given the shopper is signed in with the standard demo account
    When the shopper selects the "Price (low to high)" sorting option
    Then the products should be sorted by price ascending

  @sorting
  Scenario: Sort products by price descending
    Given the shopper is signed in with the standard demo account
    When the shopper selects the "Price (high to low)" sorting option
    Then the products should be sorted by price descending

  @details @data-driven @regression
  Scenario Outline: Shopper can view product details for catalog items
    Given the shopper is signed in with the standard demo account
    When the shopper opens the "<product>" product
    Then the "<product>" product details should be visible

    Examples:
      | product                   |
      | Sauce Labs Backpack       |
      | Sauce Labs Bike Light     |
      | Sauce Labs Bolt T-Shirt   |

  @details
  Scenario: Shopper can return from product details
    Given the shopper is signed in with the standard demo account
    When the shopper opens the "Sauce Labs Backpack" product
    And the shopper returns to the product catalog
    Then the product catalog should be visible
