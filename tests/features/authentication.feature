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

  @negative
  Scenario: Incorrect credentials are rejected
    Given the shopper opens the SauceDemo login page
    When the shopper signs in with invalid demo credentials
    Then the incorrect credentials error should be displayed

  @negative
  Scenario: Locked user cannot sign in
    Given the shopper opens the SauceDemo login page
    When the shopper signs in with the locked demo account
    Then the locked account error should be displayed

  @negative
  Scenario: Missing password is validated
    Given the shopper opens the SauceDemo login page
    When the shopper submits the login form without a password
    Then the missing password error should be displayed

  @positive
  Scenario: Signed-in user can log out
    Given the shopper is signed in with the standard demo account
    When the shopper logs out
    Then the shopper should return to the login page
