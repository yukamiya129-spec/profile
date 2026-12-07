console.log("main.js を読み込みました");

const hobbyWords = ["趣味", "好きなこと", "休みの日", "はまっている"];

const foodWords = ["食べ物", "ごはん", "寿司", "食べたい"];

const hometownWords = ["住んで", "出身", "どこから"];

const gameWords = ["ゲーム", "好きなゲーム"];

const musicWords = ["音楽", "好きな音楽", "よく聞く曲"];

const rules = [
  { words: ["嫌いな食べ物", "苦手な食べ物"], reply: "苦手な食べ物はさといもです。" },
  { words: hobbyWords, reply: "趣味はゲームをすることです。" },
  { words: foodWords, reply: "好きな食べ物は寿司です。" },
  { words: hometownWords, reply: "愛知県に住んでいます。" },
  { words: gameWords, reply: "LOLが好きです。" },
  { words: musicWords, reply: "ただ声一つです。" },
  { words: ["好き"], reply: "LOLが好きです。" }
];

function greet() {
  const name = document.getElementById("guest-name").value;

  document.getElementById("reply").textContent =
    name + "さん、こんにちは！自己紹介ページを見てくれてありがとう！";
}

function hasWord(question, words) {
  for (const word of words) {
    if (question.includes(word)) {
      return true;
    }
  }

  return false;
}

function addMessage(text, who) {

  const bubble = document.createElement("p");

  bubble.textContent = text;

  bubble.className = "bubble " + who;

  document.getElementById("log").appendChild(bubble);
}

function findReply(question) {
  for (const rule of rules) {
    if (hasWord(question, rule.words)) {
      return rule.reply;
    }
  }

  return "";
}

function answer() {
  const question = document.getElementById("question").value;

  addMessage(question, "user");

  const message = findReply(question);

  if (message === "") {
    addMessage("その質問には、まだ答えられません。", "bot unknown");
  } else {
    addMessage(message, "bot");
  }
}

const weather = {
  daily: {
    time: ["2026-12-01", "2026-12-02"],
    temperature_2m_max: [17.6, 11.2],
    temperature_2m_min: [9.4, 6.6]
  }
};

console.log(weather.daily.temperature_2m_max[0]);
console.log(weather.daily.temperature_2m_min[1]);

const favorites = [
  {
    name: "LOL",
    comment: "友達と遊べて楽しいから"
  },
  {
    name: "寿司",
    comment: "おいしいから"
  },
  {
    name: "音楽",
    comment: "気分転換になるから"
  }
];

const recommend = document.getElementById("recommend");

for (const favorite of favorites) {
  const card = document.createElement("div");
  card.className = "card";

  const title = document.createElement("h3");
  title.textContent = favorite.name;

  const text = document.createElement("p");
  text.textContent = favorite.comment;

  card.appendChild(title);
  card.appendChild(text);

  recommend.appendChild(card);
}