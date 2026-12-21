// Curated articles with hand-authored per-word annotations. These are the
// "AI draft → hand edit" content: meanings/notes/examples you can freely
// edit. Words without an annotation still get automatic reading/POS from
// kuromoji, so only the important words need entries here.

export interface Example {
  ja: string;
  en: string;
}

export interface Annotation {
  /** Reading in hiragana (optional; falls back to kuromoji's reading). */
  reading?: string;
  /** Short gloss, e.g. "to help; to assist". */
  meaning: string;
  /** Optional part of speech label shown in the popup. */
  pos?: string;
  /** Optional grammar/context note (Satori's "OTHER NOTE" equivalent). */
  note?: string;
  examples?: Example[];
  /**
   * Entry exists only to pin the furigana reading of an easy word / name
   * (e.g. 一人 → ひとり). It is not highlighted, has no 解説 popup, and
   * does not count toward 注釈.
   */
  readingOnly?: boolean;
}

/** Fill-in-the-blank vocabulary question (4 choices). */
export interface ClozeQuestion {
  /** Text before the blank. */
  before: string;
  /** Text after the blank. */
  after: string;
  options: string[];
  /** Index into options of the correct word. */
  answer: number;
  explanation?: string;
}

/** Open reading-comprehension question with a reveal-on-click model answer. */
export interface ReadingQuestion {
  question: string;
  /** Model answer, revealed when the reader clicks "解答を見る". */
  answer: string;
  /**
   * Optional list of words the learner should use in their own answer.
   * Shown as chips behind a click-to-reveal "使う単語のヒント" button so
   * they don't spoil the exercise unless asked for.
   */
  hints?: string[];
}

/**
 * Sentence-rearrangement question. `chunks` are stored in correct order and
 * shuffled at display time. `grammarKey` points into the Tobira grammar
 * index (e.g. "tobira-5-10") so the UI can show the pattern's explanation.
 */
export interface RearrangeQuestion {
  /** English target sentence the learner should reconstruct. */
  translation: string;
  /** Chunks in the correct order; the UI shuffles for display. */
  chunks: string[];
  /** Tobira grammar id, e.g. "tobira-5-10". */
  grammarKey?: string;
  /** Optional short prompt shown above the chunks. */
  hint?: string;
}

/**
 * Grammar multiple-choice question: the learner reads the English meaning
 * and picks the grammar form that fills the blank in the Japanese sentence.
 */
export interface GrammarChoiceQuestion {
  /** English meaning of the whole sentence, shown as the prompt. */
  translation: string;
  /** Japanese text before the blank. */
  before: string;
  /** Japanese text after the blank. */
  after: string;
  options: string[];
  /** Index into options of the correct form. */
  answer: number;
  /** Tobira grammar id, e.g. "tobira-5-10". */
  grammarKey?: string;
  /** Shown after answering. Written in English (Japanese examples inline). */
  explanation?: string;
}

/**
 * Particle fill-in question. `text` is a sentence with each particle to
 * fill written in full-width brackets, e.g. "鎌倉は三方［を］山に囲まれて…".
 * The UI blanks each bracketed particle and offers a shared particle set.
 */
export interface ParticleQuestion {
  text: string;
  /** Optional English meaning shown above the sentence. */
  translation?: string;
  /** Shown after grading. Written in English (Japanese examples inline). */
  explanation?: string;
}

export interface Quiz {
  cloze?: ClozeQuestion[];
  reading?: ReadingQuestion[];
  rearrange?: RearrangeQuestion[];
  grammarChoice?: GrammarChoiceQuestion[];
  particle?: ParticleQuestion[];
}

/**
 * A grammar point an article is built around (JLPT or otherwise; not tied
 * to the Tobira index). Shown in the 今回の文法 box above the body, and
 * every match of `pattern` in the body is highlighted in this entry's color.
 */
export interface FocusGrammar {
  /** Pattern name, e.g. "〜ものの". */
  label: string;
  /** e.g. "N2". */
  level?: string;
  /** 形: how it attaches. */
  form: string;
  /** 意味 (Japanese). */
  meaning: string;
  meaningEn?: string;
  /** 注意: when not to use it. */
  caution: string;
  /** Register, e.g. "書き言葉寄り（会話では〜けど）" or "会話でもよく使う". */
  register: string;
  /** 違い: how it differs from similar expressions, one line each. */
  differences?: GrammarDifference[];
  /** Example sentence; normally copied from the article body. */
  example: string;
  /** RegExp source matching each use in the body, e.g. "わけではない". */
  pattern: string;
}

/** One line of a FocusGrammar's 違い list. */
export interface GrammarDifference {
  /** The compared form, e.g. "〜のに". */
  form: string;
  /** How it differs, in short Japanese. */
  note: string;
  /** A tiny example. */
  example?: string;
}

export interface Article {
  id: string;
  title: string;
  subtitle?: string;
  /** Date the article was added (YYYY-MM-DD); used to sort the sidebar. */
  date?: string;
  /** Body text; blank lines separate paragraphs. */
  text: string;
  /**
   * Annotations keyed by dictionary form. A key matches either a single
   * token's base form (e.g. "手伝う") or the surface of one-or-more
   * consecutive tokens (e.g. "降園", which kuromoji may split into 降 + 園).
   */
  annotations: Record<string, Annotation>;
  /**
   * Sentence-level English translations, keyed by the exact sentence text
   * (including trailing 。). Shown on demand via the per-sentence 訳 button.
   */
  translations?: Record<string, string>;
  /**
   * Curated 翻訳練習 (EN→JP production) sentences, in the order they should
   * appear. Each entry is the exact Japanese sentence text (which must
   * also have a matching entry in `translations` or `practiceTranslations`).
   * When set, the translation-practice tab shows only these — keep it
   * short so the tab doesn't feel like a whole-article rerun.
   */
  translationPractice?: string[];
  /**
   * English translations used only by the 翻訳練習 tab (same keying as
   * `translations`). Unlike `translations` they don't add 訳 buttons to the
   * article, for articles that are read without per-sentence English.
   */
  practiceTranslations?: Record<string, string>;
  /**
   * Paragraph lines (exact text) that should render as section headings
   * rather than body text.
   */
  headings?: string[];
  /** Optional per-article quiz (fill-in-the-blank + reading comprehension). */
  quiz?: Quiz;
  /**
   * Tobira grammar ids this article intentionally practices (e.g.
   * "tobira-5-10"). Used to pick review articles and to render tags in the
   * sidebar. Purely informational — the article is still just prose.
   */
  targetGrammar?: string[];
  /**
   * Grammar points this article teaches, shown in a 今回の文法 box above
   * the body with matching highlights in the text (see FocusGrammar).
   */
  focusGrammar?: FocusGrammar[];
  /**
   * Dictionary-form words from the user's monthly vocab pool that this
   * article intentionally features. Used to weight cloze picks and to show
   * which pool items each article covers.
   */
  targetVocab?: string[];
}

export const ARTICLES: Article[] = [
  {
    id: "growth",
    title: "子どもたちの成長を見守れる",
    subtitle: "足立つばめ幼稚園の先生インタビュー",
    date: "2026-07-12",
    text: `この仕事のやりがいは、「子どもたちの成長が見える」ところです。年少クラスの幼いときから見ていた子が、年中、年長となり、卒園していくときにはいつもすごく感動します。「こんなことができるようになったんだな」とか「おむつをはいていたのに」とか、そういった成長を近くで感じられるという点で、とても魅力的な仕事だと思っています。
また、普通の仕事よりも、「一年間の流れ」というのを意識することが多い仕事ではないでしょうか。学生のころみたいに長期休みがあり、この季節はこんな感じで、こういう行事があって、というのを、子どもたちに教えながら、自分自身も感じつつ仕事をしていきます。季節の移ろいや自然の変化も身近に感じますし、一年ごとに「今年もやりきった！」という気持ちになれるのもいいところだと思います。
あと、足立つばめ幼稚園の特色としては、開園したのが1967年と、とても長く続いている幼稚園です。そうなると、この園を卒園した子が大人になり、結婚してお子さんができて、今度は自分が通っていた幼稚園にお子さんを通わせる、という方も多いです。また、年長のときに同じクラスだった卒園生同士で結婚して、今、お子さんを通わせている方もいます。そういう再会があるのも、この仕事の魅力ですね。
子どもたちみんなが「今日は楽しかった」で帰れるように
日々心がけているのは、「来たときと同じ状態で子どもを帰す」ということです。これは私が通っていた専修学校で教えられたことなのですが、登園してきた子どもがけがなどをせず、来たときと同じように元気な状態で帰宅できるように、ということです。もちろん、朝なにかがあり泣きながら登園してくる子どももいるので、そういう子は笑顔で帰れるといいですよね。最終的には、みんなが「今日は楽しかったな」という気持ちで帰れるようにしたいなと思っています。
あとは、「正しい言葉」を使うこと、汚い言葉を使わないことを心がけています。流行の言葉などもあまり使わないようにしています。また、「正しいこと」「よくないこと」をきちんと教えることも大切にしています。子どもたちがなにかよくないことや危ないことをしていたとき、軽く「ダメだよ」と流してしまうと、エスカレートしてけがにつながることもあります。悪いことをしたときは「ダメだよ」と、その都度きちんと教えるようにしています。`,
    headings: ["子どもたちみんなが「今日は楽しかった」で帰れるように"],
    annotations: {
      方: { reading: "かた", pos: "名詞", meaning: "person (polite)", readingOnly: true },
      やりがい: {
        reading: "やりがい",
        pos: "名詞",
        meaning: "sense of fulfillment; something worth doing",
      },
      帰す: {
        reading: "かえす",
        pos: "動詞（五段）",
        meaning: "to send (someone) home",
        note: "「きす」ではなく「かえす」。「子どもを家に帰す」のように使う。",
      },
      降園: {
        reading: "こうえん",
        pos: "名詞・する動詞",
        meaning: "leaving kindergarten (for the day)",
        note: "来る「登園（とうえん）」とセットの語。「降」は「くだ」ではなく「こう」と読む。",
      },
      成長: { reading: "せいちょう", pos: "名詞・する動詞", meaning: "growth; development" },
      年少: {
        reading: "ねんしょう",
        pos: "名詞",
        meaning: "youngest class (3-year-olds)",
        note: "幼稚園のクラス分け。下から 年少→年中→年長。",
      },
      年中: { reading: "ねんちゅう", pos: "名詞", meaning: "middle class (4-year-olds)" },
      年長: { reading: "ねんちょう", pos: "名詞", meaning: "oldest class (5-year-olds)" },
      卒園: {
        reading: "そつえん",
        pos: "名詞・する動詞",
        meaning: "graduating from kindergarten",
        note: "「卒業」の幼稚園・保育園版。",
      },
      感動: {
        reading: "かんどう",
        pos: "名詞・する動詞",
        meaning: "being deeply moved; being touched",
      },
      幼い: { reading: "おさない", pos: "形容詞", meaning: "very young; little" },
      魅力的: { reading: "みりょくてき", pos: "形容動詞", meaning: "attractive; appealing" },
      普通: { reading: "ふつう", pos: "名詞・形容動詞", meaning: "ordinary; normal; usual" },
      意識: {
        reading: "いしき",
        pos: "名詞・する動詞",
        meaning: "awareness; being conscious of",
        note: "「〜を意識する」で「〜を強く気にかける」。",
      },
      行事: { reading: "ぎょうじ", pos: "名詞", meaning: "event; scheduled function" },
      季節: { reading: "きせつ", pos: "名詞", meaning: "season" },
      移ろい: {
        reading: "うつろい",
        pos: "名詞",
        meaning: "change; transition (esp. of the seasons)",
      },
      身近: { reading: "みぢか", pos: "形容動詞", meaning: "close; familiar; near at hand" },
      特色: { reading: "とくしょく", pos: "名詞", meaning: "distinctive feature; characteristic" },
      開園: {
        reading: "かいえん",
        pos: "名詞・する動詞",
        meaning: "opening (of a kindergarten / park)",
      },
      結婚: { reading: "けっこん", pos: "名詞・する動詞", meaning: "marriage; getting married" },
      同士: {
        reading: "どうし",
        pos: "名詞（接尾的）",
        meaning: "fellow —; one another (of the same kind)",
        note: "「卒園生同士」で「卒園生どうし＝互いに卒園生」。",
      },
      再会: { reading: "さいかい", pos: "名詞・する動詞", meaning: "reunion; meeting again" },
      魅力: { reading: "みりょく", pos: "名詞", meaning: "charm; appeal; attraction" },
      心がける: {
        reading: "こころがける",
        pos: "動詞（下一段）",
        meaning: "to keep in mind; to make a point of",
      },
      状態: { reading: "じょうたい", pos: "名詞", meaning: "state; condition" },
      専修学校: {
        reading: "せんしゅうがっこう",
        pos: "名詞",
        meaning: "vocational / specialized training school",
      },
      帰宅: { reading: "きたく", pos: "名詞・する動詞", meaning: "returning home" },
      笑顔: { reading: "えがお", pos: "名詞", meaning: "smile; smiling face" },
      最終的: { reading: "さいしゅうてき", pos: "形容動詞", meaning: "ultimate; in the end" },
      言葉: { reading: "ことば", pos: "名詞", meaning: "word; language; speech" },
      流行: {
        reading: "りゅうこう",
        pos: "名詞・する動詞",
        meaning: "trend; fashion; what's popular",
      },
      大切: { reading: "たいせつ", pos: "形容動詞", meaning: "important; precious" },
      危ない: { reading: "あぶない", pos: "形容詞", meaning: "dangerous; risky" },
      都度: {
        reading: "つど",
        pos: "名詞",
        meaning: "each time; every time",
        note: "「その都度」で「そのたびごとに」。",
      },
    },
    translations: {
      "この仕事のやりがいは、「子どもたちの成長が見える」ところです。":
        "The rewarding part of this job is that you can see the children grow.",
      "年少クラスの幼いときから見ていた子が、年中、年長となり、卒園していくときにはいつもすごく感動します。":
        "When a child I'd watched since the youngest (nensho) class moves up through the middle and oldest classes and then graduates, it always moves me deeply.",
      "「こんなことができるようになったんだな」とか「おむつをはいていたのに」とか、そういった成長を近くで感じられるという点で、とても魅力的な仕事だと思っています。":
        "Being able to feel that growth up close — thinking \"so they can do this now\" or \"and to think they were still in diapers\" — makes it a truly appealing job.",
      "また、普通の仕事よりも、「一年間の流れ」というのを意識することが多い仕事ではないでしょうか。":
        "Also, isn't this a job where, more than ordinary work, you're often conscious of \"the flow of the year\"?",
      "学生のころみたいに長期休みがあり、この季節はこんな感じで、こういう行事があって、というのを、子どもたちに教えながら、自分自身も感じつつ仕事をしていきます。":
        "Like in your student days there are long vacations, and I work while teaching the children — and feeling it myself — that this season feels a certain way and comes with certain events.",
      "季節の移ろいや自然の変化も身近に感じますし、一年ごとに「今年もやりきった！」という気持ちになれるのもいいところだと思います。":
        "I feel the changing seasons and shifts in nature up close, and it's nice that each year I get to feel \"I gave it my all again this year.\"",
      "あと、足立つばめ幼稚園の特色としては、開園したのが1967年と、とても長く続いている幼稚園です。":
        "As for what makes Adachi Tsubame Kindergarten distinctive, it opened in 1967 and has been running for a very long time.",
      "そうなると、この園を卒園した子が大人になり、結婚してお子さんができて、今度は自分が通っていた幼稚園にお子さんを通わせる、という方も多いです。":
        "As a result, many people who graduated from this kindergarten grow up, get married, have children, and then send their own children to the kindergarten they once attended.",
      "また、年長のときに同じクラスだった卒園生同士で結婚して、今、お子さんを通わせている方もいます。":
        "There are also people who married a fellow graduate who was in the same class in the oldest year, and now send their children here.",
      "そういう再会があるのも、この仕事の魅力ですね。":
        "Having those kinds of reunions is another appeal of this job.",
      "日々心がけているのは、「来たときと同じ状態で子どもを帰す」ということです。":
        "What I keep in mind every day is \"sending a child home in the same condition they came in.\"",
      "これは私が通っていた専修学校で教えられたことなのですが、登園してきた子どもがけがなどをせず、来たときと同じように元気な状態で帰宅できるように、ということです。":
        "This is something I was taught at the vocational school I attended: making sure a child who comes to kindergarten goes home without injuries, just as healthy as when they arrived.",
      "もちろん、朝なにかがあり泣きながら登園してくる子どももいるので、そういう子は笑顔で帰れるといいですよね。":
        "Of course, some children arrive in the morning crying because something happened, so it would be lovely if those children could go home smiling.",
      "最終的には、みんなが「今日は楽しかったな」という気持ちで帰れるようにしたいなと思っています。":
        "Ultimately, I want everyone to be able to go home feeling \"today was fun.\"",
      "あとは、「正しい言葉」を使うこと、汚い言葉を使わないことを心がけています。":
        "I also make a point of using \"correct language\" and not using coarse words.",
      "流行の言葉などもあまり使わないようにしています。":
        "I try not to use trendy slang too much either.",
      "また、「正しいこと」「よくないこと」をきちんと教えることも大切にしています。":
        "I also make sure to clearly teach what is \"right\" and what is \"not good.\"",
      "子どもたちがなにかよくないことや危ないことをしていたとき、軽く「ダメだよ」と流してしまうと、エスカレートしてけがにつながることもあります。":
        "When children are doing something bad or dangerous, brushing it off with a light \"no, don't\" can escalate and lead to injury.",
      "悪いことをしたときは「ダメだよ」と、その都度きちんと教えるようにしています。":
        "So when they do something wrong, I make sure to teach them properly, each and every time, with a firm \"no.\"",
    },
    translationPractice: [
      "悪いことをしたときは「ダメだよ」と、その都度きちんと教えるようにしています。",
      "また、普通の仕事よりも、「一年間の流れ」というのを意識することが多い仕事ではないでしょうか。",
      "あとは、「正しい言葉」を使うこと、汚い言葉を使わないことを心がけています。",
      "この仕事のやりがいは、「子どもたちの成長が見える」ところです。",
      "そういう再会があるのも、この仕事の魅力ですね。",
      "日々心がけているのは、「来たときと同じ状態で子どもを帰す」ということです。",
      "あと、足立つばめ幼稚園の特色としては、開園したのが1967年と、とても長く続いている幼稚園です。",
      "季節の移ろいや自然の変化も身近に感じますし、一年ごとに「今年もやりきった！」という気持ちになれるのもいいところだと思います。",
      "最終的には、みんなが「今日は楽しかったな」という気持ちで帰れるようにしたいなと思っています。",
      "そうなると、この園を卒園した子が大人になり、結婚してお子さんができて、今度は自分が通っていた幼稚園にお子さんを通わせる、という方も多いです。",
      "もちろん、朝なにかがあり泣きながら登園してくる子どももいるので、そういう子は笑顔で帰れるといいですよね。",
      "年少クラスの幼いときから見ていた子が、年中、年長となり、卒園していくときにはいつもすごく感動します。",
    ],
    quiz: {
      cloze: [
        {
          before: "年少クラスの幼いときから見ていた子が、年中、年長となり、",
          after: "していくときにはいつもすごく感動します。",
          options: ["登園", "卒園", "出勤", "開園"],
          answer: 1,
          explanation:
            "「卒園」は幼稚園を終えて出ていくこと。来る「登園」／帰る「降園」とセットで覚えると◎。",
        },
        {
          before: "また、普通の仕事よりも、「一年間の流れ」というのを",
          after: "することが多い仕事ではないでしょうか。",
          options: ["感動", "再会", "意識", "準備"],
          answer: 2,
          explanation: "「〜を意識する」＝〜を強く気にかける。ここでは一年の流れを常に気にかける。",
        },
        {
          before: "登園してきた子どもがけがなどをせず、来たときと同じように元気な",
          after: "で帰宅できるように、ということです。",
          options: ["気持ち", "笑顔", "季節", "状態"],
          answer: 3,
          explanation: "「状態」＝コンディション。「元気な状態で帰宅する」。",
        },
        {
          before: "もちろん、朝なにかがあり泣きながら登園してくる子どももいるので、そういう子は",
          after: "で帰れるといいですよね。",
          options: ["状態", "都度", "笑顔", "行事"],
          answer: 2,
          explanation: "泣いて来た子が「笑顔」で帰れるといい、という対比。",
        },
      ],
      reading: [
        {
          question: "筆者がこの仕事に最も「やりがい」を感じるのはどんなときですか。本文の言葉を使って書きましょう。",
          answer:
            "年少のときから見ていた子が年中・年長となり、卒園していくとき。子どもたちの成長を近くで感じられることに、やりがいと感動を覚えている。",
        },
        {
          question: "「一年ごとに『今年もやりきった！』という気持ちになれる」のはなぜですか。",
          answer:
            "幼稚園は普通の仕事より「一年間の流れ」を意識する仕事で、季節の移ろいや行事を子どもに教えながら自分自身も感じるため、一年の区切りで達成感を得られるから。",
        },
        {
          question: "足立つばめ幼稚園が長く続いていることで生まれる「再会」を、2つ挙げましょう。",
          answer:
            "①この園を卒園した人が大人になり、自分の子を同じ幼稚園に通わせること。②年長で同じクラスだった卒園生同士が結婚し、子どもを通わせること。",
        },
        {
          question: "「来たときと同じ状態で子どもを帰す」とは、具体的にどういうことですか。",
          answer:
            "登園してきた子どもがけがなどをせず、来たときと同じように元気な状態で帰宅できるようにする、ということ。",
        },
        {
          question: "子どもが危ないことをしたとき、筆者はなぜ「その都度きちんと教える」のですか。",
          answer:
            "軽く「ダメだよ」と流してしまうと、行動がエスカレートしてけがにつながることがあるから。",
        },
      ],
    },
  },
  {
    id: "professions-daily",
    title: "身近な職業",
    subtitle: "生活を支える人たち",
    date: "2026-08-04",
    text: `私たちの生活は、いろいろな仕事の人に支えられています。今日はその中で、毎日どこかで出会う職業を紹介します。

まず、病院で働く人たちです。体の具合が悪くなったら、まず医師に診てもらいます。医師の中でも、風邪やお腹の痛みなど体の中の病気を診るのは内科医、手術で病気やけがを治すのは外科医です。子ども専門の医師は小児科医と呼ばれます。医師のそばで患者さんの世話をするのが看護師です。診察が終わったら、薬局に行きます。そこで薬を出してくれるのが薬剤師です。

次に、学校です。学校で勉強を教えてくれる人を先生といいます。小さい子どもをみる保育士も、広い意味では先生の一種です。保育士は、保育園で1歳から5歳ぐらいの子どもと一緒に過ごし、生活の仕方を教えます。

町のお店にも、たくさんの仕事があります。コンビニやスーパーの店員は、レジや商品の並べ直しをしています。髪を切りたくなったら、美容師のいる美容室に行きます。朝ごはんのパンは、パン屋さんが毎朝早く起きて作ってくれています。

最後に、町で見かける人たちです。警察官は、町の安全を守る仕事をしています。火事が起きたら、消防車で消防士がやってきます。ネットで買った荷物は配達員が家まで運んでくれて、手紙やはがきは郵便屋さんが届けてくれます。こうしてみると、私たちの一日は、本当にたくさんの職業に支えられていますね。`,
    annotations: {
      職業: {
        reading: "しょくぎょう",
        pos: "名詞",
        meaning: "occupation; profession",
        note: "「仕事」より少し硬い言葉。履歴書やアンケートでよく使う。",
      },
      支える: {
        reading: "ささえる",
        pos: "動詞（下一段）",
        meaning: "to support; to hold up",
        note: "物理的にも比喩的にも使う。「家族を支える」「経済を支える」など。",
      },
      医師: {
        reading: "いし",
        pos: "名詞",
        meaning: "doctor; physician",
        note: "病気やけがの人を診て、治す仕事。会話では「お医者さん」の方が多い。",
        examples: [
          { ja: "姉は大学病院で医師として働いています。", en: "My older sister works as a doctor at a university hospital." },
        ],
      },
      診る: {
        reading: "みる",
        pos: "動詞（上一段）",
        meaning: "to examine (a patient)",
        note: "「見る」と同じ発音だが、医師が患者を診察する時はこちらの漢字を使う。",
      },
      内科医: {
        reading: "ないかい",
        pos: "名詞",
        meaning: "internist; internal medicine doctor",
        note: "風邪やお腹の痛みなど、体の中の病気を診る医師。手術はしない。",
        examples: [
          { ja: "熱が下がらないので、内科医に診てもらった。", en: "My fever wouldn't go down, so I had an internist see me." },
        ],
      },
      外科医: {
        reading: "げかい",
        pos: "名詞",
        meaning: "surgeon",
        note: "手術で病気やけがを治す医師。",
        examples: [
          { ja: "その病気は外科医の手術が必要です。", en: "That illness needs surgery from a surgeon." },
        ],
      },
      小児科医: {
        reading: "しょうにかい",
        pos: "名詞",
        meaning: "pediatrician",
        note: "子ども専門の医師。「小児科」は病院の科の名前。",
        examples: [
          { ja: "息子が熱を出したので、小児科医に連れて行った。", en: "My son had a fever, so I took him to the pediatrician." },
        ],
      },
      手術: {
        reading: "しゅじゅつ",
        pos: "名詞・する動詞",
        meaning: "surgery; operation",
      },
      看護師: {
        reading: "かんごし",
        pos: "名詞",
        meaning: "nurse",
        note: "医師のそばで、患者さんの世話や治療の補助をする人。以前は「看護婦（女性）」「看護士（男性）」と分けていたが、現在は男女とも「看護師」に統一されている。",
        examples: [
          { ja: "看護師さんが優しくて、安心しました。", en: "The nurse was kind, and it put me at ease." },
        ],
      },
      患者: {
        reading: "かんじゃ",
        pos: "名詞",
        meaning: "patient",
      },
      診察: {
        reading: "しんさつ",
        pos: "名詞・する動詞",
        meaning: "medical examination; consultation",
      },
      薬局: {
        reading: "やっきょく",
        pos: "名詞",
        meaning: "pharmacy",
      },
      薬剤師: {
        reading: "やくざいし",
        pos: "名詞",
        meaning: "pharmacist",
        note: "薬局で薬を出したり、飲み方を説明したりする人。国家資格が必要。",
        examples: [
          { ja: "薬剤師に薬の飲み方を教えてもらった。", en: "The pharmacist explained how to take the medicine." },
        ],
      },
      先生: {
        reading: "せんせい",
        pos: "名詞",
        meaning: "teacher; (also used for doctors, lawyers, etc.)",
        note: "学校で勉強を教える人。日本語では医師・弁護士・政治家などにも「先生」と呼びかける。",
      },
      保育士: {
        reading: "ほいくし",
        pos: "名詞",
        meaning: "nursery / preschool teacher",
        note: "保育園で、小さい子どもの生活を見守り、世話をする人。国家資格が必要。",
        examples: [
          { ja: "妹は保育士として3歳児クラスを担当している。", en: "My little sister works as a nursery teacher in charge of the 3-year-olds' class." },
        ],
      },
      保育園: {
        reading: "ほいくえん",
        pos: "名詞",
        meaning: "daycare; nursery school",
        note: "0歳から小学校に入る前までの子どもを預かる施設。「幼稚園」より預かる時間が長い。",
      },
      一種: {
        reading: "いっしゅ",
        pos: "名詞",
        meaning: "a kind; a type",
        note: "「〜の一種」で「〜の仲間の一つ」の意味。",
      },
      店員: {
        reading: "てんいん",
        pos: "名詞",
        meaning: "shop clerk; store staff",
        note: "お店で、お客さんの対応や商品の管理をする人。",
        examples: [
          { ja: "レジで店員に袋をもらった。", en: "I got a bag from the clerk at the register." },
        ],
      },
      並べ直し: {
        reading: "ならべなおし",
        pos: "名詞",
        meaning: "rearranging; restocking (on shelves)",
        note: "「並べる」＋「〜直す（もう一度〜する）」。",
      },
      美容師: {
        reading: "びようし",
        pos: "名詞",
        meaning: "hair stylist",
        note: "美容室で、髪を切ったり染めたりパーマをかけたりする人。国家資格が必要。",
        examples: [
          { ja: "いつもの美容師に髪を短くしてもらった。", en: "I had my usual stylist cut my hair short." },
        ],
      },
      美容室: {
        reading: "びようしつ",
        pos: "名詞",
        meaning: "hair salon",
        note: "「美容院（びよういん）」ともいう。",
      },
      "パン屋さん": {
        reading: "パンやさん",
        pos: "名詞",
        meaning: "baker; bakery",
        note: "パンを作って売る店、またはそこで働く人。朝が早い仕事として知られている。",
        examples: [
          { ja: "近所のパン屋さんは朝6時から開いている。", en: "The bakery in the neighborhood opens at 6 a.m." },
        ],
      },
      警察官: {
        reading: "けいさつかん",
        pos: "名詞",
        meaning: "police officer",
        note: "町の安全を守り、事件や事故に対応する仕事。会話では「お巡（まわ）りさん」とも呼ばれる。",
        examples: [
          { ja: "道に迷ったので、警察官に道を聞いた。", en: "I got lost, so I asked a police officer for directions." },
        ],
      },
      消防士: {
        reading: "しょうぼうし",
        pos: "名詞",
        meaning: "firefighter",
        note: "火事を消したり、けが人や病人を助けたりする仕事。命がけの仕事。",
        examples: [
          { ja: "消防士たちが火事から住民を助けた。", en: "The firefighters rescued the residents from the fire." },
        ],
      },
      消防車: {
        reading: "しょうぼうしゃ",
        pos: "名詞",
        meaning: "fire engine; fire truck",
      },
      配達員: {
        reading: "はいたついん",
        pos: "名詞",
        meaning: "delivery person",
        note: "荷物を注文者の家まで運ぶ仕事。宅配便やフードデリバリーなど。",
        examples: [
          { ja: "配達員が大きな荷物を玄関まで運んでくれた。", en: "The delivery person brought the big package all the way to the front door." },
        ],
      },
      "郵便屋さん": {
        reading: "ゆうびんやさん",
        pos: "名詞",
        meaning: "mail carrier",
        note: "手紙やはがき、小包を家まで届けてくれる人。正式には「郵便配達員（ゆうびんはいたついん）」。",
        examples: [
          { ja: "毎朝10時ごろ、郵便屋さんが来ます。", en: "The mail carrier comes around 10 a.m. every morning." },
        ],
      },
      "こうしてみると": {
        reading: "こうしてみると",
        pos: "表現",
        meaning: "when you look at it this way; seen like this",
        note: "何かを振り返って気づいたことを述べる時に使う。",
      },
    },
    translations: {
      "私たちの生活は、いろいろな仕事の人に支えられています。":
        "Our daily lives are supported by people in all kinds of jobs.",
      "今日はその中で、毎日どこかで出会う職業を紹介します。":
        "Today I'll introduce some of the professions we run into somewhere every day.",
      "まず、病院で働く人たちです。":
        "First, the people who work at hospitals.",
      "体の具合が悪くなったら、まず医師に診てもらいます。":
        "When you don't feel well, the first thing you do is have a doctor examine you.",
      "医師の中でも、風邪やお腹の痛みなど体の中の病気を診るのは内科医、手術で病気やけがを治すのは外科医です。":
        "Among doctors, the ones who see internal illnesses like colds or stomachaches are internists, and the ones who treat illnesses and injuries with surgery are surgeons.",
      "子ども専門の医師は小児科医と呼ばれます。":
        "Doctors who specialize in children are called pediatricians.",
      "医師のそばで患者さんの世話をするのが看護師です。":
        "The one who takes care of patients alongside the doctor is the nurse.",
      "診察が終わったら、薬局に行きます。":
        "Once the exam is over, you go to the pharmacy.",
      "そこで薬を出してくれるのが薬剤師です。":
        "The person who fills your prescription there is the pharmacist.",
      "次に、学校です。":
        "Next, schools.",
      "学校で勉強を教えてくれる人を先生といいます。":
        "The people who teach you at school are called teachers (sensei).",
      "小さい子どもをみる保育士も、広い意味では先生の一種です。":
        "Nursery teachers, who look after little children, are in a broad sense also a kind of teacher.",
      "保育士は、保育園で1歳から5歳ぐらいの子どもと一緒に過ごし、生活の仕方を教えます。":
        "Nursery teachers spend the day with children aged about 1 to 5 at daycare, teaching them how to live and take care of themselves.",
      "町のお店にも、たくさんの仕事があります。":
        "There are lots of jobs in the shops around town too.",
      "コンビニやスーパーの店員は、レジや商品の並べ直しをしています。":
        "Convenience store and supermarket clerks work the register and restock the shelves.",
      "髪を切りたくなったら、美容師のいる美容室に行きます。":
        "When you want a haircut, you go to a salon where a hair stylist works.",
      "朝ごはんのパンは、パン屋さんが毎朝早く起きて作ってくれています。":
        "The bread for your breakfast is made by the baker, who gets up early every morning.",
      "最後に、町で見かける人たちです。":
        "Lastly, the people you see around town.",
      "警察官は、町の安全を守る仕事をしています。":
        "Police officers do the job of keeping the town safe.",
      "火事が起きたら、消防車で消防士がやってきます。":
        "When a fire breaks out, firefighters come in fire trucks.",
      "ネットで買った荷物は配達員が家まで運んでくれて、手紙やはがきは郵便屋さんが届けてくれます。":
        "Packages you buy online are brought to your door by delivery drivers, and letters and postcards are delivered by the mail carrier.",
      "こうしてみると、私たちの一日は、本当にたくさんの職業に支えられていますね。":
        "Seen this way, our day really is supported by a great many professions, isn't it.",
    },
    translationPractice: [
      "子ども専門の医師は小児科医と呼ばれます。",
      "診察が終わったら、薬局に行きます。",
      "私たちの生活は、いろいろな仕事の人に支えられています。",
      "髪を切りたくなったら、美容師のいる美容室に行きます。",
      "ネットで買った荷物は配達員が家まで運んでくれて、手紙やはがきは郵便屋さんが届けてくれます。",
      "学校で勉強を教えてくれる人を先生といいます。",
      "保育士は、保育園で1歳から5歳ぐらいの子どもと一緒に過ごし、生活の仕方を教えます。",
      "朝ごはんのパンは、パン屋さんが毎朝早く起きて作ってくれています。",
      "医師のそばで患者さんの世話をするのが看護師です。",
      "医師の中でも、風邪やお腹の痛みなど体の中の病気を診るのは内科医、手術で病気やけがを治すのは外科医です。",
      "火事が起きたら、消防車で消防士がやってきます。",
      "まず、病院で働く人たちです。",
    ],
    quiz: {
      cloze: [
        {
          before: "髪を切ってくれるのは、",
          after: "です。",
          options: ["美容師", "医師", "大工", "駅員"],
          answer: 0,
          explanation: "「美容師」は美容室で髪を切ったり染めたりする人です。",
        },
        {
          before: "火事が起きた時にやってくるのは、",
          after: "です。",
          options: ["警察官", "消防士", "配達員", "郵便屋さん"],
          answer: 1,
          explanation: "「消防士」は火を消したり、人を助けたりする仕事です。警察官は事件や事故を担当します。",
        },
        {
          before: "病院で医師のそばで患者さんの世話をするのが、",
          after: "です。",
          options: ["薬剤師", "看護師", "小児科医", "保育士"],
          answer: 1,
          explanation: "「看護師」は病院で患者さんに一番近い場所で働きます。",
        },
        {
          before: "薬局で薬を出してくれるのは、",
          after: "です。",
          options: ["医師", "看護師", "薬剤師", "内科医"],
          answer: 2,
          explanation: "「薬剤師」は薬局で薬を出し、飲み方も説明してくれます。",
        },
        {
          before: "手術で病気やけがを治すのは、",
          after: "です。",
          options: ["内科医", "外科医", "小児科医", "看護師"],
          answer: 1,
          explanation: "「外科医」は手術を担当します。内科医は薬などで治療する医師です。",
        },
        {
          before: "子ども専門の医師を、",
          after: "といいます。",
          options: ["内科医", "外科医", "小児科医", "眼科医"],
          answer: 2,
          explanation: "「小児科医」は子どもの病気を診る医師です。",
        },
        {
          before: "手紙やはがきを届けてくれるのは、",
          after: "です。",
          options: ["配達員", "郵便屋さん", "警察官", "消防士"],
          answer: 1,
          explanation: "「郵便屋さん」（郵便配達員）は郵便を担当します。「配達員」は荷物一般を運ぶ、もっと広い言葉です。",
        },
        {
          before: "保育園で小さい子どもと過ごし、生活の仕方を教える人を、",
          after: "といいます。",
          options: ["先生", "保育士", "看護師", "小児科医"],
          answer: 1,
          explanation: "「保育士」は保育園で乳幼児の世話をする専門職。国家資格が必要です。",
        },
      ],
      reading: [
        {
          question: "内科医と外科医は、どんな違いがありますか？",
          answer:
            "内科医は、風邪やお腹の痛みなど、体の中の病気を診る医師です。一方、外科医は、手術で病気やけがを治す医師です。同じ「医師」でも、内科医は手術をせず、外科医は手術で病気やけがを治すところが違います。",
          hints: ["内科医", "外科医", "医師", "手術", "病気", "けが", "治す"],
        },
        {
          question: "看護師はどんな仕事ですか？",
          answer:
            "看護師は、病院で医師のそばで働き、患者さんの世話をする人です。診察の時に医師を助けたり、薬を渡したり、体の具合が悪い患者さんに声をかけたりします。医師の一番近くで働く、大切な仕事です。",
          hints: ["看護師", "病院", "医師", "そば", "患者", "世話", "診察", "薬"],
        },
        {
          question: "美容師はどんな仕事ですか？",
          answer:
            "美容師は、美容室で働く人です。お客さんの髪を切ったり、染めたり、パーマをかけたりします。美容師になるためには、国家資格が必要で、専門の勉強をしなければなりません。",
          hints: ["美容師", "美容室", "髪", "切る", "染める", "パーマ", "国家資格"],
        },
        {
          question: "警察官はどんな仕事ですか？",
          answer:
            "警察官は、町の安全を守る仕事です。事件や事故が起きた時に対応したり、道に迷った人に道を教えたりします。「お巡りさん」と呼ばれることもあり、生活の中で困った時に助けてくれる、大切な仕事です。",
          hints: ["警察官", "町", "安全", "守る", "事件", "事故", "お巡りさん", "助ける"],
        },
        {
          question: "配達員と郵便屋さんは何が違いますか？",
          answer:
            "配達員は、家まで荷物を運ぶ仕事の人で、宅配便やフードデリバリーの人もふくまれます。一方、郵便屋さんは、手紙やはがき、小包など、郵便を届ける人です。正式には「郵便配達員」と呼ばれます。",
          hints: ["配達員", "郵便屋さん", "荷物", "運ぶ", "手紙", "はがき", "宅配便"],
        },
        {
          question:
            "熱が出て病院に行くとき、どんな職業の人に、どんな順番で会いますか？順を追って説明してください。",
          answer:
            "まず病院に行ったら、医師（内科医）に体の具合を話して、診察してもらいます。診察の時、医師のそばには看護師がいて、患者さんの世話をしてくれます。診察が終わったら、薬局に行きます。薬局では、薬剤師が薬を出してくれます。このように、一度病院に行くだけで、医師・看護師・薬剤師の三つの職業の人に会うことになります。",
          hints: ["病院", "医師", "内科医", "診察", "看護師", "薬局", "薬剤師", "薬"],
        },
        {
          question: "もし町に警察官も消防士もいなかったら、どんなことが起きると思いますか？",
          answer:
            "警察官がいなければ、事件や事故が起きた時に助けてくれる人がいなくなり、町の安全が守れなくなります。消防士がいなければ、火事が起きた時に火を消す人も、けが人や病人を助ける人もいなくなります。町も家も燃えてしまうかもしれません。この二つの職業は、私たちの生活の安全を守る、とても大切な仕事だと分かります。",
          hints: ["警察官", "消防士", "事件", "事故", "火事", "安全", "守る", "助ける"],
        },
        {
          question: "医師と看護師の仕事は、どんなところが似ていて、どんなところが違いますか？",
          answer:
            "似ているところは、どちらも病院で働き、患者さんのために仕事をする点です。違うところは、まず何をするかです。医師は、病気やけがを診て、治す人です。看護師は、医師のそばで患者さんの世話をする人です。また、医師になるためには、看護師よりずっと長く勉強しなければなりません。どちらも国家資格が必要な、大切な仕事です。",
          hints: ["医師", "看護師", "病院", "患者", "世話", "病気", "けが", "診る", "治す", "国家資格"],
        },
        {
          question:
            "「先生」という言葉は、学校の先生だけでなく、医師や弁護士にも使います。なぜだと思いますか？",
          answer:
            "「先生」は、人に何かを教えたり、助けたりする人を呼ぶ言葉だからだと思います。学校の先生は勉強を教え、医師は病気の治し方を教えてくれます。弁護士も、法律のことで困った人を助けてくれます。みんな、自分よりくわしい人に対して、大切に思う気持ちで「先生」と呼ぶのだと思います。",
          hints: ["先生", "教える", "助ける", "医師", "弁護士", "学校", "勉強"],
        },
      ],
    },
  },
  {
    id: "professions-transport",
    title: "移動を支える人たち",
    subtitle: "町と空で働く仕事",
    date: "2026-08-03",
    text: `私たちが毎日どこかへ行けるのは、乗り物を運転したり、案内したりしてくれる人たちのおかげです。今回は、町の中や空の上で「移動」を支えている職業を紹介します。

まず、道の上を走る車の運転手です。運転手といっても、乗せるものや目的によって仕事が違います。バスの運転手は、決まった時間に決まった道を走り、たくさんのお客さんを一度に運びます。タクシーの運転手は、お客さんが行きたい場所まで、一人か少人数を運ぶ仕事です。トラックの運転手は、人ではなく荷物を、遠くの町や工場まで運びます。長い距離を一人で走ることも多く、体力が必要な仕事です。

次に、電車で移動するときに出会う人たちです。駅で切符を確認したり、お客さんに道を案内したりしてくれるのが駅員です。乗り換えが分からなかったり、忘れ物をしたりしたら、駅員に相談すればすぐに助けてくれます。電車に乗ってからも、車内には車掌がいます。車掌は、電車の中で放送をしたり、切符を確認したり、安全に走れるように運転士と協力したりする仕事です。

最後に、空を飛ぶ飛行機に関わる人たちです。飛行機を操縦するのはパイロットです。何百人ものお客さんの命を預かる、責任の重い仕事で、なるためには長い訓練が必要です。飛行機の中でお客さんの世話をするのが客室乗務員、または「CA」と呼ばれる人たちです。飲み物を配ったり、安全のための説明をしたり、体調が悪くなった人を助けたりします。そして、飛行機に乗る前に空港のカウンターでチェックインなどを担当するのがグランドスタッフです。地上（グランド）で働くから、この名前で呼ばれています。

こうして考えてみると、私たちが「行きたい所へ行ける」という当たり前のことは、本当にたくさんの人の仕事に支えられているんですね。`,
    annotations: {
      何百人: { reading: "なんびゃくにん", pos: "名詞", meaning: "hundreds of people", readingOnly: true },
      何です: { reading: "なんです", pos: "連語", meaning: "what is it", readingOnly: true },
      何だ: { reading: "なんだ", pos: "連語", meaning: "what is it", readingOnly: true },
      移動: {
        reading: "いどう",
        pos: "名詞・する動詞",
        meaning: "movement; travel; getting around",
        note: "場所を変わって動くこと。「引っ越し」より広い意味で、日常の通勤・旅行にも使う。",
      },
      一人: {
        reading: "ひとり",
        readingOnly: true,
        pos: "名詞・副詞",
        meaning: "alone; by oneself; one person",
        note: "「一人」は「いちにん」ではなく「ひとり」と読む。",
      },
      預け: {
        reading: "あずけ",
        pos: "動詞",
        meaning: "to check in; to leave (baggage) with someone",
        note: "「預ける」の連用形。「あづけ」ではなく「あずけ」。",
      },
      乗り物: {
        reading: "のりもの",
        pos: "名詞",
        meaning: "vehicle; ride",
        note: "人や物を運ぶために乗る物の総称。車、電車、飛行機、船など。",
      },
      案内: {
        reading: "あんない",
        pos: "名詞・する動詞",
        meaning: "guidance; showing (someone) around",
        note: "相手が分からないことを教えたり、目的地まで連れて行ったりすること。",
        examples: [
          { ja: "駅員さんに改札まで案内してもらった。", en: "The station attendant showed me the way to the ticket gate." },
        ],
      },
      運転手: {
        reading: "うんてんしゅ",
        pos: "名詞",
        meaning: "driver",
        note: "車やバス、トラックなどを運転する仕事の人。",
        examples: [
          { ja: "バスの運転手さんに次の停留所を聞いた。", en: "I asked the bus driver about the next stop." },
        ],
      },
      "バスの運転手": {
        reading: "バスのうんてんしゅ",
        pos: "名詞",
        meaning: "bus driver",
        note: "決まった時間に、決まった道（ルート）を走り、たくさんの人を一度に運ぶ仕事。",
      },
      "タクシーの運転手": {
        reading: "タクシーのうんてんしゅ",
        pos: "名詞",
        meaning: "taxi driver",
        note: "お客さんの行きたい場所まで、一人か少人数を運ぶ仕事。料金は走った距離や時間で決まる。",
      },
      "トラックの運転手": {
        reading: "トラックのうんてんしゅ",
        pos: "名詞",
        meaning: "truck driver",
        note: "人ではなく、荷物を遠くの町や工場まで運ぶ仕事。長距離を一人で走ることが多い。",
      },
      距離: {
        reading: "きょり",
        pos: "名詞",
        meaning: "distance",
        note: "二つの場所の間の長さ。「距離が長い／短い」の形でよく使う。",
      },
      体力: {
        reading: "たいりょく",
        pos: "名詞",
        meaning: "physical strength; stamina",
        note: "疲れずに体を動かし続けられる力。「体力がある／ない」の形で使う。",
      },
      駅員: {
        reading: "えきいん",
        pos: "名詞",
        meaning: "station attendant / staff",
        note: "駅の中で働く人。切符の確認、道案内、忘れ物の対応など、駅を利用する人を助ける仕事。",
        examples: [
          { ja: "乗り換えが分からなくて、駅員さんに聞いた。", en: "I didn't know how to transfer, so I asked a station attendant." },
        ],
      },
      切符: {
        reading: "きっぷ",
        pos: "名詞",
        meaning: "ticket",
        note: "電車やバスなどに乗るために買う紙のチケット。今はICカード（Suica、PASMOなど）を使う人も多い。",
      },
      乗り換え: {
        reading: "のりかえ",
        pos: "名詞・する動詞",
        meaning: "transfer (between trains/buses)",
        note: "一つの電車やバスから、別のに乗り移ること。",
        examples: [
          { ja: "東京駅で新幹線に乗り換えます。", en: "I'll transfer to the Shinkansen at Tokyo Station." },
        ],
      },
      車内: {
        reading: "しゃない",
        pos: "名詞",
        meaning: "inside a train / vehicle",
        note: "反対は「車外（しゃがい）」。「車内放送」で電車の中の放送のこと。",
      },
      車掌: {
        reading: "しゃしょう",
        pos: "名詞",
        meaning: "train conductor",
        note: "電車の中で働く人。放送、切符の確認、ドアの開閉、安全確認などを担当する。運転士とペアで働く。",
        examples: [
          { ja: "車掌さんの放送で、次の駅を知った。", en: "I learned the next station from the conductor's announcement." },
        ],
      },
      放送: {
        reading: "ほうそう",
        pos: "名詞・する動詞",
        meaning: "broadcast; (P.A.) announcement",
      },
      運転士: {
        reading: "うんてんし",
        pos: "名詞",
        meaning: "operator (of a train); train driver",
        note: "電車や新幹線を運転する人。バスやタクシーの「運転手」とは漢字が違う。",
      },
      操縦: {
        reading: "そうじゅう",
        pos: "名詞・する動詞",
        meaning: "piloting; operating (a machine)",
        note: "飛行機や船、大型の機械を動かすこと。「運転」より専門的な言葉。",
      },
      パイロット: {
        reading: "パイロット",
        pos: "名詞",
        meaning: "pilot",
        note: "飛行機を操縦する人。国家資格が必要で、なるためには長い訓練を受ける必要がある。",
        examples: [
          { ja: "兄はパイロットになる夢を持っている。", en: "My older brother has a dream of becoming a pilot." },
        ],
      },
      命: {
        reading: "いのち",
        pos: "名詞",
        meaning: "life",
        note: "生きている力。「命を守る」「命を預かる」など重い場面でよく使う。",
      },
      預かる: {
        reading: "あずかる",
        pos: "動詞（五段）",
        meaning: "to look after; to keep in trust",
        note: "相手の大切な物や人を、代わりに守ること。反対は「預ける（あずける）」。",
      },
      責任: {
        reading: "せきにん",
        pos: "名詞",
        meaning: "responsibility",
        note: "しなければならないこと、間違えたら自分のせいになる立場。「責任が重い」でよく使う。",
      },
      訓練: {
        reading: "くんれん",
        pos: "名詞・する動詞",
        meaning: "training; drill",
        note: "上手にできるようになるまで、何度も練習すること。",
      },
      客室乗務員: {
        reading: "きゃくしつじょうむいん",
        pos: "名詞",
        meaning: "flight attendant; cabin crew",
        note: "飛行機の中でお客さんの世話や安全確認をする人。「キャビンアテンダント」「CA」とも呼ばれる。",
        examples: [
          { ja: "CAさんが水を持ってきてくれた。", en: "The flight attendant brought me some water." },
        ],
      },
      体調: {
        reading: "たいちょう",
        pos: "名詞",
        meaning: "physical condition; how one feels",
        note: "「体調が良い／悪い」の形でよく使う。",
      },
      空港: {
        reading: "くうこう",
        pos: "名詞",
        meaning: "airport",
      },
      グランドスタッフ: {
        reading: "グランドスタッフ",
        pos: "名詞",
        meaning: "airport ground staff",
        note: "空港のカウンターで、チェックイン、荷物預かり、搭乗案内などを担当する人。「地上（グランド）で働くスタッフ」から。",
        examples: [
          { ja: "グランドスタッフに搭乗券を渡した。", en: "I handed my boarding pass to the ground staff." },
        ],
      },
      地上: {
        reading: "ちじょう",
        pos: "名詞",
        meaning: "the ground; on land",
        note: "地面の上。反対は「地下（ちか）」「空中（くうちゅう）」。",
      },
    },
    translations: {
      "私たちが毎日どこかへ行けるのは、乗り物を運転したり、案内したりしてくれる人たちのおかげです。":
        "The reason we can go somewhere every day is thanks to the people who drive vehicles and guide us.",
      "今回は、町の中や空の上で「移動」を支えている職業を紹介します。":
        "This time I'll introduce the professions that support movement — around town and up in the sky.",
      "まず、道の上を走る車の運転手です。":
        "First, drivers of vehicles that run on the roads.",
      "運転手といっても、乗せるものや目的によって仕事が違います。":
        "Even if we call them all \"drivers,\" the job differs depending on what they carry and their purpose.",
      "バスの運転手は、決まった時間に決まった道を走り、たくさんのお客さんを一度に運びます。":
        "Bus drivers follow a set schedule and a set route, and move many passengers at once.",
      "タクシーの運転手は、お客さんが行きたい場所まで、一人か少人数を運ぶ仕事です。":
        "Taxi drivers take one passenger — or a small group — to wherever they want to go.",
      "トラックの運転手は、人ではなく荷物を、遠くの町や工場まで運びます。":
        "Truck drivers carry cargo, not people, out to distant towns and factories.",
      "長い距離を一人で走ることも多く、体力が必要な仕事です。":
        "They often drive long distances alone, so it's a job that requires stamina.",
      "次に、電車で移動するときに出会う人たちです。":
        "Next, the people you meet when getting around by train.",
      "駅で切符を確認したり、お客さんに道を案内したりしてくれるのが駅員です。":
        "The ones who check tickets and give directions at the station are station attendants.",
      "乗り換えが分からなかったり、忘れ物をしたりしたら、駅員に相談すればすぐに助けてくれます。":
        "If you don't know how to transfer, or you leave something behind, the station attendant will help you right away.",
      "電車に乗ってからも、車内には車掌がいます。":
        "Once you board the train, there's a conductor on board too.",
      "車掌は、電車の中で放送をしたり、切符を確認したり、安全に走れるように運転士と協力したりする仕事です。":
        "The conductor's job is to make announcements, check tickets, and work with the train driver to keep the train running safely.",
      "最後に、空を飛ぶ飛行機に関わる人たちです。":
        "Lastly, the people involved with airplanes that fly through the sky.",
      "飛行機を操縦するのはパイロットです。":
        "The one who pilots the airplane is the pilot.",
      "何百人ものお客さんの命を預かる、責任の重い仕事で、なるためには長い訓練が必要です。":
        "It's a heavy responsibility, holding hundreds of passengers' lives in your hands, and becoming one takes long training.",
      "飛行機の中でお客さんの世話をするのが客室乗務員、または「CA」と呼ばれる人たちです。":
        "The ones who look after passengers on the plane are called cabin attendants, or \"CAs.\"",
      "飲み物を配ったり、安全のための説明をしたり、体調が悪くなった人を助けたりします。":
        "They pass out drinks, give safety announcements, and help passengers who feel unwell.",
      "そして、飛行機に乗る前に空港のカウンターでチェックインなどを担当するのがグランドスタッフです。":
        "And the ones who handle check-in and other counter work at the airport before you board are the ground staff.",
      "地上（グランド）で働くから、この名前で呼ばれています。":
        "They're called that because they work on the ground (\"grand\").",
      "こうして考えてみると、私たちが「行きたい所へ行ける」という当たり前のことは、本当にたくさんの人の仕事に支えられているんですね。":
        "When you think about it this way, the everyday fact that we can \"go where we want to go\" really is supported by so many people's work.",
    },
    translationPractice: [
      "何百人ものお客さんの命を預かる、責任の重い仕事で、なるためには長い訓練が必要です。",
      "車掌は、電車の中で放送をしたり、切符を確認したり、安全に走れるように運転士と協力したりする仕事です。",
      "乗り換えが分からなかったり、忘れ物をしたりしたら、駅員に相談すればすぐに助けてくれます。",
      "私たちが毎日どこかへ行けるのは、乗り物を運転したり、案内したりしてくれる人たちのおかげです。",
      "駅で切符を確認したり、お客さんに道を案内したりしてくれるのが駅員です。",
      "まず、道の上を走る車の運転手です。",
      "飛行機の中でお客さんの世話をするのが客室乗務員、または「CA」と呼ばれる人たちです。",
      "バスの運転手は、決まった時間に決まった道を走り、たくさんのお客さんを一度に運びます。",
      "トラックの運転手は、人ではなく荷物を、遠くの町や工場まで運びます。",
      "タクシーの運転手は、お客さんが行きたい場所まで、一人か少人数を運ぶ仕事です。",
      "飛行機を操縦するのはパイロットです。",
      "こうして考えてみると、私たちが「行きたい所へ行ける」という当たり前のことは、本当にたくさんの人の仕事に支えられているんですね。",
    ],
    quiz: {
      cloze: [
        {
          before: "飛行機を操縦するのは、",
          after: "です。",
          options: ["パイロット", "CA", "グランドスタッフ", "車掌"],
          answer: 0,
          explanation: "「パイロット」は飛行機を操縦する専門の仕事です。",
        },
        {
          before: "電車の中で放送をしたり、切符を確認したりするのは、",
          after: "です。",
          options: ["駅員", "車掌", "運転士", "CA"],
          answer: 1,
          explanation: "「車掌」は電車の中で働きます。駅員は駅の中で働くので場所が違います。",
        },
        {
          before: "荷物を遠くの工場まで運ぶのは、",
          after: "です。",
          options: ["バスの運転手", "タクシーの運転手", "トラックの運転手", "配達員"],
          answer: 2,
          explanation: "「トラックの運転手」は人ではなく荷物を運びます。長距離を走ることが多い仕事です。",
        },
        {
          before: "飛行機の中でお客さんの世話をする人を、",
          after: "、または「CA」といいます。",
          options: ["パイロット", "駅員", "客室乗務員", "グランドスタッフ"],
          answer: 2,
          explanation: "「客室乗務員」は英語で cabin attendant。略して「CA」とも呼ばれます。",
        },
        {
          before: "空港のカウンターでチェックインを担当するのは、",
          after: "です。",
          options: ["パイロット", "CA", "駅員", "グランドスタッフ"],
          answer: 3,
          explanation: "「グランドスタッフ」は地上（グランド）で働く空港スタッフです。",
        },
        {
          before: "駅で切符を確認したり、道を案内したりするのは、",
          after: "です。",
          options: ["車掌", "駅員", "運転士", "パイロット"],
          answer: 1,
          explanation: "「駅員」は駅の中で乗客を助ける仕事です。",
        },
        {
          before: "決まった時間に決まった道を走り、たくさんの人を一度に運ぶのは、",
          after: "です。",
          options: ["タクシーの運転手", "バスの運転手", "トラックの運転手", "パイロット"],
          answer: 1,
          explanation: "「バスの運転手」はルートと時刻表に沿って走ります。",
        },
        {
          before: "お客さんが行きたい場所まで、一人か少人数を運ぶのは、",
          after: "です。",
          options: ["バスの運転手", "タクシーの運転手", "トラックの運転手", "配達員"],
          answer: 1,
          explanation: "「タクシーの運転手」は決まったルートではなく、お客さんの目的地まで運びます。",
        },
      ],
      reading: [
        {
          question: "パイロットはどんな仕事ですか？",
          answer:
            "パイロットは、飛行機を操縦する仕事です。何百人ものお客さんの命を預かって、目的の場所まで安全に飛ぶことが仕事です。責任がとても重い仕事なので、なるためには長い訓練が必要です。",
          hints: ["パイロット", "飛行機", "操縦", "命", "預かる", "責任", "安全", "訓練"],
        },
        {
          question: "客室乗務員（CA）はどんな仕事ですか？",
          answer:
            "客室乗務員は、飛行機の中でお客さんの世話をする仕事です。飲み物を配ったり、安全のための説明をしたり、体調が悪くなった人を助けたりします。長い時間、お客さんが安心して過ごせるように働く、大切な仕事です。",
          hints: ["客室乗務員", "飛行機", "世話", "飲み物", "配る", "安全", "説明", "体調"],
        },
        {
          question: "駅員と車掌の違いは何ですか？",
          answer:
            "駅員は、駅の中で働く人で、切符を確認したり、お客さんに道を案内したりします。忘れ物や乗り換えの相談にも乗ってくれます。一方、車掌は、電車の中で働く人で、放送や切符の確認、安全のための運転士との協力が仕事です。同じ電車に関わる仕事でも、働く場所が違います。",
          hints: ["駅員", "車掌", "駅", "電車", "切符", "案内", "放送", "運転士"],
        },
        {
          question: "トラックの運転手はどんな仕事ですか？",
          answer:
            "トラックの運転手は、人ではなく荷物を、遠くの町や工場まで運ぶ仕事です。長い距離を一人で走ることが多いので、体力が必要な仕事です。私たちの生活に必要な物を運んでくれる、とても大切な仕事です。",
          hints: ["トラックの運転手", "荷物", "遠く", "工場", "運ぶ", "距離", "体力"],
        },
        {
          question:
            "空港に着いてから飛行機に乗るまで、どんな職業の人に会いますか？順を追って説明してください。",
          answer:
            "まず空港に着いたら、グランドスタッフのカウンターでチェックインをして、荷物を預けます。飛行機に乗ると、客室乗務員がお客さんの世話をしてくれます。そして、飛行機を操縦して、安全に飛べるようにしてくれるのが、パイロットです。目的の場所に着くまで、たくさんの職業の人に支えられて移動していることが分かります。",
          hints: ["空港", "グランドスタッフ", "チェックイン", "荷物", "飛行機", "客室乗務員", "パイロット", "操縦"],
        },
        {
          question: "もし駅員がいなかったら、駅ではどんなことに困ると思いますか？",
          answer:
            "もし駅員がいなかったら、まず切符の使い方や乗り換えが分からない人が、誰にも相談できなくなります。忘れ物をした人も、探すのが難しくなります。特に、初めてその駅を使う人にとって、駅がとても分かりにくい場所になってしまうでしょう。駅員は、駅を使う人みんなを助けてくれる大切な仕事だと分かります。",
          hints: ["駅員", "駅", "切符", "乗り換え", "忘れ物", "相談", "助ける"],
        },
        {
          question:
            "バスの運転手とタクシーの運転手は、どんなところが似ていて、どんなところが違いますか？",
          answer:
            "似ているところは、どちらも車を運転して、お客さんを運ぶ仕事という点です。違うところは、まず走り方です。バスの運転手は、決まった時間に決まった道を走り、一度にたくさんのお客さんを運びます。タクシーの運転手は、お客さんが行きたい場所まで、一人か少人数を運びます。走る道と、乗せるお客さんの数が違う仕事です。",
          hints: ["バスの運転手", "タクシーの運転手", "運転", "決まった", "道", "時間", "たくさん", "少人数"],
        },
        {
          question:
            "パイロットになるために大切なことは何だと思いますか？自分の考えを話してください。",
          answer:
            "パイロットは、何百人もの命を預かる、責任のとても重い仕事です。だから、まず飛行機を安全に操縦するために、たくさん勉強しなければなりません。長い訓練を続ける強い気持ちも必要だと思います。それから、何かあった時に、あわてずに動ける人が、パイロットになれるのだと思います。",
          hints: ["パイロット", "命", "預かる", "責任", "訓練", "操縦", "安全", "飛行機"],
        },
      ],
    },
  },
  {
    id: "professions-food",
    title: "食を支える人たち",
    subtitle: "畑・海・お店で働く仕事",
    date: "2026-08-29",
    text: `私たちが毎日ごはんを食べられるのは、食べ物を作ったり、料理してくれたりする人たちのおかげです。今回は、私たちの「食」を支えている職業を紹介します。

まず、食べ物のもとになるものを育てたり、とったりする人たちです。米や野菜、果物を畑や田んぼで育てるのが農家です。天気や季節に合わせて、毎日大切に世話をする、体力と経験が必要な仕事です。魚や貝を海でとるのが漁師です。朝早くから船に乗って海に出て、その日にとれた魚を港に持って帰ります。牛や豚、鶏などを育てるのが畜産農家で、その中でも牛からミルクをとる人を酪農家と呼びます。私たちが毎朝飲む牛乳や、食べる卵は、こうした人たちの仕事から届きます。

次に、食べ物を料理に変える人たちです。レストランで料理を作るのが料理人、または「シェフ」です。特にフランス料理やイタリア料理などのお店では、シェフと呼ばれることが多いです。日本には、寿司を専門に作る寿司職人もいます。長い修行をして、魚の切り方や、シャリの握り方を身につけます。朝早くから焼きたてのパンを作るのがパン職人です。そして、ケーキやチョコレートなど、甘いお菓子を作る人をパティシエと呼びます。

最後に、料理を届けたり、私たちの健康を守ったりする人たちです。レストランでお客さんに料理を運び、注文を聞くのがウェイター（給仕）です。お客さんが気持ちよく食事ができるように、笑顔と気配りが大切な仕事です。学校や病院で、栄養のバランスを考えて献立を作るのが栄養士です。子どもや患者さんの体に合った、体にいい食事を考えるのが仕事で、食べ物の知識が必要です。

こうしてみると、私たちが毎日「おいしいね」と言って食べているごはんは、本当にたくさんの人の仕事に支えられているんですね。`,
    annotations: {
      何です: { reading: "なんです", pos: "連語", meaning: "what is it", readingOnly: true },
      日本: { reading: "にほん", pos: "固有名詞", meaning: "Japan", readingOnly: true },
      食: {
        reading: "しょく",
        pos: "名詞",
        meaning: "food; eating",
        note: "「食べること」全般を指す言葉。「食生活」「和食」「食文化」などでよく使う。",
      },
      食べ物: {
        reading: "たべもの",
        pos: "名詞",
        meaning: "food",
      },
      もと: {
        reading: "もと",
        pos: "名詞",
        meaning: "source; base; origin",
        note: "「〜のもとになる」で「〜の材料・出発点になる」の意味。",
      },
      育てる: {
        reading: "そだてる",
        pos: "動詞（一段）",
        meaning: "to raise; to grow (crops, animals, children)",
      },
      米: {
        reading: "こめ",
        readingOnly: true,
        pos: "名詞",
        meaning: "rice (uncooked grain)",
        note: "「べい」と読むと「アメリカ」の意味（例：日米）。ここでは「こめ」。",
      },
      農家: {
        reading: "のうか",
        pos: "名詞",
        meaning: "farmer; farm household",
        note: "米や野菜、果物などを畑や田んぼで作る仕事の人。家族でやっていることも多い。",
        examples: [
          { ja: "この村には米を作る農家が多い。", en: "There are many rice-growing farmers in this village." },
        ],
      },
      畑: {
        reading: "はたけ",
        pos: "名詞",
        meaning: "field (dry); vegetable/fruit patch",
        note: "水を張らずに、野菜や果物などを育てる土地。田んぼとは違う。",
      },
      田んぼ: {
        reading: "たんぼ",
        pos: "名詞",
        meaning: "rice paddy",
        note: "水を張って米を育てる土地。単に「田（た）」ともいう。",
      },
      季節: {
        reading: "きせつ",
        pos: "名詞",
        meaning: "season",
      },
      世話: {
        reading: "せわ",
        pos: "名詞・する動詞",
        meaning: "care; looking after",
        note: "人や動物、植物などの面倒を見ること。「世話をする」「お世話になる」の形でよく使う。",
      },
      経験: {
        reading: "けいけん",
        pos: "名詞・する動詞",
        meaning: "experience",
      },
      漁師: {
        reading: "りょうし",
        pos: "名詞",
        meaning: "fisherman",
        note: "海や川で魚や貝をとることを仕事にしている人。",
        examples: [
          { ja: "父は若いころ、漁師として働いていた。", en: "My father worked as a fisherman when he was young." },
        ],
      },
      貝: {
        reading: "かい",
        pos: "名詞",
        meaning: "shellfish; shell",
      },
      船: {
        reading: "ふね",
        pos: "名詞",
        meaning: "boat; ship",
      },
      港: {
        reading: "みなと",
        pos: "名詞",
        meaning: "harbor; port",
        note: "船が出たり入ったりする場所。魚をおろす漁港（ぎょこう）もある。",
      },
      畜産農家: {
        reading: "ちくさんのうか",
        pos: "名詞",
        meaning: "livestock farmer",
        note: "牛・豚・鶏など、食べるための動物を育てる仕事の人。",
      },
      酪農家: {
        reading: "らくのうか",
        pos: "名詞",
        meaning: "dairy farmer",
        note: "牛を育てて牛乳をとる仕事の人。北海道に多い。",
      },
      料理人: {
        reading: "りょうりにん",
        pos: "名詞",
        meaning: "cook; chef",
        note: "お店で料理を作ることを仕事にしている人。西洋料理のお店では「シェフ」と呼ばれることが多い。",
      },
      シェフ: {
        reading: "シェフ",
        pos: "名詞",
        meaning: "chef",
        note: "フランス語から来た言葉。西洋料理のお店で料理を作る人、特にその責任者。",
      },
      寿司職人: {
        reading: "すししょくにん",
        pos: "名詞",
        meaning: "sushi chef",
        note: "寿司を作ることを専門とする料理人。一人前になるまで長い修行が必要と言われる。",
      },
      職人: {
        reading: "しょくにん",
        pos: "名詞",
        meaning: "craftsman; skilled artisan",
        note: "手の技術で物を作る仕事の人。「〇〇職人」で「〇〇を作る専門家」の意味になる。",
      },
      修行: {
        reading: "しゅぎょう",
        pos: "名詞・する動詞",
        meaning: "training; apprenticeship; discipline",
        note: "技術や心を身につけるために、長い間つらい練習をすること。「訓練」より精神的な意味が強い。",
      },
      シャリ: {
        reading: "シャリ",
        pos: "名詞",
        meaning: "sushi rice (vinegared rice)",
        note: "寿司に使う、酢を混ぜたご飯のこと。寿司屋で使われる言葉。",
      },
      パン職人: {
        reading: "パンしょくにん",
        pos: "名詞",
        meaning: "baker; bread craftsman",
        note: "パンを作ることを仕事にしている人。朝早くから焼くのが特徴。",
      },
      焼きたて: {
        reading: "やきたて",
        pos: "名詞",
        meaning: "freshly baked / grilled",
        note: "焼いたばかりで、まだ温かい状態。「〜たて」で「〜したばかり」の意味。",
      },
      パティシエ: {
        reading: "パティシエ",
        pos: "名詞",
        meaning: "pastry chef",
        note: "フランス語から来た言葉。ケーキやチョコレートなど、甘いお菓子を作る人。",
      },
      ウェイター: {
        reading: "ウェイター",
        pos: "名詞",
        meaning: "waiter",
        note: "レストランでお客さんに料理を運んだり、注文を聞いたりする人。女性は「ウェイトレス」とも。",
      },
      給仕: {
        reading: "きゅうじ",
        pos: "名詞・する動詞",
        meaning: "waiting on tables; server",
        note: "食事の場でお客さんに料理や飲み物を出すこと、またその仕事の人。少し古い、かたい言葉。",
      },
      注文: {
        reading: "ちゅうもん",
        pos: "名詞・する動詞",
        meaning: "order (in a restaurant / for goods)",
        examples: [
          { ja: "ウェイターに注文をお願いした。", en: "I placed my order with the waiter." },
        ],
      },
      気配り: {
        reading: "きくばり",
        pos: "名詞・する動詞",
        meaning: "attentiveness; consideration for others",
        note: "相手が困らないように、細かいところまで気をつけること。サービス業で大切にされる。",
      },
      栄養士: {
        reading: "えいようし",
        pos: "名詞",
        meaning: "nutritionist; dietitian",
        note: "食べ物の栄養を考えて、健康にいい食事を計画する仕事の人。学校や病院、会社の食堂などで働く。",
        examples: [
          { ja: "病院の栄養士が入院中の食事を考えてくれる。", en: "The hospital's dietitian plans meals for inpatients." },
        ],
      },
      栄養: {
        reading: "えいよう",
        pos: "名詞",
        meaning: "nutrition",
        note: "食べ物の中にある、体を作ったり動かしたりする成分。「栄養がある／ない」の形でよく使う。",
      },
      献立: {
        reading: "こんだて",
        pos: "名詞",
        meaning: "menu; meal plan",
        note: "その日に何を食べるかを決めた組み合わせ。学校や病院で作る「今日の献立」のこと。",
      },
      患者: {
        reading: "かんじゃ",
        pos: "名詞",
        meaning: "patient (medical)",
        note: "病気やけがで、病院にかかっている人。",
      },
      知識: {
        reading: "ちしき",
        pos: "名詞",
        meaning: "knowledge",
      },
    },
    translations: {
      "私たちが毎日ごはんを食べられるのは、食べ物を作ったり、料理してくれたりする人たちのおかげです。":
        "The reason we get to eat every day is thanks to the people who grow food and cook it for us.",
      "今回は、私たちの「食」を支えている職業を紹介します。":
        "This time I'll introduce the professions that support our \"food\" — what we eat.",
      "まず、食べ物のもとになるものを育てたり、とったりする人たちです。":
        "First, the people who grow or catch what our food is made from.",
      "米や野菜、果物を畑や田んぼで育てるのが農家です。":
        "The ones who grow rice, vegetables, and fruit in fields and paddies are farmers.",
      "天気や季節に合わせて、毎日大切に世話をする、体力と経験が必要な仕事です。":
        "It's a job that needs stamina and experience — you tend the crops carefully every day, matching the weather and the season.",
      "魚や貝を海でとるのが漁師です。":
        "The ones who catch fish and shellfish out at sea are fishermen.",
      "朝早くから船に乗って海に出て、その日にとれた魚を港に持って帰ります。":
        "They board their boats early in the morning, head out to sea, and bring the day's catch back to the harbor.",
      "牛や豚、鶏などを育てるのが畜産農家で、その中でも牛からミルクをとる人を酪農家と呼びます。":
        "The ones who raise cows, pigs, chickens and so on are livestock farmers, and among them, those who take milk from cows are called dairy farmers.",
      "私たちが毎朝飲む牛乳や、食べる卵は、こうした人たちの仕事から届きます。":
        "The milk we drink and the eggs we eat every morning come to us from these people's work.",
      "次に、食べ物を料理に変える人たちです。":
        "Next, the people who turn ingredients into dishes.",
      "レストランで料理を作るのが料理人、または「シェフ」です。":
        "The ones who cook at restaurants are called cooks, or \"chefs.\"",
      "特にフランス料理やイタリア料理などのお店では、シェフと呼ばれることが多いです。":
        "Especially at French, Italian, and other Western-style restaurants, they're often called chefs.",
      "日本には、寿司を専門に作る寿司職人もいます。":
        "In Japan, there are also sushi chefs, who specialize in making sushi.",
      "長い修行をして、魚の切り方や、シャリの握り方を身につけます。":
        "Through long training, they master how to cut the fish and how to shape the vinegared rice.",
      "朝早くから焼きたてのパンを作るのがパン職人です。":
        "The ones who bake fresh bread from early in the morning are bakers.",
      "そして、ケーキやチョコレートなど、甘いお菓子を作る人をパティシエと呼びます。":
        "And the people who make cakes, chocolates, and other sweet treats are called pâtissiers.",
      "最後に、料理を届けたり、私たちの健康を守ったりする人たちです。":
        "Lastly, the people who bring food to us and look after our health.",
      "レストランでお客さんに料理を運び、注文を聞くのがウェイター（給仕）です。":
        "The ones who bring food to customers and take orders at restaurants are waiters (servers).",
      "お客さんが気持ちよく食事ができるように、笑顔と気配りが大切な仕事です。":
        "It's a job where a smile and attentiveness matter, so that customers can enjoy their meal comfortably.",
      "学校や病院で、栄養のバランスを考えて献立を作るのが栄養士です。":
        "The ones who plan menus with balanced nutrition at schools and hospitals are dietitians.",
      "子どもや患者さんの体に合った、体にいい食事を考えるのが仕事で、食べ物の知識が必要です。":
        "Their job is to design meals suited to children or patients and good for the body, so knowledge about food is essential.",
      "こうしてみると、私たちが毎日「おいしいね」と言って食べているごはんは、本当にたくさんの人の仕事に支えられているんですね。":
        "When you look at it this way, the meals we eat every day while saying \"delicious!\" really are supported by so many people's work.",
    },
    translationPractice: [
      "天気や季節に合わせて、毎日大切に世話をする、体力と経験が必要な仕事です。",
      "長い修行をして、魚の切り方や、シャリの握り方を身につけます。",
      "私たちが毎日ごはんを食べられるのは、食べ物を作ったり、料理してくれたりする人たちのおかげです。",
      "レストランで料理を作るのが料理人、または「シェフ」です。",
      "そして、ケーキやチョコレートなど、甘いお菓子を作る人をパティシエと呼びます。",
      "日本には、寿司を専門に作る寿司職人もいます。",
      "こうしてみると、私たちが毎日「おいしいね」と言って食べているごはんは、本当にたくさんの人の仕事に支えられているんですね。",
      "魚や貝を海でとるのが漁師です。",
      "学校や病院で、栄養のバランスを考えて献立を作るのが栄養士です。",
      "米や野菜、果物を畑や田んぼで育てるのが農家です。",
      "レストランでお客さんに料理を運び、注文を聞くのがウェイター（給仕）です。",
      "牛や豚、鶏などを育てるのが畜産農家で、その中でも牛からミルクをとる人を酪農家と呼びます。",
    ],
    quiz: {
      cloze: [
        {
          before: "米や野菜、果物を畑や田んぼで育てるのは、",
          after: "です。",
          options: ["漁師", "農家", "料理人", "栄養士"],
          answer: 1,
          explanation: "「農家」は畑や田んぼで作物を育てる仕事です。",
        },
        {
          before: "魚や貝を海でとるのは、",
          after: "です。",
          options: ["酪農家", "農家", "漁師", "パン職人"],
          answer: 2,
          explanation: "「漁師」は海や川で魚をとることを仕事にしている人です。",
        },
        {
          before: "牛を育てて牛乳をとる人を、",
          after: "と呼びます。",
          options: ["畜産農家", "農家", "酪農家", "漁師"],
          answer: 2,
          explanation: "「酪農家」は牛から乳をとる仕事の人。畜産農家の中でも、特にミルクを扱う人を指します。",
        },
        {
          before: "寿司を専門に作る料理人を、",
          after: "といいます。",
          options: ["パティシエ", "シェフ", "寿司職人", "ウェイター"],
          answer: 2,
          explanation: "「寿司職人」は寿司を作る専門家。一人前になるには長い修行が必要です。",
        },
        {
          before: "ケーキやチョコレートなど、甘いお菓子を作る人を、",
          after: "と呼びます。",
          options: ["シェフ", "パン職人", "パティシエ", "料理人"],
          answer: 2,
          explanation: "「パティシエ」はフランス語から来た言葉で、お菓子を作る専門家のことです。",
        },
        {
          before: "レストランでお客さんに料理を運び、注文を聞くのは、",
          after: "です。",
          options: ["シェフ", "ウェイター", "パティシエ", "栄養士"],
          answer: 1,
          explanation: "「ウェイター」はお客さんに料理を運んだり、注文を聞いたりする仕事です。",
        },
        {
          before: "学校や病院で、栄養のバランスを考えて献立を作るのは、",
          after: "です。",
          options: ["料理人", "栄養士", "パン職人", "シェフ"],
          answer: 1,
          explanation: "「栄養士」は食べ物の栄養を考えて、健康にいい食事を計画する仕事です。",
        },
        {
          before: "朝早くから焼きたてのパンを作るのは、",
          after: "です。",
          options: ["パティシエ", "シェフ", "パン職人", "寿司職人"],
          answer: 2,
          explanation: "「パン職人」はパンを作る職人。パティシエ（お菓子）とは仕事が違います。",
        },
      ],
      reading: [
        {
          question: "農家はどんな仕事ですか？",
          answer:
            "農家は、米や野菜、果物を畑や田んぼで育てる仕事です。天気や季節に合わせて、毎日大切に世話をしなければなりません。体力と経験が必要な、私たちの食を支える大切な仕事です。",
          hints: ["農家", "米", "野菜", "果物", "畑", "田んぼ", "育てる", "季節", "世話", "体力", "経験"],
        },
        {
          question: "漁師はどんな仕事ですか？",
          answer:
            "漁師は、海で魚や貝をとる仕事です。朝早くから船に乗って海に出て、その日にとれた魚を港に持って帰ります。私たちがお店で買う魚は、漁師の仕事から届いています。",
          hints: ["漁師", "海", "魚", "貝", "船", "港", "朝早く"],
        },
        {
          question: "畜産農家と酪農家の違いは何ですか？",
          answer:
            "畜産農家は、牛や豚、鶏などを育てる仕事です。その中でも、牛からミルクをとる人を特に酪農家と呼びます。つまり、酪農家は畜産農家の中の一つで、ミルクをとることを専門にしている人です。",
          hints: ["畜産農家", "酪農家", "牛", "豚", "鶏", "育てる", "ミルク", "牛乳"],
        },
        {
          question: "寿司職人はどんな仕事ですか？",
          answer:
            "寿司職人は、寿司を専門に作る料理人です。長い修行をして、魚の切り方や、シャリの握り方を身につけます。日本の食文化を支える、経験が大切な仕事です。",
          hints: ["寿司職人", "寿司", "料理人", "修行", "魚", "切り方", "シャリ", "握り方"],
        },
        {
          question: "料理人（シェフ）とパティシエは、どんなところが違いますか？",
          answer:
            "料理人（シェフ）は、レストランで料理を作る人です。特にフランス料理やイタリア料理などのお店で、シェフと呼ばれることが多いです。一方、パティシエは、ケーキやチョコレートなど、甘いお菓子を作る人です。作るものが、料理かお菓子か、というところが大きな違いです。",
          hints: ["料理人", "シェフ", "パティシエ", "レストラン", "料理", "ケーキ", "お菓子", "甘い"],
        },
        {
          question: "栄養士はどんな仕事ですか？",
          answer:
            "栄養士は、学校や病院で、栄養のバランスを考えて献立を作る仕事です。子どもや患者さんの体に合った、体にいい食事を考えます。食べ物の知識が必要な、健康を支える大切な仕事です。",
          hints: ["栄養士", "学校", "病院", "栄養", "バランス", "献立", "患者", "健康", "知識"],
        },
        {
          question: "レストランで食事をしてから帰るまでに、どんな職業の人に会いますか？順を追って説明してください。",
          answer:
            "まずレストランに入ると、ウェイターが席に案内してくれます。料理を選んだら、ウェイターに注文を伝えます。注文した料理を作ってくれるのは、料理人（シェフ）です。食事が終わったら、またウェイターがお会計をしてくれます。一度の食事でも、いろいろな職業の人に支えられていることが分かります。",
          hints: ["レストラン", "ウェイター", "案内", "注文", "料理人", "シェフ", "料理", "お会計"],
        },
        {
          question: "もし農家や漁師がいなかったら、私たちの生活はどうなると思いますか？自分の考えを話してください。",
          answer:
            "もし農家がいなかったら、米や野菜、果物がお店に並ばなくなります。漁師がいなかったら、魚も食べられなくなります。料理人が上手に料理を作っても、そのもとになる食べ物がなければ、何も作れません。農家や漁師は、私たちの食の一番はじめを支える、なくてはならない仕事だと思います。",
          hints: ["農家", "漁師", "米", "野菜", "果物", "魚", "料理人", "食", "生活"],
        },
      ],
    },
  },
  {
    id: "marugame-seimen",
    title: "「丸亀」ではない丸亀製麺",
    subtitle: "讃岐うどんチェーンの誕生と世界進出",
    date: "2026-09-06",
    text: `「丸亀製麺」というチェーン店を知っていますか。名前を聞くと、香川県の丸亀市にあるお店だと思うに違いありません。しかし実は、1号店ができたのは、2000年11月、兵庫県の加古川市でした。現在、香川県内に残っている丸亀製麺は、高松市に一店舗だけです。
創業したのは、トリドールの粟田貴也社長です。粟田社長は2000年に初めて丸亀市を訪れて、うどん店に並ぶ長い列で待つお客さんを見ました。そこで「讃岐うどんの文化をもっと広めたい」と考えたそうです。父親が香川県坂出市の出身なので、讃岐うどんは身近な食べ物でした。ただし、「丸亀」という名前をつけた時、地元に同じ名前の会社があることは知らなかったと言われています。
丸亀製麺の一番の特徴は、店内で麺を作ることです。麺は100%国産の小麦から作ります。注文を受けてから茹でるので、いつも茹でたてです。これはチェーン店らしくない作り方だと言えます。値段も一杯300円台からと安く、便利で早いので、若者を中心に消費者から人気を集めました。トッピングの種類も豊富で、本場の讃岐うどんに近い味を安く食べられます。同じ時期にできた「はなまるうどん」との競争もあり、2011年には、うどんチェーンとして初めて47都道府県すべてに出店しました。
海外進出
海外にも積極的です。同じ2011年、ハワイのワイキキに海外1号店をオープンしました。続いてタイ、インドネシアをはじめ、東南アジア各国にも広がっていきました。2018年には世界の店舗数が1000店以上になり、国内のうどんチェーンから、グローバル化した企業へと成長しました。特にハワイのワイキキ店は、世界で最も売れている店だそうです。
この成功の一方で、「丸亀」という名前を使いながら丸亀市に店がないことについては、讃岐うどん文化を大切にする人から批判の声もあります。「讃岐うどんへの敬意が足りない」という意見です。ただし、会社は「本場」や「発祥地」という言葉を使っていないので、法律上は問題ないと説明しています。`,
    headings: ["海外進出"],
    targetGrammar: [
      "tobira-5-4",  // Nをはじめ
      "tobira-5-5",  // 〜以上／〜以下
      "tobira-5-8",  // {N/no-Adj}化(する)
      "tobira-5-10", // 〜に違いない
      "tobira-5-13", // Nらしい
    ],
    targetVocab: [
      "現在", "残る", "列", "待つ", "長い", "作る", "麺", "値段", "安い",
      "便利", "若者", "消費者", "種類", "味", "競争", "続く", "東南",
      "以上", "化", "成功", "大切",
    ],
    annotations: {
      型: { reading: "がた", pos: "接尾語", meaning: "-type; -style", readingOnly: true },
      "11月": { reading: "じゅういちがつ", pos: "名詞", meaning: "November", readingOnly: true },
      何です: { reading: "なんです", pos: "連語", meaning: "what is it", readingOnly: true },
      丸亀製麺: {
        reading: "まるがめせいめん",
        pos: "固有名詞",
        meaning: "Marugame Seimen (udon chain)",
        note: "「製麺」は「麺を作ること」。",
      },
      チェーン店: { reading: "チェーンてん", pos: "名詞", meaning: "chain store" },
      香川県: { reading: "かがわけん", pos: "固有名詞", meaning: "Kagawa Prefecture (Shikoku)" },
      丸亀市: { reading: "まるがめし", pos: "固有名詞", meaning: "Marugame City (in Kagawa)" },
      実は: { reading: "じつは", pos: "副詞", meaning: "actually; in fact" },
      違いありません: {
        reading: "ちがいありません",
        pos: "文型",
        meaning: "there is no doubt; must be",
        note: "「〜に違いない」の丁寧形。とびら L5-10。",
      },
      現在: { reading: "げんざい", pos: "名詞・副詞", meaning: "currently; at present" },
      残っている: {
        reading: "のこっている",
        pos: "動詞",
        meaning: "to remain; to be left",
        note: "動詞「残る」の「〜ている」形。",
      },
      高松市: { reading: "たかまつし", pos: "固有名詞", meaning: "Takamatsu City (Kagawa's capital)" },
      一店舗: { reading: "いってんぽ", pos: "名詞", meaning: "one shop / branch" },
      兵庫県: { reading: "ひょうごけん", pos: "固有名詞", meaning: "Hyogo Prefecture" },
      加古川市: { reading: "かこがわし", pos: "固有名詞", meaning: "Kakogawa City (in Hyogo)" },
      創業: {
        reading: "そうぎょう",
        pos: "名詞・する動詞",
        meaning: "founding (of a company)",
      },
      トリドール: { pos: "固有名詞", meaning: "Toridoll (parent company)" },
      粟田貴也: { reading: "あわた たかや", pos: "固有名詞", meaning: "Awata Takaya (Toridoll's founder)" },
      社長: { reading: "しゃちょう", pos: "名詞", meaning: "company president" },
      訪れて: {
        reading: "おとずれて",
        pos: "動詞",
        meaning: "to visit (formal)",
        note: "動詞「訪れる」のて形。",
      },
      並ぶ: { reading: "ならぶ", pos: "動詞", meaning: "to line up; to stand in a queue" },
      列: { reading: "れつ", pos: "名詞", meaning: "row; line; queue" },
      待つ: { reading: "まつ", pos: "動詞", meaning: "to wait" },
      讃岐: {
        reading: "さぬき",
        pos: "固有名詞",
        meaning: "Sanuki (old name for Kagawa)",
        note: "「讃岐うどん」は香川県の名物。",
      },
      文化: { reading: "ぶんか", pos: "名詞", meaning: "culture" },
      広めたい: {
        reading: "ひろめたい",
        pos: "動詞",
        meaning: "want to spread / popularize",
      },
      父親: { reading: "ちちおや", pos: "名詞", meaning: "father" },
      坂出市: { reading: "さかいでし", pos: "固有名詞", meaning: "Sakaide City (in Kagawa)" },
      出身: { reading: "しゅっしん", pos: "名詞", meaning: "hometown; place one is from" },
      身近: {
        reading: "みぢか",
        pos: "形容動詞",
        meaning: "close; familiar; near at hand",
      },
      地元: { reading: "じもと", pos: "名詞", meaning: "local; the local area" },
      特徴: { reading: "とくちょう", pos: "名詞", meaning: "characteristic; feature" },
      店内: { reading: "てんない", pos: "名詞", meaning: "inside the store" },
      麺: { reading: "めん", pos: "名詞", meaning: "noodles" },
      国産: { reading: "こくさん", pos: "名詞", meaning: "domestically produced" },
      小麦: { reading: "こむぎ", pos: "名詞", meaning: "wheat" },
      注文: {
        reading: "ちゅうもん",
        pos: "名詞・する動詞",
        meaning: "order (at a restaurant / shop)",
      },
      茹でる: { reading: "ゆでる", pos: "動詞", meaning: "to boil (in water)" },
      茹でたて: {
        reading: "ゆでたて",
        pos: "名詞",
        meaning: "freshly boiled",
        note: "「Verb-masu＋たて」で「〜したばかり」。例：焼きたて、作りたて。",
      },
      らしくない: {
        reading: "らしくない",
        pos: "文型",
        meaning: "not like ~; unlike a typical ~",
        note: "「〜らしい」の否定形。とびら L5-13。",
      },
      作り方: { reading: "つくりかた", pos: "名詞", meaning: "way of making; method" },
      言えます: {
        reading: "いえます",
        pos: "動詞",
        meaning: "one can say",
        note: "「言う」の可能形。",
      },
      値段: { reading: "ねだん", pos: "名詞", meaning: "price" },
      一杯: {
        reading: "いっぱい",
        pos: "名詞",
        meaning: "one bowl; one cup",
        note: "「杯」はどんぶりやカップの助数詞。",
      },
      安く: { reading: "やすく", pos: "形容詞", meaning: "cheaply", note: "形容詞「安い」の連用形。" },
      便利: { reading: "べんり", pos: "形容動詞", meaning: "convenient" },
      若者: { reading: "わかもの", pos: "名詞", meaning: "young people; youth" },
      中心: {
        reading: "ちゅうしん",
        pos: "名詞",
        meaning: "center; centered on",
        note: "「〜を中心に」で「〜を中心として」。",
      },
      消費者: { reading: "しょうひしゃ", pos: "名詞", meaning: "consumer" },
      人気: { reading: "にんき", pos: "名詞", meaning: "popularity" },
      集めました: {
        reading: "あつめました",
        pos: "動詞",
        meaning: "gathered (past)",
        note: "「人気を集める」で「人気を得る」。",
      },
      トッピング: { pos: "名詞", meaning: "toppings" },
      種類: { reading: "しゅるい", pos: "名詞", meaning: "kind; variety; type" },
      豊富: { reading: "ほうふ", pos: "形容動詞", meaning: "abundant; rich (in variety)" },
      本場: {
        reading: "ほんば",
        pos: "名詞",
        meaning: "the home / authentic origin",
        note: "「讃岐うどんの本場」＝「本物の讃岐うどんが作られる所」。",
      },
      近い: { reading: "ちかい", pos: "形容詞", meaning: "close; near" },
      味: { reading: "あじ", pos: "名詞", meaning: "taste; flavor" },
      時期: { reading: "じき", pos: "名詞", meaning: "time; period" },
      はなまるうどん: {
        pos: "固有名詞",
        meaning: "Hanamaru Udon (rival chain, also founded 2000)",
      },
      競争: { reading: "きょうそう", pos: "名詞・する動詞", meaning: "competition" },
      都道府県: {
        reading: "とどうふけん",
        pos: "名詞",
        meaning: "prefectures (Japan has 47)",
      },
      出店しました: {
        reading: "しゅってんしました",
        pos: "動詞",
        meaning: "opened a store (past)",
      },
      海外: { reading: "かいがい", pos: "名詞", meaning: "overseas; abroad" },
      進出: {
        reading: "しんしゅつ",
        pos: "名詞・する動詞",
        meaning: "advancing into; expansion (into a market)",
      },
      積極的: { reading: "せっきょくてき", pos: "形容動詞", meaning: "proactive; active" },
      ワイキキ: { pos: "固有名詞", meaning: "Waikiki (Hawaii)" },
      続いて: {
        reading: "つづいて",
        pos: "接続詞",
        meaning: "next; following that",
        note: "動詞「続く」のて形。",
      },
      インドネシア: { pos: "固有名詞", meaning: "Indonesia" },
      をはじめ: {
        pos: "文型",
        meaning: "starting with ~; including ~",
        note: "「Nをはじめ」で「Nを代表として」。とびら L5-4。",
      },
      東南: { reading: "とうなん", pos: "名詞", meaning: "southeast" },
      各国: { reading: "かっこく", pos: "名詞", meaning: "each country; every country" },
      広がっていきました: {
        reading: "ひろがっていきました",
        pos: "動詞",
        meaning: "spread out (past, gradually)",
        note: "「広がる」＋「ていく」。とびら L3-9「〜ていく」。",
      },
      店舗数: { reading: "てんぽすう", pos: "名詞", meaning: "number of stores" },
      以上: {
        reading: "いじょう",
        pos: "名詞",
        meaning: "or more; the above",
        note: "「1000店以上」で「1000店を含めてそれ以上」。とびら L5-5。",
      },
      国内: { reading: "こくない", pos: "名詞", meaning: "domestic; within the country" },
      "グローバル化": {
        reading: "グローバルか",
        pos: "名詞・する動詞",
        meaning: "globalization",
        note: "接尾語「〜化」でXになる（例：現代化、機械化）。とびら L5-8。",
      },
      企業: { reading: "きぎょう", pos: "名詞", meaning: "enterprise; corporation" },
      成長: { reading: "せいちょう", pos: "名詞・する動詞", meaning: "growth" },
      最も: { reading: "もっとも", pos: "副詞", meaning: "most (of all)" },
      売れている: {
        reading: "うれている",
        pos: "動詞",
        meaning: "is selling (well)",
        note: "動詞「売れる」の「〜ている」。",
      },
      成功: { reading: "せいこう", pos: "名詞・する動詞", meaning: "success" },
      一方: {
        reading: "いっぽう",
        pos: "接続詞",
        meaning: "on the other hand; meanwhile",
      },
      大切: { reading: "たいせつ", pos: "形容動詞", meaning: "important; valued" },
      批判: { reading: "ひはん", pos: "名詞・する動詞", meaning: "criticism" },
      敬意: { reading: "けいい", pos: "名詞", meaning: "respect" },
      足りない: {
        reading: "たりない",
        pos: "動詞",
        meaning: "insufficient; not enough",
        note: "動詞「足りる」の否定形。",
      },
      意見: { reading: "いけん", pos: "名詞", meaning: "opinion" },
      法律上: {
        reading: "ほうりつじょう",
        pos: "名詞",
        meaning: "legally; in terms of the law",
      },
      発祥地: { reading: "はっしょうち", pos: "名詞", meaning: "place of origin; birthplace" },
      言葉: { reading: "ことば", pos: "名詞", meaning: "word; language" },
      説明しています: {
        reading: "せつめいしています",
        pos: "動詞",
        meaning: "is explaining",
      },
    },
    translations: {
      "「丸亀製麺」というチェーン店を知っていますか。":
        "Have you heard of the chain called \"Marugame Seimen\"?",
      "名前を聞くと、香川県の丸亀市にあるお店だと思うに違いありません。":
        "When you hear the name, you must think it's a shop in Marugame City in Kagawa Prefecture.",
      "しかし実は、1号店ができたのは、2000年11月、兵庫県の加古川市でした。":
        "But actually, the first store opened in November 2000, in Kakogawa City, Hyogo Prefecture.",
      "現在、香川県内に残っている丸亀製麺は、高松市に一店舗だけです。":
        "Today, the only Marugame Seimen remaining in Kagawa Prefecture is a single shop in Takamatsu City.",
      "創業したのは、トリドールの粟田貴也社長です。":
        "The founder was Awata Takaya, president of Toridoll.",
      "粟田社長は2000年に初めて丸亀市を訪れて、うどん店に並ぶ長い列で待つお客さんを見ました。":
        "In 2000, President Awata visited Marugame City for the first time and saw customers waiting in the long line at an udon shop.",
      "そこで「讃岐うどんの文化をもっと広めたい」と考えたそうです。":
        "There, it's said, he thought, \"I want to spread Sanuki udon culture more widely.\"",
      "父親が香川県坂出市の出身なので、讃岐うどんは身近な食べ物でした。":
        "Because his father was from Sakaide City in Kagawa, Sanuki udon was already a familiar food to him.",
      "ただし、「丸亀」という名前をつけた時、地元に同じ名前の会社があることは知らなかったと言われています。":
        "However, it's said that when he chose the name \"Marugame,\" he didn't know that a local company was already using the same name.",
      "丸亀製麺の一番の特徴は、店内で麺を作ることです。":
        "Marugame Seimen's biggest distinguishing feature is that they make the noodles in-store.",
      "麺は100%国産の小麦から作ります。": "The noodles are made from 100% domestic wheat.",
      "注文を受けてから茹でるので、いつも茹でたてです。":
        "Because they only boil the noodles after receiving your order, they're always freshly boiled.",
      "これはチェーン店らしくない作り方だと言えます。":
        "You could say this is a way of making them that isn't like a chain restaurant.",
      "値段も一杯300円台からと安く、便利で早いので、若者を中心に消費者から人気を集めました。":
        "The price is also cheap, starting from around 300 yen a bowl — and because it's convenient and fast, it gained popularity with consumers, especially young people.",
      "トッピングの種類も豊富で、本場の讃岐うどんに近い味を安く食べられます。":
        "The variety of toppings is also broad, and you can eat a flavor close to authentic Sanuki udon at a low price.",
      "同じ時期にできた「はなまるうどん」との競争もあり、2011年には、うどんチェーンとして初めて47都道府県すべてに出店しました。":
        "With competition from \"Hanamaru Udon,\" which was founded around the same time, by 2011 Marugame Seimen became the first udon chain to have shops in all 47 prefectures.",
      "海外にも積極的です。": "They're also active overseas.",
      "同じ2011年、ハワイのワイキキに海外1号店をオープンしました。":
        "In the same year, 2011, they opened their first overseas store in Waikiki, Hawaii.",
      "続いてタイ、インドネシアをはじめ、東南アジア各国にも広がっていきました。":
        "After that, they spread to Southeast Asian countries starting with Thailand and Indonesia.",
      "2018年には世界の店舗数が1000店以上になり、国内のうどんチェーンから、グローバル化した企業へと成長しました。":
        "By 2018 the worldwide store count passed 1,000, and it grew from a domestic udon chain into a globalized enterprise.",
      "特にハワイのワイキキ店は、世界で最も売れている店だそうです。":
        "The Waikiki store in Hawaii, in particular, is said to be the best-selling shop in the world.",
      "この成功の一方で、「丸亀」という名前を使いながら丸亀市に店がないことについては、讃岐うどん文化を大切にする人から批判の声もあります。":
        "Alongside this success, there is also criticism from people who value Sanuki udon culture — over the fact that the chain uses the name \"Marugame\" while having no store in Marugame City.",
      "「讃岐うどんへの敬意が足りない」という意見です。":
        "Their view is that \"there isn't enough respect for Sanuki udon.\"",
      "ただし、会社は「本場」や「発祥地」という言葉を使っていないので、法律上は問題ないと説明しています。":
        "However, the company explains that because they don't use words like \"authentic\" or \"birthplace,\" there is no legal problem.",
    },
    quiz: {
      cloze: [
        {
          before: "値段も一杯300円台からと",
          after: "、便利で早いので、若者を中心に消費者から人気を集めました。",
          options: ["悪く", "高く", "安く", "貧乏で"],
          answer: 2,
          explanation: "文脈は「安くて便利」。形容詞「安い」の連用形「安く」を接続に使う。",
        },
        {
          before: "トッピングの",
          after: "も豊富で、本場の讃岐うどんに近い味を安く食べられます。",
          options: ["商品", "種類", "消費", "違い"],
          answer: 1,
          explanation: "「トッピングの種類」で「バリエーション」の意味。",
        },
        {
          before: "同じ時期にできた「はなまるうどん」との",
          after: "もあり、2011年には全国に出店しました。",
          options: ["相談", "成功", "発明", "競争"],
          answer: 3,
          explanation: "他社との「競争」。似た時期に始まった二つのチェーンが張り合った。",
        },
        {
          before: "続いてタイ、インドネシア",
          after: "、東南アジア各国にも広がっていきました。",
          options: ["をもとに", "として", "をはじめ", "によって"],
          answer: 2,
          explanation: "「Nをはじめ」で「Nを代表として」。とびら L5-4。",
        },
        {
          before: "2018年には世界の店舗数が1000店",
          after: "になり、国内のうどんチェーンから成長しました。",
          options: ["以下", "以上", "以外", "未満"],
          answer: 1,
          explanation: "「1000店以上」で「1000店を含めてそれ以上」。とびら L5-5。",
        },
        {
          before: "国内のうどんチェーンから、グローバル",
          after: "した企業へと成長しました。",
          options: ["的", "性", "型", "化"],
          answer: 3,
          explanation: "接尾語「〜化」でXになる（例：現代化、機械化）。とびら L5-8。",
        },
      ],
      rearrange: [
        {
          translation: "Marugame Seimen spread to Southeast Asian countries, starting with Thailand and Indonesia.",
          chunks: ["丸亀製麺は", "タイ、インドネシアを", "はじめ", "東南アジア各国に", "広がっていきました"],
          grammarKey: "tobira-5-4",
          hint: "「Nをはじめ」を使って",
        },
        {
          translation: "This is a way of making them that isn't like a chain restaurant.",
          chunks: ["これは", "チェーン店", "らしくない", "作り方だと", "言えます"],
          grammarKey: "tobira-5-13",
          hint: "「〜らしくない」を使って",
        },
        {
          translation: "By 2018, the worldwide store count grew to over 1,000.",
          chunks: ["2018年には", "世界の店舗数が", "1000店", "以上に", "なりました"],
          grammarKey: "tobira-5-5",
          hint: "「〜以上」を使って",
        },
        {
          translation: "When you hear the name, you must think it's a store in Marugame City in Kagawa Prefecture.",
          chunks: ["名前を聞くと", "香川県の丸亀市に", "あるお店だと", "思うに", "違いありません"],
          grammarKey: "tobira-5-10",
          hint: "「〜に違いない／違いありません」を使って",
        },
      ],
      reading: [
        {
          question: "丸亀製麺の1号店は、いつ、どこにできましたか？",
          answer:
            "2000年11月に、兵庫県の加古川市にできました。香川県の丸亀市ではありません。",
          hints: ["2000年", "兵庫県", "加古川市"],
        },
        {
          question: "粟田社長が「丸亀」という名前をつけた理由は何ですか？",
          answer:
            "2000年に初めて丸亀市を訪れて、うどん店に並ぶ長い列で待つお客さんを見て、「讃岐うどんの文化をもっと広めたい」と考えたからです。",
          hints: ["丸亀市", "うどん店", "長い列", "讃岐うどん", "文化", "広めたい"],
        },
        {
          question: "丸亀製麺の特徴を三つ、記事の中から挙げてください。",
          answer:
            "①店内で麺を作ること、②100%国産の小麦から作ること、③注文を受けてから茹でるので、いつも茹でたてで食べられること、などがあります。",
          hints: ["店内", "国産", "小麦", "注文", "茹でたて"],
        },
        {
          question: "「丸亀」という名前について、どんな批判がありますか？会社はどう答えていますか？",
          answer:
            "讃岐うどん文化を大切にする人から、「讃岐うどんへの敬意が足りない」という批判があります。会社は「本場」や「発祥地」という言葉を使っていないので、法律上は問題ないと説明しています。",
          hints: ["敬意", "足りない", "本場", "発祥地", "法律上"],
        },
      ],
    },
  },
  {
    id: "nishikori-kei",
    title: "錦織圭 — 島根から世界へ",
    subtitle: "一人のテニス少年が日本を変えるまで",
    date: "2026-10-05",
    text: `「錦織圭」という選手を知っていますか。日本ではテニスと言えば、まずこの選手の名前が出るでしょう。世界ランキングで最高4位まで上がり、2014年のUSオープンでは、日本人男子として初めてグランドスラム決勝に進みました。今日は、島根県の小さな町から生まれた一人の若者の物語をご紹介します。
錦織選手は1989年、島根県の松江市で生まれました。父親からラケットをもらったのは5歳の時のことです。少年時代の錦織は、他のスポーツと違って、テニスは全然疲れないと感じていたそうです。「ラケットさえあれば、一日中打っていられた」と本人は当時のことを振り返っています。8歳で全国大会に出るようになり、周りの人達は彼を「天才」と呼ぶようになりました。
アメリカへ
13歳の時、大きな決断をします。プロを目指して、たった一人でアメリカのフロリダに引っ越したのです。当時の錦織は英語が全然話せず、生活も日本と違って何もかも新しいことだらけでした。「はじめは寝る前にホームシックで泣くこともあった」と、後に語っています。しかし、コーチや周りの選手達に少しずつ支えられ、アメリカでの生活にもだんだん慣れていきました。
2008年、18歳で出場したデルレイビーチ大会で優勝します。日本人男子選手としては、実に16年ぶりのツアー優勝でした。それからも成長は止まりません。速いサーブと正確なショットで、世界のトップ選手達と対等に戦えるようになりました。特に有名なのは、2014年のUSオープン準優勝です。錦織はグランドスラム決勝まで進み、世界中の日本人ファンに大きな感動を与えました。
「錦織効果」
錦織選手の成功のあと、日本のテニス人気は大きく変わりました。子どもがテニススクールに通うことが増え、大坂なおみ選手のような世界的な選手も生まれています。この現象は、単なる一時のブームではなかったと言えるでしょう。「僕がお世話になったコーチや家族、応援してくれた皆さんへの感謝を、次の世代に返したい」と、錦織はよくインタビューで答えています。彼のテニス物語は、まだ終わっていません。`,
    headings: ["アメリカへ", "「錦織効果」"],
    targetGrammar: [
      "tobira-3-9",  // 〜ていく／〜てくる
      "tobira-4-11", // 〜と言える(だろう／でしょう)
      "tobira-5-6",  // Nさえ〜ば
      "tobira-5-12", // Nと違って
    ],
    targetVocab: [
      "選手", "若者", "物語", "違う", "全然", "感じ", "慣れる", "寝る",
      "達", "速い", "僕", "お世話", "答える", "残る", "増える", "続く",
    ],
    annotations: {
      錦織圭: {
        reading: "にしこりけい",
        pos: "固有名詞",
        meaning: "Nishikori Kei (Japanese tennis player, b. 1989)",
      },
      錦織: {
        reading: "にしこり",
        pos: "固有名詞",
        meaning: "Nishikori (surname)",
        note: "本人の公式な読みは「にしこり」。「にしきおり」ではない。",
      },
      選手: { reading: "せんしゅ", pos: "名詞", meaning: "athlete; player" },
      日本: { reading: "にほん", pos: "固有名詞", meaning: "Japan", readingOnly: true },
      日本人: { reading: "にほんじん", pos: "名詞", meaning: "Japanese person", readingOnly: true },
      一人: {
        reading: "ひとり",
        readingOnly: true,
        pos: "名詞・副詞",
        meaning: "alone; by oneself; one person",
        note: "「一人」は「いちにん」ではなく「ひとり」と読む。",
      },
      他: {
        reading: "ほか",
        readingOnly: true,
        pos: "名詞",
        meaning: "other; else",
        note: "「他の」は「たの」ではなく「ほかの」。「た」と読むのは「他人（たにん）」「他社（たしゃ）」のような複合語の時だけ。",
      },
      後に: {
        reading: "のちに",
        readingOnly: true,
        pos: "副詞",
        meaning: "afterward; later",
        note: "「後に語る」のように「のちに」と読む。「後で／その後」は「あと」、「今後」「食後」のような複合語は「ご」。",
      },
      ランキング: { pos: "名詞", meaning: "ranking" },
      最高: {
        reading: "さいこう",
        pos: "名詞・形容動詞",
        meaning: "the highest; the best",
        note: "「最高4位」で「最高で4位まで到達した」の意味。",
      },
      決勝: { reading: "けっしょう", pos: "名詞", meaning: "the final (in a tournament)" },
      グランドスラム: { pos: "名詞", meaning: "Grand Slam (four major tennis tournaments)" },
      島根県: { reading: "しまねけん", pos: "固有名詞", meaning: "Shimane Prefecture (western Japan)" },
      松江市: { reading: "まつえし", pos: "固有名詞", meaning: "Matsue City (capital of Shimane)" },
      若者: { reading: "わかもの", pos: "名詞", meaning: "young person; youth" },
      物語: {
        reading: "ものがたり",
        pos: "名詞",
        meaning: "story; tale",
        note: "「話」より少しかしこまった書き言葉。",
      },
      父親: { reading: "ちちおや", pos: "名詞", meaning: "father" },
      ラケット: { pos: "名詞", meaning: "racket (tennis, badminton, etc.)" },
      少年時代: {
        reading: "しょうねんじだい",
        pos: "名詞",
        meaning: "boyhood; childhood (of a boy)",
      },
      と違って: {
        reading: "とちがって",
        pos: "文型",
        meaning: "unlike ~; different from ~",
        note: "「N と違って」で「N と対比して」。とびら L5-12。",
      },
      全然: {
        reading: "ぜんぜん",
        pos: "副詞",
        meaning: "(not) at all",
        note: "本来は否定と一緒に使う（例：全然疲れない）。",
      },
      疲れる: { reading: "つかれる", pos: "動詞（一段）", meaning: "to get tired" },
      感じて: {
        reading: "かんじて",
        pos: "動詞",
        meaning: "to feel; to sense (て形)",
        note: "「感じる」のて形。「感じ」は名詞形で「印象」の意味。",
      },
      さえあれば: {
        reading: "さえあれば",
        pos: "文型",
        meaning: "as long as ~ exists; if only ~",
        note: "「N さえ V-ば」で「N が V-すれば、他は要らない」。とびら L5-6。",
      },
      一日中: { reading: "いちにちじゅう", pos: "副詞", meaning: "all day long" },
      振り返って: {
        reading: "ふりかえって",
        pos: "動詞",
        meaning: "to look back; to reflect on (て形)",
      },
      全国大会: {
        reading: "ぜんこくたいかい",
        pos: "名詞",
        meaning: "national tournament",
      },
      天才: { reading: "てんさい", pos: "名詞", meaning: "genius" },
      呼ぶ: { reading: "よぶ", pos: "動詞（五段）", meaning: "to call; to name" },
      決断: {
        reading: "けつだん",
        pos: "名詞・する動詞",
        meaning: "decision (a big, decisive choice)",
      },
      目指して: {
        reading: "めざして",
        pos: "動詞",
        meaning: "aiming for; heading toward (て形)",
      },
      引っ越した: {
        reading: "ひっこした",
        pos: "動詞",
        meaning: "to move (residence) (past)",
      },
      生活: { reading: "せいかつ", pos: "名詞・する動詞", meaning: "life; daily living" },
      何もかも: {
        reading: "なにもかも",
        pos: "副詞",
        meaning: "everything; every single thing",
      },
      寝る: { reading: "ねる", pos: "動詞（一段）", meaning: "to sleep; to go to bed" },
      ホームシック: { pos: "名詞", meaning: "homesickness" },
      語って: {
        reading: "かたって",
        pos: "動詞",
        meaning: "to speak of; to relate (て形)",
      },
      コーチ: { pos: "名詞", meaning: "coach" },
      達: {
        reading: "たち",
        pos: "接尾辞",
        meaning: "plural suffix for people",
        note: "「選手達」＝ athletes / players (plural)。",
      },
      支えられ: {
        reading: "ささえられ",
        pos: "動詞",
        meaning: "to be supported (受け身)",
      },
      慣れていきました: {
        reading: "なれていきました",
        pos: "動詞",
        meaning: "gradually got used to",
        note: "「V-て いく」で「〜し続けて変化していく」。とびら L3-9。",
      },
      出場: {
        reading: "しゅつじょう",
        pos: "名詞・する動詞",
        meaning: "participation (in a tournament)",
      },
      優勝: { reading: "ゆうしょう", pos: "名詞・する動詞", meaning: "winning the championship" },
      実に: {
        reading: "じつに",
        pos: "副詞",
        meaning: "really; in fact; indeed",
        note: "驚きや強調を表す副詞。",
      },
      ぶり: {
        pos: "接尾辞",
        meaning: "for the first time in ~",
        note: "「16年ぶり」＝ for the first time in 16 years.",
      },
      ツアー: { pos: "名詞", meaning: "(professional) tour" },
      成長: { reading: "せいちょう", pos: "名詞・する動詞", meaning: "growth" },
      止まりません: {
        reading: "とまりません",
        pos: "動詞",
        meaning: "does not stop (丁寧・否定)",
      },
      速い: { reading: "はやい", pos: "形容詞", meaning: "fast; quick" },
      正確: { reading: "せいかく", pos: "名詞・形容動詞", meaning: "accurate; precise" },
      ショット: { pos: "名詞", meaning: "shot (tennis stroke)" },
      対等: {
        reading: "たいとう",
        pos: "名詞・形容動詞",
        meaning: "on equal terms; evenly matched",
      },
      準優勝: {
        reading: "じゅんゆうしょう",
        pos: "名詞・する動詞",
        meaning: "second place; runner-up",
      },
      感動: { reading: "かんどう", pos: "名詞・する動詞", meaning: "deep emotion; being moved" },
      与えました: {
        reading: "あたえました",
        pos: "動詞",
        meaning: "gave (something abstract, like emotion) (past)",
      },
      効果: { reading: "こうか", pos: "名詞", meaning: "effect; impact" },
      通う: { reading: "かよう", pos: "動詞（五段）", meaning: "to attend; to commute" },
      増え: {
        reading: "ふえ",
        pos: "動詞",
        meaning: "to increase (連用形)",
      },
      現象: { reading: "げんしょう", pos: "名詞", meaning: "phenomenon" },
      単なる: {
        reading: "たんなる",
        pos: "連体詞",
        meaning: "mere; nothing but",
        note: "後ろに名詞が来て「単に〜だけ」の意味。",
      },
      一時: {
        reading: "いちじ",
        pos: "名詞",
        meaning: "a moment; a temporary period",
      },
      ブーム: { pos: "名詞", meaning: "boom; fad" },
      と言えるでしょう: {
        reading: "といえるでしょう",
        pos: "文型",
        meaning: "it can (probably) be said that ~",
        note: "「S と言えるだろう／でしょう」で控えめな断定。とびら L4-11。",
      },
      僕: {
        reading: "ぼく",
        pos: "代名詞",
        meaning: "I (male, casual)",
        note: "男性が自分を指す口語。「私」より砕けた響き。",
      },
      お世話になった: {
        reading: "おせわになった",
        pos: "文型",
        meaning: "have been in someone's care",
        note: "「お世話になる」は感謝を伝える定型表現。",
      },
      感謝: { reading: "かんしゃ", pos: "名詞・する動詞", meaning: "gratitude; thanks" },
      世代: { reading: "せだい", pos: "名詞", meaning: "generation" },
      返したい: {
        reading: "かえしたい",
        pos: "動詞",
        meaning: "want to return (favor, gratitude)",
      },
      応援: {
        reading: "おうえん",
        pos: "名詞・する動詞",
        meaning: "cheering on; supporting",
      },
      皆さん: { reading: "みなさん", pos: "名詞", meaning: "everyone (polite)" },
      答えて: { reading: "こたえて", pos: "動詞", meaning: "to answer; to reply (て形)" },
      インタビュー: { pos: "名詞", meaning: "interview" },
    },
    translations: {
      "「錦織圭」という選手を知っていますか。":
        "Do you know a player named \"Nishikori Kei\"?",
      "日本ではテニスと言えば、まずこの選手の名前が出るでしょう。":
        "In Japan, when it comes to tennis, this player's name is the first that comes up.",
      "世界ランキングで最高4位まで上がり、2014年のUSオープンでは、日本人男子として初めてグランドスラム決勝に進みました。":
        "He climbed as high as 4th in the world rankings, and at the 2014 US Open he became the first Japanese man to reach a Grand Slam final.",
      "今日は、島根県の小さな町から生まれた一人の若者の物語をご紹介します。":
        "Today I'd like to introduce the story of one young man born in a small town in Shimane Prefecture.",
      "錦織選手は1989年、島根県の松江市で生まれました。":
        "Nishikori was born in 1989, in Matsue City in Shimane Prefecture.",
      "父親からラケットをもらったのは5歳の時のことです。":
        "It was when he was five that he received a racket from his father.",
      "少年時代の錦織は、他のスポーツと違って、テニスは全然疲れないと感じていたそうです。":
        "As a boy, Nishikori reportedly felt that, unlike other sports, tennis didn't tire him out at all.",
      "「ラケットさえあれば、一日中打っていられた」と本人は当時のことを振り返っています。":
        "\"As long as I had a racket, I could keep hitting all day,\" he says, looking back on those years.",
      "8歳で全国大会に出るようになり、周りの人達は彼を「天才」と呼ぶようになりました。":
        "By age eight he was competing in national tournaments, and the people around him started calling him \"a genius.\"",
      "13歳の時、大きな決断をします。":
        "At thirteen, he made a big decision.",
      "プロを目指して、たった一人でアメリカのフロリダに引っ越したのです。":
        "He moved, all alone, to Florida in the United States, aiming to become a pro.",
      "当時の錦織は英語が全然話せず、生活も日本と違って何もかも新しいことだらけでした。":
        "At the time Nishikori couldn't speak English at all, and life was, unlike in Japan, full of new things all around.",
      "「はじめは寝る前にホームシックで泣くこともあった」と、後に語っています。":
        "\"At first there were nights when I cried from homesickness before falling asleep,\" he later said.",
      "しかし、コーチや周りの選手達に少しずつ支えられ、アメリカでの生活にもだんだん慣れていきました。":
        "But, supported little by little by his coaches and the other players around him, he gradually got used to life in America.",
      "2008年、18歳で出場したデルレイビーチ大会で優勝します。":
        "In 2008, at eighteen, he won the Delray Beach tournament he entered.",
      "日本人男子選手としては、実に16年ぶりのツアー優勝でした。":
        "For a Japanese male player, it was truly the first tour win in 16 years.",
      "それからも成長は止まりません。":
        "His growth did not stop there.",
      "速いサーブと正確なショットで、世界のトップ選手達と対等に戦えるようになりました。":
        "With a fast serve and accurate shots, he became able to compete on equal terms with the world's top players.",
      "特に有名なのは、2014年のUSオープン準優勝です。":
        "The most famous moment is his runner-up finish at the 2014 US Open.",
      "錦織はグランドスラム決勝まで進み、世界中の日本人ファンに大きな感動を与えました。":
        "Nishikori advanced all the way to a Grand Slam final and gave Japanese fans around the world a huge emotional lift.",
      "錦織選手の成功のあと、日本のテニス人気は大きく変わりました。":
        "After Nishikori's success, tennis's popularity in Japan changed dramatically.",
      "子どもがテニススクールに通うことが増え、大坂なおみ選手のような世界的な選手も生まれています。":
        "More children have started attending tennis schools, and world-class players like Osaka Naomi have emerged as well.",
      "この現象は、単なる一時のブームではなかったと言えるでしょう。":
        "It's probably fair to say that this phenomenon was more than just a temporary fad.",
      "「僕がお世話になったコーチや家族、応援してくれた皆さんへの感謝を、次の世代に返したい」と、錦織はよくインタビューで答えています。":
        "\"I want to return the gratitude I owe to the coaches and family who took care of me, and to everyone who cheered me on, to the next generation,\" Nishikori often says in interviews.",
      "彼のテニス物語は、まだ終わっていません。":
        "His tennis story is not over yet.",
    },
    quiz: {
      cloze: [
        {
          before: "少年時代の錦織は、他のスポーツと違って、テニスは",
          after: "疲れないと感じていたそうです。",
          options: ["少し", "全然", "大変", "もう"],
          answer: 1,
          explanation:
            "「全然〜ない」は「まったく〜ない」。「他のスポーツと違って」との対比で否定を強調する副詞が入る。",
        },
        {
          before: "「ラケット",
          after: "あれば、一日中打っていられた」と本人は振り返っています。",
          options: ["だけ", "まで", "さえ", "ほど"],
          answer: 2,
          explanation:
            "「N さえ V-ば」で「N があれば十分」を表す。とびら L5-6 の文型。",
        },
        {
          before: "13歳の時、プロを目指して、たった一人でアメリカのフロリダに",
          after: "のです。",
          options: ["帰った", "戻った", "移した", "引っ越した"],
          answer: 3,
          explanation:
            "住む場所を変えて移動することは「引っ越す」。「帰る」は元の場所へ戻ることなので合わない。",
        },
        {
          before: "コーチや周りの選手達に少しずつ支えられ、アメリカでの生活にもだんだん",
          after: "いきました。",
          options: ["疲れて", "慣れて", "忘れて", "分かって"],
          answer: 1,
          explanation:
            "「〜に慣れる」＝新しい環境に馴染む。「V-ていく」（とびら L3-9）と組み合わせて「だんだん慣れていく」。",
        },
        {
          before: "この現象は、単なる一時のブームではなかったと",
          after: "でしょう。",
          options: ["言った", "言える", "言われた", "見える"],
          answer: 1,
          explanation:
            "「S と言えるだろう／でしょう」（とびら L4-11）＝ 控えめに「〜と言うことができる」と結論づける。",
        },
        {
          before: "「僕が",
          after: "なったコーチや家族への感謝を、次の世代に返したい」。",
          options: ["ご迷惑に", "大切に", "元気に", "お世話に"],
          answer: 3,
          explanation:
            "「お世話になる」は「世話をしてもらう」＝感謝を伝える定型表現。",
        },
      ],
      reading: [
        {
          question: "少年時代の錦織は、テニスに対してどんな感じを持っていましたか。",
          answer:
            "他のスポーツと違って、テニスは全然疲れないと感じていた。ラケットさえあれば一日中打っていられたと本人が振り返っている。",
          hints: ["違って", "全然", "疲れる", "ラケット", "一日中", "感じる"],
        },
        {
          question: "錦織は13歳の時にどんな決断をしましたか。それはどうしてですか。",
          answer:
            "プロ選手を目指して、たった一人でアメリカのフロリダに引っ越すという決断をした。日本にいるより、本場で練習した方が成長できると考えたから。",
          hints: ["プロ", "目指す", "一人", "フロリダ", "引っ越す", "決断"],
        },
        {
          question: "アメリカに引っ越したばかりの錦織は、どんな困ったことがありましたか。",
          answer:
            "英語が全然話せず、生活も日本と違って何もかも新しいことだらけだった。はじめは寝る前にホームシックで泣くこともあったと語っている。",
          hints: ["英語", "全然", "生活", "違って", "寝る", "ホームシック"],
        },
        {
          question: "2014年のUSオープンで、錦織はどんな結果を残しましたか。",
          answer:
            "グランドスラム決勝まで進み、日本人男子として初めてグランドスラムの決勝に進出した。準優勝という結果を残し、世界中の日本人ファンに大きな感動を与えた。",
          hints: ["決勝", "日本人男子", "準優勝", "ファン", "感動"],
        },
        {
          question: "「錦織効果」とは、どんな現象のことを言っていますか。",
          answer:
            "錦織の成功のあと、日本のテニス人気が大きく変わり、テニススクールに通う子どもが増え、大坂なおみ選手のような世界的な選手も生まれるようになった、という現象のこと。単なる一時のブームではなかったと言える。",
          hints: ["成功", "人気", "テニススクール", "通う", "増える", "世界的", "現象"],
        },
      ],
      rearrange: [
        {
          translation: "As long as I had a racket, I could keep hitting all day.",
          chunks: ["ラケット", "さえ", "あれば", "一日中", "打って", "いられた"],
          grammarKey: "tobira-5-6",
        },
        {
          translation: "Unlike other sports, tennis did not tire him at all.",
          chunks: [
            "他の", "スポーツ", "と", "違って", "テニス", "は", "全然", "疲れなかった",
          ],
          grammarKey: "tobira-5-12",
        },
        {
          translation: "He gradually got used to life in America.",
          chunks: ["アメリカ", "での", "生活", "に", "だんだん", "慣れて", "いった"],
          grammarKey: "tobira-3-9",
        },
        {
          translation: "It can be said that his success was not just a temporary boom.",
          chunks: [
            "彼の", "成功", "は", "単なる", "一時", "の", "ブーム",
            "では", "なかった", "と", "言える", "でしょう",
          ],
          grammarKey: "tobira-4-11",
        },
      ],
    },
  },
  {
    id: "ramen-ichibanboshi",
    title: "一人でも入りやすいラーメン屋「一番星」",
    subtitle: "カウンター席のひみつ",
    date: "2026-09-30",
    text: `レポーター：今日は、ラーメンに詳しい岩上さんと一緒に、最近話題になっているユニークなラーメン屋さんに行ってみようと思います。岩上さん、よろしくお願いします。
岩上：今回紹介したいラーメン店はこちらの「一番星」です。では、早速入ってみましょう。
（ガラガラガラ）
岩上：まず最初に、この機械にお金を入れて、食券を買います。

レポーター：おや？カウンターのそれぞれの席の両脇に仕切りがあって、前にはのれんがありますね。
岩上：そうなんですよ。この仕切りは、お客さんにラーメンの味に集中してもらうために作ってあります。このカウンター席に座ると、両脇も前も見えませんからね。
レポーター：なるほど。
岩上：あと、このシステムがあるため、女性のお客さんも多いんです。
レポーター：ああ、一人ではラーメン屋さんに入りにくいと感じる女性は多いですからね。
岩上：そのとおりです。

岩上：それから、このお店のラーメンのスープはトンコツ味なんですが、はい、オーダー用紙と鉛筆です。
レポーター：ん？このオーダー用紙に自分で書いて、注文するんですか？
岩上：そうです。自分の食べたい味になるように、味を選ぶんです。オーダー用紙に書いてある項目にマルをしてください。
レポーター：へえ。じゃ、わたしは、スープはこってり、麺はかために選びます。

収録後のおしゃべり
ユウイチ：このラーメン屋さんは、実は日本に本当にあるんです。
ナオミ：知っています。私、行ったことがあります。
ユウイチ：僕も行ったことがあるので、このストーリーを書いてみたんですけど、別に二人一緒に行ったわけじゃないんですよね。
ナオミ：でも、どう思いました？私はちょっと変だなと思ったんですけど。
ユウイチ：僕もちょっと変だなと思ったんですけど、ダイアログで「一人ではラーメン屋さんに入りにくいと感じる女性は多い」と言っていたので、女性にとっては嬉しいシステムなのかなと思いました。

ナオミ：一人でラーメン屋さんに行く人にはいいのかもしれないですね。
ユウイチ：ちなみに、お二人は一人では入りにくいお店がありますか？
ナオミ：スターバックスとかも、一人でいるのはあまり好きじゃないですね。一人だと、どこでも入りにくいです。でも、たしかに、ラーメン屋さんは一人では絶対に行けませんね。
ジェシー：ああ、そうですね。その気持ち、わかります。あと、男性のお客さんばっかりだと、ちょっと入りにくいですよね。
ナオミ：そうですよね。
ユウイチ：では、リスナーの皆さんが住んでいる町の近くには、変わったお店はありますか？あったら、ぜひ教えてください。`,
    practiceTranslations: {
      "自分の食べたい味になるように、味を選ぶんです。":
        "You choose your flavor so that the ramen turns out just the way you want it.",
      "今日は、ラーメンに詳しい岩上さんと一緒に、最近話題になっているユニークなラーメン屋さんに行ってみようと思います。":
        "Today, together with Mr. Iwagami, who knows a lot about ramen, I'm going to visit a unique ramen shop that's been getting a lot of buzz lately.",
      "あと、男性のお客さんばっかりだと、ちょっと入りにくいですよね。":
        "Also, if it's nothing but male customers, it's a little hard to go in, isn't it?",
      "この仕切りは、お客さんにラーメンの味に集中してもらうために作ってあります。":
        "These dividers are made so that customers can focus on the taste of the ramen.",
      "僕も行ったことがあるので、このストーリーを書いてみたんですけど、別に二人一緒に行ったわけじゃないんですよね。":
        "I've been there too, so I wrote this story, but it's not like the two of us went there together or anything.",
      "まず最初に、この機械にお金を入れて、食券を買います。":
        "First of all, you put money into this machine and buy a meal ticket.",
      "でも、たしかに、ラーメン屋さんは一人では絶対に行けませんね。":
        "But it's true—I could never go to a ramen shop by myself.",
      "あと、このシステムがあるため、女性のお客さんも多いんです。":
        "Also, because of this system, there are a lot of female customers too.",
    },
    translationPractice: [
      "自分の食べたい味になるように、味を選ぶんです。",
      "今日は、ラーメンに詳しい岩上さんと一緒に、最近話題になっているユニークなラーメン屋さんに行ってみようと思います。",
      "あと、男性のお客さんばっかりだと、ちょっと入りにくいですよね。",
      "この仕切りは、お客さんにラーメンの味に集中してもらうために作ってあります。",
      "僕も行ったことがあるので、このストーリーを書いてみたんですけど、別に二人一緒に行ったわけじゃないんですよね。",
      "まず最初に、この機械にお金を入れて、食券を買います。",
      "でも、たしかに、ラーメン屋さんは一人では絶対に行けませんね。",
      "あと、このシステムがあるため、女性のお客さんも多いんです。",
    ],
    headings: ["収録後のおしゃべり"],
    annotations: {
      詳しい: {
        reading: "くわしい",
        pos: "形容詞",
        meaning: "knowledgeable (about); detailed",
        note: "「〜に詳しい」で「〜についてよく知っている」。",
      },
      間: {
        reading: "あいだ",
        readingOnly: true,
        pos: "名詞",
        meaning: "space between; interval",
        note: "「AとBの間」で「AとBの間にある空間・時間」。「ま」ではなく「あいだ」。",
      },
      形: {
        reading: "けい",
        readingOnly: true,
        pos: "名詞（接尾辞的）",
        meaning: "form (grammatical)",
        note: "文法用語の「〜形」は「がた」ではなく「けい」と読む（ます形、て形、辞書形など）。",
      },
      話題: {
        reading: "わだい",
        pos: "名詞",
        meaning: "topic; hot topic",
        note: "「話題になる」で「みんなの間で話される・有名になる」。",
      },
      ユニーク: { pos: "形容動詞", meaning: "unique" },
      一番星: {
        reading: "いちばんぼし",
        readingOnly: true,
        pos: "固有名詞",
        meaning: "\"Ichibanboshi\" (fictional ramen shop name in this dialogue)",
      },
      岩上: {
        reading: "いわがみ",
        readingOnly: true,
        pos: "固有名詞",
        meaning: "Iwagami (surname)",
      },
      日本: {
        reading: "にほん",
        readingOnly: true,
        pos: "固有名詞",
        meaning: "Japan",
      },
      一人: {
        reading: "ひとり",
        readingOnly: true,
        pos: "名詞・副詞",
        meaning: "alone; by oneself; one person",
        note: "「一人」は「いちにん」ではなく「ひとり」と読む（一人暮らし、一人で、など）。",
      },
      二人: {
        reading: "ふたり",
        readingOnly: true,
        pos: "名詞",
        meaning: "two people; the two of them",
        note: "「二人」は「ににん」ではなく「ふたり」と読む。",
      },
      味: {
        reading: "あじ",
        readingOnly: true,
        pos: "名詞",
        meaning: "taste; flavor",
      },
      行っ: {
        reading: "いっ",
        readingOnly: true,
        pos: "動詞",
        meaning: "to go (て／た-form stem of 行く)",
        note: "「行く」の連用形。「行う（おこなう）」と漢字が同じで紛らわしいので読みを固定。",
      },
      早速: {
        reading: "さっそく",
        pos: "副詞",
        meaning: "right away; at once",
      },
      機械: { reading: "きかい", pos: "名詞", meaning: "machine" },
      食券: {
        reading: "しょっけん",
        pos: "名詞",
        meaning: "meal ticket",
        note: "券売機（食券を売る機械）でお金を入れて先に買う券。ラーメン屋や定食屋でよく使われる。",
      },
      両脇: { reading: "りょうわき", pos: "名詞", meaning: "both sides" },
      仕切り: {
        reading: "しきり",
        pos: "名詞",
        meaning: "partition; divider",
        note: "席と席の間を分けるための板や壁。",
      },
      のれん: {
        pos: "名詞",
        meaning: "noren (a short split curtain hung in a doorway)",
      },
      集中して: {
        reading: "しゅうちゅうして",
        pos: "動詞（する）",
        meaning: "to focus; to concentrate (て形)",
      },
      システム: { pos: "名詞", meaning: "system" },
      入りにくい: {
        reading: "はいりにくい",
        pos: "動詞＋形容詞",
        meaning: "hard to enter",
        note: "「V-ます形＋にくい」で「〜するのが難しい」。反対は「〜やすい」。",
      },
      トンコツ: {
        pos: "名詞",
        meaning: "tonkotsu (pork-bone ramen broth)",
      },
      オーダー用紙: {
        reading: "オーダーようし",
        pos: "名詞",
        meaning: "order form",
      },
      項目: { reading: "こうもく", pos: "名詞", meaning: "item (on a list); entry" },
      マルをして: {
        reading: "マルをして",
        pos: "動詞句",
        meaning: "to circle (an option) (て形)",
        note: "「マル（丸）をする」で「選んだものに○の印をつける」。",
      },
      こってり: {
        pos: "副詞・形容動詞",
        meaning: "rich and heavy (flavor)",
        note: "反対は「あっさり」（さっぱりした味）。",
      },
      かため: {
        pos: "名詞・形容動詞",
        meaning: "on the firmer side (noodles); al dente",
        note: "反対は「やわらかめ」。",
      },
      わけ: {
        pos: "文型",
        meaning: "it's not (particularly) that ~; that doesn't mean ~",
        note: "「〜わけじゃない」で「〜という理由ではない」。とびら L7-15。",
      },
      変だ: {
        reading: "へんだ",
        pos: "形容動詞",
        meaning: "strange; odd",
      },
      ダイアログ: { pos: "名詞", meaning: "dialogue (a scripted conversation)" },
      たしかに: {
        pos: "副詞",
        meaning: "indeed; certainly",
        note: "相手の意見に一部同意する時に使う。",
      },
      絶対に: {
        reading: "ぜったいに",
        pos: "副詞",
        meaning: "absolutely; definitely",
      },
      ばっかり: {
        pos: "副助詞",
        meaning: "nothing but; only",
        note: "「ばかり」の話し言葉。「男性客ばっかり」で「男性客しかいない」というニュアンス。とびら L6-9。",
      },
      気持ち: { reading: "きもち", pos: "名詞", meaning: "feeling" },
      リスナー: { pos: "名詞", meaning: "listener" },
      ちなみに: {
        pos: "副詞",
        meaning: "by the way; incidentally",
      },
    },
    quiz: {
      cloze: [
        {
          before: "カウンターの両脇には",
          after: "があって、お客さんはラーメンの味に集中できます。",
          options: ["のれん", "食券", "仕切り", "項目"],
          answer: 2,
          explanation: "席と席の間を分ける板を「仕切り」と言います。",
        },
        {
          before: "お店に入ったら、まず機械にお金を入れて",
          after: "を買います。",
          options: ["食券", "オーダー用紙", "項目", "のれん"],
          answer: 0,
          explanation: "「食券」は先に買っておく食事のチケットのことです。",
        },
        {
          before: "自分の食べたい味になるように、",
          after: "に書いてある項目にマルをします。",
          options: ["食券", "レシート", "のれん", "オーダー用紙"],
          answer: 3,
          explanation: "「オーダー用紙」に自分で書き込んで注文するシステムです。",
        },
        {
          before: "レポーターが選んだスープの味は、",
          after: "でした。",
          options: ["さっぱり", "こってり", "あっさり", "ぴったり"],
          answer: 1,
          explanation: "「こってり」は味が濃くて重いこと。反対は「あっさり」。",
        },
        {
          before: "僕も行ったことがあるけど、二人一緒に行った",
          after: "じゃないんですよね。",
          options: ["はず", "つもり", "ため", "わけ"],
          answer: 3,
          explanation: "「〜わけじゃない」＝「〜という理由ではない」。とびら L7-15。",
        },
        {
          before: "男性のお客さん",
          after: "だと、ちょっと入りにくいですよね。",
          options: ["ばっかり", "だけ", "しか", "さえ"],
          answer: 0,
          explanation: "「ばっかり」は「ばかり」のくだけた言い方。とびら L6-9。",
        },
        {
          before: "一人だと、どこでも",
          after: "です。",
          options: ["入りやすい", "はいれる", "入りにくい", "入らない"],
          answer: 2,
          explanation: "「V-ます形＋にくい」＝「〜するのが難しい」。",
        },
        {
          before: "ナオミは一人でいるのが好きじゃないと言いましたが、",
          after: "、ラーメン屋さんは一人では絶対に行けませんね。",
          options: ["もし", "たしかに", "なぜなら", "つまり"],
          answer: 1,
          explanation: "「たしかに」は相手の意見に一部同意する時の言葉です。",
        },
      ],
      reading: [
        {
          question: "「一番星」のカウンター席には、どんな工夫がありますか。",
          answer:
            "カウンター席の両脇には仕切りがあり、前にはのれんが下がっている。これによって、両脇も前も見えないようになっている。",
          hints: ["カウンター席", "両脇", "仕切り", "のれん", "見えない"],
        },
        {
          question: "この仕切りがあることで、どんな良いことがありますか。",
          answer:
            "お客さんがラーメンの味に集中できることと、一人でも入りやすくなるので、女性のお客さんが多くなることが良い点として挙げられている。",
          hints: ["集中", "一人", "入りにくい", "女性", "お客さん"],
        },
        {
          question: "このお店では、お客さんはどうやって注文しますか。",
          answer:
            "オーダー用紙と鉛筆を受け取り、自分の食べたい味になるように、用紙に書いてある項目に自分でマルをつけて注文する。",
          hints: ["オーダー用紙", "鉛筆", "項目", "マルをする", "自分で"],
        },
        {
          question: "ユウイチとナオミは、このラーメン屋さんについてどう思いましたか。",
          answer:
            "二人とも、少し変わっているなと思った。しかし、一人ではラーメン屋さんに入りにくいと感じる女性にとっては、嬉しいシステムなのかもしれないと話している。",
          hints: ["変だ", "一人", "入りにくい", "女性", "システム"],
        },
        {
          question:
            "ナオミは、一人では入りにくいお店として何を挙げていますか。それはなぜですか。",
          answer:
            "スターバックスを挙げている。一人でいるのがあまり好きではなく、どこでも一人では入りにくいと感じるから。ただし、ラーメン屋さんは特に、一人では絶対に行けないと言っている。",
          hints: ["スターバックス", "一人", "好きじゃない", "入りにくい", "絶対に"],
        },
      ],
    },
  },
  {
    id: "kamakura-jidai",
    title: "鎌倉時代 — 武士がつくった日本",
    subtitle: "幕府の誕生から、今に残る町まで",
    date: "2026-10-21",
    text: `「いい国つくろう鎌倉幕府」という言葉を知っていますか。日本人なら、学校で一度は聞いたことがあるでしょう。鎌倉時代は、それまでと違って、武士が初めて政治の中心になった時代です。
12世紀の終わり、源頼朝は鎌倉に幕府を作りました。鎌倉は山と海に囲まれていて、敵が入りにくい町です。武士達にとって、守りやすい場所だったに違いありません。ところが、頼朝が亡くなった後、政治を動かしていたのは、頼朝の妻の家族である北条氏の方でした。北条氏は、武士の習慣をもとにして、新しい法律を作りました。
1274年と1281年には、モンゴルの軍隊が日本を攻撃しました。特に二回目は、大きな台風で多くの船が沈み、人々はこの風を「神風」と呼びました。戦いには勝ちましたが、武士達は新しい土地をもらえず、幕府に不満を持つ人が増えていきました。そして1333年、鎌倉幕府はついに終わりました。
この時代には、法然をはじめ、多くのお坊さんが新しい仏教を伝えました。法然は、「南無阿弥陀仏」という六文字さえ言えば、誰でも助けてもらえると教えました。また、『平家物語』もこの時代の物語で、2022年にはアニメ化もされました。
今の鎌倉には、高さ約11メートルの大仏があり、500年以上前から、暑い日も寒い日も外に座っています。鎌倉には1年に1000万人以上の観光客が来て、1日あたり3万人近くになります。昔の建物や道が今も残る町を、友達と一緒に歩いてみるのも楽しいでしょう。`,
    targetGrammar: [
      "tobira-5-1",  // Number+Counter当たり
      "tobira-5-2",  // SentenceのはXの方だ
      "tobira-5-3",  // Number+Counterは (at least)
      "tobira-5-4",  // Nをはじめ
      "tobira-5-5",  // 〜以上／〜以下
      "tobira-5-6",  // Nさえ〜ば
      "tobira-5-7",  // ついに
      "tobira-5-8",  // {N/no-Adj}化(する)
      "tobira-5-9",  // ところが
      "tobira-5-10", // 〜に違いない
      "tobira-5-11", // 〜をもとに(して)
      "tobira-5-12", // Nと違って (review)
    ],
    targetVocab: [
      "呼ぶ", "暑い", "文字", "入る", "多い", "座る", "楽しい", "達",
      "違う", "一緒", "残る", "建物", "増える", "物語", "以上", "約", "化",
    ],
    annotations: {
      日本: { reading: "にほん", pos: "固有名詞", meaning: "Japan", readingOnly: true },
      日本人: { reading: "にほんじん", pos: "名詞", meaning: "Japanese person", readingOnly: true },
      万人: { reading: "まんにん", pos: "名詞", meaning: "ten thousand people", readingOnly: true },
      頼朝: { reading: "よりとも", pos: "固有名詞", meaning: "Yoritomo", readingOnly: true },
      後: {
        reading: "あと",
        readingOnly: true,
        pos: "名詞",
        meaning: "after; later",
        note: "「V-た後」は「あと」。「のち」は書き言葉で、「その後（ご）」は「ご」。",
      },
      お坊さん: { reading: "おぼうさん", pos: "名詞", meaning: "Buddhist monk (polite)", readingOnly: true },
      鎌倉: {
        reading: "かまくら",
        pos: "固有名詞",
        meaning: "Kamakura (city south of Tokyo)",
      },
      幕府: {
        reading: "ばくふ",
        pos: "名詞",
        meaning: "shogunate; samurai government",
        note: "武士のトップ（将軍）を中心とした政府。鎌倉・室町・江戸の三つがある。",
      },
      一度は: {
        reading: "いちどは",
        pos: "文型",
        meaning: "at least once",
        note: "「数＋助数詞＋は」で「少なくとも」。とびら L5-3。例：一日に二時間は勉強する。",
      },
      と違って: {
        reading: "とちがって",
        pos: "文型",
        meaning: "unlike ~; different from ~",
        note: "「N と違って」で「N と比べて、違う点がある」。とびら L5-12。",
      },
      武士: {
        reading: "ぶし",
        pos: "名詞",
        meaning: "samurai; warrior",
        note: "「侍（さむらい）」とほぼ同じ意味。",
      },
      政治: { reading: "せいじ", pos: "名詞", meaning: "politics; government" },
      中心: { reading: "ちゅうしん", pos: "名詞", meaning: "center; core" },
      源頼朝: {
        reading: "みなもとのよりとも",
        pos: "固有名詞",
        meaning: "Minamoto no Yoritomo (1147–1199), founder of the Kamakura shogunate",
      },
      世紀: {
        reading: "せいき",
        pos: "名詞",
        meaning: "century",
        note: "「12世紀」は1101年〜1200年。",
      },
      囲まれて: {
        reading: "かこまれて",
        pos: "動詞",
        meaning: "being surrounded (受け身・て形)",
        note: "「A は B に囲まれている」で「A のまわりに B がある」。",
      },
      敵: { reading: "てき", pos: "名詞", meaning: "enemy" },
      入りにくい: {
        reading: "はいりにくい",
        pos: "形容詞",
        meaning: "hard to get into",
        note: "「V-masu＋にくい」で「〜するのが難しい」。反対は「入りやすい」。",
      },
      達: {
        reading: "たち",
        pos: "接尾辞",
        meaning: "plural suffix for people",
        note: "「武士達」「私達」。ひらがなで「たち」と書くことも多い。",
      },
      守りやすい: {
        reading: "まもりやすい",
        pos: "形容詞",
        meaning: "easy to defend",
        note: "「V-masu＋やすい」で「〜するのが簡単」。",
      },
      違いありません: {
        reading: "ちがいありません",
        pos: "文型",
        meaning: "must be ~; there is no doubt that ~",
        note: "「〜に違いない」の丁寧形。話す人が強く確信していることを表す。とびら L5-10。",
      },
      ところが: {
        reading: "ところが",
        pos: "接続詞",
        meaning: "however; but (contrary to expectation)",
        note: "前の文から予想されることと違う結果が来る時に使う。とびら L5-9。",
      },
      動かして: {
        reading: "うごかして",
        pos: "動詞",
        meaning: "moving; running; controlling (て形)",
        note: "「動かす」は他動詞（何かを動かす）。自動詞は「動く」。",
      },
      妻: { reading: "つま", pos: "名詞", meaning: "wife" },
      北条氏: {
        reading: "ほうじょうし",
        pos: "固有名詞",
        meaning: "the Hōjō clan",
        note: "「氏（し）」は「〜家」という意味。",
      },
      の方でした: {
        reading: "のほうでした",
        pos: "文型",
        meaning: "it was (X), rather than (the other)",
        note: "「S のは X の方だ」で「（予想と違って）S するのは X だ」と強調する。とびら L5-2。",
      },
      習慣: { reading: "しゅうかん", pos: "名詞", meaning: "custom; habit" },
      をもとに: {
        reading: "をもとに",
        pos: "文型",
        meaning: "based on ~",
        note: "「N をもとに(して)」で「N を材料にして」。とびら L5-11。",
      },
      法律: { reading: "ほうりつ", pos: "名詞", meaning: "law" },
      軍隊: { reading: "ぐんたい", pos: "名詞", meaning: "army; military" },
      攻撃: {
        reading: "こうげき",
        pos: "名詞・する動詞",
        meaning: "attack",
        note: "「〜を攻撃する」。反対は「守る」。",
      },
      台風: { reading: "たいふう", pos: "名詞", meaning: "typhoon" },
      沈み: {
        reading: "しずみ",
        pos: "動詞",
        meaning: "to sink (連用形)",
        note: "「沈む」は水の中に下りていくこと。反対は「浮かぶ」。",
      },
      神風: {
        reading: "かみかぜ",
        pos: "名詞",
        meaning: "\"divine wind\"",
        note: "「神様が日本を守るために吹かせた風」という意味。",
      },
      呼ぶ: { reading: "よぶ", pos: "動詞（五段）", meaning: "to call; to name" },
      土地: { reading: "とち", pos: "名詞", meaning: "land; plot of land" },
      不満: {
        reading: "ふまん",
        pos: "名詞・形容動詞",
        meaning: "dissatisfaction; complaint",
        note: "「〜に不満を持つ」で「〜をよくないと思っている」。",
      },
      増え: {
        reading: "ふえ",
        pos: "動詞",
        meaning: "to increase (連用形)",
        note: "「増えていく」で「だんだん多くなる」。",
      },
      ついに: {
        reading: "ついに",
        pos: "副詞",
        meaning: "at last; finally; in the end",
        note: "長い時間や過程の後で、ある結果になる。とびら L5-7。",
      },
      をはじめ: {
        reading: "をはじめ",
        pos: "文型",
        meaning: "starting with ~; including ~",
        note: "「N をはじめ」で「N を代表として、他にも」。とびら L5-4。",
      },
      法然: { reading: "ほうねん", pos: "固有名詞", meaning: "Hōnen (1133–1212), Buddhist monk" },
      仏教: { reading: "ぶっきょう", pos: "名詞", meaning: "Buddhism" },
      伝えました: {
        reading: "つたえました",
        pos: "動詞",
        meaning: "spread; passed on (past)",
      },
      南無阿弥陀仏: {
        reading: "なむあみだぶつ",
        pos: "名詞",
        meaning: "Namu Amida Butsu (a short Buddhist prayer)",
      },
      文字: { reading: "もじ", pos: "名詞", meaning: "letter; character" },
      さえ: {
        reading: "さえ",
        pos: "助詞",
        meaning: "just; only (as long as ~)",
        note: "「N さえ V-ば」で「N をすれば、他は要らない」。とびら L5-6。",
      },
      平家物語: {
        reading: "へいけものがたり",
        pos: "固有名詞",
        meaning: "The Tale of the Heike",
        note: "武士の一族「平家」の物語。",
      },
      物語: { reading: "ものがたり", pos: "名詞", meaning: "story; tale" },
      アニメ化: {
        reading: "アニメか",
        pos: "名詞・する動詞",
        meaning: "being made into an anime",
        note: "「N＋化（する）」で「N の形になる」。「ドラマ化」「映画化」など。とびら L5-8。",
      },
      約: { reading: "やく", pos: "副詞", meaning: "approximately; about" },
      大仏: { reading: "だいぶつ", pos: "名詞", meaning: "giant statue of Buddha" },
      以上: {
        reading: "いじょう",
        pos: "名詞",
        meaning: "or more; more than",
        note: "「500年以上」は500年を含む。反対は「以下」。とびら L5-5。",
      },
      暑い: {
        reading: "あつい",
        pos: "形容詞",
        meaning: "hot (weather)",
        note: "気温に使う。「熱い」はお湯など物の温度。",
      },
      座って: {
        reading: "すわって",
        pos: "動詞",
        meaning: "to sit (て形)",
        note: "「座っている」で座った状態が続いていること。",
      },
      観光客: { reading: "かんこうきゃく", pos: "名詞", meaning: "tourist" },
      "1日あたり": {
        reading: "いちにちあたり",
        pos: "文型",
        meaning: "per day",
        note: "「数＋助数詞＋あたり」で「〜ごとに」。とびら L5-1。例：一人あたり千円。",
      },
      建物: { reading: "たてもの", pos: "名詞", meaning: "building" },
      残る: { reading: "のこる", pos: "動詞（五段）", meaning: "to remain; to be left" },
      一緒: { reading: "いっしょ", pos: "名詞", meaning: "together", note: "「〜と一緒に」。" },
      楽しい: { reading: "たのしい", pos: "形容詞", meaning: "fun; enjoyable" },
    },
    translations: {
      "「いい国つくろう鎌倉幕府」という言葉を知っていますか。":
        "Have you heard the phrase \"Ii kuni tsukurō, Kamakura bakufu\" — \"let's build a good country, Kamakura shogunate\"?",
      "日本人なら、学校で一度は聞いたことがあるでしょう。":
        "If you're Japanese, you've probably heard it at least once at school.",
      "鎌倉時代は、それまでと違って、武士が初めて政治の中心になった時代です。":
        "Unlike the eras before it, the Kamakura period was the first time samurai stood at the center of government.",
      "12世紀の終わり、源頼朝は鎌倉に幕府を作りました。":
        "At the end of the 12th century, Minamoto no Yoritomo set up a shogunate in Kamakura.",
      "鎌倉は山と海に囲まれていて、敵が入りにくい町です。":
        "Kamakura is surrounded by mountains and the sea, so it's a hard town for enemies to get into.",
      "武士達にとって、守りやすい場所だったに違いありません。":
        "For the samurai, it must have been an easy place to defend.",
      "ところが、頼朝が亡くなった後、政治を動かしていたのは、頼朝の妻の家族である北条氏の方でした。":
        "However, after Yoritomo died, the ones running the government were the Hōjō — the family of Yoritomo's wife.",
      "北条氏は、武士の習慣をもとにして、新しい法律を作りました。":
        "Based on samurai customs, the Hōjō made a new set of laws.",
      "1274年と1281年には、モンゴルの軍隊が日本を攻撃しました。":
        "In 1274 and 1281, the Mongol army attacked Japan.",
      "特に二回目は、大きな台風で多くの船が沈み、人々はこの風を「神風」と呼びました。":
        "The second time especially, a big typhoon sank many of the ships, and people called this wind kamikaze — the \"divine wind.\"",
      "戦いには勝ちましたが、武士達は新しい土地をもらえず、幕府に不満を持つ人が増えていきました。":
        "They won the war, but the samurai didn't get any new land, and more and more people became unhappy with the shogunate.",
      "そして1333年、鎌倉幕府はついに終わりました。":
        "And in 1333, the Kamakura shogunate finally came to an end.",
      "この時代には、法然をはじめ、多くのお坊さんが新しい仏教を伝えました。":
        "In this era, many monks, starting with Hōnen, spread new forms of Buddhism.",
      "法然は、「南無阿弥陀仏」という六文字さえ言えば、誰でも助けてもらえると教えました。":
        "Hōnen taught that anyone could be saved as long as they said the six characters \"Namu Amida Butsu.\"",
      "また、『平家物語』もこの時代の物語で、2022年にはアニメ化もされました。":
        "The Tale of the Heike is also a story from this era, and in 2022 it was even made into an anime.",
      "今の鎌倉には、高さ約11メートルの大仏があり、500年以上前から、暑い日も寒い日も外に座っています。":
        "Kamakura today has a giant Buddha about 11 meters tall, which has been sitting outdoors through hot days and cold days for more than 500 years.",
      "鎌倉には1年に1000万人以上の観光客が来て、1日あたり3万人近くになります。":
        "More than 10 million tourists come to Kamakura a year — nearly 30,000 a day.",
      "昔の建物や道が今も残る町を、友達と一緒に歩いてみるのも楽しいでしょう。":
        "It would be fun to walk with friends through a town where old buildings and streets still remain.",
    },
    quiz: {
      cloze: [
        {
          before: "鎌倉は山と海に",
          after: "いて、敵が入りにくい町です。",
          options: ["囲まれて", "座って", "呼ばれて", "残って"],
          answer: 0,
          explanation: "まわりに山と海がある状態なので「囲まれている」。",
        },
        {
          before: "頼朝が亡くなった後、政治を",
          after: "いたのは、北条氏の方でした。",
          options: ["座って", "入って", "呼んで", "動かして"],
          answer: 3,
          explanation: "「政治を動かす」で「政治を実際に決めて進める」。",
        },
        {
          before: "1274年と1281年には、モンゴルの軍隊が日本を",
          after: "しました。",
          options: ["注文", "攻撃", "投資", "関係"],
          answer: 1,
          explanation: "軍隊がほかの国に戦いをしかけることは「攻撃する」。",
        },
        {
          before: "大きな台風で多くの船が沈み、人々はこの風を「神風」と",
          after: "。",
          options: ["増えました", "呼びました", "座りました", "入りました"],
          answer: 1,
          explanation: "「A を B と呼ぶ」で「A に B という名前をつけて言う」。",
        },
        {
          before: "武士達は新しい土地をもらえず、幕府に不満を持つ人が",
          after: "いきました。",
          options: ["座って", "入って", "増えて", "覚えて"],
          answer: 2,
          explanation: "不満を持つ人がだんだん多くなったので「増えていく」。",
        },
        {
          before: "法然は、「南無阿弥陀仏」という六",
          after: "さえ言えば、誰でも助けてもらえると教えました。",
          options: ["最後", "場合", "文字", "意味"],
          answer: 2,
          explanation: "「南無阿弥陀仏」は字が六つあるので「六文字」。",
        },
        {
          before: "大仏は500年以上前から、暑い日も寒い日も外に",
          after: "います。",
          options: ["座って", "入って", "呼んで", "動いて"],
          answer: 0,
          explanation: "大仏は座った形の像なので「座っている」。",
        },
        {
          before: "昔の建物や道が今も",
          after: "町を、友達と一緒に歩いてみるのも楽しいでしょう。",
          options: ["座る", "入る", "動く", "残る"],
          answer: 3,
          explanation: "昔のものが今もなくならずにあるので「残る」。",
        },
      ],
      grammarChoice: [
        {
          translation: "If you're Japanese, you've probably heard it at least once at school.",
          before: "日本人なら、学校で一度",
          after: "聞いたことがあるでしょう。",
          options: ["しか", "は", "さえ", "も"],
          answer: 1,
          grammarKey: "tobira-5-3",
          explanation:
            "Number + counter + は = \"at least.\" 一度は = \"at least once.\" しか and も need a negative verb (〜ない).",
        },
        {
          translation: "For the samurai, it must have been an easy place to defend.",
          before: "武士達にとって、守りやすい場所だった",
          after: "。",
          options: ["に違いありません", "ようにしました", "わけにはいきません", "ことになりました"],
          answer: 0,
          grammarKey: "tobira-5-10",
          explanation:
            "〜に違いない = \"must be ~ / I'm sure ~.\" 〜に違いありません is the polite form.",
        },
        {
          translation:
            "However, after Yoritomo died, the ones running the government were the Hōjō — the family of Yoritomo's wife.",
          before: "",
          after: "、頼朝が亡くなった後、政治を動かしていたのは、頼朝の妻の家族である北条氏の方でした。",
          options: ["それで", "まず", "ついに", "ところが"],
          answer: 3,
          grammarKey: "tobira-5-9",
          explanation:
            "ところが = \"however.\" Use it when something unexpected happens next.",
        },
        {
          translation: "Based on samurai customs, the Hōjō made a new set of laws.",
          before: "北条氏は、武士の習慣",
          after: "、新しい法律を作りました。",
          options: ["をはじめ", "と違って", "をもとにして", "らしく"],
          answer: 2,
          grammarKey: "tobira-5-11",
          explanation:
            "N をもとにして = \"based on N.\"",
        },
        {
          translation: "And in 1333, the Kamakura shogunate finally came to an end.",
          before: "そして1333年、鎌倉幕府は",
          after: "終わりました。",
          options: ["たまに", "ついに", "まず", "できれば"],
          answer: 1,
          grammarKey: "tobira-5-7",
          explanation:
            "ついに = \"finally,\" after a long time.",
        },
        {
          translation: "In this era, many monks, starting with Hōnen, spread new forms of Buddhism.",
          before: "この時代には、法然",
          after: "、多くのお坊さんが新しい仏教を伝えました。",
          options: ["をもとに", "らしく", "をはじめ", "と違って"],
          answer: 2,
          grammarKey: "tobira-5-4",
          explanation:
            "N をはじめ = \"starting with N.\" N is the main example, and there are others too.",
        },
        {
          translation:
            "Hōnen taught that anyone could be saved as long as they said the six characters \"Namu Amida Butsu.\"",
          before: "法然は、「南無阿弥陀仏」という六文字",
          after: "言えば、誰でも助けてもらえると教えました。",
          options: ["さえ", "しか", "より", "まで"],
          answer: 0,
          grammarKey: "tobira-5-6",
          explanation:
            "N さえ 〜ば = \"if you just do N, that is enough.\" Use it with the 〜ば form (言えば).",
        },
        {
          translation: "In 2022 it was even made into an anime.",
          before: "2022年にはアニメ",
          after: "もされました。",
          options: ["的", "性", "ふう", "化"],
          answer: 3,
          grammarKey: "tobira-5-8",
          explanation:
            "N + 化 = \"turn into N.\" アニメ化 = \"made into an anime.\" Also ドラマ化, 映画化.",
        },
      ],
      particle: [
        {
          text: "鎌倉は山［と］海［に］囲まれていて、敵［が］入りにくい町です。",
          translation:
            "Kamakura is surrounded by mountains and the sea, so it's a hard town for enemies to get into.",
          explanation:
            "と = \"and\": 山と海 = \"mountains and sea.\" 〜に囲まれる = \"surrounded by ~.\" The subject of 入りにくい takes が.",
        },
        {
          text: "ところが、頼朝［が］亡くなった後、政治［を］動かしていたのは、頼朝［の］妻の家族である北条氏［の］方でした。",
          translation:
            "However, after Yoritomo died, the ones running the government were the Hōjō — the family of Yoritomo's wife.",
          explanation:
            "Inside 〜た後, the subject takes が. を marks the object (政治を動かす). の connects nouns (頼朝の妻, 北条氏の方).",
        },
        {
          text: "1274年と1281年［に］は、モンゴルの軍隊［が］日本［を］攻撃しました。",
          translation: "In 1274 and 1281, the Mongol army attacked Japan.",
          explanation:
            "Years take に. The army is the subject, so が. 攻撃する takes を.",
        },
        {
          text: "特に二回目は、大きな台風［で］多くの船［が］沈み、人々はこの風［を］「神風」と呼びました。",
          translation:
            "The second time especially, a big typhoon sank many of the ships, and people called this wind kamikaze.",
          explanation:
            "で = the cause (\"because of the typhoon\"). The ships are the subject of 沈む, so が. A を B と呼ぶ = \"call A B.\"",
        },
        {
          text: "戦いには勝ちましたが、武士達は新しい土地をもらえず、幕府［に］不満［を］持つ人［が］増えていきました。",
          translation:
            "They won the war, but the samurai didn't get any new land, and more and more people became unhappy with the shogunate.",
          explanation:
            "〜に不満を持つ = \"be unhappy with ~.\" The people are the subject of 増える, so が.",
        },
        {
          text: "今の鎌倉［に］は、高さ約11メートルの大仏［が］あり、500年以上前［から］、暑い日も寒い日も外に座っています。",
          translation:
            "Kamakura today has a giant Buddha about 11 meters tall, which has been sitting outdoors for more than 500 years.",
          explanation:
            "に = the place where something is. が = the thing that is there (ある). から = \"since\" (a starting time).",
        },
        {
          text: "鎌倉には1年に1000万人以上［の］観光客［が］来て、1日あたり3万人近く［に］なります。",
          translation: "More than 10 million tourists come to Kamakura a year — nearly 30,000 a day.",
          explanation:
            "の connects a number to a noun. The tourists are the subject (観光客が来る), so が. 〜になる = \"comes to (a number).\"",
        },
        {
          text: "昔の建物や道［が］今［も］残る町［を］、友達［と］一緒に歩いてみるのも楽しいでしょう。",
          translation:
            "It would be fun to walk with friends through a town where old buildings and streets still remain.",
          explanation:
            "が marks the subject in 〜が残る町. 今も = \"still.\" を = the place you walk through (町を歩く). 〜と一緒に = \"together with ~.\"",
        },
      ],
      rearrange: [
        {
          translation: "The Kamakura period, unlike the eras before it, was the first time samurai became the center of government.",
          chunks: ["鎌倉時代は", "それまでと", "違って", "武士が初めて", "政治の中心に", "なった時代です"],
          grammarKey: "tobira-5-12",
          hint: "「N と違って」を使って",
        },
        {
          translation: "The ones running the government were the Hōjō.",
          chunks: ["政治を", "動かしていた", "のは", "北条氏の", "方でした"],
          grammarKey: "tobira-5-2",
          hint: "「S のは X の方だ」を使って",
        },
        {
          translation: "More than 10 million tourists come to Kamakura a year.",
          chunks: ["鎌倉には", "1年に", "1000万人", "以上の", "観光客が", "来ます"],
          grammarKey: "tobira-5-5",
          hint: "「〜以上」を使って",
        },
        {
          translation: "That comes to nearly 30,000 people a day.",
          chunks: ["1日", "あたり", "3万人", "近くに", "なります"],
          grammarKey: "tobira-5-1",
          hint: "「数＋助数詞＋あたり」を使って",
        },
      ],
      reading: [
        {
          question: "鎌倉は、どうして武士達にとって守りやすい場所だったのですか。",
          answer: "山と海に囲まれていて、敵が入りにくい町だったから。",
          hints: ["山", "海", "囲まれる", "敵", "入りにくい"],
        },
        {
          question: "頼朝が亡くなった後、政治を動かしていたのはだれですか。その人達は何をしましたか。",
          answer:
            "頼朝の妻の家族である北条氏。武士の習慣をもとにして、新しい法律を作った。",
          hints: ["妻", "家族", "北条氏", "習慣", "もとにして", "法律"],
        },
        {
          question: "モンゴルとの戦いの後、幕府に不満を持つ人が増えたのはどうしてですか。",
          answer: "戦いには勝ったが、武士達は新しい土地をもらえなかったから。",
          hints: ["戦い", "勝つ", "新しい", "土地", "もらえない"],
        },
        {
          question: "法然はどんなことを教えましたか。",
          answer: "「南無阿弥陀仏」という六文字さえ言えば、誰でも助けてもらえると教えた。",
          hints: ["六文字", "さえ", "言えば", "誰でも", "助けてもらえる"],
        },
        {
          question: "今の鎌倉はどんな町ですか。記事の中から二つ挙げてください。",
          answer:
            "①高さ約11メートルの大仏が、500年以上前から外に座っている。②1年に1000万人以上の観光客が来る、昔の建物や道が今も残る町。",
          hints: ["大仏", "座っている", "以上", "観光客", "建物", "残る"],
        },
      ],
    },
  },
  {
    id: "professions-law",
    title: "法律を支える人たち",
    subtitle: "警察・裁判所・弁護士の仕事",
    date: "2026-11-07",
    text: `私たちが毎日安心して暮らせるのは、法律と、それを守る人たちがいるおかげです。今回は、法律と正義を支えている職業を紹介します。

まず、事件が起きたときに最初に動くのが警察です。警察官は町の安全を守り、事件があれば現場に行って調べます。そして、証拠を集めて犯人を探します。ただし、犯人を捕まえても、警察がその人を罰するわけではありません。本当に罪があるかどうかを決めるのは、裁判所です。

次に、裁判所で働く人たちです。裁判所では、法律に違反したと疑われている人について、裁判が行われます。その裁判を進めるのが裁判官です。裁判官は両方の話をよく聞き、証拠を調べてから判決を出します。罪があると分かれば有罪、なければ無罪です。有罪の場合は、どのくらいの罰がふさわしいかも決めるので、とても責任の重い仕事です。

最後に、弁護士です。弁護士は法律の専門家で、法律のことで困っている人を助けます。裁判では、罪を疑われている人の味方になり、その人の話を裁判官に伝えます。お金や家族の問題など、裁判にならない相談を受けることも多いです。

日本では2009年から「裁判員制度」が始まりました。選ばれた市民が裁判官と一緒に裁判に参加し、有罪か無罪か、どんな罰にするかを話し合います。専門家ではない人の考えも、判決に生かされるようになったのです。

こうしてみると、私たちの安全な生活は、法律と、それを正しく使おうとする人たちに支えられているんですね。`,
    annotations: {
      何です: { reading: "なんです", pos: "連語", meaning: "what is it", readingOnly: true },
      日本: { reading: "にほん", pos: "固有名詞", meaning: "Japan", readingOnly: true },
      安心: {
        reading: "あんしん",
        pos: "名詞・する動詞",
        meaning: "peace of mind; feeling safe",
        note: "心配がなく、落ち着いていられること。「安心して〜できる」の形でよく使う。",
      },
      暮らせる: {
        reading: "くらせる",
        pos: "動詞（一段）",
        meaning: "can live (potential of 暮らす)",
        note: "「暮らす」（毎日の生活を送る）の可能形。「住む」は場所、「暮らす」は生活の様子に注目する。",
      },
      法律: {
        reading: "ほうりつ",
        pos: "名詞",
        meaning: "law",
        note: "国が決めた、みんなが守らなければならないきまり。学校や家のきまりは「ルール」「規則」という。",
        examples: [
          { ja: "日本では、20歳未満の人がお酒を飲むことは法律で禁止されている。", en: "In Japan, drinking alcohol under the age of 20 is prohibited by law." },
        ],
      },
      正義: {
        reading: "せいぎ",
        pos: "名詞",
        meaning: "justice; righteousness",
        note: "人として正しいこと。「正義の味方」（正しい人を助けるヒーロー）という言い方もある。",
      },
      職業: { reading: "しょくぎょう", pos: "名詞", meaning: "occupation; profession" },
      事件: {
        reading: "じけん",
        pos: "名詞",
        meaning: "incident; case (often a crime)",
        note: "ふつうではない、大きな出来事。特に犯罪に関係することが多い。",
      },
      警察: {
        reading: "けいさつ",
        pos: "名詞",
        meaning: "police",
        note: "町の安全を守り、事件を調べる組織。困ったときの電話番号は日本では110番。",
      },
      警察官: {
        reading: "けいさつかん",
        pos: "名詞",
        meaning: "police officer",
        note: "警察で働く人。話し言葉では「おまわりさん」とも呼ぶ。",
      },
      現場: {
        reading: "げんば",
        pos: "名詞",
        meaning: "scene (of an incident); site",
        note: "事件や事故が実際に起きた場所。工事をしている場所も「現場」という。",
      },
      証拠: {
        reading: "しょうこ",
        pos: "名詞",
        meaning: "evidence; proof",
        note: "本当にあったことだと示すもの。「証拠を集める」「証拠がない」の形でよく使う。",
        examples: [
          { ja: "犯人がそこにいた証拠は見つからなかった。", en: "No evidence was found that the culprit had been there." },
        ],
      },
      犯人: {
        reading: "はんにん",
        pos: "名詞",
        meaning: "culprit; offender",
        note: "罪になることをした人。",
      },
      捕まえる: { reading: "つかまえる", pos: "動詞（一段）", meaning: "to catch; to arrest" },
      罰する: {
        reading: "ばっする",
        pos: "動詞（サ変）",
        meaning: "to punish",
        note: "悪いことをした人に罰を与えること。かたい言葉で、法律やルールの話でよく使う。",
      },
      罪: {
        reading: "つみ",
        pos: "名詞",
        meaning: "crime; sin; guilt",
        note: "法律や道徳に反する悪いこと。「罪を犯す（おかす）」の形でよく使う。",
      },
      裁判所: {
        reading: "さいばんしょ",
        pos: "名詞",
        meaning: "court; courthouse",
        note: "裁判を行う場所・機関。",
      },
      違反: {
        reading: "いはん",
        pos: "名詞・する動詞",
        meaning: "violation; breach",
        note: "法律やルールを守らないこと。「〜に違反する」の形で使う。「交通違反」「ルール違反」など。",
        examples: [
          { ja: "スピード違反で警察に止められた。", en: "I was stopped by the police for speeding." },
        ],
      },
      疑う: {
        reading: "うたがう",
        pos: "動詞（五段）",
        meaning: "to suspect; to doubt",
        note: "「〜と疑われる」で「〜ではないかと思われる」の意味。",
      },
      裁判: {
        reading: "さいばん",
        pos: "名詞・する動詞",
        meaning: "trial; court case",
        note: "裁判所で、法律に従って正しいかどうかを決めること。",
      },
      裁判官: {
        reading: "さいばんかん",
        pos: "名詞",
        meaning: "judge",
        note: "裁判を進めて、判決を出す人。",
      },
      判決: {
        reading: "はんけつ",
        pos: "名詞",
        meaning: "verdict; ruling; judgment",
        note: "裁判の最後に裁判官が出す結論。「判決を出す」「判決が出る」の形で使う。",
      },
      有罪: {
        reading: "ゆうざい",
        pos: "名詞",
        meaning: "guilty",
        note: "裁判で、罪があると決まること。反対は「無罪」。",
      },
      無罪: {
        reading: "むざい",
        pos: "名詞",
        meaning: "not guilty; innocent",
        note: "裁判で、罪がないと決まること。",
      },
      罰: {
        reading: "ばつ",
        pos: "名詞",
        meaning: "punishment; penalty",
        note: "悪いことをした人が受けるもの。「罰を与える」「罰を受ける」。",
      },
      ふさわしい: {
        reading: "ふさわしい",
        pos: "形容詞",
        meaning: "suitable; appropriate",
      },
      責任: {
        reading: "せきにん",
        pos: "名詞",
        meaning: "responsibility",
        note: "しなければならない仕事や役目。「責任が重い」は「その役目がとても大事で大変だ」という意味。",
      },
      弁護士: {
        reading: "べんごし",
        pos: "名詞",
        meaning: "lawyer; attorney",
        note: "法律の専門家として、困っている人の相談にのったり、裁判で味方になったりする人。",
        examples: [
          { ja: "家の問題で、弁護士に相談することにした。", en: "I decided to consult a lawyer about a problem with my house." },
        ],
      },
      専門家: { reading: "せんもんか", pos: "名詞", meaning: "expert; specialist" },
      味方: {
        reading: "みかた",
        pos: "名詞",
        meaning: "ally; someone on your side",
        note: "その人を助けて、一緒に立ってくれる人。反対は「敵（てき）」。",
      },
      相談: {
        reading: "そうだん",
        pos: "名詞・する動詞",
        meaning: "consultation; asking for advice",
      },
      裁判員制度: {
        reading: "さいばんいんせいど",
        pos: "名詞",
        meaning: "lay judge system",
        note: "選ばれた市民が、裁判官と一緒に重い事件の裁判に参加する日本の制度。2009年に始まった。",
      },
      市民: { reading: "しみん", pos: "名詞", meaning: "citizen; ordinary people" },
      参加: { reading: "さんか", pos: "名詞・する動詞", meaning: "participation; taking part" },
      生かす: {
        reading: "いかす",
        pos: "動詞（五段）",
        meaning: "to make use of; to put to good use",
        note: "持っているものや考えを、役に立つように使うこと。",
      },
    },
    translations: {
      "私たちが毎日安心して暮らせるのは、法律と、それを守る人たちがいるおかげです。":
        "The reason we can live safely every day is thanks to the law and the people who uphold it.",
      "今回は、法律と正義を支えている職業を紹介します。":
        "This time I'll introduce the professions that support law and justice.",
      "まず、事件が起きたときに最初に動くのが警察です。":
        "First, the ones who act first when an incident happens are the police.",
      "警察官は町の安全を守り、事件があれば現場に行って調べます。":
        "Police officers keep the town safe, and when something happens they go to the scene and investigate.",
      "そして、証拠を集めて犯人を探します。":
        "Then they gather evidence and look for the culprit.",
      "ただし、犯人を捕まえても、警察がその人を罰するわけではありません。":
        "But even when they catch the culprit, it isn't the police who punish that person.",
      "本当に罪があるかどうかを決めるのは、裁判所です。":
        "It's the court that decides whether they are really guilty of a crime.",
      "次に、裁判所で働く人たちです。":
        "Next, the people who work at the court.",
      "裁判所では、法律に違反したと疑われている人について、裁判が行われます。":
        "At the court, trials are held for people suspected of breaking the law.",
      "その裁判を進めるのが裁判官です。":
        "The one who runs the trial is the judge.",
      "裁判官は両方の話をよく聞き、証拠を調べてから判決を出します。":
        "The judge listens carefully to both sides, examines the evidence, and then gives a verdict.",
      "罪があると分かれば有罪、なければ無罪です。":
        "If it's clear they committed the crime, they're guilty; if not, they're not guilty.",
      "有罪の場合は、どのくらいの罰がふさわしいかも決めるので、とても責任の重い仕事です。":
        "When someone is found guilty, the judge also decides what punishment fits, so it's a job with a very heavy responsibility.",
      "最後に、弁護士です。":
        "Lastly, lawyers.",
      "弁護士は法律の専門家で、法律のことで困っている人を助けます。":
        "Lawyers are legal experts who help people with legal problems.",
      "裁判では、罪を疑われている人の味方になり、その人の話を裁判官に伝えます。":
        "In a trial, they take the side of the person suspected of the crime and tell that person's story to the judge.",
      "お金や家族の問題など、裁判にならない相談を受けることも多いです。":
        "They also often give advice on matters that never go to court, such as money or family problems.",
      "日本では2009年から「裁判員制度」が始まりました。":
        "In Japan, the \"lay judge system\" started in 2009.",
      "選ばれた市民が裁判官と一緒に裁判に参加し、有罪か無罪か、どんな罰にするかを話し合います。":
        "Selected citizens take part in trials together with judges and discuss whether the person is guilty and what the punishment should be.",
      "専門家ではない人の考えも、判決に生かされるようになったのです。":
        "So now the views of people who aren't legal experts are also reflected in verdicts.",
      "こうしてみると、私たちの安全な生活は、法律と、それを正しく使おうとする人たちに支えられているんですね。":
        "When you look at it this way, our safe daily lives are supported by the law and by the people who try to use it fairly.",
    },
    translationPractice: [
      "まず、事件が起きたときに最初に動くのが警察です。",
      "そして、証拠を集めて犯人を探します。",
      "本当に罪があるかどうかを決めるのは、裁判所です。",
      "その裁判を進めるのが裁判官です。",
      "罪があると分かれば有罪、なければ無罪です。",
      "弁護士は法律の専門家で、法律のことで困っている人を助けます。",
      "日本では2009年から「裁判員制度」が始まりました。",
      "私たちが毎日安心して暮らせるのは、法律と、それを守る人たちがいるおかげです。",
    ],
    quiz: {
      cloze: [
        {
          before: "事件があると、",
          after: "は現場に行って調べ、証拠を集めて犯人を探します。",
          options: ["裁判官", "警察官", "弁護士", "市民"],
          answer: 1,
          explanation: "現場に行って事件を調べ、犯人を探すのは「警察官」の仕事です。",
        },
        {
          before: "証拠を集めて",
          after: "を探します。",
          options: ["犯人", "裁判官", "味方", "専門家"],
          answer: 0,
          explanation: "「犯人」は罪になることをした人。警察は証拠から犯人を探します。",
        },
        {
          before: "本当に罪があるかどうかを決めるのは、",
          after: "です。",
          options: ["警察", "裁判所", "現場", "市民"],
          answer: 1,
          explanation: "罪があるかどうかは、警察ではなく「裁判所」の裁判で決まります。",
        },
        {
          before: "裁判所では、法律に",
          after: "したと疑われている人について、裁判が行われます。",
          options: ["参加", "相談", "違反", "安心"],
          answer: 2,
          explanation: "「〜に違反する」で「法律やルールを守らない」という意味です。",
        },
        {
          before: "裁判官は両方の話をよく聞き、証拠を調べてから",
          after: "を出します。",
          options: ["判決", "責任", "正義", "事件"],
          answer: 0,
          explanation: "裁判の最後に裁判官が出す結論を「判決」といいます。",
        },
        {
          before: "罪があると分かれば",
          after: "、なければ無罪です。",
          options: ["無罪", "有罪", "犯人", "違反"],
          answer: 1,
          explanation: "「有罪」は罪があると決まること。反対の言葉は「無罪」です。",
        },
        {
          before: "",
          after: "は法律の専門家で、裁判では罪を疑われている人の味方になります。",
          options: ["裁判官", "警察官", "弁護士", "裁判員"],
          answer: 2,
          explanation: "疑われている人の味方になり、その人の話を伝えるのは「弁護士」です。",
        },
        {
          before: "有罪の場合は、どのくらいの",
          after: "がふさわしいかも決めます。",
          options: ["証拠", "罰", "相談", "法律"],
          answer: 1,
          explanation: "「罰」は悪いことをした人が受けるもの。裁判官はその重さも決めます。",
        },
      ],
      reading: [
        {
          question: "事件が起きたとき、警察はどんなことをしますか？",
          answer: "現場に行って調べ、証拠を集めて犯人を探します。でも、犯人を罰するのは警察ではありません。",
          hints: ["現場", "調べる", "証拠", "集める", "犯人", "罰する"],
        },
        {
          question: "裁判官はどんな仕事ですか？",
          answer: "裁判を進めて、両方の話を聞き、証拠を調べてから判決を出します。有罪なら罰も決めます。",
          hints: ["裁判", "進める", "証拠", "判決", "有罪", "罰"],
        },
        {
          question: "裁判のとき、弁護士はどんなことをしますか？",
          answer: "罪を疑われている人の味方になって、その人の話を裁判官に伝えます。",
          hints: ["罪", "疑われている", "味方", "裁判官", "伝える"],
        },
        {
          question: "弁護士は、裁判のほかにどんな仕事をしますか？",
          answer: "お金や家族の問題など、裁判にならない相談を受けることも多いです。",
          hints: ["お金", "家族", "問題", "相談"],
        },
        {
          question: "「裁判員制度」とは何ですか？",
          answer: "選ばれた市民が裁判官と一緒に裁判に参加して、有罪か無罪か、どんな罰にするかを話し合う制度です。",
          hints: ["市民", "裁判官", "参加", "有罪", "無罪", "罰", "話し合う"],
        },
      ],
    },
  },
  {
    id: "homestay-scolding",
    title: "ホームステイの娘を叱った日",
    subtitle: "怒ることと叱ること",
    date: "2026-11-07",
    text: `去年の秋から、私の家に日本から来た高校生のユイが住んでいます。ユイは16歳で、私たちのホームステイの娘です。明るくてよく笑う子なので、家族みんなとすぐに仲良くなりました。

ユイが来た日に、家族で家のルールを決めました。夜は10時までに帰ること、遅くなるときは必ず連絡すること、自分の部屋は自分で片付けることの三つです。ユイは「分かりました」と言って、そのルールを紙に書いて部屋に貼りました。

ところが、ある金曜日の夜、ユイは10時を過ぎても帰ってきませんでした。電話をかけても出ません。11時になると本当に心配になって、警察に連絡しようかと家族で話していました。そのとき、玄関から「ただいま」という声が聞こえました。友だちの家で映画を見ていて、時間を忘れていたそうです。

私はほっとしましたが、同時に腹も立ちました。それでも、大きな声で怒るのではなく、落ち着いて叱ることにしました。私はユイに、遅くなったことより、連絡がなかったことが問題だと話しました。ユイを預かっている私たちには、ユイを守る責任があるからです。

ユイは泣きながら「心配をかけて、ごめんなさい」と謝りました。私はすぐにユイを許しましたが、罰として次の週末は夜の外出をなしにしました。ユイは文句を言わずに、「当然です」と笑いました。

次の日の朝ごはんのとき、ユイが「日本のお母さんは怒ると怖いけど、ここでは叱られても理由が分かるから、なんだかうれしかったです」と言いました。怒ることと叱ることは似ていますが、少し違うのかもしれません。`,
    annotations: {
      日本: { reading: "にほん", pos: "固有名詞", meaning: "Japan", readingOnly: true },
      ホームステイ: {
        reading: "ホームステイ",
        pos: "名詞・する動詞",
        meaning: "homestay",
        note: "留学生などが、その国の家族の家に住んで生活すること。受け入れる家族は「ホストファミリー」。",
      },
      娘: {
        reading: "むすめ",
        pos: "名詞",
        meaning: "daughter; girl",
        note: "自分の女の子ども。人の娘には「娘さん」「お嬢さん」を使う。",
      },
      仲良く: {
        reading: "なかよく",
        pos: "副詞",
        meaning: "on good terms; close",
        note: "「仲良くなる」で「友だちのように親しくなる」の意味。",
      },
      ルール: { reading: "ルール", pos: "名詞", meaning: "rule" },
      連絡: {
        reading: "れんらく",
        pos: "名詞・する動詞",
        meaning: "contact; letting someone know",
        note: "電話やメッセージで、相手に知らせること。",
        examples: [
          { ja: "遅れるときは、必ず連絡してください。", en: "Please be sure to let us know if you'll be late." },
        ],
      },
      片付ける: {
        reading: "かたづける",
        pos: "動詞（一段）",
        meaning: "to tidy up; to put away",
      },
      貼る: { reading: "はる", pos: "動詞（五段）", meaning: "to stick; to put up (on a wall)" },
      ところが: {
        reading: "ところが",
        pos: "接続詞",
        meaning: "however; but (unexpectedly)",
        note: "前の話から予想しなかったことが起きるときに使う。",
      },
      過ぎる: { reading: "すぎる", pos: "動詞（一段）", meaning: "to pass; to go past (a time)" },
      心配: {
        reading: "しんぱい",
        pos: "名詞・する動詞",
        meaning: "worry; concern",
        note: "「心配をかける」で「人に心配させる」の意味。謝るときによく使う。",
      },
      警察: {
        reading: "けいさつ",
        pos: "名詞",
        meaning: "police",
        note: "町の安全を守る組織。日本では110番に電話する。",
      },
      玄関: {
        reading: "げんかん",
        pos: "名詞",
        meaning: "entrance; front door (area)",
        note: "家の入り口。日本の家では、ここで靴を脱ぐ。",
      },
      ほっと: {
        reading: "ほっと",
        pos: "副詞",
        meaning: "(feel) relieved",
        note: "「ほっとする」で、心配がなくなって安心すること。",
      },
      同時に: { reading: "どうじに", pos: "副詞", meaning: "at the same time" },
      腹: {
        reading: "はら",
        pos: "名詞",
        meaning: "belly; (here) anger",
        note: "「腹が立つ」で「怒る気持ちになる」の意味。「怒る」より、心の中の気持ちを言う。",
      },
      怒る: {
        reading: "おこる",
        pos: "動詞（五段）",
        meaning: "to get angry; to tell off",
        note: "自分の気持ちのまま、腹を立てること。人に向けて大きな声を出すことも「怒る」という。",
        examples: [
          { ja: "弟が私のケーキを食べたので、怒った。", en: "My little brother ate my cake, so I got angry." },
        ],
      },
      落ち着く: {
        reading: "おちつく",
        pos: "動詞（五段）",
        meaning: "to calm down; to stay calm",
      },
      叱る: {
        reading: "しかる",
        pos: "動詞（五段）",
        meaning: "to scold",
        note: "相手のためを思って、よくないことを注意すること。親や先生が子どもに使うことが多い。",
        examples: [
          { ja: "宿題をしなかったので、先生に叱られた。", en: "I was scolded by my teacher for not doing my homework." },
        ],
      },
      預かる: {
        reading: "あずかる",
        pos: "動詞（五段）",
        meaning: "to look after; to take care of (something entrusted)",
        note: "人から大切なものや人を任されて、守ること。「子どもを預かる」「荷物を預かる」。",
      },
      責任: {
        reading: "せきにん",
        pos: "名詞",
        meaning: "responsibility",
        note: "しなければならない役目。「〜する責任がある」の形でよく使う。",
      },
      謝る: {
        reading: "あやまる",
        pos: "動詞（五段）",
        meaning: "to apologize",
        note: "自分が悪かったと言って、「ごめんなさい」「すみません」と伝えること。",
      },
      許す: {
        reading: "ゆるす",
        pos: "動詞（五段）",
        meaning: "to forgive; to allow",
        note: "相手の悪かったことを、もう責めないこと。「〜を許す」。",
        examples: [
          { ja: "友だちが謝ってくれたので、許すことにした。", en: "My friend apologized, so I decided to forgive them." },
        ],
      },
      罰: {
        reading: "ばつ",
        pos: "名詞",
        meaning: "punishment; penalty",
        note: "悪いことをした人が受けるもの。「罰として〜」の形でよく使う。",
      },
      外出: { reading: "がいしゅつ", pos: "名詞・する動詞", meaning: "going out" },
      文句: {
        reading: "もんく",
        pos: "名詞",
        meaning: "complaint",
        note: "「文句を言う」で、不満を口に出すこと。",
      },
      当然: {
        reading: "とうぜん",
        pos: "名詞・形容動詞",
        meaning: "natural; of course; deserved",
        note: "そうなって当たり前だ、という気持ち。",
      },
      理由: { reading: "りゆう", pos: "名詞", meaning: "reason" },
      似る: { reading: "にる", pos: "動詞（一段）", meaning: "to be similar; to resemble" },
    },
    translations: {
      "去年の秋から、私の家に日本から来た高校生のユイが住んでいます。":
        "Since last fall, a high school student from Japan named Yui has been living in our home.",
      "ユイは16歳で、私たちのホームステイの娘です。":
        "Yui is 16, and she's our homestay daughter.",
      "明るくてよく笑う子なので、家族みんなとすぐに仲良くなりました。":
        "She's cheerful and laughs a lot, so she quickly became close with the whole family.",
      "ユイが来た日に、家族で家のルールを決めました。":
        "On the day Yui arrived, we decided on the house rules together as a family.",
      "夜は10時までに帰ること、遅くなるときは必ず連絡すること、自分の部屋は自分で片付けることの三つです。":
        "There were three: be home by 10 p.m., always get in touch if you'll be late, and keep your own room tidy.",
      "ユイは「分かりました」と言って、そのルールを紙に書いて部屋に貼りました。":
        "Yui said, \"Got it,\" wrote the rules on a piece of paper, and put it up in her room.",
      "ところが、ある金曜日の夜、ユイは10時を過ぎても帰ってきませんでした。":
        "But one Friday night, Yui still hadn't come home after 10.",
      "電話をかけても出ません。":
        "We called her, but she didn't answer.",
      "11時になると本当に心配になって、警察に連絡しようかと家族で話していました。":
        "By 11 we were really worried, and the family was talking about whether to call the police.",
      "そのとき、玄関から「ただいま」という声が聞こえました。":
        "Just then, we heard \"I'm home!\" from the front door.",
      "友だちの家で映画を見ていて、時間を忘れていたそうです。":
        "Apparently she'd been watching a movie at a friend's house and lost track of time.",
      "私はほっとしましたが、同時に腹も立ちました。":
        "I was relieved, but at the same time I was angry.",
      "それでも、大きな声で怒るのではなく、落ち着いて叱ることにしました。":
        "Even so, I decided not to yell at her in anger, but to scold her calmly.",
      "私はユイに、遅くなったことより、連絡がなかったことが問題だと話しました。":
        "I told Yui that the problem wasn't so much that she was late, but that she hadn't contacted us.",
      "ユイを預かっている私たちには、ユイを守る責任があるからです。":
        "That's because we're looking after Yui, so we have a responsibility to keep her safe.",
      "ユイは泣きながら「心配をかけて、ごめんなさい」と謝りました。":
        "Yui cried and apologized, saying, \"I'm sorry I made you worry.\"",
      "私はすぐにユイを許しましたが、罰として次の週末は夜の外出をなしにしました。":
        "I forgave her right away, but as a punishment, she couldn't go out at night the next weekend.",
      "ユイは文句を言わずに、「当然です」と笑いました。":
        "Yui didn't complain; she just smiled and said, \"That's fair.\"",
      "次の日の朝ごはんのとき、ユイが「日本のお母さんは怒ると怖いけど、ここでは叱られても理由が分かるから、なんだかうれしかったです」と言いました。":
        "At breakfast the next day, Yui said, \"My mom in Japan is scary when she gets angry, but here, even when I get scolded, I understand why, so somehow it made me happy.\"",
      "怒ることと叱ることは似ていますが、少し違うのかもしれません。":
        "Getting angry and scolding are similar, but maybe they're a little different.",
    },
    translationPractice: [
      "ユイが来た日に、家族で家のルールを決めました。",
      "電話をかけても出ません。",
      "友だちの家で映画を見ていて、時間を忘れていたそうです。",
      "私はほっとしましたが、同時に腹も立ちました。",
      "それでも、大きな声で怒るのではなく、落ち着いて叱ることにしました。",
      "ユイは泣きながら「心配をかけて、ごめんなさい」と謝りました。",
      "ユイは文句を言わずに、「当然です」と笑いました。",
      "怒ることと叱ることは似ていますが、少し違うのかもしれません。",
    ],
    quiz: {
      cloze: [
        {
          before: "遅くなるときは必ず",
          after: "すること。",
          options: ["連絡", "外出", "心配", "文句"],
          answer: 0,
          explanation: "「連絡する」は電話やメッセージで相手に知らせることです。",
        },
        {
          before: "自分の部屋は自分で",
          after: "こと。",
          options: ["預かる", "片付ける", "許す", "貼る"],
          answer: 1,
          explanation: "「片付ける」は、散らかった物を元の場所に戻してきれいにすることです。",
        },
        {
          before: "11時になると本当に心配になって、",
          after: "に連絡しようかと家族で話していました。",
          options: ["玄関", "高校", "警察", "友だち"],
          answer: 2,
          explanation: "人がいなくなって心配なとき、連絡するのは「警察」です。",
        },
        {
          before: "私は",
          after: "しましたが、同時に腹も立ちました。",
          options: ["ほっと", "がっかり", "びっくり", "うっかり"],
          answer: 0,
          explanation: "ユイが無事に帰ってきて安心したので「ほっとした」です。",
        },
        {
          before: "大きな声で怒るのではなく、落ち着いて",
          after: "ことにしました。",
          options: ["謝る", "許す", "叱る", "笑う"],
          answer: 2,
          explanation: "相手のためを思って注意することを「叱る」といいます。",
        },
        {
          before: "ユイを預かっている私たちには、ユイを守る",
          after: "があるからです。",
          options: ["理由", "責任", "ルール", "罰"],
          answer: 1,
          explanation: "「〜する責任がある」は、それをしなければならない役目がある、という意味です。",
        },
        {
          before: "ユイは泣きながら「心配をかけて、ごめんなさい」と",
          after: "。",
          options: ["許しました", "叱りました", "謝りました", "怒りました"],
          answer: 2,
          explanation: "「ごめんなさい」と言うのは「謝る」ことです。",
        },
        {
          before: "",
          after: "として次の週末は夜の外出をなしにしました。",
          options: ["罰", "責任", "理由", "連絡"],
          answer: 0,
          explanation: "悪いことをしたときに受けるものが「罰」。「罰として〜」の形で使います。",
        },
      ],
      reading: [
        {
          question: "ユイが来た日に、家族はどんなルールを決めましたか？",
          answer: "夜10時までに帰る、遅くなるときは連絡する、自分の部屋は自分で片付ける、の三つです。",
          hints: ["10時", "帰る", "連絡", "部屋", "片付ける"],
        },
        {
          question: "ある金曜日の夜、何がありましたか？",
          answer: "ユイが10時を過ぎても帰らず、電話にも出ませんでした。友だちの家で映画を見ていて、時間を忘れていました。",
          hints: ["過ぎる", "帰る", "電話", "友だちの家", "映画", "忘れる"],
        },
        {
          question: "「私」は、何がいちばん問題だと話しましたか？それはなぜですか？",
          answer: "遅くなったことより、連絡がなかったことです。ユイを預かっていて、守る責任があるからです。",
          hints: ["連絡", "預かる", "守る", "責任"],
        },
        {
          question: "ユイが謝ったあと、「私」はどうしましたか？",
          answer: "すぐにユイを許しましたが、罰として次の週末は夜の外出をなしにしました。",
          hints: ["許す", "罰", "週末", "外出"],
        },
        {
          question: "ユイはなぜ「うれしかった」と言ったのですか？",
          answer: "日本のお母さんは怒ると怖いけど、ここでは叱られても理由が分かるからです。",
          hints: ["怒る", "怖い", "叱られる", "理由", "分かる"],
        },
      ],
    },
  },
  {
    id: "pod101-li5-01",
    title: "血液型で何が分かる？",
    subtitle: "Lower Intermediate S5 #1 ・ What Does Your Blood Type Say About You?",
    date: "2026-11-07",
    text: `さくら：愛、どうしたの？相談があるって。
愛：実は、サークルに好きな人ができて。
さくら：え？本当？どんな感じの人？
愛：それが、B型の人なの・・・。ほら、B型の人って変わった人が多いでしょ。それに、彼、女友達が多いみたいだし・・・どうしたら、私のこと好きになってもらえるかな・・・。
さくら：ふーん。彼、B型なんだ。ちなみに、わたしもB型なんだよ。知ってた？
愛：ええ？じゃあ、さくら、同じ血液型だったら、B型の人の気持ちも分かるでしょ？
さくら：バカなこと聞かないでよ。血液型で全部わかったら、苦労しないよ。（笑）でも、ネットで検索したら面白いんじゃない。話題づくりにもいいし。掲示板を見たら、いろいろな意見が読めるかもよ。
愛：「B型の男性は、個性的で芸術的な女性が好きです。B型の男性は自由なので、束縛したら、嫌われます。」・・・か。
さくら：ふーん。確かに、わたしも束縛されたら、嫌いになるかもしれない。
愛：決めた！わたし、個性的な女になる。
さくら：えー！`,
    annotations: {
      女友達: { reading: "おんなともだち", pos: "名詞", meaning: "female friend", readingOnly: true },
      笑: { reading: "わらい", pos: "名詞", meaning: "laughter", readingOnly: true },
      "相談": { reading: "そうだん", pos: "名詞・する動詞", meaning: "consultation; asking for advice", note: "「相談がある」で「聞いてほしい話・助けてほしいことがある」。" },
      "サークル": { reading: "サークル", pos: "名詞", meaning: "(university) club; circle", note: "大学の、趣味やスポーツのグループ。「部活」よりゆるいことが多い。" },
      "血液型": { reading: "けつえきがた", pos: "名詞", meaning: "blood type", note: "日本では、血液型で性格が分かると考える人が多く、よく話題になる。" },
      "変わる": { reading: "かわる", pos: "動詞（五段）", meaning: "to change; (変わった人) unusual, eccentric", note: "「変わった人」は「ふつうとは少し違う、おもしろい人」の意味。" },
      "ちなみに": { reading: "ちなみに", pos: "接続詞", meaning: "by the way; incidentally", note: "前の話に関係する情報を付け足すときに使う。" },
      "苦労": { reading: "くろう", pos: "名詞・する動詞", meaning: "hardship; trouble", note: "「〜たら苦労しない」で「それができたら簡単なのに（実際は難しい）」。" },
      "検索": { reading: "けんさく", pos: "名詞・する動詞", meaning: "(web) search" },
      "話題": { reading: "わだい", pos: "名詞", meaning: "topic (of conversation)", note: "「話題づくり」は話すきっかけを作ること。" },
      "掲示板": { reading: "けいじばん", pos: "名詞", meaning: "bulletin board; online forum", note: "ここではインターネットの掲示板のこと。" },
      "意見": { reading: "いけん", pos: "名詞", meaning: "opinion" },
      "個性的": { reading: "こせいてき", pos: "形容動詞", meaning: "unique; distinctive; having a strong personality" },
      "芸術的": { reading: "げいじゅつてき", pos: "形容動詞", meaning: "artistic" },
      "束縛": { reading: "そくばく", pos: "名詞・する動詞", meaning: "restraint; tying someone down", note: "恋人の自由を制限すること。「束縛する／される」。" },
      "嫌う": { reading: "きらう", pos: "動詞（五段）", meaning: "to dislike; to hate", note: "「嫌われる」は受け身で「きらいだと思われる」。" },
      "確か": { reading: "たしか", pos: "形容動詞・副詞", meaning: "certain; (確かに) indeed, that's true" },
    },
    translations: {
      "愛、どうしたの？":
        "Ai, what's up?",
      "相談があるって。":
        "You said you wanted to talk to me about something.",
      "実は、サークルに好きな人ができて。":
        "Actually, there's someone in my club I've started to like.",
      "え？":
        "Huh?",
      "本当？":
        "Really?",
      "どんな感じの人？":
        "What's he like?",
      "それが、B型の人なの・・・。":
        "Well, the thing is, he's type B...",
      "ほら、B型の人って変わった人が多いでしょ。":
        "You know, a lot of type B people are kind of eccentric, right?",
      "それに、彼、女友達が多いみたいだし・・・どうしたら、私のこと好きになってもらえるかな・・・。":
        "And he seems to have lots of female friends... What can I do to get him to like me...?",
      "ふーん。":
        "Hmm.",
      "彼、B型なんだ。":
        "So he's type B.",
      "ちなみに、わたしもB型なんだよ。":
        "By the way, I'm type B too.",
      "知ってた？":
        "Did you know?",
      "ええ？":
        "What?",
      "じゃあ、さくら、同じ血液型だったら、B型の人の気持ちも分かるでしょ？":
        "Then Sakura, if you're the same blood type, you must understand how type B people feel, right?",
      "バカなこと聞かないでよ。":
        "Don't ask silly questions.",
      "血液型で全部わかったら、苦労しないよ。":
        "If you could figure out everything from blood type, life would be easy.",
      "（笑）でも、ネットで検索したら面白いんじゃない。":
        "(laughs) But it might be fun to search online.",
      "話題づくりにもいいし。":
        "It'd be good for coming up with things to talk about, too.",
      "掲示板を見たら、いろいろな意見が読めるかもよ。":
        "If you look at forums, you might find all kinds of opinions.",
      "「B型の男性は、個性的で芸術的な女性が好きです。B型の男性は自由なので、束縛したら、嫌われます。」・・・か。":
        "\"Type B men like women who are unique and artistic. Type B men are free spirits, so if you tie them down, they'll dislike you.\" ...Huh.",
      "確かに、わたしも束縛されたら、嫌いになるかもしれない。":
        "True, if someone tied me down, I might start disliking them too.",
      "決めた！":
        "I've decided!",
      "わたし、個性的な女になる。":
        "I'm going to become a unique woman.",
      "えー！":
        "Whaaat!",
    },
  },
  {
    id: "pod101-li5-02",
    title: "『B型自分の説明書』",
    subtitle: "Lower Intermediate S5 #2 ・ Many Things Will Fall into Place!",
    date: "2026-11-06",
    text: `さくら：ねえねえ、愛。最近彼とどうなった？
愛：彼の気持ちがわからない。彼、気分屋だし・・・。
さくら：はい、これプレゼント。
愛：何？この本。『B型自分の説明書』。おおー。
さくら：これ読むと、彼の気持ちがわかるかもよ。
翼：あ、愛ちゃん。
愛：あ、つ、つ、翼君！ひさしぶり。ははは。どうしたの？い、今から授業？
翼：そうそう。たまには、授業に出ないと、卒業できないからね。あ、その本、今すごい人気だよねー。あれ？愛ちゃんはB型？
愛：う、ううん。わたしはA型。
翼：ちょっと見せて。
愛：あ、うん。もちろん！
さくら：（小さい声で）ねぇねぇ、愛、この人？
愛：（小さい声で）そう！
翼：ヘー。B型は変わっているって言われるとうれしい。・・・ヘー。
愛：や、やっぱりさ、翼君も、個性的だね・・・って言われるとうれしいの？
翼：え？俺？別に。ていうか、俺、O型だし。
愛：ええ？B型じゃないの？
翼：ああ、よく間違えられるけど、O型。しかも、俺、占い絶対信じないし。`,
    annotations: {
      "気持ち": { reading: "きもち", pos: "名詞", meaning: "feelings" },
      "気分屋": { reading: "きぶんや", pos: "名詞", meaning: "moody person", note: "その時の気分で、態度や考えがよく変わる人。" },
      "説明書": { reading: "せつめいしょ", pos: "名詞", meaning: "instruction manual", note: "『B型自分の説明書』は、実際に日本でとても売れた本。" },
      "ひさしぶり": { reading: "ひさしぶり", pos: "名詞・形容動詞", meaning: "long time no see" },
      "授業": { reading: "じゅぎょう", pos: "名詞", meaning: "class; lesson", note: "「授業に出る」で「授業に出席する」。" },
      "たまに": { reading: "たまに", pos: "副詞", meaning: "occasionally; once in a while" },
      "卒業": { reading: "そつぎょう", pos: "名詞・する動詞", meaning: "graduation" },
      "人気": { reading: "にんき", pos: "名詞", meaning: "popularity" },
      "やっぱり": { reading: "やっぱり", pos: "副詞", meaning: "as expected; after all", note: "「やはり」の話し言葉。" },
      "別に": { reading: "べつに", pos: "副詞", meaning: "not particularly", note: "否定の気持ちで「特にそうでもない」と言うときに使う。" },
      "ていうか": { reading: "ていうか", pos: "接続詞", meaning: "or rather; I mean", note: "相手の話を少し訂正したり、話を変えたりするときのくだけた言い方。" },
      "間違える": { reading: "まちがえる", pos: "動詞（一段）", meaning: "to mistake; to get wrong", note: "「間違えられる」は「（人に）間違って思われる」。" },
      "しかも": { reading: "しかも", pos: "接続詞", meaning: "moreover; on top of that" },
      "占い": { reading: "うらない", pos: "名詞", meaning: "fortune-telling; horoscope" },
      "絶対": { reading: "ぜったい", pos: "副詞", meaning: "absolutely; (with negative) never" },
      "信じる": { reading: "しんじる", pos: "動詞（一段）", meaning: "to believe" },
    },
    translations: {
      "ねえねえ、愛。":
        "Hey, hey, Ai.",
      "最近彼とどうなった？":
        "How are things going with him lately?",
      "彼の気持ちがわからない。":
        "I don't know how he feels.",
      "彼、気分屋だし・・・。":
        "He's moody, too...",
      "はい、これプレゼント。":
        "Here, a present for you.",
      "何？":
        "What?",
      "この本。":
        "This book?",
      "『B型自分の説明書』。":
        "\"Type B: My Own Instruction Manual.\"",
      "おおー。":
        "Ooh.",
      "これ読むと、彼の気持ちがわかるかもよ。":
        "If you read this, you might understand how he feels.",
      "あ、愛ちゃん。":
        "Oh, Ai.",
      "あ、つ、つ、翼君！":
        "Oh, T-T-Tsubasa!",
      "ひさしぶり。":
        "Long time no see.",
      "ははは。":
        "Ha ha ha.",
      "どうしたの？":
        "What's up?",
      "い、今から授業？":
        "A-are you heading to class now?",
      "そうそう。":
        "Yeah, yeah.",
      "たまには、授業に出ないと、卒業できないからね。":
        "If I don't show up to class once in a while, I won't be able to graduate.",
      "あ、その本、今すごい人気だよねー。":
        "Oh, that book is really popular right now, isn't it?",
      "あれ？":
        "Huh?",
      "愛ちゃんはB型？":
        "Are you type B, Ai?",
      "う、ううん。":
        "N-no.",
      "わたしはA型。":
        "I'm type A.",
      "ちょっと見せて。":
        "Let me take a look.",
      "あ、うん。":
        "Oh, sure.",
      "もちろん！":
        "Of course!",
      "（小さい声で）ねぇねぇ、愛、この人？":
        "(whispering) Hey, Ai, is this the guy?",
      "（小さい声で）そう！":
        "(whispering) Yes!",
      "ヘー。":
        "Huh.",
      "B型は変わっているって言われるとうれしい。":
        "\"Type B people are happy when told they're unusual.\"",
      "・・・ヘー。":
        "...Huh.",
      "や、やっぱりさ、翼君も、個性的だね・・・って言われるとうれしいの？":
        "S-so, Tsubasa, are you happy too when people say you're unique...?",
      "俺？":
        "Me?",
      "別に。":
        "Not really.",
      "ていうか、俺、O型だし。":
        "I mean, I'm type O.",
      "B型じゃないの？":
        "You're not type B?",
      "ああ、よく間違えられるけど、O型。":
        "Yeah, people often get it wrong, but I'm type O.",
      "しかも、俺、占い絶対信じないし。":
        "And besides, I never believe in fortune-telling.",
      "え？":
        "Huh?",
      "ええ？":
        "What?",
    },
  },
  {
    id: "pod101-li5-03",
    title: "深夜の通販番組",
    subtitle: "Lower Intermediate S5 #3 ・ If You Watch Late-Night TV, You Might Get a Deal!",
    date: "2026-11-05",
    text: `オカダ社長：はい、今日ご紹介するのは、こちら！シャポーから発売されている電子辞書です！電子辞書は「学習」「旅行」「日常生活」「ビジネス」の場面でとても役に立ちます。ご家族、お友達、近所の人、まだ持っていない人が周りにいたら、是非プレゼントしてあげてください。では、機能の説明をします。まず、大きな画面。そして、このボタンを押すと、バックライトが光ります。
観客：おー！
オカダ社長：漢字の読み方がわからなかったら、ペンで、ここに、漢字を書きます。漢字を書くと、辞書が引けます。はい、この素晴らしい内容で、お値段はなんと、消費税込み24800円。
観客：おー！
オカダ社長：まだ驚いたら、だめですよ。送料無料。そして、今日中に電話で注文すると、5000円引き。
観客：ええー！
オカダ社長：ということで、お値段は、19800円。19800円です。さらにさらに、2つ買うと、電子辞書がもう一つもらえます。どうですか！`,
    annotations: {
      今日中: { reading: "きょうじゅう", pos: "名詞", meaning: "by the end of today", readingOnly: true },
      "紹介": { reading: "しょうかい", pos: "名詞・する動詞", meaning: "introduction; presentation" },
      "発売": { reading: "はつばい", pos: "名詞・する動詞", meaning: "release; putting on sale", note: "「〜から発売されている」で「〜という会社が売っている」。" },
      "電子辞書": { reading: "でんしじしょ", pos: "名詞", meaning: "electronic dictionary" },
      "日常生活": { reading: "にちじょうせいかつ", pos: "名詞", meaning: "daily life" },
      "場面": { reading: "ばめん", pos: "名詞", meaning: "scene; situation" },
      "役に立つ": { reading: "やくにたつ", pos: "動詞（五段）", meaning: "to be useful" },
      "近所": { reading: "きんじょ", pos: "名詞", meaning: "neighborhood" },
      "是非": { reading: "ぜひ", pos: "副詞", meaning: "by all means; definitely", note: "相手に強くすすめるときに使う。" },
      "機能": { reading: "きのう", pos: "名詞", meaning: "function; feature" },
      "画面": { reading: "がめん", pos: "名詞", meaning: "screen" },
      "光る": { reading: "ひかる", pos: "動詞（五段）", meaning: "to light up; to shine" },
      "引ける": { reading: "ひける", pos: "動詞（一段）", meaning: "can look up (potential of 引く)", note: "「辞書を引く」で「辞書で調べる」。辞書は「使う」ではなく「引く」と言う。" },
      "素晴らしい": { reading: "すばらしい", pos: "形容詞", meaning: "wonderful; splendid" },
      "値段": { reading: "ねだん", pos: "名詞", meaning: "price", note: "「お値段」は丁寧な言い方。" },
      "消費税": { reading: "しょうひぜい", pos: "名詞", meaning: "consumption tax (sales tax)", note: "「消費税込み」は税金を含めた値段。" },
      "驚く": { reading: "おどろく", pos: "動詞（五段）", meaning: "to be surprised" },
      "送料": { reading: "そうりょう", pos: "名詞", meaning: "shipping fee" },
      "無料": { reading: "むりょう", pos: "名詞", meaning: "free of charge" },
      "注文": { reading: "ちゅうもん", pos: "名詞・する動詞", meaning: "order" },
      "引き": { reading: "びき", pos: "接尾辞", meaning: "... off (discount)", note: "「5000円引き」で「5000円安くなる」。" },
    },
    translations: {
      "はい、今日ご紹介するのは、こちら！":
        "All right, what we're introducing today is this!",
      "シャポーから発売されている電子辞書です！":
        "An electronic dictionary from Chapeau!",
      "電子辞書は「学習」「旅行」「日常生活」「ビジネス」の場面でとても役に立ちます。":
        "Electronic dictionaries are really useful for studying, travel, daily life, and business.",
      "ご家族、お友達、近所の人、まだ持っていない人が周りにいたら、是非プレゼントしてあげてください。":
        "If there's anyone around you who doesn't have one yet, like your family, friends, or neighbors, be sure to give them one as a gift.",
      "では、機能の説明をします。":
        "Now, let me explain the features.",
      "まず、大きな画面。":
        "First, a big screen.",
      "そして、このボタンを押すと、バックライトが光ります。":
        "And when you press this button, the backlight comes on.",
      "おー！":
        "Ooh!",
      "漢字の読み方がわからなかったら、ペンで、ここに、漢字を書きます。":
        "If you don't know how to read a kanji, you write it here with the pen.",
      "漢字を書くと、辞書が引けます。":
        "Once you write the kanji, you can look it up.",
      "はい、この素晴らしい内容で、お値段はなんと、消費税込み24800円。":
        "With all these great features, the price is just 24,800 yen, tax included.",
      "まだ驚いたら、だめですよ。":
        "Don't be surprised yet.",
      "送料無料。":
        "Free shipping.",
      "そして、今日中に電話で注文すると、5000円引き。":
        "And if you order by phone today, you get 5,000 yen off.",
      "ええー！":
        "Whoa!",
      "ということで、お値段は、19800円。":
        "So the price is 19,800 yen.",
      "19800円です。":
        "19,800 yen.",
      "さらにさらに、2つ買うと、電子辞書がもう一つもらえます。":
        "And on top of that, if you buy two, you get another electronic dictionary free.",
      "どうですか！":
        "How about that!",
    },
  },
  {
    id: "pod101-li5-04",
    title: "上手な断り方",
    subtitle: "Lower Intermediate S5 #4 ・ If You Follow Her Advice, You Won't Make a Mistake!",
    date: "2026-11-04",
    text: `DJマキコ：みなさん、こんばんは。DJマキコです。今日のゲストは、マナーの達人の米田ハツさんです。
米田ハツ：（咳払い）宜しくお願い致します。
DJマキコ：今日は、中国からの留学生、金さんからの質問です。「友達に遊びに行こうと誘われたのですが、どうやって断ればいいでしょうか。」
米田ハツ：日本人は、基本的に直接はっきりと「いいえ」と言わないことが多いです。相手に気づいてもらえるように、話し方に気をつけましょう。あと、理由を言えば、完璧ですね。
DJマキコ：なるほど。例えば、「その日はちょっと・・・。次の日にテストがあるんですよ。」とかですか？
米田ハツ：そうです。あと、相手にしっかりと謝ることですね。せっかく相手が誘ってくれたのですから。「ごめん。でも誘ってくれてありがとう」と言えば、相手も悪い気分にはなりませんよ。
DJマキコ：先生、今日はありがとうございます。
米田ハツ：いえいえ、こちらこそ。
DJマキコ：それでは、また。`,
    annotations: {
      日本人: { reading: "にほんじん", pos: "名詞", meaning: "Japanese person", readingOnly: true },
      "ゲスト": { reading: "ゲスト", pos: "名詞", meaning: "guest" },
      "マナー": { reading: "マナー", pos: "名詞", meaning: "manners; etiquette" },
      "達人": { reading: "たつじん", pos: "名詞", meaning: "master; expert" },
      "咳払い": { reading: "せきばらい", pos: "名詞・する動詞", meaning: "clearing one's throat" },
      "留学生": { reading: "りゅうがくせい", pos: "名詞", meaning: "international student" },
      "誘う": { reading: "さそう", pos: "動詞（五段）", meaning: "to invite; to ask (someone) out", note: "「誘われる」は受け身で「誘いを受ける」。" },
      "断る": { reading: "ことわる", pos: "動詞（五段）", meaning: "to decline; to turn down" },
      "基本的": { reading: "きほんてき", pos: "形容動詞", meaning: "basically; fundamentally" },
      "直接": { reading: "ちょくせつ", pos: "名詞・副詞", meaning: "directly" },
      "はっきり": { reading: "はっきり", pos: "副詞", meaning: "clearly; plainly" },
      "相手": { reading: "あいて", pos: "名詞", meaning: "the other person; partner" },
      "気づく": { reading: "きづく", pos: "動詞（五段）", meaning: "to notice; to realize", note: "「気づいてもらう」で「（言わなくても）相手に分かってもらう」。" },
      "完璧": { reading: "かんぺき", pos: "形容動詞", meaning: "perfect" },
      "謝る": { reading: "あやまる", pos: "動詞（五段）", meaning: "to apologize" },
      "せっかく": { reading: "せっかく", pos: "副詞", meaning: "kindly (went to the trouble); with effort", note: "相手がわざわざしてくれたことを大切に思う気持ちを表す。" },
      "気分": { reading: "きぶん", pos: "名詞", meaning: "mood; feeling", note: "「悪い気分にはならない」で「いやな気持ちにはならない」。" },
    },
    translations: {
      "みなさん、こんばんは。":
        "Good evening, everyone.",
      "DJマキコです。":
        "This is DJ Makiko.",
      "今日のゲストは、マナーの達人の米田ハツさんです。":
        "Today's guest is etiquette master Hatsu Yoneda.",
      "（咳払い）宜しくお願い致します。":
        "(clears throat) It's a pleasure to be here.",
      "今日は、中国からの留学生、金さんからの質問です。":
        "Today's question is from Kim, an international student from China.",
      "「友達に遊びに行こうと誘われたのですが、どうやって断ればいいでしょうか。」":
        "\"A friend invited me to go out. How should I turn them down?\"",
      "日本人は、基本的に直接はっきりと「いいえ」と言わないことが多いです。":
        "Japanese people basically often avoid saying \"no\" directly and clearly.",
      "相手に気づいてもらえるように、話し方に気をつけましょう。":
        "Be careful with how you say it, so the other person picks up on it.",
      "あと、理由を言えば、完璧ですね。":
        "And if you give a reason, that's perfect.",
      "なるほど。":
        "I see.",
      "例えば、「その日はちょっと・・・。次の日にテストがあるんですよ。」とかですか？":
        "For example, something like \"That day's a bit... I have a test the next day\"?",
      "そうです。":
        "Exactly.",
      "あと、相手にしっかりと謝ることですね。":
        "Also, make sure to apologize properly.",
      "せっかく相手が誘ってくれたのですから。":
        "After all, they went to the trouble of inviting you.",
      "「ごめん。でも誘ってくれてありがとう」と言えば、相手も悪い気分にはなりませんよ。":
        "If you say \"Sorry, but thanks for inviting me,\" they won't feel bad.",
      "先生、今日はありがとうございます。":
        "Thank you so much for today.",
      "いえいえ、こちらこそ。":
        "Not at all, thank you.",
      "それでは、また。":
        "Well then, until next time.",
    },
  },
  {
    id: "pod101-li5-05",
    title: "手相占い",
    subtitle: "Lower Intermediate S5 #5 ・ You Will See Your Future in Japan",
    date: "2026-11-03",
    text: `赤坂の父：お嬢さん、悩みがあるんじゃないですか。手相占いをしませんか。
島崎聖子：ええ？悩みがあるって、どうしてわかったの？
赤坂の父：顔を見ればわかりますよ。そこに、すわりなさい。悩みは結婚とお仕事ですか？
島崎聖子：ええ？なんで、結婚と仕事で悩んでいるって、わかったんですか？
赤坂の父：女性だと、一番気になることですよね。じゃあ、手を見せてください。（ふむふむ）あなた、仕事で成功できたら、結婚はしないで良いと思っていますよね。
島崎聖子：え？いや、そんな・・・。自分より、年収が高くて、頭がよくて、仕事ができる男性がいれば、結婚したいですよ。
赤坂の父：そんなことを言っていると、一生独身ですよ。あ、いや・・・待ってください・・・あなた、結婚できますよ。
島崎聖子：ええ？本当ですか？
赤坂の父：間違いなく理想の相手と出会います。
島崎聖子：よかったー。いつですか。
赤坂の父：45年後ですね。`,
    annotations: {
      良い: { reading: "いい", pos: "形容詞", meaning: "good; fine", readingOnly: true },
      "お嬢さん": { reading: "おじょうさん", pos: "名詞", meaning: "young lady; miss", note: "若い女性を丁寧に呼ぶ言い方。人の娘のことも言う。" },
      "悩み": { reading: "なやみ", pos: "名詞", meaning: "worry; trouble" },
      "悩む": { reading: "なやむ", pos: "動詞（五段）", meaning: "to worry; to be troubled" },
      "手相占い": { reading: "てそううらない", pos: "名詞", meaning: "palm reading" },
      "結婚": { reading: "けっこん", pos: "名詞・する動詞", meaning: "marriage" },
      "気になる": { reading: "きになる", pos: "動詞（五段）", meaning: "to be on one's mind; to be concerned about" },
      "成功": { reading: "せいこう", pos: "名詞・する動詞", meaning: "success" },
      "年収": { reading: "ねんしゅう", pos: "名詞", meaning: "annual income" },
      "一生": { reading: "いっしょう", pos: "名詞", meaning: "one's whole life" },
      "独身": { reading: "どくしん", pos: "名詞", meaning: "single; unmarried" },
      "間違いなく": { reading: "まちがいなく", pos: "副詞", meaning: "without a doubt; definitely" },
      "理想": { reading: "りそう", pos: "名詞", meaning: "ideal", note: "「理想の相手」は自分が一番いいと思う結婚相手。" },
      "出会う": { reading: "であう", pos: "動詞（五段）", meaning: "to meet (by chance); to come across" },
    },
    translations: {
      "お嬢さん、悩みがあるんじゃないですか。":
        "Young lady, you have something troubling you, don't you?",
      "手相占いをしませんか。":
        "How about a palm reading?",
      "ええ？":
        "What?",
      "悩みがあるって、どうしてわかったの？":
        "How did you know I have something on my mind?",
      "顔を見ればわかりますよ。":
        "I can tell by looking at your face.",
      "そこに、すわりなさい。":
        "Sit down there.",
      "悩みは結婚とお仕事ですか？":
        "Is it marriage and work that's worrying you?",
      "なんで、結婚と仕事で悩んでいるって、わかったんですか？":
        "How did you know I'm worried about marriage and work?",
      "女性だと、一番気になることですよね。":
        "For a woman, those are the things that are most on her mind.",
      "じゃあ、手を見せてください。":
        "Now, let me see your hand.",
      "（ふむふむ）あなた、仕事で成功できたら、結婚はしないで良いと思っていますよね。":
        "(hmm, hmm) You think that if you can succeed at work, you don't need to get married, don't you?",
      "え？":
        "Huh?",
      "いや、そんな・・・。":
        "No, that's not...",
      "自分より、年収が高くて、頭がよくて、仕事ができる男性がいれば、結婚したいですよ。":
        "If there were a man who earned more than me, was smart, and good at his job, I'd want to marry him.",
      "そんなことを言っていると、一生独身ですよ。":
        "If you keep saying things like that, you'll be single your whole life.",
      "あ、いや・・・待ってください・・・あなた、結婚できますよ。":
        "Oh, wait... hold on... you will get married.",
      "本当ですか？":
        "Really?",
      "間違いなく理想の相手と出会います。":
        "You'll definitely meet your ideal partner.",
      "よかったー。":
        "Thank goodness!",
      "いつですか。":
        "When?",
      "45年後ですね。":
        "In 45 years.",
    },
  },
  {
    id: "godzilla",
    title: "ゴジラ — 戦争のあとに生まれた怪獣",
    subtitle: "1954年から70年、世界へ",
    date: "2026-11-19",
    text: `「ゴジラ」という名前を知らない人は少ないでしょう。ゴリラとクジラをもとにして作られた名前だと言われています。今では世界中で人気がありますが、最初のゴジラ映画は、子どもが楽しむための映画ではありませんでした。
1954年3月、アメリカが太平洋で水爆の実験をしました。ところが、近くで魚をとっていた日本の船「第五福竜丸」の人達が、その影響で病気になってしまいました。戦争が終わって、まだ9年しかたっていない時のことです。この事件をもとにして作られたのが、同じ年の11月に公開された『ゴジラ』です。映画の中のゴジラは、水爆の実験で目を覚まし、東京の町をこわしていきます。900万人以上が映画館に入り、大ヒットになりました。
当時はCGがなかったので、ゴジラは人が中に入る着ぐるみでした。俳優が重い着ぐるみを着て、小さく作った町の中を動いたのです。今の映画と違って、ビルも電車もすべて手で作られていました。
世界のゴジラへ
その後、ゴジラはシリーズ化して、日本だけで30本は作られています。他の怪獣と戦って、子ども達のヒーローになった時代もありました。1998年からはハリウッドでも映画になり、ゴジラは国際的なキャラクターになりました。体も大きくなり、初めは50メートルでしたが、2016年の『シン・ゴジラ』では100メートル以上になりました。
ゴジラ-1.0
2023年の『ゴジラ-1.0』は、最初の映画よりも前の、戦争が終わったばかりの日本を舞台にしました。ハリウッド映画と比べると、ずっと少ないお金で作られた映画です。それでも2024年、ついにアメリカのアカデミー賞で視覚効果賞を取りました。日本映画としては初めてのことでした。
70年たっても、ゴジラが愛されているのは、ただ大きくて強いからではないに違いありません。ゴジラには、その時代の人達の不安が映っているのです。`,
    headings: ["世界のゴジラへ", "ゴジラ-1.0"],
    targetGrammar: [
      "tobira-5-3",  // Number+Counterは (at least)
      "tobira-5-5",  // 〜以上／〜以下
      "tobira-5-7",  // ついに
      "tobira-5-8",  // {N/no-Adj}化(する)
      "tobira-5-9",  // ところが
      "tobira-5-10", // 〜に違いない
      "tobira-5-11", // 〜をもとに(して)
      "tobira-5-12", // Nと違って
      "tobira-5-14", // Noun+的
    ],
    targetVocab: ["入る", "動く", "達", "違う", "国際"],
    annotations: {
      日本: { reading: "にほん", pos: "固有名詞", meaning: "Japan", readingOnly: true },
      "3月": { reading: "さんがつ", pos: "名詞", meaning: "March", readingOnly: true },
      "11月": { reading: "じゅういちがつ", pos: "名詞", meaning: "November", readingOnly: true },
      手: { reading: "て", pos: "名詞", meaning: "hand", readingOnly: true },
      他: { reading: "ほか", pos: "名詞", meaning: "other", readingOnly: true },
      "30本": { reading: "さんじゅっぽん", pos: "名詞", meaning: "30 (films)", readingOnly: true },
      何です: { reading: "なんです", pos: "連語", meaning: "what is it", readingOnly: true },
      何だ: { reading: "なんだ", pos: "連語", meaning: "what is it", readingOnly: true },
      怪獣: {
        reading: "かいじゅう",
        pos: "名詞",
        meaning: "giant monster; kaiju",
        note: "映画などに出てくる、とても大きくて強い生き物。英語でも \"kaiju\" と言う。",
      },
      もとにして: {
        reading: "もとにして",
        pos: "文型",
        meaning: "based on ~; using ~ as a basis",
        note: "「A をもとにして B を作る」で「A を土台にして B を作る」。とびら L5-11。",
      },
      太平洋: { reading: "たいへいよう", pos: "固有名詞", meaning: "the Pacific Ocean" },
      水爆: {
        reading: "すいばく",
        pos: "名詞",
        meaning: "hydrogen bomb",
        note: "「水素爆弾（すいそばくだん）」を短くした言い方。",
      },
      実験: { reading: "じっけん", pos: "名詞・する動詞", meaning: "experiment; test" },
      ところが: {
        reading: "ところが",
        pos: "接続詞",
        meaning: "however; but (unexpectedly)",
        note: "前の文から考えると思わなかったことが起きた時に使う。とびら L5-9。",
      },
      第五福竜丸: {
        reading: "だいごふくりゅうまる",
        pos: "固有名詞",
        meaning: "Daigo Fukuryū Maru (Lucky Dragon No. 5), a Japanese fishing boat",
        note: "「〜丸（まる）」は日本の船の名前によく付く。",
      },
      影響: {
        reading: "えいきょう",
        pos: "名詞・する動詞",
        meaning: "influence; effect",
        note: "「〜の影響で」で「〜が原因で」。",
      },
      事件: { reading: "じけん", pos: "名詞", meaning: "incident; event" },
      公開: {
        reading: "こうかい",
        pos: "名詞・する動詞",
        meaning: "release (of a film); opening to the public",
        note: "映画が映画館で見られるようになること。",
      },
      目を覚まし: {
        reading: "めをさまし",
        pos: "動詞（五段）",
        meaning: "waking up (目を覚ます)",
        note: "「目を覚ます」で「眠りから起きる」。",
      },
      以上: {
        reading: "いじょう",
        pos: "名詞",
        meaning: "or more; more than",
        note: "「900万人以上」で「900万人か、それより多い」。反対は「以下」。とびら L5-5。",
      },
      映画館: { reading: "えいがかん", pos: "名詞", meaning: "movie theater" },
      大ヒット: { reading: "だいヒット", pos: "名詞", meaning: "big hit" },
      当時: { reading: "とうじ", pos: "名詞", meaning: "(at) that time; back then" },
      着ぐるみ: {
        reading: "きぐるみ",
        pos: "名詞",
        meaning: "full-body costume suit",
        note: "人が中に入って動く、動物やキャラクターの形をした大きな服。",
      },
      俳優: { reading: "はいゆう", pos: "名詞", meaning: "actor" },
      と違って: {
        reading: "とちがって",
        pos: "文型",
        meaning: "unlike ~; different from ~",
        note: "「N と違って」で「N と比べて、違う点がある」。とびら L5-12。",
      },
      シリーズ化: {
        reading: "シリーズか",
        pos: "名詞・する動詞",
        meaning: "turning into a series",
        note: "「N＋化（する）」で「N の形になる」。例：アニメ化、映画化。とびら L5-8。",
      },
      "30本は": {
        reading: "さんじゅっぽんは",
        pos: "文型",
        meaning: "at least 30 (films)",
        note: "「数＋助数詞＋は」で「少なくとも」。とびら L5-3。",
      },
      戦う: { reading: "たたかう", pos: "動詞（五段）", meaning: "to fight" },
      国際的: {
        reading: "こくさいてき",
        pos: "形容動詞",
        meaning: "international",
        note: "「N＋的」で「N のような／N に関係がある」。とびら L5-14。",
      },
      舞台: {
        reading: "ぶたい",
        pos: "名詞",
        meaning: "setting (of a story); stage",
        note: "「〜を舞台にする」で「物語が〜の場所や時代で起きる」。",
      },
      比べる: { reading: "くらべる", pos: "動詞（一段）", meaning: "to compare" },
      ついに: {
        reading: "ついに",
        pos: "副詞",
        meaning: "finally; at last",
        note: "長い時間や努力のあとで、何かが起きた時に使う。とびら L5-7。",
      },
      アカデミー賞: { reading: "アカデミーしょう", pos: "固有名詞", meaning: "the Academy Awards (Oscars)" },
      視覚効果賞: {
        reading: "しかくこうかしょう",
        pos: "名詞",
        meaning: "(Academy Award for) Best Visual Effects",
        note: "映画のCGや特別な映像の技術に贈られる賞。",
      },
      愛されて: { reading: "あいされて", pos: "動詞", meaning: "being loved (愛する, passive)" },
      違いありません: {
        reading: "ちがいありません",
        pos: "文型",
        meaning: "must be ~; there is no doubt that ~",
        note: "「〜に違いない」のていねいな形。強く思っていることを言う。とびら L5-10。",
      },
      不安: { reading: "ふあん", pos: "名詞・形容動詞", meaning: "anxiety; unease" },
      映る: {
        reading: "うつる",
        pos: "動詞（五段）",
        meaning: "to be reflected; to appear (in)",
        note: "「〜に映っている」で「〜の中に見える」。",
      },
    },
    translations: {
      "「ゴジラ」という名前を知らない人は少ないでしょう。":
        "Few people haven't heard the name \"Godzilla.\"",
      "ゴリラとクジラをもとにして作られた名前だと言われています。":
        "It's said to be a name made from \"gorilla\" and kujira, the Japanese word for whale.",
      "今では世界中で人気がありますが、最初のゴジラ映画は、子どもが楽しむための映画ではありませんでした。":
        "Today Godzilla is popular all over the world, but the very first Godzilla film wasn't a movie for kids to enjoy.",
      "1954年3月、アメリカが太平洋で水爆の実験をしました。":
        "In March 1954, the United States tested a hydrogen bomb in the Pacific.",
      "ところが、近くで魚をとっていた日本の船「第五福竜丸」の人達が、その影響で病気になってしまいました。":
        "But the crew of a Japanese fishing boat nearby, the Daigo Fukuryū Maru, fell ill from its effects.",
      "戦争が終わって、まだ9年しかたっていない時のことです。":
        "It happened only nine years after the war had ended.",
      "この事件をもとにして作られたのが、同じ年の11月に公開された『ゴジラ』です。":
        "The film based on this incident was Godzilla, released that November.",
      "映画の中のゴジラは、水爆の実験で目を覚まし、東京の町をこわしていきます。":
        "In the film, Godzilla is woken by the hydrogen bomb tests and goes on to destroy Tokyo.",
      "900万人以上が映画館に入り、大ヒットになりました。":
        "More than nine million people went to see it in theaters, and it became a huge hit.",
      "当時はCGがなかったので、ゴジラは人が中に入る着ぐるみでした。":
        "There was no CG back then, so Godzilla was a costume suit with a person inside.",
      "俳優が重い着ぐるみを着て、小さく作った町の中を動いたのです。":
        "An actor put on the heavy suit and moved through a miniature city.",
      "今の映画と違って、ビルも電車もすべて手で作られていました。":
        "Unlike today's films, the buildings, the trains — everything — were made by hand.",
      "その後、ゴジラはシリーズ化して、日本だけで30本は作られています。":
        "After that, Godzilla became a series, with at least 30 films made in Japan alone.",
      "他の怪獣と戦って、子ども達のヒーローになった時代もありました。":
        "There was even a time when Godzilla fought other monsters and became a hero to kids.",
      "1998年からはハリウッドでも映画になり、ゴジラは国際的なキャラクターになりました。":
        "From 1998 on, Hollywood made Godzilla films too, and Godzilla became an international character.",
      "体も大きくなり、初めは50メートルでしたが、2016年の『シン・ゴジラ』では100メートル以上になりました。":
        "Godzilla also got bigger: 50 meters tall at first, and over 100 meters in 2016's Shin Godzilla.",
      "2023年の『ゴジラ-1.0』は、最初の映画よりも前の、戦争が終わったばかりの日本を舞台にしました。":
        "2023's Godzilla Minus One went back even before the first film, to Japan just after the war.",
      "ハリウッド映画と比べると、ずっと少ないお金で作られた映画です。":
        "Compared with Hollywood films, it was made on a much smaller budget.",
      "それでも2024年、ついにアメリカのアカデミー賞で視覚効果賞を取りました。":
        "Even so, in 2024 it finally won the Academy Award for Best Visual Effects.",
      "日本映画としては初めてのことでした。":
        "It was the first time a Japanese film had won it.",
      "70年たっても、ゴジラが愛されているのは、ただ大きくて強いからではないに違いありません。":
        "Seventy years on, Godzilla is surely loved for more than just being big and strong.",
      "ゴジラには、その時代の人達の不安が映っているのです。":
        "Godzilla reflects the anxieties of the people of each era.",
    },
    translationPractice: [
      "ゴリラとクジラをもとにして作られた名前だと言われています。",
      "戦争が終わって、まだ9年しかたっていない時のことです。",
      "今の映画と違って、ビルも電車もすべて手で作られていました。",
      "その後、ゴジラはシリーズ化して、日本だけで30本は作られています。",
      "ハリウッド映画と比べると、ずっと少ないお金で作られた映画です。",
      "70年たっても、ゴジラが愛されているのは、ただ大きくて強いからではないに違いありません。",
    ],
    quiz: {
      cloze: [
        {
          before: "1954年3月、アメリカが太平洋で水爆の",
          after: "をしました。",
          options: ["注文", "実験", "投資", "関係"],
          answer: 1,
          explanation: "新しい物が本当に使えるか、ためしてみることを「実験」という。",
        },
        {
          before: "近くで魚をとっていた日本の船の人達が、その",
          after: "で病気になってしまいました。",
          options: ["影響", "意味", "場合", "最後"],
          answer: 0,
          explanation: "「〜の影響で」で「〜が原因で」。実験が原因で病気になった。",
        },
        {
          before: "900万人以上が映画館に",
          after: "、大ヒットになりました。",
          options: ["座り", "呼び", "入り", "残り"],
          answer: 2,
          explanation: "映画を見るために映画館の中へ行くので「入る」。",
        },
        {
          before: "俳優が重い着ぐるみを着て、小さく作った町の中を",
          after: "のです。",
          options: ["覚えた", "呼んだ", "注文した", "動いた"],
          answer: 3,
          explanation: "着ぐるみを着た俳優が、町の中をあちこち移動したので「動く」。",
        },
        {
          before: "他の怪獣と",
          after: "、子ども達のヒーローになった時代もありました。",
          options: ["戦って", "座って", "覚えて", "呼んで"],
          answer: 0,
          explanation: "ヒーローは悪い怪獣と「戦う」。",
        },
        {
          before: "ハリウッドでも映画になり、ゴジラは",
          after: "的なキャラクターになりました。",
          options: ["関係", "国際", "最後", "場合"],
          answer: 1,
          explanation: "日本だけでなく、世界の多くの国で知られるようになったので「国際的」。",
        },
        {
          before: "『ゴジラ-1.0』は、戦争が終わったばかりの日本を",
          after: "にしました。",
          options: ["実験", "影響", "舞台", "不安"],
          answer: 2,
          explanation: "「〜を舞台にする」で「物語が〜の場所や時代で起きる」。",
        },
        {
          before: "ゴジラには、その時代の人達の",
          after: "が映っているのです。",
          options: ["舞台", "俳優", "実験", "不安"],
          answer: 3,
          explanation: "「不安」は、これからどうなるか分からなくて心配な気持ち。",
        },
      ],
      grammarChoice: [
        {
          translation: "It's said to be a name made from \"gorilla\" and \"whale.\"",
          before: "ゴリラとクジラ",
          after: "作られた名前だと言われています。",
          options: ["にとって", "をもとにして", "と違って", "をはじめ"],
          answer: 1,
          grammarKey: "tobira-5-11",
          explanation:
            "〜をもとにして = \"based on ~ / using ~ as the source.\" The name was built from the two words.",
        },
        {
          translation: "The US tested a hydrogen bomb. But the crew of a Japanese boat nearby fell ill.",
          before: "アメリカが水爆の実験をしました。",
          after: "、近くにいた日本の船の人達が病気になってしまいました。",
          options: ["ところが", "なぜなら", "それに", "たとえば"],
          answer: 0,
          grammarKey: "tobira-5-9",
          explanation:
            "ところが introduces a result nobody expected (\"but\"). なぜなら gives a reason, それに adds a point, and たとえば gives an example.",
        },
        {
          translation: "More than nine million people went to see it in theaters.",
          before: "900万人",
          after: "が映画館に入りました。",
          options: ["以下", "未満", "以上", "しか"],
          answer: 2,
          grammarKey: "tobira-5-5",
          explanation:
            "以上 = \"or more.\" 以下 and 未満 mean \"or fewer\" / \"under,\" and しか needs a negative verb.",
        },
        {
          translation: "Unlike today's films, everything was made by hand.",
          before: "今の映画",
          after: "、ビルも電車もすべて手で作られていました。",
          options: ["と同じで", "をはじめ", "をもとに", "と違って"],
          answer: 3,
          grammarKey: "tobira-5-12",
          explanation:
            "N と違って = \"unlike N.\" Today's films use CG, so と同じで (\"like N\") doesn't fit.",
        },
        {
          translation: "After that, Godzilla became a series.",
          before: "その後、ゴジラはシリーズ",
          after: "しました。",
          options: ["化", "的", "性", "式"],
          answer: 0,
          grammarKey: "tobira-5-8",
          explanation:
            "N + 化する = \"to turn into N.\" シリーズ化 = \"to become a series,\" like アニメ化 or 映画化.",
        },
        {
          translation: "Godzilla became an international character.",
          before: "ゴジラは国際",
          after: "なキャラクターになりました。",
          options: ["化", "的", "性", "式"],
          answer: 1,
          grammarKey: "tobira-5-14",
          explanation:
            "N + 的 makes a な-adjective: 国際的な = \"international.\"",
        },
        {
          translation: "In 2024, it finally won the Academy Award.",
          before: "それでも2024年、",
          after: "アメリカのアカデミー賞で視覚効果賞を取りました。",
          options: ["たぶん", "なかなか", "ついに", "さっき"],
          answer: 2,
          grammarKey: "tobira-5-7",
          explanation:
            "ついに = \"finally, at last\" after a long wait. なかなか needs a negative verb, たぶん (probably) doesn't fit a known fact, and さっき means \"a moment ago.\"",
        },
        {
          translation: "Godzilla is surely loved for more than just being big and strong.",
          before: "ゴジラが愛されているのは、ただ大きくて強いからではない",
          after: "。",
          options: ["はずがありません", "に違いありません", "わけにはいきません", "ことになりました"],
          answer: 1,
          grammarKey: "tobira-5-10",
          explanation:
            "〜に違いない = \"must be / I'm sure.\" 〜はずがない would flip the meaning (\"it can't be that it isn't...\").",
        },
      ],
      particle: [
        {
          text: "「ゴジラ」［と］いう名前［を］知らない人［は］少ないでしょう。",
          translation: "Few people haven't heard the name \"Godzilla.\"",
          explanation:
            "「X」という名前 = \"the name X\" (と quotes it). を marks what you know. は marks the topic, 知らない人.",
        },
        {
          text: "1954年3月、アメリカが太平洋［で］水爆の実験［を］しました。",
          translation: "In March 1954, the United States tested a hydrogen bomb in the Pacific.",
          explanation:
            "で marks where an action happens. を marks the object of する (実験をする).",
        },
        {
          text: "近く［で］魚［を］とっていた日本の船の人達が、その影響［で］病気［に］なってしまいました。",
          translation: "The crew of a Japanese boat fishing nearby fell ill from its effects.",
          explanation:
            "近くで = where they were fishing. 影響で = \"because of the effects\" (で for a cause). 病気になる = \"to become ill.\"",
        },
        {
          text: "この事件［を］もとにして作られたのが、同じ年［の］11月［に］公開された『ゴジラ』です。",
          translation: "The film based on this incident was Godzilla, released that November.",
          explanation:
            "〜をもとにして always takes を. の connects nouns (同じ年の11月). Dates take に.",
        },
        {
          text: "900万人以上［が］映画館［に］入り、大ヒットになりました。",
          translation: "More than nine million people went to see it, and it became a huge hit.",
          explanation:
            "が marks who went in. 入る takes に for the place you enter.",
        },
        {
          text: "俳優［が］重い着ぐるみ［を］着て、小さく作った町［の］中を動いたのです。",
          translation: "An actor put on the heavy suit and moved through a miniature city.",
          explanation:
            "が marks who did it. を marks what you put on (着る). の connects nouns: 町の中 = \"inside the town.\"",
        },
        {
          text: "他の怪獣［と］戦って、子ども達［の］ヒーロー［に］なった時代もありました。",
          translation: "There was a time when Godzilla fought other monsters and became a hero to kids.",
          explanation:
            "〜と戦う = \"to fight (with) ~.\" の connects nouns: 子ども達のヒーロー. 〜になる = \"to become ~.\"",
        },
        {
          text: "『ゴジラ-1.0』は、戦争が終わったばかりの日本［を］舞台［に］しました。",
          translation: "Godzilla Minus One used Japan just after the war as its setting.",
          explanation:
            "〜を舞台にする = \"to make ~ the setting\" (を + に).",
        },
      ],
      rearrange: [
        {
          translation: "It's a name made from \"gorilla\" and \"whale.\"",
          chunks: ["ゴリラと", "クジラを", "もとにして", "作られた", "名前です"],
          grammarKey: "tobira-5-11",
          hint: "「〜をもとにして」を使って",
        },
        {
          translation: "Unlike today's films, everything was made by hand.",
          chunks: ["今の映画と", "違って", "すべて手で", "作られていました"],
          grammarKey: "tobira-5-12",
          hint: "「N と違って」を使って",
        },
        {
          translation: "At least 30 films have been made in Japan alone.",
          chunks: ["日本だけで", "30本は", "作られて", "います"],
          grammarKey: "tobira-5-3",
          hint: "「30本は」(少なくとも30本) を使って",
        },
        {
          translation: "It surely isn't just because Godzilla is big and strong.",
          chunks: ["ただ大きくて", "強いから", "ではない", "に違いありません"],
          grammarKey: "tobira-5-10",
          hint: "「〜に違いない」を使って",
        },
      ],
      reading: [
        {
          question: "1954年3月に、どんなことが起きましたか。",
          answer:
            "アメリカが太平洋で水爆の実験をした。ところが、近くで魚をとっていた日本の船「第五福竜丸」の人達が、その影響で病気になってしまった。",
          hints: ["水爆", "実験", "船", "影響", "病気"],
        },
        {
          question: "最初の映画『ゴジラ』は、何をもとにして作られましたか。映画の中のゴジラは、どんな怪獣ですか。",
          answer:
            "第五福竜丸の事件をもとにして作られた。水爆の実験で目を覚まし、東京の町をこわしていく怪獣。",
          hints: ["事件", "もとにして", "目を覚ます", "東京", "こわす"],
        },
        {
          question: "当時のゴジラ映画は、どうやって作られていましたか。今の映画と違うところは何ですか。",
          answer:
            "CGがなかったので、俳優が重い着ぐるみを着て、小さく作った町の中を動いた。今の映画と違って、ビルも電車もすべて手で作られていた。",
          hints: ["CG", "俳優", "着ぐるみ", "動く", "手で"],
        },
        {
          question: "その後、ゴジラはどのように変わっていきましたか。二つ挙げてください。",
          answer:
            "①シリーズ化して日本だけで30本は作られた。他の怪獣と戦って、子ども達のヒーローになった時代もあった。②ハリウッドでも映画になり、国際的なキャラクターになった。（体も50メートルから100メートル以上に大きくなった。）",
          hints: ["シリーズ化", "ヒーロー", "ハリウッド", "国際的", "以上"],
        },
        {
          question: "『ゴジラ-1.0』は、どんな映画ですか。どうしてすごいと言えますか。",
          answer:
            "最初の映画よりも前の、戦争が終わったばかりの日本を舞台にした映画。ハリウッド映画よりずっと少ないお金で作られたのに、2024年にアカデミー賞の視覚効果賞を取った。日本映画として初めてだった。",
          hints: ["舞台", "比べる", "少ないお金", "ついに", "初めて"],
        },
        {
          question: "この記事を書いた人は、ゴジラが70年たっても愛されている理由を何だと考えていますか。",
          answer:
            "ただ大きくて強いからではなく、ゴジラにはその時代の人達の不安が映っているから、と考えている。",
          hints: ["大きくて強い", "違いない", "時代", "不安", "映る"],
        },
      ],
    },
  },
  {
    // Dominik (passed N3; N2 in 2027). Travel series 「Dominikの日本旅」 #1.
    // N2 grammar group: 〜ものの / 〜からといって / 〜ざるを得ない. N3 forms
    // (〜わけではない etc.) appear only as supporting language.
    id: "tabi-hakone-onsen",
    title: "箱根の温泉で",
    subtitle: "Dominikの日本旅 ① 〜ものの／〜からといって／〜ざるを得ない",
    date: "2026-11-20",
    text: `チェックイン

先月、友人に勧められて、箱根の小さな旅館に泊まった。日本の温泉には何度も入ったことがあるものの、旅館に一人で泊まるのは初めてだった。

チェックインのとき、女将さんが館内の決まりを丁寧に説明してくれた。浴衣は自由に着ていいが、タオルを湯船に入れてはいけないそうだ。正直に言うと、細かいルールが多くて面倒だと思ったが、守らざるを得ない。でも、ルールが多いからといって、堅苦しい場所だというわけではない。みんなで同じお湯を気持ちよく使うためにあるのだ。

露天風呂で

夕食の後、露天風呂に入ると、隣にいた年配の男性が話しかけてきた。「入れ墨があるからといって、どこの温泉にも入れないわけではないよ」と教えてくれた。

帰る日

翌朝、もう一泊したいと思ったものの、急に仕事が入ったので、予定より早く帰らざるを得なかった。帰りの電車で、次はどの温泉に行こうかと考えていた。`,
    headings: ["チェックイン", "露天風呂で", "帰る日"],
    focusGrammar: [
      {
        label: "〜ものの",
        level: "N2",
        form: "普通形＋ものの（な形容詞・名詞は「な／である」＋ものの）",
        meaning: "〜けれども。前のことから期待される結果にならない。",
        meaningEn: "although; but (what you'd expect doesn't follow)",
        caution: "後ろに意志・依頼・命令は来ない（×高いものの、買おう）。",
        register: "書き言葉寄り。話すときは「〜けど」が自然。",
        differences: [
          {
            form: "〜けど／けれども",
            note: "いちばん一般的で、会話でも自然。もののは書き言葉寄り。",
            example: "高いけど、買った。",
          },
          {
            form: "〜のに",
            note: "話し手の不満や驚きが入る。もののは事実をもっと淡々と述べる。",
            example: "勉強したのに、落ちた。／勉強したものの、合格できなかった。",
          },
        ],
        example: "日本の温泉には何度も入ったことがあるものの、旅館に一人で泊まるのは初めてだった。",
        pattern: "ものの",
      },
      {
        label: "〜からといって",
        level: "N2",
        form: "普通形＋からといって",
        meaning: "〜という理由だけで、後ろのことが必ず言えるわけではない。",
        meaningEn: "just because X, it doesn't follow that Y",
        caution: "後ろはふつう否定・部分否定（〜わけではない／〜とは限らない／〜ない）。×日本人だからといって、日本語を教えるのが上手だ。",
        register: "かたすぎず、会話でもよく使う。",
        differences: [
          {
            form: "〜から",
            note: "理由から結果をそのまま言う。",
            example: "雨だから、行かない。",
          },
          {
            form: "〜からといって",
            note: "その理由だけで結果が決まることを打ち消す。",
            example: "雨だからといって、行かないわけではない。",
          },
          {
            form: "〜からって／だからって",
            note: "会話でのくだけた言い方。",
            example: "雨だからって、休まないよ。",
          },
        ],
        example: "でも、ルールが多いからといって、堅苦しい場所だというわけではない。",
        pattern: "からといって",
      },
      {
        label: "〜ざるを得ない",
        level: "N2",
        form: "ない形の語幹＋ざるを得ない（する → せざるを得ない）",
        meaning: "したくないが、ほかに方法がないので、しなければならない。",
        meaningEn: "have no choice but to (done unwillingly)",
        caution: "自分がしたいことには使わない（×楽しいので、旅行に行かざるを得ない）。",
        register: "かたい、書き言葉寄り。会話では「〜しかない」「〜なきゃいけない」が柔らかい。",
        differences: [
          {
            form: "〜なければならない",
            note: "義務やルール。気持ちは入らない。",
            example: "パスポートを見せなければならない。",
          },
          {
            form: "〜しかない",
            note: "ほかに方法がない。会話的。",
            example: "終電がないから、歩くしかない。",
          },
          {
            form: "〜ざるを得ない",
            note: "状況のせいで、したくないことをする。かたい言い方。",
            example: "台風で、旅行を中止せざるを得なかった。",
          },
          {
            form: "〜ないわけにはいかない（N3・既習）",
            note: "社会的な関係や立場から、しなければならない。（比較用）",
            example: "先生に誘われたので、行かないわけにはいかない。",
          },
        ],
        example: "翌朝、もう一泊したいと思ったものの、急に仕事が入ったので、予定より早く帰らざるを得なかった。",
        pattern: "[ぁ-ん]?ざるを得(?:ない|なかった)",
      },
    ],
    annotations: {
      // kuromoji misreads these; pin the readings.
      日本: { reading: "にほん", pos: "固有名詞", meaning: "Japan", readingOnly: true },
      一人: { reading: "ひとり", pos: "名詞", meaning: "alone; one person", readingOnly: true },
      後: { reading: "あと", pos: "名詞", meaning: "after", readingOnly: true },
      入れない: {
        reading: "はいれない",
        pos: "動詞（五段）",
        meaning: "can't go in",
        readingOnly: true,
      },
      箱根: { reading: "はこね", pos: "固有名詞", meaning: "Hakone (hot-spring town near Mt. Fuji)", readingOnly: true },
      // Used in the 今回の文法 box.
      普通形: { reading: "ふつうけい", pos: "名詞", meaning: "plain form", readingOnly: true },
      ない形: { reading: "ないけい", pos: "名詞", meaning: "ない-form", readingOnly: true },
      日本人: { reading: "にほんじん", pos: "名詞", meaning: "Japanese person", readingOnly: true },

      // Grammar points of this episode (N2).
      ものの: {
        reading: "ものの",
        pos: "接続助詞（N2）",
        meaning: "although; but (what you'd expect doesn't follow)",
        note: "普通形（な形容詞は「な／である」）＋ものの。書き言葉寄りで、話すときは「〜けど」が自然。後ろに意志や依頼（〜よう、〜てください）は来ない。",
        examples: [
          { ja: "温泉の入り方を本で読んだものの、実際に入るとやっぱり緊張した。", en: "Although I'd read how to use an onsen in a book, I was still nervous when I actually got in." },
        ],
      },
      からといって: {
        reading: "からといって",
        pos: "文型（N2）",
        meaning: "just because ~ (it doesn't follow that ~)",
        note: "普通形＋からといって。後ろはふつう「〜わけではない」「〜とは限らない」「〜ない」などの否定。会話でもよく使う。",
        examples: [
          { ja: "京都に住んでいるからといって、お寺に詳しいわけではない。", en: "Just because I live in Kyoto doesn't mean I know a lot about temples." },
        ],
      },
      ざるを得: {
        reading: "ざるをえ",
        pos: "文型（N2）",
        meaning: "have no choice but to (unwillingly)",
        note: "ない形の語幹＋ざるを得ない（する→せざるを得ない）。したくないが、しかたなくする。かたい言い方で、会話では「〜しかない」が柔らかい。",
        examples: [
          { ja: "電車が止まったので、タクシーで行かざるを得なかった。", en: "The trains stopped, so I had no choice but to take a taxi." },
        ],
      },

      // Vocabulary.
      友人: { reading: "ゆうじん", pos: "名詞", meaning: "friend", note: "「友だち」より少しかたい言い方。書き言葉やていねいな場面で使う。" },
      勧める: {
        reading: "すすめる",
        pos: "動詞（一段）",
        meaning: "to recommend; to suggest",
        note: "「友人に勧められて」＝友人が「いいよ」と言ったので。お酒や食べ物を「どうぞ」と出すときにも使う。",
      },
      旅館: {
        reading: "りょかん",
        pos: "名詞",
        meaning: "ryokan; traditional Japanese inn",
        note: "畳の部屋・浴衣・温泉・夕食と朝食が付くことが多い、日本式のホテル。",
      },
      泊まる: { reading: "とまる", pos: "動詞（五段）", meaning: "to stay (overnight)" },
      温泉: { reading: "おんせん", pos: "名詞", meaning: "hot spring; onsen" },
      女将: {
        reading: "おかみ",
        pos: "名詞",
        meaning: "proprietress (of a ryokan or restaurant)",
        note: "旅館や料亭をまとめる女性。客には「女将さん」と「さん」を付けて呼ぶ。",
      },
      館内: { reading: "かんない", pos: "名詞", meaning: "inside the building / inn" },
      決まり: { reading: "きまり", pos: "名詞", meaning: "rule; regulation", note: "「ルール」とほぼ同じ意味。" },
      丁寧: { reading: "ていねい", pos: "な形容詞", meaning: "polite; careful; thorough" },
      浴衣: {
        reading: "ゆかた",
        pos: "名詞",
        meaning: "yukata; light cotton kimono",
        note: "旅館では部屋着・寝間着として用意されていることが多い。館内はそのまま歩いてよいことが多い。",
      },
      湯船: {
        reading: "ゆぶね",
        pos: "名詞",
        meaning: "bathtub; the bath (hot water you soak in)",
        note: "体を洗う場所ではなく、お湯につかる所。タオルは湯船に入れないのがマナー。",
      },
      正直: {
        reading: "しょうじき",
        pos: "な形容詞・名詞",
        meaning: "honest",
        note: "「正直に言うと／正直（言って）」で「本当のことを言うと」。",
      },
      細かい: { reading: "こまかい", pos: "い形容詞", meaning: "detailed; minute; fussy" },
      面倒: {
        reading: "めんどう",
        pos: "な形容詞・名詞",
        meaning: "troublesome; a hassle",
        note: "手間がかかって、やりたくない気持ち。会話では「めんどくさい」とも言う。",
      },
      守る: {
        reading: "まもる",
        pos: "動詞（五段）",
        meaning: "to keep (a rule / promise); to protect",
        note: "「ルールを守る」「約束を守る」。",
      },
      堅苦しい: {
        reading: "かたくるしい",
        pos: "い形容詞",
        meaning: "stiff; formal; uptight",
        note: "ルールやマナーが多くて、気楽にできない感じ。「堅苦しい挨拶は抜きにしましょう」。",
      },
      お湯: { reading: "おゆ", pos: "名詞", meaning: "hot water (here: the onsen water)" },
      露天風呂: {
        reading: "ろてんぶろ",
        pos: "名詞",
        meaning: "open-air bath",
        note: "屋根のない外のお風呂。「露天」＝屋根のない外。",
      },
      年配: {
        reading: "ねんぱい",
        pos: "名詞",
        meaning: "elderly; middle-aged and older",
        note: "「お年寄り」よりていねいで、60代くらいの人にも使いやすい。「年配の男性／方」。",
      },
      話しかける: {
        reading: "はなしかける",
        pos: "動詞（一段）",
        meaning: "to start talking to (someone)",
        note: "知らない人に自分から話し始めること。「〜てくる」で、相手から自分の方へ。",
      },
      入れ墨: {
        reading: "いれずみ",
        pos: "名詞",
        meaning: "tattoo",
        note: "「タトゥー」とも言う。入れ墨がある人は入れない温泉もあるが、シールで隠せばいい所や、気にしない所も増えている。",
      },
      翌朝: { reading: "よくあさ", pos: "名詞", meaning: "the next morning", note: "「次の日の朝」。「翌日（よくじつ）」も同じ「翌」。" },
      一泊: {
        reading: "いっぱく",
        pos: "名詞・する動詞",
        meaning: "one night's stay",
        note: "「一泊二日（いっぱくふつか）」のように旅行の長さを言う。二泊（にはく）、三泊（さんぱく）。",
      },
      急に: { reading: "きゅうに", pos: "副詞", meaning: "suddenly; unexpectedly" },
      予定: { reading: "よてい", pos: "名詞・する動詞", meaning: "plan; schedule" },
    },
    translations: {
      "先月、友人に勧められて、箱根の小さな旅館に泊まった。":
        "Last month, on a friend's recommendation, I stayed at a small ryokan in Hakone.",
      "日本の温泉には何度も入ったことがあるものの、旅館に一人で泊まるのは初めてだった。":
        "Although I'd been to Japanese hot springs many times, it was my first time staying at a ryokan on my own.",
      "チェックインのとき、女将さんが館内の決まりを丁寧に説明してくれた。":
        "When I checked in, the proprietress carefully explained the house rules.",
      "浴衣は自由に着ていいが、タオルを湯船に入れてはいけないそうだ。":
        "You're free to wear the yukata, but apparently you mustn't put your towel in the bath.",
      "正直に言うと、細かいルールが多くて面倒だと思ったが、守らざるを得ない。":
        "To be honest, I thought all the fussy rules were a hassle, but I had no choice but to follow them.",
      "でも、ルールが多いからといって、堅苦しい場所だというわけではない。":
        "But just because there are a lot of rules doesn't mean it's a stiff, uptight place.",
      "みんなで同じお湯を気持ちよく使うためにあるのだ。":
        "They exist so that everyone can share the same water comfortably.",
      "夕食の後、露天風呂に入ると、隣にいた年配の男性が話しかけてきた。":
        "After dinner, when I got into the open-air bath, an older man next to me started talking to me.",
      "「入れ墨があるからといって、どこの温泉にも入れないわけではないよ」と教えてくれた。":
        "He told me, \"Just because you have a tattoo doesn't mean you can't get into any onsen, you know.\"",
      "翌朝、もう一泊したいと思ったものの、急に仕事が入ったので、予定より早く帰らざるを得なかった。":
        "The next morning I wanted to stay one more night, but some work came up suddenly, so I had no choice but to go home earlier than planned.",
      "帰りの電車で、次はどの温泉に行こうかと考えていた。":
        "On the train home, I was already thinking about which onsen to go to next.",
    },
    translationPractice: [
      "日本の温泉には何度も入ったことがあるものの、旅館に一人で泊まるのは初めてだった。",
      "正直に言うと、細かいルールが多くて面倒だと思ったが、守らざるを得ない。",
      "でも、ルールが多いからといって、堅苦しい場所だというわけではない。",
      "「入れ墨があるからといって、どこの温泉にも入れないわけではないよ」と教えてくれた。",
      "翌朝、もう一泊したいと思ったものの、急に仕事が入ったので、予定より早く帰らざるを得なかった。",
    ],
    quiz: {
      cloze: [
        {
          before: "先月、友人に",
          after: "、箱根の小さな旅館に泊まった。",
          options: ["守られて", "勧められて", "話しかけられて", "説明されて"],
          answer: 1,
          explanation: "友人が「いいよ、行ってみて」と言ったので、「勧める」の受け身「勧められて」。",
        },
        {
          before: "チェックインのとき、",
          after: "さんが館内の決まりを丁寧に説明してくれた。",
          options: ["年配", "友人", "女将", "男性"],
          answer: 2,
          explanation: "旅館をまとめる女性は「女将（おかみ）」。客は「女将さん」と呼ぶ。",
        },
        {
          before: "浴衣は自由に着ていいが、タオルを",
          after: "に入れてはいけないそうだ。",
          options: ["館内", "電車", "旅館", "湯船"],
          answer: 3,
          explanation: "「湯船」はお湯につかる所。タオルを入れないのが温泉のマナー。",
        },
        {
          before: "正直に言うと、細かいルールが多くて",
          after: "だと思ったが、守らざるを得ない。",
          options: ["面倒", "丁寧", "自由", "正直"],
          answer: 0,
          explanation: "ルールが多くて大変だ、やりたくないという気持ちは「面倒」。",
        },
        {
          before: "でも、ルールが多いからといって、",
          after: "場所だというわけではない。",
          options: ["小さな", "堅苦しい", "細かい", "同じ"],
          answer: 1,
          explanation: "ルールが多くて気楽にできない感じは「堅苦しい」。",
        },
        {
          before: "夕食の後、",
          after: "に入ると、隣にいた年配の男性が話しかけてきた。",
          options: ["館内", "露天風呂", "旅館", "浴衣"],
          answer: 1,
          explanation: "外にある、屋根のないお風呂は「露天風呂」。",
        },
        {
          before: "「",
          after: "があるからといって、どこの温泉にも入れないわけではないよ」",
          options: ["浴衣", "決まり", "入れ墨", "仕事"],
          answer: 2,
          explanation: "温泉によっては「入れ墨（タトゥー）」がある人は入れないことがある。",
        },
        {
          before: "翌朝、もう",
          after: "したいと思ったものの、急に仕事が入ったので、予定より早く帰らざるを得なかった。",
          options: ["説明", "年配", "正直", "一泊"],
          answer: 3,
          explanation: "もう一晩泊まりたかったので「もう一泊（いっぱく）したい」。",
        },
      ],
      grammarChoice: [
        // From the article.
        {
          translation:
            "Although I'd been to Japanese hot springs many times, it was my first time staying at a ryokan alone.",
          before: "日本の温泉には何度も入ったことがある",
          after: "、旅館に一人で泊まるのは初めてだった。",
          options: ["からといって", "ものの", "ので", "ざるを得ず"],
          answer: 1,
          explanation:
            "ものの = \"although\": the second half isn't what you'd expect from the first. It's written-style; in speech you'd say 〜けど.",
        },
        {
          translation: "I thought the rules were a hassle, but I had no choice but to follow them.",
          before: "細かいルールが多くて面倒だと思ったが、守ら",
          after: "。",
          options: ["ないものの", "ずにはいられない", "ざるを得ない", "ないからといって"],
          answer: 2,
          explanation:
            "ざるを得ない = you don't want to, but there's no other way. ずにはいられない means you can't stop yourself from doing something.",
        },
        {
          translation: "Just because you have a tattoo doesn't mean you can't get into any onsen.",
          before: "「入れ墨がある",
          after: "、どこの温泉にも入れないわけではないよ」と教えてくれた。",
          options: ["ものの", "からといって", "ので", "ざるを得ず"],
          answer: 1,
          explanation:
            "からといって = \"just because ~\". The second half denies what you'd assume (〜わけではない).",
        },
        // 使い分け: choose between the three.
        {
          translation: "Although it was raining, the match wasn't called off.",
          before: "雨が降っていた",
          after: "、試合は中止にならなかった。",
          options: ["からといって", "ざるを得ず", "ものの", "ために"],
          answer: 2,
          explanation:
            "You'd expect rain to stop the match, but it didn't → ものの (\"although\").",
        },
        {
          translation: "Just because someone is a foreigner doesn't mean they can't eat Japanese food.",
          before: "外国人だ",
          after: "、みんな日本料理が苦手なわけではない。",
          options: ["ものの", "からといって", "ので", "ざるを得ず"],
          answer: 1,
          explanation:
            "〜からといって〜わけではない = \"just because ~ doesn't mean ~\".",
        },
        {
          translation: "The trains stopped, so I had no choice but to take a taxi.",
          before: "電車が止まってしまったので、タクシーで行か",
          after: "。",
          options: ["ないものの", "ざるを得なかった", "ずにはいられなかった", "ないからといって"],
          answer: 1,
          explanation:
            "You didn't want to pay for a taxi, but there was no other way → 行かざるを得なかった.",
        },
        {
          translation: "Because of the heavy snow, we had no choice but to cancel the trip.",
          before: "大雪で、旅行を中止",
          after: "。",
          options: ["しざるを得なかった", "さざるを得なかった", "せざるを得なかった", "するものの"],
          answer: 2,
          explanation:
            "する becomes せ before ざるを得ない: 中止せざるを得ない.",
        },
        // Spot the mistake: pick the natural form.
        {
          translation: "The tickets are expensive, but let's go together.",
          before: "チケットは高い",
          after: "、一緒に行こう。",
          options: ["ものの", "からといって", "けど", "ざるを得ず"],
          answer: 2,
          explanation:
            "ものの can't be followed by an invitation or your own will (〜よう, 〜てください). Use けど: 高いけど、一緒に行こう.",
        },
        {
          translation: "Just because someone is Japanese doesn't mean they're good at teaching Japanese.",
          before: "日本人だからといって、日本語を教えるのが",
          after: "。",
          options: ["上手だ", "上手だとは限らない", "上手にならざるを得ない", "上手なものの"],
          answer: 1,
          explanation:
            "からといって needs a negative or partial denial after it (〜とは限らない, 〜わけではない). 「〜からといって、上手だ」 is wrong.",
        },
        {
          translation: "It's fun, so I want to go on a trip.",
          before: "楽しいので、旅行に",
          after: "。",
          options: ["行かざるを得ない", "行きたい", "行かないものの", "行くからといって"],
          answer: 1,
          explanation:
            "ざるを得ない is only for things you do unwillingly, so it can't follow 楽しいので. Say 行きたい.",
        },
      ],
      reading: [
        {
          question: "旅館に泊まる前、温泉や旅館についてどんな経験がありましたか。",
          answer: "日本の温泉には何度も入ったことがあったが、旅館に一人で泊まるのは初めてだった。",
          hints: ["何度も", "ものの", "一人で", "初めて"],
        },
        {
          question: "チェックインのとき、女将さんはどんな決まりを説明しましたか。",
          answer: "浴衣は自由に着ていいが、タオルを湯船に入れてはいけないということ。",
          hints: ["浴衣", "自由に", "タオル", "湯船"],
        },
        {
          question: "筆者は温泉のルールについて、最初どう思いましたか。今はどう考えていますか。",
          answer: "最初は細かいルールが多くて面倒だと思った。でも、ルールはみんなで同じお湯を気持ちよく使うためにあると考えている。",
          hints: ["面倒", "からといって", "同じお湯", "気持ちよく"],
        },
        {
          question: "露天風呂で、年配の男性は入れ墨について何と言いましたか。",
          answer: "入れ墨があっても、どこの温泉にも入れないわけではないと教えてくれた。",
          hints: ["入れ墨", "からといって", "入れない"],
        },
        {
          question: "翌朝、筆者はどうしてもう一泊しなかったのですか。",
          answer: "急に仕事が入ったので、予定より早く帰らなければならなかったから。",
          hints: ["急に", "仕事", "予定", "ざるを得ない"],
        },
      ],
    },
  },
  {
    id: "aaron-godzilla",
    title: "ゴジラの70年",
    subtitle: "怪獣映画の歴史",
    date: "2026-11-28",
    text: `日本の怪獣と言えば、やはりゴジラでしょう。ゴジラは、恐竜のような姿をした、口から熱線を吐く怪獣です。1954年に最初の映画が作られてから70年以上、日本だけでなく世界中の人に愛されてきました。

最初の『ゴジラ』は、子ども向けの映画ではなく、とても暗い映画でした。当時の日本人にとって、戦争や核爆弾の記憶はまだ新しいものでした。それに、同じ年には、アメリカの水爆実験のために、日本の漁船の人たちが病気になる事件も起きていました。映画の中のゴジラは、核実験で目を覚まし、首都・東京を壊す怪獣として描かれています。つまり、ゴジラというのは、人間が作った恐ろしい力のことだったのです。

撮影の方法も、今とは大きく違いました。CGがない時代だったので、俳優がゴムでできた重い着ぐるみを着て、小さく作った町の中を歩きました。中に入る俳優は、暑さや重さに耐えながら演技をしなければなりませんでした。こうして、怪獣映画という新しいジャンルが生まれたのです。

1960年代に入ると、ゴジラは他の怪獣と戦い始め、子どもたちのヒーローとして人気が出るようになりました。怖い怪獣だったゴジラが、町を守る味方になったのです。そのため、ゴジラのイメージは世代によって違うと言われています。

最近では、2016年の『シン・ゴジラ』が、政府の会議の様子をリアルに表現したことで知られています。そして2023年の『ゴジラ-1.0』は、ハリウッド映画よりずっと少ない予算で作られましたが、アカデミー賞の視覚効果賞を取りました。日本映画としては初めての受賞で、字幕で見たアメリカの観客の間でも評判になりました。

これからゴジラを見るなら、まず1954年の白黒の映画がおすすめです。ただ、小さい子どもと一緒に見るなら、あまり怖くない1960年代の作品のほうがいいかもしれません。`,
    targetGrammar: [
      "tobira-1-1", // Nでできる
      "tobira-1-2", // Adj-stem＋さ
      "tobira-1-3", // Nのように
      "tobira-1-4", // 〜で知られている
      "tobira-1-8", // V-masu始める
      "tobira-1-10", // 〜と言われている
      "tobira-1-11", // 〜と言えば
      "tobira-1-13", // 〜というのは〜のこと
      "tobira-1-14", // 〜だけでなく〜も
      "tobira-2-1", // 〜なければならない
      "tobira-2-4", // Nにとって
      "tobira-2-7", // 〜ため(に) reason
      "tobira-2-11", // 〜ようになる
      "tobira-2-15", // AではなくB
      "tobira-3-4", // それに
      "tobira-3-5", // 〜なら
      "tobira-3-6", // 〜として
      "tobira-3-8", // 〜をしたN
    ],
    targetVocab: ["核爆弾", "首都", "撮影", "演技", "ジャンル", "世代", "表現", "予算", "効果", "字幕", "評判"],
    annotations: {
      "日本": { reading: "にほん", pos: "固有名詞", meaning: "Japan", readingOnly: true },
      "日本人": { reading: "にほんじん", pos: "名詞", meaning: "Japanese people", readingOnly: true },
      "他": { reading: "ほか", pos: "名詞", meaning: "other", readingOnly: true },
      "間": { reading: "あいだ", pos: "名詞", meaning: "among; between", readingOnly: true },
      "怪獣": { reading: "かいじゅう", pos: "名詞", meaning: "(giant) monster; kaiju", note: "ゴジラのような、大きくて不思議な生き物。" },
      "恐竜": { reading: "きょうりゅう", pos: "名詞", meaning: "dinosaur" },
      "姿": { reading: "すがた", pos: "名詞", meaning: "figure; appearance; shape", note: "「〜をした姿」で見た目を説明する。" },
      "熱線": { reading: "ねっせん", pos: "名詞", meaning: "heat ray", note: "ゴジラが口から吐く光のこと。" },
      "吐く": { reading: "はく", pos: "動詞（五段）", meaning: "to breathe out; to spit; to vomit" },
      "記憶": { reading: "きおく", pos: "名詞・する動詞", meaning: "memory" },
      "核爆弾": { reading: "かくばくだん", pos: "名詞", meaning: "nuclear bomb", note: "広島・長崎に落とされたのは「原子爆弾（原爆）」。" },
      "水爆実験": { reading: "すいばくじっけん", pos: "名詞", meaning: "hydrogen bomb test", note: "1954年3月、太平洋のビキニ環礁で行われた。" },
      "漁船": { reading: "ぎょせん", pos: "名詞", meaning: "fishing boat", note: "「漁業」の「漁」＋「船」。" },
      "事件": { reading: "じけん", pos: "名詞", meaning: "incident; case" },
      "核実験": { reading: "かくじっけん", pos: "名詞", meaning: "nuclear test" },
      "覚ます": { reading: "さます", pos: "動詞（五段）", meaning: "to wake (someone/something) up", note: "「目を覚ます」で「起きる・目がさめる」。" },
      "首都": { reading: "しゅと", pos: "名詞", meaning: "capital (city)" },
      "壊す": { reading: "こわす", pos: "動詞（五段）", meaning: "to destroy; to break" },
      "描く": { reading: "えがく", pos: "動詞（五段）", meaning: "to depict; to portray", note: "「描かれる」で「（映画や本の中で）〜として表される」。" },
      "恐ろしい": { reading: "おそろしい", pos: "形容詞", meaning: "terrifying; frightening", note: "「怖い」よりかたい言い方。" },
      "撮影": { reading: "さつえい", pos: "名詞・する動詞", meaning: "filming; shooting" },
      "俳優": { reading: "はいゆう", pos: "名詞", meaning: "actor" },
      "着ぐるみ": { reading: "きぐるみ", pos: "名詞", meaning: "full-body costume; suit", note: "人が中に入って動かす、動物やキャラクターの衣装。" },
      "耐える": { reading: "たえる", pos: "動詞（一段）", meaning: "to endure; to bear" },
      "演技": { reading: "えんぎ", pos: "名詞・する動詞", meaning: "acting; performance" },
      "ジャンル": { reading: "ジャンル", pos: "名詞", meaning: "genre" },
      "戦う": { reading: "たたかう", pos: "動詞（五段）", meaning: "to fight" },
      "味方": { reading: "みかた", pos: "名詞", meaning: "ally; someone on your side", note: "反対は「敵（てき）」。" },
      "世代": { reading: "せだい", pos: "名詞", meaning: "generation" },
      "政府": { reading: "せいふ", pos: "名詞", meaning: "government" },
      "表現": { reading: "ひょうげん", pos: "名詞・する動詞", meaning: "expression; depiction" },
      "予算": { reading: "よさん", pos: "名詞", meaning: "budget" },
      "視覚効果賞": { reading: "しかくこうかしょう", pos: "名詞", meaning: "(Academy Award for) Best Visual Effects", note: "「視覚効果」は CG などの見た目の効果。" },
      "受賞": { reading: "じゅしょう", pos: "名詞・する動詞", meaning: "winning an award" },
      "字幕": { reading: "じまく", pos: "名詞", meaning: "subtitles" },
      "観客": { reading: "かんきゃく", pos: "名詞", meaning: "audience" },
      "評判": { reading: "ひょうばん", pos: "名詞", meaning: "reputation; talk of the town", note: "「評判になる」で「多くの人の間で話題になる」。" },
      "白黒": { reading: "しろくろ", pos: "名詞", meaning: "black-and-white" },
      "作品": { reading: "さくひん", pos: "名詞", meaning: "work (of art, film, etc.)" },
    },
    translations: {
      "日本の怪獣と言えば、やはりゴジラでしょう。":
        "Speaking of Japanese monsters, it has to be Godzilla.",
      "ゴジラは、恐竜のような姿をした、口から熱線を吐く怪獣です。":
        "Godzilla is a monster shaped like a dinosaur that breathes a heat ray from its mouth.",
      "1954年に最初の映画が作られてから70年以上、日本だけでなく世界中の人に愛されてきました。":
        "For more than 70 years since the first film was made in 1954, it has been loved not only in Japan but by people all over the world.",
      "最初の『ゴジラ』は、子ども向けの映画ではなく、とても暗い映画でした。":
        "The first \"Godzilla\" wasn't a film for children; it was a very dark film.",
      "当時の日本人にとって、戦争や核爆弾の記憶はまだ新しいものでした。":
        "For the Japanese people of the time, the memory of the war and the nuclear bombs was still fresh.",
      "それに、同じ年には、アメリカの水爆実験のために、日本の漁船の人たちが病気になる事件も起きていました。":
        "On top of that, that same year there was an incident in which the crew of a Japanese fishing boat fell ill because of an American hydrogen bomb test.",
      "映画の中のゴジラは、核実験で目を覚まし、首都・東京を壊す怪獣として描かれています。":
        "In the film, Godzilla is portrayed as a monster awakened by nuclear testing that destroys the capital, Tokyo.",
      "つまり、ゴジラというのは、人間が作った恐ろしい力のことだったのです。":
        "In other words, Godzilla stood for the terrifying power that humans had created.",
      "撮影の方法も、今とは大きく違いました。":
        "The way it was filmed was also very different from today.",
      "CGがない時代だったので、俳優がゴムでできた重い着ぐるみを着て、小さく作った町の中を歩きました。":
        "Since there was no CG back then, an actor wore a heavy rubber suit and walked through a miniature city.",
      "中に入る俳優は、暑さや重さに耐えながら演技をしなければなりませんでした。":
        "The actor inside had to perform while enduring the heat and the weight.",
      "こうして、怪獣映画という新しいジャンルが生まれたのです。":
        "And that's how a new genre, the monster movie, was born.",
      "1960年代に入ると、ゴジラは他の怪獣と戦い始め、子どもたちのヒーローとして人気が出るようになりました。":
        "In the 1960s, Godzilla started fighting other monsters and became popular as a hero for children.",
      "怖い怪獣だったゴジラが、町を守る味方になったのです。":
        "Godzilla, once a scary monster, had become an ally protecting the city.",
      "そのため、ゴジラのイメージは世代によって違うと言われています。":
        "That's why people say the image of Godzilla differs from generation to generation.",
      "最近では、2016年の『シン・ゴジラ』が、政府の会議の様子をリアルに表現したことで知られています。":
        "More recently, 2016's \"Shin Godzilla\" is known for its realistic portrayal of government meetings.",
      "そして2023年の『ゴジラ-1.0』は、ハリウッド映画よりずっと少ない予算で作られましたが、アカデミー賞の視覚効果賞を取りました。":
        "And 2023's \"Godzilla Minus One\" was made on a far smaller budget than Hollywood films, yet it won the Academy Award for Best Visual Effects.",
      "日本映画としては初めての受賞で、字幕で見たアメリカの観客の間でも評判になりました。":
        "It was the first win for a Japanese film, and it also became a hit among American audiences who watched it with subtitles.",
      "これからゴジラを見るなら、まず1954年の白黒の映画がおすすめです。":
        "If you're going to start watching Godzilla, I recommend beginning with the black-and-white 1954 film.",
      "ただ、小さい子どもと一緒に見るなら、あまり怖くない1960年代の作品のほうがいいかもしれません。":
        "But if you're watching with a small child, the less scary films from the 1960s might be better.",
    },
    translationPractice: [
      "1954年に最初の映画が作られてから70年以上、日本だけでなく世界中の人に愛されてきました。",
      "最初の『ゴジラ』は、子ども向けの映画ではなく、とても暗い映画でした。",
      "つまり、ゴジラというのは、人間が作った恐ろしい力のことだったのです。",
      "CGがない時代だったので、俳優がゴムでできた重い着ぐるみを着て、小さく作った町の中を歩きました。",
      "こうして、怪獣映画という新しいジャンルが生まれたのです。",
      "怖い怪獣だったゴジラが、町を守る味方になったのです。",
      "これからゴジラを見るなら、まず1954年の白黒の映画がおすすめです。",
      "ただ、小さい子どもと一緒に見るなら、あまり怖くない1960年代の作品のほうがいいかもしれません。",
    ],
    quiz: {
      cloze: [
        { before: "当時の日本人にとって、戦争や", after: "の記憶はまだ新しいものでした。", options: ["核爆弾", "着ぐるみ", "字幕", "予算"], answer: 0, explanation: "「核爆弾」は nuclear bomb。戦争の記憶と一緒に出てくる言葉です。" },
        { before: "映画の中のゴジラは、核実験で目を覚まし、", after: "・東京を壊す怪獣として描かれています。", options: ["首都", "政府", "世代", "観客"], answer: 0, explanation: "東京は日本の「首都」（capital）です。" },
        { before: "", after: "の方法も、今とは大きく違いました。", options: ["撮影", "受賞", "評判", "表現"], answer: 0, explanation: "映画を撮ることを「撮影」といいます。" },
        { before: "中に入る俳優は、暑さや重さに耐えながら", after: "をしなければなりませんでした。", options: ["演技", "撮影", "記憶", "予算"], answer: 0, explanation: "俳優が役になって動くことを「演技」といいます。" },
        { before: "こうして、怪獣映画という新しい", after: "が生まれたのです。", options: ["ジャンル", "世代", "作品", "観客"], answer: 0, explanation: "映画や音楽の種類を「ジャンル」といいます。" },
        { before: "そのため、ゴジラのイメージは", after: "によって違うと言われています。", options: ["世代", "首都", "予算", "字幕"], answer: 0, explanation: "生まれた年が近い人たちのグループを「世代」といいます。" },
        { before: "ハリウッド映画よりずっと少ない", after: "で作られましたが、アカデミー賞の視覚効果賞を取りました。", options: ["予算", "観客", "評判", "演技"], answer: 0, explanation: "映画を作るために使えるお金を「予算」といいます。" },
        { before: "字幕で見たアメリカの観客の間でも", after: "になりました。", options: ["評判", "表現", "味方", "記憶"], answer: 0, explanation: "「評判になる」で、多くの人の間で話題になることです。" },
      ],
      grammarChoice: [
        {
          translation: "Speaking of Japanese monsters, it has to be Godzilla.",
          before: "日本の怪獣",
          after: "、やはりゴジラでしょう。",
          options: ["と言えば", "にとって", "として", "なら"],
          answer: 0,
          grammarKey: "tobira-1-11",
          explanation: "Xと言えば = \"speaking of X\": it brings up the first thing that comes to mind.",
        },
        {
          translation: "Godzilla is a monster shaped like a dinosaur that breathes a heat ray.",
          before: "ゴジラは、恐竜のような姿",
          after: "、口から熱線を吐く怪獣です。",
          options: ["をした", "にした", "がした", "でした"],
          answer: 0,
          grammarKey: "tobira-3-8",
          explanation: "〜をしたN describes what something looks like: 恐竜のような姿をした怪獣 = a monster shaped like a dinosaur.",
        },
        {
          translation: "It has been loved not only in Japan but all over the world.",
          before: "1954年に最初の映画が作られてから70年以上、日本",
          after: "世界中の人に愛されてきました。",
          options: ["だけでなく", "ではなく", "として", "の代わりに"],
          answer: 0,
          grammarKey: "tobira-1-14",
          explanation: "AだけでなくBも = \"not only A but also B.\" ではなく would mean \"not A\" at all.",
        },
        {
          translation: "For the Japanese of the time, the memory of the war was still fresh.",
          before: "当時の日本人",
          after: "、戦争や核爆弾の記憶はまだ新しいものでした。",
          options: ["にとって", "として", "と言えば", "によって"],
          answer: 0,
          grammarKey: "tobira-2-4",
          explanation: "Nにとって = \"for N / from N's point of view.\"",
        },
        {
          translation: "In other words, Godzilla stood for the terrifying power humans had created.",
          before: "つまり、ゴジラ",
          after: "、人間が作った恐ろしい力のことだったのです。",
          options: ["というのは", "と言えば", "にとって", "なら"],
          answer: 0,
          grammarKey: "tobira-1-13",
          explanation: "XというのはYのことだ explains what X really means.",
        },
        {
          translation: "An actor wore a heavy suit made of rubber.",
          before: "CGがない時代だったので、俳優がゴム",
          after: "重い着ぐるみを着て、小さく作った町の中を歩きました。",
          options: ["でできた", "からできた", "として", "のような"],
          answer: 0,
          grammarKey: "tobira-1-1",
          explanation: "Nでできた = \"made of N\" when you can see the material. から is for materials you can't see in the result (e.g. wine from grapes).",
        },
        {
          translation: "Godzilla started fighting other monsters and became popular as a children's hero.",
          before: "1960年代に入ると、ゴジラは他の怪獣と戦い始め、子どもたちのヒーロー",
          after: "人気が出るようになりました。",
          options: ["として", "にとって", "のように", "によって"],
          answer: 0,
          grammarKey: "tobira-3-6",
          explanation: "Nとして = \"as N\" (in the role of N).",
        },
        {
          translation: "If you're watching with a small child, the 1960s films might be better.",
          before: "ただ、小さい子どもと一緒に見る",
          after: "、あまり怖くない1960年代の作品のほうがいいかもしれません。",
          options: ["なら", "ために", "として", "と言えば"],
          answer: 0,
          grammarKey: "tobira-3-5",
          explanation: "〜なら gives advice for a situation: \"if you're going to ~, then ...\"",
        },
      ],
      particle: [
        { text: "日本［の］怪獣［と］言えば、やはりゴジラでしょう。", translation: "Speaking of Japanese monsters, it has to be Godzilla.", explanation: "の links two nouns (日本の怪獣). と quotes the topic in 〜と言えば." },
        { text: "ゴジラ［は］、恐竜［の］ような姿［を］した、口［から］熱線［を］吐く怪獣です。", translation: "Godzilla is a monster shaped like a dinosaur that breathes a heat ray from its mouth.", explanation: "Nのような = \"like N.\" 姿をした uses を. から marks where something comes out from." },
        { text: "当時［の］日本人［に］とって、戦争［や］核爆弾［の］記憶［は］まだ新しいものでした。", translation: "For the Japanese of the time, the memory of the war and the nuclear bombs was still fresh.", explanation: "にとって = \"for.\" や lists examples (war, bombs, and so on)." },
        { text: "映画［の］中［の］ゴジラは、核実験［で］目［を］覚まし、首都・東京［を］壊す怪獣として描かれています。", translation: "In the film, Godzilla is portrayed as a monster awakened by nuclear testing that destroys Tokyo.", explanation: "で marks the cause (核実験で). 目を覚ます and 東京を壊す both take を." },
        { text: "撮影［の］方法［も］、今［と］［は］大きく違いました。", translation: "The way it was filmed was also very different from today.", explanation: "も = \"also.\" 〜と違う = \"different from ~\"; とは adds contrast." },
        { text: "中［に］入る俳優［は］、暑さ［や］重さ［に］耐えながら演技［を］しなければなりませんでした。", translation: "The actor inside had to perform while enduring the heat and the weight.", explanation: "中に入る: に marks where you go into. 〜に耐える = \"to endure ~\" takes に." },
        { text: "1960年代［に］入ると、ゴジラ［は］他［の］怪獣［と］戦い始め、子どもたち［の］ヒーローとして人気［が］出るようになりました。", translation: "In the 1960s, Godzilla started fighting other monsters and became popular as a children's hero.", explanation: "〜と戦う = \"fight (with/against) ~.\" 人気が出る = \"become popular.\"" },
        { text: "そのため、ゴジラ［の］イメージ［は］世代［に］よって違うと言われています。", translation: "That's why people say the image of Godzilla differs from generation to generation.", explanation: "Nによって違う = \"differs depending on N.\"" },
      ],
      rearrange: [
        { translation: "Speaking of summer, it has to be beer.", chunks: ["夏と", "言えば、", "やはり", "ビールでしょう"], grammarKey: "tobira-1-11", hint: "「〜と言えば」を使って" },
        { translation: "This is not a film but a book.", chunks: ["これは", "映画", "ではなく、", "本です"], grammarKey: "tobira-2-15", hint: "「AではなくB」を使って" },
        { translation: "I have to study while I work.", chunks: ["仕事を", "しながら、", "勉強", "しなければなりません"], grammarKey: "tobira-2-1", hint: "「〜なければならない」を使って" },
        { translation: "The baby started walking.", chunks: ["赤ちゃんが", "歩き", "始めました"], grammarKey: "tobira-1-8", hint: "「V-masu始める」を使って" },
      ],
      reading: [
        { question: "最初の『ゴジラ』は、どんな映画でしたか。", answer: "子ども向けではなく、とても暗い映画でした。戦争や核爆弾の記憶がまだ新しかったからです。", hints: ["子ども向け", "暗い", "戦争", "核爆弾", "記憶"] },
        { question: "映画の中のゴジラは、どんな怪獣として描かれましたか。", answer: "核実験で目を覚まして、首都・東京を壊す怪獣として描かれました。", hints: ["核実験", "目を覚ます", "首都", "壊す"] },
        { question: "CGがない時代、ゴジラはどうやって撮影されましたか。", answer: "俳優がゴムでできた重い着ぐるみを着て、小さく作った町の中を歩いて撮影されました。", hints: ["俳優", "ゴム", "着ぐるみ", "小さく作った町"] },
        { question: "どうして、ゴジラのイメージは世代によって違うのですか。", answer: "1960年代から、怖い怪獣ではなく、子どもたちのヒーローになったからです。", hints: ["1960年代", "怖い", "ヒーロー", "味方"] },
        { question: "小さい子どもと一緒に見るなら、どの作品がいいと書いてありますか。", answer: "あまり怖くない、1960年代の作品がいいと書いてあります。", hints: ["怖くない", "1960年代", "作品"] },
      ],
    },
  },
  {
    id: "aaron-kosodate",
    title: "日本の子育て",
    subtitle: "保育園・里帰り出産・一人で通う小学生",
    date: "2026-11-28",
    text: `日本で子育てをする親にとって、大きな悩みの一つは保育園です。特に東京など大きな町では、保育園に入れない「待機児童」が多いと言われてきました。最近はかなり減りましたが、今でも住んでいる地域によって状況が違います。

日本では、母親が出産のために実家に帰ることがあります。これは「里帰り出産」と呼ばれています。生まれたあとも、しばらくは自分の母親に子守やオムツ替えを手伝ってもらえるので、比較的楽だそうです。それに、出産したばかりの時期に家族がそばにいると、安心できます。一方、アメリカのようにベビーシッターを頼む家庭は、日本ではまだあまり多くありません。

父親の子育ても変わってきました。昔は「子育ては母親の仕事」という価値観が典型的でしたが、今は育児休業を取る旦那さんも増えています。それでも、職場の同僚に迷惑をかけたくないという圧力を感じて、休みを取りにくい人も少なくないようです。

子どもが小学校に入ると、ふつうは一人で歩いて学校に通うことになっています。黄色い帽子をかぶって、大きなランドセルを背負った1年生が朝の道を歩く姿は、日本ではよく見られる風景です。私立の小学校に通う子どもなら、6歳で一人で電車に乗ることもあります。

学校では、勉強だけでなく、自分のことは自分でする力や、周りの人と協力する力など、社会的な成長も大切にされています。例えば、子どもたちは給食を運んだり、教室を掃除したりします。こうした雑用も、責任を学ぶための大切な機会だと考えられているのです。

子育ての方法は、国や世代によって違います。日本で子育てをするなら、自分の国のやり方と比べて、いいと思うところを取り入れてみるのもいいかもしれません。`,
    targetGrammar: [
      "tobira-1-3", // Nのように
      "tobira-1-6", // 〜ことがある
      "tobira-1-7", // 〜によって違う
      "tobira-1-10", // 〜と言われている
      "tobira-1-14", // 〜だけでなく〜も
      "tobira-2-2", // 〜など
      "tobira-2-3", // 〜は〜の一つだ
      "tobira-2-4", // Nにとって
      "tobira-2-6", // 〜ため(に) purpose
      "tobira-2-10", // Nが見られる
      "tobira-3-4", // それに
      "tobira-3-5", // 〜なら
      "tobira-3-7", // 〜ことになっている
    ],
    targetVocab: ["子守", "オムツ", "ベビーシッター", "比較的", "楽", "価値観", "典型的", "旦那さん", "同僚", "圧力", "社会的", "成長", "雑用", "責任", "世代"],
    annotations: {
      "何": { reading: "なん", pos: "代名詞", meaning: "what", readingOnly: true },
      "日本": { reading: "にほん", pos: "固有名詞", meaning: "Japan", readingOnly: true },
      "入れない": { reading: "はいれない", pos: "動詞", meaning: "can't get in (入れる・はいれる)", readingOnly: true },
      "一人": { reading: "ひとり", pos: "名詞", meaning: "alone; one person", readingOnly: true },
      "他": { reading: "ほか", pos: "名詞", meaning: "other", readingOnly: true },
      "子育て": { reading: "こそだて", pos: "名詞・する動詞", meaning: "raising children; parenting" },
      "悩み": { reading: "なやみ", pos: "名詞", meaning: "worry; problem" },
      "保育園": { reading: "ほいくえん", pos: "名詞", meaning: "daycare center; nursery school", note: "親が働いている家庭の0〜5歳の子どもをあずかる。幼稚園は3歳から。" },
      "待機児童": { reading: "たいきじどう", pos: "名詞", meaning: "children on daycare waiting lists", note: "保育園に入りたくても、空きがなくて入れない子ども。" },
      "地域": { reading: "ちいき", pos: "名詞", meaning: "area; region; local community" },
      "状況": { reading: "じょうきょう", pos: "名詞", meaning: "situation; circumstances" },
      "出産": { reading: "しゅっさん", pos: "名詞・する動詞", meaning: "childbirth; giving birth" },
      "実家": { reading: "じっか", pos: "名詞", meaning: "one's parents' home", note: "結婚して家を出た人が、自分の生まれた家を呼ぶ言い方。" },
      "里帰り出産": { reading: "さとがえりしゅっさん", pos: "名詞", meaning: "going back to one's parents' home to give birth", note: "出産の前後に母親の実家に帰り、近くの病院で産むこと。日本では珍しくない。" },
      "子守": { reading: "こもり", pos: "名詞・する動詞", meaning: "babysitting; looking after children" },
      "オムツ替え": { reading: "オムツがえ", pos: "名詞", meaning: "diaper change" },
      "比較的": { reading: "ひかくてき", pos: "副詞", meaning: "relatively" },
      "楽": { reading: "らく", pos: "形容動詞", meaning: "easy; comfortable" },
      "時期": { reading: "じき", pos: "名詞", meaning: "period; time" },
      "一方": { reading: "いっぽう", pos: "接続詞", meaning: "on the other hand" },
      "ベビーシッター": { reading: "ベビーシッター", pos: "名詞", meaning: "babysitter" },
      "家庭": { reading: "かてい", pos: "名詞", meaning: "household; family" },
      "価値観": { reading: "かちかん", pos: "名詞", meaning: "values; sense of values" },
      "典型的": { reading: "てんけいてき", pos: "形容動詞", meaning: "typical" },
      "育児休業": { reading: "いくじきゅうぎょう", pos: "名詞", meaning: "childcare leave; parental leave", note: "短く「育休（いくきゅう）」とも言う。" },
      "旦那さん": { reading: "だんなさん", pos: "名詞", meaning: "husband", note: "他の人の夫のことを言うとき、話し言葉でよく使う。" },
      "職場": { reading: "しょくば", pos: "名詞", meaning: "workplace" },
      "同僚": { reading: "どうりょう", pos: "名詞", meaning: "coworker" },
      "迷惑": { reading: "めいわく", pos: "形容動詞", meaning: "trouble; inconvenience", note: "「迷惑をかける」で「人に困ることをする」。" },
      "圧力": { reading: "あつりょく", pos: "名詞", meaning: "pressure" },
      "通う": { reading: "かよう", pos: "動詞（五段）", meaning: "to commute; to go regularly (to school, work)" },
      "背負う": { reading: "せおう", pos: "動詞（五段）", meaning: "to carry on one's back" },
      "ランドセル": { reading: "ランドセル", pos: "名詞", meaning: "Japanese school backpack", note: "小学生が使う、かたくて四角いかばん。" },
      "風景": { reading: "ふうけい", pos: "名詞", meaning: "scene; scenery" },
      "私立": { reading: "しりつ", pos: "名詞", meaning: "private (school)", note: "公立（こうりつ）の反対。" },
      "協力": { reading: "きょうりょく", pos: "名詞・する動詞", meaning: "cooperation" },
      "社会的": { reading: "しゃかいてき", pos: "形容動詞", meaning: "social" },
      "成長": { reading: "せいちょう", pos: "名詞・する動詞", meaning: "growth" },
      "給食": { reading: "きゅうしょく", pos: "名詞", meaning: "school lunch", note: "学校で出る昼ごはん。子どもたちが自分で運んで配る。" },
      "雑用": { reading: "ざつよう", pos: "名詞", meaning: "chores; odd jobs" },
      "責任": { reading: "せきにん", pos: "名詞", meaning: "responsibility" },
      "機会": { reading: "きかい", pos: "名詞", meaning: "opportunity; chance" },
      "世代": { reading: "せだい", pos: "名詞", meaning: "generation" },
      "取り入れる": { reading: "とりいれる", pos: "動詞（一段）", meaning: "to adopt; to take in" },
    },
    translations: {
      "日本で子育てをする親にとって、大きな悩みの一つは保育園です。":
        "For parents raising children in Japan, one of the big worries is daycare.",
      "特に東京など大きな町では、保育園に入れない「待機児童」が多いと言われてきました。":
        "Especially in big cities like Tokyo, it has long been said that many children are stuck on daycare waiting lists.",
      "最近はかなり減りましたが、今でも住んでいる地域によって状況が違います。":
        "The number has dropped a lot recently, but the situation still depends on where you live.",
      "日本では、母親が出産のために実家に帰ることがあります。":
        "In Japan, mothers sometimes go back to their parents' home to give birth.",
      "これは「里帰り出産」と呼ばれています。":
        "This is called \"satogaeri shussan.\"",
      "生まれたあとも、しばらくは自分の母親に子守やオムツ替えを手伝ってもらえるので、比較的楽だそうです。":
        "Even after the baby is born, their own mother can help with babysitting and diaper changes for a while, so I hear it's relatively easy.",
      "それに、出産したばかりの時期に家族がそばにいると、安心できます。":
        "Besides, it's reassuring to have family nearby right after giving birth.",
      "一方、アメリカのようにベビーシッターを頼む家庭は、日本ではまだあまり多くありません。":
        "On the other hand, families that hire babysitters, as in America, are still not very common in Japan.",
      "父親の子育ても変わってきました。":
        "Fathers' parenting has changed, too.",
      "昔は「子育ては母親の仕事」という価値観が典型的でしたが、今は育児休業を取る旦那さんも増えています。":
        "In the past, the view that \"raising kids is the mother's job\" was typical, but now more husbands are taking parental leave.",
      "それでも、職場の同僚に迷惑をかけたくないという圧力を感じて、休みを取りにくい人も少なくないようです。":
        "Even so, it seems quite a few find it hard to take time off because they feel pressure not to cause trouble for their coworkers.",
      "子どもが小学校に入ると、ふつうは一人で歩いて学校に通うことになっています。":
        "Once children start elementary school, they're normally expected to walk to school on their own.",
      "黄色い帽子をかぶって、大きなランドセルを背負った1年生が朝の道を歩く姿は、日本ではよく見られる風景です。":
        "First graders in yellow hats with big randoseru backpacks walking down the street in the morning are a common sight in Japan.",
      "私立の小学校に通う子どもなら、6歳で一人で電車に乗ることもあります。":
        "Children who go to private elementary schools sometimes even ride the train alone at age six.",
      "学校では、勉強だけでなく、自分のことは自分でする力や、周りの人と協力する力など、社会的な成長も大切にされています。":
        "At school, not only studying but also social growth is valued, such as being able to take care of yourself and cooperate with others.",
      "例えば、子どもたちは給食を運んだり、教室を掃除したりします。":
        "For example, children carry the school lunches and clean their classrooms.",
      "こうした雑用も、責任を学ぶための大切な機会だと考えられているのです。":
        "Even chores like these are seen as an important chance to learn responsibility.",
      "子育ての方法は、国や世代によって違います。":
        "Ways of raising children differ by country and by generation.",
      "日本で子育てをするなら、自分の国のやり方と比べて、いいと思うところを取り入れてみるのもいいかもしれません。":
        "If you're raising a child in Japan, it might be nice to compare with how it's done in your own country and adopt the parts you like.",
    },
    translationPractice: [
      "最近はかなり減りましたが、今でも住んでいる地域によって状況が違います。",
      "生まれたあとも、しばらくは自分の母親に子守やオムツ替えを手伝ってもらえるので、比較的楽だそうです。",
      "それに、出産したばかりの時期に家族がそばにいると、安心できます。",
      "父親の子育ても変わってきました。",
      "私立の小学校に通う子どもなら、6歳で一人で電車に乗ることもあります。",
      "こうした雑用も、責任を学ぶための大切な機会だと考えられているのです。",
      "子育ての方法は、国や世代によって違います。",
      "日本で子育てをするなら、自分の国のやり方と比べて、いいと思うところを取り入れてみるのもいいかもしれません。",
    ],
    quiz: {
      cloze: [
        { before: "特に東京など大きな町では、保育園に入れない「", after: "」が多いと言われてきました。", options: ["待機児童", "里帰り出産", "育児休業", "ランドセル"], answer: 0, explanation: "保育園に入りたくても入れない子どもを「待機児童」といいます。" },
        { before: "しばらくは自分の母親に", after: "やオムツ替えを手伝ってもらえるので、比較的楽だそうです。", options: ["子守", "雑用", "給食", "圧力"], answer: 0, explanation: "子どもの世話をすることを「子守」といいます。" },
        { before: "子守やオムツ替えを手伝ってもらえるので、", after: "楽だそうです。", options: ["比較的", "典型的", "社会的", "一方"], answer: 0, explanation: "「比較的」は、他と比べると、という意味です。" },
        { before: "昔は「子育ては母親の仕事」という", after: "が典型的でしたが、今は育児休業を取る旦那さんも増えています。", options: ["価値観", "風景", "状況", "機会"], answer: 0, explanation: "何が大切か、正しいかという考え方を「価値観」といいます。" },
        { before: "今は育児休業を取る", after: "も増えています。", options: ["旦那さん", "ベビーシッター", "同僚", "1年生"], answer: 0, explanation: "育児休業を取る父親、つまり「旦那さん」（夫）が増えています。" },
        { before: "職場の同僚に迷惑をかけたくないという", after: "を感じて、休みを取りにくい人も少なくないようです。", options: ["圧力", "責任", "成長", "悩み"], answer: 0, explanation: "人からの見えない力を「圧力」（pressure）といいます。" },
        { before: "自分のことは自分でする力や、周りの人と協力する力など、", after: "な成長も大切にされています。", options: ["社会的", "比較的", "典型的", "私立"], answer: 0, explanation: "人と一緒に生活するための力なので「社会的な成長」です。" },
        { before: "こうした", after: "も、責任を学ぶための大切な機会だと考えられているのです。", options: ["雑用", "風景", "給食", "地域"], answer: 0, explanation: "給食を運ぶ、掃除をするなどの細かい仕事を「雑用」といいます。" },
      ],
      grammarChoice: [
        {
          translation: "For parents raising children in Japan, one of the big worries is daycare.",
          before: "日本で子育てをする親",
          after: "、大きな悩みの一つは保育園です。",
          options: ["にとって", "として", "によって", "なら"],
          answer: 0,
          grammarKey: "tobira-2-4",
          explanation: "Nにとって = \"for N / from N's point of view.\"",
        },
        {
          translation: "It has long been said that many children are on waiting lists.",
          before: "特に東京など大きな町では、保育園に入れない「待機児童」が多い",
          after: "。",
          options: ["と言われてきました", "ことになっています", "ことがあります", "ようになりました"],
          answer: 0,
          grammarKey: "tobira-1-10",
          explanation: "〜と言われている = \"it is said that ~.\" 〜てきた adds \"has been (for a long time).\"",
        },
        {
          translation: "The situation still depends on where you live.",
          before: "最近はかなり減りましたが、今でも住んでいる地域",
          after: "状況が違います。",
          options: ["によって", "にとって", "として", "のように"],
          answer: 0,
          grammarKey: "tobira-1-7",
          explanation: "Nによって違う = \"differs depending on N.\"",
        },
        {
          translation: "Mothers sometimes go back to their parents' home to give birth.",
          before: "日本では、母親が出産のために実家に帰る",
          after: "。",
          options: ["ことがあります", "ことになっています", "ようになります", "と言われています"],
          answer: 0,
          grammarKey: "tobira-1-6",
          explanation: "V-non-pastことがある = \"sometimes ~ / there are times when ~.\"",
        },
        {
          translation: "Families that hire babysitters, as in America, are still not common in Japan.",
          before: "一方、アメリカ",
          after: "ベビーシッターを頼む家庭は、日本ではまだあまり多くありません。",
          options: ["のように", "にとって", "として", "なら"],
          answer: 0,
          grammarKey: "tobira-1-3",
          explanation: "Nのように = \"like N / as in N.\"",
        },
        {
          translation: "Once children start elementary school, they're normally expected to walk to school alone.",
          before: "子どもが小学校に入ると、ふつうは一人で歩いて学校に通う",
          after: "。",
          options: ["ことになっています", "ことがあります", "ようになりました", "と言われています"],
          answer: 0,
          grammarKey: "tobira-3-7",
          explanation: "〜ことになっている = it is the rule or custom (decided by others), not your own choice.",
        },
        {
          translation: "They're a common sight in Japan.",
          before: "黄色い帽子をかぶって、大きなランドセルを背負った1年生が朝の道を歩く姿は、日本ではよく",
          after: "風景です。",
          options: ["見られる", "見せる", "見える", "見る"],
          answer: 0,
          grammarKey: "tobira-2-10",
          explanation: "Nが見られる = \"N can be seen / is found\" (a common sight).",
        },
        {
          translation: "If you're raising a child in Japan, it might be nice to adopt the parts you like.",
          before: "日本で子育てをする",
          after: "、自分の国のやり方と比べて、いいと思うところを取り入れてみるのもいいかもしれません。",
          options: ["なら", "ために", "として", "にとって"],
          answer: 0,
          grammarKey: "tobira-3-5",
          explanation: "〜なら gives advice for a situation: \"if you're (going to be) ~, then ...\"",
        },
      ],
      particle: [
        { text: "日本［で］子育て［を］する親［に］とって、大きな悩み［の］一つ［は］保育園です。", translation: "For parents raising children in Japan, one of the big worries is daycare.", explanation: "で marks where (in Japan). にとって = \"for.\" 〜の一つ = \"one of ~.\"" },
        { text: "日本では、母親［が］出産［の］ために実家［に］帰ることがあります。", translation: "In Japan, mothers sometimes go back to their parents' home to give birth.", explanation: "Nのために = \"for the purpose of N.\" に marks the destination of 帰る." },
        { text: "これ［は］「里帰り出産」［と］呼ばれています。", translation: "This is called \"satogaeri shussan.\"", explanation: "と quotes the name in 〜と呼ばれる (\"be called ~\")." },
        { text: "一方、アメリカ［の］ようにベビーシッター［を］頼む家庭［は］、日本［で］［は］まだあまり多くありません。", translation: "On the other hand, families that hire babysitters, as in America, are still not common in Japan.", explanation: "Nのように = \"like N.\" では contrasts Japan with America." },
        { text: "昔は「子育ては母親の仕事」という価値観［が］典型的でしたが、今［は］育児休業［を］取る旦那さん［も］増えています。", translation: "In the past, the view that raising kids is the mother's job was typical, but now more husbands take parental leave.", explanation: "が marks the subject of 典型的だ. は contrasts 今 with 昔. も = \"also\" (fathers too)." },
        { text: "それでも、職場［の］同僚［に］迷惑［を］かけたくないという圧力［を］感じて、休み［を］取りにくい人［も］少なくないようです。", translation: "It seems quite a few find it hard to take time off because they feel pressure not to cause trouble for coworkers.", explanation: "Nに迷惑をかける = \"cause N trouble.\" 圧力を感じる and 休みを取る both take を." },
        { text: "子ども［が］小学校［に］入ると、ふつう［は］一人［で］歩いて学校［に］通うことになっています。", translation: "Once children start elementary school, they normally walk to school on their own.", explanation: "一人で = \"alone\" (で marks how). 学校に通う uses に for the destination." },
        { text: "例えば、子どもたち［は］給食［を］運んだり、教室［を］掃除したりします。", translation: "For example, children carry the school lunches and clean their classrooms.", explanation: "Both 給食を運ぶ and 教室を掃除する take を." },
      ],
      rearrange: [
        { translation: "Tokyo is one of the biggest cities in the world.", chunks: ["東京は", "世界で", "一番", "大きい町の", "一つです"], grammarKey: "tobira-2-3", hint: "「〜は〜の一つだ」を使って" },
        { translation: "I sometimes drink coffee at night.", chunks: ["夜に", "コーヒーを", "飲む", "ことがあります"], grammarKey: "tobira-1-6", hint: "「〜ことがある」を使って" },
        { translation: "At this school, the rule is that you bring a boxed lunch.", chunks: ["この学校では、", "お弁当を", "持って行く", "ことになっています"], grammarKey: "tobira-3-7", hint: "「〜ことになっている」を使って" },
        { translation: "He speaks not only English but also Spanish.", chunks: ["彼は", "英語", "だけでなく、", "スペイン語も", "話します"], grammarKey: "tobira-1-14", hint: "「〜だけでなく〜も」を使って" },
      ],
      reading: [
        { question: "日本で子育てをする親にとって、大きな悩みの一つは何ですか。", answer: "保育園です。特に大きな町では、保育園に入れない「待機児童」が多いと言われてきました。", hints: ["保育園", "大きな町", "待機児童"] },
        { question: "「里帰り出産」とは何ですか。", answer: "母親が出産のために実家に帰ることです。生まれたあとも、母親に子守などを手伝ってもらえます。", hints: ["出産", "実家", "帰る", "子守", "手伝う"] },
        { question: "どうして育児休業を取りにくい父親がいるのですか。", answer: "職場の同僚に迷惑をかけたくないという圧力を感じるからです。", hints: ["職場", "同僚", "迷惑", "圧力"] },
        { question: "日本の小学生は、どうやって学校に通いますか。", answer: "ふつうは一人で歩いて通います。私立の小学校なら、一人で電車に乗ることもあります。", hints: ["一人で", "歩いて", "私立", "電車"] },
        { question: "学校で給食を運んだり掃除をしたりするのは、なぜですか。", answer: "こうした雑用も、責任を学ぶための大切な機会だと考えられているからです。", hints: ["雑用", "責任", "学ぶ", "機会"] },
      ],
    },
  },
  {
    id: "aaron-sumo",
    title: "相撲と力士の生活",
    subtitle: "順位で変わる毎日",
    date: "2026-12-13",
    text: `相撲と言えば、大きな力士が戦う、日本の伝統的なスポーツです。ルールは簡単で、相手を土俵の外に出すか、土俵の上に倒すかすれば勝ちです。体重のクラスはないので、100キロの力士が200キロの力士と戦うこともあります。大きな大会は一年に六回あり、それぞれ15日間続きます。

力士の生活は、順位によって大きく違います。順位の表は「番付」と呼ばれ、一番上は「横綱」です。力士は600人ぐらいいますが、毎月給料をもらえるのは、「十両」以上の70人だけです。

十両以上の力士は、毎月100万円以上の給料の他に、自分の部屋ももらえます。それに、若い力士が「付け人」として、毎日の生活を手伝ってくれます。大会では、イチョウの葉のような形をした、特別な髪型で戦います。

一方、十両より下の力士は、毎月の給料がありません。大きな部屋でみんなと一緒に寝て、朝早くから練習をします。練習のあとは、料理や掃除などの雑用もしなければなりません。ごはんも、順位が高い力士から先に食べることになっています。横綱と同じぐらい体が大きくても、順位が低ければ、生活は楽ではないのです。

順位は、大会のたびに変わります。勝ちが多ければ上がり、負けが多ければ下がります。膝や腰のけがで休むと、給料がもらえない順位まで下がってしまうこともあります。力士にとって、一つの勝ちはとても大切です。

しかし、その大切さが問題になったこともあります。2011年に、力士たちがお金で勝ち負けを決めていたことがわかりました。この八百長事件のため、3月の大会は中止になりました。

最近は、モンゴルなど外国出身の力士も活躍しています。これから相撲を見るなら、優勝する力士だけでなく、順位が低い力士も応援してみてください。髪型や着物を見れば、だいたいの順位がわかるかもしれません。`,
    targetGrammar: ["tobira-1-2", "tobira-1-3", "tobira-1-6", "tobira-1-7", "tobira-1-11", "tobira-1-14", "tobira-2-1", "tobira-2-2", "tobira-2-4", "tobira-2-7", "tobira-2-8", "tobira-3-1", "tobira-3-2", "tobira-3-4", "tobira-3-5", "tobira-3-6", "tobira-3-7", "tobira-3-8"],
    targetVocab: ["順位", "倒す", "雑用", "楽", "膝", "腰", "八百長", "事件", "出身", "優勝", "応援する"],
    annotations: {
      "六回": { reading: "ろっかい", pos: "名詞", meaning: "six times", readingOnly: true },
      "日本": { reading: "にほん", pos: "固有名詞", meaning: "Japan", readingOnly: true },
      "一番上": { reading: "いちばんうえ", pos: "名詞", meaning: "the very top", readingOnly: true },
      "3月": { reading: "さんがつ", pos: "名詞", meaning: "March", readingOnly: true },
      "他": { reading: "ほか", pos: "名詞", meaning: "other; besides", readingOnly: true },
      "十両": { reading: "じゅうりょう", pos: "名詞", meaning: "juryo: the second-highest division in sumo", note: "この順位から毎月の給料がもらえる。" },
      "相撲": { reading: "すもう", pos: "名詞", meaning: "sumo wrestling" },
      "力士": { reading: "りきし", pos: "名詞", meaning: "sumo wrestler", note: "「お相撲さん」とも言う。" },
      "伝統的": { reading: "でんとうてき", pos: "形容動詞", meaning: "traditional" },
      "相手": { reading: "あいて", pos: "名詞", meaning: "opponent; the other person" },
      "土俵": { reading: "どひょう", pos: "名詞", meaning: "sumo ring", note: "土で作った、丸い戦う場所。" },
      "倒す": { reading: "たおす", pos: "動詞（五段）", meaning: "to knock down; to beat" },
      "体重": { reading: "たいじゅう", pos: "名詞", meaning: "body weight" },
      "大会": { reading: "たいかい", pos: "名詞", meaning: "tournament" },
      "順位": { reading: "じゅんい", pos: "名詞", meaning: "ranking; place" },
      "番付": { reading: "ばんづけ", pos: "名詞", meaning: "sumo ranking table" },
      "横綱": { reading: "よこづな", pos: "名詞", meaning: "yokozuna; grand champion (the highest rank)" },
      "給料": { reading: "きゅうりょう", pos: "名詞", meaning: "salary; pay" },
      "付け人": { reading: "つけびと", pos: "名詞", meaning: "attendant (a young wrestler who assists a senior one)" },
      "イチョウ": { reading: "イチョウ", pos: "名詞", meaning: "ginkgo tree" },
      "形": { reading: "かたち", pos: "名詞", meaning: "shape; form" },
      "特別": { reading: "とくべつ", pos: "形容動詞", meaning: "special" },
      "髪型": { reading: "かみがた", pos: "名詞", meaning: "hairstyle", note: "力士のイチョウの形の髪型は「大銀杏（おおいちょう）」と言う。" },
      "雑用": { reading: "ざつよう", pos: "名詞", meaning: "chores; errands" },
      "楽": { reading: "らく", pos: "形容動詞", meaning: "easy; comfortable" },
      "たび": { reading: "たび", pos: "名詞", meaning: "every time ~", note: "「大会のたびに」＝大会があると、いつも。" },
      "膝": { reading: "ひざ", pos: "名詞", meaning: "knee" },
      "腰": { reading: "こし", pos: "名詞", meaning: "lower back; hips" },
      "けが": { reading: "けが", pos: "名詞・する動詞", meaning: "injury" },
      "勝ち負け": { reading: "かちまけ", pos: "名詞", meaning: "winning and losing; the result" },
      "八百長": { reading: "やおちょう", pos: "名詞", meaning: "match-fixing; a fixed game", note: "前に結果を決めてから試合をすること。" },
      "事件": { reading: "じけん", pos: "名詞", meaning: "case; incident; scandal" },
      "中止": { reading: "ちゅうし", pos: "名詞・する動詞", meaning: "cancellation" },
      "出身": { reading: "しゅっしん", pos: "名詞", meaning: "where one is from" },
      "活躍": { reading: "かつやく", pos: "名詞・する動詞", meaning: "doing well; playing an active part" },
      "優勝": { reading: "ゆうしょう", pos: "名詞・する動詞", meaning: "winning the championship" },
      "応援": { reading: "おうえん", pos: "名詞・する動詞", meaning: "cheering for; support" },
      "着物": { reading: "きもの", pos: "名詞", meaning: "kimono; traditional Japanese clothes", note: "順位が一番低い力士は、冬でも薄い「ゆかた」を着る。" },
    },
    translations: {
      "相撲と言えば、大きな力士が戦う、日本の伝統的なスポーツです。": "Speaking of sumo, it's a traditional Japanese sport in which big wrestlers fight.",
      "ルールは簡単で、相手を土俵の外に出すか、土俵の上に倒すかすれば勝ちです。": "The rules are simple: you win if you either push your opponent out of the ring or knock them down in it.",
      "体重のクラスはないので、100キロの力士が200キロの力士と戦うこともあります。": "There are no weight classes, so a 100-kilo wrestler sometimes fights a 200-kilo one.",
      "大きな大会は一年に六回あり、それぞれ15日間続きます。": "There are six big tournaments a year, and each lasts 15 days.",
      "力士の生活は、順位によって大きく違います。": "A wrestler's life is very different depending on his rank.",
      "順位の表は「番付」と呼ばれ、一番上は「横綱」です。": "The ranking table is called the \"banzuke,\" and at the very top is the \"yokozuna.\"",
      "力士は600人ぐらいいますが、毎月給料をもらえるのは、「十両」以上の70人だけです。": "There are about 600 wrestlers, but only the 70 ranked \"juryo\" or above get a monthly salary.",
      "十両以上の力士は、毎月100万円以上の給料の他に、自分の部屋ももらえます。": "Besides a salary of over a million yen a month, wrestlers at juryo or above also get their own room.",
      "それに、若い力士が「付け人」として、毎日の生活を手伝ってくれます。": "On top of that, young wrestlers help them with daily life as \"tsukebito\" (attendants).",
      "大会では、イチョウの葉のような形をした、特別な髪型で戦います。": "At tournaments, they fight with a special hairstyle shaped like a ginkgo leaf.",
      "一方、十両より下の力士は、毎月の給料がありません。": "On the other hand, wrestlers below juryo have no monthly salary.",
      "大きな部屋でみんなと一緒に寝て、朝早くから練習をします。": "They sleep together with everyone in one big room and train from early in the morning.",
      "練習のあとは、料理や掃除などの雑用もしなければなりません。": "After training, they also have to do chores such as cooking and cleaning.",
      "ごはんも、順位が高い力士から先に食べることになっています。": "Even at meals, the rule is that higher-ranked wrestlers eat first.",
      "横綱と同じぐらい体が大きくても、順位が低ければ、生活は楽ではないのです。": "Even if your body is about as big as a yokozuna's, life isn't easy if your rank is low.",
      "順位は、大会のたびに変わります。": "The rankings change after every tournament.",
      "勝ちが多ければ上がり、負けが多ければ下がります。": "You go up if you have more wins, and down if you have more losses.",
      "膝や腰のけがで休むと、給料がもらえない順位まで下がってしまうこともあります。": "If you sit out with a knee or back injury, you may even drop to a rank with no salary.",
      "力士にとって、一つの勝ちはとても大切です。": "For a wrestler, every single win is very important.",
      "しかし、その大切さが問題になったこともあります。": "However, that importance has also caused problems.",
      "2011年に、力士たちがお金で勝ち負けを決めていたことがわかりました。": "In 2011, it came out that wrestlers had been deciding wins and losses with money.",
      "この八百長事件のため、3月の大会は中止になりました。": "Because of this match-fixing scandal, the March tournament was canceled.",
      "最近は、モンゴルなど外国出身の力士も活躍しています。": "These days, wrestlers from other countries, such as Mongolia, are also doing well.",
      "これから相撲を見るなら、優勝する力士だけでなく、順位が低い力士も応援してみてください。": "If you're going to watch sumo, try cheering not only for the wrestlers who win championships but also for the low-ranked ones.",
      "髪型や着物を見れば、だいたいの順位がわかるかもしれません。": "If you look at their hairstyles and kimono, you might be able to tell their rough rank.",
    },
    translationPractice: [
      "体重のクラスはないので、100キロの力士が200キロの力士と戦うこともあります。",
      "力士の生活は、順位によって大きく違います。",
      "力士は600人ぐらいいますが、毎月給料をもらえるのは、「十両」以上の70人だけです。",
      "大会では、イチョウの葉のような形をした、特別な髪型で戦います。",
      "一方、十両より下の力士は、毎月の給料がありません。",
      "練習のあとは、料理や掃除などの雑用もしなければなりません。",
      "ごはんも、順位が高い力士から先に食べることになっています。",
      "横綱と同じぐらい体が大きくても、順位が低ければ、生活は楽ではないのです。",
      "この八百長事件のため、3月の大会は中止になりました。",
      "最近は、モンゴルなど外国出身の力士も活躍しています。",
      "これから相撲を見るなら、優勝する力士だけでなく、順位が低い力士も応援してみてください。",
      "髪型や着物を見れば、だいたいの順位がわかるかもしれません。",
    ],
    quiz: {
      cloze: [
        { before: "力士の生活は、", after: "によって大きく違います。", options: ["体重", "事件", "順位", "着物"], answer: 2, explanation: "横綱や十両など、何番目に強いかを「順位」といいます。" },
        { before: "毎月", after: "をもらえるのは、「十両」以上の70人だけです。", options: ["給料", "髪型", "番付", "大会"], answer: 0, explanation: "仕事をして毎月もらうお金を「給料」といいます。" },
        { before: "料理や掃除などの", after: "もしなければなりません。", options: ["中止", "相手", "優勝", "雑用"], answer: 3, explanation: "料理や掃除など、細かい仕事を「雑用」といいます。" },
        { before: "順位が低ければ、生活は", after: "ではないのです。", options: ["特別", "楽", "伝統的", "簡単"], answer: 1, explanation: "大変ではない、という意味の「楽」を使います。" },
        { before: "膝や", after: "のけがで休むと、", options: ["腰", "髪型", "土俵", "形"], answer: 0, explanation: "背中の下の部分を「腰」といいます。力士は膝や腰をよくけがします。" },
        { before: "この", after: "事件のため、3月の大会は中止になりました。", options: ["優勝", "応援", "八百長", "番付"], answer: 2, explanation: "お金などで前から結果を決めておくことを「八百長」といいます。" },
        { before: "モンゴルなど外国", after: "の力士も活躍しています。", options: ["着物", "出身", "相手", "順位"], answer: 1, explanation: "生まれた国や場所を「出身」といいます。" },
        { before: "", after: "する力士だけでなく、順位が低い力士も応援してみてください。", options: ["中止", "けが", "活躍", "優勝"], answer: 3, explanation: "大会で一番になることを「優勝する」といいます。" },
      ],
      grammarChoice: [
        {
          translation: "A wrestler's life is very different depending on his rank.",
          before: "力士の生活は、順位",
          after: "大きく違います。",
          options: ["にとって", "によって", "として", "のように"],
          answer: 1,
          grammarKey: "tobira-1-7",
          explanation: "Nによって違う = \"differs depending on N.\"",
        },
        {
          translation: "Besides a salary of over a million yen a month, wrestlers at juryo or above also get their own room.",
          before: "十両以上の力士は、毎月100万円以上の給料",
          after: "、自分の部屋ももらえます。",
          options: ["の他に", "の代わりに", "のために", "によって"],
          answer: 0,
          grammarKey: "tobira-3-1",
          explanation: "Nの他に〜も = \"besides N, also ~.\"",
        },
        {
          translation: "On top of that, young wrestlers help them with daily life as \"tsukebito\" (attendants).",
          before: "それに、若い力士が「付け人」",
          after: "、毎日の生活を手伝ってくれます。",
          options: ["にとって", "によって", "として", "なら"],
          answer: 2,
          grammarKey: "tobira-3-6",
          explanation: "Nとして = \"as N\" (in the role of N).",
        },
        {
          translation: "At tournaments, they fight with a special hairstyle shaped like a ginkgo leaf.",
          before: "大会では、イチョウの葉のような形",
          after: "、特別な髪型で戦います。",
          options: ["にした", "をした", "がした", "でした"],
          answer: 1,
          grammarKey: "tobira-3-8",
          explanation: "〜形をしたN = \"N with the shape of ~.\" Use を, not が.",
        },
        {
          translation: "After training, they also have to do chores such as cooking and cleaning.",
          before: "練習のあとは、料理や掃除などの雑用もし",
          after: "。",
          options: ["てはいけません", "たことがあります", "始めました", "なければなりません"],
          answer: 3,
          grammarKey: "tobira-2-1",
          explanation: "〜なければならない = \"have to ~.\" なければいけない is also fine.",
        },
        {
          translation: "Even at meals, the rule is that higher-ranked wrestlers eat first.",
          before: "ごはんも、順位が高い力士から先に食べる",
          after: "。",
          options: ["ことがあります", "ようになりました", "ことになっています", "と言われています"],
          answer: 2,
          grammarKey: "tobira-3-7",
          explanation: "〜ことになっている = it is the rule (someone else decided it).",
        },
        {
          translation: "Even if your body is about as big as a yokozuna's, life isn't easy if your rank is low.",
          before: "横綱",
          after: "体が大きくても、順位が低ければ、生活は楽ではないのです。",
          options: ["と同じぐらい", "の代わりに", "によって", "として"],
          answer: 0,
          grammarKey: "tobira-3-2",
          explanation: "Nと同じぐらい = \"about as ~ as N.\" Use it for amounts and size.",
        },
        {
          translation: "If you're going to watch sumo, try cheering not only for the wrestlers who win championships but also for the low-ranked ones.",
          before: "これから相撲を見る",
          after: "、優勝する力士だけでなく、順位が低い力士も応援してみてください。",
          options: ["ために", "として", "ように", "なら"],
          answer: 3,
          grammarKey: "tobira-3-5",
          explanation: "〜なら gives advice: \"if you're going to ~, then ...\"",
        },
      ],
      particle: [
        { text: "ルールは簡単で、相手［を］土俵の外［に］出すか、土俵の上［に］倒すかすれば勝ちです。", translation: "The rules are simple: you win if you either push your opponent out of the ring or knock them down in it.", explanation: "を marks who you push or knock down. に marks where they end up." },
        { text: "順位［の］表は「番付」［と］呼ばれ、一番上は「横綱」です。", translation: "The ranking table is called the \"banzuke,\" and at the very top is the \"yokozuna.\"", explanation: "の connects two nouns. と marks the name in 〜と呼ばれる (\"be called ~\")." },
        { text: "十両以上の力士は、毎月100万円以上［の］給料［の］他［に］、自分［の］部屋［も］もらえます。", translation: "Besides a salary of over a million yen a month, wrestlers at juryo or above also get their own room.", explanation: "Nの他に〜も = \"besides N, also ~.\" も goes with the added thing." },
        { text: "それに、若い力士［が］「付け人」［と］して、毎日の生活［を］手伝ってくれます。", translation: "On top of that, young wrestlers help them with daily life as \"tsukebito\" (attendants).", explanation: "The helper is the subject (が). Nとして = \"as N.\" 手伝う takes を." },
        { text: "大きな部屋［で］みんな［と］一緒に寝て、朝早く［から］練習［を］します。", translation: "They sleep together with everyone in one big room and train from early in the morning.", explanation: "で = where you do something. 〜と一緒に = \"together with ~.\" から = \"from\" (start time)." },
        { text: "膝や腰［の］けが［で］休む［と］、給料がもらえない順位［まで］下がってしまうこともあります。", translation: "If you sit out with a knee or back injury, you may even drop to a rank with no salary.", explanation: "で = the reason. 休むと = \"if / when you rest.\" まで = \"down to.\"" },
        { text: "力士［に］とって、一つ［の］勝ちはとても大切です。", translation: "For a wrestler, every single win is very important.", explanation: "Nにとって = \"for N.\" の connects the number to the noun." },
        { text: "2011年［に］、力士たちがお金［で］勝ち負け［を］決めていたこと［が］わかりました。", translation: "In 2011, it came out that wrestlers had been deciding wins and losses with money.", explanation: "に = the year. で = the means (with money). 〜ことがわかる = \"it becomes clear that ~.\"" },
      ],
      rearrange: [
        { translation: "Speaking of sumo, the yokozuna is the strongest.", chunks: ["相撲と言えば、", "横綱が", "一番強いです"], grammarKey: "tobira-1-11", hint: "「〜と言えば」を使って" },
        { translation: "Besides ramen, I also ate gyoza.", chunks: ["ラーメンの", "他に、", "餃子も", "食べました"], grammarKey: "tobira-3-1", hint: "「〜の他に〜も」を使って" },
        { translation: "The rule is that you can't wear shoes in this room.", chunks: ["この部屋では、", "靴を", "はいては", "いけない", "ことになっています"], grammarKey: "tobira-3-7", hint: "「〜ことになっている」を使って" },
        { translation: "My younger brother is about as big as a wrestler.", chunks: ["弟は", "力士と", "同じぐらい", "大きいです"], grammarKey: "tobira-3-2", hint: "「〜と同じぐらい」を使って" },
        { translation: "He wore a hat shaped like a fish.", chunks: ["魚のような", "形をした", "帽子を", "かぶっていました"], grammarKey: "tobira-3-8", hint: "「〜をした＋名詞」を使って" },
        { translation: "I think the training was hard.", chunks: ["練習は", "大変だった", "と思います"], hint: "「〜と思います」を使って（大変だ → 大変だったと思います）" },
        { translation: "The price is different depending on the seat.", chunks: ["値段は", "席に", "よって", "違います"], grammarKey: "tobira-1-7", hint: "「〜によって違う」を使って" },
        { translation: "I have to do chores after work.", chunks: ["仕事のあとで、", "雑用を", "しなければなりません"], grammarKey: "tobira-2-1", hint: "「〜なければならない」を使って" },
        { translation: "He came to Japan as a wrestler.", chunks: ["彼は", "力士として", "日本に", "来ました"], grammarKey: "tobira-3-6", hint: "「〜として」を使って" },
      ],
      reading: [
        { question: "相撲では、どうすれば勝ちますか。", answer: "相手を土俵の外に出すか、土俵の上に倒すかすれば勝ちです。", hints: ["相手", "土俵", "外", "出す", "倒す"] },
        { question: "十両以上の力士は、どんなものがもらえますか。", answer: "毎月100万円以上の給料の他に、自分の部屋ももらえます。", hints: ["給料", "100万円以上", "他に", "部屋"] },
        { question: "十両より下の力士の生活は、どうして大変なのですか。", answer: "毎月の給料がなく、大きな部屋でみんなと寝て、練習のあとに雑用もしなければならないからです。", hints: ["給料", "大きな部屋", "練習", "雑用"] },
        { question: "2011年に、3月の大会が中止になったのはなぜですか。", answer: "力士たちがお金で勝ち負けを決めていた、八百長事件のためです。", hints: ["お金", "勝ち負け", "決める", "八百長"] },
        { question: "相撲の大きな大会は、一年に何回ありますか。それぞれ何日間続きますか。", answer: "一年に六回あります。それぞれ15日間続きます。", hints: ["一年", "六回", "それぞれ", "続く"] },
        { question: "「付け人」とは、どんな人ですか。", answer: "十両以上の力士の、毎日の生活を手伝う若い力士のことです。", hints: ["十両", "毎日の生活", "手伝う", "若い"] },
        { question: "力士の順位は、どんな時に上がったり下がったりしますか。", answer: "勝ちが多ければ上がり、負けが多ければ下がります。けがで休むと、下がることもあります。", hints: ["勝ち", "負け", "多い", "けが", "休む"] },
        { question: "順位で生活が変わるのは、いいことだと思いますか。あなたの意見を書いてください。", answer: "（例）いいことだと思います。順位を上げるために、みんながもっと練習するようになるからです。", hints: ["順位", "生活", "練習", "〜と思います", "〜からです"] },
      ],
    },
  },
  {
    id: "aaron-byouin",
    title: "日本の病院と医療保険",
    subtitle: "アメリカとどう違う？",
    date: "2026-12-13",
    text: `日本に住む外国人がよく驚くことの一つは、病院の安さです。日本では、国民全員が医療保険に入ることになっています。この制度は1961年に始まりました。国民だけでなく、3か月より長く日本に住む外国人も、保険に入らなければなりません。

病院で払うお金は、ふつう全体の30%です。例えば、1万円の治療なら、3000円だけ払います。年齢によって、10%や20%の人もいます。それに、大きな手術のために払うお金がとても高くなる場合は、あとで一部が戻ってきます。

一方、アメリカには、国民全員が入る医療保険がありません。働いている人の多くは、会社の保険に入っています。お年寄りや収入が低い人のために、国の保険もあります。しかし、仕事を辞めると保険がなくなることもあるので、病院のお金はアメリカ人にとって大きな心配の一つだと言われています。

病院の選び方も違います。アメリカでは、保険の種類によって、行ける病院が決まっています。専門の医者に行く前に、まず近所の医者に相談しなければならないこともあります。日本では、どの病院に行くか、自分で選択することができます。例えば、膝が痛いなら、すぐに専門の病院に行っても大丈夫です。ただ、紹介状を持たないでとても大きな病院に行く場合は、最低でも7000円多く払うことになっています。

日本は、MRIの機械が多い国としても知られています。腰が痛くて病院に行くと、その日にMRI検査を受けられることもあります。しかし、待つ時間が長いという問題もあります。「3時間待ちの3分診療」というのは、長く待っても、医者と話す時間はとても短いという意味です。

どちらの国にも、いいところと悪いところがあります。もし日本で病気になったら、保険証の代わりに、マイナンバーカードを持って病院に行きましょう。症状を日本語で説明するのが難しい場合は、英語が話せる医者を先に調べておくのもいいでしょう。`,
    targetGrammar: ["tobira-1-2", "tobira-1-4", "tobira-1-6", "tobira-1-7", "tobira-1-10", "tobira-1-13", "tobira-1-14", "tobira-2-1", "tobira-2-3", "tobira-2-4", "tobira-2-5", "tobira-2-6", "tobira-2-7", "tobira-2-14", "tobira-3-4", "tobira-3-5", "tobira-3-6", "tobira-3-7"],
    targetVocab: ["医療保険", "年齢", "手術", "種類", "専門", "近所", "選択する", "膝", "最低でも", "腰", "MRI検査", "症状", "調べる"],
    annotations: {
      "日本": { reading: "にほん", pos: "固有名詞", meaning: "Japan", readingOnly: true },
      "日本語": { reading: "にほんご", pos: "名詞", meaning: "Japanese (language)", readingOnly: true },
      "その日": { reading: "そのひ", pos: "名詞", meaning: "that day; the same day", readingOnly: true },
      "3分": { reading: "さんぷん", pos: "名詞", meaning: "three minutes", readingOnly: true },
      "国民": { reading: "こくみん", pos: "名詞", meaning: "citizens; the people of a country" },
      "全員": { reading: "ぜんいん", pos: "名詞", meaning: "everyone; all members" },
      "医療保険": { reading: "いりょうほけん", pos: "名詞", meaning: "medical insurance" },
      "制度": { reading: "せいど", pos: "名詞", meaning: "system (of rules)", note: "1961年に始まったこの制度は「国民皆保険（こくみんかいほけん）」と呼ばれる。" },
      "治療": { reading: "ちりょう", pos: "名詞・する動詞", meaning: "medical treatment" },
      "年齢": { reading: "ねんれい", pos: "名詞", meaning: "age" },
      "手術": { reading: "しゅじゅつ", pos: "名詞・する動詞", meaning: "surgery; operation" },
      "場合": { reading: "ばあい", pos: "名詞", meaning: "case; when ~" },
      "一部": { reading: "いちぶ", pos: "名詞", meaning: "a part (of something)" },
      "お年寄り": { reading: "おとしより", pos: "名詞", meaning: "elderly people" },
      "収入": { reading: "しゅうにゅう", pos: "名詞", meaning: "income" },
      "辞める": { reading: "やめる", pos: "動詞（一段）", meaning: "to quit (a job)" },
      "心配": { reading: "しんぱい", pos: "名詞・する動詞", meaning: "worry; concern" },
      "種類": { reading: "しゅるい", pos: "名詞", meaning: "kind; type" },
      "専門": { reading: "せんもん", pos: "名詞", meaning: "specialty; specialist (field)" },
      "近所": { reading: "きんじょ", pos: "名詞", meaning: "neighborhood" },
      "相談": { reading: "そうだん", pos: "名詞・する動詞", meaning: "consulting; asking for advice" },
      "選択する": { reading: "せんたくする", pos: "する動詞", meaning: "to choose; to select", note: "「選ぶ」より少しかたい言葉。" },
      "膝": { reading: "ひざ", pos: "名詞", meaning: "knee" },
      "紹介状": { reading: "しょうかいじょう", pos: "名詞", meaning: "referral letter", note: "近所の医者が、大きな病院の医者に書く手紙。" },
      "最低でも": { reading: "さいていでも", pos: "副詞", meaning: "at least" },
      "機械": { reading: "きかい", pos: "名詞", meaning: "machine" },
      "腰": { reading: "こし", pos: "名詞", meaning: "lower back; hips" },
      "MRI検査": { reading: "エムアールアイけんさ", pos: "名詞", meaning: "MRI scan" },
      "受けられる": { reading: "うけられる", pos: "動詞（一段）", meaning: "can receive; can undergo (a test)" },
      "診療": { reading: "しんりょう", pos: "名詞・する動詞", meaning: "medical examination and treatment" },
      "保険証": { reading: "ほけんしょう", pos: "名詞", meaning: "health insurance card", note: "2025年から、保険証の代わりにマイナンバーカードなどを使う。" },
      "マイナンバーカード": { reading: "マイナンバーカード", pos: "名詞", meaning: "My Number card (Japan's personal ID card)" },
      "症状": { reading: "しょうじょう", pos: "名詞", meaning: "symptom" },
      "説明": { reading: "せつめい", pos: "名詞・する動詞", meaning: "explanation" },
      "調べて": { reading: "しらべて", pos: "動詞（一段）", meaning: "to look up (て形)" },
    },
    translations: {
      "日本に住む外国人がよく驚くことの一つは、病院の安さです。": "One of the things that often surprises foreigners living in Japan is how cheap hospitals are.",
      "日本では、国民全員が医療保険に入ることになっています。": "In Japan, all citizens are required to have medical insurance.",
      "この制度は1961年に始まりました。": "This system started in 1961.",
      "国民だけでなく、3か月より長く日本に住む外国人も、保険に入らなければなりません。": "Not only citizens but also foreigners who live in Japan for longer than three months have to join the insurance.",
      "病院で払うお金は、ふつう全体の30%です。": "What you pay at the hospital is normally 30% of the total.",
      "例えば、1万円の治療なら、3000円だけ払います。": "For example, if it's a 10,000-yen treatment, you pay only 3,000 yen.",
      "年齢によって、10%や20%の人もいます。": "Depending on their age, some people pay 10% or 20%.",
      "それに、大きな手術のために払うお金がとても高くなる場合は、あとで一部が戻ってきます。": "On top of that, when the money you pay for something like a major operation gets very high, part of it is returned to you later.",
      "一方、アメリカには、国民全員が入る医療保険がありません。": "The U.S., on the other hand, has no medical insurance that all citizens join.",
      "働いている人の多くは、会社の保険に入っています。": "Many working people are on their company's insurance.",
      "お年寄りや収入が低い人のために、国の保険もあります。": "There is also government insurance for the elderly and people with low incomes.",
      "しかし、仕事を辞めると保険がなくなることもあるので、病院のお金はアメリカ人にとって大きな心配の一つだと言われています。": "However, people can lose their insurance when they quit their job, so hospital bills are said to be one of the big worries for Americans.",
      "病院の選び方も違います。": "The way you choose a hospital is different, too.",
      "アメリカでは、保険の種類によって、行ける病院が決まっています。": "In the U.S., which hospitals you can go to is decided by the type of insurance you have.",
      "専門の医者に行く前に、まず近所の医者に相談しなければならないこともあります。": "Sometimes you have to see a doctor in your neighborhood first, before going to a specialist.",
      "日本では、どの病院に行くか、自分で選択することができます。": "In Japan, you can choose for yourself which hospital to go to.",
      "例えば、膝が痛いなら、すぐに専門の病院に行っても大丈夫です。": "For example, if your knee hurts, it's fine to go straight to a specialist hospital.",
      "ただ、紹介状を持たないでとても大きな病院に行く場合は、最低でも7000円多く払うことになっています。": "However, if you go to a very large hospital without a referral letter, the rule is that you pay at least 7,000 yen more.",
      "日本は、MRIの機械が多い国としても知られています。": "Japan is also known as a country with a lot of MRI machines.",
      "腰が痛くて病院に行くと、その日にMRI検査を受けられることもあります。": "If you go to the hospital with back pain, you can sometimes get an MRI scan the same day.",
      "しかし、待つ時間が長いという問題もあります。": "However, there's also the problem that waiting times are long.",
      "「3時間待ちの3分診療」というのは、長く待っても、医者と話す時間はとても短いという意味です。": "\"A three-minute exam after a three-hour wait\" means that even if you wait a long time, the time you talk with the doctor is very short.",
      "どちらの国にも、いいところと悪いところがあります。": "Both countries have good points and bad points.",
      "もし日本で病気になったら、保険証の代わりに、マイナンバーカードを持って病院に行きましょう。": "If you get sick in Japan, take your My Number card to the hospital instead of an insurance card.",
      "症状を日本語で説明するのが難しい場合は、英語が話せる医者を先に調べておくのもいいでしょう。": "If it's hard to explain your symptoms in Japanese, it may also be a good idea to look up a doctor who speaks English in advance.",
    },
    translationPractice: [
      "日本に住む外国人がよく驚くことの一つは、病院の安さです。",
      "国民だけでなく、3か月より長く日本に住む外国人も、保険に入らなければなりません。",
      "例えば、1万円の治療なら、3000円だけ払います。",
      "年齢によって、10%や20%の人もいます。",
      "しかし、仕事を辞めると保険がなくなることもあるので、病院のお金はアメリカ人にとって大きな心配の一つだと言われています。",
      "アメリカでは、保険の種類によって、行ける病院が決まっています。",
      "日本では、どの病院に行くか、自分で選択することができます。",
      "例えば、膝が痛いなら、すぐに専門の病院に行っても大丈夫です。",
      "腰が痛くて病院に行くと、その日にMRI検査を受けられることもあります。",
      "しかし、待つ時間が長いという問題もあります。",
      "「3時間待ちの3分診療」というのは、長く待っても、医者と話す時間はとても短いという意味です。",
      "症状を日本語で説明するのが難しい場合は、英語が話せる医者を先に調べておくのもいいでしょう。",
    ],
    quiz: {
      cloze: [
        { before: "日本では、国民全員が", after: "に入ることになっています。", options: ["診療", "収入", "医療保険", "手術"], answer: 2, explanation: "病院のお金のための保険を「医療保険」といいます。" },
        { before: "", after: "によって、10%や20%の人もいます。", options: ["年齢", "種類", "専門", "近所"], answer: 0, explanation: "何歳かということを「年齢」といいます。" },
        { before: "大きな", after: "のために払うお金がとても高くなる場合は、あとで一部が戻ってきます。", options: ["症状", "機械", "制度", "手術"], answer: 3, explanation: "体を切って治すことを「手術」といいます。" },
        { before: "アメリカでは、保険の", after: "によって、行ける病院が決まっています。", options: ["症状", "種類", "心配", "一部"], answer: 1, explanation: "いろいろなタイプのことを「種類」といいます。" },
        { before: "", after: "の医者に行く前に、まず近所の医者に相談しなければならないこともあります。", options: ["専門", "収入", "全員", "年齢"], answer: 0, explanation: "一つの分野をよく知っていることを「専門」といいます。" },
        { before: "日本では、どの病院に行くか、自分で", after: "ことができます。", options: ["心配する", "相談する", "選択する", "説明する"], answer: 2, explanation: "いくつかの中から選ぶことを「選択する」といいます。" },
        { before: "とても大きな病院に行く場合は、", after: "7000円多く払うことになっています。", options: ["全員", "最低でも", "一部", "一方"], answer: 1, explanation: "7000円より少なくはない、という意味で「最低でも」を使います。" },
        { before: "", after: "を日本語で説明するのが難しい場合は、", options: ["機械", "国民", "近所", "症状"], answer: 3, explanation: "痛い、熱があるなど、病気のときの体の様子を「症状」といいます。" },
      ],
      grammarChoice: [
        {
          translation: "One of the things that often surprises foreigners living in Japan is how cheap hospitals are.",
          before: "日本に住む外国人がよく驚くこと",
          after: "、病院の安さです。",
          options: ["にとって", "の一つは", "として", "によって"],
          answer: 1,
          grammarKey: "tobira-2-3",
          explanation: "〜の一つ = \"one of ~.\"",
        },
        {
          translation: "In Japan, all citizens are required to have medical insurance.",
          before: "日本では、国民全員が医療保険に入る",
          after: "。",
          options: ["ことになっています", "ことがあります", "ようになりました", "と言われています"],
          answer: 0,
          grammarKey: "tobira-3-7",
          explanation: "〜ことになっている = it is the rule (someone else decided it).",
        },
        {
          translation: "Not only citizens but also foreigners who live in Japan for longer than three months have to join the insurance.",
          before: "国民",
          after: "、3か月より長く日本に住む外国人も、保険に入らなければなりません。",
          options: ["ではなく", "にとって", "だけでなく", "として"],
          answer: 2,
          grammarKey: "tobira-1-14",
          explanation: "AだけでなくBも = \"not only A but also B.\"",
        },
        {
          translation: "For example, if it's a 10,000-yen treatment, you pay only 3,000 yen.",
          before: "例えば、1万円の治療",
          after: "、3000円だけ払います。",
          options: ["として", "なら", "ために", "だけでなく"],
          answer: 1,
          grammarKey: "tobira-3-5",
          explanation: "Nなら = \"if it's N.\"",
        },
        {
          translation: "However, people can lose their insurance when they quit their job, so hospital bills are said to be one of the big worries for Americans.",
          before: "しかし、仕事を辞めると保険がなくなることもあるので、病院のお金はアメリカ人にとって大きな心配の一つだ",
          after: "。",
          options: ["ことになっています", "ことがあります", "ようになります", "と言われています"],
          answer: 3,
          grammarKey: "tobira-1-10",
          explanation: "〜と言われている = \"it is said that ~.\" Add だ after a noun: 一つだと.",
        },
        {
          translation: "Japan is also known as a country with a lot of MRI machines.",
          before: "日本は、MRIの機械が多い国",
          after: "知られています。",
          options: ["にとっても", "によっても", "としても", "のために"],
          answer: 2,
          grammarKey: "tobira-3-6",
          explanation: "Nとして = \"as N.\" 〜としても adds \"also.\"",
        },
        {
          translation: "\"A three-minute exam after a three-hour wait\" means that even if you wait a long time, the time you talk with the doctor is very short.",
          before: "「3時間待ちの3分診療」",
          after: "、長く待っても、医者と話す時間はとても短いという意味です。",
          options: ["というのは", "と言えば", "にとって", "の代わりに"],
          answer: 0,
          grammarKey: "tobira-1-13",
          explanation: "XというのはYという意味だ explains what X means.",
        },
        {
          translation: "If you get sick in Japan, take your My Number card to the hospital instead of an insurance card.",
          before: "もし日本で病気になったら、保険証",
          after: "、マイナンバーカードを持って病院に行きましょう。",
          options: ["の他に", "のために", "によって", "の代わりに"],
          answer: 3,
          grammarKey: "tobira-2-5",
          explanation: "Nの代わりに = \"instead of N.\"",
        },
      ],
      particle: [
        { text: "日本では、国民全員［が］医療保険［に］入ること［に］なっています。", translation: "In Japan, all citizens are required to have medical insurance.", explanation: "保険に入る = \"join insurance.\" 〜ことになっている = it is the rule." },
        { text: "それに、大きな手術［の］ため［に］払うお金［が］とても高くなる場合は、あとで一部［が］戻ってきます。", translation: "On top of that, when the money you pay for something like a major operation gets very high, part of it is returned to you later.", explanation: "Nのために = \"for N.\" Inside 〜場合, the subject takes が." },
        { text: "働いている人［の］多くは、会社［の］保険［に］入っています。", translation: "Many working people are on their company's insurance.", explanation: "人の多く = \"many of the people.\" 保険に入る takes に." },
        { text: "お年寄りや収入［が］低い人［の］ため［に］、国［の］保険もあります。", translation: "There is also government insurance for the elderly and people with low incomes.", explanation: "収入が低い describes 人. Nのために = \"for N.\"" },
        { text: "専門［の］医者に行く前［に］、まず近所［の］医者［に］相談しなければならないこともあります。", translation: "Sometimes you have to see a doctor in your neighborhood first, before going to a specialist.", explanation: "〜前に = \"before ~.\" The person you ask takes に (医者に相談する)." },
        { text: "ただ、紹介状［を］持たないでとても大きな病院［に］行く場合は、最低でも7000円多く払うこと［に］なっています。", translation: "However, if you go to a very large hospital without a referral letter, the rule is that you pay at least 7,000 yen more.", explanation: "を = the object of 持つ. に = where you go. 〜ことになっている = it is the rule." },
        { text: "日本は、MRIの機械［が］多い国［と］しても知られています。", translation: "Japan is also known as a country with a lot of MRI machines.", explanation: "機械が多い describes 国. Nとして = \"as N.\"" },
        { text: "もし日本［で］病気［に］なったら、保険証［の］代わり［に］、マイナンバーカード［を］持って病院に行きましょう。", translation: "If you get sick in Japan, take your My Number card to the hospital instead of an insurance card.", explanation: "で = where it happens. 病気になる = \"get sick.\" Nの代わりに = \"instead of N.\"" },
      ],
      rearrange: [
        { translation: "One of my favorite foods is ramen.", chunks: ["好きな", "食べ物の", "一つは、", "ラーメンです"], grammarKey: "tobira-2-3", hint: "「〜の一つは」を使って" },
        { translation: "Not only my knee but also my lower back hurts.", chunks: ["膝だけでなく、", "腰も", "痛いです"], grammarKey: "tobira-1-14", hint: "「〜だけでなく〜も」を使って" },
        { translation: "If you have a fever, you should go to the hospital.", chunks: ["熱があるなら、", "病院に行った", "ほうがいいです"], grammarKey: "tobira-3-5", hint: "「〜なら」を使って" },
        { translation: "At my company, the rule is that we start work at nine.", chunks: ["僕の会社では、", "9時に", "仕事を", "始める", "ことになっています"], grammarKey: "tobira-3-7", hint: "「〜ことになっている」を使って" },
        { translation: "I went to the hospital instead of my wife.", chunks: ["妻の", "代わりに、", "私が", "病院に行きました"], grammarKey: "tobira-2-5", hint: "「〜の代わりに」を使って" },
        { translation: "The surgery was expensive, but I think it was good.", chunks: ["手術は", "高かったですが、", "よかった", "と思います"], hint: "「〜と思います」を使って（高い → 高かった、いい → よかった）" },
        { translation: "This town is known for its hot springs.", chunks: ["この町は", "温泉で", "知られています"], grammarKey: "tobira-1-4", hint: "「〜で知られている」を使って" },
        { translation: "If your symptoms are bad, please call the hospital.", chunks: ["症状が", "ひどい", "場合は、", "病院に電話してください"], grammarKey: "tobira-2-14", hint: "「〜場合は」を使って" },
        { translation: "It is said that Japanese medical insurance is cheap.", chunks: ["日本の", "医療保険は", "安いと", "言われています"], grammarKey: "tobira-1-10", hint: "「〜と言われている」を使って" },
      ],
      reading: [
        { question: "日本に住む外国人も、医療保険に入らなければなりませんか。", answer: "はい。3か月より長く日本に住む外国人は、入らなければなりません。", hints: ["3か月", "長く", "住む", "入る"] },
        { question: "日本の病院で1万円の治療を受けたら、ふつういくら払いますか。それはなぜですか。", answer: "3000円払います。病院で払うお金は、ふつう全体の30%だからです。", hints: ["3000円", "全体", "30%"] },
        { question: "病院の選び方は、日本とアメリカでどう違いますか。", answer: "アメリカでは保険の種類によって行ける病院が決まっていますが、日本では自分で選択することができます。", hints: ["保険の種類", "決まる", "自分で", "選択する"] },
        { question: "「3時間待ちの3分診療」とは、どんな意味ですか。", answer: "長く待っても、医者と話す時間はとても短いという意味です。", hints: ["待つ", "医者", "話す", "短い"] },
        { question: "アメリカ人にとって、病院のお金が大きな心配なのはどうしてですか。", answer: "国民全員が入る保険がなく、仕事を辞めると保険がなくなることもあるからです。", hints: ["国民全員", "保険", "仕事", "辞める", "なくなる"] },
        { question: "紹介状を持たないで、とても大きな病院に行くとどうなりますか。", answer: "最低でも7000円多く払うことになっています。", hints: ["最低でも", "7000円", "多く", "払う"] },
        { question: "日本で病気になったら、病院に何を持って行くといいですか。", answer: "保険証の代わりに、マイナンバーカードを持って行くといいです。", hints: ["保険証", "代わりに", "マイナンバーカード"] },
        { question: "日本とアメリカの医療保険では、どちらのほうがいいと思いますか。理由も書いてください。", answer: "（例）日本のほうがいいと思います。国民全員が保険に入っていて、安く病院に行けるからです。", hints: ["〜のほうがいい", "〜と思います", "安い", "待つ", "選択する"] },
      ],
    },
  },
  {
    id: "aaron-owarai",
    title: "日本のお笑い",
    subtitle: "漫才とスタンダップはどう違う？",
    date: "2026-12-20",
    text: `日本でお笑いと言えば、やはり漫才でしょう。お笑いは、日本のテレビで一番人気があるジャンルの一つです。テレビをつけると、毎日のようにお笑い芸人が出ています。芸人はネタを見せるだけでなく、バラエティ番組の司会もします。人気がある芸人は、日本で一番忙しい人たちだと言われています。

漫才は、ふつう二人で演じます。二人とも同じ色をしたスーツを着て、舞台に立つことがよくあります。一人は「ボケ」、もう一人は「ツッコミ」と呼ばれます。ボケというのは、わざと変なことや間違ったことを言う役のことです。ツッコミは、ボケの変な言葉に「なんでやねん」などと叫んで反応する役です。アメリカのスタンダップコメディのように一人で話すのではなく、二人の会話で観客を笑わせるのです。

芸人になる方法も、昔とはずいぶん違います。昔は、有名な芸人の弟子になって、何年も雑用をしながら芸を学ぶのが普通でした。今は、大きな芸能事務所が作った養成所に申し込む人がほとんどです。一番有名なのは、吉本興業の養成所「NSC」です。入学するためには、一年間で数十万円の授業料を払わなければなりません。

養成所を卒業すると、その事務所に所属して、プロの芸人として活動します。しかし、すぐに人気が出る人は多くありません。劇場に出ても、若手の芸人がもらえるお金はとても少ないです。そのため、アルバイトをしながらネタを書いている人がたくさんいます。また、吉本興業では、長い間、芸人と事務所の間に契約書がありませんでした。2019年にこのことが大きな問題になって、今は契約書を作ることになっています。

笑いのスタイルも、国によって違います。日本のお笑いでは、ダジャレなどの言葉遊びがよく使われます。それに、「なんでやねん」のような決まり文句も、観客は何度聞いても笑います。一方、アメリカのスタンダップでは、自分の視点から生活や政治について話して、誇張や皮肉で笑わせることが多いです。外国人にとって、日本語のダジャレがわかるようになるのは、かなり難しいかもしれません。

漫才の一番大きな大会は、毎年12月に決勝戦がある「M-1グランプリ」です。結成15年以内のコンビなら、プロでもアマチュアでも申し込むことができます。最近は毎年1万組以上が申し込んで、夏から何回も予選が行われます。優勝したコンビには、賞金1000万円の他に、テレビの仕事もたくさん来ます。無名の芸人が、一晩で有名になることもあるのです。

日本のお笑いを見るなら、まずM-1の決勝戦の動画がおすすめです。字幕がないと、全部わかるのは難しいかもしれません。でも、ボケとツッコミのリズムは、言葉がわからなくても楽しめると思います。アメリカのコメディと比べながら見ると、もっとおもしろいでしょう。`,
    targetGrammar: ["tobira-1-3", "tobira-1-6", "tobira-1-7", "tobira-1-10", "tobira-1-11", "tobira-1-13", "tobira-1-14", "tobira-2-1", "tobira-2-3", "tobira-2-4", "tobira-2-6", "tobira-2-7", "tobira-2-11", "tobira-2-12", "tobira-2-15", "tobira-3-1", "tobira-3-4", "tobira-3-5", "tobira-3-6", "tobira-3-7", "tobira-3-8"],
    targetVocab: ["ジャンル", "司会", "叫ぶ", "反応", "雑用", "事務所", "申し込む", "契約", "ダジャレ", "言葉遊び", "決まり文句", "視点", "誇張", "決勝戦", "予選", "優勝", "字幕"],
    annotations: {
      "日本": { reading: "にほん", pos: "固有名詞", meaning: "Japan", readingOnly: true },
      "一年間": { reading: "いちねんかん", pos: "名詞", meaning: "for one year", readingOnly: true },
      "数十万円": { reading: "すうじゅうまんえん", pos: "名詞", meaning: "several hundred thousand yen", readingOnly: true },
      "1万組": { reading: "いちまんくみ", pos: "名詞", meaning: "10,000 pairs (teams)", readingOnly: true },
      "1000万円": { reading: "いっせんまんえん", pos: "名詞", meaning: "10 million yen", readingOnly: true },
      "行う": { reading: "おこなう", pos: "動詞（五段）", meaning: "to hold; to carry out", readingOnly: true },
      "他": { reading: "ほか", pos: "名詞", meaning: "other; besides", readingOnly: true },
      "二人": { reading: "ふたり", pos: "名詞", meaning: "two people", readingOnly: true },
      "一人": { reading: "ひとり", pos: "名詞", meaning: "one person", readingOnly: true },
      "間": { reading: "あいだ", pos: "名詞", meaning: "between; (for a) period", readingOnly: true },
      "12月": { reading: "じゅうにがつ", pos: "名詞", meaning: "December", readingOnly: true },
      "何と": { reading: "なんと", pos: "表現", meaning: "what (is it called)", readingOnly: true },
      "お笑い": { reading: "おわらい", pos: "名詞", meaning: "comedy", note: "テレビや舞台で人を笑わせる芸のこと。" },
      "漫才": { reading: "まんざい", pos: "名詞", meaning: "manzai: two-person stand-up comedy" },
      "ジャンル": { reading: "ジャンル", pos: "名詞", meaning: "genre" },
      "芸人": { reading: "げいにん", pos: "名詞", meaning: "comedian; entertainer", note: "「お笑い芸人」とも言う。" },
      "ネタ": { reading: "ネタ", pos: "名詞", meaning: "material; a comedy routine", note: "芸人が舞台で見せる漫才やコントの中身。" },
      "バラエティ番組": { reading: "バラエティばんぐみ", pos: "名詞", meaning: "variety show" },
      "司会": { reading: "しかい", pos: "名詞・する動詞", meaning: "host; MC" },
      "演じる": { reading: "えんじる", pos: "動詞（一段）", meaning: "to perform; to act" },
      "舞台": { reading: "ぶたい", pos: "名詞", meaning: "stage" },
      "ボケ": { reading: "ボケ", pos: "名詞", meaning: "boke: the funny one who says silly things" },
      "ツッコミ": { reading: "ツッコミ", pos: "名詞", meaning: "tsukkomi: the straight man who corrects the boke", note: "動詞は「つっこむ」。ボケに「つっこむ」と言う。" },
      "わざと": { reading: "わざと", pos: "副詞", meaning: "on purpose" },
      "役": { reading: "やく", pos: "名詞", meaning: "role; part" },
      "なんでやねん": { reading: "なんでやねん", pos: "表現", meaning: "Why?! / What are you talking about?! (Kansai dialect)", note: "関西弁で「どうしてだよ」。ツッコミの一番有名な言葉。" },
      "叫ぶ": { reading: "さけぶ", pos: "動詞（五段）", meaning: "to shout" },
      "反応": { reading: "はんのう", pos: "名詞・する動詞", meaning: "reaction" },
      "スタンダップコメディ": { reading: "スタンダップコメディ", pos: "名詞", meaning: "stand-up comedy" },
      "観客": { reading: "かんきゃく", pos: "名詞", meaning: "audience" },
      "笑わせる": { reading: "わらわせる", pos: "動詞（一段）", meaning: "to make (someone) laugh", note: "「笑う」の使役形。" },
      "弟子": { reading: "でし", pos: "名詞", meaning: "apprentice; disciple" },
      "雑用": { reading: "ざつよう", pos: "名詞", meaning: "chores; errands" },
      "芸": { reading: "げい", pos: "名詞", meaning: "art; performance skill" },
      "芸能事務所": { reading: "げいのうじむしょ", pos: "名詞", meaning: "talent agency", note: "「事務所」だけでもよく言う。" },
      "養成所": { reading: "ようせいじょ", pos: "名詞", meaning: "training school" },
      "申し込む": { reading: "もうしこむ", pos: "動詞（五段）", meaning: "to apply; to sign up" },
      "吉本興業": { reading: "よしもとこうぎょう", pos: "固有名詞", meaning: "Yoshimoto Kogyo (Japan's biggest comedy agency)" },
      "授業料": { reading: "じゅぎょうりょう", pos: "名詞", meaning: "tuition" },
      "所属": { reading: "しょぞく", pos: "名詞・する動詞", meaning: "belonging to (a company, team, etc.)" },
      "活動": { reading: "かつどう", pos: "名詞・する動詞", meaning: "activity; working (as ~)" },
      "劇場": { reading: "げきじょう", pos: "名詞", meaning: "theater" },
      "若手": { reading: "わかて", pos: "名詞", meaning: "young (in a profession); up-and-coming" },
      "契約書": { reading: "けいやくしょ", pos: "名詞", meaning: "written contract" },
      "ダジャレ": { reading: "ダジャレ", pos: "名詞", meaning: "pun; dad joke" },
      "言葉遊び": { reading: "ことばあそび", pos: "名詞", meaning: "wordplay" },
      "決まり文句": { reading: "きまりもんく", pos: "名詞", meaning: "set phrase; catchphrase" },
      "視点": { reading: "してん", pos: "名詞", meaning: "point of view" },
      "政治": { reading: "せいじ", pos: "名詞", meaning: "politics" },
      "誇張": { reading: "こちょう", pos: "名詞・する動詞", meaning: "exaggeration" },
      "皮肉": { reading: "ひにく", pos: "名詞", meaning: "sarcasm; irony" },
      "決勝戦": { reading: "けっしょうせん", pos: "名詞", meaning: "final (match)" },
      "結成": { reading: "けっせい", pos: "名詞・する動詞", meaning: "forming (a group)", note: "「結成15年以内」＝コンビを作ってから15年まで。" },
      "コンビ": { reading: "コンビ", pos: "名詞", meaning: "(comedy) duo" },
      "予選": { reading: "よせん", pos: "名詞", meaning: "qualifying round" },
      "優勝": { reading: "ゆうしょう", pos: "名詞・する動詞", meaning: "winning the championship" },
      "賞金": { reading: "しょうきん", pos: "名詞", meaning: "prize money" },
      "無名": { reading: "むめい", pos: "名詞", meaning: "unknown; nameless" },
      "一晩": { reading: "ひとばん", pos: "名詞", meaning: "one night", note: "「一晩で」＝とても短い時間で。" },
      "字幕": { reading: "じまく", pos: "名詞", meaning: "subtitles" },
    },
    translations: {
      "日本でお笑いと言えば、やはり漫才でしょう。": "When it comes to comedy in Japan, it has to be manzai.",
      "お笑いは、日本のテレビで一番人気があるジャンルの一つです。": "Comedy is one of the most popular genres on Japanese TV.",
      "テレビをつけると、毎日のようにお笑い芸人が出ています。": "When you turn on the TV, comedians are on almost every day.",
      "芸人はネタを見せるだけでなく、バラエティ番組の司会もします。": "Comedians don't just perform their routines; they also host variety shows.",
      "人気がある芸人は、日本で一番忙しい人たちだと言われています。": "Popular comedians are said to be the busiest people in Japan.",
      "漫才は、ふつう二人で演じます。": "Manzai is usually performed by two people.",
      "二人とも同じ色をしたスーツを着て、舞台に立つことがよくあります。": "Often, both of them go on stage wearing suits of the same color.",
      "一人は「ボケ」、もう一人は「ツッコミ」と呼ばれます。": "One is called the \"boke,\" and the other the \"tsukkomi.\"",
      "ボケというのは、わざと変なことや間違ったことを言う役のことです。": "The boke is the role of the one who says strange or wrong things on purpose.",
      "ツッコミは、ボケの変な言葉に「なんでやねん」などと叫んで反応する役です。": "The tsukkomi is the role of reacting to the boke's strange words by shouting things like \"Nande yanen!\" (\"What are you talking about?!\").",
      "アメリカのスタンダップコメディのように一人で話すのではなく、二人の会話で観客を笑わせるのです。": "Rather than one person talking, as in American stand-up comedy, they make the audience laugh through a conversation between two.",
      "芸人になる方法も、昔とはずいぶん違います。": "The way people become comedians is also quite different from the past.",
      "昔は、有名な芸人の弟子になって、何年も雑用をしながら芸を学ぶのが普通でした。": "In the past, it was normal to become a famous comedian's apprentice and learn the craft while doing chores for years.",
      "今は、大きな芸能事務所が作った養成所に申し込む人がほとんどです。": "Now, most people apply to a training school run by a big talent agency.",
      "一番有名なのは、吉本興業の養成所「NSC」です。": "The most famous one is Yoshimoto Kogyo's training school, NSC.",
      "入学するためには、一年間で数十万円の授業料を払わなければなりません。": "To enroll, you have to pay several hundred thousand yen in tuition for one year.",
      "養成所を卒業すると、その事務所に所属して、プロの芸人として活動します。": "After graduating from the school, you join that agency and work as a professional comedian.",
      "しかし、すぐに人気が出る人は多くありません。": "However, not many people become popular right away.",
      "劇場に出ても、若手の芸人がもらえるお金はとても少ないです。": "Even when they perform at a theater, young comedians get very little money.",
      "そのため、アルバイトをしながらネタを書いている人がたくさんいます。": "Because of that, many of them write their material while working part-time jobs.",
      "また、吉本興業では、長い間、芸人と事務所の間に契約書がありませんでした。": "Also, at Yoshimoto Kogyo, for a long time there were no written contracts between the comedians and the agency.",
      "2019年にこのことが大きな問題になって、今は契約書を作ることになっています。": "In 2019 this became a big problem, and now the rule is to make written contracts.",
      "笑いのスタイルも、国によって違います。": "Styles of humor also differ from country to country.",
      "日本のお笑いでは、ダジャレなどの言葉遊びがよく使われます。": "In Japanese comedy, wordplay such as puns is used a lot.",
      "それに、「なんでやねん」のような決まり文句も、観客は何度聞いても笑います。": "On top of that, audiences laugh at catchphrases like \"Nande yanen\" no matter how many times they hear them.",
      "一方、アメリカのスタンダップでは、自分の視点から生活や政治について話して、誇張や皮肉で笑わせることが多いです。": "In American stand-up, on the other hand, comedians often talk about life and politics from their own point of view and get laughs with exaggeration and sarcasm.",
      "外国人にとって、日本語のダジャレがわかるようになるのは、かなり難しいかもしれません。": "For foreigners, getting to the point where you understand Japanese puns may be pretty hard.",
      "漫才の一番大きな大会は、毎年12月に決勝戦がある「M-1グランプリ」です。": "The biggest manzai contest is the M-1 Grand Prix, whose final is held every December.",
      "結成15年以内のコンビなら、プロでもアマチュアでも申し込むことができます。": "Any duo formed within the last 15 years can enter, whether they're pros or amateurs.",
      "最近は毎年1万組以上が申し込んで、夏から何回も予選が行われます。": "These days more than 10,000 duos enter every year, and there are many qualifying rounds starting in the summer.",
      "優勝したコンビには、賞金1000万円の他に、テレビの仕事もたくさん来ます。": "Besides 10 million yen in prize money, the winning duo also gets lots of TV work.",
      "無名の芸人が、一晩で有名になることもあるのです。": "An unknown comedian can become famous overnight.",
      "日本のお笑いを見るなら、まずM-1の決勝戦の動画がおすすめです。": "If you're going to watch Japanese comedy, I recommend starting with videos of the M-1 final.",
      "字幕がないと、全部わかるのは難しいかもしれません。": "Without subtitles, it might be hard to understand everything.",
      "でも、ボケとツッコミのリズムは、言葉がわからなくても楽しめると思います。": "But I think you can enjoy the rhythm of the boke and tsukkomi even if you don't understand the words.",
      "アメリカのコメディと比べながら見ると、もっとおもしろいでしょう。": "It will probably be even more fun if you watch while comparing it with American comedy.",
    },
    translationPractice: [
      "テレビをつけると、毎日のようにお笑い芸人が出ています。",
      "人気がある芸人は、日本で一番忙しい人たちだと言われています。",
      "二人とも同じ色をしたスーツを着て、舞台に立つことがよくあります。",
      "ボケというのは、わざと変なことや間違ったことを言う役のことです。",
      "アメリカのスタンダップコメディのように一人で話すのではなく、二人の会話で観客を笑わせるのです。",
      "入学するためには、一年間で数十万円の授業料を払わなければなりません。",
      "そのため、アルバイトをしながらネタを書いている人がたくさんいます。",
      "2019年にこのことが大きな問題になって、今は契約書を作ることになっています。",
      "笑いのスタイルも、国によって違います。",
      "それに、「なんでやねん」のような決まり文句も、観客は何度聞いても笑います。",
      "結成15年以内のコンビなら、プロでもアマチュアでも申し込むことができます。",
      "無名の芸人が、一晩で有名になることもあるのです。",
    ],
    quiz: {
      particle: [
        { text: "漫才［は］、ふつう二人［で］演じます。", translation: "Manzai is usually performed by two people.", explanation: "は marks the topic. で with a number of people = \"as a group of ~\"." },
        { text: "一人［は］「ボケ」、もう一人［は］「ツッコミ」［と］呼ばれます。", translation: "One is called the \"boke,\" and the other the \"tsukkomi.\"", explanation: "は contrasts the two people. と marks the name in 〜と呼ばれる (\"be called ~\")." },
        { text: "養成所を卒業すると、その事務所［に］所属して、プロ［の］芸人［と］して活動します。", translation: "After graduating from the school, you join that agency and work as a professional comedian.", explanation: "所属する takes に. の connects two nouns. Nとして = \"as N.\"" },
        { text: "また、吉本興業では、長い間、芸人［と］事務所［の］間［に］契約書がありませんでした。", translation: "Also, at Yoshimoto Kogyo, for a long time there were no written contracts between the comedians and the agency.", explanation: "AとBの間 = \"between A and B.\" に marks where something exists (with ある)." },
        { text: "日本のお笑い［で］は、ダジャレなど［の］言葉遊び［が］よく使われます。", translation: "In Japanese comedy, wordplay such as puns is used a lot.", explanation: "では = \"in (this field).\" Nなどの = \"such as N.\" が marks the subject of the passive 使われる." },
        { text: "外国人［に］とって、日本語［の］ダジャレがわかるようになるのは、かなり難しいかもしれません。", translation: "For foreigners, getting to the point where you understand Japanese puns may be pretty hard.", explanation: "Nにとって = \"for N.\" の connects two nouns." },
        { text: "漫才［の］一番大きな大会は、毎年12月［に］決勝戦［が］ある「M-1グランプリ」です。", translation: "The biggest manzai contest is the M-1 Grand Prix, whose final is held every December.", explanation: "の connects two nouns. に marks the time. が marks the subject inside the clause (決勝戦がある)." },
        { text: "優勝したコンビ［に］は、賞金1000万円［の］他［に］、テレビの仕事［も］たくさん来ます。", translation: "Besides 10 million yen in prize money, the winning duo also gets lots of TV work.", explanation: "には = \"to (them), as for.\" Nの他に〜も = \"besides N, also ~.\"" },
      ],
      rearrange: [
        { translation: "Speaking of Osaka, it's takoyaki.", chunks: ["大阪と言えば、", "たこ焼きです"], grammarKey: "tobira-1-11", hint: "「〜と言えば」を使って" },
        { translation: "A \"senpai\" is someone above you at school or work.", chunks: ["先輩というのは、", "学校や会社で", "自分より上の人の", "ことです"], grammarKey: "tobira-1-13", hint: "「〜というのは〜のことだ」を使って" },
        { translation: "In the morning I drink tea, not coffee.", chunks: ["朝は", "コーヒーではなく、", "お茶を", "飲みます"], grammarKey: "tobira-2-15", hint: "「AではなくB」を使って" },
        { translation: "At my company, the rule is that we wear suits.", chunks: ["私の会社では、", "スーツを", "着る", "ことになっています"], grammarKey: "tobira-3-7", hint: "「〜ことになっている」を使って" },
        { translation: "He works as a doctor at a big hospital.", chunks: ["彼は", "大きな病院で", "医者として", "働いています"], grammarKey: "tobira-3-6", hint: "「〜として」を使って" },
        { translation: "The taste is different depending on the restaurant.", chunks: ["味は", "店に", "よって", "違います"], grammarKey: "tobira-1-7", hint: "「〜によって違う」を使って" },
        { translation: "If you're going to Kyoto, I recommend autumn.", chunks: ["京都に", "行くなら、", "秋が", "おすすめです"], grammarKey: "tobira-3-5", hint: "「〜なら」を使って" },
        { translation: "For me, kanji are the hardest.", chunks: ["私にとって、", "漢字が", "一番", "難しいです"], grammarKey: "tobira-2-4", hint: "「〜にとって」を使って" },
        { translation: "Besides English, she can also speak Spanish.", chunks: ["彼女は", "英語の", "他に、", "スペイン語も", "話せます"], grammarKey: "tobira-3-1", hint: "「〜の他に〜も」を使って" },
      ],
      reading: [
        { question: "漫才は、ふつう何人で演じますか。それぞれ何と呼ばれますか。", answer: "ふつう二人で演じます。一人は「ボケ」、もう一人は「ツッコミ」と呼ばれます。", hints: ["二人", "演じる", "ボケ", "ツッコミ", "呼ばれる"] },
        { question: "「ツッコミ」は、どんな役ですか。", answer: "ボケの変な言葉に「なんでやねん」などと叫んで反応する役です。", hints: ["ボケ", "変な言葉", "叫ぶ", "反応する"] },
        { question: "漫才とアメリカのスタンダップコメディは、どう違いますか。", answer: "スタンダップは一人で話しますが、漫才は二人の会話で観客を笑わせます。", hints: ["一人", "二人", "会話", "観客", "笑わせる"] },
        { question: "昔と今では、芸人になる方法がどう違いますか。", answer: "昔は有名な芸人の弟子になって芸を学びましたが、今は芸能事務所の養成所に申し込む人がほとんどです。", hints: ["弟子", "芸", "養成所", "申し込む"] },
        { question: "若手の芸人の多くが、アルバイトをしているのはなぜですか。", answer: "劇場に出ても、もらえるお金がとても少ないからです。", hints: ["劇場", "もらえる", "お金", "少ない"] },
        { question: "2019年に、吉本興業で何が問題になりましたか。", answer: "長い間、芸人と事務所の間に契約書がなかったことが問題になりました。", hints: ["芸人", "事務所", "間", "契約書"] },
        { question: "M-1グランプリで優勝すると、どうなりますか。", answer: "賞金1000万円の他に、テレビの仕事もたくさん来ます。一晩で有名になることもあります。", hints: ["賞金", "他に", "テレビの仕事", "一晩", "有名"] },
        { question: "日本のお笑いとアメリカのコメディでは、どちらのスタイルが好きですか。理由も書いてください。", answer: "（例）アメリカのコメディのほうが好きです。自分の視点から生活や政治について話すのが、おもしろいと思うからです。", hints: ["〜のほうが好きです", "視点", "言葉遊び", "〜と思う", "〜からです"] },
      ],
    },
  },
  {
    id: "jomon-jidai",
    title: "縄文時代 — 1万年以上続いた、土器の時代",
    subtitle: "米をほとんど作らなかった人たちの豊かな暮らし",
    date: "2026-12-20",
    text: `小学校の歴史の教科書は、たいてい「縄文時代」から始まります。今から1万年以上前に始まり、1万年以上続いた、とても長い時代です。この時代の人たちは、どんな暮らしをしていたのでしょうか。

ずっと昔、日本の一部は大陸とつながっていました。食べ物になる大きな動物を追いかけて、歩いて日本にやってきた人々もいました。その後、地球が暖かくなると海の水が増えて、日本は今のような島になりました。

縄文時代の一番大きな変化は、「土器」が生まれたことです。土器は、土で形を作って、火で焼いた入れ物です。土器があれば、食べ物を煮ることができます。煮ると、かたい木の実や貝も食べやすくなり、食べられる物がずっと増えました。土器の表面には、縄を使ってつけた模様が多いので、「縄文土器」と呼ばれています。

縄文の人たちは、季節に合わせて行動していたと考えられています。春は山の植物、夏は魚、秋は木の実をとり、冬は森で動物を狩りました。家は、地面を掘って柱を立て、屋根をかけたものでした。こうした家が集まって、ムラができました。

どうして米を作らなかったの？

中国では、1万年近く前にはもう米作りが始まっていました。ところが、日本で米作りが始まったのは、縄文時代の終わりごろです。どうしてそんなに時間がかかったのでしょうか。一つの考え方は、山や海に食べ物がたくさんあったので、田んぼを作る必要がなかった、というものです。

今も残る縄文

縄文の人たちは、「土偶」という人の形をした焼き物も作りました。何に使われたのかは、正確には分かっていません。でも、お祈りに使われたと考える人が多いです。青森県の三内丸山遺跡では、約5900年前から1700年ほど、たくさんの人が暮らしていました。2021年には、北海道と北東北のほかの縄文遺跡と一緒に、世界遺産になりました。ここでは今、土偶作りなどを体験することもできます。教科書の最初のページにある時代を、自分の目で見に行ってみるのも楽しいかもしれません。`,
    headings: ["どうして米を作らなかったの？", "今も残る縄文"],
    annotations: {
      日本: { reading: "にほん", pos: "固有名詞", meaning: "Japan", readingOnly: true },
      土: { reading: "つち", pos: "名詞", meaning: "soil; clay", readingOnly: true },
      縄文時代: {
        reading: "じょうもんじだい",
        pos: "名詞",
        meaning: "the Jōmon period",
        note: "日本の歴史で一番古い時代の一つ。土器の「縄の模様（縄文）」から名前がついた。",
      },
      暮らし: { reading: "くらし", pos: "名詞", meaning: "life; way of living (暮らす = to live)", note: "動詞は「暮らす」（生活する）。「暮らしていました」の「暮らし」も同じ読み。" },
      大陸: { reading: "たいりく", pos: "名詞", meaning: "continent; the (Asian) mainland" },
      追いかける: { reading: "おいかける", pos: "動詞（一段）", meaning: "to chase; to follow" },
      地球: { reading: "ちきゅう", pos: "名詞", meaning: "the Earth" },
      変化: { reading: "へんか", pos: "名詞・する動詞", meaning: "change" },
      土器: {
        reading: "どき",
        pos: "名詞",
        meaning: "earthenware; clay pot",
        note: "土で形を作って、火で焼いた入れ物。",
      },
      入れ物: { reading: "いれもの", pos: "名詞", meaning: "container" },
      煮る: { reading: "にる", pos: "動詞（一段）", meaning: "to boil; to simmer" },
      木の実: { reading: "きのみ", pos: "名詞", meaning: "nuts; tree fruit (acorns, chestnuts, etc.)" },
      貝: { reading: "かい", pos: "名詞", meaning: "shellfish; shell" },
      表面: { reading: "ひょうめん", pos: "名詞", meaning: "surface" },
      縄: { reading: "なわ", pos: "名詞", meaning: "rope; cord" },
      模様: { reading: "もよう", pos: "名詞", meaning: "pattern; design" },
      季節に合わせて: {
        reading: "きせつにあわせて",
        pos: "文型",
        meaning: "according to the season",
        note: "「N に合わせて」で「N に合うように変えて」。例：天気に合わせて服を選ぶ。",
      },
      行動: { reading: "こうどう", pos: "名詞・する動詞", meaning: "action; to act; to behave" },
      狩る: { reading: "かる", pos: "動詞（五段）", meaning: "to hunt", note: "名詞は「狩り（かり）」。" },
      掘る: { reading: "ほる", pos: "動詞（五段）", meaning: "to dig" },
      柱: { reading: "はしら", pos: "名詞", meaning: "pillar; post" },
      屋根: { reading: "やね", pos: "名詞", meaning: "roof" },
      ムラ: {
        reading: "ムラ",
        pos: "名詞",
        meaning: "village (prehistoric settlement)",
        note: "歴史では、今の「村」と区別してカタカナで書くことが多い。",
      },
      米作り: { reading: "こめづくり", pos: "名詞", meaning: "rice growing" },
      考え方: { reading: "かんがえかた", pos: "名詞", meaning: "way of thinking; idea" },
      田んぼ: { reading: "たんぼ", pos: "名詞", meaning: "rice paddy" },
      土偶: {
        reading: "どぐう",
        pos: "名詞",
        meaning: "dogū (Jōmon clay figurine)",
        note: "人の形をした、土の焼き物。",
      },
      焼き物: { reading: "やきもの", pos: "名詞", meaning: "pottery; ceramics" },
      正確: { reading: "せいかく", pos: "形容動詞", meaning: "exact; accurate", note: "「正確には」で「はっきりとは」。" },
      お祈り: { reading: "おいのり", pos: "名詞", meaning: "prayer" },
      三内丸山遺跡: {
        reading: "さんないまるやまいせき",
        pos: "固有名詞",
        meaning: "Sannai-Maruyama Site (large Jōmon village site in Aomori)",
      },
      遺跡: { reading: "いせき", pos: "名詞", meaning: "ruins; archaeological site" },
      北東北: { reading: "きたとうほく", pos: "固有名詞", meaning: "northern Tōhoku" },
      世界遺産: { reading: "せかいいさん", pos: "名詞", meaning: "World Heritage Site" },
      体験: { reading: "たいけん", pos: "名詞・する動詞", meaning: "experience; to try (something) yourself" },
    },
    translations: {
      "小学校の歴史の教科書は、たいてい「縄文時代」から始まります。":
        "Elementary school history textbooks in Japan usually begin with the Jōmon period.",
      "今から1万年以上前に始まり、1万年以上続いた、とても長い時代です。":
        "It began more than 10,000 years ago and lasted more than 10,000 years — a very long era.",
      "この時代の人たちは、どんな暮らしをしていたのでしょうか。":
        "What kind of lives did people lead in this era?",
      "ずっと昔、日本の一部は大陸とつながっていました。":
        "Long, long ago, parts of Japan were connected to the mainland.",
      "食べ物になる大きな動物を追いかけて、歩いて日本にやってきた人々もいました。":
        "Some people came to Japan on foot, following the large animals they hunted for food.",
      "その後、地球が暖かくなると海の水が増えて、日本は今のような島になりました。":
        "Later, when the Earth warmed up, the sea rose, and Japan became the islands it is today.",
      "縄文時代の一番大きな変化は、「土器」が生まれたことです。":
        "The biggest change of the Jōmon period was the birth of earthenware pottery.",
      "土器は、土で形を作って、火で焼いた入れ物です。":
        "Earthenware is a container shaped from clay and fired.",
      "土器があれば、食べ物を煮ることができます。":
        "With a clay pot, you can boil food.",
      "煮ると、かたい木の実や貝も食べやすくなり、食べられる物がずっと増えました。":
        "Boiling made hard nuts and shellfish easier to eat, so there was much more that people could eat.",
      "土器の表面には、縄を使ってつけた模様が多いので、「縄文土器」と呼ばれています。":
        "Many of the pots have patterns pressed in with rope, so they're called Jōmon (\"rope pattern\") pottery.",
      "縄文の人たちは、季節に合わせて行動していたと考えられています。":
        "The Jōmon people are thought to have lived by the seasons.",
      "春は山の植物、夏は魚、秋は木の実をとり、冬は森で動物を狩りました。":
        "They gathered mountain plants in spring, caught fish in summer, collected nuts in autumn, and in winter hunted animals in the forest.",
      "家は、地面を掘って柱を立て、屋根をかけたものでした。":
        "Their houses were made by digging into the ground, setting up posts, and putting a roof over them.",
      "こうした家が集まって、ムラができました。":
        "These houses came together to form villages.",
      "中国では、1万年近く前にはもう米作りが始まっていました。":
        "In China, rice growing had already begun nearly 10,000 years ago.",
      "ところが、日本で米作りが始まったのは、縄文時代の終わりごろです。":
        "But rice growing only began in Japan around the end of the Jōmon period.",
      "どうしてそんなに時間がかかったのでしょうか。":
        "Why did it take so long?",
      "一つの考え方は、山や海に食べ物がたくさんあったので、田んぼを作る必要がなかった、というものです。":
        "One idea is that the mountains and sea had plenty of food, so there was no need to make rice paddies.",
      "縄文の人たちは、「土偶」という人の形をした焼き物も作りました。":
        "The Jōmon people also made human-shaped clay figures called dogū.",
      "何に使われたのかは、正確には分かっていません。":
        "Nobody knows exactly what they were used for.",
      "でも、お祈りに使われたと考える人が多いです。":
        "But many people think they were used in prayer.",
      "青森県の三内丸山遺跡では、約5900年前から1700年ほど、たくさんの人が暮らしていました。":
        "At the Sannai-Maruyama Site in Aomori, many people lived for about 1,700 years, starting around 5,900 years ago.",
      "2021年には、北海道と北東北のほかの縄文遺跡と一緒に、世界遺産になりました。":
        "In 2021, together with other Jōmon sites in Hokkaido and northern Tōhoku, it became a World Heritage Site.",
      "ここでは今、土偶作りなどを体験することもできます。":
        "Today you can even try things like making clay figurines (dogū) there.",
      "教科書の最初のページにある時代を、自分の目で見に行ってみるのも楽しいかもしれません。":
        "It might be fun to go and see the era on the first page of the textbook with your own eyes.",
    },
    translationPractice: [
      "土器は、土で形を作って、火で焼いた入れ物です。",
      "土器があれば、食べ物を煮ることができます。",
      "縄文の人たちは、季節に合わせて行動していたと考えられています。",
      "ところが、日本で米作りが始まったのは、縄文時代の終わりごろです。",
      "ここでは今、土偶作りなどを体験することもできます。",
      "何に使われたのかは、正確には分かっていません。",
    ],
    quiz: {
      cloze: [
        {
          before: "人々は、食べ物になる大きな動物を",
          after: "、歩いて日本にやってきました。",
          options: ["追いかけて", "煮て", "掘って", "伝わって"],
          answer: 0,
          explanation: "動物のあとをついて行くことを「追いかける」といいます。",
        },
        {
          before: "土器は、土で形を作って、火で",
          after: "入れ物です。",
          options: ["掘った", "焼いた", "狩った", "追いかけた"],
          answer: 1,
          explanation: "土で作った形を火に入れて、かたくすることを「焼く」といいます。",
        },
        {
          before: "土器があれば、食べ物を",
          after: "ことができます。",
          options: ["掘る", "狩る", "煮る", "建てる"],
          answer: 2,
          explanation: "土器に水と食べ物を入れて火にかけるので「煮る」。",
        },
        {
          before: "土器の表面には、縄を使ってつけた",
          after: "が多いので、「縄文土器」と呼ばれています。",
          options: ["屋根", "季節", "柱", "模様"],
          answer: 3,
          explanation: "表面にある線や形のデザインを「模様」といいます。",
        },
        {
          before: "縄文の人たちは、季節に合わせて",
          after: "していたと考えられています。",
          options: ["行動", "正確", "必要", "表面"],
          answer: 0,
          explanation: "季節によって、することを変えていたので「行動する」。",
        },
        {
          before: "家は、地面を",
          after: "柱を立て、屋根をかけたものです。",
          options: ["煮て", "焼いて", "掘って", "追いかけて"],
          answer: 2,
          explanation: "地面に穴を作ることを「掘る」といいます。",
        },
        {
          before: "何に使われたのかは、",
          after: "には分かっていません。",
          options: ["必要", "正確", "行動", "体験"],
          answer: 1,
          explanation: "「正確には分からない」で「はっきりとは分からない」。",
        },
        {
          before: "ここでは今、土偶作りなどを",
          after: "することもできます。",
          options: ["正確", "必要", "体験", "表面"],
          answer: 2,
          explanation: "自分で実際にやってみることを「体験する」といいます。",
        },
      ],
      reading: [
        {
          question: "昔の人々は、どうやって日本にやってきましたか。日本はその後、どうなりましたか。",
          answer:
            "日本の一部が大陸とつながっていた時に、食べ物になる大きな動物を追いかけて、歩いてやってきた。その後、地球が暖かくなって海の水が増え、日本は今のような島になった。",
          hints: ["大陸", "つながる", "追いかける", "地球", "島"],
        },
        {
          question: "土器ができて、食べ物はどう変わりましたか。",
          answer:
            "食べ物を煮られるようになった。かたい木の実や貝も食べやすくなり、食べられる物がずっと増えた。",
          hints: ["煮る", "木の実", "貝", "食べやすい", "増える"],
        },
        {
          question: "「縄文土器」という名前は、どこから来ましたか。",
          answer: "土器の表面に、縄を使ってつけた模様が多いから。",
          hints: ["表面", "縄", "模様"],
        },
        {
          question: "縄文の人たちは、一年をどのように暮らしていましたか。",
          answer:
            "季節に合わせて行動していた。春は山の植物、夏は魚、秋は木の実をとり、冬は森で動物を狩った。",
          hints: ["季節に合わせて", "行動", "春", "夏", "秋", "冬"],
        },
        {
          question: "中国では米作りが早く始まったのに、日本で始まるまで時間がかかったのはどうしてだと考えられていますか。",
          answer:
            "山や海に食べ物がたくさんあったので、田んぼを作る必要がなかったから、という考え方がある。",
          hints: ["山や海", "食べ物", "田んぼ", "必要", "考え方"],
        },
        {
          question: "三内丸山遺跡は、どんな場所ですか。記事の中から二つ書いてください。",
          answer:
            "①約5900年前から1700年ほど、たくさんの人が暮らしていた場所。②2021年に世界遺産になり、今は土偶作りなどを体験することもできる。",
          hints: ["暮らす", "世界遺産", "土偶作り", "体験"],
        },
      ],
    },
  },
];
