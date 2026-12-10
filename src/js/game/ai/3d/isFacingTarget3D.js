// isFacingTarget3D.js

function isFacingTarget3D(x, y, z, forwardX, forwardY, forwardZ, targetX, targetY, targetZ, threshold)
{
    let dx = targetX - x;
    let dy = targetY - y;
    let dz = targetZ - z;
    let dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (dist === 0)
    {
        return true;
    }

    let dirX = dx / dist;
    let dirY = dy / dist;
    let dirZ = dz / dist;

    let dot = (forwardX * dirX) + (forwardY * dirY) + (forwardZ * dirZ);

    return dot >= threshold;
}

// Example:
// console.log(isFacingTarget3D(0, 0, 0, 1, 0, 0, 10, 0, 0, 0.7)); // Result: true

/*
Description:
Checks if a 3D entity at (x, y, z) facing along a normalized forward vector (forwardX, forwardY, forwardZ) is looking toward a target at (targetX, targetY, targetZ).
The threshold (between -1 and 1) sets the cone of vision: 0.7 is roughly a 45-degree cone, 0 is anywhere in front of the entity.
Useful for stealth guards, NPC line-of-sight checks, and camera/turret targeting in 3D worlds.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting

