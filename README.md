# Victory Zone

Victory Zone is a sports tournament discovery and organizer-management web application. Players can explore tournaments, while organizers can create and manage tournament listings and their profiles.

## Features

- Player and organizer-facing pages
- User signup and login
- Organizer profile creation and updates
- Tournament publishing
- Tournament search by city and sport/game
- MySQL database integration
- Cloudinary image uploads

## Tech stack

- **Backend:** Node.js, Express
- **Database:** MySQL (`mysql2`)
- **Image hosting:** Cloudinary
- **Frontend:** HTML, CSS, JavaScript

## Requirements

- Node.js 20.12 or newer (for Node's `--env-file-if-exists` option)
- npm
- A MySQL database
- A Cloudinary account

## Run locally

1. Clone this repository:

   ```bash
   git clone https://github.com/kuber0007/victory-zone.git
   cd victory-zone
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create your local environment file:

   ```bash
   cp .env
   ```

   On Windows Command Prompt, use:

   ```bat
   copy .env
   ```

4. Open `.env` and add your own MySQL and Cloudinary credentials.

5. Create/configure the database and tables expected by the application. The original project archive did not include a database schema or SQL dump, so the table definitions must be obtained separately.

6. Start the server:

   ```bash
   npm start
   ```

7. Open [http://localhost:2005](http://localhost:2005).

For development with Node's watch mode:

```bash
npm run dev
```

## Environment variables

| Variable | Description |
|---|---|
| `PORT` | Port used by the Express server (default: `2005`) |
| `DB_HOST` | MySQL server hostname |
| `DB_PORT` | MySQL server port |
| `DB_NAME` | Database name |
| `DB_USER` | MySQL username |
| `DB_PASSWORD` | MySQL password |
| `DB_SSL` | Set to `true` if your provider requires TLS |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |

**Never commit your `.env` file or real credentials.** The `.env.example` file contains placeholders only.

## Project structure

```text
victory-zone/
├── public/
│   ├── pics/          # Images used by the frontend
│   ├── style/         # Stylesheets
│   ├── uploads/       # Local upload assets
│   └── *.html         # Frontend pages
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## Important security note

This repository is a cleaned-up portfolio/learning project, not a production security audit. Before deploying it for real users, review authentication and authorization, password hashing, input validation, upload restrictions, error handling, and database schema management. In particular, the existing application includes legacy routes that send credentials through query strings and compare stored passwords directly; replace these with secure POST-based authentication and password hashing before production use.

## License

MIT
