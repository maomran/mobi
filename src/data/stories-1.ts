// Classic Chinese fables and idioms (成语故事).
import { S, sc } from "./stories";

const F = "Fables";

export const STORIES_1 = [
  S("stump", "Waiting by the Stump", "守株待兔", "shǒu zhū dài tù", "🪵", F, "Beginner", "A farmer gets lucky once — and waits for luck forever.", [
    sc("meadow", "sun clouds", "^🌳 👨‍🌾 🐇", [
      "从前有一个农民。|cóng qián yǒu yí ge nóng mín.|Long ago there was a farmer.",
      "@2 >2:72 一只兔子跑得太快，撞到了树上。|yì zhī tù zi pǎo de tài kuài, zhuàng dào le shù shang.|A rabbit ran too fast and crashed into a tree.",
      "@1 农民很高兴：“我有兔子吃了！”|nóng mín hěn gāo xìng: “wǒ yǒu tù zi chī le!”|The farmer was delighted: “Now I have rabbit to eat!”",
    ], "兔子撞到了什么？|tù zi zhuàng dào le shén me?|What did the rabbit crash into?", ["树|shù|A tree", "房子|fáng zi|A house", "车|chē|A car"]),
    sc("dusk", "clouds", "^🌳 👨‍🌾", [
      "@1 从那天起，他不工作了。|cóng nà tiān qǐ, tā bù gōng zuò le.|From that day on, he stopped working.",
      "他每天坐在树下等兔子。|tā měi tiān zuò zài shù xià děng tù zi.|Every day he sat under the tree waiting for rabbits.",
      "可是，兔子再也没有来。|kě shì, tù zi zài yě méi yǒu lái.|But no rabbit ever came again.",
    ], "农民每天做什么？|nóng mín měi tiān zuò shén me?|What did the farmer do every day?", ["等兔子|děng tù zi|Waited for rabbits", "种地|zhòng dì|Farmed", "睡觉|shuì jiào|Slept"]),
  ]),
  S("snake", "Drawing Legs on a Snake", "画蛇添足", "huà shé tiān zú", "🐍", F, "Beginner", "A drawing contest for a jug of wine — and one detail too many.", [
    sc("home", "lanterns", "^🍶 🧔 👨 👴", [
      "几个人只有一壶酒。|jǐ ge rén zhǐ yǒu yì hú jiǔ.|Several men had only one jug of wine.",
      "@3 他们说：“谁先画好蛇，谁喝酒。”|tā men shuō: “shéi xiān huà hǎo shé, shéi hē jiǔ.”|They said: “Whoever draws a snake first gets the wine.”",
      "@1 一个人画得最快。|yí ge rén huà de zuì kuài.|One man drew the fastest.",
    ], "谁可以喝酒？|shéi kě yǐ hē jiǔ?|Who gets the wine?", ["先画好蛇的人|xiān huà hǎo shé de rén|Whoever finishes the snake first", "画得最好的人|huà de zuì hǎo de rén|Whoever draws best", "最老的人|zuì lǎo de rén|The oldest man"]),
    sc("home", "lanterns", "^🐍 🧔 👨", [
      "@1 他说：“我还能给蛇画脚！”|tā shuō: “wǒ hái néng gěi shé huà jiǎo!”|He said: “I can even draw feet on the snake!”",
      "@2 >2:40 别人画好了，拿走了酒。|bié rén huà hǎo le, ná zǒu le jiǔ.|Someone else finished and took the wine.",
      "“蛇没有脚，你画的不是蛇！”|“shé méi yǒu jiǎo, nǐ huà de bú shì shé!”|“Snakes have no feet — yours isn't a snake!”",
    ], "蛇有脚吗？|shé yǒu jiǎo ma?|Do snakes have feet?", ["没有|méi yǒu|No", "有两只|yǒu liǎng zhī|Two", "有四只|yǒu sì zhī|Four"]),
  ]),
  S("sheep", "Mending the Pen", "亡羊补牢", "wáng yáng bǔ láo", "🐑", F, "Beginner", "It's never too late to fix a problem.", [
    sc("meadow", "sun", "^🏚️ 👨‍🌾 🐑 🐺", [
      "@1 一个人养了很多羊。|yí ge rén yǎng le hěn duō yáng.|A man raised many sheep.",
      "@3 >3:60 一天晚上，狼来了，吃了一只羊。|yì tiān wǎn shang, láng lái le, chī le yì zhī yáng.|One night a wolf came and ate a sheep.",
      "朋友说：“快把羊圈修好吧！”|péng you shuō: “kuài bǎ yáng juàn xiū hǎo ba!”|A friend said: “Hurry and fix the pen!”",
    ], "狼吃了什么？|láng chī le shén me?|What did the wolf eat?", ["一只羊|yì zhī yáng|A sheep", "一只鸡|yì zhī jī|A chicken", "一个苹果|yí ge píng guǒ|An apple"]),
    sc("sunny", "sun clouds", "^🏠 👨‍🌾 🐑 🐑", [
      "@1 他说：“羊已经没了，修有什么用？”|tā shuō: “yáng yǐ jīng méi le, xiū yǒu shén me yòng?”|He said: “The sheep is gone — what's the use?”",
      "第二天，又少了一只羊。|dì èr tiān, yòu shǎo le yì zhī yáng.|The next day another sheep was missing.",
      "@1 他马上修好了羊圈，羊再也没少。|tā mǎ shàng xiū hǎo le yáng juàn, yáng zài yě méi shǎo.|He fixed the pen at once, and no more sheep were lost.",
    ], "最后他做了什么？|zuì hòu tā zuò le shén me?|What did he finally do?", ["修好了羊圈|xiū hǎo le yáng juàn|Fixed the pen", "买了狗|mǎi le gǒu|Bought a dog", "卖了羊|mài le yáng|Sold the sheep"]),
  ]),
  S("frog", "The Frog in the Well", "井底之蛙", "jǐng dǐ zhī wā", "🐸", F, "Beginner", "A frog thinks the sky is only as big as its well.", [
    sc("forest", "sun", "^🕳️ 🐸 🐢", [
      "@1 一只青蛙住在井里。|yì zhī qīng wā zhù zài jǐng lǐ.|A frog lived in a well.",
      "@1 它说：“天只有井口那么大。”|tā shuō: “tiān zhǐ yǒu jǐng kǒu nà me dà.”|It said: “The sky is only as big as the well's mouth.”",
      "@2 >2:60 一只海龟来了。|yì zhī hǎi guī lái le.|A sea turtle came by.",
    ], "青蛙住在哪里？|qīng wā zhù zài nǎ lǐ?|Where does the frog live?", ["井里|jǐng lǐ|In a well", "海里|hǎi lǐ|In the sea", "树上|shù shang|In a tree"]),
    sc("beach", "sun clouds", "🐢 🐸", [
      "@0 海龟说：“大海非常大，看不到边。”|hǎi guī shuō: “dà hǎi fēi cháng dà, kàn bú dào biān.”|The turtle said: “The sea is huge — you can't see its edge.”",
      "@1 青蛙很吃惊。|qīng wā hěn chī jīng.|The frog was amazed.",
      "原来世界这么大！|yuán lái shì jiè zhè me dà!|So the world is this big!",
    ], "大海怎么样？|dà hǎi zěn me yàng?|What is the sea like?", ["非常大|fēi cháng dà|Enormous", "很小|hěn xiǎo|Tiny", "很冷|hěn lěng|Very cold"]),
  ]),
  S("seedlings", "Pulling Up the Seedlings", "拔苗助长", "bá miáo zhù zhǎng", "🌱", F, "Beginner", "An impatient farmer tries to help his rice grow faster.", [
    sc("meadow", "sun", "^🌱 ^🌱 👨‍🌾", [
      "一个农民种了很多稻子。|yí ge nóng mín zhòng le hěn duō dào zi.|A farmer planted lots of rice.",
      "@2 他每天去看，觉得长得太慢。|tā měi tiān qù kàn, jué de zhǎng de tài màn.|He checked every day and felt they grew too slowly.",
      "@2 他把每一棵苗都拔高了一点。|tā bǎ měi yì kē miáo dōu bá gāo le yì diǎn.|He pulled every seedling up a little.",
    ], "他觉得苗长得怎么样？|tā jué de miáo zhǎng de zěn me yàng?|How did he think the seedlings were growing?", ["太慢|tài màn|Too slowly", "太快|tài kuài|Too fast", "很好|hěn hǎo|Very well"]),
    sc("dusk", "", "^🥀 ^🥀 👨‍🌾 👦", [
      "@2 回家后，他说：“今天我帮苗长高了！”|huí jiā hòu, tā shuō: “jīn tiān wǒ bāng miáo zhǎng gāo le!”|At home he said: “Today I helped the seedlings grow!”",
      "@3 >3:50 儿子跑去一看。|ér zi pǎo qù yí kàn.|His son ran out to look.",
      "所有的苗都死了。|suǒ yǒu de miáo dōu sǐ le.|All the seedlings had died.",
    ], "最后苗怎么样了？|zuì hòu miáo zěn me yàng le?|What happened to the seedlings?", ["都死了|dōu sǐ le|They all died", "长高了|zhǎng gāo le|They grew tall", "开花了|kāi huā le|They bloomed"]),
  ]),
  S("fox", "The Fox and the Tiger", "狐假虎威", "hú jiǎ hǔ wēi", "🦊", F, "Beginner", "A clever fox borrows a tiger's power.", [
    sc("forest", "sun", "^🌲 🐯 🦊", [
      "@1 老虎抓住了一只狐狸。|lǎo hǔ zhuā zhù le yì zhī hú li.|A tiger caught a fox.",
      "@1 狐狸说：“你不能吃我，我是动物的王！”|hú li shuō: “nǐ bù néng chī wǒ, wǒ shì dòng wù de wáng!”|The fox said: “You can't eat me, I'm king of the animals!”",
      "@1 “不信？跟我走一走。”|“bú xìn? gēn wǒ zǒu yì zǒu.”|“Don't believe me? Walk with me.”",
    ], "狐狸说它是什么？|hú li shuō tā shì shén me?|What did the fox claim to be?", ["动物的王|dòng wù de wáng|King of the animals", "老虎的朋友|lǎo hǔ de péng you|The tiger's friend", "一只狗|yì zhī gǒu|A dog"]),
    sc("forest", "", "^🌲 🦊 🐯 🐰 🦌", [
      ">1:40 >2:58 狐狸走在前面，老虎走在后面。|hú li zǒu zài qián miàn, lǎo hǔ zǒu zài hòu miàn.|The fox walked in front, the tiger behind.",
      ">2:96 >3:100 动物们看见了，都跑了。|dòng wù men kàn jiàn le, dōu pǎo le.|The animals saw them and all ran away.",
      "@1 其实，它们怕的是老虎。|qí shí, tā men pà de shì lǎo hǔ.|Really, they were afraid of the tiger.",
    ], "动物们怕谁？|dòng wù men pà shéi?|Who were the animals afraid of?", ["老虎|lǎo hǔ|The tiger", "狐狸|hú li|The fox", "猎人|liè rén|A hunter"]),
  ]),
  S("bell", "Covering Ears to Steal a Bell", "掩耳盗铃", "yǎn ěr dào líng", "🔔", F, "Beginner", "A thief thinks that if he can't hear, no one can.", [
    sc("night", "moon stars", "^🔔 🥷", [
      "一个小偷想偷一个大钟。|yí ge xiǎo tōu xiǎng tōu yí ge dà zhōng.|A thief wanted to steal a big bell.",
      "@1 钟太重了，他拿不动。|zhōng tài zhòng le, tā ná bú dòng.|The bell was too heavy to carry.",
      "@0 他一碰，钟就响了。|tā yí pèng, zhōng jiù xiǎng le.|As soon as he touched it, the bell rang.",
    ], "钟怎么样？|zhōng zěn me yàng?|What was the bell like?", ["很重|hěn zhòng|Very heavy", "很小|hěn xiǎo|Very small", "很便宜|hěn pián yi|Very cheap"]),
    sc("night", "moon", "^🔔 🥷 👮", [
      "@1 他想：“我捂住耳朵，就听不见了。”|tā xiǎng: “wǒ wǔ zhù ěr duo, jiù tīng bú jiàn le.”|He thought: “If I cover my ears, I won't hear it.”",
      "@0 可是别人都听见了。|kě shì bié rén dōu tīng jiàn le.|But everyone else heard it.",
      "@2 >2:55 他马上被抓住了。|tā mǎ shàng bèi zhuā zhù le.|He was caught right away.",
    ], "小偷捂住了什么？|xiǎo tōu wǔ zhù le shén me?|What did the thief cover?", ["耳朵|ěr duo|His ears", "眼睛|yǎn jing|His eyes", "嘴|zuǐ|His mouth"]),
  ]),
  S("cow", "Playing Music to a Cow", "对牛弹琴", "duì niú tán qín", "🐄", F, "Beginner", "A musician plays beautiful music to the wrong audience.", [
    sc("meadow", "sun clouds", "^🌳 🧑‍🎤 🐄", [
      "有一个人弹琴弹得非常好。|yǒu yí ge rén tán qín tán de fēi cháng hǎo.|There was a man who played the zither beautifully.",
      "@1 一天，他给一头牛弹琴。|yì tiān, tā gěi yì tóu niú tán qín.|One day he played for a cow.",
      "@2 牛一直吃草，没有听。|niú yì zhí chī cǎo, méi yǒu tīng.|The cow just kept eating grass, not listening.",
    ], "他给谁弹琴？|tā gěi shéi tán qín?|Who did he play for?", ["一头牛|yì tóu niú|A cow", "他的朋友|tā de péng you|His friend", "一只猫|yì zhī māo|A cat"]),
    sc("meadow", "sun", "^🌳 🧑‍🎤 🐄 🐮", [
      "@1 他换了一首歌，像小牛的叫声。|tā huàn le yì shǒu gē, xiàng xiǎo niú de jiào shēng.|He switched to a tune like a calf's moo.",
      "@2 牛马上抬起头来听。|niú mǎ shàng tái qǐ tóu lái tīng.|The cow immediately looked up to listen.",
      "说话要看对象。|shuō huà yào kàn duì xiàng.|Know your audience.",
    ], "牛什么时候听了？|niú shén me shí hou tīng le?|When did the cow listen?", ["听到小牛的叫声|tīng dào xiǎo niú de jiào shēng|When it heard a calf's moo", "吃饱了以后|chī bǎo le yǐ hòu|After it was full", "晚上|wǎn shang|At night"]),
  ]),
  S("dragon", "Lord Ye Loves Dragons", "叶公好龙", "yè gōng hào lóng", "🐉", F, "Intermediate", "He loves dragons everywhere — until a real one visits.", [
    sc("home", "lanterns", "^🐉 ^🖼️ 🧔", [
      "叶公非常喜欢龙。|yè gōng fēi cháng xǐ huan lóng.|Lord Ye loved dragons very much.",
      "@2 他的家里到处都是龙的画。|tā de jiā lǐ dào chù dōu shì lóng de huà.|His home was full of dragon paintings.",
      "天上的真龙知道了，很高兴。|tiān shàng de zhēn lóng zhī dào le, hěn gāo xìng.|The real dragon in the sky heard and was pleased.",
    ], "叶公喜欢什么？|yè gōng xǐ huan shén me?|What did Lord Ye love?", ["龙|lóng|Dragons", "老虎|lǎo hǔ|Tigers", "花|huā|Flowers"]),
    sc("night", "rain clouds", "🐲 🧔", [
      "@0 >0:30 真龙来到了叶公的家。|zhēn lóng lái dào le yè gōng de jiā.|The real dragon came to Lord Ye's home.",
      "@1 >1:96 叶公一看，吓得马上跑了。|yè gōng yí kàn, xià de mǎ shàng pǎo le.|One look and Lord Ye fled in terror.",
      "原来他不是真的喜欢龙。|yuán lái tā bú shì zhēn de xǐ huan lóng.|He didn't really love dragons after all.",
    ], "看见真龙，叶公怎么了？|kàn jiàn zhēn lóng, yè gōng zěn me le?|What did Lord Ye do when he saw the real dragon?", ["吓跑了|xià pǎo le|Ran away scared", "请它喝茶|qǐng tā hē chá|Invited it to tea", "给它画画|gěi tā huà huà|Painted it"]),
  ]),
  S("sword", "Marking the Boat", "刻舟求剑", "kè zhōu qiú jiàn", "🗡️", F, "Intermediate", "A man looks for his lost sword in the wrong place.", [
    sc("river", "sun clouds", "⛵ 🧑", [
      "一个人坐船过河。|yí ge rén zuò chuán guò hé.|A man was crossing a river by boat.",
      "@1 他的剑掉到河里了。|tā de jiàn diào dào hé lǐ le.|His sword fell into the river.",
      "@1 他在船上刻了一个记号。|tā zài chuán shang kè le yí ge jì hao.|He carved a mark on the boat.",
    ], "什么掉到河里了？|shén me diào dào hé lǐ le?|What fell into the river?", ["他的剑|tā de jiàn|His sword", "他的手机|tā de shǒu jī|His phone", "他的鞋|tā de xié|His shoe"]),
    sc("river", "sun", "⛵ 🧑", [
      ">0:80 >1:80 船到了对岸。|chuán dào le duì àn.|The boat reached the other bank.",
      "@1 他从记号那里跳下去找剑。|tā cóng jì hao nà lǐ tiào xià qù zhǎo jiàn.|He jumped in at the mark to find his sword.",
      "可是船走了，剑没有走。|kě shì chuán zǒu le, jiàn méi yǒu zǒu.|But the boat had moved — the sword hadn't.",
    ], "他能找到剑吗？|tā néng zhǎo dào jiàn ma?|Can he find the sword?", ["不能|bù néng|No", "能|néng|Yes", "明天能|míng tiān néng|Tomorrow"]),
  ]),
  S("spear", "Spear and Shield", "自相矛盾", "zì xiāng máo dùn", "🛡️", F, "Intermediate", "A seller's boasts contradict each other.", [
    sc("city", "sun", "^🛡️ ^🔱 🧔 👨", [
      "@2 一个人在市场上卖矛和盾。|yí ge rén zài shì chǎng shang mài máo hé dùn.|A man sold spears and shields at the market.",
      "@2 “我的盾最好，什么都刺不破！”|“wǒ de dùn zuì hǎo, shén me dōu cì bú pò!”|“My shield is the best — nothing can pierce it!”",
      "@2 “我的矛最好，什么都能刺破！”|“wǒ de máo zuì hǎo, shén me dōu néng cì pò!”|“My spear is the best — it pierces anything!”",
    ], "他卖什么？|tā mài shén me?|What does he sell?", ["矛和盾|máo hé dùn|Spears and shields", "包子|bāo zi|Buns", "衣服|yī fu|Clothes"]),
    sc("city", "sun", "^🛡️ 🧔 👨 👩", [
      "@2 一个人问：“用你的矛刺你的盾，会怎么样？”|yí ge rén wèn: “yòng nǐ de máo cì nǐ de dùn, huì zěn me yàng?”|Someone asked: “What if your spear hits your shield?”",
      "@1 卖东西的人说不出话来。|mài dōng xi de rén shuō bù chū huà lái.|The seller was speechless.",
      "@3 大家都笑了。|dà jiā dōu xiào le.|Everyone laughed.",
    ], "卖东西的人怎么了？|mài dōng xi de rén zěn me le?|What happened to the seller?", ["说不出话|shuō bù chū huà|Couldn't answer", "很高兴|hěn gāo xìng|Was happy", "卖完了|mài wán le|Sold out"]),
  ]),
  S("crow", "The Thirsty Crow", "乌鸦喝水", "wū yā hē shuǐ", "🐦‍⬛", F, "Beginner", "A clever crow finds a way to reach the water.", [
    sc("sunny", "sun", "^🏺 🐦‍⬛", [
      "天气很热，乌鸦很渴。|tiān qì hěn rè, wū yā hěn kě.|It was hot and the crow was thirsty.",
      "@1 >1:72 它看见一个瓶子，里面有水。|tā kàn jiàn yí ge píng zi, lǐ miàn yǒu shuǐ.|It saw a jar with water inside.",
      "@1 可是水太少，它喝不到。|kě shì shuǐ tài shǎo, tā hē bú dào.|But there was too little water to reach.",
    ], "乌鸦为什么喝不到水？|wū yā wèi shén me hē bú dào shuǐ?|Why can't the crow drink?", ["水太少|shuǐ tài shǎo|Too little water", "水太热|shuǐ tài rè|The water is too hot", "没有瓶子|méi yǒu píng zi|There's no jar"]),
    sc("sunny", "sun clouds", "^🏺 🐦‍⬛ 🪨", [
      "@1 乌鸦想了一个办法。|wū yā xiǎng le yí ge bàn fǎ.|The crow had an idea.",
      "@2 >1:74 它把小石头一个一个放进瓶子里。|tā bǎ xiǎo shí tou yí ge yí ge fàng jìn píng zi lǐ.|It dropped pebbles into the jar one by one.",
      "@1 水慢慢升高了，乌鸦喝到了水！|shuǐ màn man shēng gāo le, wū yā hē dào le shuǐ!|The water rose, and the crow could drink!",
    ], "乌鸦往瓶子里放了什么？|wū yā wǎng píng zi lǐ fàng le shén me?|What did the crow put in the jar?", ["小石头|xiǎo shí tou|Pebbles", "树叶|shù yè|Leaves", "面包|miàn bāo|Bread"]),
  ]),
  S("pony", "The Little Horse Crosses the River", "小马过河", "xiǎo mǎ guò hé", "🐴", F, "Beginner", "Is the river deep or shallow? Try it and see.", [
    sc("river", "sun clouds", "🐴 🐮 🐿️", [
      "@0 小马要过河，可是不知道水深不深。|xiǎo mǎ yào guò hé, kě shì bù zhī dào shuǐ shēn bu shēn.|The little horse had to cross a river but didn't know how deep it was.",
      "@1 牛说：“水很浅，才到我的腿。”|niú shuō: “shuǐ hěn qiǎn, cái dào wǒ de tuǐ.”|The cow said: “It's shallow — only up to my legs.”",
      "@2 松鼠说：“水很深，我的朋友掉下去了！”|sōng shǔ shuō: “shuǐ hěn shēn, wǒ de péng you diào xià qù le!”|The squirrel said: “It's deep — my friend fell in!”",
    ], "牛说水怎么样？|niú shuō shuǐ zěn me yàng?|What did the cow say about the water?", ["很浅|hěn qiǎn|Shallow", "很深|hěn shēn|Deep", "很冷|hěn lěng|Cold"]),
    sc("river", "sun", "🐴 🐎", [
      "@1 妈妈说：“你自己试一试吧。”|mā ma shuō: “nǐ zì jǐ shì yí shì ba.”|Mom said: “Try it yourself.”",
      "@0 >0:80 小马慢慢地走过了河。|xiǎo mǎ màn man de zǒu guò le hé.|The little horse slowly walked across.",
      "水不深，也不浅。|shuǐ bù shēn, yě bù qiǎn.|The water was neither deep nor shallow.",
    ], "妈妈让小马做什么？|mā ma ràng xiǎo mǎ zuò shén me?|What did Mom tell the horse to do?", ["自己试一试|zì jǐ shì yí shì|Try it himself", "回家|huí jiā|Go home", "问老虎|wèn lǎo hǔ|Ask the tiger"]),
  ]),
  S("pears", "Kong Rong Shares the Pears", "孔融让梨", "kǒng róng ràng lí", "🍐", F, "Beginner", "A four-year-old shows how to be polite and kind.", [
    sc("home", "", "^🍐 👦 👨 🧒", [
      "孔融四岁的时候，家里有很多梨。|kǒng róng sì suì de shí hou, jiā lǐ yǒu hěn duō lí.|When Kong Rong was four, his family had many pears.",
      "@1 爸爸让他先拿一个。|bà ba ràng tā xiān ná yí ge.|Dad let him pick one first.",
      "@2 孔融拿了一个最小的。|kǒng róng ná le yí ge zuì xiǎo de.|Kong Rong took the smallest one.",
    ], "孔融拿了哪个梨？|kǒng róng ná le nǎ ge lí?|Which pear did Kong Rong take?", ["最小的|zuì xiǎo de|The smallest", "最大的|zuì dà de|The biggest", "两个|liǎng ge|Two"]),
    sc("home", "", "^🍐 👦 👨 🧒", [
      "@1 爸爸问：“你为什么拿小的？”|bà ba wèn: “nǐ wèi shén me ná xiǎo de?”|Dad asked: “Why did you take a small one?”",
      "@2 “我小，应该吃小的。大的给哥哥。”|“wǒ xiǎo, yīng gāi chī xiǎo de. dà de gěi gē ge.”|“I'm little, so I should eat a small one. The big ones are for my brothers.”",
      "@1 爸爸非常高兴。|bà ba fēi cháng gāo xìng.|Dad was very pleased.",
    ], "大的梨给谁？|dà de lí gěi shéi?|Who gets the big pears?", ["哥哥|gē ge|His older brothers", "妈妈|mā ma|Mom", "老师|lǎo shī|The teacher"]),
  ]),
  S("vat", "Sima Guang Breaks the Vat", "司马光砸缸", "sī mǎ guāng zá gāng", "🏺", F, "Beginner", "A quick-thinking boy saves his friend.", [
    sc("sunny", "sun", "^🏺 👦 🧒 👧", [
      "几个孩子在花园里玩。|jǐ ge hái zi zài huā yuán lǐ wán.|Some children were playing in a garden.",
      "@2 一个孩子掉进了大水缸。|yí ge hái zi diào jìn le dà shuǐ gāng.|One child fell into a big water vat.",
      "@3 大家都很害怕，有的哭了。|dà jiā dōu hěn hài pà, yǒu de kū le.|Everyone was scared; some cried.",
    ], "孩子掉进了哪里？|hái zi diào jìn le nǎ lǐ?|Where did the child fall?", ["水缸里|shuǐ gāng lǐ|Into a water vat", "河里|hé lǐ|Into a river", "树上|shù shang|Into a tree"]),
    sc("sunny", "sun petals", "^💥 👦 🧒", [
      "@1 司马光拿起一块大石头。|sī mǎ guāng ná qǐ yí kuài dà shí tou.|Sima Guang picked up a big rock.",
      "@0 他用力砸破了水缸，水流出来了。|tā yòng lì zá pò le shuǐ gāng, shuǐ liú chū lái le.|He smashed the vat and the water poured out.",
      "@2 >2:60 小朋友得救了！|xiǎo péng you dé jiù le!|His friend was saved!",
    ], "司马光用什么砸缸？|sī mǎ guāng yòng shén me zá gāng?|What did Sima Guang use?", ["石头|shí tou|A rock", "手|shǒu|His hand", "书|shū|A book"]),
  ]),
  S("mountain", "The Old Man Who Moved Mountains", "愚公移山", "yú gōng yí shān", "⛰️", F, "Intermediate", "Never give up — even on a mountain.", [
    sc("mountain", "sun clouds", "^⛰️ ^⛰️ 👴 👦", [
      "愚公家门前有两座大山。|yú gōng jiā mén qián yǒu liǎng zuò dà shān.|Two big mountains stood in front of Yugong's house.",
      "@2 出门很不方便，他想把山搬走。|chū mén hěn bù fāng biàn, tā xiǎng bǎ shān bān zǒu.|Going out was hard, so he wanted to move them.",
      "@3 他和孩子们每天挖山。|tā hé hái zi men měi tiān wā shān.|He and his children dug every day.",
    ], "愚公想做什么？|yú gōng xiǎng zuò shén me?|What did Yugong want to do?", ["把山搬走|bǎ shān bān zǒu|Move the mountains", "爬山|pá shān|Climb the mountains", "搬家|bān jiā|Move house"]),
    sc("mountain", "clouds", "^⛰️ 👴 🧓", [
      "@1 一个老人笑他：“你太老了，搬不完！”|yí ge lǎo rén xiào tā: “nǐ tài lǎo le, bān bù wán!”|An old man laughed: “You're too old to finish!”",
      "@1 “我死了还有儿子，儿子还有孙子。”|“wǒ sǐ le hái yǒu ér zi, ér zi hái yǒu sūn zi.”|“When I die, there's my son, and his son after him.”",
      "天帝很感动，把山搬走了。|tiān dì hěn gǎn dòng, bǎ shān bān zǒu le.|The Emperor of Heaven was moved and took the mountains away.",
    ], "最后谁把山搬走了？|zuì hòu shéi bǎ shān bān zǒu le?|Who finally moved the mountains?", ["天帝|tiān dì|The Emperor of Heaven", "老人|lǎo rén|The old man who laughed", "孩子们|hái zi men|The children"]),
  ]),
  S("needle", "An Iron Rod Into a Needle", "铁杵磨成针", "tiě chǔ mó chéng zhēn", "🪡", F, "Beginner", "Young Li Bai learns about patience from an old woman.", [
    sc("river", "sun", "👦 👵", [
      "@0 小李白不喜欢学习，常常出去玩。|xiǎo lǐ bái bù xǐ huan xué xí, cháng cháng chū qù wán.|Young Li Bai didn't like studying and often went out to play.",
      "@1 他看见一个老奶奶在磨一根铁棒。|tā kàn jiàn yí ge lǎo nǎi nai zài mó yì gēn tiě bàng.|He saw an old woman grinding an iron rod.",
      "@0 “奶奶，您在做什么？”|“nǎi nai, nín zài zuò shén me?”|“Grandma, what are you doing?”",
    ], "老奶奶在磨什么？|lǎo nǎi nai zài mó shén me?|What was the old woman grinding?", ["铁棒|tiě bàng|An iron rod", "米|mǐ|Rice", "刀|dāo|A knife"]),
    sc("river", "sun clouds", "👦 👵", [
      "@1 “我要把它磨成一根针。”|“wǒ yào bǎ tā mó chéng yì gēn zhēn.”|“I'm going to grind it into a needle.”",
      "@1 “每天磨一点，总有一天会成功。”|“měi tiān mó yì diǎn, zǒng yǒu yì tiān huì chéng gōng.”|“A little every day, and one day it will work.”",
      "@0 >0:20 李白明白了，回家认真学习。|lǐ bái míng bai le, huí jiā rèn zhēn xué xí.|Li Bai understood and went home to study hard.",
    ], "李白明白了什么？|lǐ bái míng bai le shén me?|What did Li Bai learn?", ["每天努力会成功|měi tiān nǔ lì huì chéng gōng|Daily effort leads to success", "铁很贵|tiě hěn guì|Iron is expensive", "奶奶很累|nǎi nai hěn lèi|Grandma is tired"]),
  ]),
];
