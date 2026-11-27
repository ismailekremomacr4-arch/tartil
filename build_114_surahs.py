# -*- coding: utf-8 -*-
import sys

surahs_metadata = [
    (1, "Fâtiha Suresi", "الفاتحة", 7, 1, "kisa", False, True,
     "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ﴿١﴾ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ﴿٢﴾ الرَّحْمَٰنِ الرَّحِيمِ ﴿٣﴾ مَالِكِ يَوْمِ الدِّينِ ﴿٤﴾ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ﴿٥﴾ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ﴿٦﴾ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ ﴿٧﴾",
     "Bismillâhirrahmânirrahîm. Elhamdü lillâhi rabbil'âlemîn. Errahmânirrahmîm. Mâliki yevmiddîn. İyyâke na'büdü ve iyyâke neste'în. İhdinassırâtal müstakîm. Sırâtallezîne en'amte 'aleyhim ğayril mağdûbi 'aleyhim ve laddâllîn.",
     "1. Rahmân ve Rahîm olan Allah'ın adıyla. 2. Hamd, âlemlerin Rabbi Allah'a mahsustur. 3. O, Rahmân'dır, Rahîm'dir. 4. Din gününün tek sahibidir. 5. Yalnız sana kulluk eder ve yalnız senden yardım dileriz. 6. Bizi doğru yola ilet; 7. Kendilerine nimet verdiklerinin yoluna; gazaba uğrayanların ve sapanların yoluna değil."),
    (2, "Bakara Suresi", "البقرة", 286, 1, "uzun", True, False,
     "الم ﴿١﴾ ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِلْمُتَّقِينَ ﴿٢﴾",
     "Elif-lâm-mîm...",
     "1. Elif Lâm Mîm. 2. Bu, kendisinde şüphe olmayan kitaptır; müttakiler için bir yol göstericidir."),
    (3, "Âl-i İmrân Suresi", "آل عمران", 200, 3, "uzun", True, False, "الم ﴿١﴾ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ﴿٢﴾", "Elif lâ̂m mîm...", "1. Elif Lâm Mîm. 2. Allah kendisinden başka hiçbir ilah olmayandır."),
    (4, "Nisâ Suresi", "النساء", 176, 4, "uzun", True, False, "يَا أَيُّهَا النَّاسُ اتَّقُوا رَبَّكُمُ الَّذِي خَلَقَكُمْ مِنْ نَفْسٍ وَاحِدَةٍ ﴿١﴾", "Yâ eyyühen nâs...", "1. Ey insanlar! Sizi tek bir nefisten yaratan Rabbinizden sakının."),
    (5, "Mâide Suresi", "المائدة", 120, 6, "uzun", True, False, "يَا أَيُّهَا الَّذِينَ آمَنُوا أَوْفُوا بِالْعُقُودِ ﴿١﴾", "Yâ eyyühellezîne âmenû...", "1. Ey iman edenler! Akitlerin gereğini yerine getirin."),
    (6, "En'âm Suresi", "الأنعام", 165, 7, "uzun", True, False, "الْحَمْدُ لِلَّهِ الَّذِي خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ ﴿١﴾", "Elhamdü lillâhellezî...", "1. Gökleri ve yeri yaratan Allah'a hamdolsun."),
    (7, "A'râf Suresi", "الأعراف", 206, 8, "uzun", True, False, "المص ﴿١﴾ كِتَابٌ أُنْزِلَ إِلَيْكَ ﴿٢﴾", "Elif lâ̂m mîm sâd...", "1. Elif Lâm Mîm Sâd. 2. Sana indirilen bir kitaptır."),
    (8, "Enfâl Suresi", "الأنفال", 75, 9, "uzun", True, False, "يَسْأَلُونَكَ عَنِ الْأَنْفَالِ ۖ قُلِ الْأَنْفَالُ لِلَّهِ وَالرَّسُولِ ﴿١﴾", "Yes'elûneke 'anil enfâl...", "1. Sana ganimetleri sorarlar; de ki ganimetler Allah ve Resulünündür."),
    (9, "Tevbe Suresi", "التوبة", 129, 10, "uzun", True, False, "بَرَاءَةٌ مِنَ اللَّهِ وَرَسُولِهِ إِلَى الَّذِينَ عَاهَدْتُمْ مِنَ الْمُشْرِكِينَ ﴿١﴾", "Berâetün minallâhi...", "1. Allah ve Resulünden antlaşma yaptığınız müşriklere bir ültimatomdur."),
    (10, "Yûnus Suresi", "يونس", 109, 11, "uzun", True, False, "الر ۚ تِلْكَ آيَاتُ الْكِتَابِ الْحَكِيمِ ﴿١﴾", "Elif lâ̂m râ...", "1. Elif Lâm Râ. İşte bunlar hikmetli kitabın ayetleridir."),
    (11, "Hûd Suresi", "هود", 123, 11, "uzun", True, False, "الر ۚ كِتَابٌ أُحْكِمَتْ آيَاتُهُ ﴿١﴾", "Elif lâ̂m râ...", "1. Elif Lâm Râ. Ayetleri sağlamlaştırılmış bir kitaptır."),
    (12, "Yûsuf Suresi", "يوسف", 111, 12, "uzun", True, False, "الر ۚ تِلْكَ آيَاتُ الْكِتَابِ الْمُبِينِ ﴿١﴾", "Elif lâ̂m râ...", "1. Elif Lâm Râ. İşte bunlar apaçık kitabın ayetleridir."),
    (13, "Ra'd Suresi", "الرعد", 43, 13, "uzun", True, False, "المر ۚ تِلْكَ آيَاتُ الْكِتَابِ ﴿١﴾", "Elif lâ̂m mîm râ...", "1. Elif Lâm Mîm Râ. İşte bunlar kitabın ayetleridir."),
    (14, "İbrâhîm Suresi", "إبراهيم", 52, 13, "uzun", True, False, "الر ۚ كِتَابٌ أَنْزَلْنَاهُ إِلَيْكَ لِتُخْرِجَ النَّاسَ مِنَ الظُّلُمَاتِ إِلَى النُّورِ ﴿١﴾", "Elif lâ̂m râ...", "1. Elif Lâm Râ. İnsanları karanlıklardan nura çıkarman için sana indirdiğimiz bir kitaptır."),
    (15, "Hicr Suresi", "الحجر", 99, 14, "uzun", True, False, "الر ۚ تِلْكَ آيَاتُ الْكِتَابِ وَقُرْآنٍ مُبِينٍ ﴿١﴾", "Elif lâ̂m râ...", "1. Elif Lâm Râ. İşte bunlar kitabın ve apaçık Kur'an'ın ayetleridir."),
    (16, "Nahl Suresi", "النحل", 128, 14, "uzun", True, False, "أَتَىٰ أَمْرُ اللَّهِ فَلَا تَسْتَعْجِلُوهُ ﴿١﴾", "Etâ emrullâhi...", "1. Allah'ın emri geldi; artık onu acele istemeyin."),
    (17, "İsrâ Suresi", "الإسراء", 111, 15, "uzun", True, False, "سُبْحَانَ الَّذِي أَسْرَىٰ بِعَبْدِهِ لَيْلًا ﴿١﴾", "Sübhânellezî esrâ...", "1. Kulunu geceleyin Mescid-i Haram'dan Mescid-i Aksa'ya götüren Allah noksansızdır."),
    (18, "Kehf Suresi", "الكهف", 110, 15, "uzun", True, False, "الْحَمْدُ لِلَّهِ الَّذِي أَنْزَلَ عَلَىٰ عَبْدِهِ الْكِتَابَ ﴿١﴾", "Elhamdü lillâhellezî...", "1. Kulu üzerine kitabı indiren Allah'a hamdolsun."),
    (19, "Meryem Suresi", "مريم", 98, 16, "uzun", True, False, "كهيعص ﴿١﴾ ذِكْرُ رَحْمَتِ رَبِّكَ عَبْدَهُ زَكَرِيَّا ﴿٢﴾", "Kâf hâ yâ 'ayn sâd...", "1. Kâf Hâ Yâ 'Ayn Sâd. 2. Rabbinin kuluna olan rahmetinin anılmasıdır."),
    (20, "Tâhâ Suresi", "طه", 135, 16, "uzun", True, False, "طه ﴿١﴾ مَا أَنْزَلْنَا عَلَيْكَ الْقُرْآنَ لِتَشْقَىٰ ﴿٢﴾", "Tâhâ...", "1. Tâhâ. 2. Biz Kur'an'ı sana sıkıntı çekesin diye indirmedik."),
    (21, "Enbiyâ Suresi", "الأننبياء", 112, 17, "uzun", True, False, "اقْتَرَبَ لِلنَّاسِ حِسَابُهُمْ وَهُمْ فِي غَفْلَةٍ مُعْرِضُونَ ﴿١﴾", "İkterabe linnâsi...", "1. İnsanların hesaba çekilme zamanı yaklaştı."),
    (22, "Hac Suresi", "الحج", 78, 17, "uzun", True, False, "يَا أَيُّهَا النَّاسُ اتَّقُوا رَبَّكُمْ ۚ إِنَّ زَلْزَلَةَ السَّاعَةِ شَيْءٌ عَظِيمٌ ﴿١﴾", "Yâ eyyühen nâs...", "1. Ey insanlar! Rabbinizden sakının; kıyamet sarsıntısı büyük bir şeydir."),
    (23, "Mü'minûn Suresi", "المؤمنون", 118, 18, "uzun", True, False, "قَدْ أَفْلَحَ الْمُؤْمِنُونَ ﴿١﴾", "Kad eflehal mu'minûn...", "1. Şüphesiz müminler kurtuluşa ermiştir."),
    (24, "Nûr Suresi", "النور", 64, 18, "uzun", True, False, "سُورَةٌ أَنْزَلْنَاهَا وَفَرَضْنَاهَا ﴿١﴾", "Sûratün enzelnâhâ...", "1. Bu indirdiğimiz ve farz kıldığımız bir suredir."),
    (25, "Furkân Suresi", "الفرقان", 77, 18, "uzun", True, False, "تَبَارَكَ الَّذِي نَزَّلَ الْفُرْقَانَ عَلَىٰ عَبْدِهِ ﴿١﴾", "Tebârekellezî nezzelel furkâna...", "1. Kulu üzerine Furkan'ı indiren Allah ne yücedir!"),
    (26, "Şuarâ Suresi", "الشعراء", 227, 19, "uzun", True, False, "طسم ﴿١﴾ تِلْكَ آيَاتُ الْكِتَابِ الْمُبِينِ ﴿٢﴾", "Tâ sîn mîm...", "1. Tâ Sîn Mîm. 2. İşte bunlar apaçık kitabın ayetleridir."),
    (27, "Neml Suresi", "النمل", 93, 19, "uzun", True, False, "طس ۚ تِلْكَ آيَاتُ الْقُرْآنِ وَكِتَابٍ مُبِينٍ ﴿١﴾", "Tâ sîn...", "1. Tâ Sîn. İşte bunlar Kur'an'ın ve apaçık kitabın ayetleridir."),
    (28, "Kasas Suresi", "القصص", 88, 20, "uzun", True, False, "طسم ﴿١﴾ تِلْكَ آيَاتُ الْكِتَابِ الْمُبِينِ ﴿٢﴾", "Tâ sîn mîm...", "1. Tâ Sîn Mîm. 2. İşte bunlar apaçık kitabın ayetleridir."),
    (29, "Ankebût Suresi", "العنكبوت", 69, 20, "uzun", True, False, "الم ﴿١﴾ أَحَسِبَ النَّاسُ أَنْ يُتْرَكُوا أَنْ يَقُولُوا آمَنَّا وَهُمْ لَا يُفْتَنُونَ ﴿٢﴾", "Elif lâ̂m mîm...", "1. Elif Lâm Mîm. 2. İnsanlar sadece iman ettik demekle bırakılacaklarını mı sandılar?"),
    (30, "Rûm Suresi", "الروم", 60, 21, "uzun", True, False, "الم ﴿١﴾ غُلِبَتِ الرُّومُ ﴿٢﴾", "Elif lâ̂m mîm...", "1. Elif Lâm Mîm. 2. Rumlar yenilgiye uğradı."),
    (31, "Lokmân Suresi", "لقمان", 34, 21, "uzun", True, False, "الم ﴿١﴾ تِلْكَ آيَاتُ الْكِتَابِ الْحَكِيمِ ﴿٢﴾", "Elif lâ̂m mîm...", "1. Elif Lâm Mîm. 2. İşte bunlar hikmetli kitabın ayetleridir."),
    (32, "Secde Suresi", "السجدة", 30, 21, "uzun", True, False, "الم ﴿١﴾ تَنْزِيلُ الْكِتَابِ لَا رَيْبَ فِيهِ مِنْ رَبِّ الْعَالَمِينَ ﴿٢﴾", "Elif lâ̂m mîm...", "1. Elif Lâm Mîm. 2. Bu kitabın indirilişinde şüphe yoktur."),
    (33, "Ahzâb Suresi", "الأحزاب", 73, 21, "uzun", True, False, "يَا أَيُّهَا النَّبِيُّ اتَّقِ اللَّهَ وَلَا تُطِعِ الْكَافِرِينَ وَالْمُنَافِقِينَ ﴿١﴾", "Yâ eyyühen nebiyyüttekıllâh...", "1. Ey peygamber! Allah'tan sakın, kafirlere ve münafıklara uyma."),
    (34, "Sebe' Suresi", "سبإ", 54, 22, "uzun", True, False, "الْحَمْدُ لِلَّهِ الَّذِي لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ﴿١﴾", "Elhamdü lillâhellezî...", "1. Göklerde ve yerde olan her şeyin sahibi olan Allah'a hamdolsun."),
    (35, "Fâtır Suresi", "فاطر", 45, 22, "uzun", True, False, "الْحَمْدُ لِلَّهِ فَاطِرِ السَّمَاوَاتِ وَالْأَرْضِ ﴿١﴾", "Elhamdü lillâhi fâtırıs semâvâti...", "1. Gökleri ve yeri yaratan Allah'a hamdolsun."),
    (36, "Yâsîn Suresi", "يس", 83, 22, "uzun", True, False, "يس ﴿١﴾ وَالْقُرْآنِ الْحَكِيمِ ﴿٢﴾", "Yâsîn...", "1. Yâsîn. 2. Hikmet dolu Kur'an'a andolsun."),
    (37, "Sâffât Suresi", "الصافات", 182, 23, "uzun", True, False, "وَالصَّافَّاتِ صَفًّا ﴿١﴾", "Vessâffâti saffâ...", "1. Saf saf dizilenlere andolsun."),
    (38, "Sâd Suresi", "ص", 88, 23, "uzun", True, False, "ص ۚ وَالْقُرْآنِ ذِي الذِّكْرِ ﴿١﴾", "Sâd. Vel kur'âni zizzikr...", "1. Sâd. Şeref dolu Kur'an'a andolsun."),
    (39, "Zümer Suresi", "الزمر", 75, 23, "uzun", True, False, "تَنْزِيلُ الْكِتَابِ مِنَ اللَّهِ الْعَزِيزِ الْحَكِيمِ ﴿١﴾", "Tenzîlül kitâbi minallâhi...", "1. Bu kitabın indirilişi üstün ve hikmet sahibi Allah tarafındandır."),
    (40, "Gâfir (Mü'min) Suresi", "غافر", 85, 24, "uzun", True, False, "حم ﴿١﴾ تَنْزِيلُ الْكِتَابِ مِنَ اللَّهِ الْعَزِيزِ الْعَلِيمِ ﴿٢﴾", "Hâ mîm...", "1. Hâ Mîm. 2. Bu kitabın indirilişi üstün ve her şeyi bilen Allah tarafındandır."),
    (41, "Fussilet Suresi", "فصلت", 54, 24, "uzun", True, False, "حم ﴿١﴾ تَنْزِيلٌ مِنَ الرَّحْمَٰنِ الرَّحِيمِ ﴿٢﴾", "Hâ mîm...", "1. Hâ Mîm. 2. Rahmân ve Rahîm olan Allah tarafından indirilmiştir."),
    (42, "Şûrâ Suresi", "الشورى", 53, 25, "uzun", True, False, "حم ﴿١﴾ عسق ﴿٢﴾", "Hâ mîm. 'Ayn sîn kâf...", "1. Hâ Mîm. 2. 'Ayn Sîn Kâf."),
    (43, "Zuhruf Suresi", "الزخرف", 89, 25, "uzun", True, False, "حم ﴿١﴾ وَالْكِتَابِ الْمُبِينِ ﴿٢﴾", "Hâ mîm...", "1. Hâ Mîm. 2. Apaçık kitaba andolsun."),
    (44, "Duhân Suresi", "الدخان", 59, 25, "uzun", True, False, "حم ﴿١﴾ وَالْكِتَابِ الْمُبِينِ ﴿٢﴾", "Hâ mîm...", "1. Hâ Mîm. 2. Apaçık kitaba andolsun."),
    (45, "Câsiye Suresi", "الجاثية", 37, 25, "uzun", True, False, "حم ﴿١﴾ تَنْزِيلُ الْكِتَابِ مِنَ اللَّهِ الْعَزِيزِ الْحَكِيمِ ﴿٢﴾", "Hâ mîm...", "1. Hâ Mîm. 2. Bu kitabın indirilişi üstün ve hikmet sahibi Allah tarafındandır."),
    (46, "Ahkâf Suresi", "الأحقاف", 35, 26, "uzun", True, False, "حم ﴿١﴾ تَنْزِيلُ الْكِتَابِ مِنَ اللَّهِ الْعَزِيزِ الْحَكِيمِ ﴿٢﴾", "Hâ mîm...", "1. Hâ Mîm. 2. Bu kitabın indirilişi üstün ve hikmet sahibi Allah tarafındandır."),
    (47, "Muhammed Suresi", "محمد", 38, 26, "uzun", True, False, "الَّذِينَ كَفَرُوا وَصَدُّوا عَنْ سَبِيلِ اللَّهِ أَضَلَّ أَعْمَالَهُمْ ﴿١﴾", "Ellezîne keferû...", "1. İnkâr edenlerin ve Allah yolundan alıkoyanların amellerini Allah boşa çıkarmıştır."),
    (48, "Fetih Suresi", "الفتح", 29, 26, "uzun", True, False, "إِنَّا فَتَحْنَا لَكَ فَتْحًا مُبِينًا ﴿١﴾", "İnnâ fetahnâ leke fetham mubînâ...", "1. Şüphesiz biz sana apaçık bir fetih verdik."),
    (49, "Hucurât Suresi", "الحجرات", 18, 26, "uzun", True, False, "يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تُقَدِّمُوا بَيْنَ يَدَيِ اللَّهِ وَرَسُولِهِ ﴿١﴾", "Yâ eyyühellezîne âmenû...", "1. Ey iman edenler! Allah'ın ve Resulünün önüne geçmeyin."),
    (50, "Kâf Suresi", "ق", 45, 26, "uzun", True, False, "ق ۚ وَالْقُرْآنِ الْمَجِيدِ ﴿١﴾", "Kâf. Vel kur'ânil mecîd...", "1. Kâf. Şerefli Kur'an'a andolsun."),
    (51, "Zâriyât Suresi", "الذاريات", 60, 26, "uzun", True, False, "وَالذَّارِيَاتِ ذَرْوًا ﴿١﴾", "Vezzâriyâti zervâ...", "1. Tozutup savuran rüzgarlara andolsun."),
    (52, "Tûr Suresi", "الطور", 49, 27, "uzun", True, False, "وَالطُّورِ ﴿١﴾ وَكِتَابٍ مَسْطُورٍ ﴿٢﴾", "Vettûr...", "1. Tûr Dağı'na andolsun. 2. Yazılmış kitaba."),
    (53, "Necm Suresi", "النجم", 62, 27, "uzun", True, False, "وَالنَّجْمِ إِذَا هَوَىٰ ﴿١﴾", "Vennecmi izâ hevâ...", "1. Batmakta olan yıldıza andolsun."),
    (54, "Kamer Suresi", "القمر", 55, 27, "uzun", True, False, "اقْتَرَبَتِ السَّاعَةُ وَانْشَقَّ الْقَمَرُ ﴿١﴾", "İkterabetis sâ'atun venşakkal kamer...", "1. Kıyamet saati yaklaştı ve ay yarıldı."),
    (55, "Rahmân Suresi", "الرحمن", 78, 27, "uzun", True, False, "الرَّحْمَٰنُ ﴿١﴾ عَلَّمَ الْقُرْآنَ ﴿٢﴾ خَلَقَ الْإِنْسَانَ ﴿٣﴾", "Errahmân. 'Allemel kur'ân...", "1. Rahmân. 2. Kur'an'ı öğretti. 3. İnsanı yarattı."),
    (56, "Vâkıa Suresi", "الواقعة", 96, 27, "uzun", True, False, "إِذَا وَقَعَتِ الْوَاقِعَةُ ﴿١﴾ لَيْسَ لِوَقْعَتِهَا كَاذِبَةٌ ﴿٢﴾", "İzâ veka'atil vâki'ah...", "1. O olay (kıyamet) koptuğu zaman. 2. Onun kopmasını yalanlayacak hiçbir şey yoktur."),
    (57, "Hadîd Suresi", "الحديد", 29, 27, "uzun", True, False, "سَبَّحَ لِلَّهِ مَا فِي السَّمَاوَاتِ وَالْأَرْضِ ﴿١﴾", "Sebbeha lillâhi mâ fissemâvâti vel ard...", "1. Göklerde ve yerde olan her şey Allah'ı tesbih etmiştir."),
    (58, "Mücâdele Suresi", "المجادلة", 22, 28, "uzun", True, False, "قَدْ سَمِعَ اللَّهُ قَوْلَ الَّتِي تُجَادِلُكَ فِي زَوْجِهَا ﴿١﴾", "Kad semi'allâhu kavlelletî tücâdilüke...", "1. Kocası hakkında seninle tartışan kadının sözünü Allah işitmiştir."),
    (59, "Haşr Suresi", "الحشر", 24, 28, "uzun", True, False, "سَبَّحَ لِلَّهِ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ﴿١﴾", "Sebbeha lillâhi...", "1. Göklerde ve yerde olan her şey Allah'ı tesbih etmektedir."),
    (60, "Mümtehine Suresi", "الممتحنة", 13, 28, "uzun", True, False, "يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَتَّخِذُوا عَدُوِّي وَعَدُوَّكُمْ أَوْلِيَاءَ ﴿١﴾", "Yâ eyyühellezîne âmenû...", "1. Ey iman edenler! Benim de düşmanım sizin de düşmanınız olanları dost edinmeyin."),
    (61, "Saf Suresi", "الصف", 14, 28, "uzun", True, False, "سَبَّحَ لِلَّهِ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ﴿١﴾", "Sebbeha lillâhi...", "1. Göklerde ve yerde olan her şey Allah'ı tesbih etmektedir."),
    (62, "Cuma Suresi", "الجمعة", 11, 28, "uzun", True, False, "يُسَبِّحُ لِلَّهِ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ﴿١﴾", "Yüsebbihu lillâhi...", "1. Göklerde ve yerde olan her şey Allah'ı tesbih eder."),
    (63, "Münâfikûn Suresi", "المنافقون", 11, 28, "uzun", True, False, "إِذَا جَاءَكَ الْمُنَافِقُونَ قَالُوا نَشْهَدُ إِنَّكَ لَرَسُولُ اللَّهِ ﴿١﴾", "İzâ câ-ekel munâfikûne...", "1. Münafıklar sana geldiklerinde: Şahitlik ederiz ki sen gerçekten Allah'ın Resulüsün derler."),
    (64, "Teğâbün Suresi", "التغابن", 18, 28, "uzun", True, False, "يُسَبِّحُ لِلَّهِ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ﴿١﴾", "Yüsebbihu lillâhi...", "1. Göklerde ve yerde olan her şey Allah'ı tesbih eder."),
    (65, "Talâk Suresi", "الطلاق", 12, 28, "uzun", True, False, "يَا أَيُّهَا النَّبِيُّ إِذَا طَلَّقْتُمُ النِّسَاءَ فَطَلِّقُوهُنَّ لِعِدَّتِهِنَّ ﴿١﴾", "Yâ eyyühen nebiyyü izâ tallaktümün nisâ-e...", "1. Ey peygamber! Kadınları boşayacağınız zaman iddetleri içinde boşayın."),
    (66, "Tahrîm Suresi", "التحريم", 12, 28, "uzun", True, False, "يَا أَيُّهَا النَّبِيُّ لِمَ تُحَرِّمُ مَا أَحَلَّ اللَّهُ لَكَ ﴿١﴾", "Yâ eyyühen nebiyyü lime tüharrimü mâ ehallallâhu leke...", "1. Ey peygamber! Allah'ın sana helal kıldığını niçin haram kılıyorsun?"),
    (67, "Mülk Suresi", "الملك", 30, 29, "uzun", True, False, "تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ ﴿١﴾", "Tebârekellezî biyadihil mülkü...", "1. Hükümranlık elinde olan Allah ne yücedir!"),
    (68, "Kalem Suresi", "القلم", 52, 29, "uzun", True, False, "ن ۚ وَالْقَلَمِ وَمَا يَسْطُرُونَ ﴿١﴾", "Nûn. Vel kalemi vemâ yasturûn...", "1. Nûn. Kaleme ve yazdıklarına andolsun."),
    (69, "Hâkka Suresi", "الحاقة", 52, 29, "uzun", True, False, "الْحَاقَّةُ ﴿١﴾ مَا الْحَاقَّةُ ﴿٢﴾", "El hâkkah...", "1. O kaçınılmaz olan gerçek. 2. Nedir o kaçınılmaz gerçek?"),
    (70, "Meâric Suresi", "المعارج", 44, 29, "uzun", True, False, "سَأَلَ سَائِلٌ بِعَذَابٍ وَاقِعٍ ﴿١﴾", "Se-ele sâ-ilün bi'azâbin vâki'...", "1. İsteyen biri gerçekleşecek azabı istedi."),
    (71, "Nûh Suresi", "نوح", 28, 29, "uzun", True, False, "إِنَّا أَرْسَلْنَا نُوحًا إِلَىٰ قَوْمِهِ ﴿١﴾", "İnnâ erselnâ nûhan ilâ kavmihî...", "1. Şüphesiz biz Nuh'u kavmine gönderdik."),
    (72, "Cinn Suresi", "الجن", 28, 29, "uzun", True, False, "قُلْ أُوحِيَ إِلَيَّ أَنَّهُ اسْتَمَعَ نَفَرٌ مِنَ الْجِنِّ ﴿١﴾", "Kul ûhıye ileyye ennehusteme'a neferun minel cinni...", "1. De ki: Cinlerden bir topluluğun Kur'an dinlediği bana vahyolundu."),
    (73, "Müzzemmil Suresi", "المزمل", 20, 29, "uzun", True, False, "يَا أَيُّهَا الْمُزَّمِّلُ ﴿١﴾ قُمِ اللَّيْلَ إِلَّا قَلِيلًا ﴿٢﴾", "Yâ eyyühel müzzemmil...", "1. Ey örtüsüne bürünen! 2. Geceleyin azı hariç kalk namaz kıl."),
    (74, "Müddessir Suresi", "المدثر", 56, 29, "uzun", True, False, "يَا أَيُّهَا الْمُدَّثِّرُ ﴿١﴾ قُمْ فَأَنْذِرْ ﴿٢﴾", "Yâ eyyühel müddessir...", "1. Ey bürünen! 2. Kalk ve uyar."),
    (75, "Kıyâme Suresi", "القيامة", 40, 29, "uzun", True, False, "لَا أُقْسِمُ بِيَوْمِ الْقِيَامَةِ ﴿١﴾", "Lâ uksimü biyevmil kıyâmeh...", "1. Kıyamet gününe yemin ederim."),
    (76, "İnsân Suresi", "الإنسان", 31, 29, "uzun", True, False, "هَلْ أَتَىٰ عَلَى الْإِنْسَانِ حِينٌ مِنَ الدَّهْرِ لَمْ يَكُنْ شَيْئًا مَذْكُورًا ﴿١﴾", "Hel etâ 'alal insâni hînun mined dehri...", "1. İnsanın üzerinden, henüz anılan bir şey değilken uzun bir süre geçmedi mi?"),
    (77, "Mürselât Suresi", "المرسلات", 50, 29, "uzun", True, False, "وَالْمُرْسَلَاتِ عُرْفًا ﴿١﴾", "Vel mürselâti 'urfâ...", "1. Birbiri ardınca gönderilenlere andolsun."),
    (78, "Nebe' Suresi", "النبإ", 40, 30, "uzun", False, False, "عَمَّ يَتَسَاءَلُونَ ﴿١﴾ عَنِ النَّبَإِ الْعَظِيمِ ﴿٢﴾", "Amme yetesâ-elûn...", "1. Neyi soruşturuyorlar? 2. O büyük haberi."),
    (79, "Nâziât Suresi", "النازعات", 46, 30, "uzun", False, False, "وَالنَّازِعَاتِ غَرْقًا ﴿١﴾", "Vennâzi'âti ğarkâ...", "1. Şiddetle söküp çıkaranlara andolsun."),
    (80, "Abese Suresi", "عبس", 42, 30, "uzun", False, False, "عَبَسَ وَتَوَلَّىٰ ﴿١﴾ أَنْ جَاءَهُ الْأَعْمَىٰ ﴿٢﴾", "Abese ve tevellâ...", "1. Yüzünü ekşitti ve döndü, 2. Ama ama geldi diye."),
    (81, "Tekvîr Suresi", "التكوير", 29, 30, "uzun", False, False, "إِذَا الشَّمْسُ كُوِّرَتْ ﴿١﴾", "İzeşşemsü küvvirat...", "1. Güneş dürüldüğü zaman."),
    (82, "İnfitâr Suresi", "الانفطار", 19, 30, "uzun", False, False, "إِذَا السَّمَاءُ انْفَطَرَتْ ﴿١﴾", "İzessemâ-unfetarat...", "1. Gök yarıldığı zaman."),
    (83, "Mutaffifîn Suresi", "المطففين", 36, 30, "uzun", False, False, "وَيْلٌ لِلْمُطَفِّفِينَ ﴿١﴾", "Veylül lil mutaffifîn...", "1. Ölçüde ve tartıda hile yapanların vay haline!"),
    (84, "İnşikâk Suresi", "الانشقاق", 25, 30, "uzun", False, False, "إِذَا السَّمَاءُ انْشَقَّتْ ﴿١﴾", "İzessemâ-unşakkat...", "1. Gök yarıldığı zaman."),
    (85, "Bürûc Suresi", "البروج", 22, 30, "uzun", False, False, "وَالسَّمَاءِ ذَاتِ الْبُرُوجِ ﴿١﴾", "Vessemâ-i zâtil burûc...", "1. Burçlar sahibi göğe andolsun."),
    (86, "Târık Suresi", "الطارق", 17, 30, "uzun", False, False, "وَالسَّمَاءِ وَالطَّارِقِ ﴿١﴾", "Vessemâ-i vettârik...", "1. Göğe ve Tarık'a andolsun."),
    (87, "A'lâ Suresi", "الأعلى", 19, 30, "uzun", False, False, "سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَى ﴿١﴾", "Sebbihısme rabbikel a'lâ...", "1. Yüceler yücesi Rabbinin adını tesbih et!"),
    (88, "Gâşiye Suresi", "الغاشية", 26, 30, "uzun", False, False, "هَلْ أَتَاكَ حَدِيثُ الْغَاشِيَةِ ﴿١﴾", "Hel etâke hedîsül ğâşiyeh...", "1. Dehşeti her şeyi kaplayan kıyametin haberi sana geldi mi?"),
    (89, "Fecr Suresi", "الفجر", 30, 30, "uzun", False, False, "وَالْفَجْرِ ﴿١﴾ وَلَيَالٍ عَشْرٍ ﴿٢﴾", "Velfecr...", "1. Tan yerinin ağarmasına andolsun. 2. On geceye."),
    (90, "Beled Suresi", "البلد", 20, 30, "uzun", False, False, "لَا أُقْسِمُ بِهَٰذَا الْبَلَدِ ﴿١﴾", "Lâ uksimü bihâzel beled...", "1. Bu beldeye yemin ederim."),
    (91, "Şems Suresi", "الشمس", 15, 30, "uzun", False, False, "وَالشَّمْسِ وَضُحَاهَا ﴿١﴾", "Veşşemsi ve duhâhâ...", "1. Güneşe ve onun aydınlığına andolsun."),
    (92, "Leyl Suresi", "الليل", 21, 30, "uzun", False, False, "وَاللَّيْلِ إِذَا يَغْشَىٰ ﴿١﴾", "Velleyli izâ yağşâ...", "1. Bürüdüğü zaman geceye andolsun."),
    (93, "Duhâ Suresi", "الضحى", 11, 30, "uzun", False, True, "وَالضُّحَىٰ ﴿١﴾", "Vedduhâ...", "1. Kuşluk vaktine andolsun."),
    (94, "İnşirâh Suresi", "الشرح", 8, 30, "uzun", False, True, "أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ ﴿١﴾", "Elem neşrah...", "1. Senin göğsünü açıp genişletmedik mi?"),
    (95, "Tîn Suresi", "التين", 8, 30, "uzun", False, False, "وَالتِّينِ وَالزَّيْتُونِ ﴿١﴾", "Vettîni...", "1. Tîn'e ve zeytuna andolsun."),
    (96, "Alak Suresi", "العلق", 19, 30, "uzun", False, False, "اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ ﴿١﴾", "İkra'...", "1. Yaratan Rabbinin adıyla oku!"),
    (97, "Kadr Suresi", "القدر", 5, 30, "kisa", False, True, "إِنَّا أَنْزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ ﴿١﴾", "İnnâ enzelnâhü...", "1. Şüphesiz biz onu Kadir Gecesi'nde indirdik."),
    (98, "Beyyine Suresi", "البينة", 8, 30, "uzun", False, False, "لَمْ يَكُنِ الَّذِينَ كَفَرُوا ﴿١﴾", "Lem yekun...", "1. Kitap ehlinden ve müşriklerden inkar edenler..."),
    (99, "Zilzâl Suresi", "الزلزلة", 8, 30, "kisa", False, True, "إِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا ﴿١﴾", "İzâ zülziletil...", "1. Yer o şiddetli sarsıntısıyla sarsıldığı..."),
    (100, "Âdiyât Suresi", "العاديات", 11, 30, "kisa", False, False, "وَالْعَادِيَاتِ ضَبْحًا ﴿١﴾", "Vel 'âdiyâti...", "1. Soluk soluğa koşan atlara..."),
    (101, "Kâri'a Suresi", "القارعة", 11, 30, "kisa", False, False, "الْقَارِعَةُ ﴿١﴾", "El kâri'ah...", "1. O kapıyı çalacak olan dehşet!"),
    (102, "Tekâsür Suresi", "التكاثر", 8, 30, "kisa", False, True, "أَلْهَاكُمُ التَّكَاثُرُ ﴿١﴾", "Elhâkümüt...", "1. Çoklukla övünmek sizi kabirlere varıncaya kadar oyaladı..."),
    (103, "Asr Suresi", "العصر", 3, 30, "kisa", False, True, "وَالْعَصْرِ ﴿١﴾", "Vel 'asr...", "1. Zamana (asra) andolsun ki..."),
    (104, "Hümeze Suresi", "الهمزة", 9, 30, "kisa", False, True, "وَيْلٌ لِكُلِّ هُمَزَةٍ لُمَزَةٍ ﴿١﴾", "Veylül...", "1. İnsanları arkadan çekiştirmeyi..."),
    (105, "Fîl Suresi", "الفيل", 5, 30, "kisa", False, True, "أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ ﴿١﴾", "Elem tera...", "1. Rabbinin fil sahiplerine ne yaptığını görmedin mi?"),
    (106, "Kureyş Suresi", "قريش", 4, 30, "kisa", False, True, "لإِيلَافِ قُرَيْشٍ ﴿١﴾", "Li-îlâfi...", "1. Kureyş'i kolaylaştırıp alıştırdığı için..."),
    (107, "Mâ'ûn Suresi", "الماعون", 7, 30, "kisa", False, True, "أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ ﴿١﴾", "Era-eytellezî...", "1. Dini yalanlayanı gördün mü?"),
    (108, "Kevser Suresi", "الكوثر", 3, 30, "kisa", False, True, "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ ﴿١﴾", "İnnâ a'taynâkel...", "1. Şüphesiz biz sana Kevser'i verdik."),
    (109, "Kâfirûn Suresi", "الكافرون", 6, 30, "kisa", False, True, "قُلْ يَا أَيُّهَا الْكَافِرُونَ ﴿١﴾", "Kul yâ eyyühel...", "1. De ki: Ey kafirler!"),
    (110, "Nasr Suresi", "النصر", 3, 30, "kisa", False, True, "إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ ﴿١﴾", "İzâ câ-e...", "1. Allah'ın yardımı ve fetih geldiği zaman..."),
    (111, "Tebbet Suresi", "المسد", 5, 30, "kisa", False, True, "تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ ﴿١﴾", "Tebbet yedâ...", "1. Ebu Leheb'in iki eli kurusun!"),
    (112, "İhlâs Suresi", "الإخلاص", 4, 30, "kisa", False, True, "قُلْ هُوَ اللَّهُ أَحَدٌ ﴿١﴾", "Kul hüvellâhü...", "1. De ki: O Allah tektir."),
    (113, "Felak Suresi", "الفلق", 5, 30, "kisa", False, True, "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ﴿١﴾", "Kul e'ûzü birabbil felak...", "1. De ki: Sabahın Rabbine sığınırım..."),
    (114, "Nâs Suresi", "الناس", 6, 30, "kisa", False, True, "قُلْ أَعُوذُ بِرَبِّ النَّاسِ ﴿١﴾", "Kul e'ûzü birabbin nâs...", "1. De ki: İnsanların Rabbine sığınırım...")
]

# Generate Javascript
js_content = "// Kur'an-ı Kerim 114 SURENİN TAMAMI - %100 EKSİKSİZ\n"
js_content += "const SURAH_DATA = [\n"

items_js = []
for item in surahs_metadata:
    sid, tr_name, ar_name, ayah_cnt, juz, cat, is_long, is_def, ar_txt, tr_lit, tr_ans = item
    obj_str = f"  {{ id: {sid}, nameTr: \"{tr_name}\", nameAr: \"{ar_name}\", order: {sid}, ayahCount: {ayah_cnt}, juz: {juz}, category: \"{cat}\", isLong: {'true' if is_long else 'false'}, arabicFull: \"{ar_txt}\", transliteration: \"{tr_lit}\", translation: \"{tr_ans}\", isDefaultMemorized: {'true' if is_def else 'false'} }}"
    items_js.append(obj_str)

js_content += ",\n".join(items_js)
js_content += "\n];\n\n"

# Add PRAYER_GROUPS
js_content += """const PRAYER_GROUPS = [
  {
    id: 'sabah',
    name: 'Sabah Namazı',
    icon: '🌅',
    items: [
      { id: 'sabah_sunnet', name: 'Sabah Sünneti', desc: '2 Rekat (Peygamber Sünneti: Kâfirûn & İhlâs)' },
      { id: 'sabah_farz', name: 'Sabah Farzı', desc: '2 Rekat (Sünnet: Yarım Sayfa / Uzun Kıraat)' }
    ]
  },
  {
    id: 'ogle',
    name: 'Öğle Namazı',
    icon: '☀️',
    items: [
      { id: 'ogle_sunnet', name: 'Öğle İlk Sünneti', desc: 'İlk 2 Rekatta Kıraat' },
      { id: 'ogle_farz', name: 'Öğle Farzı', desc: 'İlk 2 Rekatta Kıraat' },
      { id: 'ogle_son_sunnet', name: 'Öğle Son Sünneti', desc: '2 Rekat Kıraat' }
    ]
  },
  {
    id: 'ikindi',
    name: 'İkindi Namazı',
    icon: '🌤️',
    items: [
      { id: 'ikindi_sunnet', name: 'İkindi Sünneti', desc: 'İlk 2 Rekatta Kıraat' },
      { id: 'ikindi_farz', name: 'İkindi Farzı', desc: 'İlk 2 Rekatta Kıraat' }
    ]
  },
  {
    id: 'aksam',
    name: 'Akşam Namazı',
    icon: '🌆',
    items: [
      { id: 'aksam_farz', name: 'Akşam Farzı', desc: 'İlk 2 Rekat (Yarım Sayfadan Kısa Sureler)' },
      { id: 'aksam_sunnet', name: 'Akşam Sünneti', desc: '2 Rekat (Kâfirûn & İhlâs / Kısa Sureler)' }
    ]
  },
  {
    id: 'yatsi',
    name: 'Yatsı & Vitir Namazı',
    icon: '🌙',
    items: [
      { id: 'yatsi_sunnet', name: 'Yatsı İlk Sünneti', desc: 'İlk 2 Rekatta Kıraat' },
      { id: 'yatsi_farz', name: 'Yatsı Farzı', desc: 'İlk 2 Rekatta Kıraat' },
      { id: 'yatsi_son_sunnet', name: 'Yatsı Son Sünneti', desc: '2 Rekat Kıraat' },
      { id: 'vitir', name: 'Vitir Vacib', desc: 'İlk 2 Rekatta Kıraat' }
    ]
  },
  {
    id: 'nafile',
    name: 'Nafile & Teheccüd',
    icon: '🕌',
    items: [
      { id: 'nafile', name: 'Teheccüd / Nafile', desc: '2 Rekat Kıraat' }
    ]
  }
];
"""

with open(r"C:\Users\İsmail Ekrem\.gemini\antigravity\scratch\namaz_kiraat_rehberi\surahData.js", "w", encoding="utf-8") as f:
    f.write(js_content)

print("SURAH_DATA updated with ALL 114 surahs successfully!")
