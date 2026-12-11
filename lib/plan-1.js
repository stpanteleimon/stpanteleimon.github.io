/* Поэтажные планы архондариков на экране архондарика (Папа 11.12.2026): контуры — как на бумажных планах,
   подписи — как плитки келий (номер, кружки коек, «свободно 2»). Грузится с сайта (/lib/plan-N.js) по запросу.
   window.SPTPlan.init(ctx) — один раз; rooms(H, el) — вкладка «Кельи»; pick(H, ok, want, cur) — окно «В какую келью?». */
(function () {
  'use strict';
  const PL = {"Главный":{"w":1340,"fl":[{"f":"5","h":254,"it":[{"k":"d","t":"балкон","r":[0.0,0,195.7,26],"cls":"bal"},{"k":"d","t":"балкон","r":[369.9,0,238.4,26],"cls":"bal"},{"k":"d","t":"ТУАЛЕТЫ","r":[0.0,26,53.0,200],"v":1},{"k":"r","id":"Общий зал 1","r":[53.0,26,259.8,200]},{"k":"r","id":"501","r":[312.8,26,59.1,84]},{"k":"r","id":"502","r":[312.8,132,59.1,94]},{"k":"r","id":"503","r":[371.9,26,58.1,84]},{"k":"r","id":"Коридор 5","p":[312.8,110,430.0,110,430.0,26,550.3,26,550.3,108,609.4,108,609.4,226,371.9,226,371.9,132,312.8,132],"c":[519.7,167],"bw":173.4,"bh":110,"nm":"Коридор"},{"k":"d","t":"505\n(ск)","r":[550.3,26,59.1,82],"id":"505"},{"k":"r","id":"Общий зал 2","r":[609.4,26,236.4,200]},{"k":"d","t":"АЛТАРЬ","r":[845.8,26,117.2,200]},{"k":"d","t":"ПРЕОБРАЖЕНСКИЙ ХРАМ","r":[963.0,26,331.1,200]},{"k":"d","t":"КОРИДОР","r":[1294.1,26,45.9,200],"v":1},{"k":"r","id":"Балкон 5","r":[0.0,226,1340.0,28],"nm":"Балкон","line":1}]},{"f":"4","h":254,"it":[{"k":"d","t":"балкон","r":[0.0,0,221.4,26],"cls":"bal"},{"k":"d","t":"балкон","r":[412.7,0,226.2,26],"cls":"bal"},{"k":"d","t":"ТУАЛЕТЫ","r":[0.0,26,34.0,200],"v":1},{"k":"d","t":"кухня","r":[34.0,26,92.2,124]},{"k":"d","t":"туалет","r":[34.0,150,92.2,76]},{"k":"r","id":"5","r":[126.2,26,94.2,65]},{"k":"r","id":"3","r":[220.4,26,104.9,65]},{"k":"r","id":"1","r":[325.3,26,87.4,96]},{"k":"r","id":"401","r":[412.7,26,56.3,96]},{"k":"r","id":"6","r":[126.2,150,95.2,76]},{"k":"r","id":"4","r":[221.4,150,106.8,76]},{"k":"r","id":"2","r":[328.2,150,86.4,76]},{"k":"b","p":[34.0,26,469.0,26,469.0,122,414.6,122,414.6,226,34.0,226]},{"k":"r","id":"Коридор 4","p":[469.0,26,585.5,26,585.5,118,805.9,118,805.9,146,585.5,146,585.5,226,414.6,226,414.6,122,469.0,122],"c":[527.2,120],"bw":110.5,"bh":150,"nm":"Коридор"},{"k":"r","id":"403","r":[585.5,26,55.4,92]},{"k":"r","id":"405","r":[640.9,26,165.0,92]},{"k":"r","id":"400","r":[585.5,146,111.7,80]},{"k":"r","id":"402","r":[697.2,146,55.3,80]},{"k":"r","id":"404","r":[752.5,146,53.4,80]},{"k":"r","id":"409","r":[805.9,26,58.3,73],"sub":"ск"},{"k":"r","id":"407","p":[864.2,26,973.9,26,973.9,143,805.9,143,805.9,99,864.2,99],"c":[919.0,84],"bw":105.7,"bh":112},{"k":"r","id":"406","r":[805.9,143,60.2,83]},{"k":"r","id":"408","r":[866.1,143,107.8,83]},{"k":"b","r":[805.9,26,168.0,200]},{"k":"d","t":"Центральный\nархондарик","r":[973.9,26,317.5,200],"fs":19},{"k":"d","t":"КОРИДОР","r":[1291.4,26,48.6,200],"v":1},{"k":"r","id":"Балкон 4","r":[0.0,226,1340.0,28],"nm":"Балкон","line":1}]},{"f":"3","h":254,"it":[{"k":"d","t":"балкон","r":[0.0,0,191.4,26],"cls":"bal"},{"k":"d","t":"балкон","r":[376.0,0,242.5,26],"cls":"bal"},{"k":"d","t":"ТУАЛЕТЫ","r":[0.0,26,41.2,200],"v":1},{"k":"d","t":"ЗАЛ\nдля\nГОСТЕЙ","r":[41.2,26,270.0,200],"c":[196.2,95]},{"k":"d","t":"кухня","r":[58.9,143,58.9,83]},{"k":"d","t":"301\n(оф)","r":[311.2,26,64.8,84],"id":"301"},{"k":"d","t":"303\nмол","r":[376.0,26,67.7,84],"id":"303"},{"k":"d","t":"302\n(ск)","r":[311.2,140,74.6,86],"id":"302"},{"k":"r","id":"Коридор 3","p":[443.7,26,562.5,26,562.5,110,1300.7,110,1300.7,132,562.5,132,562.5,226,385.8,226,385.8,140,311.2,140,311.2,110,443.7,110],"c":[503.1,168],"bw":112.8,"bh":110,"nm":"Коридор"},{"k":"r","id":"305","r":[562.5,26,57.9,84]},{"k":"r","id":"307","r":[620.4,26,57.0,84]},{"k":"r","id":"309","r":[677.4,26,58.9,84]},{"k":"r","id":"311","r":[736.3,26,56.9,84]},{"k":"r","id":"313","r":[793.2,26,58.9,84]},{"k":"r","id":"315","r":[852.1,26,57.9,84]},{"k":"r","id":"317","r":[910.0,26,58.9,84]},{"k":"r","id":"319","r":[968.9,26,58.9,84]},{"k":"r","id":"321","r":[1027.8,26,58.9,84]},{"k":"r","id":"323","r":[1086.7,26,61.9,84]},{"k":"r","id":"325","r":[1148.6,26,58.9,84]},{"k":"r","id":"327","r":[1207.5,26,93.2,84]},{"k":"d","t":"304\n(ск)","r":[562.5,132,57.9,94],"id":"304"},{"k":"r","id":"306","r":[620.4,132,59.9,94]},{"k":"r","id":"308","r":[680.3,132,57.9,94]},{"k":"r","id":"310","r":[738.2,132,57.0,94]},{"k":"r","id":"312","r":[795.2,132,58.9,94]},{"k":"r","id":"314","r":[854.1,132,58.9,94]},{"k":"r","id":"316","r":[913.0,132,58.9,94]},{"k":"r","id":"318","r":[971.9,132,58.9,94]},{"k":"r","id":"320","r":[1030.8,132,60.8,94]},{"k":"r","id":"322","r":[1091.6,132,59.9,94]},{"k":"r","id":"324","r":[1151.5,132,58.9,94]},{"k":"d","t":"326\n(туал)","r":[1210.4,132,90.3,94],"id":"326"},{"k":"d","t":"КОРИДОР","r":[1300.7,26,39.3,200],"v":1},{"k":"r","id":"Балкон 3","r":[0.0,226,1340.0,28],"nm":"Балкон","line":1}]},{"f":"2","h":254,"it":[{"k":"d","t":"балкон","r":[369.9,0,234.4,26],"cls":"bal"},{"k":"d","t":"ТУАЛЕТЫ","r":[0.0,26,42.8,200],"v":1},{"k":"d","t":"склад","r":[42.8,26,67.3,82]},{"k":"d","t":"склад","r":[42.8,140,67.3,86]},{"k":"r","id":"201","r":[110.1,26,86.6,82]},{"k":"r","id":"203","r":[196.7,26,114.1,82]},{"k":"r","id":"205","r":[310.8,26,59.1,82]},{"k":"r","id":"207","r":[369.9,26,59.1,82]},{"k":"r","id":"202","r":[110.1,140,88.6,86]},{"k":"r","id":"204","r":[198.7,140,115.2,86]},{"k":"r","id":"206","r":[313.9,140,58.0,86]},{"k":"r","id":"Коридор 2","p":[429.0,26,548.2,26,548.2,108,1286.0,108,1286.0,140,550.3,140,550.3,226,371.9,226,371.9,140,42.8,140,42.8,108,429.0,108],"c":[489.6,167],"bw":113.2,"bh":110,"nm":"Коридор"},{"k":"r","id":"209","r":[548.2,26,58.1,82]},{"k":"r","id":"211","r":[606.3,26,58.1,82]},{"k":"r","id":"213","r":[664.4,26,57.1,82]},{"k":"r","id":"215","r":[721.5,26,59.1,82]},{"k":"r","id":"217","r":[780.6,26,59.1,82]},{"k":"r","id":"219","r":[839.7,26,58.0,82]},{"k":"r","id":"221","r":[897.7,26,60.2,82]},{"k":"r","id":"223","r":[957.9,26,117.2,82]},{"k":"r","id":"225","r":[1075.1,26,119.2,82]},{"k":"r","id":"227","r":[1194.3,26,91.7,82]},{"k":"d","t":"БК","r":[550.3,140,56.0,86]},{"k":"d","t":"Бельевой склад","r":[606.3,140,176.3,86]},{"k":"r","id":"208","r":[782.6,140,60.1,86]},{"k":"r","id":"210","r":[842.7,140,59.1,86]},{"k":"r","id":"212","r":[901.8,140,59.1,86]},{"k":"r","id":"214","r":[960.9,140,116.2,86]},{"k":"r","id":"216","r":[1077.1,140,120.2,86]},{"k":"d","t":"218\n(туал)","r":[1197.3,140,88.7,86],"id":"218"},{"k":"d","t":"КОРИДОР","r":[1286.0,26,54.0,200],"v":1},{"k":"r","id":"Балкон 2","r":[0.0,226,1340.0,28],"nm":"Балкон","line":1}]},{"f":"1","h":200,"it":[{"k":"d","t":"ТУАЛЕТЫ","r":[0.0,0,42.3,200],"v":1},{"k":"d","t":"склад","r":[42.3,0,70.5,200]},{"k":"d","t":"сушилка","r":[112.8,0,136.1,76]},{"k":"r","id":"100","r":[112.8,106,139.1,94]},{"k":"r","id":"Коридор 1","p":[248.9,0,364.7,0,364.7,76,1019.6,76,1019.6,106,367.7,106,367.7,200,251.9,200,251.9,106,112.8,106,112.8,76,248.9,76],"c":[309.8,150],"bw":109.8,"bh":90,"nm":"Коридор"},{"k":"r","id":"101","r":[364.7,0,98.8,76]},{"k":"r","id":"103","r":[463.5,0,83.6,76]},{"k":"r","id":"105","r":[547.1,0,107.8,76]},{"k":"r","id":"107","r":[654.9,0,98.7,76]},{"k":"r","id":"109","r":[753.6,0,107.8,76]},{"k":"r","id":"111","r":[861.4,0,100.8,76]},{"k":"r","id":"113","r":[962.2,0,57.4,76]},{"k":"d","t":"прачечная","r":[367.7,106,181.4,94]},{"k":"r","id":"102","r":[549.1,106,107.8,94]},{"k":"r","id":"104","r":[656.9,106,100.8,94]},{"k":"r","id":"106","r":[757.7,106,105.7,94]},{"k":"r","id":"108","r":[863.4,106,98.8,94]},{"k":"r","id":"110","r":[962.2,106,57.4,94]},{"k":"d","t":"КОРИДОР","r":[1019.6,0,48.4,200],"v":1},{"k":"d","t":"Трап.","r":[1068.0,0,75.5,72]},{"k":"d","t":"туалет","r":[1068.0,118,75.5,82]},{"k":"r","id":"Общий зал","r":[1143.5,0,196.5,200]}]}]},"Новый":{"vb":[72,6,792,326],"fl":[{"f":"5","it":[{"k":"o","p":[167.5,52,171.5,42,178,37,186,35.2,200,35,848.7,35,848.7,185,303.5,185,256.7,324.0,96.4,270.5,164.9,65]},{"k":"d","t":"502\nХрам","p":[167.5,52,171.5,42,178,37,186,35.2,200,35,370,35,370,185,304.1,184.8,257.7,324.3,96.4,270.5,164.9,65],"c":[236,150],"a":-18,"fs":24},{"k":"x","r":[370,35,76.7,150]},{"k":"x","r":[446.7,35,86.6,150]},{"k":"d","t":"Балкон","r":[446.7,12.7,86.6,22.3],"fs":11,"cls":"bal"},{"k":"d","t":"Балкон","r":[446.7,185,86.6,23.7],"fs":11,"cls":"bal"},{"k":"s","r":[406.7,125,35.3,56],"o":"v"},{"k":"s","r":[533.3,125,37.7,60],"o":"v"},{"k":"d","t":"Лифт","r":[571,125,39,60],"fs":10},{"k":"d","t":"503\n[склад]","r":[533.3,35,76.7,61],"id":"Н503","fs":11},{"k":"t","t":"505","c":[590,115],"fs":11,"cls":"mut"},{"k":"r","id":"Н507","r":[610,35,115,61],"nm":"507"},{"k":"r","id":"Н509","p":[725,35,848.7,35,848.7,125,760,125,760,96,725,96],"c":[787,70],"bw":120,"bh":58,"nm":"509"},{"k":"r","id":"Н506","r":[610,125,115,60],"nm":"506"},{"k":"r","id":"Н508","r":[725,125,123.7,60],"nm":"508"},{"k":"t","t":"5-й этаж","c":[560,262],"fs":30,"cls":"fl"},{"k":"d","t":"Балкон","p":[145,62,149,48,157,35,170,24,188,16,223,13,223,35,200,35,186,35.2,178,37,171.5,42,167.5,52,164.9,65],"c":[176,28],"a":-38,"fs":9,"cls":"bal"},{"k":"d","t":"Балкон","p":[112.2,150.4,134.0,157.6,106.8,239.2,85.0,232.0],"c":[109.5,194.8],"a":-71.6,"fs":11,"cls":"bal"}]},{"f":"4","it":[{"k":"o","p":[167.5,52,171.5,42,178,37,186,35.2,200,35,848.7,35,848.7,185,303.5,185,256.7,324.0,96.4,270.5,164.9,65]},{"k":"d","t":"402\nЗАЛ\n2 этаж","p":[210,59,368,59,380,70,380,152,368,163,290,163,277,168,255,230,240,233,163,208,157,193,197,68],"c":[262,140],"a":-20,"fs":20},{"k":"x","r":[446.7,35,86.6,150]},{"k":"d","t":"Балкон","r":[446.7,12.7,86.6,22.3],"fs":11,"cls":"bal"},{"k":"d","t":"Балкон","r":[446.7,185,86.6,23.7],"fs":11,"cls":"bal"},{"k":"s","r":[406.7,125,35.3,56],"o":"v"},{"k":"s","r":[533.3,125,37.7,60],"o":"v"},{"k":"d","t":"Лифт","r":[571,125,39,60],"fs":10},{"k":"d","t":"403\n[Кухня]","r":[533.3,35,76.7,61],"id":"Н403","fs":11},{"k":"t","t":"405","c":[590,115],"fs":11,"cls":"mut"},{"k":"r","id":"Н407","r":[610,35,68,61],"nm":"407"},{"k":"r","id":"Н409","r":[678,35,77,61],"nm":"409"},{"k":"r","id":"Н413","p":[755,35,848.7,35,848.7,125,800,125,800,96,755,96],"c":[802,70],"bw":90,"bh":58,"nm":"413"},{"k":"r","id":"Н404","r":[610,125,68,60],"nm":"404"},{"k":"r","id":"Н406","r":[678,125,77,60],"nm":"406"},{"k":"r","id":"Н408","r":[755,125,93.7,60],"nm":"408"},{"k":"t","t":"4-й этаж","c":[560,262],"fs":30,"cls":"fl"},{"k":"d","t":"Балкон","p":[145,62,149,48,157,35,170,24,188,16,223,13,223,35,200,35,186,35.2,178,37,171.5,42,167.5,52,164.9,65],"c":[176,28],"a":-38,"fs":9,"cls":"bal"},{"k":"d","t":"Балкон","p":[112.2,150.4,134.0,157.6,106.8,239.2,85.0,232.0],"c":[109.5,194.8],"a":-71.6,"fs":11,"cls":"bal"}]},{"f":"3","it":[{"k":"o","p":[167.5,52,171.5,42,178,37,186,35.2,200,35,848.7,35,848.7,185,303.5,185,256.7,324.0,96.4,270.5,164.9,65]},{"k":"d","t":"302\nЗАЛ","p":[167.5,52,171.5,42,178,37,186,35.2,200,35,446.7,35,446.7,185,304.1,184.8,257.7,324.3,96.4,270.5,164.9,65],"c":[250,150],"a":-18,"fs":24},{"k":"x","r":[446.7,35,86.6,150]},{"k":"d","t":"Балкон","r":[446.7,12.7,86.6,22.3],"fs":11,"cls":"bal"},{"k":"e","p":[470,171,511,185.5,470,185.5],"cls":"yel"},{"k":"t","t":"вход","c":[482,163],"fs":12,"cls":"mut"},{"k":"s","r":[406.7,126,35.3,58],"o":"v"},{"k":"s","r":[533.3,125,37.7,60],"o":"v"},{"k":"d","t":"Лифт","r":[571,125,37.7,60],"fs":10},{"k":"s","r":[608.7,125,34.6,60],"o":"h"},{"k":"d","t":"Ресепшн","r":[533.3,35,75.4,61],"fs":11,"cls":"yel"},{"k":"d","t":"Молитв","r":[608.7,35,70.0,61],"fs":11},{"k":"d","t":"308\n[Белье]","r":[678.7,35,66.6,61],"id":"Н308","fs":11},{"k":"d","t":"","r":[745.3,35,28.0,31]},{"k":"d","t":"","r":[745.3,66,28.0,30]},{"k":"d","t":"309\n[Резерв]","r":[773.3,35,75.4,61],"id":"Н309","fs":11},{"k":"t","t":"305","c":[662,115],"fs":11,"cls":"mut"},{"k":"d","t":"310 скл","r":[786.7,96,62.0,29],"fs":10},{"k":"d","t":"306\nwc","r":[643.3,125,35.4,60],"fs":10},{"k":"d","t":"307","r":[678.7,125,66.6,60],"c":[712,168],"fs":11},{"k":"d","t":"wc","r":[699,127,24,21],"fs":8},{"k":"r","id":"Н311","r":[745.3,125,103.4,60],"nm":"311"},{"k":"t","t":"3-й этаж","c":[560,262],"fs":30,"cls":"fl"},{"k":"d","t":"Балкон","p":[145,62,149,48,157,35,170,24,188,16,223,13,223,35,200,35,186,35.2,178,37,171.5,42,167.5,52,164.9,65],"c":[176,28],"a":-38,"fs":9,"cls":"bal"},{"k":"d","t":"Балкон","p":[112.2,150.4,134.0,157.6,106.8,239.2,85.0,232.0],"c":[109.5,194.8],"a":-71.6,"fs":11,"cls":"bal"}]},{"f":"2","it":[{"k":"o","p":[167.5,52,171.5,42,178,37,186,35.2,200,35,848.7,35,848.7,185,303.5,185,256.7,324.0,96.4,270.5,164.9,65]},{"k":"r","id":"Н211","p":[167.5,52,171.5,42,178,37,186,35.2,200,35,251.7,35,251.7,90.7,223.3,115,215.3,122.5,152.7,101.7,164.9,65],"c":[205,80],"a":18.4,"bw":60,"bh":50,"nm":"211"},{"k":"r","id":"Н213","r":[251.7,35,63.3,55.7],"nm":"213"},{"k":"r","id":"Н215","r":[315,35,69,55.7],"nm":"215"},{"k":"r","id":"Н217","r":[384,35,62.7,55.7],"nm":"217"},{"k":"r","id":"Н209","p":[152.7,101.7,214.3,122.2,205.8,147.8,144.1,127.3],"c":[179.2,124.8],"a":18.4,"bw":61,"bh":24,"nm":"209"},{"k":"r","id":"Н207","p":[144.1,127.3,205.8,147.8,196.0,177.2,134.3,156.7],"c":[170.1,152.3],"a":18.4,"bw":61,"bh":28,"nm":"207"},{"k":"r","id":"Н205","p":[134.3,156.7,196.0,177.2,182.7,217.1,121.0,196.5],"c":[158.5,186.9],"a":18.4,"bw":61,"bh":39,"nm":"205"},{"k":"r","id":"Н201","p":[111.9,224.1,173.5,244.6,158.0,291.1,96.4,270.5],"c":[135.0,257.6],"a":18.4,"bw":61,"bh":46,"nm":"201"},{"k":"d","t":"208\nсклад","p":[245.6,164.3,253.3,136.7,271.7,124,303.5,124,303.5,185],"c":[276,156],"fs":11},{"k":"r","id":"Н206","p":[245.6,164.3,303.5,183.6,290.7,222.0,232.8,202.7],"c":[268.2,193.1],"a":18.4,"bw":57,"bh":37.5,"nm":"206"},{"k":"r","id":"Н204","p":[232.8,202.7,290.7,222.0,271.7,278.9,213.9,259.6],"c":[252.3,240.8],"a":18.4,"bw":57,"bh":57.0,"nm":"204"},{"k":"r","id":"Н202","p":[213.9,259.6,271.7,278.9,256.7,324.0,198.8,304.7],"c":[235.3,291.8],"a":18.4,"bw":57,"bh":44.5,"nm":"202"},{"k":"r","id":"Н210","r":[303.5,124,43.2,61],"nm":"210"},{"k":"r","id":"Н212","r":[346.7,124,56.0,61],"nm":"212"},{"k":"r","id":"Н214","r":[402.7,124,44.0,61],"nm":"214"},{"k":"e","p":[470,171,511,185.5,470,185.5],"cls":""},{"k":"t","t":"вход","c":[482,163],"fs":12,"cls":"mut"},{"k":"s","r":[533.3,125,37.7,60],"o":"v"},{"k":"d","t":"Лифт","r":[571,125,39,60],"fs":10},{"k":"d","t":"219\n[Кухня]","r":[533.3,35,76.7,59],"id":"Н219","fs":11},{"k":"r","id":"Н221","r":[610,35,68,59],"nm":"221"},{"k":"r","id":"Н223","r":[678,35,58.7,59],"nm":"223"},{"k":"d","t":"скл","r":[736.7,35,36.6,59],"fs":10},{"k":"r","id":"Н218","r":[610,125,98,60],"nm":"218"},{"k":"r","id":"Н220","r":[708,125,65.3,60],"nm":"220"},{"k":"d","t":"","r":[773.3,35,75.4,150]},{"k":"w","l":[[800.3,52,800.3,168],[773.3,52,800.3,52],[773.3,69,800.3,69],[773.3,86,800.3,86],[773.3,103,800.3,103],[773.3,120,800.3,120],[773.3,137,800.3,137],[773.3,154,800.3,154]]},{"k":"t","t":"WC","c":[824.5,110],"fs":12,"a":90,"cls":"mut"},{"k":"t","t":"2-й этаж","c":[560,262],"fs":30,"cls":"fl"},{"k":"d","t":"Балкон","p":[145,62,149,48,157,35,170,24,188,16,223,13,223,35,200,35,186,35.2,178,37,171.5,42,167.5,52,164.9,65],"c":[176,28],"a":-38,"fs":9,"cls":"bal"},{"k":"d","t":"Балкон","p":[112.2,150.4,134.0,157.6,106.8,239.2,85.0,232.0],"c":[109.5,194.8],"a":-71.6,"fs":11,"cls":"bal"}]},{"f":"1","it":[{"k":"o","p":[167.5,52,171.5,42,178,37,186,35.2,200,35,775,35,775,185,303.5,185,256.7,324.0,96.4,270.5,164.9,65]},{"k":"r","id":"Н109","p":[167.5,52,171.5,42,178,37,186,35.2,200,35,251.7,35,251.7,90.7,223.3,115,215.3,122.5,152.7,101.7,164.9,65],"c":[205,80],"a":18.4,"bw":60,"bh":50,"nm":"109"},{"k":"r","id":"Н111","r":[251.7,35,63.3,55.7],"nm":"111"},{"k":"r","id":"Н113","r":[315,35,69,55.7],"nm":"113"},{"k":"r","id":"Н115","r":[384,35,62.7,55.7],"nm":"115"},{"k":"r","id":"Н107","p":[152.7,101.7,214.3,122.2,205.8,147.8,144.1,127.3],"c":[179.2,124.8],"a":18.4,"bw":61,"bh":24,"nm":"107"},{"k":"r","id":"Н105","p":[144.1,127.3,205.8,147.8,196.0,177.2,134.3,156.7],"c":[170.1,152.3],"a":18.4,"bw":61,"bh":28,"nm":"105"},{"k":"r","id":"Н103","p":[134.3,156.7,196.0,177.2,182.7,217.1,121.0,196.5],"c":[158.5,186.9],"a":18.4,"bw":61,"bh":39,"nm":"103"},{"k":"r","id":"Н101","p":[111.9,224.1,173.5,244.6,158.0,291.1,96.4,270.5],"c":[135.0,257.6],"a":18.4,"bw":61,"bh":46,"nm":"101"},{"k":"d","t":"склад","p":[245.6,164.3,253.3,136.7,271.7,124,303.5,124,303.5,185],"c":[276,156],"fs":11},{"k":"r","id":"Н106","p":[245.6,164.3,303.5,183.6,290.7,222.0,232.8,202.7],"c":[268.2,193.1],"a":18.4,"bw":57,"bh":37.5,"nm":"106"},{"k":"r","id":"Н104","p":[232.8,202.7,290.7,222.0,271.7,278.9,213.9,259.6],"c":[252.3,240.8],"a":18.4,"bw":57,"bh":57.0,"nm":"104"},{"k":"r","id":"Н102","p":[213.9,259.6,271.7,278.9,256.7,324.0,198.8,304.7],"c":[235.3,291.8],"a":18.4,"bw":57,"bh":44.5,"nm":"102"},{"k":"r","id":"Н110","r":[303.5,124,43.2,61],"nm":"110"},{"k":"r","id":"Н112","r":[346.7,124,56.0,61],"nm":"112"},{"k":"r","id":"Н114","r":[402.7,124,44.0,61],"nm":"114"},{"k":"e","p":[470,171,511,185.5,470,185.5],"cls":""},{"k":"t","t":"вход","c":[482,163],"fs":12,"cls":"mut"},{"k":"s","r":[532.7,124.3,39.0,60.7],"o":"v"},{"k":"d","t":"Лифт","r":[571.7,124.3,37.6,60.7],"fs":10},{"k":"d","t":"117\n[Чайная]","r":[532.7,35,76.6,60],"id":"Н117","fs":11},{"k":"r","id":"Н119","r":[609.3,35,48.4,60],"nm":"119"},{"k":"d","t":"122\nпрач","r":[657.7,35,43.0,60],"fs":10},{"k":"r","id":"Н120","r":[609.3,124.3,91.4,60.7],"nm":"120"},{"k":"d","t":"","r":[700.7,35,74.3,150]},{"k":"w","l":[[742,52,742,168],[742,52,775,52],[742,69,775,69],[742,86,775,86],[742,103,775,103],[742,120,775,120],[742,137,775,137],[742,154,775,154]]},{"k":"t","t":"WC","c":[721.35,110],"fs":12,"a":90,"cls":"mut"},{"k":"t","t":"1-й этаж","c":[560,262],"fs":30,"cls":"fl"}]}]}};
  const KEY = 'filox-arplan';
  let C = null;
  const store = { get() { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }, set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} } };
  const r1 = v => Math.round(v * 10) / 10;
  const esc = s => C.esc(String(s));
  const MAIN = { n: 26, s: 12, f: 13, d: 5, g: 13, dec: 13 };   // размеры подписей: номер, «свободно», дробь, кружок, шаг кружков, подписи помещений
  const NEW = { n: 19, s: 10, f: 11, d: 4, g: 10, dec: 11 };
  const W_UI = 0.53, W_DISP = 0.52;   // ширина буквы в долях кегля (на глаз — с запасом)
  const tw = (s, fs, k) => String(s).length * fs * k;

  function centre(it) {
    if (it.c) return it.c;
    if (it.r) return [it.r[0] + it.r[2] / 2, it.r[1] + it.r[3] / 2];
    let x = 0, y = 0; const n = it.p.length / 2;
    for (let i = 0; i < it.p.length; i += 2) { x += it.p[i]; y += it.p[i + 1]; }
    return [x / n, y / n];
  }
  const shape = (it, cls) => it.r
    ? `<rect class="${cls}" x="${it.r[0]}" y="${it.r[1]}" width="${it.r[2]}" height="${it.r[3]}"/>`
    : `<polygon class="${cls}" points="${it.p.join(' ')}"/>`;
  const rot = (a, c, inner) => a ? `<g transform="rotate(${a} ${r1(c[0])} ${r1(c[1])})">${inner}</g>` : inner;
  const T = (x, y, fs, cls, s) => `<text x="${r1(x)}" y="${r1(y)}" font-size="${r1(fs)}" class="${cls}">${esc(s)}</text>`;

  /* то же, что на плитке: «свободно 2» / «занята» / «лишних 1» / «не используется» */
  function freeText(rm) {
    const wide = rm.kind === 'corr' || rm.kind === 'balc';
    return rm.beds ? (rm.free > 0 ? 'свободно ' + rm.free : rm.free < 0 ? 'лишних ' + (-rm.free) : wide ? 'всё занято' : 'занята')
      : wide ? 'коек нет' : 'не используется';
  }

  /* подпись кельи: номер (шрифт заголовков), кружки коек (до 6) или «занято/всего», «свободно N» — как на плитке;
     не помещается — мельче, потом без кружков, потом один номер */
  function roomLabel(rm, it, Z) {
    const c = centre(it), a = it.a || 0;
    const bw = it.bw || (it.r ? it.r[2] - 6 : 60), bh = it.bh || (it.r ? it.r[3] - 6 : 60);
    const name = it.nm || rm.n, sub = it.sub || '';
    const st = freeText(rm);
    const dots = rm.beds > 0 && rm.beds <= 6, frac = !dots && (rm.beds > 0 || rm.used > 0);
    const midW = k => dots ? (rm.beds - 1) * Z.g * k + Z.d * 2 * k : frac ? tw(rm.used + '/' + rm.beds, Z.f * k, W_UI) : 0;
    const midH = k => dots ? Z.d * 2 * k : frac ? Z.f * k : 0;
    const nameW = k => tw(name, Z.n * k, W_DISP) + (sub ? tw(' ' + sub, Z.s * k, W_UI) : 0);
    if (it.line) {   // балкон во всю длину этажа — одной строкой
      const k = 0.85, y = c[1] + Z.n * k * 0.32;
      const txt = `<text x="${r1(c[0])}" y="${r1(y)}" text-anchor="middle"><tspan class="pl-n" font-size="${r1(Z.n * k)}">${esc(name)}</tspan>` +
        `<tspan class="pl-s" font-size="${r1(Z.s)}" dx="10">${esc(st)}${rm.beds || rm.used ? ' · занято ' + rm.used + ' из ' + rm.beds : ''}</tspan></text>`;
      return txt;
    }
    // варианты, от лучшего: три строки; номер с кружками в строку и «свободно» под ним; три строки мельче; без кружков; один номер
    const plans = [];
    const hasM = dots || frac;
    [1, 0.92, 0.84].forEach(k => plans.push({ k, m: 3 }));
    if (hasM) [1, 0.92, 0.84, 0.76].forEach(k => plans.push({ k, m: 'row' }));
    [0.76, 0.68].forEach(k => plans.push({ k, m: 3 }));
    [1, 0.9, 0.8, 0.7, 0.62].forEach(k => plans.push({ k, m: 2 }));
    const size = p => {
      const k = p.k, gap = 3 * k, nh = Z.n * k * 0.8, sh = Z.s * k * 0.85, sw = tw(st, Z.s * k, W_UI);
      if (p.m === 'row') return { w: Math.max(nameW(k) + 5 * k + midW(k), sw), h: Math.max(nh, midH(k)) + gap + sh };
      if (p.m === 3 && hasM) return { w: Math.max(nameW(k), midW(k), sw), h: nh + gap + midH(k) + gap + sh };
      return { w: Math.max(nameW(k), sw), h: nh + gap + sh };
    };
    let pick = null;
    for (const p of plans) { const z = size(p); if (z.w <= bw && z.h <= bh) { pick = p; break; } }
    let out = '';
    if (!pick) {   // только номер
      let k = 1; while (k > 0.5 && (nameW(k) > bw || Z.n * k * 0.8 > bh)) k -= 0.05;
      out = `<text x="${r1(c[0])}" y="${r1(c[1] + Z.n * k * 0.3)}" font-size="${r1(Z.n * k)}" class="pl-n">${esc(name)}</text>`;
      return rot(a, c, out);
    }
    const k = pick.k, gap = 3 * k, z = size(pick);
    const nameT = (x, y, anchor) => `<text x="${r1(x)}" y="${r1(y)}" font-size="${r1(Z.n * k)}" class="pl-n"${anchor ? ' text-anchor="start" style="text-anchor:start"' : ''}>${esc(name)}` +
      (sub ? `<tspan class="pl-s" font-size="${r1(Z.s * k)}" dx="${r1(3 * k)}">${esc(sub)}</tspan>` : '') + `</text>`;
    const dotsAt = (x0, cy) => { let d = ''; for (let i = 0; i < rm.beds; i++) d += `<circle class="pl-dot${i < Math.min(rm.used, rm.beds) ? ' on' : ''}" cx="${r1(x0 + i * Z.g * k)}" cy="${r1(cy)}" r="${r1(Z.d * k * 0.82)}"/>`; return d; };
    let y = c[1] - z.h / 2;
    if (pick.m === 'row') {
      const lh = Math.max(Z.n * k * 0.8, midH(k)), w1 = nameW(k) + 5 * k + midW(k), x0 = c[0] - w1 / 2;
      out += nameT(x0, y + Z.n * k * 0.8, true);
      const xm = x0 + nameW(k) + 5 * k, cy = y + lh - Z.n * k * 0.28;
      out += dots ? dotsAt(xm + Z.d * k, cy) : `<text x="${r1(xm)}" y="${r1(cy + Z.f * k * 0.35)}" font-size="${r1(Z.f * k)}" class="pl-f" style="text-anchor:start">${esc(rm.used + '/' + rm.beds)}</text>`;
      y += lh;
    } else {
      y += Z.n * k * 0.8;
      out += nameT(c[0], y);
      if (pick.m === 3 && hasM) {
        if (dots) { out += dotsAt(c[0] - (rm.beds - 1) * Z.g * k / 2, y + gap + Z.d * k); y += gap + Z.d * 2 * k; }
        else { y += gap + Z.f * k * 0.85; out += T(c[0], y, Z.f * k, 'pl-f', rm.used + '/' + rm.beds); }
      }
    }
    y += gap + Z.s * k * 0.85;
    out += T(c[0], y, Z.s * k, 'pl-s', st);
    return rot(a, c, out);
  }

  /* подпись помещения (кухня, склад, туалеты…): строки; v — буквы столбиком */
  function decLabel(it, Z) {
    if (!it.t) return '';
    const c = centre(it), fs0 = it.fs || Z.dec;
    if (it.v) {
      const L = Array.from(it.t), h = it.r[3] - 8;
      const fs = Math.min(fs0, h / L.length / 1.05), step = fs * 1.05;
      let y = c[1] - (L.length - 1) * step / 2 + fs * 0.35, s = '';
      L.forEach(ch => { s += `<tspan x="${r1(c[0])}" y="${r1(y)}">${esc(ch)}</tspan>`; y += step; });
      return `<text font-size="${r1(fs)}" class="pl-dt">${s}</text>`;
    }
    const L = it.t.split('\n'), bw = (it.r ? it.r[2] : 120) - 6;
    let fs = fs0;
    const longest = Math.max(...L.map(l => l.length));
    while (fs > 6 && longest * fs * W_UI > bw && !it.a) fs -= 0.5;
    const step = fs * 1.15;
    let y = c[1] - (L.length - 1) * step / 2 + fs * 0.35, s = '';
    L.forEach(l => { s += `<tspan x="${r1(c[0])}" y="${r1(y)}">${esc(l)}</tspan>`; y += step; });
    return rot(it.a, c, `<text font-size="${r1(fs)}" class="pl-dt">${s}</text>`);
  }

  function stairs(it) {
    const [x, y, w, h] = it.r; let s = `<rect class="pl-x" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
    if (it.o === 'h') { for (let yy = y + 8; yy < y + h - 2; yy += 9) s += `<line class="pl-ln" x1="${x}" y1="${r1(yy)}" x2="${x + w}" y2="${r1(yy)}"/>`; return s; }
    const m = y + h / 2;
    s += `<line class="pl-ln" x1="${x + 3}" y1="${r1(m)}" x2="${r1(x + w - 3)}" y2="${r1(m)}"/>`;
    for (let xx = x + 5; xx < x + w - 3; xx += 4.5) s += `<line class="pl-ln" x1="${r1(xx)}" y1="${r1(y + 4)}" x2="${r1(xx)}" y2="${r1(m - 3)}"/><line class="pl-ln" x1="${r1(xx)}" y1="${r1(m + 3)}" x2="${r1(xx)}" y2="${r1(y + h - 4)}"/>`;
    return s;
  }

  /* один этаж: svg; rooms — номер → келья; o.attr — data-ar-room или data-ar-choose; o.ok, o.want, o.cur — для окна выбора */
  function floorSVG(house, F, rooms, used, o) {
    const isNew = house === 'Новый', Z = isNew ? NEW : MAIN;
    const vb = isNew ? PL[house].vb : [-3, -3, PL[house].w + 6, F.h + 6];
    let base = '', top = '';
    const roomG = (rm, it) => {
      used[rm.n] = 1;
      const okk = !o.ok || o.ok(rm);
      const cls = 'pl-r ' + C.arState(rm) + (!okk ? ' is-no' : o.want && rm.free < o.want ? ' is-short' : '') + (o.cur === rm.n ? ' is-cur' : '');
      const act = okk ? ` ${o.attr}="${esc(rm.n)}" tabindex="0" role="button" aria-label="${esc(C.arRoomTitle(rm.n))}: ${esc(freeText(rm))}, коек ${rm.beds}"` : ' aria-hidden="true"';
      const sc = centre(it), sr = isNew ? 7 : 9;
      const spin = `<g class="pl-sp" aria-hidden="true"><circle class="pl-sp0" cx="${r1(sc[0])}" cy="${r1(sc[1])}" r="${sr}"/><circle class="pl-sp1" cx="${r1(sc[0])}" cy="${r1(sc[1])}" r="${sr}" stroke-dasharray="${r1(sr * 1.6)} ${r1(sr * 4.7)}"/></g>`;
      return `<g class="${cls}"${act}>${shape(it, 'pl-rs')}${roomLabel(rm, it, Z)}${spin}</g>`;
    };
    F.it.forEach(it => {
      if (it.k === 'o') base += shape(it, 'pl-bg');
      else if (it.k === 'r') {
        const rm = rooms[it.id];
        top += rm ? roomG(rm, it) : `<g class="pl-miss">${shape(it, 'pl-ds')}${decLabel({ t: it.nm || it.id, c: it.c, r: it.r, p: it.p, a: it.a }, Z)}</g>`;
      } else if (it.k === 'd') {
        const rm = it.id && rooms[it.id];
        top += rm ? roomG(rm, Object.assign({}, it, { nm: it.id.replace(/^Н/, '') }))
          : `<g class="pl-d${it.cls ? ' is-' + it.cls : ''}">${shape(it, 'pl-ds')}${decLabel(it, Z)}</g>`;
      } else if (it.k === 'x') top += shape(it, 'pl-x');
      else if (it.k === 'b') top += shape(it, 'pl-b');
      else if (it.k === 's') top += stairs(it);
      else if (it.k === 'e') top += `<polygon class="pl-e${it.cls ? ' is-' + it.cls : ''}" points="${it.p.join(' ')}"/>`;
      else if (it.k === 'w') top += it.l.map(l => `<line class="pl-ln" x1="${l[0]}" y1="${l[1]}" x2="${l[2]}" y2="${l[3]}"/>`).join('');
      else if (it.k === 't') top += rot(it.a, it.c, T(it.c[0], it.c[1] + it.fs * 0.35, it.fs, 'pl-t' + (it.cls ? ' is-' + it.cls : ''), it.t));
    });
    if (!isNew) base = `<rect class="pl-bg" x="0" y="${F.f === '1' ? 0 : 26}" width="${PL[house].w}" height="${F.f === '1' ? F.h : 200}"/>` + base;
    return `<svg class="pl-svg${isNew ? ' is-new' : ''}" viewBox="${vb.join(' ')}" role="group" aria-label="${esc(F.f)}-й этаж">${base}${top}</svg>`;
  }

  const stat = (u, b) => `занято ${u} из ${b} · свободно ${Math.max(0, b - u)}`;

  function houseHTML(h, o) {
    const P = PL[h.name];
    const rooms = {}, fl = {};
    h.floors.forEach(F => { fl[F.f] = F; F.rooms.forEach(rm => { rooms[rm.n] = rm; }); });
    const used = {};
    let s = '';
    if (P) {
      P.fl.forEach(F => {
        const FF = fl[F.f] || { beds: 0, used: 0 };
        const svg = floorSVG(h.name, F, rooms, used, o);
        if (h.name === 'Новый') {   // подпись этажа — на самом плане, как на бумаге; под ней — занятость
          s += `<div class="pl-fl">${svg.replace('</svg>', T(560, 292, 14, 'pl-t is-mut', stat(FF.used, FF.beds)) + '</svg>')}</div>`;
        } else s += `<div class="pl-fl"><h3>${esc(F.f)}-й этаж <small>${stat(FF.used, FF.beds)}</small></h3>${svg}</div>`;
      });
      // все этажи — в одной полосе: на телефоне план сдвигается вбок одним движением, этажи — вместе
      s = `<p class="pl-hint">План шире экрана — сдвигайте его пальцем вбок.</p><div class="pl-sc"><div class="pl-in${h.name === 'Новый' ? ' is-new' : ''}">${s}</div></div>`;
    }
    const extra = [];
    h.floors.forEach(F => F.rooms.forEach(rm => { if (!used[rm.n] && (!o.ok || o.ok(rm))) extra.push(rm); }));
    if (extra.length) s += `<div class="pl-fl"><h3>${P ? 'Нет на плане' : ''}</h3><div class="ar-tiles">` + extra.map(rm => C.arTile(rm, o.attr, o.want, o.cur)).join('') + `</div></div>`;
    return s;
  }

  function wrap(H, o, first) {
    if (!H.length) return '';
    let cur = first && H.some(h => h.name === first) ? first : store.get();
    if (!H.some(h => h.name === cur)) cur = H[0].name;
    const two = H.length > 1;
    return `<div class="pl-wrap">` + (two ? `<div class="pl-sw" role="tablist" aria-label="Архондарик">` + H.map(h =>
      `<button type="button" role="tab" data-pl-h="${esc(h.name)}" aria-selected="${h.name === cur}">${esc(h.name)} архондарик<small>коек ${h.beds} · занято ${h.used} · свободно ${Math.max(0, h.beds - h.used)}</small></button>`).join('') + `</div>` : '') +
      H.map(h => `<div class="pl-h" data-pl-house="${esc(h.name)}"${h.name === cur ? '' : ' hidden'}>${houseHTML(h, o)}</div>`).join('') + `</div>`;
  }

  /* вкладка «Кельи»: перерисовываем, только если что-то поменялось, и сохраняем прокрутку планов вбок (на телефоне) */
  function rooms(H, el) {
    const html = H.length ? wrap(H, { attr: 'data-ar-room' }) : '<p class="adm-status">На листе «Кельи» пока нет келий.</p>';
    if (el._pl === html) return;
    const sc = Array.from(el.querySelectorAll('.pl-sc')).map(x => x.scrollLeft);
    el.innerHTML = html; el._pl = html;
    el.querySelectorAll('.pl-sc').forEach((x, i) => { if (sc[i]) x.scrollLeft = sc[i]; });
  }
  /* окно выбора кельи: та же схема; куда нельзя — бледно и не нажимается */
  function pick(H, ok, want, cur) {
    if (!H.some(h => h.floors.some(F => F.rooms.some(ok)))) return '';
    let first = '';
    H.forEach(h => h.floors.forEach(F => F.rooms.forEach(rm => { if (rm.n === cur) first = h.name; })));
    return wrap(H, { attr: 'data-ar-choose', ok, want, cur }, first);
  }

  const CSS = `
.pl-wrap{display:grid;gap:6px}
.pl-sw{display:flex;flex-wrap:wrap;gap:8px;margin:2px 0 4px}
.pl-sw button{flex:1 1 240px;min-height:48px;padding:6px 14px;border:1px solid var(--line);border-radius:12px;background:var(--paper);color:var(--ink);font:400 1.25rem/1.15 var(--f-display);text-align:left;cursor:pointer}
.pl-sw button small{display:block;margin-top:2px;font:400 .8125rem/1.3 var(--f-ui);color:var(--muted)}
.pl-sw button[aria-selected="true"]{border-color:var(--app,var(--dome));box-shadow:inset 0 0 0 2px var(--app,var(--dome))}
.pl-h{display:grid;gap:4px}
.pl-fl{display:grid;gap:4px;margin-bottom:8px}
.pl-fl h3{position:sticky;left:0;width:max-content;margin:2px 0 0;font-family:var(--f-display);font-size:1.0625rem;font-weight:400}
.pl-fl h3 small{font-family:var(--f-ui);font-size:.8125rem;color:var(--muted);margin-left:8px}
.pl-sc{overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain}
.pl-in{min-width:880px}
.pl-in.is-new{min-width:600px;max-width:900px;margin-inline:auto}
.pl-svg{display:block;width:100%;height:auto}
.pl-hint{display:none;margin:0;font-family:var(--f-ui);font-size:.8125rem;color:var(--muted)}
@media (max-width:899px){.pl-in{min-width:1120px}.pl-in.is-new{min-width:680px}.pl-hint{display:block}}
.pl-svg *{vector-effect:non-scaling-stroke}
.pl-svg text{font-family:var(--f-ui);fill:var(--ink);text-anchor:middle}
.pl-bg{fill:var(--wall);stroke:var(--ink);stroke-opacity:.6;stroke-width:1.3}
.pl-x{fill:none;stroke:var(--ink);stroke-opacity:.6;stroke-width:1.1}
.pl-b{fill:none;stroke:var(--ink);stroke-opacity:.7;stroke-width:3.2}
.pl-ln{stroke:var(--ink);stroke-opacity:.5;stroke-width:1}
.pl-e{fill:var(--line);stroke:var(--ink);stroke-opacity:.6;stroke-width:1}
.pl-e.is-yel{fill:#C9C46A}
.pl-ds{fill:color-mix(in srgb,var(--line) 45%,var(--wall));stroke:var(--ink);stroke-opacity:.6;stroke-width:1.1}
.pl-d.is-bal .pl-ds{fill:var(--wall)}
.pl-d.is-yel .pl-ds{fill:#F2EC8F}
.pl-dt{fill:var(--muted)!important;font-weight:600;letter-spacing:.02em}
.pl-t{font-weight:400}
.pl-t.is-fl{font-family:var(--f-display)!important}
.pl-t.is-mut{fill:var(--muted)!important}
.pl-miss .pl-ds{fill:none;stroke-dasharray:4 3}
.pl-r{cursor:pointer;outline:none}
.pl-rs{fill:var(--paper);stroke:var(--ink);stroke-opacity:.6;stroke-width:1.1;transition:stroke .15s}
.pl-r .pl-n{font-family:var(--f-display);font-weight:400}
.pl-r .pl-s{fill:var(--muted)}
.pl-r .pl-f{font-weight:600}
.pl-dot{fill:none;stroke:var(--ink);stroke-opacity:.55;stroke-width:1.5}
.pl-dot.on{fill:var(--ink);stroke-opacity:1}
.pl-r.is-part .pl-rs{fill:var(--gold-soft)}
.pl-r.is-full .pl-rs{fill:var(--dome)}
.pl-r.is-full text,.pl-r.is-full .pl-s{fill:var(--dome-ink)}
.pl-r.is-full .pl-s{fill-opacity:.85}
.pl-r.is-full .pl-dot{stroke:var(--dome-ink)}
.pl-r.is-full .pl-dot.on{fill:var(--dome-ink)}
.pl-r.is-over .pl-rs{fill:var(--danger-soft)}
.pl-r.is-over .pl-s{fill:var(--danger)}
.pl-r.is-off .pl-rs{fill:var(--wall);stroke-dasharray:5 4}
.pl-r.is-off text{fill:var(--muted)}
.pl-r.is-short{opacity:.6}
.pl-r.is-no{opacity:.35;cursor:default}
.pl-r.is-cur .pl-rs{stroke:var(--gold);stroke-width:4;stroke-opacity:1}
.pl-r:not(.is-no):hover .pl-rs,.pl-r:focus-visible .pl-rs{stroke:var(--app,var(--dome));stroke-width:3;stroke-opacity:1}
.pl-sp{visibility:hidden}
.pl-sp0{fill:none;stroke:var(--app,var(--dome));stroke-opacity:.28;stroke-width:2.5}
.pl-sp1{fill:none;stroke:var(--app,var(--dome));stroke-width:2.5;stroke-linecap:round;transform-box:fill-box;transform-origin:center;animation:plSpin .75s linear infinite}
.pl-r.is-full :is(.pl-sp0,.pl-sp1){stroke:var(--dome-ink)}
.pl-svg .pl-r.is-spin > *{visibility:visible}
.pl-svg .pl-r.is-spin :is(text,.pl-dot){visibility:hidden}
.pl-svg .pl-r.is-spin .pl-sp{visibility:visible}
@keyframes plSpin{to{transform:rotate(360deg)}}
.ar-dlg:has(.pl-wrap){width:min(1280px,calc(100vw - 20px))}
`;

  function init(ctx) {
    C = ctx;
    if (!document.getElementById('pl-css')) { const st = document.createElement('style'); st.id = 'pl-css'; st.textContent = CSS; document.head.appendChild(st); }
    document.addEventListener('click', e => {
      const b = e.target.closest && e.target.closest('[data-pl-h]');
      if (!b) return;
      const w = b.closest('.pl-wrap'), h = b.dataset.plH;
      store.set(h);
      w.querySelectorAll('[data-pl-h]').forEach(x => x.setAttribute('aria-selected', String(x === b)));
      w.querySelectorAll('[data-pl-house]').forEach(x => { x.hidden = x.dataset.plHouse !== h; });
    });
    document.addEventListener('keydown', e => {
      const t = e.target;
      if ((e.key === 'Enter' || e.key === ' ') && t.classList && t.classList.contains('pl-r')) { e.preventDefault(); t.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
    });
  }

  window.SPTPlan = { init, rooms, pick, PL };
})();
