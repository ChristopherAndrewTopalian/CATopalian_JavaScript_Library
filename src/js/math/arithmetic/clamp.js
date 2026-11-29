// clamp.js

function clamp(whichValue, whichMin, whichMax)
{
    if (whichValue < whichMin)
    {
        return whichMin;
    }
    if (whichValue > whichMax)
    {
        return whichMax;
    }
    return whichValue;
}

// Example:
// console.log(clamp(150, 0, 100)); // Result: 100

/*
Locks any number inside a minimum and maximum boundary. Ideal for map zoom limits, volume controls, and keeping game characters inside the screen.
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting

