// Branching practice conversations. A character speaks, the learner picks a
// reply, and the story continues from that choice. A reply with `bad` is a
// mistake: its hint is shown and the learner tries again.
import type { SceneId } from "../components/Scenes";
import type { Line } from "../types";
import { MORE_CONVERSATIONS } from "./conversations-more";

export interface Reply {
  say: Line;
  next?: string;
  bad?: string;
}

export interface TalkNode {
  npc: Line;
  replies?: Reply[];
}

export interface Conversation {
  id: string;
  title: string;
  chinese: string;
  level: "Beginner" | "Intermediate";
  npc: { name: string; glyph: string; color: string; cast: string };
  /** Emoji used on the list card. */
  icon: string;
  scene: SceneId;
  intro: string;
  nodes: Record<string, TalkNode>;
}

const L = (hanzi: string, pinyin: string, english: string): Line => ({ hanzi, pinyin, english });

export const CONVERSATIONS: Conversation[] = [
  {
    id: "classmate",
    title: "Meeting a classmate",
    chinese: "认识新同学",
    level: "Beginner",
    npc: { name: "Xiao Li", glyph: "李", color: "#3f7d6e", cast: "xiaoli" },
    icon: "🏫",
    scene: "classroom",
    intro: "It's your first day of Chinese class. The student next to you turns and smiles.",
    nodes: {
      start: {
        npc: L("你好！我叫小李。你叫什么名字？", "nǐ hǎo! wǒ jiào xiǎo lǐ. nǐ jiào shén me míng zi?", "Hi! I'm Xiao Li. What's your name?"),
        replies: [
          { say: L("你好！我叫安娜。", "nǐ hǎo! wǒ jiào ān nà.", "Hi! My name is Anna."), next: "country" },
          { say: L("再见！", "zài jiàn!", "Goodbye!"), bad: "Leaving already? Answer with your name: 我叫… (wǒ jiào…)." },
          { say: L("我是咖啡。", "wǒ shì kā fēi.", "I am coffee."), bad: "咖啡 means coffee! Use 我叫… to give your name." },
        ],
      },
      country: {
        npc: L("很高兴认识你！你是哪国人？", "hěn gāo xìng rèn shi nǐ! nǐ shì nǎ guó rén?", "Nice to meet you! Where are you from?"),
        replies: [
          { say: L("我是美国人。你呢？", "wǒ shì měi guó rén. nǐ ne?", "I'm American. And you?"), next: "compliment" },
          { say: L("我今年二十岁。", "wǒ jīn nián èr shí suì.", "I'm twenty years old."), bad: "That's your age. 哪国人 asks which country you're from." },
          { say: L("我很饿。", "wǒ hěn è.", "I'm very hungry."), bad: "哪国人 literally means 'which-country person' — tell them your nationality." },
        ],
      },
      compliment: {
        npc: L("我是中国人。你的中文很好！", "wǒ shì zhōng guó rén. nǐ de zhōng wén hěn hǎo!", "I'm Chinese. Your Chinese is really good!"),
        replies: [
          { say: L("哪里哪里，谢谢！", "nǎ lǐ nǎ lǐ, xiè xie!", "Oh, not at all — thanks!"), next: "end" },
          { say: L("不客气。", "bú kè qi.", "You're welcome."), bad: "不客气 answers a 'thank you'. For a compliment, modestly say 哪里哪里." },
          { say: L("对不起。", "duì bu qǐ.", "Sorry."), bad: "No need to apologise! The classic modest reply to praise is 哪里哪里." },
        ],
      },
      end: { npc: L("我们一起学习吧！", "wǒ men yì qǐ xué xí ba!", "Let's study together!") },
    },
  },
  {
    id: "teahouse",
    title: "At the tea house",
    chinese: "在茶馆",
    level: "Beginner",
    npc: { name: "Waiter", glyph: "茶", color: "#8a5a2b", cast: "waiter" },
    icon: "🍵",
    scene: "teahouse",
    intro: "You step into a quiet tea house with carved wooden screens. A waiter greets you at the door.",
    nodes: {
      start: {
        npc: L("欢迎光临！几位？", "huān yíng guāng lín! jǐ wèi?", "Welcome! How many people?"),
        replies: [
          { say: L("一位。", "yí wèi.", "Just one."), next: "order" },
          { say: L("八点。", "bā diǎn.", "Eight o'clock."), bad: "That's a time. 几位 asks how many people — answer with 一位." },
          { say: L("我叫一位。", "wǒ jiào yí wèi.", "My name is One Person."), bad: "叫 is for names. Simply say 一位." },
        ],
      },
      order: {
        npc: L("请坐。您想喝什么茶？", "qǐng zuò. nín xiǎng hē shén me chá?", "Please sit. What tea would you like?"),
        replies: [
          { say: L("我要一壶绿茶。", "wǒ yào yì hú lǜ chá.", "A pot of green tea, please."), next: "snack" },
          { say: L("我要一个出租车。", "wǒ yào yí ge chū zū chē.", "I'd like a taxi."), bad: "出租车 is a taxi! Order tea with 我要…茶." },
          { say: L("我不喜欢你。", "wǒ bù xǐ huan nǐ.", "I don't like you."), bad: "Ouch — that's rude! Order politely with 我要…" },
        ],
      },
      snack: {
        npc: L("好的。要不要吃点心？", "hǎo de. yào bu yào chī diǎn xin?", "Sure. Would you like some snacks?"),
        replies: [
          { say: L("好啊，来一份包子。", "hǎo a, lái yí fèn bāo zi.", "Sure, one order of steamed buns."), next: "served" },
          { say: L("不要了，谢谢。", "bú yào le, xiè xie.", "No thanks."), next: "served" },
          { say: L("我是学生。", "wǒ shì xué sheng.", "I'm a student."), bad: "要不要 is a yes-or-no question: answer 要 / 好啊 or 不要." },
        ],
      },
      served: {
        npc: L("您的茶来了。慢用！", "nín de chá lái le. màn yòng!", "Here's your tea. Enjoy!"),
        replies: [
          { say: L("谢谢！多少钱？", "xiè xie! duō shao qián?", "Thanks! How much is it?"), next: "end" },
          { say: L("我不喝茶。", "wǒ bù hē chá.", "I don't drink tea."), bad: "But you just ordered a whole pot! Say thanks and ask the price: 多少钱？" },
          { say: L("我饿了。", "wǒ è le.", "I'm hungry."), bad: "Your tea has just arrived — thank the waiter and ask 多少钱？" },
        ],
      },
      end: { npc: L("一共三十五块。", "yí gòng sān shí wǔ kuài.", "That's thirty-five yuan altogether.") },
    },
  },
  {
    id: "taxi",
    title: "Taking a taxi",
    chinese: "坐出租车",
    level: "Beginner",
    npc: { name: "Driver", glyph: "车", color: "#c39a3c", cast: "driver" },
    icon: "🚕",
    scene: "street",
    intro: "You flag down a taxi outside your hotel. The driver rolls down the window.",
    nodes: {
      start: {
        npc: L("你好，去哪里？", "nǐ hǎo, qù nǎ lǐ?", "Hi, where to?"),
        replies: [
          { say: L("师傅，去火车站。", "shī fu, qù huǒ chē zhàn.", "To the train station, please."), next: "hurry" },
          { say: L("我在火车站。", "wǒ zài huǒ chē zhàn.", "I'm at the train station."), bad: "在 says where you ARE. Use 去 + place for where you're going." },
          { say: L("我是火车。", "wǒ shì huǒ chē.", "I am a train."), bad: "You're a train?! Use 去 + place: 去火车站." },
        ],
      },
      hurry: {
        npc: L("好的。你着急吗？", "hǎo de. nǐ zháo jí ma?", "Okay. Are you in a hurry?"),
        replies: [
          { say: L("有点着急，我的火车三点开。", "yǒu diǎn zháo jí, wǒ de huǒ chē sān diǎn kāi.", "A bit — my train leaves at three."), next: "arrive" },
          { say: L("不着急，慢慢开。", "bù zháo jí, màn man kāi.", "No hurry, drive slowly."), next: "arrive" },
          { say: L("我很冷。", "wǒ hěn lěng.", "I'm very cold."), bad: "着急 means 'in a hurry'. Answer 着急 or 不着急." },
        ],
      },
      arrive: {
        npc: L("到了！一共四十块。", "dào le! yí gòng sì shí kuài.", "We're here! Forty yuan, please."),
        replies: [
          { say: L("给你，谢谢师傅！", "gěi nǐ, xiè xie shī fu!", "Here you go — thank you!"), next: "end" },
          { say: L("四十岁。", "sì shí suì.", "Forty years old."), bad: "岁 is for age! The fare is 四十块 — just pay: 给你." },
          { say: L("我要买这个。", "wǒ yào mǎi zhè ge.", "I want to buy this."), bad: "You're not shopping! Pay and say thanks: 给你，谢谢." },
        ],
      },
      end: { npc: L("不客气，一路平安！", "bú kè qi, yí lù píng ān!", "You're welcome — safe travels!") },
    },
  },
  {
    id: "market",
    title: "Bargaining at the market",
    chinese: "在市场讲价",
    level: "Intermediate",
    npc: { name: "Shop owner", glyph: "王", color: "#b8312f", cast: "boss" },
    icon: "🏮",
    scene: "market",
    intro: "Red lanterns sway over a busy night market. A bag at one stall catches your eye.",
    nodes: {
      start: {
        npc: L("你好！随便看看。", "nǐ hǎo! suí biàn kàn kan.", "Hello! Feel free to look around."),
        replies: [
          { say: L("这个包多少钱？", "zhè ge bāo duō shao qián?", "How much is this bag?"), next: "price" },
          { say: L("这个包好吃吗？", "zhè ge bāo hǎo chī ma?", "Is this bag tasty?"), bad: "好吃 is for food! Ask the price with 多少钱？" },
          { say: L("我叫包。", "wǒ jiào bāo.", "My name is Bag."), bad: "That introduces you as 'Bag'. Ask the price: 这个包多少钱？" },
        ],
      },
      price: {
        npc: L("三百块，质量很好！", "sān bǎi kuài, zhì liàng hěn hǎo!", "Three hundred yuan — great quality!"),
        replies: [
          { say: L("太贵了！一百块吧。", "tài guì le! yì bǎi kuài ba.", "Too expensive! How about one hundred?"), next: "counter" },
          { say: L("太便宜了！", "tài pián yi le!", "Too cheap!"), bad: "Telling them it's too cheap won't get you a discount! Try 太贵了." },
          { say: L("好的，我要两个。", "hǎo de, wǒ yào liǎng ge.", "Okay, I'll take two."), bad: "At a market, never accept the first price! Push back with 太贵了." },
        ],
      },
      counter: {
        npc: L("一百太少了。两百吧！", "yì bǎi tài shǎo le. liǎng bǎi ba!", "A hundred is too little. Two hundred!"),
        replies: [
          { say: L("一百五，不行我就走了。", "yì bǎi wǔ, bù xíng wǒ jiù zǒu le.", "One-fifty, or I'm walking away."), next: "deal" },
          { say: L("两百岁。", "liǎng bǎi suì.", "Two hundred years old."), bad: "岁 is age! Make a counteroffer in 块, like 一百五." },
          { say: L("我没有朋友。", "wǒ méi yǒu péng you.", "I have no friends."), bad: "Stay on topic — make a counteroffer like 一百五." },
        ],
      },
      deal: {
        npc: L("好吧好吧，一百五卖给你！", "hǎo ba hǎo ba, yì bǎi wǔ mài gěi nǐ!", "Fine, fine — one-fifty it is!"),
        replies: [
          { say: L("谢谢老板！可以用微信付吗？", "xiè xie lǎo bǎn! kě yǐ yòng wēi xìn fù ma?", "Thanks, boss! Can I pay with WeChat?"), next: "end" },
          { say: L("我不要了。", "wǒ bú yào le.", "I don't want it anymore."), bad: "After haggling that hard? Seal the deal!" },
          { say: L("一百五十个。", "yì bǎi wǔ shí ge.", "One hundred and fifty of them."), bad: "You want 150 bags?! The price is 150 yuan for one." },
        ],
      },
      end: { npc: L("可以，扫这里。", "kě yǐ, sǎo zhè lǐ.", "Sure, scan here.") },
    },
  },
  {
    id: "restaurant",
    title: "Dinner at a restaurant",
    chinese: "在饭馆吃饭",
    level: "Intermediate",
    npc: { name: "Server", glyph: "饭", color: "#5b4a8a", cast: "server" },
    icon: "🥟",
    scene: "restaurant",
    intro: "Steam rises from bamboo baskets in a bustling dumpling restaurant. A server hands you a menu.",
    nodes: {
      start: {
        npc: L("您好，这是菜单。想吃点什么？", "nín hǎo, zhè shì cài dān. xiǎng chī diǎn shén me?", "Hello, here's the menu. What would you like?"),
        replies: [
          { say: L("我要一盘饺子和一碗米饭。", "wǒ yào yì pán jiǎo zi hé yì wǎn mǐ fàn.", "A plate of dumplings and a bowl of rice."), next: "spicy" },
          { say: L("我要一本书。", "wǒ yào yì běn shū.", "I'd like a book."), bad: "This is a restaurant, not a bookshop! Order food with 我要…" },
          { say: L("我吃了。", "wǒ chī le.", "I've already eaten."), bad: "Then why are you here? Order with 我要…" },
        ],
      },
      spicy: {
        npc: L("好的。要辣的吗？", "hǎo de. yào là de ma?", "Sure. Do you want it spicy?"),
        replies: [
          { say: L("不要太辣，谢谢。", "bú yào tài là, xiè xie.", "Not too spicy, thanks."), next: "drink" },
          { say: L("要，越辣越好！", "yào, yuè là yuè hǎo!", "Yes — the spicier the better!"), next: "drink" },
          { say: L("我是辣的。", "wǒ shì là de.", "I am the spicy one."), bad: "Ha! Answer with 要 (yes) or 不要 (no)." },
        ],
      },
      drink: {
        npc: L("喝点什么？", "hē diǎn shén me?", "Anything to drink?"),
        replies: [
          { say: L("来一瓶啤酒。", "lái yì píng pí jiǔ.", "A bottle of beer."), next: "end" },
          { say: L("一杯热水就好。", "yì bēi rè shuǐ jiù hǎo.", "Just a cup of hot water."), next: "end" },
          { say: L("我喝米饭。", "wǒ hē mǐ fàn.", "I drink rice."), bad: "You eat (吃) rice — you don't drink (喝) it!" },
        ],
      },
      end: { npc: L("好的，请稍等。", "hǎo de, qǐng shāo děng.", "Okay, one moment please.") },
    },
  },
];

CONVERSATIONS.push(...MORE_CONVERSATIONS);
