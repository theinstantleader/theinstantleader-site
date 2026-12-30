/* Article directory. Edit labels and the articles in each theme here.
   Each article belongs to exactly one theme.
   words and minutes are written by scripts/reading-times.js. */
const ARTICLE_THEMES = [
  {
    id: "communicating",
    label: "Communicating at work",
    articles: [
      {
        slug: "how-to-have-difficult-conversations-as-a-new-manager",
        title: "How to Have Difficult Conversations as a New Manager",
        date: "28 Dec 2026",
        excerpt: "A calm way into the conversation you've been putting off, using C.A.R.E.",
        tag: "Communicating at work",
        icon: "messages-square",
        words: 2438,
        minutes: 11
      },
      {
        slug: "how-to-set-clear-expectations-as-a-new-manager",
        title: "How to Set Clear Expectations as a New Manager",
        date: "28 Dec 2026",
        excerpt: "Say what good looks like, then ask them to say it back in their own words",
        tag: "Communicating at work",
        icon: "list-checks",
        words: 2059,
        minutes: 9
      },
      {
        slug: "the-foundation-of-workplace-communication",
        title: "The Foundation of Workplace Communication",
        date: "25 Nov 2025",
        excerpt: "How to say what you mean so people hear it the way you meant it",
        tag: "Communicating at work",
        icon: "messages-square",
        words: 401,
        minutes: 2
      },
      {
        slug: "eliminating-misunderstandings",
        title: "Eliminating Misunderstandings",
        date: "4 Nov 2025",
        excerpt: "Why \"Do you understand?\" rarely tells you whether they did",
        tag: "Communicating at work",
        icon: "message-square",
        words: 532,
        minutes: 3
      },
      {
        slug: "seeing-beyond-words",
        title: "Seeing Beyond Words",
        date: "28 Oct 2025",
        excerpt: "How to pick up what someone means when their words don't say it",
        tag: "Communicating at work",
        icon: "eye",
        words: 381,
        minutes: 2
      },
      {
        slug: "the-one-question-that-resolves-conflict-before-it-begins",
        title: "The One Question That Resolves Conflict Before It Begins",
        date: "29 Apr 2025",
        excerpt: "When you disagree on the how, this question finds the goal you share",
        tag: "Communicating at work",
        icon: "scale",
        words: 965,
        minutes: 5
      }
    ]
  },
  {
    id: "feedback",
    label: "Giving and receiving feedback",
    articles: [
      {
        slug: "how-to-give-feedback-as-a-new-manager",
        title: "How to Give Feedback as a New Manager",
        date: "30 Dec 2026",
        excerpt: "Be specific, listen to their side and agree what happens next",
        tag: "Giving and receiving feedback",
        icon: "reply",
        words: 1353,
        minutes: 6
      },
      {
        slug: "the-power-of-feedback",
        title: "The Power of Feedback",
        date: "12 Aug 2025",
        excerpt: "The feedback question that beats \"How am I doing?\"",
        tag: "Giving and receiving feedback",
        icon: "reply",
        words: 674,
        minutes: 3
      },
      {
        slug: "how-do-i-give-feedback-to-my-boss",
        title: "How Do I Give Feedback to My Boss?",
        date: "18 Mar 2025",
        excerpt: "How to raise something with your boss calmly, even if it doesn't go to plan",
        tag: "Giving and receiving feedback",
        icon: "message-square",
        words: 910,
        minutes: 4
      }
    ]
  },
  {
    id: "confidence",
    label: "Confidence from within",
    articles: [
      {
        slug: "how-to-motivate-your-team-as-a-new-manager",
        title: "How to Motivate Your Team as a New Manager",
        date: "30 Dec 2026",
        excerpt: "Make the work clear, give people ownership and notice their effort",
        tag: "Confidence from within",
        icon: "shield",
        words: 1337,
        minutes: 6
      },
      {
        slug: "how-to-build-trust-as-a-new-manager",
        title: "How to Build Trust as a New Manager",
        date: "28 Dec 2026",
        excerpt: "Keep your word, be open about what you don't know, and give credit",
        tag: "Confidence from within",
        icon: "shield",
        words: 2129,
        minutes: 10
      },
      {
        slug: "building-your-internal-authority",
        title: "Building Your Internal Authority",
        date: "18 Nov 2025",
        excerpt: "Swap \"Will others approve?\" for a question that points back to your values",
        tag: "Confidence from within",
        icon: "shield",
        words: 568,
        minutes: 3
      },
      {
        slug: "overcoming-leadership-hesitation",
        title: "Overcoming Leadership Hesitation",
        date: "16 Sept 2025",
        excerpt: "Five things that hold capable people back, and small ways to start anyway",
        tag: "Confidence from within",
        icon: "hourglass",
        words: 488,
        minutes: 3
      },
      {
        slug: "the-mirror-of-self-worth",
        title: "The Mirror of Self-Worth",
        date: "8 Jul 2025",
        excerpt: "Four ways to see your value clearly and start sharing it",
        tag: "Confidence from within",
        icon: "user-round",
        words: 442,
        minutes: 2
      },
      {
        slug: "the-shadow-that-follows",
        title: "The Shadow That Follows",
        date: "1 Jul 2025",
        excerpt: "How to treat the voice of self-doubt as a thought, not the truth",
        tag: "Confidence from within",
        icon: "cloud",
        words: 327,
        minutes: 2
      },
      {
        slug: "silence-your-inner-critic",
        title: "Silence Your Inner Critic",
        date: "24 Jun 2025",
        excerpt: "What if confidence comes after you act, not before?",
        tag: "Confidence from within",
        icon: "volume-x",
        words: 361,
        minutes: 2
      },
      {
        slug: "overcome-the-fear-of-speaking-up",
        title: "Overcome the Fear of Speaking Up",
        date: "15 Apr 2025",
        excerpt: "Waiting to feel confident before you speak up? Try it the other way round",
        tag: "Confidence from within",
        icon: "mic",
        words: 717,
        minutes: 4
      },
      {
        slug: "the-invisible-crown-do-you-feel-like-a-leader-yet",
        title: "The Invisible Crown: Do You Feel Like a Leader Yet?",
        date: "11 Mar 2025",
        excerpt: "Feeling like a fraud? Here's why that can be a sign you're growing",
        tag: "Confidence from within",
        icon: "crown",
        words: 727,
        minutes: 4
      }
    ]
  },
  {
    id: "emotional-intelligence",
    label: "Emotional intelligence",
    articles: [
      {
        slug: "beyond-technical-expertise",
        title: "Beyond Technical Expertise",
        date: "21 Oct 2025",
        excerpt: "Technical skill may get you the role. What decides how you do once you're there?",
        tag: "Emotional intelligence",
        icon: "brain",
        words: 497,
        minutes: 3
      },
      {
        slug: "intentional-learning-vs-incidental-acquisition",
        title: "Intentional Learning vs. Incidental Acquisition",
        date: "14 Oct 2025",
        excerpt: "Didn't grow up around good emotional habits? You can still learn them on purpose",
        tag: "Emotional intelligence",
        icon: "book-open",
        words: 400,
        minutes: 2
      },
      {
        slug: "integrating-emotional-growth-into-daily-life",
        title: "Integrating Emotional Growth into Daily Life",
        date: "7 Oct 2025",
        excerpt: "How everyday moments become practice for emotional intelligence",
        tag: "Emotional intelligence",
        icon: "calendar-check",
        words: 246,
        minutes: 2
      },
      {
        slug: "the-myth-of-the-born-emotionally-intelligent",
        title: "The Myth of the \"Born Emotionally Intelligent\"",
        date: "30 Sept 2025",
        excerpt: "Think some people are just born good with people? Here's another view",
        tag: "Emotional intelligence",
        icon: "sprout",
        words: 600,
        minutes: 3
      },
      {
        slug: "why-controlling-emotions-isn-t-enough",
        title: "Why \"Controlling\" Emotions Isn't Enough",
        date: "23 Sept 2025",
        excerpt: "Keeping a lid on it can leave tension simmering. Here's what helps",
        tag: "Emotional intelligence",
        icon: "heart-pulse",
        words: 393,
        minutes: 2
      },
      {
        slug: "emotional-mastery-for-leaders",
        title: "Emotional Mastery for Leaders",
        date: "29 Jul 2025",
        excerpt: "How to stay steady under pressure and give hard feedback without crushing someone's spirit",
        tag: "Emotional intelligence",
        icon: "target",
        words: 737,
        minutes: 4
      }
    ]
  },
  {
    id: "without-authority",
    label: "Leading without authority",
    articles: [
      {
        slug: "from-initiative-to-influence",
        title: "From Initiative to Influence",
        date: "22 Jul 2025",
        excerpt: "How to build influence by doing what needs doing before anyone asks",
        tag: "Leading without authority",
        icon: "trending-up",
        words: 605,
        minutes: 3
      },
      {
        slug: "how-do-i-delegate-tasks-to-others-when-they-don-t-report-to-me",
        title: "How Do I Delegate Tasks to Others When They Don't Report to Me?",
        date: "25 Mar 2025",
        excerpt: "Six steps to get willing help from people who don't report to you",
        tag: "Leading without authority",
        icon: "list-checks",
        words: 861,
        minutes: 4
      },
      {
        slug: "how-to-command-the-room-chairing-meetings-where-everyone-else-outranks-you",
        title: "How to Command the Room: Chairing Meetings Where Everyone Else Outranks You",
        date: "4 Mar 2025",
        excerpt: "Nervous about chairing senior people? Stop focusing on you and start with the outcome",
        tag: "Leading without authority",
        icon: "presentation",
        words: 866,
        minutes: 4
      }
    ]
  },
  {
    id: "wherever",
    label: "Leading wherever you stand",
    articles: [
      {
        slug: "how-to-stop-avoiding-hard-decisions-as-a-new-manager",
        title: "How to Stop Avoiding Hard Decisions as a New Manager",
        date: "30 Dec 2026",
        excerpt: "Know which decisions are yours, decide with what you know and explain why",
        tag: "Leading wherever you stand",
        icon: "compass",
        words: 1336,
        minutes: 6
      },
      {
        slug: "redefining-success-in-leadership",
        title: "Redefining Success in Leadership",
        date: "11 Nov 2025",
        excerpt: "How to tell if your everyday leadership is working, even when nobody notices",
        tag: "Leading wherever you stand",
        icon: "trophy",
        words: 465,
        minutes: 3
      },
      {
        slug: "the-leadership-mindset-shift",
        title: "The Leadership Mindset Shift",
        date: "9 Sept 2025",
        excerpt: "Swap \"Am I allowed to lead here?\" for \"How can I best contribute here?\"",
        tag: "Leading wherever you stand",
        icon: "refresh-cw",
        words: 420,
        minutes: 2
      },
      {
        slug: "the-art-of-decisive-leadership",
        title: "The Art of Decisive Leadership",
        date: "2 Sept 2025",
        excerpt: "How to spot the moment when waiting becomes riskier than acting",
        tag: "Leading wherever you stand",
        icon: "compass",
        words: 474,
        minutes: 3
      },
      {
        slug: "everyday-leadership-opportunities",
        title: "Everyday Leadership Opportunities",
        date: "26 Aug 2025",
        excerpt: "The leadership chances hiding in ordinary days, at work and beyond",
        tag: "Leading wherever you stand",
        icon: "sun",
        words: 573,
        minutes: 3
      },
      {
        slug: "never-stop-learning",
        title: "Never Stop Learning",
        date: "19 Aug 2025",
        excerpt: "What happens to leaders who decide their learning days are behind them",
        tag: "Leading wherever you stand",
        icon: "graduation-cap",
        words: 770,
        minutes: 4
      },
      {
        slug: "democratising-leadership",
        title: "Democratising Leadership",
        date: "8 Aug 2025",
        excerpt: "What changes when leadership is open to everyone, not just the people at the top",
        tag: "Leading wherever you stand",
        icon: "users",
        words: 404,
        minutes: 2
      },
      {
        slug: "actions-speak-louder",
        title: "Actions Speak Louder",
        date: "15 Jul 2025",
        excerpt: "How Sara, with no formal authority, became the person her team turned to",
        tag: "Leading wherever you stand",
        icon: "footprints",
        words: 380,
        minutes: 2
      },
      {
        slug: "the-unexpected-leader-in-everyone",
        title: "The Unexpected Leader in Everyone",
        date: "17 Jun 2025",
        excerpt: "You know the person everyone listens to, whatever their title. It can be you",
        tag: "Leading wherever you stand",
        icon: "user-plus",
        words: 339,
        minutes: 2
      },
      {
        slug: "creating-impact-where-you-stand",
        title: "Creating Impact Where You Stand",
        date: "13 May 2025",
        excerpt: "How to spot the gaps others walk past and use your strengths to fill them",
        tag: "Leading wherever you stand",
        icon: "map-pin",
        words: 395,
        minutes: 2
      },
      {
        slug: "fitting-into-a-new-organisational-culture-without-losing-your-individuality",
        title: "Fitting into a New Organisational Culture Without Losing Your Individuality",
        date: "1 Apr 2025",
        excerpt: "How to settle into a new workplace and still be yourself",
        tag: "Leading wherever you stand",
        icon: "building",
        words: 1085,
        minutes: 5
      },
      {
        slug: "think-you-can-t-make-a-difference",
        title: "Think You Can't Make A Difference?",
        date: "13 Mar 2025",
        excerpt: "Feel too small to make a difference? Here's why your everyday actions count",
        tag: "Leading wherever you stand",
        icon: "hand-helping",
        words: 128,
        minutes: 1
      }
    ]
  }
];
