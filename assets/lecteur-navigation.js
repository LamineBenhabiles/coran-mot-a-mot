// Navigation du lecteur natif. Les pages conservent leurs données, leur état
// et leurs fonctions go/retourner (utilisées également par extras.js).
self.CoranLecteurNavigation=(()=>{
  const $=id=>document.getElementById(id);

  function sauvegarder(prefixe,cur,seen){
    try{
      localStorage.setItem(prefixe+"-v",cur+1);
      localStorage.setItem(prefixe+"-seen",JSON.stringify([...seen]));
    }catch(e){}
  }

  function retourner(x){
    const f=$("flip"),inv=x??!f.classList.contains("inv");
    f.classList.toggle("inv",inv);
    $("fFr").setAttribute("aria-hidden",!inv);
    $("fAr").setAttribute("aria-hidden",inv);
    if(x==null){
      const r=$("page").getBoundingClientRect();
      if(r.top<0)window.scrollTo({top:scrollY+r.top-12,behavior:"smooth"});
    }
  }

  function creer({etat,max,render,word,grid,terminer}){
    function faceInitiale(){retourner(!!(self.frDabord&&frDabord()));}
    function haut(){window.scrollTo({top:0});}
    function go(i,w,p){
      etat.part=p??0;
      self.lecture&&lecture.stop();
      faceInitiale();
      etat.cur=Math.max(0,Math.min(max,i));
      etat.sel=w??-1;
      render();
      haut();
      if(w!=null)word(w);
    }
    function fragment(delta){
      etat.part+=delta;
      etat.sel=-1;
      faceInitiale();
      render();
      haut();
    }
    function installer(){
      $("prev").onclick=()=>{if(etat.part>0)fragment(-1);else go(etat.cur-1,undefined,99)};
      $("next").onclick=()=>{
        if($("next").classList.contains("fin"))terminer();
        else if(etat.part<etat.NM-1)fragment(1);
        else go(etat.cur+1);
      };
      $("go").onclick=grid;
    }
    return Object.freeze({go,installer});
  }

  return Object.freeze({sauvegarder,retourner,creer});
})();
