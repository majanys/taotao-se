// 重心、三问、地点与英文对照
// 重心：不限制问什么，只确认这件事最牵动你的是哪一头（决定取哪一爻作用神）
// [key, 中文, English, 猜测用的关键词, 问实 [中文, English]]
const FACT = ['关于这件事，最近真正发生了什么？只写事实，不写担心。', 'What has actually happened lately? Facts only, no worries.'];
export const FOCUS = [
  ['self', '我自己', 'Myself', /出去玩|旅行|出行|搬|减肥|习惯|迷茫|\b(travel|trip|move|myself)\b/gi, FACT],
  ['love', '伴侣，喜欢的人', 'A partner, or someone I like', /男朋友|女朋友|男友|女友|老公|老婆|丈夫|妻子|对象|伴侣|结婚|离婚|分手|复合|前任|感情|恋爱|喜欢的人|喜欢我|爱我|相亲|桃花|正缘|\b(husband|wife|boyfriend|girlfriend|partner|marry|marriage|divorce|relationship|love)\b/gi, ['最近一次让你心里一动或一沉，是对方做了什么？只写做了什么，不写猜测。', 'What did they last do that lifted or sank your heart? What they did, not what you guess.']],
  ['child', '孩子，晚辈', 'A child', /孩子|儿子|女儿|娃|宝宝|孙子|孙女|侄|外甥|猫|狗|宠物|\b(son|daughter|child|children|kid|kids|baby|cat|dog)\b/gi, ['这件事，孩子自己是怎么说的？写原话。没问过，就写“没问过”。', 'What does the child say about it, in their own words? If you haven’t asked, write that.']],
  ['elder', '父母，长辈', 'Parents or elders', /妈|爸|父母|父亲|母亲|爷爷|奶奶|外公|外婆|姥|公公|婆婆|岳|老人|长辈|\b(mother|father|mom|mum|dad|parents?|grandm\w+|grandf\w+)\b/gi, ['他们自己是怎么说的？写原话。没问过，就写“没问过”。', 'What do they say about it, in their own words? If you haven’t asked, write that.']],
  ['friend', '朋友，同事，兄弟姐妹', 'Friends, colleagues, siblings', /朋友|同事|闺蜜|兄弟|姐妹|哥哥|弟弟|姐姐|妹妹|合伙人|室友|同学|\b(friends?|colleagues?|brother|sister|roommate)\b/gi, FACT],
  ['money', '钱，东西', 'Money or things', /钱|财|投资|理财|股票|基金|生意|副业|客户|收入|欠|还款|丢|找回|买|卖|赚|亏|开店|\b(money|invest\w*|stocks?|income|debt|lost|buy|sell|business|customers?)\b/gi, ['这件事最多亏掉多少，你还睡得着？', 'How much could you lose on this and still sleep at night?']],
  ['work', '工作，名分', 'Work or position', /工作|面试|录用|offer|跳槽|升职|裁员|离职|辞职|老板|上司|领导|简历|事业|职位|公司|转行|项目|找到活|\b(job|work|career|interview|promotion|boss|quit|hired|company)\b/gi, ['这件事现在走到哪一步了？只写事实，不写担心。', 'How far has it got? Facts only, no worries.']],
  ['paper', '房子，合同，考试', 'Home, papers, exams', /房|合同|考试|考上|考研|签证|论文|学校|录取|证书|执照|文件|手续|装修|租|\b(house|flat|apartment|contract|exams?|visa|thesis|school|degree|licen[cs]e)\b/gi, ['现在手里已经有什么，还缺哪一样？', 'What do you already have, and what is still missing?']],
  ['unsure', '说不清', 'Hard to say', null, FACT],
];
/** 猜重心：命中最多的胜出，一样多时看谁先出现；都没有就当是问自己 */
export function guess(q) {
  let best = 'self', score = 0, first = 1e9;
  for (const [k, , , re] of FOCUS) { if (!re) continue; const m = [...q.matchAll(re)]; if (m.length && (m.length > score || (m.length === score && m[0].index < first))) { best = k; score = m.length; first = m[0].index; } }
  return best;
}
export const CRISIS = /自杀|自尽|轻生|不想活|活不下去|活着没意思|不如死|想死(?!你|我了)|去死|结束生命|结束自己|自残|割腕|跳楼|\b(suicid\w*|kill myself|killing myself|end my life|want to die|don.?t want to (live|be alive)|self.?harm|hurt myself)\b/i;
export const CARE = [
  [/癌|肿瘤|手术|生病|得病|病情|治好|化疗|怀孕|流产|寿命|去世|能活|抑郁|住院|确诊|\b(cancer|tumou?r|surgery|illness|disease|pregnan\w*|diagnos\w*|how long .* live)\b/i, '这件事跟身体有关。卦不能判断病情，请以医生的话为准。这句话只陪你把心安下来。', 'This is about health. A hexagram can’t judge an illness, so please go by what your doctor says. Take this line only as company.', '这件事涉及健康：不要判断病情、疗效、寿命或怀孕结果，请我去问医生，只谈心态和怎样照顾好自己。'],
  [/官司|起诉|诉讼|判刑|坐牢|开庭|仲裁|被告|\b(lawsuit|court|sued?|trial|prison)\b/i, '这件事跟官司有关。卦不能预测判决，请听律师的意见。', 'This is a legal matter. A hexagram can’t predict a ruling, so please ask a lawyer.', '这件事涉及官司：不要预测判决，请我去问律师，只谈心态和准备。'],
  [/股票|基金|炒股|币|期货|抄底|加仓|彩票|\b(stocks?|shares|crypto|bitcoin|lottery)\b/i, '这里不判断买卖和涨跌。你可以借这句话，看看自己是不是太急。', 'No calls on buying or prices here. Use the line to check whether you are in too much of a hurry.', '这件事涉及投资：不要给买卖标的、时点或仓位，不预测涨跌，只谈心态、节奏和能承受的损失。'],
];
export const HOLD = [
  ['心里只留这一件事。', 'Keep only this one thing in mind.'], ['把问题再默念一遍。', 'Say the question to yourself again.'], ['别的念头来了，让它过去。', 'If another thought comes, let it pass.'],
  ['慢一点，不用赶。', 'Slowly. There is no rush.'], ['想着这件事里的你自己。', 'Think of yourself in this.'], ['最后一次，默念你的问题。', 'The last one. Say your question once more.'],
];
export const AIS = [['豆包', 'https://www.doubao.com/chat/'], ['Kimi', 'https://www.kimi.com/'], ['千问', 'https://www.qianwen.com/'], ['智谱清言', 'https://chatglm.cn/'], ['DeepSeek', 'https://chat.deepseek.com/'], ['ChatGPT', 'https://chatgpt.com/'], ['Claude', 'https://claude.ai/new'], ['Gemini', 'https://gemini.google.com/app']];
export const CITIES = [
  ['中国 China', [['北京 Beijing', 116.4], ['上海 Shanghai', 121.47], ['天津 Tianjin', 117.2], ['重庆 Chongqing', 106.55], ['石家庄 Shijiazhuang', 114.51], ['太原 Taiyuan', 112.55], ['阳泉 Yangquan', 113.58], ['大同 Datong', 113.3], ['呼和浩特 Hohhot', 111.75], ['沈阳 Shenyang', 123.43], ['大连 Dalian', 121.61], ['长春 Changchun', 125.32], ['哈尔滨 Harbin', 126.53], ['南京 Nanjing', 118.8], ['苏州 Suzhou', 120.58], ['杭州 Hangzhou', 120.16], ['宁波 Ningbo', 121.55], ['温州 Wenzhou', 120.7], ['合肥 Hefei', 117.23], ['福州 Fuzhou', 119.3], ['厦门 Xiamen', 118.09], ['南昌 Nanchang', 115.86], ['济南 Jinan', 117.0], ['青岛 Qingdao', 120.38], ['烟台 Yantai', 121.45], ['郑州 Zhengzhou', 113.62], ['洛阳 Luoyang', 112.45], ['武汉 Wuhan', 114.3], ['长沙 Changsha', 112.94], ['广州 Guangzhou', 113.26], ['深圳 Shenzhen', 114.06], ['南宁 Nanning', 108.37], ['桂林 Guilin', 110.29], ['海口 Haikou', 110.33], ['成都 Chengdu', 104.07], ['贵阳 Guiyang', 106.63], ['昆明 Kunming', 102.83], ['拉萨 Lhasa', 91.14], ['西安 Xi’an', 108.94], ['兰州 Lanzhou', 103.83], ['西宁 Xining', 101.78], ['银川 Yinchuan', 106.23], ['乌鲁木齐 Ürümqi', 87.62]].map(([n, l]) => [n, l, 'Asia/Shanghai'])],
  ['港澳台 Hong Kong, Macau, Taiwan', [['香港 Hong Kong', 114.17, 'Asia/Hong_Kong'], ['澳门 Macau', 113.54, 'Asia/Macau'], ['台北 Taipei', 121.56, 'Asia/Taipei'], ['高雄 Kaohsiung', 120.3, 'Asia/Taipei']]],
  ['其他地方 Elsewhere', [['新加坡 Singapore', 103.82, 'Asia/Singapore'], ['吉隆坡 Kuala Lumpur', 101.69, 'Asia/Kuala_Lumpur'], ['东京 Tokyo', 139.69, 'Asia/Tokyo'], ['首尔 Seoul', 126.98, 'Asia/Seoul'], ['斯德哥尔摩 Stockholm', 18.07, 'Europe/Stockholm'], ['马尔默 Malmö', 13.0, 'Europe/Stockholm'], ['哥德堡 Göteborg', 11.97, 'Europe/Stockholm'], ['哥本哈根 Copenhagen', 12.57, 'Europe/Copenhagen'], ['奥斯陆 Oslo', 10.75, 'Europe/Oslo'], ['赫尔辛基 Helsinki', 24.94, 'Europe/Helsinki'], ['柏林 Berlin', 13.4, 'Europe/Berlin'], ['巴黎 Paris', 2.35, 'Europe/Paris'], ['伦敦 London', -0.13, 'Europe/London'], ['罗马 Rome', 12.5, 'Europe/Rome'], ['纽约 New York', -74.0, 'America/New_York'], ['多伦多 Toronto', -79.38, 'America/Toronto'], ['旧金山 San Francisco', -122.42, 'America/Los_Angeles'], ['温哥华 Vancouver', -123.12, 'America/Vancouver'], ['悉尼 Sydney', 151.21, 'Australia/Sydney'], ['墨尔本 Melbourne', 144.96, 'Australia/Melbourne']]],
];
export const STATE_EN = {
  受压: ['Under pressure', 'When outside force is stronger, don’t meet it head-on. Keep your footing.', 'Find out what the other side is really worried about, and come from another direction.'],
  压力将缓: ['Pressure easing', 'Hard times come in gusts. Don’t judge the whole by the worst day.', 'Settle into a pace you can keep until this passes.'],
  蓄势: ['Gathering strength', 'No visible result doesn’t mean nothing is growing.', 'Pick one small thing and keep at it.'],
  未现: ['Not yet in sight', 'The conditions haven’t shown themselves. Don’t rush to a verdict on yourself.', 'Work out what is missing: information, qualifications or people.'],
  得势: ['In your favour', 'When things go well, it is hard to see yourself.', 'Finish with the same care you started with.'],
  盛极: ['At the peak', 'It is already full. More may not be better.', 'Decide where you will stop, and leave some room.'],
  转折: ['Turning', 'Good and bad turn into each other, and you have a say in which way.', 'Change one thing yourself, then watch what happens.'],
  争执: ['In competition', 'Not everything needs winning.', 'Put your strength where it helps others too.'],
  归返: ['Returning', 'You have come full circle. Look at what is essential.', 'Start again from what you do best and care about most.'],
  徘徊: ['Wavering', 'With an unsettled mind, hurrying makes you less steady.', 'Make the problem smaller and take the easiest step first.'],
  静守: ['Still', 'No change for now is also a state.', 'Do less, observe more, and look again on a set date.'],
};
export const VERSE_EN = {
  天下莫柔弱于水: 'Nothing in the world is softer than water, yet nothing is better at wearing down what is hard.',
  天下之至柔: 'The softest thing in the world runs right through the hardest.',
  '和其光，同其尘': 'Soften your glare; be one with the dust.',
  飘风不终朝: 'A gale does not last all morning. A downpour does not last all day.',
  合抱之木: 'A tree you can barely embrace grew from a tiny shoot. A journey of a thousand miles begins under your feet.',
  孰能浊以静之徐清: 'Who can be still while muddy water slowly clears?',
  大器晚成: 'The greatest vessel takes longest to complete.',
  慎终如始: 'Be as careful at the end as at the beginning, and nothing is ruined.',
  不自见: 'Not clinging to your own view, you see clearly. Not insisting you are right, you stand out.',
  持而盈之: 'Better to stop in time than to fill to the brim.',
  知足不辱: 'Know what is enough and you avoid disgrace. Know when to stop and you avoid danger. So you can last.',
  祸兮福之所倚: 'Good fortune leans on misfortune; misfortune hides inside good fortune.',
  反者道之动: 'Turning back is how the Way moves. Yielding is how it works.',
  水善利万物而不争: 'Water benefits all things and does not compete.',
  '万物并作，吾以观复': 'All things rise together, and I watch them return.',
  夫物芸芸: 'Things grow in all their variety, and each returns to its root.',
  图难于其易: 'Tackle what is hard while it is easy. Do what is great while it is small.',
  企者不立: 'On tiptoe you cannot stand firm. In giant strides you cannot walk far.',
  致虚极: 'Empty yourself fully. Hold fast to stillness.',
  人法地: 'People follow the earth, the earth follows heaven, heaven follows the Way, and the Way follows its own nature.',
};
export const verseEn = (s) => Object.entries(VERSE_EN).find(([k]) => s.startsWith(k))?.[1] ?? '';
export const CH = { 四: 4, 八: 8, 九: 9 };
