// ===================================================================
// 干支九星術診断システム - 宿命ワークス
// Professional Implementation v2.0
// ===================================================================

// ===================================================================
// マスターデータ定義
// ===================================================================
const KYUSEI = {
    1: { 
        name: "一白水星", 
        reading: "いっぱくすいせい", 
        element: "水", 
        direction: "北", 
        palace: "坎宮",
        characteristics: {
            positive: ["柔軟性が高い", "適応力がある", "思慮深い", "包容力がある", "直感力に優れる"],
            negative: ["優柔不断になりやすい", "流されやすい", "心配性"],
            keywords: ["水の性質", "流動的", "柔軟", "浄化作用"],
            description: "水のように柔軟で適応力が高く、どんな環境にも順応できる特質を持ちます。深い洞察力と包容力で周囲を癒す存在です。"
        }
    },
    2: { 
        name: "二黒土星", 
        reading: "じこくどせい", 
        element: "土", 
        direction: "南西", 
        palace: "坤宮",
        characteristics: {
            positive: ["堅実", "母性的", "面倒見が良い", "努力家", "忍耐強い"],
            negative: ["保守的", "頑固", "心配性"],
            keywords: ["大地の性質", "安定", "献身", "育成"],
            description: "大地のような安定感と包容力を持ち、コツコツと努力を重ねる堅実な性格。周囲を支える母なる存在です。"
        }
    },
    3: { 
        name: "三碧木星", 
        reading: "さんぺきもくせい", 
        element: "木", 
        direction: "東", 
        palace: "震宮",
        characteristics: {
            positive: ["積極的", "行動力がある", "率直", "明朗", "成長力"],
            negative: ["せっかち", "軽率", "飽きっぽい"],
            keywords: ["雷の性質", "発展", "成長", "新生"],
            description: "若木のような成長力と雷のような勢いを持ち、新しいことに積極的に挑戦する開拓者気質です。"
        }
    },
    4: { 
        name: "四緑木星", 
        reading: "しろくもくせい", 
        element: "木", 
        direction: "南東", 
        palace: "巽宮",
        characteristics: {
            positive: ["協調性がある", "穏やか", "信頼できる", "バランス感覚", "社交的"],
            negative: ["優柔不断", "八方美人", "決断力不足"],
            keywords: ["風の性質", "調和", "柔軟", "伝達"],
            description: "風のように自由で柔軟な性格。優れたコミュニケーション能力で人と人を繋ぐ架け橋となります。"
        }
    },
    5: { 
        name: "五黄土星", 
        reading: "ごおうどせい", 
        element: "土", 
        direction: "中央", 
        palace: "中宮",
        characteristics: {
            positive: ["リーダーシップ", "統率力", "包容力", "安定感", "カリスマ性"],
            negative: ["頑固", "独断的", "支配的"],
            keywords: ["土の帝王", "中央", "統率", "安定"],
            description: "九星の中心に位置し、強力な統率力とカリスマ性を持つ天性のリーダー。大器晩成型の運勢です。"
        }
    },
    6: { 
        name: "六白金星", 
        reading: "ろっぱくきんせい", 
        element: "金", 
        direction: "北西", 
        palace: "乾宮",
        characteristics: {
            positive: ["正義感が強い", "リーダーシップ", "決断力", "高潔", "威厳"],
            negative: ["プライドが高い", "批判的", "頑固"],
            keywords: ["天の性質", "権威", "完璧主義", "正義"],
            description: "天の気質を持ち、高い理想と正義感を持つ完璧主義者。威厳と品格を備えた指導者タイプです。"
        }
    },
    7: { 
        name: "七赤金星", 
        reading: "しちせききんせい", 
        element: "金", 
        direction: "西", 
        palace: "兌宮",
        characteristics: {
            positive: ["社交的", "楽観的", "話上手", "魅力的", "明るい"],
            negative: ["浪費家", "飽きっぽい", "軽薄"],
            keywords: ["沢の性質", "喜び", "社交", "楽しみ"],
            description: "明るく社交的で、周囲を楽しませる才能を持つエンターテイナー。人生を楽しむことを知っています。"
        }
    },
    8: { 
        name: "八白土星", 
        reading: "はっぱくどせい", 
        element: "土", 
        direction: "北東", 
        palace: "艮宮",
        characteristics: {
            positive: ["変革力", "目標達成力", "真面目", "責任感", "堅実"],
            negative: ["頑固", "融通が利かない", "変化を嫌う"],
            keywords: ["山の性質", "改革", "安定", "蓄積"],
            description: "山のような不動の精神と変革力を併せ持つ。目標に向かって着実に進む努力家です。"
        }
    },
    9: { 
        name: "九紫火星", 
        reading: "きゅうしかせい", 
        element: "火", 
        direction: "南", 
        palace: "離宮",
        characteristics: {
            positive: ["情熱的", "直感力", "華やか", "芸術的センス", "知的"],
            negative: ["感情的", "移り気", "見栄っ張り"],
            keywords: ["火の性質", "情熱", "輝き", "美"],
            description: "火のような情熱と輝きを持ち、芸術的センスに優れる。華やかで知的な魅力を放つ人です。"
        }
    }
};

const PALACES = {
    "坎宮": { 
        position: "北", 
        number: 1,
        reading: "かんきゅう",
        description: "水の宮。柔軟性と適応力を象徴し、深い洞察力と内省的な性質を持ちます。",
        traits: ["柔軟な思考", "適応力", "深い洞察力", "内省的", "直感的"],
        element: "水",
        advice: "困難を乗り越える粘り強さを活かし、流れに身を任せながらも自分の軸を保ちましょう。"
    },
    "坤宮": { 
        position: "南西", 
        number: 2,
        reading: "こんきゅう",
        description: "大地の宮。母性と包容力を象徴し、献身的で面倒見の良い性質を持ちます。",
        traits: ["包容力", "献身的", "面倒見が良い", "堅実", "忍耐強い"],
        element: "土", 
        advice: "周囲を支える母なる愛を大切にし、地に足をつけた堅実な生き方を心がけましょう。"
    },
    "震宮": { 
        position: "東", 
        number: 3,
        reading: "しんきゅう",
        description: "雷の宮。発展と成長を象徴し、積極的で行動力のある性質を持ちます。",
        traits: ["積極性", "行動力", "革新的", "率直", "成長力"],
        element: "木",
        advice: "新しいことへの挑戦を恐れずに、若々しいエネルギーで道を切り開きましょう。"
    },
    "巽宮": { 
        position: "南東", 
        number: 4,
        reading: "そんきゅう",
        description: "風の宮。調和と柔軟性を象徴し、優れたコミュニケーション能力を持ちます。",
        traits: ["協調性", "コミュニケーション能力", "柔軟性", "社交的", "バランス感覚"],
        element: "木",
        advice: "人脈を大切にし、風のように自由で柔軟な生き方を心がけましょう。"
    },
    "乾宮": { 
        position: "北西", 
        number: 6,
        reading: "けんきゅう",
        description: "天の宮。権威とリーダーシップを象徴し、高い理想と正義感を持ちます。",
        traits: ["リーダーシップ", "威厳", "正義感", "決断力", "完璧主義"],
        element: "金",
        advice: "天の導きに従い、高い理想を持って正しい道を歩みましょう。"
    },
    "兌宮": { 
        position: "西", 
        number: 7,
        reading: "だきゅう",
        description: "沢の宮。喜びと社交性を象徴し、明るく楽観的な性質を持ちます。",
        traits: ["楽観的", "社交的", "魅力的", "表現力", "明るさ"],
        element: "金",
        advice: "喜びを周囲と分かち合い、人生を楽しむ心を大切にしましょう。"
    },
    "艮宮": { 
        position: "北東", 
        number: 8,
        reading: "ごんきゅう",
        description: "山の宮。安定と変革を象徴し、堅実で目標達成力のある性質を持ちます。",
        traits: ["安定感", "慎重", "堅実", "変革力", "蓄積力"],
        element: "土",
        advice: "山のような不動の精神を持ち、着実に目標を達成していきましょう。"
    },
    "離宮": { 
        position: "南", 
        number: 9,
        reading: "りきゅう",
        description: "火の宮。情熱と輝きを象徴し、華やかで芸術的な性質を持ちます。",
        traits: ["情熱的", "明るい", "知的", "美的センス", "直感力"],
        element: "火",
        advice: "内なる炎を燃やし続け、情熱を持って輝く人生を歩みましょう。"
    }
};

const HONMEI_TABLE = {
    1945: 1, 1946: 9, 1947: 8, 1948: 7, 1949: 6,
    1950: 5, 1951: 4, 1952: 3, 1953: 2, 1954: 1,
    1955: 9, 1956: 8, 1957: 7, 1958: 6, 1959: 5,
    1960: 4, 1961: 3, 1962: 2, 1963: 1, 1964: 9,
    1965: 8, 1966: 7, 1967: 6, 1968: 5, 1969: 4,
    1970: 3, 1971: 2, 1972: 1, 1973: 9, 1974: 8,
    1975: 7, 1976: 6, 1977: 5, 1978: 4, 1979: 3,
    1980: 2, 1981: 1, 1982: 9, 1983: 8, 1984: 7,
    1985: 6, 1986: 5, 1987: 4, 1988: 3, 1989: 2,
    1990: 1, 1991: 9, 1992: 8, 1993: 7, 1994: 6,
    1995: 5, 1996: 4, 1997: 3, 1998: 2, 1999: 1,
    2000: 9, 2001: 8, 2002: 7, 2003: 6, 2004: 5,
    2005: 4, 2006: 3, 2007: 2, 2008: 1, 2009: 9,
    2010: 8, 2011: 7, 2012: 6, 2013: 5, 2014: 4,
    2015: 3, 2016: 2, 2017: 1, 2018: 9, 2019: 8,
    2020: 7, 2021: 6, 2022: 5, 2023: 4, 2024: 3,
    2025: 2, 2026: 1, 2027: 9, 2028: 8, 2029: 7,
    2030: 6, 2031: 5, 2032: 4, 2033: 3
};

const GETSUMEI_TABLE = {
    A: { 1: 8, 2: 7, 3: 6, 4: 5, 5: 4, 6: 3, 7: 2, 8: 1, 9: 9, 10: 8, 11: 7, 12: 9 },
    B: { 1: 2, 2: 1, 3: 9, 4: 8, 5: 7, 6: 6, 7: 5, 8: 4, 9: 3, 10: 2, 11: 1, 12: 9 },
    C: { 1: 5, 2: 4, 3: 3, 4: 2, 5: 1, 6: 9, 7: 8, 8: 7, 9: 6, 10: 5, 11: 4, 12: 6 }
};

// ===================================================================
// 計算ロジック
// ===================================================================

// 本命星の算出
function getHonmeiStar(year, month, day) {
    let targetYear = year;
    if (month === 1 || (month === 2 && day < 4)) {
        targetYear = year - 1;
    }
    return HONMEI_TABLE[targetYear];
}

// 節月の判定
function getSolarMonth(month, day) {
    // 節入り日を考慮した月の判定
    // 各月の節入り日は概ね4〜8日頃
    const solarMonthMap = [
        { month: 1, sekki: 6, solarMonth: 12 },  // 小寒前は前年12月
        { month: 2, sekki: 4, solarMonth: 1 },   // 立春から1月
        { month: 3, sekki: 6, solarMonth: 2 },   // 啓蟄から2月
        { month: 4, sekki: 5, solarMonth: 3 },   // 清明から3月
        { month: 5, sekki: 5, solarMonth: 4 },   // 立夏から4月
        { month: 6, sekki: 6, solarMonth: 5 },   // 芒種から5月
        { month: 7, sekki: 7, solarMonth: 6 },   // 小暑から6月
        { month: 8, sekki: 8, solarMonth: 7 },   // 立秋から7月
        { month: 9, sekki: 8, solarMonth: 8 },   // 白露から8月
        { month: 10, sekki: 8, solarMonth: 9 },  // 寒露から9月
        { month: 11, sekki: 7, solarMonth: 10 }, // 立冬から10月
        { month: 12, sekki: 7, solarMonth: 11 }  // 大雪から11月
    ];

    const entry = solarMonthMap.find(e => e.month === month);
    if (!entry) return month;

    // 節入り日より前の場合は前月扱い
    if (day < entry.sekki) {
        return entry.solarMonth === 1 ? 12 : entry.solarMonth - 1;
    }

    return entry.solarMonth;
}

// 月命星の算出
function getGetsumeiStar(honmeiStar, solarMonth) {
    let group;
    if ([1, 4, 7].includes(honmeiStar)) {
        group = 'A';
    } else if ([2, 5, 8].includes(honmeiStar)) {
        group = 'B';
    } else { // [3, 6, 9]
        group = 'C';
    }
    return GETSUMEI_TABLE[group][solarMonth];
}

// 月盤の生成
function generateMonthlyChart(centerStar) {
    // 基本配置(中宮が5の時)
    // 南東  南   南西
    // 東   中央  西
    // 北東  北   北西
    const BASE_CHART = [
        [4, 9, 2],  // 巽宮(南東), 離宮(南), 坤宮(南西)
        [3, 5, 7],  // 震宮(東), 中宮, 兌宮(西)
        [8, 1, 6]   // 艮宮(北東), 坎宮(北), 乾宮(北西)
    ];

    const offset = centerStar - 5;
    const chart = [];

    for (let i = 0; i < 3; i++) {
        chart[i] = [];
        for (let j = 0; j < 3; j++) {
            let value = BASE_CHART[i][j] + offset;
            // 9を超えたら9を引く、1未満なら9を足す
            while (value > 9) value -= 9;
            while (value < 1) value += 9;
            chart[i][j] = value;
        }
    }

    return chart;
}

// 傾斜宮の算出
function getKeishaPalace(honmeiStar, getsumeiStar, gender) {
    const monthlyChart = generateMonthlyChart(getsumeiStar);
    
    // 本命星の位置を探す
    let position = null;
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            if (monthlyChart[i][j] === honmeiStar) {
                position = { row: i, col: j };
                break;
            }
        }
        if (position) break;
    }
    
    // 位置から宮を特定
    const POSITION_TO_PALACE = {
        '0,0': '巽宮', '0,1': '離宮', '0,2': '坤宮',
        '1,0': '震宮', '1,1': '中宮', '1,2': '兌宮',
        '2,0': '艮宮', '2,1': '坎宮', '2,2': '乾宮'
    };
    
    let palace = POSITION_TO_PALACE[`${position.row},${position.col}`];
    
    // 中宮傾斜の場合の処理
    if (palace === '中宮') {
        if (gender === '男性') {
            palace = '艮宮';  // 男性は艮宮傾斜
        } else {
            palace = '坤宮';  // 女性は坤宮傾斜
        }
    }
    
    return palace;
}

// ===================================================================
// UI制御
// ===================================================================

// ページロード時の初期化
document.addEventListener('DOMContentLoaded', function() {
    initializeDateSelects();
    
    const form = document.getElementById('eto-kyusei-form');
    form.addEventListener('submit', handleFormSubmit);
});

// 日付セレクトボックスの初期化
function initializeDateSelects() {
    console.log('日付セレクトボックスを初期化中...');
    
    // 年の選択肢を生成（1945年～2033年）
    const yearSelect = document.getElementById('birth-year');
    if (yearSelect) {
        console.log('年の選択肢を生成中...');
        // 既存のオプションをクリア（デフォルトの「年」以外）
        while (yearSelect.children.length > 1) {
            yearSelect.removeChild(yearSelect.lastChild);
        }
        
        for (let year = 2024; year >= 1945; year--) {
            const option = document.createElement('option');
            option.value = year;
            option.textContent = year;
            yearSelect.appendChild(option);
        }
        console.log(`年の選択肢を${yearSelect.children.length - 1}個生成しました`);
    } else {
        console.error('birth-year要素が見つかりません');
    }
    
    // 月の選択肢を生成
    const monthSelect = document.getElementById('birth-month');
    if (monthSelect) {
        console.log('月の選択肢を生成中...');
        // 既存のオプションをクリア
        while (monthSelect.children.length > 1) {
            monthSelect.removeChild(monthSelect.lastChild);
        }
        
        for (let month = 1; month <= 12; month++) {
            const option = document.createElement('option');
            option.value = month;
            option.textContent = month;
            monthSelect.appendChild(option);
        }
        console.log(`月の選択肢を${monthSelect.children.length - 1}個生成しました`);
    } else {
        console.error('birth-month要素が見つかりません');
    }
    
    // 日の選択肢を生成
    const daySelect = document.getElementById('birth-day');
    if (daySelect) {
        console.log('日の選択肢を生成中...');
        // 既存のオプションをクリア
        while (daySelect.children.length > 1) {
            daySelect.removeChild(daySelect.lastChild);
        }
        
        for (let day = 1; day <= 31; day++) {
            const option = document.createElement('option');
            option.value = day;
            option.textContent = day;
            daySelect.appendChild(option);
        }
        console.log(`日の選択肢を${daySelect.children.length - 1}個生成しました`);
    } else {
        console.error('birth-day要素が見つかりません');
    }
    
    console.log('日付セレクトボックスの初期化が完了しました。');
}

// フォーム送信処理
function handleFormSubmit(event) {
    event.preventDefault();
    
    // 旧形式の入力フィールドからの取得を試みる
    let year, month, day, gender;
    
    const birthdateInput = document.getElementById('birthdate');
    if (birthdateInput && birthdateInput.value) {
        // 旧形式（date input）からの取得
        const dateValue = birthdateInput.value;
        const parts = dateValue.split('-');
        year = parseInt(parts[0]);
        month = parseInt(parts[1]);
        day = parseInt(parts[2]);
        
        const genderSelect = document.getElementById('gender');
        gender = genderSelect ? genderSelect.value : null;
    } else {
        // 新形式（select boxes）からの取得
        const yearSelect = document.getElementById('birth-year');
        const monthSelect = document.getElementById('birth-month');
        const daySelect = document.getElementById('birth-day');
        
        year = yearSelect ? parseInt(yearSelect.value) : null;
        month = monthSelect ? parseInt(monthSelect.value) : null;
        day = daySelect ? parseInt(daySelect.value) : null;
        
        // 性別の取得（ラジオボタン）
        const genderRadio = document.querySelector('input[name="gender"]:checked');
        gender = genderRadio ? genderRadio.value : null;
    }
    
    // バリデーション
    if (!year || !month || !day || !gender) {
        showError('すべての項目を入力してください。');
        return;
    }
    
    if (year < 1945 || year > 2033) {
        showError('1945年から2033年の間で入力してください。');
        return;
    }
    
    try {
        // 計算実行
        const honmeiStar = getHonmeiStar(year, month, day);
        const solarMonth = getSolarMonth(month, day);
        const getsumeiStar = getGetsumeiStar(honmeiStar, solarMonth);
        const keishaPalace = getKeishaPalace(honmeiStar, getsumeiStar, gender);
        
        // 結果表示
        displayResults(honmeiStar, getsumeiStar, keishaPalace);
    } catch (error) {
        showError('計算中にエラーが発生しました。');
        console.error(error);
    }
}

// 結果表示
function displayResults(honmeiStar, getsumeiStar, keishaPalace) {
    // エラー表示を隠す
    document.getElementById('error').style.display = 'none';
    
    // 本命星の表示
    const honmeiData = KYUSEI[honmeiStar];
    const honmeiResult = document.getElementById('honmei-result');
    honmeiResult.innerHTML = `
        <div class="star-name">${honmeiData.name}</div>
        <div class="star-reading">${honmeiData.reading}</div>
        <div class="star-element">
            <span>五行：${honmeiData.element}</span>
            <span>方位：${honmeiData.direction}</span>
        </div>
        <div class="star-characteristics">
            <p>${honmeiData.characteristics.description}</p>
            <div class="characteristics-grid">
                <div class="characteristics-column positive">
                    <h4>長所・特徴</h4>
                    <ul>
                        ${honmeiData.characteristics.positive.map(trait => `<li>${trait}</li>`).join('')}
                    </ul>
                </div>
                <div class="characteristics-column negative">
                    <h4>注意点</h4>
                    <ul>
                        ${honmeiData.characteristics.negative.map(trait => `<li>${trait}</li>`).join('')}
                    </ul>
                </div>
            </div>
        </div>
    `;
    
    // 月命星の表示
    const getsumeiData = KYUSEI[getsumeiStar];
    const getsumeiResult = document.getElementById('getsumei-result');
    getsumeiResult.innerHTML = `
        <div class="star-name">${getsumeiData.name}</div>
        <div class="star-reading">${getsumeiData.reading}</div>
        <div class="star-element">
            <span>五行：${getsumeiData.element}</span>
            <span>方位：${getsumeiData.direction}</span>
        </div>
        <div class="star-characteristics">
            <p>月命星は幼少期から青年期にかけて強く影響を与える星です。${getsumeiData.characteristics.description}</p>
            <div class="characteristics-grid">
                <div class="characteristics-column positive">
                    <h4>若年期の特徴</h4>
                    <ul>
                        ${getsumeiData.characteristics.positive.slice(0, 3).map(trait => `<li>${trait}</li>`).join('')}
                    </ul>
                </div>
                <div class="characteristics-column positive">
                    <h4>月命星の本質</h4>
                    <ul>
                        ${getsumeiData.characteristics.keywords.map(keyword => `<li>${keyword}</li>`).join('')}
                    </ul>
                </div>
            </div>
        </div>
    `;
    
    // 傾斜宮の表示
    const keishaData = PALACES[keishaPalace];
    const keishaResult = document.getElementById('keisha-result');
    keishaResult.innerHTML = `
        <div class="palace-name">${keishaPalace}</div>
        <div class="star-reading">${keishaData.reading}けいしゃ</div>
        <div class="palace-position">
            <span>方位：${keishaData.position}</span>
            <span>五行：${keishaData.element}</span>
        </div>
        <div class="palace-characteristics">
            <p>${keishaData.description}</p>
            <div class="characteristics-grid">
                <div class="characteristics-column positive">
                    <h4>傾斜宮の特質</h4>
                    <ul>
                        ${keishaData.traits.map(trait => `<li>${trait}</li>`).join('')}
                    </ul>
                </div>
                <div class="characteristics-column positive">
                    <h4>魂の方向性</h4>
                    <ul>
                        <li>人生のテーマを示します</li>
                        <li>最も力を発揮できる分野</li>
                        <li>本来の使命と天職</li>
                        <li>魂の成長の方向</li>
                    </ul>
                </div>
            </div>
            <div class="advice-section">
                <h4>開運アドバイス</h4>
                <p>${keishaData.advice}</p>
            </div>
        </div>
    `;
    
    // 傾斜宮別の総合診断文
    const comprehensiveDiagnosis = {
        '離宮': `
            <p><strong>離宮傾斜 - あなたの魂に沿った働き方</strong></p>
            
            <p>あなたの本命星「${honmeiData.name}」と月命星「${getsumeiData.name}」が織りなす運命の糸に、傾斜宮「離宮」の輝きが加わりました。あなたは「直感・感性」を"真実の光"として照らす旅を歩んでいます。</p>
            
            <p><strong>魂の進化ストーリー：</strong><br>
            過去世では、先見性や感性を生かして、多くの人を導いた反面、人との誤解や孤独感を感じていた可能性があります。今世では、「心の眼」を開き、真実を見抜く力を"恐れずに使う"ことが使命です。直感力が高く、時代を先取りするセンスを持つ一方で、感情に振り回されやすく、怒りや悲しみを"正義"に変えてしまう一面も。魂の進化には、「情熱の炎を愛と美へと昇華させる」ことがカギとなります。</p>
            
            <p><strong>ビジネスブランディング：</strong><br>
            あなたは「感性×先見性」で未来を照らすスター型ブランディングの才能を持っています。アーティスト型・先導者型として、感性・言語力・世界観が最大の武器となります。SNS・映像・ライブ配信・世界観型LPなどで「ビジュアル」「言葉」「空気感」で人を惹きつける力があります。商品設計では、インスピレーション・自己表現・直感活用などを軸にしたサービスが適しています。</p>
            
            <p><strong>経営者としての特性：</strong><br>
            情熱と美意識、直感的なヴィジョン力を兼ね備えた"カリスマ型経営者"の素質があります。「ビジョンが先に見える」タイプで、未来を先取りしたアイデアを打ち出し、自分自身が"ブランド"として輝く力を持っています。自分自身の生き様や情熱がそのまま事業コンセプトになる"個人ブランド型"で、「見られる場」で輝く力が圧倒的です。</p>
            
            <p><strong>パートナーシップの学び：</strong><br>
            テーマは「誤解されても怖くない私になる」こと。感受性が強く、言葉のすれ違いや空気の変化に敏感なあなたは、「本音を言うと嫌われるかも」と怖れてしまう傾向があります。愛される鍵は、「怖さがあっても真実を伝える勇気」です。深い理解は、感性を言葉に変えるところから生まれます。</p>
            
            <p><strong>開運アクション：</strong><br>
            ビジュアル・香り・空間など「美」を整える、心が動いた瞬間をメモしておく習慣、感性を言語化するトレーニング（詩・日記・ブログなど）を心がけてください。キーワードは「直感・感性・伝える・美しく生きる」です。</p>
            
            <p><strong>最後に：</strong><br>
            あなたの人生には計り知れないほどの価値があります。この情報を日々実践し、自分自身の血肉へと昇華させてください。人生は神さまによる壮大な演劇です。あなたが何故その宿命、能力、才能を選んで生まれてきたのか。それを使うのか、使わないのか。あなたの選択次第です。知ってしまった以上それがあなたの運命なんだとしたら、試しに使ってみませんか？</p>
        `,
        '坎宮': `
            <p><strong>坎宮傾斜 - あなたの魂に沿った働き方</strong></p>
            
            <p>あなたの本命星「${honmeiData.name}」と月命星「${getsumeiData.name}」が織りなす運命の糸に、傾斜宮「坎宮」の深さが加わりました。あなたは「深層を知り、真の愛と繋がる旅」を歩んでいます。</p>
            
            <p><strong>魂の進化ストーリー：</strong><br>
            過去世では、感情を抑えて合理的に生きることが求められてきました。今世では「心を感じること」「傷つくことを恐れず、誰かと深く繋がること」がテーマです。一見クールでも、内側には繊細で深い愛情を秘めており、闇・孤独・停滞を経験しながら、感情の奥深さと本物の信頼を学んでいきます。魂の課題は「感情の解放」と「自己受容」です。</p>
            
            <p><strong>ビジネスブランディング：</strong><br>
            内なる世界観と共感力があなたのカギとなります。言葉の深さ・静かなカリスマ性を活かし、無理に明るくせず「内面の世界を語る」スタイルが合っています。信頼構築型で、長くじっくり関係性を築くSNS（ブログ/Podcastなど）が得意分野です。カウンセリング・ヒーリング・占術・人の話を深く聴く仕事に向いています。</p>
            
            <p><strong>経営者としての特性：</strong><br>
            観察眼と本質的な洞察力に優れ、「何が今、必要か」を静かに見抜く力があります。表には出さずとも、根回し・水面下の戦略構築が得意で、前面に出るより、裏方の司令塔や参謀的な立場に強みがあります。少数精鋭型や、静かにコアなファンを集める水のようなビジネス設計が適しています。</p>
            
            <p><strong>パートナーシップの学び：</strong><br>
            テーマは「信じる」「見せる」「受け取る」こと。内面が繊細すぎて、他者と距離を取りやすく、「嫌われたらどうしよう」「本当の自分を見せるのが怖い」と無意識に壁を作る傾向があります。鍵は、「感情を言葉にすること」「不完全な自分を許すこと」。愛される価値があることを、自分に許すことから始まります。</p>
            
            <p><strong>開運アクション：</strong><br>
            水辺の瞑想・温泉・浄化リチュアル、信頼できる人に本音を打ち明ける、一人で過ごす"深める時間"を意識的に取ることを心がけてください。キーワードは「流す・緩める・繋がる」です。</p>
            
            <p><strong>最後に：</strong><br>
            あなたの人生には計り知れないほどの価値があります。この情報を日々実践し、自分自身の血肉へと昇華させてください。人生は神さまによる壮大な演劇です。あなたが何故その宿命、能力、才能を選んで生まれてきたのか。それを使うのか、使わないのか。あなたの選択次第です。知ってしまった以上それがあなたの運命なんだとしたら、試しに使ってみませんか？</p>
        `,
        '艮宮': `
            <p><strong>艮宮傾斜 - あなたの魂に沿った働き方</strong></p>
            
            <p>あなたの本命星「${honmeiData.name}」と月命星「${getsumeiData.name}」が織りなす運命の糸に、傾斜宮「艮宮」の変化の力が加わりました。あなたは「変化」と「越える力」で自らを進化させる魂の旅を歩んでいます。</p>
            
            <p><strong>魂の進化ストーリー：</strong><br>
            過去世では、"変化を恐れずに挑む人生"を歩んできた一方で、途中で止まってしまったり、「頑固さ」で道を閉ざしてしまった記憶もあります。今世では、「柔軟さ」と「受容性」を学びながら、次のステージへと登っていくことが魂のテーマです。強い意志と粘り強さがありますが、一度決めたことを変えるのが苦手。自分を変えることを恐れず、一歩踏み出した時に運命が動き出します。</p>
            
            <p><strong>ビジネスブランディング：</strong><br>
            「継続・堅実・成長の象徴」として信頼を勝ち取る誠実型です。実績や信頼でじわじわ浸透し、「一貫性・信頼・地道な努力」を軸に伝えるとファンが増えます。ブログ・継続メルマガ・リピート商品に強みがあり、長期講座・月額制・分割ステップ型が得意分野です。</p>
            
            <p><strong>経営者としての特性：</strong><br>
            変化と継承を同時に担う、"進化型・再構築型経営者"として、歴史・家系・文化など「過去の叡智」を活かしつつ、未来に繋ぐ視点を持っています。じっくり型に見えて、実は大変革を成し遂げる「中から変える力」の持ち主で、困難を乗り越えた人に多く、「自己変容の体験」がサービスやブランドに反映されやすいタイプです。</p>
            
            <p><strong>パートナーシップの学び：</strong><br>
            テーマは「柔らかく向き合う」「執着を手放す」こと。一度築いた関係をなかなか手放せず、過去の想いに縛られがちです。時に"変化を恐れるあまり現状維持"になりやすく、大切なのは「自分がどうしたいか」を見つめること。頑なになった時こそ、深呼吸して"今ここ"に戻ることが重要です。</p>
            
            <p><strong>開運アクション：</strong><br>
            新しい場所・体験にチャレンジして「変化の抵抗」を緩める、決断に迷ったら、まずは"動いてみる"ことを習慣化する、断捨離・模様替えで「循環」を意識することを心がけてください。キーワードは「越える・登る・変わる・更新する」です。</p>
            
            <p><strong>最後に：</strong><br>
            あなたの人生には計り知れないほどの価値があります。この情報を日々実践し、自分自身の血肉へと昇華させてください。人生は神さまによる壮大な演劇です。あなたが何故その宿命、能力、才能を選んで生まれてきたのか。それを使うのか、使わないのか。あなたの選択次第です。知ってしまった以上それがあなたの運命なんだとしたら、試しに使ってみませんか？</p>
        `,
        '震宮': `
            <p><strong>震宮傾斜 - あなたの魂に沿った働き方</strong></p>
            
            <p>あなたの本命星「${honmeiData.name}」と月命星「${getsumeiData.name}」が織りなす運命の糸に、傾斜宮「震宮」の雷の力が加わりました。あなたは「声を上げ、自らの光で人生を切り拓く旅」を歩んでいます。</p>
            
            <p><strong>魂の進化ストーリー：</strong><br>
            過去世では、周囲の期待に応えることを優先し、自分の意志を抑えてきました。今世では「自分自身の声を出すこと」「意志の表明」がテーマです。幼少期に"萎縮"や"遠慮"を強く経験していることも多く、本当は言いたいことを飲み込んできたタイプです。魂の進化は「自分発信」と「自己表現」によって加速し、「私はこうしたい」と言えるようになることで、人生が動き出します。</p>
            
            <p><strong>ビジネスブランディング：</strong><br>
            「発信力」と「改革意識」をブランドに変える力があります。素直な言葉・体験シェアで人の心を動かし、「飾らない」「本音で語る」「日々の変化を表現」することで魅力を発揮します。SNS・音声・動画など"声"を活かす媒体（ライブ配信・セミナーなど）が強みで、「変化・成長・突破」を軸にした講座/セッションに向いています。</p>
            
            <p><strong>経営者としての特性：</strong><br>
            ひらめきとスピード感のある"アイデア型経営者"として、世の中の空気感や流れを先取りし、人より一歩早く行動できる直感力があります。若々しくエネルギッシュで、人を巻き込む"場の勢い""発信力"に長けており、既成概念にとらわれず、ゼロから生み出す力がある"起業家気質"です。</p>
            
            <p><strong>パートナーシップの学び：</strong><br>
            テーマは「遠慮せず、思いを伝えること」。「こんなこと言ったら迷惑かも」「わがままだと思われたくない」想いを抑えてしまう傾向があります。その結果、誤解されたり、我慢が爆発したりすることも。「私はこう感じている」「こうしたい」を率直に伝えることが関係を豊かにし、愛されたいなら、愛を伝える力も育てていく必要があります。</p>
            
            <p><strong>開運アクション：</strong><br>
            朝活・ウォーキング・発声練習など、朝に「動」を取り入れる、自分の変化をSNSに素直に書く、心が動いた瞬間をすぐに「言葉にして届ける」ことを心がけてください。キーワードは「突破・挑戦・自分を出す」です。</p>
            
            <p><strong>最後に：</strong><br>
            あなたの人生には計り知れないほどの価値があります。この情報を日々実践し、自分自身の血肉へと昇華させてください。人生は神さまによる壮大な演劇です。あなたが何故その宿命、能力、才能を選んで生まれてきたのか。それを使うのか、使わないのか。あなたの選択次第です。知ってしまった以上それがあなたの運命なんだとしたら、試しに使ってみませんか？</p>
        `,
        '巽宮': `
            <p><strong>巽宮傾斜 - あなたの魂に沿った働き方</strong></p>
            
            <p>あなたの本命星「${honmeiData.name}」と月命星「${getsumeiData.name}」が織りなす運命の糸に、傾斜宮「巽宮」の風の力が加わりました。あなたは「風のように調和しながら、"自分の道"を選ぶ旅」を歩んでいます。</p>
            
            <p><strong>魂の進化ストーリー：</strong><br>
            過去世では、調和を大切にし、周囲の空気に合わせて生きてきました。今世では、「自分の意思で選ぶこと」「優しさの中に芯を持つこと」がテーマです。人の期待に応えすぎて、自分の人生を置き去りにしやすい傾向があります。魂の進化は、「NO」と言う勇気、「YES」を自分のために選ぶ力から始まり、愛される人だからこそ、「自分を生きる」ことが最も大切な課題となります。</p>
            
            <p><strong>ビジネスブランディング：</strong><br>
            「信頼感」と「空気を読む力」を価値に変える共感型です。お客様の"悩みを汲み取る力"が最大の武器となり、「優しさ」「安心感」「信頼」をベースにしたブランディングが効果的です。口コミ・紹介・継続サポート（LINE・メール・1対1）が向いており、「相手と伴走」「変化をサポートする」継続コンサル/セッション/コーチングが軸になります。</p>
            
            <p><strong>経営者としての特性：</strong><br>
            「調和・信頼・ネットワーク」を軸にビジネスを広げていくタイプで、人間関係の中に潜む微細な"風"の流れを感じ取り、空気を読む力が高いです。相手の話をじっくり聴き、柔軟に合わせていく「信頼を築くプロ」として、コツコツ地道に、長期スパンで人を惹きつける"外交型経営者"の素質があります。</p>
            
            <p><strong>パートナーシップの学び：</strong><br>
            テーマは「迎合せずに、愛を育てる」こと。相手の感情や希望を優先しすぎて、自分が置き去りになる傾向があります。「言わなくても分かってくれるはず」と期待してしまい、すれ違いが生まれやすく、本当の愛は"自己表現"と"対話"から育つと学ぶ旅です。鍵は、「自分の本音を言う練習」と「不安を伝える勇気」です。</p>
            
            <p><strong>開運アクション：</strong><br>
            丁寧な手紙を書く/言葉に想いを込める、「断る練習」を日常で取り入れる、信頼できる仲間とだけ深くつながる時間を持つことを心がけてください。キーワードは「選ぶ・伝える・整える」です。</p>
            
            <p><strong>最後に：</strong><br>
            あなたの人生には計り知れないほどの価値があります。この情報を日々実践し、自分自身の血肉へと昇華させてください。人生は神さまによる壮大な演劇です。あなたが何故その宿命、能力、才能を選んで生まれてきたのか。それを使うのか、使わないのか。あなたの選択次第です。知ってしまった以上それがあなたの運命なんだとしたら、試しに使ってみませんか？</p>
        `,
        '坤宮': `
            <p><strong>坤宮傾斜 - あなたの魂に沿った働き方</strong></p>
            
            <p>あなたの本命星「${honmeiData.name}」と月命星「${getsumeiData.name}」が織りなす運命の糸に、傾斜宮「坤宮」の大地の力が加わりました。あなたは「育て、支え、受け取ることを許す旅」を歩んでいます。</p>
            
            <p><strong>魂の進化ストーリー：</strong><br>
            過去世では、人を支え、縁の下で尽くすことに生きがいを見出していました。今世では「自己肯定感」を育て、「与えるだけでなく、受け取ること」がテーマです。人の役に立つことは得意ですが、"誰かに頼る"ことは苦手で、真の愛とは「尽くすこと」ではなく「共に育むこと」であると学ぶ旅を歩んでいます。自分を小さく扱わず、等身大で愛を受け入れる力が試されます。</p>
            
            <p><strong>ビジネスブランディング：</strong><br>
            「支え」「共に歩む」ポジションを確立する力があります。実直さ・信頼感・地道さを前面に出すと効果的で、ゴージャス感より「親近感・安心感」が強みとなります。口コミ/紹介/リピーター重視の地道な積み重ねが向いており、伴走型のサービス（個別相談・月額フォロー・手作り商品など）が適しています。</p>
            
            <p><strong>経営者としての特性：</strong><br>
            土台作りの達人として、継続・積み重ね・育てる力に優れた経営者です。表には出なくても、「縁の下の力持ち」として会社・スタッフ・顧客の関係性を守り、顧客・社員・取引先など"人との信頼"を何よりも大切にする姿勢を持っています。地道な努力と丁寧な積み重ねをいとわない実務派経営者として、人材育成、リピーター戦略、紹介マーケティングに強みがあります。</p>
            
            <p><strong>パートナーシップの学び：</strong><br>
            テーマは「自己犠牲からの解放」です。人の世話を焼きすぎて、疲れてしまい、「私が我慢すればうまくいく」が癖になっていることもあります。相手に尽くしすぎるあまり、「私は何もしてもらってない」という寂しさが蓄積し、鍵は「求めることを自分に許す」こと。「あなたにしてほしい」と言えることが愛の成熟につながります。</p>
            
            <p><strong>開運アクション：</strong><br>
            お花を飾る、家庭菜園や土に触れる、「ありがとう」「手伝ってほしい」と声に出す、丁寧な暮らし（食事・掃除・布もの）を意識することを心がけてください。キーワードは「育てる・整える・受け取る」です。</p>
            
            <p><strong>最後に：</strong><br>
            あなたの人生には計り知れないほどの価値があります。この情報を日々実践し、自分自身の血肉へと昇華させてください。人生は神さまによる壮大な演劇です。あなたが何故その宿命、能力、才能を選んで生まれてきたのか。それを使うのか、使わないのか。あなたの選択次第です。知ってしまった以上それがあなたの運命なんだとしたら、試しに使ってみませんか？</p>
        `,
        '乾宮': `
            <p><strong>乾宮傾斜 - あなたの魂に沿った働き方</strong></p>
            
            <p>あなたの本命星「${honmeiData.name}」と月命星「${getsumeiData.name}」が織りなす運命の糸に、傾斜宮「乾宮」の天の力が加わりました。あなたは「天の理想」をこの地上で体現するリーダーへの道を歩んでいます。</p>
            
            <p><strong>魂の進化ストーリー：</strong><br>
            過去世では、高い理想や使命感を抱え、「完璧であろう」と努めてきました。今世では、「コントロールを手放し、信じて任せる」ことが魂の学びです。天の意思を受け取りやすい"使命型"の魂として、実直・努力・自己犠牲が美徳だと信じており、人に頼るのが苦手です。魂の進化には「緩み・余白・委ねる力」が必要で、強さの奥にある"柔らかさ"を育てることで、真の影響力を発揮します。</p>
            
            <p><strong>ビジネスブランディング：</strong><br>
            「使命」と「信頼」をベースにしたブランディングの信念型です。理念・志の発信で惹きつけ、「誠実さ」「正義感」「ストイックさ」に共感が集まります。セミナー・文章・書籍・思想コンテンツに強みがあり、理念重視のプログラム、長期的支援、指導者育成などの商品設計が適しています。</p>
            
            <p><strong>経営者としての特性：</strong><br>
            理想を掲げ、ストイックに道を極める"王道リーダー型経営者"として、自分にも他人にも厳しく、「妥協なき完璧主義」で事業を高い次元へと導きます。トップとしてのカリスマ性、指導力、ブランディング力に優れ、組織運営や仕組みづくりに強く、「型を作り、それを徹底する」ことに長けた"王者の気質"を持っています。</p>
            
            <p><strong>パートナーシップの学び：</strong><br>
            テーマは「弱さを見せる強さ」です。完璧でいようとするあまり、弱音が言えず関係がこじれやすく、相手に甘える・頼る・弱さを見せることで信頼が深まります。「自分が頑張らなきゃ」の思い込みを手放すことが鍵で、愛は"強さ"で守るより、"素直さ"で育ちます。</p>
            
            <p><strong>開運アクション：</strong><br>
            理想を語る/人に任せる勇気を持つ、体を緩める（ヨガ・整体・温泉・自然の中で深呼吸）、スケジュールに「休む予定」を入れることを心がけてください。キーワードは「委ねる・甘える・信じる・緩める」です。</p>
            
            <p><strong>最後に：</strong><br>
            あなたの人生には計り知れないほどの価値があります。この情報を日々実践し、自分自身の血肉へと昇華させてください。人生は神さまによる壮大な演劇です。あなたが何故その宿命、能力、才能を選んで生まれてきたのか。それを使うのか、使わないのか。あなたの選択次第です。知ってしまった以上それがあなたの運命なんだとしたら、試しに使ってみませんか？</p>
        `,
        '兌宮': `
            <p><strong>兌宮傾斜 - あなたの魂に沿った働き方</strong></p>
            
            <p>あなたの本命星「${honmeiData.name}」と月命星「${getsumeiData.name}」が織りなす運命の糸に、傾斜宮「兌宮」の喜びの力が加わりました。あなたは「喜びと軽やかさ」を"本気の人生"へ昇華する旅を歩んでいます。</p>
            
            <p><strong>魂の進化ストーリー：</strong><br>
            過去世では、自由や楽しさを追い求める中で「軽く見られた」経験があり、今世では「本気の自分」「芯のある人生」を築くことが魂の目的です。表面は明るく人懐っこいですが、内面には深い孤独や劣等感を抱えていることもあります。「こんな自分でいいのかな?」という不安を乗り越えることで、唯一無二の魅力が輝き、魂の進化は「自分の価値を認める」ことから始まります。心からの喜びが周囲の人にも連鎖していくタイプです。</p>
            
            <p><strong>ビジネスブランディング：</strong><br>
            「愛される軽やかさ×芯のある世界観」が魅力のキュート&カリスマ型です。言葉のセンスと人懐っこさが武器となり、「楽しそう」「明るそう」だけで終わらせず、"深み"も出すと爆発力につながります。SNS発信・インスタ・ショート動画・イベントなどに強く、「一緒に楽しむ」「人生に喜びを取り戻す」系の商品が最適です。</p>
            
            <p><strong>経営者としての特性：</strong><br>
            人を楽しませる・喜ばせる力が際立つ"エンタメ型経営者"として、雰囲気づくり・言葉選び・タイミングの良さなど、まさに「魅せる力」に優れます。商品そのものよりも「誰から買うか」で選ばれる、パーソナリティ型の才能があり、お金を生む感覚・売れる空気感・タイミングの波をつかむのが得意です。</p>
            
            <p><strong>パートナーシップの学び：</strong><br>
            テーマは「素直に受け取る・甘える勇気」です。つい「大丈夫なフリ」をしがちで、寂しさを隠す傾向があります。弱音を出した瞬間、パートナーが本当の愛を注げるようになり、自分を守る鎧を脱いで、素の自分でつながることが幸運の鍵です。「私なんか」が口ぐせなら、「私だからこそ」と言い換えてください。</p>
            
            <p><strong>開運アクション：</strong><br>
            「自分の可愛さ・面白さ」を人前で出してみる、褒められたら「ありがとう」で受け取る、お金・愛・注目を"受け取る器"を育てることを心がけてください。キーワードは「愛嬌・受け取る・喜び・自己肯定」です。</p>
            
            <p><strong>最後に：</strong><br>
            あなたの人生には計り知れないほどの価値があります。この情報を日々実践し、自分自身の血肉へと昇華させてください。人生は神さまによる壮大な演劇です。あなたが何故その宿命、能力、才能を選んで生まれてきたのか。それを使うのか、使わないのか。あなたの選択次第です。知ってしまった以上それがあなたの運命なんだとしたら、試しに使ってみませんか？</p>
        `
    };

    // 総合診断の表示
    const diagnosisResult = document.getElementById('diagnosis-result');
    const comprehensiveText = comprehensiveDiagnosis[keishaPalace] || comprehensiveDiagnosis['離宮']; // フォールバック
    
    diagnosisResult.innerHTML = `
        <div class="diagnosis-text">
            ${comprehensiveText}
        </div>
    `;
    
    // 結果セクションを表示
    document.getElementById('result').style.display = 'block';
    
    // 結果セクションまでスクロール
    document.getElementById('result').scrollIntoView({ behavior: 'smooth' });
}

// エラー表示
function showError(message) {
    const errorElement = document.getElementById('error');
    errorElement.textContent = message;
    errorElement.style.display = 'block';
}

// リセット機能
function resetDiagnosis() {
    // フォームをリセット
    document.getElementById('eto-kyusei-form').reset();
    
    // 結果を非表示
    document.getElementById('result').style.display = 'none';
    document.getElementById('error').style.display = 'none';
    
    // ページトップにスクロール
    window.scrollTo({ top: 0, behavior: 'smooth' });
}