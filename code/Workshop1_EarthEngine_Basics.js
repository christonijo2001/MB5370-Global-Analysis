var a = 1;
var b = 2;
print (a)
var result = a + b
print (result, 'javascript way')
var result = ee.Number(a).add(b);
print (result, 'Earth Engine way');
var yearList = ee.List.sequence(1980, 2020, 5);
print(yearList);
