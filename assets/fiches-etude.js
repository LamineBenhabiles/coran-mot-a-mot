// Repères pédagogiques distincts de la traduction. Chaque ligne contient
// premier verset, dernier verset, titre, résumé, n° du repère arabe, texte de ce verset.
(() => {
const fiches = {
  2: ["Le Livre se présente comme un guide. Comment cette guidée se traduit-elle dans la prière, les liens familiaux et les échanges ?", [
    [1,20,"Trois réactions au Livre","Les uns croient en l’invisible, les autres refusent de croire, d’autres encore disent croire tout en dissimulant leur refus.",2,"ذَٰلِكَ ٱلْكِتَـٰبُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًۭى لِّلْمُتَّقِينَ"],
    [21,29,"Le Créateur et le défi de produire une sourate","La terre et la pluie rappellent les dons du Créateur. Ceux qui doutent du Livre sont invités à produire une sourate semblable.",21,"يَـٰٓأَيُّهَا ٱلنَّاسُ ٱعْبُدُوا۟ رَبَّكُمُ ٱلَّذِى خَلَقَكُمْ وَٱلَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ"],
    [30,39,"Adam apprend les noms et Iblis refuse de se prosterner","Après la faute, Adam reçoit des paroles de son Seigneur, qui accueille son repentir.",30,"وَإِذْ قَالَ رَبُّكَ لِلْمَلَـٰٓئِكَةِ إِنِّى جَاعِلٌۭ فِى ٱلْأَرْضِ خَلِيفَةًۭ ۖ قَالُوٓا۟ أَتَجْعَلُ فِيهَا مَن يُفْسِدُ فِيهَا وَيَسْفِكُ ٱلدِّمَآءَ وَنَحْنُ نُسَبِّحُ بِحَمْدِكَ وَنُقَدِّسُ لَكَ ۖ قَالَ إِنِّىٓ أَعْلَمُ مَا لَا تَعْلَمُونَ"],
    [40,61,"Les enfants d’Israël entre la mer et le désert","Après leur délivrance de Fir‘awn, ils reçoivent la manne et les cailles, puis demandent d’autres aliments.",40,"يَـٰبَنِىٓ إِسْرَٰٓءِيلَ ٱذْكُرُوا۟ نِعْمَتِىَ ٱلَّتِىٓ أَنْعَمْتُ عَلَيْكُمْ وَأَوْفُوا۟ بِعَهْدِىٓ أُوفِ بِعَهْدِكُمْ وَإِيَّـٰىَ فَٱرْهَبُونِ"],
    [62,74,"Moussa et la vache que son peuple doit sacrifier","Les questions se multiplient sur son âge, sa couleur et son travail. Le récit rejoint ensuite celui d’un meurtre dissimulé.",62,"إِنَّ ٱلَّذِينَ ءَامَنُوا۟ وَٱلَّذِينَ هَادُوا۟ وَٱلنَّصَـٰرَىٰ وَٱلصَّـٰبِـِٔينَ مَنْ ءَامَنَ بِٱللَّهِ وَٱلْيَوْمِ ٱلْـَٔاخِرِ وَعَمِلَ صَـٰلِحًۭا فَلَهُمْ أَجْرُهُمْ عِندَ رَبِّهِمْ وَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ"],
    [75,103,"Le pacte, Jibril et l’épreuve de Harout et Marout","Des engagements sont rompus. Le passage évoque la révélation transmise par Jibril et l’épreuve de Harout et Marout.",75,"۞ أَفَتَطْمَعُونَ أَن يُؤْمِنُوا۟ لَكُمْ وَقَدْ كَانَ فَرِيقٌۭ مِّنْهُمْ يَسْمَعُونَ كَلَـٰمَ ٱللَّهِ ثُمَّ يُحَرِّفُونَهُۥ مِنۢ بَعْدِ مَا عَقَلُوهُ وَهُمْ يَعْلَمُونَ"],
    [104,123,"Les signes remplacés et les prétentions au Paradis","Les prétentions exclusives au Paradis sont confrontées à une demande de preuve. L’exemple d’Ibrahim se prépare par le rappel de l’alliance.",104,"يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لَا تَقُولُوا۟ رَٰعِنَا وَقُولُوا۟ ٱنظُرْنَا وَٱسْمَعُوا۟ ۗ وَلِلْكَـٰفِرِينَ عَذَابٌ أَلِيمٌۭ"],
    [124,141,"Ibrahim et Ismaïl élèvent les fondations de la Maison","Tous deux demandent à Allah d’accepter leur œuvre et d’envoyer un messager à leurs descendants.",124,"۞ وَإِذِ ٱبْتَلَىٰٓ إِبْرَٰهِـۧمَ رَبُّهُۥ بِكَلِمَـٰتٍۢ فَأَتَمَّهُنَّ ۖ قَالَ إِنِّى جَاعِلُكَ لِلنَّاسِ إِمَامًۭا ۖ قَالَ وَمِن ذُرِّيَّتِى ۖ قَالَ لَا يَنَالُ عَهْدِى ٱلظَّـٰلِمِينَ"],
    [142,152,"Le changement de direction de la prière","Le Prophète tourne son regard vers le ciel. L’ordre vient de se tourner vers la Mosquée sacrée.",142,"۞ سَيَقُولُ ٱلسُّفَهَآءُ مِنَ ٱلنَّاسِ مَا وَلَّىٰهُمْ عَن قِبْلَتِهِمُ ٱلَّتِى كَانُوا۟ عَلَيْهَا ۚ قُل لِّلَّهِ ٱلْمَشْرِقُ وَٱلْمَغْرِبُ ۚ يَهْدِى مَن يَشَآءُ إِلَىٰ صِرَٰطٍۢ مُّسْتَقِيمٍۢ"],
    [153,167,"La patience dans l’épreuve et les rites de Safa et Marwa","La peur, la faim et les pertes éprouvent les croyants. Ceux qui patientent se rappellent leur retour à Allah.",153,"يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱسْتَعِينُوا۟ بِٱلصَّبْرِ وَٱلصَّلَوٰةِ ۚ إِنَّ ٱللَّهَ مَعَ ٱلصَّـٰبِرِينَ"],
    [168,176,"Mangez de ce qui est licite","Les interdits alimentaires sont précisés avec une exception pour celui que la nécessité contraint.",168,"يَـٰٓأَيُّهَا ٱلنَّاسُ كُلُوا۟ مِمَّا فِى ٱلْأَرْضِ حَلَـٰلًۭا طَيِّبًۭا وَلَا تَتَّبِعُوا۟ خُطُوَٰتِ ٱلشَّيْطَـٰنِ ۚ إِنَّهُۥ لَكُمْ عَدُوٌّۭ مُّبِينٌ"],
    [177,182,"La vraie piété, le talion et le testament","La piété dépasse l’orientation du visage. Elle se manifeste aussi dans le don aux proches et la fidélité aux engagements.",179,"وَلَكُمْ فِى ٱلْقِصَاصِ حَيَوٰةٌۭ يَـٰٓأُو۟لِى ٱلْأَلْبَـٰبِ لَعَلَّكُمْ تَتَّقُونَ"],
    [183,188,"Le jeûne du Ramadan","Le mois de la révélation est celui du jeûne. Le passage précise les dispenses, les limites de la journée et la proximité d’Allah.",183,"يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ كُتِبَ عَلَيْكُمُ ٱلصِّيَامُ كَمَا كُتِبَ عَلَى ٱلَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ"],
    [189,195,"Les croissants de lune et les limites du combat","Les croissants de lune servent de repères pour le pèlerinage. Dans le conflit, la transgression est interdite.",189,"۞ يَسْـَٔلُونَكَ عَنِ ٱلْأَهِلَّةِ ۖ قُلْ هِىَ مَوَٰقِيتُ لِلنَّاسِ وَٱلْحَجِّ ۗ وَلَيْسَ ٱلْبِرُّ بِأَن تَأْتُوا۟ ٱلْبُيُوتَ مِن ظُهُورِهَا وَلَـٰكِنَّ ٱلْبِرَّ مَنِ ٱتَّقَىٰ ۗ وَأْتُوا۟ ٱلْبُيُوتَ مِنْ أَبْوَٰبِهَا ۚ وَٱتَّقُوا۟ ٱللَّهَ لَعَلَّكُمْ تُفْلِحُونَ"],
    [196,203,"Le pèlerinage de ‘Arafat aux jours de rappel","De ‘Arafat aux jours de rappel, les pèlerins sont invités à se souvenir d’Allah et à demander le bien ici-bas et dans l’au-delà.",197,"ٱلْحَجُّ أَشْهُرٌۭ مَّعْلُومَـٰتٌۭ ۚ فَمَن فَرَضَ فِيهِنَّ ٱلْحَجَّ فَلَا رَفَثَ وَلَا فُسُوقَ وَلَا جِدَالَ فِى ٱلْحَجِّ ۗ وَمَا تَفْعَلُوا۟ مِنْ خَيْرٍۢ يَعْلَمْهُ ٱللَّهُ ۗ وَتَزَوَّدُوا۟ فَإِنَّ خَيْرَ ٱلزَّادِ ٱلتَّقْوَىٰ ۚ وَٱتَّقُونِ يَـٰٓأُو۟لِى ٱلْأَلْبَـٰبِ"],
    [204,218,"Le beau discours et les actes destructeurs","Un homme séduit par ses paroles puis détruit récoltes et bétail. Un autre donne de lui-même pour plaire à Allah.",204,"وَمِنَ ٱلنَّاسِ مَن يُعْجِبُكَ قَوْلُهُۥ فِى ٱلْحَيَوٰةِ ٱلدُّنْيَا وَيُشْهِدُ ٱللَّهَ عَلَىٰ مَا فِى قَلْبِهِۦ وَهُوَ أَلَدُّ ٱلْخِصَامِ"],
    [219,242,"Les questions sur le vin, les orphelins et la vie conjugale","Du soin des orphelins à la séparation des époux, les réponses précisent comment préserver les droits de chacun.",219,"۞ يَسْـَٔلُونَكَ عَنِ ٱلْخَمْرِ وَٱلْمَيْسِرِ ۖ قُلْ فِيهِمَآ إِثْمٌۭ كَبِيرٌۭ وَمَنَـٰفِعُ لِلنَّاسِ وَإِثْمُهُمَآ أَكْبَرُ مِن نَّفْعِهِمَا ۗ وَيَسْـَٔلُونَكَ مَاذَا يُنفِقُونَ قُلِ ٱلْعَفْوَ ۗ كَذَٰلِكَ يُبَيِّنُ ٱللَّهُ لَكُمُ ٱلْـَٔايَـٰتِ لَعَلَّكُمْ تَتَفَكَّرُونَ"],
    [243,252,"Talout éprouve son armée au bord d’une rivière","Un petit groupe persévère face à Jalout. Daoud tue Jalout et reçoit la royauté et la sagesse.",243,"۞ أَلَمْ تَرَ إِلَى ٱلَّذِينَ خَرَجُوا۟ مِن دِيَـٰرِهِمْ وَهُمْ أُلُوفٌ حَذَرَ ٱلْمَوْتِ فَقَالَ لَهُمُ ٱللَّهُ مُوتُوا۟ ثُمَّ أَحْيَـٰهُمْ ۚ إِنَّ ٱللَّهَ لَذُو فَضْلٍ عَلَى ٱلنَّاسِ وَلَـٰكِنَّ أَكْثَرَ ٱلنَّاسِ لَا يَشْكُرُونَ"],
    [253,257,"Le verset du Trône et la liberté de croire","Le verset du Trône décrit Celui que ni somnolence ni sommeil ne saisissent. Puis vient le refus de la contrainte en religion.",254,"يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓا۟ أَنفِقُوا۟ مِمَّا رَزَقْنَـٰكُم مِّن قَبْلِ أَن يَأْتِىَ يَوْمٌۭ لَّا بَيْعٌۭ فِيهِ وَلَا خُلَّةٌۭ وَلَا شَفَـٰعَةٌۭ ۗ وَٱلْكَـٰفِرُونَ هُمُ ٱلظَّـٰلِمُونَ"],
    [258,260,"Ibrahim et les quatre oiseaux","Après le récit de la cité en ruine, Ibrahim demande comment Allah rend la vie aux morts pour apaiser son cœur.",260,"وَإِذْ قَالَ إِبْرَٰهِـۧمُ رَبِّ أَرِنِى كَيْفَ تُحْىِ ٱلْمَوْتَىٰ ۖ قَالَ أَوَلَمْ تُؤْمِن ۖ قَالَ بَلَىٰ وَلَـٰكِن لِّيَطْمَئِنَّ قَلْبِى ۖ قَالَ فَخُذْ أَرْبَعَةًۭ مِّنَ ٱلطَّيْرِ فَصُرْهُنَّ إِلَيْكَ ثُمَّ ٱجْعَلْ عَلَىٰ كُلِّ جَبَلٍۢ مِّنْهُنَّ جُزْءًۭا ثُمَّ ٱدْعُهُنَّ يَأْتِينَكَ سَعْيًۭا ۚ وَٱعْلَمْ أَنَّ ٱللَّهَ عَزِيزٌ حَكِيمٌۭ"],
    [261,274,"Le grain qui donne sept épis et le don sans reproche","Un grain donne sept épis. Le reproche et la blessure peuvent faire perdre au don sa récompense.",261,"مَّثَلُ ٱلَّذِينَ يُنفِقُونَ أَمْوَٰلَهُمْ فِى سَبِيلِ ٱللَّهِ كَمَثَلِ حَبَّةٍ أَنۢبَتَتْ سَبْعَ سَنَابِلَ فِى كُلِّ سُنۢبُلَةٍۢ مِّا۟ئَةُ حَبَّةٍۢ ۗ وَٱللَّهُ يُضَـٰعِفُ لِمَن يَشَآءُ ۗ وَٱللَّهُ وَٰسِعٌ عَلِيمٌ"],
    [275,281,"L'intérêt usuraire","La vente est distinguée de l’usure. Le créancier est invité à accorder un délai au débiteur en difficulté.",276,"يَمْحَقُ ٱللَّهُ ٱلرِّبَوٰا۟ وَيُرْبِى ٱلصَّدَقَـٰتِ ۗ وَٱللَّهُ لَا يُحِبُّ كُلَّ كَفَّارٍ أَثِيمٍ"],
    [282,283,"La dette et le témoignage","Pour une dette à terme, le texte précise le rôle du rédacteur, des témoins et du gage en voyage.",283,"۞ وَإِن كُنتُمْ عَلَىٰ سَفَرٍۢ وَلَمْ تَجِدُوا۟ كَاتِبًۭا فَرِهَـٰنٌۭ مَّقْبُوضَةٌۭ ۖ فَإِنْ أَمِنَ بَعْضُكُم بَعْضًۭا فَلْيُؤَدِّ ٱلَّذِى ٱؤْتُمِنَ أَمَـٰنَتَهُۥ وَلْيَتَّقِ ٱللَّهَ رَبَّهُۥ ۗ وَلَا تَكْتُمُوا۟ ٱلشَّهَـٰدَةَ ۚ وَمَن يَكْتُمْهَا فَإِنَّهُۥٓ ءَاثِمٌۭ قَلْبُهُۥ ۗ وَٱللَّهُ بِمَا تَعْمَلُونَ عَلِيمٌۭ"],
    [284,286,"La foi du Messager et la prière des croyants","Après avoir affirmé leur foi, les croyants demandent pardon, miséricorde et protection contre les charges trop lourdes.",284,"لِّلَّهِ مَا فِى ٱلسَّمَـٰوَٰتِ وَمَا فِى ٱلْأَرْضِ ۗ وَإِن تُبْدُوا۟ مَا فِىٓ أَنفُسِكُمْ أَوْ تُخْفُوهُ يُحَاسِبْكُم بِهِ ٱللَّهُ ۖ فَيَغْفِرُ لِمَن يَشَآءُ وَيُعَذِّبُ مَن يَشَآءُ ۗ وَٱللَّهُ عَلَىٰ كُلِّ شَىْءٍۢ قَدِيرٌ"]
  ]],
  3: ["De la famille d’Imran à l’épreuve du jour où les deux troupes se rencontrèrent, observe comment la confiance en Allah s’exprime dans les invocations et dans l’adversité.", [
    [1,9,"Les versets clairs et ceux dont le sens prête à discussion","Les versets clairs donnent les repères du Livre. Face aux passages plus difficiles, certains cherchent la discorde. Ceux qui ont du savoir demandent à Allah de garder leur cœur sur le droit chemin.",2,"ٱللَّهُ لَآ إِلَـٰهَ إِلَّا هُوَ ٱلْحَىُّ ٱلْقَيُّومُ"],
    [10,32,"Allah donne et retire la royauté","La royauté passe d’une main à l’autre par la volonté d’Allah. L’amour d’Allah se traduit par le fait de suivre le Messager.",10,"إِنَّ ٱلَّذِينَ كَفَرُوا۟ لَن تُغْنِىَ عَنْهُمْ أَمْوَٰلُهُمْ وَلَآ أَوْلَـٰدُهُم مِّنَ ٱللَّهِ شَيْـًۭٔا ۖ وَأُو۟لَـٰٓئِكَ هُمْ وَقُودُ ٱلنَّارِ"],
    [33,41,"Maryam au sanctuaire et l’invocation de Zakariya","En découvrant auprès de Maryam une nourriture inattendue, Zakariya demande une descendance et reçoit l’annonce de Yahya.",33,"۞ إِنَّ ٱللَّهَ ٱصْطَفَىٰٓ ءَادَمَ وَنُوحًۭا وَءَالَ إِبْرَٰهِيمَ وَءَالَ عِمْرَٰنَ عَلَى ٱلْعَـٰلَمِينَ"],
    [42,63,"Maryam reçoit l’annonce d’Issa","L’annonce d’un fils sans père conduit au récit des signes d’Issa et à la comparaison avec la création d’Adam.",42,"وَإِذْ قَالَتِ ٱلْمَلَـٰٓئِكَةُ يَـٰمَرْيَمُ إِنَّ ٱللَّهَ ٱصْطَفَىٰكِ وَطَهَّرَكِ وَٱصْطَفَىٰكِ عَلَىٰ نِسَآءِ ٱلْعَـٰلَمِينَ"],
    [64,101,"Ibrahim et la parole commune aux gens du Livre","Ibrahim a vécu avant la Torah et l’Évangile. Les gens du Livre sont invités à une parole commune.",64,"قُلْ يَـٰٓأَهْلَ ٱلْكِتَـٰبِ تَعَالَوْا۟ إِلَىٰ كَلِمَةٍۢ سَوَآءٍۭ بَيْنَنَا وَبَيْنَكُمْ أَلَّا نَعْبُدَ إِلَّا ٱللَّهَ وَلَا نُشْرِكَ بِهِۦ شَيْـًۭٔا وَلَا يَتَّخِذَ بَعْضُنَا بَعْضًا أَرْبَابًۭا مِّن دُونِ ٱللَّهِ ۚ فَإِن تَوَلَّوْا۟ فَقُولُوا۟ ٱشْهَدُوا۟ بِأَنَّا مُسْلِمُونَ"],
    [102,120,"Cramponnez-vous au câble d'Allah","Ceux qui étaient ennemis sont devenus frères. Le rappel de ce bienfait accompagne l’appel à l’unité.",102,"يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱتَّقُوا۟ ٱللَّهَ حَقَّ تُقَاتِهِۦ وَلَا تَمُوتُنَّ إِلَّا وَأَنتُم مُّسْلِمُونَ"],
    [121,129,"Le secours reçu à Badr","Le souvenir d’une victoire en situation de faiblesse rappelle que le secours appartient à Allah.",121,"وَإِذْ غَدَوْتَ مِنْ أَهْلِكَ تُبَوِّئُ ٱلْمُؤْمِنِينَ مَقَـٰعِدَ لِلْقِتَالِ ۗ وَٱللَّهُ سَمِيعٌ عَلِيمٌ"],
    [130,151,"Le pardon et l’épreuve de la blessure","Les croyants sont invités à maîtriser leur colère et à pardonner. Les revers les éprouvent à leur tour.",130,"يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لَا تَأْكُلُوا۟ ٱلرِّبَوٰٓا۟ أَضْعَـٰفًۭا مُّضَـٰعَفَةًۭ ۖ وَٱتَّقُوا۟ ٱللَّهَ لَعَلَّكُمْ تُفْلِحُونَ"],
    [152,175,"Après le revers, le pardon et le sort des martyrs","La désobéissance et la dispersion sont rappelées. Le Prophète est invité à pardonner et à consulter ses compagnons.",153,"۞ إِذْ تُصْعِدُونَ وَلَا تَلْوُۥنَ عَلَىٰٓ أَحَدٍۢ وَٱلرَّسُولُ يَدْعُوكُمْ فِىٓ أُخْرَىٰكُمْ فَأَثَـٰبَكُمْ غَمًّۢا بِغَمٍّۢ لِّكَيْلَا تَحْزَنُوا۟ عَلَىٰ مَا فَاتَكُمْ وَلَا مَآ أَصَـٰبَكُمْ ۗ وَٱللَّهُ خَبِيرٌۢ بِمَا تَعْمَلُونَ"],
    [176,189,"Toute âme goûtera la mort","Les épreuves touchent les biens et les personnes. La réussite se mesure au sort final de chacun.",176,"وَلَا يَحْزُنكَ ٱلَّذِينَ يُسَـٰرِعُونَ فِى ٱلْكُفْرِ ۚ إِنَّهُمْ لَن يَضُرُّوا۟ ٱللَّهَ شَيْـًۭٔا ۗ يُرِيدُ ٱللَّهُ أَلَّا يَجْعَلَ لَهُمْ حَظًّۭا فِى ٱلْـَٔاخِرَةِ ۖ وَلَهُمْ عَذَابٌ عَظِيمٌ"],
    [190,200,"Les invocations de ceux qui méditent sur la création","En observant le ciel et la terre, ils se souviennent d’Allah debout, assis et couchés, puis implorent Son pardon.",190,"إِنَّ فِى خَلْقِ ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضِ وَٱخْتِلَـٰفِ ٱلَّيْلِ وَٱلنَّهَارِ لَـَٔايَـٰتٍۢ لِّأُو۟لِى ٱلْأَلْبَـٰبِ"]
  ]],
  4: ["La justice commence au foyer. Elle s’étend aux biens confiés, aux jugements et au témoignage, même contre soi-même.", [
    [1,14,"Les biens des orphelins et les parts d’héritage","Les biens des orphelins doivent leur être rendus. Les parts successorales sont précisées selon les liens familiaux.",1,"يَـٰٓأَيُّهَا ٱلنَّاسُ ٱتَّقُوا۟ رَبَّكُمُ ٱلَّذِى خَلَقَكُم مِّن نَّفْسٍۢ وَٰحِدَةٍۢ وَخَلَقَ مِنْهَا زَوْجَهَا وَبَثَّ مِنْهُمَا رِجَالًۭا كَثِيرًۭا وَنِسَآءًۭ ۚ وَٱتَّقُوا۟ ٱللَّهَ ٱلَّذِى تَسَآءَلُونَ بِهِۦ وَٱلْأَرْحَامَ ۚ إِنَّ ٱللَّهَ كَانَ عَلَيْكُمْ رَقِيبًۭا"],
    [15,28,"Les unions interdites et la dot des épouses","Les unions interdites sont énumérées et le droit des femmes à leur dot est rappelé.",15,"وَٱلَّـٰتِى يَأْتِينَ ٱلْفَـٰحِشَةَ مِن نِّسَآئِكُمْ فَٱسْتَشْهِدُوا۟ عَلَيْهِنَّ أَرْبَعَةًۭ مِّنكُمْ ۖ فَإِن شَهِدُوا۟ فَأَمْسِكُوهُنَّ فِى ٱلْبُيُوتِ حَتَّىٰ يَتَوَفَّىٰهُنَّ ٱلْمَوْتُ أَوْ يَجْعَلَ ٱللَّهُ لَهُنَّ سَبِيلًۭا"],
    [29,42,"Les biens, la famille et les voisins","Le commerce suppose le consentement. En cas de rupture entre époux, un arbitre de chaque famille peut intervenir.",29,"يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لَا تَأْكُلُوٓا۟ أَمْوَٰلَكُم بَيْنَكُم بِٱلْبَـٰطِلِ إِلَّآ أَن تَكُونَ تِجَـٰرَةً عَن تَرَاضٍۢ مِّنكُمْ ۚ وَلَا تَقْتُلُوٓا۟ أَنفُسَكُمْ ۚ إِنَّ ٱللَّهَ كَانَ بِكُمْ رَحِيمًۭا"],
    [43,57,"La purification avant la prière","En l’absence d’eau, le texte prévoit une purification avec une terre pure. Il évoque ensuite ceux qui déforment les paroles.",44,"أَلَمْ تَرَ إِلَى ٱلَّذِينَ أُوتُوا۟ نَصِيبًۭا مِّنَ ٱلْكِتَـٰبِ يَشْتَرُونَ ٱلضَّلَـٰلَةَ وَيُرِيدُونَ أَن تَضِلُّوا۟ ٱلسَّبِيلَ"],
    [58,70,"Les dépôts et le jugement équitable","Les biens confiés reviennent à leurs propriétaires. Les différends doivent être rapportés à Allah et au Messager.",58,"۞ إِنَّ ٱللَّهَ يَأْمُرُكُمْ أَن تُؤَدُّوا۟ ٱلْأَمَـٰنَـٰتِ إِلَىٰٓ أَهْلِهَا وَإِذَا حَكَمْتُم بَيْنَ ٱلنَّاسِ أَن تَحْكُمُوا۟ بِٱلْعَدْلِ ۚ إِنَّ ٱللَّهَ نِعِمَّا يَعِظُكُم بِهِۦٓ ۗ إِنَّ ٱللَّهَ كَانَ سَمِيعًۢا بَصِيرًۭا"],
    [71,104,"Le sort des opprimés et la prière en voyage","Le passage évoque les personnes empêchées de partir et la manière de préserver la prière en situation de danger.",71,"يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ خُذُوا۟ حِذْرَكُمْ فَٱنفِرُوا۟ ثُبَاتٍ أَوِ ٱنفِرُوا۟ جَمِيعًۭا"],
    [105,126,"Le jugement et les conversations secrètes","Le texte met en garde contre la défense du traître et valorise les échanges qui réconcilient les gens.",105,"إِنَّآ أَنزَلْنَآ إِلَيْكَ ٱلْكِتَـٰبَ بِٱلْحَقِّ لِتَحْكُمَ بَيْنَ ٱلنَّاسِ بِمَآ أَرَىٰكَ ٱللَّهُ ۚ وَلَا تَكُن لِّلْخَآئِنِينَ خَصِيمًۭا"],
    [127,134,"Les droits des femmes et l’équité entre épouses","Quand une épouse craint l’éloignement de son mari, une conciliation est possible. Le texte met en garde contre l’abandon d’une épouse.",128,"وَإِنِ ٱمْرَأَةٌ خَافَتْ مِنۢ بَعْلِهَا نُشُوزًا أَوْ إِعْرَاضًۭا فَلَا جُنَاحَ عَلَيْهِمَآ أَن يُصْلِحَا بَيْنَهُمَا صُلْحًۭا ۚ وَٱلصُّلْحُ خَيْرٌۭ ۗ وَأُحْضِرَتِ ٱلْأَنفُسُ ٱلشُّحَّ ۚ وَإِن تُحْسِنُوا۟ وَتَتَّقُوا۟ فَإِنَّ ٱللَّهَ كَانَ بِمَا تَعْمَلُونَ خَبِيرًۭا"],
    [135,152,"Témoigner avec justice, même contre soi-même","Le témoin doit rester équitable même contre ses proches, que la personne concernée soit riche ou pauvre.",136,"يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓا۟ ءَامِنُوا۟ بِٱللَّهِ وَرَسُولِهِۦ وَٱلْكِتَـٰبِ ٱلَّذِى نَزَّلَ عَلَىٰ رَسُولِهِۦ وَٱلْكِتَـٰبِ ٱلَّذِىٓ أَنزَلَ مِن قَبْلُ ۚ وَمَن يَكْفُرْ بِٱللَّهِ وَمَلَـٰٓئِكَتِهِۦ وَكُتُبِهِۦ وَرُسُلِهِۦ وَٱلْيَوْمِ ٱلْـَٔاخِرِ فَقَدْ ضَلَّ ضَلَـٰلًۢا بَعِيدًا"],
    [153,162,"Les gens du Livre et le sort d’Issa","Le texte rappelle les ruptures de l’alliance et rejette l’affirmation selon laquelle ils auraient tué et crucifié Issa.",154,"وَرَفَعْنَا فَوْقَهُمُ ٱلطُّورَ بِمِيثَـٰقِهِمْ وَقُلْنَا لَهُمُ ٱدْخُلُوا۟ ٱلْبَابَ سُجَّدًۭا وَقُلْنَا لَهُمْ لَا تَعْدُوا۟ فِى ٱلسَّبْتِ وَأَخَذْنَا مِنْهُم مِّيثَـٰقًا غَلِيظًۭا"],
    [163,176,"Les messagers et le statut d’Issa","La révélation s’inscrit dans une succession de messagers. Issa est présenté comme messager d’Allah avant une dernière règle successorale.",163,"۞ إِنَّآ أَوْحَيْنَآ إِلَيْكَ كَمَآ أَوْحَيْنَآ إِلَىٰ نُوحٍۢ وَٱلنَّبِيِّـۧنَ مِنۢ بَعْدِهِۦ ۚ وَأَوْحَيْنَآ إِلَىٰٓ إِبْرَٰهِيمَ وَإِسْمَـٰعِيلَ وَإِسْحَـٰقَ وَيَعْقُوبَ وَٱلْأَسْبَاطِ وَعِيسَىٰ وَأَيُّوبَ وَيُونُسَ وَهَـٰرُونَ وَسُلَيْمَـٰنَ ۚ وَءَاتَيْنَا دَاوُۥدَ زَبُورًۭا"]
  ]],
  5: ["Du respect des engagements à la table demandée par les disciples d’Issa, que signifie rester fidèle aux dons reçus ?", [
    [1,5,"Les engagements, les aliments et les rites","La sourate s’ouvre sur la parole donnée. Elle montre d’emblée ce qu’elle exige, jusque dans le choix des aliments et le respect des rites.",1,"يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓا۟ أَوْفُوا۟ بِٱلْعُقُودِ ۚ أُحِلَّتْ لَكُم بَهِيمَةُ ٱلْأَنْعَـٰمِ إِلَّا مَا يُتْلَىٰ عَلَيْكُمْ غَيْرَ مُحِلِّى ٱلصَّيْدِ وَأَنتُمْ حُرُمٌ ۗ إِنَّ ٱللَّهَ يَحْكُمُ مَا يُرِيدُ"],
    [6,11,"Les ablutions et la justice envers ses adversaires","Après les règles du repas viennent celles de la prière. L’eau prépare le corps à prier. La fidélité à l’engagement se vérifie aussi quand il faut être juste envers un adversaire.",7,"وَٱذْكُرُوا۟ نِعْمَةَ ٱللَّهِ عَلَيْكُمْ وَمِيثَـٰقَهُ ٱلَّذِى وَاثَقَكُم بِهِۦٓ إِذْ قُلْتُمْ سَمِعْنَا وَأَطَعْنَا ۖ وَٱتَّقُوا۟ ٱللَّهَ ۚ إِنَّ ٱللَّهَ عَلِيمٌۢ بِذَاتِ ٱلصُّدُورِ"],
    [12,26,"Moussa et le refus d’entrer en Terre sainte","Après le rappel des alliances, le peuple de Moussa refuse d’entrer par crainte des habitants.",14,"وَمِنَ ٱلَّذِينَ قَالُوٓا۟ إِنَّا نَصَـٰرَىٰٓ أَخَذْنَا مِيثَـٰقَهُمْ فَنَسُوا۟ حَظًّۭا مِّمَّا ذُكِّرُوا۟ بِهِۦ فَأَغْرَيْنَا بَيْنَهُمُ ٱلْعَدَاوَةَ وَٱلْبَغْضَآءَ إِلَىٰ يَوْمِ ٱلْقِيَـٰمَةِ ۚ وَسَوْفَ يُنَبِّئُهُمُ ٱللَّهُ بِمَا كَانُوا۟ يَصْنَعُونَ"],
    [27,40,"Les deux fils d’Adam et le corbeau","Une offrande est acceptée et l’autre refusée. Après le meurtre de son frère, un fils d’Adam voit un corbeau creuser le sol.",27,"۞ وَٱتْلُ عَلَيْهِمْ نَبَأَ ٱبْنَىْ ءَادَمَ بِٱلْحَقِّ إِذْ قَرَّبَا قُرْبَانًۭا فَتُقُبِّلَ مِنْ أَحَدِهِمَا وَلَمْ يُتَقَبَّلْ مِنَ ٱلْـَٔاخَرِ قَالَ لَأَقْتُلَنَّكَ ۖ قَالَ إِنَّمَا يَتَقَبَّلُ ٱللَّهُ مِنَ ٱلْمُتَّقِينَ"],
    [41,50,"La Torah, l’Évangile et le Coran","Le passage retrace la succession des Livres et appelle à rivaliser dans les bonnes œuvres.",42,"سَمَّـٰعُونَ لِلْكَذِبِ أَكَّـٰلُونَ لِلسُّحْتِ ۚ فَإِن جَآءُوكَ فَٱحْكُم بَيْنَهُمْ أَوْ أَعْرِضْ عَنْهُمْ ۖ وَإِن تُعْرِضْ عَنْهُمْ فَلَن يَضُرُّوكَ شَيْـًۭٔا ۖ وَإِنْ حَكَمْتَ فَٱحْكُم بَيْنَهُم بِٱلْقِسْطِ ۚ إِنَّ ٱللَّهَ يُحِبُّ ٱلْمُقْسِطِينَ"],
    [51,66,"Les alliances et la dérision de la foi","Le texte met en garde contre ceux qui tournent la religion et l’appel à la prière en dérision.",51,"۞ يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لَا تَتَّخِذُوا۟ ٱلْيَهُودَ وَٱلنَّصَـٰرَىٰٓ أَوْلِيَآءَ ۘ بَعْضُهُمْ أَوْلِيَآءُ بَعْضٍۢ ۚ وَمَن يَتَوَلَّهُم مِّنكُمْ فَإِنَّهُۥ مِنْهُمْ ۗ إِنَّ ٱللَّهَ لَا يَهْدِى ٱلْقَوْمَ ٱلظَّـٰلِمِينَ"],
    [67,86,"La mission du Messager et le statut d’Issa, fils de Maryam","Le Messie et sa mère mangeaient tous deux de la nourriture. Le texte rappelle aussi la réaction de ceux qui pleurent en entendant la révélation.",67,"۞ يَـٰٓأَيُّهَا ٱلرَّسُولُ بَلِّغْ مَآ أُنزِلَ إِلَيْكَ مِن رَّبِّكَ ۖ وَإِن لَّمْ تَفْعَلْ فَمَا بَلَّغْتَ رِسَالَتَهُۥ ۚ وَٱللَّهُ يَعْصِمُكَ مِنَ ٱلنَّاسِ ۗ إِنَّ ٱللَّهَ لَا يَهْدِى ٱلْقَوْمَ ٱلْكَـٰفِرِينَ"],
    [87,108,"Les serments, les boissons enivrantes et la chasse","Le passage distingue les bonnes choses permises des pratiques interdites et précise le témoignage à l’approche de la mort.",87,"يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لَا تُحَرِّمُوا۟ طَيِّبَـٰتِ مَآ أَحَلَّ ٱللَّهُ لَكُمْ وَلَا تَعْتَدُوٓا۟ ۚ إِنَّ ٱللَّهَ لَا يُحِبُّ ٱلْمُعْتَدِينَ"],
    [109,120,"Issa et la table descendue du ciel","Les disciples demandent un signe pour rassurer leur cœur. Allah interroge ensuite Issa sur ce qu’il a enseigné.",109,"۞ يَوْمَ يَجْمَعُ ٱللَّهُ ٱلرُّسُلَ فَيَقُولُ مَاذَآ أُجِبْتُمْ ۖ قَالُوا۟ لَا عِلْمَ لَنَآ ۖ إِنَّكَ أَنتَ عَلَّـٰمُ ٱلْغُيُوبِ"]
  ]],
  6: ["Le ciel, les récoltes et les troupeaux posent une même question. Qui crée, pourvoit et décide de ce qui est permis ?", [
    [1,11,"Celui qui a créé les cieux et la terre","La création de la lumière et des ténèbres contraste avec le refus des signes par ceux qui s’en détournent.",1,"ٱلْحَمْدُ لِلَّهِ ٱلَّذِى خَلَقَ ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضَ وَجَعَلَ ٱلظُّلُمَـٰتِ وَٱلنُّورَ ۖ ثُمَّ ٱلَّذِينَ كَفَرُوا۟ بِرَبِّهِمْ يَعْدِلُونَ"],
    [12,32,"À qui appartiennent les cieux et la terre ?","Ceux qui attribuaient des associés à Allah sont interrogés sur ce qu’ils invoquaient.",12,"قُل لِّمَن مَّا فِى ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضِ ۖ قُل لِّلَّهِ ۚ كَتَبَ عَلَىٰ نَفْسِهِ ٱلرَّحْمَةَ ۚ لَيَجْمَعَنَّكُمْ إِلَىٰ يَوْمِ ٱلْقِيَـٰمَةِ لَا رَيْبَ فِيهِ ۚ ٱلَّذِينَ خَسِرُوٓا۟ أَنفُسَهُمْ فَهُمْ لَا يُؤْمِنُونَ"],
    [33,58,"Les animaux forment des communautés","Même les oiseaux sont évoqués. Les messagers annoncent et avertissent, sans prétendre connaître l’invisible.",33,"قَدْ نَعْلَمُ إِنَّهُۥ لَيَحْزُنُكَ ٱلَّذِى يَقُولُونَ ۖ فَإِنَّهُمْ لَا يُكَذِّبُونَكَ وَلَـٰكِنَّ ٱلظَّـٰلِمِينَ بِـَٔايَـٰتِ ٱللَّهِ يَجْحَدُونَ"],
    [59,73,"La feuille qui tombe et le sommeil de la nuit","Allah connaît chaque feuille qui tombe. Il reprend les âmes pendant le sommeil et connaît les actes du jour.",59,"۞ وَعِندَهُۥ مَفَاتِحُ ٱلْغَيْبِ لَا يَعْلَمُهَآ إِلَّا هُوَ ۚ وَيَعْلَمُ مَا فِى ٱلْبَرِّ وَٱلْبَحْرِ ۚ وَمَا تَسْقُطُ مِن وَرَقَةٍ إِلَّا يَعْلَمُهَا وَلَا حَبَّةٍۢ فِى ظُلُمَـٰتِ ٱلْأَرْضِ وَلَا رَطْبٍۢ وَلَا يَابِسٍ إِلَّا فِى كِتَـٰبٍۢ مُّبِينٍۢ"],
    [74,90,"Ibrahim face à l’étoile, à la lune et au soleil","Chaque astre disparaît. Ibrahim se tourne vers Celui qui a créé les cieux et la terre.",74,"۞ وَإِذْ قَالَ إِبْرَٰهِيمُ لِأَبِيهِ ءَازَرَ أَتَتَّخِذُ أَصْنَامًا ءَالِهَةً ۖ إِنِّىٓ أَرَىٰكَ وَقَوْمَكَ فِى ضَلَـٰلٍۢ مُّبِينٍۢ"],
    [91,110,"Le grain qui s’ouvre, l’aube et les fruits","Le passage invite à regarder la formation des fruits et leur maturation, parmi les signes du Créateur.",92,"وَهَـٰذَا كِتَـٰبٌ أَنزَلْنَـٰهُ مُبَارَكٌۭ مُّصَدِّقُ ٱلَّذِى بَيْنَ يَدَيْهِ وَلِتُنذِرَ أُمَّ ٱلْقُرَىٰ وَمَنْ حَوْلَهَا ۚ وَٱلَّذِينَ يُؤْمِنُونَ بِٱلْـَٔاخِرَةِ يُؤْمِنُونَ بِهِۦ ۖ وَهُمْ عَلَىٰ صَلَاتِهِمْ يُحَافِظُونَ"],
    [111,135,"Les obstacles à la foi et la poitrine ouverte à l’islam","Le texte oppose celui qui reçoit une lumière pour marcher parmi les gens à celui qui reste dans les ténèbres.",111,"۞ وَلَوْ أَنَّنَا نَزَّلْنَآ إِلَيْهِمُ ٱلْمَلَـٰٓئِكَةَ وَكَلَّمَهُمُ ٱلْمَوْتَىٰ وَحَشَرْنَا عَلَيْهِمْ كُلَّ شَىْءٍۢ قُبُلًۭا مَّا كَانُوا۟ لِيُؤْمِنُوٓا۟ إِلَّآ أَن يَشَآءَ ٱللَّهُ وَلَـٰكِنَّ أَكْثَرَهُمْ يَجْهَلُونَ"],
    [136,150,"Les interdits inventés sur les récoltes et les troupeaux","Les parts réservées aux associés et les distinctions entre animaux sont confrontées à une demande de preuve.",136,"وَجَعَلُوا۟ لِلَّهِ مِمَّا ذَرَأَ مِنَ ٱلْحَرْثِ وَٱلْأَنْعَـٰمِ نَصِيبًۭا فَقَالُوا۟ هَـٰذَا لِلَّهِ بِزَعْمِهِمْ وَهَـٰذَا لِشُرَكَآئِنَا ۖ فَمَا كَانَ لِشُرَكَآئِهِمْ فَلَا يَصِلُ إِلَى ٱللَّهِ ۖ وَمَا كَانَ لِلَّهِ فَهُوَ يَصِلُ إِلَىٰ شُرَكَآئِهِمْ ۗ سَآءَ مَا يَحْكُمُونَ"],
    [151,157,"Les commandements du droit chemin","Le passage réunit le respect des parents, la protection de la vie, les biens de l’orphelin et la justesse des mesures.",153,"وَأَنَّ هَـٰذَا صِرَٰطِى مُسْتَقِيمًۭا فَٱتَّبِعُوهُ ۖ وَلَا تَتَّبِعُوا۟ ٱلسُّبُلَ فَتَفَرَّقَ بِكُمْ عَن سَبِيلِهِۦ ۚ ذَٰلِكُمْ وَصَّىٰكُم بِهِۦ لَعَلَّكُمْ تَتَّقُونَ"],
    [158,165,"La prière et la vie consacrées à Allah","Chaque âme répond de ses actes. Les différences entre les hommes constituent une épreuve.",158,"هَلْ يَنظُرُونَ إِلَّآ أَن تَأْتِيَهُمُ ٱلْمَلَـٰٓئِكَةُ أَوْ يَأْتِىَ رَبُّكَ أَوْ يَأْتِىَ بَعْضُ ءَايَـٰتِ رَبِّكَ ۗ يَوْمَ يَأْتِى بَعْضُ ءَايَـٰتِ رَبِّكَ لَا يَنفَعُ نَفْسًا إِيمَـٰنُهَا لَمْ تَكُنْ ءَامَنَتْ مِن قَبْلُ أَوْ كَسَبَتْ فِىٓ إِيمَـٰنِهَا خَيْرًۭا ۗ قُلِ ٱنتَظِرُوٓا۟ إِنَّا مُنتَظِرُونَ"]
  ]],
  7: ["Du refus d’Iblis aux refus des peuples, suis les avertissements des messagers et les réponses qu’ils reçoivent.", [
    [1,10,"La balance des œuvres","Les communautés et leurs messagers seront interrogés. La pesée distinguera ceux dont les œuvres pèsent lourd.",2,"كِتَـٰبٌ أُنزِلَ إِلَيْكَ فَلَا يَكُن فِى صَدْرِكَ حَرَجٌۭ مِّنْهُ لِتُنذِرَ بِهِۦ وَذِكْرَىٰ لِلْمُؤْمِنِينَ"],
    [11,25,"Le refus d’Iblis et la faute d’Adam","Iblis invoque son origine de feu. Après avoir goûté à l’arbre, Adam et son épouse reconnaissent leur faute.",11,"وَلَقَدْ خَلَقْنَـٰكُمْ ثُمَّ صَوَّرْنَـٰكُمْ ثُمَّ قُلْنَا لِلْمَلَـٰٓئِكَةِ ٱسْجُدُوا۟ لِـَٔادَمَ فَسَجَدُوٓا۟ إِلَّآ إِبْلِيسَ لَمْ يَكُن مِّنَ ٱلسَّـٰجِدِينَ"],
    [26,36,"Le vêtement des enfants d’Adam","Le vêtement couvre le corps. Le texte invite aussi à la piété et à la mesure dans la consommation.",26,"يَـٰبَنِىٓ ءَادَمَ قَدْ أَنزَلْنَا عَلَيْكُمْ لِبَاسًۭا يُوَٰرِى سَوْءَٰتِكُمْ وَرِيشًۭا ۖ وَلِبَاسُ ٱلتَّقْوَىٰ ذَٰلِكَ خَيْرٌۭ ۚ ذَٰلِكَ مِنْ ءَايَـٰتِ ٱللَّهِ لَعَلَّهُمْ يَذَّكَّرُونَ"],
    [37,53,"Les gens du Paradis, du Feu et d'Al-Aʿrâf","Depuis les hauteurs, des hommes reconnaissent les deux groupes à leurs signes. Les gens du Feu demandent de l’eau.",39,"وَقَالَتْ أُولَىٰهُمْ لِأُخْرَىٰهُمْ فَمَا كَانَ لَكُمْ عَلَيْنَا مِن فَضْلٍۢ فَذُوقُوا۟ ٱلْعَذَابَ بِمَا كُنتُمْ تَكْسِبُونَ"],
    [54,58,"Les six jours de la création et les vents annonciateurs","Les vents annoncent la pluie. La terre morte reprend vie, image de la résurrection.",54,"إِنَّ رَبَّكُمُ ٱللَّهُ ٱلَّذِى خَلَقَ ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضَ فِى سِتَّةِ أَيَّامٍۢ ثُمَّ ٱسْتَوَىٰ عَلَى ٱلْعَرْشِ يُغْشِى ٱلَّيْلَ ٱلنَّهَارَ يَطْلُبُهُۥ حَثِيثًۭا وَٱلشَّمْسَ وَٱلْقَمَرَ وَٱلنُّجُومَ مُسَخَّرَٰتٍۭ بِأَمْرِهِۦٓ ۗ أَلَا لَهُ ٱلْخَلْقُ وَٱلْأَمْرُ ۗ تَبَارَكَ ٱللَّهُ رَبُّ ٱلْعَـٰلَمِينَ"],
    [59,64,"Nouh et ceux qui montent dans l’arche","Accusé d’égarement, Nouh rappelle sa mission. Allah le sauve avec ceux qui l’accompagnent.",59,"لَقَدْ أَرْسَلْنَا نُوحًا إِلَىٰ قَوْمِهِۦ فَقَالَ يَـٰقَوْمِ ٱعْبُدُوا۟ ٱللَّهَ مَا لَكُم مِّنْ إِلَـٰهٍ غَيْرُهُۥٓ إِنِّىٓ أَخَافُ عَلَيْكُمْ عَذَابَ يَوْمٍ عَظِيمٍۢ"],
    [65,72,"Houd rappelle aux ‘Ad leur force","Les successeurs du peuple de Nouh contestent l’abandon des divinités de leurs ancêtres.",65,"۞ وَإِلَىٰ عَادٍ أَخَاهُمْ هُودًۭا ۗ قَالَ يَـٰقَوْمِ ٱعْبُدُوا۟ ٱللَّهَ مَا لَكُم مِّنْ إِلَـٰهٍ غَيْرُهُۥٓ ۚ أَفَلَا تَتَّقُونَ"],
    [73,79,"Salih et la chamelle des Thamoud","La chamelle doit pouvoir paître librement. Le peuple la tue malgré l’avertissement.",73,"وَإِلَىٰ ثَمُودَ أَخَاهُمْ صَـٰلِحًۭا ۗ قَالَ يَـٰقَوْمِ ٱعْبُدُوا۟ ٱللَّهَ مَا لَكُم مِّنْ إِلَـٰهٍ غَيْرُهُۥ ۖ قَدْ جَآءَتْكُم بَيِّنَةٌۭ مِّن رَّبِّكُمْ ۖ هَـٰذِهِۦ نَاقَةُ ٱللَّهِ لَكُمْ ءَايَةًۭ ۖ فَذَرُوهَا تَأْكُلْ فِىٓ أَرْضِ ٱللَّهِ ۖ وَلَا تَمَسُّوهَا بِسُوٓءٍۢ فَيَأْخُذَكُمْ عَذَابٌ أَلِيمٌۭ"],
    [80,84,"Lout et l’expulsion des siens","Son peuple veut les chasser de la cité. Sa femme reste parmi ceux qui ne sont pas sauvés.",80,"وَلُوطًا إِذْ قَالَ لِقَوْمِهِۦٓ أَتَأْتُونَ ٱلْفَـٰحِشَةَ مَا سَبَقَكُم بِهَا مِنْ أَحَدٍۢ مِّنَ ٱلْعَـٰلَمِينَ"],
    [85,93,"Chouayb et les mesures faussées à Madyan","Il demande de peser équitablement. Les notables menacent de l’expulser avec les croyants.",86,"وَلَا تَقْعُدُوا۟ بِكُلِّ صِرَٰطٍۢ تُوعِدُونَ وَتَصُدُّونَ عَن سَبِيلِ ٱللَّهِ مَنْ ءَامَنَ بِهِۦ وَتَبْغُونَهَا عِوَجًۭا ۚ وَٱذْكُرُوٓا۟ إِذْ كُنتُمْ قَلِيلًۭا فَكَثَّرَكُمْ ۖ وَٱنظُرُوا۟ كَيْفَ كَانَ عَـٰقِبَةُ ٱلْمُفْسِدِينَ"],
    [94,102,"Les cités entre détresse et prospérité","Les habitants oublient l’avertissement lorsque l’aisance succède à l’épreuve.",94,"وَمَآ أَرْسَلْنَا فِى قَرْيَةٍۢ مِّن نَّبِىٍّ إِلَّآ أَخَذْنَآ أَهْلَهَا بِٱلْبَأْسَآءِ وَٱلضَّرَّآءِ لَعَلَّهُمْ يَضَّرَّعُونَ"],
    [103,137,"Moussa, Fir‘awn et les magiciens prosternés","Le bâton engloutit leurs illusions. D’autres signes précèdent la délivrance des enfants d’Israël.",103,"ثُمَّ بَعَثْنَا مِنۢ بَعْدِهِم مُّوسَىٰ بِـَٔايَـٰتِنَآ إِلَىٰ فِرْعَوْنَ وَمَلَإِي۟هِۦ فَظَلَمُوا۟ بِهَا ۖ فَٱنظُرْ كَيْفَ كَانَ عَـٰقِبَةُ ٱلْمُفْسِدِينَ"],
    [138,156,"Les quarante nuits de Moussa et le veau","Pendant le rendez-vous de Moussa, son peuple façonne un veau avec des parures. À son retour, il interroge Haroun.",138,"وَجَـٰوَزْنَا بِبَنِىٓ إِسْرَٰٓءِيلَ ٱلْبَحْرَ فَأَتَوْا۟ عَلَىٰ قَوْمٍۢ يَعْكُفُونَ عَلَىٰٓ أَصْنَامٍۢ لَّهُمْ ۚ قَالُوا۟ يَـٰمُوسَى ٱجْعَل لَّنَآ إِلَـٰهًۭا كَمَا لَهُمْ ءَالِهَةٌۭ ۚ قَالَ إِنَّكُمْ قَوْمٌۭ تَجْهَلُونَ"],
    [157,171,"Le Prophète et les gens du sabbat","Après l’appel à suivre le Messager, le récit de la cité maritime rappelle l’épreuve des poissons le jour du sabbat.",158,"قُلْ يَـٰٓأَيُّهَا ٱلنَّاسُ إِنِّى رَسُولُ ٱللَّهِ إِلَيْكُمْ جَمِيعًا ٱلَّذِى لَهُۥ مُلْكُ ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضِ ۖ لَآ إِلَـٰهَ إِلَّا هُوَ يُحْىِۦ وَيُمِيتُ ۖ فَـَٔامِنُوا۟ بِٱللَّهِ وَرَسُولِهِ ٱلنَّبِىِّ ٱلْأُمِّىِّ ٱلَّذِى يُؤْمِنُ بِٱللَّهِ وَكَلِمَـٰتِهِۦ وَٱتَّبِعُوهُ لَعَلَّكُمْ تَهْتَدُونَ"],
    [172,188,"Le témoignage des descendants d’Adam","Ils reconnaissent leur Seigneur. Le passage invite à invoquer Allah par Ses plus beaux noms.",172,"وَإِذْ أَخَذَ رَبُّكَ مِنۢ بَنِىٓ ءَادَمَ مِن ظُهُورِهِمْ ذُرِّيَّتَهُمْ وَأَشْهَدَهُمْ عَلَىٰٓ أَنفُسِهِمْ أَلَسْتُ بِرَبِّكُمْ ۖ قَالُوا۟ بَلَىٰ ۛ شَهِدْنَآ ۛ أَن تَقُولُوا۟ يَوْمَ ٱلْقِيَـٰمَةِ إِنَّا كُنَّا عَنْ هَـٰذَا غَـٰفِلِينَ"],
    [189,206,"De la création du couple à l’écoute du Coran","Le passage interroge le pouvoir des idoles et se termine par l’écoute, le rappel et la prosternation.",189,"۞ هُوَ ٱلَّذِى خَلَقَكُم مِّن نَّفْسٍۢ وَٰحِدَةٍۢ وَجَعَلَ مِنْهَا زَوْجَهَا لِيَسْكُنَ إِلَيْهَا ۖ فَلَمَّا تَغَشَّىٰهَا حَمَلَتْ حَمْلًا خَفِيفًۭا فَمَرَّتْ بِهِۦ ۖ فَلَمَّآ أَثْقَلَت دَّعَوَا ٱللَّهَ رَبَّهُمَا لَئِنْ ءَاتَيْتَنَا صَـٰلِحًۭا لَّنَكُونَنَّ مِنَ ٱلشَّـٰكِرِينَ"]
  ]],
  8: ["Après la rencontre des deux troupes, le partage du butin soulève une question plus large. Comment préserver l’unité avant et après l’épreuve ?", [
    [1,4,"Le butin · les vrais croyants","Le partage suscite un appel à la réconciliation. Le rappel d’Allah fait frémir les cœurs des croyants.",1,"يَسْـَٔلُونَكَ عَنِ ٱلْأَنفَالِ ۖ قُلِ ٱلْأَنفَالُ لِلَّهِ وَٱلرَّسُولِ ۖ فَٱتَّقُوا۟ ٱللَّهَ وَأَصْلِحُوا۟ ذَاتَ بَيْنِكُمْ ۖ وَأَطِيعُوا۟ ٱللَّهَ وَرَسُولَهُۥٓ إِن كُنتُم مُّؤْمِنِينَ"],
    [5,19,"Le renfort des anges","Face au déséquilibre des forces, les croyants implorent leur Seigneur. Le sommeil et la pluie leur apportent un apaisement.",5,"كَمَآ أَخْرَجَكَ رَبُّكَ مِنۢ بَيْتِكَ بِٱلْحَقِّ وَإِنَّ فَرِيقًۭا مِّنَ ٱلْمُؤْمِنِينَ لَكَـٰرِهُونَ"],
    [20,29,"Répondez à Allah et au Messager","Écouter engage à répondre à ce qui donne vie et à respecter les dépôts confiés.",20,"يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓا۟ أَطِيعُوا۟ ٱللَّهَ وَرَسُولَهُۥ وَلَا تَوَلَّوْا۟ عَنْهُ وَأَنتُمْ تَسْمَعُونَ"],
    [30,40,"Le complot contre le Messager","Les adversaires envisagent de l’arrêter, de le tuer ou de l’expulser. Ils dépensent leurs biens pour détourner du chemin d’Allah.",30,"وَإِذْ يَمْكُرُ بِكَ ٱلَّذِينَ كَفَرُوا۟ لِيُثْبِتُوكَ أَوْ يَقْتُلُوكَ أَوْ يُخْرِجُوكَ ۚ وَيَمْكُرُونَ وَيَمْكُرُ ٱللَّهُ ۖ وَٱللَّهُ خَيْرُ ٱلْمَـٰكِرِينَ"],
    [41,54,"Le partage du butin et la rencontre des deux troupes","Le texte rappelle les positions des deux groupes et avertit que les disputes font perdre courage.",43,"إِذْ يُرِيكَهُمُ ٱللَّهُ فِى مَنَامِكَ قَلِيلًۭا ۖ وَلَوْ أَرَىٰكَهُمْ كَثِيرًۭا لَّفَشِلْتُمْ وَلَتَنَـٰزَعْتُمْ فِى ٱلْأَمْرِ وَلَـٰكِنَّ ٱللَّهَ سَلَّمَ ۗ إِنَّهُۥ عَلِيمٌۢ بِذَاتِ ٱلصُّدُورِ"],
    [55,66,"Les engagements et l’offre de paix","Le passage distingue les ruptures répétées des engagements de la volonté de faire la paix.",55,"إِنَّ شَرَّ ٱلدَّوَآبِّ عِندَ ٱللَّهِ ٱلَّذِينَ كَفَرُوا۟ فَهُمْ لَا يُؤْمِنُونَ"],
    [67,75,"Les captifs, les émigrés et ceux qui les accueillent","Après la question des captifs, la sourate précise les devoirs de solidarité et les liens de parenté.",67,"مَا كَانَ لِنَبِىٍّ أَن يَكُونَ لَهُۥٓ أَسْرَىٰ حَتَّىٰ يُثْخِنَ فِى ٱلْأَرْضِ ۚ تُرِيدُونَ عَرَضَ ٱلدُّنْيَا وَٱللَّهُ يُرِيدُ ٱلْـَٔاخِرَةَ ۗ وَٱللَّهُ عَزِيزٌ حَكِيمٌۭ"]
  ]],
  9: ["Qui reste fidèle à ses engagements ? Observe les pactes respectés, les excuses invoquées et le repentir de ceux qui reconnaissent leur faute.", [
    [1,16,"Les traités et leurs échéances","La sourate annonce la rupture de certains pactes. Dès le début, elle précise qui reste protégé par la parole donnée et comment accueillir celui qui demande asile.",1,"بَرَآءَةٌۭ مِّنَ ٱللَّهِ وَرَسُولِهِۦٓ إِلَى ٱلَّذِينَ عَـٰهَدتُّم مِّنَ ٱلْمُشْرِكِينَ"],
    [17,24,"L’entretien des mosquées et la foi","Donner à boire aux pèlerins est mis en regard de la foi et de l’engagement personnel.",17,"مَا كَانَ لِلْمُشْرِكِينَ أَن يَعْمُرُوا۟ مَسَـٰجِدَ ٱللَّهِ شَـٰهِدِينَ عَلَىٰٓ أَنفُسِهِم بِٱلْكُفْرِ ۚ أُو۟لَـٰٓئِكَ حَبِطَتْ أَعْمَـٰلُهُمْ وَفِى ٱلنَّارِ هُمْ خَـٰلِدُونَ"],
    [25,37,"À Hounayn, le nombre ne suffit pas","La multitude inspire confiance puis vient la déroute. Le passage rappelle aussi les douze mois, dont quatre sacrés.",25,"لَقَدْ نَصَرَكُمُ ٱللَّهُ فِى مَوَاطِنَ كَثِيرَةٍۢ ۙ وَيَوْمَ حُنَيْنٍ ۙ إِذْ أَعْجَبَتْكُمْ كَثْرَتُكُمْ فَلَمْ تُغْنِ عَنكُمْ شَيْـًۭٔا وَضَاقَتْ عَلَيْكُمُ ٱلْأَرْضُ بِمَا رَحُبَتْ ثُمَّ وَلَّيْتُم مُّدْبِرِينَ"],
    [38,59,"Le compagnon dans la grotte et ceux qui restent","La confiance du Messager contraste avec les excuses de ceux qui demandent à rester en arrière.",38,"يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ مَا لَكُمْ إِذَا قِيلَ لَكُمُ ٱنفِرُوا۟ فِى سَبِيلِ ٱللَّهِ ٱثَّاقَلْتُمْ إِلَى ٱلْأَرْضِ ۚ أَرَضِيتُم بِٱلْحَيَوٰةِ ٱلدُّنْيَا مِنَ ٱلْـَٔاخِرَةِ ۚ فَمَا مَتَـٰعُ ٱلْحَيَوٰةِ ٱلدُّنْيَا فِى ٱلْـَٔاخِرَةِ إِلَّا قَلِيلٌ"],
    [60,72,"Les bénéficiaires des aumônes et la solidarité des croyants","Les huit destinations des aumônes sont énumérées. La solidarité des croyants contraste avec les attitudes hypocrites.",60,"۞ إِنَّمَا ٱلصَّدَقَـٰتُ لِلْفُقَرَآءِ وَٱلْمَسَـٰكِينِ وَٱلْعَـٰمِلِينَ عَلَيْهَا وَٱلْمُؤَلَّفَةِ قُلُوبُهُمْ وَفِى ٱلرِّقَابِ وَٱلْغَـٰرِمِينَ وَفِى سَبِيلِ ٱللَّهِ وَٱبْنِ ٱلسَّبِيلِ ۖ فَرِيضَةًۭ مِّنَ ٱللَّهِ ۗ وَٱللَّهُ عَلِيمٌ حَكِيمٌۭ"],
    [73,99,"Les excuses au retour et les Bédouins","Le texte distingue ceux qui considèrent le don comme une perte et ceux qui y voient un moyen de se rapprocher d’Allah.",73,"يَـٰٓأَيُّهَا ٱلنَّبِىُّ جَـٰهِدِ ٱلْكُفَّارَ وَٱلْمُنَـٰفِقِينَ وَٱغْلُظْ عَلَيْهِمْ ۚ وَمَأْوَىٰهُمْ جَهَنَّمُ ۖ وَبِئْسَ ٱلْمَصِيرُ"],
    [100,110,"Deux mosquées aux intentions opposées","Une mosquée est bâtie pour diviser, l’autre est fondée sur la piété dès le premier jour.",100,"وَٱلسَّـٰبِقُونَ ٱلْأَوَّلُونَ مِنَ ٱلْمُهَـٰجِرِينَ وَٱلْأَنصَارِ وَٱلَّذِينَ ٱتَّبَعُوهُم بِإِحْسَـٰنٍۢ رَّضِىَ ٱللَّهُ عَنْهُمْ وَرَضُوا۟ عَنْهُ وَأَعَدَّ لَهُمْ جَنَّـٰتٍۢ تَجْرِى تَحْتَهَا ٱلْأَنْهَـٰرُ خَـٰلِدِينَ فِيهَآ أَبَدًۭا ۚ ذَٰلِكَ ٱلْفَوْزُ ٱلْعَظِيمُ"],
    [111,129,"Le repentir des trois laissés en arrière","La terre leur paraît étroite malgré son étendue. La fin évoque la compassion du Messager pour les croyants.",112,"ٱلتَّـٰٓئِبُونَ ٱلْعَـٰبِدُونَ ٱلْحَـٰمِدُونَ ٱلسَّـٰٓئِحُونَ ٱلرَّٰكِعُونَ ٱلسَّـٰجِدُونَ ٱلْـَٔامِرُونَ بِٱلْمَعْرُوفِ وَٱلنَّاهُونَ عَنِ ٱلْمُنكَرِ وَٱلْحَـٰفِظُونَ لِحُدُودِ ٱللَّهِ ۗ وَبَشِّرِ ٱلْمُؤْمِنِينَ"]
  ]],
  10: ["En mer, l’homme appelle Allah au secours. Que reste-t-il de sa foi après la délivrance ? Compare Fir‘awn et le peuple de Younous.", [
    [1,10,"Le Livre, le soleil et les phases de la lune","Les phases de la lune permettent de compter les années. L’alternance du jour et de la nuit invite à réfléchir.",1,"الٓر ۚ تِلْكَ ءَايَـٰتُ ٱلْكِتَـٰبِ ٱلْحَكِيمِ"],
    [11,30,"La tempête et l’oubli après le sauvetage","Quand les vagues les encerclent, les voyageurs invoquent Allah. Une fois sauvés, certains recommencent à transgresser.",11,"۞ وَلَوْ يُعَجِّلُ ٱللَّهُ لِلنَّاسِ ٱلشَّرَّ ٱسْتِعْجَالَهُم بِٱلْخَيْرِ لَقُضِىَ إِلَيْهِمْ أَجَلُهُمْ ۖ فَنَذَرُ ٱلَّذِينَ لَا يَرْجُونَ لِقَآءَنَا فِى طُغْيَـٰنِهِمْ يَعْمَهُونَ"],
    [31,56,"La subsistance et le défi du Coran","Ceux qui reconnaissent le Créateur sont interrogés sur leurs choix et invités à produire une sourate semblable.",31,"قُلْ مَن يَرْزُقُكُم مِّنَ ٱلسَّمَآءِ وَٱلْأَرْضِ أَمَّن يَمْلِكُ ٱلسَّمْعَ وَٱلْأَبْصَـٰرَ وَمَن يُخْرِجُ ٱلْحَىَّ مِنَ ٱلْمَيِّتِ وَيُخْرِجُ ٱلْمَيِّتَ مِنَ ٱلْحَىِّ وَمَن يُدَبِّرُ ٱلْأَمْرَ ۚ فَسَيَقُولُونَ ٱللَّهُ ۚ فَقُلْ أَفَلَا تَتَّقُونَ"],
    [57,70,"Le rappel qui apaise les poitrines","Le Coran est présenté comme guérison et miséricorde. Les proches d’Allah sont décrits par leur foi et leur piété.",57,"يَـٰٓأَيُّهَا ٱلنَّاسُ قَدْ جَآءَتْكُم مَّوْعِظَةٌۭ مِّن رَّبِّكُمْ وَشِفَآءٌۭ لِّمَا فِى ٱلصُّدُورِ وَهُدًۭى وَرَحْمَةٌۭ لِّلْمُؤْمِنِينَ"],
    [71,74,"Nouh défie les associés de son peuple","Il ne réclame aucun salaire et s’en remet à Allah. Lui et ses compagnons sont sauvés dans l’arche.",71,"۞ وَٱتْلُ عَلَيْهِمْ نَبَأَ نُوحٍ إِذْ قَالَ لِقَوْمِهِۦ يَـٰقَوْمِ إِن كَانَ كَبُرَ عَلَيْكُم مَّقَامِى وَتَذْكِيرِى بِـَٔايَـٰتِ ٱللَّهِ فَعَلَى ٱللَّهِ تَوَكَّلْتُ فَأَجْمِعُوٓا۟ أَمْرَكُمْ وَشُرَكَآءَكُمْ ثُمَّ لَا يَكُنْ أَمْرُكُمْ عَلَيْكُمْ غُمَّةًۭ ثُمَّ ٱقْضُوٓا۟ إِلَىَّ وَلَا تُنظِرُونِ"],
    [75,93,"Moussa et la foi tardive de Fir‘awn","Après la confrontation avec les magiciens, Fir‘awn poursuit les enfants d’Israël et déclare croire au moment de se noyer.",75,"ثُمَّ بَعَثْنَا مِنۢ بَعْدِهِم مُّوسَىٰ وَهَـٰرُونَ إِلَىٰ فِرْعَوْنَ وَمَلَإِي۟هِۦ بِـَٔايَـٰتِنَا فَٱسْتَكْبَرُوا۟ وَكَانُوا۟ قَوْمًۭا مُّجْرِمِينَ"],
    [94,109,"Le peuple de Younous croit à temps","Sa foi lui profite et le châtiment est écarté. Le Prophète est appelé à suivre la révélation et à patienter.",94,"فَإِن كُنتَ فِى شَكٍّۢ مِّمَّآ أَنزَلْنَآ إِلَيْكَ فَسْـَٔلِ ٱلَّذِينَ يَقْرَءُونَ ٱلْكِتَـٰبَ مِن قَبْلِكَ ۚ لَقَدْ جَآءَكَ ٱلْحَقُّ مِن رَّبِّكَ فَلَا تَكُونَنَّ مِنَ ٱلْمُمْتَرِينَ"]
  ]],
  11: ["Plusieurs messagers font face au refus. Repère ce qui distingue chaque récit et comment ces histoires affermissent le cœur du Prophète.", [
    [1,24,"Le Livre et les deux groupes","Les actes de ceux qui recherchent uniquement ce monde sont comparés à ceux des croyants humbles devant leur Seigneur.",1,"الٓر ۚ كِتَـٰبٌ أُحْكِمَتْ ءَايَـٰتُهُۥ ثُمَّ فُصِّلَتْ مِن لَّدُنْ حَكِيمٍ خَبِيرٍ"],
    [25,49,"Nouh, l’arche et le fils qui cherche refuge en montagne","Une vague les sépare. Après le retrait des eaux, Nouh interroge son Seigneur au sujet de son fils.",25,"وَلَقَدْ أَرْسَلْنَا نُوحًا إِلَىٰ قَوْمِهِۦٓ إِنِّى لَكُمْ نَذِيرٌۭ مُّبِينٌ"],
    [50,60,"Houd s’en remet à Allah devant les ‘Ad","Accusé d’avoir été atteint par leurs divinités, Houd affirme sa confiance en Celui qui tient toute créature sous Son pouvoir.",50,"وَإِلَىٰ عَادٍ أَخَاهُمْ هُودًۭا ۚ قَالَ يَـٰقَوْمِ ٱعْبُدُوا۟ ٱللَّهَ مَا لَكُم مِّنْ إِلَـٰهٍ غَيْرُهُۥٓ ۖ إِنْ أَنتُمْ إِلَّا مُفْتَرُونَ"],
    [61,68,"Salih et les trois jours accordés aux Thamoud","Après avoir tué la chamelle, les habitants apprennent qu’il leur reste trois jours dans leurs demeures.",61,"۞ وَإِلَىٰ ثَمُودَ أَخَاهُمْ صَـٰلِحًۭا ۚ قَالَ يَـٰقَوْمِ ٱعْبُدُوا۟ ٱللَّهَ مَا لَكُم مِّنْ إِلَـٰهٍ غَيْرُهُۥ ۖ هُوَ أَنشَأَكُم مِّنَ ٱلْأَرْضِ وَٱسْتَعْمَرَكُمْ فِيهَا فَٱسْتَغْفِرُوهُ ثُمَّ تُوبُوٓا۟ إِلَيْهِ ۚ إِنَّ رَبِّى قَرِيبٌۭ مُّجِيبٌۭ"],
    [69,76,"Ibrahim et les hôtes qui ne mangent pas","Le veau rôti reste intact. Les visiteurs rassurent Ibrahim et annoncent à son épouse Ishaq puis Ya‘qoub.",69,"وَلَقَدْ جَآءَتْ رُسُلُنَآ إِبْرَٰهِيمَ بِٱلْبُشْرَىٰ قَالُوا۟ سَلَـٰمًۭا ۖ قَالَ سَلَـٰمٌۭ ۖ فَمَا لَبِثَ أَن جَآءَ بِعِجْلٍ حَنِيذٍۢ"],
    [77,83,"Les hôtes de Lout et le départ de nuit","Lout s’inquiète pour ses visiteurs. Ils révèlent leur mission et lui annoncent le moment du départ.",77,"وَلَمَّا جَآءَتْ رُسُلُنَا لُوطًۭا سِىٓءَ بِهِمْ وَضَاقَ بِهِمْ ذَرْعًۭا وَقَالَ هَـٰذَا يَوْمٌ عَصِيبٌۭ"],
    [84,95,"Chouayb et le commerce à Madyan","À ceux qui contestent le lien entre sa prière et leurs affaires, il répond qu’il cherche à réformer selon ses moyens.",84,"۞ وَإِلَىٰ مَدْيَنَ أَخَاهُمْ شُعَيْبًۭا ۚ قَالَ يَـٰقَوْمِ ٱعْبُدُوا۟ ٱللَّهَ مَا لَكُم مِّنْ إِلَـٰهٍ غَيْرُهُۥ ۖ وَلَا تَنقُصُوا۟ ٱلْمِكْيَالَ وَٱلْمِيزَانَ ۚ إِنِّىٓ أَرَىٰكُم بِخَيْرٍۢ وَإِنِّىٓ أَخَافُ عَلَيْكُمْ عَذَابَ يَوْمٍۢ مُّحِيطٍۢ"],
    [96,99,"Moussa et l’autorité de Fir‘awn","Les notables suivent les ordres de Fir‘awn. Au Jour dernier, il les conduit au Feu.",96,"وَلَقَدْ أَرْسَلْنَا مُوسَىٰ بِـَٔايَـٰتِنَا وَسُلْطَـٰنٍۢ مُّبِينٍ"],
    [100,123,"Les cités disparues et l’appel à la droiture","Les récits affermissent le cœur du Messager. La prière, la patience et la confiance en Allah accompagnent cet appel.",100,"ذَٰلِكَ مِنْ أَنۢبَآءِ ٱلْقُرَىٰ نَقُصُّهُۥ عَلَيْكَ ۖ مِنْهَا قَآئِمٌۭ وَحَصِيدٌۭ"]
  ]],
  12: ["Le rêve de Youssouf ouvre le récit. Du puits au palais, suis les séparations et les retrouvailles jusqu’à son accomplissement.", [
    [1,6,"Youssouf et les onze étoiles","Youssouf raconte à son père Ya‘qoub un rêve étonnant. Onze étoiles, le soleil et la lune se prosternent devant lui. Son père lui conseille de garder ce rêve secret.",1,"الٓر ۚ تِلْكَ ءَايَـٰتُ ٱلْكِتَـٰبِ ٱلْمُبِينِ"],
    [7,20,"Le puits et la chemise tachée de faux sang","Les frères accusent le loup. Une caravane découvre Youssouf et l’emmène en Égypte.",7,"۞ لَّقَدْ كَانَ فِى يُوسُفَ وَإِخْوَتِهِۦٓ ءَايَـٰتٌۭ لِّلسَّآئِلِينَ"],
    [21,35,"La chemise déchirée dans le dos","Le sens de la déchirure éclaire l’accusation. Plus tard, les femmes de la ville se coupent les mains en voyant Youssouf.",21,"وَقَالَ ٱلَّذِى ٱشْتَرَىٰهُ مِن مِّصْرَ لِٱمْرَأَتِهِۦٓ أَكْرِمِى مَثْوَىٰهُ عَسَىٰٓ أَن يَنفَعَنَآ أَوْ نَتَّخِذَهُۥ وَلَدًۭا ۚ وَكَذَٰلِكَ مَكَّنَّا لِيُوسُفَ فِى ٱلْأَرْضِ وَلِنُعَلِّمَهُۥ مِن تَأْوِيلِ ٱلْأَحَادِيثِ ۚ وَٱللَّهُ غَالِبٌ عَلَىٰٓ أَمْرِهِۦ وَلَـٰكِنَّ أَكْثَرَ ٱلنَّاسِ لَا يَعْلَمُونَ"],
    [36,42,"Youssouf interprète deux rêves en prison","Avant de répondre à ses compagnons, il les invite à réfléchir à l’adoration d’un Dieu unique.",36,"وَدَخَلَ مَعَهُ ٱلسِّجْنَ فَتَيَانِ ۖ قَالَ أَحَدُهُمَآ إِنِّىٓ أَرَىٰنِىٓ أَعْصِرُ خَمْرًۭا ۖ وَقَالَ ٱلْـَٔاخَرُ إِنِّىٓ أَرَىٰنِىٓ أَحْمِلُ فَوْقَ رَأْسِى خُبْزًۭا تَأْكُلُ ٱلطَّيْرُ مِنْهُ ۖ نَبِّئْنَا بِتَأْوِيلِهِۦٓ ۖ إِنَّا نَرَىٰكَ مِنَ ٱلْمُحْسِنِينَ"],
    [43,57,"Les sept vaches grasses et les sept maigres","Youssouf propose de conserver les récoltes pour les années difficiles et demande que son innocence soit établie.",43,"وَقَالَ ٱلْمَلِكُ إِنِّىٓ أَرَىٰ سَبْعَ بَقَرَٰتٍۢ سِمَانٍۢ يَأْكُلُهُنَّ سَبْعٌ عِجَافٌۭ وَسَبْعَ سُنۢبُلَـٰتٍ خُضْرٍۢ وَأُخَرَ يَابِسَـٰتٍۢ ۖ يَـٰٓأَيُّهَا ٱلْمَلَأُ أَفْتُونِى فِى رُءْيَـٰىَ إِن كُنتُمْ لِلرُّءْيَا تَعْبُرُونَ"],
    [58,82,"La coupe retrouvée dans le sac du frère de Youssouf","Les frères reviennent avec leur cadet. La découverte de la coupe permet à Youssouf de le garder auprès de lui.",58,"وَجَآءَ إِخْوَةُ يُوسُفَ فَدَخَلُوا۟ عَلَيْهِ فَعَرَفَهُمْ وَهُمْ لَهُۥ مُنكِرُونَ"],
    [83,98,"Ya‘qoub perd la vue et Youssouf révèle son identité","Les frères reconnaissent leur faute. Une chemise rapportée à Ya‘qoub lui rend la vue.",83,"قَالَ بَلْ سَوَّلَتْ لَكُمْ أَنفُسُكُمْ أَمْرًۭا ۖ فَصَبْرٌۭ جَمِيلٌ ۖ عَسَى ٱللَّهُ أَن يَأْتِيَنِى بِهِمْ جَمِيعًا ۚ إِنَّهُۥ هُوَ ٱلْعَلِيمُ ٱلْحَكِيمُ"],
    [99,101,"La famille réunie et le rêve accompli","Youssouf reconnaît le sens de son premier rêve et remercie Allah pour le chemin parcouru.",99,"فَلَمَّا دَخَلُوا۟ عَلَىٰ يُوسُفَ ءَاوَىٰٓ إِلَيْهِ أَبَوَيْهِ وَقَالَ ٱدْخُلُوا۟ مِصْرَ إِن شَآءَ ٱللَّهُ ءَامِنِينَ"],
    [102,111,"Le récit de Youssouf comme leçon","Le récit s’achève sur la mission des messagers et les enseignements destinés à ceux qui réfléchissent.",102,"ذَٰلِكَ مِنْ أَنۢبَآءِ ٱلْغَيْبِ نُوحِيهِ إِلَيْكَ ۖ وَمَا كُنتَ لَدَيْهِمْ إِذْ أَجْمَعُوٓا۟ أَمْرَهُمْ وَهُمْ يَمْكُرُونَ"]
  ]],
  13: ["Comment distinguer ce qui passe de ce qui demeure ? Retiens l’eau qui profite aux hommes quand l’écume disparaît.", [
    [1,4,"Les parcelles voisines arrosées de la même eau","Des parcelles voisines reçoivent la même eau et donnent pourtant des fruits différents.",1,"الٓمٓر ۚ تِلْكَ ءَايَـٰتُ ٱلْكِتَـٰبِ ۗ وَٱلَّذِىٓ أُنزِلَ إِلَيْكَ مِن رَّبِّكَ ٱلْحَقُّ وَلَـٰكِنَّ أَكْثَرَ ٱلنَّاسِ لَا يُؤْمِنُونَ"],
    [5,18,"Le tonnerre, l’eau et l’écume","La pluie remplit les vallées. L’écume disparaît tandis que ce qui est utile aux hommes reste sur terre.",5,"۞ وَإِن تَعْجَبْ فَعَجَبٌۭ قَوْلُهُمْ أَءِذَا كُنَّا تُرَٰبًا أَءِنَّا لَفِى خَلْقٍۢ جَدِيدٍ ۗ أُو۟لَـٰٓئِكَ ٱلَّذِينَ كَفَرُوا۟ بِرَبِّهِمْ ۖ وَأُو۟لَـٰٓئِكَ ٱلْأَغْلَـٰلُ فِىٓ أَعْنَاقِهِمْ ۖ وَأُو۟لَـٰٓئِكَ أَصْحَـٰبُ ٱلنَّارِ ۖ هُمْ فِيهَا خَـٰلِدُونَ"],
    [19,29,"Les engagements et la paix du cœur","Ceux qui préservent les liens et repoussent le mal par le bien trouvent l’apaisement dans le rappel d’Allah.",19,"۞ أَفَمَن يَعْلَمُ أَنَّمَآ أُنزِلَ إِلَيْكَ مِن رَّبِّكَ ٱلْحَقُّ كَمَنْ هُوَ أَعْمَىٰٓ ۚ إِنَّمَا يَتَذَكَّرُ أُو۟لُوا۟ ٱلْأَلْبَـٰبِ"],
    [30,43,"Les signes réclamés et le rôle du Messager","Même déplacer les montagnes est évoqué. Au Messager revient la transmission et à Allah le compte.",30,"كَذَٰلِكَ أَرْسَلْنَـٰكَ فِىٓ أُمَّةٍۢ قَدْ خَلَتْ مِن قَبْلِهَآ أُمَمٌۭ لِّتَتْلُوَا۟ عَلَيْهِمُ ٱلَّذِىٓ أَوْحَيْنَآ إِلَيْكَ وَهُمْ يَكْفُرُونَ بِٱلرَّحْمَـٰنِ ۚ قُلْ هُوَ رَبِّى لَآ إِلَـٰهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَإِلَيْهِ مَتَابِ"]
  ]],
  14: ["De la gratitude de Moussa aux invocations d’Ibrahim, suis les bienfaits reçus et la manière d’y répondre.", [
    [1,4,"Des ténèbres vers la lumière","Le Livre fait sortir des ténèbres vers la lumière. Chaque messager s’exprime dans la langue de son peuple.",1,"الٓر ۚ كِتَـٰبٌ أَنزَلْنَـٰهُ إِلَيْكَ لِتُخْرِجَ ٱلنَّاسَ مِنَ ٱلظُّلُمَـٰتِ إِلَى ٱلنُّورِ بِإِذْنِ رَبِّهِمْ إِلَىٰ صِرَٰطِ ٱلْعَزِيزِ ٱلْحَمِيدِ"],
    [5,8,"Moussa rappelle la délivrance des enfants d’Israël","Le souvenir des épreuves sous Fir‘awn accompagne la promesse d’un accroissement pour ceux qui remercient.",5,"وَلَقَدْ أَرْسَلْنَا مُوسَىٰ بِـَٔايَـٰتِنَآ أَنْ أَخْرِجْ قَوْمَكَ مِنَ ٱلظُّلُمَـٰتِ إِلَى ٱلنُّورِ وَذَكِّرْهُم بِأَيَّىٰمِ ٱللَّهِ ۚ إِنَّ فِى ذَٰلِكَ لَـَٔايَـٰتٍۢ لِّكُلِّ صَبَّارٍۢ شَكُورٍۢ"],
    [9,21,"Les peuples contestent des messagers humains","Menacés d’expulsion, les messagers placent leur confiance en Allah. Les faibles interrogent ensuite les orgueilleux.",11,"قَالَتْ لَهُمْ رُسُلُهُمْ إِن نَّحْنُ إِلَّا بَشَرٌۭ مِّثْلُكُمْ وَلَـٰكِنَّ ٱللَّهَ يَمُنُّ عَلَىٰ مَن يَشَآءُ مِنْ عِبَادِهِۦ ۖ وَمَا كَانَ لَنَآ أَن نَّأْتِيَكُم بِسُلْطَـٰنٍ إِلَّا بِإِذْنِ ٱللَّهِ ۚ وَعَلَى ٱللَّهِ فَلْيَتَوَكَّلِ ٱلْمُؤْمِنُونَ"],
    [22,23,"Le discours de Satan après le jugement","Il reconnaît avoir fait une promesse trompeuse et rappelle à ceux qui l’ont suivi qu’ils ont répondu à son appel.",23,"وَأُدْخِلَ ٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّـٰلِحَـٰتِ جَنَّـٰتٍۢ تَجْرِى مِن تَحْتِهَا ٱلْأَنْهَـٰرُ خَـٰلِدِينَ فِيهَا بِإِذْنِ رَبِّهِمْ ۖ تَحِيَّتُهُمْ فِيهَا سَلَـٰمٌ"],
    [24,34,"La bonne parole ressemble à un arbre","Ses racines sont fermes, ses branches montent vers le ciel et il donne ses fruits. Le mauvais arbre est déraciné.",24,"أَلَمْ تَرَ كَيْفَ ضَرَبَ ٱللَّهُ مَثَلًۭا كَلِمَةًۭ طَيِّبَةًۭ كَشَجَرَةٍۢ طَيِّبَةٍ أَصْلُهَا ثَابِتٌۭ وَفَرْعُهَا فِى ٱلسَّمَآءِ"],
    [35,41,"Ibrahim prie pour la vallée sans culture","Il demande la sécurité, des fruits et la constance dans la prière pour lui et sa descendance.",35,"وَإِذْ قَالَ إِبْرَٰهِيمُ رَبِّ ٱجْعَلْ هَـٰذَا ٱلْبَلَدَ ءَامِنًۭا وَٱجْنُبْنِى وَبَنِىَّ أَن نَّعْبُدَ ٱلْأَصْنَامَ"],
    [42,52,"Le regard figé et la terre transformée","Le délai accordé aux injustes prend fin. Ils demandent alors un nouveau sursis.",42,"وَلَا تَحْسَبَنَّ ٱللَّهَ غَـٰفِلًا عَمَّا يَعْمَلُ ٱلظَّـٰلِمُونَ ۚ إِنَّمَا يُؤَخِّرُهُمْ لِيَوْمٍۢ تَشْخَصُ فِيهِ ٱلْأَبْصَـٰرُ"]
  ]],
  15: ["La protection du Rappel ouvre la sourate. Les récits d’Iblis et des cités disparues conduisent à un appel à persévérer.", [
    [1,15,"Le Rappel préservé","Face aux moqueries et aux demandes d’anges, Allah affirme qu’Il préserve le Rappel qu’Il a fait descendre.",1,"الٓر ۚ تِلْكَ ءَايَـٰتُ ٱلْكِتَـٰبِ وَقُرْءَانٍۢ مُّبِينٍۢ"],
    [16,25,"Les vents fécondants et les réserves d’eau","Les ressources sont accordées avec mesure. La pluie donne à boire aux hommes qui n’en détiennent pas les réserves.",16,"وَلَقَدْ جَعَلْنَا فِى ٱلسَّمَآءِ بُرُوجًۭا وَزَيَّنَّـٰهَا لِلنَّـٰظِرِينَ"],
    [26,44,"Iblis refuse de se prosterner devant Adam","Il oppose son origine à l’argile et demande un délai pour égarer les hommes, à l’exception des serviteurs sincères.",26,"وَلَقَدْ خَلَقْنَا ٱلْإِنسَـٰنَ مِن صَلْصَـٰلٍۢ مِّنْ حَمَإٍۢ مَّسْنُونٍۢ"],
    [45,50,"Des cœurs délivrés de la rancune","Les gens des jardins se font face comme des frères. Le pardon et le châtiment sont rappelés ensemble.",45,"إِنَّ ٱلْمُتَّقِينَ فِى جَنَّـٰتٍۢ وَعُيُونٍ"],
    [51,60,"Les hôtes d’Ibrahim annoncent un fils","Étonné par son grand âge, Ibrahim questionne les visiteurs sur leur autre mission.",51,"وَنَبِّئْهُمْ عَن ضَيْفِ إِبْرَٰهِيمَ"],
    [61,77,"Lout reçoit l’ordre de partir de nuit","Les visiteurs lui demandent de suivre les siens à l’arrière. Le châtiment survient au lever du soleil.",61,"فَلَمَّا جَآءَ ءَالَ لُوطٍ ٱلْمُرْسَلُونَ"],
    [78,84,"Les demeures taillées dans la montagne","À Al-Hijr, les habitants se croyaient en sécurité dans leurs maisons de pierre.",78,"وَإِن كَانَ أَصْحَـٰبُ ٱلْأَيْكَةِ لَظَـٰلِمِينَ"],
    [85,99,"Les sept versets répétés et la persévérance","Face aux paroles qui lui serrent la poitrine, le Prophète est invité à glorifier son Seigneur et à se prosterner.",85,"وَمَا خَلَقْنَا ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضَ وَمَا بَيْنَهُمَآ إِلَّا بِٱلْحَقِّ ۗ وَإِنَّ ٱلسَّاعَةَ لَـَٔاتِيَةٌۭ ۖ فَٱصْفَحِ ٱلصَّفْحَ ٱلْجَمِيلَ"]
  ]],
  16: ["Du lait au miel, les bienfaits deviennent des signes. Comment la reconnaissance se traduit-elle dans les actes et les paroles ?", [
    [1,21,"Les troupeaux, les pluies et les richesses de la mer","Les troupeaux procurent chaleur et nourriture. La pluie fait pousser les cultures et la mer fournit aliments et parures.",1,"أَتَىٰٓ أَمْرُ ٱللَّهِ فَلَا تَسْتَعْجِلُوهُ ۚ سُبْحَـٰنَهُۥ وَتَعَـٰلَىٰ عَمَّا يُشْرِكُونَ"],
    [22,40,"Deux réponses à la révélation","Certains parlent de légendes anciennes. Les pieux répondent que leur Seigneur a fait descendre un bien.",22,"إِلَـٰهُكُمْ إِلَـٰهٌۭ وَٰحِدٌۭ ۚ فَٱلَّذِينَ لَا يُؤْمِنُونَ بِٱلْـَٔاخِرَةِ قُلُوبُهُم مُّنكِرَةٌۭ وَهُم مُّسْتَكْبِرُونَ"],
    [41,50,"Les émigrés et la prosternation des ombres","Après ceux qui ont quitté leurs foyers, le texte invite à regarder les ombres s’incliner à droite et à gauche.",41,"وَٱلَّذِينَ هَاجَرُوا۟ فِى ٱللَّهِ مِنۢ بَعْدِ مَا ظُلِمُوا۟ لَنُبَوِّئَنَّهُمْ فِى ٱلدُّنْيَا حَسَنَةًۭ ۖ وَلَأَجْرُ ٱلْـَٔاخِرَةِ أَكْبَرُ ۚ لَوْ كَانُوا۟ يَعْلَمُونَ"],
    [51,62,"L’annonce d’une fille et le visage assombri","Le texte dénonce la contradiction de ceux qui attribuent à Allah ce qu’ils détestent pour eux-mêmes.",51,"۞ وَقَالَ ٱللَّهُ لَا تَتَّخِذُوٓا۟ إِلَـٰهَيْنِ ٱثْنَيْنِ ۖ إِنَّمَا هُوَ إِلَـٰهٌۭ وَٰحِدٌۭ ۖ فَإِيَّـٰىَ فَٱرْهَبُونِ"],
    [63,83,"Le lait des troupeaux et le miel des abeilles","L’abeille établit ses demeures et suit les voies qui lui sont facilitées. Une boisson de couleurs variées en sort.",63,"تَٱللَّهِ لَقَدْ أَرْسَلْنَآ إِلَىٰٓ أُمَمٍۢ مِّن قَبْلِكَ فَزَيَّنَ لَهُمُ ٱلشَّيْطَـٰنُ أَعْمَـٰلَهُمْ فَهُوَ وَلِيُّهُمُ ٱلْيَوْمَ وَلَهُمْ عَذَابٌ أَلِيمٌۭ"],
    [84,89,"Chaque communauté devant son témoin","Les associateurs désignent leurs associés, qui les démentent. Le Livre est présenté comme guide et miséricorde.",84,"وَيَوْمَ نَبْعَثُ مِن كُلِّ أُمَّةٍۢ شَهِيدًۭا ثُمَّ لَا يُؤْذَنُ لِلَّذِينَ كَفَرُوا۟ وَلَا هُمْ يُسْتَعْتَبُونَ"],
    [90,100,"La justice et le fil défait après avoir été tissé","Rompre ses serments est comparé au geste de celle qui défait son ouvrage après l’avoir solidement filé.",90,"۞ إِنَّ ٱللَّهَ يَأْمُرُ بِٱلْعَدْلِ وَٱلْإِحْسَـٰنِ وَإِيتَآئِ ذِى ٱلْقُرْبَىٰ وَيَنْهَىٰ عَنِ ٱلْفَحْشَآءِ وَٱلْمُنكَرِ وَٱلْبَغْىِ ۚ يَعِظُكُمْ لَعَلَّكُمْ تَذَكَّرُونَ"],
    [101,111,"La révélation et la foi sous la contrainte","Le texte distingue la parole imposée à celui dont le cœur reste croyant du rejet volontaire.",101,"وَإِذَا بَدَّلْنَآ ءَايَةًۭ مَّكَانَ ءَايَةٍۢ ۙ وَٱللَّهُ أَعْلَمُ بِمَا يُنَزِّلُ قَالُوٓا۟ إِنَّمَآ أَنتَ مُفْتَرٍۭ ۚ بَلْ أَكْثَرُهُمْ لَا يَعْلَمُونَ"],
    [112,119,"La cité qui perd sa sécurité","Après l’abondance viennent faim et peur. Le passage appelle à manger ce qui est licite et à remercier Allah.",112,"وَضَرَبَ ٱللَّهُ مَثَلًۭا قَرْيَةًۭ كَانَتْ ءَامِنَةًۭ مُّطْمَئِنَّةًۭ يَأْتِيهَا رِزْقُهَا رَغَدًۭا مِّن كُلِّ مَكَانٍۢ فَكَفَرَتْ بِأَنْعُمِ ٱللَّهِ فَأَذَٰقَهَا ٱللَّهُ لِبَاسَ ٱلْجُوعِ وَٱلْخَوْفِ بِمَا كَانُوا۟ يَصْنَعُونَ"],
    [120,128,"Ibrahim reconnaissant et l’appel avec sagesse","L’exemple d’Ibrahim précède l’invitation à dialoguer de la meilleure façon et à faire preuve de patience.",120,"إِنَّ إِبْرَٰهِيمَ كَانَ أُمَّةًۭ قَانِتًۭا لِّلَّهِ حَنِيفًۭا وَلَمْ يَكُ مِنَ ٱلْمُشْرِكِينَ"]
  ]],
  17: ["Le voyage nocturne ouvre la sourate. Repère ensuite comment le Coran guide la conduite personnelle, familiale et sociale.", [
    [1,8,"Le voyage nocturne et les enfants d’Israël","Du sanctuaire de La Mecque à la Mosquée la plus éloignée, le voyage permet de voir des signes d’Allah.",1,"سُبْحَـٰنَ ٱلَّذِىٓ أَسْرَىٰ بِعَبْدِهِۦ لَيْلًۭا مِّنَ ٱلْمَسْجِدِ ٱلْحَرَامِ إِلَى ٱلْمَسْجِدِ ٱلْأَقْصَا ٱلَّذِى بَـٰرَكْنَا حَوْلَهُۥ لِنُرِيَهُۥ مِنْ ءَايَـٰتِنَآ ۚ إِنَّهُۥ هُوَ ٱلسَّمِيعُ ٱلْبَصِيرُ"],
    [9,21,"Chacun lira son propre livre","Les actes sont consignés. Chaque personne sera invitée à lire son registre et à faire son propre compte.",9,"إِنَّ هَـٰذَا ٱلْقُرْءَانَ يَهْدِى لِلَّتِى هِىَ أَقْوَمُ وَيُبَشِّرُ ٱلْمُؤْمِنِينَ ٱلَّذِينَ يَعْمَلُونَ ٱلصَّـٰلِحَـٰتِ أَنَّ لَهُمْ أَجْرًۭا كَبِيرًۭا"],
    [22,39,"Les parents vieillissants et les droits du prochain","Ne pas même soupirer devant ses parents ouvre une série de prescriptions sur les biens, la vie et la parole.",22,"لَّا تَجْعَلْ مَعَ ٱللَّهِ إِلَـٰهًا ءَاخَرَ فَتَقْعُدَ مَذْمُومًۭا مَّخْذُولًۭا"],
    [40,60,"Les sept cieux glorifient Allah","Les hommes ne comprennent pas cette glorification. Certains écoutent la récitation tout en contestant la résurrection.",40,"أَفَأَصْفَىٰكُمْ رَبُّكُم بِٱلْبَنِينَ وَٱتَّخَذَ مِنَ ٱلْمَلَـٰٓئِكَةِ إِنَـٰثًا ۚ إِنَّكُمْ لَتَقُولُونَ قَوْلًا عَظِيمًۭا"],
    [61,65,"Iblis refuse de se prosterner devant Adam","Il demande un délai et promet de séduire sa descendance, mais son pouvoir sur les serviteurs d’Allah est limité.",61,"وَإِذْ قُلْنَا لِلْمَلَـٰٓئِكَةِ ٱسْجُدُوا۟ لِـَٔادَمَ فَسَجَدُوٓا۟ إِلَّآ إِبْلِيسَ قَالَ ءَأَسْجُدُ لِمَنْ خَلَقْتَ طِينًۭا"],
    [66,77,"Les fils d’Adam honorés sur terre et en mer","En mer, les autres recours s’effacent. Une fois sur la terre ferme, l’homme risque d’oublier sa délivrance.",66,"رَّبُّكُمُ ٱلَّذِى يُزْجِى لَكُمُ ٱلْفُلْكَ فِى ٱلْبَحْرِ لِتَبْتَغُوا۟ مِن فَضْلِهِۦٓ ۚ إِنَّهُۥ كَانَ بِكُمْ رَحِيمًۭا"],
    [78,84,"La prière de l’aube et la veille nocturne","La récitation de l’aube a ses témoins. La vérité est décrite comme dissipant le faux.",78,"أَقِمِ ٱلصَّلَوٰةَ لِدُلُوكِ ٱلشَّمْسِ إِلَىٰ غَسَقِ ٱلَّيْلِ وَقُرْءَانَ ٱلْفَجْرِ ۖ إِنَّ قُرْءَانَ ٱلْفَجْرِ كَانَ مَشْهُودًۭا"],
    [85,100,"La question de l’Esprit et les miracles exigés","Les hommes ont reçu peu de science. Certains réclament pourtant une source, un jardin ou une ascension.",85,"وَيَسْـَٔلُونَكَ عَنِ ٱلرُّوحِ ۖ قُلِ ٱلرُّوحُ مِنْ أَمْرِ رَبِّى وَمَآ أُوتِيتُم مِّنَ ٱلْعِلْمِ إِلَّا قَلِيلًۭا"],
    [101,104,"Les neuf signes de Moussa devant Fir‘awn","Fir‘awn veut expulser les enfants d’Israël. C’est lui qui est englouti avec les siens.",101,"وَلَقَدْ ءَاتَيْنَا مُوسَىٰ تِسْعَ ءَايَـٰتٍۭ بَيِّنَـٰتٍۢ ۖ فَسْـَٔلْ بَنِىٓ إِسْرَٰٓءِيلَ إِذْ جَآءَهُمْ فَقَالَ لَهُۥ فِرْعَوْنُ إِنِّى لَأَظُنُّكَ يَـٰمُوسَىٰ مَسْحُورًۭا"],
    [105,111,"Le Coran révélé progressivement","La récitation se fait avec soin. Ceux qui ont reçu la connaissance tombent en prosternation, en larmes.",105,"وَبِٱلْحَقِّ أَنزَلْنَـٰهُ وَبِٱلْحَقِّ نَزَلَ ۗ وَمَآ أَرْسَلْنَـٰكَ إِلَّا مُبَشِّرًۭا وَنَذِيرًۭا"]
  ]],
  18: ["Quatre récits rythment Al-Kahf. Retiens une caverne, deux jardins, un voyage d’apprentissage et une barrière entre deux montagnes.", [
    [1,8,"La parure de la terre est une épreuve","Le Livre annonce et avertit. Ce qui embellit aujourd’hui la terre deviendra un sol nu.",1,"ٱلْحَمْدُ لِلَّهِ ٱلَّذِىٓ أَنزَلَ عَلَىٰ عَبْدِهِ ٱلْكِتَـٰبَ وَلَمْ يَجْعَل لَّهُۥ عِوَجَاۜ"],
    [9,26,"Les jeunes de la Caverne et leur chien","Réveillés après un long sommeil, ils envoient l’un des leurs acheter de la nourriture avec une pièce d’argent.",9,"أَمْ حَسِبْتَ أَنَّ أَصْحَـٰبَ ٱلْكَهْفِ وَٱلرَّقِيمِ كَانُوا۟ مِنْ ءَايَـٰتِنَا عَجَبًا"],
    [27,31,"La compagnie de ceux qui invoquent Allah","Le Prophète est invité à rester avec ceux qui invoquent leur Seigneur matin et soir.",27,"وَٱتْلُ مَآ أُوحِىَ إِلَيْكَ مِن كِتَابِ رَبِّكَ ۖ لَا مُبَدِّلَ لِكَلِمَـٰتِهِۦ وَلَن تَجِدَ مِن دُونِهِۦ مُلْتَحَدًۭا"],
    [32,44,"Le propriétaire des deux jardins et son compagnon","Persuadé que ses biens dureront, il retrouve ses treilles effondrées et regrette son attitude.",32,"۞ وَٱضْرِبْ لَهُم مَّثَلًۭا رَّجُلَيْنِ جَعَلْنَا لِأَحَدِهِمَا جَنَّتَيْنِ مِنْ أَعْنَـٰبٍۢ وَحَفَفْنَـٰهُمَا بِنَخْلٍۢ وَجَعَلْنَا بَيْنَهُمَا زَرْعًۭا"],
    [45,49,"La végétation dispersée par le vent","Les richesses passent. Le registre des œuvres, lui, ne laisse de côté ni petite ni grande action.",45,"وَٱضْرِبْ لَهُم مَّثَلَ ٱلْحَيَوٰةِ ٱلدُّنْيَا كَمَآءٍ أَنزَلْنَـٰهُ مِنَ ٱلسَّمَآءِ فَٱخْتَلَطَ بِهِۦ نَبَاتُ ٱلْأَرْضِ فَأَصْبَحَ هَشِيمًۭا تَذْرُوهُ ٱلرِّيَـٰحُ ۗ وَكَانَ ٱللَّهُ عَلَىٰ كُلِّ شَىْءٍۢ مُّقْتَدِرًا"],
    [50,59,"Iblis et les protecteurs impuissants","Pourquoi prendre pour allié celui qui a désobéi ? Les associés invoqués ne répondent pas.",50,"وَإِذْ قُلْنَا لِلْمَلَـٰٓئِكَةِ ٱسْجُدُوا۟ لِـَٔادَمَ فَسَجَدُوٓا۟ إِلَّآ إِبْلِيسَ كَانَ مِنَ ٱلْجِنِّ فَفَسَقَ عَنْ أَمْرِ رَبِّهِۦٓ ۗ أَفَتَتَّخِذُونَهُۥ وَذُرِّيَّتَهُۥٓ أَوْلِيَآءَ مِن دُونِى وَهُمْ لَكُمْ عَدُوٌّۢ ۚ بِئْسَ لِلظَّـٰلِمِينَ بَدَلًۭا"],
    [60,82,"Moussa et le serviteur d’Allah","Une embarcation endommagée, un garçon et un mur relevé éprouvent la patience de Moussa avant que les raisons lui soient expliquées.",60,"وَإِذْ قَالَ مُوسَىٰ لِفَتَىٰهُ لَآ أَبْرَحُ حَتَّىٰٓ أَبْلُغَ مَجْمَعَ ٱلْبَحْرَيْنِ أَوْ أَمْضِىَ حُقُبًۭا"],
    [83,98,"Dhoul-Qarnayn et la barrière contre Yajouj et Majouj","Entre deux montagnes, les habitants participent à l’ouvrage de fer et de cuivre. Dhoul-Qarnayn en attribue le mérite à Allah.",83,"وَيَسْـَٔلُونَكَ عَن ذِى ٱلْقَرْنَيْنِ ۖ قُلْ سَأَتْلُوا۟ عَلَيْكُم مِّنْهُ ذِكْرًا"],
    [99,110,"Les œuvres perdues et la rencontre du Seigneur","Certains pensent bien agir alors que leurs efforts sont perdus. La fin appelle à agir avec droiture et sincérité.",99,"۞ وَتَرَكْنَا بَعْضَهُمْ يَوْمَئِذٍۢ يَمُوجُ فِى بَعْضٍۢ ۖ وَنُفِخَ فِى ٱلصُّورِ فَجَمَعْنَـٰهُمْ جَمْعًۭا"]
  ]],
  19: ["Deux naissances extraordinaires ouvrent le récit. Quand l’homme doute ensuite de renaître, souviens-toi de sa première création.", [
    [1,15,"Zakariya et l’annonce de la naissance de Yahya","Malgré sa vieillesse et la stérilité de son épouse, Zakariya reçoit la réponse à son invocation secrète.",2,"ذِكْرُ رَحْمَتِ رَبِّكَ عَبْدَهُۥ زَكَرِيَّآ"],
    [16,40,"Maryam et la naissance d’Issa sans père","Seule près du palmier, Maryam traverse l’accouchement. Devant son peuple, elle désigne Issa qui parle au berceau.",16,"وَٱذْكُرْ فِى ٱلْكِتَـٰبِ مَرْيَمَ إِذِ ٱنتَبَذَتْ مِنْ أَهْلِهَا مَكَانًۭا شَرْقِيًّۭا"],
    [41,50,"Ibrahim face à son père idolâtre","Ibrahim appelle son père avec douceur. Menacé de lapidation, il lui souhaite la paix et s’éloigne.",41,"وَٱذْكُرْ فِى ٱلْكِتَـٰبِ إِبْرَٰهِيمَ ۚ إِنَّهُۥ كَانَ صِدِّيقًۭا نَّبِيًّا"],
    [51,58,"Moussa, Haroun, Ismaïl et Idris","Moussa est appelé près du mont, Haroun lui est accordé comme prophète, Ismaïl tient parole et Idris est élevé en dignité.",51,"وَٱذْكُرْ فِى ٱلْكِتَـٰبِ مُوسَىٰٓ ۚ إِنَّهُۥ كَانَ مُخْلَصًۭا وَكَانَ رَسُولًۭا نَّبِيًّۭا"],
    [59,65,"Les générations qui délaissent la prière","Après les prophètes qui se prosternaient en pleurant viennent ceux qui suivent leurs passions. Le repentir reste ouvert.",59,"۞ فَخَلَفَ مِنۢ بَعْدِهِمْ خَلْفٌ أَضَاعُوا۟ ٱلصَّلَوٰةَ وَٱتَّبَعُوا۟ ٱلشَّهَوَٰتِ ۖ فَسَوْفَ يَلْقَوْنَ غَيًّا"],
    [66,87,"L’homme qui doute de sa résurrection","Allah lui rappelle qu’Il l’a créé lorsqu’il n’était rien. Les biens et les enfants ne garantissent pas le salut.",66,"وَيَقُولُ ٱلْإِنسَـٰنُ أَءِذَا مَا مِتُّ لَسَوْفَ أُخْرَجُ حَيًّا"],
    [88,98,"Les cieux menacent de se fendre","Attribuer un enfant au Tout Miséricordieux ébranle la création. Chacun se présentera seul devant Lui comme serviteur.",88,"وَقَالُوا۟ ٱتَّخَذَ ٱلرَّحْمَـٰنُ وَلَدًۭا"]
  ]],
  20: ["Suis Moussa du feu aperçu au loin jusqu’au retour auprès de son peuple. Le rappel et l’oubli relient ensuite son histoire à celle d’Adam.", [
    [1,8,"Le Coran, un rappel","Le Coran vient rappeler et non accabler. Allah connaît le secret et ce qui est encore plus caché.",2,"مَآ أَنزَلْنَا عَلَيْكَ ٱلْقُرْءَانَ لِتَشْقَىٰٓ"],
    [9,36,"Moussa entend l’appel dans la vallée de Touwa","Venu chercher du feu, il reçoit les signes du bâton et de la main et demande l’aide de Haroun.",9,"وَهَلْ أَتَىٰكَ حَدِيثُ مُوسَىٰٓ"],
    [37,41,"Moussa rendu à sa mère","Le coffre confié au fleuve, la sœur qui suit l’enfant et le séjour à Madyan rappellent la protection reçue.",37,"وَلَقَدْ مَنَنَّا عَلَيْكَ مَرَّةً أُخْرَىٰٓ"],
    [42,56,"Moussa et Haroun devant Fir‘awn","Ils doivent lui parler avec douceur et demander la libération des enfants d’Israël.",42,"ٱذْهَبْ أَنتَ وَأَخُوكَ بِـَٔايَـٰتِى وَلَا تَنِيَا فِى ذِكْرِى"],
    [57,76,"Les magiciens se prosternent devant le signe de Moussa","Leurs cordes semblent bouger. Le bâton engloutit leur illusion et ils maintiennent leur foi malgré les menaces.",57,"قَالَ أَجِئْتَنَا لِتُخْرِجَنَا مِنْ أَرْضِنَا بِسِحْرِكَ يَـٰمُوسَىٰ"],
    [77,82,"Moussa et le chemin sec dans la mer","Le peuple traverse, Fir‘awn est submergé. La manne et les cailles rappellent les dons reçus.",77,"وَلَقَدْ أَوْحَيْنَآ إِلَىٰ مُوسَىٰٓ أَنْ أَسْرِ بِعِبَادِى فَٱضْرِبْ لَهُمْ طَرِيقًۭا فِى ٱلْبَحْرِ يَبَسًۭا لَّا تَخَـٰفُ دَرَكًۭا وَلَا تَخْشَىٰ"],
    [83,98,"Le veau d’As-Samiri et le retour de Moussa","Pressé de retrouver son Seigneur, Moussa découvre à son retour le veau qui mugit. Il interroge Haroun puis As-Samiri.",83,"۞ وَمَآ أَعْجَلَكَ عَن قَوْمِكَ يَـٰمُوسَىٰ"],
    [99,114,"La Trompe et les montagnes réduites en poussière","Les hommes discutent du temps passé sur terre. Leurs voix s’abaissent devant le Tout Miséricordieux.",99,"كَذَٰلِكَ نَقُصُّ عَلَيْكَ مِنْ أَنۢبَآءِ مَا قَدْ سَبَقَ ۚ وَقَدْ ءَاتَيْنَـٰكَ مِن لَّدُنَّا ذِكْرًۭا"],
    [115,127,"Adam oublie l’engagement","Satan lui fait miroiter l’immortalité. Après la faute vient le repentir, puis la promesse d’une guidée.",115,"وَلَقَدْ عَهِدْنَآ إِلَىٰٓ ءَادَمَ مِن قَبْلُ فَنَسِىَ وَلَمْ نَجِدْ لَهُۥ عَزْمًۭا"],
    [128,135,"La patience et la prière en famille","Le Prophète est invité à ne pas envier les biens passagers et à persévérer dans la prière avec les siens.",128,"أَفَلَمْ يَهْدِ لَهُمْ كَمْ أَهْلَكْنَا قَبْلَهُم مِّنَ ٱلْقُرُونِ يَمْشُونَ فِى مَسَـٰكِنِهِمْ ۗ إِنَّ فِى ذَٰلِكَ لَـَٔايَـٰتٍۢ لِّأُو۟لِى ٱلنُّهَىٰ"]
  ]],
  21: ["Le compte approche tandis que les hommes se distraient. Écoute comment les prophètes se tournent vers Allah dans des épreuves différentes.", [
    [1,15,"L'échéance approche","Le rappel est accueilli avec distraction. Les opposants hésitent entre plusieurs accusations contre le Messager.",1,"ٱقْتَرَبَ لِلنَّاسِ حِسَابُهُمْ وَهُمْ فِى غَفْلَةٍۢ مُّعْرِضُونَ"],
    [16,29,"La création a un sens","L’hypothèse de plusieurs divinités est confrontée à l’ordre des cieux et de la terre.",16,"وَمَا خَلَقْنَا ٱلسَّمَآءَ وَٱلْأَرْضَ وَمَا بَيْنَهُمَا لَـٰعِبِينَ"],
    [30,47,"L’eau, la vie et la mort","Toute chose vivante est liée à l’eau. Chacun goûtera la mort et sera éprouvé par le mal comme par le bien.",30,"أَوَلَمْ يَرَ ٱلَّذِينَ كَفَرُوٓا۟ أَنَّ ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضَ كَانَتَا رَتْقًۭا فَفَتَقْنَـٰهُمَا ۖ وَجَعَلْنَا مِنَ ٱلْمَآءِ كُلَّ شَىْءٍ حَىٍّ ۖ أَفَلَا يُؤْمِنُونَ"],
    [48,50,"Moussa et Haroun reçoivent le discernement","Leur lumière et leur rappel sont rapprochés du rappel béni maintenant révélé.",48,"وَلَقَدْ ءَاتَيْنَا مُوسَىٰ وَهَـٰرُونَ ٱلْفُرْقَانَ وَضِيَآءًۭ وَذِكْرًۭا لِّلْمُتَّقِينَ"],
    [51,73,"Ibrahim et la grande idole laissée intacte","Ibrahim invite son peuple à interroger les statues. Jeté au feu, il est protégé lorsque celui-ci devient fraîcheur et paix.",51,"۞ وَلَقَدْ ءَاتَيْنَآ إِبْرَٰهِيمَ رُشْدَهُۥ مِن قَبْلُ وَكُنَّا بِهِۦ عَـٰلِمِينَ"],
    [74,91,"De Lout à Maryam, des secours différents","Nouh est délivré, Daoud et Soulayman jugent, Ayyoub est soulagé, Younous invoque dans les ténèbres et Zakariya reçoit Yahya.",74,"وَلُوطًا ءَاتَيْنَـٰهُ حُكْمًۭا وَعِلْمًۭا وَنَجَّيْنَـٰهُ مِنَ ٱلْقَرْيَةِ ٱلَّتِى كَانَت تَّعْمَلُ ٱلْخَبَـٰٓئِثَ ۗ إِنَّهُمْ كَانُوا۟ قَوْمَ سَوْءٍۢ فَـٰسِقِينَ"],
    [92,112,"Une communauté et un seul Seigneur","Les divisions des hommes précèdent le retour à Allah. La mission du Prophète est présentée comme une miséricorde pour les mondes.",92,"إِنَّ هَـٰذِهِۦٓ أُمَّتُكُمْ أُمَّةًۭ وَٰحِدَةًۭ وَأَنَا۠ رَبُّكُمْ فَٱعْبُدُونِ"]
  ]],
  22: ["Le séisme de l’Heure, la terre qui reverdit et le pèlerinage invitent à réfléchir au retour à Allah et au sens des rites.", [
    [1,7,"Le séisme de l’Heure et la création de l’homme","La formation de l’être humain et le sol qui revit sous la pluie répondent au doute sur la résurrection.",1,"يَـٰٓأَيُّهَا ٱلنَّاسُ ٱتَّقُوا۟ رَبَّكُمْ ۚ إِنَّ زَلْزَلَةَ ٱلسَّاعَةِ شَىْءٌ عَظِيمٌۭ"],
    [8,16,"Une foi suspendue aux circonstances","Certains restent sereins dans la prospérité mais se détournent dès que l’épreuve les atteint.",8,"وَمِنَ ٱلنَّاسِ مَن يُجَـٰدِلُ فِى ٱللَّهِ بِغَيْرِ عِلْمٍۢ وَلَا هُدًۭى وَلَا كِتَـٰبٍۢ مُّنِيرٍۢ"],
    [17,25,"Deux groupes et l’accès à la Mosquée sacrée","Deux sorts sont décrits avant l’avertissement adressé à ceux qui empêchent l’accès au sanctuaire.",17,"إِنَّ ٱلَّذِينَ ءَامَنُوا۟ وَٱلَّذِينَ هَادُوا۟ وَٱلصَّـٰبِـِٔينَ وَٱلنَّصَـٰرَىٰ وَٱلْمَجُوسَ وَٱلَّذِينَ أَشْرَكُوٓا۟ إِنَّ ٱللَّهَ يَفْصِلُ بَيْنَهُمْ يَوْمَ ٱلْقِيَـٰمَةِ ۚ إِنَّ ٱللَّهَ عَلَىٰ كُلِّ شَىْءٍۢ شَهِيدٌ"],
    [26,37,"Ibrahim appelle les hommes au pèlerinage","Les pèlerins arrivent de loin. Du sacrifice, c’est la piété qui parvient à Allah.",26,"وَإِذْ بَوَّأْنَا لِإِبْرَٰهِيمَ مَكَانَ ٱلْبَيْتِ أَن لَّا تُشْرِكْ بِى شَيْـًۭٔا وَطَهِّرْ بَيْتِىَ لِلطَّآئِفِينَ وَٱلْقَآئِمِينَ وَٱلرُّكَّعِ ٱلسُّجُودِ"],
    [38,48,"Les expulsés et les lieux de culte","Le passage évoque ceux qui ont été chassés pour leur foi, puis les ruines des peuples précédents.",38,"۞ إِنَّ ٱللَّهَ يُدَٰفِعُ عَنِ ٱلَّذِينَ ءَامَنُوٓا۟ ۗ إِنَّ ٱللَّهَ لَا يُحِبُّ كُلَّ خَوَّانٍۢ كَفُورٍ"],
    [49,57,"Le Messager chargé d’avertir","Les obstacles rencontrés par les messagers mettent les cœurs à l’épreuve. Le jugement appartient à Allah.",49,"قُلْ يَـٰٓأَيُّهَا ٱلنَّاسُ إِنَّمَآ أَنَا۠ لَكُمْ نَذِيرٌۭ مُّبِينٌۭ"],
    [58,66,"Les émigrés et les signes de la création","À la promesse faite aux émigrés succèdent la nuit, le jour, la pluie et les bateaux sur la mer.",58,"وَٱلَّذِينَ هَاجَرُوا۟ فِى سَبِيلِ ٱللَّهِ ثُمَّ قُتِلُوٓا۟ أَوْ مَاتُوا۟ لَيَرْزُقَنَّهُمُ ٱللَّهُ رِزْقًا حَسَنًۭا ۚ وَإِنَّ ٱللَّهَ لَهُوَ خَيْرُ ٱلرَّٰزِقِينَ"],
    [67,78,"La mouche que les idoles ne peuvent créer","Même réunies, elles ne peuvent reprendre ce que la mouche emporte. La fin appelle à la prière et au bien.",67,"لِّكُلِّ أُمَّةٍۢ جَعَلْنَا مَنسَكًا هُمْ نَاسِكُوهُ ۖ فَلَا يُنَـٰزِعُنَّكَ فِى ٱلْأَمْرِ ۚ وَٱدْعُ إِلَىٰ رَبِّكَ ۖ إِنَّكَ لَعَلَىٰ هُدًۭى مُّسْتَقِيمٍۢ"]
  ]],
  23: ["La sourate commence par ceux qui réussissent et se termine par la pesée des œuvres. Quels comportements relient les deux ?", [
    [1,11,"Les croyants qui réussissent","L’humilité dans la prière ouvre la liste. La fidélité aux engagements et la préservation des prières la complètent.",1,"قَدْ أَفْلَحَ ٱلْمُؤْمِنُونَ"],
    [12,22,"La création de l'homme et les bienfaits","Des étapes de la création humaine, le regard passe à l’eau conservée dans le sol, aux jardins et aux troupeaux.",12,"وَلَقَدْ خَلَقْنَا ٱلْإِنسَـٰنَ مِن سُلَـٰلَةٍۢ مِّن طِينٍۢ"],
    [23,30,"Nouh construit l’arche","Face au refus des notables, il reçoit l’ordre d’embarquer puis demande à débarquer en un lieu béni.",23,"وَلَقَدْ أَرْسَلْنَا نُوحًا إِلَىٰ قَوْمِهِۦ فَقَالَ يَـٰقَوْمِ ٱعْبُدُوا۟ ٱللَّهَ مَا لَكُم مِّنْ إِلَـٰهٍ غَيْرُهُۥٓ ۖ أَفَلَا تَتَّقُونَ"],
    [31,44,"Les objections se répètent après Nouh","Des peuples successifs refusent qu’un humain les guide et contestent la vie après la mort.",31,"ثُمَّ أَنشَأْنَا مِنۢ بَعْدِهِمْ قَرْنًا ءَاخَرِينَ"],
    [45,50,"Moussa, Haroun, Issa et Maryam","Fir‘awn rejette deux messagers humains. Le fils de Maryam et sa mère sont présentés ensemble comme un signe.",45,"ثُمَّ أَرْسَلْنَا مُوسَىٰ وَأَخَاهُ هَـٰرُونَ بِـَٔايَـٰتِنَا وَسُلْطَـٰنٍۢ مُّبِينٍ"],
    [51,77,"Ceux qui se hâtent vers le bien","Les biens et les enfants peuvent tromper. Ceux qui donnent restent conscients de leur retour auprès d’Allah.",51,"يَـٰٓأَيُّهَا ٱلرُّسُلُ كُلُوا۟ مِنَ ٱلطَّيِّبَـٰتِ وَٱعْمَلُوا۟ صَـٰلِحًا ۖ إِنِّى بِمَا تَعْمَلُونَ عَلِيمٌۭ"],
    [78,92,"À qui appartient la terre ?","Les réponses reconnaissent la souveraineté d’Allah. Pourquoi alors contester la résurrection ?",78,"وَهُوَ ٱلَّذِىٓ أَنشَأَ لَكُمُ ٱلسَّمْعَ وَٱلْأَبْصَـٰرَ وَٱلْأَفْـِٔدَةَ ۚ قَلِيلًۭا مَّا تَشْكُرُونَ"],
    [93,118,"La demande de retourner sur terre","À la mort, l’homme veut agir autrement. Une barrière le sépare du retour jusqu’à la résurrection.",93,"قُل رَّبِّ إِمَّا تُرِيَنِّى مَا يُوعَدُونَ"]
  ]],
  24: ["De l’accusation publique à l’intimité du foyer, la sourate apprend à protéger l’honneur, le regard et la vie privée.", [
    [1,10,"Les accusations et les témoins","Le texte précise les exigences de preuve et le cas particulier des accusations entre époux.",1,"سُورَةٌ أَنزَلْنَـٰهَا وَفَرَضْنَـٰهَا وَأَنزَلْنَا فِيهَآ ءَايَـٰتٍۭ بَيِّنَـٰتٍۢ لَّعَلَّكُمْ تَذَكَّرُونَ"],
    [11,26,"La calomnie transmise de bouche en bouche","Chacun est invité à se demander pourquoi il a répété une information dont il n’avait aucune connaissance.",11,"إِنَّ ٱلَّذِينَ جَآءُو بِٱلْإِفْكِ عُصْبَةٌۭ مِّنكُمْ ۚ لَا تَحْسَبُوهُ شَرًّۭا لَّكُم ۖ بَلْ هُوَ خَيْرٌۭ لَّكُمْ ۚ لِكُلِّ ٱمْرِئٍۢ مِّنْهُم مَّا ٱكْتَسَبَ مِنَ ٱلْإِثْمِ ۚ وَٱلَّذِى تَوَلَّىٰ كِبْرَهُۥ مِنْهُمْ لَهُۥ عَذَابٌ عَظِيمٌۭ"],
    [27,34,"Entrer chez autrui et baisser le regard","Demander la permission, saluer et respecter l’intimité précèdent l’appel à la pudeur.",27,"يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لَا تَدْخُلُوا۟ بُيُوتًا غَيْرَ بُيُوتِكُمْ حَتَّىٰ تَسْتَأْنِسُوا۟ وَتُسَلِّمُوا۟ عَلَىٰٓ أَهْلِهَا ۚ ذَٰلِكُمْ خَيْرٌۭ لَّكُمْ لَعَلَّكُمْ تَذَكَّرُونَ"],
    [35,46,"La niche, la lampe et le verre","L’image de la lumière contraste avec le mirage dans le désert et les ténèbres d’une mer profonde.",36,"فِى بُيُوتٍ أَذِنَ ٱللَّهُ أَن تُرْفَعَ وَيُذْكَرَ فِيهَا ٱسْمُهُۥ يُسَبِّحُ لَهُۥ فِيهَا بِٱلْغُدُوِّ وَٱلْـَٔاصَالِ"],
    [47,57,"Accepter le jugement du Messager","Certains ne viennent que si la décision les avantage. Les croyants écoutent et obéissent.",47,"وَيَقُولُونَ ءَامَنَّا بِٱللَّهِ وَبِٱلرَّسُولِ وَأَطَعْنَا ثُمَّ يَتَوَلَّىٰ فَرِيقٌۭ مِّنْهُم مِّنۢ بَعْدِ ذَٰلِكَ ۚ وَمَآ أُو۟لَـٰٓئِكَ بِٱلْمُؤْمِنِينَ"],
    [58,64,"Les trois moments où demander permission","Avant l’aube, au repos de midi et après la prière du soir, l’intimité familiale est protégée.",59,"وَإِذَا بَلَغَ ٱلْأَطْفَـٰلُ مِنكُمُ ٱلْحُلُمَ فَلْيَسْتَـْٔذِنُوا۟ كَمَا ٱسْتَـْٔذَنَ ٱلَّذِينَ مِن قَبْلِهِمْ ۚ كَذَٰلِكَ يُبَيِّنُ ٱللَّهُ لَكُمْ ءَايَـٰتِهِۦ ۗ وَٱللَّهُ عَلِيمٌ حَكِيمٌۭ"]
  ]],
  25: ["Que reproche-t-on au Messager et comment reconnaître les serviteurs du Tout Miséricordieux ? La sourate passe des objections aux actes.", [
    [1,20,"Pourquoi un Messager qui mange et marche au marché ?","Les opposants réclament un ange ou un trésor. Les messagers précédents vivaient eux aussi parmi les hommes.",1,"تَبَارَكَ ٱلَّذِى نَزَّلَ ٱلْفُرْقَانَ عَلَىٰ عَبْدِهِۦ لِيَكُونَ لِلْعَـٰلَمِينَ نَذِيرًا"],
    [21,34,"Le regret d’avoir suivi un mauvais compagnon","L’homme se mord les mains en regrettant son choix. Le Prophète déplore l’abandon du Coran.",21,"۞ وَقَالَ ٱلَّذِينَ لَا يَرْجُونَ لِقَآءَنَا لَوْلَآ أُنزِلَ عَلَيْنَا ٱلْمَلَـٰٓئِكَةُ أَوْ نَرَىٰ رَبَّنَا ۗ لَقَدِ ٱسْتَكْبَرُوا۟ فِىٓ أَنفُسِهِمْ وَعَتَوْ عُتُوًّۭا كَبِيرًۭا"],
    [35,44,"Les peuples disparus et leurs traces","Les récits de Moussa, de Nouh, des ‘Ad et des Thamoud rappellent les conséquences du rejet.",35,"وَلَقَدْ ءَاتَيْنَا مُوسَى ٱلْكِتَـٰبَ وَجَعَلْنَا مَعَهُۥٓ أَخَاهُ هَـٰرُونَ وَزِيرًۭا"],
    [45,62,"L’ombre qui s’étend et les deux mers","Le soleil révèle l’ombre, la pluie ranime le sol et une séparation distingue l’eau douce de l’eau salée.",45,"أَلَمْ تَرَ إِلَىٰ رَبِّكَ كَيْفَ مَدَّ ٱلظِّلَّ وَلَوْ شَآءَ لَجَعَلَهُۥ سَاكِنًۭا ثُمَّ جَعَلْنَا ٱلشَّمْسَ عَلَيْهِ دَلِيلًۭا"],
    [63,77,"La démarche des serviteurs du Tout Miséricordieux","Ils répondent avec paix, veillent en prière, dépensent avec mesure et demandent que leur famille réjouisse leurs yeux.",63,"وَعِبَادُ ٱلرَّحْمَـٰنِ ٱلَّذِينَ يَمْشُونَ عَلَى ٱلْأَرْضِ هَوْنًۭا وَإِذَا خَاطَبَهُمُ ٱلْجَـٰهِلُونَ قَالُوا۟ سَلَـٰمًۭا"]
  ]],
  26: ["Après chaque récit, écoute revenir le même rappel sur le signe, la puissance et la miséricorde. Quelle réponse chaque peuple donne-t-il ?", [
    [1,9,"Le chagrin du Prophète devant le refus","La diversité des plantes de la terre offre déjà un signe à ceux qui veulent regarder.",2,"تِلْكَ ءَايَـٰتُ ٱلْكِتَـٰبِ ٱلْمُبِينِ"],
    [10,68,"Moussa, les magiciens et la mer ouverte","Après la confrontation chez Fir‘awn, les deux groupes se voient près de la mer. Moussa affirme que son Seigneur le guidera.",10,"وَإِذْ نَادَىٰ رَبُّكَ مُوسَىٰٓ أَنِ ٱئْتِ ٱلْقَوْمَ ٱلظَّـٰلِمِينَ"],
    [69,104,"Ibrahim interroge son père et son peuple","Les idoles entendent-elles ? Ibrahim décrit ensuite Celui qui le nourrit, le guérit et lui donnera de nouveau la vie.",69,"وَٱتْلُ عَلَيْهِمْ نَبَأَ إِبْرَٰهِيمَ"],
    [105,122,"Nouh refuse de chasser les croyants","Les notables méprisent ses compagnons. Nouh rappelle que leur compte appartient à Allah.",105,"كَذَّبَتْ قَوْمُ نُوحٍ ٱلْمُرْسَلِينَ"],
    [123,140,"Houd et les monuments des ‘Ad","Houd interroge les constructions élevées sur les hauteurs et l’espoir de durer toujours.",123,"كَذَّبَتْ عَادٌ ٱلْمُرْسَلِينَ"],
    [141,159,"Salih et le partage de l’eau","La chamelle et les habitants ont chacun leur jour pour boire. Les Thamoud tuent la chamelle.",141,"كَذَّبَتْ ثَمُودُ ٱلْمُرْسَلِينَ"],
    [160,175,"Lout menacé d’expulsion","Face à la conduite de son peuple, Lout demande à être sauvé avec sa famille.",160,"كَذَّبَتْ قَوْمُ لُوطٍ ٱلْمُرْسَلِينَ"],
    [176,191,"Chouayb et la balance juste","Les gens d’Al-Ayka diminuent les mesures. Ils réclament un fragment du ciel et connaissent le jour de l’ombre.",176,"كَذَّبَ أَصْحَـٰبُ لْـَٔيْكَةِ ٱلْمُرْسَلِينَ"],
    [192,212,"L’Esprit fidèle et le cœur du Prophète","La révélation arrive en langue arabe claire et son annonce figure dans les Écritures antérieures.",192,"وَإِنَّهُۥ لَتَنزِيلُ رَبِّ ٱلْعَـٰلَمِينَ"],
    [213,227,"Les proches du Prophète et les poètes","Le texte distingue les paroles sans actes de celles des poètes qui croient, agissent bien et se souviennent d’Allah.",213,"فَلَا تَدْعُ مَعَ ٱللَّهِ إِلَـٰهًا ءَاخَرَ فَتَكُونَ مِنَ ٱلْمُعَذَّبِينَ"]
  ]],
  27: ["Une fourmi avertit, une huppe rapporte une nouvelle et une reine délibère. Suis ce que Soulayman fait de ce qu’il apprend.", [
    [1,6,"Un guide et une bonne annonce","Le Livre guide ceux qui prient, donnent la zakat et croient fermement à l’au-delà.",1,"طسٓ ۚ تِلْكَ ءَايَـٰتُ ٱلْقُرْءَانِ وَكِتَابٍۢ مُّبِينٍ"],
    [7,14,"Moussa cherche une braise pour sa famille","Près du feu, il reçoit deux signes, son bâton et sa main devenue blanche.",7,"إِذْ قَالَ مُوسَىٰ لِأَهْلِهِۦٓ إِنِّىٓ ءَانَسْتُ نَارًۭا سَـَٔاتِيكُم مِّنْهَا بِخَبَرٍ أَوْ ءَاتِيكُم بِشِهَابٍۢ قَبَسٍۢ لَّعَلَّكُمْ تَصْطَلُونَ"],
    [15,44,"Soulayman, la fourmi et la reine de Saba","Une fourmi le fait sourire. La huppe rapporte une nouvelle de Saba. Une lettre puis un trône déplacé précèdent la venue de la reine.",15,"وَلَقَدْ ءَاتَيْنَا دَاوُۥدَ وَسُلَيْمَـٰنَ عِلْمًۭا ۖ وَقَالَا ٱلْحَمْدُ لِلَّهِ ٱلَّذِى فَضَّلَنَا عَلَىٰ كَثِيرٍۢ مِّنْ عِبَادِهِ ٱلْمُؤْمِنِينَ"],
    [45,53,"Salih et le complot des neuf hommes","Ils projettent une attaque nocturne contre sa famille. Leur complot se retourne contre eux.",45,"وَلَقَدْ أَرْسَلْنَآ إِلَىٰ ثَمُودَ أَخَاهُمْ صَـٰلِحًا أَنِ ٱعْبُدُوا۟ ٱللَّهَ فَإِذَا هُمْ فَرِيقَانِ يَخْتَصِمُونَ"],
    [54,58,"Lout et sa famille menacés d’expulsion","Son peuple leur reproche de vouloir rester purs. Sa femme reste en arrière.",54,"وَلُوطًا إِذْ قَالَ لِقَوْمِهِۦٓ أَتَأْتُونَ ٱلْفَـٰحِشَةَ وَأَنتُمْ تُبْصِرُونَ"],
    [59,66,"Qui répond à celui qui est dans la détresse ?","Les jardins, les rivières et les repères dans l’obscurité accompagnent une série de questions sur le Créateur.",59,"قُلِ ٱلْحَمْدُ لِلَّهِ وَسَلَـٰمٌ عَلَىٰ عِبَادِهِ ٱلَّذِينَ ٱصْطَفَىٰٓ ۗ ءَآللَّهُ خَيْرٌ أَمَّا يُشْرِكُونَ"],
    [67,81,"Le doute sur la résurrection","Les opposants invoquent leurs ancêtres. Le Coran clarifie plusieurs désaccords des enfants d’Israël.",67,"وَقَالَ ٱلَّذِينَ كَفَرُوٓا۟ أَءِذَا كُنَّا تُرَٰبًۭا وَءَابَآؤُنَآ أَئِنَّا لَمُخْرَجُونَ"],
    [82,93,"La bête de la terre et les montagnes en marche","Au souffle dans la Trompe, les montagnes apparemment immobiles passent comme les nuages.",82,"۞ وَإِذَا وَقَعَ ٱلْقَوْلُ عَلَيْهِمْ أَخْرَجْنَا لَهُمْ دَآبَّةًۭ مِّنَ ٱلْأَرْضِ تُكَلِّمُهُمْ أَنَّ ٱلنَّاسَ كَانُوا۟ بِـَٔايَـٰتِنَا لَا يُوقِنُونَ"]
  ]],
  28: ["Moussa grandit chez celui qui le redoute. Plus tard, Qaroun se croit protégé par ses trésors. Quel pouvoir résiste à Allah ?", [
    [1,6,"Fir‘awn divise les habitants","Il opprime une partie de la population tandis qu’Allah veut établir ceux qui sont affaiblis.",2,"تِلْكَ ءَايَـٰتُ ٱلْكِتَـٰبِ ٱلْمُبِينِ"],
    [7,13,"Moussa recueilli par la famille de Fir‘awn","Sa sœur le suit de loin. L’enfant refuse les nourrices et revient ainsi à sa mère.",7,"وَأَوْحَيْنَآ إِلَىٰٓ أُمِّ مُوسَىٰٓ أَنْ أَرْضِعِيهِ ۖ فَإِذَا خِفْتِ عَلَيْهِ فَأَلْقِيهِ فِى ٱلْيَمِّ وَلَا تَخَافِى وَلَا تَحْزَنِىٓ ۖ إِنَّا رَآدُّوهُ إِلَيْكِ وَجَاعِلُوهُ مِنَ ٱلْمُرْسَلِينَ"],
    [14,21,"Moussa quitte la ville après un coup mortel","Il demande pardon. Un homme accourt pour le prévenir du projet des notables.",14,"وَلَمَّا بَلَغَ أَشُدَّهُۥ وَٱسْتَوَىٰٓ ءَاتَيْنَـٰهُ حُكْمًۭا وَعِلْمًۭا ۚ وَكَذَٰلِكَ نَجْزِى ٱلْمُحْسِنِينَ"],
    [22,28,"Moussa abreuve les troupeaux de deux femmes à Madyan","L’une revient le chercher. Leur père lui propose un mariage assorti d’une durée de service.",22,"وَلَمَّا تَوَجَّهَ تِلْقَآءَ مَدْيَنَ قَالَ عَسَىٰ رَبِّىٓ أَن يَهْدِيَنِى سَوَآءَ ٱلسَّبِيلِ"],
    [29,42,"Moussa revient de Madyan et aperçoit un feu","Il reçoit sa mission, demande le soutien de Haroun et affronte le démenti de Fir‘awn.",29,"۞ فَلَمَّا قَضَىٰ مُوسَى ٱلْأَجَلَ وَسَارَ بِأَهْلِهِۦٓ ءَانَسَ مِن جَانِبِ ٱلطُّورِ نَارًۭا قَالَ لِأَهْلِهِ ٱمْكُثُوٓا۟ إِنِّىٓ ءَانَسْتُ نَارًۭا لَّعَلِّىٓ ءَاتِيكُم مِّنْهَا بِخَبَرٍ أَوْ جَذْوَةٍۢ مِّنَ ٱلنَّارِ لَعَلَّكُمْ تَصْطَلُونَ"],
    [43,56,"Le Livre de Moussa et les lecteurs qui reconnaissent le Coran","Le Prophète n’était pas témoin de ces scènes. Des lecteurs du Livre reconnaissent pourtant la vérité du message.",43,"وَلَقَدْ ءَاتَيْنَا مُوسَى ٱلْكِتَـٰبَ مِنۢ بَعْدِ مَآ أَهْلَكْنَا ٱلْقُرُونَ ٱلْأُولَىٰ بَصَآئِرَ لِلنَّاسِ وَهُدًۭى وَرَحْمَةًۭ لَّعَلَّهُمْ يَتَذَكَّرُونَ"],
    [57,75,"La crainte de perdre sa terre et les questions du Jugement","Le sanctuaire sûr est rappelé. Chacun devra répondre de son attitude envers les messagers.",57,"وَقَالُوٓا۟ إِن نَّتَّبِعِ ٱلْهُدَىٰ مَعَكَ نُتَخَطَّفْ مِنْ أَرْضِنَآ ۚ أَوَلَمْ نُمَكِّن لَّهُمْ حَرَمًا ءَامِنًۭا يُجْبَىٰٓ إِلَيْهِ ثَمَرَٰتُ كُلِّ شَىْءٍۢ رِّزْقًۭا مِّن لَّدُنَّا وَلَـٰكِنَّ أَكْثَرَهُمْ لَا يَعْلَمُونَ"],
    [76,82,"Qaroun englouti avec sa demeure","Les clés de ses trésors pèsent à un groupe d’hommes forts. Ceux qui l’enviaient changent d’avis le lendemain.",76,"۞ إِنَّ قَـٰرُونَ كَانَ مِن قَوْمِ مُوسَىٰ فَبَغَىٰ عَلَيْهِمْ ۖ وَءَاتَيْنَـٰهُ مِنَ ٱلْكُنُوزِ مَآ إِنَّ مَفَاتِحَهُۥ لَتَنُوٓأُ بِٱلْعُصْبَةِ أُو۟لِى ٱلْقُوَّةِ إِذْ قَالَ لَهُۥ قَوْمُهُۥ لَا تَفْرَحْ ۖ إِنَّ ٱللَّهَ لَا يُحِبُّ ٱلْفَرِحِينَ"],
    [83,88,"La demeure réservée aux humbles","Elle revient à ceux qui ne cherchent ni domination ni corruption. La fin rappelle que toute chose périra sauf Sa Face.",83,"تِلْكَ ٱلدَّارُ ٱلْـَٔاخِرَةُ نَجْعَلُهَا لِلَّذِينَ لَا يُرِيدُونَ عُلُوًّۭا فِى ٱلْأَرْضِ وَلَا فَسَادًۭا ۚ وَٱلْعَـٰقِبَةُ لِلْمُتَّقِينَ"]
  ]],
  29: ["La foi est mise à l’épreuve. La maison de l’araignée donne une image de la fragilité des appuis choisis en dehors d’Allah.", [
    [1,13,"Dire que l’on croit suffit-il ?","Les épreuves révèlent la sincérité. Même sous la pression des parents, le croyant reste responsable de ses choix.",2,"أَحَسِبَ ٱلنَّاسُ أَن يُتْرَكُوٓا۟ أَن يَقُولُوٓا۟ ءَامَنَّا وَهُمْ لَا يُفْتَنُونَ"],
    [14,15,"Nouh et les neuf cent cinquante ans","Après ce long séjour parmi son peuple, le déluge survient et l’arche devient un signe.",14,"وَلَقَدْ أَرْسَلْنَا نُوحًا إِلَىٰ قَوْمِهِۦ فَلَبِثَ فِيهِمْ أَلْفَ سَنَةٍ إِلَّا خَمْسِينَ عَامًۭا فَأَخَذَهُمُ ٱلطُّوفَانُ وَهُمْ ظَـٰلِمُونَ"],
    [16,27,"Ibrahim sauvé du feu et la foi de Lout","Son peuple propose de le brûler. Allah le délivre et lui accorde Ishaq et Ya‘qoub.",16,"وَإِبْرَٰهِيمَ إِذْ قَالَ لِقَوْمِهِ ٱعْبُدُوا۟ ٱللَّهَ وَٱتَّقُوهُ ۖ ذَٰلِكُمْ خَيْرٌۭ لَّكُمْ إِن كُنتُمْ تَعْلَمُونَ"],
    [28,35,"Lout rassuré par ses visiteurs","Les messagers passent chez Ibrahim puis annoncent à Lout que sa famille sera sauvée, sauf son épouse.",28,"وَلُوطًا إِذْ قَالَ لِقَوْمِهِۦٓ إِنَّكُمْ لَتَأْتُونَ ٱلْفَـٰحِشَةَ مَا سَبَقَكُم بِهَا مِنْ أَحَدٍۢ مِّنَ ٱلْعَـٰلَمِينَ"],
    [36,40,"De Madyan à Qaroun, Fir‘awn et Haman","Vent, cri, engloutissement et noyade rappellent les différentes fins des peuples et des puissants.",36,"وَإِلَىٰ مَدْيَنَ أَخَاهُمْ شُعَيْبًۭا فَقَالَ يَـٰقَوْمِ ٱعْبُدُوا۟ ٱللَّهَ وَٱرْجُوا۟ ٱلْيَوْمَ ٱلْـَٔاخِرَ وَلَا تَعْثَوْا۟ فِى ٱلْأَرْضِ مُفْسِدِينَ"],
    [41,44,"La maison fragile de l’araignée","L’abri qu’elle construit illustre la fragilité des protecteurs pris en dehors d’Allah.",41,"مَثَلُ ٱلَّذِينَ ٱتَّخَذُوا۟ مِن دُونِ ٱللَّهِ أَوْلِيَآءَ كَمَثَلِ ٱلْعَنكَبُوتِ ٱتَّخَذَتْ بَيْتًۭا ۖ وَإِنَّ أَوْهَنَ ٱلْبُيُوتِ لَبَيْتُ ٱلْعَنكَبُوتِ ۖ لَوْ كَانُوا۟ يَعْلَمُونَ"],
    [45,55,"La prière et le dialogue avec les gens du Livre","La prière détourne du blâmable. Le passage invite à discuter de la meilleure manière.",45,"ٱتْلُ مَآ أُوحِىَ إِلَيْكَ مِنَ ٱلْكِتَـٰبِ وَأَقِمِ ٱلصَّلَوٰةَ ۖ إِنَّ ٱلصَّلَوٰةَ تَنْهَىٰ عَنِ ٱلْفَحْشَآءِ وَٱلْمُنكَرِ ۗ وَلَذِكْرُ ٱللَّهِ أَكْبَرُ ۗ وَٱللَّهُ يَعْلَمُ مَا تَصْنَعُونَ"],
    [56,69,"La terre d’Allah est vaste","Les créatures qui ne transportent pas leur nourriture reçoivent leur subsistance. En mer, les voyageurs invoquent Allah sincèrement.",56,"يَـٰعِبَادِىَ ٱلَّذِينَ ءَامَنُوٓا۟ إِنَّ أَرْضِى وَٰسِعَةٌۭ فَإِيَّـٰىَ فَٱعْبُدُونِ"]
  ]],
  30: ["Au renversement de la défaite des Romains répondent d’autres changements, dans la nature, dans la vie humaine et à la résurrection.", [
    [1,10,"La défaite des Romains et leur victoire annoncée","Les hommes connaissent l’apparence de la vie présente mais négligent l’au-delà.",2,"غُلِبَتِ ٱلرُّومُ"],
    [11,19,"La création recommencée","Après le retour à Allah, les groupes se séparent et les associés ne peuvent intercéder pour leurs adorateurs.",11,"ٱللَّهُ يَبْدَؤُا۟ ٱلْخَلْقَ ثُمَّ يُعِيدُهُۥ ثُمَّ إِلَيْهِ تُرْجَعُونَ"],
    [20,27,"Les couples, les langues et les couleurs","L’affection entre époux, la diversité humaine, le sommeil et les éclairs sont présentés comme des signes.",20,"وَمِنْ ءَايَـٰتِهِۦٓ أَنْ خَلَقَكُم مِّن تُرَابٍۢ ثُمَّ إِذَآ أَنتُم بَشَرٌۭ تَنتَشِرُونَ"],
    [28,40,"La disposition originelle et le retour vers Allah","L’homme invoque Allah dans la difficulté. Le texte rappelle les droits du proche, du pauvre et du voyageur.",28,"ضَرَبَ لَكُم مَّثَلًۭا مِّنْ أَنفُسِكُمْ ۖ هَل لَّكُم مِّن مَّا مَلَكَتْ أَيْمَـٰنُكُم مِّن شُرَكَآءَ فِى مَا رَزَقْنَـٰكُمْ فَأَنتُمْ فِيهِ سَوَآءٌۭ تَخَافُونَهُمْ كَخِيفَتِكُمْ أَنفُسَكُمْ ۚ كَذَٰلِكَ نُفَصِّلُ ٱلْـَٔايَـٰتِ لِقَوْمٍۢ يَعْقِلُونَ"],
    [41,53,"Les désordres sur terre et en mer","Les actes humains ont des conséquences. Les vents poussent les nuages et la terre renaît après la pluie.",41,"ظَهَرَ ٱلْفَسَادُ فِى ٱلْبَرِّ وَٱلْبَحْرِ بِمَا كَسَبَتْ أَيْدِى ٱلنَّاسِ لِيُذِيقَهُم بَعْضَ ٱلَّذِى عَمِلُوا۟ لَعَلَّهُمْ يَرْجِعُونَ"],
    [54,60,"De la fragilité de l’enfance à celle de la vieillesse","Entre deux faiblesses vient la force. Au Jour dernier, la vie écoulée paraît très courte.",54,"۞ ٱللَّهُ ٱلَّذِى خَلَقَكُم مِّن ضَعْفٍۢ ثُمَّ جَعَلَ مِنۢ بَعْدِ ضَعْفٍۢ قُوَّةًۭ ثُمَّ جَعَلَ مِنۢ بَعْدِ قُوَّةٍۢ ضَعْفًۭا وَشَيْبَةًۭ ۚ يَخْلُقُ مَا يَشَآءُ ۖ وَهُوَ ٱلْعَلِيمُ ٱلْقَدِيرُ"]
  ]],
  31: ["Comment transmettre la sagesse à son enfant ? Louqman relie la foi aux gestes les plus ordinaires, jusqu’à la démarche et à la voix.", [
    [1,11,"Le Livre guide les bienfaisants","À l’écoute du Livre s’oppose celui qui se détourne avec arrogance comme s’il n’entendait rien.",2,"تِلْكَ ءَايَـٰتُ ٱلْكِتَـٰبِ ٱلْحَكِيمِ"],
    [12,19,"Louqman, son fils et le grain de moutarde","Même caché dans un rocher, le grain sera retrouvé. Louqman recommande la prière, la patience, la modestie et une voix mesurée.",12,"وَلَقَدْ ءَاتَيْنَا لُقْمَـٰنَ ٱلْحِكْمَةَ أَنِ ٱشْكُرْ لِلَّهِ ۚ وَمَن يَشْكُرْ فَإِنَّمَا يَشْكُرُ لِنَفْسِهِۦ ۖ وَمَن كَفَرَ فَإِنَّ ٱللَّهَ غَنِىٌّ حَمِيدٌۭ"],
    [20,32,"Les arbres changés en plumes","Même avec la mer et sept autres pour encre, les paroles d’Allah ne seraient pas épuisées.",20,"أَلَمْ تَرَوْا۟ أَنَّ ٱللَّهَ سَخَّرَ لَكُم مَّا فِى ٱلسَّمَـٰوَٰتِ وَمَا فِى ٱلْأَرْضِ وَأَسْبَغَ عَلَيْكُمْ نِعَمَهُۥ ظَـٰهِرَةًۭ وَبَاطِنَةًۭ ۗ وَمِنَ ٱلنَّاسِ مَن يُجَـٰدِلُ فِى ٱللَّهِ بِغَيْرِ عِلْمٍۢ وَلَا هُدًۭى وَلَا كِتَـٰبٍۢ مُّنِيرٍۢ"],
    [33,34,"Ce que l’homme ignore de demain","Personne ne sait ce qu’il gagnera demain ni sur quelle terre il mourra.",33,"يَـٰٓأَيُّهَا ٱلنَّاسُ ٱتَّقُوا۟ رَبَّكُمْ وَٱخْشَوْا۟ يَوْمًۭا لَّا يَجْزِى وَالِدٌ عَن وَلَدِهِۦ وَلَا مَوْلُودٌ هُوَ جَازٍ عَن وَالِدِهِۦ شَيْـًٔا ۚ إِنَّ وَعْدَ ٱللَّهِ حَقٌّۭ ۖ فَلَا تَغُرَّنَّكُمُ ٱلْحَيَوٰةُ ٱلدُّنْيَا وَلَا يَغُرَّنَّكُم بِٱللَّهِ ٱلْغَرُورُ"]
  ]],
  32: ["À ceux qui doutent d’être recréés répond la scène de croyants qui quittent leur lit pour invoquer leur Seigneur.", [
    [1,9,"La création de l’homme à partir d’argile","La descendance, l’ouïe, la vue et les cœurs invitent à la reconnaissance.",2,"تَنزِيلُ ٱلْكِتَـٰبِ لَا رَيْبَ فِيهِ مِن رَّبِّ ٱلْعَـٰلَمِينَ"],
    [10,14,"L’ange de la mort et le retour demandé","Ceux qui doutaient baissent la tête et demandent à revenir accomplir de bonnes œuvres.",10,"وَقَالُوٓا۟ أَءِذَا ضَلَلْنَا فِى ٱلْأَرْضِ أَءِنَّا لَفِى خَلْقٍۢ جَدِيدٍۭ ۚ بَلْ هُم بِلِقَآءِ رَبِّهِمْ كَـٰفِرُونَ"],
    [15,22,"Les croyants qui quittent leur lit","Ils se prosternent et invoquent leur Seigneur avec crainte et espoir. Leur récompense reste cachée.",15,"إِنَّمَا يُؤْمِنُ بِـَٔايَـٰتِنَا ٱلَّذِينَ إِذَا ذُكِّرُوا۟ بِهَا خَرُّوا۟ سُجَّدًۭا وَسَبَّحُوا۟ بِحَمْدِ رَبِّهِمْ وَهُمْ لَا يَسْتَكْبِرُونَ ۩"],
    [23,30,"Le Livre de Moussa et la terre aride abreuvée","La patience et la certitude caractérisent les guides. Le passage se termine sur le jour de la décision.",23,"وَلَقَدْ ءَاتَيْنَا مُوسَى ٱلْكِتَـٰبَ فَلَا تَكُن فِى مِرْيَةٍۢ مِّن لِّقَآئِهِۦ ۖ وَجَعَلْنَـٰهُ هُدًۭى لِّبَنِىٓ إِسْرَٰٓءِيلَ"]
  ]],
  33: ["Le siège des coalisés met à l’épreuve les engagements de la communauté. La sourate aborde aussi la filiation et l’intimité du foyer prophétique.", [
    [1,8,"La filiation des enfants adoptés","Le texte appelle à les rattacher à leurs pères connus et rappelle la place du Prophète et de ses épouses.",1,"يَـٰٓأَيُّهَا ٱلنَّبِىُّ ٱتَّقِ ٱللَّهَ وَلَا تُطِعِ ٱلْكَـٰفِرِينَ وَٱلْمُنَـٰفِقِينَ ۗ إِنَّ ٱللَّهَ كَانَ عَلِيمًا حَكِيمًۭا"],
    [9,27,"Le siège des coalisés","Les regards se troublent et les cœurs remontent aux gorges. Les réactions des hypocrites et des croyants divergent.",9,"يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱذْكُرُوا۟ نِعْمَةَ ٱللَّهِ عَلَيْكُمْ إِذْ جَآءَتْكُمْ جُنُودٌۭ فَأَرْسَلْنَا عَلَيْهِمْ رِيحًۭا وَجُنُودًۭا لَّمْ تَرَوْهَا ۚ وَكَانَ ٱللَّهُ بِمَا تَعْمَلُونَ بَصِيرًا"],
    [28,35,"Le choix proposé aux épouses du Prophète","Les biens de ce monde sont mis en regard de la demeure dernière. Croyants et croyantes sont ensuite nommés côte à côte.",28,"يَـٰٓأَيُّهَا ٱلنَّبِىُّ قُل لِّأَزْوَٰجِكَ إِن كُنتُنَّ تُرِدْنَ ٱلْحَيَوٰةَ ٱلدُّنْيَا وَزِينَتَهَا فَتَعَالَيْنَ أُمَتِّعْكُنَّ وَأُسَرِّحْكُنَّ سَرَاحًۭا جَمِيلًۭا"],
    [36,40,"Zayd et la fin de son mariage","Le passage traite des conséquences de l’adoption sur le mariage et désigne Muhammad comme sceau des prophètes.",36,"وَمَا كَانَ لِمُؤْمِنٍۢ وَلَا مُؤْمِنَةٍ إِذَا قَضَى ٱللَّهُ وَرَسُولُهُۥٓ أَمْرًا أَن يَكُونَ لَهُمُ ٱلْخِيَرَةُ مِنْ أَمْرِهِمْ ۗ وَمَن يَعْصِ ٱللَّهَ وَرَسُولَهُۥ فَقَدْ ضَلَّ ضَلَـٰلًۭا مُّبِينًۭا"],
    [41,48,"Le Prophète témoin et lampe éclairante","Les croyants sont invités à se souvenir souvent d’Allah et à Le glorifier matin et soir.",41,"يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱذْكُرُوا۟ ٱللَّهَ ذِكْرًۭا كَثِيرًۭا"],
    [49,55,"Les visites dans les demeures du Prophète","Le passage précise quand entrer, prendre le repas et se retirer sans prolonger la conversation.",49,"يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓا۟ إِذَا نَكَحْتُمُ ٱلْمُؤْمِنَـٰتِ ثُمَّ طَلَّقْتُمُوهُنَّ مِن قَبْلِ أَن تَمَسُّوهُنَّ فَمَا لَكُمْ عَلَيْهِنَّ مِنْ عِدَّةٍۢ تَعْتَدُّونَهَا ۖ فَمَتِّعُوهُنَّ وَسَرِّحُوهُنَّ سَرَاحًۭا جَمِيلًۭا"],
    [56,62,"Les bénédictions sur le Prophète et la protection des croyantes","Le texte condamne les accusations injustes et évoque les vêtements extérieurs des femmes.",56,"إِنَّ ٱللَّهَ وَمَلَـٰٓئِكَتَهُۥ يُصَلُّونَ عَلَى ٱلنَّبِىِّ ۚ يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ صَلُّوا۟ عَلَيْهِ وَسَلِّمُوا۟ تَسْلِيمًا"],
    [63,73,"L’Heure et le dépôt confié à l’homme","Les cieux, la terre et les montagnes redoutent de porter le dépôt que l’homme accepte.",63,"يَسْـَٔلُكَ ٱلنَّاسُ عَنِ ٱلسَّاعَةِ ۖ قُلْ إِنَّمَا عِلْمُهَا عِندَ ٱللَّهِ ۚ وَمَا يُدْرِيكَ لَعَلَّ ٱلسَّاعَةَ تَكُونُ قَرِيبًا"]
  ]],
  34: ["Daoud, Soulayman et Saba reçoivent des bienfaits. Compare la gratitude demandée aux premiers avec le sort des deux jardins.", [
    [1,9,"La louange à Allah et la certitude de l’Heure","Rien du poids d’un atome n’échappe à Allah. Ceux qui nient l’Heure contestent leur retour à la vie.",1,"ٱلْحَمْدُ لِلَّهِ ٱلَّذِى لَهُۥ مَا فِى ٱلسَّمَـٰوَٰتِ وَمَا فِى ٱلْأَرْضِ وَلَهُ ٱلْحَمْدُ فِى ٱلْـَٔاخِرَةِ ۚ وَهُوَ ٱلْحَكِيمُ ٱلْخَبِيرُ"],
    [10,14,"Daoud, le fer et le bâton de Soulayman","Le fer est assoupli pour Daoud. Une créature ronge le bâton de Soulayman et révèle sa mort aux djinns.",10,"۞ وَلَقَدْ ءَاتَيْنَا دَاوُۥدَ مِنَّا فَضْلًۭا ۖ يَـٰجِبَالُ أَوِّبِى مَعَهُۥ وَٱلطَّيْرَ ۖ وَأَلَنَّا لَهُ ٱلْحَدِيدَ"],
    [15,21,"La crue qui transforme les deux jardins de Saba","Les habitants se détournent. Leurs jardins sont remplacés par des arbres aux fruits amers et quelques jujubiers.",15,"لَقَدْ كَانَ لِسَبَإٍۢ فِى مَسْكَنِهِمْ ءَايَةٌۭ ۖ جَنَّتَانِ عَن يَمِينٍۢ وَشِمَالٍۢ ۖ كُلُوا۟ مِن رِّزْقِ رَبِّكُمْ وَٱشْكُرُوا۟ لَهُۥ ۚ بَلْدَةٌۭ طَيِّبَةٌۭ وَرَبٌّ غَفُورٌۭ"],
    [22,30,"Que possèdent les associés invoqués ?","Ils ne possèdent pas même le poids d’un atome. L’intercession dépend de la permission d’Allah.",22,"قُلِ ٱدْعُوا۟ ٱلَّذِينَ زَعَمْتُم مِّن دُونِ ٱللَّهِ ۖ لَا يَمْلِكُونَ مِثْقَالَ ذَرَّةٍۢ فِى ٱلسَّمَـٰوَٰتِ وَلَا فِى ٱلْأَرْضِ وَمَا لَهُمْ فِيهِمَا مِن شِرْكٍۢ وَمَا لَهُۥ مِنْهُم مِّن ظَهِيرٍۢ"],
    [31,42,"Les faibles et les orgueilleux se renvoient la faute","Les premiers accusent les seconds de les avoir détournés. Ni les biens ni les enfants ne rapprochent à eux seuls d’Allah.",31,"وَقَالَ ٱلَّذِينَ كَفَرُوا۟ لَن نُّؤْمِنَ بِهَـٰذَا ٱلْقُرْءَانِ وَلَا بِٱلَّذِى بَيْنَ يَدَيْهِ ۗ وَلَوْ تَرَىٰٓ إِذِ ٱلظَّـٰلِمُونَ مَوْقُوفُونَ عِندَ رَبِّهِمْ يَرْجِعُ بَعْضُهُمْ إِلَىٰ بَعْضٍ ٱلْقَوْلَ يَقُولُ ٱلَّذِينَ ٱسْتُضْعِفُوا۟ لِلَّذِينَ ٱسْتَكْبَرُوا۟ لَوْلَآ أَنتُمْ لَكُنَّا مُؤْمِنِينَ"],
    [43,54,"Réfléchir à deux ou seul","Les opposants sont invités à examiner leur accusation contre le Messager avant que la foi ne vienne trop tard.",43,"وَإِذَا تُتْلَىٰ عَلَيْهِمْ ءَايَـٰتُنَا بَيِّنَـٰتٍۢ قَالُوا۟ مَا هَـٰذَآ إِلَّا رَجُلٌۭ يُرِيدُ أَن يَصُدَّكُمْ عَمَّا كَانَ يَعْبُدُ ءَابَآؤُكُمْ وَقَالُوا۟ مَا هَـٰذَآ إِلَّآ إِفْكٌۭ مُّفْتَرًۭى ۚ وَقَالَ ٱلَّذِينَ كَفَرُوا۟ لِلْحَقِّ لَمَّا جَآءَهُمْ إِنْ هَـٰذَآ إِلَّا سِحْرٌۭ مُّبِينٌۭ"]
  ]],
  35: ["La variété des couleurs et des formes invite à reconnaître le Créateur. Chacun répond ensuite de sa propre manière d’accueillir le Livre.", [
    [1,8,"Les anges messagers et la miséricorde accordée","Ce qu’Allah ouvre aux hommes, personne ne peut le retenir. La promesse du monde ne doit pas les tromper.",1,"ٱلْحَمْدُ لِلَّهِ فَاطِرِ ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضِ جَاعِلِ ٱلْمَلَـٰٓئِكَةِ رُسُلًا أُو۟لِىٓ أَجْنِحَةٍۢ مَّثْنَىٰ وَثُلَـٰثَ وَرُبَـٰعَ ۚ يَزِيدُ فِى ٱلْخَلْقِ مَا يَشَآءُ ۚ إِنَّ ٱللَّهَ عَلَىٰ كُلِّ شَىْءٍۢ قَدِيرٌۭ"],
    [9,17,"Les vents qui raniment la terre","Les mers diffèrent par leur goût. Toutes deux procurent nourriture et parures.",9,"وَٱللَّهُ ٱلَّذِىٓ أَرْسَلَ ٱلرِّيَـٰحَ فَتُثِيرُ سَحَابًۭا فَسُقْنَـٰهُ إِلَىٰ بَلَدٍۢ مَّيِّتٍۢ فَأَحْيَيْنَا بِهِ ٱلْأَرْضَ بَعْدَ مَوْتِهَا ۚ كَذَٰلِكَ ٱلنُّشُورُ"],
    [18,26,"Le fardeau que personne ne peut porter pour autrui","Même un proche ne peut le prendre. Le texte compare l’aveugle et le voyant, l’ombre et la chaleur.",18,"وَلَا تَزِرُ وَازِرَةٌۭ وِزْرَ أُخْرَىٰ ۚ وَإِن تَدْعُ مُثْقَلَةٌ إِلَىٰ حِمْلِهَا لَا يُحْمَلْ مِنْهُ شَىْءٌۭ وَلَوْ كَانَ ذَا قُرْبَىٰٓ ۗ إِنَّمَا تُنذِرُ ٱلَّذِينَ يَخْشَوْنَ رَبَّهُم بِٱلْغَيْبِ وَأَقَامُوا۟ ٱلصَّلَوٰةَ ۚ وَمَن تَزَكَّىٰ فَإِنَّمَا يَتَزَكَّىٰ لِنَفْسِهِۦ ۚ وَإِلَى ٱللَّهِ ٱلْمَصِيرُ"],
    [27,35,"Les montagnes colorées et les héritiers du Livre","Des couleurs des fruits et des roches, le passage mène à la connaissance, à la crainte d’Allah et à la récitation.",27,"أَلَمْ تَرَ أَنَّ ٱللَّهَ أَنزَلَ مِنَ ٱلسَّمَآءِ مَآءًۭ فَأَخْرَجْنَا بِهِۦ ثَمَرَٰتٍۢ مُّخْتَلِفًا أَلْوَٰنُهَا ۚ وَمِنَ ٱلْجِبَالِ جُدَدٌۢ بِيضٌۭ وَحُمْرٌۭ مُّخْتَلِفٌ أَلْوَٰنُهَا وَغَرَابِيبُ سُودٌۭ"],
    [36,45,"Le retour impossible et les fausses divinités","Les réprouvés demandent une nouvelle chance. Ceux qui invoquent des associés doivent montrer ce qu’ils ont créé.",36,"وَٱلَّذِينَ كَفَرُوا۟ لَهُمْ نَارُ جَهَنَّمَ لَا يُقْضَىٰ عَلَيْهِمْ فَيَمُوتُوا۟ وَلَا يُخَفَّفُ عَنْهُم مِّنْ عَذَابِهَا ۚ كَذَٰلِكَ نَجْزِى كُلَّ كَفُورٍۢ"]
  ]],
  36: ["Un homme accourt pour défendre les messagers. La terre qui revit et les os desséchés conduisent ensuite à la question de la résurrection.", [
    [1,12,"Le Coran confirme la mission du Messager","Le serment par le Coran plein de sagesse confirme la mission du Messager. Les actes et leurs traces sont consignés.",2,"وَٱلْقُرْءَانِ ٱلْحَكِيمِ"],
    [13,32,"L’homme qui accourt du bout de la ville","Trois messagers sont rejetés. Un homme appelle ses concitoyens à suivre ceux qui ne réclament aucun salaire.",13,"وَٱضْرِبْ لَهُم مَّثَلًا أَصْحَـٰبَ ٱلْقَرْيَةِ إِذْ جَآءَهَا ٱلْمُرْسَلُونَ"],
    [33,44,"La terre morte, le soleil et les phases de la lune","Les grains sortent du sol et la lune finit par ressembler à une vieille palme courbée.",33,"وَءَايَةٌۭ لَّهُمُ ٱلْأَرْضُ ٱلْمَيْتَةُ أَحْيَيْنَـٰهَا وَأَخْرَجْنَا مِنْهَا حَبًّۭا فَمِنْهُ يَأْكُلُونَ"],
    [45,54,"Le cri qui interrompt les disputes","Les hommes sont surpris dans leurs affaires. Au souffle dans la Trompe, ils sortent de leurs tombes.",45,"وَإِذَا قِيلَ لَهُمُ ٱتَّقُوا۟ مَا بَيْنَ أَيْدِيكُمْ وَمَا خَلْفَكُمْ لَعَلَّكُمْ تُرْحَمُونَ"],
    [55,65,"La salutation de paix et les mains qui témoignent","Les gens du Paradis reçoivent une salutation. Ailleurs, les bouches sont scellées et les membres témoignent.",55,"إِنَّ أَصْحَـٰبَ ٱلْجَنَّةِ ٱلْيَوْمَ فِى شُغُلٍۢ فَـٰكِهُونَ"],
    [66,76,"Le Coran et les troupeaux mis au service de l’homme","La révélation est distinguée de la poésie. Les troupeaux procurent transport et nourriture, les idoles ne peuvent secourir.",66,"وَلَوْ نَشَآءُ لَطَمَسْنَا عَلَىٰٓ أَعْيُنِهِمْ فَٱسْتَبَقُوا۟ ٱلصِّرَٰطَ فَأَنَّىٰ يُبْصِرُونَ"],
    [77,83,"Qui rendra la vie aux os desséchés ?","Celui qui les a créés la première fois peut les faire revivre. Le feu tiré de l’arbre vert illustre Sa puissance.",77,"أَوَلَمْ يَرَ ٱلْإِنسَـٰنُ أَنَّا خَلَقْنَـٰهُ مِن نُّطْفَةٍۢ فَإِذَا هُوَ خَصِيمٌۭ مُّبِينٌۭ"]
  ]],
  37: ["Après les scènes du Jugement, repère la formule de paix qui revient au fil des récits des messagers.", [
    [1,10,"Les rangs et le ciel orné d’étoiles","Les premiers serments conduisent à l’affirmation d’un Dieu unique et à la protection du ciel.",1,"وَٱلصَّـٰٓفَّـٰتِ صَفًّۭا"],
    [11,39,"Le cri qui répond au doute sur la résurrection","Rassemblés, ceux qui se niaient mutuellement toute responsabilité s’interrogent et se reprochent leurs choix.",11,"فَٱسْتَفْتِهِمْ أَهُمْ أَشَدُّ خَلْقًا أَم مَّنْ خَلَقْنَآ ۚ إِنَّا خَلَقْنَـٰهُم مِّن طِينٍۢ لَّازِبٍۭ"],
    [40,61,"Le bienheureux qui se souvient de son compagnon","Au milieu des jardins, il évoque celui qui se moquait de sa croyance en la résurrection.",40,"إِلَّا عِبَادَ ٱللَّهِ ٱلْمُخْلَصِينَ"],
    [62,74,"Le Zaqqoum au fond de la Fournaise","Son fruit contraste avec les nourritures des jardins. Le texte évoque ceux qui ont suivi aveuglément leurs ancêtres.",62,"أَذَٰلِكَ خَيْرٌۭ نُّزُلًا أَمْ شَجَرَةُ ٱلزَّقُّومِ"],
    [75,82,"Nouh appelle et reçoit une réponse","Sa famille est délivrée de la grande détresse et sa mémoire demeure parmi les générations suivantes.",75,"وَلَقَدْ نَادَىٰنَا نُوحٌۭ فَلَنِعْمَ ٱلْمُجِيبُونَ"],
    [83,113,"Ibrahim et le rêve du sacrifice","Après l’épisode des idoles, Ibrahim raconte son rêve à son fils. Tous deux se soumettent et un sacrifice vient en rançon.",83,"۞ وَإِنَّ مِن شِيعَتِهِۦ لَإِبْرَٰهِيمَ"],
    [114,122,"Moussa et Haroun délivrés avec leur peuple","Les deux frères reçoivent le Livre clair et sont guidés sur le droit chemin.",114,"وَلَقَدْ مَنَنَّا عَلَىٰ مُوسَىٰ وَهَـٰرُونَ"],
    [123,132,"Ilyas face au culte de Baal","Il demande à son peuple pourquoi il délaisse le meilleur des créateurs pour invoquer Baal.",123,"وَإِنَّ إِلْيَاسَ لَمِنَ ٱلْمُرْسَلِينَ"],
    [133,138,"Lout sauvé avec les siens","Une femme âgée reste en arrière. Les auditeurs passent matin et soir devant les traces du peuple disparu.",133,"وَإِنَّ لُوطًۭا لَّمِنَ ٱلْمُرْسَلِينَ"],
    [139,148,"Younous, le bateau et le grand poisson","Après le tirage au sort, Younous est englouti puis rejeté malade sur une rive où pousse une courge.",139,"وَإِنَّ يُونُسَ لَمِنَ ٱلْمُرْسَلِينَ"],
    [149,182,"Les anges et la paix sur les messagers","Le texte conteste les liens de parenté attribués à Allah et s’achève par la louange.",149,"فَٱسْتَفْتِهِمْ أَلِرَبِّكَ ٱلْبَنَاتُ وَلَهُمُ ٱلْبَنُونَ"]
  ]],
  38: ["Le pouvoir de Daoud et de Soulayman, la souffrance d’Ayyoub et le refus d’Iblis font ressortir différentes réponses à l’épreuve.", [
    [1,16,"Les notables s’étonnent d’un Dieu unique","Ils contestent le choix du Messager. Le sort des peuples précédents rappelle les conséquences du démenti.",1,"صٓ ۚ وَٱلْقُرْءَانِ ذِى ٱلذِّكْرِ"],
    [17,29,"Daoud et les quatre-vingt-dix-neuf brebis","Deux plaideurs franchissent le mur. L’un possède une seule brebis que l’autre veut ajouter aux siennes. Daoud demande pardon.",17,"ٱصْبِرْ عَلَىٰ مَا يَقُولُونَ وَٱذْكُرْ عَبْدَنَا دَاوُۥدَ ذَا ٱلْأَيْدِ ۖ إِنَّهُۥٓ أَوَّابٌ"],
    [30,40,"Soulayman, les chevaux et la royauté demandée","Après l’épreuve, il revient vers Allah et demande un royaume sans pareil. Le vent lui est soumis.",30,"وَوَهَبْنَا لِدَاوُۥدَ سُلَيْمَـٰنَ ۚ نِعْمَ ٱلْعَبْدُ ۖ إِنَّهُۥٓ أَوَّابٌ"],
    [41,48,"Ayyoub et l’eau qui le soulage","Invité à frapper le sol du pied, il trouve de quoi se laver et boire. D’autres serviteurs exemplaires sont ensuite évoqués.",41,"وَٱذْكُرْ عَبْدَنَآ أَيُّوبَ إِذْ نَادَىٰ رَبَّهُۥٓ أَنِّى مَسَّنِىَ ٱلشَّيْطَـٰنُ بِنُصْبٍۢ وَعَذَابٍ"],
    [49,64,"Deux accueils opposés","Les portes des jardins s’ouvrent aux pieux tandis que les rebelles se disputent dans le Feu.",49,"هَـٰذَا ذِكْرٌۭ ۚ وَإِنَّ لِلْمُتَّقِينَ لَحُسْنَ مَـَٔابٍۢ"],
    [65,70,"Le Messager annonce une nouvelle immense","Il rappelle l’unicité d’Allah et précise que sa connaissance de l’assemblée suprême vient de la révélation.",65,"قُلْ إِنَّمَآ أَنَا۠ مُنذِرٌۭ ۖ وَمَا مِنْ إِلَـٰهٍ إِلَّا ٱللَّهُ ٱلْوَٰحِدُ ٱلْقَهَّارُ"],
    [71,88,"Iblis oppose le feu à l’argile d’Adam","Son orgueil l’empêche de se prosterner. Il demande un délai et jure d’égarer les hommes.",71,"إِذْ قَالَ رَبُّكَ لِلْمَلَـٰٓئِكَةِ إِنِّى خَـٰلِقٌۢ بَشَرًۭا مِّن طِينٍۢ"]
  ]],
  39: ["L’adoration sincère ouvre la sourate. À la fin, deux groupes arrivent aux portes de leur destination. Entre les deux reste l’appel à revenir vers Allah.", [
    [1,9,"La religion vouée à Allah seul","Ceux qui invoquent des intermédiaires disent rechercher la proximité d’Allah. Le texte rappelle la création dans trois ténèbres.",1,"تَنزِيلُ ٱلْكِتَـٰبِ مِنَ ٱللَّهِ ٱلْعَزِيزِ ٱلْحَكِيمِ"],
    [10,20,"Le premier à se soumettre et ceux qui écoutent","La sincérité du culte accompagne l’éloge de ceux qui suivent le meilleur de ce qu’ils entendent.",10,"قُلْ يَـٰعِبَادِ ٱلَّذِينَ ءَامَنُوا۟ ٱتَّقُوا۟ رَبَّكُمْ ۚ لِلَّذِينَ أَحْسَنُوا۟ فِى هَـٰذِهِ ٱلدُّنْيَا حَسَنَةٌۭ ۗ وَأَرْضُ ٱللَّهِ وَٰسِعَةٌ ۗ إِنَّمَا يُوَفَّى ٱلصَّـٰبِرُونَ أَجْرَهُم بِغَيْرِ حِسَابٍۢ"],
    [21,35,"La pluie, les peaux qui frissonnent et les cœurs apaisés","Les cultures se dessèchent après la pluie. À l’écoute du Livre, le frisson fait place à l’apaisement.",21,"أَلَمْ تَرَ أَنَّ ٱللَّهَ أَنزَلَ مِنَ ٱلسَّمَآءِ مَآءًۭ فَسَلَكَهُۥ يَنَـٰبِيعَ فِى ٱلْأَرْضِ ثُمَّ يُخْرِجُ بِهِۦ زَرْعًۭا مُّخْتَلِفًا أَلْوَٰنُهُۥ ثُمَّ يَهِيجُ فَتَرَىٰهُ مُصْفَرًّۭا ثُمَّ يَجْعَلُهُۥ حُطَـٰمًا ۚ إِنَّ فِى ذَٰلِكَ لَذِكْرَىٰ لِأُو۟لِى ٱلْأَلْبَـٰبِ"],
    [36,52,"Le sommeil et les âmes retenues","Allah retient les âmes dont la mort est décidée et renvoie les autres jusqu’à un terme fixé.",36,"أَلَيْسَ ٱللَّهُ بِكَافٍ عَبْدَهُۥ ۖ وَيُخَوِّفُونَكَ بِٱلَّذِينَ مِن دُونِهِۦ ۚ وَمَن يُضْلِلِ ٱللَّهُ فَمَا لَهُۥ مِنْ هَادٍۢ"],
    [53,61,"L’appel à ceux qui ont dépassé les limites","Avant que ne viennent les regrets, chacun est invité à revenir vers Allah et à suivre la révélation.",53,"۞ قُلْ يَـٰعِبَادِىَ ٱلَّذِينَ أَسْرَفُوا۟ عَلَىٰٓ أَنفُسِهِمْ لَا تَقْنَطُوا۟ مِن رَّحْمَةِ ٱللَّهِ ۚ إِنَّ ٱللَّهَ يَغْفِرُ ٱلذُّنُوبَ جَمِيعًا ۚ إِنَّهُۥ هُوَ ٱلْغَفُورُ ٱلرَّحِيمُ"],
    [62,70,"La Trompe et la terre illuminée","Les registres sont déposés, les prophètes et les témoins sont amenés, puis chacun reçoit le résultat de ses actes.",62,"ٱللَّهُ خَـٰلِقُ كُلِّ شَىْءٍۢ ۖ وَهُوَ عَلَىٰ كُلِّ شَىْءٍۢ وَكِيلٌۭ"],
    [71,75,"Deux cortèges devant deux portes","Les gardiens de l’Enfer interrogent les arrivants. Ceux du Paradis accueillent les pieux par une salutation de paix.",72,"قِيلَ ٱدْخُلُوٓا۟ أَبْوَٰبَ جَهَنَّمَ خَـٰلِدِينَ فِيهَا ۖ فَبِئْسَ مَثْوَى ٱلْمُتَكَبِّرِينَ"]
  ]],
  40: ["Un croyant de la famille de Fir‘awn prend la parole pour défendre Moussa. Suis son argumentation puis la dispute de ceux qui ont refusé d’écouter.", [
    [1,9,"Les porteurs du Trône demandent pardon","Ils implorent Allah pour ceux qui se repentent et demandent leur réunion avec leurs proches vertueux.",2,"تَنزِيلُ ٱلْكِتَـٰبِ مِنَ ٱللَّهِ ٱلْعَزِيزِ ٱلْعَلِيمِ"],
    [10,22,"Le Jour où rien ne reste caché","Les hommes reconnaissent deux morts et deux vies. Les regards furtifs et les secrets des cœurs sont connus.",10,"إِنَّ ٱلَّذِينَ كَفَرُوا۟ يُنَادَوْنَ لَمَقْتُ ٱللَّهِ أَكْبَرُ مِن مَّقْتِكُمْ أَنفُسَكُمْ إِذْ تُدْعَوْنَ إِلَى ٱلْإِيمَـٰنِ فَتَكْفُرُونَ"],
    [23,27,"Moussa devant Fir‘awn, Haman et Qaroun","Fir‘awn annonce vouloir tuer Moussa. Celui-ci cherche refuge auprès de son Seigneur contre l’orgueil.",23,"وَلَقَدْ أَرْسَلْنَا مُوسَىٰ بِـَٔايَـٰتِنَا وَسُلْطَـٰنٍۢ مُّبِينٍ"],
    [28,46,"Le croyant de la famille de Fir‘awn défend Moussa","Il révèle sa position par une question sur le meurtre d’un homme qui dit croire en Allah, puis rappelle Youssouf et les peuples disparus.",29,"يَـٰقَوْمِ لَكُمُ ٱلْمُلْكُ ٱلْيَوْمَ ظَـٰهِرِينَ فِى ٱلْأَرْضِ فَمَن يَنصُرُنَا مِنۢ بَأْسِ ٱللَّهِ إِن جَآءَنَا ۚ قَالَ فِرْعَوْنُ مَآ أُرِيكُمْ إِلَّا مَآ أَرَىٰ وَمَآ أَهْدِيكُمْ إِلَّا سَبِيلَ ٱلرَّشَادِ"],
    [47,55,"Les faibles interrogent les orgueilleux dans le Feu","Ils leur demandent de porter une part du châtiment. Tous sollicitent ensuite les gardiens pour un seul jour de répit.",47,"وَإِذْ يَتَحَآجُّونَ فِى ٱلنَّارِ فَيَقُولُ ٱلضُّعَفَـٰٓؤُا۟ لِلَّذِينَ ٱسْتَكْبَرُوٓا۟ إِنَّا كُنَّا لَكُمْ تَبَعًۭا فَهَلْ أَنتُم مُّغْنُونَ عَنَّا نَصِيبًۭا مِّنَ ٱلنَّارِ"],
    [56,68,"L’invocation et la réponse d’Allah","La nuit pour se reposer, le jour pour voir et les étapes de la vie rappellent Celui qu’il faut invoquer.",56,"إِنَّ ٱلَّذِينَ يُجَـٰدِلُونَ فِىٓ ءَايَـٰتِ ٱللَّهِ بِغَيْرِ سُلْطَـٰنٍ أَتَىٰهُمْ ۙ إِن فِى صُدُورِهِمْ إِلَّا كِبْرٌۭ مَّا هُم بِبَـٰلِغِيهِ ۚ فَٱسْتَعِذْ بِٱللَّهِ ۖ إِنَّهُۥ هُوَ ٱلسَّمِيعُ ٱلْبَصِيرُ"],
    [69,85,"La foi au moment du châtiment","Les ruines des peuples autrefois puissants rappellent que reconnaître la vérité à la vue du châtiment ne leur a plus profité.",69,"أَلَمْ تَرَ إِلَى ٱلَّذِينَ يُجَـٰدِلُونَ فِىٓ ءَايَـٰتِ ٱللَّهِ أَنَّىٰ يُصْرَفُونَ"]
  ]],
  41: ["Du refus d’écouter au témoignage des oreilles, la sourate invite à reconnaître les signes autour de soi et en soi.", [
    [1,8,"Un Livre détaillé devant des oreilles qui se ferment","Les auditeurs disent que leurs cœurs sont voilés et leurs oreilles bouchées face à la récitation arabe.",2,"تَنزِيلٌۭ مِّنَ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ"],
    [9,12,"La terre, ses ressources et les sept cieux","La terre reçoit montagnes et subsistances. Le ciel encore fumée et la terre répondent à l’appel d’Allah.",9,"۞ قُلْ أَئِنَّكُمْ لَتَكْفُرُونَ بِٱلَّذِى خَلَقَ ٱلْأَرْضَ فِى يَوْمَيْنِ وَتَجْعَلُونَ لَهُۥٓ أَندَادًۭا ۚ ذَٰلِكَ رَبُّ ٱلْعَـٰلَمِينَ"],
    [13,18,"Les ‘Ad et les Thamoud face aux avertissements","Les premiers se croient les plus forts. Les seconds préfèrent l’aveuglement à la guidée.",13,"فَإِنْ أَعْرَضُوا۟ فَقُلْ أَنذَرْتُكُمْ صَـٰعِقَةًۭ مِّثْلَ صَـٰعِقَةِ عَادٍۢ وَثَمُودَ"],
    [19,29,"Les oreilles, les yeux et les peaux témoignent","Les hommes demandent à leur peau pourquoi elle témoigne contre eux. Elle répond qu’Allah lui a donné la parole.",19,"وَيَوْمَ يُحْشَرُ أَعْدَآءُ ٱللَّهِ إِلَى ٱلنَّارِ فَهُمْ يُوزَعُونَ"],
    [30,36,"La droiture et la descente des anges","Les anges rassurent les croyants constants. Repousser le mal par le bien peut transformer un ennemi en ami proche.",30,"إِنَّ ٱلَّذِينَ قَالُوا۟ رَبُّنَا ٱللَّهُ ثُمَّ ٱسْتَقَـٰمُوا۟ تَتَنَزَّلُ عَلَيْهِمُ ٱلْمَلَـٰٓئِكَةُ أَلَّا تَخَافُوا۟ وَلَا تَحْزَنُوا۟ وَأَبْشِرُوا۟ بِٱلْجَنَّةِ ٱلَّتِى كُنتُمْ تُوعَدُونَ"],
    [37,44,"À qui se prosterner devant les astres ?","La prosternation revient au Créateur du soleil et de la lune. La terre desséchée qui reverdit annonce la résurrection.",37,"وَمِنْ ءَايَـٰتِهِ ٱلَّيْلُ وَٱلنَّهَارُ وَٱلشَّمْسُ وَٱلْقَمَرُ ۚ لَا تَسْجُدُوا۟ لِلشَّمْسِ وَلَا لِلْقَمَرِ وَٱسْجُدُوا۟ لِلَّهِ ٱلَّذِى خَلَقَهُنَّ إِن كُنتُمْ إِيَّاهُ تَعْبُدُونَ"],
    [45,54,"Les signes à l’horizon et en nous-mêmes","Après les désaccords autour du Livre de Moussa, chacun est renvoyé à ses actes et aux signes qu’il pourra reconnaître.",45,"وَلَقَدْ ءَاتَيْنَا مُوسَى ٱلْكِتَـٰبَ فَٱخْتُلِفَ فِيهِ ۗ وَلَوْلَا كَلِمَةٌۭ سَبَقَتْ مِن رَّبِّكَ لَقُضِىَ بَيْنَهُمْ ۚ وَإِنَّهُمْ لَفِى شَكٍّۢ مِّنْهُ مُرِيبٍۢ"]
  ]],
  42: ["La révélation relie les prophètes. La consultation, la maîtrise de la colère et le pardon montrent comment vivre ensemble.", [
    [1,12,"La révélation et le Créateur incomparable","Les anges demandent pardon pour les habitants de la terre. À Allah revient le jugement des désaccords.",3,"كَذَٰلِكَ يُوحِىٓ إِلَيْكَ وَإِلَى ٱلَّذِينَ مِن قَبْلِكَ ٱللَّهُ ٱلْعَزِيزُ ٱلْحَكِيمُ"],
    [13,19,"De Nouh à Issa, un même appel","Ibrahim, Moussa et Issa sont cités dans l’appel à établir la religion sans se diviser.",14,"وَمَا تَفَرَّقُوٓا۟ إِلَّا مِنۢ بَعْدِ مَا جَآءَهُمُ ٱلْعِلْمُ بَغْيًۢا بَيْنَهُمْ ۚ وَلَوْلَا كَلِمَةٌۭ سَبَقَتْ مِن رَّبِّكَ إِلَىٰٓ أَجَلٍۢ مُّسَمًّۭى لَّقُضِىَ بَيْنَهُمْ ۚ وَإِنَّ ٱلَّذِينَ أُورِثُوا۟ ٱلْكِتَـٰبَ مِنۢ بَعْدِهِمْ لَفِى شَكٍّۢ مِّنْهُ مُرِيبٍۢ"],
    [20,35,"Deux récoltes et les bateaux comme des montagnes","La récolte recherchée dépend du but poursuivi. Le vent dont dépendent les navires rappelle la puissance d’Allah.",20,"مَن كَانَ يُرِيدُ حَرْثَ ٱلْـَٔاخِرَةِ نَزِدْ لَهُۥ فِى حَرْثِهِۦ ۖ وَمَن كَانَ يُرِيدُ حَرْثَ ٱلدُّنْيَا نُؤْتِهِۦ مِنْهَا وَمَا لَهُۥ فِى ٱلْـَٔاخِرَةِ مِن نَّصِيبٍ"],
    [36,43,"Les croyants se consultent avant de décider","Ils pardonnent dans la colère, se concertent et donnent. La réparation reste possible sans dépasser le tort subi.",36,"فَمَآ أُوتِيتُم مِّن شَىْءٍۢ فَمَتَـٰعُ ٱلْحَيَوٰةِ ٱلدُّنْيَا ۖ وَمَا عِندَ ٱللَّهِ خَيْرٌۭ وَأَبْقَىٰ لِلَّذِينَ ءَامَنُوا۟ وَعَلَىٰ رَبِّهِمْ يَتَوَكَّلُونَ"],
    [44,50,"Répondre avant le jour sans retour","Le Messager transmet. Allah donne des filles, des garçons, les deux ou aucune descendance.",44,"وَمَن يُضْلِلِ ٱللَّهُ فَمَا لَهُۥ مِن وَلِىٍّۢ مِّنۢ بَعْدِهِۦ ۗ وَتَرَى ٱلظَّـٰلِمِينَ لَمَّا رَأَوُا۟ ٱلْعَذَابَ يَقُولُونَ هَلْ إِلَىٰ مَرَدٍّۢ مِّن سَبِيلٍۢ"],
    [51,53,"La révélation, le voile et le messager","Trois modalités de communication sont évoquées avant l’image d’une lumière qui guide.",51,"۞ وَمَا كَانَ لِبَشَرٍ أَن يُكَلِّمَهُ ٱللَّهُ إِلَّا وَحْيًا أَوْ مِن وَرَآئِ حِجَابٍ أَوْ يُرْسِلَ رَسُولًۭا فَيُوحِىَ بِإِذْنِهِۦ مَا يَشَآءُ ۚ إِنَّهُۥ عَلِىٌّ حَكِيمٌۭ"]
  ]],
  43: ["Les ornements de ce monde mesurent-ils la valeur d’un messager ? Compare les objections des notables et celles de Fir‘awn.", [
    [1,14,"La monture et le souvenir du retour","En prenant place sur une monture, l’homme est invité à se rappeler Celui qui l’a mise à son service.",2,"وَٱلْكِتَـٰبِ ٱلْمُبِينِ"],
    [15,25,"Le culte hérité des ancêtres","Les opposants parlent des anges sans avoir assisté à leur création et invoquent la tradition de leurs pères.",15,"وَجَعَلُوا۟ لَهُۥ مِنْ عِبَادِهِۦ جُزْءًا ۚ إِنَّ ٱلْإِنسَـٰنَ لَكَفُورٌۭ مُّبِينٌ"],
    [26,45,"Ibrahim et les maisons aux toits d’argent","Ibrahim se détache du culte ancestral. La richesse des cités ne décide pas de celui qui recevra la révélation.",26,"وَإِذْ قَالَ إِبْرَٰهِيمُ لِأَبِيهِ وَقَوْمِهِۦٓ إِنَّنِى بَرَآءٌۭ مِّمَّا تَعْبُدُونَ"],
    [46,56,"Fir‘awn compare ses richesses à Moussa","Il invoque les rivières d’Égypte et demande pourquoi Moussa ne porte pas de bracelets d’or.",46,"وَلَقَدْ أَرْسَلْنَا مُوسَىٰ بِـَٔايَـٰتِنَآ إِلَىٰ فِرْعَوْنَ وَمَلَإِي۟هِۦ فَقَالَ إِنِّى رَسُولُ رَبِّ ٱلْعَـٰلَمِينَ"],
    [57,66,"Issa, fils de Maryam, serviteur et signe","Le débat autour d’Issa conduit à son appel à adorer Allah, son Seigneur et celui de son peuple.",57,"۞ وَلَمَّا ضُرِبَ ٱبْنُ مَرْيَمَ مَثَلًا إِذَا قَوْمُكَ مِنْهُ يَصِدُّونَ"],
    [67,80,"Les amis devenus ennemis et l’appel à Malik","Les pieux gardent leurs liens, tandis que les réprouvés demandent au gardien de mettre fin à leur sort.",67,"ٱلْأَخِلَّآءُ يَوْمَئِذٍۭ بَعْضُهُمْ لِبَعْضٍ عَدُوٌّ إِلَّا ٱلْمُتَّقِينَ"],
    [81,89,"Le Seigneur des cieux et de la terre","Les associateurs reconnaissent leur Créateur. Le Prophète est invité à se détourner d’eux en paix.",81,"قُلْ إِن كَانَ لِلرَّحْمَـٰنِ وَلَدٌۭ فَأَنَا۠ أَوَّلُ ٱلْعَـٰبِدِينَ"]
  ]],
  44: ["La nuit bénie, la fumée et le départ nocturne de Moussa précèdent deux images opposées du dernier séjour.", [
    [1,16,"La nuit de la révélation et la fumée","Le Livre descend pendant une nuit bénie. Devant une fumée enveloppante, les hommes demandent que l’épreuve cesse.",2,"وَٱلْكِتَـٰبِ ٱلْمُبِينِ"],
    [17,33,"Moussa quitte l’Égypte de nuit","La mer reste ouverte derrière lui. Les poursuivants laissent jardins, sources et demeures.",17,"۞ وَلَقَدْ فَتَنَّا قَبْلَهُمْ قَوْمَ فِرْعَوْنَ وَجَآءَهُمْ رَسُولٌۭ كَرِيمٌ"],
    [34,42,"Une seule mort et ensuite ?","Ceux qui nient le retour exigent qu’on ramène leurs ancêtres. Le Jour de la séparation est annoncé.",34,"إِنَّ هَـٰٓؤُلَآءِ لَيَقُولُونَ"],
    [43,50,"Le Zaqqoum et le métal fondu","La nourriture du pécheur bouillonne dans son ventre comme de l’eau brûlante.",43,"إِنَّ شَجَرَتَ ٱلزَّقُّومِ"],
    [51,59,"Les jardins et la sécurité retrouvée","Les pieux y demandent toutes sortes de fruits en paix. La sourate revient à la langue du rappel.",51,"إِنَّ ٱلْمُتَّقِينَ فِى مَقَامٍ أَمِينٍۢ"]
  ]],
  45: ["Des signes de la création au registre des actes, la sourate interroge ceux qui attribuent tout au passage du temps.", [
    [1,15,"Les signes dans les cieux et la terre","La diversité des êtres vivants, les vents et les navires offrent des signes à divers regards.",2,"تَنزِيلُ ٱلْكِتَـٰبِ مِنَ ٱللَّهِ ٱلْعَزِيزِ ٱلْحَكِيمِ"],
    [16,20,"Les enfants d’Israël et les désaccords après la connaissance","Après les faveurs reçues viennent les divisions. Le Prophète est appelé à suivre la voie qui lui est donnée.",16,"وَلَقَدْ ءَاتَيْنَا بَنِىٓ إِسْرَٰٓءِيلَ ٱلْكِتَـٰبَ وَٱلْحُكْمَ وَٱلنُّبُوَّةَ وَرَزَقْنَـٰهُم مِّنَ ٱلطَّيِّبَـٰتِ وَفَضَّلْنَـٰهُمْ عَلَى ٱلْعَـٰلَمِينَ"],
    [21,37,"Chaque communauté à genoux devant son registre","Certains prennent leurs désirs pour guide et attribuent leur mort au temps. Le registre dévoile leurs actes.",21,"أَمْ حَسِبَ ٱلَّذِينَ ٱجْتَرَحُوا۟ ٱلسَّيِّـَٔاتِ أَن نَّجْعَلَهُمْ كَٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّـٰلِحَـٰتِ سَوَآءًۭ مَّحْيَاهُمْ وَمَمَاتُهُمْ ۚ سَآءَ مَا يَحْكُمُونَ"]
  ]],
  46: ["Une famille remercie, un fils conteste, les ‘Ad se méprennent et des djinns écoutent. Comment chacun reçoit-il l’avertissement ?", [
    [1,14,"La continuité des messagers","Le Messager suit ce qui lui est révélé. Le Livre de Moussa est rappelé comme guide antérieur.",2,"تَنزِيلُ ٱلْكِتَـٰبِ مِنَ ٱللَّهِ ٱلْعَزِيزِ ٱلْحَكِيمِ"],
    [15,20,"Deux attitudes envers les parents","À quarante ans, l’un remercie Allah et prie pour sa descendance. L’autre rejette la résurrection annoncée par ses parents.",16,"أُو۟لَـٰٓئِكَ ٱلَّذِينَ نَتَقَبَّلُ عَنْهُمْ أَحْسَنَ مَا عَمِلُوا۟ وَنَتَجَاوَزُ عَن سَيِّـَٔاتِهِمْ فِىٓ أَصْحَـٰبِ ٱلْجَنَّةِ ۖ وَعْدَ ٱلصِّدْقِ ٱلَّذِى كَانُوا۟ يُوعَدُونَ"],
    [21,28,"Houd et le nuage attendu par les ‘Ad","Ils croient voir venir la pluie. Le nuage apporte le vent dont ils avaient demandé la venue rapide.",21,"۞ وَٱذْكُرْ أَخَا عَادٍ إِذْ أَنذَرَ قَوْمَهُۥ بِٱلْأَحْقَافِ وَقَدْ خَلَتِ ٱلنُّذُرُ مِنۢ بَيْنِ يَدَيْهِ وَمِنْ خَلْفِهِۦٓ أَلَّا تَعْبُدُوٓا۟ إِلَّا ٱللَّهَ إِنِّىٓ أَخَافُ عَلَيْكُمْ عَذَابَ يَوْمٍ عَظِيمٍۢ"],
    [29,35,"Les djinns écoutent puis avertissent leur peuple","Ils reconnaissent un Livre révélé après Moussa. La sourate se termine par un appel à la patience.",29,"وَإِذْ صَرَفْنَآ إِلَيْكَ نَفَرًۭا مِّنَ ٱلْجِنِّ يَسْتَمِعُونَ ٱلْقُرْءَانَ فَلَمَّا حَضَرُوهُ قَالُوٓا۟ أَنصِتُوا۟ ۖ فَلَمَّا قُضِىَ وَلَّوْا۟ إِلَىٰ قَوْمِهِم مُّنذِرِينَ"]
  ]],
  47: ["Le contraste entre croire et faire obstacle au message se révèle dans l’écoute, les décisions difficiles et le don.", [
    [1,15,"Les œuvres et les quatre fleuves du Paradis","Au sort des œuvres perdues répond la promesse de fleuves d’eau, de lait, de vin et de miel.",1,"ٱلَّذِينَ كَفَرُوا۟ وَصَدُّوا۟ عَن سَبِيلِ ٱللَّهِ أَضَلَّ أَعْمَـٰلَهُمْ"],
    [16,31,"Des oreilles qui écoutent et des cœurs verrouillés","Certains demandent en sortant ce que le Messager vient de dire. Le texte invite à méditer le Coran.",16,"وَمِنْهُم مَّن يَسْتَمِعُ إِلَيْكَ حَتَّىٰٓ إِذَا خَرَجُوا۟ مِنْ عِندِكَ قَالُوا۟ لِلَّذِينَ أُوتُوا۟ ٱلْعِلْمَ مَاذَا قَالَ ءَانِفًا ۚ أُو۟لَـٰٓئِكَ ٱلَّذِينَ طَبَعَ ٱللَّهُ عَلَىٰ قُلُوبِهِمْ وَٱتَّبَعُوٓا۟ أَهْوَآءَهُمْ"],
    [32,38,"Le refus de donner se retourne contre soi","Les croyants sont avertis du risque de perdre le fruit de leurs actes et invités à donner sans avarice.",32,"إِنَّ ٱلَّذِينَ كَفَرُوا۟ وَصَدُّوا۟ عَن سَبِيلِ ٱللَّهِ وَشَآقُّوا۟ ٱلرَّسُولَ مِنۢ بَعْدِ مَا تَبَيَّنَ لَهُمُ ٱلْهُدَىٰ لَن يَضُرُّوا۟ ٱللَّهَ شَيْـًۭٔا وَسَيُحْبِطُ أَعْمَـٰلَهُمْ"]
  ]],
  48: ["Comment reconnaître une victoire avant de la voir pleinement ? Retiens la sérénité, l’engagement sous l’arbre et l’entrée annoncée dans le sanctuaire.", [
    [1,10,"La victoire annoncée et la sérénité des cœurs","La foi des croyants augmente. L’engagement pris auprès du Messager les engage devant Allah.",1,"إِنَّا فَتَحْنَا لَكَ فَتْحًۭا مُّبِينًۭا"],
    [11,17,"Les excuses de ceux restés en arrière","Ils invoquent leurs familles et leurs biens, puis souhaitent se joindre à ceux qui partent chercher des gains.",12,"بَلْ ظَنَنتُمْ أَن لَّن يَنقَلِبَ ٱلرَّسُولُ وَٱلْمُؤْمِنُونَ إِلَىٰٓ أَهْلِيهِمْ أَبَدًۭا وَزُيِّنَ ذَٰلِكَ فِى قُلُوبِكُمْ وَظَنَنتُمْ ظَنَّ ٱلسَّوْءِ وَكُنتُمْ قَوْمًۢا بُورًۭا"],
    [18,26,"Les croyants prêtent serment sous l’arbre","Allah connaît ce que contiennent leurs cœurs. Le passage rappelle aussi les vies préservées à La Mecque.",18,"۞ لَّقَدْ رَضِىَ ٱللَّهُ عَنِ ٱلْمُؤْمِنِينَ إِذْ يُبَايِعُونَكَ تَحْتَ ٱلشَّجَرَةِ فَعَلِمَ مَا فِى قُلُوبِهِمْ فَأَنزَلَ ٱلسَّكِينَةَ عَلَيْهِمْ وَأَثَـٰبَهُمْ فَتْحًۭا قَرِيبًۭا"],
    [27,29,"La vision de l’entrée dans la Mosquée sacrée","La sécurité annoncée précède l’image des compagnons de Muhammad, comparés à une pousse qui se fortifie.",27,"لَّقَدْ صَدَقَ ٱللَّهُ رَسُولَهُ ٱلرُّءْيَا بِٱلْحَقِّ ۖ لَتَدْخُلُنَّ ٱلْمَسْجِدَ ٱلْحَرَامَ إِن شَآءَ ٱللَّهُ ءَامِنِينَ مُحَلِّقِينَ رُءُوسَكُمْ وَمُقَصِّرِينَ لَا تَخَافُونَ ۖ فَعَلِمَ مَا لَمْ تَعْلَمُوا۟ فَجَعَلَ مِن دُونِ ذَٰلِكَ فَتْحًۭا قَرِيبًا"]
  ]],
  49: ["De la voix devant le Prophète aux paroles sur autrui, quatre passages apprennent à protéger les relations dans la communauté.", [
    [1,5,"Ne pas élever la voix devant le Prophète","Ceux qui l’appellent depuis l’extérieur des appartements auraient mieux fait d’attendre sa sortie.",1,"يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لَا تُقَدِّمُوا۟ بَيْنَ يَدَىِ ٱللَّهِ وَرَسُولِهِۦ ۖ وَٱتَّقُوا۟ ٱللَّهَ ۚ إِنَّ ٱللَّهَ سَمِيعٌ عَلِيمٌۭ"],
    [6,10,"Vérifier une nouvelle et réconcilier deux groupes","Agir sur une information incertaine peut léser des innocents. La réconciliation exige l’équité.",6,"يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓا۟ إِن جَآءَكُمْ فَاسِقٌۢ بِنَبَإٍۢ فَتَبَيَّنُوٓا۟ أَن تُصِيبُوا۟ قَوْمًۢا بِجَهَـٰلَةٍۢ فَتُصْبِحُوا۟ عَلَىٰ مَا فَعَلْتُمْ نَـٰدِمِينَ"],
    [11,13,"Les surnoms blessants, la médisance et la diversité des peuples","Les peuples et tribus sont faits pour se connaître. La piété détermine la dignité auprès d’Allah.",12,"يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱجْتَنِبُوا۟ كَثِيرًۭا مِّنَ ٱلظَّنِّ إِنَّ بَعْضَ ٱلظَّنِّ إِثْمٌۭ ۖ وَلَا تَجَسَّسُوا۟ وَلَا يَغْتَب بَّعْضُكُم بَعْضًا ۚ أَيُحِبُّ أَحَدُكُمْ أَن يَأْكُلَ لَحْمَ أَخِيهِ مَيْتًۭا فَكَرِهْتُمُوهُ ۚ وَٱتَّقُوا۟ ٱللَّهَ ۚ إِنَّ ٱللَّهَ تَوَّابٌۭ رَّحِيمٌۭ"],
    [14,18,"La foi entrée dans le cœur","Aux Bédouins qui revendiquent la foi, le texte rappelle la différence entre soumission déclarée et conviction vécue.",14,"۞ قَالَتِ ٱلْأَعْرَابُ ءَامَنَّا ۖ قُل لَّمْ تُؤْمِنُوا۟ وَلَـٰكِن قُولُوٓا۟ أَسْلَمْنَا وَلَمَّا يَدْخُلِ ٱلْإِيمَـٰنُ فِى قُلُوبِكُمْ ۖ وَإِن تُطِيعُوا۟ ٱللَّهَ وَرَسُولَهُۥ لَا يَلِتْكُم مِّنْ أَعْمَـٰلِكُمْ شَيْـًٔا ۚ إِنَّ ٱللَّهَ غَفُورٌۭ رَّحِيمٌ"]
  ]],
  50: ["Comment revenir après être devenu poussière ? Suis la pluie sur la terre morte, la parole enregistrée, puis l’appel qui fait sortir des tombes.", [
    [1,5,"Le doute devant le retour à la vie","Les hommes s’étonnent qu’un avertisseur soit des leurs. Allah sait ce que la terre retire des corps.",1,"قٓ ۚ وَٱلْقُرْءَانِ ٱلْمَجِيدِ"],
    [6,11,"La pluie et les grands palmiers","Une terre sans vie reverdit et nourrit les hommes. Cette scène donne une image de la sortie des tombes.",6,"أَفَلَمْ يَنظُرُوٓا۟ إِلَى ٱلسَّمَآءِ فَوْقَهُمْ كَيْفَ بَنَيْنَـٰهَا وَزَيَّنَّـٰهَا وَمَا لَهَا مِن فُرُوجٍۢ"],
    [12,15,"Les peuples qui ont démenti avant eux","Après les peuples disparus, une question revient. La première création a-t-elle épuisé le Créateur ?",12,"كَذَّبَتْ قَبْلَهُمْ قَوْمُ نُوحٍۢ وَأَصْحَـٰبُ ٱلرَّسِّ وَثَمُودُ"],
    [16,18,"La veine jugulaire et les deux anges qui consignent","Les pensées intimes sont connues. Chaque parole est recueillie par un observateur prêt à l’inscrire.",16,"وَلَقَدْ خَلَقْنَا ٱلْإِنسَـٰنَ وَنَعْلَمُ مَا تُوَسْوِسُ بِهِۦ نَفْسُهُۥ ۖ وَنَحْنُ أَقْرَبُ إِلَيْهِ مِنْ حَبْلِ ٱلْوَرِيدِ"],
    [19,29,"L’agonie, la Trompe et le voile levé","Chaque âme arrive accompagnée. Sa vue est désormais perçante et son compagnon présente ce qu’il détient.",19,"وَجَآءَتْ سَكْرَةُ ٱلْمَوْتِ بِٱلْحَقِّ ۖ ذَٰلِكَ مَا كُنتَ مِنْهُ تَحِيدُ"],
    [30,35,"Le Feu demande encore et le Paradis est rapproché","Le jardin promis vient près de celui qui revenait vers Allah avec un cœur repentant.",30,"يَوْمَ نَقُولُ لِجَهَنَّمَ هَلِ ٱمْتَلَأْتِ وَتَقُولُ هَلْ مِن مَّزِيدٍۢ"],
    [36,45,"Le cri entendu de près","Le Prophète est invité à patienter et à glorifier Allah avant le lever et le coucher du soleil. La terre s’ouvrira rapidement.",36,"وَكَمْ أَهْلَكْنَا قَبْلَهُم مِّن قَرْنٍ هُمْ أَشَدُّ مِنْهُم بَطْشًۭا فَنَقَّبُوا۟ فِى ٱلْبِلَـٰدِ هَلْ مِن مَّحِيصٍ"]
  ]],
  51: ["Les signes sur terre et en soi précèdent la visite faite à Ibrahim. La fin rappelle pourquoi hommes et djinns ont été créés.", [
    [1,14,"Les serments qui annoncent la rétribution","Les premières images de mouvement introduisent la certitude de la promesse et du jugement.",1,"وَٱلذَّٰرِيَـٰتِ ذَرْوًۭا"],
    [15,23,"Les nuits des pieux et le droit du démuni","Ils dorment peu, demandent pardon à l’aube et reconnaissent dans leurs biens un droit pour le demandeur et le privé de ressources.",15,"إِنَّ ٱلْمُتَّقِينَ فِى جَنَّـٰتٍۢ وَعُيُونٍ"],
    [24,37,"Ibrahim sert un veau à ses hôtes","Leur refus de manger l’inquiète. Ils annoncent un fils savant avant d’expliquer leur mission auprès du peuple de Lout.",24,"هَلْ أَتَىٰكَ حَدِيثُ ضَيْفِ إِبْرَٰهِيمَ ٱلْمُكْرَمِينَ"],
    [38,46,"Moussa, les ‘Ad, les Thamoud et Nouh","La mer, le vent et la foudre rappellent plusieurs formes de démenti et leurs conséquences.",38,"وَفِى مُوسَىٰٓ إِذْ أَرْسَلْنَـٰهُ إِلَىٰ فِرْعَوْنَ بِسُلْطَـٰنٍۢ مُّبِينٍۢ"],
    [47,60,"La création des hommes et des djinns","Après le ciel et la terre vient l’appel à revenir vers Allah. Créés pour L’adorer, ils ne pourvoient pas à Sa subsistance.",47,"وَٱلسَّمَآءَ بَنَيْنَـٰهَا بِأَيْي۟دٍۢ وَإِنَّا لَمُوسِعُونَ"]
  ]],
  52: ["Les serments annoncent le Jugement. La série de questions qui suit oblige chacun à réfléchir à sa propre origine.", [
    [1,16,"Le mont, le Livre déployé et la mer","Les serments ouvrent sur le ciel qui s’agite et les montagnes qui se déplacent.",2,"وَكِتَـٰبٍۢ مَّسْطُورٍۢ"],
    [17,28,"Les familles réunies dans les jardins","Les croyants retrouvent leurs descendants croyants et se rappellent la crainte qu’ils éprouvaient autrefois parmi les leurs.",17,"إِنَّ ٱلْمُتَّقِينَ فِى جَنَّـٰتٍۢ وَنَعِيمٍۢ"],
    [29,44,"Se sont-ils créés eux-mêmes ?","Les accusations visant le Prophète cèdent la place à des questions sur l’origine des hommes, du ciel et de la terre.",29,"فَذَكِّرْ فَمَآ أَنتَ بِنِعْمَتِ رَبِّكَ بِكَاهِنٍۢ وَلَا مَجْنُونٍ"],
    [45,49,"La patience jusqu’au rendez-vous","Le Prophète est invité à glorifier son Seigneur à son lever, durant la nuit et au déclin des étoiles.",45,"فَذَرْهُمْ حَتَّىٰ يُلَـٰقُوا۟ يَوْمَهُمُ ٱلَّذِى فِيهِ يُصْعَقُونَ"]
  ]],
  53: ["Ce que le Prophète a vu est mis en regard des suppositions sur les idoles. Chacun retrouvera le fruit de ses efforts.", [
    [1,18,"L’étoile et le lotus de la limite","Le cœur ne dément pas ce qui a été vu. Le regard ne dévie pas devant les grands signes.",1,"وَٱلنَّجْمِ إِذَا هَوَىٰ"],
    [19,32,"Al-Lat, Al-Ouzza et Manat","Le texte interroge les noms hérités des ancêtres et met en garde contre la conjecture.",19,"أَفَرَءَيْتُمُ ٱللَّـٰتَ وَٱلْعُزَّىٰ"],
    [33,55,"Les feuillets de Moussa et d’Ibrahim","Nul ne porte le fardeau d’autrui. Chacun verra son effort et en recevra la rétribution.",33,"أَفَرَءَيْتَ ٱلَّذِى تَوَلَّىٰ"],
    [56,62,"L’Heure approche et l’appel à se prosterner","L’étonnement et le rire des auditeurs sont confrontés à un appel direct à adorer Allah.",56,"هَـٰذَا نَذِيرٌۭ مِّنَ ٱلنُّذُرِ ٱلْأُولَىٰٓ"]
  ]],
  54: ["Après la lune fendue, plusieurs peuples démentent les avertissements. Repère le refrain qui invite à tirer leçon du Coran.", [
    [1,8,"La lune se fend et les opposants parlent de magie","Ils se détournent des signes. La sortie des tombes est comparée à des sauterelles dispersées.",1,"ٱقْتَرَبَتِ ٱلسَّاعَةُ وَٱنشَقَّ ٱلْقَمَرُ"],
    [9,17,"Nouh et les eaux qui se rejoignent","Le ciel déverse son eau, la terre jaillit en sources et l’arche faite de planches et de clous flotte.",9,"۞ كَذَّبَتْ قَبْلَهُمْ قَوْمُ نُوحٍۢ فَكَذَّبُوا۟ عَبْدَنَا وَقَالُوا۟ مَجْنُونٌۭ وَٱزْدُجِرَ"],
    [18,22,"Le vent qui déracine les ‘Ad","Les hommes emportés sont comparés à des troncs de palmiers arrachés.",18,"كَذَّبَتْ عَادٌۭ فَكَيْفَ كَانَ عَذَابِى وَنُذُرِ"],
    [23,32,"La chamelle des Thamoud et les tours d’eau","Le partage de l’eau les éprouve. Ils appellent l’un des leurs qui s’en prend à la chamelle.",23,"كَذَّبَتْ ثَمُودُ بِٱلنُّذُرِ"],
    [33,40,"La famille de Lout sauvée à l’aube","Son peuple cherche à atteindre ses hôtes. La délivrance précède le châtiment du matin.",33,"كَذَّبَتْ قَوْمُ لُوطٍۭ بِٱلنُّذُرِ"],
    [41,46,"Les gens de Fir‘awn et la confiance dans le nombre","Après leur rejet des signes, les opposants présents sont interrogés sur leur prétendue supériorité.",41,"وَلَقَدْ جَآءَ ءَالَ فِرْعَوْنَ ٱلنُّذُرُ"],
    [47,55,"Toute chose créée avec mesure","L’ordre s’accomplit en un clin d’œil. Les actes petits et grands sont consignés.",47,"إِنَّ ٱلْمُجْرِمِينَ فِى ضَلَـٰلٍۢ وَسُعُرٍۢ"]
  ]],
  55: ["Le refrain adressé aux hommes et aux djinns relie l’enseignement du Coran, les dons de la création, le Jugement et les jardins.", [
    [1,13,"Le Tout Miséricordieux enseigne la parole et établit la balance","Du soleil et de la lune réglés avec précision, le texte passe à l’équité dans les pesées.",1,"ٱلرَّحْمَـٰنُ"],
    [14,25,"L’argile, le feu et les deux mers","L’homme et le djinn ont des origines différentes. Les mers se rencontrent, les perles et les navires y apparaissent.",14,"خَلَقَ ٱلْإِنسَـٰنَ مِن صَلْصَـٰلٍۢ كَٱلْفَخَّارِ"],
    [26,45,"Tout passe, le Seigneur demeure","Hommes et djinns sont interpellés. Quand le ciel se fend, les coupables sont reconnus à leurs marques.",26,"كُلُّ مَنْ عَلَيْهَا فَانٍۢ"],
    [46,61,"Deux jardins pour qui craint de comparaître","Deux sources coulent entre les branches et chaque fruit s’y trouve en deux variétés.",46,"وَلِمَنْ خَافَ مَقَامَ رَبِّهِۦ جَنَّتَانِ"],
    [62,78,"Deux autres jardins d’un vert profond","Deux sources jaillissent parmi les fruits, les palmiers et les grenadiers. La sourate se clôt sur la bénédiction du nom du Seigneur.",62,"وَمِن دُونِهِمَا جَنَّتَانِ"]
  ]],
  56: ["Trois groupes apparaissent au début puis reviennent au moment de la mort. Entre les deux, observe les preuves tirées du quotidien.", [
    [1,10,"La terre secouée et les trois groupes","Les montagnes deviennent poussière. Les gens de droite, ceux de gauche et les devanciers se distinguent.",1,"إِذَا وَقَعَتِ ٱلْوَاقِعَةُ"],
    [11,26,"Les devanciers rapprochés d’Allah","Ils se font face sur des lits ornés et n’entendent que des paroles de paix.",11,"أُو۟لَـٰٓئِكَ ٱلْمُقَرَّبُونَ"],
    [27,40,"Les gens de droite à l’ombre étendue","Des jujubiers sans épines, une eau qui coule et des fruits abondants composent leur séjour.",27,"وَأَصْحَـٰبُ ٱلْيَمِينِ مَآ أَصْحَـٰبُ ٱلْيَمِينِ"],
    [41,56,"Les gens de gauche face au vent brûlant","L’ombre de fumée ne rafraîchit pas ceux qui niaient le retour après la mort.",41,"وَأَصْحَـٰبُ ٱلشِّمَالِ مَآ أَصْحَـٰبُ ٱلشِّمَالِ"],
    [57,74,"Qui fait pousser ce que vous semez ?","La naissance, les récoltes, l’eau et le feu donnent quatre occasions de distinguer le geste humain du pouvoir créateur.",57,"نَحْنُ خَلَقْنَـٰكُمْ فَلَوْلَا تُصَدِّقُونَ"],
    [75,87,"Le Coran noble et le dernier souffle","Le serment par les positions des étoiles précède une question. Qui peut faire revenir l’âme parvenue à la gorge ?",75,"۞ فَلَآ أُقْسِمُ بِمَوَٰقِعِ ٱلنُّجُومِ"],
    [88,96,"Les trois groupes au seuil de la mort","Repos pour les rapprochés, paix pour les gens de droite et accueil brûlant pour ceux qui démentaient.",88,"فَأَمَّآ إِن كَانَ مِنَ ٱلْمُقَرَّبِينَ"]
  ]],
  57: ["Que reste-t-il des biens confiés à l’homme ? Le don, la lumière des croyants et la balance de justice éclairent la réponse.", [
    [1,6,"Le Premier et le Dernier, l’Apparent et le Caché","Allah connaît ce qui entre dans la terre et en sort, ce qui descend du ciel et y monte.",1,"سَبَّحَ لِلَّهِ مَا فِى ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضِ ۖ وَهُوَ ٱلْعَزِيزُ ٱلْحَكِيمُ"],
    [7,11,"Donner de ce qui nous est confié","Le texte distingue ceux qui ont donné avant la victoire et ceux qui ont donné après, tout en promettant le bien aux deux.",7,"ءَامِنُوا۟ بِٱللَّهِ وَرَسُولِهِۦ وَأَنفِقُوا۟ مِمَّا جَعَلَكُم مُّسْتَخْلَفِينَ فِيهِ ۖ فَٱلَّذِينَ ءَامَنُوا۟ مِنكُمْ وَأَنفَقُوا۟ لَهُمْ أَجْرٌۭ كَبِيرٌۭ"],
    [12,15,"Le mur entre les croyants et les hypocrites","Les hypocrites demandent un peu de lumière. Une porte sépare la miséricorde du châtiment.",12,"يَوْمَ تَرَى ٱلْمُؤْمِنِينَ وَٱلْمُؤْمِنَـٰتِ يَسْعَىٰ نُورُهُم بَيْنَ أَيْدِيهِمْ وَبِأَيْمَـٰنِهِم بُشْرَىٰكُمُ ٱلْيَوْمَ جَنَّـٰتٌۭ تَجْرِى مِن تَحْتِهَا ٱلْأَنْهَـٰرُ خَـٰلِدِينَ فِيهَا ۚ ذَٰلِكَ هُوَ ٱلْفَوْزُ ٱلْعَظِيمُ"],
    [16,24,"Le cœur qui s’adoucit et la végétation qui jaunit","La vie présente ressemble à une culture admirée puis desséchée. L’appel est à rechercher le pardon.",16,"۞ أَلَمْ يَأْنِ لِلَّذِينَ ءَامَنُوٓا۟ أَن تَخْشَعَ قُلُوبُهُمْ لِذِكْرِ ٱللَّهِ وَمَا نَزَلَ مِنَ ٱلْحَقِّ وَلَا يَكُونُوا۟ كَٱلَّذِينَ أُوتُوا۟ ٱلْكِتَـٰبَ مِن قَبْلُ فَطَالَ عَلَيْهِمُ ٱلْأَمَدُ فَقَسَتْ قُلُوبُهُمْ ۖ وَكَثِيرٌۭ مِّنْهُمْ فَـٰسِقُونَ"],
    [25,29,"Le Livre, la balance et le fer","La justice accompagne l’envoi des messagers. Après Nouh et Ibrahim vient Issa, dont les disciples reçoivent douceur et miséricorde.",25,"لَقَدْ أَرْسَلْنَا رُسُلَنَا بِٱلْبَيِّنَـٰتِ وَأَنزَلْنَا مَعَهُمُ ٱلْكِتَـٰبَ وَٱلْمِيزَانَ لِيَقُومَ ٱلنَّاسُ بِٱلْقِسْطِ ۖ وَأَنزَلْنَا ٱلْحَدِيدَ فِيهِ بَأْسٌۭ شَدِيدٌۭ وَمَنَـٰفِعُ لِلنَّاسِ وَلِيَعْلَمَ ٱللَّهُ مَن يَنصُرُهُۥ وَرُسُلَهُۥ بِٱلْغَيْبِ ۚ إِنَّ ٱللَّهَ قَوِىٌّ عَزِيزٌۭ"]
  ]],
  58: ["Allah entend la plainte d’une femme puis les apartés des groupes. Comment la parole peut-elle blesser ou protéger ?", [
    [1,4,"La femme qui se plaint de son époux","Une formule assimilant l’épouse à la mère est condamnée. Une réparation est prescrite avant la reprise de la vie conjugale.",1,"قَدْ سَمِعَ ٱللَّهُ قَوْلَ ٱلَّتِى تُجَـٰدِلُكَ فِى زَوْجِهَا وَتَشْتَكِىٓ إِلَى ٱللَّهِ وَٱللَّهُ يَسْمَعُ تَحَاوُرَكُمَآ ۚ إِنَّ ٱللَّهَ سَمِيعٌۢ بَصِيرٌ"],
    [5,13,"Les conversations secrètes et la place dans les assemblées","Aucun aparté n’échappe à Allah. Les croyants sont invités à parler de bien et à faire place aux autres.",5,"إِنَّ ٱلَّذِينَ يُحَآدُّونَ ٱللَّهَ وَرَسُولَهُۥ كُبِتُوا۟ كَمَا كُبِتَ ٱلَّذِينَ مِن قَبْلِهِمْ ۚ وَقَدْ أَنزَلْنَآ ءَايَـٰتٍۭ بَيِّنَـٰتٍۢ ۚ وَلِلْكَـٰفِرِينَ عَذَابٌۭ مُّهِينٌۭ"],
    [14,22,"Les faux serments et la fidélité à Allah","Les serments utilisés comme écran contrastent avec la foi inscrite dans les cœurs.",14,"۞ أَلَمْ تَرَ إِلَى ٱلَّذِينَ تَوَلَّوْا۟ قَوْمًا غَضِبَ ٱللَّهُ عَلَيْهِم مَّا هُم مِّنكُمْ وَلَا مِنْهُمْ وَيَحْلِفُونَ عَلَى ٱلْكَذِبِ وَهُمْ يَعْلَمُونَ"]
  ]],
  59: ["Des forteresses abandonnées aux cœurs préservés de l’avarice, le récit de l’expulsion conduit à un examen de conscience.", [
    [1,5,"Les forteresses qui semblaient imprenables","Les habitants croyaient leurs défenses suffisantes. Ils démolissent eux-mêmes une partie de leurs maisons.",1,"سَبَّحَ لِلَّهِ مَا فِى ٱلسَّمَـٰوَٰتِ وَمَا فِى ٱلْأَرْضِ ۖ وَهُوَ ٱلْعَزِيزُ ٱلْحَكِيمُ"],
    [6,10,"Le partage et la générosité des Ansar","Les richesses ne doivent pas circuler seulement entre les riches. Ceux qui accueillent les émigrés les préfèrent à eux-mêmes malgré leur besoin.",6,"وَمَآ أَفَآءَ ٱللَّهُ عَلَىٰ رَسُولِهِۦ مِنْهُمْ فَمَآ أَوْجَفْتُمْ عَلَيْهِ مِنْ خَيْلٍۢ وَلَا رِكَابٍۢ وَلَـٰكِنَّ ٱللَّهَ يُسَلِّطُ رُسُلَهُۥ عَلَىٰ مَن يَشَآءُ ۚ وَٱللَّهُ عَلَىٰ كُلِّ شَىْءٍۢ قَدِيرٌۭ"],
    [11,17,"Des promesses de soutien jamais tenues","Les hypocrites promettent de partir avec les expulsés, puis les abandonnent comme Satan abandonne celui qu’il a trompé.",11,"۞ أَلَمْ تَرَ إِلَى ٱلَّذِينَ نَافَقُوا۟ يَقُولُونَ لِإِخْوَٰنِهِمُ ٱلَّذِينَ كَفَرُوا۟ مِنْ أَهْلِ ٱلْكِتَـٰبِ لَئِنْ أُخْرِجْتُمْ لَنَخْرُجَنَّ مَعَكُمْ وَلَا نُطِيعُ فِيكُمْ أَحَدًا أَبَدًۭا وَإِن قُوتِلْتُمْ لَنَنصُرَنَّكُمْ وَٱللَّهُ يَشْهَدُ إِنَّهُمْ لَكَـٰذِبُونَ"],
    [18,24,"La montagne qui se fendrait à l’écoute du Coran","Chacun est invité à examiner ce qu’il prépare pour demain. La fin énumère les noms d’Allah.",18,"يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱتَّقُوا۟ ٱللَّهَ وَلْتَنظُرْ نَفْسٌۭ مَّا قَدَّمَتْ لِغَدٍۢ ۖ وَٱتَّقُوا۟ ٱللَّهَ ۚ إِنَّ ٱللَّهَ خَبِيرٌۢ بِمَا تَعْمَلُونَ"]
  ]],
  60: ["Comment distinguer hostilité, relations pacifiques et liens familiaux ? Quatre passages précisent les attitudes selon les situations.", [
    [1,3,"Les confidences faites aux adversaires","Le texte rappelle l’expulsion du Messager et des croyants et les limites des liens familiaux au Jour dernier.",2,"إِن يَثْقَفُوكُمْ يَكُونُوا۟ لَكُمْ أَعْدَآءًۭ وَيَبْسُطُوٓا۟ إِلَيْكُمْ أَيْدِيَهُمْ وَأَلْسِنَتَهُم بِٱلسُّوٓءِ وَوَدُّوا۟ لَوْ تَكْفُرُونَ"],
    [4,7,"Ibrahim et ses compagnons face à leur peuple","Ils se détachent du culte des idoles et s’en remettent à Allah. Une affection future demeure possible.",5,"رَبَّنَا لَا تَجْعَلْنَا فِتْنَةًۭ لِّلَّذِينَ كَفَرُوا۟ وَٱغْفِرْ لَنَا رَبَّنَآ ۖ إِنَّكَ أَنتَ ٱلْعَزِيزُ ٱلْحَكِيمُ"],
    [8,9,"La bienveillance envers ceux qui ne combattent pas","Le texte distingue ceux qui vivent en paix de ceux qui participent à la persécution et à l’expulsion.",8,"لَّا يَنْهَىٰكُمُ ٱللَّهُ عَنِ ٱلَّذِينَ لَمْ يُقَـٰتِلُوكُمْ فِى ٱلدِّينِ وَلَمْ يُخْرِجُوكُم مِّن دِيَـٰرِكُمْ أَن تَبَرُّوهُمْ وَتُقْسِطُوٓا۟ إِلَيْهِمْ ۚ إِنَّ ٱللَّهَ يُحِبُّ ٱلْمُقْسِطِينَ"],
    [10,13,"Les émigrées et les engagements des croyantes","La foi des arrivantes est examinée. Le passage précise les conséquences pour les unions et les engagements demandés.",11,"وَإِن فَاتَكُمْ شَىْءٌۭ مِّنْ أَزْوَٰجِكُمْ إِلَى ٱلْكُفَّارِ فَعَاقَبْتُمْ فَـَٔاتُوا۟ ٱلَّذِينَ ذَهَبَتْ أَزْوَٰجُهُم مِّثْلَ مَآ أَنفَقُوا۟ ۚ وَٱتَّقُوا۟ ٱللَّهَ ٱلَّذِىٓ أَنتُم بِهِۦ مُؤْمِنُونَ"]
  ]],
  61: ["La sourate commence par l’écart entre paroles et actes. Elle finit sur les disciples qui répondent à l’appel d’Issa.", [
    [1,4,"La parole contredite par les actes","À ceux qui annoncent ce qu’ils ne font pas, le texte oppose l’image d’un édifice solidement assemblé.",1,"سَبَّحَ لِلَّهِ مَا فِى ٱلسَّمَـٰوَٰتِ وَمَا فِى ٱلْأَرْضِ ۖ وَهُوَ ٱلْعَزِيزُ ٱلْحَكِيمُ"],
    [5,9,"Moussa et l’annonce d’Ahmad par Issa","Moussa évoque les torts de son peuple. Issa confirme la Torah et annonce un messager après lui.",5,"وَإِذْ قَالَ مُوسَىٰ لِقَوْمِهِۦ يَـٰقَوْمِ لِمَ تُؤْذُونَنِى وَقَد تَّعْلَمُونَ أَنِّى رَسُولُ ٱللَّهِ إِلَيْكُمْ ۖ فَلَمَّا زَاغُوٓا۟ أَزَاغَ ٱللَّهُ قُلُوبَهُمْ ۚ وَٱللَّهُ لَا يَهْدِى ٱلْقَوْمَ ٱلْفَـٰسِقِينَ"],
    [10,14,"Le commerce qui sauve et les disciples d’Issa","La foi et l’engagement sont présentés comme un échange. Les disciples répondent à l’appel d’Issa.",10,"يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ هَلْ أَدُلُّكُمْ عَلَىٰ تِجَـٰرَةٍۢ تُنجِيكُم مِّنْ عَذَابٍ أَلِيمٍۢ"]
  ]],
  62: ["Que signifie recevoir un Livre et vivre selon lui ? La scène du commerce pendant la prière en donne une application concrète.", [
    [1,4,"Le Messager enseigne le Livre et la sagesse","Le Messager récite les versets, purifie et enseigne le Livre et la sagesse à son peuple et à d’autres encore.",1,"يُسَبِّحُ لِلَّهِ مَا فِى ٱلسَّمَـٰوَٰتِ وَمَا فِى ٱلْأَرْضِ ٱلْمَلِكِ ٱلْقُدُّوسِ ٱلْعَزِيزِ ٱلْحَكِيمِ"],
    [5,8,"L’âne chargé de livres","Porter la Torah sans en assumer la charge est comparé à l’animal qui transporte des ouvrages.",5,"مَثَلُ ٱلَّذِينَ حُمِّلُوا۟ ٱلتَّوْرَىٰةَ ثُمَّ لَمْ يَحْمِلُوهَا كَمَثَلِ ٱلْحِمَارِ يَحْمِلُ أَسْفَارًۢا ۚ بِئْسَ مَثَلُ ٱلْقَوْمِ ٱلَّذِينَ كَذَّبُوا۟ بِـَٔايَـٰتِ ٱللَّهِ ۚ وَٱللَّهُ لَا يَهْدِى ٱلْقَوْمَ ٱلظَّـٰلِمِينَ"],
    [9,11,"Le vendredi entre prière et commerce","À l’appel, les ventes sont laissées de côté. Après la prière, chacun peut se disperser et rechercher la grâce d’Allah.",9,"يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓا۟ إِذَا نُودِىَ لِلصَّلَوٰةِ مِن يَوْمِ ٱلْجُمُعَةِ فَٱسْعَوْا۟ إِلَىٰ ذِكْرِ ٱللَّهِ وَذَرُوا۟ ٱلْبَيْعَ ۚ ذَٰلِكُمْ خَيْرٌۭ لَّكُمْ إِن كُنتُمْ تَعْلَمُونَ"]
  ]],
  63: ["Des serments trompeurs au regret de ne pas avoir donné, la sourate confronte les déclarations aux actes.", [
    [1,8,"Les serments derrière une apparence séduisante","Leurs paroles impressionnent, mais ils sont comparés à du bois appuyé contre un mur. Ils veulent priver les proches du Messager de soutien.",1,"إِذَا جَآءَكَ ٱلْمُنَـٰفِقُونَ قَالُوا۟ نَشْهَدُ إِنَّكَ لَرَسُولُ ٱللَّهِ ۗ وَٱللَّهُ يَعْلَمُ إِنَّكَ لَرَسُولُهُۥ وَٱللَّهُ يَشْهَدُ إِنَّ ٱلْمُنَـٰفِقِينَ لَكَـٰذِبُونَ"],
    [9,11,"Donner avant que la mort n’arrive","Biens et enfants peuvent distraire du rappel. À la mort, l’homme voudrait un délai pour faire l’aumône.",9,"يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لَا تُلْهِكُمْ أَمْوَٰلُكُمْ وَلَآ أَوْلَـٰدُكُمْ عَن ذِكْرِ ٱللَّهِ ۚ وَمَن يَفْعَلْ ذَٰلِكَ فَأُو۟لَـٰٓئِكَ هُمُ ٱلْخَـٰسِرُونَ"]
  ]],
  64: ["Le Jour des pertes et des gains change la manière de regarder les épreuves, les proches et les biens.", [
    [1,4,"Le Créateur connaît ce que cachent les poitrines","Les hommes se divisent entre foi et refus. Allah leur a donné leur forme et connaît leurs secrets.",1,"يُسَبِّحُ لِلَّهِ مَا فِى ٱلسَّمَـٰوَٰتِ وَمَا فِى ٱلْأَرْضِ ۖ لَهُ ٱلْمُلْكُ وَلَهُ ٱلْحَمْدُ ۖ وَهُوَ عَلَىٰ كُلِّ شَىْءٍۢ قَدِيرٌ"],
    [5,10,"Le Jour du rassemblement","Les peuples passés ont rejeté des messagers humains. La résurrection qu’ils niaient dévoile les pertes et les gains.",5,"أَلَمْ يَأْتِكُمْ نَبَؤُا۟ ٱلَّذِينَ كَفَرُوا۟ مِن قَبْلُ فَذَاقُوا۟ وَبَالَ أَمْرِهِمْ وَلَهُمْ عَذَابٌ أَلِيمٌۭ"],
    [11,18,"La famille, les biens et le don","Les proches peuvent éprouver la foi. Le pardon et la générosité protègent contre l’avarice.",11,"مَآ أَصَابَ مِن مُّصِيبَةٍ إِلَّا بِإِذْنِ ٱللَّهِ ۗ وَمَن يُؤْمِنۢ بِٱللَّهِ يَهْدِ قَلْبَهُۥ ۚ وَٱللَّهُ بِكُلِّ شَىْءٍ عَلِيمٌۭ"]
  ]],
  65: ["Même dans la séparation, compter le temps, assurer le logement et respecter ses moyens relèvent de la responsabilité devant Allah.", [
    [1,7,"Le délai de divorce et le logement","Le délai varie selon la situation. La grossesse, l’allaitement et les ressources déterminent les obligations matérielles.",2,"فَإِذَا بَلَغْنَ أَجَلَهُنَّ فَأَمْسِكُوهُنَّ بِمَعْرُوفٍ أَوْ فَارِقُوهُنَّ بِمَعْرُوفٍۢ وَأَشْهِدُوا۟ ذَوَىْ عَدْلٍۢ مِّنكُمْ وَأَقِيمُوا۟ ٱلشَّهَـٰدَةَ لِلَّهِ ۚ ذَٰلِكُمْ يُوعَظُ بِهِۦ مَن كَانَ يُؤْمِنُ بِٱللَّهِ وَٱلْيَوْمِ ٱلْـَٔاخِرِ ۚ وَمَن يَتَّقِ ٱللَّهَ يَجْعَل لَّهُۥ مَخْرَجًۭا"],
    [8,12,"Les cités jugées et les sept cieux","Le refus des commandements a eu des conséquences. La fin rappelle que la science d’Allah embrasse toute chose.",8,"وَكَأَيِّن مِّن قَرْيَةٍ عَتَتْ عَنْ أَمْرِ رَبِّهَا وَرُسُلِهِۦ فَحَاسَبْنَـٰهَا حِسَابًۭا شَدِيدًۭا وَعَذَّبْنَـٰهَا عَذَابًۭا نُّكْرًۭا"]
  ]],
  66: ["Un secret dans le foyer prophétique ouvre la sourate. Quatre femmes montrent ensuite que la foi engage personnellement chacun.", [
    [1,5,"Le secret confié puis divulgué","Le Prophète s’interdit une chose permise pour plaire à ses épouses. Le texte évoque aussi la libération des serments.",1,"يَـٰٓأَيُّهَا ٱلنَّبِىُّ لِمَ تُحَرِّمُ مَآ أَحَلَّ ٱللَّهُ لَكَ ۖ تَبْتَغِى مَرْضَاتَ أَزْوَٰجِكَ ۚ وَٱللَّهُ غَفُورٌۭ رَّحِيمٌۭ"],
    [6,9,"La protection des familles et le repentir sincère","Les croyants demandent que leur lumière soit parachevée et leurs fautes pardonnées.",6,"يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ قُوٓا۟ أَنفُسَكُمْ وَأَهْلِيكُمْ نَارًۭا وَقُودُهَا ٱلنَّاسُ وَٱلْحِجَارَةُ عَلَيْهَا مَلَـٰٓئِكَةٌ غِلَاظٌۭ شِدَادٌۭ لَّا يَعْصُونَ ٱللَّهَ مَآ أَمَرَهُمْ وَيَفْعَلُونَ مَا يُؤْمَرُونَ"],
    [10,12,"Les épouses de Nouh, de Lout et de Fir‘awn, puis Maryam","Le mariage avec un prophète ne suffit pas pour être sauvée. L’épouse de Fir‘awn demande une maison auprès d’Allah et Maryam confirme Ses paroles.",10,"ضَرَبَ ٱللَّهُ مَثَلًۭا لِّلَّذِينَ كَفَرُوا۟ ٱمْرَأَتَ نُوحٍۢ وَٱمْرَأَتَ لُوطٍۢ ۖ كَانَتَا تَحْتَ عَبْدَيْنِ مِنْ عِبَادِنَا صَـٰلِحَيْنِ فَخَانَتَاهُمَا فَلَمْ يُغْنِيَا عَنْهُمَا مِنَ ٱللَّهِ شَيْـًۭٔا وَقِيلَ ٱدْخُلَا ٱلنَّارَ مَعَ ٱلدَّٰخِلِينَ"]
  ]],
  67: ["Du ciel sans fissure à l’eau qui pourrait disparaître, le regard est invité à reconnaître Celui qui détient la royauté.", [
    [1,5,"La vie et la mort comme épreuve","La sourate s’ouvre sur le pouvoir d’Allah. Il a créé la mort et la vie pour éprouver qui agit le mieux. Puis le regard est invité à examiner les sept cieux.",1,"تَبَـٰرَكَ ٱلَّذِى بِيَدِهِ ٱلْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَىْءٍۢ قَدِيرٌ"],
    [6,11,"Le regret de ne pas avoir écouté","Les gardiens interrogent les arrivants. Ils reconnaissent avoir rejeté l’avertissement et négligé la réflexion.",6,"وَلِلَّذِينَ كَفَرُوا۟ بِرَبِّهِمْ عَذَابُ جَهَنَّمَ ۖ وَبِئْسَ ٱلْمَصِيرُ"],
    [12,14,"La crainte d’Allah dans le secret","Parler à voix basse ou haute ne change rien pour Celui qui connaît ce qu’Il a créé.",12,"إِنَّ ٱلَّذِينَ يَخْشَوْنَ رَبَّهُم بِٱلْغَيْبِ لَهُم مَّغْفِرَةٌۭ وَأَجْرٌۭ كَبِيرٌۭ"],
    [15,22,"La terre praticable et les oiseaux en vol","L’homme marche en sécurité et l’oiseau replie ses ailes. Qui les soutient et assure leur subsistance ?",15,"هُوَ ٱلَّذِى جَعَلَ لَكُمُ ٱلْأَرْضَ ذَلُولًۭا فَٱمْشُوا۟ فِى مَنَاكِبِهَا وَكُلُوا۟ مِن رِّزْقِهِۦ ۖ وَإِلَيْهِ ٱلنُّشُورُ"],
    [23,30,"Les questions finales et l’eau disparue","Après l’ouïe, la vue et le rassemblement vient une dernière question. Qui fournirait une eau courante si elle s’enfonçait dans le sol ?",23,"قُلْ هُوَ ٱلَّذِىٓ أَنشَأَكُمْ وَجَعَلَ لَكُمُ ٱلسَّمْعَ وَٱلْأَبْصَـٰرَ وَٱلْأَفْـِٔدَةَ ۖ قَلِيلًۭا مَّا تَشْكُرُونَ"]
  ]],
  68: ["À la noblesse de caractère du Prophète s’opposent la médisance et l’avidité des propriétaires du jardin.", [
    [1,7,"La plume et le caractère du Prophète","Le serment par la plume et ce qui est écrit répond à l’accusation de folie.",1,"نٓ ۚ وَٱلْقَلَمِ وَمَا يَسْطُرُونَ"],
    [8,16,"Le médisant qui multiplie les serments","Ses richesses et ses enfants accompagnent son refus des versets, traités de récits anciens.",8,"فَلَا تُطِعِ ٱلْمُكَذِّبِينَ"],
    [17,33,"La récolte prévue en secret","Les propriétaires veulent partir tôt pour écarter les pauvres. Ils trouvent leur jardin ravagé et se reprochent leur conduite.",17,"إِنَّا بَلَوْنَـٰهُمْ كَمَا بَلَوْنَآ أَصْحَـٰبَ ٱلْجَنَّةِ إِذْ أَقْسَمُوا۟ لَيَصْرِمُنَّهَا مُصْبِحِينَ"],
    [34,47,"Les pieux et les coupables seront-ils traités de même ?","Le texte demande sur quel livre ou engagement repose cette prétention. Vient ensuite l’appel à se prosterner.",34,"إِنَّ لِلْمُتَّقِينَ عِندَ رَبِّهِمْ جَنَّـٰتِ ٱلنَّعِيمِ"],
    [48,52,"Younous, l’homme au poisson","Le Prophète est appelé à patienter en se rappelant celui qui invoqua son Seigneur dans la détresse.",48,"فَٱصْبِرْ لِحُكْمِ رَبِّكَ وَلَا تَكُن كَصَاحِبِ ٱلْحُوتِ إِذْ نَادَىٰ وَهُوَ مَكْظُومٌۭ"]
  ]],
  69: ["L’Inévitable devient une scène personnelle lorsque chacun reçoit son livre. Retiens les deux mains et les deux réactions.", [
    [1,12,"Les peuples surpris par l’Inévitable","Les Thamoud subissent un fracas, les ‘Ad un vent durant sept nuits et huit jours. L’arche rappelle le salut.",1,"ٱلْحَآقَّةُ"],
    [13,18,"Un seul souffle et la terre soulevée","La terre et les montagnes sont broyées. Le ciel se fend et les hommes comparaissent sans rien pouvoir dissimuler.",13,"فَإِذَا نُفِخَ فِى ٱلصُّورِ نَفْخَةٌۭ وَٰحِدَةٌۭ"],
    [19,24,"Le livre reçu dans la main droite","Le lecteur heureux invite les autres à lire son livre. Il s’attendait à rendre compte.",19,"فَأَمَّا مَنْ أُوتِىَ كِتَـٰبَهُۥ بِيَمِينِهِۦ فَيَقُولُ هَآؤُمُ ٱقْرَءُوا۟ كِتَـٰبِيَهْ"],
    [25,37,"Le livre reçu dans la main gauche","Son destinataire voudrait ne jamais l’avoir reçu. Sa richesse et son pouvoir ne le secourent plus.",25,"وَأَمَّا مَنْ أُوتِىَ كِتَـٰبَهُۥ بِشِمَالِهِۦ فَيَقُولُ يَـٰلَيْتَنِى لَمْ أُوتَ كِتَـٰبِيَهْ"],
    [38,52,"Une révélation du Seigneur des mondes","Les accusations de poésie et de divination sont rejetées. La sourate se conclut par la glorification.",38,"فَلَآ أُقْسِمُ بِمَا تُبْصِرُونَ"]
  ]],
  70: ["À l’impatience humaine répond un portrait du croyant encadré par deux rappels de la prière, aux versets 22 et 34.", [
    [1,7,"L’ascension des anges et de l’Esprit","Un jour de cinquante mille ans est évoqué. Ce que certains voient lointain est présenté comme proche.",1,"سَأَلَ سَآئِلٌۢ بِعَذَابٍۢ وَاقِعٍۢ"],
    [8,18,"Le ciel fondu et les montagnes de laine","Chacun est absorbé par son sort. Le coupable voudrait donner jusqu’à ses proches pour se racheter.",8,"يَوْمَ تَكُونُ ٱلسَّمَآءُ كَٱلْمُهْلِ"],
    [19,35,"Les croyants entre constance et préservation de la prière","Ils reconnaissent le droit du démuni, croient au Jugement, redoutent le châtiment, préservent leur chasteté, honorent dépôts et engagements et témoignent avec droiture.",19,"۞ إِنَّ ٱلْإِنسَـٰنَ خُلِقَ هَلُوعًا"],
    [36,44,"Les groupes autour du Prophète et la sortie des tombes","Ceux qui espèrent entrer au jardin sans fondement se précipiteront hors des tombes, les yeux baissés.",36,"فَمَالِ ٱلَّذِينَ كَفَرُوا۟ قِبَلَكَ مُهْطِعِينَ"]
  ]],
  71: ["Nouh raconte sa mission à Allah. Écoute les différentes manières dont il appelle son peuple et les réponses qu’il rencontre.", [
    [1,4,"Nouh avertit avant le châtiment","Il demande à son peuple d’adorer Allah, de Le craindre et de lui obéir pour obtenir le pardon.",1,"إِنَّآ أَرْسَلْنَا نُوحًا إِلَىٰ قَوْمِهِۦٓ أَنْ أَنذِرْ قَوْمَكَ مِن قَبْلِ أَن يَأْتِيَهُمْ عَذَابٌ أَلِيمٌۭ"],
    [5,20,"Nouh appelle de nuit et de jour, en public et en secret","Ils se bouchent les oreilles. Il les invite au pardon en évoquant la pluie, les jardins et les étapes de leur création.",5,"قَالَ رَبِّ إِنِّى دَعَوْتُ قَوْمِى لَيْلًۭا وَنَهَارًۭا"],
    [21,28,"Les idoles du peuple de Nouh et sa dernière prière","Les meneurs appellent à conserver leurs idoles. Nouh demande pardon pour lui, ses parents et les croyants.",21,"قَالَ نُوحٌۭ رَّبِّ إِنَّهُمْ عَصَوْنِى وَٱتَّبَعُوا۟ مَن لَّمْ يَزِدْهُ مَالُهُۥ وَوَلَدُهُۥٓ إِلَّا خَسَارًۭا"]
  ]],
  72: ["Des djinns rapportent ce qu’ils ont entendu. Leur témoignage conduit à distinguer la transmission du message et la connaissance de l’invisible.", [
    [1,15,"Des djinns émerveillés par le Coran","Ils reconnaissent sa guidée, décrivent le ciel gardé et expliquent que leurs propres voies divergent.",1,"قُلْ أُوحِىَ إِلَىَّ أَنَّهُ ٱسْتَمَعَ نَفَرٌۭ مِّنَ ٱلْجِنِّ فَقَالُوٓا۟ إِنَّا سَمِعْنَا قُرْءَانًا عَجَبًۭا"],
    [16,19,"La voie droite, l’eau abondante et les mosquées","L’abondance peut être une épreuve. Les lieux de prosternation sont voués à Allah seul.",16,"وَأَلَّوِ ٱسْتَقَـٰمُوا۟ عَلَى ٱلطَّرِيقَةِ لَأَسْقَيْنَـٰهُم مَّآءً غَدَقًۭا"],
    [20,28,"Le Messager invoque son Seigneur seul","Sa mission est de transmettre. Il ignore si ce qui est annoncé est proche ou lointain.",20,"قُلْ إِنَّمَآ أَدْعُوا۟ رَبِّى وَلَآ أُشْرِكُ بِهِۦٓ أَحَدًۭا"]
  ]],
  73: ["La sourate s’ouvre sur une longue veille et se termine par un allègement qui prend en compte les situations de chacun.", [
    [1,9,"La veille et la récitation mesurée","Le calme de la nuit prépare à recevoir une parole lourde alors que le jour apporte de nombreuses occupations.",1,"يَـٰٓأَيُّهَا ٱلْمُزَّمِّلُ"],
    [10,19,"La patience devant les démentis","Le refus de Fir‘awn face au messager sert d’avertissement. Un jour qui ferait blanchir les enfants est annoncé.",10,"وَٱصْبِرْ عَلَىٰ مَا يَقُولُونَ وَٱهْجُرْهُمْ هَجْرًۭا جَمِيلًۭا"],
    [20,20,"L’allègement de la veille nocturne","La maladie, les voyages et d’autres engagements sont pris en compte. Chacun récite ce qui lui est accessible, prie et donne.",20,"۞ إِنَّ رَبَّكَ يَعْلَمُ أَنَّكَ تَقُومُ أَدْنَىٰ مِن ثُلُثَىِ ٱلَّيْلِ وَنِصْفَهُۥ وَثُلُثَهُۥ وَطَآئِفَةٌۭ مِّنَ ٱلَّذِينَ مَعَكَ ۚ وَٱللَّهُ يُقَدِّرُ ٱلَّيْلَ وَٱلنَّهَارَ ۚ عَلِمَ أَن لَّن تُحْصُوهُ فَتَابَ عَلَيْكُمْ ۖ فَٱقْرَءُوا۟ مَا تَيَسَّرَ مِنَ ٱلْقُرْءَانِ ۚ عَلِمَ أَن سَيَكُونُ مِنكُم مَّرْضَىٰ ۙ وَءَاخَرُونَ يَضْرِبُونَ فِى ٱلْأَرْضِ يَبْتَغُونَ مِن فَضْلِ ٱللَّهِ ۙ وَءَاخَرُونَ يُقَـٰتِلُونَ فِى سَبِيلِ ٱللَّهِ ۖ فَٱقْرَءُوا۟ مَا تَيَسَّرَ مِنْهُ ۚ وَأَقِيمُوا۟ ٱلصَّلَوٰةَ وَءَاتُوا۟ ٱلزَّكَوٰةَ وَأَقْرِضُوا۟ ٱللَّهَ قَرْضًا حَسَنًۭا ۚ وَمَا تُقَدِّمُوا۟ لِأَنفُسِكُم مِّنْ خَيْرٍۢ تَجِدُوهُ عِندَ ٱللَّهِ هُوَ خَيْرًۭا وَأَعْظَمَ أَجْرًۭا ۚ وَٱسْتَغْفِرُوا۟ ٱللَّهَ ۖ إِنَّ ٱللَّهَ غَفُورٌۭ رَّحِيمٌۢ"]
  ]],
  74: ["Le Prophète doit se lever pour avertir. En réponse, les uns calculent comment rejeter le message et les autres reconnaissent leurs manquements.", [
    [1,7,"L’appel à se lever","Magnifier Allah, purifier ses vêtements et patienter accompagnent la mission d’avertir.",1,"يَـٰٓأَيُّهَا ٱلْمُدَّثِّرُ"],
    [8,31,"L’homme qui réfléchit puis parle de magie","Après avoir calculé sa réponse, il se renfrogne et rejette la révélation. Saqar et ses gardiens sont évoqués.",8,"فَإِذَا نُقِرَ فِى ٱلنَّاقُورِ"],
    [32,48,"Pourquoi êtes-vous entrés dans Saqar ?","Les interrogés reconnaissent avoir délaissé la prière, négligé le pauvre, suivi les discussions vaines et nié la Rétribution.",32,"كَلَّا وَٱلْقَمَرِ"],
    [49,56,"La fuite devant le rappel","Les hommes qui se détournent sont comparés à des ânes sauvages fuyant un lion.",49,"فَمَا لَهُمْ عَنِ ٱلتَّذْكِرَةِ مُعْرِضِينَ"]
  ]],
  75: ["Le bout des doigts, la langue, les visages et la gorge rendent concrète la question de la résurrection.", [
    [1,15,"Les os et le bout des doigts","À celui qui doute du rassemblement des os, le texte rappelle que même les extrémités des doigts peuvent être reconstituées.",1,"لَآ أُقْسِمُ بِيَوْمِ ٱلْقِيَـٰمَةِ"],
    [16,19,"La langue pressée de réciter","Le Prophète est invité à écouter la récitation. Son rassemblement et son explication incombent à Allah.",16,"لَا تُحَرِّكْ بِهِۦ لِسَانَكَ لِتَعْجَلَ بِهِۦٓ"],
    [20,25,"Les visages tournés vers leur Seigneur","L’attachement à la vie immédiate précède le contraste entre des visages lumineux et d’autres assombris par l’attente.",20,"كَلَّا بَلْ تُحِبُّونَ ٱلْعَاجِلَةَ"],
    [26,40,"Le dernier souffle et la première création","Lorsque l’âme atteint les clavicules, la séparation est proche. La formation de l’homme rappelle la possibilité de le recréer.",26,"كَلَّآ إِذَا بَلَغَتِ ٱلتَّرَاقِىَ"]
  ]],
  76: ["Créé pour être éprouvé, l’homme peut se montrer reconnaissant ou ingrat. Le repas offert sans attendre de merci incarne ce choix.", [
    [1,4,"L’homme reçoit l’ouïe, la vue et la voie","Après un temps où il n’était rien de mentionné, l’homme est créé et placé devant le choix de la gratitude.",1,"هَلْ أَتَىٰ عَلَى ٱلْإِنسَـٰنِ حِينٌۭ مِّنَ ٱلدَّهْرِ لَمْ يَكُن شَيْـًۭٔا مَّذْكُورًا"],
    [5,22,"Le pauvre, l’orphelin et le captif nourris","Les vertueux donnent leur nourriture sans rechercher de retour. Ils reçoivent ombre, boissons et vêtements de soie.",5,"إِنَّ ٱلْأَبْرَارَ يَشْرَبُونَ مِن كَأْسٍۢ كَانَ مِزَاجُهَا كَافُورًا"],
    [23,31,"La patience et le rappel matin et soir","Le Prophète reçoit progressivement le Coran. La prosternation nocturne contraste avec l’attachement à l’immédiat.",23,"إِنَّا نَحْنُ نَزَّلْنَا عَلَيْكَ ٱلْقُرْءَانَ تَنزِيلًۭا"]
  ]],
  77: ["Le même avertissement revient après des scènes différentes. Repère la création, le Jour de la décision et le sort des deux groupes.", [
    [1,15,"Les serments et le rendez-vous des messagers","Les étoiles s’effacent, le ciel se fend et les montagnes sont dispersées. La décision a son jour fixé.",1,"وَٱلْمُرْسَلَـٰتِ عُرْفًۭا"],
    [16,28,"Les générations, la création et la terre qui rassemble","Des peuples disparus, le regard passe à la formation de l’homme puis à la terre qui accueille vivants et morts.",16,"أَلَمْ نُهْلِكِ ٱلْأَوَّلِينَ"],
    [29,40,"L’ombre qui ne protège pas","Une ombre à trois branches ne protège pas de la flamme. Au Jour de la décision, aucune excuse ne peut être présentée.",29,"ٱنطَلِقُوٓا۟ إِلَىٰ مَا كُنتُم بِهِۦ تُكَذِّبُونَ"],
    [41,50,"L’ombre des pieux et les sources","Les fruits et la sécurité des pieux contrastent avec le refus de s’incliner. Une dernière question porte sur la parole à croire.",41,"إِنَّ ٱلْمُتَّقِينَ فِى ظِلَـٰلٍۢ وَعُيُونٍۢ"]
  ]],
  78: ["La grande nouvelle qui divise les hommes prend forme au souffle de la Trompe. Deux destinations puis un silence la rendent concrète.", [
    [1,5,"La nouvelle qui divise","La sourate s’ouvre sur une question et répète que les hommes sauront bientôt.",1,"عَمَّ يَتَسَآءَلُونَ"],
    [6,16,"La terre comme couche et les montagnes comme piquets","Le repos nocturne, le travail du jour et la pluie qui nourrit les jardins rythment la vie.",6,"أَلَمْ نَجْعَلِ ٱلْأَرْضَ مِهَـٰدًۭا"],
    [17,20,"La Trompe et les portes du ciel","Les hommes arrivent en groupes. Les montagnes en mouvement deviennent comme un mirage.",17,"إِنَّ يَوْمَ ٱلْفَصْلِ كَانَ مِيقَـٰتًۭا"],
    [21,30,"Les transgresseurs devant leurs actes consignés","Ceux qui ne prévoyaient aucun compte ne trouvent ni fraîcheur ni boisson apaisante.",21,"إِنَّ جَهَنَّمَ كَانَتْ مِرْصَادًۭا"],
    [31,36,"Les jardins et les vignes des pieux","La récompense comprend une coupe pleine et un séjour où aucune parole vaine ni mensonge ne se fait entendre.",31,"إِنَّ لِلْمُتَّقِينَ مَفَازًا"],
    [37,40,"L’Esprit et les anges alignés","Seul parle celui qui en reçoit la permission. Devant ses actes, le négateur voudrait être poussière.",37,"رَّبِّ ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضِ وَمَا بَيْنَهُمَا ٱلرَّحْمَـٰنِ ۖ لَا يَمْلِكُونَ مِنْهُ خِطَابًۭا"]
  ]],
  79: ["Le tremblement ouvre la question du retour. L’histoire de Fir‘awn et la création du ciel précèdent la question de la date de l’Heure.", [
    [1,5,"Les serments d’ouverture","Les images d’arrachement, de mouvement et de course s’enchaînent jusqu’à l’organisation des affaires.",1,"وَٱلنَّـٰزِعَـٰتِ غَرْقًۭا"],
    [6,14,"Les deux secousses et les os usés","Les cœurs tremblent. Ceux qui doutaient de redevenir vivants se retrouvent à découvert après un seul cri.",6,"يَوْمَ تَرْجُفُ ٱلرَّاجِفَةُ"],
    [15,26,"Moussa appelé à Touwa puis envoyé à Fir‘awn","Il propose à Fir‘awn de se purifier et lui montre le grand signe. Fir‘awn rassemble les siens et proclame sa suprématie.",15,"هَلْ أَتَىٰكَ حَدِيثُ مُوسَىٰٓ"],
    [27,33,"Le ciel est-il plus difficile à créer que vous ?","Le ciel est élevé, la nuit assombrie et la terre aménagée avec eau, pâturages et montagnes.",27,"ءَأَنتُمْ أَشَدُّ خَلْقًا أَمِ ٱلسَّمَآءُ ۚ بَنَىٰهَا"],
    [34,41,"Deux choix face au grand bouleversement","Préférer la vie immédiate est opposé à la crainte de comparaître et à la maîtrise de ses désirs.",34,"فَإِذَا جَآءَتِ ٱلطَّآمَّةُ ٱلْكُبْرَىٰ"],
    [42,46,"Quand l’Heure viendra-t-elle ?","Sa connaissance revient à Allah. À sa vue, la vie passée semblera avoir duré un soir ou un matin.",42,"يَسْـَٔلُونَكَ عَنِ ٱلسَّاعَةِ أَيَّانَ مُرْسَىٰهَا"]
  ]],
  80: ["Qui vient chercher le rappel ? Du visiteur aveugle aux visages du dernier Jour, l’attention se déplace des apparences vers les choix.", [
    [1,16,"L’aveugle venu chercher un rappel","Celui qui vient avec empressement est délaissé au profit de celui qui se croit sans besoin. Le texte rectifie cette priorité.",1,"عَبَسَ وَتَوَلَّىٰٓ"],
    [17,23,"De la goutte à la tombe","L’homme est formé, sa voie facilitée, puis il meurt et sera relevé lorsque Dieu le voudra.",17,"قُتِلَ ٱلْإِنسَـٰنُ مَآ أَكْفَرَهُۥ"],
    [24,32,"Regarder son repas pour retrouver la pluie","L’eau tombe, le sol se fend et apparaissent grains, vignes, olives et pâturages pour les hommes et leurs bêtes.",24,"فَلْيَنظُرِ ٱلْإِنسَـٰنُ إِلَىٰ طَعَامِهِۦٓ"],
    [33,42,"Le fracas qui sépare les proches","Chacun fuit même sa famille. Des visages rayonnent et d’autres sont couverts de poussière.",33,"فَإِذَا جَآءَتِ ٱلصَّآخَّةُ"]
  ]],
  81: ["Quand les repères du monde disparaissent, chaque âme découvre ce qu’elle a apporté. La seconde moitié précise comment le rappel est transmis.", [
    [1,14,"Le soleil obscurci et les registres déployés","Les étoiles tombent, les montagnes bougent et la fillette enterrée vivante est interrogée sur la raison de sa mort.",1,"إِذَا ٱلشَّمْسُ كُوِّرَتْ"],
    [15,29,"Les astres, la nuit et l’aube qui respire","Les serments introduisent la fidélité du messager chargé de la transmission et la portée universelle du rappel.",15,"فَلَآ أُقْسِمُ بِٱلْخُنَّسِ"]
  ]],
  82: ["Du ciel qui se fend au registre de chacun, la sourate demande ce qui a trompé l’homme au sujet de son Seigneur généreux.", [
    [1,5,"Le ciel fendu et les tombes bouleversées","Les astres se dispersent et les mers débordent. Chaque âme découvre ce qu’elle a avancé et laissé derrière elle.",1,"إِذَا ٱلسَّمَآءُ ٱنفَطَرَتْ"],
    [6,12,"Le Créateur et les témoins de nos actes","Celui qui a façonné l’homme avec équilibre a placé auprès de lui de nobles gardiens qui consignent ses actes.",6,"يَـٰٓأَيُّهَا ٱلْإِنسَـٰنُ مَا غَرَّكَ بِرَبِّكَ ٱلْكَرِيمِ"],
    [13,19,"Le Jour où personne ne peut agir pour autrui","La félicité des uns contraste avec la Fournaise des autres. La décision revient entièrement à Allah.",13,"إِنَّ ٱلْأَبْرَارَ لَفِى نَعِيمٍۢ"]
  ]],
  83: ["Qui mesure honnêtement ? Des balances du marché, la sourate passe aux registres des œuvres puis au renversement des moqueries.", [
    [1,6,"Deux mesures selon que l’on reçoit ou donne","Les fraudeurs exigent leur dû en entier mais diminuent celui des autres. Ils sont rappelés à leur comparution.",1,"وَيْلٌۭ لِّلْمُطَفِّفِينَ"],
    [7,17,"Sijjin et la rouille sur les cœurs","Les actes répétés recouvrent les cœurs de ceux qui traitent les versets de légendes anciennes.",7,"كَلَّآ إِنَّ كِتَـٰبَ ٱلْفُجَّارِ لَفِى سِجِّينٍۢ"],
    [18,28,"‘Illiyyoun et la boisson des vertueux","Les rapprochés assistent au registre des justes. La félicité se lit sur leurs visages.",18,"كَلَّآ إِنَّ كِتَـٰبَ ٱلْأَبْرَارِ لَفِى عِلِّيِّينَ"],
    [29,36,"Les moqueurs et les croyants échangent leurs places","Autrefois les coupables se faisaient des clins d’œil au passage des croyants. Au dernier Jour, la situation s’inverse.",29,"إِنَّ ٱلَّذِينَ أَجْرَمُوا۟ كَانُوا۟ مِنَ ٱلَّذِينَ ءَامَنُوا۟ يَضْحَكُونَ"]
  ]],
  84: ["Le ciel et la terre répondent à leur Seigneur. L’homme aussi avance vers une rencontre, son livre à la main.", [
    [1,5,"Le ciel déchiré et la terre vidée","La terre s’étend et rejette son contenu. Tous deux obéissent à leur Seigneur.",1,"إِذَا ٱلسَّمَآءُ ٱنشَقَّتْ"],
    [6,15,"Le livre reçu à droite ou derrière le dos","L’un retrouve les siens dans la joie après un compte facile. L’autre pensait ne jamais revenir.",6,"يَـٰٓأَيُّهَا ٱلْإِنسَـٰنُ إِنَّكَ كَادِحٌ إِلَىٰ رَبِّكَ كَدْحًۭا فَمُلَـٰقِيهِ"],
    [16,25,"Le crépuscule, la nuit et la pleine lune","Les étapes se succèdent. Pourquoi les hommes ne se prosternent-ils pas à la récitation du Coran ?",16,"فَلَآ أُقْسِمُ بِٱلشَّفَقِ"]
  ]],
  85: ["Les persécuteurs regardent les croyants souffrir. Au-dessus d’eux, Allah est témoin de toute chose.", [
    [1,11,"Les fosses de feu et les croyants persécutés","Assis au bord des fosses, les persécuteurs reprochent aux croyants leur seule foi en Allah.",1,"وَٱلسَّمَآءِ ذَاتِ ٱلْبُرُوجِ"],
    [12,16,"Celui qui commence et recommence la création","Le châtiment redoutable est évoqué avec le pardon, l’amour et la souveraineté du Maître du Trône.",12,"إِنَّ بَطْشَ رَبِّكَ لَشَدِيدٌ"],
    [17,22,"Fir‘awn, les Thamoud et la Table préservée","Le souvenir des armées précède l’affirmation que le Coran glorieux est inscrit sur une Table préservée.",17,"هَلْ أَتَىٰكَ حَدِيثُ ٱلْجُنُودِ"]
  ]],
  86: ["L’astre perce la nuit. Au jour du retour, ce qui était caché dans les êtres sera également mis au jour.", [
    [1,10,"L’astre nocturne et les secrets dévoilés","Chaque âme a un gardien. La première création de l’homme rappelle le pouvoir de le faire revenir.",1,"وَٱلسَّمَآءِ وَٱلطَّارِقِ"],
    [11,17,"Le ciel qui renvoie la pluie et la terre qui se fend","Ces serments introduisent une parole qui tranche. Un court délai est accordé à ceux qui complotent.",11,"وَٱلسَّمَآءِ ذَاتِ ٱلرَّجْعِ"]
  ]],
  87: ["Créer, guider, faire réciter et rappeler. Ces actions conduisent au choix entre l’immédiat et ce qui dure.", [
    [1,5,"Le Très-Haut fait pousser puis sécher le pâturage","La création harmonieuse et la guidée sont illustrées par le cycle de la végétation.",1,"سَبِّحِ ٱسْمَ رَبِّكَ ٱلْأَعْلَى"],
    [6,13,"La récitation et le rappel reçu","Allah facilite la voie du Prophète. Celui qui craint accueille le rappel tandis que le plus malheureux l’évite.",6,"سَنُقْرِئُكَ فَلَا تَنسَىٰٓ"],
    [14,19,"La purification, le rappel et la prière","L’au-delà est meilleur et plus durable. Ce rappel figure déjà dans les feuillets d’Ibrahim et de Moussa.",14,"قَدْ أَفْلَحَ مَن تَزَكَّىٰ"]
  ]],
  88: ["Deux sortes de visages ouvrent la sourate. Le regard se tourne ensuite vers le paysage avant le rappel du retour à Allah.", [
    [1,7,"Les visages humiliés et épuisés","Le feu brûlant, la source bouillante et les plantes épineuses décrivent une faim que rien n’apaise.",1,"هَلْ أَتَىٰكَ حَدِيثُ ٱلْغَـٰشِيَةِ"],
    [8,16,"Les visages heureux de leurs efforts","Dans un jardin élevé, une source coule, des coupes sont disposées et aucune parole futile ne se fait entendre.",8,"وُجُوهٌۭ يَوْمَئِذٍۢ نَّاعِمَةٌۭ"],
    [17,20,"Du chameau à la terre étendue","Quatre questions invitent à regarder le chameau, le ciel élevé, les montagnes dressées et la terre étalée.",17,"أَفَلَا يَنظُرُونَ إِلَى ٱلْإِبِلِ كَيْفَ خُلِقَتْ"],
    [21,26,"La mission de rappeler et la responsabilité du compte","Le Prophète rappelle sans contraindre. À Allah reviennent le retour et le jugement.",21,"فَذَكِّرْ إِنَّمَآ أَنتَ مُذَكِّرٌۭ"]
  ]],
  89: ["La richesse prouve-t-elle qu’Allah honore quelqu’un ? Le sort des puissants et la place de l’orphelin remettent cette idée en question.", [
    [1,5,"L’aube et les dix nuits","Le pair, l’impair et la nuit qui passe complètent les serments adressés à celui qui réfléchit.",2,"وَلَيَالٍ عَشْرٍۢ"],
    [6,14,"Iram, les rochers des Thamoud et Fir‘awn","Les colonnes, les demeures creusées et les pieux rappellent des puissances que leurs excès ont perdues.",6,"أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِعَادٍ"],
    [15,20,"Richesse et manque sont deux épreuves","L’homme voit dans l’abondance un honneur et dans la restriction une humiliation. Qu’a-t-il fait pour l’orphelin et le pauvre ?",15,"فَأَمَّا ٱلْإِنسَـٰنُ إِذَا مَا ٱبْتَلَىٰهُ رَبُّهُۥ فَأَكْرَمَهُۥ وَنَعَّمَهُۥ فَيَقُولُ رَبِّىٓ أَكْرَمَنِ"],
    [21,26,"Le regret devant la terre broyée","L’Enfer est amené et l’homme regrette de ne pas avoir préparé sa vie à venir.",21,"كَلَّآ إِذَا دُكَّتِ ٱلْأَرْضُ دَكًّۭا دَكًّۭا"],
    [27,30,"L’âme apaisée invitée à revenir","Satisfaite et agréée, elle est appelée à rejoindre les serviteurs d’Allah et à entrer dans Son jardin.",27,"يَـٰٓأَيَّتُهَا ٱلنَّفْسُ ٱلْمُطْمَئِنَّةُ"]
  ]],
  90: ["L’homme se vante des sommes dépensées. La montée difficile montre ce que donner peut réellement signifier.", [
    [1,10,"La cité, l’effort et les deux voies","L’homme est invité à se rappeler qu’il est vu. Ses yeux, sa langue et ses lèvres lui sont rappelés avant les deux chemins.",1,"لَآ أُقْسِمُ بِهَـٰذَا ٱلْبَلَدِ"],
    [11,20,"La montée difficile et le repas en temps de famine","Libérer une personne asservie, nourrir l’orphelin proche ou le pauvre, puis s’encourager à la patience et à la compassion.",11,"فَلَا ٱقْتَحَمَ ٱلْعَقَبَةَ"]
  ]],
  91: ["Les contrastes du soleil et de la lune conduisent au discernement de l’âme. Les Thamoud illustrent ensuite les conséquences d’un choix.", [
    [1,10,"L’âme entre purification et corruption","Après les couples du jour et de la nuit, l’âme reçoit le discernement entre ses penchants et sa piété.",1,"وَٱلشَّمْسِ وَضُحَىٰهَا"],
    [11,15,"La chamelle et sa part d’eau","Les Thamoud démentent leur messager et tuent la chamelle malgré l’avertissement sur son droit à l’eau.",11,"كَذَّبَتْ ثَمُودُ بِطَغْوَىٰهَآ"]
  ]],
  92: ["Comme la nuit et le jour, deux manières d’agir s’opposent. Donner ou retenir conduit à deux voies différentes.", [
    [1,11,"Celui qui donne et celui qui se croit suffisant","L’un donne et reconnaît la belle promesse. L’autre retient ses biens et la dément. Chacun voit sa voie facilitée.",1,"وَٱلَّيْلِ إِذَا يَغْشَىٰ"],
    [12,21,"Donner sans attendre de retour","Le plus pieux se purifie en donnant ses biens. Il ne rembourse aucune faveur et recherche l’agrément de son Seigneur.",12,"إِنَّ عَلَيْنَا لَلْهُدَىٰ"]
  ]],
  93: ["La consolation devient une manière d’agir. Relie le secours reçu dans le passé à l’accueil de l’orphelin et de celui qui demande.", [
    [1,5,"Le matin lumineux et la nuit paisible","Le Prophète est rassuré sur la présence de son Seigneur, l’avenir et les dons qui le satisferont.",2,"وَٱلَّيْلِ إِذَا سَجَىٰ"],
    [6,8,"L’orphelin accueilli, guidé et mis à l’abri du besoin","Trois questions rappellent au Prophète la protection, la direction et les ressources qu’il a reçues.",6,"أَلَمْ يَجِدْكَ يَتِيمًۭا فَـَٔاوَىٰ"],
    [9,11,"Trois gestes de reconnaissance","Ne pas maltraiter l’orphelin, ne pas repousser celui qui demande et parler des bienfaits de son Seigneur.",9,"فَأَمَّا ٱلْيَتِيمَ فَلَا تَقْهَرْ"]
  ]],
  94: ["Un fardeau allégé, une promesse répétée et un nouvel effort. Ces trois temps donnent le mouvement de la sourate.", [
    [1,4,"La poitrine ouverte et le poids retiré","Le fardeau pesait sur le dos du Prophète. Son Seigneur l’a allégé et a élevé sa renommée.",1,"أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ"],
    [5,6,"La facilité avec la difficulté","Deux versets successifs associent la facilité à la difficulté. La répétition est le repère à retenir.",5,"فَإِنَّ مَعَ ٱلْعُسْرِ يُسْرًا"],
    [7,8,"Après une tâche, se tourner vers Allah","Une fois disponible, le Prophète est invité à poursuivre son effort et à diriger son désir vers son Seigneur.",7,"فَإِذَا فَرَغْتَ فَٱنصَبْ"]
  ]],
  95: ["Des serments par des lieux et des fruits, la sourate passe à la dignité humaine puis à la justice du Jugement.", [
    [1,3,"La figue, l’olive, le mont Sinaï et la cité sûre","Les deux fruits puis les deux lieux préparent l’affirmation qui suit sur la création humaine.",1,"وَٱلتِّينِ وَٱلزَّيْتُونِ"],
    [4,8,"La forme harmonieuse et la récompense durable","Le contraste entre élévation et abaissement fait ressortir l’exception de ceux qui croient et font le bien.",4,"لَقَدْ خَلَقْنَا ٱلْإِنسَـٰنَ فِىٓ أَحْسَنِ تَقْوِيمٍۢ"]
  ]],
  96: ["La première invitation est de lire au nom du Créateur. La dernière est de se prosterner et de se rapprocher de Lui.", [
    [1,5,"Lis au nom de ton Seigneur","La création de l’homme à partir d’une adhérence précède l’enseignement par la plume de ce qu’il ignorait.",1,"ٱقْرَأْ بِٱسْمِ رَبِّكَ ٱلَّذِى خَلَقَ"],
    [6,8,"L’illusion de se suffire à soi-même","Quand l’homme se croit indépendant, il dépasse les limites. Son retour se fera vers son Seigneur.",6,"كَلَّآ إِنَّ ٱلْإِنسَـٰنَ لَيَطْغَىٰٓ"],
    [9,19,"Celui qui empêche un serviteur de prier","L’opposant est rappelé au regard d’Allah. Le fidèle est invité à poursuivre sa prosternation et à se rapprocher.",9,"أَرَءَيْتَ ٱلَّذِى يَنْهَىٰ"]
  ]],
  97: ["Une nuit est comparée à mille mois. Suis la descente du Coran, celle des anges et la paix jusqu’à l’aube.", [
    [1,3,"La nuit d’Al-Qadr et les mille mois","Une question attire l’attention sur la valeur de cette nuit où le Coran est descendu. Elle dépasse mille mois.",1,"إِنَّآ أَنزَلْنَـٰهُ فِى لَيْلَةِ ٱلْقَدْرِ"],
    [4,5,"Les anges et l’Esprit jusqu’à l’aube","Ils descendent avec la permission de leur Seigneur. La paix caractérise la nuit jusqu’au lever de l’aube.",4,"تَنَزَّلُ ٱلْمَلَـٰٓئِكَةُ وَٱلرُّوحُ فِيهَا بِإِذْنِ رَبِّهِم مِّن كُلِّ أَمْرٍۢ"]
  ]],
  98: ["Quelle preuve a été apportée et que demandait-elle ? La réponse relie la révélation à la sincérité des actes.", [
    [1,5,"Le Messager et les feuillets purifiés","Après la preuve claire viennent les divisions. Le commandement porte sur le culte sincère, la prière et la zakat.",1,"لَمْ يَكُنِ ٱلَّذِينَ كَفَرُوا۟ مِنْ أَهْلِ ٱلْكِتَـٰبِ وَٱلْمُشْرِكِينَ مُنفَكِّينَ حَتَّىٰ تَأْتِيَهُمُ ٱلْبَيِّنَةُ"],
    [6,8,"Deux issues après la preuve","À ceux qui rejettent la preuve s’opposent les croyants qui font le bien, agréés par Allah et satisfaits de Lui.",6,"إِنَّ ٱلَّذِينَ كَفَرُوا۟ مِنْ أَهْلِ ٱلْكِتَـٰبِ وَٱلْمُشْرِكِينَ فِى نَارِ جَهَنَّمَ خَـٰلِدِينَ فِيهَآ ۚ أُو۟لَـٰٓئِكَ هُمْ شَرُّ ٱلْبَرِيَّةِ"]
  ]],
  99: ["La terre révèle ce qu’elle portait. Chacun découvre ensuite la plus petite part de ce qu’il a fait.", [
    [1,5,"La terre secouée raconte son histoire","Elle rejette ses fardeaux. L’homme demande ce qui lui arrive et elle rapporte ses nouvelles sur ordre de son Seigneur.",1,"إِذَا زُلْزِلَتِ ٱلْأَرْضُ زِلْزَالَهَا"],
    [6,8,"Le poids d’un atome de bien ou de mal","Les hommes se présentent séparément pour voir leurs actes. Même le plus petit bien ou mal sera vu.",6,"يَوْمَئِذٍۢ يَصْدُرُ ٱلنَّاسُ أَشْتَاتًۭا لِّيُرَوْا۟ أَعْمَـٰلَهُمْ"]
  ]],
  100: ["La course des montures ouvre la sourate. L’attention se déplace ensuite vers l’attachement de l’homme à ses richesses.", [
    [1,5,"Les coursiers et les étincelles","Le halètement, les étincelles et la poussière soulevée à l’aube donnent son rythme à la scène.",1,"وَٱلْعَـٰدِيَـٰتِ ضَبْحًۭا"],
    [6,11,"L’ingratitude et l’amour des biens","Lorsque les tombes sont retournées, le contenu des poitrines est mis au jour. Rien n’échappe au Seigneur.",6,"إِنَّ ٱلْإِنسَـٰنَ لِرَبِّهِۦ لَكَنُودٌۭ"]
  ]],
  101: ["Une question répétée fait entendre le choc du Jour dernier. Après la dispersion des hommes vient la pesée personnelle.", [
    [1,5,"Les hommes comme des papillons dispersés","Les montagnes elles-mêmes ressemblent à de la laine cardée. Ces deux images répondent à la question sur le Fracas.",1,"ٱلْقَارِعَةُ"],
    [6,11,"La balance lourde et la balance légère","À la vie agréable de celui dont la balance est lourde répond l’abîme de feu de celui dont elle est légère.",6,"فَأَمَّا مَن ثَقُلَتْ مَوَٰزِينُهُۥ"]
  ]],
  102: ["La rivalité pour accumuler distrait les hommes. La dernière question porte sur ce qu’ils ont fait des bienfaits reçus.", [
    [1,4,"La rivalité jusqu’aux tombes","Le désir d’avoir davantage occupe les hommes jusqu’à la visite des tombes. L’avertissement est répété.",1,"أَلْهَىٰكُمُ ٱلتَّكَاثُرُ"],
    [5,8,"La certitude et les bienfaits en question","La Fournaise sera vue avec certitude. Chacun sera ensuite interrogé sur les délices dont il a bénéficié.",5,"كَلَّا لَوْ تَعْلَمُونَ عِلْمَ ٱلْيَقِينِ"]
  ]],
  103: ["Que faire du temps qui passe ? Cherche les deux engagements personnels puis les deux encouragements mutuels.", [
    [1,3,"Le temps et les quatre conditions pour échapper à la perte","Après le serment par le temps viennent la foi, les bonnes œuvres, puis l’encouragement mutuel à la vérité et à la patience.",2,"إِنَّ ٱلْإِنسَـٰنَ لَفِى خُسْرٍ"]
  ]],
  104: ["Un homme rabaisse les autres et recompte ses biens. La suite dévoile la fragilité de la sécurité qu’il imagine.", [
    [1,3,"L’homme qui dénigre et recompte sa fortune","Il accumule et compte ses biens jusqu’à croire que sa richesse lui donnera l’immortalité.",1,"وَيْلٌۭ لِّكُلِّ هُمَزَةٍۢ لُّمَزَةٍ"],
    [4,9,"Al-Houtama, le feu qui atteint les cœurs","Une question annonce ce qui broie. Le feu d’Allah atteint les cœurs et se referme sur eux.",4,"كَلَّا ۖ لَيُنۢبَذَنَّ فِى ٱلْحُطَمَةِ"]
  ]],
  105: ["Retiens le contraste entre l’éléphant et les oiseaux. Le récit s’ouvre sur un projet déjoué et finit sur une image de fragilité.", [
    [1,5,"Les gens de l’éléphant et les oiseaux par volées","Allah déjoue leur plan. Les oiseaux lancent des pierres d’argile et les hommes deviennent semblables à de la paille mâchée.",1,"أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَـٰبِ ٱلْفِيلِ"]
  ]],
  106: ["Deux voyages et deux bienfaits conduisent à une invitation à adorer le Seigneur de la Maison.", [
    [1,4,"Qouraych, les voyages d’hiver et d’été","Les voyages familiers de Qouraych sont suivis d’un appel à adorer Celui qui a répondu à leur faim et les a préservés de la peur.",1,"لِإِيلَـٰفِ قُرَيْشٍ"]
  ]],
  107: ["Comment le rejet du Jugement se voit-il dans les gestes quotidiens ? Regarde le sort de l’orphelin et le refus d’une petite aide.", [
    [1,3,"L’orphelin repoussé et le pauvre oublié","Celui qui dément la Rétribution repousse l’orphelin et n’encourage pas à nourrir le pauvre.",1,"أَرَءَيْتَ ٱلَّذِى يُكَذِّبُ بِٱلدِّينِ"],
    [4,7,"La prière pour être vu et l’aide refusée","Le texte vise ceux qui négligent leur prière, agissent pour être remarqués et refusent les petits services.",4,"فَوَيْلٌۭ لِّلْمُصَلِّينَ"]
  ]],
  108: ["Trois versets, trois temps. Un don reçu, une réponse demandée et le sort de celui qui déteste le Prophète.", [
    [1,3,"Al-Kawthar, le don abondant et la prière","Allah annonce au Prophète le don d’Al-Kawthar, lui demande de prier et de sacrifier pour Lui, puis désigne son détracteur comme celui qui sera coupé de tout bien.",1,"إِنَّآ أَعْطَيْنَـٰكَ ٱلْكَوْثَرَ"]
  ]],
  109: ["Écoute l’alternance entre « je » et « vous ». Elle marque la distinction entre deux cultes jusqu’au dernier verset.", [
    [1,6,"Deux adorations clairement distinguées","Le Prophète déclare qu’il n’adore pas ce que ses interlocuteurs adorent. La répétition conduit à la distinction finale entre leurs religions.",1,"قُلْ يَـٰٓأَيُّهَا ٱلْكَـٰفِرُونَ"]
  ]],
  110: ["Que faire quand vient la victoire ? La réponse déplace l’attention du succès visible vers le rapport à Allah.", [
    [1,3,"La victoire et l’entrée en foule dans la religion","Lorsque vient le secours d’Allah et que les gens entrent en groupes dans Sa religion, le Prophète est invité à Le glorifier et à demander pardon.",1,"إِذَا جَآءَ نَصْرُ ٱللَّهِ وَٱلْفَتْحُ"]
  ]],
  111: ["Les mains, les biens, le bois et la corde donnent quatre repères pour retrouver les cinq versets.", [
    [1,5,"Abou Lahab et son épouse porteuse de bois","Ni sa fortune ni ses gains ne lui profitent. Le feu est annoncé à Abou Lahab et son épouse est décrite avec une corde de fibres au cou.",1,"تَبَّتْ يَدَآ أَبِى لَهَبٍۢ وَتَبَّ"]
  ]],
  112: ["Comment les quatre versets présentent-ils Allah ? Retiens l’unicité, le recours à Lui, l’absence de filiation et l’absence d’égal.", [
    [1,4,"Allah est Unique et sans égal","Allah est As-Samad, Celui dont tous dépendent. Il n’engendre pas, n’a pas été engendré et nul ne Lui est comparable.",1,"قُلْ هُوَ ٱللَّهُ أَحَدٌ"]
  ]],
  113: ["Après l’invocation du Seigneur de l’aube, repère le passage du mal en général à trois situations précises.", [
    [1,5,"Le Seigneur de l’aube et les maux dont on cherche refuge","La demande porte sur le mal des créatures, puis sur l’obscurité qui tombe, celles qui soufflent sur les nœuds et l’envieux lorsqu’il envie.",1,"قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ"]
  ]],
  114: ["Trois titres désignent Celui auprès de qui chercher refuge. Les trois derniers versets décrivent le danger des suggestions intérieures.", [
    [1,3,"Le Seigneur, le Souverain et le Dieu des hommes","Le mot « hommes » revient après chaque titre. La demande de protection commence par nommer Celui à qui elle s’adresse.",1,"قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ"],
    [4,6,"Le tentateur qui se dérobe après avoir soufflé le mal","La suggestion atteint les poitrines des hommes. Le dernier verset en indique les deux origines possibles, parmi les djinns et les humains.",4,"مِن شَرِّ ٱلْوَسْوَاسِ ٱلْخَنَّاسِ"]
  ]]
};
const esc = s => String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
// Lecture thématique d’Al-Baqara. Les étapes regroupent les parties existantes.
// Début, titres FR/AR, textes FR/AR, repère et question en français puis en arabe.
const filBaqara=[
  [
    1,
    "Un même Livre, trois réactions humaines",
    "كتاب واحد وثلاثة مواقف",
    "Allah présente le Coran comme un guide et décrit trois catégories de personnes. Les croyants accueillent Son message, les mécréants le rejettent et les hypocrites prétendent croire tout en dissimulant leur refus. Allah invite ensuite tous les hommes à adorer leur Créateur.\nMais comment l’être humain réagit-il lorsqu’il désobéit à Celui qui l’a créé ?",
    "يصف الله القرآن بأنه هدى، ويبيّن اختلاف الناس في تلقّيه. فالمؤمنون يقبلونه، والكافرون يرفضونه، والمنافقون يُظهرون الإيمان ويُخفون الكفر. ثم يدعو الله الناس جميعًا إلى عبادة خالقهم، فماذا يفعل الإنسان إذا عصاه؟",
    "Le Livre",
    "Comment accueillir la guidance ?",
    "الكتاب",
    "كيف نتلقّى الهدى؟"
  ],
  [
    30,
    "Adam et Iblis, deux réactions face à la désobéissance",
    "آدم وإبليس، موقفان بعد المعصية",
    "Allah crée Adam, lui enseigne les noms et ordonne aux anges de se prosterner devant lui. Iblis refuse par orgueil, tandis qu’Adam, après avoir succombé à la tentation, se repent et reçoit le pardon d’Allah. Allah promet de guider les hommes sur terre.\nComment un peuple entier réagira-t-il lorsqu’il recevra cette guidance ?",
    "خلق الله آدم وعلّمه الأسماء وأمر الملائكة بالسجود له. أبى إبليس واستكبر، أمّا آدم فتاب بعد زلّته فتاب الله عليه. ووعد الله البشر بأن يأتيهم منه هدى، فكيف تستجيب أمّة بأكملها لهذا الهدى؟",
    "Adam et Iblis",
    "Que faire après une faute ?",
    "آدم وإبليس",
    "ماذا نفعل بعد الخطأ؟"
  ],
  [
    40,
    "Les Bani Israël, des miracles à la désobéissance",
    "بنو إسرائيل، من الآيات إلى العصيان",
    "Allah rappelle aux Bani Israël comment Il les a délivrés de Fir‘awn, a ouvert la mer devant eux et leur a accordé la manne et les cailles. Pourtant, certains adorent le veau, se lassent de la nourriture reçue et multiplient les questions lorsque Moussa leur demande de sacrifier une vache. Leur réponse au verset 93 résume cette contradiction entre la connaissance et l’obéissance.\nÀ présent, quel homme donnera l’exemple d’un engagement pleinement respecté ?",
    "يذكّر الله بني إسرائيل بنجاتهم من فرعون وفرق البحر لهم وإنزال المنّ والسلوى عليهم. ومع ذلك عبد بعضهم العجل، وضاقوا بطعام واحد، وأكثروا من الأسئلة عندما أمرهم موسى بذبح بقرة. ويكشف جوابهم في الآية ٩٣ الفارق بين السماع والطاعة، فمن يقدّم مثالًا على الوفاء بالعهد؟",
    "Les Bani Israël",
    "Les miracles suffisent-ils pour obéir ?",
    "بنو إسرائيل",
    "هل تكفي رؤية المعجزات للطاعة؟"
  ],
  [
    124,
    "Ibrahim accomplit les épreuves et élève la Kaaba avec Ismaïl",
    "إبراهيم يُتمّ ما ابتُلي به ويرفع قواعد البيت مع إسماعيل",
    "Allah éprouve Ibrahim par plusieurs commandements qu’il accomplit entièrement, puis fait de lui un guide pour les hommes. Avec son fils Ismaïl, il élève les fondations de la Kaaba et demande à Allah de faire de leur descendance une communauté qui Lui soit soumise, et de lui envoyer un messager. Cette Maison qu’ils viennent d’élever va devenir la direction de la prière des musulmans.",
    "ابتلى الله إبراهيم بكلمات فأتمّهنّ، فجعله للناس إمامًا. ورفع مع ابنه إسماعيل قواعد الكعبة، ودعوا الله أن يجعل من ذريتهما أمّة مسلمة له وأن يبعث فيها رسولًا. وسيصبح هذا البيت قبلة المسلمين.",
    "Ibrahim",
    "Comment tenir son engagement ?",
    "إبراهيم",
    "كيف نفي بالعهد؟"
  ],
  [
    142,
    "Le changement de Qibla, la communauté mise à l’épreuve",
    "تحويل القبلة، اختبار للأمّة",
    "Allah ordonne au Prophète Muhammad et aux croyants de se tourner désormais vers la Mosquée sacrée de La Mecque pour prier. Ce changement suscite des objections et révèle ceux qui suivent véritablement le Messager. Allah confie à cette communauté la responsabilité d’être témoin auprès des hommes.\nMais suffit-il de prier dans la bonne direction pour être pieux ?",
    "يأمر الله النبي محمدًا والمؤمنين بالتوجّه في الصلاة نحو المسجد الحرام بمكة. ويثير تحويل القبلة اعتراضات ويُظهر من يتّبع الرسول، ويكلّف الله هذه الأمّة بالشهادة على الناس. فهل يكفي التوجّه إلى القبلة لتحقيق البرّ؟",
    "La Qibla",
    "Suivra-t-on le Messager ?",
    "القبلة",
    "هل نتّبع الرسول؟"
  ],
  [
    153,
    "La véritable piété, de la prière à la vie quotidienne",
    "البرّ، من الصلاة إلى الحياة اليومية",
    "Allah invite les croyants à chercher secours dans la patience et la prière lorsqu’ils traversent la peur, la faim et les pertes. Le verset 177 explique que la véritable piété dépasse l’orientation du visage dans la prière. Elle se manifeste dans la foi, la générosité, la fidélité aux engagements et la patience.\nLes prescriptions concernant le jeûne, le pèlerinage, le mariage, le divorce et les droits familiaux montrent ensuite comment vivre cette piété au quotidien.",
    "يدعو الله المؤمنين إلى الاستعانة بالصبر والصلاة عند الخوف والجوع ونقص الأموال والأنفس والثمرات. وتبيّن الآية ١٧٧ أن البرّ يتجاوز توجيه الوجه إلى الإيمان والبذل والوفاء بالعهد والصبر. ثم تأتي أحكام الصيام والحج والزواج والطلاق وحقوق الأسرة لتبيّن كيف نعيش هذا البرّ كل يوم.",
    "Les prescriptions",
    "Comment vivre sa foi ?",
    "الأحكام",
    "كيف نعيش إيماننا؟"
  ],
  [
    243,
    "Talout, Jalout et Daoud, de la peur de mourir à la peur de manquer",
    "طالوت وجالوت وداود، من الخوف من الموت إلى الخوف من الفقر",
    "En chemin vers l’armée de Jalout, Talout annonce à ses soldats qu’Allah les éprouvera à une rivière. Seuls quelques-uns respectent la consigne de ne pas boire plus d’une poignée d’eau, mais leur troupe remporte la victoire par la grâce d’Allah et Daoud tue Jalout.\nLe verset du Trône, puis les récits de résurrection, rappellent qu’Allah détient le pouvoir sur la vie et la mort.\nLa confiance en Allah est ensuite éprouvée dans un autre domaine, celui de l’argent. Saura-t-on donner malgré la peur de la pauvreté, renoncer à l’usure et respecter les droits de chacun dans les dettes ?",
    "في الطريق إلى مواجهة جالوت، أخبر طالوت جنوده أن الله سيبتليهم بنهر، فلم يلتزم بالأمر إلا قليل منهم، وأُذن لهم بغرفة باليد. وانتصروا بإذن الله وقتل داود جالوت.\nثم تذكّر آية الكرسي ومشاهد البعث بقدرة الله على الحياة والموت.\nويأتي امتحان الثقة بالله في المال، فهل ننفق مع الخوف من الفقر ونترك الربا ونحفظ الحقوق في الديون؟",
    "Talout et l’argent",
    "Comment faire confiance à Allah ?",
    "طالوت والمال",
    "كيف نثق بالله؟"
  ],
  [
    284,
    "Les croyants donnent leur réponse — Nous avons entendu et obéi",
    "جواب المؤمنين «سمعنا وأطعنا»",
    "Allah rappelle qu’Il connaît ce que les hommes manifestent et ce qu’ils gardent au fond d’eux-mêmes. Le Messager et les croyants affirment leur foi et prononcent les paroles qui répondent à celles du verset 93.\nConscients de leurs faiblesses, ils demandent à Allah de leur pardonner leurs erreurs et leurs oublis, de leur accorder Sa miséricorde et de les soutenir.",
    "يذكّر الله بأنه يعلم ما يُظهره الناس وما يخفونه في نفوسهم. ويُعلن الرسول والمؤمنون إيمانهم ويأتي جوابهم مقابل ما ورد في الآية ٩٣.\nويسألون الله ألّا يؤاخذهم إن نسوا أو أخطؤوا وأن يغفر لهم ويرحمهم وينصرهم.",
    "L’invocation finale",
    "Quelle réponse donner à Allah ?",
    "الدعاء الختامي",
    "بماذا نجيب الله؟"
  ]
];
// Parcours francophone d’Al-Baqara, aligné sur les 24 passages de Découverte.
const passagesBaqara=[
  [1,"Un même Livre, trois façons de l’accueillir","Le Livre se présente comme un <b>guide</b>. Certains lui font confiance et partagent leurs biens. D’autres le rejettent. D’autres encore se disent croyants tout en cherchant à tromper.","Le feu qui s’éteint et les éclairs de l’orage illustrent leur hésitation. À chaque éclair, ils avancent. Dès que l’obscurité revient, ils s’arrêtent. Leur engagement dépend de ce qu’ils voient sur le moment."],
  [21,"Pourquoi adorer Allah seul ?","Après ces trois réactions, l’appel s’adresse à <b>tous les humains</b>. Celui qui vous a créés fait aussi tomber la pluie qui vous nourrit. Lui seul mérite donc votre adoration.","Même un moustique peut servir d’exemple. Les uns cherchent à comprendre le signe. Les autres méprisent l’exemple et passent à côté de ce qu’il révèle."],
  [30,"Adam apprend à revenir après sa faute","L’appel à tous les humains prend un visage, celui d’<b>Adam</b>. Allah lui enseigne les noms. Quand Allah ordonne aux anges de se prosterner devant Adam, Iblis refuse par orgueil.","Adam et son épouse s’approchent de l’arbre interdit. Adam reçoit alors des paroles de son Seigneur, qui accueille son repentir. Sur terre, les humains auront encore un guide à suivre."],
  [40,"Les enfants d’Israël, de la délivrance à la nostalgie","Après avoir promis à Adam une guidée pour les humains, Allah s’adresse à un peuple qui l’a reçue. Allah rappelle aux <b>enfants d’Israël</b> qu’Il les a délivrés de Pharaon et a ouvert la mer devant eux.","Pourtant, en l’absence de Moussa, ils adorent le veau. Plus tard, lassés de la manne et des cailles, ils réclament leurs aliments familiers. Le désir de retrouver leurs habitudes leur fait oublier les bienfaits reçus."],
  [62,"La vache de Moussa et les cœurs endurcis","Après le rappel des bienfaits, la sourate relie la foi aux actes. Quand <b>Moussa</b> demande à son peuple de sacrifier une vache, les questions sur son âge, sa couleur et son travail retardent l’obéissance.","Un meurtre divisait le peuple. Allah ordonne de frapper le mort avec une partie de la vache sacrifiée et montre ainsi qu’Il rend la vie.","Pourtant, des cœurs deviennent plus durs que la pierre. Même la roche se fend et laisse jaillir l’eau. Eux restent insensibles au signe."],
  [75,"Entendre un engagement et le refuser","Comment un cœur se ferme-t-il ? Certains comprennent la parole reçue, puis la déforment. D’autres respectent une partie de leur engagement tout en expulsant des gens qu’ils devaient protéger.","Au rappel de l’alliance, le verset 93 rapporte la réponse de ceux qui refusent d’obéir.","<bdi lang=\"ar\" dir=\"rtl\">سَمِعْنَا وَعَصَيْنَا</bdi><br><b>Nous avons entendu et désobéi.</b>","L’image du veau dont leurs cœurs se sont imprégnés montre combien ils restaient attachés à ce qu’ils avaient adoré."],
  [104,"Qui peut prétendre au Paradis ?","Après le refus d’une partie de l’alliance, la sourate examine une autre certitude. Des gens affirment que seuls les membres de leur communauté entreront au Paradis.","Le verset 112 donne le critère. Celui qui <b>se tourne sincèrement vers Allah et fait le bien</b> aura sa récompense. Ibrahim va montrer ce que cette attitude signifie."],
  [124,"Ibrahim et Ismaïl bâtissent la Maison","<b>Ibrahim</b> accomplit les épreuves confiées par Allah. Quand il demande si ses descendants auront aussi le rôle de guides, Allah précise que Son alliance ne s’étend pas aux injustes.","Avec <b>Ismaïl</b>, il élève les fondations de la Kaaba et demande à Allah d’accepter leur œuvre. La Maison qu’ils bâtissent va devenir la direction commune de la prière."],
  [142,"La Qibla change, l’engagement devient visible","La Maison d’Ibrahim entre maintenant dans le quotidien des croyants. Allah demande au Prophète de se tourner vers la Mosquée sacrée de La Mecque. Les croyants doivent s’y orienter où qu’ils soient.","Ce changement révèle qui suit le Messager. Allah rassure aussi les croyants sur la valeur de leurs prières passées. Désormais, la sourate montre <b>comment suivre cette direction dans ses actes</b>."],
  [153,"Quand la perte met la confiance à l’épreuve","Changer de direction demande de faire confiance. Cette confiance devient plus difficile quand on perd un proche, une récolte ou ses biens. Allah invite alors à chercher appui dans <b>la patience et la prière</b>.","Dire que nous appartenons à Allah et retournons à Lui donne un horizon à la perte. Puis la sourate invite à regarder la pluie, les vents et la vie qui renaît comme autant de signes."],
  [168,"Même à table, il faut choisir qui suivre","Après les signes visibles dans la création, voici une question quotidienne. Sur quoi se fonder pour choisir sa nourriture ? Allah permet ce qui est licite et bon, puis précise les interdits et le cas de nécessité.","Dire que ses ancêtres faisaient ainsi ne suffit pas. Suivre les <b>pas de Satan</b>, c’est se laisser entraîner, décision après décision, jusqu’à attribuer à Allah ce qu’on ignore."],
  [177,"La bonté se voit dans ce que l’on donne","Après les règles alimentaires, le verset 177 revient à la Qibla. Se tourner vers l’est ou l’ouest ne résume pas le bien. La foi se voit quand on <b>donne un bien auquel on tient</b> et qu’on tient parole.","Cette exigence de justice touche aussi les situations difficiles. Après un meurtre, le texte encadre la sanction et prévoit le pardon. À l’approche de la mort, il rappelle les responsabilités envers les proches."],
  [183,"Le jeûne apprend à respecter les limites","Après les droits des autres, le jeûne apprend à maîtriser ses propres désirs. Le Ramadan rappelle le don du Coran comme guide. Au milieu des règles, Allah assure qu’Il est proche et répond à celui qui L’invoque.","Les fils blanc et noir figurent la lumière de l’aube qui se distingue de la nuit. Les époux sont un <b>vêtement</b> l’un pour l’autre. Chacun offre à l’autre intimité et protection.","Savoir s’abstenir de nourriture prépare à une autre retenue. Le passage se termine en interdisant de prendre injustement les biens d’autrui."],
  [189,"Des limites à respecter même dans le conflit","Après l’heure du jeûne, les croissants de lune donnent des repères pour les dates et le pèlerinage. Entrer dans une maison par l’arrière ne rend personne plus pieux. Ce qui compte, c’est la conscience d’Allah.","Cette vigilance s’applique même face à ceux qui combattent les croyants. <b>Ne pas dépasser les limites</b> reste une obligation, y compris lorsque l’accès au sanctuaire est en jeu."],
  [196,"Le pèlerinage transforme aussi la parole","Après avoir évoqué l’accès au sanctuaire, la sourate explique comment accomplir le pèlerinage et que faire en cas d’empêchement. Le pèlerin doit aussi renoncer aux disputes.","La meilleure <b>provision</b> est la conscience d’Allah. Les vivres soutiennent le corps pendant le trajet. Cette vigilance guide la conduite du pèlerin, même au milieu de la foule."],
  [204,"Les actes révèlent ce que valent les paroles","Après les prières des pèlerins, la sourate présente un homme dont les paroles séduisent. Une fois parti, il détruit les cultures et le bétail. Un autre engage sa vie pour plaire à Allah.","Les épreuves font apparaître cette différence. Quand les croyants demandent quoi dépenser, la réponse commence par <b>ceux qui ont besoin d’eux</b>, en premier lieu leurs parents et leurs proches."],
  [219,"Dans la famille, protéger celui qui risque de subir le tort","Les questions continuent. Le vin et les jeux de hasard ont des avantages, mais leur tort est plus grand. Pour les orphelins, le critère est clair. Toute décision doit servir <b>leur intérêt</b>.","Cette même attention guide la vie conjugale. Un serment ne doit pas empêcher de faire le bien. Si un mari jure de s’éloigner de son épouse, le texte fixe un délai de quatre mois.","En cas de divorce, reprendre son épouse pour lui nuire est interdit. Même séparés, les parents doivent se concerter pour le sevrage de leur enfant."],
  [243,"À la rivière, l’armée de Talout se réduit","Après la famille, c’est tout un peuple qui est éprouvé. Des enfants d’Israël réclament un roi. Pourtant, quand Allah désigne <b>Talout</b>, ils contestent son autorité parce qu’il a peu de biens.","À la rivière, Talout permet tout au plus une poignée d’eau. La plupart boivent au-delà de cette limite. Face à <b>Jalout</b>, certains se découragent. D’autres rappellent qu’un petit groupe peut vaincre avec la permission d’Allah.","Ils demandent à Allah de leur donner patience et fermeté. Ils remportent la victoire par Sa permission, et <b>Daoud</b> tue Jalout."],
  [253,"Qui détient vraiment le pouvoir ?","Après la victoire de Daoud et le rappel des messagers, le <b>verset du Trône</b> présente Celui dont tous dépendent. Allah maintient les cieux et la terre sans fatigue. Même le sommeil ne Le saisit pas.","La foi ne s’impose pas par la contrainte. L’image de l’anse solide évoque une prise qui ne cède pas. Celui qui rejette les fausses divinités et croit en Allah peut s’y tenir."],
  [258,"Ibrahim veut comprendre comment la vie revient","Après avoir affirmé qu’Allah donne la vie, la sourate rapporte un débat. Un souverain prétend faire de même. <b>Ibrahim</b> lui demande alors de faire lever le soleil à l’ouest. Le souverain reste sans réponse.","Un homme qui s’interroge devant une cité en ruine est ramené à la vie après cent ans. Ibrahim, lui, croit déjà. Il demande à voir comment Allah ressuscite les morts pour apaiser son cœur.","Allah lui fait placer des parties de quatre oiseaux sur différentes montagnes. Lorsqu’il les appelle, ils reviennent à lui."],
  [261,"Un grain peut donner sept cents grains","Après les signes de la résurrection, la sourate montre ce qu’un don peut devenir auprès d’Allah. <b>Un grain donne sept épis de cent grains chacun.</b> La récompense peut dépasser de loin ce qu’on a donné.","Un reproche peut tout gâcher. La pluie emporte la fine terre sur une roche lisse, alors qu’elle fait fructifier un jardin. Ces images opposent le don fait pour être vu au don sincère."],
  [275,"Quand celui qui doit de l’argent est en difficulté","Le don soulage celui qui manque de ressources. Le passage sur le <b>ribâ</b> envisage le mouvement inverse. Le créancier exige davantage que le capital prêté. Allah distingue cette pratique interdite du commerce permis.","Si le débiteur traverse une difficulté, il faut lui accorder du temps. Renoncer à tout ou partie de la dette par générosité est encore meilleur."],
  [282,"Écrire une dette protège les deux personnes","Accorder un délai suppose de savoir ce qui était convenu. Pour une dette à échéance, la sourate demande de <b>mettre l’accord par écrit</b>. Celui qui doit l’argent dicte fidèlement ce qu’il doit.","Le scribe écrit avec justice et les témoins préservent les droits de chacun. Si personne ne voit une tromperie, Allah, Lui, sait ce que chacun garde en son cœur."],
  [284,"Cette fois, entendre conduit à obéir","Du témoignage que l’on pourrait cacher, la sourate passe à tout ce qu’Allah connaît de nous. Au verset 285, le Messager et les croyants affirment leur foi en tous les messagers.","<bdi lang=\"ar\" dir=\"rtl\">سَمِعْنَا وَأَطَعْنَا</bdi><br><b>Nous avons entendu et obéi.</b>","Au verset 93, ceux qui refusaient l’alliance disaient avoir entendu et désobéi. Le même verbe ouvre les deux réponses. <b>Ce qui change, c’est la suite donnée à la parole entendue.</b>","Comme Adam après sa faute, les croyants demandent pardon. Allah ne charge aucune âme au-delà de sa capacité. La sourate s’achève sur une demande de miséricorde et de secours."]
 ];
function parcoursBaqara(range){
 const passages=passagesBaqara;
 const v=Number(lecture.verset?.(2))||0;
 const lire=n=>'<button type="button" class="fa-review" data-fa-read="'+n+'">Lire à partir du verset '+n+'</button>';
 const carte=(rubrique,titre,blocs,n)=>'<details><summary><small>'+rubrique+'</small>'+titre+'</summary><ul style="padding-inline-start:1.15em;list-style:disc">'+blocs.map(b=>'<li style="margin-block:.65em">'+b+'</li>').join('')+'</ul>'+(n?lire(n):'')+(n===284?lire(285):'')+'</details>';
 const debut=carte("L’idée centrale","De l’écoute aux actes",[
  "Dans Al-Baqara, <b>écouter Allah</b> prend tout son sens quand on Lui obéit dans la prière, dans la façon de traiter ses proches et jusque dans le règlement d’une dette.",
  "<b>Le contexte</b> · À Médine, les croyants priaient vers Jérusalem. Quand Allah leur demande de se tourner vers la Kaaba, ils s’inquiètent pour ceux qui sont morts avant ce changement.",
  "Allah les rassure. Les prières accomplies dans la première direction gardent leur valeur. <br><small>Versets 143–144 · Al-Bukhârî, hadith 40</small>"
 ],143);
 const fil=passages.map(([a,titre,...blocs],i)=>{
  const b=(passages[i+1]?.[0]||287)-1;
  const etape=filBaqara.filter(([debut])=>debut<=a).length;
  return carte("Fil conducteur · Étape "+etape+"/8 · "+range([a,b])+(v>=a&&v<=b?" · Ta lecture au verset "+v:""),titre,blocs,a);
 }).join("");
 const mot=(ar,racine,sens)=>'<bdi dir="rtl" lang="ar">'+ar+'</bdi> · Racine <bdi dir="rtl" lang="ar">'+racine+'</bdi><br>'+sens;
 return '<div lang="fr" dir="ltr">'+debut+fil+
 carte("Mots-clés · 1/2","Du guide à l’engagement",[
  mot("هُدًى","ه د ي","<b>Guide</b> (v. 2). Le mot évoque une direction à suivre. Dès les versets suivants, cette orientation se traduit par la prière et le partage."),
  mot("مِيثَاق","و ث ق","<b>Engagement solennel</b> (v. 93). La racine évoque la solidité d’un lien. La parole donnée oblige celui qui l’a entendue.")
 ],93)+
 carte("Mots-clés · 2/2","Trois manières d’agir",[
  mot("الصَّبْر","ص ب ر","<b>Patience</b> (v. 153). Ici, patienter, c’est tenir bon dans l’épreuve en continuant à agir et à prier."),
  mot("الْبِرّ","ب ر ر","<b>Bonté</b> (v. 177). Ce mot réunit la foi, la générosité, la fidélité à ses engagements et la fermeté dans l’épreuve."),
  mot("تَتَّقُونَ","و ق ي","<b>Vous prémunir</b> (v. 183). La racine évoque la protection. Le jeûne exerce à se garder de ce qui déplaît à Allah, même quand personne ne regarde.")
 ],177)+
 carte("L’enseignement concret · Versets 280–282","Quand un proche tarde à te rembourser",[
  "Avant de réclamer ton argent, demande-lui en privé ce qui se passe. S’il traverse une difficulté, <b>accorde-lui du temps</b>.",
  "Convenez ensemble d’une échéance réaliste et notez-la. Tu protèges ainsi vos droits sans humilier ton proche.",
  "Voilà une manière de vivre les mots <b>« Nous avons entendu et obéi »</b>."
 ],280)+'</div>';
}
function comprendreBaqara(ar,range){
 if(!ar)return parcoursBaqara(range);
 const v=Number(lecture.verset?.(2))||0;
 const tr=(fr,arabic)=>ar?arabic:fr;
 const lien=(num,txt)=>`<button type="button" class="fa-review" data-fa-read="${num}">${txt}</button>`;
 const etapes=filBaqara.map(([a,fr,t,texte,arabe],i)=>{
  const b=(filBaqara[i+1]?.[0]||287)-1, ici=v>=a&&v<=b;
  return `<details${ici||(!v&&!i)?" open":""}><summary><small>${range([a,b])}${ici?tr(" · Ta lecture au verset "," · موضع قراءتك في الآية ")+v:""}</small>${ar?t:fr}</summary>${(ar?arabe:texte).split("\n").map((p,j)=>(a===284&&j===1?'<strong><bdi lang="ar">سَمِعْنَا وَأَطَعْنَا</bdi>'+tr('<br>Nous avons entendu et obéi.','')+'</strong>':'')+'<p>'+esc(p)+'</p>').join("")}${lien(a,tr("Lire à partir du verset ","اقرأ من الآية ")+a)}${i===5?'<p>'+tr("Ce verset relie le changement de Qibla aux nombreuses prescriptions qui suivent.","تربط هذه الآية بين تحويل القبلة والأحكام التي تليه.")+'</p>'+lien(177,tr("Verset charnière à retenir — 2:177","اقرأ آية البرّ ١٧٧")):""}</details>`;
 }).join("");
 return `<strong>${tr("Le fil conducteur d’Al-Baqara","الخيط الناظم لسورة البقرة")}</strong>
 <strong>${tr("Comment passer de la parole entendue à la foi vécue ?","كيف ننتقل من سماع كلام الله إلى العمل به؟")}</strong>
 <p>${tr("Al-Baqara commence par présenter le Coran comme un guide. Mais que font les hommes lorsqu’Allah leur montre le chemin ?","تبدأ سورة البقرة بوصف القرآن بأنه هدى. فماذا يفعل الناس حين يدلّهم الله على الطريق؟")}</p>
 <p>${tr("À travers Adam, les Bani Israël et Ibrahim, Allah nous montre différentes manières de répondre à Sa parole. Certains se repentent après leur faute, d’autres désobéissent malgré les miracles dont ils ont été témoins, tandis qu’Ibrahim accomplit les épreuves que son Seigneur lui impose.","تُظهر قصص آدم وبني إسرائيل وإبراهيم كيف يختلف الناس في الاستجابة لكلام الله. فمنهم من يتوب بعد خطئه، ومنهم من يعصي رغم ما رأى من الآيات، أمّا إبراهيم فأتمّ ما ابتلاه به ربّه.")}</p>
 <p>${tr("Le changement de direction de la prière vers la Kaaba marque le tournant de la sourate. La communauté musulmane est désormais appelée à montrer, à son tour, comment elle répond à la guidance d’Allah.","يمثّل تحويل القبلة نحو الكعبة نقطة تحوّل في السورة. وجاء دور أمّة الإسلام لتُظهر كيف تستجيب لهدى الله.")}</p>
 <p>${tr("Le jeûne, le pèlerinage, le mariage, le divorce, les dépenses et les dettes deviennent autant d’occasions de traduire la foi en actes.","وفي الصيام والحج والزواج والطلاق والإنفاق والديون يتجلّى الإيمان في العمل.")}</p>
 <p>${tr("La sourate se termine sur la réponse que les croyants donnent à cette invitation.","وتُختَم السورة بجواب المؤمنين عن هذه الدعوة.")}</p>
 <div class="fa-key"><strong>${tr("Deux réponses à mettre en regard","قارن بين الجوابين")}</strong>${lien(93,'<bdi>2:93</bdi> · <bdi lang="ar">سَمِعْنَا وَعَصَيْنَا</bdi>'+tr("<br>Nous avons entendu et <b>désobéi</b>.",""))}${lien(285,'<bdi>2:285</bdi> · <bdi lang="ar">سَمِعْنَا وَأَطَعْنَا</bdi>'+tr("<br>Nous avons entendu et <b>obéi</b>.",""))}<p>${tr("Le même verbe, <bdi lang='ar'>سَمِعْنَا</bdi> — Nous avons entendu, ouvre les deux réponses. Toute la différence réside dans ce qui suit.","يبدأ الجوابان بالكلمة نفسها «سمعنا»، والفرق في ما يأتي بعدها.")}</p></div>
 <small>${tr("Une lecture possible en huit étapes. Touche un titre pour voir le lien avec la suite.","قراءة مقترحة في ثماني مراحل. اضغط على العنوان لتتبّع الصلة بين المقاطع.")}</small>${etapes}`;
}
// Étapes de lecture proposées. Chaque ligne contient le premier verset,
// le titre et la transition en français puis en arabe. Al-Baqara a sa propre fiche.
const filsConducteurs = {
 1: [
  [1,"Qui est Celui que nous invoquons ?","La louange rappelle la miséricorde d’Allah et le Jour de la rétribution. Après avoir parlé de Lui, écoute comment nous nous adressons à Lui.","من ندعو؟","نثني على الله ونذكر رحمته وملك يوم الدين، ثم ننتقل من الحديث عنه إلى خطابه."],
  [5,"Deux fois « Toi seul »","Le mot إِيَّاكَ relie l’adoration à la demande d’aide. Quelle aide allons-nous demander en premier ?","لماذا تكررت «إياك»؟","نخصّه بالعبادة ونستعين به وحده. فما أول ما نطلبه؟"],
  [6,"La première demande est la guidée","Nous demandons le droit chemin. Le dernier verset précise ce chemin par l’exemple de ceux qu’Allah a comblés et par les voies à éviter.","طلب الهداية","نطلب الصراط المستقيم، ثم نعرفه بسبيل المنعم عليهم ونعرف ما نجتنبه بذكر المغضوب عليهم والضالين."]
 ],
 3: [
  [1,"Devant le Livre, certains cherchent la discorde et d’autres prient","Devant les passages du Livre dont le sens prête à discussion, certains cherchent à semer la discorde. Ceux qui sont enracinés dans la connaissance demandent plutôt à Allah de préserver leurs cœurs. Le récit de Zakariya montre ensuite comment cette confiance nourrit l’espoir, même à un âge où avoir un enfant paraît impossible.","بين ابتغاء الفتنة ودعاء الثبات","يتتبّع بعض الناس المتشابه من الكتاب طلبًا للفتنة، أمّا الراسخون في العلم فيسألون الله الثبات. ثم نرى كيف يبعث هذا اليقين الأمل في قلب زكريا حين يدعو بالولد على كبره.","Le cœur et le Livre","Que demander à Allah quand on craint de s’égarer ?","القلب والكتاب","بم ندعو الله إذا خشينا الزيغ؟"],
  [33,"Zakariya reçoit l’annonce de Yahya, puis Maryam celle d’Issa","Chaque fois que Zakariya entre auprès de Maryam, il trouve chez elle de quoi se nourrir. Là, il demande un enfant à Allah et reçoit l’annonce de Yahya malgré son grand âge. À Maryam, qui n’a connu aucun homme, les anges annoncent Issa, dont la création est ensuite rapprochée de celle d’Adam.","بشارة زكريا بيحيى ومريم بعيسى","كلما دخل زكريا على مريم وجد عندها رزقًا. هنالك دعا ربّه أن يهب له ذرية فبشّرته الملائكة بيحيى على كبره. وبُشّرت مريم بعيسى ولم يمسسها بشر، ثم ضرب الله لخلقه مثل آدم.","Yahya et Issa","Quelle découverte pousse Zakariya à prier ?","يحيى وعيسى","ماذا وجد زكريا عند مريم قبل دعائه؟"],
  [64,"Ibrahim et l’appel à ne pas se diviser","Alors que les gens du Livre discutent de l’appartenance d’Ibrahim, la sourate rappelle qu’il a vécu avant la Torah et l’Évangile. Les croyants sont à leur tour invités à se souvenir qu’Allah a fait d’anciens ennemis des frères. Cette fraternité va être éprouvée.","إبراهيم والدعوة إلى عدم التفرّق","يجادل أهل الكتاب في إبراهيم، فتذكّرهم السورة أن التوراة والإنجيل أُنزلا من بعده. ثم تذكّر المؤمنين كيف ألّف الله بين قلوبهم فأصبحوا إخوانًا بعد عداوة. وسيُختبر هذا التآخي.","La fraternité","Qui a réuni ceux qui étaient ennemis ?","الأخوّة","من ألّف بين قلوب الأعداء؟"],
  [121,"De Badr au jour où les deux troupes se rencontrèrent, quand la victoire échappe aux croyants","Allah rappelle le secours accordé à Badr alors que les croyants étaient peu nombreux. Le jour où les deux troupes se rencontrèrent, après un premier succès, certains se disputent et désobéissent en voyant ce qu’ils convoitaient. Après le revers, Allah demande au Prophète de leur pardonner et de continuer à les consulter.","من بدر إلى يوم التقى الجمعان، حين تبدّل النصر","يذكّر الله المؤمنين بنصره في بدر وهم أذلّة. ويوم التقى الجمعان تنازعوا وعصوا بعدما أراهم ما يحبّون. وبعد العثرة أمر الله نبيّه أن يعفو عنهم ويشاورهم في الأمر.","Badr et l’épreuve","Comment le Prophète doit-il traiter ceux qui ont failli ?","بدر والابتلاء","كيف أُمر النبي أن يعامل من أخطأ؟"],
  [176,"Après le revers, les croyants lèvent les yeux vers le ciel","Le succès apparent de ceux qui rejettent la foi pourrait décourager les croyants. En contemplant les cieux et la terre, ils se souviennent que rien de cela n’a été créé en vain et demandent pardon. Leur Seigneur leur répond qu’Il ne laissera perdre l’œuvre d’aucun d’entre eux, homme ou femme.","بعد الشدّة، تفكّر ودعاء","قد يحزن المؤمن لرؤية الذين يسارعون في الكفر وما ينالونه في الدنيا. ويتفكّر أولو الألباب في خلق السماوات والأرض فيدركون أن الله لم يخلق هذا باطلًا ويستغفرونه. فيجيبهم أنه لا يضيع عمل عامل منهم من ذكر أو أنثى.","La prière finale","Que promet Allah à ceux qui ont persévéré ?","دعاء الختام","بم أجاب الله دعاءهم؟"]
 ],
 4: [
  [1,"L’orphelin, la femme et les biens de la famille","La sourate rappelle que tous les êtres humains ont une origine commune. Dans la famille, cette parenté oblige celui qui gère le bien d’un orphelin à le protéger puis à le lui rendre lorsqu’il atteint l’âge du mariage et fait preuve de discernement. La même protection des droits s’étend à l’héritage, dont les femmes comme les hommes reçoivent une part.","اليتيم والمرأة ومال الأسرة","تذكّر السورة الناس بأنهم خُلقوا من نفس واحدة. ومن حقّ اليتيم على وليّه أن يحفظ ماله ثم يدفعه إليه إذا بلغ النكاح وظهر رشده. ومن حفظ الحقوق أن يكون للنساء وللرجال نصيب من الميراث.","L’orphelin","À quel moment lui rendre ses biens ?","اليتيم","متى نردّ إليه ماله؟"],
  [29,"Du désaccord entre époux au jugement entre les gens","Lorsque les époux risquent de se séparer, un arbitre de chaque famille peut intervenir pour les réconcilier. La sourate élargit ensuite le regard aux voisins, aux voyageurs et aux personnes dans le besoin. Le verset 58 confie à tous une même responsabilité, celle de rendre les dépôts et de juger avec justice.","من الشقاق بين الزوجين إلى الحكم بين الناس","عند الخوف من الشقاق يُبعث حكم من أهل الزوج وحكم من أهل الزوجة للإصلاح. ويتّسع الحديث ليشمل الجار وابن السبيل والمسكين. ثم تأمر الآية ٥٨ بأداء الأمانات إلى أهلها والحكم بين الناس بالعدل.","Les deux arbitres","Qui peut aider les époux à se réconcilier ?","الحكمان","من يعين الزوجين على الإصلاح؟"],
  [71,"Quand les opprimés demandent à sortir de leur cité","Des hommes, des femmes et des enfants appellent Allah au secours dans une cité dont les habitants les oppriment. La sourate interpelle ceux qui peuvent les défendre et met en garde contre les jugements précipités en temps de danger. Même dans la peur, les croyants gardent un lien avec Allah par la prière.","دعاء المستضعفين للخروج من قريتهم","يدعو رجال ونساء وولدان ربّهم أن يخرجهم من القرية الظالم أهلها. وتخاطب السورة من يستطيع نصرتهم وتحذّر من التسرّع في الحكم على الناس وقت الخطر. وحتى في الخوف تبقى الصلاة صلة بالله.","L’appel des opprimés","Qui risque d’être oublié quand chacun craint pour soi ?","المستضعفون","من قد ننسى حين نخاف على أنفسنا؟"],
  [105,"Défendre un proche ou témoigner contre lui ?","Des personnes veulent faire défendre celui qui a trahi la confiance d’autrui. Allah avertit le Prophète de ne pas plaider en faveur des traîtres. Au verset 135, chaque croyant est appelé à témoigner avec justice, même contre lui-même, ses parents ou ses proches.","الدفاع عن القريب أم الشهادة عليه؟","يحاول فريق أن يدافع عن الخائن، فينهى الله نبيّه عن الخصومة للخائنين. وفي الآية ١٣٥ يُؤمر المؤمنون بالشهادة بالحق ولو على أنفسهم أو الوالدين والأقربين.","Le témoignage","Dirais-je la vérité si elle accusait un proche ?","الشهادة","هل أشهد بالحقّ على قريب؟"],
  [153,"Les messagers, Issa et la dernière question d’héritage","Après avoir évoqué les signes demandés à Moussa, la sourate rappelle la mission des messagers et présente Issa, fils de Maryam, comme messager d’Allah. Le dernier verset ramène le lecteur à la responsabilité familiale du début. Dans le cas d’une succession sans parent ni enfant, il précise les parts des frères et sœurs pour que personne ne soit lésé.","الرسل وعيسى والعودة إلى الميراث","بعد ذكر الآيات التي طُلبت من موسى تبيّن السورة مهمّة الرسل وتذكّر بأنّ عيسى ابن مريم رسول الله. ثم تعود بنا الآية الأخيرة إلى حقوق الأسرة في المطلع فتبيّن نصيب الإخوة والأخوات في ميراث الكلالة.","Le retour à l’héritage","Quel sujet relie le premier passage au dernier verset ?","العودة إلى الميراث","ما الذي يربط مطلع السورة بآخر آية؟"]
 ],
 5: [
  [1,"Tenir parole à table, dans la prière et devant un adversaire","La sourate commence par demander aux croyants de tenir leurs engagements. Elle montre ce que cela signifie dans les gestes familiers, en choisissant sa nourriture ou en se préparant à la prière. Au verset 8, l’épreuve devient plus difficile encore, car il faut rendre justice même à quelqu’un que l’on déteste.","الوفاء في الطعام والصلاة ومع الخصم","تبدأ السورة بالأمر بالوفاء بالعقود، وتبيّن أثر الطاعة في اختيار الطعام والطهارة للصلاة. وفي الآية الثامنة يشتدّ الاختبار، إذ علينا أن نعدل حتى مع من نبغض.","La parole donnée","Envers qui la justice risque-t-elle de nous coûter ?","الوفاء","مع من يصعب علينا العدل؟"],
  [12,"Moussa appelle son peuple à entrer en Terre sainte","Chez le peuple de Moussa, c’est la peur qui met la fidélité à l’épreuve. Deux hommes encouragent les leurs à entrer en Terre sainte en s’en remettant à Allah, mais le peuple refuse et se voit condamné à quarante ans d’errance. Avec les deux fils d’Adam, la sourate montre ensuite comment une autre passion, la jalousie, peut conduire un frère à tuer l’autre.","موسى يدعو قومه إلى دخول الأرض المقدّسة","وعند قوم موسى كان الخوف امتحانًا للوفاء. حثّهم رجلان على دخول الأرض المقدّسة والتوكّل على الله، لكنّهم رفضوا فكُتب عليهم التيه أربعين سنة. ثم تبيّن قصّة ابني آدم كيف حمل الحسد أحدهما على قتل أخيه.","Le refus devant Moussa","Pourquoi le peuple refuse-t-il d’entrer ?","رفض قوم موسى","لماذا رفضوا الدخول؟"],
  [41,"La Torah, l’Évangile et le Coran devant la question du jugement","Après avoir rappelé la gravité du meurtre, la sourate aborde la responsabilité de celui qui juge. Certains ne veulent accepter qu’une décision qui les arrange. En rappelant la Torah et l’Évangile puis en s’adressant au Prophète Muhammad, Allah lui demande de juger selon la révélation sans céder à leurs désirs.","التوراة والإنجيل والقرآن والحكم بين الناس","بعد بيان حرمة الدم تنتقل السورة إلى أمانة الحكم بين الناس. فبعضهم لا يقبل إلا الحكم الذي يوافق هواه. وبعد ذكر التوراة والإنجيل يأمر الله نبيّه محمدًا أن يحكم بما أنزل الله وألّا يتّبع أهواءهم.","Le jugement","Qu’est-ce qui doit guider une décision ?","الحكم","بم نسترشد عند الحكم؟"],
  [87,"Des serments à la chasse, respecter les limites fixées","La même exigence vaut pour ses propres choix. Les croyants doivent respecter ce qu’Allah a permis, réparer les serments rompus et s’abstenir de chasser pendant la sacralisation du pèlerinage. Lorsque le gibier se trouve à portée de main, chacun peut éprouver ce que vaut son engagement, même à l’abri des regards.","من الأيمان إلى الصيد، حدود الله","وكما لا يتّبع الحاكم الهوى، لا يحرّم المؤمن ما أحلّ الله له. وتبيّن السورة كفّارة الأيمان وتنهى عن الصيد في الإحرام. وحين يكون الصيد في متناول اليد يظهر من يخاف الله بالغيب.","Le gibier à portée de main","Quelle limite faut-il respecter pendant la sacralisation ?","الصيد القريب","ما الذي يتجنّبه المحرم؟"],
  [109,"La table demandée par les disciples d’Issa engage leur foi","Les disciples demandent à Issa d’invoquer Allah pour qu’Il leur envoie une table servie. Ils veulent en manger, rassurer leurs cœurs et témoigner qu’il leur a dit vrai. Allah promet de la faire descendre et avertit que celui qui reniera la foi après un tel signe encourra un châtiment exceptionnel. La sourate revient alors au devoir de témoigner fidèlement. Interrogé par Allah, Issa déclare avoir appelé les hommes à adorer Allah seul, son Seigneur et le leur.","مسؤولية الحواريين بعد طلب المائدة","طلب الحواريون من عيسى مائدة ليأكلوا منها وتطمئنّ قلوبهم ويشهدوا بصدقه. ووعد الله بإنزالها وتوعّد من يكفر بعدها بعذاب لا يعذّبه أحدًا من العالمين. ثم يعود معنى الشهادة حين يسأل الله عيسى عمّا قال للناس، فيشهد أنّه دعاهم إلى عبادة الله وحده ربّه وربّهم.","La table d’Issa","Que change le fait d’avoir reçu le signe demandé ?","المائدة","ما مسؤولية من رأى الآية التي طلبها؟"]
 ],
 6: [
  [1,"Des cieux à la feuille qui tombe","Allah a créé les cieux et la terre et connaît jusqu’à la feuille qui tombe. Les hommes qui L’invoquent seul dans le danger Lui donnent pourtant des associés une fois sauvés. Ibrahim va montrer à son peuple pourquoi aucun astre ne mérite l’adoration due au Créateur.","من السماوات إلى الورقة الساقطة","خلق الله السماوات والأرض ويعلم كلّ ورقة تسقط. ويدعوه الناس وحده في الشدّة ثم يشركون به بعد النجاة. ويبيّن إبراهيم لقومه لِمَ لا تستحقّ الكواكب عبادةً لا تكون إلا لخالقها.","La feuille et la mer","Qui invoque-t-on dans le danger ?","الورقة والبحر","من ندعو عند الخطر؟"],
  [74,"Ibrahim voit disparaître l’astre, la lune et le soleil","Face à son peuple, Ibrahim observe successivement un astre, la lune et le soleil. Chacun disparaît et Ibrahim déclare qu’il se tourne vers Celui qui les a créés. Après avoir nommé d’autres prophètes, la sourate invite à reconnaître le même Créateur dans le grain qui germe.","إبراهيم وأفول الكوكب والقمر والشمس","يرى إبراهيم الكوكب ثم القمر ثم الشمس في حواره مع قومه. وكلّها تأفل فيعلن توجّهه إلى من فطر السماوات والأرض. وبعد ذكر الأنبياء تلفت السورة النظر إلى الله فالق الحبّ والنوى.","Les astres d’Ibrahim","Que remarque Ibrahim à trois reprises ?","أفول الأجرام","ماذا رأى إبراهيم ثلاث مرّات؟"],
  [111,"Des récoltes partagées et des bêtes déclarées interdites","Certains réservent une part des récoltes et du bétail à leurs idoles. Ils interdisent aussi certaines bêtes à certaines personnes et attribuent ces règles à Allah. La sourate leur demande quelle preuve ils en ont, puis invite à écouter les véritables interdits.","قسمة الزروع وتحريم الأنعام","يجعل بعض الناس لشركائهم نصيبًا من الحرث والأنعام. ويمنعون بعض الأنعام عن فئات من الناس وينسبون ذلك إلى الله. فتطالبهم السورة بالدليل ثم تدعوهم إلى سماع ما حرّم الله حقًّا.","Les troupeaux","Sur quelle preuve reposent ces interdits ?","الأنعام","ما دليلهم على التحريم؟"],
  [151,"Des droits des parents à une vie consacrée à Allah","Les versets 151 à 153 rassemblent des devoirs envers Allah, les parents, les enfants et les orphelins. Mesurer avec équité et parler avec justice, même à propos d’un proche, font partie du même chemin. La fin réunit la prière, la vie et la mort dans une seule déclaration de fidélité à Allah.","من حقّ الوالدين إلى حياة لله","تجمع الآيات ١٥١ إلى ١٥٣ حقّ الله وحقوق الوالدين والأولاد واليتامى. ومن هذا الصراط إيفاء الكيل والميزان والعدل في القول ولو كان القريب معنيًّا. وفي الختام تجتمع الصلاة والحياة والموت لله ربّ العالمين.","Les commandements","Comment la foi se traduit-elle dans une pesée ou une parole ?","الوصايا","كيف يظهر الإيمان في الميزان والكلام؟"]
 ],
 7: [
  [1,"Iblis se justifie, Adam et son épouse reconnaissent leur faute","Iblis se croit supérieur à Adam et refuse de se prosterner. Trompés par lui, Adam et son épouse mangent de l’arbre puis demandent pardon. Après un avertissement à leurs descendants, les voix du Paradis, du Feu et des hauteurs d’Al-A‘râf font entendre les conséquences des choix humains.","إبليس يبرّر وآدم وزوجه يعترفان","رأى إبليس نفسه خيرًا من آدم فأبى السجود. وخدع آدم وزوجه فأكلا من الشجرة ثم طلبا المغفرة. وبعد تحذير بني آدم نسمع حوار أهل الجنة والنار وأصحاب الأعراف ونعرف عاقبة الاختيار.","Adam et Iblis","Qui se justifie et qui demande pardon ?","آدم وإبليس","من برّر ومن استغفر؟"],
  [54,"De Nouh à Chouayb, le même appel dans des sociétés différentes","La pluie tombe et les terres ne donnent pas toutes les mêmes fruits. Les peuples de Nouh, Houd, Salih, Lout et Chouayb réagissent eux aussi aux avertissements reçus. Chez Chouayb, la fidélité à Allah se mesure jusque dans le poids des marchandises.","من نوح إلى شعيب، دعوة واحدة في أقوام مختلفين","ينزل المطر ويختلف ما تُخرجه الأرض. ثم نرى كيف استقبلت أقوام نوح وهود وصالح ولوط وشعيب إنذار رسلها. وفي قوم شعيب يظهر أثر الإيمان حتى في الكيل والميزان.","La pluie et les peuples","Que demande Chouayb aux commerçants ?","المطر والأقوام","ماذا طلب شعيب من أهل السوق؟"],
  [103,"Les magiciens de Fir‘awn se prosternent, le peuple de Moussa adopte le veau","Les magiciens se prosternent devant Allah malgré les menaces de Fir‘awn lorsqu’ils voient le signe apporté par Moussa. À l’inverse, après avoir traversé la mer, des membres du peuple de Moussa adorent le veau en son absence. Les deux scènes montrent qu’avoir vu un miracle ne garantit pas de rester fidèle.","سجود السحرة واتخاذ قوم موسى العجل","آمن السحرة حين رأوا آية موسى وسجدوا لله وثبتوا رغم تهديد فرعون. أمّا قوم موسى فاتخذوا العجل في غيابه بعد عبور البحر. فمشاهدة الآية وحدها لا تضمن الثبات على الإيمان.","Les magiciens et le veau","Qui croit malgré les menaces et qui s’égare après avoir été sauvé ?","السحرة والعجل","من آمن رغم التهديد ومن ضلّ بعد النجاة؟"],
  [157,"Du village du sabbat à l’engagement des enfants d’Adam","Après l’appel à suivre le Messager, la sourate évoque un village où les poissons affluent le jour du sabbat. Certains enfreignent l’interdit et d’autres continuent de les avertir. Le récit s’élargit à tous les enfants d’Adam, appelés à témoigner qu’Allah est leur Seigneur.","من قرية السبت إلى ميثاق بني آدم","بعد الدعوة إلى اتباع الرسول نقرأ عن قرية تأتيها حيتانها يوم السبت. اعتدى بعض أهلها واستمرّ آخرون في نهيهم. ثم يتّسع الخطاب إلى بني آدم جميعًا حين أشهدهم الله على ربوبيّته.","Le village du sabbat","Pourquoi avertir encore ceux qui désobéissent ?","قرية السبت","لماذا استمرّ الواعظون في النصح؟"],
  [189,"Quand le Coran est récité, écouter en silence","Des parents demandent à Allah un enfant sain, puis le texte dénonce les associés qu’on Lui attribue. Le lecteur est invité à chercher refuge auprès d’Allah et à écouter le Coran en silence. La sourate s’achève sur ceux qui se prosternent sans orgueil, rappel du premier refus d’Iblis.","حين يُقرأ القرآن فاستمعوا وأنصتوا","يدعو الزوجان الله أن يرزقهما ولدًا صالحًا ثم تنكر الآيات الشرك. وتدعونا إلى الاستعاذة بالله والإنصات للقرآن. وفي النهاية يسجد المقرّبون بلا استكبار فنتذكّر امتناع إبليس في البداية.","La prosternation finale","Quelle scène du début revient à la fin ?","سجود الختام","أيّ مشهد من المطلع يذكّرنا به الختام؟"]
 ],
 8: [
  [1,"Le butin et le souvenir de la détresse","Quand les croyants demandent comment partager le butin, Allah les invite d’abord à se réconcilier. Il leur rappelle qu’au moment de la rencontre ils L’avaient imploré ensemble dans leur détresse. Le souvenir du secours reçu en commun donne une raison de préserver leur unité au moment du partage.","الأنفال وذكرى الاستغاثة","عندما يسأل المؤمنون عن الأنفال يدعوهم الله أوّلًا إلى إصلاح ذات بينهم. ويذكّرهم باستغاثتهم به يوم اللقاء. فمن جمعهم طلب النصر لا ينبغي أن يفرّقهم اقتسام الغنيمة.","Le butin et l’appel au secours","Que demande Allah avant de préciser le partage ?","الأنفال والاستغاثة","بم أمرهم الله قبل بيان القسمة؟"],
  [20,"Écouter ensemble et ne pas se disputer","Certains disent avoir entendu sans prêter attention à l’appel du Messager. Les croyants sont invités à répondre à cet appel et à respecter les dépôts confiés, puis vient la règle du partage. Le récit revient à la rencontre des deux troupes pour montrer comment les disputes affaiblissent le groupe en lui faisant perdre courage.","الاستجابة وترك النزاع","يقول بعض الناس سمعنا وهم لا يسمعون. ويُدعى المؤمنون إلى الاستجابة وحفظ الأمانات ثم يأتي بيان قسمة الغنيمة. ويعود الحديث إلى يوم التقى الجمعان لبيان ما تفقده الجماعة حين تتنازع.","La dispute","Que risque de perdre une communauté divisée ?","التنازع","ماذا تخسر الجماعة إذا اختلفت؟"],
  [55,"Les pactes, les captifs et l’accueil des émigrés","L’unité des croyants se vérifie aussi dans leur manière de traiter les autres. Après avoir évoqué les pactes, la paix et les captifs, la sourate rappelle comment les émigrés ont trouvé refuge auprès des croyants qui les ont accueillis. En aidant les leurs, ils doivent aussi honorer leurs accords avec les autres peuples.","العهود والأسرى والمهاجرون والأنصار","تظهر وحدة المؤمنين أيضًا في معاملتهم لغيرهم. فبعد ذكر العهود والسلم والأسرى تذكّر السورة بمن آووا المهاجرين ونصروهم. وعلى المؤمنين أن يراعوا في نصرة إخوانهم ما بينهم وبين الأقوام الآخرين من مواثيق.","Les émigrés et leurs hôtes","Comment concilier entraide et respect des pactes ?","المهاجرون والأنصار","كيف نجمع بين النصرة والوفاء بالعهد؟"]
 ],
 9: [
  [1,"Les pactes à honorer et la leçon de Hounayn","Les accords avec ceux qui ont tenu parole restent valables jusqu’au terme prévu. La sourate invite ensuite les croyants à examiner leur propre fidélité en leur rappelant Hounayn. Leur nombre les avait rassurés, mais lorsqu’ils ont reculé, c’est Allah qui a fait descendre la sérénité sur le Messager et les croyants.","الوفاء بالعهود ودرس حُنين","يُتمّ العهد إلى مدّته لمن وفى به. ثم تدعو السورة المؤمنين إلى مراجعة أنفسهم يوم حُنين حين أعجبتهم كثرتهم فلم تُغنِ عنهم شيئًا. وبعد أن ولّوا مدبرين أنزل الله سكينته على رسوله وعلى المؤمنين.","Les pactes et Hounayn","Envers qui faut-il tenir parole jusqu’au terme prévu ?","العهود وحُنين","لمن يُتمّ العهد إلى مدّته؟"],
  [38,"L’appel au départ et le souvenir de la grotte","Certains hésitent à quitter leur confort quand le départ est demandé. La sourate rappelle alors le Prophète dans la grotte, rassurant son compagnon parce qu’Allah est avec eux. Les demandes de dispense et les réactions au partage des aumônes dévoilent ensuite ce que chacun recherche.","النداء إلى النفير ومشهد الغار","يتثاقل بعض الناس حين يُدعون إلى النفير. فتذكّرهم السورة بالنبي في الغار وهو يطمئن صاحبه بأن الله معهما. ثم تكشف طلبات الإذن ومواقف الناس من قسمة الصدقات ما يريد كلّ منهم.","La grotte","Que rappelle le Prophète à son compagnon inquiet ?","الغار","بم طمأن النبي صاحبه؟"],
  [73,"Deux mosquées, deux intentions","Parmi ceux qui sont restés, certains invoquent des excuses et d’autres reconnaissent leurs fautes. La différence entre les intentions se voit aussi dans deux mosquées. L’une a été bâtie pour diviser les croyants, l’autre est fondée sur la piété dès le premier jour.","مسجدان ونيّتان","من المتخلّفين من يعتذر ومنهم من يعترف بذنبه. ويظهر اختلاف النيّة أيضًا في مسجدين. أحدهما أُقيم للتفريق بين المؤمنين والآخر أُسّس على التقوى من أوّل يوم.","Les deux mosquées","Comment deux édifices semblables peuvent-ils servir des buts opposés ?","المسجدان","كيف يختلف القصد من بناء مسجدين؟"],
  [111,"Les trois hommes pour qui la terre devient étroite","Trois hommes restés en arrière ressentent une détresse telle que la terre entière leur paraît étroite. Ils comprennent qu’ils ne peuvent trouver refuge auprès d’aucun autre qu’Allah, qui accueille leur repentir. Après l’appel à rejoindre ceux qui disent vrai, la sourate se termine sur la sollicitude du Messager et sa confiance en Allah.","الثلاثة الذين ضاقت عليهم الأرض","ضاقت على الثلاثة الذين خُلّفوا الأرض بما رحبت. وأيقنوا أن لا ملجأ من الله إلا إليه فتاب عليهم. وبعد الأمر بمصاحبة الصادقين تُختَم السورة بحرص الرسول على المؤمنين وتوكّله على الله.","Le repentir des trois","Vers qui revenir lorsqu’on a manqué à son engagement ?","توبة الثلاثة","إلى من نرجع إذا قصّرنا؟"]
 ],
 10: [
  [1,"Que reste-t-il de la foi après la tempête ?","Les signes du ciel sont visibles chaque jour. Pourtant c’est au cœur du danger que les voyageurs invoquent Allah avec sincérité. Une fois sauvés, comment vivent-ils ?","بعد انقضاء العاصفة","هناك آيات يراها الناس كل يوم، لكنهم يخلصون الدعاء عند الموج. فماذا بعد النجاة؟"],
  [31,"Reconnaître le Créateur, puis écouter Sa parole","Les réponses désignent Allah comme Celui qui pourvoit. Viennent alors le défi de produire une sourate et le rappel qui guérit les cœurs. Les récits vont éprouver cette écoute.","من الإقرار بالخالق إلى سماع الوحي","يقرّون بالرازق ثم يأتي التحدي بالقرآن وشفاء الصدور، وتظهر الاستجابة في القصص."],
  [71,"Nouh et Moussa, deux délivrances par l’eau","Nouh est sauvé dans l’arche. Avec Moussa, la mer laisse passer les uns et engloutit Fir‘awn. Comme les voyageurs du début, il invoque au cœur du danger. Est-il encore temps ?","نوح وموسى والماء","ينجو نوح في الفلك ويعبر موسى البحر. وعند الغرق يعلن فرعون الإيمان، فهل بقي وقت؟"],
  [94,"Pourquoi retenir le peuple de Younous ?","Au verset 98, sa foi lui profite et le châtiment est écarté. Relis cette réponse après l’aveu tardif de Fir‘awn. La question du moment où croire revient désormais à chacun.","متى ينفع الإيمان؟","ينفع قوم يونس إيمانهم فيُكشف عنهم العذاب، فتأمّل الفرق مع إيمان فرعون عند الغرق."]
 ],
 11: [
  [1,"Deux attitudes devant un même Livre","L’appel à adorer Allah et à demander pardon conduit à l’image de deux groupes, l’un aveugle et sourd, l’autre voyant et entendant. Regarde maintenant qui écoute Nouh.","فريقان أمام الكتاب","بعد الدعوة إلى الاستغفار يأتي مثل الأعمى والأصم والبصير والسميع. فمن يستمع لنوح؟"],
  [25,"Nouh ne peut sauver son fils","La montagne ne protège pas le fils de Nouh. Quand Houd puis Salih avertissent leurs peuples, cherche ce qui leur inspire à tort un sentiment de sécurité.","نوح وابنه","لا يعصم الجبل ابن نوح. ثم يأتي هود وصالح، فبماذا اغترّ قومهما؟"],
  [69,"Les mêmes visiteurs chez Ibrahim et Lout","Les messagers rassurent Ibrahim et annoncent une naissance. Chez Lout, ils annoncent le départ avant le châtiment. Leurs deux visites donnent à voir la promesse et l’avertissement.","ضيوف إبراهيم ولوط","يحمل الرسل بشارة الولد لإبراهيم ثم يأمرون لوطًا بالخروج قبل العذاب، فتجتمع البشارة والإنذار."],
  [84,"Chouayb et Moussa face aux pouvoirs établis","À Madyan, les habitants contestent que la prière touche à leurs affaires. Chez Fir‘awn, les notables suivent un ordre qui les perd. Quelle leçon tirer des cités disparues ?","شعيب وموسى","في مدين يعترضون على صلة الصلاة بالمال، ويتبع الملأ أمر فرعون. فما العبرة من القرى؟"],
  [100,"Pourquoi raconter toutes ces histoires ?","Après l’appel à la droiture, le verset 120 donne une clé explicite. Ces récits affermissent le cœur du Messager. La fin lui demande de s’en remettre à Allah.","لماذا تتوالى القصص؟","بعد الأمر بالاستقامة تبيّن الآية ١٢٠ أن القصص تثبّت فؤاد الرسول، ثم يأتي التوكل."]
 ],
 12: [
  [1,"Le rêve de Youssouf et la jalousie des frères","Ya‘qoub conseille le silence. Les frères rapportent une chemise tachée de faux sang. Le puits qui devait éloigner Youssouf devient le point de départ de son arrivée en Égypte.","رؤيا يوسف وغيرة إخوته","يوصي يعقوب بالكتمان، ثم يأتي الإخوة بالقميص والدم الكذب. ومن الجب يبدأ الطريق إلى مصر."],
  [21,"Une chemise déchirée, une nouvelle accusation","Cette fois, le dos déchiré du vêtement éclaire la scène. Youssouf se retrouve pourtant en prison. C’est là que son aptitude à interpréter les rêves devient décisive.","قميص آخر وتهمة جديدة","يدلّ شقّ القميص من الخلف على الحقيقة، ثم يدخل يوسف السجن فتظهر موهبته في التأويل."],
  [36,"Des rêves des prisonniers à celui du roi","Le compagnon libéré finit par se souvenir de Youssouf. Le rêve du roi annonce des années difficiles. Le grain mis en réserve va ramener les frères dans sa vie.","من رؤيا السجينين إلى رؤيا الملك","يتذكر الناجي يوسف، وتأتي سنوات الشدة التي تدفع إخوته لطلب الطعام."],
  [58,"Les frères de nouveau responsables d’un cadet","La coupe est retrouvée dans le sac du plus jeune. Devant la douleur de Ya‘qoub, les frères doivent affronter le souvenir de ce qu’ils avaient fait à Youssouf.","الإخوة وأخوهم الصغير","تُستخرج السقاية من رحل أخيهم، فيعود امتحان الأمانة أمام أبيهم."],
  [83,"La chemise revient, puis le rêve s’accomplit","Youssouf révèle son identité et pardonne. Une chemise rend la vue à Ya‘qoub. Les retrouvailles éclairent enfin les onze étoiles, le soleil et la lune du début. Les derniers versets invitent à en tirer leçon.","عودة القميص وتأويل الرؤيا","يعفو يوسف ويعود بصر يعقوب بالقميص. وعند اجتماع الأسرة تتضح رؤيا الكواكب والشمس والقمر، ثم تأتي العبرة."]
 ],
 13: [
  [1,"La pluie tombe sur des sols différents","Des terres voisines reçoivent la même eau et donnent des fruits différents. Observe ce que l’eau va maintenant emporter.","ماء واحد وثمار مختلفة","تختلف الثمار مع وحدة الماء. فماذا يحمل السيل؟"],
  [5,"Le tonnerre et l’écume","Le tonnerre glorifie Allah. Au verset 17, l’écume disparaît et l’eau utile demeure. Qu’est-ce qui demeure dans la conduite humaine ?","الرعد والزبد","يسبّح الرعد ويذهب الزبد ويبقى النافع. فأين نرى أثر الحق في السلوك؟"],
  [19,"Du cœur apaisé à la mission du Messager","Tenir parole et entretenir les liens donnent forme à la fidélité. Face aux signes réclamés, la fin distingue la transmission du message et le jugement qui revient à Allah.","سكون القلب ومهمة الرسول","يظهر الوفاء في صلة الأرحام، وأمام طلب الآيات يبقى على الرسول البلاغ وعلى الله الحساب."]
 ],
 14: [
  [1,"De la délivrance à la gratitude","La lumière annoncée devient concrète quand Moussa rappelle la délivrance de Fir‘awn. Comment les autres peuples accueillent-ils leurs messagers ?","من النجاة إلى الشكر","يذكّر موسى قومه بالنجاة، فكيف استقبلت الأمم رسلها؟"],
  [9,"À qui avons-nous prêté l’oreille ?","Après les débats avec les messagers, les faibles accusent les puissants. Satan reconnaît la fragilité de sa promesse. Quelle parole peut tenir ?","من اتبعنا؟","بعد جدال الرسل يتبرأ الشيطان من وعده. فأي كلمة تثبت؟"],
  [24,"L’arbre et la vallée d’Ibrahim","La bonne parole fructifie comme un arbre. Dans une vallée sans culture, Ibrahim demande des fruits et une descendance fidèle à la prière. Son invocation anticipe le jour du compte qui clôt la sourate.","الشجرة ووادي إبراهيم","تثمر الكلمة الطيبة، ويدعو إبراهيم بالثمرات والصلاة والمغفرة يوم الحساب الذي تصفه الخاتمة."]
 ],
 15: [
  [1,"Le rappel préservé et le ciel gardé","Aux moqueries répond la promesse de préserver le Rappel. Du ciel protégé et de la terre aménagée, le récit passe à la création d’Adam.","حفظ الذكر والسماء","بعد حفظ الذكر والسماء وبسط الأرض يأتي خلق آدم."],
  [26,"Iblis et les limites de son pouvoir","Le refus d’Iblis sépare deux voies. Les versets 49 et 50 rapprochent pardon et châtiment. Les mêmes visiteurs vont en donner deux illustrations.","إبليس وحدود سلطانه","يأتي ذكر المغفرة والعذاب، ثم يحمل الضيوف خبرين مختلفين."],
  [51,"Des visiteurs d’Ibrahim aux demeures d’Al-Hijr","Annonce d’un fils chez Ibrahim, départ nocturne chez Lout, puis ruines d’Al-Hijr. Devant les moqueries du début, le Prophète est invité à trouver refuge dans la louange et la prosternation.","من ضيف إبراهيم إلى الحجر","بعد البشارة ونجاة لوط ومصير أصحاب الحجر يعود الخطاب إلى الرسول بالتسبيح والسجود."]
 ],
 16: [
  [1,"Combien de bienfaits passons-nous sous silence ?","Bétail, pluie, mer et montagnes conduisent au constat du verset 18. Les dons sont innombrables. Deux attitudes vont se dessiner devant leur Auteur.","هل نحصي النعم؟","من الأنعام والماء إلى البحر والجبال تتعدد النعم وتختلف مواقف الناس."],
  [22,"De l’orgueil à la prosternation des ombres","Les réponses des orgueilleux et des pieux divergent. Même les ombres s’inclinent. Pourquoi alors attribuer à d’autres ce que donne Allah ?","الكبر وسجود الظلال","تختلف إجابة المتكبرين والمتقين، وتسجد الظلال. فلماذا يُشرك بالله؟"],
  [63,"Le lait et le miel conduisent à la responsabilité","Regarde ce qui sort des troupeaux et des abeilles. Après les dons des sens et de l’abri, chaque communauté fait face à un témoin. Comment répondre par ses actes ?","اللبن والعسل والشهادة","بعد نعم الغذاء والحواس والمساكن يأتي شاهد على كل أمة. فكيف نشكر؟"],
  [90,"La justice, la parole tenue et la cité ingrate","La gratitude se traduit dans les contrats et les choix alimentaires. À la cité qui perd l’abondance répond Ibrahim, reconnaissant pour les bienfaits et modèle pour l’appel avec sagesse.","العدل والقرية وإبراهيم","من الوفاء بالعهد والحلال إلى قرية كفرت بالنعم، ثم إبراهيم الشاكر والدعوة بالحكمة."]
 ],
 17: [
  [1,"Du voyage nocturne au livre de chacun","Le voyage fait voir des signes. L’histoire des enfants d’Israël rappelle les conséquences des actes. Au verset 14, le lecteur est invité à lire son propre registre.","من الإسراء إلى كتاب الإنسان","بعد آيات الإسراء وخبر بني إسرائيل يقرأ كل إنسان كتابه."],
  [22,"Que trouverons-nous dans ce registre ?","Parents, proches, orphelins, parole et mesures justes donnent des exemples précis. Comment accueillir le Livre qui les enseigne ?","ماذا في الكتاب؟","الوالدان واليتيم والكيل والقول أمثلة للمسؤولية. فكيف نتلقى الوحي؟"],
  [40,"De l’écoute difficile à la dignité des fils d’Adam","Certains refusent d’écouter. Le défi d’Iblis envers Adam éclaire la tentation qui guette même ceux qu’Allah sauve en mer et honore sur terre.","من الإعراض إلى تكريم بني آدم","بعد رفض السماع يأتي وعيد إبليس، ثم نجاة الإنسان في البحر وتكريمه."],
  [78,"Des miracles exigés à la récitation reçue","Les demandes de prodiges rappellent les neuf signes de Moussa. La fin revient au Coran révélé progressivement et à ceux qui se prosternent en l’entendant.","من طلب الخوارق إلى السجود","تذكّر المطالب بآيات موسى التسع، ثم تختم السورة بمن يسمع القرآن فيسجد."]
 ],
 18: [
  [1,"Les jeunes de la caverne protègent leur foi","La terre est présentée comme une épreuve. Les jeunes quittent leur peuple, puis le réveil après un long sommeil devient un signe de la résurrection. Qui choisir pour compagnon ?","الفتية وإيمانهم","يعتزل الفتية قومهم ويصبح بعثهم دليلًا على الساعة. فمن نصاحب؟"],
  [27,"Deux compagnons devant deux jardins","L’appel à rester auprès de ceux qui invoquent Allah prépare le dialogue du riche et de son compagnon. Le jardin détruit révèle les limites de la richesse. Et celles du savoir ?","الصاحبان والجنتان","بعد الأمر بصحبة الذاكرين يكشف زوال الجنتين حدّ المال. فما حدّ العلم؟"],
  [60,"Moussa apprend à attendre","Le bateau, le garçon et le mur ne prennent sens qu’après les explications. Retiens ce mur réparé pour des orphelins. Un autre ouvrage va protéger tout un peuple.","موسى ينتظر التأويل","يتضح أمر السفينة والغلام والجدار. وبعد جدار اليتيمين يأتي ردم يحمي قومًا."],
  [83,"Dhoul-Qarnayn et la limite du pouvoir","Il construit la barrière et en attribue le mérite à son Seigneur. Même cet ouvrage disparaîtra. Au retour vers Allah, la fin interroge la valeur réelle de nos œuvres.","ذو القرنين وحدود القوة","ينسب الردم إلى رحمة ربه ويذكر زواله، ثم يأتي ميزان الأعمال ولقاء الله."]
 ],
 19: [
  [1,"Zakariya demande un enfant, Maryam reçoit une annonce","La vieillesse de Zakariya et la stérilité de son épouse précèdent l’annonce de Yahya. À Maryam, la naissance d’Issa est annoncée sans père. Après le fils qui parle au berceau vient un fils qui parle à son père.","زكريا ومريم","بعد بشارة يحيى تأتي ولادة عيسى بلا أب. ومن كلامه في المهد ننتقل إلى خطاب إبراهيم لأبيه."],
  [41,"Ibrahim peut-il transmettre sa foi à son père ?","Son père le menace malgré sa douceur. Puis viennent les prophètes qui se prosternent en pleurant. Leurs descendants garderont-ils la même fidélité ?","إبراهيم وأبوه","يرفض الأب دعوة ابنه، ثم نرى خشوع الأنبياء. فهل يحفظ الخلف الصلاة؟"],
  [59,"Des générations qui délaissent la prière au doute sur la résurrection","La promesse du Paradis à ceux qui reviennent vers Allah précède une objection. Comment revivre après la mort ? Repense aux deux naissances du début et à la première création rappelée au verset 67.","من إضاعة الصلاة إلى إنكار البعث","بعد الوعد بالجنة يأتي سؤال البعث، فتذكّر بدء الخلق وبشارتي المطلع."],
  [88,"Du don d’un enfant à l’unicité d’Allah","Le Tout Miséricordieux qui accorde des enfants aux hommes est au-dessus de toute filiation. Au verset 95, chacun se présente seul devant Lui. La filiation laisse place à la responsabilité personnelle.","الرحمن منزّه عن الولد","واهب الولد منزّه عن الولد، وكل إنسان يأتيه يوم القيامة فردًا."]
 ],
 20: [
  [1,"Un rappel, puis un appel près du feu","Le Coran vient rappeler. Moussa entend l’appel, demande le soutien de Haroun et se voit rappeler comment il a déjà été protégé dans son enfance.","تذكرة ونداء","ينادى موسى ويسأل العون بهارون، فيذكّره الله برعايته منذ الطفولة."],
  [42,"Moussa et Haroun face à Fir‘awn","La parole douce précède le défi public. Les magiciens se prosternent, puis le peuple traverse la mer. Que fera-t-il de sa liberté en l’absence de Moussa ?","موسى وهارون وفرعون","من القول اللين إلى إيمان السحرة وعبور البحر. فماذا يفعل القوم في غياب موسى؟"],
  [83,"Le veau et l’oubli du rappel","Moussa revient, interroge Haroun puis As-Samiri. La scène du rassemblement élargit la question à quiconque se détourne du rappel. Le récit va remonter au premier oubli.","العجل والإعراض","بعد سؤال هارون والسامري يأتي الحشر وعاقبة الإعراض، ثم نعود إلى نسيان آدم."],
  [115,"Adam oublie, puis reçoit la guidée","Après la promesse trompeuse de Satan vient la promesse d’une guidée. Le rappel du début prend une forme quotidienne à la fin, persévérer dans la prière avec les siens.","نسيان آدم والهداية","بعد وعد الشيطان يأتي وعد الهدى، ويعود الذكر في صورة الصلاة والصبر عليها."]
 ],
 21: [
  [1,"Le compte approche, les hommes se distraient","Le sérieux de la création et la mort de chaque âme répondent à la distraction. Comment les messagers éveillent-ils leurs peuples ?","اقترب الحساب","أمام الغفلة يأتي ذكر غاية الخلق والموت. فكيف يوقظ الرسل أقوامهم؟"],
  [48,"Ibrahim oblige son peuple à interroger les idoles","Après le discernement accordé à Moussa et Haroun, Ibrahim met en évidence le silence des statues. Les récits suivants montrent, eux, des appels qui reçoivent réponse.","إبراهيم وصمت الأصنام","بعد فرقان موسى وهارون يظهر عجز الأصنام، ثم نسمع دعوات مستجابة."],
  [74,"Les appels entendus de Nouh à Zakariya","À travers des épreuves différentes, écoute revenir la réponse divine, notamment pour Ayyoub, Younous et Zakariya. Cette diversité prépare l’affirmation d’une seule communauté.","دعوات الأنبياء","تتكرر الاستجابة لأيوب ويونس وزكريا مع اختلاف البلاء، ثم يأتي ذكر الأمة الواحدة."],
  [92,"Une seule communauté devant le Jour annoncé","Après les divisions vient le rassemblement. Le compte annoncé dès le premier verset revient avec la promesse faite aux justes et la mission de miséricorde du Prophète.","أمة واحدة ومرجع واحد","بعد التفرق يعود يوم الحساب المذكور في المطلع وتظهر رحمة الرسالة."]
 ],
 22: [
  [1,"Du séisme à la terre qui reverdit","Pour répondre au doute sur l’Heure, le texte fait regarder la naissance et la pluie. Les attitudes devant ces signes conduisent à deux sorts et à la question de l’accès au sanctuaire.","الزلزلة والأرض الحية","يجيب خلق الإنسان والمطر عن الشك في البعث، ثم تتباين المواقف ويأتي ذكر المسجد الحرام."],
  [26,"Ibrahim appelle au pèlerinage","Le voyage des pèlerins et le partage de la viande conduisent au verset 37. Allah regarde la piété. Que devient le culte lorsque ses lieux sont menacés ?","نداء إبراهيم بالحج","من المناسك والإطعام إلى التقوى. فماذا إذا هُدّدت مواضع العبادة؟"],
  [38,"Protéger les lieux de culte et entendre l’avertissement","Après ceux qui sont expulsés, les cités en ruine rappellent le sort des injustes. Le Prophète avertit. Le délai accordé ne supprime pas le jugement.","حماية العبادة والإنذار","بعد إخراج المؤمنين تذكّر القرى الهالكة بأن الإمهال لا يلغي الحساب."],
  [58,"Des signes immenses à la petite mouche","La pluie et les navires montrent la puissance d’Allah. Même une mouche échappe aux divinités invoquées. L’appel final à se prosterner répond à la question du culte.","من الآيات إلى الذباب","بعد المطر والفلك يظهر عجز المعبودات أمام الذباب، فيأتي الأمر بالركوع والسجود."]
 ],
 23: [
  [1,"À quoi reconnaît-on la réussite ?","La prière encadre le portrait des croyants. Puis la création de l’homme et sa nourriture rappellent de qui il dépend. Les peuples écouteront-ils ceux qui le leur rappellent ?","من يفلح؟","تحيط الصلاة بصفات المؤمنين ثم يُذكر الخلق والرزق. فكيف يستقبل الناس الرسل؟"],
  [23,"Des messagers contestés parce qu’ils sont humains","De Nouh à Moussa et Haroun revient l’objection contre un messager humain. Après Issa et Maryam, l’appel commun aux messagers porte justement sur leur nourriture et leurs actes.","رسل من البشر","يتكرر الاعتراض على بشرية الرسل، ثم يأتي أمرهم بالأكل من الطيبات والعمل الصالح."],
  [51,"La richesse prouve-t-elle la réussite ?","Biens et enfants peuvent donner cette illusion. Ceux qui se hâtent vers le bien craignent le retour à Allah. Les questions sur le Maître de la terre préparent ce retour.","هل المال دليل الفلاح؟","يقابل الاغترار بالمال خوف المسارعين في الخير من الرجوع إلى ربهم."],
  [93,"La balance répond au premier verset","À l’approche de la mort, l’homme voudrait revenir agir. La pesée révèle enfin qui réussit. Au verset 117 revient le verbe du début, cette fois pour ceux qui échouent.","الموازين تجيب عن المطلع","بعد طلب الرجوع تكشف الموازين من أفلح، ويعود لفظ الفلاح في الآية ١١٧."]
 ],
 24: [
  [1,"Une accusation peut parcourir toute une communauté","Les exigences de preuve préparent le récit de la calomnie. Après avoir demandé pourquoi on répète ce qu’on ignore, le texte montre comment respecter la vie privée.","من الاتهام إلى الإفك","بعد طلب الشهود يأتي خطر نقل ما لا نعلم، ثم آداب حماية الخصوصية."],
  [27,"Au seuil des maisons, apprendre à regarder","Demander permission et baisser le regard protègent l’intimité. Des maisons où l’on entre avec permission, le regard passe à la lampe puis aux maisons où Allah est invoqué.","البيوت وغض البصر","من الاستئذان وغض البصر ننتقل إلى المصباح والبيوت التي يُذكر فيها الله."],
  [35,"La lumière, le mirage et les ténèbres","Trois images distinguent la guidée de ce qui trompe. Au verset 47, cette différence devient visible dans la manière d’accepter le jugement du Messager.","النور والسراب والظلمات","يظهر الفرق بين الهدى والوهم في موقف الناس من حكم الرسول."],
  [47,"De la parole d’obéissance à la permission demandée","Le respect du jugement se vérifie ensuite dans les gestes familiers, entrer à certains moments chez ses proches ou quitter une assemblée du Messager.","من الطاعة إلى الاستئذان","يمتد أثر الاستجابة إلى أوقات الخصوصية في البيت والاستئذان في الأمر الجامع."]
 ],
 25: [
  [1,"Pourquoi le Messager marche-t-il au marché ?","Les opposants exigent un ange et s’étonnent d’un messager humain. Le récit passe au jour où ils verront les anges et regretteront leurs choix.","لماذا يمشي الرسول في الأسواق؟","يطالبون بمَلَك، ثم يأتي يوم يرون الملائكة ويندمون."],
  [21,"Le compagnon regretté et le Coran délaissé","Le regret de l’homme répond à la plainte du Messager. Les peuples disparus montrent où peut conduire le refus. Que reste-t-il à voir autour de soi ?","الرفيق والقرآن المهجور","يقابل الندم شكوى الرسول، ثم تعرض آثار المكذبين قبل آيات الكون."],
  [45,"Regarder l’ombre, la pluie et les mers","L’ombre se retire, la terre revit et les eaux se rencontrent. Les signes sont sous les yeux. Comment marchent ceux qui y répondent ?","الظل والمطر والبحران","الآيات ظاهرة في الكون. فكيف يمشي من استجاب لها؟"],
  [63,"Les serviteurs du Tout Miséricordieux marchent humblement","Au marché du début répond une autre image de marche. La parole de paix, les nuits de prière et la mesure dans les dépenses rendent leur foi reconnaissable.","عباد الرحمن يمشون هونًا","بعد ذكر المشي في الأسواق نرى مشية المتواضعين وسلامهم وصلاتهم واعتدالهم."]
 ],
 26: [
  [1,"Pourquoi le refus attriste-t-il tant le Prophète ?","Le récit de Moussa répond par une série de renversements. Les magiciens croient et la mer s’ouvre. Écoute le refrain des versets 67 et 68, il ponctuera les autres récits.","حزن الرسول وقصة موسى","يؤمن السحرة وينفلق البحر، وتتكرر بعد ذلك خاتمة الآيتين ٦٧ و٦٨."],
  [69,"Ibrahim questionne, Nouh défend ses compagnons","Ibrahim interroge le pouvoir des idoles. Nouh refuse d’écarter les croyants méprisés. Chaque messager affronte une résistance particulière, mais le refrain reste le même.","إبراهيم ونوح","يسأل إبراهيم عن الأصنام ويرفض نوح طرد المؤمنين، وتعود الخاتمة نفسها."],
  [123,"Quatre peuples, quatre points de résistance","Houd évoque les monuments, Salih la chamelle, Lout la conduite de son peuple et Chouayb la balance. Après ces voix successives, d’où vient la parole que le Prophète récite ?","أربع دعوات","بنيان عاد وناقة ثمود وفعل قوم لوط وميزان أصحاب الأيكة. فمن أين جاء هذا القرآن؟"],
  [192,"De la parole des messagers à celle des poètes","L’Esprit fidèle transmet le Coran au cœur du Prophète. Le passage sur les poètes interroge enfin l’accord entre la parole et les actes, en distinguant ceux qui croient et agissent bien.","الوحي والشعراء","ينزل الروح الأمين بالقرآن، ثم يُذكر الفرق بين القول والعمل واستثناء المؤمنين من الشعراء."]
 ],
 27: [
  [1,"Moussa croit aller chercher du feu","Il reçoit un appel et des signes que d’autres rejetteront malgré leur certitude intérieure. Comment un autre prophète accueille-t-il le savoir reçu ?","موسى والنار","يتلقى موسى آيات يجحدها قوم فرعون. فكيف يستقبل سليمان العلم؟"],
  [15,"Soulayman écoute la fourmi et vérifie le récit de la huppe","Un avertissement provoque son sourire, une nouvelle déclenche une enquête. À son tour, la reine de Saba consulte, observe puis se soumet. D’autres peuples vont répondre autrement.","النملة والهدهد وملكة سبأ","يشكر سليمان ويتثبت، وتستشير الملكة ثم تسلم. فكيف يردّ غيرها؟"],
  [45,"Après Salih et Lout, le lecteur est interrogé","Aux complots et aux menaces d’expulsion succède une série de questions. Qui crée, guide et répond au désespéré ? La dernière difficulté reste la résurrection.","بعد صالح ولوط","بعد المكر والتهديد يأتي سؤال من يخلق ويجيب المضطر، ثم سؤال البعث."],
  [82,"Les montagnes qu’on croyait immobiles","Au souffle dans la Trompe, elles passent comme des nuages. La fin revient aux signes annoncés et à la récitation du Livre du début.","الجبال تمر كالسحاب","بعد النفخ في الصور يتغير ما بدا ثابتًا، ثم يعود ذكر تلاوة القرآن والآيات."]
 ],
 28: [
  [1,"L’enfant menacé grandit chez Fir‘awn","La mère de Moussa le confie au fleuve et le retrouve. Devenu adulte, il doit à nouveau s’éloigner après un coup mortel. Qui l’accueillera ?","موسى في بيت فرعون","يعود الرضيع إلى أمه ثم يغادر المدينة خائفًا بعد القتل. فأين يجد الأمان؟"],
  [22,"De Madyan au feu aperçu sur le chemin du retour","Le service rendu au puits ouvre à Moussa un foyer. Sur le chemin du retour, le feu marque un renversement. Il doit affronter celui qu’il fuyait.","من مدين إلى النداء","يسقي للمرأتين فيجد مأوى، ثم يُرسل في طريق العودة إلى من كان يخشاه."],
  [43,"Pourquoi raconter au Prophète ce qu’il n’a pas vu ?","Les scènes de Moussa deviennent un argument sur la révélation. À ceux qui craignent de perdre leur sécurité en suivant la guidée, le texte rappelle les bienfaits du sanctuaire. Les biens peuvent-ils garantir la sécurité ?","لم تكن بجانب الطور","يصبح الخبر دليلًا على الوحي، ويُذكّر الخائفون بأمن الحرم. فهل يحمي المال صاحبه؟"],
  [76,"Qaroun englouti avec ses trésors","Fir‘awn dominait par son autorité, Qaroun éblouit par sa fortune. La demeure dernière est promise à ceux qui ne cherchent pas à s’élever sur terre. Relis le portrait initial de Fir‘awn.","قارون وكنوزه","يقابل علوّ فرعون غنى قارون، وتكون العاقبة لمن لا يريد علوًّا ولا فسادًا."]
 ],
 29: [
  [1,"Dire que l’on croit suffit-il ?","La pression des proches et la peur des hommes donnent un premier visage à l’épreuve. Les récits montrent ensuite jusqu’où elle peut aller.","هل يكفي القول آمنا؟","ضغط الأهل والخوف من الناس يمهّدان لابتلاءات الرسل."],
  [14,"De Nouh aux puissants que rien ne protège","Nouh persévère, Ibrahim traverse l’épreuve du feu et Lout reçoit du secours. Ni les biens de Qaroun ni la puissance de Fir‘awn ne les sauvent. Une maison minuscule résume cette fragilité.","من نوح إلى فرعون","تتوالى النجاة والابتلاء ولا ينفع المال والسلطان. ويقرّب المثل الآتي هذا المعنى."],
  [41,"Que vaut la maison de l’araignée ?","L’abri le plus fragile figure les appuis trompeurs. Le texte ramène alors à la récitation, à la prière et au dialogue. Reste à choisir sur qui compter lorsqu’il faut partir.","بيت العنكبوت","بعد ضعف الملجأ تأتي التلاوة والصلاة والحوار، ثم سؤال التوكل عند الرحيل."],
  [56,"Quitter un lieu sans perdre confiance","La terre est vaste et les animaux reçoivent leur nourriture. Après l’image du navire en danger, la fin répond à l’épreuve initiale par la promesse de guider ceux qui font effort.","سعة الأرض والتوكل","رزق الدواب والدعاء في البحر يقودان إلى وعد الهداية للمجاهدين في الله."]
 ],
 30: [
  [1,"Les Romains vaincus peuvent redevenir vainqueurs","Le premier retournement est historique. Le texte élargit ensuite le regard à Celui qui crée une première fois puis recommence.","غلبة بعد هزيمة","من تبدل حال الروم إلى من يبدأ الخلق ثم يعيده."],
  [20,"Les changements sont aussi sous nos yeux","Couples, langues, sommeil et pluie sont autant de signes. Au milieu de ces variations, l’appel est de se tourner vers Allah. Qu’arrive-t-il quand les hommes s’en détournent ?","آيات في حياتنا","اختلاف الألسنة والنوم والمطر يدعو إلى الفطرة. فماذا يصنع الإعراض؟"],
  [41,"La terre revit et le corps vieillit","Aux désordres humains répond l’image des vents qui ramènent la pluie. Regarde ensuite ton propre passage de la faiblesse à la force puis à la faiblesse. La fin retrouve la promesse du début.","الأرض تحيا والإنسان يضعف","بعد الفساد والمطر نرى الضعف والقوة في أنفسنا، وتعود الخاتمة إلى صدق الوعد."]
 ],
 31: [
  [1,"Du Livre plein de sagesse à un homme sage","Ceux qui se laissent distraire contrastent avec ceux que le Livre guide. Louqman va montrer comment la sagesse s’enseigne à la maison.","من الكتاب الحكيم إلى لقمان","بعد الإعراض عن الآيات نرى كيف تُعلّم الحكمة في البيت."],
  [12,"Un grain de moutarde, des pas et une voix","Louqman part de l’unicité d’Allah et du respect des parents. Rien n’échappe à Allah, même un grain caché. Cette conscience change jusqu’à la manière de marcher et de parler.","حبّة وخطوة وصوت","من التوحيد والوالدين إلى علم الله بالحبة ثم أدب المشي والكلام."],
  [20,"Ce que le père ne peut pas faire pour son enfant","Même des mers d’encre n’épuisent pas les paroles d’Allah. L’homme ignore son lendemain. À la fin, retrouve le père et le fils, chacun responsable de lui-même.","حدود علم الإنسان","لا تنفد كلمات الله ويجهل الإنسان غده، ولا يجزي والد عن ولده يوم الحساب."]
 ],
 32: [
  [1,"Comment recréer ce qui se perd dans la terre ?","La première création précède le doute sur la seconde. Ceux qui le contestaient baissent ensuite la tête et voudraient revenir agir.","أإذا ضللنا في الأرض؟","من بدء الخلق إلى إنكار البعث ثم نكس الرؤوس وطلب الرجوع."],
  [15,"D’autres s’inclinent dès maintenant","Aux têtes baissées trop tard répondent ceux qui se prosternent en écoutant et quittent leur lit pour prier. Leurs choix expliquent les deux issues décrites ensuite.","سجود قبل الحساب","يقابل الندم سجود المؤمنين وقيام الليل، فتختلف العاقبة."],
  [23,"Patienter avant le jour de la décision","La patience et la certitude des guides issus du peuple de Moussa précèdent l’image de l’eau sur la terre aride. Le sol qui revit répond au doute initial.","الصبر ويوم الفتح","بعد صبر الأئمة تأتي الأرض الجرز التي تحيا بالماء جوابًا عن سؤال البعث."]
 ],
 33: [
  [1,"Des mots de parenté à l’engagement des prophètes","Le texte distingue les appellations des liens réels. Le rappel de l’engagement prépare une scène où chacun devra montrer ce que vaut sa parole.","من النسب إلى الميثاق","بعد تصحيح الأنساب يأتي الميثاق ثم امتحان الصدق."],
  [9,"Le siège révèle les cœurs","Devant les coalisés, certains cherchent à partir, d’autres tiennent parole. Après l’épreuve publique, le choix se pose dans la maison du Prophète.","الأحزاب يكشفون القلوب","بين الاستئذان في الرجوع والوفاء بالعهد، ثم ينتقل الاختيار إلى بيت النبي."],
  [28,"Les épouses et le mariage après Zayd","Le choix offert aux épouses est suivi d’un cas concret de filiation. Reviens au début pour comprendre pourquoi le mariage après Zayd touche directement à la question de l’adoption.","الأزواج وزيد","بعد التخيير يعود موضوع الأدعياء في قصة زيد، فتتصل بأول السورة."],
  [41,"Comment respecter le Messager et les siens ?","La mission du Prophète éclaire les règles de visite, de parole et de respect de l’intimité. La fin élargit ces obligations au dépôt confié à l’être humain.","حرمة بيت النبي والأمانة","من مهمة الرسول إلى أدب الزيارة والكلام، ثم تتسع المسؤولية إلى الأمانة."]
 ],
 34: [
  [1,"Rien ne se perd, même le poids d’un atome","L’annonce du compte invite à regarder ce que les hommes font de leurs dons. Deux histoires vont mettre leur gratitude à l’épreuve.","لا يغيب مثقال ذرة","ذكر الحساب يمهّد لموقفين من النعمة."],
  [10,"Daoud et Soulayman, puis les jardins de Saba","À la famille de Daoud, Allah demande d’agir avec gratitude. À Saba, les jardins changent après l’ingratitude. Qui pourrait préserver ces dons en dehors d’Allah ?","آل داود وسبأ","يقابل الأمر بالشكر إعراض سبأ وتبدّل الجنتين. فمن يملك النعم؟"],
  [22,"Ni les associés ni les puissants ne répondent pour nous","Les associés ne possèdent même pas l’atome du début. Les faibles et les orgueilleux se rejettent la faute. D’où l’invitation finale à réfléchir à deux ou seul avant qu’il soit trop tard.","من يملك مثقال ذرة؟","يعجز الشركاء ويتلاوم الضعفاء والمستكبرون، فتأتي الدعوة للتفكر مثنى وفرادى."]
 ],
 35: [
  [1,"Qui retient ce qu’Allah accorde ?","Des ailes des anges aux vents qui portent les nuages, les bienfaits révèlent notre dépendance. La terre qui revit introduit la question du retour.","من يمسك رحمة الله؟","من أجنحة الملائكة إلى الرياح والسحاب ثم إحياء الأرض والنشور."],
  [18,"Personne ne porte le fardeau d’un autre","Aveugle et voyant, ombre et chaleur rendent la différence sensible. Les couleurs du monde conduisent ensuite à ceux que la connaissance remplit de crainte.","لا تزر وازرة وزر أخرى","بعد الأعمى والبصير والظل والحرور تقود ألوان الخلق إلى خشية العلماء."],
  [27,"Hériter du Livre, qu’en faire ?","Les héritiers du Livre n’agissent pas tous de même. Face aux regrets et aux fausses protections, la fin revient à Celui qui maintient les cieux et la terre.","ماذا يفعل ورثة الكتاب؟","تختلف أعمال الورثة، ثم يعود السياق إلى من يمسك السماوات والأرض."]
 ],
 36: [
  [1,"Une cité refuse, un homme accourt","La mission du Prophète trouve un écho dans celle des messagers de la cité. L’homme venu les défendre demande pourquoi il n’adorerait pas Celui qui l’a créé. Regarde maintenant les signes de cette création.","رجل يسعى من أقصى المدينة","يدعو إلى عبادة فاطره، ثم تُعرض آيات الخلق."],
  [33,"De la terre morte au cri qui réveille","Le grain sort du sol et les astres suivent leur course. Ceux qui réclament la date du retour sont surpris dans leurs disputes, puis sortent à leur tour des tombes.","من الأرض الميتة إلى الصيحة","يخرج الحب من الأرض ثم يخرج الناس من الأجداث بعد النفخ."],
  [55,"Quand les mains parlent","Au salut de paix adressé aux uns répond le témoignage des membres chez les autres. Le corps qui témoigne devient l’objet de la dernière objection.","حين تتكلم الأيدي","بعد سلام أهل الجنة تشهد الجوارح، ثم يصبح الجسد نفسه موضع السؤال."],
  [77,"Qui rendra vie aux os ?","L’homme oublie sa propre origine. Celui qui l’a créé une première fois clôt l’argument commencé par la terre morte et le grain vivant.","من يحيي العظام؟","ينسى الإنسان نشأته الأولى، فيأتي الجواب ممن أنشأه أول مرة."]
 ],
 37: [
  [1,"Un Dieu unique et un jour contesté","Des rangs du début, le regard passe aux hommes rassemblés pour être jugés. L’un d’eux se souvient alors d’un compagnon qui doutait du retour.","إله واحد ويوم ينكرونه","من الصفوف إلى الحشر ثم ذكر قرين أنكر البعث."],
  [40,"Deux tables, deux destinations","Les fruits des jardins contrastent avec le Zaqqoum. Après le rappel de ceux qui suivent leurs ancêtres, Ibrahim va justement contester le culte de son père.","الثمر والزقوم","بعد المقابلة بين الطعامين واتباع الآباء نرى إبراهيم يخالف عبادة أبيه."],
  [75,"De Nouh à Younous, la paix sur les messagers","Après Nouh, Ibrahim est éprouvé avec son fils. Puis se succèdent Moussa et Haroun, Ilyas, Lout et Younous. Repère les salutations qui scandent ces récits et préparent le salut final.","سلام على المرسلين","من نوح وإبراهيم وابنه إلى موسى وهارون وإلياس ولوط ويونس تتردد التحية قبل الختام."],
  [149,"Qui sont ceux qui se tiennent en rangs ?","Le texte rejette les filiations attribuées à Allah. Au verset 165, les rangs du début réapparaissent, suivis de la glorification et du salut aux messagers.","عودة الصفوف","بعد تنزيه الله عن الولد يعود ذكر الصفوف والتسبيح والسلام على المرسلين."]
 ],
 38: [
  [1,"Les notables s’étonnent d’un Dieu unique","Ils contestent aussi le choix du Messager. Pour l’aider à patienter, le texte lui rappelle des serviteurs puissants ou éprouvés qui revenaient vers Allah.","استغراب الملأ","يعترضون على التوحيد واختيار الرسول، فيؤمر بالصبر وتذكّر عباد الله."],
  [17,"Daoud, Soulayman et Ayyoub reviennent vers Allah","Une affaire à trancher, la royauté et la souffrance sont des épreuves différentes. Repère le mot أوّاب, qui rapproche ces trois portraits. Qui refusera au contraire de revenir ?","داود وسليمان وأيوب","تختلف محن الحكم والملك والمرض وتجمعهم صفة الأوّاب. فمن يصرّ على الاستكبار؟"],
  [49,"Du sort des rebelles à l’orgueil d’Iblis","Les rebelles s’accusent dans le Feu. Le refus d’Iblis devant Adam montre ensuite l’orgueil à l’œuvre et rappelle la contestation des notables du début.","من الطغاة إلى إبليس","بعد تخاصم أهل النار نرى استكبار إبليس الذي يذكّر باعتراض الملأ."]
 ],
 39: [
  [1,"À qui vouer son adoration ?","L’argument des intermédiaires est examiné. L’image d’un homme partagé entre plusieurs maîtres et d’un autre attaché à un seul rend la question concrète au verset 29.","لمن نخلص الدين؟","بعد ذكر الوسطاء يقرّب مثل الرجل الذي يتنازعه شركاء معنى الإخلاص."],
  [36,"Qui tient les âmes pendant le sommeil ?","La question de la protection conduit à celle de la mort. Si la vie peut être reprise chaque nuit, que faire du temps encore accordé ?","من يتوفى الأنفس في النوم؟","من كفاية الله لعبده إلى قبض الأرواح. فماذا نفعل بالمهلة؟"],
  [53,"Revenir avant de regretter","L’appel à ne pas désespérer précède les paroles de celui qui voudrait une seconde chance. Au son de la Trompe, le temps du choix laisse place au jugement.","الإنابة قبل الحسرة","يفتح الرجاء قبل طلب الرجعة، ثم ينفخ في الصور ويبدأ الحساب."],
  [71,"Deux groupes arrivent aux portes","Écoute les paroles des gardiens de chaque demeure. À la question du culte sincère posée au début répond finalement la louange adressée au Seigneur des mondes.","زمر عند الأبواب","يختلف خطاب الخزنة، وتختم السورة بالحمد لرب العالمين."]
 ],
 40: [
  [1,"Qui demande pardon pour les croyants ?","Les porteurs du Trône prient pour ceux qui reviennent à Allah. Face au Jour de la rencontre, un homme va lui aussi prendre la défense d’un croyant menacé.","من يستغفر للمؤمنين؟","يدعو حملة العرش للتائبين، ثم نرى رجلًا يدافع عن موسى."],
  [23,"Un croyant intervient chez Fir‘awn","Quand Fir‘awn menace Moussa, un proche qui cachait sa foi prend la parole. Il rappelle les peuples anciens et Youssouf. Compare cet avertissement avec la discussion qui suit dans le Feu.","مؤمن آل فرعون","يكشف إيمانه ويذكّر بيوسف والأمم، فقارن تحذيره بجدال أهل النار."],
  [47,"Quand les chefs ne peuvent plus aider","Les faibles réclament en vain du secours aux puissants. Le verset 60 invite au contraire à invoquer Allah dès maintenant. La fin montre ce qui arrive quand on attend de voir le châtiment.","حين يعجز المستكبرون","يطلب الضعفاء عونهم عبثًا. وتأتي الدعوة إلى دعاء الله قبل رؤية العذاب."]
 ],
 41: [
  [1,"Des oreilles qui refusent d’entendre","Certains se disent sourds au Livre. Après les signes de la création, les ‘Ad et les Thamoud illustrent le refus. Que feront ces oreilles au Jugement ?","آذان لا تسمع","بعد الإعراض وآيات الخلق وخبر عاد وثمود، ماذا تفعل الآذان عند الحساب؟"],
  [19,"Les oreilles deviennent témoins","L’ouïe, la vue et la peau témoignent. En regard, les anges rassurent ceux qui sont restés droits. À la parole hostile peut répondre une parole meilleure.","السمع يشهد","تشهد الجوارح وتطمئن الملائكة أهل الاستقامة، وتأتي الدعوة لدفع السيئة بالحسنة."],
  [37,"Des signes au-dehors et en nous","Le ciel, la terre et l’accueil du Coran ramènent au refus initial. Le verset 53 rassemble les deux directions du regard, les horizons et nous-mêmes.","في الآفاق وفي الأنفس","من السماء والأرض وتلقي القرآن إلى الوعد بإراءة الآيات في الآفاق والأنفس."]
 ],
 42: [
  [1,"Un même appel, pourquoi tant de divisions ?","La révélation relie Nouh, Ibrahim, Moussa et Issa. À la division des hommes répond l’image de deux récoltes selon ce que chacun cherche.","وحي واحد واختلاف الناس","تجتمع دعوة الرسل ويفترق الناس، ثم يأتي مثل حرث الدنيا والآخرة."],
  [20,"Que veut-on récolter ?","La subsistance, les épreuves et les navires dépendants du vent rappellent nos limites. Comment vivre ensemble avec cette conscience ?","أي حرث نريد؟","الرزق والبلاء والسفن تذكّر بالافتقار إلى الله، فكيف نتعامل بيننا؟"],
  [36,"Se consulter, pardonner et répondre","La consultation et la maîtrise de la colère montrent comment préserver les liens. L’appel à répondre au Seigneur ramène à la révélation initiale et aux façons dont Allah parle aux humains.","الشورى والعفو والاستجابة","من صفات المؤمنين إلى الاستجابة، ثم تعود الخاتمة إلى كيفية الوحي."]
 ],
 43: [
  [1,"Ce que l’on reçoit des ancêtres","Les hommes reconnaissent le Créateur mais invoquent les usages de leurs pères. Ibrahim offre un contre-exemple en se détachant des idoles familiales.","ما ورثوه عن الآباء","يقرّون بالخالق ويتبعون الآباء، ويأتي موقف إبراهيم من عبادة قومه."],
  [26,"De l’or des maisons aux bracelets réclamés","Pourquoi la révélation devrait-elle revenir à un notable riche ? Fir‘awn reprend ce raisonnement en reprochant à Moussa de ne pas porter d’or.","من زخرف البيوت إلى أساور الذهب","يربطون الرسالة بالجاه، ثم يسأل فرعون عن ذهب موسى."],
  [57,"Issa, les amitiés et la valeur qui demeure","Issa appelle à adorer son Seigneur. Au dernier Jour, même les amitiés se retournent, sauf celles des pieux. La conclusion revient au Créateur déjà reconnu au début.","عيسى والأخلاء","يدعو عيسى إلى عبادة الله، ولا تبقى المودة إلا للمتقين. ويعود السؤال عن الخالق."]
 ],
 44: [
  [1,"La nuit bénie et la fumée","La révélation avertit avec miséricorde. Quand la fumée recouvre les hommes, ils demandent un répit. Un peuple antérieur a déjà reçu un avertissement.","الليلة المباركة والدخان","عند الدخان يطلبون كشف العذاب، وقبلهم جاء الإنذار لقوم فرعون."],
  [17,"La nuit du départ de Moussa","Les poursuivants laissent leurs jardins derrière eux. La question de ce qui vient après la mort surgit alors explicitement.","ليلة خروج موسى","يترك قوم فرعون الجنات، ثم يأتي إنكار البعث بعد الموت."],
  [34,"Après la mort, deux séjours","À ceux qui réclament le retour de leurs ancêtres répond le Jour de la séparation. Compare l’arbre de Zaqqoum aux jardins où les pieux sont en sécurité.","بعد الموت","يأتي يوم الفصل جوابًا للمنكرين، ويقابل الزقوم مقام المتقين الآمن."]
 ],
 45: [
  [1,"Les signes se lisent dans le monde","Créatures, vents et navires invitent à réfléchir. Après ces signes accessibles à tous vient l’exemple d’un peuple ayant reçu le Livre.","آيات الكون","بعد آيات الخلق والرياح والفلك يأتي خبر من أوتي الكتاب."],
  [16,"Le savoir empêche-t-il les désaccords ?","Les enfants d’Israël se divisent après avoir reçu la connaissance. Le Prophète est appelé à suivre la voie révélée. Que suit celui qui s’en détourne ?","هل يمنع العلم الاختلاف؟","بعد اختلاف بني إسرائيل يأتي الأمر باتباع الشريعة وترك الهوى."],
  [21,"Le désir pour guide, le registre pour témoin","Certains attribuent leur fin au temps. Chaque communauté se retrouve à genoux devant son livre. Les actes répondent alors aux signes du début.","الهوى والكتاب","ينسبون الهلاك إلى الدهر، ثم تجثو كل أمة وتدعى إلى كتاب أعمالها."]
 ],
 46: [
  [1,"Qui écoute la révélation ?","Après les objections au Livre, la question entre dans un foyer. Un enfant remercie ses parents, un autre rejette leur appel à croire au retour à la vie.","من يستمع؟","بعد الاعتراض على الكتاب نرى في بيتين شكر الوالدين وإنكار البعث."],
  [21,"Les ‘Ad voient un nuage","Houd les avertit, mais ils prennent le danger pour une pluie attendue. La scène suivante inverse la situation. Des auditeurs inattendus saisissent le message.","عاد والسحاب","ظنوا العذاب مطرًا بعد إنذار هود، ثم نسمع خبر قوم أحسنوا الاستماع."],
  [29,"Les djinns écoutent puis transmettent","Ils demandent le silence, reconnaissent la révélation après Moussa et préviennent leur peuple. La fin appelle le Messager à patienter devant ceux qui refusent encore.","الجن ينصتون ويبلّغون","عرفوا الكتاب بعد موسى وأنذروا قومهم، ثم يؤمر الرسول بالصبر."]
 ],
 47: [
  [1,"Pourquoi certaines œuvres se perdent-elles ?","Croire ou détourner du chemin d’Allah change le sort des œuvres. Après les épreuves et la promesse du Jardin, écoute ceux qui viennent d’entendre le Prophète.","لماذا تحبط الأعمال؟","تختلف عاقبة العمل بالإيمان والصدّ، ثم يظهر أثر ذلك في الاستماع."],
  [16,"Écouter sans retenir","Certains demandent ce qui vient d’être dit. L’image des cœurs verrouillés explique la distance entre écouter le Coran et répondre quand un engagement coûte.","سماع بلا تدبّر","يسألون ماذا قال، وتكشف أقفال القلوب صعوبة الاستجابة عند التكليف."],
  [32,"La réponse se voit dans ce que l’on donne","L’avertissement de ne pas annuler ses œuvres reprend le début. L’exemple final est concret, retenir son argent quand on est appelé à donner.","العمل والإنفاق","يعود التحذير من إبطال الأعمال ثم يظهر الاختبار في البخل والإنفاق."]
 ],
 48: [
  [1,"La victoire commence par la sérénité","L’annonce de la victoire conduit à la tranquillité des cœurs et à l’engagement envers le Messager. Certains manquent pourtant à l’appel.","الفتح والسكينة","من بشرى الفتح إلى السكينة والبيعة، فأين كان المتخلفون؟"],
  [11,"Entre les excuses et l’engagement sous l’arbre","Les absents invoquent biens et familles. En regard, Allah connaît le cœur de ceux qui prêtent serment. La sécurité près de La Mecque prépare le retour à la vision du Prophète.","الأعذار والبيعة","تقابل أعذار المتخلفين بيعة الشجرة، ويمهّد كفّ الأيدي لرؤيا دخول المسجد."],
  [27,"La vision et la pousse qui se fortifie","L’entrée en sécurité est confirmée. L’image de la plante qui grandit permet de relire la victoire initiale à travers la croissance de la communauté.","الرؤيا والزرع","يتأكد دخول المسجد بأمان، ويصوّر الزرع نمو أصحاب الرسول."]
 ],
 49: [
  [1,"D’abord, maîtriser sa voix","Le respect du Prophète passe par le ton et la patience. Mais une parole prononcée doucement peut encore faire du tort si la nouvelle est fausse.","خفض الصوت","يبدأ الأدب بالصوت والصبر، ثم ينتقل إلى التثبت من الخبر."],
  [6,"Avant de répéter une nouvelle, vérifier","Une information mal vérifiée peut léser un groupe. Si le conflit éclate, la réparation passe par une réconciliation équitable. Comment éviter de nouvelles blessures ?","التثبت والإصلاح","قد يؤذي الخبر قومًا فيلزم الإصلاح بالعدل. فكيف نمنع الأذى؟"],
  [11,"De la moquerie au jugement sur la foi","Surnoms, soupçons et médisance prétendent juger autrui. Le verset 13 rappelle le critère de la piété. La déclaration des Bédouins invite alors chacun à examiner sa propre foi.","من السخرية إلى حقيقة الإيمان","بعد النهي عن الأذى يأتي ميزان التقوى، ثم يمتحن قول الأعراب عن إيمانهم."]
 ],
 50: [
  [1,"Comment revenir une fois poussière ?","Le ciel et la pluie qui ranime un sol mort répondent au doute. Plus près encore, que sait Allah de l’homme qu’Il a créé ?","كيف نعود ترابًا؟","يجيب المطر وإحياء الأرض، ثم يقترب النظر إلى ما في نفس الإنسان."],
  [16,"De la pensée secrète au voile levé","Les paroles sont consignées. À la mort puis au rassemblement, ce qui semblait lointain devient visible. Les destinations se précisent.","من الوسوسة إلى كشف الغطاء","يُكتب القول ثم يأتي الموت والحشر، فيرى الإنسان ما غفل عنه."],
  [30,"Le Jardin est rapproché et la terre s’ouvre","Après les deux destinations, l’appel entendu de près fait sortir les hommes de terre. La sourate ouverte par le Coran glorieux se ferme sur l’ordre de rappeler par le Coran.","الجنة تقرّب والأرض تنشق","يخرج الناس عند النداء، ويعود القرآن المجيد في الختام وسيلة للتذكير."]
 ],
 51: [
  [1,"La promesse est vraie. Comment vivent ceux qui y croient ?","Leurs nuits laissent place à la prière, leurs biens au droit du démuni. L’annonce de la subsistance prépare la visite d’hôtes chez Ibrahim.","الوعد وحياة المتقين","يستغفرون ويعطون المحتاج، ثم يأتي ذكر الرزق قبل ضيف إبراهيم."],
  [24,"Une visite porte deux nouvelles","Chez Ibrahim, les visiteurs annoncent un fils puis leur mission envers le peuple de Lout. D’autres peuples disparus illustrent à leur tour la réalité de l’avertissement.","ضيف يحمل خبرين","بشرى الغلام ومصير قوم لوط يعقبهما ذكر مصارع المكذبين."],
  [47,"Pourquoi avons-nous été créés ?","Du ciel et de la terre, le regard revient au but de l’existence. Allah appelle les hommes à L’adorer et rappelle que c’est Lui qui pourvoit à leurs besoins.","لماذا خُلقنا؟","بعد السماء والأرض يأتي بيان غاية العبادة، والله هو الرزاق."]
 ],
 52: [
  [1,"Ce qui semblait lointain arrive","Le mont et le Livre déployé ouvrent sur un jugement inévitable. À ceux qu’on pousse vers le Feu succèdent des familles réunies.","وقوع الوعيد","بعد الطور والكتاب يأتي الوعيد، ثم يقابل مصير المكذبين اجتماع الأسر المؤمنة."],
  [17,"Les bienheureux se souviennent de leur peur","Dans les jardins, ils racontent leur crainte passée et leurs invocations. Le lecteur revient ensuite au présent, face à ceux qui contestent cette annonce.","حديث أهل الجنة","يتذكرون خوفهم ودعاءهم، ثم يعود الخطاب إلى المعترضين اليوم."],
  [29,"Les questions se retournent vers les opposants","Après leurs accusations contre le Messager, demande-toi qui les a créés. La série des « ou bien » conduit à une réponse pratique pour le Prophète, patienter et glorifier Allah.","أسئلة للمنكرين","يتكرر الاستفهام بأم حتى سؤال الخلق، ثم يأتي الأمر بالصبر والتسبيح."]
 ],
 53: [
  [1,"Ce que le regard a vu","Le texte établit la fidélité de la transmission et de la vision. Sur quoi reposent en revanche les affirmations au sujet des divinités ?","ما رأى الفؤاد","بعد إثبات صدق الرؤية، ما مستند القول في المعبودات؟"],
  [19,"Des noms hérités aux suppositions","Les noms des idoles et les conjectures sur les anges conduisent à une mise en garde contre le fait de se déclarer pur. De quoi chacun répond-il ?","أسماء وظنون","من أسماء الأصنام والظن إلى النهي عن تزكية النفس. فبماذا يؤاخذ الإنسان؟"],
  [33,"Ce que chacun retrouvera de son effort","Les feuillets de Moussa et d’Ibrahim rappellent la responsabilité personnelle. Après les signes de la puissance d’Allah, le dernier geste demandé est la prosternation.","ما سعى الإنسان","تذكّر الصحف بمسؤولية الفرد، وتتوالى دلائل القدرة حتى الأمر بالسجود."]
 ],
 54: [
  [1,"La lune se fend, le signe est écarté","Ceux qui qualifient le signe de magie sont invités à écouter les nouvelles anciennes. Le récit de Nouh ouvre la série.","انشقاق القمر","بعد الإعراض عن الآية تبدأ أنباء المكذبين بنوح."],
  [9,"Écoute le refrain après chaque peuple","L’eau chez Nouh, le vent chez les ‘Ad, la chamelle chez les Thamoud et la délivrance de Lout distinguent les récits. Les versets 17, 22, 32 et 40 invitent chaque fois à en tirer leçon.","لازمة التذكّر","تختلف مشاهد نوح وعاد وثمود ولوط ويتكرر سؤال من يتذكّر في الآيات ١٧ و٢٢ و٣٢ و٤٠."],
  [41,"Après Fir‘awn, qui se croit à l’abri ?","La question se tourne vers les auditeurs. Tout acte est écrit et toute chose créée avec mesure. L’Heure évoquée au début donne son sens au contraste final.","بعد آل فرعون","يتوجه السؤال إلى السامعين، وكل شيء بقدر وكل عمل مكتوب، ثم يظهر المصير."]
 ],
 55: [
  [1,"Le Tout Miséricordieux enseigne et donne la parole","Le don de la parole prépare une question répétée aux hommes et aux djinns. Du ciel à la balance des échanges, observe comment l’équilibre appelle la justice.","تعليم البيان والميزان","يمهّد البيان لسؤال الإنس والجن، وينتقل الميزان من السماء إلى عدل الإنسان."],
  [14,"Deux créations et deux mers","Les origines de l’homme et du djinn puis les mers, les perles et les navires font revenir le refrain. Que restera-t-il de tout ce qui est donné ?","خلقان وبحران","بين خلق الإنس والجن والبحرين واللؤلؤ يتكرر السؤال. فماذا يبقى؟"],
  [26,"Tout passe, Allah demeure","Le même refrain accompagne désormais le compte et ses conséquences. Au verset 46, la crainte de comparaître ouvre sur une promesse.","الفناء والحساب","يستمر السؤال مع مشاهد الحساب، ثم يأتي وعد من خاف مقام ربه."],
  [46,"Deux jardins puis deux autres","Compare les sources qui coulent aux sources qui jaillissent après le verset 62. La répétition ramène chaque bienfait au nom béni du Seigneur.","جنتان ثم جنتان","قارن العينين الجاريتين بالنضاختين بعد الآية ٦٢، وتعود النعم إلى صاحب الاسم المبارك."]
 ],
 56: [
  [1,"Quand tout est bouleversé, trois groupes apparaissent","Retiens leur ordre dans la description. Les rapprochés, puis les gens de droite, puis ceux de gauche. Les derniers doutaient de renaître. Comment leur répondre ?","ثلاثة أصناف","المقربون ثم أصحاب اليمين ثم أصحاب الشمال الذين استبعدوا البعث، فما الجواب؟"],
  [57,"Qui fait pousser ce que vous semez ?","Création humaine, cultures, eau et feu ramènent le lecteur à des gestes familiers. Jusqu’où s’étend notre pouvoir ? Le dernier souffle va poser la même question.","أأنتم تزرعونه؟","الخلق والزرع والماء والنار تكشف حدود قدرتنا، ويتكرر السؤال عند الموت."],
  [75,"Quand le souffle atteint la gorge","Après le serment sur le Coran, personne ne peut retenir l’âme. À partir du verset 88, les trois groupes du début réapparaissent. Imagine cette fois la destinée de chacun au moment de mourir.","عند الحلقوم","بعد القسم بالقرآن يظهر العجز عن ردّ الروح، وتعود الأصناف الثلاثة عند الموت."]
 ],
 57: [
  [1,"Si tout appartient à Allah, que possédons-nous ?","Le Premier et le Dernier confie des biens aux hommes. La question du don conduit à une scène où chacun cherche de la lumière.","لمن الملك؟","من الأول والآخر إلى الإنفاق مما استخلفنا فيه، ثم يأتي مشهد النور."],
  [12,"Une lumière qui ne s’emprunte pas","Un mur sépare deux groupes. La question du verset 16 nous ramène au présent. Nos cœurs peuvent-ils encore s’attendrir avant que les biens se fanent comme la végétation ?","نور لا يُقتبس","يفصل السور الفريقين ثم يأتي سؤال خشوع القلب قبل ذبول متاع الدنيا."],
  [25,"Le Livre, la balance et le fer","L’histoire des messagers replace le don dans une responsabilité collective, faire régner la justice. La lumière demandée au milieu de la sourate réapparaît comme promesse au verset 28.","الكتاب والميزان والحديد","تظهر غاية القسط مع الرسل ويعود في الآية ٢٨ وعد النور."]
 ],
 58: [
  [1,"Une femme parle et Allah l’entend","Sa plainte contre une formule de répudiation ouvre sur une réparation concrète. De cette voix entendue, la sourate passe aux paroles que l’on croit secrètes.","امرأة يسمع الله شكواها","من شكوى الظهار وكفارته إلى الكلام الذي يظن أصحابه أنه خفيّ."],
  [5,"Que se dit-on à voix basse ?","Les apartés peuvent attrister ou servir le bien. Faire de la place dans une assemblée et parler en privé au Prophète engagent aussi la responsabilité de chacun.","آداب النجوى والمجالس","قد تحزن النجوى أو تعين على البر، ثم يأتي أدب المجلس ومناجاة الرسول."],
  [14,"Quand le serment sert de protection","Les paroles qui dissimulent les alliances ramènent au début. Celui qui entendait une femme seule connaît aussi ce que les groupes cachent.","الأيمان سِتارًا","من سمع شكوى المرأة يعلم ما تخفيه الجماعات وراء الأيمان."]
 ],
 59: [
  [1,"Les forteresses abandonnées","Les habitants se croyaient protégés. Ce qu’ils laissent pose une nouvelle question. Comment répartir les biens sans les réserver aux riches ?","الحصون المتروكة","تسقط الثقة بالحصون ويأتي سؤال توزيع الفيء حتى لا ينحصر بين الأغنياء."],
  [6,"Deux manières de soutenir les autres","Les Ansar préfèrent les émigrés à eux-mêmes. Au verset 11, les hypocrites promettent une solidarité qu’ils n’assureront pas. Et nous, que préparons-nous ?","نصرة صادقة ووعد كاذب","يؤثر الأنصار المهاجرين ويخذل المنافقون من وعدوهم. فماذا نقدّم لغد؟"],
  [18,"De l’examen de soi aux noms d’Allah","Le texte invite chacun à regarder ses actes. À la solidité illusoire des forteresses répond l’image d’une montagne qui se fendrait à l’écoute du Coran, avant les noms divins.","محاسبة النفس والأسماء الحسنى","بعد الحصون يأتي جبل يتصدع خشية لو نزل عليه القرآن، ثم الأسماء الحسنى."]
 ],
 60: [
  [1,"Quand les liens familiaux traversent un conflit","La mise en garde contre les confidences faites aux adversaires conduit à Ibrahim et à ses proches. Au verset 7 apparaît pourtant l’espoir d’une affection future.","القرابة والخصومة","بعد النهي عن إلقاء الأسرار ومثال إبراهيم يأتي رجاء المودة."],
  [8,"Avec qui rester bienveillant ?","Deux versets distinguent les personnes pacifiques de celles qui ont combattu ou expulsé. Les situations familiales qui suivent donnent à cette distinction un cadre concret.","البر والقسط","يختلف حكم المسالم عمن قاتل وأخرج، ثم تعرض أحوال الأسر."],
  [10,"Les femmes qui émigrent et s’engagent","La foi des arrivantes, les liens conjugaux et les engagements de l’allégeance rendent la question initiale très concrète. À quoi chacun choisit-il d’être fidèle ?","المهاجرات والبيعة","يظهر معنى الولاء في امتحان المهاجرات والروابط الزوجية وشروط البيعة."]
 ],
 61: [
  [1,"Quand les actes contredisent les paroles","La question du début est suivie de l’image d’un édifice solide. Regarde ensuite comment les peuples ont répondu à leurs messagers.","القول والعمل","بعد السؤال عن مخالفة الفعل للقول يأتي البنيان المرصوص ثم مواقف الأقوام."],
  [5,"Moussa et Issa face au refus","Moussa rappelle les torts subis. Issa annonce Ahmad. Malgré les tentatives d’éteindre la lumière, le message demeure. Qui le soutiendra ?","موسى وعيسى","من أذى موسى وبشارة عيسى بأحمد إلى إتمام النور. فمن ينصر؟"],
  [10,"La réponse des disciples","Le commerce qui sauve appelle à un engagement réel. Les disciples d’Issa répondent à son appel et donnent au lecteur une réponse à la question initiale.","جواب الحواريين","بعد التجارة المنجية يأتي جواب الحواريين مثالًا على موافقة العمل للقول."]
 ],
 62: [
  [1,"Que signifie recevoir un Livre ?","Le Messager récite, purifie et enseigne. L’âne chargé de livres illustre ensuite ce qui arrive quand on porte un enseignement sans le mettre en pratique.","حمل الكتاب","بعد التلاوة والتعليم يأتي مثل حمل الكتب دون العمل بها."],
  [9,"Le vendredi donne un exemple immédiat","Au moment de l’appel, laisser le commerce pour la prière met l’enseignement à l’épreuve. Une fois la prière achevée, chacun peut rechercher la grâce d’Allah.","امتحان الجمعة","يُترك البيع عند النداء ثم يُبتغى فضل الله بعد الصلاة، فيظهر أثر العلم."]
 ],
 63: [
  [1,"Des mots convaincants, des intentions cachées","Les serments paraissent solides. Pourtant certains veulent priver les compagnons du Messager de ressources. La dernière adresse va interroger notre propre rapport aux biens.","الأيمان ومنع الإنفاق","وراء الكلام المعجب دعوة لمنع المال، ثم يتوجه السؤال إلى المؤمنين."],
  [9,"Donner pendant qu’il est encore temps","Après ceux qui disent de ne pas donner, écoute l’homme qui demande un délai pour donner. Entre les deux, le rappel de ne pas se laisser distraire par ses biens.","الإنفاق قبل الموت","قارن من ينهى عن الإنفاق بمن يتمنى مهلة ليتصدق."]
 ],
 64: [
  [1,"Créés par Allah, divisés devant la foi","Le Créateur connaît ce que l’on cache. Les peuples qui ont refusé des messagers humains doutent du retour où tout deviendra visible.","الخلق والإيمان","يعلم الخالق السرائر ويكذّب بعض الناس بالبعث الذي يكشف الأعمال."],
  [9,"Le Jour qui révèle pertes et gains","Le rassemblement révèle la valeur des choix. Comment regarder dès aujourd’hui un malheur, une relation familiale ou une richesse ?","يوم التغابن","تظهر قيمة الاختيارات، فكيف نفهم المصيبة والمال والأهل؟"],
  [11,"Les proches et les biens peuvent éprouver","Le pardon, l’écoute et le don donnent une réponse pratique. Être préservé de sa propre avarice devient un critère de réussite.","فتنة المال والأهل","الجواب بالعفو والطاعة والإنفاق، والفلاح في الوقاية من الشح."]
 ],
 65: [
  [1,"Se séparer en laissant du temps","Compter le délai et ne pas chasser l’épouse du foyer laissent ouverte la possibilité d’un changement. Puis viennent les situations où le délai varie.","الطلاق والمهلة","إحصاء العدة وعدم الإخراج يتركان مجالًا لأمر جديد، ثم تتنوع أحوال العدة."],
  [4,"Qui pourvoit aux besoins après la séparation ?","Grossesse, logement et allaitement précisent les responsabilités. Les ressources varient, mais l’appel à craindre Allah revient au milieu des règles.","النفقة والسكن","تختلف أحوال الحمل والرضاع والسعة، ويتكرر التذكير بالتقوى."],
  [8,"Pourquoi évoquer ensuite des cités disparues ?","Le refus des commandements prend ici une dimension collective. Du foyer aux sept cieux, la fin rappelle que la connaissance d’Allah embrasse tout.","لماذا ذُكرت القرى؟","من مخالفة أمر الله في القرى إلى السماوات السبع وإحاطة علمه بكل شيء."]
 ],
 66: [
  [1,"Un secret dans le foyer du Prophète","Un interdit que le Prophète s’impose et une confidence divulguée amènent l’appel au repentir. Cet appel va s’adresser à tous les foyers.","سرّ في بيت النبي","من التحريم وإفشاء السر إلى التوبة ثم خطاب كل أسرة."],
  [6,"Protéger les siens, revenir soi-même","L’appel à veiller sur sa famille accompagne celui au repentir sincère. Mais la proximité avec un croyant garantit-elle le salut ?","حماية الأهل والتوبة","مع مسؤولية الأسرة تأتي التوبة. فهل تكفي القرابة للنجاة؟"],
  [10,"Quatre femmes donnent la réponse","Les épouses de Nouh et de Lout, celle de Fir‘awn puis Maryam montrent que la place dans une famille ne décide pas à elle seule de la foi.","أربعة أمثلة","امرأتا نوح ولوط وامرأة فرعون ومريم يُظهرن مسؤولية كل نفس."]
 ],
 67: [
  [1,"Lève les yeux vers les sept cieux","La vie et la mort éprouvent les actes. Le regard qui cherche une fissure revient épuisé. Les hommes ont-ils aussi pris le temps d’écouter ?","ارجع البصر","بعد ابتلاء العمل وتكرار النظر في السماء، هل أحسن الناس السماع؟"],
  [6,"Si nous avions écouté et raisonné","Le regret devant le Feu contraste avec la crainte d’Allah dans le secret. Le regard revient ensuite à la terre où nous marchons.","لو كنا نسمع أو نعقل","يقابل الندم خشية الغيب، ثم نعود إلى الأرض التي نمشي عليها."],
  [15,"Du vol des oiseaux à l’eau sous nos pieds","Qui soutient les oiseaux et assure notre subsistance ? La royauté annoncée au début se mesure à la dernière question. Qui ramènerait l’eau disparue ?","من الطير إلى الماء","من يمسك الطير ويرزقنا؟ يظهر معنى الملك في سؤال الماء الغائر."]
 ],
 68: [
  [1,"Deux portraits moraux","Au caractère du Prophète répond le portrait du médisant fier de ses biens. Une histoire de récolte va rendre cette attitude visible.","خُلُقان","يقابل خلق النبي صاحب المال النمّام، ثم تتجسد الأنانية في قصة البستان."],
  [17,"Le jardin que l’on voulait récolter en secret","Les propriétaires veulent écarter le pauvre. En découvrant la récolte détruite, ils s’accusent puis reconnaissent leur faute. Que vaut alors leur jugement sur la réussite ?","أصحاب الجنة","أرادوا منع المسكين ثم تلاوموا واعترفوا. فكيف يُقاس النجاح؟"],
  [34,"Qui peut garantir sa propre récompense ?","Une série de questions conteste les certitudes des opposants. À la fin, l’exemple de Younous ramène le Prophète à la patience face à leurs accusations.","كيف تحكمون؟","تسقط دعاوى المكذبين ويأتي ذكر صاحب الحوت دعوة للصبر."]
 ],
 69: [
  [1,"Qu’est-ce que l’Inévitable ?","La question se répète avant le rappel des peuples frappés. Puis la Trompe fait passer du passé de ces peuples à la comparution de tous.","ما الحاقة؟","من مصارع الأمم إلى النفخ في الصور وعرض الجميع."],
  [19,"Deux mains, deux réactions","L’un invite à lire son livre, l’autre voudrait ne pas l’avoir reçu. Parmi les fautes rappelées figure l’indifférence à la faim du pauvre. Qui transmet cet avertissement ?","كتابان وردّان","يفرح أحدهما ويندم الآخر الذي لم يحضّ على طعام المسكين. فمن أين جاء الإنذار؟"],
  [38,"La certitude de la révélation","Le rejet des accusations de poésie et de divination explique pourquoi prendre au sérieux l’événement annoncé au début.","حق اليقين","نفي الشعر والكهانة يبيّن مصدر الخبر عن الحاقة."]
 ],
 70: [
  [1,"L’homme pressé devant un Jour immense","Quelqu’un réclame le châtiment. Quand le ciel fond, le coupable voudrait céder ses proches pour y échapper. Cette impatience va recevoir un nom.","الاستعجال واليوم الطويل","يستعجل العذاب ثم يودّ الافتداء بأهله. فما أصل هذا الاضطراب؟"],
  [19,"La prière encadre un portrait complet","Au portrait de l’homme inquiet dans le malheur et avare dans l’aisance, le verset 22 apporte une exception. Entre les versets 23 et 34, la prière encadre le partage, la foi au Jugement, la chasteté, la loyauté et le témoignage.","الصلاة تحيط بالصفات","بين دوام الصلاة والمحافظة عليها تأتي حقوق المال والتصديق والعفة والأمانة والشهادة."],
  [36,"Qui peut se croire assuré du Jardin ?","Après le portrait de ceux qui prient, la prétention des groupes autour du Prophète devient une question. La sortie précipitée des tombes rappelle l’empressement du début.","من يطمع في الجنة؟","بعد صفات المصلين يأتي سؤال الطامعين، ثم يخرجون من القبور مسرعين."]
 ],
 71: [
  [1,"Nouh parle à son peuple","Son message tient en un appel à adorer Allah, Le craindre et obéir à Son messager. Dès le verset 5, son interlocuteur change.","نوح يخاطب قومه","يدعوهم إلى العبادة والتقوى والطاعة ثم يوجّه كلامه إلى ربه."],
  [5,"Nouh raconte à Allah comment il a appelé","Nuit et jour, à voix haute et en secret, il varie ses approches. Ils se bouchent les oreilles. Il les invite à observer la pluie, le ciel et la terre. Qui ont-ils finalement suivi ?","نوح يناجي ربه","ينوّع الدعوة ليلًا ونهارًا ويذكّر بالنعم والخلق. فمن اتبعوا؟"],
  [21,"Des idoles nommées à la dernière invocation","Nouh rapporte les mots des meneurs attachés à leurs idoles. La fin distingue sa prière contre les négateurs et sa demande de pardon pour les croyants.","الأصنام والدعاء","ينقل قول الداعين إلى الأصنام ثم يدعو على الكافرين ويستغفر للمؤمنين."]
 ],
 72: [
  [1,"Les djinns racontent leur écoute","Leur émerveillement devient foi. Ils évoquent le ciel gardé et leurs divergences. Repère leurs limites, ils ignorent ce qui est voulu pour les habitants de la terre.","الجن يستمعون","يعجبون بالقرآن ويؤمنون ويذكرون حراسة السماء واختلافهم وحدود علمهم."],
  [16,"Du témoignage des djinns à la parole du Messager","La voie droite et les lieux de prière introduisent l’appel à invoquer Allah seul. Même le Messager ne fixe pas la date de la promesse. La fin précise à qui appartient l’invisible.","من قول الجن إلى قول الرسول","بعد الاستقامة والمساجد يأتي إخلاص الدعاء، ثم بيان اختصاص الله بعلم الغيب."]
 ],
 73: [
  [1,"La nuit prépare à porter la parole","La récitation mesurée et le calme de la nuit préparent à la lourdeur du message et aux occupations du jour. Parmi elles, supporter ce que disent les opposants.","الليل والقول الثقيل","الترتيل وهدوء الليل يعينان على ثقل الوحي وشواغل النهار وأذى الكلام."],
  [10,"Patienter devant le refus","Le précédent de Fir‘awn rappelle la gravité du refus. Au milieu de cet avertissement, chacun peut prendre un chemin vers son Seigneur. Quelle place donner à la veille ?","الصبر أمام التكذيب","يأتي مثل فرعون ثم يُفتح طريق إلى الله. فكم نقوم من الليل؟"],
  [20,"La fin ajuste la demande du début","Allah connaît les durées de veille et les contraintes de la maladie ou du voyage. L’invitation à réciter ce qui est accessible revient deux fois dans ce verset.","التخفيف","يعلم الله تفاوت القيام والمرض والسفر، فيتكرر الأمر بقراءة ما تيسّر."]
 ],
 74: [
  [1,"Se lever pour avertir","Les premiers ordres préparent le Prophète. Le son de la Trompe annonce ensuite ce dont il doit avertir.","قم فأنذر","تهيئة الرسول تسبق ذكر الناقور وما ينذر به."],
  [11,"Un homme calcule sa réponse","Malgré les biens reçus, il réfléchit puis traite la révélation de magie. La description de Saqar conduit à demander ce qui y mène.","فكّر وقدّر","بعد كثرة النعم يصف الوحي بالسحر، ثم تُذكر سقر. فما الذي أدخلهم فيها؟"],
  [32,"Les intéressés répondent eux-mêmes","Prière délaissée, pauvre négligé et Jugement nié expliquent leur sort. L’image des animaux qui fuient ramène au refus d’écouter l’avertissement initial.","جواب أهل سقر","يكشفون ترك الصلاة والإطعام والتكذيب، ثم يصوّر فرارهم من التذكرة."]
 ],
 75: [
  [1,"Qui rassemblera les os ?","Même le bout des doigts peut être reconstitué. L’homme cherche pourtant une issue et voudrait avancer des excuses. Observe maintenant le passage à la récitation.","من يجمع العظام؟","الله قادر على تسوية البنان والإنسان يلتمس المفر، ثم ينتقل الخطاب إلى التلاوة."],
  [16,"De la langue pressée aux visages du Jour dernier","Allah garantit de rassembler le Coran et d’en assurer la récitation. Le mot « rassembler » rappelle les os du début. Puis l’amour de l’immédiat précède les deux sortes de visages.","من اللسان إلى الوجوه","يتكرر معنى الجمع في العظام والقرآن، ثم يأتي حب العاجلة واختلاف الوجوه."],
  [26,"Le dernier souffle ramène à la première création","Au moment de la séparation, aucun retour en arrière. La fin repart de la goutte initiale pour répondre à la question du début sur la résurrection.","من الموت إلى بدء الخلق","من بلوغ التراقي نعود إلى النطفة، فيأتي جواب سؤال البعث."]
 ],
 76: [
  [1,"Quand l’homme n’était rien de mentionné","Créé avec l’ouïe et la vue, il découvre la voie et peut choisir la gratitude. À quoi ressemble un tel choix ?","هل أتى على الإنسان","بعد الخلق والسمع والبصر والهداية يأتي اختيار الشكر. فكيف يظهر؟"],
  [5,"Donner un repas sans attendre de merci","Les justes nourrissent trois personnes vulnérables. La scène s’inverse dans les jardins, où ils reçoivent à boire et leur effort est reconnu au verset 22.","يطعمون ولا يطلبون شكورًا","يطعمون المحتاج ثم يُسقون في الجنة ويكون سعيهم مشكورًا."],
  [23,"Choisir sa voie aujourd’hui","La patience, le rappel et la prière répondent à l’attrait de la vie immédiate. La fin revient à la voie montrée à l’homme au début et à la volonté d’Allah.","اتخاذ السبيل","بعد الصبر والذكر يعود ذكر السبيل ومشيئة الله."]
 ],
 77: [
  [1,"Quel est le rendez-vous des messagers ?","Les serments débouchent sur le Jour de la décision. Repère le premier avertissement au verset 15. Il reviendra après chaque tableau.","متى موعد الرسل؟","تنتهي الأقسام إلى يوم الفصل، وتبدأ في الآية ١٥ لازمة الوعيد."],
  [16,"Du passé des peuples à notre propre corps","Les questions rapprochent le lecteur du sujet, des peuples disparus à la goutte dont il provient, puis à la terre qui accueille les morts.","من الأمم إلى أنفسنا","تنتقل الأسئلة من هلاك الأولين إلى أصل الإنسان والأرض التي تضم الأموات."],
  [29,"Deux ombres très différentes","L’ombre de fumée ne protège pas, celle des pieux accompagne les sources. Après le dernier refrain, le texte demande quelle parole pourra encore susciter la foi.","ظلّان مختلفان","ظل لا يقي وظلال مع عيون، ثم يأتي السؤال عن الإيمان بعد هذا الحديث."]
 ],
 78: [
  [1,"De quelle nouvelle discutent-ils ?","La réponse commence par ce qu’ils connaissent, le sol, le sommeil, le jour et la pluie qui réveille les cultures. Ce rythme familier va être bouleversé.","عمّ يتساءلون؟","من الأرض والنوم والمعاش والمطر إلى يوم يبدّل هذا المشهد."],
  [17,"Quand le ciel s’ouvre et les montagnes s’effacent","Les montagnes comparées à des piquets deviennent un mirage. Le Jour de la décision sépare ensuite le sort des transgresseurs de celui des pieux.","يوم الفصل","تصير الجبال التي كانت أوتادًا سرابًا، ثم يفترق مصير الطاغين والمتقين."],
  [37,"Des questions du début au silence final","L’Esprit et les anges sont en rangs. La parole dépend d’une permission et chacun voit ce qu’il a préparé. La nouvelle débattue est devenue réalité.","من التساؤل إلى الصمت","لا يتكلم إلا المأذون له ويرى كل امرئ ما قدّم، فيتحقق النبأ."]
 ],
 79: [
  [1,"Après les secousses, un seul cri","Ceux qui s’étonnent de revenir après la mort se retrouvent soudain à découvert. Un exemple de refus va leur être rappelé.","الرجفة والزجرة","يستبعدون البعث ثم هم بالساهرة، ويأتي مثال من كذّب."],
  [15,"Fir‘awn refuse de reconnaître ses limites","Moussa lui propose de se purifier. Fir‘awn revendique la suprématie. La question suivante replace l’homme devant l’immensité du ciel.","موسى وفرعون","يرفض فرعون التزكي ويدّعي الربوبية، ثم يواجه الإنسان بسؤال خلق السماء."],
  [27,"Du ciel immense à la brièveté d’une vie","Celui qui a aménagé la terre peut ressusciter. Au grand bouleversement, les choix seront visibles. L’Heure dont on demande la date fera paraître la vie brève.","من سعة السماء إلى قصر العمر","يذكّر الخلق بالبعث، وعند الطامة يظهر السعي ويقصر العمر في أعينهم."]
 ],
 80: [
  [1,"Qui cherche vraiment à apprendre ?","L’aveugle vient avec empressement tandis qu’un autre se croit autosuffisant. La suite remet cette assurance en question en rappelant nos origines.","من جاء يسعى؟","يقابل الساعي من استغنى، ثم يأتي التذكير بأصل الإنسان."],
  [17,"De quoi dépend notre existence ?","Après la création et la mort, regarde un simple repas. La pluie, le sol et les cultures rappellent ce que l’homme ne produit pas seul.","ممّ خُلق وماذا يأكل؟","من النطفة والموت إلى الماء والأرض والطعام، فتظهر حاجة الإنسان."],
  [33,"Chacun préoccupé de son propre sort","Même les liens familiaux s’effacent devant le fracas. Après le visage renfrogné du début, les dernières images sont des visages rayonnants ou couverts de poussière.","وجوه يوم الصاخة","بعد العبوس في المطلع ينشغل كل إنسان بنفسه وتظهر وجوه مسفرة وأخرى مغبرّة."]
 ],
 81: [
  [1,"Quand le monde change, que découvre l’âme ?","La série des « quand » accumule les bouleversements. Attends le verset 14 pour entendre la réponse. Chacun découvre ce qu’il a apporté. Qui annonce cette scène ?","إذا الشمس كورت","تتوالى مشاهد «إذا» حتى جوابها في الآية ١٤ حين تعلم النفس ما أحضرت. فمن نقل الخبر؟"],
  [15,"De l’aube qui respire au message transmis","Les serments introduisent le messager digne de confiance. Après avoir vu où mène le monde, le lecteur est interrogé sur la direction qu’il prend.","من تنفّس الصبح إلى الرسالة","تأتي أمانة الرسول ثم يتوجه السؤال إلينا عن الوجهة والاستقامة."]
 ],
 82: [
  [1,"Le ciel se fend, les actes apparaissent","Après quatre bouleversements, l’âme sait ce qu’elle a fait. D’où vient cette connaissance des actes ?","انفطار السماء","بعد أربعة مشاهد تعلم النفس ما قدّمت وأخّرت. فكيف حُفظت الأعمال؟"],
  [6,"Le Créateur et les gardiens","L’homme est interrogé sur son insouciance envers Celui qui l’a façonné. Les gardiens consignent ses actes, ce qui prépare les deux issues.","الخلق والكتابة","يذكَّر الإنسان بخلقه وبالكرام الكاتبين تمهيدًا للجزاء."],
  [13,"Le Jour où personne ne décide pour autrui","Le contraste des deux séjours débouche sur une question répétée. Au Jour de la rétribution, la décision revient à Allah seul.","يوم الدين","بعد اختلاف المصير يتكرر السؤال وينتهي الجواب بانفراد الله بالأمر."]
 ],
 83: [
  [1,"Deux poids, deux mesures","Les fraudeurs veulent tout recevoir mais donnent moins. Le rappel de la comparution annonce une autre manière de tenir les comptes.","الكيل الناقص","يستوفون وينقصون ثم يذكّرون بالقيام للحساب."],
  [7,"Deux registres et deux sorts","Sijjin puis ‘Illiyyoun opposent les registres des coupables et des justes. Leurs actes les séparent, jusque dans la manière dont ils se regardent.","سجّين وعلّيّون","يختلف كتاب الفجار وكتاب الأبرار ومصيرهم، ثم يعود النظر إلى معاملتهم بعضهم لبعض."],
  [29,"Qui rit de qui ?","Les moqueries changent de sens au dernier Jour. Comme pour la balance du début, celui qui décidait de la valeur des autres doit maintenant rendre compte.","من يضحك؟","ينقلب مشهد السخرية ويحاسَب من كان يستهزئ بالمؤمنين."]
 ],
 84: [
  [1,"Quand le ciel et la terre obéissent","Le ciel se déchire et la terre se vide. Tous deux répondent à leur Seigneur. L’homme avance lui aussi vers Lui.","استجابة السماء والأرض","تنشق السماء وتتخلى الأرض عما فيها، والإنسان سائر إلى ربه."],
  [6,"Le chemin de chacun aboutit à un livre","L’un rentre heureux auprès des siens, l’autre croyait ne jamais revenir. Les changements du ciel vont rappeler les étapes de ce chemin.","الكدح والكتاب","يفرح صاحب اليمين ويندم من ظن ألا يرجع، ثم نرى تقلّب الأحوال."],
  [16,"Du crépuscule à la pleine lune","Ces étapes visibles accompagnent l’annonce de nos propres passages d’un état à l’autre. Si le ciel obéit, pourquoi l’homme ne se prosterne-t-il pas à l’écoute du Coran ?","الشفق والقمر","تتبدل الأحوال، وبعد طاعة السماء يأتي السؤال عن ترك السجود عند التلاوة."]
 ],
 85: [
  [1,"Qui regarde les fosses de feu ?","Les persécuteurs assistent au supplice. Mais le vocabulaire du témoignage, dès le verset 3, conduit à Celui qui voit leurs actes et connaît la foi des victimes.","من يشهد الأخدود؟","يشهد المضطهِدون ما يفعلون والله على كل شيء شهيد."],
  [12,"Au-dessus des puissants, le Maître du Trône","La puissance et le pardon d’Allah éclairent le sort des armées de Fir‘awn et des Thamoud. À la fin, le Coran demeure préservé malgré le démenti.","رب العرش","من البطش والمغفرة إلى مصير الجنود، ثم القرآن المحفوظ رغم التكذيب."]
 ],
 86: [
  [1,"L’astre perce la nuit, les secrets seront dévoilés","Chaque âme a un gardien. Sa première création indique qu’elle peut revenir. Au jour où les secrets seront exposés, sur quoi pourra-t-elle compter ?","النجم الثاقب والسرائر","من حفظ النفس وأصل خلقها إلى إمكان رجعها وكشف سرائرها."],
  [11,"Une parole qui tranche","Comme au début, le regard se lève au ciel. Le nouveau serment porte sur le sérieux de la parole annoncée et donne son sens au délai final.","قول فصل","يعود القسم بالسماء لتأكيد جدية القول قبل إمهال المكذبين."]
 ],
 87: [
  [1,"Celui qui crée est aussi Celui qui guide","Du pâturage vert aux herbes desséchées, la création suit son cours. La guidée va maintenant prendre la forme d’une récitation.","الذي قدّر فهدى","من دورة المرعى إلى هداية الإنسان بالقراءة."],
  [6,"Recevoir le rappel puis le transmettre","Le Prophète reçoit l’assurance de pouvoir réciter. Ses auditeurs se distinguent ensuite par leur disposition à recevoir le rappel. À quoi reconnaît-on celui qui en profite ?","من القراءة إلى التذكير","يُيسّر للرسول التبليغ ويتفاوت السامعون، فمن ينتفع؟"],
  [14,"La réussite de celui qui se purifie","Le rappel conduit à la prière. La préférence pour l’immédiat rappelle l’herbe éphémère du début. Les feuillets d’Ibrahim et de Moussa confirment ce qui dure.","الفلاح والباقي","يقود الذكر إلى الصلاة، وتذكّر حياة المرعى بقصر الدنيا قبل ذكر الصحف الأولى."]
 ],
 88: [
  [1,"Deux visages disent deux destins","Compare la fatigue des uns à la satisfaction des autres, puis la source brûlante à la source du Jardin. Le regard revient alors au monde présent.","وجوه يوم الغاشية","قارن التعب بالرضا والعين الحارة بالجارية، ثم انظر إلى الدنيا حولك."],
  [17,"Du chameau à l’horizon","Le regard va du chameau au ciel, aux montagnes et au sol. Celui qui a créé ce paysage est aussi Celui vers qui nous retournerons.","من الإبل إلى الأرض","آيات الخلق تقود إلى الإياب إلى الخالق."],
  [21,"Qui rappelle et qui juge ?","Le Prophète rappelle ce que les scènes précédentes ont montré. Le retour et le compte appartiennent à Allah.","التذكير والحساب","على الرسول التذكير وإلى الله الإياب وعليه الحساب."]
 ],
 89: [
  [1,"Que reste-t-il des puissances d’autrefois ?","Après les serments de l’aube viennent les constructions des ‘Ad, des Thamoud et la puissance de Fir‘awn. Leur sort remet en cause notre manière de juger la prospérité.","مصير الأقوياء","بعد قسم الفجر يأتي مصير عاد وثمود وفرعون، فهل القوة دليل كرامة؟"],
  [15,"Pourquoi confondre fortune et honneur ?","Richesse et restriction sont deux épreuves. Le texte déplace la question vers l’orphelin, le pauvre et l’héritage. Qu’aurait-il fallu préparer ?","أين الكرامة؟","السعة والضيق ابتلاء، ويظهر الموقف في حق اليتيم والمسكين والميراث."],
  [21,"Deux voix au dernier Jour","L’homme regrette de n’avoir rien préparé pour sa vie à venir. Puis une autre parole invite l’âme apaisée à revenir auprès de son Seigneur. Compare leurs deux rapports au retour.","الندم والطمأنينة","يتحسر الإنسان على ما لم يقدّم، ثم تُدعى النفس المطمئنة إلى الرجوع."]
 ],
 90: [
  [1,"Une fortune dépensée, mais pour quoi ?","L’homme se vante de sa dépense et oublie qu’il est vu. Ses yeux, sa langue et les deux voies rappellent qu’il peut choisir. Reste la montée difficile.","فيما أنفق؟","يفتخر بالمال ويُذكّر بعينيه ولسانه والنجدين، ثم تأتي العقبة."],
  [11,"Gravir la montée en aidant autrui","Libérer une personne ou nourrir en temps de famine donne un sens concret à l’effort du début. La foi s’accompagne ensuite d’un encouragement mutuel à la patience et à la compassion.","اقتحام العقبة","فك الرقبة والإطعام يوضحان معنى الجهد، ثم يأتي الإيمان والتواصي بالصبر والمرحمة."]
 ],
 91: [
  [1,"Du soleil à la conscience","Les contrastes du ciel et de la terre conduisent à deux directions dans l’âme. La réussite dépend de sa purification. Comment un peuple peut-il faire le choix inverse ?","من الشمس إلى النفس","تنتهي الأقسام إلى تزكية النفس أو تدسيتها. فكيف يظهر الاختيار في أمة؟"],
  [11,"Les Thamoud devant la chamelle","La mise en garde sur l’eau et la chamelle rend le choix concret. Le geste du plus malheureux est suivi du démenti et de la responsabilité du groupe.","ثمود والناقة","بعد تحذير الرسول يظهر أثر طغيان الجماعة في التكذيب والعقر."]
 ],
 92: [
  [1,"La nuit et le jour annoncent deux voies","Les efforts divergent comme la nuit et le jour. Donner avec piété ou retenir par suffisance mène à deux chemins opposés. Que restera-t-il des biens accumulés ?","الليل والنهار والسعي","يختلف سعي المعطي والبخيل ويختلف التيسير. فماذا يغني المال؟"],
  [12,"Pourquoi donne-t-il ?","La fin revient à celui qui donne et précise son intention. Il cherche l’agrément de son Seigneur sans attendre qu’un service lui soit rendu.","لماذا يعطي؟","تعود الخاتمة إلى المنفق وتكشف أنه يبتغي وجه ربه لا مكافأة الناس."]
 ],
 93: [
  [1,"Le silence ne signifie pas l’abandon","Le matin et la nuit paisible précèdent une assurance pour le Prophète. Pour regarder l’avenir avec confiance, le texte le ramène à son passé.","ما ودعك ربك","بعد الضحى وسكون الليل يأتي الوعد بالمستقبل ثم التذكير بالماضي."],
  [6,"Trois secours déjà reçus","Un abri, une guidée et des ressources répondent à trois besoins. Que va faire celui qui en a bénéficié ?","ثلاث نعم","الإيواء والهداية والإغناء تمهّد للسؤال عن شكرها."],
  [9,"Trois gestes envers les autres","L’orphelin accueilli devient celui qui doit protéger l’orphelin. Accueillir la demande et évoquer le bienfait prolongent la consolation reçue.","من النعمة إلى العمل","من إيواء اليتيم إلى النهي عن قهره ونهر السائل والتذكير بالنعمة."]
 ],
 94: [
  [1,"Le poids déjà retiré","La poitrine ouverte, le fardeau allégé et le nom élevé rappellent un secours passé. De ce souvenir naît une promesse à retenir.","رفع الثقل","من شرح الصدر ووضع الوزر ورفع الذكر إلى وعد يتكرر."],
  [5,"La facilité accompagne la difficulté","Deux versets rapprochent les mêmes mots. Retiens « avec » pour relier l’épreuve et le soulagement. Que faire de la disponibilité retrouvée ?","مع العسر يسرًا","يتكرر معنى المعيّة مرتين، فماذا بعد الفراغ؟"],
  [7,"Vers qui diriger le nouvel effort ?","Le réconfort aboutit à deux gestes, reprendre l’effort et tourner son aspiration vers son Seigneur.","إلى ربك فارغب","يعقب التثبيت أمر بالاجتهاد وتوجيه الرغبة إلى الله."]
 ],
 95: [
  [1,"Qu’annoncent ces serments ?","La figue et l’olive sont suivies du mont Sinaï et de la cité sûre. Attends le verset 4 pour découvrir le sujet de la série, l’être humain.","علام القسم؟","بعد التين والزيتون والطور والبلد يأتي جواب القسم في خلق الإنسان."],
  [4,"De la plus belle forme au Jugement","La dignité de la création rend l’abaissement frappant. L’exception de ceux qui croient et font le bien conduit à la question finale sur la justice du Juge.","من أحسن تقويم إلى الحكم","بعد الردّ والاستثناء يظهر معنى الجزاء وحكمة الحاكمين."]
 ],
 96: [
  [1,"Lis au nom de Celui qui enseigne","De la création de l’homme à l’enseignement par la plume, l’homme doit son existence et son savoir à Allah. Comment peut-il alors se croire indépendant ?","اقرأ باسم ربك","من العلق إلى القلم، فكيف يظن الإنسان أنه مستغنٍ؟"],
  [6,"Celui qui se croit suffisant dépasse les limites","L’orgueil prend le visage d’un homme qui interdit à un serviteur de prier. Le texte retourne son regard vers Celui qui le voit.","الاستغناء والطغيان","يظهر الطغيان في منع عبد من الصلاة، ثم يأتي التذكير بأن الله يرى."],
  [15,"Se prosterner malgré l’interdit","Devant la menace et les soutiens invoqués, le dernier ordre ramène au premier. Lire au nom du Seigneur, puis se rapprocher de Lui.","اسجد واقترب","من القراءة باسم الرب في البدء إلى السجود والقرب في الختام."]
 ],
 97: [
  [1,"Qu’est-ce qui donne sa valeur à cette nuit ?","L’annonce de la descente du Coran devient une question, puis une comparaison avec mille mois. Que se passe-t-il pendant cette nuit ?","ما ليلة القدر؟","بعد الإنزال والسؤال تأتي المفاضلة بألف شهر. فماذا يقع فيها؟"],
  [4,"De la descente des anges au lever de l’aube","La descente des anges et de l’Esprit fait écho à celle du début. Le dernier verset donne à la nuit sa tonalité, la paix, et sa limite, l’aube.","حتى مطلع الفجر","يقابل الإنزال تنزّل الملائكة والروح، ويستمر السلام إلى الفجر."]
 ],
 98: [
  [1,"La preuve arrive, mais les hommes se divisent","Le Messager récite des feuillets purifiés. Malgré les divisions, le commandement tient en quelques actes, adorer sincèrement, prier et donner la zakat. Quelles réponses suivent ?","البيّنة والاختلاف","بعد الصحف المطهرة والتفرق يأتي الأمر بالإخلاص والصلاة والزكاة. فما العاقبة؟"],
  [6,"Deux réponses à une même preuve","Les deux groupes de la fin se distinguent par leur réponse. L’agrément réciproque conclut le portrait de ceux qui croient et font le bien.","عاقبتان","تختلف الاستجابة للبيّنة ويختم وصف المؤمنين بالرضا المتبادل."]
 ],
 99: [
  [1,"Pourquoi la terre tremble-t-elle ?","Elle expulse ses fardeaux et l’homme s’interroge. La terre devient témoin et raconte ce qui s’est passé sur elle. Que verra chacun ?","ما لها؟","تخرج الأرض أثقالها ثم تحدّث أخبارها. فماذا يرى الإنسان؟"],
  [6,"Du séisme immense au poids d’un atome","La scène qui concernait toute la terre se resserre sur chaque personne, puis sur le plus petit bien et le plus petit mal.","من الزلزلة إلى الذرة","من حركة الأرض كلها إلى كل فرد وأدقّ عمل من خير أو شر."]
 ],
 100: [
  [1,"Une course dans la poussière","Le souffle, les étincelles et la poussière s’enchaînent avant que la scène ne s’arrête. Au verset 6, le regard se tourne brusquement vers l’homme.","مشهد العاديات","من الضبح والشرر والغبار إلى جواب القسم في وصف الإنسان."],
  [6,"Ce que l’homme garde au fond de lui","L’ingratitude et l’attachement aux richesses sont nommés. À la fin, les tombes s’ouvrent et ce qui était caché dans les poitrines apparaît.","ما في الصدور","بعد ذكر الكنود وحب المال تُبعثر القبور ويظهر ما في الصدور."]
 ],
 101: [
  [1,"Que restera-t-il debout après le Fracas ?","Les hommes se dispersent et les montagnes deviennent légères comme de la laine. Retrouve ensuite l’idée de poids dans la balance.","القارعة والجبال","تصير الجبال كالعهن، ثم ينتقل معنى الثقل والخفة إلى الموازين."],
  [6,"Quand le poids décisif est celui des œuvres","Balances lourdes et légères distinguent deux sorts. La question sur l’abîme reprend la forme des questions posées au début sur le Fracas.","ثقل الموازين وخفّتها","يتباين المصير ويعود أسلوب السؤال من القارعة إلى الهاوية."]
 ],
 102: [
  [1,"Toujours davantage, jusqu’à quand ?","La rivalité occupe les hommes jusqu’aux tombes. L’avertissement répété ouvre une question sur ce qu’ils sauront avec certitude.","إلى متى التكاثر؟","يمتد الانشغال إلى المقابر ثم يتكرر الوعيد بالعلم."],
  [5,"De ce qu’on accumule à ce dont on répond","La Fournaise devient visible. La dernière question ramène aux bienfaits qui occupaient les hommes au début et dont ils devront répondre.","من التكاثر إلى السؤال","بعد رؤية الجحيم يعود السؤال إلى النعيم الذي شغل الإنسان."]
 ],
 103: [
  [1,"Le temps passe et l’homme perd","Le serment par le temps est suivi d’un jugement général. Suspends ta lecture avant le mot إِلَّا, « sauf ». Qui échappe à la perte ?","العصر والخسر","بعد القسم والحكم العام تأتي «إلا». فمن ينجو؟"],
  [3,"Deux actes personnels, deux engagements mutuels","Croire et faire le bien ouvrent l’exception. Le verbe تَوَاصَوْا revient ensuite deux fois. Chacun aide l’autre à tenir à la vérité et à patienter.","أربع خصال","الإيمان والعمل الصالح ثم تكرار التواصي بالحق وبالصبر."]
 ],
 104: [
  [1,"Celui qui rabaisse les autres recompte ses biens","La moquerie et l’accumulation débouchent sur une illusion précise, croire que l’argent rend immortel. Le verset 4 interrompt cette certitude.","الهمز وجمع المال","يقود عدّ المال إلى وهم الخلود، فتأتي «كلا» لردّه."],
  [4,"Ce que la fortune ne peut empêcher","La question sur Al-Houtama conduit au feu qui atteint les cœurs. L’image finale d’un enfermement répond à l’illusion de sécurité.","الحطمة","يصل وصف النار إلى الأفئدة ويقابل الإغلاق وهم الأمان بالمال."]
 ],
 105: [
  [1,"Le projet des gens de l’éléphant échoue","La première question invite à se rappeler le résultat. La seconde le précise, leur projet a été déjoué. Les versets suivants montrent comment.","كيد أصحاب الفيل","يبدأ السؤال بالنتيجة وهي إبطال الكيد، ثم يأتي بيان الكيفية."],
  [3,"Des oiseaux face à l’éléphant","Les volées, les pierres puis la paille mâchée composent la réponse. Retiens le contraste entre l’éléphant du début et la fragilité de l’image finale.","الطير والعصف","من الفيل إلى الطير والحجارة ثم العصف المأكول يتضح كيف بطل الكيد."]
 ],
 106: [
  [1,"Deux voyages familiers à Qouraych","L’hiver et l’été rythment leurs déplacements. Le mot qui ouvre le troisième verset relie cette habitude à une invitation à remercier.","رحلتا قريش","تتكرر الرحلة شتاء وصيفًا، ثم تصل الفاء النعمة بما يترتب عليها."],
  [3,"Deux bienfaits et une réponse","La nourriture répond à la faim et la sécurité à la peur. C’est en évoquant ces deux dons que la sourate appelle à adorer le Seigneur de la Maison.","نعمتان وعبادة","الإطعام من جوع والأمن من خوف يبيّنان سبب الأمر بعبادة رب البيت."]
 ],
 107: [
  [1,"Comment reconnaître celui qui nie la Rétribution ?","La réponse montre un orphelin repoussé et un pauvre qu’on n’encourage pas à nourrir. La suite déplace le regard vers la prière.","من يكذّب بالدين؟","يظهر في دفع اليتيم وترك الحض على الطعام، ثم ينتقل النظر إلى الصلاة."],
  [4,"De la prière visible à l’aide refusée","L’ostentation contraste avec le refus des petits services. Le dernier geste ramène à l’indifférence envers les plus vulnérables du début.","بين الرياء ومنع الماعون","يقابل إظهار العبادة منع المعروف، فيعود المعنى إلى إهمال المحتاج."]
 ],
 108: [
  [1,"Le don avant toute demande","La sourate commence par ce qu’Allah a déjà accordé au Prophète. Le « donc » du verset suivant rattache sa réponse à cette abondance.","العطاء أولًا","يُذكر الكوثر قبل التكليف، وتربط الفاء بين العطاء والاستجابة."],
  [2,"À qui consacrer la prière et le sacrifice ?","Le Prophète est invité à les consacrer à son Seigneur. La dernière parole déplace le regard vers son détracteur, en contraste avec l’abondance reçue au début.","فصلّ لربك وانحر","يتجه الشكر إلى الرب، ويقابل الكوثرَ في المطلع وصفُ الشانئ بالأبتر."]
 ],
 109: [
  [1,"« Je » et « vous » alternent","Le Prophète doit s’adresser directement à ses interlocuteurs. Une première paire de phrases distingue ce que chacun adore. Écoute le retour de ces pronoms.","أنا وأنتم","يُخاطَب الكافرون مباشرة ثم يتعاقب نفي العبادة من الجانبين."],
  [4,"La répétition conduit à la formule finale","Les deux positions sont réaffirmées. Au dernier verset, le contraste passe du verbe adorer au mot religion, avec la même distinction entre vous et moi.","من العبادة إلى الدين","يتكرر النفي ثم تجتمع المقابلة في «لكم دينكم ولي دين»."]
 ],
 110: [
  [1,"Quand arrivent le secours et la victoire","L’entrée des gens en foule est la scène visible. La phrase reste en attente. Que doit faire le Prophète devant ce succès ?","إذا جاء النصر","يأتي الفتح ودخول الناس أفواجًا، فما جواب «إذا»؟"],
  [3,"La réponse à la victoire","Le verbe فَسَبِّحْ apporte la réponse attendue. Au mouvement collectif des foules succèdent la louange et la demande personnelle de pardon.","فسبّح","جواب الشرط تسبيح الرب بحمده واستغفاره بعد مشهد الأفواج."]
 ],
 111: [
  [1,"Que peuvent les mains et les biens d’Abou Lahab ?","Les mains évoquées au premier verset sont suivies de ce qu’il possède et a acquis. Rien de cela ne lui sera utile. La suite en montre l’issue.","يدا أبي لهب وماله","بعد ذكر اليدين يأتي المال والكسب اللذان لم يغنيا عنه."],
  [3,"La flamme, le bois et la corde","Le mot لَهَب fait écho au nom du début. Le bois porté par son épouse et la corde à son cou complètent la scène.","اللهب والحطب والحبل","يتردد لفظ اللهب ثم تكتمل الصورة بحمل الحطب وحبل المسد."]
 ],
 112: [
  [1,"Qui est Allah ?","Les deux premières réponses affirment Son unicité et Le nomment As-Samad, Celui dont tous dépendent. Les deux versets suivants écartent des comparaisons humaines.","من هو الله؟","يبدأ الجواب بالأحدية والصمدية، ثم يأتي نفي ما لا يليق به."],
  [3,"Que signifie n’avoir aucun égal ?","La filiation est écartée dans les deux sens. La dernière phrase élargit cette négation à tout équivalent et rejoint le mot « Unique » du début.","لا كفء له","ينفي الله عن نفسه أن يلد أو يولد ثم كل مكافئ، فيعود المعنى إلى «أحد»."]
 ],
 113: [
  [1,"Auprès de qui chercher refuge ?","Le Seigneur de l’aube est invoqué contre le mal de ce qu’Il a créé. Après cette demande générale, trois circonstances sont précisées.","بمن نستعيذ؟","بعد الاستعاذة برب الفلق من شر ما خلق تأتي ثلاثة أحوال مخصوصة."],
  [3,"Quand l’obscurité tombe et quand l’envie agit","L’obscurité, le souffle sur les nœuds et l’envieux donnent trois visages au danger. Retiens le contraste entre la nuit qui tombe et l’aube du premier verset.","من الغاسق إلى الحاسد","بين ظلمة الليل والنفاثات والحسد نتذكر الفلق الذي افتتحت به السورة."]
 ],
 114: [
  [1,"Trois noms pour une seule demande","Seigneur, Souverain et Dieu des hommes. Le mot النَّاس revient à chaque verset. Après avoir nommé Celui qui protège, le texte nomme le danger.","ثلاث صفات واستعاذة واحدة","يتكرر الناس مع الرب والملك والإله، ثم يأتي ذكر المستعاذ منه."],
  [4,"Du murmure à son origine","La suggestion atteint les poitrines. Le dernier verset en indique deux origines, les djinns et les humains. Le mot « hommes » entendu au début revient au dernier mot du Coran.","من الوسواس إلى مصدره","تقع الوسوسة في الصدور من الجنة والناس، وتعود كلمة الناس في آخر السورة."]
 ]
};
// Question, fil et phrase à retenir dans chaque langue, puis deux extraits à rapprocher.
const syntheses={
  "3": {
    "head": [
      "Comment garder la foi quand les événements nous ébranlent ?",
      "La sourate s’ouvre sur une prière pour que nos cœurs restent fermes. Chez Zakariya et Maryam, la confiance se révèle devant une naissance qui paraît impossible. Après l’appel à rester unis, le jour où les deux troupes se rencontrèrent met cette confiance à l’épreuve. Les dernières invocations donnent des mots à ceux qui doutent après un revers.",
      "La prière pour un cœur ferme relie la confiance de la famille d’Imran à la patience demandée aux croyants après le revers.",
      "كيف نثبت على الإيمان حين تهزّنا الأحداث؟",
      "في مطلع السورة دعاء بالثبات. وفي بيت آل عمران يتجلّى التوكّل عند زكريا ومريم أمام بشارة تبدو مستحيلة. وبعد الدعوة إلى الوحدة يأتي يوم التقى الجمعان ليمتحن هذا الثبات، ثم تعلّمنا أدعية الختام كيف نعود إلى الله بعد العثرة.",
      "نطلب ثبات القلب، ونراه في بيت آل عمران، ونُختبر فيه يوم التقى الجمعان."
    ],
    "p": [
      "8",
      "رَبَّنَا لَا تُزِغْ قُلُوبَنَا",
      "Seigneur, ne laisse pas dévier nos cœurs.",
      "193",
      "رَبَّنَا فَاغْفِرْ لَنَا ذُنُوبَنَا",
      "Seigneur, pardonne-nous nos péchés."
    ],
    "ctx": [
      "Ceux qui reconnaissent que tout le Livre vient d’Allah Lui demandent de préserver leurs cœurs.",
      "Après avoir médité sur la création, les croyants disent qu’ils ont répondu à l’appel de la foi et demandent pardon.",
      "يدعو الراسخون في العلم ربّهم بالثبات بعد إقرارهم بأنّ الكتاب كلّه من عنده.",
      "بعد التفكّر في الخلق يذكر أولو الألباب استجابتهم لداعي الإيمان ويستغفرون ربّهم."
    ]
  },
  "4": {
    "head": [
      "À qui rendre justice quand nos intérêts sont en jeu ?",
      "La sourate commence dans la famille, là où l’on peut disposer des biens d’un orphelin. Au verset 58, l’obligation de rendre les dépôts et de juger avec justice élargit la question à toute la société. La justice est ensuite éprouvée par le danger et la loyauté envers les proches, avant un retour à l’héritage au dernier verset.",
      "Du bien de l’orphelin à la part de la sœur, la justice consiste à rendre à chacun son droit, même contre son propre intérêt.",
      "كيف نعدل حين تتعارض الحقوق مع مصالحنا؟",
      "تبدأ السورة بمال اليتيم في يد وليّه. وفي الآية ٥٨ يتّسع الخطاب ليشمل أداء الأمانات والحكم بالعدل بين الناس. ثم يُختبر العدل في الخوف ومع الأقارب قبل أن تعود السورة في آخر آية إلى الميراث.",
      "من مال اليتيم إلى نصيب الأخت، نؤدّي لكلّ صاحب حقّ حقّه ولو على أنفسنا."
    ],
    "p": [
      "58",
      "أَنْ تَحْكُمُوا بِالْعَدْلِ",
      "Jugez avec justice.",
      "135",
      "كُونُوا قَوَّامِينَ بِالْقِسْطِ",
      "Tenez fermement à la justice."
    ],
    "ctx": [
      "Allah s’adresse à ceux qui doivent trancher un différend entre deux personnes.",
      "Allah demande aux croyants de dire la vérité, même si leur témoignage leur donne tort ou met en cause leurs proches.",
      "يأمر الله من يحكم بين الناس أن ينصفهم.",
      "يأمر الله المؤمنين بالشهادة بالحق ولو على أنفسهم أو أقرب الناس إليهم."
    ]
  },
  "5": {
    "head": [
      "Tenir parole quand l’obéissance devient difficile",
      "Allah rappelle aux croyants qu’ils se sont engagés à Lui obéir. Le récit de Moussa montre comment la peur peut faire oublier cet engagement. Les règles de justice qui suivent nous ramènent à nos propres choix, quand la rancune ou l’intérêt personnel nous pousse à écarter une règle qui nous déplaît.\nÀ la fin, les disciples d’Issa demandent une table servie venue du ciel pour affermir leur foi. Ils veulent être témoins du miracle. Leur demande les engage donc à rester fidèles après l’avoir vu. C’est le sens de l’avertissement qu’Allah leur adresse au verset 115.",
      "De l’engagement des croyants à la table demandée par les disciples d’Issa, chaque don reçu appelle une réponse fidèle.",
      "الوفاء بالعهد حين تشقّ الطاعة",
      "يذكّر الله المؤمنين بعهدهم على الطاعة. وتبيّن قصة موسى كيف يحول الخوف دون الوفاء، ثم تعيدنا أحكام العدل إلى أنفسنا حين يدفعنا البغض أو الهوى إلى ترك ما لا يوافقنا.\nوفي الختام يطلب الحواريون من عيسى مائدة من السماء لتطمئنّ قلوبهم ويكونوا عليها من الشاهدين. والشهادة على الآية تلزمهم بالثبات على الإيمان بعد رؤيتها، ومن هنا نفهم شدة الوعيد في الآية ١١٥.",
      "من ميثاق المؤمنين إلى مائدة الحواريين، لكلّ نعمة عهد ينبغي الوفاء به."
    ],
    "p": [
      "7",
      "سَمِعْنَا وَأَطَعْنَا",
      "Nous avons entendu et nous avons obéi.",
      "24",
      "إِنَّا هَاهُنَا قَاعِدُونَ",
      "Nous restons là où nous sommes."
    ],
    "ctx": [
      "Allah rappelle aux croyants les paroles par lesquelles ils se sont engagés à Lui obéir.",
      "Par peur des puissants habitants de la Terre sainte, le peuple de Moussa refuse d’y entrer. Les hommes qui prononcent ces mots disent à Moussa d’aller combattre avec son Seigneur sans eux.",
      "يذكّر الله المؤمنين بما قالوه حين عاهدوه على الطاعة.",
      "خاف قوم موسى من الجبّارين في الأرض المقدّسة، فرفضوا دخولها وقالوا لموسى أن يذهب هو وربّه للقتال من دونهم."
    ]
  },
  "6": {
    "head": [
      "Si Allah fait vivre les troupeaux, qui peut décider de ce qui est interdit ?",
      "En voyant les astres disparaître, Ibrahim se tourne vers leur Créateur. La sourate applique ensuite ce principe à la nourriture. Puisque les récoltes et les troupeaux viennent d’Allah, personne ne peut prétendre qu’Il interdit un aliment sans en apporter la preuve. Les versets 151 à 153 énoncent alors Ses commandements.",
      "Ibrahim se tourne vers le Créateur des astres, puis la sourate nous invite à Lui consacrer nos choix et notre vie entière.",
      "إذا كان الله يرزقنا الأنعام فمن يملك التحريم؟",
      "حين رأى إبراهيم أفول الأجرام توجّه إلى خالقها. وينطبق هذا المعنى على الطعام، فالزرع والأنعام من رزق الله، ولا يجوز لأحد أن ينسب إليه تحريم شيء بغير دليل. ثم تبيّن الآيات ١٥١ إلى ١٥٣ وصاياه.",
      "يتوجّه إبراهيم إلى خالق السماوات والأرض ثم تدعونا السورة إلى أن نجعل حياتنا كلّها لله."
    ],
    "p": [
      "79",
      "إِنِّي وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَاوَاتِ وَالْأَرْضَ",
      "Je tourne mon visage vers Celui qui a créé les cieux et la terre.",
      "162",
      "وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ",
      "Ma vie et ma mort appartiennent à Allah, Seigneur de l’Univers."
    ],
    "ctx": [
      "Après avoir vu disparaître l’astre, la lune et le soleil, Ibrahim explique à son peuple pourquoi il adore leur Créateur.",
      "Allah demande à Muhammad d’exprimer ce même choix en précisant ce qu’il engage, de sa prière à sa vie entière.",
      "بعد أفول الكوكب والقمر والشمس يبيّن إبراهيم لقومه أنّه يتوجّه إلى خالقها.",
      "يأمر الله محمدًا أن يعلن أثر هذا التوحيد في صلاته وحياته كلّها."
    ]
  },
  "7": {
    "head": [
      "Que fait-on lorsqu’un avertissement nous dérange ?",
      "Iblis refuse de se prosterner et Adam reconnaît sa faute. Cette différence traverse les récits des prophètes jusqu’à Moussa, dont le peuple est éprouvé après sa délivrance. À la fin, c’est au lecteur d’écouter le Coran. La dernière prosternation rappelle celle qu’Iblis avait refusée.",
      "Du refus d’Iblis à la prosternation des anges, les récits nous invitent à écouter avec humilité.",
      "ماذا نفعل حين يخالف التذكير أهواءنا؟",
      "يأبى إبليس السجود ويعترف آدم بخطئه. ويتكرّر اختلاف المواقف في قصص الرسل وصولًا إلى موسى وامتحان قومه بعد النجاة. وفي الختام نُدعى إلى الإنصات للقرآن ويذكّرنا سجود الملائكة بالسجود الذي أباه إبليس.",
      "من امتناع إبليس إلى سجود الملائكة، تدعونا القصص إلى الاستماع بتواضع."
    ],
    "p": [
      "12",
      "مَا مَنَعَكَ أَلَّا تَسْجُدَ",
      "Qu’est-ce qui t’a empêché de te prosterner ?",
      "206",
      "وَلَهُ يَسْجُدُونَ",
      "Devant Lui, ils se prosternent."
    ],
    "ctx": [
      "Allah interroge Iblis après son refus de se prosterner devant Adam. Iblis se croit supérieur à lui.",
      "Le dernier verset décrit les anges qui adorent Allah sans orgueil. Leur humilité fait écho au geste qu’Iblis avait refusé.",
      "يسأل الله إبليس عن امتناعه عن السجود لآدم، فيزعم أنّه خير منه.",
      "يصف الله الملائكة الذين لا يستكبرون عن عبادته، فيذكّرنا سجودهم بما أباه إبليس."
    ]
  },
  "8": {
    "head": [
      "Après la rencontre des deux troupes, comment préserver l’unité des croyants ?",
      "Une question sur le butin ouvre la sourate. Avant d’en préciser le partage au verset 41, Allah rappelle le secours reçu lors de la rencontre et le danger des disputes. La fin montre ce que cette solidarité exige entre ceux qui ont quitté leur foyer et ceux qui les ont accueillis.",
      "Du partage du butin à l’accueil des émigrés, la communauté préserve son unité en se réconciliant et en tenant ses engagements.",
      "كيف يحفظ المؤمنون وحدتهم بعد التقاء الجمعين؟",
      "تبدأ السورة بسؤال عن الأنفال. وقبل بيان قسمتها في الآية ٤١ يذكّر الله المؤمنين بنصره يوم التقى الجمعان وخطر النزاع. وتبيّن الخاتمة معنى التضامن بين المهاجرين ومن آووهم ونصروهم.",
      "من قسمة الأنفال إلى إيواء المهاجرين، يحفظ المؤمنون وحدتهم بالإصلاح والوفاء."
    ],
    "p": [
      "1",
      "وَأَطِيعُوا اللَّهَ وَرَسُولَهُ",
      "Obéissez à Allah et à Son Messager.",
      "46",
      "وَأَطِيعُوا اللَّهَ وَرَسُولَهُ وَلَا تَنَازَعُوا",
      "Obéissez à Allah et à Son Messager et ne vous disputez pas."
    ],
    "ctx": [
      "Aux croyants qui interrogent le Prophète sur le butin, Allah demande d’abord de se réconcilier.",
      "Allah reprend le même appel au moment d’évoquer la rencontre avec l’adversaire. Se disputer leur ferait perdre courage et force.",
      "حين يسأل المؤمنون عن الأنفال يأمرهم الله بإصلاح ما بينهم.",
      "يتكرّر الأمر بالطاعة عند لقاء العدوّ لأنّ التنازع يورث الفشل وذهاب القوّة."
    ]
  },
  "9": {
    "head": [
      "Comment reconnaître la sincérité quand un engagement devient difficile ?",
      "La sourate distingue d’abord ceux qui ont tenu leurs pactes de ceux qui les ont rompus. Quand vient l’appel au départ, la question se pose aux croyants eux-mêmes. Les excuses, les dons et même la construction d’une mosquée révèlent les intentions. Le repentir de trois hommes donne tout son sens à l’appel à la sincérité.",
      "Du respect des pactes au repentir des trois hommes, la sincérité se reconnaît quand tenir parole devient difficile.",
      "كيف يظهر الصدق حين يشقّ الوفاء؟",
      "تميّز السورة بين من وفوا بالعهد ومن نقضوه. وحين يأتي النداء إلى النفير يُختبر المؤمنون أنفسهم. وتكشف الأعذار والنفقات وبناء مسجد عن النيّات، ثم تضيء توبة الثلاثة معنى الأمر بمصاحبة الصادقين.",
      "من الوفاء بالعهد إلى توبة الثلاثة، يظهر الصدق حين يشقّ الوفاء."
    ],
    "p": [
      "43",
      "الَّذِينَ صَدَقُوا",
      "Ceux qui ont dit vrai.",
      "119",
      "وَكُونُوا مَعَ الصَّادِقِينَ",
      "Soyez avec ceux qui disent vrai."
    ],
    "ctx": [
      "Allah s’adresse au Prophète qui a autorisé certains à rester en arrière avant de distinguer les excuses sincères des mensonges.",
      "Après avoir accueilli le repentir des trois hommes restés en arrière, Allah appelle tous les croyants à s’entourer de personnes sincères.",
      "يعاتب الله نبيّه على الإذن لبعضهم بالقعود قبل أن يتبيّن الصادق من الكاذب.",
      "بعد قبول توبة الثلاثة الذين خُلّفوا يأمر الله المؤمنين جميعًا بمصاحبة الصادقين."
    ]
  }
};
function introductionFil(n,ar){
 const {head,p,ctx}=syntheses[n];
 const extrait=k=>`<p>${esc(ctx[(ar?2:0)+(k===0?0:1)])}</p><button type="button" class="fa-review" data-fa-read="${p[k]}"><bdi dir="ltr">${n}:${p[k]}</bdi> · <bdi lang="ar">${esc(p[k+1])}</bdi>${ar?"":"<br>"+esc(p[k+2])}</button>`;
 return `<strong>${esc(head[ar?3:0])}</strong>${head[ar?4:1].split("\n").map(t=>"<p>"+esc(t)+"</p>").join("")}<div class="fa-key"><strong>${ar?"آيتان للتأمّل":"Deux passages à mettre en regard"}</strong>${extrait(0)}${extrait(3)}</div>`;
}
// Parcours français alignés sur les débuts de passages de Découverte.
// Mots issus des versets du site, avec leur racine et une note de sens en contexte.
const parcoursFr={
 1: {
  "idee": "Avant de demander notre chemin, nous reconnaissons à qui nous pouvons le demander.",
  "contexte": null,
  "etapes": [
   1,
   5,
   6
  ],
  "liens": {
   "1": "La miséricorde ouvre la prière. Le rappel du Jugement donne du poids aux choix que nous allons faire.",
   "5": "Après avoir parlé d’Allah, nous Lui parlons directement. Deux fois, « Toi seul » unit l’adoration et la demande d’aide.",
   "6": "L’aide demandée prend la forme d’un chemin. Pour comprendre où il mène, regardons les personnes qu’Allah a comblées."
  },
  "mots": [
   [
    2,
    "ٱلْحَمْدُ",
    "ح م د",
    "Louange, reconnaître ce qui rend Allah digne d’être loué."
   ],
   [
    5,
    "نَسْتَعِينُ",
    "ع و ن",
    "Aide, demandée à Celui que nous adorons."
   ],
   [
    6,
    "ٱهْدِنَا",
    "ه د ي",
    "Guide-nous, une demande au pluriel qui inclut les autres."
   ]
  ],
  "lecon": 1
 },
 3: {
  "scenes": {
   "33": "La mère de Maryam consacre son enfant à Allah. Zakariya, chargé de veiller sur Maryam, découvre auprès d’elle une nourriture dont il ignore la provenance.",
   "42": "Les anges annoncent à Maryam un fils nommé Issa. Elle s’étonne, car aucun homme ne l’a touchée.",
   "152": "Au moment où la victoire semble acquise, les croyants se divisent. Certains veulent le butin et quittent leur position. La peur et la tristesse suivent."
  },
  "idee": "La confiance qui pousse Zakariya à prier quand tout semble impossible aide les croyants à se relever après le revers.",
  "contexte": [
   153,
   4561,
   "À Ouhoud, les rangs se dispersent alors que le Prophète appelle les siens. C’est après ce revers qu’il reçoit l’ordre de leur pardonner et de les consulter encore."
  ],
  "etapes": [
   1,
   33,
   64,
   121,
   176
  ],
  "liens": {
   "1": "La prière du verset 8 donne un exemple de cette humilité. Ceux qui savent demandent encore à être guidés.",
   "10": "Ce qui vaut pour la connaissance vaut pour le pouvoir. Celui qui le possède aujourd’hui peut le perdre demain.",
   "33": "Au sanctuaire, Zakariya voit Maryam recevoir sa subsistance. Il ose alors demander à Allah un enfant malgré son âge.",
   "42": "Après Yahya, une naissance plus surprenante encore. Allah crée Issa sans père et rappelle qu’Il a créé Adam sans parents.",
   "64": "Le débat sur Issa débouche sur un terrain commun. Ibrahim adorait Allah seul, avant les divisions ultérieures.",
   "102": "La corde que tous doivent saisir représente le lien qui a réconcilié d’anciens ennemis. Le lâcher, ce serait se diviser à nouveau.",
   "121": "Cette unité va être éprouvée. Le souvenir de Badr rappelle aux croyants inquiets que leur faiblesse ne les avait pas privés du secours d’Allah.",
   "130": "Le passage des blessures au pardon commence par un geste difficile, maîtriser sa colère quand on pourrait riposter.",
   "152": "Après leur désaccord et leur désobéissance, le Prophète est invité à pardonner aux siens et à les consulter encore.",
   "176": "La défaite ne donne pas le dernier mot aux adversaires. Le résultat définitif d’une vie apparaît au Jugement.",
   "190": "Devant l’alternance des nuits et des jours, les croyants comprennent que la création a un but. Leur méditation devient prière et Allah leur répond."
  },
  "mots": [
   [
    8,
    "تُزِغْ",
    "ز ي غ",
    "Dévier, le risque de perdre une orientation déjà reçue."
   ],
   [
    103,
    "بِحَبْلِ",
    "ح ب ل",
    "Corde, ce qui tient ensemble des gens autrefois ennemis."
   ],
   [
    159,
    "وَشَاوِرْهُمْ",
    "ش و ر",
    "Consulter, rendre la parole au groupe après son erreur."
   ]
  ],
  "lecon": 3
 },
 4: {
  "idee": "La justice commence quand le droit d’une autre personne dépend de nous, même si notre intérêt nous pousse à le négliger.",
  "contexte": [
   127,
   4600,
   "Un tuteur pouvait vouloir épouser une orpheline pour garder la main sur leurs biens communs. Le rappel de ses droits vise aussi ce conflit d’intérêts."
  ],
  "etapes": [
   1,
   29,
   71,
   105,
   153
  ],
  "liens": {
   "1": "Une origine humaine commune précède les règles de partage. La vulnérabilité d’un enfant ne permet pas au tuteur de prendre sa part.",
   "15": "Comme les biens de l’orphelin, ce qui revient à l’épouse ne peut être repris sous pression.",
   "29": "Du couple, le cercle s’élargit aux parents, aux voisins et au voyageur. La proximité crée aussi des devoirs.",
   "43": "Les obligations envers les autres s’accompagnent d’un rendez-vous avec Allah. Même sans eau, une purification reste possible.",
   "58": "À la purification du corps répond une exigence de probité. Rendre un dépôt et juger demandent la même loyauté.",
   "71": "La justice conduit à entendre ceux qui appellent au secours. Même en danger, la prière se poursuit sous une forme adaptée.",
   "105": "Défendre les faibles ne justifie jamais de couvrir une trahison. Une conversation secrète peut au contraire servir à réconcilier.",
   "127": "La question revient au foyer. Lorsqu’un couple craint la rupture, un accord est possible sans laisser une épouse dans l’incertitude.",
   "135": "Le témoin ne peut favoriser ni un proche ni une personne fortunée ou pauvre. Le droit de chacun passe avant les affinités.",
   "153": "Le devoir de témoigner éclaire la suite. À propos d’Issa, la sourate distingue une affirmation assurée de ce que ses auteurs savent réellement.",
   "163": "Le rappel des messagers situe Issa parmi eux. La dernière question d’héritage ramène cette fidélité à Allah au partage familial."
  },
  "mots": [
   [
    2,
    "ٱلْيَتَـٰمَىٰٓ",
    "ي ت م",
    "Orphelins, ici propriétaires de biens confiés à des adultes."
   ],
   [
    58,
    "ٱلْأَمَـٰنَـٰتِ",
    "أ م ن",
    "Dépôts, ce dont on répond devant autrui."
   ],
   [
    135,
    "بِٱلْقِسْطِ",
    "ق س ط",
    "Équité, jusque dans un témoignage défavorable aux siens."
   ]
  ],
  "lecon": 3
 },
 5: {
  "scenes": {
   "12": "Au début, les croyants ont affirmé avoir entendu et obéi. Le récit de Moussa montre ce que devient un engagement quand la peur prend le dessus.",
   "109": "Après les règles sur les serments et le témoignage, voici les disciples d’Issa. Ils demandent une table venue du ciel pour apaiser leurs cœurs et pouvoir témoigner du miracle."
  },
  "idee": "Tenir parole envers Allah se vérifie quand la peur, la haine ou l’intérêt rendent l’obéissance difficile.",
  "contexte": [
   1,
   0,
   "L’appel à tenir ses engagements ouvre la sourate. La peur du peuple de Moussa puis la demande des disciples d’Issa montrent ce que cette parole exige."
  ],
  "etapes": [
   1,
   12,
   41,
   87,
   109
  ],
  "liens": {
   "1": "Un premier exemple touche les adversaires. Avoir été empêché d’accéder au sanctuaire ne donne pas le droit de se venger.",
   "6": "L’engagement pris envers Allah se résume ici en quelques mots. Les croyants se souviennent d’avoir dit « Nous avons entendu et obéi ».",
   "12": "Moussa appelle son peuple à entrer en Terre sainte. Effrayés par ses habitants, les siens lui disent d’y aller avec son Seigneur et ajoutent « Nous restons ici ». Quarante années d’errance suivent.",
   "27": "Après la peur, la jalousie. Le meurtrier doit apprendre d’un corbeau comment ensevelir son frère. La sourate rappelle alors le prix d’une vie sauvée.",
   "41": "Après la violence entre frères vient la question du jugement. Les révélations reçues obligent à juger avec justice, même quand la décision déplaît.",
   "51": "Comment rester fidèle à ce qui a été reçu quand des alliés le tournent en dérision ? Le texte invite à choisir ses appuis avec discernement.",
   "67": "Face aux moqueries, le Messager doit transmettre. La nourriture dont Issa et Maryam avaient besoin rappelle leur condition humaine.",
   "87": "La fidélité se traduit aussi à table. On ne s’interdit pas arbitrairement le licite. Un serment délibéré rompu demande réparation.",
   "109": "Être témoin d’un tel signe engage. Allah avertit les disciples qu’après l’avoir reçu, celui qui renierait la foi s’exposerait à un châtiment exceptionnel. Puis Issa témoigne de ce qu’il a enseigné."
  },
  "mots": [
   [
    1,
    "بِٱلْعُقُودِ",
    "ع ق د",
    "Engagements, des liens qu’on accepte d’honorer."
   ],
   [
    8,
    "ٱعْدِلُوا۟",
    "ع د ل",
    "Justice, même envers celui qu’on déteste."
   ],
   [
    114,
    "عِيدًۭا",
    "ع و د",
    "Fête, un signe dont les générations pourront se souvenir."
   ]
  ],
  "lecon": 4
 },
 6: {
  "idee": "Reconnaître Allah comme Créateur conduit Ibrahim à L’adorer seul et interdit d’inventer en Son nom des règles sur Ses dons.",
  "contexte": null,
  "etapes": [
   1,
   74,
   111,
   151
  ],
  "liens": {
   "1": "Les ténèbres et la lumière ont le même Créateur. Comment mettre sur le même plan Celui qui crée et ce qui est créé ? Rien de créé ne Lui est égal.",
   "12": "Puisque tout Lui appartient, le texte précise comment Il traite les créatures. Il S’est prescrit la miséricorde et les rassemblera.",
   "33": "Ce rassemblement concerne même les animaux. L’être humain n’est pas la seule créature dont Allah prend soin.",
   "59": "De peuples entiers, le regard descend jusqu’à une seule feuille. Rien de ce qui nous échappe ne Lui échappe.",
   "74": "Ibrahim examine à son tour ce qu’il voit. Chaque astre disparaît. Il se tourne donc vers Celui qui les a tous créés.",
   "91": "De l’astre qui se couche à l’aube qui se lève, les phénomènes observés deviennent des signes du Créateur.",
   "111": "Les signes ne forcent personne à croire. La poitrine serrée comme en altitude rend sensible la difficulté intérieure d’accueillir la vérité.",
   "136": "Ce refus a des effets concrets. Des hommes répartissent les récoltes entre Allah et des idoles, puis attribuent leurs propres interdits à Allah.",
   "151": "Aux interdits inventés succèdent des obligations précises. Préserver la vie, les biens des orphelins et la justesse des mesures trace un seul chemin.",
   "158": "Ibrahim revient à la fin. Le choix qu’il avait fait devant les astres engage maintenant la prière, la vie et la mort du croyant."
  },
  "mots": [
   [
    76,
    "أَفَلَ",
    "أ ف ل",
    "Disparaître à l’horizon, la limite d’un astre pris pour guide."
   ],
   [
    95,
    "فَالِقُ",
    "ف ل ق",
    "Fendre, ouvrir la graine pour laisser surgir la vie."
   ],
   [
    162,
    "وَنُسُكِى",
    "ن س ك",
    "Rite, ici consacré à Allah comme toute la vie."
   ]
  ],
  "lecon": 3
 },
 7: {
  "idee": "D’Adam aux cités disparues, la différence décisive se voit dans la manière de réagir lorsqu’Allah rappelle une faute.",
  "contexte": null,
  "etapes": [
   1,
   54,
   103,
   157,
   189
  ],
  "liens": {
   "1": "La balance donne du poids aux choix humains. L’histoire d’Adam va montrer comment ces choix se forment.",
   "11": "Iblis justifie son refus par sa prétendue supériorité. Adam et son épouse reconnaissent au contraire avoir été injustes envers eux-mêmes.",
   "26": "Après la nudité découverte au jardin, le vêtement protège le corps. La conscience d’Allah protège aussi des pièges qui ont surpris Adam.",
   "37": "Les conséquences apparaissent dans le dialogue entre les groupes. Depuis les hauteurs, des hommes reconnaissent les uns et les autres à leurs signes.",
   "54": "Comment imaginer ce retour à la vie ? Le vent porte l’eau vers un sol mort qui produit à nouveau des fruits.",
   "59": "À la terre qui reçoit la pluie répond un peuple qui reçoit un avertissement. Ceux qui croient Nouh embarquent et sont sauvés.",
   "65": "Les ‘Ad succèdent au peuple de Nouh. Leur force devait les rendre reconnaissants. Ils s’en servent pour contester Houd.",
   "73": "Après la force des ‘Ad, les demeures taillées dans la roche des Thamoud. Elles ne les protègent pas après qu’ils tuent la chamelle.",
   "80": "Cette fois, le peuple veut expulser ceux qui cherchent à rester purs. Allah sauve Lout et les siens, sauf son épouse.",
   "85": "À Madyan, le refus du message se lit sur la balance du marchand. Donner moins que le poids dû lèse les autres.",
   "94": "Ces histoires permettent de relire la prospérité. Une période facile après la détresse peut encore être une épreuve.",
   "103": "Chez Pharaon, le refus vient du pouvoir. Les magiciens reconnaissent pourtant le signe de Moussa et se prosternent malgré les menaces.",
   "138": "Même ceux qui ont traversé la mer peuvent s’égarer. Pendant l’absence de Moussa, ils prennent un veau pour objet d’adoration.",
   "157": "L’épreuve revient sous une autre forme. Quand les poissons abondent le jour du sabbat, respecter l’interdit devient coûteux.",
   "172": "Le récit d’un peuple s’élargit à toute l’humanité. Le témoignage rendu à Allah empêche de rejeter toute la responsabilité sur ses ancêtres.",
   "189": "La sourate revient à l’écoute demandée au début. Face aux suggestions du mal, chercher refuge auprès d’Allah permet de retrouver son discernement."
  },
  "mots": [
   [
    8,
    "وَٱلْوَزْنُ",
    "و ز ن",
    "Pesée, ce qui donne leur vraie valeur aux actes."
   ],
   [
    26,
    "لِبَاسًۭا",
    "ل ب س",
    "Vêtement, protection du corps et image de la conscience morale."
   ],
   [
    204,
    "وَأَنصِتُوا۟",
    "ن ص ت",
    "Faire silence pour laisser place à l’écoute."
   ]
  ],
  "lecon": 2
 },
 8: {
  "idee": "Après la rencontre des deux troupes, le partage du butin oblige les croyants à reconnaître d’où vient la victoire et à préserver leurs liens.",
  "contexte": [
   1,
   0,
   "Les croyants interrogent le Prophète sur le butin. Avant d’en détailler la répartition, la sourate revient sur leur désaccord et sur la rencontre de Badr."
  ],
  "etapes": [
   1,
   20,
   55
  ],
  "liens": {
   "1": "Avant de dire qui recevra quoi, la sourate demande de réparer les relations que le partage menace.",
   "5": "Pour comprendre cette priorité, retour au moment où certains craignaient la rencontre. Ils ont eux-mêmes eu besoin de secours.",
   "20": "Puisque le secours a été reçu, écouter engage à répondre. Une parole entendue sans effet sur la conduite perd son utilité.",
   "30": "La protection lors de la rencontre rappelle une délivrance antérieure. Les adversaires voulaient retenir, tuer ou expulser le Messager. Leur projet a échoué.",
   "41": "Le récit revient alors au butin. Une part est destinée notamment aux orphelins, aux pauvres et aux voyageurs.",
   "55": "Même dans le conflit, la loyauté compte. Une rupture doit être annoncée clairement et une offre de paix accueillie.",
   "67": "Après le sort des captifs, la sourate montre une autre conséquence du déplacement. Ceux qui ont accueilli les émigrés sont devenus leurs soutiens."
  },
  "mots": [
   [
    1,
    "ٱلْأَنفَالِ",
    "ن ف ل",
    "Butin, ce dont l’attribution suscite une dispute."
   ],
   [
    1,
    "وَأَصْلِحُوا۟",
    "ص ل ح",
    "Réparer, ici rétablir les liens entre les personnes."
   ],
   [
    61,
    "لِلسَّلْمِ",
    "س ل م",
    "Paix, une ouverture à laquelle répondre."
   ]
  ],
  "lecon": 2
 },
 9: {
  "scenes": {
   "25": "Juste avant ce récit, les croyants sont avertis que leurs biens et leurs proches peuvent les retenir. À Hounayn, l’épreuve vient au contraire d’un excès de confiance."
  },
  "idee": "Quand la sécurité, le confort ou le prestige sont en jeu, les actes révèlent la sincérité des engagements et le repentir reste possible.",
  "contexte": [
   40,
   4663,
   "Dans la grotte, Abou Bakr craint que leurs poursuivants ne les aperçoivent. Le Prophète le rassure en lui rappelant la présence d’Allah."
  ],
  "etapes": [
   1,
   38,
   73,
   111
  ],
  "liens": {
   "1": "Le texte distingue les groupes qui ont rompu leurs pactes de ceux qui les ont respectés. Pour ces derniers, la parole donnée tient jusqu’au terme prévu.",
   "17": "Après la fidélité aux traités, la fidélité dans le culte. Donner à boire aux pèlerins ne dispense pas de s’engager quand cela coûte.",
   "25": "À Hounayn, les croyants se croient forts parce qu’ils sont nombreux. Ils fuient pourtant, puis Allah leur rend la quiétude. Leur nombre ne garantissait rien.",
   "38": "La grotte renverse la scène de Hounayn. Avec un seul compagnon, le Prophète garde confiance. La multitude n’avait pas suffi, la solitude apparente n’empêche pas le secours.",
   "60": "Certains critiquent la distribution selon ce qu’ils reçoivent. Le verset 60 recentre la décision sur huit catégories de bénéficiaires.",
   "73": "Comme pour les dons, le geste visible peut tromper. Certains restent par confort, d’autres pleurent de ne pouvoir partir faute de moyens.",
   "100": "Même un édifice religieux peut diviser. Bâtir au bord d’une falaise qui s’effondre représente la fragilité d’un projet fondé sur la tromperie.",
   "111": "À l’inverse des faux prétextes, les trois hommes affrontent leur faute. La terre semble se resserrer autour d’eux, image de leur détresse. Allah accueille leur repentir."
  },
  "mots": [
   [
    26,
    "سَكِينَتَهُۥ",
    "س ك ن",
    "Quiétude, le calme rendu après la panique."
   ],
   [
    118,
    "ضَاقَتْ",
    "ض ي ق",
    "Étroitesse, l’angoisse qui rend le monde trop petit."
   ],
   [
    118,
    "تَابَ",
    "ت و ب",
    "Revenir, le retour du croyant rendu possible par l’accueil d’Allah."
   ]
  ],
  "lecon": 5
 },
 10: {
  "idee": "La confiance véritable se reconnaît à terre, quand le danger qui nous faisait prier en mer est passé.",
  "contexte": null,
  "etapes": [
   1,
   31,
   71,
   94
  ],
  "liens": {
   "1": "Le calcul des années repose sur des cycles visibles. Ce même Créateur annonce le retour que certains jugent impossible.",
   "11": "En mer, ceux qui doutaient se tournent vers Allah seul. Sauvés, ils oublient leur promesse.",
   "31": "Ils reconnaissent pourtant Celui qui les nourrit. La question devient alors celle de la cohérence de leur conduite.",
   "57": "Le Livre contesté propose un remède à cette contradiction en soignant les doutes du cœur.",
   "71": "Nouh illustre cette assurance. Malgré l’hostilité des siens, il continue à les avertir sans attendre de salaire.",
   "75": "Pharaon attend de se noyer pour déclarer sa foi. La question du moment où l’on croit devient décisive.",
   "94": "Le peuple de Younous, lui, croit à temps. Le châtiment est écarté et sa vie se poursuit."
  },
  "mots": [
   [
    22,
    "دَعَوُا۟",
    "د ع و",
    "Invoquer, ici sans autre recours."
   ],
   [
    57,
    "وَشِفَآءٌۭ",
    "ش ف ي",
    "Guérison, qui touche ici les cœurs."
   ],
   [
    98,
    "كَشَفْنَا",
    "ك ش ف",
    "Lever, écarter un châtiment qui menaçait."
   ]
  ],
  "lecon": 1
 },
 11: {
  "idee": "Rester droit comme Allah le demande, c’est continuer à faire le bien même quand ses proches ou tout un peuple refusent de suivre.",
  "contexte": null,
  "etapes": [
   1,
   25,
   69,
   84,
   100
  ],
  "liens": {
   "1": "Le contraste entre ceux qui voient et ceux qui restent aveugles évoque deux manières de recevoir le même avertissement.",
   "25": "Le fils de Nouh voit la montée des eaux mais se fie à une montagne. Même son père ne peut le sauver.",
   "50": "Après la montagne, une autre fausse sécurité apparaît, la puissance des ‘Ad. Houd s’en remet au Seigneur qui les gouverne.",
   "61": "Les Thamoud réclament un signe puis tuent la chamelle. Le délai de trois jours rend l’avertissement imminent.",
   "69": "Les messagers venus annoncer le jugement du peuple de Lout rassurent d’abord Ibrahim et annoncent la naissance d’Ishaq.",
   "77": "Les mêmes visiteurs arrivent chez Lout. Celui qui voulait protéger ses hôtes apprend qu’ils sont venus le sauver.",
   "84": "À Madyan, la droiture demandée prend une mesure concrète. Chouayb refuse de pratiquer lui-même ce qu’il interdit aux autres.",
   "96": "Après les intérêts marchands, l’autorité politique égare aussi. Pharaon entraîne son peuple jusque dans le Feu.",
   "100": "Ces récits soutiennent le cœur du Prophète. Tenir bon passe désormais par la prière et les bonnes actions qui effacent les mauvaises."
  },
  "mots": [
   [
    43,
    "يَعْصِمُنِى",
    "ع ص م",
    "Protéger, ce que la montagne ne peut faire."
   ],
   [
    88,
    "ٱلْإِصْلَـٰحَ",
    "ص ل ح",
    "Réformer, dans la mesure de ses capacités."
   ],
   [
    112,
    "فَٱسْتَقِمْ",
    "ق و م",
    "Rester droit, maintenir une conduite dans la durée."
   ]
  ],
  "lecon": 1
 },
 12: {
  "scenes": {
   "7": "La crainte de Ya‘qoub se précise. Les frères de Youssouf veulent l’attention de leur père pour eux seuls. Ils jettent Youssouf dans un puits. Une caravane le recueille et l’emmène en Égypte.",
   "21": "La femme qui cherche à séduire Youssouf le poursuit vers la porte. Devant son mari, elle accuse Youssouf d’avoir voulu lui faire du mal.",
   "43": "Le roi voit sept vaches maigres dévorer sept vaches grasses. Youssouf annonce sept années de récoltes suivies de sept années de disette."
  },
  "idee": "Ce que Youssouf ne comprend pas au fond du puits prend sens quand il peut enfin retrouver ses frères et leur pardonner.",
  "contexte": [
   4,
   0,
   "Youssouf confie un rêve à son père. Garde en mémoire le nombre d’étoiles et les deux autres astres. La scène finale éclairera la première."
  ],
  "etapes": [
   1,
   21,
   36,
   58,
   83
  ],
  "liens": {
   "1": "Ya‘qoub comprend que le rêve annonce un avenir particulier. Il craint surtout la réaction des frères.",
   "7": "Les frères présentent à leur père une chemise tachée de faux sang. Ils veulent lui faire croire qu’un loup a dévoré Youssouf. Ya‘qoub ne se laisse pas convaincre.",
   "21": "En Égypte, une autre chemise révèle cette fois la vérité. Déchirée par derrière, elle indique que Youssouf cherchait à fuir.",
   "36": "Malgré cet indice, il est emprisonné. Ses compagnons lui font confiance, ce qui lui permet de parler d’Allah avant d’expliquer leurs rêves.",
   "43": "L’un des anciens détenus se souvient de lui. Youssouf traduit le rêve du roi en un plan pour traverser la famine.",
   "58": "La famine fait venir ses frères. Ils dépendent maintenant de celui qu’ils avaient abandonné, sans le reconnaître.",
   "83": "La disparition du second fils ravive le premier chagrin. Ya‘qoub garde espoir et Youssouf choisit de pardonner.",
   "99": "Les onze étoiles, le soleil et la lune prennent sens quand sa famille réunie s’incline devant lui.",
   "102": "La fin invite à relire tout le parcours. Le puits et la prison étaient des impasses apparentes dont Allah a fait des étapes."
  },
  "mots": [
   [
    5,
    "كَيْدًا",
    "ك ي د",
    "Ruse, projet qu’on prépare à l’insu d’autrui."
   ],
   [
    18,
    "فَصَبْرٌۭ",
    "ص ب ر",
    "Patience, ici sans vengeance ni désespoir."
   ],
   [
    92,
    "تَثْرِيبَ",
    "ث ر ب",
    "Reproche, auquel Youssouf renonce malgré son pouvoir."
   ]
  ],
  "lecon": 2
 },
 13: {
  "idee": "Comme l’eau utile qui demeure après la disparition de l’écume, la vérité se reconnaît à ce qui reste et porte du fruit.",
  "contexte": null,
  "etapes": [
   1,
   5,
   19
  ],
  "liens": {
   "1": "Une même pluie nourrit des fruits différents. De même, les hommes ne répondent pas tous de la même façon au rappel.",
   "5": "L’écume occupe la surface du torrent, puis disparaît. L’eau qui profite aux gens reste, comme la vérité face au faux.",
   "19": "Ce qui reste se voit dans les liens entretenus, les promesses tenues et le mal repoussé par le bien.",
   "30": "À ceux qui réclament encore un miracle, la fin rappelle que le Messager transmet et qu’Allah juge de la réponse."
  },
  "mots": [
   [
    17,
    "زَبَدًۭا",
    "ز ب د",
    "Écume, ce qui attire le regard puis disparaît."
   ],
   [
    17,
    "فَيَمْكُثُ",
    "م ك ث",
    "Demeurer, rester utile une fois l’agitation passée."
   ],
   [
    28,
    "بِذِكْرِ",
    "ذ ك ر",
    "Rappel, présence d’Allah à l’esprit."
   ]
  ],
  "lecon": 1
 },
 14: {
  "idee": "La gratitude donne des racines à la foi et la fait fructifier jusque dans la vie de ceux qui viennent après nous.",
  "contexte": null,
  "etapes": [
   1,
   9,
   24
  ],
  "liens": {
   "1": "La lumière représente une direction devenue visible pour qui ne savait plus où aller.",
   "5": "Moussa rend cette image concrète en rappelant le passage de l’oppression à la liberté.",
   "9": "Certains refusent pourtant qu’un homme comme eux les guide. Les messagers répondent qu’ils dépendent eux aussi d’Allah.",
   "22": "Au Jugement, Satan reconnaît avoir seulement invité. Ceux qui l’ont suivi découvrent la part de leur propre décision.",
   "24": "À l’invitation trompeuse s’oppose la parole vraie. Comme un arbre bien enraciné, elle produit régulièrement des actes utiles.",
   "35": "Dans une vallée sans culture, Ibrahim demande des fruits pour sa famille et surtout des descendants fidèles à la prière.",
   "42": "La demande de pardon d’Ibrahim prépare la scène du Jugement. Le délai accordé aux injustes ne signifie pas que leurs actes sont oubliés."
  },
  "mots": [
   [
    7,
    "شَكَرْتُمْ",
    "ش ك ر",
    "Gratitude, reconnaître de qui vient le bien."
   ],
   [
    24,
    "أَصْلُهَا",
    "أ ص ل",
    "Racine, appui invisible qui fait tenir l’arbre."
   ],
   [
    40,
    "ذُرِّيَّتِى",
    "ذ ر ر",
    "Descendance, ceux que la prière embrasse au-delà de soi."
   ]
  ],
  "lecon": 1
 },
 15: {
  "idee": "Quand les moqueries pèsent au Prophète, Allah lui rappelle qu’Il veille sur le message et lui indique comment tenir bon.",
  "contexte": null,
  "etapes": [
   1,
   26,
   51
  ],
  "liens": {
   "1": "Ceux qui se moquent réclament des anges. La conservation du Rappel ne dépend pourtant pas de leur approbation.",
   "16": "La protection du Livre se prolonge par le regard sur le ciel et l’eau dont personne ne maîtrise les réserves.",
   "26": "Après les ressources offertes à l’homme vient son origine. Iblis réduit Adam à sa matière et refuse l’ordre d’Allah.",
   "45": "À l’hostilité d’Iblis répond une scène de paix. Au Paradis, même le ressentiment a disparu des cœurs.",
   "51": "Miséricorde et jugement vont se croiser chez les mêmes visiteurs. Chez Ibrahim, ils annoncent une naissance malgré son âge.",
   "61": "Chez Lout, leur venue signifie le départ des siens avant la destruction de la cité.",
   "78": "Les maisons creusées dans le roc n’ont pas davantage protégé les habitants d’Al-Hijr.",
   "85": "Après ces refus, le texte revient à la peine du Prophète. La louange et la prosternation lui donnent une réponse aux moqueries."
  },
  "mots": [
   [
    9,
    "لَحَـٰفِظُونَ",
    "ح ف ظ",
    "Préserver, ici le Rappel lui-même."
   ],
   [
    56,
    "يَقْنَطُ",
    "ق ن ط",
    "Désespérer, perdre de vue la miséricorde."
   ],
   [
    97,
    "يَضِيقُ",
    "ض ي ق",
    "Se serrer, image de la peine ressentie."
   ]
  ],
  "lecon": 1
 },
 16: {
  "idee": "Reconnaître les dons d’Allah change la manière de recevoir un enfant, de tenir parole et de répondre à un adversaire.",
  "contexte": null,
  "etapes": [
   1,
   22,
   63,
   90
  ],
  "liens": {
   "1": "Du lait au transport, un seul animal rend de multiples services. Compter ces dons dépasse nos capacités.",
   "22": "Les dons sont visibles, mais le message qui en révèle la source est accueilli comme un bien ou écarté comme une vieille histoire.",
   "41": "Certains quittent leur maison pour leur foi. Même les ombres qui s’inclinent illustrent la soumission de la création.",
   "51": "Quelle contradiction de prêter à Allah des filles quand on accueille soi-même leur naissance avec honte ! La sourate condamne ce jugement.",
   "63": "Le lait et le miel ramènent aux dons reçus sans les avoir fabriqués nous-mêmes. L’abeille suit l’inspiration de son Seigneur.",
   "84": "Ces dons engagent la responsabilité. Chaque peuple sera confronté au témoignage de son messager.",
   "90": "Défaire son fil après l’avoir solidement tissé, c’est détruire par un serment trompeur la confiance patiemment construite.",
   "101": "La parole arrachée sous contrainte est distinguée du reniement choisi. Allah connaît la conviction du cœur.",
   "112": "La faim et la peur enveloppent la cité comme un vêtement. Elle mesure alors la valeur de la sécurité perdue.",
   "120": "À l’ingratitude de la cité répond la reconnaissance d’Ibrahim. Inviter à sa voie demande de parler avec sagesse."
  },
  "mots": [
   [
    18,
    "نِعْمَةَ",
    "ن ع م",
    "Bienfait, dont le compte nous échappe."
   ],
   [
    68,
    "وَأَوْحَىٰ",
    "و ح ي",
    "Inspirer, ici guider l’abeille dans son activité."
   ],
   [
    92,
    "نَقَضَتْ",
    "ن ق ض",
    "Défaire, annuler soi-même un travail accompli."
   ]
  ],
  "lecon": 1
 },
 17: {
  "idee": "Le voyage nocturne ouvre une sourate où la dignité donnée à l’être humain l’oblige à répondre de ses propres actes.",
  "contexte": null,
  "etapes": [
   1,
   22,
   40,
   78
  ],
  "liens": {
   "1": "Après le voyage du serviteur d’Allah, le Livre donné à Moussa rappelle qu’un peuple répond de ce qu’il en fait.",
   "9": "De l’histoire collective, le regard passe à chacun. Le livre ouvert rend visibles des actes qu’on ne peut attribuer au voisin.",
   "22": "Le premier lieu de cette responsabilité est la maison. Abaisser l’aile devant ses parents âgés signifie les traiter avec douceur.",
   "40": "Le cercle s’élargit au monde entier. Même ce dont nous ne comprenons pas la louange glorifie Allah.",
   "61": "Une exception éclaire le danger de l’orgueil. Iblis refuse de s’incliner devant celui qu’Allah a honoré.",
   "66": "L’homme honoré reste dépendant. En pleine mer, il appelle Celui qu’il oublie parfois une fois revenu à terre.",
   "78": "Pour maintenir cette relation hors du danger, les prières rythment la journée et une partie de la nuit.",
   "85": "Le peu de savoir reçu sur l’Esprit invite à l’humilité. Exiger un prodige à volonté inverse le rôle du messager.",
   "101": "Moussa avait déjà présenté neuf signes. Leur nombre n’a pas empêché Pharaon de s’obstiner.",
   "105": "Le Coran est transmis peu à peu pour être récité avec soin. Ceux qui le reconnaissent répondent en se prosternant."
  },
  "mots": [
   [
    1,
    "أَسْرَىٰ",
    "س ر ي",
    "Voyager de nuit, ici par la volonté d’Allah."
   ],
   [
    24,
    "وَٱخْفِضْ",
    "خ ف ض",
    "Abaisser, image d’une tendresse sans domination."
   ],
   [
    70,
    "كَرَّمْنَا",
    "ك ر م",
    "Honorer, dignité accordée aux enfants d’Adam."
   ]
  ],
  "lecon": 1
 },
 18: {
  "scenes": {
   "60": "Le compagnon de Moussa abîme le bateau de pauvres gens, tue un garçon puis relève gratuitement un mur. Moussa proteste à chaque étape. Le serviteur explique ensuite qu’il n’a pas agi de sa propre initiative."
  },
  "idee": "La foi des jeunes, les jardins, le voyage de Moussa et le pouvoir de Dhoul-Qarnayn révèlent combien nos premières impressions sont fragiles.",
  "contexte": [
   22,
   0,
   "Les gens discutent du nombre des jeunes de la Caverne. Le texte écarte les conjectures et réoriente le regard vers leur foi."
  ],
  "etapes": [
   1,
   27,
   60,
   83
  ],
  "liens": {
   "1": "La beauté du monde met nos choix à l’épreuve. Les jeunes vont quitter ce qui paraît sûr pour préserver leur foi.",
   "9": "La caverne devient un refuge. Leur réveil après des siècles rend concevable la résurrection que d’autres contestent.",
   "27": "Comme ces jeunes réunis par leur foi, le Prophète est invité à choisir ses compagnons sans se laisser séduire par le prestige.",
   "32": "Le propriétaire confond abondance et sécurité. Son compagnon l’invite à reconnaître que la force vient d’Allah avant que le jardin ne disparaisse.",
   "45": "Les débris emportés par le vent étendent le sort du jardin à toute richesse. Seules les œuvres gardent leur valeur.",
   "50": "Iblis avait méprisé Adam. Le prendre pour protecteur revient à confier sa sécurité à un ennemi.",
   "60": "Moussa découvre ce qui lui échappait. Une avarie préserve le bateau d’une saisie. Pour le garçon, le serviteur évoque les parents croyants et l’espoir d’un enfant meilleur. Le mur protège le trésor de deux orphelins.",
   "83": "Après les limites du savoir, celles du pouvoir. Dhoul-Qarnayn sait que même sa barrière finira par tomber quand Allah le voudra.",
   "99": "La chute de la barrière annonce le rassemblement. Croire avoir réussi ne suffit pas si l’on a perdu de vue Celui qu’on doit rencontrer."
  },
  "mots": [
   [
    10,
    "ٱلْكَهْفِ",
    "ك ه ف",
    "Caverne, un refuge à l’écart du pouvoir."
   ],
   [
    10,
    "رَشَدًۭا",
    "ر ش د",
    "Juste orientation, même sans connaître l’issue."
   ],
   [
    68,
    "تَصْبِرُ",
    "ص ب ر",
    "Patience, ici suspendre son jugement faute de savoir."
   ]
  ],
  "lecon": 2
 },
 19: {
  "scenes": {
   "1": "Zakariya craint pour les siens après lui. Il demande un héritier qui poursuivra sa mission, alors que son épouse est stérile et qu’il est déjà très âgé.",
   "41": "Ibrahim appelle plusieurs fois son père avec tendresse. Il lui explique que les idoles n’entendent pas, ne voient pas et ne peuvent lui venir en aide."
  },
  "idee": "Les naissances de Yahya et d’Issa préparent la réponse à celui qui doute de renaître après sa mort.",
  "contexte": [
   2,
   0,
   "Au début, Zakariya prie à voix basse. La réponse à cet homme âgé prépare une seconde annonce, celle que Maryam va recevoir."
  ],
  "etapes": [
   1,
   41,
   59,
   88
  ],
  "liens": {
   "1": "Zakariya ne cache ni ses forces déclinantes ni sa crainte pour l’avenir. Allah lui annonce Yahya et rappelle qu’Il l’a déjà créé lui-même.",
   "16": "Après un couple qui ne pouvait espérer d’enfant, une naissance sans père. Issa prend la parole pour défendre Maryam et se présente comme serviteur d’Allah.",
   "41": "Du fils qui parle au berceau, on passe au fils qui parle à son père. Malgré les menaces, Ibrahim lui souhaite la paix.",
   "51": "Après le rejet familial, d’autres liens apparaissent. Moussa reçoit l’appui de son frère et Ismaïl veille à la prière des siens.",
   "59": "Une génération pieuse ne garantit pas la suivante. À ceux qui ont négligé la prière, le repentir ouvre encore le retour.",
   "66": "La question des naissances revient. Celui qui s’étonne de sortir vivant de terre oublie qu’il a déjà été créé alors qu’il n’était rien.",
   "88": "Attribuer un enfant au Tout Miséricordieux est présenté comme un bouleversement cosmique. Même Issa, né sans père, se tient devant Allah comme serviteur."
  },
  "mots": [
   [
    3,
    "خَفِيًّۭا",
    "خ ف ي",
    "Discret, un appel qu’Allah entend même à voix basse."
   ],
   [
    4,
    "وَهَنَ",
    "و ه ن",
    "Faiblir, jusque dans les os de Zakariya."
   ],
   [
    9,
    "هَيِّنٌۭ",
    "ه و ن",
    "Facile, pour Celui qui a déjà créé à partir de rien."
   ]
  ],
  "lecon": 0
 },
 20: {
  "idee": "Le rappel soutient le Prophète comme il a soutenu Moussa dans sa peur et relevé Adam après son oubli.",
  "contexte": null,
  "etapes": [
   1,
   42,
   83,
   115
  ],
  "liens": {
   "1": "Le Coran n’est pas descendu pour accabler le Prophète. L’histoire de Moussa montre comment un ordre difficile s’accompagne de soutien.",
   "9": "Venu chercher du feu, Moussa reçoit une mission. Il demande de pouvoir parler clairement et d’être épaulé par Haroun.",
   "37": "Avant de l’envoyer, Allah lui rappelle un secours ancien. Le fleuve où sa mère l’avait confié ne les a pas séparés pour toujours.",
   "42": "Rassurés, les deux frères doivent parler avec douceur même devant Pharaon. Sa puissance ne le prive pas d’une occasion d’écouter.",
   "57": "Ceux que Pharaon avait réunis pour vaincre Moussa reconnaissent le signe. Ils refusent de renier leur foi malgré ses menaces.",
   "77": "Le passage s’ouvre aux croyants et se referme sur leurs poursuivants. La délivrance est suivie d’un avertissement contre l’ingratitude.",
   "83": "L’avertissement prend sens quand le peuple adore un veau qui mugit mais ne répond pas. Moussa confronte As-Samiri.",
   "99": "Le récit devient un rappel pour l’auditeur. Même les montagnes, symboles de stabilité, disparaîtront au rassemblement.",
   "115": "Le peuple de Moussa avait oublié. Adam aussi, trompé par la promesse de durer toujours. Allah accueille son retour et lui indique la voie.",
   "128": "Pour entretenir cette mémoire, la fin conseille au Prophète de persévérer dans la prière avec les siens."
  },
  "mots": [
   [
    2,
    "لِتَشْقَىٰٓ",
    "ش ق و",
    "Souffrir, ce que la révélation ne vise pas."
   ],
   [
    25,
    "ٱشْرَحْ",
    "ش ر ح",
    "Ouvrir la poitrine, donner l’assurance nécessaire."
   ],
   [
    115,
    "فَنَسِىَ",
    "ن س ي",
    "Oublier, ici perdre de vue un engagement."
   ]
  ],
  "lecon": 1
 },
 21: {
  "idee": "Les prophètes connaissent des détresses différentes mais tous invoquent le même Seigneur, capable de rendre la vie et de répondre.",
  "contexte": null,
  "etapes": [
   1,
   48,
   74,
   92
  ],
  "liens": {
   "1": "Le compte approche alors que certains écoutent en jouant. Leur distraction introduit la question du sérieux de la création.",
   "16": "Un monde créé avec un but ne relève pas du jeu. Plusieurs maîtres rivaux auraient détruit son ordre.",
   "30": "L’eau rend visible la vie reçue. Même les messagers meurent et chacun est éprouvé autant par le bonheur que par la peine.",
   "48": "Pour discerner ces épreuves, Moussa et Haroun ont reçu une lumière qui permet de s’orienter.",
   "51": "Ibrahim met ce discernement en pratique. Il invite les siens à interroger la grande idole. Ils reconnaissent eux-mêmes que les statues ne parlent pas.",
   "74": "Ce Dieu qui entend répond à Ayyoub malade, à Younous dans les ténèbres et à Zakariya sans enfant.",
   "92": "Ces prières différentes montrent l’unité des messagers. La mission de Muhammad est présentée comme une miséricorde pour les mondes."
  },
  "mots": [
   [
    1,
    "غَفْلَةٍۢ",
    "غ ف ل",
    "Insouciance, vivre comme si le compte était loin."
   ],
   [
    48,
    "ٱلْفُرْقَانَ",
    "ف ر ق",
    "Discernement, distinguer le juste du faux."
   ],
   [
    107,
    "رَحْمَةًۭ",
    "ر ح م",
    "Miséricorde, portée de la mission du Prophète."
   ]
  ],
  "lecon": 1
 },
 22: {
  "idee": "Le pèlerinage rassemble des hommes qui devront tous revenir devant Allah et dont Il regarde la piété jusque dans le sacrifice.",
  "contexte": null,
  "etapes": [
   1,
   26,
   38,
   58
  ],
  "liens": {
   "1": "Pour comprendre comment les morts revivront, observons un sol desséché qui se soulève et reverdit sous la pluie.",
   "8": "Adorer au bord d’une pente, c’est garder un équilibre précaire. Le premier revers fait basculer celui qui ne croit que dans la facilité.",
   "17": "Face aux divisions, le sanctuaire rappelle une égalité concrète entre celui qui y réside et celui qui vient de loin.",
   "26": "Ibrahim appelle donc les gens à venir. De l’animal sacrifié, la viande nourrit les pauvres. C’est la piété qui parvient à Allah.",
   "38": "Après le lieu de pèlerinage viennent d’autres lieux de culte. Le texte évoque ceux qui ont été expulsés pour avoir confessé leur foi.",
   "49": "Devant l’opposition, le Messager avertit. Le délai avant le jugement ne rend pas l’avertissement moins vrai.",
   "58": "Ce délai n’efface pas les sacrifices de ceux qui ont quitté leur foyer. Allah promet de pourvoir à leurs besoins.",
   "67": "Celui qui fait vivre la terre est opposé aux idoles incapables de créer une seule mouche ou de lui reprendre ce qu’elle emporte."
  },
  "mots": [
   [
    1,
    "ٱتَّقُوا۟",
    "و ق ي",
    "Prémunissez-vous, une vigilance face au Jour annoncé."
   ],
   [
    32,
    "شَعَـٰٓئِرَ",
    "ش ع ر",
    "Symboles, rites visibles qui rappellent Allah."
   ],
   [
    32,
    "ٱلْقُلُوبِ",
    "ق ل ب",
    "Cœurs, lieu où les rites prennent leur sens."
   ]
  ],
  "lecon": 1
 },
 23: {
  "idee": "La réussite annoncée au début se construit dans la prière, la fidélité et les actes qu’on ne pourra plus refaire après la mort.",
  "contexte": null,
  "etapes": [
   1,
   23,
   51,
   93
  ],
  "liens": {
   "1": "Le portrait commence et finit par la prière. Entre les deux, il inclut les paroles évitées, la pudeur et les engagements tenus.",
   "12": "Ceux qui prient dépendent d’Allah depuis leur formation et jusque dans l’eau qu’ils boivent.",
   "23": "L’eau qui fait vivre porte aussi l’arche où Nouh et les croyants trouvent refuge.",
   "31": "Après Nouh revient la même objection. Des hommes qui mangent comme nous pourraient-ils nous guider ? Leur humanité ne contredit pas leur mission.",
   "45": "Pharaon méprise lui aussi deux messagers humains. Puis Issa et sa mère sont présentés ensemble comme un signe.",
   "51": "Les messagers eux-mêmes mangent et agissent. Le vrai signe de réussite est de se hâter vers le bien, pas d’accumuler des biens.",
   "78": "Leurs interlocuteurs reconnaissent qu’Allah possède la terre. Celui qui l’a créée a donc le pouvoir de les ramener à la vie.",
   "93": "À la mort, celui qui voudrait revenir pour bien agir rencontre une barrière. La prière finale demande pardon pendant qu’il est encore temps."
  },
  "mots": [
   [
    1,
    "أَفْلَحَ",
    "ف ل ح",
    "Réussir, résultat que les versets suivants précisent."
   ],
   [
    2,
    "خَـٰشِعُونَ",
    "خ ش ع",
    "Recueillement, humilité au cœur de la prière."
   ],
   [
    10,
    "ٱلْوَٰرِثُونَ",
    "و ر ث",
    "Hériter, recevoir le Paradis comme demeure."
   ]
  ],
  "lecon": 1
 },
 24: {
  "scenes": {
   "35": "Le verset compare la lumière à une lampe dans une niche, derrière un verre brillant comme un astre. L’huile semble prête à éclairer avant même que le feu la touche."
  },
  "idee": "La lumière de la foi éclaire ce que nous faisons des secrets, de la réputation et de l’intimité des autres.",
  "contexte": [
   11,
   4750,
   "Au retour d’une expédition, Aïcha est visée par une calomnie. Les versets 11 à 20 interpellent aussi ceux qui ont relayé le récit sans preuve."
  ],
  "etapes": [
   1,
   27,
   35,
   47
  ],
  "liens": {
   "1": "La gravité d’une accusation explique pourquoi la parole d’une seule personne ne suffit pas à établir les faits.",
   "11": "À défaut de témoins, chacun pouvait arrêter la rumeur en refusant de répéter ce qu’il ignorait.",
   "27": "Avant même la parole vient le regard. Demander à entrer laisse à l’autre le choix d’être vu.",
   "35": "La niche abrite la lampe et le verre en diffuse l’éclat. Cette lumière qui s’ajoute à la lumière rend sensible la clarté du guide divin.",
   "47": "Cette clarté se vérifie dans un litige. Accepter le jugement seulement quand il nous avantage trahit une fidélité conditionnelle.",
   "58": "Le principe revient jusque chez soi. Même les familiers doivent respecter les moments où l’on se dévêt."
  },
  "mots": [
   [
    11,
    "بِٱلْإِفْكِ",
    "أ ف ك",
    "Calomnie, une réalité renversée par un mensonge."
   ],
   [
    30,
    "يَغُضُّوا۟",
    "غ ض ض",
    "Baisser, retenir volontairement son regard."
   ],
   [
    35,
    "نُورُ",
    "ن و ر",
    "Lumière, ce qui rend la direction visible."
   ]
  ],
  "lecon": 1
 },
 25: {
  "idee": "Le Coran apprend à distinguer le vrai du faux jusque dans le choix d’un ami ou la réponse à une provocation.",
  "contexte": null,
  "etapes": [
   1,
   21,
   45,
   63
  ],
  "liens": {
   "1": "Manger et faire ses courses n’empêchent pas de transmettre le message. Les messagers précédents le faisaient aussi.",
   "21": "Le refus peut venir d’une amitié. Au Jugement, se mordre les mains traduit le regret d’avoir laissé un ami détourner du rappel.",
   "35": "Les ruines rendent déjà visible ce que ce regret signifie pour tout un peuple.",
   "45": "Face aux ruines, l’ombre et l’eau montrent au contraire ce qui soutient la vie jour après jour.",
   "63": "Le discernement devient visible dans une démarche humble et une réponse paisible à qui provoque."
  },
  "mots": [
   [
    1,
    "ٱلْفُرْقَانَ",
    "ف ر ق",
    "Discernement, capacité de distinguer."
   ],
   [
    30,
    "مَهْجُورًۭا",
    "ه ج ر",
    "Délaisser, laisser le Coran sans effet sur soi."
   ],
   [
    63,
    "هَوْنًۭا",
    "ه و ن",
    "Douceur, ici dans la démarche."
   ]
  ],
  "lecon": 1
 },
 26: {
  "idee": "Les mêmes refus se répètent devant les messagers, mais la vérité de leur parole se reconnaît aussi à leur conduite.",
  "contexte": [
   214,
   4971,
   "Chargé d’avertir ses proches, le Prophète les rassemble sur le mont Safa. Abou Lahab le rejette devant les siens."
  ],
  "etapes": [
   1,
   69,
   123,
   192
  ],
  "liens": {
   "1": "Le Prophète souffre de ne pas convaincre. Les récits vont montrer ce qui dépend de lui et ce qui lui échappe.",
   "10": "Même face à Pharaon, les magiciens changent de camp. Leur foi naît là où Moussa rencontrait le plus d’opposition.",
   "69": "Ibrahim pose un autre critère. Les statues entendent-elles les prières ? Lui se tourne vers Celui qui nourrit et guérit.",
   "105": "Si Allah connaît chacun, Nouh ne peut exclure ceux que les notables méprisent.",
   "123": "Ce mépris des faibles réapparaît dans les monuments et la brutalité des ‘Ad.",
   "141": "Après les monuments, les maisons dans le roc. La vraie épreuve des Thamoud tient pourtant au partage de l’eau.",
   "160": "À la violence exercée contre la chamelle succède la menace d’expulser Lout parce qu’il désapprouve les siens.",
   "176": "La justice se mesure aussi dans un échange où l’acheteur peut être trompé.",
   "192": "Le refrain des messagers éclaire la source du Coran. L’Esprit fidèle le dépose sur le cœur du Prophète.",
   "213": "La fin distingue ceux qui disent sans faire des poètes croyants dont les actes confirment les paroles."
  },
  "mots": [
   [
    3,
    "بَـٰخِعٌۭ",
    "ب خ ع",
    "Se consumer, image d’un chagrin excessif."
   ],
   [
    107,
    "أَمِينٌۭ",
    "أ م ن",
    "Digne de confiance, qualité revendiquée par le messager."
   ],
   [
    224,
    "وَٱلشُّعَرَآءُ",
    "ش ع ر",
    "Poètes, ici jugés sur le rapport entre paroles et actes."
   ]
  ],
  "lecon": 1
 },
 27: {
  "scenes": {
   "15": "La huppe rapporte que la reine et son peuple adorent le soleil. Soulayman vérifie la nouvelle par une lettre. La reine consulte ses conseillers et se rend auprès de lui."
  },
  "idee": "La reine de Saba accepte de revoir son jugement, tandis que d’autres s’obstinent devant des signes qu’ils reconnaissent.",
  "contexte": null,
  "etapes": [
   1,
   15,
   45,
   82
  ],
  "liens": {
   "1": "Le guide profite à ceux qui admettent qu’ils auront à répondre de leurs choix.",
   "7": "Pharaon fournit le contre-exemple. Il rejette des signes dont les siens ont pourtant acquis la certitude.",
   "15": "À l’inverse, Soulayman remercie Allah d’entendre une fourmi. La reine, trompée par un sol de verre, reconnaît elle aussi sa méprise et se soumet à Allah.",
   "45": "À Saba, une reine consulte. Chez les Thamoud, neuf hommes se concertent pour éliminer Salih. Leur complot se retourne contre eux.",
   "54": "Lout est lui aussi menacé par les siens. Ceux qui voulaient l’expulser ne décident finalement pas du sort de sa famille.",
   "59": "Ces délivrances répondent à la question. C’est Allah qui secourt celui qui L’appelle dans la détresse.",
   "67": "Celui qui crée et secourt peut aussi recommencer la création. Ignorer la date du retour ne le rend pas impossible.",
   "82": "Les montagnes paraissent immobiles et passent comme des nuages. Même nos repères les plus solides changeront."
  },
  "mots": [
   [
    18,
    "ٱلنَّمْلِ",
    "ن م ل",
    "Fourmis, une communauté avertie du danger par l’une des siennes."
   ],
   [
    19,
    "أَشْكُرَ",
    "ش ك ر",
    "Remercier, ici par une œuvre qui plaît à Allah."
   ],
   [
    44,
    "وَأَسْلَمْتُ",
    "س ل م",
    "Se soumettre, avec Soulayman au même Seigneur."
   ]
  ],
  "lecon": 1
 },
 28: {
  "idee": "Allah fait grandir Moussa chez celui qui voulait sa perte et montre ainsi que le pouvoir visible ne décide pas de tout.",
  "contexte": null,
  "etapes": [
   1,
   22,
   43,
   76
  ],
  "liens": {
   "1": "Diviser les habitants permet à Pharaon de maintenir un groupe dans la faiblesse. C’est de ce groupe que viendra Moussa.",
   "7": "Le fleuve redouté conduit le bébé chez son ennemi. Son refus des nourrices le ramène ensuite à sa mère.",
   "14": "Devenu fort, Moussa porte un coup mortel. Sa force ne le préserve ni du regret ni de la fuite.",
   "22": "À Madyan, il emploie cette fois sa force pour aider. Ce service lui ouvre un foyer.",
   "29": "Celui qui avait fui reçoit l’ordre de retourner devant Pharaon. Haroun l’accompagnera.",
   "43": "Le Prophète n’assistait pas à ces scènes. Leur transmission ramène à la question de l’accueil du Coran.",
   "57": "Certains craignent de perdre leur territoire en suivant le guide. Le sanctuaire où affluent les fruits rappelle d’où vient leur sécurité.",
   "76": "Qaroun croyait sa richesse acquise par son seul savoir. Quand la terre l’engloutit, ceux qui l’enviaient comprennent leur erreur.",
   "83": "Pharaon dominait par la force et Qaroun par la richesse. La fin promet l’autre demeure à ceux qui renoncent à dominer."
  },
  "mots": [
   [
    7,
    "خِفْتِ",
    "خ و ف",
    "Peur, ici pour l’avenir de l’enfant."
   ],
   [
    7,
    "رَآدُّوهُ",
    "ر د د",
    "Rendre, promesse de réunir mère et fils."
   ],
   [
    83,
    "عُلُوًّۭا",
    "ع ل و",
    "Domination, vouloir se placer au-dessus des autres."
   ]
  ],
  "lecon": 1
 },
 29: {
  "idee": "L’épreuve rend visible ce qui soutient réellement notre foi quand les protections familières cèdent.",
  "contexte": null,
  "etapes": [
   1,
   14,
   41,
   56
  ],
  "liens": {
   "1": "Dire « nous croyons » ouvre une épreuve. Même l’attachement aux parents peut entrer en tension avec cette parole.",
   "14": "Chez Nouh, l’épreuve prend la forme du temps. Neuf cent cinquante ans parmi les siens ne forcent personne à croire.",
   "16": "Chez Ibrahim, la pression devient violence. Le feu ne peut empêcher Allah de le sauver.",
   "28": "Lout, qui avait cru en la parole d’Ibrahim, connaît à son tour la peur pour ses hôtes. Ce sont eux qui le rassurent.",
   "36": "D’autres peuples se croyaient protégés par leurs richesses ou leur autorité. Chacun rencontre les conséquences de ses actes.",
   "41": "La toile semble une maison mais offre peu d’abri. Ainsi les protecteurs choisis en dehors d’Allah font défaut au moment décisif.",
   "45": "À ce refuge fragile répond un soutien quotidien. La prière détourne du mal et le dialogue réclame la meilleure manière.",
   "56": "Si rester empêche d’adorer Allah, la terre est vaste. Les animaux qui ne stockent pas leur nourriture rappellent que la subsistance vient de Lui."
  },
  "mots": [
   [
    2,
    "يُفْتَنُونَ",
    "ف ت ن",
    "Éprouver, révéler une conviction par les faits."
   ],
   [
    41,
    "أَوْهَنَ",
    "و ه ن",
    "Fragile, incapable ici de servir de refuge."
   ],
   [
    69,
    "جَـٰهَدُوا۟",
    "ج ه د",
    "S’efforcer, persévérer pour Allah."
   ]
  ],
  "lecon": 1
 },
 30: {
  "idee": "Les revers des peuples et les saisons de notre vie rappellent que rien de ce qui nous paraît définitif ne limite Allah.",
  "contexte": null,
  "etapes": [
   1,
   20,
   41
  ],
  "liens": {
   "1": "Une défaite connue ouvre sur une victoire encore invisible. Le lecteur apprend à distinguer l’état présent de l’issue finale.",
   "11": "Le renversement le plus difficile à imaginer est celui de la mort. La première création en donne la clé.",
   "20": "Cette puissance se découvre chez soi, dans l’affection du couple et la diversité des langues et des couleurs.",
   "28": "Ces différences renvoient à une origine commune. Se tourner vers Allah, c’est retrouver cette disposition.",
   "41": "Quand les choix humains dérèglent leur milieu, en éprouver les conséquences peut les conduire à revenir.",
   "54": "Notre propre corps résume ces changements. La force entre deux fragilités ne dure pas, mais Celui qui la donne peut nous relever."
  },
  "mots": [
   [
    2,
    "غُلِبَتِ",
    "غ ل ب",
    "Vaincus, avant le renversement annoncé."
   ],
   [
    21,
    "لِّتَسْكُنُوٓا۟",
    "س ك ن",
    "Trouver le repos auprès de l’autre."
   ],
   [
    21,
    "مَّوَدَّةًۭ",
    "و د د",
    "Affection, lien qui accompagne la miséricorde."
   ]
  ],
  "lecon": 1
 },
 31: {
  "idee": "Louqman apprend à son fils à relier la reconnaissance envers Allah aux gestes les plus discrets, jusqu’au volume de sa voix.",
  "contexte": null,
  "etapes": [
   1,
   12,
   20
  ],
  "liens": {
   "1": "Le Livre guide ceux qui font le bien. Un père va montrer comment transmettre ce bien dans une conversation.",
   "12": "Même enfoui dans une roche, un grain infime reste connu d’Allah. Aucun geste n’est trop petit pour compter, même la manière de marcher ou de parler.",
   "20": "Du grain minuscule aux océans changés en encre, l’échelle s’inverse. Toutes les plumes du monde n’épuiseraient pas les paroles d’Allah.",
   "33": "À cette immensité répond une limite familière. Même un père avisé ignore ce qu’il gagnera demain et ne pourra répondre à la place de son enfant."
  },
  "mots": [
   [
    12,
    "ٱلْحِكْمَةَ",
    "ح ك م",
    "Sagesse, ici liée à la reconnaissance."
   ],
   [
    16,
    "لَطِيفٌ",
    "ل ط ف",
    "Subtil, Celui à qui le plus petit détail n’échappe pas."
   ],
   [
    19,
    "وَٱغْضُضْ",
    "غ ض ض",
    "Baisser, modérer volontairement sa voix."
   ]
  ],
  "lecon": 1
 },
 32: {
  "idee": "Celui qui reconnaît dès aujourd’hui son Créateur se prosterne librement avant le jour où l’évidence ne laissera plus de temps pour agir.",
  "contexte": null,
  "etapes": [
   1,
   15,
   23
  ],
  "liens": {
   "1": "L’argile évoque notre commencement. Le retour du corps à la terre ne peut donc empêcher une nouvelle création.",
   "10": "Ceux qui doutaient voudraient retourner agir une fois convaincus. Le récit déplace l’attention vers ce qui reste possible aujourd’hui.",
   "15": "Ceux qui se lèvent la nuit renoncent librement au repos. À leur œuvre discrète répond une joie encore cachée.",
   "23": "La patience des guides d’autrefois et l’eau qui rejoint un sol aride invitent à attendre sans exiger de voir déjà le résultat."
  },
  "mots": [
   [
    7,
    "طِينٍۢ",
    "ط ي ن",
    "Argile, origine terrestre de l’homme."
   ],
   [
    15,
    "سُجَّدًۭا",
    "س ج د",
    "Se prosterner, réponse du corps au rappel."
   ],
   [
    16,
    "خَوْفًۭا",
    "خ و ف",
    "Crainte, associée ici à l’espoir."
   ]
  ],
  "lecon": 0
 },
 33: {
  "idee": "Dans la famille comme au cœur du siège, la parole donnée oblige à préférer la vérité aux apparences et à la peur du regard des autres.",
  "contexte": [
   9,
   0,
   "Les croyants se voient encerclés et la peur gagne les cœurs. Les versets 9 à 27 reviennent sur ce siège pour montrer ce que chacun a fait de sa parole."
  ],
  "etapes": [
   1,
   9,
   28,
   41
  ],
  "liens": {
   "1": "Appeler quelqu’un son fils ne modifie pas sa filiation. Préserver son origine n’empêche pas de le traiter en frère.",
   "9": "Au siège, les cœurs montent à la gorge. L’image rend la panique sensible et les promesses sont mises à l’épreuve.",
   "28": "Après la pression extérieure, le choix entre le confort et la vie auprès du Prophète se pose dans son foyer.",
   "36": "Le mariage après le divorce de Zayd applique la distinction initiale entre fils adoptif et fils biologique.",
   "41": "Le Prophète est comparé à une lampe. Par son exemple, la direction à prendre devient visible.",
   "49": "Honorer ce guide implique aussi de respecter son intimité. La fin du repas marque le moment de partir.",
   "56": "Le respect de sa maison s’élargit à l’interdiction de nuire aux croyants et aux croyantes.",
   "63": "Le dépôt accepté par l’homme donne tout son poids à cette responsabilité. Chacun répondra de ses paroles."
  },
  "mots": [
   [
    4,
    "قَلْبَيْنِ",
    "ق ل ب",
    "Cœur, ici l’impossibilité de deux fidélités contradictoires."
   ],
   [
    21,
    "أُسْوَةٌ",
    "أ س و",
    "Exemple, une conduite à suivre dans l’épreuve."
   ],
   [
    72,
    "ٱلْأَمَانَةَ",
    "أ م ن",
    "Dépôt, charge dont il faut répondre."
   ]
  ],
  "lecon": 1
 },
 34: {
  "idee": "La gratitude se mesure à ce que l’on fait de son pouvoir et de ses ressources avant de les perdre.",
  "contexte": null,
  "etapes": [
   1,
   10,
   22
  ],
  "liens": {
   "1": "Rien, même le poids d’une poussière, n’échappe à Allah. Il connaît donc l’usage de chaque bienfait.",
   "10": "Les djinns continuent à travailler après la mort de Soulayman. La chute de son bâton révèle les limites de leur savoir.",
   "15": "La famille de Daoud devait remercier en agissant. À Saba, l’ingratitude transforme l’abondance des jardins en pénurie.",
   "22": "Si même les puissants dépendent d’Allah, les associés invoqués ne possèdent pas de quoi garantir leur secours.",
   "31": "Les suiveurs découvrent cette impuissance quand leurs chefs refusent de porter leur responsabilité.",
   "43": "Pour échapper à cet entraînement collectif, la fin invite à examiner calmement le message, seul ou à deux."
  },
  "mots": [
   [
    13,
    "ٱعْمَلُوٓا۟",
    "ع م ل",
    "Agir, la forme concrète de la gratitude."
   ],
   [
    13,
    "شُكْرًۭا",
    "ش ك ر",
    "Reconnaissance, demandée à toute une famille."
   ],
   [
    15,
    "بَلْدَةٌۭ",
    "ب ل د",
    "Pays, lieu de vie reçu comme un bienfait."
   ]
  ],
  "lecon": 0
 },
 35: {
  "idee": "Tout être dépend d’Allah pour vivre et chacun répond personnellement de ce qu’il fait des dons reçus.",
  "contexte": null,
  "etapes": [
   1,
   18,
   27
  ],
  "liens": {
   "1": "Nul ne peut retenir la miséricorde qu’Allah ouvre. Le texte demande donc à qui nous devons notre subsistance.",
   "9": "La pluie répond sous nos yeux. Un sol sans vie reverdit, rendant imaginable notre propre résurrection.",
   "18": "Revenir ensemble ne signifie pas partager les fautes. Même un proche ne portera pas notre charge à notre place.",
   "27": "Les couleurs des montagnes et des êtres vivants invitent à connaître leur Créateur. Ce savoir nourrit la révérence.",
   "36": "Quand les regrets apparaissent, les idoles ne peuvent offrir un nouveau délai. L’avertissement reçu donnait déjà le temps de changer."
  },
  "mots": [
   [
    1,
    "فَاطِرِ",
    "ف ط ر",
    "Créateur, Celui qui donne leur origine aux cieux et à la terre."
   ],
   [
    15,
    "ٱلْفُقَرَآءُ",
    "ف ق ر",
    "Démunis, dépendants même dans l’abondance."
   ],
   [
    18,
    "وِزْرَ",
    "و ز ر",
    "Fardeau, responsabilité qu’on ne peut transférer."
   ]
  ],
  "lecon": 0
 },
 36: {
  "idee": "La terre qui reverdit répond à la question finale sur les os desséchés et donne tout son sérieux à l’appel des messagers.",
  "contexte": null,
  "etapes": [
   1,
   33,
   55,
   77
  ],
  "liens": {
   "1": "Le serment par le Coran plein de sagesse confirme la mission du Prophète. Même les traces laissées par nos actes seront inscrites.",
   "13": "Un habitant traverse la ville pour défendre les envoyés. Même accueilli au Paradis, il souhaite que son peuple sache ce qui lui a été accordé.",
   "33": "Le signe qu’il espérait leur faire reconnaître se retrouve dans chaque récolte issue d’une terre morte.",
   "45": "On peut pourtant négliger ces signes. Le cri surprend les hommes en pleine dispute et les prive du temps de régler leurs affaires.",
   "55": "Au temps des disputes succède celui du témoignage. Les bouches se taisent et les mains dévoilent les actes.",
   "66": "Avant ce jour, les troupeaux permettent déjà de réfléchir à la puissance qui les a mis à notre service.",
   "77": "La réponse à celui qui présente un os décomposé tient en une phrase. Celui qui l’a créé la première fois le fera revivre."
  },
  "mots": [
   [
    33,
    "أَحْيَيْنَـٰهَا",
    "ح ي ي",
    "Rendre la vie, déjà visible dans les récoltes."
   ],
   [
    12,
    "وَءَاثَـٰرَهُمْ",
    "أ ث ر",
    "Traces, ce que nos actes laissent après nous."
   ],
   [
    78,
    "رَمِيمٌۭ",
    "ر م م",
    "Réduit en poussière, état des os invoqué contre la résurrection."
   ]
  ],
  "lecon": 0
 },
 37: {
  "idee": "Les récits des prophètes donnent un visage à la confiance qui permet de résister à la pression du groupe.",
  "contexte": null,
  "etapes": [
   1,
   40,
   75,
   149
  ],
  "liens": {
   "1": "Le serment par les rangs et ceux qui récitent le rappel souligne l’unité du Seigneur auquel cet ordre obéit.",
   "11": "Devant un ciel aussi vaste, recréer des hommes faits d’argile ne dépasse pas le Créateur. Un cri suffit à les rassembler.",
   "40": "Au Paradis, un homme mesure combien un compagnon qui niait la résurrection avait failli l’entraîner.",
   "62": "Au repas partagé dans la joie s’oppose un arbre dont le fruit nourrit la souffrance. Le contraste rend le choix présent concret.",
   "75": "Comment trouver secours ? Nouh appelle Allah et sa famille échappe à la détresse.",
   "83": "Après le salut de Nouh, Ibrahim confie son rêve à son fils. Tous deux acceptent l’épreuve et Allah substitue une victime au fils.",
   "114": "La délivrance s’élargit encore. Deux frères sont sauvés avec leur peuple et reçoivent de quoi le guider.",
   "123": "Ilyas rappelle alors la première question de la sourate. Pourquoi invoquer Baal en délaissant le Créateur ? Lui seul mérite le culte.",
   "133": "Chez Lout, la parenté seule ne suffit pas. Les voyageurs passent encore devant les traces de ce refus.",
   "139": "Younous est sauvé après avoir été englouti. Sa faiblesse n’empêche pas que sa mission reprenne auprès d’un peuple qui croit.",
   "149": "La fin revient aux rangs initiaux. Les anges se présentent comme serviteurs d’Allah, ce qui dément la filiation qu’on leur prête."
  },
  "mots": [
   [
    1,
    "صَفًّۭا",
    "ص ف ف",
    "Rangs, image d’un ordre collectif."
   ],
   [
    103,
    "أَسْلَمَا",
    "س ل م",
    "Se soumettre, ici un choix du père et du fils."
   ],
   [
    115,
    "وَنَجَّيْنَـٰهُمَا",
    "ن ج و",
    "Sauver, une délivrance qui s’étend à tout un peuple."
   ]
  ],
  "lecon": 0
 },
 38: {
  "idee": "Daoud, Soulayman et Ayyoub reviennent vers Allah dans des situations opposées, tandis qu’Iblis s’enferme dans sa justification.",
  "contexte": null,
  "etapes": [
   1,
   17,
   49
  ],
  "liens": {
   "1": "Le serment par le Coran porteur de rappel précède le diagnostic. L’orgueil empêche les notables d’écouter.",
   "17": "Daoud dispose pourtant du pouvoir. Devant la plainte du propriétaire d’une seule brebis, il reconnaît une épreuve et demande pardon.",
   "30": "Son fils revient lui aussi vers Allah. Même lorsqu’il demande un royaume exceptionnel, il commence par demander pardon.",
   "41": "Après le roi comblé vient l’homme souffrant. Ayyoub exprime son mal et reçoit un moyen concret de se soulager.",
   "49": "Ces retours préparent le contraste entre ceux qui trouvent un refuge et ceux qui se reprochent de s’être entraînés dans l’erreur.",
   "65": "Le Messager avertit avant cette séparation. Un dernier récit va montrer d’où vient le refus.",
   "71": "Iblis se croit supérieur parce qu’il est de feu. Contrairement aux prophètes, il invoque son origine pour justifier sa faute."
  },
  "mots": [
   [
    17,
    "أَوَّابٌ",
    "أ و ب",
    "Revenir sans cesse, qualité de Daoud."
   ],
   [
    21,
    "ٱلْخَصْمِ",
    "خ ص م",
    "Adversaires, deux parties venues demander justice."
   ],
   [
    75,
    "أَسْتَكْبَرْتَ",
    "ك ب ر",
    "S’enorgueillir, refuser par sentiment de supériorité."
   ]
  ],
  "lecon": 0
 },
 39: {
  "idee": "Si le culte revient à Allah seul, même celui qui a commis de graves fautes peut revenir directement vers Lui.",
  "contexte": null,
  "etapes": [
   1,
   36,
   53,
   71
  ],
  "liens": {
   "1": "Ceux qui invoquent des intermédiaires disent vouloir se rapprocher d’Allah. La sourate demande de Lui consacrer directement leur adoration.",
   "10": "Cette sincérité s’éprouve dans l’écoute. Entendre plusieurs paroles engage à suivre la meilleure.",
   "21": "La pluie pénètre la terre. De même, le rappel touche jusqu’à la peau, puis laisse les cœurs s’apaiser.",
   "36": "Chaque sommeil rappelle que l’âme peut être retenue. Se réveiller donne un nouveau temps pour agir.",
   "53": "Que faire de ce délai après une faute grave ? Revenir maintenant, sans confondre le pardon offert avec la permission de remettre à demain.",
   "62": "Le temps du retour volontaire s’achève. La terre éclairée et le registre déposé rendent les actes visibles.",
   "71": "Les deux cortèges aboutissent à deux accueils. Les uns reconnaissent avoir été avertis, les autres remercient Allah d’avoir tenu Sa promesse."
  },
  "mots": [
   [
    3,
    "ٱلْخَالِصُ",
    "خ ل ص",
    "Pur, un culte sans intermédiaire adoré."
   ],
   [
    53,
    "تَقْنَطُوا۟",
    "ق ن ط",
    "Désespérer, croire la porte du pardon fermée."
   ],
   [
    71,
    "زُمَرًا",
    "ز م ر",
    "Groupes, ceux qui arrivent ensemble au terme de leurs choix."
   ]
  ],
  "lecon": 1
 },
 40: {
  "idee": "Au milieu d’un pouvoir qui menace Moussa, un homme jusque-là discret montre comment la foi peut devenir une parole de courage.",
  "contexte": null,
  "etapes": [
   1,
   23,
   47
  ],
  "liens": {
   "1": "Les anges demandent pour ceux qui reviennent à Allah ce que le début annonce, le pardon.",
   "10": "Le temps de demander pardon contraste avec celui où toute dissimulation devient impossible.",
   "23": "Pour comprendre le danger de l’orgueil, le récit revient à Pharaon qui veut faire tuer Moussa.",
   "28": "Un homme de son entourage rompt le silence. Même dans le doute, explique-t-il, tuer Moussa expose à rejeter une parole vraie.",
   "47": "L’homme avait osé contredire les puissants. Ceux qui les ont suivis découvrent trop tard qu’ils ne peuvent alléger leur peine.",
   "56": "À ces appels sans secours répond une invitation encore ouverte au lecteur. Allah invite à L’invoquer et promet de répondre.",
   "69": "La fin précise l’urgence. Attendre de voir le châtiment pour croire prive la décision de sa portée."
  },
  "mots": [
   [
    3,
    "غَافِرِ",
    "غ ف ر",
    "Pardonner, associé ici à l’accueil du repentir."
   ],
   [
    28,
    "يَكْتُمُ",
    "ك ت م",
    "Cacher, ici une foi gardée secrète."
   ],
   [
    44,
    "وَأُفَوِّضُ",
    "ف و ض",
    "Confier, remettre son sort à Allah après avoir parlé."
   ]
  ],
  "lecon": 1
 },
 41: {
  "idee": "Fermer ses oreilles au rappel ne fait pas taire les signes présents dans le monde et jusque dans notre propre corps.",
  "contexte": null,
  "etapes": [
   1,
   19,
   37
  ],
  "liens": {
   "1": "Certains parlent d’un voile entre eux et le Messager. L’image décrit leur refus de laisser le message les atteindre.",
   "9": "Ce qu’ils refusent d’entendre, ils peuvent pourtant le voir dans la terre qui les nourrit.",
   "13": "Les ‘Ad se croyaient les plus forts. Ils oubliaient que Celui qui leur avait donné cette force les dépassait.",
   "19": "Les oreilles fermées au début deviennent témoins. Même le corps que chacun croyait maîtriser révèle sa conduite.",
   "30": "À ceux qui ont tenu bon, les anges annoncent la paix. Répondre au mal par le bien peut déjà transformer une inimitié.",
   "37": "Choisir le bien demande de reconnaître la source de ce qui impressionne. Le soleil se couche, son Créateur demeure.",
   "45": "Les signes extérieurs rejoignent finalement ceux qui sont en nous. Observer son propre comportement dans l’épreuve en fait partie."
  },
  "mots": [
   [
    3,
    "فُصِّلَتْ",
    "ف ص ل",
    "Détailler, rendre distinct ce qui est expliqué."
   ],
   [
    20,
    "شَهِدَ",
    "ش ه د",
    "Témoigner, ici contre ses propres actes."
   ],
   [
    34,
    "ٱدْفَعْ",
    "د ف ع",
    "Repousser, choisir une meilleure réponse au mal."
   ]
  ],
  "lecon": 0
 },
 42: {
  "idee": "Le même Seigneur révèle une voie commune aux prophètes et apprend aux croyants à régler leurs différends sans se déchirer.",
  "contexte": null,
  "etapes": [
   1,
   20,
   36
  ],
  "liens": {
   "1": "La diversité des destinataires ne change pas la source du message. Rien ne ressemble à Celui qui le révèle.",
   "13": "De Nouh à Issa, le commandement d’établir la religion rend plus grave la division par rivalité.",
   "20": "Choisir sa récolte, c’est orienter ses efforts vers un gain immédiat ou durable. Même les immenses navires dépendent du vent.",
   "36": "Cette dépendance invite à écouter les autres. Face à une injustice, se défendre est permis et le pardon qui répare est valorisé.",
   "44": "Décider ensemble reste possible maintenant. Au retour, personne ne pourra annuler la décision d’Allah.",
   "51": "La fin revient à la révélation. Inspiration, parole derrière un voile et envoyé sont trois manières de recevoir une direction d’Allah."
  },
  "mots": [
   [
    38,
    "شُورَىٰ",
    "ش و ر",
    "Consultation, décision construite à plusieurs."
   ],
   [
    40,
    "عَفَا",
    "ع ف و",
    "Pardonner, ici en cherchant la réconciliation."
   ],
   [
    52,
    "نُورًۭا",
    "ن و ر",
    "Lumière, ce qui permet de trouver une direction."
   ]
  ],
  "lecon": 1
 },
 43: {
  "idee": "L’éclat de l’or peut fausser notre jugement sur un messager, un chef et même un ami.",
  "contexte": null,
  "etapes": [
   1,
   26,
   57
  ],
  "liens": {
   "1": "Le serment par le Livre clair invite à comprendre. Monter sur un animal rappelle déjà qu’un jour nous retournerons vers Allah.",
   "15": "Ce rappel demande de penser par soi-même. Une coutume ancienne ne prouve pas qu’elle soit vraie.",
   "26": "Ibrahim rompt avec l’héritage de son père. Même un toit en argent ne confère aucune valeur spirituelle à son propriétaire.",
   "46": "Pharaon commet précisément cette erreur. Il oppose son royaume et ses fleuves à Moussa pour discréditer le message.",
   "57": "Issa aussi est jugé à travers de fausses comparaisons. Il invite à adorer Celui qui est son Seigneur et le nôtre.",
   "67": "Quand cette vérité apparaît, les compagnons qui se confortaient dans l’erreur se reprochent leur influence mutuelle.",
   "81": "La fin revient au Seigneur des cieux. Ceux qui Le reconnaissent comme Créateur sont appelés à tirer les conséquences de leur réponse."
  },
  "mots": [
   [
    35,
    "مَتَـٰعُ",
    "م ت ع",
    "Jouissance, avantage limité à la vie présente."
   ],
   [
    22,
    "ءَاثَـٰرِهِم",
    "أ ث ر",
    "Traces, habitudes héritées que l’on suit."
   ],
   [
    67,
    "ٱلْأَخِلَّآءُ",
    "خ ل ل",
    "Amis intimes, que leurs choix peuvent séparer."
   ]
  ],
  "lecon": 0
 },
 44: {
  "idee": "L’avertissement donné par miséricorde invite à changer avant que les avantages dont on se croyait maître ne disparaissent.",
  "contexte": null,
  "etapes": [
   1,
   17,
   34
  ],
  "liens": {
   "1": "Le serment par le Livre clair souligne le sérieux du message révélé de nuit. Face à la fumée, les hommes promettent de croire si elle se dissipe.",
   "17": "Une autre nuit, Moussa part avec les siens. Les poursuivants laissent derrière eux jardins et richesses.",
   "34": "Ces disparitions répondent à ceux qui ne voient rien après la mort. La création a un but et un jour départagera les hommes.",
   "43": "La nourriture comparée au métal fondu fait sentir une souffrance intérieure que l’ancien prestige ne peut atténuer.",
   "51": "À cette fausse sécurité répond une demeure où l’on peut demander des fruits sans craindre de tout perdre."
  },
  "mots": [
   [
    3,
    "مُّبَـٰرَكَةٍ",
    "ب ر ك",
    "Bénie, une nuit porteuse de bien."
   ],
   [
    10,
    "بِدُخَانٍۢ",
    "د خ ن",
    "Fumée, menace qui enveloppe les gens."
   ],
   [
    51,
    "أَمِينٍۢ",
    "أ م ن",
    "Sécurité, fin de la peur pour les pieux."
   ]
  ],
  "lecon": 0
 },
 45: {
  "idee": "Prendre ses désirs pour guide empêche de lire les signes du monde et prépare la surprise de retrouver ses actes inscrits.",
  "contexte": null,
  "etapes": [
   1,
   16,
   21
  ],
  "liens": {
   "1": "La pluie et les vents sont familiers. Les reconnaître comme des signes demande pourtant de dépasser l’habitude.",
   "16": "Recevoir un Livre ne suffit pas davantage. La rivalité peut diviser ceux qui possèdent déjà la connaissance.",
   "21": "Le registre met fin aux prétentions. À genoux, chaque communauté découvre ce qu’elle a fait du savoir reçu."
  },
  "mots": [
   [
    3,
    "لَـَٔايَـٰتٍۢ",
    "أ ي ي",
    "Signes, indices visibles qui invitent à réfléchir."
   ],
   [
    23,
    "هَوَىٰهُ",
    "ه و ي",
    "Penchant, ici érigé en autorité."
   ],
   [
    28,
    "جَاثِيَةًۭ",
    "ج ث و",
    "À genoux, posture d’attente devant le jugement."
   ]
  ],
  "lecon": 0
 },
 46: {
  "idee": "Un proche peut rejeter un appel bienveillant tandis que des auditeurs inattendus l’écoutent et le transmettent.",
  "contexte": null,
  "etapes": [
   1,
   21,
   29
  ],
  "liens": {
   "1": "Le Messager s’inscrit dans une continuité. Il suit ce qui lui est révélé sans prétendre maîtriser l’avenir.",
   "15": "La réponse au message divise jusque dans les foyers. Un enfant prie pour ses parents, un autre raille leur appel à croire au retour.",
   "21": "Les ‘Ad aussi interprètent tout selon leurs attentes. Le nuage espéré comme pluie apporte le vent annoncé par Houd.",
   "29": "Les djinns, eux, demandent le silence puis retournent avertir les leurs. Le Prophète peut donc patienter même quand les siens refusent."
  },
  "mots": [
   [
    29,
    "يَسْتَمِعُونَ",
    "س م ع",
    "Écouter, ici avec attention avant de transmettre."
   ],
   [
    15,
    "كُرْهًۭا",
    "ك ر ه",
    "Peine, effort physique de la mère."
   ],
   [
    35,
    "فَٱصْبِرْ",
    "ص ب ر",
    "Tenir bon, sans hâter l’issue."
   ]
  ],
  "lecon": 0
 },
 47: {
  "idee": "La manière d’écouter, d’obéir et de donner révèle si la foi a vraiment changé nos priorités.",
  "contexte": null,
  "etapes": [
   1,
   16,
   32
  ],
  "liens": {
   "1": "Le contraste entre les œuvres perdues et les œuvres préservées devient sensible dans la description de l’eau, du lait, du vin et du miel du Paradis.",
   "16": "Certains sortent sans savoir ce qui vient d’être dit. Le verrou sur le cœur décrit le refus de réfléchir malgré une écoute apparente.",
   "32": "L’appel à donner révèle ce blocage. Celui qui garde tout croit gagner, mais se prive lui-même du bien de son geste."
  },
  "mots": [
   [
    33,
    "تُبْطِلُوٓا۟",
    "ب ط ل",
    "Annuler, priver ses œuvres de leur fruit."
   ],
   [
    24,
    "أَقْفَالُهَآ",
    "ق ف ل",
    "Verrous, image d’une compréhension bloquée."
   ],
   [
    38,
    "يَبْخَلُ",
    "ب خ ل",
    "Avarice, dont le premier perdant est celui qui retient."
   ]
  ],
  "lecon": 0
 },
 48: {
  "idee": "Ce qui paraît un retard peut ouvrir un chemin de paix et préparer une victoire que les croyants ne voient pas encore.",
  "contexte": [
   1,
   4834,
   "Les croyants n’ont pas pu entrer à La Mecque cette année-là. Anas identifie la victoire annoncée dès le premier verset à l’accord de paix de Houdaybiya."
  ],
  "etapes": [
   1,
   11,
   27
  ],
  "liens": {
   "1": "Les croyants ont été empêchés d’atteindre le sanctuaire. Pourtant, Allah parle déjà de victoire et apaise leurs cœurs.",
   "11": "Ceux qui sont restés pensaient que le Prophète et ses compagnons ne reviendraient pas. Leur excuse masque cette attente.",
   "18": "Sous l’arbre, les présents s’engagent malgré l’incertitude. Allah connaît leur intention et leur donne la sérénité.",
   "27": "L’entrée annoncée se fera en sécurité. Comme une jeune pousse qui épaissit avant de tenir debout, la communauté se fortifie progressivement."
  },
  "mots": [
   [
    1,
    "فَتْحًۭا",
    "ف ت ح",
    "Ouverture, ici une issue favorable."
   ],
   [
    4,
    "ٱلسَّكِينَةَ",
    "س ك ن",
    "Sérénité, calme qui renforce la foi."
   ],
   [
    18,
    "يُبَايِعُونَكَ",
    "ب ي ع",
    "Prêter allégeance, donner sa parole publiquement."
   ]
  ],
  "lecon": 0
 },
 49: {
  "idee": "Préserver la fraternité commence par savoir quand baisser la voix, vérifier une nouvelle ou garder le silence.",
  "contexte": [
   2,
   4845,
   "Lors de la visite d’une délégation des Banou Tamim, Abou Bakr et Omar élèvent la voix en présence du Prophète. Le début de la sourate appelle à la retenue."
  ],
  "etapes": [
   1,
   6,
   11
  ],
  "liens": {
   "1": "Devant le Prophète, le respect du message passe déjà par le volume de la voix et la patience devant sa porte.",
   "6": "Le même frein s’applique aux nouvelles. Vérifier avant de réagir évite de blesser des innocents puis d’avoir à réparer.",
   "11": "Médire ressemble à manger la chair d’un frère mort. Absent, il ne peut se défendre. Les différences entre peuples appellent la connaissance mutuelle.",
   "14": "Le dernier mot concerne ce que chacun dit de lui-même. Affirmer sa foi ne prouve pas encore qu’elle a pénétré le cœur."
  },
  "mots": [
   [
    6,
    "فَتَبَيَّنُوٓا۟",
    "ب ي ن",
    "Vérifier, rendre les faits clairs avant d’agir."
   ],
   [
    10,
    "فَأَصْلِحُوا۟",
    "ص ل ح",
    "Réconcilier, réparer une relation rompue."
   ],
   [
    13,
    "لِتَعَارَفُوٓا۟",
    "ع ر ف",
    "Se connaître mutuellement, vocation de la diversité."
   ]
  ],
  "lecon": 2
 },
 50: {
  "idee": "Celui qui fait revivre la terre connaît déjà nos paroles les plus discrètes et nous ramènera devant Lui.",
  "contexte": null,
  "etapes": [
   1,
   16,
   30
  ],
  "liens": {
   "1": "Le serment par le Coran glorieux précède une objection. Comment retrouver les corps dispersés ? Allah sait exactement ce que la terre en retire.",
   "6": "La terre qui semblait morte produit pourtant des palmiers chargés de fruits. Voilà comment envisager la sortie des tombes.",
   "12": "Les peuples précédents avaient aussi rejeté les avertissements. La première création n’a pourtant pas épuisé Celui qui peut la renouveler.",
   "16": "La veine jugulaire évoque une proximité intime. Même la pensée intérieure est connue, et deux anges recueillent les paroles.",
   "19": "Au moment du retour, le voile levé signifie que ce que l’homme pouvait ignorer devient évident.",
   "30": "Le Feu demande encore des occupants tandis que le Paradis est rapproché de ceux qui revenaient déjà vers Allah.",
   "36": "Le cri que tous entendront contraste avec la liberté présente. Aujourd’hui le Prophète rappelle le Coran sans contraindre à croire."
  },
  "mots": [
   [
    1,
    "ٱلْمَجِيدِ",
    "م ج د",
    "Glorieux, grandeur du Coran invoqué en ouverture."
   ],
   [
    16,
    "ٱلْوَرِيدِ",
    "و ر د",
    "Veine jugulaire, image de proximité."
   ],
   [
    18,
    "رَقِيبٌ",
    "ر ق ب",
    "Observateur, qui ne laisse pas échapper la parole."
   ]
  ],
  "lecon": 0
 },
 51: {
  "idee": "Puisque la subsistance vient d’Allah, l’homme peut consacrer ses nuits à la prière et réserver une part de ses biens au démuni.",
  "contexte": null,
  "etapes": [
   1,
   24,
   47
  ],
  "liens": {
   "1": "Les serments évoquent des forces qui dispersent, portent et répartissent. Cet ordre en mouvement souligne la certitude de la rétribution.",
   "15": "Cette certitude change deux habitudes privées, le sommeil et l’usage de l’argent.",
   "24": "Le partage prend un visage quand Ibrahim sert spontanément ses visiteurs. Ceux-ci annoncent une naissance et une mission auprès du peuple de Lout.",
   "38": "Après ce peuple viennent d’autres avertissements. Même le vent qui transporte peut devenir destructeur.",
   "47": "Celui qui déploie le ciel n’a pas besoin de notre nourriture. L’adoration répond à notre vocation, pas à un manque chez Lui."
  },
  "mots": [
   [
    1,
    "وَٱلذَّٰرِيَـٰتِ",
    "ذ ر و",
    "Disperser, mouvement des vents."
   ],
   [
    19,
    "حَقٌّۭ",
    "ح ق ق",
    "Droit, ce qui revient au nécessiteux."
   ],
   [
    58,
    "ٱلرَّزَّاقُ",
    "ر ز ق",
    "Pourvoyeur, Celui qui nourrit sans avoir besoin d’être nourri."
   ]
  ],
  "lecon": 0
 },
 52: {
  "idee": "Les objections contre le Messager ramènent chacun à une évidence, personne n’a pu se donner lui-même l’existence.",
  "contexte": null,
  "etapes": [
   1,
   17,
   29
  ],
  "liens": {
   "1": "Le mont, le Livre et la mer sont pris à témoin. Même ce qui semble inébranlable bougera quand le jugement arrivera.",
   "17": "À l’effondrement des repères répond la joie des familles réunies. Elles se souviennent d’avoir craint ce jour ensemble.",
   "29": "Les contestataires sont ramenés à leur propre origine. Ils n’ont créé ni leur personne ni les cieux. Leurs accusations ne leur donnent aucune autorité sur la révélation.",
   "45": "Puisque le Messager ne maîtrise pas l’échéance, la réponse immédiate est de patienter et de louer Allah au fil du jour."
  },
  "mots": [
   [
    1,
    "وَٱلطُّورِ",
    "ط و ر",
    "Mont, lieu évoqué dans le serment."
   ],
   [
    21,
    "رَهِينٌۭ",
    "ر ه ن",
    "Gage, chacun engagé par ses actes."
   ],
   [
    35,
    "خُلِقُوا۟",
    "خ ل ق",
    "Créer, donner existence à ce qui n’était pas."
   ]
  ],
  "lecon": 0
 },
 53: {
  "idee": "La certitude du message reçu par le Prophète contraste avec les suppositions sur lesquelles les hommes fondent leurs cultes.",
  "contexte": null,
  "etapes": [
   1,
   19,
   33
  ],
  "liens": {
   "1": "Le serment par l’étoile qui descend appuie la fiabilité du Messager. Son regard n’a pas dévié de ce qui lui a été montré.",
   "19": "À ce témoignage s’opposent des noms transmis sans preuve. Donner un nom à une idole ne lui confère aucun pouvoir.",
   "33": "Les feuillets anciens apportent un critère plus solide. Nul ne portera le fardeau d’un autre et chacun retrouvera son effort.",
   "56": "Si mes actes m’engagent personnellement, la prosternation finale est une réponse que personne ne peut donner à ma place."
  },
  "mots": [
   [
    3,
    "ٱلْهَوَىٰٓ",
    "ه و ي",
    "Désir, inclination personnelle distinguée du message."
   ],
   [
    23,
    "ٱلظَّنَّ",
    "ظ ن ن",
    "Supposition, croyance sans preuve."
   ],
   [
    39,
    "سَعَىٰ",
    "س ع ي",
    "Effort, ce vers quoi chacun tend activement."
   ]
  ],
  "lecon": 0
 },
 54: {
  "idee": "À chaque récit, le même refrain offre au lecteur la possibilité d’entendre aujourd’hui ce que d’autres ont refusé hier.",
  "contexte": null,
  "etapes": [
   1,
   9,
   41
  ],
  "liens": {
   "1": "Un signe peut être vu et aussitôt écarté comme magie. Les récits montrent les conséquences de ce réflexe.",
   "9": "Nouh, traité de fou, appelle au secours. Les eaux du ciel et du sol se rejoignent tandis que l’arche le porte.",
   "18": "Après l’eau, le vent. Les hommes arrachés comme des troncs de palmiers paraissaient pourtant solidement établis.",
   "23": "Cette fois, l’eau est à partager. Le refus des tours d’eau aboutit à la mise à mort de la chamelle.",
   "33": "Au milieu de la destruction, le salut de la famille de Lout rappelle que la reconnaissance a aussi des conséquences.",
   "41": "Après Pharaon, le rappel s’adresse aux auditeurs eux-mêmes. Leur nombre ne les met pas à l’abri.",
   "47": "La répétition des avertissements aboutit à cette précision. Même les plus petits actes sont inscrits."
  },
  "mots": [
   [
    1,
    "ٱقْتَرَبَتِ",
    "ق ر ب",
    "Approcher, urgence de l’Heure."
   ],
   [
    17,
    "يَسَّرْنَا",
    "ي س ر",
    "Faciliter, ici rendre le rappel accessible."
   ],
   [
    49,
    "بِقَدَرٍۢ",
    "ق د ر",
    "Mesure, ordre auquel rien n’échappe."
   ]
  ],
  "lecon": 0
 },
 55: {
  "idee": "Le refrain adressé aux humains et aux djinns invite à reconnaître la miséricorde dans les dons reçus, la justice et la promesse du retour.",
  "contexte": null,
  "etapes": [
   1,
   14,
   26,
   46
  ],
  "liens": {
   "1": "La balance relie le ciel à l’étal du marchand. L’ordre établi dans la création appelle chacun à peser honnêtement.",
   "14": "Argile et feu rappellent les origines différentes des deux destinataires. Le même refrain les invite à reconnaître les dons qui les entourent.",
   "26": "Même ces merveilles passent. Seul demeure le Seigneur vers qui se tournent les créatures et devant qui elles répondront.",
   "46": "La crainte de comparaître change alors de perspective. Elle ouvre sur des jardins où l’eau et les fruits sont à portée de main.",
   "62": "Deux autres jardins prolongent l’invitation. Le refrain qui accompagnait les dons présents revient devant les dons promis."
  },
  "mots": [
   [
    4,
    "ٱلْبَيَانَ",
    "ب ي ن",
    "Expression, capacité de rendre sa pensée claire."
   ],
   [
    7,
    "ٱلْمِيزَانَ",
    "و ز ن",
    "Balance, ordre et exigence d’équité."
   ],
   [
    26,
    "فَانٍۢ",
    "ف ن ي",
    "Périssable, voué à disparaître."
   ]
  ],
  "lecon": 1
 },
 56: {
  "idee": "Les gestes ordinaires de semer, boire et allumer un feu préparent à reconnaître Celui dont dépend aussi notre dernier souffle.",
  "contexte": null,
  "etapes": [
   1,
   57,
   75
  ],
  "liens": {
   "1": "L’événement renverse les rangs humains. Les montagnes deviennent poussière et trois groupes apparaissent.",
   "11": "Ceux qui prenaient les devants sont désormais les plus proches. Leur parole est débarrassée de toute blessure.",
   "27": "Le deuxième groupe reçoit l’ombre et l’eau abondantes, images d’un repos sans menace de manque.",
   "41": "La même attente d’ombre et d’eau tourne au désarroi pour ceux qui niaient le retour. Fumée et eau brûlante ne soulagent rien.",
   "57": "Avant le dernier souffle, un simple champ révèle déjà la limite de notre pouvoir. Nous semons sans pouvoir garantir la germination.",
   "75": "Le serment par les positions des étoiles souligne la grandeur du Coran. Au chevet du mourant, aucun témoin ne peut faire revenir l’âme.",
   "88": "Les trois groupes du début reparaissent. L’événement cosmique rejoint ainsi l’expérience la plus personnelle, la fin de chaque vie."
  },
  "mots": [
   [
    10,
    "وَٱلسَّـٰبِقُونَ",
    "س ب ق",
    "Devancer, prendre les devants dans le bien."
   ],
   [
    64,
    "تَزْرَعُونَهُۥٓ",
    "ز ر ع",
    "Faire pousser, au-delà du geste de semer."
   ],
   [
    85,
    "أَقْرَبُ",
    "ق ر ب",
    "Plus proche, une proximité qui échappe aux témoins."
   ]
  ],
  "lecon": 0
 },
 57: {
  "idee": "Ce que nous possédons nous est confié pour un temps et prend sa valeur dans ce que nous en faisons pour la justice.",
  "contexte": null,
  "etapes": [
   1,
   12,
   25
  ],
  "liens": {
   "1": "Le Premier et le Dernier connaît même ce qui entre dans la terre. Nos possessions s’inscrivent dans une histoire plus longue que nous.",
   "7": "Ce qui nous est parvenu passera à d’autres. Le don est appelé un beau prêt pour rendre sensible la promesse d’une récompense multipliée.",
   "12": "La lumière des croyants rend visible ce qu’ils ont préparé. Derrière le mur, les autres découvrent qu’on ne peut emprunter cette lumière au dernier moment.",
   "16": "Le cœur peut encore revivre comme un sol arrosé. En revanche, le prestige de ce monde jaunit comme une récolte.",
   "25": "Le Livre donne des repères, la balance figure l’équité et le fer rappelle les moyens concrets dont les hommes disposent pour agir."
  },
  "mots": [
   [
    7,
    "مُّسْتَخْلَفِينَ",
    "خ ل ف",
    "Successeurs, dépositaires après d’autres."
   ],
   [
    11,
    "قَرْضًا",
    "ق ر ض",
    "Prêt, image du don dont Allah promet la récompense."
   ],
   [
    16,
    "تَخْشَعَ",
    "خ ش ع",
    "S’adoucir, devenir réceptif au rappel."
   ]
  ],
  "lecon": 0
 },
 58: {
  "idee": "Allah entend la plainte d’une femme isolée aussi bien que les conversations dont un groupe voudrait exclure les autres.",
  "contexte": [
   1,
   0,
   "Une femme conteste auprès du Prophète une formule prononcée par son époux qui la prive de vie conjugale. Le texte commence par reconnaître que sa plainte a été entendue."
  ],
  "etapes": [
   1,
   5,
   14
  ],
  "liens": {
   "1": "Comparer son épouse à sa mère ne la transforme pas en mère. Cette parole injuste exige réparation avant la reprise de la vie intime.",
   "5": "Puisqu’Allah entend les propos privés, les confidences doivent servir le bien. Faire une place dans l’assemblée traduit le même souci d’inclusion.",
   "14": "À l’inverse, les faux serments servent de bouclier à ceux qui veulent cacher leur conduite. Ils ne peuvent la dissimuler à Allah."
  },
  "mots": [
   [
    1,
    "سَمِعَ",
    "س م ع",
    "Entendre, jusque dans une plainte privée."
   ],
   [
    9,
    "تَنَـٰجَيْتُمْ",
    "ن ج و",
    "Confidence, échange soustrait aux autres."
   ],
   [
    11,
    "تَفَسَّحُوا۟",
    "ف س ح",
    "Faire place, ici dans une assemblée."
   ]
  ],
  "lecon": 1
 },
 59: {
  "idee": "L’expulsion d’un groupe retranché et l’accueil des émigrés montrent la différence entre se croire protégé et protéger réellement autrui.",
  "contexte": null,
  "etapes": [
   1,
   6,
   18
  ],
  "liens": {
   "1": "Les forteresses paraissaient garantir la sécurité. Pourtant, leurs habitants finissent par démolir leurs propres maisons.",
   "6": "Que faire des biens laissés ? Leur répartition évite qu’ils circulent seulement entre les riches. Les habitants qui accueillent les émigrés partagent malgré leurs propres besoins.",
   "11": "À cet accueil réel s’opposent des alliés qui promettent de partir ensemble mais abandonnent les leurs au moment critique.",
   "18": "La montagne qui se fendrait sous le poids du rappel invite à examiner son propre cœur. La fin nomme Celui qui connaît le visible et le caché."
  },
  "mots": [
   [
    2,
    "حُصُونُهُم",
    "ح ص ن",
    "Forteresses, sécurité que l’on croyait absolue."
   ],
   [
    9,
    "وَيُؤْثِرُونَ",
    "أ ث ر",
    "Préférer, donner priorité à autrui."
   ],
   [
    18,
    "لِغَدٍۢ",
    "غ د و",
    "Demain, image du jour où l’on retrouvera ses actes."
   ]
  ],
  "lecon": 1
 },
 60: {
  "idee": "La fidélité à Allah demande de distinguer une hostilité réelle d’une simple différence de croyance.",
  "contexte": [
   12,
   4891,
   "Aïcha rapporte que le Prophète recevait l’engagement des croyantes venues le rejoindre en se référant aux conditions du verset 12."
  ],
  "etapes": [
   1,
   8,
   10
  ],
  "liens": {
   "1": "Le début parle d’adversaires qui ont expulsé le Messager et les croyants. Leur communiquer des secrets expose la communauté.",
   "4": "Ibrahim refuse le culte de son peuple mais s’en remet à Allah. L’hostilité présente peut encore laisser place à l’affection.",
   "8": "La distinction est explicite. À qui ne combat ni n’expulse, le texte permet la bienveillance et recommande l’équité.",
   "10": "Dans le cas des femmes venues chercher refuge, cette équité implique de considérer leur foi déclarée et les droits matériels liés aux unions précédentes."
  },
  "mots": [
   [
    1,
    "بِٱلْمَوَدَّةِ",
    "و د د",
    "Affection, ici exploitée dans un conflit."
   ],
   [
    8,
    "تَبَرُّوهُمْ",
    "ب ر ر",
    "Bien agir, bienveillance active envers les gens pacifiques."
   ],
   [
    8,
    "وَتُقْسِطُوٓا۟",
    "ق س ط",
    "Être équitable, respecter les droits d’autrui."
   ]
  ],
  "lecon": 0
 },
 61: {
  "idee": "Une parole de foi prend sa force lorsque des personnes agissent ensemble pour tenir ce qu’elles ont promis.",
  "contexte": null,
  "etapes": [
   1,
   5,
   10
  ],
  "liens": {
   "1": "Les pierres d’un édifice se soutiennent mutuellement. L’image donne à voir la solidité d’un groupe dont les actes suivent les paroles.",
   "5": "Les gens de Moussa savaient qu’il était envoyé et lui faisaient pourtant du tort. Issa confirme ce qui précède et annonce Ahmad.",
   "10": "Le commerce proposé engage les biens et les personnes en vue du pardon. Les disciples d’Issa en donnent l’exemple en répondant à son appel."
  },
  "mots": [
   [
    3,
    "مَقْتًا",
    "م ق ت",
    "Vive réprobation, devant l’écart entre dire et faire."
   ],
   [
    4,
    "صَفًّۭا",
    "ص ف ف",
    "Rang, cohésion de ceux qui agissent ensemble."
   ],
   [
    10,
    "تِجَـٰرَةٍۢ",
    "ت ج ر",
    "Commerce, image d’un engagement qui porte du fruit."
   ]
  ],
  "lecon": 0
 },
 62: {
  "idee": "Le vendredi révèle ce que signifie avoir appris le Livre quand un gain immédiat réclame notre attention.",
  "contexte": [
   11,
   0,
   "Alors que le Prophète se tient debout, des auditeurs le quittent pour une activité marchande ou une distraction. La fin éclaire le rappel concernant la prière du vendredi."
  ],
  "etapes": [
   1,
   9
  ],
  "liens": {
   "1": "Le Messager récite, purifie et enseigne. Recevoir des mots n’est donc qu’un commencement.",
   "5": "L’âne transporte des livres sans rien apprendre. L’image vise ceux qui ont reçu une responsabilité et n’en font rien.",
   "9": "La caravane qui attire les auditeurs met cette leçon à l’épreuve. Le commerce peut reprendre après la prière."
  },
  "mots": [
   [
    2,
    "وَيُعَلِّمُهُمُ",
    "ع ل م",
    "Enseigner, rendre le Livre et la sagesse accessibles."
   ],
   [
    5,
    "يَحْمِلُ",
    "ح م ل",
    "Porter, ici sans profiter de ce que l’on transporte."
   ],
   [
    9,
    "فَٱسْعَوْا۟",
    "س ع ي",
    "Se diriger résolument vers le rappel."
   ]
  ],
  "lecon": 0
 },
 63: {
  "idee": "Ce que l’on fait de son argent et du temps qui reste révèle davantage que les déclarations les plus convaincantes.",
  "contexte": null,
  "etapes": [
   1,
   9
  ],
  "liens": {
   "1": "Les poutres appuyées impressionnent mais ne se tiennent pas seules. Ceux qui parlent si bien pensent que chaque cri les vise et veulent priver les autres de ressources.",
   "9": "L’avertissement se tourne alors vers les croyants. Donner aujourd’hui évite d’avoir à réclamer un délai quand la mort arrive."
  },
  "mots": [
   [
    2,
    "جُنَّةًۭ",
    "ج ن ن",
    "Bouclier, usage défensif des serments."
   ],
   [
    4,
    "خُشُبٌۭ",
    "خ ش ب",
    "Bois, apparence imposante sans vie intérieure."
   ],
   [
    9,
    "تُلْهِكُمْ",
    "ل ه و",
    "Distraire, détourner de l’essentiel."
   ]
  ],
  "lecon": 0
 },
 64: {
  "idee": "Le vrai gain apparaît au rassemblement et se prépare dans notre manière de traverser une perte, de pardonner et de partager.",
  "contexte": null,
  "etapes": [
   1,
   11
  ],
  "liens": {
   "1": "Le Créateur connaît ce qu’on ne dit pas. Il peut donc évaluer autrement que nous une vie apparemment réussie.",
   "5": "Ceux qui niaient le retour verront ce qu’ils ont réellement gagné ou perdu.",
   "11": "Une famille aimée peut devenir une épreuve. La réponse proposée allie vigilance, pardon et générosité selon ses moyens."
  },
  "mots": [
   [
    9,
    "يَجْمَعُكُمْ",
    "ج م ع",
    "Rassembler, réunir tous les hommes."
   ],
   [
    9,
    "ٱلتَّغَابُنِ",
    "غ ب ن",
    "Perte, écart entre gain apparent et résultat réel."
   ],
   [
    16,
    "شُحَّ",
    "ش ح ح",
    "Avidité, tendance à retenir pour soi."
   ]
  ],
  "lecon": 0
 },
 65: {
  "idee": "La rupture du couple ne suspend pas les obligations envers la personne dont on se sépare.",
  "contexte": null,
  "etapes": [
   1,
   8
  ],
  "liens": {
   "1": "Compter le délai protège le logement et laisse ouverte une réconciliation. Si les parents se séparent, l’allaitement demande encore concertation et prise en charge.",
   "8": "Le rappel des cités qui ont négligé les commandements donne du poids à ces règles domestiques. Allah connaît aussi ce qui se passe dans une maison."
  },
  "mots": [
   [
    1,
    "ٱلْعِدَّةَ",
    "ع د د",
    "Compter, respecter la durée du délai."
   ],
   [
    2,
    "مَخْرَجًۭا",
    "خ ر ج",
    "Issue, possibilité qui s’ouvre dans la difficulté."
   ],
   [
    7,
    "سَعَةٍۢ",
    "و س ع",
    "Aisance, mesure des moyens dont on dispose."
   ]
  ],
  "lecon": 0
 },
 66: {
  "idee": "Même dans la maison d’un prophète, la confiance se répare par le repentir et chacun demeure responsable de sa foi.",
  "contexte": [
   1,
   4912,
   "Aïcha rapporte un épisode où le Prophète renonce à du miel après des remarques de ses épouses. Ce récit éclaire la distinction entre un choix personnel et un interdit."
  ],
  "etapes": [
   1,
   6,
   10
  ],
  "liens": {
   "1": "Le désir de satisfaire ses proches ne transforme pas le permis en interdit. La divulgation d’une confidence appelle ensuite un retour sincère.",
   "6": "Le passage du foyer du Prophète à toutes les familles élargit la responsabilité. Chacun commence par se corriger lui-même.",
   "10": "Être épouse d’un prophète ne sauve pas automatiquement. À l’inverse, l’épouse de Pharaon peut demander une demeure auprès d’Allah. Maryam illustre à son tour une foi personnelle."
  },
  "mots": [
   [
    1,
    "تُحَرِّمُ",
    "ح ر م",
    "Interdire, ici se priver de ce qui est permis."
   ],
   [
    3,
    "أَسَرَّ",
    "س ر ر",
    "Confier un secret à quelqu’un."
   ],
   [
    8,
    "نَّصُوحًا",
    "ن ص ح",
    "Sincère, qualité du repentir demandé."
   ]
  ],
  "lecon": 0
 },
 67: {
  "idee": "Le ciel, les oiseaux et l’eau sous nos pieds révèlent combien notre sécurité quotidienne dépend de Celui qui éprouve nos actes.",
  "contexte": null,
  "etapes": [
   1,
   6,
   15
  ],
  "liens": {
   "1": "Le regard cherche une faille et revient épuisé, sans en trouver. Celui qui nous invite à examiner la création nous demande aussi de veiller à la qualité de nos actes.",
   "6": "À ce regard attentif s’oppose le regret de ceux qui n’ont voulu ni écouter ni réfléchir.",
   "12": "L’écoute sincère change les choix faits loin des regards. Le Créateur connaît même les intentions cachées.",
   "15": "Ce même Seigneur soutient les oiseaux quand ils replient leurs ailes et rend la terre praticable. Cette stabilité est un don.",
   "23": "La dernière question ramène à un verre d’eau. Si toute l’eau devenait inaccessible, aucun de nos prétendus protecteurs ne pourrait en garantir le retour."
  },
  "mots": [
   [
    1,
    "ٱلْمُلْكُ",
    "م ل ك",
    "Royauté, pouvoir qui embrasse toute chose."
   ],
   [
    2,
    "أَحْسَنُ",
    "ح س ن",
    "Meilleur, critère de qualité des actes."
   ],
   [
    30,
    "غَوْرًۭا",
    "غ و ر",
    "Enfoncé, hors de portée dans le sol."
   ]
  ],
  "lecon": 1
 },
 68: {
  "idee": "La noblesse du caractère se mesure au traitement des plus faibles, surtout lorsqu’on croit pouvoir agir sans témoin.",
  "contexte": null,
  "etapes": [
   1,
   17,
   34
  ],
  "liens": {
   "1": "Le serment par la plume et ce qu’on écrit donne du poids au témoignage sur le caractère du Prophète face aux accusations.",
   "8": "À ce caractère s’oppose celui qui jure beaucoup mais sème la médisance. Son assurance ne mérite pas la confiance.",
   "17": "Les propriétaires jurent de récolter tôt pour écarter les pauvres. Au matin, le jardin dévasté leur fait reconnaître leur propre injustice.",
   "34": "Le jardin perdu dément l’idée qu’être riche garantit un accueil favorable. Aucune promesse ne rend justes et coupables interchangeables.",
   "48": "Devant ces résistances, le Prophète est invité à patienter. L’histoire de Younous rappelle aussi qu’Allah peut relever celui qui L’appelle dans la détresse."
  },
  "mots": [
   [
    1,
    "وَٱلْقَلَمِ",
    "ق ل م",
    "Plume, instrument qui garde la trace des mots."
   ],
   [
    4,
    "خُلُقٍ",
    "خ ل ق",
    "Caractère, manière durable d’agir."
   ],
   [
    25,
    "حَرْدٍۢ",
    "ح ر د",
    "Détermination, ici au service du refus de partager."
   ]
  ],
  "lecon": 0
 },
 69: {
  "idee": "Le Jugement qui semblait lointain devient personnel au moment où chacun reçoit le récit de sa propre vie.",
  "contexte": null,
  "etapes": [
   1,
   19,
   38
  ],
  "liens": {
   "1": "Le titre répété éveille l’attention. Les peuples qui avaient traité le jugement de mensonge n’ont pu empêcher leur propre chute.",
   "13": "Les désastres locaux laissent place à un bouleversement qui touche la terre et les montagnes ensemble.",
   "19": "La scène se resserre sur une personne. Heureuse de s’être préparée, elle invite les autres à lire son livre.",
   "25": "L’autre voudrait n’avoir rien reçu. Son argent et son autorité ne compensent pas son indifférence envers le pauvre.",
   "38": "Le serment par le visible et l’invisible garantit le sérieux de cet avertissement. Il vient du Seigneur des mondes."
  },
  "mots": [
   [
    1,
    "ٱلْحَآقَّةُ",
    "ح ق ق",
    "Inévitable, une réalité qui s’imposera."
   ],
   [
    19,
    "كِتَـٰبَهُۥ",
    "ك ت ب",
    "Livre, ici le bilan que chacun reçoit."
   ],
   [
    20,
    "حِسَابِيَهْ",
    "ح س ب",
    "Compte, rencontre à laquelle le croyant se préparait."
   ]
  ],
  "lecon": 0
 },
 70: {
  "idee": "Contre l’impatience qui nous affole dans le manque et nous ferme dans l’abondance, la sourate propose la constance et le partage.",
  "contexte": null,
  "etapes": [
   1,
   19,
   36
  ],
  "liens": {
   "1": "Un homme réclame que le châtiment arrive. L’ascension des anges rappelle que notre mesure du temps ne fixe pas l’échéance d’Allah.",
   "8": "Le ciel semble fondre et les montagnes perdent la consistance de la roche. Même les liens familiaux ne garantissent plus de protection.",
   "19": "Comment sortir de la panique ? La prière régulière, les droits accordés au pauvre et les engagements tenus transforment les habitudes.",
   "36": "Se presser autour du Messager ne suffit donc pas. À la sortie des tombes, chacun retrouvera ce qu’il a préparé."
  },
  "mots": [
   [
    19,
    "هَلُوعًا",
    "ه ل ع",
    "Inquiet, tiraillé par la peur de manquer."
   ],
   [
    23,
    "دَآئِمُونَ",
    "د و م",
    "Assidus, fidèles dans la durée."
   ],
   [
    24,
    "حَقٌّۭ",
    "ح ق ق",
    "Droit, part reconnue au démuni."
   ]
  ],
  "lecon": 1
 },
 71: {
  "idee": "Nouh varie les moments, les mots et la manière d’appeler son peuple sans pouvoir choisir la réponse à sa place.",
  "contexte": null,
  "etapes": [
   1,
   5,
   21
  ],
  "liens": {
   "1": "Nouh avertit avant le châtiment. Le temps qui reste permet encore de demander pardon.",
   "5": "Aux doigts dans les oreilles et aux vêtements rabattus pour ne pas entendre, il répond par de nouvelles approches, de l’entretien discret à l’appel public.",
   "21": "L’influence des chefs et des idoles explique cet enfermement. Après avoir exposé ses efforts, Nouh remet leur sort à Allah et demande pardon pour les croyants."
  },
  "mots": [
   [
    5,
    "دَعَوْتُ",
    "د ع و",
    "Appeler, ici un effort renouvelé chaque jour."
   ],
   [
    10,
    "ٱسْتَغْفِرُوا۟",
    "غ ف ر",
    "Pardonner, ouvrir un avenir malgré les fautes."
   ],
   [
    7,
    "وَٱسْتَكْبَرُوا۟",
    "ك ب ر",
    "S’enorgueillir, se fermer délibérément au rappel."
   ]
  ],
  "lecon": 0
 },
 72: {
  "idee": "En écoutant le Coran, des djinns apprennent à distinguer la direction venue d’Allah des prétentions à connaître l’invisible.",
  "contexte": null,
  "etapes": [
   1,
   16
  ],
  "liens": {
   "1": "Ces auditeurs inattendus révisent les propos qu’ils acceptaient autrefois. Ils reconnaissent aussi que tous les djinns ne font pas les mêmes choix.",
   "16": "L’eau abondante elle-même peut devenir une épreuve. L’essentiel reste de savoir qui l’on invoque quand on entre dans un lieu de prière.",
   "20": "Le Messager répond en son propre nom. Il invoque Allah seul et ne connaît pas de lui-même la date de ce qui est annoncé."
  },
  "mots": [
   [
    1,
    "عَجَبًۭا",
    "ع ج ب",
    "Étonnant, ce qui interrompt les habitudes d’écoute."
   ],
   [
    2,
    "ٱلرُّشْدِ",
    "ر ش د",
    "Rectitude, direction qu’ils reconnaissent aussitôt."
   ],
   [
    26,
    "ٱلْغَيْبِ",
    "غ ي ب",
    "Invisible, ce qui échappe aux créatures."
   ]
  ],
  "lecon": 0
 },
 73: {
  "idee": "La récitation patiente de la nuit prépare à supporter les paroles difficiles du jour, selon les forces de chacun.",
  "contexte": [
   20,
   0,
   "Le dernier verset évoque des croyants qui veillent une grande partie de la nuit. La maladie, les voyages et d’autres obligations expliquent l’allègement final."
  ],
  "etapes": [
   1,
   10,
   20
  ],
  "liens": {
   "1": "Quand les occupations se taisent, la voix et l’attention peuvent mieux se rejoindre. Cette préparation soutient une lourde mission.",
   "10": "La première épreuve de cette préparation est d’entendre le démenti sans répondre avec brutalité. Le sort de Pharaon rappelle que le jugement appartient à Allah.",
   "20": "Le dernier verset tient compte de la maladie et des voyages. L’allègement permet de garder le lien avec le Coran malgré des capacités différentes."
  },
  "mots": [
   [
    4,
    "وَرَتِّلِ",
    "ر ت ل",
    "Réciter distinctement, laisser chaque mot se déployer."
   ],
   [
    5,
    "ثَقِيلًا",
    "ث ق ل",
    "Lourd, le poids de la parole à transmettre."
   ],
   [
    20,
    "تَيَسَّرَ",
    "ي س ر",
    "Accessible, ce qu’on peut réellement réciter."
   ]
  ],
  "lecon": 0
 },
 74: {
  "scenes": {
   "32": "Les gens des jardins interrogent ceux qui se trouvent dans le Feu. Leur réponse relie le refus du Jour du compte à leur manière de vivre."
  },
  "idee": "Se lever pour avertir exige de purifier sa conduite et de rester lucide devant ceux qui refusent d’écouter.",
  "contexte": [
   1,
   4925,
   "Après une interruption de la révélation, le Prophète revoit l’ange. Effrayé, il demande qu’on le couvre. L’ordre de se lever pour avertir prend alors tout son sens."
  ],
  "etapes": [
   1,
   32
  ],
  "liens": {
   "1": "Celui qui s’enveloppe est invité à se lever. Avant le discours aux autres viennent la grandeur d’Allah, la propreté et la patience.",
   "8": "Un homme réfléchit longuement mais utilise sa réflexion pour disqualifier le message comme magie. Sa richesse n’empêche pas son erreur.",
   "32": "La lune, la nuit et l’aube sont prises à témoin de la gravité de l’avertissement. Les intéressés reconnaissent avoir négligé la prière et le pauvre et nié le Jugement.",
   "49": "Les ânes sauvages qui fuient le lion rendent visible le paradoxe. On fuit le rappel comme un danger alors qu’il avertit du danger."
  },
  "mots": [
   [
    2,
    "فَأَنذِرْ",
    "ن ذ ر",
    "Avertir, prévenir avant que le mal arrive."
   ],
   [
    4,
    "فَطَهِّرْ",
    "ط ه ر",
    "Purifier, jusque dans le vêtement."
   ],
   [
    38,
    "رَهِينَةٌ",
    "ر ه ن",
    "En gage, chacun lié à ses propres choix."
   ]
  ],
  "lecon": 0
 },
 75: {
  "idee": "Celui qui a formé notre corps jusque dans les détails peut nous relever et nous faire reconnaître ce que nous avons fait.",
  "contexte": null,
  "etapes": [
   1,
   16,
   26
  ],
  "liens": {
   "1": "Les serments par la Résurrection et l’âme qui se blâme rapprochent le compte futur d’une expérience présente, le reproche intérieur.",
   "16": "Celui qui peut réunir les os assure aussi au Prophète qu’Il rassemblera la récitation. Il peut donc écouter sans précipiter sa langue.",
   "20": "Une autre hâte apparaît chez ceux qui préfèrent l’immédiat. Le contraste entre les visages lumineux et assombris dévoile le résultat de ce choix.",
   "26": "Au dernier souffle, personne ne peut retenir la vie. Celui qui l’avait donnée à partir d’une goutte peut la rendre."
  },
  "mots": [
   [
    2,
    "ٱللَّوَّامَةِ",
    "ل و م",
    "Se reprocher, mouvement intérieur de la conscience."
   ],
   [
    4,
    "بَنَانَهُۥ",
    "ب ن ن",
    "Extrémités des doigts, détail de la création."
   ],
   [
    20,
    "ٱلْعَاجِلَةَ",
    "ع ج ل",
    "Immédiat, ce que l’on préfère à la vie future."
   ]
  ],
  "lecon": 0
 },
 76: {
  "idee": "La reconnaissance prend sa forme la plus désintéressée lorsqu’on nourrit quelqu’un sans même attendre son merci.",
  "contexte": null,
  "etapes": [
   1,
   5,
   23
  ],
  "liens": {
   "1": "L’homme a reçu de quoi entendre, voir et choisir sa route. Ses dons lui permettent de répondre librement.",
   "5": "Les justes utilisent cette liberté pour nourrir même un captif. Ils ne demandent rien aux bénéficiaires et Allah reconnaît Lui-même leur effort.",
   "23": "La patience et le rappel quotidien entretiennent cette liberté face à l’attrait du gain immédiat."
  },
  "mots": [
   [
    2,
    "أَمْشَاجٍۢ",
    "م ش ج",
    "Mélange, origine modeste de l’être humain."
   ],
   [
    8,
    "وَيُطْعِمُونَ",
    "ط ع م",
    "Nourrir, faire parvenir le repas à l’autre."
   ],
   [
    9,
    "شُكُورًا",
    "ش ك ر",
    "Remerciement, auquel les donateurs renoncent."
   ]
  ],
  "lecon": 0
 },
 77: {
  "idee": "Chaque retour du refrain invite à reconsidérer un signe du jugement avant qu’il ne soit trop tard pour répondre.",
  "contexte": null,
  "etapes": [
   1,
   16,
   29
  ],
  "liens": {
   "1": "Les serments enchaînent des mouvements d’envoi, de dispersion et de séparation. Leur cadence prépare l’affirmation que le rendez-vous annoncé aura lieu.",
   "16": "Le rappel passe des peuples disparus à notre propre origine. La même terre accueille les vivants et les morts.",
   "29": "L’ombre attendue ne protège même pas des flammes. L’image retourne en déception l’espoir d’un abri de dernière minute.",
   "41": "À cette ombre trompeuse répondent l’ombre fraîche et les sources des pieux. Le refrain invite à croire avant de constater la différence."
  },
  "mots": [
   [
    1,
    "وَٱلْمُرْسَلَـٰتِ",
    "ر س ل",
    "Envoyés, ouverture sur une succession ordonnée."
   ],
   [
    13,
    "ٱلْفَصْلِ",
    "ف ص ل",
    "Décision, moment où les différends seront tranchés."
   ],
   [
    15,
    "لِّلْمُكَذِّبِينَ",
    "ك ذ ب",
    "Démentir, traiter de mensonge l’avertissement."
   ]
  ],
  "lecon": 0
 },
 78: {
  "idee": "Le rythme du sommeil et du réveil prépare à comprendre la grande nouvelle disputée au début, celle de la résurrection.",
  "contexte": null,
  "etapes": [
   1,
   17,
   37
  ],
  "liens": {
   "1": "La nouvelle divise les auditeurs. Avant d’en décrire l’accomplissement, la sourate leur fait regarder une journée ordinaire.",
   "6": "La terre est comparée à un lit et les montagnes à des piquets. La nuit couvre les activités comme un vêtement et le jour les relance.",
   "17": "Au réveil quotidien succède un réveil collectif. La Trompe rassemble les hommes et les montagnes elles-mêmes semblent devenir un mirage.",
   "21": "Ce qui paraissait oublié est alors retrouvé dans un registre. Les transgresseurs n’attendaient aucun compte.",
   "31": "Au manque d’eau fraîche répondent les jardins. Le don du Seigneur dépasse la seule idée d’un décompte.",
   "37": "Même les anges attendent la permission de parler. Souhaiter devenir poussière exprime le regret extrême de celui qui voit ses actes."
  },
  "mots": [
   [
    2,
    "ٱلنَّبَإِ",
    "ن ب أ",
    "Nouvelle, annonce d’une importance décisive."
   ],
   [
    9,
    "سُبَاتًۭا",
    "س ب ت",
    "Repos, interruption des activités."
   ],
   [
    17,
    "ٱلْفَصْلِ",
    "ف ص ل",
    "Décision, séparation entre des issues différentes."
   ]
  ],
  "lecon": 0
 },
 79: {
  "idee": "La question urgente porte sur ce que chacun prépare pour l’Heure dont seul Allah connaît le moment.",
  "contexte": null,
  "etapes": [
   1,
   15,
   27
  ],
  "liens": {
   "1": "Les serments évoquent des mouvements puissants et ordonnés. Ils préparent le passage soudain de l’immobilité des tombes au rassemblement.",
   "6": "Ceux qui trouvent impossible de revenir à partir d’os usés découvrent qu’un seul cri suffit.",
   "15": "Pharaon illustre le refus de toute limite. Moussa l’invite à se purifier mais il proclame sa propre suprématie.",
   "27": "La hauteur du ciel remet cette prétention à sa place. Celui qui l’a construit peut aisément recréer l’homme.",
   "34": "La véritable différence se situe donc dans nos choix. Préférer l’immédiat ou retenir un désir conduit à deux demeures différentes.",
   "42": "La date appartient à Allah. Le Messager peut déjà nous avertir et une vie entière semblera alors aussi courte qu’un soir."
  },
  "mots": [
   [
    19,
    "فَتَخْشَىٰ",
    "خ ش ي",
    "Révérence, fruit attendu de la connaissance."
   ],
   [
    17,
    "طَغَىٰ",
    "ط غ ي",
    "Dépasser la limite, ici par abus de pouvoir."
   ],
   [
    40,
    "ٱلْهَوَىٰ",
    "ه و ي",
    "Passion, désir que l’on peut retenir."
   ]
  ],
  "lecon": 0
 },
 80: {
  "idee": "La personne qui cherche sincèrement à apprendre mérite l’attention même quand quelqu’un de plus influent occupe déjà la conversation.",
  "contexte": [
   1,
   0,
   "Un aveugle vient chercher un enseignement pendant que l’attention se porte sur une personne qui se croit sans besoin."
  ],
  "etapes": [
   1,
   17,
   33
  ],
  "liens": {
   "1": "L’aveugle fait la démarche de venir. L’autre se croit sans besoin. Le reproche réoriente l’attention vers la disponibilité de l’auditeur.",
   "17": "Celui qui se croit indépendant est invité à regarder son commencement. Il n’a maîtrisé ni sa naissance ni le terme de sa vie.",
   "24": "Pour s’en convaincre, un repas suffit. Avant le fruit, il a fallu la pluie, la terre ouverte et la pousse.",
   "33": "Ceux qui partageaient la même table auront chacun leur préoccupation. Les visages révèlent alors la joie ou l’angoisse."
  },
  "mots": [
   [
    1,
    "عَبَسَ",
    "ع ب س",
    "Froncer les sourcils, un refus perceptible avant les mots."
   ],
   [
    3,
    "يَزَّكَّىٰٓ",
    "ز ك و",
    "Se purifier, progresser grâce à ce qu’on reçoit."
   ],
   [
    8,
    "يَسْعَىٰ",
    "س ع ي",
    "S’empresser, effort de celui qui vient apprendre."
   ]
  ],
  "lecon": 0
 },
 81: {
  "idee": "Le bouleversement du monde dévoile les actes cachés et donne toute son urgence au message transmis fidèlement.",
  "contexte": null,
  "etapes": [
   1,
   15
  ],
  "liens": {
   "1": "Au milieu des astres bouleversés, la question adressée à la fillette enterrée vivante révèle son innocence et met en cause ses meurtriers.",
   "15": "Les serments par les astres, la nuit et l’aube qui respire soulignent la fiabilité de la transmission. Comme le jour qui se lève, le message rend la route visible."
  },
  "mots": [
   [
    1,
    "كُوِّرَتْ",
    "ك و ر",
    "Enrouler, image du soleil dont la lumière disparaît."
   ],
   [
    8,
    "ٱلْمَوْءُۥدَةُ",
    "و أ د",
    "Enterrée vivante, la victime à qui la parole revient."
   ],
   [
    18,
    "وَٱلصُّبْحِ",
    "ص ب ح",
    "Matin, lumière qui se déploie comme un souffle."
   ]
  ],
  "lecon": 0
 },
 82: {
  "idee": "Le Créateur qui nous a façonnés avec soin nous invite à ne pas prendre Sa générosité pour une absence de jugement.",
  "contexte": null,
  "etapes": [
   1,
   6,
   13
  ],
  "liens": {
   "1": "Le ciel s’ouvre et les tombes se retournent. Ce qui était enfoui ressort, y compris les conséquences laissées derrière soi.",
   "6": "Le regard revient du ciel au corps harmonieusement formé. La générosité du Créateur n’empêche pas les témoins de consigner nos choix.",
   "13": "Les registres conduisent à des issues différentes. Même la personne la plus proche ne pourra décider du sort d’une autre."
  },
  "mots": [
   [
    1,
    "ٱنفَطَرَتْ",
    "ف ط ر",
    "Se fendre, rupture de l’ordre familier."
   ],
   [
    6,
    "غَرَّكَ",
    "غ ر ر",
    "Tromper, donner une fausse assurance."
   ],
   [
    11,
    "كَـٰتِبِينَ",
    "ك ت ب",
    "Écrire, conserver la trace des actes."
   ]
  ],
  "lecon": 0
 },
 83: {
  "idee": "Le commerçant qui veut tout recevoir et donne moins oublie qu’il devra lui aussi rendre des comptes.",
  "contexte": null,
  "etapes": [
   1,
   7,
   29
  ],
  "liens": {
   "1": "Le même homme change de mesure selon son intérêt. La question du réveil après la mort révèle pourquoi ce détail compte.",
   "7": "La rouille ne couvre pas le métal en un instant. À force de répéter une faute, le cœur peine à reconnaître le vrai.",
   "18": "Au registre des actes injustes répond celui des justes. Leurs visages expriment déjà le bonheur de l’accueil reçu.",
   "29": "Le renversement final rappelle la balance du début. Ceux qui se croyaient en position de juger les croyants découvrent leur propre résultat."
  },
  "mots": [
   [
    1,
    "لِّلْمُطَفِّفِينَ",
    "ط ف ف",
    "Frauder, retrancher même une petite quantité."
   ],
   [
    2,
    "يَسْتَوْفُونَ",
    "و ف ي",
    "Exiger la pleine mesure pour soi."
   ],
   [
    14,
    "رَانَ",
    "ر ي ن",
    "Rouille, effet cumulatif des fautes sur le cœur."
   ]
  ],
  "lecon": 0
 },
 84: {
  "idee": "Chaque effort nous rapproche d’une rencontre avec Allah, même quand nous pensons avancer sans destination.",
  "contexte": null,
  "etapes": [
   1,
   6,
   16
  ],
  "liens": {
   "1": "Ciel et terre répondent à leur Seigneur. L’homme suit lui aussi une trajectoire dont il ne choisit pas le terme.",
   "6": "Recevoir le registre derrière le dos rend visible l’échec de celui qui pensait ne jamais revenir. L’autre rejoint les siens dans la joie.",
   "16": "Crépuscule, nuit et pleine lune sont pris à témoin du passage d’un état à l’autre. Refuser de se prosterner ne suspend pas cette progression."
  },
  "mots": [
   [
    6,
    "كَادِحٌ",
    "ك د ح",
    "Peiner, avancer au prix d’un effort."
   ],
   [
    8,
    "يَسِيرًۭا",
    "ي س ر",
    "Facile, compte accueilli avec indulgence."
   ],
   [
    19,
    "طَبَقًا",
    "ط ب ق",
    "Étape, état auquel succède un autre."
   ]
  ],
  "lecon": 0
 },
 85: {
  "idee": "Les persécuteurs qui regardent les croyants souffrir oublient qu’ils sont eux-mêmes vus par Allah.",
  "contexte": null,
  "etapes": [
   1,
   12
  ],
  "liens": {
   "1": "Le serment par le témoin et ce dont il témoigne éclaire la scène. Les persécuteurs sont assis devant les fosses mais Allah voit aussi ce qu’ils font.",
   "12": "Celui qui peut recommencer la création peut rendre justice aux victimes. La porte du repentir est encore mentionnée pour les coupables.",
   "17": "Pharaon et les Thamoud rappellent les limites de la puissance. Le Coran demeure préservé malgré ceux qui le démentent."
  },
  "mots": [
   [
    3,
    "وَشَاهِدٍۢ",
    "ش ه د",
    "Témoin, thème qui revient dans le récit."
   ],
   [
    8,
    "نَقَمُوا۟",
    "ن ق م",
    "Reprocher, ici sans autre grief que la foi."
   ],
   [
    14,
    "ٱلْوَدُودُ",
    "و د د",
    "Aimant, qualité associée au pardon."
   ]
  ],
  "lecon": 0
 },
 86: {
  "idee": "Comme l’étoile perce la nuit, le Jour du retour révélera les secrets que nous pensions invisibles.",
  "contexte": null,
  "etapes": [
   1,
   11
  ],
  "liens": {
   "1": "Le serment par l’astre visible dans le noir rappelle que chaque âme est gardée. Celui qui nous a créés d’un liquide peut nous rendre à la vie.",
   "11": "La pluie revient et la terre se fend pour laisser sortir les pousses. Ce second serment souligne qu’une parole qui tranche mérite d’être prise au sérieux."
  },
  "mots": [
   [
    1,
    "وَٱلطَّارِقِ",
    "ط ر ق",
    "Visiteur nocturne, identifié ensuite comme un astre."
   ],
   [
    3,
    "ٱلثَّاقِبُ",
    "ث ق ب",
    "Perçant, éclat qui traverse l’obscurité."
   ],
   [
    9,
    "ٱلسَّرَآئِرُ",
    "س ر ر",
    "Secrets, ce qui sera mis à découvert."
   ]
  ],
  "lecon": 0
 },
 87: {
  "idee": "Le Créateur qui oriente chaque être donne aussi à l’homme un rappel pour choisir ce qui demeure.",
  "contexte": null,
  "etapes": [
   1,
   6,
   14
  ],
  "liens": {
   "1": "Le pâturage verdoyant devient un amas sombre. Cette transformation prépare la distinction finale entre ce qui passe et ce qui demeure.",
   "6": "Après la croissance guidée des plantes, Allah rassure le Prophète sur la récitation et le charge de rappeler.",
   "14": "Recevoir le rappel conduit à se purifier et à prier. Les feuillets d’Ibrahim et de Moussa portaient déjà cet appel à préférer le durable."
  },
  "mots": [
   [
    1,
    "سَبِّحِ",
    "س ب ح",
    "Glorifier, reconnaître la perfection du Seigneur."
   ],
   [
    3,
    "قَدَّرَ",
    "ق د ر",
    "Mesurer, donner à chaque chose sa détermination."
   ],
   [
    17,
    "وَأَبْقَىٰٓ",
    "ب ق ي",
    "Plus durable, critère de choix entre les deux vies."
   ]
  ],
  "lecon": 0
 },
 88: {
  "idee": "Le Prophète attire l’attention sur des signes accessibles à tous et laisse à Allah le jugement des réponses.",
  "contexte": null,
  "etapes": [
   1,
   17,
   21
  ],
  "liens": {
   "1": "Le Jour qui enveloppe tout apparaît d’abord à travers des visages épuisés. L’eau brûlante et la nourriture sans force prolongent cette détresse.",
   "8": "D’autres visages sont heureux de l’effort accompli. À la soif répond une source et à l’épuisement le repos.",
   "17": "Pour envisager ces deux issues, le regard revient à ce qui est proche, l’animal familier, le ciel et le relief.",
   "21": "Montrer ces signes donne au Messager sa tâche. Rappeler lui appartient, contraindre les consciences ne lui appartient pas."
  },
  "mots": [
   [
    1,
    "ٱلْغَـٰشِيَةِ",
    "غ ش ي",
    "Envelopper, événement qui atteint chacun."
   ],
   [
    9,
    "لِّسَعْيِهَا",
    "س ع ي",
    "Effort, dont le fruit réjouit enfin."
   ],
   [
    21,
    "فَذَكِّرْ",
    "ذ ك ر",
    "Rappeler, mission distincte de la contrainte."
   ]
  ],
  "lecon": 0
 },
 89: {
  "idee": "L’abondance et la privation sont deux épreuves dont la réponse se lit dans le sort réservé au pauvre et à l’orphelin.",
  "contexte": null,
  "etapes": [
   1,
   15,
   21
  ],
  "liens": {
   "1": "Le serment par l’aube et la nuit qui passe invite à réfléchir au temps qui emporte même les grandeurs apparemment durables.",
   "6": "Ni les colonnes ni les édifices taillés dans le roc n’ont protégé ceux qui ont abusé de leur puissance.",
   "15": "L’erreur des puissants se répète à petite échelle quand on confond richesse et honneur. L’orphelin négligé révèle cette erreur.",
   "21": "Quand la terre est broyée, celui qui accumulait voudrait avoir préparé quelque chose pour sa vie véritable.",
   "27": "Au regret d’avoir tout gardé répond un tout autre retour. L’âme apaisée est invitée à rejoindre les serviteurs d’Allah."
  },
  "mots": [
   [
    1,
    "وَٱلْفَجْرِ",
    "ف ج ر",
    "Aube, seuil entre nuit et jour."
   ],
   [
    15,
    "ٱبْتَلَىٰهُ",
    "ب ل و",
    "Éprouver, aussi bien par le don que par la restriction."
   ],
   [
    28,
    "رَاضِيَةًۭ",
    "ر ض و",
    "Satisfaite, accueillie avec agrément."
   ]
  ],
  "lecon": 0
 },
 90: {
  "idee": "La montée difficile consiste à employer ses moyens pour rendre la liberté à quelqu’un ou nourrir une personne quand la nourriture manque.",
  "contexte": null,
  "etapes": [
   1,
   11
  ],
  "liens": {
   "1": "Le serment par la cité et la filiation situe l’effort dans une vie partagée. Deux yeux et une langue donnent des moyens de choisir sa route.",
   "11": "La pente devient un geste concret. Libérer ou nourrir coûte à celui qui donne et soulage celui qui reçoit. La patience et la compassion se soutiennent mutuellement."
  },
  "mots": [
   [
    4,
    "كَبَدٍ",
    "ك ب د",
    "Peine, effort inhérent à la vie."
   ],
   [
    11,
    "ٱلْعَقَبَةَ",
    "ع ق ب",
    "Passage escarpé, image d’un choix coûteux."
   ],
   [
    17,
    "بِٱلْمَرْحَمَةِ",
    "ر ح م",
    "Compassion, disposition que l’on s’encourage à garder."
   ]
  ],
  "lecon": 0
 },
 91: {
  "idee": "Comme le jour révèle et la nuit recouvre, nos choix peuvent faire grandir ce qu’il y a de bon en nous ou l’enfouir.",
  "contexte": null,
  "etapes": [
   1,
   11
  ],
  "liens": {
   "1": "Les serments passent du soleil à la lune, du jour à la nuit, puis à l’âme. Les contrastes visibles préparent à reconnaître en soi le bien et le mal.",
   "11": "Les Thamoud connaissaient la part d’eau de la chamelle. En la tuant, ils montrent comment une limite connue peut être volontairement franchie."
  },
  "mots": [
   [
    7,
    "وَنَفْسٍۢ",
    "ن ف س",
    "Âme, lieu du choix moral."
   ],
   [
    9,
    "زَكَّىٰهَا",
    "ز ك و",
    "Purifier, faire grandir le bien."
   ],
   [
    10,
    "دَسَّىٰهَا",
    "د س س",
    "Enfouir, étouffer ce qui devrait grandir."
   ]
  ],
  "lecon": 0
 },
 92: {
  "idee": "Deux personnes peuvent employer leurs forces dans des directions opposées selon qu’elles donnent ou se croient à l’abri du besoin.",
  "contexte": null,
  "etapes": [
   1,
   12
  ],
  "liens": {
   "1": "Le serment oppose nuit et jour, masculin et féminin. Ces contrastes préparent celui des conduites. L’un donne avec confiance, l’autre retient en se croyant indépendant.",
   "12": "Le dernier donateur ne rembourse aucun service. Il donne pour plaire à Allah, ce qui explique comment il peut agir sans attendre de contrepartie."
  },
  "mots": [
   [
    4,
    "لَشَتَّىٰ",
    "ش ت ت",
    "Divers, efforts orientés vers des fins opposées."
   ],
   [
    7,
    "لِلْيُسْرَىٰ",
    "ي س ر",
    "Facilité, voie rendue praticable."
   ],
   [
    20,
    "وَجْهِ",
    "و ج ه",
    "Visage, ici rechercher l’agrément du Seigneur."
   ]
  ],
  "lecon": 0
 },
 93: {
  "idee": "Pour rassurer le Prophète sur son avenir, Allah lui rappelle les secours déjà reçus et l’invite à les prolonger envers autrui.",
  "contexte": [
   3,
   4951,
   "Une femme fait remarquer au Prophète que son compagnon tarde à venir. Le verset 3 répond à la crainte d’un abandon."
  ],
  "etapes": [
   1,
   6,
   9
  ],
  "liens": {
   "1": "Le serment rapproche l’éclat du matin et le calme de la nuit. Le silence de la nuit n’est pas un abandon. Le Seigneur n’a pas délaissé Son Prophète.",
   "6": "À la promesse d’un avenir meilleur répondent trois souvenirs. Orphelin, il a trouvé refuge. En quête de direction, il a été guidé. Dans le besoin, il a reçu de quoi vivre.",
   "9": "À son tour, il peut protéger l’orphelin, accueillir celui qui demande et parler du bienfait reçu. La mémoire du secours devient une façon de traiter les autres."
  },
  "mots": [
   [
    3,
    "وَدَّعَكَ",
    "و د ع",
    "Délaisser, ce que le Seigneur dément."
   ],
   [
    6,
    "فَـَٔاوَىٰ",
    "أ و ي",
    "Abriter, offrir un refuge à l’orphelin."
   ],
   [
    9,
    "تَقْهَرْ",
    "ق ه ر",
    "Dominer, profiter de la faiblesse d’un autre."
   ]
  ],
  "lecon": 0
 },
 94: {
  "idee": "Quand la charge paraît écrasante, la sourate invite à reconnaître le soutien déjà présent dans la difficulté et à se tourner vers Allah.",
  "contexte": null,
  "etapes": [
   1,
   5,
   7
  ],
  "liens": {
   "1": "La poitrine ouverte et le dos libéré rendent sensible le soulagement du Prophète. Une mission demeure, mais son poids devient supportable.",
   "5": "La formule répétée dit « avec » la difficulté. Elle invite à repérer une aide qui peut déjà coexister avec l’épreuve.",
   "7": "Le soulagement retrouvé permet de reprendre l’effort. La dernière phrase indique vers qui diriger son désir au terme de chaque tâche."
  },
  "mots": [
   [
    1,
    "نَشْرَحْ",
    "ش ر ح",
    "Ouvrir la poitrine, donner de l’aisance intérieure."
   ],
   [
    2,
    "وِزْرَكَ",
    "و ز ر",
    "Fardeau, ce qui pesait sur le Prophète."
   ],
   [
    5,
    "يُسْرًا",
    "ي س ر",
    "Facilité, associée à la difficulté elle-même."
   ]
  ],
  "lecon": 0
 },
 95: {
  "idee": "La dignité reçue à la création donne tout son sens à la responsabilité de croire et de bien agir.",
  "contexte": null,
  "etapes": [
   1,
   4
  ],
  "liens": {
   "1": "Le serment fait passer de fruits familiers au Sinaï et à la cité sûre. Ces repères de nourriture, de révélation et de sécurité préparent une affirmation sur l’être humain.",
   "4": "La belle constitution reçue n’est pas à elle seule une garantie. La foi et les bonnes œuvres conduisent à une récompense durable, auprès du plus juste des juges."
  },
  "mots": [
   [
    4,
    "تَقْوِيمٍۢ",
    "ق و م",
    "Constitution, harmonie donnée à l’être humain."
   ],
   [
    6,
    "مَمْنُونٍۢ",
    "م ن ن",
    "Interrompre, ici une récompense qui ne cesse pas."
   ],
   [
    8,
    "بِأَحْكَمِ",
    "ح ك م",
    "Juger, attribuer à chacun ce qui est juste."
   ]
  ],
  "lecon": 0
 },
 96: {
  "idee": "Le savoir rapproche d’Allah quand on se souvient de Qui nous l’enseigne, mais l’illusion de se suffire à soi-même conduit à dominer autrui.",
  "contexte": [
   1,
   3,
   "Dans la grotte de Hira, l’ange demande au Prophète de lire. Aïcha rapporte cette rencontre au début de la révélation. Le récit concerne les premiers versets."
  ],
  "etapes": [
   1,
   6
  ],
  "liens": {
   "1": "L’ordre de lire est donné au nom du Créateur. Entre l’origine fragile de l’homme et sa capacité d’écrire se mesure le don reçu.",
   "6": "Celui qui oublie avoir appris ce qu’il ignorait peut se croire indépendant. Le rappel du retour corrige cette illusion.",
   "9": "L’orgueil conduit à empêcher un autre de prier. Face à la menace, la réponse est de se prosterner. En s’abaissant devant Allah, le serviteur se rapproche de Lui."
  },
  "mots": [
   [
    1,
    "ٱقْرَأْ",
    "ق ر أ",
    "Lire ou réciter, en commençant par le nom du Seigneur."
   ],
   [
    4,
    "بِٱلْقَلَمِ",
    "ق ل م",
    "Plume, moyen de transmettre le savoir."
   ],
   [
    19,
    "وَٱقْتَرِب",
    "ق ر ب",
    "Se rapprocher, ici par la prosternation."
   ]
  ],
  "lecon": 0
 },
 97: {
  "idee": "La valeur d’une nuit ne tient pas à sa durée mais à ce qu’Allah y fait descendre.",
  "contexte": null,
  "etapes": [
   1,
   4
  ],
  "liens": {
   "1": "La révélation du Coran donne à cette nuit son importance. La comparaison avec mille mois bouleverse notre manière habituelle de mesurer le temps.",
   "4": "La descente des anges et de l’Esprit répond à celle du Coran au début. La paix dure jusqu’à la première lumière du matin."
  },
  "mots": [
   [
    1,
    "أَنزَلْنَـٰهُ",
    "ن ز ل",
    "Faire descendre, ici le Coran."
   ],
   [
    1,
    "ٱلْقَدْرِ",
    "ق د ر",
    "Valeur et décret, deux dimensions du nom de cette nuit."
   ],
   [
    5,
    "سَلَـٰمٌ",
    "س ل م",
    "Paix, étendue jusqu’à l’aube."
   ]
  ],
  "lecon": 0
 },
 98: {
  "idee": "La preuve apportée par le Messager appelle une réponse concrète, adorer Allah sincèrement, prier et partager.",
  "contexte": null,
  "etapes": [
   1,
   6
  ],
  "liens": {
   "1": "La preuve est précisée dès le deuxième verset. Un messager récite des feuillets purifiés. Pourtant, même après cet éclaircissement, des lecteurs se divisent.",
   "6": "Ce qui départage les réponses est la foi jointe aux actes. La récompense culmine dans un agrément réciproque entre Allah et Ses serviteurs."
  },
  "mots": [
   [
    1,
    "ٱلْبَيِّنَةُ",
    "ب ي ن",
    "Preuve claire, rendue présente par le Messager."
   ],
   [
    5,
    "مُخْلِصِينَ",
    "خ ل ص",
    "Sincères, consacrant le culte à Allah seul."
   ],
   [
    8,
    "رَّضِىَ",
    "ر ض و",
    "Agrément, évoqué dans les deux sens."
   ]
  ],
  "lecon": 0
 },
 99: {
  "idee": "Aucun geste n’est trop petit pour être retrouvé le jour où la terre racontera ce qu’elle a porté.",
  "contexte": null,
  "etapes": [
   1,
   6
  ],
  "liens": {
   "1": "Le sol habituellement silencieux devient témoin. Si la terre parle, précise le texte, c’est parce que son Seigneur le lui a ordonné.",
   "6": "Du bouleversement de la terre entière, on passe au poids d’une particule. Le même critère vaut pour le bien discret et pour le mal que l’on minimise."
  },
  "mots": [
   [
    2,
    "أَثْقَالَهَا",
    "ث ق ل",
    "Fardeaux, contenus que la terre rejette."
   ],
   [
    4,
    "تُحَدِّثُ",
    "ح د ث",
    "Raconter, donner à connaître ce qui s’est passé."
   ],
   [
    7,
    "ذَرَّةٍ",
    "ذ ر ر",
    "Particule, image d’un poids infime."
   ]
  ],
  "lecon": 0
 },
 100: {
  "idee": "L’énergie que nous consacrons à nos biens peut nous faire oublier Celui à qui nous les devons.",
  "contexte": null,
  "etapes": [
   1,
   6
  ],
  "liens": {
   "1": "Le serment fait entendre le souffle des coursiers et voir les étincelles sous leurs sabots. Après cette course intense, le texte demande implicitement ce qui mobilise l’homme avec autant de force.",
   "6": "L’attachement aux biens donne la réponse. Quand les tombes et les cœurs livreront leur contenu, les motivations cachées compteront autant que les apparences."
  },
  "mots": [
   [
    1,
    "ضَبْحًۭا",
    "ض ب ح",
    "Halètement, effort rendu audible."
   ],
   [
    6,
    "لَكَنُودٌۭ",
    "ك ن د",
    "Ingrat, oublieux des bienfaits reçus."
   ],
   [
    10,
    "وَحُصِّلَ",
    "ح ص ل",
    "Mettre au jour, révéler le contenu des cœurs."
   ]
  ],
  "lecon": 0
 },
 101: {
  "idee": "Quand les montagnes elles-mêmes n’auront plus de poids apparent, c’est le poids de nos actes qui comptera.",
  "contexte": null,
  "etapes": [
   1,
   6
  ],
  "liens": {
   "1": "Les hommes se dispersent comme des papillons sans direction. Les montagnes deviennent comme de la laine démêlée. Ce qui guidait et stabilisait le monde ne joue plus ce rôle.",
   "6": "À cette légèreté générale s’oppose le poids qui sauve. La balance lourde annonce une vie heureuse, la légère une chute dans l’abîme."
  },
  "mots": [
   [
    1,
    "ٱلْقَارِعَةُ",
    "ق ر ع",
    "Frapper, le choc qui donne son nom au Jour."
   ],
   [
    4,
    "كَٱلْفَرَاشِ",
    "ف ر ش",
    "Papillons, dispersion désordonnée."
   ],
   [
    6,
    "مَوَٰزِينُهُۥ",
    "و ز ن",
    "Balances, valeur des actes révélée."
   ]
  ],
  "lecon": 0
 },
 102: {
  "idee": "À force de compter ce que nous avons de plus que les autres, nous oublions que nous devrons répondre de ce que nous avons reçu.",
  "contexte": null,
  "etapes": [
   1,
   5
  ],
  "liens": {
   "1": "La course au nombre n’a pas de ligne d’arrivée. Ce sont les tombes qui interrompent ceux qui ne parviennent pas à s’arrêter.",
   "5": "Ce que l’on pouvait savoir sera vu. La question finale change alors de sens. À la comparaison des fortunes succède la responsabilité envers les bienfaits reçus."
  },
  "mots": [
   [
    1,
    "أَلْهَىٰكُمُ",
    "ل ه و",
    "Distraire, occuper au point de faire oublier."
   ],
   [
    1,
    "ٱلتَّكَاثُرُ",
    "ك ث ر",
    "Rivaliser pour avoir davantage."
   ],
   [
    8,
    "ٱلنَّعِيمِ",
    "ن ع م",
    "Bien-être, dons dont il faudra répondre."
   ]
  ],
  "lecon": 0
 },
 103: {
  "scenes": {
   "1": "Le verset 2 annonce une perte qui concerne l’humanité entière. Le dernier verset répète deux fois le même verbe, « se recommander mutuellement », à propos de la vérité puis de la patience."
  },
  "idee": "Le temps devient une perte si la foi et les actes personnels ne s’accompagnent pas d’une entraide dans la vérité et la patience.",
  "contexte": null,
  "etapes": [
   1
  ],
  "liens": {
   "1": "Le temps pris à témoin passe pour tous. Le mot « sauf » ouvre une issue. Croire et agir dépendent de moi. Pour tenir dans le vrai et la patience, chacun a aussi besoin des autres."
  },
  "mots": [
   [
    1,
    "وَٱلْعَصْرِ",
    "ع ص ر",
    "Temps, témoin du passage de nos vies."
   ],
   [
    2,
    "خُسْرٍ",
    "خ س ر",
    "Perte, ce qui diminue au fil du temps."
   ],
   [
    3,
    "وَتَوَاصَوْا۟",
    "و ص ي",
    "Se recommander mutuellement, chacun donne et reçoit le conseil."
   ]
  ],
  "lecon": 0
 },
 104: {
  "idee": "La fortune qu’on recompte ne protège pas des conséquences du mépris qu’on affiche envers autrui.",
  "contexte": null,
  "etapes": [
   1,
   4
  ],
  "liens": {
   "1": "Celui qui rabaisse les gens se rassure en recomptant ses biens. Il finit par attendre de l’argent ce qu’il ne peut donner, une vie sans fin.",
   "4": "Ce qu’il croyait solide est broyé. Le feu atteint les cœurs, jusque dans le lieu où s’étaient installés le mépris et la fausse assurance."
  },
  "mots": [
   [
    1,
    "هُمَزَةٍۢ",
    "ه م ز",
    "Dénigrer, attaquer la dignité d’autrui."
   ],
   [
    2,
    "وَعَدَّدَهُۥ",
    "ع د د",
    "Recompter, revenir sans cesse à ses biens."
   ],
   [
    4,
    "ٱلْحُطَمَةِ",
    "ح ط م",
    "Broyer, image qui donne son nom au Feu."
   ]
  ],
  "lecon": 0
 },
 105: {
  "idee": "L’histoire des gens de l’éléphant montre qu’une puissance impressionnante ne garantit pas la réussite d’un projet.",
  "contexte": null,
  "etapes": [
   1
  ],
  "liens": {
   "1": "La question initiale invite à regarder le résultat. Au début, un éléphant symbolise la force. À la fin, la paille mâchée figure ce qui reste d’une troupe incapable de mener son plan à terme."
  },
  "mots": [
   [
    2,
    "كَيْدَهُمْ",
    "ك ي د",
    "Stratagème, plan préparé pour atteindre un but."
   ],
   [
    3,
    "طَيْرًا",
    "ط ي ر",
    "Oiseaux, contraste avec la masse de l’éléphant."
   ],
   [
    5,
    "كَعَصْفٍۢ",
    "ع ص ف",
    "Paille, ce qui reste d’une récolte."
   ]
  ],
  "lecon": 0
 },
 106: {
  "idee": "La sécurité des voyages et la nourriture quotidienne appellent Qouraych à adorer le Seigneur de la Maison.",
  "contexte": null,
  "etapes": [
   1
  ],
  "liens": {
   "1": "Pouvoir repartir chaque saison suppose de voyager sans craindre constamment pour sa vie. Le texte relie donc le commerce à deux dons que la routine peut faire oublier, manger et vivre en sécurité."
  },
  "mots": [
   [
    1,
    "لِإِيلَـٰفِ",
    "أ ل ف",
    "Familiarité, régularité des voyages."
   ],
   [
    4,
    "أَطْعَمَهُم",
    "ط ع م",
    "Nourrir, réponse à la faim."
   ],
   [
    4,
    "وَءَامَنَهُم",
    "أ م ن",
    "Sécuriser, délivrer de la peur."
   ]
  ],
  "lecon": 0
 },
 107: {
  "idee": "Le sort réservé à un orphelin et le refus d’un petit service révèlent ce que vaut une piété affichée.",
  "contexte": null,
  "etapes": [
   1,
   4
  ],
  "liens": {
   "1": "Pour reconnaître celui qui nie le compte final, le texte dirige le regard vers sa porte. Un orphelin s’y présente et se fait repousser.",
   "4": "Puis le regard entre dans la prière. Chercher à être vu tout en refusant une aide ordinaire révèle la même indifférence sous une apparence religieuse."
  },
  "mots": [
   [
    2,
    "يَدُعُّ",
    "د ع ع",
    "Repousser brutalement, faire subir un rejet."
   ],
   [
    6,
    "يُرَآءُونَ",
    "ر أ ي",
    "Se montrer, agir pour le regard des autres."
   ],
   [
    7,
    "وَيَمْنَعُونَ",
    "م ن ع",
    "Refuser, retenir ce qui pourrait servir."
   ]
  ],
  "lecon": 0
 },
 108: {
  "idee": "Face au dénigrement, Allah rappelle au Prophète l’abondance reçue et l’invite à répondre par la prière et le sacrifice.",
  "contexte": null,
  "etapes": [
   1
  ],
  "liens": {
   "1": "La première et la dernière phrase se répondent. Au Prophète est donnée l’abondance. Celui qui le hait est privé de suite. Entre les deux, la reconnaissance remplace la riposte."
  },
  "mots": [
   [
    1,
    "ٱلْكَوْثَرَ",
    "ك ث ر",
    "Abondance, idée portée par le nom Al-Kawthar."
   ],
   [
    2,
    "وَٱنْحَرْ",
    "ن ح ر",
    "Sacrifier, ici pour le Seigneur seul."
   ],
   [
    3,
    "ٱلْأَبْتَرُ",
    "ب ت ر",
    "Coupé, image qui retourne le dénigrement contre son auteur."
   ]
  ],
  "lecon": 0
 },
 109: {
  "idee": "Le Prophète affirme clairement que son adoration ne se négocie pas avec ceux qui lui demandent de partager leur culte.",
  "contexte": null,
  "etapes": [
   1
  ],
  "liens": {
   "1": "Les répétitions font entendre tour à tour « je » et « vous ». Elles écartent toute confusion sur l’objet de l’adoration avant de reconnaître la séparation des deux voies."
  },
  "mots": [
   [
    1,
    "ٱلْكَـٰفِرُونَ",
    "ك ف ر",
    "Ceux qui refusent de croire, interlocuteurs du discours."
   ],
   [
    2,
    "أَعْبُدُ",
    "ع ب د",
    "Adorer, verbe repris de part et d’autre."
   ],
   [
    6,
    "دِينُكُمْ",
    "د ي ن",
    "Religion, ici la voie que chacun suit."
   ]
  ],
  "lecon": 0
 },
 110: {
  "idee": "Au moment où la réussite devient visible pour tous, le Prophète est invité à louer Allah et à Lui demander pardon.",
  "contexte": [
   1,
   4969,
   "Ibn Abbas comprend dans la victoire et l’entrée des gens en foule un signe que la mission du Prophète approche de son terme."
  ],
  "etapes": [
   1
  ],
  "liens": {
   "1": "Le mouvement va de la foule vers une prière personnelle. Le succès attire les regards vers le Prophète, mais lui est invité à tourner son regard vers Allah."
  },
  "mots": [
   [
    1,
    "نَصْرُ",
    "ن ص ر",
    "Secours, origine de la victoire."
   ],
   [
    2,
    "أَفْوَاجًۭا",
    "ف و ج",
    "Groupes, entrée collective dans la religion."
   ],
   [
    3,
    "وَٱسْتَغْفِرْهُ",
    "غ ف ر",
    "Demander pardon, même au moment du succès."
   ]
  ],
  "lecon": 0
 },
 111: {
  "idee": "La richesse et les efforts conjoints d’Abou Lahab et de son épouse ne les protègent pas des conséquences de leur hostilité.",
  "contexte": [
   1,
   4971,
   "Sur le mont Safa, le Prophète avertit ses proches. Abou Lahab lui souhaite de périr. Le premier verset retourne ses propres paroles contre lui."
  ],
  "etapes": [
   1
  ],
  "liens": {
   "1": "Les mains figurent ce qu’Abou Lahab entreprend. Son surnom évoque la flamme qui réapparaît dans sa peine. Le bois et la corde associent son épouse à cette même image du feu."
  },
  "mots": [
   [
    1,
    "تَبَّتْ",
    "ت ب ب",
    "Périr, échec annoncé dès l’ouverture."
   ],
   [
    2,
    "كَسَبَ",
    "ك س ب",
    "Acquérir, fruit de ses efforts."
   ],
   [
    5,
    "مَّسَدٍۭ",
    "م س د",
    "Fibres torsadées, matière de la corde."
   ]
  ],
  "lecon": 0
 },
 112: {
  "idee": "Allah est unique, tous dépendent de Lui et rien ne peut Lui être comparé.",
  "contexte": null,
  "etapes": [
   1
  ],
  "liens": {
   "1": "La première affirmation est précisée par les suivantes. Celui dont tous dépendent ne reçoit la vie de personne, ne la transmet pas par filiation et n’a aucun équivalent."
  },
  "mots": [
   [
    1,
    "أَحَدٌ",
    "أ ح د",
    "Unique, sans autre qui Lui soit égal."
   ],
   [
    2,
    "ٱلصَّمَدُ",
    "ص م د",
    "Celui vers qui tous se tournent dans le besoin."
   ],
   [
    3,
    "يَلِدْ",
    "و ل د",
    "Engendrer, relation exclue dans les deux sens."
   ]
  ],
  "lecon": 0
 },
 113: {
  "idee": "Quand un mal échappe à notre regard ou à notre maîtrise, nous pouvons chercher refuge auprès de Celui qui fait naître l’aube.",
  "contexte": null,
  "etapes": [
   1
  ],
  "liens": {
   "1": "La première image donne sens à la suite. Celui qui ouvre le jour au cœur de l’obscurité peut protéger contre ce que la nuit dérobe aux yeux et contre une malveillance cachée."
  },
  "mots": [
   [
    1,
    "أَعُوذُ",
    "ع و ذ",
    "Chercher refuge, se placer sous une protection."
   ],
   [
    1,
    "ٱلْفَلَقِ",
    "ف ل ق",
    "Aube, lumière qui fend l’obscurité."
   ],
   [
    5,
    "حَسَدَ",
    "ح س د",
    "Envier, souhaiter la disparition du bien d’autrui."
   ]
  ],
  "lecon": 0
 },
 114: {
  "idee": "Quand une suggestion mauvaise s’insinue en nous, la sourate nous apprend à demander protection à Celui qui connaît et gouverne les hommes.",
  "contexte": null,
  "etapes": [
   1,
   4
  ],
  "liens": {
   "1": "Avant de nommer le danger, trois titres désignent un seul refuge. Celui qui prend soin des humains règne sur eux et Lui seul mérite leur adoration.",
   "4": "Le danger agit par une suggestion discrète. Les poitrines désignent ici le lieu intérieur où naît l’hésitation. Une influence humaine peut aussi y introduire le mal."
  },
  "mots": [
   [
    1,
    "بِرَبِّ",
    "ر ب ب",
    "Seigneur, Celui qui prend soin des hommes."
   ],
   [
    2,
    "مَلِكِ",
    "م ل ك",
    "Souverain, Celui qui détient l’autorité."
   ],
   [
    4,
    "ٱلْخَنَّاسِ",
    "خ ن س",
    "Se retirer, se dérober après avoir suggéré."
   ]
  ],
  "lecon": 0
 }
};
function passagesEtude(n){
 return n===1?[
  [1,4,"Qui invoquons-nous ?","La louange désigne Allah comme Seigneur des mondes, Tout Miséricordieux et Maître du Jour de la rétribution."],
  [5,5,"Deux fois « Toi seul »","Au centre de la prière, nous affirmons à la fois ce que nous faisons et de qui nous attendons le secours."],
  [6,7,"Le chemin que nous demandons","Le chemin droit est celui des personnes qu’Allah a comblées de Ses bienfaits."]
 ]:fiches[n][1];
}
function explications(n,a,resume){
 const lien=self.transitionsLecture?.[n]?.[a]?.[0];
 return lien?[lien,...(parcoursFr[n].scenes?.[a]?[parcoursFr[n].scenes[a]]:resume&&resume!==lien?[resume]:[])]:[parcoursFr[n].scenes?.[a]||resume,parcoursFr[n].liens[a]];
}
// Même source que les cartes Comprendre. Le lecteur garde deux blocs au maximum.
self.transitionsEtude=function(n){
 const lignes=n===2?passagesBaqara.map(([a,t,...paragraphes],i)=>[
  a,fiches[2][1][i][1],t,paragraphes.slice(0,2).map(p=>p.replace(/<br>/g," ").replace(/<[^>]+>/g,""))
 ]):passagesEtude(n).map(([a,b,t,r])=>[a,b,self.transitionsLecture?.[n]?.[a]?.[2]||t,explications(n,a,r)]);
 const passages=passagesEtude(n);
 return Object.fromEntries(lignes.map(([a,b,t,blocs],i)=>[a,{
  titre:t,blocs,fin:b,numero:i+1,total:lignes.length,avant:lignes[i-1]?.[2],
  rappel:passages[i-1]?.[3], observation:passages[i]?.[3]
 }]));
};
function lireParcoursFr(n){
 const {idee,contexte,etapes,liens,mots,lecon}=parcoursFr[n];
 const arabe=t=>'<bdi dir="rtl" lang="ar">'+esc(t)+'</bdi>';
 const passages=passagesEtude(n);
 const v=Number(lecture.verset?.(n))||0;
 const plage=(a,b)=>a===b?"Verset "+a:"Versets <bdi>"+a+"–"+b+"</bdi>";
 const lire=a=>'<button type="button" class="fa-review" data-fa-read="'+a+'">'+(a===v?"Retrouver le verset ":"Lire à partir du verset ")+a+'</button>';
 const carte=(rubrique,titre,blocs,a)=>'<details><summary><small>'+rubrique+'</small>'+esc(titre)+'</summary><ul style="padding-inline-start:1.15em;list-style:disc">'+blocs.map(b=>'<li style="margin-block:.65em">'+b+'</li>').join('')+'</ul>'+lire(a)+'</details>';
 const debut=[esc(self.axeTransitions?.[n]?.[0]||idee)];
 if(contexte){
  const [verset,hadith,texte]=contexte;
  debut.push('<b>Le contexte</b> · '+esc(texte)+'<br><small>'+n+':'+verset+(hadith?' · Al-Bukhârî, hadith '+hadith:'')+'</small>');
 }
 const intro=carte("L’idée centrale",self.NOMSS[n][0],debut,contexte?.[0]||1);
 const fil=passages.map(([a,b,titre,resume])=>{
  const ici=v>=a&&v<=b;
  const groupe=self.etapesTransitions?.[n]?.find(r=>a>=r[0]&&a<=r[1]);
  const etape=groupe? " · "+esc(groupe[2]):etapes.length>1?" · Étape "+etapes.filter(x=>x<=a).length+"/"+etapes.length:"";
  const rubrique="Fil conducteur"+etape+" · "+plage(a,b)+(ici?" · Ta lecture au verset "+v:"");
  const blocs=explications(n,a,resume).map(esc);
  const paire=syntheses[n];
  if(paire)for(const j of [0,3]){
   const [ref,ar,fr]=paire.p.slice(j,j+3);
   if(+ref<a||+ref>b)continue;
   const sens=n===5?(j?"Nous restons ici.":"Nous avons entendu et obéi."):fr;
   const cadre=n===6&&!j?'Ibrahim explique à son peuple pourquoi il adore le Créateur des astres.':paire.ctx[j/3];
   blocs.push(esc(cadre)+'<br>'+arabe(ar)+'<br><b>'+esc(sens)+'</b> (v. '+ref+')');
  }
  return carte(rubrique,self.transitionsLecture?.[n]?.[a]?.[2]||titre,blocs,ici?v:a);
 }).join("");
 const lexique=carte("Mots-clés","Trois mots pour comprendre",mots.map(([a,m,r,s])=>{
  const i=s.indexOf(",");
  return arabe(m)+' · Racine '+arabe(r)+'<br>'+(i>0?'<b>'+esc(s.slice(0,i))+'</b>'+esc(s.slice(i)):esc(s))+' (v. '+a+')';
 }),mots[0][0]);
 const [a,b,titre,action]=lecons[n][lecon];
 const fin=carte("L’enseignement concret · "+plage(a,b),n===9?'À Hounayn, le nombre ne garantissait rien':titre,['<b>En pratique</b> · '+esc(action)],a);
 return '<div lang="fr" dir="ltr">'+intro+fil+lexique+fin+'</div>';
}
self.filSourate = function(n){
 if(document.documentElement.dataset.langue!=="ar" && parcoursFr[n]) return lireParcoursFr(n);
 const ar=document.documentElement.dataset.langue==="ar";
 const tr=(fr,arabic)=>ar?arabic:fr;
 // Les mêmes cartes et les mêmes bornes qu'en français et dans le lecteur.
 if(ar&&self.transitionsLecture?.[n]&&self.etapesTransitions?.[n]){
  const pos=Number(lecture.verset?.(n))||0, lignes=Object.entries(self.transitionsLecture[n]);
  const etapes=self.etapesTransitions[n];
  const blocs=lignes.map(([debut,r],i)=>{
   const a=Number(debut),b=r[4],ici=pos>=a&&pos<=b,cible=ici?pos:a;
   const etape=etapes.find(e=>a>=e[0]&&a<=e[1]);
   const plage=a===b?"الآية "+a:"الآيات <bdi>"+a+"–"+b+"</bdi>";
   const repere=ici?" · موضع قراءتك في الآية "+pos:"";
   return '<details'+(ici||(!pos&&i===0)||lignes.length===1?' open':'')+'><summary><small>'+esc(etape?.[3]||'')+' · '+plage+repere+'</small>'+esc(r[3])+'</summary><p>'+esc(r[1]).replace(/\(\d+:[^)]*\)/g,m=>'<bdi dir="ltr">'+m+'</bdi>')+'</p><button type="button" class="fa-review" data-fa-read="'+cible+'">'+(ici?'العودة إلى الآية ':'اقرأ من الآية ')+cible+'</button></details>';
  }).join("");
  return '<div dir="rtl" lang="ar"><strong>الخيط الناظم للسورة</strong><p>'+esc(self.axeTransitions[n][1])+'</p>'+blocs+(syntheses[n]?introductionFil(n,true):'')+'</div>';
 }
 const etapes=filsConducteurs[n];
 const fin=n===1?7:fiches[n][1].at(-1)[1];
 const pos=Number(lecture.verset?.(n));
 const v=Number.isInteger(pos)&&pos>=1&&pos<=fin?pos:0;
 const intro=n===1?tr("De la louange à la demande de guidée, repère le moment où nous cessons de parler d’Allah pour nous adresser directement à Lui.","من الثناء إلى طلب الهداية، لاحظ كيف ننتقل من الحديث عن الله إلى خطابه."):ar?"":fiches[n][0];
 const courte=fin<=12;
 const blocs=etapes.map(([a,titre,texte,titreAr,texteAr],i)=>{
  const b=(etapes[i+1]?.[0]??(fin+1))-1;
  const ici=v>=a&&v<=b;
  const actif=ici||(!v&&i===0);
  const plage=a===b?tr("Verset ","الآية ")+a:tr("Versets ","الآيات ")+"<bdi>"+a+"–"+b+"</bdi>";
  const repere=ici?tr(" · Ta lecture au verset "," · موضع قراءتك في الآية ")+v:"";
  const cible=ici?v:a;
  const action=ici?tr("Retrouver le verset ","العودة إلى الآية "):tr("Lire à partir du verset ","اقرأ من الآية ");
  return `<details${actif||courte?" open":""}><summary><small>${plage}${repere}</small>${esc(tr(titre,titreAr))}</summary><p>${esc(tr(texte,texteAr))}</p><button type="button" class="fa-review" data-fa-read="${cible}">${action}${cible}</button></details>`;
 }).join("");
 return `<div dir="${tr("ltr","rtl")}" lang="${tr("fr","ar")}"><strong>${tr("Le fil conducteur","الخيط الناظم للسورة")}</strong>${syntheses[n]?introductionFil(n,ar):intro?"<p>"+esc(intro)+"</p>":""}<small>${tr("Une lecture possible en "+etapes.length+" étapes.","قراءة مقترحة تربط بين مقاطع السورة.")} ${courte?"":tr("Touche un titre pour suivre le lien avec la suite.","اضغط على العنوان لتتبّع الصلة بين المقاطع.")}</small>${blocs}</div>`;
};
// Début, fin, enseignement et piste personnelle en français puis en arabe.
const lecons = {
 1: [[1,4,"La louange précède la demande","Commence ta prière en te rappelant la miséricorde d’Allah.","الثناء قبل الطلب","استحضر رحمة الله في مطلع صلاتك."],[5,7,"Nous demandons ensemble à être guidés","En disant « Guide-nous », pense aussi aux autres et au choix que tu dois faire aujourd’hui.","نطلب الهداية معًا","حين تقول «اهدنا» تذكّر غيرك واستحضر قرارًا تحتاج فيه إلى الهداية."]],
 2: [[35,38,"Après sa faute, Adam revient vers Allah","Au lieu de te cacher derrière une excuse, reconnais ta faute et demande pardon.","آدم يتوب بعد الزلّة","اعترف بخطئك واستغفر بدل البحث عن عذر."],[83,83,"L’engagement envers Allah passe par les paroles adressées aux autres","Choisis une parole bienveillante, même dans un désaccord familial.","من العهد مع الله حُسن القول للناس","اختر كلمة طيّبة حتى عند الخلاف مع أهلك."],[153,157,"La patience et la prière soutiennent dans la perte","Quand une mauvaise nouvelle arrive, prends un moment pour prier avant de réagir.","الصبر والصلاة عند المصيبة","إذا أتاك خبر مؤلم فاستعن بالصلاة قبل أن تتصرّف."],[177,177,"La piété se voit dans les engagements tenus","Repense à une promesse devenue difficile à tenir et fais aujourd’hui un pas pour l’honorer.","من البرّ الوفاء بالعهد","تذكّر وعدًا شقّ عليك الوفاء به وخذ اليوم خطوة لإنجازه."],[262,264,"Rappeler un don peut blesser celui qui l’a reçu","Ne rappelle pas à quelqu’un ce que tu lui as donné pour obtenir une faveur.","المنّ يؤذي من تلقّى العطاء","لا تذكّر أحدًا بما أعطيته لتنال منه خدمة."],[280,280,"Le débiteur en difficulté mérite un délai","Si une personne ne peut pas te rembourser, accorde-lui du temps sans l’humilier.","إنظار المعسر","إذا عجز المدين عن السداد فأمهله دون أن تحرجه."]],
 3: [[8,8,"Même un cœur guidé a besoin de rester ferme","Reprends cette invocation lorsque tu crains de t’égarer.","القلب يحتاج إلى الثبات بعد الهداية","ادع بهذا الدعاء حين تخشى الزيغ."],[92,92,"Donner de ce que l’on aime","Choisis pour un don quelque chose que tu aurais aimé garder.","الإنفاق ممّا نحبّ","اختر للعطاء شيئًا تحبّ أن تحتفظ به."],[134,134,"Maîtriser sa colère ouvre la voie au pardon","Attends que la colère retombe avant d’envoyer ta réponse.","كظم الغيظ يمهّد للعفو","انتظر حتى تهدأ قبل إرسال ردّك."],[159,159,"Après le revers, le Prophète est invité à consulter encore ses compagnons","Après une erreur collective, associe ceux qui se sont trompés à la recherche d’une solution.","الشورى بعد العثرة","بعد خطأ جماعي أشرك من أخطأ في البحث عن حلّ."]],
 4: [[2,6,"Les biens de l’orphelin restent les siens","Si tu gères l’argent d’un autre, distingue ses dépenses des tiennes et garde les comptes.","مال اليتيم أمانة","إذا أدرت مال غيرك فافصل نفقاته عن نفقاتك واحفظ حسابه."],[36,36,"Le voisin a une place parmi ceux à qui faire du bien","Prends des nouvelles d’un voisin isolé et propose une aide précise.","للجار حقّ الإحسان","تفقّد جارًا وحيدًا واعرض عليه مساعدة محدّدة."],[58,58,"Une responsabilité se confie à qui elle revient","Avant de confier une tâche, examine les compétences de chacun plutôt que tes affinités.","أداء الأمانات إلى أهلها","عند إسناد مهمّة انظر إلى الكفاءة وتجنّب المحاباة."],[135,135,"La justice peut exiger de témoigner contre soi-même","Dans un conflit, rapporte aussi les faits qui te donnent tort.","الشهادة بالحق ولو على النفس","اذكر في النزاع الوقائع التي ليست في صالحك أيضًا."]],
 5: [[1,1,"Tenir parole commence au moment de s’engager","Avant d’accepter une responsabilité, vérifie que tu pourras l’assumer.","الوفاء بالعقود","قبل أن تقبل مسؤوليّة تأكّد من قدرتك على أدائها."],[2,2,"L’entraide a une limite","Si un ami te demande de couvrir une injustice, aide-le plutôt à la réparer.","للتعاون حدود","إن طلب صديق ستر ظلمه فأعنه على ردّ الحقّ إلى صاحبه."],[8,8,"Détester quelqu’un ne retire rien à ses droits","Pour juger un adversaire, applique les mêmes critères que pour un ami.","البغض لا يسقط حقّ الخصم","احكم على خصمك بالمعيار نفسه الذي تحكم به على صديقك."],[20,26,"La peur fait hésiter le peuple de Moussa malgré les bienfaits reçus","Quand la peur te pousse à laisser toute la responsabilité aux autres, nomme la part que tu peux assumer.","الخوف عطّل قوم موسى رغم النعم","إذا دفعك الخوف إلى ترك العبء لغيرك فحدّد ما تستطيع تحمّله منه."],[112,115,"La table demandée par les disciples d’Issa engage leur foi","Ils veulent être témoins du signe. Rappelle-toi une demande exaucée et la fidélité que tu souhaitais alors montrer à Allah.","شهادة الحواريين على المائدة مسؤولية","أرادوا أن يكونوا من الشاهدين. تذكّر دعاءً استُجيب لك وكيف أردت أن تشكر الله يومها."]],
 6: [[59,59,"Même la chute d’une feuille est connue d’Allah","Quand un effort passe inaperçu, rappelle-toi qu’Allah le connaît.","لا تسقط ورقة إلا بعلم الله","إذا لم يلاحظ أحد جهدك فتذكّر أنّ الله يعلمه."],[108,108,"Insulter les croyances d’autrui peut provoquer d’autres insultes","Explique ta conviction sans ridiculiser ce que l’autre respecte.","السبّ قد يجرّ سبًّا","بيّن ما تؤمن به دون السخرية ممّا يعظّمه غيرك."],[141,141,"La récolte appelle au partage et à la mesure","Au moment de recevoir, prévois la part à partager et évite le gaspillage.","حقّ الحصاد وترك الإسراف","حين يأتيك الرزق اجعل لغيرك نصيبًا وتجنّب الإسراف."],[152,152,"La parole doit rester juste même envers un proche","Avant de défendre un parent, écoute aussi la personne lésée.","العدل في القول ولو مع القريب","قبل الدفاع عن قريب اسمع أيضًا من وقع عليه الضرر."]],
 7: [[12,23,"Iblis se justifie, Adam et son épouse reconnaissent leur faute","Quand on te signale une erreur, commence par examiner ton geste sans te comparer aux autres.","إبليس يبرّر وآدم وزوجه يعترفان","إذا نُبّهت إلى خطأ فانظر في فعلك قبل أن تقارن نفسك بغيرك."],[31,31,"Manger et boire sans excès","Sers-toi une quantité que tu peux finir.","الأكل والشرب بلا إسراف","خذ من الطعام قدر ما تستطيع أكله."],[204,204,"Écouter le Coran demande de l’attention","Quand la récitation commence, interromps ta conversation pour écouter.","الإنصات للقرآن","حين تبدأ التلاوة توقّف عن الحديث وأنصت."]],
 8: [[1,1,"La réconciliation précède le partage du butin","En cas de dispute sur un bien commun, commence par rétablir le dialogue.","إصلاح ذات البين قبل القسمة","إذا اختلفتم على مال مشترك فابدؤوا بإصلاح العلاقة."],[27,27,"La confiance reçue engage","Garde confidentielle une information qui t’a été confiée.","حفظ الأمانة","احفظ سرّ من ائتمنك عليه."],[46,46,"Les disputes épuisent la force du groupe","Quand une équipe se divise, reformulez le but commun avant de discuter des moyens.","النزاع يذهب بالقوّة","عند الاختلاف ذكّروا بعضكم بالهدف المشترك قبل مناقشة الوسائل."]],
 9: [
  [1,4,"Une rupture annoncée ne supprime pas les engagements envers ceux qui ont tenu parole","Dans un conflit collectif, distingue ceux qui ont respecté leur accord de ceux qui l’ont rompu.","البراءة لا تُسقط عهد من وفى","عند النزاع ميّز بين من وفى بعهده ومن نقضه."],
  [6,6,"La protection demandée doit aller jusqu’au lieu sûr","Accueillir une personne menacée implique aussi de se soucier de ce qui lui arrivera ensuite.","الحماية تشمل بلوغ المأمن","إذا استجار بك أحد فلا تغفل عمّا سيحدث له بعد أن يفارقك."],
  [7,16,"Le texte distingue les alliés loyaux de ceux qui ont violé leurs serments et pris l’initiative de l’hostilité","Avant de juger une rupture, reconstitue les faits et les obligations de chacun.","الفرق بين من استقام على العهد ومن نكث وبدأ بالعدوان","قبل الحكم على نزاع راجع الوقائع والتزامات كلّ طرف."],
  [17,22,"Donner à boire aux pèlerins est une charge visible, mais le prestige d’une fonction ne remplace pas la foi et l’engagement","Examine ce que tu accomplis réellement au-delà du titre que tu portes.","سقاية الحاج لا تقوم مقام الإيمان والبذل","انظر إلى ما تقدّمه فعلًا وراء لقبك."],
  [23,24,"La peur de perdre son commerce ou son confort peut dicter ses choix","Avant de renoncer à un devoir, nomme ce que tu as peur de perdre.","قد يتحكّم الخوف على التجارة والمساكن في قراراتنا","قبل ترك واجب حدّد ما تخشى فقدانه."],
  [25,26,"À Hounayn, les croyants étaient fiers de leur grand nombre. Pourtant, ils ont pris la fuite. Allah a alors fait descendre Sa quiétude sur Son Messager et sur les croyants.","Prépare-toi avec les moyens dont tu disposes, sans prendre leur abondance pour une garantie de réussite. Place ta confiance en Allah.","في حُنين أعجبت المؤمنين كثرتهم فلم تُغنِ عنهم شيئًا وولّوا مدبرين. ثم أنزل الله سكينته على رسوله وعلى المؤمنين.","خُذ بالأسباب ولا تجعل كثرتها ضمانًا للنجاح، وتوكّل على الله."],
  [27,27,"Après le récit de Hounayn, Allah rappelle qu’Il accueille le repentir de qui Il veut","Après un revers, examine ton attitude et reviens vers Allah sans désespérer de Sa miséricorde.","بعد حُنين يذكّر الله بأنّه يتوب على من يشاء","بعد العثرة راجع نفسك وعُد إلى الله راجيًا رحمته."],
  [28,28,"La restriction d’accès à la Mosquée sacrée suscite une crainte de pauvreté. Allah répond à cette inquiétude en rappelant Sa grâce.","Distingue une perte de revenus que tu redoutes d’une perte déjà certaine.","بعد منع المشركين من قرب المسجد الحرام يطمئن الله من خافوا الفقر بفضله","فرّق بين خسارة تخشاها وخسارة تحقّقت."],
  [29,33,"La sourate rappelle qu’aucune autorité religieuse ne doit être élevée au rang de seigneur en dehors d’Allah","Respecter un savant laisse la place à une demande sincère sur le fondement de son avis.","لا يُتّخذ أهل العلم أربابًا من دون الله","لا يمنعك احترام العالم من سؤاله بأدب عن دليله."],
  [34,35,"Une position religieuse peut être détournée pour prendre injustement les biens des autres","Si tu gères des dons, rends leur utilisation transparente.","قد يُستغلّ المقام الديني لأكل أموال الناس بالباطل","إذا تولّيت التبرّعات فبيّن وجوه إنفاقها."],
  [36,37,"Déplacer les mois sacrés permettait de garder leur nombre tout en contournant l’interdit","Vérifie si tu respectes le sens d’une règle quand tu en conserves la forme.","كان النسيء يحفظ العدد ويستحلّ ما حرّم الله","تأمّل هل تحفظ مقصد الحكم كما تحفظ ظاهره."],
  [38,40,"À Hounayn, la multitude n’a pas suffi. Dans la grotte, le Prophète n’a qu’un compagnon et le rassure en lui rappelant qu’Allah est avec eux.","Quand tu te sens seul devant une difficulté, rappelle-toi que le nombre de tes soutiens ne mesure pas le secours d’Allah.","في حُنين لم تنفع الكثرة، وفي الغار طمأن النبي صاحبه وهما اثنان بأنّ الله معهما","إذا قلّ من حولك فلا تقِس عون الله بعددهم."],
  [41,49,"Certains auraient volontiers suivi pour un gain facile. La difficulté du voyage révèle ce qu’ils étaient prêts à faire.","Évalue ta fidélité à un engagement au moment où il commence à te coûter.","لو كان السفر قريبًا والمغنم سهلًا لاتّبعوا، فكشفت المشقّة نيّاتهم","راجع وفاءك بالوعد حين يشقّ عليك."],
  [50,57,"Se réjouir du malheur des autres et donner à contrecœur révèlent un décalage entre les paroles et les intentions","Observe ta première réaction à la réussite d’une personne avec laquelle tu rivalises.","الفرح بمصيبة الغير والإنفاق كرهًا يكشفان ما في النفس","لاحظ شعورك عند نجاح من ينافسك."],
  [58,59,"Certains approuvent le partage des aumônes quand ils reçoivent une part et le critiquent quand ils n’en reçoivent rien","Demande-toi si tu jugerais la même répartition équitable en changeant de place.","يرضى بعضهم عن القسمة إن أُعطوا ويسخطون إن مُنعوا","هل سيتغيّر حكمك على القسمة لو تغيّر نصيبك؟"],
  [60,60,"Après les critiques sur le partage, le verset désigne huit catégories de bénéficiaires de la zakat","Avant de distribuer la zakat, vérifie à quelle catégorie appartient le bénéficiaire.","بعد الاعتراض على القسمة تبيّن الآية مصارف الزكاة الثمانية","تحقّق من استحقاق من تدفع إليه زكاتك."],
  [61,66,"Ceux qui se moquent d’Allah, de Ses versets et du Messager invoquent le jeu pour se justifier","Avant de dire que tu plaisantais, reconnais la portée de tes paroles.","احتجّ المستهزئون بالله وآياته ورسوله بأنّهم كانوا يلعبون","تحمّل مسؤوليّة كلامك قبل الاعتذار بالمزاح."],
  [67,72,"Deux groupes s’influencent en sens inverse. Les uns encouragent le mal, les croyants et les croyantes s’entraident dans le bien.","Dans ton entourage, encourage un geste juste que les autres hésitent à faire.","المنافقون يأمرون بالمنكر والمؤمنون والمؤمنات يتناصرون على المعروف","شجّع من حولك على خير يتردّدون فيه."],
  [73,78,"Certains promettent de donner si Allah les enrichit, puis deviennent avares une fois comblés","Reviens sur une promesse faite lorsque tu étais dans le besoin.","عاهد بعضهم الله على الصدقة ثم بخلوا حين أغناهم","تذكّر وعدًا قطعته وقت الحاجة وأوفِ به."],
  [79,80,"Les moqueurs critiquent aussi bien les généreux donateurs que ceux qui donnent le peu qu’ils peuvent","Ne déduis ni la sincérité ni l’effort du montant d’un don.","السخرية طالت من تطوّع بالكثير ومن لم يجد إلا جهده","لا تقِس الإخلاص أو الجهد بمبلغ الصدقة."],
  [81,93,"Certains restent par confort, d’autres repartent en larmes faute de moyens. Une même absence peut cacher des intentions opposées.","Avant de reprocher à quelqu’un de ne pas participer, cherche ce qui l’en empêche.","منهم من فرح بالقعود ومنهم من فاضت عيناه حزنًا لعجزه. غياب واحد ونيّات مختلفة.","قبل لوم الغائب اسأل عمّا منعه."],
  [94,99,"Parmi les Bédouins, les uns voient dans le don une perte, d’autres un moyen de se rapprocher d’Allah","Évite d’attribuer la même intention à tous les membres d’un groupe.","من الأعراب من يرى النفقة مغرمًا ومنهم من يراها قربة","لا تنسب نيّة واحدة إلى جماعة بأكملها."],
  [100,106,"Après l’éloge des premiers croyants, la sourate évoque ceux qui reconnaissent avoir mêlé de bonnes et de mauvaises actions","Reconnais le tort précis que tu as commis et cherche à le réparer par un acte concret.","بعد الثناء على السابقين يأتي ذكر من اعترفوا بأنّهم خلطوا عملًا صالحًا وآخر سيّئًا","سمّ خطأك واسعَ إلى إصلاحه بعمل صالح."],
  [107,110,"Deux mosquées peuvent avoir la même apparence et des buts opposés. L’une est fondée sur la piété, l’autre vise à diviser les croyants.","Avant de soutenir un projet présenté comme pieux, examine son but et ses effets sur les personnes concernées.","مسجد أُسّس على التقوى وآخر أُقيم للتفريق بين المؤمنين","قبل تأييد مشروع باسم الدين انظر في قصده وأثره على الناس."],
  [111,116,"L’engagement des croyants envers Allah se reconnaît notamment au repentir, à la louange et au respect de Ses limites","Traduis une intention de fidélité en une habitude régulière.","من صفات المؤمنين الذين عاهدوا الله التوبة والحمد وحفظ حدوده","حوّل نيّة الوفاء إلى عمل تداوم عليه."],
  [117,119,"Les trois hommes restés en arrière se sentent à l’étroit sur la terre entière. Ils comprennent que leur seul refuge est auprès d’Allah, qui accueille leur repentir.","Quand la honte t’isole, reviens vers Allah et recherche la compagnie de ceux qui disent vrai.","ضاقت الأرض على الثلاثة الذين خُلّفوا وأيقنوا أن لا ملجأ من الله إلا إليه فتاب عليهم","إذا عزلك الخجل فعُد إلى الله وصاحب الصادقين."],
  [120,122,"Les efforts les plus modestes sont comptés. La communauté a aussi besoin de personnes qui approfondissent la religion et transmettent ce qu’elles apprennent.","Dans un projet collectif, prévois du temps pour apprendre puis partager ce savoir.","لا يضيع جهد صغير، وتحتاج الجماعة إلى من يتفقّه في الدين ويعلّم قومه","اجعل للتعلّم ونقل العلم نصيبًا من العمل المشترك."],
  [124,127,"Une même sourate augmente la foi des uns, tandis que d’autres se détournent sans tirer de leçon des épreuves répétées","Après la lecture, identifie un comportement que tu acceptes de revoir.","تزيد السورة المؤمنين إيمانًا ويعرض آخرون دون اعتبار بما يتكرّر من الابتلاء","حدّد بعد القراءة سلوكًا تقبل مراجعته."],
  [128,129,"La souffrance des gens pèse au Messager. Quand ils se détournent, il est appelé à placer sa confiance en Allah.","Aide avec compassion, puis accepte que la réponse de l’autre ne dépende pas de toi.","يعزّ على الرسول عنت الناس ويُؤمر بالتوكّل إن أعرضوا","انصح برحمة وتقبّل أنّ استجابة غيرك ليست بيدك."]
 ],
 10: [[12,12,"Le soulagement peut faire oublier la prière de détresse","Après une difficulté, prends aussi le temps de remercier Allah.","قد ننسى الدعاء بعد الفرج","خصّص وقتًا للشكر بعد زوال الشدّة."],[90,92,"Fir‘awn attend la noyade pour déclarer sa foi","Ne reporte pas un changement que tu sais nécessaire.","أخّر فرعون إيمانه إلى الغرق","لا تؤجّل إصلاحًا تعلم حاجتك إليه."]],
 11: [[46,47,"Nouh reconnaît les limites de son savoir","Quand tu ignores une chose, reconnais-le avant de te prononcer.","نوح يعترف بحدود علمه","أقرّ بما تجهل قبل أن تحكم."],[114,114,"Les bonnes actions effacent les mauvaises","Après une faute, reviens à la prière et accomplis un bien concret.","الحسنات يذهبن السيئات","بعد الزلّة عُد إلى الصلاة وأتبعها بعمل صالح."]],
 12: [[47,49,"Youssouf prépare les années difficiles pendant l’abondance","Garde une réserve quand tes ressources le permettent.","يوسف يستعدّ للشدة في الرخاء","ادّخر عند السعة ما يعينك وقت الضيق."],[86,87,"Ya‘qoub confie sa peine à Allah et poursuit ses recherches","Tu peux exprimer ton chagrin à Allah et continuer à chercher une issue.","يعقوب يشكو حزنه إلى الله ويواصل البحث","اشكُ حزنك إلى الله وواصل السعي."],[90,92,"Youssouf épargne les reproches à ses frères","Si tu pardonnes, évite de rappeler la faute à chaque dispute.","يوسف يصفح عن إخوته","إذا عفوت فلا تكرّر العتاب عند كل خلاف."]],
 13: [[11,11,"Le changement commence aussi en nous","Identifie une habitude que tu peux corriger toi-même.","التغيير يبدأ من النفس","حدّد عادة تستطيع إصلاحها بنفسك."],[28,28,"Le rappel d’Allah apaise les cœurs","Au milieu des préoccupations, réserve un moment au souvenir d’Allah.","بذكر الله تطمئن القلوب","اجعل للذكر وقتًا وسط مشاغلك."]],
 14: [[7,7,"La reconnaissance accompagne les bienfaits","Nomme un bienfait que tu tiens pour acquis et remercie Allah.","الشكر على النعم","تذكّر نعمة اعتدتها واحمد الله عليها."],[24,25,"Une bonne parole porte des fruits comme un arbre","Donne un conseil qui pourra encore servir demain.","الكلمة الطيبة كالشجرة الطيبة","انصح بكلمة يستمرّ نفعها."]],
 15: [[55,56,"Ibrahim garde espoir malgré son âge","Quand l’attente se prolonge, ne désespère pas de la miséricorde d’Allah.","إبراهيم لا يقنط رغم كبره","إذا طال الانتظار فلا تقنط من رحمة الله."],[97,99,"Les paroles blessantes pèsent même sur le Prophète","Quand des mots t’accablent, retrouve dans la louange et la prière un soutien.","ضيق الصدر بكلام الناس","إذا آذاك كلام الناس فاستعن بالتسبيح والسجود."]],
 16: [[78,78,"L’ouïe, la vue et le cœur sont des dons","Utilise-les pour apprendre et remercie Allah de pouvoir le faire.","السمع والبصر والفؤاد نعم","تعلّم بها واشكر الله عليها."],[125,125,"La sagesse guide la manière de transmettre","Adapte ton explication à ton interlocuteur et garde un ton respectueux.","الدعوة بالحكمة","راعِ حال من تخاطب وجادله بأحسن أسلوب."]],
 17: [[23,24,"La bienveillance envers les parents se voit dans le ton","Quand un parent âgé se répète, réponds sans manifester d’agacement.","برّ الوالدين في نبرة الكلام","إذا كرّر أحد والديك المسنّين كلامه فأجب دون تضجّر."],[36,36,"On répond de ce que l’on affirme","Vérifie une information avant de la relayer.","مسؤوليّة القول بغير علم","تثبّت من الخبر قبل نقله."]],
 18: [[23,24,"Nos projets dépendent de la volonté d’Allah","Quand tu parles de demain, rappelle-toi de dire « si Allah le veut ».","تعليق الأمر بمشيئة الله","إذا تحدّثت عمّا ستفعله غدًا فقل إن شاء الله."],[32,39,"Le propriétaire des deux jardins se croit à l’abri de la perte","En admirant une réussite, reconnais ce que tu dois à Allah.","اغترار صاحب الجنّتين","عند نجاحك تذكّر فضل الله عليك."],[66,70,"Moussa demande à apprendre avant de suivre son compagnon","Pour apprendre, accepte de patienter jusqu’à l’explication.","موسى يطلب العلم","اصبر حتى يكتمل الشرح قبل الحكم."]],
 19: [[2,6,"Zakariya confie à Allah sa fragilité dans une prière discrète","Dans ton invocation, nomme simplement ta crainte et ton espoir.","نداء زكريا الخفيّ","اذكر في دعائك ما تخافه وما ترجوه."],[41,47,"Ibrahim parle à son père avec douceur malgré leur désaccord","Même face au rejet, choisis une réponse respectueuse.","رفق إبراهيم بأبيه","اختر جوابًا كريمًا وإن قوبلت بالرفض."]],
 20: [[25,35,"Moussa demande les mots justes et le soutien de Haroun","Avant une conversation difficile, prépare tes mots et demande de l’aide.","موسى يطلب البيان وعون هارون","هيّئ كلامك واستعن بمن تثق به."],[43,44,"Même devant Fir‘awn, la douceur est demandée","Dis ce qui est juste sans chercher à humilier.","القول الليّن حتى مع فرعون","قل الحق دون إهانة."]],
 21: [[83,84,"Ayyoub exprime sa souffrance à Allah","Tu peux dire ta peine tout en gardant confiance en Sa miséricorde.","أيّوب يذكر ضرّه لربّه","عبّر عن ألمك وأنت ترجو رحمة الله."],[87,88,"Dans les ténèbres, Younous reconnaît son tort","Dans l’impasse, examine aussi ta propre responsabilité.","يونس يعترف بخطئه في الظلمات","عند الضيق راجع دورك فيما حدث."]],
 22: [[36,37,"Le sacrifice prend son sens dans la piété","Quand tu partages, pense à ton intention et à ceux qui mangeront.","التقوى في الأضحية","استحضر نيّتك وأطعم المحتاج."],[46,46,"Voyager peut éveiller la compréhension","En visitant un lieu ancien, réfléchis au sort de ses habitants.","السير في الأرض للعبرة","تأمّل مصير أهل الأماكن التي تزورها."]],
 23: [[1,3,"La réussite associe recueillement et refus des futilités","Écarte une distraction avant la prière.","الخشوع والإعراض عن اللغو","أبعد ما يشغلك قبل الصلاة."],[8,9,"La fidélité aux engagements côtoie l’assiduité à la prière","Vérifie les promesses qui attendent encore une suite.","رعاية العهود والمحافظة على الصلاة","راجع الوعود التي لم تفِ بها بعد."]],
 24: [[11,16,"Répéter une accusation peut amplifier une injustice","Arrête une rumeur au lieu de la transmettre avec des réserves.","ترديد التهمة ينشر الظلم","أوقف الإشاعة ولا تنقلها ولو بتحفّظ."],[27,28,"La permission protège l’intimité du foyer","Si l’on te demande de revenir plus tard, repars sans insister.","الاستئذان يحفظ الخصوصية","إذا قيل لك ارجع فارجع دون إلحاح."]],
 25: [[63,63,"L’humilité se révèle face à la provocation","Quitte une dispute avec des paroles de paix.","التواضع عند الاستفزاز","أنهِ الجدال بكلام سليم."],[67,67,"La générosité évite excès et avarice","Prévois une dépense équilibrée selon tes moyens.","الاعتدال في الإنفاق","وازن بين حاجاتك ومواردك."]],
 26: [[80,82,"Ibrahim attribue sa guérison à Allah","Dans la maladie, demande à Allah la guérison.","إبراهيم ينسب الشفاء لله","اسأل الله الشفاء عند المرض."],[181,183,"Chouayb défend le droit de chacun à sa juste part","Livre la quantité et la qualité promises.","شعيب ينهى عن بخس الحقوق","سلّم ما وعدت به قدرًا وجودةً."]],
 27: [[18,19,"En entendant la fourmi, Soulayman pense à remercier Allah","Quand une capacité te distingue, cherche à en faire bon usage.","شكر سليمان عند سماع النملة","استعمل ما ميّزك الله به في الخير."],[22,27,"Soulayman vérifie le récit de la huppe","Examine les faits avant de croire ou de rejeter une nouvelle.","سليمان يتثبّت من خبر الهدهد","افحص الخبر قبل قبوله أو ردّه."]],
 28: [[23,24,"Exilé et démuni, Moussa aide deux femmes à abreuver leurs bêtes","Même dans le besoin, une aide simple reste possible.","موسى يسقي للمرأتين وهو محتاج","قدّم ما تستطيع ولو كنت محتاجًا."],[76,82,"Qaroun attribue sa fortune à son seul savoir","Reconnais les aides et les occasions qui ont contribué à ta réussite.","قارون ينسب ماله إلى علمه","تذكّر ما أُتيح لك من عون وفرص."]],
 29: [[2,3,"La foi déclarée traverse des épreuves","Dans une difficulté, repère l’engagement auquel tu veux rester fidèle.","الإيمان يُختبر","حدّد العهد الذي تريد الوفاء به وقت الشدّة."],[45,45,"La prière éloigne du mal","Observe quelle conduite ta prière t’invite à corriger.","الصلاة تنهى عن المنكر","تأمّل سلوكًا تدعوك صلاتك لإصلاحه."]],
 30: [[21,21,"L’affection et la miséricorde nourrissent le couple","Quand l’autre est épuisé, prends une tâche à ta charge.","المودّة والرحمة بين الزوجين","خفّف عن شريك حياتك عند التعب."],[22,22,"La diversité des langues et des couleurs est un signe d’Allah","Accueille avec respect un accent différent du tien.","اختلاف الألسنة والألوان آية","احترم من تختلف لهجته عن لهجتك."]],
 31: [[16,16,"Même un acte du poids d’un grain de moutarde compte","Fais le bien même quand personne ne le remarque.","مثقال حبّة من خردل","اعمل الخير ولو لم يره أحد."],[18,19,"Louqman relie humilité, démarche et voix","Baisse la voix quand tu veux te faire entendre.","وصيّة لقمان بالتواضع","اخفض صوتك عند الحديث."]],
 32: [[16,17,"La prière discrète et le don vont ensemble","Réserve une part de ta nuit à l’invocation et de tes biens au partage.","قيام الليل والإنفاق","اجعل من ليلك للدعاء ومن مالك للعطاء."]],
 33: [[5,5,"L’erreur involontaire se distingue de l’intention","Corrige une erreur de filiation sans accuser hâtivement celui qui se trompe.","الخطأ غير التعمّد","صحّح خطأ النسب دون تسرّع في الاتّهام."],[70,71,"Une parole droite aide à rectifier les actes","Explique honnêtement ce qui s’est passé, sans arranger les faits.","القول السديد وصلاح العمل","انقل ما حدث بصدق دون تحريف."]],
 34: [[13,13,"La famille de Daoud est appelée à remercier par ses actes","Emploie un talent reçu au service de quelqu’un.","الشكر بالعمل عند آل داود","سخّر موهبة لك لخدمة غيرك."]],
 35: [[18,18,"Chacun porte la responsabilité de ses actes","Ne fais pas payer à une personne la faute de son entourage.","لا تزر وازرة وزر أخرى","لا تؤاخذ أحدًا بذنب أهله."]],
 36: [[20,27,"L’homme venu du bout de la ville souhaite encore le bien de son peuple","Même après un rejet, souhaite à l’autre de comprendre.","ناصح قومه يتمنّى لهم العلم","تمنّ لغيرك الهداية وإن رفض نصحك."]],
 37: [[102,102,"Ibrahim donne à son fils la parole devant l’épreuve","Quand une décision touche ton enfant, écoute ce qu’il ressent.","إبراهيم يسمع رأي ابنه","أصغِ لولدك فيما يمسّه من قرارات."]],
 38: [[21,24,"Daoud demande pardon lorsqu’il comprend l’épreuve","Dans un différend, prends le temps d’entendre les deux versions.","داود يستغفر عند الابتلاء","تمهّل في الخصومة واسمع الطرفين."]],
 39: [[18,18,"Écouter permet de retenir le meilleur","Écoute un conseil en entier avant de choisir ce que tu vas suivre.","الاستماع واتّباع الأحسن","اسمع النصيحة كاملة قبل أن تختار."],[53,54,"Même après de nombreuses fautes, le retour reste ouvert","Ne laisse pas la honte retarder ton repentir.","لا تقنطوا من رحمة الله","لا تجعل الخجل يؤخّر توبتك."]],
 40: [[28,28,"Un croyant de la famille de Fir‘awn prend la défense de Moussa","Face à une accusation injuste, ose rappeler les faits.","مؤمن آل فرعون يدافع عن موسى","بيّن الحقّ عند اتّهام بريء."],[44,44,"Après avoir parlé, le croyant confie son sort à Allah","Fais ce qui dépend de toi et confie à Allah ce qui t’échappe.","تفويض الأمر إلى الله","ابذل وسعك وفوّض أمرك إلى الله."]],
 41: [[34,35,"Répondre au mal par ce qui est meilleur peut changer une relation","Face à une remarque blessante, choisis une réponse qui apaise.","الدفع بالتي هي أحسن","قابل الكلمة الجارحة بردّ يهدّئ النفوس."]],
 42: [[38,38,"La consultation fait partie de la vie des croyants","Avant une décision commune, donne à chacun la possibilité de parler.","الشورى بين المؤمنين","أتح لكلّ معنيّ بالقرار فرصة الكلام."],[40,43,"Le pardon peut ouvrir la voie à la réparation","Si tu choisis de pardonner, réfléchis aussi à ce qui empêchera le tort de se répéter.","العفو مع الإصلاح","إن عفوت ففكّر فيما يمنع تكرار الأذى."]],
 43: [[22,24,"Une habitude héritée peut être remise en question","Cherche sur quoi repose une pratique familiale.","مراجعة ما ورثناه عن الآباء","تبيّن أساس العادة التي نشأت عليها."]],
 44: [[25,29,"Les jardins et les richesses de Fir‘awn sont restés derrière lui","Consacre une part de tes biens à un bienfait durable.","ما تركه قوم فرعون من نعيم","اجعل بعض مالك في خير يدوم."]],
 45: [[15,15,"Le bien que l’on fait profite aussi à soi-même","Ne renonce pas au bien faute de remerciements.","من عمل صالحًا فلنفسه","لا تترك الخير لغياب الشكر."]],
 46: [[15,15,"La gratitude envers les parents se prolonge à l’âge adulte","Remercie Allah pour tes parents et souviens-toi des efforts de ta mère.","شكر الوالدين عند النضج","اشكر الله على والديك وتذكّر تعب أمّك."]],
 47: [[24,24,"La lecture appelle la réflexion","Après un passage, reformule ce que tu as compris et ce qui te résiste.","تدبّر القرآن","عبّر عمّا فهمته وحدّد ما أشكل عليك."]],
 48: [[18,19,"Allah connaît les cœurs de ceux qui prêtent serment sous l’arbre","Avant de donner ta parole, examine la sincérité de ton intention.","الله يعلم ما في قلوب أهل البيعة","راجع صدق نيّتك قبل أن تعاهد."]],
 49: [[6,6,"Une information douteuse peut causer du tort à des innocents","Vérifie la source avant de partager une accusation.","التثبّت يحمي الأبرياء","تحقّق من المصدر قبل نشر اتّهام."],[11,12,"La dignité d’autrui compte même en son absence","Refuse un surnom humiliant et interromps la médisance.","صون كرامة الغائب والحاضر","اترك اللقب الجارح واقطع الغيبة."],[13,13,"Les peuples sont appelés à se connaître","Apprends à connaître la personne au lieu de la réduire à son origine.","التعارف بين الشعوب","تعرّف إلى الإنسان ولا تختزله في أصله."]],
 50: [[16,18,"Nos paroles sont consignées","Relis un message écrit sous le coup de la colère avant de l’envoyer.","ما يلفظ من قول إلا لديه رقيب","راجع رسالتك الغاضبة قبل إرسالها."]],
 51: [[24,27,"Ibrahim sert ses invités avec discrétion","Accueille ton invité sans lui faire sentir ce que cela te coûte.","كرم إبراهيم مع ضيوفه","أكرم ضيفك دون إشعاره بالكلفة."]],
 52: [[25,28,"Les gens du Paradis se rappellent leurs craintes et leurs prières en famille","Partage avec tes proches un moment d’invocation.","أهل الجنة يتذكّرون إشفاقهم في أهلهم","اجمع أهلك على الدعاء."]],
 53: [[32,32,"Allah sait mieux qui Le craint","Évite de te présenter comme plus pieux que quelqu’un d’autre.","الله أعلم بمن اتّقى","لا تزكّ نفسك على غيرك."]],
 54: [[17,17,"Allah facilite le Coran pour que l’on en tire un rappel","Reviens à un verset et formule l’enseignement que tu veux garder.","تيسير القرآن للذكر","عُد إلى آية وحدّد ما تريد تذكّره منها."]],
 55: [[7,9,"L’équilibre de la création invite à la justesse dans la mesure","Vérifie que tu donnes autant que tu as promis.","الميزان والعدل","تأكّد من إيفاء ما وعدت به."],[10,13,"Le refrain invite à reconnaître les bienfaits","À chaque répétition, repère le bienfait qui vient d’être évoqué.","تكرار التذكير بالآلاء","عند كلّ تكرار تأمّل النعمة المذكورة قبله."]],
 56: [[63,70,"Nous semons, mais la germination et la pluie nous échappent","En mangeant ou en buvant, rappelle-toi ce que ton travail seul ne pouvait produire.","الزرع والماء من نعم الله","عند الطعام والشراب تذكّر ما لا تصنعه بجهدك وحدك."]],
 57: [[22,23,"Ni la perte ni le gain ne doivent nous dominer","Après une réussite, réjouis-toi sans te vanter.","الاعتدال في الخسارة والربح","افرح بالنجاح دون تفاخر."]],
 58: [[1,1,"Allah entend la femme qui expose son différend conjugal","Accorde toute ton attention à la personne qui vient raconter ce qu’elle subit.","الله يسمع شكوى المرأة","أنصت لمن يشكو إليك ما يعانيه."],[11,11,"Faire de la place est une marque d’accueil","Quand quelqu’un arrive, ouvre-lui une place dans le groupe.","التفسّح في المجالس","أفسح مكانًا للقادم."]],
 59: [[9,9,"Les habitants de Médine partagent malgré leurs besoins","Propose une aide à une personne qui vient de s’installer.","إيثار الأنصار","أعن من انتقل حديثًا إلى جوارك."],[18,18,"Chacun est invité à examiner ce qu’il prépare pour demain","Le soir, identifie un acte à poursuivre et un tort à réparer.","النظر فيما قدّمنا لغد","راجع مساءً خيرًا تواصله وخطأً تصلحه."]],
 60: [[8,8,"La différence de religion n’empêche ni bonté ni justice envers ceux qui vivent en paix avec nous","Rends service à un voisin d’une autre croyance.","البرّ والقسط مع المسالمين","أحسن إلى جارك وإن اختلف دينه."]],
 61: [[2,3,"Dire ce que l’on ne fait pas est blâmé","Avant de donner un conseil, examine si tu le suis toi-même.","موافقة القول للعمل","قبل النصح انظر هل تعمل بنصيحتك."]],
 62: [[9,10,"La prière du vendredi interrompt le commerce, puis l’activité reprend","Organise ton travail pour préserver le temps de la prière.","تقديم صلاة الجمعة على البيع","رتّب عملك بما يحفظ وقت الصلاة."]],
 63: [[9,10,"Les biens peuvent distraire du rappel et retarder le don","Fais aujourd’hui un don que tu repousses.","المال قد يلهي عن الذكر","بادر بصدقة كنت تؤجّلها."]],
 64: [[14,15,"Les liens familiaux peuvent être une épreuve où le pardon a sa place","Dans un désaccord familial, laisse une possibilité de réconciliation.","العفو عند الابتلاء بالأهل","اترك باب الصلح مفتوحًا عند الخلاف."]],
 65: [[6,7,"Même après une séparation, les parents doivent se concerter avec bienveillance","Discute des besoins de l’enfant en tenant compte des moyens de chacun.","التشاور بالمعروف بعد الفراق","ناقشا حاجة الطفل مع مراعاة قدرة كلّ طرف."]],
 66: [[10,11,"L’épouse de Fir‘awn garde sa foi malgré son entourage","Choisis un acte fidèle à tes convictions même si ton entourage agit autrement.","ثبات امرأة فرعون","تمسّك بما تؤمن به ولو خالفك المحيطون بك."]],
 67: [[2,2,"La vie met à l’épreuve la qualité des actes","Choisis une tâche et fais-la avec davantage de soin et de sincérité.","الابتلاء بأحسن العمل","أحسن عملًا اليوم وأخلص فيه."],[10,10,"Le regret de ne pas avoir écouté ni réfléchi","Accorde une vraie attention à un avertissement qui te dérange.","الندم على ترك السماع والتعقّل","أنصت لنصيحة تثقل عليك وفكّر فيها."]],
 68: [[17,33,"Les propriétaires du jardin veulent écarter les pauvres de la récolte","Pense à la part des autres avant de répartir un bénéfice.","أصحاب الجنّة أرادوا منع المساكين","تذكّر نصيب المحتاج قبل توزيع الربح."]],
 69: [[19,24,"Celui qui reçoit son livre dans la main droite s’attendait à rendre des comptes","Avant d’agir, demande-toi comment tu rendras compte de ta décision.","الاستعداد للحساب","فكّر قبل الفعل في جوابك يوم الحساب."]],
 70: [[22,25,"La constance dans la prière va de pair avec un droit dans les biens","Prévois une aide régulière pour celui qui demande et celui qui reste démuni.","دوام الصلاة وحقّ السائل والمحروم","خصّص عطاءً منتظمًا للسائل والمحروم."],[26,35,"La conscience du Jugement se voit dans la conduite","Veille à ta pudeur, à tes engagements, à la vérité de ton témoignage et à tes prières.","أثر الإيمان بيوم الدين في السلوك","احفظ عفّتك وعهدك وشهادتك وصلاتك."]],
 71: [[5,9,"Nouh varie sa manière de s’adresser à son peuple","Si un conseil public échoue, essaie une conversation en privé.","تنويع نوح لأساليب الدعوة","جرّب النصيحة سرًّا إن لم تنفع علنًا."]],
 72: [[1,2,"Des djinns écoutent le Coran et reconnaissent la voie droite","Après l’écoute, nomme une décision que ce passage éclaire.","استماع الجنّ للقرآن واهتداؤهم","بعد الاستماع حدّد قرارًا تنير لك الآيات طريقه."]],
 73: [[4,6,"La récitation posée favorise l’attention","Ralentis pour entendre chaque mot et suivre le sens.","ترتيل القرآن","تمهّل في التلاوة لتتابع المعنى."]],
 74: [[42,46,"Le regret porte aussi sur la prière délaissée et le pauvre oublié","Préserve ta prière et pense à qui manque de nourriture.","ترك الصلاة وإهمال إطعام المسكين من أسباب الندم","حافظ على صلاتك وتفقّد الجائع."]],
 75: [[14,15,"L’être humain connaît ses propres excuses","Distingue ce qui t’a réellement empêché d’agir de ce qui te sert d’excuse.","الإنسان على نفسه بصيرة","ميّز بين العائق الحقيقي وما تتعلّل به."]],
 76: [[8,9,"Nourrir sans attendre de remerciements","Offre un repas sans attendre de retour.","الإطعام دون انتظار الشكر","قدّم وجبة دون انتظار مقابل."]],
 77: [[20,23,"Notre origine invite à l’humilité","Si tu te crois supérieur, souviens-toi de la fragilité de tes débuts.","أصل الخلق يدعو للتواضع","تذكّر ضعف بدايتك إن شعرت بالتكبّر."]],
 78: [[9,11,"Le sommeil est un repos et le jour un temps d’activité","Laisse au repos une place dans ton emploi du temps.","النوم سبات والنهار معاش","اجعل للراحة نصيبًا من وقتك."]],
 79: [[40,41,"La conscience de comparaître devant Allah aide à maîtriser ses désirs","Diffère une envie qui te pousse à mal agir.","خشية الله تعين على ضبط الهوى","تمهّل إذا دفعتك رغبة إلى الخطأ."]],
 80: [[1,10,"Celui qui vient apprendre mérite notre attention","Ne laisse pas le prestige d’un interlocuteur te faire négliger une personne qui cherche à comprendre.","العناية بمن جاء يسعى","لا يشغلك صاحب المكانة عمّن جاء يطلب العلم."]],
 81: [[8,9,"La question posée à la fillette enterrée vivante révèle l’injustice de sa mort","Prends au sérieux la parole d’un enfant vulnérable.","سؤال الموءودة يكشف ظلم قاتلها","خذ كلام الطفل المستضعف بجدّية."]],
 82: [[10,12,"Nos actes sont connus et consignés","Garde en privé la même honnêteté qu’en public.","أعمالنا تُكتب","الزم الصدق في السرّ والعلن."]],
 83: [[1,3,"Exiger son dû et donner moins est injuste","Applique la même mesure quand tu achètes et quand tu vends.","الويل للمطفّفين","استعمل الميزان نفسه عند الأخذ والعطاء."]],
 84: [[6,6,"L’effort de toute une vie conduit à la rencontre du Seigneur","Examine à quoi tu consacres l’essentiel de tes forces.","الكدح إلى الله","تأمّل فيمَ تبذل معظم جهدك."]],
 85: [[4,9,"Les gens du fossé ont été persécutés pour leur foi","Ne banalise pas les humiliations infligées à quelqu’un pour sa croyance.","اضطهاد المؤمنين في قصّة الأخدود","لا تستهِن بإهانة إنسان بسبب إيمانه."]],
 86: [[9,10,"Les secrets seront dévoilés","Examine ce qui motive un geste que les autres admirent.","يوم تُبلى السرائر","راجع نيّتك في عمل يمدحه الناس."]],
 87: [[16,17,"L’immédiat peut nous faire oublier ce qui dure","Avant de céder à un avantage passager, pense à ses conséquences dans l’au-delà.","الآخرة خير وأبقى","تذكّر العاقبة قبل اختيار منفعة عاجلة."]],
 88: [[21,22,"Le Prophète est chargé de rappeler sans dominer","Donne ton conseil puis laisse à l’autre la responsabilité de sa réponse.","التذكير دون تسلّط","انصح واترك للآخر مسؤوليّة استجابته."]],
 89: [[15,20,"La richesse ne prouve pas la valeur d’une personne","Regarde comment tu traites l’orphelin et le pauvre plutôt que ce que tu possèdes.","الغنى ليس مقياس الكرامة","راجع معاملتك لليتيم والمسكين بدل عدّ ما تملك."]],
 90: [[11,17,"La voie difficile passe par le secours aux autres","Lors d’une pénurie, pense à l’orphelin de ta famille et au démuni.","اقتحام العقبة بإطعام المحتاج","تفقّد اليتيم القريب والمسكين وقت الشدّة."]],
 91: [[7,10,"La réussite passe par la purification de l’âme","Repère un défaut récurrent et travaille à le corriger.","الفلاح في تزكية النفس","حدّد عيبًا يتكرّر منك واعمل على إصلاحه."]],
 92: [[17,21,"Le don sincère ne cherche pas une faveur en retour","Aide aussi quelqu’un qui ne pourra rien te rendre.","العطاء ابتغاء وجه الله","أعطِ من لا يستطيع مكافأتك."]],
 93: [[6,11,"Le souvenir de l’aide reçue transforme notre accueil des autres","Rappelle-toi une période de besoin avant de répondre à celui qui demande.","تذكّر النعمة والإحسان للسائل","تذكّر حاجتك يومًا وأنت تجيب السائل."]],
 94: [[5,8,"La facilité accompagne la difficulté","Dans l’épreuve, repère le soutien déjà présent et tourne-toi vers Allah.","مع العسر يسر","تأمّل ما تيسّر لك في شدّتك وارغب إلى ربّك."]],
 95: [[4,6,"La foi s’accompagne de bonnes œuvres","Traduis une conviction en un service rendu aujourd’hui.","الإيمان والعمل الصالح","ترجم إيمانك إلى نفع تقدّمه اليوم."]],
 96: [[1,5,"Le premier appel à lire rappelle Celui qui enseigne","Quand tu apprends, remercie Allah et note ce que tu veux transmettre.","القراءة باسم الله والتعليم بالقلم","اشكر الله على العلم واكتب ما تريد نقله."]],
 97: [[1,5,"La nuit du Destin rappelle la valeur du temps consacré à Allah","Réserve du temps à la récitation et à la prière durant les nuits où tu la recherches.","فضل ليلة القدر","خصّص وقتًا للتلاوة والصلاة في ليالي تحرّيها."]],
 98: [[5,5,"La sincérité donne son sens à l’adoration","Avant de prier ou de donner, renouvelle ton intention.","الإخلاص في العبادة","جدّد نيّتك قبل الصلاة والعطاء."]],
 99: [[7,8,"Même le poids d’un atome de bien ou de mal sera vu","Ne néglige ni un petit service ni une petite injustice à réparer.","مثقال ذرّة من خير أو شرّ","لا تستصغر معروفًا ولا مظلمة تردّها."]],
 100: [[6,8,"L’attachement aux biens peut nous rendre ingrats","Avant de penser à ce qui te manque, reconnais ce que tu as reçu.","حبّ المال قد يصاحبه الجحود","تذكّر ما أُعطيت قبل التفكير فيما ينقصك."]],
 101: [[6,9,"La balance donne leur poids aux actes","Pense à la valeur de tes actes auprès d’Allah plutôt qu’aux applaudissements.","وزن الأعمال","فكّر في قيمة عملك عند الله قبل ثناء الناس."]],
 102: [[1,8,"La course à l’accumulation détourne des bienfaits dont on devra répondre","Examine ce que la recherche du « toujours plus » te fait délaisser.","التكاثر يلهي عن السؤال عن النعيم","راجع ما أهملته في سعيك للمزيد."]],
 103: [[1,3,"Le temps se préserve par la foi, le bien et le conseil mutuel","Aide un proche à tenir bon et accepte aussi ses conseils.","التواصي بالحقّ والصبر","أعن قريبًا على الثبات واقبل نصحه لك."]],
 104: [[1,3,"La moquerie et l’illusion que la fortune nous protège sont dénoncées","Refuse de participer à une plaisanterie qui rabaisse quelqu’un.","ذمّ الهمز واللمز والاغترار بالمال","لا تشارك في مزاح يحطّ من قدر أحد."]],
 105: [[1,5,"La puissance des gens de l’éléphant n’a pas assuré leur succès","Ne confonds pas l’ampleur de tes moyens avec la certitude de réussir.","قوّة أصحاب الفيل لم تضمن النجاح","لا تغترّ بكثرة الوسائل."]],
 106: [[3,4,"La nourriture et la sécurité sont des raisons d’adorer Allah","En rentrant chez toi, remercie Allah pour le repas et la tranquillité.","الإطعام والأمن من نعم الله","احمد الله على القوت والأمان."]],
 107: [[1,7,"La prière ostentatoire peut côtoyer le refus d’une aide minime","Rends un petit service dont personne ne sera témoin.","الرياء ومنع الماعون","قدّم مساعدة بسيطة لا يراك فيها أحد."]],
 108: [[1,2,"Au don reçu répond une adoration tournée vers Allah","Lorsqu’une bonne nouvelle arrive, exprime ta gratitude dans la prière.","مقابلة العطاء بالعبادة","إذا جاءك خير فاشكر الله بالصلاة."]],
 109: [[1,6,"Le Prophète affirme clairement à qui il voue son adoration","Exprime ta conviction avec clarté sans mépriser ton interlocuteur.","الوضوح في العبادة","بيّن معتقدك بوضوح دون احتقار مخاطبك."]],
 110: [[1,3,"Le succès appelle la louange et le pardon","Après une réussite, remercie Allah et demande pardon pour tes manquements.","التسبيح والاستغفار عند النصر","احمد الله عند النجاح واستغفره من تقصيرك."]],
 111: [[1,3,"La fortune d’Abou Lahab ne lui a servi à rien","Ne compte pas sur ton statut pour effacer un tort commis.","لم يُغنِ عن أبي لهب ماله","لا تتّكل على مكانتك لتُعفى من تبعة الظلم."]],
 112: [[1,4,"Allah est unique et rien ne Lui est comparable","Dans ton invocation, adresse-toi à Lui en te rappelant que nul ne Lui est égal.","الله أحد لا كفء له","استحضر في دعائك أن لا مثيل له."]],
 113: [[1,5,"Nous cherchons refuge auprès d’Allah contre le mal, y compris l’envie","Quand tu redoutes l’envie, demande Sa protection sans accuser quelqu’un sans preuve.","الاستعاذة من شرّ الحسد","استعذ بالله ولا تتّهم أحدًا بغير بيّنة."]],
 114: [[1,6,"La sourate nous apprend à chercher refuge contre les suggestions du mal","Quand une pensée te pousse à nuire, demande protection à Allah avant d’agir.","الاستعاذة من الوسواس","إذا دعتك وسوسة إلى الأذى فاستعذ بالله قبل أن تتصرّف."]]
};
self.enseignementsSourate = function(n) {
 const ar=document.documentElement.dataset.langue==="ar";
 const tr=(fr,arabic)=>ar?arabic:fr;
 const carte=([a,b,t,p,ta,pa])=>{
   const ref=a===b?tr("Verset ","الآية ")+a:tr("Versets ","الآيات ")+"<bdi>"+a+"–"+b+"</bdi>";
   return `<article class="fa-part fa-lesson"><small>${ref}</small><strong>${esc(tr(t,ta))}</strong>
   <p><b>${tr("En pratique","تطبيق عملي")}</b> · ${esc(tr(p,pa))}</p>
   <button type="button" class="fa-review" data-fa-read="${a}">${tr("Lire le passage","اقرأ المقطع")}</button></article>`;
 };
 const contenu=n!==9?lecons[n].map(carte).join(""):lecture.partiesDe(n).map(([debut,fin],i)=>{
   const groupe=lecons[n].filter(([v])=>v>=debut&&v<=fin);
   const titre=fiches[n][1][i][2];
   const titreAr=lecture.partiesDe(n)[i][3];
   const position=Number(lecture.verset?.(n))||1;
   return `<details${position>=debut&&position<=fin?" open":""}><summary><small>${tr("Versets ","الآيات ")}<bdi>${debut}–${fin}</bdi> · ${ar&&groupe.length===2?"درسان":groupe.length+tr(" enseignements"," دروس")}</small>${esc(ar?titreAr:titre)}</summary>${groupe.map(carte).join("")}</details>`;
 }).join("");
 return '<div lang="'+tr("fr","ar")+'" dir="'+tr("ltr","rtl")+'">'+contenu+'</div>';

};
self.ficheEtude = function(n){
 const source=fiches[n];
 if(!source)return "";
 const [intro,rows]=source, parts=lecture.partiesDe(n);
 if(parts.length!==rows.length||rows.some(([a,b],i)=>a!==parts[i][0]||b!==parts[i][1]))return "";
 const ar=document.documentElement.dataset.langue==="ar";
 const tr=(fr,arabic)=>ar?arabic:fr;
 const range=([a,b])=>a===b?tr("Verset ","الآية ")+a:tr("Versets ","الآيات ")+"<bdi>"+a+"–"+b+"</bdi>";
 return `<section data-fa-panel="0">${n===2?comprendreBaqara(ar,range):self.filSourate(n)}</section>
 <section data-fa-panel="1">${self.enseignementsSourate(n)}</section>`;
};
})();