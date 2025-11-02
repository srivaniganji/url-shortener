import Url from "../models/url.model.js";
import shortid from "shortid";

export const generateShortUrl = async (req, res) => {
  const { originalUrl, customId } = req.body;

  if (!originalUrl) {
    return res.status(400).json({ message: "originalUrl is required" });
  }

  try {
    let existing = await Url.findOne({ originalUrl });
    if(existing) return res.json(existing);

    if (customId) {
      let isCustomTaken = await Url.findOne({ shortId: customId });

      if (isCustomTaken) {
        return res.status(409).json({ message: "Custom Id already taken" });
      }

      const newUrl = await Url.create({originalUrl, shortId: customId});
      return res.status(201).json(newUrl);
    }

    const shortId = shortid.generate();
    const newUrl = await Url.create({ originalUrl, shortId });

    return res.status(201).json(newUrl);
  } catch (err) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const redirectToOriginal = async (req, res) => {
  const { shortid } = req.params;

  if (!shortid) {
    return res.status(400).json({ message: "shortId is required" });
  }

  try {
    const url = await Url.findOne({ shortId: shortid });
    if (!url) {
      return res.status(404).json({ message: "Url not found" });
    }

    url.clicks++;
    await url.save();

    return res.redirect(url.originalUrl);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getAnalyticsShortId = async (req, res) => {
  const shortid = req.params;
  if (!shortid) {
    return res.status(400).json({ message: "shortId required" });
  }

  try {
    const url = await Url.findOne({ shortId: shortid });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};
