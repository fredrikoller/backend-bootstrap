import { Router } from "express";
import { UserController } from "./user.controller";

export class UserRoute {
  public router: Router;
  private userController: UserController;

  constructor() {
    this.router = Router();
    this.userController = new UserController();
    this.initializeRoutes();
  }

  private initializeRoutes() {
    this.router.get(
      "/api/user",
      this.userController.getUsers.bind(this.userController)
    );
  }
}
