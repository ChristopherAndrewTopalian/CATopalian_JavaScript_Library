// wrapAround2D.js

function wrapAround2D(x, y, worldWidth, worldHeight)
{
    if (x > worldWidth)
    {
        x = 0;
    }
    else if (x < 0)
    {
        x = worldWidth;
    }

    if (y > worldHeight)
    {
        y = 0;
    }
    else if (y < 0)
    {
        y = worldHeight;
    }

    return { x: x, y: y };
}

// Example:
// let pos = wrapAround2D(805, 200, 800, 600); // Result: { x: 0, y: 200 }

/*
Keeps a character or ship inside a seamless 2D world by teleporting it to the
opposite edge whenever it crosses a boundary. This is the classic Asteroids
and Pac-Man effect that turns a flat screen into an endless loop.
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting

