console.log("main.js を読み込みました");

function greet() {
    const name = document.getElementById("guest-name").value;
    document.getElementById("reply").textContent =
        name + "さん、こんにちは！自己紹介ページを見てくれてありがとう！";
}
function answer() {
    let question = document.getElementById("question").value;

    if (question.includes("趣味") ||
        question.includes("好きなこと") ||
        question.includes("休みの日")) {

        document.getElementById("reply").textContent =
            "趣味は音楽を聴くことです。";

    } else if (question.includes("食べ物") && question.includes("嫌い")) {

        document.getElementById("reply").textContent =
            "苦手な食べ物はさといもです。";

    } else if (question.includes("食べ物") || question.includes("ごはん")) {

        document.getElementById("reply").textContent =
            "好きな食べ物は寿司です。";

    } else if (question.includes("住んで")) {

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