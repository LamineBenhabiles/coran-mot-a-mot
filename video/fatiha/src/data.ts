// Données éditoriales de fatiha.html (branche main, consultée le 19/12/2026).
// Al-Fâtiha (#1) est le point de départ; les 113 autres sourates sont réparties une seule fois.
export const families = [
 {fr:'Le Nom et la révélation',ar:'اسم الله والوحي',verse:'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',excerpt:'La révélation, sa source et sa transmission.',surahs:[96,97,53,42,73,74,15,41,98,25,87,27,72,80]},
 {fr:'La souveraineté et la création',ar:'الربوبية والخلق',verse:'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',excerpt:'Unicité, création et gratitude.',surahs:[112,6,35,67,30,16,34,106,105,14,51]},
 {fr:'La miséricorde et le pardon',ar:'الرحمة والمغفرة',verse:'الرَّحْمَٰنِ الرَّحِيمِ',excerpt:'Pardon, consolation et miséricorde.',surahs:[55,39,93,94,19,20,21,12,28,38,10,48,110]},
 {fr:'La résurrection et le jugement',ar:'البعث والحساب',verse:'مَالِكِ يَوْمِ الدِّينِ',excerpt:'Résurrection, responsabilité et rétribution.',surahs:[78,50,36,75,86,79,81,82,84,69,56,77,52,88,32,101,99,89]},
 {fr:'L’adoration et le soutien divin',ar:'العبادة والاستعانة',verse:'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',excerpt:'L’adoration, la prière et la confiance.',surahs:[109,91,95,92,23,70,108,22,62,66,103,29,85,18,11,37,64,113,114]},
 {fr:'La guidance et la conduite juste',ar:'الهداية والاستقامة',verse:'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ',excerpt:'Les fondements de la guidance et la conduite.',surahs:[2,3,13,57,49,24,4,65,58,60,33,8,9,5,31,17,90,76,83,61,59]},
 {fr:'Les chemins humains',ar:'مسارات الإنسان',verse:'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',excerpt:'Fidélité, refus et égarement.',surahs:[46,7,71,26,40,47,68,54,44,63,111,43,45,100,102,104,107]},
] as const;
export const sampleNames: Record<number,string>={96:'Al-ʿAlaq',97:'Al-Qadr',112:'Al-Ikhlâṣ',6:'Al-Anʿâm',55:'Ar-Raḥmân',39:'Az-Zumar',78:'An-Nabaʾ',50:'Qâf',109:'Al-Kâfirûn',91:'Ash-Shams',2:'Al-Baqara',3:'Âl ʿImrân',46:'Al-Aḥqâf',7:'Al-Aʿrâf'};
const assigned=families.flatMap(f=>[...f.surahs]);
if(assigned.length!==113||new Set(assigned).size!==113||assigned.some(n=>n<2||n>114))throw Error('Partition incomplète ou doublons');
