import express, { Application } from "express";
import cors from "cors";
import { UserRoute } from "./user/user.route";

export default class App {
  public app: Application;

  constructor() {
    this.app = express();
    this.config();
    this.routes();
  }

  private config(): void {
    this.app.use(cors());
    this.app.use(express.json());
  }

  private routes(): void {
    const userRoute = new UserRoute();
    this.app.use(userRoute.router);
  }
}
