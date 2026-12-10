// pointInBox3D.js

function pointInBox3D(px, py, pz, bx, by, bz, bw, bh, bd)
{
    return (
        px >= bx &&
        px <= bx + bw &&
        py >= by &&
        py <= by + bh &&
        pz >= bz &&
        pz <= bz + bd
    );
}

// Example:
// console.log(pointInBox3D(5, 5, 5, 0, 0, 0, 10, 10, 10)); // Result: true

/*
Description:
Checks if a single 3D point (px, py, pz) is inside a 3D box defined by its starting corner (bx, by, bz) and dimensions: width (bw), height (bh), and depth (bd).
Useful for detecting when a player or NPC walks into a room, enters a warehouse loading bay, or flies through an aerial checkpoint.
Returns true if the point is inside or on the edge of the box, otherwise false.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting

