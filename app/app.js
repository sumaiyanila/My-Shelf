(function(){
var S=Shelf.store.load(), $=Shelf.util.$, esc=Shelf.util.esc, uid=Shelf.util.uid, hearts=Shelf.util.hearts, editB=null, editP=null, love=0;
function save(){Shelf.store.save(S)}

// theme
try{var t=localStorage.getItem("myshelf.theme"); if(t)document.documentElement.setAttribute("data-theme",t);}catch(e){}
$("theme").onclick=function(){var dark=document.documentElement.getAttribute("data-theme")==="dark"||(!document.documentElement.getAttribute("data-theme")&&matchMedia("(prefers-color-scheme: dark)").matches);var n=dark?"light":"dark";document.documentElement.setAttribute("data-theme",n);try{localStorage.setItem("myshelf.theme",n)}catch(e){}$("theme").textContent=dark?"Dark":"Light"};

// tabs
document.querySelectorAll(".tab").forEach(function(b){b.onclick=function(){
 document.querySelectorAll(".tab").forEach(function(x){x.setAttribute("aria-selected",x===b)});
 $("books").hidden=b.dataset.tab!=="books"; $("poems").hidden=b.dataset.tab!=="poems";}});
document.querySelectorAll("[data-close]").forEach(function(b){b.onclick=function(){$(b.dataset.close).close()}});

function bookCard(b){
 var f=(b.formats||[]).map(function(x){return '<span class="chip">'+esc(x)+'</span>'}).join("");
 return '<article class="card"><h3>'+esc(b.title)+'</h3><div class="by">'+esc(b.author||"Writer unknown")+'</div>'+
 '<div class="chips"><span class="chip '+(b.status==="read"?"read":"")+'">'+(b.status==="read"?"Read":"Want to read")+'</span>'+f+'</div>'+
 (b.status==="read"?hearts(b.love||0):"")+(b.quote?'<blockquote>'+esc(b.quote)+'</blockquote>':"")+
 '<div class="acts"><button class="btn ghost sm" data-eb="'+b.id+'">Edit</button><button class="btn ghost sm" data-db="'+b.id+'">Delete</button></div></article>'}

function renderBooks(){
 var q=$("bq").value.toLowerCase(), st=$("bstatus").value, fm=$("bfmt").value, v=$("bview").value;
 var L=S.books.filter(function(b){
  if(st&&b.status!==st)return false; if(fm&&(b.formats||[]).indexOf(fm)<0)return false;
  return !q||(b.title+" "+b.author+" "+b.quote).toLowerCase().indexOf(q)>=0});
 var out="";
 if(!S.books.length) out='<div class="empty">Your shelf is empty. Add the first book you have read or want to read.</div>';
 else if(!L.length) out='<div class="empty">No books match. Try a different search or filter.</div>';
 else if(v==="writer"){
  var g={}; L.forEach(function(b){var a=(b.author||"Writer unknown").trim();(g[a]=g[a]||[]).push(b)});
  Object.keys(g).sort(function(a,b){return a.localeCompare(b)}).forEach(function(a){out+='<div class="grp">'+esc(a)+' ('+g[a].length+')</div>'+g[a].map(bookCard).join("")});
 } else {
  L=L.slice().sort(function(a,b){return v==="love"?(b.love||0)-(a.love||0):b.added-a.added});
  out=L.map(bookCard).join("");
 }
 $("blist").innerHTML=out;
 var r=S.books.filter(function(b){return b.status==="read"}).length;
 $("count").textContent=r+" read, "+(S.books.length-r)+" to read, "+S.poems.length+" poems and quotes";
 var A={}; S.books.forEach(function(b){if(b.author)A[b.author]=1});
 $("authors").innerHTML=Object.keys(A).map(function(a){return '<option value="'+esc(a)+'">'}).join("");
}
function renderPoems(){
 var q=$("pq").value.toLowerCase(), k=$("pkind").value;
 var L=S.poems.filter(function(p){return (!k||p.kind===k)&&(!q||(p.title+" "+p.text+" "+p.writer).toLowerCase().indexOf(q)>=0)}).sort(function(a,b){return b.added-a.added});
 var out=!S.poems.length?'<div class="empty">No poems or quotes yet. Add one you want to remember.</div>':!L.length?'<div class="empty">Nothing matches your search.</div>':
 L.map(function(p){return '<article class="card">'+(p.title?'<p class="poem-t">'+esc(p.title)+'</p>':"")+'<div class="chips"><span class="chip">'+(p.kind==="quote"?"Quote":"Poem")+'</span></div><div class="poem">'+esc(p.text)+'</div>'+(p.writer?'<div class="writer">'+esc(p.writer)+'</div>':"")+
 '<div class="acts"><button class="btn ghost sm" data-ep="'+p.id+'">Edit</button><button class="btn ghost sm" data-dp="'+p.id+'">Delete</button></div></article>'}).join("");
 $("plist").innerHTML=out;
 var W={}; S.poems.forEach(function(p){if(p.writer)W[p.writer]=1});
 $("writers").innerHTML=Object.keys(W).map(function(a){return '<option value="'+esc(a)+'">'}).join("");
}
function renderAll(){renderBooks();renderPoems()}

// love picker
function drawLove(){var h="";for(var i=1;i<=5;i++)h+='<button type="button" class="pick '+(i<=love?"":"off")+'" data-l="'+i+'" aria-label="Love '+i+'">♥</button>';$("f-love").innerHTML=h}
$("f-love").onclick=function(e){var l=e.target.getAttribute("data-l");if(!l)return;l=+l;love=(love===l)?0:l;drawLove()};

// book dialog
function openBook(b){
 editB=b?b.id:null; $("bdt").textContent=b?"Edit book":"Add a book";
 $("f-title").value=b?b.title:""; $("f-author").value=b?b.author:""; $("f-status").value=b?b.status:"read"; $("f-quote").value=b?b.quote:"";
 document.querySelectorAll('input[name=fmt]').forEach(function(c){c.checked=!!b&&(b.formats||[]).indexOf(c.value)>=0});
 love=b?(b.love||0):0; drawLove(); $("bd").showModal(); $("f-title").focus()}
$("addbook").onclick=function(){openBook(null)};
$("savebook").onclick=function(){
 var title=$("f-title").value.trim(); if(!title){$("f-title").focus();$("f-title").style.borderColor="#d33";return}
 $("f-title").style.borderColor="";
 var o={title:title,author:$("f-author").value.trim(),status:$("f-status").value,quote:$("f-quote").value.trim(),love:love,
  formats:Array.prototype.filter.call(document.querySelectorAll('input[name=fmt]'),function(c){return c.checked}).map(function(c){return c.value})};
 if(editB){S.books=S.books.map(function(b){return b.id===editB?Object.assign({},b,o):b})}else{o.id=uid();o.added=Date.now();S.books.push(o)}
 save();renderAll();$("bd").close()};
$("blist").onclick=function(e){var t=e.target;
 if(t.dataset.eb)openBook(S.books.filter(function(b){return b.id===t.dataset.eb})[0]);
 if(t.dataset.db){if(t.dataset.arm===t.dataset.db){S.books=S.books.filter(function(b){return b.id!==t.dataset.db});save();renderAll()}else{t.dataset.arm=t.dataset.db;t.textContent="Tap again to delete"}}};

// poem dialog
function openPoem(p){
 editP=p?p.id:null; $("pdt").textContent=p?"Edit":"Add a poem or quote";
 $("p-kind").value=p?p.kind:"poem"; $("p-title").value=p?p.title:""; $("p-text").value=p?p.text:""; $("p-writer").value=p?p.writer:"";
 $("pd").showModal(); $("p-text").focus()}
$("addpoem").onclick=function(){openPoem(null)};
$("savepoem").onclick=function(){
 var text=$("p-text").value.trim(); if(!text){$("p-text").focus();$("p-text").style.borderColor="#d33";return}
 $("p-text").style.borderColor="";
 var o={kind:$("p-kind").value,title:$("p-title").value.trim(),text:text,writer:$("p-writer").value.trim()};
 if(editP){S.poems=S.poems.map(function(p){return p.id===editP?Object.assign({},p,o):p})}else{o.id=uid();o.added=Date.now();S.poems.push(o)}
 save();renderAll();$("pd").close()};
$("plist").onclick=function(e){var t=e.target;
 if(t.dataset.ep)openPoem(S.poems.filter(function(p){return p.id===t.dataset.ep})[0]);
 if(t.dataset.dp){if(t.dataset.arm===t.dataset.dp){S.poems=S.poems.filter(function(p){return p.id!==t.dataset.dp});save();renderAll()}else{t.dataset.arm=t.dataset.dp;t.textContent="Tap again to delete"}}};

["bq","bstatus","bfmt","bview"].forEach(function(i){$(i).oninput=renderBooks});
["pq","pkind"].forEach(function(i){$(i).oninput=renderPoems});
function msg(t){$("note").textContent=t}
$("export").onclick=function(){var b=new Blob([Shelf.store.exportJSON(S)],{type:"application/json"});var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="my-shelf-backup.json";document.body.appendChild(a);a.click();a.remove();msg("Backup file downloaded.")};
$("import").onclick=function(){$("ifile").click()};
$("ifile").onchange=function(){var f=this.files[0];if(!f)return;var r=new FileReader();r.onload=function(){var inc=Shelf.store.parse(r.result);if(!inc){msg("That file is not a My Shelf backup.");return}var n=Shelf.store.merge(S,inc);save();renderAll();msg(n+" items added from the backup.")};r.readAsText(f);this.value=""};
renderAll();
})();
