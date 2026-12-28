/* Versets miroirs et parallèles (badge « Miroir · نظير » / « Parallèle · موازي » de la carte de verset).

   Pour ajouter un lien : une entrée "sourate:verset" ci-dessous, rien d'autre à modifier.
   Le lien vaut dans les deux sens : l'écrire une seule fois suffit pour que le badge
   apparaisse aussi sur le verset d'en face.

   "17:22": [{
     vers:  "17:39" ou un passage "26:213-214" ; plusieurs : ["26:213", "28:88"]
     type:  "miroir" ou "parallele" (facultatif : miroir dans la même sourate, parallèle ailleurs)
     titre: [français, arabe]
     lien:  [français, arabe], 1 à 2 lignes. Le même texte s'affiche des deux côtés :
            nommer les versets (« au v. 39 ») plutôt que « ici » ou « plus loin ».
   }]
*/
self.PARALLELES = {
  "17:22": [{
    vers: "17:39",
    type: "miroir",
    titre: ["N’assigner aucune autre divinité", "النهي عن الشرك"],
    lien: [
      "La même interdiction encadre les prescriptions morales : l’avertissement passe de l’ici-bas (« méprisé et abandonné ») à l’au-delà (« jeté dans l’Enfer, blâmé et repoussé »).",
      "النهي نفسه يحيط بالوصايا، وينتقل التحذير من الدنيا ﴿مَذْمُومًۭا مَّخْذُولًۭا﴾ إلى الآخرة ﴿فَتُلْقَىٰ فِى جَهَنَّمَ مَلُومًۭا مَّدْحُورًا﴾."
    ]
  }]
};
