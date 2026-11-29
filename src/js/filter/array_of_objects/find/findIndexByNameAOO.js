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

