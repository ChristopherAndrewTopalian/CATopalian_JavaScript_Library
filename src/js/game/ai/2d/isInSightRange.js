// isInSightRange.js

function isInSightRange(enemyX, enemyY, playerX, playerY, sightRadius)
{
    let dx = playerX - enemyX;
    let dy = playerY - enemyY;
    let distSquared = (dx * dx) + (dy * dy);

    if (distSquared <= sightRadius * sightRadius)
    {
        return true;
    }

    return false;
}

// Example:
// let spotted = isInSightRange(100, 100, 120, 110, 50); // Result: true

/*
Checks whether a player has stepped inside an enemy's detection radius.
Games use this to switch an enemy from a calm patrol state into an alert
or chasing state—and comparing squared distances keeps it blazingly fast.
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting

