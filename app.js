var num1 = 10;
var num2 = 20;

var sum = num1 + num2;

document.write("The sum of " + num1 + " and " + num2 + " is: " + sum + "<br>");

  var subtraction = num1 - num2;
    document.write("Subtraction: " + num1 + " - " + num2 + " = " + subtraction + "<br>");

    // Multiplication
    var multiplication = num1 * num2;
    document.write("Multiplication: " + num1 + " × " + num2 + " = " + multiplication + "<br>");

    // Division
    var division = num1 / num2;
    document.write("Division: " + num1 + " ÷ " + num2 + " = " + division + "<br>");

    // Modulus
    var modulus = num1 % num2;
    document.write("Modulus: " + num1 + " % " + num2 + " = " + modulus + "<br>");

     // a. Declare a variable
    var num;

    // b. Show value after declaration
    document.write("Value after variable declaration is: " + num + "<br>");

    // c. Initialize the variable
    num = 3;

    // d. Show initial value
    document.write("Initial value: " + num + "<br>");

    // e. Increment the variable
    num++;

    // f. Show value after increment
    document.write("Value after increment is: " + num + "<br>");

    // g. Add 7 to the variable
    num = num + 7;

    // h. Show value after addition
    document.write("Value after addition is: " + num + "<br>");

    // i. Decrement the variable
    num--;

    // j. Show value after decrement
    document.write("Value after decrement is: " + num + "<br>");

    // k. Show remainder after dividing by 3
    var remainder = num % 3;
    document.write("The remainder is: " + remainder + "<br><br>");




    var ticketPrice = 600;

    var buyingTickets = 5;

    var totalCost = ticketPrice * buyingTickets;

document.write("total cost to buy " + buyingTickets + "tickets to a movie is " + totalCost + " PKR<br><br>")


 // Ask user for a number
    var num = prompt("Enter a number to display its table:");

    // Display table
    for (var i = 1; i <= 10; i++) {
        document.write(num + " x " + i + " = " + (num * i) + "<br>");
    }


    var celsiusTemp = 25;
    var fahrenheitTemp = 70;
    var cToF = (celsiusTemp * 9/5) + 32;
    var fToC = (fahrenheitTemp - 32) * 5/9;
    document.write("<br>" + celsiusTemp + "°C is " + cToF + "°F<br>");
    document.write(fahrenheitTemp + "°F is " + fToC + "°C<br><br>");


    var item1Price = 650;
    var item2Price = 100;
    var item1Quantity = 3;
    var item2Quantity = 7;
    var shippingCharges = 100;
    var totalCost = (item1Price * item1Quantity) + (item2Price * item2Quantity) + shippingCharges;
    document.write("Price of item 1 is " + item1Price + "<br>");
    document.write("Quantity of item 1 is " + item1Quantity + "<br>");
    document.write("Price of item 2 is " + item2Price + "<br>");
    document.write("Quantity of item 2 is " + item2Quantity + "<br>");
    document.write("Shipping Charges " + shippingCharges + "<br><br>");
    document.write("Total cost of your order is " + totalCost + " PKR<br><br>");



    var totalMarks = 980;
    var marksObtained = 804;
    var percentage = (marksObtained / totalMarks) * 100;
    document.write("Total Marks: " + totalMarks + "<br>");
    document.write("Marks Obtained: " + marksObtained + "<br>");
    document.write("Percentage: " + percentage + "%<br><br>");


    var usdToPkr = 104.80;
    var sarToPkr = 28;
    var usdAmount = 10;
    var sarAmount = 25;
    var totalCurrencyInPkr = (usdAmount * usdToPkr) + (sarAmount * sarToPkr);
    document.write("Total Currency in PKR: " + totalCurrencyInPkr + " PKR<br><br>");


    var number = 10;
    var result = ((number + 5) * 10) / 2;
    document.write("Result after arithmetic operations: " + result + "<br><br>");


    var currentYear = 2025;
    var birthYear = 2001;
    var age = currentYear - birthYear;
    document.write("Current Year: " + currentYear + "<br>");
    document.write("Birth Year: " + birthYear + "<br>");
    document.write("Your Age: " + age + "<br><br>");



    
