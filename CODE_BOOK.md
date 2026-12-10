# JS Code Book

## ARRAY

### arrayAverage.js

```javascript
// arrayAverage.js

// array of numbers we want to find the average of
let ourNumbers = [
    4, 875, 23, 543, 12
];

//----//

// function to calculate the average of array elements
function arrayAverage(whichArray)
{
    // initialize total to 0
    let total = 0;

    // loop through each element in the array
    for (let i = 0; i < whichArray.length; i++)
    {
        // add current element to total
        total += whichArray[i];
    }

    // calculate average by dividing total by number of elements
    let average = total / whichArray.length;

    // return the average in case we need it elsewhere
    return average;
}

//----//

// call the function and pass our array
console.log(arrayAverage(ourNumbers));

//----//

/*
291.4
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### arrayMax.js

```javascript
// arrayMax.js

// array of numbers we want to find the maximum of
let ourNumbers = [
    4, 875, 23, 543, 12
];

//----//

// function to find the largest number in an array
function arrayMax(whichArray)
{
    // assume the first element is the largest
    let max = whichArray[0];

    // loop through the array to compare each element
    for (let i = 1; i < whichArray.length; i++)
    {
        if (whichArray[i] > max)
        {
            // update max if current element is larger
            max = whichArray[i];
        }
    }

    // return the largest number
    return max;
}

//----//

// call the function and pass our array
console.log(arrayMax(ourNumbers));

//----//

/*
875
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### arrayMin.js

```javascript
// arrayMin.js

// array of numbers we want to find the minimum of
let ourNumbers = [
    4, 875, 23, 543, 12
];

//----//

// function to find the smallest number in an array
function arrayMin(whichArray)
{
    // assume the first element is the smallest
    let min = whichArray[0];

    // loop through the array to compare each element
    for (let i = 1; i < whichArray.length; i++)
    {
        if (whichArray[i] < min)
        {
            // update min if current element is smaller
            min = whichArray[i];
        }
    }

    // return the smallest number
    return min;
}

//----//

// call the function and pass our array
console.log(arrayMin(ourNumbers));

//----//

/*
4
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### arrayProduct.js

```javascript
// arrayProduct.js

// array of numbers we want to find the product of
let ourNumbers = [
    4, 875, 23, 543, 12
];

//----//

// function to multiply all numbers in an array
function arrayProduct(whichArray)
{
    // start with 1 since multiplying by 1 doesn't change value
    let product = 1;

    // loop through the array and multiply each element
    for (let i = 0; i < whichArray.length; i++)
    {
        // multiply current element with product
        product *= whichArray[i];
    }

    // return the product
    return product;
}

//----//

// call the function and pass our array
console.log(arrayProduct(ourNumbers));

//----//

/*
524538000
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### arrayPushLimit.js

```javascript
// arrayPushLimit.js

function arrayPushLimit(whichArray, newItem, maxLimit)
{
    // add new item
    whichArray.push(newItem);

    // check limit
    if (whichArray.length > maxLimit) 
    {
        // remove the oldest
        whichArray.shift();
    }

    // return the updated list
    return whichArray;
}

//----//

// example:

let myJournal = ["Msg 1", "Msg 2", "Msg 3"];

myJournal = arrayPushLimit(myJournal, "Msg 4", 3);

console.log(myJournal); 

//----//

/*
// ["Msg 2", "Msg 3", "Msg 4"]

Queue Function (Add and Limit)
This function adds a new item to an array, but ensures the array never gets bigger than a specific limit (e.g., 3 items).
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

### arrayReverse.js

```javascript
// arrayReverse.js

// uses the built-in reverse() function for efficiency and simplicity

// define an array of numbers
let numbers = [1, 2, 3, 4, 5];

// function to reverse an array using the built-in methods
function arrayReverse(whichArray)
{
    // .slice() creates a shallow copy of the array
    // .reverse() then reverses the copy, leaving the original array unchanged
    let reversedArray = whichArray.slice().reverse();

    // return the reversed array
    return reversedArray;
}

//----//

// call the function and print the reversed array
console.log(arrayReverse(numbers));

//----//

/*
[5, 4, 3, 2, 1]
*/

// print the original array to show it is unchanged
console.log(numbers);

/*
[1, 2, 3, 4, 5]
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### arrayReverseManual.js

```javascript
// arrayReverseManual.js

// teaches reversing an array manually using a traditional for loop

// define an array of numbers
let ourNumbers = [
    4, 875, 23, 543, 12
];

// function to reverse an array manually
function arrayReverseManual(whichArray)
{
    // create a new empty array to store the reversed elements
    let reversedArray = [];

    // loop from the last element to the first element of the input array
    for (let i = whichArray.length - 1; i >= 0; i--)
    {
        // push the current element into the reversed array
        reversedArray.push(whichArray[i]);
    }

    // return the reversed array
    return reversedArray;
}

//----//

// call the function and print the reversed array
console.log(arrayReverseManual(ourNumbers));

//----//

/*
[12, 543, 23, 875, 4]
*/

// original array remains unchanged
console.log(ourNumbers);

/*
[4, 875, 23, 543, 12]
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### arrayShowAllValues.js

```javascript
// arrayShowAllValues.js

let people = [
    {
        name: "Jane",
        date: "2024-05-01 10:00:00"
    },

    {
        name: "Jennifer",
        date: "2023-03-12 15:30:00"
    },

    {
        name: "Tabitha",
        date: "2024-05-09 08:45:00"
    },

    {
        name: "Ariana",
        date: "2025-02-01 12:00:00"
    }
];

//----//

function arrayShowAllValues(whichArray)
{
    let valuesArray = [];

    // iterate over each object in the array
    for (let i = 0; i < whichArray.length; i++)
    {
        // get the current object
        let theObject = whichArray[i];

        // iterate over each value in the object
        let values = Object.values(theObject);

        for (let j = 0; j < values.length; j++)
        {
            valuesArray.push(values[j]);
        }
    }

    return valuesArray;
}

//----//

arrayShowAllValues(people);

//----//

/*
Array(8) [ "Jane", "2024-05-01 10:00:00", "Jennifer", "2023-03-12 15:30:00", "Tabitha", "2024-05-09 08:45:00", "Ariana", "2025-02-01 12:00:00" ]
​
0: "Jane"
​
1: "2024-05-01 10:00:00"
​
2: "Jennifer"
​
3: "2023-03-12 15:30:00"
​
4: "Tabitha"
​
5: "2024-05-09 08:45:00"
​
6: "Ariana"
​
7: "2025-02-01 12:00:00"
​
length: 8
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

### arrayShowKeys.js

```javascript
// arrayShowKeys.js

let people = [
    {
        name: "Jane",
        date: "2024-05-01 10:00:00"
    },

    {
        name: "Jennifer",
        date: "2023-03-12 15:30:00"
    },

    {
        name: "Tabitha",
        date: "2024-05-09 08:45:00"
    },

    {
        name: "Ariana",
        date: "2025-02-01 12:00:00"
    }
];

//----//

function arrayShowKeys(whichArray)
{
    if (whichArray.length === 0)
    {
        return [];
    }

    return Object.keys(whichArray[0]);
}

//----//

console.log(arrayShowKeys(people)); 

//----//

/*
["name", "date"]
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

### arrayShowValues.js

```javascript
// arrayShowValues.js

let people = [
    {
        name: "Jane",
        date: "2024-05-01 10:00:00"
    },

    {
        name: "Jennifer",
        date: "2023-03-12 15:30:00"
    },

    {
        name: "Tabitha",
        date: "2024-05-09 08:45:00"
    },

    {
        name: "Ariana",
        date: "2025-02-01 12:00:00"
    }
];

//----//

function arrayShowValues(whichArray, whichEntry)
{
    if (whichArray.length === 0)
    {
        return [];
    }

    return Object.values(whichArray[whichEntry]);
}

//----//

console.log(arrayShowValues(people, 0)); 

//----//

/*
Array [ "Jane", "2024-05-01 10:00:00" ]
​
0: "Jane"
​
1: "2024-05-01 10:00:00"
​
length: 2
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

### arraySort.js

```javascript
// arraySort.js

// sorts an array of numbers in whichDirection or descending order based on the whichDirection parameter

// define a sample array of numbers
let numbers = [4, 875, 23, 543, 12];

// function to sort an array in either whichDirection or descending order
function arraySort(whichArray, whichDirection)
{
    // .slice() creates a shallow copy so the original array is not modified
    // .sort() sorts the array
    let sortedArray = whichArray.slice().sort(function(a, b)
    {
        // if whichDirection is true, subtract a from b for numerical whichDirection sort
        // if whichDirection is false, subtract b from a for numerical descending sort
        if (whichDirection)
        {
            // if whichDirection is true, sort in ascending order
            // subtract a from b: negative result keeps a before b, positive swaps a and b
            return a - b;
        }
        else
        {
            // if whichDirection is false, sort in descending order
            // subtract b from a: negative result keeps b before a, positive swaps b and a
            return b - a;
        }
    });

    // return the sorted array
    return sortedArray;
}

//----//

// call the function with whichDirection order
console.log(arraySort(numbers, true));

//----//

/*
[4, 12, 23, 543, 875]
*/

//----//

// call the function with descending order
console.log(arraySort(numbers, false));

//----//

/*
[875, 543, 23, 12, 4]
*/

//----//

// print the original array to show it is unchanged
console.log(numbers);

//----//

/*
[4, 875, 23, 543, 12]
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### arraySortAscending.js

```javascript
// arraySortAscending.js

// define an array of numbers
let numbers = [4, 875, 23, 543, 12];

// sorts an array in ascending order
function arraySortAscending(whichArray)
{
    whichArray.sort(function(a, b)
    {
        // subtracts b from a to determine order: negative means a before b, positive means b before a, zero means no change
        return a - b;
    });
    return whichArray;
}

//----//

// print the sorted array
console.log(arraySortAscending(numbers));

//----//

/*
Array(5) [ 4, 12, 23, 543, 875 ]

sorts an array of numbers in ascending order (smallest to largest)
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### arraySortCopyAscendingSlice.js

```javascript
// arraySortCopyAscendingSlice.js

// sorts an array of numbers in ascending order (smallest to largest)

// define an array of numbers
let numbers = [4, 875, 23, 543, 12];

// function to sort an array in ascending order
function arraySortCopyAscendingSlice(whichArray)
{
    // .slice() creates a shallow copy so the original array is not modified
    // .sort() sorts the array
    // function(a, b) { return a - b; } ensures numerical ascending sort
    let sortedArray = whichArray.slice().sort(function(a, b)
    {
        // subtracts b from a to determine order: negative means a before b, positive means b before a, zero means no change
        return a - b;
    });

    // return the sorted array
    return sortedArray;
}

//----//

// call the function and print the sorted array
console.log(arraySortCopyAscendingSlice(numbers));

//----//

/*
[4, 12, 23, 543, 875]
*/

//----//

// print the original array to show it is unchanged
console.log(numbers);

//----//

/*
[4, 875, 23, 543, 12]
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### arraySortCopyAscendingSpread.js

```javascript
// arraySortCopyAscending.js

function arraySortCopyAscending(whichArray) 
{
    // create a copy so we don't mutate original data
    let copy = [...whichArray]; 

    let result = copy.sort(function(a, b)
    {
        return a - b;
    });

    return result;
}

//----//

// example:

let levels = [100, 5, 20, 1];

let sorted = arraySortCopyAscending(levels); 

console.log(sorted); 

//----//

/*
Array(4) [ 1, 5, 20, 100 ]
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

### arraySortCopyDescendingSlice.js

```javascript
// arraySortCopyDescendingSlice.js

// sorts an array of numbers in descending order (largest to smallest)

// define an array of numbers
let numbers = [4, 875, 23, 543, 12];

// function to sort an array in descending order
function arraySortCopyDescendingSlice(whichArray)
{
    // .slice() creates a shallow copy so the original array is not modified
    // .sort() sorts the array
    // function(a, b) { return b - a; } ensures numerical descending sort
    let sortedArray = whichArray.slice().sort(function(a, b)
    {
        // subtracts a from b to determine order: negative means b before a, positive means a before b, zero means no change
        return b - a;
    });

    // return the sorted array
    return sortedArray;
}

//----//

// call the function and print the sorted array
console.log(arraySortDescending(numbers));

//----//

/*
[875, 543, 23, 12, 4]
*/

//----//

// print the original array to show it is unchanged
console.log(numbers);

//----//

/*
[4, 875, 23, 543, 12]
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### arraySortCopyDescendingSpread.js

```javascript
// arraySortCopyDescendingSpread.js

function arraySortCopyDescendingSpread(whichArray) 
{
    // create a copy so we don't mutate original data
    let copy = [...whichArray]; 

    let result = copy.sort(function(a, b)
    {
        return b - a;
    });

    return result;
}

//----//

// example:

let levels = [1, 100, 75, 20, 5];

let sorted = arraySortCopyDescendingSpread(levels); 

console.log(sorted); 

//----//

/*
Array(5) [ 100, 75, 20, 5, 1 ]
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

### arraySortDescending.js

```javascript
// arraySortDescending.js

// sorts an array of numbers in descending order (largest to smallest)

// define an array of numbers
let numbers = [4, 875, 23, 543, 12];

// sorts an array in descending order
function arraySortDescending(whichArray)
{
    // .slice() creates a shallow copy so the original array is not modified
    // .sort() sorts the array
    let sortedArray = whichArray.slice().sort(function(a, b)
    {
        return b - a;
    });

    // return the sorted array
    return sortedArray;
}

//----//

// print the sorted array
console.log(arraySortDescending(numbers));

//----//

/*
Array(5) [ 875, 543, 23, 12, 4 ]
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### arraySum.js

```javascript
// arraySum.js

// array of numbers we want to sum
let ourNumbers = [
    4, 875, 23, 543, 12
];

//----//

// function to calculate the sum of all elements in an array
function arraySum(whichArray)
{
    // initialize total to 0
    let total = 0;

    // loop through each element in the array
    for (let i = 0; i < whichArray.length; i++)
    {
        // add current element to total
        total += whichArray[i];
    }

    // return the sum in case we need it elsewhere
    return total;
}

//----//

// call the function and pass our array
console.log(arraySum(ourNumbers));

//----//

/*
1457
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### arrayUnique.js

```javascript
// arrayUnique.js

// define an array with some duplicate numbers
let numbers = [4, 23, 12, 4, 875, 12, 543];

// function to return a new array with duplicates removed
function arrayUnique(whichArray)
{
    // create a new empty array to store unique values
    let uniqueArray = [];

    // loop through each element in the input array
    for (let i = 0; i < whichArray.length; i++)
    {
        // check if the current element is already in the uniqueArray
        if (uniqueArray.indexOf(whichArray[i]) === -1)
        {
            // if not found, push it into uniqueArray
            uniqueArray.push(whichArray[i]);
        }
        // if found, do nothing (skip duplicates)
    }

    // return the array containing only unique elements
    return uniqueArray;
}

//----//

// call the function and print the result
console.log(arrayUnique(numbers));

//----//

/*
[4, 23, 12, 875, 543]
*/

//----//

// print the original array to show it is unchanged
console.log(numbers);

//----//

/*
[4, 23, 12, 4, 875, 12, 543]
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### isInArray.js

```javascript
// isInArray.js

// array of numbers we want to search through
let ourNumbers = [
    4, 875, 23, 543, 12
];

//----//

function isInArray(whichArray)
{
    // number we are looking for
    let numberToFind = 875;

    // check if the array includes the number
    if (whichArray.includes(numberToFind))
    {
        // returns true if number is found
        return true;
    }
    else
    {
        // returns false if number is not found
        return false;
    }
}

//----//

// call the function and pass our array
console.log(isInArray(ourNumbers));

//----//

/*
true
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### randomArrayElement.js

```javascript
// randomArrayElement.js

//----//

// array of items we want to pick from randomly
let ourNumbers = [
    4, 875, 23, 543, 12
];

//----//

// function to get a random element from an array
function randomArrayElement(whichArray)
{
    // get a random index from 0 to array length - 1
    let randomIndex = Math.floor(Math.random() * whichArray.length);

    // pick the element at the random index
    let randomElement = whichArray[randomIndex];

    // print the randomly selected element
    console.log('Random element chosen: ' + randomElement);

    // return the element in case we want to use it elsewhere
    return randomElement;
}

//----//

// call the function and pass our array
console.log(randomArrayElement(ourNumbers));

//----//

/*
543
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### shuffleArray.js

```javascript
// shuffleArray.js

// array of items we want to shuffle
let ourNumbers = [
    4, 875, 23, 543, 12
];

//----//

// function to shuffle an array randomly
function shuffleArray(whichArray)
{
    // loop backwards through the array
    for (let i = whichArray.length - 1; i > 0; i--)
    {
        // pick a random index from 0 to i
        let j = Math.floor(Math.random() * (i + 1));

        // swap elements at i and j
        let temp = whichArray[i];
        whichArray[i] = whichArray[j];
        whichArray[j] = temp;
    }

    // return the shuffled array
    return whichArray;
}

//----//

// call the function and pass our array
console.log(shuffleArray(ourNumbers));

//----//

/*
Array(5) [ 23, 4, 543, 12, 875 ]
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

## CONVERT

### ARRAY

#### convertToBooleans.js

```javascript
// convertToBooleans.js

function convertToBooleans(binaryList) 
{
    let result = binaryList.map(function(num)
    {
        if (num === 1)
        {
            return true;
        }
        else
        {
            return false;
        }
    });

    return result;
}

//----//

// example:
let inputs = [1, 0, 1, 1, 0, 1];

let bools = convertToBooleans(inputs);

console.log(bools);

//----//

/*
[true, false, true, true, false, true]

The Mapper Function (Binary to Boolean)
This function accepts a list of 1s and 0s and returns a list of true/false values.
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

## DATE

### getDateLong.js

```javascript
// getDateLong.js

function getDateLong()
{
    let dateTime = new Date();

    let year = dateTime.getFullYear();

    let month = dateTime.getMonth() + 1;

    //-//

    let monthName = "";

    if (month === 1)
    {
        monthName = "January";
    }
    else if (month === 2)
    {
        monthName = "February";
    }
    else if (month === 3)
    {
        monthName = "March";
    }
    else if (month === 4)
    {
        monthName = "April";
    }
    else if (month === 5)
    {
        monthName = "May";
    }
    else if (month === 6)
    {
        monthName = "June";
    }
    else if (month === 7)
    {
        monthName = "July";
    }
    else if (month === 8)
    {
        monthName = "August";
    }
    else if (month === 9)
    {
        monthName = "September";
    }
    else if (month === 10)
    {
        monthName = "October";
    }
    else if (month === 11)
    {
        monthName = "November";
    }
    else if (month === 12)
    {
        monthName = "December";
    }

    //-//

    let dayOfMonth = dateTime.getDate();

    // sun is 0, mon is 1
    let dayOfWeek = dateTime.getDay();

    //-//

    let dayOfWeekName = "";

    if (dayOfWeek === 0)
    {
        dayOfWeekName = "Sunday";
    }
    else if (dayOfWeek === 1)
    {
        dayOfWeekName = "Monday";
    }
    else if (dayOfWeek === 2)
    {
        dayOfWeekName = "Tuesday";
    }
    else if (dayOfWeek === 3)
    {
        dayOfWeekName = "Wednesday";
    }
    else if (dayOfWeek === 4)
    {
        dayOfWeekName = "Thursday";
    }
    else if (dayOfWeek === 5)
    {
        dayOfWeekName = "Friday";
    }
    else if (dayOfWeek === 6)
    {
        dayOfWeekName = "Saturday";
    }

    //-//

    let formattedDate = monthName + " " + dayOfMonth + ", " + year + ", " + dayOfWeekName;

    return formattedDate;
}

//----//

console.log(getDateLong());

//----//

/*
April 17, 2025, Thursday
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

### getDateLongArray.js

```javascript
// getDateLongArray.js

function getDateLongArray()
{
    let dateTime = new Date();

    let year = dateTime.getFullYear();
    let monthIndex = dateTime.getMonth();
    let dayOfMonth = dateTime.getDate();
    // 0 = Sunday
    let dayOfWeekIndex = dateTime.getDay();

    //-//

    let monthNames =
    [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    let dayOfWeekNames =
    [
        "Sunday", "Monday", "Tuesday", "Wednesday",
        "Thursday", "Friday", "Saturday"
    ];

    let monthName = monthNames[monthIndex];
    let dayOfWeekName = dayOfWeekNames[dayOfWeekIndex];

    //-//

    let formattedDate = monthName + " " + dayOfMonth + ", " + year + ", " + dayOfWeekName;

    return formattedDate;
}

//----//

console.log(getDateLongArray());

//----//

/*
April 17, 2025, Thursday
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

### getDayOfMonth.js

```javascript
// getDayOfMonth.js

function getDayOfMonth()
{
    let dayNumber = new Date().getDate();

    return dayNumber;
}

//----//

console.log(getDayOfMonth());

//----//

/*
22
*/

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

### getDayOfWeek.js

```javascript
// getDayOfWeek.js

function getDayOfWeek(dateInput)
{
    // if input is missing or invalid, return null
    if (!dateInput)
    {
        return null;
    }

    // create a Date object
    let date = new Date(dateInput);

    // check if the date is valid
    if (isNaN(date.getTime()))
    {
        return null;
    }

    // array of weekday names
    let dayNames =
    [
        'Sunday',
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday'
    ];

    // get the day index and return the name
    let dayIndex = date.getDay();

    return dayNames[dayIndex];
}

//----//

// Thursday
console.log(getDayOfWeek('2024-07-04'));

// Wednesday
console.log(getDayOfWeek('2025-01-01'));

// today
console.log(getDayOfWeek(new Date()));

//----//

/*
Thursday
Wednesday
(Sunday... depending on today)
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### getDaysBetweenDates.js

```javascript
// getDaysBetweenDates.js

function getDaysBetweenDates(whichDateA, whichDateB)
{
    // convert date strings to Date objects
    let dateA = new Date(whichDateA);
    let dateB = new Date(whichDateB);

    // calculate time difference of two dates
    let differenceInTime = dateB.getTime() - dateA.getTime();

    // calculate number of days
    let differenceInDays = differenceInTime / (1000 * 3600 * 24);

    return Math.abs(differenceInDays).toFixed(0);
}

//----//

console.log(getDaysBetweenDates('11/02/2025', '11/23/2023') + ' days');

//----//

/*
710 days
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

### getDaysInFebruary.js

```javascript
// getDaysInFebruary.js

function getDaysInFebruary(whichYear)
{
    let febDays;

    if (whichYear % 4 == 0)
    {
        febDays = 29;
    }
    else
    {
        febDays = 28;
    }

    return febDays;
}

//----//

console.log(getDaysInFebruary(2025) + ' days');

//----//

/*
28 days
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

### getMonthDayYear.js

```javascript
// getMonthDayYear.js

function getMonthDayYear()
{
    let dateTime = new Date();

    let monthDayYear = dateTime.toLocaleDateString();

    return monthDayYear;
}

//----//

console.log(getMonthDayYear());

//----//

/*
4/17/2025
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

### getMonthName.js

```javascript
// getMonthName.js

function getMonthName(dateInput)
{
    // if no input provided, return null
    if (!dateInput)
    {
        return null;
    }

    // create a Date object
    let date = new Date(dateInput);

    // check for invalid date
    if (isNaN(date.getTime()))
    {
        return null;
    }

    // array of month names
    let monthNames =
    [
        'January',
        'February',
        'March',
        'April',
        'May',
        'June',
        'July',
        'August',
        'September',
        'October',
        'November',
        'December'
    ];

    // get the month index (0–11)
    let monthIndex = date.getMonth();

    // return the name
    return monthNames[monthIndex];
}

//----//

// December
console.log(getMonthName('2024-12-25'));

// July
console.log(getMonthName('2025-07-04'));

// current month
console.log(getMonthName(new Date()));

//----//

/*
December
July
May... depending on today
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### getMonthNumber.js

```javascript
// getMonthNumber.js

function getMonthNumber()
{
    // getMonth() returns a 0 based index, so we add 1

    let monthNumber = new Date().getMonth() + 1;

    return monthNumber;
}

//----//

console.log(getMonthNumber());

//----//

/*
8
*/

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

### getYear.js

```javascript
// getYear.js

function getYear()
{
    let theYear = new Date().getFullYear();

    return theYear;
}

//----//

console.log(getYear());

//----//

/*
2025
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### getYearMonthDay.js

```javascript
// getYearMonthDay.js

function getYearMonthDay()
{
    let dateTime = new Date();

    let year = dateTime.getFullYear();

    let month = dateTime.getMonth() + 1;

    let day = dateTime.getDate();

    let yearMonthDay = year + '/' + month + '/' + day;

    return yearMonthDay;
}

//----//

console.log(getYearMonthDay());

//----//

/*
2025/4/17
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

### isLeapYear.js

```javascript
// isLeapYear.js

function isLeapYear(year)
{
    // check if the input is a number and not missing
    if (typeof year !== 'number' || isNaN(year))
    {
        // if invalid input, then return null
        return null;
    }

    // leap year logic:
    // divisible by 4, not divisible by 100 unless also divisible by 400
    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0))
    {
        return true;
    }

    return false;
}

//----//

console.log(isLeapYear(2024)); // true
console.log(isLeapYear(1900)); // false
console.log(isLeapYear(2000)); // true
console.log(isLeapYear(2023)); // false

//----//

/*
true
false
true
false
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

## DATETIME

### getDateTime12.js

```javascript
// getDateTime12.js

function getDateTime12()
{
    let dateTime = new Date();

    // convert date time to users locale format
    let dateTime12 = dateTime.toLocaleString();

    return dateTime12;
}

//----//

console.log(getDateTime12());

//----//

/*
4/17/2025, 4:51:56 PM
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

## FILTER

### ARRAY

#### getActiveSignals.js

```javascript
// getActiveSignals.js

function getActiveSignals(signalList) 
{
    let result = signalList.filter(function(signal)
    {
        return signal === 1;
    });

    return result;
}

//----//

// example

let rawData = [1, 0, 1, 0, 0, 1, 0, 1];

let cleanData = getActiveSignals(rawData);

console.log(cleanData);

//----//

/*
[1, 1, 1, 1]

Filter for Removing Unwanted Data:
We use .filter() to create a new array containing only items that pass a test.

Use cases: 
* Removing 0 signals
* finding passing grades
* filtering out offline users.
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

### ARRAY_OF_OBJECTS

#### filterAfterDateAOO.js

```javascript
// filterAfterDateAOO.js
// returns only the items from a array that have a date after the given cutoff date

// sample array of people with dates
let people = [
    {
        name: "Jane",
        date: "2024-05-01 10:00:00"
    },

    {
        name: "Jennifer",
        date: "2023-03-12 15:30:00"
    },

    {
        name: "Tabitha",
        date: "2024-05-09 08:45:00"
    }
];

//----//

function filterAfterDateAOO(whichArray, cutoffDate)
{
    // start with an empty array to hold the results
    let result = [];

    // convert the cutoffDate string into a Date object
    let cutoff = new Date(cutoffDate);

    // loop through every item in the given array
    for (let z = 0; z < whichArray.length; z++)
    {
        // get the date string from the current item
        let dateString = whichArray[z].date;

        // convert the item's date string into a Date object
        let itemDate = new Date(dateString);

        // if the item's date is after the cutoff, add it to the result array
        if (itemDate > cutoff)
        {
            result.push(whichArray[z]);
        }
    }

    // return the new array containing only items after the cutoff date
    return result;
}

//----//

// test the function
let filteredPeople = filterAfterDateAOO(people, "2024-01-01 00:00:00");

// print the filtered array to the console
console.log(JSON.stringify(filteredPeople));

//----//

/*
[{"name":"Jane","date":"2024-05-01 10:00:00"},{"name":"Tabitha","date":"2024-05-09 08:45:00"}]
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

#### filterBeforeDateAOO.js

```javascript
// filterBeforeDateAOO.js
// returns only the items from an array of objects that have a date before the given cutoff date

// sample array of people with dates
let people = [
    {
        name: "Jane",
        date: "2024-05-01 10:00:00"
    },

    {
        name: "Jennifer",
        date: "2023-03-12 15:30:00"
    },

    {
        name: "Tabitha",
        date: "2024-05-09 08:45:00"
    }
];

//----//

function filterBeforeDateAOO(whichArray, cutoffDate)
{
    // start with an empty array to hold the results
    let result = [];

    // convert the cutoffDate string into a Date object
    let cutoff = new Date(cutoffDate);

    // loop through every item in the given array
    for (let z = 0; z < whichArray.length; z++)
    {
        // get the date string from the current item
        let dateString = whichArray[z].date;

        // convert the item's date string into a Date object
        let itemDate = new Date(dateString);

        // if the item's date is before the cutoff, add it to the result array
        if (itemDate < cutoff)
        {
            result.push(whichArray[z]);
        }
    }

    // return the new array containing only items before the cutoff date
    return result;
}

//----//

// test the function
let filteredPeople = filterBeforeDateAOO(people, "2024-01-01 00:00:00");

// print the filtered array to the console
console.log(JSON.stringify(filteredPeople));

//----//

/*
[{"name":"Jennifer","date":"2023-03-12 15:30:00"}]
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

#### filterBetweenDatesAOO.js

```javascript
// filterBetweenDatesAOO.js
// returns only the items from an array of objects that have a date between the given start and end dates

// sample array of people with dates
let people = [
    {
        name: "Jane",
        date: "2024-05-01 10:00:00"
    },

    {
        name: "Jennifer",
        date: "2023-03-12 15:30:00"
    },

    {
        name: "Tabitha",
        date: "2024-05-09 08:45:00"
    },

    {
        name: "Ariana",
        date: "2025-02-01 12:00:00"
    }
];

//----//

function filterBetweenDatesAOO(whichArray, startDate, endDate)
{
    // start with an empty array to hold the results
    let result = [];

    // convert the start and end date strings into Date objects
    let start = new Date(startDate);
    let end = new Date(endDate);

    // loop through every item in the given array
    for (let z = 0; z < whichArray.length; z++)
    {
        // get the date string from the current item
        let dateString = whichArray[z].date;

        // convert the item's date string into a Date object
        let itemDate = new Date(dateString);

        // if the item's date is within the range (inclusive), add it to the result array
        if (itemDate >= start && itemDate <= end)
        {
            result.push(whichArray[z]);
        }
    }

    // return the new array containing only items between the start and end dates
    return result;
}

//----//

// test the function
let filteredPeople = filterBetweenDatesAOO(
    people,
    "2024-01-01 00:00:00",
    "2024-12-31 23:59:59"
);

// print the filtered array to the console
console.log(JSON.stringify(filteredPeople));

//----//

/*
[{"name":"Jane","date":"2024-05-01 10:00:00"},{"name":"Tabitha","date":"2024-05-09 08:45:00"}]
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

#### filterByDateAOO.js

```javascript
// filterByDateAOO.js
// returns only the items from an array of objects that have a date matching the given target date

// sample array of people with dates
let people = [
    {
        name: "Jane",
        date: "2024-05-01 10:00:00"
    },

    {
        name: "Jennifer",
        date: "2023-03-12 15:30:00"
    },

    {
        name: "Tabitha",
        date: "2024-05-09 08:45:00"
    },

    {
        name: "Ariana",
        date: "2025-02-01 12:00:00"
    }
];

//----//

function filterByDateAOO(whichArray, targetDate)
{
    // start with an empty array to hold the results
    let result = [];

    // convert the target date string into a Date object
    let target = new Date(targetDate);

    // loop through every item in the given array
    for (let z = 0; z < whichArray.length; z++)
    {
        // get the date string from the current item
        let dateString = whichArray[z].date;

        // convert the item's date string into a Date object
        let itemDate = new Date(dateString);

        // if the item's date is exactly the same as the target date, add it to the result array
        if (itemDate.getTime() === target.getTime())
        {
            result.push(whichArray[z]);
        }
    }

    // return the new array containing only items with the exact date match
    return result;
}

//----//

// test the function
let filteredPeople = filterByDateAOO(
    people,
    "2024-05-01 10:00:00"
);

// print the filtered array to the console
console.log(JSON.stringify(filteredPeople));

//----//

/*
[{"name":"Jane","date":"2024-05-01 10:00:00"}]
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

#### filterByDateTimeAOO.js

```javascript
// filterByDateTimeAOO.js
// returns only the items from an array of objects that have a date and time matching the given target date-time

// sample array of people with dates
let people = [
    {
        name: "Jane",
        date: "2024-05-01 10:00:00"
    },

    {
        name: "Jennifer",
        date: "2023-03-12 15:30:00"
    },

    {
        name: "Tabitha",
        date: "2024-05-09 08:45:00"
    },

    {
        name: "Ariana",
        date: "2025-02-01 12:00:00"
    }
];

//----//

function filterByDateTimeAOO(whichArray, targetDateTime)
{
    // start with an empty array to hold the results
    let result = [];

    // convert the target date-time string into a Date object
    let target = new Date(targetDateTime);

    // loop through every item in the given array
    for (let z = 0; z < whichArray.length; z++)
    {
        // get the date string from the current item
        let dateString = whichArray[z].date;

        // convert the item's date string into a Date object
        let itemDate = new Date(dateString);

        // compare exact date-time values (down to the millisecond)
        if (itemDate.getTime() === target.getTime())
        {
            result.push(whichArray[z]);
        }
    }

    // return the new array containing only items with the exact date-time match
    return result;
}

//----//

// test the function
let filteredPeople = filterByDateTimeAOO(
    people,
    "2025-02-01 12:00:00"
);

// print the filtered array to the console
console.log(JSON.stringify(filteredPeople));

//----//

/*
[{"name":"Ariana","date":"2025-02-01 12:00:00"}]
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

#### filterByDayAOO.js

```javascript
// filterByDayAOO.js
// returns only the items from an array of objects that have a date matching the given year, month, and day (ignores time)

// sample array of people with dates
let people = [
    {
        name: "Jane",
        date: "2024-05-01 10:00:00"
    },

    {
        name: "Jennifer",
        date: "2023-03-12 15:30:00"
    },

    {
        name: "Tabitha",
        date: "2024-05-09 08:45:00"
    },

    {
        name: "Ariana",
        date: "2025-02-01 12:00:00"
    }
];

//----//

function filterByDayAOO(whichArray, targetDay)
{
    // start with an empty array to hold the results
    let result = [];

    // convert the target day string into a Date object
    let target = new Date(targetDay);

    // loop through every item in the given array
    for (let z = 0; z < whichArray.length; z++)
    {
        // get the date string from the current item
        let dateString = whichArray[z].date;

        // convert the item's date string into a Date object
        let itemDate = new Date(dateString);

        // check year, month, and day only (ignore time)
        if (
            itemDate.getFullYear() === target.getFullYear() &&
            itemDate.getMonth() === target.getMonth() &&
            itemDate.getDate() === target.getDate()
        )
        {
            result.push(whichArray[z]);
        }
    }

    // return the new array containing only items that match the given day
    return result;
}

//----//

// test the function
let filteredPeople = filterByDayAOO(
    people,
    "2024-05-01 00:00:00"
);

// print the filtered array to the console
console.log(JSON.stringify(filteredPeople));

//----//

/*
[{"name":"Jane","date":"2024-05-01 10:00:00"}]
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

#### filterByMonthAOO.js

```javascript
// filterByMonthAOO.js
// returns only the items from an array of objects that have a date matching the given year and month (ignores day and time)

// sample array of people with dates
let people = [
    {
        name: "Jane",
        date: "2024-05-01 10:00:00"
    },

    {
        name: "Jennifer",
        date: "2023-03-12 15:30:00"
    },

    {
        name: "Tabitha",
        date: "2024-05-09 08:45:00"
    },

    {
        name: "Ariana",
        date: "2025-02-01 12:00:00"
    }
];

//----//

function filterByMonthAOO(whichArray, targetMonth)
{
    // start with an empty array to hold the results
    let result = [];

    // convert the target month string into a Date object
    let target = new Date(targetMonth);

    // loop through every item in the given array
    for (let z = 0; z < whichArray.length; z++)
    {
        // get the date string from the current item
        let dateString = whichArray[z].date;

        // convert the item's date string into a Date object
        let itemDate = new Date(dateString);

        // check year and month only (ignore day and time)
        if (
            itemDate.getFullYear() === target.getFullYear() &&
            itemDate.getMonth() === target.getMonth()
        )
        {
            result.push(whichArray[z]);
        }
    }

    // return the new array containing only items that match the given month
    return result;
}

//----//

// test the function
let filteredPeople = filterByMonthAOO(
    people,
    "2024-05-01 00:00:00"
);

// print the filtered array to the console
console.log(JSON.stringify(filteredPeople));

//----//

/*
[{"name":"Jane","date":"2024-05-01 10:00:00"},{"name":"Tabitha","date":"2024-05-09 08:45:00"}]
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

#### filterByMonthDayAOO.js

```javascript
// filterByMonthDayAOO.js
// returns only the items from an array of objects that have a date matching the given month and day (ignores year and time)

// sample array of people with dates
let people = [
    {
        name: "Jane",
        date: "2024-05-01 10:00:00"
    },

    {
        name: "Jennifer",
        date: "2023-03-12 15:30:00"
    },

    {
        name: "Tabitha",
        date: "2024-05-09 08:45:00"
    },

    {
        name: "Ariana",
        date: "2025-05-01 12:00:00"
    }
];

//----//

function filterByMonthDayAOO(whichArray, targetMonthDay)
{
    // start with an empty array to hold the results
    let result = [];

    // convert the target string into a Date object
    let target = new Date(targetMonthDay);

    // extract just the month and day from the target
    let targetMonth = target.getMonth();
    let targetDay = target.getDate();

    // loop through every item in the given array
    for (let z = 0; z < whichArray.length; z++)
    {
        // get the date string from the current item
        let dateString = whichArray[z].date;

        // convert the item's date string into a Date object
        let itemDate = new Date(dateString);

        // check month and day only (ignore year and time)
        if (
            itemDate.getMonth() === targetMonth &&
            itemDate.getDate() === targetDay
        )
        {
            result.push(whichArray[z]);
        }
    }

    // return the new array containing only items that match the given month and day
    return result;
}

//----//

// test the function
let filteredPeople = filterByMonthDayAOO(
    people,
    "2024-05-01 00:00:00"
);

// print the filtered array to the console
console.log(JSON.stringify(filteredPeople));

//----//

/*
[{"name":"Jane","date":"2024-05-01 10:00:00"},{"name":"Ariana","date":"2025-05-01 12:00:00"}]
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

#### filterByNameAOO.js

```javascript
// filterByNameAOO.js
// returns only the items from an array of objects that have a name matching the given target name (case-insensitive)

// sample array of people with names and dates
let people = [
    {
        name: "Jane",
        date: "2024-05-01 10:00:00"
    },

    {
        name: "Jennifer",
        date: "2023-03-12 15:30:00"
    },

    {
        name: "Tabitha",
        date: "2024-05-09 08:45:00"
    },

    {
        name: "Ariana",
        date: "2025-02-01 12:00:00"
    }
];

//----//

function filterByNameAOO(whichArray, targetName)
{
    // start with an empty array to hold the results
    let result = [];

    // convert the target name to lowercase for case-insensitive comparison
    let targetLower = targetName.toLowerCase();

    // loop through every item in the given array
    for (let z = 0; z < whichArray.length; z++)
    {
        // get the name from the current item
        let currentName = whichArray[z].name;

        // convert the current name to lowercase
        let currentLower = currentName.toLowerCase();

        // if the lowercase names match, add the item to the result array
        if (currentLower === targetLower)
        {
            result.push(whichArray[z]);
        }
    }

    // return the new array containing only items that match the given name (ignoring case)
    return result;
}

//----//

// test the function
let filteredPeople = filterByNameAOO(
    people,
    "tabitha"
);

// print the filtered array to the console
console.log(JSON.stringify(filteredPeople));

//----//

/*
[{"name":"Tabitha","date":"2024-05-09 08:45:00"}]
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

#### filterByNameCSAOO.js

```javascript
// filterByNameCSAOO.js
// returns only the items from an array of objects that have a name matching the given target name (case sensitive)

// sample array of people with names and dates
let people = [
    {
        name: "Jane",
        date: "2024-05-01 10:00:00"
    },

    {
        name: "Jennifer",
        date: "2023-03-12 15:30:00"
    },

    {
        name: "Tabitha",
        date: "2024-05-09 08:45:00"
    },

    {
        name: "Ariana",
        date: "2025-02-01 12:00:00"
    }
];

//----//

function filterByNameCSAOO(whichArray, targetName)
{
    // start with an empty array to hold the results
    let result = [];

    // loop through every item in the given array
    for (let z = 0; z < whichArray.length; z++)
    {
        // get the name from the current item
        let currentName = whichArray[z].name;

        // if the name matches the target name, add it to the result array
        if (currentName === targetName)
        {
            result.push(whichArray[z]);
        }
    }

    // return the new array containing only items that match the given name
    return result;
}

//----//

// test the function
let filteredPeople = filterByNameCSAOO(
    people,
    "Jane"
);

// print the filtered array to the console
console.log(JSON.stringify(filteredPeople));

//----//

/*
[{"name":"Jane","date":"2024-05-01 10:00:00"}]
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

#### filterByYearAOO.js

```javascript
// filterByYearAOO.js
// returns only the items from an array of objects that have a date matching the given year (ignores month, day, and time)

// sample array of people with names and dates
let people = [
    {
        name: "Jane",
        date: "2024-05-01 10:00:00"
    },

    {
        name: "Jennifer",
        date: "2023-03-12 15:30:00"
    },

    {
        name: "Tabitha",
        date: "2024-05-09 08:45:00"
    },

    {
        name: "Ariana",
        date: "2025-02-01 12:00:00"
    }
];

//----//

function filterByYearAOO(whichArray, targetYear)
{
    // start with an empty array to hold the results
    let result = [];

    // loop through every item in the given array
    for (let z = 0; z < whichArray.length; z++)
    {
        // get the date string from the current item
        let dateString = whichArray[z].date;

        // convert the item's date string into a Date object
        let itemDate = new Date(dateString);

        // check if the year matches the target year
        if (itemDate.getFullYear() === targetYear)
        {
            result.push(whichArray[z]);
        }
    }

    // return the new array containing only items that match the given year
    return result;
}

//----//

// test the function
let filteredPeople = filterByYearAOO(
    people,
    2024
);

// print the filtered array to the console
console.log(JSON.stringify(filteredPeople));

//----//

/*
[{"name":"Jane","date":"2024-05-01 10:00:00"},{"name":"Tabitha","date":"2024-05-09 08:45:00"}]
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

#### filterByYearMonthAOO.js

```javascript
// filterByYearMonthAOO.js
// returns only the items from an array of objects that have a date matching the given year and month (ignores day and time)

// sample array of people with names and dates
let people = [
    {
        name: "Jane",
        date: "2024-05-01 10:00:00"
    },

    {
        name: "Jennifer",
        date: "2023-03-12 15:30:00"
    },

    {
        name: "Tabitha",
        date: "2024-05-09 08:45:00"
    },

    {
        name: "Ariana",
        date: "2025-02-01 12:00:00"
    }
];

//----//

function filterByYearMonthAOO(whichArray, targetYear, targetMonth)
{
    // start with an empty array to hold the results
    let result = [];

    // loop through every item in the given array
    for (let z = 0; z < whichArray.length; z++)
    {
        // get the date string from the current item
        let dateString = whichArray[z].date;

        // convert the item's date string into a Date object
        let itemDate = new Date(dateString);

        // check if the year and month match the target values
        if (
            itemDate.getFullYear() === targetYear &&
            itemDate.getMonth() === targetMonth
        )
        {
            result.push(whichArray[z]);
        }
    }

    // return the new array containing only items that match the given year and month
    return result;
}

//----//

// test the function
// note: months in JavaScript are zero-based (0 = january, 4 = may, etc.)
let filteredPeople = filterByYearMonthAOO(
    people,
    2024,
    4
);

// print the filtered array to the console
console.log(JSON.stringify(filteredPeople));

//----//

/*
[{"name":"Jane","date":"2024-05-01 10:00:00"},{"name":"Tabitha","date":"2024-05-09 08:45:00"}]
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

#### filterOutsideDatesAOO.js

```javascript
// filterOutsideDatesAOO.js
// returns only the items from an array of objects that have a date outside the given start and end dates

// sample array of people with dates
let people = [
    {
        name: "Jane",
        date: "2024-05-01 10:00:00"
    },

    {
        name: "Jennifer",
        date: "2023-03-12 15:30:00"
    },

    {
        name: "Tabitha",
        date: "2024-05-09 08:45:00"
    },

    {
        name: "Ariana",
        date: "2025-02-01 12:00:00"
    }
];

//----//

function filterOutsideDatesAOO(whichArray, startDate, endDate)
{
    // start with an empty array to hold the results
    let result = [];

    // convert the start and end date strings into Date objects
    let start = new Date(startDate);
    let end = new Date(endDate);

    // loop through every item in the given array
    for (let z = 0; z < whichArray.length; z++)
    {
        // get the date string from the current item
        let dateString = whichArray[z].date;

        // convert the item's date string into a Date object
        let itemDate = new Date(dateString);

        // if the item's date is before the start or after the end, add it to the result array
        if (itemDate < start || itemDate > end)
        {
            result.push(whichArray[z]);
        }
    }

    // return the new array containing only items outside the start/end range
    return result;
}

//----//

// test the function
let filteredPeople = filterOutsideDatesAOO(
    people,
    "2024-01-01 00:00:00",
    "2024-12-31 23:59:59"
);

// print the filtered array to the console
console.log(JSON.stringify(filteredPeople));

//----//

/*
[{"name":"Jennifer","date":"2023-03-12 15:30:00"},{"name":"Ariana","date":"2025-02-01 12:00:00"}]
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

#### filterShowAllAOO.js

```javascript
// filterShowAllAOO.js
// returns the entire array of objects without filtering (just shows everything)

// sample array of people with names and dates
let people = [
    {
        name: "Jane",
        date: "2024-05-01 10:00:00"
    },

    {
        name: "Jennifer",
        date: "2023-03-12 15:30:00"
    },

    {
        name: "Tabitha",
        date: "2024-05-09 08:45:00"
    },

    {
        name: "Ariana",
        date: "2025-02-01 12:00:00"
    }
];

//----//

function filterShowAllAOO(whichArray)
{
    // start with an empty array to hold the results
    let result = [];

    // loop through every item in the given array
    for (let z = 0; z < whichArray.length; z++)
    {
        // just add every item to the result array
        result.push(whichArray[z]);
    }

    // return the new array containing everything
    return result;
}

//----//

// test the function
let allPeople = filterShowAllAOO(people);

// print the array to the console
console.log(JSON.stringify(allPeople));

//----//

/*
[{"name":"Jane","date":"2024-05-01 10:00:00"},{"name":"Jennifer","date":"2023-03-12 15:30:00"},{"name":"Tabitha","date":"2024-05-09 08:45:00"},{"name":"Ariana","date":"2025-02-01 12:00:00"}]
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

#### filterShowAllDatesAOO.js

```javascript
// filterShowAllDatesAOO.js
// returns an array of objects containing only the date property from each item

// sample array of people with names and dates
let people = [
    {
        name: "Jane",
        date: "2024-05-01 10:00:00"
    },

    {
        name: "Jennifer",
        date: "2023-03-12 15:30:00"
    },

    {
        name: "Tabitha",
        date: "2024-05-09 08:45:00"
    },

    {
        name: "Ariana",
        date: "2025-02-01 12:00:00"
    }
];

//----//

function filterShowAllDatesAOO(whichArray)
{
    // start with an empty array to hold the results
    let result = [];

    // loop through every item in the given array
    for (let z = 0; z < whichArray.length; z++)
    {
        // add an object containing only the date property to the result
        result.push({ date: whichArray[z].date });
    }

    // return the new array containing all dates
    return result;
}

//----//

// test the function
let allDates = filterShowAllDatesAOO(people);

// print the array to the console
console.log(JSON.stringify(allDates));

//----//

/*
[{"date":"2024-05-01 10:00:00"},{"date":"2023-03-12 15:30:00"},{"date":"2024-05-09 08:45:00"},{"date":"2025-02-01 12:00:00"}]
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

#### filterShowAllNamesAOO.js

```javascript
// filterShowAllNamesAOO.js
// returns an array of objects containing only the name property from each item

// sample array of people with names and dates
let people = [
    {
        name: "Jane",
        date: "2024-05-01 10:00:00"
    },

    {
        name: "Jennifer",
        date: "2023-03-12 15:30:00"
    },

    {
        name: "Tabitha",
        date: "2024-05-09 08:45:00"
    },

    {
        name: "Ariana",
        date: "2025-02-01 12:00:00"
    }
];

//----//

function filterShowAllNamesAOO(whichArray)
{
    // start with an empty array to hold the results
    let result = [];

    // loop through every item in the given array
    for (let z = 0; z < whichArray.length; z++)
    {
        // add an object containing only the name property to the result
        result.push({ name: whichArray[z].name });
    }

    // return the new array containing all names
    return result;
}

//----//

// test the function
let allNames = filterShowAllNamesAOO(people);

// print the array to the console
console.log(JSON.stringify(allNames));

//----//

/*
[{"name":"Jane"},{"name":"Jennifer"},{"name":"Tabitha"},{"name":"Ariana"}]
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

#### FIND

##### findIndexByNameAOO.js

```javascript
// findIndexByNameAOO.js

function findIndexByNameAOO(whichArray, whichName)
{
    let count = whichArray.length;

    for (let i = 0; i < count; i++)
    {
        if (whichArray[i].name === whichName)
        {
            return i;
        }
    }

    return -1;
}

// Example:
// let index = findIndexByNameAOO(people, 'Montgomery Scott');

/*
Scans an Array of Objects and returns the exact index number of the first
object whose name matches your search. Returns -1 if no match is found,
letting you safely locate and trigger specific items without guessing positions.
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

##### findNameAOO.js

```javascript
// findNameAOO.js

function findNameAOO(whichArray, whichName) 
{
    let result = whichArray.find(function(person)
    {
        return person.name === whichName;
    });

    return result;
}

//----//

// example:

let people = [
    {
        name: 'Jane',
        location: 'America'
    },

    {
        name: 'Jennifer',
        location: 'Russia'
    }
];

//----//

let found = findNameAOO(people, 'Jennifer');

console.log(found);

//----//

/*
Object { name: "Jennifer", location: "Russia" }

Finder Function (Find by Name)
This function searches any list of people (objects) for a specific name you provide.
 */

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

### OBJECT_OF_OBJECTS

#### filterObject.js

```javascript
// filterObject.js

function filterObject(whichObj, whichKey, whichValue)
{
    let result = {};
    let keys = Object.keys(whichObj);

    for (let i = 0; i < keys.length; i++)
    {
        let k = keys[i];

        if (whichObj[k][whichKey] === whichValue)
        {
            result[k] = whichObj[k];
        }
    }

    return result;
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

## GAME

### 2D

#### angleBetween2D.js

```javascript
// angleBetween2D.js

function angleBetween2D(x1, y1, x2, y2)
{
    let dx = x2 - x1;
    let dy = y2 - y1;
    let radians = Math.atan2(dy, dx);
    let degrees = radians * (180 / Math.PI);
    return degrees;
}

// Example:
// console.log(angleBetween2D(0, 0, 10, 10)); // Result: 45

/*
Calculates the angle in degrees from one 2D point to another. Essential for
rotating a starship, turret, or character so it faces directly toward a target
or the mouse cursor.
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### checkCollisionCircle2D.js

```javascript
// checkCollisionCircle2D.js

function checkCollisionCircle2D(x1, y1, r1, x2, y2, r2)
{
    let dx = x2 - x1;
    let dy = y2 - y1;
    let radiusSum = r1 + r2;
    return (dx * dx + dy * dy) <= (radiusSum * radiusSum);
}

// Example:
// console.log(checkCollisionCircle2D(0, 0, 5, 6, 0, 5)); // Result: true

/*
Description:
Checks if two circles overlap in 2D space.
Uses squared distance to avoid Math.sqrt() for faster collision checks in a game loop.
Returns true if the circles touch or overlap, and false if they do not.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### checkCollisionRect2D.js

```javascript
// checkCollisionRect2D.js

function checkCollisionRect2D(x1, y1, w1, h1, x2, y2, w2, h2)
{
    if (x1 < x2 + w2 &&
        x1 + w1 > x2 &&
        y1 < y2 + h2 &&
        y1 + h1 > y2)
    {
        return true;
    }

    return false;
}

// Example:
// let hit = checkCollisionRect2D(10, 10, 50, 50, 40, 40, 50, 50); // Result: true

/*
Checks whether two 2D rectangles are overlapping (AABB collision detection).
This is the workhorse of 2D games for detecting hits between players, walls,
platforms, and bounding boxes.
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### distance2D.js

```javascript
// distance2D.js

function distance2D(x1, y1, x2, y2)
{
    let dx = x2 - x1;
    let dy = y2 - y1;
    return Math.sqrt(dx * dx + dy * dy);
}

// Example:
// console.log(distance2D(0, 0, 3, 4)); // Result: 5

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### distance2DSquared.js

```javascript
// distance2DSquared.js

function distance2DSquared(x1, y1, x2, y2)
{
    let dx = x2 - x1;
    let dy = y2 - y1;
    return dx * dx + dy * dy;
}

// Example:
// console.log(distance2DSquared(0, 0, 3, 4)); // Result: 25

//----//

/*
Skips Math.sqrt() completely. When you only need to check if two sprites are within a certain radius (comparing against radius * radius), this runs noticeably faster inside a 60 FPS game loop.
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### findNearestTarget2D.js

```javascript
// findNearestTarget2D.js

function findNearestTarget2D(x, y, targets)
{
    if (targets.length === 0)
    {
        return null;
    }

    let nearest = targets[0];
    let bestDistSq = Infinity;

    for (let i = 0; i < targets.length; i++)
    {
        let dx = targets[i].x - x;
        let dy = targets[i].y - y;
        let distSq = dx * dx + dy * dy;

        if (distSq < bestDistSq)
        {
            bestDistSq = distSq;
            nearest = targets[i];
        }
    }

    return nearest;
}

// Example:
// let npcs = [{ name: "Alpha", x: 50, y: 50 }, { name: "Beta", x: 5, y: 5 }];
// console.log(findNearestTarget2D(0, 0, npcs)); // Result: { name: "Beta", x: 5, y: 5 }

/*
Description:
Scans an Array of Objects (targets) with x and y properties and returns the object closest to (x, y).
Uses squared distance to skip Math.sqrt() for fast target selection inside a 2D game loop.
Returns null if the targets array is empty.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### lerp2D.js

```javascript
// lerp2D.js

function lerp2D(x1, y1, x2, y2, t)
{
    return {
        x: x1 + (x2 - x1) * t,
        y: y1 + (y2 - y1) * t
    };
}

// Example:
// console.log(lerp2D(0, 0, 10, 20, 0.5)); // Result: { x: 5, y: 10 }

/*
Description:
Linearly interpolates between two 2D points using a factor t (between 0 and 1).
At t = 0 it returns the start point, at t = 1 it returns the end point, and at t = 0.5 it returns the halfway point.
Useful for smooth camera gliding, easing sprites between positions, or animating UI elements.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### manhattanDistance2D.js

```javascript
// manhattanDistance2D.js

function manhattanDistance2D(x1, y1, x2, y2)
{
    let dx = Math.abs(x2 - x1);
    let dy = Math.abs(y2 - y1);
    return dx + dy;
}

// Example:
// console.log(manhattanDistance2D(0, 0, 3, 4)); // Result: 7

//----//

/*
Measures distance strictly along horizontal and vertical axes (no diagonals), useful for tile-based movement, warehouse aisles, or city-block navigation.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### midpoint2D.js

```javascript
// midpoint2D.js

function midpoint2D(x1, y1, x2, y2)
{
    return {
        x: (x1 + x2) / 2,
        y: (y1 + y2) / 2
    };
}

// Example:
// console.log(midpoint2D(0, 0, 10, 20)); // Result: { x: 5, y: 10 }

/*
Description:
Calculates the exact center point between two 2D coordinates.
Useful for centering a camera between two characters, spawning objects halfway between two landmarks, or 2D geometry calculations.
Returns an object containing the midpoint's x and y coordinates.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### moveToward2D.js

```javascript
// moveToward2D.js

function moveToward2D(x1, y1, x2, y2, speed)
{
    let dx = x2 - x1;
    let dy = y2 - y1;
    let dist = Math.sqrt(dx * dx + dy * dy);

    // Prevent overshooting or jittering when very close to the target
    if (dist <= speed || dist === 0)
    {
        return { x: x2, y: y2 };
    }

    let newX = x1 + (dx / dist) * speed;
    let newY = y1 + (dy / dist) * speed;

    return { x: newX, y: newY };
}

// Example:
// let nextPos = moveToward2D(0, 0, 100, 0, 5); // Result: { x: 5, y: 0 }

/*
Moves a 2D point one step closer to a target at a constant speed without
overshooting it. Ideal for homing missiles, enemy AI chasing a player, or
smoothly guiding a starship toward a clicked waypoint.
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### pointInRect2D.js

```javascript
// pointInRect2D.js

function pointInRect2D(px, py, rx, ry, rw, rh)
{
    return (
        px >= rx &&
        px <= rx + rw &&
        py >= ry &&
        py <= ry + rh
    );
}

// Example:
// console.log(pointInRect2D(15, 25, 10, 20, 50, 50)); // Result: true

/*
Description:
Checks if a single 2D point (px, py) is inside a rectangle defined by its top-left corner (rx, ry), width (rw), and height (rh).
Useful for mouse click detection on buttons, UI panels, or checking if a character entered a specific zone.
Returns true if the point is inside or on the edge of the rectangle, otherwise false.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### rotatePoint2D.js

```javascript
// rotatePoint2D.js

function rotatePoint2D(px, py, cx, cy, angleInRadians)
{
    let cos = Math.cos(angleInRadians);
    let sin = Math.sin(angleInRadians);

    let dx = px - cx;
    let dy = py - cy;

    return {
        x: cx + (dx * cos - dy * sin),
        y: cy + (dx * sin + dy * cos)
    };
}

// Example:
// console.log(rotatePoint2D(10, 0, 0, 0, Math.PI / 2)); // Result: { x: 0, y: 10 }

/*
Description:
Rotates a 2D point (px, py) around a center pivot point (cx, cy) by a given angle in radians.
Useful for orbiting objects, rotating turrets, or spinning coordinates around a character's center.
Returns an object containing the new rotated x and y coordinates.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### wrapAround2D.js

```javascript
// wrapAround2D.js

function wrapAround2D(x, y, worldWidth, worldHeight)
{
    if (x > worldWidth)
    {
        x = 0;
    }
    else if (x < 0)
    {
        x = worldWidth;
    }

    if (y > worldHeight)
    {
        y = 0;
    }
    else if (y < 0)
    {
        y = worldHeight;
    }

    return { x: x, y: y };
}

// Example:
// let pos = wrapAround2D(805, 200, 800, 600); // Result: { x: 0, y: 200 }

/*
Keeps a character or ship inside a seamless 2D world by teleporting it to the
opposite edge whenever it crosses a boundary. This is the classic Asteroids
and Pac-Man effect that turns a flat screen into an endless loop.
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### 3D

#### checkCollisionBox3D.js

```javascript
// checkCollisionBox3D.js

function checkCollisionBox3D(x1, y1, z1, w1, h1, d1, x2, y2, z2, w2, h2, d2)
{
    return (
        x1 < x2 + w2 &&
        x1 + w1 > x2 &&
        y1 < y2 + h2 &&
        y1 + h1 > y2 &&
        z1 < z2 + d2 &&
        z1 + d1 > z2
    );
}

// Example:
// console.log(checkCollisionBox3D(0, 0, 0, 10, 10, 10, 5, 5, 5, 10, 10, 10)); // Result: true

/*
Description:
Checks if two 3D Axis-Aligned Bounding Boxes (AABB) overlap in 3D space.
Each box is defined by its starting corner (x, y, z) and its dimensions: width (w), height (h), and depth (d).
Useful for 3D trigger zones, building boundaries, warehouse shelf volumes, or vehicle hitbox checks.
Returns true if the two boxes intersect, otherwise false.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### checkCollisionSphere3D.js

```javascript
// checkCollisionSphere3D.js

function checkCollisionSphere3D(x1, y1, z1, r1, x2, y2, z2, r2)
{
    let dx = x2 - x1;
    let dy = y2 - y1;
    let dz = z2 - z1;
    let distSquared = (dx * dx) + (dy * dy) + (dz * dz);
    let radiusSum = r1 + r2;

    if (distSquared <= radiusSum * radiusSum)
    {
        return true;
    }

    return false;
}

// Example:
// let hit = checkCollisionSphere3D(0, 0, 0, 5, 8, 0, 0, 4); // Result: true

/*
Checks whether two 3D spheres are touching or overlapping. By comparing squared
distances instead of calling Math.sqrt(), it runs blazingly fast even when
checking hundreds of projectiles, planets, or characters every frame.
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### crossProduct3D.js

```javascript
// crossProduct3D.js

function crossProduct3D(ax, ay, az, bx, by, bz)
{
    return {
        x: ay * bz - az * by,
        y: az * bx - ax * bz,
        z: ax * by - ay * bx
    };
}

// Example:
// console.log(crossProduct3D(1, 0, 0, 0, 1, 0)); // Result: { x: 0, y: 0, z: 1 }

/*
Description:
Calculates the cross product of two 3D vectors (ax, ay, az) and (bx, by, bz).
Returns a new vector that is perpendicular to both input vectors.
Useful for finding surface normals, calculating a character's or helicopter's right/up orientation axes, and determining 3D rotation directions.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### distance3D.js

```javascript
// distance3D.js

function distance3D(x1, y1, z1, x2, y2, z2)
{
    let dx = x2 - x1;
    let dy = y2 - y1;
    let dz = z2 - z1;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

// Example:
// console.log(distance3D(0, 0, 0, 2, 3, 6)); // Result: 7

/*
Calculates the exact straight-line distance between two points in 3D space.
Used for 3D radar ranges, aggro radius, audio falloff, and checking how close
a camera or player is to an object.
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### distance3DSquared.js

```javascript
// distance3DSquared.js

function distance3DSquared(x1, y1, z1, x2, y2, z2)
{
    let dx = x2 - x1;
    let dy = y2 - y1;
    let dz = z2 - z1;
    return dx * dx + dy * dy + dz * dz;
}

// Example:
// console.log(distance3DSquared(0, 0, 0, 2, 3, 6)); // Result: 49

/*
Description:
Calculates the squared Euclidean distance between two 3D points.
Skips Math.sqrt() for much faster proximity checks and sorting inside a 3D game loop or simulation.
Compare the result against (radius * radius) to check if an NPC, vehicle, or landmark is within range.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### dotProduct3D.js

```javascript
// dotProduct3D.js

function dotProduct3D(ax, ay, az, bx, by, bz)
{
    return ax * bx + ay * by + az * bz;
}

// Example:
// console.log(dotProduct3D(1, 0, 0, 1, 0, 0)); // Result: 1

/*
Description:
Calculates the dot product of two 3D vectors (ax, ay, az) and (bx, by, bz).
Useful for checking if an NPC, camera, or helicopter is facing toward a target (positive = same direction, 0 = perpendicular, negative = opposite direction).
When used with normalized vectors, the result is the cosine of the angle between them.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### headingBetween3D.js

```javascript
// headingBetween3D.js

function headingBetween3D(x1, y1, x2, y2)
{
    let dx = x2 - x1;
    let dy = y2 - y1;
    let radians = Math.atan2(dy, dx);
    let degrees = radians * (180 / Math.PI);

    if (degrees < 0)
    {
        degrees = degrees + 360;
    }

    return degrees;
}

// Example:
// console.log(headingBetween3D(0, 0, 0, 10)); // Result: 90

/*
Description:
Calculates the horizontal compass heading in degrees (0 to 360) from point (x1, y1) to target (x2, y2).
Useful for turning NPCs to face a speaker, steering vehicles toward waypoints, or aligning cameras in 3D worlds.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### lerp3D.js

```javascript
// lerp3D.js

function lerp3D(x1, y1, z1, x2, y2, z2, t)
{
    return {
        x: x1 + (x2 - x1) * t,
        y: y1 + (y2 - y1) * t,
        z: z1 + (z2 - z1) * t
    };
}

// Example:
// console.log(lerp3D(0, 0, 0, 10, 20, 30, 0.5)); // Result: { x: 5, y: 10, z: 15 }

/*
Description:
Linearly interpolates between two 3D points using a factor t (between 0 and 1).
Useful for smooth 3D camera pans, animating objects between waypoints, or tracing smooth flight paths in 3D worlds.
Returns an object containing the interpolated x, y, and z coordinates.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### midpoint3D.js

```javascript
// midpoint3D.js

function midpoint3D(x1, y1, z1, x2, y2, z2)
{
    return {
        x: (x1 + x2) / 2,
        y: (y1 + y2) / 2,
        z: (z1 + z2) / 2
    };
}

// Example:
// console.log(midpoint3D(0, 0, 0, 10, 20, 30)); // Result: { x: 5, y: 10, z: 15 }

/*
Description:
Calculates the exact center point between two 3D coordinates.
Useful for centering a camera between two characters, spawning props halfway between two landmarks, or 3D geometry calculations.
Returns an object containing the midpoint's x, y, and z coordinates.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### moveTowards3D.js

```javascript
// moveTowards3D.js

function moveTowards3D(x1, y1, z1, x2, y2, z2, maxStep)
{
    let dx = x2 - x1;
    let dy = y2 - y1;
    let dz = z2 - z1;
    let dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (dist <= maxStep || dist === 0)
    {
        return { x: x2, y: y2, z: z2 };
    }

    return {
        x: x1 + (dx / dist) * maxStep,
        y: y1 + (dy / dist) * maxStep,
        z: z1 + (dz / dist) * maxStep
    };
}

// Example:
// console.log(moveTowards3D(0, 0, 0, 0, 0, 10, 2)); // Result: { x: 0, y: 0, z: 2 }

/*
Description:
Moves a 3D point (x1, y1, z1) toward a target point (x2, y2, z2) by a maximum distance of maxStep.
If the target is closer than maxStep, it snaps directly to the target without overshooting.
Useful for moving drones, NPCs, or projectiles along a 3D path at a constant speed.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### normalizeVector3D.js

```javascript
// normalizeVector3D.js

function normalizeVector3D(x, y, z)
{
    let length = Math.sqrt(x * x + y * y + z * z);

    // Prevent dividing by zero if the vector has no movement
    if (length === 0)
    {
        return { x: 0, y: 0, z: 0 };
    }

    return {
        x: x / length,
        y: y / length,
        z: z / length
    };
}

// Example:
// let dir = normalizeVector3D(1, 0, 1); // Result: { x: 0.707..., y: 0, z: 0.707... }

/*
Scales any 3D direction vector down so its total length is exactly 1. Without
normalizing, moving diagonally (pressing W and D together) moves your character
about 41% faster than moving straight, this keeps 3D movement speed fair in every direction.
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### pointInBox3D.js

```javascript
// pointInBox3D.js

function pointInBox3D(px, py, pz, bx, by, bz, bw, bh, bd)
{
    return (
        px >= bx &&
        px <= bx + bw &&
        py >= by &&
        py <= by + bh &&
        pz >= bz &&
        pz <= bz + bd
    );
}

// Example:
// console.log(pointInBox3D(5, 5, 5, 0, 0, 0, 10, 10, 10)); // Result: true

/*
Description:
Checks if a single 3D point (px, py, pz) is inside a 3D box defined by its starting corner (bx, by, bz) and dimensions: width (bw), height (bh), and depth (bd).
Useful for detecting when a player or NPC walks into a room, enters a warehouse loading bay, or flies through an aerial checkpoint.
Returns true if the point is inside or on the edge of the box, otherwise false.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### AI

#### 2D

##### isInSightRange.js

```javascript
// isInSightRange.js

function isInSightRange(enemyX, enemyY, playerX, playerY, sightRadius)
{
    let dx = playerX - enemyX;
    let dy = playerY - enemyY;
    let distSquared = (dx * dx) + (dy * dy);

    if (distSquared <= sightRadius * sightRadius)
    {
        return true;
    }

    return false;
}

// Example:
// let spotted = isInSightRange(100, 100, 120, 110, 50); // Result: true

/*
Checks whether a player has stepped inside an enemy's detection radius.
Games use this to switch an enemy from a calm patrol state into an alert
or chasing state—and comparing squared distances keeps it blazingly fast.
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

##### moveAway2D.js

```javascript
// moveAway2D.js

function moveAway2D(x1, y1, threatX, threatY, speed)
{
    let dx = x1 - threatX;
    let dy = y1 - threatY;
    let dist = Math.sqrt(dx * dx + dy * dy);

    // If on the exact same spot, push right by default to avoid dividing by zero
    if (dist === 0)
    {
        return { x: x1 + speed, y: y1 };
    }

    let newX = x1 + (dx / dist) * speed;
    let newY = y1 + (dy / dist) * speed;

    return { x: newX, y: newY };
}

// Example:
// let escapePos = moveAway2D(50, 50, 40, 50, 5); // Result: { x: 55, y: 50 }

/*
Moves a 2D character one step directly away from a threat at a steady speed.
Used for fleeing enemies, scared wildlife, or Pac-Man ghosts running away
when the player grabs a power pellet.
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

##### patrolBetweenPoints.js

```javascript
// patrolBetweenPoints.js

function patrolBetweenPoints(enemy, minX, maxX)
{
    enemy.x += enemy.speed * enemy.direction;

    if (enemy.x >= maxX)
    {
        enemy.x = maxX;
        enemy.direction = -1;
    }
    else if (enemy.x <= minX)
    {
        enemy.x = minX;
        enemy.direction = 1;
    }

    return enemy;
}

// Example:
// let guard = { name: 'Drone', x: 50, speed: 2, direction: 1 };
// patrolBetweenPoints(guard, 0, 200);

/*
Moves a game character back and forth between a left and right boundary,
automatically flipping its direction whenever it hits an edge. This is the
classic NES patrol pattern used for platformer enemies and security drones.
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### 3D

##### areFacingEachOther3D.js

```javascript
// areFacingEachOther3D.js

function areFacingEachOther3D(a, b, threshold)
{
    let dx = b.x - a.x;
    let dy = b.y - a.y;
    let dz = b.z - a.z;
    let dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (dist === 0)
    {
        return true;
    }

    let dirX = dx / dist;
    let dirY = dy / dist;
    let dirZ = dz / dist;

    let aLookingAtB = (a.fx * dirX) + (a.fy * dirY) + (a.fz * dirZ);
    let bLookingAtA = (b.fx * -dirX) + (b.fy * -dirY) + (b.fz * -dirZ);

    return aLookingAtB >= threshold && bLookingAtA >= threshold;
}

// Example:
// let player = { x: 0, y: 0, z: 0, fx: 1, fy: 0, fz: 0 };
// let npc = { x: 10, y: 0, z: 0, fx: -1, fy: 0, fz: 0 };
// console.log(areFacingEachOther3D(player, npc, 0.8)); // Result: true

/*
Description:
Checks if two 3D entities (a and b) are mutually facing each other.
Each entity object needs a position (x, y, z) and a normalized forward direction vector (fx, fy, fz).
The threshold (between -1 and 1) sets how direct the eye contact must be (0.8 is a tight stare).
Useful for social NPC reactions, dialogue triggers, and mutual line-of-sight detection.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

##### findNearestTarget3D.js

```javascript
// findNearestTarget3D.js

function findNearestTarget3D(x, y, z, targets)
{
    if (targets.length === 0)
    {
        return null;
    }

    let nearest = targets[0];
    let bestDistSq = Infinity;

    for (let i = 0; i < targets.length; i++)
    {
        let dx = targets[i].x - x;
        let dy = targets[i].y - y;
        let dz = targets[i].z - z;
        let distSq = dx * dx + dy * dy + dz * dz;

        if (distSq < bestDistSq)
        {
            bestDistSq = distSq;
            nearest = targets[i];
        }
    }

    return nearest;
}

// Example:
// let npcs = [{ name: "Franklin", x: 10, y: 20, z: 5 }, { name: "Michael", x: 100, y: 50, z: 10 }];
// console.log(findNearestTarget3D(0, 0, 0, npcs)); // Result: { name: "Franklin", x: 10, y: 20, z: 5 }

/*
Description:
Scans an Array of Objects (targets) with x, y, and z properties and returns the object closest to (x, y, z).
Uses squared 3D distance to skip Math.sqrt() for fast target selection inside a 3D simulation loop.
Returns null if the targets array is empty.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

##### isFacingTarget3D.js

```javascript
// isFacingTarget3D.js

function isFacingTarget3D(x, y, z, forwardX, forwardY, forwardZ, targetX, targetY, targetZ, threshold)
{
    let dx = targetX - x;
    let dy = targetY - y;
    let dz = targetZ - z;
    let dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (dist === 0)
    {
        return true;
    }

    let dirX = dx / dist;
    let dirY = dy / dist;
    let dirZ = dz / dist;

    let dot = (forwardX * dirX) + (forwardY * dirY) + (forwardZ * dirZ);

    return dot >= threshold;
}

// Example:
// console.log(isFacingTarget3D(0, 0, 0, 1, 0, 0, 10, 0, 0, 0.7)); // Result: true

/*
Description:
Checks if a 3D entity at (x, y, z) facing along a normalized forward vector (forwardX, forwardY, forwardZ) is looking toward a target at (targetX, targetY, targetZ).
The threshold (between -1 and 1) sets the cone of vision: 0.7 is roughly a 45-degree cone, 0 is anywhere in front of the entity.
Useful for stealth guards, NPC line-of-sight checks, and camera/turret targeting in 3D worlds.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

##### isInSightRange3D.js

```javascript
// isInSightRange3D.js

function isInSightRange3D(enemyX, enemyY, enemyZ, playerX, playerY, playerZ, sightRadius)
{
    let dx = playerX - enemyX;
    let dy = playerY - enemyY;
    let dz = playerZ - enemyZ;
    let distSquared = (dx * dx) + (dy * dy) + (dz * dz);

    if (distSquared <= sightRadius * sightRadius)
    {
        return true;
    }

    return false;
}

// Example:
// let spotted = isInSightRange3D(0, 0, 0, 10, 5, 10, 20); // Result: true

/*
Checks whether a player has entered an enemy's spherical detection range in
3D space. By comparing squared distances instead of calling Math.sqrt(), it
runs fast enough to check dozens of 3D ships or guards every frame.
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

##### moveAway3D.js

```javascript
// moveAway3D.js

function moveAway3D(x, y, z, threatX, threatY, threatZ, speed)
{
    let dx = x - threatX;
    let dy = y - threatY;
    let dz = z - threatZ;
    let dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (dist === 0)
    {
        return { x: x + speed, y: y, z: z };
    }

    return {
        x: x + (dx / dist) * speed,
        y: y + (dy / dist) * speed,
        z: z + (dz / dist) * speed
    };
}

// Example:
// console.log(moveAway3D(10, 0, 0, 0, 0, 0, 2)); // Result: { x: 12, y: 0, z: 0 }

/*
Description:
Moves an AI entity at (x, y, z) directly away from a threat or target at (threatX, threatY, threatZ) by a given speed.
If the entity is at the exact same position as the threat, it nudges along the X axis to avoid dividing by zero.
Useful for fleeing NPCs, evasive drones, or keeping a safe buffer distance in 3D space.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

##### patrolBetweenPoints3D.js

```javascript
// patrolBetweenPoints3D.js

function patrolBetweenPoints3D(entity, waypoints, speed, arrivalThreshold)
{
    let target = waypoints[entity.currentWaypoint];
    let dx = target.x - entity.x;
    let dy = target.y - entity.y;
    let dz = target.z - entity.z;
    let dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (dist <= arrivalThreshold)
    {
        entity.currentWaypoint = (entity.currentWaypoint + 1) % waypoints.length;
        return entity;
    }

    entity.x = entity.x + (dx / dist) * speed;
    entity.y = entity.y + (dy / dist) * speed;
    entity.z = entity.z + (dz / dist) * speed;

    return entity;
}

// Example:
// let guard = { x: 0, y: 0, z: 0, currentWaypoint: 0 };
// let route = [{ x: 10, y: 0, z: 0 }, { x: 10, y: 10, z: 0 }];
// console.log(patrolBetweenPoints3D(guard, route, 2, 1));

/*
Description:
Moves a 3D AI entity along a looping Array of Objects (AOO) containing 3D waypoint coordinates.
When the entity gets within arrivalThreshold of its current waypoint, it automatically advances to the next waypoint and loops back to 0 at the end.
Useful for patrolling guards, delivery trucks, or hovering drones following a 3D flight path.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### getHighestPriorityAOO.js

```javascript
// getHighestPriorityAOO.js

function getHighestPriorityAOO(actions)
{
    if (actions.length === 0)
    {
        return null;
    }

    let best = actions[0];

    for (let i = 1; i < actions.length; i++)
    {
        if (actions[i].priority > best.priority)
        {
            best = actions[i];
        }
    }

    return best;
}

// Example:
// let tasks = [{ action: "patrol", priority: 2 }, { action: "deliverData", priority: 9 }, { action: "rest", priority: 4 }];
// console.log(getHighestPriorityAOO(tasks)); // Result: { action: "deliverData", priority: 9 }

/*
Description:
Evaluates an Array of Objects (actions) where each object has a numeric priority property and returns the highest-priority action.
Works identically for both 2D and 3D AI agents.
Useful for deterministic Utility AI where an NPC must choose its most urgent task (such as fleeing danger, answering a terminal, or patrolling).
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### pickWeightedActionAOO.js

```javascript
// pickWeightedActionAOO.js

function pickWeightedActionAOO(whichArray)
{
    let totalWeight = 0;

    for (let i = 0; i < whichArray.length; i++)
    {
        totalWeight += whichArray[i].weight;
    }

    let roll = Math.random() * totalWeight;
    let runningTotal = 0;

    for (let i = 0; i < whichArray.length; i++)
    {
        runningTotal += whichArray[i].weight;

        if (roll <= runningTotal)
        {
            return whichArray[i];
        }
    }

    return whichArray[whichArray.length - 1];
}

// Example:
// let bossMoves = [
//     { name: 'Laser', weight: 50 },
//     { name: 'Charge', weight: 35 },
//     { name: 'Shield', weight: 15 }
// ];
// let chosen = pickWeightedActionAOO(bossMoves);

/*
Picks an action from an Array of Objects based on probability weights rather
than equal odds. Classic SNES bosses use this so they favor common attacks
while saving rare, powerful moves for dramatic moments.
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### updateAttentionTimer.js

```javascript
// updateAttentionTimer.js

function updateAttentionTimer(currentTimer, isFocusing, deltaTime, decayRate, maxTime)
{
    let nextTimer = currentTimer;

    if (isFocusing)
    {
        nextTimer = currentTimer + deltaTime;
    }
    else
    {
        nextTimer = currentTimer - (deltaTime * decayRate);
    }

    if (nextTimer < 0)
    {
        nextTimer = 0;
    }
    else if (nextTimer > maxTime)
    {
        nextTimer = maxTime;
    }

    return nextTimer;
}

// Example:
// let stareTime = 0;
// stareTime = updateAttentionTimer(stareTime, true, 0.5, 0.25, 3.0); // Result: 0.5
// console.log(stareTime);

/*
Description:
Tracks how long an entity has maintained focus or attention on a target.
Increases by deltaTime while isFocusing is true, and cools down by (deltaTime * decayRate) when false, clamped between 0 and maxTime.
Works identically in 2D and 3D for staring reactions ("Hey, what are you looking at?"), stealth detection meters, or camera lock-on timers.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### updateStateAOO.js

```javascript
// updateStateAOO.js

function updateStateAOO(enemy, distanceToPlayer, sightRange, lowHealthThreshold)
{
    if (enemy.health <= lowHealthThreshold)
    {
        enemy.state = 'RETREAT';
    }
    else if (distanceToPlayer <= sightRange)
    {
        enemy.state = 'CHASE';
    }
    else
    {
        enemy.state = 'PATROL';
    }

    return enemy.state;
}

// Example:
// let drone = { name: 'Scout', health: 20, state: 'PATROL' };
// updateStateAOO(drone, 45, 100, 25); // Result: 'RETREAT'

/*
Updates a game character's current behavior state based on simple rules like
health and distance. This Finite State Machine pattern is the backbone of
classic game AI, letting enemies smoothly switch between patrolling, chasing,
and retreating.
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

## GEOMETRY

### CIRCLE

#### circleAreaFromCircumference.js

```javascript
// circleAreaFromCircumference.js

function circleAreaFromCircumference(c)
{
    // area = C^2 / (4π)

    let area = Math.pow(c, 2) / (4 * Math.PI);

    return area;
}

//----//

console.log(circleAreaFromCircumference(25.523));

//----//

/*
51.83863734335832
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### circleAreaFromDiameter.js

```javascript
// circleAreaFromDiameter.js

function circleAreaFromDiameter(d)
{
    let area = Math.PI * Math.pow((d / 2), 2);

    return area;
}

//----//

console.log(circleAreaFromDiameter(7.98));

//----//

/*
50.01446920441487
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### circleAreaFromRadius.js

```javascript
// circleAreaFromRadius.js

function circleAreaFromRadius(a)
{
    let area = Math.PI * Math.pow(a, 2);

    return area;
}

//----//

console.log(circleAreaFromRadius(30.25));

//----//

/*
2874.75362757551
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### TEXTURES

### distance2D.js

```javascript
// distance2D.js

function distance2D(x1, y1, x2, y2)
{
    let dx = x2 - x1;
    let dy = y2 - y1;
    return Math.sqrt(dx * dx + dy * dy);
}

// Example:
// console.log(distance2D(0, 0, 3, 4)); // Result: 5

/*
Calculates the exact straight-line distance between two 2D points using the
Pythagorean theorem. Essential for collision detection, radar ranges, and
measuring how close a mouse cursor or game character is to a target.
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### RECTANGLE

#### PERIMETER

##### 001_BEGINNER

###### rectanglePerimeter.js

```javascript
// rectanglePerimeter.js

function rectanglePerimeter(length, width)
{
    let perimeterResult = 2 * (length + width);
    
    return perimeterResult;
}

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

##### 002_INTERMEDIATE

###### rectanglePerimeter.js

```javascript
// rectanglePerimeter.js

function rectanglePerimeter(length, width)
{
    // Convert both inputs to numbers
    let numLength = parseFloat(length);
    
    let numWidth = parseFloat(width);
    
    let perimeterResult = 2 * (numLength + numWidth);
    
    return perimeterResult;
}

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

##### 003_ADVANCED

###### rectanglePerimeter.js

```javascript
// rectanglePerimeter.js

function rectanglePerimeter(length, width)
{
    let numLength = parseFloat(length);

    let numWidth = parseFloat(width);
    
    // Edge Case 1: Did they type words into either box?
    if (isNaN(numLength) || isNaN(numWidth)) {
    return "Error: Both length and width must be valid numbers.";
    }
    
    // Edge Case 2: Are either of the numbers negative or zero?
    if (numLength <= 0 || numWidth <= 0)
    {
        return "Error: Both dimensions must be greater than zero.";
    }
    
    let perimeterResult = 2 * (numLength + numWidth);
    
    return perimeterResult;
}

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

##### 004_PRO

###### rectanglePerimeter.js

```javascript
// rectanglePerimeter.js

function rectanglePerimeter(length, width)
{
    let numLength = parseFloat(length);

    let numWidth = parseFloat(width);
    
    if (isNaN(numLength) || isNaN(numWidth))
    {
        return "Error: Invalid numbers.";
    }

    if (numLength <= 0 || numWidth <= 0)
    {
        return "Error: Must be greater than zero.";
    }
    
    return 2 * (numLength + numWidth);
}
    
// Where are we running?
if (typeof window !== 'undefined')
{
    // We are in a web browser
    console.log("Loaded in Browser Environment");
}
else if (typeof process !== 'undefined')
{
    // We are in a Node.js server/terminal
    module.exports = rectanglePerimeter;

    console.log("Loaded in Node.js Environment");
}

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### rectangleArea.js

```javascript
// rectangleArea.js

function rectangleArea(a, b)
{
    let area = a * b;

    return area;
}

//----//

console.log(rectangleArea(4.3, 8.7));

//----//

/*
37.41
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### rectanglePerimeter.js

```javascript
// rectanglePerimeter.js

function rectanglePerimeter(a, b)
{
    let perimeter = (2 * a) + (2 * b);

    return perimeter;
}

//----//

console.log(rectanglePerimeter(20.7, 8.25));

//----//

/*
57.9
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

## IMAGE

### imgAllFiltersSet.js

```javascript
// imgAllFiltersSet.js

// define filter sets as objects
let filters001 =
{
    // brightness: normal 1, 1.5 = 150%
    // min = 0, max = 10
    brightness: 1.5,

    // contrast: normal 1, 1.2 = 120%
    // min = 0, max = 10
    contrast: 1.2, 

    // saturate: color intensity
    // min = 0, max = 10
    saturate: 1.5, 

    // grayscale: 0 = no grayscale, 1 = fully gray
    // min = 0, max = 1
    grayscale: 0,

    // sepia: 0 = none, 1 = full sepia
    // min = 0, max = 1
    sepia: 0.1, 

    // hueRotate: degrees for hue rotation
    // min = 0, max = 360
    hueRotate: 30,

    // invert: 0 = no invert, 1 = full invert
    // min = 0, max = 1
    invert: 0,

    // opacity: 0 = transparent, 1 = opaque
    // min = 0, max = 1
    opacity: 0.9,

    // blur: blur radius in px
    // min = 0, max = 100
    blur: 0,

    // dropShadow: CSS drop shadow string (offset-x offset-y blur-radius color)
    // min = no shadow (0px 0px 0px transparent), max = any visually valid value
    dropShadow: '5px 5px 5px rgba(0, 0, 0, 0.5)'
};

// applys a filter set to all images
function imgAllFiltersSet(filterSet)
{
    let theImages = document.getElementsByTagName('img');

    for (let x = 0; x < theImages.length; x++)
    {
        theImages[x].style.filter =
        'brightness(' + filterSet.brightness + ')' +
        ' contrast(' + filterSet.contrast + ')' +
        ' saturate(' + filterSet.saturate + ')' +
        ' grayscale(' + filterSet.grayscale + ')' +
        ' sepia(' + filterSet.sepia + ')' +
        ' hue-rotate(' + filterSet.hueRotate + 'deg)' +
        ' invert(' + filterSet.invert + ')' +
        ' opacity(' + filterSet.opacity + ')' +
        ' blur(' + filterSet.blur + 'px)' +
        ' drop-shadow(' + filterSet.dropShadow + ')';
    }
}

//----//

imgAllFiltersSet(filters001);

//----//


// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### imgBrightnessContrastSet.js

```javascript
// imgBrightnessContrastSet.js

function imgBrightnessContrastSet()
{
    let theImages = document.getElementsByTagName('img');

    for (let x = 0; x < theImages.length; x++)
    {
        theImages[x].style.filter = 'contrast(120%) brightness(150%)';
    }
}

//----//

imgBrightnessContrastSet();

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### imgGrayScaleSet.js

```javascript
// imgGrayScaleSet.js

function imgGrayScaleSet()
{
    let theImages = document.getElementsByTagName('img');

    for (let x = 0; x < theImages.length; x++)
    {
        theImages[x].style.filter = 'grayscale(100%)';
    }
}

//----//

imgGrayScaleSet();

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

## INFO

### getTitleOfPage.js

```javascript
// getTitleOfPage.js

function getTitleOfPage()
{
    let theTitle = document.title;
    return theTitle;
}

//----//

console.log(getTitleOfPage());

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### getURL.js

```javascript
// getURL.js

function getURL()
{
    let url = window.location.href;
    return url;
}

//----//

console.log(getURL());

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### howManyElements.js

```javascript
// howManyElements.js

function howManyElements()
{
    let elements = document.getElementsByTagName('*');

    let elementCount = elements.length;

    return elementCount;
}

//----//

console.log(howManyElements());

//----//

/*
2731
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### howManySpecifiedElements.js

```javascript
// howManySpecifiedElements.js

function howManySpecifiedElements(whichElementType)
{
    let elements = document.getElementsByTagName(whichElementType);

    let elementCount = elements.length;

    return elementCount;
}

//----//

console.log(howManySpecifiedElements('div'));

//----//

/*
1351
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

## MATH

### ARITHMETIC

#### factorial.js

```javascript
// factorial.js

function factorial(n)
{
    if (n < 0)
    {
        // factorial is not defined for negative numbers
        return undefined;
    }

    // initialize result as 1 (0! and 1! both equal 1)
    let result = 1;

    // multiply result by every integer from 2 up to n
    for (let i = 2; i <= n; i++)
    {
        // multiply current result by i
        result *= i;
    }

    // return the final factorial value
    return result;
}

//----//

// example usage: factorial of 8
console.log(factorial(8));

//----//

/*
40320
*/

//----//

// calculates the factorial of a number

//----//

// calculates the factorial of a non-negative integer n

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### gcd.js

```javascript
// gcd.js

function gcd(a, b)
{
    // loop continues until b becomes 0
    while (b !== 0)
    {
        // temporarily store the value of b
        let temp = b;

        // set b to the remainder of a divided by b
        // this is the Euclidean algorithm step
        b = a % b;

        // update a to the previous value of b
        a = temp;
    }

    // when b is 0, a contains the GCD
    return a;
}

//----//

// example usage: GCD of 5 and 10
console.log(gcd(5, 10));

//----//

/*
5
*/

//----//

// computes the greatest common divisor of two numbers

//----//

// computes the greatest common divisor (GCD) of two integers a and b

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### isEven.js

```javascript
// isEven.js

// checks if a number n is even
function isEven(n)
{
    // % 2 gives the remainder after dividing by 2
    // even numbers leave a remainder of 0
    // so n % 2 === 0 is true only for even numbers
    let result = n % 2 === 0;

    // return the boolean result
    return result;
}

//----//

// example usage: check if 5 is even
console.log(isEven(5));

//----//

/*
false
*/

//----//

// checks if a number is even

//----//

// % 2 gives the remainder after dividing by 2

// even numbers leave a remainder of 0, so n % 2 === 0 is true only for even numbers

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### isOdd.js

```javascript
// isOdd.js

// checks if a number n is odd
function isOdd(n)
{
    // % 2 gives the remainder after dividing by 2
    // odd numbers leave a remainder of 1
    // so n % 2 !== 0 is true only for odd numbers
    let result = n % 2 !== 0;

    // return the boolean result
    return result;
}

//----//

// example usage: check if 5 is odd
console.log(isOdd(5));

//----//

/*
true
*/

//----//

// checks if a number is odd

//----//

// % 2 gives the remainder after dividing by 2

// odd numbers leave a remainder of 1, so n % 2 !== 0 is true only for odd numbers

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### isPrime.js

```javascript
// isPrime.js

// checks if a number n is prime
function isPrime(n)
{
    // numbers less than 2 are not prime
    if (n < 2)
    {
        return false;
    }

    // loop from 2 up to the square root of n
    // if n is divisible by any of these, it's not prime
    for (let i = 2; i <= Math.floor(Math.sqrt(n)); i++)
    {
        // check if i divides n evenly
        if (n % i === 0)
        {
            // found a divisor, n is not prime
            return false;
        }
    }

    // no divisors found, n is prime
    return true;
}

//----//

// example usage: check if 5 is prime
console.log(isPrime(5));

//----//

/*
true
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### lcd.js

```javascript
// lcd.js

// computes the lowest common denominator (LCD) of two integers a and b
function lcd(a, b)
{
    // ensure a and b are positive
    a = Math.abs(a);
    b = Math.abs(b);

    // start with the larger of a and b as candidate for denominator
    let candidate = a > b ? a : b;

    // loop until candidate is divisible by both a and b
    while (candidate % a !== 0 || candidate % b !== 0)
    {
        // increase candidate by 1 and check again
        candidate += 1;
    }

    // candidate divisible by both a and b is the LCD
    return candidate;
}

//----//

// example usage: LCD of 6 and 8
console.log(lcd(8, 10));

//----//

/*
40
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### lcm.js

```javascript
// lcm.js

// computes the least common multiple (LCM) of two integers a and b
function lcm(a, b)
{
    // ensure a and b are positive
    a = Math.abs(a);
    b = Math.abs(b);

    // start with the first multiple of a
    let multiple = a;

    // loop until multiple is divisible by b
    while (multiple % b !== 0)
    {
        // add a to multiple to check the next candidate
        multiple += a;
    }

    // when divisible by b, we have found the LCM
    return multiple;
}

//----//

// example usage: LCM of 4 and 8
console.log(lcm(4, 8));

//----//

/*
8
*/

//----//

// computes the least common multiple of two numbers

//----//


// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### power.js

```javascript
// power.js

// computes a raised to the power of b (a^b)
function power(a, b)
{
    // if the exponent is 0, any number to the 0th power is 1
    if (b === 0)
    {
        return 1;
    }

    // handle negative exponents
    let isNegative = false;
    if (b < 0)
    {
        isNegative = true;

        // make exponent positive for calculation
        b = -b;
    }

    // initialize result
    let result = 1;

    // multiply a by itself b times
    for (let i = 0; i < b; i++)
    {
        result *= a;
    }

    // if original exponent was negative, return reciprocal
    if (isNegative)
    {
        return 1 / result;
    }

    return result;
}

//----//

// example usage: 2 to the power of 3
console.log(power(2, 3));

// example usage: 2 to the power of -3
console.log(power(2, -3));

//----//

/*
8
0.125
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### product.js

```javascript
// product.js

// computes the product of two numbers a and b
function product(a, b)
{
    // multiply a by b
    let result = a * b;

    // return the result
    return result;
}

//----//

// example usage: product of 7 and 5
console.log(product(7, 5));

//----//

/*
35
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### RANGE

##### clamp.js

```javascript
// clamp.js

function clamp(whichValue, whichMin, whichMax)
{
    if (whichValue < whichMin)
    {
        return whichMin;
    }
    if (whichValue > whichMax)
    {
        return whichMax;
    }
    return whichValue;
}

// Example:
// console.log(clamp(150, 0, 100)); // Result: 100

/*
Locks any number inside a minimum and maximum boundary. Ideal for map zoom limits, volume controls, and keeping game characters inside the screen.
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

##### lerp.js

```javascript
// lerp.js

function lerp(whichStart, whichEnd, whichAmount)
{
    return whichStart + (whichEnd - whichStart) * whichAmount;
}

// Example:
// console.log(lerp(0, 100, 0.25)); // Result: 25

/*
Linear interpolation, calculates a point partway between start and end based on a decimal amount (0.0 to 1.0). The foundation of smooth camera panning, animation, and color blending.
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

##### mapRange.js

```javascript
// mapRange.js

function mapRange(whichValue, inMin, inMax, outMin, outMax)
{
    let percent = (whichValue - inMin) / (inMax - inMin);
    return outMin + percent * (outMax - outMin);
}

// Example:
// console.log(mapRange(50, 0, 100, 200, 800)); // Result: 500

/*
Converts a number from one scale to another: For example, mapping a latitude from -90..90 onto a 0..500 pixel map, or a slider from 0..100 onto an audio frequency from 200..800 Hz.
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting
```

---

#### sum.js

```javascript
// sum.js

// computes the sum of two numbers a and b
function sum(a, b)
{
    // add a and b together
    let result = a + b;

    // return the result
    return result;
}

//----//

// example usage: sum of 7 and 5
console.log(sum(7, 5));

//----//

/*
12
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### RANDOM

#### randomFloatMinMax.js

```javascript
// randomFloatMinMax.js

// generates a random floating-point number between min and max (inclusive of min, exclusive of max)
function randomFloatMinMax(min, max)
{
    // Math.random() generates a decimal between 0 (inclusive) and 1 (exclusive)
    // multiplying by (max - min) scales the range to the desired width
    // adding min shifts the range to start at min instead of 0
    let randomFloat = Math.random() * (max - min) + min;

    // return the resulting random float
    return randomFloat;
}

//----//

// example usage: random float between 1 and 10
console.log(randomFloatMinMax(1, 10));

//----//

/*
3.746128394  (example output will vary)
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### randomIntMinMax.js

```javascript
// randomIntMinMax.js

// generates a random integer between min and max (inclusive)
function randomIntMinMax(min, max)
{
    // Math.random() generates a decimal between 0 (inclusive) and 1 (exclusive)
    // multiplying by (max - min + 1) scales the range to include max
    // Math.floor rounds down to the nearest integer
    // adding min shifts the range to start at min instead of 0
    let randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;

    // return the resulting random number
    return randomNumber;
}

//----//

// example usage: random number between 1 and 100
console.log(randomIntMinMax(1, 100));

//----//

/*
57
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### STATISTICS

#### calculateMean.js

```javascript
// calculateMean.js

function calculateMean(numbers)
{
    // check if the input is missing or if the array is empty
    if (!numbers || numbers.length === 0)
    {
        // no mean to calculate, return null
        return null;
    }

    // set up a variable to keep the total sum of all numbers
    let sum = 0;

    // loop through each number in the array
    for (let i = 0; i < numbers.length; i++)
    {
        // add the current number to the total sum
        sum = sum + numbers[i];
    }

    // calculate the mean by dividing the total sum by the number of items
    let mean = sum / numbers.length;

    // return the calculated mean
    return mean;
}

//----//

console.log(calculateMean([10, 20, 30, 40]));

//----//

/*
25
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### calculateMedian.js

```javascript
// calculateMedian.js

function calculateMedian(numbers)
{
    // check if the input is missing or if the array is empty
    if (!numbers || numbers.length === 0)
    {
        // no median to calculate, return null
        return null;
    }

    // make a copy of the array and sort it in ascending order
    let sorted = numbers.slice().sort(function(a, b)
    {
        return a - b;
    });

    // store the middle index of the array
    let middleIndex = Math.floor(sorted.length / 2);

    // check if the number of items is odd
    if (sorted.length % 2 !== 0)
    {
        // return the middle number for odd length arrays
        return sorted[middleIndex];
    }

    // if even, calculate the average of the two middle numbers
    let median = (sorted[middleIndex - 1] + sorted[middleIndex]) / 2;

    // return the median
    return median;
}

//----//

// odd count
console.log(calculateMedian([10, 20, 30, 40, 50]));

// even count
console.log(calculateMedian([10, 20, 30, 40]));

//----//

/*
30
25
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### calculateMode.js

```javascript
// calculateMode.js

function calculateMode(numbers)
{
    // check if input is missing or empty
    if (!numbers || numbers.length === 0)
    {
        // return null if there is no data to process
        return null;
    }

    // create an empty object to store frequency of each number
    let frequencyMap = {};

    // loop through each number in the array
    for (let i = 0; i < numbers.length; i++)
    {
        let num = numbers[i];

        // if the number is already in the map, increase its count
        if (frequencyMap[num])
        {
            frequencyMap[num] = frequencyMap[num] + 1;
        }
        else
        {
            // otherwise, set its count to 1
            frequencyMap[num] = 1;
        }
    }

    // find the highest frequency
    let maxFrequency = 0;

    // loop through the frequency map using traditional for loop
    let keys = Object.keys(frequencyMap);
    for (let i = 0; i < keys.length; i++)
    {
        let key = keys[i];
        let freq = frequencyMap[key];

        if (freq > maxFrequency)
        {
            maxFrequency = freq;
        }
    }

    // now collect all numbers that have the max frequency
    let modes = [];

    for (let i = 0; i < keys.length; i++)
    {
        let key = keys[i];
        let freq = frequencyMap[key];

        if (freq === maxFrequency)
        {
            // convert key back to number and add to result
            modes.push(Number(key));
        }
    }

    // return the array of mode(s)
    return modes;
}

//----//

// example usage with a tie between 3 and 7
console.log(calculateMode([3, 7, 3, 1, 7, 2]));

//----//

/*
Array [3, 7]
0: 3
1: 7
length: 2
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### calculateRange.js

```javascript
// calculateRange.js

function findMax(numbers)
{
    // check if array is empty or missing
    if (!numbers || numbers.length === 0)
    {
        return null;
    }

    // assume first value is the maximum
    let max = numbers[0];

    // loop through the rest of the numbers
    for (let i = 1; i < numbers.length; i++)
    {
        // if current number is greater than max, update max
        if (numbers[i] > max)
        {
            max = numbers[i];
        }
    }

    return max;
}

function findMin(numbers)
{
    // check if array is empty or missing
    if (!numbers || numbers.length === 0)
    {
        return null;
    }

    // assume first value is the minimum
    let min = numbers[0];

    // loop through the rest of the numbers
    for (let i = 1; i < numbers.length; i++)
    {
        // if current number is less than min, update min
        if (numbers[i] < min)
        {
            min = numbers[i];
        }
    }

    return min;
}

function calculateRange(numbers)
{
    // get the maximum number
    let max = findMax(numbers);

    // get the minimum number
    let min = findMin(numbers);

    // if either is null, the input is invalid
    if (max === null || min === null)
    {
        return null;
    }

    // return the difference between max and min
    return max - min;
}

//----//

console.log(calculateRange([40, 30, 23, 45]));

//----//

/*
22
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### calculateSingleMode.js

```javascript
// calculateSingleMode.js

function calculateSingleMode(numbers)
{
    if (!numbers || numbers.length === 0)
    {
        return null;
    }

    let frequencyMap = {};
    for (let i = 0; i < numbers.length; i++)
    {
        let num = numbers[i];
        if (frequencyMap[num])
        {
            frequencyMap[num] = frequencyMap[num] + 1;
        }
        else
        {
            frequencyMap[num] = 1;
        }
    }

    let maxFrequency = 0;
    let mode = null;

    let keys = Object.keys(frequencyMap);
    for (let i = 0; i < keys.length; i++)
    {
        let key = keys[i];
        let freq = frequencyMap[key];

        if (freq > maxFrequency)
        {
            maxFrequency = freq;
            mode = Number(key);
        }
    }

    return mode;
}

// returns 2 (ignores 3)
console.log(calculateSingleMode([1, 2, 2, 3, 3])); 

//----//

/*
2
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### calculateSum.js

```javascript
// calculateSum.js

function calculateSum(numbers)
{
    // check if array is empty or missing
    if (!numbers || numbers.length === 0)
    {
        return null;
    }

    // start with a sum of 0
    let sum = 0;

    // loop through each number in the array
    for (let i = 0; i < numbers.length; i++)
    {
        // add the current number to the sum
        sum = sum + numbers[i];
    }

    // return the final total
    return sum;
}

//----//

console.log(calculateSum([40, 30, 23, 45]));

//----//

/*
138
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### findMax.js

```javascript
// findMax.js

function findMax(numbers)
{
    // check if the input is missing or if the array is empty
    if (!numbers || numbers.length === 0)
    {
        // nothing to return
        // list is empty or missing
        return null;
    }

    // assume the first number in the list is the largest to start
    let max = numbers[0];

    // loop through the rest of the numbers starting from index 1
    for (let i = 1; i < numbers.length; i++)
    {
        // if the current number is greater than the current max
        if (numbers[i] > max)
        {
            // update max to the new higher number
            max = numbers[i];
        }
    }

    // return the largest number found
    return max;
}

//----//

console.log(findMax([40, 30, 23, 45]));

//----//

/*
45
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### findMin.js

```javascript
// findMin.js

function findMin(numbers)
{
    // check if the array is missing or empty
    if (!numbers || numbers.length === 0)
    {
        // return null if there is no data to process
        return null;
    }

    // start by assuming the first number is the smallest
    let min = numbers[0];

    // go through each number in the array starting from index 1
    for (let i = 1; i < numbers.length; i++)
    {
        // if the current number is less than our current minimum
        if (numbers[i] < min)
        {
            // update the minimum value to this smaller number
            min = numbers[i];
        }
    }

    // after checking all numbers, return the smallest one
    return min;
}

//----//

console.log(findMin([40, 30, 23, 45]));

//----//

/*
23
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

## MOUSE

### mousePosGet.js

```javascript
// mousePosGet.js

function mousePosGet(event)
{
    let mousePos =
    {
        x: event.pageX,
        y: event.pageY
    };

    // return mouse coordinates as an object
    return mousePos;
}

//----//

// attach event listener
window.addEventListener("click", function(event)
{
    let pos = mousePosGet(event);

    console.log(pos);
}, false);

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

## STYLE

### styleElementType.js

```javascript
// styleElementType.js

function styleElementType(whichElementType, whichBgColor, whichTextColor)
{
    let elements = document.getElementsByTagName(whichElementType);

    for (let x = 0; x < elements.length; x++)
    {
        elements[x].style.backgroundColor = whichBgColor;

        elements[x].style.color = whichTextColor;
    }
}

styleElementType('a', 'rgb(0, 255, 255)', 'black');

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### styleLinks.js

```javascript
// styleLinks.js

function styleLinks(whichBgColor, whichTextColor)
{
    let links = document.getElementsByTagName('a');

    for (let x = 0; x < links.length; x++)
    {
        links[x].style.backgroundColor = whichBgColor;

        links[x].style.color = whichTextColor;
    }
}

styleLinks('black', 'white');

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### styleTextColor.js

```javascript
// styleTextColor.js

function styleTextColor(whichColor)
{
    let ourStyle = document.createElement("style");

    ourStyle.textContent = "body * { color: " + whichColor + " !important; }";

    document.head.append(ourStyle);
}

//----//

styleTextColor("aqua");

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

## TEXT

### averageSentenceLength.js

```javascript
// averageSentenceLength.js

function averageSentenceLength(text)
{
    // check if the input is missing or not a string
    if (!text || typeof text !== 'string')
    {
        return 0;
    }

    // split the text into sentences using punctuation as delimiters
    let sentences = text.split(/[.!?]+/);

    // create a counter for total words
    let totalWords = 0;

    // create a counter for valid sentences (non empty after trimming)
    let sentenceCount = 0;

    // loop through each sentence
    for (let i = 0; i < sentences.length; i++)
    {
        // trim whitespace from the sentence
        let sentence = sentences[i].trim();

        // skip empty sentences
        if (sentence.length === 0)
        {
            continue;
        }

        // split the sentence into words by spaces
        let words = sentence.split(/\s+/);

        // add the number of words in this sentence to total
        totalWords = totalWords + words.length;

        // increment valid sentence counter
        sentenceCount = sentenceCount + 1;
    }

    // if there are no valid sentences, return 0
    if (sentenceCount === 0)
    {
        return 0;
    }

    // calculate average with decimal precision
    let average = totalWords / sentenceCount;

    // return the average rounded to 2 decimal places
    return Number(average.toFixed(2));
}

//----//

let exampleText = "This is the first sentence. Here's the second! Is this the third one? Yes, it is.";

console.log(averageSentenceLength(exampleText));

//----//

/*
4.00
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### capitalizeWords.js

```javascript
// capitalizeWords.js

function capitalizeWords(text)
{
    // check if the input is missing or not a string
    if (!text || typeof text !== 'string')
    {
        // return empty string if input is invalid
        return '';
    }

    // split the text into words using space as separator
    let words = text.split(' ');

    // create a new array to hold the capitalized words
    let capitalizedWords = [];

    // loop through each word
    for (let i = 0; i < words.length; i++)
    {
        let word = words[i];

        if (word.length > 0)
        {
            // capitalize the first letter and add the rest of the word
            let capitalized = word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();

            // add the capitalized word to the array
            capitalizedWords.push(capitalized);
        }
        else
        {
            // if the word is empty (extra space), push it as-is
            capitalizedWords.push('');
        }
    }

    // join the capitalized words back into a string
    let result = capitalizedWords.join(' ');

    // return the final string
    return result;
}

//----//

console.log(capitalizeWords("hello world from javascript"));

//----//

/*
Hello World From Javascript
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### convertToCamelCase.js

```javascript
// convertToCamelCase.js

function convertToCamelCase(text)
{
    // check if input is missing or not a string
    if (!text || typeof text !== 'string')
    {
        // return empty string if input is invalid
        return '';
    }

    // split the text into words using space, underscore, or hyphen
    let words = text.split(/[\s_-]+/);

    // convert the first word to lowercase
    let camelCase = words[0].toLowerCase();

    // loop through remaining words and capitalize the first letter of each
    for (let i = 1; i < words.length; i++)
    {
        let word = words[i].toLowerCase();
        camelCase = camelCase + word.charAt(0).toUpperCase() + word.slice(1);
    }

    // return the camelCase result
    return camelCase;
}

//----//

// helloWorld
console.log(convertToCamelCase("hello world"));

// convertToCamelCase
console.log(convertToCamelCase("convert_to_camel_case"));

// convertToCamelCase
console.log(convertToCamelCase("Convert-To-Camel-Case"));

//----//

/*
helloWorld
convertToCamelCase
convertToCamelCase
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### convertToSnakeCase.js

```javascript
// convertToSnakeCase.js

function convertToSnakeCase(text)
{
    // check if input is missing or not a string
    if (!text || typeof text !== 'string')
    {
        // return empty string if input is invalid
        return '';
    }

    // replace camelCase with space before uppercase letters
    text = text.replace(/([a-z])([A-Z])/g, '$1 $2');

    // convert text to lowercase and replace spaces, hyphens, or underscores with a single underscore
    let snakeCase = text.toLowerCase().replace(/[\s\-]+/g, '_');

    // return the converted text
    return snakeCase;
}

//----//

// hello_world
console.log(convertToSnakeCase("hello world"));

// convert_to_snake_case
console.log(convertToSnakeCase("convertToSnakeCase"));

// convert_to_snake_case
console.log(convertToSnakeCase("Convert-To_Snake Case"));

//----//

/*
hello_world
convert_to_snake_case
convert_to_snake_case
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### countConsonants.js

```javascript
// countConsonants.js

function countConsonants(text)
{
    // check if input is missing or not a string
    if (!text || typeof text !== "string")
    {
        return 0;
    }

    // convert the text to lowercase
    let lowerText = text.toLowerCase();

    // define all the consonant letters
    let consonants = "bcdfghjklmnpqrstvwxyz";

    // start with 0 consonants
    let count = 0;

    // loop through each character
    for (let i = 0; i < lowerText.length; i++)
    {
        // check if the character is a consonant
        if (consonants.indexOf(lowerText[i]) !== -1)
        {
            count = count + 1;
        }
    }

    // return the number of consonants
    return count;
}

//----//


console.log(countConsonants("hello world"));

// 0
console.log(countConsonants("AEIOU"));

// 5
console.log(countConsonants("BCDFG"));

// 0
console.log(countConsonants("123!@#"));

// 9
console.log(countConsonants("The quick fox"));

//----//

/*
7
0
5
0
9
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### countSentences.js

```javascript
// countSentences.js

function countSentences(text)
{
    // check if input is missing or not a string
    if (!text || typeof text !== 'string')
    {
        // return 0 if input is invalid
        return 0;
    }

    // split the text into possible sentences using . ? or ! followed by a space or end of string
    let sentences = text.split(/[.!?](\s|$)/);

    // count only non empty trimmed parts
    let count = 0;

    for (let i = 0; i < sentences.length; i++)
    {
        let part = sentences[i].trim();

        if (part.length > 0)
        {
            count = count + 1;
        }
    }

    // return the total sentence count
    return count;
}

//----//

let paragraph = "Hello! How are you doing? This is an example. It's simple, right?";

console.log(countSentences(paragraph));

//----//

/*
4
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### countVowels.js

```javascript
// countVowels.js

function countVowels(text)
{
    // check if the input is missing or not a string
    if (!text || typeof text !== "string")
    {
        return 0;
    }

    // define the set of vowels
    let vowels = "aeiouAEIOU";

    // keep track of the count
    let count = 0;

    // loop through each character in the string
    for (let i = 0; i < text.length; i++)
    {
        // check if the current character is a vowel
        if (vowels.indexOf(text[i]) !== -1)
        {
            count = count + 1;
        }
    }

    // return the number of vowels found
    return count;
}

//----//

// 3
console.log(countVowels("hello world"));

// 5
console.log(countVowels("JAVASCRIPT IS FUN"));

// 7
console.log(countVowels("This is a test message"));

// 0
console.log(countVowels("12345"));

//----//

/*
3
5
7
0
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### countWordOccurrences.js

```javascript
// countWordOccurrences.js

function countWordOccurrences(text, wordToCount)
{
    // if either input is missing, return 0
    if (!text || !wordToCount)
    {
        return 0;
    }

    // convert both text and word to lowercase to make the search case-insensitive
    let lowerText = text.toLowerCase();
    let lowerWord = wordToCount.toLowerCase();

    // split the text into words using space or punctuation
    let words = lowerText.split(/\W+/);

    // set up a counter
    let count = 0;

    // go through each word in the array
    for (let i = 0; i < words.length; i++)
    {
        // if the word matches, increment the counter
        if (words[i] === lowerWord)
        {
            count = count + 1;
        }
    }

    // return the total count
    return count;
}

//----//

let sampleText = "This is a test. This test is only a test.";

// 3
console.log(countWordOccurrences(sampleText, "test"));

// 2
console.log(countWordOccurrences(sampleText, "is"));

// 1
console.log(countWordOccurrences(sampleText, "only"));

//----//

/*
3
2
1
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### countWords.js

```javascript
// countWords.js

function countWords(text)
{
    // check if input is missing or not a string
    if (!text || typeof text !== "string")
    {
        return 0;
    }

    // trim leading and trailing spaces
    // split by one or more whitespace characters using regex
    let words = text.trim().split(/\s+/);

    // if the result is an empty string, return 0
    if (words[0] === "")
    {
        return 0;
    }

    // return the number of words
    return words.length;
}

//----//

// 2
console.log(countWords("hello world"));

// 4
console.log(countWords("the quick brown fox"));

// 4
console.log(countWords("   lots   of   spaces   here  "));

// 0
console.log(countWords(""));

// 1
console.log(countWords("one"));

//----//

/*
2
4
4
0
1
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### getAllLongestWords.js

```javascript
// getAllLongestWords.js

function getAllLongestWords(text)
{
    // check if text is missing or not a string
    if (!text || typeof text !== 'string')
    {
        // return an empty array for invalid input
        return [];
    }

    // remove punctuation and split text into words
    let words = text.replace(/[^\w\s]/g, '').split(' ');

    // initialize an array to hold the longest words
    let longestWords = [];

    // keep track of the length of the longest word found
    let maxLength = 0;

    // loop through each word
    for (let i = 0; i < words.length; i++)
    {
        let currentWord = words[i];

        // skip empty words caused by multiple spaces
        if (currentWord.length === 0)
        {
            continue;
        }

        if (currentWord.length > maxLength)
        {
            // found a new longer word, reset the list
            longestWords = [currentWord];
            maxLength = currentWord.length;
        }
        else if (currentWord.length === maxLength)
        {
            // found another word with same max length, add it
            longestWords.push(currentWord);
        }
    }

    // return the array of longest words
    return longestWords;
}

//----//

console.log(getAllLongestWords("The quick brown fox jumped over the sleepy lazy dog."));

//----//

/*
[ 'jumped', 'sleepy' ]
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### getAllShortestWords.js

```javascript
// getAllShortestWords.js

function getAllShortestWords(text)
{
    // check if text is missing or not a string
    if (!text || typeof text !== 'string')
    {
        // return an empty array for invalid input
        return [];
    }

    // remove punctuation and split the text into words
    let words = text.replace(/[^\w\s]/g, '').split(' ');

    // filter out empty words
    let validWords = [];

    for (let i = 0; i < words.length; i++)
    {
        if (words[i].length > 0)
        {
            validWords.push(words[i]);
        }
    }

    // if no valid words, return empty array
    if (validWords.length === 0)
    {
        return [];
    }

    // initialize list of shortest words and minimum length
    let shortestWords = [];
    let minLength = validWords[0].length;

    for (let i = 0; i < validWords.length; i++)
    {
        let word = validWords[i];

        if (word.length < minLength)
        {
            shortestWords = [word];
            minLength = word.length;
        }
        else if (word.length === minLength)
        {
            shortestWords.push(word);
        }
    }

    // return all shortest words
    return shortestWords;
}

//----//

console.log(getAllShortestWords("I am a human that enjoys code very much."));

//----//

/*
[ 'I', 'a' ]
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### getAverageWordLength.js

```javascript
// getAverageWordLength.js

function getAverageWordLength(text)
{
    // check if input is missing or not a string
    if (!text || typeof text !== 'string')
    {
        // return 0 if input is invalid
        return 0;
    }

    // convert text to lowercase to normalize
    let lowerText = text.toLowerCase();

    // split text into words by non word characters
    let words = lowerText.split(/\W+/);

    // total length of all words combined
    let totalLength = 0;

    // count of valid words
    let wordCount = 0;

    // loop through each word
    for (let i = 0; i < words.length; i++)
    {
        // current word
        let word = words[i];

        // skip empty strings from split
        if (word.length === 0)
        {
            continue;
        }

        // add word length to total length
        totalLength = totalLength + word.length;

        // increment valid word count
        wordCount = wordCount + 1;
    }

    // if no valid words, return 0
    if (wordCount === 0)
    {
        return 0;
    }

    // calculate average word length as a number
    let average = totalLength / wordCount;

    // return the average word length
    return average;
}

//----//

let sampleText = "Hello world! This is a simple test.";

console.log(getAverageWordLength(sampleText));

//----//

/*
3.857142857142857
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### getInitials.js

```javascript
// getInitials

function getInitials(fullName)
{
    // check if input is missing or not a string
    if (!fullName || typeof fullName !== "string")
    {
        return "";
    }

    // split the name by spaces
    let parts = fullName.trim().split(" ");

    // create a variable to hold the initials
    let initials = "";

    // loop through each part of the name
    for (let i = 0; i < parts.length; i++)
    {
        // make sure the part has at least one character
        if (parts[i].length > 0)
        {
            // add the first character of the part to the initials
            initials = initials + parts[i][0];
        }
    }

    // return the initials in uppercase
    return initials.toUpperCase();
}

//----//

// JD
console.log(getInitials("john doe"));

// CT
console.log(getInitials("Christopher Topalian"));

// ABC
console.log(getInitials("alice b. cooper"));

// RS
console.log(getInitials("robert smith "));

// <empty string>
console.log(getInitials(""));

//----//

/*
JD
CT
ABC
RS
<empty string>
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### getLongestWord.js

```javascript
// getLongestWord.js

function getLongestWord(text)
{
    // check if text is missing or not a string
    if (!text || typeof text !== 'string')
    {
        // return empty string for invalid input
        return '';
    }

    // remove punctuation and split text into words
    let words = text.replace(/[^\w\s]/g, '').split(' ');

    // initialize a variable to keep track of the longest word
    let longest = '';

    // loop through each word
    for (let i = 0; i < words.length; i++)
    {
        let currentWord = words[i];

        // check if the current word is longer than the current longest
        if (currentWord.length > longest.length)
        {
            longest = currentWord;
        }
    }

    // return the longest word
    return longest;
}

//----//

// jumped
console.log(getLongestWord("The quick brown fox jumped over the lazy dog."));

//----//

/*
jumped
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### getSelectedText.js

```javascript
// getSelectedText.js

function getSelectedText()
{
    let selectedText = window.getSelection().toString();

    return selectedText;
}

//----//

console.log(getSelectedText());

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### getSelectedTextMouseUp.js

```javascript
// getSelectedTextMouseUp.js

function getSelectedText()
{
    let selectedText = window.getSelection().toString();

    return selectedText;
}

//----//

console.log(getSelectedText());

//----//

// add a keyboard listener
window.addEventListener('mouseup', function(event)
{
    console.log(getSelectedText());
});

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### getSelectedTextMouseUpRemovable.js

```javascript
// getSelectedTextMouseUpRemovable.js

function getSelectedText()
{
    let selectedText = window.getSelection().toString();

    return selectedText;
}

//----//

console.log(getSelectedText());

//----//

function mouseUpHandler()
{
    let selectedText = getSelectedText();

    console.log(selectedText);
}

// add the event listener
window.addEventListener("mouseup", mouseUpHandler);

//----//

setTimeout(function()
{
    console.log("removing mouseup listener now");

    // remove the mouseup event listener by referencing the handler function
    window.removeEventListener("mouseup", mouseUpHandler);
}, 30000);

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### getShortestWord.js

```javascript
// getShortestWord.js

function getShortestWord(text)
{
    // check if text is missing or not a string
    if (!text || typeof text !== 'string')
    {
        // return empty string for invalid input
        return '';
    }

    // remove punctuation and split the text into words
    let words = text.replace(/[^\w\s]/g, '').split(' ');

    // filter out any empty strings
    let validWords = [];

    for (let i = 0; i < words.length; i++)
    {
        if (words[i].length > 0)
        {
            validWords.push(words[i]);
        }
    }

    // if no valid words, return empty string
    if (validWords.length === 0)
    {
        return '';
    }

    // set initial shortest word
    let shortest = validWords[0];

    // loop through the rest
    for (let i = 1; i < validWords.length; i++)
    {
        if (validWords[i].length < shortest.length)
        {
            shortest = validWords[i];
        }
    }

    // return the shortest word found
    return shortest;
}

//----//

console.log(getShortestWord("The quick brown fox jumped over a lazy dog."));

//----//

/*
a
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### getVocabularyAndSize.js

```javascript
// getVocabularyAndSize.js

function getVocabularyAndSize(text)
{
    // check if input is missing or not a string
    if (!text || typeof text !== 'string')
    {
        // return count 0 and empty array if input is invalid
        return { count: 0, words: [] };
    }

    // convert text to lowercase to normalize
    let lowerText = text.toLowerCase();

    // split text into words by non-word characters
    let words = lowerText.split(/\W+/);

    // create an object to store unique words
    let uniqueWords = {};

    // loop through each word
    for (let i = 0; i < words.length; i++)
    {
        // current word
        let word = words[i];

        // skip empty strings from split
        if (word.length === 0)
        {
            continue;
        }

        // add word to uniqueWords object as a key
        uniqueWords[word] = true;
    }

    // get array of unique words
    let uniqueWordList = Object.keys(uniqueWords);

    // return object with count and list of words
    return { count: uniqueWordList.length, words: uniqueWordList };
}

//----//

let sampleText = "Hello hello world! This is a test. Test, test.";

let result = getVocabularyAndSize(sampleText);

console.log("vocabulary size: " + result.count);

console.log("words: " + result.words.join(", "));

//----//

/*
vocabulary size: 6
words: hello, world, this, is, a, test
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### getVocabularySize.js

```javascript
// getVocabularySize.js

function getVocabularySize(text)
{
    // check if input is missing or not a string
    if (!text || typeof text !== 'string')
    {
        // return 0 if input is invalid
        return 0;
    }

    // convert text to lowercase to normalize
    let lowerText = text.toLowerCase();

    // split text into words by non-word characters
    let words = lowerText.split(/\W+/);

    // create an object to store unique words
    let uniqueWords = {};

    // loop through each word
    for (let i = 0; i < words.length; i++)
    {
        // current word
        let word = words[i];

        // skip empty strings from split
        if (word.length === 0)
        {
            continue;
        }

        // add word to uniqueWords object as a key
        uniqueWords[word] = true;
    }

    // return the count of unique words (vocabulary size)
    return Object.keys(uniqueWords).length;
}

//----//

let sampleText = "Hello hello world! This is a test. Test, test.";

console.log(getVocabularySize(sampleText));

/*
6 
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### getWordFrequencies.js

```javascript
// getWordFrequencies.js

function getWordFrequencies(text)
{
    // if the input is missing or not a string, return an empty object
    if (!text || typeof text !== 'string')
    {
        return {};
    }

    // convert the text to lowercase for case insensitive counting
    let lowerText = text.toLowerCase();

    // split the text into words using regex to remove punctuation
    let words = lowerText.split(/\W+/);

    // create an object to store the frequencies
    let frequencies = {};

    // loop through each word
    for (let i = 0; i < words.length; i++)
    {
        let word = words[i];

        // skip empty strings caused by consecutive punctuation
        if (word.length > 0)
        {
            // if the word is already in the object, increment its count
            if (frequencies[word])
            {
                frequencies[word] = frequencies[word] + 1;
            }
            else
            {
                // otherwise, set the count to 1
                frequencies[word] = 1;
            }
        }
    }

    // return the object with word frequencies
    return frequencies;
}

//----//

let sampleText = "This is a test. This test is only a test.";

// show the frequency of each word
console.log(getWordFrequencies(sampleText));

//----//

/*
{
    this: 2,
    is: 2,
    a: 2,
    test: 3,
    only: 1
}
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### isPalindrome.js

```javascript
// isPalindrome.js

function isPalindrome(text)
{
    // check if the input is missing or not a string
    if (!text || typeof text !== 'string')
    {
        // return false if input is invalid
        return false;
    }

    // convert the text to lowercase and remove non alphanumeric characters
    let cleaned = text.toLowerCase().replace(/[^a-z0-9]/g, '');

    // reverse the cleaned string
    let reversed = '';

    for (let i = cleaned.length - 1; i >= 0; i--)
    {
        reversed = reversed + cleaned.charAt(i);
    }

    // check if the cleaned string is the same as the reversed string
    return cleaned === reversed;
}

//----//

// true
console.log(isPalindrome("Racecar"));

// false
console.log(isPalindrome("Hello"));

// true
console.log(isPalindrome("A man, a plan, a canal, Panama"));

//----//

/*
true
false
true
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### logChars.js

```javascript
// logChars.js

function logChars(whichString)
{
    for (let i = 0; i < whichString.length; i++)
    {
        console.log(whichString[i]);
    }
}

//----//

logChars("Tabitha");

//----//

/*
T
a
b
i
t
h
a
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### NLP

#### getMostCommonWord.js

```javascript
// getMostCommonWord.js

function getMostCommonWord(text)
{
    // check if the input is missing or not a string
    if (!text || typeof text !== 'string')
    {
        // return null if input is invalid
        return null;
    }

    // convert the text to lowercase to make counting case-insensitive
    let lowerText = text.toLowerCase();

    // split the text into words using non-word characters as separators
    let words = lowerText.split(/\W+/);

    // create an object to hold word counts
    let wordCounts = {};

    // loop through each word
    for (let i = 0; i < words.length; i++)
    {
        let word = words[i];

        // skip empty strings from split
        if (word.length === 0)
        {
            continue;
        }

        // if word is already in the object, increment its count
        if (wordCounts[word])
        {
            wordCounts[word] = wordCounts[word] + 1;
        }
        else
        {
            // if word is not in the object, add it with count 1
            wordCounts[word] = 1;
        }
    }

    // create variables to track the most common word and its count
    let mostCommon = null;
    let highestCount = 0;

    // loop through the keys in the wordCounts object
    for (let word in wordCounts)
    {
        // if this word has a higher count than the current highest
        if (wordCounts[word] > highestCount)
        {
            // update the most common word and its count
            mostCommon = word;
            highestCount = wordCounts[word];
        }
    }

    // return the most common word found
    return mostCommon;
}

//----//

let sentence = "This is just a test. This test is only a test.";

console.log(getMostCommonWord(sentence));

//----//

/*
test
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### getMostCommonWords.js

```javascript
// getMostCommonWords.js

function getMostCommonWords(text, topN)
{
    // check if input text is missing or not a string
    if (!text || typeof text !== 'string')
    {
        // return empty array if input invalid
        return [];
    }

    // check if topN is missing or less than 1, default to 1
    if (!topN || topN < 1)
    {
        topN = 1;
    }

    // convert text to lowercase for case insensitive counting
    let lowerText = text.toLowerCase();

    // split text into words by non-word characters
    let words = lowerText.split(/\W+/);

    // object to store word counts
    let wordCounts = {};

    // loop through each word
    for (let i = 0; i < words.length; i++)
    {
        let word = words[i];

        // skip empty strings
        if (word.length === 0)
        {
            continue;
        }

        // increment count if word exists, else set to 1
        if (wordCounts[word])
        {
            wordCounts[word] = wordCounts[word] + 1;
        }
        else
        {
            wordCounts[word] = 1;
        }
    }

    // convert the wordCounts object to an array of [word, count] pairs
    let wordCountPairs = [];

    for (let word in wordCounts)
    {
        wordCountPairs.push([word, wordCounts[word]]);
    }

    // sort the array descending by count
    wordCountPairs.sort(function(a, b)
    {
        return b[1] - a[1];
    });

    // slice the array to get topN words
    let topWords = wordCountPairs.slice(0, topN);

    // return the top words and counts as an array of arrays
    return topWords;
}

//----//

let sentence = "This is a test. This test is only a test.";

console.log(getMostCommonWords(sentence, 3));

//----//

/*
[
  ["test", 3],
  ["this", 2],
  ["is", 2]
]
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### lemmatizeWords.js

```javascript
// lemmatizeWords.js

function lemmatizeWords(text)
{
    // check if the input is missing or not a string
    if (!text || typeof text !== 'string')
    {
        // return an empty array if input is invalid
        return [];
    }

    // convert text to lowercase to normalize
    let lowerText = text.toLowerCase();

    // split text into words using non-word characters
    let words = lowerText.split(/\W+/);

    // manual dictionary of common word forms
    let lemmaDict = {
    'am': 'be',
    'are': 'be',
    'is': 'be',
    'was': 'be',
    'were': 'be',
    'being': 'be',
    'been': 'be',

    'has': 'have',
    'have': 'have',
    'had': 'have',
    'having': 'have',

    'does': 'do',
    'do': 'do',
    'did': 'do',
    'doing': 'do',

    'ran': 'run',
    'running': 'run',

    'ate': 'eat',
    'eating': 'eat',

    'went': 'go',
    'going': 'go',

    'saw': 'see',
    'seeing': 'see',

    'bought': 'buy',
    'buying': 'buy',

    'better': 'good',
    'best': 'good',

    'worse': 'bad',
    'worst': 'bad',

    'people': 'person',
    'mice': 'mouse',
    'geese': 'goose',

    'feet': 'foot',
    'teeth': 'tooth',
    'men': 'man',
    'women': 'woman',

    'happier': 'happy',
    'happiest': 'happy',

    'easier': 'easy',
    'easiest': 'easy'
};


    // create array to hold lemmatized words
    let lemmatizedWords = [];

    // loop through each word
    for (let i = 0; i < words.length; i++)
    {
        let word = words[i];

        // skip empty strings from split
        if (word.length === 0)
        {
            continue;
        }

        // check if the word is in the dictionary, use the lemma if found
        if (lemmaDict[word])
        {
            lemmatizedWords.push(lemmaDict[word]);
        }
        else
        {
            // if no lemma found, keep the original word
            lemmatizedWords.push(word);
        }
    }

    // return the list of lemmatized words
    return lemmatizedWords;
}

//----//

// example usage
let sentence = "The people waited 30 minutes before running after eating their meals while going to the mall.";

console.log(lemmatizeWords(sentence));

//----//

/*
[
    "the", "person", "waited", "30", "minutes", "before", "run", "after", "eat", "their", "meals", "while",
    "go", "to", "the", "mall"
]

*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### removeStopWords.js

```javascript
// removeStopWords.js

function removeStopWords(text)
{
    // check if the input is missing or not a string
    if (!text || typeof text !== 'string')
    {
        // return empty string for invalid input
        return '';
    }

    // define a list of common english stop words
    let stopWords = [
        'a', 'an', 'and', 'are', 'as', 'at', 'be', 'but', 'by','for', 'if', 'in', 'into', 'is', 'it', 'no', 'not', 'of', 'on', 'or', 'such', 'that', 'the', 'their', 'then', 'there', 'these', 'they', 'this', 'to', 'was', 'will', 'with'
    ];

    // convert text to lowercase and split into words
    let words = text.toLowerCase().split(/\s+/);

    // create a new array to store words that are not stop words
    let filteredWords = [];

    // loop through each word
    for (let i = 0; i < words.length; i++)
    {
        let word = words[i];

        // if the word is not a stop word, add it to the result
        if (stopWords.indexOf(word) === -1)
        {
            filteredWords.push(word);
        }
    }

    // join the filtered words back into a string
    let result = filteredWords.join(' ');

    // return the cleaned text
    return result;
}

//----//

let example = "This is a simple test to see how the stop words are removed.";

console.log(removeStopWords(example));

//----//

/*
simple test see how stop words removed
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### stemWords.js

```javascript
// stemWords.js

function stemWords(text)
{
    // check if input is missing or not a string
    if (!text || typeof text !== 'string')
    {
        return '';
    }

    // common suffixes to remove
    let suffixes = ['ing', 'ed', 'es', 's'];

    // split text into words using non-word characters as separators
    let words = text.split(/\W+/);

    // prepare array to hold the stemmed words
    let stemmedWords = [];

    // loop through each word
    for (let i = 0; i < words.length; i++)
    {
        let word = words[i];

        // skip empty words
        if (word.length === 0)
        {
            continue;
        }

        // convert word to lowercase for uniform processing
        let lowerWord = word.toLowerCase();

        // check and remove any matching suffix
        for (let j = 0; j < suffixes.length; j++)
        {
            let suffix = suffixes[j];

            // only remove suffix if the word is longer than the suffix + 1 letter
            if (lowerWord.length > suffix.length + 1 && lowerWord.endsWith(suffix))
            {
                // remove the suffix
                lowerWord = lowerWord.slice(0, lowerWord.length - suffix.length);

                // exit the suffix loop once one is removed
                break;
            }
        }

        // get the length of the word after suffix removal
        let len = lowerWord.length;

        // get the last and second-to-last characters
        let lastChar = lowerWord.charAt(len - 1);
        let secondLastChar = lowerWord.charAt(len - 2);

        // combine them to get the last two letters
        let lastTwo = secondLastChar + lastChar;

        // list of double letter endings we want to preserve
        let preserveDoubles = ['ss', 'll', 'tt'];

        // if the last two letters are the same and not in the preserve list, trim one
        if (len > 2 && lastChar === secondLastChar && preserveDoubles.indexOf(lastTwo) === -1)
        {
            // remove the repeated last character
            lowerWord = lowerWord.slice(0, len - 1);
        }

        // add the stemmed word to the result list
        stemmedWords.push(lowerWord);
    }

    // join all stemmed words into a single string
    return stemmedWords.join(' ');
}

//----//

console.log(stemWords("running jumped cats jumping misses stopping filler butter"));

//----//

/*
run jump cat jump miss stop filler butter
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### tokenizeSentences.js

```javascript
// tokenizeSentences.js

function tokenizeSentences(text)
{
    // check if the input is missing or not a string
    if (!text || typeof text !== 'string')
    {
        // return empty array for invalid input
        return [];
    }

    // trim the text and split it into sentences using punctuation
    let rawSentences = text.trim().split(/[.!?]+/);

    // create a new array to store cleaned sentences
    let sentences = [];

    // loop through each raw sentence
    for (let i = 0; i < rawSentences.length; i++)
    {
        let sentence = rawSentences[i].trim();

        // only add non-empty sentences
        if (sentence.length > 0)
        {
            sentences.push(sentence);
        }
    }

    // return the array of sentences
    return sentences;
}

//----//

let example = "Hello world! How are you doing today? This is a test. Let's go!";

// test it out
console.log(tokenizeSentences(example));

//----//

/*
[
    "Hello world",
    "How are you doing today",
    "This is a test",
    "Let's go"
]
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

#### tokenizeWords.js

```javascript
// tokenizeWords.js

function tokenizeWords(text)
{
    // check if the input is missing or not a string
    if (!text || typeof text !== 'string')
    {
        // return empty array for invalid input
        return [];
    }

    // convert to lowercase and remove punctuation
    let cleaned = text.toLowerCase().replace(/[^\w\s]/g, '');

    // split the cleaned text into words using whitespace
    let words = cleaned.split(/\s+/);

    // filter out any empty strings
    let filteredWords = [];

    for (let i = 0; i < words.length; i++)
    {
        if (words[i].length > 0)
        {
            filteredWords.push(words[i]);
        }
    }

    // return the list of words
    return filteredWords;
}

//----//

let example = "Hello! This is a sample sentence with punctuation, and mixed CASE.";

// test it out
console.log(tokenizeWords(example));

//----//

/*
[
    "hello",
    "this",
    "is",
    "a",
    "sample",
    "sentence",
    "with",
    "punctuation",
    "and",
    "mixed",
    "case"
]
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### RANDOM_TEXT

#### randomMessage.js

```javascript
// randomMessage.js

let greetings =
[
    "Hi",
    "Howdy.",
    "How ya doing?",
    "You having fun?",
    "Glad you are here.",
    "Nice weather today.",
    "It's such a nice day out."
];

function randomMessage(whichArray)
{
    let randomMessage = whichArray[Math.floor(Math.random() * whichArray.length)];

    return randomMessage;
}

//----//

console.log(randomMessage(greetings));

//----//

/*
Glad you are here.
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### removeExtraSpaces.js

```javascript
// removeExtraSpaces.js

function removeExtraSpaces(text)
{
    // check if input is missing or not a string
    if (!text || typeof text !== 'string')
    {
        // return empty string if input is invalid
        return '';
    }

    // replace multiple spaces with a single space and trim leading/trailing spaces
    let cleanedText = text.replace(/\s+/g, ' ').trim();

    // return the cleaned text
    return cleanedText;
}

//----//

// hello world
console.log(removeExtraSpaces("   hello     world   "));

// this is spaced out
console.log(removeExtraSpaces("this  is   spaced   out"));

//----//

/*
hello world
this is spaced out
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### removePunctuation.js

```javascript
// removePunctuation.js

function removePunctuation(text)
{
    // check if input is missing or not a string
    if (!text || typeof text !== "string")
    {
        return "";
    }

    // use a regular expression to remove punctuation characters
    let cleaned = text.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"']/g, "");

    // return the cleaned text
    return cleaned;
}

//----//

// Hello world
console.log(removePunctuation("Hello, world!"));

// Whats going on
console.log(removePunctuation("What's going on?"));

// Remove all punctuation
console.log(removePunctuation("Remove: all! punctuation."));

// No way
console.log(removePunctuation("No... way!!!"));

//----//

/*
Hello world
Whats going on
Remove all punctuation
No way
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### reverseText.js

```javascript
// reverseText.js

function reverseText(text)
{
    // check if input is missing
    if (!text)
    {
        return "";
    }

    // split the text into characters, reverse the array, and join it back into a string
    let reversed = text.split("").reverse().join("");

    // return the reversed string
    return reversed;
}

//----//

// "dlrow olleh"
console.log(reverseText("hello world"));

// "nuf si tpircsavaj"
console.log(reverseText("javascript is fun"));

// "54321"
console.log(reverseText("12345"));

//----//

/*
dlrow olleh
nuf si tpircsavaj
54321
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### swapCase.js

```javascript
// swapCase.js

function swapCase(text)
{
    // check if text is missing or not a string
    if (!text || typeof text !== 'string')
    {
        // return empty string for invalid input
        return '';
    }

    // initialize result string
    let result = '';

    // loop through each character
    for (let i = 0; i < text.length; i++)
    {
        let char = text.charAt(i);

        // check if char is uppercase
        if (char === char.toUpperCase())
        {
            // convert to lowercase
            result = result + char.toLowerCase();
        }
        else
        {
            // convert to uppercase
            result = result + char.toUpperCase();
        }
    }

    // return the swapped case string
    return result;
}

//----//

// hELLO wORLD!
console.log(swapCase("Hello World!"));

//----//

/*
hELLO wORLD!
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### truncateText.js

```javascript
// truncateText.js

function truncateText(text, maxLength)
{
    // check if text is invalid or maxLength is not a number
    if (!text || typeof text !== 'string' || typeof maxLength !== 'number')
    {
        // return empty string if input is invalid
        return '';
    }

    // if text is short enough, return as-is
    if (text.length <= maxLength)
    {
        return text;
    }

    // cut the text and add ellipsis
    let truncated = text.slice(0, maxLength);

    // return the shortened text
    return truncated + '...';
}

//----//

// This is a long sente...
console.log(truncateText("This is a long sentence that needs truncating.", 20));

//----//

/*
This is a long sente...
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

## TIME

### getHours24.js

```javascript
// getHours24.js

function getHours24()
{
    let dateTime = new Date();
    hours = dateTime.getHours();
    return hours;
}

//----//

console.log(getHours24());

//----//

/*
16
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### getMinutes.js

```javascript
// getMinutes.js

function getMinutes()
{
    let dateTime = new Date();
    minutes = dateTime.getMinutes();
    return minutes;
}

//----//

console.log(getMinutes());

//----//

/*
43
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### getSeconds.js

```javascript
// getSeconds.js

function getSeconds()
{
    let dateTime = new Date();
    seconds = dateTime.getSeconds();
    return seconds;
}

//----//

console.log(getSeconds());

//----//

/*
30
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### getTime12.js

```javascript
// getTime12.js

function getTime12()
{
    let currentDate = new Date();
    let hours = currentDate.getHours();
    let minutes = currentDate.getMinutes();
    let seconds = currentDate.getSeconds();
    let amOrPm;

    // am or pm
    if(hours < 12)
    {
        amOrPm = "AM";
    }
    else
    {
        amOrPm = "PM"
    }

    // convert from military time
    if (hours > 12)
    {
        hours -= 12;
    }
    else if (hours === 0)
    {
       hours = 12;
    }

    // add a zero
    if (hours < 10)
    {
        hours = "0" + hours;
    }

    if (minutes < 10)
    {
        minutes = "0" + minutes;
    }

    if (seconds < 10)
    {
        seconds = "0" + seconds;
    }

    let time = hours + ':' + minutes + ':' + seconds + ' ' + amOrPm;

    return time;
}

//----//

console.log(getTime12());

//----//

/*
04:30:09 PM
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### getTime12PST.js

```javascript
// getTime12PST.js

function getTime12PST()
{
    let dateTime = new Date();

    // get UTC time and subtract 8 hours for PST
    let pstDateTime = new Date(dateTime.toLocaleString("en-US", { timeZone: "America/Los_Angeles" }));

    let hours = pstDateTime.getHours();
    let minutes = pstDateTime.getMinutes();
    let seconds = pstDateTime.getSeconds();
    let amOrPm;

    // am or pm
    if(hours < 12)
    {
        amOrPm = "AM";
    }
    else
    {
        amOrPm = "PM";
    }

    // convert from military time
    if (hours > 12)
    {
        hours -= 12;
    }
    else if (hours === 0)
    {
        hours = 12;
    }

    // add a zero
    if (hours < 10)
    {
        hours = "0" + hours;
    }

    if (minutes < 10)
    {
        minutes = "0" + minutes;
    }

    if (seconds < 10)
    {
        seconds = "0" + seconds;
    }

    let time = hours + ':' + minutes + ':' + seconds + ' ' + amOrPm;

    return time;
}

console.log(getTime12PST());

//----//

/*
04:54:27 AM
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### getTime24.js

```javascript
// getTime24.js

function getTime24()
{
    let dateTime = new Date();
    let hours = dateTime.getHours();
    let minutes = dateTime.getMinutes();
    let seconds = dateTime.getSeconds();

    // add a zero at the beginning
    if (hours < 10)
    {
        hours = "0" + hours;
    }

    if (minutes < 10)
    {
        minutes = "0" + minutes;
    }

    if (seconds < 10)
    {
        seconds = "0" + seconds;
    }

    let time = hours + ':' + minutes + ':' + seconds;

    return time;
}

console.log(getTime24());

//----//

/*
16:19:14
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

## VIDEO

### videoBack.js

```javascript
// videoBack.js

function videoBack(whichAmount)
{
    let theTime = document.querySelector('video').currentTime += -whichAmount;
}

//----//

videoBack(5);

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### videoDurationGet.js

```javascript
// videoDurationGet.js

function videoDurationGet()
{
    let theDuration = document.querySelector('video').duration;

    return theDuration;
}

//----//

console.log(videoDurationGet());

//----//

/*
1120.420
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### videoForward.js

```javascript
// videoForward.js

function videoForward(whichAmount)
{
    let theTime = document.querySelector('video').currentTime += whichAmount;
}

//----//

videoForward(5);

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### videoLoopSet.js

```javascript
// videoLoopSet.js

function videoLoopSet(whichLoopSetting)
{
    document.querySelector('video').loop = whichLoopSetting;
}

//----//

videoLoopSet(true);

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### videoMuteGet.js

```javascript
// videoMuteGet.js

function videoMuteGet()
{
    let isMuted = document.querySelector('video').muted;

    return isMuted;
}

//----//

videoMuteGet();

//----//

/*
true
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### videoMuteSet.js

```javascript
// videoMuteSet.js

function videoMuteSet(whichMuteSetting)
{
    document.querySelector('video').muted = whichMuteSetting;
}

//----//

videoMuteSet(true);

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### videoPause.js

```javascript
// videoPause.js

function videoPause()
{
    let theVideo = document.querySelector('video');

    theVideo.pause();
}

//----//

videoPause();

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### videoPlay.js

```javascript
// videoPlay.js

function videoPlay()
{
    let theVideo = document.querySelector('video');

    theVideo.play();
}

//----//

videoPlay();

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### videoSpeedGet.js

```javascript
// videoSpeedGet.js

function videoSpeedGet(whichAmount)
{
    let speed = document.querySelector('video').playbackRate;

    return speed;
}

//----//

videoSpeedGet();

//----//

/*
0.55
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### videoSpeedSet.js

```javascript
// videoSpeedSet.js

function videoSpeedSet(whichAmount)
{
    document.querySelector('video').playbackRate = whichAmount;
}

//----//

videoSpeedSet(0.10);

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### videoTimeGet.js

```javascript
// videoTimeGet.js

function videoTimeGet()
{
    let time = document.querySelector('video').currentTime;

    return time;
}

//----//

console.log(videoTimeGet());

//----//

/*
811.629062
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### videoTimeRndGet.js

```javascript
// videoTimeRndGet.js

function videoTimeRndGet()
{
    let time = document.querySelector('video').currentTime;

    let roundedTime = Math.round(time);

    return roundedTime;
}

//----//

console.log(videoTimeRndGet());

//----//

/*
737
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### videoTimeSet.js

```javascript
// videoSetTime.js

function videoTimeSet(whichSeconds)
{
    document.querySelector('video').currentTime = whichSeconds;
}

//----//

videoTimeSet(60);

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### videoTimeToFixedGet.js

```javascript
// videoTimeToFixedGet.js

function videoTimeToFixedGet()
{
    let time = document.querySelector('video').currentTime;

    let formattedTime = time.toFixed(2);

    return formattedTime;
}

//----//

console.log(videoTimeToFixedGet());

//----//

/*
787.30
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### videoVolumeGet.js

```javascript
// videoVolumeGet.js

function videoVolumeGet()
{
    let theVolume = document.querySelector('video').volume;

    return theVolume;
}

//----//

console.log(videoVolumeGet());

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2025  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

### videoVolumeSet.js

```javascript
// videoVolumeSet.js

function videoVolumeSet(whichId, whichVolume)
{
    let video = document.getElementById(whichId);

    if (whichVolume < 0)
    {
        whichVolume = 0;
    }
    else if (whichVolume > 1)
    {
        whichVolume = 1;
    }

    video.volume = whichVolume;
}

// Example:
// videoVolumeSet('myVideo', 0.5);

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting
```

---

