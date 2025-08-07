# Instagram Comment Analysis App

This application allows users to login with their Instagram account, select their posts or stories, and view the top 5% most engaging comments from their content.

## Features

- Instagram OAuth Authentication
- View user's Instagram posts and stories
- Analyze comments to find the most engaging ones
- Display top 5% of comments based on likes and replies
- Modern, responsive UI

## Setup Instructions

### Prerequisites

1. Node.js (v14 or higher)
2. MySQL (v8 or higher)
3. Instagram Developer Account and App
   - Create an app at https://developers.facebook.com
   - Set up Instagram Basic Display API
   - Configure OAuth Redirect URLs

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a MySQL database and tables:
   ```bash
   mysql -u root -p < database.sql
   ```

4. Configure environment variables:
   - Copy `.env.example` to `.env`
   - Update with your Instagram API credentials and database details

5. Start the server:
   ```bash
   npm start
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

## Usage

1. Open http://localhost:3000 in your browser
2. Click "Login with Instagram"
3. Authorize the application
4. Select a post or story to analyze
5. View the top engaging comments

## Technical Stack

- Frontend:
  - React with TypeScript
  - React Router for navigation
  - Axios for API calls

- Backend:
  - Node.js with Express
  - MySQL database
  - Passport.js for authentication
  - Instagram Graph API integration

## Note

Make sure to replace the Instagram API credentials in the `.env` file with your own credentials from the Facebook Developers Console.
