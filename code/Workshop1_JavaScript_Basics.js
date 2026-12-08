// Use two forward slashes for writing comments.

/* You can also use slashes and stars to write multi comment lines if
you like */

print ('Hello, World!')
// Code courtesy of Nick Clinton, Google.

// The first thing you do in any programming language:
print('Hello, World!'); // string

// Line comments start with two forward slashes. Like this line.

// Variables are used to store objects, and are defined using the keyword var.
var the_answer = 42; //number
var city = 'San Francisco';

print (city);
var population = 873965;
print (population);
print('The value for the population variable is:', population);
var cities = ['San Francisco', 'Los Angeles', 'New York',
'Atlanta'];
print (cities);
var cityData = {
    'city': 'San Francisco',
    'coordinates': [-122.4194, 37.7749],
    'population': 873965
};
print(cityData);
// Functions can be defined as a way to reuse code and make it easier to read
var my_hello_function = function(string) {
  return 'Hello ' + string + '!';
};
print(my_hello_function('world'));
var greet = function(name) {
    return 'Hello ' + name;
};
print(greet('World'));
print(greet('Readers'));

