:: zCATopalianRunAllJS.bat

@echo off
set "found=0"

for %%f in ("%~dp0*.js") do (
    set "found=1"
    echo Running: %%~nxf
    node "%%f"
    echo.
)

if "%found%"=="0" (
    echo No .js files found in the directory.
)

pause

:: Dedicated to God the Father
:: All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
:: https://github.com/ChristopherTopalian
:: https://github.com/ChristopherAndrewTopalian
:: This .bat File runs a .js file found in the folder.
:: To activate this .bat file, we double click the .bat file, while it is located in our js folder.