// Hardcoded Data (Restored)
const rawData = {
    products: [
        ["產品主分類", "產品類型", "產品名稱", "單價", "圖片名稱(鋁材圖配件2D圖)", "圖片名稱(配件3D圖)", "單位", "狀態", "規格描述"],
        ["鋁材", "20系列", "2020型", 1.6, "2020型.png", "", "cm", "", ""],
        ["鋁材", "20系列", "2040型", 1.6, "2040型.png", "", "cm", "", ""],
        ["", "", "", "", "", "", "", "", ""],
        ["鋁材", "30系列", "3030輕型", 1.6, "3030輕型.png", "", "cm", "", ""],
        ["鋁材", "30系列", "3060輕型", 1.6, "3060輕型.png", "", "cm", "", ""],
        ["鋁材", "30系列", "3030重型", 1.6, "3030重型.png", "", "cm", "", ""],
        ["鋁材", "30系列", "3060重型", 1.6, "3060重型.png", "", "cm", "", ""],
        ["", "", "", "", "", "", "", "", ""],
        ["鋁材", "40系列", "4040輕型", 1.6, "4040輕型.png", "", "cm", "", ""],
        ["鋁材", "40系列", "4080輕型", 1.6, "4080輕型.png", "", "cm", "", ""],
        ["鋁材", "40系列", "4040重型", 1.6, "4040重型.png", "", "cm", "", ""],
        ["鋁材", "40系列", "4080重型", 1.6, "4080重型.png", "", "cm", "", ""],
        ["", "", "", "", "", "", "", "", ""],
        ["配件", "20系列", "M4六角螺絲", 1, "20M4六角螺絲2D.png", "", "個", "", ""],
        ["配件", "20系列", "M4螺母", 1, "20M4螺母2D.png", "", "個", "", ""],
        ["配件", "20系列", "三角連結塊(含M4螺絲x2,M4螺母x2)", 20, "20三角連結塊2D.png", "", "組", "", ""],
        ["配件", "20系列", "平板連結片(含M4螺絲x2,M4螺母x2)", 20, "20平板連結片2D.png", "", "組", "", ""],
        ["配件", "20系列", "L層板架(含M4螺絲x2,M4螺母x2)", 20, "20L層板架2D.png", "", "組", "", ""],
        ["配件", "20系列", "轉向連結塊(含M4螺絲x2,M4螺母x2)", 15, "20轉向連結塊2D.png", "", "組", "", ""],
        ["配件", "20系列", "絞鍊(含M4螺絲x4,M4螺母x4)", 20, "20絞鍊2D.png", "", "組", "", ""],
        ["配件", "20系列", "隱式層板架", 10, "20隱式層板架2D.png", "", "個", "", ""],
        ["配件", "20系列", "合金把手(含M4螺絲x2,M4螺母x2)", 30, "20合金把手2D.png", "", "組", "", ""],
        ["配件", "20系列", "3mm六角板手", 2, "203mm六角板手2D.png", "", "支", "", ""],
        ["", "", "", "", "", "", "", "", ""],
        ["配件", "30系列", "M6六角螺絲", 1, "30M6六角螺絲2D.png", "", "個", "", ""],
        ["配件", "30系列", "M6螺母", 1, "30M6螺母2D.png", "", "個", "", ""],
        ["配件", "30系列", "三角連結塊(含M6螺絲x2,M6螺母x2)", 20, "30三角連結塊2D.png", "", "組", "", ""],
        ["配件", "30系列", "平板連結片(含M6螺絲x2,M6螺母x2)", 20, "30平板連結片2D.png", "", "組", "", ""],
        ["配件", "30系列", "L層板架(含M6螺絲x2,M6螺母x2)", 25, "30L層板架2D.png", "", "組", "", ""],
        ["配件", "30系列", "轉向連結塊(含M6螺絲x2,M6螺母x2)", 15, "30轉向連結塊2D.png", "", "組", "", ""],
        ["配件", "30系列", "180度連接板(含M6螺絲x4,M6螺母x4)", 40, "30180度連接板2D.png", "", "組", "", ""],
        ["配件", "30系列", "靜音輪腳架固定器(含M6螺絲x2,M6螺母x2)", 20, "30靜音輪腳架固定器2D.png", "", "組", "", ""],
        ["配件", "30系列", "絞鍊(含M6螺絲x4,M6螺母x4)", 30, "30絞鍊2D.png", "", "組", "", ""],
        ["配件", "30系列", "隱式層板架", 15, "30隱式層板架2D.png", "", "個", "", ""],
        ["配件", "30系列", "180度連結器(含M6螺絲x2,M6螺母x2)", 50, "30180度連結器2D.png", "", "組", "", ""],
        ["配件", "30系列", "金屬端蓋(含M6平頭螺絲x1)", 10, "30金屬端蓋2D.png", "", "組", "", ""],
        ["配件", "30系列", "靜音輪", 50, "30靜音輪2D.png", "", "個", "", ""],
        ["配件", "30系列", "腳架", 30, "30腳架2D.png", "", "個", "", ""],
        ["配件", "30系列", "合金把手(含M6螺絲x2,M6螺母x2)", 40, "30合金把手2D.png", "", "組", "", ""],
        ["配件", "30系列", "5mm六角板手", 2, "305mm六角板手2D.png", "", "個", "", ""],
        ["", "", "", "", "", "", "", "", ""],
        ["配件", "40系列", "M8六角螺絲", 1, "40M8六角螺絲2D.png", "", "個", "", ""],
        ["配件", "40系列", "M8螺母", 1, "40M8螺母2D.png", "", "個", "", ""],
        ["配件", "40系列", "三角連結塊(含M8螺絲x2,M8螺母x2)", 20, "40三角連結塊2D.png", "", "組", "", ""],
        ["配件", "40系列", "平板連結片(含M8螺絲x2,M8螺母x2)", 30, "40平板連結片2D.png", "", "組", "", ""],
        ["配件", "40系列", "L層板架(含M8螺絲x2,M8螺母x2)", 35, "40L層板架2D.png", "", "組", "", ""],
        ["配件", "40系列", "轉向連結塊(含M8螺絲x2,M8螺母x2)", 15, "40轉向連結塊2D.png", "", "組", "", ""],
        ["配件", "40系列", "180度連接板(含M8螺絲x4,M8螺母x4)", 50, "40180度連接板2D.png", "", "組", "", ""],
        ["配件", "40系列", "靜音輪腳架固定器(含M8螺絲x2,M8螺母x2)", 20, "40靜音輪腳架固定器2D.png", "", "組", "", ""],
        ["配件", "40系列", "絞鍊(含M8螺絲x4,M8螺母x4)", 35, "40絞鍊2D.png", "", "組", "", ""],
        ["配件", "40系列", "隱式層板架", 20, "40隱式層板架2D.png", "", "個", "", ""],
        ["配件", "40系列", "180度連結器(含M8螺絲x2,M8螺母x2)", 50, "40180度連結器2D.png", "", "組", "", ""],
        ["配件", "40系列", "金屬端蓋(含M8平頭螺絲x1)", 10, "40金屬端蓋2D.png", "", "組", "", ""],
        ["配件", "40系列", "靜音輪", 50, "40靜音輪2D.png", "", "個", "", ""],
        ["配件", "40系列", "腳架", 30, "40腳架2D.png", "", "個", "", ""],
        ["配件", "40系列", "合金把手組(含M8螺絲x2,M8螺母x2)", 50, "40合金把手組2D.png", "", "組", "", ""],
        ["配件", "40系列", "6mm六角板手", 2, "406mm六角板手2D.png", "", "個", "", ""]
    ],
    projects: [
        ["ID", "專案名稱", "描述", "Youtube", "PDF", "情境圖", "完成圖", "step1", "step2", "step3", "step4"],
        ["LUTU-01", "螃蟹車", "靈活移動的板車平台 - 適合搬運重物或作為移動底座使用", "#", "#", "deco1.png", "2040型.png", "2040型.png", "2040型.png", "2040型.png", "2040型.png"],
        ["LUTU-02", "茶几", "", "", "", "deco2.png", "", "", "", "", ""],
        ["LUTU-03", "側掛衣架", "", "", "", "deco3.png", "", "", "", "", ""],
        ["LUTU-04", "地燈", "", "", "", "deco4.png", "", "", "", "", ""],
        ["LUTU-05", "手推車", "", "", "", "deco5.png", "", "", "", "", ""],
        ["LUTU-06", "移動桌腳", "", "", "", "deco6.png", "", "", "", "", ""]
    ],
    customCases: [
        ["CASE", "專案名稱", "描述", "PDF", "材料圖", "正面", "側面", "客戶現場"],
        ["CASE-01", "3030重型-床頭櫃", "n採用工業級鋁型材打造，n比傳統全木櫃結構更穩固紮實，n徹底告別搬運後易鬆散搖晃的煩惱。n鋁製骨架天生具備防水、n防鏽且無蟲蛀風險的特性，n搭配耐磨好清潔的系統板材，n日常保養輕鬆無負擔。n獨特的開放式骨架設計，n大幅降低了櫃體的視覺厚重感，n通透輕盈的造型，n是小空間也能擁有的質感收納首選。", "#", "n【3030鋁材重型】 n44cm x14支 n60cm x4 nn【系統板材18mm厚】n頂板 500mmx500mm x1 nn大抽屜n上板 383mmx150mm x1 n下板 419mmx150mm x1 n側板 482mmx150mm x2 nn小抽屜n上板 383mmx105mm x2 n下板 419mmx105mm x2 n側板 482mmx105mm x4nn【系統板材8mm厚】n底板 474mmx393mm x3 nn鈕扣型連結器 x28 nm6螺絲 x56 nm6螺母 x56n58平頭螺絲10mm x6 n58扁頭螺絲8mm x6n滑軌 x6 n黑合金把手 x3 ", "成品1正.png", "成品1側.png", "成品1客.jpg"]
    ]
};

let products = [];
let projects = [];
let customCases = [];
let cart = [];
let currentSeries = '20';
let selectedProfile = null;
const API_URL = "https://script.google.com/macros/s/AKfycbxEn0_QHCdDmA24QNrXOfFVg2lSlvdt9R7opPpLmOrxEZGxm0L7t73CWneKlaHHo8ZV/exec";

document.addEventListener('DOMContentLoaded', initData);

async function initData() {
    try {
        // Fetch data from Google Sheets Backend
        console.log("Fetching data from:", API_URL);
        const response = await fetch(API_URL);
        const data = await response.json();

        // Fallback to local rawData if fetch returns empty/error structures (optional, but good for safety)
        // const data = remoteData || rawData; 

        if (data.products) {
            products = data.products.slice(1).map(function (row) {
                if (!row || row.length < 3) return null;
                return {
                    type: row[0],
                    series: String(row[1] || '').replace('系列', '').trim(),
                    name: row[2],
                    price: row[3],
                    img2d: row[4],
                    img3d: row[5],
                    unit: row[6],
                    status: row[7],
                    desc: row[8]
                };
            }).filter(function (p) {
                return p && p.name && p.status !== '下架';
            });
        }

        if (data.projects) {
            projects = data.projects.slice(1).map(function (row) {
                // Correct Mapping based on User's Excel:
                // [0]ID, [1]Name, [2]Desc, [3]YT, [4]PDF, [5]Scene, [6]Complete, [7]Step1, [8]Step2, [9]Step3, [10]Step4
                let cleanSteps = [];
                if (row[7]) cleanSteps.push({ img: row[7], text: '步驟1' });
                if (row[8]) cleanSteps.push({ img: row[8], text: '步驟2' });
                if (row[9]) cleanSteps.push({ img: row[9], text: '步驟3' });
                if (row[10]) cleanSteps.push({ img: row[10], text: '步驟4' });
                return {
                    id: row[0],
                    title: row[1],
                    desc: row[2],
                    yt: row[3],
                    pdf: row[4],
                    sceneImg: row[5],
                    completeImg: row[6],
                    steps: cleanSteps
                };
            });
        }

        if (data.customCases) {
            customCases = data.customCases.slice(1).map(function (row) {
                return {
                    id: row[0],
                    name: row[1],
                    desc: row[2],
                    pdf: row[3],
                    materialText: row[4],
                    img1: row[5], // F column (Front)
                    img2: row[6], // G column (Side)
                    img3: row[7]  // H column (Client)
                };
            });
        }

        // Init Data Complete
        // console.log("System Loaded " + products.length + " products.");
        switchSeries('20'); // FIX: Use switchSeries to init Description & Tab State
        // Render Project/Custom lists initially to populate them
        renderProjects();
        renderCustomCases();

    } catch (e) {
        console.error("Init Error", e);
        document.getElementById('aluminum-grid').innerHTML = '<p>資料載入錯誤</p>';
    }
}

function renderCustomCases() {
    let container = document.getElementById('custom-cases-container');
    if (!customCases || customCases.length === 0) {
        container.innerHTML = '<p style="text-align:center; padding:20px; color:#999;">目前無客製成品資料，請確認後台是否已更新。</p>';
        return;
    }
    let html = '';
    customCases.forEach(function (c) {
        // Direct mapping from Cols F, G, H
        let collage1 = (c.img1 && c.img1.trim()) ? 'assets/' + c.img1.trim() : 'https://placehold.co/300x200?text=正面';
        let collage2 = (c.img2 && c.img2.trim()) ? 'assets/' + c.img2.trim() : 'https://placehold.co/300x200?text=側面';
        let collage3 = (c.img3 && c.img3.trim()) ? 'assets/' + c.img3.trim() : 'https://placehold.co/300x400?text=客戶實拍';

        let pdfUrl = (c.pdf && c.pdf !== '') ? c.pdf : '#';
        let pdfTarget = (pdfUrl !== '#') ? 'target="_blank"' : '';
        let pdfBtn = '<a href="' + pdfUrl + '" ' + pdfTarget + ' class="btn-pdf"><i class="fas fa-file-pdf"></i> 下載 PDF</a>';

        // Format Material Text (newlines to br, trim each line)
        let matText = (c.materialText) ? c.materialText.split('n').map(line => line.trim()).join('<br>') : '無材料表資料';

        // Format Description Text (Fix 'n' char acting as newline)
        let descText = (c.desc) ? c.desc.split('n').map(s => s.trim()).join('<br>') : '';

        html += `
        <div class="custom-case-row">
            <!-- 1. Info Column -->
            <div class="case-info">
                <div>
                    <div class="case-title">${c.name}</div>
                    <div class="case-desc">${descText}</div>
                </div>
                <div>
                ${pdfBtn}
                </div>
            </div>
            
            <!-- 2. Material Text Column (Replacing Image) -->
            <div class="case-material" style="position:relative;">
                <div class="collage-label" style="top:5px; left:5px; background:rgba(255,255,255,0.9);">材料表</div>
                <div class="material-text-content">
                    ${matText}
                </div>
            </div>

            <!-- 3. Collage Column -->
            <div class="case-collage">
                <div class="collage-left">
                    <div class="collage-item">
                        <div class="collage-label">正面</div>
                        <img src="${collage1}" class="collage-img" onclick="showLightbox(this.src)">
                    </div>
                    <div class="collage-item">
                        <div class="collage-label">側面</div>
                        <img src="${collage2}" class="collage-img" onclick="showLightbox(this.src)">
                    </div>
                </div>
                <div class="collage-right">
                    <div class="collage-item">
                        <div class="collage-label">客戶實拍</div>
                        <img src="${collage3}" class="collage-img h-full" onclick="showLightbox(this.src)">
                    </div>
                </div>
            </div>
        </div>`;
    });
    container.innerHTML = html;
}

window.switchView = function (view) {
    let btns = document.querySelectorAll('.nav-item');
    for (let i = 0; i < btns.length; i++) { btns[i].classList.remove('active'); }

    document.getElementById('view-product').classList.add('hidden');
    document.getElementById('view-projects').classList.add('hidden');
    document.getElementById('view-about').classList.add('hidden');
    document.getElementById('view-custom').classList.add('hidden');

    document.documentElement.style.setProperty('--accent', '#77858c');

    if (view === 'projects') {
        document.querySelector('.project-tab').classList.add('active');
        document.getElementById('view-projects').classList.remove('hidden');
        renderProjects();
    } else if (view === 'about') {
        document.querySelector('.about-tab').classList.add('active');
        document.getElementById('view-about').classList.remove('hidden');
    } else if (view === 'custom') {
        document.querySelector('.custom-tab').classList.add('active');
        document.getElementById('view-custom').classList.remove('hidden');
        renderCustomCases();
    } else {
        // Default: Product View (e.g. view === 'product')
        document.getElementById('view-product').classList.remove('hidden');
    }
};

function renderSeries(series) {
    let list = products.filter(function (p) { return p.series === series; });
    let al = list.filter(function (p) { return p.type === '鋁材'; });
    let acc = list.filter(function (p) { return p.type === '配件'; });

    let alHtml = '';
    if (al.length > 0) {
        for (let i = 0; i < al.length; i++) {
            let p = al[i];
            alHtml += '<div class="profile-card" onclick="selectProfile(\'' + p.name + '\')" id="card-' + p.name + '">';
            alHtml += '<div class="profile-img"><img src="assets/' + p.img2d + '" style="width:100%;height:100%;object-fit:contain;" onerror="this.src=\'https://placehold.co/100?text=No+Img\'"></div>';
            alHtml += '<div><b>' + p.name + '</b></div>';
            alHtml += '<small>NT$' + p.price + '/' + p.unit + '</small>';
            alHtml += '</div>';
        }
    } else { alHtml = '<p>無資料</p>'; }

    document.getElementById('aluminum-grid').innerHTML = alHtml;

    if (al.length > 0) {
        selectProfile(al[0].name);
    } else {
        document.getElementById('aluminum-input-area').classList.add('hidden');
        selectedProfile = null;
    }

    let accHtml = '';
    if (acc.length > 0) {
        for (let i = 0; i < acc.length; i++) {
            let p = acc[i];
            let img3dSrc = (p.img3d && p.img3d !== '') ? 'assets/' + p.img3d : '';
            let img3dError = "this.parentElement.style.background='#eee';this.style.display='none';this.parentElement.innerHTML='<span style=\"color:#999;font-size:12px;\">3D (待補)</span>'";

            accHtml += '<div class="acc-card">';
            accHtml += '<div class="acc-images">';

            // 2D Image
            accHtml += '<div class="acc-img-wrapper" onclick="showLightbox(\'assets/' + p.img2d + '\')">';
            accHtml += '<span class="img-label">2D</span>';
            accHtml += '<img src="assets/' + p.img2d + '" class="acc-img">';
            accHtml += '</div>';

            // 3D Image
            accHtml += '<div class="acc-img-wrapper" onclick="if(\'' + img3dSrc + '\') showLightbox(\'' + img3dSrc + '\')">';
            accHtml += '<span class="img-label">3D</span>';
            if (img3dSrc) {
                accHtml += '<img src="' + img3dSrc + '" class="acc-img" onerror="' + img3dError + '">';
            } else {
                accHtml += '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:#ccc;font-size:0.8rem;">無 3D 圖</div>';
            }
            accHtml += '</div>';
            accHtml += '</div>'; // end acc-images

            accHtml += '<div class="acc-info"><div>' + p.name + '</div><div style="color:red;">NT$' + p.price + '</div></div>';

            let existing = cart.find(item => item.id === p.name + '_' + series);
            let currentQty = existing ? existing.qty : 0;

            // Define Series Colors (Pastel)
            let seriesColor = '#eee';
            let grayColor = '#e0e0e0'; // Fixed Gray for decrease
            if (series === '20') { seriesColor = '#BDE0F5'; }
            if (series === '30') { seriesColor = '#F5C2A5'; }
            if (series === '40') { seriesColor = '#B7E0A1'; }

            accHtml += '<div class="acc-controls" style="gap:8px; border:none; margin-top:2px;">';
            // Increase Button (Left, Series Pastel Color) - Pass SERIES
            accHtml += `<button class="btn-qty" style="background:${seriesColor}; color:#333; border-radius:4px;" onclick="changeAccQty('${p.name}', 1, '${series}')">+</button>`;

            // Input (Middle) - Pass SERIES
            accHtml += `<input type="number" id="acc-input-${p.name}" class="input-qty-no-arrow" value="${currentQty}" min="0" onchange="updateAccessory('${p.name}',this.value, '${series}')" style="border:1px solid #ddd; border-radius:4px;">`;

            // Decrease Button (Right, Light Gray) - Pass SERIES
            accHtml += `<button class="btn-qty" style="background:${grayColor}; color:#333; border-radius:4px;" onclick="changeAccQty('${p.name}', -1, '${series}')">-</button>`;
            accHtml += '</div>';
            accHtml += '</div>'; // end acc-card
        }
    } else { accHtml = '<p>無資料</p>'; }

    document.getElementById('accessories-list').innerHTML = accHtml;
    renderAccessoryList();
}

window.changeAccQty = function (name, delta, series) {
    let input = document.getElementById('acc-input-' + name);
    if (!input) return;
    let current = parseInt(input.value) || 0;
    let newVal = current + delta;
    if (newVal < 0) newVal = 0;
    input.value = newVal;
    updateAccessory(name, newVal, series);
};

function renderAccessoryList() {
    // Show chosen accessories (len == 0)
    let items = cart.filter(item => item.len === 0 || !item.len);
    let html = '';

    let panel = document.getElementById('accessories-panel');

    if (items.length > 0) {
        items.forEach(item => {
            let color = '#555';
            // Use stored series if available, otherwise fallback (for safety)
            let s = item.series;
            if (!s) {
                // Fallback if series not in cart (old session?)
                let p = products.find(prod => prod.name === item.name);
                if (p) s = p.series;
            }

            if (s === '20') color = '#2980b9';
            else if (s === '30') color = '#d35400';
            else if (s === '40') color = '#27ae60';

            html += `
            <div class="spec-row">
                <div class="spec-info">
                    <span style="font-weight:bold; margin-right:8px; color:${color};">${item.name}</span>
                    <span style="color:#aaa;"></span>
                    <span>NT$${Math.round(item.price * item.qty)}</span>
                </div>
                <div class="spec-actions">
                    <span style="margin-right:10px;">數量：${item.qty}</span>
                    <button class="btn-mini-del" onclick="updateAccessory('${item.name}', 0, '${item.series}')" title="刪除">
                        <i class="fas fa-times-circle"></i>
                    </button>
                </div>
            </div>`;
        });

        let subtotal = items.reduce((sum, item) => sum + (item.price * item.qty), 0);
        html += `
        <div class="spec-row" style="border-top:2px dashed #eee; margin-top:10px; padding-top:10px; justify-content:flex-end;">
            <div style="font-size:1.1rem; font-weight:bold; color:var(--primary);">
                配件小計：NT$${Math.round(subtotal)}
            </div>
        </div>`;
    } else {
        html = '<div style="text-align:center; color:#ccc; padding:20px;">尚無選購配件</div>';
    }

    if (panel) panel.classList.remove('hidden');
    document.getElementById('selected-accessories-list').innerHTML = html;
}

window.selectProfile = function (name) {
    let cards = document.querySelectorAll('.profile-card');
    for (let i = 0; i < cards.length; i++) { cards[i].classList.remove('selected'); }

    let target = document.getElementById('card-' + name);
    if (target) target.classList.add('selected');

    selectedProfile = products.find(function (p) { return p.name === name; });
    document.getElementById('selected-profile-name').innerText = name;
    document.getElementById('aluminum-input-area').classList.remove('hidden');
    renderSpecList();
};

window.addProfileToCart = function () {
    let len = document.getElementById('profile-len').value;
    let qty = document.getElementById('profile-qty').value;

    if (!len || len < 10 || !qty || qty < 1) { alert("長度需至少 10 公分，且數量需大於 0"); return; }
    addToCart(selectedProfile, parseInt(qty), parseInt(len));
    renderSpecList();
    document.getElementById('profile-len').value = '';
};

function renderSpecList() {
    if (!selectedProfile) return;

    // Show ALL configured profiles (length > 0)
    let items = cart.filter(item => item.len > 0);
    let html = '';

    if (items.length > 0) {
        items.forEach(item => {
            let color = '#555';
            // Use stored series if available
            let s = item.series;
            if (!s && item.name) {
                if (item.name.startsWith('20')) s = '20';
                else if (item.name.startsWith('30')) s = '30';
                else if (item.name.startsWith('40')) s = '40';
            }

            if (s === '20') color = '#2980b9';
            if (s === '30') color = '#d35400';
            if (s === '40') color = '#27ae60';

            html += `
            <div class="spec-row">
                <div class="spec-info">
                    <span style="font-weight:bold; margin-right:8px; color:${color};">${item.name}</span>
                    <span>L ${item.len} cm</span>
                    <span style="color:#aaa;"></span>
                    <span>NT$${Math.round(item.price * item.len * item.qty)}</span>
                </div>
                <div class="spec-actions">
                    <div class="spec-edit">
                        數量：<input type="number" value="${item.qty}" min="1" onchange="updateSpecQty('${item.id}', this.value)">
                    </div>
                    <button class="btn-mini-del" onclick="removeSpecItem('${item.id}')" title="刪除">
                        <i class="fas fa-times-circle"></i>
                    </button>
                </div>
            </div>`;
        });

        let subtotal = items.reduce((sum, item) => sum + (item.price * item.len * item.qty), 0);
        html += `
        <div class="spec-row" style="border-top:2px dashed #eee; margin-top:10px; padding-top:10px; justify-content:flex-end;">
            <div style="font-size:1.1rem; font-weight:bold; color:var(--primary);">
                鋁材小計：NT$${Math.round(subtotal)}
            </div>
        </div>`;
    }
    document.getElementById('current-specs-list').innerHTML = html;
}

window.updateSpecQty = function (id, newQty) {
    if (newQty < 1) { alert("數量至少為 1"); renderSpecList(); return; }
    let item = cart.find(i => i.id === id);
    if (item) {
        item.qty = parseInt(newQty);
        renderCart();
        renderSpecList();
    }
};

window.removeSpecItem = function (id) {
    cart = cart.filter(i => i.id !== id);
    renderCart();
    renderSpecList();
};

window.updateAccessory = function (name, qty, series) {
    // Find the product based on name AND series to ensure correct item is selected
    let p = products.find(function (item) { return item.name === name && item.series === series; });
    if (!p) {
        // Fallback if series is not provided or product not found with series (e.g., old data)
        p = products.find(function (item) { return item.name === name; });
    }

    if (!p) {
        console.error("Product not found for accessory update:", name, series);
        return;
    }

    if (parseInt(qty) > 0) {
        addToCart(p, parseInt(qty), 0, true);
    } else {
        // Construct the ID using the new accessory ID generation logic
        let idToRemove = p.name + '_' + p.series;
        cart = cart.filter(function (i) { return i.id !== idToRemove; });
        renderCart();
    }
    renderAccessoryList();
};

function addToCart(p, qty, len, isUpdate) {
    if (!len) len = 0;
    if (!isUpdate) isUpdate = false;

    // New ID Generation to handling Series collision for accessories (len==0)
    let id;
    if (len > 0) {
        id = p.name + '-' + len + 'cm';
    } else {
        // Accessories: Append series to ensure uniqueness
        id = p.name + '_' + p.series;
    }

    if (qty <= 0 && isUpdate) {
        cart = cart.filter(function (i) { return i.id !== id; });
    } else {
        let exist = cart.find(function (i) { return i.id === id; });
        if (exist) {
            isUpdate ? exist.qty = qty : exist.qty += qty;
            // Update Series if missing (fix old items)
            if (!exist.series) exist.series = p.series;
        } else {
            cart.push({ id: id, name: p.name, series: p.series, len: len, qty: qty, price: p.price, unit: p.unit, type: p.type, img: p.img2d });
        }
    }
    renderCart();
}

function renderCart() {
    let total = 0;
    let html = '';

    if (cart.length === 0) {
        html = '<div style="text-align:center;color:#999;padding:40px 0;">購物車空空的<br>快去選購吧！</div>';
    } else {
        for (let i = 0; i < cart.length; i++) {
            let item = cart[i];
            let sub = (item.type === '鋁材' && item.unit === 'cm') ? item.price * item.len * item.qty : item.price * item.qty;
            total += sub;
            let specText = (item.len > 0) ? `長度 ${item.len}cm` : '標準規格';

            html += `
            <div class="cart-item">
                <img src="assets/${item.img}" class="cart-item-img" onerror="this.src='https://placehold.co/60?text=No+Img'">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-spec">${specText}</div>
                    <div class="cart-item-price">NT$${Math.round(sub)}</div>
                </div>
                <div class="cart-item-actions">
                    <div class="cart-qty-badge">x ${item.qty}</div>
                    <button class="btn-remove" onclick="removeFromCart('${item.id}')" title="移除"><i class="fas fa-trash-alt"></i> ×</button>
                </div>
            </div>`;
        }
    }
    document.getElementById('cart-items').innerHTML = html;
    document.getElementById('cart-total').innerText = Math.round(total);
    calculateTotalWithDelivery(); // Initial check
    document.getElementById('cart-count').innerText = cart.length;
}

// Add Delivery Fee Listener
document.querySelector('select[name="delivery"]').addEventListener('change', calculateTotalWithDelivery);

function calculateTotalWithDelivery() {
    let baseTotal = 0;
    cart.forEach(item => {
        baseTotal += (item.type === '鋁材' && item.unit === 'cm') ? item.price * item.len * item.qty : item.price * item.qty;
    });

    let deliveryMethod = document.querySelector('select[name="delivery"]').value;
    let deliveryFee = 0;

    // Check for large items (Standard Profile > 150cm? Or just hardcode logic?)
    // User logic: Quote separately for delivery.

    // For '宅配', we display base price + "To be quoted"
    let finalTotal = Math.round(baseTotal);

    // Update Display
    let totalEl = document.getElementById('cart-total');
    if (deliveryMethod === '宅配') {
        // Red color for notice
        totalEl.innerHTML = `${finalTotal} <span style="font-size:0.6em; color:#e74c3c; font-weight:normal;">+ 運費待報價</span>`;
    } else {
        totalEl.innerText = finalTotal;
    }
}

window.removeFromCart = function (id) {
    cart = cart.filter(function (i) { return i.id !== id; });
    renderCart();
    renderSpecList();
};

window.toggleCart = function () { document.getElementById('cart-sidebar').classList.toggle('open'); };
window.showLightbox = function (src) { document.getElementById('lightbox-img').src = src; document.getElementById('lightbox').classList.add('active'); };
window.closeLightbox = function () { document.getElementById('lightbox').classList.remove('active'); };

document.getElementById('order-form').addEventListener('submit', function (e) {
    e.preventDefault();
    if (cart.length === 0) { alert("購物車是空的"); return; }

    let btn = document.getElementById('btn-submit');
    btn.disabled = true; btn.innerText = "傳送中...";

    let formData = new FormData(e.target);
    let payload = { customer: Object.fromEntries(formData.entries()), items: cart, totalEst: document.getElementById('cart-total').innerText };

    fetch(API_URL, {
        method: 'POST',
        mode: 'no-cors', // Important for GAS
        headers: {
            'Content-Type': 'text/plain' // Avoid preflight
        },
        body: JSON.stringify(payload)
    })
        .then(function () {
            // With no-cors, we get an opaque response, we can't read JSON.
            // But if it didn't throw network error, it's sent.
            alert("訂單已送出！(請確認 Line 或 Email 是否收到通知)");
            cart = [];
            renderCart();
            renderSpecList();
            toggleCart();
            e.target.reset();
        })
        .catch(function (err) {
            console.error(err);
            alert("發送失敗，請稍後再試或使用截圖傳送。");
        })
        .finally(function () {
            btn.disabled = false;
            btn.innerText = "送出訂單";
        });
});

function renderProjects() {
    let container = document.getElementById('projects-container');
    if (!projects || projects.length === 0) { container.innerHTML = '<p>無專案資料</p>'; return; }
    let html = '';
    projects.forEach(function (p) {
        // Buttons Only PDF
        let pdfUrl = (p.pdf && p.pdf !== '') ? p.pdf : '#';
        let pdfTarget = (pdfUrl !== '#') ? 'target="_blank"' : '';
        let pdfBtn = '<a href="' + pdfUrl + '" ' + pdfTarget + ' class="btn-pdf"><i class="fas fa-file-pdf"></i> 下載 PDF</a>';

        let completeImg = (p.completeImg) ? 'assets/' + p.completeImg : 'https://placehold.co/300x200?text=Complete';

        // Prepare Steps Images
        let s1 = p.steps[0] ? (p.steps[0].img ? 'assets/' + p.steps[0].img : 'https://placehold.co/150x150?text=Step1') : '';
        let s2 = p.steps[1] ? (p.steps[1].img ? 'assets/' + p.steps[1].img : 'https://placehold.co/150x150?text=Step2') : '';
        let s3 = p.steps[2] ? (p.steps[2].img ? 'assets/' + p.steps[2].img : 'https://placehold.co/150x150?text=Step3') : '';
        let s4 = p.steps[3] ? (p.steps[3].img ? 'assets/' + p.steps[3].img : 'https://placehold.co/150x150?text=Step4') : '';

        // Logic to choose between YouTube (Col D) or Image (Col F) for Scene Column
        let sceneContent = '';
        let ytId = extractYoutubeId(p.yt); // Check Col D for ID
        let sceneVal = (p.sceneImg) ? p.sceneImg.trim() : '';

        if (ytId) {
            // Render YouTube Iframe
            sceneContent = `
            <div style="width:100%; height:100%; border-radius:6px; overflow:hidden; border:1px solid #eee;">
                <iframe width="100%" height="100%" src="https://www.youtube.com/embed/${ytId}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
            </div>`;
        } else {
            // Render Image from Scene Column (Default)
            let finalImg = (sceneVal) ? 'assets/' + sceneVal : 'https://placehold.co/300x500?text=Scene';
            sceneContent = `<img src="${finalImg}" class="scene-img-vertical" style="width:100%; height:100%; object-fit:cover; border-radius:6px; border:1px solid #eee;" onclick="showLightbox(this.src)">`;
        }

        html += `
        <div class="project-row">
            <!-- 1. Info Title, Desc, Complete Img, PDF -->
            <div class="project-info">
                <div>
                    <div class="case-title">${p.title}</div>
                    <div class="case-desc">${p.desc}</div>
                    <!-- Moved Complete Image Here -->
                    <div class="info-complete-img">
                         <div class="collage-label" style="top:5px; left:5px;">完成成品</div>
                         <img src="${completeImg}" style="width:100%; border-radius:6px; border:1px solid #eee;" onclick="showLightbox(this.src)">
                    </div>
                </div>
                <!-- Only PDF Button remains -->
                <div class="btn-group" style="margin-top:15px;">
                    ${pdfBtn}
                </div>
            </div>
            
            <!-- 2. Scene Video or Image -->
            <div class="project-scene full-height" style="position:relative;">
                <div class="collage-label" style="top:5px; left:5px;">情境示意</div>
                <div style="flex:1; display:flex; flex-direction:column; min-height: 0;">
                    ${sceneContent}
                </div>
            </div>

            <!-- 3. Steps (Collage Style: 2x2 split columns) -->
            <div class="case-collage">

                <div class="collage-left">
                    <div class="collage-item">
                        <div class="collage-label">步驟 1</div>
                        <img src="${s1}" class="collage-img" onclick="showLightbox(this.src)">
                    </div>
                    <div class="collage-item">
                        <div class="collage-label">步驟 2</div>
                        <img src="${s2}" class="collage-img" onclick="showLightbox(this.src)">
                    </div>
                </div>
                <div class="collage-right">
                    <div class="collage-item">
                        <div class="collage-label">步驟 3</div>
                        <img src="${s3}" class="collage-img" onclick="showLightbox(this.src)">
                    </div>
                    <div class="collage-item">
                        <div class="collage-label">步驟 4</div>
                        <img src="${s4}" class="collage-img" onclick="showLightbox(this.src)">
                    </div>
                </div>
            </div>
        </div>`;
    });
    container.innerHTML = html;
}

function extractYoutubeId(url) {
    if (!url || url === '') return null;
    let regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    let match = url.match(regExp);
    return (match && match[2].length == 11) ? match[2] : null;
}

window.switchSeries = function (series) {
    // Force switch to product view (in case user is on About/Project pages)
    if (typeof switchView === 'function') {
        switchView('product');
    }
    currentSeries = series;
    selectedProfile = null; // Clear selection
    // Update body class for color theme
    document.body.classList.remove('series-20', 'series-30', 'series-40');
    document.body.classList.add('series-' + series);
    // Update active tab styling
    document.querySelectorAll('.nav-item').forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.includes(series)) btn.classList.add('active');
    });

    // Update Title
    let titleEl = document.getElementById('page-title');
    if (titleEl) titleEl.innerText = series + ' 系列選購';

    // Update Description
    const descriptions = {
        '20': "★ 小巧精緻｜適合輕型結構、3D印表機、模型架或桌面小型設備。",
        '30': "★ 通用性強｜適合工作桌、中型展示架、自動化設備護欄，結構穩固。",
        '40': "★ 高承載力｜專為重型設備機架、大型結構樑或高負重平台設計。"
    };
    let descContainer = document.getElementById('series-desc-container');
    if (descContainer) {
        descContainer.innerText = descriptions[series] || "";
        // Optional: Add simple styling if not present in CSS
        descContainer.style.padding = "10px";
        descContainer.style.background = "rgba(255,255,255,0.5)";
        descContainer.style.borderRadius = "8px";
        descContainer.style.marginBottom = "15px";
        descContainer.style.color = "#555";
        descContainer.style.fontWeight = "bold";
    }

    renderSeries(series);
};
