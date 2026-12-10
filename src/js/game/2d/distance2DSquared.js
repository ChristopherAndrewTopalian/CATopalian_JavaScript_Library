// distance2DSquared.js

function distance2DSquared(x1, y1, x2, y2)
{
    let dx = x2 - x1;
    let dy = y2 - y1;
    return dx * dx + dy * dy;
}

// Example:
// console.log(distance2DSquared(0, 0, 3, 4)); // Result: 25

//----//

/*
Skips Math.sqrt() completely. When you only need to check if two sprites are within a certain radius (comparing against radius * radius), this runs noticeably faster inside a 60 FPS game loop.
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting

