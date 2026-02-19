# ReactApp - Full-Stack Chat

A modern full-stack web application built with Next.js and Express.js, featuring real-time chat functionality. This project is an effort to put together everything I've learned, with a focus on the back-end details. I'd like to make an easily deployable app that has an independent, server-side database running on a container, and implements mature backend concepts such as database sharding, indexing, queue management, caching, and more

## Features

- **Chatroom functionality**: Live messaging system with user login and logout
- **User Management**: Registration and login system with database persistence
- **Server side database**: PostgreSQL, running on a container independent from the front-end
- **API Documentation**: Auto-generated Swagger documentation
- **Real-Time Updates**: Socket.IO for instant message delivery

## 🛠️ Technology Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **React 18** - Component library
- **Material-UI (MUI)** - UI component library
- **Socket.IO Client** - Real-time communication
- **TypeScript** - Type safety
- **Axios** - HTTP client

### Backend
- **Express.js** - Web application framework
- **Socket.IO** - Real-time bidirectional communication
- **Multiple Database Support**:
  - PostgreSQL (`pg`)
- **Swagger** - API documentation
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## 📝 Planned Features

- [ ] Proper authentication: User password hashing and encryption, JWT?
- [ ] Proper database techniques for scaling: database indexing and database sharding implementation
- [ ] Caching implementation: sessions or queries
- [ ] Message Queue implementation (would need to implement file upload or something to not make this pointless)
- [ ] Multiple chat rooms
- [ ] User status indicators (online/offline)
- [ ] Easier setup for first time use (this could evolve into build pipeline stuff)
- [ ] Proper logging system implementation (perhaps loglevel or logt)
- [ ] Input validation and sanitization

### Installation / Running the app

I'm still working on this, currently I'm using a local build with a launch.json file that works with vscode. Will need to test on another machine and see what initial setup is like

### API Documentation
Visit http://localhost:3001/api-docs for interactive Swagger documentation.


### Database Schema

**USRMST Table (Users):**
- User registration and authentication data

**Messages Table:**
- Chat message storage with timestamps
- Username and room association

## 📄 License

This project is licensed under the ISC License.

## 🔗 Links

- [Next.js Documentation](https://nextjs.org/docs)
- [Material-UI Documentation](https://mui.com/)
- [Socket.IO Documentation](https://socket.io/docs/)
- [Express.js Documentation](https://expressjs.com/)