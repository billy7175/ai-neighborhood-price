const SEOUL = ["관악구","노원구","신림","봉천","마포구","서초구","송파구","성동구","양천구","강서구","금천구","구로구","공덕","은평구","가양3동","도봉구","강남구","왕십리"];
let rows = [], filter = "all", query = "";

function delta(r){
  if(r.previous_rank == null) return {cls:"same", text:"NEW"};
  const d = r.previous_rank - r.rank;
  if(d > 0) return {cls:"up", text:`▲ ${d}`};
  if(d < 0) return {cls:"down", text:`▼ ${-d}`};
  return {cls:"same", text:"— 유지"};
}
function priceLink(name){
  return `https://algosallae.com/?q=${encodeURIComponent(name)}`;
}
function render(){
  const list = document.getElementById("list");
  const max = Math.max(...rows.map(r => r.score), 1);
  const shown = rows.filter(r => {
    if(query && !r.name.includes(query)) return false;
    if(filter === "up") return r.previous_rank != null && r.previous_rank > r.rank;
    if(filter === "down") return r.previous_rank != null && r.previous_rank < r.rank;
    if(filter === "seoul") return SEOUL.includes(r.name);
    return true;
  });
  document.getElementById("empty").hidden = shown.length > 0;
  list.innerHTML = shown.map(r => {
    const d = delta(r);
    return `<article class="card${r.rank <= 3 ? " top" : ""}">
      <div class="rank">${r.rank}<small>위</small></div>
      <div>
        <p class="name">${r.name}<span class="delta ${d.cls}">${d.text}</span></p>
        <p class="prev">지난주 ${r.previous_rank ?? "-"}위</p>
        <div class="bar" role="img" aria-label="추천 점수 ${r.score.toFixed(1)}점"><i style="width:${(r.score/max*100).toFixed(1)}%"></i></div>
        <p class="score">AI 추천 점수 ${r.score.toFixed(1)}</p>
      </div>
      <a class="price-btn" href="${priceLink(r.name)}" target="_blank" rel="noopener">${r.name} 실거래가 보기 →</a>
    </article>`;
  }).join("");
}
function insights(){
  const top = rows[0];
  const riser = [...rows].sort((a,b)=>(b.previous_rank-b.rank)-(a.previous_rank-a.rank))[0];
  const faller = [...rows].sort((a,b)=>(a.previous_rank-a.rank)-(b.previous_rank-b.rank))[0];
  const seoulCount = rows.filter(r=>SEOUL.includes(r.name)).length;
  document.getElementById("insights").innerHTML = `
    <div class="insight"><p class="label">AI 추천 1위</p><p class="big">${top.name}</p><p class="desc">점수 ${top.score.toFixed(1)} · 지난주 ${top.previous_rank}위에서 상승</p></div>
    <div class="insight"><p class="label">가장 크게 오른 동네</p><p class="big">${riser.name} ▲${riser.previous_rank-riser.rank}</p><p class="desc">${riser.previous_rank}위 → ${riser.rank}위</p></div>
    <div class="insight"><p class="label">가장 크게 내린 동네</p><p class="big">${faller.name} ▼${faller.rank-faller.previous_rank}</p><p class="desc">${faller.previous_rank}위 → ${faller.rank}위</p></div>
    <div class="insight"><p class="label">TOP 30 중 서울</p><p class="big">${seoulCount}곳</p><p class="desc">나머지는 세종·양평·판교 등 수도권과 지방</p></div>`;
}
fetch("data/rankings.json").then(r=>r.json()).then(data=>{
  rows = data.rankings;
  document.getElementById("week").textContent = `측정 주간 ${data.week_start} · 전체 ${data.total}곳 중 TOP ${rows.length}`;
  insights(); render();
}).catch(()=>{
  document.getElementById("list").innerHTML = "<p class='empty'>데이터를 불러오지 못했어요. 로컬 서버로 열어 주세요 (README 참고).</p>";
});
document.getElementById("search").addEventListener("input", e=>{ query = e.target.value.trim(); render(); });
document.querySelectorAll(".filters button").forEach(b=>b.addEventListener("click",()=>{
  document.querySelectorAll(".filters button").forEach(x=>x.classList.remove("active"));
  b.classList.add("active"); filter = b.dataset.filter; render();
}));
