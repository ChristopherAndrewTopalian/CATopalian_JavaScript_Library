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

