import ShortUrlModel from "../models/shortUrl.model.js";

const redirectShortUrl = async (req, res) => {
    try {
        const { code } = req.params;
        console.log(code);

        const shortUrl = await ShortUrlModel.findOne({ short_url: code });
        console.log(shortUrl);
        if (!shortUrl) {
            return res.status(404).json({ error: "URL not found" });
        }
        shortUrl.clicks += 1;
        await shortUrl.save();
        res.redirect(shortUrl.full_url);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export default redirectShortUrl;