"""Capture DOM déterministe des cartes, fiches lexicales et explications."""
SNAPSHOT = """() => {
  const rows=[];
  const $=id=>document.getElementById(id);
  const capture=()=>({
    ar:$("ar").innerHTML, fr:$("tr").innerHTML, mam:$("mam").innerHTML,
    vn:$("vn").textContent, vn2:$("vn2").textContent,
    prev:$("prev").disabled, next:$("next").textContent, go:$("go").textContent,
    source:$("trl").getAttribute("href")
  });
  for(let i=0;i<D.length;i++){
    const fragments=self.morceaux?morceaux(D[i].w):[[0,D[i].w.length]];
    for(let p=0;p<fragments.length;p++){
      go(i,undefined,p);
      rows.push({i,p,carte:capture()});
    }
    go(i,0);
    rows.push({i,fiche:$("sb").innerHTML,ouverte:$("sheet").classList.contains("open")});
    $("sx").click();
    const info=$("infoVerset");
    if(info){
      rows.push({i,infoMasquee:info.hidden});
      if(!info.hidden){
        info.click();
        rows.push({i,explication:$("sb").innerHTML,ouverte:$("sheet").classList.contains("open")});
        $("sx").click();
      }
    }
  }
  return rows;
}"""
