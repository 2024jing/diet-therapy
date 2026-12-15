const GL = {
"anthro": {
"t": "體位測量 anthropometric measurement",
"d": "用尺和秤量身體大小與組成：身高、體重、BMI、腰圍、上臂圍、皮脂厚度等。",
"f": "便宜、快速、不痛，是營養評估最常用的第一步；但受水腫、脫水干擾。",
"m": "評估四類 <b>ABCD</b> 的 A：Anthropometric。",
"c": "第 1 章 1.1（p.12～40）",
"en": "anthropometric measurement|體位測量;anthropometry|人體測量學"
},
"kh": {
"t": "膝長 knee height, KH",
"d": "膝蓋骨頂端到腳底的長度，膝蓋彎成直角測量，用來推算臥床者的身高。",
"f": "男：48.10＋2.42×KH－0.06×年齡；女：52.12＋2.29×KH－0.08×年齡（Peng et al., 2000）。",
"e": "臥床、駝背、老人身高變矮時使用；成年後長骨長度不變，比直接量更接近真實身高。",
"m": "<b>可活動量身長、行動不便量展臂長、臥床量膝長</b>。",
"ex": "投影片 p.12 粗體：替代測量用中指間長度或膝長換算。",
"c": "第 1 章 p.12",
"en": "knee height|膝長;knee height caliper|膝高測量儀;recumbent|臥床"
},
"armspan": {
"t": "展臂長 arm span",
"d": "雙手張開的全長，約等於身高；單臂長＝中指尖到身體中心點 × 2。",
"f": "行動不便、無法站直的人用來推估身高。",
"c": "第 1 章 p.14",
"en": "arm span|展臂長;demi-span|半臂長"
},
"bmi": {
"t": "身體質量指數 BMI",
"tag": "必背",
"d": "體重（kg）÷ 身高²（m²），衡量胖瘦的指標。<b>只適用成人</b>。",
"f": "台灣成人：&lt;18.5 過輕、18.5～24 正常、24～27 過重、27～30 輕度、30～35 中度、≥35 重度肥胖。",
"e": "160 cm、66 kg → 66 ÷ 2.56 ≈ 25.8，過重。",
"m": "切點 <b>18.5、24、27、30、35</b>：「一八五、二四、二七，再來每五一級」。",
"ex": "BMI 過高過低都和死亡率相關（U 形）；ESPEN 2015：70 歲以上 BMI &lt;22 即營養不良。",
"c": "第 1 章 p.22、23",
"en": "BMI=body mass index|身體質量指數;underweight|體重過輕;overweight|過重;obesity|肥胖"
},
"wli": {
"t": "重高指數 WLI",
"d": "體重（kg）÷ 身高（cm）÷ 重高常數；用於 3～18 歲兒童青少年判斷胖瘦。",
"f": "0.80～0.89 過輕、0.9～1.09 正常、1.10～1.19 過重、≥1.2 過胖（1.20～1.39 輕度、1.40～1.59 中度、&gt;1.6 重度）。",
"e": "10 歲男童 40 kg、140 cm：40 ÷ 140 ÷ 0.254 ≈ 1.12 → 過重。",
"m": "<b>1 上下 0.1 是正常</b>（0.9～1.09）。",
"ex": "重高常數依年齡、性別查表（民國 87 年修訂，陳偉德醫師）。",
"c": "第 1 章 p.18",
"en": "weight-for-length index|重高指數"
},
"espen": {
"t": "歐洲靜脈腸道營養醫學會 ESPEN",
"d": "歐洲臨床營養與代謝學會，發表營養不良診斷等共識。",
"f": "2015 年共識：70 歲以上 BMI 低於 22 即斷定為營養不良（Cederholm et al., 2015）。",
"c": "第 1 章 p.22",
"en": "ESPEN=European Society for Clinical Nutrition and Metabolism|歐洲臨床營養與代謝學會"
},
"whr": {
"t": "腰臀圍比 WHR",
"d": "腰圍 ÷ 臀圍；愈大代表脂肪愈集中在軀幹（腹部）。",
"f": "國人上限：<b>男 0.9、女 0.85</b>。中度以上肥胖者，WHR 比 BMI 更適合鑑定疾病與死亡率高的危險群。",
"e": "同樣 BMI，蘋果型（肚子大）比西洋梨型（臀腿胖）心血管病、糖尿病風險高。",
"m": "WHR 是「比值」（0.9／0.85）；腰圍是「公分」（90／80），別搞混。",
"c": "第 1 章 p.27",
"en": "WHR=waist-hip ratio|腰臀圍比;abdominal fat|腹部脂肪"
},
"waist": {
"t": "腰圍 waist circumference",
"d": "腸骨上緣到肋骨下緣的中點，水平繞一圈的長度。",
"f": "衛福部：男 &gt;90 cm、女 &gt;80 cm 為腹部肥胖，輔助 BMI 判讀。",
"e": "也是代謝症候群的判定項目之一（補充）。",
"m": "<b>男九女八</b>（90／80 公分）。",
"c": "第 1 章 p.27",
"en": "waist circumference|腰圍;central obesity|中央型肥胖;abdominal obesity|腹部肥胖"
},
"mac": {
"t": "上臂圍 MAC",
"d": "上臂中點（肩峰到鷹嘴突的中點）的周長，包含皮下脂肪和肌肉。",
"f": "和體重十分相關；量不到體重時，可和臀圍一起推估體重。也用來算 MAMC。",
"m": "MAC＝脂肪＋肌肉；TSF＝脂肪；MAMC＝肌肉。",
"ex": "國人百分位見表 1-5（1993～1996 國民營養調查）。MNA 第 17 題：&lt;21 為 0 分、≥22 為 1 分。",
"c": "第 1 章 p.28",
"en": "MAC=mid-upper arm circumference|上臂中點環圍;midarm circumference|上臂環圍"
},
"tsf": {
"t": "三頭肌皮脂厚度 TSF",
"tag": "必背",
"d": "用測徑器在上臂後側中點夾起皮膚和皮下脂肪，量厚度（mm）。",
"f": "反映上臂脂肪量並推估全身脂肪；間接評估能量儲存與慢性能量耗損。",
"e": "女性較厚、男性較薄；19～44 歲第 50 百分位：男約 10.5 mm、女約 19 mm。",
"m": "<b>≤10 百分位脂肪耗竭、≥90 百分位脂肪過多</b>。",
"ex": "三頭肌是 5 個測量部位中最常用的。",
"c": "第 1 章 p.29～31",
"en": "TSF=triceps skinfold thickness|三頭肌皮脂厚度;skinfold caliper|皮脂測徑器;percentile|百分位"
},
"mamc": {
"t": "上臂肌圍 MAMC",
"tag": "必背",
"d": "扣掉脂肪後的上臂肌肉圈周長，反映肌肉組織（體蛋白）的量。",
"f": "MAMC ＝ MAC － 3.14 × TSF（兩者單位要一樣）。",
"e": "MAC 26 cm、TSF 19 mm（1.9 cm）→ 26 － 3.14 × 1.9 ≈ 20.0 cm。",
"m": "上臂像同心圓：外圈周長減掉「π × 脂肪厚」就是肌肉圈。",
"ex": "低於標準值 <b>60%</b> 為低肌肉儲存，可能嚴重營養不良。",
"c": "第 1 章 p.33～35",
"en": "MAMC=mid-arm muscle circumference|上臂肌圍;muscle mass|肌肉量"
},
"bodycomp": {
"t": "體組成測量 body composition",
"d": "把身體分成脂肪、瘦肉、骨骼、水分等成分來測量。",
"f": "方法：水中密度稱重法（最早）、稀釋法、全身鉀、生物阻抗分析、中子激活、紅外線、雙能 X 光（DXA），以及核磁共振、電腦斷層。",
"m": "最早是「泡水秤重」，最新是「照影像」。",
"c": "第 1 章 p.40",
"en": "body composition|體組成;underwater weighing|水中密度稱重;BIA=bioelectrical impedance analysis|生物阻抗分析;DXA=dual-energy X-ray absorptiometry|雙能 X 光吸收測量"
},
"bia": {
"t": "生物阻抗分析 BIA",
"d": "通微弱電流測阻抗：瘦肉含水多、導電好；脂肪導電差。家用體脂計就是這種。",
"f": "快速方便，但受身體水分影響（剛喝水、運動後、水腫會不準）。（補充）",
"c": "第 1 章 p.40",
"en": "BIA=bioelectrical impedance analysis|生物阻抗分析"
},
"dxa": {
"t": "雙能 X 光吸收測量 DXA",
"d": "用兩種能量的 X 光分辨骨骼、脂肪、瘦肉組織。",
"f": "也是測骨密度的標準方法；可量四肢骨骼肌質量來診斷肌少症。（補充）",
"c": "第 1 章 p.40",
"en": "DXA=dual-energy X-ray absorptiometry|雙能 X 光吸收測量"
},
"sarcopenia": {
"t": "肌少症 sarcopenia",
"d": "隨老化發生的骨骼肌量減少，加上肌力或體能下降。",
"f": "投影片 p.40 列出「骨骼肌質量診斷肌少症的切點」，但沒寫數值。",
"e": "老人跌倒、失能、住院風險增加；需要足夠蛋白質加上阻力運動。（補充）",
"c": "第 1 章 p.40",
"en": "sarcopenia|肌少症;skeletal muscle mass|骨骼肌質量"
},
"visceral": {
"t": "臟器蛋白 visceral proteins",
"d": "肝臟合成、在血中運送物質的蛋白質：白蛋白、轉鐵蛋白、前白蛋白、視網醇結合蛋白。",
"f": "吃不夠時肝臟缺原料，濃度下降，所以用來評估蛋白質熱量營養狀況；但都會被發炎干擾。",
"m": "半衰期由長到短：<b>白 20 天 → 轉鐵 8～10 天 → 前白 2～3 天 → RBP 12 小時</b>。",
"c": "第 1 章 p.52～59",
"en": "visceral proteins|臟器蛋白;serum proteins|血清蛋白;half-life|半衰期"
},
"halflife": {
"t": "半衰期 half-life",
"d": "血中濃度降到一半所需的時間。",
"f": "半衰期愈短，愈能反映「最近幾天」吃得好不好；愈長，愈像長期平均。",
"m": "長的像「月平均」，短的像「今天的數字」。",
"c": "第 1 章 p.52～60",
"en": "half-life|半衰期"
},
"albumin": {
"t": "白蛋白 albumin",
"tag": "必背",
"d": "血漿中最多的蛋白質，由肝臟合成，維持膠體滲透壓、運送物質。",
"f": "優點：便宜、穩定，適用較長時間評估。缺點：半衰期 20 天、生理池大反應慢；發炎、水腫、肝病、腎病、失血使它偏低，<b>脫水使它偏高</b>。",
"e": "急性快速下降多半反映發炎；發炎改善、進入同化代謝後才會回升。",
"m": "白蛋白是「大水庫」：池子大、反應慢、被水稀釋或濃縮就失真。",
"ex": "投影片 ★：body pool 較大；脫水時自然偏高。",
"c": "第 1 章 p.52",
"en": "albumin|白蛋白;body pool|生理池;oncotic pressure|膠體滲透壓;hypoalbuminemia|低白蛋白血症"
},
"pool": {
"t": "生理池 body pool",
"d": "某物質在體內所有分布、貯存並參與動態平衡的總量。",
"f": "池子愈大，進出一點點量，濃度愈看不出變化。白蛋白就是生理池大、反應不明顯的例子。",
"c": "第 1 章 p.52",
"en": "body pool|生理池"
},
"transferrin": {
"t": "轉鐵蛋白 transferrin",
"d": "肝臟合成、在血中運送鐵的蛋白質。半衰期 8～10 天。",
"f": "比白蛋白更能反映短期變化；肝病評估比白蛋白恰當。<b>缺鐵時合成增加而上升</b>，此時反映的是鐵狀態。",
"e": "上升：缺鐵、懷孕、脫水、失血、口服避孕藥。下降：雄性荷爾蒙、可體松、發炎、腎病徵候群、燒傷、血鐵質沉著症、尿毒症、水腫。",
"m": "缺鐵 → 多派幾台「運鐵車」→ 轉鐵蛋白升高。",
"c": "第 1 章 p.54",
"en": "transferrin|轉鐵蛋白;iron transport|鐵運送;TIBC=total iron-binding capacity|總鐵結合能力"
},
"prealbumin": {
"t": "前白蛋白 prealbumin（transthyretin）",
"d": "運送甲狀腺素的血漿蛋白，又叫轉甲狀腺素蛋白。半衰期 2～3 天。",
"f": "臨床最敏感的短期營養監測指標（空腹、手術後、重症病人的營養支持效果）。急性發炎、缺鋅時下降。",
"n": "電泳時跑在白蛋白「前面」，和白蛋白的前身無關。（補充）",
"c": "第 1 章 p.56、57",
"en": "prealbumin|前白蛋白;transthyretin|轉甲狀腺素蛋白;TTR|轉甲狀腺素蛋白"
},
"rbp": {
"t": "視網醇結合蛋白 RBP",
"d": "和維生素 A（視網醇）結合、把它從肝臟送到組織的蛋白質；未結合的由腎臟排出。",
"f": "理想濃度 2.1～6.4 mg/dL，半衰期 12 小時，評估極短時間的營養狀況。發炎時偏低；腎衰竭時排不出去而上升。",
"ex": "投影片說「維生素 A 缺乏刺激肝臟製造 RBP → 上升」，和一般生化書（缺乏時下降）不同，見疑義表。",
"c": "第 1 章 p.59",
"en": "RBP=retinol-binding protein|視網醇結合蛋白;retinol|視網醇"
},
"crp": {
"t": "C 反應蛋白 CRP",
"d": "發炎時肝臟大量製造的急性期蛋白，是非特異的感染、發炎指標。",
"f": "受介白質-6（IL-6）調控；正常 0.8 mg/dL，急性期可達 500 mg/dL；半衰期 19 小時；6 小時內急升、48 小時達高峰。",
"e": "白蛋白低時同時看 CRP：CRP 高 → 低白蛋白多半是發炎造成。（補充）",
"m": "<b>6 升 48 頂 19 半</b>。",
"ex": "臨床用途：篩器官疾病、監測發炎感染、低免疫力者是否感染、預估血管栓塞與冠心病預後。",
"c": "第 1 章 p.60",
"en": "CRP=C-reactive protein|C 反應蛋白;acute phase protein|急性期蛋白;IL-6=interleukin-6|介白質-6"
},
"il6": {
"t": "介白質-6 IL-6",
"d": "發炎時釋放的細胞激素，會刺激肝臟製造 CRP 等急性期蛋白。",
"c": "第 1 章 p.60",
"en": "IL-6=interleukin-6|介白質-6;cytokine|細胞激素"
},
"chol": {
"t": "總膽固醇 total cholesterol",
"d": "血中所有膽固醇的總量。",
"f": "過高增加心臟病風險；<b>過低反映熱量蛋白質營養不良</b>，也在異化代謝、肝病、腫瘤時急降。懷孕、口服避孕藥、β 阻斷劑、同化荷爾蒙、大量維生素 D 會使它升高。",
"ex": "Zhang 2017：白蛋白、前白蛋白、血紅素、總膽固醇、總蛋白、BMI 都是推估成人營養不良的良好指標；膽固醇不受慢性發炎影響。",
"c": "第 1 章 p.62",
"en": "total cholesterol|總膽固醇;hypocholesterolemia|低膽固醇血症"
},
"lbm": {
"t": "瘦肌肉群 LBM",
"d": "總體重扣掉總體脂後剩下的組織（肌肉、器官、骨骼、水）。",
"f": "評估指標：體鉀、肌酸酐排泄量、肌酸酐身高指數（CHI）。",
"c": "第 1 章 p.65",
"en": "LBM=lean body mass|瘦體組織"
},
"creatinine": {
"t": "肌酸酐 creatinine",
"d": "肌肉中肌酸的代謝廢物，每天生成量和肌肉量成正比，由腎臟排出。",
"f": "24 小時尿液肌酸酐可反映肌肉量；也是腎功能指標。（補充）",
"c": "第 1 章 p.65",
"en": "creatinine|肌酸酐;creatine|肌酸"
},
"chi": {
"t": "肌酸酐身高指數 CHI",
"tag": "必背",
"d": "病人 24 小時尿肌酸酐 ÷ 同性別、同身高對照者 × 100%，評估瘦肌肉群。",
"f": "&gt;90% 正常；&lt;70% 營養不良。營養不良時下降。",
"e": "投影片例題：1500 ÷ 1846 × 100% ＝ 81.3%。",
"m": "<b>九十正常、七十不良</b>。",
"ex": "投影片寫「腎衰竭、燙傷、創傷時 CHI 增加」，見疑義表。",
"c": "第 1 章 p.65、66",
"en": "CHI=creatinine height index|肌酸酐身高指數;24-hour urine|24 小時尿液"
},
"nbal": {
"t": "氮平衡 nitrogen balance",
"tag": "必背",
"d": "吃進的氮 － 排出的氮；判斷身體在合成還是分解蛋白質。",
"f": "NB ＝（蛋白質 ÷ 6.25）－（尿素氮 ＋ 4）。&gt;0 正氮平衡（同化）、＝0 平衡、&lt;0 負氮平衡（異化）。",
"e": "吃 75 g 蛋白質、尿素氮 12 g：12 －（12＋4）＝ －4 g，負氮平衡。",
"n": "6.25：蛋白質平均含氮 16%；4：糞便、皮膚的氮流失估計值。",
"m": "<b>六點二五、加四</b>；最佳氮：熱量 ＝ 1：150。",
"c": "第 1 章 p.69、70",
"en": "nitrogen balance|氮平衡;positive nitrogen balance|正氮平衡;negative nitrogen balance|負氮平衡;anabolism|同化作用;catabolism|異化作用"
},
"uun": {
"t": "尿液尿素氮 UUN",
"d": "尿中尿素所含的氮，是蛋白質分解後排出的主要形式。",
"f": "收集 24 小時尿液，尿素氮濃度 × 總尿量，用來算氮平衡。",
"c": "第 1 章 p.69",
"en": "UUN=urinary urea nitrogen|尿液尿素氮"
},
"tlc": {
"t": "總淋巴計數 TLC",
"d": "血中淋巴球總數，大略反映免疫力（營養不良時免疫下降）。",
"f": "受白血球影響：感染、敗血症白血球高；腫瘤、類固醇、免疫抑制劑白血球低，此時 TLC 不能直接反映免疫力。",
"ex": "免疫力評估複雜、檢驗耗時，臨床可用的指標不多。",
"c": "第 1 章 p.78",
"en": "TLC=total lymphocyte count|總淋巴計數;lymphocyte|淋巴球"
},
"dh": {
"t": "延遲性皮膚敏感測試 DH",
"d": "把低劑量抗原打進皮下，看有沒有免疫紅腫反應，評估細胞性免疫。",
"f": "觀察 48 小時：紅腫直徑 ≥5 mm 正常；1.4 mm（疑為 1～4 mm）異常；完全無紅腫＝anergy 無反應。",
"e": "抗原：PPD、SK-SD、毛癬菌、念珠菌、腮腺炎。",
"m": "<b>48 小時、5 毫米</b>。",
"c": "第 1 章 p.79",
"en": "DH=delayed hypersensitivity skin testing|延遲性皮膚敏感測試;anergy|無反應;PPD=purified protein derivative|純化蛋白衍生物"
},
"anergy": {
"t": "無反應 anergy",
"d": "皮膚敏感測試完全沒有紅腫，表示細胞性免疫功能很差，常見於嚴重營養不良。",
"c": "第 1 章 p.79",
"en": "anergy|無反應"
},
"ida": {
"t": "缺鐵性貧血 iron deficiency anemia",
"d": "鐵不足、血紅素做不出來，紅血球變得小而蒼白（低色素小血球型）。",
"f": "小球性貧血最常見的原因。原因：慢性失血（經血過多、腸胃道慢性出血）、攝取或吸收不良（素食、挑食、胃切除）。",
"e": "表 1-16：湯匙狀指甲 → 缺鐵。",
"c": "第 1 章 p.80、81；第 11 章",
"en": "iron deficiency anemia|缺鐵性貧血;hypochromic microcytic anemia|低色素小血球性貧血;MCV=mean corpuscular volume|平均紅血球體積"
},
"mega": {
"t": "巨母紅血球型貧血 megaloblastic anemia",
"d": "維生素 B<sub>12</sub> 或葉酸缺乏，DNA 合成受阻，紅血球母細胞又大又不成熟。",
"f": "MCV 偏高。（補充）",
"m": "B12、葉酸做 DNA：缺了 → 核分裂不了 → 細胞變「巨」。",
"c": "第 1 章 p.80；第 11 章",
"en": "megaloblastic anemia|巨母紅血球性貧血;macrocytic anemia|巨球性貧血;vitamin B12|維生素 B12;folate|葉酸"
},
"hemolytic": {
"t": "溶血性貧血 hemolytic anemia",
"d": "紅血球過早破裂造成的貧血；營養相關的是維生素 E 缺乏（細胞膜抗氧化不足）。",
"c": "第 1 章 p.80",
"en": "hemolytic anemia|溶血性貧血;vitamin E|維生素 E"
},
"thal": {
"t": "地中海型貧血 thalassemia",
"d": "先天遺傳，血紅素的球蛋白鏈合成異常，紅血球體積較小。台灣盛行率約 6～8%。",
"f": "<b>不需要也不可以盲目補鐵</b>，除非同時缺鐵；多餘的鐵會堆積傷害器官。",
"c": "第 1 章 p.81",
"en": "thalassemia|地中海型貧血;globin chain|球蛋白鏈;iron overload|鐵過量"
},
"koilonychia": {
"t": "湯匙狀指甲 koilonychia",
"d": "指甲中間凹下、邊緣翹起，像湯匙，可以盛一滴水。",
"f": "缺鐵的臨床表徵（表 1-16）。",
"c": "第 1 章 p.89",
"en": "koilonychia|匙狀甲;spoon nails|湯匙狀指甲"
},
"cheilosis": {
"t": "口角炎 angular stomatitis",
"d": "嘴角裂開、發紅疼痛。",
"f": "表 1-16：B<sub>2</sub>、B<sub>6</sub>、菸鹼酸、鐵缺乏；投影片圖例是維生素 B<sub>2</sub> 缺乏。",
"c": "第 1 章 p.87",
"en": "angular stomatitis|口角炎;cheilosis|口唇炎;riboflavin|核黃素（維生素 B2）"
},
"recall24": {
"t": "24 小時回憶法 24-hour dietary recall",
"tag": "必背",
"d": "問受訪者前 24 小時（或前一天）吃喝的所有東西。",
"f": "醫院營養諮詢最常用；20 分鐘內完成 ★；不影響飲食；可口頭回答。缺點：靠記憶、一次不能代表平常、需好的訪員、調味料湯汁易漏。",
"m": "<b>回憶 → 靠記憶、不改變飲食</b>。",
"c": "第 1 章 p.96、97",
"en": "24-hour dietary recall|24 小時飲食回憶;recall bias|回憶偏差"
},
"dhist": {
"t": "典型飲食模式 diet history",
"d": "問平日飲食大致內容、喜好、厭惡、禁忌、進餐時間與習慣，時間範圍一週到數年。",
"f": "代表平日飲食；但需要訪視者高度專業的訪談能力，飲食不固定的人難回答。",
"c": "第 1 章 p.98",
"en": "diet history|飲食史;usual intake|平常攝取量"
},
"ffq": {
"t": "食物頻率問卷 FFQ",
"d": "列出食物清單，勾選多久吃一次（頻率 5～9 階）。",
"f": "可自填、約半小時、可大量人口調查、可代表長期攝取、可針對特定營養素。缺點：份量不易記錄、食物列不完整、季節性食物難處理。",
"m": "<b>頻率 → 看長期、看習慣</b>。",
"c": "第 1 章 p.100",
"en": "FFQ=food frequency questionnaire|食物頻率問卷"
},
"frecord": {
"t": "食物日誌 food record",
"d": "受訪者把 3～7 天內吃喝的種類和份量（秤重或目測）、烹調方式與用油記下來。",
"f": "較接近實際攝取、不靠記憶。缺點：需高度讀寫能力與配合度、<b>會影響正常飲食</b>、登錄耗時。",
"e": "MUST 1 分中度風險：記錄飲食日記 3 天觀察。",
"m": "<b>邊吃邊記 → 會改變飲食</b>。",
"c": "第 1 章 p.102",
"en": "food record|食物紀錄;food diary|飲食日記;weighed food record|秤重飲食紀錄"
},
"inventory": {
"t": "食物進出稱重法（食物盤存法）food inventory",
"d": "秤量家庭或團體買進的食物，一段時間後秤剩餘量，再依食量算每人攝取量。",
"f": "適合大量團體平均攝取、可長期監測、不受回答偏差影響。缺點：<b>群體庫存無法得知個人攝取</b>、需單位配合、耗時耗人力。",
"m": "「盤點倉庫」→ 看團體，不看個人。",
"c": "第 1 章 p.105",
"en": "food inventory method|食物盤存法;food account|食物帳"
},
"ncp": {
"t": "營養照護流程 NCP",
"tag": "必背",
"d": "營養師處理病人的標準四步驟：營養評估 → 營養診斷 → 營養介入 → 營養監測與評值，一再循環。",
"f": "照護模式 ＝ 流程 ＋ 兩個支援系統（營養篩選、成果管理系統）。2003 年美國膳食營養學會提出、2008 年更新。",
"m": "<b>評、診、介、監</b>（ADIME 的順序）。",
"c": "第 1 章 p.110～114",
"en": "NCP=Nutrition Care Process|營養照護流程;NCPM=Nutrition Care Process and Model|營養照護流程與模式;Academy of Nutrition and Dietetics|美國營養與膳食學會"
},
"ncpt": {
"t": "營養照護流程術語 NCPT（舊稱 IDNT）",
"d": "把營養師在流程中的行動用標準名詞記錄的術語系統。",
"f": "讓病歷記錄完整、方便營養師與其他專業溝通；已出到第四版，eNCPT 更新至 2020，中文版更新至 2016。",
"c": "第 1 章 p.114",
"en": "NCPT=Nutrition Care Process Terminology|營養照護流程術語;IDNT=International Dietetics and Nutrition Terminology|國際膳食與營養專業術語"
},
"screening": {
"t": "營養篩選 nutrition screening",
"tag": "必背",
"d": "用簡單快速的方法，找出已營養不良或有危險、需要營養師完整評估的病人。",
"f": "住院後 <b>48 小時內</b>完成，營養師或其他團隊成員都可做；無危險者住院 &gt;7 天再篩；&gt;14 天危險性增加需納入流程。",
"m": "篩選像機場安檢（快、找可疑），評估像進一步搜查（仔細、由營養師）。",
"c": "第 1 章 p.115、116",
"en": "nutrition screening|營養篩選;at risk|有危險;not at risk|無危險"
},
"outcome": {
"t": "成果管理系統 outcome management system",
"d": "營養照護模式的支援系統之一，判斷「達到目標或可以終止了嗎？」，並提供品質管理資料。",
"f": "達到 → 終止營養照顧；未達到 → 回到營養評估再循環。",
"c": "第 1 章 p.110、圖 1-3",
"en": "outcome management system|成果管理系統;quality improvement|品質改善"
},
"must": {
"t": "MUST 營養不良通用篩選工具",
"tag": "必背",
"d": "目前最常用於醫院的營養篩檢工具，看 BMI、體重流失、急性疾病三項。",
"f": "BMI &gt;20 為 0、18.5～20 為 1、&lt;18.5 為 2；3～6 個月體重流失 &lt;5% 為 0、5～10% 為 1、&gt;10% 為 2；急性疾病 &gt;5 天無進食 2 分。總分 0 低、1 中、≥2 高。",
"e": "≥2 分：系統主動轉介營養師；醫院每週監測一次。",
"m": "<b>三步驟、每步 0 1 2，兩分就轉介</b>。",
"ex": "表 1-18 寫法和其他頁有出入，見疑義表。",
"c": "第 1 章 p.119～121",
"en": "MUST=Malnutrition Universal Screening Tool|營養不良通用篩檢工具;BAPEN|英國靜脈腸道營養學會"
},
"mna": {
"t": "迷你營養評估 MNA",
"d": "常用於老人的營養評估量表：篩檢 6 題（14 分）＋ 一般評估 12 題（16 分），共 30 分。",
"f": "篩檢（MNA-SF）≥12 正常、≤11 可能營養不良需完成評估；全版 17～23.5 具危險性、&lt;17 營養不良。",
"e": "一般評估問：獨立生活、服 3 種以上藥、褥瘡、幾餐、蛋白質、蔬果、液體、自己進食、自覺健康、上臂圍、小腿圍。",
"m": "<b>14 分看 12、30 分看 17 和 24</b>。",
"c": "第 1 章 p.123、124",
"en": "MNA=Mini Nutritional Assessment|迷你營養評估;MNA-SF=MNA Short Form|簡易版迷你營養評估;calf circumference|小腿圍"
},
"nsi": {
"t": "NSI 營養篩選表（DETERMINE）",
"d": "10 題是非題的檢核表，<b>住民可以自我篩檢</b>。",
"f": "沒錢買食物 4 分、吃不到兩餐 3 分、獨居與 3 種以上處方藥各 1 分、其餘 2 分。0～2 很好（6 個月後再檢）；3～5 注意（3 個月後再評）；≥6 當心（立即找社工）。",
"n": "DETERMINE 是 10 個風險因子英文字首組成的口訣（補充）。",
"c": "第 1 章 p.128",
"en": "NSI=Nutrition Screening Initiative|營養篩檢計畫;DETERMINE checklist|DETERMINE 檢核表"
},
"sga": {
"t": "主觀整體評估 SGA",
"d": "多用於住院病人，結合病歷和身體檢查綜合判斷營養狀況。",
"f": "病歷 5 項：體重變化、飲食攝取變化、腸胃症狀（&gt;2 週）、活動機能、疾病與代謝壓力。身體檢查：皮下脂肪、肌肉耗損、腳踝與薦骨水腫、腹水。",
"m": "評級 <b>A 良好、B 中度或懷疑、C 重度</b>（Detsky 1987）。",
"n": "沒有計分公式，由評估者綜合判斷，所以叫「主觀」。（補充）",
"c": "第 1 章 p.130、131",
"en": "SGA=Subjective Global Assessment|主觀整體評估"
},
"mst": {
"t": "MST 營養不良篩檢工具",
"d": "只問體重和食慾兩題，病人或家屬也能用。",
"f": "體重下降分數（0～4）＋ 食慾分數（0～1）。0～1 低（住院 ≥7 天每週評估）；2～3 中，48～72 小時內照會營養師；4～5 高，24 小時內照會。",
"m": "<b>兩題、五分；中等 48～72、高的 24</b>。",
"ex": "使用理由：簡單、快速、容易執行，能正確預測營養不良危險（Ferguson 1999）。",
"c": "第 1 章 p.132",
"en": "MST=Malnutrition Screening Tool|營養不良篩檢工具"
},
"na": {
"t": "營養評估 nutrition assessment",
"d": "營養照護流程第一步：有系統地取得、證實和解讀資料，以確認營養相關問題。",
"f": "收集 5 類資料：食物／營養相關史、體位測量、生化及醫療檢查、營養相關理學檢查、個案史。是持續、動態的過程。",
"c": "第 1 章 p.142、143",
"en": "nutrition assessment|營養評估;nutrition-focused physical findings|營養相關理學檢查"
},
"nd": {
"t": "營養診斷 nutrition diagnosis",
"d": "營養師可以處理的「營養問題」（不是醫師的疾病診斷），用 PES 陳述。",
"c": "第 1 章 p.149、152",
"en": "nutrition diagnosis|營養診斷;medical diagnosis|醫療診斷"
},
"pes": {
"t": "PES 陳述",
"tag": "必背",
"d": "營養診斷的寫法：P 問題（Problem）＋ E 病因（Etiology）＋ S 徵候／症狀（Signs &amp; Symptoms）。",
"f": "E 是介入的重點；S 是問題存在的證據，也是監測與評值的指標。沒有症狀時可以只寫 PE。",
"e": "過度熱量攝取（P），與過度攝取含糖飲料有關（E），導致體重過重（S）。",
"m": "寫的時候 P → E → S；想的時候倒著來 <b>S → E → P</b>。",
"c": "第 1 章 p.149、152、194",
"en": "PES statement|PES 陳述;problem|問題;etiology|病因;signs and symptoms|徵候與症狀"
},
"ni": {
"t": "營養介入 nutrition intervention",
"d": "針對病因（E）擬定與執行的處置。",
"f": "四範圍：ND 食物與營養素給予、E 營養教育、C 營養諮詢、RC 營養團隊協調。",
"c": "第 1 章 p.168",
"en": "nutrition intervention|營養介入;ND=food and/or nutrient delivery|食物與營養素給予;nutrition education|營養教育;nutrition counseling|營養諮詢;coordination of nutrition care|營養照護協調"
},
"nme": {
"t": "營養監測與評值 nutrition monitoring and evaluation",
"d": "追蹤介入效果，看是否達到目標，並依結果修正計畫。",
"f": "通常看 PES 中的 S（症狀、徵候）有沒有改善。",
"c": "第 1 章 p.114、196",
"en": "nutrition monitoring and evaluation|營養監測與評值"
},
"soap": {
"t": "SOAP 記錄",
"d": "S 主觀、O 客觀、A 評估、P 計畫（有時加 E 評值）的病歷格式。",
"f": "S：飲食史、平時體重、活動、社經；O：Ht、Wt、IBW、BMI、TSF、Age、生化、診斷、Diet order、藥物；A：生化評估、飲食計算、攝食與知識評估；P：治療目標、飲食建議與計畫、出院計畫。",
"m": "<b>S 我覺得、O 有數字就是、A 經過計算、P 我計畫要</b>。",
"c": "第 1 章 p.185、186",
"en": "SOAP=Subjective, Objective, Assessment, Plan|主觀、客觀、評估、計畫"
},
"adime": {
"t": "ADIME 記錄",
"tag": "必背",
"d": "依營養照護流程寫的記錄：Assessment、Diagnosis、Intervention、Monitoring &amp; Evaluation。",
"f": "<b>以問題為導向</b>。A 對應 SOAP 的 S＋O；D 用 PES（類似 SOAP 的 A）；I 和 M&amp;E 對應 SOAP 的 P。",
"m": "蒐集資訊 → 確認問題 → 採取行動 → 檢視成效。",
"c": "第 1 章 p.194～198",
"en": "ADIME=Assessment, Diagnosis, Intervention, Monitoring and Evaluation|評估、診斷、介入、監測與評值"
},
"ier": {
"t": "IER 記錄",
"d": "Intervention 介入、Evaluation 評估、Revise/Response 修正／反應。<b>以成果為導向</b>，用於後續追蹤。",
"f": "介入由主要問題逐項寫、和前次計畫相符；評估接受度、執行度、困難；這次的修正就是下次的介入。",
"c": "第 1 章 p.188、189",
"en": "IER=Intervention, Evaluation, Revise/Response|介入、評估、修正／反應"
},
"dar": {
"t": "Focus/DAR 記錄",
"d": "以焦點詞句開頭：Focus → Data 資料 → Action 行動 → Response 反應。<b>以成果為導向</b>。",
"f": "焦點詞句比營養診斷範圍寬、用簡單詞句（如營養不良、進食超過 3 天、吞嚥困難）；反應可挪到下次記錄最前面。",
"c": "第 1 章 p.190、191",
"en": "Focus/DAR=Focus, Data, Action, Response|焦點、資料、行動、反應;focus labels|焦點詞句"
},
"subj": {
"t": "主觀資料 subjective data",
"d": "病患或家屬自己說的資料：飲食習慣、牙口問題、家庭製備方式、社經文化、活動度等。",
"m": "「我覺得」→ S。",
"c": "第 1 章 p.197",
"en": "subjective data|主觀資料"
},
"obj": {
"t": "客觀資料 objective data",
"d": "事實、可以重複得到的觀察資料：臨床檢查測量結果、醫療處置、藥物使用、年齡。",
"m": "「有數字就是」→ O。",
"c": "第 1 章 p.197",
"en": "objective data|客觀資料"
},
"oha": {
"t": "口服降血糖藥 OHA",
"d": "SOAP 的 O 欄列的相關藥物之一，用於糖尿病。（補充）",
"c": "第 1 章 p.185",
"en": "OHA=oral hypoglycemic agent|口服降血糖藥"
},
"en": {
"t": "腸道營養 enteral nutrition",
"tag": "必背",
"d": "經由腸胃道給營養，包括口服補充和管灌（鼻胃管、造瘻管等）。",
"f": "比靜脈營養危險性小，還能提供靜脈營養缺少的好處；能用腸道就用腸道。",
"e": "維持腸黏膜完整、減少細菌移位、比較便宜。（補充）",
"c": "第 2 章 p.10",
"en": "enteral nutrition|腸道營養;tube feeding|管灌;EN|腸道營養"
},
"pn": {
"t": "靜脈營養 parenteral nutrition",
"d": "營養液直接打進靜脈，不經過腸胃道。",
"f": "1970～80 年代曾一度過度使用；目前腸胃道不能用時才考慮。投影片沒有整理 2.3 節。",
"c": "第 2 章 p.10",
"en": "parenteral nutrition|靜脈營養;TPN=total parenteral nutrition|全靜脈營養;central venous catheter|中央靜脈導管"
},
"seldinger": {
"t": "Seldinger 技術（1953）",
"d": "用導引鋼絲置放中央靜脈導管的方法，後來成為標準方法。",
"f": "讓從靜脈輸入<b>高濃度營養品</b>的想法成真。（補充：高濃度溶液要走血流大的中央靜脈，否則會傷害周邊靜脈。）",
"c": "第 2 章 p.10",
"en": "Seldinger technique|Seldinger 置管技術;central venous catheterization|中央靜脈置管"
},
"bowelsound": {
"t": "腸音與排氣",
"d": "傳統上用來判斷術後能不能開始腸道營養的依據，代表大腸開始蠕動。",
"f": "但小腸才是營養主要吸收部位，比大腸更早蠕動（術後數小時內），所以不必等腸音、排氣才灌食。",
"c": "第 2 章 p.10",
"en": "bowel sounds|腸音;flatus|排氣;postoperative ileus|術後腸阻塞"
},
"smallbowel": {
"t": "小腸灌食 small bowel feeding",
"d": "管尖放在十二指腸或空腸的灌食。",
"f": "Abbott 與 Rawson（1939）：灌食需要小腸蠕動，此時胃引流同時小腸灌食。★ 腸胃功能不佳而用靜脈營養者，建議改小腸灌食。",
"c": "第 2 章 p.10",
"en": "small bowel feeding|小腸灌食;post-pyloric feeding|幽門後灌食;gastric decompression|胃引流"
},
"gastrostomy": {
"t": "胃造瘻 gastrostomy",
"d": "從腹壁開口直接把管子放進胃。可手術、內視鏡（PEG）或放射線方式放置。",
"f": "適合長期灌食；鼻咽癌等無法從鼻放管者可用手術方式。",
"c": "第 2 章 p.22",
"en": "gastrostomy|胃造瘻;PEG=percutaneous endoscopic gastrostomy|經皮內視鏡胃造瘻"
},
"jejunostomy": {
"t": "空腸造瘻 jejunostomy",
"d": "從腹壁開口直接把管子放進空腸。",
"f": "Witzel、needle-catheter 空腸造瘻：短期、術後早期灌食同時胃引流；缺點管徑小、易移位、不是所有配方都能灌。和鼻空腸、PEJ 一樣可<b>降低吸入性肺炎</b>。",
"c": "第 2 章 p.22",
"en": "jejunostomy|空腸造瘻;needle-catheter jejunostomy|細針導管空腸造瘻;PEJ=percutaneous endoscopic jejunostomy|經皮內視鏡空腸造瘻"
},
"aspiration": {
"t": "吸入性肺炎 aspiration pneumonia",
"d": "胃內容物或口水嗆進氣管、肺部造成的肺炎。",
"f": "管灌時把管尖放到空腸可越過胃，降低逆流和吸入風險。（補充）",
"c": "第 2 章 p.22",
"en": "aspiration pneumonia|吸入性肺炎;reflux|逆流"
},
"ngt": {
"t": "鼻胃管 nasogastric tube",
"d": "從鼻子經食道放到胃的管子，最常見的短期灌食路徑。（圖 2-3）",
"c": "第 2 章 p.22",
"en": "NG tube=nasogastric tube|鼻胃管;nasoduodenal tube|鼻十二指腸管;nasojejunal tube|鼻空腸管"
},
"polymeric": {
"t": "聚合配方 polymeric formula",
"tag": "必背",
"d": "含完整三大營養素的商業配方，給消化吸收正常的人，管灌或口飲都可以，可取代正餐。",
"f": "1～1.2 kcal/mL，滲透壓約 300～500 mOsm/kg；多不含乳糖。優點方便、衛生、濃度均勻、低滲透壓；缺點價錢高、低渣。",
"e": "蛋白質：酪蛋白、黃豆、乳清；醣類：麥芽糊精、葡萄糖聚合物、蔗糖；脂肪：黃豆油、玉米油、紅花籽油、MCT。",
"m": "<b>聚合＝完整的一餐</b>。",
"c": "第 2 章 p.26",
"en": "polymeric formula|聚合配方;standard formula|標準配方;lactose-free|不含乳糖"
},
"elemental": {
"t": "單體（元素）配方 monomeric / elemental formula",
"tag": "必背",
"d": "營養素已經水解成可直接吸收的形式，給腸胃道功能受損的人。",
"f": "蛋白質為胜肽與胺基酸（12～20%）、醣類為修飾澱粉或麥芽糊精（60～70%）、脂肪以 MCT 為主加少量 LCT（12～20%）。滲透壓 500～600 mOsm/kg，不含乳糖，較貴。",
"e": "開刀前要把糞便量減到最低時使用；避免刺激胰液、膽汁、小腸消化液。",
"m": "切得愈碎 → 顆粒愈多 → 滲透壓愈高。",
"c": "第 2 章 p.28",
"en": "elemental formula|元素配方;monomeric formula|單體配方;peptide-based formula|胜肽配方;hydrolyzed protein|水解蛋白"
},
"modular": {
"t": "單素配方 modular formula",
"d": "只提供醣類、蛋白質或脂肪其中一種營養素的商業配方。",
"f": "和其他配方組合，製作特殊配方以增加營養。",
"e": "一般配方加蛋白質粉 → 高蛋白配方。（補充）",
"c": "第 2 章 p.32",
"en": "modular formula|單素配方;protein module|蛋白質模組"
},
"special": {
"t": "特殊疾病配方 disease-specific formula",
"d": "依疾病調整成分的配方：腎病、肝病、心肺病、代謝壓力、免疫不全、葡萄糖不耐等。",
"f": "效果仍有爭議；部分滲透壓很高、價格昂貴，要評估成本效益。",
"e": "肝病：支鏈胺基酸；肺病、葡萄糖不耐：低醣高脂；免疫缺損：麩胺酸、精胺酸、ω-3、核糖核酸。",
"c": "第 2 章 p.32、35",
"en": "disease-specific formula|疾病特殊配方;immune-enhancing formula|免疫強化配方"
},
"mct": {
"t": "中鏈三酸甘油酯 MCT",
"d": "碳數約 6～12 的脂肪，不需膽汁和胰脂解酶就能吸收，直接經門靜脈到肝。",
"f": "適合消化吸收不良者；但<b>不含必需脂肪酸</b>，所以單體配方還要加少量 LCT。（原理為補充）",
"c": "第 2 章 p.26、28",
"en": "MCT=medium-chain triglyceride|中鏈三酸甘油酯;portal vein|門靜脈"
},
"lct": {
"t": "長鏈三酸甘油酯 LCT",
"d": "一般植物油、動物油裡的脂肪（碳數 14 以上），含必需脂肪酸，需要膽汁與胰脂解酶消化，經淋巴吸收。（補充）",
"c": "第 2 章 p.28",
"en": "LCT=long-chain triglyceride|長鏈三酸甘油酯;essential fatty acids|必需脂肪酸"
},
"osm": {
"t": "滲透壓 osmolality",
"d": "溶液中溶質顆粒的數目（mOsm/kg）；顆粒愈多，滲透壓愈高。",
"f": "聚合 300～500、單體 500～600 mOsm/kg；配方濃度愈高，滲透壓也愈高。",
"e": "高滲透壓配方灌太快，會把水拉進腸道造成腹瀉。（補充）",
"c": "第 2 章 p.26、28",
"en": "osmolality|重量滲透壓濃度;mOsm/kg|毫滲透莫耳／公斤;osmotic diarrhea|滲透性腹瀉"
},
"kcalml": {
"t": "配方熱量密度 kcal/mL",
"d": "每毫升配方提供幾大卡。",
"f": "大部分 1.0 kcal/mL；心肺、腎、肝病需限水時用 1.5～2.0 kcal/mL。",
"m": "<b>要限水 → 濃一點</b>。",
"c": "第 2 章 p.32",
"en": "caloric density|熱量密度;fluid restriction|限水"
},
"bcaa": {
"t": "支鏈胺基酸 BCAA",
"d": "白胺酸、異白胺酸、纈胺酸；主要在肌肉代謝，不太依賴肝臟。",
"f": "肝病特殊配方富含支鏈胺基酸。（原理為補充）",
"c": "第 2 章 p.35；第 5 章",
"en": "BCAA=branched-chain amino acids|支鏈胺基酸;leucine|白胺酸;isoleucine|異白胺酸;valine|纈胺酸"
},
"maltodextrin": {
"t": "麥芽糊精 maltodextrin",
"d": "澱粉部分水解成的短鏈葡萄糖聚合物，易消化，是配方常用的醣類來源。",
"c": "第 2 章 p.26、28",
"en": "maltodextrin|麥芽糊精;glucose polymer|葡萄糖聚合物"
},
"ibw": {
"t": "理想體重 IBW",
"tag": "必背",
"d": "依身高算出的建議體重。台灣常用：身高（公尺）² × 22，範圍上下 10%。",
"f": "%IBW ＝ 現在體重 ÷ IBW × 100%；用來估熱量、判斷胖瘦。",
"e": "160 公分 → 1.6² × 22 ≈ 56.3 公斤（50.7～62）。",
"m": "<b>身高平方乘 22</b>（22 就是正常 BMI 的中間值）。",
"c": "第 1 章（網路補充）",
"en": "IBW=ideal body weight|理想體重;%IBW|理想體重百分比"
},
"ubw": {
"t": "平常體重 UBW 與體重減輕 %",
"d": "和自己生病前的體重比，比和理想體重比更能看出最近的營養變化。",
"f": "體重減輕 % ＝（平常 － 現在）÷ 平常 × 100%。非刻意減輕：1 週 2%、1 個月 5%、3 個月 7.5%、6 個月 10% 為有意義。",
"m": "<b>1、5、7.5、10</b> 對 1 週、1 月、3 月、6 月。",
"ex": "國考 100：1 個月減 5% 屬嚴重減輕。",
"c": "第 1 章（網路補充）",
"en": "UBW=usual body weight|平常體重;unintentional weight loss|非刻意體重減輕"
},
"calf": {
"t": "小腿圍與 SARC-F（AWGS 2019）",
"d": "亞洲肌少症工作小組 2019 建議的肌少症篩檢：小腿圍男 &lt;34、女 &lt;33 公分，或 SARC-F 問卷 ≥4 分。",
"f": "確診再看握力（男 &lt;28、女 &lt;18 公斤）、肌肉量（DXA 男 &lt;7.0、女 &lt;5.4 kg/m²；BIA 女 &lt;5.7）、步速。小腿圍也是 MNA 第 18 題。",
"ex": "國考 114：AWGS 2019 基層篩檢用 SARC-F。",
"c": "第 1 章（網路補充）",
"en": "AWGS=Asian Working Group for Sarcopenia|亞洲肌少症工作小組;calf circumference|小腿圍;handgrip strength|握力;SARC-F|肌少症篩檢問卷"
},
"glim": {
"t": "GLIM 營養不良診斷標準（2019）",
"tag": "必背",
"d": "全球通用的營養不良診斷：先篩檢，再看 3 個表型 ＋ 2 個病因，各至少 1 項。",
"f": "表型：體重減輕（6 個月 &gt;5% 或超過 6 個月 &gt;10%）、低 BMI（亞洲 &lt;70 歲 &lt;18.5、≥70 歲 &lt;20）、肌肉量少。病因：攝取 ≤50% 超過 1 週或減少超過 2 週、發炎或疾病負擔。",
"m": "<b>3 表型 ＋ 2 病因，各挑 1</b>。",
"c": "第 1 章（網路補充）",
"en": "GLIM=Global Leadership Initiative on Malnutrition|全球營養不良領導倡議;phenotypic criteria|表型標準;etiologic criteria|病因標準"
},
"nrs": {
"t": "NRS-2002 與 NUTRIC",
"d": "ASPEN／SCCM 2016 重症指引建議的營養風險工具，同時看營養狀況和疾病嚴重度。",
"f": "低風險：NRS-2002 ≤3 或 NUTRIC ≤5；高風險：NRS-2002 ≥5 或 NUTRIC ≥5。高風險者 24～48 小時內盡快達目標並監測再餵食。",
"ex": "國考 111。",
"c": "第 1 章（網路補充）",
"en": "NRS-2002=Nutritional Risk Screening 2002|營養風險篩檢 2002;NUTRIC=Nutrition Risk in the Critically ill|重症營養風險評分"
},
"hospdiet": {
"t": "醫院常規飲食",
"d": "依質地分：普通、軟質、半流質、全流質、清流質。",
"f": "清流質：透明幾乎無渣（米湯、清湯），營養不足只能短期；全流質：室溫為液體（牛奶、濃湯）；軟質：好咀嚼好消化。",
"c": "第 1 章（補充）",
"en": "regular diet|普通飲食;soft diet|軟質飲食;full liquid diet|全流質飲食;clear liquid diet|清流質飲食"
},
"cqi": {
"t": "持續品質改善 CQI",
"d": "收集照護成果資料、和目標比較、找出流程問題並改善的循環，是成果管理系統的核心。",
"c": "第 1 章（補充）",
"en": "CQI=continuous quality improvement|持續品質改善;outcome indicators|成果指標"
},
"bolus": {
"t": "批式灌食 bolus feeding",
"d": "用灌食空針分次灌，每 3～4 小時一次，像正常吃飯。",
"f": "適合胃排空好、管在胃的人；吸入風險較高。",
"c": "第 2 章（網路補充）",
"en": "bolus feeding|批式灌食"
},
"intermittent": {
"t": "間歇灌食 intermittent feeding",
"d": "用灌食袋靠重力滴入，每次 20～60 分鐘，一天 4～6 次。",
"c": "第 2 章（網路補充）",
"en": "intermittent feeding|間歇灌食;gravity feeding|重力灌食"
},
"continuous": {
"t": "連續灌食 continuous feeding",
"d": "用幫浦 24 小時慢慢灌，從 10～50 mL/hr 開始，每 8～24 小時加 20～40 mL/hr。",
"f": "空腸灌食一定要用；重症、吸入高風險、不耐批式者適用。",
"c": "第 2 章（網路補充）",
"en": "continuous feeding|連續灌食;feeding pump|灌食幫浦"
},
"cyclic": {
"t": "循環灌食 cyclic feeding",
"d": "每天只在一段時間連續灌（常在夜間），其餘時間可以活動或經口進食。",
"ex": "國考 112：每天要復健的中風病人改 cyclic feeding。",
"c": "第 2 章（網路補充）",
"en": "cyclic feeding|循環灌食"
},
"grv": {
"t": "胃殘餘量 GRV",
"d": "灌食前反抽胃裡剩下的量，判斷胃排空。",
"f": "國內傳統：&gt;100 mL 或 &gt; 上次量一半暫停。ASPEN／SCCM 2016：不常規使用；&lt;500 mL 且無其他不耐受不要停灌。",
"ex": "國考 110：檢查 GRV 不是降低吸入的最佳方法。",
"c": "第 2 章（網路補充）",
"en": "GRV=gastric residual volume|胃殘餘量"
},
"refeed": {
"t": "再餵食症候群 refeeding syndrome",
"tag": "必背",
"d": "長期吃不夠後一下子給太多營養，血磷、鉀、鎂驟降，加上 B<sub>1</sub> 缺乏，可能心律不整、心衰竭甚至死亡。",
"f": "ASPEN 2020：開始給熱量 5 天內電解質降 10～20% 輕、20～30% 中、&gt;30% 或器官異常為重度。高風險（NICE）：BMI &lt;16、3～6 月減重 &gt;15%、&gt;10 天幾乎沒吃、餵食前電解質已低。",
"e": "預防：先補 B<sub>1</sub>，低熱量起步，前幾天每天驗磷、鉀、鎂。",
"m": "<b>磷鉀鎂掉、B1 不夠</b>。",
"ex": "國考 110、112。",
"c": "第 2 章（網路補充）",
"en": "refeeding syndrome|再餵食症候群;hypophosphatemia|低磷血症;thiamine|硫胺（維生素 B1）"
},
"ppn": {
"t": "周邊靜脈營養 PPN",
"d": "從周邊靜脈短期給的靜脈營養，只補一部分需要量。",
"f": "滲透壓 ≤ 800～900 mOsm，太高會靜脈炎；短期（約 1～2 週內）。",
"c": "第 2 章（網路補充）",
"en": "PPN=peripheral parenteral nutrition|周邊靜脈營養;phlebitis|靜脈炎"
},
"tpn": {
"t": "全靜脈營養 TPN",
"tag": "必背",
"d": "從中央靜脈（上腔靜脈）給足全部營養的靜脈營養，溶液可高達約 2000 mOsm/L。",
"f": "用於腸道長期不能用（約 &gt; 7 天）。葡萄糖 3.4 kcal/g、≤5 mg/kg/min；胺基酸 4 kcal/g；脂肪 10% 1.1、20% 2.0 kcal/mL。",
"e": "最常見併發症是導管感染；驟停會反彈性低血糖；長期會膽汁鬱積。",
"c": "第 2 章（網路補充）",
"en": "TPN=total parenteral nutrition|全靜脈營養;central venous catheter|中央靜脈導管;catheter-related sepsis|導管相關敗血症"
},
"lipidem": {
"t": "脂肪乳劑 lipid emulsion",
"d": "靜脈營養的脂肪來源，提供熱量和必需脂肪酸。",
"f": "10% 1.1 kcal/mL、20% 2.0 kcal/mL；必需脂肪酸至少約 2～4% 熱量；TG &gt; 400 mg/dL 停用；大豆油 LCT 較促發炎，重症用混合乳劑。",
"ex": "國考 100、108。",
"c": "第 2 章（網路補充）",
"en": "lipid emulsion|脂肪乳劑;soybean oil|大豆油;fish oil|魚油"
},
"efad": {
"t": "必需脂肪酸缺乏 EFAD",
"d": "長期 TPN 不給脂肪時會發生：皮膚乾燥脫皮、紅斑性皮膚炎、掉髮、傷口癒合差。",
"c": "第 2 章（網路補充）",
"en": "EFAD=essential fatty acid deficiency|必需脂肪酸缺乏"
},
"transition": {
"t": "轉換餵食 transitional feeding",
"d": "從靜脈營養轉到腸道或經口，或從管灌轉到經口的過程，要逐步增加新途徑、逐步減少舊途徑。",
"f": "ASPEN 2009：腸道給到目標熱量 60% 以上再停 PN（國考 114 的選項沒有 60%，課本數字待確認）。停 PN 前先減速，避免低血糖。",
"c": "第 2 章（網路補充）",
"en": "transitional feeding|轉換餵食;weaning|脫離"
},
"gjtube": {
"t": "胃空腸雙腔管 gastrojejunal dual tube",
"d": "一條管子有兩個腔：一個在胃引流，一個在空腸灌食，讓術後早期就能腸道營養。",
"ex": "國考 112。",
"c": "第 2 章（網路補充）",
"en": "gastrojejunal tube|胃空腸管"
},
"ffm": {
"t": "去脂質量 fat-free mass, FFM",
"d": "體重扣掉全部脂質後剩下的部分：水、蛋白質、礦物質、肝醣。",
"f": "和瘦體組織（LBM）接近但不同：LBM 還含少量必需脂質。FFM 含水約 73%。",
"c": "第 3 章 3.1",
"en": "fat-free mass|去脂質量;fat mass|脂肪質量"
},
"siri": {
"t": "水中秤重與 Siri 公式 hydrodensitometry",
"d": "在空氣和水中各秤一次體重，算出身體密度，再換成體脂肪百分比。",
"f": "Siri：體脂 % ＝ 495 ÷ 身體密度 − 450。脂肪密度約 0.9、去脂組織約 1.1 g/mL。",
"e": "過去的黃金標準，但老人病人難以完全沉入水中。",
"c": "第 3 章 3.1",
"en": "hydrodensitometry|水中秤重;underwater weighing|水中秤重"
},
"fourcomp": {
"t": "人體組成四分法 four-compartment model",
"d": "把身體分成水、蛋白質、脂肪、礦物質四種成分。",
"f": "二分法只分脂肪和去脂；四分法把去脂再拆開，老人、兒童、水腫者也算得準。",
"c": "第 3 章 3.1（課本分法待確認）",
"en": "four-compartment model|四成分模型"
},
"android": {
"t": "蘋果型與西洋梨型 android／gynoid obesity",
"tag": "必背",
"d": "蘋果型（男性型）脂肪集中在腹部；西洋梨型（女性型）集中在臀部大腿。",
"f": "蘋果型內臟脂肪多，和胰島素阻抗、糖尿病、心血管疾病關係最密切。",
"m": "蘋果長在<b>肚子</b>，危險比較大。",
"c": "第 3 章 3.1",
"en": "android|男性型;gynoid|女性型"
},
"somatotype": {
"t": "體型分類 somatotype",
"d": "Sheldon 把體型分成內胚型（圓胖）、中胚型（肌肉）、外胚型（瘦長）。",
"c": "第 3 章 3.1（課本分法待確認）",
"en": "endomorph|內胚型;mesomorph|中胚型;ectomorph|外胚型"
},
"hyperplasia": {
"t": "脂肪細胞增生與肥大 hyperplasia／hypertrophy",
"tag": "必背",
"d": "增生是脂肪細胞數目變多；肥大是每個細胞裝更多油、體積變大。",
"f": "增生期：懷孕後期、嬰兒期、青春期（所有兒童都會）；成人以肥大為主。減重只縮小體積，數目不減。",
"e": "兒童期肥胖多為增生型，長大後較難瘦。",
"ex": "國考 112、113。",
"c": "第 3 章 3.2",
"en": "hyperplasia|增生;hypertrophy|肥大"
},
"bat": {
"t": "棕色脂肪 brown adipose tissue",
"d": "粒線體很多、含多個小油滴的脂肪，專門產熱。",
"f": "粒線體上的 UCP1 讓能量變成熱而不是 ATP；新生兒較多。白色脂肪才是儲存能量。",
"ex": "國考 109：「提供新生兒產熱」不是白色脂肪的功能。",
"c": "第 3 章 3.2",
"en": "brown adipose tissue|棕色脂肪;white adipose tissue|白色脂肪;UCP1|解偶聯蛋白"
},
"leptin": {
"t": "瘦體素 leptin",
"d": "脂肪細胞分泌的激素，告訴下視丘「存糧夠了」。",
"f": "抑制食慾、增加消耗；脂肪越多越高，肥胖者有瘦體素阻抗。減重後下降，使食慾上升。",
"c": "第 3 章 3.2",
"en": "leptin|瘦體素;leptin resistance|瘦體素阻抗"
},
"ghrelin": {
"t": "飢餓素 ghrelin",
"d": "胃在空腹時分泌、促進食慾的激素。",
"f": "已知唯一由周邊分泌、會促進食慾的激素；睡眠不足時升高，胃袖狀切除後減少。",
"c": "第 3 章 3.2",
"en": "ghrelin|飢餓素"
},
"adiponectin": {
"t": "脂締素 adiponectin",
"d": "脂肪細胞分泌、增加胰島素敏感性和抗發炎的激素。",
"f": "和其他脂肪激素相反，肥胖時反而下降。",
"c": "第 3 章 3.2",
"en": "adiponectin|脂締素"
},
"hypothal": {
"t": "下視丘攝食控制 hypothalamus",
"d": "大腦整合飢餓與飽足訊號的中樞。",
"f": "外側下視丘＝攝食中樞（破壞會厭食）；腹內側＝飽食中樞（破壞會肥胖）。弓狀核 NPY／AgRP 促進、POMC 抑制食慾。",
"c": "第 3 章 3.2",
"en": "hypothalamus|下視丘;arcuate nucleus|弓狀核"
},
"metsyn": {
"t": "代謝症候群 metabolic syndrome",
"d": "腹部肥胖、血壓、血糖、三酸甘油酯、HDL 五項中有 3 項以上異常。",
"f": "國內：腰圍男 ≥ 90、女 ≥ 80；血壓 ≥ 130／85；空腹血糖 ≥ 100；TG ≥ 150；HDL 男 &lt; 40、女 &lt; 50。",
"c": "第 3 章 3.3；第 4、6 章",
"en": "metabolic syndrome|代謝症候群"
},
"vlcd": {
"t": "極低熱量飲食 very-low-calorie diet, VLCD",
"tag": "必背",
"d": "每天約 400～800 大卡、蛋白質 50～100 公克的飲食，用固體食物或液體飲料提供。",
"f": "減重速度約一般均衡飲食的 3 倍；能降低心血管危險因子。危險：瘦肉組織快速流失、膽囊鬱積 → 10～25% 發生膽結石、肝醣和鉀耗盡 → 無力抽筋、容易復胖。",
"e": "要在醫院由醫療人員監督、不超過 16 週，之後約 2 週慢慢恢復均衡飲食。",
"m": "每天約 10 g 脂肪是膽囊收縮的臨界值。",
"c": "第 3 章 3.3（課本 3-13～3-14）",
"en": "very-low-calorie diet|極低熱量飲食;low-calorie diet|低熱量飲食"
},
"southbeach": {
"t": "南灘飲食 South Beach Diet",
"d": "醣類約 40%、脂肪 30%、蛋白質 30%，選低 GI 醣類和好的脂肪。",
"ex": "國考 110。區域飲食（Zone）也是 40／30／30。",
"c": "第 3 章 3.3",
"en": "South Beach Diet|南灘飲食;Zone diet|區域飲食"
},
"keto": {
"t": "生酮飲食 ketogenic diet",
"d": "高脂肪、高蛋白、極低醣，讓身體產生酮體；課本歸為更極端的高蛋白減重飲食。",
"f": "初期每天醣類 &lt; 50 g，逐漸增加到 100 g，或以尿液酮體為指標。長期（1～2 年）只比低脂飲食多減 1～2 公斤。",
"e": "最常見併發症：尿路結石、高尿鈣症；另有疲憊、脫水、酸血症、便秘、口臭等。",
"c": "第 3 章 3.3（課本 3-12～3-13）",
"en": "ketogenic diet|生酮飲食;Atkins diet|阿金飲食"
},
"selfmon": {
"t": "自我監測 self-monitoring",
"d": "記錄吃了什麼、多少、時間、地點、心情，並定期量體重。",
"f": "行為治療的基礎。",
"ex": "國考 112：記錄飲食是自我監測，不是刺激控制。",
"c": "第 3 章 3.3",
"en": "self-monitoring|自我監測"
},
"stimctrl": {
"t": "刺激控制 stimulus control",
"tag": "必背",
"d": "改變引發進食的環境線索。",
"f": "只在餐桌吃、不邊看電視邊吃、家裡不囤零食、用小碗盤、吃飽再採買。",
"c": "第 3 章 3.3",
"en": "stimulus control|刺激控制;cognitive restructuring|認知重建"
},
"orlistat": {
"t": "羅鮮子 orlistat",
"d": "胰脂解酶抑制劑，讓部分飲食脂肪不被吸收。",
"f": "一天三次隨餐 120 mg；飲食脂肪 &lt; 30%；會減少維生素 A、D、E、K 吸收，補充品要間隔 2 小時以上。",
"e": "副作用：油便、便意急、脹氣。",
"c": "第 3 章 3.3",
"en": "orlistat|羅鮮子;lipase inhibitor|脂解酶抑制劑"
},
"glp1": {
"t": "GLP-1 受體促效劑 GLP-1 receptor agonist",
"d": "模仿腸道激素 GLP-1，抑制食慾、延緩胃排空的減重針劑。",
"f": "善纖達（liraglutide，每日）、週纖達（semaglutide，每週）；猛健樂（tirzepatide）是 GIP／GLP-1 雙重促效劑。國內都自費。",
"c": "第 3 章 3.3；第 6 章",
"en": "liraglutide|善纖達;semaglutide|週纖達;tirzepatide|猛健樂"
},
"bariatric": {
"t": "減重手術 bariatric surgery",
"d": "用手術縮小胃或改道腸胃，讓吃得少或吸收少。",
"f": "健保：BMI ≥ 37.5，或 ≥ 32.5 合併高危險併發症。胃袖狀切除＝限制型；胃繞道＝限制＋吸收不良。",
"e": "術後終身補充綜合維生素，注意 B<sub>12</sub>、鐵、鈣、維生素 D、B<sub>1</sub>。",
"c": "第 3 章 3.3",
"en": "sleeve gastrectomy|胃袖狀切除;Roux-en-Y gastric bypass|胃繞道"
},
"plateau": {
"t": "減重停滯期 plateau",
"d": "減重一段時間後體重不再下降。",
"f": "瘦體組織減少、T3 與交感神經下降（適應性產熱）、瘦體素下降食慾上升；早期掉的是肝醣和水。",
"ex": "國考 92 申論。",
"c": "第 3 章 3.3",
"en": "plateau effect|停滯期;adaptive thermogenesis|適應性產熱;weight cycling|體重循環"
},
"underweight": {
"t": "體重不足 underweight",
"d": "BMI &lt; 18.5。",
"f": "先找原因（攝取不足、吸收不良、消耗增加）；每天多約 500 大卡、少量多餐、阻力運動。",
"c": "第 3 章 3.4",
"en": "underweight|體重不足"
},
"an": {
"t": "神經性厭食症 anorexia nervosa",
"tag": "必背",
"d": "極度限制攝取，體重顯著過低，強烈害怕變胖、體像扭曲。",
"f": "分限制型、暴食／清除型；徵象：胎毛、心搏過緩、低 T3、骨鬆、肌肉萎縮、高胡蘿蔔素血症。營養：先補 B<sub>1</sub>、監測磷鉀鎂、蛋白質 15～20%、常缺鋅。",
"c": "第 3 章 3.5",
"en": "anorexia nervosa|神經性厭食症"
},
"bn": {
"t": "神經性暴食症 bulimia nervosa",
"tag": "必背",
"d": "反覆暴食，之後用催吐、瀉劑、禁食或過度運動來代償；體重多正常。",
"f": "每週至少 1 次、持續 3 個月。徵象：牙釉質侵蝕、Russell 徵象、腮腺腫大、低血鉀。營養：規律進食、避免低熱量節食。",
"c": "第 3 章 3.5",
"en": "bulimia nervosa|神經性暴食症;purging|清除行為"
},
"bed": {
"t": "嗜食症 binge-eating disorder",
"d": "反覆暴食但沒有催吐、瀉劑等代償行為。",
"f": "每週至少 1 次、持續 3 個月；常合併肥胖；認知行為治療為主。",
"c": "第 3 章 3.5",
"en": "binge-eating disorder|嗜食症;binge eating|暴食"
},
"russell": {
"t": "Russell 徵象 Russell's sign",
"d": "手背指節上的繭或傷痕，來自用手指催吐時被牙齒磨到。",
"f": "暴食症或暴食清除型厭食症的線索。",
"c": "第 3 章 3.5",
"en": "Russell's sign|Russell 徵象"
},
"lanugo": {
"t": "胎毛樣毛髮 lanugo",
"d": "厭食症病人身上長出的細軟絨毛。",
"f": "身體在極度消瘦時保溫的反應，屬厭食症徵象。",
"c": "第 3 章 3.5",
"en": "lanugo|胎毛"
},
"carotenemia": {
"t": "高胡蘿蔔素血症 hypercarotenemia",
"d": "血中類胡蘿蔔素升高，皮膚（尤其手掌腳掌）發黃。",
"f": "厭食症病人的主因是代謝改變，不是吃太多胡蘿蔔（國考 110）。",
"c": "第 3 章 3.5",
"en": "hypercarotenemia|高胡蘿蔔素血症"
},
"htn": {
"t": "高血壓 hypertension",
"tag": "必背",
"d": "動脈血壓持續偏高。血壓 ＝ 心輸出量 × 周邊血管阻力。",
"f": "舊標準 ≥ 140/90；2022 台灣指引 ≥ 130/80、目標 &lt; 130/80。原發性約 90～95%。",
"m": "S-ABCDE：限鈉、限酒、減重、戒菸、DASH、運動。",
"c": "第 4 章 4.1",
"en": "hypertension|高血壓;essential hypertension|本態性高血壓;secondary hypertension|續發性高血壓"
},
"bp722": {
"t": "722 原則",
"d": "居家量血壓的方法：連續 7 天、每天早晚各 2 回、每回 2 遍取平均。",
"f": "2022 台灣高血壓指引用居家血壓做診斷和追蹤。",
"c": "第 4 章 4.1",
"en": "home blood pressure monitoring, HBPM|居家血壓量測"
},
"raas": {
"t": "腎素－血管收縮素－醛固酮系統 RAAS",
"d": "腎臟分泌腎素 → 血管收縮素 I → （ACE）→ 血管收縮素 II → 血管收縮、醛固酮留鈉留水 → 血壓上升。",
"f": "ACEI、ARB 阻斷這條路，會讓血鉀升高。心衰竭時也是主要代償機轉。",
"c": "第 4 章 4.1、4.3",
"en": "renin|腎素;angiotensin|血管收縮素;aldosterone|醛固酮;ACE inhibitor|血管收縮素轉化酶抑制劑"
},
"lvh": {
"t": "左心室肥大 LVH",
"d": "心臟長期對抗高血壓打血，左心室心肌變厚。",
"f": "長期高血壓 → 左心室肥大 → 心臟衰竭（國考 111）。",
"c": "第 4 章 4.1",
"en": "left ventricular hypertrophy|左心室肥大"
},
"dash": {
"t": "得舒飲食 DASH",
"tag": "必背",
"d": "為降血壓設計的飲食：多蔬果、低脂乳品、全穀、堅果豆類，少紅肉、甜食、飽和脂肪。",
"f": "富含鉀、鎂、鈣、纖維；蔬果 8～10 份、乳品 2～3 份。收縮壓約降 8～14 mmHg；加上限鈉效果更好。",
"e": "不適合末期腎病（高鉀、高磷、蛋白質）；不特別強調鋅。",
"m": "五高二低：高鉀鎂鈣纖、高不飽和；低飽和、低膽固醇。",
"c": "第 4 章 4.1",
"en": "Dietary Approaches to Stop Hypertension|得舒飲食;OmniHeart|DASH 改良試驗"
},
"lowna": {
"t": "限鈉飲食 sodium-restricted diet",
"d": "減少飲食中的鈉，以控制血壓和水腫。",
"f": "醫院等級：限鈉 2,000、低鈉 1,000、極低鈉 500 mg／天。鹽 1 g ≈ 鈉 400 mg。",
"e": "低鈉鹽、低鈉醬油含鉀高，腎病和服 ACEI／ARB 者不可隨便用。",
"c": "第 4 章 4.1、4.3",
"en": "sodium restriction|限鈉;salt substitute|代鹽"
},
"lipoprotein": {
"t": "脂蛋白 lipoprotein",
"tag": "必背",
"d": "運送脂質的顆粒：外殼是磷脂質、游離膽固醇、表面蛋白，核心是三酸甘油酯和膽固醇酯。",
"f": "密度由低到高：乳糜微粒 &lt; VLDL &lt; IDL &lt; LDL &lt; HDL；顆粒大小相反。白蛋白不是成分（國考 106）。",
"c": "第 4 章 4.2",
"en": "lipoprotein|脂蛋白"
},
"cm": {
"t": "乳糜微粒 chylomicron",
"d": "小腸製造，運送吃進來的（外源性）三酸甘油酯。",
"f": "最大、密度最低、TG 最多；表面蛋白 B-48、C-II、E。",
"e": "LPL 或 apoC-II 缺乏 → 第 I 型高脂血症，用極低脂加 MCT。",
"c": "第 4 章 4.2",
"en": "chylomicron|乳糜微粒"
},
"vldl": {
"t": "極低密度脂蛋白 VLDL",
"d": "肝臟製造，運送內源性三酸甘油酯。",
"f": "醣類、酒精、熱量過多時增加；第 IV 型高脂血症是 VLDL 上升。",
"c": "第 4 章 4.2",
"en": "very low-density lipoprotein|極低密度脂蛋白"
},
"ldl": {
"t": "低密度脂蛋白 LDL",
"tag": "必背",
"d": "含膽固醇最多，把膽固醇送到周邊組織；俗稱壞膽固醇。",
"f": "表面蛋白 apoB-100，經 LDL 受體進入細胞；被氧化後堆在血管壁形成泡沫細胞。",
"e": "2022 台灣指引：冠心症 &lt; 70、糖尿病 &lt; 100、極高風險 &lt; 55 mg/dL。",
"c": "第 4 章 4.2",
"en": "low-density lipoprotein|低密度脂蛋白;LDL receptor|LDL 受體"
},
"hdl": {
"t": "高密度脂蛋白 HDL",
"tag": "必背",
"d": "蛋白質最多、顆粒最小，把膽固醇從組織帶回肝臟（膽固醇逆向運輸）；俗稱好膽固醇。",
"f": "apoA-I 活化 LCAT。HDL &lt; 40 是危險因子，≥ 60 是保護因子；代謝症候群男 &lt; 40、女 &lt; 50。",
"c": "第 4 章 4.2",
"en": "high-density lipoprotein|高密度脂蛋白;reverse cholesterol transport|膽固醇逆向運輸"
},
"apo": {
"t": "表面蛋白（脂蛋白元）apolipoprotein",
"d": "脂蛋白表面的蛋白質：當結構、和受體結合、調節酵素。",
"f": "A-I 活化 LCAT；B-48 在乳糜微粒；B-100 接 LDL 受體；C-II 活化 LPL；E 讓殘餘物回肝。",
"m": "A 給 HDL 加油、B 是骨架和鑰匙、C-II 開 LPL、E 帶回肝。",
"c": "第 4 章 4.2",
"en": "apolipoprotein|脂蛋白元、表面蛋白"
},
"lpl": {
"t": "脂蛋白脂解酶 LPL",
"d": "在微血管內皮上，把乳糜微粒和 VLDL 的三酸甘油酯分解成脂肪酸給組織用。",
"f": "需要 apoC-II 活化；fibrate 會增加它的活性。",
"c": "第 4 章 4.2",
"en": "lipoprotein lipase|脂蛋白脂解酶;LCAT|卵磷脂膽固醇醯基轉移酶"
},
"fredrickson": {
"t": "Fredrickson 高脂血症分類",
"d": "依升高的脂蛋白把高脂血症分成六型。",
"f": "I 乳糜微粒；IIa LDL；IIb LDL＋VLDL；III IDL；IV VLDL（最常見）；V 乳糜微粒＋VLDL。",
"m": "一乳、二低、三中、四極、五乳極。",
"c": "第 4 章 4.2",
"en": "hyperlipoproteinemia|高脂蛋白血症;familial hypercholesterolemia|家族性高膽固醇血症;familial combined hyperlipidemia|家族性合併高脂血症"
},
"trans": {
"t": "反式脂肪酸 trans fatty acid",
"d": "部分氫化植物油產生的不飽和脂肪酸，雙鍵是反式結構。",
"f": "升 LDL、降 HDL，對血脂最不利。",
"c": "第 4 章 4.2",
"en": "trans fatty acid|反式脂肪酸;partially hydrogenated oil|部分氫化油"
},
"sterol": {
"t": "植物固醇 plant sterol / stanol",
"d": "植物中結構像膽固醇的成分，在腸道和膽固醇競爭吸收。",
"f": "每天約 2 g，LDL 約降 5～15%；要隨餐吃。",
"c": "第 4 章 4.2",
"en": "plant sterol|植物固醇;plant stanol|植物甾烷醇"
},
"solfiber": {
"t": "水溶性纖維 soluble fiber",
"d": "能溶於水形成膠狀的纖維：果膠、β-聚葡萄糖、瓜爾豆膠、洋車前子、植物黏質。",
"f": "在腸道結合膽酸排出，肝臟拿膽固醇補做膽酸 → LDL 下降；建議 10～25 g。纖維素（不溶性）效果最差。",
"c": "第 4 章 4.2",
"en": "soluble fiber|水溶性纖維;pectin|果膠;beta-glucan|β-聚葡萄糖;cellulose|纖維素"
},
"athero": {
"t": "動脈粥狀硬化 atherosclerosis",
"tag": "必背",
"d": "動脈內膜堆積脂質、發炎細胞和纖維組織形成斑塊，使血管變窄變硬。",
"f": "內皮受損 → LDL 氧化 → 巨噬細胞 → 泡沫細胞 → 脂肪紋 → 纖維斑塊 → 破裂血栓。",
"c": "第 4 章 4.2",
"en": "atherosclerosis|動脈粥狀硬化;fatty streak|脂肪紋;plaque|斑塊"
},
"foam": {
"t": "泡沫細胞 foam cell",
"d": "巨噬細胞經清道夫受體吞入大量氧化 LDL 後，細胞內充滿脂滴。",
"f": "堆積成脂肪紋，是動脈粥狀硬化最早的病灶。",
"c": "第 4 章 4.2",
"en": "foam cell|泡沫細胞;scavenger receptor|清道夫受體;oxidized LDL|氧化 LDL"
},
"chd": {
"t": "冠狀動脈心臟病 CHD",
"d": "供應心肌的冠狀動脈粥狀硬化，造成心肌缺血。",
"f": "表現：心絞痛、急性心肌梗塞、猝死。主要危險因子：高 LDL、高血壓、糖尿病、吸菸、低 HDL、年齡、早發家族史。",
"c": "第 4 章 4.2",
"en": "coronary heart disease|冠狀動脈心臟病;myocardial infarction|心肌梗塞;angina|心絞痛;acute coronary syndrome, ACS|急性冠心症"
},
"tlcdiet": {
"t": "治療性生活型態改變 TLC",
"d": "NCEP ATP III 的降膽固醇飲食與生活型態。",
"f": "飽和脂肪 &lt; 7%、總脂肪 25～35%、膽固醇 &lt; 200 mg、植物固醇 2 g、水溶性纖維 10～25 g、控制體重、運動。",
"c": "第 4 章 4.2",
"en": "therapeutic lifestyle changes|治療性生活型態改變"
},
"statin": {
"t": "Statin 類降血脂藥",
"d": "抑制 HMG-CoA 還原酶，減少肝臟合成膽固醇、增加 LDL 受體。",
"f": "LDL 降 30～50%；副作用肌肉痠痛；部分 statin 避免大量葡萄柚汁，不和紅麴併用。",
"c": "第 4 章 4.2",
"en": "statin|他汀類;HMG-CoA reductase|HMG-CoA 還原酶"
},
"hcy": {
"t": "同半胱胺酸 homocysteine",
"d": "甲硫胺酸代謝的中間產物。",
"f": "缺乏葉酸、B<sub>6</sub>、B<sub>12</sub> 時升高，被視為心血管疾病的新興危險因子。",
"c": "第 4 章 4.2",
"en": "homocysteine|同半胱胺酸"
},
"hf": {
"t": "心臟衰竭 heart failure",
"tag": "必背",
"d": "心臟打不出足夠的血供應身體需要。",
"f": "代償：交感神經、RAAS、ADH、細胞激素（不含副交感）。飲食：限鈉 2～3 g、嚴重時限水、每天量體重、少量多餐、補 B<sub>1</sub>、戒酒。",
"c": "第 4 章 4.3",
"en": "heart failure|心臟衰竭;congestive heart failure|鬱血性心臟衰竭;ejection fraction|射出分率"
},
"nyha": {
"t": "NYHA 心功能分級",
"d": "依活動時有沒有症狀把心衰竭分成四級。",
"f": "I 不受限；II 一般活動有症狀；III 比一般更輕的活動就有症狀；IV 休息時也有症狀。",
"c": "第 4 章 4.3",
"en": "New York Heart Association classification|紐約心臟學會分級"
},
"ccx": {
"t": "心臟惡病質 cardiac cachexia",
"d": "心衰竭病人非水腫性的體重和肌肉流失。",
"f": "6～12 個月內體重減少 ≥ 6%；TNF-α、IL-1、IL-6 增加；脂締素最高。不是每個病人都有，多見於末期。",
"e": "水腫會掩蓋體重流失，要看乾體重。",
"c": "第 4 章 4.3",
"en": "cardiac cachexia|心臟惡病質"
},
"drywt": {
"t": "乾體重 dry weight",
"d": "身體沒有多餘水分（沒有水腫）時的體重。",
"f": "心衰竭、透析病人用來評估營養和水分；短期體重快速增加代表積水。",
"c": "第 4 章 4.3",
"en": "dry weight|乾體重"
},
"chylo": {
"t": "乳糜胸 chylothorax",
"d": "胸管（淋巴管）受損，含乳糜微粒的淋巴液漏到胸腔。",
"f": "心臟、胸腔手術後可能發生；用極低脂飲食加 MCT，量大時禁食加靜脈營養。",
"c": "第 4 章 4.3",
"en": "chylothorax|乳糜胸"
},
"htx": {
"t": "心臟移植 heart transplantation",
"d": "末期心衰竭的治療。",
"f": "術後短期蛋白質 1.3～2.0 g/kg；長期脂肪 ≤ 30%、鈉 2 g、鈣 1,000～1,500 mg；避免葡萄柚；長期共病是高血壓、高血脂、糖尿病、肥胖、骨質疏鬆。",
"c": "第 4 章 4.4",
"en": "heart transplantation|心臟移植;cyclosporine|環孢靈;tacrolimus|他克莫司"
},
"guar": {
"t": "關華豆膠 guar gum",
"d": "一種水溶性纖維，原本是食品增稠劑。",
"f": "加入低熱量食物可降低食慾，但多數研究顯示對減重沒有提升，且可能造成食道、胃和腸阻塞；美國 FDA 1992 年禁止用於代餐和即食食品。",
"e": "降膽固醇方面它是水溶性纖維，效果比纖維素好（國考 102）。",
"c": "第 3 章 3.3（課本 3-14）",
"en": "guar gum|關華豆膠、瓜爾豆膠"
},
"olestra": {
"t": "Olestra（代油）",
"d": "蔗糖接上多個長鏈脂肪酸的大分子代油。",
"f": "不會被胰臟酵素水解、不被消化、不產生熱量，也不被腸道微生物代謝；會影響脂溶性維生素吸收，引起軟便、腹絞痛、脂肪痢。",
"c": "第 3 章 3.3（課本 3-15）",
"en": "olestra|蔗糖聚酯;fat substitute|代油"
},
"sweetener": {
"t": "代糖 non-nutritive sweetener",
"d": "甜度高、熱量極低的甜味劑，糖尿病和減重都可用。",
"f": "甜度：紐甜 7,000～13,000 倍、蔗糖素 600、糖精 300～500、甜菊 300、阿斯巴甜 200。只當額外添加的食物不會減重。",
"e": "阿斯巴甜遇熱分解，苯酮尿症患者和孕婦不適用；糖精有苦味，大鼠實驗曾引起膀胱癌。",
"m": "紐、蔗、精、菊、巴，甜度由高到低。",
"c": "第 3 章 3.3（課本表 3-7）",
"en": "aspartame|阿斯巴甜;sucralose|蔗糖素;saccharin|糖精;stevia|甜菊糖;neotame|紐甜"
},
"gerd": {
"t": "胃食道逆流疾病 GERD",
"tag": "必背",
"d": "胃內容物逆流回食道，引起火燒心、胃酸逆流。",
"f": "原因：下食道括約肌壓力降低（脂肪、巧克力、薄荷、酒、咖啡因、抽菸）、腹內壓增加、唾液減少、胃排空慢。飲食：少量多餐、低脂、睡前 2～3 小時不吃、床頭墊高、減重、戒菸。",
"c": "第 5 章 5.1",
"en": "gastroesophageal reflux disease|胃食道逆流疾病;heartburn|火燒心;lower esophageal sphincter, LES|下食道括約肌"
},
"dysphagia": {
"t": "吞嚥困難 dysphagia",
"d": "口腔期、咽部期或食道期吞嚥出問題。",
"f": "警訊是嗆咳、反覆肺炎；依 IDDSI 調整食物和液體質地，稀液體最容易嗆。",
"e": "IDDSI 飲料 0～4 級、食物 3～7 級；冰淇淋是轉換食物。",
"c": "第 5 章 5.1",
"en": "dysphagia|吞嚥困難;IDDSI|國際吞嚥障礙飲食標準;transitional foods|轉換食物"
},
"pud": {
"t": "消化性潰瘍 peptic ulcer",
"d": "胃或十二指腸黏膜被胃酸和胃蛋白酶侵蝕。",
"f": "主因幽門螺旋桿菌、NSAIDs。十二指腸潰瘍空腹痛、吃東西緩解。不用牛奶療法；避免酒、咖啡、胡椒、辣椒；睡前不吃。",
"c": "第 5 章 5.1",
"en": "peptic ulcer|消化性潰瘍;Helicobacter pylori|幽門螺旋桿菌;duodenal ulcer|十二指腸潰瘍"
},
"atrophic": {
"t": "萎縮性胃炎 atrophic gastritis",
"d": "慢性胃炎使胃壁細胞減少，胃酸和內在因子分泌不足。",
"f": "造成維生素 B12、鐵、鈣吸收不良；老年人常見。",
"c": "第 5 章 5.1",
"en": "atrophic gastritis|萎縮性胃炎;achlorhydria|胃酸缺乏;intrinsic factor|內在因子"
},
"gastroparesis": {
"t": "胃輕癱 gastroparesis",
"d": "胃沒有阻塞，卻排空很慢。",
"f": "最常見原因是糖尿病。少量多餐、低脂低纖、流質；高血糖、高脂、大份量、嗎啡類會惡化；可用幽門後灌食。",
"c": "第 5 章 5.1",
"en": "gastroparesis|胃輕癱;bezoar|胃石"
},
"dumping": {
"t": "傾食症候群 dumping syndrome",
"tag": "必背",
"d": "胃切除後，高糖食物太快進入小腸引起的症狀。",
"f": "早期（飯後 10～30 分）：腹脹、絞痛、腹瀉、頭暈、心悸、冒冷汗；晚期（1～3 小時）：反應性低血糖。",
"e": "少量多餐、避免單糖、乾濕分開（飯前飯後 30～60 分再喝）、水溶性纖維、飯後躺下。",
"c": "第 5 章 5.2",
"en": "dumping syndrome|傾食症候群;reactive hypoglycemia|反應性低血糖"
},
"gastrectomy": {
"t": "胃切除 gastrectomy",
"d": "切除部分或全部的胃，重建方式有 Billroth I、II、Roux-en-Y。",
"f": "缺 B12（無內在因子，巨球性貧血）、鐵（小球性貧血）、鈣和維生素 D；膽結石增加；B2 最不受影響。",
"c": "第 5 章 5.2",
"en": "gastrectomy|胃切除;Billroth|畢氏手術;Roux-en-Y|胃空腸吻合"
},
"diarrheatype": {
"t": "腹瀉的分類",
"d": "依機轉分滲透性、分泌性、滲出性、蠕動異常。",
"f": "滲透性（乳糖酶缺乏，禁食改善）；分泌性（細菌毒素，禁食仍持續）；滲出性（IBD）。處理先補水分電解質。",
"c": "第 5 章 5.3",
"en": "osmotic diarrhea|滲透性腹瀉;secretory diarrhea|分泌性腹瀉;exudative diarrhea|滲出性腹瀉"
},
"fodmap": {
"t": "低 FODMAP 飲食",
"d": "限制可發酵的寡醣、雙醣、單醣和多元醇，用於腸躁症。",
"f": "嚴格期約 2～6 週 → 逐類加回 → 個人化。高 FODMAP：牛奶、西瓜、蘋果、蘆筍、洋蔥、大蒜、黃豆、腰果、小麥。",
"c": "第 5 章 5.3",
"en": "FODMAP|可發酵寡雙單醣及多元醇;irritable bowel syndrome, IBS|腸躁症"
},
"lactose": {
"t": "乳糖不耐症 lactose intolerance",
"d": "乳糖酶不足，乳糖到大腸發酵，造成脹氣和滲透性腹瀉。",
"f": "用呼氣氫氣試驗診斷；優格、硬起司、少量分次通常可以耐受。",
"c": "第 5 章 5.3",
"en": "lactose intolerance|乳糖不耐;lactase|乳糖酶;hydrogen breath test|呼氣氫氣試驗"
},
"celiac": {
"t": "乳糜瀉 celiac disease",
"tag": "必背",
"d": "對麩質的自體免疫反應，小腸絨毛萎縮。",
"f": "終身無麩質：避開小麥、大麥、黑麥（麵包、麵條、餅乾、披薩、醬油、麵筋）；可吃米、玉米、薯類、芋頭、樹薯。",
"c": "第 5 章 5.3",
"en": "celiac disease|乳糜瀉;gluten|麩質;gluten-sensitive enteropathy|麩質敏感性腸病"
},
"crohn": {
"t": "克隆氏症 Crohn's disease",
"tag": "必背",
"d": "可侵犯口到肛門任何一段的慢性發炎，最常在迴腸末端。",
"f": "跳躍式、全層；貧血主因吸收不良；迴腸受損 → B12、膽鹽流失；蛋白質 1.3～1.5 g/kg；狹窄時低渣。",
"c": "第 5 章 5.3",
"en": "Crohn's disease|克隆氏症;inflammatory bowel disease, IBD|發炎性腸道疾病"
},
"uc": {
"t": "潰瘍性結腸炎 ulcerative colitis",
"d": "侵犯大腸和直腸黏膜的慢性發炎。",
"f": "連續性、只在黏膜；血便；貧血主因失血。",
"c": "第 5 章 5.3",
"en": "ulcerative colitis|潰瘍性結腸炎"
},
"diverticulosis": {
"t": "憩室症 diverticulosis",
"d": "大腸壁往外凸出的小袋子。",
"f": "低纖飲食是成因；平時高纖預防；發炎（憩室炎）時暫時禁食或低渣，再逐步恢復高纖。",
"c": "第 5 章 5.3",
"en": "diverticulosis|憩室症;diverticulitis|憩室炎"
},
"steatorrhea": {
"t": "脂肪痢 steatorrhea",
"d": "脂肪吸收不良，糞便油亮、惡臭、浮在水面。",
"f": "同時流失脂溶性維生素和鈣、鎂、鋅；鈣被綁走後草酸吸收增加，易形成草酸鈣結石。",
"c": "第 5 章 5.3、5.4",
"en": "steatorrhea|脂肪痢;malabsorption|吸收不良"
},
"sibo": {
"t": "小腸細菌過度增生 SIBO",
"d": "細菌在小腸過度生長，常見於盲端腸環、迴盲瓣切除。",
"f": "搶走 B12、使膽鹽去結合造成脂肪吸收不良；不適合高纖，可用低 FODMAP。",
"c": "第 5 章 5.3",
"en": "small intestinal bacterial overgrowth|小腸細菌過度增生;blind loop syndrome|盲端症候群"
},
"sbs": {
"t": "短腸症候群 short bowel syndrome",
"tag": "必背",
"d": "小腸大量切除，剩下約少於 200 公分，無法維持營養和水分。",
"f": "急性期靜脈營養 → 適應期盡早腸道營養促進適應 → 維持期。迴腸切除最麻煩：B12、膽鹽、脂肪痢、草酸結石。",
"c": "第 5 章 5.4",
"en": "short bowel syndrome|短腸症候群;intestinal adaptation|腸道適應"
},
"ostomy": {
"t": "造口 ostomy",
"d": "把腸子拉到腹壁開口，糞便排到造口袋。",
"f": "迴腸造口：水狀、量多，注意脫水和鈉流失，難消化的高纖食物可能阻塞；結腸造口：控制產氣與氣味。",
"c": "第 5 章 5.4",
"en": "ileostomy|迴腸造口;colostomy|結腸造口;fistula|瘻管"
},
"hepatitis": {
"t": "病毒性肝炎 viral hepatitis",
"d": "肝炎病毒造成的肝臟發炎。",
"f": "A、E 型糞口傳染；B、C、D 型血液體液傳染、可慢性化。急性肝炎熱量 30～35 kcal/kg、蛋白質約 1 g/kg。",
"c": "第 5 章 5.5",
"en": "viral hepatitis|病毒性肝炎;fulminant hepatitis|猛爆性肝炎"
},
"alcliver": {
"t": "酒精性肝病 alcoholic liver disease",
"d": "長期飲酒造成的脂肪肝、酒精性肝炎、肝硬化。",
"f": "酒精去氫酶把酒精變成乙醛，乙醛有肝毒性；常缺 B1、葉酸、B6、鎂、鋅；第一步是戒酒。",
"c": "第 5 章 5.5",
"en": "acetaldehyde|乙醛;alcohol dehydrogenase|酒精去氫酶;Wernicke encephalopathy|魏尼克氏腦病變"
},
"cirrhosis": {
"t": "肝硬化 liver cirrhosis",
"tag": "必背",
"d": "肝臟長期受損後纖維化、結節化。",
"f": "肝醣儲存減少、提早用脂肪和蛋白質、RQ 下降、葡萄糖不耐、稀釋性低血鈉、肌少症。熱量 30～35 kcal/kg、蛋白質 1.2～1.5 g/kg、少量多餐、睡前點心。",
"e": "腹水限鈉約 2 g；血鈉 < 125 限水；靜脈曲張吃軟質。",
"c": "第 5 章 5.5",
"en": "liver cirrhosis|肝硬化;ascites|腹水;esophageal varices|食道靜脈曲張;late evening snack|睡前點心"
},
"he": {
"t": "肝性腦病變 hepatic encephalopathy",
"tag": "必背",
"d": "肝臟無法解毒，氨等物質進入腦部，造成意識改變。",
"f": "BCAA↓、AAA↑，AAA 入腦形成假性神經傳導物質。不長期限蛋白；用植物性蛋白、乳品、BCAA、纖維；乳果糖。",
"c": "第 5 章 5.5",
"en": "hepatic encephalopathy|肝性腦病變;hepatic coma|肝昏迷;ammonia|氨;aromatic amino acids, AAA|芳香族胺基酸;lactulose|乳果糖"
},
"wilson": {
"t": "威爾森氏症 Wilson's disease",
"d": "遺傳性銅代謝異常，銅堆積在肝、腦、角膜。",
"f": "初期限制高銅食物（貝類、內臟、堅果、巧克力、乾豆）；鋅可阻斷小腸吸收銅。",
"c": "第 5 章 5.5",
"en": "Wilson's disease|威爾森氏症;Kayser-Fleischer ring|凱-弗環"
},
"gallstone": {
"t": "膽結石 cholelithiasis",
"d": "膽囊內形成結石，以膽固醇結石最常見。",
"f": "危險因子 4F（女性、生育、肥胖、40 歲）、快速減重、TPN、全胃切除。飲食：低脂、高纖、植物性、避免體重忽胖忽瘦。",
"c": "第 5 章 5.5",
"en": "cholelithiasis|膽結石;cholecystitis|膽囊炎;cholecystokinin, CCK|膽囊收縮素"
},
"pancreatitis": {
"t": "胰臟炎 pancreatitis",
"tag": "必背",
"d": "胰臟消化酶提早活化造成自我消化和發炎。",
"f": "急性：膽結石、酒精、高 TG、高血鈣；早期腸道營養，耐受差用空腸元素配方；TG ≥ 400 不給脂肪乳劑。慢性：酒精；補胰臟酶、B12（胰蛋白酶不足）。",
"c": "第 5 章 5.5",
"en": "acute pancreatitis|急性胰臟炎;chronic pancreatitis|慢性胰臟炎;pancreatic enzyme replacement|胰臟酶補充"
},
"cf": {
"t": "囊性纖維化 cystic fibrosis",
"d": "遺傳疾病，黏液黏稠堵住胰管和呼吸道。",
"f": "脂肪痢、需胰臟酶；熱量 120～150%；汗液流失鈉，要補鈉。",
"c": "第 5 章 5.5",
"en": "cystic fibrosis|囊性纖維化"
},
"insulin": {
"t": "胰島素 insulin",
"d": "胰島 β 細胞分泌，唯一能降血糖的荷爾蒙；促進肌肉、脂肪吸收葡萄糖與肝醣、脂肪、蛋白質合成。",
"f": "抑制脂肪分解、糖質新生和肝醣分解。",
"m": "「儲存型」荷爾蒙。",
"c": "第 6 章"
},
"glut4": {
"t": "葡萄糖轉運蛋白 4 GLUT4",
"d": "肌肉和脂肪細胞上的葡萄糖轉運蛋白，平常在細胞內，受胰島素或運動刺激移到細胞膜。",
"f": "運動不靠胰島素也能讓 GLUT4 上膜，所以運動能降血糖。",
"m": "112 年：運動「降低 GLUT4 效能」是錯的。",
"c": "第 6 章"
},
"counterreg": {
"t": "逆調節荷爾蒙 counter-regulatory hormones",
"d": "對抗胰島素、使血糖上升的荷爾蒙：升糖素、腎上腺素、皮質醇、生長激素。",
"f": "低血糖、壓力、生病、清晨時分泌增加。",
"m": "Somogyi 現象和黎明現象都和它們有關。",
"c": "第 6 章"
},
"t1dm": {
"t": "第 1 型糖尿病 type 1 DM",
"d": "自體免疫破壞 β 細胞，胰島素絕對缺乏；多為兒童青少年，血中有胰島細胞抗體。",
"f": "一定要終身注射胰島素；易發生酮酸中毒。",
"m": "106、110 年考自體抗體。",
"c": "第 6 章"
},
"t2dm": {
"t": "第 2 型糖尿病 type 2 DM",
"d": "胰島素阻抗加上分泌逐漸不足，占 90% 以上；與肥胖、缺乏運動有關。",
"f": "先以飲食、運動、減重治療，再加藥物。",
"m": "胰島素阻抗與酮酸中毒無關（108 年）。",
"c": "第 6 章"
},
"gdm": {
"t": "妊娠糖尿病 GDM",
"d": "懷孕期間第一次發現的血糖異常；胎盤荷爾蒙增加胰島素阻抗。",
"f": "24～28 週 75 g OGTT：空腹 92、1 小時 180、2 小時 153 mg/dL 任一項。",
"m": "新生兒易低血糖、巨嬰；產後 4～12 週再驗。",
"c": "第 6 章"
},
"ogtt": {
"t": "口服葡萄糖耐受試驗 OGTT",
"d": "空腹喝 75 g 葡萄糖，測 2 小時血糖。",
"f": "≥ 200 糖尿病；140～199 葡萄糖耐受性不良（IGT）。",
"m": "106 年考 IGT。",
"c": "第 6 章"
},
"hba1c": {
"t": "糖化血色素 HbA1c",
"d": "血紅素和葡萄糖結合的比例，反映過去 2～3 個月平均血糖。",
"f": "診斷 ≥ 6.5%、前期 5.7～6.4%；控制目標一般 ＜ 7%。",
"m": "貧血、洗腎、懷孕時不準。",
"c": "第 6 章"
},
"prediabetes": {
"t": "糖尿病前期 prediabetes",
"d": "空腹血糖 100～125（IFG）、OGTT 2 小時 140～199（IGT）或 HbA1c 5.7～6.4%。",
"f": "減重 5～7%、每週運動 150 分鐘可降低發生率約 58%（DPP）。",
"c": "第 6 章"
},
"carbcount": {
"t": "醣類計算 carbohydrate counting",
"d": "計算每餐醣類份數：1 份 ＝ 15 g，約 1/4 碗飯、1 份水果；蛋白質和油脂不計。",
"f": "打餐前胰島素的人用來決定劑量。",
"m": "半碗飯是 2 份（106 年）；鱈魚不計（105 年）。",
"c": "第 6 章"
},
"gi": {
"t": "升糖指數 GI",
"d": "同樣 50 g 醣類的食物，讓血糖上升的程度和葡萄糖相比。",
"f": "GL（升糖負荷）＝ GI × 醣類克數 ÷ 100。",
"m": "109 年：裸麥麵包血糖反應最小。",
"c": "第 6 章"
},
"sugaralcohol": {
"t": "糖醇 sugar alcohol",
"d": "山梨醇、木糖醇、麥芽糖醇等，屬營養性甜味劑，約 2 kcal/g。",
"f": "吃多會腹瀉、脹氣。",
"m": "107 年：山梨醇是營養性甜味劑。",
"c": "第 6 章"
},
"metformin": {
"t": "雙胍類 metformin",
"d": "減少肝臟葡萄糖生成、改善胰島素阻抗，第 2 型第一線用藥。",
"f": "不刺激胰島素分泌，單用很少低血糖；長期可能缺 B12。",
"m": "106、107、109 年都考。",
"c": "第 6 章"
},
"su": {
"t": "磺醯尿素類 sulfonylurea",
"d": "刺激 β 細胞分泌胰島素的口服藥。",
"f": "會低血糖、增重，要定時定量。",
"m": "108 年：SU 和 meglitinide 都刺激分泌。",
"c": "第 6 章"
},
"acarbose": {
"t": "α-葡萄糖苷酶抑制劑 acarbose",
"d": "延緩小腸雙醣和澱粉分解，降低餐後血糖。",
"f": "合併其他藥發生低血糖時，要用葡萄糖處理。",
"c": "第 6 章"
},
"dpp4": {
"t": "DPP-4 抑制劑",
"d": "延長腸泌素（GLP-1）作用，依血糖濃度刺激胰島素分泌。",
"f": "很少低血糖、不增加體重（112 年）。",
"c": "第 6 章"
},
"sglt2": {
"t": "SGLT2 抑制劑",
"d": "作用在腎臟近曲小管，減少葡萄糖再吸收，讓糖從尿排出。",
"f": "體重下降，保護心臟和腎臟；注意泌尿道感染和脫水。",
"m": "112 年：作用器官是腎臟。",
"c": "第 6 章"
},
"glp1ra": {
"t": "GLP-1 受體促效劑",
"d": "依血糖刺激胰島素、抑制升糖素、延緩胃排空、抑制食慾。",
"f": "減重效果明顯；副作用噁心，少量多餐。",
"c": "第 6 章"
},
"nph": {
"t": "中效胰島素 NPH",
"d": "1～2 小時開始作用，高峰 4～10 小時，持續 10～16 小時。",
"f": "高峰時易低血糖，常需午點、睡前點心。",
"m": "108 年考。",
"c": "第 6 章"
},
"icr": {
"t": "胰島素與醣類比 ICR",
"d": "1 單位速效胰島素可處理的醣類克數，常用 500 ÷ 每日總量估算。",
"f": "校正係數常用 1,800 ÷ 每日總量。",
"c": "第 6 章"
},
"hypo": {
"t": "低血糖 hypoglycemia",
"d": "血糖 ＜ 70 mg/dL；症狀發抖、冷汗、心悸、飢餓，嚴重時意識不清。",
"f": "15-15 原則：吃 15 g 快速醣類，15 分鐘後再測。",
"m": "111 年考症狀。",
"c": "第 6 章"
},
"dka": {
"t": "糖尿病酮酸中毒 DKA",
"d": "胰島素嚴重不足，脂肪分解產生大量酮體，造成代謝性酸中毒；多見第 1 型。",
"f": "呼吸有水果味、Kussmaul 呼吸；治療補水、胰島素、補鉀。",
"c": "第 6 章"
},
"hhs": {
"t": "高血糖高滲透壓狀態 HHS",
"d": "血糖 ＞ 600 mg/dL、血漿滲透壓 ＞ 320、嚴重脫水但沒有明顯酮體；多見第 2 型老人。",
"f": "治療重點是大量補水。",
"m": "112 年：補足水分。",
"c": "第 6 章"
},
"dawn": {
"t": "黎明現象 dawn phenomenon",
"d": "清晨生長激素、皮質醇分泌增加造成阻抗，空腹血糖上升；夜間沒有低血糖。",
"f": "凌晨 3 點血糖不低。",
"m": "105、114 年考。",
"c": "第 6 章"
},
"somogyi": {
"t": "Somogyi 現象",
"d": "半夜低血糖引發逆調節荷爾蒙，清晨血糖反彈升高。",
"f": "處理：減少晚間胰島素、加睡前點心。",
"m": "109 年考原因。",
"c": "第 6 章"
},
"dmcomp": {
"t": "糖尿病慢性併發症",
"d": "小血管：視網膜、腎臟、神經病變；大血管：冠心病、中風、周邊動脈疾病；糖尿病足。",
"f": "大血管疾病是主要死因。",
"c": "第 6 章"
},
"nephron": {
"t": "腎元 nephron",
"d": "腎臟的功能單位，由腎絲球和腎小管組成，每個腎約一百萬個。",
"f": "三步驟：濾過、再吸收、分泌。",
"c": "第 7 章"
},
"gfr": {
"t": "腎絲球過濾率 GFR",
"d": "每分鐘腎絲球濾出的血漿量，正常約 90～120 mL/min/1.73 m²；評估腎功能最好的指標。",
"f": "臨床用血清肌酸酐代入公式算 eGFR。",
"m": "CKD 依 eGFR 分 5 期。",
"c": "第 7 章"
},
"bun": {
"t": "血中尿素氮 BUN",
"d": "蛋白質代謝產物，正常約 7～20 mg/dL。",
"f": "受蛋白質攝取、脫水、腸胃出血、分解代謝影響；BUN/Cr ＞ 20 常是腎前性。",
"c": "第 7 章"
},
"azotemia": {
"t": "氮血症 azotemia",
"d": "血中含氮代謝物（尿素、肌酸酐）過高。",
"f": "出現臨床症狀時稱尿毒症。",
"m": "105 年考定義。",
"c": "第 7 章"
},
"epo": {
"t": "紅血球生成素 EPO",
"d": "腎臟製造、刺激骨髓生成紅血球的荷爾蒙。",
"f": "腎衰竭時不足造成腎性貧血，治療用紅血球生成刺激劑加鐵劑。",
"c": "第 7 章"
},
"nephrotic": {
"t": "腎病症候群 nephrotic syndrome",
"d": "腎絲球過濾膜受損：蛋白尿 ＞ 3.5 g/天、低白蛋白、水腫、高血脂。",
"f": "蛋白 0.8～1.0 g/kg（不用高蛋白）、熱量足、限鈉、低脂。",
"m": "105、109 年考。",
"c": "第 7 章"
},
"nephritic": {
"t": "腎炎症候群 nephritic syndrome",
"d": "腎絲球發炎：血尿、高血壓、寡尿、水腫；常見鏈球菌感染後。",
"f": "限鈉、依尿量限水。",
"m": "107 年：血尿。",
"c": "第 7 章"
},
"ckd": {
"t": "慢性腎臟病 CKD",
"d": "腎臟結構或功能異常 ＞ 3 個月；依 eGFR 分 G1～G5、依白蛋白尿分 A1～A3。",
"f": "未透析蛋白質 0.55～0.8 g/kg，一半以上高生物價，熱量 25～35 kcal/kg。",
"c": "第 7 章"
},
"lowN": {
"t": "低氮澱粉",
"d": "幾乎不含蛋白質的澱粉：冬粉、米粉、澄粉、太白粉、粉圓、西谷米、藕粉。",
"f": "低蛋白飲食用來補足熱量。",
"c": "第 7 章"
},
"hbv": {
"t": "高生物價蛋白質 HBV",
"d": "必需胺基酸組成接近人體需要、利用率高的蛋白質：蛋、奶、魚、肉、黃豆製品。",
"f": "腎臟病低蛋白飲食中應占 50% 以上。",
"m": "112 年：80% 是錯的。",
"c": "第 7 章"
},
"ckdmbd": {
"t": "慢性腎臟病骨礦物質異常 CKD-MBD",
"d": "高血磷、活性維生素 D 不足、低血鈣 → 次發性副甲狀腺亢進 → 腎性骨病變、血管鈣化。",
"f": "限磷、隨餐磷結合劑、活性維生素 D。",
"c": "第 7 章"
},
"hd": {
"t": "血液透析 HD",
"d": "血液引到體外經人工腎臟清除廢物和水分，每週 3 次、每次約 4 小時。",
"f": "蛋白 1.0～1.2 g/kg；水＝尿量＋500～750 mL；限鉀磷鈉。",
"c": "第 7 章"
},
"pd": {
"t": "腹膜透析 PD",
"d": "用自己的腹膜當濾膜，透析液灌入腹腔交換。CAPD 每天換 4～5 次。",
"f": "蛋白質較高（台灣常用 1.2～1.5 g/kg）；要扣除透析液葡萄糖熱量；通常不限鉀。",
"m": "110、112 年：不必限鉀。",
"c": "第 7 章"
},
"drywt2": {
"t": "乾體重（透析） dry weight",
"d": "透析後沒有多餘水分、血壓正常、無水腫時的體重。",
"f": "決定脫水量和計算營養需求；兩次透析間增加 ＜ 3～5%。",
"c": "第 7 章"
},
"aki": {
"t": "急性腎損傷 AKI",
"d": "腎功能在數小時至數天內快速下降；分腎前、腎因（ATN）、腎後。",
"f": "蛋白質未透析 0.8～1.0、間歇透析 1.0～1.5、CRRT 1.5～2.5 g/kg。",
"m": "107 年：缺血性 ATN 死亡率最高。",
"c": "第 7 章"
},
"crrt": {
"t": "連續性腎臟替代療法 CRRT",
"d": "重症病人 24 小時持續緩慢透析（如 CVVH），血行動力較穩定。",
"f": "胺基酸大量流失，蛋白質 1.5～2.5 g/kg。",
"m": "110、111 年考。",
"c": "第 7 章"
},
"ktx": {
"t": "腎臟移植 kidney transplantation",
"d": "末期腎臟病最好的治療，需終身服用免疫抑制劑。",
"f": "早期蛋白 1.3～2.0 g/kg、水約 2 L 依尿量；長期 0.8～1.0 g/kg。",
"m": "類固醇：高血糖、骨鬆、增重；cyclosporine：高鉀低鎂。",
"c": "第 7 章"
},
"dkd": {
"t": "糖尿病腎病變 DKD",
"d": "糖尿病造成的腎臟病，台灣洗腎第一大原因；先出現微量白蛋白尿。",
"f": "血糖和血壓控制最重要；蛋白質約 0.8 g/kg。",
"m": "112 年考。",
"c": "第 7 章"
},
"caox": {
"t": "草酸鈣結石",
"d": "最常見的腎結石（70～80%）。",
"f": "多喝水、鈣吃足隨餐、限草酸和鈉、適量動物蛋白、不吃大量維生素 C。",
"m": "105、108 年：不可低鈣。",
"c": "第 7 章"
},
"uastone": {
"t": "尿酸結石",
"d": "酸性尿和高尿酸時形成，常見痛風、代謝症候群。",
"f": "多喝水、鹼化尿液、低普林。",
"c": "第 7 章"
},
"cystine": {
"t": "胱胺酸結石",
"d": "遺傳性胱胺酸尿症造成。",
"f": "大量喝水（尿量 ＞ 3～4 L）、鹼化尿液、限鈉。",
"c": "第 7 章"
},
"struvite": {
"t": "磷酸氨鎂結石 struvite",
"d": "尿素分解菌感染使尿液鹼化形成的感染性結石，常呈鹿角狀。",
"f": "抗生素、手術移除。",
"c": "第 7 章"
},
"carcinogenesis": {
"t": "致癌三階段",
"d": "起始（DNA 受損、不可逆）→ 促進（增生、可逆）→ 進展（惡性化、轉移）。",
"f": "飲食最能介入的是促進期。",
"c": "第 8 章"
},
"tnm": {
"t": "TNM 分期",
"d": "T 原發腫瘤大小與侵犯範圍、N 區域淋巴結轉移、M 遠處轉移。",
"m": "112 年：T1～T4 指原發腫瘤大小。",
"c": "第 8 章"
},
"aflatoxin": {
"t": "黃麴毒素 aflatoxin",
"d": "花生、玉米、穀類受潮發霉產生的黴菌毒素，強力肝癌致癌物。",
"f": "與 B 型肝炎有加乘作用。",
"c": "第 8 章"
},
"nitrosamine": {
"t": "亞硝胺 nitrosamine",
"d": "醃製、煙燻肉品的亞硝酸鹽在胃中與胺類結合形成，與胃癌、食道癌有關。",
"f": "維生素 C、E 可抑制生成。",
"c": "第 8 章"
},
"hca": {
"t": "異環胺與多環芳香烴 HCAs、PAHs",
"d": "肉類高溫燒烤、油炸產生異環胺；燒焦、煙燻產生多環芳香烴（如苯駢芘）。",
"f": "和大腸直腸癌有關。",
"m": "111 年：燒烤牛肉串配可樂。",
"c": "第 8 章"
},
"wcrf": {
"t": "WCRF／AICR 癌症預防建議",
"d": "健康體重、多活動、全穀蔬果豆類、少速食、紅肉 ≤ 350～500 g/週、少加工肉、少含糖飲料、限酒、不靠補充劑、哺乳。",
"c": "第 8 章"
},
"cachexia": {
"t": "癌症惡病質 cancer cachexia",
"d": "多因素症候群：骨骼肌持續流失（伴或不伴脂肪流失），無法單靠一般營養支持完全逆轉。",
"f": "6 個月體重降 ＞ 5%，或 BMI ＜ 20 且降 ＞ 2%，或肌少症且降 ＞ 2%。",
"m": "晚期常見；代謝不降；常高 TG。",
"c": "第 8 章"
},
"cytokine": {
"t": "發炎細胞激素",
"d": "TNF-α（cachectin）、IL-1、IL-6、干擾素等，造成食慾不振、肌肉和脂肪分解。",
"f": "腫瘤另分泌 PIF（蛋白質分解因子）、LMF（脂質動員因子）。",
"c": "第 8 章"
},
"cori": {
"t": "Cori 循環",
"d": "腫瘤無氧糖解產生乳酸，送到肝臟糖質新生回葡萄糖，再供腫瘤使用。",
"f": "每一圈淨耗能量，是癌症病人耗能增加的原因之一。",
"m": "Warburg 效應：腫瘤偏好無氧糖解。",
"c": "第 8 章"
},
"aversion": {
"t": "學習性食物嫌惡 learned food aversion",
"d": "化療期間吃過的食物和噁心嘔吐連結，之後就排斥。",
"f": "化療前後不吃最喜歡的食物。",
"m": "癌症病人也常苦味敏感、甜味遲鈍。",
"c": "第 8 章"
},
"mucositis": {
"t": "口腔黏膜炎 mucositis",
"d": "化療、頭頸部放療傷害口腔黏膜，疼痛、潰瘍、吃不下。",
"f": "軟、細、濕潤、室溫；避免燙、酸、辣、粗硬、酒精。",
"m": "108 年：麩醯胺酸粉不能當主要蛋白質。",
"c": "第 8 章"
},
"radenteritis": {
"t": "放射性腸炎 radiation enteritis",
"d": "腹部或骨盆放療傷害腸黏膜，造成腹瀉、吸收不良、乳糖不耐。",
"f": "管灌用元素或預解配方（111 年）；低渣、限乳糖、低脂。",
"c": "第 8 章"
},
"cisplatin": {
"t": "Cisplatin",
"d": "含鉑化療藥，有腎毒性。",
"f": "造成低血鎂、低血鈣、低血鉀。",
"m": "107 年：低血鈣。",
"c": "第 8 章"
},
"gvhd": {
"t": "移植物對抗宿主疾病 GVHD",
"d": "異體造血幹細胞移植後，捐贈者免疫細胞攻擊病人的皮膚、肝臟、腸道。",
"f": "腸道 GVHD 大量水瀉，飲食從禁食、靜脈營養逐步恢復。",
"c": "第 8 章"
},
"neutropenicdiet": {
"t": "低菌飲食 neutropenic diet",
"d": "白血球低下時，避免生食、未殺菌乳品、半熟蛋，食物全部煮熟、注意食品衛生。",
"f": "近年重點放在食品安全處理。",
"c": "第 8 章"
},
"pgsga": {
"t": "病人自評主觀整體評估 PG-SGA",
"d": "腫瘤科最常用的營養評估工具，病人自填體重、攝取、症狀、活動，再由專業人員評估。",
"c": "第 8 章"
},
"ons": {
"t": "口服營養補充品 ONS",
"d": "高熱量高蛋白的液態或粉狀營養品，在兩餐之間補充攝取不足。",
"f": "惡病質可用含 EPA 的配方。",
"c": "第 8 章"
},
"palliative": {
"t": "安寧緩和療護 palliative care",
"d": "以舒適、症狀緩解和生活品質為目標的照護。",
"f": "是否給人工營養和水分，依預期壽命、病人和家屬意願決定。",
"m": "106 年考。",
"c": "第 8 章"
},
"ebbflow": {
"t": "退潮期與漲潮期 ebb and flow phase",
"d": "退潮期：受傷後 24～48 小時，代謝、體溫、氧耗下降；漲潮期：高代謝高分解，之後進入合成期。",
"f": "退潮期先輸液、穩定血行動力。",
"m": "107 年：漲潮期不會增加肝醣合成。",
"c": "第 9 章"
},
"stresshormone": {
"t": "壓力荷爾蒙 stress hormones",
"d": "兒茶酚胺、升糖素、皮質醇等，使糖質新生、脂肪分解、蛋白質分解增加，造成胰島素阻抗。",
"f": "胰島素／升糖素比值下降（112 年）。",
"c": "第 9 章"
},
"app": {
"t": "急性期蛋白 acute-phase protein",
"d": "發炎時肝臟增加製造的蛋白：CRP、纖維蛋白原等；白蛋白、前白蛋白、運鐵蛋白則下降。",
"f": "所以重症時白蛋白不是好的營養指標（108 年）。",
"c": "第 9 章"
},
"sirs": {
"t": "全身性發炎反應症候群 SIRS",
"d": "符合兩項以上：體溫 ＞ 38°C 或 ＜ 36°C、心跳 ＞ 90、呼吸 ＞ 20 或 PaCO2 ＜ 32、白血球 ＞ 12,000 或 ＜ 4,000。",
"m": "109、110、112 年考哪個不是條件。",
"c": "第 9 章"
},
"sepsis": {
"t": "敗血症 sepsis",
"d": "Sepsis-3：感染造成宿主反應失調，產生危及生命的器官功能障礙。",
"f": "敗血性休克：需升壓藥、乳酸 ＞ 2。",
"c": "第 9 章"
},
"mods": {
"t": "多重器官功能不良症候群 MODS",
"d": "兩個以上器官衰竭，是 SIRS、敗血症惡化的結果。",
"c": "第 9 章"
},
"guthyp": {
"t": "腸道假說 gut hypothesis",
"d": "重症時腸道屏障功能損毀，細菌和內毒素移位進入血液，引發 SIRS 和 MODS。",
"f": "早期腸道營養可維持腸黏膜。",
"m": "105 年考。",
"c": "第 9 章"
},
"ic": {
"t": "間接熱量測定 IC",
"d": "測氧氣消耗和二氧化碳產生量算出能量消耗，是重症病人的黃金標準。",
"f": "沒有 IC 時用 25～30 kcal/kg（ASPEN 2016）。",
"c": "第 9 章"
},
"overfeed": {
"t": "過度餵食 overfeeding",
"d": "給予超過需要的熱量。",
"f": "造成高血糖、脂肪肝、CO2 過多、高 TG、感染增加；不會低血糖（107 年）。",
"c": "第 9 章"
},
"obeseicu": {
"t": "肥胖重症的低熱量高蛋白",
"d": "BMI 30～50：11～14 kcal/kg 實際體重；＞ 50：22～25 kcal/kg 理想體重；蛋白 2.0～2.5 g/kg 理想體重。",
"m": "112 年：11～14 kcal/kg 是實際體重。",
"c": "第 9 章"
},
"earlyen": {
"t": "早期腸道營養 early EN",
"d": "血行動力穩定的重症病人，入 ICU 24～48 小時內開始管灌。",
"f": "血行動力不穩定（休克、升壓藥增加）時暫緩。",
"m": "104、107、108 年考。",
"c": "第 9 章"
},
"immunonut": {
"t": "免疫營養配方 immunonutrition",
"d": "含精胺酸、ω-3 脂肪酸、核苷酸、麩醯胺酸的配方。",
"f": "用於重大手術、創傷、燒傷；不適合所有病人，嚴重敗血症要謹慎。",
"m": "110、111 年考。",
"c": "第 9 章"
},
"glutamine": {
"t": "麩醯胺酸 glutamine",
"d": "條件式必需胺基酸，腸黏膜細胞和免疫細胞的主要燃料。",
"f": "燒傷可補充；重症不建議常規靜脈補充。",
"m": "105 年：燒傷條件必需胺基酸是精胺酸、麩醯胺酸。",
"c": "第 9 章"
},
"tbi": {
"t": "創傷性腦損傷 TBI",
"d": "頭部外傷，高代謝高分解、胃排空延遲、吸入風險高。",
"f": "24～48 小時內灌食、必要時幽門後；蛋白 1.5～2.5 g/kg；propofol 每 mL 約 1.1 kcal。",
"c": "第 9 章"
},
"eras": {
"t": "加速康復外科 ERAS",
"d": "減少手術壓力的流程：術前 6 小時固體、2 小時清流質、醣類負荷、術後早期進食和下床。",
"m": "114 年考步驟。",
"c": "第 9 章"
},
"ruleof9": {
"t": "九法則 rule of nines",
"d": "估算成人燒傷面積：頭頸 9%、每臂 9%、軀幹前後各 18%、每腳 18%、會陰 1%。",
"c": "第 9 章"
},
"parkland": {
"t": "Parkland 公式",
"d": "燒傷輸液：4 mL × 體重 kg × %TBSA，一半在前 8 小時給完。",
"c": "第 9 章"
},
"curreri": {
"t": "Curreri 公式",
"d": "成人燒傷熱量：25 kcal × kg ＋ 40 kcal × %TBSA。",
"f": "常高估需要量。",
"c": "第 9 章"
},
"burn": {
"t": "燒燙傷 burns",
"d": "代謝最高的壓力狀態，高峰約第 7～10 天，可達 1.5～2 倍。",
"f": "蛋白 1.5～2.0 g/kg（20～25% 熱量）；補維生素 C、鋅、A；24 小時內管灌。",
"m": "104、105、106、109、110、111 年考。",
"c": "第 9 章"
},
"rq": {
"t": "呼吸商 RQ",
"d": "產生的 CO2 ÷ 消耗的 O2；醣類 1.0、蛋白質 0.8、脂肪 0.7。",
"f": "RQ ＞ 1 表示脂肪新生、過度餵食。",
"m": "105 年：提高醣類不能減輕呼吸負擔。",
"c": "第 10 章"
},
"surfactant": {
"t": "表面張力素 surfactant",
"d": "肺泡分泌的磷脂蛋白質，降低表面張力、防止肺泡塌陷。",
"f": "營養不良時合成減少。",
"c": "第 10 章"
},
"phos": {
"t": "低血磷與呼吸",
"d": "磷是 ATP 和 2,3-DPG 的原料；低血磷造成呼吸肌無力、脫離呼吸器失敗。",
"f": "再餵食時特別要監測。",
"c": "第 10 章"
},
"tb": {
"t": "肺結核 tuberculosis",
"d": "結核桿菌慢性感染：咳嗽、午後低燒、盜汗、體重減輕。",
"f": "熱量 35～40 kcal/kg、蛋白 1.2～1.5 g/kg IBW。",
"m": "108、110、111 年考。",
"c": "第 10 章"
},
"inh": {
"t": "Isoniazid（INH）",
"d": "抗結核藥，是維生素 B6 拮抗劑，可能造成周邊神經炎。",
"f": "補充 B6；避免組織胺高的魚和陳年起司；空腹服用。",
"c": "第 10 章"
},
"copd": {
"t": "慢性阻塞性肺病 COPD",
"d": "慢性支氣管炎和肺氣腫，主要原因吸菸，氣流受阻不完全可逆。",
"f": "呼吸耗能約正常 10 倍（109 年）；體重下降、BMI 低預後差。",
"m": "熱量 30～35 kcal/kg、蛋白 1.2～1.5 g/kg、少量多餐。",
"c": "第 10 章"
},
"puffer": {
"t": "紅喘型與藍腫型",
"d": "肺氣腫型（pink puffer）消瘦、呼吸費力；慢性支氣管炎型（blue bloater）發紺、肺心症水腫。",
"c": "第 10 章"
},
"pcachexia": {
"t": "肺惡病質 pulmonary cachexia",
"d": "COPD 或肺癌病人體重和去脂體重持續流失。",
"f": "是死亡率增加的指標，要維持體重。",
"m": "109 年肺癌題。",
"c": "第 10 章"
},
"asthma": {
"t": "氣喘 asthma",
"d": "支氣管過度反應、可逆的氣道阻塞。",
"f": "肥胖加重；長期類固醇要補鈣和維生素 D（112 年）。",
"m": "110 年：ω-6 不能降喘鳴。",
"c": "第 10 章"
},
"bpd": {
"t": "支氣管肺發育不良 BPD",
"d": "早產兒長期使用呼吸器和高濃度氧後的慢性肺病。",
"f": "高熱量密度、限水；維生素 A 較重要（104 年）。",
"c": "第 10 章"
},
"ards": {
"t": "急性呼吸窘迫症候群 ARDS",
"d": "肺部嚴重發炎、肺泡積水造成嚴重低血氧，常由敗血症、肺炎、吸入、創傷引起。",
"f": "避免過度餵食也避免不足；限水用高濃度配方；補磷。",
"m": "111 年：餵食不足 → 院內感染。",
"c": "第 10 章"
},
"hb": {
"t": "血紅素 hemoglobin",
"d": "4 個含鐵血基質加 4 條球蛋白鏈，運送氧氣。",
"f": "WHO 貧血標準：男 ＜ 13、女 ＜ 12、孕婦 ＜ 11 g/dL。",
"c": "第 11 章"
},
"mcv": {
"t": "平均血球容積 MCV",
"d": "紅血球的平均大小，正常約 80～100 fL。",
"f": "＜ 80 小球性、＞ 100 巨球性。",
"m": "104 年：CBC 項目。",
"c": "第 11 章"
},
"ferritin": {
"t": "血清鐵蛋白 ferritin",
"d": "反映儲存鐵，是缺鐵最早下降的指標。",
"f": "也是急性期蛋白，發炎時假性升高。",
"c": "第 11 章"
},
"tibc": {
"t": "總鐵結合能力與運鐵蛋白飽和度",
"d": "TIBC 反映運鐵蛋白量，缺鐵時升高；TS ＝ 血清鐵 ÷ TIBC，＜ 16% 表示供應不足。",
"f": "慢性病貧血 TIBC 偏低。",
"c": "第 11 章"
},
"hepcidin": {
"t": "鐵調素 hepcidin",
"d": "肝臟分泌、降低腸道鐵吸收和巨噬細胞釋放鐵的荷爾蒙。",
"f": "發炎時增加，造成慢性病貧血。",
"c": "第 11 章"
},
"hemeiron": {
"t": "血基質鐵與非血基質鐵",
"d": "血基質鐵來自肉魚家禽和動物血，吸收 15～35%；非血基質鐵來自植物、蛋、鐵劑，吸收 2～20%，易受飲食影響。",
"f": "維生素 C、MFP 促進；茶咖啡、植酸、鈣、草酸抑制。",
"c": "第 11 章"
},
"ironsupp": {
"t": "鐵劑",
"d": "常用硫酸亞鐵，空腹或兩餐之間吃、配維生素 C。",
"f": "避免和茶、咖啡、牛奶、制酸劑同時吃；黑便正常；恢復後再吃 3 個月。",
"c": "第 11 章"
},
"ceruloplasmin": {
"t": "銅藍蛋白 ceruloplasmin",
"d": "含銅的亞鐵氧化酶，把二價鐵氧化成三價讓鐵能被運送。",
"f": "缺銅（大量鋅、胃繞道、TPN）造成小球性貧血和白血球減少。",
"c": "第 11 章"
},
"b12": {
"t": "維生素 B12 吸收",
"d": "胃酸釋出 → 內在因子結合 → 迴腸末端吸收；只存在動物性食物。",
"f": "缺乏多因吸收問題；有神經症狀；MMA 升高。",
"m": "104、109、112 年考。",
"c": "第 11 章"
},
"folate": {
"t": "葉酸 folate",
"d": "DNA 合成所需；缺乏造成巨球性貧血，沒有神經症狀。",
"f": "大量葉酸會矯正貧血卻掩蓋 B12 缺乏；孕前補 400 µg 預防神經管缺陷。",
"c": "第 11 章"
},
"sideroblastic": {
"t": "鐵芽球性貧血 sideroblastic anemia",
"d": "血基質合成障礙（B6 是 ALA 合成酶輔酶），鐵堆積在粒線體形成環狀鐵芽球。",
"f": "小球性，但血清鐵正常或偏高；原因有 INH、酒精、鉛。",
"c": "第 11 章"
},
"vite": {
"t": "維生素 E 與溶血",
"d": "維生素 E 保護紅血球膜；早產兒缺乏時，配方高 PUFA 加上補鐵會造成溶血性貧血。",
"c": "第 11 章"
},
"g6pd": {
"t": "G6PD 缺乏症（蠶豆症）",
"d": "紅血球缺 G6PD，抗氧化力差，接觸蠶豆、樟腦丸、紫藥水、磺胺類藥物時溶血。",
"m": "109 年：避免磺胺類。",
"c": "第 11 章"
},
"sickle": {
"t": "鐮刀型貧血 sickle cell anemia",
"d": "β 球蛋白第 6 個胺基酸麩胺酸變纈胺酸（HbS），缺氧脫水時紅血球變鐮刀狀、溶血、阻塞血管。",
"f": "多喝水、熱量蛋白足、補葉酸；一般不補鐵。",
"c": "第 11 章"
},
"remodeling": {
"t": "骨骼重塑 bone remodeling",
"d": "蝕骨細胞溶解舊骨（吸收）、造骨細胞做新骨（生成），終身持續。",
"f": "約 30 歲達最高骨量（107 年）；停經後流失加速。",
"c": "第 12 章"
},
"pth": {
"t": "副甲狀腺素 PTH",
"d": "血鈣低時分泌，增加骨吸收、腎臟鈣再吸收、活化維生素 D。",
"f": "過多造成骨質流失。",
"m": "108、112 年考。",
"c": "第 12 章"
},
"osteocalcin": {
"t": "骨鈣素 osteocalcin",
"d": "造骨細胞分泌的骨基質蛋白，需維生素 K 協助 γ-羧化才能和鈣結合。",
"m": "105、110 年：維生素 K。",
"c": "第 12 章"
},
"osteoporosis": {
"t": "骨質疏鬆症 osteoporosis",
"d": "骨量減少、微細結構破壞，骨骼變脆易骨折；DXA T 分數 ≤ －2.5。",
"f": "鈣 1,000 mg、維生素 D、負重運動、戒菸限酒。",
"m": "106、109 年考運動。",
"c": "第 12 章"
},
"calsupp": {
"t": "鈣片 calcium supplement",
"d": "碳酸鈣含鈣 40%，需胃酸、隨餐吃；檸檬酸鈣空腹可吸收。",
"f": "每次 ≤ 500 mg；和鐵劑、甲狀腺素錯開。",
"c": "第 12 章"
},
"bisphos": {
"t": "雙磷酸鹽類 bisphosphonates",
"d": "抑制蝕骨細胞的骨鬆藥（alendronate 等）。",
"f": "早上空腹、大杯白開水、服藥後坐站 30 分鐘、30～60 分鐘內不進食。",
"c": "第 12 章"
},
"oa": {
"t": "退化性關節炎 OA",
"d": "關節軟骨磨損退化，常見膝、髖等承重關節。",
"f": "最主要營養目標：達到並維持理想體重（104、109 年）。",
"m": "嚴重度看日常生活活動（107 年）。",
"c": "第 12 章"
},
"ra": {
"t": "類風濕性關節炎 RA",
"d": "自體免疫的滑膜發炎，對稱小關節、晨僵 ＞ 1 小時，常合併乾燥症。",
"f": "高 ω-3、地中海飲食；methotrexate 補葉酸。",
"m": "104、106 年考。",
"c": "第 12 章"
},
"uricacid": {
"t": "尿酸 uric acid",
"d": "普林代謝最終產物，由黃嘌呤氧化酶催化產生；約 2/3 經腎臟排出。",
"f": "＞ 7.0 mg/dL 為高尿酸血症。",
"m": "酒精、酮體、乳酸和尿酸競爭排泄。",
"c": "第 12 章"
},
"gout": {
"t": "痛風 gout",
"d": "尿酸鈉結晶沉積引起的關節炎，典型發作在大腳趾第一蹠趾關節，晚期有痛風石。",
"f": "減重（不可斷食）、多喝水、限酒、少果糖、適量肉海鮮、低脂奶蛋。",
"m": "105 年：急性期吃蛋和奶。",
"c": "第 12 章"
},
"allopurinol": {
"t": "Allopurinol",
"d": "黃嘌呤氧化酶抑制劑，減少尿酸生成。",
"f": "同類有 febuxostat；促排藥有 probenecid、benzbromarone（要多喝水）。",
"c": "第 12 章"
},
"thyroid": {
"t": "甲狀腺素 T4、T3",
"d": "用碘和酪胺酸合成；T3 活性強，多由 T4 在周邊脫碘（需硒）。",
"f": "提高代謝率、產熱、生長發育；碘 150 µg/天。",
"m": "TRH → TSH → T4、T3，負回饋。",
"c": "第 12 章"
},
"hyperthy": {
"t": "甲狀腺機能亢進 hyperthyroidism",
"d": "最常見葛瑞夫茲氏病；代謝加快：食慾增加體重下降、怕熱、心悸、腹瀉、骨流失、突眼。",
"f": "熱量蛋白增加、鈣 D、避免高碘、少咖啡因；放射碘治療前低碘飲食。",
"c": "第 12 章"
},
"hypothy": {
"t": "甲狀腺機能低下 hypothyroidism",
"d": "最常見橋本氏甲狀腺炎；代謝變慢：體重增加、怕冷、便秘、膽固醇高、黏液性水腫。",
"f": "控熱量、纖維；levothyroxine 空腹吃，和鈣、鐵、黃豆、咖啡錯開 4 小時。",
"m": "106 年：不易減重。",
"c": "第 12 章"
},
"cortisol": {
"t": "皮質醇 cortisol",
"d": "腎上腺皮質分泌的糖皮質素：升血糖、分解蛋白質脂肪、抗發炎、抗壓力，受 ACTH 調節。",
"f": "醛固酮則留鈉、留水、排鉀。",
"c": "第 12 章"
},
"cushing": {
"t": "庫欣氏症候群 Cushing's syndrome",
"d": "皮質醇長期過多，最常見原因是長期使用類固醇。",
"f": "向心性肥胖、月亮臉、水牛肩、紫紋、高血糖、高血壓、低血鉀、骨鬆、肌肉萎縮；控糖限鈉增鉀高蛋白鈣 D。",
"c": "第 12 章"
},
"addison": {
"t": "艾迪生氏症 Addison's disease",
"d": "原發性腎上腺機能不全，多為自體免疫；皮質醇和醛固酮都不足。",
"f": "低血糖、低鈉高鉀、低血壓、色素沉著；足夠鈉和水、規律進食、壓力時加藥。",
"c": "第 12 章"
},
"growthchart": {
"t": "生長曲線 growth chart",
"d": "依年齡畫出體重、身長（身高）、頭圍、BMI 的百分位線；台灣 0～5 歲用 WHO 標準。",
"f": "重點是趨勢；向下跨越兩條百分位線要警覺生長遲緩。",
"c": "第 13 章"
},
"correctedage": {
"t": "矯正年齡 corrected age",
"d": "實際年齡 －（40 週 － 出生妊娠週數），早產兒評估生長發展用到 2～3 歲。",
"c": "第 13 章"
},
"stunting": {
"t": "發育遲緩與消瘦 stunting、wasting",
"d": "年齡別身高低＝長期營養不良（stunting）；身高別體重低＝急性營養不良（wasting）。",
"c": "第 13 章"
},
"hollidayseg": {
"t": "兒童水分需要量（Holliday-Segar）",
"d": "前 10 kg 每公斤 100 mL、第 11～20 kg 每公斤 50 mL、超過 20 kg 每公斤 20 mL。",
"c": "第 13 章"
},
"cp": {
"t": "腦性麻痺 cerebral palsy",
"d": "腦部損傷造成動作障礙，常影響口腔運動：吸吮吞嚥困難、嗆咳、流口水、逆流、便秘。",
"f": "痙攣型耗能較高、低張型較低。",
"m": "104、112 年考。",
"c": "第 13 章"
},
"down": {
"t": "唐氏症 Down syndrome",
"d": "第 21 對染色體三體，肌張力低、身材矮、代謝率低、易肥胖，常合併心臟病和甲狀腺低下。",
"f": "熱量依身高估算（112 年）。",
"c": "第 13 章"
},
"pku": {
"t": "苯酮尿症 PKU",
"d": "苯丙胺酸羥化酶缺乏，苯丙胺酸無法轉成酪胺酸。",
"f": "限制苯丙胺酸、補充酪胺酸（110 年）、不用阿斯巴甜，終身控制。",
"c": "第 13 章"
},
"galactosemia": {
"t": "半乳糖血症 galactosemia",
"d": "半乳糖無法轉成葡萄糖。",
"f": "終身不吃乳糖和半乳糖，改黃豆配方；不需低蛋白（109 年）。",
"c": "第 13 章"
},
"msud": {
"t": "楓糖尿症 MSUD",
"d": "支鏈胺基酸的酮酸無法分解，尿有楓糖漿味。",
"f": "限制支鏈胺基酸的特殊配方。",
"c": "第 13 章"
},
"gsd": {
"t": "肝醣儲積症第 I 型 GSD I",
"d": "葡萄糖-6-磷酸酶缺乏，肝醣無法分解成葡萄糖，易低血糖。",
"f": "頻繁進食、夜間灌食或生玉米澱粉；不是限醣（111 年）。",
"c": "第 13 章"
},
"lbw": {
"t": "低出生體重 LBW",
"d": "LBW ＜ 2,500 g、VLBW ＜ 1,500 g、ELBW ＜ 1,000 g（110 年）；早產 ＜ 37 週。",
"f": "小於妊娠年齡：體重低於同週數第 10 百分位。",
"c": "第 13 章"
},
"nec": {
"t": "壞死性腸炎 NEC",
"d": "早產兒腸道缺血、感染造成腸壁壞死，表現腹脹、膽汁性殘餘、血便。",
"f": "母乳可降低風險。",
"c": "第 13 章"
},
"hmf": {
"t": "母乳強化劑 HMF",
"d": "加入母乳中補充蛋白質、鈣、磷、熱量等，供早產兒追趕生長。",
"f": "無母乳時用早產兒配方（約 24 kcal/oz）。",
"c": "第 13 章"
},
"trophic": {
"t": "微量灌食 trophic feeding",
"d": "早產兒早期給少量母乳（約 10～20 mL/kg/天），刺激腸道成熟，不以營養為目的。",
"f": "之後每天增加 20～30 mL/kg。",
"c": "第 13 章"
},
"mbd": {
"t": "早產兒代謝性骨病",
"d": "鈣磷不足造成骨礦化不良：血磷低、鹼性磷酸酶很高。",
"f": "母乳強化、早產兒配方提高鈣磷。",
"c": "第 13 章"
},
"compfood": {
"t": "副食品 complementary foods",
"d": "4～6 個月開始；先給高鐵食物，一次一種觀察 3～5 天，質地由泥狀到碎末、小丁、家常軟食。",
"f": "1 歲前不吃蜂蜜、鮮奶不當主食、不加鹽糖、不喝果汁。",
"c": "第 13 章"
},
"adme": {
"t": "藥物動力學 ADME",
"d": "吸收、分布、代謝、排泄；身體怎麼處理藥物。",
"f": "口服最容易和食物交互作用（106 年）。",
"m": "藥效學則是藥物怎麼作用在身體。",
"c": "第 14 章"
},
"cyp": {
"t": "細胞色素 P450 CYP",
"d": "肝臟和小腸的藥物代謝酵素家族。",
"f": "葡萄柚抑制 CYP3A4；炭烤、十字花科誘導 CYP1A2；聖約翰草誘導 CYP3A4。",
"c": "第 14 章"
},
"grapefruit": {
"t": "葡萄柚交互作用",
"d": "呋喃香豆素不可逆抑制小腸 CYP3A4，使 felodipine、simvastatin、cyclosporine 等血中濃度升高。",
"f": "作用持續 24～72 小時，錯開時間無效，要避免。",
"c": "第 14 章"
},
"maoi": {
"t": "MAOI 與酪胺",
"d": "單胺氧化酶抑制劑抑制酪胺分解，吃高酪胺食物引起高血壓危象。",
"f": "避免陳年起司、醃燻肉、醬油味噌、醃魚、過熟水果、生啤酒紅酒。",
"m": "104 年：高血壓。",
"c": "第 14 章"
},
"warfarin": {
"t": "Warfarin 與維生素 K",
"d": "warfarin 是維生素 K 拮抗劑，維生素 K 攝取突然增加會降低藥效。",
"f": "綠色蔬菜不必禁止，每天攝取量要穩定；魚油、E、銀杏增加出血。",
"m": "111 年：維生素 K。",
"c": "第 14 章"
},
"ldopa": {
"t": "L-dopa 與 B6、蛋白質",
"d": "大量 B6 使 L-dopa 在周邊脫羧，進入腦部減少；蛋白質的大中性胺基酸競爭吸收。",
"f": "避免過量 B6；飯前 30～60 分鐘吃；可做蛋白質重新分配。",
"m": "104、105、108 年考。",
"c": "第 14 章"
},
"chelation": {
"t": "螯合 chelation",
"d": "四環黴素、quinolone 類和鈣、鎂、鐵、鋅結合，雙方吸收都下降。",
"f": "和乳品、鈣片、鐵劑、制酸劑間隔 2 小時以上。",
"c": "第 14 章"
},
"urineph": {
"t": "尿液酸鹼與藥物排泄",
"d": "未解離的藥物才能被腎小管再吸收。",
"f": "鹼性尿：弱鹼性藥再吸收增加、弱酸性藥排出增加。",
"m": "106 年：鹼性食物增加藥物再吸收。",
"c": "第 14 章"
},
"lithium": {
"t": "鋰鹽與鈉",
"d": "鋰和鈉在腎臟以同樣方式再吸收；低鈉、脫水時鋰滯留造成中毒。",
"f": "鈉和水分攝取要穩定。",
"c": "第 14 章"
},
"disulfiram": {
"t": "類戒酒反應 disulfiram-like reaction",
"d": "metronidazole、部分頭孢菌素、chlorpropamide 抑制乙醛去氫酶，喝酒後乙醛堆積：臉紅、頭痛、嘔吐、心悸。",
"f": "服藥期間和停藥後數天不喝酒。",
"c": "第 14 章"
},
"polypharm": {
"t": "多重用藥 polypharmacy",
"d": "同時使用多種藥物（常指 5 種以上），老年人常見。",
"f": "老人肝質量和血流、腎功能、體水、白蛋白下降，交互作用風險高（109 年）。",
"c": "第 14 章"
},
"eninc": {
"t": "管灌藥物不相容",
"d": "物理性（結塊沉澱）、製藥性（磨碎緩釋腸溶劑型）、生理性（山梨醇、高滲透壓腹瀉）、藥物動力性（phenytoin、quinolone 吸收下降）。",
"f": "一藥一管、前後沖 15～30 mL 水、不加入灌食袋。",
"c": "第 14 章"
},
"phenytoin": {
"t": "Phenytoin",
"d": "抗癲癇藥，治療範圍窄；和管灌配方結合使血中濃度下降。",
"f": "給藥前後停灌 1～2 小時、監測濃度；長期使用缺維生素 D、葉酸。",
"c": "第 14 章"
},
"digoxin": {
"t": "Digoxin",
"d": "強心劑，治療範圍窄。",
"f": "和高麩皮飲食同時吃藥效下降（104 年）；中毒時食慾差、噁心；低血鉀增加毒性。",
"c": "第 14 章"
}
};
const GL_ALIAS = {"體位測量": "anthro", "膝長": "kh", "膝高": "kh", "展臂長": "armspan", "臂長": "armspan", "BMI": "bmi", "身體質量指數": "bmi", "重高指數": "wli", "WLI": "wli", "ESPEN": "espen", "腰臀圍比": "whr", "WHR": "whr", "腰圍": "waist", "腹部肥胖": "waist", "中央型肥胖": "waist", "上臂圍": "mac", "上臂環圍": "mac", "臂中圍": "mac", "MAC": "mac", "三頭肌皮脂厚度": "tsf", "皮脂厚度": "tsf", "TSF": "tsf", "測徑器": "tsf", "皮層厚度": "tsf", "上臂肌圍": "mamc", "上臂肌肉環圍": "mamc", "MAMC": "mamc", "體組成": "bodycomp", "人體組成": "bodycomp", "生物阻抗分析": "bia", "BIA": "bia", "雙能 X 光吸收測量": "dxa", "DXA": "dxa", "肌少症": "sarcopenia", "臟器蛋白": "visceral", "肝臟蛋白": "visceral", "半衰期": "halflife", "白蛋白": "albumin", "Alb": "albumin", "生理池": "pool", "body pool": "pool", "轉鐵蛋白": "transferrin", "前白蛋白": "prealbumin", "轉甲狀腺素蛋白": "prealbumin", "視網醇結合蛋白": "rbp", "RBP": "rbp", "C 反應蛋白": "crp", "CRP": "crp", "介白質-6": "il6", "總膽固醇": "chol", "瘦肌肉群": "lbm", "瘦體組織": "lbm", "LBM": "lbm", "肌酸酐": "creatinine", "肌酸酐身高指數": "chi", "肌酸酐高度指標": "chi", "CHI": "chi", "氮平衡": "nbal", "尿液尿素氮": "uun", "尿素氮": "uun", "UUN": "uun", "總淋巴計數": "tlc", "總淋巴球數": "tlc", "TLC": "tlc", "皮膚敏感測試": "dh", "延遲性皮膚敏感測試": "dh", "無反應": "anergy", "anergy": "anergy", "缺鐵性貧血": "ida", "低色素小血球型貧血": "ida", "小球性貧血": "ida", "巨母紅血球型貧血": "mega", "巨球性貧血": "mega", "溶血性貧血": "hemolytic", "地中海型貧血": "thal", "海洋性貧血": "thal", "湯匙狀指甲": "koilonychia", "匙狀甲": "koilonychia", "口角炎": "cheilosis", "口唇炎": "cheilosis", "24 小時回憶法": "recall24", "二十四小時回憶法": "recall24", "24 小時飲食回憶": "recall24", "典型飲食模式": "dhist", "飲食史": "dhist", "食物頻率調查": "ffq", "食物頻率問卷": "ffq", "飲食頻率": "ffq", "FFQ": "ffq", "食物日誌": "frecord", "飲食日誌": "frecord", "飲食日記": "frecord", "食物盤存法": "inventory", "食物進出稱重法": "inventory", "營養照護流程": "ncp", "NCP": "ncp", "NCPM": "ncp", "營養照護模式": "ncp", "NCPT": "ncpt", "IDNT": "ncpt", "營養篩選": "screening", "成果管理系統": "outcome", "MUST": "must", "營養不良通用篩選工具": "must", "MNA": "mna", "MNA-SF": "mna", "迷你營養評估": "mna", "NSI": "nsi", "DETERMINE": "nsi", "SGA": "sga", "主觀整體評估": "sga", "MST": "mst", "營養不良篩檢工具": "mst", "營養評估": "na", "營養診斷": "nd", "PES": "pes", "營養介入": "ni", "營養監測與評值": "nme", "監測與評值": "nme", "監控與評估": "nme", "SOAP": "soap", "ADIME": "adime", "IER": "ier", "Focus/DAR": "dar", "DAR": "dar", "焦點詞句": "dar", "主觀資料": "subj", "客觀資料": "obj", "OHA": "oha", "腸道營養": "en", "管灌": "en", "管灌食": "en", "灌食": "en", "靜脈營養": "pn", "中央靜脈營養": "tpn", "Seldinger": "seldinger", "腸音": "bowelsound", "排氣": "bowelsound", "小腸灌食": "smallbowel", "胃造瘻": "gastrostomy", "胃造瘻術": "gastrostomy", "PEG": "gastrostomy", "空腸造瘻": "jejunostomy", "空腸造瘻術": "jejunostomy", "PEJ": "jejunostomy", "吸入性肺炎": "aspiration", "鼻胃管": "ngt", "鼻十二指腸管": "ngt", "鼻空腸管": "ngt", "聚合配方": "polymeric", "單體配方": "elemental", "元素配方": "elemental", "單素配方": "modular", "特殊疾病配方": "special", "中鏈三酸甘油酯": "mct", "中鏈脂肪酸": "mct", "MCT": "mct", "長鏈脂肪酸": "lct", "LCT": "lct", "滲透壓": "osm", "mOsm/kg": "osm", "kcal/mL": "kcalml", "熱量密度": "kcalml", "支鏈胺基酸": "bcaa", "麥芽糊精": "maltodextrin", "理想體重": "ibw", "IBW": "ibw", "平常體重": "ubw", "%UBW": "ubw", "體重減輕百分比": "ubw", "小腿圍": "calf", "SARC-F": "calf", "AWGS": "calf", "GLIM": "glim", "NRS-2002": "nrs", "NUTRIC": "nrs", "醫院常規飲食": "hospdiet", "清流質": "hospdiet", "全流質": "hospdiet", "半流質": "hospdiet", "軟質飲食": "hospdiet", "持續品質改善": "cqi", "CQI": "cqi", "批式灌食": "bolus", "間歇灌食": "intermittent", "間歇式灌食": "intermittent", "間歇式重力灌食": "intermittent", "連續灌食": "continuous", "連續式灌食": "continuous", "連續性灌食": "continuous", "循環灌食": "cyclic", "cyclic": "cyclic", "胃殘餘量": "grv", "胃殘留量": "grv", "GRV": "grv", "再餵食症候群": "refeed", "復食症候群": "refeed", "周邊靜脈營養": "ppn", "PPN": "ppn", "全靜脈營養": "tpn", "TPN": "tpn", "脂肪乳劑": "lipidem", "必需脂肪酸缺乏": "efad", "轉換餵食": "transition", "胃空腸雙腔管": "gjtube", "雙腔管": "gjtube", "去脂質量": "ffm", "FFM": "ffm", "脂肪質量": "ffm", "水中秤重": "siri", "Siri 公式": "siri", "密度法": "siri", "四分法": "fourcomp", "四成分": "fourcomp", "蘋果型": "android", "西洋梨型": "android", "上半身型": "android", "內胚型": "somatotype", "中胚型": "somatotype", "外胚型": "somatotype", "棕色脂肪": "bat", "白色脂肪": "bat", "UCP1": "bat", "瘦體素": "leptin", "leptin": "leptin", "飢餓素": "ghrelin", "ghrelin": "ghrelin", "脂締素": "adiponectin", "下視丘": "hypothal", "代謝症候群": "metsyn", "極低熱量飲食": "vlcd", "VLCD": "vlcd", "低熱量飲食": "vlcd", "南灘飲食": "southbeach", "South Beach": "southbeach", "生酮飲食": "keto", "Atkins": "keto", "自我監測": "selfmon", "刺激控制": "stimctrl", "orlistat": "orlistat", "羅鮮子": "orlistat", "GLP-1": "glp1", "善纖達": "glp1", "週纖達": "glp1", "減重手術": "bariatric", "胃繞道": "bariatric", "胃袖狀切除": "bariatric", "停滯期": "plateau", "plateau": "plateau", "體重不足": "underweight", "體重過輕": "underweight", "神經性厭食症": "an", "厭食症": "an", "anorexia nervosa": "an", "神經性暴食症": "bn", "暴食症": "bn", "bulimia nervosa": "bn", "嗜食症": "bed", "Russell 徵象": "russell", "胎毛": "lanugo", "高胡蘿蔔素血症": "carotenemia", "脂肪細胞增生": "hyperplasia", "脂肪細胞肥大": "hyperplasia", "hyperplasia": "hyperplasia", "高血壓": "htn", "本態性高血壓": "htn", "原發性高血壓": "htn", "續發性高血壓": "htn", "722 原則": "bp722", "722原則": "bp722", "RAAS": "raas", "腎素": "raas", "血管收縮素 II": "raas", "醛固酮": "raas", "左心室肥大": "lvh", "LVH": "lvh", "DASH": "dash", "得舒飲食": "dash", "OmniHeart": "dash", "限鈉飲食": "lowna", "低鈉鹽": "lowna", "極低鈉": "lowna", "脂蛋白": "lipoprotein", "乳糜微粒": "cm", "VLDL": "vldl", "LDL": "ldl", "LDL-C": "ldl", "低密度脂蛋白": "ldl", "HDL": "hdl", "HDL-C": "hdl", "高密度脂蛋白": "hdl", "表面蛋白": "apo", "脂蛋白元": "apo", "apoC-II": "apo", "apoB-100": "apo", "apoA-I": "apo", "脂蛋白脂解酶": "lpl", "LPL": "lpl", "LCAT": "lpl", "Fredrickson": "fredrickson", "家族性高膽固醇血症": "fredrickson", "家族性合併高脂血症": "fredrickson", "反式脂肪": "trans", "反式脂肪酸": "trans", "植物固醇": "sterol", "植物甾烷醇": "sterol", "水溶性纖維": "solfiber", "纖維素": "solfiber", "動脈粥狀硬化": "athero", "脂肪紋": "athero", "泡沫細胞": "foam", "氧化 LDL": "foam", "冠心病": "chd", "冠狀動脈心臟病": "chd", "急性冠心症": "chd", "心肌梗塞": "chd", "Statin": "statin", "statin": "statin", "HMG-CoA 還原酶": "statin", "同半胱胺酸": "hcy", "心臟衰竭": "hf", "心衰竭": "hf", "NYHA": "nyha", "心臟惡病質": "ccx", "乾體重": "drywt", "乳糜胸": "chylo", "心臟移植": "htx", "治療性生活型態改變": "tlcdiet", "TLC 飲食": "tlcdiet", "關華豆膠": "guar", "guar gum": "guar", "瓜爾豆膠": "guar", "Olestra": "olestra", "代油": "olestra", "代糖": "sweetener", "阿斯巴甜": "sweetener", "糖精": "sweetener", "蔗糖素": "sweetener", "甜菊糖": "sweetener", "紐甜": "sweetener", "胃食道逆流": "gerd", "GERD": "gerd", "下食道括約肌": "gerd", "吞嚥困難": "dysphagia", "IDDSI": "dysphagia", "消化性潰瘍": "pud", "十二指腸潰瘍": "pud", "幽門螺旋桿菌": "pud", "萎縮性胃炎": "atrophic", "內在因子": "atrophic", "胃輕癱": "gastroparesis", "傾食症候群": "dumping", "胃切除": "gastrectomy", "全胃切除": "gastrectomy", "滲透性腹瀉": "diarrheatype", "分泌性腹瀉": "diarrheatype", "FODMAP": "fodmap", "腸躁症": "fodmap", "乳糖不耐": "lactose", "乳糖不耐症": "lactose", "乳糖酶": "lactose", "乳糜瀉": "celiac", "麩質": "celiac", "克隆氏症": "crohn", "發炎性腸道疾病": "crohn", "潰瘍性結腸炎": "uc", "憩室症": "diverticulosis", "憩室炎": "diverticulosis", "脂肪痢": "steatorrhea", "吸收不良": "steatorrhea", "小腸細菌過度增生": "sibo", "SIBO": "sibo", "盲端": "sibo", "短腸症": "sbs", "短腸症候群": "sbs", "迴腸造口": "ostomy", "結腸造口": "ostomy", "瘻管": "ostomy", "病毒性肝炎": "hepatitis", "猛爆性肝炎": "hepatitis", "乙醛": "alcliver", "酒精性肝病": "alcliver", "酒精性肝炎": "alcliver", "魏尼克氏腦病變": "alcliver", "肝硬化": "cirrhosis", "腹水": "cirrhosis", "食道靜脈曲張": "cirrhosis", "肝性腦病變": "he", "肝昏迷": "he", "乳果糖": "he", "芳香族胺基酸": "he", "威爾森氏症": "wilson", "膽結石": "gallstone", "膽囊炎": "gallstone", "胰臟炎": "pancreatitis", "急性胰臟炎": "pancreatitis", "慢性胰臟炎": "pancreatitis", "囊性纖維化": "cf", "胰島素": "insulin", "β 細胞": "insulin", "GLUT4": "glut4", "逆調節荷爾蒙": "counterreg", "逆調節激素": "counterreg", "升糖素": "counterreg", "第 1 型糖尿病": "t1dm", "第一型糖尿病": "t1dm", "LADA": "t1dm", "第 2 型糖尿病": "t2dm", "第二型糖尿病": "t2dm", "胰島素阻抗": "t2dm", "妊娠糖尿病": "gdm", "妊娠性糖尿病": "gdm", "巨嬰症": "gdm", "OGTT": "ogtt", "葡萄糖耐受性不良": "ogtt", "葡萄糖耐量異常": "ogtt", "IGT": "ogtt", "HbA1c": "hba1c", "糖化血色素": "hba1c", "果糖胺": "hba1c", "糖尿病前期": "prediabetes", "空腹血糖偏高": "prediabetes", "IFG": "prediabetes", "DPP": "prediabetes", "醣類計算": "carbcount", "醣類份數": "carbcount", "carbohydrate counting": "carbcount", "升糖指數": "gi", "升糖負荷": "gi", "GI": "gi", "糖醇": "sugaralcohol", "山梨醇": "sugaralcohol", "木糖醇": "sugaralcohol", "metformin": "metformin", "雙胍類": "metformin", "biguanide": "metformin", "磺醯尿素類": "su", "sulfonylurea": "su", "meglitinide": "su", "acarbose": "acarbose", "α-葡萄糖苷酶抑制劑": "acarbose", "DPP-4": "dpp4", "腸泌素": "dpp4", "SGLT2": "sglt2", "canagliflozin": "sglt2", "GLP-1 受體促效劑": "glp1ra", "NPH": "nph", "中效胰島素": "nph", "速效胰島素": "nph", "長效胰島素": "nph", "短效胰島素": "nph", "胰島素與醣類比": "icr", "ICR": "icr", "校正係數": "icr", "低血糖": "hypo", "15-15 原則": "hypo", "低血糖無感症": "hypo", "酮酸中毒": "dka", "糖尿病酮酸中毒": "dka", "DKA": "dka", "酮體": "dka", "Kussmaul": "dka", "HHS": "hhs", "高血糖高滲透壓狀態": "hhs", "高滲透壓": "hhs", "黎明現象": "dawn", "Somogyi": "somogyi", "反彈性高血糖": "somogyi", "視網膜病變": "dmcomp", "糖尿病腎病變": "dmcomp", "神經病變": "dmcomp", "糖尿病足": "dmcomp", "腎元": "nephron", "腎絲球": "nephron", "腎小管": "nephron", "腎絲球過濾率": "gfr", "GFR": "gfr", "eGFR": "gfr", "肌酸酐清除率": "gfr", "BUN": "bun", "血中尿素氮": "bun", "氮血症": "azotemia", "尿毒症": "azotemia", "uremia": "azotemia", "紅血球生成素": "epo", "EPO": "epo", "腎性貧血": "epo", "腎病症候群": "nephrotic", "腎炎症候群": "nephritic", "腎絲球腎炎": "nephritic", "慢性腎臟病": "ckd", "CKD": "ckd", "低蛋白飲食": "ckd", "低氮澱粉": "lowN", "澄粉": "lowN", "冬粉": "lowN", "高生物價蛋白質": "hbv", "高生物價": "hbv", "HBV": "hbv", "CKD-MBD": "ckdmbd", "磷結合劑": "ckdmbd", "次發性副甲狀腺亢進": "ckdmbd", "腎性骨病變": "ckdmbd", "血液透析": "hd", "洗腎": "hd", "HD": "hd", "動靜脈瘻管": "hd", "腹膜透析": "pd", "CAPD": "pd", "APD": "pd", "PD": "pd", "腹膜炎": "pd", "透析乾體重": "drywt2", "急性腎損傷": "aki", "急性腎衰竭": "aki", "AKI": "aki", "ATN": "aki", "急性腎小管壞死": "aki", "腎前性": "aki", "CRRT": "crrt", "CVVH": "crrt", "連續性腎臟替代療法": "crrt", "腎臟移植": "ktx", "腎移植": "ktx", "cyclosporine": "ktx", "免疫抑制劑": "ktx", "糖尿病腎臟病": "dkd", "微量白蛋白尿": "dkd", "UACR": "dkd", "草酸鈣結石": "caox", "草酸": "caox", "腎結石": "caox", "尿路結石": "caox", "尿酸結石": "uastone", "胱胺酸結石": "cystine", "胱胺酸尿症": "cystine", "磷酸氨鎂結石": "struvite", "感染性結石": "struvite", "鹿角狀結石": "struvite", "致癌三階段": "carcinogenesis", "促進期": "carcinogenesis", "TNM": "tnm", "黃麴毒素": "aflatoxin", "亞硝胺": "nitrosamine", "亞硝酸鹽": "nitrosamine", "異環胺": "hca", "多環芳香烴": "hca", "苯駢芘": "hca", "HCAs": "hca", "PAHs": "hca", "WCRF": "wcrf", "AICR": "wcrf", "癌症預防建議": "wcrf", "惡病質": "cachexia", "癌症惡病質": "cachexia", "前惡病質": "cachexia", "頑固性惡病質": "cachexia", "TNF-α": "cytokine", "IL-6": "cytokine", "PIF": "cytokine", "LMF": "cytokine", "細胞激素": "cytokine", "Cori 循環": "cori", "Warburg 效應": "cori", "學習性食物嫌惡": "aversion", "食物嫌惡": "aversion", "味覺改變": "aversion", "口腔黏膜炎": "mucositis", "黏膜炎": "mucositis", "口乾症": "mucositis", "放射性腸炎": "radenteritis", "cisplatin": "cisplatin", "順鉑": "cisplatin", "GVHD": "gvhd", "移植物對抗宿主疾病": "gvhd", "骨髓移植": "gvhd", "造血幹細胞移植": "gvhd", "低菌飲食": "neutropenicdiet", "嗜中性球低下": "neutropenicdiet", "PG-SGA": "pgsga", "口服營養補充品": "ons", "口服營養品": "ons", "ONS": "ons", "EPA": "ons", "安寧緩和療護": "palliative", "舒緩治療": "palliative", "舒適餵食": "palliative", "palliative care": "palliative", "退潮期": "ebbflow", "漲潮期": "ebbflow", "ebb": "ebbflow", "flow": "ebbflow", "壓力荷爾蒙": "stresshormone", "兒茶酚胺": "stresshormone", "壓力性高血糖": "stresshormone", "急性期蛋白": "app", "負急性期蛋白": "app", "SIRS": "sirs", "全身性發炎反應症候群": "sirs", "敗血症": "sepsis", "敗血性休克": "sepsis", "Sepsis-3": "sepsis", "MODS": "mods", "多重器官衰竭": "mods", "腸道假說": "guthyp", "細菌移位": "guthyp", "腸道屏障": "guthyp", "間接熱量測定": "ic", "間接熱量計": "ic", "過度餵食": "overfeed", "overfeeding": "overfeed", "permissive underfeeding": "obeseicu", "低熱量高蛋白": "obeseicu", "早期腸道營養": "earlyen", "早期灌食": "earlyen", "免疫營養": "immunonut", "免疫調節配方": "immunonut", "免疫營養配方": "immunonut", "麩醯胺酸": "glutamine", "精胺酸": "glutamine", "條件式必需胺基酸": "glutamine", "頭部受傷": "tbi", "頭部外傷": "tbi", "創傷性腦損傷": "tbi", "propofol": "tbi", "ERAS": "eras", "加速康復外科": "eras", "醣類負荷": "eras", "九法則": "ruleof9", "體表面積": "ruleof9", "TBSA": "ruleof9", "%TBSA": "ruleof9", "Parkland": "parkland", "輸液復甦": "parkland", "Curreri": "curreri", "燒傷": "burn", "燒燙傷": "burn", "三度燒傷": "burn", "硝酸銀": "burn", "呼吸商": "rq", "RQ": "rq", "表面張力素": "surfactant", "低血磷": "phos", "3-DPG": "phos", "肺結核": "tb", "結核病": "tb", "INH": "inh", "isoniazid": "inh", "rifampin": "inh", "慢性阻塞性肺病": "copd", "慢性阻塞性肺疾病": "copd", "COPD": "copd", "肺氣腫": "copd", "慢性支氣管炎": "copd", "紅喘型": "puffer", "藍腫型": "puffer", "pink puffer": "puffer", "blue bloater": "puffer", "肺心症": "puffer", "肺惡病質": "pcachexia", "肺惡病質症候群": "pcachexia", "氣喘": "asthma", "支氣管過度反應": "asthma", "支氣管肺發育不良": "bpd", "BPD": "bpd", "ARDS": "ards", "急性呼吸窘迫症候群": "ards", "呼吸衰竭": "ards", "呼吸器": "ards", "血紅素": "hb", "Hb": "hb", "血球容積比": "hb", "Hct": "hb", "MCV": "mcv", "平均血球容積": "mcv", "MCH": "mcv", "MCHC": "mcv", "RDW": "mcv", "CBC": "mcv", "全血球計數": "mcv", "鐵蛋白": "ferritin", "ferritin": "ferritin", "儲存鐵": "ferritin", "TIBC": "tibc", "總鐵結合能力": "tibc", "運鐵蛋白飽和度": "tibc", "FEP": "tibc", "ZPP": "tibc", "原紫質": "tibc", "鐵調素": "hepcidin", "hepcidin": "hepcidin", "慢性病貧血": "hepcidin", "血基質鐵": "hemeiron", "非血基質鐵": "hemeiron", "MFP": "hemeiron", "植酸": "hemeiron", "單寧": "hemeiron", "鐵劑": "ironsupp", "硫酸亞鐵": "ironsupp", "銅藍蛋白": "ceruloplasmin", "缺銅性貧血": "ceruloplasmin", "維生素 B12": "b12", "B12": "b12", "惡性貧血": "b12", "甲基丙二酸": "b12", "MMA": "b12", "Schilling": "b12", "葉酸": "folate", "神經管缺陷": "folate", "methotrexate": "folate", "鐵芽球性貧血": "sideroblastic", "ALA 合成酶": "sideroblastic", "維生素 E 缺乏": "vite", "G6PD": "g6pd", "蠶豆症": "g6pd", "鐮刀型貧血": "sickle", "HbS": "sickle", "骨骼重塑": "remodeling", "蝕骨細胞": "remodeling", "造骨細胞": "remodeling", "骨質高峰": "remodeling", "最高骨量": "remodeling", "副甲狀腺素": "pth", "PTH": "pth", "降鈣素": "pth", "骨鈣素": "osteocalcin", "osteocalcin": "osteocalcin", "骨質疏鬆症": "osteoporosis", "骨質疏鬆": "osteoporosis", "T 分數": "osteoporosis", "骨量減少": "osteoporosis", "碳酸鈣": "calsupp", "檸檬酸鈣": "calsupp", "鈣片": "calsupp", "雙磷酸鹽": "bisphos", "alendronate": "bisphos", "退化性關節炎": "oa", "骨關節炎": "oa", "OA": "oa", "類風濕性關節炎": "ra", "RA": "ra", "乾燥症": "ra", "尿酸": "uricacid", "高尿酸血症": "uricacid", "黃嘌呤氧化酶": "uricacid", "普林": "uricacid", "痛風": "gout", "痛風石": "gout", "足痛風": "gout", "allopurinol": "allopurinol", "febuxostat": "allopurinol", "probenecid": "allopurinol", "colchicine": "allopurinol", "秋水仙素": "allopurinol", "甲狀腺素": "thyroid", "T4": "thyroid", "T3": "thyroid", "TSH": "thyroid", "TRH": "thyroid", "碘": "thyroid", "甲狀腺機能亢進": "hyperthy", "甲狀腺亢進": "hyperthy", "葛瑞夫茲氏病": "hyperthy", "Graves": "hyperthy", "甲狀腺機能低下": "hypothy", "甲狀腺低下": "hypothy", "橋本氏甲狀腺炎": "hypothy", "levothyroxine": "hypothy", "甲狀腺腫": "hypothy", "呆小症": "hypothy", "皮質醇": "cortisol", "糖皮質素": "cortisol", "ACTH": "cortisol", "庫欣氏症候群": "cushing", "庫欣氏病": "cushing", "月亮臉": "cushing", "水牛肩": "cushing", "艾迪生氏症": "addison", "腎上腺機能不全": "addison", "腎上腺危象": "addison", "2,3-DPG": "phos", "生長曲線": "growthchart", "百分位": "growthchart", "生長遲緩": "growthchart", "failure to thrive": "growthchart", "矯正年齡": "correctedage", "發育遲緩": "stunting", "消瘦": "stunting", "stunting": "stunting", "wasting": "stunting", "Holliday-Segar": "hollidayseg", "兒童水分": "hollidayseg", "腦性麻痺": "cp", "唐氏症": "down", "苯酮尿症": "pku", "PKU": "pku", "苯丙胺酸": "pku", "酪胺酸": "pku", "半乳糖血症": "galactosemia", "楓糖尿症": "msud", "MSUD": "msud", "肝醣儲積症": "gsd", "GSD": "gsd", "低出生體重": "lbw", "極低出生體重": "lbw", "超低出生體重": "lbw", "LBW": "lbw", "VLBW": "lbw", "ELBW": "lbw", "早產兒": "lbw", "小於妊娠年齡": "lbw", "壞死性腸炎": "nec", "NEC": "nec", "母乳強化劑": "hmf", "HMF": "hmf", "早產兒配方": "hmf", "出院後配方": "hmf", "微量灌食": "trophic", "trophic feeding": "trophic", "代謝性骨病": "mbd", "副食品": "compfood", "副食品添加": "compfood", "米精": "compfood", "肉泥": "compfood", "舌頭推出反射": "compfood", "藥物動力學": "adme", "ADME": "adme", "藥效學": "adme", "生體可用率": "adme", "首渡效應": "adme", "CYP3A4": "cyp", "CYP1A2": "cyp", "細胞色素 P450": "cyp", "葡萄柚": "grapefruit", "呋喃香豆素": "grapefruit", "MAOI": "maoi", "單胺氧化酶抑制劑": "maoi", "酪胺": "maoi", "tyramine": "maoi", "warfarin": "warfarin", "抗凝血劑": "warfarin", "INR": "warfarin", "L-dopa": "ldopa", "levodopa": "ldopa", "帕金森氏症": "ldopa", "carbidopa": "ldopa", "螯合": "chelation", "四環黴素": "chelation", "quinolone": "chelation", "ciprofloxacin": "chelation", "尿液酸鹼值": "urineph", "鹼性食物": "urineph", "酸性食物": "urineph", "鋰鹽": "lithium", "類戒酒反應": "disulfiram", "metronidazole": "disulfiram", "disulfiram": "disulfiram", "多重用藥": "polypharm", "polypharmacy": "polypharm", "物理性不相容": "eninc", "製藥性不相容": "eninc", "生理性不相容": "eninc", "藥物動力性不相容": "eninc", "腸溶錠": "eninc", "緩釋錠": "eninc", "phenytoin": "phenytoin", "抗癲癇藥": "phenytoin", "digoxin": "digoxin", "毛地黃": "digoxin"};
(function(){
  const sheet=document.createElement('div'); sheet.id='glsheet';
  sheet.innerHTML='<div class="glbox"><button class="glx" aria-label="關閉">✕</button><div class="glbody"></div></div>';
  document.body.appendChild(sheet);
  const close=()=>sheet.classList.remove('show');
  sheet.addEventListener('click',e=>{if(e.target===sheet||e.target.classList.contains('glx'))return close();
    const q=e.target.closest('.glsr'), c=e.target.closest('.glch'); const term=(GL_ALIAS&&Object.keys(GL_ALIAS).find(k=>0))||sheet.querySelector('.glt').lastChild.textContent.split(/[ （(]/)[0];
    const sy=e.target.closest('.say'); if(sy){foxSay(sy.dataset.say);return;}
    const gy=e.target.closest('.glsay'); if(gy){window.foxListenLoad&&foxListenLoad(()=>foxListen.readCard(gy.dataset.id));return;}
    if(q){close(); openSearch(q.dataset.q);} else if(c){close(); openSearch(term,+c.dataset.ch);}});
  // 英文發音（瀏覽器內建語音）
  let enVoice=null;const pickV=()=>{const v=(window.speechSynthesis&&speechSynthesis.getVoices())||[];enVoice=v.find(x=>/^en[-_]US/i.test(x.lang)&&/Samantha|Google|Microsoft|Aria|Jenny/i.test(x.name))||v.find(x=>/^en[-_]US/i.test(x.lang))||v.find(x=>/^en/i.test(x.lang))||null;};
  if(window.speechSynthesis){pickV();speechSynthesis.onvoiceschanged=pickV;}
  // 預錄音檔：依小卡所屬檔案分包（fox_aud_NN.js），開小卡時預先載入
  window.FOX_AUD=window.FOX_AUD||{};const audLoading={};
  const loadAud=b=>{};
  window.foxLoadAudFor=id=>loadAud((window.FOX_AUB&&FOX_AUB[id])||'00');
  const audEl=new Audio();audEl.preload='auto';
  let lastSay='',lastAt=0;
  window.foxSay=t=>{const again=(t===lastSay&&Date.now()-lastAt<5000);lastSay=t;lastAt=Date.now();for(const b in FOX_AUD){const x=FOX_AUD[b][t];if(x){try{audEl.pause();audEl.src='data:audio/mpeg;base64,'+x;audEl.currentTime=0;audEl.volume=1;audEl.playbackRate=again?0.7:1;try{audEl.preservesPitch=true;}catch(_){}const pr=audEl.play();if(pr&&pr.catch)pr.catch(()=>foxSpeak(t));}catch(_){foxSpeak(t);}return;}}foxSpeak(t);};
  window.foxSpeak=t=>{const ss=window.speechSynthesis;
    if(!ss||!window.SpeechSynthesisUtterance){foxTip('這個瀏覽器不支援語音。請用右上角「⋯」選「用預設瀏覽器開啟」，改用 Safari 或 Chrome 再試。');return;}
    t=t.replace(/\b([A-Z]{2,5})(?=\d|s?\b)/g,m=>m.split('').join(' '));
    if(ss.speaking||ss.pending)ss.cancel();
    const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=0.85;u.volume=1;if(!enVoice)pickV();if(enVoice)u.voice=enVoice;
    window._foxU=u;let ok=false;u.onstart=()=>{ok=true;};u.onend=()=>{ok=true;};u.onerror=ev=>{ok=true;foxTip('語音播放失敗（'+(ev.error||'未知原因')+'）。請確認手機沒有靜音，或改用 Safari／Chrome 開啟。');};
    try{ss.resume();}catch(_){} ss.speak(u);
    setTimeout(()=>{if(!ok)foxTip('沒有聽到聲音嗎？<br><small>（檢查：語音功能 '+(ss?'有':'無')+'、英文語音 '+((ss.getVoices()||[]).filter(v=>/^en/i.test(v.lang)).length)+' 個、全部語音 '+((ss.getVoices()||[]).length)+' 個）</small><br>① iPhone：把側邊的<b>靜音開關</b>打開成有聲、音量調大。<br>② 在 LINE 或 App 裡開的：改用「用預設瀏覽器開啟」（Safari／Chrome）。<br>③ Android：設定 → 文字轉語音，確認已安裝 Google 語音並下載英文。');},2500);};
  window.foxTip=h=>{let d=document.getElementById('foxtip');if(!d){d=document.createElement('div');d.id='foxtip';d.onclick=()=>d.remove();document.body.appendChild(d);}d.innerHTML=h+'<div style="text-align:right;opacity:.7;margin-top:6px">點一下關閉</div>';clearTimeout(d._t);d._t=setTimeout(()=>d.remove(),9000);};
  const esc=x=>x.replace(/"/g,'&quot;');
  const enRow=g=>{const seen=new Set(),items=[];
    const add=(en,zh,full)=>{const k=en.toLowerCase(),kf=(full||'').toLowerCase();if(seen.has(k))return;if(kf&&seen.has(kf)){const i=items.findIndex(x=>x.includes('data-say="'+esc(full)+'"'));if(i>=0)items.splice(i,1);}seen.add(k);if(kf)seen.add(kf);items.push(`<button class="say" data-say="${esc(full||en)}"><span class="sayi">🔊</span><b>${en}</b>${full&&full!==en?`<small> ${full}</small>`:''}${zh?`<small class="sayzh"> ${zh}</small>`:''}</button>`);};
    ((g.t.replace(/<[^>]+>/g,'').match(/[A-Za-z][A-Za-z0-9₀-₉⁺⁻'’\-]*(?:[ \-][A-Za-z0-9₀-₉⁺⁻'’\-]+)*/g))||[]).forEach(w=>{if(w.length>1)add(w,'');});
    (g.en||'').split(';').map(x=>x.trim()).filter(Boolean).forEach(x=>{const [a,zh]=x.split('|');const [en,full]=a.split('=');add(en.trim(),(zh||'').trim(),full&&full.trim());});
    return items.length?row('國考英文','n8',`<div class="saybar">${items.join('')}</div>`):'';};
  const row=(lab,cls,txt)=>txt?`<div class="glrow"><span class="gllab ${cls}">${lab}</span><div>${txt}</div></div>`:'';
  window.openGl=id=>{const g=GL[id]; if(!g)return; try{foxLoadAudFor(id);}catch(_){}
    sheet.querySelector('.glbody').innerHTML=`<div class="glt">${g.tag?`<span class="gltag">${g.tag}</span>`:''}${g.t}</div>`+row('白話','l0',g.d)+enRow(g)+row('營養學','n1',g.nu)+row('化學','n2',g.ch)+row('生化','n3',g.bc)+row('分生','n4',g.mb)+row('生理','n5',g.ph)+row('膳療','n7',g.dt)+row('在哪裡','l1',g.w)+row('重點','l2',g.f)+row('例子','l6',g.e)+row('名稱由來','l3',g.n)+row('記法','l4',g.m)+row('投影片提醒','n6',g.ex)+row('出處','l5',g.c&&g.c.replace(/第 ([\d、 ]+) 章/g,m=>m.replace(/\d+/g,d=>`<a class="glch" data-ch="${d}">${d}</a>`)).replace(/(^|[；、\s])(\d{1,2})\.(\d{1,2})/g,(m,a,c1,c2)=>`${a}<a class="glch" data-ch="${c1}">${c1}.${c2}</a>`))+(window.openSearch?`<button class="glsr" data-q="${g.t.split(/[ （(]/)[0]}">🔍 在各章找「${g.t.split(/[ （(]/)[0]}」</button>`:'')+`<button class="glsay" data-id="${id}">🎧 念給我聽</button>`;
    sheet.classList.add('show');};
  // 把正文中的名詞包成可點的 span
  const keys=Object.keys(GL_ALIAS).sort((a,b)=>b.length-a.length);
  const re=new RegExp(keys.map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'g');
  const SKIP='script,style,svg,nav,header,footer,h1,h2,h3,h4,.modebar,.q,#glsheet,.en,.en-term,.pichint,.briefhint,.lt,.secbtn,.top,details.terms,.note,.bh,.lv,.lvkey,.bio summary,.chl,.srbar,.srcs,.exambox .t';
  const walker=document.createTreeWalker(document.querySelector('main'),NodeFilter.SHOW_TEXT,{acceptNode:n=>{
    const p=n.parentElement; if(!p||p.closest(SKIP))return NodeFilter.FILTER_REJECT;
    re.lastIndex=0; return re.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;}});
  const nodes=[]; while(walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(n=>{
    const t=n.nodeValue, frag=document.createDocumentFragment(); let last=0; re.lastIndex=0; let m;
    while((m=re.exec(t))){
      if(m.index>last) frag.appendChild(document.createTextNode(t.slice(last,m.index)));
      if(!GL_ALIAS[m[0]]){frag.appendChild(document.createTextNode(m[0])); last=m.index+m[0].length; continue;}
      const sp=document.createElement('span'); sp.dataset.gl=GL_ALIAS[m[0]]; sp.textContent=m[0]; frag.appendChild(sp);
      last=m.index+m[0].length;}
    if(last<t.length) frag.appendChild(document.createTextNode(t.slice(last)));
    n.parentNode.replaceChild(frag,n);
  });
  document.addEventListener('click',e=>{const el=e.target.closest('[data-gl]'); if(el){e.preventDefault(); openGl(el.dataset.gl);}});
  window.markGl=()=>{
    document.querySelectorAll('[data-gl]').forEach(b=>{b.classList.remove('gl'); b.removeAttribute('role'); b.removeAttribute('tabindex');});
    document.querySelectorAll('main section').forEach(sec=>{const seen={},seen1={};
      sec.querySelectorAll('[data-gl]').forEach(b=>{
        const sc=b.closest('.oneline')?seen1:seen;
        if(!b.offsetParent||sc[b.dataset.gl])return; sc[b.dataset.gl]=1; b.classList.add('gl'); b.setAttribute('role','button'); b.tabIndex=0;});});
  };
  markGl();
})();
