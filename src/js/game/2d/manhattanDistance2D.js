// manhattanDistance2D.js

function manhattanDistance2D(x1, y1, x2, y2)
{
    let dx = Math.abs(x2 - x1);
    let dy = Math.abs(y2 - y1);
    return dx + dy;
}

// Example:
// console.log(manhattanDistance2D(0, 0, 3, 4)); // Result: 7

//----//

/*
Measures distance strictly along horizontal and vertical axes (no diagonals), useful for tile-based movement, warehouse aisles, or city-block navigation.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting

