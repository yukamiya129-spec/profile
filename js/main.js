console.log("main.js を読み込みました");

function greet() {
    const name = document.getElementById("guest-name").value;
    document.getElementById("reply").textContent =
        name + "さん、こんにちは！自己紹介ページを見てくれてありがとう！";
}
function answer() {
    let question = document.getElementById("question").value;

    if (question === "趣味は？") {
        document.getElementById("reply").textContent =
            "趣味は音楽を聴くことです。";
    } else {
        document.getElementById("reply").textContent =
            "その質問には、まだ答えられません。";
    }
}