/* The public portal uses the same consolidated canonical summary as the archive.
   Keep the original summary as an offline fallback, with the editorial correction. */
window.VIRTUDE_EXTEND_SUMMARY();
(()=>{
 const d=window.VIRTUDE_CONTEMPORANEA;
 const s=d.seasons.find(s=>s.year===2036);
 if(s&&s.champion==='Imperial Endor')s.champion='Novotining';
 d.ranking=d.clubs.map(c=>c.key).filter(k=>d.seasons.some(s=>s.champion===k)).sort((a,b)=>d.seasons.filter(s=>s.champion===b).length-d.seasons.filter(s=>s.champion===a).length);
})();
