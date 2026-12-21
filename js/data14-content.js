/* v1.4 content: typed questions, quests, parent guides, read-along. Original. */
const TYPED14={
 chi:{
  order:[
   ["題目：請按次序排列小明早上上學前的活動。",["起床","刷牙洗面","吃早餐","背書包上學"],"先起床和梳洗，吃過早餐，再背書包上學。"],
   ["題目：請按次序排列做功課的步驟。",["先讀題目","想一想","寫下答案","檢查一次"],"先明白題目，想清楚才寫，最後檢查。"]
  ],
  pic:[
   ["看圖答題：圖中有多少個紅色蘋果？",'<svg viewBox="0 0 320 180" role="img" aria-label="一棵蘋果樹，樹上有紅色蘋果"><title>蘋果樹</title><rect x="150" y="105" width="18" height="60" fill="#8b5a2b"/><circle cx="160" cy="78" r="58" fill="#58a05c"/><circle cx="128" cy="62" r="13" fill="#d64541"/><circle cx="178" cy="52" r="13" fill="#d64541"/><circle cx="196" cy="92" r="13" fill="#d64541"/><circle cx="138" cy="102" r="13" fill="#d64541"/></svg>',"4個",["3個","4個","5個","6個"],"逐個數樹上的紅色蘋果，共有4個。"],
   ["看圖答題：哪一個漢字表示高高的山？",'<svg viewBox="0 0 320 180" role="img" aria-label="四張漢字卡並排放在圖中"><title>四張漢字卡</title><rect x="25" y="55" width="58" height="70" fill="#fff4d6" stroke="#888"/><rect x="95" y="55" width="58" height="70" fill="#e8f4ff" stroke="#888"/><rect x="165" y="55" width="58" height="70" fill="#ffe8ec" stroke="#888"/><rect x="235" y="55" width="58" height="70" fill="#e9f7e9" stroke="#888"/><text x="54" y="105" font-size="36" text-anchor="middle">山</text><text x="124" y="105" font-size="36" text-anchor="middle">水</text><text x="194" y="105" font-size="36" text-anchor="middle">日</text><text x="264" y="105" font-size="36" text-anchor="middle">月</text></svg>',"山",["山","水","日","月"],"「山」字表示高高的山。"]
  ],
  short:[
   ["短答：你喜歡哪一本書？為甚麼？答一句。",["喜歡","因為"],"我喜歡故事書，因為內容很有趣。","解釋：本機關鍵詞檢查，唔係AI評分。"],
   ["短答：下雨天出門要帶甚麼？答一句。",["雨傘","雨衣","水鞋"],"下雨天出門要帶雨傘。","解釋：本機關鍵詞檢查，唔係AI評分。"]
  ]
 },
 eng:{
  order:[
   ["Put the days in order.",["Monday","Tuesday","Wednesday","Thursday"],"Monday comes first, then Tuesday, Wednesday and Thursday."],
   ["Put the morning activities in order.",["Get up","Brush my teeth","Eat breakfast","Go to school"],"Get up and brush your teeth, eat breakfast, then go to school."]
  ],
  pic:[
   ["Look at the picture. What colour is the sun?",'<svg viewBox="0 0 320 180" role="img" aria-label="A round sun with rays in a blue sky"><title>The sun in the sky</title><rect width="320" height="180" fill="#dff2ff"/><g stroke="#f2a900" stroke-width="7" stroke-linecap="round"><line x1="160" y1="18" x2="160" y2="42"/><line x1="160" y1="138" x2="160" y2="162"/><line x1="88" y1="90" x2="112" y2="90"/><line x1="208" y1="90" x2="232" y2="90"/><line x1="110" y1="40" x2="127" y2="57"/><line x1="193" y1="123" x2="210" y2="140"/><line x1="210" y1="40" x2="193" y2="57"/><line x1="127" y1="123" x2="110" y2="140"/></g><circle cx="160" cy="90" r="42" fill="#ffd23f"/></svg>',"Yellow",["Yellow","Blue","Green","Red"],"The sun in the picture is yellow."],
   ["Look at the picture. Which shape has three sides?",'<svg viewBox="0 0 320 180" role="img" aria-label="Four different shapes in a row"><title>Four shapes</title><polygon points="55,45 25,125 85,125" fill="#ff8a65"/><rect x="105" y="55" width="65" height="65" fill="#64b5f6"/><circle cx="215" cy="88" r="36" fill="#81c784"/><rect x="262" y="60" width="48" height="58" fill="#ba68c8"/></svg>',"Triangle",["Triangle","Square","Circle","Rectangle"],"A triangle has three sides."]
  ],
  short:[
   ["Answer in one sentence: What is your favourite colour?",["my","favourite"],"My favourite colour is blue.","解釋：本機關鍵詞檢查，唔係AI評分。"],
   ["Answer in one sentence: How do you go to school?",["bus","walk","train"],"I go to school by bus.","解釋：本機關鍵詞檢查，唔係AI評分。"]
  ]
 },
 math:{
  order:[
   ["題目：請把數字由小至大排列。",["3","7","12","20"],"3最小，其次是7、12，20最大。"],
   ["題目：請把分數由小至大排列。",["四分之一","二分之一","四分之三","一"],"四分之一小於二分之一，再到四分之三，最後是一。"]
  ],
  pic:[
   ["看圖答題：圖中有多少個圓點？",'<svg viewBox="0 0 320 180" role="img" aria-label="圖中有多個藍色圓點排成兩行"><title>藍色圓點</title><circle cx="70" cy="65" r="18" fill="#3a86ff"/><circle cx="140" cy="65" r="18" fill="#3a86ff"/><circle cx="210" cy="65" r="18" fill="#3a86ff"/><circle cx="70" cy="125" r="18" fill="#3a86ff"/><circle cx="140" cy="125" r="18" fill="#3a86ff"/><circle cx="210" cy="125" r="18" fill="#3a86ff"/></svg>',"6個",["5個","6個","7個","8個"],"兩行各有3個圓點，合共6個。"],
   ["看圖答題：時鐘顯示甚麼時間？",'<svg viewBox="0 0 320 180" role="img" aria-label="一個圓形時鐘，長針和短針指向不同方向"><title>時鐘</title><circle cx="160" cy="90" r="70" fill="#ffffff" stroke="#333" stroke-width="5"/><line x1="160" y1="90" x2="160" y2="38" stroke="#333" stroke-width="6" stroke-linecap="round"/><line x1="160" y1="90" x2="202" y2="90" stroke="#d64541" stroke-width="8" stroke-linecap="round"/><circle cx="160" cy="90" r="7" fill="#333"/><text x="160" y="42" font-size="20" text-anchor="middle">12</text><text x="215" y="97" font-size="20" text-anchor="middle">3</text><text x="160" y="152" font-size="20" text-anchor="middle">6</text><text x="105" y="97" font-size="20" text-anchor="middle">9</text></svg>',"3時正",["12時正","3時正","6時正","9時正"],"長針指12，短針指3，是3時正。"]
  ],
  short:[
   ["短答：一打雞蛋有多少隻？答一句。",["12","十二"],"一打雞蛋有12隻。","解釋：本機關鍵詞檢查，唔係AI評分。"],
   ["短答：正方形有多少條邊？答一句。",["4","四"],"正方形有4條邊。","解釋：本機關鍵詞檢查，唔係AI評分。"]
  ]
 },
 sci:{
  order:[
   ["題目：請按次序排列植物生長的階段。",["種子","發芽","長出葉子","開花"],"種子先發芽，長出葉子，之後開花。"],
   ["題目：請按次序排列水循環的簡單過程。",["太陽曬熱水面","水變成水蒸氣","水蒸氣冷卻成雲","雨水落下"],"水受熱變成水蒸氣，冷卻成雲，再落雨回到地面。"]
  ],
  pic:[
   ["看圖答題：箭咀指向植物的哪一部分？",'<svg viewBox="0 0 320 180" role="img" aria-label="一棵有花、綠色部分、莖和根的植物，箭咀指向植物上部"><title>植物的各部分</title><line x1="160" y1="165" x2="160" y2="70" stroke="#3d8b4f" stroke-width="8"/><path d="M160 95 Q105 65 82 105 Q125 125 160 95" fill="#58a05c"/><path d="M160 82 Q215 52 238 92 Q195 112 160 82" fill="#58a05c"/><circle cx="160" cy="48" r="22" fill="#ff8fab"/><path d="M160 165 L132 178 M160 165 L160 180 M160 165 L190 178" stroke="#8b5a2b" stroke-width="5"/><line x1="70" y1="45" x2="112" y2="82" stroke="#d64541" stroke-width="5"/><polygon points="112,82 94,78 104,64" fill="#d64541"/></svg>',"葉",["葉","根","花","莖"],"箭咀指向植物綠色的葉。"],
   ["看圖答題：圖中哪一個會發光和發熱？",'<svg viewBox="0 0 320 180" role="img" aria-label="天空中有一個大圓和一個藍綠色圓球"><title>天空中的兩個圓球</title><rect width="320" height="180" fill="#102a43"/><circle cx="105" cy="85" r="48" fill="#ffd23f"/><circle cx="235" cy="95" r="38" fill="#3a86ff"/><path d="M212 75 Q235 58 255 78 Q238 92 220 88Z" fill="#58a05c"/><path d="M222 118 Q245 105 262 120 Q242 135 226 128Z" fill="#58a05c"/></svg>',"太陽",["太陽","月亮","地球","星星"],"太陽會發光和發熱，藍綠色圓球是地球。"]
  ],
  short:[
   ["短答：植物生長需要甚麼？答一句。",["陽光","水","空氣"],"植物生長需要陽光和水。","解釋：本機關鍵詞檢查，唔係AI評分。"],
   ["短答：為甚麼吃東西前要洗手？答一句。",["細菌","乾淨","健康"],"洗手可以洗走手上的細菌。","解釋：本機關鍵詞檢查，唔係AI評分。"]
  ]
 },
 hum:{
  order:[
   ["題目：請按次序排列人成長的階段。",["嬰兒","小學生","中學生","成年人"],"人由嬰兒長大，經小學和中學階段，成為成年人。"],
   ["題目：請按一年中的先後排列這些節日。",["農曆新年","清明節","端午節","中秋節"],"農曆新年在年初，清明和端午在年中，中秋在秋天。"]
  ],
  pic:[
   ["看圖答題：圖中藍色部分代表甚麼？",'<svg viewBox="0 0 320 180" role="img" aria-label="一幅簡單地圖，有綠色陸地和藍色部分"><title>簡單地圖</title><rect width="320" height="180" fill="#7fc8f8"/><path d="M45 45 Q115 15 175 48 Q250 35 278 88 Q245 145 165 132 Q85 155 48 105Z" fill="#8fd18b" stroke="#4c956c" stroke-width="4"/><circle cx="160" cy="88" r="8" fill="#d64541"/></svg>',"海",["海","山","道路","大廈"],"地圖上藍色部分通常代表海。"],
   ["看圖答題：指南針的紅色箭咀指向哪個方向？",'<svg viewBox="0 0 320 180" role="img" aria-label="一個指南針，紅色箭咀向上，旁邊有方向文字"><title>指南針</title><circle cx="160" cy="90" r="68" fill="#ffffff" stroke="#555" stroke-width="4"/><polygon points="160,35 175,90 145,90" fill="#d64541"/><polygon points="160,145 175,90 145,90" fill="#9aa5b1"/><text x="160" y="28" font-size="20" text-anchor="middle">北</text><text x="160" y="172" font-size="20" text-anchor="middle">南</text><text x="82" y="97" font-size="20" text-anchor="middle">西</text><text x="238" y="97" font-size="20" text-anchor="middle">東</text></svg>',"北",["北","南","東","西"],"指南針紅色箭咀通常指向北。"]
  ],
  short:[
   ["短答：為甚麼要尊重不同的文化？答一句。",["尊重","不同","了解"],"尊重不同文化，可以幫助我們了解別人。","解釋：本機關鍵詞檢查，唔係AI評分。"],
   ["短答：社區裏哪些人會幫助我們？答一句。",["警察","消防員","醫生"],"警察和消防員會在社區裏幫助我們。","解釋：本機關鍵詞檢查，唔係AI評分。"]
  ]
 },
 gs:{
  order:[
   ["題目：請按次序排列安全過馬路的步驟。",["站在行人路邊","望左右有沒有車","等綠色人像燈亮起","小心走過馬路"],"先停在路邊觀察，等綠燈亮起才小心過馬路。"],
   ["題目：請按次序排列回收膠樽的步驟。",["用完膠樽","沖洗乾淨","放入回收箱","送去回收再造"],"膠樽用完先沖洗，再放入回收箱回收再造。"]
  ],
  pic:[
   ["看圖答題：交通燈最上面的燈亮起時，車輛應該怎樣做？",'<svg viewBox="0 0 320 180" role="img" aria-label="一支交通燈，最上面的圓燈亮起，下面兩盞較暗"><title>交通燈</title><rect x="132" y="18" width="56" height="132" rx="12" fill="#263238"/><circle cx="160" cy="48" r="19" fill="#e53935"/><circle cx="160" cy="90" r="19" fill="#546e7a"/><circle cx="160" cy="132" r="19" fill="#546e7a"/><rect x="154" y="150" width="12" height="28" fill="#555"/></svg>',"停低等候",["停低等候","加速前進","隨意轉彎","響號前進"],"交通燈紅燈亮起時，車輛要停低等候。"],
   ["看圖答題：圖中哪一樣是水果？",'<svg viewBox="0 0 320 180" role="img" aria-label="桌上有兩樣食物，其中一樣是紅色圓形食物連綠葉"><title>兩樣食物</title><circle cx="105" cy="105" r="42" fill="#d64541"/><path d="M105 64 Q112 42 132 38 Q128 62 108 66" fill="#58a05c"/><rect x="102" y="52" width="7" height="20" fill="#8b5a2b"/><path d="M185 118 Q185 72 232 72 Q280 72 280 118 L272 140 L193 140Z" fill="#e0aa6e"/><path d="M205 92 L222 108 M232 88 L249 104" stroke="#b97d45" stroke-width="5"/></svg>',"蘋果",["蘋果","麵包","牛奶","雞蛋"],"紅色圓形連綠葉的是蘋果，蘋果是水果。"]
  ],
  short:[
   ["短答：為甚麼每天要喝水？答一句。",["健康","身體","口渴"],"喝水對身體健康很重要。","解釋：本機關鍵詞檢查，唔係AI評分。"],
   ["短答：遇上火警時應該怎樣做？答一句。",["離開","999","通知大人"],"遇上火警要盡快離開，並通知大人打999。","解釋：本機關鍵詞檢查，唔係AI評分。"]
  ]
 },
 pth:{
  order:[
   ["題目：請按第一聲至第四聲排列「ma」的拼音。",["mā","má","mǎ","mà"],"四聲次序是第一聲、第二聲、第三聲、第四聲。"],
   ["題目：請按一、二、三、四的次序排列拼音。",["yī","èr","sān","sì"],"一是yī，二是èr，三是sān，四是sì。"]
  ],
  pic:[
   ["看圖答題：「太陽」的普通話拼音是哪一個？",'<svg viewBox="0 0 320 180" role="img" aria-label="天空中有一個圓形天體連光線"><title>天空中的圓形天體</title><rect width="320" height="180" fill="#dff2ff"/><g stroke="#f2a900" stroke-width="7" stroke-linecap="round"><line x1="160" y1="20" x2="160" y2="42"/><line x1="160" y1="138" x2="160" y2="160"/><line x1="90" y1="90" x2="112" y2="90"/><line x1="208" y1="90" x2="230" y2="90"/></g><circle cx="160" cy="90" r="42" fill="#ffd23f"/></svg>',"tàiyáng",["tàiyáng","yuèliang","xīngxing","yúnduo"],"「太陽」的拼音是tàiyáng。"],
   ["看圖答題：圖中小動物的普通話拼音是哪一個？",'<svg viewBox="0 0 320 180" role="img" aria-label="一隻有尖耳朵和鬍鬚的小動物"><title>小動物</title><polygon points="112,72 96,28 142,52" fill="#f4a261"/><polygon points="208,72 224,28 178,52" fill="#f4a261"/><circle cx="160" cy="98" r="58" fill="#f4a261"/><circle cx="138" cy="92" r="6" fill="#333"/><circle cx="182" cy="92" r="6" fill="#333"/><polygon points="160,108 150,100 170,100" fill="#d64541"/><path d="M92 108 L128 112 M94 128 L128 120 M228 108 L192 112 M226 128 L192 120" stroke="#555" stroke-width="3"/></svg>',"māo",["māo","gǒu","niǎo","yú"],"圖中是貓，「貓」的拼音是māo。"]
  ],
  short:[
   ["短答：用普通話寫一句你喜歡的水果。",["苹果","香蕉","西瓜"],"我喜欢苹果。","解釋：本機關鍵詞檢查，唔係AI評分。"],
   ["短答：用普通話介紹自己的名字，答一句。",["我叫","名字"],"我叫小明。","解釋：本機關鍵詞檢查，唔係AI評分。"]
  ]
 },
 mus:{
  order:[
   ["題目：請按音高由低至高排列唱名。",["do","re","mi","fa"],"do、re、mi、fa的音高逐個升高。"],
   ["題目：請把音符按時值由長至短排列。",["全音符","二分音符","四分音符","八分音符"],"全音符最長，其次是二分、四分，八分音符最短。"]
  ],
  pic:[
   ["看圖答題：圖中是哪一種樂器？",'<svg viewBox="0 0 320 180" role="img" aria-label="一件有黑白琴鍵的樂器"><title>有黑白琴鍵的樂器</title><rect x="45" y="55" width="230" height="85" rx="8" fill="#37474f"/><g fill="#ffffff" stroke="#999"><rect x="58" y="82" width="28" height="50"/><rect x="88" y="82" width="28" height="50"/><rect x="118" y="82" width="28" height="50"/><rect x="148" y="82" width="28" height="50"/><rect x="178" y="82" width="28" height="50"/><rect x="208" y="82" width="28" height="50"/><rect x="238" y="82" width="28" height="50"/></g><g fill="#222"><rect x="78" y="82" width="16" height="32"/><rect x="108" y="82" width="16" height="32"/><rect x="168" y="82" width="16" height="32"/><rect x="198" y="82" width="16" height="32"/><rect x="228" y="82" width="16" height="32"/></g></svg>',"鋼琴",["鋼琴","小提琴","鼓","笛"],"有黑白琴鍵的是鋼琴。"],
   ["看圖答題：圖中有多少個音符？",'<svg viewBox="0 0 320 180" role="img" aria-label="五線譜上有幾個黑色音符"><title>五線譜上的音符</title><g stroke="#999" stroke-width="2"><line x1="35" y1="60" x2="285" y2="60"/><line x1="35" y1="80" x2="285" y2="80"/><line x1="35" y1="100" x2="285" y2="100"/><line x1="35" y1="120" x2="285" y2="120"/><line x1="35" y1="140" x2="285" y2="140"/></g><text x="85" y="125" font-size="62">♪</text><text x="150" y="115" font-size="62">♪</text><text x="215" y="125" font-size="62">♪</text></svg>',"3個",["2個","3個","4個","5個"],"五線譜上有3個音符。"]
  ],
  short:[
   ["短答：你喜歡哪一首歌？為甚麼？答一句。",["喜歡","因為"],"我喜歡兒歌，因為旋律很好聽。","解釋：本機關鍵詞檢查，唔係AI評分。"],
   ["短答：唱歌前為甚麼要熱身？答一句。",["保護","喉嚨","聲音"],"唱歌前熱身可以保護喉嚨。","解釋：本機關鍵詞檢查，唔係AI評分。"]
  ]
 },
 art:{
  order:[
   ["題目：請按次序排列畫一幅畫的步驟。",["想一想主題","畫草圖","塗上顏色","加上細節"],"先想主題和畫草圖，再上色和加細節。"],
   ["題目：請按次序排列混出橙色的步驟。",["準備紅色和黃色顏料","擠出顏料","把兩種顏色混合","得到橙色"],"紅色加黃色混合，可以得到橙色。"]
  ],
  pic:[
   ["看圖答題：圖中有多少種顏色？",'<svg viewBox="0 0 320 180" role="img" aria-label="三個不同顏色的圓圈並排"><title>彩色圓圈</title><circle cx="82" cy="90" r="42" fill="#e53935"/><circle cx="160" cy="90" r="42" fill="#fdd835"/><circle cx="238" cy="90" r="42" fill="#1e88e5"/></svg>',"3種",["2種","3種","4種","5種"],"圖中有紅、黃、藍3種顏色。"],
   ["看圖答題：圖中屋頂是甚麼形狀？",'<svg viewBox="0 0 320 180" role="img" aria-label="一間小屋，有屋頂、牆、門和窗"><title>一間小屋</title><polygon points="160,28 62,96 258,96" fill="#d64541"/><rect x="88" y="96" width="144" height="68" fill="#ffe0b2"/><rect x="142" y="118" width="36" height="46" fill="#8b5a2b"/><rect x="104" y="112" width="26" height="26" fill="#b3e5fc"/><rect x="192" y="112" width="26" height="26" fill="#b3e5fc"/></svg>',"三角形",["三角形","圓形","正方形","長方形"],"屋頂的形狀是三角形。"]
  ],
  short:[
   ["短答：你最喜歡用哪種顏色畫畫？為甚麼？答一句。",["喜歡","顏色","因為"],"我最喜歡用藍色，因為這種顏色很清新。","解釋：本機關鍵詞檢查，唔係AI評分。"],
   ["短答：畫畫後應該怎樣整理工具？答一句。",["洗","收好","整理"],"畫畫後要洗好畫筆並收好工具。","解釋：本機關鍵詞檢查，唔係AI評分。"]
  ]
 },
 pe:{
  order:[
   ["題目：請按次序排列做運動前後的步驟。",["熱身","拉筋","開始運動","休息和喝水"],"運動前先熱身拉筋，運動後休息和喝水。"],
   ["題目：請按次序排列跑步比賽的過程。",["站在起跑線後","聽口令","起跑","衝過終點線"],"先準備和聽口令，起跑後衝過終點線。"]
  ],
  pic:[
   ["看圖答題：圖中是哪一種球？",'<svg viewBox="0 0 320 180" role="img" aria-label="一個圓球，上面有黑色五邊形圖案"><title>圓球</title><circle cx="160" cy="90" r="62" fill="#ffffff" stroke="#555" stroke-width="4"/><polygon points="160,62 186,81 176,111 144,111 134,81" fill="#263238"/><path d="M160 62 L160 30 M186 81 L218 68 M176 111 L194 140 M144 111 L126 140 M134 81 L102 68" stroke="#555" stroke-width="4"/></svg>',"足球",["足球","籃球","網球","乒乓球"],"有黑白圖案的圓球是足球。"],
   ["看圖答題：圖中的場地適合哪一項運動？",'<svg viewBox="0 0 320 180" role="img" aria-label="一個藍色長方形場地，分成幾條水道"><title>藍色水道場地</title><rect x="35" y="35" width="250" height="115" fill="#4fc3f7" stroke="#0277bd" stroke-width="5"/><g stroke="#ffffff" stroke-width="5"><line x1="35" y1="64" x2="285" y2="64"/><line x1="35" y1="93" x2="285" y2="93"/><line x1="35" y1="122" x2="285" y2="122"/></g><circle cx="92" cy="79" r="11" fill="#ffccbc"/><path d="M103 79 Q128 68 145 80" stroke="#5d4037" stroke-width="7" fill="none" stroke-linecap="round"/></svg>',"游泳",["游泳","跑步","跳繩","踢足球"],"有水道的泳池適合游泳。"]
  ],
  short:[
   ["短答：運動後為甚麼要喝水？答一句。",["水分","補充","口渴"],"運動後喝水可以補充身體流失的水分。","解釋：本機關鍵詞檢查，唔係AI評分。"],
   ["短答：怎樣和隊友合作？答一句。",["合作","分享","鼓勵"],"我們可以互相鼓勵，一起合作完成任務。","解釋：本機關鍵詞檢查，唔係AI評分。"]
  ]
 },
 stem:{
  order:[
   ["題目：請按次序排列寫程式的步驟。",["想一想目標","寫下指令","運行程式","檢查和修正"],"先定目標，寫指令後運行，再檢查和修正。"],
   ["題目：請按次序排列做科學實驗的步驟。",["提出問題","做實驗","記錄結果","得出結論"],"先提出問題，做實驗並記錄，最後得出結論。"]
  ],
  pic:[
   ["看圖答題：圖中是甚麼？",'<svg viewBox="0 0 320 180" role="img" aria-label="一個有天線、眼睛和方形身體的金屬小人"><title>金屬小人</title><line x1="160" y1="22" x2="160" y2="48" stroke="#607d8b" stroke-width="6"/><circle cx="160" cy="18" r="9" fill="#d64541"/><rect x="112" y="48" width="96" height="66" rx="14" fill="#b0bec5"/><circle cx="140" cy="76" r="9" fill="#263238"/><circle cx="180" cy="76" r="9" fill="#263238"/><rect x="140" y="96" width="40" height="7" rx="3" fill="#263238"/><rect x="126" y="118" width="68" height="42" rx="8" fill="#90a4ae"/><rect x="88" y="122" width="30" height="13" rx="6" fill="#90a4ae"/><rect x="202" y="122" width="30" height="13" rx="6" fill="#90a4ae"/></svg>',"機械人",["機械人","汽車","飛機","船"],"有天線和方形身體的金屬小人是機械人。"],
   ["看圖答題：橋身重複使用哪種形狀來加強穩固？",'<svg viewBox="0 0 320 180" role="img" aria-label="一條橋，橋身由重複的幾何形狀組成"><title>橋樑結構</title><line x1="25" y1="130" x2="295" y2="130" stroke="#455a64" stroke-width="10"/><path d="M35 130 L75 62 L115 130 L155 62 L195 130 L235 62 L275 130" fill="none" stroke="#d64541" stroke-width="7"/><line x1="35" y1="62" x2="275" y2="62" stroke="#455a64" stroke-width="6"/><path d="M0 158 Q40 146 80 158 T160 158 T240 158 T320 158" fill="none" stroke="#4fc3f7" stroke-width="6"/></svg>',"三角形",["三角形","圓形","星形","心形"],"橋身重複使用三角形，結構較穩固。"]
  ],
  short:[
   ["短答：電腦程式是甚麼？答一句。",["指令","電腦"],"程式是給電腦跟著做的指令。","解釋：本機關鍵詞檢查，唔係AI評分。"],
   ["短答：上網時怎樣保護個人資料？答一句。",["密碼","不要告訴","私隱"],"不要告訴別人自己的密碼。","解釋：本機關鍵詞檢查，唔係AI評分。"]
  ]
 }
};
const QUESTS14=[
 {id:"water",icon:"💧",title:"水之旅",desc:"跟著一滴水，慢慢探索大自然和日常生活。",tasks:[
  ["sci","閱讀水循環筆記，講出雨水怎樣形成。","notes"],
  ["math","完成量度容量的工作紙，慢慢計算。","worksheet"],
  ["gs","看看節約用水清單，選一項在家中試行。","checklist"],
  ["chi","閱讀一篇寫雨天的短文，圈出喜歡的詞語。","notes"],
  ["art","玩顏色小遊戲，畫一幅藍色水世界。","game"]
 ]},
 {id:"community",icon:"🏘️",title:"香港社區探險",desc:"認識身邊的社區、人物和公共設施。",tasks:[
  ["hum","閱讀社區人物筆記，認識幫助我們的人。","notes"],
  ["gs","完成社區安全清單，找出求助方法。","checklist"],
  ["eng","看社區詞語資源，讀出三個英文詞語。","resources"],
  ["math","完成社區商店加減工作紙。","worksheet"],
  ["pe","玩合作小遊戲，和家人一起完成。","game"]
 ]},
 {id:"space",icon:"🚀",title:"太空小隊",desc:"一起認識太陽、月亮和星星，展開太空想像。",tasks:[
  ["sci","閱讀太陽和月亮筆記，講出兩者的不同。","notes"],
  ["stem","看太空科技資源，認識一件探索工具。","resources"],
  ["math","完成星星數量工作紙，逐個慢慢數。","worksheet"],
  ["mus","玩節奏小遊戲，拍出星星閃爍的節奏。","game"],
  ["chi","閱讀月亮主題短文，讀出喜歡的一句。","notes"]
 ]}
];
const GUIDES14={
 chi:["陪孩子讀中文",["先一起看圖，再慢慢讀句子。","遇到生字時，先猜意思，再一起查。","請孩子用一句話講出故事重點。"],"孩子累了可以先休息，之後再輕鬆繼續。"],
 eng:["陪孩子學英文",["先聽讀音，再跟著慢慢讀。","把新詞語連繫到日常物品。","多讚賞孩子願意開口嘗試。"],"讀錯不要緊，陪孩子再試一次就可以。"],
 math:["陪孩子做數學",["先用實物或圖畫幫助理解題目。","一次只做一小步，慢慢寫。","請孩子講出自己的計算方法。"],"做得慢也可以，理解比速度更重要。"],
 sci:["陪孩子探索科學",["先問孩子觀察到甚麼。","一起提出問題，再找答案。","把發現畫下來或講出來。"],"好奇提問是很好的開始，不用急著答對。"],
 hum:["陪孩子認識社會",["用生活例子連繫課本內容。","一起看地圖和照片，講講發現。","鼓勵孩子尊重不同的想法和文化。"],"孩子有不同看法時，可以先聆聽再討論。"],
 gs:["陪孩子學常識",["把安全知識連繫到日常情境。","一起練習求助和自我保護方法。","完成後請孩子示範一次。"],"用平靜語氣練習，孩子會更安心記住。"],
 pth:["陪孩子練普通話",["先聽一次，再跟著慢慢讀。","留意聲調，可以用手勢幫助記憶。","用短句在日常生活中練習。"],"口音需要時間練習，願意開口已經很好。"],
 mus:["陪孩子玩音樂",["先一起聽，再拍手打節奏。","跟著旋律輕聲哼唱。","讓孩子選一首喜歡的歌分享感受。"],"唱得不準不要緊，享受音樂最重要。"],
 art:["陪孩子做美術",["先問孩子想畫甚麼。","提供簡單材料，讓孩子自由嘗試。","完成後請孩子介紹自己的作品。"],"作品不用和別人比較，創意值得欣賞。"],
 pe:["陪孩子做運動",["運動前一起熱身和拉筋。","選擇孩子喜歡、強度合適的活動。","運動後休息和補充水分。"],"累了可以停下來休息，按自己的步伐進行。"],
 stem:["陪孩子玩STEM",["先讓孩子猜一猜結果。","一次改一個地方，觀察變化。","鼓勵孩子記錄和分享發現。"],"試錯是探索的一部分，慢慢修正就可以。"]
};
const READ14={
 chi:{voice:"zh-HK",label:"中文跟讀（廣東話）",sentences:[
  ["我愛我的學校。","ngo5 oi3 ngo5 dik1 hok6 haau6"],
  ["今天天氣很好。","gam1 tin1 tin1 hei3 han2 hou2"],
  ["我喜歡看書。","ngo5 hei2 fun1 hon3 syu1"],
  ["我們一起玩耍。","ngo5 mun4 jat1 hei2 waan4 saa2"],
  ["小鳥在樹上唱歌。","siu2 niu5 zoi6 syu6 soeng6 coeng3 go1"],
  ["我每天早睡早起。","ngo5 mui5 tin1 zou2 seoi6 zou2 hei2"]
 ]},
 pth:{voice:"zh-CN",label:"普通話跟讀",sentences:[
  ["我爱我的学校。","wǒ ài wǒ de xuéxiào"],
  ["今天天气很好。","jīntiān tiānqì hěn hǎo"],
  ["我喜欢看书。","wǒ xǐhuan kàn shū"],
  ["我们去公园。","wǒmen qù gōngyuán"],
  ["小鸟在树上唱歌。","xiǎoniǎo zài shùshang chànggē"],
  ["我每天早睡早起。","wǒ měitiān zǎo shuì zǎo qǐ"]
 ]},
 eng:{voice:"en",label:"English read-along",sentences:[
  ["I love my school.","我愛我的學校。"],
  ["The weather is nice today.","今天天氣很好。"],
  ["I like reading books.","我喜歡看書。"],
  ["We play together.","我們一起玩耍。"],
  ["The bird sings in the tree.","小鳥在樹上唱歌。"],
  ["I sleep early and get up early every day.","我每天早睡早起。"]
 ]}
};
if(typeof window!=="undefined"){window.TYPED14=TYPED14;window.QUESTS14=QUESTS14;window.GUIDES14=GUIDES14;window.READ14=READ14}
if(typeof module!=="undefined")module.exports={TYPED14,QUESTS14,GUIDES14,READ14};
