:: zCATopalianRunSpecifiedJS.bat

@echo off

echo Running TOC Generator...
node "%~dp0catopalian_nodejs_toc_generator.js"
echo.

echo Running Codebook Generator...
node "%~dp0catopalian_nodejs_md_book_generator.js"
echo.

echo All generators finished!
pause

:: Dedicated to God the Father
:: All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
:: https://github.com/ChristopherTopalian
:: https://github.com/ChristopherAndrewTopalian
:: This .bat File runs a .js file found in the folder.
:: To activate this .bat file, we double click the .bat file, while it is located in our js folder.