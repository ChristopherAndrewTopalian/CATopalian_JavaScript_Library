// updateAttentionTimer.js

function updateAttentionTimer(currentTimer, isFocusing, deltaTime, decayRate, maxTime)
{
    let nextTimer = currentTimer;

    if (isFocusing)
    {
        nextTimer = currentTimer + deltaTime;
    }
    else
    {
        nextTimer = currentTimer - (deltaTime * decayRate);
    }

    if (nextTimer < 0)
    {
        nextTimer = 0;
    }
    else if (nextTimer > maxTime)
    {
        nextTimer = maxTime;
    }

    return nextTimer;
}

// Example:
// let stareTime = 0;
// stareTime = updateAttentionTimer(stareTime, true, 0.5, 0.25, 3.0); // Result: 0.5
// console.log(stareTime);

/*
Description:
Tracks how long an entity has maintained focus or attention on a target.
Increases by deltaTime while isFocusing is true, and cools down by (deltaTime * decayRate) when false, clamped between 0 and maxTime.
Works identically in 2D and 3D for staring reactions ("Hey, what are you looking at?"), stealth detection meters, or camera lock-on timers.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting

