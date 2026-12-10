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

