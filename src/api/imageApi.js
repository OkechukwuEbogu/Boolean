import axios from "axios";

import { stripHtml } from "../utils/formatters";

// Create one Axios instance for Wikimedia Commons.
const imageClient = axios.create({
  baseURL: "https://commons.wikimedia.org/w/api.php",
  timeout: 15000,
});

// Search for photographs near a set of coordinates.
export async function getNearbyImages({ lat, lon, radius = 1000 }) {
  const response = await imageClient.get("", {
    params: {
      action: "query",
      format: "json",

      // Search for image files near the supplied coordinates.
      generator: "geosearch",
      ggscoord: `${lat}|${lon}`,
      ggsradius: radius,
      ggsnamespace: 6,
      ggsprimary: "all",
      ggslimit: 10,

      // Request image URLs and attribution information.
      prop: "imageinfo",
      iiprop: "url|extmetadata",
      iiurlwidth: 800,
    },
  });

  // Wikimedia returns the search results as an object.
  const pages = response.data.query?.pages || {};

  // Convert the results into an array of usable photographs.
  const images = Object.values(pages)
    .map((page) => {
      const imageInfo = page.imageinfo?.[0];

      if (!imageInfo) {
        return null;
      }

      const metadata = imageInfo.extmetadata || {};

      return {
        title: page.title,
        url: imageInfo.thumburl || imageInfo.url,

        // Information needed to credit the photographer.
        artist: stripHtml(metadata.Artist?.value) || "Unknown author",
        license: metadata.LicenseShortName?.value || "See source",
        licenseUrl: metadata.LicenseUrl?.value || "",
        sourceUrl: imageInfo.descriptionurl || "",
      };
    })
    .filter((image) => image && image.url);

  return images;
}

export default imageClient;
