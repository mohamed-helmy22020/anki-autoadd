import { Router } from "express";
import { asyncRoute } from "../lib/asyncRoute.js";
import { requireString } from "../lib/requireString.js";
import { translate } from "../services/googletranslate/index.js";

export const googleTranslateRouter = Router();

googleTranslateRouter.get(
  "/",
  asyncRoute(async (req, res) => {
    console.log("getting google translate");
    const word = requireString(req.query.q, "q");
    const source = requireString(req.query.source, "source");
    const target = requireString(req.query.target, "target");

    const result = await translate({ q: word, source, target });

    res.json({ word, source, target, ...result });
  }),
);
