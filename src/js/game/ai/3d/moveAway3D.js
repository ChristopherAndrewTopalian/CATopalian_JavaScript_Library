// moveAway3D.js

function moveAway3D(x, y, z, threatX, threatY, threatZ, speed)
{
    let dx = x - threatX;
    let dy = y - threatY;
    let dz = z - threatZ;
    let dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (dist === 0)
    {
        return { x: x + speed, y: y, z: z };
    }

    return {
        x: x + (dx / dist) * speed,
        y: y + (dy / dist) * speed,
        z: z + (dz / dist) * speed
    };
}

// Example:
// console.log(moveAway3D(10, 0, 0, 0, 0, 0, 2)); // Result: { x: 12, y: 0, z: 0 }

/*
Description:
Moves an AI entity at (x, y, z) directly away from a threat or target at (threatX, threatY, threatZ) by a given speed.
If the entity is at the exact same position as the threat, it nudges along the X axis to avoid dividing by zero.
Useful for fleeing NPCs, evasive drones, or keeping a safe buffer distance in 3D space.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting

