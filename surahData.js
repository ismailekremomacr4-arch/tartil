// Kur'an-ı Kerim 114 SURENİN TAMAMI VE UZUN SURELER İÇİN 10-15 AYETLİK ANLAMLI KIRAAT PASAJLARI

const SURAH_DATA = [
  { id: 1, nameTr: "Fâtiha Suresi", nameAr: "الفاتحة", order: 1, ayahCount: 7, juz: 1, pageNo: 1, category: "kisa", isLong: false,
    arabicFull: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ﴿١﴾ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ﴿٢﴾ الرَّحْمَٰنِ الرَّحِيمِ ﴿٣﴾ مَالِكِ يَوْمِ الدِّينِ ﴿٤﴾ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ﴿٥﴾ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ﴿٦﴾ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ ﴿٧﴾",
    transliteration: "Bismillâhirrahmânirrahîm. Elhamdü lillâhi rabbil'âlemîn. Errahmânirrahmîm. Mâliki yevmiddîn. İyyâke na'büdü ve iyyâke neste'în. İhdinassırâtal müstakîm. Sırâtallezîne en'amte 'aleyhim ğayril mağdûbi 'aleyhim ve laddâllîn.",
    translation: "1. Rahmân ve Rahîm olan Allah'ın adıyla. 2. Hamd, âlemlerin Rabbi Allah'a mahsustur. 3. O, Rahmân'dır, Rahîm'dir. 4. Din gününün tek sahibidir. 5. Yalnız sana kulluk eder ve yalnız senden yardım dileriz. 6. Bizi doğru yola ilet; 7. Kendilerine nimet verdiklerinin yoluna; gazaba uğrayanların ve sapanların yoluna değil.",
    isDefaultMemorized: false },

  { id: 2, nameTr: "Bakara Suresi", nameAr: "البقرة", order: 2, ayahCount: 286, juz: 1, pageNo: 2, category: "uzun", isLong: true,
    pages: [
      { pageNo: 2, ayahRange: "Sayfa 2 & 3: 1-16. Ayetler (Hidayet ve Münafıklar Pasajı)", ayahCount: 16,
        arabicFull: "الم ﴿١﴾ ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِلْمُتَّقِينَ ﴿٢﴾ الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنْفِقُونَ ﴿٣﴾ وَالَّذِينَ يُؤْمِنُونَ بِمَا أُنْزِلَ إِلَيْكَ وَمَا أُنْزِلَ مِنْ قَبْلِكَ وَبِالْآخِرَةِ هُمْ يُوقِنُونَ ﴿٤﴾ أُولَٰئِكَ عَلَىٰ هُدًى مِنْ رَبِّهِمْ ۖ وَأُولَٰئِكَ هُمُ الْمُفْلِحُونَ ﴿٥﴾ إِنَّ الَّذِينَ كَفَرُوا سَوَاءٌ عَلَيْهِمْ أَأَنْذَرْتَهُمْ أَمْ لَمْ تُنْذِرْهُمْ لَا يُؤْمِنُونَ ﴿٦﴾ خَتَمَ اللَّهُ عَلَىٰ قُلُوبِهِمْ وَعَلَىٰ سَمْعِهِمْ ۖ وَعَلَىٰ أَبْصَارِهِمْ غِشَاوَةٌ ۖ وَلَهُمْ عَذَابٌ عَظِيمٌ ﴿٧﴾ وَمِنَ النَّاسِ مَنْ يَقُولُ آمَنَّا بِاللَّهِ وَبِالْيَوْمِ الْآخِرِ وَمَا هُمْ بِمُؤْمِنِينَ ﴿٨﴾ يُخَادِعُونَ اللَّهَ وَالَّذِينَ آمَنُوا وَمَا يَخْدَعُونَ إِلَّا أَنْفُسَهُمْ وَمَا يَشْعُرُونَ ﴿٩﴾ فِي قُلُوبِهِمْ مَرَضٌ فَزَادَهُمُ اللَّهُ مَرَضًا ۖ وَلَهُمْ عَذَابٌ أَلِيمٌ بِمَا كَانُوا يَكْذِبُونَ ﴿١٠﴾ وَإِذَا قِيلَ لَهُمْ لَا تُفْسِدُوا فِي الْأَرْضِ قَالُوا إِنَّمَا نَحْنُ مُصْلِحُونَ ﴿١١﴾ أَلَا إِنَّهُمْ هُمُ الْمُفْسِدُونَ وَلَٰكِنْ لَا يَشْعُرُونَ ﴿١٢﴾ وَإِذَا قِيلَ لَهُمْ آمِنُوا كَمَا آمَنَ النَّاسُ قَالُوا أَنُؤْمِنُ كَمَا آمَنَ السُّفَهَاءُ ۗ أَلَا إِنَّهُمْ هُمُ السُّفَهَاءُ وَلَٰكِنْ لَا يَعْلَمُونَ ﴿١٣﴾ وَإِذَا لَقُوا الَّذِينَ آمَنُوا قَالُوا آمَنَّا وَإِذَا خَلَوْا إِلَىٰ شَيَاطِينِهِمْ قَالُوا إِنَّا مَعَكُمْ إِنَّمَا نَحْنُ مُسْتَهْزِئُونَ ﴿١٤﴾ اللَّهُ يَسْتَهْزِئُ بِهِمْ وَيَمُدُّهُمْ فِي طُغْيَانِهِمْ يَعْمَهُونَ ﴿١٥﴾ أُولَٰئِكَ الَّذِينَ اشْتَرَوُا الضَّلَالَةَ بِالْهُدَىٰ فَمَا رَبِحَتْ تِجَارَتُهُمْ وَمَا كَانُوا مُهْتَدِينَ ﴿١٦﴾",
        transliteration: "Elif-lâm-mîm...",
        translation: "1. Elif Lâm Mîm. 2. Bu, kendisinde şüphe olmayan kitaptır; müttakiler için bir yol göstericidir. 3. Onlar gayba inanırlar, namazı dosdoğru kılarlar, kendilerine verdiğimiz rızıktan harcarlar. 4. Sana ve senden öncekilere indirilene inanırlar; ahirete de kesinlikle iman ederler. 5. İşte onlar Rablerinden bir hidayet üzeredirler ve kurtuluşa erenler de onlardır. 6. İnkar edenleri uyarsan da uyarmasan da onlar için birdir; iman etmezler. 7. Allah onların kalplerini ve kulaklarını mühürlemiştir; gözlerinin üzerinde bir perde vardır. Onlar için büyük bir azap vardır. 8. İnsanlardan öyleleri de vardır ki, iman etmedikleri halde 'Allah'a ve ahiret gününe iman ettik' derler. 9. Allah'ı ve iman edenleri aldatmaya çalışırlar; oysa kendilerinden başkasını aldatmazlar da farkında olmazlar. 10. Kalplerinde hastalık vardır, Allah da hastalıklarını arttırmıştır. Yalan söylemelerinden dolayı onlara elem verici bir azap vardır. 11. Onlara 'Yeryüzünde fesat çıkarmayın' denildiğinde 'Biz ancak ıslah edicileriz' derler. 12. İyi bilin ki, onlar fesatçıların ta kendileridir, fakat farkında değillerdir. 13. Onlara 'İnsanların iman ettiği gibi siz de iman edin' denildiğinde 'Beyinsizlerin iman ettiği gibi mi iman edelim?' derler. İyi bilin ki beyinsizler kendileridir, fakat bilmezler. 14. İman edenlerle karşılaştıklarında 'İman ettik' derler; şeytanlarıyla baş başa kaldıklarında ise 'Biz sizinle beraberiz, biz ancak alay edicileriz' derler. 15. Allah da onlarla alay eder ve onları azgınlıkları içinde bocalayıp dururlarken bırakır. 16. İşte onlar hidayete karşılık sapıklığı satın alanlardır; ticaretleri kazanç sağlamamış ve doğru yolu da bulamamışlardır." },
      { pageNo: 42, ayahRange: "Sayfa 42: 255-257. Ayetler (Âyetel Kürsî Sayfası)", ayahCount: 3,
        arabicFull: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ ﴿٢٥٥﴾ لَا إِكْرَاهَ فِي الدِّينِ ۖ قَدْ تَبَيَّنَ الرُّشْدُ مِنَ الْغَيِّ ۚ فَمَنْ يَكْفُرْ بِالطَّاغُوتِ وَيُؤْمِنْ بِاللَّهِ فَقَدِ اسْتَمْسَكَ بِالْعُرْوَةِ الْوُثْقَىٰ لَا انْفِصَامَ لَهَا ۗ وَاللَّهُ سَمِيعٌ عَلِيمٌ ﴿٢٥٦﴾ اللَّهُ وَلِيُّ الَّذِينَ آمَنُوا يُخِرِجُهُمْ مِنَ الظُّلُمَاتِ إِلَى النُّورِ ۖ وَالَّذِينَ كَفَرُوا أَوْلِيَاؤُهُمُ الطَّاغُوتُ يُخِرِجُونَهُمْ مِنَ النُّورِ إِلَى الظُّلُمَاتِ ۗ أُولَٰئِكَ أَصْحَابُ النَّارِ ۖ هُمْ فِيهَا خَالِدُونَ ﴿٢٥٧﴾",
        transliteration: "Allâhu lâ ilâhe illâ hüvel hayyul kayyûm...",
        translation: "255. Allah, kendisinden başka hiçbir ilah olmayandır; Hayy'dır, Kayyûm'dur. Onu ne bir uyuklama tutabilir ne de uyku. Göklerde ve yerde ne varsa hepsi O'nundur. İzni olmaksızın O'nun katında şefaat edecek kimdir? O, kullarının önlerindekini ve arkalarındakini bilir. Onlar ise O'nun dilediği kadarından başka ilminden hiçbir şeyi kavrayamazlar. O'nun kürsüsü gökleri ve yeri kuşatmıştır. Onları korumak O'na ağır gelmez. O yücedir, büyüktür. 256. Dinde zorlama yoktur. Doğru yol eğri yoldan kesinlikle ayrılmıştır. Kim tağutu inkar edip Allah'a iman ederse, koptuğu olmayan en sağlam kulpa yapışmış olur. Allah hakkıyla işitendir, hakkıyla bilendir. 257. Allah iman edenlerin dostudur; onları karanlıklardan aydınlığa çıkarır. İnkâr edenlerin dostları ise tağuttur; onları aydınlıktan karanlıklara çıkarırlar. İşte onlar ateş halkıdır; orada ebedi kalacaklardır." }
    ],
    arabicFull: "الم ﴿١﴾ ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِلْمُتَّقِينَ ﴿٢﴾",
    transliteration: "Elif-lâm-mîm...",
    translation: "1. Elif Lâm Mîm. 2. Bu, kendisinde şüphe olmayan kitaptır; müttakiler için bir yol göstericidir.",
    isDefaultMemorized: false },

  { id: 3, nameTr: "Âl-i İmrân Suresi", nameAr: "آل عمران", order: 3, ayahCount: 200, juz: 3, pageNo: 50, category: "uzun", isLong: true,
    pages: [
      { pageNo: 50, ayahRange: "Sayfa 50: 1-9. Ayetler (Tevhid ve Muhkem Sayfası)", ayahCount: 9,
        arabicFull: "الم ﴿١﴾ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ﴿٢﴾ نَزَّلَ عَلَيْكَ الْكِتَابَ بِالْحَقِّ مُصَدِّقًا لِمَا بَيْنَ يَدَيْهِ وَأَنْزَلَ التَّوْرَاةَ وَالْإِذْجِيلَ ﴿٣﴾ مِنْ قَبْلُ هُدًى لِلنَّاسِ وَأَنْزَلَ الْفُرْقَانَ ۗ إِنَّ الَّذِينَ كَفَرُوا بِآيَاتِ اللَّهِ لَهُمْ عَذَابٌ شَدِيدٌ ۗ وَاللَّهُ عَزِيزٌ ذُو انْتِقَامٍ ﴿٤﴾ إِنَّ اللَّهَ لَا يَخْفَىٰ عَلَيْهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ ﴿٥﴾ هُوَ الَّذِي يُصَوِّرُكُمْ فِي الْأَرْحَامِ كَيْفَ يَشَاءُ ۚ لَا إِلَٰهَ إِلَّا هُوَ الْعَزِيزُ الْحَكِيمُ ﴿٦﴾ هُوَ الَّذِي أَنْزَلَ عَلَيْكَ الْكِتَابَ مِنْهُ آيَاتٌ مُحْكَمَاتٌ هُنَّ أُمُّ الْكِتَابِ وَأُخَرُ مُتَشَابِهَاتٌ ۖ فَأَمَّا الَّذِينَ فِي قُلُوبِهِمْ زَيْغٌ فَيَتَّبِعُونَ مَا تَشَابَهَ مِنْهُ ابْتِغَاءَ الْفِتْنَةِ وَابْتِغَاءَ تَأْوِيلِهِ ۗ وَمَا يَعْلَمُ تَأْوِيلَهُ إِلَّا اللَّهُ ۗ وَالرَّاسِخُونَ فِي الْعِلْمِ يَقُولُونَ آمَنَّا بِهِ كُلٌّ مِنْ عِنْدِ رَبِّنَا ۗ وَمَا يَذَّكَّرُ إِلَّا أُولُو الْأَلْبَابِ ﴿٧﴾ رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً ۚ إِنَّكَ أَنْتَ الْوَهَّابُ ﴿٨﴾ رَبَّنَا إِنَّكَ جَامِعُ النَّاسِ لِيَوْمٍ لَا رَيْبَ فِيهِ ۚ إِنَّ اللَّهَ لَا يُخْلِفُ الْمِيعَادَ ﴿٩﴾",
        transliteration: "Elif lâ̂m mîm...",
        translation: "1. Elif Lâm Mîm. 2. Allah, kendisinden başka hiçbir ilah olmayandır; Hayy'dır, Kayyûm'dur. 3. Sana Kitab'ı hak ile indirdi, kendinden öncekileri doğrulayıcı olarak; Tevrat'ı ve İncil'i de indirdi. 4. Daha önce insanlara bir hidayet rehberi olarak indirdi ve Furkan'ı da indirdi. Şüphesiz Allah'ın ayetlerini inkar edenler için şiddetli bir azap vardır. Allah üstündür, intikam sahibidir. 5. Şüphesiz ne yeryüzünde ne de gökte hiçbir şey Allah'a gizli kalmaz. 6. Rahimlerde sizi dilediği gibi şekillendiren O'dur. O'ndan başka hiçbir ilah yoktur; O üstündür, hikmet sahibidir. 7. Sana Kitab'ı indiren O'dur. Onun bir kısmı muhkem ayetlerdir ki onlar Kitab'ın esasıdır; diğerleri ise müteşabihtir. Kalplerinde eğrilik olanlar fitne çıkarmak ve kendi arzularına göre yorumlamak için müteşabih olanların peşine düşerler. Oysa onun tevilini ancak Allah bilir. İlimde derinleşmiş olanlar ise: 'Biz ona inandık, hepsi Rabbimiz katındandır' derler. Bunu ancak akıl sahipleri düşünüp öğüt alır. 8. Rabbimiz! Bizi doğru yola ilettikten sonra kalplerimizi eğriltme; katından bize bir rahmet bağışla. Şüphesiz sen bağışlaması bol olansın. 9. Rabbimiz! Şüphesiz sen, geleceğinde şüphe olmayan bir günde insanları toplayacaksın. Şüphesiz Allah sözünden dönmez." }
    ],
    arabicFull: "الم ﴿١﴾ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ﴿٢﴾", transliteration: "Elif lâ̂m mîm...", translation: "1. Elif Lâm Mîm. 2. Allah kendisinden başka hiçbir ilah olmayandır.", isDefaultMemorized: false },

  { id: 23, nameTr: "Mü'minûn Suresi", nameAr: "المؤمنون", order: 23, ayahCount: 118, juz: 18, pageNo: 342, category: "uzun", isLong: true,
    pages: [
      { pageNo: 342, ayahRange: "Sayfa 342: 1-11. Ayetler (Kurtuluşa Eren Müminler Sayfası)", ayahCount: 11,
        arabicFull: "قَدْ أَفْلَحَ الْمُؤْمِنُونَ ﴿١﴾ الَّذِينَ هُمْ فِي صَلَاتِهِمْ خَاشِعُونَ ﴿٢﴾ وَالَّذِينَ هُمْ عَنِ اللَّغْوِ مُعْرِضُونَ ﴿٣﴾ وَالَّذِينَ هُمْ لِلزَّكَاةِ فَاعِلُونَ ﴿٤﴾ وَالَّذِينَ هُمْ لِفُرُوجِهِمْ حَافِظُونَ ﴿٥﴾ إِلَّا عَلَىٰ أَزْوَاجِهِمْ أَوْ مَا مَلَكَتْ أَيْمَانُهُمْ فَإِنَّهُمْ غَيْرُ مَلُومِينَ ﴿٦﴾ فَمَنِ ابْتَغَىٰ وَرَاءَ ذَٰلِكَ فَأُولَٰئِكَ هُمُ الْعَادُونَ ﴿٧﴾ وَالَّذِينَ هُمْ لِأَمَانَاتِهِمْ وَعَهْدِهِمْ رَاعُونَ ﴿٨﴾ وَالَّذِينَ هُمْ عَلَىٰ صَلَوَاتِهِمْ يُحَافِظُونَ ﴿٩﴾ أُولَٰئِكَ هُمُ الْوَارِثُونَ ﴿١٠﴾ الَّذِينَ يَرِثُونَ الْفِرْدَوْسَ هُمْ فِيهَا خَالِدُونَ ﴿١١﴾",
        transliteration: "Kad eflehal mu'minûn...",
        translation: "1. Şüphesiz müminler kurtuluşa ermiştir. 2. Onlar ki namazlarında huşu içindedirler. 3. Onlar ki boş ve yararsız şeylerden yüz çevirirler. 4. Onlar ki zekatı verirler. 5. Onlar ki ırzlarını korurlar. 6. Ancak eşleri ve cariyeleri hariçtir; çünkü onlar kınanmazlar. 7. Kim bundan ötesini ararsa işte onlar haddi aşanlardır. 8. Onlar ki emanetlerine ve ahitlerine riayet ederler. 9. Onlar ki namazlarını titizlikle korurlar. 10. İşte onlar varis olacaklardır. 11. Firdevs cennetine varis olacaklar ve orada ebedi kalacaklardır." },
      { pageNo: 343, ayahRange: "Sayfa 343: 12-22. Ayetler (İnsanın Yaratılışı Sayfası)", ayahCount: 11,
        arabicFull: "وَلَقَدْ خَلَقْنَا الْإِنْسَانَ مِنْ سُلَالَةٍ مِنْ طِينٍ ﴿١٢﴾ ثُمَّ جَعَلْنَاهُ نُطْفَةً فِي قَرَارٍ مَكِينٍ ﴿١٣﴾ ثُمَّ خَلَقْنَا النُّطْفَةَ عَلَقَةً فَخَلَقْنَا الْعَلَقَةَ مُضْغَةً فَخَلَقْنَا الْمُضْغَةَ عِظَامًا فَكَسَوْنَا الْعِظَامَ لَحْمًا ثُمَّ أَنْشَأْنَاهُ خَلْقًا آخَرَ ۚ فَتَبَارَكَ اللَّهُ أَحْسَنُ الْخَالِقِينَ ﴿١٤﴾ ثُمَّ إِنَّكُمْ بَعْدَ ذَٰلِكَ لَمَيِّتُونَ ﴿١٥﴾ ثُمَّ إِنَّكُمْ يَوْمَ الْقِيَامَةِ تُبْعَثُونَ ﴿١٦﴾ وَلَقَدْ خَلَقْنَا فَوْقَكُمْ سَبْعَ طَرَائِقَ وَمَا كُنَّا عَنِ الْخَلْقِ غَافِلِينَ ﴿١٧﴾ وَأَنْزَلْنَا مِنَ السَّمَاءِ مَاءً بِقَدَرٍ فَأَسْكَنَّاهُ فِي الْأَرْضِ ۖ وَإِنَّا عَلَىٰ ذَهَابٍ بِهِ لَقَادِرُونَ ﴿١٨﴾ فَأَنْشَأْنَا لَكُمْ بِهِ جَنَّاتٍ مِنْ نَخِيلٍ وَأَعْنَابٍ لَكُمْ فِيهَا فَوَاكِهُ كَثِيرَةٌ وَمِنْهَا تَأْكُلُونَ ﴿١٩﴾ وَشَجَرَةً تَخْرُجُ مِنْ طُورِ سَيْنَاءَ تَنْبُتُ بِالدَّهْنِ وَصِبْغٍ لِلْآكِلِينَ ﴿٢٠﴾ وَإِنَّ لَكُمْ فِي الْأَنْعَامِ لَعِبْرَةً ۖ نُسْقِيكُمْ مِمَّا فِي بُطُونِهَا وَلَكُمْ فِيهَا مَنَافِعُ كَثِيرَةٌ وَمِنْهَا تَأْكُلُونَ ﴿٢١﴾ وَعَلَيْهَا وَعَلَى الْفُلْكِ تُحْمَلُونَ ﴿٢٢﴾",
        transliteration: "Ve lekad halaknel insâne min sulâletim min tîn...",
        translation: "12. Andolsun biz insanı çamurdan bir süzme çamurdan yarattık. 13. Sonra onu sağlam bir karargah olan rahimde bir damla su kıldık. 14. Sonra o su damlasını bir aleka kıldık; derken o alekayı bir et parçası kıldık; derken o et parçasını kemikler halinde yarattık ve kemiklere et giydirdik; sonra onu bambaşka bir yaratılışla tekrar var ettik. Yaratıcıların en güzeli olan Allah ne yücedir! 15. Sonra siz bunun ardından kesinlikle öleceksiniz. 16. Sonra siz kıyamet gününde mutlaka diriltileceksiniz. 17. Andolsun biz sizin üstünüzde yedi yol yarattık; biz yaratmaktan gafil değiliz. 18. Biz gökten bir ölçüye göre su indirdik ve onu yeryüzünde tuttuk. Biz onu gidermeye de elbette kadiriz. 19. Onunla sizin için hurmalıklardan ve üzümlüklerden bahçeler meydana getirdik. 20. Sina dağından çıkan, yiyenlere yağ ve katık veren bir ağaç yarattık. 21. Hayvanlarda da sizin için ibret vardır. Onların karınlarındakinden size içiririz... 22. Ve onların üzerinde ve gemilerde taşınırsınız." }
    ],
    arabicFull: "قَدْ أَفْلَحَ الْمُؤْمِنُونَ ﴿١﴾ الَّذِينَ هُمْ فِي صَلَاتِهِمْ خَاشِعُونَ ﴿٢﴾", transliteration: "Kad eflehal mu'minûn...", translation: "1. Şüphesiz müminler kurtuluşa ermiştir.", isDefaultMemorized: false },

  { id: 36, nameTr: "Yâsîn Suresi", nameAr: "يس", order: 36, ayahCount: 83, juz: 22, pageNo: 440, category: "uzun", isLong: true,
    pages: [
      { pageNo: 440, ayahRange: "Sayfa 440: 1-12. Ayetler (Peygamberlik ve Hikmet Sayfası)", ayahCount: 12,
        arabicFull: "يس ﴿١﴾ وَالْقُرْآنِ الْحَكِيمِ ﴿٢﴾ إِنَّكَ لَمِنَ الْمُرْسَلِينَ ﴿٣﴾ عَلَىٰ صِرَاطٍ مُسْتَقِيمٍ ﴿٤﴾ تَنْزِيلَ الْعَزِيزِ الرَّحِيمِ ﴿٥﴾ لِتُنْذِرَ قَوْمًا مَا أُنْذِرَ آبَاؤُهُمْ فَهُمْ غَافِلُونَ ﴿٦﴾ لَقَدْ حَقَّ الْقَوْلُ عَلَىٰ أَكْثَرِهِمْ فَهُمْ لَا يُؤْمِنُونَ ﴿٧﴾ إِنَّا جَعَلْنَا فِي أَعْنَاقِهِمْ أَغْلَالًا فَهِيَ إِلَى الْأَذْقَانِ فَهُمْ مُقْمَحُونَ ﴿٨﴾ وَجَعَلْنَا مِنْ بَيْنِ أَيْدِيهِمْ سَدًّا وَمِنْ خَلْفِهِمْ سَدًّا فَأَغْشَيْنَاهُمْ فَهُمْ لَا يُبْصِرُونَ ﴿٩﴾ وَسَوَاءٌ عَلَيْهِمْ أَأَنْذَرْتَهُمْ أَمْ لَمْ تُنْذِرْهُمْ لَا يُؤْمِنُونَ ﴿١٠﴾ إِنَّمَا تُنْذِرُ مَنِ اتَّبَعَ الذِّكْرَ وَخَشِيَ الرَّحْمَٰنَ بِالْغَيْبِ ۖ فَبَشِّرْهُ بِمَغْفِرَةٍ وَأَجْرٍ كَرِيمٍ ﴿١١﴾ إِنَّا نَحْنُ نُحْيِي الْمَوْتَىٰ وَنَكْتُبُ مَا قَدَّمُوا وَآثَارَهُمْ ۚ وَكُلَّ شَيْءٍ أَحْصَيْنَاهُ فِي إِمَامٍ مُبِينٍ ﴿١٢﴾",
        transliteration: "Yâsîn. Vel Kur'ânil hakîm...",
        translation: "1. Yâsîn. 2. Hikmet dolu Kur'an'a andolsun ki, 3. Sen hiç şüphesiz gönderilen peygamberlerdensin. 4. Doğru bir yol üzerindesin. 5. Bu Kur'an, üstün ve çok merhametli olan Allah tarafından indirilmiştir. 6. Ataları uyarılmamış, bu yüzden gafil kalmış bir kavmi uyarman için. 7. Andolsun ki onların çoğunun üzerine söz hak olmuştur; artık onlar iman etmezler. 8. Biz onların boyunlarına halkalar geçirdik; o halkalar çenelerine kadar dayanmıştır da başları yukarı kalkıktır. 9. Biz onların önlerine bir set, arkalarına da bir set çektik ve onları gözlerini bürüdük; artık göremezler. 10. Onları uyarsan da uyarmasan da onlar için birdir; iman etmezler. 11. Sen ancak zikre uyan ve görmediği halde Rahmân'dan korkan kimseyi uyarabilirsin. İşte onu bağışlanma ve şerefli bir mükafatla müjdele! 12. Şüphesiz ölüleri biz diriltiriz; onların önden gönderdiklerini ve bıraktıkları eserleri yazarız. Biz her şeyi açık bir kitapta sayıp kaydetmişizdir." },
      { pageNo: 441, ayahRange: "Sayfa 441: 13-27. Ayetler (Ashab-ı Karye Sayfası)", ayahCount: 15,
        arabicFull: "وَاضْرِبْ لَهُمْ مَثَلًا أَصْحَابَ الْقَرْيَةِ إِذْ جَاءَهَا الْمُرْسَلُونَ ﴿١٣﴾ إِذْ أَرْسَلْنَا إِلَيْهِمُ اثْنَيْنِ فَكَذَّبُوهُمَا فَعَزَّزْنَا بِثَالِثٍ فَقَالُوا إِنَّا إِلَيْكُمْ مُرْسَلُونَ ﴿١٤﴾ قَالُوا مَا أَنْتُمْ إِلَّا بَشَرٌ مِثْلُنَا وَمَا أُنْزِلَ الرَّحْمَٰنُ مِنْ شَيْءٍ إِنْ أَنْتُمْ إِلَّا تَكْذِبُونَ ﴿١٥﴾ قَالُوا رَبُّنَا يَعْلَمُ إِنَّا إِلَيْكُمْ لَمُرْسَلُونَ ﴿١٦﴾ وَمَا عَلَيْنَا إِلَّا الْبَلَاغُ الْمُبِينُ ﴿١٧﴾ قَالُوا إِنَّا تَطَيَّرْنَا بِكُمْ ۖ لَئِنْ لَمْ تَنْتَهُوا لَنَرْجُمَنَّكُمْ وَلَيَمَسَّنَّكُمْ مِنَّا عَذَابٌ أَلِيمٌ ﴿١٨﴾ قَالُوا طَائِرُكُمْ مَعَكُمْ ۚ أَئِنْ ذُكِّرْتُمْ ۚ بَلْ أَنْتُمْ قَوْمٌ مُسْرِفُونَ ﴿١٩﴾ وَجَاءَ مِنْ أَقْصَى الْمَدِينَةِ رَجُلٌ يَسْعَىٰ قَالَ يَا قَوْمِ اتَّبِعُوا الْمُرْسَلِينَ ﴿٢٠﴾ اتَّبِعُوا مَنْ لَا يَسْأَلُكُمْ أَجْرًا وَهُمْ مُهْتَدُونَ ﴿٢١﴾ وَمَا لِيَ لَا أَعْبُدُ الَّذِي فَطَرَنِي وَإِلَيْهِ تُرْجَعُونَ ﴿٢٢﴾ أَأَتَّخِذُ مِنْ دُونِهِ آلِهَةً إِنْ يُرِدْنِ الرَّحْمَٰنُ بِضُرٍّ لَا تُغْنِ عَنِّي شَفَاعَتُهُمْ شَيْئًا وَلَا يُنْقِذُونِ ﴿٢٣﴾ إِنِّي إِذًا لَفِي ضَلَالٍ مُبِينٍ ﴿٢٤﴾ إِنِّي آمَنْتُ بِرَبِّكُمْ فَاسْمَعُونِ ﴿٢٥﴾ قِيلَ ادْخُلِ الْجَنَّةَ ۖ قَالَ يَا لَيْتَ قَوْمِي يَعْلَمُونَ ﴿٢٦﴾ بِمَا غَفَرَ لِي رَبِّي وَجَعَلَنِي مِنَ الْمُكْرَمِينَ ﴿٢٧﴾",
        transliteration: "Vadrib lehum meselen as hâbel karyeh...",
        translation: "13. Onlara o şehir halkını misal ver; hani oraya elçiler gelmişti. 14. Hani biz onlara iki elçi göndermiştik de onları yalanlamışlardı. Biz de üçüncü bir elçiyle takviye etmiştik... 27. 'Rabbimin beni bağışladığını ve beni ikram edilenlerden kıldığını!'" }
    ],
    arabicFull: "يس ﴿١﴾ وَالْقُرْآنِ الْحَكِيمِ ﴿٢﴾", transliteration: "Yâsîn...", translation: "1. Yâsîn. 2. Hikmet dolu Kur'an'a andolsun.", isDefaultMemorized: false },

  { id: 48, nameTr: "Fetih Suresi", nameAr: "الفتح", order: 48, ayahCount: 29, juz: 26, pageNo: 511, category: "uzun", isLong: true,
    pages: [
      { pageNo: 511, ayahRange: "Sayfa 511 & 512: 1-10. Ayetler (Apaçık Fetih ve Biat Pasajı)", ayahCount: 10,
        arabicFull: "إِنَّا فَتَحْنَا لَكَ فَتْحًا مُبِينًا ﴿١﴾ لِيَغْفِرَ لَكَ اللَّهُ مَا تَقَدَّمَ مِنْ ذَنْبِكَ وَمَا تَأَخَّرَ وَيُتِمَّ نِعْمَتَهُ عَلَيْكَ وَيَهْدِيَكَ صِرَاطًا مُسْتَقِيمًا ﴿٢﴾ وَيَنْصُرَكَ اللَّهُ نَصْرًا عَزِيزًا ﴿٣﴾ هُوَ الَّذِي أَنْزَلَ السَّكِينَةَ فِي قُلُوبِ الْمُؤْمِنِينَ لِيَزْدَادُوا إِيمَانًا مَعَ إِيمَانِهِمْ ۗ وَلِلَّهِ جُنُودُ السَّمَاوَاتِ وَالْأَرْضِ ۚ وَكَانَ اللَّهُ عَلِيمًا حَكِيمًا ﴿٤﴾ لِيُدْخِلَ الْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ جَنَّاتٍ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ خَالِدِينَ فِيهَا وَيُكَفِّرَ عَنْهُمْ سَيِّئَاتِهِمْ ۚ وَكَانَ ذَٰلِكَ عِنْدَ اللَّهِ فَوْزًا عَظِيمًا ﴿٥﴾ وَيُعَذِّبَ الْمُنَافِقِينَ وَالْمُنَافِقَاتِ وَالْمُشْرِكِينَ وَالْمُشْرِكَاتِ الظَّانِّينَ بِاللَّهِ ظَنَّ السَّوْءِ ۚ عَلَيْهِمْ دَائِرَةُ السَّوْءِ ۖ وَغَضِبَ اللَّهُ عَلَيْهِمْ وَلَعَنَهُمْ وَأَعَدَّ لَهُمْ جَهَنَّمَ ۖ وَسَاءَتْ مَصِيرًا ﴿٦﴾ وَلِلَّهِ جُنُودُ السَّمَاوَاتِ وَالْأَرْضِ ۚ وَكَانَ اللَّهُ عَزِيزًا حَكِيمًا ﴿٧﴾ إِنَّا أَرْسَلْنَاكَ شَاهِدًا وَمُبَشِّرًا وَنَذِيرًا ﴿٨﴾ لِتُؤْمِنُوا بِاللَّهِ وَرَسُولِهِ وَتُعَزِّرُوهُ وَتُوَقِّرُوهُ وَتُسَبِّحُوهُ بُكْرَةً وَأَصِيلًا ﴿٩﴾ إِنَّ الَّذِينَ يُبَايِعُونَكَ إِنَّمَا يُبَايِعُونَ اللَّهَ يَدُ اللَّهِ فَوْقَ أَيْدِيهِمْ ۚ فَمَنْ نَكَثَ فَإِنَّمَا يَنْكُثُ عَلَىٰ نَفْسِهِ ۖ وَمَنْ أَوْفَىٰ بِمَا عَاهَدَ عَلَيْهُ اللَّهَ فَسَيُؤْتِيهِ أَجْرًا عَظِيمًا ﴿١٠﴾",
        transliteration: "İnnâ fetahnâ leke fetham mubînâ...",
        translation: "1. Şüphesiz biz sana apaçık bir fetih verdik. 2. Ta ki Allah, senin geçmiş ve gelecek günahlarını bağışlasın, üzerindeki nimetini tamamlasın ve seni dosdoğru bir yola iletsin. 3. Ve Allah sana şanlı bir zaferle yardım etsin. 4. Müminlerin imanlarına iman katsınlar diye kalplerine huzur ve güven indiren O'dur. Göklerin ve yerin orduları Allah'ındır. Allah hakkıyla bilendir, hikmet sahibidir. 5. Mümin erkekleri ve mümin kadınları, altlarından ırmaklar akan, içinde ebedi kalacakları cennetlere koysun ve onların kötülüklerini örtsün diye. İşte bu Allah katında büyük bir kurtuluştur... 10. Şüphesiz sana biat edenler ancak Allah'a biat etmiş olurlar. Allah'ın eli onların ellerinin üzerindedir." }
    ],
    arabicFull: "إِنَّا فَتَحْنَا لَكَ فَتْحًا مُبِينًا ﴿١﴾", transliteration: "İnnâ fetahnâ...", translation: "1. Şüphesiz biz sana apaçık bir fetih verdik.", isDefaultMemorized: false },

  { id: 59, nameTr: "Haşr Suresi", nameAr: "الحشر", order: 59, ayahCount: 24, juz: 28, pageNo: 545, category: "uzun", isLong: true,
    pages: [
      { pageNo: 548, ayahRange: "Sayfa 548: 21-24. Ayetler (Lüstü El Huvallahullezi Pasajı)", ayahCount: 4,
        arabicFull: "لَوْ أَنْزَلْنَا هَٰذَا الْقُرْآنَ عَلَىٰ جَبَلٍ لَرَأَيْتَهُ خَاشِعًا مُتَصَدِّعًا مِنْ خَشْيَةِ اللَّهِ ۚ وَتِلْكَ الْأَمْثَالُ نَضْرِبُهَا لِلنَّاسِ لَعَلَّهُمْ يَتَفَكَّرُونَ ﴿٢١﴾ هُوَ اللَّهُ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ ۖ عَالِمُ الْغَيْبِ وَالشَّهَادَةِ ۖ هُوَ الرَّحْمَٰنُ الرَّحِيمُ ﴿٢٢﴾ هُوَ اللَّهُ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ الْمَلِكُ الْقُدُّوسُ السَّلَامُ الْمُؤْمِنُ الْمُهَيْمِنُ الْعَزِيزُ الْجَبَّارُ الْمُتَكَبِّرُ ۚ سُبْحَانَ اللَّهِ عَمَّا يُشْرِكُونَ ﴿٢٣﴾ هُوَ اللَّهُ الْخَالِقُ الْبَارِئُ الْمُصَوِّرُ ۖ لَهُ الْأَسْمَاءُ الْحُسْنَىٰ ۚ يُسَبِّحُ لَهُ مَا فِي السَّمَاوَاتِ وَالْأَرْضِ ۖ وَهُوَ الْعَزِيزُ الْحَكِيمُ ﴿٢٤﴾",
        transliteration: "Lev enzelnâ hâzel kur'âne 'alâ cebelin...",
        translation: "21. Eğer biz bu Kur'an'ı bir dağa indirseydik, elbette sen onu Allah korkusundan baş eğmiş, paramparça olmuş görürdün... 24. O, yaratan, var eden, şekil veren Allah'tır. En güzel isimler O'nundur. Göklerde ve yerde ne varsa hepsi O'nu tesbih eder. O, Azîz'dir, Hakîm'dir." }
    ],
    arabicFull: "سَبَّحَ لِلَّهِ مَا فِي السَّمَاوَاتِ ﴿١﴾", transliteration: "Sebbeha lillâhi...", translation: "1. Göklerde olan her şey Allah'ı tesbih eder.", isDefaultMemorized: false },

  { id: 67, nameTr: "Mülk Suresi", nameAr: "الملك", order: 67, ayahCount: 30, juz: 29, pageNo: 562, category: "uzun", isLong: true,
    pages: [
      { pageNo: 562, ayahRange: "Sayfa 562: 1-15. Ayetler (Mülk ve Yaratılış Sayfası)", ayahCount: 15,
        arabicFull: "تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ ﴿١﴾ الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا ۚ وَهُوَ الْعَزِيزُ الْغَفُورُ ﴿٢﴾ الَّذِي خَلَقَ سَبْعَ سَمَاوَاتٍ طِبَاقًا ۖ مَا تَرَىٰ فِي خَلْقِ الرَّحْمَٰنِ مِنْ تَفَاوُتٍ ۖ فَارْجِعِ الْبَصَرَ هَلْ تَرَىٰ مِنْ فُطُورٍ ﴿٣﴾ ثُمَّ ارْجِعِ الْبَصَرَ كَرَّتَيْنِ يَنْقَلِبْ إِلَيْكَ الْبَصَرُ خَاسِئًا وَهُوَ حَسِيرٌ ﴿٤﴾ وَلَقَدْ زَيَّنَّا السَّمَاءَ الدُّنْيَا بِمَصَابِيحَ وَجَعَلْنَاهَا رُجُومًا لِلشَّيَاطِينِ ۖ وَأَعْتَدْنَا لَهُمْ عَذَابَ السَّعِيرِ ﴿٥﴾ وَلِلَّذِينَ كَفَرُوا بِرَبِّهِمْ عَذَابُ جَهَنَّمَ ۖ وَبِئْسَ الْمَصِيرُ ﴿٦﴾ إِذَا أُلْقُوا فِيهَا سَمِعُوا لَهَا شَهِيقًا وَهِيَ تَفُورُ ﴿٧﴾ تَكَادُ تَمَيَّزُ مِنَ الْغَيْظِ ۖ كُلَّمَا أُلْقِيَ فِيهَا فَوْجٌ سَأَلَهُمْ خَزَنَتُهَا أَلَمْ يَأْتِكُمْ نَذِيرٌ ﴿٨﴾ قَالُوا بَلَىٰ قَدْ جَاءَنَا نَذِيرٌ فَكَذَّبْنَا وَقُلْنَا مَا نَزَّلَ اللَّهُ مِنْ شَيْءٍ إِنْ أَنْتُمْ إِلَّا فِي ضَلَالٍ كَبِيرٍ ﴿٩﴾ وَقَالُوا لَوْ كُنَّا نَسْمَعُ أَوْ نَعْقِلُ مَا كُنَّا فِي أَصْحَابِ السَّعِيرِ ﴿١٠﴾ فَاعْتَرَفُوا بِذَنْبِهِمْ فَسُحْقًا لِأَصْحَابِ السَّعِيرِ ﴿١١﴾ إِنَّ الَّذِينَ يَخْشَوْنَ رَبَّهُمْ بِالْغَيْبِ لَهُمْ مَغْفِرَةٌ وَأَجْرٌ كَبِيرٌ ﴿١٢﴾ وَأَسِرُّوا قَوْلَكُمْ أَوِ اجْهَرُوا بِهِ ۖ إِنَّهُ عَلِيمٌ بِذَاتِ الصُّدُورِ ﴿١٣﴾ أَلَا يَعْلَمُ مَنْ خَلَقَ وَهُوَ اللَّطِيفُ الْخَبِيرُ ﴿١٤﴾ هُوَ الَّذِي جَعَلَ لَكُمُ الْأَرْضَ ذَلُولًا فَامْشُوا فِي مَنَاكِبِهَا وَكُلُوا مِنْ رِزْقِهِ ۖ وَإِلَيْهِ النُّشُورُ ﴿١٥﴾",
        transliteration: "Tebârekellezî biyadihil mülkü...",
        translation: "1. Hükümranlık elinde olan Allah ne yücedir! O, her şeye kadirdir. 2. O ki, hanginizin daha güzel davranacağını sınamak için ölümü ve hayatı yaratmıştır... 15. O yeryüzünü sizin emrinize verdi, onun üzerinde yürüyün ve Allah'ın rızkından yeyin; dönüş ancak O'nadır." },
      { pageNo: 563, ayahRange: "Sayfa 563: 16-30. Ayetler (Rızık ve Uyanış Sayfası)", ayahCount: 15,
        arabicFull: "أَأَمِنْتُمْ مَنْ فِي السَّمَاءِ أَنْ يَخْسِفَ بِكُمُ الْأَرْضَ فَإِذَا هِيَ تَمُورُ ﴿١٦﴾ أَمْ أَمِنْتُمْ مَنْ فِي السَّمَاءِ أَنْ يُرْسِلَ عَلَيْكُمْ حَاصِبًا ۖ فَسَتَعْلَمُونَ كَيْفَ نَذِيرِ ﴿١٧﴾ وَلَقَدْ كَذَّبَ الَّذِينَ مِنْ قَبْلِهِمْ فَكَيْفَ كَانَ نَكِيرِ ﴿١٨﴾ أَوَلَمْ يَرَوْا إِلَى الطَّيْرِ فَوْقَهُمْ صَافَّاتٍ وَيَقْبِضْنَ ۚ مَا يُمْسِكُهُنَّ إِلَّا الرَّحْمَٰنُ ۚ إِنَّهُ بِكُلِّ شَيْءٍ بَصِيرٌ ﴿١٩﴾ أَمَّنْ هَٰذَا الَّذِي هُوَ جُنْدٌ لَكُمْ يَنْصُرُكُمْ مِنْ دُونِ الرَّحْمَٰنِ ۚ إِنِ الْكَافِرُونَ إِلَّا فِي غُرُورٍ ﴿٢٠﴾ أَمَّنْ هَٰذَا الَّذِي يَرْزُقُكُمْ إِنْ أَمْسَكَ رِزْقَهُ ۚ بَلْ لَجُّوا فِي عُتُوٍّ وَنُفُورٍ ﴿٢١﴾ أَفَمَنْ يَمْشِي مُكِبًّا عَلَىٰ وَجْهِهِ أَهْدَىٰ أَمَّنْ يَمْشِي سَوِيًّا عَلَىٰ صِرَاطٍ مُسْتَقِيمٍ ﴿٢٢﴾ قُلْ هُوَ الَّذِي أَنْشَأَكُمْ وَجَعَلَ لَكُمُ السَّمْعَ وَالْأَفْئِدَةَ ۖ قَلِيلًا مَا تَشْكُرُونَ ﴿٢٣﴾ قُلْ هُوَ الَّذِي ذَرَأَكُمْ فِي الْأَرْضِ وَإِلَيْهِ تُحْشَرُونَ ﴿٢٤﴾ وَيَقُولُونَ مَتَىٰ هَٰذَا الْوَعْدُ إِنْ كُنْتُمْ صَادِقِينَ ﴿٢٥﴾ قُلْ إِنَّمَا الْعِلْمُ عِنْدَ اللَّهِ وَإِنَّمَا أَنَا نَذِيرٌ مُبِينٌ ﴿٢٦﴾ فَلَمَّا رَأَوْهُ زُلْفَةً سِيئَتْ وُجُوهُ الَّذِينَ كَفَرُوا وَقِيلَ هَٰذَا الَّذِي كُنْتُمْ بِهِ تَدَّعُونَ ﴿٢٧﴾ قُلْ أَرَأَيْتُمْ إِنْ أَهْلَكَنِيَ اللَّهُ وَمَنْ مَعِيَ أَوْ رَحِمَنَا فَمَنْ يُجِيرُ الْكَافِرِينَ مِنْ عَذَابٍ أَلِيمٍ ﴿٢٨﴾ قُلْ هُوَ الرَّحْمَٰنُ آمَنَّا بِهِ وَعَلَيْهِ تَوَكَّلْنَا ۖ فَسَتَعْلَمُونَ مَنْ هُوَ فِي ضَلَالٍ مُبِينٍ ﴿٢٩﴾ قُلْ أَرَأَيْتُمْ إِنْ أَصْبَحَ مَاؤُكُمْ غَوْرًا فَمَنْ يَأْتِيكُمْ بِمَاءٍ مَعِينٍ ﴿٣٠﴾",
        transliteration: "E-emintüm men fis semâ-i...",
        translation: "16. Gökte olanın sizi yere batırmayacağından emin mi oldunuz?... 30. De ki: Haber verin; eğer suyunuz çekilip gitse, size kim tatlı ve berrak bir su getirebilir?" }
    ],
    arabicFull: "تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ ﴿١﴾", transliteration: "Tebârekellezî biyadihil mülkü...", translation: "1. Hükümranlık elinde olan Allah ne yücedir!", isDefaultMemorized: false },

  // CÜZ 30 KISA SURELER (1 SAYFA VEYA DAHA KISA SURELER - TAM SURE OLARAK ÖNERİLİR)
  { id: 78, nameTr: "Nebe' Suresi", nameAr: "النبإ", order: 78, ayahCount: 40, juz: 30, pageNo: 582, category: "kisa", isLong: false, arabicFull: "عَمَّ يَتَسَاءَلُونَ ﴿١﴾ عَنِ النَّبَإِ الْعَظِيمِ ﴿٢﴾ الَّذِي هُمْ فِيهِ مُخْتَلِفُونَ ﴿٣﴾ كَلَّا سَوْفَ يَعْلَمُونَ ﴿٤﴾ ثُمَّ كَلَّا سَوْفَ يَعْلَمُونَ ﴿٥﴾ أَلَمْ نَجْعَلِ الْأَرْضَ مِهَادًا ﴿٦﴾ وَالْجِبَالَ أَوْتَادًا ﴿٧﴾", transliteration: "'Amme yetesâ-elûn...", translation: "1. Neyden birbirlerine soruyorlar? 2. O büyük haberden.", isDefaultMemorized: false },
  { id: 79, nameTr: "Nâziât Suresi", nameAr: "النازعات", order: 79, ayahCount: 46, juz: 30, pageNo: 583, category: "kisa", isLong: false, arabicFull: "وَالنَّازِعَاتِ غَرْقًا ﴿١﴾ وَالنَّاشِطَاتِ نَشْطًا ﴿٢﴾", transliteration: "Vennâzi'âti...", translation: "1. Şiddetle söküp çıkarılara andolsun.", isDefaultMemorized: false },
  { id: 80, nameTr: "Abese Suresi", nameAr: "عبس", order: 80, ayahCount: 42, juz: 30, pageNo: 585, category: "kisa", isLong: false, arabicFull: "عَبَسَ وَتَوَلَّىٰ ﴿١﴾ أَنْ جَاءَهُ الْأَعْمَىٰ ﴿٢﴾", transliteration: "'Abese ve tevellâ...", translation: "1. Yüzünü ekşitti ve döndü.", isDefaultMemorized: false },
  { id: 81, nameTr: "Tekvîr Suresi", nameAr: "التكوير", order: 81, ayahCount: 29, juz: 30, pageNo: 586, category: "kisa", isLong: false, arabicFull: "إِذَا الشَّمْسُ كُوِّرَتْ ﴿١﴾ وَإِذَا النُّجُومُ انْكَدَرَتْ ﴿٢﴾", transliteration: "İzeşşemsü küvvirat...", translation: "1. Güneş katlandığı zaman.", isDefaultMemorized: false },
  { id: 82, nameTr: "İnfitâr Suresi", nameAr: "الإنفطار", order: 82, ayahCount: 19, juz: 30, pageNo: 587, category: "kisa", isLong: false, arabicFull: "إِذَا السَّمَاءُ انْفَطَرَتْ ﴿١﴾ وَإِذَا الْكَوَاكِبُ انْتَثَرَتْ ﴿٢﴾", transliteration: "İzessemâ-un fetarat...", translation: "1. Gök yarıldığı zaman.", isDefaultMemorized: false },
  { id: 83, nameTr: "Mutaffifîn Suresi", nameAr: "المطففين", order: 83, ayahCount: 36, juz: 30, pageNo: 587, category: "kisa", isLong: false, arabicFull: "وَيْلٌ لِلْمُطَفِّفِينَ ﴿١﴾ الَّذِينَ إِذَا اكْتَالُوا عَلَى النَّاسِ يَسْتَوْفُونَ ﴿٢﴾", transliteration: "Veylül lil mutaffifîn...", translation: "1. Ölçüde ve tartıda hile yapanların vay haline!", isDefaultMemorized: false },
  { id: 84, nameTr: "İnşikâk Suresi", nameAr: "الإنشقاق", order: 84, ayahCount: 25, juz: 30, pageNo: 589, category: "kisa", isLong: false, arabicFull: "إِذَا السَّمَاءُ انْشَقَّتْ ﴿١﴾ وَأَذِنَتْ لِرَبِّهَا وَحُقَّتْ ﴿٢﴾", transliteration: "İzessemâ-un şakkat...", translation: "1. Gök yarıldığı zaman.", isDefaultMemorized: false },
  { id: 85, nameTr: "Bürûc Suresi", nameAr: "البروج", order: 85, ayahCount: 22, juz: 30, pageNo: 590, category: "kisa", isLong: false, arabicFull: "وَالسَّمَاءِ ذَاتِ الْبُرُوجِ ﴿١﴾ وَالْيَوْمِ الْمَوْعُودِ ﴿٢﴾", transliteration: "Vessemâ-i zâtil burûc...", translation: "1. Burçlar sahibi göğe andolsun.", isDefaultMemorized: false },
  { id: 86, nameTr: "Târık Suresi", nameAr: "الطارق", order: 86, ayahCount: 17, juz: 30, pageNo: 591, category: "kisa", isLong: false, arabicFull: "وَالسَّمَاءِ وَالطَّارِقِ ﴿١﴾ وَمَا أَدْرَاكَ مَا الطَّارِقُ ﴿٢﴾ النَّجْمُ الثَّاقِبُ ﴿٣﴾", transliteration: "Vessemâ-i vettârik...", translation: "1. Göğe ve Tarık'a andolsun.", isDefaultMemorized: false },
  { id: 87, nameTr: "A'lâ Suresi", nameAr: "الأعلى", order: 87, ayahCount: 19, juz: 30, pageNo: 591, category: "kisa", isLong: false,
    arabicFull: "سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَى ﴿١﴾ الَّذِي خَلَقَ فَسَوَّىٰ ﴿٢﴾ وَالَّذِي قَدَّرَ فَهَدَىٰ ﴿٣﴾ وَالَّذِي أَخْرَجَ الْمَرْعَىٰ ﴿٤﴾ فَجَعَلَهُ غُثَاءً أَحْوَىٰ ﴿٥﴾ سَنُقْرِئُكَ فَلَا تَنْسَىٰ ﴿٦﴾ إِلَّا مَا شَاءَ اللَّهُ ۚ إِنَّهُ يَعْلَمُ الْجَهْرَ وَمَا يَخْفَىٰ ﴿٧﴾ وَنُيَسِّرُكَ لِلْيُسْرَىٰ ﴿٨﴾ فَذَكِّرْ إِنْ نَفَعَتِ الذِّكْرَىٰ ﴿٩﴾ سَيَذَّكَّرُ مَنْ يَخْشَىٰ ﴿١٠﴾ وَيَتَجَنَّبُهَا الْأَشْقَى ﴿١١﴾ الَّذِي يَصْلَى النَّارَ الْكُبْرَىٰ ﴿١٢﴾ ثُمَّ لَا يَمُوتُ فِيهَا وَلَا يَحْيَىٰ ﴿١٣﴾ قَدْ أَفْلَحَ مَنْ تَزَكَّىٰ ﴿١٤﴾ وَذَكَرَ اسْمَ رَبِّهِ فَصَلَّىٰ ﴿١٥﴾ بَلْ تُؤْثِرُونَ الْحَيَاةَ الدُّنْيَا ﴿١٦﴾ وَالْآخِرَةُ خَيْرٌ وَأَبْقَىٰ ﴿١٧﴾ إِنَّ هَٰذَا لَفِي الصُّحُفِ الْأُولَىٰ ﴿١٨﴾ صُحُفِ إِبْرَاهِيمَ وَمُوسَىٰ ﴿١٩﴾",
    transliteration: "Sebbihısme rabbikel a'lâ...",
    translation: "1. Yüceler yücesi Rabbinin adını tesbih et! 2. O ki yarattı ve düzene koydu. 3. O ki takdir etti ve yol gösterdi... 19. İbrahim ve Musa'nın sayfalarında.",
    isDefaultMemorized: false },

  { id: 88, nameTr: "Gâşiye Suresi", nameAr: "الغاشية", order: 88, ayahCount: 26, juz: 30, pageNo: 592, category: "kisa", isLong: false,
    arabicFull: "هَلْ أَتَاكَ حَدِيثُ الْغَاشِيَةِ ﴿١﴾ وُجُوهٌ يَوْمَئِذٍ خَاشِعَةٌ ﴿٢﴾ عَامِلَةٌ نَاصِبَةٌ ﴿٣﴾ تَصْلَىٰ نَارًا حَامِيَةً ﴿٤﴾ تُسْقَىٰ مِنْ عَيْنٍ آنِيَةٍ ﴿٥﴾ لَيْسَ لَهُمْ طَعَامٌ إِلَّا مِنْ ضَرِيعٍ ﴿٦﴾ لَا يُسْمِنُ وَلَا يُغْنِي مِنْ جُوعٍ ﴿٧﴾ وُجُوهٌ يَوْمَئِذٍ نَاعِمَةٌ ﴿٨﴾ لِسَعْيِهَا رَاضِيَةٌ ﴿٩﴾ فِي جَنَّةٍ عَالِيَةٍ ﴿١٠﴾ لَا تَسْمَعُ فِيهَا لَاغِيَةً ﴿١١﴾ فِيهَا عَيْنٌ جَارِيَةٌ ﴿١٢﴾ فِيهَا سُرُرٌ مَرْفُوعَةٌ ﴿١٣﴾ وَأَكْوَابٌ مَوْضُوعَةٌ ﴿١٤﴾ وَنَمَارِقُ مَصْفُوفَةٌ ﴿١٥﴾ وَزَرَابِيُّ مَبْثُوثَةٌ ﴿١٦﴾ أَفَلَا يَنْظُرُونَ إِلَى الْإِبِلِ كَيْفَ خُلِقَتْ ﴿١٧﴾ وَإِلَى السَّمَاءِ كَيْفَ رُفِعَتْ ﴿١٨﴾ وَإِلَى الْجِبَالِ كَيْفَ نُصِبَتْ ﴿١٩﴾ وَإِلَى الْأَرْضِ كَيْفَ سُطِحَتْ ﴿٢٠﴾ فَذَكِّرْ إِنَّمَا أَنْتَ مُذَكِّرٌ ﴿٢١﴾ لَسْتَ عَلَيْهِمْ بِمُصَيْطِرٍ ﴿٢٢﴾ إِلَّا مَنْ تَوَلَّىٰ وَكَفَرَ ﴿٢٣﴾ فَيُعَذِّبُهُ اللَّهُ الْعَذَابَ الْأَكْبَرَ ﴿٢٤﴾ إِنَّ إِلَيْنَا إِيَابَهُمْ ﴿٢٥﴾ ثُمَّ إِنَّ عَلَيْنَا حِسَابَهُمْ ﴿٢٦﴾",
    transliteration: "Hel etâke hedîsül ğâşiyeh...",
    translation: "1. Dehşeti her şeyi kaplayan kıyametin haberi sana geldi mi? 2. O gün bir takım yüzler zillet içindedir... 26. Sonra onların hesabı da bize aittir.",
    isDefaultMemorized: false },

  { id: 89, nameTr: "Fecr Suresi", nameAr: "الفجر", order: 89, ayahCount: 30, juz: 30, pageNo: 593, category: "kisa", isLong: false,
    arabicFull: "وَالْفَجْرِ ﴿١﴾ وَلَيَالٍ عَشْرٍ ﴿٢﴾ وَالشَّفْعِ وَالْوَتْرِ ﴿٣﴾ وَاللَّيْلِ إِذَا يَسْرِ ﴿٤﴾ هَلْ فِي ذَٰلِكَ قَسَمٌ لِذِي حِجْرٍ ﴿٥﴾ أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِعَادٍ ﴿٦﴾ إِرَمَ ذَاتِ الْعِمَادِ ﴿٧﴾ الَّتِي لَمْ يُخْلَقْ مِثْلُهَا فِي الْبِلَادِ ﴿٨﴾ وَثَمُودَ الَّذِينَ جَابُوا الصَّخْرَ بِالْوَادِ ﴿٩﴾ وَفِرْعَوْنَ ذِي الْأَوْتَادِ ﴿١٠﴾ الَّذِينَ طَغَوْا فِي الْبِلَادِ ﴿١١﴾ فَأَكْثَرُوا فِيهَا الْفَسَادَ ﴿١٢﴾ فَصَبَّ عَلَيْهِمْ رَبُّكَ سَوْطَ عَذَابٍ ﴿١٣﴾ إِنَّ رَبَّكَ لَبِالْمِرْصَادِ ﴿١٤﴾",
    transliteration: "Velfecr...",
    translation: "1. Tan yerinin ağarmasına andolsun. 2. On geceye andolsun... 14. Şüphesiz Rabbin her an gözetlemektedir.",
    isDefaultMemorized: false },

  { id: 90, nameTr: "Beled Suresi", nameAr: "البلد", order: 90, ayahCount: 20, juz: 30, pageNo: 594, category: "kisa", isLong: false,
    arabicFull: "لَا أُقْسِمُ بِهَٰذَا الْبَلَدِ ﴿١﴾ وَأَنْتَ حِلٌّ بِهَٰذَا الْبَلَدِ ﴿٢﴾ وَوَالِدٍ وَمَا وَلَدَ ﴿٣﴾ لَقَدْ خَلَقْنَا الْإِنْسَانَ فِي كَبَدٍ ﴿٤﴾ أَيَحْسَبُ أَنْ لَنْ يَقْدِرَ عَلَيْهِ أَحَدٌ ﴿٥﴾ يَقُولُ أَهْلَكْتُ مَالًا لُبَدًا ﴿٦﴾ أَيَحْسَبُ أَنْ لَمْ يَرَهُ أَحَدٌ ﴿٧﴾ أَلَمْ نَجْعَلْ لَهُ عَيْنَيْنِ ﴿٨﴾ وَلِسَانًا وَشَفَتَيْنِ ﴿٩﴾ وَهَدَيْنَاهُ النَّجْدَيْنِ ﴿١٠﴾ فَلَا اقْتَحَمَ الْعَقَبَةَ ﴿١١﴾ وَمَا أَدْرَاكَ مَا الْعَقَبَةُ ﴿١٢﴾ فَكُّ رَقَبَةٍ ﴿١٣﴾ أَوْ إِطْعَامٌ فِي يَوْمٍ ذِي مَسْغَبَةٍ ﴿١٤﴾ يَتِيمًا ذَا مَقْرَبَةٍ ﴿١٥﴾ أَوْ مِسْكِينًا ذَا مَتْرَبَةٍ ﴿١٦﴾ ثُمَّ كَانَ مِنَ الَّذِينَ آمَنُوا وَتَوَاصَوْا بِالصَّبْرِ وَتَوَاصَوْا بِالْمَرْحَمَةِ ﴿١٧﴾ أُولَٰئِكَ أَصْحَابُ الْمَيْمَنَةِ ﴿١٨﴾ وَالَّذِينَ كَفَرُوا بِآيَاتِنَا هُمْ أَصْحَابُ الْمَشْأَمَةِ ﴿١٩﴾ عَلَيْهِمْ نَارٌ مُؤْصَدَةٌ ﴿٢٠﴾",
    transliteration: "Lâ uksimü...",
    translation: "1. Bu beldeye yemin ederim... 20. Onların üzerine kapatılmış bir ateş vardır.",
    isDefaultMemorized: false },

  { id: 91, nameTr: "Şems Suresi", nameAr: "الشمس", order: 91, ayahCount: 15, juz: 30, pageNo: 595, category: "kisa", isLong: false,
    arabicFull: "وَالشَّمْسِ وَضُحَاهَا ﴿١﴾ وَالْقَمَرِ إِذَا تَلَاهَا ﴿٢﴾ وَالنَّهَارِ إِذَا جَلَّاهَا ﴿٣﴾ وَاللَّيْلِ إِذَا يَغْشَاهَا ﴿٤﴾ وَالسَّمَاءِ وَمَا بَنَاهَا ﴿٥﴾ وَالْأَرْضِ وَمَا طَحَاهَا ﴿٦﴾ وَنَفْسٍ وَمَا سَوَّاهَا ﴿٧﴾ فَأَلْهَمَهَا فُجُورَهَا وَتَقْوَاهَا ﴿٨﴾ قَدْ أَفْلَحَ مَنْ زَكَّاهَا ﴿٩﴾ وَقَدْ خَابَ مَنْ دَسَّاهَا ﴿١٠﴾ كَذَّبَتْ ثَمُودُ بِطَغْوَاهَا ﴿١١﴾ إِذِ انْبَعَثَ أَشْقَاهَا ﴿١٢﴾ فَقَالَ لَهُمْ رَسُولُ اللَّهِ نَاقَةَ اللَّهِ وَسُقْيَاهَا ﴿١٣﴾ فَكَذَّبُوهُ فَعَقَرُوهَا فَدَمْدَمَ عَلَيْهِمْ رَبُّهُمْ بِذَنْبِهِمْ فَسَوَّاهَا ﴿١٤﴾ وَلَا يَخَافُ عُقْبَاهَا ﴿١٥﴾",
    transliteration: "Veşşemsi...",
    translation: "1. Güneşe ve onun aydınlığına andolsun... 15. Allah bu işin sonundan korkmaz.",
    isDefaultMemorized: false },

  { id: 92, nameTr: "Leyl Suresi", nameAr: "الليل", order: 92, ayahCount: 21, juz: 30, pageNo: 595, category: "kisa", isLong: false,
    arabicFull: "وَاللَّيْلِ إِذَا يَغْشَىٰ ﴿١﴾ وَالنَّهَارِ إِذَا تَجَلَّىٰ ﴿٢﴾ وَمَا خَلَقَ الذَّكَرَ وَالْأُنْثَىٰ ﴿٣﴾ إِنَّ سَعْيَكُمْ لَشَتَّىٰ ﴿٤﴾ فَأَمَّا مَنْ أَعْطَىٰ وَاتَّقَىٰ ﴿٥﴾ وَصَدَّقَ بِالْحُسْنَىٰ ﴿٦﴾ فَسَنُيَسِّرُهُ لِلْيُسْرَىٰ ﴿٧﴾ وَأَمَّا مَنْ بَخِلَ وَاسْتَغْنَىٰ ﴿٨﴾ وَكَذَّبَ بِالْحُسْنَىٰ ﴿٩﴾ فَسَنُيَسِّرُهُ لِلْعُسْرَىٰ ﴿١٠﴾ وَمَا يُغْنِي عَنْهُ مَالُهُ إِذَا تَرَدَّىٰ ﴿١١﴾ إِنَّ عَلَيْنَا لَلْهُدَىٰ ﴿١٢﴾ وَإِنَّ لَنَا لَلْآخِرَةَ وَالْأُولَىٰ ﴿١٣﴾ فَأَنْذَرْتُكُمْ نَارًا تَلَظَّىٰ ﴿١٤﴾ لَا يَصْلَاهَا إِلَّا الْأَشْقَى ﴿١٥﴾ الَّذِي كَذَّبَ وَتَوَلَّىٰ ﴿١٦﴾ وَسَيُجَنَّبُهَا الْأَتْقَى ﴿١٧﴾ الَّذِي يُؤْتِي مَالَهُ يَتَزَكَّىٰ ﴿١٨﴾ وَمَا لِأَحَدٍ عِنْدَهُ مِنْ نِعْمَةٍ تُجْزَىٰ ﴿١٩﴾ إِلَّا ابْتِغَاءَ وَجْهِ رَبِّهِ الْأَعْلَىٰ ﴿٢٠﴾ وَلَسَوْفَ يَرْضَىٰ ﴿٢١﴾",
    transliteration: "Velleyli...",
    translation: "1. Bürüdüğü zaman geceye andolsun... 21. Ve o elbette razı olacaktır.",
    isDefaultMemorized: false },

  { id: 93, nameTr: "Duhâ Suresi", nameAr: "الضحى", order: 93, ayahCount: 11, juz: 30, pageNo: 596, category: "kisa", isLong: false,
    arabicFull: "وَالضُّحَىٰ ﴿١﴾ وَاللَّيْلِ إِذَا سَجَىٰ ﴿٢﴾ مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ ﴿٣﴾ وَلَلْآخِرَةُ خَيْرٌ لَكَ مِنَ الْأُولَىٰ ﴿٤﴾ وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ ﴿٥﴾ أَلَمْ يَجِدْكَ يَتِيمًا فَآوَىٰ ﴿٦﴾ وَوَجَدَكَ ضَالًّا فَهَدَىٰ ﴿٧﴾ وَوَجَدَكَ عَائِلًا فَأَغْنَىٰ ﴿٨﴾ فَأَمَّا الْيَتِيمَ فَلَا تَقْهَرْ ﴿٩﴾ وَأَمَّا السَّائِلَ فَلَا تَنْهَرْ ﴿١٠﴾ وَأَمَّا بِنِعْمَةِ رَبِّكَ فَحَدِّثْ ﴿١١﴾",
    transliteration: "Vedduhâ. Velleyli izâ secâ. Mâ vedde'ake rabbüke vemâ kalâ. Ve lel-âhıratu hayrul leke minel ûlâ. Ve lesevfe yu'tîke rabbüke feterdâ...",
    translation: "1. Kuşluk vaktine andolsun, 2. Sükûna erdiği zaman geceye andolsun ki, 3. Rabbin seni terk etmedi ve sana darılmadı. 4. Şüphesiz ahiret senin için dünyadan daha hayırlıdır. 5. Rabbin sana verecek ve sen razı olacaksın. 6. O seni yetim bulup barındırmadı mı? 7. Seni yolunu kaybetmiş bulup doğru yola iletmedi mi? 8. Seni ihtiyaç içinde bulup zengin etmedi mi? 9. Öyleyse sakın yetimi ezme! 10. El açıp isteyeni sakın azarlama! 11. Ve Rabbinin nimetini minnetle an!",
    isDefaultMemorized: true },

  { id: 94, nameTr: "İnşirâh Suresi", nameAr: "الشرح", order: 94, ayahCount: 8, juz: 30, pageNo: 596, category: "kisa", isLong: false,
    arabicFull: "أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ ﴿١﴾ وَوَضَعْنَا عَنْكَ وِزْرَكَ ﴿٢﴾ الَّذِي أَنْقَضَ ظَهْرَكَ ﴿٣﴾ وَرَفَعْنَا لَكَ ذِكْرَكَ ﴿٤﴾ فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ﴿٥﴾ إِنَّ مَعَ الْعُسْرِ يُسْرًا ﴿٦﴾ فَإِذَا فَرَغْتَ فَانْصَبْ ﴿٧﴾ وَإِلَىٰ رَبِّكَ فَارْغَبْ ﴿٨﴾",
    transliteration: "Elem neşrah leke sadrak. Ve vada'nâ 'anke vizrak. Ellezî enkada zahrak. Ve refa'nâ leke zikrak. Fe-inne me'al 'usri yusrâ. İnne me'al 'usri yusrâ. Fe-izâ ferağte fensab. Ve ilâ rabbike ferğab.",
    translation: "1. Senin göğsünü açıp genişletmedik mi? 2. Belini büken yükünü üzerinden kaldırmadık mı? 3. Ki o yük belini bükmüştü. 4. Senin şanını yüceltmedik mi? 5. Şüphesiz zorlukla beraber bir kolaylık vardır. 6. Gerçekten zorlukla beraber bir kolaylık vardır. 7. Öyleyse bir işi bitirince hemen diğerine koyul, 8. Ve yalnız Rabbine yönel!",
    isDefaultMemorized: true },

  { id: 95, nameTr: "Tîn Suresi", nameAr: "التين", order: 95, ayahCount: 8, juz: 30, pageNo: 597, category: "kisa", isLong: false,
    arabicFull: "وَالتِّينِ وَالزَّيْتُونِ ﴿١﴾ وَطُورِ سِينِينَ ﴿٢﴾ وَهَٰذَا الْبَلَدِ الْأَمِينِ ﴿٣﴾ لَقَدْ خَلَقْنَا الْإِنْسَانَ فِي أَحْسَنِ تَقْوِيمٍ ﴿٤﴾ ثُمَّ رَدَدْنَاهُ أَسْفَلَ سَافِلِينَ ﴿٥﴾ إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ فَلَهُمْ أَجْرٌ غَيْرُ مَمْنُونٍ ﴿٦﴾ فَمَا يُكَذِّبُكَ بَعْدُ بِالدِّينِ ﴿٧﴾ أَلَيْسَ اللَّهُ بِأَحْكَمِ الْحَاكِمِينَ ﴿٨﴾",
    transliteration: "Vettîni vezzeytûni...",
    translation: "1. Tîn'e ve zeytuna andolsun... 8. Allah hakimlerin en hakimi değil midir?",
    isDefaultMemorized: false },

  { id: 96, nameTr: "Alak Suresi", nameAr: "العلق", order: 96, ayahCount: 19, juz: 30, pageNo: 597, category: "kisa", isLong: false,
    arabicFull: "اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ ﴿١﴾ خَلَقَ الْإِنْسَانَ مِنْ عَلَقٍ ﴿٢﴾ اقْرَأْ وَرَبُّكَ الْأَكْرَمُ ﴿٣﴾ الَّذِي عَلَّمَ بِالْقَلَمِ ﴿٤﴾ عَلَّمَ الْإِنْسَانَ مَا لَمْ يَعْلَمْ ﴿٥﴾ كَلَّا إِنَّ الْإِنْسَانَ لَيَطْغَىٰ ﴿٦﴾ أَنْ رَآهُ اسْتَغْنَىٰ ﴿٧﴾ إِنَّ إِلَىٰ رَبِّكَ الرُّجْعَىٰ ﴿٨﴾ أَرَأَيْتَ الَّذِي يَنْهَىٰ ﴿٩﴾ عَبْدًا إِذَا صَلَّىٰ ﴿١٠﴾ أَرَأَيْتَ إِنْ كَانَ عَلَى الْهُدَىٰ ﴿١١﴾ أَوْ أَمَرَ بِالتَّقْوَىٰ ﴿١٢﴾ أَرَأَيْتَ إِنْ كَذَّبَ وَتَوَلَّىٰ ﴿١٣﴾ أَلَمْ يَعْلَمْ بِأَنَّ اللَّهَ يَرَىٰ ﴿١٤﴾ كَلَّا لَئِنْ لَمْ يَنْتَهِ لَنَسْفَعًا بِالنَّاصِيَةِ ﴿١٥﴾ نَاصِيَةٍ كَاذِبَةٍ خَاطِئَةٍ ﴿١٦﴾ فَلْيَدْعُ نَادِيَهُ ﴿١٧﴾ سَنَدْعُ الزَّبَانِيَةَ ﴿١٨﴾ كَلَّا لَا تُطِعْهُ وَاسْجُدْ وَاقْتَرِبْ ﴿١٩﴾",
    transliteration: "İkra' bismi rabbikellezî halak...",
    translation: "1. Yaratan Rabbinin adıyla oku! 2. O, insanı bir alaktan yarattı... 19. Hayır! Ona uyma; secde et ve yaklaş!",
    isDefaultMemorized: false },

  { id: 97, nameTr: "Kadr Suresi", nameAr: "القدر", order: 97, ayahCount: 5, juz: 30, pageNo: 598, category: "kisa", isLong: false,
    arabicFull: "إِنَّا أَنْزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ ﴿١﴾ وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ ﴿٢﴾ لَيْلَةُ الْقَدْرِ خَيْرٌ مِنْ أَلْفِ شَهْرٍ ﴿٣﴾ تَنَزَّلُ الْمَلَائِكَةُ وَالرُّوحُ فِيهَا بِإِذْنِ رَبِّهِمْ مِنْ كُلِّ أَمْرٍ ﴿٤﴾ سَلَامٌ هِيَ حَتَّىٰ مَطْلَعِ الْفَجْرِ ﴿٥﴾",
    transliteration: "İnnâ enzelnâhü fî leyletil kadr. Ve mâ edrâke mâ leyletül kadr. Leyletül kadri hayrum min elfi şehr. Tenezzelül melâiketü ver rûhu fîhâ bi-izni rabbihim min külli emr. Selâmün hiye hattâ matla'il fecr.",
    translation: "1. Şüphesiz biz onu Kadir Gecesi'nde indirdik. 2. Kadir Gecesi'nin ne olduğunu sen bilir misin? 3. Kadir Gecesi bin aydan daha hayırlıdır. 4. Melekler ve Ruh o gecede Rablerinin izniyle her iş için iner de iner. 5. O gece tan yeri ağarana kadar bir esenliktir.",
    isDefaultMemorized: true },

  { id: 98, nameTr: "Beyyine Suresi", nameAr: "البينة", order: 98, ayahCount: 8, juz: 30, pageNo: 598, category: "kisa", isLong: false,
    arabicFull: "لَمْ يَكُنِ الَّذِينَ كَفَرُوا مِنْ أَهْلِ الْكِتَابِ وَالْمُشْرِكِينَ مُنْفَكِّينَ حَتَّىٰ تَأْتِيَهُمُ الْبَيِّنَةُ ﴿١﴾ رَسُولٌ مِنَ اللَّهِ يَتْلُو صُحُفًا مُطَهَّرَةً ﴿٢﴾ فِيهِ كُتُبٌ قَيِّمَةٌ ﴿٣﴾ وَمَا تَفَرَّقَ الَّذِينَ أُوتُوا الْكِتَابَ إِلَّا مِنْ بَعْدِ مَا جَاءَتْهُمُ الْبَيِّنَةُ ﴿٤﴾ وَمَا أُمِرُوا إِلَّا لِيَعْبُدُوا اللَّهَ مُخْلِصِينَ لَهُ الدِّينَ حُنَفَاءَ وَيُقِيمُوا الصَّلَاةَ وَيُؤْتُوا الزَّكَاةَ ۚ وَذَٰلِكَ دِينُ الْقَيِّمَةِ ﴿٥﴾ إِنَّ الَّذِينَ كَفَرُوا مِنْ أَهْلِ الْكِتَابِ وَالْمُشْرِكِينَ فِي نَارِ جَهَنَّمَ خَالِدِينَ فِيهَا ۚ أُولَٰئِكَ هُمْ شَرُّ الْبَرِيَّةِ ﴿٦﴾ إِنَّ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ أُولَٰئِكَ هُمْ خَيْرُ الْبَرِيَّةِ ﴿٧﴾ جَزَاؤُهُمْ عِنْدَ رَبِّهِمْ جَنَّاتُ عَدْنٍ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ خَالِدِينَ فِيهَا أَبَدًا ۖ رَضِيَ اللَّهُ عَنْهُمْ وَرَضُوا عَنْهُ ۚ ذَٰلِكَ لِمَنْ خَشِيَ رَبَّهُ ﴿٨﴾",
    transliteration: "Lem yekunillezîne keferû...",
    translation: "1. Kitap ehlinden ve müşriklerden inkar edenler... 8. İşte bu, Rabbinden korkan kimseden tarafadır.",
    isDefaultMemorized: false },

  { id: 99, nameTr: "Zilzâl Suresi", nameAr: "الزلزلة", order: 99, ayahCount: 8, juz: 30, pageNo: 599, category: "kisa", isLong: false,
    arabicFull: "إِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا ﴿١﴾ وَأَخْرَجَتِ الْأَرْضُ أَثْقَالَهَا ﴿٢﴾ وَقَالَ الْإِنْسَانُ مَا لَهَا ﴿٣﴾ يَوْمَئِذٍ تُحَدِّثُ أَخْبَارَهَا ﴿٤﴾ بِأَنَّ رَبَّكَ أَوْحَىٰ لَهَا ﴿٥﴾ يَوْمَئِذٍ يَصْدُرُ النَّاسُ أَشْتَاتًا لِيُرَوْا أَعْمَالَهُمْ ﴿٦﴾ فَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ ﴿٧﴾ وَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُ ﴿٨﴾",
    transliteration: "İzâ zülziletil ardu zilzâlehâ. Ve ahrecetil ardu eskâlehâ. Ve kâlel insânü mâ lehâ. Yevme-izin tühaddisü ahbârahâ. Bi-enne rabbeke evhâ lehâ. Yevme-iziy yasdurün nâsü eştâtel liyürev a'mâlehüm. Femey ya'mel miskâle zerretin hayray yerah. Ve mey ya'mel miskâle zerretin şerray yerah.",
    translation: "1. Yer o şiddetli sarsıntısıyla sarsıldığı, 2. Yer ağırlıklarını dışarı çıkardığı, 3. Ve insan 'Ne oluyor buna?' dediği zaman; 4. İşte o gün yer, haberlerini anlatır. 5. Çünkü Rabbin ona vahyetmiştir. 6. O gün insanlar amellerini görmek için bölük bölük çıkarlar. 7. Kim zerre miktarı hayır işlemişse onu görür. 8. Kim de zerre miktarı şer işlemişse onu görür.",
    isDefaultMemorized: true },

  { id: 100, nameTr: "Âdiyât Suresi", nameAr: "العاديات", order: 100, ayahCount: 11, juz: 30, pageNo: 599, category: "kisa", isLong: false,
    arabicFull: "وَالْعَادِيَاتِ ضَبْحًا ﴿١﴾ فَالْمُورِيَاتِ قَدْحًا ﴿٢﴾ فَالْمُغِيرَاتِ صُبْحًا ﴿٣﴾ فَأَثَرْنَ بِهِ نَقْعًا ﴿٤﴾ فَوَسَطْنَ بِهِ جَمْعًا ﴿٥﴾ إِنَّ الْإِنْسَانَ لِرَبِّهِ لَكَنُودٌ ﴿٦﴾ وَإِنَّهُ عَلَىٰ ذَٰلِكَ لَشَهِيدٌ ﴿٧﴾ وَإِنَّهُ لِحُبِّ الْخَيْرِ لَشَدِيدٌ ﴿٨﴾ أَفَلَا يَعْلَمُ إِذَا بُعْثِرَ مَا فِي الْقُبُورِ ﴿٩﴾ وَحُصِّلَ مَا فِي الصُّدُورِ ﴿١٠﴾ إِنَّ رَبَّهُمْ بِهِمْ يَوْمَئِذٍ لَخَبِيرٌ ﴿١١﴾",
    transliteration: "Vel 'âdiyâti dabhâ...",
    translation: "1. Soluk soluğa koşan atlara... 11. Şüphesiz Rabberi o gün onlardan hakkıyla haberdardır.",
    isDefaultMemorized: false },

  { id: 101, nameTr: "Kâri'a Suresi", nameAr: "القارعة", order: 101, ayahCount: 11, juz: 30, pageNo: 600, category: "kisa", isLong: false,
    arabicFull: "الْقَارِعَةُ ﴿١﴾ مَا الْقَارِعَةُ ﴿٢﴾ وَمَا أَدْرَاكَ مَا الْقَارِعَةُ ﴿٣﴾ يَوْمَ يَكُونُ النَّاسُ كَالْفَرَاشِ الْمَبْثُوثِ ﴿٤﴾ وَتَكُونُ الْجِبَالُ كَالْعِهْنِ الْمَنْفُوشِ ﴿٥﴾ فَأَمَّا مَنْ ثَقُلَتْ مَوَازِينُهُ ﴿٦﴾ فَهُوَ فِي عِيشَةٍ رَاضِيَةٍ ﴿٧﴾ وَأَمَّا مَنْ خَفَّتْ مَوَازِينُهُ ﴿٨﴾ فَأُمُّهُ هَاوِيَةٌ ﴿٩﴾ وَمَا أَدْرَاكَ مَا هِيَهْ ﴿١٠﴾ نَارٌ حَامِيَةٌ ﴿١١﴾",
    transliteration: "El kâri'ah...",
    translation: "1. O kapıyı çalacak olan dehşet!... 11. O kızgın bir ateştir!",
    isDefaultMemorized: false },

  { id: 102, nameTr: "Tekâsür Suresi", nameAr: "التكاثر", order: 102, ayahCount: 8, juz: 30, pageNo: 600, category: "kisa", isLong: false,
    arabicFull: "أَلْهَاكُمُ التَّكَاثُرُ ﴿١﴾ حَتَّىٰ زُرْتُمُ الْمَقَابِرَ ﴿٢﴾ كَلَّا سَوْفَ تَعْلَمُونَ ﴿٣﴾ ثُمَّ كَلَّا سَوْفَ تَعْلَمُونَ ﴿٤﴾ كَلَّا لَوْ تَعْلَمُونَ عِلْمَ الْيَقِينِ ﴿٥﴾ لَتَرَوُنَّ الْجَحِيمَ ﴿٦﴾ ثُمَّ لَتَرَوُنَّهَا عَيْنَ الْيَقِينِ ﴿٧﴾ ثُمَّ لَتُسْأَلُنَّ يَوْمَئِذٍ عَنِ النَّعِيمِ ﴿٨﴾",
    transliteration: "Elhâkümüt tekâsür. Hattâ zürtümül mekâbir. Kellâ sevfe ta'lemûn. Sümme kellâ sevfe ta'lemûn. Kellâ lev ta'lemûne 'ılmel yakîn. Leteravünnel cehîm. Sümme leteravünnehâ 'aynel yakîn. Sümme letüs'elünne yevme-izin 'anin ne'îm.",
    translation: "1. Çoklukla övünmek sizi kabirlere varıncaya kadar oyaladı. 2. Hayır! Yakında bileceksiniz. 3. Yine hayır! Yakında bileceksiniz. 4. Hayır! Kesin bir bilgiyle bileseydiniz... 5. Şüphesiz o cehennemi görürdünüz. 6. Sonra onu gözünüzle görür gibi göreceksiniz. 7. Sonra o gün verilen nimetlerden sorgulanacaksınız.",
    isDefaultMemorized: true },

  { id: 103, nameTr: "Asr Suresi", nameAr: "العصر", order: 103, ayahCount: 3, juz: 30, pageNo: 601, category: "kisa", isLong: false,
    arabicFull: "وَالْعَصْرِ ﴿١﴾ إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ ﴿٢﴾ إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ ﴿٣﴾",
    transliteration: "Vel 'asr. İnnel insâne lefî husr. İllellezîne âmenû ve 'amilus sâlihâti ve tevâsav bil hakkı ve tevâsav bis sabr.",
    translation: "1. Zamana (asra) andolsun ki, 2. İnsan gerçekten ziyan içindedir. 3. Ancak iman edip salih ameller işleyenler, birbirlerine hakkı tavsiye edenler ve sabrı tavsiye edenler müstesnadır.",
    isDefaultMemorized: true },

  { id: 104, nameTr: "Hümeze Suresi", nameAr: "الهمزة", order: 104, ayahCount: 9, juz: 30, pageNo: 601, category: "kisa", isLong: false,
    arabicFull: "وَيْلٌ لِكُلِّ هُمَزَةٍ لُمَزَةٍ ﴿١﴾ الَّذِي جَمَعَ مَالًا وَعَدَّدَهُ ﴿٢﴾ يَحْسَبُ أَنَّ مَالَهُ أَخْلَدَهُ ﴿٣﴾ كَلَّا ۖ لَيُنْبَذَنَّ فِي الْحُطَمَةِ ﴿٤﴾ وَمَا أَدْرَاكَ مَا الْحُطَمَةُ ﴿٥﴾ نَارُ اللَّهِ الْمُوقَدَةُ ﴿٦﴾ الَّتِي تَطَّلِعُ عَلَى الْأَفْئِدَةِ ﴿٧﴾ إِنَّهَا عَلَيْهِمْ مُؤْصَدَةٌ ﴿٨﴾ فِي عَمَدٍ مُمَدَّدَةٍ ﴿٩﴾",
    transliteration: "Veylül likulli hümezetil lümezeh...",
    translation: "1. İnsanları arkadan çekiştirmeyi adet edinen herkesin vay haline!... 9. Uzatılmış sütunlar içinde!",
    isDefaultMemorized: true },

  { id: 105, nameTr: "Fîl Suresi", nameAr: "الفيل", order: 105, ayahCount: 5, juz: 30, pageNo: 601, category: "kisa", isLong: false,
    arabicFull: "أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ ﴿١﴾ أَلَمْ يَجْعَلْ كَيْدَهُمْ فِي تَضْلِيلٍ ﴿٢﴾ وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ ﴿٣﴾ تَرْمِيهِمْ بِحِجَارَةٍ مِنْ سِجِّيلٍ ﴿٤﴾ فَجَعَلَهُمْ كَعَصْفٍ مَأْكُولٍ ﴿٥﴾",
    transliteration: "Elem tera keyfe fe'ale rabbüke bi-ashâbil fîl. Elem yec'al keydehüm fî tadlîl. Ve ersele 'aleyhim tayran ebâbîl. Termîhim bihıcâretim min siccîl. Fece'alehüm ke'asfim me'kûl.",
    translation: "1. Rabbinin fil sahiplerine ne yaptığını görmedin mi? 2. Onların tuzaklarını boşa çıkarmadı mı? 3. Üzerlerine sürü sürü kuşlar gönderdi. 4. Onlara pişirilmiş çamurdan taşlar atıyorlardı. 5. Böylece onları yenmiş ekin yaprağı gibi yaptı.",
    isDefaultMemorized: true },

  { id: 106, nameTr: "Kureyş Suresi", nameAr: "قريش", order: 106, ayahCount: 4, juz: 30, pageNo: 602, category: "kisa", isLong: false,
    arabicFull: "لإِيلَافِ قُرَيْشٍ ﴿١﴾ إِيلَافِهِمْ رِحْلَةَ الشِّتَاءِ وَالصَّيْفِ ﴿٢﴾ فَلْيَعْبُدُوا رَبَّ هَٰذَا الْبَيْتِ ﴿٣﴾ الَّذِي أَطْعَمَهُمْ مِنْ جُوعٍ وَآمَنَهُمْ مِنْ خَوْفٍ ﴿٤﴾",
    transliteration: "Li-îlâfi kurayş. Îlâfihim rihleteş şitâ-i vessayf. Felya'büdû rabbe hâzel beyt. Ellezî et'amehüm min cû'ıv ve âmenehüm min havf.",
    translation: "1. Kureyş'i kolaylaştırıp alıştırdığı için; 2. Kış ve yaz yolculuğuna alıştırdığı için; 3. Artık bu evin Rabbine kulluk etsinler. 4. O ki, onları açlıktan doyurmuş ve korkudan güvene kavuşturmuştur.",
    isDefaultMemorized: true },

  { id: 107, nameTr: "Mâ'ûn Suresi", nameAr: "الماعون", order: 107, ayahCount: 7, juz: 30, pageNo: 602, category: "kisa", isLong: false,
    arabicFull: "أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ ﴿١﴾ فَذَٰلِكَ الَّذِي يَدُعُّ الْيَتِيمَ ﴿٢﴾ وَلَا يَحُضُّ عَلَىٰ طَعَامِ الْمِسْكِينِ ﴿٣﴾ فَوَيْلٌ لِلْمُصَلِّينَ ﴿٤﴾ الَّذِينَ هُمْ عَنْ صَلَاتِهِمْ سَاهُونَ ﴿٥﴾ الَّذِينَ هُمْ يُرَاءُونَ ﴿٦﴾ وَيَمْنَعُونَ الْمَاعُونَ ﴿٧﴾",
    transliteration: "Era-eytellezî yukazzibubiddîn. Fezâlikellezî yedu''ul yetîm. Ve lâ yahuddu 'alâ ta'âmil miskîn. Feveylül lil musallîn. Ellezîne hüm 'an salâtihim sâhûn. Ellezîne hüm yurâ-ûn. Ve yemne'ûnel mâ'ûn.",
    translation: "1. Dini yalanlayanı gördün mü? 2. İşte yetimi itip kakan odur. 3. Yoksulu doyurmaya teşvik etmez. 4. Yazıklar olsun o namaz kılanlara ki, 5. Onlar namazlarından gafildirler. 6. Onlar gösteriş yaparlar. 7. En küçük bir yardıma bile engel olurlar.",
    isDefaultMemorized: true },

  { id: 108, nameTr: "Kevser Suresi", nameAr: "الكوثر", order: 108, ayahCount: 3, juz: 30, pageNo: 602, category: "kisa", isLong: false,
    arabicFull: "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ ﴿١﴾ فَصَلِّ لِرَبِّكَ وَانْحَرْ ﴿٢﴾ إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ ﴿٣﴾",
    transliteration: "İnnâ a'taynâkel kevser. Fasalli lirabbike venhar. İnne şâni'eke hüvel ebter.",
    translation: "1. Şüphesiz biz sana Kevser'i verdik. 2. Öyleyse Rabbin için namaz kıl ve kurban kes. 3. Doğrusu sana kin besleyendir soyu kesik olan!",
    isDefaultMemorized: true },

  { id: 109, nameTr: "Kâfirûn Suresi", nameAr: "الكافرون", order: 109, ayahCount: 6, juz: 30, pageNo: 603, category: "kisa", isLong: false,
    arabicFull: "قُلْ يَا أَيُّهَا الْكَافِرُونَ ﴿١﴾ لَا أَعْبُدُ مَا تَعْبُدُونَ ﴿٢﴾ وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ ﴿٣﴾ وَلَا أَنَا عَابِدٌ مَا عَبَدْتُمْ ﴿٤﴾ وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ ﴿٥﴾ لَكُمْ دِينُكُمْ وَلِيَ دِينِ ﴿٦﴾",
    transliteration: "Kul yâ eyyühel kâfirûn. Lâ a'büdü mâ ta'büdûn. Ve lâ entüm 'âbidûne mâ a'büd. Ve lâ ene 'âbidüm mâ 'abedtüm. Ve lâ entüm 'âbidûne mâ a mebüd. Leküm dînüküm veliye dîn.",
    translation: "1. De ki: Ey kafirler! 2. Ben sizin taptıklarınıza tapmam. 3. Siz de benim taptığıma tapacak değilsiniz. 4. Ben sizin taptıklarınıza tapacak değilim. 5. Siz de benim taptığıma tapacak değilsiniz. 6. Sizin dininiz size, benim dinim banadır.",
    isDefaultMemorized: true },

  { id: 110, nameTr: "Nasr Suresi", nameAr: "النصر", order: 110, ayahCount: 3, juz: 30, pageNo: 603, category: "kisa", isLong: false,
    arabicFull: "إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ ﴿١﴾ وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا ﴿٢﴾ فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ ۚ إِنَّهُ كَانَ تَوَّابًا ﴿٣﴾",
    transliteration: "İzâ câ-e nasrullâhi velfeth. Ve re-eyten nâse yedhulûne fî dînillâhi efvâcâ. Fesebbih bihamdi rabbike vestagfirh, innehû kâne tevvâbâ.",
    translation: "1. Allah'ın yardımı ve fetih geldiği zaman, 2. Ve insanların kitleler halinde Allah'ın dinine girdiklerini gördüğün zaman; 3. Hemen Rabbini hamd ile tesbih et ve O'ndan bağışlanma dile. Şüphesiz O, tövbeleri çokça kabul edendir.",
    isDefaultMemorized: true },

  { id: 111, nameTr: "Tebbet Suresi", nameAr: "المسد", order: 111, ayahCount: 5, juz: 30, pageNo: 603, category: "kisa", isLong: false,
    arabicFull: "تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ ﴿١﴾ مَا أَغْنَىٰ عَنْهُ مَالُهُ وَمَا كَسَبَ ﴿٢﴾ سَيَصْلَىٰ نَارًا ذَاتَ لَهَبٍ ﴿٣﴾ وَامْرَأَتُهُ حَمَّالَةَ الْحَطَبِ ﴿٤﴾ فِي جِيدِهَا حَبْلٌ مِنْ مَسَدٍ ﴿٥﴾",
    transliteration: "Tebbet yedâ ebî lehebiv vetebb. Mâ eğnâ 'anhü mâlühû vemâ keseb. Seyaslâ nâran zâte leheb. Vemra-etühû hammâletel hatab. Fî cîdihâ hablüm mim mesed.",
    translation: "1. Ebu Leheb'in iki eli kurusun! Kurudu da. 2. Malı ve kazandığı şeyler ona fayda vermedi. 3. O, alevli bir ateşe girecek. 4. Odun taşıyıcı olarak karısı da. 5. Boynunda hurma lifinden bükülmüş bir ip olduğu halde!",
    isDefaultMemorized: true },

  { id: 112, nameTr: "İhlâs Suresi", nameAr: "الإخلاص", order: 112, ayahCount: 4, juz: 30, pageNo: 604, category: "kisa", isLong: false,
    arabicFull: "قُلْ هُوَ اللَّهُ أَحَدٌ ﴿١﴾ اللَّهُ الصَّمَدُ ﴿٢﴾ لَمْ يَلِدْ وَلَمْ يُولَدْ ﴿٣﴾ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ ﴿٤﴾",
    transliteration: "Kul hüvellâhü ehad. Allâhüs samed. Lem yelid ve lem yûled. Ve lem yekül lehû küfüven ehad.",
    translation: "1. De ki: O Allah tektir. 2. Allah Samed'dir (her şey O'na muhtaçtır, O hiçbir şeye muhtaç değildir). 3. O doğurmamış ve doğurulmamıştır. 4. Hiçbir şey O'nun dengi değildir.",
    isDefaultMemorized: true },

  { id: 113, nameTr: "Felak Suresi", nameAr: "الفلق", order: 113, ayahCount: 5, juz: 30, pageNo: 604, category: "kisa", isLong: false,
    arabicFull: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ﴿١﴾ مِنْ شَرِّ مَا خَلَقَ ﴿٢﴾ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ ﴿٣﴾ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ﴿٤﴾ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ ﴿٥﴾",
    transliteration: "Kul e'ûzü birabbil felak. Min şerri mâ halak. Ve min şerri ğâsikın izâ vekab. Ve min şerrin neffâsâti fil 'ukad. Ve min şerri hâsidin izâ hased.",
    translation: "1. De ki: Sabahın Rabbine sığınırım, 2. Yarattığı şeylerin şerrinden, 3. Karanlığı çöktüğü zaman gecenin şerrinden, 4. Düğümlere üfleyen büyücülerin şerrinden, 5. Ve haset ettiği zaman hasetçinin şerrinden!",
    isDefaultMemorized: true },

  { id: 114, nameTr: "Nâs Suresi", nameAr: "الناس", order: 114, ayahCount: 6, juz: 30, pageNo: 604, category: "kisa", isLong: false,
    arabicFull: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ ﴿١﴾ مَلِكِ النَّاسِ ﴿٢﴾ إِلَٰهِ النَّاسِ ﴿٣﴾ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ﴿٤﴾ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ﴿٥﴾ مِنَ الْجِنَّةِ وَالنَّاسِ ﴿٦﴾",
    transliteration: "Kul e'ûzü birabbin nâs. Melikin nâs. İlâhin nâs. Min şerril vesvâsil hannâs. Ellezî yüvesvisü fî sudûrin nâs. Minel cinneti vennâs.",
    translation: "1. De ki: İnsanların Rabbine sığınırım, 2. İnsanların padişahına, 3. İnsanların ilahına, 4. İnsanların kalplerine vesvese veren, sinsice kaçan vesvesecinin şerrinden, 5. Ki o insanların göğüslerine vesvese verir, 6. Gerek cinlerden gerek insanlardan olan vesvesecinin şerrinden!",
    isDefaultMemorized: true }
];

const PRAYER_GROUPS = [
  { id: 'sabah', name: 'Sabah Namazı', icon: '🌅', items: [
    { id: 'sabah_sunnet', name: 'Sabah Sünneti', desc: '2 Rekat (Kâfirûn & İhlâs Sünneti)' },
    { id: 'sabah_farz', name: 'Sabah Farzı', desc: '2 Rekat (Tıvâl-ı Mufassal / Uzun Pasaj)' }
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
    { id: 'aksam_farz', name: 'Akşam Farzı', desc: 'İlk 2 Rekat (Kısâr-ı Mufassal Kısa Sureler)' },
    { id: 'aksam_sunnet', name: 'Akşam Sünneti', desc: '2 Rekat (Kâfirûn & İhlâs Sünneti)' }
  ]},
  { id: 'yatsi', name: 'Yatsı & Vitir', icon: '🌙', items: [
    { id: 'yatsi_sunnet', name: 'Yatsı İlk Sünneti', desc: 'İlk 2 Rekatta Kıraat' },
    { id: 'yatsi_farz', name: 'Yatsı Farzı', desc: 'İlk 2 Rekatta Kıraat' },
    { id: 'yatsi_son_sunnet', name: 'Yatsı Son Sünneti', desc: '2 Rekat Kıraat' },
    { id: 'vitir', name: 'Vitir Vacib', desc: '3 Rekat Kıraat + 3. Rekatta Kunut Duaları' }
  ]},
  { id: 'nafile', name: 'Nafile & Teheccüd', icon: '🕌', items: [
    { id: 'nafile', name: 'Teheccüd / Nafile', desc: '2 Rekat Kıraat' }
  ]}
];
