// More fables, plus legends and festivals.
import { S, sc } from "./stories";

const F = "Fables";
const L = "Legends";
const H = "Festivals";

export const STORIES_2 = [
  S("wolf", "The Boy Who Cried Wolf", "狼来了", "láng lái le", "🐺", F, "Beginner", "A shepherd boy's joke goes too far.", [
    sc("mountain", "sun clouds", "^⛰️ 👦 🐑 👨‍🌾 👩‍🌾", [
      "@1 一个放羊的孩子觉得很无聊。|yí ge fàng yáng de hái zi jué de hěn wú liáo.|A shepherd boy was bored.",
      "@1 他大叫：“狼来了！狼来了！”|tā dà jiào: “láng lái le! láng lái le!”|He shouted: “Wolf! Wolf!”",
      "@3 >3:44 >4:56 大家跑来帮忙，可是没有狼。|dà jiā pǎo lái bāng máng, kě shì méi yǒu láng.|Everyone ran to help, but there was no wolf.",
    ], "孩子喊了什么？|hái zi hǎn le shén me?|What did the boy shout?", ["狼来了|láng lái le|A wolf is coming", "下雨了|xià yǔ le|It's raining", "吃饭了|chī fàn le|Dinner time"]),
    sc("dusk", "", "^⛰️ 👦 🐑 🐺", [
      "@1 他又骗了大家一次。|tā yòu piàn le dà jiā yí cì.|He fooled everyone again.",
      "@3 >3:60 后来，狼真的来了！|hòu lái, láng zhēn de lái le!|Later, a wolf really came!",
      "@1 他大叫，可是没有人相信他了。|tā dà jiào, kě shì méi yǒu rén xiāng xìn tā le.|He shouted, but nobody believed him anymore.",
    ], "为什么没有人来？|wèi shén me méi yǒu rén lái?|Why did no one come?", ["大家不相信他|dà jiā bù xiāng xìn tā|No one believed him", "大家都睡觉了|dà jiā dōu shuì jiào le|Everyone was asleep", "下雨了|xià yǔ le|It was raining"]),
  ]),
  S("monkeymoon", "Monkeys Fish for the Moon", "猴子捞月", "hóu zi lāo yuè", "🐒", F, "Beginner", "The moon has fallen into the well — or has it?", [
    sc("night", "moon stars", "^🌳 🐒 🐵 🙈", [
      "@1 一只小猴子在井边玩。|yì zhī xiǎo hóu zi zài jǐng biān wán.|A little monkey was playing by a well.",
      "@1 “不好了！月亮掉到井里了！”|“bù hǎo le! yuè liang diào dào jǐng lǐ le!”|“Oh no! The moon fell into the well!”",
      "@2 >2:50 >3:66 很多猴子都跑来了。|hěn duō hóu zi dōu pǎo lái le.|Lots of monkeys came running.",
    ], "小猴子说什么掉到井里了？|xiǎo hóu zi shuō shén me diào dào jǐng lǐ le?|What did the monkey say fell in?", ["月亮|yuè liang|The moon", "太阳|tài yáng|The sun", "香蕉|xiāng jiāo|A banana"]),
    sc("night", "moon stars", "^🌳 🐒 🐵 🙈", [
      "它们一只拉着一只，去捞月亮。|tā men yì zhī lā zhe yì zhī, qù lāo yuè liang.|They held on to each other to fish out the moon.",
      "@3 老猴子抬头一看，月亮还在天上！|lǎo hóu zi tái tóu yí kàn, yuè liang hái zài tiān shàng!|The old monkey looked up — the moon was still in the sky!",
      "井里的只是月亮的影子。|jǐng lǐ de zhǐ shì yuè liang de yǐng zi.|The one in the well was only its reflection.",
    ], "井里的是什么？|jǐng lǐ de shì shén me?|What was in the well?", ["月亮的影子|yuè liang de yǐng zi|The moon's reflection", "真的月亮|zhēn de yuè liang|The real moon", "一条鱼|yì tiáo yú|A fish"]),
  ]),
  S("tadpoles", "Little Tadpoles Look for Mom", "小蝌蚪找妈妈", "xiǎo kē dǒu zhǎo mā ma", "🐸", F, "Beginner", "Tadpoles search the pond for their mother.", [
    sc("river", "sun", "^🪷 🐟 🦆 🐢", [
      "春天，小蝌蚪在水里游来游去。|chūn tiān, xiǎo kē dǒu zài shuǐ lǐ yóu lái yóu qù.|In spring, little tadpoles swam around in the water.",
      "@1 它们问鸭子：“你是我们的妈妈吗？”|tā men wèn yā zi: “nǐ shì wǒ men de mā ma ma?”|They asked the duck: “Are you our mom?”",
      "@2 鸭子说：“你们的妈妈有大眼睛。”|yā zi shuō: “nǐ men de mā ma yǒu dà yǎn jing.”|The duck said: “Your mom has big eyes.”",
    ], "小蝌蚪在找谁？|xiǎo kē dǒu zài zhǎo shéi?|Who are the tadpoles looking for?", ["妈妈|mā ma|Their mom", "爸爸|bà ba|Their dad", "朋友|péng you|A friend"]),
    sc("river", "sun petals", "^🪷 🐢 🐸", [
      "@1 乌龟说：“你们的妈妈有四条腿。”|wū guī shuō: “nǐ men de mā ma yǒu sì tiáo tuǐ.”|The turtle said: “Your mom has four legs.”",
      "@2 最后，它们找到了一只绿色的青蛙。|zuì hòu, tā men zhǎo dào le yì zhī lǜ sè de qīng wā.|Finally, they found a green frog.",
      "@2 “孩子们，我就是你们的妈妈！”|“hái zi men, wǒ jiù shì nǐ men de mā ma!”|“Children, I'm your mother!”",
    ], "小蝌蚪的妈妈是谁？|xiǎo kē dǒu de mā ma shì shéi?|Who is the tadpoles' mom?", ["青蛙|qīng wā|A frog", "鸭子|yā zi|A duck", "乌龟|wū guī|A turtle"]),
  ]),
  S("change", "Chang'e Flies to the Moon", "嫦娥奔月", "cháng é bēn yuè", "🌙", L, "Intermediate", "The legend behind the Mid-Autumn moon.", [
    sc("night", "stars", "^💊 👸 🤴", [
      "很久以前，后羿得到了一颗神药。|hěn jiǔ yǐ qián, hòu yì dé dào le yì kē shén yào.|Long ago, Hou Yi received a magic pill.",
      "@0 吃了这颗药，就能飞上天。|chī le zhè kē yào, jiù néng fēi shàng tiān.|Whoever ate it could fly up to the heavens.",
      "@2 他把药交给妻子嫦娥。|tā bǎ yào jiāo gěi qī zi cháng é.|He gave the pill to his wife Chang'e.",
    ], "吃了神药会怎么样？|chī le shén yào huì zěn me yàng?|What happens if you eat the pill?", ["能飞上天|néng fēi shàng tiān|You can fly to the heavens", "会睡觉|huì shuì jiào|You fall asleep", "会变小|huì biàn xiǎo|You shrink"]),
    sc("night", "moon stars", "^🌕 👸 🐇", [
      "@1 一个坏人想抢药，嫦娥只好自己吃了。|yí ge huài rén xiǎng qiǎng yào, cháng é zhǐ hǎo zì jǐ chī le.|A bad man tried to steal it, so Chang'e had to swallow it.",
      "@1 >1:70 她飞啊飞，飞到了月亮上。|tā fēi a fēi, fēi dào le yuè liang shàng.|She flew and flew, all the way to the moon.",
      "@2 她和一只玉兔住在那里。|tā hé yì zhī yù tù zhù zài nà lǐ.|She lives there with a jade rabbit.",
    ], "嫦娥飞到了哪里？|cháng é fēi dào le nǎ lǐ?|Where did Chang'e fly?", ["月亮上|yuè liang shàng|To the moon", "太阳上|tài yáng shàng|To the sun", "山上|shān shàng|Up a mountain"]),
  ]),
  S("nian", "The Nian Monster", "年兽的故事", "nián shòu de gù shi", "🧧", H, "Beginner", "Why Chinese New Year is red and noisy.", [
    sc("night", "stars", "^🏠 👹 👨 👩", [
      "@1 很久以前，有一个怪兽叫“年”。|hěn jiǔ yǐ qián, yǒu yí ge guài shòu jiào “nián”.|Long ago there was a monster called “Nian”.",
      "@1 >1:40 每年冬天，它都来村子里吃东西。|měi nián dōng tiān, tā dōu lái cūn zi lǐ chī dōng xi.|Every winter it came to the village to eat.",
      "@3 大家都很害怕。|dà jiā dōu hěn hài pà.|Everyone was afraid.",
    ], "“年”是什么？|“nián” shì shén me?|What was “Nian”?", ["一个怪兽|yí ge guài shòu|A monster", "一个人|yí ge rén|A person", "一只猫|yì zhī māo|A cat"]),
    sc("night", "fireworks lanterns", "^🧨 👹 👨 👩", [
      "后来人们发现，年怕红色，也怕声音。|hòu lái rén men fā xiàn, nián pà hóng sè, yě pà shēng yīn.|Later people found that Nian feared red and loud noises.",
      "@0 他们贴红纸，放鞭炮。|tā men tiē hóng zhǐ, fàng biān pào.|They put up red paper and set off firecrackers.",
      "@1 >1:100 年吓跑了，大家过了一个好年！|nián xià pǎo le, dà jiā guò le yí ge hǎo nián!|Nian fled, and everyone had a happy New Year!",
    ], "年怕什么颜色？|nián pà shén me yán sè?|What colour does Nian fear?", ["红色|hóng sè|Red", "白色|bái sè|White", "绿色|lǜ sè|Green"]),
  ]),
  S("springfest", "New Year's Eve Dinner", "年夜饭", "nián yè fàn", "🧧", H, "Beginner", "The whole family gathers for the biggest meal of the year.", [
    sc("home", "lanterns", "^🧧 👴 👵 👨 👧", [
      "今天是除夕，全家人都回家了。|jīn tiān shì chú xī, quán jiā rén dōu huí jiā le.|It's New Year's Eve; the whole family has come home.",
      "@1 @2 爷爷奶奶做了很多菜。|yé ye nǎi nai zuò le hěn duō cài.|Grandpa and Grandma cooked lots of dishes.",
      "@4 我们一起包饺子。|wǒ men yì qǐ bāo jiǎo zi.|We make dumplings together.",
    ], "今天是什么日子？|jīn tiān shì shén me rì zi?|What day is it?", ["除夕|chú xī|New Year's Eve", "中秋节|zhōng qiū jié|Mid-Autumn", "生日|shēng rì|A birthday"]),
    sc("night", "fireworks", "👴 👧 👨", [
      "@0 吃完饭，爷爷给我红包。|chī wán fàn, yé ye gěi wǒ hóng bāo.|After dinner, Grandpa gives me a red envelope.",
      "@1 我说：“新年快乐，身体健康！”|wǒ shuō: “xīn nián kuài lè, shēn tǐ jiàn kāng!”|I say: “Happy New Year, stay healthy!”",
      "外面的烟花真漂亮！|wài miàn de yān huā zhēn piào liang!|The fireworks outside are beautiful!",
    ], "爷爷给了我什么？|yé ye gěi le wǒ shén me?|What did Grandpa give me?", ["红包|hóng bāo|A red envelope", "饺子|jiǎo zi|Dumplings", "一本书|yì běn shū|A book"]),
  ]),
  S("lanternfest", "The Lantern Festival", "元宵节", "yuán xiāo jié", "🏮", H, "Beginner", "Lanterns, riddles and sweet rice balls.", [
    sc("night", "lanterns moon", "^🏮 ^🏮 👧 👦", [
      "元宵节晚上，街上有很多灯笼。|yuán xiāo jié wǎn shang, jiē shang yǒu hěn duō dēng long.|On Lantern Festival night, the streets are full of lanterns.",
      "@2 小美和哥哥去猜灯谜。|xiǎo měi hé gē ge qù cāi dēng mí.|Xiao Mei and her brother go to guess lantern riddles.",
      "@2 “我猜对了一个！”|“wǒ cāi duì le yí ge!”|“I got one right!”",
    ], "他们去做什么？|tā men qù zuò shén me?|What do they go to do?", ["猜灯谜|cāi dēng mí|Guess lantern riddles", "买衣服|mǎi yī fu|Buy clothes", "看电影|kàn diàn yǐng|See a movie"]),
    sc("home", "lanterns steam", "^🥣 👧 👦 👵", [
      "@3 回家以后，奶奶做了汤圆。|huí jiā yǐ hòu, nǎi nai zuò le tāng yuán.|At home, Grandma made sweet rice balls.",
      "汤圆又圆又甜。|tāng yuán yòu yuán yòu tián.|They are round and sweet.",
      "@3 奶奶说：“吃汤圆，一家人团团圆圆。”|nǎi nai shuō: “chī tāng yuán, yì jiā rén tuán tuán yuán yuán.”|Grandma says: “Eat tangyuan, and the family stays together.”",
    ], "汤圆是什么味道？|tāng yuán shì shén me wèi dao?|How do tangyuan taste?", ["甜|tián|Sweet", "辣|là|Spicy", "酸|suān|Sour"]),
  ]),
  S("dragonboat", "The Dragon Boat Race", "赛龙舟", "sài lóng zhōu", "🛶", H, "Beginner", "Drums, paddles and sticky rice on Dragon Boat Festival.", [
    sc("river", "sun clouds", "^🐉 🛶 🛶", [
      "端午节到了，河上有龙舟比赛。|duān wǔ jié dào le, hé shang yǒu lóng zhōu bǐ sài.|Dragon Boat Festival is here, with a race on the river.",
      ">1:50 >2:40 “咚咚咚！”大家用力划船。|“dōng dōng dōng!” dà jiā yòng lì huá chuán.|“Boom boom boom!” Everyone paddles hard.",
      "@1 >1:86 红色的龙舟第一个到了！|hóng sè de lóng zhōu dì yī ge dào le!|The red dragon boat arrives first!",
    ], "哪条龙舟赢了？|nǎ tiáo lóng zhōu yíng le?|Which boat won?", ["红色的|hóng sè de|The red one", "蓝色的|lán sè de|The blue one", "没有人赢|méi yǒu rén yíng|Nobody"]),
    sc("home", "steam", "^🍙 👦 👩", [
      "@2 妈妈说：“来吃粽子吧！”|mā ma shuō: “lái chī zòng zi ba!”|Mom says: “Come eat zongzi!”",
      "粽子是用米和叶子做的。|zòng zi shì yòng mǐ hé yè zi zuò de.|Zongzi are made with rice and leaves.",
      "@1 “真好吃！我要再吃一个！”|“zhēn hǎo chī! wǒ yào zài chī yí ge!”|“Delicious! I want another one!”",
    ], "端午节吃什么？|duān wǔ jié chī shén me?|What do people eat at Dragon Boat Festival?", ["粽子|zòng zi|Zongzi", "月饼|yuè bǐng|Mooncakes", "汤圆|tāng yuán|Tangyuan"]),
  ]),
  S("qixi", "The Cowherd and the Weaver Girl", "牛郎织女", "niú láng zhī nǚ", "🌌", L, "Intermediate", "Two lovers separated by the Milky Way.", [
    sc("meadow", "sun", "^🐂 🧑‍🌾 👸", [
      "牛郎是一个放牛的年轻人。|niú láng shì yí ge fàng niú de nián qīng rén.|The Cowherd was a young man who tended cattle.",
      "@2 >2:58 织女是天上的仙女，她来到了人间。|zhī nǚ shì tiān shàng de xiān nǚ, tā lái dào le rén jiān.|The Weaver Girl was a fairy from heaven who came to Earth.",
      "@1 他们相爱了，结了婚。|tā men xiāng ài le, jié le hūn.|They fell in love and married.",
    ], "织女是从哪里来的？|zhī nǚ shì cóng nǎ lǐ lái de?|Where did the Weaver Girl come from?", ["天上|tiān shàng|Heaven", "海里|hǎi lǐ|The sea", "城市|chéng shì|The city"]),
    sc("night", "stars", "🧑‍🌾 🐦 🐦 👸", [
      "王母娘娘很生气，用一条天河把他们分开。|wáng mǔ niáng niang hěn shēng qì, yòng yì tiáo tiān hé bǎ tā men fēn kāi.|The Queen Mother, angry, split them apart with the Milky Way.",
      "@1 @2 每年七月七日，喜鹊搭成一座桥。|měi nián qī yuè qī rì, xǐ què dā chéng yí zuò qiáo.|Every year on the 7th day of the 7th month, magpies form a bridge.",
      ">0:40 >3:60 牛郎和织女在桥上见面。|niú láng hé zhī nǚ zài qiáo shang jiàn miàn.|The Cowherd and the Weaver Girl meet on the bridge.",
    ], "谁帮他们搭桥？|shéi bāng tā men dā qiáo?|Who builds the bridge for them?", ["喜鹊|xǐ què|Magpies", "牛|niú|The ox", "龙|lóng|A dragon"]),
  ]),
  S("kite", "Flying a Kite", "放风筝", "fàng fēng zheng", "🪁", H, "Beginner", "A windy spring day in the park.", [
    sc("meadow", "sun clouds petals", "^🪁 👧 👨", [
      "春天来了，天气很好。|chūn tiān lái le, tiān qì hěn hǎo.|Spring has arrived and the weather is lovely.",
      "@2 爸爸给我买了一个蝴蝶风筝。|bà ba gěi wǒ mǎi le yí ge hú dié fēng zheng.|Dad bought me a butterfly kite.",
      "@1 >1:30 我拉着线跑，风筝飞起来了！|wǒ lā zhe xiàn pǎo, fēng zheng fēi qǐ lái le!|I ran with the string and the kite flew up!",
    ], "爸爸买了什么风筝？|bà ba mǎi le shén me fēng zheng?|What kind of kite did Dad buy?", ["蝴蝶风筝|hú dié fēng zheng|A butterfly kite", "龙风筝|lóng fēng zheng|A dragon kite", "鸟风筝|niǎo fēng zheng|A bird kite"]),
    sc("meadow", "sun clouds", "^🪁 ^🌳 👧 👨", [
      "@0 风很大，风筝飞得很高。|fēng hěn dà, fēng zheng fēi de hěn gāo.|The wind was strong; the kite flew very high.",
      "@1 哎呀！风筝挂在树上了。|āi yā! fēng zheng guà zài shù shang le.|Oops! The kite got stuck in a tree.",
      "@3 爸爸笑着说：“没关系，我们一起拿下来。”|bà ba xiào zhe shuō: “méi guān xi, wǒ men yì qǐ ná xià lái.”|Dad laughed: “It's okay, let's get it down together.”",
    ], "风筝挂在哪里了？|fēng zheng guà zài nǎ lǐ le?|Where did the kite get stuck?", ["树上|shù shang|In a tree", "房子上|fáng zi shàng|On a house", "河里|hé lǐ|In the river"]),
  ]),
  S("zodiac", "The Great Zodiac Race", "十二生肖", "shí èr shēng xiào", "🐀", L, "Intermediate", "How the rat came first in the Chinese zodiac.", [
    sc("river", "sun", "🐀 🐂 🐯 🐱", [
      "玉帝说：“过河最快的十二个动物，可以做生肖。”|yù dì shuō: “guò hé zuì kuài de shí èr ge dòng wù, kě yǐ zuò shēng xiào.”|The Jade Emperor said: “The first twelve animals across the river join the zodiac.”",
      "@0 @3 老鼠和猫不会游泳。|lǎo shǔ hé māo bú huì yóu yǒng.|The rat and the cat couldn't swim.",
      "@1 它们坐在牛的背上过河。|tā men zuò zài niú de bèi shang guò hé.|They rode across on the ox's back.",
    ], "谁不会游泳？|shéi bú huì yóu yǒng?|Who couldn't swim?", ["老鼠和猫|lǎo shǔ hé māo|The rat and the cat", "牛|niú|The ox", "老虎|lǎo hǔ|The tiger"]),
    sc("river", "sun clouds", "🐀 🐂 🐯 🐱", [
      "@0 快到的时候，老鼠把猫推到水里。|kuài dào de shí hou, lǎo shǔ bǎ māo tuī dào shuǐ lǐ.|Near the end, the rat pushed the cat into the water.",
      "@0 >0:86 老鼠跳下来，得了第一名，牛是第二名。|lǎo shǔ tiào xià lái, dé le dì yī míng, niú shì dì èr míng.|The rat jumped off and came first; the ox was second.",
      "@3 所以，猫到现在还不喜欢老鼠！|suǒ yǐ, māo dào xiàn zài hái bù xǐ huan lǎo shǔ!|That's why cats still dislike rats!",
    ], "谁是第一名？|shéi shì dì yī míng?|Who came first?", ["老鼠|lǎo shǔ|The rat", "牛|niú|The ox", "猫|māo|The cat"]),
  ]),
  S("houyi", "Hou Yi Shoots the Suns", "后羿射日", "hòu yì shè rì", "☀️", L, "Intermediate", "When ten suns burned the Earth, an archer saved it.", [
    sc("sunny", "sun", "^☀️ ^☀️ ^☀️ 🏹 👩‍🌾", [
      "很久以前，天上有十个太阳。|hěn jiǔ yǐ qián, tiān shàng yǒu shí ge tài yáng.|Long ago there were ten suns in the sky.",
      "天气太热了，河里没有水，地里没有庄稼。|tiān qì tài rè le, hé lǐ méi yǒu shuǐ, dì lǐ méi yǒu zhuāng jia.|It was so hot the rivers dried up and crops died.",
      "@4 人们请后羿帮忙。|rén men qǐng hòu yì bāng máng.|People asked Hou Yi for help.",
    ], "天上有几个太阳？|tiān shàng yǒu jǐ ge tài yáng?|How many suns were there?", ["十个|shí ge|Ten", "两个|liǎng ge|Two", "一个|yí ge|One"]),
    sc("meadow", "sun clouds", "^☀️ 🏹 👩‍🌾", [
      "@1 后羿拿起弓箭，射下了九个太阳。|hòu yì ná qǐ gōng jiàn, shè xià le jiǔ ge tài yáng.|Hou Yi took his bow and shot down nine suns.",
      "@0 只留下一个太阳。|zhǐ liú xià yí ge tài yáng.|Only one sun remained.",
      "@2 天气不热了，大家都很感谢他。|tiān qì bú rè le, dà jiā dōu hěn gǎn xiè tā.|It cooled down, and everyone thanked him.",
    ], "后羿射下了几个太阳？|hòu yì shè xià le jǐ ge tài yáng?|How many suns did he shoot down?", ["九个|jiǔ ge|Nine", "十个|shí ge|Ten", "五个|wǔ ge|Five"]),
  ]),
  S("party", "A Surprise Birthday", "生日惊喜", "shēng rì jīng xǐ", "🎂", H, "Beginner", "Friends plan a surprise for Xiao Wang.", [
    sc("home", "lanterns", "^🎈 👧 👦 🧑", [
      "今天是小王的生日。|jīn tiān shì xiǎo wáng de shēng rì.|Today is Xiao Wang's birthday.",
      "@1 @2 朋友们在他家准备了一个惊喜。|péng you men zài tā jiā zhǔn bèi le yí ge jīng xǐ.|His friends prepared a surprise at his home.",
      "@1 “他快回来了，大家别说话！”|“tā kuài huí lái le, dà jiā bié shuō huà!”|“He's almost back — everyone quiet!”",
    ], "今天是谁的生日？|jīn tiān shì shéi de shēng rì?|Whose birthday is it?", ["小王|xiǎo wáng|Xiao Wang", "小美|xiǎo měi|Xiao Mei", "老师|lǎo shī|The teacher"]),
    sc("home", "fireworks", "^🎂 👨 👧 👦 🧑", [
      "@1 >1:30 小王一开门——|xiǎo wáng yì kāi mén——|Xiao Wang opens the door —",
      "@2 @3 “生日快乐！”|“shēng rì kuài lè!”|“Happy birthday!”",
      "@1 小王又惊又喜：“谢谢你们！”|xiǎo wáng yòu jīng yòu xǐ: “xiè xie nǐ men!”|Xiao Wang is surprised and thrilled: “Thank you all!”",
    ], "小王觉得怎么样？|xiǎo wáng jué de zěn me yàng?|How does Xiao Wang feel?", ["又惊又喜|yòu jīng yòu xǐ|Surprised and delighted", "很生气|hěn shēng qì|Angry", "很累|hěn lèi|Tired"]),
  ]),
];
