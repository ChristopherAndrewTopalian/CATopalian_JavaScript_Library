// patrolBetweenPoints3D.js

function patrolBetweenPoints3D(entity, waypoints, speed, arrivalThreshold)
{
    let target = waypoints[entity.currentWaypoint];
    let dx = target.x - entity.x;
    let dy = target.y - entity.y;
    let dz = target.z - entity.z;
    let dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (dist <= arrivalThreshold)
    {
        entity.currentWaypoint = (entity.currentWaypoint + 1) % waypoints.length;
        return entity;
    }

    entity.x = entity.x + (dx / dist) * speed;
    entity.y = entity.y + (dy / dist) * speed;
    entity.z = entity.z + (dz / dist) * speed;

    return entity;
}

// Example:
// let guard = { x: 0, y: 0, z: 0, currentWaypoint: 0 };
// let route = [{ x: 10, y: 0, z: 0 }, { x: 10, y: 10, z: 0 }];
// console.log(patrolBetweenPoints3D(guard, route, 2, 1));

/*
Description:
Moves a 3D AI entity along a looping Array of Objects (AOO) containing 3D waypoint coordinates.
When the entity gets within arrivalThreshold of its current waypoint, it automatically advances to the next waypoint and loops back to 0 at the end.
Useful for patrolling guards, delivery trucks, or hovering drones following a 3D flight path.
*/

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting

