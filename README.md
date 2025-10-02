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


















NEW INTERVIEW: BOOMERANG
##################################################################################################################################################################################################

What ended up being asked:
- setting up messaging service, just a tech demo: how would we start?
- SQL backend
- tables for: messaging history, users, friends, ...
- "database table for storing messages is fine"

Q: when I click a friend of mine our conversation pops up. what is the data flow?
Q: like how does the recipient know the message is sent? what happens? how is the users messages refreshed? is something listening?


Software Engineer (Full-Stack)
$100k – $150k CAD
About the job
At Boomerang, we’re on a mission to revolutionize how employers stay connected with their former colleagues. We believe relationships matter and are here to provide a simple, affordable, and automated solution that keeps those connections alive. We are a seed-stage company (~ $12M in venture capital from Tier 1 funds) that has assembled some of the best builders, designers, and product minds to reimagine the future of work.

We're seeking a Software Engineer to join our Toronto office as one of our first fifteen hires. This is an opportunity to join us on the ground floor, working alongside seasoned founders with a track record of successful companies. As a pivotal member of our growing team, you'll have the chance to make a significant impact and contribute to our collective vision.

About the Role

As a Software Engineer, you will work on our engineering team on a broad range of technologies, developing features on the entire stack. We are looking for a motivated self-starting person that is willing to take on big challenges. You must also be an empathetic team member, who works well in a team environment and values communication and collaboration. Here are some of the things you’ll be doing:

Build reliable and scalable back-end functionality and APIs to power our front-end clients
Build beautiful front-end experiences
Make tweaks and improvements to our AI algorithms
Participate in the whole lifecycle of code, design, development, review, deployment, and testing
Skills and Experience

Bachelor's degree in Computer Science, Computer Engineering, or other related field
2 - 3 years of experience
Kotlin, Spring Boot
React
MySQL
Python, AWS
Docker
Experience working with remote teams
Note: Not all of these technologies are required, if you have a subset of these we would love to talk to you!
Flexibility and Logistics:

Location
Toronto (1 day per week)

Compensation
CAD $100k - $150k annually, depending on experience

Our Values

We believe values aren't just a top-down process but a collective effort. Our values: integrity, balance, growth, and results, guide us in decision-making and shape our behavior. We speak our truth, keep our promises, and trust each other. We embrace failure, curiosity, and continuous improvement. We ask questions without fear of judgment. We value harmony within ourselves, our team, and our community because we understand that it leads to better results. We look at outcomes over outputs and enjoy working hard (and having fun) together.

How We Work

At Boomerang, we are here to learn and become better leaders, managers, and people. You are encouraged to spend 80% of your time on core projects and 20% on innovation activities that pique your interests (including things outside of work). We enforce no meeting Fridays to allow time for these projects.


##################################################################################################################################################################################################


Kotlin: friendlier alternative to java, has type inference, ...


React: I'm making a project right now, I've used Angular too... lots of experience with Javascript/Typescript (Hyalto, iSight)

MySQL: Experience at previous job -- had to write DB upgrade scripts, make queries updating the database for testing, cloning DBs / importing, etc.

Python AWS: experience at Hyalto -- Kubernetes, EKS, node management, IAM roles (things wouldn't delete because this wasn't set correctly)

Docker: also Hyalto, SSHing into docker containers, ...

Remote teams: nearly all the time

Engineering questions:
Authenitcation -- OAuth, Cognito (amazon service), a database table with user profiles storing 
AWS: MAKING SURE PERMISSIONS WERE SET CORRECTLY, S3 buckets shouldnt be pulbically available for example
Building environments: using TERRAFORM or some other equivalent -- new devs should be able to start up their own environment easily, same with new customers

Logging: we used log4j at our old place

Things I might answer strong on:
- lint for enforcing best practices
- Oauth
- S3 buckets for files, images etc., RDS for MySQL for everything else (SQL needs INDEXING)
- some kind of caching strategy: I know we used RabbitMQ for this (or redis?), need multiple queues: high/low priority, pub/sub system




CI/CD:
- unit tests
- Jenkins, setting up pipelines (which run unit tests among other things, minify files, WAR file creation when merged)


Interview OVER what I LEARNED:
- I NEED TO PRACTICE MORE FOR ARCHITECT QUESTIONS!
- MAKE MY OWN SHIT!!!
- At Hyalto we used SHORT POLLING which sucks!!!
- for something like a messaging app you'd probably use web sockets, long polling for a demo
- the messaging service could live in a lambda function for a demo, would definitely live outside the main app. probably in a container that's running 24/7 listening
- 