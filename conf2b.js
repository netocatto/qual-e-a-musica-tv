// seleção e anos. MOD = [quantidade por artista, popularidade mínima]
window.MOD=[1,1];
window.sel=()=>{const ja={},cnt={};ACERVO.musicas.forEach(m=>{ja[N(m.a)+'|'+Base.raiz(m.t)]=1;cnt[N(m.a)]=(cnt[N(m.a)]||0)+1});
 const S=[];R.forEach((x,i)=>{if(!x||!x.v.length)return;const a=N(L[i][0]),top=x.v[0][1],f=x.f,br=/^(raiz|romantico|universitario|atual|rocknac|popnac|mpb|romnac|samba|pagode|axe|forro|reggaerap|funk)$/.test(L[i][1]);const g=MOD[0],u=MOD[1];let q=br?(f>3e5?9:f>1e5?7:f>3e4?5:f>8e3?3:f>1e3?2:1)*g:(f>4e6?9:f>1.5e6?6:f>5e5?4:f>1e5?2.5:f>2e4?1:0)*g;q=Math.round(q);q-=cnt[a]||0;
  for(const o of x.v){if(q<=0)break;if(ja[a+'|'+Base.raiz(o[0])])continue;if(o[1]<top*.4||o[1]<(br?1e5:3e5)*u)break;ja[a+'|'+Base.raiz(o[0])]=1;S.push([i,o[0],o[2],o]);q--}});return S};
if(/^conta/.test(location.hash.slice(1))){const tb=[];for(const g of [.7,.85,1,1.15])for(const u of [1,1.4,1.8]){MOD=[g,u];tb.push(g+'x'+u+'='+sel().length)}$('o').textContent=tb.join(' ');MOD=[1,1];const S=sel(),c={};S.forEach(s=>c[L[s[0]][1]]=(c[L[s[0]][1]]||0)+1);$('p').textContent='SEL '+S.length+' artistas '+new Set(S.map(s=>s[0])).size+' '+JSON.stringify(c)}
if(/^anos/.test(location.hash.slice(1)))(async()=>{MOD=[.7,1];const S=window.S=sel(),por={};S.forEach(s=>(por[s[0]]=por[s[0]]||[]).push(s));const q=Object.keys(por).filter(i=>!/^(atual|funk)$/.test(L[i][1])),T=q.length;let n=0,er=0;
 await Promise.all([1,2,3].map(async()=>{while(q.length){const i=q.shift();let r=null;for(let k=0;k<3&&!r;k++)try{r=await it(L[i][0])}catch(e){er++;await d(k<2?15000:100)}
  if(r)(r.results||[]).forEach(x=>{const A=N(x.artistName),a=N(L[i][0]);if(!A.includes(a)&&!a.includes(A))return;const z=Base.raiz(Base.limpaTitulo(x.trackName||'')),y=+(x.releaseDate||'').slice(0,4);por[i].forEach(s=>{if(y>1920&&Base.raiz(s[1])===z&&(!s[2]||y<s[2]))s[2]=y})});$('p').textContent='ANOS '+(++n)+' de '+T+' falhas '+er}}));
 localStorage.setItem('anos',JSON.stringify(S.map(s=>[s[0],s[1],s[2]])));$('p').textContent='ANOS PRONTOS '+er})();
if(/^sai/.test(location.hash.slice(1))){const S=JSON.parse(localStorage.getItem('anos')),h=+/\d+/.exec(location.hash)[0],p={};S.forEach(s=>(p[s[0]]=p[s[0]]||[]).push(s[1]+'^'+(s[2]?String(s[2]).slice(-2)+(s[2]<1926?'!':''):'')));const o=Object.keys(p).map(i=>i+'~'+p[i].join('¦')).join('\n');$('p').textContent='SAI '+h+' de '+Math.ceil(o.length/42000);$('o').textContent=h?o.slice((h-1)*42000,h*42000):''}

if(/^salva/.test(location.hash.slice(1))){localStorage.setItem('anos',JSON.stringify(S.map(s=>[s[0],s[1],s[2]])));$('p').textContent='SALVO '+S.length;$('o').textContent=''}
