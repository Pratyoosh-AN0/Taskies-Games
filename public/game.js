var ox=Object.create;var Fu=Object.defineProperty;var lx=Object.getOwnPropertyDescriptor;var cx=Object.getOwnPropertyNames;var hx=Object.getPrototypeOf,ux=Object.prototype.hasOwnProperty;var dx=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},Rp=(n,t)=>{for(var e in t)Fu(n,e,{get:t[e],enumerable:!0})},fx=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of cx(t))!ux.call(n,s)&&s!==e&&Fu(n,s,{get:()=>t[s],enumerable:!(i=lx(t,s))||i.enumerable});return n};var px=(n,t,e)=>(e=n!=null?ox(hx(n)):{},fx(t||!n||!n.__esModule?Fu(e,"default",{value:n,enumerable:!0}):e,n));var F0=dx((N0,U0)=>{var D0=(function(){var n=function(v,S){var M=236,w=17,b=v,_=e[S],y=null,T=0,R=null,P=[],F={},U=function(W,$){T=b*4+17,y=(function(V){for(var X=new Array(V),ot=0;ot<V;ot+=1){X[ot]=new Array(V);for(var At=0;At<V;At+=1)X[ot][At]=null}return X})(T),O(0,0),O(T-7,0),O(0,T-7),j(),rt(),st(W,$),b>=7&&ct(W),R==null&&(R=zt(b,_,P)),ut(R,$)},O=function(W,$){for(var V=-1;V<=7;V+=1)if(!(W+V<=-1||T<=W+V))for(var X=-1;X<=7;X+=1)$+X<=-1||T<=$+X||(0<=V&&V<=6&&(X==0||X==6)||0<=X&&X<=6&&(V==0||V==6)||2<=V&&V<=4&&2<=X&&X<=4?y[W+V][$+X]=!0:y[W+V][$+X]=!1)},G=function(){for(var W=0,$=0,V=0;V<8;V+=1){U(!0,V);var X=s.getLostPoint(F);(V==0||W>X)&&(W=X,$=V)}return $},rt=function(){for(var W=8;W<T-8;W+=1)y[W][6]==null&&(y[W][6]=W%2==0);for(var $=8;$<T-8;$+=1)y[6][$]==null&&(y[6][$]=$%2==0)},j=function(){for(var W=s.getPatternPosition(b),$=0;$<W.length;$+=1)for(var V=0;V<W.length;V+=1){var X=W[$],ot=W[V];if(y[X][ot]==null)for(var At=-2;At<=2;At+=1)for(var St=-2;St<=2;St+=1)At==-2||At==2||St==-2||St==2||At==0&&St==0?y[X+At][ot+St]=!0:y[X+At][ot+St]=!1}},ct=function(W){for(var $=s.getBCHTypeNumber(b),V=0;V<18;V+=1){var X=!W&&($>>V&1)==1;y[Math.floor(V/3)][V%3+T-8-3]=X}for(var V=0;V<18;V+=1){var X=!W&&($>>V&1)==1;y[V%3+T-8-3][Math.floor(V/3)]=X}},st=function(W,$){for(var V=_<<3|$,X=s.getBCHTypeInfo(V),ot=0;ot<15;ot+=1){var At=!W&&(X>>ot&1)==1;ot<6?y[ot][8]=At:ot<8?y[ot+1][8]=At:y[T-15+ot][8]=At}for(var ot=0;ot<15;ot+=1){var At=!W&&(X>>ot&1)==1;ot<8?y[8][T-ot-1]=At:ot<9?y[8][15-ot-1+1]=At:y[8][15-ot-1]=At}y[T-8][8]=!W},ut=function(W,$){for(var V=-1,X=T-1,ot=7,At=0,St=s.getMaskFunction($),It=T-1;It>0;It-=2)for(It==6&&(It-=1);;){for(var ne=0;ne<2;ne+=1)if(y[X][It-ne]==null){var Qt=!1;At<W.length&&(Qt=(W[At]>>>ot&1)==1);var Ht=St(X,It-ne);Ht&&(Qt=!Qt),y[X][It-ne]=Qt,ot-=1,ot==-1&&(At+=1,ot=7)}if(X+=V,X<0||T<=X){X-=V,V=-V;break}}},Tt=function(W,$){for(var V=0,X=0,ot=0,At=new Array($.length),St=new Array($.length),It=0;It<$.length;It+=1){var ne=$[It].dataCount,Qt=$[It].totalCount-ne;X=Math.max(X,ne),ot=Math.max(ot,Qt),At[It]=new Array(ne);for(var Ht=0;Ht<At[It].length;Ht+=1)At[It][Ht]=255&W.getBuffer()[Ht+V];V+=ne;var he=s.getErrorCorrectPolynomial(Qt),Ee=a(At[It],he.getLength()-1),Te=Ee.mod(he);St[It]=new Array(he.getLength()-1);for(var Ht=0;Ht<St[It].length;Ht+=1){var Re=Ht+Te.getLength()-St[It].length;St[It][Ht]=Re>=0?Te.getAt(Re):0}}for(var Ge=0,Ht=0;Ht<$.length;Ht+=1)Ge+=$[Ht].totalCount;for(var tn=new Array(Ge),ke=0,Ht=0;Ht<X;Ht+=1)for(var It=0;It<$.length;It+=1)Ht<At[It].length&&(tn[ke]=At[It][Ht],ke+=1);for(var Ht=0;Ht<ot;Ht+=1)for(var It=0;It<$.length;It+=1)Ht<St[It].length&&(tn[ke]=St[It][Ht],ke+=1);return tn},zt=function(W,$,V){for(var X=o.getRSBlocks(W,$),ot=l(),At=0;At<V.length;At+=1){var St=V[At];ot.put(St.getMode(),4),ot.put(St.getLength(),s.getLengthInBits(St.getMode(),W)),St.write(ot)}for(var It=0,At=0;At<X.length;At+=1)It+=X[At].dataCount;if(ot.getLengthInBits()>It*8)throw"code length overflow. ("+ot.getLengthInBits()+">"+It*8+")";for(ot.getLengthInBits()+4<=It*8&&ot.put(0,4);ot.getLengthInBits()%8!=0;)ot.putBit(!1);for(;!(ot.getLengthInBits()>=It*8||(ot.put(M,8),ot.getLengthInBits()>=It*8));)ot.put(w,8);return Tt(ot,X)};F.addData=function(W,$){$=$||"Byte";var V=null;switch($){case"Numeric":V=c(W);break;case"Alphanumeric":V=u(W);break;case"Byte":V=d(W);break;case"Kanji":V=h(W);break;default:throw"mode:"+$}P.push(V),R=null},F.isDark=function(W,$){if(W<0||T<=W||$<0||T<=$)throw W+","+$;return y[W][$]},F.getModuleCount=function(){return T},F.make=function(){if(b<1){for(var W=1;W<40;W++){for(var $=o.getRSBlocks(W,_),V=l(),X=0;X<P.length;X++){var ot=P[X];V.put(ot.getMode(),4),V.put(ot.getLength(),s.getLengthInBits(ot.getMode(),W)),ot.write(V)}for(var At=0,X=0;X<$.length;X++)At+=$[X].dataCount;if(V.getLengthInBits()<=At*8)break}b=W}U(!1,G())},F.createTableTag=function(W,$){W=W||2,$=typeof $>"u"?W*4:$;var V="";V+='<table style="',V+=" border-width: 0px; border-style: none;",V+=" border-collapse: collapse;",V+=" padding: 0px; margin: "+$+"px;",V+='">',V+="<tbody>";for(var X=0;X<F.getModuleCount();X+=1){V+="<tr>";for(var ot=0;ot<F.getModuleCount();ot+=1)V+='<td style="',V+=" border-width: 0px; border-style: none;",V+=" border-collapse: collapse;",V+=" padding: 0px; margin: 0px;",V+=" width: "+W+"px;",V+=" height: "+W+"px;",V+=" background-color: ",V+=F.isDark(X,ot)?"#000000":"#ffffff",V+=";",V+='"/>';V+="</tr>"}return V+="</tbody>",V+="</table>",V},F.createSvgTag=function(W,$,V,X){var ot={};typeof arguments[0]=="object"&&(ot=arguments[0],W=ot.cellSize,$=ot.margin,V=ot.alt,X=ot.title),W=W||2,$=typeof $>"u"?W*4:$,V=typeof V=="string"?{text:V}:V||{},V.text=V.text||null,V.id=V.text?V.id||"qrcode-description":null,X=typeof X=="string"?{text:X}:X||{},X.text=X.text||null,X.id=X.text?X.id||"qrcode-title":null;var At=F.getModuleCount()*W+$*2,St,It,ne,Qt,Ht="",he;for(he="l"+W+",0 0,"+W+" -"+W+",0 0,-"+W+"z ",Ht+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',Ht+=ot.scalable?"":' width="'+At+'px" height="'+At+'px"',Ht+=' viewBox="0 0 '+At+" "+At+'" ',Ht+=' preserveAspectRatio="xMinYMin meet"',Ht+=X.text||V.text?' role="img" aria-labelledby="'+ie([X.id,V.id].join(" ").trim())+'"':"",Ht+=">",Ht+=X.text?'<title id="'+ie(X.id)+'">'+ie(X.text)+"</title>":"",Ht+=V.text?'<description id="'+ie(V.id)+'">'+ie(V.text)+"</description>":"",Ht+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',Ht+='<path d="',ne=0;ne<F.getModuleCount();ne+=1)for(Qt=ne*W+$,St=0;St<F.getModuleCount();St+=1)F.isDark(ne,St)&&(It=St*W+$,Ht+="M"+It+","+Qt+he);return Ht+='" stroke="transparent" fill="black"/>',Ht+="</svg>",Ht},F.createDataURL=function(W,$){W=W||2,$=typeof $>"u"?W*4:$;var V=F.getModuleCount()*W+$*2,X=$,ot=V-$;return p(V,V,function(At,St){if(X<=At&&At<ot&&X<=St&&St<ot){var It=Math.floor((At-X)/W),ne=Math.floor((St-X)/W);return F.isDark(ne,It)?0:1}else return 1})},F.createImgTag=function(W,$,V){W=W||2,$=typeof $>"u"?W*4:$;var X=F.getModuleCount()*W+$*2,ot="";return ot+="<img",ot+=' src="',ot+=F.createDataURL(W,$),ot+='"',ot+=' width="',ot+=X,ot+='"',ot+=' height="',ot+=X,ot+='"',V&&(ot+=' alt="',ot+=ie(V),ot+='"'),ot+="/>",ot};var ie=function(W){for(var $="",V=0;V<W.length;V+=1){var X=W.charAt(V);switch(X){case"<":$+="&lt;";break;case">":$+="&gt;";break;case"&":$+="&amp;";break;case'"':$+="&quot;";break;default:$+=X;break}}return $},dt=function(W){var $=1;W=typeof W>"u"?$*2:W;var V=F.getModuleCount()*$+W*2,X=W,ot=V-W,At,St,It,ne,Qt,Ht={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},he={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},Ee="";for(At=0;At<V;At+=2){for(It=Math.floor((At-X)/$),ne=Math.floor((At+1-X)/$),St=0;St<V;St+=1)Qt="\u2588",X<=St&&St<ot&&X<=At&&At<ot&&F.isDark(It,Math.floor((St-X)/$))&&(Qt=" "),X<=St&&St<ot&&X<=At+1&&At+1<ot&&F.isDark(ne,Math.floor((St-X)/$))?Qt+=" ":Qt+="\u2588",Ee+=W<1&&At+1>=ot?he[Qt]:Ht[Qt];Ee+=`
`}return V%2&&W>0?Ee.substring(0,Ee.length-V-1)+Array(V+1).join("\u2580"):Ee.substring(0,Ee.length-1)};return F.createASCII=function(W,$){if(W=W||1,W<2)return dt($);W-=1,$=typeof $>"u"?W*2:$;var V=F.getModuleCount()*W+$*2,X=$,ot=V-$,At,St,It,ne,Qt=Array(W+1).join("\u2588\u2588"),Ht=Array(W+1).join("  "),he="",Ee="";for(At=0;At<V;At+=1){for(It=Math.floor((At-X)/W),Ee="",St=0;St<V;St+=1)ne=1,X<=St&&St<ot&&X<=At&&At<ot&&F.isDark(It,Math.floor((St-X)/W))&&(ne=0),Ee+=ne?Qt:Ht;for(It=0;It<W;It+=1)he+=Ee+`
`}return he.substring(0,he.length-1)},F.renderTo2dContext=function(W,$){$=$||2;for(var V=F.getModuleCount(),X=0;X<V;X++)for(var ot=0;ot<V;ot++)W.fillStyle=F.isDark(X,ot)?"black":"white",W.fillRect(X*$,ot*$,$,$)},F};n.stringToBytesFuncs={default:function(v){for(var S=[],M=0;M<v.length;M+=1){var w=v.charCodeAt(M);S.push(w&255)}return S}},n.stringToBytes=n.stringToBytesFuncs.default,n.createStringToBytes=function(v,S){var M=(function(){for(var b=g(v),_=function(){var rt=b.read();if(rt==-1)throw"eof";return rt},y=0,T={};;){var R=b.read();if(R==-1)break;var P=_(),F=_(),U=_(),O=String.fromCharCode(R<<8|P),G=F<<8|U;T[O]=G,y+=1}if(y!=S)throw y+" != "+S;return T})(),w=63;return function(b){for(var _=[],y=0;y<b.length;y+=1){var T=b.charCodeAt(y);if(T<128)_.push(T);else{var R=M[b.charAt(y)];typeof R=="number"?(R&255)==R?_.push(R):(_.push(R>>>8),_.push(R&255)):_.push(w)}}return _}};var t={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},e={L:1,M:0,Q:3,H:2},i={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},s=(function(){var v=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],S=1335,M=7973,w=21522,b={},_=function(y){for(var T=0;y!=0;)T+=1,y>>>=1;return T};return b.getBCHTypeInfo=function(y){for(var T=y<<10;_(T)-_(S)>=0;)T^=S<<_(T)-_(S);return(y<<10|T)^w},b.getBCHTypeNumber=function(y){for(var T=y<<12;_(T)-_(M)>=0;)T^=M<<_(T)-_(M);return y<<12|T},b.getPatternPosition=function(y){return v[y-1]},b.getMaskFunction=function(y){switch(y){case i.PATTERN000:return function(T,R){return(T+R)%2==0};case i.PATTERN001:return function(T,R){return T%2==0};case i.PATTERN010:return function(T,R){return R%3==0};case i.PATTERN011:return function(T,R){return(T+R)%3==0};case i.PATTERN100:return function(T,R){return(Math.floor(T/2)+Math.floor(R/3))%2==0};case i.PATTERN101:return function(T,R){return T*R%2+T*R%3==0};case i.PATTERN110:return function(T,R){return(T*R%2+T*R%3)%2==0};case i.PATTERN111:return function(T,R){return(T*R%3+(T+R)%2)%2==0};default:throw"bad maskPattern:"+y}},b.getErrorCorrectPolynomial=function(y){for(var T=a([1],0),R=0;R<y;R+=1)T=T.multiply(a([1,r.gexp(R)],0));return T},b.getLengthInBits=function(y,T){if(1<=T&&T<10)switch(y){case t.MODE_NUMBER:return 10;case t.MODE_ALPHA_NUM:return 9;case t.MODE_8BIT_BYTE:return 8;case t.MODE_KANJI:return 8;default:throw"mode:"+y}else if(T<27)switch(y){case t.MODE_NUMBER:return 12;case t.MODE_ALPHA_NUM:return 11;case t.MODE_8BIT_BYTE:return 16;case t.MODE_KANJI:return 10;default:throw"mode:"+y}else if(T<41)switch(y){case t.MODE_NUMBER:return 14;case t.MODE_ALPHA_NUM:return 13;case t.MODE_8BIT_BYTE:return 16;case t.MODE_KANJI:return 12;default:throw"mode:"+y}else throw"type:"+T},b.getLostPoint=function(y){for(var T=y.getModuleCount(),R=0,P=0;P<T;P+=1)for(var F=0;F<T;F+=1){for(var U=0,O=y.isDark(P,F),G=-1;G<=1;G+=1)if(!(P+G<0||T<=P+G))for(var rt=-1;rt<=1;rt+=1)F+rt<0||T<=F+rt||G==0&&rt==0||O==y.isDark(P+G,F+rt)&&(U+=1);U>5&&(R+=3+U-5)}for(var P=0;P<T-1;P+=1)for(var F=0;F<T-1;F+=1){var j=0;y.isDark(P,F)&&(j+=1),y.isDark(P+1,F)&&(j+=1),y.isDark(P,F+1)&&(j+=1),y.isDark(P+1,F+1)&&(j+=1),(j==0||j==4)&&(R+=3)}for(var P=0;P<T;P+=1)for(var F=0;F<T-6;F+=1)y.isDark(P,F)&&!y.isDark(P,F+1)&&y.isDark(P,F+2)&&y.isDark(P,F+3)&&y.isDark(P,F+4)&&!y.isDark(P,F+5)&&y.isDark(P,F+6)&&(R+=40);for(var F=0;F<T;F+=1)for(var P=0;P<T-6;P+=1)y.isDark(P,F)&&!y.isDark(P+1,F)&&y.isDark(P+2,F)&&y.isDark(P+3,F)&&y.isDark(P+4,F)&&!y.isDark(P+5,F)&&y.isDark(P+6,F)&&(R+=40);for(var ct=0,F=0;F<T;F+=1)for(var P=0;P<T;P+=1)y.isDark(P,F)&&(ct+=1);var st=Math.abs(100*ct/T/T-50)/5;return R+=st*10,R},b})(),r=(function(){for(var v=new Array(256),S=new Array(256),M=0;M<8;M+=1)v[M]=1<<M;for(var M=8;M<256;M+=1)v[M]=v[M-4]^v[M-5]^v[M-6]^v[M-8];for(var M=0;M<255;M+=1)S[v[M]]=M;var w={};return w.glog=function(b){if(b<1)throw"glog("+b+")";return S[b]},w.gexp=function(b){for(;b<0;)b+=255;for(;b>=256;)b-=255;return v[b]},w})();function a(v,S){if(typeof v.length>"u")throw v.length+"/"+S;var M=(function(){for(var b=0;b<v.length&&v[b]==0;)b+=1;for(var _=new Array(v.length-b+S),y=0;y<v.length-b;y+=1)_[y]=v[y+b];return _})(),w={};return w.getAt=function(b){return M[b]},w.getLength=function(){return M.length},w.multiply=function(b){for(var _=new Array(w.getLength()+b.getLength()-1),y=0;y<w.getLength();y+=1)for(var T=0;T<b.getLength();T+=1)_[y+T]^=r.gexp(r.glog(w.getAt(y))+r.glog(b.getAt(T)));return a(_,0)},w.mod=function(b){if(w.getLength()-b.getLength()<0)return w;for(var _=r.glog(w.getAt(0))-r.glog(b.getAt(0)),y=new Array(w.getLength()),T=0;T<w.getLength();T+=1)y[T]=w.getAt(T);for(var T=0;T<b.getLength();T+=1)y[T]^=r.gexp(r.glog(b.getAt(T))+_);return a(y,0).mod(b)},w}var o=(function(){var v=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],S=function(b,_){var y={};return y.totalCount=b,y.dataCount=_,y},M={},w=function(b,_){switch(_){case e.L:return v[(b-1)*4+0];case e.M:return v[(b-1)*4+1];case e.Q:return v[(b-1)*4+2];case e.H:return v[(b-1)*4+3];default:return}};return M.getRSBlocks=function(b,_){var y=w(b,_);if(typeof y>"u")throw"bad rs block @ typeNumber:"+b+"/errorCorrectionLevel:"+_;for(var T=y.length/3,R=[],P=0;P<T;P+=1)for(var F=y[P*3+0],U=y[P*3+1],O=y[P*3+2],G=0;G<F;G+=1)R.push(S(U,O));return R},M})(),l=function(){var v=[],S=0,M={};return M.getBuffer=function(){return v},M.getAt=function(w){var b=Math.floor(w/8);return(v[b]>>>7-w%8&1)==1},M.put=function(w,b){for(var _=0;_<b;_+=1)M.putBit((w>>>b-_-1&1)==1)},M.getLengthInBits=function(){return S},M.putBit=function(w){var b=Math.floor(S/8);v.length<=b&&v.push(0),w&&(v[b]|=128>>>S%8),S+=1},M},c=function(v){var S=t.MODE_NUMBER,M=v,w={};w.getMode=function(){return S},w.getLength=function(y){return M.length},w.write=function(y){for(var T=M,R=0;R+2<T.length;)y.put(b(T.substring(R,R+3)),10),R+=3;R<T.length&&(T.length-R==1?y.put(b(T.substring(R,R+1)),4):T.length-R==2&&y.put(b(T.substring(R,R+2)),7))};var b=function(y){for(var T=0,R=0;R<y.length;R+=1)T=T*10+_(y.charAt(R));return T},_=function(y){if("0"<=y&&y<="9")return y.charCodeAt(0)-48;throw"illegal char :"+y};return w},u=function(v){var S=t.MODE_ALPHA_NUM,M=v,w={};w.getMode=function(){return S},w.getLength=function(_){return M.length},w.write=function(_){for(var y=M,T=0;T+1<y.length;)_.put(b(y.charAt(T))*45+b(y.charAt(T+1)),11),T+=2;T<y.length&&_.put(b(y.charAt(T)),6)};var b=function(_){if("0"<=_&&_<="9")return _.charCodeAt(0)-48;if("A"<=_&&_<="Z")return _.charCodeAt(0)-65+10;switch(_){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+_}};return w},d=function(v){var S=t.MODE_8BIT_BYTE,M=v,w=n.stringToBytes(v),b={};return b.getMode=function(){return S},b.getLength=function(_){return w.length},b.write=function(_){for(var y=0;y<w.length;y+=1)_.put(w[y],8)},b},h=function(v){var S=t.MODE_KANJI,M=v,w=n.stringToBytesFuncs.SJIS;if(!w)throw"sjis not supported.";(function(y,T){var R=w(y);if(R.length!=2||(R[0]<<8|R[1])!=T)throw"sjis not supported."})("\u53CB",38726);var b=w(v),_={};return _.getMode=function(){return S},_.getLength=function(y){return~~(b.length/2)},_.write=function(y){for(var T=b,R=0;R+1<T.length;){var P=(255&T[R])<<8|255&T[R+1];if(33088<=P&&P<=40956)P-=33088;else if(57408<=P&&P<=60351)P-=49472;else throw"illegal char at "+(R+1)+"/"+P;P=(P>>>8&255)*192+(P&255),y.put(P,13),R+=2}if(R<T.length)throw"illegal char at "+(R+1)},_},f=function(){var v=[],S={};return S.writeByte=function(M){v.push(M&255)},S.writeShort=function(M){S.writeByte(M),S.writeByte(M>>>8)},S.writeBytes=function(M,w,b){w=w||0,b=b||M.length;for(var _=0;_<b;_+=1)S.writeByte(M[_+w])},S.writeString=function(M){for(var w=0;w<M.length;w+=1)S.writeByte(M.charCodeAt(w))},S.toByteArray=function(){return v},S.toString=function(){var M="";M+="[";for(var w=0;w<v.length;w+=1)w>0&&(M+=","),M+=v[w];return M+="]",M},S},m=function(){var v=0,S=0,M=0,w="",b={},_=function(T){w+=String.fromCharCode(y(T&63))},y=function(T){if(!(T<0)){if(T<26)return 65+T;if(T<52)return 97+(T-26);if(T<62)return 48+(T-52);if(T==62)return 43;if(T==63)return 47}throw"n:"+T};return b.writeByte=function(T){for(v=v<<8|T&255,S+=8,M+=1;S>=6;)_(v>>>S-6),S-=6},b.flush=function(){if(S>0&&(_(v<<6-S),v=0,S=0),M%3!=0)for(var T=3-M%3,R=0;R<T;R+=1)w+="="},b.toString=function(){return w},b},g=function(v){var S=v,M=0,w=0,b=0,_={};_.read=function(){for(;b<8;){if(M>=S.length){if(b==0)return-1;throw"unexpected end of file./"+b}var T=S.charAt(M);if(M+=1,T=="=")return b=0,-1;if(T.match(/^\s$/))continue;w=w<<6|y(T.charCodeAt(0)),b+=6}var R=w>>>b-8&255;return b-=8,R};var y=function(T){if(65<=T&&T<=90)return T-65;if(97<=T&&T<=122)return T-97+26;if(48<=T&&T<=57)return T-48+52;if(T==43)return 62;if(T==47)return 63;throw"c:"+T};return _},x=function(v,S){var M=v,w=S,b=new Array(v*S),_={};_.setPixel=function(P,F,U){b[F*M+P]=U},_.write=function(P){P.writeString("GIF87a"),P.writeShort(M),P.writeShort(w),P.writeByte(128),P.writeByte(0),P.writeByte(0),P.writeByte(0),P.writeByte(0),P.writeByte(0),P.writeByte(255),P.writeByte(255),P.writeByte(255),P.writeString(","),P.writeShort(0),P.writeShort(0),P.writeShort(M),P.writeShort(w),P.writeByte(0);var F=2,U=T(F);P.writeByte(F);for(var O=0;U.length-O>255;)P.writeByte(255),P.writeBytes(U,O,255),O+=255;P.writeByte(U.length-O),P.writeBytes(U,O,U.length-O),P.writeByte(0),P.writeString(";")};var y=function(P){var F=P,U=0,O=0,G={};return G.write=function(rt,j){if(rt>>>j)throw"length over";for(;U+j>=8;)F.writeByte(255&(rt<<U|O)),j-=8-U,rt>>>=8-U,O=0,U=0;O=rt<<U|O,U=U+j},G.flush=function(){U>0&&F.writeByte(O)},G},T=function(P){for(var F=1<<P,U=(1<<P)+1,O=P+1,G=R(),rt=0;rt<F;rt+=1)G.add(String.fromCharCode(rt));G.add(String.fromCharCode(F)),G.add(String.fromCharCode(U));var j=f(),ct=y(j);ct.write(F,O);var st=0,ut=String.fromCharCode(b[st]);for(st+=1;st<b.length;){var Tt=String.fromCharCode(b[st]);st+=1,G.contains(ut+Tt)?ut=ut+Tt:(ct.write(G.indexOf(ut),O),G.size()<4095&&(G.size()==1<<O&&(O+=1),G.add(ut+Tt)),ut=Tt)}return ct.write(G.indexOf(ut),O),ct.write(U,O),ct.flush(),j.toByteArray()},R=function(){var P={},F=0,U={};return U.add=function(O){if(U.contains(O))throw"dup key:"+O;P[O]=F,F+=1},U.size=function(){return F},U.indexOf=function(O){return P[O]},U.contains=function(O){return typeof P[O]<"u"},U};return _},p=function(v,S,M){for(var w=x(v,S),b=0;b<S;b+=1)for(var _=0;_<v;_+=1)w.setPixel(_,b,M(_,b));var y=f();w.write(y);for(var T=m(),R=y.toByteArray(),P=0;P<R.length;P+=1)T.writeByte(R[P]);return T.flush(),"data:image/gif;base64,"+T};return n})();(function(){D0.stringToBytesFuncs["UTF-8"]=function(n){function t(e){for(var i=[],s=0;s<e.length;s++){var r=e.charCodeAt(s);r<128?i.push(r):r<2048?i.push(192|r>>6,128|r&63):r<55296||r>=57344?i.push(224|r>>12,128|r>>6&63,128|r&63):(s++,r=65536+((r&1023)<<10|e.charCodeAt(s)&1023),i.push(240|r>>18,128|r>>12&63,128|r>>6&63,128|r&63))}return i}return t(n)}})();(function(n){typeof define=="function"&&define.amd?define([],n):typeof N0=="object"&&(U0.exports=n())})(function(){return D0})});var dm=0,xd=1,fm=2;var ar=1,pm=2,sa=3,ws=0,Sn=1,_n=2,or=0,ra=1,ji=2,vd=3,_d=4,mm=5;var lr=100,gm=101,xm=102,vm=103,_m=104,ym=200,Mm=201,bm=202,Sm=203,yd=204,Md=205,wm=206,Em=207,Tm=208,Am=209,Rm=210,Cm=211,Im=212,Pm=213,Lm=214,oc=0,lc=1,cc=2,Yr=3,hc=4,uc=5,dc=6,fc=7,To=0,Dm=1,Nm=2,Ui=0,bd=1,Sd=2,wd=3,Ao=4,Ed=5,Td=6,Ad=7;var Rd=300,Qi=301,Es=302,Ro=303,Co=304,$r=1e3,Ti=1001,pc=1002,Je=1003,Vc=1004;var Cd=1005;var Pn=1006,Um=1007;var cr=1008;var Bn=1009,Id=1010,Pd=1011,aa=1012,Wc=1013,$n=1014,Zn=1015,Dn=1016,Xc=1017,qc=1018,hr=1020,Ld=35902,Dd=35899,Nd=1021,Ud=1022,gi=1023,Ci=1026,Fi=1027,Yc=1028,$c=1029,Ts=1030,Zc=1031;var Jc=1033,Io=33776,Po=33777,Lo=33778,Do=33779,Kc=35840,jc=35841,Qc=35842,th=35843,eh=36196,nh=37492,ih=37496,sh=37488,rh=37489,No=37490,ah=37491,oh=37808,lh=37809,ch=37810,hh=37811,uh=37812,dh=37813,fh=37814,ph=37815,mh=37816,gh=37817,xh=37818,vh=37819,_h=37820,yh=37821,Mh=36492,bh=36494,Sh=36495,wh=36283,Eh=36284,Uo=36285,Th=36286;var ja=2300,mc=2301,rc=2302,cd=2303,hd=2400,ud=2401,dd=2402;var Fm=3200;var oa=0,Om=1,ts="",gn="srgb",Qa="srgb-linear",to="linear",Ue="srgb";var ac=7680;var Bm=519,km=512,zm=513,Hm=514,Fd=515,Gm=516,Vm=517,Od=518,Bd=519,kd=35044,As=35048;var zd="300 es",ii=2e3,Zr=2001;function mx(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var gx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(gx.Float16Array=Float16Array);function xx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function eo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wm(){let n=eo("canvas");return n.style.display="block",n}var Cp={},Jr=null;function no(...n){let t="THREE."+n.shift();Jr?Jr("log",t,...n):console.log(t,...n)}function Xm(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function fe(...n){n=Xm(n);let t="THREE."+n.shift();if(Jr)Jr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function de(...n){n=Xm(n);let t="THREE."+n.shift();if(Jr)Jr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ai(...n){let t=n.join(" ");t in Cp||(Cp[t]=!0,fe(...n))}function qm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Ym={[oc]:oc,[cc]:dc,[hc]:hc,[Yr]:uc,[lc]:lc,[dc]:cc,[fc]:fc,[uc]:Yr},Ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ou=Math.PI/180,gc=180/Math.PI;function ur(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function Ce(n,t,e){return Math.max(t,Math.min(e,n))}function vx(n,t){return(n%t+t)%t}function Bu(n,t,e){return(1-e)*n+e*t}function Ah(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Rh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $m(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Zm(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Xd=class Xd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Xd.prototype.isVector2=!0;var $t=Xd,Mn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],f=r[a+1],m=r[a+2],g=r[a+3];if(d!==g||l!==h||c!==f||u!==m){let x=l*h+c*f+u*m+d*g;x<0&&(h=-h,f=-f,m=-m,g=-g,x=-x);let p=1-o;if(x<.9995){let v=Math.acos(x),S=Math.sin(v);p=Math.sin(p*v)/S,o=Math.sin(o*v)/S,l=l*p+h*o,c=c*p+f*o,u=u*p+m*o,d=d*p+g*o}else{l=l*p+h*o,c=c*p+f*o,u=u*p+m*o,d=d*p+g*o;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],h=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+u*d+l*f-c*h,t[e+1]=l*m+u*h+c*d-o*f,t[e+2]=c*m+u*f+o*h-l*d,t[e+3]=u*m-o*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),h=l(i/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"YXZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"ZXY":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"ZYX":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"YZX":this._x=h*u*d+c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d-h*f*m;break;case"XZY":this._x=h*u*d-c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d+h*f*m;break;default:fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=i+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},qd=class qd{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ip.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ip.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ku.copy(this).projectOnVector(t),this.sub(ku)}reflect(t){return this.sub(ku.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qd.prototype.isVector3=!0;var z=qd,ku=new z,Ip=new Mn,Yd=class Yd{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],m=i[8],g=s[0],x=s[3],p=s[6],v=s[1],S=s[4],M=s[7],w=s[2],b=s[5],_=s[8];return r[0]=a*g+o*v+l*w,r[3]=a*x+o*S+l*b,r[6]=a*p+o*M+l*_,r[1]=c*g+u*v+d*w,r[4]=c*x+u*S+d*b,r[7]=c*p+u*M+d*_,r[2]=h*g+f*v+m*w,r[5]=h*x+f*S+m*b,r[8]=h*p+f*M+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,m=e*d+i*h+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=d*g,t[1]=(s*c-u*i)*g,t[2]=(o*i-s*a)*g,t[3]=h*g,t[4]=(u*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=f*g,t[7]=(i*l-c*e)*g,t[8]=(a*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zu.makeScale(t,e)),this}rotate(t){return Ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zu.makeRotation(-t)),this}translate(t,e){return Ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Yd.prototype.isMatrix3=!0;var ge=Yd,zu=new ge,Pp=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lp=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _x(){let n={enabled:!0,workingColorSpace:Qa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ue&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ue&&(s.r=qr(s.r),s.g=qr(s.g),s.b=qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ts?to:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Qa]:{primaries:t,whitePoint:i,transfer:to,toXYZ:Pp,fromXYZ:Lp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:t,whitePoint:i,transfer:Ue,toXYZ:Pp,fromXYZ:Lp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),n}var Ie=_x();function Zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function qr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Rr,xc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Rr===void 0&&(Rr=eo("canvas")),Rr.width=t.width,Rr.height=t.height;let s=Rr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Rr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=eo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Zi(e[i]/255)*255):e[i]=Zi(e[i]);return{data:e,width:t.width,height:t.height}}else return fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},yx=0,Kr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yx++}),this.uuid=ur(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Hu(s[a].image)):r.push(Hu(s[a]))}else r=Hu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Hu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(fe("Texture: Unable to serialize Texture."),{})}var Mx=0,Gu=new z,Ln=class n extends Ii{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ti,s=Ti,r=Pn,a=cr,o=gi,l=Bn,c=n.DEFAULT_ANISOTROPY,u=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=ur(),this.name="",this.source=new Kr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gu).x}get height(){return this.source.getSize(Gu).y}get depth(){return this.source.getSize(Gu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){fe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){fe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $r:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case pc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $r:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case pc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=Rd;Ln.DEFAULT_ANISOTROPY=1;var $d=class $d{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ce(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],m=l[9],g=l[2],x=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+g)<.1&&Math.abs(m+x)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(f+1)/2,w=(p+1)/2,b=(u+h)/4,_=(d+g)/4,y=(m+x)/4;return S>M&&S>w?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=b/i,r=_/i):M>w?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=b/s,r=y/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=_/r,s=y/r),this.set(i,s,r,e),this}let v=Math.sqrt((x-m)*(x-m)+(d-g)*(d-g)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(x-m)/v,this.y=(d-g)/v,this.z=(h-u)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this.w=Ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this.w=Ce(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$d.prototype.isVector4=!0;var Be=$d,vc=class extends Ii{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ln({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Kr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends vc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},io=class extends Ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _c=class extends Ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Gc=class Gc{constructor(t,e,i,s,r,a,o,l,c,u,d,h,f,m,g,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,d,h,f,m,g,x)}set(t,e,i,s,r,a,o,l,c,u,d,h,f,m,g,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Cr.setFromMatrixColumn(t,0).length(),r=1/Cr.setFromMatrixColumn(t,1).length(),a=1/Cr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,f=a*d,m=o*u,g=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=h-g*c,e[9]=-o*l,e[2]=g-h*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,m=c*u,g=c*d;e[0]=h+g*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=f*o-m,e[6]=g+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,m=c*u,g=c*d;e[0]=h-g*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*u,e[9]=g-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,f=a*d,m=o*u,g=o*d;e[0]=l*u,e[4]=m*c-f,e[8]=h*c+g,e[1]=l*d,e[5]=g*c+h,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,f=a*c,m=o*l,g=o*c;e[0]=l*u,e[4]=g-h*d,e[8]=m*d+f,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*d+m,e[10]=h-g*d}else if(t.order==="XZY"){let h=a*l,f=a*c,m=o*l,g=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+g,e[5]=a*u,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*u,e[10]=g*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bx,t,Sx)}lookAt(t,e,i){let s=this.elements;return Vn.subVectors(t,e),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),ps.crossVectors(i,Vn),ps.lengthSq()===0&&(Math.abs(i.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),ps.crossVectors(i,Vn)),ps.normalize(),Tl.crossVectors(Vn,ps),s[0]=ps.x,s[4]=Tl.x,s[8]=Vn.x,s[1]=ps.y,s[5]=Tl.y,s[9]=Vn.y,s[2]=ps.z,s[6]=Tl.z,s[10]=Vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],m=i[2],g=i[6],x=i[10],p=i[14],v=i[3],S=i[7],M=i[11],w=i[15],b=s[0],_=s[4],y=s[8],T=s[12],R=s[1],P=s[5],F=s[9],U=s[13],O=s[2],G=s[6],rt=s[10],j=s[14],ct=s[3],st=s[7],ut=s[11],Tt=s[15];return r[0]=a*b+o*R+l*O+c*ct,r[4]=a*_+o*P+l*G+c*st,r[8]=a*y+o*F+l*rt+c*ut,r[12]=a*T+o*U+l*j+c*Tt,r[1]=u*b+d*R+h*O+f*ct,r[5]=u*_+d*P+h*G+f*st,r[9]=u*y+d*F+h*rt+f*ut,r[13]=u*T+d*U+h*j+f*Tt,r[2]=m*b+g*R+x*O+p*ct,r[6]=m*_+g*P+x*G+p*st,r[10]=m*y+g*F+x*rt+p*ut,r[14]=m*T+g*U+x*j+p*Tt,r[3]=v*b+S*R+M*O+w*ct,r[7]=v*_+S*P+M*G+w*st,r[11]=v*y+S*F+M*rt+w*ut,r[15]=v*T+S*U+M*j+w*Tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],m=t[3],g=t[7],x=t[11],p=t[15],v=l*f-c*h,S=o*f-c*d,M=o*h-l*d,w=a*f-c*u,b=a*h-l*u,_=a*d-o*u;return e*(g*v-x*S+p*M)-i*(m*v-x*w+p*b)+s*(m*S-g*w+p*_)-r*(m*M-g*b+x*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],m=t[12],g=t[13],x=t[14],p=t[15],v=e*o-i*a,S=e*l-s*a,M=e*c-r*a,w=i*l-s*o,b=i*c-r*o,_=s*c-r*l,y=u*g-d*m,T=u*x-h*m,R=u*p-f*m,P=d*x-h*g,F=d*p-f*g,U=h*p-f*x,O=v*U-S*F+M*P+w*R-b*T+_*y;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/O;return t[0]=(o*U-l*F+c*P)*G,t[1]=(s*F-i*U-r*P)*G,t[2]=(g*_-x*b+p*w)*G,t[3]=(h*b-d*_-f*w)*G,t[4]=(l*R-a*U-c*T)*G,t[5]=(e*U-s*R+r*T)*G,t[6]=(x*M-m*_-p*S)*G,t[7]=(u*_-h*M+f*S)*G,t[8]=(a*F-o*R+c*y)*G,t[9]=(i*R-e*F-r*y)*G,t[10]=(m*b-g*M+p*v)*G,t[11]=(d*M-u*b-f*v)*G,t[12]=(o*T-a*P-l*y)*G,t[13]=(e*P-i*T+s*y)*G,t[14]=(g*S-m*w-x*v)*G,t[15]=(u*w-d*S+h*v)*G,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,m=r*d,g=a*u,x=a*d,p=o*d,v=l*c,S=l*u,M=l*d,w=i.x,b=i.y,_=i.z;return s[0]=(1-(g+p))*w,s[1]=(f+M)*w,s[2]=(m-S)*w,s[3]=0,s[4]=(f-M)*b,s[5]=(1-(h+p))*b,s[6]=(x+v)*b,s[7]=0,s[8]=(m+S)*_,s[9]=(x-v)*_,s[10]=(1-(h+g))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Cr.set(s[0],s[1],s[2]).length(),o=Cr.set(s[4],s[5],s[6]).length(),l=Cr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),hi.copy(this);let c=1/a,u=1/o,d=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=u,hi.elements[5]*=u,hi.elements[6]*=u,hi.elements[8]*=d,hi.elements[9]*=d,hi.elements[10]*=d,e.setFromRotationMatrix(hi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=ii,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(i-s),h=(e+t)/(e-t),f=(i+s)/(i-s),m,g;if(l)m=r/(a-r),g=a*r/(a-r);else if(o===ii)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Zr)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ii,l=!1){let c=this.elements,u=2/(e-t),d=2/(i-s),h=-(e+t)/(e-t),f=-(i+s)/(i-s),m,g;if(l)m=1/(a-r),g=a/(a-r);else if(o===ii)m=-2/(a-r),g=-(a+r)/(a-r);else if(o===Zr)m=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Gc.prototype.isMatrix4=!0;var ce=Gc,Cr=new z,hi=new ce,bx=new z(0,0,0),Sx=new z(1,1,1),ps=new z,Tl=new z,Vn=new z,Dp=new ce,Np=new Mn,Xn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ce(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Dp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Np.setFromEuler(this),this.setFromQuaternion(Np,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var so=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wx=0,Up=new z,Ir=new Mn,Wi=new ce,Al=new z,Ga=new z,Ex=new z,Tx=new Mn,Fp=new z(1,0,0),Op=new z(0,1,0),Bp=new z(0,0,1),kp={type:"added"},Ax={type:"removed"},Pr={type:"childadded",child:null},Vu={type:"childremoved",child:null},Wu=!0,Xu=!0,bn=class n extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wx++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new Xn,i=new Mn,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new ge}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=Wu,this.matrixWorldAutoUpdate=Xu,this.matrixWorldNeedsUpdate=!1,this.layers=new so,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ir.setFromAxisAngle(t,e),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(t,e){return Ir.setFromAxisAngle(t,e),this.quaternion.premultiply(Ir),this}rotateX(t){return this.rotateOnAxis(Fp,t)}rotateY(t){return this.rotateOnAxis(Op,t)}rotateZ(t){return this.rotateOnAxis(Bp,t)}translateOnAxis(t,e){return Up.copy(t).applyQuaternion(this.quaternion),this.position.add(Up.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fp,t)}translateY(t){return this.translateOnAxis(Op,t)}translateZ(t){return this.translateOnAxis(Bp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Al.copy(t):Al.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(Ga,Al,this.up):Wi.lookAt(Al,Ga,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),Ir.setFromRotationMatrix(Wi),this.quaternion.premultiply(Ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(de("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kp),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null):de("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ax),Vu.child=t,this.dispatchEvent(Vu),Vu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kp),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ga,t,Ex),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ga,Tx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xu=t}};bn.DEFAULT_UP=new z(0,1,0);var Ri=class extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rx={type:"move"},jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,i),p=this._getHandJoint(c,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&h>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ri;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Jm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},Js={h:0,s:0,l:0};function qu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Yt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ie.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ie.workingColorSpace){if(t=vx(t,1),e=Ce(e,0,1),i=Ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=qu(a,r,t+1/3),this.g=qu(a,r,t),this.b=qu(a,r,t-1/3)}return Ie.colorSpaceToWorking(this,s),this}setStyle(t,e=gn){function i(r){r!==void 0&&parseFloat(r)<1&&fe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:fe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);fe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=gn){let i=Jm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):fe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}copyLinearToSRGB(t){return this.r=qr(t.r),this.g=qr(t.g),this.b=qr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=gn){return Ie.workingToColorSpace(En.copy(this),t),Math.round(Ce(En.r*255,0,255))*65536+Math.round(Ce(En.g*255,0,255))*256+Math.round(Ce(En.b*255,0,255))}getHexString(t=gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.workingToColorSpace(En.copy(this),e);let i=En.r,s=En.g,r=En.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Ie.workingColorSpace){return Ie.workingToColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=gn){Ie.workingToColorSpace(En.copy(this),t);let e=En.r,i=En.g,s=En.b;return t!==gn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ui),this.setHSL(ui.h+t,ui.s+e,ui.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ui),t.getHSL(Js),ui.s===0&&(ui.h=Js.h),Js.s===0&&(Js.h=ui.h);let i=Bu(ui.h,Js.h,e),s=Bu(ui.s,Js.s,e),r=Bu(ui.l,Js.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Yt;Yt.NAMES=Jm;var ro=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Yt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ji=class extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},di=new z,Xi=new z,Yu=new z,qi=new z,Lr=new z,Dr=new z,zp=new z,$u=new z,Zu=new z,Ju=new z,Ku=new Be,ju=new Be,Qu=new Be,Qr=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),di.subVectors(t,e),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){di.subVectors(s,e),Xi.subVectors(i,e),Yu.subVectors(t,e);let a=di.dot(di),o=di.dot(Xi),l=di.dot(Yu),c=Xi.dot(Xi),u=Xi.dot(Yu),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qi.x),l.addScaledVector(a,qi.y),l.addScaledVector(o,qi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Ku.setScalar(0),ju.setScalar(0),Qu.setScalar(0),Ku.fromBufferAttribute(t,e),ju.fromBufferAttribute(t,i),Qu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ku,r.x),a.addScaledVector(ju,r.y),a.addScaledVector(Qu,r.z),a}static isFrontFacing(t,e,i,s){return di.subVectors(i,e),Xi.subVectors(t,e),di.cross(Xi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),di.cross(Xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Lr.subVectors(s,i),Dr.subVectors(r,i),$u.subVectors(t,i);let l=Lr.dot($u),c=Dr.dot($u);if(l<=0&&c<=0)return e.copy(i);Zu.subVectors(t,s);let u=Lr.dot(Zu),d=Dr.dot(Zu);if(u>=0&&d<=u)return e.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(Lr,a);Ju.subVectors(t,r);let f=Lr.dot(Ju),m=Dr.dot(Ju);if(m>=0&&f<=m)return e.copy(r);let g=f*c-l*m;if(g<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(Dr,o);let x=u*m-f*d;if(x<=0&&d-u>=0&&f-m>=0)return zp.subVectors(r,s),o=(d-u)/(d-u+(f-m)),e.copy(s).addScaledVector(zp,o);let p=1/(x+g+h);return a=g*p,o=h*p,e.copy(i).addScaledVector(Lr,a).addScaledVector(Dr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pi=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fi):fi.fromBufferAttribute(r,a),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Rl.copy(i.boundingBox)),Rl.applyMatrix4(t.matrixWorld),this.union(Rl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Va),Cl.subVectors(this.max,Va),Nr.subVectors(t.a,Va),Ur.subVectors(t.b,Va),Fr.subVectors(t.c,Va),!td(Cx,Nr,Ur,Fr,Cl)))return!1;ms.subVectors(Ur,Nr),gs.subVectors(Fr,Ur),Ks.subVectors(Nr,Fr);let e=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-Ks.z,Ks.y,ms.z,0,-ms.x,gs.z,0,-gs.x,Ks.z,0,-Ks.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-Ks.y,Ks.x,0];return td(e,Nr,Ur,Fr,Cl)?(Il.crossVectors(ms,gs),e=[Il.x,Il.y,Il.z],td(e,Nr,Ur,Fr,Cl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Yi=[new z,new z,new z,new z,new z,new z,new z,new z],fi=new z,Rl=new Pi,Nr=new z,Ur=new z,Fr=new z,ms=new z,gs=new z,Ks=new z,Va=new z,Cl=new z,Il=new z,js=new z,Cx=[1,0,0,0,1,0,0,0,1];function td(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){js.fromArray(n,r);let o=s.x*Math.abs(js.x)+s.y*Math.abs(js.y)+s.z*Math.abs(js.z),l=t.dot(js),c=e.dot(js),u=i.dot(js);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var sn=new z,Pl=new $t,Ix=0,je=class extends Ii{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ix++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=kd,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=t!==void 0?Rh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Pl.fromBufferAttribute(this,e),Pl.applyMatrix3(t),this.setXY(e,Pl.x,Pl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$m(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zm(t,this.array)}};var ao=class extends je{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var oo=class extends je{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var xe=class extends je{constructor(t,e,i){super(new Float32Array(t),e,i)}},Px=new Pi,Wa=new z,ed=new z,Li=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Px.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wa.subVectors(t,this.center);let e=Wa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Wa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ed.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wa.copy(t.center).add(ed)),this.expandByPoint(Wa.copy(t.center).sub(ed))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Lx=0,ni=new ce,nd=new bn,Or=new z,Wn=new Pi,Xa=new Pi,wi=new z,Ll=new z,Dl=new z,Fe=class n extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mx(t)?oo:ao)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ge().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,e,i){return ni.makeTranslation(t,e,i),this.applyMatrix4(ni),this}scale(t,e,i){return ni.makeScale(t,e,i),this.applyMatrix4(ni),this}lookAt(t){return nd.lookAt(t),nd.updateMatrix(),this.applyMatrix4(nd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ll.addVectors(this.boundingBox.min,Wn.min),Dl.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(Ll),this.boundingBox.expandByPoint(Dl)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&de('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(Wn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Xa.setFromBufferAttribute(o),this.morphTargetsRelative?(Ll.addVectors(Wn.min,Xa.min),Dl.addVectors(Wn.max,Xa.max),Wn.expandByPoint(Ll),Wn.expandByPoint(Dl)):(Wn.expandByPoint(Xa.min),Wn.expandByPoint(Xa.max))}Wn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)wi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(wi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)wi.fromBufferAttribute(o,c),l&&(Or.fromBufferAttribute(t,c),wi.add(Or)),s=Math.max(s,i.distanceToSquared(wi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&de('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){de("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new je(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let T=0;T<i.count;T++)o[T]=new z,l[T]=new z;let u=new z,d=new z,h=new z,f=new $t,m=new $t,g=new $t,x=new z,p=new z;function v(T,R,P){c[T]=c[R]=c[P]=1,u.fromBufferAttribute(i,T),d.fromBufferAttribute(i,R),h.fromBufferAttribute(i,P),f.fromBufferAttribute(r,T),m.fromBufferAttribute(r,R),g.fromBufferAttribute(r,P),d.sub(u),h.sub(u),m.sub(f),g.sub(f);let F=1/(m.x*g.y-g.x*m.y);isFinite(F)&&(x.copy(d).multiplyScalar(g.y).addScaledVector(h,-m.y).multiplyScalar(F),p.copy(h).multiplyScalar(m.x).addScaledVector(d,-g.x).multiplyScalar(F),o[T].add(x),o[R].add(x),o[P].add(x),l[T].add(p),l[R].add(p),l[P].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let T=0,R=S.length;T<R;++T){let P=S[T],F=P.start,U=P.count;for(let O=F,G=Math.min(t.count,F+U);O<G;O+=3)v(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let M=new z,w=new z,b=new z,_=new z;function y(T){b.fromBufferAttribute(s,T),_.copy(b);let R=o[T];M.copy(R),M.sub(b.multiplyScalar(b.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),w.crossVectors(_,R);let F=w.dot(l[T])<0?-1:1;a.setXYZW(T,M.x,M.y,M.z,F)}for(let T=0,R=i.count;T<R;++T)c[T]&&y(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new je(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,u=new z,d=new z;if(t)for(let h=0,f=t.count;h<f;h+=3){let m=t.getX(h+0),g=t.getX(h+1),x=t.getX(h+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,x),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)wi.fromBufferAttribute(t,e),wi.normalize(),t.setXYZ(e,wi.x,wi.y,wi.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,m=0;for(let g=0,x=l.length;g<x;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*u;for(let p=0;p<u;p++)h[m++]=c[f++]}return new je(h,u,d)}if(this.index===null)return fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=t(h,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},yc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=kd,this.updateRanges=[],this.version=0,this.uuid=ur()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Hp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Hp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Hp(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ur()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var In=new z,lo=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Rh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)In.fromBufferAttribute(this,e),In.applyMatrix4(t),this.setXYZ(e,In.x,In.y,In.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)In.fromBufferAttribute(this,e),In.applyNormalMatrix(t),this.setXYZ(e,In.x,In.y,In.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)In.fromBufferAttribute(this,e),In.transformDirection(t),this.setXYZ(e,In.x,In.y,In.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){no("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){no("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$m(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zm(t,this.data.array)}},id=new z,Dx=new z,Nx=new ge,pi=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=id.subVectors(i,e).cross(Dx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(id),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Nx.getNormalMatrix(t),s=this.coplanarPoint(id).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ux=0,qn=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ux++}),this.uuid=ur(),this.name="",this.type="Material",this.blending=ra,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yd,this.blendDst=Md,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ac,this.stencilZFail=ac,this.stencilZPass=ac,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){fe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){fe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new pi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new $t().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ta=class extends qn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Br,qa=new z,kr=new z,zr=new z,Hr=new $t,Ya=new $t,Km=new ce,Nl=new z,$a=new z,Ul=new z,Gp=new $t,sd=new $t,Vp=new $t,co=class extends bn{constructor(t=new ta){if(super(),this.isSprite=!0,this.type="Sprite",Br===void 0){Br=new Fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new yc(e,5);Br.setIndex([0,1,2,0,2,3]),Br.setAttribute("position",new lo(i,3,0,!1)),Br.setAttribute("uv",new lo(i,2,3,!1))}this.geometry=Br,this.material=t,this.center=new $t(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&de('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),kr.setFromMatrixScale(this.matrixWorld),Km.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),zr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&kr.multiplyScalar(-zr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Fl(Nl.set(-.5,-.5,0),zr,a,kr,s,r),Fl($a.set(.5,-.5,0),zr,a,kr,s,r),Fl(Ul.set(.5,.5,0),zr,a,kr,s,r),Gp.set(0,0),sd.set(1,0),Vp.set(1,1);let o=t.ray.intersectTriangle(Nl,$a,Ul,!1,qa);if(o===null&&(Fl($a.set(-.5,.5,0),zr,a,kr,s,r),sd.set(0,1),o=t.ray.intersectTriangle(Nl,Ul,$a,!1,qa),o===null))return;let l=t.ray.origin.distanceTo(qa);l<t.near||l>t.far||e.push({distance:l,point:qa.clone(),uv:Qr.getInterpolation(qa,Nl,$a,Ul,Gp,sd,Vp,new $t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Fl(n,t,e,i,s,r){Hr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Ya.x=r*Hr.x-s*Hr.y,Ya.y=s*Hr.x+r*Hr.y):Ya.copy(Hr),n.copy(t),n.x+=Ya.x,n.y+=Ya.y,n.applyMatrix4(Km)}var $i=new z,rd=new z,Ol=new z,Bl=new z,ea=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($i.copy(this.origin).addScaledVector(this.direction,e),$i.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){rd.copy(t).add(e).multiplyScalar(.5),Ol.copy(e).sub(t).normalize(),Bl.copy(this.origin).sub(rd);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ol),o=Bl.dot(this.direction),l=-Bl.dot(Ol),c=Bl.lengthSq(),u=Math.abs(1-a*a),d,h,f,m;if(u>0)if(d=a*l-o,h=a*o-l,m=r*u,d>=0)if(h>=-m)if(h<=m){let g=1/u;d*=g,h*=g,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(rd).addScaledVector(Ol,h),f}intersectSphere(t,e){if(t.radius<0)return null;$i.subVectors(t.center,this.origin);let i=$i.dot(this.direction),s=$i.dot($i)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,$i)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,h=t.y-a.y,f=t.z-a.z,m=e.x-a.x,g=e.y-a.y,x=e.z-a.z,p=i.x-a.x,v=i.y-a.y,S=i.z-a.z,M=Math.abs(l),w=Math.abs(c),b=Math.abs(u),_,y,T,R,P,F,U,O,G,rt,j,ct;if(M>=w&&M>=b?(T=l,F=d,G=m,ct=p,l>=0?(_=c,y=u,R=h,P=f,U=g,O=x,rt=v,j=S):(_=u,y=c,R=f,P=h,U=x,O=g,rt=S,j=v)):w>=b?(T=c,F=h,G=g,ct=v,c>=0?(_=u,y=l,R=f,P=d,U=x,O=m,rt=S,j=p):(_=l,y=u,R=d,P=f,U=m,O=x,rt=p,j=S)):(T=u,F=f,G=x,ct=S,u>=0?(_=l,y=c,R=d,P=h,U=m,O=g,rt=p,j=v):(_=c,y=l,R=h,P=d,U=g,O=m,rt=v,j=p)),T===0)return null;let st=_/T,ut=y/T,Tt=1/T,zt=R-st*F,ie=P-ut*F,dt=U-st*G,W=O-ut*G,$=rt-st*ct,V=j-ut*ct,X=$*W-V*dt,ot=zt*V-ie*$,At=dt*ie-W*zt;if(s){if(X<0||ot<0||At<0)return null}else if((X<0||ot<0||At<0)&&(X>0||ot>0||At>0))return null;let St=X+ot+At;if(St===0)return null;let It=Tt*(X*F+ot*G+At*ct);return(St>0?It<0:It>0)?null:this.at(It/St,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xn=class extends qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=To,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Wp=new ce,Qs=new ea,kl=new Li,Xp=new z,zl=new z,Hl=new z,Gl=new z,qp=new z,Yp=new z,$p=new z,Vl=new $t,Wl=new $t,Xl=new $t,ad=new Be,ql=new Be,Zp=new z,Yl=new z,Le=class extends bn{constructor(t=new Fe,e=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ql.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(ad.fromBufferAttribute(a[c],e),o?ql.addScaledVector(ad,d):ql.addScaledVector(ad.sub(i),d))}i.add(ql)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),kl.copy(i.boundingSphere),kl.applyMatrix4(r),Qs.copy(t.ray).recast(t.near),!(kl.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(kl,Xp)===null||Qs.origin.distanceToSquared(Xp)>(t.far-t.near)**2))&&(Wp.copy(r).invert(),Qs.copy(t.ray).applyMatrix4(Wp),!(i.boundingBox!==null&&Qs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Qs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=h.length;m<g;m++){let x=h[m],p=a[x.materialIndex],v=Math.max(x.start,f.start),S=Math.min(o.count,Math.min(x.start+x.count,f.start+f.count));for(let M=v,w=S;M<w;M+=3){let b=o.getX(M),_=o.getX(M+1),y=o.getX(M+2);s=$l(this,p,t,i,c,u,d,b,_,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let x=m,p=g;x<p;x+=3){let v=o.getX(x),S=o.getX(x+1),M=o.getX(x+2);s=$l(this,a,t,i,c,u,d,v,S,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,g=h.length;m<g;m++){let x=h[m],p=a[x.materialIndex],v=Math.max(x.start,f.start),S=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let M=v,w=S;M<w;M+=3){let b=M,_=M+1,y=M+2;s=$l(this,p,t,i,c,u,d,b,_,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let x=m,p=g;x<p;x+=3){let v=x,S=x+1,M=x+2;s=$l(this,a,t,i,c,u,d,v,S,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Fx(n,t,e,i,s,r,a,o){let l;if(t.side===Sn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ws,o),l===null)return null;Yl.copy(o),Yl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Yl);return c<e.near||c>e.far?null:{distance:c,point:Yl.clone(),object:n}}function $l(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,zl),n.getVertexAttribute("position",l,Hl),n.getVertexAttribute("position",c,Gl);let u=Fx(n,t,e,i,zl,Hl,Gl,Zp);if(u){let d=new z;Qr.getBarycoord(Zp,zl,Hl,Gl,d),s&&(n.getVertexAttribute("uv",o,Vl),n.getVertexAttribute("uv",l,Wl),n.getVertexAttribute("uv",c,Xl),u.uv=new $t().addScaledVector(Vl,d.x).addScaledVector(Wl,d.y).addScaledVector(Xl,d.z)),r&&(n.getVertexAttribute("uv1",o,Vl),n.getVertexAttribute("uv1",l,Wl),n.getVertexAttribute("uv1",c,Xl),u.uv1=new $t().addScaledVector(Vl,d.x).addScaledVector(Wl,d.y).addScaledVector(Xl,d.z)),a&&(n.getVertexAttribute("normal",o,qp),n.getVertexAttribute("normal",l,Yp),n.getVertexAttribute("normal",c,$p),u.normal=new z().addScaledVector(qp,d.x).addScaledVector(Yp,d.y).addScaledVector($p,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new z,materialIndex:0};Qr.getNormal(zl,Hl,Gl,h.normal),u.face=h,u.barycoord=d}return u}var ho=class extends Ln{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Je,u=Je,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var er=class extends je{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gr=new ce,Jp=new ce,Zl=[],Kp=new Pi,Ox=new ce,Za=new Le,Ja=new Li,Di=class extends Le{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new er(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ox)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Gr),Kp.copy(t.boundingBox).applyMatrix4(Gr),this.boundingBox.union(Kp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Gr),Ja.copy(t.boundingSphere).applyMatrix4(Gr),this.boundingSphere.union(Ja)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Za.geometry=this.geometry,Za.material=this.material,Za.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ja.copy(this.boundingSphere),Ja.applyMatrix4(i),t.ray.intersectsSphere(Ja)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gr),Jp.multiplyMatrices(i,Gr),Za.matrixWorld=Jp,Za.raycast(t,Zl);for(let a=0,o=Zl.length;a<o;a++){let l=Zl[a];l.instanceId=r,l.object=this,e.push(l)}Zl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new er(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ho(new Float32Array(s*this.count),s,this.count,Yc,Zn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},tr=new Li,Bx=new $t(.5,.5),Jl=new z,vs=class{constructor(t=new pi,e=new pi,i=new pi,s=new pi,r=new pi,a=new pi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ii,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],m=r[8],g=r[9],x=r[10],p=r[11],v=r[12],S=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-a,f-u,p-m,w-v).normalize(),s[1].setComponents(c+a,f+u,p+m,w+v).normalize(),s[2].setComponents(c+o,f+d,p+g,w+S).normalize(),s[3].setComponents(c-o,f-d,p-g,w-S).normalize(),i)s[4].setComponents(l,h,x,M).normalize(),s[5].setComponents(c-l,f-h,p-x,w-M).normalize();else if(s[4].setComponents(c-l,f-h,p-x,w-M).normalize(),e===ii)s[5].setComponents(c+l,f+h,p+x,w+M).normalize();else if(e===Zr)s[5].setComponents(l,h,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),tr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(t){tr.center.set(0,0,0);let e=Bx.distanceTo(t.center);return tr.radius=.7071067811865476+e,tr.applyMatrix4(t.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Jl.x=s.normal.x>0?t.max.x:t.min.x,Jl.y=s.normal.y>0?t.max.y:t.min.y,Jl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Jl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jp=new ce,Mc=class n{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];jp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new vs),i[s].setFromProjectionMatrix(jp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new vs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var bc=class extends qn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Sc=new z,wc=new z,Qp=new ce,Ka=new ea,Kl=new Li,od=new z,tm=new z,Ec=class extends bn{constructor(t=new Fe,e=new bc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Sc.fromBufferAttribute(e,s-1),wc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Sc.distanceTo(wc);t.setAttribute("lineDistance",new xe(i,1))}else fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Kl.copy(i.boundingSphere),Kl.applyMatrix4(s),Kl.radius+=r,t.ray.intersectsSphere(Kl)===!1)return;Qp.copy(s).invert(),Ka.copy(t.ray).applyMatrix4(Qp);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let g=f,x=m-1;g<x;g+=c){let p=u.getX(g),v=u.getX(g+1),S=jl(this,t,Ka,l,p,v,g);S&&e.push(S)}if(this.isLineLoop){let g=u.getX(m-1),x=u.getX(f),p=jl(this,t,Ka,l,g,x,m-1);p&&e.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let g=f,x=m-1;g<x;g+=c){let p=jl(this,t,Ka,l,g,g+1,g);p&&e.push(p)}if(this.isLineLoop){let g=jl(this,t,Ka,l,m-1,f,m-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function jl(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(Sc.fromBufferAttribute(o,s),wc.fromBufferAttribute(o,r),e.distanceSqToSegment(Sc,wc,od,tm)>i)return;od.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(od);if(!(c<t.near||c>t.far))return{distance:c,point:tm.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var em=new z,nm=new z,uo=class extends Ec{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)em.fromBufferAttribute(e,s),nm.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+em.distanceTo(nm);t.setAttribute("lineDistance",new xe(i,1))}else fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var _s=class extends qn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},im=new ce,fd=new ea,Ql=new Li,tc=new z,ys=class extends bn{constructor(t=new Fe,e=new _s){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ql.copy(i.boundingSphere),Ql.applyMatrix4(s),Ql.radius+=r,t.ray.intersectsSphere(Ql)===!1)return;im.copy(s).invert(),fd.copy(t.ray).applyMatrix4(im);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=h,g=f;m<g;m++){let x=c.getX(m);tc.fromBufferAttribute(d,x),sm(tc,x,l,s,t,e,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=h,g=f;m<g;m++)tc.fromBufferAttribute(d,m),sm(tc,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function sm(n,t,e,i,s,r,a){let o=fd.distanceSqToPoint(n);if(o<e){let l=new z;fd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var fo=class extends Ln{constructor(t=[],e=Qi,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ni=class extends Ln{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mi=class extends Ln{constructor(t,e,i=$n,s,r,a,o=Je,l=Je,c,u=Ci,d=1){if(u!==Ci&&u!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Kr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},po=class extends mi{constructor(t,e=$n,i=Qi,s,r,a=Je,o=Je,l,c=Ci){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},mo=class extends Ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ye=class n extends Fe{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(d,2));function m(g,x,p,v,S,M,w,b,_,y,T){let R=M/_,P=w/y,F=M/2,U=w/2,O=b/2,G=_+1,rt=y+1,j=0,ct=0,st=new z;for(let ut=0;ut<rt;ut++){let Tt=ut*P-U;for(let zt=0;zt<G;zt++){let ie=zt*R-F;st[g]=ie*v,st[x]=Tt*S,st[p]=O,c.push(st.x,st.y,st.z),st[g]=0,st[x]=0,st[p]=b>0?1:-1,u.push(st.x,st.y,st.z),d.push(zt/_),d.push(1-ut/y),j+=1}}for(let ut=0;ut<y;ut++)for(let Tt=0;Tt<_;Tt++){let zt=h+Tt+G*ut,ie=h+Tt+G*(ut+1),dt=h+(Tt+1)+G*(ut+1),W=h+(Tt+1)+G*ut;l.push(zt,ie,W),l.push(ie,dt,W),ct+=6}o.addGroup(f,ct,T),f+=ct,h+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var nr=class n extends Fe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new z,u=new $t;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){let f=i+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new xe(a,3)),this.setAttribute("normal",new xe(o,3)),this.setAttribute("uv",new xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},si=class n extends Fe{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],m=0,g=[],x=i/2,p=0;v(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new xe(d,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(f,2));function v(){let M=new z,w=new z,b=0,_=(e-t)/i;for(let y=0;y<=r;y++){let T=[],R=y/r,P=R*(e-t)+t;for(let F=0;F<=s;F++){let U=F/s,O=U*l+o,G=Math.sin(O),rt=Math.cos(O);w.x=P*G,w.y=-R*i+x,w.z=P*rt,d.push(w.x,w.y,w.z),M.set(G,_,rt).normalize(),h.push(M.x,M.y,M.z),f.push(U,1-R),T.push(m++)}g.push(T)}for(let y=0;y<s;y++)for(let T=0;T<r;T++){let R=g[T][y],P=g[T+1][y],F=g[T+1][y+1],U=g[T][y+1];(t>0||T!==0)&&(u.push(R,P,U),b+=3),(e>0||T!==r-1)&&(u.push(P,F,U),b+=3)}c.addGroup(p,b,0),p+=b}function S(M){let w=m,b=new $t,_=new z,y=0,T=M===!0?t:e,R=M===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,x*R,0),h.push(0,R,0),f.push(.5,.5),m++;let P=m;for(let F=0;F<=s;F++){let O=F/s*l+o,G=Math.cos(O),rt=Math.sin(O);_.x=T*rt,_.y=x*R,_.z=T*G,d.push(_.x,_.y,_.z),h.push(0,R,0),b.x=G*.5+.5,b.y=rt*.5*R+.5,f.push(b.x,b.y),m++}for(let F=0;F<s;F++){let U=w+F,O=P+F;M===!0?u.push(O,O+1,U):u.push(O+1,O,U),y+=3}c.addGroup(p,y,M===!0?1:2),p+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},na=class n extends si{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Tc=class n extends Fe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new xe(r,3)),this.setAttribute("normal",new xe(r.slice(),3)),this.setAttribute("uv",new xe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new z,M=new z,w=new z;for(let b=0;b<e.length;b+=3)f(e[b+0],S),f(e[b+1],M),f(e[b+2],w),l(S,M,w,v)}function l(v,S,M,w){let b=w+1,_=[];for(let y=0;y<=b;y++){_[y]=[];let T=v.clone().lerp(M,y/b),R=S.clone().lerp(M,y/b),P=b-y;for(let F=0;F<=P;F++)F===0&&y===b?_[y][F]=T:_[y][F]=T.clone().lerp(R,F/P)}for(let y=0;y<b;y++)for(let T=0;T<2*(b-y)-1;T++){let R=Math.floor(T/2);T%2===0?(h(_[y][R+1]),h(_[y+1][R]),h(_[y][R])):(h(_[y][R+1]),h(_[y+1][R+1]),h(_[y+1][R]))}}function c(v){let S=new z;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(v),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function u(){let v=new z;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let M=x(v)/2/Math.PI+.5,w=p(v)/Math.PI+.5;a.push(M,1-w)}m(),d()}function d(){for(let v=0;v<a.length;v+=6){let S=a[v+0],M=a[v+2],w=a[v+4],b=Math.max(S,M,w),_=Math.min(S,M,w);b>.9&&_<.1&&(S<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function f(v,S){let M=v*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function m(){let v=new z,S=new z,M=new z,w=new z,b=new $t,_=new $t,y=new $t;for(let T=0,R=0;T<r.length;T+=9,R+=6){v.set(r[T+0],r[T+1],r[T+2]),S.set(r[T+3],r[T+4],r[T+5]),M.set(r[T+6],r[T+7],r[T+8]),b.set(a[R+0],a[R+1]),_.set(a[R+2],a[R+3]),y.set(a[R+4],a[R+5]),w.copy(v).add(S).add(M).divideScalar(3);let P=x(w);g(b,R+0,v,P),g(_,R+2,S,P),g(y,R+4,M,P)}}function g(v,S,M,w){w<0&&v.x===1&&(a[S]=v.x-1),M.x===0&&M.z===0&&(a[S]=w/2/Math.PI+.5)}function x(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var ir=class n extends Tc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},go=class n extends Fe{constructor(t=[new $t(0,-.5),new $t(.5,0),new $t(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ce(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,d=new z,h=new $t,f=new z,m=new z,g=new z,x=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:x=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-x,f.z=p*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:g.normalize(),l.push(g.x,g.y,g.z);break;default:x=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-x,f.z=p*0,m.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(m)}for(let v=0;v<=e;v++){let S=i+v*u*s,M=Math.sin(S),w=Math.cos(S);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*M,d.y=t[b].y,d.z=t[b].x*w,a.push(d.x,d.y,d.z),h.x=v/e,h.y=b/(t.length-1),o.push(h.x,h.y);let _=l[3*b+0]*M,y=l[3*b+1],T=l[3*b+0]*w;c.push(_,y,T)}}for(let v=0;v<e;v++)for(let S=0;S<t.length-1;S++){let M=S+v*t.length,w=M,b=M+t.length,_=M+t.length+1,y=M+1;r.push(w,b,y),r.push(_,y,b)}this.setIndex(r),this.setAttribute("position",new xe(a,3)),this.setAttribute("uv",new xe(o,2)),this.setAttribute("normal",new xe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var vn=class n extends Fe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=t/o,h=e/l,f=[],m=[],g=[],x=[];for(let p=0;p<u;p++){let v=p*h-a;for(let S=0;S<c;S++){let M=S*d-r;m.push(M,-v,0),g.push(0,0,1),x.push(S/o),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let S=v+c*p,M=v+c*(p+1),w=v+1+c*(p+1),b=v+1+c*p;f.push(S,M,b),f.push(M,w,b)}this.setIndex(f),this.setAttribute("position",new xe(m,3)),this.setAttribute("normal",new xe(g,3)),this.setAttribute("uv",new xe(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},sr=class n extends Fe{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],u=[],d=t,h=(e-t)/s,f=new z,m=new $t;for(let g=0;g<=s;g++){for(let x=0;x<=i;x++){let p=r+x/i*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,u.push(m.x,m.y)}d+=h}for(let g=0;g<s;g++){let x=g*(i+1);for(let p=0;p<i;p++){let v=p+x,S=v,M=v+i+1,w=v+i+2,b=v+1;o.push(S,M,b),o.push(M,w,b)}}this.setIndex(o),this.setAttribute("position",new xe(l,3)),this.setAttribute("normal",new xe(c,3)),this.setAttribute("uv",new xe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ki=class n extends Fe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new z,h=new z,f=[],m=[],g=[],x=[];for(let p=0;p<=i;p++){let v=[],S=p/i,M=a+S*o,w=t*Math.cos(M),b=Math.sqrt(t*t-w*w),_=0;p===0&&a===0?_=.5/e:p===i&&l===Math.PI&&(_=-.5/e);for(let y=0;y<=e;y++){let T=y/e,R=s+T*r;d.x=-b*Math.cos(R),d.y=w,d.z=b*Math.sin(R),m.push(d.x,d.y,d.z),h.copy(d).normalize(),g.push(h.x,h.y,h.z),x.push(T+_,1-S),v.push(c++)}u.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){let S=u[p][v+1],M=u[p][v],w=u[p+1][v],b=u[p+1][v+1];(p!==0||a>0)&&f.push(S,M,b),(p!==i-1||l<Math.PI)&&f.push(M,w,b)}this.setIndex(f),this.setAttribute("position",new xe(m,3)),this.setAttribute("normal",new xe(g,3)),this.setAttribute("uv",new xe(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var xo=class n extends Fe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new z,f=new z,m=new z;for(let g=0;g<=i;g++){let x=a+g/i*o;for(let p=0;p<=s;p++){let v=p/s*r;f.x=(t+e*Math.cos(x))*Math.cos(v),f.y=(t+e*Math.cos(x))*Math.sin(v),f.z=e*Math.sin(x),c.push(f.x,f.y,f.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),m.subVectors(f,h).normalize(),u.push(m.x,m.y,m.z),d.push(p/s),d.push(g/i)}}for(let g=1;g<=i;g++)for(let x=1;x<=s;x++){let p=(s+1)*g+x-1,v=(s+1)*(g-1)+x-1,S=(s+1)*(g-1)+x,M=(s+1)*g+x;l.push(p,v,M),l.push(v,S,M)}this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function dr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(rm(s))s.isRenderTargetTexture?(fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(rm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Tn(n){let t={};for(let e=0;e<n.length;e++){let i=dr(n[e]);for(let s in i)t[s]=i[s]}return t}function rm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function kx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Hd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}var jm={clone:dr,merge:Tn},zx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,un=class extends qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zx,this.fragmentShader=Hx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=dr(t.uniforms),this.uniformsGroups=kx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Yt().setHex(s.value);break;case"v2":this.uniforms[i].value=new $t().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Be().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ge().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ce().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ac=class extends un{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},vo=class extends qn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oa,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var _o=class extends qn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Yt(16777215),this.specular=new Yt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oa,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=To,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var dn=class extends qn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oa,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=To,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Rc=class extends qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Cc=class extends qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Vr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ec(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ms=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ic=class extends Ms{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hd,endingEnd:hd}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ud:r=t,o=2*e-i;break;case dd:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ud:a=t,l=2*i-e;break;case dd:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,m=(i-e)/(s-e),g=m*m,x=g*m,p=-h*x+2*h*g-h*m,v=(1+h)*x+(-1.5-2*h)*g+(-.5+h)*m+1,S=(-1-f)*x+(1.5+f)*g+.5*m,M=f*x-f*g;for(let w=0;w!==o;++w)r[w]=p*a[u+w]+v*a[c+w]+S*a[l+w]+M*a[d+w];return r}},Pc=class extends Ms{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},Lc=class extends Ms{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Dc=class extends Ms{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let m=(i-e)/(s-e),g=1-m;for(let x=0;x!==o;++x)r[x]=a[c+x]*g+a[l+x]*m;return r}let h=o*2,f=t-1;for(let m=0;m!==o;++m){let g=a[c+m],x=a[l+m],p=f*h+m*2,v=d[p],S=d[p+1],M=t*h+m*2,w=u[M],b=u[M+1],_=Vx(i,e,v,w,s);r[m]=Qm(_,g,S,b,x)}return r}};function Qm(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Gx(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Vx(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Qm(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Gx(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Yn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vr(e,this.TimeBufferType),this.values=Vr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Vr(t.times,Array),values:Vr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ec(t.settings)&&(i.settings={inTangents:Vr(t.settings.inTangents,Array),outTangents:Vr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Dc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ja:e=this.InterpolantFactoryMethodDiscrete;break;case mc:e=this.InterpolantFactoryMethodLinear;break;case rc:e=this.InterpolantFactoryMethodSmooth;break;case cd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return fe("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ja;case this.InterpolantFactoryMethodLinear:return mc;case this.InterpolantFactoryMethodSmooth:return rc;case this.InterpolantFactoryMethodBezier:return cd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;ec(this.settings)&&(am(this.settings.inTangents,t),am(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;ec(this.settings)&&(om(this.settings.inTangents,t),om(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(de("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(de("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){de("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){de("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&xx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){de("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===rc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,h=d-i,f=d+i;for(let m=0;m!==i;++m){let g=e[d+m];if(g!==e[h+m]||g!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,h=a*i;for(let f=0;f!==i;++f)e[h+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,ec(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function am(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function om(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=mc;var bs=class extends Yn{constructor(t,e,i){super(t,e,i)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=ja;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Nc=class extends Yn{constructor(t,e,i,s){super(t,e,i,s)}};Nc.prototype.ValueTypeName="color";var Uc=class extends Yn{constructor(t,e,i,s){super(t,e,i,s)}};Uc.prototype.ValueTypeName="number";var Fc=class extends Ms{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Mn.slerpFlat(r,0,a,c-o,a,c,l);return r}},yo=class extends Yn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Fc(this.times,this.values,this.getValueSize(),t)}};yo.prototype.ValueTypeName="quaternion";yo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends Yn{constructor(t,e,i){super(t,e,i)}};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=ja;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Oc=class extends Yn{constructor(t,e,i,s){super(t,e,i,s)}};Oc.prototype.ValueTypeName="vector";var Bc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},t0=new Bc,kc=class{constructor(t){this.manager=t!==void 0?t:t0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};kc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mo=class extends bn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},bo=class extends Mo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ld=new ce,lm=new z,cm=new z,zc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $t(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vs,this._frameExtents=new $t(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;lm.setFromMatrixPosition(t.matrixWorld),e.position.copy(lm),cm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){ld.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(ld,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Zr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ld)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},nc=new z,ic=new Mn,Ei=new z,So=class extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(nc,ic,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nc,ic,Ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(nc,ic,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nc,ic,Ei.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},xs=new z,hm=new $t,um=new $t,yn=class extends So{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=gc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ou*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gc*2*Math.atan(Math.tan(Ou*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xs.x,xs.y).multiplyScalar(-t/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xs.x,xs.y).multiplyScalar(-t/xs.z)}getViewSize(t,e){return this.getViewBounds(t,hm,um),e.subVectors(um,hm)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ou*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var rr=class extends So{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},pd=class extends zc{constructor(){super(new rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wo=class extends Mo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new pd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Eo=class extends Fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Wr=-90,Xr=1,ia=class extends bn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Wr,Xr,t,e);s.layers=this.layers,this.add(s);let r=new yn(Wr,Xr,t,e);r.layers=this.layers,this.add(r);let a=new yn(Wr,Xr,t,e);a.layers=this.layers,this.add(a);let o=new yn(Wr,Xr,t,e);o.layers=this.layers,this.add(o);let l=new yn(Wr,Xr,t,e);l.layers=this.layers,this.add(l);let c=new yn(Wr,Xr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=g,t.setRenderTarget(i,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Hc=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Gd="\\[\\]\\.:\\/",Wx=new RegExp("["+Gd+"]","g"),Vd="[^"+Gd+"]",Xx="[^"+Gd.replace("\\.","")+"]",qx=/((?:WC+[\/:])*)/.source.replace("WC",Vd),Yx=/(WCOD+)?/.source.replace("WCOD",Xx),$x=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vd),Zx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vd),Jx=new RegExp("^"+qx+Yx+$x+Zx+"$"),Kx=["material","materials","bones","map"],sc=["__proto__","constructor","prototype"],md=class{constructor(t,e,i){let s=i||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},We=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wx,"")}static parseTrackName(t){let e=Jx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Kx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(sc.includes(i)||sc.includes(e.objectIndex)||sc.includes(s)||sc.includes(r)){de("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){de("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){de("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){de("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){de("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){de("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){de("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){de("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;de("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){de("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){de("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){de("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=md;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rS=new Float32Array(1);var Zd=class Zd{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Zd.prototype.isMatrix2=!0;var gd=Zd;function Wd(n,t,e,i){let s=jx(i);switch(e){case Nd:return n*t;case Yc:return n*t/s.components*s.byteLength;case $c:return n*t/s.components*s.byteLength;case Ts:return n*t*2/s.components*s.byteLength;case Zc:return n*t*2/s.components*s.byteLength;case Ud:return n*t*3/s.components*s.byteLength;case gi:return n*t*4/s.components*s.byteLength;case Jc:return n*t*4/s.components*s.byteLength;case Io:case Po:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Lo:case Do:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case jc:case th:return Math.max(n,16)*Math.max(t,8)/4;case Kc:case Qc:return Math.max(n,8)*Math.max(t,8)/2;case eh:case nh:case sh:case rh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ih:case No:case ah:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case oh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case lh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ch:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case hh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case uh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case dh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case fh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ph:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case mh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case gh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case xh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case vh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case _h:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case yh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Mh:case bh:case Sh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case wh:case Eh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Uo:case Th:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jx(n){switch(n){case Bn:case Id:return{byteLength:1,components:1};case aa:case Pd:case Dn:return{byteLength:2,components:1};case Xc:case qc:return{byteLength:2,components:4};case $n:case Wc:case Zn:return{byteLength:4,components:1};case Ld:case Dd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function b0(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function tv(n){let t=new WeakMap;function e(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,u,d),l.onUploadCallback();let m;if(u instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=n.HALF_FLOAT;else if(u instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=n.SHORT;else if(u instanceof Uint32Array)m=n.UNSIGNED_INT;else if(u instanceof Int32Array)m=n.INT;else if(u instanceof Int8Array)m=n.BYTE;else if(u instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let d=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let m=1;m<h.length;m++){let g=h[f],x=h[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let m=0,g=h.length;m<g;m++){let x=h[m];n.bufferSubData(u,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var ev=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,iv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,av=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ov=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,lv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,hv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,pv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,mv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,gv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,xv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_v=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,wv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ev=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Tv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Av=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Iv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Dv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Nv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Uv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ov=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Gv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,qv=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Yv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$v=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,jv=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Qv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,t_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,e_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,i_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,l_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,h_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,d_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,p_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,m_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,x_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,__=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,S_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,w_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,T_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,A_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,R_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,C_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,I_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,L_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,D_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,N_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,U_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,F_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,O_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,B_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,k_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,z_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,G_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,W_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,X_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Y_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,$_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Z_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,J_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,K_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,j_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Q_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ty=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ey=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iy=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ry=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ay=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,oy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ly=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,cy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,py=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,my=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,_y=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,My=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,by=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ey=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ty=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ay=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ry=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Cy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Iy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Py=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ly=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Dy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Me={alphahash_fragment:ev,alphahash_pars_fragment:nv,alphamap_fragment:iv,alphamap_pars_fragment:sv,alphatest_fragment:rv,alphatest_pars_fragment:av,aomap_fragment:ov,aomap_pars_fragment:lv,batching_pars_vertex:cv,batching_vertex:hv,begin_vertex:uv,beginnormal_vertex:dv,bsdfs:fv,iridescence_fragment:pv,bumpmap_pars_fragment:mv,clipping_planes_fragment:gv,clipping_planes_pars_fragment:xv,clipping_planes_pars_vertex:vv,clipping_planes_vertex:_v,color_fragment:yv,color_pars_fragment:Mv,color_pars_vertex:bv,color_vertex:Sv,common:wv,defaultnormal_vertex:Ev,displacementmap_pars_vertex:Tv,displacementmap_vertex:Av,emissivemap_fragment:Rv,emissivemap_pars_fragment:Cv,colorspace_fragment:Iv,colorspace_pars_fragment:Pv,envmap_fragment:Lv,envmap_common_pars_fragment:Dv,envmap_pars_fragment:Nv,envmap_pars_vertex:Uv,envmap_physical_pars_fragment:qv,envmap_vertex:Fv,fog_vertex:Ov,fog_pars_vertex:Bv,fog_fragment:kv,fog_pars_fragment:zv,gradientmap_pars_fragment:Hv,lightmap_pars_fragment:Gv,lights_lambert_fragment:Vv,lights_lambert_pars_fragment:Wv,lights_pars_begin:Xv,lights_toon_fragment:Yv,lights_toon_pars_fragment:$v,lights_phong_fragment:Zv,lights_phong_pars_fragment:Jv,lights_physical_fragment:Kv,lights_physical_pars_fragment:jv,lights_fragment_begin:Qv,lights_fragment_maps:t_,lights_fragment_end:e_,lightprobes_pars_fragment:n_,logdepthbuf_fragment:i_,logdepthbuf_pars_fragment:s_,logdepthbuf_pars_vertex:r_,logdepthbuf_vertex:a_,map_fragment:o_,map_pars_fragment:l_,map_particle_fragment:c_,map_particle_pars_fragment:h_,metalnessmap_fragment:u_,metalnessmap_pars_fragment:d_,morphinstance_vertex:f_,morphcolor_vertex:p_,morphnormal_vertex:m_,morphtarget_pars_vertex:g_,morphtarget_vertex:x_,normal_fragment_begin:v_,normal_fragment_maps:__,normal_pars_fragment:y_,normal_pars_vertex:M_,normal_vertex:b_,normalmap_pars_fragment:S_,clearcoat_normal_fragment_begin:w_,clearcoat_normal_fragment_maps:E_,clearcoat_pars_fragment:T_,iridescence_pars_fragment:A_,opaque_fragment:R_,packing:C_,premultiplied_alpha_fragment:I_,project_vertex:P_,dithering_fragment:L_,dithering_pars_fragment:D_,roughnessmap_fragment:N_,roughnessmap_pars_fragment:U_,shadowmap_pars_fragment:F_,shadowmap_pars_vertex:O_,shadowmap_vertex:B_,shadowmask_pars_fragment:k_,skinbase_vertex:z_,skinning_pars_vertex:H_,skinning_vertex:G_,skinnormal_vertex:V_,specularmap_fragment:W_,specularmap_pars_fragment:X_,tonemapping_fragment:q_,tonemapping_pars_fragment:Y_,transmission_fragment:$_,transmission_pars_fragment:Z_,uv_pars_fragment:J_,uv_pars_vertex:K_,uv_vertex:j_,worldpos_vertex:Q_,background_vert:ty,background_frag:ey,backgroundCube_vert:ny,backgroundCube_frag:iy,cube_vert:sy,cube_frag:ry,depth_vert:ay,depth_frag:oy,distance_vert:ly,distance_frag:cy,equirect_vert:hy,equirect_frag:uy,linedashed_vert:dy,linedashed_frag:fy,meshbasic_vert:py,meshbasic_frag:my,meshlambert_vert:gy,meshlambert_frag:xy,meshmatcap_vert:vy,meshmatcap_frag:_y,meshnormal_vert:yy,meshnormal_frag:My,meshphong_vert:by,meshphong_frag:Sy,meshphysical_vert:wy,meshphysical_frag:Ey,meshtoon_vert:Ty,meshtoon_frag:Ay,points_vert:Ry,points_frag:Cy,shadow_vert:Iy,shadow_frag:Py,sprite_vert:Ly,sprite_frag:Dy},Bo=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new fo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ye(5,5,5),r=new un({name:"CubemapFromEquirect",uniforms:dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Sn,blending:or});r.uniforms.tEquirect.value=e;let a=new Le(s,r),o=e.minFilter;return e.minFilter===cr&&(e.minFilter=Pn),new ia(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Ph=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ia(1,10,null),this._boxMesh=new Le(new Ye(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Qi||t.mapping===Es?(this._cubemapMaterial===null&&(this._cubemapMaterial=n0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=e0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=n0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=e0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Lh(n,t,e){return new Bo(n,{minFilter:cr,generateMipmaps:t,type:Dn,colorSpace:Qa,depthBuffer:e})}function ha(n,t,e){return new un({name:n,uniforms:t,vertexShader:Me.cube_vert,fragmentShader:e,side:Sn,blending:or,depthTest:!1,depthWrite:!1})}function e0(n){return ha(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function n0(n){return ha(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ny=256,i0=256,Uy=512,jd=class{constructor(t){this._cubeMapGenerator=new Ph(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ah(6/r),16),Ny),o=Math.min(2*a,i0),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Lh(a,!1,!1),i.texture.minFilter=Pn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Fy());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Qi||t.mapping===Es?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ah(s),i0),Uy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Lh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Fy(){return ha("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var kt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},Bi={basic:{uniforms:Tn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:Tn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:Tn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:Tn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:Tn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:Tn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:Tn([kt.points,kt.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:Tn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:Tn([kt.common,kt.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:Tn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:Tn([kt.sprite,kt.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distance:{uniforms:Tn([kt.common,kt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distance_vert,fragmentShader:Me.distance_frag},shadow:{uniforms:Tn([kt.lights,kt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};Bi.physical={uniforms:Tn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};var Ch={r:0,b:0,g:0},Oy=new ce,S0=new ge;S0.set(-1,0,0,0,1,0,0,0,1);function By(n,t,e,i,s,r){let a=new Yt(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,m=null;function g(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let _=b.mapping;(_===Qi||_===Es||_===Ro||_===Co)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=x(w):b=t.get(b)}return b}function x(w){let b=w.background,_=f.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(w,_));let y=w.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==y){let T=b.image;if(!(T&&(b.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;m===null&&(m=new jd(n)),_.renderTarget=m.fromTexture(b,y,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=y}return _.renderTarget.texture}function p(w){let b=!1,_=g(w);_===null?S(a,o):_&&_.isColor&&(S(_,1),b=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(w,b){let _=g(b);_&&_.isCubeTexture?(c===void 0&&(c=new Le(new Ye(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:dr(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Oy.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(S0),c.material.toneMapped=Ie.getTransfer(_.colorSpace)!==Ue,(u!==_||d!==_.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,h=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Le(new vn(2,2),new un({name:"BackgroundMaterial",uniforms:dr(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Ie.getTransfer(_.colorSpace)!==Ue,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,h=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function S(w,b){w.getRGB(Ch,Hd(n)),e.buffers.color.setClear(Ch.r,Ch.g,Ch.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,S(a,o)},render:p,addToRenderList:v,dispose:M}}function ky(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(P,F,U,O,G){let rt=!1,j=d(P,O,U,F);r!==j&&(r=j,c(r.object)),rt=f(P,O,U,G),rt&&m(P,O,U,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),(rt||a)&&(a=!1,M(P,F,U,O),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function u(P){return n.deleteVertexArray(P)}function d(P,F,U,O){let G=O.wireframe===!0,rt=i[F.id];rt===void 0&&(rt={},i[F.id]=rt);let j=P.isInstancedMesh===!0?P.id:0,ct=rt[j];ct===void 0&&(ct={},rt[j]=ct);let st=ct[U.id];st===void 0&&(st={},ct[U.id]=st);let ut=st[G];return ut===void 0&&(ut=h(l()),st[G]=ut),ut}function h(P){let F=[],U=[],O=[];for(let G=0;G<e;G++)F[G]=0,U[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:U,attributeDivisors:O,object:P,attributes:{},index:null}}function f(P,F,U,O){let G=r.attributes,rt=F.attributes,j=0,ct=U.getAttributes();for(let st in ct)if(ct[st].location>=0){let Tt=G[st],zt=rt[st];if(zt===void 0&&(st==="instanceMatrix"&&P.instanceMatrix&&(zt=P.instanceMatrix),st==="instanceColor"&&P.instanceColor&&(zt=P.instanceColor)),Tt===void 0||Tt.attribute!==zt||zt&&Tt.data!==zt.data)return!0;j++}return r.attributesNum!==j||r.index!==O}function m(P,F,U,O){let G={},rt=F.attributes,j=0,ct=U.getAttributes();for(let st in ct)if(ct[st].location>=0){let Tt=rt[st];Tt===void 0&&(st==="instanceMatrix"&&P.instanceMatrix&&(Tt=P.instanceMatrix),st==="instanceColor"&&P.instanceColor&&(Tt=P.instanceColor));let zt={};zt.attribute=Tt,Tt&&Tt.data&&(zt.data=Tt.data),G[st]=zt,j++}r.attributes=G,r.attributesNum=j,r.index=O}function g(){let P=r.newAttributes;for(let F=0,U=P.length;F<U;F++)P[F]=0}function x(P){p(P,0)}function p(P,F){let U=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;U[P]=1,O[P]===0&&(n.enableVertexAttribArray(P),O[P]=1),G[P]!==F&&(n.vertexAttribDivisor(P,F),G[P]=F)}function v(){let P=r.newAttributes,F=r.enabledAttributes;for(let U=0,O=F.length;U<O;U++)F[U]!==P[U]&&(n.disableVertexAttribArray(U),F[U]=0)}function S(P,F,U,O,G,rt,j){j===!0?n.vertexAttribIPointer(P,F,U,G,rt):n.vertexAttribPointer(P,F,U,O,G,rt)}function M(P,F,U,O){g();let G=O.attributes,rt=U.getAttributes(),j=F.defaultAttributeValues;for(let ct in rt){let st=rt[ct];if(st.location>=0){let ut=G[ct];if(ut===void 0&&(ct==="instanceMatrix"&&P.instanceMatrix&&(ut=P.instanceMatrix),ct==="instanceColor"&&P.instanceColor&&(ut=P.instanceColor)),ut!==void 0){let Tt=ut.normalized,zt=ut.itemSize,ie=t.get(ut);if(ie===void 0)continue;let dt=ie.buffer,W=ie.type,$=ie.bytesPerElement,V=W===n.INT||W===n.UNSIGNED_INT||ut.gpuType===Wc;if(ut.isInterleavedBufferAttribute){let X=ut.data,ot=X.isInterleavedBuffer===!0?X.stride:X.itemSize,At=ut.offset;if(X.isInstancedInterleavedBuffer||X.isInstancedBufferAttribute){for(let St=0;St<st.locationSize;St++)p(st.location+St,X.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let St=0;St<st.locationSize;St++)x(st.location+St);n.bindBuffer(n.ARRAY_BUFFER,dt);for(let St=0;St<st.locationSize;St++)S(st.location+St,zt/st.locationSize,W,Tt,ot*$,(At+zt/st.locationSize*St)*$,V)}else{if(ut.isInstancedBufferAttribute){for(let X=0;X<st.locationSize;X++)p(st.location+X,ut.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let X=0;X<st.locationSize;X++)x(st.location+X);n.bindBuffer(n.ARRAY_BUFFER,dt);for(let X=0;X<st.locationSize;X++)S(st.location+X,zt/st.locationSize,W,Tt,zt*$,zt/st.locationSize*X*$,V)}}else if(j!==void 0){let Tt=j[ct];if(Tt!==void 0)switch(Tt.length){case 2:n.vertexAttrib2fv(st.location,Tt);break;case 3:n.vertexAttrib3fv(st.location,Tt);break;case 4:n.vertexAttrib4fv(st.location,Tt);break;default:n.vertexAttrib1fv(st.location,Tt)}}}}v()}function w(){T();for(let P in i){let F=i[P];for(let U in F){let O=F[U];for(let G in O){let rt=O[G];for(let j in rt)u(rt[j].object),delete rt[j];delete O[G]}}delete i[P]}}function b(P){if(i[P.id]===void 0)return;let F=i[P.id];for(let U in F){let O=F[U];for(let G in O){let rt=O[G];for(let j in rt)u(rt[j].object),delete rt[j];delete O[G]}}delete i[P.id]}function _(P){for(let F in i){let U=i[F];for(let O in U){let G=U[O];if(G[P.id]===void 0)continue;let rt=G[P.id];for(let j in rt)u(rt[j].object),delete rt[j];delete G[P.id]}}}function y(P){for(let F in i){let U=i[F],O=P.isInstancedMesh===!0?P.id:0,G=U[O];if(G!==void 0){for(let rt in G){let j=G[rt];for(let ct in j)u(j[ct].object),delete j[ct];delete G[rt]}delete U[O],Object.keys(U).length===0&&delete i[F]}}}function T(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:_,initAttributes:g,enableAttribute:x,disableUnusedAttributes:v}}function zy(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Hy(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==gi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let y=_===Dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Bn&&_!==Zn&&!y&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(fe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:w,samples:b}}function Gy(n){let t=this,e=null,i=0,s=!1,r=!1,a=new pi,o=new ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let m=d.clippingPlanes,g=d.clipIntersection,x=d.clipShadows,p=n.get(d);if(!s||m===null||m.length===0||r&&!x)r?u(null):c();else{let v=r?0:i,S=v*4,M=p.clippingState||null;l.value=M,M=u(m,h,S,f);for(let w=0;w!==S;++w)M[w]=e[w];p.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,h,f,m){let g=d!==null?d.length:0,x=null;if(g!==0){if(x=l.value,m!==!0||x===null){let p=f+g*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(x===null||x.length<p)&&(x=new Float32Array(p));for(let S=0,M=f;S!==g;++S,M+=4)a.copy(d[S]).applyMatrix4(v,o),a.normal.toArray(x,M),x[M+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}var s0=256,Vy=3,Wy=20,w0=256,E0=16,Xy=3,qy=new z,Yy=new Yt,ca=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ph(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=qy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(Yy));let x=new ia(i,s,u);return x.position.copy(o),x.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=m,t.background=g,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(s0,Ah(t))}_fromTexture(t,e){t.mapping===Qi||t.mapping===Es?this._setSize(t.image.length===0?s0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Lh(t,!1,!1),i=Math.log2(t)-Vy;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Lh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=$y(),this._integrationMaterial=Zy());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/E0);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Xy)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(w0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Jy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function $y(){return ha("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${w0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Zy(){return ha("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:E0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Jy(){return ha("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Wy}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ky(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Ro||f===Co)if(t.has(h)){let m=t.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let g=new Bo(m.height);return g.fromEquirectangularTexture(n,h),t.set(h,g),h.addEventListener("dispose",c),o(g.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,m=f===Ro||f===Co,g=f===Qi||f===Es;if(m||g){let x=e.get(h),p=x!==void 0?x.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new ca(n)),x=m?i.fromEquirectangular(h,x):i.fromCubemap(h,x),x.texture.pmremVersion=h.pmremVersion,e.set(h,x),x.texture;if(x!==void 0)return x.texture;{let v=h.image;return m&&v&&v.height>0||g&&v&&l(v)?(i===null&&(i=new ca(n)),x=m?i.fromEquirectangular(h):i.fromCubemap(h),x.texture.pmremVersion=h.pmremVersion,e.set(h,x),h.addEventListener("dispose",u),x.texture):null}}}return h}function o(h,f){return f===Ro?h.mapping=Qi:f===Co&&(h.mapping=Es),h}function l(h){let f=0,m=6;for(let g=0;g<m;g++)h[g]!==void 0&&f++;return f===m}function c(h){let f=h.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function jy(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ai("WebGLRenderer: "+i+" extension not supported."),s}}}function Qy(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let x in m.attributes)t.remove(m.attributes[x]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let g=r.get(m);g&&(t.remove(g),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,g){return s[g.id]!==void 0||(g.addEventListener("dispose",o),s[g.id]=new WeakRef(g),a.register(g,g.id,g),e.memory.geometries++),g}function u(m){let g=m.attributes;for(let x in g)t.update(g[x],n.ARRAY_BUFFER)}function d(m){let g=m.index,x=m.attributes.position,p=0;if(x===void 0)return;let v=g!==null?g.count:x.count-1,S=x.count>=65535?oo:ao,M=new S(Math.ceil(v/3)*6,1),w=M.array;if(g!==null){let _=g.array;p=g.version;for(let y=0,T=0;y<v;y+=3){let R=_[y+0],P=_[y+1],F=_[y+2];w[T++]=R,w[T++]=P,w[T++]=P,w[T++]=F,w[T++]=F,w[T++]=R}}else{p=x.version;for(let _=0,y=0;_<v;_+=3){let T=_+0,R=_+1,P=_+2;w[y++]=T,w[y++]=R,w[y++]=R,w[y++]=P,w[y++]=P,w[y++]=T}}M.version=p;let b=r.get(m);b&&t.remove(b),r.set(m,M)}function h(m){let g=r.get(m);if(g){let x=m.index;x!==null&&g.version<x.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let g=s[m].deref();g!==void 0&&l(g)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function t1(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*a),e.update(h,i,1)}function c(d,h,f){f!==0&&(n.drawElementsInstanced(i,h,r,d*a,f),e.update(h,i,f))}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x];e.update(g,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function e1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:de("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function n1(n,t,e){let i=new WeakMap,s=new Be;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let T=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;f===!0&&(S=1),m===!0&&(S=2),g===!0&&(S=3);let M=o.attributes.position.count*S,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*w*4*d),_=new io(b,M,w,d);_.type=Zn,_.needsUpdate=!0;let y=S*4;for(let R=0;R<d;R++){let P=x[R],F=p[R],U=v[R],O=M*w*4*R;for(let G=0;G<P.count;G++){let rt=G*y;f===!0&&(s.fromBufferAttribute(P,G),b[O+rt+0]=s.x,b[O+rt+1]=s.y,b[O+rt+2]=s.z,b[O+rt+3]=0),m===!0&&(s.fromBufferAttribute(F,G),b[O+rt+4]=s.x,b[O+rt+5]=s.y,b[O+rt+6]=s.z,b[O+rt+7]=0),g===!0&&(s.fromBufferAttribute(U,G),b[O+rt+8]=s.x,b[O+rt+9]=s.y,b[O+rt+10]=s.z,b[O+rt+11]=U.itemSize===4?s.w:1)}}h={count:d,texture:_,size:new $t(M,w)},i.set(o,h),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function i1(n,t,e,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var s1={[bd]:"LINEAR_TONE_MAPPING",[Sd]:"REINHARD_TONE_MAPPING",[wd]:"CINEON_TONE_MAPPING",[Ao]:"ACES_FILMIC_TONE_MAPPING",[Td]:"AGX_TONE_MAPPING",[Ad]:"NEUTRAL_TONE_MAPPING",[Ed]:"CUSTOM_TONE_MAPPING"};function r1(n,t,e,i,s,r){let a=new hn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Fe;u.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new xe([0,2,0,0,2,0],2));let d=new Ac({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Le(u,d),f=new rr(-1,1,1,-1,0,1),m=null,g=null,x=!1,p,v=null,S=[],M=!1,w=performance.now();this.setSize=function(b,_){a.setSize(b,_),o!==null&&o.setSize(b,_),l!==null&&l.setSize(b,_);for(let y=0;y<S.length;y++){let T=S[y];T.setSize&&T.setSize(b,_)}},this.setEffects=function(b){S=b,M=S.length>0&&S[0].isRenderPass===!0;let _=a.width,y=a.height;S.length>0&&o===null&&(o=new hn(_,y,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),l=new hn(_,y,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&S.some(R=>R.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new mi(_,y),r===!0&&(c.format=Fi,c.type=hr)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let R=0;R<S.length;R++){let P=S[R];P.setSize&&P.setSize(_,y),T&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(b,_){if(x||b.toneMapping===Ui&&S.length===0)return!1;if(v=_,_!==null){let y=_.width,T=_.height;(a.width!==y||a.height!==T)&&this.setSize(y,T)}return M===!1&&b.setRenderTarget(a),p=b.toneMapping,b.toneMapping=Ui,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=p,x=!0;let _=performance.now(),y=(_-w)/1e3;w=_;let T=a,R=o;for(let P=0;P<S.length;P++){let F=S[P];F.enabled!==!1&&(F.render(b,R,T,y),F.needsSwap!==!1&&(T=R,R=R===o?l:o))}if(m!==b.outputColorSpace||g!==b.toneMapping){m=b.outputColorSpace,g=b.toneMapping,d.defines={},Ie.getTransfer(m)===Ue&&(d.defines.SRGB_TRANSFER="");let P=s1[g];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=T.texture,b.setRenderTarget(v),b.render(h,f),v=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var T0=new Ln,A0=new mi(1,1),R0=new po(1),C0=new io,I0=new _c,P0=new fo,r0=[],a0=[],o0=new Float32Array(16),l0=new Float32Array(9),c0=new Float32Array(4);function ua(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=r0[s];if(r===void 0&&(r=new Float32Array(s),r0[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function fn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function pn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Nh(n,t){let e=a0[t];e===void 0&&(e=new Int32Array(t),a0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function a1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function o1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2fv(this.addr,t),pn(e,t)}}function l1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;n.uniform3fv(this.addr,t),pn(e,t)}}function c1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4fv(this.addr,t),pn(e,t)}}function h1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,i))return;c0.set(i),n.uniformMatrix2fv(this.addr,!1,c0),pn(e,i)}}function u1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,i))return;l0.set(i),n.uniformMatrix3fv(this.addr,!1,l0),pn(e,i)}}function d1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,i))return;o0.set(i),n.uniformMatrix4fv(this.addr,!1,o0),pn(e,i)}}function f1(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function p1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2iv(this.addr,t),pn(e,t)}}function m1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;n.uniform3iv(this.addr,t),pn(e,t)}}function g1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4iv(this.addr,t),pn(e,t)}}function x1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function v1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2uiv(this.addr,t),pn(e,t)}}function _1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;n.uniform3uiv(this.addr,t),pn(e,t)}}function y1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4uiv(this.addr,t),pn(e,t)}}function Uh(n){return n.version===0&&(n.compareFunction=Bd,n.needsUpdate=!0),n}function M1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Uh(A0):r=T0,e.setTexture2D(t||r,s)}function b1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||I0,s)}function S1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Uh(R0):r=P0,e.setTextureCube(t||r,s)}function w1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||C0,s)}function E1(n){switch(n){case 5126:return a1;case 35664:return o1;case 35665:return l1;case 35666:return c1;case 35674:return h1;case 35675:return u1;case 35676:return d1;case 5124:case 35670:return f1;case 35667:case 35671:return p1;case 35668:case 35672:return m1;case 35669:case 35673:return g1;case 5125:return x1;case 36294:return v1;case 36295:return _1;case 36296:return y1;case 35678:case 36198:case 36298:case 36306:case 35682:return M1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return S1;case 36289:case 36303:case 36311:case 36292:return w1}}function T1(n,t){n.uniform1fv(this.addr,t)}function A1(n,t){let e=ua(t,this.size,2);n.uniform2fv(this.addr,e)}function R1(n,t){let e=ua(t,this.size,3);n.uniform3fv(this.addr,e)}function C1(n,t){let e=ua(t,this.size,4);n.uniform4fv(this.addr,e)}function I1(n,t){let e=ua(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function P1(n,t){let e=ua(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function L1(n,t){let e=ua(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function D1(n,t){n.uniform1iv(this.addr,t)}function N1(n,t){n.uniform2iv(this.addr,t)}function U1(n,t){n.uniform3iv(this.addr,t)}function F1(n,t){n.uniform4iv(this.addr,t)}function O1(n,t){n.uniform1uiv(this.addr,t)}function B1(n,t){n.uniform2uiv(this.addr,t)}function k1(n,t){n.uniform3uiv(this.addr,t)}function z1(n,t){n.uniform4uiv(this.addr,t)}function H1(n,t,e){let i=this.cache,s=t.length,r=Nh(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Uh(A0):a=T0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function G1(n,t,e){let i=this.cache,s=t.length,r=Nh(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||I0,r[a])}function V1(n,t,e){let i=this.cache,s=t.length,r=Nh(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Uh(R0):a=P0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function W1(n,t,e){let i=this.cache,s=t.length,r=Nh(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||C0,r[a])}function X1(n){switch(n){case 5126:return T1;case 35664:return A1;case 35665:return R1;case 35666:return C1;case 35674:return I1;case 35675:return P1;case 35676:return L1;case 5124:case 35670:return D1;case 35667:case 35671:return N1;case 35668:case 35672:return U1;case 35669:case 35673:return F1;case 5125:return O1;case 36294:return B1;case 36295:return k1;case 36296:return z1;case 35678:case 36198:case 36298:case 36306:case 35682:return H1;case 35679:case 36299:case 36307:return G1;case 35680:case 36300:case 36308:case 36293:return V1;case 36289:case 36303:case 36311:case 36292:return W1}}var Qd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=E1(e.type)}},tf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=X1(e.type)}},ef=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Jd=/(\w+)(\])?(\[|\.)?/g;function h0(n,t){n.seq.push(t),n.map[t.id]=t}function q1(n,t,e){let i=n.name,s=i.length;for(Jd.lastIndex=0;;){let r=Jd.exec(i),a=Jd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){h0(e,c===void 0?new Qd(o,n,t):new tf(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new ef(o),h0(e,d)),e=d}}}var la=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);q1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function u0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Y1=37297,$1=0;function Z1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var d0=new ge;function J1(n){Ie._getMatrix(d0,Ie.workingColorSpace,n);let t=`mat3( ${d0.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(n)){case to:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return fe("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function f0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Z1(n.getShaderSource(t),o)}else return r}function K1(n,t){let e=J1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var j1={[bd]:"Linear",[Sd]:"Reinhard",[wd]:"Cineon",[Ao]:"ACESFilmic",[Td]:"AgX",[Ad]:"Neutral",[Ed]:"Custom"};function Q1(n,t){let e=j1[t];return e===void 0?(fe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ih=new z;function tM(){Ie.getLuminanceCoefficients(Ih);let n=Ih.x.toFixed(4),t=Ih.y.toFixed(4),e=Ih.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oo).join(`
`)}function nM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function iM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Oo(n){return n!==""}function p0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function m0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var sM=/^[ \t]*#include +<([\w\d./]+)>/gm;function nf(n){return n.replace(sM,rM)}function rM(n,t){let e=Me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return nf(e)}var aM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function g0(n){return n.replace(aM,oM)}function oM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function x0(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var lM={[ar]:"SHADOWMAP_TYPE_PCF",[sa]:"SHADOWMAP_TYPE_VSM"};function cM(n){return lM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hM={[Es]:"ENVMAP_MODE_REFRACTION"};function uM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":hM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dM={[To]:"ENVMAP_BLENDING_MULTIPLY",[Dm]:"ENVMAP_BLENDING_MIX",[Nm]:"ENVMAP_BLENDING_ADD"};function fM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":dM[n.combine]||"ENVMAP_BLENDING_NONE"}function pM(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=cM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=uM(e),d=fM(e),h=eM(e),f=nM(r),m=s.createProgram(),g,x,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Oo).join(`
`),g.length>0&&(g+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Oo).join(`
`),x.length>0&&(x+=`
`)):(g=[x0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oo).join(`
`),x=[x0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?Me.tonemapping_pars_fragment:"",e.toneMapping!==Ui?Q1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,K1("linearToOutputTexel",e.outputColorSpace),tM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oo).join(`
`)),a=nf(a),a=p0(a,e),a=m0(a,e),o=nf(o),o=p0(o,e),o=m0(o,e),a=g0(a),o=g0(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,x=["#define varying in",e.glslVersion===zd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let v=p+g+a,S=p+x+o,M=u0(s,s.VERTEX_SHADER,v),w=u0(s,s.FRAGMENT_SHADER,S);s.attachShader(m,M),s.attachShader(m,w),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(R){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(m)||"",F=s.getShaderInfoLog(M)||"",U=s.getShaderInfoLog(w)||"",O=P.trim(),G=F.trim(),rt=U.trim(),j=!0,ct=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,M,w);else{let st=f0(s,M,"vertex"),ut=f0(s,w,"fragment");de("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+st+`
`+ut)}else O!==""?fe("WebGLProgram: Program Info Log:",O):(G===""||rt==="")&&(ct=!1);ct&&(R.diagnostics={runnable:j,programLog:O,vertexShader:{log:G,prefix:g},fragmentShader:{log:rt,prefix:x}})}s.deleteShader(M),s.deleteShader(w),_=new la(s,m),y=iM(s,m)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(m,Y1)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=w,this}var mM=0,sf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new rf(t),e.set(t,i)),i}},rf=class{constructor(t){this.id=mM++,this.code=t,this.usedTimes=0}};function gM(n){return n===Ts||n===No||n===Uo}function xM(n,t,e,i,s,r){let a=new so,o=new sf,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,y,T,R,P,F){let U=R.fog,O=P.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,rt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,j=t.get(_.envMap||G,rt),ct=h[_.type],st=i.precision;_.precision!==null&&(st=i.getMaxPrecision(_.precision),st!==_.precision&&fe("WebGLProgram.getParameters:",_.precision,"not supported, using",st,"instead."));let ut=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Tt=ut!==void 0?ut.length:0,zt=0;O.morphAttributes.position!==void 0&&(zt=1),O.morphAttributes.normal!==void 0&&(zt=2),O.morphAttributes.color!==void 0&&(zt=3);let ie,dt,W,$;if(ct){let Ot=Bi[ct];ie=Ot.vertexShader,dt=Ot.fragmentShader}else{ie=_.vertexShader,dt=_.fragmentShader;let Ot=o.getVertexShaderStage(_),ye=o.getFragmentShaderStage(_);o.update(_,Ot,ye),W=Ot.id,$=ye.id}let V=n.getRenderTarget(),X=n.state.buffers.depth.getReversed(),ot=P.isInstancedMesh===!0,At=P.isBatchedMesh===!0,St=!!_.map,It=!!_.matcap,ne=!!j,Qt=ne&&j.isPMREMTexture===!0,Ht=!!_.aoMap,he=!!_.lightMap,Ee=!!_.bumpMap&&_.wireframe===!1,Te=!!_.normalMap,Re=!!_.displacementMap,Ge=!!_.emissiveMap,tn=!!_.metalnessMap,ke=!!_.roughnessMap,N=_.anisotropy>0,C=_.clearcoat>0,Y=_.diffuseRoughness>0,et=_.dispersion>0,lt=_.retroreflectivity>0,ht=_.iridescence>0,Kt=_.sheen>0,Xt=_.transmission>0,Nt=N&&!!_.anisotropyMap,D=C&&!!_.clearcoatMap,A=C&&!!_.clearcoatNormalMap,J=C&&!!_.clearcoatRoughnessMap,_t=Y&&!!_.diffuseRoughnessMap,K=ht&&!!_.iridescenceMap,yt=ht&&!!_.iridescenceThicknessMap,bt=Kt&&!!_.sheenColorMap,mt=Kt&&!!_.sheenRoughnessMap,pt=!!_.specularMap,Rt=!!_.specularColorMap,Gt=!!_.specularIntensityMap,B=Xt&&!!_.transmissionMap,ft=Xt&&!!_.thicknessMap,Mt=!!_.gradientMap,Ct=!!_.alphaMap,Dt=_.alphaTest>0,Ut=!!_.alphaHash,ae=!!_.extensions,wt=Ui;_.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(wt=n.toneMapping);let ve=Qt?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,qt={shaderID:ct,shaderType:_.type,shaderName:_.name,vertexShader:ie,fragmentShader:dt,defines:_.defines,customVertexShaderID:W,customFragmentShaderID:$,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:st,batching:At,batchingColor:At&&P._colorsTexture!==null,instancing:ot,instancingColor:ot&&P.instanceColor!==null,instancingMorph:ot&&P.morphTexture!==null,outputColorSpace:V===null?n.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Ie.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:St,matcap:It,envMap:ne,envMapMode:ne&&j.mapping,envMapPMREM:Qt,envMapMaxLod:Qt?ve.length-1:null,envMapSize:Qt?ve[0].width:null,aoMap:Ht,lightMap:he,bumpMap:Ee,normalMap:Te,displacementMap:Re,emissiveMap:Ge,normalMapObjectSpace:Te&&_.normalMapType===Om,normalMapTangentSpace:Te&&_.normalMapType===oa,packedNormalMap:Te&&_.normalMapType===oa&&gM(_.normalMap.format),metalnessMap:tn,roughnessMap:ke,anisotropy:N,anisotropyMap:Nt,clearcoat:C,clearcoatMap:D,clearcoatNormalMap:A,clearcoatRoughnessMap:J,diffuseRoughness:Y,diffuseRoughnessMap:_t,dispersion:et,retroreflection:lt,iridescence:ht,iridescenceMap:K,iridescenceThicknessMap:yt,sheen:Kt,sheenColorMap:bt,sheenRoughnessMap:mt,specularMap:pt,specularColorMap:Rt,specularIntensityMap:Gt,transmission:Xt,transmissionMap:B,thicknessMap:ft,gradientMap:Mt,opaque:_.transparent===!1&&_.blending===ra&&_.alphaToCoverage===!1,alphaMap:Ct,alphaTest:Dt,alphaHash:Ut,combine:_.combine,mapUv:St&&f(_.map.channel),aoMapUv:Ht&&f(_.aoMap.channel),lightMapUv:he&&f(_.lightMap.channel),bumpMapUv:Ee&&f(_.bumpMap.channel),normalMapUv:Te&&f(_.normalMap.channel),displacementMapUv:Re&&f(_.displacementMap.channel),emissiveMapUv:Ge&&f(_.emissiveMap.channel),metalnessMapUv:tn&&f(_.metalnessMap.channel),roughnessMapUv:ke&&f(_.roughnessMap.channel),anisotropyMapUv:Nt&&f(_.anisotropyMap.channel),clearcoatMapUv:D&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_t&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:K&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:mt&&f(_.sheenRoughnessMap.channel),specularMapUv:pt&&f(_.specularMap.channel),specularColorMapUv:Rt&&f(_.specularColorMap.channel),specularIntensityMapUv:Gt&&f(_.specularIntensityMap.channel),transmissionMapUv:B&&f(_.transmissionMap.channel),thicknessMapUv:ft&&f(_.thicknessMap.channel),alphaMapUv:Ct&&f(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Te||N),vertexNormals:!!O.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!O.attributes.uv&&(St||Ct),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||O.attributes.normal===void 0&&Te===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:X,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:zt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Ot=>Ot.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:wt,decodeVideoTexture:St&&_.map.isVideoTexture===!0&&Ie.getTransfer(_.map.colorSpace)===Ue,decodeVideoTextureEmissive:Ge&&_.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(_.emissiveMap.colorSpace)===Ue,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===_n,flipSided:_.side===Sn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ae&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&_.extensions.multiDraw===!0||At)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return qt.vertexUv1s=l.has(1),qt.vertexUv2s=l.has(2),qt.vertexUv3s=l.has(3),l.clear(),qt}function g(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let T in _.defines)y.push(T),y.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(x(y,_),p(y,_)),y.push(_.customProgramCacheKey),y.join()}function x(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapPMREM),_.push(y.envMapMaxLod),_.push(y.envMapSize),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.diffuseRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.numSunLights),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numSunLightShadows),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbeGrids),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function p(_,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let y=h[_.type],T;if(y){let R=Bi[y];T=jm.clone(R.uniforms)}else T=_.uniforms;return T}function S(_,y){let T=u.get(y);return T!==void 0?++T.usedTimes:(T=new pM(n,y,_,s),c.push(T),u.set(y,T)),T}function M(_){if(--_.usedTimes===0){let y=c.indexOf(_);c[y]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function b(){o.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:b}}function vM(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function _M(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function v0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function _0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,m,g,x,p){let v=n[t];return v===void 0?(v={id:h.id,object:h,geometry:f,material:m,materialVariant:a(h),groupOrder:g,renderOrder:h.renderOrder,z:x,group:p},n[t]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=m,v.materialVariant=a(h),v.groupOrder=g,v.renderOrder=h.renderOrder,v.z=x,v.group=p),t++,v}function l(h,f,m,g,x,p,v){v.reversedDepth===!0&&(x=-x);let S=o(h,f,m,g,x,p);m.transmission>0?i.push(S):m.transparent===!0?s.push(S):e.push(S)}function c(h,f,m,g,x,p){let v=o(h,f,m,g,x,p);m.transmission>0?i.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function u(h,f){e.length>1&&e.sort(h||_M),i.length>1&&i.sort(f||v0),s.length>1&&s.sort(f||v0)}function d(){for(let h=t,f=n.length;h<f;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function yM(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new _0,n.set(i,[a])):s>=r.length?(a=new _0,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function MM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new Yt};break;case"SpotLight":e={position:new z,direction:new z,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function bM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var SM=0;function wM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function EM(n){let t=new MM,e=bM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new ce,a=new ce;function o(c){let u=0,d=0,h=0,f=0,m=0,g=0,x=0,p=0,v=0,S=0,M=0,w=0,b=0,_=0,y=0,T=0;c.sort(wM);for(let P=0,F=c.length;P<F;P++){let U=c[P],O=U.color,G=U.intensity,rt=U.distance,j=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Ts?j=U.shadow.map.texture:j=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=O.r*G,d+=O.g*G,h+=O.b*G;else if(U.isSunLight){let ct=t.get(U);if(ct.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let st=U.shadow,ut=e.get(U);ut.shadowIntensity=st.intensity,ut.shadowBias=st.bias,ut.shadowNormalBias=st.normalBias,ut.shadowRadius=st.radius,ut.shadowMapSize.copy(st.mapSize).multiply(st.getFrameExtents()),i.sunShadow[m]=ut,i.sunShadowMap[m]=j;let Tt=st.getViewportCount();for(let zt=0;zt<Tt;zt++)i.sunShadowMatrix[g+zt]=st.getMatrix(zt),i.sunShadowCascade[g+zt]=st._cascadeData[zt];g+=Tt,m++}i.sun[f]=ct,f++}else if(U.isDirectionalLight){let ct=t.get(U);if(ct.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let st=U.shadow,ut=e.get(U);ut.shadowIntensity=st.intensity,ut.shadowBias=st.bias,ut.shadowNormalBias=st.normalBias,ut.shadowRadius=st.radius,ut.shadowMapSize=st.mapSize,i.directionalShadow[x]=ut,i.directionalShadowMap[x]=j,i.directionalShadowMatrix[x]=U.shadow.matrix,w++}i.directional[x]=ct,x++}else if(U.isSpotLight){let ct=t.get(U);ct.position.setFromMatrixPosition(U.matrixWorld),ct.color.copy(O).multiplyScalar(G),ct.distance=rt,ct.coneCos=Math.cos(U.angle),ct.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),ct.decay=U.decay,i.spot[v]=ct;let st=U.shadow;if(U.map&&(i.spotLightMap[y]=U.map,y++,st.updateMatrices(U),U.castShadow&&T++),i.spotLightMatrix[v]=st.matrix,U.castShadow){let ut=e.get(U);ut.shadowIntensity=st.intensity,ut.shadowBias=st.bias,ut.shadowNormalBias=st.normalBias,ut.shadowRadius=st.radius,ut.shadowMapSize=st.mapSize,i.spotShadow[v]=ut,i.spotShadowMap[v]=j,_++}v++}else if(U.isRectAreaLight){let ct=t.get(U);ct.color.copy(O).multiplyScalar(G),ct.halfWidth.set(U.width*.5,0,0),ct.halfHeight.set(0,U.height*.5,0),i.rectArea[S]=ct,S++}else if(U.isPointLight){let ct=t.get(U);if(ct.color.copy(U.color).multiplyScalar(U.intensity),ct.distance=U.distance,ct.decay=U.decay,U.castShadow){let st=U.shadow,ut=e.get(U);ut.shadowIntensity=st.intensity,ut.shadowBias=st.bias,ut.shadowNormalBias=st.normalBias,ut.shadowRadius=st.radius,ut.shadowMapSize=st.mapSize,ut.shadowCameraNear=st.camera.near,ut.shadowCameraFar=st.camera.far,i.pointShadow[p]=ut,i.pointShadowMap[p]=j,i.pointShadowMatrix[p]=U.shadow.matrix,b++}i.point[p]=ct,p++}else if(U.isHemisphereLight){let ct=t.get(U);ct.skyColor.copy(U.color).multiplyScalar(G),ct.groundColor.copy(U.groundColor).multiplyScalar(G),i.hemi[M]=ct,M++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=kt.LTC_FLOAT_1,i.rectAreaLTC2=kt.LTC_FLOAT_2):(i.rectAreaLTC1=kt.LTC_HALF_1,i.rectAreaLTC2=kt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let R=i.hash;(R.sunLength!==f||R.directionalLength!==x||R.pointLength!==p||R.spotLength!==v||R.rectAreaLength!==S||R.hemiLength!==M||R.numSunShadows!==m||R.numDirectionalShadows!==w||R.numPointShadows!==b||R.numSpotShadows!==_||R.numSpotMaps!==y)&&(i.sun.length=f,i.directional.length=x,i.spot.length=v,i.rectArea.length=S,i.point.length=p,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+y-T,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=T,R.sunLength=f,R.directionalLength=x,R.pointLength=p,R.spotLength=v,R.rectAreaLength=S,R.hemiLength=M,R.numSunShadows=m,R.numDirectionalShadows=w,R.numPointShadows=b,R.numSpotShadows=_,R.numSpotMaps=y,i.version=SM++)}function l(c,u){let d=0,h=0,f=0,m=0,g=0,x=0,p=u.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let M=c[v];if(M.isSunLight){let w=i.sun[d];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(p),d++}else if(M.isDirectionalLight){let w=i.directional[h];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),h++}else if(M.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let w=i.rectArea[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let w=i.hemi[x];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(p),x++}}}return{setup:o,setupView:l,state:i}}function y0(n){let t=new EM(n),e=[],i=[],s=[];function r(d){u.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function TM(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new y0(n),t.set(s,[o])):r>=a.length?(o=new y0(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var AM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,RM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,CM=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],IM=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],M0=new ce,Fo=new z,Kd=new z;function PM(n,t,e){let i=new vs,s=new $t,r=new $t,a=new Be,o=new Rc,l=new Cc,c={},u=e.maxTextureSize,d={[ws]:Sn,[Sn]:ws,[_n]:_n},h=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:AM,fragmentShader:RM}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let m=new Fe;m.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Le(m,h),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ar;let p=this.type;this.render=function(b,_,y){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||b.length===0)return;this.type===pm&&(fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ar);let T=n.getRenderTarget(),R=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),F=n.state;F.setBlending(or),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let U=p!==this.type;U&&_.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(G=>G.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,G=b.length;O<G;O++){let rt=b[O],j=rt.shadow;if(j===void 0){fe("WebGLShadowMap:",rt,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let ct=j.getFrameExtents();s.multiply(ct),r.copy(j.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ct.x),s.x=r.x*ct.x,j.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ct.y),s.y=r.y*ct.y,j.mapSize.y=r.y));let st=n.state.buffers.depth.getReversed();if(j.camera._reversedDepth=st,j.map===null||U===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===sa){if(rt.isPointLight){fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new hn(s.x,s.y,{format:Ts,type:Dn,minFilter:Pn,magFilter:Pn,generateMipmaps:!1}),j.map.texture.name=rt.name+".shadowMap",j.map.depthTexture=new mi(s.x,s.y,Zn),j.map.depthTexture.name=rt.name+".shadowMapDepth",j.map.depthTexture.format=Ci,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Je,j.map.depthTexture.magFilter=Je}else rt.isPointLight?(j.map=new Bo(s.x),j.map.depthTexture=new po(s.x,$n)):(j.map=new hn(s.x,s.y),j.map.depthTexture=new mi(s.x,s.y,$n)),j.map.depthTexture.name=rt.name+".shadowMap",j.map.depthTexture.format=Ci,this.type===ar?(j.map.depthTexture.compareFunction=st?Od:Fd,j.map.depthTexture.minFilter=Pn,j.map.depthTexture.magFilter=Pn):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Je,j.map.depthTexture.magFilter=Je);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let ut=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();rt.isPointLight!==!0&&j.updateMatrices(rt,y);let Tt=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:y.layers;for(let zt=0;zt<ut;zt++){let ie=j.getCamera(zt);if(rt.isPointLight){let dt=j.camera,W=j.matrix,$=rt.distance||dt.far;$!==dt.far&&(dt.far=$,dt.updateProjectionMatrix()),Fo.setFromMatrixPosition(rt.matrixWorld),dt.position.copy(Fo),Kd.copy(dt.position),Kd.add(CM[zt]),dt.up.copy(IM[zt]),dt.lookAt(Kd),dt.updateMatrixWorld(),W.makeTranslation(-Fo.x,-Fo.y,-Fo.z),M0.multiplyMatrices(dt.projectionMatrix,dt.matrixWorldInverse),j._frustum.setFromProjectionMatrix(M0,dt.coordinateSystem,dt.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)n.setRenderTarget(j.map,zt),n.clear();else{zt===0&&(n.setRenderTarget(j.map),n.clear());let dt=j.getViewport(zt);a.set(r.x*dt.x,r.y*dt.y,r.x*dt.z,r.y*dt.w),F.viewport(a)}i=j.getFrustum(zt),M(_,y,ie,rt,Tt,this.type)}j.isPointLightShadow!==!0&&this.type===sa&&v(j,y),j.needsUpdate=!1}p=this.type,x.needsUpdate=!1,n.setRenderTarget(T,R,P)};function v(b,_){let y=t.update(g);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new hn(s.x,s.y,{format:Ts,type:Dn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(_,null,y,h,g,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(_,null,y,f,g,null)}function S(b,_,y,T){let R=null,P=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)R=P;else if(R=y.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let F=R.uuid,U=_.uuid,O=c[F];O===void 0&&(O={},c[F]=O);let G=O[U];G===void 0&&(G=R.clone(),O[U]=G,_.addEventListener("dispose",w)),R=G}if(R.visible=_.visible,R.wireframe=_.wireframe,T===sa?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:d[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=n.properties.get(R);F.light=y}return R}function M(b,_,y,T,R,P){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&P===sa)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let O=t.update(b),G=b.material;if(Array.isArray(G)){let rt=O.groups;for(let j=0,ct=rt.length;j<ct;j++){let st=rt[j],ut=G[st.materialIndex];if(ut&&ut.visible){let Tt=S(b,ut,T,P);b.onBeforeShadow(n,b,_,y,O,Tt,st),n.renderBufferDirect(y,null,O,Tt,b,st),b.onAfterShadow(n,b,_,y,O,Tt,st)}}}else if(G.visible){let rt=S(b,G,T,P);b.onBeforeShadow(n,b,_,y,O,rt,null),n.renderBufferDirect(y,null,O,rt,b,null),b.onAfterShadow(n,b,_,y,O,rt,null)}}let U=b.children;for(let O=0,G=U.length;O<G;O++)M(U[O],_,y,T,R,P)}function w(b){b.target.removeEventListener("dispose",w);for(let y in c){let T=c[y],R=b.target.uuid;R in T&&(T[R].dispose(),delete T[R])}}}function LM(n,t){function e(){let B=!1,ft=new Be,Mt=null,Ct=new Be(0,0,0,0);return{setMask:function(Dt){Mt!==Dt&&!B&&(n.colorMask(Dt,Dt,Dt,Dt),Mt=Dt)},setLocked:function(Dt){B=Dt},setClear:function(Dt,Ut,ae,wt,ve){ve===!0&&(Dt*=wt,Ut*=wt,ae*=wt),ft.set(Dt,Ut,ae,wt),Ct.equals(ft)===!1&&(n.clearColor(Dt,Ut,ae,wt),Ct.copy(ft))},reset:function(){B=!1,Mt=null,Ct.set(-1,0,0,0)}}}function i(){let B=!1,ft=!1,Mt=null,Ct=null,Dt=null;return{setReversed:function(Ut){if(ft!==Ut){let ae=t.get("EXT_clip_control");Ut?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT),ft=Ut;let wt=Dt;Dt=null,this.setClear(wt)}},getReversed:function(){return ft},setTest:function(Ut){Ut?X(n.DEPTH_TEST):ot(n.DEPTH_TEST)},setMask:function(Ut){Mt!==Ut&&!B&&(n.depthMask(Ut),Mt=Ut)},setFunc:function(Ut){if(ft&&(Ut=Ym[Ut]),Ct!==Ut){switch(Ut){case oc:n.depthFunc(n.NEVER);break;case lc:n.depthFunc(n.ALWAYS);break;case cc:n.depthFunc(n.LESS);break;case Yr:n.depthFunc(n.LEQUAL);break;case hc:n.depthFunc(n.EQUAL);break;case uc:n.depthFunc(n.GEQUAL);break;case dc:n.depthFunc(n.GREATER);break;case fc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ct=Ut}},setLocked:function(Ut){B=Ut},setClear:function(Ut){Dt!==Ut&&(Dt=Ut,ft&&(Ut=1-Ut),n.clearDepth(Ut))},reset:function(){B=!1,Mt=null,Ct=null,Dt=null,ft=!1}}}function s(){let B=!1,ft=null,Mt=null,Ct=null,Dt=null,Ut=null,ae=null,wt=null,ve=null;return{setTest:function(qt){B||(qt?X(n.STENCIL_TEST):ot(n.STENCIL_TEST))},setMask:function(qt){ft!==qt&&!B&&(n.stencilMask(qt),ft=qt)},setFunc:function(qt,Ot,ye){(Mt!==qt||Ct!==Ot||Dt!==ye)&&(n.stencilFunc(qt,Ot,ye),Mt=qt,Ct=Ot,Dt=ye)},setOp:function(qt,Ot,ye){(Ut!==qt||ae!==Ot||wt!==ye)&&(n.stencilOp(qt,Ot,ye),Ut=qt,ae=Ot,wt=ye)},setLocked:function(qt){B=qt},setClear:function(qt){ve!==qt&&(n.clearStencil(qt),ve=qt)},reset:function(){B=!1,ft=null,Mt=null,Ct=null,Dt=null,Ut=null,ae=null,wt=null,ve=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,m=[],g=null,x=!1,p=null,v=null,S=null,M=null,w=null,b=null,_=null,y=new Yt(0,0,0),T=0,R=!1,P=null,F=null,U=null,O=null,G=null,rt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ct=0,st=n.getParameter(n.VERSION);st.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(st)[1]),j=ct>=1):st.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),j=ct>=2);let ut=null,Tt={},zt=n.getParameter(n.SCISSOR_BOX),ie=n.getParameter(n.VIEWPORT),dt=new Be().fromArray(zt),W=new Be().fromArray(ie);function $(B,ft,Mt,Ct){let Dt=new Uint8Array(4),Ut=n.createTexture();n.bindTexture(B,Ut),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ae=0;ae<Mt;ae++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(ft,0,n.RGBA,1,1,Ct,0,n.RGBA,n.UNSIGNED_BYTE,Dt):n.texImage2D(ft+ae,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Dt);return Ut}let V={};V[n.TEXTURE_2D]=$(n.TEXTURE_2D,n.TEXTURE_2D,1),V[n.TEXTURE_CUBE_MAP]=$(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[n.TEXTURE_2D_ARRAY]=$(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),V[n.TEXTURE_3D]=$(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),X(n.DEPTH_TEST),a.setFunc(Yr),Te(!1),Re(xd),X(n.CULL_FACE),he(or);function X(B){u[B]!==!0&&(n.enable(B),u[B]=!0)}function ot(B){u[B]!==!1&&(n.disable(B),u[B]=!1)}function At(B,ft){return B===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===ft&&h[n.READ_FRAMEBUFFER]===ft?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ft),h[n.DRAW_FRAMEBUFFER]=ft,h[n.READ_FRAMEBUFFER]=ft,!0):h[B]===ft?!1:(n.bindFramebuffer(B,ft),h[B]=ft,!0)}function St(B){return B===n.FRAMEBUFFER&&(B=n.DRAW_FRAMEBUFFER),h[B]||null}function It(B,ft){let Mt=m,Ct=!1;if(B){Mt=f.get(ft),Mt===void 0&&(Mt=[],f.set(ft,Mt));let Dt=B.textures;if(Mt.length!==Dt.length||Mt[0]!==n.COLOR_ATTACHMENT0){for(let Ut=0,ae=Dt.length;Ut<ae;Ut++)Mt[Ut]=n.COLOR_ATTACHMENT0+Ut;Mt.length=Dt.length,Ct=!0}}else Mt[0]!==n.BACK&&(Mt[0]=n.BACK,Ct=!0);Ct&&n.drawBuffers(Mt)}function ne(B){return g!==B?(n.useProgram(B),g=B,!0):!1}let Qt={[lr]:n.FUNC_ADD,[gm]:n.FUNC_SUBTRACT,[xm]:n.FUNC_REVERSE_SUBTRACT};Qt[vm]=n.MIN,Qt[_m]=n.MAX;let Ht={[ym]:n.ZERO,[Mm]:n.ONE,[bm]:n.SRC_COLOR,[yd]:n.SRC_ALPHA,[Rm]:n.SRC_ALPHA_SATURATE,[Tm]:n.DST_COLOR,[wm]:n.DST_ALPHA,[Sm]:n.ONE_MINUS_SRC_COLOR,[Md]:n.ONE_MINUS_SRC_ALPHA,[Am]:n.ONE_MINUS_DST_COLOR,[Em]:n.ONE_MINUS_DST_ALPHA,[Cm]:n.CONSTANT_COLOR,[Im]:n.ONE_MINUS_CONSTANT_COLOR,[Pm]:n.CONSTANT_ALPHA,[Lm]:n.ONE_MINUS_CONSTANT_ALPHA};function he(B,ft,Mt,Ct,Dt,Ut,ae,wt,ve,qt){if(B===or){x===!0&&(ot(n.BLEND),x=!1);return}if(x===!1&&(X(n.BLEND),x=!0),B!==mm){if(B!==p||qt!==R){if((v!==lr||w!==lr)&&(n.blendEquation(n.FUNC_ADD),v=lr,w=lr),qt)switch(B){case ra:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ji:n.blendFunc(n.ONE,n.ONE);break;case vd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _d:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:de("WebGLState: Invalid blending: ",B);break}else switch(B){case ra:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ji:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case vd:de("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _d:de("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:de("WebGLState: Invalid blending: ",B);break}S=null,M=null,b=null,_=null,y.set(0,0,0),T=0,p=B,R=qt}return}Dt=Dt||ft,Ut=Ut||Mt,ae=ae||Ct,(ft!==v||Dt!==w)&&(n.blendEquationSeparate(Qt[ft],Qt[Dt]),v=ft,w=Dt),(Mt!==S||Ct!==M||Ut!==b||ae!==_)&&(n.blendFuncSeparate(Ht[Mt],Ht[Ct],Ht[Ut],Ht[ae]),S=Mt,M=Ct,b=Ut,_=ae),(wt.equals(y)===!1||ve!==T)&&(n.blendColor(wt.r,wt.g,wt.b,ve),y.copy(wt),T=ve),p=B,R=!1}function Ee(B,ft){B.side===_n?ot(n.CULL_FACE):X(n.CULL_FACE);let Mt=B.side===Sn;ft&&(Mt=!Mt),Te(Mt),B.blending===ra&&B.transparent===!1?he(or):he(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ct=B.stencilWrite;o.setTest(Ct),Ct&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),tn(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?X(n.SAMPLE_ALPHA_TO_COVERAGE):ot(n.SAMPLE_ALPHA_TO_COVERAGE)}function Te(B){P!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),P=B)}function Re(B){B!==dm?(X(n.CULL_FACE),B!==F&&(B===xd?n.cullFace(n.BACK):B===fm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ot(n.CULL_FACE),F=B}function Ge(B){B!==U&&(j&&n.lineWidth(B),U=B)}function tn(B,ft,Mt){B?(X(n.POLYGON_OFFSET_FILL),(O!==ft||G!==Mt)&&(O=ft,G=Mt,a.getReversed()&&(ft=-ft,Mt=-Mt),n.polygonOffset(ft,Mt))):ot(n.POLYGON_OFFSET_FILL)}function ke(B){B?X(n.SCISSOR_TEST):ot(n.SCISSOR_TEST)}function N(B){B===void 0&&(B=n.TEXTURE0+rt-1),ut!==B&&(n.activeTexture(B),ut=B)}function C(B,ft,Mt){Mt===void 0&&(ut===null?Mt=n.TEXTURE0+rt-1:Mt=ut);let Ct=Tt[Mt];Ct===void 0&&(Ct={type:void 0,texture:void 0},Tt[Mt]=Ct),(Ct.type!==B||Ct.texture!==ft)&&(ut!==Mt&&(n.activeTexture(Mt),ut=Mt),n.bindTexture(B,ft||V[B]),Ct.type=B,Ct.texture=ft)}function Y(){let B=Tt[ut];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function et(){try{n.compressedTexImage2D(...arguments)}catch(B){de("WebGLState:",B)}}function lt(){try{n.compressedTexImage3D(...arguments)}catch(B){de("WebGLState:",B)}}function ht(){try{n.texSubImage2D(...arguments)}catch(B){de("WebGLState:",B)}}function Kt(){try{n.texSubImage3D(...arguments)}catch(B){de("WebGLState:",B)}}function Xt(){try{n.compressedTexSubImage2D(...arguments)}catch(B){de("WebGLState:",B)}}function Nt(){try{n.compressedTexSubImage3D(...arguments)}catch(B){de("WebGLState:",B)}}function D(){try{n.texStorage2D(...arguments)}catch(B){de("WebGLState:",B)}}function A(){try{n.texStorage3D(...arguments)}catch(B){de("WebGLState:",B)}}function J(){try{n.texImage2D(...arguments)}catch(B){de("WebGLState:",B)}}function _t(){try{n.texImage3D(...arguments)}catch(B){de("WebGLState:",B)}}function K(B){return d[B]!==void 0?d[B]:n.getParameter(B)}function yt(B,ft){d[B]!==ft&&(n.pixelStorei(B,ft),d[B]=ft)}function bt(B){dt.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),dt.copy(B))}function mt(B){W.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),W.copy(B))}function pt(B,ft){let Mt=c.get(ft);Mt===void 0&&(Mt=new WeakMap,c.set(ft,Mt));let Ct=Mt.get(B);Ct===void 0&&(Ct=n.getUniformBlockIndex(ft,B.name),n.uniformBlockBinding(ft,Ct,Ct),Mt.set(B,Ct))}function Rt(B,ft,Mt){let Dt=c.get(ft).get(B);l[Dt]!==Mt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Dt,Mt),l[Dt]=Mt)}function Gt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},ut=null,Tt={},h={},l={},f=new WeakMap,m=[],g=null,x=!1,p=null,v=null,S=null,M=null,w=null,b=null,_=null,y=new Yt(0,0,0),T=0,R=!1,P=null,F=null,U=null,O=null,G=null,dt.set(0,0,n.canvas.width,n.canvas.height),W.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:X,disable:ot,bindFramebuffer:At,getBoundFramebuffer:St,drawBuffers:It,useProgram:ne,setBlending:he,setMaterial:Ee,setFlipSided:Te,setCullFace:Re,setLineWidth:Ge,setPolygonOffset:tn,setScissorTest:ke,activeTexture:N,bindTexture:C,unbindTexture:Y,compressedTexImage2D:et,compressedTexImage3D:lt,texImage2D:J,texImage3D:_t,pixelStorei:yt,getParameter:K,updateUBOMapping:pt,uniformBlockBinding:Rt,texStorage2D:D,texStorage3D:A,texSubImage2D:ht,texSubImage3D:Kt,compressedTexSubImage2D:Xt,compressedTexSubImage3D:Nt,scissor:bt,viewport:mt,reset:Gt}}function DM(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $t,u=new WeakMap,d=new Set,h,f=new WeakMap,m=new Set,g=new FinalizationRegistry(D=>m.delete(D)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,A){return x?new OffscreenCanvas(D,A):eo("canvas")}function v(D,A,J){let _t=1,K=Nt(D);if((K.width>J||K.height>J)&&(_t=J/Math.max(K.width,K.height)),_t<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let yt=Math.floor(_t*K.width),bt=Math.floor(_t*K.height);h===void 0&&(h=p(yt,bt));let mt=A?p(yt,bt):h;return mt.width=yt,mt.height=bt,mt.getContext("2d").drawImage(D,0,0,yt,bt),fe("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+yt+"x"+bt+")."),mt}else return"data"in D&&fe("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),D;return D}function S(D){return D.type===Zn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function M(D){n.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(D,A,J,_t,K,yt=!1){if(D!==null){if(n[D]!==void 0)return n[D];fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let bt;_t&&(bt=t.get("EXT_texture_norm16"),bt||fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let mt=A;if(A===n.RED&&(J===n.FLOAT&&(mt=n.R32F),J===n.HALF_FLOAT&&(mt=n.R16F),J===n.UNSIGNED_BYTE&&(mt=n.R8),J===n.UNSIGNED_SHORT&&bt&&(mt=bt.R16_EXT),J===n.SHORT&&bt&&(mt=bt.R16_SNORM_EXT)),A===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(mt=n.R8UI),J===n.UNSIGNED_SHORT&&(mt=n.R16UI),J===n.UNSIGNED_INT&&(mt=n.R32UI),J===n.BYTE&&(mt=n.R8I),J===n.SHORT&&(mt=n.R16I),J===n.INT&&(mt=n.R32I)),A===n.RG&&(J===n.FLOAT&&(mt=n.RG32F),J===n.HALF_FLOAT&&(mt=n.RG16F),J===n.UNSIGNED_BYTE&&(mt=n.RG8),J===n.UNSIGNED_SHORT&&bt&&(mt=bt.RG16_EXT),J===n.SHORT&&bt&&(mt=bt.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(mt=n.RG8UI),J===n.UNSIGNED_SHORT&&(mt=n.RG16UI),J===n.UNSIGNED_INT&&(mt=n.RG32UI),J===n.BYTE&&(mt=n.RG8I),J===n.SHORT&&(mt=n.RG16I),J===n.INT&&(mt=n.RG32I)),A===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(mt=n.RGB8UI),J===n.UNSIGNED_SHORT&&(mt=n.RGB16UI),J===n.UNSIGNED_INT&&(mt=n.RGB32UI),J===n.BYTE&&(mt=n.RGB8I),J===n.SHORT&&(mt=n.RGB16I),J===n.INT&&(mt=n.RGB32I)),A===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(mt=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(mt=n.RGBA16UI),J===n.UNSIGNED_INT&&(mt=n.RGBA32UI),J===n.BYTE&&(mt=n.RGBA8I),J===n.SHORT&&(mt=n.RGBA16I),J===n.INT&&(mt=n.RGBA32I)),A===n.RGB&&(J===n.UNSIGNED_SHORT&&bt&&(mt=bt.RGB16_EXT),J===n.SHORT&&bt&&(mt=bt.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&(mt=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(mt=n.R11F_G11F_B10F)),A===n.RGBA){let pt=yt?to:Ie.getTransfer(K);J===n.FLOAT&&(mt=n.RGBA32F),J===n.HALF_FLOAT&&(mt=n.RGBA16F),J===n.UNSIGNED_BYTE&&(mt=pt===Ue?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&bt&&(mt=bt.RGBA16_EXT),J===n.SHORT&&bt&&(mt=bt.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&(mt=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(mt=n.RGB5_A1)}return(mt===n.R16F||mt===n.R32F||mt===n.RG16F||mt===n.RG32F||mt===n.RGBA16F||mt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function _(D,A){let J;return D?A===null||A===$n||A===hr?J=n.DEPTH24_STENCIL8:A===Zn?J=n.DEPTH32F_STENCIL8:A===aa&&(J=n.DEPTH24_STENCIL8,fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===$n||A===hr?J=n.DEPTH_COMPONENT24:A===Zn?J=n.DEPTH_COMPONENT32F:A===aa&&(J=n.DEPTH_COMPONENT16),J}function y(D,A){return S(D)===!0||D.isFramebufferTexture&&D.minFilter!==Je&&D.minFilter!==Pn?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function T(D){let A=new WeakRef(D);i.get(D).__ref=A,m.add(A),g.register(D,A,A)}function R(D){let A=i.get(D).__ref;A!==void 0&&(m.delete(A),g.unregister(A))}function P(D){U(D.target)}function F(D){O(D.target)}function U(D){D.removeEventListener("dispose",P),R(D),rt(D),D.isVideoTexture&&u.delete(D),D.isHTMLTexture&&d.delete(D)}function O(D){D.removeEventListener("dispose",F),R(D),ct(D)}function G(){for(let D of m){let A=D.deref();A!==void 0&&(A.isRenderTarget===!0?O(A):U(A))}m.clear(),d.clear()}function rt(D){let A=i.get(D);if(A.__webglInit===void 0)return;let J=D.source,_t=f.get(J);if(_t){let K=_t[A.__cacheKey];K.usedTimes--,K.usedTimes===0&&j(D),Object.keys(_t).length===0&&f.delete(J)}i.remove(D)}function j(D){let A=i.get(D);n.deleteTexture(A.__webglTexture);let J=D.source,_t=f.get(J);delete _t[A.__cacheKey],a.memory.textures--}function ct(D){let A=i.get(D);A.__depthDisposeCallback&&A.__depthDisposeCallback();let J=D.depthTexture;if(J&&J.renderTarget===D&&U(J),D.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(A.__webglFramebuffer[K]))for(let yt=0;yt<A.__webglFramebuffer[K].length;yt++)n.deleteFramebuffer(A.__webglFramebuffer[K][yt]);else n.deleteFramebuffer(A.__webglFramebuffer[K]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[K])}else{if(Array.isArray(A.__webglFramebuffer))for(let K=0;K<A.__webglFramebuffer.length;K++)n.deleteFramebuffer(A.__webglFramebuffer[K]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let K=0;K<A.__webglColorRenderbuffer.length;K++)A.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[K]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let _t=D.textures;for(let K=0,yt=_t.length;K<yt;K++){let bt=i.get(_t[K]);bt.__webglTexture&&(n.deleteTexture(bt.__webglTexture),a.memory.textures--),i.remove(_t[K])}i.remove(D)}let st=0;function ut(){st=0}function Tt(){return st}function zt(D){st=D}function ie(){let D=st;return D>=s.maxTextures&&fe("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),st+=1,D}function dt(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.mipmapsAutoUpdate),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function W(D,A){let J=i.get(D);if(D.isVideoTexture&&Kt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&J.__version!==D.version){let _t=D.image;if(_t===null)fe("WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)fe("WebGLRenderer: Texture marked for update but image is incomplete");else{he(J,D,A);return}}else D.isExternalTexture&&(J.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+A)}function $(D,A){let J=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){he(J,D,A);return}else D.isExternalTexture&&(J.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+A)}function V(D,A){let J=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){he(J,D,A);return}e.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+A)}function X(D,A){let J=i.get(D);if(D.version>0&&J.__version!==D.version){Ee(J,D,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+A)}let ot={[$r]:n.REPEAT,[Ti]:n.CLAMP_TO_EDGE,[pc]:n.MIRRORED_REPEAT},At={[Je]:n.NEAREST,[Vc]:n.NEAREST_MIPMAP_NEAREST,[Cd]:n.NEAREST_MIPMAP_LINEAR,[Pn]:n.LINEAR,[Um]:n.LINEAR_MIPMAP_NEAREST,[cr]:n.LINEAR_MIPMAP_LINEAR},St={[km]:n.NEVER,[Bd]:n.ALWAYS,[zm]:n.LESS,[Fd]:n.LEQUAL,[Hm]:n.EQUAL,[Od]:n.GEQUAL,[Gm]:n.GREATER,[Vm]:n.NOTEQUAL};function It(D,A){let J=A.magFilter,_t=A.minFilter;if(A.type===Zn&&A.format!==Ci&&A.format!==Fi&&t.has("OES_texture_float_linear")===!1&&((J!==Je||_t!==Je&&_t!==Vc)&&Ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=Je,_t=_t!==Je&&_t!==Pn&&A.mipmaps.length>0?Vc:Je),n.texParameteri(D,n.TEXTURE_WRAP_S,ot[A.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,ot[A.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,ot[A.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,At[J]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,At[_t]),A.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,St[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Je||A.minFilter!==Cd&&A.minFilter!==cr||A.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function ne(D,A){let J=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",P),T(A));let _t=A.source,K=f.get(_t);K===void 0&&(K={},f.set(_t,K));let yt=dt(A);if(yt!==D.__cacheKey){K[yt]===void 0&&(K[yt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,J=!0),K[yt].usedTimes++;let bt=K[D.__cacheKey];bt!==void 0&&(K[D.__cacheKey].usedTimes--,bt.usedTimes===0&&j(A)),D.__cacheKey=yt,D.__webglTexture=K[yt].texture}return J}function Qt(D,A,J){return Math.floor(Math.floor(D/J)/A)}function Ht(D,A,J,_t){let yt=D.updateRanges;if(yt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,J,_t,A.data);else{yt.sort((Gt,B)=>Gt.start-B.start);let bt=0;for(let Gt=1;Gt<yt.length;Gt++){let B=yt[bt],ft=yt[Gt],Mt=B.start+B.count,Ct=Qt(ft.start,A.width,4),Dt=Qt(B.start,A.width,4);ft.start<=Mt+1&&Ct===Dt&&Qt(ft.start+ft.count-1,A.width,4)===Ct?B.count=Math.max(B.count,ft.start+ft.count-B.start):(++bt,yt[bt]=ft)}yt.length=bt+1;let mt=e.getParameter(n.UNPACK_ROW_LENGTH),pt=e.getParameter(n.UNPACK_SKIP_PIXELS),Rt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let Gt=0,B=yt.length;Gt<B;Gt++){let ft=yt[Gt],Mt=Math.floor(ft.start/4),Ct=Math.ceil(ft.count/4),Dt=Mt%A.width,Ut=Math.floor(Mt/A.width),ae=Ct,wt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Dt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(n.TEXTURE_2D,0,Dt,Ut,ae,wt,J,_t,A.data)}D.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,mt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Rt)}}function he(D,A,J){let _t=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(_t=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(_t=n.TEXTURE_3D);let K=ne(D,A),yt=A.source;e.bindTexture(_t,D.__webglTexture,n.TEXTURE0+J);let bt=i.get(yt);if(yt.version!==bt.__version||K===!0){if(e.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let wt=Ie.getPrimaries(Ie.workingColorSpace),ve=A.colorSpace===ts?null:Ie.getPrimaries(A.colorSpace),qt=A.colorSpace===ts||wt===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let pt=v(A.image,!1,s.maxTextureSize);pt=Xt(A,pt);let Rt=r.convert(A.format,A.colorSpace),Gt=r.convert(A.type),B=b(A.internalFormat,Rt,Gt,A.normalized,A.colorSpace,A.isVideoTexture);It(_t,A);let ft,Mt=A.mipmaps,Ct=A.isVideoTexture!==!0,Dt=bt.__version===void 0||K===!0,Ut=yt.dataReady,ae=y(A,pt);if(A.isDepthTexture)B=_(A.format===Fi,A.type),Dt&&(Ct?e.texStorage2D(n.TEXTURE_2D,1,B,pt.width,pt.height):e.texImage2D(n.TEXTURE_2D,0,B,pt.width,pt.height,0,Rt,Gt,null));else if(A.isDataTexture)if(Mt.length>0){Ct&&Dt&&e.texStorage2D(n.TEXTURE_2D,ae,B,Mt[0].width,Mt[0].height);for(let wt=0,ve=Mt.length;wt<ve;wt++)ft=Mt[wt],Ct?Ut&&e.texSubImage2D(n.TEXTURE_2D,wt,0,0,ft.width,ft.height,Rt,Gt,ft.data):e.texImage2D(n.TEXTURE_2D,wt,B,ft.width,ft.height,0,Rt,Gt,ft.data);A.generateMipmaps=!1}else Ct?(Dt&&e.texStorage2D(n.TEXTURE_2D,ae,B,pt.width,pt.height),Ut&&Ht(A,pt,Rt,Gt)):e.texImage2D(n.TEXTURE_2D,0,B,pt.width,pt.height,0,Rt,Gt,pt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ct&&Dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ae,B,Mt[0].width,Mt[0].height,pt.depth);for(let wt=0,ve=Mt.length;wt<ve;wt++)if(ft=Mt[wt],A.format!==gi)if(Rt!==null)if(Ct){if(Ut)if(A.layerUpdates.size>0){let qt=Wd(ft.width,ft.height,A.format,A.type);for(let Ot of A.layerUpdates){let ye=ft.data.subarray(Ot*qt/ft.data.BYTES_PER_ELEMENT,(Ot+1)*qt/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,wt,0,0,Ot,ft.width,ft.height,1,Rt,ye)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,wt,0,0,0,ft.width,ft.height,pt.depth,Rt,ft.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,wt,B,ft.width,ft.height,pt.depth,0,ft.data,0,0);else fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?Ut&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,wt,0,0,0,ft.width,ft.height,pt.depth,Rt,Gt,ft.data):e.texImage3D(n.TEXTURE_2D_ARRAY,wt,B,ft.width,ft.height,pt.depth,0,Rt,Gt,ft.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Ct&&Dt&&e.texStorage2D(n.TEXTURE_2D,ae,B,Mt[0].width,Mt[0].height);for(let wt=0,ve=Mt.length;wt<ve;wt++)ft=Mt[wt],A.format!==gi?Rt!==null?Ct?Ut&&e.compressedTexSubImage2D(n.TEXTURE_2D,wt,0,0,ft.width,ft.height,Rt,ft.data):e.compressedTexImage2D(n.TEXTURE_2D,wt,B,ft.width,ft.height,0,ft.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?Ut&&e.texSubImage2D(n.TEXTURE_2D,wt,0,0,ft.width,ft.height,Rt,Gt,ft.data):e.texImage2D(n.TEXTURE_2D,wt,B,ft.width,ft.height,0,Rt,Gt,ft.data)}else if(A.isDataArrayTexture)if(Ct){if(Dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ae,B,pt.width,pt.height,pt.depth),Ut)if(A.layerUpdates.size>0){let wt=Wd(pt.width,pt.height,A.format,A.type);for(let ve of A.layerUpdates){let qt=pt.data.subarray(ve*wt/pt.data.BYTES_PER_ELEMENT,(ve+1)*wt/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ve,pt.width,pt.height,1,Rt,Gt,qt)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Rt,Gt,pt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,B,pt.width,pt.height,pt.depth,0,Rt,Gt,pt.data);else if(A.isData3DTexture)Ct?(Dt&&e.texStorage3D(n.TEXTURE_3D,ae,B,pt.width,pt.height,pt.depth),Ut&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Rt,Gt,pt.data)):e.texImage3D(n.TEXTURE_3D,0,B,pt.width,pt.height,pt.depth,0,Rt,Gt,pt.data);else if(A.isFramebufferTexture){if(Dt)if(Ct)e.texStorage2D(n.TEXTURE_2D,ae,B,pt.width,pt.height);else{let wt=pt.width,ve=pt.height;for(let qt=0;qt<ae;qt++)e.texImage2D(n.TEXTURE_2D,qt,B,wt,ve,0,Rt,Gt,null),wt>>=1,ve>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let wt=n.canvas;if(wt.getAttribute("content")!=="drawable"&&wt.setAttribute("content","drawable"),pt.hasAttribute("drawable")||pt.setAttribute("drawable",""),pt.parentNode!==wt){wt.appendChild(pt),d.add(A),wt.onpaint=ye=>{let ze=ye.changedElements;for(let ti of d)ze.includes(ti.image)&&(ti.needsUpdate=!0)},wt.requestPaint();return}let ve;try{ve=wt.getElementImageDefaultSize(pt)}catch(ye){if(ye.name!=="InvalidStateError")throw ye;wt.requestPaint();return}let qt=Math.ceil(ve.width),Ot=Math.ceil(ve.height);if(qt===0||Ot===0)return;(Dt||D.__width!==qt||D.__height!==Ot)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,qt,Ot,0,n.RGBA,n.UNSIGNED_BYTE,null),D.__width=qt,D.__height=Ot),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,pt,{width:qt,height:Ot}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(Ct&&Dt){let wt=Nt(Mt[0]);e.texStorage2D(n.TEXTURE_2D,ae,B,wt.width,wt.height)}for(let wt=0,ve=Mt.length;wt<ve;wt++)ft=Mt[wt],Ct?Ut&&e.texSubImage2D(n.TEXTURE_2D,wt,0,0,Rt,Gt,ft):e.texImage2D(n.TEXTURE_2D,wt,B,Rt,Gt,ft);A.generateMipmaps=!1}else if(Ct){if(Dt){let wt=Nt(pt);e.texStorage2D(n.TEXTURE_2D,ae,B,wt.width,wt.height)}Ut&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Rt,Gt,pt)}else e.texImage2D(n.TEXTURE_2D,0,B,Rt,Gt,pt);S(A)&&A.mipmapsAutoUpdate===!0&&M(_t),bt.__version=yt.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Ee(D,A,J){if(A.image.length!==6)return;let _t=ne(D,A),K=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+J);let yt=i.get(K);if(K.version!==yt.__version||_t===!0){e.activeTexture(n.TEXTURE0+J);let bt=Ie.getPrimaries(Ie.workingColorSpace),mt=A.colorSpace===ts?null:Ie.getPrimaries(A.colorSpace),pt=A.colorSpace===ts||bt===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let Rt=A.isCompressedTexture||A.image[0].isCompressedTexture,Gt=A.image[0]&&A.image[0].isDataTexture,B=[];for(let Ot=0;Ot<6;Ot++)!Rt&&!Gt?B[Ot]=v(A.image[Ot],!0,s.maxCubemapSize):B[Ot]=Gt?A.image[Ot].image:A.image[Ot],B[Ot]=Xt(A,B[Ot]);let ft=B[0],Mt=r.convert(A.format,A.colorSpace),Ct=r.convert(A.type),Dt=b(A.internalFormat,Mt,Ct,A.normalized,A.colorSpace),Ut=A.isVideoTexture!==!0,ae=yt.__version===void 0||_t===!0,wt=K.dataReady,ve=y(A,ft);It(n.TEXTURE_CUBE_MAP,A);let qt;if(A.isDepthTexture){if(Dt=_(A.format===Fi,A.type),ae)if(Ut)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Dt,ft.width,ft.height);else for(let Ot=0;Ot<6;Ot++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Dt,ft.width,ft.height,0,Mt,Ct,null)}else if(Rt){Ut&&ae&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ve,Dt,ft.width,ft.height);for(let Ot=0;Ot<6;Ot++){qt=B[Ot].mipmaps;for(let ye=0;ye<qt.length;ye++){let ze=qt[ye];A.format!==gi?Mt!==null?Ut?wt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ye,0,0,ze.width,ze.height,Mt,ze.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ye,Dt,ze.width,ze.height,0,ze.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ye,0,0,ze.width,ze.height,Mt,Ct,ze.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ye,Dt,ze.width,ze.height,0,Mt,Ct,ze.data)}}}else{if(qt=A.mipmaps,Ut&&ae){qt.length>0&&ve++;let Ot=Nt(B[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ve,Dt,Ot.width,Ot.height)}for(let Ot=0;Ot<6;Ot++)if(Gt){Ut?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,B[Ot].width,B[Ot].height,Mt,Ct,B[Ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Dt,B[Ot].width,B[Ot].height,0,Mt,Ct,B[Ot].data);for(let ye=0;ye<qt.length;ye++){let ti=qt[ye].image[Ot].image;Ut?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ye+1,0,0,ti.width,ti.height,Mt,Ct,ti.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ye+1,Dt,ti.width,ti.height,0,Mt,Ct,ti.data)}}else{Ut?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,Mt,Ct,B[Ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Dt,Mt,Ct,B[Ot]);for(let ye=0;ye<qt.length;ye++){let ze=qt[ye];Ut?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ye+1,0,0,Mt,Ct,ze.image[Ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,ye+1,Dt,Mt,Ct,ze.image[Ot])}}}S(A)&&A.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),yt.__version=K.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Te(D,A,J,_t,K,yt){let bt=r.convert(J.format,J.colorSpace),mt=r.convert(J.type),pt=b(J.internalFormat,bt,mt,J.normalized,J.colorSpace),Rt=i.get(A),Gt=i.get(J);if(Gt.__renderTarget=A,!Rt.__hasExternalTextures){let B=Math.max(1,A.width>>yt),ft=Math.max(1,A.height>>yt);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?e.texImage3D(K,yt,pt,B,ft,A.depth,0,bt,mt,null):e.texImage2D(K,yt,pt,B,ft,0,bt,mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),ht(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,K,Gt.__webglTexture,0,lt(A)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,_t,K,Gt.__webglTexture,yt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Re(D,A,J){if(n.bindRenderbuffer(n.RENDERBUFFER,D),A.depthBuffer){let _t=A.depthTexture,K=_t&&_t.isDepthTexture?_t.type:null,yt=_(A.stencilBuffer,K),bt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ht(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt(A),yt,A.width,A.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt(A),yt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,yt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,D)}else{let _t=A.textures;for(let K=0;K<_t.length;K++){let yt=_t[K],bt=r.convert(yt.format,yt.colorSpace),mt=r.convert(yt.type),pt=b(yt.internalFormat,bt,mt,yt.normalized,yt.colorSpace);ht(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt(A),pt,A.width,A.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt(A),pt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,pt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ge(D,A,J){let _t=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=i.get(A.depthTexture);K.__renderTarget=A;let yt=_t?A.depthTexture.image[0]:A.depthTexture.image;(!K.__webglTexture||yt.width!==A.width||yt.height!==A.height)&&(yt.width=A.width,yt.height=A.height,A.depthTexture.needsUpdate=!0),_t?X(A.depthTexture,0):W(A.depthTexture,0);let bt=K.__webglTexture,mt=lt(A),pt=_t?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,Rt=A.depthTexture.format===Fi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ci)ht(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Rt,pt,bt,0,mt):n.framebufferTexture2D(n.FRAMEBUFFER,Rt,pt,bt,0);else if(A.depthTexture.format===Fi)ht(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Rt,pt,bt,0,mt):n.framebufferTexture2D(n.FRAMEBUFFER,Rt,pt,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tn(D){let A=i.get(D),J=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let _t=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),_t){let K=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,_t.removeEventListener("dispose",K)};_t.addEventListener("dispose",K),A.__depthDisposeCallback=K}A.__boundDepthTexture=_t}if(D.depthTexture&&!A.__autoAllocateDepthBuffer)if(J)for(let _t=0;_t<6;_t++)Ge(A.__webglFramebuffer[_t],D,_t);else D.texture.mipmaps.length>0?Ge(A.__webglFramebuffer[0],D,0):Ge(A.__webglFramebuffer,D,0);else if(J){A.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[_t]),A.__webglDepthbuffer[_t]===void 0)A.__webglDepthbuffer[_t]=n.createRenderbuffer(),Re(A.__webglDepthbuffer[_t],D,!1);else{let K=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=A.__webglDepthbuffer[_t];n.bindRenderbuffer(n.RENDERBUFFER,yt),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,yt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Re(A.__webglDepthbuffer,D,!1);else{let K=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,yt),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,yt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(D,A,J){let _t=i.get(D);A!==void 0&&Te(_t.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&tn(D)}function N(D){let A=D.texture,J=i.get(D),_t=i.get(A);D.addEventListener("dispose",F),T(D);let K=D.textures,yt=D.isWebGLCubeRenderTarget===!0,bt=K.length>1;if(bt||(_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture()),_t.__version=A.version,a.memory.textures++),yt){J.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(A.mipmaps.length>0){J.__webglFramebuffer[mt]=[];for(let pt=0;pt<A.mipmaps.length;pt++)J.__webglFramebuffer[mt][pt]=n.createFramebuffer()}else J.__webglFramebuffer[mt]=n.createFramebuffer()}else{if(A.mipmaps.length>0){J.__webglFramebuffer=[];for(let mt=0;mt<A.mipmaps.length;mt++)J.__webglFramebuffer[mt]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(bt)for(let mt=0,pt=K.length;mt<pt;mt++){let Rt=i.get(K[mt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=n.createTexture(),a.memory.textures++)}if(D.samples>0&&ht(D)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let mt=0;mt<K.length;mt++){let pt=K[mt];J.__webglColorRenderbuffer[mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[mt]);let Rt=r.convert(pt.format,pt.colorSpace),Gt=r.convert(pt.type),B=b(pt.internalFormat,Rt,Gt,pt.normalized,pt.colorSpace,D.isXRRenderTarget===!0),ft=lt(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,B,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,J.__webglColorRenderbuffer[mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),Re(J.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(yt){e.bindTexture(n.TEXTURE_CUBE_MAP,_t.__webglTexture),It(n.TEXTURE_CUBE_MAP,A);for(let mt=0;mt<6;mt++)if(A.mipmaps.length>0)for(let pt=0;pt<A.mipmaps.length;pt++)Te(J.__webglFramebuffer[mt][pt],D,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,pt);else Te(J.__webglFramebuffer[mt],D,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);S(A)?M(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let mt=0,pt=K.length;mt<pt;mt++){let Rt=K[mt],Gt=i.get(Rt),B=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(B=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(B,Gt.__webglTexture),It(B,Rt),Te(J.__webglFramebuffer,D,Rt,n.COLOR_ATTACHMENT0+mt,B,0),S(Rt)&&M(B)}e.unbindTexture()}else{let mt=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(mt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,_t.__webglTexture),It(mt,A),A.mipmaps.length>0)for(let pt=0;pt<A.mipmaps.length;pt++)Te(J.__webglFramebuffer[pt],D,A,n.COLOR_ATTACHMENT0,mt,pt);else Te(J.__webglFramebuffer,D,A,n.COLOR_ATTACHMENT0,mt,0);S(A)?M(mt):A.mipmaps.length>0&&n.texParameteri(mt,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&tn(D)}function C(D){let A=D.textures;for(let J=0,_t=A.length;J<_t;J++){let K=A[J];if(S(K)&&K.mipmapsAutoUpdate===!0){let yt=w(D),bt=i.get(K).__webglTexture;e.bindTexture(yt,bt),M(yt),e.unbindTexture()}}}let Y=[];function et(D){if(D.samples>0){if(ht(D)===!1){let A=D.textures,J=D.width,_t=D.height,K=n.COLOR_BUFFER_BIT,yt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=i.get(D),mt=A.length>1;if(mt)for(let Rt=0;Rt<A.length;Rt++)e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Rt=0;Rt<A.length;Rt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,bt.__webglColorRenderbuffer[Rt]);let Gt=i.get(A[Rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Gt,0)}n.blitFramebuffer(0,0,J,_t,0,0,J,_t,K,n.NEAREST),l===!0&&(Y.length=0,Y.push(n.COLOR_ATTACHMENT0+Rt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Y.push(yt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Y))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),mt)for(let Rt=0;Rt<A.length;Rt++){e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,bt.__webglColorRenderbuffer[Rt]);let Gt=i.get(A[Rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,Gt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let A=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function lt(D){return Math.min(s.maxSamples,D.samples)}function ht(D){let A=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Kt(D){let A=a.render.frame;u.get(D)!==A&&(u.set(D,A),D.update())}function Xt(D,A){let J=D.colorSpace,_t=D.format,K=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||J!==Qa&&J!==ts&&(Ie.getTransfer(J)===Ue?(_t!==gi||K!==Bn)&&fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):de("WebGLTextures: Unsupported texture color space:",J)),A}function Nt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=ie,this.resetTextureUnits=ut,this.getTextureUnits=Tt,this.setTextureUnits=zt,this.setTexture2D=W,this.setTexture2DArray=$,this.setTexture3D=V,this.setTextureCube=X,this.rebindTextures=ke,this.setupRenderTarget=N,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=tn,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=ht,this.dispose=G}function NM(n,t){function e(i,s=ts){let r,a=Ie.getTransfer(s);if(i===Bn)return n.UNSIGNED_BYTE;if(i===Xc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===qc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ld)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Dd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Id)return n.BYTE;if(i===Pd)return n.SHORT;if(i===aa)return n.UNSIGNED_SHORT;if(i===Wc)return n.INT;if(i===$n)return n.UNSIGNED_INT;if(i===Zn)return n.FLOAT;if(i===Dn)return n.HALF_FLOAT;if(i===Nd)return n.ALPHA;if(i===Ud)return n.RGB;if(i===gi)return n.RGBA;if(i===Ci)return n.DEPTH_COMPONENT;if(i===Fi)return n.DEPTH_STENCIL;if(i===Yc)return n.RED;if(i===$c)return n.RED_INTEGER;if(i===Ts)return n.RG;if(i===Zc)return n.RG_INTEGER;if(i===Jc)return n.RGBA_INTEGER;if(i===Io||i===Po||i===Lo||i===Do)if(a===Ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Do)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Kc||i===jc||i===Qc||i===th)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===jc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Qc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===th)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===eh||i===nh||i===ih||i===sh||i===rh||i===No||i===ah)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===eh||i===nh)return a===Ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ih)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===sh)return r.COMPRESSED_R11_EAC;if(i===rh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===No)return r.COMPRESSED_RG11_EAC;if(i===ah)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===oh||i===lh||i===ch||i===hh||i===uh||i===dh||i===fh||i===ph||i===mh||i===gh||i===xh||i===vh||i===_h||i===yh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===oh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===lh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ch)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===uh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ph)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===mh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_h)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mh||i===bh||i===Sh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Mh)return a===Ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wh||i===Eh||i===Uo||i===Th)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===wh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Eh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Uo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Th)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var UM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,af=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new mo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new un({vertexShader:UM,fragmentShader:FM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Le(new vn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},of=class extends Ii{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,m=null,g=typeof XRWebGLBinding<"u",x=new af,p={},v=e.getContextAttributes(),S=null,M=null,w=[],b=[],_=new $t,y=null,T=null,R=new yn;R.viewport=new Be;let P=new yn;P.viewport=new Be;let F=[R,P],U=new Hc,O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(dt){let W=w[dt];return W===void 0&&(W=new jr,w[dt]=W),W.getTargetRaySpace()},this.getControllerGrip=function(dt){let W=w[dt];return W===void 0&&(W=new jr,w[dt]=W),W.getGripSpace()},this.getHand=function(dt){let W=w[dt];return W===void 0&&(W=new jr,w[dt]=W),W.getHandSpace()};function rt(dt){let W=b.indexOf(dt.inputSource);if(W===-1)return;let $=w[W];$!==void 0&&($.update(dt.inputSource,dt.frame,c||a),$.dispatchEvent({type:dt.type,data:dt.inputSource}))}function j(){s.removeEventListener("select",rt),s.removeEventListener("selectstart",rt),s.removeEventListener("selectend",rt),s.removeEventListener("squeeze",rt),s.removeEventListener("squeezestart",rt),s.removeEventListener("squeezeend",rt),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",ct);for(let dt=0;dt<w.length;dt++){let W=b[dt];W!==null&&(b[dt]=null,w[dt].disconnect(W))}O=null,G=null,x.reset();for(let dt in p)delete p[dt];if(t.setRenderTarget(S),f=null,h=null,d=null,s=null,M=null,ie.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(_.width,_.height,!1),T!==null){let dt=T.camera;dt.fov=T.fov,dt.zoom=T.zoom,dt.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(dt){r=dt,i.isPresenting===!0&&fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(dt){o=dt,i.isPresenting===!0&&fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(dt){c=dt},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(dt){if(s=dt,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",rt),s.addEventListener("selectstart",rt),s.addEventListener("selectend",rt),s.addEventListener("squeeze",rt),s.addEventListener("squeezestart",rt),s.addEventListener("squeezeend",rt),s.addEventListener("end",j),s.addEventListener("inputsourceschange",ct),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(_),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,V=null,X=null;v.depth&&(X=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$=v.stencil?Fi:Ci,V=v.stencil?hr:$n);let ot={colorFormat:e.RGBA8,depthFormat:X,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(ot),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new hn(h.textureWidth,h.textureHeight,{format:gi,type:Bn,depthTexture:new mi(h.textureWidth,h.textureHeight,V,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let $={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,$),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new hn(f.framebufferWidth,f.framebufferHeight,{format:gi,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ie.setContext(s),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ct(dt){for(let W=0;W<dt.removed.length;W++){let $=dt.removed[W],V=b.indexOf($);V>=0&&(b[V]=null,w[V].disconnect($))}for(let W=0;W<dt.added.length;W++){let $=dt.added[W],V=b.indexOf($);if(V===-1){for(let ot=0;ot<w.length;ot++)if(ot>=b.length){b.push($),V=ot;break}else if(b[ot]===null){b[ot]=$,V=ot;break}if(V===-1)break}let X=w[V];X&&X.connect($)}}function st(dt,W){W===null?dt.matrixWorld.copy(dt.matrix):dt.matrixWorld.multiplyMatrices(W.matrixWorld,dt.matrix),dt.matrixWorldInverse.copy(dt.matrixWorld).invert()}this.updateCamera=function(dt){if(s===null)return;let W=dt.near,$=dt.far;x.texture!==null&&(x.depthNear>0&&(W=x.depthNear),x.depthFar>0&&($=x.depthFar)),U.near=P.near=R.near=W,U.far=P.far=R.far=$,(O!==U.near||G!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,G=U.far),U.layers.mask=dt.layers.mask|6,R.layers.mask=U.layers.mask&-5,P.layers.mask=U.layers.mask&-3;let V=dt.parent,X=U.cameras;st(U,V);for(let ot=0;ot<X.length;ot++)st(X[ot],V);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),T===null&&dt.isPerspectiveCamera&&(T={camera:dt,fov:dt.fov,zoom:dt.zoom}),ut(dt,U,V)};function ut(dt,W,$){$===null?dt.matrix.copy(W.matrixWorld):(dt.matrix.copy($.matrixWorld),dt.matrix.invert(),dt.matrix.multiply(W.matrixWorld)),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.updateMatrixWorld(!0),dt.projectionMatrix.copy(W.projectionMatrix),dt.projectionMatrixInverse.copy(W.projectionMatrixInverse),dt.isPerspectiveCamera&&(dt.fov=gc*2*Math.atan(1/dt.projectionMatrix.elements[5]),dt.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(dt){l=dt,h!==null&&(h.fixedFoveation=dt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=dt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(U)},this.getCameraTexture=function(dt){return p[dt]};let Tt=null;function zt(dt,W){if(u=W.getViewerPose(c||a),m=W,u!==null){let $=u.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let V=!1;$.length!==U.cameras.length&&(U.cameras.length=0,V=!0);for(let St=0;St<$.length;St++){let It=$[St],ne=null;if(f!==null)ne=f.getViewport(It);else{let Ht=d.getViewSubImage(h,It);ne=Ht.viewport,St===0&&(t.setRenderTargetTextures(M,Ht.colorTexture,Ht.depthStencilTexture),t.setRenderTarget(M))}let Qt=F[St];Qt===void 0&&(Qt=new yn,Qt.layers.enable(St),Qt.viewport=new Be,F[St]=Qt),Qt.matrix.fromArray(It.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(It.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(ne.x,ne.y,ne.width,ne.height),St===0&&(U.matrix.copy(Qt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),V===!0&&U.cameras.push(Qt)}let X=s.enabledFeatures;if(X&&X.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){d=i.getBinding();let St=d.getDepthInformation($[0]);St&&St.isValid&&St.texture&&x.init(St,s.renderState)}if(X&&X.includes("camera-access")&&g){t.state.unbindTexture(),d=i.getBinding();for(let St=0;St<$.length;St++){let It=$[St].camera;if(It){let ne=p[It];ne||(ne=new mo,p[It]=ne);let Qt=d.getCameraImage(It);ne.sourceTexture=Qt}}}}for(let $=0;$<w.length;$++){let V=b[$],X=w[$];V!==null&&X!==void 0&&X.update(V,W,c||a)}Tt&&Tt(dt,W),W.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:W}),m=null}let ie=new b0;ie.setAnimationLoop(zt),this.setAnimationLoop=function(dt){Tt=dt},this.dispose=function(){}}},OM=new ce,L0=new ge;L0.set(-1,0,0,0,1,0,0,0,1);function BM(n,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function i(x,p){p.color.getRGB(x.fogColor.value,Hd(n)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,v,S,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(x,p):p.isMeshLambertMaterial?(r(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(x,p),d(x,p)):p.isMeshPhongMaterial?(r(x,p),u(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(x,p),h(x,p),p.isMeshPhysicalMaterial&&f(x,p,M)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),g(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?l(x,p,v,S):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Sn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Sn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let v=t.get(p),S=v.envMap,M=v.envMapRotation;S&&(x.envMap.value=S,x.envMapRotation.value.setFromMatrix4(OM.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(L0),x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,v,S){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*v,x.scale.value=S*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function u(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function d(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function h(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function f(x,p,v){x.ior.value=p.ior,p.diffuseRoughness>0&&(x.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Sn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.retroreflectivity>0&&(x.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){let v=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function kM(n,t,e,i){let s={},r={};function a(v,S){let M=S.program;i.uniformBlockBinding(v,M,s[v.id])}function o(v,S){let M=s[v.id];M===void 0&&(m(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",x));let w=S.program;i.updateUBOMapping(v,w);let b=t.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let S=n.createBuffer(),M=v.__size,w=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],M=v.uniforms,w=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let b=0,_=M.length;b<_;b++){let y=M[b];if(Array.isArray(y))for(let T=0,R=y.length;T<R;T++)u(y[T],b,T,w);else u(y,b,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,S,M,w){if(h(v,S,M,w)===!0){let b=v.__offset,_=v.value;if(Array.isArray(_)){let y=0;for(let T=0;T<_.length;T++){let R=_[T],P=g(R,!0);d(R,v.__data,y),y+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,v.__data)}}function d(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function h(v,S,M,w){let b=v.value,_=S+"_"+M;if(Array.isArray(b)){w[_]===void 0&&(w[_]=[]);let y=w[_],T=!1;for(let R=0;R<b.length;R++)f(b[R],y,R)===!0&&(T=!0);return T}return f(b,w,_)}function f(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{let w=S[M];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function m(v){let S=v.uniforms,M=0,w=16;for(let _=0,y=S.length;_<y;_++){let T=Array.isArray(S[_])?S[_]:[S[_]];for(let R=0,P=T.length;R<P;R++){let F=T[R],U=Array.isArray(F.value)?F.value:[F.value],O=Array.isArray(S[_])||Array.isArray(F.value),G=M;for(let j=0,ct=U.length;j<ct;j++){let st=U[j],ut=g(st,O),Tt=M%w,zt=Tt%ut.boundary,ie=Tt+zt;M+=zt,ie!==0&&w-ie<ut.storage&&(M+=w-ie),j===0&&(G=M),M+=ut.storage}let rt=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new rt((M-G)/Float32Array.BYTES_PER_ELEMENT),F.__offset=G}}let b=M%w;return b>0&&(M+=w-b),v.__size=M,v.__cache={},this}function g(v,S){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):fe("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function x(v){let S=v.target;S.removeEventListener("dispose",x),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var zM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function HM(){return Oi===null&&(Oi=new ho(zM,16,16,Ts,Dn),Oi.name="DFG_LUT",Oi.minFilter=Pn,Oi.magFilter=Pn,Oi.wrapS=Ti,Oi.wrapT=Ti,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var Dh=class{constructor(t={}){let{canvas:e=Wm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Bn}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let g=f,x=new Set([Jc,Zc,$c]),p=new Set([Bn,$n,aa,hr,Xc,qc]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,_=[],y=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,F=null,U=null,O=null,G=null;this._outputColorSpace=gn;let rt=0,j=0,ct=null,st=-1,ut=null,Tt=new Be,zt=new Be,ie=null,dt=new Yt(0),W=0,$=e.width,V=e.height,X=1,ot=null,At=null,St=new Be(0,0,$,V),It=new Be(0,0,$,V),ne=!1,Qt=new vs,Ht=new Mc,he=!1,Ee=!1,Te=new ce,Re=new z,Ge=new Be,tn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function N(){return ct===null?X:1}let C=i;function Y(I,H){return e.getContext(I,H)}let et,lt,ht,Kt,Xt,Nt,D,A,J,_t,K,yt,bt,mt,pt,Rt,Gt,B,ft,Mt,Ct,Dt,Ut;try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ve,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),C===null){let H="webgl2";if(C=Y(H,I),C===null)throw Y(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(I){throw e.removeEventListener("webglcontextlost",ve,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),de("WebGLRenderer: "+I.message),I}function ae(){et=new jy(C),et.init(),Ct=new NM(C,et),lt=new Hy(C,et,t,Ct),ht=new LM(C,et),lt.reversedDepthBuffer&&h&&ht.buffers.depth.setReversed(!0),U=C.createFramebuffer(),O=C.createFramebuffer(),G=C.createFramebuffer(),Kt=new e1(C),Xt=new vM,Nt=new DM(C,et,ht,Xt,lt,Ct,Kt),D=new Ky(R),A=new tv(C),Dt=new ky(C,A),J=new Qy(C,A,Kt,Dt),_t=new i1(C,J,A,Dt,Kt),B=new n1(C,lt,Nt),pt=new Gy(Xt),K=new xM(R,D,et,lt,Dt,pt),yt=new BM(R,Xt),bt=new yM,mt=new TM(et),Gt=new By(R,D,ht,_t,m,l),Rt=new PM(R,_t,lt),Ut=new kM(C,Kt,lt,ht),ft=new zy(C,et,Kt),Mt=new t1(C,et,Kt),Kt.programs=K.programs,R.capabilities=lt,R.extensions=et,R.properties=Xt,R.renderLists=bt,R.shadowMap=Rt,R.state=ht,R.info=Kt}g!==Bn&&(T=new r1(g,e.width,e.height,o,s,r));let wt=new of(R,C);this.xr=wt,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let I=et.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=et.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(I){I===void 0||I===X||(X=I,this.setSize($,V,!1))},this.getSize=function(I){return I.set($,V)},this.setSize=function(I,H,at=!0){if(wt.isPresenting){fe("WebGLRenderer: Can't change size while VR device is presenting.");return}$=I,V=H,e.width=Math.floor(I*X),e.height=Math.floor(H*X),at===!0&&(e.style.width=I+"px",e.style.height=H+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,I,H)},this.getDrawingBufferSize=function(I){return I.set($*X,V*X).floor()},this.setDrawingBufferSize=function(I,H,at){$=I,V=H,X=at,e.width=Math.floor(I*at),e.height=Math.floor(H*at),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,I,H)},this.setEffects=function(I){if(g===Bn){de("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let H=0;H<I.length;H++)if(I[H].isOutputPass===!0){fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(Tt)},this.getViewport=function(I){return I.copy(St)},this.setViewport=function(I,H,at,Q){I.isVector4?St.set(I.x,I.y,I.z,I.w):St.set(I,H,at,Q),ht.viewport(Tt.copy(St).multiplyScalar(N()).round())},this.getScissor=function(I){return I.copy(It)},this.setScissor=function(I,H,at,Q){I.isVector4?It.set(I.x,I.y,I.z,I.w):It.set(I,H,at,Q),ht.scissor(zt.copy(It).multiplyScalar(N()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(I){ht.setScissorTest(ne=I)},this.setOpaqueSort=function(I){ot=I},this.setTransparentSort=function(I){At=I},this.getClearColor=function(I){return I.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor(...arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha(...arguments)},this.clear=function(I=!0,H=!0,at=!0){let Q=0;if(I){let nt=!1;if(ct!==null){let Pt=ct.texture.format;nt=x.has(Pt)}if(nt){let Pt=ct.texture.type,Vt=p.has(Pt),Lt=Gt.getClearColor(),Bt=Gt.getClearAlpha(),te=Lt.r,oe=Lt.g,Ae=Lt.b;Vt?(v[0]=te,v[1]=oe,v[2]=Ae,v[3]=Bt,C.clearBufferuiv(C.COLOR,0,v)):(S[0]=te,S[1]=oe,S[2]=Ae,S[3]=Bt,C.clearBufferiv(C.COLOR,0,S))}else Q|=C.COLOR_BUFFER_BIT}H&&(Q|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),at&&(Q|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&C.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),F=I},this.dispose=function(){e.removeEventListener("webglcontextlost",ve,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),T!==null&&T.dispose(),Gt.dispose(),bt.dispose(),mt.dispose(),Nt.dispose(),Xt.dispose(),D.dispose(),_t.dispose(),J.dispose(),Dt.dispose(),Ut.dispose(),K.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",Ml),wt.removeEventListener("sessionend",bl),Hn.stop()};function ve(I){I.preventDefault(),no("WebGLRenderer: Context Lost."),P=!0}function qt(){no("WebGLRenderer: Context Restored."),P=!1;let I=Kt.autoReset,H=Rt.enabled,at=Rt.autoUpdate,Q=Rt.needsUpdate,nt=Rt.type;ae(),Kt.autoReset=I,Rt.enabled=H,Rt.autoUpdate=at,Rt.needsUpdate=Q,Rt.type=nt}function Ot(I){de("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ye(I){let H=I.target;H.removeEventListener("dispose",ye),ze(H)}function ze(I){ti(I),Xt.remove(I)}function ti(I){let H=Xt.get(I).programs;H!==void 0&&(H.forEach(function(at){K.releaseProgram(at)}),(I.isShaderMaterial||I.isNodeMaterial)&&K.releaseShaderCache(I))}this.renderBufferDirect=function(I,H,at,Q,nt,Pt){H===null&&(H=tn);let Vt=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,Lt=El(I,H,at,Q,nt);ht.setMaterial(Q,Vt);let Bt=at.index,te=1;if(Q.wireframe===!0){if(Bt=J.getWireframeAttribute(at),Bt===void 0)return;te=2}let oe=at.drawRange,Ae=at.attributes.position,jt=oe.start*te,_e=(oe.start+oe.count)*te;Pt!==null&&(jt=Math.max(jt,Pt.start*te),_e=Math.min(_e,(Pt.start+Pt.count)*te)),Bt!==null?(jt=Math.max(jt,0),_e=Math.min(_e,Bt.count)):Ae!=null&&(jt=Math.max(jt,0),_e=Math.min(_e,Ae.count));let Ve=_e-jt;if(Ve<0||Ve===1/0)return;Dt.setup(nt,Q,Lt,at,Bt);let Oe,Ne=ft;if(Bt!==null&&(Oe=A.get(Bt),Ne=Mt,Ne.setIndex(Oe)),nt.isMesh)Q.wireframe===!0?(ht.setLineWidth(Q.wireframeLinewidth*N()),Ne.setMode(C.LINES)):Ne.setMode(C.TRIANGLES);else if(nt.isLine){let ln=Q.linewidth;ln===void 0&&(ln=1),ht.setLineWidth(ln*N()),nt.isLineSegments?Ne.setMode(C.LINES):nt.isLineLoop?Ne.setMode(C.LINE_LOOP):Ne.setMode(C.LINE_STRIP)}else nt.isPoints?Ne.setMode(C.POINTS):nt.isSprite&&Ne.setMode(C.TRIANGLES);if(nt.isBatchedMesh)if(et.get("WEBGL_multi_draw"))Ne.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let ln=nt._multiDrawStarts,Wt=nt._multiDrawCounts,cn=nt._multiDrawCount,Pe=Bt?A.get(Bt).bytesPerElement:1,Si=Xt.get(Q).currentProgram.getUniforms();for(let E=0;E<cn;E++)Si.setValue(C,"_gl_DrawID",E),Ne.render(ln[E]/Pe,Wt[E])}else if(nt.isInstancedMesh)Ne.renderInstances(jt,Ve,nt.count);else if(at.isInstancedBufferGeometry){let ln=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,Wt=Math.min(at.instanceCount,ln);Ne.renderInstances(jt,Ve,Wt)}else Ne.render(jt,Ve)};function yl(I,H,at,Q){F!==null&&I.isNodeMaterial&&F.setObject(Q,I),he===!0&&pt.setState(I,at,!1),I.transparent===!0&&I.side===_n&&I.forceSinglePass===!1?(I.side=Sn,I.needsUpdate=!0,Xs(I,H,Q),I.side=ws,I.needsUpdate=!0,Xs(I,H,Q),I.side=_n):Xs(I,H,Q)}this.compile=function(I,H,at=null){at===null&&(at=I),F!==null&&F.renderStart(I,H,at),b=mt.get(at),b.init(H),y.push(b),at.traverseVisible(function(nt){nt.isLight&&nt.layers.test(H.layers)&&(b.pushLight(nt),nt.castShadow&&b.pushShadow(nt))}),I!==at&&I.traverseVisible(function(nt){nt.isLight&&nt.layers.test(H.layers)&&(b.pushLight(nt),nt.castShadow&&b.pushShadow(nt))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),Ee=this.localClippingEnabled,he=pt.init(this.clippingPlanes,Ee),he===!0&&pt.setGlobalState(this.clippingPlanes,H),F!==null&&Rt.render(b.state.shadowsArray,at,H);let Q=new Set;return I.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let Pt=nt.material;if(Pt)if(Array.isArray(Pt))for(let Vt=0;Vt<Pt.length;Vt++){let Lt=Pt[Vt];yl(Lt,at,H,nt),Q.add(Lt)}else yl(Pt,at,H,nt),Q.add(Pt)}),b=y.pop(),F!==null&&F.renderEnd(),Q},this.compileAsync=function(I,H,at=null){let Q=this.compile(I,H,at);return new Promise(nt=>{function Pt(){if(Q.forEach(function(Vt){let Bt=Xt.get(Vt).currentProgram;(Bt===void 0||Bt.isReady())&&Q.delete(Vt)}),Q.size===0){nt(I);return}setTimeout(Pt,10)}et.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let Vs=null;function Lu(I){Vs&&Vs(I)}function Ml(){Hn.stop()}function bl(){Hn.start()}let Hn=new b0;Hn.setAnimationLoop(Lu),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(I){Vs=I,wt.setAnimationLoop(I),I===null?Hn.stop():Hn.start()},wt.addEventListener("sessionstart",Ml),wt.addEventListener("sessionend",bl),this.render=function(I,H){if(H!==void 0&&H.isCamera!==!0){de("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;F!==null&&F.renderStart(I,H);let at=wt.enabled===!0&&wt.isPresenting===!0,Q=T!==null&&(ct===null||at)&&T.begin(R,ct);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(H),H=wt.getCamera()),I.isScene===!0&&I.onBeforeRender(R,I,H,ct),b=mt.get(I,y.length),b.init(H),b.state.textureUnits=Nt.getTextureUnits(),y.push(b),Te.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Ht.setFromArrayCamera(H):Qt.setFromProjectionMatrix(Te,ii,H.reversedDepth),Ee=this.localClippingEnabled,he=pt.init(this.clippingPlanes,Ee),w=bt.get(I,_.length),w.init(),_.push(w),this.info.render.frame++,wt.enabled===!0&&wt.isPresenting===!0){let Vt=R.xr.getDepthSensingMesh();Vt!==null&&Oa(Vt,H,-1/0,R.sortObjects)}Oa(I,H,0,R.sortObjects),w.finish(),F!==null&&F.updateLights(b.state.lightsArray),R.sortObjects===!0&&w.sort(ot,At),ke=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,ke&&Gt.addToRenderList(w,I),this.info.autoReset===!0&&this.info.reset(),he===!0&&pt.beginShadows();let nt=b.state.shadowsArray;if(Rt.render(nt,I,H),he===!0&&pt.endShadows(),(Q&&T.hasRenderPass())===!1){let Vt=w.opaque,Lt=w.transmissive;if(b.setupLights(),H.isArrayCamera){let Bt=H.cameras;if(Lt.length>0)for(let te=0,oe=Bt.length;te<oe;te++){let Ae=Bt[te];Vi(Vt,Lt,I,Ae)}ke&&Gt.render(I);for(let te=0,oe=Bt.length;te<oe;te++){let Ae=Bt[te];Sl(w,I,Ae,Ae.viewport)}}else Lt.length>0&&Vi(Vt,Lt,I,H),ke&&Gt.render(I),Sl(w,I,H)}ct!==null&&j===0&&(Nt.updateMultisampleRenderTarget(ct),Nt.updateRenderTargetMipmap(ct)),Q&&T.end(R),I.isScene===!0&&I.onAfterRender(R,I,H),Dt.resetDefaultState(),st=-1,ut=null,y.pop(),y.length>0?(b=y[y.length-1],Nt.setTextureUnits(b.state.textureUnits),he===!0&&pt.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,F!==null&&F.renderEnd()};function Oa(I,H,at,Q){if(I.visible===!1)return;if(I.layers.test(H.layers)){if(I.isGroup)at=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(H);else if(I.isLight)b.pushLight(I),I.castShadow&&b.pushShadow(I);else if(I.isSprite){let Vt=H.isArrayCamera?Ht:Qt;if(!I.frustumCulled||I.intersectsFrustum(Vt)){Q&&Ge.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Te);let Lt=_t.update(I),Bt=I.material;Bt.visible&&w.push(I,Lt,Bt,at,Ge.z,null,H)}}else if(I.isMesh||I.isLine||I.isPoints){let Vt=H.isArrayCamera?Ht:Qt;if(!I.frustumCulled||I.intersectsFrustum(Vt)){let Lt=_t.update(I),Bt=I.material;if(Q&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ge.copy(I.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Ge.copy(Lt.boundingSphere.center)),Ge.applyMatrix4(I.matrixWorld).applyMatrix4(Te)),Array.isArray(Bt)){let te=Lt.groups;for(let oe=0,Ae=te.length;oe<Ae;oe++){let jt=te[oe],_e=Bt[jt.materialIndex];_e&&_e.visible&&w.push(I,Lt,_e,at,Ge.z,jt,H)}}else Bt.visible&&w.push(I,Lt,Bt,at,Ge.z,null,H)}}}let Pt=I.children;for(let Vt=0,Lt=Pt.length;Vt<Lt;Vt++)Oa(Pt[Vt],H,at,Q)}function Sl(I,H,at,Q){let{opaque:nt,transmissive:Pt,transparent:Vt}=I;b.setupLightsView(at),he===!0&&pt.setGlobalState(R.clippingPlanes,at),Q&&ht.viewport(Tt.copy(Q)),nt.length>0&&Ws(nt,H,at),Pt.length>0&&Ws(Pt,H,at),Vt.length>0&&Ws(Vt,H,at),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Vi(I,H,at,Q){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Q.id]===void 0){let jt=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Q.id]=new hn(1,1,{generateMipmaps:!0,type:jt?Dn:Bn,minFilter:cr,samples:Math.max(4,lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ie.workingColorSpace})}let Pt=b.state.transmissionRenderTarget[Q.id],Vt=Q.viewport||Tt;Pt.setSize(Vt.z*R.transmissionResolutionScale,Vt.w*R.transmissionResolutionScale);let Lt=R.getRenderTarget(),Bt=R.getActiveCubeFace(),te=R.getActiveMipmapLevel();R.setRenderTarget(Pt),R.getClearColor(dt),W=R.getClearAlpha(),W<1&&R.setClearColor(16777215,.5),R.clear(),ke&&Gt.render(at);let oe=R.toneMapping;R.toneMapping=Ui;let Ae=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),b.setupLightsView(Q),he===!0&&pt.setGlobalState(R.clippingPlanes,Q),Ws(I,at,Q),Nt.updateMultisampleRenderTarget(Pt),Nt.updateRenderTargetMipmap(Pt),et.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let _e=0,Ve=H.length;_e<Ve;_e++){let Oe=H[_e],{object:Ne,geometry:ln,material:Wt,group:cn}=Oe;if(Wt.side===_n&&Ne.layers.test(Q.layers)){let Pe=Wt.side;Wt.side=Sn,Wt.needsUpdate=!0,wl(Ne,at,Q,ln,Wt,cn),Wt.side=Pe,Wt.needsUpdate=!0,jt=!0}}jt===!0&&(Nt.updateMultisampleRenderTarget(Pt),Nt.updateRenderTargetMipmap(Pt))}R.setRenderTarget(Lt,Bt,te),R.setClearColor(dt,W),Ae!==void 0&&(Q.viewport=Ae),R.toneMapping=oe}function Ws(I,H,at){let Q=H.isScene===!0?H.overrideMaterial:null;for(let nt=0,Pt=I.length;nt<Pt;nt++){let Vt=I[nt],{object:Lt,geometry:Bt,group:te}=Vt,oe=Vt.material;oe.allowOverride===!0&&Q!==null&&(oe=Q),Lt.layers.test(at.layers)&&wl(Lt,H,at,Bt,oe,te)}}function wl(I,H,at,Q,nt,Pt){F!==null&&nt.isNodeMaterial&&F.setObject(I,nt),I.onBeforeRender(R,H,at,Q,nt,Pt),I.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),nt.onBeforeRender(R,H,at,Q,I,Pt),nt.transparent===!0&&nt.side===_n&&nt.forceSinglePass===!1?(nt.side=Sn,nt.needsUpdate=!0,R.renderBufferDirect(at,H,Q,nt,I,Pt),nt.side=ws,nt.needsUpdate=!0,R.renderBufferDirect(at,H,Q,nt,I,Pt),nt.side=_n):R.renderBufferDirect(at,H,Q,nt,I,Pt),I.onAfterRender(R,H,at,Q,nt,Pt)}function Gn(I){let H=0;for(let at of I)at.texture!==null&&H++;return H}function Xs(I,H,at){H.isScene!==!0&&(H=tn);let Q=Xt.get(I),nt=b.state.lights,Pt=b.state.shadowsArray,Vt=nt.state.version,Lt=K.getParameters(I,nt.state,Pt,H,at,b.state.lightProbeGridArray),Bt=K.getProgramCacheKey(Lt),te=Q.programs;Q.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?H.environment:null,Q.fog=H.fog;let oe=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;Q.envMap=D.get(I.envMap||Q.environment,oe),Q.envMapRotation=Q.environment!==null&&I.envMap===null?H.environmentRotation:I.envMapRotation,te===void 0&&(I.addEventListener("dispose",ye),te=new Map,Q.programs=te,Q.programVariants=new Map);let Ae=te.get(Bt);if(Ae!==void 0){if(Q.currentProgram===Ae&&Q.lightsStateVersion===Vt)return ka(I,Lt),Ae}else Lt.uniforms=K.getUniforms(I),F!==null&&I.isNodeMaterial&&F.build(I,at,Lt),I.onBeforeCompile(Lt,R),Ae=K.acquireProgram(Lt,Bt),te.set(Bt,Ae),Q.uniforms=Lt.uniforms;let jt=Q.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(jt.clippingPlanes=pt.uniform),ka(I,Lt),Q.needsLights=Tr(I),Q.lightsStateVersion=Vt,Q.needsLights&&(jt.ambientLightColor.value=nt.state.ambient,jt.sunLights.value=nt.state.sun,jt.sunLightShadows.value=nt.state.sunShadow,jt.directionalLights.value=nt.state.directional,jt.directionalLightShadows.value=nt.state.directionalShadow,jt.spotLights.value=nt.state.spot,jt.spotLightShadows.value=nt.state.spotShadow,jt.rectAreaLights.value=nt.state.rectArea,jt.ltc_1.value=nt.state.rectAreaLTC1,jt.ltc_2.value=nt.state.rectAreaLTC2,jt.pointLights.value=nt.state.point,jt.pointLightShadows.value=nt.state.pointShadow,jt.hemisphereLights.value=nt.state.hemi,jt.sunShadowMatrix.value=nt.state.sunShadowMatrix,jt.sunShadowCascade.value=nt.state.sunShadowCascade,jt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,jt.spotLightMatrix.value=nt.state.spotLightMatrix,jt.spotLightMap.value=nt.state.spotLightMap,jt.pointShadowMatrix.value=nt.state.pointShadowMatrix),Q.numLightProbeGrids=Gn(b.state.lightProbeGridArray),Q.currentProgram=Ae,Q.uniformsList=null,Ae}function Ba(I,H,at,Q,nt){let Pt=Xt.get(I),Vt=Pt.currentProgram.id+","+Q+","+nt,Lt=Pt.programVariants.get(Vt);return Lt===void 0?(Lt=Xs(I,H,at),Pt.programVariants.set(Vt,Lt)):(Pt.currentProgram=Lt,Pt.uniformsList=null,Pt.outputColorSpace=Q,Pt.toneMapping=nt),Lt}function Er(I){if(I.uniformsList===null){let H=I.currentProgram.getUniforms();I.uniformsList=la.seqWithValue(H.seq,I.uniforms)}return I.uniformsList}function ka(I,H){let at=Xt.get(I);at.outputColorSpace=H.outputColorSpace,at.batching=H.batching,at.batchingColor=H.batchingColor,at.instancing=H.instancing,at.instancingColor=H.instancingColor,at.instancingMorph=H.instancingMorph,at.skinning=H.skinning,at.morphTargets=H.morphTargets,at.morphNormals=H.morphNormals,at.morphColors=H.morphColors,at.morphTargetsCount=H.morphTargetsCount,at.numClippingPlanes=H.numClippingPlanes,at.numIntersection=H.numClipIntersection,at.vertexAlphas=H.vertexAlphas,at.vertexTangents=H.vertexTangents,at.toneMapping=H.toneMapping}function El(I,H,at,Q,nt){H.isScene!==!0&&(H=tn),Nt.resetTextureUnits();let Pt=H.fog,Vt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?H.environment:null,Lt=ct===null?R.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Ie.workingColorSpace,Bt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,te=D.get(Q.envMap||Vt,Bt),oe=Q.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,Ae=!!at.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),jt=!!at.morphAttributes.position,_e=!!at.morphAttributes.normal,Ve=!!at.morphAttributes.color,Oe=Ui;Q.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Oe=R.toneMapping);let Ne=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,ln=Ne!==void 0?Ne.length:0,Wt=Xt.get(Q),cn=b.state.lights;if(he===!0&&(Ee===!0||I!==ut)){let vt=I===ut&&Q.id===st;pt.setState(Q,I,vt)}let Pe=!1,Si=!1;Q.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==cn.state.version||nt.isBatchedMesh&&Wt.batching===!1||!nt.isBatchedMesh&&Wt.batching===!0||nt.isBatchedMesh&&Wt.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&Wt.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&Wt.instancing===!1||!nt.isInstancedMesh&&Wt.instancing===!0||nt.isSkinnedMesh&&Wt.skinning===!1||!nt.isSkinnedMesh&&Wt.skinning===!0||nt.isInstancedMesh&&Wt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Wt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Wt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Wt.instancingMorph===!1&&nt.morphTexture!==null||Wt.envMap!==te||Q.fog===!0&&Wt.fog!==Pt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==pt.numPlanes||Wt.numIntersection!==pt.numIntersection)||Wt.vertexAlphas!==oe||Wt.vertexTangents!==Ae||Wt.morphTargets!==jt||Wt.morphNormals!==_e||Wt.morphColors!==Ve||Wt.morphTargetsCount!==ln||Wt.numLightProbeGrids!==Gn(b.state.lightProbeGridArray)?Pe=!0:(Wt.outputColorSpace!==Lt||Wt.toneMapping!==Oe)&&(Si=!0):(Pe=!0,Wt.__version=Q.version);let E=Wt.currentProgram;(Pe===!0||Si===!0)&&(E=Si===!0?Ba(Q,H,nt,Lt,Oe):Xs(Q,H,nt),F&&Q.isNodeMaterial&&F.onUpdateProgram(Q,E,Wt));let k=!1,Z=!1,tt=!1,q=E.getUniforms(),it=Wt.uniforms;if(ht.useProgram(E.program)&&(k=!0,Z=!0,tt=!0),Q.id!==st&&(st=Q.id,Z=!0),k||ut!==I){ht.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),q.setValue(C,"projectionMatrix",I.projectionMatrix),q.setValue(C,"viewMatrix",I.matrixWorldInverse);let Et=q.map.cameraPosition;Et!==void 0&&Et.setValue(C,Re.setFromMatrixPosition(I.matrixWorld)),lt.logarithmicDepthBuffer&&q.setValue(C,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&q.setValue(C,"isOrthographic",I.isOrthographicCamera===!0),ut!==I&&(ut=I,Z=!0,tt=!0)}if(Wt.needsLights&&(cn.state.sunShadowMap.length>0&&q.setValue(C,"sunShadowMap",cn.state.sunShadowMap,Nt),cn.state.directionalShadowMap.length>0&&q.setValue(C,"directionalShadowMap",cn.state.directionalShadowMap,Nt),cn.state.spotShadowMap.length>0&&q.setValue(C,"spotShadowMap",cn.state.spotShadowMap,Nt),cn.state.pointShadowMap.length>0&&q.setValue(C,"pointShadowMap",cn.state.pointShadowMap,Nt)),nt.isSkinnedMesh){q.setOptional(C,nt,"bindMatrix"),q.setOptional(C,nt,"bindMatrixInverse");let vt=nt.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),q.setValue(C,"boneTexture",vt.boneTexture,Nt))}nt.isBatchedMesh&&(q.setOptional(C,nt,"batchingTexture"),q.setValue(C,"batchingTexture",nt._matricesTexture,Nt),q.setOptional(C,nt,"batchingIdTexture"),q.setValue(C,"batchingIdTexture",nt._indirectTexture,Nt),q.setOptional(C,nt,"batchingColorTexture"),nt._colorsTexture!==null&&q.setValue(C,"batchingColorTexture",nt._colorsTexture,Nt));let gt=at.morphAttributes;if((gt.position!==void 0||gt.normal!==void 0||gt.color!==void 0)&&B.update(nt,at,E),(Z||Wt.receiveShadow!==nt.receiveShadow)&&(Wt.receiveShadow=nt.receiveShadow,q.setValue(C,"receiveShadow",nt.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&H.environment!==null&&(it.envMapIntensity.value=H.environmentIntensity),it.dfgLUT!==void 0&&(it.dfgLUT.value=HM()),Z){if(q.setValue(C,"toneMappingExposure",R.toneMappingExposure),Wt.needsLights&&ds(it,tt),Pt&&Q.fog===!0&&yt.refreshFogUniforms(it,Pt),yt.refreshMaterialUniforms(it,Q,X,V,b.state.transmissionRenderTarget[I.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let vt=M,Et=0;for(let Jt of b.state.lightProbeGridArray)Jt.texture!==null&&(vt.textures[Et]=Jt.texture,vt.min[Et]=Jt.boundingBox.min,vt.max[Et]=Jt.boundingBox.max,vt.resolution[Et]=Jt.resolution,vt.intensity[Et]=Jt.intensity,Et++);for(let Jt in vt)vt[Jt].length=Et;it.probesSH.value=vt.textures,it.probesMin.value=vt.min,it.probesMax.value=vt.max,it.probesResolution.value=vt.resolution,it.probesIntensity.value=vt.intensity}la.upload(C,Er(Wt),it,Nt)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(la.upload(C,Er(Wt),it,Nt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&q.setValue(C,"center",nt.center),q.setValue(C,"modelViewMatrix",nt.modelViewMatrix),q.setValue(C,"normalMatrix",nt.normalMatrix),q.setValue(C,"modelMatrix",nt.matrixWorld),Q.uniformsGroups!==void 0){let vt=Q.uniformsGroups;for(let Et=0,Jt=vt.length;Et<Jt;Et++){let ue=vt[Et];Ut.update(ue,E),Ut.bind(ue,E)}}return E}function ds(I,H){I.ambientLightColor.needsUpdate=H,I.sunLights.needsUpdate=H,I.sunLightShadows.needsUpdate=H,I.directionalLights.needsUpdate=H,I.directionalLightShadows.needsUpdate=H,I.pointLights.needsUpdate=H,I.pointLightShadows.needsUpdate=H,I.spotLights.needsUpdate=H,I.spotLightShadows.needsUpdate=H,I.rectAreaLights.needsUpdate=H,I.hemisphereLights.needsUpdate=H}function Tr(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return rt},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return ct},this.setRenderTargetTextures=function(I,H,at){let Q=Xt.get(I);Q.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Xt.get(I.texture).__webglTexture=H,Xt.get(I.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:at,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,H){let at=Xt.get(I);at.__webglFramebuffer=H,at.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(I,H=0,at=0){ct=I,rt=H,j=at;let Q=null,nt=!1,Pt=!1;if(I){let Lt=Xt.get(I);if(Lt.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(C.FRAMEBUFFER,Lt.__webglFramebuffer),Tt.copy(I.viewport),zt.copy(I.scissor),ie=I.scissorTest,ht.viewport(Tt),ht.scissor(zt),ht.setScissorTest(ie),st=-1;return}else if(Lt.__webglFramebuffer===void 0)Nt.setupRenderTarget(I);else if(Lt.__hasExternalTextures)Nt.rebindTextures(I,Xt.get(I.texture).__webglTexture,Xt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let oe=I.depthTexture;if(Lt.__boundDepthTexture!==oe){if(oe!==null&&Xt.has(oe)&&(I.width!==oe.image.width||I.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(I)}}let Bt=I.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Pt=!0);let te=Xt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(te[H])?Q=te[H][at]:Q=te[H],nt=!0):I.samples>0&&Nt.useMultisampledRTT(I)===!1?Q=Xt.get(I).__webglMultisampledFramebuffer:Array.isArray(te)?Q=te[at]:Q=te,Tt.copy(I.viewport),zt.copy(I.scissor),ie=I.scissorTest}else Tt.copy(St).multiplyScalar(X).round(),zt.copy(It).multiplyScalar(X).round(),ie=ne;if(at!==0&&(Q=U),ht.bindFramebuffer(C.FRAMEBUFFER,Q)&&ht.drawBuffers(I,Q),ht.viewport(Tt),ht.scissor(zt),ht.setScissorTest(ie),nt){let Lt=Xt.get(I.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+H,Lt.__webglTexture,at)}else if(Pt){let Lt=H;for(let Bt=0;Bt<I.textures.length;Bt++){let te=Xt.get(I.textures[Bt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Bt,te.__webglTexture,at,Lt)}}else if(I!==null&&at!==0){let Lt=Xt.get(I.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Lt.__webglTexture,at)}st=-1};function bi(I){let H=Xt.get(I);return(H.__readFormat!==I.format||H.__readType!==I.type)&&(H.__readFormat=I.format,H.__readType=I.type,H.__formatReadable=lt.textureFormatReadable(I.format),H.__typeReadable=lt.textureTypeReadable(I.type)),H}this.readRenderTargetPixels=function(I,H,at,Q,nt,Pt,Vt,Lt=0){if(!(I&&I.isWebGLRenderTarget)){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=Xt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Vt!==void 0&&(Bt=Bt[Vt]),Array.isArray(Bt)&&(Bt=Bt[0]),Bt){let te=ht.getBoundFramebuffer(C.READ_FRAMEBUFFER);ht.bindFramebuffer(C.READ_FRAMEBUFFER,Bt);try{let oe=I.textures[Lt],Ae=oe.format,jt=oe.type;I.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Lt);let _e=bi(oe);if(_e.__formatReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_e.__typeReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=I.width-Q&&at>=0&&at<=I.height-nt&&C.readPixels(H,at,Q,nt,Ct.convert(Ae),Ct.convert(jt),Pt)}finally{ht.bindFramebuffer(C.READ_FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(I,H,at,Q,nt,Pt,Vt,Lt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=Xt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Vt!==void 0&&(Bt=Bt[Vt]),Array.isArray(Bt)&&(Bt=Bt[0]),Bt)if(H>=0&&H<=I.width-Q&&at>=0&&at<=I.height-nt){let te=ht.getBoundFramebuffer(C.READ_FRAMEBUFFER);ht.bindFramebuffer(C.READ_FRAMEBUFFER,Bt);let oe=I.textures[Lt],Ae=oe.format,jt=oe.type;I.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Lt);let _e=bi(oe);if(_e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ve),C.bufferData(C.PIXEL_PACK_BUFFER,Pt.byteLength,C.STREAM_READ),C.readPixels(H,at,Q,nt,Ct.convert(Ae),Ct.convert(jt),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(C.READ_FRAMEBUFFER,te);let Oe=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await qm(C,Oe,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ve),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Pt),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(Ve),C.deleteSync(Oe),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,H=null,at=0){let Q=Math.pow(2,-at),nt=Math.floor(I.image.width*Q),Pt=Math.floor(I.image.height*Q),Vt=H!==null?H.x:0,Lt=H!==null?H.y:0;Nt.setTexture2D(I,0),ht.activeTexture(C.TEXTURE0),C.copyTexSubImage2D(C.TEXTURE_2D,at,0,0,Vt,Lt,nt,Pt),ht.unbindTexture()},this.copyTextureToTexture=function(I,H,at=null,Q=null,nt=0,Pt=0){let Vt,Lt,Bt,te,oe,Ae,jt,_e,Ve,Oe=I.isCompressedTexture?I.mipmaps[Pt]:I.image;if(at!==null)Vt=at.max.x-at.min.x,Lt=at.max.y-at.min.y,Bt=at.isBox3?at.max.z-at.min.z:1,te=at.min.x,oe=at.min.y,Ae=at.isBox3?at.min.z:0;else{let q=Math.pow(2,-nt);Vt=Math.floor(I.width*q),Lt=Math.floor(I.height*q),I.isDataArrayTexture?Bt=Oe.depth:I.isData3DTexture?Bt=Math.floor(Oe.depth*q):Bt=1,te=0,oe=0,Ae=0}Q!==null?(jt=Q.x,_e=Q.y,Ve=Q.z):(jt=0,_e=0,Ve=0);let Ne=Ct.convert(H.format),ln=Ct.convert(H.type),Wt;H.isData3DTexture?(Nt.setTexture3D(H,0),Wt=C.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Nt.setTexture2DArray(H,0),Wt=C.TEXTURE_2D_ARRAY):(Nt.setTexture2D(H,0),Wt=C.TEXTURE_2D),ht.activeTexture(C.TEXTURE0),ht.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,H.flipY),ht.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),ht.pixelStorei(C.UNPACK_ALIGNMENT,H.unpackAlignment);let cn=ht.getParameter(C.UNPACK_ROW_LENGTH),Pe=ht.getParameter(C.UNPACK_IMAGE_HEIGHT),Si=ht.getParameter(C.UNPACK_SKIP_PIXELS),E=ht.getParameter(C.UNPACK_SKIP_ROWS),k=ht.getParameter(C.UNPACK_SKIP_IMAGES);ht.pixelStorei(C.UNPACK_ROW_LENGTH,Oe.width),ht.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Oe.height),ht.pixelStorei(C.UNPACK_SKIP_PIXELS,te),ht.pixelStorei(C.UNPACK_SKIP_ROWS,oe),ht.pixelStorei(C.UNPACK_SKIP_IMAGES,Ae);let Z=I.isDataArrayTexture||I.isData3DTexture,tt=H.isDataArrayTexture||H.isData3DTexture;if(I.isDepthTexture){let q=Xt.get(I),it=Xt.get(H),gt=Xt.get(q.__renderTarget),vt=Xt.get(it.__renderTarget);ht.bindFramebuffer(C.READ_FRAMEBUFFER,gt.__webglFramebuffer),ht.bindFramebuffer(C.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Et=0;Et<Bt;Et++)Z&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Xt.get(I).__webglTexture,nt,Ae+Et),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Xt.get(H).__webglTexture,Pt,Ve+Et)),C.blitFramebuffer(te,oe,te+Vt,oe+Lt,jt,_e,jt+Vt,_e+Lt,C.DEPTH_BUFFER_BIT,C.NEAREST);ht.bindFramebuffer(C.READ_FRAMEBUFFER,null),ht.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(nt!==0||I.isRenderTargetTexture||Xt.has(I)){let q=Xt.get(I),it=Xt.get(H);ht.bindFramebuffer(C.READ_FRAMEBUFFER,O),ht.bindFramebuffer(C.DRAW_FRAMEBUFFER,G);for(let gt=0;gt<Bt;gt++)Z?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,q.__webglTexture,nt,Ae+gt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,q.__webglTexture,nt),tt?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,it.__webglTexture,Pt,Ve+gt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,it.__webglTexture,Pt),nt!==0?C.blitFramebuffer(te,oe,te+Vt,oe+Lt,jt,_e,jt+Vt,_e+Lt,C.COLOR_BUFFER_BIT,C.NEAREST):tt?C.copyTexSubImage3D(Wt,Pt,jt,_e,Ve+gt,te,oe,Vt,Lt):C.copyTexSubImage2D(Wt,Pt,jt,_e,te,oe,Vt,Lt);ht.bindFramebuffer(C.READ_FRAMEBUFFER,null),ht.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else tt?I.isDataTexture||I.isData3DTexture?C.texSubImage3D(Wt,Pt,jt,_e,Ve,Vt,Lt,Bt,Ne,ln,Oe.data):H.isCompressedArrayTexture?C.compressedTexSubImage3D(Wt,Pt,jt,_e,Ve,Oe.width,Oe.height,Bt,Ne,Oe.data):C.texSubImage3D(Wt,Pt,jt,_e,Ve,Vt,Lt,Bt,Ne,ln,Oe):I.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Pt,jt,_e,Vt,Lt,Ne,ln,Oe.data):I.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Pt,jt,_e,Oe.width,Oe.height,Ne,Oe.data):C.texSubImage2D(C.TEXTURE_2D,Pt,jt,_e,Vt,Lt,Ne,ln,Oe);ht.pixelStorei(C.UNPACK_ROW_LENGTH,cn),ht.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Pe),ht.pixelStorei(C.UNPACK_SKIP_PIXELS,Si),ht.pixelStorei(C.UNPACK_SKIP_ROWS,E),ht.pixelStorei(C.UNPACK_SKIP_IMAGES,k),Pt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&C.generateMipmap(Wt),ht.unbindTexture()},this.initRenderTarget=function(I){Xt.get(I).__webglFramebuffer===void 0&&Nt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Nt.setTextureCube(I,0):I.isData3DTexture?Nt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Nt.setTexture2DArray(I,0):Nt.setTexture2D(I,0),ht.unbindTexture()},this.resetState=function(){rt=0,j=0,ct=null,ht.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}};var Lg=px(F0(),1);var ri=.016666666666666666,Fh=30,Xe=["#ff6b5e","#5bc0f8","#ffd84d","#5fe3a1","#b79cff","#ff9f45","#ff8ac9","#f4f1e8","#2fd3c9","#c5ec4b"],O0=["Coral","Sky","Lemon","Mint","Lilac","Orange","Pink","White","Teal","Lime"],Oh=[1,3,5,10],Bh=[0,4,6,8,10],lf={easy:.8,quick:.9,fierce:.985},cf={off:0,normal:1,fast:2},B0=["day","sunset","overcast","dusk","rain"],zo=["country","town","forest","coast","hills"],kh={country:"Countryside",town:"Old town",forest:"Forest",coast:"Coast",hills:"Mountains"},k0=6.5+1.7,ki=1,da=2,kn=4,Jn=8,es=16,zh=32,Hh=128;var Vh=88,Go=19.5,Vo=.0047,df=20,ff=.0045,hf=22,z0=900,GM=z0/Vh**3,VM=13.5,WM=1.05,Kn=(n,t,e)=>n<t?t:n>e?e:n,Gh=n=>(n=Kn(n,0,1),n*n*(3-2*n)),rn=[{k:"S",name:"Soft",mu:1.035,life:7e3,color:"#ff3b4e"},{k:"M",name:"Medium",mu:1,life:11e3,color:"#ffd21f"},{k:"H",name:"Hard",mu:.968,life:18e3,color:"#ffffff"}],XM=.9;function H0(n){let t=n.wet?XM:1;if(!n.wm)return rn[n.ty].mu*t;let e=n.w,i=(n.temp-98)/100;return t*rn[n.ty].mu*(1-.055*Math.min(e,1)-.3*Math.max(0,Math.min(e,1.35)-.75))*(1-Math.min(.09,i*i*.8))}function ns(n,t,e=n.wm){n.ty=t,n.wm=e,n.w=0,n.wt=[0,0,0,0],n.temp=82,n.mu=H0(n)}function Rs(n){let t={id:n,x:0,z:0,y:0,yaw:0,vx:0,vz:0,r:0,steer:0,i:0,f:0,d:0,slope:0,speed:0,flags:0,hit:0,prog:0,pi:0,ers:.8,pit:0,box:!1,next:1,pen:0,hold:0,wm:0,slot:0,latG:0,lonG:0};return ns(t,1),t}function zi(n,t,e){let i=n.n,s=0,r=0,a=1e12,o=e?0:t.i-7,l=e?i-1:t.i+7;for(let g=o;g<=l;g++){let x=(g+i)%i,p=(x+1)%i,v=n.x[x],S=n.z[x],M=n.x[p]-v,w=n.z[p]-S,b=Kn(((t.x-v)*M+(t.z-S)*w)/(M*M+w*w||1),0,1),_=t.x-v-M*b,y=t.z-S-w*b,T=_*_+y*y;T<a&&(a=T,s=x,r=b)}let c=(s+1)%i,u=n.tx[s]*(1-r)+n.tx[c]*r,d=n.tz[s]*(1-r)+n.tz[c]*r,h=Math.hypot(u,d)||1;u/=h,d/=h;let f=t.x-(n.x[s]+(n.x[c]-n.x[s])*r),m=t.z-(n.z[s]+(n.z[c]-n.z[s])*r);t.i=s,t.f=r,t.cx=u,t.cz=d,t.d=-f*d+m*u,t.y=n.h[s]+(n.h[c]-n.h[s])*r,t.slope=(n.h[c]-n.h[s])/n.ds,t.dist=Math.sqrt(a)}function Wh(n,t){let e=(t.i+t.f)*n.ds,i=e-t.pi,s=n.len;i>s/2&&(i-=s),i<-s/2&&(i+=s);let r=Math.floor(t.prog/s);return t.pi=e,t.prog+=i,Math.floor(t.prog/s)>r&&t.prog>=s?1:0}function Wo(n,t,e){let i=9+e*8,s=n.n,r=(Math.round(-i/n.ds)%s+s)%s,a=e%2?2.6:-2.6;t.x=n.x[r]-n.tz[r]*a,t.z=n.z[r]+n.tx[r]*a,t.yaw=Math.atan2(n.tx[r],n.tz[r]),t.vx=t.vz=t.r=t.steer=t.speed=t.hit=0,t.i=r,zi(n,t),t.pi=(t.i+t.f)*n.ds,t.prog=t.pi-n.len,t.slot=e}function Xh(n,t){let e=t.i;t.x=n.x[e],t.z=n.z[e],t.yaw=Math.atan2(n.tx[e],n.tz[e]),t.vx=n.tx[e]*8,t.vz=n.tz[e]*8,t.r=0,zi(n,t)}function qh(n,t,e,i,s=0){t.merge>0&&(t.merge-=i);let r=t.pit>=2,a=!r&&Math.abs(t.d)>6.5+.5,o=t.mu=H0(t),l=(a?.5:1)*o,c=Kn(e.steer,-1,1),u=(Math.abs(c)<Math.abs(t.steer)||c*t.steer<0?10:5.6)*i;t.steer+=Kn(c-t.steer,-u,u);let d=Math.sin(t.yaw),h=Math.cos(t.yaw),f=t.vx*d+t.vz*h,m=-t.vx*h+t.vz*d,g=e.brake,x=g>.05?0:e.throttle,p=Math.abs(f),v=Math.abs(t.steer),S=Kn(1-p/42,0,1),M=e.abs===!1&&g>.9&&f>9&&!a;M&&(g=.8);let w=(Go+Vo*f*f)*l*(1-.05*s),b=w*Math.sqrt(1-(.52*g)**2)*(M?.38:1-.06*x*S),_=-t.steer*Math.sign(f||1)*Math.min(p/6.8,b*1.03/Math.max(p,1));t.r+=(_-t.r)*Math.min(1,(10+3*g)*i);let y=0,T=x*S*v;e.tc===!1?y=Kn((T-.3)*2.2,0,1):x*=1-.35*S*v*(o<.95?1.4:1),y&&(t.r+=-Math.sign(t.steer)*y*3.4*i),t.yaw+=t.r*i;let R=e.boost&&t.ers>.01&&x>.5&&f>15&&!r,P=0;x>0?P+=x*Math.min(VM*l*(1-.3*y),z0*(1+s*.2+(R?.2:0))/Math.max(f,1)):f>1&&(P-=2.2),P-=GM*(1-s*.2)*f*p+t.slope*6*(d*t.cx+h*t.cz)+(a?.2*f:0)+.028*Math.abs(t.r*f),g&&(f>.6?P-=(df+ff*f*f)*l*g:P-=f>-7?7*g:0),t.ers=Kn(t.ers+(R?-i/8:g>.2&&f>12?i/7*g:x?i/60:i/22),0,1),d=Math.sin(t.yaw),h=Math.cos(t.yaw),f=t.vx*d+t.vz*h,m=-t.vx*h+t.vz*d;let F=f+P*i;g&&f>0&&F<0?f=0:f=F,!x&&!g&&Math.abs(f)<.4&&(f=0);let U=w*(1.12-.5*y)*i;m=Math.abs(m)<=U?0:m-Math.sign(m)*U;let O=Math.abs(m)>1.2;O&&f>0&&(f-=Math.min(f,Math.abs(m)*.5*i)),t.vx=d*f-h*m,t.vz=h*f+d*m,t.x+=t.vx*i,t.z+=t.vz*i,zi(n,t),t.hit=0;let G=t.d>0,rt=(G?n.lr[t.i]:n.ll[t.i])-WM,j=Math.abs(t.d)-rt;if(j>0){let ct=G?-t.cz:t.cz,st=G?t.cx:-t.cx,ut=t.vx*ct+t.vz*st;if(t.x-=ct*j,t.z-=st*j,t.d-=G?j:-j,ut>0){t.vx-=ct*ut*1.25,t.vz-=st*ut*1.25;let Tt=1-Math.min(.35,ut*.022);t.vx*=Tt,t.vz*=Tt,t.hit=ut;let zt=Math.sin(t.yaw)*t.cx+Math.cos(t.yaw)*t.cz,dt=Math.atan2(t.cx*Math.sign(zt||1),t.cz*Math.sign(zt||1))-t.yaw;dt=Math.atan2(Math.sin(dt),Math.cos(dt)),t.yaw+=dt*Math.min(1,.05+ut*.02)}}if(t.speed=f,t.latG+=(t.r*f/9.8-t.latG)*Math.min(1,i*10),t.lonG+=(P/9.8-t.lonG)*Math.min(1,i*10),t.wm&&!r){let ct=Math.min(1.2,Math.abs(t.r*f)/(Go+Vo*f*f)),st=Math.abs(f)*i/rn[t.ty].life*t.wm*(.72+.55*ct*ct+(M?5:0)+(O?2.5:0)+y*3+(a?.6:0));t.w+=st;let ut=t.r>0?1:-1,Tt=ct*.7;t.wt[0]+=st*(1-Tt*ut+.25*g),t.wt[1]+=st*(1+Tt*ut+.25*g),t.wt[2]+=st*(1-Tt*ut+.2*x),t.wt[3]+=st*(1+Tt*ut+.2*x),t.temp+=(74+30*ct+14*g+(O||M?34:0)+y*30+t.w*8-t.temp)*i/7}t.flags=(g>.2?ki:0)|(O||y>.3?da:0)|(a?kn:0)|(t.pit||t.merge>0?Jn:0)|(M?es:0)|(R?zh:0)}var qM=(n,t)=>{let e=(t.i+t.f)*n.ds;return e>n.len/2?e-n.len:e},YM=(n,t)=>n.pit.from+40+t*n.pit.gap;function Yh(n,t,e){let i=n.pit;if(!i||!t.pit&&!t.box)return null;let s=qM(n,t),r=Math.max(0,t.speed);if(t.pit<2){if(s>i.from+14||s<i.from-190)return t.pit=0,null;let l=i.from-s,c=Math.sqrt(hf**2+42*Math.max(0,l));return l>45&&r<c-1?null:(t.pit=1,l<=0&&(t.pit=2,t.box=!1),{...Ho(n,t,i.side*(6.5-2.2)*Gh(1-l/60)),...uf(r,c)})}let a=YM(n,t.slot),o=a-s;return t.pit===2?((o<.5&&r<1.2||o<-1)&&(t.pit=3,t.hold=2.1+Math.abs(Math.sin(t.slot*7+t.prog))*.7+t.pen,t.held=t.hold),{...Ho(n,t,i.side*(i.lane+(i.box-i.lane)*Gh(1-(o-4)/13))),...uf(r,Math.min(hf,Math.sqrt(18*Math.max(0,o-.2))+.4))}):t.pit===3?(t.vx=t.vz=t.r=0,t.hold-=e,t.hold<=0&&(ns(t,t.next),t.pit=4,t.served=!0),{steer:0,throttle:0,brake:1}):s>i.to?(t.pit=0,t.merge=2.5,null):{...Ho(n,t,i.side*(i.lane*(1-Gh((s-i.to+32)/32))+(i.box-i.lane)*Gh(1-(s-a)/13))),...uf(r,s>i.to-34?60:hf)}}var uf=(n,t)=>({throttle:n<t-.4?1:n<t?.3:0,brake:n>t+.5?Kn((n-t)/3,.15,1):0});function Ho(n,t,e,i=0){let s=Math.max(t.speed,0),r=i||9+s*.3,a=Math.round(t.i+t.f+r/n.ds)%n.n,o=n.x[a]-n.tz[a]*e-t.x,l=n.z[a]+n.tx[a]*e-t.z,c=Math.atan2(o,l)-t.yaw;c=Math.atan2(Math.sin(c),Math.cos(c));let u=Math.min(Math.max(s,1)/6.8,(Go+Vo*s*s)*(t.mu||1)/Math.max(s,1));return{steer:Kn(-(2*Math.max(s,4)*Math.sin(c)/r)/u,-1,1)}}var G0=(n,t)=>(n.flags|t.flags)&Jn||n.pit||t.pit;function $h(n,t,e){let i=n.x-t.x,s=n.z-t.z;if(i*i+s*s>36||Math.abs(n.y-t.y)>3||G0(n,t))return 0;let r=Math.sin(n.yaw)*1.35,a=Math.cos(n.yaw)*1.35,o=Math.sin(t.yaw)*1.35,l=Math.cos(t.yaw)*1.35,c=0;for(let u=-1;u<=1;u+=2)for(let d=-1;d<=1;d+=2){let h=n.x+r*u-t.x-o*d,f=n.z+a*u-t.z-l*d,m=Math.hypot(h,f);if(m<2.05&&m>.001){let g=h/m,x=f/m,p=(2.05-m)*e*.7;n.x+=g*p,n.z+=x*p;let v=(n.vx-t.vx)*g+(n.vz-t.vz)*x;v<0&&(n.vx-=g*v*.62,n.vz-=x*v*.62,c=Math.max(c,-v))}}return c}function Zh(n,t){let e=n.x-t.x,i=n.z-t.z;if(e*e+i*i>27||Math.abs(n.y-t.y)>3||G0(n,t))return null;let s=e*t.cx+i*t.cz,r=Math.abs(n.d-t.d);if(Math.abs(s)>4.7||r>1.8)return null;let a=Math.hypot(e,i)||1;return{v:-((n.vx-t.vx)*e+(n.vz-t.vz)*i)/a,f:s,along:-Math.sign(s)*((n.vx-t.vx)*t.cx+(n.vz-t.vz)*t.cz)}}function Jh(n,t){let e=0;if(n.speed<30)return 0;let i=Math.sin(n.yaw),s=Math.cos(n.yaw);for(let r of t){if(r===n||Math.abs(n.y-r.y)>3)continue;let a=r.x-n.x,o=r.z-n.z,l=a*i+o*s;l>4&&l<38&&Math.abs(a*s-o*i)<1.8&&(e=Math.max(e,1-(l-4)/34))}return e}function V0(n,t,e){let i=t.i+t.f+Math.max(0,t.speed)*e/n.ds,s=Math.floor(i);return(n.v[s%n.n]+(n.v[(s+1)%n.n]-n.v[s%n.n])*(i-s))*Math.sqrt(Math.min(1.03,t.mu||1))}function pf(n,t,e,i){if(i.brake){let s=V0(n,t,.12)*.985,r=t.speed-s;r>1.2?(e.brake=Math.max(e.brake,Math.min(1,r/5)),e.throttle=0):r>0&&(e.throttle=Math.min(e.throttle,.3))}if(i.steer&&t.speed>6&&Math.abs(t.d)<6.5+4){let s=1-Math.min(1,Math.abs(e.steer)*1.6),r=Math.round(t.i+t.f+(9+t.speed*.3)/n.ds)%n.n,a=Kn(t.d,1.3-6.5,6.5-1.3);e.steer=Kn(e.steer+Ho(n,t,a+(n.line[r]-a)*.5*s).steer*(.7+.3*s),-1,1)}return e.tc=i.tc,e.abs=i.abs,e}function W0(n,t,e,i){let s=Math.max(t.speed,0),r=n.n,a=n.cn.length?n.cn[n.nx[t.i]]:null,o=a?(a[0]-t.i+r)%r*n.ds:999,l=a?a[1]:1,c=e.aggr??.4,u=null,d=40,h=null,f=-26;for(let y of i){if(y===t||Math.abs(y.y-t.y)>3||y.pit||y.flags&Jn)continue;let T=(y.x-t.x)*t.cx+(y.z-t.z)*t.cz;Math.abs(y.d-t.d)>9||(T>1&&T<d&&(d=T,u=y),T<0&&T>f&&(f=T,h=y))}if(a&&e.ck!==n.nx[t.i]&&(e.ck=n.nx[t.i],e.plan=0,e.late=1,e.rolled=!1,e.wide=Math.random()<(e.push??.3)),a&&!e.rolled&&o<60+s*1.3&&!e.done&&!e.tame){let y=Math.random(),T=h&&f>-14;if(e.rolled=!0,u&&d<11+s*.24&&s>u.speed-4&&y<c){let R=u.d*l>1.6;e.plan=R?2:1,e.late=R?1.01:1.045+c*.065}else T&&h.speed>s-3&&y<(e.def??.35)?e.plan=3:Math.random()<(e.slip??.025)*(T?1.8:1)&&(e.plan=4,e.late=1.06+Math.random()*.05)}let m=9+s*.3,g=Math.round(t.i+t.f+m/n.ds)%r,x=n.line[g]+e.lane,p=3.1;e.plan===1?(x=l*(6.5-1.5),p=0):e.plan===2?x=-l*(6.5-1.6):e.plan===3&&(x=o>40?l*(6.5-2.6):x*.5+l*(6.5-2.6)*.5);let v=V0(n,t,.1)*e.pace*(o>12&&e.late||1),S=!1,M=!1,w=0,b=0;for(let y of i){if(y===t||Math.abs(y.y-t.y)>3||y.pit||y.flags&Jn)continue;let T=y.x-t.x,R=y.z-t.z,P=T*t.cx+R*t.cz,F=y.d-t.d,U=Math.abs(F);P>0&&P<9+s*.25&&U<2.7&&y.speed<s+2?p&&(x+=(y.d>0?-1:1)*(e.clean?3.8:p)):Math.abs(P)<5.5&&U<3&&(x-=Math.sign(F||1)*(e.wide&&o>60?-(e.push??.3)*.9:1.2)),Math.abs(P)<4.7&&U<2.05&&(b=-Math.sign(F||1));let O=s-y.speed;if(P>0&&P<10+Math.max(0,O)**2/26&&O>-2){let G=F+((y.vx-t.vx)*-t.cz+(y.vz-t.vz)*t.cx)*Math.min(.5,P/Math.max(O,8));Math.min(U,Math.abs(G))<(e.plan===1?1.75:2.1)&&(v=Math.min(v,Math.max(y.speed<9?7:0,y.speed+Math.sqrt(34*Math.max(0,P-6.2))-(P<5.6?1.5:0)+(e.push>.5?1.2:0))))}s<8&&v>14&&T*T+R*R<25&&(S=!0,M=P>.3||P>-.3&&y.id<t.id,w=Math.sign(F||1))}if(e.off=e.off??t.d,e.off+=(x-e.off)*(e.plan===1?.06:.04),b){let y=t.d+b*(s<15?2.2:1.1);(y-e.off)*b>0&&(e.off+=(y-e.off)*.3)}if(e.jam=S?(e.jam||0)+1:Math.max(0,(e.jam||0)-3),e.jam>60&&(e.jam=0,M?e.lift=45:e.off=t.d-w*2.4),e.lift>0)return e.lift--,{steer:0,throttle:0,brake:s>.5?1:0};let _=o>90&&s>35&&!e.done&&(u&&d<26?t.ers>.12:h?t.ers>.3:t.ers>.85);return{...Ho(n,t,Kn(e.off,-6.5+1.2,6.5-1.2),m),throttle:s<v?1:s<v+1?.4:0,brake:s>v+1.5?Kn((s-v)/4.5,.2,1):0,boost:_}}var Z0=17,An=3,is=6.5*2+4.5,X0=7,q0=.095,mn=(n,t)=>(n%t+t)%t;function xi(n,t){let e=n.length,i=[0];for(let l=0;l<e;l++){let c=n[l],u=n[(l+1)%e];i.push(i[l]+Math.hypot(u[0]-c[0],u[1]-c[1]))}let s=i[e],r=Math.min(5e3,Math.max(12,Math.round(s/t)||12)),a=[],o=0;for(let l=0;l<r;l++){let c=l/r*s;for(;o<e-1&&i[o+1]<c;)o++;let u=n[o],d=n[(o+1)%e],h=(c-i[o])/(i[o+1]-i[o]||1);a.push([u[0]+(d[0]-u[0])*h,u[1]+(d[1]-u[1])*h])}return a}var Kh=n=>{let t=0;for(let e=0;e<n.length;e++){let i=n[(e+1)%n.length];t+=Math.hypot(i[0]-n[e][0],i[1]-n[e][1])}return t};function fr(n,t){let e=n.length;for(let i=0;i<t;i++){let s=n.map(r=>[r[0],r[1]]);for(let r=0;r<e;r++){let a=s[(r+e-1)%e],o=s[(r+1)%e];n[r][0]=s[r][0]*.5+(a[0]+o[0])*.25,n[r][1]=s[r][1]*.5+(a[1]+o[1])*.25}}return n}function Zo(n){let t=n.length,e=new Float32Array(t);for(let i=0;i<t;i++){let s=n[(i+t-1)%t],r=n[i],a=n[(i+1)%t],o=r[0]-s[0],l=r[1]-s[1],c=a[0]-r[0],u=a[1]-r[1];e[i]=Math.atan2(o*u-l*c,o*c+l*u)/((Math.hypot(o,l)+Math.hypot(c,u))/2||1)}return e}function Xo(n,t){for(let e=0;e<14;e++){let i=0;for(let s=0;s<25;s++){let r=Zo(n),a=n.length,o=0,l=new Map;for(let c=0;c<a;c++)if(Math.abs(r[c])>1/Z0){o++;for(let u=-2;u<=2;u++){let d=mn(c+u,a),h=n[(d+a-1)%a],f=n[(d+1)%a];l.set(d,[(h[0]+f[0])/2-n[d][0],(h[1]+f[1])/2-n[d][1]])}}for(let[c,[u,d]]of l)n[c][0]+=u*.8,n[c][1]+=d*.8;if(i=o,!o)break}if(n=xi(n,t),!i)break}return n}function fa(n){let t=n.length,e=[];for(let i=0;i<t;i++){let s=n[i],r=n[(i+1)%t],a=r[0]-s[0],o=r[1]-s[1];for(let l=i+2;l<t;l++){if(i===0&&l===t-1)continue;let c=n[l];if(Math.abs(c[0]-s[0])>14||Math.abs(c[1]-s[1])>14)continue;let u=n[(l+1)%t],d=u[0]-c[0],h=u[1]-c[1],f=a*h-o*d;if(!f)continue;let m=((c[0]-s[0])*h-(c[1]-s[1])*d)/f,g=((c[0]-s[0])*o-(c[1]-s[1])*a)/f;m>=0&&m<1&&g>=0&&g<1&&e.push({i,j:l,sin:Math.abs(f)/(Math.hypot(a,o)*Math.hypot(d,h)),x:s[0]+a*m,y:s[1]+o*m})}}return e}var Yo=(n,t,e)=>{let i=Math.abs(n-t);return Math.min(i,e-i)};function $M(n,t,e,i,s){for(let r of e){let a=(is*1.35/Math.max(.3,r.sin)+8)/s;if(Yo(n,r.i,i)<a&&Yo(t,r.j,i)<a||Yo(n,r.j,i)<a&&Yo(t,r.i,i)<a)return!0}return!1}function mf(n,t,e,i){let s=n.length,r=Math.ceil(62/t),a=null;for(let o=0;o<s;o++)for(let l=o+r;l<s;l++){if(s-(l-o)<r)continue;let c=n[l][0]-n[o][0],u=n[l][1]-n[o][1];if(c>is||c<-is||u>is||u<-is)continue;let d=Math.hypot(c,u);if(!(d>=is||$M(o,l,e,s,t))&&((!a||d<a.d)&&(a={d,x:(n[o][0]+n[l][0])/2,y:(n[o][1]+n[l][1])/2}),i)){let h=(is+.6-d)*.22/(d||1);n[o][0]-=c*h,n[o][1]-=u*h,n[l][0]+=c*h,n[l][1]+=u*h}}return a}function Y0(n,t,e){let i=n.length;if(!t.length)return new Float32Array(i);let s=t.map(o=>{let l=Math.ceil(((6.5+3)/Math.max(.3,o.sin)+9)/e),c=[],u=[];for(let d=-l;d<=l;d++)c.push(mn(o.i+d,i)),u.push(mn(o.j+d,i));return[c,u]}),r=null,a=1e9;for(let o=0;o<1<<t.length;o++){let l=new Float32Array(i),c=!1;for(let d=0;d<24;d++){let h=!1;if(s.forEach((f,m)=>{let[g,x]=o>>m&1?f:[f[1],f[0]],p=0;for(let v of x)l[v]>p&&(p=l[v]);for(let v of g)l[v]<p+X0-.01&&(l[v]=p+X0,h=!0)}),!h){c=!0;break}for(let f=0;f<2;f++){for(let m=0;m<i;m++){let g=l[mn(m-1,i)]-q0*e;l[m]<g&&(l[m]=g)}for(let m=i-1;m>=0;m--){let g=l[(m+1)%i]-q0*e;l[m]<g&&(l[m]=g)}}}let u=Math.max(...l);c&&u<a&&(a=u,r=l)}if(!r||a>24)return null;for(let o=0;o<14;o++){let l=r.slice();for(let c=0;c<i;c++)r[c]=(l[mn(c-1,i)]+l[c]*2+l[(c+1)%i])/4}for(let o of t)if(Math.abs(r[o.i]-r[o.j])<5.4)return null;return r}var $o=.95,gf=1350,pa=4300,xf=4,jh=135,Cs=(n,t,e)=>Math.min(n.j-n.i,t-(n.j-n.i))*e;function qo(n,t,e){let i=n.filter(s=>s.bridge=s.sin>=.42&&Cs(s,t,e)>=jh);return i.length>xf&&i.sort((s,r)=>Cs(r,t,e)-Cs(s,t,e)).slice(xf).forEach(s=>s.bridge=!1),n}function $0(n,t,e){let{i,j:s}=t,r=n.length;return(s-i)*e<jh?n.slice(0,i+1).concat(n.slice(s+1)):(r-(s-i))*e<jh?n.slice(i+1,s+1):n.slice(0,i+1).concat(n.slice(i+1,s+1).reverse(),n.slice(s+1))}function ZM(n,t){let e=0,i=0,s=0,r=0,a=0;for(let[f,m]of n)e+=f/n.length,i+=m/n.length;for(let[f,m]of n)s+=(f-e)**2,r+=(f-e)*(m-i),a+=(m-i)**2;let o=Math.atan2(2*r,s-a)/2,l=-Math.sin(o),c=Math.cos(o),u=1e9,d=-1e9;for(let[f,m]of n){let g=(f-e)*l+(m-i)*c;u=Math.min(u,g),d=Math.max(d,g)}if(d-u>=t)return;let h=t/Math.max(1,d-u)-1;for(let f of n){let m=((f[0]-e)*l+(f[1]-i)*c)*h;f[0]+=l*m,f[1]+=c*m}}function Hi(n,t=!1,e=0){let i=[];for(let g of n)(!i.length||Math.hypot(g[0]-i[i.length-1][0],g[1]-i[i.length-1][1])>1e-6)&&i.push([+g[0],+g[1]]);let s=i.length>2?Kh(i):0;if(i.length<6||!(s>150))return{ok:!1,msg:"Draw a bigger loop."};let r=1e9,a=1e9,o=-1e9,l=-1e9;for(let[g,x]of i)r=Math.min(r,g),a=Math.min(a,x),o=Math.max(o,g),l=Math.max(l,x);let c=(r+o)/2,u=(a+l)/2,d=6,h=$o,f=[],m=1;for(let g=0;g<16;g++){let x=g>=13;f=[];let p=xi(i.map(U=>[(U[0]-c)*h,(U[1]-u)*h]),d);if(p=fr(p,5+(g>4?(g-4)**2*5:0)),g>8&&ZM(p,45*(g-8)),x){let U=p.length;p=xi(fr(xi(p,Kh(p)/60),6+(g-13)*40),d)}let v=Kh(p);if(!(v>60))return{ok:!1,msg:"Draw a bigger loop."};if(v*m<gf||v>pa){let U=v>pa?pa*.97/v:gf*1.03/v;h*=U;for(let O of p)O[0]*=U,O[1]*=U;p=xi(p,d)}let S=[];{let U=Zo(fr(p.map(G=>G.slice()),1)),O=p.length;for(let G=0;G<O;G++)Math.abs(U[G])>1/(Z0-2)&&Math.abs(U[G])>=Math.abs(U[mn(G-1,O)])&&Math.abs(U[G])>Math.abs(U[(G+1)%O])&&S.push(p[G].slice())}p=Xo(p,d);let M=qo(fa(p),p.length,d),w=U=>(Cs(U,p.length,d)>48&&f.push([U.x,U.y]),p=$0(p,U,d),p.length<24?!1:(p=Xo(fr(xi(p,d),4),d),M=qo(fa(p),p.length,d),!0)),b=!0;for(let U=0;U<40&&b;U++){let O=M.filter(G=>!G.bridge).sort((G,rt)=>Cs(G,p.length,d)-Cs(rt,p.length,d))[0];if(!O)break;b=w(O)}if(!b||M.some(U=>!U.bridge))continue;for(let U=0;U<60&&mf(p,d,M,!0);U++)fr(p,1),U%6===5&&(p=Xo(xi(p,d),d),M=fa(p));p=Xo(xi(p,d),d),p=fr(xi(p,An),4),p=xi(p,An),M=qo(fa(p),p.length,An);let _=Kh(p),y=mf(p,An,M,!1);if(M.some(U=>!U.bridge)){g>1&&(m=1);continue}if((!(_>gf*.72)||_>pa*1.15)&&!x){h*=_>pa?.93:1.1;continue}if(y&&y.d<is-2.2){_*1.13<pa&&(h*=1.13,m=9);continue}t&&(p.reverse(),M=qo(fa(p),p.length,An));let T=Y0(p,M,An);if(!T){let U=M.sort((O,G)=>Cs(O,p.length,An)-Cs(G,p.length,An))[0];if(p=Xo(fr(xi($0(p,U,An),An),6),An),f.push([U.x,U.y]),M=qo(fa(p),p.length,An),M.some(O=>!O.bridge)||(T=mf(p,An,M,!1))&&T.d<is-2.2||!(T=Y0(p,M,An)))continue}if(Zo(p).some(O=>Math.abs(O)>1/13))continue;let R=JM(p,T,M.length,e),P=U=>({x:U[0]/h+c,y:U[1]/h+u}),F=new Set;for(let U of S){let O=null,G=34;R.cn.forEach(([rt],j)=>{let ct=Math.hypot(R.x[rt]-U[0],R.z[rt]-U[1]);ct<G&&(G=ct,O=j+1)}),O&&F.add(O)}return{ok:!0,track:R,map:(U,O)=>[U/h+c,O/h+u],notes:{bridges:M.length,untangled:f.map(P),eased:[...F].sort((U,O)=>U-O),scaled:h>$o*1.06?1:h<$o*.94?-1:0}}}return{ok:!1,msg:"This line did not make a circuit. Undo, or draw another loop."}}function J0(n){let t=[];for(let d of n)(!t.length||Math.hypot(d[0]-t[t.length-1][0],d[1]-t[t.length-1][1])>.5)&&t.push(d);let e=7,i={corners:[],crossings:[],length:0,straight:0};if(t.length<4)return i;let s=[t[0].slice()],r=e/$o;for(let d=1;d<t.length;d++){let[h,f]=t[d-1],[m,g]=t[d],x=Math.hypot(m-h,g-f);for(;x>=r;)h+=(m-h)*r/x,f+=(g-f)*r/x,s.push([h,f]),x=Math.hypot(m-h,g-f),r=e/$o;r-=x}let a=s.length;if(i.length=a*e,a<8)return i;for(let d=0;d<7;d++){let h=s.map(f=>f.slice());for(let f=1;f<a-1;f++)for(let m of[0,1])s[f][m]=h[f][m]*.5+(h[f-1][m]+h[f+1][m])*.25}let o=new Float32Array(a);for(let d=1;d<a-1;d++){let h=s[d][0]-s[d-1][0],f=s[d][1]-s[d-1][1],m=s[d+1][0]-s[d][0],g=s[d+1][1]-s[d][1];o[d]=Math.atan2(h*g-f*m,h*m+f*g)/e}let l=0;for(let d=1;d<a-3;){let h=Math.abs(o[d])>.007692307692307693?Math.sign(o[d]):0;if(!h){l++,i.straight=Math.max(i.straight,l*e),d++;continue}let f=d,m=d,g=0;for(;f<a-1&&Math.sign(o[f])===h&&Math.abs(o[f])>1/130;)g+=Math.abs(o[f])*e,Math.abs(o[f])>Math.abs(o[m])&&(m=f),f++;if(g>.35&&f<a-2){let x=s[m-1],p=s[m+1],v=Math.hypot(p[0]-x[0],p[1]-x[1])||1;i.corners.push({x:s[m][0],y:s[m][1],ox:(p[1]-x[1])/v*h,oy:-(p[0]-x[0])/v*h}),l=0}d=f}let c=[];for(let d=0;d<a-1;d++){let h=s[d],f=s[d+1],m=f[0]-h[0],g=f[1]-h[1];for(let x=d+3;x<a-1;x++){let p=s[x];if(Math.abs(p[0]-h[0])>20||Math.abs(p[1]-h[1])>20)continue;let v=s[x+1][0]-p[0],S=s[x+1][1]-p[1],M=m*S-g*v;if(!M)continue;let w=((p[0]-h[0])*S-(p[1]-h[1])*v)/M,b=((p[0]-h[0])*g-(p[1]-h[1])*m)/M;w>=0&&w<1&&b>=0&&b<1&&c.push({x:h[0]+m*w,y:h[1]+g*w,arc:(x-d)*e,sin:Math.abs(M)/(Math.hypot(m,g)*Math.hypot(v,S))})}}let u=0;for(let d of c)d.bridge=d.sin>=.42&&d.arc>=jh&&u<xf,d.bridge&&u++;return i.crossings=c,i}function K0(n){let t=n.length;if(t<6)return n;let e=n[t-1],i=n[0],s=Math.hypot(i[0]-e[0],i[1]-e[1]);if(s<8)return n;let r=(d,h)=>{let f=d,m=0;for(;f+h>=0&&f+h<t&&m<34;)m+=Math.hypot(n[f+h][0]-n[f][0],n[f+h][1]-n[f][1]),f+=h;let g=Math.hypot(n[f][0]-n[d][0],n[f][1]-n[d][1])||1;return[(n[d][0]-n[f][0])/g,(n[d][1]-n[f][1])/g]},a=r(t-1,-1),o=r(0,1),l=Math.min(s*.85,210)/3*1.25,c=n.slice(),u=Math.max(3,Math.round(s/7));for(let d=1;d<u;d++){let h=d/u,f=1-h;c.push([0,1].map(m=>f**3*e[m]+3*f*f*h*(e[m]+a[m]*l)+3*f*h*h*(i[m]+o[m]*l)+h**3*i[m]))}return c}function JM(n,t,e,i){let s=n.length,r=Zo(n);for(let v=0;v<6;v++){let S=r.slice();for(let M=0;M<s;M++)r[M]=(S[mn(M-1,s)]+2*S[M]+S[(M+1)%s])/4}let a=0,o=-1;for(let v=0;v<s;v++){let S=0;for(;S<s&&Math.abs(r[(v+S)%s])<.0045&&t[(v+S)%s]<.3;)S++;S>o&&(o=S,a=v)}let l=mn(a+Math.round(Math.min(Math.max(o*.45,Math.min(30,o*.8)),48)),s),c=!0,u=Math.round(o*An),d=l;if(i){l=mn(l+Math.round(i*s),s);for(let v=-30;v<6;v++){let S=mn(l+v,s);(t[S]>.5||Math.abs(r[S])>1/70)&&(c=!1)}c||(l=d)}let h=v=>Array.from({length:s},(S,M)=>v[(M+l)%s]);n=h(n),t=h(t),r=h(r);let f=[],m=[];for(let v=0;v<s;v++){let S=n[mn(v-1,s)],M=n[(v+1)%s],w=Math.hypot(M[0]-S[0],M[1]-S[1]),b=-(M[1]-S[1])/w,_=(M[0]-S[0])/w,y=t[v]>.8?6.5+1.3:6.5+6.5,T=y,R=y;for(let P=0;P<s;P++){if(Yo(v,P,s)*An<45||Math.abs(t[v]-t[P])>4.5)continue;let F=n[P][0]-n[v][0],U=n[P][1]-n[v][1];if(Math.abs(F)>30||Math.abs(U)>30)continue;let O=Math.hypot(F,U),G=F*b+U*_,rt=Math.max(6.5+.9,O/2-.8);G>0?T=Math.min(T,rt):R=Math.min(R,rt)}m.push(T),f.push(R)}let g=v=>{let S=v.map((M,w)=>{let b=99;for(let _=-5;_<=5;_++)b=Math.min(b,v[mn(w+_,s)]);return b});for(let M=0;M<6;M++)S=S.map((w,b)=>(S[mn(b-1,s)]+2*w+S[(b+1)%s])/4);return S},x=[];for(let v=0;v<s;){let S=Math.abs(r[v])>.007692307692307693?Math.sign(r[v]):0;if(!S){v++;continue}let M=v,w=v;for(;M<s&&Math.sign(r[M])===S&&Math.abs(r[M])>1/130;)Math.abs(r[M])>Math.abs(r[w])&&(w=M),M++;M-v>5&&x.push([w,S]),v=M}let p=v=>v.map(S=>Math.round(S*100)/100);return Qh({x:p(n.map(v=>v[0])),z:p(n.map(v=>v[1])),h:p(t),ll:p(g(f)),lr:p(g(m)),cn:x,straight:u,bridges:e,startOk:c})}var j0=n=>({x:n.x,z:n.z,h:n.h,ll:n.ll,lr:n.lr,cn:n.cn,straight:n.straight,bridges:n.bridges});function Qh(n){let t=n.x.length,e=0;n.n=t,n.tx=new Float32Array(t),n.tz=new Float32Array(t);for(let h=0;h<t;h++){let f=mn(h-1,t),m=(h+1)%t,g=n.x[m]-n.x[f],x=n.z[m]-n.z[f],p=Math.hypot(g,x)||1;n.tx[h]=g/p,n.tz[h]=x/p,e+=Math.hypot(n.x[m]-n.x[h],n.z[m]-n.z[h])}n.len=e,n.ds=e/t;let i=new Float32Array(t),s=h=>n.x[h]-n.tz[h]*i[h],r=h=>n.z[h]+n.tx[h]*i[h],a=6.5-1.7;for(let[h,f]of[[14,60],[8,80],[4,90],[2,60],[1,40]])for(let m=0;m<f;m++)for(let g=0;g<t;g++){let x=mn(g-h,t),p=(g+h)%t,v=(s(x)+s(p))/2-s(g),S=(r(x)+r(p))/2-r(g);i[g]=Math.max(-a,Math.min(a,i[g]+(-v*n.tz[g]+S*n.tx[g])*.7))}for(let h=0;h<6;h++){let f=i.slice();for(let m=0;m<t;m++)i[m]=(f[mn(m-1,t)]+2*f[m]+f[(m+1)%t])/4}n.line=i;let o=Array.from({length:t},(h,f)=>[s(f),r(f)]),l=new Float32Array(t),c=h=>{let f=o[(h+1)%t];return Math.hypot(f[0]-o[h][0],f[1]-o[h][1])},u=Zo(o);for(let h=0;h<4;h++){let f=u.slice();for(let m=0;m<t;m++)u[m]=(f[mn(m-1,t)]+2*f[m]+f[(m+1)%t])/4}for(let h=0;h<t;h++){let f=1/Math.max(1e-5,Math.abs(u[h])),m=1-Vo*.9*f;l[h]=m<=0?Vh:Math.min(Vh,Math.sqrt(Go*.9*f/m))}let d=l.slice();n.brake=new Uint8Array(t);for(let h=0;h<2;h++)for(let f=t-1;f>=0;f--){let m=Math.sqrt(l[(f+1)%t]**2+2*(df+ff*l[(f+1)%t]**2)*.8*c(f));m<l[f]&&(l[f]=m)}for(let h=0;h<t;h++){let f=l[(h+1)%t];n.brake[h]=l[h]<d[h]-1&&f<l[h]-.15?1:0}if(n.nx=new Uint16Array(t),n.cn.length)for(let h=0;h<t;h++){let f=0,m=1e9;n.cn.forEach(([g],x)=>{let p=(g-h+t)%t;p<m&&(m=p,f=x)}),n.nx[h]=f}n.pit=KM(n),n.v=l,n.corners=n.cn.length,n.trap=Math.round(t*.12);{let h=0;for(let f=Math.round(20/n.ds);f<t;f++)n.brake[(f+1)%t]&&!n.brake[f]&&l[f]>h+.5&&(h=l[f],n.trap=(f-3+t)%t)}return n}function KM(n){let t=n.n,e=(a,o)=>{let l=h=>n.h[mn(h,t)]<.6&&(!o||(a>0?n.lr:n.ll)[mn(h,t)]>6.5+5.8),c=Math.min(140,n.len*.14),u=0,d=0;for(;u*n.ds<c&&l(-u-1);)u++;for(;d*n.ds<100&&l(d+1);)d++;return{side:a,wide:o,from:-u*n.ds,to:d*n.ds}},i=a=>a.to-a.from,s=a=>a.from<-50&&a.to>30&&i(a)>125,r=[e(1,!0),e(-1,!0)].sort((a,o)=>i(o)-i(a))[0];return s(r)||(r={...e(1,!1),wide:!1}),i(r)<110&&(r.from=-80,r.to=60),r.lane=r.wide?6.5+2.1:6.5-1.9,r.box=r.wide?6.5+4.45:6.5-.6,r.gap=Math.min(7.5,(i(r)-85)/9),r}var vf=class{constructor(t){this.url=t+"?s="+Array.from(crypto.getRandomValues(new Uint8Array(16)),i=>i.toString(16).padStart(2,"0")).join(""),this.readyState=0,this.out=[],this.state=null,this.busy=0,this.bufferedAmount=0;let e=this.es=new EventSource(this.url);e.onopen=()=>{this.readyState||(this.readyState=1,this.onopen?.())},e.onmessage=i=>this.onmessage?.({data:i.data}),e.addEventListener("b",i=>{let s=atob(i.data),r=new Uint8Array(s.length);for(let a=0;a<s.length;a++)r[a]=s.charCodeAt(a);this.onmessage?.({data:r.buffer})}),e.onerror=()=>this.close()}send(t){this.readyState===1&&(typeof t=="string"?this.out.push(t):this.state=btoa(String.fromCharCode(...new Uint8Array(t))),this.t||(this.t=setTimeout(()=>this.flush(),typeof t=="string"?8:40)))}async flush(){if(this.t=0,this.busy>2){this.t=setTimeout(()=>this.flush(),30);return}let t=[...this.out,this.state].filter(Boolean).join(`
`);if(this.out=[],this.state=null,!!t){this.busy++;try{(await fetch(this.url,{method:"POST",body:t})).status===410&&this.close()}catch{this.close()}this.busy--}}close(){this.readyState!==3&&(this.readyState=3,clearTimeout(this.t),this.es.close(),setTimeout(()=>this.onclose?.({}),0))}},tu=class{constructor(t){this.on=t,this.samples=[],this.offset=0,this.rtt=0,this.open=!1,this.stop=!1,this.slow=!1,this.fails=0}connect(t){this.hello=t,this.stop=!1,clearTimeout(this.swapT);let e=this.ws=this.dial(),i=!1;e.onopen=()=>{clearTimeout(s),this.fails=0,i=!0,this.open=!0,this.samples=[],this.send({t:"hello",...this.hello()}),this.sync(),this.on({t:"open"})};let s=setTimeout(()=>{!i&&this.ws===e&&(this.slow=!this.slow,e.onclose=null,e.close(),this.lost(e,!1))},6e3);this.listen(e),e.onclose=()=>{clearTimeout(s),!i&&++this.fails>=2&&(this.fails=0,this.slow=!this.slow),this.lost(e,i)},clearInterval(this.timer),this.timer=setInterval(()=>this.ping(),1e3)}dial(){let t=(document.querySelector("meta[name=chalk-server]")?.content||`${location.protocol==="https:"?"wss":"ws"}://${location.host}`)+"/ws";if(this.slow)return new vf(t.replace(/^ws/,"http"));let e=new WebSocket(t);return e.binaryType="arraybuffer",e}sync(){for(let t=0;t<6;t++)setTimeout(()=>this.ping(),t*90)}lost(t,e){this.ws===t&&(this.open=!1,this.stop||(this.on({t:"down"}),setTimeout(()=>{this.ws===t&&!this.stop&&this.connect(this.hello)},e?150:500)))}listen(t){t.onmessage=e=>{if(this.ws!==t)return;if(typeof e.data!="string")return this.on({t:"snap",v:new DataView(e.data)});let i=JSON.parse(e.data);if(i.t==="pong"){let s=performance.now(),r=s-i.c;this.samples.push({rtt:r,off:i.s-(s-r/2)}),this.samples.length>12&&this.samples.shift();let a=this.samples.reduce((o,l)=>l.rtt<o.rtt?l:o);this.offset=a.off,this.rtt=r;return}i.t==="hi"&&(this.inst=i.inst,i.life&&this.plan(i.life*1e3-35e3)),this.on(i)}}plan(t){clearTimeout(this.swapT),this.swapT=setTimeout(()=>this.swap(),t)}swap(){let t=this.ws;if(this.stop||t?.readyState!==1)return;let e=this.dial(),i=()=>{this.ws===t&&(e.onmessage=e.onclose=null,e.close(),this.plan(4e3))},s=setTimeout(i,6e3);e.onclose=()=>{clearTimeout(s),i()},e.onopen=()=>e.send('{"t":"probe"}'),e.onmessage=r=>{let a;try{a=JSON.parse(r.data)}catch{return}if(a.t==="inst"){if(clearTimeout(s),a.inst!==this.inst||this.ws!==t)return i();t.onclose=null,this.ws=e,this.listen(e),e.onclose=()=>this.lost(e,!0),this.send({t:"hello",swap:!0,...this.hello()})}}}retry(){let t=this.ws;this.ws=null,t.onclose=null,t.close(),this.open=!1,setTimeout(()=>{!this.stop&&!this.ws&&this.connect(this.hello)},400)}ping(){this.ws?.readyState===1&&this.ws.send(`{"t":"ping","c":${performance.now()}}`)}send(t){this.ws?.readyState===1&&this.ws.send(JSON.stringify(t))}raw(t){this.ws?.readyState===1&&this.ws.bufferedAmount<4e3&&this.ws.send(t)}now(){return performance.now()+this.offset}};var ma=n=>{let t=[],e=n.length;for(let i=0;i<e;i++){let[s,r,a,o]=[-1,0,1,2].map(l=>n[(i+l+e)%e]);for(let l=0;l<1;l+=.1)t.push([0,1].map(c=>Math.round(.5*(2*r[c]+(a[c]-s[c])*l+(2*s[c]-5*r[c]+4*a[c]-o[c])*l*l+(3*r[c]-s[c]-3*a[c]+o[c])*l**3))))}return t},ga=[{id:"p1",name:"Kite Bay",env:"coast",desc:"Fast sweeps along the sea",pts:ma([[120,420],[420,430],[720,420],[880,330],[860,180],[700,110],[560,190],[420,230],[280,120],[120,140],[50,280]])},{id:"p2",name:"Shoelace",env:"country",desc:"Crosses over itself on a bridge",pts:ma([[80,470],[300,400],[520,270],[740,120],[900,110],[950,260],[860,420],[700,430],[520,270],[330,110],[130,90],[40,250]])},{id:"p3",name:"Paperclip",env:"forest",desc:"Long straights, slow hairpins",pts:ma([[80,500],[500,505],[860,490],[930,400],[830,330],[500,335],[250,320],[200,240],[290,170],[600,180],[840,160],[890,80],[780,20],[400,25],[90,40],[20,240]])},{id:"p4",name:"Bell Street",env:"town",desc:"Tight corners between houses",pts:ma([[100,480],[420,500],[640,400],[800,480],[940,400],[900,260],[760,210],[840,90],[700,20],[520,90],[470,240],[340,280],[240,160],[100,190],[40,340]])},{id:"p5",name:"Goat Pass",env:"hills",desc:"Mountain switchbacks",pts:ma([[60,520],[500,530],[900,510],[960,420],[860,350],[640,400],[520,330],[640,240],[860,250],[930,150],[820,60],[600,110],[430,60],[330,160],[380,300],[240,390],[110,300],[40,400]])},{id:"p6",name:"The Dish",env:"country",desc:"Two bends, nowhere to hide",pts:ma([[220,100],[500,90],[780,100],[930,200],[930,330],[780,430],[500,440],[220,430],[70,330],[70,200]])}];var Q0=0,pr=0,en={now:()=>(pr||performance.now())-Q0,get paused(){return!!pr},pause(){pr||(pr=performance.now())},resume(){pr&&(Q0+=performance.now()-pr,pr=0)}};var qe=()=>Math.round(en.now()),_f=(n,t)=>String(n??"").replace(/[\u0000-\u001f<>]/g,"").trim().slice(0,t),yf=n=>({len:Math.round(n.len),corners:n.corners,bridges:n.bridges,straight:n.straight}),jM=ga.map(n=>({id:n.id,name:n.name,by:"",color:7,pts:n.pts,flip:!1,start:0,env:n.env,desc:n.desc,...yf(Hi(n.pts).track)}));function tg(n,{urls:t,onKick:e,onChange:i,extra:s=[],recs:r={},rules:a={},roster:o=null,watch:l=!1}){let c=new Map,u=[];for(let N of s){let C=Hi(N.pts,N.flip,N.start||0);C.ok&&u.push({by:"",color:7,start:0,...N,...yf(C.track)})}for(let N of jM)u.push({...N});for(let N of u)r[N.id]&&(N.rec=r[N.id]);let d={laps:3,grid:6,pace:"quick",time:"day",wear:"normal",pens:!0,kind:"race",...a},h=1,f=1,m=0,g=null,x="lobby",p=(N,C)=>{N.ws?.open&&N.ws.send(JSON.stringify(C))},v=N=>{let C=JSON.stringify(N);for(let Y of c.values())Y.ws?.open&&Y.ws.send(C)},S=()=>[...c.values()].filter(N=>N.ws);function M(){c.get(m)?.ws||(m=S()[0]?.id||0),i(),v({t:"lobby",phase:x,leader:m,set:d,urls:t(),players:[...c.values()].map(N=>({id:N.id,name:N.name,color:N.color,wins:N.wins,vote:N.vote,on:!!N.ws})),wall:u.map(N=>N.id)})}let w=N=>({t:"track",id:N.id,name:N.name,by:N.by,color:N.color,pts:N.pts,flip:N.flip,start:N.start,env:N.env,desc:N.desc||"",len:N.len,corners:N.corners,bridges:N.bridges,straight:N.straight,rec:N.rec?{name:N.rec.name,ms:N.rec.ms,color:N.rec.color}:null}),b=N=>{let C=new Set([...c.values()].map(Y=>Y.color));return Number.isInteger(N)&&Xe[N]&&!C.has(N)?N:Xe.findIndex((Y,et)=>!C.has(et))};function _(N){c.delete(N.id);for(let C of c.values())u.some(Y=>Y.id===C.vote)||(C.vote=null)}let y=N=>[...c.values()].some(C=>C.token===N),T=()=>[...c.values()].filter(N=>N.ws||g?.cars.some(C=>C.id===N.id)).length>=10;function R(N){let C=[...c.values()].find(Y=>Y.token===N.token);if(C)C.name=N.name;else{for(let Y of[...c.values()])c.size>=10&&!Y.ws&&!g?.cars.some(et=>et.id===Y.id)&&_(Y);if(c.size>=10)return!1;for(;c.has(h)||g?.cars.some(Y=>Y.id===h);)h=h%199+1;C={id:h,token:N.token,name:N.name,color:b(N.color),wins:0,vote:null},h=h%199+1,c.set(C.id,C)}C.ws=N.ws,clearTimeout(C.bye),N.player=C,p(C,{t:"welcome",id:C.id,color:C.color,now:qe(),room:{code:G.code,name:G.name,main:G.main}});for(let Y of u)p(C,w(Y));return M(),g&&(C.loaded=!1,p(C,ut()),g.goAt&&p(C,{t:"go",at:g.goAt}),x==="results"&&p(C,g.results)),!0}function P(N,C){let Y=[...c.values()].find(et=>et.token===N.token);return Y?(Y.ws=N.ws,clearTimeout(Y.bye),N.player=Y,p(Y,{t:"resumed"}),M(),g&&g.id!==C?(Y.loaded=!1,p(Y,ut())):!g&&C&&p(Y,{t:"tolobby"}),g&&(g.goAt&&p(Y,{t:"go",at:g.goAt}),x==="results"&&p(Y,g.results)),!0):R(N)}function F(N,C){let Y=N.player;if(N.player=null,!Y||Y.ws!==N.ws)return;Y.ws=null;let et=g?.cars.find(lt=>lt.id===Y.id);et&&(et.auto=!0),C?_(Y):Y.bye=setTimeout(()=>{!Y.ws&&!g?.cars.some(lt=>lt.id===Y.id)&&(_(Y),M())},15e3),S().length||(g=null,x="lobby",U=qe()),M(),Tt()}let U=qe(),O=0,G={...n,enter:R,resume:P,leave:F,tick:Ge,holds:y,full:T,message:(N,C)=>N.player&&rt(N.player,C),state:(N,C)=>N.player&&zt(N.player,C),rename:N=>{N.player&&(N.player.name=N.name,M())},invite:()=>{d.grid=0},get count(){return S().length},get phase(){return x},get idle(){return S().length?0:qe()-U},close(){for(let N of c.values())clearTimeout(N.bye)}};function rt(N,C){let Y=N.id===m;switch(C.t){case"me":return C.name&&(N.name=_f(C.name,12)||N.name),x==="lobby"&&Number.isInteger(C.color)&&C.color!==N.color&&(N.color=b(C.color)===C.color?C.color:N.color),M();case"vote":return u.some(et=>et.id===C.id)&&(N.vote=N.vote===C.id?null:C.id),M();case"draw":{if(!Array.isArray(C.pts)||C.pts.length>400||qe()-(N.lastDraw||-9e9)<700)return;N.lastDraw=qe();let et=C.pts.filter(Nt=>Array.isArray(Nt)&&Number.isFinite(Nt[0])&&Number.isFinite(Nt[1])).map(Nt=>[Math.round(Math.max(-5e3,Math.min(5e3,Nt[0]))),Math.round(Math.max(-5e3,Math.min(5e3,Nt[1])))]),lt=Number.isFinite(C.start)?Math.max(-1,Math.min(1,C.start)):0,ht=Hi(et,!!C.flip,lt);if(!ht.ok)return p(N,{t:"toast",msg:ht.msg});let Kt={id:"t"+f++,name:_f(C.name,18)||N.name+"'s loop",by:N.name,color:N.color,pts:et,flip:!!C.flip,start:lt,env:zo.includes(C.env)?C.env:"country",...yf(ht.track)};C.rec&&Number.isFinite(C.rec.ms)&&C.rec.ms>8e3&&C.rec.ms<9e5&&(Kt.rec={name:_f(C.rec.name,12)||"A friend",ms:Math.round(C.rec.ms),color:7});let Xt=u.filter(Nt=>!Nt.id.startsWith("p"));if(Xt.length>=16){let Nt=u.indexOf(Xt[0]);u.splice(Nt,1);for(let D of c.values())D.vote===Xt[0].id&&(D.vote=null)}return u.unshift(Kt),N.vote=Kt.id,v(w(Kt)),M()}case"set":return Y?(Oh.includes(C.laps)&&(d.laps=C.laps),Bh.includes(C.grid)&&(d.grid=C.grid),Object.hasOwn(cf,C.wear)&&(d.wear=C.wear),typeof C.pens=="boolean"&&(d.pens=C.pens),(C.kind==="race"||C.kind==="practice")&&(d.kind=C.kind),Object.hasOwn(lf,C.pace)&&(d.pace=C.pace),B0.includes(C.time)&&(d.time=C.time),M()):void 0;case"start":Y&&x!=="race"&&st(C.again?g?.wallId:null);return;case"restart":Y&&g&&S().length===1&&st(g.wallId);return;case"lobby":if(Y&&g){g=null,x="lobby";for(let et of[...c.values()])et.ws||_(et);v({t:"tolobby"}),M()}return;case"loaded":return N.loaded=!0,Tt();case"tyre":if(rn[C.ty]){N.ty=C.ty;let et=g?.cars.find(lt=>lt.id===N.id);et&&!(g.goAt&&qe()>g.goAt)&&ns(et,C.ty)}return;case"pitin":case"pitout":{let et=g?.cars.find(lt=>lt.id===N.id);return!et||et.auto||!rn[C.ty]||qe()-(et.pitAt||-9e9)<1e3?void 0:(C.t==="pitout"&&(et.pitAt=qe()),It(et,C.t==="pitout",C.ty))}case"ghost":{let et=u.find(lt=>lt.id===C.id);if(!et?.rec||et.rec.pid!==N.id||et.rec.ms!==C.ms||!Array.isArray(C.d)||C.d.length>7200||C.d.length%3||!C.d.every(Number.isFinite))return;et.rec.ghost=C.d;return}case"touch":{let et=g?.cars.find(ht=>ht.id===N.id),lt=g?.cars.find(ht=>ht.id===C.id);return!g?.pens||x!=="race"||!et||!lt||et===lt||et.auto||![C.v,C.f,C.along].every(Number.isFinite)||Math.hypot(et.x-lt.x,et.z-lt.z)>25||et.pit||lt.pit||(et.flags|lt.flags)&Jn?void 0:V(et,lt,C,qe())}case"back":{let et=g?.cars.find(lt=>lt.id===N.id);et&&et.auto&&!et.done&&(et.auto=!1,et.at=qe(),p(N,{t:"control",x:et.x,z:et.z,yaw:et.yaw,vx:et.vx,vz:et.vz,i:et.i,prog:et.prog,pi:et.pi,ty:et.ty,w:et.w,ers:et.ers,pen:et.pen}));return}case"kick":if(Y&&C.id!==N.id){let et=c.get(C.id);et&&x==="lobby"&&(et.ws?e(et.token):_(et),M())}return}}let j=[{name:"Okafor",how:"Sits close and looks for a gap at every corner.",hunt:1,aggr:.7,push:.4},{name:"Lindqvist",how:"Hard to pass. Covers the inside.",guard:1,def:.85,push:.6},{name:"Moreau",how:"The same lap, every lap.",flat:1,slip:.004},{name:"Tanaka",how:"Quick, and sometimes too quick.",wild:1,aggr:.6,slip:.07},{name:"Haddad",how:"Gets faster when the end is in sight.",late:1,aggr:.5},{name:"Pires",how:"Best starts on the grid.",jump:1,def:.5},{name:"Novak",how:"Races clean and leaves you room.",clean:1,aggr:.3,push:0},{name:"Baines",how:"Slow to start, then relentless.",late:1,hunt:1,aggr:.6,push:.5},{name:"Iyer",how:"Brakes later than is sensible.",wild:1,hunt:1,aggr:.85,push:.7,slip:.055},{name:"Duval",how:"Never puts a wheel wrong.",flat:1,clean:1,aggr:.3,push:.1,slip:.003}];function ct(N){let C=u.find(ht=>ht.id===N);if(C)return C;let Y=new Map;for(let ht of S())ht.vote&&Y.set(ht.vote,(Y.get(ht.vote)||0)+1);let et=Math.max(0,...Y.values()),lt=et?u.filter(ht=>Y.get(ht.id)===et):u;return lt[Math.floor(Math.random()*lt.length)]}function st(N){let C=ct(N),Y=Hi(C.pts,C.flip,C.start).track,et=l?[]:S(),lt=[];for(let K of[...c.values()])K.ws||_(K);let ht=[...et].sort((K,yt)=>K.wins-yt.wins||Math.random()-.5),Kt=Math.max(0,Math.min(10,d.grid)-et.length),Xt=new Set(et.map(K=>K.color)),Nt=Xe.map((K,yt)=>yt).filter(K=>!Xt.has(K)),D=o?o.map(K=>j.find(yt=>yt.name===K)).filter(Boolean):[...j].sort(()=>Math.random()-.5);for(let K=0;K<Kt;K++){let yt=Rs(200+K),bt=D[K];yt.how=bt.how,yt.bot={...bt,base:lf[d.pace]*(1-K*.007),pace:.8,lane:bt.guard?1.1:(K%5-2)*.5,react:bt.jump?0:120+Math.random()*380,stopAt:.74+Math.random()*.12,form:0},d.pace==="easy"&&(yt.bot.aggr=(bt.aggr??.4)*.45,yt.bot.push=(bt.push??.3)*.4),yt.name=bt.name,yt.color=Nt[K],lt.push(yt)}for(let K of ht){let yt=Rs(K.id);yt.name=K.name,yt.color=K.color,yt.bot={base:.9,pace:.9,lane:0,react:0,tame:1},yt.human=!0,lt.push(yt)}let A=d.laps*Y.len,J=cf[d.wear],_t=d.kind==="practice";lt.forEach((K,yt)=>{Wo(Y,K,yt),K.wet=d.time==="rain",ns(K,K.human?c.get(K.id)?.ty??1:At(A,J),J),K.pen=0,K.pits=0,K.cuts=0,K.used=[K.ty],K.noted=0,K.slot=yt,K.auto=!K.human,K.stamp=K.at=0,K.best=0,K.last=0,K.lap=0,K.done=0,K.stuck=0,K.sb=K.sAt=0,K.pbs=[0,0,0],K.laps=[],K.hist=[],K.top=0,K.cut=!1});for(let K of et)K.loaded=!1;g={id:++O,wallId:C.id,w:C,track:Y,packed:j0(Y),cars:lt,laps:_t?999:d.laps,practice:_t,pens:d.pens&&!_t,wm:J,inc:[],pairs:new Map,time:d.time,goAt:0,made:qe(),endAt:0,ord:[],sbest:[0,0,0],fl:null},x="race",M(),v(ut())}let ut=()=>({t:"race",id:g.id,track:g.packed,name:g.w.name,by:g.w.by,color:g.w.color,wall:g.wallId,env:g.w.env,desc:g.w.desc||"",rec:g.w.rec?{name:g.w.rec.name,ms:g.w.rec.ms,ghost:g.w.rec.ghost||null}:null,laps:g.laps,practice:g.practice,pens:g.pens,wm:g.wm,time:g.time,cars:g.cars.map(N=>({id:N.id,name:N.name,color:N.color,bot:!N.human,slot:N.slot,how:N.how,ty:N.ty}))});function Tt(){if(!(!g||g.goAt||x!=="race"||S().filter(C=>g.cars.some(Y=>Y.id===C.id)&&!C.loaded).length&&qe()-g.made<15e3)){g.goAt=qe()+(l?400:g.practice?5200:8200);for(let C of g.cars)C.at=g.goAt;v({t:"go",at:g.goAt})}}function zt(N,C){if(!g||x!=="race"||C.byteLength<31)return;let Y=new DataView(C.buffer,C.byteOffset,C.byteLength);if(Y.getUint8(0)!==1)return;let et=g.cars.find(Nt=>Nt.id===N.id);if(!et||et.auto||et.done)return;let lt=Y.getUint32(1,!0),ht=[5,9,13,17,21,25].map(Nt=>Y.getFloat32(Nt,!0));if(!ht.every(Number.isFinite))return;if(!g.goAt||qe()<g.goAt-50){et.at=qe();return}let Kt=et.prog,Xt=et.stamp||g.goAt;[et.x,et.z,et.yaw,et.vx,et.vz,et.r]=ht,et.steer=Y.getInt8(29)/100,et.flags=Y.getUint8(30)&127,et.stamp=Math.min(lt,qe()+5),et.at=qe(),et.speed=et.vx*Math.sin(et.yaw)+et.vz*Math.cos(et.yaw),zi(g.track,et),et.dist>40&&zi(g.track,et,!0),ie(et,Kt,Xt,et.stamp)}function ie(N,C,Y,et){let lt=Wh(g.track,N),ht=g.track.len,Kt=ht/3;if(N.done)return;if(N.speed>N.top&&(N.top=N.speed),!N.cut&&Math.abs(N.d)>k0&&N.speed>12&&N.prog>0&&!(N.flags&Jn)&&N.pit<2){N.cut=!0;let bt=c.get(N.id);bt&&!N.auto&&p(bt,{t:"cut"}),$(N)}for(let bt=Math.floor(C/Kt)+1;bt<=Math.floor(N.prog/Kt);bt++)if(bt>=1&&bt>N.sb){let mt=Y+(et-Y)*Math.min(1,Math.max(0,(bt*Kt-C)/(N.prog-C||1)))-g.goAt,pt=Math.round(mt-N.sAt),Rt=(bt-1)%3;N.sAt=mt,N.sb=bt;let Gt=!g.sbest[Rt]||pt<g.sbest[Rt],B=!N.pbs[Rt]||pt<N.pbs[Rt];Gt&&(g.sbest[Rt]=pt),B&&(N.pbs[Rt]=pt),v({t:"sec",id:N.id,k:Rt,ms:pt,c:Gt?2:B?1:0})}if(!lt)return;let Xt=Math.floor(N.prog/ht)*ht;if(Xt/ht<=N.lap)return;let Nt=Y+(et-Y)*Math.min(1,Math.max(0,(Xt-C)/(N.prog-C||1)))-g.goAt,D=Nt-N.last;N.lap++,N.last=Nt;let A=!N.cut,J=Math.round(D);N.cut=!1,N.laps.push(A?J:-J),A&&(!N.best||D<N.best)&&(N.best=D);let _t=A&&(!g.fl||J<g.fl.ms);_t&&(g.fl={id:N.id,ms:J}),N.hist.push(ne().indexOf(N)+1);let K=g.w,yt=c.get(N.id);if(A&&yt&&!N.auto&&(!K.rec||J<K.rec.ms)&&(K.rec={name:N.name,ms:J,color:N.color,pid:N.id},p(yt,{t:"record",id:K.id,ms:J}),v(w(K))),v({t:"lap",id:N.id,lap:N.lap,ms:J,ok:A,fl:_t,total:Math.round(Nt)}),N.lap>=g.laps&&!N.done){N.done=Math.round(Nt),N.auto=!0,N.bot.pace=.72,N.bot.done=1;let bt=qe()+(N.human?45e3:7e4);(!g.endAt||N.human&&!g.humanIn&&bt<g.endAt)&&(g.endAt=bt,v({t:"closing",at:bt})),N.human&&(g.humanIn=!0)}}let dt=N=>N.done+N.pen*1e3;function W(N,C,Y){!g.pens||N.done&&g.fin||(N.pen+=C,v({t:"pen",id:N.id,sec:C,why:Y,pen:N.pen}))}function $(N){g.pens&&(N.cuts++,N.cuts===3?v({t:"warn",id:N.id}):N.cuts>3&&W(N,5,"track limits"))}function V(N,C,Y,et){if(Y.v<5.5)return;let lt=Math.min(N.id,C.id)*1e3+Math.max(N.id,C.id);if(et-(g.pairs.get(lt)||-9e9)<5e3||(g.pairs.set(lt,et),v({t:"hit",a:N.id,b:C.id,v:Math.round(Y.v)}),Math.abs(Y.f)<1.6||Y.along<4||et-g.goAt<7e3))return;let ht=Y.f>0?N:C,Kt=Y.f>0?C:N;g.inc.push({at:et+2e3,front:ht,rear:Kt,v:Y.along,u:ht.speed,off:ht.flags&kn})}function X(N){if(!g.pens)return;let C=g.cars;for(let Y=0;Y<C.length;Y++)for(let et=Y+1;et<C.length;et++){let lt=Zh(C[Y],C[et]);lt&&V(C[Y],C[et],lt,N)}for(;g.inc.length&&g.inc[0].at<N;){let Y=g.inc.shift(),et=Y.front;et.done||Y.rear.done||Y.off||N-(Y.rear.judged||-9e9)<12e3||(et.flags&kn&&et.prog<Y.rear.prog+40||et.speed<Y.u*.5&&et.speed<ot(et)*.5||Y.v>9&&et.prog<Y.rear.prog)&&(Y.rear.judged=N,W(Y.rear,Y.v>15?10:5,"causing a collision"))}}let ot=N=>g.track.v[N.i];function At(N,C){let Y=Math.random();if(!C)return Y<.5?0:1;let et=lt=>rn[lt].life/C;return N<et(0)*.95?Y<.75?0:1:N<et(1)?Y<.35?0:Y<.9?1:2:Y<.4?0:Y<.8?1:2}function St(N){let C=g.wm,Y=g.laps*g.track.len-N.prog;if(!C||N.done||N.box||N.pit||g.practice)return;let et=N.w+Y/(rn[N.ty].life/C);N.w>N.bot.stopAt&&et>1.12&&Y>g.track.len*1.1&&(N.box=!0,N.next=Y<rn[0].life/C*.9?0:Y<rn[1].life/C?1:2)}function It(N,C,Y){if(!C)return v({t:"pitin",id:N.id});N.pits++;let et=N.pen;N.pen=0,N.human&&!N.auto&&(N.ty=Y,N.w=0),N.used.push(N.ty),v({t:"pitout",id:N.id,ty:N.ty,served:et})}function ne(){return[...g.cars].sort((C,Y)=>g.practice?(C.best||9e9)-(Y.best||9e9)||C.slot-Y.slot:C.done&&Y.done?dt(C)-dt(Y):C.done?-1:Y.done?1:Y.prog-C.prog||C.slot-Y.slot)}function Qt(){if(!g.practice&&g.cars.some(Y=>Y.done)){for(let Y of g.cars)if(!Y.done){let et=qe()-g.goAt;Y.done=Math.round(et+Math.max(.1,g.laps*g.track.len-Y.prog)/Math.max(15,Y.prog/et*1e3)*1e3),Y.proj=!0}}let N=ne();x="results";let C=N.find(Y=>Y.done&&Y.human&&!Y.proj)&&N[0].human?c.get(N[0].id):null;C&&C.wins++,g.results={t:"results",name:g.w.name,rows:N.map((Y,et)=>({id:Y.id,name:Y.name,color:Y.color,bot:!Y.human,pos:et+1,total:Y.done&&dt(Y),proj:Y.proj,pen:Y.pen,pits:Y.pits,used:Y.used,best:Math.round(Y.best),lap:Y.lap,laps:Y.laps,hist:Y.hist,top:Math.round(Y.top*3.6),slot:Y.slot+1}))},v(g.results),M()}let Ht=en.now(),he=0,Ee=0,Te=new Uint8Array(276),Re=new DataView(Te.buffer);function Ge(){let N=en.now();for(N-Ht>250&&(Ht=N-250);N-Ht>=ri*1e3;)Ht+=ri*1e3,g&&x!=="lobby"&&g.goAt&&Ht>=g.goAt&&tn(Ht);if(g&&x!=="lobby"&&N-he>=1e3/Fh-2&&(he=N,ke()),g&&x==="race"&&N-Ee>250){Ee=N,Tt();let C=ne(),Y=g.track.len,et=C.map(Kt=>[Kt.id,Kt.lap,Math.round(Kt.prog),Kt.done,Kt.pen,Kt.ty,Kt.pits,Math.round(Kt.best||0)]);v({t:"ord",o:et});let lt=g.cars.filter(Kt=>Kt.human),ht=()=>g.cars;g.goAt&&!(g.practice&&lt.some(Kt=>c.get(Kt.id)?.ws))&&((lt.length?lt:ht()).every(Kt=>Kt.done||Kt.human&&!c.get(Kt.id)?.ws)||g.endAt&&qe()>g.endAt)&&(g.fin?qe()>g.fin&&Qt():g.fin=qe()+2500)}}function tn(N){let{track:C,cars:Y}=g,et=Y.map(lt=>{if(lt.auto)return lt;let ht=lt.ghost||(lt.ghost=Rs(lt.id)),Kt=Math.min(.15,Math.max(0,(N-lt.stamp)/1e3));return lt.stamp?(Object.assign(ht,{x:lt.x+lt.vx*Kt,z:lt.z+lt.vz*Kt,vx:lt.vx,vz:lt.vz,yaw:lt.yaw+lt.r*Kt,y:lt.y,d:lt.d,speed:lt.speed,auto:!1,of:lt}),ht):lt});for(let lt of Y){if(!lt.auto)if(qe()-lt.at>1500)lt.auto=!0;else continue;let ht=lt.bot,Kt=N-g.goAt,Xt=lt.prog/(g.laps*C.len),Nt=lt.prog;lt.done||(ht.pace=ht.base*(1+(ht.late?-.02+.05*Math.max(0,Xt):0)+(ht.wild?.025*Math.sin(Kt/5200+lt.slot*2)+.012:0)+(ht.flat?.006:0)+(ht.form||0))),!lt.human&&lt.lap!==ht.lapSeen&&(ht.lapSeen=lt.lap,ht.form=ht.flat?0:Math.max(-.012,Math.min(.012,(ht.form||0)+(Math.random()-.5)*.014))),lt.human||St(lt);let D=lt.pit,A=Yh(C,lt,ri)||W0(C,lt,ht,et);lt.pit===2&&D<2&&It(lt,!1),lt.served&&(lt.served=!1,It(lt,!0,lt.ty)),Kt<ht.react?A.throttle=0:ht.jump&&Kt<3500&&(A.throttle=1),qh(C,lt,A,ri,Jh(lt,et)*(ht.hunt?1.25:1));for(let J of et)J!==lt&&$h(lt,J,J.auto?.5:1);lt.stuck=Math.abs(lt.speed)<2&&lt.pit<2?lt.stuck+ri:0,lt.stuck>2.5&&(Xh(C,lt),lt.stuck=0),lt.stamp=Math.round(N),ie(lt,Nt,N-ri*1e3,N)}X(N)}function ke(){Re.setUint8(0,2),Re.setUint32(1,qe(),!0),Re.setUint8(5,g.cars.length);let N=6;for(let Y of g.cars)Re.setUint8(N,Y.id),Re.setUint32(N+1,Y.stamp||0,!0),Re.setFloat32(N+5,Y.x,!0),Re.setFloat32(N+9,Y.z,!0),Re.setFloat32(N+13,Y.yaw,!0),Re.setInt16(N+17,Math.round(Y.vx*100),!0),Re.setInt16(N+19,Math.round(Y.vz*100),!0),Re.setInt16(N+21,Math.round(Math.max(-9,Math.min(9,Y.r))*3e3),!0),Re.setInt8(N+23,Math.round(Y.steer*100)),Re.setUint8(N+24,Y.flags&127|(Y.auto?Hh:0)),Re.setUint16(N+25,Y.i,!0),N+=27;let C=Te.slice(0,N);for(let Y of c.values())Y.ws?.open&&!(Y.ws.queued>2e4)&&Y.ws.send(C)}return G}var Jo=class{constructor(t){this.on=t,this.rtt=0,this.open=!1,this.run=0}begin(t,e={}){this.end();let i=++this.run;this.open=!0,en.resume(),this.room=tg({code:"SOLO",name:"",group:"",main:!1},{urls:()=>[],onKick(){},onChange(){},...e});let s=r=>queueMicrotask(()=>{i===this.run&&this.on(typeof r=="string"?JSON.parse(r):{t:"snap",v:new DataView(r.buffer,r.byteOffset,r.byteLength)})});this.seat={token:"me",name:t.name,color:t.color,player:null,ws:{open:!0,queued:0,send:s}},this.room.enter(this.seat),this.timer=setInterval(()=>{en.paused||this.room.tick()},4)}end(){this.run++,clearInterval(this.timer),this.room?.close(),this.room=null,this.open=!1,en.resume()}send(t){this.room?.message(this.seat,t)}raw(t){this.room?.state(this.seat,new Uint8Array(t))}now(){return en.now()}};var cu={};Rp(cu,{awake:()=>iu,beep:()=>rs,camera:()=>Rf,decode:()=>su,engines:()=>ru,gear:()=>Qo,music:()=>as,muted:()=>ba,play:()=>zn,probe:()=>ib,quiet:()=>Sa,raw:()=>Tf,scratch:()=>nl,setMusic:()=>lu,setMuted:()=>nu,sleep:()=>wa,tap:()=>If,thud:()=>ou,tune:()=>Cf,unlock:()=>ss,voice:()=>Af,world:()=>au});var ee=null,Ds,Ef,Ko,mr,eu=0,ai=null,Ps=null,bf=[],jo={},ba=!1;function ss(){if(ee){ee.state!=="running"&&ee.resume().catch(()=>{});return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;ee=new n;let t=(l,c)=>{let u=ee.createGain();return u.gain.value=l,u.connect(c),u},e=(l,c,u,d)=>{let h=ee.createBiquadFilter();return h.type=l,h.frequency.value=c,h.Q.value=u,h.connect(d),h},i=ee.createDynamicsCompressor();i.threshold.value=-9,i.ratio.value=8,i.attack.value=.004,i.release.value=.16,i.connect(ee.destination),Ds=t(ba?0:.8,i),Ko=t(1,Ds);let s=e("peaking",2600,1,i);s.gain.value=4,Ef=t(ba?0:1,e("highpass",130,.7,s));let r=ee.createBuffer(1,ee.sampleRate,ee.sampleRate),a=r.getChannelData(0);for(let l=0;l<a.length;l++)a[l]=Math.random()*2-1;let o=ee.createBufferSource();o.buffer=r,o.loop=!0,o.start(),xa={g:t(0,Ds)},xa.f=e("bandpass",3400,.9,xa.g),o.connect(xa.f),ee.resume?.().catch(()=>{}),eb(),QM(t,e)}var xa;async function QM(n,t){try{let[c,u]=await Promise.all([fetch("sounds.json").then(d=>d.json()),fetch("sounds.mp3").then(d=>d.arrayBuffer())]);Ps=await su(u),ai=c}catch{return}let e=ee.createConvolver(),i=ai.room,s=Math.round(i[1]*Ps.sampleRate),r=ee.createBuffer(2,s,Ps.sampleRate),a=Ps.getChannelData(0),o=Math.round(i[0]*Ps.sampleRate);for(let c of[0,1]){let u=r.getChannelData(c),d=c?Math.round(.007*Ps.sampleRate):0;for(let h=0;h<s;h++)u[h]=a[o+h+d]||0}e.buffer=r,e.connect(Ds),mr=n(.1,e);let l=(c,u)=>{let d=ee.createBufferSource(),h=n(0,u);return d.buffer=Ps,d.loop=!0,d.loopStart=ai[c][0],d.loopEnd=ai[c][0]+ai[c][1],d.connect(h),d.start(0,ai[c][0]+Math.random()*ai[c][1]),{s:d,g:h,f:ai[c][2]||0,v:-1}};for(let c=0;c<3;c++){let u=ee.createStereoPanner?ee.createStereoPanner():null,d=n(0,u||Ko);u?(u.connect(Ko),u.connect(mr)):d.connect(mr);let h=t("lowpass",9e3,.5,d),f=t("peaking",380,.8,h);bf.push({bus:d,lp:h,body:f,pan:u,on:(c?[1,3,5]:[0,1,2,3,4,5]).map(m=>l("on"+m,f)),off:(c?[1]:[0,1,2]).map(m=>l("off"+m,f)),rev:160,load:0,gear:1,cut:0})}for(let c of["squeal","kerb","dirt","wind","rain","spray","crowd"])jo[c]=l(c,Ko);jo.squeal.g.connect(mr)}function nu(n){ba=n,ee&&(Sf(),Ef.gain.setTargetAtTime(n?0:1,ee.currentTime,.03))}var Sf=()=>Ds.gain.setTargetAtTime(ba?0:eu?.4:.8,ee.currentTime,eu?.06:.35),iu=()=>ee?.state==="running"&&!ba;function Tf(n,t){let e=ee.createBuffer(1,n.length,t);return e.copyToChannel(n,0),e}var su=n=>new Promise((t,e)=>ee.decodeAudioData(n,t,e));function Af(n,t,e){let i=ee.createBufferSource();i.buffer=n,i.playbackRate.value=t,i.connect(Ef),eu++,Sf();let s=!1,r=a=>{s||(s=!0,eu--,Sf(),a&&e())};return i.onended=()=>r(!0),i.start(),()=>{r(!1);try{i.stop()}catch{}}}function zn(n,t=1,e=1,i=0){if(!ai?.[n])return;let s=ee.createBufferSource(),r=ee.createGain();s.buffer=Ps,s.playbackRate.value=e,r.gain.value=t,s.connect(r);let a=r;i&&ee.createStereoPanner&&(a=ee.createStereoPanner(),a.pan.value=i,r.connect(a)),a.connect(Ko),mr&&a.connect(mr),s.start(0,ai[n][0],ai[n][1])}function Qo(n){n=Math.max(0,n);let t=Math.min(7,Math.floor(n/11)),e=t*11;return{n:t+1,rpm:t>=7?.55+Math.min(.45,(n-77)/14):(t?.5:.15)+(t?.5:.85)*(n-e)/11}}var ig=(n,t,e,i)=>{(Math.abs(t-n.v)>.004||t===0&&n.v)&&(n.v=t,n.g.gain.setTargetAtTime(t,e,i))};function eg(n,t,e,i,s){let r=0;for(;r<n.length-2&&n[r+1].f<t;)r++;let a=n[r],o=n[r+1],l=o?Math.max(0,Math.min(1,(t-a.f)/(o.f-a.f))):0;n.forEach((c,u)=>{let d=u===r?Math.cos(l*1.5708):o&&u===r+1?Math.sin(l*1.5708):0;d>.003&&c.s.playbackRate.setTargetAtTime(t/c.f*i,s,.012),ig(c,d*e,s,.02)})}var wf={chase:{lp:8500,body:2,room:.1,wind:.5,me:1},close:{lp:10500,body:3,room:.08,wind:.6,me:1.1},halo:{lp:4200,body:8,room:.03,wind:1,me:1.05},tv:{lp:13e3,body:0,room:.32,wind:.12,me:1.15}},va=wf.chase;function Rf(n){let t=wf[n]||wf.chase;t===va||!ee||(va=t,mr?.gain.setTargetAtTime(t.room,ee.currentTime,.08))}function ru(n,t=.016){if(!bf.length)return;let e=ee.currentTime;bf.forEach((i,s)=>{let r=n[s];if(!r){i.live&&(i.bus.gain.setTargetAtTime(0,e,.08),i.live=!1);return}let a=r.rpm??Qo(r.u).rpm,o=r.gear??Qo(r.u).n,l=i.id!==r.id||!i.live;i.id=r.id,i.live=!0;let c=105+680*a;if(l&&(i.rev=c,i.gear=o),o!==i.gear){let h=o>i.gear;i.gear=o,r.u>6&&r.vol>.15&&(h&&r.gas?(i.cut=.055,zn("up",.5*r.vol,.95+Math.random()*.1,r.pan)):h||(i.blip=.09,zn("down",.38*r.vol,.95+Math.random()*.1,r.pan),Math.random()<.7&&zn("pop"+(Math.random()*3|0),.5*r.vol,.9+Math.random()*.25,r.pan)))}i.cut=Math.max(0,i.cut-t),i.blip=Math.max(0,(i.blip||0)-t),i.rev+=(c*(i.blip?1.06:1)-i.rev)*Math.min(1,t*(c<i.rev?30:38)),i.load+=((i.blip||r.gas?1:0)-i.load)*Math.min(1,t*(r.gas?22:14));let u=r.gas&&a>.985&&r.me?.75+.25*Math.sign(Math.sin(e*95)):1,d=i.load*(i.cut?.12:1)*u;eg(i.on,i.rev,d,r.dop||1,e),eg(i.off,i.rev,(1-i.load)*.95,r.dop||1,e),i.bus.gain.setTargetAtTime(r.vol*(r.me?va.me:.9)*.95,e,.04),i.lp.frequency.setTargetAtTime(Math.max(700,(r.me?va.lp:11e3)/(1+(r.dist||0)/55)),e,.06),i.body.gain.setTargetAtTime(r.me?va.body:0,e,.1),i.pan?.pan.setTargetAtTime(r.pan||0,e,.05)})}function au({slide:n=0,kerb:t=0,dirt:e=0,u:i=0,rain:s=0,spray:r=0,crowd:a=0}){if(!jo.wind)return;let o=ee.currentTime,l=(u,d,h)=>{h&&jo[u].s.playbackRate.setTargetAtTime(h,o,.06),ig(jo[u],d,o,.06)},c=Math.min(1,i/85);l("squeal",n*.55*(s?.35:1),.86+c*.22),l("kerb",t*.9*Math.min(1,i/20),Math.max(.4,i/38)),l("dirt",e*.8*Math.min(1,i/14),.7+c*.5),l("wind",c*c*.62*va.wind,.75+c*.7),l("rain",s*.42),l("spray",r*.5*c,.8+c*.3),l("crowd",a*.55)}function Sa(){ee&&(ru([]),au({}))}function rs(n=440,t=.16,e=.3,i="sine"){if(!ee)return;let s=ee.createOscillator(),r=ee.createGain(),a=ee.currentTime;s.type=i,s.frequency.value=n,r.gain.setValueAtTime(0,a),r.gain.linearRampToValueAtTime(e*.7,a+.006),r.gain.exponentialRampToValueAtTime(.001,a+t),s.connect(r),r.connect(Ds),s.start(),s.stop(a+t)}var ng=0;function ou(n){!ee||ee.currentTime-ng<.12||(ng=ee.currentTime,zn("crunch",Math.min(1,.15+n*.06),.85+Math.random()*.3))}function Cf(){zn("good",.8)}function wa(n){ee&&(n?ee.suspend():ee.resume())?.catch?.(()=>{})}function nl(n){ee&&(xa.g.gain.setTargetAtTime(Math.min(.2,n*.013),ee.currentTime,.02),xa.f.frequency.setTargetAtTime(2600+Math.min(2200,n*60),ee.currentTime,.04))}function If(){zn("tick",.55)}var tb=7680/148,Mf=.5,tl=null,el=[],Ls,_a,ya,Ma="off",sg=!0;async function eb(){Ls=ee.createGain(),_a=ee.createGain(),ya=ee.createGain(),_a.gain.value=ya.gain.value=0,Ls.gain.value=sg?1:0,_a.connect(Ls),ya.connect(Ls),Ls.connect(Ds);try{tl=await Promise.all(["theme-calm.mp3","theme-drive.mp3"].map(async t=>{let e=await(await fetch(t)).arrayBuffer();return new Promise((i,s)=>ee.decodeAudioData(e,i,s))}))}catch{return}let n=Ma;Ma="off",as(n)}function nb(){for(let t of el)try{t.stop()}catch{}let n=ee.currentTime+.03;el=tl.map((t,e)=>{let i=ee.createBufferSource();return i.buffer=t,i.loop=!0,i.loopStart=Mf,i.loopEnd=Mf+tb,i.connect(e?ya:_a),i.start(n,Mf),i})}function as(n){if(n===Ma)return;let t=Ma;if(Ma=n,!ee||!tl)return;let e=ee.currentTime,i=(o,l,c)=>{o.gain.cancelScheduledValues(e),o.gain.setTargetAtTime(l,e,c)};(n==="menu"&&t!=="race"&&t!=="last"&&t!=="results"||n==="race"&&t!=="last"||!el.length)&&nb();let[s,r,a]={off:[0,0,.2],menu:[.4,0,.5],grid:[0,0,.5],race:[.07,.1,.02],last:[.12,.18,.1],results:[.38,.16,.6]}[n];i(_a,s,a),i(ya,r,a);for(let o of el)o.playbackRate.setTargetAtTime(n==="last"?1.075:1,e,.25)}function lu(n){sg=n,ee&&Ls&&Ls.gain.setTargetAtTime(n?1:0,ee.currentTime,.08)}var ib=()=>({ready:!!tl,mode:Ma,state:ee?.state,calm:_a?.gain.value,drive:ya?.gain.value,rate:el[0]?.playbackRate.value,out:Ds,sounds:!!ai,length:tl?.[0].duration,bus:Ls,A:ee});var Pf={};function Df(n,t){if(!Pf[t]){let e=document.createElement("canvas");e.width=e.height=96;let i=e.getContext("2d"),s=i.createImageData(96,96),r=parseInt(t.slice(1),16);for(let a=0;a<s.data.length;a+=4)s.data[a]=r>>16,s.data[a+1]=r>>8&255,s.data[a+2]=r&255,s.data[a+3]=Math.random()<.16?70:190+Math.random()*65;i.putImageData(s,0,0),Pf[t]=e}return n.createPattern(Pf[t],"repeat")}var il=(n,t,e)=>{n.beginPath(),t.forEach((i,s)=>s?n.lineTo(i[0],i[1]):n.moveTo(i[0],i[1])),e&&n.closePath()};function Ta(){let n="http://www.w3.org/2000/svg",t=document.createElementNS(n,"svg"),e=document.createElementNS(n,"use");return e.setAttribute("href","#car"),t.setAttribute("class","car"),t.setAttribute("viewBox","0 0 86 40"),t.setAttribute("aria-hidden","true"),t.append(e),t}var Ea=new Map;function uu(n){if(!Ea.has(n.id)){let t=Hi(n.pts,n.flip,n.start||0);Ea.set(n.id,t.ok?t.track:null),Ea.size>60&&Ea.delete(Ea.keys().next().value)}return Ea.get(n.id)}function og(n,t,e,{color:i="#ffffff",w:s=4,full:r=!0,u:a=1,trace:o}={}){let l=t.n,c=[];for(let h=0;h<l;h+=2)c.push(e(h));if(n.save(),n.lineJoin=n.lineCap="round",r&&t.bridges){n.lineWidth=s*3,n.strokeStyle="rgba(255,255,255,.2)";for(let h=0;h<l;h++)t.h[h]>4&&(il(n,[e(h),e((h+1)%l)]),n.stroke())}n.strokeStyle=Df(n,i),n.lineWidth=s,il(n,c,!0),n.stroke(),o&&(n.strokeStyle="#ffd21f",n.lineWidth=s*.6,il(n,o),n.stroke());let u=h=>{let f=e((h-2+l)%l),m=e((h+2)%l),g=Math.hypot(m[0]-f[0],m[1]-f[1])||1;return[(m[0]-f[0])/g,(m[1]-f[1])/g]},d=(h,f,m,g)=>{let x=e(h),p=u(h);n.strokeStyle=g,n.lineWidth=m,n.lineCap="butt",n.beginPath(),n.moveTo(x[0]-p[1]*f,x[1]+p[0]*f),n.lineTo(x[0]+p[1]*f,x[1]-p[0]*f),n.stroke()};if(d(0,s*2.6,Math.max(3,s*1.3),"#ffd21f"),r){n.textAlign="center",n.textBaseline="middle";let h=e(0),f=u(0),m=[h[0]+f[1]*25*a,h[1]-f[0]*25*a];n.lineCap="round",n.strokeStyle="#ffd21f",n.lineWidth=2.5*a,n.beginPath(),n.moveTo(m[0]-f[0]*15*a,m[1]-f[1]*15*a),n.lineTo(m[0]+f[0]*15*a,m[1]+f[1]*15*a);for(let x of[-1,1])n.moveTo(m[0]+f[0]*15*a,m[1]+f[1]*15*a),n.lineTo(m[0]+f[0]*7*a-f[1]*6*a*x,m[1]+f[1]*7*a+f[0]*6*a*x);n.stroke();let g=t.cn.map(([x,p])=>{let v=e(x),S=u(x),M=24*a*-p;return[v[0]-S[1]*M,v[1]+S[0]*M]}).concat([m]);n.font=`600 ${15*a}px "Barlow Condensed",sans-serif`;for(let[x,p]of[[Math.round(l/3),"S1"],[Math.round(l*2/3),"S2"],[t.trap,"Trap"]]){let v=e(x),S=u(x);d(x,9*a,2*a,"#ffffff"),n.fillStyle="#cfe0ff";let M=T=>[v[0]+S[1]*T*a,v[1]-S[0]*T*a],w=T=>Math.min(...g.map(R=>Math.hypot(R[0]-T[0],R[1]-T[1]))),b=M(22),_=M(-22),y=w(b)>26*a||w(b)>=w(_)?b:_;n.fillText(p,y[0],y[1])}n.font=`700 ${16*a}px "Barlow Condensed",sans-serif`,t.cn.forEach(([x,p],v)=>{let S=e(x),M=u(x),w=24*a*-p,b=S[0]-M[1]*w,_=S[1]+M[0]*w;n.beginPath(),n.arc(b,_,12*a,0,7),n.fillStyle="#ffffff",n.fill(),n.fillStyle="#0c2a6b",n.fillText(v+1,b,_+a)})}n.restore()}function sb(n,t,e,i){let s=1e9,r=1e9,a=-1e9,o=-1e9;for(let c=0;c<n.n;c++)s=Math.min(s,n.x[c]),a=Math.max(a,n.x[c]),r=Math.min(r,n.z[c]),o=Math.max(o,n.z[c]);let l=Math.min((t-i*2)/(a-s),(e-i*2)/(o-r));return{k:l,x:t/2-(s+a)/2*l,y:e/2-(r+o)/2*l}}function Aa(n,t,e={}){let i=n.getBoundingClientRect(),s=e.size?1:Math.min(2,devicePixelRatio||1),r=e.size?e.size[0]:i.width,a=e.size?e.size[1]:i.height;if(r<4||a<4)return;n.width=r*s,n.height=a*s;let o=n.getContext("2d");o.scale(s,s);let l=e.u||Math.max(.62,Math.min(1.05,a/420)),c=sb(t,r,a,e.full===!1?r*.07:46*l);og(o,t,u=>[t.x[u]*c.k+c.x,t.z[u]*c.k+c.y],{u:l,w:e.full===!1?Math.max(2.5,r/62):5*l,...e,trace:e.trace?.map(u=>[u[0]*c.k+c.x,u[1]*c.k+c.y])})}function Nf(n,t){if(n.length<3)return n;let e=new Uint8Array(n.length);e[0]=e[n.length-1]=1;let i=[[0,n.length-1]];for(;i.length;){let[s,r]=i.pop(),[a,o]=n[s],l=n[r][0]-a,c=n[r][1]-o,u=Math.hypot(l,c),d=t,h=-1;for(let f=s+1;f<r;f++){let m=u?Math.abs((n[f][0]-a)*c-(n[f][1]-o)*l)/u:Math.hypot(n[f][0]-a,n[f][1]-o);m>d&&(d=m,h=f)}h>0&&(e[h]=1,i.push([s,h],[h,r]))}return n.filter((s,r)=>e[r])}var hu=class{constructor(t,e){this.cv=t,this.onChange=e,this.color="#ffffff",this.past=[],this.blank();let i=null,s="",r=o=>{let l=t.getBoundingClientRect();return[o.clientX-l.left,o.clientY-l.top]},a=(o,l,c)=>Math.hypot(o[0]-l[0],o[1]-l[1])<c;t.addEventListener("pointerdown",o=>{if(i!==null||this.anim)return;o.preventDefault(),i=o.pointerId;try{t.setPointerCapture(i)}catch{}let l=r(o);if(this.res?.ok&&a(l,this.pt(0),30)){s="start",this.save();return}this.save(),s="draw",this.open&&a(l,this.raw[this.raw.length-1],34)?this.res=null:(this.blank(),this.raw=[l]),this.tip=l,this.read(!0),this.live=!0,this.open=!1,this.tell()}),t.addEventListener("pointermove",o=>{if(o.pointerId===i){if(s==="start"){let l=r(o),c=this.res.track,u=0,d=1e9;for(let g=0;g<c.n;g++){let x=this.pt(g),p=Math.hypot(x[0]-l[0],x[1]-l[1]);p<d&&(d=p,u=g)}let f=this.start+u/c.n;f>.5&&(f-=1),f<-.5&&(f+=1);let m=Hi(this.pts,this.flip,f);m.ok&&m.track.startOk?(this.start=f,this.res=m,this.note=""):this.note="The start line needs a flat, straight bit of track.",this.tell();return}for(let l of o.getCoalescedEvents?.().length?o.getCoalescedEvents():[o]){let c=r(l),u=this.raw[this.raw.length-1],d=[u[0]+(c[0]-u[0])*.55,u[1]+(c[1]-u[1])*.55],h=Math.hypot(d[0]-u[0],d[1]-u[1]);this.tip=c,h>1.4&&(this.raw.push(d),nl(h*1.8),clearTimeout(this.hush),this.hush=setTimeout(()=>nl(0),60))}this.queue(),o.timeStamp-(this.readAt||0)>80&&(this.readAt=o.timeStamp,this.read())}});for(let o of["pointerup","pointercancel"])t.addEventListener(o,l=>{l.pointerId===i&&(i=null,this.live=!1,nl(0),s==="draw"&&(this.raw.length>1&&this.tip&&this.raw.push(this.tip),this.tip=null,this.read(),this.finish(!1)))});addEventListener("resize",()=>{document.body.dataset.screen==="draw"&&(this.size(),this.frame())}),t.addEventListener("keydown",o=>{let l=o.shiftKey?40:10,c={ArrowLeft:[-l,0],ArrowRight:[l,0],ArrowUp:[0,-l],ArrowDown:[0,l]}[o.key];if(this.cur||(this.cur=[this.w/2,this.h/2]),c)this.cur=[Math.max(0,Math.min(this.w,this.cur[0]+c[0])),Math.max(0,Math.min(this.h,this.cur[1]+c[1]))];else if(o.key===" ")this.keys||(this.save(),this.blank(),this.keys=[]),this.keys.push(this.cur.slice()),this.raw=rb(this.keys);else if(o.key==="Enter"&&this.keys?.length>3)this.finish(!0),this.keys=null;else return;o.preventDefault(),this.paint()})}blank(){this.raw=[],this.res=null,this.pts=null,this.flip=!1,this.start=0,this.live=!1,this.open=!1,this.note="",this.keys=null,this.info=null,this.marks=[],this.rings=[],this.home=!1,this.view=null,this.anim=this.mix=null}get k(){return 1e3/Math.max(this.w,this.h)}read(t){let e=this.k,i=this.info=J0(this.raw.map(c=>[c[0]*e,c[1]*e])),s=performance.now(),r=(c,u,d)=>Math.hypot(c.x-u.x,c.y-u.y)>d;i.corners.forEach((c,u)=>{let d=this.marks[u];d?Object.assign(d,c):(this.marks.push({...c,t:s}),!t&&this.live&&rs(520+Math.min(12,u)*35,.07,.1,"triangle"))}),this.marks.length=i.corners.length;let a=null,o=i.crossings.map(c=>{let u=this.rings.find(d=>!r(d,c,30));return u||(a=c),{...c,t:u?u.t:s}});this.rings=o,a&&!t&&this.live&&rs(a.bridge?392:220,.16,.14,"triangle");let l=this.live&&this.canClose();a&&(this.said=s),l?this.note="Let go to close the loop.":a?this.note=a.bridge?"The line crosses itself here. It becomes a bridge.":"The line crosses itself here. This crossing will be untangled.":this.live&&(this.home||s-(this.said||0)>2600)&&(this.note=""),this.home=l,this.tell()}span(){let t=0;for(let e=1;e<this.raw.length;e++)t+=Math.hypot(this.raw[e][0]-this.raw[e-1][0],this.raw[e][1]-this.raw[e-1][1]);return t}canClose(){let t=this.span();if(t*this.k<200||this.raw.length<8)return!1;let e=this.raw[0],i=this.live&&this.tip||this.raw[this.raw.length-1];return Math.hypot(e[0]-i[0],e[1]-i[1])<Math.min(60,Math.max(30,t*.07))}save(){this.past.push({raw:this.raw.slice(),res:this.res,pts:this.pts,flip:this.flip,start:this.start,open:this.open,view:this.view}),this.past.length>30&&this.past.shift()}undo(){let t=this.past.pop();t&&(this.blank(),Object.assign(this,t,{raw:t.raw.slice()}),this.open?(this.read(!0),this.note="Keep going from the ring, or close the loop."):this.res&&(this.note=this.res.ok?ag(this.res.notes):this.res.msg),this.tell())}clear(){!this.raw.length&&!this.pts||(this.save(),this.blank(),this.note="Cleared. Undo brings it back.",this.tell())}load(t){this.blank(),this.pts=t.pts,this.flip=t.flip,this.start=t.start||0,this.raw=[],this.check()}size(){let t=Math.min(2,devicePixelRatio||1),e=this.cv.getBoundingClientRect();this.cv.width=e.width*t,this.cv.height=e.height*t,this.g=this.cv.getContext("2d"),this.g.setTransform(t,0,0,t,0,0),this.w=e.width,this.h=e.height,this.paint()}queue(){this.q||(this.q=!0,requestAnimationFrame(()=>{this.q=!1,this.paint()}))}tell(){this.paint(),this.onChange(this)}finish(t){let e=this.raw[0],i=this.raw.length>1?this.span():0;if(this.raw.length<8||i*this.k<160){let c=this.past.pop();return this.blank(),c&&Object.assign(this,c),this.note="Draw a bigger loop.",this.tell()}let s=-1;if(!t){let c=Math.min(46,Math.max(24,i*.05));for(let u=Math.floor(this.raw.length*.7);u<this.raw.length;u++){let d=Math.hypot(this.raw[u][0]-e[0],this.raw[u][1]-e[1]);d<c&&(c=d,s=u)}if(s<0&&!this.canClose())return this.open=!0,this.note="Keep going from the ring, or close the loop.",this.tell()}let r=s>0?this.raw.slice(0,s+1):this.raw,a=this.keys?r:K0(r),o=a.slice(r.length);this.open=!1,this.raw=r,this.marks=this.info?.corners.length?this.marks:[],this.note="";let l=()=>{this.raw=a;let c=this.k,u=a.map(f=>[f[0]*c,f[1]*c]),d=1.1,h=Nf(u,d);for(;h.length>360;)h=Nf(u,d*=1.5);this.pts=h.map(f=>[Math.round(f[0]),Math.round(f[1])]),this.flip=!1,this.start=0,this.check(),this.res.ok&&(rs(660,.18,.16,"triangle"),this.morph(a))};if(!o.length||Lf())return l();this.play(180,c=>{this.raw=r.concat(o.slice(0,Math.ceil(c*o.length)))},l),this.onChange(this)}play(t,e,i){let s=performance.now(),r=this.anim={},a=()=>{if(this.anim!==r)return;let o=Math.min(1,(performance.now()-s)/t);e(o),o>=1?(this.anim=null,i?.(),this.paint()):(this.paint(),requestAnimationFrame(a))};a()}morph(t){if(Lf())return;let e=240,i=this.res.track,s=rg(Array.from({length:i.n},(l,c)=>this.pt(c)),e),r=rg(t,e),a=1e18,o=r;for(let l of[r,r.slice().reverse()])for(let c=0;c<e;c+=4){let u=0;for(let d=0;d<e;d+=6){let h=l[(d+c)%e],f=s[d];u+=(h[0]-f[0])**2+(h[1]-f[1])**2}u<a&&(a=u,o=l.map((d,h)=>l[(h+c)%e]))}this.play(420,l=>{let c=l*l*(3-2*l);this.mix=o.map((u,d)=>[u[0]+(s[d][0]-u[0])*c,u[1]+(s[d][1]-u[1])*c])},()=>{this.mix=null})}check(){this.anim=this.mix=null,this.res=Hi(this.pts,this.flip,this.start),this.note=this.res.ok?ag(this.res.notes):this.res.msg,this.marks=[],this.rings=[],this.view=null,this.tell(),this.frame()}frame(){if(this.view=null,!this.res?.ok||!this.room)return;let[t,e]=this.room(),i=34,s=this.res.track,r=1e9,a=1e9,o=-1e9,l=-1e9;for(let h=0;h<s.n;h+=2){let f=this.pt(h);r=Math.min(r,f[0]),o=Math.max(o,f[0]),a=Math.min(a,f[1]),l=Math.max(l,f[1])}if(r>i*.6&&o<this.w-i*.6&&a>t+14&&l<e-14)return this.paint();let c=Math.max(80,e-t-i*2),u=Math.min(1,(this.w-i*2)/(o-r),c/(l-a)),d=Math.max(i-r*u,Math.min(this.w-i-o*u,(r+o)/2*(1-u)));this.view=[u,d,Math.max(t+i-a*u,Math.min(e-i-l*u,(a+l)/2*(1-u)))],this.paint()}pt(t){let e=this.res.track,i=1e3/Math.max(this.w,this.h),s=this.res.map(e.x[t],e.z[t]),r=this.view||[1,0,0];return[s[0]/i*r[0]+r[1],s[1]/i*r[0]+r[2]]}paint(){let t=this.g;if(!t)return;t.clearRect(0,0,this.w,this.h),t.lineJoin=t.lineCap="round";let e=this.res,i=Math.max(.72,Math.min(1.1,this.h/620)),s=this.k;if(this.mix)t.strokeStyle=Df(t,"#ffffff"),t.lineWidth=5.5*i,il(t,this.mix,!0),t.stroke();else if(e?.ok){og(t,e.track,a=>this.pt(a),{u:i,w:5.5*i});let r=this.pt(0);t.strokeStyle="rgba(255,210,31,.55)",t.lineWidth=2,t.setLineDash([5,5]),t.beginPath(),t.arc(r[0],r[1],26,0,7),t.stroke(),t.setLineDash([])}else if(this.raw.length){t.strokeStyle=Df(t,"#ffffff"),t.lineWidth=6,il(t,this.live&&this.tip?[...this.raw,this.tip]:this.raw,!!e),t.stroke();let r=this.raw[0],a=this.raw[this.raw.length-1],o=performance.now(),l=c=>{let u=Math.min(1,(o-c)/160);return u<1&&this.queue(),Lf()?1:u*(2-u)};for(let c of this.rings){let u=c.x/s,d=c.y/s;t.strokeStyle=c.bridge?"#ffd21f":"#ffffff",t.lineWidth=2.5,t.setLineDash(c.bridge?[]:[5,5]),t.beginPath(),t.arc(u,d,20*i*(1.6-.6*l(c.t)),0,7),t.stroke(),t.setLineDash([])}if(t.textAlign="center",t.textBaseline="middle",this.marks.forEach((c,u)=>{let d=l(c.t),h=c.x/s+c.ox*24*i,f=c.y/s+c.oy*24*i;t.beginPath(),t.arc(h,f,12*i*d,0,7),t.fillStyle="#ffffff",t.fill(),t.font=`700 ${16*i*d}px "Barlow Condensed",sans-serif`,t.fillStyle="#0c2a6b",t.fillText(u+1,h,f+i)}),this.live||this.open){t.strokeStyle="#ffd21f",t.lineWidth=3;for(let c of this.open?[r,a]:[r])t.beginPath(),t.arc(c[0],c[1],this.home?24:15,0,7),this.home&&(t.fillStyle="rgba(255,210,31,.3)",t.fill()),t.stroke()}}if(this.keys)for(let r of this.keys)t.fillStyle="#ffd21f",t.beginPath(),t.arc(r[0],r[1],5,0,7),t.fill();if(this.cur&&document.activeElement===this.cv){let[r,a]=this.cur;t.strokeStyle="#ffd21f",t.lineWidth=2,t.beginPath(),t.moveTo(r-16,a),t.lineTo(r+16,a),t.moveTo(r,a-16),t.lineTo(r,a+16),t.stroke()}}},Lf=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;function rg(n,t){let e=n.length,i=[0];for(let a=0;a<e;a++){let o=n[a],l=n[(a+1)%e];i.push(i[a]+Math.hypot(l[0]-o[0],l[1]-o[1]))}let s=[],r=0;for(let a=0;a<t;a++){let o=i[e]*a/t;for(;i[r+1]<o;)r++;let l=(o-i[r])/(i[r+1]-i[r]||1),c=n[r],u=n[(r+1)%e];s.push([c[0]+(u[0]-c[0])*l,c[1]+(u[1]-c[1])*l])}return s}function ag(n){let t=[],e=n.untangled.length,i=n.eased;return n.bridges&&t.push(`The line crosses itself, so there ${n.bridges>1?`are ${n.bridges} bridges`:"is a bridge"}.`),e&&t.push(`${e>1?`${e} crossings`:"One crossing"} had no room for a bridge and ${e>1?"were":"was"} untangled.`),i.length&&t.push(i.length===1?`Corner ${i[0]} was too tight for a car, so it is wider.`:"The tightest corners were too tight for a car, so they are wider."),n.scaled&&t.push(n.scaled>0?"The loop was short, so it is scaled up.":"The loop was long for one lap, so it is scaled down."),t.slice(0,2).join(" ")}function rb(n){if(n.length<3)return n;let t=[],e=n.length;for(let i=0;i<e;i++)for(let s=0;s<1;s+=.1){let[r,a,o,l]=[-1,0,1,2].map(c=>n[(i+c+e)%e]);t.push([0,1].map(c=>.5*(2*a[c]+(o[c]-r[c])*s+(2*r[c]-5*a[c]+4*o[c]-l[c])*s*s+(3*a[c]-r[c]-3*o[c]+l[c])*s**3)))}return t}var ab=n=>btoa(unescape(encodeURIComponent(n))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),ob=n=>decodeURIComponent(escape(atob(n.replace(/-/g,"+").replace(/_/g,"/"))));function lg(n,t,e){let i=t.pts,s=1.5;for(;i.length>110;)i=Nf(t.pts,s*=1.4);let r=[],a=0,o=0;for(let l of i)r.push(l[0]-a,l[1]-o),[a,o]=l;return`${n}?c=${ab(JSON.stringify([1,t.name,t.env,t.flip?1:0,+(t.start||0).toFixed(4),r,e?[e.name,e.ms]:0]))}`}function cg(n){try{let[t,e,i,s,r,a,o]=JSON.parse(ob(n));if(t!==1||!Array.isArray(a)||a.length<16)return null;let l=[],c=0,u=0;for(let d=0;d+1<a.length;d+=2)l.push([c+=+a[d],u+=+a[d+1]]);return Hi(l,!!s,r).ok?{name:String(e),env:i,flip:!!s,start:r,pts:l,rec:o?{name:String(o[0]),ms:+o[1]}:null}:null}catch{return null}}function hg(n,t,e,i){let s=i?1080:1200,r=i?1350:630;n.width=s,n.height=r;let a=n.getContext("2d"),o=(h,f,m,g,x=700,p="#fff",v="left")=>{a.font=`${x} ${g}px "Barlow Condensed",sans-serif`,a.fillStyle=p,a.textAlign=v,a.textBaseline="alphabetic",a.fillText(h,f,m,s-100)};a.fillStyle="#14409b",a.fillRect(0,0,s,r),a.strokeStyle="rgba(255,255,255,.09)",a.lineWidth=1;for(let h=0;h<s;h+=30)a.beginPath(),a.moveTo(h,0),a.lineTo(h,r),a.stroke();for(let h=0;h<r;h+=30)a.beginPath(),a.moveTo(0,h),a.lineTo(s,h),a.stroke();let l=document.createElement("canvas");Aa(l,t,{size:[i?1e3:640,i?760:560],u:i?1.7:1.3,w:i?9:7}),a.drawImage(l,i?40:530,i?250:35),o("CHALK GP",50,78,40,800,"#ffd21f"),o(e.name,50,i?190:175,i?116:92,800);let d=i?1080:300;o(e.head,50,d,i?84:66,800,"#ffd21f"),e.lines.forEach((h,f)=>o(h,50,d+(i?62:48)*(f+1),i?46:36,600,"#dfe9ff"))}var ug="float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1.,0.)),f.x),mix(hh(i+vec2(0.,1.)),hh(i+vec2(1.,1.)),f.x),f.y);}",du=class{constructor(t,e,i){this.scene=t,this.uT={value:0},this.mirror=i,this.sky={value:new Yt("#4a545f")},i&&(this.rt=new hn(4,4,{type:Dn}),this.vc=new yn,this.vc.layers.set(1)),this.uR={value:this.rt?.texture||null},this.uM={value:new ce},this.uH={value:0};let s=e==="high"?2600:e==="mid"?1300:450,r=new Float32Array(s*6),a=new Float32Array(s*2);for(let d=0;d<s;d++){let h=[Math.random(),Math.random(),Math.random()];r.set(h,d*6),r.set(h,d*6+3),a[d*2+1]=1}let o=new Fe;o.setAttribute("position",new je(r,3)),o.setAttribute("e",new je(a,1)),this.uC={value:new z},this.uV={value:new z},this.rain=new uo(o,new un({transparent:!0,depthWrite:!1,blending:ji,uniforms:{t:this.uT,c:this.uC,w:this.uV},vertexShader:"attribute float e;uniform float t;uniform vec3 c,w;varying float a;void main(){vec3 b=vec3(34.,18.,34.),f=vec3(2.4,-19.-fract(position.x*91.)*7.,1.2),q=mod(position*b+f*t-c,b)+c-b*.5;vec3 r=(f-w)*.022;float l=length(r);r*=min(1.,1.5/l);q+=r*e;vec4 m=viewMatrix*vec4(q,1.);a=(1.-e*.8)*smoothstep(.6,3.,-m.z)*(1.-smoothstep(10.,17.,-m.z));gl_Position=projectionMatrix*m;}",fragmentShader:`varying float a;void main(){gl_FragColor=vec4(vec3(.62,.7,.8)*a*.30,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.rain.frustumCulled=!1,this.rain.renderOrder=12,t.add(this.rain);let l=this.N=e==="high"?2200:e==="mid"?700:200,c=new Eo;c.setAttribute("position",new xe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),c.setIndex([0,1,2,0,2,3]),c.instanceCount=l,this.k=0,this.rate={high:1,mid:.5,low:.2}[e];let u=(d,h)=>{let f=new er(new Float32Array(l*h),h).setUsage(As);return c.setAttribute(d,f),f};this.aP=u("o",4),this.aV=u("v",4),this.aC=u("q",4);for(let d=0;d<l;d++)this.aP.array[d*4+3]=-99;this.spray=new Le(c,new un({transparent:!0,depthWrite:!1,uniforms:{t:this.uT},vertexShader:"attribute vec4 o,v,q;uniform float t;varying vec2 u;varying vec4 c;void main(){float a=t-o.w,L=v.w,k=a/L;if(k>1.||k<0.){gl_Position=vec4(2.,2.,2.,1.);return;}float d=1.5;vec3 p=o.xyz+v.xyz*(1.-exp(-a*d))/d;p.y+=.25*a-.35*a*a*.3;p.y=max(p.y,.25);float s=mix(.35,q.w,sqrt(k)),r=q.x*6.28+a*(q.x-.5)*2.;u=position.xy;vec2 e=vec2(u.x*cos(r)-u.y*sin(r),u.x*sin(r)+u.y*cos(r))*s;vec4 m=viewMatrix*vec4(p,1.);m.xy+=e;c=vec4(mix(vec3(.60,.65,.71),vec3(1.5,.22,.2),q.y*exp(-a*7.)),q.z*(1.-k)*smoothstep(0.,.08,k)*smoothstep(1.2,6.,-m.z));gl_Position=projectionMatrix*m;}",fragmentShader:ug+`varying vec2 u;varying vec4 c;void main(){float d=dot(u,u);float a=c.a*exp(-d*3.4)*(1.-smoothstep(.7,1.,d))*(.25+1.2*nn(u*2.2+c.a*60.));if(a<.004)discard;gl_FragColor=vec4(c.rgb*.62,a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.spray.frustumCulled=!1,this.spray.renderOrder=9,this.spray.layers.enable(1),t.add(this.spray),this.L=new z,this.T=new z,this.B=new ce().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1)}soak(t,e=1){let i={mR:this.uR,mM:this.uM,mH:this.uH,mS:this.sky,wT:this.uT,wA:{value:e}},s=this.mirror?1:0;return t.onBeforeCompile=r=>{Object.assign(r.uniforms,i),r.vertexShader=`varying vec3 wP;
`+r.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
wP=(modelMatrix*vec4(transformed,1.)).xyz;`),r.fragmentShader=`varying vec3 wP;uniform sampler2D mR;uniform mat4 mM;uniform float mH,wT,wA;uniform vec3 mS;${ug}
`+r.fragmentShader.replace("#include <opaque_fragment>",`{
        vec3 V=normalize(cameraPosition-wP);float dist=length(cameraPosition-wP),pud=smoothstep(.42,.72,nn(wP.xz*.16)*.65+nn(wP.xz*.55)*.35),fr=.06+.94*pow(1.-clamp(V.y,0.,1.),3.6);
        vec2 rip=(vec2(nn(wP.xz*7.+wT*3.),nn(wP.zx*7.-wT*2.6))-.5);vec3 R=mS*(.35+.5*pow(1.-clamp(V.y,0.,1.),3.));
        #if ${s}
          vec4 q=mM*vec4(wP,1.);vec2 uv=q.xy/q.w;float rough=mix(1.,.28,pud),j=hh(gl_FragCoord.xy*.37+wT)-.5;vec3 a=vec3(0.);float ws=0.;
          for(int i=0;i<7;i++){float f=(float(i)-3.+j)/3.;float w=exp(-f*f*1.4);vec2 o=vec2(f*f*sign(f)*.006,f*.085)*rough+rip*vec2(.012,.03)*mix(.5,1.,pud);a+=min(texture2D(mR,clamp(uv+o,.002,.998)).rgb,vec3(9.))*w;ws+=w;}
          a/=ws;R=mix(R,a,1.-smoothstep(1.2,3.5,abs(wP.y-mH)));
        #endif
        outgoingLight=outgoingLight*mix(.62,.42,pud)+R*fr*mix(.55,1.25,pud)*wA;}
        #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"wet"+s,t.needsUpdate=!0,t}reflect(t,e,i){if(!this.mirror)return;t.getDrawingBufferSize(this.sz||(this.sz=new $t));let s=Math.max(64,this.sz.x>>1),r=Math.max(64,this.sz.y>>1);(this.rt.width!==s||this.rt.height!==r)&&this.rt.setSize(s,r);let a=this.vc;e.updateMatrixWorld(),this.uH.value=i,a.position.copy(e.position),a.position.y=2*i-e.position.y,e.getWorldDirection(this.L),this.T.set(a.position.x+this.L.x,a.position.y-this.L.y,a.position.z+this.L.z),a.up.set(0,1,0).applyQuaternion(e.quaternion),a.up.y*=-1,a.lookAt(this.T),a.projectionMatrix.copy(e.projectionMatrix),a.projectionMatrixInverse.copy(e.projectionMatrixInverse),a.updateMatrixWorld(),this.uM.value.copy(this.B).multiply(a.projectionMatrix).multiply(a.matrixWorldInverse);let o=t.shadowMap.autoUpdate;t.shadowMap.autoUpdate=!1,this.rain.visible=!1,t.setRenderTarget(this.rt),t.render(this.scene,a),t.setRenderTarget(null),this.rain.visible=!0,t.shadowMap.autoUpdate=o}throw(t,e,i,s){let r=Math.abs(t.speed);if(r<7)return;let a=i.position.x-t.x,o=i.position.z-t.z;if(a*a+o*o>4e4)return;let l=Math.min(1,r/70);t.sp=(t.sp||0)+e*(35+150*l)*this.rate*(s?.3:1);let c=Math.sin(t.yaw),u=Math.cos(t.yaw);for(;t.sp>1;){t.sp--;let d=this.k=(this.k+1)%this.N,h=Math.random(),f=h>.62,m=h>.31?1:-1,g=f?(Math.random()-.5)*.9:m*(.78+Math.random()*.2),x=f?2.3:1.6+Math.random()*.4,p=s?.5:1.6+Math.random()*3.4*l,v=(Math.random()-.5)*3+(f?0:m*1.7),S=.5+Math.random()*.22,M=Math.random()*e;this.aP.setXYZW(d,t.x-c*x-u*g-t.vx*M,t.y+(f?.5:.25),t.z-u*x+c*g-t.vz*M,this.uT.value),this.aV.setXYZW(d,t.vx*S-u*v,p,t.vz*S+c*v,s?.5:.9+Math.random()*1.1),this.aC.setXYZW(d,Math.random(),f?.8:.12,(s?.07:.24)*(.4+.6*l),s?1:2.2+Math.random()*2.8*l);for(let w of[this.aP,this.aV,this.aC])w.addUpdateRange(d*w.itemSize,w.itemSize),w.needsUpdate=!0}}tick(t,e,i){this.uT.value=t%1e3,e>0&&(this.uV.value.copy(i.position).sub(this.uC.value).divideScalar(e),this.uV.value.length()>110&&this.uV.value.setLength(0)),this.uC.value.copy(i.position)}dispose(){this.rt?.dispose()}};var dg={day:{top:"#2f6fb5",low:"#c4dcea",grass:"#6d8250",grass2:"#5c7343",road:"#74767b",sun:"#fff1d6",sunI:3.4,hemi:"#bcd6f2",gnd:"#77705a",hemiI:1.55,dir:[-.55,.62,.35],hill:["#6f8f86","#9ab6c0"],fog:[240,1700],cloud:"#ffffff",cloudO:.95,lit:0,sea:"#2f7f97",exp:1.02},sunset:{top:"#38568f",low:"#f3c59c",grass:"#7d8242",grass2:"#6b7038",road:"#767679",sun:"#ffb878",sunI:4,hemi:"#d3cdd2",gnd:"#8a7a68",hemiI:1.9,dir:[-.8,.3,.5],hill:["#7c6f82","#c29a8f"],fog:[200,1450],cloud:"#ffd8bd",cloudO:.9,lit:.7,sea:"#5f7f92",exp:1.05},overcast:{top:"#8a99a6",low:"#c9d0d3",grass:"#647558",grass2:"#56664b",road:"#5c6066",sun:"#e8eef2",sunI:1.1,hemi:"#d3dde4",gnd:"#6f6f64",hemiI:2.5,dir:[-.3,.85,.3],hill:["#7d8d8c","#a6b1b4"],fog:[130,1e3],cloud:"#e4e9ec",cloudO:.8,lit:.35,sea:"#5d7a85",exp:1},dusk:{top:"#131c40",low:"#7b6a9c",grass:"#3f5a4c",grass2:"#364d42",road:"#6a6e7c",sun:"#a5b4f5",sunI:1.5,hemi:"#a3abc9",gnd:"#555a66",hemiI:2.2,dir:[.5,.55,-.5],hill:["#363d63","#574f80"],fog:[150,1200],cloud:"#81759f",cloudO:.7,lit:1.6,sea:"#2a3f66",exp:1.15},rain:{top:"#14181d",low:"#3a4149",grass:"#353f31",grass2:"#2c3529",road:"#565a61",sun:"#dfe9f7",sunI:1.9,hemi:"#9fadc0",gnd:"#3f4348",hemiI:1.75,dir:[-.35,.85,.3],hill:["#262b31","#2e343b"],fog:[14,300],cloud:"#262c33",cloudO:.6,lit:2.2,sea:"#141c22",exp:1.3}},lb=[["NORRVIK TYRES","#10243f","#ffffff"],["Pemba Coffee","#6b2f1a","#ffe9c9"],["HALDEN","#ffffff","#c8202f"],["Kestrel Air","#0f6d8c","#ffffff"],["BRIGHTWELL OIL","#ffd21f","#1b1b1f"],["orla radio","#5b2a86","#ffffff"],["Volta Foods","#1f7a4d","#ffffff"],["CHALK GP","#123a8c","#ffffff"]],me=n=>{let t=new Yt(n);return[t.r,t.g,t.b]};function cb(n){let t=(n|0)%2147483646+1;return()=>(t=t*16807%2147483647)/2147483647}function vi(n,t,e){let i=document.createElement("canvas");return i.width=n,i.height=t,e(i.getContext("2d"),n,t),i}function _i(n,t=!0,e=4){let i=new Ni(n);return i.colorSpace=gn,t&&(i.wrapS=i.wrapT=$r),i.anisotropy=e,i}var $e=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}tri(t,e,i,s,r,a,o,l){this.p.push(...t,...e,...i);for(let c=0;c<3;c++)this.n.push(...s),this.c.push(...r);this.u.push(...a,...o,...l)}quad(t,e,i,s,r,a,o){if(!o){let l=e[0]-t[0],c=e[1]-t[1],u=e[2]-t[2],d=s[0]-t[0],h=s[1]-t[1],f=s[2]-t[2];o=[c*f-u*h,u*d-l*f,l*h-c*d];let m=Math.hypot(...o)||1;o=o.map(g=>g/m)}a||(a=[[0,0],[1,0],[1,1],[0,1]]),this.tri(t,e,s,o,r,a[0],a[1],a[3]),this.tri(e,i,s,o,r,a[1],a[2],a[3])}box(t,e,i,s,r,a,o,l){let c=new Ye(s,r,a);c.translate(t,e,i),l&&c.applyMatrix4(l),this.add(c,o)}add(t,e){t=t.index?t.toNonIndexed():t;let i=t.attributes.position.array,s=t.attributes.normal.array,r=t.attributes.uv?.array;for(let a=0;a<i.length;a++)this.p.push(i[a]),this.n.push(s[a]);for(let a=0;a<i.length/3;a++)this.c.push(...e),this.u.push(r?r[a*2]:0,r?r[a*2+1]:0)}done(){let t=new Fe;return t.setAttribute("position",new xe(this.p,3)),t.setAttribute("normal",new xe(this.n,3)),t.setAttribute("color",new xe(this.c,3)),t.setAttribute("uv",new xe(this.u,2)),this.p=this.n=this.c=this.u=null,t.computeBoundingSphere(),t}};function Uf(n,t,e,i=!1){let s={...dg[t.time]||dg.day},r=t.env||"country",a=cb(n.len*7+n.n),o=n.n,l=new Ji,c=e==="high",u=e==="low",d=t.time==="rain",h=t.time==="dusk"||d,f=d?.62:1,m=Math.round(36/n.ds),g=E=>{if(!d)return 1;let k=Math.min(E%m,m-E%m)*n.ds;return f+.75*Math.exp(-k*k/130)};l.fog=new ro(s.low,s.fog[0],s.fog[1]);let x=(E,k,Z)=>(E=(E+o)%o,[n.x[E]-n.tz[E]*k,n.h[E]+Z,n.z[E]+n.tx[E]*k]),p=new Float32Array(o);for(let E=0;E<o;E++){let k=0;for(let Z=-3;Z<3;Z++){let tt=(E+Z+o)%o,q=(tt+1)%o;k+=n.tx[tt]*n.tz[q]-n.tz[tt]*n.tx[q]}p[E]=k/(6*n.ds)}let v=(E,k,Z=3)=>{let tt=1e9;for(let q=0;q<o;q+=Z){let it=n.x[q]-E,gt=n.z[q]-k,vt=it*it+gt*gt;vt<tt&&(tt=vt)}return Math.sqrt(tt)};r==="coast"&&(s.grass2="#8a8654"),r==="forest"&&(s.grass="#5d7540",s.grass2="#4c6236"),r==="hills"&&(s.grass="#74804f",s.grass2="#7f7a60"),t.time==="dusk"&&(s.grass="#3f5a4c",s.grass2="#364d42");let S=u?256:512,M=_i(vi(S,S*2,(E,k,Z)=>{E.fillStyle="#d6d6d6",E.fillRect(0,0,k,Z);for(let tt=0;tt<k*60;tt++){let q=140+Math.random()*115|0;E.fillStyle=`rgba(${q},${q},${q},.5)`,E.fillRect(Math.random()*k,Math.random()*Z,1.5,1.5)}for(let tt=0;tt<5;tt++)E.fillStyle=`rgba(${tt&1?0:255},${tt&1?0:255},${tt&1?0:255},.05)`,E.fillRect(Math.random()*k*.7,Math.random()*Z*.8,k*(.2+Math.random()*.4),Z*(.06+Math.random()*.2));E.strokeStyle="rgba(20,20,22,.4)",E.lineWidth=k/230;for(let tt=0;tt<4;tt++){E.beginPath();let q=Math.random()*k,it=Math.random()*Z;E.moveTo(q,it);for(let gt=0;gt<9;gt++)E.lineTo(q+=(Math.random()-.5)*k*.13,it+=(Math.random()-.3)*Z*.05);E.stroke()}E.fillStyle="rgba(0,0,0,.2)",E.fillRect(k*.498,0,k*.006,Z)}),!0,u?2:8),w=_i(vi(64,256,(E,k,Z)=>{let tt=E.createImageData(k,Z);for(let q=0;q<Z;q++)for(let it=0;it<k;it++){let gt=it/k,vt=Math.exp(-(((gt-.3)/.11)**2))+Math.exp(-(((gt-.7)/.11)**2)),Et=(q*k+it)*4;tt.data[Et]=tt.data[Et+1]=tt.data[Et+2]=14,tt.data[Et+3]=Math.min(150,vt*105*(.75+Math.random()*.5)+34*Math.sin(Math.PI*gt))}E.putImageData(tt,0,0)})),b=_i(vi(256,256,(E,k)=>{E.fillStyle="#f2f2f2",E.fillRect(0,0,k,k);for(let Z=0;Z<5200;Z++){let tt=195+Math.random()*60|0;E.fillStyle=`rgba(${tt},${tt},${tt-12},.6)`,E.fillRect(Math.random()*k,Math.random()*k,1.5,2+Math.random()*4)}}),!0,u?2:4),_=_i(vi(64,256,(E,k,Z)=>{let tt=E.createImageData(k,Z);for(let q=0;q<Z;q++)for(let it=0;it<k;it++){let gt=Math.min(it,k-1-it)/k,vt=Math.min(1,gt*7)*(Math.random()<.2?.12:.6+Math.random()*.4),Et=(q*k+it)*4;tt.data[Et]=tt.data[Et+1]=tt.data[Et+2]=255,tt.data[Et+3]=vt*235}E.putImageData(tt,0,0)})),y=new $e,T=new $e,R=new $e,P=new $e,F=me("#eceae4"),U=me("#7d7f85"),O=me("#a9a8a2"),G=me("#f3f1ea"),rt=me(t.color===7?"#ff6b5e":Xe[t.color]||"#ff6b5e"),j=me(s.grass),ct=me(s.road),st=me("#5f6066"),ut=me("#"+new Yt(s.grass).lerp(new Yt(s.grass2),.75).getHexString()),Tt=me(h?"#5d5a57":"#b8a37c"),zt=me("#a7adb3"),ie=me("#6d7379"),dt=me("#c4242f"),W=r==="town",$=new Uint8Array(o);for(let E=0;E<o;E++)if(n.h[E]>4){for(let k=0;k<o;k++)if(n.h[E]-n.h[k]>4&&(n.x[E]-n.x[k])**2+(n.z[E]-n.z[k])**2<260){$[E]=1;break}}let V=[0,1,0],X=6.5-.32,ot=me(d?"#3d4046":h?"#55575e":"#7b7d83"),At=(E,k)=>{let Z=E*n.ds>n.len/2?E*n.ds-n.len:E*n.ds;return n.pit.wide&&k===n.pit.side&&Z>n.pit.from+6&&Z<n.pit.to-6};for(let E=0;E<o;E++){let k=(E+1)%o,Z=E*n.ds/9,tt=(E+1)*n.ds/9,q=g(E),it=Jt=>d?[Jt[0]*q,Jt[1]*q,Jt[2]*q]:Jt,gt=(Jt,ue,Se,De,Cn,ei,qs,fs,Du,za,Nu,Uu)=>Jt.quad(x(E,ue,Se),x(E,ei,qs),x(k,fs,Du),x(k,De,Cn),it(za),Nu,Uu);gt(y,-X,0,-X,0,0,0,0,0,ct,[[0,Z],[.5,Z],[.5,tt],[0,tt]],V),gt(y,0,0,0,0,X,0,X,0,ct,[[.5,Z],[1,Z],[1,tt],[.5,tt]],V);let vt=Math.abs(p[E])>1/120||Math.abs(p[(E+4)%o])>1/120,Et=E&1?G:dt;for(let Jt of[-1,1]){let ue=Jt>0?n.lr[E]:n.ll[E],Se=Jt>0?n.lr[k]:n.ll[k],De=(On,Ys,$s,Zs,ci,Ha,Sp,wp,Ep,Tp,Ar,Ap)=>Jt>0?gt(On,Ys,$s,Zs,ci,Ha,Sp,wp,Ep,Tp,Ar,Ap):gt(On,-Ha,Sp,-wp,Ep,-Ys,$s,-Zs,ci,Tp,Ar&&[Ar[1],Ar[0],Ar[3],Ar[2]],Ap);De(R,X,0,X,0,6.5-.1,0,6.5-.1,0,F,null,V);let Cn=6.5+.75;if(De(R,6.5-.1,0,6.5-.1,0,Cn,vt?.06:0,Cn,vt?.06:0,vt?Et:ct,null,V),ue>Cn+.05||Se>Cn+.05){let On=x(E,Jt*Cn,0),Ys=x(E,Jt*ue,0),$s=x(k,Jt*Se,0),Zs=x(k,Jt*Cn,0),ci=Ha=>[Ha[0]/14,Ha[2]/14];De(T,Cn,0,Cn,0,ue,0,Se,0,n.h[E]>.8?U:At(E,Jt)?ot:W?O:Math.abs(p[E])>1/95&&(p[E]>0?Jt<0:Jt>0)?Tt:E>>2&1?j:ut,[ci(On),ci(Ys),ci($s),ci(Zs)],V)}let ei=.85,qs=W||n.h[E]>.5||n.h[k]>.5;if(qs){let On=vt&&!W?E>>1&1?F:dt:O;De(R,ue,0,Se,0,ue,ei,Se,ei,On),De(R,ue,ei,Se,ei,ue+.35,ei,Se+.35,ei,F,null,V)}else if(De(R,ue,.34,Se,.34,ue-.07,.47,Se-.07,.47,ie),De(R,ue-.07,.47,Se-.07,.47,ue,.58,Se,.58,zt),De(R,ue,.58,Se,.58,ue-.07,.71,Se-.07,.71,ie),De(R,ue-.07,.71,Se-.07,.71,ue,.84,Se,.84,zt),De(R,ue,.84,Se,.84,ue+.05,.3,Se+.05,.3,ie),E%2===0){let On=x(E,Jt*(ue+.14),.45);R.box(On[0],On[1],On[2],.12,.95,.12,ie)}let fs=E*n.ds,Du=fs<90||fs>n.len-130;if(!u&&!($[E]||$[k])&&(W||Du)){let On=ue+.3,Ys=Se+.3,$s=E*n.ds/2.4,Zs=(E+1)*n.ds/2.4;if(De(P,On,.8,Ys,.8,On,3.6,Ys,3.6,[1,1,1],[[$s,0],[$s,1],[Zs,1],[Zs,0]]),E%3===0){let ci=x(E,Jt*On,1.9);R.box(ci[0],ci[1],ci[2],.1,3.7,.1,ie)}}let za=$[E]||$[k],Nu=za?-1.3:-n.h[E]-.1,Uu=za?-1.3:-n.h[k]-.1;(qs||za)&&De(R,ue+.35,ei,Se+.35,ei,ue+.35,Nu,Se+.35,Uu,O)}if(($[E]||$[k])&&gt(R,n.lr[E]+.35,-1.3,n.lr[k]+.35,-1.3,-n.ll[E]-.35,-1.3,-n.ll[k]-.35,-1.3,st),$[E]!==$[k]){let Jt=$[E]?k:E,ue=x(Jt,-n.ll[Jt]-.35,-1.3),Se=x(Jt,n.lr[Jt]+.35,-1.3),De=[Se[0],-.1,Se[2]],Cn=[ue[0],-.1,ue[2]];R.quad(ue,Se,De,Cn,O),R.quad(Se,ue,Cn,De,O)}}let St=new $e;for(let E=0;E<2;E++)for(let k=0;k<12;k++){let Z=X*2/12,tt=-X+k*Z,q=E*.7,it=(gt,vt)=>{let Et=x(0,gt,.02);return[Et[0]+n.tx[0]*vt,Et[1],Et[2]+n.tz[0]*vt]};St.quad(it(tt,q),it(tt+Z,q),it(tt+Z,q+.7),it(tt,q+.7),k+E&1?F:me("#2a2b30"),null,V)}for(let E=0;E<10;E++){let k=9+E*8-3,Z=(Math.round(-k/n.ds)%o+o)%o,tt=E%2?2.6:-2.6,q=(it,gt)=>{let vt=x(Z,tt+it,.02);return[vt[0]+n.tx[Z]*gt,vt[1],vt[2]+n.tz[Z]*gt]};St.quad(q(-1.3,0),q(1.3,0),q(1.3,.16),q(-1.3,.16),F,null,V);for(let it of[-1.3,1.14])St.quad(q(it,-1.3),q(it+.16,-1.3),q(it+.16,0),q(it,0),F,null,V)}{let E=n.pit,k=E.side,Z=it=>(Math.round(it/n.ds)%o+o)%o,tt=(it,gt,vt,Et,Jt,ue)=>{let Se=Z(it),De=(ei,qs)=>{let fs=x(Se,k*(gt+ei),.022);return[fs[0]+n.tx[Se]*qs,fs[1],fs[2]+n.tz[Se]*qs]},Cn=k>0?[De(0,vt),De(Et,vt),De(Et,vt+Jt),De(0,vt+Jt)]:[De(Et,vt),De(0,vt),De(0,vt+Jt),De(Et,vt+Jt)];St.quad(...Cn,ue,null,V)};if(E.wide){for(let it=E.from+26;it<E.to-26;it+=n.ds)tt(it,6.5+.82,0,.18,n.ds+.05,F);for(let it of[E.from+14,E.to-30])tt(it,6.5+.9,0,4.6,.5,me("#ff3048"))}let q=E.wide?E.box-1.35:6.5-1.7;for(let it of t.cars){let gt=E.from+40+it.slot*E.gap,vt=Math.min(5.2,E.gap-1),Et=me(Xe[it.color]);tt(gt,q,-vt/2,E.wide?2.5:1.5,.22,Et),tt(gt,q,vt/2-.2,E.wide?2.5:1.5,.22,Et),tt(gt,q+(E.wide?2.3:1.3),-vt/2,.22,vt,Et)}}let It=new $e;for(let E=0;E<o;E++){let k=(E+1)%o,Z=1.75,tt=[1,1,1],q=it=>Math.max(-6.5+2.1,Math.min(6.5-2.1,n.line[it]));It.quad(x(E,q(E)-Z,.012),x(E,q(E)+Z,.012),x(k,q(k)+Z,.012),x(k,q(k)-Z,.012),tt,[[0,E*.12],[1,E*.12],[1,E*.12+.12],[0,E*.12+.12]],V)}let ne=new $e,Qt=me("#ffffff"),Ht=me("#ff3048");for(let E=0;E<o;E++){let k=(E+1)%o,Z=.13;!n.brake[E]&&E%4>1||ne.quad(x(E,n.line[E]-Z,.02),x(E,n.line[E]+Z,.02),x(k,n.line[k]+Z,.02),x(k,n.line[k]-Z,.02),n.brake[E]?Ht:Qt,[[0,E*.4],[1,E*.4],[1,E*.4+.4],[0,E*.4+.4]],V)}let he=1e9,Ee=1e9,Te=-1e9,Re=-1e9;for(let E=0;E<o;E++)he=Math.min(he,n.x[E]),Te=Math.max(Te,n.x[E]),Ee=Math.min(Ee,n.z[E]),Re=Math.max(Re,n.z[E]);let Ge=(he+Te)/2,tn=(Ee+Re)/2,ke=new vn(4200,4200,70,70);ke.rotateX(-Math.PI/2),ke.translate(Ge,-.07,tn);{let E=ke.attributes.position,k=ke.attributes.uv,Z=new Float32Array(E.count*3),tt=new Yt(s.grass),q=new Yt(s.grass2),it=new Yt;for(let gt=0;gt<E.count;gt++){let vt=E.getX(gt),Et=E.getZ(gt);k.setXY(gt,vt/14,Et/14),it.lerpColors(tt,q,.5+.5*Math.sin(vt*.013+Math.sin(Et*.009)*2)*Math.cos(Et*.011)),it.toArray(Z,gt*3)}ke.setAttribute("color",new je(Z,3))}let N=E=>new dn({vertexColors:!0,...E}),C=N({map:b}),Y=N(),et=N({polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),lt=(E,k,Z)=>{let tt=new Le(E,k);return tt.matrixAutoUpdate=!1,c&&(tt.receiveShadow=!0,tt.castShadow=!!Z),l.add(tt),tt};lt(ke,C);let ht=d?new du(l,e,i):null,Kt=E=>ht?ht.soak(E):E;if(lt(y.done(),Kt(N({map:M}))),lt(T.done(),d&&W?Kt(N({map:b})):C),lt(R.done(),Y),lt(St.done(),et).renderOrder=2,lt(It.done(),new dn({map:w,opacity:d?.3:1,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),P.p.length){let E=_i(vi(64,64,(Z,tt)=>{Z.clearRect(0,0,tt,tt),Z.strokeStyle="rgba(196,203,209,.5)",Z.lineWidth=1.2;for(let q=-64;q<128;q+=16)Z.beginPath(),Z.moveTo(q,0),Z.lineTo(q+64,64),Z.moveTo(q+64,0),Z.lineTo(q,64),Z.stroke();Z.fillStyle="rgba(190,198,205,.9)",Z.fillRect(0,0,64,3)}),!0,4),k=lt(P.done(),new dn({map:E,transparent:!0,depthWrite:!1,side:_n}));k.receiveShadow=!1,k.renderOrder=6}let Xt=lt(ne.done(),new xn({opacity:.62,vertexColors:!0,map:_,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));Xt.renderOrder=2,Xt.visible=t.showLine!==!1;let Nt=new wo(s.sun,s.sunI),D=new z(...s.dir).normalize();if(Nt.position.copy(D).multiplyScalar(120),l.add(Nt,Nt.target),l.add(new bo(s.hemi,s.gnd,s.hemiI)),c){Nt.castShadow=!0,Nt.shadow.mapSize.set(2048,2048);let E=Nt.shadow.camera;E.left=E.bottom=-65,E.right=E.top=65,E.near=1,E.far=320,Nt.shadow.bias=-6e-4,Nt.shadow.normalBias=.05}let A=new Le(new Ki(2600,24,14),new un({side:Sn,depthWrite:!1,fog:!1,uniforms:{a:{value:new Yt(s.top)},b:{value:new Yt(s.low)},s:{value:D},k:{value:new Yt(s.sun)}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 a,b,s,k;varying vec3 d;void main(){vec3 n=normalize(d);float h=max(n.y,0.);vec3 c=mix(b,a,pow(min(h*1.7,1.),.62));float q=max(dot(n,s),0.);c+=k*(pow(q,900.)*1.5+pow(q,14.)*.16);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));A.renderOrder=-10,l.add(A);let J=new $e;s.hill.forEach((E,k)=>{let Z=me(E),tt=1500+k*420,q=r==="hills"?200:120,it=r==="hills"?3.2:r==="coast"?.55:1,gt=vt=>it*(40+k*70+62*Math.sin(vt*3+k*2)*Math.sin(vt*5+k)+34*Math.sin(vt*11+k*4)+(r==="hills"?26:14)*Math.abs(Math.sin(vt*23)));for(let vt=0;vt<q;vt++){let Et=vt/q*6.2832,Jt=(vt+1)/q*6.2832,ue=(Se,De)=>[Math.cos(Se)*tt,De,Math.sin(Se)*tt];J.quad(ue(Et,-20),ue(Jt,-20),ue(Jt,gt(Jt)),ue(Et,gt(Et)),Z,null,V)}});let _t=new Le(J.done(),new xn({vertexColors:!0,fog:!1,side:_n}));l.add(_t),_t.renderOrder=-8;let K=_i(vi(256,128,(E,k,Z)=>{for(let tt=0;tt<70;tt++){let q=40+Math.random()*176,it=82-Math.random()*46*(1-Math.abs(q-128)/105),gt=7+Math.random()*20,vt=E.createRadialGradient(q,it,0,q,it,gt),Et=200+Math.max(0,82-it)*1.2|0;vt.addColorStop(0,`rgba(${Et},${Et},${Et},.34)`),vt.addColorStop(1,"rgba(255,255,255,0)"),E.fillStyle=vt,E.fillRect(0,0,k,Z)}}),!1),yt=new $e;for(let E=0;E<(t.time==="overcast"?30:17);E++){let k=a()*6.283,Z=1900,tt=260+a()*a()*900,q=260+a()*420,it=q*(.2+a()*.12),gt=[Math.cos(k)*Z,tt,Math.sin(k)*Z],vt=[-Math.sin(k)*q,0,Math.cos(k)*q];yt.quad([gt[0]-vt[0],tt-it,gt[2]-vt[2]],[gt[0]+vt[0],tt-it,gt[2]+vt[2]],[gt[0]+vt[0],tt+it,gt[2]+vt[2]],[gt[0]-vt[0],tt+it,gt[2]-vt[2]],[1,1,1])}let bt=new Le(yt.done(),new xn({map:K,color:s.cloud,transparent:!0,depthWrite:!1,fog:!1,side:_n,opacity:s.cloudO}));bt.renderOrder=-9,l.add(bt);let mt=new ce,pt=new Mn,Rt=new z,Gt=new z,B=new z(0,1,0),ft=new Yt,Mt=(E,k,Z,tt)=>{if(!Z.length)return null;let q=new Di(E,k,Z.length);return Z.forEach((it,gt)=>{q.setMatrixAt(gt,mt.compose(Rt.set(it.x,it.y||0,it.z),pt.setFromAxisAngle(B,it.r||0),Gt.set(it.s||1,it.sy||it.s||1,it.sz||it.s||1))),it.c&&q.setColorAt(gt,ft.set(it.c))}),q.computeBoundingSphere(),c&&(q.castShadow=tt,q.receiveShadow=!1),q.matrixAutoUpdate=!1,l.add(q),q},Ct=me("#5b4636"),Dt=new $e,Ut=new $e,ae=(E,k,Z)=>{let tt=E.p,q=E.c;for(let it=0;it<tt.length;it+=3)if(q[it]>.99){let gt=.42+.58*Math.max(0,Math.min(1,(tt[it+1]-k)/(Z-k)));q[it]=q[it+1]=q[it+2]=gt}return E},wt=(E,k,Z,tt,q=1)=>{let it=new ir(E,q),gt=it.attributes.position;for(let Et=0;Et<gt.count;Et++){let Jt=gt.getX(Et),ue=gt.getY(Et),Se=gt.getZ(Et),De=1+.16*Math.sin(Jt*5.1+k*3)*Math.cos(ue*4.3+tt)+.1*Math.sin(Se*7+Z);gt.setXYZ(Et,Jt*De,ue*De*.86,Se*De)}let vt=it.attributes.normal;for(let Et=0;Et<gt.count;Et++){let Jt=Math.hypot(gt.getX(Et),gt.getY(Et),gt.getZ(Et))||1;vt.setXYZ(Et,gt.getX(Et)/Jt,gt.getY(Et)/Jt,gt.getZ(Et)/Jt)}return it.translate(k,Z,tt)};Dt.add(new si(.16,.3,1.8,5).translate(0,.9,0),Ct);for(let[E,k,Z]of[[2,2.7,2.7],[1.7,2.6,4.2],[1.3,2.4,5.7],[.85,2.3,7.1]].slice(u?1:0))Dt.add(new na(E,k,8,1,!0).translate(0,Z,0),[1,1,1]);ae(Dt,1.2,8),Ut.add(new si(.18,.36,2.6,6).translate(0,1.3,0),Ct);for(let E of[[1.9,0,4.1,0],[1.45,1.35,3.5,.5],[1.4,-1.2,3.7,.7],[1.35,.2,3.5,-1.3],[1.35,.3,5.4,.2]].slice(0,u?3:5))Ut.add(wt(...E),[1,1,1]);ae(Ut,2.1,6.2);let ve={country:1,town:.55,forest:1.9,coast:.5,hills:.95}[r],qt=[[],[]],Ot=(u?210:c?620:400)*ve|0,ye=d?["#26382b","#223327","#2e4232","#293b2c"]:t.time==="dusk"?["#35574f","#2f4d4c","#40625a","#3a5a4a"]:t.time==="sunset"?["#7d7a3c","#6d7038","#94803f","#5f6a38"]:r==="forest"?["#3f6237","#34552f","#4d6d3c","#3c5a3a"]:["#567a37","#4a6d33","#688a40","#3f6233"],ze=Re+74,ti=[],yl=r==="forest"?-1.5:-.1;for(let E=0;E<12e3&&qt[0].length+qt[1].length<Ot;E++){let k=he-170+a()*(Te-he+340),Z=Ee-170+a()*(Re-Ee+340),tt=a()<.62;if(tt){let gt=a()*o|0,vt=a()<.5?-1:1,Et=x(gt,vt*((vt>0?n.lr[gt]:n.ll[gt])+7+a()*a()*60),0);k=Et[0],Z=Et[2]}if(r==="coast"&&Z>ze-26||!tt&&Math.sin(k*.021+2)+Math.sin(Z*.024+1)+Math.sin((k+Z)*.012)<yl+a()*.8||v(k,Z)<18.5)continue;let it=r==="forest"||r==="hills"?a()<.82:Math.sin(k*.006)+Math.cos(Z*.007)>.7;qt[it?0:1].push({x:k,z:Z,r:a()*6.28,s:.85+a()*.8,c:ye[a()*4|0]})}let Vs=(E,k,Z)=>qt.forEach((tt,q)=>{qt[q]=tt.filter(it=>(it.x-E)**2+(it.z-k)**2>Z*Z)}),Lu=vi(128,128,(E,k)=>{E.fillStyle="#fff",E.fillRect(0,0,k,k);for(let Z=0;Z<3;Z++)for(let tt=0;tt<3;tt++)E.fillStyle="#4b5a70",E.fillRect(15+tt*39,12+Z*40,20,25),E.fillStyle="#e9e6dc",E.fillRect(12+tt*39,37+Z*40,26,3)}),Ml=vi(128,128,(E,k)=>{E.fillStyle="#000",E.fillRect(0,0,k,k),E.fillStyle="#ffce7a",[[0,0],[2,0],[1,1],[2,1],[0,2]].forEach(([Z,tt])=>E.fillRect(15+Z*39,12+tt*40,20,25))}),bl={country:16,town:120,forest:5,coast:34,hills:10}[r]*(u?.5:1),Hn=[];for(let E=0;E<4e3&&Hn.length<bl;E++){let k=a()*o|0,Z=a()<.5?-1:1,tt=Z>0?n.lr[k]:n.ll[k],q=r==="town"?tt+9+a()*5:34+a()*26,it=x(k,Z*q,0),gt=7+a()*4;r==="town"&&(k*n.ds<70||k*n.ds>n.len-110)||r==="coast"&&it[2]>ze-20||v(it[0],it[2])<(r==="town"?tt+6.5:30)||Hn.some(vt=>(vt.x-it[0])**2+(vt.z-it[2])**2<150)||(Hn.push({x:it[0],z:it[2],r:Math.atan2(n.tx[k],n.tz[k]),s:gt,sy:r==="town"?8+a()*6:5+a()*4,sz:gt+2,c:(r==="coast"?["#eae6da","#f0ece2","#dfe3e2","#e9dcc6"]:["#cdb893","#bd8f76","#cfc6b3","#a9907a","#c9ad78","#b7a99a"])[a()*4|0]}),Vs(it[0],it[2],9))}let Oa=new Ye(1,1,1).translate(0,.5,0),Sl=new na(.82,.5,4,1).rotateY(Math.PI/4).translate(0,.25,0);Mt(Oa,new dn({map:_i(Lu,!1),emissive:"#ffffff",emissiveMap:_i(Ml,!1),emissiveIntensity:s.lit}),Hn,!0),Mt(Sl,new dn({flatShading:!0}),Hn.map(E=>({...E,y:E.sy,sy:6,c:["#8e4636","#7a3f35","#54565c"][E.s*7%3|0]})),!0);let Vi=new $e,Ws=[],wl=me("#9fa2a4"),Gn=me("#4c535c"),Xs=me("#d5d9dc"),Ba=(E,k,Z)=>{let tt=Math.max(n.lr[E],n.ll[E]);if(n.h[E]>.3)return;let q=x(E,k*(tt+10),0);if(v(q[0],q[2])<15)return;let it=x(E,k*(tt+19),0);if(v(it[0],it[2])<21)return;let gt=new ce().makeRotationY(Math.atan2(k*-n.tz[E],k*n.tx[E])).setPosition(...x(E,k*(tt+3),0)),vt=new z;for(let Et=0;Et<6;Et++){Vi.box(0,.7+Et*.75,Et*1.5,Z,1.4+Et*1.5>0?.75:0,1.6,wl,gt);for(let Jt=0;Jt<Z/.85;Jt++)a()<(u?.4:.78)&&(vt.set(-Z/2+.5+Jt*.85,1.05+Et*.75,Et*1.5).applyMatrix4(gt),Ws.push({x:vt.x,y:vt.y,z:vt.z,r:Math.atan2(k*-n.tz[E],k*n.tx[E]),s:.9+a()*.25,c:["#b3282e","#d8dadb","#28406e","#d9a520","#2e2f34","#e2e0d6","#7b8a94","#c8622d"][a()*8|0]}))}Vi.box(0,2.2,9.4,Z,4.4,.3,Gn,gt),Vi.box(0,9,5,Z+2,.3,11,Xs,gt);for(let Et=0;Et<=4;Et++)Vi.box(-Z/2+Et*Z/4,5.6,9.4,.3,6.8,.3,Gn,gt);Vs(q[0],q[2],Z*.7+6)};Ba((o-Math.round(26/n.ds))%o,-1,58),Ba((o-Math.round(30/n.ds))%o,1,40);{let E=[...n.v.keys()].sort((Z,tt)=>n.v[Z]-n.v[tt]),k=[0];for(let Z of E){if(k.length>4)break;k.some(tt=>Math.min(Math.abs(tt-Z),o-Math.abs(tt-Z))*n.ds<160)||(k.push(Z),Ba((Z+o-12)%o,p[Z]>0?-1:1,30))}}Vi.p.length&&lt(Vi.done(),Y,!0);let Er=new $e;Er.box(0,.4,0,.5,.8,.35,[1,1,1]),Er.add(new ir(.2,0).translate(0,1,0),me("#e8b48c"));let ka={value:0},El=N();El.onBeforeCompile=E=>{E.uniforms.uT=ka,E.vertexShader=`uniform float uT;
`+E.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y+=max(0.,sin(uT*7.+instanceMatrix[3][0]*1.7+instanceMatrix[3][2]))*.22;`)},Mt(Er.done(),El,Ws,!1);let ds=new $e,Tr=Math.max(n.ll[0],n.lr[0])+.9,bi=new ce().makeRotationY(Math.atan2(n.tx[0],n.tz[0])).setPosition(...x(0,0,0)),I=7;for(let E of[-1,1])ds.box(E*Tr,3.9,I,.5,7.8,.5,Gn,bi);for(let E of[7.2,8.9])for(let k of[-.45,.45])ds.box(0,E,I+k,Tr*2+.5,.14,.14,Gn,bi);for(let E=0;E<Tr;E++){let k=-Tr+1+E*2;ds.box(k,8.05,I,.1,1.7,.1,Gn,bi),ds.add(new Ye(.09,2.55,.09).rotateZ(E&1?.87:-.87).translate(k+1,8.05,I-.45).applyMatrix4(bi),Gn)}ds.box(0,6.1,I-.05,6.4,.9,.35,me("#22242b"),bi),lt(ds.done(),Y,!0);let H=new Le(new vn(9.5,1.5),new xn({map:_i(vi(1024,134,(E,k,Z)=>{E.fillStyle="#123a8c",E.fillRect(0,0,k,Z),E.fillStyle="#ffffff",E.font='700 104px "Barlow Condensed",sans-serif',E.textAlign="center",E.textBaseline="middle",E.fillText(t.name,k/2,Z/2+8,k-60)}),!1)}));H.applyMatrix4(new ce().makeRotationY(Math.PI)),H.position.set(0,8.05,I-.56),H.updateMatrix(),H.applyMatrix4(bi),l.add(H);let at=new Di(new nr(.36,16).rotateY(Math.PI),new xn,5);for(let E=0;E<5;E++)at.setMatrixAt(E,mt.makeTranslation((E-2)*-1.15,6.1,I-.26).premultiply(bi)),at.setColorAt(E,ft.set("#3b1d22"));l.add(at),at.computeBoundingSphere();let Q=new $e,nt=me("#1f2a36"),Pt=me("#d9dcdd"),Vt=me("#123a8c"),Lt=(E,k,Z)=>new ce().makeRotationY(Math.atan2(k*-n.tz[E],k*n.tx[E])).setPosition(...x(E,k*Z,0)),Bt=(o-Math.round(14/n.ds))%o;for(let E of[84,60,36]){let k=n.lr[Bt]+12;if(![-.5,-.25,0,.25,.5].every(it=>{let gt=new z(it*E,0,6).applyMatrix4(Lt(Bt,1,k));return v(gt.x,gt.z,1)>n.lr[Bt]+5})||r==="none")continue;let tt=Lt(Bt,1,k),q=(...it)=>Q.box(...it,tt);q(0,2,5,E,4,10,Pt),q(0,5.6,5.4,E-2,3.2,9,nt),q(0,7.5,4.6,E+3,.5,12.5,Pt),q(0,4.1,-.6,E,.3,2.4,Vt);for(let it=0;it<E/6-1;it++){let gt=-E/2+6+it*6;q(gt,1.6,-.03,4.2,3,.2,nt),q(gt+3,5.6,.85,.25,3.2,.2,Pt)}q(-E/2+6,10,6,8,5,7,Pt),q(-E/2+6,10.8,6,8.3,2,7.3,nt),q(-E/2+6,12.8,6,9.2,.4,8.2,Vt);for(let it=0;it<E/9;it++)q(-E/2+5+it*9,.7,-7.5,1.6,1.4,.5,it&1?Vt:Pt);{let it=new z(0,0,5).applyMatrix4(tt);Vs(it.x,it.z,E*.56+4)}break}let te=[];if(d)for(let E=0,k=0;E<o-4;E+=m,k++){let Z=k&1?1:-1,tt=(Z>0?n.lr[E]:n.ll[E])+1.2,q=Lt(E,Z,tt),it=new z(0,0,3).applyMatrix4(q);if(!(v(it.x,it.z,1)<tt-1)){Q.box(0,6.5,.6,.24,13,.24,Gn,q),Q.box(0,13,0,3.6,.9,.2,me("#3b3f45"),q);for(let gt of[-1.2,0,1.2])te.push(new z(gt,13,-.35).applyMatrix4(q))}}else if(r==="town"||t.time==="dusk")for(let E=6;E<o;E+=Math.round(42/n.ds)){let k=(E/14|0)&1?1:-1,Z=(k>0?n.lr[E]:n.ll[E])+.9,tt=Lt(E,k,Z);n.h[E]>.3||(Q.box(0,3.6,0,.16,7.2,.16,Gn,tt),Q.box(0,7.2,-1.1,.14,.12,2.4,Gn,tt),te.push(new z(0,7.1,-2.1).applyMatrix4(tt)))}let oe=[],Ae=me("#e0661f"),jt=[];for(let[E,k]of n.cn){let Z=k>0?-1:1;if(Math.abs(p[E])<1/85||n.h[E]>.3)continue;for(let gt=-7;gt<=7;gt++){let vt=(E+gt+o)%o,Et=(Z>0?n.lr[vt]:n.ll[vt])-.42;if(!(Et<6.5+1.6))for(let Jt=0;Jt<3;Jt++){let ue=x(vt,Z*Et,.02+Jt*.27);oe.push({x:ue[0],y:ue[1],z:ue[2],c:gt+8>>1&1?"#26272b":Jt===1?"#c4242f":"#e6e4de"},{x:ue[0]+n.tx[vt]*1.1,y:ue[1],z:ue[2]+n.tz[vt]*1.1,c:gt+8>>1&1?"#26272b":Jt===1?"#c4242f":"#e6e4de"})}}let tt=(E+11)%o,q=(Z>0?n.lr[tt]:n.ll[tt])+2.4,it=Lt(tt,Z,q);v(...[0,2].map(gt=>x(tt,Z*q,0)[gt]),1)>6.5+3&&n.h[tt]<.3&&(Q.box(0,1.2,0,2.2,2.4,1.8,Ae,it),Q.box(0,1.6,-.92,1.5,.8,.05,nt,it))}if(oe.length&&Mt(new si(.42,.42,.26,9).translate(0,.13,0),new dn,oe,!0),Q.p.length&&lt(Q.done(),Y,!0),te.length&&s.lit>.5){let E=new Fe().setFromPoints(te),k=_i(vi(64,64,(tt,q)=>{let it=tt.createRadialGradient(32,32,0,32,32,32);it.addColorStop(0,"rgba(255,240,205,1)"),it.addColorStop(d?.07:.2,d?"rgba(235,240,255,.3)":"rgba(255,214,140,.6)"),d&&it.addColorStop(.35,"rgba(210,225,255,.06)"),it.addColorStop(1,d?"rgba(200,220,255,0)":"rgba(255,200,120,0)"),tt.fillStyle=it,tt.fillRect(0,0,q,q)}),!1),Z=new ys(E,new _s({map:k,size:d?5.5:6,color:d?new Yt(2.1,2.3,2.6):"#ffffff",fog:!d,transparent:!0,depthWrite:!1,blending:ji}));Z.layers.enable(1),Z.renderOrder=7,l.add(Z)}let _e=t.cars.filter(E=>!E.bot).concat(t.cars.filter(E=>E.bot)).slice(0,5),Ve=16,Oe=_i(vi(u?512:1024,u?1024:2048,(E,k,Z)=>{let tt=Z/Ve;for(let q=0;q<Ve;q++){let it=q*tt;if(q>=13){E.fillStyle="#f2f0ea",E.fillRect(0,it,k,tt),E.fillStyle="#17181c",E.font=`800 ${tt*.95}px "Barlow Condensed",sans-serif`,E.textAlign="center",E.textBaseline="middle",E.fillText(["150","100","50"][q-13],k/8,it+tt*.56,k/4-10);continue}let gt=q<8?lb[q]:[_e[(q-8)%_e.length].name.toUpperCase(),Xe[_e[(q-8)%_e.length].color],"#17181c"];E.fillStyle=gt[1],E.fillRect(0,it,k,tt),E.fillStyle=gt[2],E.font=`800 ${tt*.74}px "Barlow Condensed",sans-serif`,E.textAlign="center",E.textBaseline="middle",E.fillText(gt[0],k/2,it+tt*.55,k-40)}}),!1,8),Ne=new $e,ln=(E,k,Z,tt,q=1)=>{let it=new vn(k,Z).applyMatrix4(tt),gt=it.attributes.uv;for(let vt=0;vt<4;vt++)gt.setXY(vt,gt.getX(vt)*q,1-(E+1-gt.getY(vt))/Ve);Ne.add(it,[1,1,1])},Wt=(E,k,Z)=>{E=(E+o)%o;let tt=(k>0?n.lr[E]:n.ll[E])+.55,q=x(E,k*tt,0);n.h[E]>.3||v(q[0],q[2],1)<tt-1.2||ln(Z,7.6,.95,new ce().makeRotationY(Math.atan2(k*-n.tz[E],k*n.tx[E])+Math.PI).setPosition(q[0],1.36,q[2]))},cn=Math.round(8/n.ds),Pe=a()*8|0;for(let E=-10;E<9;E++)Wt(E*cn,-1,(Pe+(E+10>>1))%8),Math.abs(E)>5&&Wt(E*cn,1,(Pe+E+12)%13);for(let[E,k]of n.cn)for(let Z=-3;Z<=3;Z++)Wt(E+6+Z*cn,k>0?-1:1,(Pe+E+(Z>>1)+9)%13);for(let E=0;E<o;E++)if(n.brake[E]&&!n.brake[(E+1)%o]){let k=E;for(;n.brake[(k-1+o)%o]&&E-k<80;)k--;if(n.v[(k+o)%o]-n.v[E]<16)continue;[150,100,50].forEach((Z,tt)=>{let q=((E-Math.round(Z/n.ds))%o+o)%o,it=1,gt=n.lr[q]-.5,vt=x(q,it*gt,0),Et=new ce().makeRotationY(Math.atan2(n.tx[q],n.tz[q])+Math.PI).setPosition(vt[0],vt[1]+1.55,vt[2]);ln(13+tt,1.5,1.05,Et,.25)})}if(Ne.p.length){let E=new Le(Ne.done(),new dn({map:Oe,side:_n}));E.matrixAutoUpdate=!1,E.receiveShadow=c,l.add(E)}if(r==="coast"){let E=new Le(new vn(4200,46).rotateX(-Math.PI/2).translate(Ge,-.045,ze+6),new dn({color:d?"#3c3b3b":h?"#6f6d70":"#cdb98c",map:b}));E.geometry.attributes.uv.array.forEach((tt,q,it)=>{it[q]=tt*(q&1?3:280)});let k=new Le(new vn(4200,2e3).rotateX(-Math.PI/2).translate(Ge,-.03,ze+1024),new _o({color:s.sea,shininess:90,specular:"#9fb4bd"}));l.add(E,k);let Z=new $e;for(let tt=0;tt<9;tt++){let q=he-120+a()*(Te-he+240),it=ze+90+a()*240,gt=new ce().makeRotationY(a()*6).setPosition(q,0,it);Z.box(0,.5,0,2.2,1.2,7,F,gt),Z.box(0,5,0,.15,9,.15,Gn,gt);let vt=new z(0,1.4,.3).applyMatrix4(gt),Et=new z(0,9,.2).applyMatrix4(gt),Jt=new z(0,1.4,3.4).applyMatrix4(gt);for(let ue of[[vt,Et,Jt],[vt,Jt,Et]])Z.tri(...ue.map(Se=>Se.toArray()),[0,.4,.9],me("#f3efe4"),[0,0],[0,0],[0,0])}lt(Z.done(),Y)}if(r==="hills"||r==="coast"){let E=[];for(let k=0;k<900&&E.length<(u?40:110);k++){let Z=he-140+a()*(Te-he+280),tt=Ee-140+a()*(Re-Ee+280);if(v(Z,tt)<21||r==="coast"&&Math.abs(tt-ze)>22)continue;let q=.8+a()*a()*(r==="hills"?7:2.5);E.push({x:Z,z:tt,y:q*.2,r:a()*6,s:q,sy:q*(.6+a()*.5),sz:q,c:["#86827a","#77756f","#97917f"][a()*3|0]})}Mt(new ir(1,0),new dn({flatShading:!0}),E,!0)}if(r==="country"){let E=[];for(let k=0;k<400&&E.length<34;k++){let Z=he-60+a()*(Te-he+120),tt=Ee-60+a()*(Re-Ee+120);v(Z,tt)<26||E.push({x:Z,z:tt,r:a()*6,c:"#c9ad62"})}Mt(new si(.75,.75,1.3,12).rotateZ(Math.PI/2).translate(0,.75,0),new dn,E,!0)}if(qt.forEach((E,k)=>Mt((k?Ut:Dt).done(),N(),E,!0)),ht){Nt.layers.enable(1),l.traverse(E=>{(E.isLight||E.isMesh||E.isPoints||E.isInstancedMesh)&&E!==ht.rain&&E.layers.enable(1)});for(let E of l.children)(E.geometry===ke||E.renderOrder===2||E.renderOrder===6)&&E.layers.disable(1);l.children.forEach(E=>{(E.material?.map===M||E.material?.map===w||E.material?.map===b)&&E.layers.disable(1)})}let Si=-1;return{scene:l,sun:Nt,pal:s,aid:Xt,wet:ht,follow(E,k){if(A.position.set(k.position.x,0,k.position.z),_t.position.set(k.position.x*.9,0,k.position.z*.9),bt.position.copy(A.position),c){let Z=.0634765625,tt=Math.round(E.x/Z)*Z,q=Math.round(E.z/Z)*Z;Nt.target.position.set(tt,E.y,q),Nt.position.set(tt+D.x*150,E.y+D.y*150,q+D.z*150)}},time(E){ka.value=E},lights(E){if(E!==Si){Si=E;for(let k=0;k<5;k++)at.setColorAt(k,ft.set(E===9?"#46f08c":k<E?"#ff2a3c":"#3b1d22"));at.instanceColor.needsUpdate=!0}},shadows(E){Nt.castShadow=E&&c},dispose(){ht?.dispose(),l.traverse(E=>{if(E.geometry?.dispose(),E.material){for(let k of["map","emissiveMap"])E.material[k]?.dispose();E.material.dispose()}E.shadow?.map?.dispose(),E.isInstancedMesh&&E.dispose()})}}}function sl(n,t=14,e=.62,i=0){let s=[],r=[];n.forEach(([l,c,u,d])=>{for(let h=0;h<t;h++){let f=h/t*Math.PI*2,m=Math.cos(f),g=Math.sin(f);s.push(i+Math.sign(m)*Math.abs(m)**e*c,(u+d)/2+Math.sign(g)*Math.abs(g)**e*(d-u)/2,l)}});for(let l=0;l<n.length-1;l++)for(let c=0;c<t;c++){let u=l*t+c,d=l*t+(c+1)%t,h=u+t,f=d+t;r.push(u,d,h,d,f,h)}let a=(l,c)=>{let u=n[l],d=s.length/3;s.push(i,(u[2]+u[3])/2,u[0]);for(let h=0;h<t;h++){let f=l*t+h,m=l*t+(h+1)%t;c?r.push(d,m,f):r.push(d,f,m)}};a(0,!0),a(n.length-1,!1);let o=new Fe;return o.setAttribute("position",new xe(s,3)),o.setIndex(r),o.computeVertexNormals(),o}var pg=[["c","w","c","w"],["w","c","c","k"],["k","c","c","k"],["c","c","k","w"],["w","w","c","c"],["c","k","w","c"]];function fg(n,t,e){let i=new $e,s={c:me(n),w:me("#eeece6"),k:me("#1c1e23")},[r,a,o,l]=pg[t%6].map(m=>s[m]),c=s.c,u=me("#17181c"),d=me("#23252b"),h=me("#6f747c"),f=e?10:18;i.add(sl([[1,.3,.19,.58],[1.5,.235,.22,.51],[2,.175,.25,.42],[2.35,.13,.26,.36],[2.58,.085,.27,.33]],f,.7),r),i.add(sl([[-1.98,.13,.3,.5],[-1.6,.27,.2,.7],[-.9,.41,.14,.82],[-.35,.42,.13,.74],[.1,.4,.13,.68],[.55,.35,.15,.645],[1.02,.3,.19,.58]],f,.66),a),i.add(sl([[-1.98,.035,.55,.66],[-1.4,.1,.58,.92],[-.85,.17,.6,1.1],[-.55,.185,.62,1.17],[-.44,.15,.74,1.14]],f,.75),l),i.add(sl([[-.47,.115,.86,1.09],[-.42,.1,.88,1.07]],10),u),i.box(0,1.02,-1.3,.025,.36,.9,l);for(let m of[-1,1]){i.add(sl([[-1.75,.05,.17,.3],[-1.3,.17,.15,.43],[-.8,.27,.13,.55],[-.2,.33,.13,.63],[.2,.31,.17,.63],[.34,.25,.24,.6]],f-4,.6,m*.58),o),i.box(m*.6,.43,.35,.38,.2,.03,u),i.box(m*.6,.655,-.15,.3,.02,.4,u),i.box(m*.8,.2,.55,.03,.28,.5,d),i.box(m*.87,.09,-.2,.05,.06,2.7,c),i.add(new Ye(.2,.11,.09).rotateY(m*-.12).translate(m*.63,.8,.5),r),i.box(m*.63,.8,.452,.17,.085,.01,me("#8fa3b5")),i.box(m*.47,.75,.5,.22,.025,.04,d);for(let[g,x,p]of[[1.62,.22,.4],[-1.5,.24,.46]])for(let[v,S]of[[.26,x],[-.26,x],[.18,p],[-.18,p]]){let M=new ce().makeRotationY(m*(v>0?-.3:.3)).setPosition(m*.46,S,g+v*.55);i.box(0,0,0,.66,.03,.055,d,M)}i.box(m*.96,.24,2.36,.025,.26,.6,c),i.box(m*.9,.3,2.22,.2,.025,.24,c),i.add(new Ye(.035,.82,.66).translate(m*.7,.78,-2.17),u),i.box(m*.722,.98,-2.17,.012,.32,.6,c)}i.box(0,.095,-.3,1.72,.04,3.1,d),i.add(new Ye(1.3,.03,.62).rotateX(.42).translate(0,.24,-2.02),d);for(let m of[-.45,-.15,.15,.45])i.box(m,.22,-2.05,.025,.22,.55,u);i.box(0,.15,2.5,1.9,.03,.28,c),i.add(new Ye(1.84,.022,.17).rotateX(.24).translate(0,.21,2.33),s.w),i.add(new Ye(1.8,.022,.15).rotateX(.42).translate(0,.28,2.18),c),i.add(new Ye(1.38,.045,.4).rotateX(-.12).translate(0,1.02,-2.12),c),i.add(new Ye(1.38,.035,.22).rotateX(-.62).translate(0,1.14,-2.35),s.w),i.box(0,.52,-2.16,1.34,.03,.24,d);for(let m of[-.11,.11])i.box(m,.76,-2.06,.035,.52,.2,u);i.add(new si(.075,.09,.34,10,1,!0).rotateX(Math.PI/2).translate(0,.58,-2.06),h),i.add(new Ki(.34,14,6,0,6.3,0,1.2).scale(.82,.28,1.35).translate(0,.62,.12),u),i.add(new Ki(.165,14,10).scale(1,1.05,1.12).translate(0,.84,-.1),t%2?s.w:c),i.add(new Ki(.17,12,6,0,6.3,1.25,.5).scale(1,1,1.12).translate(0,.85,-.095),me("#1a2434"));{let m=new xo(.33,.032,7,18,Math.PI);m.rotateX(-Math.PI/2),m.rotateY(Math.PI),m.scale(1,1,1.55),m.translate(0,.99,-.02),i.add(m,d),i.add(new Ye(.045,.36,.05).rotateX(-.5).translate(0,.84,.57),d);for(let g of[-1,1])i.add(new Ye(.05,.3,.1).rotateX(.35).translate(g*.33,.86,-.08),d)}return i.done()}function hb(n){let t=n?16:26,e=new $e,i=me("#1b1c1f"),s=me("#8d939b"),r=me("#303339"),a=[[.6,-.5],[.93,-.5],[.985,-.44],[1,-.34],[1,.34],[.985,.44],[.93,.5],[.6,.5]];e.add(new go(a.map(o=>new $t(...o)),t).rotateZ(-Math.PI/2),i);for(let o of[-1,1]){e.add(new sr(.74,.8,t).rotateY(o*Math.PI/2).translate(o*.505,0,0),me("#26272b")),e.add(new nr(.6,t).rotateY(o*Math.PI/2).translate(o*.3,0,0),r),e.add(new sr(.52,.61,t).rotateY(o*Math.PI/2).translate(o*.49,0,0),s);for(let l=0;l<(n?5:9);l++)e.add(new Ye(.05,.56,.1).translate(o*.43,.3,0).rotateX(l/(n?5:9)*6.2832),s);e.add(new si(.13,.13,.1,8).rotateZ(Math.PI/2).translate(o*.46,0,0),r)}return e.done()}function ub(n,t,e,i){let s=e?256:512,r=document.createElement("canvas");r.width=s,r.height=s/2;let a=r.getContext("2d"),o=s/2,l=(g,x,p,v,S,M)=>{a.fillStyle=M,a.font=`800 ${x}px "Barlow Condensed",sans-serif`,a.fillText(g,p,v,S)};a.textAlign="center",a.textBaseline="middle",l("CHALK GP",o*.3,s*.5,o*.16,s*.94,"#17181c"),l(String(t),o*.56,s*.25,o*.67,s*.4,"#17181c"),l(String(t),o*.56,s*.75,o*.67,s*.4,"#ffffff");let c=new Ni(r);c.colorSpace=gn,c.anisotropy=4;let u=new $e,d=(g,x,p,v,S)=>{let M=g.attributes.uv;for(let w=0;w<M.count;w++)M.setXY(w,x+(v-x)*M.getX(w),p+(S-p)*M.getY(w));u.add(g,[1,1,1])},h=pg[i%6];d(new vn(1.24,.2).rotateY(Math.PI).rotateX(.95).translate(0,1.158,-2.363),0,.68,1,1);let f=h[0]==="k"?[.5,1]:[0,.5],m=h[3]==="k"?[.5,1]:[0,.5];d(new vn(.3,.34).rotateX(-Math.PI/2+.13).rotateY(Math.PI).translate(0,.572,1.32),f[0],0,f[1],.64);for(let g of[-1,1])d(new vn(.42,.3).rotateY(g*Math.PI/2).translate(g*.024,1.03,-1.27),m[0],0,m[1],.64);return new Le(u.done(),new dn({map:c,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}))}function db(n,t){let e=document.createElement("canvas");e.width=256,e.height=56;let i=e.getContext("2d");i.font='700 38px "Barlow Condensed",sans-serif';let s=Math.min(240,i.measureText(n).width+30);i.fillStyle="rgba(11,30,74,.88)",i.fillRect(128-s/2,4,s,44),i.fillStyle=Xe[t],i.fillRect(128-s/2,44,s,6),i.textAlign="center",i.textBaseline="middle",i.fillText(n,128,28,226);let r=new Ni(e);r.colorSpace=gn;let a=new co(new ta({map:r,depthWrite:!1,transparent:!0,fog:!1}));return a.renderOrder=20,a}var rl=class{constructor(t,e,i,s,r,a){this.wet=a,this.scene=t,this.tier=i;let o=e.length,l=i==="high",c=i==="low",u=c?new dn({vertexColors:!0}):new vo({vertexColors:!0,roughness:a?.2:.32,metalness:.12,envMap:r,envMapIntensity:a?1.5:.62});this.mat=u,this.items=new Map,this.lampOn=new xn({color:a?new Yt(5,.2,.18):"#ff2a3c"}),this.lampOff=new xn({color:"#5a1a22"});let d=new Ye(.16,.16,.05);e.forEach((S,M)=>{let w=new Ri,b=new Ri,_=new Le(fg(Xe[S.color],S.slot,c),u),y=new Le(d,this.lampOff);y.position.set(0,.34,-2.08),_.castShadow=l,_.receiveShadow=l,b.add(_,y,ub(S,S.id%99+1,c,S.slot)),w.add(b),w.rotation.order="YXZ";let T=db(S.name,S.color);t.add(w,T),this.items.set(S.id,{k:M,root:w,shell:b,lamp:y,tag:T,spin:0,roll:0,pitch:0,u:0,last:[null,null]})}),this.wheels=new Di(hb(c),new dn({vertexColors:!0}),o*4),this.wheels.frustumCulled=!1,this.wheels.castShadow=l,t.add(this.wheels);let h=new $e;for(let S of[-1,1])h.add(new sr(.7,.84,c?16:26).rotateY(S*Math.PI/2).translate(S*.512,0,0),[1,1,1]);this.bands=new Di(h.done(),new dn({vertexColors:!0,side:_n}),o*4),this.bands.frustumCulled=!1,t.add(this.bands),this.C=new Yt,e.forEach(S=>this.tyre(S.id,S.ty??1));let f=document.createElement("canvas");f.width=f.height=64;let m=f.getContext("2d");m.filter="none";let g=m.createRadialGradient(32,32,4,32,32,32);g.addColorStop(0,"rgba(0,0,0,.62)"),g.addColorStop(.6,"rgba(0,0,0,.42)"),g.addColorStop(1,"rgba(0,0,0,0)"),m.fillStyle=g,m.fillRect(0,0,64,64),this.blob=new Di(new vn(2.7,6).rotateX(-Math.PI/2),new xn({map:new Ni(f),transparent:!0,depthWrite:!1,opacity:l?.55:.95,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),o),this.blob.frustumCulled=!1,this.blob.renderOrder=4,t.add(this.blob),this.sn=i==="low"?300:1100,this.si=0,this.sp=new Float32Array(this.sn*12);let x=new Fe;this.sa=new je(this.sp,3).setUsage(As),x.setAttribute("position",this.sa);let p=[];for(let S=0;S<this.sn;S++)p.push(S*4,S*4+1,S*4+2,S*4+1,S*4+3,S*4+2);x.setIndex(p),this.skids=new Le(x,new xn({color:"#17181c",transparent:!0,opacity:.42,depthWrite:!1,side:_n,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.skids.frustumCulled=!1,this.skids.renderOrder=3,t.add(this.skids),this.dn=i==="low"?50:150,this.di=0,this.dp=new Float32Array(this.dn*3).fill(-99),this.dd=new Float32Array(this.dn*4),this.dv=new Float32Array(this.dn*3);let v=new Fe;this.pa=new je(this.dp,3).setUsage(As),this.qa=new je(this.dd,4).setUsage(As),v.setAttribute("position",this.pa),v.setAttribute("data",this.qa),this.uS={value:500},this.dust=new ys(v,new un({transparent:!0,depthWrite:!1,uniforms:{s:this.uS},vertexShader:"attribute vec4 data;varying vec4 v;uniform float s;void main(){v=data;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(220.,s*(1.+(1.-data.a)*2.4)/max(.5,-p.z));}",fragmentShader:`varying vec4 v;void main(){float d=length(gl_PointCoord-.5)*2.;float a=v.a*(1.-smoothstep(.2,1.,d))*.42;if(a<.01)discard;gl_FragColor=vec4(v.rgb,a);
#include <colorspace_fragment>
}`})),this.dust.frustumCulled=!1,this.dust.renderOrder=8,t.add(this.dust),this.cSmoke=me("#eeeae4"),this.cDust=me(s.grass),this.M=new ce,this.W=new ce,this.E=new Xn(0,0,0,"YXZ"),this.Q=new Mn,this.V=new z,this.S=new z}glow(t){if(!this.gl){let i=document.createElement("canvas");i.width=i.height=64;let s=i.getContext("2d"),r=s.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,"rgba(255,200,190,1)"),r.addColorStop(.12,"rgba(255,60,50,.75)"),r.addColorStop(.45,"rgba(255,20,20,.16)"),r.addColorStop(1,"rgba(255,0,0,0)"),s.fillStyle=r,s.fillRect(0,0,64,64);let a=new Fe;this.ga=new je(new Float32Array(t.length*3),3).setUsage(As),a.setAttribute("position",this.ga),this.gl=new ys(a,new _s({map:new Ni(i),size:2,color:new Yt(1.25,1.25,1.25),transparent:!0,depthWrite:!1,blending:ji})),this.gl.frustumCulled=!1,this.gl.renderOrder=10,this.gl.layers.enable(1),this.scene.add(this.gl),this.scene.traverse(o=>{if(o.isMesh&&!o.isSprite&&!(o===this.blob||o===this.skids||o===this.dust)&&this.items.size){let l=o;for(;l&&l!==this.scene;){for(let c of this.items.values())l===c.root&&o.layers.enable(1);l=l.parent}}}),this.wheels.layers.enable(1),this.bands.layers.enable(1)}let e=performance.now()%260<170;t.forEach((i,s)=>{let r=Math.sin(i.yaw),a=Math.cos(i.yaw),o=e||i.flags&ki;this.ga.setXYZ(s,i.x-r*2.22,o?i.y+.36:-99,i.z-a*2.22),this.items.get(i.id).lamp.material=o?this.lampOn:this.lampOff}),this.ga.needsUpdate=!0}tyre(t,e){let i=this.items.get(t)?.k;if(i!==void 0){for(let s=0;s<4;s++)this.bands.setColorAt(i*4+s,this.C.set(rn[e].color));this.bands.instanceColor.needsUpdate=!0}}puff(t,e,i,s,r,a){let o=this.di=(this.di+1)%this.dn;this.dp.set([t,e,i],o*3),this.dv.set([s,.9,r],o*3),this.dd.set([a[0],a[1],a[2],1],o*4)}mark(t,e,i,s,r,a,o){let l=t.last[e],c=t.last[e]=[i-a*.19,s,r-o*.19,i+a*.19,s,r+o*.19];if(!l)return;let u=(l[0]-c[0])**2+(l[2]-c[2])**2;if(u<.5){t.last[e]=l;return}if(u>40)return;let d=this.si=(this.si+1)%this.sn,h=d*12;this.sp.set(l,h),this.sp.set(c,h+6),this.sa.addUpdateRange(h,12),this.sa.needsUpdate=!0}pose(t,e,i,s,r){let a=this.items.get(t);if(!a)return;let o=Math.sin(e.yaw),l=Math.cos(e.yaw),c=(e.speed-a.u)/Math.max(i,.004);a.u=e.speed;let u=Math.min(1,i*8),d=-Math.atan(e.slope*(o*e.cx+l*e.cz));a.pitch+=(Math.max(-.045,Math.min(.045,-c*.0018))-a.pitch)*u,a.roll+=(Math.max(-.05,Math.min(.05,e.r*e.speed*.0012))-a.roll)*u,a.grade=(a.grade??d)+(d-(a.grade??d))*u,a.root.position.set(e.x,e.y,e.z),a.root.rotation.set(a.grade,e.yaw,0),a.shell.rotation.set(a.pitch,0,a.roll),a.shell.position.y=e.flags&kn?Math.random()*.035:0,a.lamp.material=e.flags&ki?this.lampOn:this.lampOff,a.spin+=e.speed*i/.35,a.root.updateMatrix();for(let g=0;g<4;g++){let x=g<2,p=g&1?1:-1,v=x?.335:.36;this.E.set(a.spin%6.2832,x?-e.steer*.32:0,0),this.W.compose(this.V.set(p*(x?.82:.8),v,x?1.62:-1.5),this.Q.setFromEuler(this.E),this.S.set(x?.33:.44,v,v)),this.W.premultiply(a.root.matrix),this.wheels.setMatrixAt(a.k*4+g,this.W),this.bands.setMatrixAt(a.k*4+g,this.W)}this.M.copy(a.root.matrix).multiply(this.W.makeTranslation(0,.035,0)),this.blob.setMatrixAt(a.k,this.M);let h=Math.hypot(s.position.x-e.x,s.position.z-e.z),f=e.flags&(da|es),m=e.flags&kn;if(f&&!m&&h<120){let g=e.flags&es?-1.6:1.5;for(let x=0;x<2;x++){let p=x?.79:-.79;this.mark(a,x,e.x-o*g-l*p,e.y+.025,e.z-l*g+o*p,-l,o)}}else a.last[0]=a.last[1]=null;if((f||m)&&!(this.wet&&!m)&&Math.abs(e.speed)>9&&h<70&&Math.random()<i*(this.tier==="low"?14:34)){let g=Math.random()<.5?.8:-.8;this.puff(e.x-o*1.7-l*g,e.y+.3,e.z-l*1.7+o*g,e.vx*.25,e.vz*.25,m?this.cDust:this.cSmoke)}if(a.tag.visible=!r&&h<130&&h>5,a.tag.visible){let g=Math.max(2.6,h*.115);a.tag.position.set(e.x,e.y+1.7+g*.14,e.z),a.tag.scale.set(g,g*.22,1),a.tag.material.opacity=Math.min(1,(130-h)/40)}}end(t,e){this.uS.value=e,this.bands.instanceMatrix.needsUpdate=this.wheels.instanceMatrix.needsUpdate=this.blob.instanceMatrix.needsUpdate=!0;for(let i=0;i<this.dn;i++)this.dd[i*4+3]<=0||(this.dd[i*4+3]=Math.max(0,this.dd[i*4+3]-t*1.5),this.dp[i*3]+=this.dv[i*3]*t,this.dp[i*3+1]+=this.dv[i*3+1]*t,this.dp[i*3+2]+=this.dv[i*3+2]*t);this.pa.needsUpdate=this.qa.needsUpdate=!0}ghost(t){if(!this.gh){let e=new Le(fg("#ffffff",4,!0),new xn({color:"#9fd0ff",transparent:!0,opacity:.34,depthWrite:!1}));e.renderOrder=9,this.scene.add(e),this.gh=e}this.gh.visible=!!t,t&&(this.gh.position.set(t.x,t.y,t.z),this.gh.rotation.y=t.yaw)}hide(t,e){let i=this.items.get(t);i&&(i.root.visible=!e)}};var an={steer:0,throttle:0,brake:0,touch:matchMedia("(pointer: coarse)").matches},Ns=new Set,al=0,Bf=!1,kf=!1,zf=!1,Ff=0,oi=new Set,Of={ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",ArrowUp:"g",KeyW:"g",ArrowDown:"b",KeyS:"b",Space:"b",ShiftLeft:"x",ShiftRight:"x"};addEventListener("keydown",n=>{n.target.matches?.("input")||(Of[n.code]&&(Ns.add(Of[n.code]),document.body.dataset.screen==="race"&&n.preventDefault()),n.repeat||oi.add(n.code))});addEventListener("keyup",n=>Ns.delete(Of[n.code]));addEventListener("blur",()=>{Ns.clear(),Bf=kf=zf=!1,al=0});function mg(n,t,e,i,s){let r=null,a=0,o=()=>Math.min(78,Math.max(48,innerWidth*.085)),l=t.parentElement,c=h=>{let f=o(),m=h-a;m>f&&(a=h-f,m=f),m<-f&&(a=h+f,m=-f);let g=m/f;al=Math.sign(g)*Math.max(0,(Math.abs(g)-.06)/.94)**1.25,t.style.transform=`translateX(${m}px)`};n.addEventListener("pointerdown",h=>{if(r===null){r=h.pointerId;try{n.setPointerCapture(r)}catch{}a=h.clientX,l.style.left=a+"px",l.style.top=h.clientY+"px",l.classList.add("on"),c(h.clientX),h.preventDefault()}}),n.addEventListener("pointermove",h=>{h.pointerId===r&&c(h.clientX)});let u=h=>{h.pointerId===r&&(r=null,al=0,t.style.transform="",l.classList.remove("on"))};for(let h of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(h,u);let d=(h,f)=>{let m=new Set,g=x=>{m.delete(x.pointerId),f(m.size>0),h.classList.toggle("on",m.size>0)};h.addEventListener("pointerdown",x=>{x.preventDefault(),m.add(x.pointerId);try{h.setPointerCapture(x.pointerId)}catch{}f(!0),h.classList.add("on")});for(let x of["pointerup","pointercancel","lostpointercapture"])h.addEventListener(x,g)};d(e,h=>Bf=h),d(i,h=>kf=h),d(s,h=>zf=h)}function gg(n){let t=(Ns.has("r")?1:0)-(Ns.has("l")?1:0),e=Ns.has("g")?1:0,i=Ns.has("b")?1:0;al&&(t=al),Bf&&(e=1),kf&&(i=1);let s=Ns.has("x")||zf,r=navigator.getGamepads?.()||[];for(let a of r){if(!a?.connected)continue;let o=a.axes[0]||0;Math.abs(o)>.12&&(t=Math.sign(o)*((Math.abs(o)-.12)/.88)**1.4),e=Math.max(e,a.buttons[7]?.value||0,a.buttons[0]?.pressed?1:0),i=Math.max(i,a.buttons[6]?.value||0,a.buttons[2]?.pressed?1:0),a.buttons[5]?.pressed&&(s=!0);let l=(a.buttons[3]?.pressed?1:0)|(a.buttons[12]?.pressed?2:0);l&~Ff&1&&oi.add("KeyB"),l&~Ff&2&&oi.add("KeyT"),Ff=l}return n&&!i&&(e=1),an.steer=t,an.throttle=e,an.brake=i,an.boost=s,an}var jf={};Rp(jf,{call:()=>on,enable:()=>qf,expert:()=>_u,hush:()=>cl,info:()=>pb,learn:()=>Zf,prime:()=>Kf,setup:()=>Xf,silence:()=>yu,spoken:()=>$f});var fu={start:["{n} gets a brilliant start!"],leader:["{n} takes the lead!","And it is {n} who leads the race!"],pass:["{n} goes through!","{n}, down the inside, and makes it stick!","Brilliant move from {n}!"],dive:["{n} dives down the inside!","Late on the brakes, {n}!"],lost:["{n} loses a place."],off:["{n} goes off the line!","{n} is off the road!"],lock:["{n} locks the front wheels!"],spin:["{n} is in trouble!"],contact:["Contact! {n} is involved!"],pit:["{n} is into the pits.","In comes {n} for new tyres."],out:["{n} is back out on fresh tyres."],worn:["The tyres are gone for {n}."],penalty:["{n} gets a five second penalty."],limits:["{n} is on a warning for track limits."],fastest:["Fastest lap of the race, {n}!"],last:["Last lap for {n}."],win:["{n} wins the race!","{n} takes the chequered flag!"],podium:["{n} is on the podium!"],practice:["{n} is out on track."]},Hf={hello:["Welcome to Chalk G P. The grid is set.","Engines are running. We are nearly ready."],go:["It's lights out, and away we go!","Go, go, go! And we are racing!"],side:["Side by side into the corner!","They are wheel to wheel!","They are nose to tail!"],wow:["What a move!","Oh, that is sensational!"],final:["This is the final lap!","One lap to go!"],flag:["And there is the chequered flag!"],contact:["Contact! There is contact!"],green:["The pit lane is open. Practice is under way."]},pu={start:["Watch the run down to turn one. Everybody wants the same piece of road.","Cold tyres here. Be careful with that first corner."],pass:["Braked later, hit the apex, job done. Textbook.","That was set up two corners ago. Lovely to watch.","You leave the door open, somebody walks through it."],dive:["That was late. Very late. But it is a move.","That came from a long way back. Brave."],off:["Too much speed on the way in. Simply ran out of road.","Once you are on the dirt, there is no grip at all."],lock:["Lock the fronts and you go straight on. You have to come off the brake."],contact:["The stewards will want to look at that.","Not enough room for two cars there."],penalty:["Five seconds. That could cost two or three places.","I think that is fair. The other car had nowhere to go."],limits:["The white line is the white line. Everyone gets the same rule."],pit:["Fresh rubber now. Watch how much quicker that car is through the corners.","You lose the time now, and you get it back later. That is the gamble."],worn:["Look at the car sliding. Those tyres are finished.","Time to stop. The grip has fallen off a cliff."],close:["The gap is under a second. That is striking distance.","In the tow now. This is the moment."],final:["Everything you have left, you use it now."],win:["Controlled from start to finish. Well driven.","That is how you win a race. No mistakes when it mattered."],quiet:["The leaders are managing their tyres. The race is won in the last few laps.","It is all about the exits here. Get on the power early.","Smooth hands, clean lines. That is where the lap time is.","Look how much downforce these cars have in the fast corners.","Save the battery for the straight. That is where you want it."],practice:["No pressure here. Find your braking points, then build up.","Try a different tyre. Learn what each one does."]};var xg=1.05;var fb=24e3,Ca=new Map,mu={},xu=null,vg=null,Gf=null,Us=null,ol=new Set,ll=!0,vu=()=>{},gr=()=>{},yi=null,Ra=null,Wf=0,xr="off",Xf=n=>{vu=n.caption,gr=n.status},qf=n=>{ll=n,n||cl()},pb=()=>({state:xr,live:Ca.size,stock:!!xu,asked:ol.size});async function Yf(){return Gf||(Gf=(async()=>{try{let[n,t]=await Promise.all([fetch("voice.json"),fetch("voice.bin")]);vg=await t.arrayBuffer(),xu=await n.json()}catch{Gf=null}})())}var _g=()=>new Promise((n,t)=>{try{let e=indexedDB.open("chalk-voice",1);e.onupgradeneeded=()=>e.result.createObjectStore("c"),e.onsuccess=()=>n(e.result),e.onerror=t}catch(e){t(e)}}),mb=async(n,t)=>{try{(await _g()).transaction("c","readwrite").objectStore("c").put(t,n)}catch{}},gb=async n=>{try{let t=(await _g()).transaction("c").objectStore("c");return Promise.all(n.map(e=>new Promise(i=>{let s=t.get(e);s.onsuccess=()=>i(s.result),s.onerror=()=>i()})))}catch{return[]}},xb=["pass","leader","win","off","start","pit","lost","penalty","last","fastest","lock","contact","podium","out","dive","limits","worn","practice","spin"],$f=n=>String(n||"").replace(/[^\p{L}\p{N} '.-]/gu," ").replace(/\s+/g," ").trim();async function Zf(n){if(!ll)return;Yf();let t=[];for(let e of n.map($f).filter(Boolean)){if(ol.has(e))continue;ol.add(e);let i=[];for(let r=0;r<3;r++)for(let a of xb)fu[a][r]&&i.push({id:`N.${a}.${r}.${e}`,text:fu[a][r].replaceAll("{n}",e)});let s=await gb(i.map(r=>r.id));i.forEach((r,a)=>s[a]?Ca.set(r.id,s[a]):t.push(r))}if(!t.length){ol.size&&gr(xr="ready");return}if(!Us){try{Us=new Worker("tts.js",{type:"module"})}catch{return gr(xr="fail")}Us.onmessage=e=>{let i=e.data;i.t==="clip"?(Ca.set(i.id,i.x),mb(i.id,i.x)):i.t==="load"?i.label==="model"&&gr(xr="load",i.p):i.t==="ready"?gr(xr="ready"):(gr(xr="fail"),Us.terminate(),Us=null,ol.clear())},Us.onerror=()=>{gr(xr="fail"),Us=null}}Us.postMessage({jobs:t})}var Jf=(n,t)=>{let e=n[t]?.length;if(!e)return-1;let i=Math.random()*e|0;return e>1&&i===mu[t]&&(i=(i+1)%e),mu[t]=i,i};async function vb(n){if(Ca.has(n))return Tf(Ca.get(n),fb);await Yf();let t=xu?.[n];return t?su(vg.slice(t[0],t[0]+t[1])):null}function _b(n,t){if(t){let i=$f(t),s=(fu[n]||[]).map((r,a)=>[`N.${n}.${a}.${i}`,r.replaceAll("{n}",i)]).filter(([r])=>Ca.has(r)||xu?.[r]);if(s.length){let r=Math.random()*s.length|0;return s.length>1&&s[r][0]===mu.n&&(r=(r+1)%s.length),mu.n=s[r][0],s[r]}if(n={pass:"wow",leader:"wow",win:"flag",last:"final",contact:"contact"}[n],!n)return null}let e=Jf(Hf,n);return e<0?null:[`L.${n}.${e}`,Hf[n][e]]}function on(n,{name:t="",level:e=2,then:i="",chance:s=.5}={}){if(!ll||!iu())return;let r={what:n,name:t,level:e,then:i&&Math.random()<s?i:"",at:performance.now()};if(yi)if(e>yi.level+1)cl();else{(!Ra||e>=Ra.level)&&(Ra=r);return}gu(r)}async function gu(n){yi=n;let t=n.pundit?[`P.${n.pundit}`,pu[n.pundit.split(".")[0]][+n.pundit.split(".")[1]]]:_b(n.what,n.name),e=t&&await vb(t[0]).catch(()=>null);if(yi===n){if(!e)return Vf(n);vu(t[1],!!n.pundit),n.stop=Af(e,xg*(n.pundit?.98:1),()=>Vf(n)),n.end=setTimeout(()=>Vf(n),e.duration*1e3+1500)}}function Vf(n){if(yi!==n)return;clearTimeout(n.end),yi=null,Wf=performance.now(),vu("");let t=Ra;if(Ra=null,t&&performance.now()-t.at<2600)return void gu(t);if(n.then){let e=Jf(pu,n.then);e>=0&&setTimeout(()=>{yi||gu({pundit:`${n.then}.${e}`,level:1})},220)}}function _u(n){if(ll&&iu()&&!yi){let t=Jf(pu,n);t>=0&&gu({pundit:`${n}.${t}`,level:1})}}var yu=()=>yi?0:performance.now()-Wf;function cl(){let n=yi;yi=Ra=null,n&&(clearTimeout(n.end),n.stop?.(),vu(""))}var Kf=()=>{Wf=performance.now(),ll&&Yf()};var yb="http://www.w3.org/2000/svg",nn=(n,t,e,i)=>{let s=document.createElementNS(yb,n);for(let r in t)s.setAttribute(r,t[r]);return i!==void 0&&(s.textContent=i),e?.append(s),s};var hl=(n,t)=>[130+n*Math.cos(t*Math.PI/180),130+n*Math.sin(t*Math.PI/180)],Qf=(n,t,e)=>{let[i,s]=hl(n,t),[r,a]=hl(n,e);return`M${i.toFixed(2)} ${s.toFixed(2)}A${n} ${n} 0 ${Math.abs(e-t)>180?1:0} ${e>t?1:0} ${r.toFixed(2)} ${a.toFixed(2)}`},Mu=class{constructor(t){let e=this.v=nn("svg",{viewBox:"0 0 260 226","aria-hidden":"true"});t.append(e),this.m={};let i=(s,r,a,o,l)=>(nn("path",{d:Qf(s,r,a),class:"trk","stroke-width":o},e),nn("path",{d:Qf(s,r,a),class:l,"stroke-width":o,pathLength:100,"stroke-dasharray":"0 200"},e));nn("circle",{cx:130,cy:130,r:126,class:"face"},e),this.speed=i(103,144,396,9,"spd");for(let s=0;s<=340;s+=20){let r=144+s/340*252,a=s%100===0,[o,l]=hl(97,r),[c,u]=hl(a?88:93,r);if(nn("line",{x1:o,y1:l,x2:c,y2:u,class:a?"tk b":"tk"},e),a){let[d,h]=hl(77,r);nn("text",{x:d,y:h+5,class:"num"},e,s)}}this.leds=Array.from({length:15},(s,r)=>nn("path",{d:Qf(119,198+r*9.7,198+r*9.7+7.4),class:"led "+(r<5?"g":r<10?"r":"b"),"stroke-width":8},e)),this.gas=i(64,158,262,7,"gas"),this.brk=i(64,382,278,7,"brk"),this.gear=nn("text",{x:130,y:128,class:"gear"},e,"N"),this.kmh=nn("text",{x:130,y:171,class:"kmh"},e,"0"),nn("text",{x:130,y:187,class:"unit"},e,"km/h"),nn("rect",{x:82,y:203,width:96,height:11,rx:2,class:"cell"},e),this.ers=nn("rect",{x:84,y:205,width:92,height:7,class:"ers"},e),this.et=nn("text",{x:130,y:224,class:"unit"},e,"")}set(t,e,i){this.m[t]!==e&&(this.m[t]=e,i(e))}draw({u:t,rpm:e,gear:i,gas:s,brk:r,ers:a,boost:o,flash:l}){let c=(d,h,f)=>this.set(h,Math.round(Math.max(0,Math.min(1,f))*250),m=>d.setAttribute("stroke-dasharray",`${m/2.5} 200`)),u=Math.abs(t)*3.6;c(this.speed,"s",u/340),c(this.gas,"g",s),c(this.brk,"b",r),this.set("n",Math.round(e*15),d=>this.leds.forEach((h,f)=>h.classList.toggle("on",f<d))),this.set("fl",l,d=>this.v.classList.toggle("shift",d)),this.set("k",Math.round(u),d=>this.kmh.textContent=d),this.set("ge",i,d=>this.gear.textContent=d),this.set("e",Math.round(a*92),d=>this.ers.setAttribute("width",d)),this.set("bo",!!o,d=>this.v.classList.toggle("boost",d))}},Mb=n=>n<80?"#5aa9ff":n<112?"#3ddc84":n<124?"#ffb020":"#ff3b4e",bb=n=>n<.5?"#3ddc84":n<.78?"#ffd21f":"#ff3b4e",bu=class{constructor(t){let e=this.v=nn("svg",{viewBox:"0 0 96 112",role:"img","aria-label":"Tyre condition"});t.append(e),nn("path",{d:"M48 8l6 16v24l8 10v26l-8 12H42l-8-12V58l8-10V24z",class:"chassis"},e),this.t=[[4,10],[66,10],[4,66],[66,66]].map(([i,s])=>(nn("rect",{x:i,y:s,width:26,height:36,rx:5,class:"tb"},e),{x:i,y:s,fill:nn("rect",{x:i+2,y:s+2,width:22,height:32,rx:3},e),rim:nn("rect",{x:i+.5,y:s+.5,width:25,height:35,rx:5,class:"rim"},e),n:nn("text",{x:i+13,y:s+23.5},e,"")})),this.ring=nn("circle",{cx:48,cy:57,r:12,class:"ring"},e),this.k=nn("text",{x:48,y:62.5,class:"kind"},e,""),this.key=""}draw(t,e,i){let s=t.map(r=>Math.round(r*100)).join()+(e/3|0)+i.k;s!==this.key&&(this.key=s,this.ring.setAttribute("stroke",i.color),this.k.textContent=i.k,t.forEach((r,a)=>{let o=this.t[a],l=Math.max(0,Math.min(1,1-r));o.fill.setAttribute("height",32*l),o.fill.setAttribute("y",o.y+2+32*(1-l)),o.fill.setAttribute("fill",bb(r)),o.rim.setAttribute("stroke",Mb(e)),o.n.textContent=Math.round(l*100)}))}};var Sb="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",tp=(n,t,e=!1)=>new un({vertexShader:Sb,fragmentShader:n,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:e}),Su=class{constructor(t,e){this.R=t,this.blur=e;let i=Dn;this.rt=new hn(4,4,{type:i,samples:4,depthTexture:new mi(4,4,$n)}),this.lv=[0,1,2,3,4].map(()=>new hn(4,4,{type:i,depthBuffer:!1})),this.up=[0,1,2,3].map(()=>new hn(4,4,{type:i,depthBuffer:!1})),this.cam=new rr(-1,1,1,-1,0,1),this.q=new Le(new vn(2,2)),this.q.frustumCulled=!1,this.s=new Ji,this.s.add(this.q);let s=r=>({value:r});this.mDown=tp("uniform sampler2D t;uniform vec2 p;uniform float k;varying vec2 v;void main(){vec3 c=texture2D(t,v).rgb*4.;c+=texture2D(t,v+p).rgb+texture2D(t,v-p).rgb+texture2D(t,v+vec2(p.x,-p.y)).rgb+texture2D(t,v+vec2(-p.x,p.y)).rgb;c/=8.;if(k>0.){float l=max(c.r,max(c.g,c.b));c*=clamp((l-k)/max(l,.001),0.,1.);c=min(c,vec3(14.));}gl_FragColor=vec4(c,1.);}",{t:s(null),p:s(new $t),k:s(0)}),this.mUp=tp("uniform sampler2D t,o;uniform vec2 p;varying vec2 v;void main(){vec3 c=texture2D(t,v+vec2(p.x*2.,0.)).rgb+texture2D(t,v-vec2(p.x*2.,0.)).rgb+texture2D(t,v+vec2(0.,p.y*2.)).rgb+texture2D(t,v-vec2(0.,p.y*2.)).rgb+2.*(texture2D(t,v+p).rgb+texture2D(t,v-p).rgb+texture2D(t,v+vec2(p.x,-p.y)).rgb+texture2D(t,v+vec2(-p.x,p.y)).rgb);gl_FragColor=vec4(c/12.*.85+texture2D(o,v).rgb,1.);}",{t:s(null),o:s(null),p:s(new $t)}),this.mOut=tp(`uniform sampler2D t,b,d;uniform mat4 inv,prev;uniform vec4 cars[6];uniform vec3 mv[6];uniform float amt,glow,seed,vig,grain;varying vec2 v;
      float h(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233))+seed)*43758.5453);}
      void main(){vec3 c=texture2D(t,v).rgb;
        if(amt>0.){float z=texture2D(d,v).r;vec4 w=inv*vec4(vec3(v,z)*2.-1.,1.);w/=w.w;vec3 o=w.xyz;for(int i=0;i<6;i++){vec3 q=w.xyz-cars[i].xyz;if(dot(q.xz,q.xz)<cars[i].w&&q.y>.04&&q.y<1.6){o-=mv[i];break;}}
          vec4 p=prev*vec4(o,1.);vec2 m=(v-(p.xy/p.w*.5+.5))*amt;if(p.w<=0.)m=vec2(0.);float l=length(m);m*=min(1.,.045/max(l,1e-5));if(l>.0012){float j=h(v)-.5;for(int i=1;i<9;i++)c+=texture2D(t,v+m*((float(i)+j)/8.-.5)).rgb;c/=9.;}}
        c+=texture2D(b,v).rgb*glow;vec2 e=v-.5;c*=1.-vig*dot(e,e);c*=1.+(h(v+.37)-.5)*grain;gl_FragColor=vec4(max(c,0.),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,{t:s(null),b:s(null),d:s(null),inv:s(new ce),prev:s(new ce),cars:s([0,1,2,3,4,5].map(()=>new Be(0,-999,0,0))),mv:s([0,1,2,3,4,5].map(()=>new z)),amt:s(0),glow:s(.3),seed:s(0),vig:s(.5),grain:s(.05)},!0),this.vp=new ce,this.sz=new $t,this.last=new z(1e9,0,0)}size(){this.R.getDrawingBufferSize(this.sz);let{x:t,y:e}=this.sz;t===this.w&&e===this.h||(this.w=t,this.h=e,this.rt.setSize(t,e),this.lv.forEach((i,s)=>i.setSize(Math.max(2,t>>s+1),Math.max(2,e>>s+1))),this.up.forEach((i,s)=>i.setSize(Math.max(2,t>>s+1),Math.max(2,e>>s+1))))}pass(t,e){this.q.material=t,this.R.setRenderTarget(e),this.R.render(this.s,this.cam)}render(t,e,i,s,r){this.size();let a=this.R;a.setRenderTarget(this.rt),a.render(t,e);let o=this.rt.texture,l=this.w,c=this.h,u=this.mDown.uniforms,d=this.mUp.uniforms,h=this.mOut.uniforms,f=a.shadowMap.autoUpdate;a.shadowMap.autoUpdate=!1,this.lv.forEach((p,v)=>{u.t.value=o,u.p.value.set(1/l,1/c),u.k.value=v?0:s.over,this.pass(this.mDown,p),o=p.texture,l=p.width,c=p.height});for(let p=3;p>=0;p--){d.t.value=o,d.o.value=this.lv[p].texture;let v=p===3?this.lv[4]:this.up[p+1];d.p.value.set(.5/v.width,.5/v.height),this.pass(this.mUp,this.up[p]),o=this.up[p].texture}let m=this.next||(this.next=new ce);m.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);let g=this.last.distanceToSquared(e.position)>64;this.last.copy(e.position),h.t.value=this.rt.texture,h.b.value=o,h.d.value=this.rt.depthTexture,h.glow.value=s.glow,h.vig.value=s.vig,h.grain.value=s.grain,h.seed.value=performance.now()%1e3/100,h.inv.value.copy(m).invert(),h.prev.value.copy(this.vp),h.amt.value=this.blur&&!g&&i>0?Math.min(2.2,s.blur*.0167/i):0;let x=r.map(p=>[(p.x-e.position.x)**2+(p.z-e.position.z)**2,p]).sort((p,v)=>p[0]-v[0]);for(let p=0;p<6;p++){let v=x[p]?.[1];v?(h.cars.value[p].set(v.x,v.y,v.z,8.5),h.mv.value[p].set(v.vx*i,0,v.vz*i)):h.cars.value[p].set(0,-999,0,0)}this.vp.copy(m),this.pass(this.mOut,null),a.shadowMap.autoUpdate=f}dispose(){this.rt.depthTexture.dispose(),this.rt.dispose();for(let t of[...this.lv,...this.up])t.dispose();for(let t of[this.mDown,this.mUp,this.mOut])t.dispose();this.q.geometry.dispose()}};var Ft=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e!==void 0&&(i.textContent=e),i},L=n=>document.getElementById(n),Ze=document.body,dl=n=>new Promise(t=>setTimeout(t,n)),Zt={get(n,t){try{let e=localStorage.getItem("chalk."+n);return e===null?t:JSON.parse(e)}catch{return t}},set(n,t){try{localStorage.setItem("chalk."+n,JSON.stringify(t))}catch{}},del(n){try{localStorage.removeItem("chalk."+n)}catch{}}},Tu=an.touch;Ze.classList.toggle("touch",Tu);addEventListener("touchstart",()=>{Ze.classList.contains("touch")||(an.touch=!0,Ze.classList.add("touch"))},{once:!0,passive:!0});var pe={aid:Zt.get("aid",Zt.get("abs",!0)?"full":"some"),com:Zt.get("com",!0),nam:Zt.get("nam",!Tu),tyre:Zt.get("tyre",1),gas:Zt.get("gas",Tu),snd:Zt.get("snd",!0),mus:Zt.get("mus",!0),gfx:Zt.get("gfx","auto"),man:Zt.get("man",!1),line:Zt.get("line",!0),ghost:Zt.get("ghost",!0)},pl=Zt.get("token","");pl||(pl=Array.from({length:4},()=>Math.random().toString(36).slice(2,10)).join(""),Zt.set("token",pl));new URLSearchParams(location.search).has("guest")&&(pl+=Math.random().toString(36).slice(2));var Gi=n=>{Ze.dataset.screen=n,n!=="race"&&as("menu")};function Nn(n){return n=Math.max(0,Math.round(n)),`${Math.floor(n/6e4)}:${(n%6e4/1e3).toFixed(3).padStart(6,"0")}`}var yg,Sr=n=>{L("toast").textContent=n,L("toast").classList.add("on"),clearTimeout(yg),yg=setTimeout(()=>L("toast").classList.remove("on"),2600)},Mg=cg(new URLSearchParams(location.search).get("c")||"");addEventListener("click",n=>{n.target.closest?.("button")&&If()});document.addEventListener("gesturestart",n=>n.preventDefault());document.addEventListener("contextmenu",n=>{n.target.tagName!=="INPUT"&&n.preventDefault()});document.addEventListener("dblclick",n=>n.preventDefault());location.hostname==="127.0.0.1"&&/[?&]host/.test(location.search)&&(window.__host=new Worker("host.js"+location.search));var ul=0,we=0,wr=!1,Qn="",wb={},jn=null,Rn=null,hs=new Map,xt=null,zs=new Jo(n=>le===zs&&Ug(n)),Un=new tu(n=>le===Un&&Ug(n)),le=zs,Fn="menu",He=()=>le===zs,fp=()=>Zt.get("name","")||"You";lu(pe.mus);nu(!pe.snd);Zt.get("guest","")||Zt.set("guest",`Player ${10+Math.random()*89|0}`);var Dg={full:{brake:!0,steer:!0,tc:!0,abs:!0},some:{tc:!0,abs:!0},none:{tc:!1,abs:!1}},Eb=()=>({name:Zt.get("name","")||Zt.get("guest","Player"),ty:pe.tyre,color:Zt.get("color",null)});function Ng(n=""){Fn="friends",zs.end(),ks(!0),le=Un,Qn="",Rn=null,jn=null,Gi("hall"),L("name").value=Zt.get("name","")||Zt.get("guest",""),L("people2").textContent="",L("rooms").textContent="",L("roomsbox").hidden=!0,L("alone").textContent="",L("joinmsg").textContent="Connecting\u2026",L("link").textContent="",_l(),wr=!0;let t=n;Un.connect(()=>{let e=t;return{...Eb(),token:pl,visible:Zt.get("vis",!0),room:Qn||e,resume:Qn,race:xt?.m.id||0}}),bp()}function vl(){Un.stop=!0,wr=!1;let n=Un.ws;Un.ws=null,clearTimeout(Un.swapT);try{n?.close()}catch{}Qn="",Rn=null;for(let t of Mr.values())t.remove();Mr.clear()}addEventListener("pointerdown",()=>ss(),!0);addEventListener("pointerup",()=>setTimeout(Fa,1500),{once:!0});addEventListener("keydown",()=>ss(),{once:!0});function Ug(n){switch(n.t){case"hi":case"resumed":ul=n.t==="resumed"?0:ul;break;case"hall":jn=n,Ab();break;case"hallway":if(n.miss&&ul++<5){le.retry();break}ul=0,Qn="",we=0,Rn=null,xt&&!xt.show&&ks(!0),np(),Gi("hall"),L("joinmsg").textContent=n.msg||"",bp();break;case"challenged":Rb(n);break;case"unask":Mr.get(n.id)?.remove(),Mr.delete(n.id);break;case"welcome":ul=0,(Qn!==n.room.code||He())&&(np(),xt&&!xt.show&&ks(!0)),Qn=n.room.code,wb=n.room,we=n.id,setTimeout(()=>le.send({t:"tyre",ty:pe.tyre}),0),hs.clear(),He()||(Gi("lobby"),L("joinmsg").textContent="");break;case"down":Ze.dataset.screen==="hall"?L("joinmsg").textContent="Cannot reach the game server. Trying again. Solo modes still work.":Sr("Lost the host. Reconnecting\u2026");break;case"replaced":Tb("You joined from another tab, so this one stopped.");break;case"toast":Sr(n.msg);break;case"track":{let t=hs.get(n.id);hs.set(n.id,n),t&&us.has(n.id)&&(us.get(n.id).remove(),us.delete(n.id),Rn&&Da());break}case"sec":xt&&Bb(n);break;case"cut":xt&&(li("Track limits, lap deleted",2400,"bad"),xt.cut=!0);break;case"pen":xt&&Ib(n);break;case"warn":if(xt){let t=xt.byId.get(n.id);n.id===we&&li("Final warning: track limits",2600,"bad"),cs(n.id)&&on("limits",{name:t?.name,level:2,then:"limits"})}break;case"hit":if(xt&&!xt.done){let t=cs(n.a)||cs(n.b);n.v>8&&t&&on("contact",{name:xt.byId.get(n.a===we||n.b!==we&&cs(n.a)?n.a:n.b)?.name,level:3,then:"contact"})}break;case"pitin":if(xt){let t=xt.byId.get(n.id);cs(n.id)&&on("pit",{name:t?.name,level:2,then:"pit",chance:.4}),n.id!==we&&Vg(`${t?.name} in the pits`)}break;case"pitout":if(xt){let t=xt.byId.get(n.id);t&&(t.ty=n.ty,xt.f.tyre(n.id,n.ty)),n.id===we&&(on("out",{name:t?.name,level:1}),n.served&&li(`${n.served} second penalty served`,2200))}break;case"record":if(xt){if(He()&&xt.lastTrace?.length>60){let t=hs.get(n.id);Zt.set("rec."+n.id,{name:fp(),ms:n.ms,color:7,ghost:xt.lastTrace})}xt.beat=n.ms,xt.lastTrace?.length>60&&le.send({t:"ghost",id:n.id,ms:n.ms,d:xt.lastTrace})}break;case"lobby":Rn=n,Da();break;case"race":Fb(n);break;case"go":xt&&(xt.goAt=n.at);break;case"snap":xt&&Zg(n.v);break;case"control":xt?.mine&&(Object.assign(xt.mine,{x:n.x,z:n.z,yaw:n.yaw,vx:n.vx,vz:n.vz,i:n.i,prog:n.prog,pi:n.pi,r:0,steer:0,ers:n.ers??.5,pen:n.pen||0,pit:0,box:!1}),n.ty!==xt.mine.ty&&ns(xt.mine,n.ty),xt.mine.w=n.w||0,xt.mine.wt=xt.mine.wt.map(()=>xt.mine.w),xt.auto=!1,zi(xt.t,xt.mine));break;case"ord":xt&&(xt.ord=n.o,Pb(xt));break;case"lap":xt&&Ob(n);break;case"closing":xt&&(xt.closeAt=n.at);break;case"results":xt&&ex(n);break;case"tolobby":ks();break}}function Tb(n){vl(),Gs(),Sr(n)}function np(){for(let n of us.values())n.remove();us.clear(),Hs=""}var Mr=new Map;function Ab(){L("joinmsg").textContent="",L("link").textContent=`Connected${Un.rtt?`, ${Math.round(Un.rtt)} ms`:""}.${Un.slow?" This network blocks live connections, so the game is using a slower route.":""}`,(!document.querySelector("#hall .colors [aria-checked=true]")||Zt.get("color",null)===null)&&_l();let n=jn.people.filter(r=>r.id!==jn.me),t=jn.people.find(r=>r.id===jn.me),e=L("people2");e.textContent="",L("near").textContent=n.filter(r=>r.room!==Qn).length||"",L("alone").textContent=jn.visible?n.length?"Tap a player to challenge them.":"Nobody else is here yet. Anyone on the same Wi-Fi who opens Play friends shows up. On different networks? Host a game and give them the code.":"You are hidden, so nobody can see or challenge you. Change it in More settings.";let i=(r,a)=>{let o=Ft("li",a?"own":r.state);if(o.style.setProperty("--c",Xe[r.color??7]||Xe[7]),o.append(Ta(),Ft("b","",r.name),Ft("em","",a?jn.visible?"You":"You, hidden":r.state==="free"?"Free to race":r.state==="room"?"In a room":"Racing now")),!a){let l=Ft("button",r.state==="free"?"go":"","Challenge");l.disabled=r.state==="racing"||!jn.visible,l.onclick=()=>{ss(),l.disabled=!0,le.send({t:"challenge",id:r.id})},o.append(l)}e.append(o)};for(let r of n.sort((a,o)=>(a.state==="racing")-(o.state==="racing")||a.name.localeCompare(o.name)))i(r);let s=L("rooms");s.textContent="",L("roomsbox").hidden=!jn.rooms.length;for(let r of jn.rooms){let a=Ft("li"),o=Ft("button","",r.full?"Full":r.phase==="lobby"?"Join":"Watch");o.disabled=r.full,o.onclick=()=>{ss(),le.send({t:"enter",code:r.code})},a.append(Ft("span","",r.name),Ft("em","",`${r.n} of ${10}${r.phase==="lobby"?"":", racing"}${r.near?", nearby":""}`),o),s.append(a)}}function Rb(n){Mr.get(n.id)?.remove();let t=Ft("div","ask"),e=Ft("button","go","Race"),i=Ft("button","","Not now");t.style.setProperty("--c",Xe[n.color??7]||Xe[7]),t.append(Ft("b","",`${n.name} challenges you`)),n.room&&t.append(Ft("small","",n.room));let s=a=>{ss(),le.send({t:"answer",id:n.id,yes:a}),t.remove(),Mr.delete(n.id)};e.onclick=()=>s(!0),i.onclick=()=>s(!1);let r=Ft("div","acts");r.append(e,i),t.append(r),L("asks").append(t),Mr.set(n.id,t),rs(660,.15,.2,"triangle"),setTimeout(()=>rs(880,.2,.2,"triangle"),140),hp(12)}L("openroom").onclick=()=>{ss(),le.send({t:"open"})};L("tohall").onclick=()=>le.send({t:"exit"});L("hallback").onclick=()=>{vl(),Gs()};L("name").onchange=()=>{let n=L("name").value.trim();n&&(Zt.set("name",n),L("name0").value=n,Fa(),wr&&Un.send({t:"me",name:n}))};L("codeform").onsubmit=n=>{n.preventDefault();let t=L("code").value.trim();t.length===4&&le.send({t:"enter",code:t}),L("code").blur()};L("o-vis").checked=Zt.get("vis",!0);L("o-vis").onchange=n=>{Zt.set("vis",n.target.checked),le.send({t:"visible",on:n.target.checked})};var vr=()=>Rn?.leader===we,pp=()=>Rn?.players.find(n=>n.id===we),ip={day:"Noon",sunset:"Golden hour",overcast:"Overcast",dusk:"Dusk",rain:"Night rain"},sp={easy:"Easy",quick:"Normal",fierce:"Hard"},rp={laps:["Laps",Oh,n=>n],grid:["Cars",Bh,n=>n||"No bots"],pace:["Difficulty",Object.keys(sp),n=>sp[n]],time:["Time of day",Object.keys(ip),n=>ip[n]],wear:["Tyre wear",["off","normal","fast"],n=>({off:"Off",normal:"Normal",fast:"Fast"})[n]],pens:["Penalties",[!0,!1],n=>n?"On":"Off"],kind:["Session",["race","practice"],n=>n==="race"?"Race":"Practice"]};for(let n in rp){let[t,e,i]=rp[n],s=Ft("div","seg");s.setAttribute("role","radiogroup"),s.setAttribute("aria-label",t),s.id="r-"+n;for(let r of e){let a=Ft("button","",i(r));a.dataset.v=r,a.onclick=()=>le.send({t:"set",[n]:r}),s.append(a)}{let r=Ft("p","lab",t);r.dataset.k=s.dataset.k=n,L("rules").append(r,s)}}{let n=Ft("div","seg"),t=Ft("p","lab","Your tyre");n.id="r-tyre",n.setAttribute("role","radiogroup"),n.setAttribute("aria-label","Your tyre"),rn.forEach((e,i)=>{let s=Ft("button","ty",e.name);s.style.setProperty("--t",e.color),s.onclick=()=>Fg(i),n.append(s)}),L("rules").prepend(t,n),t.dataset.k=n.dataset.k="tyre"}function Fg(n){pe.tyre=n,Zt.set("tyre",n),le.send({t:"tyre",ty:n}),[...L("r-tyre").children].forEach((t,e)=>t.setAttribute("aria-checked",e===n))}[...L("r-tyre").children].forEach((n,t)=>n.setAttribute("aria-checked",t===pe.tyre));var Og=()=>{L("setup").insertBefore(L("rules"),L("setup").querySelector(".acts")),L("setup").showModal()};L("setupbtn").onclick=Og;L("setupclose").onclick=()=>L("setup").close();var us=new Map,bg="",Hs="",Au=()=>Zt.get("mine",[]),Cb=()=>{let n=new Map;for(let e of Rn.players)e.vote&&n.set(e.vote,(n.get(e.vote)||0)+1);let t=null;for(let[e,i]of n)(!t||i>n.get(t))&&(t=e);return t};function Da(){He()?(L("setup").open||L("solobox").append(L("rules")),Ze.dataset.mode=Fn,Zt.set("level",Rn.set.pace)):Ze.dataset.mode="friends";let n=Rn,t=L("players"),e=Math.max(0,n.set.grid-n.players.length);t.textContent="";for(let h=0;h<10;h++){let f=n.players[h],m=!f&&h<n.players.length+e,g=Ft("li",f?f.on?"":"off":m?"bot":"empty");if(g.append(Ft("i","n",h+1)),t.append(g),!f){m&&g.append(Ta(),Ft("b","","Bot"));continue}if(g.style.setProperty("--c",Xe[f.color]),g.append(Ta(),Ft("b","",f.name),Ft("em","",f.on?[f.id===we&&"you",f.id===n.leader&&"leader",f.wins&&`${f.wins} win${f.wins>1?"s":""}`].filter(Boolean).join(", "):"away")),vr()&&f.id!==we&&n.phase==="lobby"){let x=Ft("button","x","\xD7");x.setAttribute("aria-label",`Remove ${f.name}`),x.onclick=()=>le.send({t:"kick",id:f.id}),g.append(x)}}let i=/^(localhost|127\.|\[)/.test(location.hostname),s=i&&n.urls[0]?n.urls[0]:location.origin+(location.pathname==="/"?"":location.pathname),r=`${s}${s.endsWith("/")?"":"/"}?r=${Qn}`;if(ap=s,L("url").textContent=s.replace(/^https?:\/\//,"")+`  code ${Qn}`,bg!==r){bg=r;let h=(0,Lg.default)(0,"L");h.addData(r),h.make();let f=h.getModuleCount(),m=L("qr");m.width=m.height=f+4;let g=m.getContext("2d");g.fillStyle="#fff",g.fillRect(0,0,f+4,f+4),g.fillStyle="#071a45";for(let x=0;x<f;x++)for(let p=0;p<f;p++)h.isDark(x,p)&&g.fillRect(p+2,x+2,1,1)}let a=n.urls.filter(h=>h!==s);L("others").hidden=!a.length,L("alts").textContent=a.map(h=>h.replace("http://","")).join("   ");let o=L("wall"),l=Cb(),c=pp()?.vote,u=hs.get(c||l||n.wall[0]);for(let[h,f]of us)n.wall.includes(h)||(f.remove(),us.delete(h));if(n.wall.forEach((h,f)=>{let m=hs.get(h);if(!m)return;let g=us.get(h);if(!g){g=Ft("li");let x=Ft("button"),p=Ft("canvas"),v=Ft("div","votes");x.append(p,Ft("b","",m.name),Ft("small","",m.desc||(m.by?`Drawn by ${m.by}`:"")),v),x.onclick=()=>le.send({t:"vote",id:h}),g.append(x),g.b=x,g.v=v,us.set(h,g);let S=uu(m);S&&Aa(p,S,{size:[280,168],full:!1,color:m.by?Xe[m.color]:"#ffffff"})}o.children[f]!==g&&o.insertBefore(g,o.children[f]||null),g.v.textContent="";for(let x of n.players)if(x.vote===h){let p=Ta();p.style.setProperty("--c",Xe[x.color]),g.v.append(p)}g.b.setAttribute("aria-pressed",c===h)}),u){let h=uu(u),f=u.id+innerWidth+innerHeight;L("fname").textContent=u.name,L("fdesc").textContent=u.desc||[u.by&&`Drawn by ${u.by}`,kh[u.env].toLowerCase()].filter(Boolean).join(", "),h&&Hs!==f&&Ze.dataset.screen==="lobby"&&(Hs=f,requestAnimationFrame(()=>Aa(L("fplan"),h))),Bg(L("fstats"),h,u.rec)}for(let h in rp)for(let f of L("r-"+h).children)f.setAttribute("aria-checked",String(n.set[h])===f.dataset.v),f.disabled=!vr();if(L("summary").textContent=`${n.set.kind==="practice"?"Practice":`${n.set.laps} lap${n.set.laps>1?"s":""}`}, ${n.set.grid?`${Math.max(n.set.grid,n.players.length)} cars, ${sp[n.set.pace].toLowerCase()} bots`:"no bots"}, ${ip[n.set.time].toLowerCase()}`,Ze.classList.toggle("solo",He()),L("forget").hidden=!(He()&&u&&String(u.id).startsWith("m")),L("start").textContent=n.set.kind==="practice"?"Go out on track":He()?"Race":"Start race",He()){let h={...n.set};delete h.kind,Zt.set(Fn==="time"?"rulesT":Fn==="prac"?"rulesP":"rules",h)}let d=n.players.find(h=>h.id===n.leader);L("start").hidden=!vr(),L("waiting").hidden=vr(),L("waiting").textContent=n.phase==="lobby"?`Waiting for ${d?.name||"the leader"} to start`:"A race is on",L("rematch").hidden=L("tolobby").hidden=!vr(),ax(),L("rwait").textContent=vr()?"":`${d?.name||"The leader"} picks what happens next.`,_l()}var ap=location.origin;function Bg(n,t,e){if(n.textContent="",!t)return;let i=(s,r)=>{let a=Ft("div");a.append(Ft("dt","",s),Ft("dd","",r)),n.append(a)};i("Length",`${(t.len/1e3).toFixed(3)} km`),i("Corners",t.corners),i("Longest straight",`${t.straight} m`),t.bridges&&i("Bridges",t.bridges),e!==void 0&&i("Lap record",e?`${Nn(e.ms)} ${e.name}`:"Not set")}addEventListener("resize",()=>{Hs="",Rn&&Ze.dataset.screen==="lobby"&&Da()});L("start").onclick=()=>{ss(),le.send({t:"start"})};L("rematch").onclick=()=>le.send({t:"start",again:!0});L("tolobby").onclick=()=>{He()&&Fn==="draw"&&(Fn="quick"),le.send({t:"lobby"})};L("helpbtn").onclick=()=>L("help").showModal();L("helpclose").onclick=()=>L("help").close();var Sg=["Mango","Monsoon","Copper","Lantern","Harbour","Quarry","Saffron","Willow","Falcon","Marble"],wg=["Ring","Mile","Park","Bend","Circuit","Heights","Loop","Cross"],mp="country",gp=!1;for(let n of zo){let t=Ft("button","",kh[n]);t.type="button",t.dataset.v=n,t.onclick=()=>{mp=n,kg()},L("envs").append(t)}var kg=()=>{for(let n of L("envs").children)n.setAttribute("aria-checked",n.dataset.v===mp)};kg();var Ke=new hu(L("sheet"),n=>{Ze.classList.toggle("live",n.live);let t=n.res?.ok;if(L("tools").hidden=!t,L("close").hidden=!n.open,L("coach").hidden=n.live||!!n.raw.length||!!n.pts,L("note").textContent=n.note,L("note").classList.toggle("bad",!!n.res&&!t),L("undo").disabled=!n.past.length,L("clear").disabled=!n.raw.length&&!n.pts,t)Bg(L("stats"),n.res.track),Zt.set("drawing",{pts:n.pts,flip:n.flip,start:n.start}),(!L("tname").value||!gp&&!n.live&&!n.flip&&!n.start)&&(L("tname").value=`${Sg[Math.random()*Sg.length|0]} ${wg[Math.random()*wg.length|0]}`);else{L("stats").textContent="";let e=n.info;if(e&&n.raw.length>5&&!n.pts)for(let[i,s]of[["Length",`${(e.length/1e3).toFixed(2)} km`],["Corners",e.corners.length],["Longest straight",`${Math.round(e.straight/10)*10} m`]]){let r=Ft("div");r.append(Ft("dt","",i),Ft("dd","",String(s))),L("stats").append(r)}}L("tname").hidden=!t});Ke.room=()=>{let n=L("sheet").getBoundingClientRect().top,t=e=>L(e).getBoundingClientRect();return[(L("note").textContent?t("note"):t("tname")).bottom-n,t("pin").top-n]};L("tname").oninput=()=>gp=!0;var zg=()=>{Gi("draw"),L("drawgo").textContent=He()?"Race this circuit":"Add this circuit",L("drawset").hidden=!He(),Ke.past=[],Ke.blank(),Ke.size(),gp=!1,L("tname").value="",L("last").hidden=!Zt.get("drawing",null),Ke.tell()};L("drawbtn").onclick=zg;L("drawset").onclick=()=>Og();L("drawback").onclick=()=>{if(Fn==="draw")return Gs();Gi("lobby"),Hs="",Da()};L("undo").onclick=()=>Ke.undo();L("clear").onclick=()=>Ke.clear();L("last").onclick=()=>{let n=Zt.get("drawing",null);n&&(Ke.save(),Ke.load(n))};L("close").onclick=()=>{Ke.save(),Ke.finish(!0)};L("flip").onclick=()=>{Ke.save(),Ke.flip=!Ke.flip,Ke.start=-Ke.start,Ke.check()};addEventListener("keydown",n=>{Ze.dataset.screen==="draw"&&(n.ctrlKey||n.metaKey)&&n.key==="z"&&(n.preventDefault(),Ke.undo())});L("pin").onsubmit=n=>{if(n.preventDefault(),!Ke.res?.ok)return;L("tname").blur();let t={name:L("tname").value.trim()||"My circuit",env:mp,pts:Ke.pts,flip:Ke.flip,start:Ke.start};if(He())return sx(t);le.send({t:"draw",...t}),Gi("lobby"),Hs="",L("strip").scrollLeft=0};function _l(){let n=new Set(He()?[]:Rn?.players.map(e=>e.color)),t=pp()?.color??Zt.get("color",null)??jn?.people.find(e=>e.id===jn.me)?.color??0;for(let e of document.querySelectorAll(".colors"))e.textContent="",Xe.forEach((i,s)=>{let r=Ft("button");r.type="button",r.style.setProperty("--c",i),r.setAttribute("role","radio"),r.setAttribute("aria-label",O0[s]),r.setAttribute("aria-checked",s===t),r.disabled=n.has(s)&&s!==t||!!xt&&!xt.show,r.onclick=()=>{Zt.set("color",s),le.send({t:"me",color:s}),_l()},e.append(r)})}var Ua=()=>{for(let n of["aid","com","nam","gas","snd","mus","gfx","man","line","ghost"])Zt.set(n,pe[n]);Ze.classList.toggle("autogas",pe.gas),nu(!pe.snd),lu(pe.mus),qf(pe.com);for(let n of L("aid").children)n.setAttribute("aria-checked",n.dataset.v===pe.aid);L("aidnote").textContent={full:"Brakes for corners and helps you turn in. You choose the line.",some:"You brake and steer. Anti-lock brakes and traction control stay on.",none:"No help. Brake too hard and the wheels lock, too much throttle and the car slides."}[pe.aid],xt?.w&&!xt.show&&(xt.w.aid.visible=pe.line),Mp()};L("o-com").checked=pe.com;L("o-nam").checked=pe.nam;for(let n of L("aid").children)n.onclick=()=>{pe.aid=n.dataset.v,Ua()};L("o-gas").checked=pe.gas;L("o-snd").checked=pe.snd;L("o-mus").checked=pe.mus;L("o-gfx").value=pe.gfx;L("o-man").checked=pe.man;L("o-line").checked=pe.line;L("o-ghost").checked=pe.ghost;Ua();for(let[n,t]of[["o-com","com"],["o-nam","nam"],["o-gas","gas"],["o-snd","snd"],["o-mus","mus"],["o-man","man"],["o-line","line"],["o-ghost","ghost"]])L(n).onchange=e=>{pe[t]=e.target.checked,Ua(),(t==="com"||t==="nam")&&Fa()};L("o-gfx").onchange=n=>{pe.gfx=n.target.value,Ua(),xt&&Sr("Graphics change from the next race.")};var Cu=()=>{_l(),L("leaveroom").hidden=He()||!Qn,L("perf").textContent=xt?`${Math.round(se.fps)} fps, ${Math.round(le.rtt)} ms to the host`:"",L("opts").open||L("opts").showModal()},xp=()=>{let n=xt;if(!n?.ready||n.show||!L("results").hidden)return Cu();if(L("pause").open)return L("pause").close();He()&&(en.pause(),Sa(),wa(!0)),L("ptitle").textContent=He()?"Paused":"Menu",L("pnote").textContent=`Yellow is the line you drove.${He()?"":" The race keeps going while this is open."}`,L("restart").hidden=!He(),L("endrace").hidden=He()||!vr(),L("leaveroom2").textContent=He()?"Quit":"Leave game";let t=n.ord.findIndex(i=>i[0]===n.watch),e=n.ord[t];L("pwhere").textContent=n.m.name+(e?`, lap ${Math.min(n.m.laps,e[1]+1)} of ${n.m.laps}, P${t+1} of ${n.cars.length}`:""),L("pause").showModal(),Aa(L("pplan"),n.t,{trace:n.trace?.length>2?n.trace:null})};L("pause").addEventListener("close",()=>{L("opts").open||Hg()});L("opts").addEventListener("close",()=>Hg());function Hg(){en.paused&&!document.hidden&&(en.resume(),wa(!1),br=performance.now())}L("restart").onclick=()=>{L("pause").close(),le.send({t:"restart"})};L("mine").onclick=Cu;L("menu").onclick=xp;L("resume").onclick=()=>L("pause").close();L("psettings").onclick=()=>{Cu(),L("pause").close()};L("leaveroom").onclick=L("leaveroom2").onclick=()=>{L("opts").close(),L("pause").close(),He()?Gs():le.send({t:"exit"})};L("optclose").onclick=()=>L("opts").close();L("endrace").onclick=()=>{L("pause").close(),le.send({t:"lobby"})};{let n=document.documentElement,t=n.requestFullscreen||n.webkitRequestFullscreen;L("full").hidden=!t,L("full").onclick=()=>{document.fullscreenElement?document.exitFullscreen?.():Promise.resolve(t.call(n)).then(()=>window.screen.orientation?.lock?.("landscape").catch(()=>{})).catch(()=>{}),L("opts").close()}}var Eg;Xf({caption:(n,t)=>{clearTimeout(Eg),n?(L("cap").textContent=n,L("cap").className="on"+(t?" second":"")):Eg=setTimeout(()=>L("cap").classList.remove("on"),350)},status:(n,t)=>{L("namnote").textContent={load:`Loading the voice, ${Math.round(t*100)}%`,ready:"Ready. The voice runs on this device.",fail:"The voice could not start here. You still get the other commentary."}[n]||Gg}});var Gg="Downloads a 38 MB voice once. It runs on this device.";L("namnote").textContent=Gg;function Fa(){if(!pe.com||(Kf(),!pe.nam))return;let n=Zt.get("name",""),t=He()?[]:(Rn?.players||[]).filter(e=>e.id!==we).map(e=>e.name).slice(0,Tu?1:5);Zf([n,...t].filter(Boolean))}var cs=n=>{let t=xt;if(!t)return!1;let e=t.ord.findIndex(s=>s[0]===n),i=t.ord.findIndex(s=>s[0]===t.watch);return n===we||n===t.watch||e<3||Math.abs(e-i)<2},Vg=n=>{let t=xt;!t||t.done||(L("feed").textContent=n,L("feed").classList.add("on"),clearTimeout(t.feedT),t.feedT=setTimeout(()=>L("feed").classList.remove("on"),2600))};function Ib(n){let t=xt.byId.get(n.id);t&&(t.pen=n.pen,n.id===we?(li(`+${n.sec} seconds: ${n.why}`,3200,"bad"),zn("bad",.8)):Vg(`${t.name} +${n.sec}s, ${n.why}`),cs(n.id)&&on("penalty",{name:t.name,level:3,then:"penalty",chance:.6}))}function Pb(n){let t=n.ord,e=performance.now();if(!n.goAt||le.now()<n.goAt||n.m.practice||n.done)return;let i=le.now()-n.goAt,s=t.map(l=>l[0]);if(t.forEach(l=>{let c=n.byId.get(l[0]);c&&(c.pen=c===n.mine?c.pen:l[4],c!==n.mine&&l[5]!==void 0&&c.ty!==l[5]&&(c.ty=l[5],n.f?.tyre(c.id,l[5])))}),!n.said){n.said=s;return}if(i<9e3){if(i>6500&&!n.launch){n.launch=!0;let l=s.map((d,h)=>[n.byId.get(d),n.byId.get(d).slot-h]).sort((d,h)=>h[1]-d[1])[0],c=s.indexOf(we),u=c>=0&&n.mine.slot-c>1?n.mine:l[1]>1?l[0]:null;u&&on("start",{name:u.name,level:2,then:"start"}),n.said=s}return}if(s.join()!==n.maybe)n.maybe=s.join(),n.maybeAt=e;else if(e-n.maybeAt>700&&n.maybe!==n.said.join()){let l=n.said;n.said=s;let c=s.filter((f,m)=>{let g=n.byId.get(f);return m<l.indexOf(f)&&!(g.flags&Jn)&&!l.slice(m,l.indexOf(f)).every(x=>n.byId.get(x)?.flags&Jn)}),u=s[0]!==l[0]&&c.includes(s[0]),d=u?s[0]:c.includes(we)?we:c.find(cs),h=s.indexOf(we)>l.indexOf(we)&&we&&s.includes(we);if(d){let f=n.byId.get(d),m=f.flags&ki||n.t.brake[f.i];on(u?"leader":m&&Math.random()<.5?"dive":"pass",{name:f.name,level:u?4:d===we?3:2,then:m?"dive":"pass",chance:.4})}else h&&!(n.mine.flags&Jn)&&on("lost",{name:n.mine.name,level:2})}let r=s.indexOf(n.watch),a=t[r-1],o=t[r];if(a&&o&&o[1]>0){let l=(a[2]-o[2])/55;n.close=l<.9&&l>.12?(n.close||0)+1:0,n.close===24&&_u("close"),l<.1&&yu()>9e3&&on("side",{level:1})}yu()>21e3&&!n.closeAt&&_u("quiet")}function Lb(n){let t=performance.now();for(let i of n.cars){let s=i.flags,r=i.wasF||0;i.wasF=s,!(!cs(i.id)||t-(i.told||0)<9e3)&&(s&kn&&!(r&kn)&&(i.offAt=t),s&kn&&i.offAt&&t-i.offAt>450&&Math.abs(i.speed)>8?(i.offAt=0,i.told=t,on("off",{name:i.name,level:2,then:"off",chance:.4})):s&es&&!(r&es)&&(i.told=t,on("lock",{name:i.name,level:2,then:"lock",chance:.3})))}let e=n.mine;e&&e.w>.86&&!n.wornSaid&&(n.wornSaid=!0,on("worn",{name:e.name,level:2,then:"worn"})),e&&e.w<.3&&(n.wornSaid=!1)}var Qe=null,re=new yn(62,1,.3,3e3),se={tier:"mid",cap:1.5,scale:1,fps:60,n:0,t:0,last:99,stuck:0,warm:0,shadows:!0,film:!0};function Db(){if(pe.gfx!=="auto")return pe.gfx;let n="";try{let t=Qe.getContext(),e=t.getExtension("WEBGL_debug_renderer_info");n=String(t.getParameter(e?e.UNMASKED_RENDERER_WEBGL:t.RENDERER))}catch{}return/swiftshader|llvmpipe|basic render|mali-[4t]|adreno.*[ (][2-5]\d\d|powervr/i.test(n)||(navigator.deviceMemory||8)<=3?"low":an.touch||/intel|uhd|iris/i.test(n)||(navigator.hardwareConcurrency||8)<=4?"mid":"high"}function Wg(){Qe||(Qe=new Dh({canvas:L("gl"),antialias:!0,powerPreference:"high-performance",stencil:!1}),Qe.shadowMap.type=ar,Qe.toneMapping=Ao,Qe.info.autoReset=!0,L("gl").addEventListener("webglcontextlost",t=>t.preventDefault()),L("gl").addEventListener("webglcontextrestored",()=>{xt&&location.reload()}));let n=Db();(se.tier!==n||!se.set)&&(se.scale=1,se.shadows=se.film=!0),se.set=!0,se.tier=n,se.cap=n==="low"?1:1.5,se.warm=0,se.stuck=0,se.last=99,Qe.shadowMap.enabled=n==="high",vp()}function vp(){if(!Qe)return;let n=innerWidth,t=innerHeight;Qe.setPixelRatio(Math.min(devicePixelRatio||1,se.cap)*se.scale),Qe.setSize(n,t,!1),re.aspect=n/t,re.updateProjectionMatrix()}addEventListener("resize",()=>{vp(),xt&&tx()});function Xg(n){let t=new ca(Qe),e=new Ji;if(n.wet)for(let[r,a,o,l,c]of[[-14,12,0,3,40],[14,12,6,3,40],[0,16,-24,26,3],[0,9,26,30,2]]){let u=new Le(new Ye(l,.4,c),new xn({color:new Yt(5,5.6,6.4)}));u.position.set(r,a,o),e.add(u)}let i=n.scene.children.find(r=>r.renderOrder===-10);e.add(i.clone());let s=t.fromScene(e,.02,1,3e3);return t.dispose(),s}function Nb(n){if(se.t+=n,se.n++,se.t<1.2)return;let t=se.t/se.n*1e3;if(se.fps=1e3/t,se.t=se.n=0,!(++se.warm<3||document.hidden)&&t>18.6){if(se.stuck>=2)return;se.last-t<.8&&se.last<90&&se.stuck++,se.last=t,se.scale>.62?(se.scale=Math.max(.6,se.scale*.86),vp()):se.shadows&&se.tier==="high"?(se.shadows=!1,xt?.w.shadows(!1)):se.film&&(se.film=!1,se.stuck=0,se.last=99)}}var Ia=null,op=matchMedia("(prefers-reduced-motion:reduce)");function qg(n,t,e,i){let s=n.w.wet,r=n.w.scene;if(s){s.tick(en.now()/1e3,e,re);for(let o of n.cars)s.throw(o,e,re,i&&o===t);n.f.glow(n.cars),se.film&&re.position.y<t.y+60?s.reflect(Qe,re,t.y+.01):s.uH.value=9999}if(!(se.film&&(se.tier==="high"||se.tier==="mid"&&!an.touch&&!!s)))return Ia&&(Ia.dispose(),Ia=null),Qe.render(r,re);Ia||(Ia=new Su(Qe,se.tier==="high")),Ia.render(r,re,e,s?{glow:.3,over:.9,vig:.75,grain:.09,blur:op.matches?0:.8}:{glow:.16,over:1.05,vig:.35,grain:.03,blur:op.matches?0:.5},n.cars)}var Fs=new z,Tg=["low","low","high","side","nose","wing","halo","low"];function Yg(n,t,e,i){let s=n.t,r=s.n,a=n.shot,o=a?.p&&((t.i-a.i)%r+r)%r*s.ds,l=Math.abs(t.speed);if(!a||a.car!==t.id||i-a.at>a.hold||a.p&&o>34&&o<s.len/2||l<8&&a.kind!=="low"&&a.kind!=="nose"&&i-a.at>3e3){let m;do m=Tg[Math.random()*Tg.length|0];while(m===a?.kind&&m!=="low");l<8&&(m=Math.random()<.5?"low":"nose");let g=Math.random()<.5?1:-1,x=Math.round((l<8?14:30+l*.75)/s.ds),p=(t.i+x)%r;if(a=n.shot={kind:m,side:g,i:p,at:i,car:t.id,hold:m==="low"||m==="high"?6500:3200+Math.random()*1600,look:null},m==="low"||m==="high"){let v=(g>0?s.lr[p]:s.ll[p])+(m==="high"?1.5:-.7),S=m==="high"?7+Math.random()*5:.5+Math.random()*.9;a.p=new z(s.x[p]-s.tz[p]*v*g,s.h[p]+S,s.z[p]+s.tx[p]*v*g)}}let c=Math.sin(t.yaw),u=Math.cos(t.yaw),d=(m,g,x)=>re.position.set(t.x+c*m+u*g,t.y+x,t.z+u*m-c*g),h=40,f=(i-a.at)/1e3;if(Fs.set(t.x+c*.2,t.y+.55,t.z+u*.2),a.p){re.position.copy(a.p);let m=a.p.distanceTo(Fs);h=Math.max(9,Math.min(55,620/m)),a.look=a.look?a.look.lerp(Fs,1-Math.exp(-e*16)):Fs.clone(),Fs.copy(a.look)}else a.kind==="side"?(d(2.6-f*.7,a.side*5.2,.75),h=38):a.kind==="nose"?(d(8.5-f*.4,a.side*1.6,.55),h=34):a.kind==="wing"?(d(-4.3,a.side*.9,1.45),Fs.set(t.x+c*16,t.y+.4,t.z+u*16),h=52):(d(-.62,0,1.34),Fs.set(t.x+c*14,t.y+.55,t.z+u*14),h=74);Math.abs(re.fov-h)>.05&&(re.fov=a.p&&a.set?re.fov+(h-re.fov)*Math.min(1,e*6):h,re.updateProjectionMatrix()),a.set=!0,re.up.set(0,1,0),re.lookAt(Fs),!a.p&&l>20&&!op.matches&&re.rotateZ((Math.random()-.5)*.0016),re.updateMatrixWorld()}var Ub=new DataView(new ArrayBuffer(31)),_r=new z,ep=new z,os=new z,yr=new z,Mi=Zt.get("cam",0);async function Fb(n){ks(!0),Gi("race"),Ze.classList.remove("show"),L("opts").open&&L("opts").close(),L("loading").classList.remove("off"),L("loadname").textContent=n.name,as("grid"),L("loadby").textContent=`${n.practice?"Free practice":`${n.laps} lap${n.laps>1?"s":""}`}, ${n.desc||(n.by?`drawn by ${n.by}`:kh[n.env])}`,L("loadgrid").textContent="";for(let o of n.cars){let l=Ft("li");l.style.setProperty("--c",Xe[o.color]),l.append(Ft("i","n",o.slot+1),Ta(),Ft("b","",o.name),Ft("span","",o.how||(o.id===we?"You":""))),L("loadgrid").append(l)}L("results").hidden=!0,L("msg").classList.remove("on"),L("lights").className="",L("pause").open&&L("pause").close(),L("setup").open&&L("setup").close(),L("sharebox").open&&L("sharebox").close(),n.showLine=pe.line;let t=xt={m:n,t:null,cars:[],byId:new Map,mine:null,auto:!1,goAt:0,acc:0,sent:0,ord:[],lapT:0,best:0,last:0,stage:-1,cam:0,wrong:0,hud:0,ready:!1,watch:0,done:0,beat:n.rec?.ms||0,trace:[],lap:[],lapAt:0,secs:[],gearN:1};try{await Promise.race([Promise.all([700,800].map(o=>document.fonts.load(`${o} 40px 'Barlow Condensed'`))),dl(1500)])}catch{}if(await dl(40),xt!==t)return;let e=t.t=Qh(n.track);if(Aa(L("loadpic"),e),await dl(60),xt!==t)return;Wg();for(let o of n.cars){let l=Rs(o.id);Object.assign(l,{name:o.name,color:o.color,bot:o.bot,ty:o.ty??1,ex:0,ez:0,eyaw:0,snap:null}),Wo(e,l,o.slot),l.wet=n.time==="rain",ns(l,o.ty??1,n.wm||0),l.next=l.ty,l.speed=0,t.cars.push(l),t.byId.set(o.id,l),o.id===we&&(t.mine=l)}t.watch=t.mine?we:n.cars[n.cars.length-1].id,t.w=Uf(e,n,se.tier,se.tier==="high"||se.tier==="mid"&&!an.touch);for(let o of t.cars)o.wet=n.time==="rain";Qe.toneMappingExposure=t.w.pal.exp,t.env=se.tier==="low"?null:Xg(t.w),t.f=new rl(t.w.scene,n.cars,se.tier,t.w.pal,t.env?.texture,n.time==="rain"),t.w.shadows(se.shadows);let i=1e9,s=-1e9,r=1e9,a=-1e9;for(let o=0;o<e.n;o++)i=Math.min(i,e.x[o]),s=Math.max(s,e.x[o]),r=Math.min(r,e.z[o]),a=Math.max(a,e.z[o]);t.box={x:(i+s)/2,z:(r+a)/2,w:s-i,h:a-r},tx(),L("best").textContent=L("lastl").textContent="-:--.---",L("beatk").hidden=L("beat").hidden=!t.beat,L("beat").textContent=t.beat?`${Nn(t.beat)}`:"";for(let o of L("secs").children)o.className="";L("board").textContent="";for(let o in Na)delete Na[o];t.rows=n.cars.map(()=>{let o=Ft("li"),l=Ft("b","n"),c=Ft("i"),u=Ft("span"),d=Ft("small"),h=Ft("u");return o.append(l,c,u,h,d),L("board").append(o),{li:o,n:l,s:u,q:d,y:h,key:""}});for(let o of t.cars)t.f.pose(o.id,o,.016,re,!0);t.f.end(.016,500),cp(t,0),t.w.follow(t.cars[0],re),Qe.compile(t.w.scene,re),Qe.render(t.w.scene,re),await dl(30),xt===t&&(t.ready=!0,Ze.classList.toggle("practice",!!n.practice),L("tyres").hidden=!n.wm,Fa(),setTimeout(()=>xt===t&&on(n.practice?"practice":"hello",{name:n.practice?t.mine?.name:"",level:1,then:n.practice?"practice":""}),900),le.send({t:"loaded"}),L("loading").classList.add("off"),br=performance.now(),gl||(gl=!0,requestAnimationFrame(Ru)))}function $g(n){if(n?.w){n.env?.dispose(),n.f.wheels.dispose(),n.f.blob.dispose();for(let t of n.f.items.values())t.tag.material.map.dispose();n.w.dispose(),Qe.renderLists.dispose()}}function ks(n){let t=xt;xt=null,en.paused&&en.resume(),cl(),Sa(),t?.show&&La.end(),$g(t),Ze.classList.remove("show"),L("results").hidden=!0,Ze.classList.remove("intro-on"),L("pause").open&&L("pause").close(),!n&&Qn&&(Hs="",Gi("lobby"),Rn&&Da())}function lp(n,t,e,i){let s=Math.max(0,Math.min(.25,(e-t.stamp)/1e3)),r=t.r*s/2,a=Math.cos(r),o=Math.sin(r);return i.x=t.x+(t.vx*a+t.vz*o)*s,i.z=t.z+(t.vz*a-t.vx*o)*s,i.yaw=t.yaw+t.r*s,i}var Bs={},wu={},_p=n=>Math.atan2(Math.sin(n),Math.cos(n));function Zg(n){let t=xt;if(!t.ready)return;let e=t.show?en.now():le.now(),i=6;for(let s=n.getUint8(5);s--;i+=27){let r=t.byId.get(n.getUint8(i));if(!r)continue;let a=r.spare||{};if(a.stamp=n.getUint32(i+1,!0),a.x=n.getFloat32(i+5,!0),a.z=n.getFloat32(i+9,!0),a.yaw=n.getFloat32(i+13,!0),a.vx=n.getInt16(i+17,!0)/100,a.vz=n.getInt16(i+19,!0)/100,a.r=n.getInt16(i+21,!0)/3e3,a.steer=n.getInt8(i+23)/100,a.flags=n.getUint8(i+24),a.i=n.getUint16(i+25,!0),r===t.mine){let o=t.auto;if(t.auto=!!(a.flags&Hh),t.auto&&!o&&(r.ex=r.ez=r.eyaw=0,r.snap=null),!t.auto){r.spare=a;continue}}r.snap&&(lp(r,r.snap,e,Bs),lp(r,a,e,wu),r.ex+=Bs.x-wu.x,r.ez+=Bs.z-wu.z,r.eyaw=_p(r.eyaw+Bs.yaw-wu.yaw),Math.hypot(r.ex,r.ez)>14&&(r.ex=r.ez=r.eyaw=0)),r.spare=r.snap,r.snap=a}}function Ob(n){let t=xt,e=t.byId.get(n.id)?.name;if(n.id===t.mine?.id){t.last=n.ms,t.lapT=n.total,t.cut=!1,ml("lastl",Nn(n.ms)),L("lastl").className=n.ok?"":"bad";let i=n.ok&&(!t.best||n.ms<t.best);i&&(t.best=n.ms,ml("best",Nn(n.ms))),L("best").className=n.fl?"purple":"",n.lap>=t.m.laps?(t.done=n.total,li("Finished",4e3),Cf(),as("results")):(n.lap===t.m.laps-1&&as("last"),n.lap===t.m.laps-1&&!t.fin&&(t.fin=!0,on("last",{name:e,level:4,then:"final"})),li(n.lap===t.m.laps-1?"Last lap":n.fl&&n.lap>1?"Fastest lap":i&&n.lap>1?"Best lap":Nn(n.ms),2200,n.fl&&n.lap>1?"purple":""),rs(880,.12,.2,"triangle"))}else n.lap>=t.m.laps&&!t.first?li(`${e} wins`,2600):n.fl&&n.lap>1&&li(`Fastest lap ${e} ${Nn(n.ms)}`,2200,"purple");n.fl&&n.lap>1&&n.lap<t.m.laps&&cs(n.id)&&on("fastest",{name:e,level:2}),n.lap>=t.m.laps&&!t.first?on("win",{name:e,level:5,then:"win",chance:.7}):n.lap>=t.m.laps&&n.id===t.mine?.id&&t.ord.findIndex(i=>i[0]===we)<3&&on("podium",{name:e,level:4}),n.lap>=t.m.laps&&(t.first=!0)}function Bb(n){let t=xt;if(n.id!==t.watch)return;if(n.k===0)for(let i of L("secs").children)i.className="";let e=L("secs").children[n.k];e.className=["yellow","green","purple"][n.c],e.textContent=(n.ms/1e3).toFixed(2),clearTimeout(t.secT),n.k===2&&(t.secT=setTimeout(()=>{[...L("secs").children].forEach((i,s)=>{i.className="",i.textContent="S"+(s+1)})},4e3))}var Ag;function li(n,t,e=""){L("msg").textContent=n,L("msg").className="on "+e,clearTimeout(Ag),Ag=setTimeout(()=>L("msg").classList.remove("on"),t)}function cp(n,t){let e=n.box,i=Math.tan(re.fov*Math.PI/360),s=Math.max(e.h/2/i,e.w/2/i/re.aspect)*1.18+20;os.set(e.x,s,e.z+1),yr.set(e.x,0,e.z),t||(re.up.set(0,0,-1),re.position.copy(os),re.lookAt(yr),re.up.set(0,1,0)),n.w.scene.fog.near=260+(1-t)*4e3,n.w.scene.fog.far=1700+(1-t)*6e3}var Rg=new Mn,Cg=new Mn,Eu=new z;function Ig(n,t,e,i){if(Mi===3){Yg(n,t,e,performance.now()),n.camYaw=null;return}let s=Math.sin(t.yaw),r=Math.cos(t.yaw),a=Math.max(0,t.speed),o=Mi;if(o===2)os.set(t.x-s*.62,t.y+1.34,t.z-r*.62),yr.set(t.x+s*14,t.y+.55,t.z+r*14),_r.copy(os),ep.copy(yr);else{let c=(o?4.7:6.4)+a*.012,u=o?1.7:2.5,d=n.camYaw??t.yaw;d+=_p(t.yaw-d)*(i?1:1-Math.exp(-e*7)),n.camYaw=d;let h=Math.sin(d),f=Math.cos(d);os.set(t.x-h*c,t.y+u,t.z-f*c),n.camY=i||n.camY==null?os.y:n.camY+(os.y-n.camY)*(1-Math.exp(-e*9)),os.y=Math.max(n.camY,t.y+.9),yr.set(t.x+h*7,t.y+1,t.z+f*7),_r.copy(os),ep.copy(yr)}let l=62+Math.min(16,a*.2);Math.abs(re.fov-l)>.05&&(re.fov+=(l-re.fov)*(i?1:Math.min(1,e*4)),re.updateProjectionMatrix()),t.flags&kn&&a>6&&!matchMedia("(prefers-reduced-motion:reduce)").matches&&(_r.y+=(Math.random()-.5)*.07),re.position.copy(_r),re.lookAt(ep)}var br=0,gl=!1;function Ru(n){let t=xt;if(!t||!t.ready){t?requestAnimationFrame(Ru):gl=!1;return}if(requestAnimationFrame(Ru),en.paused){br=n;return}let e=(n-br)/1e3;if(e<=0)return;br=n;let i=Math.min(.1,e),s=t.show?en.now():le.now(),r=t.t,a=t.mine,o=t.goAt&&s>=t.goAt;e<.3&&Nb(e);let l=gg(pe.gas),c=a&&!t.auto;oi.has("KeyC")&&Kg(),oi.has("KeyR")&&Jg(),oi.has("KeyH")&&Ze.classList.toggle("nohud"),oi.has("KeyE")&&(t.gearN=Math.min(8,t.gearN+1)),oi.has("KeyQ")&&(t.gearN=Math.max(1,t.gearN-1)),oi.has("KeyB")&&Qg(),oi.has("KeyT")&&yp(),oi.clear();for(let v of t.cars){if(v===a&&c)continue;let S=v.snap;if(S){lp(v,S,s,Bs);let M=Math.exp(-i*8);v.ex*=M,v.ez*=M,v.eyaw*=M,v.x=Bs.x+v.ex,v.z=Bs.z+v.ez,v.yaw=Bs.yaw+v.eyaw,v.vx=S.vx,v.vz=S.vz,v.r=S.r,v.steer=S.steer,v.flags=S.flags,v.i=S.i,v.speed=S.vx*Math.sin(v.yaw)+S.vz*Math.cos(v.yaw),zi(r,v)}}if(t.show)return iS(t,i,s,n);if(c){if(o){t.acc=Math.min(t.acc+i,.12);let v={steer:l.steer,throttle:l.throttle,brake:l.brake,boost:l.boost};if(pe.man&&!an.touch){let M=a.speed,w=(t.gearN-1)*11,b=t.gearN*11.6;t.gearN<8&&M>b?v.throttle=0:M<w*.8&&(v.throttle*=.4)}for(a.pit||pf(r,a,v,Dg[pe.aid]);t.acc>=ri;){t.acc-=ri;let M=Jh(a,t.cars);t.tow=M;let w=a.pit,b=Yh(r,a,ri);a.pit===2&&w<2&&le.send({t:"pitin",ty:a.ty}),a.served&&(a.served=!1,le.send({t:"pitout",ty:a.ty}),a.pen=0,t.f.tyre(we,a.ty),zn("gun",.5,1.2)),qh(r,a,b||v,ri,M),b?t.pg=b:t.pg=null,a.hit>2.5&&(ou(a.hit),hp(a.hit));for(let _ of t.cars)if(_!==a){let y=Zh(a,_);y&&y.v>5.5&&s-(_.metAt||-9e9)>1500&&(_.metAt=s,le.send({t:"touch",id:_.id,v:y.v,f:y.f,along:y.along}));let T=$h(a,_,.5);T>1.5&&(ou(T),hp(T))}Wh(r,a)&&(t.lastTrace=t.lap,t.lap=[],t.lapAt=s,t.trace=[])}for(t.lapAt||(t.lapAt=t.goAt);t.lap.length/3*100<=s-t.lapAt&&t.lap.length<7200;)t.lap.push(Math.round(a.x*10),Math.round(a.z*10),Math.round(a.yaw*100));s-(t.trT||0)>120&&(t.trT=s,t.trace.push([a.x,a.z]),t.trace.length>1400&&t.trace.shift()),t.gas=(t.pg||v).throttle,t.brk=(t.pg||v).brake,Lb(t);let S=Math.sin(a.yaw)*a.cx+Math.cos(a.yaw)*a.cz<-.2;t.wrong=S||Math.abs(a.speed)<2.5&&s-t.goAt>4e3?t.wrong+i:0,L("putback").hidden=!(t.wrong>1.4&&!t.done),a.pit&&(t.wrong=0),S&&t.wrong>.6&&s-(t.ww||0)>1500&&(t.ww=s,li("Wrong way",1600,"bad"))}s-t.sent>1e3/Fh-3&&(t.sent=s,zb(a,s-t.acc*1e3))}else t.auto&&!t.done&&o&&!document.hidden&&s-(t.askT||0)>600&&(t.askT=s,t.acc=0,le.send({t:"back"}));let u=a&&!t.done;u&&(t.watch=a.id);let d=t.byId.get(t.watch)||t.cars[0];Ze.classList.toggle("idle",!u),L("watch").hidden!==!!u&&(L("watch").hidden=!!u);let h=a?.x,f=a?.z,m=a?.yaw;c&&o&&(a.x+=a.vx*t.acc,a.z+=a.vz*t.acc,a.yaw+=a.r*t.acc);let g=t.goAt?t.goAt-s:1e9,x=1-Math.max(0,Math.min(1,(g-4300)/2900));if(Ze.classList.toggle("intro-on",x<=.35),x<=0)cp(t,0),t.w.scene.fog.near=4e3,t.w.scene.fog.far=9e3;else if(x<1){re.fov=62,re.updateProjectionMatrix(),cp(t,0),Eu.copy(re.position),Rg.copy(re.quaternion),t.camYaw=null,Ig(t,d,i,!0),Cg.copy(re.quaternion),_r.copy(re.position);let v=x*x*(3-2*x),S=v**.55;re.position.lerpVectors(Eu,_r,S),re.position.y=Eu.y+(_r.y-Eu.y)*S,re.quaternion.slerpQuaternions(Rg,Cg,v*v);let M=t.w.pal.fog;t.w.scene.fog.near=4e3+(M[0]-4e3)*v,t.w.scene.fog.far=9e3+(M[1]-9e3)*v}else t.w.scene.fog.near=t.w.pal.fog[0],t.w.scene.fog.far=t.w.pal.fog[1],Ig(t,d,i,t.lastWatch!==t.watch),t.lastWatch=t.watch;for(let v of t.cars)t.f.pose(v.id,v,i,re,v===d||Mi===3);{let v=t.m.rec?.ghost,S=null;if(v&&pe.ghost&&o&&u&&t.lapAt){let M=(s-t.lapAt)/100,w=Math.floor(M)*3,b=M%1;if(w>=0&&w+5<v.length){let _=t.gc||(t.gc=Rs(0));_.x=(v[w]+(v[w+3]-v[w])*b)/10,_.z=(v[w+1]+(v[w+4]-v[w+1])*b)/10,_.yaw=v[w+2]/100+_p((v[w+5]-v[w+2])/100)*b,zi(r,_,!t.gi),t.gi=1,S=_}}(S||t.f.gh)&&t.f.ghost(S)}t.f.end(i,Qe.domElement.height*.9),t.w.follow(d,re),t.w.time(n/1e3);let p=!t.goAt||g>4e3?0:g>0?Math.min(5,1+Math.floor((4e3-g)/800)):g>-1300?9:10;if(p!==t.stage){t.stage=p,t.w.lights(p===10?0:p);let v=L("lights");v.className=p>0&&p<10?p===9?"on g":"on":"",[...v.children].forEach((S,M)=>S.className=p<9&&M<p?"r":""),p>0&&p<6&&zn("light",.8),p===9&&(zn("green",.8),as("race"),on(t.m.practice?"green":"go",{level:5}))}kb(t,d,l,o,u,i),qg(t,d,i,x>.98&&Mi!==3),c&&(a.x=h,a.z=f,a.yaw=m),Wb(t,d,l,o,u),n-t.hud>90&&(t.hud=n,qb(t,d,l,s,o,u))}function kb(n,t,e,i,s,r){if(!L("results").hidden)return;let a=Mi===3?n.shot?.p?"tv":n.shot?.kind==="halo"?"halo":"close":["chase","close","halo"][Mi];Rf(a);let o=re.position,l=yr.set(1,0,0).applyQuaternion(re.quaternion),c=a==="tv",u=c?0:t.vx,d=c?0:t.vz,h=n.cars.map(p=>{let v=p.x-o.x,S=p.y-o.y,M=p.z-o.z,w=Math.max(1,Math.hypot(v,S,M)),b=p===t&&!c,_=-((p.vx-u)*v+(p.vz-d)*M)/w,y=b&&s&&pe.man&&!an.touch,T=!i&&p===n.mine;return{id:p.id,me:b,u:p.speed,rpm:T?.1+e.throttle*(.62+Math.random()*.03):y?Math.max(.08,Math.min(1,(t.speed-(n.gearN-1)*9)/24)):void 0,gear:y?n.gearN:void 0,gas:p===n.mine&&s?i?n.gas>.1:e.throttle>.1:i?!(p.flags&ki)&&p.pit!==3:!1,vol:b?.9:Math.min(1,9/(w+3))*(c?1.5:.85),pan:b?0:Math.max(-.85,Math.min(.85,(v*l.x+M*l.z)/w)),dop:b?1:Math.max(.72,Math.min(1.4,343/(343-Math.max(-90,Math.min(90,_))*.9))),dist:b?0:w}}).sort((p,v)=>v.me-p.me||v.vol-p.vol).slice(0,3);ru(h,r);let f=t.flags&kn,m=Math.abs(t.d),g=c?.4:1,x=n.t.pit?Math.min(t.i,n.t.n-t.i)*n.t.ds:999;au({slide:(t.flags&(da|es)&&!f?1:0)*g,kerb:!f&&m>6.5-.9&&m<6.5+1?g:0,dirt:f?g:0,u:t.speed,rain:n.w.wet?1:0,spray:n.w.wet?g:0,crowd:Math.max(0,1-x/160)}),t.pit===3&&!n.gunned&&(n.gunned=!0,zn("gun",.8),setTimeout(()=>xt===n&&zn("gun",.7,1.12),1150)),t.pit!==3&&(n.gunned=!1)}function zb(n,t){if(!le.open)return;let e=Ub;e.setUint8(0,1),e.setUint32(1,Math.max(0,Math.round(t)),!0),[n.x,n.z,n.yaw,n.vx,n.vz,n.r].forEach((i,s)=>e.setFloat32(5+s*4,i,!0)),e.setInt8(29,Math.round(n.steer*100)),e.setUint8(30,n.flags),le.raw(e.buffer)}var hp=n=>{if(an.touch)try{navigator.vibrate?.(Math.min(60,n*5))}catch{}};function Jg(){let n=xt;!n?.mine||n.auto||!n.goAt||le.now()<n.goAt||le.now()-(n.putT||0)<2500||(n.putT=le.now(),Xh(n.t,n.mine),n.wrong=0,L("putback").hidden=!0,n.camYaw=null)}L("putback").onclick=Jg;var Kg=()=>{Mi=(Mi+1)%4,xt&&(xt.camYaw=null,li(["Chase camera","Close camera","Driver camera","TV cameras"][Mi],1100)),Zt.set("cam",Mi)};L("cam").onclick=Kg;var jg=n=>{let t=xt;if(!t)return;let e=t.cars.findIndex(i=>i.id===t.watch);t.watch=t.cars[(e+n+t.cars.length)%t.cars.length].id};L("prev").onclick=()=>jg(-1);L("next").onclick=()=>jg(1);mg(L("steer"),document.querySelector("#stick b"),L("gas"),L("brake"),L("boostb"));var Na={},ml=(n,t)=>{Na[n]!==t&&(Na[n]=t,L(n).textContent=t)},Hb=()=>{let n=navigator.getGamepads&&[...navigator.getGamepads()].some(t=>t?.connected);return an.touch?[pe.gas?"Throttle is automatic. Drag on the left to steer.":"Hold Throttle when the lights go green.","Drag anywhere on the left half to steer.","Pit when the tyre blocks turn red."]:n?["Hold the right trigger when the lights go green.","Steer with the left stick.","Left trigger brakes."]:[pe.gas?"Throttle is automatic.":"Hold the up arrow when the lights go green.","Steer with the left and right arrows.","Shift is boost. B calls a pit stop."]},Gb=new Mu(L("dial")),Vb=new bu(L("tyres"));function Wb(n,t,e,i,s){let r=Qo(t.speed),a=pe.man&&!an.touch&&s,o=a?Math.max(.08,Math.min(1,(t.speed-(n.gearN-1)*9)/24)):r.rpm,l=!i&&s;Gb.draw({u:t.speed,rpm:l?e.throttle*(.7+Math.random()*.08)+.1:o,gear:t.speed<-.5?"R":l||t.pit===3?"N":a?n.gearN:r.n,gas:s&&i?n.gas||0:s?e.throttle:t.flags&ki?0:1,brk:s&&i?n.brk||0:t.flags&ki?1:0,ers:s?t.ers:1,boost:t.flags&zh,flash:o>.95&&r.n<8&&!l})}function Qg(){let n=xt?.mine;if(!(!n||xt.auto||!xt.goAt||xt.done)&&!(n.pit>=2)){if(le.now()<xt.goAt)return yp();n.box=!n.box,n.pit=0,li(n.box?`Pitting this lap for ${rn[n.next].name.toLowerCase()} tyres`:"Stop cancelled",1800)}}function yp(){let n=xt?.mine;!n||xt.auto||xt.done||!xt.m.wm||(n.next=(n.next+1)%3,(!xt.goAt||le.now()<xt.goAt)&&(ns(n,n.next),xt.f.tyre(we,n.next),Fg(n.next)),xt.pk="")}L("pitbtn").onclick=n=>{n.target.closest("i")?yp():Qg()};function Xb(n,t){let e=n.mine,i=L("pitbtn");if(i.hidden=!t||!n.m.wm,!t||!e)return;n.m.wm&&Vb.draw(e.wt,e.temp,rn[e.ty]);let s=!n.goAt||le.now()<n.goAt,r=rn[e.next],a=s?"Start on":e.pit===3?`Stopped ${Math.max(0,e.hold).toFixed(1)}`:e.pit>=2?"Pit lane":e.box?"Pit this lap":"Pit for",o=a+e.next+(e.w>.75);if(o===n.pk)return;n.pk=o,i.textContent="",i.className=e.box||e.pit?"on":e.w>.75?"warn":"";let l=Ft("i","",r.name);l.style.setProperty("--t",r.color),i.append(Ft("span","",a),l),an.touch||i.append(Ft("kbd","",s?"T":"B"))}function qb(n,t,e,i,s,r){let a=n.ord.length?n.ord:n.cars.map(m=>[m.id,0,m.prog,0]),o=a.findIndex(m=>m[0]===t.id),l=a[o];Xb(n,r),ml("lap",n.m.practice?`Practice, lap ${(l?.[1]||0)+1}`:`Lap ${Math.min(n.m.laps,(l?.[1]||0)+1)} of ${n.m.laps}`),ml("now",n.done?Nn(n.done):s?Nn(i-n.goAt-(r?n.lapT:0)):"0:00.000"),L("now").className=n.cut?"bad":"",r||ml("who",`${n.done?"Watching":"Spectating"} ${t.name}`);let c=a[0],u=innerHeight<480||innerWidth<innerHeight,d=u?Math.max(0,Math.min(o-2,a.length-5)):0,h=u?d+5:99;if(a.forEach((m,g)=>{let x=n.rows[g],p=n.byId.get(m[0]);if(!x||!p)return;let v=m[4]?` +${m[4]}s`:"",S=n.m.practice?m[7]?Nn(m[7]):"No time":(p.flags&Jn?"Pit":m[3]?"Finished":g?"+"+(Math.max(0,c[2]-m[2])/Math.max(28,p.speed)).toFixed(1):"Leader")+v,M=g>=d&&g<h,w=rn[p===n.mine?p.ty:m[5]??1],b=m[0]+S+M+w.k;x.key!==b&&(x.key=b,x.n.textContent=g+1,x.s.textContent=p.name,x.q.textContent=S,x.q.className=v?"pen":"",x.y.textContent=n.m.wm?w.k:"",x.y.style.setProperty("--t",w.color),x.li.style.setProperty("--c",Xe[p.color]),x.li.className=p.id===n.mine?.id?"me":"",x.li.hidden=!M)}),n.closeAt&&!n.done&&r){let m=Math.ceil((n.closeAt-i)/1e3);m>=0&&m!==n.cs&&(m%10===0||m<=5)&&(n.cs=m,li(`Race closes in ${m}`,900))}let f="";if(r&&Zt.get("taught",0)<2){let m=n.hints||(n.hints=Hb()),g=i-n.goAt;f=!n.goAt||g<2500?n.goAt&&g>-5e3?m[0]:"":g<7500?m[1]:g<13e3?m[2]:"",g>13500&&!n.taught&&(n.taught=!0,Zt.set("taught",Zt.get("taught",0)+1))}Na.hint2!==f&&(f&&(L("hint2").textContent=f),Na.hint2=f,L("hint2").classList.toggle("on",!!f)),Yb(n,t)}var fl=null,ls=null;function tx(){let n=xt;if(!n?.t)return;let t=L("map"),e=Math.min(2,devicePixelRatio||1),i=t.getBoundingClientRect(),s=Math.max(80,i.width)*e;t.width=t.height=s,fl=document.createElement("canvas"),fl.width=fl.height=s;let r=fl.getContext("2d"),a=n.box,o=(s-34*e)/Math.max(a.w,a.h);ls={k:o,x:s/2-a.x*o,y:s/2-a.z*o,d:e};let l=()=>{r.beginPath();for(let c=0;c<n.t.n;c+=2)r.lineTo(n.t.x[c]*o+ls.x,n.t.z[c]*o+ls.y);r.closePath()};r.lineJoin="round",r.strokeStyle="#ffffff",r.lineWidth=3*e,l(),r.stroke()}function Yb(n,t){let e=L("map"),i=e.getContext("2d");i.clearRect(0,0,e.width,e.height),i.drawImage(fl,0,0);let s=(r,a)=>{i.beginPath(),i.arc(r.x*ls.k+ls.x,r.z*ls.k+ls.y,a*ls.d,0,7),i.fillStyle=Xe[r.color],i.fill(),i.lineWidth=1.5*ls.d,i.strokeStyle=r===t?"#fff":"#23252c",i.stroke()};for(let r of n.cars)r!==t&&s(r,4);s(t,6.5)}var Pa=null,Os="class";function ex(n){let t=xt;Pa=n,Sa(),as("results"),L("pause").open&&L("pause").close();let e=n.rows.findIndex(a=>a.id===we),i=n.rows[0],s=n.rows[e];L("winner").textContent=e===0?"You win":e>0?`You finished P${e+1}`:`${i.name} wins`;let r=n.rows.filter(a=>a.best).sort((a,o)=>a.best-o.best)[0];L("rsub").textContent=[`${t.m.name}, ${t.m.laps} lap${t.m.laps>1?"s":""}`,r&&`Fastest lap ${Nn(r.best)} by ${r.id===we?"you":r.name}`].filter(Boolean).join(". "),Os="class",Fn==="tour"&&jb(n),L("tabs").lastElementChild.hidden=Fn!=="tour",ax(),nx(),L("results").hidden=!1,L("putback").hidden=!0,t.done||(t.done=1),L("share").hidden=!hs.get(t.m.wall)}for(let n of L("tabs").children)n.onclick=()=>{Os=n.dataset.t,nx()};function nx(){if(Os==="tour")return Qb();let n=Pa,t=L("rbody");t.textContent="";for(let u of L("tabs").children)u.setAttribute("aria-checked",u.dataset.t===Os);let e=Math.min(...n.rows.filter(u=>u.best).map(u=>u.best)),i=n.rows[0].total,s=Math.max(...n.rows.map(u=>u.top||0)),r=u=>{let d=Ft("td","who"),h=Ft("i");return h.style.setProperty("--c",Xe[u.color]),d.append(h,Ft("b","",u.name)),d},a=u=>{let d=Ft("td","used");for(let h of u.used||[]){let f=Ft("u","",rn[h].k);f.style.setProperty("--t",rn[h].color),d.append(f)}return d},o=Ft("table",Os),l=Ft("tr"),c=(...u)=>u.forEach(d=>l.append(Ft("th","",d)));if(Os==="class")c("","Driver","Time","Penalty","Best lap","Tyres","Top speed","Started"),o.append(l),n.rows.forEach(u=>{let d=Ft("tr",u.id===we?"me":""),h=u.slot-u.pos,f=Ft("td",h>0?"up":h<0?"dn":"",`P${u.slot}${h?` ${h>0?"\u25B2":"\u25BC"}${Math.abs(h)}`:""}`);d.append(Ft("td","n",u.pos),r(u),Ft("td","",u.total?u.pos===1?Nn(u.total):`+${((u.total-i)/1e3).toFixed(3)}`:`Lap ${u.lap+1}, not finished`),Ft("td",u.pen?"pn":"",u.pen?`+${u.pen}s`:""),Ft("td",u.best===e?"purple":"",u.best?Nn(u.best):""),a(u),Ft("td",u.top===s?"purple":"",u.top?`${u.top} km/h`:""),f),o.append(d)});else if(Os==="laps"){c("Driver");let u=Math.max(1,...n.rows.map(d=>d.laps?.length||0));for(let d=0;d<u;d++)c(`Lap ${d+1}`);o.append(l);for(let d of n.rows){let h=Ft("tr",d.id===we?"me":"");h.append(r(d));for(let f=0;f<u;f++){let m=d.laps?.[f];h.append(Ft("td",m?m<0?"bad":m===e?"purple":m===d.best?"green":"":"",m?Nn(Math.abs(m)):""))}o.append(h)}}else{let u=n.rows.length,d=Math.max(1,...n.rows.map(S=>S.hist?.length||0)),h=900,f=46*u+30,m=S=>60+S/d*(h-240),g=S=>28+(S-1)*46,x="http://www.w3.org/2000/svg",p=(S,M,w)=>{let b=document.createElementNS(x,S);for(let _ in M)b.setAttribute(_,M[_]);return w!==void 0&&(b.textContent=w),b},v=p("svg",{viewBox:`0 0 ${h} ${f}`,class:"chart"});for(let S=0;S<=d;S++)v.append(p("line",{x1:m(S),x2:m(S),y1:10,y2:f-26,class:"gl"}),p("text",{x:m(S),y:f-4,"text-anchor":"middle",class:"ax"},S?d<12||S%2===0?`Lap ${S}`:"":"Grid"));for(let S of[...n.rows].reverse()){let M=[S.slot,...S.hist||[]],w=Xe[S.color];v.append(p("polyline",{points:M.map((b,_)=>`${m(_)},${g(b)}`).join(" "),stroke:w,class:S.id===we?"mine":""})),M.forEach((b,_)=>v.append(p("circle",{cx:m(_),cy:g(b),r:S.id===we?7:5,fill:w}))),v.append(p("text",{x:44,y:g(S.slot)+6,"text-anchor":"end"},S.slot),p("text",{x:m(M.length-1)+16,y:g(M[M.length-1])+6,class:S.id===we?"mt":""},S.name))}t.append(v);return}t.append(o)}var up=0,ix=()=>{let n=hs.get(xt?.m.wall),t=Pa?.rows.find(e=>e.id===we);for(let e of L("shape").children)e.setAttribute("aria-checked",+e.dataset.s===up);n&&hg(L("card"),uu(n),{name:n.name,head:t?`P${t.pos} of ${Pa.rows.length}`:`${Pa.rows[0].name} wins`,lines:[t?.best&&`Best lap ${Nn(t.best)}`,`${(n.len/1e3).toFixed(2)} km, ${n.corners} corners`,n.by?`Drawn by ${n.by}`:""].filter(Boolean)},!!up)};L("share").onclick=()=>{ix(),L("sharebox").showModal()};L("shareclose").onclick=()=>L("sharebox").close();for(let n of L("shape").children)n.onclick=()=>{up=+n.dataset.s,ix()};L("saveimg").onclick=()=>L("card").toBlob(n=>{let t=new File([n],"chalk-gp.png",{type:"image/png"});if(an.touch&&navigator.canShare?.({files:[t]}))return navigator.share({files:[t]}).catch(()=>{});let e=Ft("a");e.href=URL.createObjectURL(n),e.download="chalk-gp.png",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),4e3)},"image/png");L("copylink").onclick=async()=>{let n=hs.get(xt?.m.wall),t=Pa?.rows.find(i=>i.id===we);if(!n)return;let e=lg(ap+(ap.endsWith("/")?"":"/"),n,t?.best?{name:t.name,ms:t.best}:n.rec);try{await navigator.clipboard.writeText(e)}catch{let i=Ft("textarea");i.value=e,L("sharebox").append(i),i.select();let s=document.execCommand("copy");if(i.remove(),!s)return Sr("The browser blocked copying.")}Sr("Link copied. Send it to anyone who can open this site.")};addEventListener("keydown",n=>{n.target.matches?.("input")||(Ze.dataset.screen==="race"&&(n.key==="Escape"||n.code==="KeyP")&&!document.querySelector("dialog[open]")&&(n.preventDefault(),xp()),n.code==="KeyM"&&wr&&(pe.snd=!pe.snd,L("o-snd").checked=pe.snd,Ua(),Sr(pe.snd?"Sound on":"Sound off")))});document.addEventListener("visibilitychange",()=>{document.hidden?(He()&&xt&&!xt.show&&xt.ready&&L("results").hidden&&!L("pause").open&&xp(),Sa(),wa(!0)):(br=performance.now(),en.paused||wa(!1),wr&&!Un.open&&Un.ws?.readyState>1&&Un.connect(Un.hello))});function xl(){return Zt.get("level","quick")}var dp=()=>({laps:3,grid:8,time:"day",...Zt.get("rules",{}),pace:xl()}),$b=[["p1","day"],["p2","sunset"],["p4","rain"],["p3","day"],["p6","sunset"],["p5","dusk"]],Zb=["Okafor","Lindqvist","Tanaka","Haddad","Pires","Novak","Duval"],Pg=[10,8,6,5,4,3,2,1],Jb=n=>{let t={};for(let e of[...ga.map(i=>i.id),...n.map(i=>i.id)]){let i=Zt.get("rec."+e,null);i&&(t[e]=i)}return t};function Iu(n,t={}){Fn=n,wr&&vl(),le=zs,ks(!0),Fa(),Ze.classList.remove("show");let e=Au();zs.begin({name:fp(),color:Zt.get("color",null)??0},{extra:e,recs:Jb(e),rules:dp(),...t})}function Gs(){Fn="menu",zs.end(),Qn="",Rn=null,np(),xt&&!xt.show&&ks(!0),wr&&vl(),le=zs,L("results").hidden=!0,Gi("home"),Mp();let n=Zt.get("tour",null);L("tourline").textContent=n?.i?`Race ${n.i+1} of 6 is next`:"Six circuits, points for every finish",bp(!0)}var Pu=n=>{Iu(n,n==="prac"?{rules:{...dp(),grid:0,...Zt.get("rulesP",{}),kind:"practice",pace:xl()}}:n==="time"?{rules:{...dp(),laps:5,...Zt.get("rulesT",{}),grid:0,wear:"off",pens:!1,pace:xl()}}:{}),L("solobox").append(L("rules")),Hs="",Gi("lobby"),Kb()},Kb=()=>setTimeout(()=>Rn&&Da(),0);L("m-prac").onclick=()=>Pu("prac");L("name0").value=Zt.get("name","");L("name0").onchange=()=>{let n=L("name0").value.trim();Zt.set("name",n),L("name").value=n,Fa()};L("name0").onkeydown=n=>{n.key==="Enter"&&L("name0").blur()};L("m-quick").onclick=()=>Pu("quick");L("m-time").onclick=()=>Pu("time");L("m-friends").onclick=()=>Ng();L("m-draw").onclick=()=>{Iu("draw"),setTimeout(zg,0)};L("lobbyback").onclick=()=>{He()?Gs():le.send({t:"exit"})};L("tomenu").onclick=()=>{He()||vl(),Gs()};function sx(n,t){let e=Au(),i="m"+Date.now().toString(36);for(e.unshift({id:i,desc:"Your circuit",...n});e.length>12;)Zt.del("rec."+e.pop().id);Zt.set("mine",e),t&&Zt.set("rec."+i,{...t,color:7}),Iu("draw"),setTimeout(()=>{le.send({t:"vote",id:i}),le.send({t:"start"})},0)}L("forget").onclick=()=>{let n=pp()?.vote||Au()[0]?.id;Zt.set("mine",Au().filter(t=>t.id!==n)),Zt.del("rec."+n),Pu(Fn)};L("m-tour").onclick=()=>{let n=Zt.get("tour",null);(!n||n.i>=6)&&Zt.set("tour",{i:0,pts:{}}),rx()};function rx(){let n=Zt.get("tour",{i:0,pts:{}}),[t,e]=$b[n.i];Iu("tour",{roster:Zb,rules:{laps:3,grid:8,time:e,pace:xl()}}),setTimeout(()=>{le.send({t:"vote",id:t}),le.send({t:"start"})},0)}function jb(n){let t=Zt.get("tour",{i:0,pts:{}});if(!xt.scored){xt.scored=!0;for(let e of n.rows){let i=e.id===we?"*":e.name;t.pts[i]=(t.pts[i]||0)+(Pg[e.pos-1]||0)}if(t.i++,t.last=Object.fromEntries(n.rows.map(e=>[e.id===we?"*":e.name,Pg[e.pos-1]||0])),Zt.set("tour",t),xt.tour=t,t.i>=6){let e=Object.entries(t.pts).sort((i,s)=>s[1]-i[1])[0][0];L("winner").textContent=e==="*"?"You win the tour":`${e} wins the tour`,Os="tour"}}}function Qb(){let n=xt.tour,t=L("rbody"),e=Ft("table","class"),i=Ft("tr");t.textContent="";for(let s of L("tabs").children)s.setAttribute("aria-checked",s.dataset.t==="tour");for(let s of["","Driver","This race","Points"])i.append(Ft("th","",s));e.append(i),Object.entries(n.pts).sort((s,r)=>r[1]-s[1]).forEach(([s,r],a)=>{let o=Ft("tr",s==="*"?"me":""),l=Ft("td","who");l.append(Ft("b","",s==="*"?fp():s)),o.append(Ft("td","n",a+1),l,Ft("td","",`+${n.last[s]||0}`),Ft("td","",r)),e.append(o)}),t.append(e)}function ax(){let n=Fn==="tour"&&xt?.tour;L("nextrace").hidden=!n,L("nextrace").textContent=n&&n.i>=6?"New tour":"Next race",L("rematch").classList.toggle("go",!n),Fn==="tour"&&(L("rematch").hidden=L("tolobby").hidden=!0),L("tomenu").textContent=He()?"Main menu":"Leave",L("rwait").textContent=He()?n&&n.i<6?`Race ${n.i} of 6 done`:"":L("rwait").textContent}L("nextrace").onclick=()=>{xt.tour.i>=6&&Zt.set("tour",{i:0,pts:{}}),rx()};function Mp(){let n=[["t-gas","gas","Auto throttle"],["t-snd","snd","Sound"],["t-mus","mus","Music"]];for(let[t,e,i]of n)L(t).textContent=`${i}: ${pe[e]?"on":"off"}`,L(t).setAttribute("aria-pressed",pe[e]),L("o-"+e).checked=pe[e];for(let t of L("level").children)t.setAttribute("aria-checked",t.dataset.v===xl())}for(let n of["gas","snd","mus"])L("t-"+n).onclick=()=>{pe[n]=!pe[n],Ua()};for(let n of L("level").children)n.onclick=()=>{Zt.set("level",n.dataset.v),Mp()};L("t-more").onclick=Cu;if(Mg){let n=Mg;L("m-dare").hidden=!1,L("m-draw").classList.remove("go"),L("m-dare").children[0].textContent=`Race ${n.name}`,L("m-dare").children[1].textContent=n.rec?`${n.rec.name} set ${Nn(n.rec.ms)}. Your turn.`:"Someone sent you this circuit.",L("m-dare").onclick=()=>{history.replaceState(null,"",location.pathname+location.hash),L("m-dare").hidden=!0,L("m-draw").classList.add("go"),sx({name:n.name.slice(0,18),env:zo.includes(n.env)?n.env:"country",pts:n.pts,flip:n.flip,start:n.start,desc:"From a challenge"},n.rec)}}var tS=matchMedia("(prefers-reduced-motion:reduce)").matches,La=new Jo(n=>eS(n));function bp(){if(tS||xt?.show)return;ks(!0);let n=ga[Math.random()*ga.length|0];La.begin({name:"",color:9},{watch:!0,rules:{laps:10,grid:8,pace:"quick",time:["rain","rain","sunset","day"][Math.random()*4|0]}}),setTimeout(()=>{La.send({t:"vote",id:n.id}),La.send({t:"start"})},30)}function eS(n){n.t==="race"?nS(n):xt?.show&&(n.t==="go"?xt.goAt=n.at:n.t==="snap"?Zg(n.v):n.t==="ord"?xt.ord=n.o:n.t==="results"&&La.send({t:"restart"}))}async function nS(n){if(xt&&!xt.show)return;if(xt?.show){let s=xt;xt=null,$g(s)}let t=xt={m:n,show:!0,cars:[],byId:new Map,mine:null,goAt:0,ord:[],ready:!1};try{await document.fonts.load("700 40px 'Barlow Condensed'")}catch{}if(await dl(60),xt!==t)return;let e=t.t=Qh(n.track);n.showLine=!1,Wg();for(let s of n.cars){let r=Rs(s.id);Object.assign(r,{name:s.name,color:s.color,bot:!0,ex:0,ez:0,eyaw:0,snap:null}),Wo(e,r,s.slot),t.cars.push(r),t.byId.set(s.id,r)}let i=se.tier==="high"?"mid":se.tier;t.w=Uf(e,n,i,se.tier==="high"||se.tier==="mid"&&!an.touch),Qe.toneMappingExposure=t.w.pal.exp,t.env=i==="low"?null:Xg(t.w),t.f=new rl(t.w.scene,n.cars,i,t.w.pal,t.env?.texture,n.time==="rain");for(let s of t.f.items.values())s.tag.material.opacity=0;t.cam=null,t.ready=!0,La.send({t:"loaded"}),Ze.classList.add("show"),br=performance.now(),gl||(gl=!0,requestAnimationFrame(Ru))}function iS(n,t,e,i){let s=Ze.dataset.screen;if(s!=="home"&&s!=="hall")return;let r=n.t,a=n.byId.get(n.ord[1]?.[0]??n.cars[0].id)||n.cars[0],o=r.n,l=n.cam;Yg(n,a,t,i),n.shot.kind==="halo"&&(n.shot.at-=9e3),innerWidth>900?re.setViewOffset(innerWidth,innerHeight,-innerWidth*.17,0,innerWidth,innerHeight):re.clearViewOffset(),n.w.scene.fog.near=n.w.pal.fog[0],n.w.scene.fog.far=n.w.pal.fog[1];for(let c of n.cars)n.f.pose(c.id,c,t,re,!0);n.f.end(t,Qe.domElement.height*.9),n.w.follow(a,re),n.w.time(i/1e3),qg(n,a,t,!1),re.clearViewOffset()}{let n=new URLSearchParams(location.search).get("r");n?(history.replaceState(null,"",location.pathname+location.hash),Ng(n)):Gs()}location.hash==="#debug"&&(window.__dbg={setCam:n=>{Mi=n,xt&&(xt.camYaw=null)},board:Ke,booth:jf,opt:pe,assist:pf,AIDS:Dg,get G(){return xt},perf:se,get R3(){return Qe},cam3:re,input:an,snd:cu,showResults:ex,clock:en,get mode(){return Fn},get net(){return le}});
