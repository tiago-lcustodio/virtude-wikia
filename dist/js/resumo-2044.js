/* The public portal uses the same consolidated canonical summary as the archive.
   Keep the original summary as an offline fallback, with the editorial correction. */
window.VIRTUDE_EXTEND_SUMMARY();
(()=>{
 const d=window.VIRTUDE_CONTEMPORANEA;
 const s=d.seasons.find(s=>s.year===2036);
 if(s&&s.champion==='Imperial Endor')s.champion='Novotining';
 d.ranking=d.clubs.map(c=>c.key).filter(k=>d.seasons.some(s=>s.champion===k)).sort((a,b)=>d.seasons.filter(s=>s.champion===b).length-d.seasons.filter(s=>s.champion===a).length);
})();

(()=>{const d=window.VIRTUDE_CONTEMPORANEA;const rows=[["Brilhante","Valada City",2,1],["Atlântico","Ariba",1,0],["356 Milles FC","Novotining",2,1],["Novotining","Brilhante",2,2,5,4],["Leopoldina FC","Salvador",1,0],["Valada City","356 Milles FC",3,2],["Xeo Taoju FC","Atlântico",2,0],["Ariba","Leopoldina FC",2,1],["Nobilith FC","Xeo Taoju FC",1,1,4,3],["356 Milles FC","Brilhante",2,1]];for(const [i,[champion,runner,a,b,pa,pb]] of rows.entries())if(!d.seasons.some(s=>s.year===2045+i))d.seasons.push({year:2045+i,champion,runner,final:{score:[a,b],extraTime:!!pa,penalties:pa?[pa,pb]:null,regulation:[a,b]}});d.present=2054;})();