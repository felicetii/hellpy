import { getPublicConfig } from "../lib/config.js";

export default function handler(_req, res) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json(getPublicConfig());
}
