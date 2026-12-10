// areFacingEachOther3D.js

function areFacingEachOther3D(a, b, threshold)
{
    let dx = b.x - a.x;
    let dy = b.y - a.y;
    let dz = b.z - a.z;
    let dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (dist === 0)
    {
        return true;
    }

    let dirX = dx / dist;
    let dirY = dy / dist;
    let dirZ = dz / dist;

    let aLookingAtB = (a.fx * dirX) + (a.fy * dirY) + (a.fz * dirZ);
    let bLookingAtA = (b.fx * -dirX) + (b.fy * -dirY) + (b.fz * -dirZ);

    return aLookingAtB >= threshold && bLookingAtA >= threshold;
}

// Example:
// let player = { x: 0, y: 0, z: 0, fx: 1, fy: 0, fz: 0 };
// let npc = { x: 10, y: 0, z: 0, fx: -1, fy: 0, fz: 0 };
// console.log(areFacingEachOther3D(player, npc, 0.8)); // Result: true

/*
Description:
Checks if two 3D entities (a and b) are mutually facing each other.
Each entity object needs a position (x, y, z) and a normalized forward direction vector (fx, fy, fz).
The threshold (between -1 and 1) sets how direct the eye contact must be (0.8 is a tight stare).
Useful for social NPC reactions, dialogue triggers, and mutual line-of-sight detection.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting

