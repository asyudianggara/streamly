const axios = require("axios");

// Service untuk integrasi Vimeo API
class VimeoService {
  constructor() {
    this.accessToken = process.env.VIMEO_ACCESS_TOKEN;
    this.baseUrl = "https://api.vimeo.com";
  }

  // Get video info dari Vimeo
  async getVideoInfo(videoId) {
    try {
      const response = await axios.get(`${this.baseUrl}/videos/${videoId}`, {
        headers: {
          Authorization: `Bearer ${this.accessToken}`,
          Accept: "application/vnd.vimeo.*+json;version=3.4",
        },
      });

      return {
        id: response.data.uri.split("/").pop(),
        title: response.data.name,
        description: response.data.description,
        duration: response.data.duration,
        thumbnail:
          response.data.pictures.sizes[response.data.pictures.sizes.length - 1]
            .link,
        embed: response.data.embed,
      };
    } catch (error) {
      console.error("Error fetching Vimeo video info:", error.message);
      throw new Error("Failed to fetch video information from Vimeo");
    }
  }

  // Get embed code untuk video player
  getEmbedCode(videoId, options = {}) {
    const {
      autoplay = false,
      loop = false,
      title = true,
      byline = true,
      portrait = true,
    } = options;

    return `<iframe src="https://player.vimeo.com/video/${videoId}?h=${options.hash || ""}&autoplay=${autoplay ? 1 : 0}&loop=${loop ? 1 : 0}&title=${title ? 1 : 0}&byline=${byline ? 1 : 0}&portrait=${portrait ? 1 : 0}" 
      width="100%" height="600" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
  }

  // Construct video URL
  getVideoUrl(videoId) {
    return `https://vimeo.com/${videoId}`;
  }
}

module.exports = new VimeoService();
