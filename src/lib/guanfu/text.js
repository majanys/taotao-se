// 题目、三问、地点与英文对照
export const TOPICS = [
  ['流年', '流年运势', 'The year ahead', ['现在最想改变的一件事是什么？', 'What do you most want to change right now?'], ['明年哪件事已经定了、不能动？', 'What is already fixed for next year?']],
  ['工作', '事业工作', 'Work and career', ['最近三个月，工作上走到哪一步了？（投了多少、面试几次，或最近的变动）', 'Where are you now? Applications, interviews, or recent changes at work'], ['地点、级别、薪资，哪一项绝对不让？', 'Place, level or pay: which one will you not give up?']],
  ['财运', '财运', 'Money', ['现在的钱主要从哪里来，过去一年是增是减？（不用写金额）', 'Where does your money come from, and is it going up or down? No amounts needed'], ['最大的漏钱处是什么？', 'Where does it leak most?']],
  ['投资', '投资心态', 'Investing habits', ['这笔钱几年内会用到？', 'When will you need this money?'], ['亏多少，你会睡不着？', 'How big a loss would keep you awake?']],
  ['感情', '感情婚姻', 'Love', ['现在是单身、刚认识、稳定，还是正在疏远？', 'Single, just met, steady, or drifting apart?'], ['你最不能让步的是什么？', 'What can you not compromise on?']],
  ['方向', '适合做什么', 'What suits me', ['最近一次忘了时间的事是什么？', 'What last made you lose track of time?'], ['别人愿意付钱请你做什么？', 'What would people pay you to do?']],
  ['副业创业', '副业创业', 'Side business', ['已经有几个真正付过钱的客户？', 'How many people have actually paid you?'], ['每周能稳定投入几小时，最多能亏多少？', 'How many hours a week, and how much can you afford to lose?']],
  ['IP', '做 IP', 'Personal brand', ['过去 30 天发了几条，哪条最好？', 'How many posts in the last 30 days, and which did best?'], ['哪个题目你能连续讲半年？', 'What could you talk about for six months?']],
  ['孩子工作', '孩子的工作', 'My grown child’s work', ['孩子现在卡在哪一步？', 'Where is your child stuck?'], ['孩子自己想要什么？这是他的话，还是你的猜测？', 'What does your child want? Their words, or your guess?']],
  ['孩子感情', '孩子的感情', 'My grown child’s love life', ['是孩子在烦恼，还是你在担心？', 'Is your child troubled, or are you worried?'], ['孩子希望你参与到什么程度？', 'How involved does your child want you to be?']],
  ['学业', '学业考试', 'Studies', ['最近两次成绩或进度，离目标差多少？', 'How far are you from your goal?'], ['每周真正可用的学习时间有多少？', 'How many real study hours do you have a week?']],
];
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
