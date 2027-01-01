# Kaasu, Panam, Dhuddu, Money Money! 💰

A digital version of a Monopoly-themed game set in **Tamil Nadu**, featuring local landmarks, railway stations, and utilities. This is a fan project, not affiliated with or endorsed by Hasbro.

**▶️ [Play it here](https://abhinav-ram.github.io/Kaasu-Panam-Dhuddu-Money-Money/)**

## 🚀 Features

- **Tamil Nadu Theme**: Properties like Marina Beach, Boat Club, Kancheepuram, and Thanjavur.
- **Local Flavor**: Nalla Naal and Anjara Petti cards inspired by local events.
- **Digital Banking**: Integrated bank and player management.
- **Responsive Design**: Built with React and Tailwind CSS for a smooth experience.
- **Interactive Board**: Fully functional digital board with token movements.

## 🛠️ Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) (usually comes with Node.js)

## 📥 Getting Started (Running from ZIP)

If you have downloaded this project as a ZIP file, follow these steps to get it running locally:

1. **Extract the ZIP file**:
   Unzip the downloaded folder to a location of your choice on your computer.

2. **Open a Terminal**:
   Navigate to the extracted folder using your terminal or command prompt:
   ```bash
   cd path/to/extracted/folder
   ```

3. **Install Dependencies**:
   Run the following command to install all necessary packages:
   ```bash
   npm install
   ```

4. **Run the Development Server**:
   Start the app locally:
   ```bash
   npm run dev
   ```

5. **Open the App**:
   Once the server starts, open your browser and navigate to:
   `http://localhost:3000`

## 🏗️ Building for Production

To create an optimized production build:

```bash
npm run build
```

The output will be in the `dist/` folder, which can be served by any static web server.

## 📂 Project Structure

- `src/components/`: Reusable UI components (Board, Phone, Bank, etc.).
- `src/data/`: Game data including property details and cards.
- `src/types.ts`: TypeScript definitions for game state and players.
- `src/utils/`: Helper functions for saving and loading game data.

## 📜 License

Licensed under the [MIT License](LICENSE).

---
*Made with ❤️ for Tamil Nadu.*
