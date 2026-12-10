// findNearestTarget2D.js

function findNearestTarget2D(x, y, targets)
{
    if (targets.length === 0)
    {
        return null;
    }

    let nearest = targets[0];
    let bestDistSq = Infinity;

    for (let i = 0; i < targets.length; i++)
    {
        let dx = targets[i].x - x;
        let dy = targets[i].y - y;
        let distSq = dx * dx + dy * dy;

        if (distSq < bestDistSq)
        {
            bestDistSq = distSq;
            nearest = targets[i];
        }
    }

    return nearest;
}

// Example:
// let npcs = [{ name: "Alpha", x: 50, y: 50 }, { name: "Beta", x: 5, y: 5 }];
// console.log(findNearestTarget2D(0, 0, npcs)); // Result: { name: "Beta", x: 5, y: 5 }

/*
Description:
Scans an Array of Objects (targets) with x and y properties and returns the object closest to (x, y).
Uses squared distance to skip Math.sqrt() for fast target selection inside a 2D game loop.
Returns null if the targets array is empty.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting

