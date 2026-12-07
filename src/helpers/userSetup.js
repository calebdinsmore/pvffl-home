// Same tag pattern as .eleventy.js, except a tag needs at least one non-digit character (Obsidian's rule),
// so "#1 seed" or "#3" stays plain text instead of becoming a clickable tag.
const TAG_CHAR = "[^\\s!@#$%^&*()=+\\.,\\[{\\]};:'\"?><]";
const tagRegex = new RegExp(`(^|\\s|\\>)(#(?=${TAG_CHAR}*[^\\s\\d!@#$%^&*()=+\\.,\\[{\\]};:'"?><])${TAG_CHAR}+)(?!([^<]*>))`, "g");

function userMarkdownSetup(md) {
  // The md parameter stands for the markdown-it instance used throughout the site generator.
  // Feel free to add any plugin you want here instead of /.eleventy.js
}
function userEleventySetup(eleventyConfig) {
  // The eleventyConfig parameter stands for the the config instantiated in /.eleventy.js.
  // Feel free to add any plugin you want here instead of /.eleventy.js

  // Runs after .eleventy.js defines these filters, so these replace them.
  eleventyConfig.addFilter("taggify", function (str) {
    return (
      str &&
      str.replace(tagRegex, function (match, precede, tag) {
        return `${precede}<a class="tag" onclick="toggleTagSearch(this)" data-content="${tag}">${tag}</a>`;
      })
    );
  });

  eleventyConfig.addFilter("searchableTags", function (str) {
    const match = str && str.match(tagRegex);
    if (!match) {
      return "";
    }
    return match.map((m) => `"${m.split("#")[1]}"`).join(", ") + ",";
  });
}
exports.userMarkdownSetup = userMarkdownSetup;
exports.userEleventySetup = userEleventySetup;
exports.tagRegex = tagRegex;
