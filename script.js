document.addEventListener('DOMContentLoaded', () => {

    const questions_data = [
        // Chapter 8: Web Development with HTML, CSS, and JavaScript - 100 Questions
        {"question": "What does HTML stand for?", "urdu_question": "HTML کا کیا مطلب ہے؟", "options": ["Hyper Text Markup Language", "High Tech Modern Language", "Hyperlink and Text Markup Language", "Home Tool Markup Language"], "answer": "Hyper Text Markup Language"},
        {"question": "Which language is used for styling web pages?", "urdu_question": "ویب صفحات کو اسٹائل کرنے کے لیے کون سی زبان استعمال کی جاتی ہے؟", "options": ["HTML", "JavaScript", "CSS", "Python"], "answer": "CSS"},
        {"question": "Which language is used to add interactivity to web pages?", "urdu_question": "ویب صفحات میں تعامل شامل کرنے کے لیے کون سی زبان استعمال کی جاتی ہے؟", "options": ["HTML", "CSS", "JavaScript", "Java"], "answer": "JavaScript"},
        {"question": "Who created HTML in 1991?", "urdu_question": "1991 میں HTML کس نے بنایا؟", "options": ["Bill Gates", "Steve Jobs", "Tim Berners-Lee", "Brendan Eich"], "answer": "Tim Berners-Lee"},
        {"question": "What is the latest version of HTML?", "urdu_question": "HTML کا تازہ ترین ورژن کون سا ہے؟", "options": ["HTML 4", "HTMLX", "HTML5", "XHTML"], "answer": "HTML5"},
        {"question": "Which tag is the root element of an HTML page?", "urdu_question": "HTML صفحہ کا روٹ عنصر کون سا ٹیگ ہے؟", "options": ["<body>", "<html>", "<head>", "<title>"], "answer": "<html>"},
        {"question": "Which tag contains meta-information about the HTML document?", "urdu_question": "کون سا ٹیگ HTML دستاویز کے بارے میں میٹا معلومات پر مشتمل ہے؟", "options": ["<body>", "<html>", "<head>", "<p>"], "answer": "<head>"},
        {"question": "What is the correct HTML tag for the largest heading?", "urdu_question": "سب سے بڑی سرخی کے لیے درست HTML ٹیگ کون سا ہے؟", "options": ["<h6>", "<heading>", "<h1>", "<head>"], "answer": "<h1>"},
        {"question": "Which tag is used to define a paragraph?", "urdu_question": "پیراگراف کی وضاحت کے لیے کون سا ٹیگ استعمال کیا جاتا ہے؟", "options": ["<p>", "<para>", "<paragraph>", "<pg>"], "answer": "<p>"},
        {"question": "Which tag is used to create a hyperlink?", "urdu_question": "ہائپر لنک بنانے کے لیے کون سا ٹیگ استعمال کیا جاتا ہے؟", "options": ["<link>", "<href>", "<a>", "<hyperlink>"], "answer": "<a>"},
        {"question": "Which attribute specifies the URL of the page the link goes to?", "urdu_question": "کون سا وصف اس صفحے کا URL بتاتا ہے جس پر لنک جاتا ہے؟", "options": ["src", "link", "url", "href"], "answer": "href"},
        {"question": "Which tag is used to insert an image?", "urdu_question": "تصویر داخل کرنے کے لیے کون سا ٹیگ استعمال کیا جاتا ہے؟", "options": ["<image>", "<img>", "<pic>", "<picture>"], "answer": "<img>"},
        {"question": "The 'src' attribute in an <img> tag specifies the:", "urdu_question": "<img> ٹیگ میں 'src' وصف کیا بتاتا ہے؟", "options": ["Size of the image", "Alignment of the image", "Path to the image file", "Alternate text for the image"], "answer": "Path to the image file"},
        {"question": "What does the 'alt' attribute in an <img> tag provide?", "urdu_question": "<img> ٹیگ میں 'alt' وصف کیا فراہم کرتا ہے؟", "options": ["A caption for the image", "An alternate text for the image", "A link for the image", "The source of the image"], "answer": "An alternate text for the image"},
        {"question": "Which tag is used to create an unordered (bulleted) list?", "urdu_question": "غیر ترتیب شدہ (بلٹ شدہ) فہرست بنانے کے لیے کون سا ٹیگ استعمال کیا جاتا ہے؟", "options": ["<ol>", "<li>", "<dl>", "<ul>"], "answer": "<ul>"},
        {"question": "Which tag is used to create an ordered (numbered) list?", "urdu_question": "ترتیب شدہ (نمبر والی) فہرست بنانے کے لیے کون سا ٹیگ استعمال کیا جاتا ہے؟", "options": ["<ul>", "<ol>", "<list>", "<dl>"], "answer": "<ol>"},
        {"question": "Which tag defines a list item in both ordered and unordered lists?", "urdu_question": "کون سا ٹیگ ترتیب شدہ اور غیر ترتیب شدہ دونوں فہرستوں میں ایک فہرست آئٹم کی وضاحت کرتا ہے؟", "options": ["<item>", "<li>", "<dt>", "<dd>"], "answer": "<li>"},
        {"question": "Which tag is used to create a table?", "urdu_question": "ٹیبل بنانے کے لیے کون سا ٹیگ استعمال کیا جاتا ہے؟", "options": ["<table>", "<tr>", "<td>", "<th>"], "answer": "<table>"},
        {"question": "Which tag defines a row in a table?", "urdu_question": "ٹیبل میں ایک قطار کی وضاحت کون سا ٹیگ کرتا ہے؟", "options": ["<td>", "<th>", "<tr>", "<row>"], "answer": "<tr>"},
        {"question": "Which tag defines a standard data cell in a table?", "urdu_question": "ٹیبل میں ایک معیاری ڈیٹا سیل کی وضاحت کون سا ٹیگ کرتا ہے؟", "options": ["<th>", "<tr>", "<td>", "<cell>"], "answer": "<td>"},
        {"question": "How do you add a comment in an HTML file?", "urdu_question": "آپ HTML فائل میں تبصرہ کیسے شامل کرتے ہیں؟", "options": ["// This is a comment", "/* This is a comment */", "<!-- This is a comment -->", "' This is a comment"], "answer": "<!-- This is a comment -->"},
        {"question": "What does CSS stand for?", "urdu_question": "CSS کا کیا مطلب ہے؟", "options": ["Creative Style Sheets", "Computer Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets"], "answer": "Cascading Style Sheets"},
        {"question": "What is the correct syntax for a CSS rule?", "urdu_question": "CSS اصول کے لیے درست نحو کیا ہے؟", "options": ["selector { property: value; }", "selector: { property = value }", "selector ( property: value )", "selector [ property: value ]"], "answer": "selector { property: value; }"},
        {"question": "Which HTML attribute is used to define inline styles?", "urdu_question": "ان لائن اسٹائل کی وضاحت کے لیے کون سا HTML وصف استعمال کیا جاتا ہے؟", "options": ["styles", "css", "style", "font"], "answer": "style"},
        {"question": "Where in an HTML document do you place the code for internal styles?", "urdu_question": "آپ داخلی اسٹائل کے لیے کوڈ HTML دستاویز میں کہاں رکھتے ہیں؟", "options": ["In the <body> section", "In the <head> section inside a <style> tag", "At the end of the document", "In a separate file"], "answer": "In the <head> section inside a <style> tag"},
        {"question": "Which HTML tag is used to link to an external CSS file?", "urdu_question": "بیرونی CSS فائل سے لنک کرنے کے لیے کون سا HTML ٹیگ استعمال کیا جاتا ہے؟", "options": ["<style>", "<script>", "<css>", "<link>"], "answer": "<link>"},
        {"question": "Which CSS property is used to change the text color of an element?", "urdu_question": "عنصر کے متن کا رنگ تبدیل کرنے کے لیے کون سی CSS خاصیت استعمال کی جاتی ہے؟", "options": ["font-color", "text-color", "color", "fgcolor"], "answer": "color"},
        {"question": "Which CSS property controls the font size of text?", "urdu_question": "کون سی CSS خاصیت متن کے فونٹ سائز کو کنٹرول کرتی ہے؟", "options": ["font-style", "text-size", "font-size", "text-style"], "answer": "font-size"},
        {"question": "Which CSS property is used to change the background color?", "urdu_question": "پس منظر کا رنگ تبدیل کرنے کے لیے کون سی CSS خاصیت استعمال کی جاتی ہے؟", "options": ["bgcolor", "color", "background-color", "background"], "answer": "background-color"},
        {"question": "How do you group content together in HTML for styling with CSS?", "urdu_question": "آپ CSS کے ساتھ اسٹائل کرنے کے لیے HTML میں مواد کو کیسے گروپ کرتے ہیں؟", "options": ["Using <group> and <style>", "Using <p> and <h1>", "Using <div> and <section>", "Using <table> and <tr>"], "answer": "Using <div> and <section>"},
        {"question": "What is the purpose of JavaScript on a website?", "urdu_question": "ویب سائٹ پر جاوا اسکرپٹ کا مقصد کیا ہے؟", "options": ["To structure the content", "To style the visual presentation", "To add interactivity and dynamic features", "To store data"], "answer": "To add interactivity and dynamic features"},
        {"question": "Where is JavaScript code placed inside an HTML document?", "urdu_question": "جاوا اسکرپٹ کوڈ HTML دستاویز کے اندر کہاں رکھا جاتا ہے؟", "options": ["Inside the <javascript> tag", "Inside the <js> tag", "Inside the <script> tag", "Inside the <code> tag"], "answer": "Inside the <script> tag"},
        {"question": "How do you display an alert box using JavaScript?", "urdu_question": "آپ جاوا اسکرپٹ کا استعمال کرتے ہوئے الرٹ باکس کیسے دکھاتے ہیں؟", "options": ["msg('Hello');", "alertBox('Hello');", "alert('Hello');", "message('Hello');"], "answer": "alert('Hello');"},
        {"question": "How do you declare a variable in JavaScript?", "urdu_question": "آپ جاوا اسکرپٹ میں ایک متغیر کا اعلان کیسے کرتے ہیں؟", "options": ["variable myVar;", "v myVar;", "var myVar;", "let myVar;"], "answer": "var myVar;"},
        {"question": "Which of the following is NOT a JavaScript data type?", "urdu_question": "درج ذیل میں سے کون سا جاوا اسکرپٹ ڈیٹا کی قسم نہیں ہے؟", "options": ["String", "Number", "Float", "Boolean"], "answer": "Float"},
        {"question": "What is a function in JavaScript?", "urdu_question": "جاوا اسکرپٹ میں فنکشن کیا ہے؟", "options": ["A data type", "A variable", "A block of code designed to perform a particular task", "A CSS property"], "answer": "A block of code designed to perform a particular task"},
        {"question": "What is the correct way to call a function named 'myFunction'?", "urdu_question": "'myFunction' نامی فنکشن کو کال کرنے کا صحیح طریقہ کیا ہے؟", "options": ["call myFunction();", "myFunction();", "execute myFunction();", "run myFunction();"], "answer": "myFunction();"},
        {"question": "What is an 'event' in JavaScript?", "urdu_question": "جاوا اسکرپٹ میں 'ایونٹ' کیا ہے؟", "options": ["A syntax error", "A user action like a click or key press", "A variable", "A function"], "answer": "A user action like a click or key press"},
        {"question": "Which event occurs when the user clicks on an HTML element?", "urdu_question": "جب صارف HTML عنصر پر کلک کرتا ہے تو کون سا ایونٹ ہوتا ہے؟", "options": ["onchange", "onmouseover", "onclick", "onmouseclick"], "answer": "onclick"},
        {"question": "What is the purpose of browser developer tools?", "urdu_question": "براؤزر ڈویلپر ٹولز کا مقصد کیا ہے؟", "options": ["To write HTML code", "To design web pages", "To test and debug code", "To browse the internet faster"], "answer": "To test and debug code"},
        {"question": "Front-end development focuses on:", "urdu_question": "فرنٹ اینڈ ڈیولپمنٹ کس پر توجہ مرکوز کرتی ہے؟", "options": ["The server and database", "What the user sees and interacts with", "Network security", "Application logic"], "answer": "What the user sees and interacts with"},
        {"question": "Back-end development manages the:", "urdu_question": "بیک اینڈ ڈیولپمنٹ کیا منظم کرتی ہے؟", "options": ["User interface", "Website's layout and colors", "Behind-the-scenes functionality like servers and databases", "Animations and interactivity"], "answer": "Behind-the-scenes functionality like servers and databases"},
        {"question": "Which of these is a back-end programming language?", "urdu_question": "ان میں سے کون سی بیک اینڈ پروگرامنگ زبان ہے؟", "options": ["HTML", "CSS", "PHP", "JavaScript"], "answer": "PHP"},
        {"question": "The first website was created by Tim Berners-Lee in:", "urdu_question": "پہلی ویب سائٹ ٹم برنرز-لی نے کب بنائی تھی؟", "options": ["1989", "1991", "1995", "2000"], "answer": "1991"},
        {"question": "What tool do you use to write your HTML code?", "urdu_question": "آپ اپنا HTML کوڈ لکھنے کے لیے کون سا ٹول استعمال کرتے ہیں؟", "options": ["Web Browser", "Text Editor", "Image Editor", "Video Player"], "answer": "Text Editor"},
        {"question": "Which file extension should you use for HTML files?", "urdu_question": "آپ کو HTML فائلوں کے لیے کون سی فائل ایکسٹینشن استعمال کرنی چاہئے؟", "options": [".txt", ".doc", ".html", ".css"], "answer": ".html"},
        {"question": "What is the purpose of the <!DOCTYPE html> declaration?", "urdu_question": "<!DOCTYPE html> اعلامیہ کا مقصد کیا ہے؟", "options": ["To declare a new variable", "To tell the browser that this is an HTML5 document", "To link a stylesheet", "To start a JavaScript code block"], "answer": "To tell the browser that this is an HTML5 document"},
        {"question": "Tags that come in pairs, like <p> and </p>, are called:", "urdu_question": "<p> اور </p> جیسے جوڑوں میں آنے والے ٹیگز کو کیا کہا جاتا ہے؟", "options": ["Single tags", "Paired tags", "Nested tags", "Empty tags"], "answer": "Paired tags"},
        {"question": "An example of an unpaired (self-closing) tag is:", "urdu_question": "غیر جوڑا (خود بند ہونے والے) ٹیگ کی ایک مثال ہے:", "options": ["<p>", "<h1>", "<body>", "<img>"], "answer": "<img>"},
        {"question": "How many heading levels are available in HTML?", "urdu_question": "HTML میں کتنی سرخی کی سطحیں دستیاب ہیں؟", "options": ["4", "5", "6", "7"], "answer": "6"},
        {"question": "Which of these is a primary reason to use headings correctly?", "urdu_question": "سرخیوں کو صحیح طریقے سے استعمال کرنے کی بنیادی وجہ کیا ہے؟", "options": ["To make text bold", "To improve Search Engine Optimization (SEO)", "To change text color", "To add images"], "answer": "To improve Search Engine Optimization (SEO)"},
        {"question": "A link that starts with 'mailto:' is used to:", "urdu_question": "'mailto:' سے شروع ہونے والا لنک کس لیے استعمال ہوتا ہے؟", "options": ["Open a map", "Open an email program", "Download a file", "Call a phone number"], "answer": "Open an email program"},
        {"question": "In CSS, what is a 'selector'?", "urdu_question": "CSS میں، 'سلیکٹر' کیا ہے؟", "options": ["A color value", "A font name", "The HTML element to be styled", "A CSS property"], "answer": "The HTML element to be styled"},
        {"question": "What is inside the curly braces {} of a CSS rule?", "urdu_question": "CSS اصول کے کرل بریسیز {} کے اندر کیا ہوتا ہے؟", "options": ["The selector", "The HTML tag", "Declarations (properties and values)", "The JavaScript function"], "answer": "Declarations (properties and values)"},
        {"question": "Which method of integrating CSS is best for styling a single element quickly?", "urdu_question": "ایک ہی عنصر کو تیزی سے اسٹائل کرنے کے لیے CSS کو مربوط کرنے کا کون سا طریقہ بہترین ہے؟", "options": ["Internal", "External", "Inline", "JavaScript"], "answer": "Inline"},
        {"question": "Which method of integrating CSS is most efficient for large websites?", "urdu_question": "بڑی ویب سائٹس کے لیے CSS کو مربوط کرنے کا کون سا طریقہ سب سے زیادہ موثر ہے؟", "options": ["Inline", "Internal", "External", "Import"], "answer": "External"},
        {"question": "The CSS property 'font-weight: bold;' makes text:", "urdu_question": "CSS کی خاصیت 'font-weight: bold;' متن کو کیا بناتی ہے؟", "options": ["Italic", "Underlined", "Bold", "Larger"], "answer": "Bold"},
        {"question": "What does CSS Grid Layout help you create?", "urdu_question": "CSS گرڈ لے آؤٹ آپ کو کیا بنانے میں مدد کرتا ہے؟", "options": ["Animations", "Text styles", "Complex layouts with rows and columns", "Hyperlinks"], "answer": "Complex layouts with rows and columns"},
        {"question": "CSS Flexbox is a layout tool for arranging items in a:", "urdu_question": "CSS فلیکس باکس آئٹمز کو کس میں ترتیب دینے کے لیے ایک لے آؤٹ ٹول ہے؟", "options": ["Grid only", "Row or column", "Circle", "3D space"], "answer": "Row or column"},
        {"question": "What are CSS keyframes (@keyframes) used for?", "urdu_question": "CSS کی فریمز (@keyframes) کس لیے استعمال ہوتی ہیں؟", "options": ["Styling text", "Defining the stages of an animation", "Creating layouts", "Importing fonts"], "answer": "Defining the stages of an animation"},
        {"question": "A CSS transition allows property changes to happen:", "urdu_question": "ایک CSS ٹرانزیشن خاصیت کی تبدیلیوں کو کیسے ہونے دیتی ہے؟", "options": ["Instantly", "Gradually over a period of time", "Only on click", "Only on page load"], "answer": "Gradually over a period of time"},
        {"question": "JavaScript was created by Brendan Eich in just:", "urdu_question": "جاوا اسکرپٹ کو برینڈن آئچ نے صرف کتنے دنوں میں بنایا تھا؟", "options": ["10 days", "10 weeks", "10 months", "10 years"], "answer": "10 days"},
        {"question": "What was the original name of JavaScript?", "urdu_question": "جاوا اسکرپٹ کا اصل نام کیا تھا؟", "options": ["LiveScript", "Java", "Mocha", "ECMAScript"], "answer": "Mocha"},
        {"question": "A variable in JavaScript is like a ____ for storing data.", "urdu_question": "جاوا اسکرپٹ میں ایک متغیر ڈیٹا کو ذخیرہ کرنے کے لیے ____ کی طرح ہے۔", "options": ["Function", "Container", "Style", "Tag"], "answer": "Container"},
        {"question": "What is the data type for text in JavaScript?", "urdu_question": "جاوا اسکرپٹ میں متن کے لیے ڈیٹا کی قسم کیا ہے؟", "options": ["Number", "Text", "String", "Character"], "answer": "String"},
        {"question": "What is the data type for true/false values in JavaScript?", "urdu_question": "جاوا اسکرپٹ میں سچ/جھوٹ کی قدروں کے لیے ڈیٹا کی قسم کیا ہے؟", "options": ["Boolean", "Condition", "Logic", "Binary"], "answer": "Boolean"},
        {"question": "What are parameters in a JavaScript function?", "urdu_question": "جاوا اسکرپٹ فنکشن میں پیرامیٹرز کیا ہیں؟", "options": ["The return values", "The name of the function", "Placeholders for values that you pass to the function", "The code inside the function"], "answer": "Placeholders for values that you pass to the function"},
        {"question": "The 'onload' event is triggered when:", "urdu_question": "'onload' ایونٹ کب ٹرگر ہوتا ہے؟", "options": ["An element is clicked", "A key is pressed", "The mouse moves over an element", "A page or image has finished loading"], "answer": "A page or image has finished loading"},
        {"question": "What does document.getElementById('name').value do?", "urdu_question": "document.getElementById('name').value کیا کرتا ہے؟", "options": ["It changes the element's color", "It gets the HTML element itself", "It gets the text value from an input field with id 'name'", "It deletes the element"], "answer": "It gets the text value from an input field with id 'name'"},
        {"question": "Debugging is the process of:", "urdu_question": "ڈیبگنگ کس کا عمل ہے؟", "options": ["Writing code faster", "Finding and fixing issues in your code", "Styling a web page", "Deploying a website"], "answer": "Finding and fixing issues in your code"},
        {"question": "What is 'Cross-Browser Testing'?", "urdu_question": "'کراس براؤزر ٹیسٹنگ' کیا ہے؟", "options": ["Testing a website on a single browser", "Testing a website on multiple different browsers", "Testing the website's links", "Testing the website's speed"], "answer": "Testing a website on multiple different browsers"},
        {"question": "What is the <body> tag used for in HTML?", "urdu_question": "HTML میں <body> ٹیگ کس لیے استعمال ہوتا ہے؟", "options": ["To define the document's title", "To contain all the visible content of the webpage", "To link stylesheets", "To write scripts"], "answer": "To contain all the visible content of the webpage"},
        {"question": "What is the purpose of the <th> tag in a table?", "urdu_question": "ٹیبل میں <th> ٹیگ کا مقصد کیا ہے؟", "options": ["To create a standard data cell", "To define a table header cell", "To create a table row", "To add a caption"], "answer": "To define a table header cell"},
        {"question": "Which of these is NOT a valid text editor for web development?", "urdu_question": "ان میں سے کون سا ویب ڈیولپمنٹ کے لیے ایک درست ٹیکسٹ ایڈیٹر نہیں ہے؟", "options": ["Notepad++", "Visual Studio Code", "Microsoft Word", "Sublime Text"], "answer": "Microsoft Word"},
        {"question": "CSS 'padding' creates space ____ an element's border.", "urdu_question": "CSS 'پیڈنگ' ایک عنصر کی سرحد کے ____ جگہ بناتی ہے۔", "options": ["outside", "inside", "above", "below"], "answer": "inside"},
        {"question": "CSS 'margin' creates space ____ an element's border.", "urdu_question": "CSS 'مارجن' ایک عنصر کی سرحد کے ____ جگہ بناتی ہے۔", "options": ["inside", "outside", "over", "through"], "answer": "outside"},
        {"question": "In JavaScript, what operator is used for addition?", "urdu_question": "جاوا اسکرپٹ میں، اضافہ کے لیے کون سا آپریٹر استعمال کیا جاتا ہے؟", "options": ["+", "-", "*", "/"], "answer": "+"},
        {"question": "The 'onmouseover' event in JavaScript is triggered when:", "urdu_question": "جاوا اسکرپٹ میں 'onmouseover' ایونٹ کب ٹرگر ہوتا ہے؟", "options": ["the mouse clicks an element", "the mouse pointer moves over an element", "the mouse pointer moves out of an element", "a keyboard key is pressed"], "answer": "the mouse pointer moves over an element"},
        {"question": "A full-stack developer works on:", "urdu_question": "ایک فل اسٹیک ڈویلپر کس پر کام کرتا ہے؟", "options": ["Only the front-end", "Only the back-end", "Both front-end and back-end", "Only the database"], "answer": "Both front-end and back-end"},
        {"question": "Hotmail, one of the first web-based emails, was created by students at which university?", "urdu_question": "ہاٹ میل، پہلے ویب پر مبنی ای میلز میں سے ایک، کس یونیورسٹی کے طلباء نے بنایا تھا؟", "options": ["Harvard", "MIT", "Stanford", "Oxford"], "answer": "Stanford"},
        {"question": "The first computer mouse was made of:", "urdu_question": "پہلا کمپیوٹر ماؤس کس چیز کا بنا تھا؟", "options": ["Plastic", "Metal", "Wood", "Glass"], "answer": "Wood"},
        {"question": "Which tag defines the title that appears in the browser tab?", "urdu_question": "کون سا ٹیگ اس عنوان کی وضاحت کرتا ہے جو براؤزر ٹیب میں ظاہر ہوتا ہے؟", "options": ["<h1>", "<meta>", "<title>", "<header>"], "answer": "<title>"},
        {"question": "What does 'responsive design' mean in web development?", "urdu_question": "ویب ڈیولپمنٹ میں 'رسپانسیو ڈیزائن' کا کیا مطلب ہے؟", "options": ["The website responds quickly", "The website looks good on all devices and screen sizes", "The website has many animations", "The website can be edited by users"], "answer": "The website looks good on all devices and screen sizes"},
        {"question": "In the CSS rule `p { color: blue; }`, what is `p`?", "urdu_question": "CSS اصول `p { color: blue; }` میں، `p` کیا ہے؟", "options": ["The property", "The value", "The declaration", "The selector"], "answer": "The selector"},
        {"question": "In the CSS rule `p { color: blue; }`, what is `color`?", "urdu_question": "CSS اصول `p { color: blue; }` میں، `color` کیا ہے؟", "options": ["The selector", "The property", "The value", "The rule"], "answer": "The property"},
        {"question": "How do you write a multi-line comment in JavaScript?", "urdu_question": "آپ جاوا اسکرپٹ میں ایک کثیر سطری تبصرہ کیسے لکھتے ہیں؟", "options": ["// comment", "<!-- comment -->", "/* comment */", "## comment"], "answer": "/* comment */"},
        {"question": "Which of these would you use to store a list of items in a single JavaScript variable?", "urdu_question": "آپ ایک ہی جاوا اسکرپٹ متغیر میں آئٹمز کی فہرست کو ذخیرہ کرنے کے لیے ان میں سے کس کا استعمال کریں گے؟", "options": ["String", "Number", "Boolean", "Array"], "answer": "Array"},
        {"question": "To change an element's background color with JavaScript, you would modify its ____ property.", "urdu_question": "جاوا اسکرپٹ کے ساتھ کسی عنصر کے پس منظر کا رنگ تبدیل کرنے کے لیے، آپ اس کی ____ خاصیت میں ترمیم کریں گے۔", "options": ["HTML", "style", "script", "attribute"], "answer": "style"},
        {"question": "The 'console.log()' function in JavaScript is primarily used for:", "urdu_question": "جاوا اسکرپٹ میں 'console.log()' فنکشن بنیادی طور پر کس لیے استعمال ہوتا ہے؟", "options": ["Displaying alerts to the user", "Writing text to the webpage", "Debugging and printing information to the browser console", "Changing CSS styles"], "answer": "Debugging and printing information to the browser console"},
        {"question": "Which HTML form element is used for a single-line text input?", "urdu_question": "کون سا HTML فارم عنصر ایک سطری ٹیکسٹ ان پٹ کے لیے استعمال ہوتا ہے؟", "options": ["<textarea>", "<input type='text'>", "<select>", "<button>"], "answer": "<input type='text'>"},
        {"question": "What does a web server do?", "urdu_question": "ویب سرور کیا کرتا ہے؟", "options": ["Styles web pages", "Adds interactivity", "Stores and delivers web pages to users", "Writes HTML code"], "answer": "Stores and delivers web pages to users"},
        {"question": "Which technology forms the 'skeleton' of a web page?", "urdu_question": "کون سی ٹیکنالوجی ویب صفحہ کا 'ڈھانچہ' بناتی ہے؟", "options": ["CSS", "JavaScript", "HTML", "PHP"], "answer": "HTML"},
        {"question": "What does the CSS property `display: flex;` do?", "urdu_question": "CSS کی خاصیت `display: flex;` کیا کرتی ہے؟", "options": ["It makes an element a block element", "It enables the Flexbox layout model", "It hides the element", "It makes text bold"], "answer": "It enables the Flexbox layout model"},
        {"question": "An event handler in JavaScript is a:", "urdu_question": "جاوا اسکرپٹ میں ایونٹ ہینڈلر کیا ہے؟", "options": ["Type of error", "Variable that stores an event", "Function that runs when a specific event occurs", "CSS style"], "answer": "Function that runs when a specific event occurs"},
        {"question": "Which tag should contain the entire visible content of your HTML page?", "urdu_question": "آپ کے HTML صفحہ کا پورا نظر آنے والا مواد کس ٹیگ میں ہونا چاہئے؟", "options": ["<head>", "<body>", "<style>", "<script>"], "answer": "<body>"}
    ];
    
    // --- State and DOM Elements ---
    let phoneRecords = JSON.parse(localStorage.getItem('phoneRecords')) || [];
    let questions = [];
    let current_question_index = 0;
    let score = 0;
    let correctAnswers = 0;
    let incorrectAnswers = 0;
    let userName = '';
    let userDetail = '';
    let userPhone = '';
    let timerId = null;

    const allScreens = document.querySelectorAll('.screen');
    const loginScreen = document.getElementById('login-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const resultsScreen = document.getElementById('results-screen');
    
    const nameEntry = document.getElementById('name-entry');
    const detailEntry = document.getElementById('detail-entry');
    const phoneEntry = document.getElementById('phone-entry');
    const startQuizBtn = document.getElementById('start-quiz-btn');
    
    const welcomeText = document.querySelector('.welcome-text');
    const progressLabel = document.getElementById('progress-label');
    const scoreLabel = document.getElementById('score-label');
    const questionEng = document.getElementById('question-eng');
    const questionUrdu = document.getElementById('question-urdu');
    const optionsContainer = document.getElementById('options-container');
    const feedbackLabel = document.getElementById('feedback-label');

    const resultsSummary = document.getElementById('results-summary');
    const playAgainBtn = document.getElementById('play-again-btn');
    const mainMenuBtn = document.getElementById('main-menu-btn');
    
    const recordModal = document.getElementById('record-modal');
    const viewRecordBtn = document.getElementById('view-record-btn');
    const closeBtn = recordModal.querySelector('.close-button');
    const recordDetails = document.getElementById('record-details');
    const printRecordBtn = document.getElementById('print-record-btn');
    
    const sidebarUnlockView = document.getElementById('sidebar-unlock-view');
    const sidebarContentView = document.getElementById('sidebar-content-view');
    const unlockRecordsBtn = document.getElementById('unlock-records-btn');
    const adminPasswordInput = document.getElementById('admin-password');
    const backToMenuBtn = document.getElementById('back-to-menu-btn');

    // --- Core Functions ---
    
    function shuffleArray(array) {
        return [...array].sort(() => Math.random() - 0.5);
    }

    function showScreen(screen) {
        allScreens.forEach(s => s.classList.remove('active'));
        screen.classList.add('active');
    }
    
    function validateForm() {
        const isNameValid = nameEntry.value.trim() !== '';
        const isDetailValid = detailEntry.value.trim() !== '';
        const isPhoneValid = /^\d{11}$/.test(phoneEntry.value.trim());
        
        startQuizBtn.disabled = !(isNameValid && isDetailValid && isPhoneValid);
    }

    function startQuiz() {
        userName = nameEntry.value.trim();
        userDetail = detailEntry.value.trim();
        userPhone = phoneEntry.value.trim(); 

        const record = { name: userName, phone: userPhone, date: new Date().toLocaleDateString() };
        phoneRecords.push(record);
        localStorage.setItem('phoneRecords', JSON.stringify(phoneRecords));
        if (!sidebarContentView.classList.contains('hidden')) {
            loadRecordsToSidebar();
        }
        
        current_question_index = 0;
        score = 0;
        correctAnswers = 0;
        incorrectAnswers = 0;
        questions = shuffleArray(questions_data);
        
        welcomeText.textContent = `Welcome, ${userName}!`;
        scoreLabel.textContent = `Score: ${score}`;
        
        // UPDATED: Set Chapter 8 titles
        document.querySelector('.subtitle').textContent = 'Chapter 8: Web Development with HTML, CSS, and JavaScript';
        document.querySelector('.quiz-title').textContent = 'Chapter 8 Quiz';
        
        showScreen(quizScreen);
        displayQuestion();
    }

    function displayQuestion() {
        clearTimeout(timerId);
        feedbackLabel.innerHTML = "";
        optionsContainer.innerHTML = "";

        if (current_question_index < questions.length) {
            const q_data = questions[current_question_index];
            progressLabel.textContent = `Question: ${current_question_index + 1} / ${questions.length}`;
            questionEng.textContent = q_data.question;
            questionUrdu.textContent = q_data.urdu_question;

            const shuffledOptions = shuffleArray(q_data.options);

            shuffledOptions.forEach(option => {
                const button = document.createElement('button');
                button.className = 'option-button';
                button.textContent = option;
                button.addEventListener('click', () => selectAnswer(button, q_data.answer));
                optionsContainer.appendChild(button);
            });
        } else {
            showResults();
        }
    }

    function selectAnswer(selectedButton, correctAnswer) {
        document.querySelectorAll('.option-button').forEach(btn => btn.disabled = true);

        if (selectedButton.textContent === correctAnswer) {
            score++;
            correctAnswers++;
            selectedButton.classList.add('correct');
            feedbackLabel.innerHTML = `<span style="color: var(--correct-color);">Correct! (درست)</span>`;
        } else {
            incorrectAnswers++;
            selectedButton.classList.add('wrong');
            feedbackLabel.innerHTML = `<span style="color: var(--wrong-color);">Wrong! (غلط)</span><br><span style="color: var(--primary-text);">Correct was: ${correctAnswer}</span>`;
            document.querySelectorAll('.option-button').forEach(btn => {
                if (btn.textContent === correctAnswer) {
                    btn.classList.add('correct');
                }
            });
        }
        scoreLabel.textContent = `Score: ${score}`;
        timerId = setTimeout(nextQuestion, 2500);
    }
    
    function nextQuestion() {
        current_question_index++;
        displayQuestion();
    }

    function showResults() {
        const percentage = (score / questions.length) * 100;
        resultsSummary.innerHTML = `
            You answered ${score} out of ${questions.length} questions correctly.<br>
            <span class="urdu">آپ نے ${questions.length} میں سے ${score} سوالات کے صحیح جواب دیے۔</span><br>
            <strong>Final Score: ${percentage.toFixed(2)}%</strong>
        `;
        showScreen(resultsScreen);
    }

    function showLoginScreen() {
        nameEntry.value = "";
        detailEntry.value = "";
        phoneEntry.value = "";
        startQuizBtn.disabled = true;
        // UPDATED: Set Chapter 8 title
        document.querySelector('.subtitle').textContent = 'Chapter 8: Web Development with HTML, CSS, and JavaScript';
        showScreen(loginScreen);
    }

    function showPlayerRecordModal() {
        const totalAttempted = current_question_index;
        const percentage = (totalAttempted > 0) ? (score / totalAttempted) * 100 : 0;
        
        recordDetails.innerHTML = `
            <p><strong>Name (نام):</strong> ${userName}</p>
            <p><strong>Class/Roll No (کلاس/رول نمبر):</strong> ${userDetail}</p>
            <p><strong>Phone No (فون نمبر):</strong> ${userPhone}</p>
            <p><strong>Attempted (حل شدہ سوالات):</strong> ${totalAttempted}</p>
            <p class="correct"><strong>Correct (درست جوابات):</strong> ${correctAnswers}</p>
            <p class="wrong"><strong>Incorrect (غلط جوابات):</strong> ${incorrectAnswers}</p>
            <p><strong>Score (اسکور):</strong> ${score}</p>
            <p class="percentage"><strong>Percentage (فیصد):</strong> ${percentage.toFixed(2)}%</p>
        `;
        recordModal.style.display = "flex";
    }

    function printRecord() {
        const recordText = `Name: ${userName}\nClass/Roll No: ${userDetail}\nPhone No: ${userPhone}\n${recordDetails.innerText}`;
        // UPDATED: Set Chapter 8 title for print
        const blob = new Blob([`Shaheen School & Coaching Center\n--- Player Quiz Record ---\nChapter 8: Web Development with HTML, CSS, and JavaScript\n\n${recordText}`], { type: 'text/plain' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `${userName}_ch8_quiz_record.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(a.href);
    }

    function loadRecordsToSidebar() {
        sidebarContentView.innerHTML = '';
        if (phoneRecords.length === 0) {
            sidebarContentView.innerHTML = "<p>No records yet.</p>";
        } else {
            [...phoneRecords].reverse().forEach(record => {
                const item = document.createElement('div');
                item.className = 'sidebar-record';
                item.textContent = `${record.name} - ${record.phone}`;
                sidebarContentView.appendChild(item);
            });
        }
    }
    
    // Event Listeners
    nameEntry.addEventListener('input', validateForm);
    detailEntry.addEventListener('input', validateForm);
    phoneEntry.addEventListener('input', validateForm);
    
    startQuizBtn.addEventListener('click', startQuiz);
    playAgainBtn.addEventListener('click', startQuiz);
    mainMenuBtn.addEventListener('click', showLoginScreen);
    
    viewRecordBtn.addEventListener('click', showPlayerRecordModal);
    closeBtn.addEventListener('click', () => recordModal.style.display = 'none');
    printRecordBtn.addEventListener('click', printRecord);
    
    backToMenuBtn.addEventListener('click', showLoginScreen);
    
    unlockRecordsBtn.addEventListener('click', () => {
        if (adminPasswordInput.value === '521') {
            sidebarUnlockView.classList.add('hidden');
            sidebarContentView.classList.remove('hidden');
            loadRecordsToSidebar();
            sessionStorage.setItem('adminUnlocked', 'true');
        } else {
            alert('Incorrect Password!');
            adminPasswordInput.value = '';
        }
    });

    window.addEventListener('click', (event) => {
        if (event.target == recordModal) {
            recordModal.style.display = 'none';
        }
    });

    // Initial load for sidebar
    if (sessionStorage.getItem('adminUnlocked') === 'true') {
        sidebarUnlockView.classList.add('hidden');
        sidebarContentView.classList.remove('hidden');
        loadRecordsToSidebar();
    }
});