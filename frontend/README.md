# Blood & Organ Donation System - Frontend

React frontend with Tailwind CSS for blood and organ donation management.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure API URL (already set in .env):
```
REACT_APP_API_URL=http://localhost:8000
```

3. Start development server:
```bash
npm start
```

Application will open at: http://localhost:3000

## Features

- **Donors Management**: Add and view donors with blood group filtering
- **Patients Management**: Add and view patients with blood group filtering
- **Donations**: Record blood and organ donations
- **Matching Donors**: Find donors matching patient blood group

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Donors.js           # Donors management
│   │   ├── Patients.js         # Patients management
│   │   ├── Donations.js        # Donations recording
│   │   └── MatchingDonors.js   # Matching donors finder
│   ├── api.js                  # API client
│   ├── App.js                  # Main application
│   ├── index.js                # Entry point
│   └── index.css               # Tailwind CSS
├── package.json
└── tailwind.config.js
```

## Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

## Technologies

- React 18
- Tailwind CSS
- Axios
- Create React App
