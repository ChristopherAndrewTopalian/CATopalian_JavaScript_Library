// updateStateAOO.js

function updateStateAOO(enemy, distanceToPlayer, sightRange, lowHealthThreshold)
{
    if (enemy.health <= lowHealthThreshold)
    {
        enemy.state = 'RETREAT';
    }
    else if (distanceToPlayer <= sightRange)
    {
        enemy.state = 'CHASE';
    }
    else
    {
        enemy.state = 'PATROL';
    }

    return enemy.state;
}

// Example:
// let drone = { name: 'Scout', health: 20, state: 'PATROL' };
// updateStateAOO(drone, 45, 100, 25); // Result: 'RETREAT'

/*
Updates a game character's current behavior state based on simple rules like
health and distance. This Finite State Machine pattern is the backbone of
classic game AI, letting enemies smoothly switch between patrolling, chasing,
and retreating.
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting

