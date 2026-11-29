// moveToward2D.js

function moveToward2D(x1, y1, x2, y2, speed)
{
    let dx = x2 - x1;
    let dy = y2 - y1;
    let dist = Math.sqrt(dx * dx + dy * dy);

    // Prevent overshooting or jittering when very close to the target
    if (dist <= speed || dist === 0)
    {
        return { x: x2, y: y2 };
    }

    let newX = x1 + (dx / dist) * speed;
    let newY = y1 + (dy / dist) * speed;

    return { x: newX, y: newY };
}

// Example:
// let nextPos = moveToward2D(0, 0, 100, 0, 5); // Result: { x: 5, y: 0 }

/*
Moves a 2D point one step closer to a target at a constant speed without
overshooting it. Ideal for homing missiles, enemy AI chasing a player, or
smoothly guiding a starship toward a clicked waypoint.
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting

