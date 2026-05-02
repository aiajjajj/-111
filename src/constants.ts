import { Character, VocabularyItem, QuizQuestion, Reward, ChapterNote } from './types';

export const CHARACTERS: Character[] = [
  {
    name: "小豆豆 (彻子)",
    description: "调皮、好奇、善良、话多，爱小动物，容易闯祸，但内心特别纯真。",
    icon: "👧",
    color: "bg-pink-100 border-pink-400",
    funFact: "小豆豆曾经为了找钱包，把学校厕所的粪坑都掏空了！校长只是笑着对她说：‘干完了，要把这些都复原哦。’"
  },
  {
    name: "小林宗作校长",
    description: "超级温柔、懂孩子、尊重孩子，不骂孩子，真心爱护每一个小朋友。",
    icon: "👨‍🏫",
    color: "bg-blue-100 border-blue-400",
    funFact: "校长先生每次听完小豆豆说话，都会由衷地感叹：‘你真是一个好孩子！’这句话给了小豆豆一生的自信。"
  },
  {
    name: "妈妈",
    description: "温柔、有耐心，理解小豆豆，不打骂，默默保护她。",
    icon: "👩",
    color: "bg-yellow-100 border-yellow-400",
    funFact: "妈妈在小豆豆被第一所学校退学后，并没有责怪她，而是悄悄带她去寻找真正适合她的学校。"
  },
  {
    name: "泰明",
    description: "小豆豆的好朋友，患有小儿麻痹症，安静、聪明、善良。",
    icon: "👦",
    color: "bg-green-100 border-green-400",
    funFact: "泰明虽然行动不便，但他教给了小豆豆很多书本上没有的知识，两人还一起冒险登上了学校后面的大树。"
  },
  {
    name: "高桥",
    description: "个子小小的同学，校长特别关心他，让他变得自信。",
    icon: "🧒",
    color: "bg-purple-100 border-purple-400",
    funFact: "高桥君虽然长得慢，但他在运动会上凭自己的努力拿到了很多第一名，因为校长特意设计了不需要跳高的项目。"
  },
  {
    name: "洛基",
    description: "小豆豆的小狗，是她最亲密的伙伴。",
    icon: "🐶",
    color: "bg-orange-100 border-orange-400",
    funFact: "洛基不仅是宠物，更是小豆豆的心灵依靠。无论小豆豆开心还是难过，它总能第一时间感觉到并陪在她身边。"
  }
];

export const VOCABULARY: VocabularyItem[] = [
  { word: "恋恋不舍", meaning: "舍不得离开" },
  { word: "目不暇接", meaning: "东西太多，眼睛看不过来" },
  { word: "天真无邪", meaning: "很单纯、很可爱，没有坏心思" },
  { word: "兴高采烈", meaning: "特别高兴、兴奋" },
  { word: "无微不至", meaning: "照顾得非常细心" }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    subject: "语文",
    question: "小豆豆为什么被原来的学校退学？",
    options: [
      "因为她成绩太差了",
      "因为她太调皮，上课不停开关桌子、和燕子聊天",
      "因为学校倒闭了"
    ],
    answer: 1,
    isMultiple: false,
    explanation: "因为小豆豆太好奇了，总是在上课时做一些有趣的事，影响了课堂秩序。"
  },
  {
    id: 2,
    subject: "数学",
    question: "如果森林里有 8 棵果树，每棵树上结了 7 个苹果，那一共有多少个苹果？",
    options: ["48个", "56个", "64个", "54个"],
    answer: 1,
    isMultiple: false,
    explanation: "8 × 7 = 56。这是乘法表里的知识哦！"
  },
  {
    id: 3,
    subject: "数学",
    question: "一个正方形的边长是 5 厘米，它的周长是多少厘米？",
    options: ["10厘米", "20厘米", "25厘米", "15厘米"],
    answer: 1,
    isMultiple: false,
    explanation: "正方形有4条相等的边，5 × 4 = 20 厘米。"
  },
  {
    id: 4,
    subject: "科学",
    question: "下列哪种动物是昆虫？",
    options: ["蜘蛛", "蝴蝶", "蜈蚣", "壁虎"],
    answer: 1,
    isMultiple: false,
    explanation: "昆虫通常有6条腿和3个身体部分。蝴蝶是昆虫，而蜘蛛有8条腿，属于蛛形纲。"
  },
  {
    id: 5,
    subject: "科学",
    question: "植物生长主要需要哪三样东西？",
    options: ["阳光、空气、水", "牛奶、面包、糖", "衣服、鞋子、帽子"],
    answer: 0,
    isMultiple: false,
    explanation: "植物通过光合作用制造养分，需要阳光、水和二氧化碳（空气）。"
  },
  {
    id: 6,
    subject: "语文",
    question: "“兴高采烈”这个成语的意思是：",
    options: ["兴志勃勃，非常高兴", "垂头丧气，很难过", "形容一个人非常勇敢"],
    answer: 0,
    isMultiple: false,
    explanation: "兴高采烈用来形容兴致高，精神饱满。"
  }
];

export const REWARDS: Reward[] = [
  { id: 'sticker_1', name: '神奇电车贴纸', cost: 100, icon: '🚃', description: '巴学园的专属电车教室贴纸' },
  { id: 'sticker_2', name: '勇敢者勋章', cost: 150, icon: '🏅', description: '颁发给最勇敢的小朋友' },
  { id: 'sticker_3', name: '智慧之光', cost: 200, icon: '💡', description: '你的智慧让巴学园闪闪发光' },
  { id: 'outfit_1', name: '小豆豆同款草帽', cost: 300, icon: '👒', description: '戴上它，你就是最可爱的小豆豆' },
  { id: 'outfit_2', name: '校长先生的眼镜', cost: 400, icon: '👓', description: '带上它，看世界都变得温柔了' },
  { id: 'pet_1', name: '洛基的分身', cost: 500, icon: '🐕', description: '一只忠诚的小狗伙伴' },
];

export const CHAPTER_NOTES: ChapterNote[] = [
  { title: "第 1 章", content: "小豆豆被退学，来到巴学园，觉得电车教室超好玩。", lesson: "每个调皮的孩子都需要被理解。" },
  { title: "第 2 章", content: "校长听小豆豆讲了 4 小时话，小豆豆第一次觉得被重视。", lesson: "认真倾听，是最好的爱。" },
  { title: "第 3 章", content: "巴学园上课超自由，午饭要带“山里的东西、海里的东西”。", lesson: "学习可以很快乐，不用死板。" },
  { title: "第 4 章", content: "小豆豆钱包掉厕所，自己掏粪，校长让她自己收拾好。", lesson: "要负责任，自己做的事自己承担。" },
  { title: "第 5 章", content: "小豆豆和泰明、洛基成为好朋友，一起冒险。", lesson: "朋友要互相帮助、互相尊重。" },
  { title: "第 6 章", content: "试胆量活动，大家发现“鬼其实也害怕”。", lesson: "很多恐惧都是自己吓自己。" },
  { title: "第 7 章", content: "巴学园有旋律教育，孩子们快乐感受节奏。", lesson: "学习要开心，不要硬逼。" },
  { title: "第 8 章", content: "小豆豆养小鸡，小鸡死掉，第一次感受离别。", lesson: "生命很珍贵，要珍惜。" }
];
