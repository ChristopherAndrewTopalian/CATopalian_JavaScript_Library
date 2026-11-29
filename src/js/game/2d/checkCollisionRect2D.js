// checkCollisionRect2D.js

function checkCollisionRect2D(x1, y1, w1, h1, x2, y2, w2, h2)
{
    if (x1 < x2 + w2 &&
        x1 + w1 > x2 &&
        y1 < y2 + h2 &&
        y1 + h1 > y2)
    {
        return true;
    }

    return false;
}

// Example:
// let hit = checkCollisionRect2D(10, 10, 50, 50, 40, 40, 50, 50); // Result: true

/*
Checks whether two 2D rectangles are overlapping (AABB collision detection).
This is the workhorse of 2D games for detecting hits between players, walls,
platforms, and bounding boxes.
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting

