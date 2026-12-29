@authentication
Feature: User authentication
  As a shopper using the public demonstration store
  I want clear sign-in behavior and errors
  So that I can enter the store securely

  @smoke @positive
  Scenario: Standard user can sign in and view the product catalog
    Given the shopper opens the SauceDemo login page
    When the shopper signs in with the standard demo account
    Then the product catalog should be visible

  @negative @data-driven @regression
  Scenario Outline: Login rejects account <account> with password mode <passwordMode>
    Given the shopper opens the SauceDemo login page
    When the shopper signs in with account "<account>" and password mode "<passwordMode>"
    Then the login form should display "<error>"

    Examples:
      | account  | passwordMode | error                              |
      | empty    | valid        | Username is required               |
      | standard | empty        | Password is required               |
      | standard | incorrect    | Username and password do not match |
      | invalid  | invalid      | Username and password do not match |

  @negative
  Scenario: Locked user cannot sign in
    Given the shopper opens the SauceDemo login page
    When the shopper signs in with the locked demo account
    Then the locked account error should be displayed

  @positive
  Scenario: Signed-in user can log out
    Given the shopper is signed in with the standard demo account
    When the shopper logs out
    Then the shopper should return to the login page
