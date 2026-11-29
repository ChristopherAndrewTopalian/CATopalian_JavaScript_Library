// patrolBetweenPoints.js

function patrolBetweenPoints(enemy, minX, maxX)
{
    enemy.x += enemy.speed * enemy.direction;

    if (enemy.x >= maxX)
    {
        enemy.x = maxX;
        enemy.direction = -1;
    }
    else if (enemy.x <= minX)
    {
        enemy.x = minX;
        enemy.direction = 1;
    }

    return enemy;
}

// Example:
// let guard = { name: 'Drone', x: 50, speed: 2, direction: 1 };
// patrolBetweenPoints(guard, 0, 200);

/*
Moves a game character back and forth between a left and right boundary,
automatically flipping its direction whenever it hits an edge. This is the
classic NES patrol pattern used for platformer enemies and security drones.
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting

