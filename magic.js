// 星座魔法 + 高球社角色（共用）
window.GOLF_ZODIAC = [
 {name:'牡羊座',icon:'♈',from:[3,21],to:[4,19],good:'勇敢果斷、行動力強、熱情有感染力',
  magic:'火焰開球術：站上 Tee 台那一刻，你的氣勢就先贏了一半。',
  role:'開球大砲手',roleDesc:'第一洞永遠第一個開球，一桿把士氣打上天，帶著全組往前衝！'},
 {name:'金牛座',icon:'♉',from:[4,20],to:[5,20],good:'耐心細心、穩定可靠、懂得享受',
  magic:'大地穩桿術：越是關鍵的推桿，你的手越穩。',
  role:'果嶺推桿定海神針',roleDesc:'比賽最後一洞交給你最放心，也是球敘美食的最佳嚮導！'},
 {name:'雙子座',icon:'♊',from:[5,21],to:[6,20],good:'反應快、會溝通、很會帶氣氛',
  magic:'風之談笑術：一句話就能讓打壞的那一洞變成全組的笑點。',
  role:'球場氣氛王兼聯誼長',roleDesc:'負責揪團、串場、讓每次球敘都笑聲不斷，新手跟你同組最不緊張！'},
 {name:'巨蟹座',icon:'♋',from:[6,21],to:[7,22],good:'溫暖體貼、很會照顧人、觀察細膩',
  magic:'月光守護術：你總是先注意到誰的水喝完了、誰的手套破了。',
  role:'暖心後勤補給長',roleDesc:'球袋裡永遠有備用球、防曬和點心，社員有你就像有家人在場邊！'},
 {name:'獅子座',icon:'♌',from:[7,23],to:[8,22],good:'自信大方、領導魅力、很會鼓舞士氣',
  magic:'王者光環術：你一揮桿，整個球場都會看過來。',
  role:'開幕儀式主角＆隊長氣場',roleDesc:'社際賽站第一排、開球儀式拿麥克風，你就是高球社的門面！'},
 {name:'處女座',icon:'♍',from:[8,23],to:[9,22],good:'細心周到、條理清楚、品質把關',
  magic:'精準計桿術：每一桿、每一個規則你都記得清清楚楚。',
  role:'規則裁判＆記分官',roleDesc:'計分卡、差點、規則問題都找你，比賽公平又順暢就靠你！'},
 {name:'天秤座',icon:'♎',from:[9,23],to:[10,22],good:'公平協調、親和力強、美感好',
  magic:'平衡揮桿術：你的揮桿節奏，就像你的人緣一樣優雅。',
  role:'分組協調長＆社服美學擔當',roleDesc:'安排分組讓大家都開心，社服、社旗、合照造型也交給你最好看！'},
 {name:'天蠍座',icon:'♏',from:[10,23],to:[11,21],good:'專注堅持、觀察敏銳、使命感強',
  magic:'讀線透視術：草紋、坡度、風向，你一眼就看穿。',
  role:'果嶺讀線大師',roleDesc:'同組推桿前都想問你一句「往哪邊走？」，你是全社的秘密武器！'},
 {name:'射手座',icon:'♐',from:[11,22],to:[12,21],good:'樂觀開朗、熱愛冒險、行動積極',
  magic:'遠征飛球術：球飛得遠，夢想飛得更遠。',
  role:'遠征球場探路先鋒',roleDesc:'外縣市球場、海外高球之旅都由你開路，下一場遠征就看你規劃了！'},
 {name:'摩羯座',icon:'♑',from:[12,22],to:[1,19],good:'責任感強、穩重可靠、自律堅持',
  magic:'磐石苦練術：練習場上最後一個離開的，一定是你。',
  role:'練球紀律教頭＆社務財務長',roleDesc:'帶大家固定練球、把社務和帳目打理得清清楚楚，社團有你就穩了！'},
 {name:'水瓶座',icon:'♒',from:[1,20],to:[2,18],good:'創意靈活、獨立思考、樂於分享',
  magic:'科技揮桿術：揮桿數據、測距儀、新球具，你總是第一個玩透。',
  role:'揮桿數據分析師',roleDesc:'幫社員看揮桿影片、分享新球具和練球 App，讓全社一起進步！'},
 {name:'雙魚座',icon:'♓',from:[2,19],to:[3,20],good:'同理心強、溫柔包容、直覺細膩',
  magic:'夢幻第十九洞術：打完球的聚餐，因為你而更有溫度。',
  role:'第十九洞暖心長＆攝影師',roleDesc:'捕捉每個人最帥最美的揮桿瞬間，球敘後的聚餐有你就最溫暖！'}
];
window.golfZodiac = function(m,d){
  for (const z of GOLF_ZODIAC){
    const [fm,fd]=z.from,[tm,td]=z.to;
    if (fm<tm){ if((m===fm&&d>=fd)||(m===tm&&d<=td)||(m>fm&&m<tm)) return z; }
    else { if((m===fm&&d>=fd)||(m===tm&&d<=td)||(m>fm)||(m<tm)) return z; }
  }
  return GOLF_ZODIAC[0];
};
window.golfZodiacByName = function(n){ return GOLF_ZODIAC.find(z=>z.name===n) || null; };
window.magicCardHTML = function(name, z){
  return '<div class="zicon">'+z.icon+'</div>'
   + '<h2>✨ '+esc(name)+'，你是'+z.name+'！</h2>'
   + '<p class="label">🔮 你的星座魔法</p><p class="big">'+z.magic+'</p>'
   + '<p>你的星座優點：<b>'+z.good+'</b></p>'
   + '<p class="label">⛳ 你在高球社可以扮演的角色</p><p class="role">'+z.role+'</p><p>'+z.roleDesc+'</p>';
};
window.esc = function(s){ return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); };
window.apiPost = async function(body){
  const res = await fetch(window.APP_API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({token:window.APP_TOKEN},body))});
  return res.json();
};
