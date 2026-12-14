import { handleChat } from "../lib/chat.js";

export default async function handler(req, res) {
  return handleChat(req, res);
}
