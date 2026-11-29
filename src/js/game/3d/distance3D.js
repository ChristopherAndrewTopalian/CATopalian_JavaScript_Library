// distance3D.js

function distance3D(x1, y1, z1, x2, y2, z2)
{
    let dx = x2 - x1;
    let dy = y2 - y1;
    let dz = z2 - z1;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

// Example:
// console.log(distance3D(0, 0, 0, 2, 3, 6)); // Result: 7

/*
Calculates the exact straight-line distance between two points in 3D space.
Used for 3D radar ranges, aggro radius, audio falloff, and checking how close
a camera or player is to an object.
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting

