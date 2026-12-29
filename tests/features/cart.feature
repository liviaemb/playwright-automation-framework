@cart
Feature: Shopping cart
  As a shopper
  I want to manage products in my cart
  So that I can review my purchase before checking out

  @smoke
  Scenario: Adding a product updates the cart badge
    Given the shopper is signed in with the standard demo account
    When the shopper adds the "Sauce Labs Backpack" product to the cart
    Then the cart badge should show 1 item

  Scenario: Multiple products appear in the cart
    Given the shopper is signed in with the standard demo account
    When the shopper adds the "Sauce Labs Backpack" product to the cart
    And the shopper adds the "Sauce Labs Bike Light" product to the cart
    And the shopper opens the cart
    Then the cart should contain 2 products
    And the cart should contain "Sauce Labs Backpack"
    And the cart should contain "Sauce Labs Bike Light"

  Scenario: Removing a product empties the cart
    Given the shopper is signed in with the standard demo account
    When the shopper adds the "Sauce Labs Backpack" product to the cart
    And the shopper opens the cart
    And the shopper removes "Sauce Labs Backpack" from the cart
    Then the cart should contain 0 products
    And the cart badge should be absent

  Scenario: Continue shopping returns to the catalog
    Given the shopper is signed in with the standard demo account
    When the shopper opens the cart
    And the shopper continues shopping
    Then the product catalog should be visible

  @data-driven @regression
  Scenario Outline: Shopper can add <product> to the cart
    Given the shopper is signed in with the standard demo account
    When the shopper adds the "<product>" product to the cart
    And the shopper opens the cart
    Then the cart should contain 1 product
    And the cart should contain "<product>"

    Examples:
      | product                 |
      | Sauce Labs Backpack     |
      | Sauce Labs Bike Light   |
      | Sauce Labs Bolt T-Shirt |

  @data-driven @regression
  Scenario Outline: Removing <removed> keeps <remaining> in the cart
    Given the shopper is signed in with the standard demo account
    When the shopper adds the "Sauce Labs Backpack" product to the cart
    And the shopper adds the "Sauce Labs Bike Light" product to the cart
    And the shopper opens the cart
    Then the cart should contain 2 products
    When the shopper removes "<removed>" from the cart
    Then the cart should contain 1 product
    And the cart should contain "<remaining>"
    And the cart badge should show 1 item

    Examples:
      | removed               | remaining             |
      | Sauce Labs Backpack   | Sauce Labs Bike Light |
      | Sauce Labs Bike Light | Sauce Labs Backpack   |
