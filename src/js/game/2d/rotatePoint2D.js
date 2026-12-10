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

