import express from "express";
import type { Express } from "express";

export function createApplication(): Express {
	const app = express();

	// middlewares

	// routes
	app.get("/", (req, res) => {
		return res.json({ message: "Hello from Auth Service" });
	});

	return app;
}
