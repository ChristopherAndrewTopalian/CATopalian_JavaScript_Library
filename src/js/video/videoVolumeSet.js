// videoVolumeSet.js

function videoVolumeSet(whichId, whichVolume)
{
    let video = document.getElementById(whichId);

    if (whichVolume < 0)
    {
        whichVolume = 0;
    }
    else if (whichVolume > 1)
    {
        whichVolume = 1;
    }

    video.volume = whichVolume;
}

// Example:
// videoVolumeSet('myVideo', 0.5);

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting

