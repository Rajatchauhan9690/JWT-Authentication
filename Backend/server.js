import "./src/config/env.js";
import app from "./src/app.js";
import { connectDb } from "./src/config/db.js";

connectDb();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
