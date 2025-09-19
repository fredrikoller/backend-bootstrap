import App from "./app";
import { Database } from "./config/Database";

const PORT = process.env.PORT || 3000;
const db = new Database();

db.connect()
  .then(() => {
    const app = new App();
    app.app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Error starting server:", error);
  });
