import App from "./app";
import TodoRoutes from "./routes/todo.routes";
import BookRoutes from "./routes/book.routes";
import AuthRoutes from "./routes/auth.routes";
import "dotenv/config";

const app = new App([new TodoRoutes(), new BookRoutes(), new AuthRoutes()]);

app.startServer();
