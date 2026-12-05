const $=s=>document.querySelector(s),clamp=x=>Math.max(0,Math.min(1,x));
let chop, mascot, travelEel; const intro=$('#intro'),decline=$('#decline'),river=$('#river');
if(window.lottie){travelEel=lottie.loadAnimation({container:$('#travel-eel'),renderer:'svg',loop:false,autoplay:false,animationData:window.animationData.travelEel});travelEel.addEventListener('DOMLoaded',render);chop=lottie.loadAnimation({container:$('#chopsticks'),renderer:'svg',loop:false,autoplay:false,animationData:window.animationData.hasi});chop.addEventListener('DOMLoaded',()=>{chop.goToAndStop(0,true);render();});chop.addEventListener('data_failed',()=>console.error('hasi.json load failed'));mascot=lottie.loadAnimation({container:$('#mascot'),renderer:'svg',loop:true,autoplay:true,animationData:window.animationData.unagikunn});}
function progress(el){return clamp(-el.getBoundingClientRect().top/Math.max(1,el.offsetHeight-el.querySelector('.stage').offsetHeight));}
function render(){let p=progress(intro),d=progress(decline),r=progress(river);if(chop?.isLoaded)chop.goToAndStop(Math.min(chop.totalFrames-1,Math.round(p*(chop.totalFrames-1))),true);moveEel(p);$('.hero-copy').style.transform=`translateY(${-p*65}px)`;$('.hero-copy').style.opacity=1-clamp((p-.8)*5)*.7;
// 年代を1990年から2026年まで変化させる
let currentYear = 1990 + Math.round(clamp(d / 0.65) * 36);
$('#year').textContent = currentYear;

// 漁獲量を表示する
if (currentYear === 1990) {
    $('#catch-amount').textContent = '約1,000 t';
    $('#catch-data').style.opacity = 1;

} else if (currentYear === 2026) {
    $('#catch-amount').textContent = '52 t（2024年実績）';
    $('#catch-data').style.opacity = 1;

} else {
    $('#catch-data').style.opacity = 0;
}document.querySelectorAll('.meals img').forEach((im,i)=>{let f=i===0?0:clamp(d*2-(2-i)*.65);im.style.opacity=1-f;im.style.transform=`translateY(${f*100}px) scale(${1-f*.3})`;});let open=clamp(r*4);$('.left').style.transform=`translateX(${-open*101}%)`;$('.right').style.transform=`translateX(${open*101}%)`;
// 漁獲量から問いかけへ切り替える
const questionProgress = clamp((d - 0.78) / 0.15);

// 今までの文字やイラストを消す
document.querySelectorAll(
    '#decline .stage > :not(#decline-question):not(#catch-data)'
).forEach(el => {
    el.style.opacity = 1 - questionProgress;
});

if (d >= 0.78) {
    $('#catch-data').style.opacity = 1 - questionProgress;
}

// 問いかけをふわっと表示
$('#decline-question').style.opacity = questionProgress;

$('#decline-question').style.transform =
    `translate(-50%, ${-40 - questionProgress * 10}%)`;
let swim = clamp((r - .18) / .82);
// 網をスクロールに合わせて広げる
let netProgress = clamp((swim - 0.3) / 0.35);

if (swim >= 0.3 && swim < 0.65) {

    $('#net').style.opacity = 1;

    if (net?.isLoaded) {
        net.goToAndStop(
            netProgress * (net.totalFrames - 1),
            true
        );
    }

} else {

    $('#net').style.opacity = 0;

}
// ゴミが流れるアニメーション
let gomiProgress = clamp((swim - 0.65) / 0.35);

// ゴミを徐々に出現させる
$('#gomi-bukuro').style.opacity =
    clamp(gomiProgress * 5);

$('#gomi-pet').style.opacity =
    clamp(gomiProgress * 5);

// ゴミ袋を右に流す
$('#gomi-bukuro').style.transform =
    `translateX(${gomiProgress * 200}px)`;

// ペットボトルを右に流す
$('#gomi-pet').style.transform =
    `translateX(${gomiProgress * 150}px)`;

// ゴミ袋を揺らす
if (gomiBukuro?.isLoaded) {
    gomiBukuro.goToAndStop(
        gomiProgress * (gomiBukuro.totalFrames - 1),
        true
    );
}

// ペットボトルを揺らす
if (gomiPet?.isLoaded) {
    gomiPet.goToAndStop(
        gomiProgress * (gomiPet.totalFrames - 1),
        true
    );
}
// 水の動き
$('#waves').setAttribute(
    'transform',
    `translate(${swim * 100} 0)`
);

// ウナギが同じ大きさのまま泳ぐ
$('#fish').setAttribute(
    'transform',
    `translate(${100 + swim * 790}
    ${180 + Math.sin(swim * 12) * 45})
    scale(1)`
);

// スクロールに合わせて内容を変更
if (swim < 0.3) {

    $('#life').textContent =
        '天然ウナギが減っている。';

    $('#lifeText').textContent =
        '海と川を行き来するウナギ。その数は減少している。';

    $('.river').style.backgroundColor = '#477f89';

} else if (swim < 0.65) {

    $('#life').textContent =
        '01. 過剰な漁獲';

    $('#lifeText').textContent =
        'ウナギの獲りすぎは、繁殖する個体や次の世代の減少につながる。';

    $('.river').style.backgroundColor = '#477f89';

} else {

    $('#life').textContent =
        '02. 環境の悪化';

    $('#lifeText').textContent =
        '水質汚染や河川開発によって、ウナギが暮らせる環境が失われている。';

    $('.river').style.backgroundColor = '#565e4c';
}
}
let ticking = false;

function schedule() {
    if (!ticking) {
        ticking = true;

        requestAnimationFrame(() => {
            render();
            ticking = false;
        });
    }
}

addEventListener('scroll', schedule, {passive: true});
addEventListener('resize', schedule);document.querySelectorAll('[data-answer]').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('[data-answer]').forEach(b=>{b.classList.toggle('selected',b===btn);b.setAttribute('aria-pressed',String(b===btn));});let correct=btn.dataset.answer==='2';let msg=correct?'正解！ あと何回食べられるかは、誰にもわからないんだ。僕たちのこれからの行動で変わるんだ。':'残念！ 食べられる回数は決まっていないんだ。';$('#answer').textContent=msg;$('#mascot').animate(correct?[{transform:'translateY(0)'},{transform:'translateY(-25px)'},{transform:'translateY(0)'}]:[{transform:'rotate(-8deg)'},{transform:'rotate(8deg)'},{transform:'rotate(0)'}],{duration:450});if('speechSynthesis'in window){speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(msg);u.lang='ja-JP';u.pitch=1.3;speechSynthesis.speak(u);}}));

// エンディングのアニメーション

if (window.lottie && document.getElementById('ending-animation')) {
    lottie.loadAnimation({
        container: document.getElementById('ending-animation'),
        renderer: 'svg',
        loop: true,
        autoplay: true,
        path: './images/unagisaigo-new.json'
    });
}
// 箸のウナギと同じ絵を、画面をまたいで移動させる。
function moveEel(p) {

    const host = $('#travel-eel');
    const rect = $('#chopsticks').getBoundingClientRect();
    const stage = intro.querySelector('.stage');
    const stageRect = stage.getBoundingClientRect();

    // ウナギの大きさ
    const scale = Math.min(
        rect.width / 1280,
        rect.height / 1024
    );

    // ウナギの最初の位置
    const x = rect.left + (rect.width - 1280 * scale) / 2;

    const y = rect.top - stageRect.top
        + (rect.height - 1024 * scale) / 2;

    // スクロールした距離
    const scrollDistance = Math.max(
        0,
        -intro.getBoundingClientRect().top
    );

    // 落下を始めるタイミング
    const startDistance =
        (intro.offsetHeight - stage.offsetHeight) * 0.5;

    // 落下する距離
    const dy = Math.max(
        0,
        scrollDistance - startDistance
    );

    // ウナギの大きさと位置を指定
    host.style.width = 1280 * scale + 'px';
    host.style.height = 1024 * scale + 'px';

    host.style.left = x + 'px';
    host.style.top = y + dy* 0.5  + 'px';

    // 画面をまたぐときに透明にしない
host.style.opacity =
    intro.getBoundingClientRect().top <= 0 ? 1 : 0;
    if (travelEel?.isLoaded) {
        travelEel.goToAndStop(0, true);
    }
}

// 網のアニメーション
var net = lottie.loadAnimation({
    container: $('#net'),
    renderer: 'svg',
    loop: false,
    autoplay: false,
    path: 'images/ami.json'
});

net.addEventListener('DOMLoaded', render);
// ゴミ袋のアニメーション
var gomiBukuro = lottie.loadAnimation({
    container: $('#gomi-bukuro'),
    renderer: 'svg',
    loop: false,
    autoplay: false,
    path: './images/gomibukuro.json'
});

// ペットボトルのアニメーション
var gomiPet = lottie.loadAnimation({
    container: $('#gomi-pet'),
    renderer: 'svg',
    loop: false,
    autoplay: false,
    path: './images/gomipet.json'
});

gomiBukuro.addEventListener('DOMLoaded', render);
gomiPet.addEventListener('DOMLoaded', render);
// 完全養殖のアニメーション
const farming = $('#farming');
const tank = $('#tank');

// 水槽の中に24尾の稚魚を作る
for (let i = 0; i < 24; i++) {

    const eel = document.createElement('div');

    eel.className = 'baby-eel';

    eel.innerHTML = `
        <svg viewBox="0 0 100 40">
            <path
                d="M5 20 Q20 0 35 20 T65 20 T90 20"
                fill="none"
                stroke="#eee9d4"
                stroke-width="6"
                stroke-linecap="round"
            />
            <circle cx="90" cy="20" r="5" fill="#eee9d4"/>
            <circle cx="92" cy="18" r="1.5" fill="#422b22"/>
        </svg>
    `;

    eel.style.left = (5 + (i % 6) * 15) + '%';
    eel.style.top = (10 + Math.floor(i / 6) * 22) + '%';

    tank.appendChild(eel);
}

// スクロールに合わせて変化
function renderFarming() {

    let f = progress(farming);

    // 稚魚が増えていく
    document.querySelectorAll('.baby-eel').forEach((eel, i) => {

        eel.style.opacity =
            clamp(f * 18 - (i - 5));

        eel.style.transform =
            `translateY(${Math.sin(f * 15 + i) * 8}px)`;

    });

    // 年度と生産コストの変化
    if (f < 0.33) {

        $('#farm-year').textContent = '2016年度';
        $('#farm-price').textContent = '約40,000円';

    } else if (f < 0.66) {

        $('#farm-year').textContent = '2020年度';
        $('#farm-price').textContent = '約3,700円';

    } else {

        $('#farm-year').textContent = '2023年度';
        $('#farm-price').textContent = '約1,800円';

    }
}

addEventListener('scroll', renderFarming);
addEventListener('resize', renderFarming);

renderFarming();
render();
const finalEel = lottie.loadAnimation({
    container: document.getElementById('final-eel'),
    renderer: 'svg',
    loop: false,
    autoplay: false,
    path: './images/unagitantai(5).json'
});

let finalChopsticks;

fetch('./images/hasinomi.json')
    .then(res => res.json())
    .then(data => {

        // 箸を閉じる動きを追加
        data.layers.forEach((layer, i) => {
            const pos = layer.ks.p.k;

            const end = [
                pos[0] + (i === 0 ? -110 : 110),
                pos[1] + (i === 0 ? -45 : 45)
            ];

            layer.ks.p = {
                a: 1,
                k: [
                    { t: 0, s: pos, h: 1 },
                    {
                        t: 210,
                        s: pos,
                        e: end,
                        i: { x: 0.5, y: 1 },
                        o: { x: 0.5, y: 0 }
                    },
                    { t: 300, s: end }
                ]
            };
        });

        finalChopsticks = lottie.loadAnimation({
            container: document.getElementById('final-chopsticks'),
            renderer: 'svg',
            loop: false,
            autoplay: false,
            animationData: data
        });

        finalChopsticks.addEventListener(
            'DOMLoaded', renderFinal
        );
    });

function renderFinal() {
    const scene = document.getElementById('final-catch');
    const rect = scene.getBoundingClientRect();

    const p = clamp(
        (window.innerHeight * 0.9 - rect.top)
        / (window.innerHeight * 0.7)
    );

    const fall = clamp(p / 0.7);

    // ウナギが上から落ちてくる
    const eel = document.getElementById('final-eel');

eel.style.top = (-20 + fall * 140) + '%';
    eel.style.opacity = clamp(p * 10);

    // 落ちてきたウナギを箸でキャッチ
    if (finalChopsticks?.isLoaded) {
        finalChopsticks.goToAndStop(
            p * (finalChopsticks.totalFrames - 1),
            true
        );
    }

    if (finalEel?.isLoaded) {
        finalEel.goToAndStop(0, true);
    }
}

window.addEventListener('scroll', renderFinal);
window.addEventListener('resize', renderFinal);
finalEel.addEventListener('DOMLoaded', renderFinal);
// オープニングのロゴ

// オープニングのロゴとうなぎ丼

const opening = document.getElementById('opening');
const openingLogo = document.getElementById('opening-logo');
const openingEel = document.getElementById('opening-eel');

// ロゴのアニメーション
const logoAnimation = lottie.loadAnimation({
    container: openingLogo,
    renderer: 'svg',
    loop: false,
    autoplay: true,
    path: './images/logo.json'
});

// うなぎ丼の読み込み
const openingEelAnimation = lottie.loadAnimation({
    container: openingEel,
    renderer: 'canvas',
    loop: false,
    autoplay: false,
    path: './images/unadonn.json'
});

openingEelAnimation.addEventListener('DOMLoaded', () => {
    openingEelAnimation.goToAndStop(0, true);
    renderOpening();
});

// スクロール演出
function renderOpening() {

    const rect = opening.getBoundingClientRect();

    const p = clamp(
        -rect.top /
        (opening.offsetHeight - window.innerHeight)
    );

    // うなぎ丼を拡大する
    const zoom = clamp(p / 0.55);
    const scale = 1 + Math.pow(zoom, 2) * 15;

    openingEel.style.transform =
        `translateY(${-zoom * 25}vh) scale(${scale})`;

    // ロゴを消す
    openingLogo.style.transform = 'scale(1)';
    openingLogo.style.opacity = clamp(1 - p * 5);

    // 赤い画面を出現させる
    const red = clamp((p - 0.45) / 0.1);

    // 左右の扉を開く
    const gateOpen = clamp((p - 0.65) / 0.35);

    const leftGate =
        document.getElementById('opening-gate-left');

    const rightGate =
        document.getElementById('opening-gate-right');

    leftGate.style.opacity = red;
    rightGate.style.opacity = red;

    leftGate.style.transform =
        `translateX(${-gateOpen * 101}%)`;

    rightGate.style.transform =
        `translateX(${gateOpen * 101}%)`;

    // 赤い画面になったら丼を消す
    openingEel.style.opacity =
        1 - clamp((p - 0.55) / 0.1);

    // 背景を透明にして次のページを見せる
    opening.querySelector('.opening-stage').style.background =
        p < 0.65 ? '#f4ebd7' : 'transparent';

    // スクロール案内を消す
    document.querySelector('.opening-scroll').style.opacity =
        clamp(1 - p * 5);
}
window.addEventListener('scroll', renderOpening);
window.addEventListener('resize', renderOpening);

renderOpening();
// 私たちにできること

const actionButtons =
    document.querySelectorAll('[data-action]');

const actionRiver =
    document.getElementById('action-river');

const actionFish =
    document.getElementById('action-fish');

const actionStates = [false, false, false];

// ウナギを表示する
function renderAction() {
    // 選ぶことで、守る。を押すと網が消える
    document.getElementById('action-net')
        .classList.toggle('removed', actionStates[0]);
    const count = actionStates.filter(Boolean).length;

    // 川の色を変える
    const colors = [
        '#858579',
        '#748f89',
        '#639d98',
        '#477f89'
    ];

    actionRiver.style.backgroundColor = colors[count];

  // ゴミが小さくなりながら消える
document.querySelectorAll('.action-trash')
    .forEach(trash => {
        trash.classList.toggle(
            'removed', actionStates[1]
        );
    });

    // ウナギを増やす
    actionFish.innerHTML = '';

    for (let i = 0; i < 1 + count * 2; i++) {

        const eel = document.createElement('div');

        eel.className = 'action-eel';

        eel.innerHTML = `
            <svg viewBox="0 0 100 40">
                <path
                    d="M5 20 Q20 0 35 20 T65 20 T90 20"
                    fill="none"
                    stroke="#344b4b"
                    stroke-width="9"
                    stroke-linecap="round"
                />
                <ellipse cx="90" cy="20"
                    rx="8" ry="6" fill="#344b4b"/>
                <circle cx="94" cy="18"
                    r="1.5" fill="white"/>
            </svg>
        `;

        eel.style.left = (10 + (i % 3) * 30) + '%';
        eel.style.top = (15 + Math.floor(i / 3) * 30) + '%';
        eel.style.animationDelay = (i * -0.5) + 's';

        actionFish.appendChild(eel);
    }

    // 選択数に合わせてメッセージを変更
    const messages = [
        '小さな行動から、始めてみよう。',
        'その選択が、未来への第一歩。',
        '一人ひとりの行動が、未来につながる。',
        '私たちの選択が、未来の食卓を変えていく。'
    ];

    document.getElementById('action-message')
        .textContent = messages[count];
}

// ボタンを押したとき
actionButtons.forEach((button, i) => {

    button.setAttribute('aria-pressed', 'false');

    button.addEventListener('click', () => {

        actionStates[i] = !actionStates[i];

        button.classList.toggle(
            'selected', actionStates[i]
        );

        button.setAttribute(
            'aria-pressed', String(actionStates[i])
        );

        renderAction();
    });
});

renderAction();
// 課題解決ページのゴミ袋
const actionGomiBukuro = lottie.loadAnimation({
    container: document.getElementById('action-gomi-bukuro'),
    renderer: 'svg',
    loop: true,
    autoplay: true,
    path: './images/gomibukuro.json'
});

// 課題解決ページのペットボトル
const actionGomiPet = lottie.loadAnimation({
    container: document.getElementById('action-gomi-pet'),
    renderer: 'svg',
    loop: true,
    autoplay: true,
    path: './images/gomipet.json'
});
// 課題解決ページの網
const actionNet = lottie.loadAnimation({
    container: document.getElementById('action-net'),
    renderer: 'svg',
    loop: false,
    autoplay: false,
    path: './images/ami.json'
});

// 網がかかった状態で止める
actionNet.addEventListener('DOMLoaded', () => {
    actionNet.goToAndStop(
        actionNet.totalFrames - 1, true
    );
});