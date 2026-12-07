// Food, work and city life, sports and hobbies.
import { S, sc } from "./stories";

const FO = "Food";
const W = "Work & city";
const H = "Sports & hobbies";

export const STORIES_6 = [
  S("roastduck", "Peking Roast Duck", "北京烤鸭", "běi jīng kǎo yā", "🦆", FO, "Intermediate", "How do you eat it? Wrap it!", [
    sc("shop", "steam", "^🦆 🧑 👨‍🍳", [
      "@1 汤姆第一次吃北京烤鸭。|tāng mǔ dì yī cì chī běi jīng kǎo yā.|Tom is eating Peking duck for the first time.",
      "@2 厨师在桌子旁边把鸭子切成片。|chú shī zài zhuō zi páng biān bǎ yā zi qiē chéng piàn.|The chef slices the duck beside the table.",
      "@1 “这个怎么吃？”|“zhè ge zěn me chī?”|“How do I eat this?”",
    ], "谁切鸭子？|shéi qiē yā zi?|Who slices the duck?", ["厨师|chú shī|The chef", "汤姆|tāng mǔ|Tom", "服务员|fú wù yuán|The waiter"]),
    sc("shop", "steam", "^🥢 🧑 👨‍🍳", [
      "@2 “先拿一张饼，放上鸭肉、葱和酱。”|“xiān ná yì zhāng bǐng, fàng shang yā ròu, cōng hé jiàng.”|“Take a pancake, add duck, scallion and sauce.”",
      "@2 “然后卷起来就可以吃了。”|“rán hòu juǎn qǐ lái jiù kě yǐ chī le.”|“Then roll it up and eat.”",
      "@1 “哇，太好吃了！再来一只！”|“wā, tài hǎo chī le! zài lái yì zhī!”|“Wow, delicious! Another duck please!”",
    ], "饼里放什么？|bǐng lǐ fàng shén me?|What goes in the pancake?", ["鸭肉、葱和酱|yā ròu, cōng hé jiàng|Duck, scallion and sauce", "米饭|mǐ fàn|Rice", "鸡蛋|jī dàn|Egg"]),
  ]),
  S("hotpot", "Spicy Hotpot", "麻辣火锅", "má là huǒ guō", "🌶️", FO, "Beginner", "How spicy can you go?", [
    sc("shop", "steam", "^🍲 👩 🧑", [
      "@1 冬天，朋友们一起去吃火锅。|dōng tiān, péng you men yì qǐ qù chī huǒ guō.|In winter, friends go out for hotpot.",
      "@2 “我要最辣的！”|“wǒ yào zuì là de!”|“I want the spiciest!”",
      "@1 “你确定吗？四川的辣很厉害哦。”|“nǐ què dìng ma? sì chuān de là hěn lì hai o.”|“Are you sure? Sichuan spice is fierce.”",
    ], "他要什么样的火锅？|tā yào shén me yàng de huǒ guō?|What kind of hotpot does he want?", ["最辣的|zuì là de|The spiciest", "不辣的|bú là de|Not spicy", "甜的|tián de|Sweet"]),
    sc("shop", "steam", "^🍲 👩 🧑", [
      "@2 他吃了一口牛肉，脸马上红了。|tā chī le yì kǒu niú ròu, liǎn mǎ shàng hóng le.|He took a bite of beef and his face went red.",
      "@2 “水！水！快给我水！”|“shuǐ! shuǐ! kuài gěi wǒ shuǐ!”|“Water! Water! Quick!”",
      "@1 朋友笑着给了他一杯酸梅汤。|péng you xiào zhe gěi le tā yì bēi suān méi tāng.|His friend laughed and handed him sour plum juice.",
    ], "他吃了以后怎么了？|tā chī le yǐ hòu zěn me le?|What happened after he ate?", ["脸红了|liǎn hóng le|His face went red", "睡着了|shuì zháo le|He fell asleep", "唱歌了|chàng gē le|He sang"]),
  ]),
  S("buns", "The Bun Shop", "包子铺", "bāo zi pù", "🥟", FO, "Beginner", "The best buns in town sell out by eight.", [
    sc("city", "steam sun", "^🥟 👴 👩", [
      "@1 王爷爷的包子铺很有名。|wáng yé ye de bāo zi pù hěn yǒu míng.|Grandpa Wang's bun shop is famous.",
      "每天早上，门口都排着长队。|měi tiān zǎo shang, mén kǒu dōu pái zhe cháng duì.|Every morning there's a long queue at the door.",
      "@2 “我要三个肉包子，两个菜包子。”|“wǒ yào sān ge ròu bāo zi, liǎng ge cài bāo zi.”|“Three meat buns and two veggie buns, please.”",
    ], "她要几个肉包子？|tā yào jǐ ge ròu bāo zi?|How many meat buns does she want?", ["三个|sān ge|Three", "两个|liǎng ge|Two", "五个|wǔ ge|Five"]),
    sc("city", "sun", "^🥟 👴 👩", [
      "@2 “为什么您的包子这么好吃？”|“wèi shén me nín de bāo zi zhè me hǎo chī?”|“Why are your buns so tasty?”",
      "@1 “我做了五十年包子，每天四点起床。”|“wǒ zuò le wǔ shí nián bāo zi, měi tiān sì diǎn qǐ chuáng.”|“I've made buns for fifty years, up at four every day.”",
      "八点，包子就卖完了。|bā diǎn, bāo zi jiù mài wán le.|By eight, they're sold out.",
    ], "王爷爷做了多少年包子？|wáng yé ye zuò le duō shao nián bāo zi?|How long has he made buns?", ["五十年|wǔ shí nián|Fifty years", "五年|wǔ nián|Five years", "十年|shí nián|Ten years"]),
  ]),
  S("tea", "A Cup of Tea", "一杯茶", "yì bēi chá", "🍵", FO, "Intermediate", "Grandpa teaches patience through tea.", [
    sc("home", "steam", "^🍵 👴 👦", [
      "@1 爷爷每天下午都喝茶。|yé ye měi tiān xià wǔ dōu hē chá.|Grandpa drinks tea every afternoon.",
      "@2 “爷爷，喝茶有什么意思？”|“yé ye, hē chá yǒu shén me yì si?”|“Grandpa, what's the point of tea?”",
      "@1 “你坐下，我教你泡茶。”|“nǐ zuò xià, wǒ jiāo nǐ pào chá.”|“Sit down, I'll show you how to brew it.”",
    ], "爷爷什么时候喝茶？|yé ye shén me shí hou hē chá?|When does Grandpa drink tea?", ["每天下午|měi tiān xià wǔ|Every afternoon", "每天早上|měi tiān zǎo shang|Every morning", "晚上|wǎn shang|In the evening"]),
    sc("home", "steam", "^🍵 👴 👦", [
      "@1 “水不能太热，要等一等。”|“shuǐ bù néng tài rè, yào děng yi děng.”|“The water can't be too hot — wait a little.”",
      "@2 孙子喝了一口：“有一点苦，然后很甜。”|sūn zi hē le yì kǒu: “yǒu yì diǎn kǔ, rán hòu hěn tián.”|The grandson sipped: “A bit bitter, then sweet.”",
      "@1 “对，生活也是这样。”|“duì, shēng huó yě shì zhè yàng.”|“Yes — life is like that too.”",
    ], "茶是什么味道？|chá shì shén me wèi dào?|How does the tea taste?", ["先苦后甜|xiān kǔ hòu tián|Bitter, then sweet", "很辣|hěn là|Spicy", "很咸|hěn xián|Salty"]),
  ]),
  S("cake", "Baking a Cake", "做蛋糕", "zuò dàn gāo", "🍰", FO, "Beginner", "A birthday surprise — and too much sugar.", [
    sc("home", "", "^🍰 👧 👦", [
      "@1 @2 姐弟俩想给爸爸做一个生日蛋糕。|jiě dì liǎ xiǎng gěi bà ba zuò yí ge shēng rì dàn gāo.|Sister and brother want to make Dad a birthday cake.",
      "@1 “鸡蛋、面粉、牛奶、糖……”|“jī dàn, miàn fěn, niú nǎi, táng……”|“Eggs, flour, milk, sugar…”",
      "@2 弟弟放了很多很多糖。|dì di fàng le hěn duō hěn duō táng.|Little brother added lots and lots of sugar.",
    ], "他们给谁做蛋糕？|tā men gěi shéi zuò dàn gāo?|Who is the cake for?", ["爸爸|bà ba|Dad", "妈妈|mā ma|Mom", "老师|lǎo shī|The teacher"]),
    sc("home", "lanterns", "^🎂 👧 👦 👨", [
      "@3 爸爸吃了一口，笑了：“好甜啊！”|bà ba chī le yì kǒu, xiào le: “hǎo tián a!”|Dad took a bite and laughed: “So sweet!”",
      "@2 “因为我们爱你！”|“yīn wèi wǒ men ài nǐ!”|“Because we love you!”",
      "@3 “这是我吃过最好的蛋糕。”|“zhè shì wǒ chī guò zuì hǎo de dàn gāo.”|“This is the best cake I've ever had.”",
    ], "蛋糕怎么样？|dàn gāo zěn me yàng?|How was the cake?", ["很甜|hěn tián|Very sweet", "很咸|hěn xián|Very salty", "很辣|hěn là|Very spicy"]),
  ]),
  S("snacks", "The Night Market", "夜市小吃", "yè shì xiǎo chī", "🍢", FO, "Intermediate", "Skewers, stinky tofu and a dare.", [
    sc("night", "lanterns", "^🏮 👨 👩", [
      "@1 @2 晚上，我们去逛夜市。|wǎn shang, wǒ men qù guàng yè shì.|In the evening, we explored the night market.",
      "这里有烤串、煎饼和糖葫芦。|zhè lǐ yǒu kǎo chuàn, jiān bing hé táng hú lu.|There were skewers, crêpes and candied hawthorns.",
      "@2 “你敢吃臭豆腐吗？”|“nǐ gǎn chī chòu dòu fu ma?”|“Dare you try stinky tofu?”",
    ], "夜市里有什么？|yè shì lǐ yǒu shén me?|What is at the night market?", ["烤串和煎饼|kǎo chuàn hé jiān bing|Skewers and crêpes", "电脑|diàn nǎo|Computers", "衣服|yī fu|Clothes"]),
    sc("night", "lanterns", "^🍢 👨 👩", [
      "@1 他闭上眼睛吃了一块。|tā bì shang yǎn jing chī le yí kuài.|He shut his eyes and ate a piece.",
      "@1 “闻起来很臭，可是吃起来很香！”|“wén qǐ lái hěn chòu, kě shì chī qǐ lái hěn xiāng!”|“It smells awful but tastes great!”",
      "@2 “那你再吃一块吧！”|“nà nǐ zài chī yí kuài ba!”|“Then have another piece!”",
    ], "臭豆腐吃起来怎么样？|chòu dòu fu chī qǐ lái zěn me yàng?|How does stinky tofu taste?", ["很香|hěn xiāng|Delicious", "很臭|hěn chòu|Stinky", "很甜|hěn tián|Sweet"]),
  ]),
  S("firstjob", "First Day at Work", "上班第一天", "shàng bān dì yī tiān", "💼", W, "Intermediate", "New desk, new colleagues, too many names.", [
    sc("city", "sun", "^🏢 👩 👨‍💼", [
      "@1 今天是丽丽上班的第一天。|jīn tiān shì lì li shàng bān de dì yī tiān.|Today is Lili's first day at work.",
      "@2 经理说：“欢迎你！这是你的办公桌。”|jīng lǐ shuō: “huān yíng nǐ! zhè shì nǐ de bàn gōng zhuō.”|The manager said: “Welcome! This is your desk.”",
      "@2 “我给你介绍一下同事们。”|“wǒ gěi nǐ jiè shào yí xià tóng shì men.”|“Let me introduce your colleagues.”",
    ], "经理给丽丽介绍谁？|jīng lǐ gěi lì li jiè shào shéi?|Who does the manager introduce?", ["同事们|tóng shì men|Her colleagues", "老师|lǎo shī|Teachers", "家人|jiā rén|Family"]),
    sc("city", "dusk", "^🏢 👩 👩‍💼", [
      "@1 她认识了二十个人，可是一个名字也没记住。|tā rèn shi le èr shí ge rén, kě shì yí ge míng zi yě méi jì zhù.|She met twenty people but couldn't remember a single name.",
      "@2 同事笑着说：“没关系，我们都这样。”|tóng shì xiào zhe shuō: “méi guān xi, wǒ men dōu zhè yàng.”|A colleague laughed: “Don't worry, we were all like that.”",
      "@1 “明天见！”|“míng tiān jiàn!”|“See you tomorrow!”",
    ], "丽丽认识了多少人？|lì li rèn shi le duō shao rén?|How many people did she meet?", ["二十个|èr shí ge|Twenty", "两个|liǎng ge|Two", "一百个|yì bǎi ge|A hundred"]),
  ]),
  S("delivery", "The Delivery Rider", "外卖小哥", "wài mài xiǎo gē", "🛵", W, "Intermediate", "Rain, traffic and a hot bowl of noodles.", [
    sc("rain", "rain", "^🛵 🧑", [
      "@1 外卖小哥小李骑着电动车送餐。|wài mài xiǎo gē xiǎo lǐ qí zhe diàn dòng chē sòng cān.|Delivery rider Xiao Li rides his e-bike with an order.",
      "雨下得很大，路上很滑。|yǔ xià de hěn dà, lù shang hěn huá.|It's pouring and the roads are slippery.",
      "@1 “还有五分钟，一定要准时！”|“hái yǒu wǔ fēn zhōng, yí dìng yào zhǔn shí!”|“Five minutes left — I must be on time!”",
    ], "小李骑什么？|xiǎo lǐ qí shén me?|What does Xiao Li ride?", ["电动车|diàn dòng chē|An e-bike", "马|mǎ|A horse", "公交车|gōng jiāo chē|A bus"]),
    sc("city", "", "^🚪 🧑 👵", [
      "@1 >1:40 他准时到了，面还是热的。|tā zhǔn shí dào le, miàn hái shi rè de.|He arrived on time and the noodles were still hot.",
      "@2 老奶奶说：“孩子，你全身都湿了，喝杯热水吧。”|lǎo nǎi nai shuō: “hái zi, nǐ quán shēn dōu shī le, hē bēi rè shuǐ ba.”|The old lady said: “You're soaked, have some hot water.”",
      "@1 小李心里暖暖的。|xiǎo lǐ xīn lǐ nuǎn nuǎn de.|Xiao Li felt warm inside.",
    ], "面怎么样？|miàn zěn me yàng?|What were the noodles like?", ["还是热的|hái shi rè de|Still hot", "凉了|liáng le|Cold", "没有了|méi yǒu le|Gone"]),
  ]),
  S("doctor", "Seeing the Doctor", "看医生", "kàn yī shēng", "🩺", W, "Beginner", "A cold, a fever and some good advice.", [
    sc("shop", "", "^🏥 🧑 👩‍⚕️", [
      "@1 大卫感冒了，头疼，发烧。|dà wèi gǎn mào le, tóu téng, fā shāo.|David has a cold, a headache and a fever.",
      "@2 医生问：“你哪里不舒服？”|yī shēng wèn: “nǐ nǎ lǐ bù shū fu?”|The doctor asks: “Where does it hurt?”",
      "@1 “我嗓子疼，还一直咳嗽。”|“wǒ sǎng zi téng, hái yì zhí ké sou.”|“My throat hurts and I keep coughing.”",
    ], "大卫怎么了？|dà wèi zěn me le?|What's wrong with David?", ["感冒了|gǎn mào le|He has a cold", "摔倒了|shuāi dǎo le|He fell", "很饿|hěn è|He's hungry"]),
    sc("shop", "", "^💊 🧑 👩‍⚕️", [
      "@2 “不太严重。这是药，一天吃三次。”|“bú tài yán zhòng. zhè shì yào, yì tiān chī sān cì.”|“Not serious. Here's medicine, three times a day.”",
      "@2 “多喝热水，多休息。”|“duō hē rè shuǐ, duō xiū xi.”|“Drink hot water and rest.”",
      "@1 三天以后，大卫的病好了。|sān tiān yǐ hòu, dà wèi de bìng hǎo le.|Three days later, David was better.",
    ], "药一天吃几次？|yào yì tiān chī jǐ cì?|How often is the medicine taken?", ["三次|sān cì|Three times", "一次|yí cì|Once", "十次|shí cì|Ten times"]),
  ]),
  S("lostkid", "The Lost Child", "走丢的孩子", "zǒu diū de hái zi", "👮", W, "Intermediate", "A kind police officer and a phone number.", [
    sc("city", "", "^🏬 🧒 👮", [
      "@1 商场里，一个小男孩在哭。|shāng chǎng lǐ, yí ge xiǎo nán hái zài kū.|In the mall, a little boy was crying.",
      "@2 >2:50 警察走过来：“小朋友，你怎么了？”|jǐng chá zǒu guò lái: “xiǎo péng you, nǐ zěn me le?”|A police officer came over: “What's wrong, little one?”",
      "@1 “我找不到妈妈了。”|“wǒ zhǎo bú dào mā ma le.”|“I can't find my mom.”",
    ], "小男孩为什么哭？|xiǎo nán hái wèi shén me kū?|Why is the boy crying?", ["找不到妈妈|zhǎo bú dào mā ma|He lost his mom", "他饿了|tā è le|He's hungry", "他摔倒了|tā shuāi dǎo le|He fell"]),
    sc("city", "sun", "^🏬 🧒 👮 👩", [
      "@2 “你记得妈妈的电话号码吗？”|“nǐ jì de mā ma de diàn huà hào mǎ ma?”|“Do you remember your mom's phone number?”",
      "@1 男孩说出了号码，警察马上打了电话。|nán hái shuō chū le hào mǎ, jǐng chá mǎ shàng dǎ le diàn huà.|The boy said the number and the officer called right away.",
      "@3 >3:35 十分钟后，妈妈跑来了：“宝贝！”|shí fēn zhōng hòu, mā ma pǎo lái le: “bǎo bèi!”|Ten minutes later his mom ran over: “Sweetheart!”",
    ], "警察怎么找到妈妈的？|jǐng chá zěn me zhǎo dào mā ma de?|How did the officer find his mom?", ["打电话|dǎ diàn huà|By phone", "开车|kāi chē|By driving", "写信|xiě xìn|By letter"]),
  ]),
  S("firefighter", "Cat on the Roof", "屋顶上的猫", "wū dǐng shang de māo", "🚒", W, "Beginner", "The firefighters come to the rescue.", [
    sc("city", "sun", "^🏠 🐱 👧", [
      "@1 小猫爬到了屋顶上，下不来了。|xiǎo māo pá dào le wū dǐng shang, xià bù lái le.|The kitten climbed onto the roof and couldn't get down.",
      "@1 “喵，喵！”|“miāo, miāo!”|“Meow, meow!”",
      "@2 小女孩很着急，给消防员打电话。|xiǎo nǚ hái hěn zháo jí, gěi xiāo fáng yuán dǎ diàn huà.|The girl was worried and called the firefighters.",
    ], "小猫在哪里？|xiǎo māo zài nǎ lǐ?|Where is the kitten?", ["屋顶上|wū dǐng shang|On the roof", "树上|shù shang|In a tree", "车里|chē lǐ|In a car"]),
    sc("city", "sun", "^🚒 🐱 👨‍🚒 👧", [
      "@2 >2:45 消防员用梯子爬上去。|xiāo fáng yuán yòng tī zi pá shang qù.|The firefighter climbed up a ladder.",
      "@2 他轻轻地抱住了小猫。|tā qīng qīng de bào zhù le xiǎo māo.|He gently picked up the kitten.",
      "@3 “谢谢叔叔！你是英雄！”|“xiè xie shū shu! nǐ shì yīng xióng!”|“Thank you! You're a hero!”",
    ], "消防员用什么爬上去？|xiāo fáng yuán yòng shén me pá shang qù?|What did the firefighter climb?", ["梯子|tī zi|A ladder", "绳子|shéng zi|A rope", "飞机|fēi jī|A plane"]),
  ]),
  S("meeting", "The Big Meeting", "开会", "kāi huì", "📊", W, "Intermediate", "Presenting in Chinese for the first time.", [
    sc("city", "", "^📊 🧑 👨‍💼 👩‍💼", [
      "@1 今天马克要用中文做报告。|jīn tiān mǎ kè yào yòng zhōng wén zuò bào gào.|Today Mark must give a presentation in Chinese.",
      "@1 他很紧张，手一直在出汗。|tā hěn jǐn zhāng, shǒu yì zhí zài chū hàn.|He's nervous and his hands keep sweating.",
      "@2 经理说：“慢慢说，不着急。”|jīng lǐ shuō: “màn màn shuō, bù zháo jí.”|The manager says: “Speak slowly, no rush.”",
    ], "马克用什么语言做报告？|mǎ kè yòng shén me yǔ yán zuò bào gào?|What language is the presentation in?", ["中文|zhōng wén|Chinese", "英文|yīng wén|English", "法文|fǎ wén|French"]),
    sc("city", "sun", "^📊 🧑 👨‍💼 👩‍💼", [
      "@1 他说完了，会议室里很安静。|tā shuō wán le, huì yì shì lǐ hěn ān jìng.|He finished and the room was silent.",
      "@2 @3 然后，大家都鼓掌了。|rán hòu, dà jiā dōu gǔ zhǎng le.|Then everyone applauded.",
      "@3 “你的中文进步得太快了！”|“nǐ de zhōng wén jìn bù de tài kuài le!”|“Your Chinese has improved so fast!”",
    ], "报告以后大家做了什么？|bào gào yǐ hòu dà jiā zuò le shén me?|What did everyone do afterwards?", ["鼓掌|gǔ zhǎng|Applauded", "睡觉|shuì jiào|Slept", "走了|zǒu le|Left"]),
  ]),
  S("basketball", "The Last Shot", "最后一个球", "zuì hòu yí ge qiú", "🏀", H, "Beginner", "Three seconds left on the clock.", [
    sc("school", "", "^🏀 👦 🧑 👧", [
      "比赛只剩三秒了。|bǐ sài zhǐ shèng sān miǎo le.|Only three seconds left in the game.",
      "@1 我们队输一分。|wǒ men duì shū yì fēn.|Our team was down by one point.",
      "@2 >2:60 球传给了小高。|qiú chuán gěi le xiǎo gāo.|The ball was passed to Xiao Gao.",
    ], "比赛还剩几秒？|bǐ sài hái shèng jǐ miǎo?|How many seconds are left?", ["三秒|sān miǎo|Three", "十秒|shí miǎo|Ten", "一分钟|yì fēn zhōng|One minute"]),
    sc("school", "fireworks", "^🏀 👦 🧑 👧", [
      "@2 他跳起来，投篮！|tā tiào qǐ lái, tóu lán!|He jumped and shot!",
      "球进了！我们赢了！|qiú jìn le! wǒ men yíng le!|It went in! We won!",
      "@3 “小高，你太厉害了！”|“xiǎo gāo, nǐ tài lì hai le!”|“Xiao Gao, you're amazing!”",
    ], "谁赢了？|shéi yíng le?|Who won?", ["我们队|wǒ men duì|Our team", "他们队|tā men duì|Their team", "没有人|méi yǒu rén|Nobody"]),
  ]),
  S("swim", "Learning to Swim", "学游泳", "xué yóu yǒng", "🏊", H, "Beginner", "Afraid of water at first.", [
    sc("river", "sun", "^🏊 👧 👨", [
      "@1 小雪很怕水。|xiǎo xuě hěn pà shuǐ.|Xiao Xue was scared of water.",
      "@2 爸爸说：“别怕，我在你旁边。”|bà ba shuō: “bié pà, wǒ zài nǐ páng biān.”|Dad said: “Don't worry, I'm right beside you.”",
      "@1 她先学怎么在水里呼吸。|tā xiān xué zěn me zài shuǐ lǐ hū xī.|First she learned to breathe in the water.",
    ], "小雪怕什么？|xiǎo xuě pà shén me?|What is Xiao Xue scared of?", ["水|shuǐ|Water", "狗|gǒu|Dogs", "黑|hēi|The dark"]),
    sc("river", "sun", "^🏊 👧 👨", [
      "@1 >1:70 一个星期以后，她可以游十米了。|yí ge xīng qī yǐ hòu, tā kě yǐ yóu shí mǐ le.|A week later, she could swim ten metres.",
      "@1 “爸爸，你看！我会游泳了！”|“bà ba, nǐ kàn! wǒ huì yóu yǒng le!”|“Dad, look! I can swim!”",
      "@2 “太棒了！下次我们去海里游。”|“tài bàng le! xià cì wǒ men qù hǎi lǐ yóu.”|“Great! Next time, the sea.”",
    ], "一个星期以后她可以游多远？|yí ge xīng qī yǐ hòu tā kě yǐ yóu duō yuǎn?|How far could she swim after a week?", ["十米|shí mǐ|Ten metres", "一百米|yì bǎi mǐ|100 metres", "一米|yì mǐ|One metre"]),
  ]),
  S("running", "The Morning Run", "晨跑", "chén pǎo", "🏃", H, "Beginner", "Small steps every day lead to a marathon.", [
    sc("city", "sun", "^🌳 👩", [
      "@1 张阿姨六十岁开始跑步。|zhāng ā yí liù shí suì kāi shǐ pǎo bù.|Auntie Zhang started running at sixty.",
      "@1 第一天，她只跑了五百米。|dì yī tiān, tā zhǐ pǎo le wǔ bǎi mǐ.|On day one she only ran five hundred metres.",
      "@1 >1:70 可是她每天早上都去跑。|kě shì tā měi tiān zǎo shang dōu qù pǎo.|But she went running every morning.",
    ], "张阿姨多大开始跑步？|zhāng ā yí duō dà kāi shǐ pǎo bù?|At what age did she start running?", ["六十岁|liù shí suì|Sixty", "二十岁|èr shí suì|Twenty", "十岁|shí suì|Ten"]),
    sc("city", "sun fireworks", "^🏁 👩 👦", [
      "两年以后，她跑完了一个马拉松！|liǎng nián yǐ hòu, tā pǎo wán le yí ge mǎ lā sōng!|Two years later, she finished a marathon!",
      "@2 记者问：“您是怎么做到的？”|jì zhě wèn: “nín shì zěn me zuò dào de?”|A reporter asked: “How did you do it?”",
      "@1 “每天进步一点点。”|“měi tiān jìn bù yì diǎn diǎn.”|“A little progress every day.”",
    ], "她的秘密是什么？|tā de mì mì shì shén me?|What is her secret?", ["每天进步一点点|měi tiān jìn bù yì diǎn diǎn|A little progress daily", "吃很多肉|chī hěn duō ròu|Eat lots of meat", "不睡觉|bú shuì jiào|Don't sleep"]),
  ]),
  S("piano", "The Piano Lesson", "钢琴课", "gāng qín kè", "🎹", H, "Beginner", "Practice makes music.", [
    sc("home", "", "^🎹 👧 👩", [
      "@1 小文每天要练一个小时钢琴。|xiǎo wén měi tiān yào liàn yí ge xiǎo shí gāng qín.|Xiao Wen must practise piano an hour a day.",
      "@1 “妈妈，我不想练了，太难了！”|“mā ma, wǒ bù xiǎng liàn le, tài nán le!”|“Mom, I don't want to practise, it's too hard!”",
      "@2 “再坚持一下，你会喜欢的。”|“zài jiān chí yí xià, nǐ huì xǐ huan de.”|“Stick with it a bit longer — you'll love it.”",
    ], "小文每天练多久？|xiǎo wén měi tiān liàn duō jiǔ?|How long does she practise?", ["一个小时|yí ge xiǎo shí|One hour", "十分钟|shí fēn zhōng|Ten minutes", "五个小时|wǔ ge xiǎo shí|Five hours"]),
    sc("school", "petals", "^🎹 👧 👩", [
      "半年以后，学校有音乐会。|bàn nián yǐ hòu, xué xiào yǒu yīn yuè huì.|Six months later, the school held a concert.",
      "@1 小文弹了一首很美的曲子。|xiǎo wén tán le yì shǒu hěn měi de qǔ zi.|Xiao Wen played a beautiful piece.",
      "@1 “妈妈，你说得对，我现在很喜欢钢琴！”|“mā ma, nǐ shuō de duì, wǒ xiàn zài hěn xǐ huan gāng qín!”|“Mom, you were right, I love piano now!”",
    ], "小文现在喜欢钢琴吗？|xiǎo wén xiàn zài xǐ huan gāng qín ma?|Does she like piano now?", ["很喜欢|hěn xǐ huan|She loves it", "不喜欢|bù xǐ huan|No", "不知道|bù zhī dào|Not sure"]),
  ]),
  S("painting", "Painting Bamboo", "画竹子", "huà zhú zi", "🎨", H, "Intermediate", "See the bamboo in your heart first.", [
    sc("home", "", "^🎨 👴 👩", [
      "@2 安娜想学中国画。|ān nà xiǎng xué zhōng guó huà.|Anna wants to learn Chinese painting.",
      "@1 老画家说：“我们先画竹子。”|lǎo huà jiā shuō: “wǒ men xiān huà zhú zi.”|The old painter said: “We'll start with bamboo.”",
      "@2 安娜画的竹子像一根根筷子。|ān nà huà de zhú zi xiàng yì gēn gēn kuài zi.|Anna's bamboo looked like chopsticks.",
    ], "他们先画什么？|tā men xiān huà shén me?|What do they paint first?", ["竹子|zhú zi|Bamboo", "山|shān|Mountains", "人|rén|People"]),
    sc("forest", "", "^🎋 👴 👩", [
      "@1 老画家带她去竹林。|lǎo huà jiā dài tā qù zhú lín.|The painter took her to a bamboo grove.",
      "@1 “先看，先听。心里有竹子，画里才有竹子。”|“xiān kàn, xiān tīng. xīn lǐ yǒu zhú zi, huà lǐ cái yǒu zhú zi.”|“Look and listen first. Bamboo in your heart, then bamboo in your painting.”",
      "@2 这一次，她画的竹子好像在风里动。|zhè yí cì, tā huà de zhú zi hǎo xiàng zài fēng lǐ dòng.|This time, her bamboo seemed to sway in the wind.",
    ], "老画家带她去哪里？|lǎo huà jiā dài tā qù nǎ lǐ?|Where did the painter take her?", ["竹林|zhú lín|A bamboo grove", "海边|hǎi biān|The beach", "商店|shāng diàn|A shop"]),
  ]),
  S("chess", "Chess with Grandpa", "和爷爷下棋", "hé yé ye xià qí", "♟️", H, "Intermediate", "Losing teaches more than winning.", [
    sc("meadow", "sun", "^🌳 👴 👦", [
      "@1 @2 周末，我在公园里和爷爷下象棋。|zhōu mò, wǒ zài gōng yuán lǐ hé yé ye xià xiàng qí.|At the weekend I play Chinese chess with Grandpa in the park.",
      "@2 我每次都输。|wǒ měi cì dōu shū.|I lose every time.",
      "@2 “爷爷，你为什么总是赢？”|“yé ye, nǐ wèi shén me zǒng shì yíng?”|“Grandpa, why do you always win?”",
    ], "他们在哪里下棋？|tā men zài nǎ lǐ xià qí?|Where do they play?", ["公园里|gōng yuán lǐ|In the park", "学校|xué xiào|At school", "饭馆|fàn guǎn|In a restaurant"]),
    sc("meadow", "sun", "^🌳 👴 👦", [
      "@1 “因为你只想下一步，我想三步。”|“yīn wèi nǐ zhǐ xiǎng xià yí bù, wǒ xiǎng sān bù.”|“Because you think one move ahead; I think three.”",
      "@2 我开始慢慢地想，认真地下。|wǒ kāi shǐ màn màn de xiǎng, rèn zhēn de xià.|I started to think slowly and play carefully.",
      "@1 一年以后，我第一次赢了爷爷！爷爷比我还高兴。|yì nián yǐ hòu, wǒ dì yī cì yíng le yé ye! yé ye bǐ wǒ hái gāo xìng.|A year later I beat Grandpa for the first time! He was even happier than me.",
    ], "爷爷想几步？|yé ye xiǎng jǐ bù?|How many moves ahead does Grandpa think?", ["三步|sān bù|Three", "一步|yí bù|One", "十步|shí bù|Ten"]),
  ]),
];
