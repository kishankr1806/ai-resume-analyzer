import "dotenv/config";
import app from './src/app.js';
import pool from './src/config/database.js';


app.listen(3000, () => {
  console.log('Server is running on port 3000');
});