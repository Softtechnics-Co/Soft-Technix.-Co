// Pehle yahan Firebase init hota tha. Ab sab kuch server API par chalta hai;
// db / auth sirf compatibility ke liye placeholder objects hain.
export const db = { type: "softtechnix-api" };
export { auth } from "./authShim";
