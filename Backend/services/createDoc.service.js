import ShortUrlModel from "../models/shortUrl.model.js";

const createDocService = (req, short_url) => {
    const newShortUrl = new ShortUrlModel({
            full_url: req.body.full_url,
            short_url: short_url
        })
    newShortUrl.save();
}

export default createDocService;