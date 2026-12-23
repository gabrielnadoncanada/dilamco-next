// Ce qui est propre à ce site dans cloudflare/worker.mjs.
import { POST as contact } from "../app/api/lead/contact/route";
import { POST as quick } from "../app/api/lead/quick/route";

export { dynamicPages } from "./dynamic-pages.mjs";

/** Une nouvelle route sous app/api doit être ajoutée ici. */
export const api = {
  "/api/lead/contact": contact,
  "/api/lead/quick": quick,
};
