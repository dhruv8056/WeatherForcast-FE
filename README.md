## Weather Forecast Frontend

Simple weather forecast web app built with React.  
You can search by city, see the current weather, and view a short weekly forecast in a clean UI.

### What this app does

- **Search by city**: Type a city name and fetch live weather data.
- **Current weather**: Temperature, conditions, wind, and humidity for “right now”.
- **Weekly forecast**: Compact table view of the next few days.
- **Weather details**: Extra information in a focused layout.
- **Responsive layout**: Works on common desktop and laptop screen sizes.

### Tech stack

- **React** with **Create React App**
- **styled-components** for styling
- **Axios** for API requests
- **Font Awesome** icons for weather visuals

### Requirements

- **Node.js**: version **18 or higher** (recommended)
- **npm**: comes with Node.js
- Internet connection (the app calls the OpenWeather API)

### Getting started

1. **Clone the repo**
   - `git clone <your-repo-url>`
   - `cd WeatherForcast-FE`
2. **Install dependencies**
   - `npm install`
3. **Start the development server**
   - `npm start`
4. Open your browser at `http://localhost:3000`

### Running a production build

- To create an optimized build:
  - `npm run build`
- This generates a `build` folder that you can deploy to any static hosting service.

### API key note

- The app uses the **OpenWeather** API.  
- There is a demo API key already wired in `src/api/weather.js`.  
- For your own use, replace that key with your personal key from OpenWeather.
