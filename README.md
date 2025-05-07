#################################### INTRO ################################################

I want to take what I've learned from interviews and improve with this project
Architecture / Senior stuff is hard

Test questions I was asked:

1st interview:

- we have a CMS (content management system)
- CMS thing creates articles
- need to interact with CMS: make api calls, then display article that the CMS creates
- I said to store an article once its created in a database table
- need a unique value (key) that identifies each article stored in the db table record, not sure what to base this off though
- not sure what the CMS was sending over to us: an entirely created and hosted article? or bits and peices of an article we needed to assemble?

3rd interview:

- architecture stuff w/ Boris
- queues: HIGH and LOW priority! how to determine what's low and what's high? spam?
- sql indexing: when and where to do it? what do you index?
  - sql index is basically a sorted list with a value + a pointer value telling you where to get the rest of that info
  - indexes can be multi-column (multi-column + the pointer value)
  - indexes need to be updated: write operations need to write to table AND any indexes that are impacted as well
  - use SQL EXPLAIN to test your indeces

what do I want to learn and show off?

- I can do more than single page apps
- sql indexing
- queues!
- back-end sql database
-

####################################################################################

# 3 hour interview notes:

######################################################################### 3 hour interview notes: ###############################################################################
1-on-1 for 1 hour w/ 3 different people

- you'll be introducing yourself
- there will be technical questions
- feel free to ask your own questions

How to talk about myself...?

- STORIES
  - times you succeeded
  - times you failed
  - interests
  - pet peeves
  - what makes you unique? what is your own self-conception?
  - WHO AM I?

Technical:

- quality coding -- similar to tech screening, solve in Javascript
- simple, maintainable, robust, organized

Architecture / Systems Design

- whatever tool you want: pen & paper, draw.io, etc.
- operational business metrics...?

Operational / Engineering Excellence:

- do you have... latency?
- availability, code coverage, testing automation...
- look wholistically

########################################################################################################################################################

# ReactApp

Q: Back-end development with javascript: how?
A1: Remember your MEAN stack app? maybe that?
A2:

################################################################### Job Description ###################################################################

The Daily

Contribute to the architecture and implementation of front-end systems with a focus on performance.

Contribute to the code & architecture reviews and champion best practices for the organization by defining and evolving engineering standards

Work primarily in modern Javascript using AWS services, Postgres, Elasticsearch, and Redis and mentor peers in those languages and tools

Stay abreast of industry trends and announcements. Understand how changes can impact our business and raise concerns and/or propose solutions to mitigate.

Code! Be passionate about software engineering with a strong sense of ownership for the code that you and your team write.

Fail up, learn from research and experiments, and ultimately choose the best solution to succeed the company objectives

Follow a progressive development methodology, moving from proofs of concept to prototypes to production releases

#######################################################################################################################################################

1. Core JavaScript Concepts
   Closures, hoisting, and the event loop

this binding and prototype inheritance

Asynchronous programming (callbacks, promises, async/await)

ES6+ features (destructuring, spread/rest, arrow functions, template literals)

JavaScript execution context and scope

Exercises:

Implement a function that demonstrates closures.

Create an example where this behaves differently in an arrow function vs. a regular function.

Write a function that returns a promise and resolves after a given time.

2. Data Structures & Algorithms
   Arrays & Objects (map, reduce, filter, etc.)

Recursion and iterative problem-solving

Common algorithms (sorting, searching)

Time and space complexity (Big O notation)

Exercises:

Implement a function that finds the longest substring without repeating characters.

Write a debounce and throttle function.

Implement a function to deep clone an object.

3. Frontend Performance & Optimization
   Lazy loading, code splitting

Event delegation and reducing reflows

Memory leaks in JS (e.g., event listeners, closures)

Exercises:

Optimize a web page using JavaScript.

Implement an infinite scroll component.

4. Node.js & Backend JavaScript
   Express.js basics

Middleware and request handling

Asynchronous operations with databases (Postgres, Redis, Elasticsearch)

Exercises:

Create a simple REST API with Express.js.

Implement caching using Redis.

Query Elasticsearch from a Node.js app.

5. Testing & Debugging
   Unit testing with Jest or Mocha

Debugging using browser dev tools and console.log()

Writing testable and maintainable code

Exercises:

Write unit tests for an existing function.

Debug a piece of broken JavaScript code.

6. System Design & Architecture
   Microservices, API design

Scaling with AWS services

Caching strategies

Exercises:

Design a scalable system for a URL shortener.

Discuss how you would optimize a high-traffic web application.

###################################

two sided health thing

cooks cleanrs suport staff nurses etc.
nurses want more control over schedules, autonomy, how much $$ they make
but only have access to shifts per week and wage cap

2 sides: health care facil, and workers looking for open shifts

- woprkes get paid as soon as they clock out, like uber for hospitals

looking toe xpain, multi vertical (outside of healthcare, itno edu?)

clear poroblem stmt with task givne
