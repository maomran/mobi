// Everyday life.
import { S, sc } from "./stories";

const D = "Daily life";

export const STORIES_3 = [
  S("late", "Late Again!", "又迟到了", "yòu chí dào le", "⏰", D, "Beginner", "Xiao Ming's alarm didn't ring.", [
    sc("home", "", "^⏰ 🧑 👩", [
      "@1 小明睡得很香。|xiǎo míng shuì de hěn xiāng.|Xiao Ming was sound asleep.",
      "@2 妈妈说：“快起床！已经八点了！”|mā ma shuō: “kuài qǐ chuáng! yǐ jīng bā diǎn le!”|Mom said: “Get up! It's already eight!”",
      "@1 “什么？我的闹钟没响！”|“shén me? wǒ de nào zhōng méi xiǎng!”|“What? My alarm didn't go off!”",
    ], "现在几点？|xiàn zài jǐ diǎn?|What time is it?", ["八点|bā diǎn|Eight o'clock", "六点|liù diǎn|Six o'clock", "十二点|shí èr diǎn|Twelve o'clock"]),
    sc("city", "sun", "🧑 🚌", [
      "@0 >0:60 他没吃早饭就跑出去了。|tā méi chī zǎo fàn jiù pǎo chū qù le.|He ran out without breakfast.",
      "@1 >1:110 公交车刚刚开走了。|gōng jiāo chē gāng gāng kāi zǒu le.|The bus had just left.",
      "@0 “唉，今天又要迟到了！”|“ài, jīn tiān yòu yào chí dào le!”|“Sigh, I'm going to be late again!”",
    ], "小明吃早饭了吗？|xiǎo míng chī zǎo fàn le ma?|Did Xiao Ming eat breakfast?", ["没吃|méi chī|No", "吃了|chī le|Yes", "吃了两个|chī le liǎng ge|He ate two"]),
  ]),
  S("subway", "First Subway Ride", "第一次坐地铁", "dì yī cì zuò dì tiě", "🚇", D, "Beginner", "Anna navigates the Beijing subway alone.", [
    sc("city", "", "^🚇 👩 👮", [
      "@1 安娜第一次一个人坐地铁。|ān nà dì yī cì yí ge rén zuò dì tiě.|Anna is riding the subway alone for the first time.",
      "@1 她问：“请问，去天安门坐几号线？”|tā wèn: “qǐng wèn, qù tiān ān mén zuò jǐ hào xiàn?”|She asks: “Excuse me, which line goes to Tian'anmen?”",
      "@2 “坐一号线，三站就到。”|“zuò yī hào xiàn, sān zhàn jiù dào.”|“Take Line 1 — just three stops.”",
    ], "去天安门坐几号线？|qù tiān ān mén zuò jǐ hào xiàn?|Which line goes to Tian'anmen?", ["一号线|yī hào xiàn|Line 1", "二号线|èr hào xiàn|Line 2", "十号线|shí hào xiàn|Line 10"]),
    sc("city", "", "^🚇 👩 👴", [
      "地铁上人很多。|dì tiě shang rén hěn duō.|The subway is crowded.",
      "@1 安娜站起来：“爷爷，您坐吧。”|ān nà zhàn qǐ lái: “yé ye, nín zuò ba.”|Anna stands: “Grandpa, please sit.”",
      "@2 “谢谢你，好孩子！”|“xiè xie nǐ, hǎo hái zi!”|“Thank you, kind girl!”",
    ], "安娜把座位给了谁？|ān nà bǎ zuò wèi gěi le shéi?|Who did Anna give her seat to?", ["一位爷爷|yí wèi yé ye|An elderly man", "一个孩子|yí ge hái zi|A child", "她的朋友|tā de péng you|Her friend"]),
  ]),
  S("phone", "The New Phone", "新手机", "xīn shǒu jī", "📱", D, "Beginner", "Grandma learns to video call.", [
    sc("home", "", "^📱 👵 👦", [
      "@1 奶奶买了一个新手机。|nǎi nai mǎi le yí ge xīn shǒu jī.|Grandma bought a new phone.",
      "@1 “我不会用，你教教我吧。”|“wǒ bú huì yòng, nǐ jiāo jiao wǒ ba.”|“I don't know how to use it — teach me.”",
      "@2 孙子说：“很简单，我教您打视频电话。”|sūn zi shuō: “hěn jiǎn dān, wǒ jiāo nín dǎ shì pín diàn huà.”|Her grandson says: “It's easy — I'll show you video calls.”",
    ], "孙子教奶奶做什么？|sūn zi jiāo nǎi nai zuò shén me?|What does the grandson teach her?", ["打视频电话|dǎ shì pín diàn huà|Make video calls", "做饭|zuò fàn|Cook", "开车|kāi chē|Drive"]),
    sc("home", "", "^📱 👵 👦", [
      "@1 奶奶给在美国的女儿打电话。|nǎi nai gěi zài měi guó de nǚ ér dǎ diàn huà.|Grandma calls her daughter in America.",
      "@0 屏幕上出现了女儿的脸。|píng mù shang chū xiàn le nǚ ér de liǎn.|Her daughter's face appears on the screen.",
      "@1 奶奶高兴得哭了。|nǎi nai gāo xìng de kū le.|Grandma cries with joy.",
    ], "奶奶的女儿在哪里？|nǎi nai de nǚ ér zài nǎ lǐ?|Where is Grandma's daughter?", ["美国|měi guó|America", "北京|běi jīng|Beijing", "上海|shàng hǎi|Shanghai"]),
  ]),
  S("supermarket", "At the Supermarket", "去超市", "qù chāo shì", "🛒", D, "Beginner", "A shopping list — and one forgotten item.", [
    sc("shop", "", "^🛒 👩 🧒", [
      "@1 妈妈带着儿子去超市。|mā ma dài zhe ér zi qù chāo shì.|Mom takes her son to the supermarket.",
      "@1 他们买了牛奶、鸡蛋和面包。|tā men mǎi le niú nǎi, jī dàn hé miàn bāo.|They buy milk, eggs and bread.",
      "@2 儿子说：“妈妈，我想买巧克力！”|ér zi shuō: “mā ma, wǒ xiǎng mǎi qiǎo kè lì!”|The son says: “Mom, I want chocolate!”",
    ], "他们买了什么？|tā men mǎi le shén me?|What did they buy?", ["牛奶、鸡蛋和面包|niú nǎi, jī dàn hé miàn bāo|Milk, eggs and bread", "米和面条|mǐ hé miàn tiáo|Rice and noodles", "水果|shuǐ guǒ|Fruit"]),
    sc("home", "", "👩 🧒 👨", [
      "@2 回到家，爸爸问：“我的啤酒呢？”|huí dào jiā, bà ba wèn: “wǒ de pí jiǔ ne?”|Back home, Dad asks: “Where's my beer?”",
      "@0 “哎呀，忘了！”|“āi yā, wàng le!”|“Oops, forgot!”",
      "@1 儿子笑着说：“可是巧克力没有忘！”|ér zi xiào zhe shuō: “kě shì qiǎo kè lì méi yǒu wàng!”|The son laughs: “But we didn't forget the chocolate!”",
    ], "他们忘了买什么？|tā men wàng le mǎi shén me?|What did they forget?", ["啤酒|pí jiǔ|Beer", "巧克力|qiǎo kè lì|Chocolate", "牛奶|niú nǎi|Milk"]),
  ]),
  S("snowday", "The First Snow", "下雪了", "xià xuě le", "⛄", D, "Beginner", "Waking up to a white world.", [
    sc("snow", "snow", "^🏠 👧 👦", [
      "早上，外面全白了。|zǎo shang, wài miàn quán bái le.|In the morning, everything outside was white.",
      "@1 “下雪了！下雪了！”|“xià xuě le! xià xuě le!”|“It's snowing! It's snowing!”",
      "@2 >1:40 >2:60 孩子们穿上大衣，跑了出去。|hái zi men chuān shang dà yī, pǎo le chū qù.|The children put on coats and ran outside.",
    ], "外面怎么了？|wài miàn zěn me le?|What happened outside?", ["下雪了|xià xuě le|It snowed", "下雨了|xià yǔ le|It rained", "天黑了|tiān hēi le|It got dark"]),
    sc("snow", "snow", "^⛄ 👧 👦", [
      "@1 @2 他们一起堆了一个雪人。|tā men yì qǐ duī le yí ge xuě rén.|They built a snowman together.",
      "@1 雪人有红色的鼻子和黑色的眼睛。|xuě rén yǒu hóng sè de bí zi hé hēi sè de yǎn jing.|The snowman had a red nose and black eyes.",
      "@2 “真冷啊，可是真好玩！”|“zhēn lěng a, kě shì zhēn hǎo wán!”|“So cold — but so much fun!”",
    ], "雪人的鼻子是什么颜色？|xuě rén de bí zi shì shén me yán sè?|What colour is the snowman's nose?", ["红色|hóng sè|Red", "黑色|hēi sè|Black", "白色|bái sè|White"]),
  ]),
  S("keys", "The Lost Keys", "钥匙不见了", "yào shi bú jiàn le", "🔑", D, "Beginner", "Where could they be?", [
    sc("city", "dusk", "^🚪 🧑", [
      "@1 李先生下班回家。|lǐ xiān sheng xià bān huí jiā.|Mr. Li comes home from work.",
      "@1 他找钥匙，可是钥匙不见了！|tā zhǎo yào shi, kě shì yào shi bú jiàn le!|He looks for his keys, but they're gone!",
      "@1 包里没有，口袋里也没有。|bāo lǐ méi yǒu, kǒu dai lǐ yě méi yǒu.|Not in his bag, not in his pocket.",
    ], "什么不见了？|shén me bú jiàn le?|What is missing?", ["钥匙|yào shi|His keys", "手机|shǒu jī|His phone", "钱包|qián bāo|His wallet"]),
    sc("city", "", "^🚪 🧑 👩", [
      "@2 >2:60 邻居王阿姨走过来。|lín jū wáng ā yí zǒu guò lái.|His neighbour Auntie Wang walks over.",
      "@2 “李先生，你的钥匙还在门上呢！”|“lǐ xiān sheng, nǐ de yào shi hái zài mén shang ne!”|“Mr. Li, your keys are still in the door!”",
      "@1 他不好意思地笑了。|tā bù hǎo yì si de xiào le.|He smiled sheepishly.",
    ], "钥匙在哪里？|yào shi zài nǎ lǐ?|Where were the keys?", ["在门上|zài mén shang|In the door", "在车里|zài chē lǐ|In the car", "在办公室|zài bàn gōng shì|At the office"]),
  ]),
  S("moving", "Moving House", "搬家", "bān jiā", "📦", D, "Beginner", "A new home and a new neighbour.", [
    sc("city", "sun", "^📦 ^🚚 👨 👩", [
      "@2 今天我们搬家了。|jīn tiān wǒ men bān jiā le.|Today we moved house.",
      "@2 @3 东西太多了，我们搬了一整天。|dōng xi tài duō le, wǒ men bān le yì zhěng tiān.|We had so much stuff we moved all day.",
      "@3 “累死了！”|“lèi sǐ le!”|“I'm exhausted!”",
    ], "他们搬了多久？|tā men bān le duō jiǔ?|How long did they move for?", ["一整天|yì zhěng tiān|All day", "一个小时|yí ge xiǎo shí|One hour", "一个月|yí ge yuè|One month"]),
    sc("home", "", "^🏠 👨 👩 👵", [
      "@3 >3:70 有人敲门，是新邻居。|yǒu rén qiāo mén, shì xīn lín jū.|Someone knocks — it's the new neighbour.",
      "@3 “欢迎！这是我做的包子。”|“huān yíng! zhè shì wǒ zuò de bāo zi.”|“Welcome! Here are some buns I made.”",
      "@2 “太谢谢您了！”|“tài xiè xie nín le!”|“Thank you so much!”",
    ], "邻居送了什么？|lín jū sòng le shén me?|What did the neighbour bring?", ["包子|bāo zi|Steamed buns", "花|huā|Flowers", "水果|shuǐ guǒ|Fruit"]),
  ]),
  S("dumplings", "Making Dumplings", "包饺子", "bāo jiǎo zi", "🥟", D, "Beginner", "A messy, happy afternoon in the kitchen.", [
    sc("home", "steam", "^🥟 👵 👧", [
      "@1 奶奶教我包饺子。|nǎi nai jiāo wǒ bāo jiǎo zi.|Grandma is teaching me to make dumplings.",
      "@1 “先放一点肉，再这样包起来。”|“xiān fàng yì diǎn ròu, zài zhè yàng bāo qǐ lái.”|“First add a little meat, then fold it like this.”",
      "@2 我包的饺子都破了。|wǒ bāo de jiǎo zi dōu pò le.|All my dumplings burst.",
    ], "谁教我包饺子？|shéi jiāo wǒ bāo jiǎo zi?|Who is teaching me?", ["奶奶|nǎi nai|Grandma", "妈妈|mā ma|Mom", "老师|lǎo shī|A teacher"]),
    sc("home", "steam", "^🥟 👵 👧", [
      "@1 奶奶说：“别着急，多包几个就好了。”|nǎi nai shuō: “bié zháo jí, duō bāo jǐ ge jiù hǎo le.”|Grandma says: “Don't worry — practise a few more.”",
      "@2 最后我包了一个很漂亮的饺子！|zuì hòu wǒ bāo le yí ge hěn piào liang de jiǎo zi!|Finally I made a beautiful dumpling!",
      "我们一起吃了五十个饺子。|wǒ men yì qǐ chī le wǔ shí ge jiǎo zi.|Together we ate fifty dumplings.",
    ], "他们吃了多少饺子？|tā men chī le duō shao jiǎo zi?|How many dumplings did they eat?", ["五十个|wǔ shí ge|Fifty", "五个|wǔ ge|Five", "十个|shí ge|Ten"]),
  ]),
  S("movie", "Movie Night", "看电影", "kàn diàn yǐng", "🎬", D, "Beginner", "Two friends can't agree on a film.", [
    sc("city", "", "^🎬 👦 👧", [
      "@1 周末，大卫和小红去看电影。|zhōu mò, dà wèi hé xiǎo hóng qù kàn diàn yǐng.|At the weekend, David and Xiao Hong go to the cinema.",
      "@1 大卫想看动作片。|dà wèi xiǎng kàn dòng zuò piàn.|David wants an action film.",
      "@2 小红想看爱情片。|xiǎo hóng xiǎng kàn ài qíng piàn.|Xiao Hong wants a romance.",
    ], "大卫想看什么电影？|dà wèi xiǎng kàn shén me diàn yǐng?|What film does David want?", ["动作片|dòng zuò piàn|An action film", "爱情片|ài qíng piàn|A romance", "动画片|dòng huà piàn|A cartoon"]),
    sc("night", "stars", "^🍿 👦 👧", [
      "@1 最后他们看了一个动画片。|zuì hòu tā men kàn le yí ge dòng huà piàn.|In the end they watched a cartoon.",
      "@2 电影非常好笑。|diàn yǐng fēi cháng hǎo xiào.|The movie was hilarious.",
      "@1 @2 两个人都笑得停不下来。|liǎng ge rén dōu xiào de tíng bú xià lái.|They both couldn't stop laughing.",
    ], "电影怎么样？|diàn yǐng zěn me yàng?|How was the movie?", ["非常好笑|fēi cháng hǎo xiào|Very funny", "很可怕|hěn kě pà|Scary", "很无聊|hěn wú liáo|Boring"]),
  ]),
  S("cleaning", "Cleaning Day", "打扫房间", "dǎ sǎo fáng jiān", "🧹", D, "Beginner", "A messy room hides a surprise.", [
    sc("home", "", "^🧹 👩 👦", [
      "@1 妈妈说：“你的房间太乱了！”|mā ma shuō: “nǐ de fáng jiān tài luàn le!”|Mom says: “Your room is such a mess!”",
      "@2 “好吧，我现在就打扫。”|“hǎo ba, wǒ xiàn zài jiù dǎ sǎo.”|“Okay, I'll clean it now.”",
      "@2 他把衣服放好，把书放回书架上。|tā bǎ yī fu fàng hǎo, bǎ shū fàng huí shū jià shàng.|He puts away his clothes and returns books to the shelf.",
    ], "妈妈说房间怎么样？|mā ma shuō fáng jiān zěn me yàng?|What does Mom say about the room?", ["太乱了|tài luàn le|Too messy", "太小了|tài xiǎo le|Too small", "很干净|hěn gān jìng|Very clean"]),
    sc("home", "", "^🧸 👦 👩", [
      "@1 在床下面，他找到了一个旧玩具熊。|zài chuáng xià miàn, tā zhǎo dào le yí ge jiù wán jù xióng.|Under the bed, he finds an old teddy bear.",
      "@1 “这是我小时候最喜欢的！”|“zhè shì wǒ xiǎo shí hou zuì xǐ huan de!”|“This was my favourite when I was little!”",
      "@2 房间干净了，妈妈很满意。|fáng jiān gān jìng le, mā ma hěn mǎn yì.|The room is clean and Mom is pleased.",
    ], "他在床下找到了什么？|tā zài chuáng xià zhǎo dào le shén me?|What was under the bed?", ["玩具熊|wán jù xióng|A teddy bear", "钱|qián|Money", "一只猫|yì zhī māo|A cat"]),
  ]),
  S("blackout", "The Power Cut", "停电了", "tíng diàn le", "🕯️", D, "Beginner", "When the lights go out, the family talks.", [
    sc("night", "stars", "^🕯️ 👨 👩 👧", [
      "晚上，家里突然停电了。|wǎn shang, jiā lǐ tū rán tíng diàn le.|In the evening, the power suddenly went out.",
      "@3 “我看不见了！”|“wǒ kàn bú jiàn le!”|“I can't see!”",
      "@1 爸爸点了一支蜡烛。|bà ba diǎn le yì zhī là zhú.|Dad lit a candle.",
    ], "爸爸点了什么？|bà ba diǎn le shén me?|What did Dad light?", ["蜡烛|là zhú|A candle", "电灯|diàn dēng|A lamp", "火锅|huǒ guō|A hotpot"]),
    sc("night", "moon stars", "^🕯️ 👨 👩 👧", [
      "没有电视，也没有手机。|méi yǒu diàn shì, yě méi yǒu shǒu jī.|No TV, no phones.",
      "@2 妈妈给大家讲她小时候的故事。|mā ma gěi dà jiā jiǎng tā xiǎo shí hou de gù shi.|Mom told stories from her childhood.",
      "@3 “停电真好！”|“tíng diàn zhēn hǎo!”|“Power cuts are great!”",
    ], "妈妈做了什么？|mā ma zuò le shén me?|What did Mom do?", ["讲故事|jiǎng gù shi|Told stories", "做饭|zuò fàn|Cooked", "睡觉|shuì jiào|Went to sleep"]),
  ]),
  S("breakfast", "Breakfast on the Street", "街边早餐", "jiē biān zǎo cān", "🥢", D, "Beginner", "Soy milk and fried dough sticks before work.", [
    sc("city", "sun steam", "^🥢 🧑 👨‍🍳", [
      "@1 早上七点，小张去买早餐。|zǎo shang qī diǎn, xiǎo zhāng qù mǎi zǎo cān.|At seven, Xiao Zhang goes to buy breakfast.",
      "@1 “老板，一杯豆浆，两根油条。”|“lǎo bǎn, yì bēi dòu jiāng, liǎng gēn yóu tiáo.”|“Boss, a soy milk and two fried dough sticks.”",
      "@2 “好嘞！一共五块。”|“hǎo lei! yí gòng wǔ kuài.”|“Coming up! Five yuan.”",
    ], "小张买了几根油条？|xiǎo zhāng mǎi le jǐ gēn yóu tiáo?|How many dough sticks did he buy?", ["两根|liǎng gēn|Two", "一根|yì gēn|One", "五根|wǔ gēn|Five"]),
    sc("city", "sun", "🧑 🐕", [
      "@0 他一边走一边吃。|tā yì biān zǒu yì biān chī.|He eats as he walks.",
      "@1 >1:40 一只小狗跟着他。|yì zhī xiǎo gǒu gēn zhe tā.|A little dog follows him.",
      "@0 他给了小狗一点油条。|tā gěi le xiǎo gǒu yì diǎn yóu tiáo.|He gives the dog a bit of his breakfast.",
    ], "谁跟着小张？|shéi gēn zhe xiǎo zhāng?|Who follows Xiao Zhang?", ["一只小狗|yì zhī xiǎo gǒu|A little dog", "一只猫|yì zhī māo|A cat", "他的老板|tā de lǎo bǎn|His boss"]),
  ]),
  S("flowers", "Growing Flowers", "养花", "yǎng huā", "🌻", D, "Beginner", "A seed, some patience and a little water.", [
    sc("home", "sun", "^🪴 👧 👴", [
      "@2 爷爷给了我一颗种子。|yé ye gěi le wǒ yì kē zhǒng zi.|Grandpa gave me a seed.",
      "@1 我把它种在花盆里。|wǒ bǎ tā zhòng zài huā pén lǐ.|I planted it in a pot.",
      "@1 我每天给它浇水。|wǒ měi tiān gěi tā jiāo shuǐ.|I watered it every day.",
    ], "爷爷给了我什么？|yé ye gěi le wǒ shén me?|What did Grandpa give me?", ["一颗种子|yì kē zhǒng zi|A seed", "一朵花|yì duǒ huā|A flower", "一个花盆|yí ge huā pén|A pot"]),
    sc("sunny", "sun petals", "^🌻 👧 👴", [
      "一个月以后，它长出了绿叶。|yí ge yuè yǐ hòu, tā zhǎng chū le lǜ yè.|A month later, it grew green leaves.",
      "@0 夏天，它开了一朵大大的向日葵！|xià tiān, tā kāi le yì duǒ dà dà de xiàng rì kuí!|In summer, it bloomed into a big sunflower!",
      "@2 爷爷说：“你照顾得真好。”|yé ye shuō: “nǐ zhào gù de zhēn hǎo.”|Grandpa said: “You took great care of it.”",
    ], "开了什么花？|kāi le shén me huā?|What flower bloomed?", ["向日葵|xiàng rì kuí|A sunflower", "玫瑰|méi gui|A rose", "荷花|hé huā|A lotus"]),
  ]),
  S("traffic", "Stuck in Traffic", "堵车", "dǔ chē", "🚗", D, "Intermediate", "A taxi ride that takes forever — so they walk.", [
    sc("city", "", "🚗 🚕 🚙", [
      "下班的时候，路上堵车了。|xià bān de shí hou, lù shang dǔ chē le.|At rush hour the road was jammed.",
      "车一动也不动。|chē yí dòng yě bú dòng.|The cars didn't move at all.",
      "@1 司机说：“这样下去，一个小时也到不了。”|sī jī shuō: “zhè yàng xià qù, yí ge xiǎo shí yě dào bù liǎo.”|The driver said: “At this rate, we won't arrive within an hour.”",
    ], "路上怎么了？|lù shang zěn me le?|What's happening on the road?", ["堵车了|dǔ chē le|A traffic jam", "下雪了|xià xuě le|It's snowing", "没有车|méi yǒu chē|No cars"]),
    sc("city", "dusk", "🧑 🚕", [
      "@0 >0:30 小王下了车，走路去。|xiǎo wáng xià le chē, zǒu lù qù.|Xiao Wang got out and walked.",
      "@0 二十分钟后，他到了饭馆。|èr shí fēn zhōng hòu, tā dào le fàn guǎn.|Twenty minutes later he reached the restaurant.",
      "@1 出租车还在路上呢！|chū zū chē hái zài lù shang ne!|The taxi was still stuck on the road!",
    ], "小王怎么去饭馆的？|xiǎo wáng zěn me qù fàn guǎn de?|How did Xiao Wang get there?", ["走路|zǒu lù|He walked", "坐出租车|zuò chū zū chē|By taxi", "坐地铁|zuò dì tiě|By subway"]),
  ]),
  S("veggies", "At the Vegetable Market", "买菜", "mǎi cài", "🥬", D, "Beginner", "Grandpa is an expert at choosing vegetables.", [
    sc("shop", "", "^🥬 👴 👨‍🌾 🧒", [
      "@1 爷爷带孙子去菜市场。|yé ye dài sūn zi qù cài shì chǎng.|Grandpa takes his grandson to the vegetable market.",
      "@1 “西红柿怎么卖？”|“xī hóng shì zěn me mài?”|“How much are the tomatoes?”",
      "@2 “三块钱一斤。”|“sān kuài qián yì jīn.”|“Three yuan a jin.”",
    ], "西红柿多少钱一斤？|xī hóng shì duō shao qián yì jīn?|How much are tomatoes per jin?", ["三块|sān kuài|Three yuan", "十块|shí kuài|Ten yuan", "一块|yí kuài|One yuan"]),
    sc("shop", "", "^🍅 👴 🧒", [
      "@1 爷爷说：“红的、软一点的最好吃。”|yé ye shuō: “hóng de, ruǎn yì diǎn de zuì hǎo chī.”|Grandpa says: “Red, slightly soft ones taste best.”",
      "@2 孙子选了五个西红柿。|sūn zi xuǎn le wǔ ge xī hóng shì.|His grandson picked five tomatoes.",
      "@1 “不错，你学会了！”|“bú cuò, nǐ xué huì le!”|“Well done, you've learned!”",
    ], "什么样的西红柿最好吃？|shén me yàng de xī hóng shì zuì hǎo chī?|Which tomatoes taste best?", ["红的、软一点的|hóng de, ruǎn yì diǎn de|Red, slightly soft ones", "绿的|lǜ de|Green ones", "大的|dà de|Big ones"]),
  ]),
];
