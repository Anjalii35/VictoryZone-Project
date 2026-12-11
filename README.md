
# 🏆 Victory Zone

**Victory Zone** is a sports tournament discovery and organizer-management web application where players can explore tournaments and organizers can create, publish, and manage their tournament listings.

## 🌐 Live Demo

🚀 **Live Website:** https://victoryzone.onrender.com/

## ✨ Features

- Player and organizer-facing interfaces.
- User signup and login.
- Organizer profile creation and updates.
- Tournament creation and publishing.
- Search tournaments by city and sport/game.
- MySQL database integration.
- Cloudinary image uploads.
- Responsive frontend interface.

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MySQL, mysql2
- **Image Hosting:** Cloudinary
- **Frontend:** HTML, CSS, JavaScript
- **Deployment:** Render

## 🚀 Run Locally

### Prerequisites

- Node.js 20.12 or newer
- npm
- MySQL database
- Cloudinary account

### 1. Clone the repository

```bash
git clone https://github.com/kuber0007/victory-zone.git
cd victory-zone
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file:

```bash
cp .env.example .env
```

For Windows:

```bat
copy .env.example .env
```

Add your MySQL and Cloudinary credentials to the `.env` file.

### 4. Environment Variables

| Variable | Description |
|---|---|
| PORT | Server port (default: 2005) |
| DB_HOST | MySQL hostname |
| DB_PORT | MySQL port |
| DB_NAME | Database name |
| DB_USER | MySQL username |
| DB_PASSWORD | MySQL password |
| DB_SSL | Enable database TLS if required |
| CLOUDINARY_CLOUD_NAME | Cloudinary cloud name |
| CLOUDINARY_API_KEY | Cloudinary API key |
| CLOUDINARY_API_SECRET | Cloudinary API secret |

### 5. Database Setup

Configure your MySQL database and create the tables required by the application.

**Note:** The original project archive does not include a database schema or SQL dump. The required table definitions must be obtained separately.

### 6. Start the application

```bash
npm start
```

For development:

```bash
npm run dev
```

Open your browser:

http://localhost:2005

## 📁 Project Structure

```text
victory-zone/
├── public/
│   ├── pics/          # Frontend images
│   ├── style/         # CSS stylesheets
│   ├── uploads/       # Upload-related assets
│   └── *.html         # Frontend pages
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## ☁️ Deployment

Victory Zone is deployed on **Render**.

🌍 Live Application: https://victoryzone.onrender.com/

Deployment requires configuring the necessary environment variables, MySQL database connection, and Cloudinary credentials.

## 🔐 Security Considerations

This project is intended for portfolio and learning purposes and has not undergone a complete production security audit.

Before production deployment:

- Implement secure authentication and authorization.
- Hash passwords using bcrypt or Argon2.
- Replace legacy query-string credential handling with secure POST-based authentication.
- Validate and sanitize user inputs.
- Restrict image upload types and sizes.
- Implement proper error handling.
- Secure database credentials and connections.
- Implement database schema management.

**Never commit your `.env` file or expose real credentials.**

## 📄 License

This project is licensed under the MIT License.

---

**Built with ❤️ for the sports community.**

⭐ If you like this project, consider giving the repository a star!
