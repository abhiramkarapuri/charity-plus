
# Charity Plus - Website for NPO/NGO/Charitable Organisation

A website where organizations can create posts for their upcoming charity events and write about popular work they do.
Any user can remotely contribute to these events by posting their work under the contributions section of the event which are later verified by the organization. 
The work of one user inspires other users to do the same.

## Types of Account
* User
* Organization

## User Permissions
A user can
* register themselves on the website
* create a user profile
* edit their profile
* like/dislike a post/event
* comment on a post
* contribute to an event
* delete their comment/contribution
* like/dislike comment of other users/organizations
* like/dislike contributions of other users
* follow/unfollow an organization
* view profile of other users/organizations

## Organization Permissions
An Organization can
* register themselves on the website
* create their profile with details such as their location,website, bio, social media handles.
* edit their profile
* create an event/post
* delete their event/post
* approve a user's contribution
* deny a user's contribution
* comment on a post/event
* like/Dislike a post/event
* like/dislike comment of other users/organizations
* like/dislike contributions of other users
* follow/unfollow other organizations
* view profile of other users/organizations


## Features
* Every post on feed is tagged to differentiate between post & event.
* Every discussion to a post/event is tagged to differentiate between comment & contribution.
* Every contribution is tagged to show the approved/pending approval status.
* A user profile shows the username, handle, location, about, social media handles, list of following and recent comments/contributions.
* An organization profile shows the username, handle, location, about, website link, social media handles, list of followers and recent posts/events.
* A notification is sent to organization when someone follows them or when a comment/contribution is made to their post/event.
* A notification is sent to user when an organization followed by them creates a post/event or when their contribution is approved/denied by the organization.
* A star rating system for users which increases by 1 when their contribution is approved and decreases by 1 if the user deletes an approved contribution.
* A activity rating system for organization which increases by 1 when they create a new post/event and decreases by 1 if they delete it.
* A leaderboard showing the list of users in descending order of their monthly stars by default.
* Leaderboard can be toggled to shows the users in ascending/descending order of their all time stars or monthly stars.
## View live App

https://charityplus-6dce.onrender.com


## Tech Stack Used

### The MERN Stack

* [MongoDB](https://docs.mongodb.com/) - Document database - to store data as JSON 
* [Express.js](https://devdocs.io/express/) - Back-end web application framework running on top of Node.js
* [React](https://reactjs.org/docs/) - Front-end web app framework used
* [Node.js](https://nodejs.org/en/docs/) - JavaScript runtime environment 

### Middleware

* [Redux](https://redux.js.org/basics/usage-with-react) - State management tool used with React
* [Mongoose](https://mongoosejs.com/docs/guide.html) - ODM for MongoDB
* [Cloudinary](https://cloudinary.com/documentation) - Cloud server to store the images

