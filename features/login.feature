Feature: Login Functionality
Scenario: Successfull Login
Given User is on login page
When User enters valid username and valid password
And  User clicks on login button
Then User should be able to navigate the dashboard page