import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sabarish Padmakumar",
    short_name: "Sabarish",
    description: "Projects, writing, and software experiments by Sabarish Padmakumar.",
    start_url: "/",
    display: "standalone",
    background_color: "#fff8ef",
    theme_color: "#16130f"
  };
}
