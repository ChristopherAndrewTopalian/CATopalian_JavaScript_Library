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

