// checkCollisionBox3D.js

function checkCollisionBox3D(x1, y1, z1, w1, h1, d1, x2, y2, z2, w2, h2, d2)
{
    return (
        x1 < x2 + w2 &&
        x1 + w1 > x2 &&
        y1 < y2 + h2 &&
        y1 + h1 > y2 &&
        z1 < z2 + d2 &&
        z1 + d1 > z2
    );
}

// Example:
// console.log(checkCollisionBox3D(0, 0, 0, 10, 10, 10, 5, 5, 5, 10, 10, 10)); // Result: true

/*
Description:
Checks if two 3D Axis-Aligned Bounding Boxes (AABB) overlap in 3D space.
Each box is defined by its starting corner (x, y, z) and its dimensions: width (w), height (h), and depth (d).
Useful for 3D trigger zones, building boundaries, warehouse shelf volumes, or vehicle hitbox checks.
Returns true if the two boxes intersect, otherwise false.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting

