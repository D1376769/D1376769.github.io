// === 占卜資料設定區 ===
// 你可以輕鬆在這裡修改或新增選項
const fortuneData = [
    {
        name: "🌟 大吉星高照",
        desc: "太棒了！今天是你的幸運日，所有的能量都對你有利，大膽去行動吧！",
        work: "進展順利，長官/客戶非常滿意，可能會有意外的賞識。",
        study: "思緒清晰，過目不忘，考試或報告都能發揮超常水準。",
        love: "桃花盛開！單身者有艷遇，有伴侶者感情升溫，甜蜜爆表。",
        money: "偏財運極佳，投資有眼光，走在路上都可能撿到錢。",
        conclusion: "好運不是天天有，把握今天，讓夢想發光！✨"
    },
    {
        name: "☀️ 旭日東昇",
        desc: "運勢穩步上升中，雖然不是立刻爆發，但你的努力正在開花結果。",
        work: "積累的實力終於被看見，有個展現自己的好機會即將到來。",
        study: "穩紮穩打是關鍵，找出適合自己的步調，進步會很明顯。",
        love: "溫和的進展，適合與在意的人進行深入的溝通和交流。",
        money: "正財運不錯，努力工作就會有對應的回報，不宜投機。",
        conclusion: "一步一腳印，陽光總會照亮你的道路！🚀"
    },
    {
        name: "🌊 乘風破浪",
        desc: "會遇到一些小挑戰，但這正是你展現實力和成長的絕佳時機。",
        work: "業務量可能增加或遇到難題，但解決後會獲得極大的成就感。",
        study: "遇到瓶頸別氣餒，換個學習方法或請教他人，很快就能突破。",
        love: "可能會有些小摩擦，但經過溝通後會更加了解彼此。",
        money: "財出財進，有必要的開支，但也會有新的賺錢機會。",
        conclusion: "沒有暗礁，激不起美麗的浪花，勇敢前進吧！🏄‍♂️"
    },
    {
        name: "🍃 平靜如水",
        desc: "平平淡淡才是真，今天適合放慢腳步，享受日常的寧靜與美好。",
        work: "按部就班完成份內工作即可，不宜急躁或做出重大決策。",
        study: "維持現有的進度，適合複習舊知識，溫故而知新。",
        love: "沒有大起大落，平淡的相處中蘊含著細水長流的溫馨。",
        money: "收支平衡，適合規劃未來的理財目標，不宜衝動購物。",
        conclusion: "享受當下，在平靜中積蓄下一次出發的能量。🍵"
    },
    {
        name: "🎭 峰迴路轉",
        desc: "事情的發展可能出乎你的意料，保持彈性，驚喜就在轉角處。",
        work: "原本停滯的企劃可能會出現轉機，保持開放的心態應對。",
        study: "可能會意外發現自己對某個新領域特別感興趣，值得探索。",
        love: "單身者可能會在意想不到的情境下遇到心儀對象。",
        money: "可能會有預期之外的花費，但同時也會有隱藏的財源。",
        conclusion: "人生就像一盒巧克力，享受未知的驚喜吧！🎁"
    },
    {
        name: "🦉 潛心蟄伏",
        desc: "現在是內省和準備的時期，不需要急著表現，把根扎深更重要。",
        work: "適合進行後台整理、資料收集或進修，為未來的專案做準備。",
        study: "鑽研艱深理論的好時機，多一點耐心，你會恍然大悟。",
        love: "多愛自己一點，先把自己照顧好，自然會散發迷人魅力。",
        money: "宜守不宜攻，看緊錢包，避免不必要的風險投資。",
        conclusion: "冬天的蟄伏，是為了春天更燦爛的綻放。🌱"
    },
    {
        name: "⚡ 創意爆發",
        desc: "靈感源源不絕！你的點子非常棒，今天是展現創意的最佳時刻。",
        work: "提出你的新想法吧！創新思維會幫你打破僵局，獲得讚賞。",
        study: "適合做報告、寫作或進行藝術創作，才華無法擋。",
        love: "給伴侶一個驚喜安排，或是用幽默感吸引心儀對象的注意。",
        money: "有望透過副業、創意設計或才華獲得額外的收入。",
        conclusion: "不要限制你的想像力，你比你以為的更棒！🎨"
    },
    {
        name: "🤝 貴人相助",
        desc: "出門靠朋友！今天的人際運勢極佳，會有人適時伸出援手。",
        work: "團隊合作順暢，遇到困難不妨向同事或前輩請教，會大有收穫。",
        study: "組讀書會或找同學一起討論，學習效率會翻倍。",
        love: "朋友可能是你的愛情邱比特，多參加聚會有助於脫單。",
        money: "可從長輩或專業人士那裡獲得寶貴的理財建議。",
        conclusion: "滿懷感恩的心，這份善意會形成美好的循環！💖"
    },
    {
        name: "🎯 專注聚焦",
        desc: "目標就在眼前，排除雜念，全神貫注在你最重要的事情上。",
        work: "設定優先順序，一次只做一件事，效率會高得驚人。",
        study: "關掉手機通知，進入心流狀態，今天能吸收很多知識。",
        love: "專注於當下的相處，少一點胡思亂想，多一點真誠交流。",
        money: "專注於本業的發展，專業能力的提升將帶來實質的財富。",
        conclusion: "雷射光般的專注力，能切碎所有的困難！🏹"
    },
    {
        name: "🍀 小幸運滿滿",
        desc: "今天不會有驚天動地的大事，但充滿了讓你嘴角上揚的小確幸。",
        work: "工作氣氛輕鬆，可能會喝到好喝的咖啡或吃到好吃的下午茶。",
        study: "剛好考了你昨天複習到的題目，或是順利借到需要的書。",
        love: "一個溫暖的微笑、一句關心的問候，讓你的心暖暖的。",
        money: "可能對發票中獎、買東西遇到打折，或是拿到小禮物。",
        conclusion: "幸福就藏在細節裡，用心去感受每一刻吧！😊"
    }
];

// === 邏輯控制區 ===
document.addEventListener('DOMContentLoaded', () => {
    const drawBtn = document.getElementById('draw-btn');
    const resetBtn = document.getElementById('reset-btn');
    const crystalBall = document.querySelector('.crystal-ball');
    const triggerSection = document.getElementById('fortune-trigger');
    const resultSection = document.getElementById('result-container');

    // DOM 元素綁定
    const rTitle = document.getElementById('result-title');
    const rDesc = document.getElementById('result-desc');
    const rWork = document.getElementById('result-work');
    const rStudy = document.getElementById('result-study');
    const rLove = document.getElementById('result-love');
    const rMoney = document.getElementById('result-money');
    const rConclusion = document.getElementById('result-conclusion');

    let isDrawing = false;

    // 占卜功能
    function startFortuneTelling() {
        if (isDrawing) return;
        isDrawing = true;

        // 加入震動動畫
        crystalBall.classList.add('shake');
        drawBtn.disabled = true;
        drawBtn.innerText = "解讀星象中...";

        // 模擬思考時間
        setTimeout(() => {
            crystalBall.classList.remove('shake');
            
            // 隨機抽取結果
            const randomIndex = Math.floor(Math.random() * fortuneData.length);
            const result = fortuneData[randomIndex];

            // 填寫結果
            rTitle.innerText = result.name;
            rDesc.innerText = result.desc;
            rWork.innerText = result.work;
            rStudy.innerText = result.study;
            rLove.innerText = result.love;
            rMoney.innerText = result.money;
            rConclusion.innerText = result.conclusion;

            // 切換畫面
            triggerSection.classList.add('hidden');
            resultSection.classList.remove('hidden');

            isDrawing = false;
        }, 1500); // 1.5秒的動畫時間
    }

    // 重置功能
    function resetFortune() {
        resultSection.classList.add('hidden');
        triggerSection.classList.remove('hidden');
        drawBtn.disabled = false;
        drawBtn.innerText = "開始占卜";
    }

    // 綁定事件
    drawBtn.addEventListener('click', startFortuneTelling);
    crystalBall.addEventListener('click', startFortuneTelling);
    resetBtn.addEventListener('click', resetFortune);
});
