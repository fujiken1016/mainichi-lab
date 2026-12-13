/* J1712：記事の題名直下に「公開日・更新日・筆者」を並べる（手本＝ITmedia 公開／著者・日経 日時（更新日時）・東洋経済 公開日時）。
   JSON-LD の dateModified を読み、公開日より新しければ『12月13日更新』を足す。JS なしなら従来どおり『日付 ／ 筆者』のまま。
   題名の直後で同期実行するので表示のずれは出ない。 */
(function(){
  var m=document.querySelector('.prose .meta');if(!m||m.dataset.rm)return;
  var t=m.textContent.match(/^(\d{4})年(\d+)月(\d+)日\s*／\s*(.+)$/);if(!t)return;
  var mod=null;
  var ld=document.querySelectorAll('script[type="application/ld+json"]');
  for(var i=0;i<ld.length;i++){var x=ld[i].textContent.match(/"dateModified"\s*:\s*"(\d{4})-(\d\d)-(\d\d)/);if(x){mod=x;break;}}
  if(!mod)return;
  var p=new Date(+t[1],+t[2]-1,+t[3]),u=new Date(+mod[1],+mod[2]-1,+mod[3]);
  if(!(u>p))return;
  var ud=(+mod[1]===+t[1]?'':mod[1]+'年')+(+mod[2])+'月'+(+mod[3])+'日';
  m.dataset.rm='1';
  m.innerHTML='';
  [t[1]+'年'+(+t[2])+'月'+(+t[3])+'日公開',ud+'更新',t[4]].forEach(function(s,k){
    if(k)m.appendChild(document.createTextNode(' ／ '));
    var e=document.createElement('span');e.textContent=s;m.appendChild(e);
  });
})();
