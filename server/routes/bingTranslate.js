import { Router } from "express";
import { asyncRoute } from "../lib/asyncRoute.js";
import { requireString } from "../lib/requireString.js";
import { translate } from "../services/bingtranslate/index.js";

export const bingTranslateRouter = Router();

bingTranslateRouter.get(
  "/",
  asyncRoute(async (req, res) => {
    console.log("getting bingTranslate");

    const word = requireString(req.query.q, "q");
    const source = requireString(req.query.source, "source");
    const target = requireString(req.query.target, "target");

    const result = await translate({ q: word, source, target });

    res.json({ word, source, target, ...result });
  }),
);
