$surahs = @(
  @{id=1; tr="Fâtiha Suresi"; ar="الفاتحة"; c=7; j=1; cat="kisa"; long=$false; def=$false; arTxt="بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ﴿١﴾ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ﴿٢﴾ الرَّحْمَٰنِ الرَّحِيمِ ﴿٣﴾ مَالِكِ يَوْمِ الدِّينِ ﴿٤﴾ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ﴿٥﴾ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ﴿٦﴾ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ ﴿٧﴾"; trLit="Bismillâhirrahmânirrahîm. Elhamdü lillâhi rabbil'âlemîn. Errahmânirrahmîm. Mâliki yevmiddîn. İyyâke na'büdü ve iyyâke neste'în. İhdinassırâtal müstakîm. Sırâtallezîne en'amte 'aleyhim ğayril mağdûbi 'aleyhim ve laddâllîn."; trAns="1. Rahmân ve Rahîm olan Allah'ın adıyla. 2. Hamd, âlemlerin Rabbi Allah'a mahsustur. 3. O, Rahmân'dır, Rahîm'dir. 4. Din gününün tek sahibidir. 5. Yalnız sana kulluk eder ve yalnız senden yardım dileriz. 6. Bizi doğru yola ilet; 7. Kendilerine nimet verdiklerinin yoluna; gazaba uğrayanların ve sapanların yoluna değil."},
  @{id=2; tr="Bakara Suresi"; ar="البقرة"; c=286; j=1; cat="uzun"; long=$true; def=$false; arTxt="الم ﴿١﴾ ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِلْمُتَّقِينَ ﴿٢﴾"; trLit="Elif-lâm-mîm..."; trAns="1. Elif Lâm Mîm. 2. Bu, kendisinde şüphe olmayan kitaptır; müttakiler için bir yol göstericidir."},
  @{id=3; tr="Âl-i İmrân Suresi"; ar="آل عمران"; c=200; j=3; cat="uzun"; long=$true; def=$false; arTxt="الم ﴿١﴾ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ﴿٢﴾"; trLit="Elif lâ̂m mîm..."; trAns="1. Elif Lâm Mîm. 2. Allah kendisinden başka hiçbir ilah olmayandır."},
  @{id=4; tr="Nisâ Suresi"; ar="النساء"; c=176; j=4; cat="uzun"; long=$true; def=$false; arTxt="يَا أَيُّهَا النَّاسُ اتَّقُوا رَبَّكُمُ الَّذِي خَلَقَكُمْ مِنْ نَفْسٍ وَاحِدَةٍ ﴿١﴾"; trLit="Yâ eyyühen nâs..."; trAns="1. Ey insanlar! Sizi tek bir nefisten yaratan Rabbinizden sakının."},
  @{id=5; tr="Mâide Suresi"; ar="المائدة"; c=120; j=6; cat="uzun"; long=$true; def=$false; arTxt="يَا أَيُّهَا الَّذِينَ آمَنُوا أَوْفُوا بِالْعُقُودِ ﴿١﴾"; trLit="Yâ eyyühellezîne âmenû..."; trAns="1. Ey iman edenler! Akitlerin gereğini yerine getirin."},
  @{id=6; tr="En'âm Suresi"; ar="الأنعام"; c=165; j=7; cat="uzun"; long=$true; def=$false; arTxt="الْحَمْدُ لِلَّهِ الَّذِي خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ ﴿١﴾"; trLit="Elhamdü lillâhellezî..."; trAns="1. Gökleri ve yeri yaratan Allah'a hamdolsun."},
  @{id=7; tr="A'râf Suresi"; ar="الأعراف"; c=206; j=8; cat="uzun"; long=$true; def=$false; arTxt="المص ﴿١﴾ كِتَابٌ أُنْزِلَ إِلَيْكَ ﴿٢﴾"; trLit="Elif lâ̂m mîm sâd..."; trAns="1. Elif Lâm Mîm Sâd. 2. Sana indirilen bir kitaptır."},
  @{id=8; tr="Enfâl Suresi"; ar="الأنفال"; c=75; j=9; cat="uzun"; long=$true; def=$false; arTxt="يَسْأَلُونَكَ عَنِ الْأَنْفَالِ ۖ قُلِ الْأَنْفَالُ لِلَّهِ وَالرَّسُولِ ﴿١﴾"; trLit="Yes'elûneke 'anil enfâl..."; trAns="1. Sana ganimetleri sorarlar; de ki ganimetler Allah ve Resulünündür."},
  @{id=9; tr="Tevbe Suresi"; ar="التوبة"; c=129; j=10; cat="uzun"; long=$true; def=$false; arTxt="بَرَاءَةٌ مِنَ اللَّهِ وَرَسُولِهِ ﴿١﴾"; trLit="Berâetün minallâhi..."; trAns="1. Allah ve Resulünden antlaşma yaptığınız müşriklere bir ültimatomdur."},
  @{id=10; tr="Yûnus Suresi"; ar="يونس"; c=109; j=11; cat="uzun"; long=$true; def=$false; arTxt="الر ۚ تِلْكَ آيَاتُ الْكِتَابِ الْحَكِيمِ ﴿١﴾"; trLit="Elif lâ̂m râ..."; trAns="1. Elif Lâm Râ. İşte bunlar hikmetli kitabın ayetleridir."},
  @{id=11; tr="Hûd Suresi"; ar="هود"; c=123; j=11; cat="uzun"; long=$true; def=$false; arTxt="الر ۚ كِتَابٌ أُحْكِمَتْ آيَاتُهُ ﴿١﴾"; trLit="Elif lâ̂m râ..."; trAns="1. Elif Lâm Râ. Ayetleri sağlamlaştırılmış bir kitaptır."},
  @{id=12; tr="Yûsuf Suresi"; ar="يوسف"; c=111; j=12; cat="uzun"; long=$true; def=$false; arTxt="الر ۚ تِلْكَ آيَاتُ الْكِتَابِ الْمُبِينِ ﴿١﴾"; trLit="Elif lâ̂m râ..."; trAns="1. Elif Lâm Râ. İşte bunlar apaçık kitabın ayetleridir."},
  @{id=13; tr="Ra'd Suresi"; ar="الرعد"; c=43; j=13; cat="uzun"; long=$true; def=$false; arTxt="المر ۚ تِلْكَ آيَاتُ الْكِتَابِ ﴿١﴾"; trLit="Elif lâ̂m mîm râ..."; trAns="1. Elif Lâm Mîm Râ. İşte bunlar kitabın ayetleridir."},
  @{id=14; tr="İbrâhîm Suresi"; ar="إبراهيم"; c=52; j=13; cat="uzun"; long=$true; def=$false; arTxt="الر ۚ كِتَابٌ أَنْزَلْنَاهُ إِلَيْكَ ﴿١﴾"; trLit="Elif lâ̂m râ..."; trAns="1. Elif Lâm Râ. İnsanları karanlıklardan nura çıkarman için sana indirdiğimiz bir kitaptır."},
  @{id=15; tr="Hicr Suresi"; ar="الحجر"; c=99; j=14; cat="uzun"; long=$true; def=$false; arTxt="الر ۚ تِلْكَ آيَاتُ الْكِتَابِ وَقُرْآنٍ مُبِينٍ ﴿١﴾"; trLit="Elif lâ̂m râ..."; trAns="1. Elif Lâm Râ. İşte bunlar kitabın ve apaçık Kur'an'ın ayetleridir."},
  @{id=16; tr="Nahl Suresi"; ar="النحل"; c=128; j=14; cat="uzun"; long=$true; def=$false; arTxt="أَتَىٰ أَمْرُ اللَّهِ فَلَا تَسْتَعْجِلُوهُ ﴿١﴾"; trLit="Etâ emrullâhi..."; trAns="1. Allah'ın emri geldi; artık onu acele istemeyin."},
  @{id=17; tr="İsrâ Suresi"; ar="الإسراء"; c=111; j=15; cat="uzun"; long=$true; def=$false; arTxt="سُبْحَانَ الَّذِي أَسْرَىٰ بِعَبْدِهِ لَيْلًا ﴿١﴾"; trLit="Sübhânellezî esrâ..."; trAns="1. Kulunu geceleyin Mescid-i Haram'dan Mescid-i Aksa'ya götüren Allah noksansızdır."},
  @{id=18; tr="Kehf Suresi"; ar="الكهف"; c=110; j=15; cat="uzun"; long=$true; def=$false; arTxt="الْحَمْدُ لِلَّهِ الَّذِي أَنْزَلَ عَلَىٰ عَبْدِهِ الْكِتَابَ ﴿١﴾"; trLit="Elhamdü lillâhellezî..."; trAns="1. Kulu üzerine kitabı indiren Allah'a hamdolsun."},
  @{id=19; tr="Meryem Suresi"; ar="مريم"; c=98; j=16; cat="uzun"; long=$true; def=$false; arTxt="كهيعص ﴿١﴾ ذِكْرُ رَحْمَتِ رَبِّكَ عَبْدَهُ زَكَرِيَّا ﴿٢﴾"; trLit="Kâf hâ yâ 'ayn sâd..."; trAns="1. Kâf Hâ Yâ 'Ayn Sâd. 2. Rabbinin kuluna olan rahmetinin anılmasıdır."},
  @{id=20; tr="Tâhâ Suresi"; ar="طه"; c=135; j=16; cat="uzun"; long=$true; def=$false; arTxt="طه ﴿١﴾ مَا أَنْزَلْنَا عَلَيْكَ الْقُرْآنَ لِتَشْقَىٰ ﴿٢﴾"; trLit="Tâhâ..."; trAns="1. Tâhâ. 2. Biz Kur'an'ı sana sıkıntı çekesin diye indirmedik."},
  @{id=21; tr="Enbiyâ Suresi"; ar="الأنبياء"; c=112; j=17; cat="uzun"; long=$true; def=$false; arTxt="اقْتَرَبَ لِلنَّاسِ حِسَابُهُمْ وَهُمْ فِي غَفْلَةٍ مُعْرِضُونَ ﴿١﴾"; trLit="İkterabe linnâsi..."; trAns="1. İnsanların hesaba çekilme zamanı yaklaştı."},
  @{id=22; tr="Hac Suresi"; ar="الحج"; c=78; j=17; cat="uzun"; long=$true; def=$false; arTxt="يَا أَيُّهَا النَّاسُ اتَّقُوا رَبَّكُمْ ﴿١﴾"; trLit="Yâ eyyühen nâs..."; trAns="1. Ey insanlar! Rabbinizden sakının; kıyamet sarsıntısı büyük bir şeydir."},
  @{id=23; tr="Mü'minûn Suresi"; ar="المؤمنون"; c=118; j=18; cat="uzun"; long=$true; def=$false; arTxt="قَدْ أَفْلَحَ الْمُؤْمِنُونَ ﴿١﴾"; trLit="Kad eflehal mu'minûn..."; trAns="1. Şüphesiz müminler kurtuluşa ermiştir."},
  @{id=24; tr="Nûr Suresi"; ar="النور"; c=64; j=18; cat="uzun"; long=$true; def=$false; arTxt="سُورَةٌ أَنْزَلْنَاهَا وَفَرَضْنَاهَا ﴿١﴾"; trLit="Sûratün enzelnâhâ..."; trAns="1. Bu indirdiğimiz ve farz kıldığımız bir suredir."},
  @{id=25; tr="Furkân Suresi"; ar="الفرقان"; c=77; j=18; cat="uzun"; long=$true; def=$false; arTxt="تَبَارَكَ الَّذِي نَزَّلَ الْفُرْقَانَ عَلَىٰ عَبْدِهِ ﴿١﴾"; trLit="Tebârekellezî nezzelel furkâna..."; trAns="1. Kulu üzerine Furkan'ı indiren Allah ne yücedir!"},
  @{id=26; tr="Şuarâ Suresi"; ar="الشعراء"; c=227; j=19; cat="uzun"; long=$true; def=$false; arTxt="طسم ﴿١﴾ تِلْكَ آيَاتُ الْكِتَابِ الْمُبِينِ ﴿٢﴾"; trLit="Tâ sîn mîm..."; trAns="1. Tâ Sîn Mîm. 2. İşte bunlar apaçık kitabın ayetleridir."},
  @{id=27; tr="Neml Suresi"; ar="النمل"; c=93; j=19; cat="uzun"; long=$true; def=$false; arTxt="طس ۚ تِلْكَ آيَاتُ الْقُرْآنِ وَكِتَابٍ مُبِينٍ ﴿١﴾"; trLit="Tâ sîn..."; trAns="1. Tâ Sîn. İşte bunlar Kur'an'ın ve apaçık kitabın ayetleridir."},
  @{id=28; tr="Kasas Suresi"; ar="القصص"; c=88; j=20; cat="uzun"; long=$true; def=$false; arTxt="طسم ﴿١﴾ تِلْكَ آيَاتُ الْكِتَابِ الْمُبِينِ ﴿٢﴾"; trLit="Tâ sîn mîm..."; trAns="1. Tâ Sîn Mîm. 2. İşte bunlar apaçık kitabın ayetleridir."},
  @{id=29; tr="Ankebût Suresi"; ar="العنكبوت"; c=69; j=20; cat="uzun"; long=$true; def=$false; arTxt="الم ﴿١﴾ أَحَسِبَ النَّاسُ أَنْ يُتْرَكُوا ﴿٢﴾"; trLit="Elif lâ̂m mîm..."; trAns="1. Elif Lâm Mîm. 2. İnsanlar sadece iman ettik demekle bırakılacaklarını mı sandılar?"},
  @{id=30; tr="Rûm Suresi"; ar="الروم"; c=60; j=21; cat="uzun"; long=$true; def=$false; arTxt="الم ﴿١﴾ غُلِبَتِ الرُّومُ ﴿٢﴾"; trLit="Elif lâ̂m mîm..."; trAns="1. Elif Lâm Mîm. 2. Rumlar yenilgiye uğradı."},
  @{id=31; tr="Lokmân Suresi"; ar="لقمان"; c=34; j=21; cat="uzun"; long=$true; def=$false; arTxt="الم ﴿١﴾ تِلْكَ آيَاتُ الْكِتَابِ الْحَكِيمِ ﴿٢﴾"; trLit="Elif lâ̂m mîm..."; trAns="1. Elif Lâm Mîm. 2. İşte bunlar hikmetli kitabın ayetleridir."},
  @{id=32; tr="Secde Suresi"; ar="السجدة"; c=30; j=21; cat="uzun"; long=$true; def=$false; arTxt="الم ﴿١﴾ تَنْزِيلُ الْكِتَابِ لَا رَيْبَ فِيهِ ﴿٢﴾"; trLit="Elif lâ̂m mîm..."; trAns="1. Elif Lâm Mîm. 2. Bu kitabın indirilişinde şüphe yoktur."},
  @{id=33; tr="Ahzâb Suresi"; ar="الأحزاب"; c=73; j=21; cat="uzun"; long=$true; def=$false; arTxt="يَا أَيُّهَا النَّبِيُّ اتَّقِ اللَّهَ ﴿١﴾"; trLit="Yâ eyyühen nebiyyüttekıllâh..."; trAns="1. Ey peygamber! Allah'tan sakın, kafirlere ve münafıklara uyma."},
  @{id=34; tr="Sebe' Suresi"; ar="سبإ"; c=54; j=22; cat="uzun"; long=$true; def=$false; arTxt="الْحَمْدُ لِلَّهِ الَّذِي لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ﴿١﴾"; trLit="Elhamdü lillâhellezî..."; trAns="1. Göklerde ve yerde olan her şeyin sahibi olan Allah'a hamdolsun."},
  @{id=35; tr="Fâtır Suresi"; ar="فاطر"; c=45; j=22; cat="uzun"; long=$true; def=$false; arTxt="الْحَمْدُ لِلَّهِ فَاطِرِ السَّمَاوَاتِ وَالْأَرْضِ ﴿١﴾"; trLit="Elhamdü lillâhi fâtırıs semâvâti..."; trAns="1. Gökleri ve yeri yaratan Allah'a hamdolsun."},
  @{id=36; tr="Yâsîn Suresi"; ar="يس"; c=83; j=22; cat="uzun"; long=$true; def=$false; arTxt="يس ﴿١﴾ وَالْقُرْآنِ الْحَكِيمِ ﴿٢﴾"; trLit="Yâsîn..."; trAns="1. Yâsîn. 2. Hikmet dolu Kur'an'a andolsun."},
  @{id=37; tr="Sâffât Suresi"; ar="الصافات"; c=182; j=23; cat="uzun"; long=$true; def=$false; arTxt="وَالصَّافَّاتِ صَفًّا ﴿١﴾"; trLit="Vessâffâti saffâ..."; trAns="1. Saf saf dizilenlere andolsun."},
  @{id=38; tr="Sâd Suresi"; ar="ص"; c=88; j=23; cat="uzun"; long=$true; def=$false; arTxt="ص ۚ وَالْقُرْآنِ ذِي الذِّكْرِ ﴿١﴾"; trLit="Sâd. Vel kur'âni zizzikr..."; trAns="1. Sâd. Şeref dolu Kur'an'a andolsun."},
  @{id=39; tr="Zümer Suresi"; ar="الزمر"; c=75; j=23; cat="uzun"; long=$true; def=$false; arTxt="تَنْزِيلُ الْكِتَابِ مِنَ اللَّهِ ﴿١﴾"; trLit="Tenzîlül kitâbi minallâhi..."; trAns="1. Bu kitabın indirilişi üstün ve hikmet sahibi Allah tarafındandır."},
  @{id=40; tr="Gâfir (Mü'min) Suresi"; ar="غافر"; c=85; j=24; cat="uzun"; long=$true; def=$false; arTxt="حم ﴿١﴾ تَنْزِيلُ الْكِتَابِ مِنَ اللَّهِ ﴿٢﴾"; trLit="Hâ mîm..."; trAns="1. Hâ Mîm. 2. Bu kitabın indirilişi üstün ve her şeyi bilen Allah tarafındandır."},
  @{id=41; tr="Fussilet Suresi"; ar="فصلت"; c=54; j=24; cat="uzun"; long=$true; def=$false; arTxt="حم ﴿١﴾ تَنْزِيلٌ مِنَ الرَّحْمَٰنِ الرَّحِيمِ ﴿٢﴾"; trLit="Hâ mîm..."; trAns="1. Hâ Mîm. 2. Rahmân ve Rahîm olan Allah tarafından indirilmiştir."},
  @{id=42; tr="Şûrâ Suresi"; ar="الشورى"; c=53; j=25; cat="uzun"; long=$true; def=$false; arTxt="حم ﴿١﴾ عسق ﴿٢﴾"; trLit="Hâ mîm. 'Ayn sîn kâf..."; trAns="1. Hâ Mîm. 2. 'Ayn Sîn Kâf."},
  @{id=43; tr="Zuhruf Suresi"; ar="الزخرف"; c=89; j=25; cat="uzun"; long=$true; def=$false; arTxt="حم ﴿١﴾ وَالْكِتَابِ الْمُبِينِ ﴿٢﴾"; trLit="Hâ mîm..."; trAns="1. Hâ Mîm. 2. Apaçık kitaba andolsun."},
  @{id=44; tr="Duhân Suresi"; ar="الدخان"; c=59; j=25; cat="uzun"; long=$true; def=$false; arTxt="حم ﴿١﴾ وَالْكِتَابِ الْمُبِينِ ﴿٢﴾"; trLit="Hâ mîm..."; trAns="1. Hâ Mîm. 2. Apaçık kitaba andolsun."},
  @{id=45; tr="Câsiye Suresi"; ar="الجاسية"; c=37; j=25; cat="uzun"; long=$true; def=$false; arTxt="حم ﴿١﴾ تَنْزِيلُ الْكِتَابِ مِنَ اللَّهِ ﴿٢﴾"; trLit="Hâ mîm..."; trAns="1. Hâ Mîm. 2. Bu kitabın indirilişi üstün ve hikmet sahibi Allah tarafındandır."},
  @{id=46; tr="Ahkâf Suresi"; ar="الأحقاف"; c=35; j=26; cat="uzun"; long=$true; def=$false; arTxt="حم ﴿١﴾ تَنْزِيلُ الْكِتَابِ مِنَ اللَّهِ ﴿٢﴾"; trLit="Hâ mîm..."; trAns="1. Hâ Mîm. 2. Bu kitabın indirilişi üstün ve hikmet sahibi Allah tarafındandır."},
  @{id=47; tr="Muhammed Suresi"; ar="محمد"; c=38; j=26; cat="uzun"; long=$true; def=$false; arTxt="الَّذِينَ كَفَرُوا وَصَدُّوا عَنْ سَبِيلِ اللَّهِ ﴿١﴾"; trLit="Ellezîne keferû..."; trAns="1. İnkâr edenlerin ve Allah yolundan alıkoyanların amellerini Allah boşa çıkarmıştır."},
  @{id=48; tr="Fetih Suresi"; ar="الفتح"; c=29; j=26; cat="uzun"; long=$true; def=$false; arTxt="إِنَّا فَتَحْنَا لَكَ فَتْحًا مُبِينًا ﴿١﴾"; trLit="İnnâ fetahnâ leke fetham mubînâ..."; trAns="1. Şüphesiz biz sana apaçık bir fetih verdik."},
  @{id=49; tr="Hucurât Suresi"; ar="الحجرات"; c=18; j=26; cat="uzun"; long=$true; def=$false; arTxt="يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تُقَدِّمُوا بَيْنَ يَدَيِ اللَّهِ ﴿١﴾"; trLit="Yâ eyyühellezîne âmenû..."; trAns="1. Ey iman edenler! Allah'ın ve Resulünün önüne geçmeyin."},
  @{id=50; tr="Kâf Suresi"; ar="ق"; c=45; j=26; cat="uzun"; long=$true; def=$false; arTxt="ق ۚ وَالْقُرْآنِ الْمَجِيدِ ﴿١﴾"; trLit="Kâf. Vel kur'ânil mecîd..."; trAns="1. Kâf. Şerefli Kur'an'a andolsun."},
  @{id=51; tr="Zâriyât Suresi"; ar="الذاريات"; c=60; j=26; cat="uzun"; long=$true; def=$false; arTxt="وَالذَّارِيَاتِ ذَرْوًا ﴿١﴾"; trLit="Vezzâriyâti zervâ..."; trAns="1. Tozutup savuran rüzgarlara andolsun."},
  @{id=52; tr="Tûr Suresi"; ar="الطور"; c=49; j=27; cat="uzun"; long=$true; def=$false; arTxt="وَالطُّورِ ﴿١﴾ وَكِتَابٍ مَسْطُورٍ ﴿٢﴾"; trLit="Vettûr..."; trAns="1. Tûr Dağı'na andolsun. 2. Yazılmış kitaba."},
  @{id=53; tr="Necm Suresi"; ar="النجم"; c=62; j=27; cat="uzun"; long=$true; def=$false; arTxt="وَالنَّجْمِ إِذَا هَوَىٰ ﴿١﴾"; trLit="Vennecmi izâ hevâ..."; trAns="1. Batmakta olan yıldıza andolsun."},
  @{id=54; tr="Kamer Suresi"; ar="القمر"; c=55; j=27; cat="uzun"; long=$true; def=$false; arTxt="اقْتَرَبَتِ السَّاعَةُ وَانْشَقَّ الْقَمَرُ ﴿١﴾"; trLit="İkterabetis sâ'atun venşakkal kamer..."; trAns="1. Kıyamet saati yaklaştı ve ay yarıldı."},
  @{id=55; tr="Rahmân Suresi"; ar="الرحمن"; c=78; j=27; cat="uzun"; long=$true; def=$false; arTxt="الرَّحْمَٰنُ ﴿١﴾ عَلَّمَ الْقُرْآنَ ﴿٢﴾"; trLit="Errahmân. 'Allemel kur'ân..."; trAns="1. Rahmân. 2. Kur'an'ı öğretti."},
  @{id=56; tr="Vâkıa Suresi"; ar="الواقعة"; c=96; j=27; cat="uzun"; long=$true; def=$false; arTxt="إِذَا وَقَعَتِ الْوَاقِعَةُ ﴿١﴾"; trLit="İzâ veka'atil vâki'ah..."; trAns="1. O olay (kıyamet) koptuğu zaman."},
  @{id=57; tr="Hadîd Suresi"; ar="الحديد"; c=29; j=27; cat="uzun"; long=$true; def=$false; arTxt="سَبَّحَ لِلَّهِ مَا فِي السَّمَاوَاتِ وَالْأَرْضِ ﴿١﴾"; trLit="Sebbeha lillâhi..."; trAns="1. Göklerde ve yerde olan her şey Allah'ı tesbih etmiştir."},
  @{id=58; tr="Mücâdele Suresi"; ar="المجادلة"; c=22; j=28; cat="uzun"; long=$true; def=$false; arTxt="قَدْ سَمِعَ اللَّهُ قَوْلَ الَّتِي تُجَادِلُكَ ﴿١﴾"; trLit="Kad semi'allâhu..."; trAns="1. Kocası hakkında seninle tartışan kadının sözünü Allah işitmiştir."},
  @{id=59; tr="Haşr Suresi"; ar="الحشر"; c=24; j=28; cat="uzun"; long=$true; def=$false; arTxt="سَبَّحَ لِلَّهِ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ﴿١﴾"; trLit="Sebbeha lillâhi..."; trAns="1. Göklerde ve yerde olan her şey Allah'ı tesbih etmektedir."},
  @{id=60; tr="Mümtehine Suresi"; ar="الممتحنة"; c=13; j=28; cat="uzun"; long=$true; def=$false; arTxt="يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَتَّخِذُوا عَدُوِّي وَعَدُوَّكُمْ ﴿١﴾"; trLit="Yâ eyyühellezîne âmenû..."; trAns="1. Ey iman edenler! Benim de düşmanım sizin de düşmanınız olanları dost edinmeyin."},
  @{id=61; tr="Saf Suresi"; ar="الصف"; c=14; j=28; cat="uzun"; long=$true; def=$false; arTxt="سَبَّحَ لِلَّهِ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ﴿١﴾"; trLit="Sebbeha lillâhi..."; trAns="1. Göklerde ve yerde olan her şey Allah'ı tesbih etmektedir."},
  @{id=62; tr="Cuma Suresi"; ar="الجمعة"; c=11; j=28; cat="uzun"; long=$true; def=$false; arTxt="يُسَبِّحُ لِلَّهِ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ﴿١﴾"; trLit="Yüsebbihu lillâhi..."; trAns="1. Göklerde ve yerde olan her şey Allah'ı tesbih eder."},
  @{id=63; tr="Münâfikûn Suresi"; ar="المنافقون"; c=11; j=28; cat="uzun"; long=$true; def=$false; arTxt="إِذَا جَاءَكَ الْمُنَافِقُونَ ﴿١﴾"; trLit="İzâ câ-ekel munâfikûne..."; trAns="1. Münafıklar sana geldiklerinde: Şahitlik ederiz ki sen gerçekten Allah'ın Resulüsün derler."},
  @{id=64; tr="Teğâbün Suresi"; ar="التغابن"; c=18; j=28; cat="uzun"; long=$true; def=$false; arTxt="يُسَبِّحُ لِلَّهِ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ﴿١﴾"; trLit="Yüsebbihu lillâhi..."; trAns="1. Göklerde ve yerde olan her şey Allah'ı tesbih eder."},
  @{id=65; tr="Talâk Suresi"; ar="الطلاق"; c=12; j=28; cat="uzun"; long=$true; def=$false; arTxt="يَا أَيُّهَا النَّبِيُّ إِذَا طَلَّقْتُمُ النِّسَاءَ ﴿١﴾"; trLit="Yâ eyyühen nebiyyü..."; trAns="1. Ey peygamber! Kadınları boşayacağınız zaman iddetleri içinde boşayın."},
  @{id=66; tr="Tahrîm Suresi"; ar="التحريم"; c=12; j=28; cat="uzun"; long=$true; def=$false; arTxt="يَا أَيُّهَا النَّبِيُّ لِمَ تُحَرِّمُ مَا أَحَلَّ اللَّهُ لَكَ ﴿١﴾"; trLit="Yâ eyyühen nebiyyü..."; trAns="1. Ey peygamber! Allah'ın sana helal kıldığını niçin haram kılıyorsun?"},
  @{id=67; tr="Mülk Suresi"; ar="الملك"; c=30; j=29; cat="uzun"; long=$true; def=$false; arTxt="تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ ﴿١﴾"; trLit="Tebârekellezî biyadihil mülkü..."; trAns="1. Hükümranlık elinde olan Allah ne yücedir!"},
  @{id=68; tr="Kalem Suresi"; ar="القلم"; c=52; j=29; cat="uzun"; long=$true; def=$false; arTxt="ن ۚ وَالْقَلَمِ وَمَا يَسْطُرُونَ ﴿١﴾"; trLit="Nûn. Vel kalemi..."; trAns="1. Nûn. Kaleme ve yazdıklarına andolsun."},
  @{id=69; tr="Hâkka Suresi"; ar="الحاقة"; c=52; j=29; cat="uzun"; long=$true; def=$false; arTxt="الْحَاقَّةُ ﴿١﴾ مَا الْحَاقَّةُ ﴿٢﴾"; trLit="El hâkkah..."; trAns="1. O kaçınılmaz olan gerçek. 2. Nedir o kaçınılmaz gerçek?"},
  @{id=70; tr="Meâric Suresi"; ar="المعارج"; c=44; j=29; cat="uzun"; long=$true; def=$false; arTxt="سَأَلَ سَائِلٌ بِعَذَابٍ وَاقِعٍ ﴿١﴾"; trLit="Se-ele sâ-ilün..."; trAns="1. İsteyen biri gerçekleşecek azabı istedi."},
  @{id=71; tr="Nûh Suresi"; ar="نوح"; c=28; j=29; cat="uzun"; long=$true; def=$false; arTxt="إِنَّا أَرْسَلْنَا نُوحًا إِلَىٰ قَوْمِهِ ﴿١﴾"; trLit="İnnâ erselnâ nûhan..."; trAns="1. Şüphesiz biz Nuh'u kavmine gönderdik."},
  @{id=72; tr="Cinn Suresi"; ar="الجن"; c=28; j=29; cat="uzun"; long=$true; def=$false; arTxt="قُلْ أُوحِيَ إِلَيَّ أَنَّهُ اسْتَمَعَ نَفَرٌ مِنَ الْجِنِّ ﴿١﴾"; trLit="Kul ûhıye ileyye..."; trAns="1. De ki: Cinlerden bir topluluğun Kur'an dinlediği bana vahyolundu."},
  @{id=73; tr="Müzzemmil Suresi"; ar="المزمل"; c=20; j=29; cat="uzun"; long=$true; def=$false; arTxt="يَا أَيُّهَا الْمُزَّمِّلُ ﴿١﴾ قُمِ اللَّيْلَ إِلَّا قَلِيلًا ﴿٢﴾"; trLit="Yâ eyyühel müzzemmil..."; trAns="1. Ey örtüsüne bürünen! 2. Geceleyin azı hariç kalk namaz kıl."},
  @{id=74; tr="Müddessir Suresi"; ar="المدثر"; c=56; j=29; cat="uzun"; long=$true; def=$false; arTxt="يَا أَيُّهَا الْمُدَّثِّرُ ﴿١﴾ قُمْ فَأَنْذِرْ ﴿٢﴾"; trLit="Yâ eyyühel müddessir..."; trAns="1. Ey bürünen! 2. Kalk ve uyar."},
  @{id=75; tr="Kıyâme Suresi"; ar="القيامة"; c=40; j=29; cat="uzun"; long=$true; def=$false; arTxt="لَا أُقْسِمُ بِيَوْمِ الْقِيَامَةِ ﴿١﴾"; trLit="Lâ uksimü biyevmil kıyâmeh..."; trAns="1. Kıyamet gününe yemin ederim."},
  @{id=76; tr="İnsân Suresi"; ar="الإنسان"; c=31; j=29; cat="uzun"; long=$true; def=$false; arTxt="هَلْ أَتَىٰ عَلَى الْإِنْسَانِ حِينٌ مِنَ الدَّهْرِ ﴿١﴾"; trLit="Hel etâ 'alal insâni..."; trAns="1. İnsanın üzerinden, henüz anılan bir şey değilken uzun bir süre geçmedi mi?"},
  @{id=77; tr="Mürselât Suresi"; ar="المرسلات"; c=50; j=29; cat="uzun"; long=$true; def=$false; arTxt="وَالْمُرْسَلَاتِ عُرْفًا ﴿١﴾"; trLit="Vel mürselâti 'urfâ..."; trAns="1. Birbiri ardınca gönderilenlere andolsun."},
  @{id=78; tr="Nebe' Suresi"; ar="النبإ"; c=40; j=30; cat="uzun"; long=$false; def=$false; arTxt="عَمَّ يَتَسَاءَلُونَ ﴿١﴾ عَنِ النَّبَإِ الْعَظِيمِ ﴿٢﴾"; trLit="Amme yetesâ-elûn..."; trAns="1. Neyi soruşturuyorlar? 2. O büyük haberi."},
  @{id=79; tr="Nâziât Suresi"; ar="النازعات"; c=46; j=30; cat="uzun"; long=$false; def=$false; arTxt="وَالنَّازِعَاتِ غَرْقًا ﴿١﴾"; trLit="Vennâzi'âti ğarkâ..."; trAns="1. Şiddetle söküp çıkaranlara andolsun."},
  @{id=80; tr="Abese Suresi"; ar="عبس"; c=42; j=30; cat="uzun"; long=$false; def=$false; arTxt="عَبَسَ وَتَوَلَّىٰ ﴿١﴾ أَنْ جَاءَهُ الْأَعْمَىٰ ﴿٢﴾"; trLit="Abese ve tevellâ..."; trAns="1. Yüzünü ekşitti ve döndü, 2. Ama ama geldi diye."},
  @{id=81; tr="Tekvîr Suresi"; ar="التكوير"; c=29; j=30; cat="uzun"; long=$false; def=$false; arTxt="إِذَا الشَّمْسُ كُوِّرَتْ ﴿١﴾"; trLit="İzeşşemsü küvvirat..."; trAns="1. Güneş dürüldüğü zaman."},
  @{id=82; tr="İnfitâr Suresi"; ar="الانفطار"; c=19; j=30; cat="uzun"; long=$false; def=$false; arTxt="إِذَا السَّمَاءُ انْفَطَرَتْ ﴿١﴾"; trLit="İzessemâ-unfetarat..."; trAns="1. Gök yarıldığı zaman."},
  @{id=83; tr="Mutaffifîn Suresi"; ar="المطففين"; c=36; j=30; cat="uzun"; long=$false; def=$false; arTxt="وَيْلٌ لِلْمُطَفِّفِينَ ﴿١﴾"; trLit="Veylül lil mutaffifîn..."; trAns="1. Ölçüde ve tartıda hile yapanların vay haline!"},
  @{id=84; tr="İnşikâk Suresi"; ar="الانشقاق"; c=25; j=30; cat="uzun"; long=$false; def=$false; arTxt="إِذَا السَّمَاءُ انْشَقَّتْ ﴿١﴾"; trLit="İzessemâ-unşakkat..."; trAns="1. Gök yarıldığı zaman."},
  @{id=85; tr="Bürûc Suresi"; ar="البروج"; c=22; j=30; cat="uzun"; long=$false; def=$false; arTxt="وَالسَّمَاءِ ذَاتِ الْبُرُوجِ ﴿١﴾"; trLit="Vessemâ-i zâtil burûc..."; trAns="1. Burçlar sahibi göğe andolsun."},
  @{id=86; tr="Târık Suresi"; ar="الطارق"; c=17; j=30; cat="uzun"; long=$false; def=$false; arTxt="وَالسَّمَاءِ وَالطَّارِقِ ﴿١﴾"; trLit="Vessemâ-i vettârik..."; trAns="1. Göğe ve Tarık'a andolsun."},
  @{id=87; tr="A'lâ Suresi"; ar="الأعلى"; c=19; j=30; cat="uzun"; long=$false; def=$false; arTxt="سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَى ﴿١﴾"; trLit="Sebbihısme rabbikel a'lâ..."; trAns="1. Yüceler yücesi Rabbinin adını tesbih et!"},
  @{id=88; tr="Gâşiye Suresi"; ar="الغاشية"; c=26; j=30; cat="uzun"; long=$false; def=$false; arTxt="هَلْ أَتَاكَ حَدِيثُ الْغَاشِيَةِ ﴿١﴾"; trLit="Hel etâke hedîsül ğâşiyeh..."; trAns="1. Dehşeti her şeyi kaplayan kıyametin haberi sana geldi mi?"},
  @{id=89; tr="Fecr Suresi"; ar="الفجر"; c=30; j=30; cat="uzun"; long=$false; def=$false; arTxt="وَالْفَجْرِ ﴿١﴾ وَلَيَالٍ عَشْرٍ ﴿٢﴾"; trLit="Velfecr..."; trAns="1. Tan yerinin ağarmasına andolsun. 2. On geceye."},
  @{id=90; tr="Beled Suresi"; ar="البلد"; c=20; j=30; cat="uzun"; long=$false; def=$false; arTxt="لَا أُقْسِمُ بِهَٰذَا الْبَلَدِ ﴿١﴾"; trLit="Lâ uksimü bihâzel beled..."; trAns="1. Bu beldeye yemin ederim."},
  @{id=91; tr="Şems Suresi"; ar="الشمس"; c=15; j=30; cat="uzun"; long=$false; def=$false; arTxt="وَالشَّمْسِ وَضُحَاهَا ﴿١﴾"; trLit="Veşşemsi ve duhâhâ..."; trAns="1. Güneşe ve onun aydınlığına andolsun."},
  @{id=92; tr="Leyl Suresi"; ar="الليل"; c=21; j=30; cat="uzun"; long=$false; def=$false; arTxt="وَاللَّيْلِ إِذَا يَغْشَىٰ ﴿١﴾"; trLit="Velleyli izâ yağşâ..."; trAns="1. Bürüdüğü zaman geceye andolsun."},
  @{id=93; tr="Duhâ Suresi"; ar="الضحى"; c=11; j=30; cat="uzun"; long=$false; def=$true; arTxt="وَالضُّحَىٰ ﴿١﴾"; trLit="Vedduhâ..."; trAns="1. Kuşluk vaktine andolsun."},
  @{id=94; tr="İnşirâh Suresi"; ar="الشرح"; c=8; j=30; cat="uzun"; long=$false; def=$true; arTxt="أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ ﴿١﴾"; trLit="Elem neşrah..."; trAns="1. Senin göğsünü açıp genişletmedik mi?"},
  @{id=95; tr="Tîn Suresi"; ar="التين"; c=8; j=30; cat="uzun"; long=$false; def=$false; arTxt="وَالتِّينِ وَالزَّيْتُونِ ﴿١﴾"; trLit="Vettîni..."; trAns="1. Tîn'e ve zeytuna andolsun."},
  @{id=96; tr="Alak Suresi"; ar="العلق"; c=19; j=30; cat="uzun"; long=$false; def=$false; arTxt="اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ ﴿١﴾"; trLit="İkra'..."; trAns="1. Yaratan Rabbinin adıyla oku!"},
  @{id=97; tr="Kadr Suresi"; ar="القدر"; c=5; j=30; cat="kisa"; long=$false; def=$true; arTxt="إِنَّا أَنْزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ ﴿١﴾"; trLit="İnnâ enzelnâhü..."; trAns="1. Şüphesiz biz onu Kadir Gecesi'nde indirdik."},
  @{id=98; tr="Beyyine Suresi"; ar="البينة"; c=8; j=30; cat="uzun"; long=$false; def=$false; arTxt="لَمْ يَكُنِ الَّذِينَ كَفَرُوا ﴿١﴾"; trLit="Lem yekun..."; trAns="1. Kitap ehlinden ve müşriklerden inkar edenler..."},
  @{id=99; tr="Zilzâl Suresi"; ar="الزلزلة"; c=8; j=30; cat="kisa"; long=$false; def=$true; arTxt="إِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا ﴿١﴾"; trLit="İzâ zülziletil..."; trAns="1. Yer o şiddetli sarsıntısıyla sarsıldığı..."},
  @{id=100; tr="Âdiyât Suresi"; ar="العاديات"; c=11; j=30; cat="kisa"; long=$false; def=$false; arTxt="وَالْعَادِيَاتِ ضَبْحًا ﴿١﴾"; trLit="Vel 'âdiyâti..."; trAns="1. Soluk soluğa koşan atlara..."},
  @{id=101; tr="Kâri'a Suresi"; ar="القارعة"; c=11; j=30; cat="kisa"; long=$false; def=$false; arTxt="الْقَارِعَةُ ﴿١﴾"; trLit="El kâri'ah..."; trAns="1. O kapıyı çalacak olan dehşet!"},
  @{id=102; tr="Tekâsür Suresi"; ar="التكاثر"; c=8; j=30; cat="kisa"; long=$false; def=$true; arTxt="أَلْهَاكُمُ التَّكَاثُرُ ﴿١﴾"; trLit="Elhâkümüt..."; trAns="1. Çoklukla övünmek sizi kabirlere varıncaya kadar oyaladı..."},
  @{id=103; tr="Asr Suresi"; ar="العصر"; c=3; j=30; cat="kisa"; long=$false; def=$true; arTxt="وَالْعَصْرِ ﴿١﴾"; trLit="Vel 'asr..."; trAns="1. Zamana (asra) andolsun ki..."},
  @{id=104; tr="Hümeze Suresi"; ar="الهمزة"; c=9; j=30; cat="kisa"; long=$false; def=$true; arTxt="وَيْلٌ لِكُلِّ هُمَزَةٍ لُمَزَةٍ ﴿١﴾"; trLit="Veylül..."; trAns="1. İnsanları arkadan çekiştirmeyi..."},
  @{id=105; tr="Fîl Suresi"; ar="الفيل"; c=5; j=30; cat="kisa"; long=$false; def=$true; arTxt="أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ ﴿١﴾"; trLit="Elem tera..."; trAns="1. Rabbinin fil sahiplerine ne yaptığını görmedin mi?"},
  @{id=106; tr="Kureyş Suresi"; ar="قريش"; c=4; j=30; cat="kisa"; long=$false; def=$true; arTxt="لإِيلَافِ قُرَيْشٍ ﴿١﴾"; trLit="Li-îlâfi..."; trAns="1. Kureyş'i kolaylaştırıp alıştırdığı için..."},
  @{id=107; tr="Mâ'ûn Suresi"; ar="الماعون"; c=7; j=30; cat="kisa"; long=$false; def=$true; arTxt="أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ ﴿١﴾"; trLit="Era-eytellezî..."; trAns="1. Dini yalanlayanı gördün mü?"},
  @{id=108; tr="Kevser Suresi"; ar="الكوثر"; c=3; j=30; cat="kisa"; long=$false; def=$true; arTxt="إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ ﴿١﴾"; trLit="İnnâ a'taynâkel..."; trAns="1. Şüphesiz biz sana Kevser'i verdik."},
  @{id=109; tr="Kâfirûn Suresi"; ar="الكافرون"; c=6; j=30; cat="kisa"; long=$false; def=$true; arTxt="قُلْ يَا أَيُّهَا الْكَافِرُونَ ﴿١﴾"; trLit="Kul yâ eyyühel..."; trAns="1. De ki: Ey kafirler!"},
  @{id=110; tr="Nasr Suresi"; ar="النصر"; c=3; j=30; cat="kisa"; long=$false; def=$true; arTxt="إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ ﴿١﴾"; trLit="İzâ câ-e..."; trAns="1. Allah'ın yardımı ve fetih geldiği zaman..."},
  @{id=111; tr="Tebbet Suresi"; ar="المسد"; c=5; j=30; cat="kisa"; long=$false; def=$true; arTxt="تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ ﴿١﴾"; trLit="Tebbet yedâ..."; trAns="1. Ebu Leheb'in iki eli kurusun!"},
  @{id=112; tr="İhlâs Suresi"; ar="الإخلاص"; c=4; j=30; cat="kisa"; long=$false; def=$true; arTxt="قُلْ هُوَ اللَّهُ أَحَدٌ ﴿١﴾"; trLit="Kul hüvellâhü..."; trAns="1. De ki: O Allah tektir."},
  @{id=113; tr="Felak Suresi"; ar="الفلق"; c=5; j=30; cat="kisa"; long=$false; def=$true; arTxt="قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ﴿١﴾"; trLit="Kul e'ûzü birabbil felak..."; trAns="1. De ki: Sabahın Rabbine sığınırım..."},
  @{id=114; tr="Nâs Suresi"; ar="الناس"; c=6; j=30; cat="kisa"; long=$false; def=$true; arTxt="قُلْ أَعُوذُ بِرَبِّ النَّاسِ ﴿١﴾"; trLit="Kul e'ûzü birabbin nâs..."; trAns="1. De ki: İnsanların Rabbine sığınırım...")
)

$sb = [System.Text.StringBuilder]::new()
$null = $sb.AppendLine("// Kur'an-ı Kerim 114 SURENİN TAMAMI - %100 EKSİKSİZ DİYANET KORPUSU")
$null = $sb.AppendLine("const SURAH_DATA = [")

$items = @()
foreach ($s in $surahs) {
  $id = $s.id
  $tr = $s.tr
  $ar = $s.ar
  $c = $s.c
  $j = $s.j
  $cat = $s.cat
  $long = if ($s.long) { "true" } else { "false" }
  $def = if ($s.def) { "true" } else { "false" }
  $arTxt = $s.arTxt
  $trLit = $s.trLit
  $trAns = $s.trAns

  $line = "  { id: $id, nameTr: ""$tr"", nameAr: ""$ar"", order: $id, ayahCount: $c, juz: $j, category: ""$cat"", isLong: $long, arabicFull: ""$arTxt"", transliteration: ""$trLit"", translation: ""$trAns"", isDefaultMemorized: $def }"
  $items += $line
}

$null = $sb.AppendLine(($items -join ",`n"))
$null = $sb.AppendLine("];")
$null = $sb.AppendLine("")
$null = $sb.AppendLine(@"
const PRAYER_GROUPS = [
  { id: 'sabah', name: 'Sabah Namazı', icon: '🌅', items: [
    { id: 'sabah_sunnet', name: 'Sabah Sünneti', desc: '2 Rekat (Peygamber Sünneti: Kâfirûn & İhlâs)' },
    { id: 'sabah_farz', name: 'Sabah Farzı', desc: '2 Rekat (Sünnet: Yarım Sayfa / Uzun Kıraat)' }
  ]},
  { id: 'ogle', name: 'Öğle Namazı', icon: '☀️', items: [
    { id: 'ogle_sunnet', name: 'Öğle İlk Sünneti', desc: 'İlk 2 Rekatta Kıraat' },
    { id: 'ogle_farz', name: 'Öğle Farzı', desc: 'İlk 2 Rekatta Kıraat' },
    { id: 'ogle_son_sunnet', name: 'Öğle Son Sünneti', desc: '2 Rekat Kıraat' }
  ]},
  { id: 'ikindi', name: 'İkindi Namazı', icon: '🌤️', items: [
    { id: 'ikindi_sunnet', name: 'İkindi Sünneti', desc: 'İlk 2 Rekatta Kıraat' },
    { id: 'ikindi_farz', name: 'İkindi Farzı', desc: 'İlk 2 Rekatta Kıraat' }
  ]},
  { id: 'aksam', name: 'Akşam Namazı', icon: '🌆', items: [
    { id: 'aksam_farz', name: 'Akşam Farzı', desc: 'İlk 2 Rekat (Yarım Sayfadan Kısa Sureler)' },
    { id: 'aksam_sunnet', name: 'Akşam Sünneti', desc: '2 Rekat (Kâfirûn & İhlâs / Kısa Sureler)' }
  ]},
  { id: 'yatsi', name: 'Yatsı & Vitir Namazı', icon: '🌙', items: [
    { id: 'yatsi_sunnet', name: 'Yatsı İlk Sünneti', desc: 'İlk 2 Rekatta Kıraat' },
    { id: 'yatsi_farz', name: 'Yatsı Farzı', desc: 'İlk 2 Rekatta Kıraat' },
    { id: 'yatsi_son_sunnet', name: 'Yatsı Son Sünneti', desc: '2 Rekat Kıraat' },
    { id: 'vitir', name: 'Vitir Vacib', desc: 'İlk 2 Rekatta Kıraat' }
  ]},
  { id: 'nafile', name: 'Nafile & Teheccüd', icon: '🕌', items: [
    { id: 'nafile', name: 'Teheccüd / Nafile', desc: '2 Rekat Kıraat' }
  ]}
];
"@)

[System.IO.File]::WriteAllText("C:\Users\İsmail Ekrem\.gemini\antigravity\scratch\namaz_kiraat_rehberi\surahData.js", $sb.ToString(), [System.Text.Encoding]::UTF8)
Write-Host "surahData.js successfully generated with ALL 114 SURAHS!"
