# CATopalian_JavaScript_Library
A pure functional JavaScript Library that includes many useful functions.  

---

[TOC](TOC.md)

[Code Book](CODE_BOOK.md)

---

* [Date](src/js/date/date.md)  

* [Info](src/js/info/info.md)  

* [Math](src/js/math/math.md)  

* [Text](src/js/text/text.md)  

* [Video](src/js/video/video.md)  

* [Image](src/js/image/image.md)  

* [Style](src/js/style/style.md)  

* [Array](src/js/array/array.md)  

* [Filter](src/js/filter/array_of_objects/filter_array_of_objects.md)  

* [Geometry](src/js/geometry/geometry.md)  

---

# Date

[Date](src/js/date/date.md)  
Index  

[getDateLong](src/js/date/getDateLong.js)  
April 17, 2025, Thursday

[getDateLongArray](src/js/date/getDateLongArray.js)  
April 17, 2025, Thursday

[getDaysBetweenDates](src/js/date/getDaysBetweenDates.js)  
710 days

[getDaysInFebruary](src/js/date/getDaysInFebruary.js)  
28 days

[getMonthDayYear](src/js/date/getMonthDayYear.js)  
4/17/2025

[getYearMonthDay](src/js/date/getYearMonthDay.js)  
2025/4/17

[getDayOfWeek](src/js/date/getDayOfWeek.js)  
Thursday

[getDayOfMonth](src/js/date/getDayOfMonth.js)  
22

[getMonthName](src/js/date/getMonthName.js)  
May

[getMonthNumber](src/js/date/getMonthNumber.js)  
8

[getYear](src/js/date/getYear.js)  
2025

[isLeapYear](src/js/date/isLeapYear.js)  
true

---

# Time

[getTime24](src/js/time/getTime24.js)  
16:19:14

[getTime12](src/js/time/getTime12.js)  
04:30:09 PM

[getHours24](src/js/time/getHours24.js)  
16

[getMinutes](src/js/time/getMinutes.js)  
43

[getSeconds](src/js/time/getSeconds.js)  
30

[getTime12PST](src/js/time/getTime12PST.js)  
04:54:27 AM

---

# Date Time

[getDateTime12](src/js/dateTime/getDateTime12.js)  
4/17/2025, 4:51:56 PM

---

# Info

[Info](src/js/info/info.md)  
Index  

[getURL](src/js/info/getURL.js)  
`https://www .swpc.noaa.gov/communities/space-weather-enthusiasts-dashboard`

[getTitleOfPage](src/js/info/getTitleOfPage.js)  
Space Weather Enthusiasts Dashboard

[howManySpecifiedElements](src/js/info/howManySpecifiedElements.js)  
195

[howManyElements](src/js/info/howManyElements.js)  
2731

---

# Math

# Arithmetic 

[Arithmetic](src/js/math/arithmetic/arithmetic.md)  
Index

[isPrime(n)](src/js/math/arithmetic/isPrime.js)  
isPrime(5), returns, true  

[gcd(a, b)](src/js/math/arithmetic/gcd.js)  
greatest common denominator  
gcd(5, 10), returns, 5

[lcm(n)](src/js/math/arithmetic/lcm.js)  
least common multiple 
lcm(4, 8), returns, 8

[factorial(n)](src/js/math/arithmetic/factorial.js)  
computes the factorial of a number  
factorial(8), returns, 40320

[isEven(n)](src/js/math/arithmetic/isEven.js)  
isEven(5), returns, false

[isOdd(n)](src/js/math/arithmetic/isOdd.js)  
isOdd(5), returns, true

[lcd(n)](src/js/math/arithmetic/lcd.js)  
lcd(8, 10), returns, 40

[sum(a, b)](src/js/math/arithmetic/sum.js)  
sum(10, 7), returns, 17

[product(a, b)](src/js/math/arithmetic/product.js)  
product(4, 4), returns, 16

[power(a, b)](src/js/math/arithmetic/power.js)  
power(2, 3), returns, 8

# Statistics

[Statistics](src/js/math/statistics/statistics.md)  
Index  

[findMax](src/js/math/statistics/findMax.js)  
45

[findMin](src/js/math/statistics/findMin.js)  
23

[calculateRange](src/js/math/statistics/calculateRange.js)  
22

[calculateSum](src/js/math/statistics/calculateSum.js)  
138

[calculateMean](src/js/math/statistics/calculateMean.js)

[calculateMedian](src/js/math/statistics/calculateMedian.js)

[calculateMode](src/js/math/statistics/calculateMode.js)

[calculateSingleMode](src/js/math/statistics/calculateSingleMode.js)  

---

# Random

[randomIntMinMax](src/js/math/random/randomIntMinMax.js)  

[randomFloatMinMax](src/js/math/random/randomFloatMinMax.js)  

---

# Text

[Text](src/js/text/text.md)  
Index

[randomMessage](src/js/text/random_text/randomMessage.js)  

[getSelectedText](src/js/text/getSelectedText.js)  

[getSelectedTextMouseUp](src/js/text/getSelectedTextMouseUp.js)  

[getSelectedTextMouseUpRemovable](src/js/text/getSelectedTextMouseUpRemovable.js)  

[countWordOccurrences](src/js/text/countWordOccurrences.js)  

[getWordFrequencies](src/js/text/getWordFrequencies.js)

[reverseText](src/js/text/reverseText.js)

[countVowels](src/js/text/countVowels.js)

[getInitials](src/js/text/getInitials.js)

[countWords](src/js/text/countWords.js)

[countSentences](src/js/text/countSentences.js)

[countConsonants](src/js/text/countConsonants.js)

[averageSentenceLength](src/js/text/averageSentenceLength.js)

[getAverageWordLength](src/js/text/getAverageWordLength.js)

[getVocabularySize](src/js/text/getVocabularySize.js)

[getVocabularyAndSize](src/js/text/getVocabularyAndSize.js)

[logChars](src/js/text/logChars.js)

[removePunctuation](src/js/text/removePunctuation.js)

[capitalizeWords](src/js/text/capitalizeWords.js)

[isPalindrome](src/js/text/isPalindrome.js)

[convertToCamelCase](src/js/text/convertToCamelCase.js)

[convertToSnakeCase](src/js/text/convertToSnakeCase.js)

[removeExtraSpaces](src/js/text/removeExtraSpaces.js)

[truncateText](src/js/text/truncateText.js)

[swapCase](src/js/text/swapCase.js)

[getLongestWord](src/js/text/getLongestWord.js)

[getAllLongestWords](src/js/text/getAllLongestWords.js)

[getShortestWord](src/js/text/getShortestWord.js)

[getAllShortestWords](src/js/text/getAllShortestWords.js)

## NLP (Natural Language Processing)

[NLP](src/js/text/nlp/nlp.md)  

[getMostCommonWord](src/js/text/nlp/getMostCommonWord.js)

[getMostCommonWords](src/js/text/nlp/getMostCommonWords.js)

[tokenizeWords](src/js/text/nlp/tokenizeWords.js)

[tokenizeSentences](src/js/text/nlp/tokenizeSentences.js)

[removeStopWords](src/js/text/nlp/removeStopWords.js)

[stemWords](src/js/text/nlp/stemWords.js)

[lemmatizeWords](src/js/text/nlp/lemmatizeWords.js)

---

# Video
[Video](src/js/video/video.md)  
Index

[videoPlay](src/js/video/videoPlay.js)  
Play

[videoPause](src/js/video/videoPause.js)  
Pause

[videoBack](src/js/video/videoBack.js)  
Back

[videoForward](src/js/video/videoForward.js)  
Forward

[videoTimeGet](src/js/video/videoTimeGet.js)  
50.145

[videoTimeRndGet](src/js/video/videoTimeRndGet.js)  

[videoTimeToFixedGet](src/js/video/videoTimeToFixedGet.js)  

[videoTimeSet](src/js/video/videoTimeSet.js)  

[videoSpeedSet](src/js/video/videoSpeedSet.js)  

[videoSpeedGet](src/js/video/videoSpeedGet.js)  

[videoGetDuration](src/js/video/videoDurationGet.js)  

[videoMuteSet](src/js/video/videoMuteSet.js)  

[videoMuteGet](src/js/video/videoMuteGet.js)  

[videoLoopSet](src/js/video/videoLoopSet.js)  

[videoVolumeGet](src/js/video/videoVolumeGet.js)  

---

# Mouse

[mousePosGet](src/js/mouse/mousePosGet.js)  

---

# Style

[Style](src/js/style/style.md)  
Index

[styleLinks](src/js/style/styleLinks.js)  

[styleElementType](src/js/style/styleElementType.js)  

[styleTextColor](src/js/style/styleTextColor.js)  

---

# Image

[imgBrightnessContrastSet](src/js/image/imgBrightnessContrastSet.js)  

[imgGrayScaleSet](src/js/image/imgGrayScaleSet.js)  

[imgAllFiltersSet](src/js/image/imgAllFiltersSet.js)  

---

# Array
[array](src/js/array/array.md)  
Index

[arrayPushLimit](src/js/array/arrayPushLimit.js)  

[isInArray](src/js/array/isInArray.js)  

[randomArrayElement](src/js/array/randomArrayElement.js)  

[shuffleArray](src/js/array/shuffleArray.js)  

[arrayShowKeys](src/js/array/arrayShowKeys.js)  

[arrayShowValues](src/js/array/arrayShowValues.js)  

[arrayShowAllValues](src/js/array/arrayShowAllValues.js)  

[arraySum](src/js/array/arraySum.js)  

[arrayProduct](src/js/array/arrayProduct.js)  

[arrayAverage](src/js/array/arrayAverage.js)  

[arrayMax](src/js/array/arrayMax.js)  

[arrayMin](src/js/array/arrayMin.js)  

[arrayReverse](src/js/array/arrayReverse.js)  

[arrayReverseManual](src/js/array/arrayReverseManual.js)  

[arraySort](src/js/array/arraySort.js)  

[arraySortAscending](src/js/array/arraySortAscending.js)  

[arraySortDescending](src/js/array/arraySortDescending.js)  

[arraySortCopyAscending](src/js/array/arraySortCopyAscending.js)  

[arraySortCopyDescending](src/js/array/arraySortCopyDescending.js)  

[arrayUnique](src/js/array/arrayUnique.js)  

---

# Geometry

## Rectangle

[rectangleArea](src/js/geometry/rectangle/rectangleArea.js)  

[rectanglePerimeter](src/js/geometry/rectangle/rectanglePerimeter.js)  

---

# Circle

[circleAreaFromRadius](src/js/geometry/circle/circleAreaFromRadius.js)  

![radius](src/js/geometry/circle/textures/radius.svg)  

---

[circleAreaFromCircumference](src/js/geometry/circle/circleAreaFromCircumference.js)  

![circumference](src/js/geometry/circle/textures/circumference.svg)  

---

[circleAreaFromDiameter](src/js/geometry/circle/circleAreaFromDiameter.js)  

![diameter](src/js/geometry/circle/textures/diameter.svg)  

---

## Filter

## Array of Objects

### [filter_array_of_objects](src/js/filter/array_of_objects/filter_array_of_objects.md)  
Index

### [filterBeforeDateAOO](src/js/filter/array_of_objects/filterBeforeDateAOO.js)  

### [filterAfterDateAOO](src/js/filter/array_of_objects/filterAfterDateAOO.js)  

### [filterBetweenDatesAOO](src/js/filter/array_of_objects/filterBetweenDatesAOO.js)  

### [filterOutsideDatesAOO](src/js/filter/array_of_objects/filterOutsideDatesAOO.js)  

### [filterByDateAOO](src/js/filter/array_of_objects/filterByDateAOO.js)  

### [filterByDateTimeAOO](src/js/filter/array_of_objects/filterByDateTimeAOO.js)  

### [filterByDayAOO](src/js/filter/array_of_objects/filterByDayAOO.js)  

### [filterByMonthAOO](src/js/filter/array_of_objects/filterByMonthAOO.js)  

### [filterByMonthDayAOO](src/js/filter/array_of_objects/filterByMonthDayAOO.js)  

### [filterByNameAOO](src/js/filter/array_of_objects/filterByNameAOO.js)  

### [filterByNameCSAOO](src/js/filter/array_of_objects/filterByNameCSAOO.js)  

### [filterByYearAOO](src/js/filter/array_of_objects/filterByYearAOO.js)  

### [filterByYearMonthAOO](src/js/filter/array_of_objects/filterByYearMonthAOO.js)  

### [filterShowAllAOO](src/js/filter/array_of_objects/filterShowAllAOO.js)  

### [filterShowAllDatesAOO](src/js/filter/array_of_objects/filterShowAllDatesAOO.js)  

### [filterShowAllNamesAOO](src/js/filter/array_of_objects/filterShowAllNamesAOO.js)  

---

## Find

### [findNameAOO](src/js/filter/array_of_objects/find/findNameAOO.js)  

---

# Filter - Array
### [getActiveSignals](src/js/filter/array/getActiveSignals.js)  

---

# Convert

### [convertToBooleans](src/js/convert/array/convertToBooleans.js)  

---

### How to Download this App
1. Click the green Code Button on this github page
2. Choose Download ZIP
3. Save the Zip File
4. Extract All
5. Double click the README.md file to open library in VSCode

https://github.com/ChristopherAndrewTopalian/CATopalian_JavaScript_Library

---

Happy Scripting :-)

//----//

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting

