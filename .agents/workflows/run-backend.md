---
description: How to run the backend server
---

Follow these steps to start your backend API:

1. **Open a new Terminal** in your code editor.
2. **Navigate to the server folder**:
   ```powershell
   cd server
   ```
3. **Install dependencies** (if you haven't already):
   // turbo
   ```powershell
   npm install
   ```
4. **Start the server in Development mode** (auto-restarts on changes):
   // turbo
   ```powershell
   npm run dev
   ```
   *Note: If you just want to start it once without auto-restart, use `npm start`.*

5. **Ensure MongoDB is running**:
   Make sure you have MongoDB installed and running on your system. By default, the server connects to `mongodb://localhost:27017/restaurantManagement`.

### Common Issues
- **Port 5000 already in use**: Change the `PORT` in the `server/.env` file.
- **MongoDB Connection Error**: Check if your MongoDB service is started and the connection string in `.env` is correct.
