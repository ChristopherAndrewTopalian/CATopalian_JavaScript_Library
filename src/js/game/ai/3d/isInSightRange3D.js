// isInSightRange3D.js

function isInSightRange3D(enemyX, enemyY, enemyZ, playerX, playerY, playerZ, sightRadius)
{
    let dx = playerX - enemyX;
    let dy = playerY - enemyY;
    let dz = playerZ - enemyZ;
    let distSquared = (dx * dx) + (dy * dy) + (dz * dz);

    if (distSquared <= sightRadius * sightRadius)
    {
        return true;
    }

    return false;
}

// Example:
// let spotted = isInSightRange3D(0, 0, 0, 10, 5, 10, 20); // Result: true

/*
Checks whether a player has entered an enemy's spherical detection range in
3D space. By comparing squared distances instead of calling Math.sqrt(), it
runs fast enough to check dozens of 3D ships or guards every frame.
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting

