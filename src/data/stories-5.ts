// Family, friendship and travel.
import { S, sc } from "./stories";

const FA = "Family";
const FR = "Friendship";
const T = "Travel";

export const STORIES_5 = [
  S("grandmabday", "Grandma's Birthday", "奶奶的生日", "nǎi nai de shēng rì", "🎂", FA, "Beginner", "A surprise for her eightieth.", [
    sc("home", "lanterns", "^🎂 👵 👨 👧", [
      "今天是奶奶八十岁的生日。|jīn tiān shì nǎi nai bā shí suì de shēng rì.|Today is Grandma's eightieth birthday.",
      "@2 @3 全家人都回来了。|quán jiā rén dōu huí lái le.|The whole family came home.",
      "@3 孙女给奶奶画了一张画。|sūn nǚ gěi nǎi nai huà le yì zhāng huà.|Her granddaughter drew her a picture.",
    ], "奶奶多大了？|nǎi nai duō dà le?|How old is Grandma?", ["八十岁|bā shí suì|Eighty", "六十岁|liù shí suì|Sixty", "九十岁|jiǔ shí suì|Ninety"]),
    sc("home", "lanterns", "^🍜 👵 👨 👧", [
      "@2 爸爸说：“祝您生日快乐，身体健康！”|bà ba shuō: “zhù nín shēng rì kuài lè, shēn tǐ jiàn kāng!”|Dad said: “Happy birthday, and good health!”",
      "大家一起吃长寿面。|dà jiā yì qǐ chī cháng shòu miàn.|Everyone ate longevity noodles together.",
      "@1 奶奶说：“有你们在，我每天都很快乐。”|nǎi nai shuō: “yǒu nǐ men zài, wǒ měi tiān dōu hěn kuài lè.”|Grandma said: “With all of you here, every day is happy.”",
    ], "生日的时候吃什么面？|shēng rì de shí hou chī shén me miàn?|What noodles are eaten on birthdays?", ["长寿面|cháng shòu miàn|Longevity noodles", "牛肉面|niú ròu miàn|Beef noodles", "方便面|fāng biàn miàn|Instant noodles"]),
  ]),
  S("dadcooks", "Dad Cooks Dinner", "爸爸做饭", "bà ba zuò fàn", "🍳", FA, "Beginner", "Mom is away — what could go wrong?", [
    sc("home", "steam", "^🍳 👨 👦", [
      "妈妈出差了，今天爸爸做饭。|mā ma chū chāi le, jīn tiān bà ba zuò fàn.|Mom is on a business trip, so Dad's cooking today.",
      "@1 “我做西红柿炒鸡蛋，很简单！”|“wǒ zuò xī hóng shì chǎo jī dàn, hěn jiǎn dān!”|“I'll make tomato and egg — easy!”",
      "@2 厨房里冒出了黑烟。|chú fáng lǐ mào chū le hēi yān.|Black smoke came out of the kitchen.",
    ], "爸爸做什么菜？|bà ba zuò shén me cài?|What is Dad cooking?", ["西红柿炒鸡蛋|xī hóng shì chǎo jī dàn|Tomato and egg", "饺子|jiǎo zi|Dumplings", "烤鸭|kǎo yā|Roast duck"]),
    sc("home", "", "^🍕 👨 👦", [
      "@1 鸡蛋炒糊了。|jī dàn chǎo hú le.|The eggs got burnt.",
      "@1 @2 爸爸和儿子看着对方，哈哈大笑。|bà ba hé ér zi kàn zhe duì fāng, hā hā dà xiào.|Dad and son looked at each other and burst out laughing.",
      "@2 “我们还是叫外卖吧！”|“wǒ men hái shi jiào wài mài ba!”|“Let's just order takeaway!”",
    ], "最后他们吃什么？|zuì hòu tā men chī shén me?|What did they end up eating?", ["外卖|wài mài|Takeaway", "鸡蛋|jī dàn|Eggs", "什么都没吃|shén me dōu méi chī|Nothing"]),
  ]),
  S("firstday", "Little Sister's First Day", "妹妹上学", "mèi mei shàng xué", "🎒", FA, "Beginner", "Big brother walks her to school.", [
    sc("city", "sun", "^🏫 👦 👧", [
      "今天是妹妹第一天上学。|jīn tiān shì mèi mei dì yī tiān shàng xué.|Today is little sister's first day of school.",
      "@2 她拉着哥哥的手：“我不想去。”|tā lā zhe gē ge de shǒu: “wǒ bù xiǎng qù.”|She held her brother's hand: “I don't want to go.”",
      "@1 “别怕，学校里有很多好朋友。”|“bié pà, xué xiào lǐ yǒu hěn duō hǎo péng you.”|“Don't be scared — there are lots of friends at school.”",
    ], "谁送妹妹去学校？|shéi sòng mèi mei qù xué xiào?|Who takes her to school?", ["哥哥|gē ge|Her brother", "爸爸|bà ba|Dad", "奶奶|nǎi nai|Grandma"]),
    sc("city", "dusk", "^🏫 👦 👧", [
      "@1 下午，哥哥去接她。|xià wǔ, gē ge qù jiē tā.|In the afternoon, her brother picked her up.",
      "@2 >2:50 妹妹跑出来：“哥哥！我明天还要来！”|mèi mei pǎo chū lái: “gē ge! wǒ míng tiān hái yào lái!”|She ran out: “Brother! I want to come again tomorrow!”",
      "@1 哥哥笑了。|gē ge xiào le.|Her brother smiled.",
    ], "妹妹明天还想去吗？|mèi mei míng tiān hái xiǎng qù ma?|Does she want to go again?", ["想|xiǎng|Yes", "不想|bù xiǎng|No", "不知道|bù zhī dào|She's not sure"]),
  ]),
  S("roadtrip", "The Family Trip", "家庭旅行", "jiā tíng lǚ xíng", "🚙", FA, "Intermediate", "Are we there yet?", [
    sc("city", "sun", "🚙 👨 👩 👧", [
      "@1 国庆节，我们全家开车去海边。|guó qìng jié, wǒ men quán jiā kāi chē qù hǎi biān.|For National Day, our family drove to the seaside.",
      "@3 女儿一直问：“到了没有？”|nǚ ér yì zhí wèn: “dào le méi yǒu?”|Our daughter kept asking: “Are we there yet?”",
      "@2 “还有三个小时。”|“hái yǒu sān ge xiǎo shí.”|“Three more hours.”",
    ], "他们去哪里？|tā men qù nǎ lǐ?|Where are they going?", ["海边|hǎi biān|The seaside", "山上|shān shang|The mountains", "奶奶家|nǎi nai jiā|Grandma's"]),
    sc("beach", "sun", "^🌊 👨 👩 👧", [
      "@3 >3:60 一到海边，女儿就跑向大海。|yí dào hǎi biān, nǚ ér jiù pǎo xiàng dà hǎi.|As soon as they arrived, she ran to the sea.",
      "@1 @2 爸爸妈妈坐在沙滩上休息。|bà ba mā ma zuò zài shā tān shang xiū xi.|Mom and Dad rested on the sand.",
      "@3 “这是我最喜欢的假期！”|“zhè shì wǒ zuì xǐ huan de jià qī!”|“This is my favourite holiday!”",
    ], "他们怎么去的？|tā men zěn me qù de?|How did they travel?", ["开车|kāi chē|By car", "坐飞机|zuò fēi jī|By plane", "坐船|zuò chuán|By boat"]),
  ]),
  S("momgift", "A Gift for Mom", "送给妈妈的礼物", "sòng gěi mā ma de lǐ wù", "💐", FA, "Beginner", "Not much money, but a lot of love.", [
    sc("shop", "", "^💐 👦 👩", [
      "明天是母亲节。|míng tiān shì mǔ qīn jié.|Tomorrow is Mother's Day.",
      "@1 小龙只有十块钱。|xiǎo lóng zhǐ yǒu shí kuài qián.|Xiao Long only has ten yuan.",
      "@2 卖花的阿姨说：“一朵康乃馨五块。”|mài huā de ā yí shuō: “yì duǒ kāng nǎi xīn wǔ kuài.”|The flower seller said: “A carnation is five yuan.”",
    ], "小龙有多少钱？|xiǎo lóng yǒu duō shao qián?|How much money does Xiao Long have?", ["十块|shí kuài|Ten yuan", "五块|wǔ kuài|Five yuan", "一百块|yì bǎi kuài|A hundred"]),
    sc("home", "petals", "^💐 👦 👩", [
      "@1 他买了两朵花，还写了一张卡片。|tā mǎi le liǎng duǒ huā, hái xiě le yì zhāng kǎ piàn.|He bought two flowers and wrote a card.",
      "@1 “妈妈，谢谢您，我爱您！”|“mā ma, xiè xie nín, wǒ ài nín!”|“Mom, thank you, I love you!”",
      "@2 妈妈抱住他，眼睛红了。|mā ma bào zhù tā, yǎn jing hóng le.|Mom hugged him, eyes welling up.",
    ], "小龙买了几朵花？|xiǎo lóng mǎi le jǐ duǒ huā?|How many flowers did he buy?", ["两朵|liǎng duǒ|Two", "一朵|yì duǒ|One", "十朵|shí duǒ|Ten"]),
  ]),
  S("umbrella", "Sharing an Umbrella", "借伞", "jiè sǎn", "☂️", FR, "Beginner", "A rainy day starts a friendship.", [
    sc("rain", "rain", "^🏢 👧 👦", [
      "下课了，外面下着大雨。|xià kè le, wài miàn xià zhe dà yǔ.|Class ended and it was pouring outside.",
      "@1 小雨没有带伞。|xiǎo yǔ méi yǒu dài sǎn.|Xiao Yu didn't bring an umbrella.",
      "@2 >2:45 一个男生说：“我们一起用吧。”|yí ge nán shēng shuō: “wǒ men yì qǐ yòng ba.”|A boy said: “Let's share mine.”",
    ], "小雨带伞了吗？|xiǎo yǔ dài sǎn le ma?|Did Xiao Yu bring an umbrella?", ["没有|méi yǒu|No", "带了|dài le|Yes", "带了两把|dài le liǎng bǎ|Two"]),
    sc("rain", "rain", "^☂️ 👧 👦", [
      "@1 @2 他们一起走到车站。|tā men yì qǐ zǒu dào chē zhàn.|They walked to the bus stop together.",
      "@2 男生的衣服湿了一半。|nán shēng de yī fu shī le yí bàn.|Half of the boy's clothes got wet.",
      "@1 第二天，小雨给他带了一杯热奶茶。|dì èr tiān, xiǎo yǔ gěi tā dài le yì bēi rè nǎi chá.|The next day, Xiao Yu brought him a hot milk tea.",
    ], "第二天小雨带了什么？|dì èr tiān xiǎo yǔ dài le shén me?|What did Xiao Yu bring the next day?", ["热奶茶|rè nǎi chá|Hot milk tea", "一把伞|yì bǎ sǎn|An umbrella", "一本书|yì běn shū|A book"]),
  ]),
  S("makeup", "Friends Again", "和好", "hé hǎo", "🤝", FR, "Beginner", "A broken toy and a hard word: sorry.", [
    sc("meadow", "", "^🪁 👦 🧒", [
      "@1 @2 明明和亮亮是好朋友。|míng ming hé liàng liang shì hǎo péng you.|Mingming and Liangliang were best friends.",
      "@1 明明不小心弄坏了亮亮的风筝。|míng ming bù xiǎo xīn nòng huài le liàng liang de fēng zheng.|Mingming accidentally broke Liangliang's kite.",
      "@2 “我不跟你玩了！”|“wǒ bù gēn nǐ wán le!”|“I'm not playing with you anymore!”",
    ], "明明弄坏了什么？|míng ming nòng huài le shén me?|What did Mingming break?", ["风筝|fēng zheng|A kite", "自行车|zì xíng chē|A bike", "手机|shǒu jī|A phone"]),
    sc("sunny", "sun clouds", "^🪁 👦 🧒", [
      "@1 晚上，明明一个人修好了风筝。|wǎn shang, míng ming yí ge rén xiū hǎo le fēng zheng.|In the evening, Mingming fixed the kite by himself.",
      "@1 >1:45 “对不起，这是你的风筝。”|“duì bu qǐ, zhè shì nǐ de fēng zheng.”|“Sorry — here's your kite.”",
      "@2 “没关系！我们一起去放吧！”|“méi guān xi! wǒ men yì qǐ qù fàng ba!”|“That's okay! Let's go fly it together!”",
    ], "明明说了什么？|míng ming shuō le shén me?|What did Mingming say?", ["对不起|duì bu qǐ|Sorry", "谢谢|xiè xie|Thank you", "再见|zài jiàn|Goodbye"]),
  ]),
  S("helpmove", "A Friend in Need", "帮朋友搬家", "bāng péng you bān jiā", "📦", FR, "Intermediate", "Six floors, no elevator.", [
    sc("city", "sun", "^📦 🧑 👨", [
      "@2 小陈要搬家，给我打电话。|xiǎo chén yào bān jiā, gěi wǒ dǎ diàn huà.|Xiao Chen was moving and called me.",
      "@2 “你能来帮我吗？”|“nǐ néng lái bāng wǒ ma?”|“Can you come help?”",
      "@1 “没问题，我马上到！”|“méi wèn tí, wǒ mǎ shàng dào!”|“No problem, I'll be right there!”",
    ], "小陈为什么打电话？|xiǎo chén wèi shén me dǎ diàn huà?|Why did Xiao Chen call?", ["要搬家|yào bān jiā|He was moving", "生病了|shēng bìng le|He was ill", "过生日|guò shēng rì|His birthday"]),
    sc("city", "dusk", "^🏢 🧑 👨", [
      "新家在六楼，没有电梯。|xīn jiā zài liù lóu, méi yǒu diàn tī.|The new place was on the sixth floor with no elevator.",
      "@1 @2 我们搬了五个小时，累坏了。|wǒ men bān le wǔ ge xiǎo shí, lèi huài le.|We carried for five hours and were worn out.",
      "@2 “走，我请你吃火锅！”|“zǒu, wǒ qǐng nǐ chī huǒ guō!”|“Come on, hotpot's on me!”",
    ], "新家在几楼？|xīn jiā zài jǐ lóu?|Which floor is the new home?", ["六楼|liù lóu|Sixth", "一楼|yī lóu|First", "十楼|shí lóu|Tenth"]),
  ]),
  S("penpal", "The Pen Pal", "笔友", "bǐ yǒu", "✉️", FR, "Intermediate", "Letters between London and Chengdu.", [
    sc("home", "", "^✉️ 👧", [
      "@1 艾米在伦敦，她有一个中国笔友。|ài mǐ zài lún dūn, tā yǒu yí ge zhōng guó bǐ yǒu.|Amy lives in London and has a Chinese pen pal.",
      "@1 笔友叫小月，住在成都。|bǐ yǒu jiào xiǎo yuè, zhù zài chéng dū.|Her pen pal is Xiao Yue, who lives in Chengdu.",
      "@1 她们每个月写一封信。|tā men měi ge yuè xiě yì fēng xìn.|They write a letter every month.",
    ], "小月住在哪里？|xiǎo yuè zhù zài nǎ lǐ?|Where does Xiao Yue live?", ["成都|chéng dū|Chengdu", "伦敦|lún dūn|London", "北京|běi jīng|Beijing"]),
    sc("city", "sun", "^✈️ 👧 👩", [
      "三年以后，艾米去了成都。|sān nián yǐ hòu, ài mǐ qù le chéng dū.|Three years later, Amy went to Chengdu.",
      "@1 @2 >1:45 >2:55 两个人在机场第一次见面。|liǎng ge rén zài jī chǎng dì yī cì jiàn miàn.|The two met for the first time at the airport.",
      "@2 “你的中文说得真好！”|“nǐ de zhōng wén shuō de zhēn hǎo!”|“Your Chinese is so good!”",
    ], "她们在哪里第一次见面？|tā men zài nǎ lǐ dì yī cì jiàn miàn?|Where did they first meet?", ["机场|jī chǎng|The airport", "学校|xué xiào|A school", "饭馆|fàn guǎn|A restaurant"]),
  ]),
  S("greatwall", "The Great Wall", "长城", "cháng chéng", "🧱", T, "Beginner", "“Not a true hero until you reach the Great Wall.”", [
    sc("mountain", "sun clouds", "^⛰️ ^🧱 🧑 👩", [
      "@2 @3 我们去爬长城。|wǒ men qù pá cháng chéng.|We went to climb the Great Wall.",
      "长城很长很长，有几千公里。|cháng chéng hěn cháng hěn cháng, yǒu jǐ qiān gōng lǐ.|The Wall is very, very long — thousands of kilometres.",
      "@3 “不到长城非好汉！”|“bú dào cháng chéng fēi hǎo hàn!”|“You're not a hero until you reach the Great Wall!”",
    ], "长城有多长？|cháng chéng yǒu duō cháng?|How long is the Great Wall?", ["几千公里|jǐ qiān gōng lǐ|Thousands of km", "十公里|shí gōng lǐ|Ten km", "一百米|yì bǎi mǐ|100 m"]),
    sc("mountain", "sun", "^⛰️ ^🧱 🧑 👩", [
      "@2 >2:70 >3:80 我们爬了两个小时，终于到了最高的地方。|wǒ men pá le liǎng ge xiǎo shí, zhōng yú dào le zuì gāo de dì fang.|We climbed two hours to the highest point.",
      "风景太美了！|fēng jǐng tài měi le!|The view was stunning!",
      "@2 “现在我们是好汉了！”|“xiàn zài wǒ men shì hǎo hàn le!”|“Now we're heroes!”",
    ], "他们爬了多久？|tā men pá le duō jiǔ?|How long did they climb?", ["两个小时|liǎng ge xiǎo shí|Two hours", "十分钟|shí fēn zhōng|Ten minutes", "一天|yì tiān|A day"]),
  ]),
  S("shanghai", "A Night in Shanghai", "上海的夜晚", "shàng hǎi de yè wǎn", "🌃", T, "Intermediate", "The Bund lights up.", [
    sc("city", "", "^🏙️ 👩 👨", [
      "@1 @2 他们晚上去外滩散步。|tā men wǎn shang qù wài tān sàn bù.|In the evening they strolled along the Bund.",
      "@1 “你看，那是东方明珠！”|“nǐ kàn, nà shì dōng fāng míng zhū!”|“Look, that's the Oriental Pearl Tower!”",
      "@2 河边有很多人在拍照。|hé biān yǒu hěn duō rén zài pāi zhào.|Lots of people were taking photos by the river.",
    ], "他们在哪里散步？|tā men zài nǎ lǐ sàn bù?|Where did they walk?", ["外滩|wài tān|The Bund", "长城|cháng chéng|The Great Wall", "西湖|xī hú|West Lake"]),
    sc("night", "stars", "^🌃 👩 👨", [
      "十点，所有的灯都亮了。|shí diǎn, suǒ yǒu de dēng dōu liàng le.|At ten, all the lights came on.",
      "@1 “上海的夜景真漂亮！”|“shàng hǎi de yè jǐng zhēn piào liang!”|“Shanghai at night is beautiful!”",
      "@2 “下次我们坐船看吧。”|“xià cì wǒ men zuò chuán kàn ba.”|“Next time let's see it by boat.”",
    ], "下次他们想怎么看夜景？|xià cì tā men xiǎng zěn me kàn yè jǐng?|How do they want to see it next time?", ["坐船|zuò chuán|By boat", "坐飞机|zuò fēi jī|By plane", "走路|zǒu lù|On foot"]),
  ]),
  S("westlake", "West Lake", "西湖", "xī hú", "🛶", T, "Intermediate", "Rain makes the lake even more beautiful.", [
    sc("river", "clouds", "^🛶 👩 👴", [
      "@1 莉莉来到杭州的西湖。|lì li lái dào háng zhōu de xī hú.|Lily came to West Lake in Hangzhou.",
      "@1 她坐上了一条小船。|tā zuò shang le yì tiáo xiǎo chuán.|She got on a little boat.",
      "@2 船夫说：“西湖晴天美，雨天更美。”|chuán fū shuō: “xī hú qíng tiān měi, yǔ tiān gèng měi.”|The boatman said: “West Lake is lovely in sun, lovelier in rain.”",
    ], "西湖在哪个城市？|xī hú zài nǎ ge chéng shì?|Which city is West Lake in?", ["杭州|háng zhōu|Hangzhou", "上海|shàng hǎi|Shanghai", "成都|chéng dū|Chengdu"]),
    sc("rain", "rain", "^🛶 👩 👴", [
      "过了不久，真的下雨了。|guò le bù jiǔ, zhēn de xià yǔ le.|After a while, it really did rain.",
      "湖上都是白白的雾。|hú shang dōu shì bái bái de wù.|White mist covered the lake.",
      "@1 “像一幅中国画！”|“xiàng yì fú zhōng guó huà!”|“Like a Chinese painting!”",
    ], "莉莉觉得西湖像什么？|lì li jué de xī hú xiàng shén me?|What does Lily think the lake looks like?", ["一幅中国画|yì fú zhōng guó huà|A Chinese painting", "一个大海|yí ge dà hǎi|A sea", "一张照片|yì zhāng zhào piàn|A photo"]),
  ]),
  S("train", "The High-Speed Train", "高铁", "gāo tiě", "🚄", T, "Beginner", "Beijing to Shanghai in under five hours.", [
    sc("city", "sun", "^🚄 🧑 👩‍💼", [
      "@1 我第一次坐高铁，从北京去上海。|wǒ dì yī cì zuò gāo tiě, cóng běi jīng qù shàng hǎi.|My first high-speed train ride, Beijing to Shanghai.",
      "@2 “您的座位是八号车厢，十二号。”|“nín de zuò wèi shì bā hào chē xiāng, shí èr hào.”|“Your seat is carriage eight, seat 12.”",
      "@1 车开得又快又稳。|chē kāi de yòu kuài yòu wěn.|The train was fast and smooth.",
    ], "他从哪里去哪里？|tā cóng nǎ lǐ qù nǎ lǐ?|Where is he travelling?", ["从北京去上海|cóng běi jīng qù shàng hǎi|Beijing to Shanghai", "从上海去北京|cóng shàng hǎi qù běi jīng|Shanghai to Beijing", "从成都去杭州|cóng chéng dū qù háng zhōu|Chengdu to Hangzhou"]),
    sc("meadow", "sun clouds", "^🚄 🧑", [
      "窗外是绿绿的田野。|chuāng wài shì lǜ lǜ de tián yě.|Outside the window were green fields.",
      "@1 我把一杯水放在桌子上，一点也没洒。|wǒ bǎ yì bēi shuǐ fàng zài zhuō zi shang, yì diǎn yě méi sǎ.|I put a cup of water on the table and not a drop spilled.",
      "不到五个小时，就到上海了！|bú dào wǔ ge xiǎo shí, jiù dào shàng hǎi le!|In under five hours, we were in Shanghai!",
    ], "坐了多长时间？|zuò le duō cháng shí jiān?|How long was the ride?", ["不到五个小时|bú dào wǔ ge xiǎo shí|Under five hours", "两天|liǎng tiān|Two days", "一个小时|yí ge xiǎo shí|One hour"]),
  ]),
  S("airport", "The Lost Suitcase", "行李丢了", "xíng li diū le", "🧳", T, "Intermediate", "Arriving without your bag.", [
    sc("city", "", "^✈️ 👨 👩‍💼", [
      "@1 飞机到了，可是马克的行李没有出来。|fēi jī dào le, kě shì mǎ kè de xíng li méi yǒu chū lái.|The plane landed, but Mark's bag didn't come out.",
      "@1 “你好，我的箱子不见了。”|“nǐ hǎo, wǒ de xiāng zi bú jiàn le.”|“Hello, my suitcase is missing.”",
      "@2 “请问您的箱子是什么颜色的？”|“qǐng wèn nín de xiāng zi shì shén me yán sè de?”|“What colour is your suitcase?”",
    ], "什么没有出来？|shén me méi yǒu chū lái?|What didn't come out?", ["行李|xíng li|His luggage", "飞机|fēi jī|The plane", "护照|hù zhào|His passport"]),
    sc("city", "", "^🧳 👨 👩‍💼", [
      "@1 “蓝色的，很大，上面有一只熊猫。”|“lán sè de, hěn dà, shàng miàn yǒu yì zhī xióng māo.”|“Blue, big, with a panda on it.”",
      "@2 “找到了！它去了广州。明天给您送到酒店。”|“zhǎo dào le! tā qù le guǎng zhōu. míng tiān gěi nín sòng dào jiǔ diàn.”|“Found it! It went to Guangzhou. We'll deliver it to your hotel tomorrow.”",
      "@1 “我的箱子比我还会旅行！”|“wǒ de xiāng zi bǐ wǒ hái huì lǚ xíng!”|“My suitcase travels better than I do!”",
    ], "箱子是什么颜色的？|xiāng zi shì shén me yán sè de?|What colour is the suitcase?", ["蓝色|lán sè|Blue", "红色|hóng sè|Red", "黑色|hēi sè|Black"]),
  ]),
  S("huangshan", "Sunrise on the Mountain", "山上看日出", "shān shang kàn rì chū", "🌄", T, "Intermediate", "Climbing in the dark for one perfect moment.", [
    sc("night", "stars", "^⛰️ 🧑 👩", [
      "早上四点，我们开始爬黄山。|zǎo shang sì diǎn, wǒ men kāi shǐ pá huáng shān.|At four a.m. we started climbing Huangshan.",
      "@2 “好冷啊，我好困。”|“hǎo lěng a, wǒ hǎo kùn.”|“So cold, so sleepy.”",
      "@1 “加油！快到山顶了！”|“jiā yóu! kuài dào shān dǐng le!”|“Keep going! We're nearly at the top!”",
    ], "他们几点开始爬山？|tā men jǐ diǎn kāi shǐ pá shān?|What time did they start?", ["四点|sì diǎn|Four o'clock", "八点|bā diǎn|Eight o'clock", "十点|shí diǎn|Ten o'clock"]),
    sc("mountain", "sun clouds", "^🌄 🧑 👩", [
      "太阳慢慢地出来了。|tài yáng màn màn de chū lái le.|The sun slowly rose.",
      "山下是一片云海。|shān xià shì yí piàn yún hǎi.|Below was a sea of clouds.",
      "@1 @2 “太美了！值得！”|“tài měi le! zhí de!”|“So beautiful! Worth it!”",
    ], "山下是什么？|shān xià shì shén me?|What was below the mountain?", ["云海|yún hǎi|A sea of clouds", "大海|dà hǎi|The sea", "城市|chéng shì|A city"]),
  ]),
  S("seaside", "A Day at the Beach", "海边的一天", "hǎi biān de yì tiān", "🏖️", T, "Beginner", "Sandcastles and a big wave.", [
    sc("beach", "sun", "^🏖️ 👧 👦", [
      "@1 @2 我们在海边堆沙堡。|wǒ men zài hǎi biān duī shā bǎo.|We built a sandcastle at the beach.",
      "@1 沙堡又高又漂亮。|shā bǎo yòu gāo yòu piào liang.|The sandcastle was tall and beautiful.",
      "@2 “这是我们的宫殿！”|“zhè shì wǒ men de gōng diàn!”|“This is our palace!”",
    ], "他们在做什么？|tā men zài zuò shén me?|What are they doing?", ["堆沙堡|duī shā bǎo|Building a sandcastle", "游泳|yóu yǒng|Swimming", "吃饭|chī fàn|Eating"]),
    sc("beach", "sun", "^🌊 👧 👦", [
      "突然，一个大浪打过来。|tū rán, yí ge dà làng dǎ guò lái.|Suddenly, a big wave crashed in.",
      "沙堡没有了！|shā bǎo méi yǒu le!|The sandcastle was gone!",
      "@1 @2 他们笑着说：“再做一个更大的！”|tā men xiào zhe shuō: “zài zuò yí ge gèng dà de!”|They laughed: “Let's build a bigger one!”",
    ], "沙堡怎么了？|shā bǎo zěn me le?|What happened to the sandcastle?", ["被浪冲走了|bèi làng chōng zǒu le|The wave washed it away", "被狗踩了|bèi gǒu cǎi le|A dog stepped on it", "变大了|biàn dà le|It grew"]),
  ]),
  S("hotel", "The Hotel Room", "酒店", "jiǔ diàn", "🏨", T, "Intermediate", "Checking in — and a view to remember.", [
    sc("shop", "", "^🏨 👨 👩‍💼", [
      "@1 “你好，我预订了一个房间，我姓张。”|“nǐ hǎo, wǒ yù dìng le yí ge fáng jiān, wǒ xìng zhāng.”|“Hello, I booked a room. My surname is Zhang.”",
      "@2 “请给我看一下您的护照。”|“qǐng gěi wǒ kàn yí xià nín de hù zhào.”|“May I see your passport, please?”",
      "@2 “您的房间是一八零八，早饭七点开始。”|“nín de fáng jiān shì yāo bā líng bā, zǎo fàn qī diǎn kāi shǐ.”|“Your room is 1808. Breakfast starts at seven.”",
    ], "早饭几点开始？|zǎo fàn jǐ diǎn kāi shǐ?|When does breakfast start?", ["七点|qī diǎn|Seven", "九点|jiǔ diǎn|Nine", "六点|liù diǎn|Six"]),
    sc("night", "stars moon", "^🏙️ 👨", [
      "@1 他打开房间的窗帘。|tā dǎ kāi fáng jiān de chuāng lián.|He opened the curtains.",
      "外面是整个城市的灯光。|wài miàn shì zhěng ge chéng shì de dēng guāng.|Outside were the lights of the whole city.",
      "@1 “这个房间太棒了！”|“zhè ge fáng jiān tài bàng le!”|“This room is amazing!”",
    ], "他住在哪个房间？|tā zhù zài nǎ ge fáng jiān?|Which room is he in?", ["一八零八|yāo bā líng bā|1808", "八零八|bā líng bā|808", "一零一|yāo líng yāo|101"]),
  ]),
];
