# BlogSphere

A full-stack blogging platform where users can sign up, write and publish blogs with images, and interact through likes, comments and notifications.

## Live Demo

- **Website:** https://blogsphere-smoky.vercel.app

> The backend runs on a free Render instance, so the first load after a period of inactivity can take up to a minute.

## Features

- Sign up and sign in with email and password, or with Google
- Write blogs with a rich text editor and upload banner images
- Save drafts and publish later
- Edit and delete your own blogs from a dashboard
- Like and comment on blogs
- Notifications for likes and comments
- Search blogs, browse by tags, and see trending blogs
- Edit profile and change password
- Dark and light theme

## Tech Stack

**Frontend:** React, Vite, Tailwind CSS
**Backend:** Node.js, Express
**Database:** MongoDB Atlas (Mongoose)
**Authentication:** JWT, Firebase Authentication (Google sign-in)
**Storage:** AWS S3 for image uploads
**Deployment:** Vercel (frontend), Render (backend)

## Run Locally

1. Clone the repository
   git clone https://github.com/utkarsh8819-bit/BlogSphere.git

2. Start the backend
   cd BlogSphere/server
   npm install
   node server.js

3. Start the frontend (in a second terminal)
   cd "BlogSphere/blogging website - frontend"
   npm install
   npm run dev

## Environment Variables

Create a `.env` file in `server/` with:

DB_LOCATION, SECRET_ACCESS_KEY, AWS_BUCKET_REGION, AWS_BUCKET_NAME, AWS_ACCESS_KEY, AWS_SECRET_ACCESS_KEY

For Firebase, either place your service account file as `server/serviceAccountKey.json`, or set the `FIREBASE_SERVICE_ACCOUNT` environment variable.

Create a `.env` file in `blogging website - frontend/` with:

VITE_SERVER_DOMAIN=http://localhost:3000

Never commit `.env` files or the Firebase key.

## Author

Utkarsh Soni
GitHub: https://github.com/utkarsh8819-bit