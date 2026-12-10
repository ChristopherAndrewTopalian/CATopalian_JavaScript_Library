// getHighestPriorityAOO.js

function getHighestPriorityAOO(actions)
{
    if (actions.length === 0)
    {
        return null;
    }

    let best = actions[0];

    for (let i = 1; i < actions.length; i++)
    {
        if (actions[i].priority > best.priority)
        {
            best = actions[i];
        }
    }

    return best;
}

// Example:
// let tasks = [{ action: "patrol", priority: 2 }, { action: "deliverData", priority: 9 }, { action: "rest", priority: 4 }];
// console.log(getHighestPriorityAOO(tasks)); // Result: { action: "deliverData", priority: 9 }

/*
Description:
Evaluates an Array of Objects (actions) where each object has a numeric priority property and returns the highest-priority action.
Works identically for both 2D and 3D AI agents.
Useful for deterministic Utility AI where an NPC must choose its most urgent task (such as fleeing danger, answering a terminal, or patrolling).
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting

