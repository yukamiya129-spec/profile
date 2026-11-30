console.log("main.js を読み込みました");

const hobbyWords = ["趣味", "好きなこと", "休みの日", "はまっている"];

const foodWords = ["食べ物", "ごはん", "寿司","食べたい"];

const hometownWords = ["住んで", "出身", "どこから"];

const gameWords = ["ゲーム", "好きなゲーム"];

const musicWords = ["音楽", "好きな音楽", "よく聞く曲"];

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

function answer() {
    const question = document.getElementById("question").value;
    const replyBox = document.getElementById("reply");

    replyBox.classList.remove("unknown");

    let message = "";

    if (hasWord(question, hobbyWords)) {

        message = "趣味はゲームをすることです。";

    } else if (hasWord(question, foodWords) && question.includes("嫌い")) {

        message = "苦手な食べ物はさといもです。";

    } else if (hasWord(question, foodWords)) {

        message = "好きな食べ物は寿司です。";

    } else if (hasWord(question, hometownWords)) {

        message = "愛知県に住んでいます。";

    } else if (hasWord(question, gameWords)) {

        message = "LOLが好きです。";

    } else if (hasWord(question, musicWords)) {

        message = "ただ声一つです。";

    } else {

        message = "その質問には、まだ答えられません。";
        replyBox.classList.add("unknown");

    }

    replyBox.textContent = message;
}