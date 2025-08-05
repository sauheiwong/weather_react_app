# Dynamic Weather Forecast App

This is a dynamic weather forecast application built with the React framework and Weather API. Users can get real-time weather information, including current conditions and future forecasts, by entering a city name.

## Features

- **Real-time Weather Search**: Fetches and displays real-time weather data from the Weather API based on a city name.
- **Detailed Weather Information**: Shows detailed information such as temperature, humidity, wind speed, and "feels like" temperature.
- **Weather Forecast**: Provides a weather forecast for the upcoming days.
- **Responsive Design**: The user interface is designed to be responsive across different screen sizes.
- **Error Handling**: Displays clear error messages for invalid user input or failed API requests.

## Tech Stack

- **Frontend Framework**: React (initialized with Vite)
- **Programming Language**: TypeScript
- **Styling**: CSS
- **Data Source**: Weather API

## Project Setup and Execution

Follow these steps to set up and run the project:

**1. Prerequisites**

Ensure you have [Node.js](https://nodejs.org/) (version 18.x or higher is recommended) and npm installed in your development environment.

**2. Get API Key**

- Go to the [Weather API](https://www.weatherapi.com/) website and register for an account.
- After logging in, obtain an API Key from your account page.

**3. Install Dependencies**

Clone the project to your local machine, open a terminal in the project's root directory, and run the following command:

```bash
npm install
```

**4. Set Environment Variables**

In the project's root directory, create a file named `.env.local` and add the API key you obtained from the Weather API:

```
VITE_WEATHER_API_KEY=your_api_key_here
```

**5. Start the Project**

After completing the setup, run the following command to start the development server:

```bash
npm run dev
```

The application will start locally (usually at `http://localhost:5173`).

## Project Structure

```
weather-app/
├── public/              # Static assets
├── src/
│   ├── assets/          # Image assets, etc.
│   ├── components/      # React components
│   │   ├── search.tsx   # Search bar
│   │   ├── detail.tsx   # Weather details display
│   │   └── ...
│   ├── App.tsx          # Main application component
│   ├── main.tsx         # Application entry point
│   └── index.css        # Global styles
├── .env.local           # Environment variables (API key)
├── package.json         # Project dependencies and scripts
└── README.md            # Project documentation
```
