// checkCollisionSphere3D.js

function checkCollisionSphere3D(x1, y1, z1, r1, x2, y2, z2, r2)
{
    let dx = x2 - x1;
    let dy = y2 - y1;
    let dz = z2 - z1;
    let distSquared = (dx * dx) + (dy * dy) + (dz * dz);
    let radiusSum = r1 + r2;

    if (distSquared <= radiusSum * radiusSum)
    {
        return true;
    }

    return false;
}

// Example:
// let hit = checkCollisionSphere3D(0, 0, 0, 5, 8, 0, 0, 4); // Result: true

/*
Checks whether two 3D spheres are touching or overlapping. By comparing squared
distances instead of calling Math.sqrt(), it runs blazingly fast even when
checking hundreds of projectiles, planets, or characters every frame.
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting

