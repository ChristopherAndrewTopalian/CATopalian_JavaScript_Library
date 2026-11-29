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

