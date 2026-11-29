// pickWeightedActionAOO.js

function pickWeightedActionAOO(whichArray)
{
    let totalWeight = 0;

    for (let i = 0; i < whichArray.length; i++)
    {
        totalWeight += whichArray[i].weight;
    }

    let roll = Math.random() * totalWeight;
    let runningTotal = 0;

    for (let i = 0; i < whichArray.length; i++)
    {
        runningTotal += whichArray[i].weight;

        if (roll <= runningTotal)
        {
            return whichArray[i];
        }
    }

    return whichArray[whichArray.length - 1];
}

// Example:
// let bossMoves = [
//     { name: 'Laser', weight: 50 },
//     { name: 'Charge', weight: 35 },
//     { name: 'Shield', weight: 15 }
// ];
// let chosen = pickWeightedActionAOO(bossMoves);

/*
Picks an action from an Array of Objects based on probability weights rather
than equal odds. Classic SNES bosses use this so they favor common attacks
while saving rare, powerful moves for dramatic moments.
*/

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting

