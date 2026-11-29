console.log("main.js を読み込みました");

const hobbyWords = ["趣味", "好きなこと", "休みの日", "はまっている"];

const foodWords = ["食べ物", "ごはん"];

const hometownWords = ["住んで", "出身", "どこから"];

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
    let question = document.getElementById("question").value;

    if (hasWord(question, hobbyWords)) {

        document.getElementById("reply").textContent =
            "趣味は音楽を聴くことです。";

    } else if (hasWord(question, foodWords) && question.includes("嫌い")) {

        document.getElementById("reply").textContent =
            "苦手な食べ物はさといもです。";

    } else if (hasWord(question, foodWords)) {

        document.getElementById("reply").textContent =
            "好きな食べ物は寿司です。";

    } else if (hasWord(question, hometownWords)) {

        document.getElementById("reply").textContent =
            "愛知県に住んでいます。";

    } else if (question.includes("好き")) {

        document.getElementById("reply").textContent =
            "ゲームが好きです。";

    } else {

        document.getElementById("reply").textContent =
            "その質問には、まだ答えられません。";
    }
}