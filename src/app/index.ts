import express from "express";
import type { Express } from "express";
import { authRouter } from "./auth/routes";
import { authenticationMiddlware } from "./middleware/auth-middleware";

export function createApplication(): Express {
	const app = express();

	// middlewares
	app.use(express.json());
	app.use(authenticationMiddlware());

	// routes
	app.get("/", (req, res) => {
		return res.json({ message: "Hello from Auth Service" });
	});

	app.use("/auth", authRouter);

	return app;
}
