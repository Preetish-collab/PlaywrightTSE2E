 Feature: Employee Management
Scenario: Add Employee with Login Details
Given user is logged into OrangeHRM application
When  user navigates to PIM module
And  user clicks on Add Employee button
And  user enters employee details
And  user uploads employee photo
And user enables Create Login Details option
And user enters login credentials
And user clicks on Save button
Then employee should be added successfully
And user enters employee personal details

Scenario: Search Employee By Employee ID
Given user is logged into OrangeHRM application
When  user navigates to PIM module
And  user clicks on Add Employee button
And  user enters employee details
And  user uploads employee photo
And user enables Create Login Details option
And user enters login credentials
And user clicks on Save button
Then employee should be added successfully
When user searches employee using employee id
Then employee record should be displayed in search result
