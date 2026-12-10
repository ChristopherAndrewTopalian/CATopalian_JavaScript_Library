// lerp3D.js

function lerp3D(x1, y1, z1, x2, y2, z2, t)
{
    return {
        x: x1 + (x2 - x1) * t,
        y: y1 + (y2 - y1) * t,
        z: z1 + (z2 - z1) * t
    };
}

// Example:
// console.log(lerp3D(0, 0, 0, 10, 20, 30, 0.5)); // Result: { x: 5, y: 10, z: 15 }

/*
Description:
Linearly interpolates between two 3D points using a factor t (between 0 and 1).
Useful for smooth 3D camera pans, animating objects between waypoints, or tracing smooth flight paths in 3D worlds.
Returns an object containing the interpolated x, y, and z coordinates.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting

