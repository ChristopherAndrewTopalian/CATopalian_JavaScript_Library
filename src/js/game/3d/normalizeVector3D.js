// normalizeVector3D.js

function normalizeVector3D(x, y, z)
{
    let length = Math.sqrt(x * x + y * y + z * z);

    // Prevent dividing by zero if the vector has no movement
    if (length === 0)
    {
        return { x: 0, y: 0, z: 0 };
    }

    return {
        x: x / length,
        y: y / length,
        z: z / length
    };
}

// Example:
// let dir = normalizeVector3D(1, 0, 1); // Result: { x: 0.707..., y: 0, z: 0.707... }

/*
Scales any 3D direction vector down so its total length is exactly 1. Without
normalizing, moving diagonally (pressing W and D together) moves your character
about 41% faster than moving straight, this keeps 3D movement speed fair in every direction.
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting

