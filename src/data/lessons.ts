import type { Card, QAPair } from "../types";
import { MORE_LESSONS } from "./lessons-all-more";
import { parts } from "./lessons-more";

export interface LessonMeta {
  id: number;
  title: string;
  chinese: string;
  pinyin: string;
}

export const LESSONS: LessonMeta[] = [
  { id: 1, title: "Greetings", chinese: "问候", pinyin: "wèn hòu" },
  { id: 2, title: "Introductions", chinese: "介绍", pinyin: "jiè shào" },
  { id: 3, title: "Numbers", chinese: "数字", pinyin: "shù zì" },
  { id: 4, title: "Family", chinese: "家人", pinyin: "jiā rén" },
  { id: 5, title: "Food & Drink", chinese: "饮食", pinyin: "yǐn shí" },
  { id: 6, title: "Time & Dates", chinese: "时间", pinyin: "shí jiān" },
  { id: 7, title: "Directions & Travel", chinese: "出行", pinyin: "chū xíng" },
  { id: 8, title: "Shopping", chinese: "购物", pinyin: "gòu wù" },
  { id: 9, title: "Daily Life", chinese: "生活", pinyin: "shēng huó" },
  { id: 10, title: "Feelings & Weather", chinese: "心情", pinyin: "xīn qíng" },
];

type Row = [hanzi: string, pinyin: string, english: string];
type QARow = [qh: string, qp: string, qe: string, ah: string, ap: string, ae: string];

// Pinyin is written one syllable per character, separated by spaces, so each
// character can be coloured by its tone. Tone sandhi for 一 and 不 is written
// as spoken (yí ge, bú shì).
const WORDS: Record<number, Row[]> = {
  1: [
    ["你好", "nǐ hǎo", "Hello"],
    ["您好", "nín hǎo", "Hello (polite)"],
    ["早上好", "zǎo shang hǎo", "Good morning"],
    ["晚上好", "wǎn shang hǎo", "Good evening"],
    ["晚安", "wǎn ān", "Good night"],
    ["再见", "zài jiàn", "Goodbye"],
    ["谢谢", "xiè xie", "Thank you"],
    ["不客气", "bú kè qi", "You're welcome"],
    ["对不起", "duì bu qǐ", "Sorry"],
    ["没关系", "méi guān xi", "It's okay / No problem"],
    ["请", "qǐng", "Please"],
    ["明天见", "míng tiān jiàn", "See you tomorrow"],
  ],
  2: [
    ["我", "wǒ", "I / me"],
    ["你", "nǐ", "You"],
    ["他", "tā", "He / him"],
    ["她", "tā", "She / her"],
    ["名字", "míng zi", "Name"],
    ["叫", "jiào", "To be called"],
    ["老师", "lǎo shī", "Teacher"],
    ["学生", "xué sheng", "Student"],
    ["朋友", "péng you", "Friend"],
    ["中国", "zhōng guó", "China"],
    ["美国", "měi guó", "America"],
    ["人", "rén", "Person"],
  ],
  3: [
    ["一", "yī", "One"],
    ["二", "èr", "Two"],
    ["三", "sān", "Three"],
    ["四", "sì", "Four"],
    ["五", "wǔ", "Five"],
    ["六", "liù", "Six"],
    ["七", "qī", "Seven"],
    ["八", "bā", "Eight"],
    ["九", "jiǔ", "Nine"],
    ["十", "shí", "Ten"],
    ["二十", "èr shí", "Twenty"],
    ["一百", "yì bǎi", "One hundred"],
  ],
  4: [
    ["家", "jiā", "Home / family"],
    ["爸爸", "bà ba", "Dad"],
    ["妈妈", "mā ma", "Mom"],
    ["哥哥", "gē ge", "Older brother"],
    ["姐姐", "jiě jie", "Older sister"],
    ["弟弟", "dì di", "Younger brother"],
    ["妹妹", "mèi mei", "Younger sister"],
    ["爷爷", "yé ye", "Grandpa (father's side)"],
    ["奶奶", "nǎi nai", "Grandma (father's side)"],
    ["儿子", "ér zi", "Son"],
    ["女儿", "nǚ ér", "Daughter"],
    ["孩子", "hái zi", "Child"],
  ],
  5: [
    ["吃", "chī", "To eat"],
    ["喝", "hē", "To drink"],
    ["水", "shuǐ", "Water"],
    ["茶", "chá", "Tea"],
    ["咖啡", "kā fēi", "Coffee"],
    ["米饭", "mǐ fàn", "Cooked rice"],
    ["面条", "miàn tiáo", "Noodles"],
    ["饺子", "jiǎo zi", "Dumplings"],
    ["包子", "bāo zi", "Steamed bun"],
    ["鸡肉", "jī ròu", "Chicken (meat)"],
    ["菜", "cài", "Dish / vegetable"],
    ["好吃", "hǎo chī", "Delicious"],
  ],
  6: [
    ["今天", "jīn tiān", "Today"],
    ["明天", "míng tiān", "Tomorrow"],
    ["昨天", "zuó tiān", "Yesterday"],
    ["现在", "xiàn zài", "Now"],
    ["早上", "zǎo shang", "Morning"],
    ["晚上", "wǎn shang", "Evening"],
    ["星期一", "xīng qī yī", "Monday"],
    ["周末", "zhōu mò", "Weekend"],
    ["点", "diǎn", "O'clock"],
    ["分钟", "fēn zhōng", "Minute"],
    ["年", "nián", "Year"],
    ["月", "yuè", "Month / moon"],
  ],
  7: [
    ["哪里", "nǎ lǐ", "Where"],
    ["这里", "zhè lǐ", "Here"],
    ["那里", "nà lǐ", "There"],
    ["左", "zuǒ", "Left"],
    ["右", "yòu", "Right"],
    ["一直走", "yì zhí zǒu", "Go straight ahead"],
    ["地铁", "dì tiě", "Subway"],
    ["出租车", "chū zū chē", "Taxi"],
    ["火车站", "huǒ chē zhàn", "Train station"],
    ["机场", "jī chǎng", "Airport"],
    ["酒店", "jiǔ diàn", "Hotel"],
    ["远", "yuǎn", "Far"],
  ],
  8: [
    ["买", "mǎi", "To buy"],
    ["卖", "mài", "To sell"],
    ["钱", "qián", "Money"],
    ["块", "kuài", "Yuan (spoken)"],
    ["多少", "duō shao", "How many / how much"],
    ["贵", "guì", "Expensive"],
    ["便宜", "pián yi", "Cheap"],
    ["商店", "shāng diàn", "Shop"],
    ["衣服", "yī fu", "Clothes"],
    ["大", "dà", "Big"],
    ["小", "xiǎo", "Small"],
    ["付钱", "fù qián", "To pay"],
  ],
  9: [
    ["起床", "qǐ chuáng", "To get up"],
    ["睡觉", "shuì jiào", "To sleep"],
    ["工作", "gōng zuò", "Work / to work"],
    ["学习", "xué xí", "To study"],
    ["看书", "kàn shū", "To read"],
    ["上班", "shàng bān", "To go to work"],
    ["回家", "huí jiā", "To go home"],
    ["洗澡", "xǐ zǎo", "To shower / bathe"],
    ["做饭", "zuò fàn", "To cook"],
    ["手机", "shǒu jī", "Mobile phone"],
    ["电脑", "diàn nǎo", "Computer"],
    ["喜欢", "xǐ huan", "To like"],
  ],
  10: [
    ["高兴", "gāo xìng", "Happy"],
    ["累", "lèi", "Tired"],
    ["饿", "è", "Hungry"],
    ["忙", "máng", "Busy"],
    ["生气", "shēng qì", "Angry"],
    ["爱", "ài", "Love / to love"],
    ["天气", "tiān qì", "Weather"],
    ["热", "rè", "Hot"],
    ["冷", "lěng", "Cold"],
    ["下雨", "xià yǔ", "To rain"],
    ["晴天", "qíng tiān", "Sunny day"],
    ["很", "hěn", "Very"],
  ],
};

const PHRASES: Record<number, Row[]> = {
  1: [
    ["你好吗？", "nǐ hǎo ma?", "How are you?"],
    ["我很好，谢谢。", "wǒ hěn hǎo, xiè xie.", "I'm fine, thank you."],
    ["你呢？", "nǐ ne?", "And you?"],
    ["好久不见！", "hǎo jiǔ bú jiàn!", "Long time no see!"],
    ["很高兴认识你。", "hěn gāo xìng rèn shi nǐ.", "Nice to meet you."],
    ["一路平安！", "yí lù píng ān!", "Have a safe trip!"],
    ["祝你好运！", "zhù nǐ hǎo yùn!", "Good luck!"],
    ["下次见！", "xià cì jiàn!", "See you next time!"],
  ],
  2: [
    ["你叫什么名字？", "nǐ jiào shén me míng zi?", "What's your name?"],
    ["我叫李明。", "wǒ jiào lǐ míng.", "My name is Li Ming."],
    ["你是哪国人？", "nǐ shì nǎ guó rén?", "Which country are you from?"],
    ["我是美国人。", "wǒ shì měi guó rén.", "I'm American."],
    ["你会说中文吗？", "nǐ huì shuō zhōng wén ma?", "Can you speak Chinese?"],
    ["我会说一点。", "wǒ huì shuō yì diǎn.", "I can speak a little."],
    ["他是我的朋友。", "tā shì wǒ de péng you.", "He is my friend."],
    ["我是学生。", "wǒ shì xué sheng.", "I am a student."],
  ],
  3: [
    ["你的电话号码是多少？", "nǐ de diàn huà hào mǎ shì duō shao?", "What's your phone number?"],
    ["我今年二十五岁。", "wǒ jīn nián èr shí wǔ suì.", "I'm twenty-five this year."],
    ["你几岁了？", "nǐ jǐ suì le?", "How old are you? (to a child)"],
    ["一共三个人。", "yí gòng sān ge rén.", "Three people in total."],
    ["我有两个苹果。", "wǒ yǒu liǎng ge píng guǒ.", "I have two apples."],
    ["请再说一遍。", "qǐng zài shuō yí biàn.", "Please say it again."],
    ["第一次来中国。", "dì yī cì lái zhōng guó.", "It's my first time in China."],
    ["十块钱。", "shí kuài qián.", "Ten yuan."],
  ],
  4: [
    ["你家有几口人？", "nǐ jiā yǒu jǐ kǒu rén?", "How many people are in your family?"],
    ["我家有四口人。", "wǒ jiā yǒu sì kǒu rén.", "There are four people in my family."],
    ["我有一个哥哥。", "wǒ yǒu yí ge gē ge.", "I have an older brother."],
    ["我妈妈是医生。", "wǒ mā ma shì yī shēng.", "My mom is a doctor."],
    ["你有孩子吗？", "nǐ yǒu hái zi ma?", "Do you have children?"],
    ["我爸爸很忙。", "wǒ bà ba hěn máng.", "My dad is very busy."],
    ["这是我的妹妹。", "zhè shì wǒ de mèi mei.", "This is my younger sister."],
    ["我爱我的家。", "wǒ ài wǒ de jiā.", "I love my family."],
  ],
  5: [
    ["我饿了。", "wǒ è le.", "I'm hungry."],
    ["我要一杯茶。", "wǒ yào yì bēi chá.", "I'd like a cup of tea."],
    ["服务员，点菜！", "fú wù yuán, diǎn cài!", "Waiter, we'd like to order!"],
    ["这个很好吃。", "zhè ge hěn hǎo chī.", "This is delicious."],
    ["不要辣的。", "bú yào là de.", "Nothing spicy, please."],
    ["买单！", "mǎi dān!", "The bill, please!"],
    ["你想吃什么？", "nǐ xiǎng chī shén me?", "What would you like to eat?"],
    ["干杯！", "gān bēi!", "Cheers!"],
  ],
  6: [
    ["现在几点？", "xiàn zài jǐ diǎn?", "What time is it now?"],
    ["现在三点半。", "xiàn zài sān diǎn bàn.", "It's half past three."],
    ["今天星期几？", "jīn tiān xīng qī jǐ?", "What day is it today?"],
    ["我们明天见。", "wǒ men míng tiān jiàn.", "See you tomorrow."],
    ["你几点上班？", "nǐ jǐ diǎn shàng bān?", "What time do you start work?"],
    ["我早上七点起床。", "wǒ zǎo shang qī diǎn qǐ chuáng.", "I get up at seven in the morning."],
    ["等一下。", "děng yí xià.", "Wait a moment."],
    ["我没有时间。", "wǒ méi yǒu shí jiān.", "I don't have time."],
  ],
  7: [
    ["洗手间在哪里？", "xǐ shǒu jiān zài nǎ lǐ?", "Where is the restroom?"],
    ["地铁站怎么走？", "dì tiě zhàn zěn me zǒu?", "How do I get to the subway station?"],
    ["往左拐。", "wǎng zuǒ guǎi.", "Turn left."],
    ["往右拐。", "wǎng yòu guǎi.", "Turn right."],
    ["离这里远吗？", "lí zhè lǐ yuǎn ma?", "Is it far from here?"],
    ["师傅，去机场。", "shī fu, qù jī chǎng.", "Driver, to the airport please."],
    ["请在这里停车。", "qǐng zài zhè lǐ tíng chē.", "Please stop here."],
    ["我迷路了。", "wǒ mí lù le.", "I'm lost."],
  ],
  8: [
    ["这个多少钱？", "zhè ge duō shao qián?", "How much is this?"],
    ["太贵了！", "tài guì le!", "Too expensive!"],
    ["便宜一点吧。", "pián yi yì diǎn ba.", "Make it a bit cheaper."],
    ["可以用微信付吗？", "kě yǐ yòng wēi xìn fù ma?", "Can I pay with WeChat?"],
    ["我只是看看。", "wǒ zhǐ shì kàn kan.", "I'm just looking."],
    ["有大一点的吗？", "yǒu dà yì diǎn de ma?", "Do you have a bigger one?"],
    ["我要这个。", "wǒ yào zhè ge.", "I'll take this one."],
    ["可以试试吗？", "kě yǐ shì shi ma?", "Can I try it on?"],
  ],
  9: [
    ["你平时几点睡觉？", "nǐ píng shí jǐ diǎn shuì jiào?", "What time do you usually go to bed?"],
    ["我在学中文。", "wǒ zài xué zhōng wén.", "I'm learning Chinese."],
    ["周末你做什么？", "zhōu mò nǐ zuò shén me?", "What do you do on weekends?"],
    ["我喜欢看电影。", "wǒ xǐ huan kàn diàn yǐng.", "I like watching movies."],
    ["我下班了。", "wǒ xià bān le.", "I'm off work now."],
    ["我们一起去吧。", "wǒ men yì qǐ qù ba.", "Let's go together."],
    ["我在家做饭。", "wǒ zài jiā zuò fàn.", "I'm cooking at home."],
    ["你今天忙吗？", "nǐ jīn tiān máng ma?", "Are you busy today?"],
  ],
  10: [
    ["今天天气怎么样？", "jīn tiān tiān qì zěn me yàng?", "How's the weather today?"],
    ["今天很热。", "jīn tiān hěn rè.", "It's hot today."],
    ["外面下雨了。", "wài miàn xià yǔ le.", "It's raining outside."],
    ["我有点累。", "wǒ yǒu diǎn lèi.", "I'm a little tired."],
    ["别担心。", "bié dān xīn.", "Don't worry."],
    ["我很开心。", "wǒ hěn kāi xīn.", "I'm really happy."],
    ["加油！", "jiā yóu!", "You can do it!"],
    ["太好了！", "tài hǎo le!", "That's great!"],
  ],
};

const QA: Record<number, QARow[]> = {
  1: [
    ["你好吗？", "nǐ hǎo ma?", "How are you?", "我很好，谢谢。你呢？", "wǒ hěn hǎo, xiè xie. nǐ ne?", "I'm well, thanks. And you?"],
    ["你身体好吗？", "nǐ shēn tǐ hǎo ma?", "Are you in good health?", "很好，谢谢关心。", "hěn hǎo, xiè xie guān xīn.", "Very well, thanks for asking."],
    ["你最近怎么样？", "nǐ zuì jìn zěn me yàng?", "How have you been lately?", "还不错，有点忙。", "hái bú cuò, yǒu diǎn máng.", "Not bad, a little busy."],
    ["谢谢你的帮助！", "xiè xie nǐ de bāng zhù!", "Thanks for your help!", "不客气！", "bú kè qi!", "You're welcome!"],
    ["对不起，我来晚了。", "duì bu qǐ, wǒ lái wǎn le.", "Sorry, I'm late.", "没关系，请坐。", "méi guān xi, qǐng zuò.", "No problem, please sit."],
    ["明天见？", "míng tiān jiàn?", "See you tomorrow?", "好的，明天见！", "hǎo de, míng tiān jiàn!", "Sure, see you tomorrow!"],
  ],
  2: [
    ["你叫什么名字？", "nǐ jiào shén me míng zi?", "What's your name?", "我叫王芳。", "wǒ jiào wáng fāng.", "My name is Wang Fang."],
    ["你是哪国人？", "nǐ shì nǎ guó rén?", "Which country are you from?", "我是英国人。", "wǒ shì yīng guó rén.", "I'm British."],
    ["你是学生吗？", "nǐ shì xué sheng ma?", "Are you a student?", "不是，我是老师。", "bú shì, wǒ shì lǎo shī.", "No, I'm a teacher."],
    ["你住在哪里？", "nǐ zhù zài nǎ lǐ?", "Where do you live?", "我住在北京。", "wǒ zhù zài běi jīng.", "I live in Beijing."],
    ["你会说中文吗？", "nǐ huì shuō zhōng wén ma?", "Can you speak Chinese?", "会一点。", "huì yì diǎn.", "A little."],
    ["他是谁？", "tā shì shéi?", "Who is he?", "他是我的同事。", "tā shì wǒ de tóng shì.", "He's my colleague."],
  ],
  3: [
    ["你多大了？", "nǐ duō dà le?", "How old are you?", "我三十岁。", "wǒ sān shí suì.", "I'm thirty."],
    ["你有几本书？", "nǐ yǒu jǐ běn shū?", "How many books do you have?", "我有五本书。", "wǒ yǒu wǔ běn shū.", "I have five books."],
    ["一共多少钱？", "yí gòng duō shao qián?", "How much altogether?", "一共五十块。", "yí gòng wǔ shí kuài.", "Fifty yuan altogether."],
    ["你们几个人？", "nǐ men jǐ ge rén?", "How many of you are there?", "我们三个人。", "wǒ men sān ge rén.", "There are three of us."],
    ["你住几号房间？", "nǐ zhù jǐ hào fáng jiān?", "What's your room number?", "我住八零六。", "wǒ zhù bā líng liù.", "I'm in room 806."],
    ["一加一等于几？", "yī jiā yī děng yú jǐ?", "What's one plus one?", "等于二。", "děng yú èr.", "It equals two."],
  ],
  4: [
    ["你家有几口人？", "nǐ jiā yǒu jǐ kǒu rén?", "How many people are in your family?", "我家有五口人。", "wǒ jiā yǒu wǔ kǒu rén.", "There are five of us."],
    ["你有兄弟姐妹吗？", "nǐ yǒu xiōng dì jiě mèi ma?", "Do you have any siblings?", "我有一个姐姐。", "wǒ yǒu yí ge jiě jie.", "I have an older sister."],
    ["你爸爸做什么工作？", "nǐ bà ba zuò shén me gōng zuò?", "What does your dad do?", "他是工程师。", "tā shì gōng chéng shī.", "He's an engineer."],
    ["你结婚了吗？", "nǐ jié hūn le ma?", "Are you married?", "结婚了，我有两个孩子。", "jié hūn le, wǒ yǒu liǎng ge hái zi.", "Yes, and I have two children."],
    ["你儿子几岁了？", "nǐ ér zi jǐ suì le?", "How old is your son?", "他六岁了。", "tā liù suì le.", "He's six."],
    ["你的家人住在哪里？", "nǐ de jiā rén zhù zài nǎ lǐ?", "Where does your family live?", "他们住在上海。", "tā men zhù zài shàng hǎi.", "They live in Shanghai."],
  ],
  5: [
    ["你想喝什么？", "nǐ xiǎng hē shén me?", "What would you like to drink?", "我想喝绿茶。", "wǒ xiǎng hē lǜ chá.", "I'd like green tea."],
    ["你吃饭了吗？", "nǐ chī fàn le ma?", "Have you eaten?", "吃了，你呢？", "chī le, nǐ ne?", "Yes, have you?"],
    ["你喜欢吃中国菜吗？", "nǐ xǐ huan chī zhōng guó cài ma?", "Do you like Chinese food?", "很喜欢，特别是饺子。", "hěn xǐ huan, tè bié shì jiǎo zi.", "I love it, especially dumplings."],
    ["你能吃辣吗？", "nǐ néng chī là ma?", "Can you eat spicy food?", "能吃一点。", "néng chī yì diǎn.", "A little."],
    ["几位？", "jǐ wèi?", "How many people? (restaurant)", "两位。", "liǎng wèi.", "Two."],
    ["好吃吗？", "hǎo chī ma?", "Is it tasty?", "非常好吃！", "fēi cháng hǎo chī!", "Extremely tasty!"],
  ],
  6: [
    ["现在几点？", "xiàn zài jǐ diǎn?", "What time is it?", "差五分八点。", "chà wǔ fēn bā diǎn.", "Five to eight."],
    ["今天星期几？", "jīn tiān xīng qī jǐ?", "What day is it today?", "今天星期五。", "jīn tiān xīng qī wǔ.", "Today is Friday."],
    ["你的生日是几月几号？", "nǐ de shēng rì shì jǐ yuè jǐ hào?", "When is your birthday?", "十月一号。", "shí yuè yī hào.", "October first."],
    ["你什么时候回来？", "nǐ shén me shí hou huí lái?", "When will you be back?", "下个星期。", "xià ge xīng qī.", "Next week."],
    ["我们几点见面？", "wǒ men jǐ diǎn jiàn miàn?", "What time shall we meet?", "下午两点吧。", "xià wǔ liǎng diǎn ba.", "Let's say 2 p.m."],
    ["你学中文多长时间了？", "nǐ xué zhōng wén duō cháng shí jiān le?", "How long have you studied Chinese?", "学了半年了。", "xué le bàn nián le.", "For half a year."],
  ],
  7: [
    ["请问，地铁站在哪里？", "qǐng wèn, dì tiě zhàn zài nǎ lǐ?", "Excuse me, where's the subway station?", "一直走，然后往左拐。", "yì zhí zǒu, rán hòu wǎng zuǒ guǎi.", "Go straight, then turn left."],
    ["远不远？", "yuǎn bu yuǎn?", "Is it far?", "不远，走五分钟就到。", "bù yuǎn, zǒu wǔ fēn zhōng jiù dào.", "Not far, five minutes on foot."],
    ["您去哪里？", "nín qù nǎ lǐ?", "Where are you headed?", "去火车站。", "qù huǒ chē zhàn.", "To the train station."],
    ["怎么去机场？", "zěn me qù jī chǎng?", "How do I get to the airport?", "你可以坐地铁。", "nǐ kě yǐ zuò dì tiě.", "You can take the subway."],
    ["这是去长城的车吗？", "zhè shì qù cháng chéng de chē ma?", "Is this the bus to the Great Wall?", "是的，上车吧。", "shì de, shàng chē ba.", "Yes, hop on."],
    ["酒店附近有饭馆吗？", "jiǔ diàn fù jìn yǒu fàn guǎn ma?", "Are there restaurants near the hotel?", "有，对面就有一家。", "yǒu, duì miàn jiù yǒu yì jiā.", "Yes, there's one right across the street."],
  ],
  8: [
    ["这件衣服多少钱？", "zhè jiàn yī fu duō shao qián?", "How much is this piece of clothing?", "两百块。", "liǎng bǎi kuài.", "Two hundred yuan."],
    ["能便宜一点吗？", "néng pián yi yì diǎn ma?", "Can you make it cheaper?", "好吧，一百八。", "hǎo ba, yì bǎi bā.", "Okay, one-eighty."],
    ["你要什么颜色？", "nǐ yào shén me yán sè?", "Which colour would you like?", "我要红色的。", "wǒ yào hóng sè de.", "I'd like the red one."],
    ["可以刷卡吗？", "kě yǐ shuā kǎ ma?", "Can I pay by card?", "可以，也可以用支付宝。", "kě yǐ, yě kě yǐ yòng zhī fù bǎo.", "Yes, and Alipay works too."],
    ["你还要别的吗？", "nǐ hái yào bié de ma?", "Anything else?", "不要了，谢谢。", "bú yào le, xiè xie.", "No, thank you."],
    ["这个有小号的吗？", "zhè ge yǒu xiǎo hào de ma?", "Is there a small size?", "有，我给你拿。", "yǒu, wǒ gěi nǐ ná.", "Yes, let me get it for you."],
  ],
  9: [
    ["你每天几点起床？", "nǐ měi tiān jǐ diǎn qǐ chuáng?", "What time do you get up every day?", "我六点半起床。", "wǒ liù diǎn bàn qǐ chuáng.", "I get up at six-thirty."],
    ["你在做什么？", "nǐ zài zuò shén me?", "What are you doing?", "我在看书。", "wǒ zài kàn shū.", "I'm reading."],
    ["周末你有空吗？", "zhōu mò nǐ yǒu kòng ma?", "Are you free this weekend?", "有空，怎么了？", "yǒu kòng, zěn me le?", "I am, what's up?"],
    ["你喜欢做什么？", "nǐ xǐ huan zuò shén me?", "What do you like to do?", "我喜欢打篮球。", "wǒ xǐ huan dǎ lán qiú.", "I like playing basketball."],
    ["你怎么去上班？", "nǐ zěn me qù shàng bān?", "How do you get to work?", "我骑自行车。", "wǒ qí zì xíng chē.", "I ride a bike."],
    ["你会做饭吗？", "nǐ huì zuò fàn ma?", "Can you cook?", "会，我做的饺子很好吃。", "huì, wǒ zuò de jiǎo zi hěn hǎo chī.", "Yes — my dumplings are delicious."],
  ],
  10: [
    ["今天天气怎么样？", "jīn tiān tiān qì zěn me yàng?", "How's the weather today?", "今天是晴天，不冷不热。", "jīn tiān shì qíng tiān, bù lěng bú rè.", "It's sunny, not cold and not hot."],
    ["明天会下雨吗？", "míng tiān huì xià yǔ ma?", "Will it rain tomorrow?", "会，记得带伞。", "huì, jì de dài sǎn.", "Yes, remember to bring an umbrella."],
    ["你怎么了？", "nǐ zěn me le?", "What's wrong?", "我有点不舒服。", "wǒ yǒu diǎn bù shū fu.", "I'm feeling a bit unwell."],
    ["你累不累？", "nǐ lèi bu lèi?", "Are you tired?", "有点累，想休息。", "yǒu diǎn lèi, xiǎng xiū xi.", "A little, I want to rest."],
    ["你为什么这么高兴？", "nǐ wèi shén me zhè me gāo xìng?", "Why are you so happy?", "因为我考试通过了！", "yīn wèi wǒ kǎo shì tōng guò le!", "Because I passed my exam!"],
    ["你喜欢冬天吗？", "nǐ xǐ huan dōng tiān ma?", "Do you like winter?", "不喜欢，太冷了。", "bù xǐ huan, tài lěng le.", "No, it's too cold."],
  ],
};

// Lessons 11–40 live in lessons-more*.ts in a compact form; fold them in here.
for (const m of MORE_LESSONS) {
  LESSONS.push({ id: m.id, title: m.title, chinese: m.chinese, pinyin: m.pinyin });
  const row = (x: string): Row => { const p = parts(x); return [p.hanzi, p.pinyin, p.english]; };
  WORDS[m.id] = m.words.map(row);
  PHRASES[m.id] = m.phrases.map(row);
  QA[m.id] = m.qa.map(([q, a]): QARow => { const x = parts(q), y = parts(a); return [x.hanzi, x.pinyin, x.english, y.hanzi, y.pinyin, y.english]; });
}

const pad = (n: number) => String(n).padStart(2, "0");

function toCards(track: "words" | "phrases", source: Record<number, Row[]>): Card[] {
  return Object.entries(source).flatMap(([lesson, rows]) =>
    rows.map(([hanzi, pinyin, english], i) => ({
      id: `${track === "words" ? "w" : "p"}${lesson}-${pad(i + 1)}`,
      track,
      lesson: Number(lesson),
      hanzi,
      pinyin,
      english,
    }))
  );
}

export const WORD_CARDS = toCards("words", WORDS);
export const PHRASE_CARDS = toCards("phrases", PHRASES);
export const QA_CARDS: QAPair[] = Object.entries(QA).flatMap(([lesson, rows]) =>
  rows.map(([qh, qp, qe, ah, ap, ae], i) => ({
    id: `qa${lesson}-${pad(i + 1)}`,
    track: "qa" as const,
    lesson: Number(lesson),
    q: { hanzi: qh, pinyin: qp, english: qe },
    a: { hanzi: ah, pinyin: ap, english: ae },
  }))
);

export function itemsFor(track: "words" | "phrases", lesson: number): Card[];
export function itemsFor(track: "qa", lesson: number): QAPair[];
export function itemsFor(track: string, lesson: number): (Card | QAPair)[];
export function itemsFor(track: string, lesson: number) {
  const all = track === "words" ? WORD_CARDS : track === "phrases" ? PHRASE_CARDS : QA_CARDS;
  return all.filter((c) => c.lesson === lesson);
}

export const TOTAL_ITEMS = WORD_CARDS.length + PHRASE_CARDS.length + QA_CARDS.length;
