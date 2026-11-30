// moveAway2D.js

function moveAway2D(x1, y1, threatX, threatY, speed)
{
    let dx = x1 - threatX;
    let dy = y1 - threatY;
    let dist = Math.sqrt(dx * dx + dy * dy);

    // If on the exact same spot, push right by default to avoid dividing by zero
    if (dist === 0)
    {
        return { x: x1 + speed, y: y1 };
    }

    let newX = x1 + (dx / dist) * speed;
    let newY = y1 + (dy / dist) * speed;

    return { x: newX, y: newY };
}

// Example:
// let escapePos = moveAway2D(50, 50, 40, 50, 5); // Result: { x: 55, y: 50 }

/*
Moves a 2D character one step directly away from a threat at a steady speed.
Used for fleeing enemies, scared wildlife, or Pac-Man ghosts running away
when the player grabs a power pellet.
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting

