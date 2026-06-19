import express from "express";
import ShortUrlModel from "../models/shortUrl.model.js";
import createShortUrl from "../controllers/shortUrlCreate.controller.js";
import redirectShortUrl from "../controllers/shortUrlRedirect.controller.js";

const shortUrlRouter = express.Router();

shortUrlRouter.post("/create", createShortUrl);
shortUrlRouter.get("/:code", redirectShortUrl);

export default shortUrlRouter;