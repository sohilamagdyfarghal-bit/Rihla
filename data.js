/* نصوص الأحاديث من متن الأربعين النووية (نسخة sunnah.com)
   الشروح، والترجمة الإنجليزية، وكلمات «من / إلى»: صياغة تحريرية — يُرجى مراجعتها مع أهل العلم قبل النشر */
const HADITHS = [
 {
  "n": 1,
  "ar": {
   "title": "النية",
   "from": "التشتت",
   "to": "الإخلاص",
   "text": "عَنْ أَمِيرِ الْمُؤْمِنِينَ أَبِي حَفْصٍ عُمَرَ بْنِ الْخَطَّابِ رَضِيَ اللهُ عَنْهُ قَالَ: سَمِعْتُ رَسُولَ اللَّهِ ﷺ يَقُولُ: «إنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى، فَمَنْ كَانَتْ هِجْرَتُهُ إلَى اللَّهِ وَرَسُولِهِ فَهِجْرَتُهُ إلَى اللَّهِ وَرَسُولِهِ، وَمَنْ كَانَتْ هِجْرَتُهُ لِدُنْيَا يُصِيبُهَا أَوْ امْرَأَةٍ يَنْكِحُهَا فَهِجْرَتُهُ إلَى مَا هَاجَرَ إلَيْهِ»",
   "source": "رواه البخاري ومسلم",
   "sharh": "قبول العمل وثوابه بحسب نية صاحبه؛ فمن قصد الله أُجر، ومن قصد الدنيا فليس له إلا ما قصد. ويدخل فيه كل عمل، حتى العادات كالأكل والنوم تصير عبادة بالنية الصالحة."
  },
  "en": {
   "title": "Intention",
   "from": "Distraction",
   "to": "Sincerity",
   "text": "On the authority of the Commander of the Believers, Abu Hafs ʿUmar ibn al-Khattab (may Allah be pleased with him), who said: I heard the Messenger of Allah ﷺ say: “Actions are only by intentions, and every person will have only what they intended. So whoever emigrated for Allah and His Messenger, their emigration is for Allah and His Messenger; and whoever emigrated for some worldly gain, or to marry a woman, their emigration is for what they emigrated for.”",
   "source": "Bukhari and Muslim",
   "sharh": "An action is accepted and rewarded according to the intention behind it: seek Allah and you are rewarded; seek the world and you get only what you sought. Even daily habits like eating and sleeping become worship with a good intention."
  }
 },
 {
  "n": 2,
  "ar": {
   "title": "حديث جبريل",
   "from": "الجهل",
   "to": "الفهم",
   "text": "عَنْ عُمَرَ رَضِيَ اللهُ عَنْهُ أَيْضًا قَالَ: «بَيْنَمَا نَحْنُ جُلُوسٌ عِنْدَ رَسُولِ اللَّهِ ﷺ ذَاتَ يَوْمٍ، إذْ طَلَعَ عَلَيْنَا رَجُلٌ شَدِيدُ بَيَاضِ الثِّيَابِ، شَدِيدُ سَوَادِ الشَّعْرِ، لَا يُرَى عَلَيْهِ أَثَرُ السَّفَرِ، وَلَا يَعْرِفُهُ مِنَّا أَحَدٌ. حَتَّى جَلَسَ إلَى النَّبِيِّ ﷺ. فَأَسْنَدَ رُكْبَتَيْهِ إلَى رُكْبَتَيْهِ، وَوَضَعَ كَفَّيْهِ عَلَى فَخِذَيْهِ، وَقَالَ: يَا مُحَمَّدُ أَخْبِرْنِي عَنْ الْإِسْلَامِ. فَقَالَ رَسُولُ اللَّهِ ﷺ الْإِسْلَامُ أَنْ تَشْهَدَ أَنْ لَا إلَهَ إلَّا اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، وَتُقِيمَ الصَّلَاةَ، وَتُؤْتِيَ الزَّكَاةَ، وَتَصُومَ رَمَضَانَ، وَتَحُجَّ الْبَيْتَ إنْ اسْتَطَعْت إلَيْهِ سَبِيلًا. قَالَ: صَدَقْت. فَعَجِبْنَا لَهُ يَسْأَلُهُ وَيُصَدِّقُهُ! قَالَ: فَأَخْبِرْنِي عَنْ الْإِيمَانِ. قَالَ: أَنْ تُؤْمِنَ بِاَللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ وَالْيَوْمِ الْآخِرِ، وَتُؤْمِنَ بِالْقَدَرِ خَيْرِهِ وَشَرِّهِ. قَالَ: صَدَقْت. قَالَ: فَأَخْبِرْنِي عَنْ الْإِحْسَانِ. قَالَ: أَنْ تَعْبُدَ اللَّهَ كَأَنَّك تَرَاهُ، فَإِنْ لَمْ تَكُنْ تَرَاهُ فَإِنَّهُ يَرَاك. قَالَ: فَأَخْبِرْنِي عَنْ السَّاعَةِ. قَالَ: مَا الْمَسْئُولُ عَنْهَا بِأَعْلَمَ مِنْ السَّائِلِ. قَالَ: فَأَخْبِرْنِي عَنْ أَمَارَاتِهَا؟ قَالَ: أَنْ تَلِدَ الْأَمَةُ رَبَّتَهَا، وَأَنْ تَرَى الْحُفَاةَ الْعُرَاةَ الْعَالَةَ رِعَاءَ الشَّاءِ يَتَطَاوَلُونَ فِي الْبُنْيَانِ. ثُمَّ انْطَلَقَ، فَلَبِثْتُ مَلِيًّا، ثُمَّ قَالَ: يَا عُمَرُ أَتَدْرِي مَنْ السَّائِلُ؟. قُلْتُ: اللَّهُ وَرَسُولُهُ أَعْلَمُ. قَالَ: فَإِنَّهُ جِبْرِيلُ أَتَاكُمْ يُعَلِّمُكُمْ دِينَكُمْ»",
   "source": "رواه مسلم",
   "sharh": "جاء جبريل في صورة رجل يسأل النبي ﷺ ليعلّم الصحابة دينهم: فالإسلام أعمال ظاهرة، والإيمان أركان في القلب، والإحسان أن تعبد الله كأنك تراه. وفيه ذكر بعض أمارات الساعة."
  },
  "en": {
   "title": "The Hadith of Jibril",
   "from": "Ignorance",
   "to": "Understanding",
   "text": "Also on the authority of ʿUmar (may Allah be pleased with him), who said: “One day, while we were sitting with the Messenger of Allah ﷺ, a man appeared before us whose clothes were extremely white and whose hair was extremely black. No signs of travel could be seen on him, and none of us knew him. He sat down facing the Prophet ﷺ, rested his knees against his knees, placed his palms on his thighs, and said: ‘O Muhammad, tell me about Islam.’ The Messenger of Allah ﷺ said: ‘Islam is to testify that there is no god but Allah and that Muhammad is the Messenger of Allah, to establish the prayer, to give the zakah, to fast Ramadan, and to make the pilgrimage to the House if you are able to.’ He said: ‘You have spoken truly.’ We were amazed that he asked him and then confirmed his answer. He said: ‘Tell me about faith (iman).’ He said: ‘It is to believe in Allah, His angels, His books, His messengers and the Last Day, and to believe in divine decree, its good and its bad.’ He said: ‘You have spoken truly. Tell me about excellence (ihsan).’ He said: ‘It is to worship Allah as though you see Him; for though you do not see Him, He surely sees you.’ He said: ‘Tell me about the Hour.’ He said: ‘The one asked about it knows no more than the one asking.’ He said: ‘Then tell me about its signs.’ He said: ‘That the slave woman gives birth to her mistress, and that you see barefoot, unclothed, destitute shepherds competing in constructing tall buildings.’ Then he left, and I waited a while. Then he said: ‘O ʿUmar, do you know who the questioner was?’ I said: ‘Allah and His Messenger know best.’ He said: ‘That was Jibril, who came to teach you your religion.’”",
   "source": "Muslim",
   "sharh": "Jibril came in the form of a man and questioned the Prophet ﷺ to teach the Companions their religion: Islam is outward practice, iman is belief in the heart, and ihsan is to worship Allah as though you see Him. It also mentions some signs of the Hour."
  }
 },
 {
  "n": 3,
  "ar": {
   "title": "أركان الإسلام",
   "from": "الحيرة",
   "to": "الأساس",
   "text": "عَنْ أَبِي عَبْدِ الرَّحْمَنِ عَبْدِ اللَّهِ بْنِ عُمَرَ بْنِ الْخَطَّابِ رَضِيَ اللَّهُ عَنْهُمَا قَالَ: سَمِعْت رَسُولَ اللَّهِ ﷺ يَقُولُ: «بُنِيَ الْإِسْلَامُ عَلَى خَمْسٍ: شَهَادَةِ أَنْ لَا إلَهَ إلَّا اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، وَإِقَامِ الصَّلَاةِ، وَإِيتَاءِ الزَّكَاةِ، وَحَجِّ الْبَيْتِ، وَصَوْمِ رَمَضَانَ»",
   "source": "رواه البخاري ومسلم",
   "sharh": "شبّه النبي ﷺ الإسلام ببناء قائم على خمسة أركان: الشهادتين، والصلاة، والزكاة، والحج، والصوم. فمن أقامها فقد أقام بناء دينه."
  },
  "en": {
   "title": "The Pillars of Islam",
   "from": "Confusion",
   "to": "Foundation",
   "text": "On the authority of Abu ʿAbd al-Rahman ʿAbdullah, son of ʿUmar ibn al-Khattab (may Allah be pleased with them both), who said: I heard the Messenger of Allah ﷺ say: “Islam is built upon five: testifying that there is no god but Allah and that Muhammad is the Messenger of Allah, establishing the prayer, giving the zakah, making the pilgrimage to the House, and fasting Ramadan.”",
   "source": "Bukhari and Muslim",
   "sharh": "The Prophet ﷺ likened Islam to a building resting on five pillars. Whoever upholds them has built the house of their faith."
  }
 },
 {
  "n": 4,
  "ar": {
   "title": "الخواتيم",
   "from": "الغرور",
   "to": "الخشية",
   "text": "عَنْ أَبِي عَبْدِ الرَّحْمَنِ عَبْدِ اللَّهِ بْنِ مَسْعُودٍ رَضِيَ اللهُ عَنْهُ قَالَ: حَدَّثَنَا رَسُولُ اللَّهِ ﷺ -وَهُوَ الصَّادِقُ الْمَصْدُوقُ-: «إنَّ أَحَدَكُمْ يُجْمَعُ خَلْقُهُ فِي بَطْنِ أُمِّهِ أَرْبَعِينَ يَوْمًا نُطْفَةً، ثُمَّ يَكُونُ عَلَقَةً مِثْلَ ذَلِكَ، ثُمَّ يَكُونُ مُضْغَةً مِثْلَ ذَلِكَ، ثُمَّ يُرْسَلُ إلَيْهِ الْمَلَكُ فَيَنْفُخُ فِيهِ الرُّوحَ، وَيُؤْمَرُ بِأَرْبَعِ كَلِمَاتٍ: بِكَتْبِ رِزْقِهِ، وَأَجَلِهِ، وَعَمَلِهِ، وَشَقِيٍّ أَمْ سَعِيدٍ؛ فَوَاَللَّهِ الَّذِي لَا إلَهَ غَيْرُهُ إنَّ أَحَدَكُمْ لَيَعْمَلُ بِعَمَلِ أَهْلِ الْجَنَّةِ حَتَّى مَا يَكُونُ بَيْنَهُ وَبَيْنَهَا إلَّا ذِرَاعٌ فَيَسْبِقُ عَلَيْهِ الْكِتَابُ فَيَعْمَلُ بِعَمَلِ أَهْلِ النَّارِ فَيَدْخُلُهَا. وَإِنَّ أَحَدَكُمْ لَيَعْمَلُ بِعَمَلِ أَهْلِ النَّارِ حَتَّى مَا يَكُونُ بَيْنَهُ وَبَيْنَهَا إلَّا ذِرَاعٌ فَيَسْبِقُ عَلَيْهِ الْكِتَابُ فَيَعْمَلُ بِعَمَلِ أَهْلِ الْجَنَّةِ فَيَدْخُلُهَا»",
   "source": "رواه البخاري ومسلم",
   "sharh": "يصف الحديث أطوار خلق الإنسان في بطن أمه، وكتابة رزقه وأجله وعمله. وفيه التحذير من الاغترار بالعمل، وأن العبرة بالخواتيم."
  },
  "en": {
   "title": "How It Ends",
   "from": "Self-deception",
   "to": "Humble awe",
   "text": "On the authority of Abu ʿAbd al-Rahman ʿAbdullah ibn Masʿud (may Allah be pleased with him), who said: The Messenger of Allah ﷺ, the truthful and the believed, told us: “The creation of each of you is gathered in his mother's womb for forty days as a drop, then he becomes a clot for a similar period, then a lump of flesh for a similar period. Then the angel is sent to him and breathes the soul into him, and he is commanded with four matters: to write down his provision, his lifespan, his deeds, and whether he will be wretched or happy. By Allah, other than Whom there is no god, one of you may do the deeds of the people of Paradise until there is only an arm's length between him and it, then what has been written overtakes him, so he does the deeds of the people of the Fire and enters it. And one of you may do the deeds of the people of the Fire until there is only an arm's length between him and it, then what has been written overtakes him, so he does the deeds of the people of Paradise and enters it.”",
   "source": "Bukhari and Muslim",
   "sharh": "The hadith describes the stages of human creation in the womb, and the writing of one's provision, lifespan and deeds. It warns against being deceived by one's own deeds, for what matters is how one ends."
  }
 },
 {
  "n": 5,
  "ar": {
   "title": "رد المحدثات",
   "from": "الابتداع",
   "to": "السنة",
   "text": "عَنْ أُمِّ الْمُؤْمِنِينَ أُمِّ عَبْدِ اللَّهِ عَائِشَةَ رَضِيَ اللَّهُ عَنْهَا، قَالَتْ: قَالَ: رَسُولُ اللَّهِ ﷺ «مَنْ أَحْدَثَ فِي أَمْرِنَا هَذَا مَا لَيْسَ مِنْهُ فَهُوَ رَدٌّ وَفِي رِوَايَةٍ لِمُسْلِمٍ: مَنْ عَمِلَ عَمَلًا لَيْسَ عَلَيْهِ أَمْرُنَا فَهُوَ رَدٌّ»",
   "source": "رواه البخاري ومسلم",
   "sharh": "كل عمل في الدين لم يشرعه الله ورسوله فهو مردود على صاحبه. قال العلماء: هذا الحديث ميزان للأعمال في ظاهرها، كما أن حديث النية ميزان لها في باطنها."
  },
  "en": {
   "title": "Rejecting Innovation",
   "from": "Innovation",
   "to": "The Sunnah",
   "text": "On the authority of the Mother of the Believers, Umm ʿAbdullah ʿAishah (may Allah be pleased with her), who said: The Messenger of Allah ﷺ said: “Whoever introduces into this matter of ours something that is not from it, it is rejected.” And in a narration of Muslim: “Whoever does a deed that is not in accordance with our matter, it is rejected.”",
   "source": "Bukhari and Muslim",
   "sharh": "Any act of worship not legislated by Allah and His Messenger is rejected. Scholars said this hadith weighs deeds outwardly, just as the hadith of intention weighs them inwardly."
  }
 },
 {
  "n": 6,
  "ar": {
   "title": "الحلال بيّن",
   "from": "الشبهات",
   "to": "قلب سليم",
   "text": "عَنْ أَبِي عَبْدِ اللَّهِ النُّعْمَانِ بْنِ بَشِيرٍ رَضِيَ اللَّهُ عَنْهُمَا، قَالَ: سَمِعْت رَسُولَ اللَّهِ ﷺ يَقُولُ: «إنَّ الْحَلَالَ بَيِّنٌ، وَإِنَّ الْحَرَامَ بَيِّنٌ، وَبَيْنَهُمَا أُمُورٌ مُشْتَبِهَاتٌ لَا يَعْلَمُهُنَّ كَثِيرٌ مِنْ النَّاسِ، فَمَنْ اتَّقَى الشُّبُهَاتِ فَقْد اسْتَبْرَأَ لِدِينِهِ وَعِرْضِهِ، وَمَنْ وَقَعَ فِي الشُّبُهَاتِ وَقَعَ فِي الْحَرَامِ، كَالرَّاعِي يَرْعَى حَوْلَ الْحِمَى يُوشِكُ أَنْ يَرْتَعَ فِيهِ، أَلَا وَإِنَّ لِكُلِّ مَلِكٍ حِمًى، أَلَا وَإِنَّ حِمَى اللَّهِ مَحَارِمُهُ، أَلَا وَإِنَّ فِي الْجَسَدِ مُضْغَةً إذَا صَلَحَتْ صَلَحَ الْجَسَدُ كُلُّهُ، وَإذَا فَسَدَتْ فَسَدَ الْجَسَدُ كُلُّهُ، أَلَا وَهِيَ الْقَلْبُ»",
   "source": "رواه البخاري ومسلم",
   "sharh": "الأمور ثلاثة: حلال بيّن، وحرام بيّن، وأمور مشتبهة يتركها الورِع ليحفظ دينه وعرضه. وصلاح الجسد كله بصلاح القلب."
  },
  "en": {
   "title": "The Lawful Is Clear",
   "from": "Doubtful matters",
   "to": "A sound heart",
   "text": "On the authority of Abu ʿAbdullah al-Nuʿman ibn Bashir (may Allah be pleased with them both), who said: I heard the Messenger of Allah ﷺ say: “The lawful is clear and the unlawful is clear, and between them are doubtful matters that many people do not know. Whoever guards against doubtful matters protects his religion and his honor, and whoever falls into doubtful matters falls into the unlawful, like a shepherd grazing around a sanctuary, about to graze within it. Indeed, every king has a sanctuary, and Allah's sanctuary is His prohibitions. Indeed, in the body there is a morsel of flesh: if it is sound, the whole body is sound, and if it is corrupt, the whole body is corrupt. Indeed, it is the heart.”",
   "source": "Bukhari and Muslim",
   "sharh": "Matters are of three kinds: clearly lawful, clearly unlawful, and doubtful matters that the cautious avoid to protect their religion and honor. The whole body is sound when the heart is sound."
  }
 },
 {
  "n": 7,
  "ar": {
   "title": "الدين النصيحة",
   "from": "الغش",
   "to": "الصدق",
   "text": "عَنْ أَبِي رُقَيَّةَ تَمِيمِ بْنِ أَوْسٍ الدَّارِيِّ رَضِيَ اللهُ عَنْهُ أَنَّ النَّبِيَّ ﷺ قَالَ: «الدِّينُ النَّصِيحَةُ.» قُلْنَا: لِمَنْ؟ قَالَ: «لِلَّهِ، وَلِكِتَابِهِ، وَلِرَسُولِهِ، وَلِأَئِمَّةِ الْمُسْلِمِينَ وَعَامَّتِهِمْ.»",
   "source": "رواه مسلم",
   "sharh": "النصيحة إرادة الخير للمنصوح له: لله بالإيمان به وطاعته، ولكتابه بتلاوته والعمل به، ولرسوله باتباعه، ولولاة الأمر وعامة المسلمين بإرادة الخير لهم."
  },
  "en": {
   "title": "Religion Is Sincerity",
   "from": "Deceit",
   "to": "Honesty",
   "text": "On the authority of Abu Ruqayyah Tamim ibn Aws al-Dari (may Allah be pleased with him) that the Prophet ﷺ said: “The religion is sincere counsel (nasihah).” We said: “To whom?” He said: “To Allah, to His Book, to His Messenger, and to the leaders of the Muslims and their common folk.”",
   "source": "Muslim",
   "sharh": "Nasihah means sincerely wishing good: for Allah by believing in and obeying Him, for His Book by reciting and living by it, for His Messenger by following him, and for leaders and all Muslims by wanting good for them."
  }
 },
 {
  "n": 8,
  "ar": {
   "title": "حرمة المسلم",
   "from": "العدوان",
   "to": "الأمان",
   "text": "عَنْ ابْنِ عُمَرَ رَضِيَ اللَّهُ عَنْهُمَا، أَنَّ رَسُولَ اللَّهِ ﷺ قَالَ: «أُمِرْتُ أَنْ أُقَاتِلَ النَّاسَ حَتَّى يَشْهَدُوا أَنْ لَا إلَهَ إلَّا اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، وَيُقِيمُوا الصَّلَاةَ، وَيُؤْتُوا الزَّكَاةَ؛ فَإِذَا فَعَلُوا ذَلِكَ عَصَمُوا مِنِّي دِمَاءَهُمْ وَأَمْوَالَهُمْ إلَّا بِحَقِّ الْإِسْلَامِ، وَحِسَابُهُمْ عَلَى اللَّهِ تَعَالَى»",
   "source": "رواه البخاري ومسلم",
   "sharh": "يبيّن الحديث أن من أظهر الإسلام بالشهادتين وإقام الصلاة وإيتاء الزكاة حُفظ دمه وماله، وأن الناس يُعامَلون بظاهرهم، وحسابهم على الله."
  },
  "en": {
   "title": "The Sanctity of a Muslim",
   "from": "Aggression",
   "to": "Safety",
   "text": "On the authority of Ibn ʿUmar (may Allah be pleased with them both) that the Messenger of Allah ﷺ said: “I have been commanded to fight the people until they testify that there is no god but Allah and that Muhammad is the Messenger of Allah, establish the prayer and give the zakah. If they do that, their blood and their wealth are protected from me, except by the right of Islam, and their reckoning is with Allah the Exalted.”",
   "source": "Bukhari and Muslim",
   "sharh": "Whoever outwardly embraces Islam by testifying to the faith, establishing the prayer and giving zakah has their life and wealth protected; people are judged by what they show, and their reckoning is with Allah."
  }
 },
 {
  "n": 9,
  "ar": {
   "title": "ما استطعتم",
   "from": "التكلّف",
   "to": "السعة",
   "text": "عَنْ أَبِي هُرَيْرَةَ عَبْدِ الرَّحْمَنِ بْنِ صَخْرٍ رَضِيَ اللهُ عَنْهُ قَالَ: سَمِعْت رَسُولَ اللَّهِ ﷺ يَقُولُ: «مَا نَهَيْتُكُمْ عَنْهُ فَاجْتَنِبُوهُ، وَمَا أَمَرْتُكُمْ بِهِ فَأْتُوا مِنْهُ مَا اسْتَطَعْتُمْ، فَإِنَّمَا أَهْلَكَ الَّذِينَ مِنْ قَبْلِكُمْ كَثْرَةُ مَسَائِلِهِمْ وَاخْتِلَافُهُمْ عَلَى أَنْبِيَائِهِمْ»",
   "source": "رواه البخاري ومسلم",
   "sharh": "المنهي عنه يُترك كله، والمأمور به يُفعل منه قدر الاستطاعة. وفيه النهي عن كثرة الأسئلة التي لا حاجة إليها، وعن الاختلاف على الأنبياء."
  },
  "en": {
   "title": "As Much As You Can",
   "from": "Overburdening",
   "to": "Ease",
   "text": "On the authority of Abu Hurayrah ʿAbd al-Rahman ibn Sakhr (may Allah be pleased with him), who said: I heard the Messenger of Allah ﷺ say: “What I have forbidden you, avoid it; and what I have commanded you, do of it as much as you are able. For what destroyed those before you was only their excessive questioning and their disagreeing with their prophets.”",
   "source": "Bukhari and Muslim",
   "sharh": "What is forbidden is left entirely; what is commanded is done as far as one is able. It also warns against needless questioning and disagreeing with the prophets."
  }
 },
 {
  "n": 10,
  "ar": {
   "title": "إن الله طيب",
   "from": "الحرام",
   "to": "الطيّب",
   "text": "عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللَّهِ ﷺ «إنَّ اللَّهَ طَيِّبٌ لَا يَقْبَلُ إلَّا طَيِّبًا، وَإِنَّ اللَّهَ أَمَرَ الْمُؤْمِنِينَ بِمَا أَمَرَ بِهِ الْمُرْسَلِينَ فَقَالَ تَعَالَى:»يَا أَيُّهَا الرُّسُلُ كُلُوا مِنْ الطَّيِّبَاتِ وَاعْمَلُوا صَالِحًا«، وَقَالَ تَعَالَى:»يَا أَيُّهَا الَّذِينَ آمَنُوا كُلُوا مِنْ طَيِّبَاتِ مَا رَزَقْنَاكُمْ«ثُمَّ ذَكَرَ الرَّجُلَ يُطِيلُ السَّفَرَ أَشْعَثَ أَغْبَرَ يَمُدُّ يَدَيْهِ إلَى السَّمَاءِ: يَا رَبِّ! يَا رَبِّ! وَمَطْعَمُهُ حَرَامٌ، وَمَشْرَبُهُ حَرَامٌ، وَمَلْبَسُهُ حَرَامٌ، وَغُذِّيَ بِالْحَرَامِ، فَأَنَّى يُسْتَجَابُ لَهُ؟»",
   "source": "رواه مسلم",
   "sharh": "الله طيب لا يقبل من الأعمال والأموال إلا الطيب، والكسب الحرام من أسباب رد الدعاء، حتى مع الأخذ بأسباب الإجابة كالسفر ورفع اليدين."
  },
  "en": {
   "title": "Allah Is Good",
   "from": "The unlawful",
   "to": "The pure",
   "text": "On the authority of Abu Hurayrah (may Allah be pleased with him), who said: The Messenger of Allah ﷺ said: “Allah the Exalted is good and accepts only what is good. Allah has commanded the believers with what He commanded the messengers. He said: ‘O messengers, eat from the good things and do righteous deeds,’ and He said: ‘O you who believe, eat from the good things We have provided you.’” Then he mentioned a man who travels far, disheveled and dusty, stretching his hands towards the sky: “O Lord! O Lord!” — while his food is unlawful, his drink is unlawful, his clothing is unlawful, and he has been nourished by the unlawful. So how can he be answered?",
   "source": "Muslim",
   "sharh": "Allah is good and accepts only what is good, in deeds and in wealth. Unlawful earnings are a cause for prayers to go unanswered, even when one takes the means of being answered, like travelling and raising one's hands."
  }
 },
 {
  "n": 11,
  "ar": {
   "title": "دع ما يريبك",
   "from": "الريبة",
   "to": "الطمأنينة",
   "text": "عَنْ أَبِي مُحَمَّدٍ الْحَسَنِ بْنِ عَلِيِّ بْنِ أَبِي طَالِبٍ سِبْطِ رَسُولِ اللَّهِ ﷺ وَرَيْحَانَتِهِ رَضِيَ اللَّهُ عَنْهُمَا، قَالَ: حَفِظْت مِنْ رَسُولِ اللَّهِ ﷺ «دَعْ مَا يُرِيبُك إلَى مَا لَا يُرِيبُك»",
   "source": "رواه الترمذي والنسائي، وقال الترمذي: حديث حسن صحيح",
   "sharh": "اترك ما تشك في حِلّه إلى ما تتيقن حِلّه؛ فالورع يريح القلب ويحفظ الدين."
  },
  "en": {
   "title": "Leave What Makes You Doubt",
   "from": "Doubt",
   "to": "Tranquility",
   "text": "On the authority of Abu Muhammad al-Hasan ibn ʿAli ibn Abi Talib, the grandson of the Messenger of Allah ﷺ and his beloved (may Allah be pleased with them both), who said: I memorized from the Messenger of Allah ﷺ: “Leave what makes you doubt for what does not make you doubt.”",
   "source": "Al-Tirmidhi and al-Nasaʾi; al-Tirmidhi said: hasan sahih",
   "sharh": "Leave what you doubt is lawful for what you are certain is lawful; caution brings ease to the heart and protects one's religion."
  }
 },
 {
  "n": 12,
  "ar": {
   "title": "ما لا يعنيك",
   "from": "الفضول",
   "to": "الراحة",
   "text": "عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللَّهِ ﷺ «مِنْ حُسْنِ إسْلَامِ الْمَرْءِ تَرْكُهُ مَا لَا يَعْنِيهِ»",
   "source": "حديث حسن، رواه الترمذي وغيره",
   "sharh": "من كمال إسلام المرء أن يترك ما لا يهمه من قول أو فعل، فيحفظ وقته وقلبه، ويسلم من الغيبة والفضول."
  },
  "en": {
   "title": "What Does Not Concern You",
   "from": "Idle curiosity",
   "to": "Calm",
   "text": "On the authority of Abu Hurayrah (may Allah be pleased with him), who said: The Messenger of Allah ﷺ said: “Part of the excellence of a person's Islam is leaving what does not concern him.”",
   "source": "A hasan hadith, narrated by al-Tirmidhi and others",
   "sharh": "Part of the perfection of a person's Islam is leaving words and deeds that do not concern them, guarding their time and heart, and staying safe from gossip and prying."
  }
 },
 {
  "n": 13,
  "ar": {
   "title": "حب الخير لغيرك",
   "from": "الأنانية",
   "to": "المحبة",
   "text": "عَنْ أَبِي حَمْزَةَ أَنَسِ بْنِ مَالِكٍ رَضِيَ اللهُ عَنْهُ خَادِمِ رَسُولِ اللَّهِ ﷺ عَنْ النَّبِيِّ ﷺ قَالَ: «لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ»",
   "source": "رواه البخاري ومسلم",
   "sharh": "لا يكمل إيمان المسلم حتى يحب لإخوانه من الخير ما يحبه لنفسه، وهذا يطهّر القلب من الحسد والغل."
  },
  "en": {
   "title": "Love for Others",
   "from": "Selfishness",
   "to": "Love",
   "text": "On the authority of Abu Hamzah Anas ibn Malik (may Allah be pleased with him), the servant of the Messenger of Allah ﷺ, that the Prophet ﷺ said: “None of you truly believes until he loves for his brother what he loves for himself.”",
   "source": "Bukhari and Muslim",
   "sharh": "A Muslim's faith is not complete until they love for others the good they love for themselves; this cleanses the heart of envy and resentment."
  }
 },
 {
  "n": 14,
  "ar": {
   "title": "حرمة الدماء",
   "from": "الاستباحة",
   "to": "الحرمة",
   "text": "عَنْ ابْنِ مَسْعُودٍ رَضِيَ اللهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللَّهِ ﷺ «لَا يَحِلُّ دَمُ امْرِئٍ مُسْلِمٍ إلَّا بِإِحْدَى ثَلَاثٍ: الثَّيِّبُ الزَّانِي، وَالنَّفْسُ بِالنَّفْسِ، وَالتَّارِكُ لِدِينِهِ الْمُفَارِقُ لِلْجَمَاعَةِ»",
   "source": "رواه البخاري ومسلم",
   "sharh": "يبيّن الحديث عِظم حرمة دم المسلم، وأنه لا يُباح إلا في ثلاث حالات محددة، والحكم فيها للقضاء الشرعي لا لآحاد الناس."
  },
  "en": {
   "title": "The Sanctity of Life",
   "from": "Disregard",
   "to": "Sanctity",
   "text": "On the authority of Ibn Masʿud (may Allah be pleased with him), who said: The Messenger of Allah ﷺ said: “The blood of a Muslim is not lawful except in one of three cases: the married person who commits adultery, a life for a life, and the one who abandons his religion and separates from the community.”",
   "source": "Bukhari and Muslim",
   "sharh": "The hadith shows how sacred a Muslim's life is, and that it may only be taken in three specific cases, whose judgement belongs to a lawful court, not to individuals."
  }
 },
 {
  "n": 15,
  "ar": {
   "title": "قُل خيرًا",
   "from": "الثرثرة",
   "to": "الكلمة الطيبة",
   "text": "عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللهُ عَنْهُ أَنَّ رَسُولَ اللَّهِ ﷺ قَالَ: «مَنْ كَانَ يُؤْمِنُ بِاَللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ، وَمَنْ كَانَ يُؤْمِنُ بِاَللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ جَارَهُ، وَمَنْ كَانَ يُؤْمِنُ بِاَللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ ضَيْفَهُ»",
   "source": "رواه البخاري ومسلم",
   "sharh": "ثلاثة آداب جعلها النبي ﷺ من علامات الإيمان: حفظ اللسان فلا يتكلم إلا بخير، وإكرام الجار، وإكرام الضيف."
  },
  "en": {
   "title": "Speak Good",
   "from": "Idle talk",
   "to": "Kind words",
   "text": "On the authority of Abu Hurayrah (may Allah be pleased with him) that the Messenger of Allah ﷺ said: “Whoever believes in Allah and the Last Day, let him speak good or remain silent; whoever believes in Allah and the Last Day, let him honor his neighbor; and whoever believes in Allah and the Last Day, let him honor his guest.”",
   "source": "Bukhari and Muslim",
   "sharh": "Three manners the Prophet ﷺ made signs of faith: guarding the tongue so it speaks only good, honoring one's neighbor, and honoring one's guest."
  }
 },
 {
  "n": 16,
  "ar": {
   "title": "لا تغضب",
   "from": "الغضب",
   "to": "الهدوء",
   "text": "عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللهُ عَنْهُ أَنَّ رَجُلًا قَالَ لِلنَّبِيِّ ﷺ: أَوْصِنِي. قَالَ: «لَا تَغْضَبْ»، فَرَدَّدَ مِرَارًا، قَالَ: «لَا تَغْضَبْ»",
   "source": "رواه البخاري",
   "sharh": "طلب الرجل وصية جامعة، فأوصاه النبي ﷺ بترك الغضب وكررها، لأن الغضب باب لكثير من الشر؛ فاجتنب أسبابه، وإذا غضبت فلا تعمل بما يدعوك إليه."
  },
  "en": {
   "title": "Do Not Get Angry",
   "from": "Anger",
   "to": "Calm",
   "text": "On the authority of Abu Hurayrah (may Allah be pleased with him) that a man said to the Prophet ﷺ: “Advise me.” He said: “Do not get angry.” The man repeated his request several times, and he said: “Do not get angry.”",
   "source": "Bukhari",
   "sharh": "The man asked for comprehensive advice, and the Prophet ﷺ told him not to get angry, repeating it, for anger opens the door to much harm. Avoid its causes, and when angry, do not act on it."
  }
 },
 {
  "n": 17,
  "ar": {
   "title": "الإحسان في كل شيء",
   "from": "الإهمال",
   "to": "الإتقان",
   "text": "عَنْ أَبِي يَعْلَى شَدَّادِ بْنِ أَوْسٍ رَضِيَ اللهُ عَنْهُ عَنْ رَسُولِ اللَّهِ ﷺ قَالَ: «إنَّ اللَّهَ كَتَبَ الْإِحْسَانَ عَلَى كُلِّ شَيْءٍ، فَإِذَا قَتَلْتُمْ فَأَحْسِنُوا الْقِتْلَةَ، وَإِذَا ذَبَحْتُمْ فَأَحْسِنُوا الذِّبْحَةَ، وَلْيُحِدَّ أَحَدُكُمْ شَفْرَتَهُ، وَلْيُرِحْ ذَبِيحَتَهُ»",
   "source": "رواه مسلم",
   "sharh": "كتب الله الإحسان في كل عمل، حتى في الذبح أمر بإحداد الشفرة وإراحة الذبيحة؛ فالإتقان والرحمة مطلوبان في كل شيء."
  },
  "en": {
   "title": "Excellence in Everything",
   "from": "Carelessness",
   "to": "Mastery",
   "text": "On the authority of Abu Yaʿla Shaddad ibn Aws (may Allah be pleased with him) that the Messenger of Allah ﷺ said: “Allah has prescribed excellence (ihsan) in everything. So if you kill, kill well; and if you slaughter, slaughter well. Let each of you sharpen his blade and spare suffering to the animal he slaughters.”",
   "source": "Muslim",
   "sharh": "Allah has prescribed excellence in every act — even in slaughter, the blade is to be sharpened and the animal spared suffering. Mastery and mercy are asked of us in everything."
  }
 },
 {
  "n": 18,
  "ar": {
   "title": "اتقِ الله",
   "from": "التقصير",
   "to": "التقوى",
   "text": "عَنْ أَبِي ذَرٍّ جُنْدَبِ بْنِ جُنَادَةَ، وَأَبِي عَبْدِ الرَّحْمَنِ مُعَاذِ بْنِ جَبَلٍ رَضِيَ اللَّهُ عَنْهُمَا، عَنْ رَسُولِ اللَّهِ ﷺ قَالَ: «اتَّقِ اللَّهَ حَيْثُمَا كُنْت، وَأَتْبِعْ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا، وَخَالِقْ النَّاسَ بِخُلُقٍ حَسَنٍ»",
   "source": "رواه الترمذي وقال: حديث حسن",
   "sharh": "ثلاث وصايا جامعة: تقوى الله في السر والعلن، وإتباع السيئة بحسنة تمحوها، ومعاملة الناس بالخلق الحسن."
  },
  "en": {
   "title": "Be Mindful of Allah",
   "from": "Shortcoming",
   "to": "God-consciousness",
   "text": "On the authority of Abu Dharr Jundub ibn Junadah and Abu ʿAbd al-Rahman Muʿadh ibn Jabal (may Allah be pleased with them both) that the Messenger of Allah ﷺ said: “Be mindful of Allah wherever you are; follow a bad deed with a good deed and it will erase it; and treat people with good character.”",
   "source": "Al-Tirmidhi, who said: hasan",
   "sharh": "Three comprehensive pieces of advice: be mindful of Allah in private and in public, follow a bad deed with a good one that erases it, and treat people with good character."
  }
 },
 {
  "n": 19,
  "ar": {
   "title": "احفظ الله يحفظك",
   "from": "القلق",
   "to": "التوكل",
   "text": "عَنْ عَبْدِ اللَّهِ بْنِ عَبَّاسٍ رَضِيَ اللَّهُ عَنْهُمَا قَالَ: «كُنْت خَلْفَ رَسُولِ اللَّهِ ﷺ يَوْمًا، فَقَالَ: يَا غُلَامِ! إنِّي أُعَلِّمُك كَلِمَاتٍ: احْفَظْ اللَّهَ يَحْفَظْك، احْفَظْ اللَّهَ تَجِدْهُ تُجَاهَك، إذَا سَأَلْت فَاسْأَلْ اللَّهَ، وَإِذَا اسْتَعَنْت فَاسْتَعِنْ بِاَللَّهِ، وَاعْلَمْ أَنَّ الْأُمَّةَ لَوْ اجْتَمَعَتْ عَلَى أَنْ يَنْفَعُوك بِشَيْءٍ لَمْ يَنْفَعُوك إلَّا بِشَيْءٍ قَدْ كَتَبَهُ اللَّهُ لَك، وَإِنْ اجْتَمَعُوا عَلَى أَنْ يَضُرُّوك بِشَيْءٍ لَمْ يَضُرُّوك إلَّا بِشَيْءٍ قَدْ كَتَبَهُ اللَّهُ عَلَيْك؛ رُفِعَتْ الْأَقْلَامُ، وَجَفَّتْ الصُّحُفُ». رَوَاهُ التِّرْمِذِيُّ وَقَالَ: حَدِيثٌ حَسَنٌ صَحِيحٌ. وَفِي رِوَايَةِ غَيْرِ التِّرْمِذِيِّ: «احْفَظْ اللَّهَ تَجِدْهُ أمامك، تَعَرَّفْ إلَى اللَّهِ فِي الرَّخَاءِ يَعْرِفُك فِي الشِّدَّةِ، وَاعْلَمْ أَنَّ مَا أَخْطَأَك لَمْ يَكُنْ لِيُصِيبَك، وَمَا أَصَابَك لَمْ يَكُنْ لِيُخْطِئَك، وَاعْلَمْ أَنَّ النَّصْرَ مَعَ الصَّبْرِ، وَأَنْ الْفَرَجَ مَعَ الْكَرْبِ، وَأَنَّ مَعَ الْعُسْرِ يُسْرًا»",
   "source": "رواه الترمذي وقال: حديث حسن صحيح",
   "sharh": "من حفظ حدود الله حفظه الله؛ فإذا سألت فاسأل الله، وإذا استعنت فاستعن بالله، فالأمور كلها بيده، والنصر مع الصبر، والفرج مع الكرب."
  },
  "en": {
   "title": "Guard Allah's Limits",
   "from": "Anxiety",
   "to": "Trust",
   "text": "On the authority of ʿAbdullah ibn ʿAbbas (may Allah be pleased with them both), who said: “I was behind the Messenger of Allah ﷺ one day, and he said: ‘Young man, I will teach you some words: Be mindful of Allah and He will protect you. Be mindful of Allah and you will find Him before you. If you ask, ask of Allah; and if you seek help, seek help from Allah. Know that if the whole nation gathered together to benefit you with something, they would not benefit you except with what Allah has already written for you; and if they gathered together to harm you with something, they would not harm you except with what Allah has already written against you. The pens have been lifted and the pages have dried.’” Narrated by al-Tirmidhi, who said: hasan sahih. In a narration other than al-Tirmidhi's: “Be mindful of Allah and you will find Him in front of you. Know Allah in times of ease and He will know you in times of hardship. Know that what missed you was never going to befall you, and what befell you was never going to miss you. Know that victory comes with patience, relief comes with affliction, and with hardship comes ease.”",
   "source": "Al-Tirmidhi, who said: hasan sahih",
   "sharh": "Whoever guards Allah's limits, Allah guards them. When you ask, ask Allah; when you seek help, seek it from Allah. All matters are in His hand; victory comes with patience, and relief with hardship."
  }
 },
 {
  "n": 20,
  "ar": {
   "title": "الحياء",
   "from": "التبجّح",
   "to": "الحياء",
   "text": "عَنْ أَبِي مَسْعُودٍ عُقْبَةَ بْنِ عَمْرٍو الْأَنْصَارِيِّ الْبَدْرِيِّ رَضِيَ اللهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللَّهِ ﷺ «إنَّ مِمَّا أَدْرَكَ النَّاسُ مِنْ كَلَامِ النُّبُوَّةِ الْأُولَى: إذَا لَمْ تَسْتَحِ فَاصْنَعْ مَا شِئْت»",
   "source": "رواه البخاري",
   "sharh": "الحياء من الكلام الذي بقي من النبوات الأولى، وهو خُلق يمنع صاحبه من القبيح؛ ومن فقده لم يبالِ بما يفعل."
  },
  "en": {
   "title": "Modesty",
   "from": "Shamelessness",
   "to": "Modesty",
   "text": "On the authority of Abu Masʿud ʿUqbah ibn ʿAmr al-Ansari al-Badri (may Allah be pleased with him), who said: The Messenger of Allah ﷺ said: “Among the words people have received from the earliest prophecy is: If you have no shame, then do as you wish.”",
   "source": "Bukhari",
   "sharh": "Modesty is among the words that remain from the earliest prophets. It is a trait that holds a person back from what is shameful; whoever loses it no longer cares what they do."
  }
 },
 {
  "n": 21,
  "ar": {
   "title": "ثم استقم",
   "from": "التردد",
   "to": "الاستقامة",
   "text": "عَنْ أَبِي عَمْرٍو وَقِيلَ: أَبِي عَمْرَةَ سُفْيَانَ بْنِ عَبْدِ اللَّهِ رَضِيَ اللهُ عَنْهُ قَالَ: «قُلْت: يَا رَسُولَ اللَّهِ! قُلْ لِي فِي الْإِسْلَامِ قَوْلًا لَا أَسْأَلُ عَنْهُ أَحَدًا غَيْرَك؛ قَالَ: قُلْ: آمَنْت بِاَللَّهِ ثُمَّ اسْتَقِمْ»",
   "source": "رواه مسلم",
   "sharh": "كلمة تجمع الدين كله: إيمان بالله في القلب، ثم ثبات على طاعته بلا انحراف."
  },
  "en": {
   "title": "Then Be Steadfast",
   "from": "Hesitation",
   "to": "Steadfastness",
   "text": "On the authority of Abu ʿAmr — and it is said Abu ʿAmrah — Sufyan ibn ʿAbdullah (may Allah be pleased with him), who said: “I said: ‘O Messenger of Allah, tell me something about Islam that I will not need to ask anyone but you about.’ He said: ‘Say: I believe in Allah, then be steadfast.’”",
   "source": "Muslim",
   "sharh": "A sentence that gathers the whole religion: faith in Allah in the heart, then remaining firm upon His obedience without straying."
  }
 },
 {
  "n": 22,
  "ar": {
   "title": "طريق الجنة",
   "from": "الصعوبة",
   "to": "اليُسر",
   "text": "عَنْ أَبِي عَبْدِ اللَّهِ جَابِرِ بْنِ عَبْدِ اللَّهِ الْأَنْصَارِيِّ رَضِيَ اللَّهُ عَنْهُمَا: «أَنَّ رَجُلًا سَأَلَ رَسُولَ اللَّهِ ﷺ فَقَالَ: أَرَأَيْت إذَا صَلَّيْت الْمَكْتُوبَاتِ، وَصُمْت رَمَضَانَ، وَأَحْلَلْت الْحَلَالَ، وَحَرَّمْت الْحَرَامَ، وَلَمْ أَزِدْ عَلَى ذَلِكَ شَيْئًا؛ أَأَدْخُلُ الْجَنَّةَ؟ قَالَ: نَعَمْ»",
   "source": "رواه مسلم",
   "sharh": "من أدّى الفرائض، وأحلّ الحلال، وحرّم الحرام، دخل الجنة؛ ففيه بشارة بأن طريق الجنة واضح وميسّر."
  },
  "en": {
   "title": "The Way to Paradise",
   "from": "Difficulty",
   "to": "Ease",
   "text": "On the authority of Abu ʿAbdullah Jabir ibn ʿAbdullah al-Ansari (may Allah be pleased with them both): “A man asked the Messenger of Allah ﷺ: ‘Do you think that if I pray the obligatory prayers, fast Ramadan, treat the lawful as lawful and the unlawful as unlawful, and do nothing more than that, I will enter Paradise?’ He said: ‘Yes.’”",
   "source": "Muslim",
   "sharh": "Whoever fulfils the obligations, treats the lawful as lawful and the unlawful as unlawful, enters Paradise — good news that the way to Paradise is clear and made easy."
  }
 },
 {
  "n": 23,
  "ar": {
   "title": "الطهور شطر الإيمان",
   "from": "الغفلة",
   "to": "النور",
   "text": "عَنْ أَبِي مَالِكٍ الْحَارِثِ بْنِ عَاصِمٍ الْأَشْعَرِيِّ رَضِيَ اللهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللَّهِ ﷺ «الطَّهُورُ شَطْرُ الْإِيمَانِ، وَالْحَمْدُ لِلَّهِ تَمْلَأُ الْمِيزَانَ، وَسُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ تَمْلَآنِ -أَوْ: تَمْلَأُ- مَا بَيْنَ السَّمَاءِ وَالْأَرْضِ، وَالصَّلَاةُ نُورٌ، وَالصَّدَقَةُ بُرْهَانٌ، وَالصَّبْرُ ضِيَاءٌ، وَالْقُرْآنُ حُجَّةٌ لَك أَوْ عَلَيْك، كُلُّ النَّاسِ يَغْدُو، فَبَائِعٌ نَفْسَهُ فَمُعْتِقُهَا أَوْ مُوبِقُهَا»",
   "source": "رواه مسلم",
   "sharh": "يجمع الحديث فضائل عظيمة: الطهارة، والتسبيح والتحميد، والصلاة نور، والصدقة برهان، والصبر ضياء، والقرآن حجة لك أو عليك. وكل إنسان يسعى: إما أن يعتق نفسه بالطاعة أو يهلكها."
  },
  "en": {
   "title": "Purity Is Half of Faith",
   "from": "Heedlessness",
   "to": "Light",
   "text": "On the authority of Abu Malik al-Harith ibn ʿAsim al-Ashʿari (may Allah be pleased with him), who said: The Messenger of Allah ﷺ said: “Purity is half of faith. ‘Al-hamdu lillah’ fills the scale, and ‘Subhan Allah’ and ‘al-hamdu lillah’ fill — or: fills — what is between the heavens and the earth. Prayer is light, charity is proof, patience is illumination, and the Qur'an is a proof for you or against you. Every person sets out in the morning and sells his soul, either freeing it or ruining it.”",
   "source": "Muslim",
   "sharh": "The hadith gathers great virtues: purification, glorifying and praising Allah; prayer is light, charity is proof, patience is illumination, and the Qur'an is a proof for you or against you. Everyone sets out each day, either freeing their soul through obedience or ruining it."
  }
 },
 {
  "n": 24,
  "ar": {
   "title": "يا عبادي",
   "from": "الظلم",
   "to": "العدل",
   "text": "عَنْ أَبِي ذَرٍّ الْغِفَارِيِّ رَضِيَ اللهُ عَنْهُ عَنْ النَّبِيِّ ﷺ فِيمَا يَرْوِيهِ عَنْ رَبِّهِ تَبَارَكَ وَتَعَالَى، أَنَّهُ قَالَ: «يَا عِبَادِي: إنِّي حَرَّمْت الظُّلْمَ عَلَى نَفْسِي، وَجَعَلْته بَيْنَكُمْ مُحَرَّمًا؛ فَلَا تَظَالَمُوا. يَا عِبَادِي! كُلُّكُمْ ضَالٌّ إلَّا مَنْ هَدَيْته، فَاسْتَهْدُونِي أَهْدِكُمْ. يَا عِبَادِي! كُلُّكُمْ جَائِعٌ إلَّا مَنْ أَطْعَمْته، فَاسْتَطْعِمُونِي أُطْعِمْكُمْ. يَا عِبَادِي! كُلُّكُمْ عَارٍ إلَّا مَنْ كَسَوْته، فَاسْتَكْسُونِي أَكْسُكُمْ. يَا عِبَادِي! إنَّكُمْ تُخْطِئُونَ بِاللَّيْلِ وَالنَّهَارِ، وَأَنَا أَغْفِرُ الذُّنُوبَ جَمِيعًا؛ فَاسْتَغْفِرُونِي أَغْفِرْ لَكُمْ. يَا عِبَادِي! إنَّكُمْ لَنْ تَبْلُغُوا ضُرِّي فَتَضُرُّونِي، وَلَنْ تَبْلُغُوا نَفْعِي فَتَنْفَعُونِي. يَا عِبَادِي! لَوْ أَنَّ أَوَّلَكُمْ وَآخِرَكُمْ وَإِنْسَكُمْ وَجِنَّكُمْ كَانُوا عَلَى أَتْقَى قَلْبِ رَجُلٍ وَاحِدٍ مِنْكُمْ، مَا زَادَ ذَلِكَ فِي مُلْكِي شَيْئًا. يَا عِبَادِي! لَوْ أَنَّ أَوَّلَكُمْ وَآخِرَكُمْ وَإِنْسَكُمْ وَجِنَّكُمْ كَانُوا عَلَى أَفْجَرِ قَلْبِ رَجُلٍ وَاحِدٍ مِنْكُمْ، مَا نَقَصَ ذَلِكَ مِنْ مُلْكِي شَيْئًا. يَا عِبَادِي! لَوْ أَنَّ أَوَّلَكُمْ وَآخِرَكُمْ وَإِنْسَكُمْ وَجِنَّكُمْ قَامُوا فِي صَعِيدٍ وَاحِدٍ، فَسَأَلُونِي، فَأَعْطَيْت كُلَّ وَاحِدٍ مَسْأَلَته، مَا نَقَصَ ذَلِكَ مِمَّا عِنْدِي إلَّا كَمَا يَنْقُصُ الْمِخْيَطُ إذَا أُدْخِلَ الْبَحْرَ. يَا عِبَادِي! إنَّمَا هِيَ أَعْمَالُكُمْ أُحْصِيهَا لَكُمْ، ثُمَّ أُوَفِّيكُمْ إيَّاهَا؛ فَمَنْ وَجَدَ خَيْرًا فَلْيَحْمَدْ اللَّهَ، وَمَنْ وَجَدَ غَيْرَ ذَلِكَ فَلَا يَلُومَن إلَّا نَفْسَهُ»",
   "source": "رواه مسلم",
   "sharh": "حديث قدسي: حرّم الله الظلم على نفسه وعلى عباده، ودعاهم إلى سؤاله الهداية والطعام والكسوة والمغفرة، وبيّن غناه عن خلقه، وأن الأعمال تُحصى ثم يُجازى عليها."
  },
  "en": {
   "title": "O My Servants",
   "from": "Injustice",
   "to": "Justice",
   "text": "On the authority of Abu Dharr al-Ghifari (may Allah be pleased with him), from the Prophet ﷺ, among what he narrated from his Lord, Blessed and Exalted, that He said: “O My servants, I have forbidden injustice for Myself and made it forbidden among you, so do not wrong one another. O My servants, all of you are astray except those I guide, so seek guidance from Me and I will guide you. O My servants, all of you are hungry except those I feed, so seek food from Me and I will feed you. O My servants, all of you are unclothed except those I clothe, so seek clothing from Me and I will clothe you. O My servants, you sin by night and by day, and I forgive all sins, so seek forgiveness from Me and I will forgive you. O My servants, you will never be able to harm Me, nor will you ever be able to benefit Me. O My servants, if the first of you and the last of you, the humans among you and the jinn among you, were all as pious as the most pious heart of any one of you, that would not add anything to My dominion. O My servants, if the first of you and the last of you, the humans among you and the jinn among you, were all as wicked as the most wicked heart of any one of you, that would not decrease anything from My dominion. O My servants, if the first of you and the last of you, the humans among you and the jinn among you, were all to stand together in one place and ask of Me, and I gave everyone what he asked, that would not decrease what I have, except as much as a needle decreases the sea when it is dipped into it. O My servants, it is only your deeds that I record for you and then repay you for. So whoever finds good, let him praise Allah; and whoever finds other than that, let him blame no one but himself.”",
   "source": "Muslim",
   "sharh": "A sacred hadith: Allah has forbidden injustice for Himself and among His servants. He invites them to ask Him for guidance, food, clothing and forgiveness, shows that He has no need of His creation, and that deeds are recorded and then repaid."
  }
 },
 {
  "n": 25,
  "ar": {
   "title": "ذهب أهل الدثور",
   "from": "الحسرة",
   "to": "الفرص",
   "text": "عَنْ أَبِي ذَرٍّ رَضِيَ اللهُ عَنْهُ أَيْضًا، «أَنَّ نَاسًا مِنْ أَصْحَابِ رَسُولِ اللَّهِ ﷺ قَالُوا لِلنَّبِيِّ ﷺ يَا رَسُولَ اللَّهِ ذَهَبَ أَهْلُ الدُّثُورِ بِالْأُجُورِ؛ يُصَلُّونَ كَمَا نُصَلِّي، وَيَصُومُونَ كَمَا نَصُومُ، وَيَتَصَدَّقُونَ بِفُضُولِ أَمْوَالِهِمْ. قَالَ: أَوَلَيْسَ قَدْ جَعَلَ اللَّهُ لَكُمْ مَا تَصَّدَّقُونَ؟ إنَّ بِكُلِّ تَسْبِيحَةٍ صَدَقَةً، وَكُلِّ تَكْبِيرَةٍ صَدَقَةً، وَكُلِّ تَحْمِيدَةٍ صَدَقَةً، وَكُلِّ تَهْلِيلَةٍ صَدَقَةً، وَأَمْرٌ بِمَعْرُوفٍ صَدَقَةٌ، وَنَهْيٌ عَنْ مُنْكَرٍ صَدَقَةٌ، وَفِي بُضْعِ أَحَدِكُمْ صَدَقَةٌ. قَالُوا: يَا رَسُولَ اللَّهِ أَيَأْتِي أَحَدُنَا شَهْوَتَهُ وَيَكُونُ لَهُ فِيهَا أَجْرٌ؟ قَالَ: أَرَأَيْتُمْ لَوْ وَضَعَهَا فِي حَرَامٍ أَكَانَ عَلَيْهِ وِزْرٌ؟ فَكَذَلِكَ إذَا وَضَعَهَا فِي الْحَلَالِ، كَانَ لَهُ أَجْرٌ»",
   "source": "رواه مسلم",
   "sharh": "شكا فقراء الصحابة سبقَ الأغنياء بالصدقة، فدلّهم النبي ﷺ على صدقات في متناول الجميع: التسبيح والتكبير والتحميد، والأمر بالمعروف، حتى قضاء الشهوة في الحلال فيه أجر."
  },
  "en": {
   "title": "The Wealthy Took the Reward",
   "from": "Regret",
   "to": "Opportunity",
   "text": "Also on the authority of Abu Dharr (may Allah be pleased with him): “Some of the Companions of the Messenger of Allah ﷺ said to the Prophet ﷺ: ‘O Messenger of Allah, the wealthy have taken all the rewards. They pray as we pray, fast as we fast, and give charity from their surplus wealth.’ He said: ‘Has Allah not given you things to give in charity? Every ‘Subhan Allah’ is charity, every ‘Allahu akbar’ is charity, every ‘al-hamdu lillah’ is charity, every ‘la ilaha illallah’ is charity, enjoining good is charity, forbidding evil is charity, and in the intimacy of one of you there is charity.’ They said: ‘O Messenger of Allah, does one of us fulfil his desire and receive a reward for it?’ He said: ‘Do you not see that if he fulfilled it in an unlawful way he would bear a sin? Likewise, if he fulfils it in a lawful way, he will have a reward.’”",
   "source": "Muslim",
   "sharh": "The poorer Companions felt the rich had gone ahead through charity, so the Prophet ﷺ showed them charity within everyone's reach: glorifying, magnifying and praising Allah, enjoining good — even fulfilling desire lawfully brings reward."
  }
 },
 {
  "n": 26,
  "ar": {
   "title": "كل سُلامى صدقة",
   "from": "البخل",
   "to": "العطاء",
   "text": "عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللَّهِ ﷺ «كُلُّ سُلَامَى مِنْ النَّاسِ عَلَيْهِ صَدَقَةٌ، كُلَّ يَوْمٍ تَطْلُعُ فِيهِ الشَّمْسُ تَعْدِلُ بَيْنَ اثْنَيْنِ صَدَقَةٌ، وَتُعِينُ الرَّجُلَ فِي دَابَّتِهِ فَتَحْمِلُهُ عَلَيْهَا أَوْ تَرْفَعُ لَهُ عَلَيْهَا مَتَاعَهُ صَدَقَةٌ، وَالْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ، وَبِكُلِّ خُطْوَةٍ تَمْشِيهَا إلَى الصَّلَاةِ صَدَقَةٌ، وَتُمِيطُ الْأَذَى عَنْ الطَّرِيقِ صَدَقَةٌ»",
   "source": "رواه البخاري ومسلم",
   "sharh": "على كل مفصل في الإنسان صدقة كل يوم، وأبوابها واسعة: العدل بين اثنين، وإعانة الرجل على دابته، والكلمة الطيبة، والخطوة إلى الصلاة، وإماطة الأذى عن الطريق."
  },
  "en": {
   "title": "Charity for Every Joint",
   "from": "Stinginess",
   "to": "Giving",
   "text": "On the authority of Abu Hurayrah (may Allah be pleased with him), who said: The Messenger of Allah ﷺ said: “Every joint of a person owes charity every day the sun rises: to judge justly between two people is charity; to help a man with his mount, lifting him onto it or lifting his belongings onto it, is charity; a good word is charity; every step you take towards the prayer is charity; and removing something harmful from the road is charity.”",
   "source": "Bukhari and Muslim",
   "sharh": "Every joint of a person owes charity each day, and its doors are wide: judging fairly between two people, helping someone with their mount, a good word, every step to prayer, and removing harm from the road."
  }
 },
 {
  "n": 27,
  "ar": {
   "title": "البر حسن الخلق",
   "from": "الحيرة",
   "to": "الوضوح",
   "text": "عَنْ النَّوَّاسِ بْنِ سَمْعَانَ رَضِيَ اللهُ عَنْهُ عَنْ النَّبِيِّ ﷺ قَالَ: «الْبِرُّ حُسْنُ الْخُلُقِ، وَالْإِثْمُ مَا حَاكَ فِي صَدْرِك، وَكَرِهْت أَنْ يَطَّلِعَ عَلَيْهِ النَّاسُ» رَوَاهُ مُسْلِمٌ. وَعَنْ وَابِصَةَ بْنِ مَعْبَدٍ رَضِيَ اللهُ عَنْهُ قَالَ: أَتَيْت رَسُولَ اللَّهِ ﷺ فَقَالَ: «جِئْتَ تَسْأَلُ عَنْ الْبِرِّ؟ قُلْت: نَعَمْ. فقَالَ: استفت قلبك، الْبِرُّ مَا اطْمَأَنَّتْ إلَيْهِ النَّفْسُ، وَاطْمَأَنَّ إلَيْهِ الْقَلْبُ، وَالْإِثْمُ مَا حَاكَ فِي النَّفْسِ وَتَرَدَّدَ فِي الصَّدْرِ، وَإِنْ أَفْتَاك النَّاسُ وَأَفْتَوْك»",
   "source": "رواه مسلم، وحديث وابصة رواه أحمد والدارمي بإسناد حسن",
   "sharh": "البر حسن الخلق، والإثم ما تردد في صدرك وكرهت أن يطّلع عليه الناس؛ فالقلب السليم ميزان يستفتيه المسلم."
  },
  "en": {
   "title": "Righteousness Is Good Character",
   "from": "Confusion",
   "to": "Clarity",
   "text": "On the authority of al-Nawwas ibn Samʿan (may Allah be pleased with him) that the Prophet ﷺ said: “Righteousness is good character, and sin is what wavers in your chest and you would hate for people to find out about.” Narrated by Muslim. And on the authority of Wabisah ibn Maʿbad (may Allah be pleased with him), who said: I came to the Messenger of Allah ﷺ and he said: “You have come to ask about righteousness?” I said: “Yes.” He said: “Consult your heart. Righteousness is what the soul feels at ease with and the heart feels at ease with, and sin is what wavers in the soul and moves back and forth in the chest, even if people give you rulings, and give you rulings.”",
   "source": "Muslim; and the hadith of Wabisah by Ahmad and al-Darimi with a hasan chain",
   "sharh": "Righteousness is good character, and sin is what unsettles your chest and you would hate for people to see. A sound heart is a scale a Muslim can consult."
  }
 },
 {
  "n": 28,
  "ar": {
   "title": "الوصية بالسنة",
   "from": "التفرق",
   "to": "الثبات",
   "text": "عَنْ أَبِي نَجِيحٍ الْعِرْبَاضِ بْنِ سَارِيَةَ رَضِيَ اللهُ عَنْهُ قَالَ: «وَعَظَنَا رَسُولُ اللَّهِ ﷺ مَوْعِظَةً وَجِلَتْ مِنْهَا الْقُلُوبُ، وَذَرَفَتْ مِنْهَا الْعُيُونُ، فَقُلْنَا: يَا رَسُولَ اللَّهِ! كَأَنَّهَا مَوْعِظَةُ مُوَدِّعٍ فَأَوْصِنَا، قَالَ: أُوصِيكُمْ بِتَقْوَى اللَّهِ، وَالسَّمْعِ وَالطَّاعَةِ وَإِنْ تَأَمَّرَ عَلَيْكُمْ عَبْدٌ، فَإِنَّهُ مَنْ يَعِشْ مِنْكُمْ فَسَيَرَى اخْتِلَافًا كَثِيرًا، فَعَلَيْكُمْ بِسُنَّتِي وَسُنَّةِ الْخُلَفَاءِ الرَّاشِدِينَ الْمَهْدِيينَ، عَضُّوا عَلَيْهَا بِالنَّوَاجِذِ، وَإِيَّاكُمْ وَمُحْدَثَاتِ الْأُمُورِ؛ فَإِنَّ كُلَّ بِدْعَةٍ ضَلَالَةٌ»",
   "source": "رواه أبو داود والترمذي وقال: حديث حسن صحيح",
   "sharh": "موعظة بليغة أوصى فيها النبي ﷺ بتقوى الله، والسمع والطاعة، ولزوم سنته وسنة الخلفاء الراشدين، والحذر من محدثات الأمور."
  },
  "en": {
   "title": "Holding to the Sunnah",
   "from": "Division",
   "to": "Steadfastness",
   "text": "On the authority of Abu Najih al-ʿIrbad ibn Sariyah (may Allah be pleased with him), who said: “The Messenger of Allah ﷺ gave us a sermon by which our hearts were filled with fear and our eyes shed tears. We said: ‘O Messenger of Allah, it is as though this is a farewell sermon, so advise us.’ He said: ‘I advise you to be mindful of Allah, and to listen and obey even if a slave is made your leader. Whoever of you lives on will see much disagreement, so hold to my Sunnah and the Sunnah of the rightly guided caliphs; bite onto it with your molar teeth. And beware of newly invented matters, for every innovation is misguidance.’”",
   "source": "Abu Dawud and al-Tirmidhi, who said: hasan sahih",
   "sharh": "A moving sermon in which the Prophet ﷺ advised mindfulness of Allah, hearing and obeying, holding to his Sunnah and that of the rightly guided caliphs, and beware of newly invented matters."
  }
 },
 {
  "n": 29,
  "ar": {
   "title": "أبواب الخير",
   "from": "الضياع",
   "to": "الطريق",
   "text": "عَنْ مُعَاذِ بْنِ جَبَلٍ رَضِيَ اللهُ عَنْهُ قَالَ: قُلْت يَا رَسُولَ اللَّهِ! أَخْبِرْنِي بِعَمَلٍ يُدْخِلُنِي الْجَنَّةَ وَيُبَاعِدْنِي مِنْ النَّارِ، قَالَ: «لَقَدْ سَأَلْت عَنْ عَظِيمٍ، وَإِنَّهُ لَيَسِيرٌ عَلَى مَنْ يَسَّرَهُ اللَّهُ عَلَيْهِ: تَعْبُدُ اللَّهَ لَا تُشْرِكْ بِهِ شَيْئًا، وَتُقِيمُ الصَّلَاةَ، وَتُؤْتِي الزَّكَاةَ، وَتَصُومُ رَمَضَانَ، وَتَحُجُّ الْبَيْتَ، ثُمَّ قَالَ: أَلَا أَدُلُّك عَلَى أَبْوَابِ الْخَيْرِ؟ الصَّوْمُ جُنَّةٌ، وَالصَّدَقَةُ تُطْفِئُ الْخَطِيئَةَ كَمَا يُطْفِئُ الْمَاءُ النَّارَ، وَصَلَاةُ الرَّجُلِ فِي جَوْفِ اللَّيْلِ، ثُمَّ تَلَا: ﴿تَتَجَافَى جُنُوبُهُمْ عَنِ الْمَضَاجِعِ﴾ حَتَّى بَلَغَ ﴿يَعْمَلُونَ﴾، ثُمَّ قَالَ: أَلَا أُخْبِرُك بِرَأْسِ الْأَمْرِ وَعَمُودِهِ وَذُرْوَةِ سَنَامِهِ؟ قُلْت: بَلَى يَا رَسُولَ اللَّهِ. قَالَ: رَأْسُ الْأَمْرِ الْإِسْلَامُ، وَعَمُودُهُ الصَّلَاةُ، وَذُرْوَةُ سَنَامِهِ الْجِهَادُ، ثُمَّ قَالَ: أَلَا أُخْبِرُك بِمَلَاكِ ذَلِكَ كُلِّهِ؟ فقُلْت: بَلَى يَا رَسُولَ اللَّهِ! فَأَخَذَ بِلِسَانِهِ وَقَالَ: كُفَّ عَلَيْك هَذَا. قُلْت: يَا نَبِيَّ اللَّهِ وَإِنَّا لَمُؤَاخَذُونَ بِمَا نَتَكَلَّمُ بِهِ؟ فَقَالَ: ثَكِلَتْك أُمُّك وَهَلْ يَكُبُّ النَّاسَ عَلَى وُجُوهِهِمْ -أَوْ قَالَ عَلَى مَنَاخِرِهِمْ- إلَّا حَصَائِدُ أَلْسِنَتِهِمْ؟!»",
   "source": "رواه الترمذي وقال: حديث حسن صحيح",
   "sharh": "سأل معاذ عن عمل يُدخله الجنة، فدلّه النبي ﷺ على أركان الإسلام وأبواب الخير: الصوم جُنّة، والصدقة تطفئ الخطيئة، وقيام الليل، ثم بيّن أن ملاك ذلك كله حفظ اللسان."
  },
  "en": {
   "title": "The Doors of Goodness",
   "from": "Being lost",
   "to": "The path",
   "text": "On the authority of Muʿadh ibn Jabal (may Allah be pleased with him), who said: I said: “O Messenger of Allah, tell me of a deed that will take me into Paradise and keep me away from the Fire.” He said: “You have asked about something great, yet it is easy for the one for whom Allah makes it easy: worship Allah without associating anything with Him, establish the prayer, give the zakah, fast Ramadan, and make the pilgrimage to the House.” Then he said: “Shall I not guide you to the doors of goodness? Fasting is a shield; charity extinguishes sin as water extinguishes fire; and a man's prayer in the depth of the night.” Then he recited: “Their sides forsake their beds…” until he reached “…what they used to do.” Then he said: “Shall I not tell you of the head of the matter, its pillar, and its peak?” I said: “Yes, O Messenger of Allah.” He said: “The head of the matter is Islam, its pillar is the prayer, and its peak is jihad.” Then he said: “Shall I not tell you of what holds all of that together?” I said: “Yes, O Messenger of Allah.” So he took hold of his tongue and said: “Restrain this.” I said: “O Prophet of Allah, will we really be held to account for what we say?” He said: “May your mother lose you! Is there anything that topples people on their faces — or he said, on their noses — into the Fire other than the harvest of their tongues?”",
   "source": "Al-Tirmidhi, who said: hasan sahih",
   "sharh": "Muʿadh asked about a deed that would take him to Paradise; the Prophet ﷺ pointed him to the pillars of Islam and the doors of goodness — fasting is a shield, charity puts out sins, night prayer — then showed that the key to it all is guarding one's tongue."
  }
 },
 {
  "n": 30,
  "ar": {
   "title": "حدود الله",
   "from": "التجاوز",
   "to": "الالتزام",
   "text": "عَنْ أَبِي ثَعْلَبَةَ الْخُشَنِيِّ جُرْثُومِ بن نَاشِر رَضِيَ اللهُ عَنْهُ عَنْ رَسُولِ اللَّهِ ﷺ قَال: «إنَّ اللَّهَ تَعَالَى فَرَضَ فَرَائِضَ فَلَا تُضَيِّعُوهَا، وَحَدَّ حُدُودًا فَلَا تَعْتَدُوهَا، وَحَرَّمَ أَشْيَاءَ فَلَا تَنْتَهِكُوهَا، وَسَكَتَ عَنْ أَشْيَاءَ رَحْمَةً لَكُمْ غَيْرَ نِسْيَانٍ فَلَا تَبْحَثُوا عَنْهَا»",
   "source": "حديث حسن، رواه الدارقطني وغيره",
   "sharh": "فرض الله فرائض فلا نضيّعها، وحدّ حدودًا فلا نتعداها، وحرّم أشياء فلا ننتهكها، وسكت عن أشياء رحمة بنا فلا نتكلف البحث عنها."
  },
  "en": {
   "title": "Allah's Limits",
   "from": "Overstepping",
   "to": "Commitment",
   "text": "On the authority of Abu Thaʿlabah al-Khushani, Jurthum ibn Nashir (may Allah be pleased with him), that the Messenger of Allah ﷺ said: “Allah the Exalted has laid down obligations, so do not neglect them; He has set limits, so do not overstep them; He has forbidden certain things, so do not violate them; and He has remained silent about some things, out of mercy for you and not out of forgetfulness, so do not go searching into them.”",
   "source": "A hasan hadith, narrated by al-Daraqutni and others",
   "sharh": "Allah has made obligations, so do not neglect them; set limits, so do not overstep them; forbidden things, so do not violate them; and remained silent about things out of mercy, so do not burden yourselves searching into them."
  }
 },
 {
  "n": 31,
  "ar": {
   "title": "الزهد",
   "from": "التعلّق",
   "to": "المحبة",
   "text": "عَنْ أَبِي الْعَبَّاسِ سَهْلِ بْنِ سَعْدٍ السَّاعِدِيّ رَضِيَ اللهُ عَنْهُ قَالَ: جَاءَ رَجُلٌ إلَى النَّبِيِّ ﷺ فَقَالَ: يَا رَسُولَ اللهِ! دُلَّنِي عَلَى عَمَلٍ إذَا عَمِلْتُهُ أَحَبَّنِي اللهُ وَأَحَبَّنِي النَّاسُ؛ فَقَالَ: «ازْهَدْ فِي الدُّنْيَا يُحِبَّك اللهُ، وَازْهَدْ فِيمَا عِنْدَ النَّاسِ يُحِبَّك النَّاسُ»",
   "source": "حديث حسن، رواه ابن ماجه وغيره",
   "sharh": "من زهد في الدنيا أحبه الله، ومن زهد فيما في أيدي الناس أحبه الناس؛ فالقلب المتعلق بالآخرة لا ينافس الناس على دنياهم."
  },
  "en": {
   "title": "Detachment",
   "from": "Attachment",
   "to": "Love",
   "text": "On the authority of Abu al-ʿAbbas Sahl ibn Saʿd al-Saʿidi (may Allah be pleased with him), who said: A man came to the Prophet ﷺ and said: “O Messenger of Allah, guide me to a deed which, if I do it, Allah will love me and people will love me.” He said: “Be detached from this world and Allah will love you, and be detached from what people have and people will love you.”",
   "source": "A hasan hadith, narrated by Ibn Majah and others",
   "sharh": "Whoever is detached from this world is loved by Allah, and whoever is detached from what people have is loved by people; a heart set on the Hereafter does not compete with people over their worldly goods."
  }
 },
 {
  "n": 32,
  "ar": {
   "title": "لا ضرر ولا ضرار",
   "from": "الأذى",
   "to": "الرحمة",
   "text": "عَنْ أَبِي سَعِيدٍ سَعْدِ بْنِ مَالِكِ بْنِ سِنَانٍ الْخُدْرِيّ رَضِيَ اللهُ عَنْهُ أَنَّ رَسُولَ اللَّهِ ﷺ قَالَ: «لَا ضَرَرَ وَلَا ضِرَارَ»",
   "source": "حديث حسن، رواه ابن ماجه والدارقطني وغيرهما",
   "sharh": "قاعدة عظيمة: لا يجوز أن تضر غيرك ابتداءً، ولا أن تقابل الضرر بضرر مثله أو أشد."
  },
  "en": {
   "title": "No Harm",
   "from": "Harm",
   "to": "Mercy",
   "text": "On the authority of Abu Saʿid Saʿd ibn Malik ibn Sinan al-Khudri (may Allah be pleased with him) that the Messenger of Allah ﷺ said: “There should be neither harming nor reciprocating harm.”",
   "source": "A hasan hadith, narrated by Ibn Majah, al-Daraqutni and others",
   "sharh": "A great principle: you may not harm others to begin with, nor answer harm with equal or greater harm."
  }
 },
 {
  "n": 33,
  "ar": {
   "title": "البينة على المدعي",
   "from": "الادعاء",
   "to": "الحق",
   "text": "عَنْ ابْنِ عَبَّاسٍ رَضِيَ اللَّهُ عَنْهُمَا أَنَّ رَسُولَ اللَّهِ ﷺ قَالَ: «لَوْ يُعْطَى النَّاسُ بِدَعْوَاهُمْ لَادَّعَى رِجَالٌ أَمْوَالَ قَوْمٍ وَدِمَاءَهُمْ، لَكِنَّ الْبَيِّنَةَ عَلَى الْمُدَّعِي، وَالْيَمِينَ عَلَى مَنْ أَنْكَرَ»",
   "source": "حديث حسن، رواه البيهقي وغيره، وبعضه في الصحيحين",
   "sharh": "لو أُعطي الناس بمجرد دعواهم لضاعت الحقوق؛ لذلك على المدعي أن يأتي بالبينة، وعلى المنكر اليمين."
  },
  "en": {
   "title": "The Burden of Proof",
   "from": "False claims",
   "to": "Truth",
   "text": "On the authority of Ibn ʿAbbas (may Allah be pleased with them both) that the Messenger of Allah ﷺ said: “If people were given according to their claims, men would claim the wealth and blood of others. But the burden of proof is on the claimant, and the oath is on the one who denies.”",
   "source": "A hasan hadith, narrated by al-Bayhaqi and others; part of it is in the two Sahihs",
   "sharh": "If people were given whatever they claimed, rights would be lost; so the claimant must bring proof, and the one who denies must take an oath."
  }
 },
 {
  "n": 34,
  "ar": {
   "title": "تغيير المنكر",
   "from": "السلبية",
   "to": "الإيجابية",
   "text": "عَنْ أَبِي سَعِيدٍ الْخُدْرِيّ رَضِيَ اللهُ عَنْهُ قَالَ سَمِعْت رَسُولَ اللَّهِ ﷺ يَقُولُ: «مَنْ رَأَى مِنْكُمْ مُنْكَرًا فَلْيُغَيِّرْهُ بِيَدِهِ، فَإِنْ لَمْ يَسْتَطِعْ فَبِلِسَانِهِ، فَإِنْ لَمْ يَسْتَطِعْ فَبِقَلْبِهِ، وَذَلِكَ أَضْعَفُ الْإِيمَانِ»",
   "source": "رواه مسلم",
   "sharh": "من رأى منكرًا فعليه أن يغيّره بحسب استطاعته: بيده إن كان له ذلك، ثم بلسانه، ثم بقلبه بأن يكرهه، وذلك أضعف الإيمان."
  },
  "en": {
   "title": "Changing Wrong",
   "from": "Passivity",
   "to": "Action",
   "text": "On the authority of Abu Saʿid al-Khudri (may Allah be pleased with him), who said: I heard the Messenger of Allah ﷺ say: “Whoever of you sees a wrong, let him change it with his hand; if he cannot, then with his tongue; and if he cannot, then with his heart — and that is the weakest of faith.”",
   "source": "Muslim",
   "sharh": "Whoever sees a wrong should change it as far as they are able: with their hand if that is within their authority, then with their tongue, then with their heart by disliking it — and that is the weakest of faith."
  }
 },
 {
  "n": 35,
  "ar": {
   "title": "لا تحاسدوا",
   "from": "الحسد",
   "to": "الأخوّة",
   "text": "عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللَّهِ ﷺ «لَا تَحَاسَدُوا، وَلَا تَنَاجَشُوا، وَلَا تَبَاغَضُوا، وَلَا تَدَابَرُوا، وَلَا يَبِعْ بَعْضُكُمْ عَلَى بَيْعِ بَعْضٍ، وَكُونُوا عِبَادَ اللَّهِ إخْوَانًا، الْمُسْلِمُ أَخُو الْمُسْلِمِ، لَا يَظْلِمُهُ، وَلَا يَخْذُلُهُ، وَلَا يَكْذِبُهُ، وَلَا يَحْقِرُهُ، التَّقْوَى هَاهُنَا، وَيُشِيرُ إلَى صَدْرِهِ ثَلَاثَ مَرَّاتٍ، بِحَسْبِ امْرِئٍ مِنْ الشَّرِّ أَنْ يَحْقِرَ أَخَاهُ الْمُسْلِمَ، كُلُّ الْمُسْلِمِ عَلَى الْمُسْلِمِ حَرَامٌ: دَمُهُ وَمَالُهُ وَعِرْضُهُ»",
   "source": "رواه مسلم",
   "sharh": "ينهى الحديث عن الحسد والتباغض والتدابر والغش، ويأمر أن نكون عباد الله إخوانًا، ويبيّن أن التقوى في القلب، وأن احتقار المسلم شر عظيم."
  },
  "en": {
   "title": "Do Not Envy One Another",
   "from": "Envy",
   "to": "Brotherhood",
   "text": "On the authority of Abu Hurayrah (may Allah be pleased with him), who said: The Messenger of Allah ﷺ said: “Do not envy one another, do not inflate prices against one another, do not hate one another, do not turn your backs on one another, and do not undercut one another in trade; but be, O servants of Allah, brothers. A Muslim is the brother of a Muslim: he does not wrong him, abandon him, lie to him or look down on him. Mindfulness of Allah is here” — and he pointed to his chest three times. “It is enough evil for a person to look down on his Muslim brother. All of a Muslim is sacred to another Muslim: his blood, his wealth and his honor.”",
   "source": "Muslim",
   "sharh": "The hadith forbids envy, hatred, turning away from one another and deceit, commands us to be servants of Allah as brothers, teaches that mindfulness of Allah lives in the heart, and that looking down on a Muslim is a great evil."
  }
 },
 {
  "n": 36,
  "ar": {
   "title": "من نفّس كربة",
   "from": "العزلة",
   "to": "العون",
   "text": "عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللهُ عَنْهُ عَنْ النَّبِيِّ ﷺ قَالَ: «مَنْ نَفَّسَ عَنْ مُؤْمِنٍ كُرْبَةً مِنْ كُرَبِ الدُّنْيَا نَفَّسَ اللَّهُ عَنْهُ كُرْبَةً مِنْ كُرَبِ يَوْمِ الْقِيَامَةِ، وَمَنْ يَسَّرَ عَلَى مُعْسِرٍ، يَسَّرَ اللَّهُ عَلَيْهِ فِي الدُّنْيَا وَالْآخِرَةِ، وَمَنْ سَتَرَ مُسْلِما سَتَرَهُ اللهُ فِي الدُّنْيَا وَالْآخِرَةِ، وَاَللَّهُ فِي عَوْنِ الْعَبْدِ مَا كَانَ الْعَبْدُ فِي عَوْنِ أَخِيهِ، وَمَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إلَى الْجَنَّةِ، وَمَا اجْتَمَعَ قَوْمٌ فِي بَيْتٍ مِنْ بُيُوتِ اللَّهِ يَتْلُونَ كِتَابَ اللَّهِ، وَيَتَدَارَسُونَهُ فِيمَا بَيْنَهُمْ؛ إلَّا نَزَلَتْ عَلَيْهِمْ السَّكِينَةُ، وَغَشِيَتْهُمْ الرَّحْمَةُ، وَ حَفَّتهُمُ المَلاَئِكَة، وَذَكَرَهُمْ اللَّهُ فِيمَنْ عِنْدَهُ، وَمَنْ أَبَطْأَ بِهِ عَمَلُهُ لَمْ يُسْرِعْ بِهِ نَسَبُهُ»",
   "source": "رواه مسلم",
   "sharh": "الجزاء من جنس العمل: من فرّج كربة فرّج الله كربته، ومن يسّر يسّر الله عليه، ومن ستر ستره الله، والله في عون العبد ما كان العبد في عون أخيه."
  },
  "en": {
   "title": "Relieving Hardship",
   "from": "Isolation",
   "to": "Support",
   "text": "On the authority of Abu Hurayrah (may Allah be pleased with him) that the Prophet ﷺ said: “Whoever relieves a believer of a hardship of this world, Allah will relieve him of a hardship of the Day of Resurrection. Whoever makes things easy for someone in difficulty, Allah will make things easy for him in this world and the Hereafter. Whoever covers a Muslim's faults, Allah will cover his faults in this world and the Hereafter. Allah helps His servant as long as the servant helps his brother. Whoever takes a path seeking knowledge, Allah makes easy for him a path to Paradise. No people gather in one of the houses of Allah, reciting the Book of Allah and studying it among themselves, except that tranquility descends upon them, mercy covers them, the angels surround them, and Allah mentions them among those with Him. And whoever is slowed down by his deeds will not be hastened by his lineage.”",
   "source": "Muslim",
   "sharh": "You are repaid in kind: whoever relieves a hardship, Allah relieves theirs; whoever makes things easy, Allah makes things easy for them; whoever covers a fault, Allah covers theirs; and Allah helps His servant as long as the servant helps his brother."
  }
 },
 {
  "n": 37,
  "ar": {
   "title": "كتابة الحسنات",
   "from": "اليأس",
   "to": "الرجاء",
   "text": "عَنْ ابْنِ عَبَّاسٍ رَضِيَ اللَّهُ عَنْهُمَا عَنْ رَسُولِ اللَّهِ ﷺ فِيمَا يَرْوِيهِ عَنْ رَبِّهِ تَبَارَكَ وَتَعَالَى، قَالَ: «إنَّ اللَّهَ كَتَبَ الْحَسَنَاتِ وَالسَّيِّئَاتِ، ثُمَّ بَيَّنَ ذَلِكَ، فَمَنْ هَمَّ بِحَسَنَةٍ فَلَمْ يَعْمَلْهَا كَتَبَهَا اللَّهُ عِنْدَهُ حَسَنَةً كَامِلَةً، وَإِنْ هَمَّ بِهَا فَعَمِلَهَا كَتَبَهَا اللَّهُ عِنْدَهُ عَشْرَ حَسَنَاتٍ إلَى سَبْعِمِائَةِ ضِعْفٍ إلَى أَضْعَافٍ كَثِيرَةٍ، وَإِنْ هَمَّ بِسَيِّئَةٍ فَلَمْ يَعْمَلْهَا كَتَبَهَا اللَّهُ عِنْدَهُ حَسَنَةً كَامِلَةً، وَإِنْ هَمَّ بِهَا فَعَمِلَهَا كَتَبَهَا اللَّهُ سَيِّئَةً وَاحِدَةً»",
   "source": "رواه البخاري ومسلم",
   "sharh": "من فضل الله أن الهمّ بالحسنة يُكتب حسنة، وعملها يُكتب بعشر إلى سبعمائة ضعف وأكثر، ومن همّ بسيئة فتركها كُتبت حسنة، وإن عملها كُتبت سيئة واحدة."
  },
  "en": {
   "title": "Good Deeds Are Multiplied",
   "from": "Despair",
   "to": "Hope",
   "text": "On the authority of Ibn ʿAbbas (may Allah be pleased with them both), from the Messenger of Allah ﷺ, among what he narrated from his Lord, Blessed and Exalted: “Allah has written down good deeds and bad deeds, then made that clear. Whoever intends a good deed and does not do it, Allah writes it with Him as one complete good deed. If he intends it and does it, Allah writes it with Him as ten good deeds, up to seven hundred times, up to many times more. And if he intends a bad deed and does not do it, Allah writes it with Him as one complete good deed; and if he intends it and does it, Allah writes it as one bad deed.”",
   "source": "Bukhari and Muslim",
   "sharh": "By Allah's grace, intending a good deed is written as a good deed, and doing it is written as ten up to seven hundred times or more; intending a bad deed and leaving it is written as a good deed, and doing it is written as a single bad deed."
  }
 },
 {
  "n": 38,
  "ar": {
   "title": "أولياء الله",
   "from": "البُعد",
   "to": "القرب",
   "text": "عَنْ أَبِي هُرَيْرَة رَضِيَ اللهُ عَنْهُ قَالَ: قَالَ رَسُول اللَّهِ ﷺ إنَّ اللَّهَ تَعَالَى قَالَ: «مَنْ عَادَى لِي وَلِيًّا فَقْد آذَنْتهُ بِالْحَرْبِ، وَمَا تَقَرَّبَ إلَيَّ عَبْدِي بِشَيْءٍ أَحَبَّ إلَيَّ مِمَّا افْتَرَضْتُهُ عَلَيْهِ، وَلَا يَزَالُ عَبْدِي يَتَقَرَّبُ إلَيَّ بِالنَّوَافِلِ حَتَّى أُحِبَّهُ، فَإِذَا أَحْبَبْتُهُ كُنْت سَمْعَهُ الَّذِي يَسْمَعُ بِهِ، وَبَصَرَهُ الَّذِي يُبْصِرُ بِهِ، وَيَدَهُ الَّتِي يَبْطِشُ بِهَا، وَرِجْلَهُ الَّتِي يَمْشِي بِهَا، وَلَئِنْ سَأَلَنِي لَأُعْطِيَنَّهُ، وَلَئِنْ اسْتَعَاذَنِي لَأُعِيذَنَّهُ»",
   "source": "رواه البخاري",
   "sharh": "حديث قدسي: أحب ما يتقرب به العبد إلى الله الفرائض، ثم يزداد قربًا بالنوافل حتى يحبه الله، فيوفّقه في سمعه وبصره وعمله، ويجيب دعاءه."
  },
  "en": {
   "title": "The Friends of Allah",
   "from": "Distance",
   "to": "Nearness",
   "text": "On the authority of Abu Hurayrah (may Allah be pleased with him), who said: The Messenger of Allah ﷺ said: Allah the Exalted said: “Whoever shows enmity to an ally of Mine, I have declared war against him. My servant does not draw near to Me with anything more beloved to Me than what I have made obligatory upon him, and My servant keeps drawing near to Me with voluntary deeds until I love him. When I love him, I become his hearing with which he hears, his sight with which he sees, his hand with which he strikes, and his foot with which he walks. If he asks Me, I will surely give to him, and if he seeks refuge in Me, I will surely grant him refuge.”",
   "source": "Bukhari",
   "sharh": "A sacred hadith: the most beloved way to draw near to Allah is through the obligations, then through voluntary deeds until Allah loves His servant, guiding his hearing, sight and actions, and answering his prayers."
  }
 },
 {
  "n": 39,
  "ar": {
   "title": "رفع الحرج",
   "from": "الثِّقل",
   "to": "التخفيف",
   "text": "عَنْ ابْنِ عَبَّاسٍ رَضِيَ اللَّهُ عَنْهُمَا أَنَّ رَسُولَ اللَّهِ ﷺ قَالَ: «إنَّ اللَّهَ تَجَاوَزَ لِي عَنْ أُمَّتِي الْخَطَأَ وَالنِّسْيَانَ وَمَا اسْتُكْرِهُوا عَلَيْهِ»",
   "source": "حديث حسن، رواه ابن ماجه والبيهقي وغيرهما",
   "sharh": "من رحمة الله بهذه الأمة أنه وضع عنها الإثم في الخطأ والنسيان وما أُكرهت عليه."
  },
  "en": {
   "title": "Burden Lifted",
   "from": "Heaviness",
   "to": "Relief",
   "text": "On the authority of Ibn ʿAbbas (may Allah be pleased with them both) that the Messenger of Allah ﷺ said: “Allah has pardoned for me my nation's mistakes, forgetfulness, and what they are forced to do.”",
   "source": "A hasan hadith, narrated by Ibn Majah, al-Bayhaqi and others",
   "sharh": "Out of Allah's mercy to this nation, He has pardoned what is done by mistake, out of forgetfulness, or under compulsion."
  }
 },
 {
  "n": 40,
  "ar": {
   "title": "كن غريبًا",
   "from": "التعلّق",
   "to": "الاستعداد",
   "text": "عَنْ ابْن عُمَرَ رَضِيَ اللَّهُ عَنْهُمَا قَالَ: أَخَذَ رَسُولُ اللَّهِ ﷺ بِمَنْكِبِي، وَقَالَ: «كُنْ فِي الدُّنْيَا كَأَنَّك غَرِيبٌ أَوْ عَابِرُ سَبِيلٍ». وَكَانَ ابْنُ عُمَرَ رَضِيَ اللَّهُ عَنْهُمَا يَقُولُ: إذَا أَمْسَيْتَ فَلَا تَنْتَظِرْ الصَّبَاحَ، وَإِذَا أَصْبَحْتَ فَلَا تَنْتَظِرْ الْمَسَاءَ، وَخُذْ مِنْ صِحَّتِك لِمَرَضِك، وَمِنْ حَيَاتِك لِمَوْتِك",
   "source": "رواه البخاري",
   "sharh": "وصية بأن يعيش المسلم في الدنيا كالغريب أو عابر السبيل، لا يطمئن إليها، ويغتنم صحته قبل مرضه، وحياته قبل موته."
  },
  "en": {
   "title": "Be Like a Stranger",
   "from": "Attachment",
   "to": "Readiness",
   "text": "On the authority of Ibn ʿUmar (may Allah be pleased with them both), who said: The Messenger of Allah ﷺ took hold of my shoulder and said: “Be in this world as though you were a stranger or a passer-by.” And Ibn ʿUmar used to say: “When evening comes, do not wait for the morning; and when morning comes, do not wait for the evening. Take from your health for your sickness, and from your life for your death.”",
   "source": "Bukhari",
   "sharh": "Advice to live in this world like a stranger or a passer-by, never settling into it, and to make use of health before sickness and life before death."
  }
 },
 {
  "n": 41,
  "ar": {
   "title": "الهوى تبع",
   "from": "الهوى",
   "to": "الاتباع",
   "text": "عَنْ أَبِي مُحَمَّدٍ عَبْدِ اللَّهِ بْنِ عَمْرِو بْنِ الْعَاصِ رَضِيَ اللَّهُ عَنْهُمَا، قَالَ: قَالَ رَسُولُ اللَّهِ ﷺ «لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يَكُونَ هَوَاهُ تَبَعًا لِمَا جِئْتُ بِهِ»",
   "source": "قال النووي: حديث حسن صحيح، رويناه في كتاب الحجة بإسناد صحيح. وضعّفه بعض العلماء كابن رجب",
   "sharh": "لا يكمل الإيمان حتى تكون رغبات النفس تابعة لما جاء به النبي ﷺ، لا متقدمة عليه."
  },
  "en": {
   "title": "Desires Follow Guidance",
   "from": "Whims",
   "to": "Following",
   "text": "On the authority of Abu Muhammad ʿAbdullah ibn ʿAmr ibn al-ʿAs (may Allah be pleased with them both), who said: The Messenger of Allah ﷺ said: “None of you truly believes until his desires follow what I have brought.”",
   "source": "Al-Nawawi said: hasan sahih, narrated in Kitab al-Hujjah with a sahih chain; some scholars, such as Ibn Rajab, graded it weak",
   "sharh": "Faith is not complete until one's desires follow what the Prophet ﷺ brought, rather than leading the way."
  }
 },
 {
  "n": 42,
  "ar": {
   "title": "سعة المغفرة",
   "from": "اليأس",
   "to": "الأمل",
   "text": "عَنْ أَنَسِ بْنِ مَالِكٍ رَضِيَ اللهُ عَنْهُ قَالَ: سَمِعْت رَسُولَ اللَّهِ ﷺ يَقُولُ: قَالَ اللَّهُ تَعَالَى: «يَا ابْنَ آدَمَ! إِنَّكَ مَا دَعَوْتنِي وَرَجَوْتنِي غَفَرْتُ لَك عَلَى مَا كَانَ مِنْك وَلَا أُبَالِي، يَا ابْنَ آدَمَ! لَوْ بَلَغَتْ ذُنُوبُك عَنَانَ السَّمَاءِ ثُمَّ اسْتَغْفَرْتنِي غَفَرْتُ لَك، يَا ابْنَ آدَمَ! إنَّك لَوْ أتَيْتنِي بِقُرَابِ الْأَرْضِ خَطَايَا ثُمَّ لَقِيتنِي لَا تُشْرِكُ بِي شَيْئًا لَأَتَيْتُك بِقُرَابِهَا مَغْفِرَةً»",
   "source": "رواه الترمذي وقال: حديث حسن صحيح",
   "sharh": "حديث قدسي: مغفرة الله واسعة؛ فالدعاء مع الرجاء، والاستغفار، والتوحيد، أسباب لمغفرة الذنوب مهما كثرت."
  },
  "en": {
   "title": "Vast Forgiveness",
   "from": "Despair",
   "to": "Hope",
   "text": "On the authority of Anas ibn Malik (may Allah be pleased with him), who said: I heard the Messenger of Allah ﷺ say: Allah the Exalted said: “O son of Adam, as long as you call upon Me and hope in Me, I will forgive you for what you have done, and I do not mind. O son of Adam, if your sins were to reach the clouds of the sky and then you sought My forgiveness, I would forgive you. O son of Adam, if you came to Me with sins nearly as great as the earth, and then met Me without associating anything with Me, I would come to you with forgiveness nearly as great.”",
   "source": "Al-Tirmidhi, who said: hasan sahih",
   "sharh": "A sacred hadith: Allah's forgiveness is vast; calling on Him with hope, seeking His forgiveness, and worshipping Him alone are means to forgiveness, however many one's sins."
  }
 }
];
