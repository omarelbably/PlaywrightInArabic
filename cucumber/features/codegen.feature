@login
Feature: login Feature

    Background: Open the website
        Given I open the base website
        Then assert that the username field is visible
@positive
    Scenario Outline: login with valid credentials
        When I click on the username field
        And I enter this username "<username>"
        Then Assert that the password field is visible
        When I click on the password field
        And I enter this password "secret_sauce"
        And I click on the login button
        Then Assert that the shopping cart icon is visible
        And Assert that the title contains "Products"
        When I click on the shopping cart
        Then Assert that the checkout button is visible
        When I click on the checkout button
        Then Assert that the first name field is visible
        Examples:
            | username      |
            | standard_user |
@negative
    Scenario Outline: login with invalid credentials
        When I click on the username field
        And I enter this username "<username>"
        Then Assert that the password field is visible
        When I click on the password field
        And I enter this password "secret_sauce"
        And I click on the login button
        Then Assert that the shopping cart icon is visible
        Examples:
            | username      |
            | omar          |