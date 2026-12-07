// Lessons 11–40 in a compact form. Each card: "汉字|pīn yīn|English|icon".
// Q&A entries: [question, answer], each "汉字|pīn yīn|English".

export interface MoreLesson {
  id: number;
  title: string;
  chinese: string;
  pinyin: string;
  icon: string;
  words: string[];
  phrases: string[];
  qa: [string, string][];
}

export const L = (
  id: number, title: string, chinese: string, pinyin: string, icon: string,
  words: string[], phrases: string[], qa: [string, string][]
): MoreLesson => ({ id, title, chinese, pinyin, icon, words, phrases, qa });

export const LESSONS_11 = [
  L(11, "Colours", "颜色", "yán sè", "🎨", [
    "颜色|yán sè|Colour|🎨",
    "红色|hóng sè|Red|🔴",
    "黄色|huáng sè|Yellow|🟡",
    "蓝色|lán sè|Blue|🔵",
    "绿色|lǜ sè|Green|🟢",
    "白色|bái sè|White|⚪",
    "黑色|hēi sè|Black|⚫",
    "紫色|zǐ sè|Purple|🟣",
    "粉红色|fěn hóng sè|Pink|🌸",
    "橙色|chéng sè|Orange|🟠",
  ], [
    "你喜欢什么颜色？|nǐ xǐ huan shén me yán sè?|What colour do you like?|🎨",
    "我最喜欢蓝色。|wǒ zuì xǐ huan lán sè.|Blue is my favourite.|💙",
    "这件衣服是红色的。|zhè jiàn yī fu shì hóng sè de.|This piece of clothing is red.|👕",
    "有没有别的颜色？|yǒu méi yǒu bié de yán sè?|Do you have other colours?|🌈",
    "天空是蓝色的。|tiān kōng shì lán sè de.|The sky is blue.|🌤️",
    "红色在中国代表好运。|hóng sè zài zhōng guó dài biǎo hǎo yùn.|Red stands for good luck in China.|🧧",
  ], [
    ["你的车是什么颜色的？|nǐ de chē shì shén me yán sè de?|What colour is your car?", "我的车是白色的。|wǒ de chē shì bái sè de.|My car is white."],
    ["你喜欢红色吗？|nǐ xǐ huan hóng sè ma?|Do you like red?", "喜欢，红色很漂亮。|xǐ huan, hóng sè hěn piào liang.|Yes, red is beautiful."],
    ["香蕉是什么颜色？|xiāng jiāo shì shén me yán sè?|What colour are bananas?", "香蕉是黄色的。|xiāng jiāo shì huáng sè de.|Bananas are yellow."],
    ["这个有黑色的吗？|zhè ge yǒu hēi sè de ma?|Is there a black one?", "有，请等一下。|yǒu, qǐng děng yí xià.|Yes, one moment please."],
  ]),
  L(12, "The Body", "身体", "shēn tǐ", "🧍", [
    "身体|shēn tǐ|Body|🧍",
    "头|tóu|Head|🙆",
    "眼睛|yǎn jing|Eyes|👀",
    "耳朵|ěr duo|Ears|👂",
    "鼻子|bí zi|Nose|👃",
    "嘴|zuǐ|Mouth|👄",
    "手|shǒu|Hand|✋",
    "脚|jiǎo|Foot|🦶",
    "头发|tóu fa|Hair|💇",
    "肚子|dù zi|Belly|🫃",
  ], [
    "她的眼睛很大。|tā de yǎn jing hěn dà.|Her eyes are big.|👁️",
    "我头疼。|wǒ tóu téng.|I have a headache.|🤕",
    "请洗手。|qǐng xǐ shǒu.|Please wash your hands.|🧼",
    "我的脚很累。|wǒ de jiǎo hěn lèi.|My feet are tired.|🦶",
    "他的头发很短。|tā de tóu fa hěn duǎn.|His hair is short.|💈",
    "多运动，身体好。|duō yùn dòng, shēn tǐ hǎo.|Exercise more, stay healthy.|💪",
  ], [
    ["你哪里疼？|nǐ nǎ lǐ téng?|Where does it hurt?", "我肚子疼。|wǒ dù zi téng.|My stomach hurts."],
    ["你的身体怎么样？|nǐ de shēn tǐ zěn me yàng?|How is your health?", "很好，谢谢。|hěn hǎo, xiè xie.|Very good, thanks."],
    ["人有几只手？|rén yǒu jǐ zhī shǒu?|How many hands do people have?", "人有两只手。|rén yǒu liǎng zhī shǒu.|People have two hands."],
    ["你的头发是什么颜色的？|nǐ de tóu fa shì shén me yán sè de?|What colour is your hair?", "我的头发是黑色的。|wǒ de tóu fa shì hēi sè de.|My hair is black."],
  ]),
  L(13, "Health & the Doctor", "看病", "kàn bìng", "🩺", [
    "医生|yī shēng|Doctor|👩‍⚕️",
    "医院|yī yuàn|Hospital|🏥",
    "生病|shēng bìng|To be ill|🤒",
    "感冒|gǎn mào|A cold|🤧",
    "发烧|fā shāo|Fever|🌡️",
    "咳嗽|ké sou|Cough|😷",
    "药|yào|Medicine|💊",
    "疼|téng|Hurt / sore|🤕",
    "休息|xiū xi|Rest|🛌",
    "健康|jiàn kāng|Healthy|💚",
  ], [
    "我不舒服。|wǒ bù shū fu.|I don't feel well.|🤢",
    "我要去医院。|wǒ yào qù yī yuàn.|I need to go to the hospital.|🏥",
    "一天吃三次药。|yì tiān chī sān cì yào.|Take the medicine three times a day.|💊",
    "多喝水，多休息。|duō hē shuǐ, duō xiū xi.|Drink water and rest.|💧",
    "我对花生过敏。|wǒ duì huā shēng guò mǐn.|I'm allergic to peanuts.|🥜",
    "祝你早日康复！|zhù nǐ zǎo rì kāng fù!|Get well soon!|💐",
  ], [
    ["你怎么了？|nǐ zěn me le?|What's wrong?", "我感冒了。|wǒ gǎn mào le.|I've got a cold."],
    ["你发烧吗？|nǐ fā shāo ma?|Do you have a fever?", "有一点发烧。|yǒu yì diǎn fā shāo.|A slight fever."],
    ["这个药怎么吃？|zhè ge yào zěn me chī?|How do I take this medicine?", "饭后吃两片。|fàn hòu chī liǎng piàn.|Two tablets after meals."],
    ["你好点了吗？|nǐ hǎo diǎn le ma?|Are you feeling better?", "好多了，谢谢。|hǎo duō le, xiè xie.|Much better, thanks."],
  ]),
  L(14, "Clothing", "衣服", "yī fu", "👕", [
    "衣服|yī fu|Clothes|👕",
    "裤子|kù zi|Trousers|👖",
    "裙子|qún zi|Skirt|👗",
    "鞋|xié|Shoes|👟",
    "帽子|mào zi|Hat|🧢",
    "大衣|dà yī|Coat|🧥",
    "袜子|wà zi|Socks|🧦",
    "衬衫|chèn shān|Shirt|👔",
    "穿|chuān|To wear|🧑",
    "试|shì|To try (on)|🪞",
  ], [
    "我可以试一下吗？|wǒ kě yǐ shì yí xià ma?|Can I try it on?|🪞",
    "太大了，有小一点的吗？|tài dà le, yǒu xiǎo yì diǎn de ma?|Too big — is there a smaller one?|📏",
    "今天很冷，多穿点衣服。|jīn tiān hěn lěng, duō chuān diǎn yī fu.|It's cold today — wear more layers.|🥶",
    "这双鞋很舒服。|zhè shuāng xié hěn shū fu.|These shoes are comfortable.|👟",
    "你穿这件很好看。|nǐ chuān zhè jiàn hěn hǎo kàn.|You look great in this.|😍",
    "我要买一条裙子。|wǒ yào mǎi yì tiáo qún zi.|I want to buy a skirt.|👗",
  ], [
    ["你穿多大号？|nǐ chuān duō dà hào?|What size do you wear?", "我穿中号。|wǒ chuān zhōng hào.|I wear medium."],
    ["这件大衣多少钱？|zhè jiàn dà yī duō shao qián?|How much is this coat?", "五百块。|wǔ bǎi kuài.|Five hundred yuan."],
    ["你喜欢这条裤子吗？|nǐ xǐ huan zhè tiáo kù zi ma?|Do you like these trousers?", "不太喜欢，太长了。|bú tài xǐ huan, tài cháng le.|Not really, they're too long."],
    ["今天穿什么？|jīn tiān chuān shén me?|What shall I wear today?", "穿大衣吧，外面很冷。|chuān dà yī ba, wài miàn hěn lěng.|Wear a coat, it's cold out."],
  ]),
  L(15, "Home", "家里", "jiā lǐ", "🏡", [
    "房子|fáng zi|House|🏠",
    "房间|fáng jiān|Room|🚪",
    "客厅|kè tīng|Living room|🛋️",
    "卧室|wò shì|Bedroom|🛏️",
    "厨房|chú fáng|Kitchen|🍳",
    "洗手间|xǐ shǒu jiān|Bathroom|🚽",
    "桌子|zhuō zi|Table|🪑",
    "椅子|yǐ zi|Chair|🪑",
    "窗户|chuāng hu|Window|🪟",
    "门|mén|Door|🚪",
  ], [
    "请进，请坐。|qǐng jìn, qǐng zuò.|Come in, have a seat.|🙇",
    "洗手间在哪里？|xǐ shǒu jiān zài nǎ lǐ?|Where's the bathroom?|🚽",
    "我家有三个房间。|wǒ jiā yǒu sān ge fáng jiān.|My home has three rooms.|🏠",
    "请把门关上。|qǐng bǎ mén guān shang.|Please close the door.|🚪",
    "我在厨房做饭。|wǒ zài chú fáng zuò fàn.|I'm cooking in the kitchen.|🍳",
    "把窗户打开吧。|bǎ chuāng hu dǎ kāi ba.|Let's open the window.|🪟",
  ], [
    ["你住在哪里？|nǐ zhù zài nǎ lǐ?|Where do you live?", "我住在北京。|wǒ zhù zài běi jīng.|I live in Beijing."],
    ["你家大吗？|nǐ jiā dà ma?|Is your home big?", "不大，可是很舒服。|bú dà, kě shì hěn shū fu.|Not big, but comfortable."],
    ["妈妈在哪里？|mā ma zài nǎ lǐ?|Where's Mom?", "她在客厅看电视。|tā zài kè tīng kàn diàn shì.|She's watching TV in the living room."],
    ["你的房间干净吗？|nǐ de fáng jiān gān jìng ma?|Is your room clean?", "很干净，我昨天打扫了。|hěn gān jìng, wǒ zuó tiān dǎ sǎo le.|Very — I cleaned it yesterday."],
  ]),
  L(16, "Animals", "动物", "dòng wù", "🐼", [
    "动物|dòng wù|Animal|🐾",
    "狗|gǒu|Dog|🐶",
    "猫|māo|Cat|🐱",
    "鸟|niǎo|Bird|🐦",
    "鱼|yú|Fish|🐟",
    "马|mǎ|Horse|🐴",
    "熊猫|xióng māo|Panda|🐼",
    "老虎|lǎo hǔ|Tiger|🐯",
    "兔子|tù zi|Rabbit|🐰",
    "动物园|dòng wù yuán|Zoo|🦁",
  ], [
    "我家有一只猫。|wǒ jiā yǒu yì zhī māo.|We have a cat at home.|🐈",
    "熊猫喜欢吃竹子。|xióng māo xǐ huan chī zhú zi.|Pandas love bamboo.|🎋",
    "我们去动物园吧！|wǒ men qù dòng wù yuán ba!|Let's go to the zoo!|🦒",
    "这只狗很可爱。|zhè zhī gǒu hěn kě ài.|This dog is so cute.|🐕",
    "我怕老虎。|wǒ pà lǎo hǔ.|I'm afraid of tigers.|😨",
    "鸟在天上飞。|niǎo zài tiān shang fēi.|Birds fly in the sky.|🕊️",
  ], [
    ["你喜欢什么动物？|nǐ xǐ huan shén me dòng wù?|What animal do you like?", "我喜欢熊猫。|wǒ xǐ huan xióng māo.|I like pandas."],
    ["你家有宠物吗？|nǐ jiā yǒu chǒng wù ma?|Do you have a pet?", "有，我有一只狗。|yǒu, wǒ yǒu yì zhī gǒu.|Yes, I have a dog."],
    ["你属什么？|nǐ shǔ shén me?|What's your zodiac animal?", "我属马。|wǒ shǔ mǎ.|I'm a Horse."],
    ["熊猫吃什么？|xióng māo chī shén me?|What do pandas eat?", "熊猫吃竹子。|xióng māo chī zhú zi.|Pandas eat bamboo."],
  ]),
  L(17, "Nature", "大自然", "dà zì rán", "🏞️", [
    "山|shān|Mountain|⛰️",
    "河|hé|River|🏞️",
    "海|hǎi|Sea|🌊",
    "湖|hú|Lake|🛶",
    "树|shù|Tree|🌳",
    "花|huā|Flower|🌸",
    "草|cǎo|Grass|🌱",
    "太阳|tài yáng|Sun|☀️",
    "月亮|yuè liang|Moon|🌙",
    "星星|xīng xing|Stars|⭐",
  ], [
    "这里的风景很美。|zhè lǐ de fēng jǐng hěn měi.|The scenery here is beautiful.|🏞️",
    "我们去爬山吧。|wǒ men qù pá shān ba.|Let's go hiking.|🥾",
    "今天晚上的月亮很圆。|jīn tiān wǎn shang de yuè liang hěn yuán.|The moon is full tonight.|🌕",
    "公园里有很多花。|gōng yuán lǐ yǒu hěn duō huā.|There are lots of flowers in the park.|💐",
    "太阳出来了。|tài yáng chū lái le.|The sun has come out.|🌅",
    "我喜欢在海边散步。|wǒ xǐ huan zài hǎi biān sàn bù.|I like walking by the sea.|🏖️",
  ], [
    ["你喜欢山还是海？|nǐ xǐ huan shān hái shi hǎi?|Mountains or the sea?", "我更喜欢海。|wǒ gèng xǐ huan hǎi.|I prefer the sea."],
    ["中国最长的河是什么？|zhōng guó zuì cháng de hé shì shén me?|What's China's longest river?", "是长江。|shì cháng jiāng.|The Yangtze."],
    ["这是什么花？|zhè shì shén me huā?|What flower is this?", "这是荷花。|zhè shì hé huā.|It's a lotus."],
    ["天上有星星吗？|tiān shang yǒu xīng xing ma?|Are there stars out?", "有，很多！|yǒu, hěn duō!|Yes, lots!"],
  ]),
  L(18, "Seasons", "四季", "sì jì", "🍂", [
    "季节|jì jié|Season|🗓️",
    "春天|chūn tiān|Spring|🌸",
    "夏天|xià tiān|Summer|☀️",
    "秋天|qiū tiān|Autumn|🍂",
    "冬天|dōng tiān|Winter|❄️",
    "下雪|xià xuě|To snow|🌨️",
    "刮风|guā fēng|Windy|🌬️",
    "暖和|nuǎn huo|Warm|🌤️",
    "凉快|liáng kuai|Cool|🍃",
    "温度|wēn dù|Temperature|🌡️",
  ], [
    "春天来了，花开了。|chūn tiān lái le, huā kāi le.|Spring is here; flowers are blooming.|🌷",
    "北京的冬天很冷。|běi jīng de dōng tiān hěn lěng.|Beijing winters are cold.|🥶",
    "秋天是最好的季节。|qiū tiān shì zuì hǎo de jì jié.|Autumn is the best season.|🍁",
    "夏天我们去游泳。|xià tiān wǒ men qù yóu yǒng.|In summer we go swimming.|🏊",
    "今天零下五度。|jīn tiān líng xià wǔ dù.|It's minus five today.|🌡️",
    "外面刮大风。|wài miàn guā dà fēng.|It's very windy outside.|💨",
  ], [
    ["你最喜欢哪个季节？|nǐ zuì xǐ huan nǎ ge jì jié?|Which season do you like best?", "我最喜欢春天。|wǒ zuì xǐ huan chūn tiān.|Spring."],
    ["你们那里冬天下雪吗？|nǐ men nà lǐ dōng tiān xià xuě ma?|Does it snow there in winter?", "下，雪很大。|xià, xuě hěn dà.|Yes, heavily."],
    ["今天多少度？|jīn tiān duō shao dù?|What's the temperature today?", "二十五度，很暖和。|èr shí wǔ dù, hěn nuǎn huo.|Twenty-five, nice and warm."],
    ["秋天天气怎么样？|qiū tiān tiān qì zěn me yàng?|What's autumn weather like?", "不冷不热，很凉快。|bù lěng bú rè, hěn liáng kuai.|Not cold, not hot — cool."],
  ]),
  L(19, "Hobbies", "爱好", "ài hào", "🎸", [
    "爱好|ài hào|Hobby|💖",
    "唱歌|chàng gē|Sing|🎤",
    "跳舞|tiào wǔ|Dance|💃",
    "画画|huà huà|Draw / paint|🎨",
    "看书|kàn shū|Read|📖",
    "旅游|lǚ yóu|Travel|🧳",
    "拍照|pāi zhào|Take photos|📷",
    "听音乐|tīng yīn yuè|Listen to music|🎧",
    "玩游戏|wán yóu xì|Play games|🎮",
    "做饭|zuò fàn|Cook|🍳",
  ], [
    "我的爱好是看书。|wǒ de ài hào shì kàn shū.|My hobby is reading.|📚",
    "周末我喜欢去旅游。|zhōu mò wǒ xǐ huan qù lǚ yóu.|At weekends I like to travel.|✈️",
    "她唱歌唱得很好。|tā chàng gē chàng de hěn hǎo.|She sings really well.|🎶",
    "我们一起去跳舞吧！|wǒ men yì qǐ qù tiào wǔ ba!|Let's go dancing!|🪩",
    "我对画画很感兴趣。|wǒ duì huà huà hěn gǎn xìng qù.|I'm very interested in painting.|🖌️",
    "有空的时候，我听音乐。|yǒu kòng de shí hou, wǒ tīng yīn yuè.|When I'm free, I listen to music.|🎧",
  ], [
    ["你有什么爱好？|nǐ yǒu shén me ài hào?|What are your hobbies?", "我喜欢拍照和旅游。|wǒ xǐ huan pāi zhào hé lǚ yóu.|Photography and travel."],
    ["你会跳舞吗？|nǐ huì tiào wǔ ma?|Can you dance?", "会一点。|huì yì diǎn.|A little."],
    ["周末你常常做什么？|zhōu mò nǐ cháng cháng zuò shén me?|What do you usually do at weekends?", "我常常在家看书。|wǒ cháng cháng zài jiā kàn shū.|I often read at home."],
    ["你喜欢听什么音乐？|nǐ xǐ huan tīng shén me yīn yuè?|What music do you like?", "我喜欢流行音乐。|wǒ xǐ huan liú xíng yīn yuè.|I like pop."],
  ]),
  L(20, "Sports", "运动", "yùn dòng", "⚽", [
    "运动|yùn dòng|Sport / exercise|🏃",
    "跑步|pǎo bù|Running|🏃",
    "游泳|yóu yǒng|Swimming|🏊",
    "足球|zú qiú|Football|⚽",
    "篮球|lán qiú|Basketball|🏀",
    "乒乓球|pīng pāng qiú|Table tennis|🏓",
    "太极拳|tài jí quán|Tai chi|🥋",
    "骑自行车|qí zì xíng chē|Cycling|🚴",
    "比赛|bǐ sài|Match / competition|🏆",
    "健身房|jiàn shēn fáng|Gym|🏋️",
  ], [
    "我每天早上跑步。|wǒ měi tiān zǎo shang pǎo bù.|I run every morning.|🌅",
    "我们去打篮球吧！|wǒ men qù dǎ lán qiú ba!|Let's play basketball!|🏀",
    "你踢足球踢得真好！|nǐ tī zú qiú tī de zhēn hǎo!|You play football really well!|⚽",
    "爷爷每天打太极拳。|yé ye měi tiān dǎ tài jí quán.|Grandpa does tai chi every day.|🧘",
    "今天的比赛谁赢了？|jīn tiān de bǐ sài shéi yíng le?|Who won today's match?|🏆",
    "运动对身体很好。|yùn dòng duì shēn tǐ hěn hǎo.|Exercise is good for you.|💪",
  ], [
    ["你喜欢什么运动？|nǐ xǐ huan shén me yùn dòng?|What sports do you like?", "我喜欢游泳。|wǒ xǐ huan yóu yǒng.|I like swimming."],
    ["你会打乒乓球吗？|nǐ huì dǎ pīng pāng qiú ma?|Can you play table tennis?", "会，我打得不错。|huì, wǒ dǎ de bú cuò.|Yes, I'm pretty good."],
    ["你多久去一次健身房？|nǐ duō jiǔ qù yí cì jiàn shēn fáng?|How often do you go to the gym?", "一个星期三次。|yí ge xīng qī sān cì.|Three times a week."],
    ["比赛几点开始？|bǐ sài jǐ diǎn kāi shǐ?|When does the match start?", "晚上七点。|wǎn shang qī diǎn.|Seven p.m."],
  ]),
];

/** Split "汉字|pīn yīn|English|icon". */
export const parts = (s: string) => {
  const [hanzi, pinyin, english, icon = ""] = s.split("|");
  return { hanzi, pinyin, english, icon };
};
