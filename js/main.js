// 効果音ファイル
const clickSound = new Audio("../calculator/sound/poppi.mp3");

function get_calc(btn) {
    const display = document.calculator.display;

    // 連続クリックに対応
    clickSound.currentTime = 0;
    clickSound.play();

    if (btn.value == "=") {
        try {
            // JS演算子に変換する
            const expr = display.value
                .replace(/−/g, "-")
                .replace(/×/g, "*")
                .replace(/÷/g, "/");
            display.value = eval(expr);
        } catch {
            display.value = "ERROR";
        }
    } else if (btn.value == "C") {
        // 計算結果を消す
        display.value = "";
    } else {
        // 計算する
        display.value += btn.value;
    }
}
