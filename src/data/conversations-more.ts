// More branching conversations in a compact form.
// Each line is "汉字|pīn yīn|English". A reply is [line, next] or [line, "!hint"] for a mistake.
import type { SceneId } from "../components/Scenes";
import type { Line } from "../types";
import type { Conversation, TalkNode } from "./conversations";

const t = (s: string): Line => { const [hanzi, pinyin, english] = s.split("|"); return { hanzi, pinyin, english }; };

type N = [npc: string, replies?: [string, string][]];

function C(
  id: string, title: string, chinese: string, level: Conversation["level"],
  npc: [name: string, glyph: string, color: string, cast: string], icon: string, scene: SceneId, intro: string,
  nodes: Record<string, N>
): Conversation {
  const out: Record<string, TalkNode> = {};
  for (const [k, [line, replies]] of Object.entries(nodes)) {
    out[k] = {
      npc: t(line),
      replies: replies?.map(([say, r]) => (r.startsWith("!") ? { say: t(say), bad: r.slice(1) } : { say: t(say), next: r })),
    };
  }
  const [name, glyph, color, cast] = npc;
  return { id, title, chinese, level, npc: { name, glyph, color, cast }, icon, scene, intro, nodes: out };
}

export const MORE_CONVERSATIONS: Conversation[] = [
  C("doctor", "At the doctor's", "看医生", "Beginner", ["Dr. Wang", "医", "#2f8a5b", "doctor"], "🩺", "hospital",
    "You've felt awful since yesterday. The doctor looks up from her desk.", {
    start: ["你好，请坐。你哪里不舒服？|nǐ hǎo, qǐng zuò. nǐ nǎ lǐ bù shū fu?|Hello, have a seat. What's the trouble?", [
      ["我头疼，还发烧。|wǒ tóu téng, hái fā shāo.|I have a headache and a fever.", "when"],
      ["我很高兴。|wǒ hěn gāo xìng.|I'm very happy.", "!The doctor asked what's wrong. Try 我头疼 (I have a headache)."],
      ["我要一杯咖啡。|wǒ yào yì bēi kā fēi.|I'd like a coffee.", "!This isn't a café! Describe your symptoms: 我…疼."],
    ]],
    when: ["什么时候开始的？|shén me shí hou kāi shǐ de?|When did it start?", [
      ["昨天晚上开始的。|zuó tiān wǎn shang kāi shǐ de.|Last night.", "advice"],
      ["我二十五岁。|wǒ èr shí wǔ suì.|I'm twenty-five.", "!That's your age. 什么时候 asks when — try 昨天 (yesterday)."],
      ["在医院。|zài yī yuàn.|At the hospital.", "!That's where, not when. Use a time word like 昨天晚上."],
    ]],
    advice: ["你感冒了。这是药，一天吃三次。|nǐ gǎn mào le. zhè shì yào, yì tiān chī sān cì.|You have a cold. Here's medicine — three times a day.", [
      ["好的，谢谢医生！|hǎo de, xiè xie yī shēng!|Okay, thank you, doctor!", "end"],
      ["一天吃三十次？|yì tiān chī sān shí cì?|Thirty times a day?", "!三次 is three times, not thirty (三十)."],
      ["我不吃。|wǒ bù chī.|I won't take it.", "!Be polite — thank the doctor: 谢谢医生."],
    ]],
    end: ["不客气。多喝水，多休息！|bú kè qi. duō hē shuǐ, duō xiū xi!|You're welcome. Drink water and rest!"],
  }),
  C("hotel", "Checking in", "酒店入住", "Beginner", ["Receptionist", "店", "#6c5ce7", "receptionist"], "🏨", "hotel",
    "After a long flight you arrive at your hotel's front desk.", {
    start: ["晚上好！欢迎光临。请问您有预订吗？|wǎn shang hǎo! huān yíng guāng lín. qǐng wèn nín yǒu yù dìng ma?|Good evening! Welcome. Do you have a reservation?", [
      ["有，我姓史密斯。|yǒu, wǒ xìng shǐ mì sī.|Yes, my surname is Smith.", "passport"],
      ["我饿了。|wǒ è le.|I'm hungry.", "!First answer the question: 有 (yes) or 没有 (no)."],
      ["再见！|zài jiàn!|Goodbye!", "!You just arrived! Say 有 and give your surname: 我姓…"],
    ]],
    passport: ["好的。请给我看一下您的护照。|hǎo de. qǐng gěi wǒ kàn yí xià nín de hù zhào.|Certainly. May I see your passport?", [
      ["给您。|gěi nín.|Here you are.", "room"],
      ["我没有手。|wǒ méi yǒu shǒu.|I don't have hands.", "!护照 is passport. Hand it over: 给您."],
      ["不用谢。|bú yòng xiè.|No need to thank me.", "!They asked to see your passport. Say 给您 (here you are)."],
    ]],
    room: ["您的房间是八零八。早饭七点开始。|nín de fáng jiān shì bā líng bā. zǎo fàn qī diǎn kāi shǐ.|Your room is 808. Breakfast starts at seven.", [
      ["请问，有无线网吗？|qǐng wèn, yǒu wú xiàn wǎng ma?|Is there Wi-Fi?", "wifi"],
      ["八点开始吗？|bā diǎn kāi shǐ ma?|It starts at eight?", "!Listen again: 七点 is seven o'clock."],
      ["我不要房间。|wǒ bú yào fáng jiān.|I don't want a room.", "!You need somewhere to sleep! Ask about Wi-Fi: 有无线网吗？"],
    ]],
    wifi: ["有，密码在房卡上。祝您住得愉快！|yǒu, mì mǎ zài fáng kǎ shang. zhù nín zhù de yú kuài!|Yes, the password is on your key card. Enjoy your stay!", [
      ["谢谢，晚安！|xiè xie, wǎn ān!|Thanks, good night!", "end"],
      ["早上好！|zǎo shang hǎo!|Good morning!", "!It's evening — say 晚安 (good night)."],
      ["对不起。|duì bu qǐ.|Sorry.", "!Nothing to apologise for — say 谢谢."],
    ]],
    end: ["晚安！电梯在您的右边。|wǎn ān! diàn tī zài nín de yòu biān.|Good night! The lift is on your right."],
  }),
  C("bank", "Changing money", "在银行换钱", "Intermediate", ["Bank clerk", "银", "#2c3e66", "clerk"], "🏦", "bank",
    "You need some cash in renminbi. You take a number and go to the counter.", {
    start: ["您好，请问您要办什么业务？|nín hǎo, qǐng wèn nín yào bàn shén me yè wù?|Hello, what can I do for you?", [
      ["我想换钱。|wǒ xiǎng huàn qián.|I'd like to exchange money.", "amount"],
      ["我想换衣服。|wǒ xiǎng huàn yī fu.|I'd like to change clothes.", "!换衣服 is changing clothes. You want 换钱 (exchange money)."],
      ["我想睡觉。|wǒ xiǎng shuì jiào.|I want to sleep.", "!Tell the clerk your business: 我想换钱."],
    ]],
    amount: ["您要换多少？|nín yào huàn duō shao?|How much would you like to exchange?", [
      ["换五百美元。|huàn wǔ bǎi měi yuán.|Five hundred US dollars.", "rate"],
      ["我很好。|wǒ hěn hǎo.|I'm fine.", "!多少 asks how much. Give an amount: 五百美元."],
      ["在北京。|zài běi jīng.|In Beijing.", "!That's a place. Give an amount of money."],
    ]],
    rate: ["今天的汇率是七块一。请在这里签字。|jīn tiān de huì lǜ shì qī kuài yī. qǐng zài zhè lǐ qiān zì.|Today's rate is 7.1. Please sign here.", [
      ["好的，签在这里吗？|hǎo de, qiān zài zhè lǐ ma?|Okay — sign here?", "done"],
      ["我不会写字。|wǒ bú huì xiě zì.|I can't write.", "!Just sign — ask 签在这里吗？"],
      ["汇率是什么颜色？|huì lǜ shì shén me yán sè?|What colour is the rate?", "!汇率 is the exchange rate — it has no colour!"],
    ]],
    done: ["对。这是三千五百五十块，请数一下。|duì. zhè shì sān qiān wǔ bǎi wǔ shí kuài, qǐng shǔ yí xià.|Yes. Here's 3,550 yuan — please count it.", [
      ["没问题，谢谢！|méi wèn tí, xiè xie!|All correct, thank you!", "end"],
      ["太贵了！|tài guì le!|Too expensive!", "!You're not buying anything. Just say 没问题，谢谢."],
      ["请再给我一百。|qǐng zài gěi wǒ yì bǎi.|Give me a hundred more.", "!That's not how banks work! Say 谢谢."],
    ]],
    end: ["不客气，欢迎再来！|bú kè qi, huān yíng zài lái!|You're welcome, come again!"],
  }),
  C("trainticket", "Buying a train ticket", "买火车票", "Intermediate", ["Ticket seller", "票", "#b8312f", "clerk"], "🚄", "station",
    "You're at Beijing South station, heading to Shanghai.", {
    start: ["你好，去哪里？|nǐ hǎo, qù nǎ lǐ?|Hello, where to?", [
      ["我去上海。|wǒ qù shàng hǎi.|To Shanghai.", "when"],
      ["我是学生。|wǒ shì xué sheng.|I'm a student.", "!去哪里 asks where you're going. Answer 我去…"],
      ["我不知道。|wǒ bù zhī dào.|I don't know.", "!You know! You're heading to Shanghai: 我去上海."],
    ]],
    when: ["什么时候走？|shén me shí hou zǒu?|When are you leaving?", [
      ["今天下午，越早越好。|jīn tiān xià wǔ, yuè zǎo yuè hǎo.|This afternoon — the earlier the better.", "seat"],
      ["坐火车。|zuò huǒ chē.|By train.", "!That's how, not when. Try 今天下午."],
      ["一张票。|yì zhāng piào.|One ticket.", "!They asked when. Give a time: 今天下午."],
    ]],
    seat: ["两点的高铁还有票。二等座还是一等座？|liǎng diǎn de gāo tiě hái yǒu piào. èr děng zuò hái shi yī děng zuò?|There are seats on the two o'clock train. Second or first class?", [
      ["二等座，一张。|èr děng zuò, yì zhāng.|Second class, one ticket.", "pay"],
      ["我要站着。|wǒ yào zhàn zhe.|I want to stand.", "!Pick a class: 二等座 (second) or 一等座 (first)."],
      ["三等座。|sān děng zuò.|Third class.", "!There's no third class on high-speed rail. Choose 二等座."],
    ]],
    pay: ["五百五十三块。请给我您的护照。|wǔ bǎi wǔ shí sān kuài. qǐng gěi wǒ nín de hù zhào.|That's 553 yuan. Your passport, please.", [
      ["给你。可以用手机付吗？|gěi nǐ. kě yǐ yòng shǒu jī fù ma?|Here. Can I pay by phone?", "end"],
      ["太便宜了！|tài pián yi le!|That's so cheap!", "!Hand over your passport (给你) and ask about paying."],
      ["我没有护照。|wǒ méi yǒu hù zhào.|I don't have a passport.", "!You need it to buy train tickets in China. Say 给你."],
    ]],
    end: ["可以，请扫这里。一路平安！|kě yǐ, qǐng sǎo zhè lǐ. yí lù píng ān!|Sure, scan here. Have a safe trip!"],
  }),
  C("coffee", "Ordering coffee", "点咖啡", "Beginner", ["Barista", "咖", "#3f7d6e", "barista"], "☕", "cafe",
    "A cosy café with the smell of fresh coffee. The barista smiles.", {
    start: ["你好！要喝点什么？|nǐ hǎo! yào hē diǎn shén me?|Hi! What would you like to drink?", [
      ["我要一杯拿铁。|wǒ yào yì bēi ná tiě.|A latte, please.", "size"],
      ["我要一本书。|wǒ yào yì běn shū.|I'd like a book.", "!This is a café — order a drink: 一杯拿铁."],
      ["我不渴。|wǒ bù kě.|I'm not thirsty.", "!Then why are you here? Order: 我要一杯…"],
    ]],
    size: ["大杯还是中杯？热的还是冰的？|dà bēi hái shi zhōng bēi? rè de hái shi bīng de?|Large or medium? Hot or iced?", [
      ["中杯，热的。|zhōng bēi, rè de.|Medium, hot.", "here"],
      ["红色的。|hóng sè de.|A red one.", "!Choose a size (大杯/中杯) and hot (热) or iced (冰)."],
      ["是的。|shì de.|Yes.", "!It's an either/or question — pick one: 中杯，热的."],
    ]],
    here: ["在这里喝还是带走？|zài zhè lǐ hē hái shi dài zǒu?|For here or to go?", [
      ["带走，谢谢。|dài zǒu, xiè xie.|To go, thanks.", "end"],
      ["我喝两杯。|wǒ hē liǎng bēi.|I'll drink two.", "!Choose 在这里喝 (for here) or 带走 (to go)."],
      ["我不知道这里。|wǒ bù zhī dào zhè lǐ.|I don't know here.", "!Simply say 带走 (to go) or 在这里喝 (for here)."],
    ]],
    end: ["好的，一共三十二块。请稍等！|hǎo de, yí gòng sān shí èr kuài. qǐng shāo děng!|Okay, thirty-two yuan. Just a moment!"],
  }),
  C("clothes", "Trying on clothes", "买衣服", "Beginner", ["Shop assistant", "衣", "#b03a5b", "girl"], "👗", "boutique",
    "You spot a jacket you like in a clothing shop.", {
    start: ["欢迎光临！喜欢可以试一试。|huān yíng guāng lín! xǐ huan kě yǐ shì yi shì.|Welcome! Feel free to try things on.", [
      ["这件可以试一下吗？|zhè jiàn kě yǐ shì yí xià ma?|Can I try this one on?", "size"],
      ["这件多少岁？|zhè jiàn duō shao suì?|How old is this?", "!Clothes don't have an age! Ask to try it: 可以试一下吗？"],
      ["我要买房子。|wǒ yào mǎi fáng zi.|I want to buy a house.", "!Wrong shop! Ask to try the jacket on."],
    ]],
    size: ["当然可以。你穿什么号？|dāng rán kě yǐ. nǐ chuān shén me hào?|Of course. What size are you?", [
      ["我穿中号。|wǒ chuān zhōng hào.|I'm a medium.", "fit"],
      ["我穿鞋。|wǒ chuān xié.|I wear shoes.", "!号 means size: 大号, 中号, 小号."],
      ["我是美国人。|wǒ shì měi guó rén.|I'm American.", "!They asked your size: 我穿中号."],
    ]],
    fit: ["怎么样？合适吗？|zěn me yàng? hé shì ma?|How is it? Does it fit?", [
      ["有点大，有小一点的吗？|yǒu diǎn dà, yǒu xiǎo yì diǎn de ma?|A bit big — is there a smaller one?", "price"],
      ["很好吃！|hěn hǎo chī!|It's delicious!", "!好吃 is for food. For clothes say 合适 or 有点大."],
      ["明天见。|míng tiān jiàn.|See you tomorrow.", "!Tell them how it fits: 有点大 (a bit big)."],
    ]],
    price: ["有，这件小号你试试。打八折，两百四。|yǒu, zhè jiàn xiǎo hào nǐ shì shi. dǎ bā zhé, liǎng bǎi sì.|Yes, try this small. It's 20% off — 240.", [
      ["正合适！我要了。|zhèng hé shì! wǒ yào le.|Perfect fit! I'll take it.", "end"],
      ["八折是八块吗？|bā zhé shì bā kuài ma?|Is 八折 eight yuan?", "!打八折 means you pay 80% — 20% off."],
      ["我不喜欢衣服。|wǒ bù xǐ huan yī fu.|I don't like clothes.", "!It fits! Say 我要了 (I'll take it)."],
    ]],
    end: ["好的，这边付款。谢谢光临！|hǎo de, zhè biān fù kuǎn. xiè xie guāng lín!|Great, pay over here. Thanks for coming!"],
  }),
  C("directions", "Asking the way", "问路", "Beginner", ["Grandpa Zhao", "赵", "#7f8c8d", "grandpa"], "🧭", "park",
    "You're lost looking for the museum. An old man is resting on a park bench.", {
    start: ["小伙子，你找什么？|xiǎo huǒ zi, nǐ zhǎo shén me?|Young one, what are you looking for?", [
      ["请问，博物馆怎么走？|qǐng wèn, bó wù guǎn zěn me zǒu?|Excuse me, how do I get to the museum?", "far"],
      ["我找我的猫。|wǒ zhǎo wǒ de māo.|I'm looking for my cat.", "!You're looking for the museum: 博物馆怎么走？"],
      ["我不找。|wǒ bù zhǎo.|I'm not looking.", "!You are lost! Ask: 博物馆怎么走？"],
    ]],
    far: ["博物馆啊，不远。一直往前走，到红绿灯往左拐。|bó wù guǎn a, bù yuǎn. yì zhí wǎng qián zǒu, dào hóng lǜ dēng wǎng zuǒ guǎi.|The museum? Not far. Go straight, then left at the traffic lights.", [
      ["到红绿灯往左拐，对吗？|dào hóng lǜ dēng wǎng zuǒ guǎi, duì ma?|Left at the lights, right?", "time"],
      ["往右拐，对吗？|wǎng yòu guǎi, duì ma?|Turn right, right?", "!He said 左 (left), not 右 (right)."],
      ["红绿灯是什么颜色？|hóng lǜ dēng shì shén me yán sè?|What colour are the lights?", "!红绿灯 are traffic lights. Check the turn: 往左拐，对吗？"],
    ]],
    time: ["对。走路大概十分钟。|duì. zǒu lù dà gài shí fēn zhōng.|Right. About ten minutes' walk.", [
      ["太谢谢您了！|tài xiè xie nín le!|Thank you so much!", "end"],
      ["十个小时？|shí ge xiǎo shí?|Ten hours?", "!十分钟 is ten minutes, not hours."],
      ["没关系。|méi guān xi.|Never mind.", "!He helped you — thank him: 太谢谢您了！"],
    ]],
    end: ["不客气，路上小心！|bú kè qi, lù shang xiǎo xīn!|You're welcome — take care on the way!"],
  }),
  C("plans", "Making weekend plans", "周末计划", "Beginner", ["Da Wei", "伟", "#00b894", "friend"], "📅", "park",
    "Your friend Da Wei bumps into you in the park.", {
    start: ["嘿！这个周末你有空吗？|hēi! zhè ge zhōu mò nǐ yǒu kòng ma?|Hey! Are you free this weekend?", [
      ["有空，怎么了？|yǒu kòng, zěn me le?|Yes, why?", "invite"],
      ["我有一个空杯子。|wǒ yǒu yí ge kōng bēi zi.|I have an empty cup.", "!有空 means having free time. Answer 有空 or 没空."],
      ["我叫大伟。|wǒ jiào dà wěi.|My name is Da Wei.", "!That's his name! Say whether you're free: 有空."],
    ]],
    invite: ["我们去爬山吧！星期六早上怎么样？|wǒ men qù pá shān ba! xīng qī liù zǎo shang zěn me yàng?|Let's go hiking! How about Saturday morning?", [
      ["好主意！几点见？|hǎo zhǔ yi! jǐ diǎn jiàn?|Good idea! What time?", "time"],
      ["我不会爬树。|wǒ bú huì pá shù.|I can't climb trees.", "!爬山 is hiking (climbing mountains), not trees!"],
      ["星期六是什么？|xīng qī liù shì shén me?|What's Saturday?", "!星期六 is Saturday. Agree: 好主意！"],
    ]],
    time: ["七点在地铁站见，好吗？|qī diǎn zài dì tiě zhàn jiàn, hǎo ma?|Meet at the subway station at seven, okay?", [
      ["太早了！八点吧。|tài zǎo le! bā diǎn ba.|Too early! Let's say eight.", "deal"],
      ["好的，在飞机上见。|hǎo de, zài fēi jī shang jiàn.|Okay, see you on the plane.", "!He said 地铁站 (subway station), not a plane."],
      ["我七岁。|wǒ qī suì.|I'm seven.", "!七点 is seven o'clock, not seven years old."],
    ]],
    deal: ["好吧，八点。别迟到！|hǎo ba, bā diǎn. bié chí dào!|Fine, eight. Don't be late!", [
      ["一定！星期六见！|yí dìng! xīng qī liù jiàn!|Definitely! See you Saturday!", "end"],
      ["我一定迟到。|wǒ yí dìng chí dào.|I'll definitely be late.", "!Ha! Promise not to be: 一定！星期六见！"],
      ["星期一见！|xīng qī yī jiàn!|See you Monday!", "!You're meeting on Saturday — 星期六见！"],
    ]],
    end: ["哈哈，星期六见！|hā ha, xīng qī liù jiàn!|Haha, see you Saturday!"],
  }),
  C("newjob", "First day at work", "上班第一天", "Intermediate", ["Ms. Chen", "陈", "#2d3436", "colleague"], "💼", "office",
    "It's your first morning at a Shanghai company. A colleague comes over.", {
    start: ["你就是新同事吧？我姓陈，欢迎你！|nǐ jiù shì xīn tóng shì ba? wǒ xìng chén, huān yíng nǐ!|You must be our new colleague? I'm Chen — welcome!", [
      ["陈老师好！以后请多关照。|chén lǎo shī hǎo! yǐ hòu qǐng duō guān zhào.|Hello Ms. Chen! I look forward to working with you.", "desk"],
      ["我不是同事。|wǒ bú shì tóng shì.|I'm not a colleague.", "!You are! Greet her and say 请多关照."],
      ["你几岁？|nǐ jǐ suì?|How old are you?", "!Not polite to ask a colleague's age right away."],
    ]],
    desk: ["这是你的办公桌。电脑密码我写在纸上了。|zhè shì nǐ de bàn gōng zhuō. diàn nǎo mì mǎ wǒ xiě zài zhǐ shang le.|This is your desk. I wrote your computer password on this paper.", [
      ["太好了，谢谢！几点开会？|tài hǎo le, xiè xie! jǐ diǎn kāi huì?|Great, thanks! What time is the meeting?", "meeting"],
      ["我不要电脑。|wǒ bú yào diàn nǎo.|I don't want a computer.", "!You'll need it! Thank her and ask about the meeting."],
      ["纸很好吃。|zhǐ hěn hǎo chī.|The paper is tasty.", "!Don't eat the password! Say 谢谢."],
    ]],
    meeting: ["十点在三楼开会。中午我们一起吃饭吧。|shí diǎn zài sān lóu kāi huì. zhōng wǔ wǒ men yì qǐ chī fàn ba.|Meeting at ten on the third floor. Let's have lunch together.", [
      ["好啊，我请客！|hǎo a, wǒ qǐng kè!|Sure, my treat!", "end"],
      ["我十点睡觉。|wǒ shí diǎn shuì jiào.|I sleep at ten.", "!Not on your first day! Accept lunch: 好啊."],
      ["三楼在哪个国家？|sān lóu zài nǎ ge guó jiā?|Which country is the third floor in?", "!三楼 is the third floor of this building. Accept the lunch invite."],
    ]],
    end: ["哈哈，第一天应该我请你！|hā ha, dì yī tiān yīng gāi wǒ qǐng nǐ!|Haha, on your first day, it's my treat!"],
  }),
  C("pharmacy", "At the pharmacy", "在药店", "Beginner", ["Pharmacist", "药", "#2f8a5b", "pharmacist"], "💊", "pharmacy",
    "Your throat is sore. You walk into a pharmacy with a green cross outside.", {
    start: ["你好，需要什么？|nǐ hǎo, xū yào shén me?|Hello, what do you need?", [
      ["我嗓子疼，有什么药吗？|wǒ sǎng zi téng, yǒu shén me yào ma?|My throat hurts — is there medicine for it?", "allergy"],
      ["我要一个西瓜。|wǒ yào yí ge xī guā.|I'd like a watermelon.", "!It's a pharmacy. Describe your symptom: 我嗓子疼."],
      ["我不需要。|wǒ bù xū yào.|I don't need anything.", "!You need throat medicine: 我嗓子疼."],
    ]],
    allergy: ["你对什么药过敏吗？|nǐ duì shén me yào guò mǐn ma?|Are you allergic to any medicine?", [
      ["没有，我不过敏。|méi yǒu, wǒ bú guò mǐn.|No, I'm not allergic.", "how"],
      ["我对中文过敏。|wǒ duì zhōng wén guò mǐn.|I'm allergic to Chinese.", "!Ha! Answer about medicine: 没有，我不过敏."],
      ["我二十岁。|wǒ èr shí suì.|I'm twenty.", "!过敏 means allergic. Say 我不过敏."],
    ]],
    how: ["这个药一天吃两次，一次一片。|zhè ge yào yì tiān chī liǎng cì, yí cì yí piàn.|Take this twice a day, one tablet each time.", [
      ["一天两次，一次一片。好的！|yì tiān liǎng cì, yí cì yí piàn. hǎo de!|Twice a day, one tablet. Got it!", "end"],
      ["一次十片？|yí cì shí piàn?|Ten tablets each time?", "!一片 is one tablet. Never ten!"],
      ["我不喜欢吃药。|wǒ bù xǐ huan chī yào.|I don't like medicine.", "!Nobody does — but repeat the dose to confirm."],
    ]],
    end: ["对。多喝温水，早日康复！|duì. duō hē wēn shuǐ, zǎo rì kāng fù!|Right. Drink warm water — get well soon!"],
  }),
  C("lostwallet", "Reporting a lost wallet", "丢了钱包", "Intermediate", ["Officer Liu", "警", "#1e2a44", "police"], "👮", "police",
    "Your wallet vanished on the subway. You go to the police station.", {
    start: ["你好，有什么事吗？|nǐ hǎo, yǒu shén me shì ma?|Hello, what's the matter?", [
      ["我的钱包丢了。|wǒ de qián bāo diū le.|I've lost my wallet.", "where"],
      ["我想买一辆警车。|wǒ xiǎng mǎi yí liàng jǐng chē.|I want to buy a police car.", "!You're here to report your wallet: 我的钱包丢了."],
      ["没事。|méi shì.|Nothing.", "!Something happened! Say 我的钱包丢了."],
    ]],
    where: ["在哪里丢的？|zài nǎ lǐ diū de?|Where did you lose it?", [
      ["在地铁上，大概一个小时以前。|zài dì tiě shang, dà gài yí ge xiǎo shí yǐ qián.|On the subway, about an hour ago.", "what"],
      ["钱包是我的。|qián bāo shì wǒ de.|The wallet is mine.", "!在哪里 asks where. Say 在地铁上."],
      ["我不想说。|wǒ bù xiǎng shuō.|I don't want to say.", "!The officer needs to know where: 在地铁上."],
    ]],
    what: ["钱包是什么样的？里面有什么？|qián bāo shì shén me yàng de? lǐ miàn yǒu shén me?|What does it look like? What was inside?", [
      ["黑色的，里面有银行卡和两百块钱。|hēi sè de, lǐ miàn yǒu yín háng kǎ hé liǎng bǎi kuài qián.|It's black, with a bank card and 200 yuan.", "phone"],
      ["它很可爱。|tā hěn kě ài.|It's very cute.", "!Give useful details: colour and contents."],
      ["里面有一只猫。|lǐ miàn yǒu yì zhī māo.|There's a cat inside.", "!Hopefully not! Describe the colour and contents."],
    ]],
    phone: ["好的，请留一下你的电话号码。找到了我们给你打电话。|hǎo de, qǐng liú yí xià nǐ de diàn huà hào mǎ. zhǎo dào le wǒ men gěi nǐ dǎ diàn huà.|Okay, please leave your number. We'll call if we find it.", [
      ["好的，太感谢了！|hǎo de, tài gǎn xiè le!|Okay, thank you so much!", "end"],
      ["我没有电话号码，我有手。|wǒ méi yǒu diàn huà hào mǎ, wǒ yǒu shǒu.|I have no phone number; I have hands.", "!Just thank the officer and leave your number."],
      ["你给我钱吧。|nǐ gěi wǒ qián ba.|You give me money.", "!The police don't replace wallets! Thank the officer."],
    ]],
    end: ["不客气。别着急，很多钱包都能找到。|bú kè qi. bié zháo jí, hěn duō qián bāo dōu néng zhǎo dào.|You're welcome. Don't worry — lots of wallets get found."],
  }),
  C("checkin", "Airport check-in", "机场值机", "Intermediate", ["Check-in agent", "机", "#1e6fb8", "receptionist"], "✈️", "airport",
    "You're flying home from Beijing Capital Airport.", {
    start: ["您好，请出示您的护照。去哪里？|nín hǎo, qǐng chū shì nín de hù zhào. qù nǎ lǐ?|Hello, your passport please. Where to?", [
      ["给您。我去伦敦。|gěi nín. wǒ qù lún dūn.|Here. I'm going to London.", "bags"],
      ["我去厕所。|wǒ qù cè suǒ.|I'm going to the toilet.", "!They mean your flight's destination: 我去伦敦."],
      ["我没有去。|wǒ méi yǒu qù.|I didn't go.", "!Hand over your passport (给您) and name your destination."],
    ]],
    bags: ["有几件行李要托运？|yǒu jǐ jiàn xíng li yào tuō yùn?|How many bags are you checking?", [
      ["一件。|yí jiàn.|One.", "seat"],
      ["我有三个朋友。|wǒ yǒu sān ge péng you.|I have three friends.", "!行李 is luggage. Give a number: 一件."],
      ["行李很好看。|xíng li hěn hǎo kàn.|The luggage is pretty.", "!Just say how many: 一件."],
    ]],
    seat: ["您要靠窗还是靠过道的座位？|nín yào kào chuāng hái shi kào guò dào de zuò wèi?|Window or aisle seat?", [
      ["靠窗的，谢谢。|kào chuāng de, xiè xie.|Window, please.", "gate"],
      ["我要站着。|wǒ yào zhàn zhe.|I'll stand.", "!Not on a plane! Choose 靠窗 or 靠过道."],
      ["我要两个座位。|wǒ yào liǎng ge zuò wèi.|I want two seats.", "!You only need one — choose window or aisle."],
    ]],
    gate: ["这是您的登机牌。二十八号登机口，十点开始登机。|zhè shì nín de dēng jī pái. èr shí bā hào dēng jī kǒu, shí diǎn kāi shǐ dēng jī.|Here's your boarding pass. Gate 28, boarding at ten.", [
      ["二十八号登机口，谢谢！|èr shí bā hào dēng jī kǒu, xiè xie!|Gate 28, thank you!", "end"],
      ["八号登机口？|bā hào dēng jī kǒu?|Gate 8?", "!She said 二十八 — twenty-eight."],
      ["我不想登机。|wǒ bù xiǎng dēng jī.|I don't want to board.", "!You want to go home! Confirm the gate."],
    ]],
    end: ["不客气，祝您旅途愉快！|bú kè qi, zhù nín lǚ tú yú kuài!|You're welcome — have a pleasant journey!"],
  }),
  C("dinnerhome", "Dinner at a friend's home", "去朋友家吃饭", "Intermediate", ["Auntie Zhang", "张", "#d6336c", "mom"], "🏠", "homevisit",
    "Your friend's mother has invited you for a home-cooked dinner.", {
    start: ["欢迎欢迎！快请进！|huān yíng huān yíng! kuài qǐng jìn!|Welcome, welcome! Come on in!", [
      ["阿姨好！这是一点小礼物。|ā yí hǎo! zhè shì yì diǎn xiǎo lǐ wù.|Hello, Auntie! Here's a small gift.", "gift"],
      ["我不进去。|wǒ bú jìn qù.|I won't come in.", "!That's rude! Greet her: 阿姨好！ and give your gift."],
      ["你是谁？|nǐ shì shéi?|Who are you?", "!She's your friend's mother — call her 阿姨 (Auntie)."],
    ]],
    gift: ["哎呀，太客气了！来，坐吧，菜马上好。|āi yā, tài kè qi le! lái, zuò ba, cài mǎ shàng hǎo.|Oh, you shouldn't have! Sit, dinner's almost ready.", [
      ["好香啊！您做了什么菜？|hǎo xiāng a! nín zuò le shén me cài?|Smells great! What did you cook?", "food"],
      ["我已经吃饭了。|wǒ yǐ jīng chī fàn le.|I've already eaten.", "!She cooked for you! Show interest: 好香啊！"],
      ["菜太慢了。|cài tài màn le.|The food is too slow.", "!Be patient and polite — compliment the smell."],
    ]],
    food: ["饺子、红烧肉，还有鱼。多吃点！|jiǎo zi, hóng shāo ròu, hái yǒu yú. duō chī diǎn!|Dumplings, braised pork and fish. Eat up!", [
      ["太好吃了！阿姨做的菜真好吃。|tài hǎo chī le! ā yí zuò de cài zhēn hǎo chī.|Delicious! Your cooking is amazing.", "more"],
      ["我不吃鱼，鱼很难看。|wǒ bù chī yú, yú hěn nán kàn.|I don't eat fish, it's ugly.", "!Too blunt! Praise the cooking instead."],
      ["多少钱？|duō shao qián?|How much is it?", "!You're a guest, not at a restaurant!"],
    ]],
    more: ["再吃一个饺子吧！|zài chī yí ge jiǎo zi ba!|Have another dumpling!", [
      ["谢谢阿姨，我吃饱了！|xiè xie ā yí, wǒ chī bǎo le!|Thank you, Auntie, I'm full!", "end"],
      ["给我一百个。|gěi wǒ yì bǎi ge.|Give me a hundred.", "!Maybe a bit too many… say you're full: 我吃饱了."],
      ["不要！|bú yào!|No!", "!Too abrupt. Politely say 谢谢，我吃饱了."],
    ]],
    end: ["吃饱了就好！以后常来玩！|chī bǎo le jiù hǎo! yǐ hòu cháng lái wán!|Good! Come visit often!"],
  }),
  C("cinema", "Buying movie tickets", "买电影票", "Beginner", ["Ticket seller", "影", "#7a2b3b", "student"], "🎬", "cinema",
    "Friday night at the cinema. You go up to the ticket counter.", {
    start: ["你好，看哪部电影？|nǐ hǎo, kàn nǎ bù diàn yǐng?|Hi, which film?", [
      ["我想看《熊猫》，晚上七点的。|wǒ xiǎng kàn 《xióng māo》, wǎn shang qī diǎn de.|“Panda”, the seven o'clock show.", "seats"],
      ["我想看书。|wǒ xiǎng kàn shū.|I want to read a book.", "!Name a film and a time: 我想看…"],
      ["我想吃电影。|wǒ xiǎng chī diàn yǐng.|I want to eat a film.", "!You watch (看) films, not eat them!"],
    ]],
    seats: ["几张票？|jǐ zhāng piào?|How many tickets?", [
      ["两张，要中间的座位。|liǎng zhāng, yào zhōng jiān de zuò wèi.|Two, middle seats please.", "snack"],
      ["二十张。|èr shí zhāng.|Twenty.", "!Twenty tickets for two people? Say 两张."],
      ["很多钱。|hěn duō qián.|Lots of money.", "!They asked how many tickets: 两张."],
    ]],
    snack: ["好的。要不要爆米花和可乐？|hǎo de. yào bu yào bào mǐ huā hé kě lè?|Sure. Want popcorn and cola?", [
      ["要一个大的爆米花。|yào yí ge dà de bào mǐ huā.|A large popcorn.", "end"],
      ["我要一碗面条。|wǒ yào yì wǎn miàn tiáo.|I'd like a bowl of noodles.", "!Not on the menu! Choose popcorn or cola."],
      ["爆米花是什么？|bào mǐ huā shì shén me?|What's 爆米花?", "!It's popcorn! Order one: 要一个大的爆米花."],
    ]],
    end: ["一共一百二十块。五号厅，祝您观影愉快！|yí gòng yì bǎi èr shí kuài. wǔ hào tīng, zhù nín guān yǐng yú kuài!|That's 120 yuan. Screen five — enjoy the film!"],
  }),
  C("haircut", "Getting a haircut", "理发", "Intermediate", ["Stylist Tony", "发", "#7b3f9e", "stylist"], "💇", "salon",
    "Your hair is far too long. You walk into a small salon.", {
    start: ["你好！洗剪吹还是只剪？|nǐ hǎo! xǐ jiǎn chuī hái shi zhǐ jiǎn?|Hi! Wash, cut and blow-dry, or just a cut?", [
      ["只剪就好。|zhǐ jiǎn jiù hǎo.|Just a cut.", "how"],
      ["我要洗衣服。|wǒ yào xǐ yī fu.|I want to wash clothes.", "!This is a salon, not a laundry! Say 只剪就好."],
      ["我不要头发。|wǒ bú yào tóu fa.|I don't want hair.", "!Unless you want to be bald… say 只剪."],
    ]],
    how: ["想剪多短？|xiǎng jiǎn duō duǎn?|How short?", [
      ["剪短一点，两边短一些。|jiǎn duǎn yì diǎn, liǎng biān duǎn yì xiē.|A little shorter, shorter on the sides.", "check"],
      ["全部剪掉！|quán bù jiǎn diào!|Cut it all off!", "!Are you sure? Try 剪短一点 (a bit shorter)."],
      ["很长很长。|hěn cháng hěn cháng.|Very, very long.", "!You came for a cut! Ask for 短一点."],
    ]],
    check: ["你看看，这样可以吗？|nǐ kàn kan, zhè yàng kě yǐ ma?|Have a look — is this okay?", [
      ["很好看，谢谢！|hěn hǎo kàn, xiè xie!|Looks great, thanks!", "end"],
      ["我看不见。|wǒ kàn bú jiàn.|I can't see.", "!There's a mirror right in front of you. Say 很好看！"],
      ["这是谁？|zhè shì shéi?|Who is this?", "!It's you with your new haircut! Say 很好看."],
    ]],
    end: ["满意就好！下次再来！|mǎn yì jiù hǎo! xià cì zài lái!|Glad you like it! Come again!"],
  }),
];
