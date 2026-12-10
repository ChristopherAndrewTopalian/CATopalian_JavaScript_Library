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

