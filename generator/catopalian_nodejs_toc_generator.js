// catopalian_nodejs_toc_generator.js

let fs = require('fs');
let path = require('path');

// Step one folder UP ('..') from toc_maker to reach the project root
let rootFolder = path.join(__dirname, '..');
let targetFolder = path.join(rootFolder, 'src', 'js');
let outputFile = path.join(rootFolder, 'TOC.md');

let mdText = "# JavaScript Library - Table of Contents\n\n";

function scanJS(currentPath, relativePath, depth)
{
    let items = fs.readdirSync(currentPath);

    for (let i = 0; i < items.length; i++)
    {
        let item = items[i];
        let fullPath = path.join(currentPath, item);
        let stat = fs.statSync(fullPath);

        if (stat.isDirectory())
        {
            // Create a Markdown heading (##, ###, ####) based on folder depth
            let hashes = "#".repeat(depth + 2);
            mdText += "\n" + hashes + " " + item.toUpperCase() + "\n\n";

            scanJS(fullPath, relativePath + item + "/", depth + 1);
        }
        else if (item.endsWith('.js'))
        {
            // Build a clickable GitHub-friendly Markdown link
            let linkPath = "src/js/" + relativePath + item;
            mdText += "- [" + item + "](" + linkPath + ")\n";
        }
    }
}

scanJS(targetFolder, "", 0);
fs.writeFileSync(outputFile, mdText);
console.log("Success! TOC.md has been generated in the root folder.");

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting

