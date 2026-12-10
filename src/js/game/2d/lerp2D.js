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

