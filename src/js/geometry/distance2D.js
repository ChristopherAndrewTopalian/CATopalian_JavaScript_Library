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

