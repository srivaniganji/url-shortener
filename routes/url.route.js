import express from "express";
import {generateShortUrl, redirectToOriginal} from "../controllers/url.controller.js";

const router = express.Router();

router.post("/shorturl", generateShortUrl);
router.get("/:shortid", redirectToOriginal);

export default router;