// findNearestTarget3D.js

function findNearestTarget3D(x, y, z, targets)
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
        let dz = targets[i].z - z;
        let distSq = dx * dx + dy * dy + dz * dz;

        if (distSq < bestDistSq)
        {
            bestDistSq = distSq;
            nearest = targets[i];
        }
    }

    return nearest;
}

// Example:
// let npcs = [{ name: "Franklin", x: 10, y: 20, z: 5 }, { name: "Michael", x: 100, y: 50, z: 10 }];
// console.log(findNearestTarget3D(0, 0, 0, npcs)); // Result: { name: "Franklin", x: 10, y: 20, z: 5 }

/*
Description:
Scans an Array of Objects (targets) with x, y, and z properties and returns the object closest to (x, y, z).
Uses squared 3D distance to skip Math.sqrt() for fast target selection inside a 3D simulation loop.
Returns null if the targets array is empty.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting

