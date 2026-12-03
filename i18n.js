(function(){
var UI={
'جووول! ⚽':'GOAL! ⚽','الحارس صدها! 🧤':'The keeper saved it! 🧤','دخل الهدف 😬':'It went in 😬','صديتها! 🧤':'Saved! 🧤','مبروك، كسبت! 🎉':'Congratulations, you won! 🎉',
'ملخص':'Summary','المصادر':'Sources','أنت':'You','الخصم':'Opponent','حارس':'GK','ملخص المباراة':'Match summary',
'عشان نعرف عدد الزوار بنستخدم خدمة':'To count visitors we use a service called',
'، وهي خدمة إحصائيات بتحترم الخصوصية. مابتستخدمش كوكيز، ومابتخزنش بيانات شخصية. اللي بتسجله أرقام عامة بس: الصفحة اللي اتفتحت، نوع المتصفح والنظام، الدولة، والموقع اللي جيت منه. الأرقام دي بتظهر لصاحب الموقع بس، ومفيش صفحة إحصائيات عامة.':', a privacy-friendly statistics service. It does not use cookies and does not store personal data. It only records general numbers: the page opened, browser type and system, country, and the site you came from. These numbers are visible to the site owner only, and there is no public stats page.',

'برشلونة اليوم':'Barça Today',
'أخبار · مباريات · نتائج · تحليل':'News · Fixtures · Results · Analysis',
'الرئيسية':'Home','الأخبار':'News','المباريات':'Fixtures','النتائج':'Results','قصص':'Stories','التحليل':'Analysis','ألعاب':'Games','بحث':'Search',
'القائمة':'Menu','إغلاق':'Close','سياسة الخصوصية':'Privacy policy','عن الموقع':'About','تواصل معنا':'Contact','الخصوصية':'Privacy','إخلاء مسؤولية':'Disclaimer',
'صفحتنا على فيسبوك':'Our Facebook page','صفحتنا على فيسبوك ↗':'Our Facebook page ↗','تابعنا على فيسبوك':'Follow us on Facebook','أخبار وتحديثات أكتر على صفحتنا.':'More news and updates on our page.',
'بيتحدث…':'Updating…','آخر الأخبار':'Latest news','كل الأخبار':'All news','كل المباريات':'All fixtures','آخر النتائج':'Latest results','كل النتائج':'All results',
'اقرا الخبر كامل ‹':'Read the full story ›','اقرأ أكتر':'Read more','المصدر:':'Source:','ويكيميديا':'Wikimedia','مباشر':'LIVE','الكل':'All',
'المباريات الجاية':'Upcoming fixtures','الجدول الرسمي على موقع النادي':'Official schedule on the club site','آخر 8 نتائج':'Last 8 results','كل النتائج على موقع النادي الرسمي':'All results on the official club site',
'نتيجة المباراة القادمة بتتضاف بعد ما تخلص.':'The next match result is added when it ends.',
'حكايات برشلونة':'Barça stories','قصص مكتوبة بصياغتنا، والمعلومات من مصادر مذكورة تحت كل قصة.':'Stories written in our own words. Facts come from the sources listed under each story.','قصص لاعيبة':'Player stories','قصص مباريات':'Match stories','‹ كل القصص':'‹ All stories','مش لاقيين القصة':'Story not found','أرقام سريعة':'Quick facts',
'تحليل وأرقام وتوقعات':'Analysis, numbers and predictions','أرقام الفريق واللاعبين':'Team and player numbers','ملاحظة':'Note','توقعات':'Predictions','توقعاتنا للماتشات الجاية':'Our predictions for the next matches',
'ده رأينا إحنا بناءً على الأرقام، مش معلومة مؤكدة ومش نصيحة مراهنات.':'This is our opinion based on the numbers. It is not a confirmed fact and not betting advice.',
'قراءات':'Reads','قراءات من برشلونة':'Barça reads','ده تحليل مش خبر. الأرقام من المصادر المذكورة، والرأي فيها رأيي أنا.':'This is analysis, not news. The numbers come from the listed sources, and the opinion is ours.',
'ركلات الترجيح':'Penalty shootout','5 ركلات تضربها، و5 ركلات تصدّها. اللي يجيب نتيجة أحسن يكسب. لعبة ترفيهية بس.':'You take 5 penalties and save 5. Best score wins. Just a fun game.','اضغط ابدأ':'Press start','ابدأ اللعب':'Start','العب تاني':'Play again',
'جووول!':'GOAL!','دخل الهدف':'It went in','ضربها برا!':'Off target!','صديتها!':'Saved!','برا المرمى!':'Off target!','الحارس صدها!':'The keeper saved it!','تعادل!':'Draw!','مبروك، كسبت!':'Congratulations, you won!','خسرت المرة دي، جرب تاني':'You lost this time, try again','دورك تضرب: اختار ناحية':'Your turn to shoot: pick a side','دورك تصد: اختار تنط فين':'Your turn to save: pick where to dive','شمال':'Left','نص':'Center','يمين':'Right',
'مين إحنا':'Who we are','موقع مشجعين، مش موقع النادي':'A fan site, not the club site',
'"برشلونة اليوم" موقع عربي بسيط بيجمع أخبار برشلونة ومواعيد ماتشاته ونتايجه في مكان واحد، بلغة مصرية سهلة. الموقع ده من مشجعين لمشجعين، وغير رسمي ومش تابع لنادي برشلونة ولا للرابطة.':'"Barça Today" is a simple site that gathers Barcelona news, fixtures and results in one place. It is made by fans for fans. It is unofficial and not affiliated with FC Barcelona or the league.',
'بنشتغل إزاي':'How we work',
'كل خبر بنكتبه بصياغتنا إحنا بعد ما نقرا المصدر، ومعاه اسم المصدر ورابطه، عشان تقدر ترجع للأصل. مابننسخش نصوص جاهزة. لو الخبر إشاعة انتقالات بنقول كده صراحة في العنوان.':'We write every news item in our own words after reading the source, with the source name and link so you can go back to the original. We do not copy ready-made text. If a story is a transfer rumour, we say so in the headline.',
'المواعيد والنتايج بناخدها من موقع النادي الرسمي ومواقع رياضية معروفة. الأرقام والإحصائيات معاها مصدرها وتاريخها.':'Fixtures and results come from the official club site and well-known sports sites. Numbers and stats come with their source and date.',
'الصور كلها من ويكيميديا كومنز بتراخيص حرة، واسم المصور والترخيص مكتوبين تحت كل صورة. مفيش شعارات للنادي.':'All photos are from Wikimedia Commons under free licences, with the photographer and licence shown under each photo. No club logos.',
'التحديث':'Updates','المحتوى بيتحدّث تلقائيًا كل فترة، وبنراجع الأخطاء اللي بتتبلّغ لنا. لو لقيت غلط في خبر أو رقم، ابعتلنا من صفحة "تواصل معنا" وهنصلحه.':'Content updates automatically every few minutes, and we review reported mistakes. If you find an error in a story or a number, send it from the "Contact" page and we will fix it.',
'الإعلانات والدعم':'Ads and support','الموقع حاليًا من غير إعلانات ومن غير اشتراكات. لو ده اتغير في يوم، هنقول ده بوضوح في صفحة الخصوصية.':'The site currently has no ads and no subscriptions. If that changes one day, we will say so clearly on the privacy page.',
'إيه اللي بنجمعه':'What we collect','مفيش تسجيل دخول ولا حسابات، ومابنطلبش منك اسم ولا إيميل ولا رقم تليفون.':'There are no logins or accounts, and we do not ask for your name, email or phone number.',
'اللي بيتخزن على جهازك':'What is stored on your device','التطبيق بيحفظ نسخة من الأخبار على جهازك (تخزين المتصفح) عشان يفتح بسرعة ويشتغل من غير نت. مفيهاش بيانات عنك.':'The app keeps a copy of the news on your device (browser storage) so it opens fast and works offline. It contains no data about you.',
'روابط خارجية':'External links','فيه روابط لمصادر الأخبار ولصفحتنا على فيسبوك. لما تفتح رابط منهم بتخرج من موقعنا، وبتبقى تحت سياسة خصوصية الموقع ده، مش سياستنا.':'There are links to news sources and to our Facebook page. When you open one, you leave our site and fall under that site\'s privacy policy, not ours.',
'الإعلانات':'Ads','حاليًا مفيش إعلانات. لو أضفنا إعلانات في المستقبل (زي إعلانات جوجل)، هنحدّث الصفحة دي ونوضح نوع الكوكيز المستخدمة قبل ما تبدأ.':'There are no ads right now. If we add ads in the future (such as Google ads), we will update this page and explain the cookies used before they start.',
'لأي سؤال عن الخصوصية، شوف صفحة "تواصل معنا".':'For any privacy question, see the "Contact" page.',
'لو لقيت غلط في خبر أو رقم، أو عندك اقتراح، أو صاحب حق في صورة أو نص وعايز تبلّغنا، ابعتلنا.':'If you find a mistake in a story or number, have a suggestion, or own the rights to a photo or text and want to tell us, write to us.',
'الأسرع إنك تبعتلنا رسالة على صفحتنا على فيسبوك. بنرد في أقرب وقت ممكن، لكن مش بنضمن وقت محدد.':'The fastest way is to message us on our Facebook page. We reply as soon as we can, but we cannot promise a set time.',
'لما تبلّغ عن غلط، اكتب اسم الخبر ورابطه والتصحيح اللي شايفه، ومصدر لو عندك.':'When you report a mistake, include the story title, its link, the correction you see, and a source if you have one.',
'موقع "برشلونة اليوم" غير رسمي، ومالوش أي علاقة بنادي برشلونة ولا برابطة الدوري الإسباني. أسماء الأندية واللاعبين والبطولات ملك أصحابها وبتتذكر هنا للإشارة والمعلومات بس.':'"Barça Today" is unofficial and has no connection to FC Barcelona or the Spanish league. Club, player and competition names belong to their owners and are used here for reference and information only.',
'الأخبار ملخصات بصياغتنا لتقارير منشورة عند مصادرها، ومعاها رابط المصدر. ممكن حاجة تتغير أو تتصحح بعد ما ننشرها. إشاعات الانتقالات إشاعات، مش اتفاقات.':'News items are summaries in our own words of reports published by their sources, with the source link. Things can change or be corrected after we publish. Transfer rumours are rumours, not agreements.',
'الأرقام والإحصائيات منقولة من المصادر المذكورة جنبها وبتاريخها، وممكن تكون اتغيرت بعد كده. التوقعات والتحليلات "رأينا" إحنا، مش معلومة مؤكدة، ومش نصيحة مراهنات ولا بنشجّع عليها.':'Numbers and stats are taken from the sources listed next to them, as of their date, and may have changed since. Predictions and analysis are our opinion, not confirmed facts, and not betting advice. We do not encourage betting.',
'مواعيد الماتشات ممكن تتغير. الأفضل تتأكد من موقع النادي الرسمي قبل ما تعتمد على ميعاد.':'Match times can change. It is best to check the official club site before relying on a time.',
'لو شايف إن حاجة في الموقع بتخالف حق من حقوقك، ابعتلنا من صفحة "تواصل معنا" وهنراجعها بسرعة.':'If you think something on the site infringes one of your rights, write to us from the "Contact" page and we will review it quickly.',
'دوّر في الموقع':'Search the site','اسم لاعب، فريق، أو كلمة من خبر':'A player, a team, or a word from a story','اكتب كلمتين على الأقل. جرّب اسم لاعب أو فريق.':'Type at least two letters. Try a player or team name.','جرّب كلمة تانية.':'Try another word.',
'‹ كل النتائج':'‹ All results','فوز لبرشلونة':'Barcelona win','ملخص المباراة':'Match summary','اللي حصل في المباراة':'What happened in the match','تقارير المباراة':'Match reports','تقرير خارجي، بيفتح في صفحة جديدة':'External report, opens in a new page','موقع النادي الرسمي: كل النتائج':'Official club site: all results','مصدر خارجي، بيفتح في صفحة جديدة':'External source, opens in a new page','رجوع للنتائج':'Back to results','مش لاقيين المباراة':'Match not found','مفيش تفاصيل إضافية متسجلة للمباراة دي لسه. التقارير فوق فيها التفاصيل.':'No extra details recorded for this match yet. The reports above have the details.',
'المباراة دلوقتي':'The match right now','مفيش مباراة شغالة دلوقتي.':'No match is on right now.','‹ المباريات':'‹ Fixtures','البدلاء':'Substitutes','التشكيلة الرسمية':'Official line-up','شوف التشكيلة الرسمية ‹':'See the official line-up ›','لسه مفيش تشكيلة':'No line-up yet','التشكيلة':'Line-up',
'‹ كل الأخبار':'‹ All news','مش لاقيين الخبر ده':'Story not found','· الصياغة بتاعتنا':'· In our own words','الخبر الأصلي عند المصدر ‹':'Original story at the source ›','سياق وأرقام':'Context and numbers','لسه مش محدد':'Not set yet',
'الماتش شغال دلوقتي':'The match is on now','الشوط الأول':'First half','الشوط التاني':'Second half','استراحة':'Half-time','استراحة بين الشوطين':'Half-time','انتهت المباراة':'Full time','نهاية المباراة':'Full time','وقت إضافي':'Extra time','النتيجة بتتحدث كل كام دقيقة، والدقيقة بتمشي لوحدها.':'The score updates every few minutes, and the minute runs on its own.','تفاصيل المباراة ‹':'Match details ›','آخر تحديث للنتيجة كان من وقت. ممكن تكون اتغيرت.':'The score was last updated a while ago. It may have changed.',
'يوم':'days','ساعة':'hours','دقيقة':'min','ثانية':'sec','مفيش أخبار في القسم ده دلوقتي.':'No news in this section right now.','تنبيه':'Notice','أخبار برشلونة':'Barcelona news','الجاي':'Next','الجاية':'Upcoming',
'الأقرب':'Next','الليلة':'Tonight','النهارده':'Today','بكرة':'Tomorrow','الأهداف':'Goals','الهدافين':'Scorers','لاعبين وأرقام':'Players and numbers','انتقالات (إشاعة)':'Transfers (rumour)','الإصابات':'Injuries','الفريق':'Team','مباريات':'Matches','التشكيلة الرسمية نزلت':'Official line-up is out',
'أخبار برشلونة أول بأول، مواعيد المباريات بتوقيت مكة، النتائج والقصص. موقع مشجعين غير رسمي.':'Barcelona news as it happens, fixtures in Mecca time, results and stories. Unofficial fan site.',
'تطبيق مشجعين غير رسمي ومش تابع للنادي. من غير شعارات. المواعيد والنتائج من موقع النادي الرسمي، والأخبار ملخصات بصياغتنا مع رابط المصدر. كل الصور من ويكيميديا كومنز بتراخيص حرة، والمصور مذكور تحت كل صورة.':'An unofficial fan app, not affiliated with the club. No logos. Fixtures and results come from the official club site, and news items are summaries in our own words with a source link. All photos are from Wikimedia Commons under free licences, with the photographer credited under each photo.',
'الصور من ويكيميديا كومنز، المصور والترخيص في أسفل صفحة الأخبار':'Photos from Wikimedia Commons, credits at the bottom of the news page'
};
var WD={'الأحد':'Sunday','الاثنين':'Monday','الثلاثاء':'Tuesday','الأربعاء':'Wednesday','الخميس':'Thursday','الجمعة':'Friday','السبت':'Saturday'};
var MN={'يناير':'January','فبراير':'February','مارس':'March','أبريل':'April','مايو':'May','يونيو':'June','يوليو':'July','أغسطس':'August','سبتمبر':'September','أكتوبر':'October','نوفمبر':'November','ديسمبر':'December'};
var W={
'برشلونة':'Barcelona','ملعب أبانكا ريازور':'Abanca Riazor stadium','لاكورونيا':'A Coruña','باكو':'Baku','أذربيجان':'Azerbaijan','أتلتيكو مدريد':'Atlético Madrid','باريس سان جيرمان':'Paris Saint-Germain','ديبورتيفو لا كورونيا':'Deportivo La Coruña','صباح':'Sabah','مالقة':'Málaga','أستون فيلا':'Aston Villa','ألافيس':'Alavés','ريال سوسيداد':'Real Sociedad','ريال مدريد':'Real Madrid','سيلتا فيغو':'Celta Vigo','سيلتا فيجو':'Celta Vigo','فياريال':'Villarreal','مانشستر سيتي':'Manchester City','مان سيتي':'Man City','إسبانيول':'Espanyol',
'سبوتيفاي كامب نو':'Spotify Camp Nou','لا روساليدا':'La Rosaleda','كامب نو':'Camp Nou','الليجا':'La Liga','دوري الأبطال':'Champions League','كأس الملك':'Copa del Rey',
'فوز':'Win','خسارة':'Loss','تعادل':'Draw','ضد':'vs','القاهرة':'Cairo','بتوقيت مكة المكرمة':'Mecca time','بتوقيت مكة':'Mecca time','صورة':'Photo','ويكيميديا':'Wikimedia','اتنشرت':'published','اتحدّث':'Updated','بيتحدث…':'Updating…','بيتحدث':'Updating','مفيش جديد':'Already up to date','تعذّر التحديث':'Update failed','رأينا':'Our pick','الأقرب':'Next','مباشر':'LIVE','الأهداف':'Goals',
'رافينيا':'Raphinha','لامين يامال':'Lamine Yamal','يامال':'Yamal','فيرمين لوبيز':'Fermín López','أنطوني غوردون':'Anthony Gordon','كريم أديمي':'Karim Adeyemi','غابرييل جيسوس':'Gabriel Jesus','أديمي':'Adeyemi','أليكس كامبوس':'Álex Campos','أوبلاك':'Oblak','أوريان غورين':'Aurélien Gorin','إريك غارسيا':'Eric García','إيريك جارسيا':'Eric García','بابلو باريوس':'Pablo Barrios','بالدي':'Baldé','بايينا':'Baena','بريان فارينياس':'Brian Farinas','بيدري':'Pedri','جوان جارسيا':'Joan García','جوردون':'Gordon','جوليانو سيميوني':'Giuliano Simeone','جيرارد مارتين':'Gerard Martín','خوليان ألفاريز':'Julián Álvarez','داني أولمو':'Dani Olmo','أولمو':'Olmo','رودري':'Rodri','شتشينسني':'Szczęsny','غافي':'Gavi','غريمالدو':'Grimaldo','كانسيلو':'Cancelo','كانغ إن لي':'Kang-in Lee','كريستنسن':'Christensen','كوبارسي':'Cubarsí','كوكي':'Koke','كوندي':'Koundé','لي نورمان':'Le Normand','ليفاكوفيتش':'Livaković','ماركوس يورينتي':'Marcos Llorente','هانكو':'Hancko',
'أندرياس كريستنسن':'Andreas Christensen','أندريس إنييستا':'Andrés Iniesta','إنييستا':'Iniesta','باو كوبارسي':'Pau Cubarsí','تشافي':'Xavi','تير شتيغن':'Ter Stegen','جافي':'Gavi','جود بيلينغهام':'Jude Bellingham','جول كوندي':'Jules Koundé','خوان لابورتا':'Joan Laporta','دييغو سيميوني':'Diego Simeone','روبرت ليفاندوفسكي':'Robert Lewandowski','رونالدينيو':'Ronaldinho','فرينكي دي يونغ':'Frenkie de Jong','فيران توريس':'Ferran Torres','فيرمين لوبيز':'Fermín López','كارليس بويول':'Carles Puyol','ليساندرو مارتينيز':'Lisandro Martínez','ليونيل ميسي':'Lionel Messi','ماركوس راشفورد':'Marcus Rashford','مقر برشلونة':'Barcelona HQ','ملعب أتلتيكو مدريد':'Atlético Madrid stadium','ملعب كامب نو':'Camp Nou stadium','منتخب إسبانيا':'Spain national team','نيكو ويليامز':'Nico Williams','نيمار':'Neymar','هانزي فليك':'Hansi Flick','يامال ونيكو ويليامز':'Yamal and Nico Williams','يوهان كرويف':'Johan Cruyff','مؤلف غير معروف':'Unknown author',
'ياهو سبورتس (باركا يونيفرسال)':'Yahoo Sports (Barça Universal)','ياهو سبورتس':'Yahoo Sports','موندو ديبورتيفو':'Mundo Deportivo','فور فور تو (عن فيتشاخيس)':'FourFourTwo (via Fichajes)','المصري اليوم':'Al-Masry Al-Youm','موقع النادي الرسمي':'Official club site','RT عربي':'RT Arabic','CNN بالعربية':'CNN Arabic',
'الفريق':'Team','الإصابات':'Injuries','مباريات':'Matches','انتقالات (إشاعة)':'Transfers (rumour)','إشاعة':'Rumour','لاعب ومدرب':'Player and coach','لاعب':'Player','مباراة':'Match','يناير':'January','فبراير':'February','مارس':'March','أبريل':'April','مايو':'May','يونيو':'June','يوليو':'July','أغسطس':'August','سبتمبر':'September','أكتوبر':'October','نوفمبر':'November','ديسمبر':'December'
};
for(var k in WD)W[k]=WD[k];for(var k in MN)W[k]=MN[k];
var keys=Object.keys(W).sort(function(a,b){return b.length-a.length}).map(function(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')});
var WRE=new RegExp('(?<![\\u0600-\\u06FF])(?:'+keys.join('|')+')(?![\\u0600-\\u06FF])','g');
var AR=/[\u0600-\u06FF]/;
var RULES=[
[/مصادر الأخبار:\s*/,'News sources: '],[/التشكيلة الرسمية/,'Official line-up'],[/اتنشرت/,'published'],
[/الصور من ويكيميديا كومنز، المصور والترخيص في أسفل صفحة الأخبار/,'Photos from Wikimedia Commons, credits at the bottom of the News page'],
[/^(\d+) خبر$/,'$1 stories'],[/^عرض أكتر \((\d+) باقي\)$/,'Show more ($1 left)'],
[/^آخر تحديث:\s*/,'Last updated: '],[/(\d{4}) في (\d)/g,'$1 at $2'],
[/^أحسن نتيجة ليك: (\d+) من (\d+) أهداف$/,'Your best score: $1 of $2 goals'],
[/^مفيش نتايج لـ "(.*)"$/,'No results for "$1"'],
[/الجولة (\d+) من الليجا \(مقدمة\)/g,'La Liga matchday $1 (brought forward)'],[/الجولة (\d+) من الليجا/g,'La Liga matchday $1'],
[/دوري الأبطال، الجولة (\d+)/g,'Champions League, matchday $1'],[/الجولة (\d+)/g,'Matchday $1'],
[/(\d{1,2}:\d{2}(?::\d{2})?)\s*ص(?![\u0600-\u06FF])/g,'$1 AM'],[/(\d{1,2}:\d{2}(?::\d{2})?)\s*م(?![\u0600-\u06FF])/g,'$1 PM'],
[/باقي\)/g,'left)'],[/بكرة · /g,'Tomorrow · '],[/الأقرب · /g,'Next · '],[/رأينا · /g,'Our pick · '],[/‹/g,'›'],[/،/g,','],[/·\s*$/,'']
];
var CACHE={};
function tr(s){
 if(!AR.test(s))return s;
 var lead=s.match(/^\s*/)[0],trail=s.match(/\s*$/)[0],t=s.trim();
 if(CACHE[t])return lead+CACHE[t]+trail;
 var o;
 if(UI.hasOwnProperty(t))o=UI[t];
 else{o=t;for(var i=0;i<RULES.length;i++)o=o.replace(RULES[i][0],RULES[i][1]);o=o.replace(WRE,function(m){return W[m]});if(AR.test(o)&&t.length>30)o=t;}
 CACHE[t]=o;return lead+o+trail}
window.TRX=tr;
})();
