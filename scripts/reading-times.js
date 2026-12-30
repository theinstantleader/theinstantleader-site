/* Count each article's body and write a reading time into the directory catalog.
   Body text is the article itself: the title, paragraphs, quotes, and subheadings.
   The date, picture, next-article link, theme links, header, and footer are left out.
   230 words a minute, rounded up, and never under 1 minute.
   Re-run after an article changes: node scripts/reading-times.js
*/
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const catalogPath = path.join(root, "assets", "articles-catalog.js");

const TOPICS = {
  "how-to-have-difficult-conversations-as-a-new-manager": ["Communicating at work", "messages-square"],
  "how-to-set-clear-expectations-as-a-new-manager": ["Communicating at work", "list-checks"],
  "how-to-motivate-your-team-as-a-new-manager": ["Confidence from within", "shield"],
  "how-to-give-feedback-as-a-new-manager": ["Giving and receiving feedback", "reply"],
  "how-to-stop-avoiding-hard-decisions-as-a-new-manager": ["Leading wherever you stand", "compass"],
  "the-foundation-of-workplace-communication": ["Communicating at work", "messages-square"],
  "eliminating-misunderstandings": ["Communicating at work", "message-square"],
  "seeing-beyond-words": ["Communicating at work", "eye"],
  "the-one-question-that-resolves-conflict-before-it-begins": ["Communicating at work", "scale"],
  "the-power-of-feedback": ["Giving and receiving feedback", "reply"],
  "how-do-i-give-feedback-to-my-boss": ["Giving and receiving feedback", "message-square"],
  "how-to-build-trust-as-a-new-manager": ["Confidence from within", "shield"],
  "building-your-internal-authority": ["Confidence from within", "shield"],
  "overcoming-leadership-hesitation": ["Confidence from within", "hourglass"],
  "the-mirror-of-self-worth": ["Confidence from within", "user-round"],
  "the-shadow-that-follows": ["Confidence from within", "cloud"],
  "silence-your-inner-critic": ["Confidence from within", "volume-x"],
  "overcome-the-fear-of-speaking-up": ["Confidence from within", "mic"],
  "the-invisible-crown-do-you-feel-like-a-leader-yet": ["Confidence from within", "crown"],
  "beyond-technical-expertise": ["Emotional intelligence", "brain"],
  "intentional-learning-vs-incidental-acquisition": ["Emotional intelligence", "book-open"],
  "integrating-emotional-growth-into-daily-life": ["Emotional intelligence", "calendar-check"],
  "the-myth-of-the-born-emotionally-intelligent": ["Emotional intelligence", "sprout"],
  "why-controlling-emotions-isn-t-enough": ["Emotional intelligence", "heart-pulse"],
  "emotional-mastery-for-leaders": ["Emotional intelligence", "target"],
  "from-initiative-to-influence": ["Leading without authority", "trending-up"],
  "how-do-i-delegate-tasks-to-others-when-they-don-t-report-to-me": ["Leading without authority", "list-checks"],
  "how-to-command-the-room-chairing-meetings-where-everyone-else-outranks-you": ["Leading without authority", "presentation"],
  "redefining-success-in-leadership": ["Leading wherever you stand", "trophy"],
  "the-leadership-mindset-shift": ["Leading wherever you stand", "refresh-cw"],
  "the-art-of-decisive-leadership": ["Leading wherever you stand", "compass"],
  "everyday-leadership-opportunities": ["Leading wherever you stand", "sun"],
  "never-stop-learning": ["Leading wherever you stand", "graduation-cap"],
  "democratising-leadership": ["Leading wherever you stand", "users"],
  "actions-speak-louder": ["Leading wherever you stand", "footprints"],
  "the-unexpected-leader-in-everyone": ["Leading wherever you stand", "user-plus"],
  "creating-impact-where-you-stand": ["Leading wherever you stand", "map-pin"],
  "fitting-into-a-new-organisational-culture-without-losing-your-individuality": ["Leading wherever you stand", "building"],
  "think-you-can-t-make-a-difference": ["Leading wherever you stand", "hand-helping"]
};

function decode(value) {
  return value
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

function countWords(slug) {
  const html = fs.readFileSync(path.join(root, "articles", slug, "index.html"), "utf8");
  const start = html.indexOf('<div class="sheet">');
  const end = html.indexOf("</main>");
  if (start < 0 || end < 0) throw new Error("No article body in " + slug);
  const text = decode(
    html
      .slice(start, end)
      .replace(/<p class="date">[\s\S]*?<\/p>/g, " ")
      .replace(/<p class="read-time">[\s\S]*?<\/p>/g, " ")
      .replace(/<p class="next">[\s\S]*?<\/p>/g, " ")
      .replace(/<aside[\s\S]*?<\/aside>/g, " ")
      .replace(/<section class="all-articles">[\s\S]*?<\/section>/g, " ")
      .replace(/<div class="share">[\s\S]*?<\/div>/g, " ")
      .replace(/<script[\s\S]*?<\/script>/g, " ")
      .replace(/<img\b[^>]*>/g, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
  );
  return text ? text.split(" ").length : 0;
}

function quote(value) {
  return JSON.stringify(value);
}

function writeCatalog(themes) {
  const blocks = themes.map((theme) => {
    const articles = theme.articles.map((article) => `      {
        slug: ${quote(article.slug)},
        title: ${quote(article.title)},
        date: ${quote(article.date)},
        excerpt: ${quote(article.excerpt)},
        tag: ${quote(article.tag)},
        icon: ${quote(article.icon)},
        words: ${article.words},
        minutes: ${article.minutes}
      }`).join(",\n");
    return `  {
    id: ${quote(theme.id)},
    label: ${quote(theme.label)},
    articles: [
${articles}
    ]
  }`;
  });
  return `/* Article directory. Edit labels and the articles in each theme here.
   Each article belongs to exactly one theme.
   words and minutes are written by scripts/reading-times.js. */
const ARTICLE_THEMES = [
${blocks.join(",\n")}
];
`;
}

const context = {};
vm.createContext(context);
vm.runInContext(fs.readFileSync(catalogPath, "utf8") + "\nthis.ARTICLE_THEMES = ARTICLE_THEMES;", context);

const rows = [];
context.ARTICLE_THEMES.forEach((theme) => {
  theme.articles.forEach((article) => {
    const topic = TOPICS[article.slug];
    if (!topic) throw new Error("No topic for " + article.slug);
    if (!article.tag) article.tag = topic[0];
    if (!article.icon) article.icon = topic[1];
    article.words = countWords(article.slug);
    article.minutes = Math.max(1, Math.ceil(article.words / 230));
    rows.push([article.title, article.words, article.minutes + " min read", article.tag, article.icon]);
  });
});

fs.writeFileSync(catalogPath, writeCatalog(context.ARTICLE_THEMES));
rows.forEach((row) => console.log(row.join("\t")));
console.log(rows.length + " articles");
