// distance3DSquared.js

function distance3DSquared(x1, y1, z1, x2, y2, z2)
{
    let dx = x2 - x1;
    let dy = y2 - y1;
    let dz = z2 - z1;
    return dx * dx + dy * dy + dz * dz;
}

// Example:
// console.log(distance3DSquared(0, 0, 0, 2, 3, 6)); // Result: 49

/*
Description:
Calculates the squared Euclidean distance between two 3D points.
Skips Math.sqrt() for much faster proximity checks and sorting inside a 3D game loop or simulation.
Compare the result against (radius * radius) to check if an NPC, vehicle, or landmark is within range.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting

