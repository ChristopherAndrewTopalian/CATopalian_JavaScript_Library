// lerp.js

function lerp(whichStart, whichEnd, whichAmount)
{
    return whichStart + (whichEnd - whichStart) * whichAmount;
}

// Example:
// console.log(lerp(0, 100, 0.25)); // Result: 25

/*
Linear interpolation, calculates a point partway between start and end based on a decimal amount (0.0 to 1.0). The foundation of smooth camera panning, animation, and color blending.
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting

