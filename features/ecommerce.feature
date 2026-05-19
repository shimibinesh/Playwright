Feature: ecommerce application

   @regression
   Scenario: login to a ecommerce application to order products to the cart
   Given the username "standard_user" and password "secret_sauce" and click on the login button
   When the dashboard is displayed and the product "Sauce Labs Backpack" is added to the cart
   Then the mycart is displayed and click on the checkout button
   When the shipping details are entered and the continue button is clicked
   Then the summary of mycart is displayed
   When the finish button is clicked
   Then the order is placed and the message-Thank you for your order is displayed
   
   @validation
   Scenario:Login Verification
   Given the username "<username>" and password "<password>" click on the login button 
   Then verify error message is displayed
   
   Examples:
       |username    |password    | 
       |standarduser|secret_sauce| 
       |standard    |secret_sauce| 
   
   

    