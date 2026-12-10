// moveTowards3D.js

function moveTowards3D(x1, y1, z1, x2, y2, z2, maxStep)
{
    let dx = x2 - x1;
    let dy = y2 - y1;
    let dz = z2 - z1;
    let dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (dist <= maxStep || dist === 0)
    {
        return { x: x2, y: y2, z: z2 };
    }

    return {
        x: x1 + (dx / dist) * maxStep,
        y: y1 + (dy / dist) * maxStep,
        z: z1 + (dz / dist) * maxStep
    };
}

// Example:
// console.log(moveTowards3D(0, 0, 0, 0, 0, 10, 2)); // Result: { x: 0, y: 0, z: 2 }

/*
Description:
Moves a 3D point (x1, y1, z1) toward a target point (x2, y2, z2) by a maximum distance of maxStep.
If the target is closer than maxStep, it snaps directly to the target without overshooting.
Useful for moving drones, NPCs, or projectiles along a 3D path at a constant speed.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting

