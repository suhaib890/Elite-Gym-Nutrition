import dotenv from "dotenv";
import app from "./app.js";
import connectDatabase from "./config/db.js";
import seedProducts from "./services/seedProducts.js";

dotenv.config();

const port = process.env.PORT || 5000;

async function startServer() {
  await connectDatabase();
  await seedProducts();

  app.listen(port, () => {
    console.log(`API listening on port ${port}`);
  });
}

startServer().catch((error) => {
  console.error("Server failed to start", error);
  process.exit(1);
});
