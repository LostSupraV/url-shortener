import ShortUrlModel from "../models/shortUrl.model.js";
import generateId from "../utils/generateId.js";

const createShortUrl = async (req, res) => {
    try {
        const { full_url, short_url } = req.body;

        if (!full_url) {
            return res.status(400).json({ error: "full_url is required" });
        }

        let shortCode = short_url || generateId(7);

        const existingUrl = await ShortUrlModel.findOne({ short_url: shortCode });
        if (existingUrl) {
            return res.status(400).json({ error: "Short URL already exists" });
        }

        const newShortUrl = new ShortUrlModel({
            full_url: full_url,
            short_url: shortCode
        });

        await newShortUrl.save();
        res.json({ short_url: shortCode });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export default createShortUrl;