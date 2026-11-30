// catopalian_nodejs_md_book_generator.js

let fs = require('fs');
let path = require('path');

// Step one folder UP ('..') from book_generator to reach the project root
let rootFolder = path.join(__dirname, '..');
let targetFolder = path.join(rootFolder, 'src', 'js');
let outputFile = path.join(rootFolder, 'CODE_BOOK.md');

let bookText = "# JS Code Book\n\n";

function scanJS(currentPath, depth)
{
    let items = fs.readdirSync(currentPath);

    for (let i = 0; i < items.length; i++)
    {
        let item = items[i];
        let fullPath = path.join(currentPath, item);
        let stat = fs.statSync(fullPath);

        if (stat.isDirectory())
        {
            // Cap heading level at 6 since Markdown supports up to ######
            let headingLevel = depth + 2;
            if (headingLevel > 6)
            {
                headingLevel = 6;
            }

            let hashes = "#".repeat(headingLevel);
            bookText += hashes + " " + item.toUpperCase() + "\n\n";

            // Dive into any nested subfolders automatically
            scanJS(fullPath, depth + 1);
        }
        else if (item.endsWith('.js'))
        {
            let fileHeadingLevel = depth + 2;
            if (fileHeadingLevel > 6)
            {
                fileHeadingLevel = 6;
            }

            let fileHashes = "#".repeat(fileHeadingLevel);
            let code = fs.readFileSync(fullPath, 'utf8').trim();

            bookText += fileHashes + " " + item + "\n\n";
            bookText += "```javascript\n";
            bookText += code + "\n";
            bookText += "```\n\n";
            bookText += "---\n\n";
        }
    }
}

scanJS(targetFolder, 0);
fs.writeFileSync(outputFile, bookText, 'utf8');
console.log("Success! CODE_BOOK.md has been generated in the root folder.");

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting

