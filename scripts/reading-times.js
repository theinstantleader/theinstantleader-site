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
  "the-foundation-of-workplace-communication": ["Communication", "messages-square"],
  "eliminating-misunderstandings": ["Misunderstandings", "message-square"],
  "seeing-beyond-words": ["Difficult conversations", "eye"],
  "the-power-of-feedback": ["Feedback", "reply"],
  "the-one-question-that-resolves-conflict-before-it-begins": ["Conflict", "scale"],
  "building-your-internal-authority": ["Self-leadership", "shield"],
  "overcoming-leadership-hesitation": ["Hesitation", "hourglass"],
  "the-mirror-of-self-worth": ["Self worth", "user-round"],
  "the-shadow-that-follows": ["Self doubt", "cloud"],
  "silence-your-inner-critic": ["Inner critic", "volume-x"],
  "overcome-the-fear-of-speaking-up": ["Speaking up", "mic"],
  "the-invisible-crown-do-you-feel-like-a-leader-yet": ["Confidence", "crown"],
  "beyond-technical-expertise": ["Emotional skill", "brain"],
  "intentional-learning-vs-incidental-acquisition": ["Learning", "book-open"],
  "integrating-emotional-growth-into-daily-life": ["Daily practice", "calendar-check"],
  "the-myth-of-the-born-emotionally-intelligent": ["Practice", "sprout"],
  "why-controlling-emotions-isn-t-enough": ["Emotions", "heart-pulse"],
  "emotional-mastery-for-leaders": ["Emotional intelligence", "target"],
  "from-initiative-to-influence": ["Influence", "trending-up"],
  "how-do-i-delegate-tasks-to-others-when-they-don-t-report-to-me": ["Delegation", "list-checks"],
  "how-do-i-give-feedback-to-my-boss": ["Feedback", "message-square"],
  "how-to-command-the-room-chairing-meetings-where-everyone-else-outranks-you": ["Meetings", "presentation"],
  "redefining-success-in-leadership": ["Success", "trophy"],
  "the-leadership-mindset-shift": ["Mindset", "refresh-cw"],
  "the-art-of-decisive-leadership": ["Decisions", "compass"],
  "everyday-leadership-opportunities": ["Everyday leadership", "sun"],
  "never-stop-learning": ["Learning", "graduation-cap"],
  "democratising-leadership": ["Shared leadership", "users"],
  "actions-speak-louder": ["Actions", "footprints"],
  "the-unexpected-leader-in-everyone": ["Without a title", "user-plus"],
  "creating-impact-where-you-stand": ["Impact", "map-pin"],
  "fitting-into-a-new-organisational-culture-without-losing-your-individuality": ["Culture", "building"],
  "think-you-can-t-make-a-difference": ["Taking action", "hand-helping"]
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
      .replace(/<p class="next">[\s\S]*?<\/p>/g, " ")
      .replace(/<aside[\s\S]*?<\/aside>/g, " ")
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
