/* config.js: ALL the settings you will ever need to change live in this file.
   Change a value between the quotes, save, and upload the file to GitHub again. */

window.SITE_CONFIG = {

  name: "Govind Shankar Sharma",

  // The date you started creating content. Write it as YEAR-MONTH-DAY.
  startDate: "2026-12-10",

  // The email app opens with this address when someone taps "Contact".
  email: "govindshankar0011@gmail.com",

  // How big numbers are written. "en-IN" gives 1,23,456 (Indian style).
  // Use "en-US" for 123,456.
  numberLocale: "en-IN",

  // How often the YouTube numbers refresh, in seconds.
  refreshSeconds: 60,

  youtube: {
    handle: "@govindshankarsharma",
    url: "https://youtube.com/@govindshankarsharma",

    // >>> PASTE YOUR YOUTUBE API KEY BETWEEN THE QUOTES BELOW <<<
    // Keep the quotes. Example: apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXX",
    apiKey: "PASTE_YOUR_YOUTUBE_API_KEY_HERE",

    // Shown until the live numbers arrive, or if YouTube cannot be reached
    // and nothing was saved earlier. Update these by hand if you like.
    fallback: { subscribers: 0, views: 0, videos: 0 }
  },

  instagram: {
    handle: "@govindsharma_2707",
    url: "https://www.instagram.com/govindsharma_2707",

    // Instagram has no free public counter, so type your numbers here
    // and update them whenever you like (for example once a week).
    followers: 0,
    posts: 0,

    // OPTIONAL, for later. If you switch to an Instagram Creator or Business
    // account linked to a Facebook Page, you can make these numbers live:
    //   1. Create an app at developers.facebook.com and get your
    //      Instagram user ID and an access token (instagram_basic permission).
    //   2. Paste them below and change enabled to true.
    // Warning: anything in this file is public. Tokens expire (usually after
    // about 60 days), so for a long-term setup it is safer to keep the token
    // on a tiny server and let the website ask that server instead.
    graphApi: {
      enabled: false,
      version: "v23.0",      // check developers.facebook.com for the newest version
      userId: "",
      accessToken: ""
    }
  }
};
