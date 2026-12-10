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

