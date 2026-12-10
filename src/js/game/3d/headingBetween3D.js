// headingBetween3D.js

function headingBetween3D(x1, y1, x2, y2)
{
    let dx = x2 - x1;
    let dy = y2 - y1;
    let radians = Math.atan2(dy, dx);
    let degrees = radians * (180 / Math.PI);

    if (degrees < 0)
    {
        degrees = degrees + 360;
    }

    return degrees;
}

// Example:
// console.log(headingBetween3D(0, 0, 0, 10)); // Result: 90

/*
Description:
Calculates the horizontal compass heading in degrees (0 to 360) from point (x1, y1) to target (x2, y2).
Useful for turning NPCs to face a speaker, steering vehicles toward waypoints, or aligning cameras in 3D worlds.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting

