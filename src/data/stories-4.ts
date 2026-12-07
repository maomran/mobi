// Animals and school.
import { S, sc } from "./stories";

const A = "Animals";
const SC = "School";

export const STORIES_4 = [
  S("panda", "The Hungry Panda", "饿了的熊猫", "è le de xióng māo", "🐼", A, "Beginner", "A panda searches for the best bamboo.", [
    sc("forest", "sun", "^🎋 🐼 🐒", [
      "@1 熊猫贝贝很饿。|xióng māo bèi bei hěn è.|Beibei the panda was hungry.",
      "@1 >1:40 他去找竹子，可是这里的竹子都太老了。|tā qù zhǎo zhú zi, kě shì zhè lǐ de zhú zi dōu tài lǎo le.|He looked for bamboo, but it was all too old here.",
      "@2 猴子说：“山那边有新竹子！”|hóu zi shuō: “shān nà biān yǒu xīn zhú zi!”|The monkey said: “There's fresh bamboo over the hill!”",
    ], "贝贝想吃什么？|bèi bei xiǎng chī shén me?|What does Beibei want to eat?", ["竹子|zhú zi|Bamboo", "香蕉|xiāng jiāo|Bananas", "鱼|yú|Fish"]),
    sc("mountain", "sun clouds", "^🎋 🐼 🐒", [
      "@1 >1:60 贝贝走了很久，终于到了山那边。|bèi bei zǒu le hěn jiǔ, zhōng yú dào le shān nà biān.|Beibei walked a long way and finally got over the hill.",
      "@1 他吃了很多又绿又嫩的竹子。|tā chī le hěn duō yòu lǜ yòu nèn de zhú zi.|He ate lots of green, tender bamboo.",
      "@1 吃饱了，他就在树下睡着了。|chī bǎo le, tā jiù zài shù xià shuì zháo le.|Full, he fell asleep under a tree.",
    ], "吃饱以后贝贝做了什么？|chī bǎo yǐ hòu bèi bei zuò le shén me?|What did Beibei do after eating?", ["睡觉|shuì jiào|Slept", "跑步|pǎo bù|Ran", "唱歌|chàng gē|Sang"]),
  ]),
  S("catdog", "The Cat and the Dog", "猫和狗", "māo hé gǒu", "🐱", A, "Beginner", "Two rivals become friends in a storm.", [
    sc("home", "", "^🛋️ 🐱 🐶", [
      "@1 小猫和小狗住在一起。|xiǎo māo hé xiǎo gǒu zhù zài yì qǐ.|A kitten and a puppy lived together.",
      "@1 @2 他们每天都吵架。|tā men měi tiān dōu chǎo jià.|They argued every day.",
      "@2 “这是我的沙发！”“不，是我的！”|“zhè shì wǒ de shā fā!” “bù, shì wǒ de!”|“This is my sofa!” “No, it's mine!”",
    ], "小猫和小狗每天做什么？|xiǎo māo hé xiǎo gǒu měi tiān zuò shén me?|What do they do every day?", ["吵架|chǎo jià|Argue", "睡觉|shuì jiào|Sleep", "跑步|pǎo bù|Run"]),
    sc("rain", "rain", "^🛋️ 🐱 🐶", [
      "一天晚上，外面打雷了。|yì tiān wǎn shang, wài miàn dǎ léi le.|One night, there was thunder outside.",
      "@1 >1:45 >2:55 小猫和小狗都很害怕，靠在一起。|xiǎo māo hé xiǎo gǒu dōu hěn hài pà, kào zài yì qǐ.|Both were scared and huddled together.",
      "@2 从那以后，他们成了好朋友。|cóng nà yǐ hòu, tā men chéng le hǎo péng you.|From then on, they were best friends.",
    ], "打雷的时候他们怎么样？|dǎ léi de shí hou tā men zěn me yàng?|How did they feel in the thunder?", ["很害怕|hěn hài pà|Scared", "很高兴|hěn gāo xìng|Happy", "很饿|hěn è|Hungry"]),
  ]),
  S("fly", "The Little Bird Learns to Fly", "小鸟学飞", "xiǎo niǎo xué fēi", "🐦", A, "Beginner", "Falling is part of learning.", [
    sc("forest", "sun", "^🌳 🐦 🐤", [
      "@2 小鸟想飞，可是他很害怕。|xiǎo niǎo xiǎng fēi, kě shì tā hěn hài pà.|The little bird wanted to fly, but he was afraid.",
      "@1 妈妈说：“别怕，张开翅膀。”|mā ma shuō: “bié pà, zhāng kāi chì bǎng.”|Mother said: “Don't be afraid — spread your wings.”",
      "@2 他试了一下，掉到了草地上。|tā shì le yí xià, diào dào le cǎo dì shang.|He tried and fell onto the grass.",
    ], "小鸟为什么不飞？|xiǎo niǎo wèi shén me bù fēi?|Why didn't the bird fly?", ["他很害怕|tā hěn hài pà|He was scared", "他很累|tā hěn lèi|He was tired", "他饿了|tā è le|He was hungry"]),
    sc("sunny", "sun clouds", "^🌳 🐦 🐤", [
      "@2 他没有放弃，又试了一次又一次。|tā méi yǒu fàng qì, yòu shì le yí cì yòu yí cì.|He didn't give up and tried again and again.",
      "@2 >2:70 终于，他飞起来了！|zhōng yú, tā fēi qǐ lái le!|At last, he flew!",
      "@1 “我的孩子真棒！”|“wǒ de hái zi zhēn bàng!”|“My child is amazing!”",
    ], "小鸟最后怎么样了？|xiǎo niǎo zuì hòu zěn me yàng le?|What happened in the end?", ["飞起来了|fēi qǐ lái le|He flew", "回家了|huí jiā le|He went home", "睡着了|shuì zháo le|He fell asleep"]),
  ]),
  S("elephant", "The Elephant's Bath", "大象洗澡", "dà xiàng xǐ zǎo", "🐘", A, "Beginner", "A hot day, a river and a lot of splashing.", [
    sc("sunny", "sun", "^🌴 🐘 🐒 🦒", [
      "今天非常热。|jīn tiān fēi cháng rè.|Today was very hot.",
      "@1 小象说：“我们去河边洗澡吧！”|xiǎo xiàng shuō: “wǒ men qù hé biān xǐ zǎo ba!”|The little elephant said: “Let's bathe in the river!”",
      "@2 @3 >1:60 >2:70 >3:80 大家都跟着他去了。|dà jiā dōu gēn zhe tā qù le.|Everyone followed him.",
    ], "天气怎么样？|tiān qì zěn me yàng?|What was the weather like?", ["非常热|fēi cháng rè|Very hot", "很冷|hěn lěng|Cold", "下雨|xià yǔ|Rainy"]),
    sc("river", "sun", "^🌊 🐘 🐒 🦒", [
      "@1 小象用鼻子给朋友们喷水。|xiǎo xiàng yòng bí zi gěi péng you men pēn shuǐ.|The elephant sprayed water on his friends with his trunk.",
      "@2 “好凉快啊！”|“hǎo liáng kuai a!”|“So refreshing!”",
      "@3 长颈鹿太高了，水只到他的腿。|cháng jǐng lù tài gāo le, shuǐ zhǐ dào tā de tuǐ.|The giraffe was so tall the water only reached his legs.",
    ], "小象用什么喷水？|xiǎo xiàng yòng shén me pēn shuǐ?|What does the elephant spray water with?", ["鼻子|bí zi|His trunk", "嘴|zuǐ|His mouth", "脚|jiǎo|His feet"]),
  ]),
  S("bananas", "Monkey and the Bananas", "猴子和香蕉", "hóu zi hé xiāng jiāo", "🍌", A, "Beginner", "Too greedy to let go.", [
    sc("forest", "sun", "^🌴 🐒 🍌", [
      "@1 一只猴子看见树上有很多香蕉。|yì zhī hóu zi kàn jiàn shù shang yǒu hěn duō xiāng jiāo.|A monkey saw lots of bananas on a tree.",
      "@1 他摘了一个又一个。|tā zhāi le yí ge yòu yí ge.|He picked one after another.",
      "@1 他的手里、嘴里都是香蕉。|tā de shǒu lǐ, zuǐ lǐ dōu shì xiāng jiāo.|His hands and mouth were full of bananas.",
    ], "猴子摘了什么？|hóu zi zhāi le shén me?|What did the monkey pick?", ["香蕉|xiāng jiāo|Bananas", "苹果|píng guǒ|Apples", "桃子|táo zi|Peaches"]),
    sc("forest", "", "^🌴 🐒 🐒", [
      "@1 他看见更大的香蕉，又想去摘。|tā kàn jiàn gèng dà de xiāng jiāo, yòu xiǎng qù zhāi.|He saw a bigger banana and wanted that too.",
      "@1 手里的香蕉全掉下去了！|shǒu lǐ de xiāng jiāo quán diào xià qù le!|All the bananas in his hands fell!",
      "@2 >2:50 另一只猴子捡起来，高高兴兴地吃了。|lìng yì zhī hóu zi jiǎn qǐ lái, gāo gāo xìng xìng de chī le.|Another monkey picked them up and happily ate them.",
    ], "谁吃了掉下去的香蕉？|shéi chī le diào xià qù de xiāng jiāo?|Who ate the fallen bananas?", ["另一只猴子|lìng yì zhī hóu zi|Another monkey", "一只鸟|yì zhī niǎo|A bird", "没有人|méi yǒu rén|Nobody"]),
  ]),
  S("fishhome", "The Little Fish Finds Home", "小鱼找家", "xiǎo yú zhǎo jiā", "🐠", A, "Beginner", "Lost in the big sea.", [
    sc("beach", "sun", "^🌊 🐠 🐢 🦀", [
      "@1 小鱼游得太远了，找不到家了。|xiǎo yú yóu de tài yuǎn le, zhǎo bú dào jiā le.|The little fish swam too far and couldn't find home.",
      "@2 海龟问：“你家在哪里？”|hǎi guī wèn: “nǐ jiā zài nǎ lǐ?”|The turtle asked: “Where's your home?”",
      "@1 “我家旁边有红色的珊瑚。”|“wǒ jiā páng biān yǒu hóng sè de shān hú.”|“There's red coral next to my home.”",
    ], "小鱼的家旁边有什么？|xiǎo yú de jiā páng biān yǒu shén me?|What is next to the fish's home?", ["红色的珊瑚|hóng sè de shān hú|Red coral", "一条船|yì tiáo chuán|A boat", "一棵树|yì kē shù|A tree"]),
    sc("beach", "sun", "^🪸 🐠 🐢 🐟", [
      "@2 >1:50 >2:60 海龟带着小鱼一起找。|hǎi guī dài zhe xiǎo yú yì qǐ zhǎo.|The turtle searched with the little fish.",
      "@3 “孩子，你回来了！”|“hái zi, nǐ huí lái le!”|“My child, you're back!”",
      "@1 小鱼对海龟说：“谢谢你！”|xiǎo yú duì hǎi guī shuō: “xiè xie nǐ!”|The little fish said to the turtle: “Thank you!”",
    ], "谁帮助了小鱼？|shéi bāng zhù le xiǎo yú?|Who helped the little fish?", ["海龟|hǎi guī|The turtle", "螃蟹|páng xiè|A crab", "鲨鱼|shā yú|A shark"]),
  ]),
  S("ants", "The Ants Move House", "蚂蚁搬家", "mǎ yǐ bān jiā", "🐜", A, "Beginner", "Little ants know the rain is coming.", [
    sc("meadow", "clouds", "^🌿 🐜 🐜 🦗", [
      "@1 @2 蚂蚁们排着队，在搬家。|mǎ yǐ men pái zhe duì, zài bān jiā.|The ants were moving house in a line.",
      "@3 蚱蜢问：“天气这么好，你们为什么搬家？”|zhà měng wèn: “tiān qì zhè me hǎo, nǐ men wèi shén me bān jiā?”|The grasshopper asked: “Why move in such nice weather?”",
      "@1 “因为快要下大雨了。”|“yīn wèi kuài yào xià dà yǔ le.”|“Because heavy rain is coming.”",
    ], "蚂蚁为什么搬家？|mǎ yǐ wèi shén me bān jiā?|Why are the ants moving?", ["快要下雨了|kuài yào xià yǔ le|Rain is coming", "家太小了|jiā tài xiǎo le|Home is too small", "他们饿了|tā men è le|They're hungry"]),
    sc("rain", "rain", "^🌿 🐜 🦗", [
      "下午，果然下了大雨。|xià wǔ, guǒ rán xià le dà yǔ.|In the afternoon, it really did pour.",
      "@2 蚱蜢的家被水淹了。|zhà měng de jiā bèi shuǐ yān le.|The grasshopper's home flooded.",
      "@1 蚂蚁说：“快来我们的新家吧！”|mǎ yǐ shuō: “kuài lái wǒ men de xīn jiā ba!”|The ants said: “Come to our new home!”",
    ], "下午天气怎么样？|xià wǔ tiān qì zěn me yàng?|What was the weather in the afternoon?", ["下大雨|xià dà yǔ|Heavy rain", "很热|hěn rè|Hot", "下雪|xià xuě|Snow"]),
  ]),
  S("carrot", "The Big Carrot", "大萝卜", "dà luó bo", "🥕", A, "Beginner", "It takes everyone to pull it up.", [
    sc("meadow", "sun", "^🥕 🐇 🐻", [
      "@1 兔子种了一个萝卜，长得特别大。|tù zi zhòng le yí ge luó bo, zhǎng de tè bié dà.|The rabbit grew a carrot — it got enormous.",
      "@1 他拔呀拔，拔不出来。|tā bá ya bá, bá bù chū lái.|He pulled and pulled but couldn't pull it out.",
      "@2 >2:55 熊说：“我来帮你！”|xióng shuō: “wǒ lái bāng nǐ!”|The bear said: “I'll help!”",
    ], "兔子种了什么？|tù zi zhòng le shén me?|What did the rabbit grow?", ["萝卜|luó bo|A carrot", "白菜|bái cài|A cabbage", "西瓜|xī guā|A watermelon"]),
    sc("meadow", "sun", "^🥕 🐇 🐻 🐭", [
      "@2 熊也拔不出来。|xióng yě bá bù chū lái.|The bear couldn't either.",
      "@3 >3:70 最后，一只小老鼠也来帮忙。|zuì hòu, yì zhī xiǎo lǎo shǔ yě lái bāng máng.|Finally, a little mouse came to help too.",
      "@1 “一、二、三！”萝卜出来了！|“yī, èr, sān!” luó bo chū lái le!|“One, two, three!” Out came the carrot!",
    ], "最后谁来帮忙？|zuì hòu shéi lái bāng máng?|Who came to help last?", ["小老鼠|xiǎo lǎo shǔ|A little mouse", "大象|dà xiàng|An elephant", "老虎|lǎo hǔ|A tiger"]),
  ]),
  S("ducklings", "Five Little Ducklings", "五只小鸭子", "wǔ zhī xiǎo yā zi", "🦆", A, "Beginner", "Mother duck counts her babies.", [
    sc("river", "sun", "^🌾 🦆 🐥 🐥 🐥", [
      "@1 鸭妈妈有五只小鸭子。|yā mā ma yǒu wǔ zhī xiǎo yā zi.|Mother Duck had five ducklings.",
      "@1 今天，她带他们去河里游泳。|jīn tiān, tā dài tā men qù hé lǐ yóu yǒng.|Today she took them swimming in the river.",
      "@1 “一、二、三、四……少了一只！”|“yī, èr, sān, sì…… shǎo le yì zhī!”|“One, two, three, four… one's missing!”",
    ], "鸭妈妈有几只小鸭子？|yā mā ma yǒu jǐ zhī xiǎo yā zi?|How many ducklings does she have?", ["五只|wǔ zhī|Five", "四只|sì zhī|Four", "三只|sān zhī|Three"]),
    sc("river", "sun", "^🌾 🦆 🐥 🐸", [
      "@1 鸭妈妈很着急，到处找。|yā mā ma hěn zháo jí, dào chù zhǎo.|Mother Duck searched everywhere, worried.",
      "@3 青蛙说：“她在荷叶下面睡觉呢。”|qīng wā shuō: “tā zài hé yè xià miàn shuì jiào ne.”|The frog said: “She's asleep under a lotus leaf.”",
      "@2 >2:40 小鸭子醒了：“妈妈，我在这里！”|xiǎo yā zi xǐng le: “mā ma, wǒ zài zhè lǐ!”|The duckling woke: “Mom, I'm here!”",
    ], "小鸭子在哪里？|xiǎo yā zi zài nǎ lǐ?|Where was the duckling?", ["在荷叶下面|zài hé yè xià miàn|Under a lotus leaf", "在树上|zài shù shang|In a tree", "在家里|zài jiā lǐ|At home"]),
  ]),
  S("tiger", "The Tiger Has a Toothache", "老虎牙疼", "lǎo hǔ yá téng", "🐯", A, "Intermediate", "Even the king of the forest is scared of the dentist.", [
    sc("forest", "", "^🌳 🐯 🐰", [
      "@1 老虎吃了太多糖，牙疼得很厉害。|lǎo hǔ chī le tài duō táng, yá téng de hěn lì hai.|The tiger ate too much sugar and had a terrible toothache.",
      "@1 “哎哟，哎哟！”他叫了一整夜。|“āi yō, āi yō!” tā jiào le yì zhěng yè.|“Ow, ow!” he cried all night.",
      "@2 兔子说：“你应该去看牙医。”|tù zi shuō: “nǐ yīng gāi qù kàn yá yī.”|The rabbit said: “You should see a dentist.”",
    ], "老虎为什么牙疼？|lǎo hǔ wèi shén me yá téng?|Why does the tiger have a toothache?", ["吃了太多糖|chī le tài duō táng|Too much sugar", "打架了|dǎ jià le|He fought", "太冷了|tài lěng le|Too cold"]),
    sc("forest", "sun", "^🌳 🐯 🦉", [
      "@2 猫头鹰医生说：“张开嘴。”|māo tóu yīng yī shēng shuō: “zhāng kāi zuǐ.”|Dr. Owl said: “Open your mouth.”",
      "@2 医生拔了那颗坏牙。|yī shēng bá le nà kē huài yá.|The doctor pulled the bad tooth.",
      "@1 老虎说：“以后我少吃糖，每天刷牙！”|lǎo hǔ shuō: “yǐ hòu wǒ shǎo chī táng, měi tiān shuā yá!”|The tiger said: “From now on, less sugar and brush every day!”",
    ], "老虎以后要做什么？|lǎo hǔ yǐ hòu yào zuò shén me?|What will the tiger do from now on?", ["每天刷牙|měi tiān shuā yá|Brush every day", "多吃糖|duō chī táng|Eat more sugar", "不睡觉|bú shuì jiào|Not sleep"]),
  ]),
  S("exam", "The Big Exam", "考试", "kǎo shì", "📝", SC, "Beginner", "Nervous before, proud after.", [
    sc("school", "", "^📝 👦 👩‍🏫", [
      "@1 明天有中文考试，小明很紧张。|míng tiān yǒu zhōng wén kǎo shì, xiǎo míng hěn jǐn zhāng.|There's a Chinese exam tomorrow and Xiao Ming is nervous.",
      "@1 他晚上复习到十一点。|tā wǎn shang fù xí dào shí yī diǎn.|He studied until eleven at night.",
      "@2 老师说：“别紧张，早点睡觉。”|lǎo shī shuō: “bié jǐn zhāng, zǎo diǎn shuì jiào.”|The teacher said: “Don't worry, go to bed early.”",
    ], "明天有什么考试？|míng tiān yǒu shén me kǎo shì?|What exam is tomorrow?", ["中文考试|zhōng wén kǎo shì|Chinese", "数学考试|shù xué kǎo shì|Maths", "英文考试|yīng wén kǎo shì|English"]),
    sc("school", "sun", "^💯 👦 👩‍🏫", [
      "一个星期以后，成绩出来了。|yí ge xīng qī yǐ hòu, chéng jì chū lái le.|A week later, the results came out.",
      "@2 “小明，你考了九十五分！”|“xiǎo míng, nǐ kǎo le jiǔ shí wǔ fēn!”|“Xiao Ming, you got ninety-five!”",
      "@1 小明高兴得跳了起来。|xiǎo míng gāo xìng de tiào le qǐ lái.|Xiao Ming jumped for joy.",
    ], "小明考了多少分？|xiǎo míng kǎo le duō shao fēn?|What score did he get?", ["九十五分|jiǔ shí wǔ fēn|95", "五十九分|wǔ shí jiǔ fēn|59", "一百分|yì bǎi fēn|100"]),
  ]),
  S("newkid", "The New Classmate", "新同学", "xīn tóng xué", "🧑‍🎓", SC, "Beginner", "A shy newcomer from far away.", [
    sc("school", "", "^🏫 👩‍🏫 👧 👦", [
      "@1 老师说：“今天我们有一位新同学。”|lǎo shī shuō: “jīn tiān wǒ men yǒu yí wèi xīn tóng xué.”|The teacher said: “Today we have a new classmate.”",
      "@2 “大家好，我叫玛丽，我从法国来。”|“dà jiā hǎo, wǒ jiào mǎ lì, wǒ cóng fǎ guó lái.”|“Hi everyone, I'm Marie, I'm from France.”",
      "@2 她有一点害羞。|tā yǒu yì diǎn hài xiū.|She was a little shy.",
    ], "玛丽从哪里来？|mǎ lì cóng nǎ lǐ lái?|Where is Marie from?", ["法国|fǎ guó|France", "美国|měi guó|America", "日本|rì běn|Japan"]),
    sc("school", "sun", "^🏫 👧 👦", [
      "@2 >2:45 中午，小华坐到她旁边。|zhōng wǔ, xiǎo huá zuò dào tā páng biān.|At noon, Xiao Hua sat next to her.",
      "@2 “我们一起吃午饭吧！”|“wǒ men yì qǐ chī wǔ fàn ba!”|“Let's have lunch together!”",
      "@1 玛丽笑了：“好啊！”|mǎ lì xiào le: “hǎo a!”|Marie smiled: “Sure!”",
    ], "小华请玛丽做什么？|xiǎo huá qǐng mǎ lì zuò shén me?|What did Xiao Hua invite Marie to do?", ["一起吃午饭|yì qǐ chī wǔ fàn|Have lunch", "一起回家|yì qǐ huí jiā|Go home", "一起考试|yì qǐ kǎo shì|Take an exam"]),
  ]),
  S("homework", "The Forgotten Homework", "忘了作业", "wàng le zuò yè", "📓", SC, "Beginner", "An excuse nobody believes.", [
    sc("school", "", "^📓 👩‍🏫 👦", [
      "@1 老师说：“请大家交作业。”|lǎo shī shuō: “qǐng dà jiā jiāo zuò yè.”|The teacher said: “Please hand in your homework.”",
      "@2 大明找了半天：“老师，我的作业被狗吃了。”|dà míng zhǎo le bàn tiān: “lǎo shī, wǒ de zuò yè bèi gǒu chī le.”|Da Ming searched for ages: “Teacher, my dog ate my homework.”",
      "@1 “可是你家没有狗啊！”|“kě shì nǐ jiā méi yǒu gǒu a!”|“But you don't have a dog!”",
    ], "大明说作业怎么了？|dà míng shuō zuò yè zěn me le?|What did Da Ming say happened?", ["被狗吃了|bèi gǒu chī le|The dog ate it", "丢了|diū le|He lost it", "在家里|zài jiā lǐ|It's at home"]),
    sc("school", "", "^📓 👩‍🏫 👦", [
      "@2 全班同学都笑了。|quán bān tóng xué dōu xiào le.|The whole class laughed.",
      "@2 大明不好意思地说：“对不起，我忘了做。”|dà míng bù hǎo yì si de shuō: “duì bu qǐ, wǒ wàng le zuò.”|Da Ming said, embarrassed: “Sorry, I forgot to do it.”",
      "@1 “说实话很好。明天交给我吧。”|“shuō shí huà hěn hǎo. míng tiān jiāo gěi wǒ ba.”|“Telling the truth is good. Give it to me tomorrow.”",
    ], "大明家有狗吗？|dà míng jiā yǒu gǒu ma?|Does Da Ming have a dog?", ["没有|méi yǒu|No", "有|yǒu|Yes", "有两只|yǒu liǎng zhī|Two"]),
  ]),
  S("sportsday", "Sports Day", "运动会", "yùn dòng huì", "🏃", SC, "Beginner", "The race, the fall and the finish line.", [
    sc("sunny", "sun", "^🏁 👦 👧 🧒", [
      "今天是学校的运动会。|jīn tiān shì xué xiào de yùn dòng huì.|Today is the school sports day.",
      "@1 @2 @3 一百米跑步开始了！|yì bǎi mǐ pǎo bù kāi shǐ le!|The hundred-metre race begins!",
      "@1 >1:60 跑到一半，小林摔倒了。|pǎo dào yí bàn, xiǎo lín shuāi dǎo le.|Halfway through, Xiao Lin fell.",
    ], "小林怎么了？|xiǎo lín zěn me le?|What happened to Xiao Lin?", ["摔倒了|shuāi dǎo le|He fell", "第一名|dì yī míng|He came first", "回家了|huí jiā le|He went home"]),
    sc("sunny", "sun", "^🏁 👦 👧 🧒", [
      "@1 他站起来，继续跑。|tā zhàn qǐ lái, jì xù pǎo.|He got up and kept running.",
      "@1 >1:85 他是最后一名，可是大家都给他鼓掌。|tā shì zuì hòu yì míng, kě shì dà jiā dōu gěi tā gǔ zhǎng.|He came last, but everyone applauded him.",
      "@2 “你真勇敢！”|“nǐ zhēn yǒng gǎn!”|“You're so brave!”",
    ], "大家为什么给他鼓掌？|dà jiā wèi shén me gěi tā gǔ zhǎng?|Why did everyone clap?", ["他没有放弃|tā méi yǒu fàng qì|He didn't give up", "他第一名|tā dì yī míng|He won", "他唱歌|tā chàng gē|He sang"]),
  ]),
  S("library", "Quiet in the Library", "图书馆", "tú shū guǎn", "📚", SC, "Beginner", "Looking for a book about dragons.", [
    sc("school", "", "^📚 👧 👩", [
      "@1 小美去图书馆借书。|xiǎo měi qù tú shū guǎn jiè shū.|Xiao Mei went to the library to borrow a book.",
      "@1 “请问，有没有关于龙的书？”|“qǐng wèn, yǒu méi yǒu guān yú lóng de shū?”|“Excuse me, do you have books about dragons?”",
      "@2 “有，在三楼。小声一点哦。”|“yǒu, zài sān lóu. xiǎo shēng yì diǎn o.”|“Yes, on the third floor. A little quieter, please.”",
    ], "关于龙的书在几楼？|guān yú lóng de shū zài jǐ lóu?|Which floor are the dragon books on?", ["三楼|sān lóu|Third floor", "一楼|yī lóu|First floor", "五楼|wǔ lóu|Fifth floor"]),
    sc("school", "", "^📚 👧", [
      "@1 她找到了一本很漂亮的书。|tā zhǎo dào le yì běn hěn piào liang de shū.|She found a beautiful book.",
      "@1 她看得太认真了，忘了时间。|tā kàn de tài rèn zhēn le, wàng le shí jiān.|She was so absorbed she lost track of time.",
      "@1 图书馆要关门了，她借了书回家继续看。|tú shū guǎn yào guān mén le, tā jiè le shū huí jiā jì xù kàn.|The library was closing, so she borrowed it to keep reading at home.",
    ], "小美想借什么书？|xiǎo měi xiǎng jiè shén me shū?|What book did Xiao Mei want?", ["关于龙的书|guān yú lóng de shū|A book about dragons", "数学书|shù xué shū|A maths book", "菜谱|cài pǔ|A cookbook"]),
  ]),
  S("calligraphy", "Writing Characters", "写汉字", "xiě hàn zì", "🖌️", SC, "Beginner", "The character 永 hides every stroke.", [
    sc("school", "", "^🖌️ 👴 👦", [
      "@1 书法老师写了一个字：永。|shū fǎ lǎo shī xiě le yí ge zì: yǒng.|The calligraphy teacher wrote one character: 永 (forever).",
      "@1 “这个字有八种笔画，最适合练习。”|“zhè ge zì yǒu bā zhǒng bǐ huà, zuì shì hé liàn xí.”|“This character has eight kinds of strokes — perfect for practice.”",
      "@2 学生写了一遍，写得很难看。|xué sheng xiě le yí biàn, xiě de hěn nán kàn.|The student wrote it once — it looked awful.",
    ], "老师写了什么字？|lǎo shī xiě le shén me zì?|Which character did the teacher write?", ["永|yǒng|永 (forever)", "人|rén|人 (person)", "大|dà|大 (big)"]),
    sc("school", "", "^🖌️ 👴 👦", [
      "@2 他每天写一百遍。|tā měi tiān xiě yì bǎi biàn.|He wrote it a hundred times every day.",
      "一个月后，他的字越来越好看了。|yí ge yuè hòu, tā de zì yuè lái yuè hǎo kàn le.|A month later, his writing was getting better and better.",
      "@1 老师说：“写字和做人一样，要慢慢来。”|lǎo shī shuō: “xiě zì hé zuò rén yí yàng, yào màn màn lái.”|The teacher said: “Writing is like life — take it slowly.”",
    ], "他每天写几遍？|tā měi tiān xiě jǐ biàn?|How many times a day did he write it?", ["一百遍|yì bǎi biàn|A hundred", "十遍|shí biàn|Ten", "一遍|yí biàn|Once"]),
  ]),
  S("chineseclass", "My Chinese Class", "我的中文课", "wǒ de zhōng wén kè", "🀄", SC, "Beginner", "Tones are tricky — 妈 or 马?", [
    sc("school", "", "^🀄 👩‍🏫 🧑", [
      "@1 王老师教我们声调。|wáng lǎo shī jiāo wǒ men shēng diào.|Teacher Wang taught us tones.",
      "@1 “妈、麻、马、骂，四个声调都不一样。”|“mā, má, mǎ, mà, sì ge shēng diào dōu bù yí yàng.”|“mā, má, mǎ, mà — all four tones are different.”",
      "@2 汤姆说：“我的妈妈是一匹马！”|tāng mǔ shuō: “wǒ de mā ma shì yì pǐ mǎ!”|Tom said: “My mom is a horse!”",
    ], "中文有几个声调？|zhōng wén yǒu jǐ ge shēng diào?|How many tones does Chinese have?", ["四个|sì ge|Four", "两个|liǎng ge|Two", "八个|bā ge|Eight"]),
    sc("school", "", "^🀄 👩‍🏫 🧑", [
      "大家都笑了。|dà jiā dōu xiào le.|Everyone laughed.",
      "@1 老师说：“没关系，多听多说就好了。”|lǎo shī shuō: “méi guān xi, duō tīng duō shuō jiù hǎo le.”|The teacher said: “It's okay — listen and speak more.”",
      "@2 现在汤姆的声调说得非常好。|xiàn zài tāng mǔ de shēng diào shuō de fēi cháng hǎo.|Now Tom's tones are excellent.",
    ], "老师说怎么学好声调？|lǎo shī shuō zěn me xué hǎo shēng diào?|How to learn tones well?", ["多听多说|duō tīng duō shuō|Listen and speak more", "多睡觉|duō shuì jiào|Sleep more", "不说话|bù shuō huà|Don't speak"]),
  ]),
];
