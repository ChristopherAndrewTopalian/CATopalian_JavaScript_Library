// filterObject.js

function filterObject(whichObj, whichKey, whichValue)
{
    let result = {};
    let keys = Object.keys(whichObj);

    for (let i = 0; i < keys.length; i++)
    {
        let k = keys[i];

        if (whichObj[k][whichKey] === whichValue)
        {
            result[k] = whichObj[k];
        }
    }

    return result;
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

