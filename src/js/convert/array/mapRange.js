// mapRange.js

function mapRange(whichValue, inMin, inMax, outMin, outMax)
{
    let percent = (whichValue - inMin) / (inMax - inMin);
    return outMin + percent * (outMax - outMin);
}

// Example:
// console.log(mapRange(50, 0, 100, 200, 800)); // Result: 500

/*
Converts a number from one scale to another: For example, mapping a latitude from -90..90 onto a 0..500 pixel map, or a slider from 0..100 onto an audio frequency from 200..800 Hz.
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

