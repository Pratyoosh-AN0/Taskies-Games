var S1=Object.create;var Tf=Object.defineProperty;var w1=Object.getOwnPropertyDescriptor;var E1=Object.getOwnPropertyNames;var T1=Object.getPrototypeOf,A1=Object.prototype.hasOwnProperty;var R1=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},Rm=(n,t)=>{for(var e in t)Tf(n,e,{get:t[e],enumerable:!0})},C1=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of E1(t))!A1.call(n,s)&&s!==e&&Tf(n,s,{get:()=>t[s],enumerable:!(i=w1(t,s))||i.enumerable});return n};var I1=(n,t,e)=>(e=n!=null?S1(T1(n)):{},C1(t||!n||!n.__esModule?Tf(e,"default",{value:n,enumerable:!0}):e,n));var qg=R1((Wg,Xg)=>{var Vg=(function(){var n=function(v,y){var M=236,w=17,S=v,_=e[y],b=null,E=0,T=null,P=[],L={},N=function(V,Z){E=S*4+17,b=(function(W){for(var q=new Array(W),at=0;at<W;at+=1){q[at]=new Array(W);for(var It=0;It<W;It+=1)q[at][It]=null}return q})(E),B(0,0),B(E-7,0),B(0,E-7),Y(),nt(),rt(V,Z),S>=7&&lt(V),T==null&&(T=Vt(S,_,P)),ft(T,Z)},B=function(V,Z){for(var W=-1;W<=7;W+=1)if(!(V+W<=-1||E<=V+W))for(var q=-1;q<=7;q+=1)Z+q<=-1||E<=Z+q||(0<=W&&W<=6&&(q==0||q==6)||0<=q&&q<=6&&(W==0||W==6)||2<=W&&W<=4&&2<=q&&q<=4?b[V+W][Z+q]=!0:b[V+W][Z+q]=!1)},H=function(){for(var V=0,Z=0,W=0;W<8;W+=1){N(!0,W);var q=s.getLostPoint(L);(W==0||V>q)&&(V=q,Z=W)}return Z},nt=function(){for(var V=8;V<E-8;V+=1)b[V][6]==null&&(b[V][6]=V%2==0);for(var Z=8;Z<E-8;Z+=1)b[6][Z]==null&&(b[6][Z]=Z%2==0)},Y=function(){for(var V=s.getPatternPosition(S),Z=0;Z<V.length;Z+=1)for(var W=0;W<V.length;W+=1){var q=V[Z],at=V[W];if(b[q][at]==null)for(var It=-2;It<=2;It+=1)for(var Tt=-2;Tt<=2;Tt+=1)It==-2||It==2||Tt==-2||Tt==2||It==0&&Tt==0?b[q+It][at+Tt]=!0:b[q+It][at+Tt]=!1}},lt=function(V){for(var Z=s.getBCHTypeNumber(S),W=0;W<18;W+=1){var q=!V&&(Z>>W&1)==1;b[Math.floor(W/3)][W%3+E-8-3]=q}for(var W=0;W<18;W+=1){var q=!V&&(Z>>W&1)==1;b[W%3+E-8-3][Math.floor(W/3)]=q}},rt=function(V,Z){for(var W=_<<3|Z,q=s.getBCHTypeInfo(W),at=0;at<15;at+=1){var It=!V&&(q>>at&1)==1;at<6?b[at][8]=It:at<8?b[at+1][8]=It:b[E-15+at][8]=It}for(var at=0;at<15;at+=1){var It=!V&&(q>>at&1)==1;at<8?b[8][E-at-1]=It:at<9?b[8][15-at-1+1]=It:b[8][15-at-1]=It}b[E-8][8]=!V},ft=function(V,Z){for(var W=-1,q=E-1,at=7,It=0,Tt=s.getMaskFunction(Z),Pt=E-1;Pt>0;Pt-=2)for(Pt==6&&(Pt-=1);;){for(var jt=0;jt<2;jt+=1)if(b[q][Pt-jt]==null){var dt=!1;It<V.length&&(dt=(V[It]>>>at&1)==1);var pt=Tt(q,Pt-jt);pt&&(dt=!dt),b[q][Pt-jt]=dt,at-=1,at==-1&&(It+=1,at=7)}if(q+=W,q<0||E<=q){q-=W,W=-W;break}}},Ct=function(V,Z){for(var W=0,q=0,at=0,It=new Array(Z.length),Tt=new Array(Z.length),Pt=0;Pt<Z.length;Pt+=1){var jt=Z[Pt].dataCount,dt=Z[Pt].totalCount-jt;q=Math.max(q,jt),at=Math.max(at,dt),It[Pt]=new Array(jt);for(var pt=0;pt<It[Pt].length;pt+=1)It[Pt][pt]=255&V.getBuffer()[pt+W];W+=jt;var bt=s.getErrorCorrectPolynomial(dt),Ut=a(It[Pt],bt.getLength()-1),Dt=Ut.mod(bt);Tt[Pt]=new Array(bt.getLength()-1);for(var pt=0;pt<Tt[Pt].length;pt+=1){var $t=pt+Dt.getLength()-Tt[Pt].length;Tt[Pt][pt]=$t>=0?Dt.getAt($t):0}}for(var ee=0,pt=0;pt<Z.length;pt+=1)ee+=Z[pt].totalCount;for(var be=new Array(ee),xe=0,pt=0;pt<q;pt+=1)for(var Pt=0;Pt<Z.length;Pt+=1)pt<It[Pt].length&&(be[xe]=It[Pt][pt],xe+=1);for(var pt=0;pt<at;pt+=1)for(var Pt=0;Pt<Z.length;Pt+=1)pt<Tt[Pt].length&&(be[xe]=Tt[Pt][pt],xe+=1);return be},Vt=function(V,Z,W){for(var q=o.getRSBlocks(V,Z),at=l(),It=0;It<W.length;It+=1){var Tt=W[It];at.put(Tt.getMode(),4),at.put(Tt.getLength(),s.getLengthInBits(Tt.getMode(),V)),Tt.write(at)}for(var Pt=0,It=0;It<q.length;It+=1)Pt+=q[It].dataCount;if(at.getLengthInBits()>Pt*8)throw"code length overflow. ("+at.getLengthInBits()+">"+Pt*8+")";for(at.getLengthInBits()+4<=Pt*8&&at.put(0,4);at.getLengthInBits()%8!=0;)at.putBit(!1);for(;!(at.getLengthInBits()>=Pt*8||(at.put(M,8),at.getLengthInBits()>=Pt*8));)at.put(w,8);return Ct(at,q)};L.addData=function(V,Z){Z=Z||"Byte";var W=null;switch(Z){case"Numeric":W=c(V);break;case"Alphanumeric":W=u(V);break;case"Byte":W=f(V);break;case"Kanji":W=h(V);break;default:throw"mode:"+Z}P.push(W),T=null},L.isDark=function(V,Z){if(V<0||E<=V||Z<0||E<=Z)throw V+","+Z;return b[V][Z]},L.getModuleCount=function(){return E},L.make=function(){if(S<1){for(var V=1;V<40;V++){for(var Z=o.getRSBlocks(V,_),W=l(),q=0;q<P.length;q++){var at=P[q];W.put(at.getMode(),4),W.put(at.getLength(),s.getLengthInBits(at.getMode(),V)),at.write(W)}for(var It=0,q=0;q<Z.length;q++)It+=Z[q].dataCount;if(W.getLengthInBits()<=It*8)break}S=V}N(!1,H())},L.createTableTag=function(V,Z){V=V||2,Z=typeof Z>"u"?V*4:Z;var W="";W+='<table style="',W+=" border-width: 0px; border-style: none;",W+=" border-collapse: collapse;",W+=" padding: 0px; margin: "+Z+"px;",W+='">',W+="<tbody>";for(var q=0;q<L.getModuleCount();q+=1){W+="<tr>";for(var at=0;at<L.getModuleCount();at+=1)W+='<td style="',W+=" border-width: 0px; border-style: none;",W+=" border-collapse: collapse;",W+=" padding: 0px; margin: 0px;",W+=" width: "+V+"px;",W+=" height: "+V+"px;",W+=" background-color: ",W+=L.isDark(q,at)?"#000000":"#ffffff",W+=";",W+='"/>';W+="</tr>"}return W+="</tbody>",W+="</table>",W},L.createSvgTag=function(V,Z,W,q){var at={};typeof arguments[0]=="object"&&(at=arguments[0],V=at.cellSize,Z=at.margin,W=at.alt,q=at.title),V=V||2,Z=typeof Z>"u"?V*4:Z,W=typeof W=="string"?{text:W}:W||{},W.text=W.text||null,W.id=W.text?W.id||"qrcode-description":null,q=typeof q=="string"?{text:q}:q||{},q.text=q.text||null,q.id=q.text?q.id||"qrcode-title":null;var It=L.getModuleCount()*V+Z*2,Tt,Pt,jt,dt,pt="",bt;for(bt="l"+V+",0 0,"+V+" -"+V+",0 0,-"+V+"z ",pt+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',pt+=at.scalable?"":' width="'+It+'px" height="'+It+'px"',pt+=' viewBox="0 0 '+It+" "+It+'" ',pt+=' preserveAspectRatio="xMinYMin meet"',pt+=q.text||W.text?' role="img" aria-labelledby="'+ae([q.id,W.id].join(" ").trim())+'"':"",pt+=">",pt+=q.text?'<title id="'+ae(q.id)+'">'+ae(q.text)+"</title>":"",pt+=W.text?'<description id="'+ae(W.id)+'">'+ae(W.text)+"</description>":"",pt+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',pt+='<path d="',jt=0;jt<L.getModuleCount();jt+=1)for(dt=jt*V+Z,Tt=0;Tt<L.getModuleCount();Tt+=1)L.isDark(jt,Tt)&&(Pt=Tt*V+Z,pt+="M"+Pt+","+dt+bt);return pt+='" stroke="transparent" fill="black"/>',pt+="</svg>",pt},L.createDataURL=function(V,Z){V=V||2,Z=typeof Z>"u"?V*4:Z;var W=L.getModuleCount()*V+Z*2,q=Z,at=W-Z;return m(W,W,function(It,Tt){if(q<=It&&It<at&&q<=Tt&&Tt<at){var Pt=Math.floor((It-q)/V),jt=Math.floor((Tt-q)/V);return L.isDark(jt,Pt)?0:1}else return 1})},L.createImgTag=function(V,Z,W){V=V||2,Z=typeof Z>"u"?V*4:Z;var q=L.getModuleCount()*V+Z*2,at="";return at+="<img",at+=' src="',at+=L.createDataURL(V,Z),at+='"',at+=' width="',at+=q,at+='"',at+=' height="',at+=q,at+='"',W&&(at+=' alt="',at+=ae(W),at+='"'),at+="/>",at};var ae=function(V){for(var Z="",W=0;W<V.length;W+=1){var q=V.charAt(W);switch(q){case"<":Z+="&lt;";break;case">":Z+="&gt;";break;case"&":Z+="&amp;";break;case'"':Z+="&quot;";break;default:Z+=q;break}}return Z},ut=function(V){var Z=1;V=typeof V>"u"?Z*2:V;var W=L.getModuleCount()*Z+V*2,q=V,at=W-V,It,Tt,Pt,jt,dt,pt={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},bt={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},Ut="";for(It=0;It<W;It+=2){for(Pt=Math.floor((It-q)/Z),jt=Math.floor((It+1-q)/Z),Tt=0;Tt<W;Tt+=1)dt="\u2588",q<=Tt&&Tt<at&&q<=It&&It<at&&L.isDark(Pt,Math.floor((Tt-q)/Z))&&(dt=" "),q<=Tt&&Tt<at&&q<=It+1&&It+1<at&&L.isDark(jt,Math.floor((Tt-q)/Z))?dt+=" ":dt+="\u2588",Ut+=V<1&&It+1>=at?bt[dt]:pt[dt];Ut+=`
`}return W%2&&V>0?Ut.substring(0,Ut.length-W-1)+Array(W+1).join("\u2580"):Ut.substring(0,Ut.length-1)};return L.createASCII=function(V,Z){if(V=V||1,V<2)return ut(Z);V-=1,Z=typeof Z>"u"?V*2:Z;var W=L.getModuleCount()*V+Z*2,q=Z,at=W-Z,It,Tt,Pt,jt,dt=Array(V+1).join("\u2588\u2588"),pt=Array(V+1).join("  "),bt="",Ut="";for(It=0;It<W;It+=1){for(Pt=Math.floor((It-q)/V),Ut="",Tt=0;Tt<W;Tt+=1)jt=1,q<=Tt&&Tt<at&&q<=It&&It<at&&L.isDark(Pt,Math.floor((Tt-q)/V))&&(jt=0),Ut+=jt?dt:pt;for(Pt=0;Pt<V;Pt+=1)bt+=Ut+`
`}return bt.substring(0,bt.length-1)},L.renderTo2dContext=function(V,Z){Z=Z||2;for(var W=L.getModuleCount(),q=0;q<W;q++)for(var at=0;at<W;at++)V.fillStyle=L.isDark(q,at)?"black":"white",V.fillRect(q*Z,at*Z,Z,Z)},L};n.stringToBytesFuncs={default:function(v){for(var y=[],M=0;M<v.length;M+=1){var w=v.charCodeAt(M);y.push(w&255)}return y}},n.stringToBytes=n.stringToBytesFuncs.default,n.createStringToBytes=function(v,y){var M=(function(){for(var S=x(v),_=function(){var nt=S.read();if(nt==-1)throw"eof";return nt},b=0,E={};;){var T=S.read();if(T==-1)break;var P=_(),L=_(),N=_(),B=String.fromCharCode(T<<8|P),H=L<<8|N;E[B]=H,b+=1}if(b!=y)throw b+" != "+y;return E})(),w=63;return function(S){for(var _=[],b=0;b<S.length;b+=1){var E=S.charCodeAt(b);if(E<128)_.push(E);else{var T=M[S.charAt(b)];typeof T=="number"?(T&255)==T?_.push(T):(_.push(T>>>8),_.push(T&255)):_.push(w)}}return _}};var t={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},e={L:1,M:0,Q:3,H:2},i={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},s=(function(){var v=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],y=1335,M=7973,w=21522,S={},_=function(b){for(var E=0;b!=0;)E+=1,b>>>=1;return E};return S.getBCHTypeInfo=function(b){for(var E=b<<10;_(E)-_(y)>=0;)E^=y<<_(E)-_(y);return(b<<10|E)^w},S.getBCHTypeNumber=function(b){for(var E=b<<12;_(E)-_(M)>=0;)E^=M<<_(E)-_(M);return b<<12|E},S.getPatternPosition=function(b){return v[b-1]},S.getMaskFunction=function(b){switch(b){case i.PATTERN000:return function(E,T){return(E+T)%2==0};case i.PATTERN001:return function(E,T){return E%2==0};case i.PATTERN010:return function(E,T){return T%3==0};case i.PATTERN011:return function(E,T){return(E+T)%3==0};case i.PATTERN100:return function(E,T){return(Math.floor(E/2)+Math.floor(T/3))%2==0};case i.PATTERN101:return function(E,T){return E*T%2+E*T%3==0};case i.PATTERN110:return function(E,T){return(E*T%2+E*T%3)%2==0};case i.PATTERN111:return function(E,T){return(E*T%3+(E+T)%2)%2==0};default:throw"bad maskPattern:"+b}},S.getErrorCorrectPolynomial=function(b){for(var E=a([1],0),T=0;T<b;T+=1)E=E.multiply(a([1,r.gexp(T)],0));return E},S.getLengthInBits=function(b,E){if(1<=E&&E<10)switch(b){case t.MODE_NUMBER:return 10;case t.MODE_ALPHA_NUM:return 9;case t.MODE_8BIT_BYTE:return 8;case t.MODE_KANJI:return 8;default:throw"mode:"+b}else if(E<27)switch(b){case t.MODE_NUMBER:return 12;case t.MODE_ALPHA_NUM:return 11;case t.MODE_8BIT_BYTE:return 16;case t.MODE_KANJI:return 10;default:throw"mode:"+b}else if(E<41)switch(b){case t.MODE_NUMBER:return 14;case t.MODE_ALPHA_NUM:return 13;case t.MODE_8BIT_BYTE:return 16;case t.MODE_KANJI:return 12;default:throw"mode:"+b}else throw"type:"+E},S.getLostPoint=function(b){for(var E=b.getModuleCount(),T=0,P=0;P<E;P+=1)for(var L=0;L<E;L+=1){for(var N=0,B=b.isDark(P,L),H=-1;H<=1;H+=1)if(!(P+H<0||E<=P+H))for(var nt=-1;nt<=1;nt+=1)L+nt<0||E<=L+nt||H==0&&nt==0||B==b.isDark(P+H,L+nt)&&(N+=1);N>5&&(T+=3+N-5)}for(var P=0;P<E-1;P+=1)for(var L=0;L<E-1;L+=1){var Y=0;b.isDark(P,L)&&(Y+=1),b.isDark(P+1,L)&&(Y+=1),b.isDark(P,L+1)&&(Y+=1),b.isDark(P+1,L+1)&&(Y+=1),(Y==0||Y==4)&&(T+=3)}for(var P=0;P<E;P+=1)for(var L=0;L<E-6;L+=1)b.isDark(P,L)&&!b.isDark(P,L+1)&&b.isDark(P,L+2)&&b.isDark(P,L+3)&&b.isDark(P,L+4)&&!b.isDark(P,L+5)&&b.isDark(P,L+6)&&(T+=40);for(var L=0;L<E;L+=1)for(var P=0;P<E-6;P+=1)b.isDark(P,L)&&!b.isDark(P+1,L)&&b.isDark(P+2,L)&&b.isDark(P+3,L)&&b.isDark(P+4,L)&&!b.isDark(P+5,L)&&b.isDark(P+6,L)&&(T+=40);for(var lt=0,L=0;L<E;L+=1)for(var P=0;P<E;P+=1)b.isDark(P,L)&&(lt+=1);var rt=Math.abs(100*lt/E/E-50)/5;return T+=rt*10,T},S})(),r=(function(){for(var v=new Array(256),y=new Array(256),M=0;M<8;M+=1)v[M]=1<<M;for(var M=8;M<256;M+=1)v[M]=v[M-4]^v[M-5]^v[M-6]^v[M-8];for(var M=0;M<255;M+=1)y[v[M]]=M;var w={};return w.glog=function(S){if(S<1)throw"glog("+S+")";return y[S]},w.gexp=function(S){for(;S<0;)S+=255;for(;S>=256;)S-=255;return v[S]},w})();function a(v,y){if(typeof v.length>"u")throw v.length+"/"+y;var M=(function(){for(var S=0;S<v.length&&v[S]==0;)S+=1;for(var _=new Array(v.length-S+y),b=0;b<v.length-S;b+=1)_[b]=v[b+S];return _})(),w={};return w.getAt=function(S){return M[S]},w.getLength=function(){return M.length},w.multiply=function(S){for(var _=new Array(w.getLength()+S.getLength()-1),b=0;b<w.getLength();b+=1)for(var E=0;E<S.getLength();E+=1)_[b+E]^=r.gexp(r.glog(w.getAt(b))+r.glog(S.getAt(E)));return a(_,0)},w.mod=function(S){if(w.getLength()-S.getLength()<0)return w;for(var _=r.glog(w.getAt(0))-r.glog(S.getAt(0)),b=new Array(w.getLength()),E=0;E<w.getLength();E+=1)b[E]=w.getAt(E);for(var E=0;E<S.getLength();E+=1)b[E]^=r.gexp(r.glog(S.getAt(E))+_);return a(b,0).mod(S)},w}var o=(function(){var v=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],y=function(S,_){var b={};return b.totalCount=S,b.dataCount=_,b},M={},w=function(S,_){switch(_){case e.L:return v[(S-1)*4+0];case e.M:return v[(S-1)*4+1];case e.Q:return v[(S-1)*4+2];case e.H:return v[(S-1)*4+3];default:return}};return M.getRSBlocks=function(S,_){var b=w(S,_);if(typeof b>"u")throw"bad rs block @ typeNumber:"+S+"/errorCorrectionLevel:"+_;for(var E=b.length/3,T=[],P=0;P<E;P+=1)for(var L=b[P*3+0],N=b[P*3+1],B=b[P*3+2],H=0;H<L;H+=1)T.push(y(N,B));return T},M})(),l=function(){var v=[],y=0,M={};return M.getBuffer=function(){return v},M.getAt=function(w){var S=Math.floor(w/8);return(v[S]>>>7-w%8&1)==1},M.put=function(w,S){for(var _=0;_<S;_+=1)M.putBit((w>>>S-_-1&1)==1)},M.getLengthInBits=function(){return y},M.putBit=function(w){var S=Math.floor(y/8);v.length<=S&&v.push(0),w&&(v[S]|=128>>>y%8),y+=1},M},c=function(v){var y=t.MODE_NUMBER,M=v,w={};w.getMode=function(){return y},w.getLength=function(b){return M.length},w.write=function(b){for(var E=M,T=0;T+2<E.length;)b.put(S(E.substring(T,T+3)),10),T+=3;T<E.length&&(E.length-T==1?b.put(S(E.substring(T,T+1)),4):E.length-T==2&&b.put(S(E.substring(T,T+2)),7))};var S=function(b){for(var E=0,T=0;T<b.length;T+=1)E=E*10+_(b.charAt(T));return E},_=function(b){if("0"<=b&&b<="9")return b.charCodeAt(0)-48;throw"illegal char :"+b};return w},u=function(v){var y=t.MODE_ALPHA_NUM,M=v,w={};w.getMode=function(){return y},w.getLength=function(_){return M.length},w.write=function(_){for(var b=M,E=0;E+1<b.length;)_.put(S(b.charAt(E))*45+S(b.charAt(E+1)),11),E+=2;E<b.length&&_.put(S(b.charAt(E)),6)};var S=function(_){if("0"<=_&&_<="9")return _.charCodeAt(0)-48;if("A"<=_&&_<="Z")return _.charCodeAt(0)-65+10;switch(_){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+_}};return w},f=function(v){var y=t.MODE_8BIT_BYTE,M=v,w=n.stringToBytes(v),S={};return S.getMode=function(){return y},S.getLength=function(_){return w.length},S.write=function(_){for(var b=0;b<w.length;b+=1)_.put(w[b],8)},S},h=function(v){var y=t.MODE_KANJI,M=v,w=n.stringToBytesFuncs.SJIS;if(!w)throw"sjis not supported.";(function(b,E){var T=w(b);if(T.length!=2||(T[0]<<8|T[1])!=E)throw"sjis not supported."})("\u53CB",38726);var S=w(v),_={};return _.getMode=function(){return y},_.getLength=function(b){return~~(S.length/2)},_.write=function(b){for(var E=S,T=0;T+1<E.length;){var P=(255&E[T])<<8|255&E[T+1];if(33088<=P&&P<=40956)P-=33088;else if(57408<=P&&P<=60351)P-=49472;else throw"illegal char at "+(T+1)+"/"+P;P=(P>>>8&255)*192+(P&255),b.put(P,13),T+=2}if(T<E.length)throw"illegal char at "+(T+1)},_},d=function(){var v=[],y={};return y.writeByte=function(M){v.push(M&255)},y.writeShort=function(M){y.writeByte(M),y.writeByte(M>>>8)},y.writeBytes=function(M,w,S){w=w||0,S=S||M.length;for(var _=0;_<S;_+=1)y.writeByte(M[_+w])},y.writeString=function(M){for(var w=0;w<M.length;w+=1)y.writeByte(M.charCodeAt(w))},y.toByteArray=function(){return v},y.toString=function(){var M="";M+="[";for(var w=0;w<v.length;w+=1)w>0&&(M+=","),M+=v[w];return M+="]",M},y},p=function(){var v=0,y=0,M=0,w="",S={},_=function(E){w+=String.fromCharCode(b(E&63))},b=function(E){if(!(E<0)){if(E<26)return 65+E;if(E<52)return 97+(E-26);if(E<62)return 48+(E-52);if(E==62)return 43;if(E==63)return 47}throw"n:"+E};return S.writeByte=function(E){for(v=v<<8|E&255,y+=8,M+=1;y>=6;)_(v>>>y-6),y-=6},S.flush=function(){if(y>0&&(_(v<<6-y),v=0,y=0),M%3!=0)for(var E=3-M%3,T=0;T<E;T+=1)w+="="},S.toString=function(){return w},S},x=function(v){var y=v,M=0,w=0,S=0,_={};_.read=function(){for(;S<8;){if(M>=y.length){if(S==0)return-1;throw"unexpected end of file./"+S}var E=y.charAt(M);if(M+=1,E=="=")return S=0,-1;if(E.match(/^\s$/))continue;w=w<<6|b(E.charCodeAt(0)),S+=6}var T=w>>>S-8&255;return S-=8,T};var b=function(E){if(65<=E&&E<=90)return E-65;if(97<=E&&E<=122)return E-97+26;if(48<=E&&E<=57)return E-48+52;if(E==43)return 62;if(E==47)return 63;throw"c:"+E};return _},g=function(v,y){var M=v,w=y,S=new Array(v*y),_={};_.setPixel=function(P,L,N){S[L*M+P]=N},_.write=function(P){P.writeString("GIF87a"),P.writeShort(M),P.writeShort(w),P.writeByte(128),P.writeByte(0),P.writeByte(0),P.writeByte(0),P.writeByte(0),P.writeByte(0),P.writeByte(255),P.writeByte(255),P.writeByte(255),P.writeString(","),P.writeShort(0),P.writeShort(0),P.writeShort(M),P.writeShort(w),P.writeByte(0);var L=2,N=E(L);P.writeByte(L);for(var B=0;N.length-B>255;)P.writeByte(255),P.writeBytes(N,B,255),B+=255;P.writeByte(N.length-B),P.writeBytes(N,B,N.length-B),P.writeByte(0),P.writeString(";")};var b=function(P){var L=P,N=0,B=0,H={};return H.write=function(nt,Y){if(nt>>>Y)throw"length over";for(;N+Y>=8;)L.writeByte(255&(nt<<N|B)),Y-=8-N,nt>>>=8-N,B=0,N=0;B=nt<<N|B,N=N+Y},H.flush=function(){N>0&&L.writeByte(B)},H},E=function(P){for(var L=1<<P,N=(1<<P)+1,B=P+1,H=T(),nt=0;nt<L;nt+=1)H.add(String.fromCharCode(nt));H.add(String.fromCharCode(L)),H.add(String.fromCharCode(N));var Y=d(),lt=b(Y);lt.write(L,B);var rt=0,ft=String.fromCharCode(S[rt]);for(rt+=1;rt<S.length;){var Ct=String.fromCharCode(S[rt]);rt+=1,H.contains(ft+Ct)?ft=ft+Ct:(lt.write(H.indexOf(ft),B),H.size()<4095&&(H.size()==1<<B&&(B+=1),H.add(ft+Ct)),ft=Ct)}return lt.write(H.indexOf(ft),B),lt.write(N,B),lt.flush(),Y.toByteArray()},T=function(){var P={},L=0,N={};return N.add=function(B){if(N.contains(B))throw"dup key:"+B;P[B]=L,L+=1},N.size=function(){return L},N.indexOf=function(B){return P[B]},N.contains=function(B){return typeof P[B]<"u"},N};return _},m=function(v,y,M){for(var w=g(v,y),S=0;S<y;S+=1)for(var _=0;_<v;_+=1)w.setPixel(_,S,M(_,S));var b=d();w.write(b);for(var E=p(),T=b.toByteArray(),P=0;P<T.length;P+=1)E.writeByte(T[P]);return E.flush(),"data:image/gif;base64,"+E};return n})();(function(){Vg.stringToBytesFuncs["UTF-8"]=function(n){function t(e){for(var i=[],s=0;s<e.length;s++){var r=e.charCodeAt(s);r<128?i.push(r):r<2048?i.push(192|r>>6,128|r&63):r<55296||r>=57344?i.push(224|r>>12,128|r>>6&63,128|r&63):(s++,r=65536+((r&1023)<<10|e.charCodeAt(s)&1023),i.push(240|r>>18,128|r>>12&63,128|r>>6&63,128|r&63))}return i}return t(n)}})();(function(n){typeof define=="function"&&define.amd?define([],n):typeof Wg=="object"&&(Xg.exports=n())})(function(){return Vg})});var v0=0,dd=1,_0=2;var br=1,y0=2,Ea=3,Gi=0,An=1,xn=2,Sr=0,Ta=1,cs=2,pd=3,md=4,M0=5;var wr=100,b0=101,S0=102,w0=103,E0=104,T0=200,A0=201,R0=202,C0=203,gd=204,xd=205,I0=206,P0=207,L0=208,D0=209,N0=210,U0=211,F0=212,O0=213,B0=214,Wc=0,Xc=1,qc=2,ha=3,Yc=4,$c=5,Zc=6,Jc=7,ol=0,k0=1,z0=2,Vi=0,vd=1,_d=2,yd=3,ll=4,Md=5,bd=6,Sd=7;var wd=300,hs=301,Os=302,cl=303,hl=304,ua=1e3,Di=1001,Kc=1002,tn=1003,Ph=1004;var Ed=1005;var Un=1006,H0=1007;var Er=1008;var Vn=1009,Td=1010,Ad=1011,Aa=1012,Lh=1013,ei=1014,ni=1015,On=1016,Dh=1017,Nh=1018,Tr=1020,Rd=35902,Cd=35899,Id=1021,Pd=1022,Si=1023,Fi=1026,Wi=1027,Uh=1028,Fh=1029,Bs=1030,Oh=1031;var Bh=1033,ul=33776,fl=33777,dl=33778,pl=33779,kh=35840,zh=35841,Hh=35842,Gh=35843,Vh=36196,Wh=37492,Xh=37496,qh=37488,Yh=37489,ml=37490,$h=37491,Zh=37808,Jh=37809,Kh=37810,jh=37811,Qh=37812,tu=37813,eu=37814,nu=37815,iu=37816,su=37817,ru=37818,au=37819,ou=37820,lu=37821,cu=36492,hu=36494,uu=36495,fu=36283,du=36284,gl=36285,pu=36286;var Eo=2300,jc=2301,Gc=2302,nd=2303,id=2400,sd=2401,rd=2402;var G0=3200;var Ra=0,V0=1,us="",sn="srgb",To="srgb-linear",Ao="linear",ze="srgb";var Vc=7680;var W0=519,X0=512,q0=513,Y0=514,Ld=515,$0=516,Z0=517,Dd=518,Nd=519,Ud=35044,ks=35048;var Fd="300 es",hi=2e3,fa=2001;function P1(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var L1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(L1.Float16Array=Float16Array);function D1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ro(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function J0(){let n=Ro("canvas");return n.style.display="block",n}var Cm={},da=null;function Co(...n){let t="THREE."+n.shift();da?da("log",t,...n):console.log(t,...n)}function K0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function _e(...n){n=K0(n);let t="THREE."+n.shift();if(da)da("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ve(...n){n=K0(n);let t="THREE."+n.shift();if(da)da("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ui(...n){let t=n.join(" ");t in Cm||(Cm[t]=!0,_e(...n))}function j0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Q0={[Wc]:Wc,[qc]:Zc,[Yc]:Yc,[ha]:$c,[Xc]:Xc,[Zc]:qc,[Jc]:Jc,[$c]:ha},Oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Af=Math.PI/180,Qc=180/Math.PI;function zs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[e&63|128]+Rn[e>>8&255]+"-"+Rn[e>>16&255]+Rn[e>>24&255]+Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]).toLowerCase()}function Ae(n,t,e){return Math.max(t,Math.min(e,n))}function N1(n,t){return(n%t+t)%t}function Rf(n,t,e){return(1-e)*n+e*t}function mu(n){return Math.pow(2,Math.floor(Math.log2(n)))}function gu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tg(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=gu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function eg(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=gu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Gd=class Gd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Gd.prototype.isVector2=!0;var yt=Gd,En=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],h=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(f!==x||l!==h||c!==d||u!==p){let g=l*h+c*d+u*p+f*x;g<0&&(h=-h,d=-d,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),y=Math.sin(v);m=Math.sin(m*v)/y,o=Math.sin(o*v)/y,l=l*m+h*o,c=c*m+d*o,u=u*m+p*o,f=f*m+x*o}else{l=l*m+h*o,c=c*m+d*o,u=u*m+p*o,f=f*m+x*o;let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[a],h=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+u*f+l*d-c*h,t[e+1]=l*p+u*h+c*f-o*d,t[e+2]=c*p+u*d+o*h-l*f,t[e+3]=u*p-o*f-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),f=o(r/2),h=l(i/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:_e("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=i+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vd=class Vd{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Im.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Im.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*u,this.y=i+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Cf.copy(this).projectOnVector(t),this.sub(Cf)}reflect(t){return this.sub(Cf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vd.prototype.isVector3=!0;var O=Vd,Cf=new O,Im=new En,Wd=class Wd{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],p=i[8],x=s[0],g=s[3],m=s[6],v=s[1],y=s[4],M=s[7],w=s[2],S=s[5],_=s[8];return r[0]=a*x+o*v+l*w,r[3]=a*g+o*y+l*S,r[6]=a*m+o*M+l*_,r[1]=c*x+u*v+f*w,r[4]=c*g+u*y+f*S,r[7]=c*m+u*M+f*_,r[2]=h*x+d*v+p*w,r[5]=h*g+d*y+p*S,r[8]=h*m+d*M+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,h=o*l-u*r,d=c*r-a*l,p=e*f+i*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(s*c-u*i)*x,t[2]=(o*i-s*a)*x,t[3]=h*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(If.makeScale(t,e)),this}rotate(t){return ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(If.makeRotation(-t)),this}translate(t,e){return ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(If.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Wd.prototype.isMatrix3=!0;var Se=Wd,If=new Se,Pm=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lm=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function U1(){let n={enabled:!0,workingColorSpace:To,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ze&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ze&&(s.r=ca(s.r),s.g=ca(s.g),s.b=ca(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===us?Ao:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[To]:{primaries:t,whitePoint:i,transfer:Ao,toXYZ:Pm,fromXYZ:Lm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:i,transfer:ze,toXYZ:Pm,fromXYZ:Lm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),n}var Ne=U1();function rs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ca(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Xr,th=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Xr===void 0&&(Xr=Ro("canvas")),Xr.width=t.width,Xr.height=t.height;let s=Xr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Xr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ro("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=rs(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(rs(e[i]/255)*255):e[i]=rs(e[i]);return{data:e,width:t.width,height:t.height}}else return _e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},F1=0,pa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:F1++}),this.uuid=zs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Pf(s[a].image)):r.push(Pf(s[a]))}else r=Pf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Pf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?th.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(_e("Texture: Unable to serialize Texture."),{})}var O1=0,Lf=new O,Fn=class n extends Oi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Di,s=Di,r=Un,a=Er,o=Si,l=Vn,c=n.DEFAULT_ANISOTROPY,u=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:O1++}),this.uuid=zs(),this.name="",this.source=new pa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lf).x}get height(){return this.source.getSize(Lf).y}get depth(){return this.source.getSize(Lf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){_e(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){_e(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ua:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case Kc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ua:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case Kc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=wd;Fn.DEFAULT_ANISOTROPY=1;var Xd=class Xd{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ae(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(d+1)/2,w=(m+1)/2,S=(u+h)/4,_=(f+x)/4,b=(p+g)/4;return y>M&&y>w?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=S/i,r=_/i):M>w?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=S/s,r=b/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=_/r,s=b/r),this.set(i,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(f-x)/v,this.z=(h-u)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this.w=Ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this.w=Ae(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xd.prototype.isVector4=!0;var Ge=Xd,eh=class extends Oi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ge(0,0,t,e),this.scissorTest=!1,this.viewport=new Ge(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Fn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new pa(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends eh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Io=class extends Fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var nh=class extends Fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ih=class Ih{constructor(t,e,i,s,r,a,o,l,c,u,f,h,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,f,h,d,p,x,g)}set(t,e,i,s,r,a,o,l,c,u,f,h,d,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=h,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ih().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/qr.setFromMatrixColumn(t,0).length(),r=1/qr.setFromMatrixColumn(t,1).length(),a=1/qr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=a*u,d=a*f,p=o*u,x=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=h-x*c,e[9]=-o*l,e[2]=x-h*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,d=l*f,p=c*u,x=c*f;e[0]=h+x*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=d*o-p,e[6]=x+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,d=l*f,p=c*u,x=c*f;e[0]=h-x*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*u,e[9]=x-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,d=a*f,p=o*u,x=o*f;e[0]=l*u,e[4]=p*c-d,e[8]=h*c+x,e[1]=l*f,e[5]=x*c+h,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*u,e[4]=x-h*f,e[8]=p*f+d,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*f+p,e[10]=h-x*f}else if(t.order==="XZY"){let h=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+x,e[5]=a*u,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*u,e[10]=x*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(B1,t,k1)}lookAt(t,e,i){let s=this.elements;return $n.subVectors(t,e),$n.lengthSq()===0&&($n.z=1),$n.normalize(),Ts.crossVectors(i,$n),Ts.lengthSq()===0&&(Math.abs(i.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),Ts.crossVectors(i,$n)),Ts.normalize(),oc.crossVectors($n,Ts),s[0]=Ts.x,s[4]=oc.x,s[8]=$n.x,s[1]=Ts.y,s[5]=oc.y,s[9]=$n.y,s[2]=Ts.z,s[6]=oc.z,s[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],p=i[2],x=i[6],g=i[10],m=i[14],v=i[3],y=i[7],M=i[11],w=i[15],S=s[0],_=s[4],b=s[8],E=s[12],T=s[1],P=s[5],L=s[9],N=s[13],B=s[2],H=s[6],nt=s[10],Y=s[14],lt=s[3],rt=s[7],ft=s[11],Ct=s[15];return r[0]=a*S+o*T+l*B+c*lt,r[4]=a*_+o*P+l*H+c*rt,r[8]=a*b+o*L+l*nt+c*ft,r[12]=a*E+o*N+l*Y+c*Ct,r[1]=u*S+f*T+h*B+d*lt,r[5]=u*_+f*P+h*H+d*rt,r[9]=u*b+f*L+h*nt+d*ft,r[13]=u*E+f*N+h*Y+d*Ct,r[2]=p*S+x*T+g*B+m*lt,r[6]=p*_+x*P+g*H+m*rt,r[10]=p*b+x*L+g*nt+m*ft,r[14]=p*E+x*N+g*Y+m*Ct,r[3]=v*S+y*T+M*B+w*lt,r[7]=v*_+y*P+M*H+w*rt,r[11]=v*b+y*L+M*nt+w*ft,r[15]=v*E+y*N+M*Y+w*Ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15],v=l*d-c*h,y=o*d-c*f,M=o*h-l*f,w=a*d-c*u,S=a*h-l*u,_=a*f-o*u;return e*(x*v-g*y+m*M)-i*(p*v-g*w+m*S)+s*(p*y-x*w+m*_)-r*(p*M-x*S+g*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=e*o-i*a,y=e*l-s*a,M=e*c-r*a,w=i*l-s*o,S=i*c-r*o,_=s*c-r*l,b=u*x-f*p,E=u*g-h*p,T=u*m-d*p,P=f*g-h*x,L=f*m-d*x,N=h*m-d*g,B=v*N-y*L+M*P+w*T-S*E+_*b;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/B;return t[0]=(o*N-l*L+c*P)*H,t[1]=(s*L-i*N-r*P)*H,t[2]=(x*_-g*S+m*w)*H,t[3]=(h*S-f*_-d*w)*H,t[4]=(l*T-a*N-c*E)*H,t[5]=(e*N-s*T+r*E)*H,t[6]=(g*M-p*_-m*y)*H,t[7]=(u*_-h*M+d*y)*H,t[8]=(a*L-o*T+c*b)*H,t[9]=(i*T-e*L-r*b)*H,t[10]=(p*S-x*M+m*v)*H,t[11]=(f*M-u*S-d*v)*H,t[12]=(o*E-a*P-l*b)*H,t[13]=(e*P-i*E+s*b)*H,t[14]=(x*y-p*w-g*v)*H,t[15]=(u*w-f*y+h*v)*H,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,h=r*c,d=r*u,p=r*f,x=a*u,g=a*f,m=o*f,v=l*c,y=l*u,M=l*f,w=i.x,S=i.y,_=i.z;return s[0]=(1-(x+m))*w,s[1]=(d+M)*w,s[2]=(p-y)*w,s[3]=0,s[4]=(d-M)*S,s[5]=(1-(h+m))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(p+y)*_,s[9]=(g-v)*_,s[10]=(1-(h+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=qr.set(s[0],s[1],s[2]).length(),o=qr.set(s[4],s[5],s[6]).length(),l=qr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),xi.copy(this);let c=1/a,u=1/o,f=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=u,xi.elements[5]*=u,xi.elements[6]*=u,xi.elements[8]*=f,xi.elements[9]*=f,xi.elements[10]*=f,e.setFromRotationMatrix(xi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=hi,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(i-s),h=(e+t)/(e-t),d=(i+s)/(i-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===hi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===fa)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=hi,l=!1){let c=this.elements,u=2/(e-t),f=2/(i-s),h=-(e+t)/(e-t),d=-(i+s)/(i-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===hi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===fa)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ih.prototype.isMatrix4=!0;var ue=Ih,qr=new O,xi=new ue,B1=new O(0,0,0),k1=new O(1,1,1),Ts=new O,oc=new O,$n=new O,Dm=new ue,Nm=new En,Jn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ae(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:_e("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Dm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dm,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nm.setFromEuler(this),this.setFromQuaternion(Nm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var Po=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},z1=0,Um=new O,Yr=new En,ts=new ue,lc=new O,uo=new O,H1=new O,G1=new En,Fm=new O(1,0,0),Om=new O(0,1,0),Bm=new O(0,0,1),km={type:"added"},V1={type:"removed"},$r={type:"childadded",child:null},Df={type:"childremoved",child:null},Nf=!0,Uf=!0,Tn=class n extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:z1++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new O,e=new Jn,i=new En,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new Se}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=Nf,this.matrixWorldAutoUpdate=Uf,this.matrixWorldNeedsUpdate=!1,this.layers=new Po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Yr.setFromAxisAngle(t,e),this.quaternion.multiply(Yr),this}rotateOnWorldAxis(t,e){return Yr.setFromAxisAngle(t,e),this.quaternion.premultiply(Yr),this}rotateX(t){return this.rotateOnAxis(Fm,t)}rotateY(t){return this.rotateOnAxis(Om,t)}rotateZ(t){return this.rotateOnAxis(Bm,t)}translateOnAxis(t,e){return Um.copy(t).applyQuaternion(this.quaternion),this.position.add(Um.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fm,t)}translateY(t){return this.translateOnAxis(Om,t)}translateZ(t){return this.translateOnAxis(Bm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?lc.copy(t):lc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(uo,lc,this.up):ts.lookAt(lc,uo,this.up),this.quaternion.setFromRotationMatrix(ts),s&&(ts.extractRotation(s.matrixWorld),Yr.setFromRotationMatrix(ts),this.quaternion.premultiply(Yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(km),$r.child=t,this.dispatchEvent($r),$r.child=null):ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(V1),Df.child=t,this.dispatchEvent(Df),Df.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ts.multiply(t.parent.matrixWorld)),t.applyMatrix4(ts),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(km),$r.child=t,this.dispatchEvent($r),$r.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,t,H1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,G1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nf}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nf=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uf=t}};Tn.DEFAULT_UP=new O(0,1,0);var Ni=class extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},W1={type:"move"},ma=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(W1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ni;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ng={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},hr={h:0,s:0,l:0};function Ff(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Yt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ne.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ne.workingColorSpace){if(t=N1(t,1),e=Ae(e,0,1),i=Ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ff(a,r,t+1/3),this.g=Ff(a,r,t),this.b=Ff(a,r,t-1/3)}return Ne.colorSpaceToWorking(this,s),this}setStyle(t,e=sn){function i(r){r!==void 0&&parseFloat(r)<1&&_e("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:_e("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);_e("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let i=ng[t.toLowerCase()];return i!==void 0?this.setHex(i,e):_e("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}copyLinearToSRGB(t){return this.r=ca(t.r),this.g=ca(t.g),this.b=ca(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return Ne.workingToColorSpace(Cn.copy(this),t),Math.round(Ae(Cn.r*255,0,255))*65536+Math.round(Ae(Cn.g*255,0,255))*256+Math.round(Ae(Cn.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ne.workingColorSpace){Ne.workingToColorSpace(Cn.copy(this),e);let i=Cn.r,s=Cn.g,r=Cn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Ne.workingColorSpace){return Ne.workingToColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=sn){Ne.workingToColorSpace(Cn.copy(this),t);let e=Cn.r,i=Cn.g,s=Cn.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(hr),vi.s===0&&(vi.h=hr.h),hr.s===0&&(hr.h=vi.h);let i=Rf(vi.h,hr.h,e),s=Rf(vi.s,hr.s,e),r=Rf(vi.l,hr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Yt;Yt.NAMES=ng;var Lo=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Yt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},as=class extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},_i=new O,es=new O,Of=new O,ns=new O,Zr=new O,Jr=new O,zm=new O,Bf=new O,kf=new O,zf=new O,Hf=new Ge,Gf=new Ge,Vf=new Ge,ga=class n{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),_i.subVectors(t,e),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){_i.subVectors(s,e),es.subVectors(i,e),Of.subVectors(t,e);let a=_i.dot(_i),o=_i.dot(es),l=_i.dot(Of),c=es.dot(es),u=es.dot(Of),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,p=(a*u-o*l)*h;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,ns)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ns.x),l.addScaledVector(a,ns.y),l.addScaledVector(o,ns.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Hf.setScalar(0),Gf.setScalar(0),Vf.setScalar(0),Hf.fromBufferAttribute(t,e),Gf.fromBufferAttribute(t,i),Vf.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Hf,r.x),a.addScaledVector(Gf,r.y),a.addScaledVector(Vf,r.z),a}static isFrontFacing(t,e,i,s){return _i.subVectors(i,e),es.subVectors(t,e),_i.cross(es).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),es.subVectors(this.a,this.b),_i.cross(es).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Zr.subVectors(s,i),Jr.subVectors(r,i),Bf.subVectors(t,i);let l=Zr.dot(Bf),c=Jr.dot(Bf);if(l<=0&&c<=0)return e.copy(i);kf.subVectors(t,s);let u=Zr.dot(kf),f=Jr.dot(kf);if(u>=0&&f<=u)return e.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(Zr,a);zf.subVectors(t,r);let d=Zr.dot(zf),p=Jr.dot(zf);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(Jr,o);let g=u*p-d*f;if(g<=0&&f-u>=0&&d-p>=0)return zm.subVectors(r,s),o=(f-u)/(f-u+(d-p)),e.copy(s).addScaledVector(zm,o);let m=1/(g+x+h);return a=x*m,o=h*m,e.copy(i).addScaledVector(Zr,a).addScaledVector(Jr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bi=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,yi):yi.fromBufferAttribute(r,a),yi.applyMatrix4(t.matrixWorld),this.expandByPoint(yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),cc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),cc.copy(i.boundingBox)),cc.applyMatrix4(t.matrixWorld),this.union(cc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,yi),yi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(fo),hc.subVectors(this.max,fo),Kr.subVectors(t.a,fo),jr.subVectors(t.b,fo),Qr.subVectors(t.c,fo),!Wf(X1,Kr,jr,Qr,hc)))return!1;As.subVectors(jr,Kr),Rs.subVectors(Qr,jr),ur.subVectors(Kr,Qr);let e=[0,-As.z,As.y,0,-Rs.z,Rs.y,0,-ur.z,ur.y,As.z,0,-As.x,Rs.z,0,-Rs.x,ur.z,0,-ur.x,-As.y,As.x,0,-Rs.y,Rs.x,0,-ur.y,ur.x,0];return Wf(e,Kr,jr,Qr,hc)?(uc.crossVectors(As,Rs),e=[uc.x,uc.y,uc.z],Wf(e,Kr,jr,Qr,hc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(is),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},is=[new O,new O,new O,new O,new O,new O,new O,new O],yi=new O,cc=new Bi,Kr=new O,jr=new O,Qr=new O,As=new O,Rs=new O,ur=new O,fo=new O,hc=new O,uc=new O,fr=new O,X1=[1,0,0,0,1,0,0,0,1];function Wf(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){fr.fromArray(n,r);let o=s.x*Math.abs(fr.x)+s.y*Math.abs(fr.y)+s.z*Math.abs(fr.z),l=t.dot(fr),c=e.dot(fr),u=i.dot(fr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var on=new O,fc=new yt,q1=0,Je=class extends Oi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:q1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ud,this.updateRanges=[],this.gpuType=ni,this.version=0,this._normalizationScale=t!==void 0?gu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)fc.fromBufferAttribute(this,e),fc.applyMatrix3(t),this.setXY(e,fc.x,fc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):tg(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):eg(t,this.array)}};var Do=class extends Je{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var No=class extends Je{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var he=class extends Je{constructor(t,e,i){super(new Float32Array(t),e,i)}},Y1=new Bi,po=new O,Xf=new O,ki=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Y1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;po.subVectors(t,this.center);let e=po.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(po,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(po.copy(t.center).add(Xf)),this.expandByPoint(po.copy(t.center).sub(Xf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$1=0,ci=new ue,qf=new Tn,ta=new O,Zn=new Bi,mo=new Bi,Pi=new O,dc=new O,pc=new O,Ue=class n extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$1++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(P1(t)?No:Do)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Se().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ci.makeRotationFromQuaternion(t),this.applyMatrix4(ci),this}rotateX(t){return ci.makeRotationX(t),this.applyMatrix4(ci),this}rotateY(t){return ci.makeRotationY(t),this.applyMatrix4(ci),this}rotateZ(t){return ci.makeRotationZ(t),this.applyMatrix4(ci),this}translate(t,e,i){return ci.makeTranslation(t,e,i),this.applyMatrix4(ci),this}scale(t,e,i){return ci.makeScale(t,e,i),this.applyMatrix4(ci),this}lookAt(t){return qf.lookAt(t),qf.updateMatrix(),this.applyMatrix4(qf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ta).negate(),this.translate(ta.x,ta.y,ta.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new he(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&_e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(dc.addVectors(this.boundingBox.min,Zn.min),pc.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(dc),this.boundingBox.expandByPoint(pc)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(Zn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];mo.setFromBufferAttribute(o),this.morphTargetsRelative?(dc.addVectors(Zn.min,mo.min),pc.addVectors(Zn.max,mo.max),Zn.expandByPoint(dc),Zn.expandByPoint(pc)):(Zn.expandByPoint(mo.min),Zn.expandByPoint(mo.max))}Zn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Pi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Pi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Pi.fromBufferAttribute(o,c),l&&(ta.fromBufferAttribute(t,c),Pi.add(ta)),s=Math.max(s,i.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Je(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let E=0;E<i.count;E++)o[E]=new O,l[E]=new O;let u=new O,f=new O,h=new O,d=new yt,p=new yt,x=new yt,g=new O,m=new O;function v(E,T,P){c[E]=c[T]=c[P]=1,u.fromBufferAttribute(i,E),f.fromBufferAttribute(i,T),h.fromBufferAttribute(i,P),d.fromBufferAttribute(r,E),p.fromBufferAttribute(r,T),x.fromBufferAttribute(r,P),f.sub(u),h.sub(u),p.sub(d),x.sub(d);let L=1/(p.x*x.y-x.x*p.y);isFinite(L)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(L),m.copy(h).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(L),o[E].add(g),o[T].add(g),o[P].add(g),l[E].add(m),l[T].add(m),l[P].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let E=0,T=y.length;E<T;++E){let P=y[E],L=P.start,N=P.count;for(let B=L,H=Math.min(t.count,L+N);B<H;B+=3)v(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let M=new O,w=new O,S=new O,_=new O;function b(E){S.fromBufferAttribute(s,E),_.copy(S);let T=o[E];M.copy(T),M.sub(S.multiplyScalar(S.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),w.crossVectors(_,T);let L=w.dot(l[E])<0?-1:1;a.setXYZW(E,M.x,M.y,M.z,L)}for(let E=0,T=i.count;E<T;++E)c[E]&&b(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,u=new O,f=new O;if(t)for(let h=0,d=t.count;h<d;h+=3){let p=t.getX(h+0),x=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Pi.fromBufferAttribute(t,e),Pi.normalize(),t.setXYZ(e,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let m=0;m<u;m++)h[p++]=c[d++]}return new Je(h,u,f)}if(this.index===null)return _e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=t(h,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ih=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ud,this.updateRanges=[],this.version=0,this.uuid=zs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Hm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Hm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Hm(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=zs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Nn=new O,Uo=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?gu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix4(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Nn.fromBufferAttribute(this,e),Nn.applyNormalMatrix(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Nn.fromBufferAttribute(this,e),Nn.transformDirection(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Co("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Co("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):tg(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):eg(t,this.data.array)}},Yf=new O,Z1=new O,J1=new Se,Mi=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Yf.subVectors(i,e).cross(Z1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Yf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||J1.getNormalMatrix(t),s=this.coplanarPoint(Yf).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},K1=0,Kn=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:K1++}),this.uuid=zs(),this.name="",this.type="Material",this.blending=Ta,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gd,this.blendDst=xd,this.blendEquation=wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=ha,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=W0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vc,this.stencilZFail=Vc,this.stencilZPass=Vc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){_e(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){_e(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Mi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new yt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},xa=class extends Kn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ea,go=new O,na=new O,ia=new O,sa=new yt,xo=new yt,ig=new ue,mc=new O,vo=new O,gc=new O,Gm=new yt,$f=new yt,Vm=new yt,Fo=class extends Tn{constructor(t=new xa){if(super(),this.isSprite=!0,this.type="Sprite",ea===void 0){ea=new Ue;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ih(e,5);ea.setIndex([0,1,2,0,2,3]),ea.setAttribute("position",new Uo(i,3,0,!1)),ea.setAttribute("uv",new Uo(i,2,3,!1))}this.geometry=ea,this.material=t,this.center=new yt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),na.setFromMatrixScale(this.matrixWorld),ig.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ia.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&na.multiplyScalar(-ia.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;xc(mc.set(-.5,-.5,0),ia,a,na,s,r),xc(vo.set(.5,-.5,0),ia,a,na,s,r),xc(gc.set(.5,.5,0),ia,a,na,s,r),Gm.set(0,0),$f.set(1,0),Vm.set(1,1);let o=t.ray.intersectTriangle(mc,vo,gc,!1,go);if(o===null&&(xc(vo.set(-.5,.5,0),ia,a,na,s,r),$f.set(0,1),o=t.ray.intersectTriangle(mc,gc,vo,!1,go),o===null))return;let l=t.ray.origin.distanceTo(go);l<t.near||l>t.far||e.push({distance:l,point:go.clone(),uv:ga.getInterpolation(go,mc,vo,gc,Gm,$f,Vm,new yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function xc(n,t,e,i,s,r){sa.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(xo.x=r*sa.x-s*sa.y,xo.y=s*sa.x+r*sa.y):xo.copy(sa),n.copy(t),n.x+=xo.x,n.y+=xo.y,n.applyMatrix4(ig)}var ss=new O,Zf=new O,vc=new O,_c=new O,va=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ss)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ss.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ss.copy(this.origin).addScaledVector(this.direction,e),ss.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Zf.copy(t).add(e).multiplyScalar(.5),vc.copy(e).sub(t).normalize(),_c.copy(this.origin).sub(Zf);let r=t.distanceTo(e)*.5,a=-this.direction.dot(vc),o=_c.dot(this.direction),l=-_c.dot(vc),c=_c.lengthSq(),u=Math.abs(1-a*a),f,h,d,p;if(u>0)if(f=a*l-o,h=a*o-l,p=r*u,f>=0)if(h>=-p)if(h<=p){let x=1/u;f*=x,h*=x,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Zf).addScaledVector(vc,h),d}intersectSphere(t,e){if(t.radius<0)return null;ss.subVectors(t.center,this.origin);let i=ss.dot(this.direction),s=ss.dot(ss)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ss)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-a.x,h=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=i.x-a.x,v=i.y-a.y,y=i.z-a.z,M=Math.abs(l),w=Math.abs(c),S=Math.abs(u),_,b,E,T,P,L,N,B,H,nt,Y,lt;if(M>=w&&M>=S?(E=l,L=f,H=p,lt=m,l>=0?(_=c,b=u,T=h,P=d,N=x,B=g,nt=v,Y=y):(_=u,b=c,T=d,P=h,N=g,B=x,nt=y,Y=v)):w>=S?(E=c,L=h,H=x,lt=v,c>=0?(_=u,b=l,T=d,P=f,N=g,B=p,nt=y,Y=m):(_=l,b=u,T=f,P=d,N=p,B=g,nt=m,Y=y)):(E=u,L=d,H=g,lt=y,u>=0?(_=l,b=c,T=f,P=h,N=p,B=x,nt=m,Y=v):(_=c,b=l,T=h,P=f,N=x,B=p,nt=v,Y=m)),E===0)return null;let rt=_/E,ft=b/E,Ct=1/E,Vt=T-rt*L,ae=P-ft*L,ut=N-rt*H,V=B-ft*H,Z=nt-rt*lt,W=Y-ft*lt,q=Z*V-W*ut,at=Vt*W-ae*Z,It=ut*ae-V*Vt;if(s){if(q<0||at<0||It<0)return null}else if((q<0||at<0||It<0)&&(q>0||at>0||It>0))return null;let Tt=q+at+It;if(Tt===0)return null;let Pt=Ct*(q*L+at*H+It*lt);return(Tt>0?Pt<0:Pt>0)?null:this.at(Pt/Tt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mn=class extends Kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Wm=new ue,dr=new va,yc=new ki,Xm=new O,Mc=new O,bc=new O,Sc=new O,qm=new O,Ym=new O,$m=new O,wc=new yt,Ec=new yt,Tc=new yt,Jf=new Ge,Ac=new Ge,Zm=new O,Rc=new O,Oe=class extends Tn{constructor(t=new Ue,e=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ac.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(Jf.fromBufferAttribute(a[c],e),o?Ac.addScaledVector(Jf,f):Ac.addScaledVector(Jf.sub(i),f))}i.add(Ac)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yc.copy(i.boundingSphere),yc.applyMatrix4(r),dr.copy(t.ray).recast(t.near),!(yc.containsPoint(dr.origin)===!1&&(dr.intersectSphere(yc,Xm)===null||dr.origin.distanceToSquared(Xm)>(t.far-t.near)**2))&&(Wm.copy(r).invert(),dr.copy(t.ray).applyMatrix4(Wm),!(i.boundingBox!==null&&dr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,dr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),y=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=v,w=y;M<w;M+=3){let S=o.getX(M),_=o.getX(M+1),b=o.getX(M+2);s=Cc(this,m,t,i,c,u,f,S,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=o.getX(g),y=o.getX(g+1),M=o.getX(g+2);s=Cc(this,a,t,i,c,u,f,v,y,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=v,w=y;M<w;M+=3){let S=M,_=M+1,b=M+2;s=Cc(this,m,t,i,c,u,f,S,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=g,y=g+1,M=g+2;s=Cc(this,a,t,i,c,u,f,v,y,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function j1(n,t,e,i,s,r,a,o){let l;if(t.side===An?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Gi,o),l===null)return null;Rc.copy(o),Rc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Rc);return c<e.near||c>e.far?null:{distance:c,point:Rc.clone(),object:n}}function Cc(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Mc),n.getVertexAttribute("position",l,bc),n.getVertexAttribute("position",c,Sc);let u=j1(n,t,e,i,Mc,bc,Sc,Zm);if(u){let f=new O;ga.getBarycoord(Zm,Mc,bc,Sc,f),s&&(n.getVertexAttribute("uv",o,wc),n.getVertexAttribute("uv",l,Ec),n.getVertexAttribute("uv",c,Tc),u.uv=new yt().addScaledVector(wc,f.x).addScaledVector(Ec,f.y).addScaledVector(Tc,f.z)),r&&(n.getVertexAttribute("uv1",o,wc),n.getVertexAttribute("uv1",l,Ec),n.getVertexAttribute("uv1",c,Tc),u.uv1=new yt().addScaledVector(wc,f.x).addScaledVector(Ec,f.y).addScaledVector(Tc,f.z)),a&&(n.getVertexAttribute("normal",o,qm),n.getVertexAttribute("normal",l,Ym),n.getVertexAttribute("normal",c,$m),u.normal=new O().addScaledVector(qm,f.x).addScaledVector(Ym,f.y).addScaledVector($m,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new O,materialIndex:0};ga.getNormal(Mc,bc,Sc,h.normal),u.face=h,u.barycoord=f}return u}var Oo=class extends Fn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=tn,u=tn,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mr=class extends Je{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ra=new ue,Jm=new ue,Ic=[],Km=new Bi,Q1=new ue,_o=new Oe,yo=new ki,zi=class extends Oe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Q1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ra),Km.copy(t.boundingBox).applyMatrix4(ra),this.boundingBox.union(Km)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ra),yo.copy(t.boundingSphere).applyMatrix4(ra),this.boundingSphere.union(yo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(_o.geometry=this.geometry,_o.material=this.material,_o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yo.copy(this.boundingSphere),yo.applyMatrix4(i),t.ray.intersectsSphere(yo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ra),Jm.multiplyMatrices(i,ra),_o.matrixWorld=Jm,_o.raycast(t,Ic);for(let a=0,o=Ic.length;a<o;a++){let l=Ic[a];l.instanceId=r,l.object=this,e.push(l)}Ic.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Oo(new Float32Array(s*this.count),s,this.count,Uh,ni));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},pr=new ki,tv=new yt(.5,.5),Pc=new O,Is=class{constructor(t=new Mi,e=new Mi,i=new Mi,s=new Mi,r=new Mi,a=new Mi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=hi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],y=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-a,d-u,m-p,w-v).normalize(),s[1].setComponents(c+a,d+u,m+p,w+v).normalize(),s[2].setComponents(c+o,d+f,m+x,w+y).normalize(),s[3].setComponents(c-o,d-f,m-x,w-y).normalize(),i)s[4].setComponents(l,h,g,M).normalize(),s[5].setComponents(c-l,d-h,m-g,w-M).normalize();else if(s[4].setComponents(c-l,d-h,m-g,w-M).normalize(),e===hi)s[5].setComponents(c+l,d+h,m+g,w+M).normalize();else if(e===fa)s[5].setComponents(l,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(t){pr.center.set(0,0,0);let e=tv.distanceTo(t.center);return pr.radius=.7071067811865476+e,pr.applyMatrix4(t.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Pc.x=s.normal.x>0?t.max.x:t.min.x,Pc.y=s.normal.y>0?t.max.y:t.min.y,Pc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Pc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jm=new ue,sh=class n{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];jm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Is),i[s].setFromProjectionMatrix(jm,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Is),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var rh=class extends Kn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ah=new O,oh=new O,Qm=new ue,Mo=new va,Lc=new ki,Kf=new O,t0=new O,lh=class extends Tn{constructor(t=new Ue,e=new rh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ah.fromBufferAttribute(e,s-1),oh.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ah.distanceTo(oh);t.setAttribute("lineDistance",new he(i,1))}else _e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Lc.copy(i.boundingSphere),Lc.applyMatrix4(s),Lc.radius+=r,t.ray.intersectsSphere(Lc)===!1)return;Qm.copy(s).invert(),Mo.copy(t.ray).applyMatrix4(Qm);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){let m=u.getX(x),v=u.getX(x+1),y=Dc(this,t,Mo,l,m,v,x);y&&e.push(y)}if(this.isLineLoop){let x=u.getX(p-1),g=u.getX(d),m=Dc(this,t,Mo,l,x,g,p-1);m&&e.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){let m=Dc(this,t,Mo,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=Dc(this,t,Mo,l,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Dc(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(ah.fromBufferAttribute(o,s),oh.fromBufferAttribute(o,r),e.distanceSqToSegment(ah,oh,Kf,t0)>i)return;Kf.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Kf);if(!(c<t.near||c>t.far))return{distance:c,point:t0.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var e0=new O,n0=new O,Bo=class extends lh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)e0.fromBufferAttribute(e,s),n0.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+e0.distanceTo(n0);t.setAttribute("lineDistance",new he(i,1))}else _e("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ps=class extends Kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},i0=new ue,ad=new va,Nc=new ki,Uc=new O,Ls=class extends Tn{constructor(t=new Ue,e=new Ps){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Nc.copy(i.boundingSphere),Nc.applyMatrix4(s),Nc.radius+=r,t.ray.intersectsSphere(Nc)===!1)return;i0.copy(s).invert(),ad.copy(t.ray).applyMatrix4(i0);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=h,x=d;p<x;p++){let g=c.getX(p);Uc.fromBufferAttribute(f,g),s0(Uc,g,l,s,t,e,this)}}else{let h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=h,x=d;p<x;p++)Uc.fromBufferAttribute(f,p),s0(Uc,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function s0(n,t,e,i,s,r,a){let o=ad.distanceSqToPoint(n);if(o<e){let l=new O;ad.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ko=class extends Fn{constructor(t=[],e=hs,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},jn=class extends Fn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bi=class extends Fn{constructor(t,e,i=ei,s,r,a,o=tn,l=tn,c,u=Fi,f=1){if(u!==Fi&&u!==Wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new pa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},zo=class extends bi{constructor(t,e=ei,i=hs,s,r,a=tn,o=tn,l,c=Fi){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ho=class extends Fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Re=class n extends Ue{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(f,2));function p(x,g,m,v,y,M,w,S,_,b,E){let T=M/_,P=w/b,L=M/2,N=w/2,B=S/2,H=_+1,nt=b+1,Y=0,lt=0,rt=new O;for(let ft=0;ft<nt;ft++){let Ct=ft*P-N;for(let Vt=0;Vt<H;Vt++){let ae=Vt*T-L;rt[x]=ae*v,rt[g]=Ct*y,rt[m]=B,c.push(rt.x,rt.y,rt.z),rt[x]=0,rt[g]=0,rt[m]=S>0?1:-1,u.push(rt.x,rt.y,rt.z),f.push(Vt/_),f.push(1-ft/b),Y+=1}}for(let ft=0;ft<b;ft++)for(let Ct=0;Ct<_;Ct++){let Vt=h+Ct+H*ft,ae=h+Ct+H*(ft+1),ut=h+(Ct+1)+H*(ft+1),V=h+(Ct+1)+H*ft;l.push(Vt,ae,V),l.push(ae,ut,V),lt+=6}o.addGroup(d,lt,E),d+=lt,h+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Go=class n extends Ue{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=e/2,f=Math.PI/2*t,h=e,d=2*f+h,p=i*2+r,x=s+1,g=new O,m=new O;for(let v=0;v<=p;v++){let y=0,M=0,w=0,S=0;if(v<=i){let E=v/i,T=E*Math.PI/2;M=-u-t*Math.cos(T),w=t*Math.sin(T),S=-t*Math.cos(T),y=E*f}else if(v<=i+r){let E=(v-i)/r;M=-u+E*e,w=t,S=0,y=f+E*h}else{let E=(v-i-r)/i,T=E*Math.PI/2;M=u+t*Math.sin(T),w=t*Math.cos(T),S=t*Math.sin(T),y=f+h+E*f}let _=Math.max(0,Math.min(1,y/d)),b=0;v===0?b=-.5/s:v===p&&(b=.5/s);for(let E=0;E<=s;E++){let T=E/s,P=T*Math.PI*2,L=Math.sin(P),N=Math.cos(P);m.x=-w*N,m.y=M,m.z=w*L,o.push(m.x,m.y,m.z),g.set(-w*N,S,w*L),g.normalize(),l.push(g.x,g.y,g.z),c.push(T+b,_)}if(v>0){let E=(v-1)*x;for(let T=0;T<s;T++){let P=E+T,L=E+T+1,N=v*x+T,B=v*x+T+1;a.push(P,L,N),a.push(L,B,N)}}}this.setIndex(a),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},gr=class n extends Ue{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new O,u=new yt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){let d=i+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(o,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},pn=class n extends Ue{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,x=[],g=i/2,m=0;v(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new he(f,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(d,2));function v(){let M=new O,w=new O,S=0,_=(e-t)/i;for(let b=0;b<=r;b++){let E=[],T=b/r,P=T*(e-t)+t;for(let L=0;L<=s;L++){let N=L/s,B=N*l+o,H=Math.sin(B),nt=Math.cos(B);w.x=P*H,w.y=-T*i+g,w.z=P*nt,f.push(w.x,w.y,w.z),M.set(H,_,nt).normalize(),h.push(M.x,M.y,M.z),d.push(N,1-T),E.push(p++)}x.push(E)}for(let b=0;b<s;b++)for(let E=0;E<r;E++){let T=x[E][b],P=x[E+1][b],L=x[E+1][b+1],N=x[E][b+1];(t>0||E!==0)&&(u.push(T,P,N),S+=3),(e>0||E!==r-1)&&(u.push(P,L,N),S+=3)}c.addGroup(m,S,0),m+=S}function y(M){let w=p,S=new yt,_=new O,b=0,E=M===!0?t:e,T=M===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,g*T,0),h.push(0,T,0),d.push(.5,.5),p++;let P=p;for(let L=0;L<=s;L++){let B=L/s*l+o,H=Math.cos(B),nt=Math.sin(B);_.x=E*nt,_.y=g*T,_.z=E*H,f.push(_.x,_.y,_.z),h.push(0,T,0),S.x=H*.5+.5,S.y=nt*.5*T+.5,d.push(S.x,S.y),p++}for(let L=0;L<s;L++){let N=w+L,B=P+L;M===!0?u.push(B,B+1,N):u.push(B+1,B,N),b+=3}c.addGroup(m,b,M===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_a=class n extends pn{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ch=class n extends Ue{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new O,M=new O,w=new O;for(let S=0;S<e.length;S+=3)d(e[S+0],y),d(e[S+1],M),d(e[S+2],w),l(y,M,w,v)}function l(v,y,M,w){let S=w+1,_=[];for(let b=0;b<=S;b++){_[b]=[];let E=v.clone().lerp(M,b/S),T=y.clone().lerp(M,b/S),P=S-b;for(let L=0;L<=P;L++)L===0&&b===S?_[b][L]=E:_[b][L]=E.clone().lerp(T,L/P)}for(let b=0;b<S;b++)for(let E=0;E<2*(S-b)-1;E++){let T=Math.floor(E/2);E%2===0?(h(_[b][T+1]),h(_[b+1][T]),h(_[b][T])):(h(_[b][T+1]),h(_[b+1][T+1]),h(_[b+1][T]))}}function c(v){let y=new O;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(v),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function u(){let v=new O;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let M=g(v)/2/Math.PI+.5,w=m(v)/Math.PI+.5;a.push(M,1-w)}p(),f()}function f(){for(let v=0;v<a.length;v+=6){let y=a[v+0],M=a[v+2],w=a[v+4],S=Math.max(y,M,w),_=Math.min(y,M,w);S>.9&&_<.1&&(y<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function d(v,y){let M=v*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function p(){let v=new O,y=new O,M=new O,w=new O,S=new yt,_=new yt,b=new yt;for(let E=0,T=0;E<r.length;E+=9,T+=6){v.set(r[E+0],r[E+1],r[E+2]),y.set(r[E+3],r[E+4],r[E+5]),M.set(r[E+6],r[E+7],r[E+8]),S.set(a[T+0],a[T+1]),_.set(a[T+2],a[T+3]),b.set(a[T+4],a[T+5]),w.copy(v).add(y).add(M).divideScalar(3);let P=g(w);x(S,T+0,v,P),x(_,T+2,y,P),x(b,T+4,M,P)}}function x(v,y,M,w){w<0&&v.x===1&&(a[y]=v.x-1),M.x===0&&M.z===0&&(a[y]=w/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){_e("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],h=i[s+1]-u,d=(a-u)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new yt:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new O,s=[],r=[],a=[],o=new O,l=new ue;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Ae(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ae(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ya=class extends Qn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new yt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},hh=class extends ya{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Od(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,d*=u,s(a,o,h,d)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var r0=new O,a0=new O,jf=new Od,Qf=new Od,td=new Od,xr=class extends Qn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new O){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(a0.subVectors(s[0],s[1]).add(s[0]),c=a0);let f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(r0.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=r0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),jf.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,p,x,g),Qf.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,p,x,g),td.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(jf.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Qf.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),td.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(jf.calc(l),Qf.calc(l),td.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function o0(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function ev(n,t){let e=1-n;return e*e*t}function nv(n,t){return 2*(1-n)*n*t}function iv(n,t){return n*n*t}function So(n,t,e,i){return ev(n,t)+nv(n,e)+iv(n,i)}function sv(n,t){let e=1-n;return e*e*e*t}function rv(n,t){let e=1-n;return 3*e*e*n*t}function av(n,t){return 3*(1-n)*n*n*t}function ov(n,t){return n*n*n*t}function wo(n,t,e,i,s){return sv(n,t)+rv(n,e)+av(n,i)+ov(n,s)}var Vo=class extends Qn{constructor(t=new yt,e=new yt,i=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new yt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(wo(t,s.x,r.x,a.x,o.x),wo(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},uh=class extends Qn{constructor(t=new O,e=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(wo(t,s.x,r.x,a.x,o.x),wo(t,s.y,r.y,a.y,o.y),wo(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wo=class extends Qn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fh=class extends Qn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xo=class extends Qn{constructor(t=new yt,e=new yt,i=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new yt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(So(t,s.x,r.x,a.x),So(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends Qn{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(So(t,s.x,r.x,a.x),So(t,s.y,r.y,a.y),So(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yo=class extends Qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(o0(o,l.x,c.x,u.x,f.x),o0(o,l.y,c.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},dh=Object.freeze({__proto__:null,ArcCurve:hh,CatmullRomCurve3:xr,CubicBezierCurve:Vo,CubicBezierCurve3:uh,EllipseCurve:ya,LineCurve:Wo,LineCurve3:fh,QuadraticBezierCurve:Xo,QuadraticBezierCurve3:qo,SplineCurve:Yo}),ph=class extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new dh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},$o=class extends ph{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Wo(this.currentPoint.clone(),new yt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Xo(this.currentPoint.clone(),new yt(t,e),new yt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Vo(this.currentPoint.clone(),new yt(t,e),new yt(i,s),new yt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Yo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new ya(t,e,i,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},os=class extends $o{constructor(t){super(t),this.uuid=zs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new $o().fromJSON(s))}return this}};function lv(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=sg(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=dv(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let u=o,f=l;for(let h=e;h<s;h+=e){let d=n[h],p=n[h+1];d<o&&(o=d),p<l&&(l=p),d>u&&(u=d),p>f&&(f=p)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return Zo(r,a,e,o,l,c,0),a}function sg(n,t,e,i,s){let r;if(s===wv(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=l0(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=l0(a/i|0,n[a],n[a+1],r);return r&&Ma(r,r.next)&&(Ko(r),r=r.next),r}function vr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ma(e,e.next)||Qe(e.prev,e,e.next)===0)){if(Ko(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Zo(n,t,e,i,s,r,a){if(!n)return;!a&&r&&vv(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?hv(n,i,s,r):cv(n)){t.push(l.i,n.i,c.i),Ko(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=uv(vr(n),t),Zo(n,t,e,i,s,r,2)):a===2&&fv(n,t,e,i,s,r):Zo(vr(n),t,e,i,s,r,1);break}}}function cv(n){let t=n.prev,e=n,i=n.next;if(Qe(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,u=Math.min(s,r,a),f=Math.min(o,l,c),h=Math.max(s,r,a),d=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&bo(s,o,r,l,a,c,p.x,p.y)&&Qe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function hv(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Qe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,h=a.y,d=Math.min(o,l,c),p=Math.min(u,f,h),x=Math.max(o,l,c),g=Math.max(u,f,h),m=od(d,p,t,e,i),v=od(x,g,t,e,i),y=n.prevZ,M=n.nextZ;for(;y&&y.z>=m&&M&&M.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&bo(o,u,l,f,c,h,y.x,y.y)&&Qe(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&bo(o,u,l,f,c,h,M.x,M.y)&&Qe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&bo(o,u,l,f,c,h,y.x,y.y)&&Qe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&bo(o,u,l,f,c,h,M.x,M.y)&&Qe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function uv(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Ma(i,s)&&ag(i,e,e.next,s)&&Jo(i,s)&&Jo(s,i)&&(t.push(i.i,e.i,s.i),Ko(e),Ko(e.next),e=n=s),e=e.next}while(e!==n);return vr(e)}function fv(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Mv(a,o)){let l=og(a,o);a=vr(a,a.next),l=vr(l,l.next),Zo(a,t,e,i,s,r,0),Zo(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function dv(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=sg(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(yv(c))}s.sort(pv);for(let r=0;r<s.length;r++)e=mv(s[r],e);return e}function pv(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function mv(n,t){let e=gv(n,t);if(!e)return t;let i=og(e,n);return vr(i,i.next),vr(e,e.next)}function gv(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Ma(n,e))return e;do{if(Ma(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&rg(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);Jo(e,n)&&(f<u||f===u&&(e.x>a.x||e.x===a.x&&xv(a,e)))&&(a=e,u=f)}e=e.next}while(e!==o);return a}function xv(n,t){return Qe(n.prev,n,t.prev)<0&&Qe(t.next,n,n.next)<0}function vv(n,t,e,i){let s=n;do s.z===0&&(s.z=od(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,_v(s)}function _v(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function od(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function yv(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function rg(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function bo(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&rg(n,t,e,i,s,r,a,o)}function Mv(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!bv(n,t)&&(Jo(n,t)&&Jo(t,n)&&Sv(n,t)&&(Qe(n.prev,n,t.prev)||Qe(n,t.prev,t))||Ma(n,t)&&Qe(n.prev,n,n.next)>0&&Qe(t.prev,t,t.next)>0)}function Qe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ma(n,t){return n.x===t.x&&n.y===t.y}function ag(n,t,e,i){let s=Oc(Qe(n,t,e)),r=Oc(Qe(n,t,i)),a=Oc(Qe(e,i,n)),o=Oc(Qe(e,i,t));return!!(s!==r&&a!==o||s===0&&Fc(n,e,t)||r===0&&Fc(n,i,t)||a===0&&Fc(e,n,i)||o===0&&Fc(e,t,i))}function Fc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Oc(n){return n>0?1:n<0?-1:0}function bv(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&ag(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Jo(n,t){return Qe(n.prev,n,n.next)<0?Qe(n,t,n.next)>=0&&Qe(n,n.prev,t)>=0:Qe(n,t,n.prev)<0||Qe(n,n.next,t)<0}function Sv(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function og(n,t){let e=ld(n.i,n.x,n.y),i=ld(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function l0(n,t,e,i){let s=ld(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ko(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ld(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wv(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var cd=class{static triangulate(t,e,i=2){return lv(t,e,i)}},Ui=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];c0(t),h0(i,t);let a=t.length;e.forEach(c0);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,h0(i,e[l]);let o=cd.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function c0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function h0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ba=class n extends Ue{constructor(t=new os([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new he(s,3)),this.setAttribute("uv",new he(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Ev,y,M=!1,w,S,_,b;if(m){y=m.getSpacedPoints(u),M=!0,h=!1;let dt=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(u,dt),S=new O,_=new O,b=new O}h||(g=0,d=0,p=0,x=0);let E=o.extractPoints(c),T=E.shape,P=E.holes;!Ui.isClockWise(T)&&(T=T.reverse());for(let dt=0,pt=P.length;dt<pt;dt++){let bt=P[dt];Ui.isClockWise(bt)&&(P[dt]=bt.reverse())}function N(dt){let bt=10000000000000001e-36,Ut=dt[0];for(let Dt=1;Dt<=dt.length;Dt++){let $t=Dt%dt.length,ee=dt[$t],be=ee.x-Ut.x,xe=ee.y-Ut.y,D=be*be+xe*xe,C=Math.max(Math.abs(ee.x),Math.abs(ee.y),Math.abs(Ut.x),Math.abs(Ut.y)),X=bt*C*C;if(D<=X){dt.splice($t,1),Dt--;continue}Ut=ee}}N(T),P.forEach(N);let B=P.length,H=T;for(let dt=0;dt<B;dt++){let pt=P[dt];T=T.concat(pt)}function nt(dt,pt,bt){return pt||ve("ExtrudeGeometry: vec does not exist"),dt.clone().addScaledVector(pt,bt)}let Y=T.length;function lt(dt,pt,bt){let Ut,Dt,$t,ee=dt.x-pt.x,be=dt.y-pt.y,xe=bt.x-dt.x,D=bt.y-dt.y,C=ee*ee+be*be,X=ee*D-be*xe;if(Math.abs(X)>Number.EPSILON){let Q=Math.sqrt(C),ct=Math.sqrt(xe*xe+D*D),ht=pt.x-be/Q,ie=pt.y+ee/Q,Jt=bt.x-D/ct,kt=bt.y+xe/ct,U=((Jt-ht)*D-(kt-ie)*xe)/(ee*D-be*xe);Ut=ht+ee*U-dt.x,Dt=ie+be*U-dt.y;let R=Ut*Ut+Dt*Dt;if(R<=2)return new yt(Ut,Dt);$t=Math.sqrt(R/2)}else{let Q=!1;ee>Number.EPSILON?xe>Number.EPSILON&&(Q=!0):ee<-Number.EPSILON?xe<-Number.EPSILON&&(Q=!0):Math.sign(be)===Math.sign(D)&&(Q=!0),Q?(Ut=-be,Dt=ee,$t=Math.sqrt(C)):(Ut=ee,Dt=be,$t=Math.sqrt(C/2))}return new yt(Ut/$t,Dt/$t)}let rt=[];for(let dt=0,pt=H.length,bt=pt-1,Ut=dt+1;dt<pt;dt++,bt++,Ut++)bt===pt&&(bt=0),Ut===pt&&(Ut=0),rt[dt]=lt(H[dt],H[bt],H[Ut]);let ft=[],Ct,Vt=rt.concat();for(let dt=0,pt=B;dt<pt;dt++){let bt=P[dt];Ct=[];for(let Ut=0,Dt=bt.length,$t=Dt-1,ee=Ut+1;Ut<Dt;Ut++,$t++,ee++)$t===Dt&&($t=0),ee===Dt&&(ee=0),Ct[Ut]=lt(bt[Ut],bt[$t],bt[ee]);ft.push(Ct),Vt=Vt.concat(Ct)}let ae;if(g===0)ae=Ui.triangulateShape(H,P);else{let dt=[],pt=[];for(let bt=0;bt<g;bt++){let Ut=bt/g,Dt=d*Math.cos(Ut*Math.PI/2),$t=p*Math.sin(Ut*Math.PI/2)+x;for(let ee=0,be=H.length;ee<be;ee++){let xe=nt(H[ee],rt[ee],$t);at(xe.x,xe.y,-Dt),Ut===0&&dt.push(xe)}for(let ee=0,be=B;ee<be;ee++){let xe=P[ee];Ct=ft[ee];let D=[];for(let C=0,X=xe.length;C<X;C++){let Q=nt(xe[C],Ct[C],$t);at(Q.x,Q.y,-Dt),Ut===0&&D.push(Q)}Ut===0&&pt.push(D)}}ae=Ui.triangulateShape(dt,pt)}let ut=ae.length,V=p+x;for(let dt=0;dt<Y;dt++){let pt=h?nt(T[dt],Vt[dt],V):T[dt];M?(_.copy(w.normals[0]).multiplyScalar(pt.x),S.copy(w.binormals[0]).multiplyScalar(pt.y),b.copy(y[0]).add(_).add(S),at(b.x,b.y,b.z)):at(pt.x,pt.y,0)}for(let dt=1;dt<=u;dt++)for(let pt=0;pt<Y;pt++){let bt=h?nt(T[pt],Vt[pt],V):T[pt];M?(_.copy(w.normals[dt]).multiplyScalar(bt.x),S.copy(w.binormals[dt]).multiplyScalar(bt.y),b.copy(y[dt]).add(_).add(S),at(b.x,b.y,b.z)):at(bt.x,bt.y,f/u*dt)}for(let dt=g-1;dt>=0;dt--){let pt=dt/g,bt=d*Math.cos(pt*Math.PI/2),Ut=p*Math.sin(pt*Math.PI/2)+x;for(let Dt=0,$t=H.length;Dt<$t;Dt++){let ee=nt(H[Dt],rt[Dt],Ut);at(ee.x,ee.y,f+bt)}for(let Dt=0,$t=P.length;Dt<$t;Dt++){let ee=P[Dt];Ct=ft[Dt];for(let be=0,xe=ee.length;be<xe;be++){let D=nt(ee[be],Ct[be],Ut);M?at(D.x,D.y+y[u-1].y,y[u-1].x+bt):at(D.x,D.y,f+bt)}}}Z(),W();function Z(){let dt=s.length/3;if(h){let pt=0,bt=Y*pt;for(let Ut=0;Ut<ut;Ut++){let Dt=ae[Ut];It(Dt[2]+bt,Dt[1]+bt,Dt[0]+bt)}pt=u+g*2,bt=Y*pt;for(let Ut=0;Ut<ut;Ut++){let Dt=ae[Ut];It(Dt[0]+bt,Dt[1]+bt,Dt[2]+bt)}}else{for(let pt=0;pt<ut;pt++){let bt=ae[pt];It(bt[2],bt[1],bt[0])}for(let pt=0;pt<ut;pt++){let bt=ae[pt];It(bt[0]+Y*u,bt[1]+Y*u,bt[2]+Y*u)}}i.addGroup(dt,s.length/3-dt,0)}function W(){let dt=s.length/3,pt=0;q(H,pt),pt+=H.length;for(let bt=0,Ut=P.length;bt<Ut;bt++){let Dt=P[bt];q(Dt,pt),pt+=Dt.length}i.addGroup(dt,s.length/3-dt,1)}function q(dt,pt){let bt=dt.length;for(;--bt>=0;){let Ut=bt,Dt=bt-1;Dt<0&&(Dt=dt.length-1);for(let $t=0,ee=u+g*2;$t<ee;$t++){let be=Y*$t,xe=Y*($t+1),D=pt+Ut+be,C=pt+Dt+be,X=pt+Dt+xe,Q=pt+Ut+xe;Tt(D,C,X,Q)}}}function at(dt,pt,bt){l.push(dt),l.push(pt),l.push(bt)}function It(dt,pt,bt){Pt(dt),Pt(pt),Pt(bt);let Ut=s.length/3,Dt=v.generateTopUV(i,s,Ut-3,Ut-2,Ut-1);jt(Dt[0]),jt(Dt[1]),jt(Dt[2])}function Tt(dt,pt,bt,Ut){Pt(dt),Pt(pt),Pt(Ut),Pt(pt),Pt(bt),Pt(Ut);let Dt=s.length/3,$t=v.generateSideWallUV(i,s,Dt-6,Dt-3,Dt-2,Dt-1);jt($t[0]),jt($t[1]),jt($t[3]),jt($t[1]),jt($t[2]),jt($t[3])}function Pt(dt){s.push(l[dt*3+0]),s.push(l[dt*3+1]),s.push(l[dt*3+2])}function jt(dt){r.push(dt.x),r.push(dt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Tv(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new dh[s.type]().fromJSON(s)),new n(i,t.options)}},Ev={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new yt(r,a),new yt(o,l),new yt(c,u)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],f=t[i*3+2],h=t[s*3],d=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new yt(a,1-l),new yt(c,1-f),new yt(h,1-p),new yt(x,1-m)]:[new yt(o,1-l),new yt(u,1-f),new yt(d,1-p),new yt(g,1-m)]}};function Tv(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var _r=class n extends ch{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ds=class n extends Ue{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ae(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,f=new O,h=new yt,d=new O,p=new O,x=new O,g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let v=0;v<=e;v++){let y=i+v*u*s,M=Math.sin(y),w=Math.cos(y);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*M,f.y=t[S].y,f.z=t[S].x*w,a.push(f.x,f.y,f.z),h.x=v/e,h.y=S/(t.length-1),o.push(h.x,h.y);let _=l[3*S+0]*M,b=l[3*S+1],E=l[3*S+0]*w;c.push(_,b,E)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){let M=y+v*t.length,w=M,S=M+t.length,_=M+t.length+1,b=M+1;r.push(w,S,b),r.push(_,b,S)}this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("uv",new he(o,2)),this.setAttribute("normal",new he(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var bn=class n extends Ue{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,f=t/o,h=e/l,d=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let v=m*h-a;for(let y=0;y<c;y++){let M=y*f-r;p.push(M,-v,0),x.push(0,0,1),g.push(y/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let y=v+c*m,M=v+c*(m+1),w=v+1+c*(m+1),S=v+1+c*m;d.push(y,M,S),d.push(M,w,S)}this.setIndex(d),this.setAttribute("position",new he(p,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Hi=class n extends Ue{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],u=[],f=t,h=(e-t)/s,d=new O,p=new yt;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let m=r+g/i*a;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,u.push(p.x,p.y)}f+=h}for(let x=0;x<s;x++){let g=x*(i+1);for(let m=0;m<i;m++){let v=m+g,y=v,M=v+i+1,w=v+i+2,S=v+1;o.push(y,M,S),o.push(M,w,S)}}this.setIndex(o),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},jo=class n extends Ue{constructor(t=new os([new yt(0,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new he(s,3)),this.setAttribute("normal",new he(r,3)),this.setAttribute("uv",new he(a,2));function c(u){let f=s.length/3,h=u.extractPoints(e),d=h.shape,p=h.holes;Ui.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let v=p[g];Ui.isClockWise(v)===!0&&(p[g]=v.reverse())}let x=Ui.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let v=p[g];d=d.concat(v)}for(let g=0,m=d.length;g<m;g++){let v=d[g];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let g=0,m=x.length;g<m;g++){let v=x[g],y=v[0]+f,M=v[1]+f,w=v[2]+f;i.push(y,M,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Av(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function Av(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Gn=class n extends Ue{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new O,h=new O,d=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let v=[],y=m/i,M=a+y*o,w=t*Math.cos(M),S=Math.sqrt(t*t-w*w),_=0;m===0&&a===0?_=.5/e:m===i&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let E=b/e,T=s+E*r;f.x=-S*Math.cos(T),f.y=w,f.z=S*Math.sin(T),p.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),g.push(E+_,1-y),v.push(c++)}u.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let y=u[m][v+1],M=u[m][v],w=u[m+1][v],S=u[m+1][v+1];(m!==0||a>0)&&d.push(y,M,S),(m!==i-1||l<Math.PI)&&d.push(M,w,S)}this.setIndex(d),this.setAttribute("position",new he(p,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var yr=class n extends Ue{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],f=[],h=new O,d=new O,p=new O;for(let x=0;x<=i;x++){let g=a+x/i*o;for(let m=0;m<=s;m++){let v=m/s*r;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),p.subVectors(d,h).normalize(),u.push(p.x,p.y,p.z),f.push(m/s),f.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,v=(s+1)*(x-1)+g-1,y=(s+1)*(x-1)+g,M=(s+1)*x+g;l.push(m,v,M),l.push(v,y,M)}this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Sa=class n extends Ue{constructor(t=new qo(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,l=new O,c=new yt,u=new O,f=[],h=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new he(f,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(d,2));function x(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),v(),m()}function g(y){u=t.getPointAt(y/e,u);let M=a.normals[y],w=a.binormals[y];for(let S=0;S<=s;S++){let _=S/s*Math.PI*2,b=Math.sin(_),E=-Math.cos(_);l.x=E*M.x+b*w.x,l.y=E*M.y+b*w.y,l.z=E*M.z+b*w.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,f.push(o.x,o.y,o.z)}}function m(){for(let y=1;y<=e;y++)for(let M=1;M<=s;M++){let w=(s+1)*(y-1)+(M-1),S=(s+1)*y+(M-1),_=(s+1)*y+M,b=(s+1)*(y-1)+M;p.push(w,S,b),p.push(S,_,b)}}function v(){for(let y=0;y<=e;y++)for(let M=0;M<=s;M++)c.x=y/e,c.y=M/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new dh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ar(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(u0(s))s.isRenderTargetTexture?(_e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(u0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function In(n){let t={};for(let e=0;e<n.length;e++){let i=Ar(n[e]);for(let s in i)t[s]=i[s]}return t}function u0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Rv(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Bd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ne.workingColorSpace}var lg={clone:Ar,merge:In},Cv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Iv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends Kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cv,this.fragmentShader=Iv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ar(t.uniforms),this.uniformsGroups=Rv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Yt().setHex(s.value);break;case"v2":this.uniforms[i].value=new yt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ge().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Se().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ue().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},mh=class extends mn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ls=class extends Kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Qo=class extends ls{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new yt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Ae(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ui('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ui('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},tl=class extends Kn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Yt(16777215),this.specular=new Yt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=ol,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var gn=class extends Kn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=ol,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},gh=class extends Kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=G0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xh=class extends Kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function aa(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Bc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ns=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vh=class extends Ns{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:id,endingEnd:id}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case sd:r=t,o=2*e-i;break;case rd:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case sd:a=t,l=2*i-e;break;case rd:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),x=p*p,g=x*p,m=-h*g+2*h*x-h*p,v=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*p+1,y=(-1-d)*g+(1.5+d)*x+.5*p,M=d*g-d*x;for(let w=0;w!==o;++w)r[w]=m*a[u+w]+v*a[c+w]+y*a[l+w]+M*a[f+w];return r}},_h=class extends Ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},yh=class extends Ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Mh=class extends Ns{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(i-e)/(s-e),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let h=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=d*h+p*2,v=f[m],y=f[m+1],M=t*h+p*2,w=u[M],S=u[M+1],_=Lv(i,e,v,w,s);r[p]=cg(_,x,y,S,g)}return r}};function cg(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Pv(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Lv(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=cg(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Pv(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ti=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=aa(e,this.TimeBufferType),this.values=aa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:aa(t.times,Array),values:aa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Bc(t.settings)&&(i.settings={inTangents:aa(t.settings.inTangents,Array),outTangents:aa(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new yh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _h(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Mh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Eo:e=this.InterpolantFactoryMethodDiscrete;break;case jc:e=this.InterpolantFactoryMethodLinear;break;case Gc:e=this.InterpolantFactoryMethodSmooth;break;case nd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return _e("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Eo;case this.InterpolantFactoryMethodLinear:return jc;case this.InterpolantFactoryMethodSmooth:return Gc;case this.InterpolantFactoryMethodBezier:return nd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Bc(this.settings)&&(f0(this.settings.inTangents,t),f0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Bc(this.settings)&&(d0(this.settings.inTangents,t),d0(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ve("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ve("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){ve("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ve("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&D1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ve("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Gc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,h=f-i,d=f+i;for(let p=0;p!==i;++p){let x=e[f+p];if(x!==e[h+p]||x!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,h=a*i;for(let d=0;d!==i;++d)e[h+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Bc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function f0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function d0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=jc;var Us=class extends ti{constructor(t,e,i){super(t,e,i)}};Us.prototype.ValueTypeName="bool";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=Eo;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var bh=class extends ti{constructor(t,e,i,s){super(t,e,i,s)}};bh.prototype.ValueTypeName="color";var Sh=class extends ti{constructor(t,e,i,s){super(t,e,i,s)}};Sh.prototype.ValueTypeName="number";var wh=class extends Ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)En.slerpFlat(r,0,a,c-o,a,c,l);return r}},el=class extends ti{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new wh(this.times,this.values,this.getValueSize(),t)}};el.prototype.ValueTypeName="quaternion";el.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends ti{constructor(t,e,i){super(t,e,i)}};Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=Eo;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Eh=class extends ti{constructor(t,e,i,s){super(t,e,i,s)}};Eh.prototype.ValueTypeName="vector";var Th=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hg=new Th,Ah=class{constructor(t){this.manager=t!==void 0?t:hg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ah.DEFAULT_MATERIAL_NAME="__DEFAULT";var nl=class extends Tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},il=class extends nl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ed=new ue,p0=new O,m0=new O,Rh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Is,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;p0.setFromMatrixPosition(t.matrixWorld),e.position.copy(p0),m0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(m0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){ed.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(ed,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===fa||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ed)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},kc=new O,zc=new En,Li=new O,sl=class extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(kc,zc,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kc,zc,Li.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(kc,zc,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kc,zc,Li.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Cs=new O,g0=new yt,x0=new yt,wn=class extends sl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Af*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qc*2*Math.atan(Math.tan(Af*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z)}getViewSize(t,e){return this.getViewBounds(t,g0,x0),e.subVectors(x0,g0)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Af*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Mr=class extends sl{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hd=class extends Rh{constructor(){super(new Mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rl=class extends nl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.shadow=new hd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var al=class extends Ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var oa=-90,la=1,wa=class extends Tn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wn(oa,la,t,e);s.layers=this.layers,this.add(s);let r=new wn(oa,la,t,e);r.layers=this.layers,this.add(r);let a=new wn(oa,la,t,e);a.layers=this.layers,this.add(a);let o=new wn(oa,la,t,e);o.layers=this.layers,this.add(o);let l=new wn(oa,la,t,e);l.layers=this.layers,this.add(l);let c=new wn(oa,la,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ch=class extends wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var kd="\\[\\]\\.:\\/",Dv=new RegExp("["+kd+"]","g"),zd="[^"+kd+"]",Nv="[^"+kd.replace("\\.","")+"]",Uv=/((?:WC+[\/:])*)/.source.replace("WC",zd),Fv=/(WCOD+)?/.source.replace("WCOD",Nv),Ov=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zd),Bv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zd),kv=new RegExp("^"+Uv+Fv+Ov+Bv+"$"),zv=["material","materials","bones","map"],Hc=["__proto__","constructor","prototype"],ud=class{constructor(t,e,i){let s=i||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ze=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Dv,"")}static parseTrackName(t){let e=kv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);zv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){_e("PropertyBinding: No target node found for track: "+this.path+".");return}if(Hc.includes(i)||Hc.includes(e.objectIndex)||Hc.includes(s)||Hc.includes(r)){ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ve("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=ud;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kw=new Float32Array(1);var qd=class qd{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};qd.prototype.isMatrix2=!0;var fd=qd;function Hd(n,t,e,i){let s=Hv(i);switch(e){case Id:return n*t;case Uh:return n*t/s.components*s.byteLength;case Fh:return n*t/s.components*s.byteLength;case Bs:return n*t*2/s.components*s.byteLength;case Oh:return n*t*2/s.components*s.byteLength;case Pd:return n*t*3/s.components*s.byteLength;case Si:return n*t*4/s.components*s.byteLength;case Bh:return n*t*4/s.components*s.byteLength;case ul:case fl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case dl:case pl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zh:case Gh:return Math.max(n,16)*Math.max(t,8)/4;case kh:case Hh:return Math.max(n,8)*Math.max(t,8)/2;case Vh:case Wh:case qh:case Yh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Xh:case ml:case $h:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Kh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case jh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Qh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case tu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case eu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case nu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case iu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case su:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ru:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case au:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ou:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case lu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case cu:case hu:case uu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case fu:case du:return Math.ceil(n/4)*Math.ceil(t/4)*8;case gl:case pu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hv(n){switch(n){case Vn:case Td:return{byteLength:1,components:1};case Aa:case Ad:case On:return{byteLength:2,components:1};case Dh:case Nh:return{byteLength:2,components:4};case ei:case Lh:case ni:return{byteLength:4,components:1};case Rd:case Cd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?_e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Lg(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Vv(n){let t=new WeakMap;function e(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let f=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){let x=h[d],g=h[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,h[d]=g)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){let g=h[p];n.bufferSubData(u,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Wv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xv=`#ifdef USE_ALPHAHASH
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
#endif`,qv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$v=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jv=`#ifdef USE_AOMAP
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
#endif`,Kv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jv=`#ifdef USE_BATCHING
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
#endif`,Qv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,t_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,e_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,n_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,i_=`#ifdef USE_IRIDESCENCE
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
#endif`,s_=`#ifdef USE_BUMPMAP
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
#endif`,r_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,a_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,o_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,l_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,c_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,h_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,u_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,f_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,d_=`#define PI 3.141592653589793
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
} // validated`,p_=`vec3 transformedNormal = objectNormal;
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
#endif`,m_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,g_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,x_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,v_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,__="gl_FragColor = linearToOutputTexel( gl_FragColor );",y_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,M_=`#ifdef USE_ENVMAP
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
#endif`,b_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,S_=`#ifdef USE_ENVMAP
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
#endif`,w_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,E_=`#ifdef USE_ENVMAP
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
#endif`,T_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,A_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,R_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,C_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,I_=`#ifdef USE_GRADIENTMAP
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
}`,P_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,L_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,D_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,N_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,U_=`#ifdef USE_ANISOTROPY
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
#endif`,F_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,O_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,B_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,z_=`PhysicalMaterial material;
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
#endif`,H_=`uniform sampler2D dfgLUT;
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
}`,G_=`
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
#endif`,V_=`#if defined( RE_IndirectDiffuse )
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
#endif`,W_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,X_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,q_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Y_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,K_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,j_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Q_=`#if defined( USE_POINTS_UV )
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
#endif`,ty=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ey=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ny=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,iy=`#if defined( USE_MORPHCOLORS )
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
#endif`,sy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ry=`#ifdef USE_MORPHTARGETS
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
#endif`,ay=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ly=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fy=`#ifdef USE_NORMALMAP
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
#endif`,dy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,py=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,my=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_y=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,My=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,by=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ey=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ty=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ay=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ry=`float getShadowMask() {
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
}`,Cy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Iy=`#ifdef USE_SKINNING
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
#endif`,Py=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ly=`#ifdef USE_SKINNING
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
#endif`,Dy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ny=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Uy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Oy=`#ifdef USE_TRANSMISSION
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
#endif`,By=`#ifdef USE_TRANSMISSION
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
#endif`,ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wy=`uniform sampler2D t2D;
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
}`,Xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qy=`uniform float backgroundBlurriness;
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
}`,Yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$y=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zy=`#include <common>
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
}`,Jy=`#if DEPTH_PACKING == 3200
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
}`,Ky=`#define DISTANCE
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
}`,jy=`#define DISTANCE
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
}`,Qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eM=`uniform float scale;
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
}`,nM=`uniform vec3 diffuse;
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
}`,iM=`#include <common>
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
}`,sM=`uniform vec3 diffuse;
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
}`,rM=`#define LAMBERT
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
}`,aM=`#define LAMBERT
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
}`,oM=`#define MATCAP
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
}`,lM=`#define MATCAP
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
}`,cM=`#define NORMAL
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
}`,hM=`#define NORMAL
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
}`,uM=`#define PHONG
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
}`,fM=`#define PHONG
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
}`,dM=`#define STANDARD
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
}`,pM=`#define STANDARD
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
}`,mM=`#define TOON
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
}`,gM=`#define TOON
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
}`,xM=`uniform float size;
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
}`,vM=`uniform vec3 diffuse;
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
}`,_M=`#include <common>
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
}`,yM=`uniform vec3 color;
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
}`,MM=`uniform float rotation;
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
}`,bM=`uniform vec3 diffuse;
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
}`,Ce={alphahash_fragment:Wv,alphahash_pars_fragment:Xv,alphamap_fragment:qv,alphamap_pars_fragment:Yv,alphatest_fragment:$v,alphatest_pars_fragment:Zv,aomap_fragment:Jv,aomap_pars_fragment:Kv,batching_pars_vertex:jv,batching_vertex:Qv,begin_vertex:t_,beginnormal_vertex:e_,bsdfs:n_,iridescence_fragment:i_,bumpmap_pars_fragment:s_,clipping_planes_fragment:r_,clipping_planes_pars_fragment:a_,clipping_planes_pars_vertex:o_,clipping_planes_vertex:l_,color_fragment:c_,color_pars_fragment:h_,color_pars_vertex:u_,color_vertex:f_,common:d_,defaultnormal_vertex:p_,displacementmap_pars_vertex:m_,displacementmap_vertex:g_,emissivemap_fragment:x_,emissivemap_pars_fragment:v_,colorspace_fragment:__,colorspace_pars_fragment:y_,envmap_fragment:M_,envmap_common_pars_fragment:b_,envmap_pars_fragment:S_,envmap_pars_vertex:w_,envmap_physical_pars_fragment:U_,envmap_vertex:E_,fog_vertex:T_,fog_pars_vertex:A_,fog_fragment:R_,fog_pars_fragment:C_,gradientmap_pars_fragment:I_,lightmap_pars_fragment:P_,lights_lambert_fragment:L_,lights_lambert_pars_fragment:D_,lights_pars_begin:N_,lights_toon_fragment:F_,lights_toon_pars_fragment:O_,lights_phong_fragment:B_,lights_phong_pars_fragment:k_,lights_physical_fragment:z_,lights_physical_pars_fragment:H_,lights_fragment_begin:G_,lights_fragment_maps:V_,lights_fragment_end:W_,lightprobes_pars_fragment:X_,logdepthbuf_fragment:q_,logdepthbuf_pars_fragment:Y_,logdepthbuf_pars_vertex:$_,logdepthbuf_vertex:Z_,map_fragment:J_,map_pars_fragment:K_,map_particle_fragment:j_,map_particle_pars_fragment:Q_,metalnessmap_fragment:ty,metalnessmap_pars_fragment:ey,morphinstance_vertex:ny,morphcolor_vertex:iy,morphnormal_vertex:sy,morphtarget_pars_vertex:ry,morphtarget_vertex:ay,normal_fragment_begin:oy,normal_fragment_maps:ly,normal_pars_fragment:cy,normal_pars_vertex:hy,normal_vertex:uy,normalmap_pars_fragment:fy,clearcoat_normal_fragment_begin:dy,clearcoat_normal_fragment_maps:py,clearcoat_pars_fragment:my,iridescence_pars_fragment:gy,opaque_fragment:xy,packing:vy,premultiplied_alpha_fragment:_y,project_vertex:yy,dithering_fragment:My,dithering_pars_fragment:by,roughnessmap_fragment:Sy,roughnessmap_pars_fragment:wy,shadowmap_pars_fragment:Ey,shadowmap_pars_vertex:Ty,shadowmap_vertex:Ay,shadowmask_pars_fragment:Ry,skinbase_vertex:Cy,skinning_pars_vertex:Iy,skinning_vertex:Py,skinnormal_vertex:Ly,specularmap_fragment:Dy,specularmap_pars_fragment:Ny,tonemapping_fragment:Uy,tonemapping_pars_fragment:Fy,transmission_fragment:Oy,transmission_pars_fragment:By,uv_pars_fragment:ky,uv_pars_vertex:zy,uv_vertex:Hy,worldpos_vertex:Gy,background_vert:Vy,background_frag:Wy,backgroundCube_vert:Xy,backgroundCube_frag:qy,cube_vert:Yy,cube_frag:$y,depth_vert:Zy,depth_frag:Jy,distance_vert:Ky,distance_frag:jy,equirect_vert:Qy,equirect_frag:tM,linedashed_vert:eM,linedashed_frag:nM,meshbasic_vert:iM,meshbasic_frag:sM,meshlambert_vert:rM,meshlambert_frag:aM,meshmatcap_vert:oM,meshmatcap_frag:lM,meshnormal_vert:cM,meshnormal_frag:hM,meshphong_vert:uM,meshphong_frag:fM,meshphysical_vert:dM,meshphysical_frag:pM,meshtoon_vert:mM,meshtoon_frag:gM,points_vert:xM,points_frag:vM,shadow_vert:_M,shadow_frag:yM,sprite_vert:MM,sprite_frag:bM},_l=class extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ko(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Re(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:Ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:Sr});r.uniforms.tEquirect.value=e;let a=new Oe(s,r),o=e.minFilter;return e.minFilter===Er&&(e.minFilter=Un),new wa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},_u=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new wa(1,10,null),this._boxMesh=new Oe(new Re(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===hs||t.mapping===Os?(this._cubemapMaterial===null&&(this._cubemapMaterial=fg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ug(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ug(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function yu(n,t,e){return new _l(n,{minFilter:Er,generateMipmaps:t,type:On,colorSpace:To,depthBuffer:e})}function Pa(n,t,e){return new mn({name:n,uniforms:t,vertexShader:Ce.cube_vert,fragmentShader:e,side:An,blending:Sr,depthTest:!1,depthWrite:!1})}function ug(n){return Pa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function fg(n){return Pa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var SM=256,dg=256,wM=512,Zd=class{constructor(t){this._cubeMapGenerator=new _u(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(mu(6/r),16),SM),o=Math.min(2*a,dg),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=yu(a,!1,!1),i.texture.minFilter=Un);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=EM());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===hs||t.mapping===Os?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(mu(s),dg),wM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=yu(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function EM(){return Pa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var qt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},qi={basic:{uniforms:In([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.fog]),vertexShader:Ce.meshbasic_vert,fragmentShader:Ce.meshbasic_frag},lambert:{uniforms:In([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:Ce.meshlambert_vert,fragmentShader:Ce.meshlambert_frag},phong:{uniforms:In([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphong_vert,fragmentShader:Ce.meshphong_frag},standard:{uniforms:In([qt.common,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.roughnessmap,qt.metalnessmap,qt.fog,qt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag},toon:{uniforms:In([qt.common,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.gradientmap,qt.fog,qt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Ce.meshtoon_vert,fragmentShader:Ce.meshtoon_frag},matcap:{uniforms:In([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,{matcap:{value:null}}]),vertexShader:Ce.meshmatcap_vert,fragmentShader:Ce.meshmatcap_frag},points:{uniforms:In([qt.points,qt.fog]),vertexShader:Ce.points_vert,fragmentShader:Ce.points_frag},dashed:{uniforms:In([qt.common,qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ce.linedashed_vert,fragmentShader:Ce.linedashed_frag},depth:{uniforms:In([qt.common,qt.displacementmap]),vertexShader:Ce.depth_vert,fragmentShader:Ce.depth_frag},normal:{uniforms:In([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,{opacity:{value:1}}]),vertexShader:Ce.meshnormal_vert,fragmentShader:Ce.meshnormal_frag},sprite:{uniforms:In([qt.sprite,qt.fog]),vertexShader:Ce.sprite_vert,fragmentShader:Ce.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ce.background_vert,fragmentShader:Ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:Ce.backgroundCube_vert,fragmentShader:Ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ce.cube_vert,fragmentShader:Ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ce.equirect_vert,fragmentShader:Ce.equirect_frag},distance:{uniforms:In([qt.common,qt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ce.distance_vert,fragmentShader:Ce.distance_frag},shadow:{uniforms:In([qt.lights,qt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:Ce.shadow_vert,fragmentShader:Ce.shadow_frag}};qi.physical={uniforms:In([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag};var xu={r:0,b:0,g:0},TM=new ue,Dg=new Se;Dg.set(-1,0,0,0,1,0,0,0,1);function AM(n,t,e,i,s,r){let a=new Yt(0),o=s===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,p=null;function x(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let _=S.mapping;(_===hs||_===Os||_===cl||_===hl)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(w):S=t.get(S)}return S}function g(w){let S=w.background,_=d.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(w,_));let b=w.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==b){let E=S.image;if(!(E&&(S.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;p===null&&(p=new Zd(n)),_.renderTarget=p.fromTexture(S,b,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function m(w){let S=!1,_=x(w);_===null?y(a,o):_&&_.isColor&&(y(_,1),S=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(w,S){let _=x(S);_&&_.isCubeTexture?(c===void 0&&(c=new Oe(new Re(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:Ar(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(TM.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Dg),c.material.toneMapped=Ne.getTransfer(_.colorSpace)!==ze,(u!==_||f!==_.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,h=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Oe(new bn(2,2),new mn({name:"BackgroundMaterial",uniforms:Ar(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ne.getTransfer(_.colorSpace)!==ze,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,h=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function y(w,S){w.getRGB(xu,Bd(n)),e.buffers.color.setClear(xu.r,xu.g,xu.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),o=S,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,y(a,o)},render:m,addToRenderList:v,dispose:M}}function RM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(P,L,N,B,H){let nt=!1,Y=f(P,B,N,L);r!==Y&&(r=Y,c(r.object)),nt=d(P,B,N,H),nt&&p(P,B,N,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(nt||a)&&(a=!1,M(P,L,N,B),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function u(P){return n.deleteVertexArray(P)}function f(P,L,N,B){let H=B.wireframe===!0,nt=i[L.id];nt===void 0&&(nt={},i[L.id]=nt);let Y=P.isInstancedMesh===!0?P.id:0,lt=nt[Y];lt===void 0&&(lt={},nt[Y]=lt);let rt=lt[N.id];rt===void 0&&(rt={},lt[N.id]=rt);let ft=rt[H];return ft===void 0&&(ft=h(l()),rt[H]=ft),ft}function h(P){let L=[],N=[],B=[];for(let H=0;H<e;H++)L[H]=0,N[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:B,object:P,attributes:{},index:null}}function d(P,L,N,B){let H=r.attributes,nt=L.attributes,Y=0,lt=N.getAttributes();for(let rt in lt)if(lt[rt].location>=0){let Ct=H[rt],Vt=nt[rt];if(Vt===void 0&&(rt==="instanceMatrix"&&P.instanceMatrix&&(Vt=P.instanceMatrix),rt==="instanceColor"&&P.instanceColor&&(Vt=P.instanceColor)),Ct===void 0||Ct.attribute!==Vt||Vt&&Ct.data!==Vt.data)return!0;Y++}return r.attributesNum!==Y||r.index!==B}function p(P,L,N,B){let H={},nt=L.attributes,Y=0,lt=N.getAttributes();for(let rt in lt)if(lt[rt].location>=0){let Ct=nt[rt];Ct===void 0&&(rt==="instanceMatrix"&&P.instanceMatrix&&(Ct=P.instanceMatrix),rt==="instanceColor"&&P.instanceColor&&(Ct=P.instanceColor));let Vt={};Vt.attribute=Ct,Ct&&Ct.data&&(Vt.data=Ct.data),H[rt]=Vt,Y++}r.attributes=H,r.attributesNum=Y,r.index=B}function x(){let P=r.newAttributes;for(let L=0,N=P.length;L<N;L++)P[L]=0}function g(P){m(P,0)}function m(P,L){let N=r.newAttributes,B=r.enabledAttributes,H=r.attributeDivisors;N[P]=1,B[P]===0&&(n.enableVertexAttribArray(P),B[P]=1),H[P]!==L&&(n.vertexAttribDivisor(P,L),H[P]=L)}function v(){let P=r.newAttributes,L=r.enabledAttributes;for(let N=0,B=L.length;N<B;N++)L[N]!==P[N]&&(n.disableVertexAttribArray(N),L[N]=0)}function y(P,L,N,B,H,nt,Y){Y===!0?n.vertexAttribIPointer(P,L,N,H,nt):n.vertexAttribPointer(P,L,N,B,H,nt)}function M(P,L,N,B){x();let H=B.attributes,nt=N.getAttributes(),Y=L.defaultAttributeValues;for(let lt in nt){let rt=nt[lt];if(rt.location>=0){let ft=H[lt];if(ft===void 0&&(lt==="instanceMatrix"&&P.instanceMatrix&&(ft=P.instanceMatrix),lt==="instanceColor"&&P.instanceColor&&(ft=P.instanceColor)),ft!==void 0){let Ct=ft.normalized,Vt=ft.itemSize,ae=t.get(ft);if(ae===void 0)continue;let ut=ae.buffer,V=ae.type,Z=ae.bytesPerElement,W=V===n.INT||V===n.UNSIGNED_INT||ft.gpuType===Lh;if(ft.isInterleavedBufferAttribute){let q=ft.data,at=q.isInterleavedBuffer===!0?q.stride:q.itemSize,It=ft.offset;if(q.isInstancedInterleavedBuffer||q.isInstancedBufferAttribute){for(let Tt=0;Tt<rt.locationSize;Tt++)m(rt.location+Tt,q.meshPerAttribute);P.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Tt=0;Tt<rt.locationSize;Tt++)g(rt.location+Tt);n.bindBuffer(n.ARRAY_BUFFER,ut);for(let Tt=0;Tt<rt.locationSize;Tt++)y(rt.location+Tt,Vt/rt.locationSize,V,Ct,at*Z,(It+Vt/rt.locationSize*Tt)*Z,W)}else{if(ft.isInstancedBufferAttribute){for(let q=0;q<rt.locationSize;q++)m(rt.location+q,ft.meshPerAttribute);P.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let q=0;q<rt.locationSize;q++)g(rt.location+q);n.bindBuffer(n.ARRAY_BUFFER,ut);for(let q=0;q<rt.locationSize;q++)y(rt.location+q,Vt/rt.locationSize,V,Ct,Vt*Z,Vt/rt.locationSize*q*Z,W)}}else if(Y!==void 0){let Ct=Y[lt];if(Ct!==void 0)switch(Ct.length){case 2:n.vertexAttrib2fv(rt.location,Ct);break;case 3:n.vertexAttrib3fv(rt.location,Ct);break;case 4:n.vertexAttrib4fv(rt.location,Ct);break;default:n.vertexAttrib1fv(rt.location,Ct)}}}}v()}function w(){E();for(let P in i){let L=i[P];for(let N in L){let B=L[N];for(let H in B){let nt=B[H];for(let Y in nt)u(nt[Y].object),delete nt[Y];delete B[H]}}delete i[P]}}function S(P){if(i[P.id]===void 0)return;let L=i[P.id];for(let N in L){let B=L[N];for(let H in B){let nt=B[H];for(let Y in nt)u(nt[Y].object),delete nt[Y];delete B[H]}}delete i[P.id]}function _(P){for(let L in i){let N=i[L];for(let B in N){let H=N[B];if(H[P.id]===void 0)continue;let nt=H[P.id];for(let Y in nt)u(nt[Y].object),delete nt[Y];delete H[P.id]}}}function b(P){for(let L in i){let N=i[L],B=P.isInstancedMesh===!0?P.id:0,H=N[B];if(H!==void 0){for(let nt in H){let Y=H[nt];for(let lt in Y)u(Y[lt].object),delete Y[lt];delete H[nt]}delete N[B],Object.keys(N).length===0&&delete i[L]}}}function E(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function CM(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function IM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Si&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===On&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Vn&&_!==ni&&!b&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(_e("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&_e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&_e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:M,maxSamples:w,samples:S}}function PM(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Mi,o=new Se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||i!==0||s;return s=h,i=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let v=r?0:i,y=v*4,M=m.clippingState||null;l.value=M,M=u(p,h,y,d);for(let w=0;w!==y;++w)M[w]=e[w];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,h,d,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,M=d;y!==x;++y,M+=4)a.copy(f[y]).applyMatrix4(v,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var pg=256,LM=3,DM=20,Ng=256,Ug=16,NM=3,UM=new O,FM=new Yt,Ia=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _u(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=UM}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(FM));let g=new wa(i,s,u);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(pg,mu(t))}_fromTexture(t,e){t.mapping===hs||t.mapping===Os?this._setSize(t.image.length===0?pg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=yu(t,!1,!1),i=Math.log2(t)-LM;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=yu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=OM(),this._integrationMaterial=BM());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ug);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-NM)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Ng*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=kM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function OM(){return Pa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ng}u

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
	`)}function BM(){return Pa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ug}},`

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
	`)}function kM(){return Pa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${DM}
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
	`)}function zM(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===cl||d===hl)if(t.has(h)){let p=t.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new _l(p.height);return x.fromEquirectangularTexture(n,h),t.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===cl||d===hl,x=d===hs||d===Os;if(p||x){let g=e.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return i===null&&(i=new Ia(n)),g=p?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let v=h.image;return p&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Ia(n)),g=p?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,d){return d===cl?h.mapping=hs:d===hl&&(h.mapping=Os),h}function l(h){let d=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function HM(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ui("WebGLRenderer: "+i+" extension not supported."),s}}}function GM(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(p){let x=p.attributes;for(let g in x)t.update(x[g],n.ARRAY_BUFFER)}function f(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=x!==null?x.count:g.count-1,y=g.count>=65535?No:Do,M=new y(Math.ceil(v/3)*6,1),w=M.array;if(x!==null){let _=x.array;m=x.version;for(let b=0,E=0;b<v;b+=3){let T=_[b+0],P=_[b+1],L=_[b+2];w[E++]=T,w[E++]=P,w[E++]=P,w[E++]=L,w[E++]=L,w[E++]=T}}else{m=g.version;for(let _=0,b=0;_<v;_+=3){let E=_+0,T=_+1,P=_+2;w[b++]=E,w[b++]=T,w[b++]=T,w[b++]=P,w[b++]=P,w[b++]=E}}M.version=m;let S=r.get(p);S&&t.remove(S),r.set(p,M)}function h(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function VM(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){n.drawElements(i,h,r,f*a),e.update(h,i,1)}function c(f,h,d){d!==0&&(n.drawElementsInstanced(i,h,r,f*a,d),e.update(h,i,d))}function u(f,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,d);let x=0;for(let g=0;g<d;g++)x+=h[g];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function WM(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function XM(n,t,e){let i=new WeakMap,s=new Ge;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==f){let E=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let M=o.attributes.position.count*y,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*w*4*f),_=new Io(S,M,w,f);_.type=ni,_.needsUpdate=!0;let b=y*4;for(let T=0;T<f;T++){let P=g[T],L=m[T],N=v[T],B=M*w*4*T;for(let H=0;H<P.count;H++){let nt=H*b;d===!0&&(s.fromBufferAttribute(P,H),S[B+nt+0]=s.x,S[B+nt+1]=s.y,S[B+nt+2]=s.z,S[B+nt+3]=0),p===!0&&(s.fromBufferAttribute(L,H),S[B+nt+4]=s.x,S[B+nt+5]=s.y,S[B+nt+6]=s.z,S[B+nt+7]=0),x===!0&&(s.fromBufferAttribute(N,H),S[B+nt+8]=s.x,S[B+nt+9]=s.y,S[B+nt+10]=s.z,S[B+nt+11]=N.itemSize===4?s.w:1)}}h={count:f,texture:_,size:new yt(M,w)},i.set(o,h),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function qM(n,t,e,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var YM={[vd]:"LINEAR_TONE_MAPPING",[_d]:"REINHARD_TONE_MAPPING",[yd]:"CINEON_TONE_MAPPING",[ll]:"ACES_FILMIC_TONE_MAPPING",[bd]:"AGX_TONE_MAPPING",[Sd]:"NEUTRAL_TONE_MAPPING",[Md]:"CUSTOM_TONE_MAPPING"};function $M(n,t,e,i,s,r){let a=new dn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ue;u.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new he([0,2,0,0,2,0],2));let f=new mh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Oe(u,f),d=new Mr(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,v=null,y=[],M=!1,w=performance.now();this.setSize=function(S,_){a.setSize(S,_),o!==null&&o.setSize(S,_),l!==null&&l.setSize(S,_);for(let b=0;b<y.length;b++){let E=y[b];E.setSize&&E.setSize(S,_)}},this.setEffects=function(S){y=S,M=y.length>0&&y[0].isRenderPass===!0;let _=a.width,b=a.height;y.length>0&&o===null&&(o=new dn(_,b,{type:On,depthBuffer:!1,stencilBuffer:!1}),l=new dn(_,b,{type:On,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&y.some(T=>T.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new bi(_,b),r===!0&&(c.format=Wi,c.type=Tr)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let T=0;T<y.length;T++){let P=y[T];P.setSize&&P.setSize(_,b),E&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,_){if(g||S.toneMapping===Vi&&y.length===0)return!1;if(v=_,_!==null){let b=_.width,E=_.height;(a.width!==b||a.height!==E)&&this.setSize(b,E)}return M===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=Vi,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=m,g=!0;let _=performance.now(),b=(_-w)/1e3;w=_;let E=a,T=o;for(let P=0;P<y.length;P++){let L=y[P];L.enabled!==!1&&(L.render(S,T,E,b),L.needsSwap!==!1&&(E=T,T=T===o?l:o))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,f.defines={},Ne.getTransfer(p)===ze&&(f.defines.SRGB_TRANSFER="");let P=YM[x];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=E.texture,S.setRenderTarget(v),S.render(h,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var Fg=new Fn,Og=new bi(1,1),Bg=new zo(1),kg=new Io,zg=new nh,Hg=new ko,mg=[],gg=[],xg=new Float32Array(16),vg=new Float32Array(9),_g=new Float32Array(4);function La(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=mg[s];if(r===void 0&&(r=new Float32Array(s),mg[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function vn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function _n(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function bu(n,t){let e=gg[t];e===void 0&&(e=new Int32Array(t),gg[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ZM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function JM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2fv(this.addr,t),_n(e,t)}}function KM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;n.uniform3fv(this.addr,t),_n(e,t)}}function jM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4fv(this.addr,t),_n(e,t)}}function QM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,i))return;_g.set(i),n.uniformMatrix2fv(this.addr,!1,_g),_n(e,i)}}function tb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,i))return;vg.set(i),n.uniformMatrix3fv(this.addr,!1,vg),_n(e,i)}}function eb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,i))return;xg.set(i),n.uniformMatrix4fv(this.addr,!1,xg),_n(e,i)}}function nb(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ib(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2iv(this.addr,t),_n(e,t)}}function sb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;n.uniform3iv(this.addr,t),_n(e,t)}}function rb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4iv(this.addr,t),_n(e,t)}}function ab(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ob(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2uiv(this.addr,t),_n(e,t)}}function lb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;n.uniform3uiv(this.addr,t),_n(e,t)}}function cb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4uiv(this.addr,t),_n(e,t)}}function Su(n){return n.version===0&&(n.compareFunction=Nd,n.needsUpdate=!0),n}function hb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Su(Og):r=Fg,e.setTexture2D(t||r,s)}function ub(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||zg,s)}function fb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Su(Bg):r=Hg,e.setTextureCube(t||r,s)}function db(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||kg,s)}function pb(n){switch(n){case 5126:return ZM;case 35664:return JM;case 35665:return KM;case 35666:return jM;case 35674:return QM;case 35675:return tb;case 35676:return eb;case 5124:case 35670:return nb;case 35667:case 35671:return ib;case 35668:case 35672:return sb;case 35669:case 35673:return rb;case 5125:return ab;case 36294:return ob;case 36295:return lb;case 36296:return cb;case 35678:case 36198:case 36298:case 36306:case 35682:return hb;case 35679:case 36299:case 36307:return ub;case 35680:case 36300:case 36308:case 36293:return fb;case 36289:case 36303:case 36311:case 36292:return db}}function mb(n,t){n.uniform1fv(this.addr,t)}function gb(n,t){let e=La(t,this.size,2);n.uniform2fv(this.addr,e)}function xb(n,t){let e=La(t,this.size,3);n.uniform3fv(this.addr,e)}function vb(n,t){let e=La(t,this.size,4);n.uniform4fv(this.addr,e)}function _b(n,t){let e=La(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function yb(n,t){let e=La(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Mb(n,t){let e=La(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function bb(n,t){n.uniform1iv(this.addr,t)}function Sb(n,t){n.uniform2iv(this.addr,t)}function wb(n,t){n.uniform3iv(this.addr,t)}function Eb(n,t){n.uniform4iv(this.addr,t)}function Tb(n,t){n.uniform1uiv(this.addr,t)}function Ab(n,t){n.uniform2uiv(this.addr,t)}function Rb(n,t){n.uniform3uiv(this.addr,t)}function Cb(n,t){n.uniform4uiv(this.addr,t)}function Ib(n,t,e){let i=this.cache,s=t.length,r=bu(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Su(Og):a=Fg;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Pb(n,t,e){let i=this.cache,s=t.length,r=bu(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||zg,r[a])}function Lb(n,t,e){let i=this.cache,s=t.length,r=bu(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Su(Bg):a=Hg;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Db(n,t,e){let i=this.cache,s=t.length,r=bu(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||kg,r[a])}function Nb(n){switch(n){case 5126:return mb;case 35664:return gb;case 35665:return xb;case 35666:return vb;case 35674:return _b;case 35675:return yb;case 35676:return Mb;case 5124:case 35670:return bb;case 35667:case 35671:return Sb;case 35668:case 35672:return wb;case 35669:case 35673:return Eb;case 5125:return Tb;case 36294:return Ab;case 36295:return Rb;case 36296:return Cb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ib;case 35679:case 36299:case 36307:return Pb;case 35680:case 36300:case 36308:case 36293:return Lb;case 36289:case 36303:case 36311:case 36292:return Db}}var Jd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=pb(e.type)}},Kd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Nb(e.type)}},jd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Yd=/(\w+)(\])?(\[|\.)?/g;function yg(n,t){n.seq.push(t),n.map[t.id]=t}function Ub(n,t,e){let i=n.name,s=i.length;for(Yd.lastIndex=0;;){let r=Yd.exec(i),a=Yd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){yg(e,c===void 0?new Jd(o,n,t):new Kd(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new jd(o),yg(e,f)),e=f}}}var Ca=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ub(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Mg(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Fb=37297,Ob=0;function Bb(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var bg=new Se;function kb(n){Ne._getMatrix(bg,Ne.workingColorSpace,n);let t=`mat3( ${bg.elements.map(e=>e.toFixed(4))} )`;switch(Ne.getTransfer(n)){case Ao:return[t,"LinearTransferOETF"];case ze:return[t,"sRGBTransferOETF"];default:return _e("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Sg(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Bb(n.getShaderSource(t),o)}else return r}function zb(n,t){let e=kb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Hb={[vd]:"Linear",[_d]:"Reinhard",[yd]:"Cineon",[ll]:"ACESFilmic",[bd]:"AgX",[Sd]:"Neutral",[Md]:"Custom"};function Gb(n,t){let e=Hb[t];return e===void 0?(_e("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var vu=new O;function Vb(){Ne.getLuminanceCoefficients(vu);let n=vu.x.toFixed(4),t=vu.y.toFixed(4),e=vu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vl).join(`
`)}function Xb(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function qb(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function vl(n){return n!==""}function wg(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Eg(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Yb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qd(n){return n.replace(Yb,$b)}function $b(n,t){let e=Ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Qd(e)}var Zb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tg(n){return n.replace(Zb,Jb)}function Jb(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ag(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Kb={[br]:"SHADOWMAP_TYPE_PCF",[Ea]:"SHADOWMAP_TYPE_VSM"};function jb(n){return Kb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Qb={[Os]:"ENVMAP_MODE_REFRACTION"};function tS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Qb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var eS={[ol]:"ENVMAP_BLENDING_MULTIPLY",[k0]:"ENVMAP_BLENDING_MIX",[z0]:"ENVMAP_BLENDING_ADD"};function nS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":eS[n.combine]||"ENVMAP_BLENDING_NONE"}function iS(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=jb(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=tS(e),f=nS(e),h=Wb(e),d=Xb(r),p=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(vl).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(vl).join(`
`),g.length>0&&(g+=`
`)):(x=[Ag(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vl).join(`
`),g=[Ag(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?Ce.tonemapping_pars_fragment:"",e.toneMapping!==Vi?Gb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ce.colorspace_pars_fragment,zb("linearToOutputTexel",e.outputColorSpace),Vb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vl).join(`
`)),a=Qd(a),a=wg(a,e),a=Eg(a,e),o=Qd(o),o=wg(o,e),o=Eg(o,e),a=Tg(a),o=Tg(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Fd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+x+a,y=m+g+o,M=Mg(s,s.VERTEX_SHADER,v),w=Mg(s,s.FRAGMENT_SHADER,y);s.attachShader(p,M),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(T){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",L=s.getShaderInfoLog(M)||"",N=s.getShaderInfoLog(w)||"",B=P.trim(),H=L.trim(),nt=N.trim(),Y=!0,lt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,M,w);else{let rt=Sg(s,M,"vertex"),ft=Sg(s,w,"fragment");ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+B+`
`+rt+`
`+ft)}else B!==""?_e("WebGLProgram: Program Info Log:",B):(H===""||nt==="")&&(lt=!1);lt&&(T.diagnostics={runnable:Y,programLog:B,vertexShader:{log:H,prefix:x},fragmentShader:{log:nt,prefix:g}})}s.deleteShader(M),s.deleteShader(w),_=new Ca(s,p),b=qb(s,p)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(p,Fb)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ob++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=w,this}var sS=0,tp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ep(t),e.set(t,i)),i}},ep=class{constructor(t){this.id=sS++,this.code=t,this.usedTimes=0}};function rS(n){return n===Bs||n===ml||n===gl}function aS(n,t,e,i,s,r){let a=new Po,o=new tp,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,b,E,T,P,L){let N=T.fog,B=P.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,nt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Y=t.get(_.envMap||H,nt),lt=h[_.type],rt=i.precision;_.precision!==null&&(rt=i.getMaxPrecision(_.precision),rt!==_.precision&&_e("WebGLProgram.getParameters:",_.precision,"not supported, using",rt,"instead."));let ft=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Ct=ft!==void 0?ft.length:0,Vt=0;B.morphAttributes.position!==void 0&&(Vt=1),B.morphAttributes.normal!==void 0&&(Vt=2),B.morphAttributes.color!==void 0&&(Vt=3);let ae,ut,V,Z;if(lt){let Wt=qi[lt];ae=Wt.vertexShader,ut=Wt.fragmentShader}else{ae=_.vertexShader,ut=_.fragmentShader;let Wt=o.getVertexShaderStage(_),Te=o.getFragmentShaderStage(_);o.update(_,Wt,Te),V=Wt.id,Z=Te.id}let W=n.getRenderTarget(),q=n.state.buffers.depth.getReversed(),at=P.isInstancedMesh===!0,It=P.isBatchedMesh===!0,Tt=!!_.map,Pt=!!_.matcap,jt=!!Y,dt=jt&&Y.isPMREMTexture===!0,pt=!!_.aoMap,bt=!!_.lightMap,Ut=!!_.bumpMap&&_.wireframe===!1,Dt=!!_.normalMap,$t=!!_.displacementMap,ee=!!_.emissiveMap,be=!!_.metalnessMap,xe=!!_.roughnessMap,D=_.anisotropy>0,C=_.clearcoat>0,X=_.diffuseRoughness>0,Q=_.dispersion>0,ct=_.retroreflectivity>0,ht=_.iridescence>0,ie=_.sheen>0,Jt=_.transmission>0,kt=D&&!!_.anisotropyMap,U=C&&!!_.clearcoatMap,R=C&&!!_.clearcoatNormalMap,K=C&&!!_.clearcoatRoughnessMap,St=X&&!!_.diffuseRoughnessMap,j=ht&&!!_.iridescenceMap,wt=ht&&!!_.iridescenceThicknessMap,At=ie&&!!_.sheenColorMap,xt=ie&&!!_.sheenRoughnessMap,gt=!!_.specularMap,Nt=!!_.specularColorMap,Zt=!!_.specularIntensityMap,k=Jt&&!!_.transmissionMap,mt=Jt&&!!_.thicknessMap,Et=!!_.gradientMap,Ft=!!_.alphaMap,zt=_.alphaTest>0,Ht=!!_.alphaHash,pe=!!_.extensions,Rt=Vi;_.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Rt=n.toneMapping);let we=dt?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,ne={shaderID:lt,shaderType:_.type,shaderName:_.name,vertexShader:ae,fragmentShader:ut,defines:_.defines,customVertexShaderID:V,customFragmentShaderID:Z,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:rt,batching:It,batchingColor:It&&P._colorsTexture!==null,instancing:at,instancingColor:at&&P.instanceColor!==null,instancingMorph:at&&P.morphTexture!==null,outputColorSpace:W===null?n.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Ne.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Tt,matcap:Pt,envMap:jt,envMapMode:jt&&Y.mapping,envMapPMREM:dt,envMapMaxLod:dt?we.length-1:null,envMapSize:dt?we[0].width:null,aoMap:pt,lightMap:bt,bumpMap:Ut,normalMap:Dt,displacementMap:$t,emissiveMap:ee,normalMapObjectSpace:Dt&&_.normalMapType===V0,normalMapTangentSpace:Dt&&_.normalMapType===Ra,packedNormalMap:Dt&&_.normalMapType===Ra&&rS(_.normalMap.format),metalnessMap:be,roughnessMap:xe,anisotropy:D,anisotropyMap:kt,clearcoat:C,clearcoatMap:U,clearcoatNormalMap:R,clearcoatRoughnessMap:K,diffuseRoughness:X,diffuseRoughnessMap:St,dispersion:Q,retroreflection:ct,iridescence:ht,iridescenceMap:j,iridescenceThicknessMap:wt,sheen:ie,sheenColorMap:At,sheenRoughnessMap:xt,specularMap:gt,specularColorMap:Nt,specularIntensityMap:Zt,transmission:Jt,transmissionMap:k,thicknessMap:mt,gradientMap:Et,opaque:_.transparent===!1&&_.blending===Ta&&_.alphaToCoverage===!1,alphaMap:Ft,alphaTest:zt,alphaHash:Ht,combine:_.combine,mapUv:Tt&&d(_.map.channel),aoMapUv:pt&&d(_.aoMap.channel),lightMapUv:bt&&d(_.lightMap.channel),bumpMapUv:Ut&&d(_.bumpMap.channel),normalMapUv:Dt&&d(_.normalMap.channel),displacementMapUv:$t&&d(_.displacementMap.channel),emissiveMapUv:ee&&d(_.emissiveMap.channel),metalnessMapUv:be&&d(_.metalnessMap.channel),roughnessMapUv:xe&&d(_.roughnessMap.channel),anisotropyMapUv:kt&&d(_.anisotropyMap.channel),clearcoatMapUv:U&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:R&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:St&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:At&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:xt&&d(_.sheenRoughnessMap.channel),specularMapUv:gt&&d(_.specularMap.channel),specularColorMapUv:Nt&&d(_.specularColorMap.channel),specularIntensityMapUv:Zt&&d(_.specularIntensityMap.channel),transmissionMapUv:k&&d(_.transmissionMap.channel),thicknessMapUv:mt&&d(_.thicknessMap.channel),alphaMapUv:Ft&&d(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Dt||D),vertexNormals:!!B.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!B.attributes.uv&&(Tt||Ft),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||B.attributes.normal===void 0&&Dt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:q,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:Vt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Wt=>Wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:Rt,decodeVideoTexture:Tt&&_.map.isVideoTexture===!0&&Ne.getTransfer(_.map.colorSpace)===ze,decodeVideoTextureEmissive:ee&&_.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(_.emissiveMap.colorSpace)===ze,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===xn,flipSided:_.side===An,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:pe&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&_.extensions.multiDraw===!0||It)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ne.vertexUv1s=l.has(1),ne.vertexUv2s=l.has(2),ne.vertexUv3s=l.has(3),l.clear(),ne}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let E in _.defines)b.push(E),b.push(_.defines[E]);return _.isRawShaderMaterial===!1&&(g(b,_),m(b,_)),b.push(_.customProgramCacheKey),b.join()}function g(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let b=h[_.type],E;if(b){let T=qi[b];E=lg.clone(T.uniforms)}else E=_.uniforms;return E}function y(_,b){let E=u.get(b);return E!==void 0?++E.usedTimes:(E=new iS(n,b,_,s),c.push(E),u.set(b,E)),E}function M(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:y,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:S}}function oS(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function lS(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Rg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Cg(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,x,g,m){let v=n[t];return v===void 0?(v={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:g,group:m},n[t]=v):(v.id=h.id,v.object=h,v.geometry=d,v.material=p,v.materialVariant=a(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=g,v.group=m),t++,v}function l(h,d,p,x,g,m,v){v.reversedDepth===!0&&(g=-g);let y=o(h,d,p,x,g,m);p.transmission>0?i.push(y):p.transparent===!0?s.push(y):e.push(y)}function c(h,d,p,x,g,m){let v=o(h,d,p,x,g,m);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function u(h,d){e.length>1&&e.sort(h||lS),i.length>1&&i.sort(d||Rg),s.length>1&&s.sort(d||Rg)}function f(){for(let h=t,d=n.length;h<d;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function cS(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Cg,n.set(i,[a])):s>=r.length?(a=new Cg,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function hS(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Yt};break;case"SpotLight":e={position:new O,direction:new O,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function uS(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var fS=0;function dS(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function pS(n){let t=new hS,e=uS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new ue,a=new ue;function o(c){let u=0,f=0,h=0,d=0,p=0,x=0,g=0,m=0,v=0,y=0,M=0,w=0,S=0,_=0,b=0,E=0;c.sort(dS);for(let P=0,L=c.length;P<L;P++){let N=c[P],B=N.color,H=N.intensity,nt=N.distance,Y=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Bs?Y=N.shadow.map.texture:Y=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=B.r*H,f+=B.g*H,h+=B.b*H;else if(N.isSunLight){let lt=t.get(N);if(lt.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let rt=N.shadow,ft=e.get(N);ft.shadowIntensity=rt.intensity,ft.shadowBias=rt.bias,ft.shadowNormalBias=rt.normalBias,ft.shadowRadius=rt.radius,ft.shadowMapSize.copy(rt.mapSize).multiply(rt.getFrameExtents()),i.sunShadow[p]=ft,i.sunShadowMap[p]=Y;let Ct=rt.getViewportCount();for(let Vt=0;Vt<Ct;Vt++)i.sunShadowMatrix[x+Vt]=rt.getMatrix(Vt),i.sunShadowCascade[x+Vt]=rt._cascadeData[Vt];x+=Ct,p++}i.sun[d]=lt,d++}else if(N.isDirectionalLight){let lt=t.get(N);if(lt.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let rt=N.shadow,ft=e.get(N);ft.shadowIntensity=rt.intensity,ft.shadowBias=rt.bias,ft.shadowNormalBias=rt.normalBias,ft.shadowRadius=rt.radius,ft.shadowMapSize=rt.mapSize,i.directionalShadow[g]=ft,i.directionalShadowMap[g]=Y,i.directionalShadowMatrix[g]=N.shadow.matrix,w++}i.directional[g]=lt,g++}else if(N.isSpotLight){let lt=t.get(N);lt.position.setFromMatrixPosition(N.matrixWorld),lt.color.copy(B).multiplyScalar(H),lt.distance=nt,lt.coneCos=Math.cos(N.angle),lt.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),lt.decay=N.decay,i.spot[v]=lt;let rt=N.shadow;if(N.map&&(i.spotLightMap[b]=N.map,b++,rt.updateMatrices(N),N.castShadow&&E++),i.spotLightMatrix[v]=rt.matrix,N.castShadow){let ft=e.get(N);ft.shadowIntensity=rt.intensity,ft.shadowBias=rt.bias,ft.shadowNormalBias=rt.normalBias,ft.shadowRadius=rt.radius,ft.shadowMapSize=rt.mapSize,i.spotShadow[v]=ft,i.spotShadowMap[v]=Y,_++}v++}else if(N.isRectAreaLight){let lt=t.get(N);lt.color.copy(B).multiplyScalar(H),lt.halfWidth.set(N.width*.5,0,0),lt.halfHeight.set(0,N.height*.5,0),i.rectArea[y]=lt,y++}else if(N.isPointLight){let lt=t.get(N);if(lt.color.copy(N.color).multiplyScalar(N.intensity),lt.distance=N.distance,lt.decay=N.decay,N.castShadow){let rt=N.shadow,ft=e.get(N);ft.shadowIntensity=rt.intensity,ft.shadowBias=rt.bias,ft.shadowNormalBias=rt.normalBias,ft.shadowRadius=rt.radius,ft.shadowMapSize=rt.mapSize,ft.shadowCameraNear=rt.camera.near,ft.shadowCameraFar=rt.camera.far,i.pointShadow[m]=ft,i.pointShadowMap[m]=Y,i.pointShadowMatrix[m]=N.shadow.matrix,S++}i.point[m]=lt,m++}else if(N.isHemisphereLight){let lt=t.get(N);lt.skyColor.copy(N.color).multiplyScalar(H),lt.groundColor.copy(N.groundColor).multiplyScalar(H),i.hemi[M]=lt,M++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=qt.LTC_FLOAT_1,i.rectAreaLTC2=qt.LTC_FLOAT_2):(i.rectAreaLTC1=qt.LTC_HALF_1,i.rectAreaLTC2=qt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let T=i.hash;(T.sunLength!==d||T.directionalLength!==g||T.pointLength!==m||T.spotLength!==v||T.rectAreaLength!==y||T.hemiLength!==M||T.numSunShadows!==p||T.numDirectionalShadows!==w||T.numPointShadows!==S||T.numSpotShadows!==_||T.numSpotMaps!==b)&&(i.sun.length=d,i.directional.length=g,i.spot.length=v,i.rectArea.length=y,i.point.length=m,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-E,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=E,T.sunLength=d,T.directionalLength=g,T.pointLength=m,T.spotLength=v,T.rectAreaLength=y,T.hemiLength=M,T.numSunShadows=p,T.numDirectionalShadows=w,T.numPointShadows=S,T.numSpotShadows=_,T.numSpotMaps=b,i.version=fS++)}function l(c,u){let f=0,h=0,d=0,p=0,x=0,g=0,m=u.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){let M=c[v];if(M.isSunLight){let w=i.sun[f];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),f++}else if(M.isDirectionalLight){let w=i.directional[h];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),h++}else if(M.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let w=i.hemi[g];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Ig(n){let t=new pS(n),e=[],i=[],s=[];function r(f){u.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function mS(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ig(n),t.set(s,[o])):r>=a.length?(o=new Ig(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var gS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xS=`uniform sampler2D shadow_pass;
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
}`,vS=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],_S=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Pg=new ue,xl=new O,$d=new O;function yS(n,t,e){let i=new Is,s=new yt,r=new yt,a=new Ge,o=new gh,l=new xh,c={},u=e.maxTextureSize,f={[Gi]:An,[An]:Gi,[xn]:xn},h=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:gS,fragmentShader:xS}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ue;p.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Oe(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=br;let m=this.type;this.render=function(S,_,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===y0&&(_e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=br);let E=n.getRenderTarget(),T=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Sr),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=m!==this.type;N&&_.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(H=>H.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,H=S.length;B<H;B++){let nt=S[B],Y=nt.shadow;if(Y===void 0){_e("WebGLShadowMap:",nt,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let lt=Y.getFrameExtents();s.multiply(lt),r.copy(Y.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/lt.x),s.x=r.x*lt.x,Y.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/lt.y),s.y=r.y*lt.y,Y.mapSize.y=r.y));let rt=n.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=rt,Y.map===null||N===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Ea){if(nt.isPointLight){_e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new dn(s.x,s.y,{format:Bs,type:On,minFilter:Un,magFilter:Un,generateMipmaps:!1}),Y.map.texture.name=nt.name+".shadowMap",Y.map.depthTexture=new bi(s.x,s.y,ni),Y.map.depthTexture.name=nt.name+".shadowMapDepth",Y.map.depthTexture.format=Fi,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=tn,Y.map.depthTexture.magFilter=tn}else nt.isPointLight?(Y.map=new _l(s.x),Y.map.depthTexture=new zo(s.x,ei)):(Y.map=new dn(s.x,s.y),Y.map.depthTexture=new bi(s.x,s.y,ei)),Y.map.depthTexture.name=nt.name+".shadowMap",Y.map.depthTexture.format=Fi,this.type===br?(Y.map.depthTexture.compareFunction=rt?Dd:Ld,Y.map.depthTexture.minFilter=Un,Y.map.depthTexture.magFilter=Un):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=tn,Y.map.depthTexture.magFilter=tn);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let ft=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();nt.isPointLight!==!0&&Y.updateMatrices(nt,b);let Ct=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:b.layers;for(let Vt=0;Vt<ft;Vt++){let ae=Y.getCamera(Vt);if(nt.isPointLight){let ut=Y.camera,V=Y.matrix,Z=nt.distance||ut.far;Z!==ut.far&&(ut.far=Z,ut.updateProjectionMatrix()),xl.setFromMatrixPosition(nt.matrixWorld),ut.position.copy(xl),$d.copy(ut.position),$d.add(vS[Vt]),ut.up.copy(_S[Vt]),ut.lookAt($d),ut.updateMatrixWorld(),V.makeTranslation(-xl.x,-xl.y,-xl.z),Pg.multiplyMatrices(ut.projectionMatrix,ut.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(Pg,ut.coordinateSystem,ut.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)n.setRenderTarget(Y.map,Vt),n.clear();else{Vt===0&&(n.setRenderTarget(Y.map),n.clear());let ut=Y.getViewport(Vt);a.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),L.viewport(a)}i=Y.getFrustum(Vt),M(_,b,ae,nt,Ct,this.type)}Y.isPointLightShadow!==!0&&this.type===Ea&&v(Y,b),Y.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(E,T,P)};function v(S,_){let b=t.update(x);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new dn(s.x,s.y,{format:Bs,type:On}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(_,null,b,h,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(_,null,b,d,x,null)}function y(S,_,b,E){let T=null,P=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)T=P;else if(T=b.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let L=T.uuid,N=_.uuid,B=c[L];B===void 0&&(B={},c[L]=B);let H=B[N];H===void 0&&(H=T.clone(),B[N]=H,_.addEventListener("dispose",w)),T=H}if(T.visible=_.visible,T.wireframe=_.wireframe,E===Ea?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:f[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let L=n.properties.get(T);L.light=b}return T}function M(S,_,b,E,T,P){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===Ea)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let B=t.update(S),H=S.material;if(Array.isArray(H)){let nt=B.groups;for(let Y=0,lt=nt.length;Y<lt;Y++){let rt=nt[Y],ft=H[rt.materialIndex];if(ft&&ft.visible){let Ct=y(S,ft,E,P);S.onBeforeShadow(n,S,_,b,B,Ct,rt),n.renderBufferDirect(b,null,B,Ct,S,rt),S.onAfterShadow(n,S,_,b,B,Ct,rt)}}}else if(H.visible){let nt=y(S,H,E,P);S.onBeforeShadow(n,S,_,b,B,nt,null),n.renderBufferDirect(b,null,B,nt,S,null),S.onAfterShadow(n,S,_,b,B,nt,null)}}let N=S.children;for(let B=0,H=N.length;B<H;B++)M(N[B],_,b,E,T,P)}function w(S){S.target.removeEventListener("dispose",w);for(let b in c){let E=c[b],T=S.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}function MS(n,t){function e(){let k=!1,mt=new Ge,Et=null,Ft=new Ge(0,0,0,0);return{setMask:function(zt){Et!==zt&&!k&&(n.colorMask(zt,zt,zt,zt),Et=zt)},setLocked:function(zt){k=zt},setClear:function(zt,Ht,pe,Rt,we){we===!0&&(zt*=Rt,Ht*=Rt,pe*=Rt),mt.set(zt,Ht,pe,Rt),Ft.equals(mt)===!1&&(n.clearColor(zt,Ht,pe,Rt),Ft.copy(mt))},reset:function(){k=!1,Et=null,Ft.set(-1,0,0,0)}}}function i(){let k=!1,mt=!1,Et=null,Ft=null,zt=null;return{setReversed:function(Ht){if(mt!==Ht){let pe=t.get("EXT_clip_control");Ht?pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.ZERO_TO_ONE_EXT):pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.NEGATIVE_ONE_TO_ONE_EXT),mt=Ht;let Rt=zt;zt=null,this.setClear(Rt)}},getReversed:function(){return mt},setTest:function(Ht){Ht?q(n.DEPTH_TEST):at(n.DEPTH_TEST)},setMask:function(Ht){Et!==Ht&&!k&&(n.depthMask(Ht),Et=Ht)},setFunc:function(Ht){if(mt&&(Ht=Q0[Ht]),Ft!==Ht){switch(Ht){case Wc:n.depthFunc(n.NEVER);break;case Xc:n.depthFunc(n.ALWAYS);break;case qc:n.depthFunc(n.LESS);break;case ha:n.depthFunc(n.LEQUAL);break;case Yc:n.depthFunc(n.EQUAL);break;case $c:n.depthFunc(n.GEQUAL);break;case Zc:n.depthFunc(n.GREATER);break;case Jc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ft=Ht}},setLocked:function(Ht){k=Ht},setClear:function(Ht){zt!==Ht&&(zt=Ht,mt&&(Ht=1-Ht),n.clearDepth(Ht))},reset:function(){k=!1,Et=null,Ft=null,zt=null,mt=!1}}}function s(){let k=!1,mt=null,Et=null,Ft=null,zt=null,Ht=null,pe=null,Rt=null,we=null;return{setTest:function(ne){k||(ne?q(n.STENCIL_TEST):at(n.STENCIL_TEST))},setMask:function(ne){mt!==ne&&!k&&(n.stencilMask(ne),mt=ne)},setFunc:function(ne,Wt,Te){(Et!==ne||Ft!==Wt||zt!==Te)&&(n.stencilFunc(ne,Wt,Te),Et=ne,Ft=Wt,zt=Te)},setOp:function(ne,Wt,Te){(Ht!==ne||pe!==Wt||Rt!==Te)&&(n.stencilOp(ne,Wt,Te),Ht=ne,pe=Wt,Rt=Te)},setLocked:function(ne){k=ne},setClear:function(ne){we!==ne&&(n.clearStencil(ne),we=ne)},reset:function(){k=!1,mt=null,Et=null,Ft=null,zt=null,Ht=null,pe=null,Rt=null,we=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],x=null,g=!1,m=null,v=null,y=null,M=null,w=null,S=null,_=null,b=new Yt(0,0,0),E=0,T=!1,P=null,L=null,N=null,B=null,H=null,nt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,lt=0,rt=n.getParameter(n.VERSION);rt.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(rt)[1]),Y=lt>=1):rt.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(rt)[1]),Y=lt>=2);let ft=null,Ct={},Vt=n.getParameter(n.SCISSOR_BOX),ae=n.getParameter(n.VIEWPORT),ut=new Ge().fromArray(Vt),V=new Ge().fromArray(ae);function Z(k,mt,Et,Ft){let zt=new Uint8Array(4),Ht=n.createTexture();n.bindTexture(k,Ht),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let pe=0;pe<Et;pe++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(mt,0,n.RGBA,1,1,Ft,0,n.RGBA,n.UNSIGNED_BYTE,zt):n.texImage2D(mt+pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,zt);return Ht}let W={};W[n.TEXTURE_2D]=Z(n.TEXTURE_2D,n.TEXTURE_2D,1),W[n.TEXTURE_CUBE_MAP]=Z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[n.TEXTURE_2D_ARRAY]=Z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),W[n.TEXTURE_3D]=Z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),q(n.DEPTH_TEST),a.setFunc(ha),Dt(!1),$t(dd),q(n.CULL_FACE),bt(Sr);function q(k){u[k]!==!0&&(n.enable(k),u[k]=!0)}function at(k){u[k]!==!1&&(n.disable(k),u[k]=!1)}function It(k,mt){return k===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===mt&&h[n.READ_FRAMEBUFFER]===mt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,mt),h[n.DRAW_FRAMEBUFFER]=mt,h[n.READ_FRAMEBUFFER]=mt,!0):h[k]===mt?!1:(n.bindFramebuffer(k,mt),h[k]=mt,!0)}function Tt(k){return k===n.FRAMEBUFFER&&(k=n.DRAW_FRAMEBUFFER),h[k]||null}function Pt(k,mt){let Et=p,Ft=!1;if(k){Et=d.get(mt),Et===void 0&&(Et=[],d.set(mt,Et));let zt=k.textures;if(Et.length!==zt.length||Et[0]!==n.COLOR_ATTACHMENT0){for(let Ht=0,pe=zt.length;Ht<pe;Ht++)Et[Ht]=n.COLOR_ATTACHMENT0+Ht;Et.length=zt.length,Ft=!0}}else Et[0]!==n.BACK&&(Et[0]=n.BACK,Ft=!0);Ft&&n.drawBuffers(Et)}function jt(k){return x!==k?(n.useProgram(k),x=k,!0):!1}let dt={[wr]:n.FUNC_ADD,[b0]:n.FUNC_SUBTRACT,[S0]:n.FUNC_REVERSE_SUBTRACT};dt[w0]=n.MIN,dt[E0]=n.MAX;let pt={[T0]:n.ZERO,[A0]:n.ONE,[R0]:n.SRC_COLOR,[gd]:n.SRC_ALPHA,[N0]:n.SRC_ALPHA_SATURATE,[L0]:n.DST_COLOR,[I0]:n.DST_ALPHA,[C0]:n.ONE_MINUS_SRC_COLOR,[xd]:n.ONE_MINUS_SRC_ALPHA,[D0]:n.ONE_MINUS_DST_COLOR,[P0]:n.ONE_MINUS_DST_ALPHA,[U0]:n.CONSTANT_COLOR,[F0]:n.ONE_MINUS_CONSTANT_COLOR,[O0]:n.CONSTANT_ALPHA,[B0]:n.ONE_MINUS_CONSTANT_ALPHA};function bt(k,mt,Et,Ft,zt,Ht,pe,Rt,we,ne){if(k===Sr){g===!0&&(at(n.BLEND),g=!1);return}if(g===!1&&(q(n.BLEND),g=!0),k!==M0){if(k!==m||ne!==T){if((v!==wr||w!==wr)&&(n.blendEquation(n.FUNC_ADD),v=wr,w=wr),ne)switch(k){case Ta:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cs:n.blendFunc(n.ONE,n.ONE);break;case pd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case md:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ve("WebGLState: Invalid blending: ",k);break}else switch(k){case Ta:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case pd:ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case md:ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ve("WebGLState: Invalid blending: ",k);break}y=null,M=null,S=null,_=null,b.set(0,0,0),E=0,m=k,T=ne}return}zt=zt||mt,Ht=Ht||Et,pe=pe||Ft,(mt!==v||zt!==w)&&(n.blendEquationSeparate(dt[mt],dt[zt]),v=mt,w=zt),(Et!==y||Ft!==M||Ht!==S||pe!==_)&&(n.blendFuncSeparate(pt[Et],pt[Ft],pt[Ht],pt[pe]),y=Et,M=Ft,S=Ht,_=pe),(Rt.equals(b)===!1||we!==E)&&(n.blendColor(Rt.r,Rt.g,Rt.b,we),b.copy(Rt),E=we),m=k,T=!1}function Ut(k,mt){k.side===xn?at(n.CULL_FACE):q(n.CULL_FACE);let Et=k.side===An;mt&&(Et=!Et),Dt(Et),k.blending===Ta&&k.transparent===!1?bt(Sr):bt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let Ft=k.stencilWrite;o.setTest(Ft),Ft&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),be(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?q(n.SAMPLE_ALPHA_TO_COVERAGE):at(n.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(k){P!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),P=k)}function $t(k){k!==v0?(q(n.CULL_FACE),k!==L&&(k===dd?n.cullFace(n.BACK):k===_0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):at(n.CULL_FACE),L=k}function ee(k){k!==N&&(Y&&n.lineWidth(k),N=k)}function be(k,mt,Et){k?(q(n.POLYGON_OFFSET_FILL),(B!==mt||H!==Et)&&(B=mt,H=Et,a.getReversed()&&(mt=-mt,Et=-Et),n.polygonOffset(mt,Et))):at(n.POLYGON_OFFSET_FILL)}function xe(k){k?q(n.SCISSOR_TEST):at(n.SCISSOR_TEST)}function D(k){k===void 0&&(k=n.TEXTURE0+nt-1),ft!==k&&(n.activeTexture(k),ft=k)}function C(k,mt,Et){Et===void 0&&(ft===null?Et=n.TEXTURE0+nt-1:Et=ft);let Ft=Ct[Et];Ft===void 0&&(Ft={type:void 0,texture:void 0},Ct[Et]=Ft),(Ft.type!==k||Ft.texture!==mt)&&(ft!==Et&&(n.activeTexture(Et),ft=Et),n.bindTexture(k,mt||W[k]),Ft.type=k,Ft.texture=mt)}function X(){let k=Ct[ft];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Q(){try{n.compressedTexImage2D(...arguments)}catch(k){ve("WebGLState:",k)}}function ct(){try{n.compressedTexImage3D(...arguments)}catch(k){ve("WebGLState:",k)}}function ht(){try{n.texSubImage2D(...arguments)}catch(k){ve("WebGLState:",k)}}function ie(){try{n.texSubImage3D(...arguments)}catch(k){ve("WebGLState:",k)}}function Jt(){try{n.compressedTexSubImage2D(...arguments)}catch(k){ve("WebGLState:",k)}}function kt(){try{n.compressedTexSubImage3D(...arguments)}catch(k){ve("WebGLState:",k)}}function U(){try{n.texStorage2D(...arguments)}catch(k){ve("WebGLState:",k)}}function R(){try{n.texStorage3D(...arguments)}catch(k){ve("WebGLState:",k)}}function K(){try{n.texImage2D(...arguments)}catch(k){ve("WebGLState:",k)}}function St(){try{n.texImage3D(...arguments)}catch(k){ve("WebGLState:",k)}}function j(k){return f[k]!==void 0?f[k]:n.getParameter(k)}function wt(k,mt){f[k]!==mt&&(n.pixelStorei(k,mt),f[k]=mt)}function At(k){ut.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),ut.copy(k))}function xt(k){V.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),V.copy(k))}function gt(k,mt){let Et=c.get(mt);Et===void 0&&(Et=new WeakMap,c.set(mt,Et));let Ft=Et.get(k);Ft===void 0&&(Ft=n.getUniformBlockIndex(mt,k.name),n.uniformBlockBinding(mt,Ft,Ft),Et.set(k,Ft))}function Nt(k,mt,Et){let zt=c.get(mt).get(k);l[zt]!==Et&&(n.bindBufferBase(n.UNIFORM_BUFFER,zt,Et),l[zt]=Et)}function Zt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},ft=null,Ct={},h={},l={},d=new WeakMap,p=[],x=null,g=!1,m=null,v=null,y=null,M=null,w=null,S=null,_=null,b=new Yt(0,0,0),E=0,T=!1,P=null,L=null,N=null,B=null,H=null,ut.set(0,0,n.canvas.width,n.canvas.height),V.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:q,disable:at,bindFramebuffer:It,getBoundFramebuffer:Tt,drawBuffers:Pt,useProgram:jt,setBlending:bt,setMaterial:Ut,setFlipSided:Dt,setCullFace:$t,setLineWidth:ee,setPolygonOffset:be,setScissorTest:xe,activeTexture:D,bindTexture:C,unbindTexture:X,compressedTexImage2D:Q,compressedTexImage3D:ct,texImage2D:K,texImage3D:St,pixelStorei:wt,getParameter:j,updateUBOMapping:gt,uniformBlockBinding:Nt,texStorage2D:U,texStorage3D:R,texSubImage2D:ht,texSubImage3D:ie,compressedTexSubImage2D:Jt,compressedTexSubImage3D:kt,scissor:At,viewport:xt,reset:Zt}}function bS(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,x=new FinalizationRegistry(U=>p.delete(U)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,R){return g?new OffscreenCanvas(U,R):Ro("canvas")}function v(U,R,K){let St=1,j=kt(U);if((j.width>K||j.height>K)&&(St=K/Math.max(j.width,j.height)),St<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let wt=Math.floor(St*j.width),At=Math.floor(St*j.height);h===void 0&&(h=m(wt,At));let xt=R?m(wt,At):h;return xt.width=wt,xt.height=At,xt.getContext("2d").drawImage(U,0,0,wt,At),_e("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+wt+"x"+At+")."),xt}else return"data"in U&&_e("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),U;return U}function y(U){return U.type===ni&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function M(U){n.generateMipmap(U)}function w(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(U,R,K,St,j,wt=!1){if(U!==null){if(n[U]!==void 0)return n[U];_e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let At;St&&(At=t.get("EXT_texture_norm16"),At||_e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let xt=R;if(R===n.RED&&(K===n.FLOAT&&(xt=n.R32F),K===n.HALF_FLOAT&&(xt=n.R16F),K===n.UNSIGNED_BYTE&&(xt=n.R8),K===n.UNSIGNED_SHORT&&At&&(xt=At.R16_EXT),K===n.SHORT&&At&&(xt=At.R16_SNORM_EXT)),R===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(xt=n.R8UI),K===n.UNSIGNED_SHORT&&(xt=n.R16UI),K===n.UNSIGNED_INT&&(xt=n.R32UI),K===n.BYTE&&(xt=n.R8I),K===n.SHORT&&(xt=n.R16I),K===n.INT&&(xt=n.R32I)),R===n.RG&&(K===n.FLOAT&&(xt=n.RG32F),K===n.HALF_FLOAT&&(xt=n.RG16F),K===n.UNSIGNED_BYTE&&(xt=n.RG8),K===n.UNSIGNED_SHORT&&At&&(xt=At.RG16_EXT),K===n.SHORT&&At&&(xt=At.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(xt=n.RG8UI),K===n.UNSIGNED_SHORT&&(xt=n.RG16UI),K===n.UNSIGNED_INT&&(xt=n.RG32UI),K===n.BYTE&&(xt=n.RG8I),K===n.SHORT&&(xt=n.RG16I),K===n.INT&&(xt=n.RG32I)),R===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(xt=n.RGB8UI),K===n.UNSIGNED_SHORT&&(xt=n.RGB16UI),K===n.UNSIGNED_INT&&(xt=n.RGB32UI),K===n.BYTE&&(xt=n.RGB8I),K===n.SHORT&&(xt=n.RGB16I),K===n.INT&&(xt=n.RGB32I)),R===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(xt=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(xt=n.RGBA16UI),K===n.UNSIGNED_INT&&(xt=n.RGBA32UI),K===n.BYTE&&(xt=n.RGBA8I),K===n.SHORT&&(xt=n.RGBA16I),K===n.INT&&(xt=n.RGBA32I)),R===n.RGB&&(K===n.UNSIGNED_SHORT&&At&&(xt=At.RGB16_EXT),K===n.SHORT&&At&&(xt=At.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(xt=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(xt=n.R11F_G11F_B10F)),R===n.RGBA){let gt=wt?Ao:Ne.getTransfer(j);K===n.FLOAT&&(xt=n.RGBA32F),K===n.HALF_FLOAT&&(xt=n.RGBA16F),K===n.UNSIGNED_BYTE&&(xt=gt===ze?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&At&&(xt=At.RGBA16_EXT),K===n.SHORT&&At&&(xt=At.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(xt=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(xt=n.RGB5_A1)}return(xt===n.R16F||xt===n.R32F||xt===n.RG16F||xt===n.RG32F||xt===n.RGBA16F||xt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),xt}function _(U,R){let K;return U?R===null||R===ei||R===Tr?K=n.DEPTH24_STENCIL8:R===ni?K=n.DEPTH32F_STENCIL8:R===Aa&&(K=n.DEPTH24_STENCIL8,_e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ei||R===Tr?K=n.DEPTH_COMPONENT24:R===ni?K=n.DEPTH_COMPONENT32F:R===Aa&&(K=n.DEPTH_COMPONENT16),K}function b(U,R){return y(U)===!0||U.isFramebufferTexture&&U.minFilter!==tn&&U.minFilter!==Un?Math.log2(Math.max(R.width,R.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?R.mipmaps.length:1}function E(U){let R=new WeakRef(U);i.get(U).__ref=R,p.add(R),x.register(U,R,R)}function T(U){let R=i.get(U).__ref;R!==void 0&&(p.delete(R),x.unregister(R))}function P(U){N(U.target)}function L(U){B(U.target)}function N(U){U.removeEventListener("dispose",P),T(U),nt(U),U.isVideoTexture&&u.delete(U),U.isHTMLTexture&&f.delete(U)}function B(U){U.removeEventListener("dispose",L),T(U),lt(U)}function H(){for(let U of p){let R=U.deref();R!==void 0&&(R.isRenderTarget===!0?B(R):N(R))}p.clear(),f.clear()}function nt(U){let R=i.get(U);if(R.__webglInit===void 0)return;let K=U.source,St=d.get(K);if(St){let j=St[R.__cacheKey];j.usedTimes--,j.usedTimes===0&&Y(U),Object.keys(St).length===0&&d.delete(K)}i.remove(U)}function Y(U){let R=i.get(U);n.deleteTexture(R.__webglTexture);let K=U.source,St=d.get(K);delete St[R.__cacheKey],a.memory.textures--}function lt(U){let R=i.get(U);R.__depthDisposeCallback&&R.__depthDisposeCallback();let K=U.depthTexture;if(K&&K.renderTarget===U&&N(K),U.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(R.__webglFramebuffer[j]))for(let wt=0;wt<R.__webglFramebuffer[j].length;wt++)n.deleteFramebuffer(R.__webglFramebuffer[j][wt]);else n.deleteFramebuffer(R.__webglFramebuffer[j]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[j])}else{if(Array.isArray(R.__webglFramebuffer))for(let j=0;j<R.__webglFramebuffer.length;j++)n.deleteFramebuffer(R.__webglFramebuffer[j]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let j=0;j<R.__webglColorRenderbuffer.length;j++)R.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[j]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let St=U.textures;for(let j=0,wt=St.length;j<wt;j++){let At=i.get(St[j]);At.__webglTexture&&(n.deleteTexture(At.__webglTexture),a.memory.textures--),i.remove(St[j])}i.remove(U)}let rt=0;function ft(){rt=0}function Ct(){return rt}function Vt(U){rt=U}function ae(){let U=rt;return U>=s.maxTextures&&_e("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),rt+=1,U}function ut(U){let R=[];return R.push(U.wrapS),R.push(U.wrapT),R.push(U.wrapR||0),R.push(U.magFilter),R.push(U.minFilter),R.push(U.anisotropy),R.push(U.internalFormat),R.push(U.format),R.push(U.type),R.push(U.generateMipmaps),R.push(U.mipmapsAutoUpdate),R.push(U.premultiplyAlpha),R.push(U.flipY),R.push(U.unpackAlignment),R.push(U.colorSpace),R.join()}function V(U,R){let K=i.get(U);if(U.isVideoTexture&&ie(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&K.__version!==U.version){let St=U.image;if(St===null)_e("WebGLRenderer: Texture marked for update but no image data found.");else if(St.complete===!1)_e("WebGLRenderer: Texture marked for update but image is incomplete");else{bt(K,U,R);return}}else U.isExternalTexture&&(K.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+R)}function Z(U,R){let K=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&K.__version!==U.version){bt(K,U,R);return}else U.isExternalTexture&&(K.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+R)}function W(U,R){let K=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&K.__version!==U.version){bt(K,U,R);return}e.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+R)}function q(U,R){let K=i.get(U);if(U.version>0&&K.__version!==U.version){Ut(K,U,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+R)}let at={[ua]:n.REPEAT,[Di]:n.CLAMP_TO_EDGE,[Kc]:n.MIRRORED_REPEAT},It={[tn]:n.NEAREST,[Ph]:n.NEAREST_MIPMAP_NEAREST,[Ed]:n.NEAREST_MIPMAP_LINEAR,[Un]:n.LINEAR,[H0]:n.LINEAR_MIPMAP_NEAREST,[Er]:n.LINEAR_MIPMAP_LINEAR},Tt={[X0]:n.NEVER,[Nd]:n.ALWAYS,[q0]:n.LESS,[Ld]:n.LEQUAL,[Y0]:n.EQUAL,[Dd]:n.GEQUAL,[$0]:n.GREATER,[Z0]:n.NOTEQUAL};function Pt(U,R){let K=R.magFilter,St=R.minFilter;if(R.type===ni&&R.format!==Fi&&R.format!==Wi&&t.has("OES_texture_float_linear")===!1&&((K!==tn||St!==tn&&St!==Ph)&&ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=tn,St=St!==tn&&St!==Un&&R.mipmaps.length>0?Ph:tn),n.texParameteri(U,n.TEXTURE_WRAP_S,at[R.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,at[R.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,at[R.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,It[K]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,It[St]),R.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,Tt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===tn||R.minFilter!==Ed&&R.minFilter!==Er||R.type===ni&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");n.texParameterf(U,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function jt(U,R){let K=!1;U.__webglInit===void 0&&(U.__webglInit=!0,R.addEventListener("dispose",P),E(R));let St=R.source,j=d.get(St);j===void 0&&(j={},d.set(St,j));let wt=ut(R);if(wt!==U.__cacheKey){j[wt]===void 0&&(j[wt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,K=!0),j[wt].usedTimes++;let At=j[U.__cacheKey];At!==void 0&&(j[U.__cacheKey].usedTimes--,At.usedTimes===0&&Y(R)),U.__cacheKey=wt,U.__webglTexture=j[wt].texture}return K}function dt(U,R,K){return Math.floor(Math.floor(U/K)/R)}function pt(U,R,K,St){let wt=U.updateRanges;if(wt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,K,St,R.data);else{wt.sort((Zt,k)=>Zt.start-k.start);let At=0;for(let Zt=1;Zt<wt.length;Zt++){let k=wt[At],mt=wt[Zt],Et=k.start+k.count,Ft=dt(mt.start,R.width,4),zt=dt(k.start,R.width,4);mt.start<=Et+1&&Ft===zt&&dt(mt.start+mt.count-1,R.width,4)===Ft?k.count=Math.max(k.count,mt.start+mt.count-k.start):(++At,wt[At]=mt)}wt.length=At+1;let xt=e.getParameter(n.UNPACK_ROW_LENGTH),gt=e.getParameter(n.UNPACK_SKIP_PIXELS),Nt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let Zt=0,k=wt.length;Zt<k;Zt++){let mt=wt[Zt],Et=Math.floor(mt.start/4),Ft=Math.ceil(mt.count/4),zt=Et%R.width,Ht=Math.floor(Et/R.width),pe=Ft,Rt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,zt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ht),e.texSubImage2D(n.TEXTURE_2D,0,zt,Ht,pe,Rt,K,St,R.data)}U.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,xt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Nt)}}function bt(U,R,K){let St=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(St=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(St=n.TEXTURE_3D);let j=jt(U,R),wt=R.source;e.bindTexture(St,U.__webglTexture,n.TEXTURE0+K);let At=i.get(wt);if(wt.version!==At.__version||j===!0){if(e.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let Rt=Ne.getPrimaries(Ne.workingColorSpace),we=R.colorSpace===us?null:Ne.getPrimaries(R.colorSpace),ne=R.colorSpace===us||Rt===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne)}e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let gt=v(R.image,!1,s.maxTextureSize);gt=Jt(R,gt);let Nt=r.convert(R.format,R.colorSpace),Zt=r.convert(R.type),k=S(R.internalFormat,Nt,Zt,R.normalized,R.colorSpace,R.isVideoTexture);Pt(St,R);let mt,Et=R.mipmaps,Ft=R.isVideoTexture!==!0,zt=At.__version===void 0||j===!0,Ht=wt.dataReady,pe=b(R,gt);if(R.isDepthTexture)k=_(R.format===Wi,R.type),zt&&(Ft?e.texStorage2D(n.TEXTURE_2D,1,k,gt.width,gt.height):e.texImage2D(n.TEXTURE_2D,0,k,gt.width,gt.height,0,Nt,Zt,null));else if(R.isDataTexture)if(Et.length>0){Ft&&zt&&e.texStorage2D(n.TEXTURE_2D,pe,k,Et[0].width,Et[0].height);for(let Rt=0,we=Et.length;Rt<we;Rt++)mt=Et[Rt],Ft?Ht&&e.texSubImage2D(n.TEXTURE_2D,Rt,0,0,mt.width,mt.height,Nt,Zt,mt.data):e.texImage2D(n.TEXTURE_2D,Rt,k,mt.width,mt.height,0,Nt,Zt,mt.data);R.generateMipmaps=!1}else Ft?(zt&&e.texStorage2D(n.TEXTURE_2D,pe,k,gt.width,gt.height),Ht&&pt(R,gt,Nt,Zt)):e.texImage2D(n.TEXTURE_2D,0,k,gt.width,gt.height,0,Nt,Zt,gt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ft&&zt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,pe,k,Et[0].width,Et[0].height,gt.depth);for(let Rt=0,we=Et.length;Rt<we;Rt++)if(mt=Et[Rt],R.format!==Si)if(Nt!==null)if(Ft){if(Ht)if(R.layerUpdates.size>0){let ne=Hd(mt.width,mt.height,R.format,R.type);for(let Wt of R.layerUpdates){let Te=mt.data.subarray(Wt*ne/mt.data.BYTES_PER_ELEMENT,(Wt+1)*ne/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Rt,0,0,Wt,mt.width,mt.height,1,Nt,Te)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Rt,0,0,0,mt.width,mt.height,gt.depth,Nt,mt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Rt,k,mt.width,mt.height,gt.depth,0,mt.data,0,0);else _e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?Ht&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Rt,0,0,0,mt.width,mt.height,gt.depth,Nt,Zt,mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Rt,k,mt.width,mt.height,gt.depth,0,Nt,Zt,mt.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Ft&&zt&&e.texStorage2D(n.TEXTURE_2D,pe,k,Et[0].width,Et[0].height);for(let Rt=0,we=Et.length;Rt<we;Rt++)mt=Et[Rt],R.format!==Si?Nt!==null?Ft?Ht&&e.compressedTexSubImage2D(n.TEXTURE_2D,Rt,0,0,mt.width,mt.height,Nt,mt.data):e.compressedTexImage2D(n.TEXTURE_2D,Rt,k,mt.width,mt.height,0,mt.data):_e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?Ht&&e.texSubImage2D(n.TEXTURE_2D,Rt,0,0,mt.width,mt.height,Nt,Zt,mt.data):e.texImage2D(n.TEXTURE_2D,Rt,k,mt.width,mt.height,0,Nt,Zt,mt.data)}else if(R.isDataArrayTexture)if(Ft){if(zt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,pe,k,gt.width,gt.height,gt.depth),Ht)if(R.layerUpdates.size>0){let Rt=Hd(gt.width,gt.height,R.format,R.type);for(let we of R.layerUpdates){let ne=gt.data.subarray(we*Rt/gt.data.BYTES_PER_ELEMENT,(we+1)*Rt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,we,gt.width,gt.height,1,Nt,Zt,ne)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Nt,Zt,gt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,k,gt.width,gt.height,gt.depth,0,Nt,Zt,gt.data);else if(R.isData3DTexture)Ft?(zt&&e.texStorage3D(n.TEXTURE_3D,pe,k,gt.width,gt.height,gt.depth),Ht&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Nt,Zt,gt.data)):e.texImage3D(n.TEXTURE_3D,0,k,gt.width,gt.height,gt.depth,0,Nt,Zt,gt.data);else if(R.isFramebufferTexture){if(zt)if(Ft)e.texStorage2D(n.TEXTURE_2D,pe,k,gt.width,gt.height);else{let Rt=gt.width,we=gt.height;for(let ne=0;ne<pe;ne++)e.texImage2D(n.TEXTURE_2D,ne,k,Rt,we,0,Nt,Zt,null),Rt>>=1,we>>=1}}else if(R.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Rt=n.canvas;if(Rt.getAttribute("content")!=="drawable"&&Rt.setAttribute("content","drawable"),gt.hasAttribute("drawable")||gt.setAttribute("drawable",""),gt.parentNode!==Rt){Rt.appendChild(gt),f.add(R),Rt.onpaint=Te=>{let We=Te.changedElements;for(let oi of f)We.includes(oi.image)&&(oi.needsUpdate=!0)},Rt.requestPaint();return}let we;try{we=Rt.getElementImageDefaultSize(gt)}catch(Te){if(Te.name!=="InvalidStateError")throw Te;Rt.requestPaint();return}let ne=Math.ceil(we.width),Wt=Math.ceil(we.height);if(ne===0||Wt===0)return;(zt||U.__width!==ne||U.__height!==Wt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ne,Wt,0,n.RGBA,n.UNSIGNED_BYTE,null),U.__width=ne,U.__height=Wt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,gt,{width:ne,height:Wt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Et.length>0){if(Ft&&zt){let Rt=kt(Et[0]);e.texStorage2D(n.TEXTURE_2D,pe,k,Rt.width,Rt.height)}for(let Rt=0,we=Et.length;Rt<we;Rt++)mt=Et[Rt],Ft?Ht&&e.texSubImage2D(n.TEXTURE_2D,Rt,0,0,Nt,Zt,mt):e.texImage2D(n.TEXTURE_2D,Rt,k,Nt,Zt,mt);R.generateMipmaps=!1}else if(Ft){if(zt){let Rt=kt(gt);e.texStorage2D(n.TEXTURE_2D,pe,k,Rt.width,Rt.height)}Ht&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Nt,Zt,gt)}else e.texImage2D(n.TEXTURE_2D,0,k,Nt,Zt,gt);y(R)&&R.mipmapsAutoUpdate===!0&&M(St),At.__version=wt.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function Ut(U,R,K){if(R.image.length!==6)return;let St=jt(U,R),j=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+K);let wt=i.get(j);if(j.version!==wt.__version||St===!0){e.activeTexture(n.TEXTURE0+K);let At=Ne.getPrimaries(Ne.workingColorSpace),xt=R.colorSpace===us?null:Ne.getPrimaries(R.colorSpace),gt=R.colorSpace===us||At===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Nt=R.isCompressedTexture||R.image[0].isCompressedTexture,Zt=R.image[0]&&R.image[0].isDataTexture,k=[];for(let Wt=0;Wt<6;Wt++)!Nt&&!Zt?k[Wt]=v(R.image[Wt],!0,s.maxCubemapSize):k[Wt]=Zt?R.image[Wt].image:R.image[Wt],k[Wt]=Jt(R,k[Wt]);let mt=k[0],Et=r.convert(R.format,R.colorSpace),Ft=r.convert(R.type),zt=S(R.internalFormat,Et,Ft,R.normalized,R.colorSpace),Ht=R.isVideoTexture!==!0,pe=wt.__version===void 0||St===!0,Rt=j.dataReady,we=b(R,mt);Pt(n.TEXTURE_CUBE_MAP,R);let ne;if(R.isDepthTexture){if(zt=_(R.format===Wi,R.type),pe)if(Ht)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,zt,mt.width,mt.height);else for(let Wt=0;Wt<6;Wt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,zt,mt.width,mt.height,0,Et,Ft,null)}else if(Nt){Ht&&pe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,we,zt,mt.width,mt.height);for(let Wt=0;Wt<6;Wt++){ne=k[Wt].mipmaps;for(let Te=0;Te<ne.length;Te++){let We=ne[Te];R.format!==Si?Et!==null?Ht?Rt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Te,0,0,We.width,We.height,Et,We.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Te,zt,We.width,We.height,0,We.data):_e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?Rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Te,0,0,We.width,We.height,Et,Ft,We.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Te,zt,We.width,We.height,0,Et,Ft,We.data)}}}else{if(ne=R.mipmaps,Ht&&pe){ne.length>0&&we++;let Wt=kt(k[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,we,zt,Wt.width,Wt.height)}for(let Wt=0;Wt<6;Wt++)if(Zt){Ht?Rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,0,0,k[Wt].width,k[Wt].height,Et,Ft,k[Wt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,zt,k[Wt].width,k[Wt].height,0,Et,Ft,k[Wt].data);for(let Te=0;Te<ne.length;Te++){let oi=ne[Te].image[Wt].image;Ht?Rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Te+1,0,0,oi.width,oi.height,Et,Ft,oi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Te+1,zt,oi.width,oi.height,0,Et,Ft,oi.data)}}else{Ht?Rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,0,0,Et,Ft,k[Wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,zt,Et,Ft,k[Wt]);for(let Te=0;Te<ne.length;Te++){let We=ne[Te];Ht?Rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Te+1,0,0,Et,Ft,We.image[Wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Te+1,zt,Et,Ft,We.image[Wt])}}}y(R)&&R.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),wt.__version=j.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function Dt(U,R,K,St,j,wt){let At=r.convert(K.format,K.colorSpace),xt=r.convert(K.type),gt=S(K.internalFormat,At,xt,K.normalized,K.colorSpace),Nt=i.get(R),Zt=i.get(K);if(Zt.__renderTarget=R,!Nt.__hasExternalTextures){let k=Math.max(1,R.width>>wt),mt=Math.max(1,R.height>>wt);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,wt,gt,k,mt,R.depth,0,At,xt,null):e.texImage2D(j,wt,gt,k,mt,0,At,xt,null)}e.bindFramebuffer(n.FRAMEBUFFER,U),ht(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,St,j,Zt.__webglTexture,0,ct(R)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,St,j,Zt.__webglTexture,wt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function $t(U,R,K){if(n.bindRenderbuffer(n.RENDERBUFFER,U),R.depthBuffer){let St=R.depthTexture,j=St&&St.isDepthTexture?St.type:null,wt=_(R.stencilBuffer,j),At=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ht(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct(R),wt,R.width,R.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct(R),wt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,wt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,At,n.RENDERBUFFER,U)}else{let St=R.textures;for(let j=0;j<St.length;j++){let wt=St[j],At=r.convert(wt.format,wt.colorSpace),xt=r.convert(wt.type),gt=S(wt.internalFormat,At,xt,wt.normalized,wt.colorSpace);ht(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct(R),gt,R.width,R.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct(R),gt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,gt,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ee(U,R,K){let St=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,U),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(R.depthTexture);j.__renderTarget=R;let wt=St?R.depthTexture.image[0]:R.depthTexture.image;(!j.__webglTexture||wt.width!==R.width||wt.height!==R.height)&&(wt.width=R.width,wt.height=R.height,R.depthTexture.needsUpdate=!0),St?q(R.depthTexture,0):V(R.depthTexture,0);let At=j.__webglTexture,xt=ct(R),gt=St?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,Nt=R.depthTexture.format===Wi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===Fi)ht(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Nt,gt,At,0,xt):n.framebufferTexture2D(n.FRAMEBUFFER,Nt,gt,At,0);else if(R.depthTexture.format===Wi)ht(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Nt,gt,At,0,xt):n.framebufferTexture2D(n.FRAMEBUFFER,Nt,gt,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function be(U){let R=i.get(U),K=U.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==U.depthTexture){let St=U.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),St){let j=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,St.removeEventListener("dispose",j)};St.addEventListener("dispose",j),R.__depthDisposeCallback=j}R.__boundDepthTexture=St}if(U.depthTexture&&!R.__autoAllocateDepthBuffer)if(K)for(let St=0;St<6;St++)ee(R.__webglFramebuffer[St],U,St);else U.texture.mipmaps.length>0?ee(R.__webglFramebuffer[0],U,0):ee(R.__webglFramebuffer,U,0);else if(K){R.__webglDepthbuffer=[];for(let St=0;St<6;St++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[St]),R.__webglDepthbuffer[St]===void 0)R.__webglDepthbuffer[St]=n.createRenderbuffer(),$t(R.__webglDepthbuffer[St],U,!1);else{let j=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=R.__webglDepthbuffer[St];n.bindRenderbuffer(n.RENDERBUFFER,wt),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,wt)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),$t(R.__webglDepthbuffer,U,!1);else{let j=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,wt),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,wt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function xe(U,R,K){let St=i.get(U);R!==void 0&&Dt(St.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&be(U)}function D(U){let R=U.texture,K=i.get(U),St=i.get(R);U.addEventListener("dispose",L),E(U);let j=U.textures,wt=U.isWebGLCubeRenderTarget===!0,At=j.length>1;if(At||(St.__webglTexture===void 0&&(St.__webglTexture=n.createTexture()),St.__version=R.version,a.memory.textures++),wt){K.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(R.mipmaps.length>0){K.__webglFramebuffer[xt]=[];for(let gt=0;gt<R.mipmaps.length;gt++)K.__webglFramebuffer[xt][gt]=n.createFramebuffer()}else K.__webglFramebuffer[xt]=n.createFramebuffer()}else{if(R.mipmaps.length>0){K.__webglFramebuffer=[];for(let xt=0;xt<R.mipmaps.length;xt++)K.__webglFramebuffer[xt]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(At)for(let xt=0,gt=j.length;xt<gt;xt++){let Nt=i.get(j[xt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=n.createTexture(),a.memory.textures++)}if(U.samples>0&&ht(U)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let xt=0;xt<j.length;xt++){let gt=j[xt];K.__webglColorRenderbuffer[xt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[xt]);let Nt=r.convert(gt.format,gt.colorSpace),Zt=r.convert(gt.type),k=S(gt.internalFormat,Nt,Zt,gt.normalized,gt.colorSpace,U.isXRRenderTarget===!0),mt=ct(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,k,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,K.__webglColorRenderbuffer[xt])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),$t(K.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(wt){e.bindTexture(n.TEXTURE_CUBE_MAP,St.__webglTexture),Pt(n.TEXTURE_CUBE_MAP,R);for(let xt=0;xt<6;xt++)if(R.mipmaps.length>0)for(let gt=0;gt<R.mipmaps.length;gt++)Dt(K.__webglFramebuffer[xt][gt],U,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,gt);else Dt(K.__webglFramebuffer[xt],U,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);y(R)?M(n.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(At){for(let xt=0,gt=j.length;xt<gt;xt++){let Nt=j[xt],Zt=i.get(Nt),k=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(k=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(k,Zt.__webglTexture),Pt(k,Nt),Dt(K.__webglFramebuffer,U,Nt,n.COLOR_ATTACHMENT0+xt,k,0),y(Nt)&&M(k)}e.unbindTexture()}else{let xt=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(xt=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,St.__webglTexture),Pt(xt,R),R.mipmaps.length>0)for(let gt=0;gt<R.mipmaps.length;gt++)Dt(K.__webglFramebuffer[gt],U,R,n.COLOR_ATTACHMENT0,xt,gt);else Dt(K.__webglFramebuffer,U,R,n.COLOR_ATTACHMENT0,xt,0);y(R)?M(xt):R.mipmaps.length>0&&n.texParameteri(xt,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&be(U)}function C(U){let R=U.textures;for(let K=0,St=R.length;K<St;K++){let j=R[K];if(y(j)&&j.mipmapsAutoUpdate===!0){let wt=w(U),At=i.get(j).__webglTexture;e.bindTexture(wt,At),M(wt),e.unbindTexture()}}}let X=[];function Q(U){if(U.samples>0){if(ht(U)===!1){let R=U.textures,K=U.width,St=U.height,j=n.COLOR_BUFFER_BIT,wt=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=i.get(U),xt=R.length>1;if(xt)for(let Nt=0;Nt<R.length;Nt++)e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Nt=0;Nt<R.length;Nt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),xt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,At.__webglColorRenderbuffer[Nt]);let Zt=i.get(R[Nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Zt,0)}n.blitFramebuffer(0,0,K,St,0,0,K,St,j,n.NEAREST),l===!0&&(X.length=0,X.push(n.COLOR_ATTACHMENT0+Nt),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&X.push(wt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,X))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xt)for(let Nt=0;Nt<R.length;Nt++){e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,At.__webglColorRenderbuffer[Nt]);let Zt=i.get(R[Nt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,Zt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let R=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function ct(U){return Math.min(s.maxSamples,U.samples)}function ht(U){let R=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ie(U){let R=a.render.frame;u.get(U)!==R&&(u.set(U,R),U.update())}function Jt(U,R){let K=U.colorSpace,St=U.format,j=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||K!==To&&K!==us&&(Ne.getTransfer(K)===ze?(St!==Si||j!==Vn)&&_e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ve("WebGLTextures: Unsupported texture color space:",K)),R}function kt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=ae,this.resetTextureUnits=ft,this.getTextureUnits=Ct,this.setTextureUnits=Vt,this.setTexture2D=V,this.setTexture2DArray=Z,this.setTexture3D=W,this.setTextureCube=q,this.rebindTextures=xe,this.setupRenderTarget=D,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=ht,this.dispose=H}function SS(n,t){function e(i,s=us){let r,a=Ne.getTransfer(s);if(i===Vn)return n.UNSIGNED_BYTE;if(i===Dh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Nh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Rd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Cd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Td)return n.BYTE;if(i===Ad)return n.SHORT;if(i===Aa)return n.UNSIGNED_SHORT;if(i===Lh)return n.INT;if(i===ei)return n.UNSIGNED_INT;if(i===ni)return n.FLOAT;if(i===On)return n.HALF_FLOAT;if(i===Id)return n.ALPHA;if(i===Pd)return n.RGB;if(i===Si)return n.RGBA;if(i===Fi)return n.DEPTH_COMPONENT;if(i===Wi)return n.DEPTH_STENCIL;if(i===Uh)return n.RED;if(i===Fh)return n.RED_INTEGER;if(i===Bs)return n.RG;if(i===Oh)return n.RG_INTEGER;if(i===Bh)return n.RGBA_INTEGER;if(i===ul||i===fl||i===dl||i===pl)if(a===ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ul)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ul)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===dl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kh||i===zh||i===Hh||i===Gh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===kh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vh||i===Wh||i===Xh||i===qh||i===Yh||i===ml||i===$h)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Vh||i===Wh)return a===ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xh)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===qh)return r.COMPRESSED_R11_EAC;if(i===Yh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ml)return r.COMPRESSED_RG11_EAC;if(i===$h)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Zh||i===Jh||i===Kh||i===jh||i===Qh||i===tu||i===eu||i===nu||i===iu||i===su||i===ru||i===au||i===ou||i===lu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Zh)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Jh)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Kh)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jh)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qh)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===tu)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===eu)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nu)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===iu)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===su)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ru)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===au)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ou)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===lu)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===cu||i===hu||i===uu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===cu)return a===ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===uu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fu||i===du||i===gl||i===pu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===fu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===du)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===gl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Tr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var wS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ES=`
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

}`,np=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ho(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new mn({vertexShader:wS,fragmentShader:ES,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Oe(new bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ip=class extends Oi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new np,m={},v=e.getContextAttributes(),y=null,M=null,w=[],S=[],_=new yt,b=null,E=null,T=new wn;T.viewport=new Ge;let P=new wn;P.viewport=new Ge;let L=[T,P],N=new Ch,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ut){let V=w[ut];return V===void 0&&(V=new ma,w[ut]=V),V.getTargetRaySpace()},this.getControllerGrip=function(ut){let V=w[ut];return V===void 0&&(V=new ma,w[ut]=V),V.getGripSpace()},this.getHand=function(ut){let V=w[ut];return V===void 0&&(V=new ma,w[ut]=V),V.getHandSpace()};function nt(ut){let V=S.indexOf(ut.inputSource);if(V===-1)return;let Z=w[V];Z!==void 0&&(Z.update(ut.inputSource,ut.frame,c||a),Z.dispatchEvent({type:ut.type,data:ut.inputSource}))}function Y(){s.removeEventListener("select",nt),s.removeEventListener("selectstart",nt),s.removeEventListener("selectend",nt),s.removeEventListener("squeeze",nt),s.removeEventListener("squeezestart",nt),s.removeEventListener("squeezeend",nt),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",lt);for(let ut=0;ut<w.length;ut++){let V=S[ut];V!==null&&(S[ut]=null,w[ut].disconnect(V))}B=null,H=null,g.reset();for(let ut in m)delete m[ut];if(t.setRenderTarget(y),d=null,h=null,f=null,s=null,M=null,ae.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),E!==null){let ut=E.camera;ut.fov=E.fov,ut.zoom=E.zoom,ut.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ut){r=ut,i.isPresenting===!0&&_e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ut){o=ut,i.isPresenting===!0&&_e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ut){c=ut},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ut){if(s=ut,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",nt),s.addEventListener("selectstart",nt),s.addEventListener("selectend",nt),s.addEventListener("squeeze",nt),s.addEventListener("squeezestart",nt),s.addEventListener("squeezeend",nt),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",lt),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,W=null,q=null;v.depth&&(q=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=v.stencil?Wi:Fi,W=v.stencil?Tr:ei);let at={colorFormat:e.RGBA8,depthFormat:q,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(at),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new dn(h.textureWidth,h.textureHeight,{format:Si,type:Vn,depthTexture:new bi(h.textureWidth,h.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Z={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Z),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new dn(d.framebufferWidth,d.framebufferHeight,{format:Si,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ae.setContext(s),ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function lt(ut){for(let V=0;V<ut.removed.length;V++){let Z=ut.removed[V],W=S.indexOf(Z);W>=0&&(S[W]=null,w[W].disconnect(Z))}for(let V=0;V<ut.added.length;V++){let Z=ut.added[V],W=S.indexOf(Z);if(W===-1){for(let at=0;at<w.length;at++)if(at>=S.length){S.push(Z),W=at;break}else if(S[at]===null){S[at]=Z,W=at;break}if(W===-1)break}let q=w[W];q&&q.connect(Z)}}function rt(ut,V){V===null?ut.matrixWorld.copy(ut.matrix):ut.matrixWorld.multiplyMatrices(V.matrixWorld,ut.matrix),ut.matrixWorldInverse.copy(ut.matrixWorld).invert()}this.updateCamera=function(ut){if(s===null)return;let V=ut.near,Z=ut.far;g.texture!==null&&(g.depthNear>0&&(V=g.depthNear),g.depthFar>0&&(Z=g.depthFar)),N.near=P.near=T.near=V,N.far=P.far=T.far=Z,(B!==N.near||H!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,H=N.far),N.layers.mask=ut.layers.mask|6,T.layers.mask=N.layers.mask&-5,P.layers.mask=N.layers.mask&-3;let W=ut.parent,q=N.cameras;rt(N,W);for(let at=0;at<q.length;at++)rt(q[at],W);N.projectionMatrix.copy(T.projectionMatrix),N.projectionMatrixInverse.copy(T.projectionMatrixInverse),E===null&&ut.isPerspectiveCamera&&(E={camera:ut,fov:ut.fov,zoom:ut.zoom}),ft(ut,N,W)};function ft(ut,V,Z){Z===null?ut.matrix.copy(V.matrixWorld):(ut.matrix.copy(Z.matrixWorld),ut.matrix.invert(),ut.matrix.multiply(V.matrixWorld)),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.updateMatrixWorld(!0),ut.projectionMatrix.copy(V.projectionMatrix),ut.projectionMatrixInverse.copy(V.projectionMatrixInverse),ut.isPerspectiveCamera&&(ut.fov=Qc*2*Math.atan(1/ut.projectionMatrix.elements[5]),ut.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(ut){l=ut,h!==null&&(h.fixedFoveation=ut),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ut)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(ut){return m[ut]};let Ct=null;function Vt(ut,V){if(u=V.getViewerPose(c||a),p=V,u!==null){let Z=u.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let W=!1;Z.length!==N.cameras.length&&(N.cameras.length=0,W=!0);for(let Tt=0;Tt<Z.length;Tt++){let Pt=Z[Tt],jt=null;if(d!==null)jt=d.getViewport(Pt);else{let pt=f.getViewSubImage(h,Pt);jt=pt.viewport,Tt===0&&(t.setRenderTargetTextures(M,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(M))}let dt=L[Tt];dt===void 0&&(dt=new wn,dt.layers.enable(Tt),dt.viewport=new Ge,L[Tt]=dt),dt.matrix.fromArray(Pt.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(Pt.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(jt.x,jt.y,jt.width,jt.height),Tt===0&&(N.matrix.copy(dt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),W===!0&&N.cameras.push(dt)}let q=s.enabledFeatures;if(q&&q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let Tt=f.getDepthInformation(Z[0]);Tt&&Tt.isValid&&Tt.texture&&g.init(Tt,s.renderState)}if(q&&q.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let Tt=0;Tt<Z.length;Tt++){let Pt=Z[Tt].camera;if(Pt){let jt=m[Pt];jt||(jt=new Ho,m[Pt]=jt);let dt=f.getCameraImage(Pt);jt.sourceTexture=dt}}}}for(let Z=0;Z<w.length;Z++){let W=S[Z],q=w[Z];W!==null&&q!==void 0&&q.update(W,V,c||a)}Ct&&Ct(ut,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),p=null}let ae=new Lg;ae.setAnimationLoop(Vt),this.setAnimationLoop=function(ut){Ct=ut},this.dispose=function(){}}},TS=new ue,Gg=new Se;Gg.set(-1,0,0,0,1,0,0,0,1);function AS(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Bd(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,y,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&d(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===An&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===An&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),y=v.envMap,M=v.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(TS.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Gg),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===An&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function RS(n,t,e,i){let s={},r={};function a(v,y){let M=y.program;i.uniformBlockBinding(v,M,s[v.id])}function o(v,y){let M=s[v.id];M===void 0&&(p(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",g));let w=y.program;i.updateUBOMapping(v,w);let S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let y=n.createBuffer(),M=v.__size,w=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(v){let y=s[v.id],M=v.uniforms,w=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let S=0,_=M.length;S<_;S++){let b=M[S];if(Array.isArray(b))for(let E=0,T=b.length;E<T;E++)u(b[E],S,E,w);else u(b,S,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,y,M,w){if(h(v,y,M,w)===!0){let S=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let E=0;E<_.length;E++){let T=_[E],P=x(T,!0);f(T,v.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,v.__data)}}function f(v,y,M){typeof v=="number"||typeof v=="boolean"?y[M]=v:v.isMatrix3?(y[M]=v.elements[0],y[M+1]=v.elements[1],y[M+2]=v.elements[2],y[M+3]=0,y[M+4]=v.elements[3],y[M+5]=v.elements[4],y[M+6]=v.elements[5],y[M+7]=0,y[M+8]=v.elements[6],y[M+9]=v.elements[7],y[M+10]=v.elements[8],y[M+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-M),M):v.toArray(y,M)}function h(v,y,M,w){let S=v.value,_=y+"_"+M;if(Array.isArray(S)){w[_]===void 0&&(w[_]=[]);let b=w[_],E=!1;for(let T=0;T<S.length;T++)d(S[T],b,T)===!0&&(E=!0);return E}return d(S,w,_)}function d(v,y,M){if(y[M]===void 0)return typeof v=="number"||typeof v=="boolean"?y[M]=v:ArrayBuffer.isView(v)?y[M]=v.slice():y[M]=v.clone(),!0;{let w=y[M];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return y[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){let y=v.uniforms,M=0,w=16;for(let _=0,b=y.length;_<b;_++){let E=Array.isArray(y[_])?y[_]:[y[_]];for(let T=0,P=E.length;T<P;T++){let L=E[T],N=Array.isArray(L.value)?L.value:[L.value],B=Array.isArray(y[_])||Array.isArray(L.value),H=M;for(let Y=0,lt=N.length;Y<lt;Y++){let rt=N[Y],ft=x(rt,B),Ct=M%w,Vt=Ct%ft.boundary,ae=Ct+Vt;M+=Vt,ae!==0&&w-ae<ft.storage&&(M+=w-ae),Y===0&&(H=M),M+=ft.storage}let nt=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new nt((M-H)/Float32Array.BYTES_PER_ELEMENT),L.__offset=H}}let S=M%w;return S>0&&(M+=w-S),v.__size=M,v.__cache={},this}function x(v,y){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?_e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):_e("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(v){let y=v.target;y.removeEventListener("dispose",g),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var CS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;function IS(){return Xi===null&&(Xi=new Oo(CS,16,16,Bs,On),Xi.name="DFG_LUT",Xi.minFilter=Un,Xi.magFilter=Un,Xi.wrapS=Di,Xi.wrapT=Di,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var Mu=class{constructor(t={}){let{canvas:e=J0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Vn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=d,g=new Set([Bh,Oh,Fh]),m=new Set([Vn,ei,Aa,Tr,Dh,Nh]),v=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,_=[],b=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,P=!1,L=null,N=null,B=null,H=null;this._outputColorSpace=sn;let nt=0,Y=0,lt=null,rt=-1,ft=null,Ct=new Ge,Vt=new Ge,ae=null,ut=new Yt(0),V=0,Z=e.width,W=e.height,q=1,at=null,It=null,Tt=new Ge(0,0,Z,W),Pt=new Ge(0,0,Z,W),jt=!1,dt=new Is,pt=new sh,bt=!1,Ut=!1,Dt=new ue,$t=new O,ee=new Ge,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function D(){return lt===null?q:1}let C=i;function X(I,G){return e.getContext(I,G)}let Q,ct,ht,ie,Jt,kt,U,R,K,St,j,wt,At,xt,gt,Nt,Zt,k,mt,Et,Ft,zt,Ht;try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",we,!1),e.addEventListener("webglcontextrestored",ne,!1),e.addEventListener("webglcontextcreationerror",Wt,!1),C===null){let G="webgl2";if(C=X(G,I),C===null)throw X(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pe()}catch(I){throw e.removeEventListener("webglcontextlost",we,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),ve("WebGLRenderer: "+I.message),I}function pe(){Q=new HM(C),Q.init(),Ft=new SS(C,Q),ct=new IM(C,Q,t,Ft),ht=new MS(C,Q),ct.reversedDepthBuffer&&h&&ht.buffers.depth.setReversed(!0),N=C.createFramebuffer(),B=C.createFramebuffer(),H=C.createFramebuffer(),ie=new WM(C),Jt=new oS,kt=new bS(C,Q,ht,Jt,ct,Ft,ie),U=new zM(T),R=new Vv(C),zt=new RM(C,R),K=new GM(C,R,ie,zt),St=new qM(C,K,R,zt,ie),k=new XM(C,ct,kt),gt=new PM(Jt),j=new aS(T,U,Q,ct,zt,gt),wt=new AS(T,Jt),At=new cS,xt=new mS(Q),Zt=new AM(T,U,ht,St,p,l),Nt=new yS(T,St,ct),Ht=new RS(C,ie,ct,ht),mt=new CM(C,Q,ie),Et=new VM(C,Q,ie),ie.programs=j.programs,T.capabilities=ct,T.extensions=Q,T.properties=Jt,T.renderLists=At,T.shadowMap=Nt,T.state=ht,T.info=ie}x!==Vn&&(E=new $M(x,e.width,e.height,o,s,r));let Rt=new ip(T,C);this.xr=Rt,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let I=Q.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Q.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(I){I===void 0||I===q||(q=I,this.setSize(Z,W,!1))},this.getSize=function(I){return I.set(Z,W)},this.setSize=function(I,G,ot=!0){if(Rt.isPresenting){_e("WebGLRenderer: Can't change size while VR device is presenting.");return}Z=I,W=G,e.width=Math.floor(I*q),e.height=Math.floor(G*q),ot===!0&&(e.style.width=I+"px",e.style.height=G+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,I,G)},this.getDrawingBufferSize=function(I){return I.set(Z*q,W*q).floor()},this.setDrawingBufferSize=function(I,G,ot){Z=I,W=G,q=ot,e.width=Math.floor(I*ot),e.height=Math.floor(G*ot),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,I,G)},this.setEffects=function(I){if(x===Vn){ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let G=0;G<I.length;G++)if(I[G].isOutputPass===!0){_e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(Ct)},this.getViewport=function(I){return I.copy(Tt)},this.setViewport=function(I,G,ot,tt){I.isVector4?Tt.set(I.x,I.y,I.z,I.w):Tt.set(I,G,ot,tt),ht.viewport(Ct.copy(Tt).multiplyScalar(D()).round())},this.getScissor=function(I){return I.copy(Pt)},this.setScissor=function(I,G,ot,tt){I.isVector4?Pt.set(I.x,I.y,I.z,I.w):Pt.set(I,G,ot,tt),ht.scissor(Vt.copy(Pt).multiplyScalar(D()).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(I){ht.setScissorTest(jt=I)},this.setOpaqueSort=function(I){at=I},this.setTransparentSort=function(I){It=I},this.getClearColor=function(I){return I.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor(...arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha(...arguments)},this.clear=function(I=!0,G=!0,ot=!0){let tt=0;if(I){let it=!1;if(lt!==null){let Ot=lt.texture.format;it=g.has(Ot)}if(it){let Ot=lt.texture.type,Qt=m.has(Ot),Bt=Zt.getClearColor(),Xt=Zt.getClearAlpha(),le=Bt.r,me=Bt.g,De=Bt.b;Qt?(v[0]=le,v[1]=me,v[2]=De,v[3]=Xt,C.clearBufferuiv(C.COLOR,0,v)):(y[0]=le,y[1]=me,y[2]=De,y[3]=Xt,C.clearBufferiv(C.COLOR,0,y))}else tt|=C.COLOR_BUFFER_BIT}G&&(tt|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(tt|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&C.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),L=I},this.dispose=function(){e.removeEventListener("webglcontextlost",we,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),E!==null&&E.dispose(),Zt.dispose(),At.dispose(),xt.dispose(),kt.dispose(),Jt.dispose(),U.dispose(),St.dispose(),K.dispose(),zt.dispose(),Ht.dispose(),j.dispose(),Rt.dispose(),Rt.removeEventListener("sessionstart",nc),Rt.removeEventListener("sessionend",ic),qn.stop()};function we(I){I.preventDefault(),Co("WebGLRenderer: Context Lost."),P=!0}function ne(){Co("WebGLRenderer: Context Restored."),P=!1;let I=ie.autoReset,G=Nt.enabled,ot=Nt.autoUpdate,tt=Nt.needsUpdate,it=Nt.type;pe(),ie.autoReset=I,Nt.enabled=G,Nt.autoUpdate=ot,Nt.needsUpdate=tt,Nt.type=it}function Wt(I){ve("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Te(I){let G=I.target;G.removeEventListener("dispose",Te),We(G)}function We(I){oi(I),Jt.remove(I)}function oi(I){let G=Jt.get(I).programs;G!==void 0&&(G.forEach(function(ot){j.releaseProgram(ot)}),(I.isShaderMaterial||I.isNodeMaterial)&&j.releaseShaderCache(I))}this.renderBufferDirect=function(I,G,ot,tt,it,Ot){G===null&&(G=be);let Qt=it.isMesh&&it.matrixWorld.determinantAffine()<0,Bt=ac(I,G,ot,tt,it);ht.setMaterial(tt,Qt);let Xt=ot.index,le=1;if(tt.wireframe===!0){if(Xt=K.getWireframeAttribute(ot),Xt===void 0)return;le=2}let me=ot.drawRange,De=ot.attributes.position,oe=me.start*le,Ee=(me.start+me.count)*le;Ot!==null&&(oe=Math.max(oe,Ot.start*le),Ee=Math.min(Ee,(Ot.start+Ot.count)*le)),Xt!==null?(oe=Math.max(oe,0),Ee=Math.min(Ee,Xt.count)):De!=null&&(oe=Math.max(oe,0),Ee=Math.min(Ee,De.count));let qe=Ee-oe;if(qe<0||qe===1/0)return;zt.setup(it,tt,Bt,ot,Xt);let He,ke=mt;if(Xt!==null&&(He=R.get(Xt),ke=Et,ke.setIndex(He)),it.isMesh)tt.wireframe===!0?(ht.setLineWidth(tt.wireframeLinewidth*D()),ke.setMode(C.LINES)):ke.setMode(C.TRIANGLES);else if(it.isLine){let un=tt.linewidth;un===void 0&&(un=1),ht.setLineWidth(un*D()),it.isLineSegments?ke.setMode(C.LINES):it.isLineLoop?ke.setMode(C.LINE_LOOP):ke.setMode(C.LINE_STRIP)}else it.isPoints?ke.setMode(C.POINTS):it.isSprite&&ke.setMode(C.TRIANGLES);if(it.isBatchedMesh)if(Q.get("WEBGL_multi_draw"))ke.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let un=it._multiDrawStarts,te=it._multiDrawCounts,fn=it._multiDrawCount,Fe=Xt?R.get(Xt).bytesPerElement:1,Ii=Jt.get(tt).currentProgram.getUniforms();for(let A=0;A<fn;A++)Ii.setValue(C,"_gl_DrawID",A),ke.render(un[A]/Fe,te[A])}else if(it.isInstancedMesh)ke.renderInstances(oe,qe,it.count);else if(ot.isInstancedBufferGeometry){let un=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,te=Math.min(ot.instanceCount,un);ke.renderInstances(oe,qe,te)}else ke.render(oe,qe)};function ec(I,G,ot,tt){L!==null&&I.isNodeMaterial&&L.setObject(tt,I),bt===!0&&gt.setState(I,ot,!1),I.transparent===!0&&I.side===xn&&I.forceSinglePass===!1?(I.side=An,I.needsUpdate=!0,rr(I,G,tt),I.side=Gi,I.needsUpdate=!0,rr(I,G,tt),I.side=xn):rr(I,G,tt)}this.compile=function(I,G,ot=null){ot===null&&(ot=I),L!==null&&L.renderStart(I,G,ot),S=xt.get(ot),S.init(G),b.push(S),ot.traverseVisible(function(it){it.isLight&&it.layers.test(G.layers)&&(S.pushLight(it),it.castShadow&&S.pushShadow(it))}),I!==ot&&I.traverseVisible(function(it){it.isLight&&it.layers.test(G.layers)&&(S.pushLight(it),it.castShadow&&S.pushShadow(it))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),Ut=this.localClippingEnabled,bt=gt.init(this.clippingPlanes,Ut),bt===!0&&gt.setGlobalState(this.clippingPlanes,G),L!==null&&Nt.render(S.state.shadowsArray,ot,G);let tt=new Set;return I.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let Ot=it.material;if(Ot)if(Array.isArray(Ot))for(let Qt=0;Qt<Ot.length;Qt++){let Bt=Ot[Qt];ec(Bt,ot,G,it),tt.add(Bt)}else ec(Ot,ot,G,it),tt.add(Ot)}),S=b.pop(),L!==null&&L.renderEnd(),tt},this.compileAsync=function(I,G,ot=null){let tt=this.compile(I,G,ot);return new Promise(it=>{function Ot(){if(tt.forEach(function(Qt){let Xt=Jt.get(Qt).currentProgram;(Xt===void 0||Xt.isReady())&&tt.delete(Qt)}),tt.size===0){it(I);return}setTimeout(Ot,10)}Q.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let ir=null;function bf(I){ir&&ir(I)}function nc(){qn.stop()}function ic(){qn.start()}let qn=new Lg;qn.setAnimationLoop(bf),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(I){ir=I,Rt.setAnimationLoop(I),I===null?qn.stop():qn.start()},Rt.addEventListener("sessionstart",nc),Rt.addEventListener("sessionend",ic),this.render=function(I,G){if(G!==void 0&&G.isCamera!==!0){ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;L!==null&&L.renderStart(I,G);let ot=Rt.enabled===!0&&Rt.isPresenting===!0,tt=E!==null&&(lt===null||ot)&&E.begin(T,lt);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Rt.enabled===!0&&Rt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(Rt.cameraAutoUpdate===!0&&Rt.updateCamera(G),G=Rt.getCamera()),I.isScene===!0&&I.onBeforeRender(T,I,G,lt),S=xt.get(I,b.length),S.init(G),S.state.textureUnits=kt.getTextureUnits(),b.push(S),Dt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?pt.setFromArrayCamera(G):dt.setFromProjectionMatrix(Dt,hi,G.reversedDepth),Ut=this.localClippingEnabled,bt=gt.init(this.clippingPlanes,Ut),w=At.get(I,_.length),w.init(),_.push(w),this.info.render.frame++,Rt.enabled===!0&&Rt.isPresenting===!0){let Qt=T.xr.getDepthSensingMesh();Qt!==null&&ao(Qt,G,-1/0,T.sortObjects)}ao(I,G,0,T.sortObjects),w.finish(),L!==null&&L.updateLights(S.state.lightsArray),T.sortObjects===!0&&w.sort(at,It),xe=Rt.enabled===!1||Rt.isPresenting===!1||Rt.hasDepthSensing()===!1,xe&&Zt.addToRenderList(w,I),this.info.autoReset===!0&&this.info.reset(),bt===!0&&gt.beginShadows();let it=S.state.shadowsArray;if(Nt.render(it,I,G),bt===!0&&gt.endShadows(),(tt&&E.hasRenderPass())===!1){let Qt=w.opaque,Bt=w.transmissive;if(S.setupLights(),G.isArrayCamera){let Xt=G.cameras;if(Bt.length>0)for(let le=0,me=Xt.length;le<me;le++){let De=Xt[le];Qi(Qt,Bt,I,De)}xe&&Zt.render(I);for(let le=0,me=Xt.length;le<me;le++){let De=Xt[le];sc(w,I,De,De.viewport)}}else Bt.length>0&&Qi(Qt,Bt,I,G),xe&&Zt.render(I),sc(w,I,G)}lt!==null&&Y===0&&(kt.updateMultisampleRenderTarget(lt),kt.updateRenderTargetMipmap(lt)),tt&&E.end(T),I.isScene===!0&&I.onAfterRender(T,I,G),zt.resetDefaultState(),rt=-1,ft=null,b.pop(),b.length>0?(S=b[b.length-1],kt.setTextureUnits(S.state.textureUnits),bt===!0&&gt.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,L!==null&&L.renderEnd()};function ao(I,G,ot,tt){if(I.visible===!1)return;if(I.layers.test(G.layers)){if(I.isGroup)ot=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(G);else if(I.isLight)S.pushLight(I),I.castShadow&&S.pushShadow(I);else if(I.isSprite){let Qt=G.isArrayCamera?pt:dt;if(!I.frustumCulled||I.intersectsFrustum(Qt)){tt&&ee.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Dt);let Bt=St.update(I),Xt=I.material;Xt.visible&&w.push(I,Bt,Xt,ot,ee.z,null,G)}}else if(I.isMesh||I.isLine||I.isPoints){let Qt=G.isArrayCamera?pt:dt;if(!I.frustumCulled||I.intersectsFrustum(Qt)){let Bt=St.update(I),Xt=I.material;if(tt&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),ee.copy(I.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),ee.copy(Bt.boundingSphere.center)),ee.applyMatrix4(I.matrixWorld).applyMatrix4(Dt)),Array.isArray(Xt)){let le=Bt.groups;for(let me=0,De=le.length;me<De;me++){let oe=le[me],Ee=Xt[oe.materialIndex];Ee&&Ee.visible&&w.push(I,Bt,Ee,ot,ee.z,oe,G)}}else Xt.visible&&w.push(I,Bt,Xt,ot,ee.z,null,G)}}}let Ot=I.children;for(let Qt=0,Bt=Ot.length;Qt<Bt;Qt++)ao(Ot[Qt],G,ot,tt)}function sc(I,G,ot,tt){let{opaque:it,transmissive:Ot,transparent:Qt}=I;S.setupLightsView(ot),bt===!0&&gt.setGlobalState(T.clippingPlanes,ot),tt&&ht.viewport(Ct.copy(tt)),it.length>0&&sr(it,G,ot),Ot.length>0&&sr(Ot,G,ot),Qt.length>0&&sr(Qt,G,ot),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Qi(I,G,ot,tt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[tt.id]===void 0){let oe=Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[tt.id]=new dn(1,1,{generateMipmaps:!0,type:oe?On:Vn,minFilter:Er,samples:Math.max(4,ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ne.workingColorSpace})}let Ot=S.state.transmissionRenderTarget[tt.id],Qt=tt.viewport||Ct;Ot.setSize(Qt.z*T.transmissionResolutionScale,Qt.w*T.transmissionResolutionScale);let Bt=T.getRenderTarget(),Xt=T.getActiveCubeFace(),le=T.getActiveMipmapLevel();T.setRenderTarget(Ot),T.getClearColor(ut),V=T.getClearAlpha(),V<1&&T.setClearColor(16777215,.5),T.clear(),xe&&Zt.render(ot);let me=T.toneMapping;T.toneMapping=Vi;let De=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),S.setupLightsView(tt),bt===!0&&gt.setGlobalState(T.clippingPlanes,tt),sr(I,ot,tt),kt.updateMultisampleRenderTarget(Ot),kt.updateRenderTargetMipmap(Ot),Q.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let Ee=0,qe=G.length;Ee<qe;Ee++){let He=G[Ee],{object:ke,geometry:un,material:te,group:fn}=He;if(te.side===xn&&ke.layers.test(tt.layers)){let Fe=te.side;te.side=An,te.needsUpdate=!0,rc(ke,ot,tt,un,te,fn),te.side=Fe,te.needsUpdate=!0,oe=!0}}oe===!0&&(kt.updateMultisampleRenderTarget(Ot),kt.updateRenderTargetMipmap(Ot))}T.setRenderTarget(Bt,Xt,le),T.setClearColor(ut,V),De!==void 0&&(tt.viewport=De),T.toneMapping=me}function sr(I,G,ot){let tt=G.isScene===!0?G.overrideMaterial:null;for(let it=0,Ot=I.length;it<Ot;it++){let Qt=I[it],{object:Bt,geometry:Xt,group:le}=Qt,me=Qt.material;me.allowOverride===!0&&tt!==null&&(me=tt),Bt.layers.test(ot.layers)&&rc(Bt,G,ot,Xt,me,le)}}function rc(I,G,ot,tt,it,Ot){L!==null&&it.isNodeMaterial&&L.setObject(I,it),I.onBeforeRender(T,G,ot,tt,it,Ot),I.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),it.onBeforeRender(T,G,ot,tt,I,Ot),it.transparent===!0&&it.side===xn&&it.forceSinglePass===!1?(it.side=An,it.needsUpdate=!0,T.renderBufferDirect(ot,G,tt,it,I,Ot),it.side=Gi,it.needsUpdate=!0,T.renderBufferDirect(ot,G,tt,it,I,Ot),it.side=xn):T.renderBufferDirect(ot,G,tt,it,I,Ot),I.onAfterRender(T,G,ot,tt,it,Ot)}function Yn(I){let G=0;for(let ot of I)ot.texture!==null&&G++;return G}function rr(I,G,ot){G.isScene!==!0&&(G=be);let tt=Jt.get(I),it=S.state.lights,Ot=S.state.shadowsArray,Qt=it.state.version,Bt=j.getParameters(I,it.state,Ot,G,ot,S.state.lightProbeGridArray),Xt=j.getProgramCacheKey(Bt),le=tt.programs;tt.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?G.environment:null,tt.fog=G.fog;let me=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;tt.envMap=U.get(I.envMap||tt.environment,me),tt.envMapRotation=tt.environment!==null&&I.envMap===null?G.environmentRotation:I.envMapRotation,le===void 0&&(I.addEventListener("dispose",Te),le=new Map,tt.programs=le,tt.programVariants=new Map);let De=le.get(Xt);if(De!==void 0){if(tt.currentProgram===De&&tt.lightsStateVersion===Qt)return lo(I,Bt),De}else Bt.uniforms=j.getUniforms(I),L!==null&&I.isNodeMaterial&&L.build(I,ot,Bt),I.onBeforeCompile(Bt,T),De=j.acquireProgram(Bt,Xt),le.set(Xt,De),tt.uniforms=Bt.uniforms;let oe=tt.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(oe.clippingPlanes=gt.uniform),lo(I,Bt),tt.needsLights=Vr(I),tt.lightsStateVersion=Qt,tt.needsLights&&(oe.ambientLightColor.value=it.state.ambient,oe.sunLights.value=it.state.sun,oe.sunLightShadows.value=it.state.sunShadow,oe.directionalLights.value=it.state.directional,oe.directionalLightShadows.value=it.state.directionalShadow,oe.spotLights.value=it.state.spot,oe.spotLightShadows.value=it.state.spotShadow,oe.rectAreaLights.value=it.state.rectArea,oe.ltc_1.value=it.state.rectAreaLTC1,oe.ltc_2.value=it.state.rectAreaLTC2,oe.pointLights.value=it.state.point,oe.pointLightShadows.value=it.state.pointShadow,oe.hemisphereLights.value=it.state.hemi,oe.sunShadowMatrix.value=it.state.sunShadowMatrix,oe.sunShadowCascade.value=it.state.sunShadowCascade,oe.directionalShadowMatrix.value=it.state.directionalShadowMatrix,oe.spotLightMatrix.value=it.state.spotLightMatrix,oe.spotLightMap.value=it.state.spotLightMap,oe.pointShadowMatrix.value=it.state.pointShadowMatrix),tt.numLightProbeGrids=Yn(S.state.lightProbeGridArray),tt.currentProgram=De,tt.uniformsList=null,De}function oo(I,G,ot,tt,it){let Ot=Jt.get(I),Qt=Ot.currentProgram.id+","+tt+","+it,Bt=Ot.programVariants.get(Qt);return Bt===void 0?(Bt=rr(I,G,ot),Ot.programVariants.set(Qt,Bt)):(Ot.currentProgram=Bt,Ot.uniformsList=null,Ot.outputColorSpace=tt,Ot.toneMapping=it),Bt}function Gr(I){if(I.uniformsList===null){let G=I.currentProgram.getUniforms();I.uniformsList=Ca.seqWithValue(G.seq,I.uniforms)}return I.uniformsList}function lo(I,G){let ot=Jt.get(I);ot.outputColorSpace=G.outputColorSpace,ot.batching=G.batching,ot.batchingColor=G.batchingColor,ot.instancing=G.instancing,ot.instancingColor=G.instancingColor,ot.instancingMorph=G.instancingMorph,ot.skinning=G.skinning,ot.morphTargets=G.morphTargets,ot.morphNormals=G.morphNormals,ot.morphColors=G.morphColors,ot.morphTargetsCount=G.morphTargetsCount,ot.numClippingPlanes=G.numClippingPlanes,ot.numIntersection=G.numClipIntersection,ot.vertexAlphas=G.vertexAlphas,ot.vertexTangents=G.vertexTangents,ot.toneMapping=G.toneMapping}function ac(I,G,ot,tt,it){G.isScene!==!0&&(G=be),kt.resetTextureUnits();let Ot=G.fog,Qt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?G.environment:null,Bt=lt===null?T.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Ne.workingColorSpace,Xt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,le=U.get(tt.envMap||Qt,Xt),me=tt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,De=!!ot.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),oe=!!ot.morphAttributes.position,Ee=!!ot.morphAttributes.normal,qe=!!ot.morphAttributes.color,He=Vi;tt.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(He=T.toneMapping);let ke=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,un=ke!==void 0?ke.length:0,te=Jt.get(tt),fn=S.state.lights;if(bt===!0&&(Ut===!0||I!==ft)){let Mt=I===ft&&tt.id===rt;gt.setState(tt,I,Mt)}let Fe=!1,Ii=!1;tt.version===te.__version?te.needsLights&&te.lightsStateVersion!==fn.state.version||it.isBatchedMesh&&te.batching===!1||!it.isBatchedMesh&&te.batching===!0||it.isBatchedMesh&&te.batchingColor===!0&&it._colorsTexture===null||it.isBatchedMesh&&te.batchingColor===!1&&it._colorsTexture!==null||it.isInstancedMesh&&te.instancing===!1||!it.isInstancedMesh&&te.instancing===!0||it.isSkinnedMesh&&te.skinning===!1||!it.isSkinnedMesh&&te.skinning===!0||it.isInstancedMesh&&te.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&te.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&te.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&te.instancingMorph===!1&&it.morphTexture!==null||te.envMap!==le||tt.fog===!0&&te.fog!==Ot||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==gt.numPlanes||te.numIntersection!==gt.numIntersection)||te.vertexAlphas!==me||te.vertexTangents!==De||te.morphTargets!==oe||te.morphNormals!==Ee||te.morphColors!==qe||te.morphTargetsCount!==un||te.numLightProbeGrids!==Yn(S.state.lightProbeGridArray)?Fe=!0:(te.outputColorSpace!==Bt||te.toneMapping!==He)&&(Ii=!0):(Fe=!0,te.__version=tt.version);let A=te.currentProgram;(Fe===!0||Ii===!0)&&(A=Ii===!0?oo(tt,G,it,Bt,He):rr(tt,G,it),L&&tt.isNodeMaterial&&L.onUpdateProgram(tt,A,te));let z=!1,J=!1,et=!1,$=A.getUniforms(),st=te.uniforms;if(ht.useProgram(A.program)&&(z=!0,J=!0,et=!0),tt.id!==rt&&(rt=tt.id,J=!0),z||ft!==I){ht.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),$.setValue(C,"projectionMatrix",I.projectionMatrix),$.setValue(C,"viewMatrix",I.matrixWorldInverse);let Lt=$.map.cameraPosition;Lt!==void 0&&Lt.setValue(C,$t.setFromMatrixPosition(I.matrixWorld)),ct.logarithmicDepthBuffer&&$.setValue(C,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&$.setValue(C,"isOrthographic",I.isOrthographicCamera===!0),ft!==I&&(ft=I,J=!0,et=!0)}if(te.needsLights&&(fn.state.sunShadowMap.length>0&&$.setValue(C,"sunShadowMap",fn.state.sunShadowMap,kt),fn.state.directionalShadowMap.length>0&&$.setValue(C,"directionalShadowMap",fn.state.directionalShadowMap,kt),fn.state.spotShadowMap.length>0&&$.setValue(C,"spotShadowMap",fn.state.spotShadowMap,kt),fn.state.pointShadowMap.length>0&&$.setValue(C,"pointShadowMap",fn.state.pointShadowMap,kt)),it.isSkinnedMesh){$.setOptional(C,it,"bindMatrix"),$.setOptional(C,it,"bindMatrixInverse");let Mt=it.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),$.setValue(C,"boneTexture",Mt.boneTexture,kt))}it.isBatchedMesh&&($.setOptional(C,it,"batchingTexture"),$.setValue(C,"batchingTexture",it._matricesTexture,kt),$.setOptional(C,it,"batchingIdTexture"),$.setValue(C,"batchingIdTexture",it._indirectTexture,kt),$.setOptional(C,it,"batchingColorTexture"),it._colorsTexture!==null&&$.setValue(C,"batchingColorTexture",it._colorsTexture,kt));let vt=ot.morphAttributes;if((vt.position!==void 0||vt.normal!==void 0||vt.color!==void 0)&&k.update(it,ot,A),(J||te.receiveShadow!==it.receiveShadow)&&(te.receiveShadow=it.receiveShadow,$.setValue(C,"receiveShadow",it.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&G.environment!==null&&(st.envMapIntensity.value=G.environmentIntensity),st.dfgLUT!==void 0&&(st.dfgLUT.value=IS()),J){if($.setValue(C,"toneMappingExposure",T.toneMappingExposure),te.needsLights&&ws(st,et),Ot&&tt.fog===!0&&wt.refreshFogUniforms(st,Ot),wt.refreshMaterialUniforms(st,tt,q,W,S.state.transmissionRenderTarget[I.id]),te.needsLights&&te.numLightProbeGrids>0){let Mt=M,Lt=0;for(let re of S.state.lightProbeGridArray)re.texture!==null&&(Mt.textures[Lt]=re.texture,Mt.min[Lt]=re.boundingBox.min,Mt.max[Lt]=re.boundingBox.max,Mt.resolution[Lt]=re.resolution,Mt.intensity[Lt]=re.intensity,Lt++);for(let re in Mt)Mt[re].length=Lt;st.probesSH.value=Mt.textures,st.probesMin.value=Mt.min,st.probesMax.value=Mt.max,st.probesResolution.value=Mt.resolution,st.probesIntensity.value=Mt.intensity}Ca.upload(C,Gr(te),st,kt)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Ca.upload(C,Gr(te),st,kt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&$.setValue(C,"center",it.center),$.setValue(C,"modelViewMatrix",it.modelViewMatrix),$.setValue(C,"normalMatrix",it.normalMatrix),$.setValue(C,"modelMatrix",it.matrixWorld),tt.uniformsGroups!==void 0){let Mt=tt.uniformsGroups;for(let Lt=0,re=Mt.length;Lt<re;Lt++){let ye=Mt[Lt];Ht.update(ye,A),Ht.bind(ye,A)}}return A}function ws(I,G){I.ambientLightColor.needsUpdate=G,I.sunLights.needsUpdate=G,I.sunLightShadows.needsUpdate=G,I.directionalLights.needsUpdate=G,I.directionalLightShadows.needsUpdate=G,I.pointLights.needsUpdate=G,I.pointLightShadows.needsUpdate=G,I.spotLights.needsUpdate=G,I.spotLightShadows.needsUpdate=G,I.rectAreaLights.needsUpdate=G,I.hemisphereLights.needsUpdate=G}function Vr(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return nt},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return lt},this.setRenderTargetTextures=function(I,G,ot){let tt=Jt.get(I);tt.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),Jt.get(I.texture).__webglTexture=G,Jt.get(I.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:ot,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,G){let ot=Jt.get(I);ot.__webglFramebuffer=G,ot.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(I,G=0,ot=0){lt=I,nt=G,Y=ot;let tt=null,it=!1,Ot=!1;if(I){let Bt=Jt.get(I);if(Bt.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(C.FRAMEBUFFER,Bt.__webglFramebuffer),Ct.copy(I.viewport),Vt.copy(I.scissor),ae=I.scissorTest,ht.viewport(Ct),ht.scissor(Vt),ht.setScissorTest(ae),rt=-1;return}else if(Bt.__webglFramebuffer===void 0)kt.setupRenderTarget(I);else if(Bt.__hasExternalTextures)kt.rebindTextures(I,Jt.get(I.texture).__webglTexture,Jt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let me=I.depthTexture;if(Bt.__boundDepthTexture!==me){if(me!==null&&Jt.has(me)&&(I.width!==me.image.width||I.height!==me.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(I)}}let Xt=I.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Ot=!0);let le=Jt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(le[G])?tt=le[G][ot]:tt=le[G],it=!0):I.samples>0&&kt.useMultisampledRTT(I)===!1?tt=Jt.get(I).__webglMultisampledFramebuffer:Array.isArray(le)?tt=le[ot]:tt=le,Ct.copy(I.viewport),Vt.copy(I.scissor),ae=I.scissorTest}else Ct.copy(Tt).multiplyScalar(q).round(),Vt.copy(Pt).multiplyScalar(q).round(),ae=jt;if(ot!==0&&(tt=N),ht.bindFramebuffer(C.FRAMEBUFFER,tt)&&ht.drawBuffers(I,tt),ht.viewport(Ct),ht.scissor(Vt),ht.setScissorTest(ae),it){let Bt=Jt.get(I.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+G,Bt.__webglTexture,ot)}else if(Ot){let Bt=G;for(let Xt=0;Xt<I.textures.length;Xt++){let le=Jt.get(I.textures[Xt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Xt,le.__webglTexture,ot,Bt)}}else if(I!==null&&ot!==0){let Bt=Jt.get(I.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Bt.__webglTexture,ot)}rt=-1};function Ci(I){let G=Jt.get(I);return(G.__readFormat!==I.format||G.__readType!==I.type)&&(G.__readFormat=I.format,G.__readType=I.type,G.__formatReadable=ct.textureFormatReadable(I.format),G.__typeReadable=ct.textureTypeReadable(I.type)),G}this.readRenderTargetPixels=function(I,G,ot,tt,it,Ot,Qt,Bt=0){if(!(I&&I.isWebGLRenderTarget)){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=Jt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Qt!==void 0&&(Xt=Xt[Qt]),Array.isArray(Xt)&&(Xt=Xt[0]),Xt){let le=ht.getBoundFramebuffer(C.READ_FRAMEBUFFER);ht.bindFramebuffer(C.READ_FRAMEBUFFER,Xt);try{let me=I.textures[Bt],De=me.format,oe=me.type;I.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Bt);let Ee=Ci(me);if(Ee.__formatReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=I.width-tt&&ot>=0&&ot<=I.height-it&&C.readPixels(G,ot,tt,it,Ft.convert(De),Ft.convert(oe),Ot)}finally{ht.bindFramebuffer(C.READ_FRAMEBUFFER,le)}}},this.readRenderTargetPixelsAsync=async function(I,G,ot,tt,it,Ot,Qt,Bt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=Jt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Qt!==void 0&&(Xt=Xt[Qt]),Array.isArray(Xt)&&(Xt=Xt[0]),Xt)if(G>=0&&G<=I.width-tt&&ot>=0&&ot<=I.height-it){let le=ht.getBoundFramebuffer(C.READ_FRAMEBUFFER);ht.bindFramebuffer(C.READ_FRAMEBUFFER,Xt);let me=I.textures[Bt],De=me.format,oe=me.type;I.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Bt);let Ee=Ci(me);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,qe),C.bufferData(C.PIXEL_PACK_BUFFER,Ot.byteLength,C.STREAM_READ),C.readPixels(G,ot,tt,it,Ft.convert(De),Ft.convert(oe),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(C.READ_FRAMEBUFFER,le);let He=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await j0(C,He,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,qe),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Ot),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(qe),C.deleteSync(He),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,G=null,ot=0){let tt=Math.pow(2,-ot),it=Math.floor(I.image.width*tt),Ot=Math.floor(I.image.height*tt),Qt=G!==null?G.x:0,Bt=G!==null?G.y:0;kt.setTexture2D(I,0),ht.activeTexture(C.TEXTURE0),C.copyTexSubImage2D(C.TEXTURE_2D,ot,0,0,Qt,Bt,it,Ot),ht.unbindTexture()},this.copyTextureToTexture=function(I,G,ot=null,tt=null,it=0,Ot=0){let Qt,Bt,Xt,le,me,De,oe,Ee,qe,He=I.isCompressedTexture?I.mipmaps[Ot]:I.image;if(ot!==null)Qt=ot.max.x-ot.min.x,Bt=ot.max.y-ot.min.y,Xt=ot.isBox3?ot.max.z-ot.min.z:1,le=ot.min.x,me=ot.min.y,De=ot.isBox3?ot.min.z:0;else{let $=Math.pow(2,-it);Qt=Math.floor(I.width*$),Bt=Math.floor(I.height*$),I.isDataArrayTexture?Xt=He.depth:I.isData3DTexture?Xt=Math.floor(He.depth*$):Xt=1,le=0,me=0,De=0}tt!==null?(oe=tt.x,Ee=tt.y,qe=tt.z):(oe=0,Ee=0,qe=0);let ke=Ft.convert(G.format),un=Ft.convert(G.type),te;G.isData3DTexture?(kt.setTexture3D(G,0),te=C.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(kt.setTexture2DArray(G,0),te=C.TEXTURE_2D_ARRAY):(kt.setTexture2D(G,0),te=C.TEXTURE_2D),ht.activeTexture(C.TEXTURE0),ht.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,G.flipY),ht.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ht.pixelStorei(C.UNPACK_ALIGNMENT,G.unpackAlignment);let fn=ht.getParameter(C.UNPACK_ROW_LENGTH),Fe=ht.getParameter(C.UNPACK_IMAGE_HEIGHT),Ii=ht.getParameter(C.UNPACK_SKIP_PIXELS),A=ht.getParameter(C.UNPACK_SKIP_ROWS),z=ht.getParameter(C.UNPACK_SKIP_IMAGES);ht.pixelStorei(C.UNPACK_ROW_LENGTH,He.width),ht.pixelStorei(C.UNPACK_IMAGE_HEIGHT,He.height),ht.pixelStorei(C.UNPACK_SKIP_PIXELS,le),ht.pixelStorei(C.UNPACK_SKIP_ROWS,me),ht.pixelStorei(C.UNPACK_SKIP_IMAGES,De);let J=I.isDataArrayTexture||I.isData3DTexture,et=G.isDataArrayTexture||G.isData3DTexture;if(I.isDepthTexture){let $=Jt.get(I),st=Jt.get(G),vt=Jt.get($.__renderTarget),Mt=Jt.get(st.__renderTarget);ht.bindFramebuffer(C.READ_FRAMEBUFFER,vt.__webglFramebuffer),ht.bindFramebuffer(C.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Lt=0;Lt<Xt;Lt++)J&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Jt.get(I).__webglTexture,it,De+Lt),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Jt.get(G).__webglTexture,Ot,qe+Lt)),C.blitFramebuffer(le,me,le+Qt,me+Bt,oe,Ee,oe+Qt,Ee+Bt,C.DEPTH_BUFFER_BIT,C.NEAREST);ht.bindFramebuffer(C.READ_FRAMEBUFFER,null),ht.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(it!==0||I.isRenderTargetTexture||Jt.has(I)){let $=Jt.get(I),st=Jt.get(G);ht.bindFramebuffer(C.READ_FRAMEBUFFER,B),ht.bindFramebuffer(C.DRAW_FRAMEBUFFER,H);for(let vt=0;vt<Xt;vt++)J?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,$.__webglTexture,it,De+vt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,$.__webglTexture,it),et?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,st.__webglTexture,Ot,qe+vt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,st.__webglTexture,Ot),it!==0?C.blitFramebuffer(le,me,le+Qt,me+Bt,oe,Ee,oe+Qt,Ee+Bt,C.COLOR_BUFFER_BIT,C.NEAREST):et?C.copyTexSubImage3D(te,Ot,oe,Ee,qe+vt,le,me,Qt,Bt):C.copyTexSubImage2D(te,Ot,oe,Ee,le,me,Qt,Bt);ht.bindFramebuffer(C.READ_FRAMEBUFFER,null),ht.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else et?I.isDataTexture||I.isData3DTexture?C.texSubImage3D(te,Ot,oe,Ee,qe,Qt,Bt,Xt,ke,un,He.data):G.isCompressedArrayTexture?C.compressedTexSubImage3D(te,Ot,oe,Ee,qe,He.width,He.height,Xt,ke,He.data):C.texSubImage3D(te,Ot,oe,Ee,qe,Qt,Bt,Xt,ke,un,He):I.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Ot,oe,Ee,Qt,Bt,ke,un,He.data):I.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Ot,oe,Ee,He.width,He.height,ke,He.data):C.texSubImage2D(C.TEXTURE_2D,Ot,oe,Ee,Qt,Bt,ke,un,He);ht.pixelStorei(C.UNPACK_ROW_LENGTH,fn),ht.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Fe),ht.pixelStorei(C.UNPACK_SKIP_PIXELS,Ii),ht.pixelStorei(C.UNPACK_SKIP_ROWS,A),ht.pixelStorei(C.UNPACK_SKIP_IMAGES,z),Ot===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&C.generateMipmap(te),ht.unbindTexture()},this.initRenderTarget=function(I){Jt.get(I).__webglFramebuffer===void 0&&kt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?kt.setTextureCube(I,0):I.isData3DTexture?kt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?kt.setTexture2DArray(I,0):kt.setTexture2D(I,0),ht.unbindTexture()},this.resetState=function(){nt=0,Y=0,lt=null,ht.reset(),zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ne._getUnpackColorSpace()}};var $x=I1(qg(),1);var fi=.016666666666666666,wu=30,Ye=["#ff6b5e","#5bc0f8","#ffd84d","#5fe3a1","#b79cff","#ff9f45","#ff8ac9","#f4f1e8","#2fd3c9","#c5ec4b"],Yg=["Coral","Sky","Lemon","Mint","Lilac","Orange","Pink","White","Teal","Lime"],Eu=[1,3,5,10],Tu=[0,4,6,8,10],sp={easy:.8,quick:.9,fierce:.985},rp={off:0,normal:1,fast:2},$g=["day","sunset","overcast","dusk","rain"],yl=["country","town","forest","coast","hills"],Au={country:"Countryside",town:"Old town",forest:"Forest",coast:"Coast",hills:"Mountains"},Zg=6.5+1.7,Yi=1,Na=2,Wn=4,ii=8,fs=16,Ru=32,Cu=128;var Pu=88,bl=19.5,Sl=.0047,lp=20,cp=.0045,ap=22,Jg=900,PS=Jg/Pu**3,LS=13.5,DS=1.05,si=(n,t,e)=>n<t?t:n>e?e:n,Iu=n=>(n=si(n,0,1),n*n*(3-2*n)),ln=[{k:"S",name:"Soft",mu:1.035,life:7e3,color:"#ff3b4e"},{k:"M",name:"Medium",mu:1,life:11e3,color:"#ffd21f"},{k:"H",name:"Hard",mu:.968,life:18e3,color:"#ffffff"}],NS=.9;function Kg(n){let t=n.wet?NS:1;if(!n.wm)return ln[n.ty].mu*t;let e=n.w,i=(n.temp-98)/100;return t*ln[n.ty].mu*(1-.055*Math.min(e,1)-.3*Math.max(0,Math.min(e,1.35)-.75))*(1-Math.min(.09,i*i*.8))}function ds(n,t,e=n.wm){n.ty=t,n.wm=e,n.w=0,n.wt=[0,0,0,0],n.temp=82,n.mu=Kg(n)}function Hs(n){let t={id:n,x:0,z:0,y:0,yaw:0,vx:0,vz:0,r:0,steer:0,i:0,f:0,d:0,slope:0,speed:0,flags:0,hit:0,prog:0,pi:0,ers:.8,pit:0,box:!1,next:1,pen:0,hold:0,wm:0,slot:0,latG:0,lonG:0};return ds(t,1),t}function $i(n,t,e){let i=n.n,s=0,r=0,a=1e12,o=e?0:t.i-7,l=e?i-1:t.i+7;for(let x=o;x<=l;x++){let g=(x+i)%i,m=(g+1)%i,v=n.x[g],y=n.z[g],M=n.x[m]-v,w=n.z[m]-y,S=si(((t.x-v)*M+(t.z-y)*w)/(M*M+w*w||1),0,1),_=t.x-v-M*S,b=t.z-y-w*S,E=_*_+b*b;E<a&&(a=E,s=g,r=S)}let c=(s+1)%i,u=n.tx[s]*(1-r)+n.tx[c]*r,f=n.tz[s]*(1-r)+n.tz[c]*r,h=Math.hypot(u,f)||1;u/=h,f/=h;let d=t.x-(n.x[s]+(n.x[c]-n.x[s])*r),p=t.z-(n.z[s]+(n.z[c]-n.z[s])*r);t.i=s,t.f=r,t.cx=u,t.cz=f,t.d=-d*f+p*u,t.y=n.h[s]+(n.h[c]-n.h[s])*r,t.slope=(n.h[c]-n.h[s])/n.ds,t.dist=Math.sqrt(a)}function Lu(n,t){let e=(t.i+t.f)*n.ds,i=e-t.pi,s=n.len;i>s/2&&(i-=s),i<-s/2&&(i+=s);let r=Math.floor(t.prog/s);return t.pi=e,t.prog+=i,Math.floor(t.prog/s)>r&&t.prog>=s?1:0}function wl(n,t,e){let i=9+e*8,s=n.n,r=(Math.round(-i/n.ds)%s+s)%s,a=e%2?2.6:-2.6;t.x=n.x[r]-n.tz[r]*a,t.z=n.z[r]+n.tx[r]*a,t.yaw=Math.atan2(n.tx[r],n.tz[r]),t.vx=t.vz=t.r=t.steer=t.speed=t.hit=0,t.i=r,$i(n,t),t.pi=(t.i+t.f)*n.ds,t.prog=t.pi-n.len,t.slot=e}function Du(n,t){let e=t.i;t.x=n.x[e],t.z=n.z[e],t.yaw=Math.atan2(n.tx[e],n.tz[e]),t.vx=n.tx[e]*8,t.vz=n.tz[e]*8,t.r=0,$i(n,t)}function Nu(n,t,e,i,s=0){t.merge>0&&(t.merge-=i);let r=t.pit>=2,a=!r&&Math.abs(t.d)>6.5+.5,o=t.mu=Kg(t),l=(a?.5:1)*o,c=si(e.steer,-1,1),u=(Math.abs(c)<Math.abs(t.steer)||c*t.steer<0?10:5.6)*i;t.steer+=si(c-t.steer,-u,u);let f=Math.sin(t.yaw),h=Math.cos(t.yaw),d=t.vx*f+t.vz*h,p=-t.vx*h+t.vz*f,x=e.brake,g=x>.05?0:e.throttle,m=Math.abs(d),v=Math.abs(t.steer),y=si(1-m/42,0,1),M=e.abs===!1&&x>.9&&d>9&&!a;M&&(x=.8);let w=(bl+Sl*d*d)*l*(1-.05*s),S=w*Math.sqrt(1-(.52*x)**2)*(M?.38:1-.06*g*y),_=-t.steer*Math.sign(d||1)*Math.min(m/6.8,S*1.03/Math.max(m,1));t.r+=(_-t.r)*Math.min(1,(10+3*x)*i);let b=0,E=g*y*v;e.tc===!1?b=si((E-.3)*2.2,0,1):g*=1-.35*y*v*(o<.95?1.4:1),b&&(t.r+=-Math.sign(t.steer)*b*3.4*i),t.yaw+=t.r*i;let T=e.boost&&t.ers>.01&&g>.5&&d>15&&!r,P=0;g>0?P+=g*Math.min(LS*l*(1-.3*b),Jg*(1+s*.2+(T?.2:0))/Math.max(d,1)):d>1&&(P-=2.2),P-=PS*(1-s*.2)*d*m+t.slope*6*(f*t.cx+h*t.cz)+(a?.2*d:0)+.028*Math.abs(t.r*d),x&&(d>.6?P-=(lp+cp*d*d)*l*x:P-=d>-7?7*x:0),t.ers=si(t.ers+(T?-i/8:x>.2&&d>12?i/7*x:g?i/60:i/22),0,1),f=Math.sin(t.yaw),h=Math.cos(t.yaw),d=t.vx*f+t.vz*h,p=-t.vx*h+t.vz*f;let L=d+P*i;x&&d>0&&L<0?d=0:d=L,!g&&!x&&Math.abs(d)<.4&&(d=0);let N=w*(1.12-.5*b)*i;p=Math.abs(p)<=N?0:p-Math.sign(p)*N;let B=Math.abs(p)>1.2;B&&d>0&&(d-=Math.min(d,Math.abs(p)*.5*i)),t.vx=f*d-h*p,t.vz=h*d+f*p,t.x+=t.vx*i,t.z+=t.vz*i,$i(n,t),t.hit=0;let H=t.d>0,nt=(H?n.lr[t.i]:n.ll[t.i])-DS,Y=Math.abs(t.d)-nt;if(Y>0){let lt=H?-t.cz:t.cz,rt=H?t.cx:-t.cx,ft=t.vx*lt+t.vz*rt;if(t.x-=lt*Y,t.z-=rt*Y,t.d-=H?Y:-Y,ft>0){t.vx-=lt*ft*1.25,t.vz-=rt*ft*1.25;let Ct=1-Math.min(.35,ft*.022);t.vx*=Ct,t.vz*=Ct,t.hit=ft;let Vt=Math.sin(t.yaw)*t.cx+Math.cos(t.yaw)*t.cz,ut=Math.atan2(t.cx*Math.sign(Vt||1),t.cz*Math.sign(Vt||1))-t.yaw;ut=Math.atan2(Math.sin(ut),Math.cos(ut)),t.yaw+=ut*Math.min(1,.05+ft*.02)}}if(t.speed=d,t.latG+=(t.r*d/9.8-t.latG)*Math.min(1,i*10),t.lonG+=(P/9.8-t.lonG)*Math.min(1,i*10),t.wm&&!r){let lt=Math.min(1.2,Math.abs(t.r*d)/(bl+Sl*d*d)),rt=Math.abs(d)*i/ln[t.ty].life*t.wm*(.72+.55*lt*lt+(M?5:0)+(B?2.5:0)+b*3+(a?.6:0));t.w+=rt;let ft=t.r>0?1:-1,Ct=lt*.7;t.wt[0]+=rt*(1-Ct*ft+.25*x),t.wt[1]+=rt*(1+Ct*ft+.25*x),t.wt[2]+=rt*(1-Ct*ft+.2*g),t.wt[3]+=rt*(1+Ct*ft+.2*g),t.temp+=(74+30*lt+14*x+(B||M?34:0)+b*30+t.w*8-t.temp)*i/7}t.flags=(x>.2?Yi:0)|(B||b>.3?Na:0)|(a?Wn:0)|(t.pit||t.merge>0?ii:0)|(M?fs:0)|(T?Ru:0)}var US=(n,t)=>{let e=(t.i+t.f)*n.ds;return e>n.len/2?e-n.len:e},FS=(n,t)=>n.pit.from+40+t*n.pit.gap;function Uu(n,t,e){let i=n.pit;if(!i||!t.pit&&!t.box)return null;let s=US(n,t),r=Math.max(0,t.speed);if(t.pit<2){if(s>i.from+14||s<i.from-190)return t.pit=0,null;let l=i.from-s,c=Math.sqrt(ap**2+42*Math.max(0,l));return l>45&&r<c-1?null:(t.pit=1,l<=0&&(t.pit=2,t.box=!1),{...Ml(n,t,i.side*(6.5-2.2)*Iu(1-l/60)),...op(r,c)})}let a=FS(n,t.slot),o=a-s;return t.pit===2?((o<.5&&r<1.2||o<-1)&&(t.pit=3,t.hold=2.1+Math.abs(Math.sin(t.slot*7+t.prog))*.7+t.pen,t.held=t.hold),{...Ml(n,t,i.side*(i.lane+(i.box-i.lane)*Iu(1-(o-4)/13))),...op(r,Math.min(ap,Math.sqrt(18*Math.max(0,o-.2))+.4))}):t.pit===3?(t.vx=t.vz=t.r=0,t.hold-=e,t.hold<=0&&(ds(t,t.next),t.pit=4,t.served=!0),{steer:0,throttle:0,brake:1}):s>i.to?(t.pit=0,t.merge=2.5,null):{...Ml(n,t,i.side*(i.lane*(1-Iu((s-i.to+32)/32))+(i.box-i.lane)*Iu(1-(s-a)/13))),...op(r,s>i.to-34?60:ap)}}var op=(n,t)=>({throttle:n<t-.4?1:n<t?.3:0,brake:n>t+.5?si((n-t)/3,.15,1):0});function Ml(n,t,e,i=0){let s=Math.max(t.speed,0),r=i||9+s*.3,a=Math.round(t.i+t.f+r/n.ds)%n.n,o=n.x[a]-n.tz[a]*e-t.x,l=n.z[a]+n.tx[a]*e-t.z,c=Math.atan2(o,l)-t.yaw;c=Math.atan2(Math.sin(c),Math.cos(c));let u=Math.min(Math.max(s,1)/6.8,(bl+Sl*s*s)*(t.mu||1)/Math.max(s,1));return{steer:si(-(2*Math.max(s,4)*Math.sin(c)/r)/u,-1,1)}}var jg=(n,t)=>(n.flags|t.flags)&ii||n.pit||t.pit;function Fu(n,t,e){let i=n.x-t.x,s=n.z-t.z;if(i*i+s*s>36||Math.abs(n.y-t.y)>3||jg(n,t))return 0;let r=Math.sin(n.yaw)*1.35,a=Math.cos(n.yaw)*1.35,o=Math.sin(t.yaw)*1.35,l=Math.cos(t.yaw)*1.35,c=0;for(let u=-1;u<=1;u+=2)for(let f=-1;f<=1;f+=2){let h=n.x+r*u-t.x-o*f,d=n.z+a*u-t.z-l*f,p=Math.hypot(h,d);if(p<2.05&&p>.001){let x=h/p,g=d/p,m=(2.05-p)*e*.7;n.x+=x*m,n.z+=g*m;let v=(n.vx-t.vx)*x+(n.vz-t.vz)*g;v<0&&(n.vx-=x*v*.62,n.vz-=g*v*.62,c=Math.max(c,-v))}}return c}function Ou(n,t){let e=n.x-t.x,i=n.z-t.z;if(e*e+i*i>27||Math.abs(n.y-t.y)>3||jg(n,t))return null;let s=e*t.cx+i*t.cz,r=Math.abs(n.d-t.d);if(Math.abs(s)>4.7||r>1.8)return null;let a=Math.hypot(e,i)||1;return{v:-((n.vx-t.vx)*e+(n.vz-t.vz)*i)/a,f:s,along:-Math.sign(s)*((n.vx-t.vx)*t.cx+(n.vz-t.vz)*t.cz)}}function Bu(n,t){let e=0;if(n.speed<30)return 0;let i=Math.sin(n.yaw),s=Math.cos(n.yaw);for(let r of t){if(r===n||Math.abs(n.y-r.y)>3)continue;let a=r.x-n.x,o=r.z-n.z,l=a*i+o*s;l>4&&l<38&&Math.abs(a*s-o*i)<1.8&&(e=Math.max(e,1-(l-4)/34))}return e}function Qg(n,t,e){let i=t.i+t.f+Math.max(0,t.speed)*e/n.ds,s=Math.floor(i);return(n.v[s%n.n]+(n.v[(s+1)%n.n]-n.v[s%n.n])*(i-s))*Math.sqrt(Math.min(1.03,t.mu||1))}function hp(n,t,e,i){if(i.brake){let s=Qg(n,t,.12)*.985,r=t.speed-s;r>1.2?(e.brake=Math.max(e.brake,Math.min(1,r/5)),e.throttle=0):r>0&&(e.throttle=Math.min(e.throttle,.3))}if(i.steer&&t.speed>6&&Math.abs(t.d)<6.5+4){let s=1-Math.min(1,Math.abs(e.steer)*1.6),r=Math.round(t.i+t.f+(9+t.speed*.3)/n.ds)%n.n,a=si(t.d,1.3-6.5,6.5-1.3);e.steer=si(e.steer+Ml(n,t,a+(n.line[r]-a)*.5*s).steer*(.7+.3*s),-1,1)}return e.tc=i.tc,e.abs=i.abs,e}function tx(n,t,e,i){let s=Math.max(t.speed,0),r=n.n,a=n.cn.length?n.cn[n.nx[t.i]]:null,o=a?(a[0]-t.i+r)%r*n.ds:999,l=a?a[1]:1,c=e.aggr??.4,u=null,f=40,h=null,d=-26;for(let b of i){if(b===t||Math.abs(b.y-t.y)>3||b.pit||b.flags&ii)continue;let E=(b.x-t.x)*t.cx+(b.z-t.z)*t.cz;Math.abs(b.d-t.d)>9||(E>1&&E<f&&(f=E,u=b),E<0&&E>d&&(d=E,h=b))}if(a&&e.ck!==n.nx[t.i]&&(e.ck=n.nx[t.i],e.plan=0,e.late=1,e.rolled=!1,e.wide=Math.random()<(e.push??.3)),a&&!e.rolled&&o<60+s*1.3&&!e.done&&!e.tame){let b=Math.random(),E=h&&d>-14;if(e.rolled=!0,u&&f<11+s*.24&&s>u.speed-4&&b<c){let T=u.d*l>1.6;e.plan=T?2:1,e.late=T?1.01:1.045+c*.065}else E&&h.speed>s-3&&b<(e.def??.35)?e.plan=3:Math.random()<(e.slip??.025)*(E?1.8:1)&&(e.plan=4,e.late=1.06+Math.random()*.05)}let p=9+s*.3,x=Math.round(t.i+t.f+p/n.ds)%r,g=n.line[x]+e.lane,m=3.1;e.plan===1?(g=l*(6.5-1.5),m=0):e.plan===2?g=-l*(6.5-1.6):e.plan===3&&(g=o>40?l*(6.5-2.6):g*.5+l*(6.5-2.6)*.5);let v=Qg(n,t,.1)*e.pace*(o>12&&e.late||1),y=!1,M=!1,w=0,S=0;for(let b of i){if(b===t||Math.abs(b.y-t.y)>3||b.pit||b.flags&ii)continue;let E=b.x-t.x,T=b.z-t.z,P=E*t.cx+T*t.cz,L=b.d-t.d,N=Math.abs(L);P>0&&P<9+s*.25&&N<2.7&&b.speed<s+2?m&&(g+=(b.d>0?-1:1)*(e.clean?3.8:m)):Math.abs(P)<5.5&&N<3&&(g-=Math.sign(L||1)*(e.wide&&o>60?-(e.push??.3)*.9:1.2)),Math.abs(P)<4.7&&N<2.05&&(S=-Math.sign(L||1));let B=s-b.speed;if(P>0&&P<10+Math.max(0,B)**2/26&&B>-2){let H=L+((b.vx-t.vx)*-t.cz+(b.vz-t.vz)*t.cx)*Math.min(.5,P/Math.max(B,8));Math.min(N,Math.abs(H))<(e.plan===1?1.75:2.1)&&(v=Math.min(v,Math.max(b.speed<9?7:0,b.speed+Math.sqrt(34*Math.max(0,P-6.2))-(P<5.6?1.5:0)+(e.push>.5?1.2:0))))}s<8&&v>14&&E*E+T*T<25&&(y=!0,M=P>.3||P>-.3&&b.id<t.id,w=Math.sign(L||1))}if(e.off=e.off??t.d,e.off+=(g-e.off)*(e.plan===1?.06:.04),S){let b=t.d+S*(s<15?2.2:1.1);(b-e.off)*S>0&&(e.off+=(b-e.off)*.3)}if(e.jam=y?(e.jam||0)+1:Math.max(0,(e.jam||0)-3),e.jam>60&&(e.jam=0,M?e.lift=45:e.off=t.d-w*2.4),e.lift>0)return e.lift--,{steer:0,throttle:0,brake:s>.5?1:0};let _=o>90&&s>35&&!e.done&&(u&&f<26?t.ers>.12:h?t.ers>.3:t.ers>.85);return{...Ml(n,t,si(e.off,-6.5+1.2,6.5-1.2),p),throttle:s<v?1:s<v+1?.4:0,brake:s>v+1.5?si((s-v)/4.5,.2,1):0,boost:_}}var rx=17,Pn=3,ps=6.5*2+4.5,ex=7,nx=.095,yn=(n,t)=>(n%t+t)%t;function wi(n,t){let e=n.length,i=[0];for(let l=0;l<e;l++){let c=n[l],u=n[(l+1)%e];i.push(i[l]+Math.hypot(u[0]-c[0],u[1]-c[1]))}let s=i[e],r=Math.min(5e3,Math.max(12,Math.round(s/t)||12)),a=[],o=0;for(let l=0;l<r;l++){let c=l/r*s;for(;o<e-1&&i[o+1]<c;)o++;let u=n[o],f=n[(o+1)%e],h=(c-i[o])/(i[o+1]-i[o]||1);a.push([u[0]+(f[0]-u[0])*h,u[1]+(f[1]-u[1])*h])}return a}var ku=n=>{let t=0;for(let e=0;e<n.length;e++){let i=n[(e+1)%n.length];t+=Math.hypot(i[0]-n[e][0],i[1]-n[e][1])}return t};function Rr(n,t){let e=n.length;for(let i=0;i<t;i++){let s=n.map(r=>[r[0],r[1]]);for(let r=0;r<e;r++){let a=s[(r+e-1)%e],o=s[(r+1)%e];n[r][0]=s[r][0]*.5+(a[0]+o[0])*.25,n[r][1]=s[r][1]*.5+(a[1]+o[1])*.25}}return n}function Cl(n){let t=n.length,e=new Float32Array(t);for(let i=0;i<t;i++){let s=n[(i+t-1)%t],r=n[i],a=n[(i+1)%t],o=r[0]-s[0],l=r[1]-s[1],c=a[0]-r[0],u=a[1]-r[1];e[i]=Math.atan2(o*u-l*c,o*c+l*u)/((Math.hypot(o,l)+Math.hypot(c,u))/2||1)}return e}function El(n,t){for(let e=0;e<14;e++){let i=0;for(let s=0;s<25;s++){let r=Cl(n),a=n.length,o=0,l=new Map;for(let c=0;c<a;c++)if(Math.abs(r[c])>1/rx){o++;for(let u=-2;u<=2;u++){let f=yn(c+u,a),h=n[(f+a-1)%a],d=n[(f+1)%a];l.set(f,[(h[0]+d[0])/2-n[f][0],(h[1]+d[1])/2-n[f][1]])}}for(let[c,[u,f]]of l)n[c][0]+=u*.8,n[c][1]+=f*.8;if(i=o,!o)break}if(n=wi(n,t),!i)break}return n}function Ua(n){let t=n.length,e=[];for(let i=0;i<t;i++){let s=n[i],r=n[(i+1)%t],a=r[0]-s[0],o=r[1]-s[1];for(let l=i+2;l<t;l++){if(i===0&&l===t-1)continue;let c=n[l];if(Math.abs(c[0]-s[0])>14||Math.abs(c[1]-s[1])>14)continue;let u=n[(l+1)%t],f=u[0]-c[0],h=u[1]-c[1],d=a*h-o*f;if(!d)continue;let p=((c[0]-s[0])*h-(c[1]-s[1])*f)/d,x=((c[0]-s[0])*o-(c[1]-s[1])*a)/d;p>=0&&p<1&&x>=0&&x<1&&e.push({i,j:l,sin:Math.abs(d)/(Math.hypot(a,o)*Math.hypot(f,h)),x:s[0]+a*p,y:s[1]+o*p})}}return e}var Al=(n,t,e)=>{let i=Math.abs(n-t);return Math.min(i,e-i)};function OS(n,t,e,i,s){for(let r of e){let a=(ps*1.35/Math.max(.3,r.sin)+8)/s;if(Al(n,r.i,i)<a&&Al(t,r.j,i)<a||Al(n,r.j,i)<a&&Al(t,r.i,i)<a)return!0}return!1}function up(n,t,e,i){let s=n.length,r=Math.ceil(62/t),a=null;for(let o=0;o<s;o++)for(let l=o+r;l<s;l++){if(s-(l-o)<r)continue;let c=n[l][0]-n[o][0],u=n[l][1]-n[o][1];if(c>ps||c<-ps||u>ps||u<-ps)continue;let f=Math.hypot(c,u);if(!(f>=ps||OS(o,l,e,s,t))&&((!a||f<a.d)&&(a={d:f,x:(n[o][0]+n[l][0])/2,y:(n[o][1]+n[l][1])/2}),i)){let h=(ps+.6-f)*.22/(f||1);n[o][0]-=c*h,n[o][1]-=u*h,n[l][0]+=c*h,n[l][1]+=u*h}}return a}function ix(n,t,e){let i=n.length;if(!t.length)return new Float32Array(i);let s=t.map(o=>{let l=Math.ceil(((6.5+3)/Math.max(.3,o.sin)+9)/e),c=[],u=[];for(let f=-l;f<=l;f++)c.push(yn(o.i+f,i)),u.push(yn(o.j+f,i));return[c,u]}),r=null,a=1e9;for(let o=0;o<1<<t.length;o++){let l=new Float32Array(i),c=!1;for(let f=0;f<24;f++){let h=!1;if(s.forEach((d,p)=>{let[x,g]=o>>p&1?d:[d[1],d[0]],m=0;for(let v of g)l[v]>m&&(m=l[v]);for(let v of x)l[v]<m+ex-.01&&(l[v]=m+ex,h=!0)}),!h){c=!0;break}for(let d=0;d<2;d++){for(let p=0;p<i;p++){let x=l[yn(p-1,i)]-nx*e;l[p]<x&&(l[p]=x)}for(let p=i-1;p>=0;p--){let x=l[(p+1)%i]-nx*e;l[p]<x&&(l[p]=x)}}}let u=Math.max(...l);c&&u<a&&(a=u,r=l)}if(!r||a>24)return null;for(let o=0;o<14;o++){let l=r.slice();for(let c=0;c<i;c++)r[c]=(l[yn(c-1,i)]+l[c]*2+l[(c+1)%i])/4}for(let o of t)if(Math.abs(r[o.i]-r[o.j])<5.4)return null;return r}var Rl=.95,fp=1350,Fa=4300,dp=4,zu=135,Gs=(n,t,e)=>Math.min(n.j-n.i,t-(n.j-n.i))*e;function Tl(n,t,e){let i=n.filter(s=>s.bridge=s.sin>=.42&&Gs(s,t,e)>=zu);return i.length>dp&&i.sort((s,r)=>Gs(r,t,e)-Gs(s,t,e)).slice(dp).forEach(s=>s.bridge=!1),n}function sx(n,t,e){let{i,j:s}=t,r=n.length;return(s-i)*e<zu?n.slice(0,i+1).concat(n.slice(s+1)):(r-(s-i))*e<zu?n.slice(i+1,s+1):n.slice(0,i+1).concat(n.slice(i+1,s+1).reverse(),n.slice(s+1))}function BS(n,t){let e=0,i=0,s=0,r=0,a=0;for(let[d,p]of n)e+=d/n.length,i+=p/n.length;for(let[d,p]of n)s+=(d-e)**2,r+=(d-e)*(p-i),a+=(p-i)**2;let o=Math.atan2(2*r,s-a)/2,l=-Math.sin(o),c=Math.cos(o),u=1e9,f=-1e9;for(let[d,p]of n){let x=(d-e)*l+(p-i)*c;u=Math.min(u,x),f=Math.max(f,x)}if(f-u>=t)return;let h=t/Math.max(1,f-u)-1;for(let d of n){let p=((d[0]-e)*l+(d[1]-i)*c)*h;d[0]+=l*p,d[1]+=c*p}}function Zi(n,t=!1,e=0){let i=[];for(let x of n)(!i.length||Math.hypot(x[0]-i[i.length-1][0],x[1]-i[i.length-1][1])>1e-6)&&i.push([+x[0],+x[1]]);let s=i.length>2?ku(i):0;if(i.length<6||!(s>150))return{ok:!1,msg:"Draw a bigger loop."};let r=1e9,a=1e9,o=-1e9,l=-1e9;for(let[x,g]of i)r=Math.min(r,x),a=Math.min(a,g),o=Math.max(o,x),l=Math.max(l,g);let c=(r+o)/2,u=(a+l)/2,f=6,h=Rl,d=[],p=1;for(let x=0;x<16;x++){let g=x>=13;d=[];let m=wi(i.map(N=>[(N[0]-c)*h,(N[1]-u)*h]),f);if(m=Rr(m,5+(x>4?(x-4)**2*5:0)),x>8&&BS(m,45*(x-8)),g){let N=m.length;m=wi(Rr(wi(m,ku(m)/60),6+(x-13)*40),f)}let v=ku(m);if(!(v>60))return{ok:!1,msg:"Draw a bigger loop."};if(v*p<fp||v>Fa){let N=v>Fa?Fa*.97/v:fp*1.03/v;h*=N;for(let B of m)B[0]*=N,B[1]*=N;m=wi(m,f)}let y=[];{let N=Cl(Rr(m.map(H=>H.slice()),1)),B=m.length;for(let H=0;H<B;H++)Math.abs(N[H])>1/(rx-2)&&Math.abs(N[H])>=Math.abs(N[yn(H-1,B)])&&Math.abs(N[H])>Math.abs(N[(H+1)%B])&&y.push(m[H].slice())}m=El(m,f);let M=Tl(Ua(m),m.length,f),w=N=>(Gs(N,m.length,f)>48&&d.push([N.x,N.y]),m=sx(m,N,f),m.length<24?!1:(m=El(Rr(wi(m,f),4),f),M=Tl(Ua(m),m.length,f),!0)),S=!0;for(let N=0;N<40&&S;N++){let B=M.filter(H=>!H.bridge).sort((H,nt)=>Gs(H,m.length,f)-Gs(nt,m.length,f))[0];if(!B)break;S=w(B)}if(!S||M.some(N=>!N.bridge))continue;for(let N=0;N<60&&up(m,f,M,!0);N++)Rr(m,1),N%6===5&&(m=El(wi(m,f),f),M=Ua(m));m=El(wi(m,f),f),m=Rr(wi(m,Pn),4),m=wi(m,Pn),M=Tl(Ua(m),m.length,Pn);let _=ku(m),b=up(m,Pn,M,!1);if(M.some(N=>!N.bridge)){x>1&&(p=1);continue}if((!(_>fp*.72)||_>Fa*1.15)&&!g){h*=_>Fa?.93:1.1;continue}if(b&&b.d<ps-2.2){_*1.13<Fa&&(h*=1.13,p=9);continue}t&&(m.reverse(),M=Tl(Ua(m),m.length,Pn));let E=ix(m,M,Pn);if(!E){let N=M.sort((B,H)=>Gs(B,m.length,Pn)-Gs(H,m.length,Pn))[0];if(m=El(Rr(wi(sx(m,N,Pn),Pn),6),Pn),d.push([N.x,N.y]),M=Tl(Ua(m),m.length,Pn),M.some(B=>!B.bridge)||(E=up(m,Pn,M,!1))&&E.d<ps-2.2||!(E=ix(m,M,Pn)))continue}if(Cl(m).some(B=>Math.abs(B)>1/13))continue;let T=kS(m,E,M.length,e),P=N=>({x:N[0]/h+c,y:N[1]/h+u}),L=new Set;for(let N of y){let B=null,H=34;T.cn.forEach(([nt],Y)=>{let lt=Math.hypot(T.x[nt]-N[0],T.z[nt]-N[1]);lt<H&&(H=lt,B=Y+1)}),B&&L.add(B)}return{ok:!0,track:T,map:(N,B)=>[N/h+c,B/h+u],notes:{bridges:M.length,untangled:d.map(P),eased:[...L].sort((N,B)=>N-B),scaled:h>Rl*1.06?1:h<Rl*.94?-1:0}}}return{ok:!1,msg:"This line did not make a circuit. Undo, or draw another loop."}}function ax(n){let t=[];for(let f of n)(!t.length||Math.hypot(f[0]-t[t.length-1][0],f[1]-t[t.length-1][1])>.5)&&t.push(f);let e=7,i={corners:[],crossings:[],length:0,straight:0};if(t.length<4)return i;let s=[t[0].slice()],r=e/Rl;for(let f=1;f<t.length;f++){let[h,d]=t[f-1],[p,x]=t[f],g=Math.hypot(p-h,x-d);for(;g>=r;)h+=(p-h)*r/g,d+=(x-d)*r/g,s.push([h,d]),g=Math.hypot(p-h,x-d),r=e/Rl;r-=g}let a=s.length;if(i.length=a*e,a<8)return i;for(let f=0;f<7;f++){let h=s.map(d=>d.slice());for(let d=1;d<a-1;d++)for(let p of[0,1])s[d][p]=h[d][p]*.5+(h[d-1][p]+h[d+1][p])*.25}let o=new Float32Array(a);for(let f=1;f<a-1;f++){let h=s[f][0]-s[f-1][0],d=s[f][1]-s[f-1][1],p=s[f+1][0]-s[f][0],x=s[f+1][1]-s[f][1];o[f]=Math.atan2(h*x-d*p,h*p+d*x)/e}let l=0;for(let f=1;f<a-3;){let h=Math.abs(o[f])>.007692307692307693?Math.sign(o[f]):0;if(!h){l++,i.straight=Math.max(i.straight,l*e),f++;continue}let d=f,p=f,x=0;for(;d<a-1&&Math.sign(o[d])===h&&Math.abs(o[d])>1/130;)x+=Math.abs(o[d])*e,Math.abs(o[d])>Math.abs(o[p])&&(p=d),d++;if(x>.35&&d<a-2){let g=s[p-1],m=s[p+1],v=Math.hypot(m[0]-g[0],m[1]-g[1])||1;i.corners.push({x:s[p][0],y:s[p][1],ox:(m[1]-g[1])/v*h,oy:-(m[0]-g[0])/v*h}),l=0}f=d}let c=[];for(let f=0;f<a-1;f++){let h=s[f],d=s[f+1],p=d[0]-h[0],x=d[1]-h[1];for(let g=f+3;g<a-1;g++){let m=s[g];if(Math.abs(m[0]-h[0])>20||Math.abs(m[1]-h[1])>20)continue;let v=s[g+1][0]-m[0],y=s[g+1][1]-m[1],M=p*y-x*v;if(!M)continue;let w=((m[0]-h[0])*y-(m[1]-h[1])*v)/M,S=((m[0]-h[0])*x-(m[1]-h[1])*p)/M;w>=0&&w<1&&S>=0&&S<1&&c.push({x:h[0]+p*w,y:h[1]+x*w,arc:(g-f)*e,sin:Math.abs(M)/(Math.hypot(p,x)*Math.hypot(v,y))})}}let u=0;for(let f of c)f.bridge=f.sin>=.42&&f.arc>=zu&&u<dp,f.bridge&&u++;return i.crossings=c,i}function ox(n){let t=n.length;if(t<6)return n;let e=n[t-1],i=n[0],s=Math.hypot(i[0]-e[0],i[1]-e[1]);if(s<8)return n;let r=(f,h)=>{let d=f,p=0;for(;d+h>=0&&d+h<t&&p<34;)p+=Math.hypot(n[d+h][0]-n[d][0],n[d+h][1]-n[d][1]),d+=h;let x=Math.hypot(n[d][0]-n[f][0],n[d][1]-n[f][1])||1;return[(n[f][0]-n[d][0])/x,(n[f][1]-n[d][1])/x]},a=r(t-1,-1),o=r(0,1),l=Math.min(s*.85,210)/3*1.25,c=n.slice(),u=Math.max(3,Math.round(s/7));for(let f=1;f<u;f++){let h=f/u,d=1-h;c.push([0,1].map(p=>d**3*e[p]+3*d*d*h*(e[p]+a[p]*l)+3*d*h*h*(i[p]+o[p]*l)+h**3*i[p]))}return c}function kS(n,t,e,i){let s=n.length,r=Cl(n);for(let v=0;v<6;v++){let y=r.slice();for(let M=0;M<s;M++)r[M]=(y[yn(M-1,s)]+2*y[M]+y[(M+1)%s])/4}let a=0,o=-1;for(let v=0;v<s;v++){let y=0;for(;y<s&&Math.abs(r[(v+y)%s])<.0045&&t[(v+y)%s]<.3;)y++;y>o&&(o=y,a=v)}let l=yn(a+Math.round(Math.min(Math.max(o*.45,Math.min(30,o*.8)),48)),s),c=!0,u=Math.round(o*Pn),f=l;if(i){l=yn(l+Math.round(i*s),s);for(let v=-30;v<6;v++){let y=yn(l+v,s);(t[y]>.5||Math.abs(r[y])>1/70)&&(c=!1)}c||(l=f)}let h=v=>Array.from({length:s},(y,M)=>v[(M+l)%s]);n=h(n),t=h(t),r=h(r);let d=[],p=[];for(let v=0;v<s;v++){let y=n[yn(v-1,s)],M=n[(v+1)%s],w=Math.hypot(M[0]-y[0],M[1]-y[1]),S=-(M[1]-y[1])/w,_=(M[0]-y[0])/w,b=t[v]>.8?6.5+1.3:6.5+6.5,E=b,T=b;for(let P=0;P<s;P++){if(Al(v,P,s)*Pn<45||Math.abs(t[v]-t[P])>4.5)continue;let L=n[P][0]-n[v][0],N=n[P][1]-n[v][1];if(Math.abs(L)>30||Math.abs(N)>30)continue;let B=Math.hypot(L,N),H=L*S+N*_,nt=Math.max(6.5+.9,B/2-.8);H>0?E=Math.min(E,nt):T=Math.min(T,nt)}p.push(E),d.push(T)}let x=v=>{let y=v.map((M,w)=>{let S=99;for(let _=-5;_<=5;_++)S=Math.min(S,v[yn(w+_,s)]);return S});for(let M=0;M<6;M++)y=y.map((w,S)=>(y[yn(S-1,s)]+2*w+y[(S+1)%s])/4);return y},g=[];for(let v=0;v<s;){let y=Math.abs(r[v])>.007692307692307693?Math.sign(r[v]):0;if(!y){v++;continue}let M=v,w=v;for(;M<s&&Math.sign(r[M])===y&&Math.abs(r[M])>1/130;)Math.abs(r[M])>Math.abs(r[w])&&(w=M),M++;M-v>5&&g.push([w,y]),v=M}let m=v=>v.map(y=>Math.round(y*100)/100);return Hu({x:m(n.map(v=>v[0])),z:m(n.map(v=>v[1])),h:m(t),ll:m(x(d)),lr:m(x(p)),cn:g,straight:u,bridges:e,startOk:c})}var lx=n=>({x:n.x,z:n.z,h:n.h,ll:n.ll,lr:n.lr,cn:n.cn,straight:n.straight,bridges:n.bridges});function Hu(n){let t=n.x.length,e=0;n.n=t,n.tx=new Float32Array(t),n.tz=new Float32Array(t);for(let h=0;h<t;h++){let d=yn(h-1,t),p=(h+1)%t,x=n.x[p]-n.x[d],g=n.z[p]-n.z[d],m=Math.hypot(x,g)||1;n.tx[h]=x/m,n.tz[h]=g/m,e+=Math.hypot(n.x[p]-n.x[h],n.z[p]-n.z[h])}n.len=e,n.ds=e/t;let i=new Float32Array(t),s=h=>n.x[h]-n.tz[h]*i[h],r=h=>n.z[h]+n.tx[h]*i[h],a=6.5-1.7;for(let[h,d]of[[14,60],[8,80],[4,90],[2,60],[1,40]])for(let p=0;p<d;p++)for(let x=0;x<t;x++){let g=yn(x-h,t),m=(x+h)%t,v=(s(g)+s(m))/2-s(x),y=(r(g)+r(m))/2-r(x);i[x]=Math.max(-a,Math.min(a,i[x]+(-v*n.tz[x]+y*n.tx[x])*.7))}for(let h=0;h<6;h++){let d=i.slice();for(let p=0;p<t;p++)i[p]=(d[yn(p-1,t)]+2*d[p]+d[(p+1)%t])/4}n.line=i;let o=Array.from({length:t},(h,d)=>[s(d),r(d)]),l=new Float32Array(t),c=h=>{let d=o[(h+1)%t];return Math.hypot(d[0]-o[h][0],d[1]-o[h][1])},u=Cl(o);for(let h=0;h<4;h++){let d=u.slice();for(let p=0;p<t;p++)u[p]=(d[yn(p-1,t)]+2*d[p]+d[(p+1)%t])/4}for(let h=0;h<t;h++){let d=1/Math.max(1e-5,Math.abs(u[h])),p=1-Sl*.9*d;l[h]=p<=0?Pu:Math.min(Pu,Math.sqrt(bl*.9*d/p))}let f=l.slice();n.brake=new Uint8Array(t);for(let h=0;h<2;h++)for(let d=t-1;d>=0;d--){let p=Math.sqrt(l[(d+1)%t]**2+2*(lp+cp*l[(d+1)%t]**2)*.8*c(d));p<l[d]&&(l[d]=p)}for(let h=0;h<t;h++){let d=l[(h+1)%t];n.brake[h]=l[h]<f[h]-1&&d<l[h]-.15?1:0}if(n.nx=new Uint16Array(t),n.cn.length)for(let h=0;h<t;h++){let d=0,p=1e9;n.cn.forEach(([x],g)=>{let m=(x-h+t)%t;m<p&&(p=m,d=g)}),n.nx[h]=d}n.pit=zS(n),n.v=l,n.corners=n.cn.length,n.trap=Math.round(t*.12);{let h=0;for(let d=Math.round(20/n.ds);d<t;d++)n.brake[(d+1)%t]&&!n.brake[d]&&l[d]>h+.5&&(h=l[d],n.trap=(d-3+t)%t)}return n}function zS(n){let t=n.n,e=(a,o)=>{let l=h=>n.h[yn(h,t)]<.6&&(!o||(a>0?n.lr:n.ll)[yn(h,t)]>6.5+5.8),c=Math.min(140,n.len*.14),u=0,f=0;for(;u*n.ds<c&&l(-u-1);)u++;for(;f*n.ds<100&&l(f+1);)f++;return{side:a,wide:o,from:-u*n.ds,to:f*n.ds}},i=a=>a.to-a.from,s=a=>a.from<-50&&a.to>30&&i(a)>125,r=[e(1,!0),e(-1,!0)].sort((a,o)=>i(o)-i(a))[0];return s(r)||(r={...e(1,!1),wide:!1}),i(r)<110&&(r.from=-80,r.to=60),r.lane=r.wide?6.5+2.1:6.5-1.9,r.box=r.wide?6.5+4.45:6.5-.6,r.gap=Math.min(7.5,(i(r)-85)/9),r}var pp=class{constructor(t){this.url=t+"?s="+Array.from(crypto.getRandomValues(new Uint8Array(16)),i=>i.toString(16).padStart(2,"0")).join(""),this.readyState=0,this.out=[],this.state=null,this.busy=0,this.bufferedAmount=0;let e=this.es=new EventSource(this.url);e.onopen=()=>{this.readyState||(this.readyState=1,this.onopen?.())},e.onmessage=i=>this.onmessage?.({data:i.data}),e.addEventListener("b",i=>{let s=atob(i.data),r=new Uint8Array(s.length);for(let a=0;a<s.length;a++)r[a]=s.charCodeAt(a);this.onmessage?.({data:r.buffer})}),e.onerror=()=>this.close()}send(t){this.readyState===1&&(typeof t=="string"?this.out.push(t):this.state=btoa(String.fromCharCode(...new Uint8Array(t))),this.t||(this.t=setTimeout(()=>this.flush(),typeof t=="string"?8:40)))}async flush(){if(this.t=0,this.busy>2){this.t=setTimeout(()=>this.flush(),30);return}let t=[...this.out,this.state].filter(Boolean).join(`
`);if(this.out=[],this.state=null,!!t){this.busy++;try{(await fetch(this.url,{method:"POST",body:t})).status===410&&this.close()}catch{this.close()}this.busy--}}close(){this.readyState!==3&&(this.readyState=3,clearTimeout(this.t),this.es.close(),setTimeout(()=>this.onclose?.({}),0))}},Gu=class{constructor(t){this.on=t,this.samples=[],this.offset=0,this.rtt=0,this.open=!1,this.stop=!1,this.slow=!1,this.fails=0}connect(t){this.hello=t,this.stop=!1,clearTimeout(this.swapT);let e=this.ws=this.dial(),i=!1;e.onopen=()=>{clearTimeout(s),this.fails=0,i=!0,this.open=!0,this.samples=[],this.send({t:"hello",...this.hello()}),this.sync(),this.on({t:"open"})};let s=setTimeout(()=>{!i&&this.ws===e&&(this.slow=!this.slow,e.onclose=null,e.close(),this.lost(e,!1))},6e3);this.listen(e),e.onclose=()=>{clearTimeout(s),!i&&++this.fails>=2&&(this.fails=0,this.slow=!this.slow),this.lost(e,i)},clearInterval(this.timer),this.timer=setInterval(()=>this.ping(),1e3)}dial(){let t=(document.querySelector("meta[name=chalk-server]")?.content||`${location.protocol==="https:"?"wss":"ws"}://${location.host}`)+"/ws";if(this.slow)return new pp(t.replace(/^ws/,"http"));let e=new WebSocket(t);return e.binaryType="arraybuffer",e}sync(){for(let t=0;t<6;t++)setTimeout(()=>this.ping(),t*90)}lost(t,e){this.ws===t&&(this.open=!1,this.stop||(this.on({t:"down"}),setTimeout(()=>{this.ws===t&&!this.stop&&this.connect(this.hello)},e?150:500)))}listen(t){t.onmessage=e=>{if(this.ws!==t)return;if(typeof e.data!="string")return this.on({t:"snap",v:new DataView(e.data)});let i=JSON.parse(e.data);if(i.t==="pong"){let s=performance.now(),r=s-i.c;this.samples.push({rtt:r,off:i.s-(s-r/2)}),this.samples.length>12&&this.samples.shift();let a=this.samples.reduce((o,l)=>l.rtt<o.rtt?l:o);this.offset=a.off,this.rtt=r;return}i.t==="hi"&&(this.inst=i.inst,i.life&&this.plan(i.life*1e3-35e3)),this.on(i)}}plan(t){clearTimeout(this.swapT),this.swapT=setTimeout(()=>this.swap(),t)}swap(){let t=this.ws;if(this.stop||t?.readyState!==1)return;let e=this.dial(),i=()=>{this.ws===t&&(e.onmessage=e.onclose=null,e.close(),this.plan(4e3))},s=setTimeout(i,6e3);e.onclose=()=>{clearTimeout(s),i()},e.onopen=()=>e.send('{"t":"probe"}'),e.onmessage=r=>{let a;try{a=JSON.parse(r.data)}catch{return}if(a.t==="inst"){if(clearTimeout(s),a.inst!==this.inst||this.ws!==t)return i();t.onclose=null,this.ws=e,this.listen(e),e.onclose=()=>this.lost(e,!0),this.send({t:"hello",swap:!0,...this.hello()})}}}retry(){let t=this.ws;this.ws=null,t.onclose=null,t.close(),this.open=!1,setTimeout(()=>{!this.stop&&!this.ws&&this.connect(this.hello)},400)}ping(){this.ws?.readyState===1&&this.ws.send(`{"t":"ping","c":${performance.now()}}`)}send(t){this.ws?.readyState===1&&this.ws.send(JSON.stringify(t))}raw(t){this.ws?.readyState===1&&this.ws.bufferedAmount<4e3&&this.ws.send(t)}now(){return performance.now()+this.offset}};var Oa=n=>{let t=[],e=n.length;for(let i=0;i<e;i++){let[s,r,a,o]=[-1,0,1,2].map(l=>n[(i+l+e)%e]);for(let l=0;l<1;l+=.1)t.push([0,1].map(c=>Math.round(.5*(2*r[c]+(a[c]-s[c])*l+(2*s[c]-5*r[c]+4*a[c]-o[c])*l*l+(3*r[c]-s[c]-3*a[c]+o[c])*l**3))))}return t},Ba=[{id:"p1",name:"Kite Bay",env:"coast",desc:"Fast sweeps along the sea",pts:Oa([[120,420],[420,430],[720,420],[880,330],[860,180],[700,110],[560,190],[420,230],[280,120],[120,140],[50,280]])},{id:"p2",name:"Shoelace",env:"country",desc:"Crosses over itself on a bridge",pts:Oa([[80,470],[300,400],[520,270],[740,120],[900,110],[950,260],[860,420],[700,430],[520,270],[330,110],[130,90],[40,250]])},{id:"p3",name:"Paperclip",env:"forest",desc:"Long straights, slow hairpins",pts:Oa([[80,500],[500,505],[860,490],[930,400],[830,330],[500,335],[250,320],[200,240],[290,170],[600,180],[840,160],[890,80],[780,20],[400,25],[90,40],[20,240]])},{id:"p4",name:"Bell Street",env:"town",desc:"Tight corners between houses",pts:Oa([[100,480],[420,500],[640,400],[800,480],[940,400],[900,260],[760,210],[840,90],[700,20],[520,90],[470,240],[340,280],[240,160],[100,190],[40,340]])},{id:"p5",name:"Goat Pass",env:"hills",desc:"Mountain switchbacks",pts:Oa([[60,520],[500,530],[900,510],[960,420],[860,350],[640,400],[520,330],[640,240],[860,250],[930,150],[820,60],[600,110],[430,60],[330,160],[380,300],[240,390],[110,300],[40,400]])},{id:"p6",name:"The Dish",env:"country",desc:"Two bends, nowhere to hide",pts:Oa([[220,100],[500,90],[780,100],[930,200],[930,330],[780,430],[500,440],[220,430],[70,330],[70,200]])}];var cx=0,Cr=0,rn={now:()=>(Cr||performance.now())-cx,get paused(){return!!Cr},pause(){Cr||(Cr=performance.now())},resume(){Cr&&(cx+=performance.now()-Cr,Cr=0)}};var Ke=()=>Math.round(rn.now()),mp=(n,t)=>String(n??"").replace(/[\u0000-\u001f<>]/g,"").trim().slice(0,t),gp=n=>({len:Math.round(n.len),corners:n.corners,bridges:n.bridges,straight:n.straight}),HS=Ba.map(n=>({id:n.id,name:n.name,by:"",color:7,pts:n.pts,flip:!1,start:0,env:n.env,desc:n.desc,...gp(Zi(n.pts).track)}));function hx(n,{urls:t,onKick:e,onChange:i,extra:s=[],recs:r={},rules:a={},roster:o=null,watch:l=!1}){let c=new Map,u=[];for(let D of s){let C=Zi(D.pts,D.flip,D.start||0);C.ok&&u.push({by:"",color:7,start:0,...D,...gp(C.track)})}for(let D of HS)u.push({...D});for(let D of u)r[D.id]&&(D.rec=r[D.id]);let f={laps:3,grid:6,pace:"quick",time:"day",wear:"normal",pens:!0,kind:"race",...a},h=1,d=1,p=0,x=null,g="lobby",m=(D,C)=>{D.ws?.open&&D.ws.send(JSON.stringify(C))},v=D=>{let C=JSON.stringify(D);for(let X of c.values())X.ws?.open&&X.ws.send(C)},y=()=>[...c.values()].filter(D=>D.ws);function M(){c.get(p)?.ws||(p=y()[0]?.id||0),i(),v({t:"lobby",phase:g,leader:p,set:f,urls:t(),players:[...c.values()].map(D=>({id:D.id,name:D.name,color:D.color,wins:D.wins,vote:D.vote,on:!!D.ws})),wall:u.map(D=>D.id)})}let w=D=>({t:"track",id:D.id,name:D.name,by:D.by,color:D.color,pts:D.pts,flip:D.flip,start:D.start,env:D.env,desc:D.desc||"",len:D.len,corners:D.corners,bridges:D.bridges,straight:D.straight,rec:D.rec?{name:D.rec.name,ms:D.rec.ms,color:D.rec.color}:null}),S=D=>{let C=new Set([...c.values()].map(X=>X.color));return Number.isInteger(D)&&Ye[D]&&!C.has(D)?D:Ye.findIndex((X,Q)=>!C.has(Q))};function _(D){c.delete(D.id);for(let C of c.values())u.some(X=>X.id===C.vote)||(C.vote=null)}let b=D=>[...c.values()].some(C=>C.token===D),E=()=>[...c.values()].filter(D=>D.ws||x?.cars.some(C=>C.id===D.id)).length>=10;function T(D){let C=[...c.values()].find(X=>X.token===D.token);if(C)C.name=D.name;else{for(let X of[...c.values()])c.size>=10&&!X.ws&&!x?.cars.some(Q=>Q.id===X.id)&&_(X);if(c.size>=10)return!1;for(;c.has(h)||x?.cars.some(X=>X.id===h);)h=h%199+1;C={id:h,token:D.token,name:D.name,color:S(D.color),wins:0,vote:null},h=h%199+1,c.set(C.id,C)}C.ws=D.ws,clearTimeout(C.bye),D.player=C,m(C,{t:"welcome",id:C.id,color:C.color,now:Ke(),room:{code:H.code,name:H.name,main:H.main}});for(let X of u)m(C,w(X));return M(),x&&(C.loaded=!1,m(C,ft()),x.goAt&&m(C,{t:"go",at:x.goAt}),g==="results"&&m(C,x.results)),!0}function P(D,C){let X=[...c.values()].find(Q=>Q.token===D.token);return X?(X.ws=D.ws,clearTimeout(X.bye),D.player=X,m(X,{t:"resumed"}),M(),x&&x.id!==C?(X.loaded=!1,m(X,ft())):!x&&C&&m(X,{t:"tolobby"}),x&&(x.goAt&&m(X,{t:"go",at:x.goAt}),g==="results"&&m(X,x.results)),!0):T(D)}function L(D,C){let X=D.player;if(D.player=null,!X||X.ws!==D.ws)return;X.ws=null;let Q=x?.cars.find(ct=>ct.id===X.id);Q&&(Q.auto=!0),C?_(X):X.bye=setTimeout(()=>{!X.ws&&!x?.cars.some(ct=>ct.id===X.id)&&(_(X),M())},15e3),y().length||(x=null,g="lobby",N=Ke()),M(),Ct()}let N=Ke(),B=0,H={...n,enter:T,resume:P,leave:L,tick:ee,holds:b,full:E,message:(D,C)=>D.player&&nt(D.player,C),state:(D,C)=>D.player&&Vt(D.player,C),rename:D=>{D.player&&(D.player.name=D.name,M())},invite:()=>{f.grid=0},get count(){return y().length},get phase(){return g},get idle(){return y().length?0:Ke()-N},close(){for(let D of c.values())clearTimeout(D.bye)}};function nt(D,C){let X=D.id===p;switch(C.t){case"me":return C.name&&(D.name=mp(C.name,12)||D.name),g==="lobby"&&Number.isInteger(C.color)&&C.color!==D.color&&(D.color=S(C.color)===C.color?C.color:D.color),M();case"vote":return u.some(Q=>Q.id===C.id)&&(D.vote=D.vote===C.id?null:C.id),M();case"draw":{if(!Array.isArray(C.pts)||C.pts.length>400||Ke()-(D.lastDraw||-9e9)<700)return;D.lastDraw=Ke();let Q=C.pts.filter(kt=>Array.isArray(kt)&&Number.isFinite(kt[0])&&Number.isFinite(kt[1])).map(kt=>[Math.round(Math.max(-5e3,Math.min(5e3,kt[0]))),Math.round(Math.max(-5e3,Math.min(5e3,kt[1])))]),ct=Number.isFinite(C.start)?Math.max(-1,Math.min(1,C.start)):0,ht=Zi(Q,!!C.flip,ct);if(!ht.ok)return m(D,{t:"toast",msg:ht.msg});let ie={id:"t"+d++,name:mp(C.name,18)||D.name+"'s loop",by:D.name,color:D.color,pts:Q,flip:!!C.flip,start:ct,env:yl.includes(C.env)?C.env:"country",...gp(ht.track)};C.rec&&Number.isFinite(C.rec.ms)&&C.rec.ms>8e3&&C.rec.ms<9e5&&(ie.rec={name:mp(C.rec.name,12)||"A friend",ms:Math.round(C.rec.ms),color:7});let Jt=u.filter(kt=>!kt.id.startsWith("p"));if(Jt.length>=16){let kt=u.indexOf(Jt[0]);u.splice(kt,1);for(let U of c.values())U.vote===Jt[0].id&&(U.vote=null)}return u.unshift(ie),D.vote=ie.id,v(w(ie)),M()}case"set":return X?(Eu.includes(C.laps)&&(f.laps=C.laps),Tu.includes(C.grid)&&(f.grid=C.grid),Object.hasOwn(rp,C.wear)&&(f.wear=C.wear),typeof C.pens=="boolean"&&(f.pens=C.pens),(C.kind==="race"||C.kind==="practice")&&(f.kind=C.kind),Object.hasOwn(sp,C.pace)&&(f.pace=C.pace),$g.includes(C.time)&&(f.time=C.time),M()):void 0;case"start":X&&g!=="race"&&rt(C.again?x?.wallId:null);return;case"restart":X&&x&&y().length===1&&rt(x.wallId);return;case"lobby":if(X&&x){x=null,g="lobby";for(let Q of[...c.values()])Q.ws||_(Q);v({t:"tolobby"}),M()}return;case"loaded":return D.loaded=!0,Ct();case"tyre":if(ln[C.ty]){D.ty=C.ty;let Q=x?.cars.find(ct=>ct.id===D.id);Q&&!(x.goAt&&Ke()>x.goAt)&&ds(Q,C.ty)}return;case"pitin":case"pitout":{let Q=x?.cars.find(ct=>ct.id===D.id);return!Q||Q.auto||!ln[C.ty]||Ke()-(Q.pitAt||-9e9)<1e3?void 0:(C.t==="pitout"&&(Q.pitAt=Ke()),Pt(Q,C.t==="pitout",C.ty))}case"ghost":{let Q=u.find(ct=>ct.id===C.id);if(!Q?.rec||Q.rec.pid!==D.id||Q.rec.ms!==C.ms||!Array.isArray(C.d)||C.d.length>7200||C.d.length%3||!C.d.every(Number.isFinite))return;Q.rec.ghost=C.d;return}case"touch":{let Q=x?.cars.find(ht=>ht.id===D.id),ct=x?.cars.find(ht=>ht.id===C.id);return!x?.pens||g!=="race"||!Q||!ct||Q===ct||Q.auto||![C.v,C.f,C.along].every(Number.isFinite)||Math.hypot(Q.x-ct.x,Q.z-ct.z)>25||Q.pit||ct.pit||(Q.flags|ct.flags)&ii?void 0:W(Q,ct,C,Ke())}case"back":{let Q=x?.cars.find(ct=>ct.id===D.id);Q&&Q.auto&&!Q.done&&(Q.auto=!1,Q.at=Ke(),m(D,{t:"control",x:Q.x,z:Q.z,yaw:Q.yaw,vx:Q.vx,vz:Q.vz,i:Q.i,prog:Q.prog,pi:Q.pi,ty:Q.ty,w:Q.w,ers:Q.ers,pen:Q.pen}));return}case"kick":if(X&&C.id!==D.id){let Q=c.get(C.id);Q&&g==="lobby"&&(Q.ws?e(Q.token):_(Q),M())}return}}let Y=[{name:"Okafor",how:"Sits close and looks for a gap at every corner.",hunt:1,aggr:.7,push:.4},{name:"Lindqvist",how:"Hard to pass. Covers the inside.",guard:1,def:.85,push:.6},{name:"Moreau",how:"The same lap, every lap.",flat:1,slip:.004},{name:"Tanaka",how:"Quick, and sometimes too quick.",wild:1,aggr:.6,slip:.07},{name:"Haddad",how:"Gets faster when the end is in sight.",late:1,aggr:.5},{name:"Pires",how:"Best starts on the grid.",jump:1,def:.5},{name:"Novak",how:"Races clean and leaves you room.",clean:1,aggr:.3,push:0},{name:"Baines",how:"Slow to start, then relentless.",late:1,hunt:1,aggr:.6,push:.5},{name:"Iyer",how:"Brakes later than is sensible.",wild:1,hunt:1,aggr:.85,push:.7,slip:.055},{name:"Duval",how:"Never puts a wheel wrong.",flat:1,clean:1,aggr:.3,push:.1,slip:.003}];function lt(D){let C=u.find(ht=>ht.id===D);if(C)return C;let X=new Map;for(let ht of y())ht.vote&&X.set(ht.vote,(X.get(ht.vote)||0)+1);let Q=Math.max(0,...X.values()),ct=Q?u.filter(ht=>X.get(ht.id)===Q):u;return ct[Math.floor(Math.random()*ct.length)]}function rt(D){let C=lt(D),X=Zi(C.pts,C.flip,C.start).track,Q=l?[]:y(),ct=[];for(let j of[...c.values()])j.ws||_(j);let ht=[...Q].sort((j,wt)=>j.wins-wt.wins||Math.random()-.5),ie=Math.max(0,Math.min(10,f.grid)-Q.length),Jt=new Set(Q.map(j=>j.color)),kt=Ye.map((j,wt)=>wt).filter(j=>!Jt.has(j)),U=o?o.map(j=>Y.find(wt=>wt.name===j)).filter(Boolean):[...Y].sort(()=>Math.random()-.5);for(let j=0;j<ie;j++){let wt=Hs(200+j),At=U[j];wt.how=At.how,wt.bot={...At,base:sp[f.pace]*(1-j*.007),pace:.8,lane:At.guard?1.1:(j%5-2)*.5,react:At.jump?0:120+Math.random()*380,stopAt:.74+Math.random()*.12,form:0},f.pace==="easy"&&(wt.bot.aggr=(At.aggr??.4)*.45,wt.bot.push=(At.push??.3)*.4),wt.name=At.name,wt.color=kt[j],ct.push(wt)}for(let j of ht){let wt=Hs(j.id);wt.name=j.name,wt.color=j.color,wt.bot={base:.9,pace:.9,lane:0,react:0,tame:1},wt.human=!0,ct.push(wt)}let R=f.laps*X.len,K=rp[f.wear],St=f.kind==="practice";ct.forEach((j,wt)=>{wl(X,j,wt),j.wet=f.time==="rain",ds(j,j.human?c.get(j.id)?.ty??1:It(R,K),K),j.pen=0,j.pits=0,j.cuts=0,j.used=[j.ty],j.noted=0,j.slot=wt,j.auto=!j.human,j.stamp=j.at=0,j.best=0,j.last=0,j.lap=0,j.done=0,j.stuck=0,j.sb=j.sAt=0,j.pbs=[0,0,0],j.laps=[],j.hist=[],j.top=0,j.cut=!1});for(let j of Q)j.loaded=!1;x={id:++B,wallId:C.id,w:C,track:X,packed:lx(X),cars:ct,laps:St?999:f.laps,practice:St,pens:f.pens&&!St,wm:K,inc:[],pairs:new Map,time:f.time,goAt:0,made:Ke(),endAt:0,ord:[],sbest:[0,0,0],fl:null},g="race",M(),v(ft())}let ft=()=>({t:"race",id:x.id,track:x.packed,name:x.w.name,by:x.w.by,color:x.w.color,wall:x.wallId,env:x.w.env,desc:x.w.desc||"",rec:x.w.rec?{name:x.w.rec.name,ms:x.w.rec.ms,ghost:x.w.rec.ghost||null}:null,laps:x.laps,practice:x.practice,pens:x.pens,wm:x.wm,time:x.time,cars:x.cars.map(D=>({id:D.id,name:D.name,color:D.color,bot:!D.human,slot:D.slot,how:D.how,ty:D.ty}))});function Ct(){if(!(!x||x.goAt||g!=="race"||y().filter(C=>x.cars.some(X=>X.id===C.id)&&!C.loaded).length&&Ke()-x.made<15e3)){x.goAt=Ke()+(l?400:x.practice?5200:8200);for(let C of x.cars)C.at=x.goAt;v({t:"go",at:x.goAt})}}function Vt(D,C){if(!x||g!=="race"||C.byteLength<31)return;let X=new DataView(C.buffer,C.byteOffset,C.byteLength);if(X.getUint8(0)!==1)return;let Q=x.cars.find(kt=>kt.id===D.id);if(!Q||Q.auto||Q.done)return;let ct=X.getUint32(1,!0),ht=[5,9,13,17,21,25].map(kt=>X.getFloat32(kt,!0));if(!ht.every(Number.isFinite))return;if(!x.goAt||Ke()<x.goAt-50){Q.at=Ke();return}let ie=Q.prog,Jt=Q.stamp||x.goAt;[Q.x,Q.z,Q.yaw,Q.vx,Q.vz,Q.r]=ht,Q.steer=X.getInt8(29)/100,Q.flags=X.getUint8(30)&127,Q.stamp=Math.min(ct,Ke()+5),Q.at=Ke(),Q.speed=Q.vx*Math.sin(Q.yaw)+Q.vz*Math.cos(Q.yaw),$i(x.track,Q),Q.dist>40&&$i(x.track,Q,!0),ae(Q,ie,Jt,Q.stamp)}function ae(D,C,X,Q){let ct=Lu(x.track,D),ht=x.track.len,ie=ht/3;if(D.done)return;if(D.speed>D.top&&(D.top=D.speed),!D.cut&&Math.abs(D.d)>Zg&&D.speed>12&&D.prog>0&&!(D.flags&ii)&&D.pit<2){D.cut=!0;let At=c.get(D.id);At&&!D.auto&&m(At,{t:"cut"}),Z(D)}for(let At=Math.floor(C/ie)+1;At<=Math.floor(D.prog/ie);At++)if(At>=1&&At>D.sb){let xt=X+(Q-X)*Math.min(1,Math.max(0,(At*ie-C)/(D.prog-C||1)))-x.goAt,gt=Math.round(xt-D.sAt),Nt=(At-1)%3;D.sAt=xt,D.sb=At;let Zt=!x.sbest[Nt]||gt<x.sbest[Nt],k=!D.pbs[Nt]||gt<D.pbs[Nt];Zt&&(x.sbest[Nt]=gt),k&&(D.pbs[Nt]=gt),v({t:"sec",id:D.id,k:Nt,ms:gt,c:Zt?2:k?1:0})}if(!ct)return;let Jt=Math.floor(D.prog/ht)*ht;if(Jt/ht<=D.lap)return;let kt=X+(Q-X)*Math.min(1,Math.max(0,(Jt-C)/(D.prog-C||1)))-x.goAt,U=kt-D.last;D.lap++,D.last=kt;let R=!D.cut,K=Math.round(U);D.cut=!1,D.laps.push(R?K:-K),R&&(!D.best||U<D.best)&&(D.best=U);let St=R&&(!x.fl||K<x.fl.ms);St&&(x.fl={id:D.id,ms:K}),D.hist.push(jt().indexOf(D)+1);let j=x.w,wt=c.get(D.id);if(R&&wt&&!D.auto&&(!j.rec||K<j.rec.ms)&&(j.rec={name:D.name,ms:K,color:D.color,pid:D.id},m(wt,{t:"record",id:j.id,ms:K}),v(w(j))),v({t:"lap",id:D.id,lap:D.lap,ms:K,ok:R,fl:St,total:Math.round(kt)}),D.lap>=x.laps&&!D.done){D.done=Math.round(kt),D.auto=!0,D.bot.pace=.72,D.bot.done=1;let At=Ke()+(D.human?45e3:7e4);(!x.endAt||D.human&&!x.humanIn&&At<x.endAt)&&(x.endAt=At,v({t:"closing",at:At})),D.human&&(x.humanIn=!0)}}let ut=D=>D.done+D.pen*1e3;function V(D,C,X){!x.pens||D.done&&x.fin||(D.pen+=C,v({t:"pen",id:D.id,sec:C,why:X,pen:D.pen}))}function Z(D){x.pens&&(D.cuts++,D.cuts===3?v({t:"warn",id:D.id}):D.cuts>3&&V(D,5,"track limits"))}function W(D,C,X,Q){if(X.v<5.5)return;let ct=Math.min(D.id,C.id)*1e3+Math.max(D.id,C.id);if(Q-(x.pairs.get(ct)||-9e9)<5e3||(x.pairs.set(ct,Q),v({t:"hit",a:D.id,b:C.id,v:Math.round(X.v)}),Math.abs(X.f)<1.6||X.along<4||Q-x.goAt<7e3))return;let ht=X.f>0?D:C,ie=X.f>0?C:D;x.inc.push({at:Q+2e3,front:ht,rear:ie,v:X.along,u:ht.speed,off:ht.flags&Wn})}function q(D){if(!x.pens)return;let C=x.cars;for(let X=0;X<C.length;X++)for(let Q=X+1;Q<C.length;Q++){let ct=Ou(C[X],C[Q]);ct&&W(C[X],C[Q],ct,D)}for(;x.inc.length&&x.inc[0].at<D;){let X=x.inc.shift(),Q=X.front;Q.done||X.rear.done||X.off||D-(X.rear.judged||-9e9)<12e3||(Q.flags&Wn&&Q.prog<X.rear.prog+40||Q.speed<X.u*.5&&Q.speed<at(Q)*.5||X.v>9&&Q.prog<X.rear.prog)&&(X.rear.judged=D,V(X.rear,X.v>15?10:5,"causing a collision"))}}let at=D=>x.track.v[D.i];function It(D,C){let X=Math.random();if(!C)return X<.5?0:1;let Q=ct=>ln[ct].life/C;return D<Q(0)*.95?X<.75?0:1:D<Q(1)?X<.35?0:X<.9?1:2:X<.4?0:X<.8?1:2}function Tt(D){let C=x.wm,X=x.laps*x.track.len-D.prog;if(!C||D.done||D.box||D.pit||x.practice)return;let Q=D.w+X/(ln[D.ty].life/C);D.w>D.bot.stopAt&&Q>1.12&&X>x.track.len*1.1&&(D.box=!0,D.next=X<ln[0].life/C*.9?0:X<ln[1].life/C?1:2)}function Pt(D,C,X){if(!C)return v({t:"pitin",id:D.id});D.pits++;let Q=D.pen;D.pen=0,D.human&&!D.auto&&(D.ty=X,D.w=0),D.used.push(D.ty),v({t:"pitout",id:D.id,ty:D.ty,served:Q})}function jt(){return[...x.cars].sort((C,X)=>x.practice?(C.best||9e9)-(X.best||9e9)||C.slot-X.slot:C.done&&X.done?ut(C)-ut(X):C.done?-1:X.done?1:X.prog-C.prog||C.slot-X.slot)}function dt(){if(!x.practice&&x.cars.some(X=>X.done)){for(let X of x.cars)if(!X.done){let Q=Ke()-x.goAt;X.done=Math.round(Q+Math.max(.1,x.laps*x.track.len-X.prog)/Math.max(15,X.prog/Q*1e3)*1e3),X.proj=!0}}let D=jt();g="results";let C=D.find(X=>X.done&&X.human&&!X.proj)&&D[0].human?c.get(D[0].id):null;C&&C.wins++,x.results={t:"results",name:x.w.name,rows:D.map((X,Q)=>({id:X.id,name:X.name,color:X.color,bot:!X.human,pos:Q+1,total:X.done&&ut(X),proj:X.proj,pen:X.pen,pits:X.pits,used:X.used,best:Math.round(X.best),lap:X.lap,laps:X.laps,hist:X.hist,top:Math.round(X.top*3.6),slot:X.slot+1}))},v(x.results),M()}let pt=rn.now(),bt=0,Ut=0,Dt=new Uint8Array(276),$t=new DataView(Dt.buffer);function ee(){let D=rn.now();for(D-pt>250&&(pt=D-250);D-pt>=fi*1e3;)pt+=fi*1e3,x&&g!=="lobby"&&x.goAt&&pt>=x.goAt&&be(pt);if(x&&g!=="lobby"&&D-bt>=1e3/wu-2&&(bt=D,xe()),x&&g==="race"&&D-Ut>250){Ut=D,Ct();let C=jt(),X=x.track.len,Q=C.map(ie=>[ie.id,ie.lap,Math.round(ie.prog),ie.done,ie.pen,ie.ty,ie.pits,Math.round(ie.best||0)]);v({t:"ord",o:Q});let ct=x.cars.filter(ie=>ie.human),ht=()=>x.cars;x.goAt&&!(x.practice&&ct.some(ie=>c.get(ie.id)?.ws))&&((ct.length?ct:ht()).every(ie=>ie.done||ie.human&&!c.get(ie.id)?.ws)||x.endAt&&Ke()>x.endAt)&&(x.fin?Ke()>x.fin&&dt():x.fin=Ke()+2500)}}function be(D){let{track:C,cars:X}=x,Q=X.map(ct=>{if(ct.auto)return ct;let ht=ct.ghost||(ct.ghost=Hs(ct.id)),ie=Math.min(.15,Math.max(0,(D-ct.stamp)/1e3));return ct.stamp?(Object.assign(ht,{x:ct.x+ct.vx*ie,z:ct.z+ct.vz*ie,vx:ct.vx,vz:ct.vz,yaw:ct.yaw+ct.r*ie,y:ct.y,d:ct.d,speed:ct.speed,auto:!1,of:ct}),ht):ct});for(let ct of X){if(!ct.auto)if(Ke()-ct.at>1500)ct.auto=!0;else continue;let ht=ct.bot,ie=D-x.goAt,Jt=ct.prog/(x.laps*C.len),kt=ct.prog;ct.done||(ht.pace=ht.base*(1+(ht.late?-.02+.05*Math.max(0,Jt):0)+(ht.wild?.025*Math.sin(ie/5200+ct.slot*2)+.012:0)+(ht.flat?.006:0)+(ht.form||0))),!ct.human&&ct.lap!==ht.lapSeen&&(ht.lapSeen=ct.lap,ht.form=ht.flat?0:Math.max(-.012,Math.min(.012,(ht.form||0)+(Math.random()-.5)*.014))),ct.human||Tt(ct);let U=ct.pit,R=Uu(C,ct,fi)||tx(C,ct,ht,Q);ct.pit===2&&U<2&&Pt(ct,!1),ct.served&&(ct.served=!1,Pt(ct,!0,ct.ty)),ie<ht.react?R.throttle=0:ht.jump&&ie<3500&&(R.throttle=1),Nu(C,ct,R,fi,Bu(ct,Q)*(ht.hunt?1.25:1));for(let K of Q)K!==ct&&Fu(ct,K,K.auto?.5:1);ct.stuck=Math.abs(ct.speed)<2&&ct.pit<2?ct.stuck+fi:0,ct.stuck>2.5&&(Du(C,ct),ct.stuck=0),ct.stamp=Math.round(D),ae(ct,kt,D-fi*1e3,D)}q(D)}function xe(){$t.setUint8(0,2),$t.setUint32(1,Ke(),!0),$t.setUint8(5,x.cars.length);let D=6;for(let X of x.cars)$t.setUint8(D,X.id),$t.setUint32(D+1,X.stamp||0,!0),$t.setFloat32(D+5,X.x,!0),$t.setFloat32(D+9,X.z,!0),$t.setFloat32(D+13,X.yaw,!0),$t.setInt16(D+17,Math.round(X.vx*100),!0),$t.setInt16(D+19,Math.round(X.vz*100),!0),$t.setInt16(D+21,Math.round(Math.max(-9,Math.min(9,X.r))*3e3),!0),$t.setInt8(D+23,Math.round(X.steer*100)),$t.setUint8(D+24,X.flags&127|(X.auto?Cu:0)),$t.setUint16(D+25,X.i,!0),D+=27;let C=Dt.slice(0,D);for(let X of c.values())X.ws?.open&&!(X.ws.queued>2e4)&&X.ws.send(C)}return H}var Il=class{constructor(t){this.on=t,this.rtt=0,this.open=!1,this.run=0}begin(t,e={}){this.end();let i=++this.run;this.open=!0,rn.resume(),this.room=hx({code:"SOLO",name:"",group:"",main:!1},{urls:()=>[],onKick(){},onChange(){},...e});let s=r=>queueMicrotask(()=>{i===this.run&&this.on(typeof r=="string"?JSON.parse(r):{t:"snap",v:new DataView(r.buffer,r.byteOffset,r.byteLength)})});this.seat={token:"me",name:t.name,color:t.color,player:null,ws:{open:!0,queued:0,send:s}},this.room.enter(this.seat),this.timer=setInterval(()=>{rn.paused||this.room.tick()},4)}end(){this.run++,clearInterval(this.timer),this.room?.close(),this.room=null,this.open=!1,rn.resume()}send(t){this.room?.message(this.seat,t)}raw(t){this.room?.state(this.seat,new Uint8Array(t))}now(){return rn.now()}};var Ku={};Rm(Ku,{awake:()=>Xu,beep:()=>gs,camera:()=>wp,decode:()=>qu,engines:()=>Yu,gear:()=>Dl,music:()=>xs,muted:()=>Wa,play:()=>Xn,probe:()=>qS,quiet:()=>Xa,raw:()=>bp,scratch:()=>Fl,setMusic:()=>Ju,setMuted:()=>Wu,sleep:()=>qa,tap:()=>Tp,thud:()=>Zu,tune:()=>Ep,unlock:()=>ms,voice:()=>Sp,world:()=>$u});var ce=null,qs,Mp,Pl,Ir,Vu=0,di=null,Ws=null,vp=[],Ll={},Wa=!1;function ms(){if(ce){ce.state!=="running"&&ce.resume().catch(()=>{});return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;ce=new n;let t=(l,c)=>{let u=ce.createGain();return u.gain.value=l,u.connect(c),u},e=(l,c,u,f)=>{let h=ce.createBiquadFilter();return h.type=l,h.frequency.value=c,h.Q.value=u,h.connect(f),h},i=ce.createDynamicsCompressor();i.threshold.value=-9,i.ratio.value=8,i.attack.value=.004,i.release.value=.16,i.connect(ce.destination),qs=t(Wa?0:.8,i),Pl=t(1,qs);let s=e("peaking",2600,1,i);s.gain.value=4,Mp=t(Wa?0:1,e("highpass",130,.7,s));let r=ce.createBuffer(1,ce.sampleRate,ce.sampleRate),a=r.getChannelData(0);for(let l=0;l<a.length;l++)a[l]=Math.random()*2-1;let o=ce.createBufferSource();o.buffer=r,o.loop=!0,o.start(),ka={g:t(0,qs)},ka.f=e("bandpass",3400,.9,ka.g),o.connect(ka.f),ce.resume?.().catch(()=>{}),WS(),GS(t,e)}var ka;async function GS(n,t){try{let[c,u]=await Promise.all([fetch("sounds.json").then(f=>f.json()),fetch("sounds.mp3").then(f=>f.arrayBuffer())]);Ws=await qu(u),di=c}catch{return}let e=ce.createConvolver(),i=di.room,s=Math.round(i[1]*Ws.sampleRate),r=ce.createBuffer(2,s,Ws.sampleRate),a=Ws.getChannelData(0),o=Math.round(i[0]*Ws.sampleRate);for(let c of[0,1]){let u=r.getChannelData(c),f=c?Math.round(.007*Ws.sampleRate):0;for(let h=0;h<s;h++)u[h]=a[o+h+f]||0}e.buffer=r,e.connect(qs),Ir=n(.1,e);let l=(c,u)=>{let f=ce.createBufferSource(),h=n(0,u);return f.buffer=Ws,f.loop=!0,f.loopStart=di[c][0],f.loopEnd=di[c][0]+di[c][1],f.connect(h),f.start(0,di[c][0]+Math.random()*di[c][1]),{s:f,g:h,f:di[c][2]||0,v:-1}};for(let c=0;c<3;c++){let u=ce.createStereoPanner?ce.createStereoPanner():null,f=n(0,u||Pl);u?(u.connect(Pl),u.connect(Ir)):f.connect(Ir);let h=t("lowpass",9e3,.5,f),d=t("peaking",380,.8,h);vp.push({bus:f,lp:h,body:d,pan:u,on:(c?[1,3,5]:[0,1,2,3,4,5]).map(p=>l("on"+p,d)),off:(c?[1]:[0,1,2]).map(p=>l("off"+p,d)),rev:160,load:0,gear:1,cut:0})}for(let c of["squeal","kerb","dirt","wind","rain","spray","crowd"])Ll[c]=l(c,Pl);Ll.squeal.g.connect(Ir)}function Wu(n){Wa=n,ce&&(_p(),Mp.gain.setTargetAtTime(n?0:1,ce.currentTime,.03))}var _p=()=>qs.gain.setTargetAtTime(Wa?0:Vu?.4:.8,ce.currentTime,Vu?.06:.35),Xu=()=>ce?.state==="running"&&!Wa;function bp(n,t){let e=ce.createBuffer(1,n.length,t);return e.copyToChannel(n,0),e}var qu=n=>new Promise((t,e)=>ce.decodeAudioData(n,t,e));function Sp(n,t,e){let i=ce.createBufferSource();i.buffer=n,i.playbackRate.value=t,i.connect(Mp),Vu++,_p();let s=!1,r=a=>{s||(s=!0,Vu--,_p(),a&&e())};return i.onended=()=>r(!0),i.start(),()=>{r(!1);try{i.stop()}catch{}}}function Xn(n,t=1,e=1,i=0){if(!di?.[n])return;let s=ce.createBufferSource(),r=ce.createGain();s.buffer=Ws,s.playbackRate.value=e,r.gain.value=t,s.connect(r);let a=r;i&&ce.createStereoPanner&&(a=ce.createStereoPanner(),a.pan.value=i,r.connect(a)),a.connect(Pl),Ir&&a.connect(Ir),s.start(0,di[n][0],di[n][1])}function Dl(n){n=Math.max(0,n);let t=Math.min(7,Math.floor(n/11)),e=t*11;return{n:t+1,rpm:t>=7?.55+Math.min(.45,(n-77)/14):(t?.5:.15)+(t?.5:.85)*(n-e)/11}}var dx=(n,t,e,i)=>{(Math.abs(t-n.v)>.004||t===0&&n.v)&&(n.v=t,n.g.gain.setTargetAtTime(t,e,i))};function ux(n,t,e,i,s){let r=0;for(;r<n.length-2&&n[r+1].f<t;)r++;let a=n[r],o=n[r+1],l=o?Math.max(0,Math.min(1,(t-a.f)/(o.f-a.f))):0;n.forEach((c,u)=>{let f=u===r?Math.cos(l*1.5708):o&&u===r+1?Math.sin(l*1.5708):0;f>.003&&c.s.playbackRate.setTargetAtTime(t/c.f*i,s,.012),dx(c,f*e,s,.02)})}var yp={chase:{lp:8500,body:2,room:.1,wind:.5,me:1},close:{lp:10500,body:3,room:.08,wind:.6,me:1.1},halo:{lp:4200,body:8,room:.03,wind:1,me:1.05},tv:{lp:13e3,body:0,room:.32,wind:.12,me:1.15}},za=yp.chase;function wp(n){let t=yp[n]||yp.chase;t===za||!ce||(za=t,Ir?.gain.setTargetAtTime(t.room,ce.currentTime,.08))}function Yu(n,t=.016){if(!vp.length)return;let e=ce.currentTime;vp.forEach((i,s)=>{let r=n[s];if(!r){i.live&&(i.bus.gain.setTargetAtTime(0,e,.08),i.live=!1);return}let a=r.rpm??Dl(r.u).rpm,o=r.gear??Dl(r.u).n,l=i.id!==r.id||!i.live;i.id=r.id,i.live=!0;let c=105+680*a;if(l&&(i.rev=c,i.gear=o),o!==i.gear){let h=o>i.gear;i.gear=o,r.u>6&&r.vol>.15&&(h&&r.gas?(i.cut=.055,Xn("up",.5*r.vol,.95+Math.random()*.1,r.pan)):h||(i.blip=.09,Xn("down",.38*r.vol,.95+Math.random()*.1,r.pan),Math.random()<.7&&Xn("pop"+(Math.random()*3|0),.5*r.vol,.9+Math.random()*.25,r.pan)))}i.cut=Math.max(0,i.cut-t),i.blip=Math.max(0,(i.blip||0)-t),i.rev+=(c*(i.blip?1.06:1)-i.rev)*Math.min(1,t*(c<i.rev?30:38)),i.load+=((i.blip||r.gas?1:0)-i.load)*Math.min(1,t*(r.gas?22:14));let u=r.gas&&a>.985&&r.me?.75+.25*Math.sign(Math.sin(e*95)):1,f=i.load*(i.cut?.12:1)*u;ux(i.on,i.rev,f,r.dop||1,e),ux(i.off,i.rev,(1-i.load)*.95,r.dop||1,e),i.bus.gain.setTargetAtTime(r.vol*(r.me?za.me:.9)*.95,e,.04),i.lp.frequency.setTargetAtTime(Math.max(700,(r.me?za.lp:11e3)/(1+(r.dist||0)/55)),e,.06),i.body.gain.setTargetAtTime(r.me?za.body:0,e,.1),i.pan?.pan.setTargetAtTime(r.pan||0,e,.05)})}function $u({slide:n=0,kerb:t=0,dirt:e=0,u:i=0,rain:s=0,spray:r=0,crowd:a=0}){if(!Ll.wind)return;let o=ce.currentTime,l=(u,f,h)=>{h&&Ll[u].s.playbackRate.setTargetAtTime(h,o,.06),dx(Ll[u],f,o,.06)},c=Math.min(1,i/85);l("squeal",n*.55*(s?.35:1),.86+c*.22),l("kerb",t*.9*Math.min(1,i/20),Math.max(.4,i/38)),l("dirt",e*.8*Math.min(1,i/14),.7+c*.5),l("wind",c*c*.62*za.wind,.75+c*.7),l("rain",s*.42),l("spray",r*.5*c,.8+c*.3),l("crowd",a*.55)}function Xa(){ce&&(Yu([]),$u({}))}function gs(n=440,t=.16,e=.3,i="sine"){if(!ce)return;let s=ce.createOscillator(),r=ce.createGain(),a=ce.currentTime;s.type=i,s.frequency.value=n,r.gain.setValueAtTime(0,a),r.gain.linearRampToValueAtTime(e*.7,a+.006),r.gain.exponentialRampToValueAtTime(.001,a+t),s.connect(r),r.connect(qs),s.start(),s.stop(a+t)}var fx=0;function Zu(n){!ce||ce.currentTime-fx<.12||(fx=ce.currentTime,Xn("crunch",Math.min(1,.15+n*.06),.85+Math.random()*.3))}function Ep(){Xn("good",.8)}function qa(n){ce&&(n?ce.suspend():ce.resume())?.catch?.(()=>{})}function Fl(n){ce&&(ka.g.gain.setTargetAtTime(Math.min(.2,n*.013),ce.currentTime,.02),ka.f.frequency.setTargetAtTime(2600+Math.min(2200,n*60),ce.currentTime,.04))}function Tp(){Xn("tick",.55)}var VS=7680/148,xp=.5,Nl=null,Ul=[],Xs,Ha,Ga,Va="off",px=!0;async function WS(){Xs=ce.createGain(),Ha=ce.createGain(),Ga=ce.createGain(),Ha.gain.value=Ga.gain.value=0,Xs.gain.value=px?1:0,Ha.connect(Xs),Ga.connect(Xs),Xs.connect(qs);try{Nl=await Promise.all(["theme-calm.mp3","theme-drive.mp3"].map(async t=>{let e=await(await fetch(t)).arrayBuffer();return new Promise((i,s)=>ce.decodeAudioData(e,i,s))}))}catch{return}let n=Va;Va="off",xs(n)}function XS(){for(let t of Ul)try{t.stop()}catch{}let n=ce.currentTime+.03;Ul=Nl.map((t,e)=>{let i=ce.createBufferSource();return i.buffer=t,i.loop=!0,i.loopStart=xp,i.loopEnd=xp+VS,i.connect(e?Ga:Ha),i.start(n,xp),i})}function xs(n){if(n===Va)return;let t=Va;if(Va=n,!ce||!Nl)return;let e=ce.currentTime,i=(o,l,c)=>{o.gain.cancelScheduledValues(e),o.gain.setTargetAtTime(l,e,c)};(n==="menu"&&t!=="race"&&t!=="last"&&t!=="results"||n==="race"&&t!=="last"||!Ul.length)&&XS();let[s,r,a]={off:[0,0,.2],menu:[.4,0,.5],grid:[0,0,.5],race:[.07,.1,.02],last:[.12,.18,.1],results:[.38,.16,.6]}[n];i(Ha,s,a),i(Ga,r,a);for(let o of Ul)o.playbackRate.setTargetAtTime(n==="last"?1.075:1,e,.25)}function Ju(n){px=n,ce&&Xs&&Xs.gain.setTargetAtTime(n?1:0,ce.currentTime,.08)}var qS=()=>({ready:!!Nl,mode:Va,state:ce?.state,calm:Ha?.gain.value,drive:Ga?.gain.value,rate:Ul[0]?.playbackRate.value,out:qs,sounds:!!di,length:Nl?.[0].duration,bus:Xs,A:ce});var Ap={};function Cp(n,t){if(!Ap[t]){let e=document.createElement("canvas");e.width=e.height=96;let i=e.getContext("2d"),s=i.createImageData(96,96),r=parseInt(t.slice(1),16);for(let a=0;a<s.data.length;a+=4)s.data[a]=r>>16,s.data[a+1]=r>>8&255,s.data[a+2]=r&255,s.data[a+3]=Math.random()<.16?70:190+Math.random()*65;i.putImageData(s,0,0),Ap[t]=e}return n.createPattern(Ap[t],"repeat")}var Ol=(n,t,e)=>{n.beginPath(),t.forEach((i,s)=>s?n.lineTo(i[0],i[1]):n.moveTo(i[0],i[1])),e&&n.closePath()};function $a(){let n="http://www.w3.org/2000/svg",t=document.createElementNS(n,"svg"),e=document.createElementNS(n,"use");return e.setAttribute("href","#car"),t.setAttribute("class","car"),t.setAttribute("viewBox","0 0 86 40"),t.setAttribute("aria-hidden","true"),t.append(e),t}var Ya=new Map;function Qu(n){if(!Ya.has(n.id)){let t=Zi(n.pts,n.flip,n.start||0);Ya.set(n.id,t.ok?t.track:null),Ya.size>60&&Ya.delete(Ya.keys().next().value)}return Ya.get(n.id)}function xx(n,t,e,{color:i="#ffffff",w:s=4,full:r=!0,u:a=1,trace:o}={}){let l=t.n,c=[];for(let h=0;h<l;h+=2)c.push(e(h));if(n.save(),n.lineJoin=n.lineCap="round",r&&t.bridges){n.lineWidth=s*3,n.strokeStyle="rgba(255,255,255,.2)";for(let h=0;h<l;h++)t.h[h]>4&&(Ol(n,[e(h),e((h+1)%l)]),n.stroke())}n.strokeStyle=Cp(n,i),n.lineWidth=s,Ol(n,c,!0),n.stroke(),o&&(n.strokeStyle="#ffd21f",n.lineWidth=s*.6,Ol(n,o),n.stroke());let u=h=>{let d=e((h-2+l)%l),p=e((h+2)%l),x=Math.hypot(p[0]-d[0],p[1]-d[1])||1;return[(p[0]-d[0])/x,(p[1]-d[1])/x]},f=(h,d,p,x)=>{let g=e(h),m=u(h);n.strokeStyle=x,n.lineWidth=p,n.lineCap="butt",n.beginPath(),n.moveTo(g[0]-m[1]*d,g[1]+m[0]*d),n.lineTo(g[0]+m[1]*d,g[1]-m[0]*d),n.stroke()};if(f(0,s*2.6,Math.max(3,s*1.3),"#ffd21f"),r){n.textAlign="center",n.textBaseline="middle";let h=e(0),d=u(0),p=[h[0]+d[1]*25*a,h[1]-d[0]*25*a];n.lineCap="round",n.strokeStyle="#ffd21f",n.lineWidth=2.5*a,n.beginPath(),n.moveTo(p[0]-d[0]*15*a,p[1]-d[1]*15*a),n.lineTo(p[0]+d[0]*15*a,p[1]+d[1]*15*a);for(let g of[-1,1])n.moveTo(p[0]+d[0]*15*a,p[1]+d[1]*15*a),n.lineTo(p[0]+d[0]*7*a-d[1]*6*a*g,p[1]+d[1]*7*a+d[0]*6*a*g);n.stroke();let x=t.cn.map(([g,m])=>{let v=e(g),y=u(g),M=24*a*-m;return[v[0]-y[1]*M,v[1]+y[0]*M]}).concat([p]);n.font=`600 ${15*a}px "Barlow Condensed",sans-serif`;for(let[g,m]of[[Math.round(l/3),"S1"],[Math.round(l*2/3),"S2"],[t.trap,"Trap"]]){let v=e(g),y=u(g);f(g,9*a,2*a,"#ffffff"),n.fillStyle="#cfe0ff";let M=E=>[v[0]+y[1]*E*a,v[1]-y[0]*E*a],w=E=>Math.min(...x.map(T=>Math.hypot(T[0]-E[0],T[1]-E[1]))),S=M(22),_=M(-22),b=w(S)>26*a||w(S)>=w(_)?S:_;n.fillText(m,b[0],b[1])}n.font=`700 ${16*a}px "Barlow Condensed",sans-serif`,t.cn.forEach(([g,m],v)=>{let y=e(g),M=u(g),w=24*a*-m,S=y[0]-M[1]*w,_=y[1]+M[0]*w;n.beginPath(),n.arc(S,_,12*a,0,7),n.fillStyle="#ffffff",n.fill(),n.fillStyle="#0c2a6b",n.fillText(v+1,S,_+a)})}n.restore()}function YS(n,t,e,i){let s=1e9,r=1e9,a=-1e9,o=-1e9;for(let c=0;c<n.n;c++)s=Math.min(s,n.x[c]),a=Math.max(a,n.x[c]),r=Math.min(r,n.z[c]),o=Math.max(o,n.z[c]);let l=Math.min((t-i*2)/(a-s),(e-i*2)/(o-r));return{k:l,x:t/2-(s+a)/2*l,y:e/2-(r+o)/2*l}}function Za(n,t,e={}){let i=n.getBoundingClientRect(),s=e.size?1:Math.min(2,devicePixelRatio||1),r=e.size?e.size[0]:i.width,a=e.size?e.size[1]:i.height;if(r<4||a<4)return;n.width=r*s,n.height=a*s;let o=n.getContext("2d");o.scale(s,s);let l=e.u||Math.max(.62,Math.min(1.05,a/420)),c=YS(t,r,a,e.full===!1?r*.07:46*l);xx(o,t,u=>[t.x[u]*c.k+c.x,t.z[u]*c.k+c.y],{u:l,w:e.full===!1?Math.max(2.5,r/62):5*l,...e,trace:e.trace?.map(u=>[u[0]*c.k+c.x,u[1]*c.k+c.y])})}function Ip(n,t){if(n.length<3)return n;let e=new Uint8Array(n.length);e[0]=e[n.length-1]=1;let i=[[0,n.length-1]];for(;i.length;){let[s,r]=i.pop(),[a,o]=n[s],l=n[r][0]-a,c=n[r][1]-o,u=Math.hypot(l,c),f=t,h=-1;for(let d=s+1;d<r;d++){let p=u?Math.abs((n[d][0]-a)*c-(n[d][1]-o)*l)/u:Math.hypot(n[d][0]-a,n[d][1]-o);p>f&&(f=p,h=d)}h>0&&(e[h]=1,i.push([s,h],[h,r]))}return n.filter((s,r)=>e[r])}var ju=class{constructor(t,e){this.cv=t,this.onChange=e,this.color="#ffffff",this.past=[],this.blank();let i=null,s="",r=o=>{let l=t.getBoundingClientRect();return[o.clientX-l.left,o.clientY-l.top]},a=(o,l,c)=>Math.hypot(o[0]-l[0],o[1]-l[1])<c;t.addEventListener("pointerdown",o=>{if(i!==null||this.anim)return;o.preventDefault(),i=o.pointerId;try{t.setPointerCapture(i)}catch{}let l=r(o);if(this.res?.ok&&a(l,this.pt(0),30)){s="start",this.save();return}this.save(),s="draw",this.open&&a(l,this.raw[this.raw.length-1],34)?this.res=null:(this.blank(),this.raw=[l]),this.tip=l,this.read(!0),this.live=!0,this.open=!1,this.tell()}),t.addEventListener("pointermove",o=>{if(o.pointerId===i){if(s==="start"){let l=r(o),c=this.res.track,u=0,f=1e9;for(let x=0;x<c.n;x++){let g=this.pt(x),m=Math.hypot(g[0]-l[0],g[1]-l[1]);m<f&&(f=m,u=x)}let d=this.start+u/c.n;d>.5&&(d-=1),d<-.5&&(d+=1);let p=Zi(this.pts,this.flip,d);p.ok&&p.track.startOk?(this.start=d,this.res=p,this.note=""):this.note="The start line needs a flat, straight bit of track.",this.tell();return}for(let l of o.getCoalescedEvents?.().length?o.getCoalescedEvents():[o]){let c=r(l),u=this.raw[this.raw.length-1],f=[u[0]+(c[0]-u[0])*.55,u[1]+(c[1]-u[1])*.55],h=Math.hypot(f[0]-u[0],f[1]-u[1]);this.tip=c,h>1.4&&(this.raw.push(f),Fl(h*1.8),clearTimeout(this.hush),this.hush=setTimeout(()=>Fl(0),60))}this.queue(),o.timeStamp-(this.readAt||0)>80&&(this.readAt=o.timeStamp,this.read())}});for(let o of["pointerup","pointercancel"])t.addEventListener(o,l=>{l.pointerId===i&&(i=null,this.live=!1,Fl(0),s==="draw"&&(this.raw.length>1&&this.tip&&this.raw.push(this.tip),this.tip=null,this.read(),this.finish(!1)))});addEventListener("resize",()=>{document.body.dataset.screen==="draw"&&(this.size(),this.frame())}),t.addEventListener("keydown",o=>{let l=o.shiftKey?40:10,c={ArrowLeft:[-l,0],ArrowRight:[l,0],ArrowUp:[0,-l],ArrowDown:[0,l]}[o.key];if(this.cur||(this.cur=[this.w/2,this.h/2]),c)this.cur=[Math.max(0,Math.min(this.w,this.cur[0]+c[0])),Math.max(0,Math.min(this.h,this.cur[1]+c[1]))];else if(o.key===" ")this.keys||(this.save(),this.blank(),this.keys=[]),this.keys.push(this.cur.slice()),this.raw=$S(this.keys);else if(o.key==="Enter"&&this.keys?.length>3)this.finish(!0),this.keys=null;else return;o.preventDefault(),this.paint()})}blank(){this.raw=[],this.res=null,this.pts=null,this.flip=!1,this.start=0,this.live=!1,this.open=!1,this.note="",this.keys=null,this.info=null,this.marks=[],this.rings=[],this.home=!1,this.view=null,this.anim=this.mix=null}get k(){return 1e3/Math.max(this.w,this.h)}read(t){let e=this.k,i=this.info=ax(this.raw.map(c=>[c[0]*e,c[1]*e])),s=performance.now(),r=(c,u,f)=>Math.hypot(c.x-u.x,c.y-u.y)>f;i.corners.forEach((c,u)=>{let f=this.marks[u];f?Object.assign(f,c):(this.marks.push({...c,t:s}),!t&&this.live&&gs(520+Math.min(12,u)*35,.07,.1,"triangle"))}),this.marks.length=i.corners.length;let a=null,o=i.crossings.map(c=>{let u=this.rings.find(f=>!r(f,c,30));return u||(a=c),{...c,t:u?u.t:s}});this.rings=o,a&&!t&&this.live&&gs(a.bridge?392:220,.16,.14,"triangle");let l=this.live&&this.canClose();a&&(this.said=s),l?this.note="Let go to close the loop.":a?this.note=a.bridge?"The line crosses itself here. It becomes a bridge.":"The line crosses itself here. This crossing will be untangled.":this.live&&(this.home||s-(this.said||0)>2600)&&(this.note=""),this.home=l,this.tell()}span(){let t=0;for(let e=1;e<this.raw.length;e++)t+=Math.hypot(this.raw[e][0]-this.raw[e-1][0],this.raw[e][1]-this.raw[e-1][1]);return t}canClose(){let t=this.span();if(t*this.k<200||this.raw.length<8)return!1;let e=this.raw[0],i=this.live&&this.tip||this.raw[this.raw.length-1];return Math.hypot(e[0]-i[0],e[1]-i[1])<Math.min(60,Math.max(30,t*.07))}save(){this.past.push({raw:this.raw.slice(),res:this.res,pts:this.pts,flip:this.flip,start:this.start,open:this.open,view:this.view}),this.past.length>30&&this.past.shift()}undo(){let t=this.past.pop();t&&(this.blank(),Object.assign(this,t,{raw:t.raw.slice()}),this.open?(this.read(!0),this.note="Keep going from the ring, or close the loop."):this.res&&(this.note=this.res.ok?gx(this.res.notes):this.res.msg),this.tell())}clear(){!this.raw.length&&!this.pts||(this.save(),this.blank(),this.note="Cleared. Undo brings it back.",this.tell())}load(t){this.blank(),this.pts=t.pts,this.flip=t.flip,this.start=t.start||0,this.raw=[],this.check()}size(){let t=Math.min(2,devicePixelRatio||1),e=this.cv.getBoundingClientRect();this.cv.width=e.width*t,this.cv.height=e.height*t,this.g=this.cv.getContext("2d"),this.g.setTransform(t,0,0,t,0,0),this.w=e.width,this.h=e.height,this.paint()}queue(){this.q||(this.q=!0,requestAnimationFrame(()=>{this.q=!1,this.paint()}))}tell(){this.paint(),this.onChange(this)}finish(t){let e=this.raw[0],i=this.raw.length>1?this.span():0;if(this.raw.length<8||i*this.k<160){let c=this.past.pop();return this.blank(),c&&Object.assign(this,c),this.note="Draw a bigger loop.",this.tell()}let s=-1;if(!t){let c=Math.min(46,Math.max(24,i*.05));for(let u=Math.floor(this.raw.length*.7);u<this.raw.length;u++){let f=Math.hypot(this.raw[u][0]-e[0],this.raw[u][1]-e[1]);f<c&&(c=f,s=u)}if(s<0&&!this.canClose())return this.open=!0,this.note="Keep going from the ring, or close the loop.",this.tell()}let r=s>0?this.raw.slice(0,s+1):this.raw,a=this.keys?r:ox(r),o=a.slice(r.length);this.open=!1,this.raw=r,this.marks=this.info?.corners.length?this.marks:[],this.note="";let l=()=>{this.raw=a;let c=this.k,u=a.map(d=>[d[0]*c,d[1]*c]),f=1.1,h=Ip(u,f);for(;h.length>360;)h=Ip(u,f*=1.5);this.pts=h.map(d=>[Math.round(d[0]),Math.round(d[1])]),this.flip=!1,this.start=0,this.check(),this.res.ok&&(gs(660,.18,.16,"triangle"),this.morph(a))};if(!o.length||Rp())return l();this.play(180,c=>{this.raw=r.concat(o.slice(0,Math.ceil(c*o.length)))},l),this.onChange(this)}play(t,e,i){let s=performance.now(),r=this.anim={},a=()=>{if(this.anim!==r)return;let o=Math.min(1,(performance.now()-s)/t);e(o),o>=1?(this.anim=null,i?.(),this.paint()):(this.paint(),requestAnimationFrame(a))};a()}morph(t){if(Rp())return;let e=240,i=this.res.track,s=mx(Array.from({length:i.n},(l,c)=>this.pt(c)),e),r=mx(t,e),a=1e18,o=r;for(let l of[r,r.slice().reverse()])for(let c=0;c<e;c+=4){let u=0;for(let f=0;f<e;f+=6){let h=l[(f+c)%e],d=s[f];u+=(h[0]-d[0])**2+(h[1]-d[1])**2}u<a&&(a=u,o=l.map((f,h)=>l[(h+c)%e]))}this.play(420,l=>{let c=l*l*(3-2*l);this.mix=o.map((u,f)=>[u[0]+(s[f][0]-u[0])*c,u[1]+(s[f][1]-u[1])*c])},()=>{this.mix=null})}check(){this.anim=this.mix=null,this.res=Zi(this.pts,this.flip,this.start),this.note=this.res.ok?gx(this.res.notes):this.res.msg,this.marks=[],this.rings=[],this.view=null,this.tell(),this.frame()}frame(){if(this.view=null,!this.res?.ok||!this.room)return;let[t,e]=this.room(),i=34,s=this.res.track,r=1e9,a=1e9,o=-1e9,l=-1e9;for(let h=0;h<s.n;h+=2){let d=this.pt(h);r=Math.min(r,d[0]),o=Math.max(o,d[0]),a=Math.min(a,d[1]),l=Math.max(l,d[1])}if(r>i*.6&&o<this.w-i*.6&&a>t+14&&l<e-14)return this.paint();let c=Math.max(80,e-t-i*2),u=Math.min(1,(this.w-i*2)/(o-r),c/(l-a)),f=Math.max(i-r*u,Math.min(this.w-i-o*u,(r+o)/2*(1-u)));this.view=[u,f,Math.max(t+i-a*u,Math.min(e-i-l*u,(a+l)/2*(1-u)))],this.paint()}pt(t){let e=this.res.track,i=1e3/Math.max(this.w,this.h),s=this.res.map(e.x[t],e.z[t]),r=this.view||[1,0,0];return[s[0]/i*r[0]+r[1],s[1]/i*r[0]+r[2]]}paint(){let t=this.g;if(!t)return;t.clearRect(0,0,this.w,this.h),t.lineJoin=t.lineCap="round";let e=this.res,i=Math.max(.72,Math.min(1.1,this.h/620)),s=this.k;if(this.mix)t.strokeStyle=Cp(t,"#ffffff"),t.lineWidth=5.5*i,Ol(t,this.mix,!0),t.stroke();else if(e?.ok){xx(t,e.track,a=>this.pt(a),{u:i,w:5.5*i});let r=this.pt(0);t.strokeStyle="rgba(255,210,31,.55)",t.lineWidth=2,t.setLineDash([5,5]),t.beginPath(),t.arc(r[0],r[1],26,0,7),t.stroke(),t.setLineDash([])}else if(this.raw.length){t.strokeStyle=Cp(t,"#ffffff"),t.lineWidth=6,Ol(t,this.live&&this.tip?[...this.raw,this.tip]:this.raw,!!e),t.stroke();let r=this.raw[0],a=this.raw[this.raw.length-1],o=performance.now(),l=c=>{let u=Math.min(1,(o-c)/160);return u<1&&this.queue(),Rp()?1:u*(2-u)};for(let c of this.rings){let u=c.x/s,f=c.y/s;t.strokeStyle=c.bridge?"#ffd21f":"#ffffff",t.lineWidth=2.5,t.setLineDash(c.bridge?[]:[5,5]),t.beginPath(),t.arc(u,f,20*i*(1.6-.6*l(c.t)),0,7),t.stroke(),t.setLineDash([])}if(t.textAlign="center",t.textBaseline="middle",this.marks.forEach((c,u)=>{let f=l(c.t),h=c.x/s+c.ox*24*i,d=c.y/s+c.oy*24*i;t.beginPath(),t.arc(h,d,12*i*f,0,7),t.fillStyle="#ffffff",t.fill(),t.font=`700 ${16*i*f}px "Barlow Condensed",sans-serif`,t.fillStyle="#0c2a6b",t.fillText(u+1,h,d+i)}),this.live||this.open){t.strokeStyle="#ffd21f",t.lineWidth=3;for(let c of this.open?[r,a]:[r])t.beginPath(),t.arc(c[0],c[1],this.home?24:15,0,7),this.home&&(t.fillStyle="rgba(255,210,31,.3)",t.fill()),t.stroke()}}if(this.keys)for(let r of this.keys)t.fillStyle="#ffd21f",t.beginPath(),t.arc(r[0],r[1],5,0,7),t.fill();if(this.cur&&document.activeElement===this.cv){let[r,a]=this.cur;t.strokeStyle="#ffd21f",t.lineWidth=2,t.beginPath(),t.moveTo(r-16,a),t.lineTo(r+16,a),t.moveTo(r,a-16),t.lineTo(r,a+16),t.stroke()}}},Rp=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;function mx(n,t){let e=n.length,i=[0];for(let a=0;a<e;a++){let o=n[a],l=n[(a+1)%e];i.push(i[a]+Math.hypot(l[0]-o[0],l[1]-o[1]))}let s=[],r=0;for(let a=0;a<t;a++){let o=i[e]*a/t;for(;i[r+1]<o;)r++;let l=(o-i[r])/(i[r+1]-i[r]||1),c=n[r],u=n[(r+1)%e];s.push([c[0]+(u[0]-c[0])*l,c[1]+(u[1]-c[1])*l])}return s}function gx(n){let t=[],e=n.untangled.length,i=n.eased;return n.bridges&&t.push(`The line crosses itself, so there ${n.bridges>1?`are ${n.bridges} bridges`:"is a bridge"}.`),e&&t.push(`${e>1?`${e} crossings`:"One crossing"} had no room for a bridge and ${e>1?"were":"was"} untangled.`),i.length&&t.push(i.length===1?`Corner ${i[0]} was too tight for a car, so it is wider.`:"The tightest corners were too tight for a car, so they are wider."),n.scaled&&t.push(n.scaled>0?"The loop was short, so it is scaled up.":"The loop was long for one lap, so it is scaled down."),t.slice(0,2).join(" ")}function $S(n){if(n.length<3)return n;let t=[],e=n.length;for(let i=0;i<e;i++)for(let s=0;s<1;s+=.1){let[r,a,o,l]=[-1,0,1,2].map(c=>n[(i+c+e)%e]);t.push([0,1].map(c=>.5*(2*a[c]+(o[c]-r[c])*s+(2*r[c]-5*a[c]+4*o[c]-l[c])*s*s+(3*a[c]-r[c]-3*o[c]+l[c])*s**3)))}return t}var ZS=n=>btoa(unescape(encodeURIComponent(n))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),JS=n=>decodeURIComponent(escape(atob(n.replace(/-/g,"+").replace(/_/g,"/"))));function vx(n,t,e){let i=t.pts,s=1.5;for(;i.length>110;)i=Ip(t.pts,s*=1.4);let r=[],a=0,o=0;for(let l of i)r.push(l[0]-a,l[1]-o),[a,o]=l;return`${n}?c=${ZS(JSON.stringify([1,t.name,t.env,t.flip?1:0,+(t.start||0).toFixed(4),r,e?[e.name,e.ms]:0]))}`}function _x(n){try{let[t,e,i,s,r,a,o]=JSON.parse(JS(n));if(t!==1||!Array.isArray(a)||a.length<16)return null;let l=[],c=0,u=0;for(let f=0;f+1<a.length;f+=2)l.push([c+=+a[f],u+=+a[f+1]]);return Zi(l,!!s,r).ok?{name:String(e),env:i,flip:!!s,start:r,pts:l,rec:o?{name:String(o[0]),ms:+o[1]}:null}:null}catch{return null}}function yx(n,t,e,i){let s=i?1080:1200,r=i?1350:630;n.width=s,n.height=r;let a=n.getContext("2d"),o=(h,d,p,x,g=700,m="#fff",v="left")=>{a.font=`${g} ${x}px "Barlow Condensed",sans-serif`,a.fillStyle=m,a.textAlign=v,a.textBaseline="alphabetic",a.fillText(h,d,p,s-100)};a.fillStyle="#14409b",a.fillRect(0,0,s,r),a.strokeStyle="rgba(255,255,255,.09)",a.lineWidth=1;for(let h=0;h<s;h+=30)a.beginPath(),a.moveTo(h,0),a.lineTo(h,r),a.stroke();for(let h=0;h<r;h+=30)a.beginPath(),a.moveTo(0,h),a.lineTo(s,h),a.stroke();let l=document.createElement("canvas");Za(l,t,{size:[i?1e3:640,i?760:560],u:i?1.7:1.3,w:i?9:7}),a.drawImage(l,i?40:530,i?250:35),o("CHALK GP",50,78,40,800,"#ffd21f"),o(e.name,50,i?190:175,i?116:92,800);let f=i?1080:300;o(e.head,50,f,i?84:66,800,"#ffd21f"),e.lines.forEach((h,d)=>o(h,50,f+(i?62:48)*(d+1),i?46:36,600,"#dfe9ff"))}var Mx="float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1.,0.)),f.x),mix(hh(i+vec2(0.,1.)),hh(i+vec2(1.,1.)),f.x),f.y);}",tf=class{constructor(t,e,i){this.scene=t,this.uT={value:0},this.mirror=i,this.sky={value:new Yt("#4a545f")},i&&(this.rt=new dn(4,4,{type:On}),this.vc=new wn,this.vc.layers.set(1)),this.uR={value:this.rt?.texture||null},this.uM={value:new ue},this.uH={value:0};let s=e==="high"?2600:e==="mid"?1300:450,r=new Float32Array(s*6),a=new Float32Array(s*2);for(let f=0;f<s;f++){let h=[Math.random(),Math.random(),Math.random()];r.set(h,f*6),r.set(h,f*6+3),a[f*2+1]=1}let o=new Ue;o.setAttribute("position",new Je(r,3)),o.setAttribute("e",new Je(a,1)),this.uC={value:new O},this.uV={value:new O},this.rain=new Bo(o,new mn({transparent:!0,depthWrite:!1,blending:cs,uniforms:{t:this.uT,c:this.uC,w:this.uV},vertexShader:"attribute float e;uniform float t;uniform vec3 c,w;varying float a;void main(){vec3 b=vec3(34.,18.,34.),f=vec3(2.4,-19.-fract(position.x*91.)*7.,1.2),q=mod(position*b+f*t-c,b)+c-b*.5;vec3 r=(f-w)*.022;float l=length(r);r*=min(1.,1.5/l);q+=r*e;vec4 m=viewMatrix*vec4(q,1.);a=(1.-e*.8)*smoothstep(.6,3.,-m.z)*(1.-smoothstep(10.,17.,-m.z));gl_Position=projectionMatrix*m;}",fragmentShader:`varying float a;void main(){gl_FragColor=vec4(vec3(.62,.7,.8)*a*.30,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.rain.frustumCulled=!1,this.rain.renderOrder=12,t.add(this.rain);let l=this.N=e==="high"?2200:e==="mid"?700:200,c=new al;c.setAttribute("position",new he([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),c.setIndex([0,1,2,0,2,3]),c.instanceCount=l,this.k=0,this.rate={high:1,mid:.5,low:.2}[e];let u=(f,h)=>{let d=new mr(new Float32Array(l*h),h).setUsage(ks);return c.setAttribute(f,d),d};this.aP=u("o",4),this.aV=u("v",4),this.aC=u("q",4);for(let f=0;f<l;f++)this.aP.array[f*4+3]=-99;this.spray=new Oe(c,new mn({transparent:!0,depthWrite:!1,uniforms:{t:this.uT},vertexShader:"attribute vec4 o,v,q;uniform float t;varying vec2 u;varying vec4 c;void main(){float a=t-o.w,L=v.w,k=a/L;if(k>1.||k<0.){gl_Position=vec4(2.,2.,2.,1.);return;}float d=1.5;vec3 p=o.xyz+v.xyz*(1.-exp(-a*d))/d;p.y+=.25*a-.35*a*a*.3;p.y=max(p.y,.25);float s=mix(.35,q.w,sqrt(k)),r=q.x*6.28+a*(q.x-.5)*2.;u=position.xy;vec2 e=vec2(u.x*cos(r)-u.y*sin(r),u.x*sin(r)+u.y*cos(r))*s;vec4 m=viewMatrix*vec4(p,1.);m.xy+=e;c=vec4(mix(vec3(.60,.65,.71),vec3(1.5,.22,.2),q.y*exp(-a*7.)),q.z*(1.-k)*smoothstep(0.,.08,k)*smoothstep(1.2,6.,-m.z));gl_Position=projectionMatrix*m;}",fragmentShader:Mx+`varying vec2 u;varying vec4 c;void main(){float d=dot(u,u);float a=c.a*exp(-d*3.4)*(1.-smoothstep(.7,1.,d))*(.25+1.2*nn(u*2.2+c.a*60.));if(a<.004)discard;gl_FragColor=vec4(c.rgb*.62,a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.spray.frustumCulled=!1,this.spray.renderOrder=9,this.spray.layers.enable(1),t.add(this.spray),this.L=new O,this.T=new O,this.B=new ue().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1)}soak(t,e=1){let i={mR:this.uR,mM:this.uM,mH:this.uH,mS:this.sky,wT:this.uT,wA:{value:e}},s=this.mirror?1:0;return t.onBeforeCompile=r=>{Object.assign(r.uniforms,i),r.vertexShader=`varying vec3 wP;
`+r.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
wP=(modelMatrix*vec4(transformed,1.)).xyz;`),r.fragmentShader=`varying vec3 wP;uniform sampler2D mR;uniform mat4 mM;uniform float mH,wT,wA;uniform vec3 mS;${Mx}
`+r.fragmentShader.replace("#include <opaque_fragment>",`{
        vec3 V=normalize(cameraPosition-wP);float dist=length(cameraPosition-wP),pud=smoothstep(.42,.72,nn(wP.xz*.16)*.65+nn(wP.xz*.55)*.35),fr=.06+.94*pow(1.-clamp(V.y,0.,1.),3.6);
        vec2 rip=(vec2(nn(wP.xz*7.+wT*3.),nn(wP.zx*7.-wT*2.6))-.5);vec3 R=mS*(.35+.5*pow(1.-clamp(V.y,0.,1.),3.));
        #if ${s}
          vec4 q=mM*vec4(wP,1.);vec2 uv=q.xy/q.w;float rough=mix(1.,.28,pud),j=hh(gl_FragCoord.xy*.37+wT)-.5;vec3 a=vec3(0.);float ws=0.;
          for(int i=0;i<7;i++){float f=(float(i)-3.+j)/3.;float w=exp(-f*f*1.4);vec2 o=vec2(f*f*sign(f)*.006,f*.085)*rough+rip*vec2(.012,.03)*mix(.5,1.,pud);a+=min(texture2D(mR,clamp(uv+o,.002,.998)).rgb,vec3(9.))*w;ws+=w;}
          a/=ws;R=mix(R,a,1.-smoothstep(1.2,3.5,abs(wP.y-mH)));
        #endif
        outgoingLight=outgoingLight*mix(.62,.42,pud)+R*fr*mix(.55,1.25,pud)*wA;}
        #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"wet"+s,t.needsUpdate=!0,t}reflect(t,e,i){if(!this.mirror)return;t.getDrawingBufferSize(this.sz||(this.sz=new yt));let s=Math.max(64,this.sz.x>>1),r=Math.max(64,this.sz.y>>1);(this.rt.width!==s||this.rt.height!==r)&&this.rt.setSize(s,r);let a=this.vc;e.updateMatrixWorld(),this.uH.value=i,a.position.copy(e.position),a.position.y=2*i-e.position.y,e.getWorldDirection(this.L),this.T.set(a.position.x+this.L.x,a.position.y-this.L.y,a.position.z+this.L.z),a.up.set(0,1,0).applyQuaternion(e.quaternion),a.up.y*=-1,a.lookAt(this.T),a.projectionMatrix.copy(e.projectionMatrix),a.projectionMatrixInverse.copy(e.projectionMatrixInverse),a.updateMatrixWorld(),this.uM.value.copy(this.B).multiply(a.projectionMatrix).multiply(a.matrixWorldInverse);let o=t.shadowMap.autoUpdate;t.shadowMap.autoUpdate=!1,this.rain.visible=!1,t.setRenderTarget(this.rt),t.render(this.scene,a),t.setRenderTarget(null),this.rain.visible=!0,t.shadowMap.autoUpdate=o}throw(t,e,i,s){let r=Math.abs(t.speed);if(r<7)return;let a=i.position.x-t.x,o=i.position.z-t.z;if(a*a+o*o>4e4)return;let l=Math.min(1,r/70);t.sp=(t.sp||0)+e*(35+150*l)*this.rate*(s?.3:1);let c=Math.sin(t.yaw),u=Math.cos(t.yaw);for(;t.sp>1;){t.sp--;let f=this.k=(this.k+1)%this.N,h=Math.random(),d=h>.62,p=h>.31?1:-1,x=d?(Math.random()-.5)*.9:p*(.78+Math.random()*.2),g=d?2.3:1.6+Math.random()*.4,m=s?.5:1.6+Math.random()*3.4*l,v=(Math.random()-.5)*3+(d?0:p*1.7),y=.5+Math.random()*.22,M=Math.random()*e;this.aP.setXYZW(f,t.x-c*g-u*x-t.vx*M,t.y+(d?.5:.25),t.z-u*g+c*x-t.vz*M,this.uT.value),this.aV.setXYZW(f,t.vx*y-u*v,m,t.vz*y+c*v,s?.5:.9+Math.random()*1.1),this.aC.setXYZW(f,Math.random(),d?.8:.12,(s?.07:.24)*(.4+.6*l),s?1:2.2+Math.random()*2.8*l);for(let w of[this.aP,this.aV,this.aC])w.addUpdateRange(f*w.itemSize,w.itemSize),w.needsUpdate=!0}}tick(t,e,i){this.uT.value=t%1e3,e>0&&(this.uV.value.copy(i.position).sub(this.uC.value).divideScalar(e),this.uV.value.length()>110&&this.uV.value.setLength(0)),this.uC.value.copy(i.position)}dispose(){this.rt?.dispose()}};var bx={day:{top:"#2f6fb5",low:"#c4dcea",grass:"#6d8250",grass2:"#5c7343",road:"#74767b",sun:"#fff1d6",sunI:3.4,hemi:"#bcd6f2",gnd:"#77705a",hemiI:1.55,dir:[-.55,.62,.35],hill:["#6f8f86","#9ab6c0"],fog:[240,1700],cloud:"#ffffff",cloudO:.95,lit:0,sea:"#2f7f97",exp:1.02},sunset:{top:"#38568f",low:"#f3c59c",grass:"#7d8242",grass2:"#6b7038",road:"#767679",sun:"#ffb878",sunI:4,hemi:"#d3cdd2",gnd:"#8a7a68",hemiI:1.9,dir:[-.8,.3,.5],hill:["#7c6f82","#c29a8f"],fog:[200,1450],cloud:"#ffd8bd",cloudO:.9,lit:.7,sea:"#5f7f92",exp:1.05},overcast:{top:"#8a99a6",low:"#c9d0d3",grass:"#647558",grass2:"#56664b",road:"#5c6066",sun:"#e8eef2",sunI:1.1,hemi:"#d3dde4",gnd:"#6f6f64",hemiI:2.5,dir:[-.3,.85,.3],hill:["#7d8d8c","#a6b1b4"],fog:[130,1e3],cloud:"#e4e9ec",cloudO:.8,lit:.35,sea:"#5d7a85",exp:1},dusk:{top:"#131c40",low:"#7b6a9c",grass:"#3f5a4c",grass2:"#364d42",road:"#6a6e7c",sun:"#a5b4f5",sunI:1.5,hemi:"#a3abc9",gnd:"#555a66",hemiI:2.2,dir:[.5,.55,-.5],hill:["#363d63","#574f80"],fog:[150,1200],cloud:"#81759f",cloudO:.7,lit:1.6,sea:"#2a3f66",exp:1.15},rain:{top:"#14181d",low:"#3a4149",grass:"#353f31",grass2:"#2c3529",road:"#565a61",sun:"#dfe9f7",sunI:1.9,hemi:"#9fadc0",gnd:"#3f4348",hemiI:1.75,dir:[-.35,.85,.3],hill:["#262b31","#2e343b"],fog:[14,300],cloud:"#262c33",cloudO:.6,lit:2.2,sea:"#141c22",exp:1.3}},KS=[["NORRVIK TYRES","#10243f","#ffffff"],["Pemba Coffee","#6b2f1a","#ffe9c9"],["HALDEN","#ffffff","#c8202f"],["Kestrel Air","#0f6d8c","#ffffff"],["BRIGHTWELL OIL","#ffd21f","#1b1b1f"],["orla radio","#5b2a86","#ffffff"],["Volta Foods","#1f7a4d","#ffffff"],["CHALK GP","#123a8c","#ffffff"]],Kt=n=>{let t=new Yt(n);return[t.r,t.g,t.b]};function jS(n){let t=(n|0)%2147483646+1;return()=>(t=t*16807%2147483647)/2147483647}function Ei(n,t,e){let i=document.createElement("canvas");return i.width=n,i.height=t,e(i.getContext("2d"),n,t),i}function Ti(n,t=!0,e=4){let i=new jn(n);return i.colorSpace=sn,t&&(i.wrapS=i.wrapT=ua),i.anisotropy=e,i}var Ve=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}tri(t,e,i,s,r,a,o,l){this.p.push(...t,...e,...i);for(let c=0;c<3;c++)this.n.push(...s),this.c.push(...r);this.u.push(...a,...o,...l)}quad(t,e,i,s,r,a,o){if(!o){let l=e[0]-t[0],c=e[1]-t[1],u=e[2]-t[2],f=s[0]-t[0],h=s[1]-t[1],d=s[2]-t[2];o=[c*d-u*h,u*f-l*d,l*h-c*f];let p=Math.hypot(...o)||1;o=o.map(x=>x/p)}a||(a=[[0,0],[1,0],[1,1],[0,1]]),this.tri(t,e,s,o,r,a[0],a[1],a[3]),this.tri(e,i,s,o,r,a[1],a[2],a[3])}box(t,e,i,s,r,a,o,l){let c=new Re(s,r,a);c.translate(t,e,i),l&&c.applyMatrix4(l),this.add(c,o)}add(t,e){t=t.index?t.toNonIndexed():t;let i=t.attributes.position.array,s=t.attributes.normal.array,r=t.attributes.uv?.array;for(let a=0;a<i.length;a++)this.p.push(i[a]),this.n.push(s[a]);for(let a=0;a<i.length/3;a++)this.c.push(...e),this.u.push(r?r[a*2]:0,r?r[a*2+1]:0)}done(){let t=new Ue;return t.setAttribute("position",new he(this.p,3)),t.setAttribute("normal",new he(this.n,3)),t.setAttribute("color",new he(this.c,3)),t.setAttribute("uv",new he(this.u,2)),this.p=this.n=this.c=this.u=null,t.computeBoundingSphere(),t}};function Pp(n,t,e,i=!1){let s={...bx[t.time]||bx.day},r=t.env||"country",a=jS(n.len*7+n.n),o=n.n,l=new as,c=e==="high",u=e==="low",f=t.time==="rain",h=t.time==="dusk"||f,d=f?.62:1,p=Math.round(36/n.ds),x=A=>{if(!f)return 1;let z=Math.min(A%p,p-A%p)*n.ds;return d+.75*Math.exp(-z*z/130)};l.fog=new Lo(s.low,s.fog[0],s.fog[1]);let g=(A,z,J)=>(A=(A+o)%o,[n.x[A]-n.tz[A]*z,n.h[A]+J,n.z[A]+n.tx[A]*z]),m=new Float32Array(o);for(let A=0;A<o;A++){let z=0;for(let J=-3;J<3;J++){let et=(A+J+o)%o,$=(et+1)%o;z+=n.tx[et]*n.tz[$]-n.tz[et]*n.tx[$]}m[A]=z/(6*n.ds)}let v=(A,z,J=3)=>{let et=1e9;for(let $=0;$<o;$+=J){let st=n.x[$]-A,vt=n.z[$]-z,Mt=st*st+vt*vt;Mt<et&&(et=Mt)}return Math.sqrt(et)};r==="coast"&&(s.grass2="#8a8654"),r==="forest"&&(s.grass="#5d7540",s.grass2="#4c6236"),r==="hills"&&(s.grass="#74804f",s.grass2="#7f7a60"),t.time==="dusk"&&(s.grass="#3f5a4c",s.grass2="#364d42");let y=u?256:512,M=Ti(Ei(y,y*2,(A,z,J)=>{A.fillStyle="#d6d6d6",A.fillRect(0,0,z,J);for(let et=0;et<z*60;et++){let $=140+Math.random()*115|0;A.fillStyle=`rgba(${$},${$},${$},.5)`,A.fillRect(Math.random()*z,Math.random()*J,1.5,1.5)}for(let et=0;et<5;et++)A.fillStyle=`rgba(${et&1?0:255},${et&1?0:255},${et&1?0:255},.05)`,A.fillRect(Math.random()*z*.7,Math.random()*J*.8,z*(.2+Math.random()*.4),J*(.06+Math.random()*.2));A.strokeStyle="rgba(20,20,22,.4)",A.lineWidth=z/230;for(let et=0;et<4;et++){A.beginPath();let $=Math.random()*z,st=Math.random()*J;A.moveTo($,st);for(let vt=0;vt<9;vt++)A.lineTo($+=(Math.random()-.5)*z*.13,st+=(Math.random()-.3)*J*.05);A.stroke()}A.fillStyle="rgba(0,0,0,.2)",A.fillRect(z*.498,0,z*.006,J)}),!0,u?2:8),w=Ti(Ei(64,256,(A,z,J)=>{let et=A.createImageData(z,J);for(let $=0;$<J;$++)for(let st=0;st<z;st++){let vt=st/z,Mt=Math.exp(-(((vt-.3)/.11)**2))+Math.exp(-(((vt-.7)/.11)**2)),Lt=($*z+st)*4;et.data[Lt]=et.data[Lt+1]=et.data[Lt+2]=14,et.data[Lt+3]=Math.min(150,Mt*105*(.75+Math.random()*.5)+34*Math.sin(Math.PI*vt))}A.putImageData(et,0,0)})),S=Ti(Ei(256,256,(A,z)=>{A.fillStyle="#f2f2f2",A.fillRect(0,0,z,z);for(let J=0;J<5200;J++){let et=195+Math.random()*60|0;A.fillStyle=`rgba(${et},${et},${et-12},.6)`,A.fillRect(Math.random()*z,Math.random()*z,1.5,2+Math.random()*4)}}),!0,u?2:4),_=Ti(Ei(64,256,(A,z,J)=>{let et=A.createImageData(z,J);for(let $=0;$<J;$++)for(let st=0;st<z;st++){let vt=Math.min(st,z-1-st)/z,Mt=Math.min(1,vt*7)*(Math.random()<.2?.12:.6+Math.random()*.4),Lt=($*z+st)*4;et.data[Lt]=et.data[Lt+1]=et.data[Lt+2]=255,et.data[Lt+3]=Mt*235}A.putImageData(et,0,0)})),b=new Ve,E=new Ve,T=new Ve,P=new Ve,L=Kt("#eceae4"),N=Kt("#7d7f85"),B=Kt("#a9a8a2"),H=Kt("#f3f1ea"),nt=Kt(t.color===7?"#ff6b5e":Ye[t.color]||"#ff6b5e"),Y=Kt(s.grass),lt=Kt(s.road),rt=Kt("#5f6066"),ft=Kt("#"+new Yt(s.grass).lerp(new Yt(s.grass2),.75).getHexString()),Ct=Kt(h?"#5d5a57":"#b8a37c"),Vt=Kt("#a7adb3"),ae=Kt("#6d7379"),ut=Kt("#c4242f"),V=r==="town",Z=new Uint8Array(o);for(let A=0;A<o;A++)if(n.h[A]>4){for(let z=0;z<o;z++)if(n.h[A]-n.h[z]>4&&(n.x[A]-n.x[z])**2+(n.z[A]-n.z[z])**2<260){Z[A]=1;break}}let W=[0,1,0],q=6.5-.32,at=Kt(f?"#3d4046":h?"#55575e":"#7b7d83"),It=(A,z)=>{let J=A*n.ds>n.len/2?A*n.ds-n.len:A*n.ds;return n.pit.wide&&z===n.pit.side&&J>n.pit.from+6&&J<n.pit.to-6};for(let A=0;A<o;A++){let z=(A+1)%o,J=A*n.ds/9,et=(A+1)*n.ds/9,$=x(A),st=re=>f?[re[0]*$,re[1]*$,re[2]*$]:re,vt=(re,ye,Pe,Be,Dn,li,ar,Es,Sf,co,wf,Ef)=>re.quad(g(A,ye,Pe),g(A,li,ar),g(z,Es,Sf),g(z,Be,Dn),st(co),wf,Ef);vt(b,-q,0,-q,0,0,0,0,0,lt,[[0,J],[.5,J],[.5,et],[0,et]],W),vt(b,0,0,0,0,q,0,q,0,lt,[[.5,J],[1,J],[1,et],[.5,et]],W);let Mt=Math.abs(m[A])>1/120||Math.abs(m[(A+4)%o])>1/120,Lt=A&1?H:ut;for(let re of[-1,1]){let ye=re>0?n.lr[A]:n.ll[A],Pe=re>0?n.lr[z]:n.ll[z],Be=(Hn,or,lr,cr,gi,ho,Sm,wm,Em,Tm,Wr,Am)=>re>0?vt(Hn,or,lr,cr,gi,ho,Sm,wm,Em,Tm,Wr,Am):vt(Hn,-ho,Sm,-wm,Em,-or,lr,-cr,gi,Tm,Wr&&[Wr[1],Wr[0],Wr[3],Wr[2]],Am);Be(T,q,0,q,0,6.5-.1,0,6.5-.1,0,L,null,W);let Dn=6.5+.75;if(Be(T,6.5-.1,0,6.5-.1,0,Dn,Mt?.06:0,Dn,Mt?.06:0,Mt?Lt:lt,null,W),ye>Dn+.05||Pe>Dn+.05){let Hn=g(A,re*Dn,0),or=g(A,re*ye,0),lr=g(z,re*Pe,0),cr=g(z,re*Dn,0),gi=ho=>[ho[0]/14,ho[2]/14];Be(E,Dn,0,Dn,0,ye,0,Pe,0,n.h[A]>.8?N:It(A,re)?at:V?B:Math.abs(m[A])>1/95&&(m[A]>0?re<0:re>0)?Ct:A>>2&1?Y:ft,[gi(Hn),gi(or),gi(lr),gi(cr)],W)}let li=.85,ar=V||n.h[A]>.5||n.h[z]>.5;if(ar){let Hn=Mt&&!V?A>>1&1?L:ut:B;Be(T,ye,0,Pe,0,ye,li,Pe,li,Hn),Be(T,ye,li,Pe,li,ye+.35,li,Pe+.35,li,L,null,W)}else if(Be(T,ye,.34,Pe,.34,ye-.07,.47,Pe-.07,.47,ae),Be(T,ye-.07,.47,Pe-.07,.47,ye,.58,Pe,.58,Vt),Be(T,ye,.58,Pe,.58,ye-.07,.71,Pe-.07,.71,ae),Be(T,ye-.07,.71,Pe-.07,.71,ye,.84,Pe,.84,Vt),Be(T,ye,.84,Pe,.84,ye+.05,.3,Pe+.05,.3,ae),A%2===0){let Hn=g(A,re*(ye+.14),.45);T.box(Hn[0],Hn[1],Hn[2],.12,.95,.12,ae)}let Es=A*n.ds,Sf=Es<90||Es>n.len-130;if(!u&&!(Z[A]||Z[z])&&(V||Sf)){let Hn=ye+.3,or=Pe+.3,lr=A*n.ds/2.4,cr=(A+1)*n.ds/2.4;if(Be(P,Hn,.8,or,.8,Hn,3.6,or,3.6,[1,1,1],[[lr,0],[lr,1],[cr,1],[cr,0]]),A%3===0){let gi=g(A,re*Hn,1.9);T.box(gi[0],gi[1],gi[2],.1,3.7,.1,ae)}}let co=Z[A]||Z[z],wf=co?-1.3:-n.h[A]-.1,Ef=co?-1.3:-n.h[z]-.1;(ar||co)&&Be(T,ye+.35,li,Pe+.35,li,ye+.35,wf,Pe+.35,Ef,B)}if((Z[A]||Z[z])&&vt(T,n.lr[A]+.35,-1.3,n.lr[z]+.35,-1.3,-n.ll[A]-.35,-1.3,-n.ll[z]-.35,-1.3,rt),Z[A]!==Z[z]){let re=Z[A]?z:A,ye=g(re,-n.ll[re]-.35,-1.3),Pe=g(re,n.lr[re]+.35,-1.3),Be=[Pe[0],-.1,Pe[2]],Dn=[ye[0],-.1,ye[2]];T.quad(ye,Pe,Be,Dn,B),T.quad(Pe,ye,Dn,Be,B)}}let Tt=new Ve;for(let A=0;A<2;A++)for(let z=0;z<12;z++){let J=q*2/12,et=-q+z*J,$=A*.7,st=(vt,Mt)=>{let Lt=g(0,vt,.02);return[Lt[0]+n.tx[0]*Mt,Lt[1],Lt[2]+n.tz[0]*Mt]};Tt.quad(st(et,$),st(et+J,$),st(et+J,$+.7),st(et,$+.7),z+A&1?L:Kt("#2a2b30"),null,W)}for(let A=0;A<10;A++){let z=9+A*8-3,J=(Math.round(-z/n.ds)%o+o)%o,et=A%2?2.6:-2.6,$=(st,vt)=>{let Mt=g(J,et+st,.02);return[Mt[0]+n.tx[J]*vt,Mt[1],Mt[2]+n.tz[J]*vt]};Tt.quad($(-1.3,0),$(1.3,0),$(1.3,.16),$(-1.3,.16),L,null,W);for(let st of[-1.3,1.14])Tt.quad($(st,-1.3),$(st+.16,-1.3),$(st+.16,0),$(st,0),L,null,W)}{let A=n.pit,z=A.side,J=st=>(Math.round(st/n.ds)%o+o)%o,et=(st,vt,Mt,Lt,re,ye)=>{let Pe=J(st),Be=(li,ar)=>{let Es=g(Pe,z*(vt+li),.022);return[Es[0]+n.tx[Pe]*ar,Es[1],Es[2]+n.tz[Pe]*ar]},Dn=z>0?[Be(0,Mt),Be(Lt,Mt),Be(Lt,Mt+re),Be(0,Mt+re)]:[Be(Lt,Mt),Be(0,Mt),Be(0,Mt+re),Be(Lt,Mt+re)];Tt.quad(...Dn,ye,null,W)};if(A.wide){for(let st=A.from+26;st<A.to-26;st+=n.ds)et(st,6.5+.82,0,.18,n.ds+.05,L);for(let st of[A.from+14,A.to-30])et(st,6.5+.9,0,4.6,.5,Kt("#ff3048"))}let $=A.wide?A.box-1.35:6.5-1.7;for(let st of t.cars){let vt=A.from+40+st.slot*A.gap,Mt=Math.min(5.2,A.gap-1),Lt=Kt(Ye[st.color]);et(vt,$,-Mt/2,A.wide?2.5:1.5,.22,Lt),et(vt,$,Mt/2-.2,A.wide?2.5:1.5,.22,Lt),et(vt,$+(A.wide?2.3:1.3),-Mt/2,.22,Mt,Lt)}}let Pt=new Ve;for(let A=0;A<o;A++){let z=(A+1)%o,J=1.75,et=[1,1,1],$=st=>Math.max(-6.5+2.1,Math.min(6.5-2.1,n.line[st]));Pt.quad(g(A,$(A)-J,.012),g(A,$(A)+J,.012),g(z,$(z)+J,.012),g(z,$(z)-J,.012),et,[[0,A*.12],[1,A*.12],[1,A*.12+.12],[0,A*.12+.12]],W)}let jt=new Ve,dt=Kt("#ffffff"),pt=Kt("#ff3048");for(let A=0;A<o;A++){let z=(A+1)%o,J=.13;!n.brake[A]&&A%4>1||jt.quad(g(A,n.line[A]-J,.02),g(A,n.line[A]+J,.02),g(z,n.line[z]+J,.02),g(z,n.line[z]-J,.02),n.brake[A]?pt:dt,[[0,A*.4],[1,A*.4],[1,A*.4+.4],[0,A*.4+.4]],W)}let bt=1e9,Ut=1e9,Dt=-1e9,$t=-1e9;for(let A=0;A<o;A++)bt=Math.min(bt,n.x[A]),Dt=Math.max(Dt,n.x[A]),Ut=Math.min(Ut,n.z[A]),$t=Math.max($t,n.z[A]);let ee=(bt+Dt)/2,be=(Ut+$t)/2,xe=new bn(4200,4200,70,70);xe.rotateX(-Math.PI/2),xe.translate(ee,-.07,be);{let A=xe.attributes.position,z=xe.attributes.uv,J=new Float32Array(A.count*3),et=new Yt(s.grass),$=new Yt(s.grass2),st=new Yt;for(let vt=0;vt<A.count;vt++){let Mt=A.getX(vt),Lt=A.getZ(vt);z.setXY(vt,Mt/14,Lt/14),st.lerpColors(et,$,.5+.5*Math.sin(Mt*.013+Math.sin(Lt*.009)*2)*Math.cos(Lt*.011)),st.toArray(J,vt*3)}xe.setAttribute("color",new Je(J,3))}let D=A=>new gn({vertexColors:!0,...A}),C=D({map:S}),X=D(),Q=D({polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),ct=(A,z,J)=>{let et=new Oe(A,z);return et.matrixAutoUpdate=!1,c&&(et.receiveShadow=!0,et.castShadow=!!J),l.add(et),et};ct(xe,C);let ht=f?new tf(l,e,i):null,ie=A=>ht?ht.soak(A):A;if(ct(b.done(),ie(D({map:M}))),ct(E.done(),f&&V?ie(D({map:S})):C),ct(T.done(),X),ct(Tt.done(),Q).renderOrder=2,ct(Pt.done(),new gn({map:w,opacity:f?.3:1,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),P.p.length){let A=Ti(Ei(64,64,(J,et)=>{J.clearRect(0,0,et,et),J.strokeStyle="rgba(196,203,209,.5)",J.lineWidth=1.2;for(let $=-64;$<128;$+=16)J.beginPath(),J.moveTo($,0),J.lineTo($+64,64),J.moveTo($+64,0),J.lineTo($,64),J.stroke();J.fillStyle="rgba(190,198,205,.9)",J.fillRect(0,0,64,3)}),!0,4),z=ct(P.done(),new gn({map:A,transparent:!0,depthWrite:!1,side:xn}));z.receiveShadow=!1,z.renderOrder=6}let Jt=ct(jt.done(),new Mn({opacity:.62,vertexColors:!0,map:_,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));Jt.renderOrder=2,Jt.visible=t.showLine!==!1;let kt=new rl(s.sun,s.sunI),U=new O(...s.dir).normalize();if(kt.position.copy(U).multiplyScalar(120),l.add(kt,kt.target),l.add(new il(s.hemi,s.gnd,s.hemiI)),c){kt.castShadow=!0,kt.shadow.mapSize.set(2048,2048);let A=kt.shadow.camera;A.left=A.bottom=-65,A.right=A.top=65,A.near=1,A.far=320,kt.shadow.bias=-6e-4,kt.shadow.normalBias=.05}let R=new Oe(new Gn(2600,24,14),new mn({side:An,depthWrite:!1,fog:!1,uniforms:{a:{value:new Yt(s.top)},b:{value:new Yt(s.low)},s:{value:U},k:{value:new Yt(s.sun)}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 a,b,s,k;varying vec3 d;void main(){vec3 n=normalize(d);float h=max(n.y,0.);vec3 c=mix(b,a,pow(min(h*1.7,1.),.62));float q=max(dot(n,s),0.);c+=k*(pow(q,900.)*1.5+pow(q,14.)*.16);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));R.renderOrder=-10,l.add(R);let K=new Ve;s.hill.forEach((A,z)=>{let J=Kt(A),et=1500+z*420,$=r==="hills"?200:120,st=r==="hills"?3.2:r==="coast"?.55:1,vt=Mt=>st*(40+z*70+62*Math.sin(Mt*3+z*2)*Math.sin(Mt*5+z)+34*Math.sin(Mt*11+z*4)+(r==="hills"?26:14)*Math.abs(Math.sin(Mt*23)));for(let Mt=0;Mt<$;Mt++){let Lt=Mt/$*6.2832,re=(Mt+1)/$*6.2832,ye=(Pe,Be)=>[Math.cos(Pe)*et,Be,Math.sin(Pe)*et];K.quad(ye(Lt,-20),ye(re,-20),ye(re,vt(re)),ye(Lt,vt(Lt)),J,null,W)}});let St=new Oe(K.done(),new Mn({vertexColors:!0,fog:!1,side:xn}));l.add(St),St.renderOrder=-8;let j=Ti(Ei(256,128,(A,z,J)=>{for(let et=0;et<70;et++){let $=40+Math.random()*176,st=82-Math.random()*46*(1-Math.abs($-128)/105),vt=7+Math.random()*20,Mt=A.createRadialGradient($,st,0,$,st,vt),Lt=200+Math.max(0,82-st)*1.2|0;Mt.addColorStop(0,`rgba(${Lt},${Lt},${Lt},.34)`),Mt.addColorStop(1,"rgba(255,255,255,0)"),A.fillStyle=Mt,A.fillRect(0,0,z,J)}}),!1),wt=new Ve;for(let A=0;A<(t.time==="overcast"?30:17);A++){let z=a()*6.283,J=1900,et=260+a()*a()*900,$=260+a()*420,st=$*(.2+a()*.12),vt=[Math.cos(z)*J,et,Math.sin(z)*J],Mt=[-Math.sin(z)*$,0,Math.cos(z)*$];wt.quad([vt[0]-Mt[0],et-st,vt[2]-Mt[2]],[vt[0]+Mt[0],et-st,vt[2]+Mt[2]],[vt[0]+Mt[0],et+st,vt[2]+Mt[2]],[vt[0]-Mt[0],et+st,vt[2]-Mt[2]],[1,1,1])}let At=new Oe(wt.done(),new Mn({map:j,color:s.cloud,transparent:!0,depthWrite:!1,fog:!1,side:xn,opacity:s.cloudO}));At.renderOrder=-9,l.add(At);let xt=new ue,gt=new En,Nt=new O,Zt=new O,k=new O(0,1,0),mt=new Yt,Et=(A,z,J,et)=>{if(!J.length)return null;let $=new zi(A,z,J.length);return J.forEach((st,vt)=>{$.setMatrixAt(vt,xt.compose(Nt.set(st.x,st.y||0,st.z),gt.setFromAxisAngle(k,st.r||0),Zt.set(st.s||1,st.sy||st.s||1,st.sz||st.s||1))),st.c&&$.setColorAt(vt,mt.set(st.c))}),$.computeBoundingSphere(),c&&($.castShadow=et,$.receiveShadow=!1),$.matrixAutoUpdate=!1,l.add($),$},Ft=Kt("#5b4636"),zt=new Ve,Ht=new Ve,pe=(A,z,J)=>{let et=A.p,$=A.c;for(let st=0;st<et.length;st+=3)if($[st]>.99){let vt=.42+.58*Math.max(0,Math.min(1,(et[st+1]-z)/(J-z)));$[st]=$[st+1]=$[st+2]=vt}return A},Rt=(A,z,J,et,$=1)=>{let st=new _r(A,$),vt=st.attributes.position;for(let Lt=0;Lt<vt.count;Lt++){let re=vt.getX(Lt),ye=vt.getY(Lt),Pe=vt.getZ(Lt),Be=1+.16*Math.sin(re*5.1+z*3)*Math.cos(ye*4.3+et)+.1*Math.sin(Pe*7+J);vt.setXYZ(Lt,re*Be,ye*Be*.86,Pe*Be)}let Mt=st.attributes.normal;for(let Lt=0;Lt<vt.count;Lt++){let re=Math.hypot(vt.getX(Lt),vt.getY(Lt),vt.getZ(Lt))||1;Mt.setXYZ(Lt,vt.getX(Lt)/re,vt.getY(Lt)/re,vt.getZ(Lt)/re)}return st.translate(z,J,et)};zt.add(new pn(.16,.3,1.8,5).translate(0,.9,0),Ft);for(let[A,z,J]of[[2,2.7,2.7],[1.7,2.6,4.2],[1.3,2.4,5.7],[.85,2.3,7.1]].slice(u?1:0))zt.add(new _a(A,z,8,1,!0).translate(0,J,0),[1,1,1]);pe(zt,1.2,8),Ht.add(new pn(.18,.36,2.6,6).translate(0,1.3,0),Ft);for(let A of[[1.9,0,4.1,0],[1.45,1.35,3.5,.5],[1.4,-1.2,3.7,.7],[1.35,.2,3.5,-1.3],[1.35,.3,5.4,.2]].slice(0,u?3:5))Ht.add(Rt(...A),[1,1,1]);pe(Ht,2.1,6.2);let we={country:1,town:.55,forest:1.9,coast:.5,hills:.95}[r],ne=[[],[]],Wt=(u?210:c?620:400)*we|0,Te=f?["#26382b","#223327","#2e4232","#293b2c"]:t.time==="dusk"?["#35574f","#2f4d4c","#40625a","#3a5a4a"]:t.time==="sunset"?["#7d7a3c","#6d7038","#94803f","#5f6a38"]:r==="forest"?["#3f6237","#34552f","#4d6d3c","#3c5a3a"]:["#567a37","#4a6d33","#688a40","#3f6233"],We=$t+74,oi=[],ec=r==="forest"?-1.5:-.1;for(let A=0;A<12e3&&ne[0].length+ne[1].length<Wt;A++){let z=bt-170+a()*(Dt-bt+340),J=Ut-170+a()*($t-Ut+340),et=a()<.62;if(et){let vt=a()*o|0,Mt=a()<.5?-1:1,Lt=g(vt,Mt*((Mt>0?n.lr[vt]:n.ll[vt])+7+a()*a()*60),0);z=Lt[0],J=Lt[2]}if(r==="coast"&&J>We-26||!et&&Math.sin(z*.021+2)+Math.sin(J*.024+1)+Math.sin((z+J)*.012)<ec+a()*.8||v(z,J)<18.5)continue;let st=r==="forest"||r==="hills"?a()<.82:Math.sin(z*.006)+Math.cos(J*.007)>.7;ne[st?0:1].push({x:z,z:J,r:a()*6.28,s:.85+a()*.8,c:Te[a()*4|0]})}let ir=(A,z,J)=>ne.forEach((et,$)=>{ne[$]=et.filter(st=>(st.x-A)**2+(st.z-z)**2>J*J)}),bf=Ei(128,128,(A,z)=>{A.fillStyle="#fff",A.fillRect(0,0,z,z);for(let J=0;J<3;J++)for(let et=0;et<3;et++)A.fillStyle="#4b5a70",A.fillRect(15+et*39,12+J*40,20,25),A.fillStyle="#e9e6dc",A.fillRect(12+et*39,37+J*40,26,3)}),nc=Ei(128,128,(A,z)=>{A.fillStyle="#000",A.fillRect(0,0,z,z),A.fillStyle="#ffce7a",[[0,0],[2,0],[1,1],[2,1],[0,2]].forEach(([J,et])=>A.fillRect(15+J*39,12+et*40,20,25))}),ic={country:16,town:120,forest:5,coast:34,hills:10}[r]*(u?.5:1),qn=[];for(let A=0;A<4e3&&qn.length<ic;A++){let z=a()*o|0,J=a()<.5?-1:1,et=J>0?n.lr[z]:n.ll[z],$=r==="town"?et+9+a()*5:34+a()*26,st=g(z,J*$,0),vt=7+a()*4;r==="town"&&(z*n.ds<70||z*n.ds>n.len-110)||r==="coast"&&st[2]>We-20||v(st[0],st[2])<(r==="town"?et+6.5:30)||qn.some(Mt=>(Mt.x-st[0])**2+(Mt.z-st[2])**2<150)||(qn.push({x:st[0],z:st[2],r:Math.atan2(n.tx[z],n.tz[z]),s:vt,sy:r==="town"?8+a()*6:5+a()*4,sz:vt+2,c:(r==="coast"?["#eae6da","#f0ece2","#dfe3e2","#e9dcc6"]:["#cdb893","#bd8f76","#cfc6b3","#a9907a","#c9ad78","#b7a99a"])[a()*4|0]}),ir(st[0],st[2],9))}let ao=new Re(1,1,1).translate(0,.5,0),sc=new _a(.82,.5,4,1).rotateY(Math.PI/4).translate(0,.25,0);Et(ao,new gn({map:Ti(bf,!1),emissive:"#ffffff",emissiveMap:Ti(nc,!1),emissiveIntensity:s.lit}),qn,!0),Et(sc,new gn({flatShading:!0}),qn.map(A=>({...A,y:A.sy,sy:6,c:["#8e4636","#7a3f35","#54565c"][A.s*7%3|0]})),!0);let Qi=new Ve,sr=[],rc=Kt("#9fa2a4"),Yn=Kt("#4c535c"),rr=Kt("#d5d9dc"),oo=(A,z,J)=>{let et=Math.max(n.lr[A],n.ll[A]);if(n.h[A]>.3)return;let $=g(A,z*(et+10),0);if(v($[0],$[2])<15)return;let st=g(A,z*(et+19),0);if(v(st[0],st[2])<21)return;let vt=new ue().makeRotationY(Math.atan2(z*-n.tz[A],z*n.tx[A])).setPosition(...g(A,z*(et+3),0)),Mt=new O;for(let Lt=0;Lt<6;Lt++){Qi.box(0,.7+Lt*.75,Lt*1.5,J,1.4+Lt*1.5>0?.75:0,1.6,rc,vt);for(let re=0;re<J/.85;re++)a()<(u?.4:.78)&&(Mt.set(-J/2+.5+re*.85,1.05+Lt*.75,Lt*1.5).applyMatrix4(vt),sr.push({x:Mt.x,y:Mt.y,z:Mt.z,r:Math.atan2(z*-n.tz[A],z*n.tx[A]),s:.9+a()*.25,c:["#b3282e","#d8dadb","#28406e","#d9a520","#2e2f34","#e2e0d6","#7b8a94","#c8622d"][a()*8|0]}))}Qi.box(0,2.2,9.4,J,4.4,.3,Yn,vt),Qi.box(0,9,5,J+2,.3,11,rr,vt);for(let Lt=0;Lt<=4;Lt++)Qi.box(-J/2+Lt*J/4,5.6,9.4,.3,6.8,.3,Yn,vt);ir($[0],$[2],J*.7+6)};oo((o-Math.round(26/n.ds))%o,-1,58),oo((o-Math.round(30/n.ds))%o,1,40);{let A=[...n.v.keys()].sort((J,et)=>n.v[J]-n.v[et]),z=[0];for(let J of A){if(z.length>4)break;z.some(et=>Math.min(Math.abs(et-J),o-Math.abs(et-J))*n.ds<160)||(z.push(J),oo((J+o-12)%o,m[J]>0?-1:1,30))}}Qi.p.length&&ct(Qi.done(),X,!0);let Gr=new Ve;Gr.box(0,.4,0,.5,.8,.35,[1,1,1]),Gr.add(new _r(.2,0).translate(0,1,0),Kt("#e8b48c"));let lo={value:0},ac=D();ac.onBeforeCompile=A=>{A.uniforms.uT=lo,A.vertexShader=`uniform float uT;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y+=max(0.,sin(uT*7.+instanceMatrix[3][0]*1.7+instanceMatrix[3][2]))*.22;`)},Et(Gr.done(),ac,sr,!1);let ws=new Ve,Vr=Math.max(n.ll[0],n.lr[0])+.9,Ci=new ue().makeRotationY(Math.atan2(n.tx[0],n.tz[0])).setPosition(...g(0,0,0)),I=7;for(let A of[-1,1])ws.box(A*Vr,3.9,I,.5,7.8,.5,Yn,Ci);for(let A of[7.2,8.9])for(let z of[-.45,.45])ws.box(0,A,I+z,Vr*2+.5,.14,.14,Yn,Ci);for(let A=0;A<Vr;A++){let z=-Vr+1+A*2;ws.box(z,8.05,I,.1,1.7,.1,Yn,Ci),ws.add(new Re(.09,2.55,.09).rotateZ(A&1?.87:-.87).translate(z+1,8.05,I-.45).applyMatrix4(Ci),Yn)}ws.box(0,6.1,I-.05,6.4,.9,.35,Kt("#22242b"),Ci),ct(ws.done(),X,!0);let G=new Oe(new bn(9.5,1.5),new Mn({map:Ti(Ei(1024,134,(A,z,J)=>{A.fillStyle="#123a8c",A.fillRect(0,0,z,J),A.fillStyle="#ffffff",A.font='700 104px "Barlow Condensed",sans-serif',A.textAlign="center",A.textBaseline="middle",A.fillText(t.name,z/2,J/2+8,z-60)}),!1)}));G.applyMatrix4(new ue().makeRotationY(Math.PI)),G.position.set(0,8.05,I-.56),G.updateMatrix(),G.applyMatrix4(Ci),l.add(G);let ot=new zi(new gr(.36,16).rotateY(Math.PI),new Mn,5);for(let A=0;A<5;A++)ot.setMatrixAt(A,xt.makeTranslation((A-2)*-1.15,6.1,I-.26).premultiply(Ci)),ot.setColorAt(A,mt.set("#3b1d22"));l.add(ot),ot.computeBoundingSphere();let tt=new Ve,it=Kt("#1f2a36"),Ot=Kt("#d9dcdd"),Qt=Kt("#123a8c"),Bt=(A,z,J)=>new ue().makeRotationY(Math.atan2(z*-n.tz[A],z*n.tx[A])).setPosition(...g(A,z*J,0)),Xt=(o-Math.round(14/n.ds))%o;for(let A of[84,60,36]){let z=n.lr[Xt]+12;if(![-.5,-.25,0,.25,.5].every(st=>{let vt=new O(st*A,0,6).applyMatrix4(Bt(Xt,1,z));return v(vt.x,vt.z,1)>n.lr[Xt]+5})||r==="none")continue;let et=Bt(Xt,1,z),$=(...st)=>tt.box(...st,et);$(0,2,5,A,4,10,Ot),$(0,5.6,5.4,A-2,3.2,9,it),$(0,7.5,4.6,A+3,.5,12.5,Ot),$(0,4.1,-.6,A,.3,2.4,Qt);for(let st=0;st<A/6-1;st++){let vt=-A/2+6+st*6;$(vt,1.6,-.03,4.2,3,.2,it),$(vt+3,5.6,.85,.25,3.2,.2,Ot)}$(-A/2+6,10,6,8,5,7,Ot),$(-A/2+6,10.8,6,8.3,2,7.3,it),$(-A/2+6,12.8,6,9.2,.4,8.2,Qt);for(let st=0;st<A/9;st++)$(-A/2+5+st*9,.7,-7.5,1.6,1.4,.5,st&1?Qt:Ot);{let st=new O(0,0,5).applyMatrix4(et);ir(st.x,st.z,A*.56+4)}break}let le=[];if(f)for(let A=0,z=0;A<o-4;A+=p,z++){let J=z&1?1:-1,et=(J>0?n.lr[A]:n.ll[A])+1.2,$=Bt(A,J,et),st=new O(0,0,3).applyMatrix4($);if(!(v(st.x,st.z,1)<et-1)){tt.box(0,6.5,.6,.24,13,.24,Yn,$),tt.box(0,13,0,3.6,.9,.2,Kt("#3b3f45"),$);for(let vt of[-1.2,0,1.2])le.push(new O(vt,13,-.35).applyMatrix4($))}}else if(r==="town"||t.time==="dusk")for(let A=6;A<o;A+=Math.round(42/n.ds)){let z=(A/14|0)&1?1:-1,J=(z>0?n.lr[A]:n.ll[A])+.9,et=Bt(A,z,J);n.h[A]>.3||(tt.box(0,3.6,0,.16,7.2,.16,Yn,et),tt.box(0,7.2,-1.1,.14,.12,2.4,Yn,et),le.push(new O(0,7.1,-2.1).applyMatrix4(et)))}let me=[],De=Kt("#e0661f"),oe=[];for(let[A,z]of n.cn){let J=z>0?-1:1;if(Math.abs(m[A])<1/85||n.h[A]>.3)continue;for(let vt=-7;vt<=7;vt++){let Mt=(A+vt+o)%o,Lt=(J>0?n.lr[Mt]:n.ll[Mt])-.42;if(!(Lt<6.5+1.6))for(let re=0;re<3;re++){let ye=g(Mt,J*Lt,.02+re*.27);me.push({x:ye[0],y:ye[1],z:ye[2],c:vt+8>>1&1?"#26272b":re===1?"#c4242f":"#e6e4de"},{x:ye[0]+n.tx[Mt]*1.1,y:ye[1],z:ye[2]+n.tz[Mt]*1.1,c:vt+8>>1&1?"#26272b":re===1?"#c4242f":"#e6e4de"})}}let et=(A+11)%o,$=(J>0?n.lr[et]:n.ll[et])+2.4,st=Bt(et,J,$);v(...[0,2].map(vt=>g(et,J*$,0)[vt]),1)>6.5+3&&n.h[et]<.3&&(tt.box(0,1.2,0,2.2,2.4,1.8,De,st),tt.box(0,1.6,-.92,1.5,.8,.05,it,st))}if(me.length&&Et(new pn(.42,.42,.26,9).translate(0,.13,0),new gn,me,!0),tt.p.length&&ct(tt.done(),X,!0),le.length&&s.lit>.5){let A=new Ue().setFromPoints(le),z=Ti(Ei(64,64,(et,$)=>{let st=et.createRadialGradient(32,32,0,32,32,32);st.addColorStop(0,"rgba(255,240,205,1)"),st.addColorStop(f?.07:.2,f?"rgba(235,240,255,.3)":"rgba(255,214,140,.6)"),f&&st.addColorStop(.35,"rgba(210,225,255,.06)"),st.addColorStop(1,f?"rgba(200,220,255,0)":"rgba(255,200,120,0)"),et.fillStyle=st,et.fillRect(0,0,$,$)}),!1),J=new Ls(A,new Ps({map:z,size:f?5.5:6,color:f?new Yt(2.1,2.3,2.6):"#ffffff",fog:!f,transparent:!0,depthWrite:!1,blending:cs}));J.layers.enable(1),J.renderOrder=7,l.add(J)}let Ee=t.cars.filter(A=>!A.bot).concat(t.cars.filter(A=>A.bot)).slice(0,5),qe=16,He=Ti(Ei(u?512:1024,u?1024:2048,(A,z,J)=>{let et=J/qe;for(let $=0;$<qe;$++){let st=$*et;if($>=13){A.fillStyle="#f2f0ea",A.fillRect(0,st,z,et),A.fillStyle="#17181c",A.font=`800 ${et*.95}px "Barlow Condensed",sans-serif`,A.textAlign="center",A.textBaseline="middle",A.fillText(["150","100","50"][$-13],z/8,st+et*.56,z/4-10);continue}let vt=$<8?KS[$]:[Ee[($-8)%Ee.length].name.toUpperCase(),Ye[Ee[($-8)%Ee.length].color],"#17181c"];A.fillStyle=vt[1],A.fillRect(0,st,z,et),A.fillStyle=vt[2],A.font=`800 ${et*.74}px "Barlow Condensed",sans-serif`,A.textAlign="center",A.textBaseline="middle",A.fillText(vt[0],z/2,st+et*.55,z-40)}}),!1,8),ke=new Ve,un=(A,z,J,et,$=1)=>{let st=new bn(z,J).applyMatrix4(et),vt=st.attributes.uv;for(let Mt=0;Mt<4;Mt++)vt.setXY(Mt,vt.getX(Mt)*$,1-(A+1-vt.getY(Mt))/qe);ke.add(st,[1,1,1])},te=(A,z,J)=>{A=(A+o)%o;let et=(z>0?n.lr[A]:n.ll[A])+.55,$=g(A,z*et,0);n.h[A]>.3||v($[0],$[2],1)<et-1.2||un(J,7.6,.95,new ue().makeRotationY(Math.atan2(z*-n.tz[A],z*n.tx[A])+Math.PI).setPosition($[0],1.36,$[2]))},fn=Math.round(8/n.ds),Fe=a()*8|0;for(let A=-10;A<9;A++)te(A*fn,-1,(Fe+(A+10>>1))%8),Math.abs(A)>5&&te(A*fn,1,(Fe+A+12)%13);for(let[A,z]of n.cn)for(let J=-3;J<=3;J++)te(A+6+J*fn,z>0?-1:1,(Fe+A+(J>>1)+9)%13);for(let A=0;A<o;A++)if(n.brake[A]&&!n.brake[(A+1)%o]){let z=A;for(;n.brake[(z-1+o)%o]&&A-z<80;)z--;if(n.v[(z+o)%o]-n.v[A]<16)continue;[150,100,50].forEach((J,et)=>{let $=((A-Math.round(J/n.ds))%o+o)%o,st=1,vt=n.lr[$]-.5,Mt=g($,st*vt,0),Lt=new ue().makeRotationY(Math.atan2(n.tx[$],n.tz[$])+Math.PI).setPosition(Mt[0],Mt[1]+1.55,Mt[2]);un(13+et,1.5,1.05,Lt,.25)})}if(ke.p.length){let A=new Oe(ke.done(),new gn({map:He,side:xn}));A.matrixAutoUpdate=!1,A.receiveShadow=c,l.add(A)}if(r==="coast"){let A=new Oe(new bn(4200,46).rotateX(-Math.PI/2).translate(ee,-.045,We+6),new gn({color:f?"#3c3b3b":h?"#6f6d70":"#cdb98c",map:S}));A.geometry.attributes.uv.array.forEach((et,$,st)=>{st[$]=et*($&1?3:280)});let z=new Oe(new bn(4200,2e3).rotateX(-Math.PI/2).translate(ee,-.03,We+1024),new tl({color:s.sea,shininess:90,specular:"#9fb4bd"}));l.add(A,z);let J=new Ve;for(let et=0;et<9;et++){let $=bt-120+a()*(Dt-bt+240),st=We+90+a()*240,vt=new ue().makeRotationY(a()*6).setPosition($,0,st);J.box(0,.5,0,2.2,1.2,7,L,vt),J.box(0,5,0,.15,9,.15,Yn,vt);let Mt=new O(0,1.4,.3).applyMatrix4(vt),Lt=new O(0,9,.2).applyMatrix4(vt),re=new O(0,1.4,3.4).applyMatrix4(vt);for(let ye of[[Mt,Lt,re],[Mt,re,Lt]])J.tri(...ye.map(Pe=>Pe.toArray()),[0,.4,.9],Kt("#f3efe4"),[0,0],[0,0],[0,0])}ct(J.done(),X)}if(r==="hills"||r==="coast"){let A=[];for(let z=0;z<900&&A.length<(u?40:110);z++){let J=bt-140+a()*(Dt-bt+280),et=Ut-140+a()*($t-Ut+280);if(v(J,et)<21||r==="coast"&&Math.abs(et-We)>22)continue;let $=.8+a()*a()*(r==="hills"?7:2.5);A.push({x:J,z:et,y:$*.2,r:a()*6,s:$,sy:$*(.6+a()*.5),sz:$,c:["#86827a","#77756f","#97917f"][a()*3|0]})}Et(new _r(1,0),new gn({flatShading:!0}),A,!0)}if(r==="country"){let A=[];for(let z=0;z<400&&A.length<34;z++){let J=bt-60+a()*(Dt-bt+120),et=Ut-60+a()*($t-Ut+120);v(J,et)<26||A.push({x:J,z:et,r:a()*6,c:"#c9ad62"})}Et(new pn(.75,.75,1.3,12).rotateZ(Math.PI/2).translate(0,.75,0),new gn,A,!0)}if(ne.forEach((A,z)=>Et((z?Ht:zt).done(),D(),A,!0)),ht){kt.layers.enable(1),l.traverse(A=>{(A.isLight||A.isMesh||A.isPoints||A.isInstancedMesh)&&A!==ht.rain&&A.layers.enable(1)});for(let A of l.children)(A.geometry===xe||A.renderOrder===2||A.renderOrder===6)&&A.layers.disable(1);l.children.forEach(A=>{(A.material?.map===M||A.material?.map===w||A.material?.map===S)&&A.layers.disable(1)})}let Ii=-1;return{scene:l,sun:kt,pal:s,aid:Jt,wet:ht,follow(A,z){if(R.position.set(z.position.x,0,z.position.z),St.position.set(z.position.x*.9,0,z.position.z*.9),At.position.copy(R.position),c){let J=.0634765625,et=Math.round(A.x/J)*J,$=Math.round(A.z/J)*J;kt.target.position.set(et,A.y,$),kt.position.set(et+U.x*150,A.y+U.y*150,$+U.z*150)}},time(A){lo.value=A},lights(A){if(A!==Ii){Ii=A;for(let z=0;z<5;z++)ot.setColorAt(z,mt.set(A===9?"#46f08c":z<A?"#ff2a3c":"#3b1d22"));ot.instanceColor.needsUpdate=!0}},shadows(A){kt.castShadow=A&&c},dispose(){ht?.dispose(),l.traverse(A=>{if(A.geometry?.dispose(),A.material){for(let z of["map","emissiveMap"])A.material[z]?.dispose();A.material.dispose()}A.shadow?.map?.dispose(),A.isInstancedMesh&&A.dispose()})}}}var $e=(n,t,e)=>new O(n,t,e),Ja=2.7,vs=5.2,Sn=1024,Up=[0,300],Ys=740,wx=236,Bl=150,Ex={c:690,a:770,k:850,w:930},QS=985;function Ji(n,t,e){let i=n.map(f=>[f[0],f[1],f[2],f[3],f[4]??.7,f[5]??0]),s=[],r=(f,h,d,p,x)=>.5*(2*h+(d-f)*x+(2*f-5*h+4*d-p)*x*x+(3*h-f-3*d+p)*x**3);for(let f=0;f<i.length-1;f++)for(let h=0;h<e;h++){let d=[i[Math.max(0,f-1)],i[f],i[f+1],i[Math.min(i.length-1,f+2)]];s.push(i[0].map((p,x)=>r(d[0][x],d[1][x],d[2][x],d[3][x],h/e)))}s.push(i[i.length-1]);let a=[],o=[],l=s[0][0]<s[s.length-1][0];for(let[f,h,d,p,x,g]of s)for(let m=0;m<t;m++){let v=m/t*6.283185,y=Math.cos(v),M=Math.sin(v);a.push(g+Math.sign(y)*Math.abs(y)**x*h,(d+p)/2+Math.sign(M)*Math.abs(M)**x*(p-d)/2,f)}let c=(f,h,d)=>l?o.push(f,h,d):o.push(f,d,h);for(let f=0;f<s.length-1;f++)for(let h=0;h<t;h++){let d=f*t+h,p=f*t+(h+1)%t;c(d,p,d+t),c(p,p+t,d+t)}for(let[f,h]of[[0,!0],[s.length-1,!1]]){let d=s[f],p=a.length/3;a.push(d[5],(d[2]+d[3])/2,d[0]);for(let x=0;x<t;x++){let g=f*t+x,m=f*t+(x+1)%t;h?c(p,m,g):c(p,g,m)}}let u=new Ue;return u.setAttribute("position",new he(a,3)),u.setIndex(o),u.computeVertexNormals(),u}var Sx=[[0,0],[.04,.055],[.16,.1],[.38,.105],[.68,.06],[1,.008],[1,-.004],[.62,.004],[.3,-.012],[.08,-.03]];function Pr(n){let t=[],e=[],i=Sx.length;for(let[a,o,l,c,u]of n){let f=Math.sin(u),h=Math.cos(u);for(let[d,p]of Sx)t.push(a,o+(p*-1*h+d*f)*c,l-(d*h+p*f)*c)}for(let a=0;a<n.length-1;a++)for(let o=0;o<i;o++){let l=a*i+o,c=a*i+(o+1)%i;e.push(l,c,l+i,c,c+i,l+i)}for(let[a,o]of[[0,1],[n.length-1,0]])for(let l=1;l<i-1;l++)o?e.push(a*i,a*i+l+1,a*i+l):e.push(a*i,a*i+l,a*i+l+1);let s=new Ue;s.setAttribute("position",new he(t,3)),s.setIndex(e);let r=s.toNonIndexed();return r.computeVertexNormals(),r}function Lr(n,t,e,i,s){let r=t.clone().sub(n),a=r.length();r.normalize();let o=$e(0,0,1).addScaledVector(r,-r.z).normalize(),l=o.clone().cross(r);return new pn(1,1,a,s,1).scale(e,1,i).applyMatrix4(new ue().makeBasis(o,r,l).setPosition(n.clone().add(t).multiplyScalar(.5)))}var Lp=(n,t,e,i)=>new Sa(new xr(n),e,t,i);function Ki(n,t,e,i=0){let s=new os(n.map(([a,o])=>new yt(a,o))),r=new ba(s,{depth:e,bevelEnabled:!1,curveSegments:6});if(r.rotateY(-Math.PI/2),r.translate(t+e/2,0,0),i){let a=r.attributes.position;for(let o=0;o<a.count;o++)a.setX(o,a.getX(o)+(a.getY(o)-n[0][1])*i)}return r.computeVertexNormals(),r}function tw(n,t,e){let i=new os(n.map(([r,a])=>new yt(r,-a))),s=new ba(i,{depth:e,bevelEnabled:!1});return s.rotateX(-Math.PI/2),s.translate(0,t,0),s}var Dp={};function ef(n){if(Dp[n])return Dp[n];let t=new Ve,e=new Ve,i=n?28:14,s=n?5:2,r=n?10:6,a=Kt("#0d0e11"),o=Kt("#1b1d21"),l=Kt("#2a2d33"),c=Kt("#8f959d"),u=Kt("#050608"),f=Kt("#a8874a"),h=(y,M)=>{y=y.index?y.toNonIndexed():y;let w=y.attributes.position.array,S=y.attributes.normal.array,_=new Float32Array(w.length/3*2);for(let b=0;b<w.length;b+=9){let E=0,T=0;for(let L=0;L<9;L+=3)E+=S[b+L],T+=S[b+L+1];let P=Math.abs(E)>Math.abs(T)*.8?Math.sign(E):0;for(let L=0;L<9;L+=3){let N=w[b+L],B=w[b+L+1],H=w[b+L+2],nt=(b+L)/3*2,Y,lt;M?(Y=Ex[M]/Sn,lt=QS):P?(Y=P>0?(Ja-H)/vs:(H+vs-Ja)/vs,lt=(P>0?Up[0]:Up[1])+298-B*wx):(Y=(H+vs-Ja)/vs,lt=Ys-N*Bl),_[nt]=Math.min(.999,Math.max(.001,Y)),_[nt+1]=1-lt/Sn}}y.setAttribute("uv",new Je(_,2)),t.add(y,[1,1,1])},d=y=>{for(let M of[-1,1])y(M)},p=(y,M)=>e.add(y,M);h(Ji([[2.56,.05,.255,.315,.8],[2.5,.1,.235,.345,.75],[2.3,.135,.235,.385,.7],[1.95,.175,.24,.445,.62],[1.55,.215,.22,.52,.55],[1.1,.27,.19,.6,.52],[.72,.315,.165,.655,.5],[.4,.35,.15,.68,.5],[0,.375,.14,.7,.52],[-.45,.375,.14,.76,.56],[-.95,.33,.15,.74,.62],[-1.45,.22,.2,.62,.7],[-1.95,.1,.29,.47,.8]],i,s)),h(Ji([[-.5,.135,.72,1.12,.8],[-.62,.165,.66,1.135,.78],[-.85,.19,.56,1.09,.74],[-1.15,.175,.5,.99,.74],[-1.5,.125,.46,.85,.78],[-1.85,.075,.43,.7,.85],[-2.08,.045,.42,.58,.9]],i,s)),p(Ji([[-.555,.105,.86,1.095,.85],[-.47,.118,.845,1.108,.85]],i,1),a),p(Ji([[-.5,.09,.87,1.08,.85],[-.462,.1,.86,1.09,.85]],i,1),u),h(Ki([[-.82,1.05],[-1,1.12],[-1.85,1],[-2.02,.93],[-2,.55],[-1.4,.78]],0,.016)),p(new Re(.2,.045,.09).translate(0,1.165,-.6),f),p(new Re(.03,.06,.05).translate(0,1.13,-.6),o),p(Lr($e(0,.5,1.62),$e(0,.6,1.64),.008,.008,5),c),p(Lr($e(0,.6,1.64),$e(0,.6,1.72),.006,.006,5),c),p(Lr($e(.09,.62,.98),$e(.09,.74,.95),.004,.004,4),a),d(y=>{h(Ji([[.5,.2,.4,.635,.6,y*.56],[.44,.235,.36,.66,.56,y*.56],[.2,.275,.28,.672,.55,y*.565],[-.2,.29,.22,.66,.58,y*.555],[-.65,.26,.18,.6,.62,y*.51],[-1.1,.19,.16,.47,.7,y*.42],[-1.5,.1,.16,.32,.8,y*.32],[-1.72,.05,.17,.25,.9,y*.27]],i,s)),p(Ji([[.46,.17,.43,.615,.62,y*.56],[.512,.182,.417,.622,.62,y*.56]],i,1),u);for(let E of[-.06,.06])p(new Re(.012,.17,.02).translate(y*.56+E,.52,.512),o);if(n)for(let E=0;E<7;E++)p(new Re(.17,.012,.035).rotateX(-.5).rotateZ(-y*.1).translate(y*(.55-E*.006),.672-E*.013,-.12-E*.085),a);p(tw([[0,.62],[y*.34,.62],[y*.56,.5],[y*.76,.3],[y*.8,.02],[y*.79,-.55],[y*.74,-.8],[y*.8,-.95],[y*.74,-1.12],[y*.56,-1.2],[y*.5,-1.95],[0,-1.95]].sort(()=>0),.085,.022),o),p(new Re(.05,.008,1.25).rotateZ(y*.5).translate(y*.815,.125,-.3),l);for(let E of[.15,-.25,-.65])p(new Re(.05,.03,.02).translate(y*.795,.108,E),l);for(let E=0;E<4;E++)p(Ki([[.72-E*.05,.09],[.6-E*.05,.24-E*.018],[.36-E*.04,.2-E*.012],[.24,.09]],y*(.42+E*.1),.01,y*.28),o);h(Ki([[.62,.1],[.7,.26],[.5,.34],[.28,.3],[.3,.1]],y*.79,.012,y*.1),"k"),h(Ji([[.45,.1,.765,.855,.6,y*.66],[.5,.112,.755,.865,.62,y*.66],[.56,.1,.765,.855,.7,y*.655],[.6,.05,.79,.835,.8,y*.65]],n?16:10,2),"a"),p(new Re(.18,.076,.006).translate(y*.66,.81,.446),Kt("#a9bccb")),p(Lr($e(y*.56,.79,.53),$e(y*.33,.66,.55),.035,.006,6),o),p(Lr($e(y*.7,.77,.52),$e(y*.66,.66,.3),.03,.006,6),o);let M=(E,T,P=.034,L=.009)=>p(Lr($e(y*E[0],E[1],E[2]),$e(y*T[0],T[1],T[2]),P,L,r),o),w=[.68,.47,1.62],S=[.7,.21,1.62],_=[.62,.52,-1.5],b=[.64,.2,-1.5];M([.2,.5,1.86],w),M([.24,.53,1.36],w),M([.19,.27,1.9],S),M([.25,.24,1.3],S),M([.22,.47,1.5],[.68,.25,1.6],.016,.011),M([.18,.4,1.8],[.7,.39,1.76],.022,.008),M([.2,.57,-1.1],_),M([.1,.55,-1.72],_),M([.27,.24,-1.02],b),M([.12,.27,-1.75],b),M([.18,.38,-1.42],[.62,.48,-1.44],.016,.011),M([.08,.34,-1.5],[.62,.35,-1.5],.024,.02),M([.1,.31,-1.86],[.64,.33,-1.7],.02,.008);for(let[E,T,P]of[[.745,1.62,.215],[.7,-1.5,.22]])p(new pn(P,P*.94,.16,n?24:12).rotateZ(Math.PI/2).translate(y*E,.345,T),o),p(Ki([[T+.12,.24],[T+.2,.34],[T+.14,.5],[T-.02,.53],[T-.1,.4],[T-.06,.22]],y*(E-.1),.02),l);if(h(Ki([[2.62,.1],[2.6,.2],[2.42,.3],[2.12,.335],[2.06,.3],[2.08,.1]],y*.955,.014,y*.12)),p(new Re(.13,.01,.5).translate(y*.92,.1,2.33),o),p(Ki([[2.5,.22],[2.3,.34],[2.14,.35],[2.2,.25]],y*.99,.01,y*.5),o),h(Ki([[-1.9,.98],[-1.86,1.12],[-1.92,1.2],[-2.42,1.23],[-2.47,1.16],[-2.47,.84],[-2.36,.62],[-2.3,.36],[-2.16,.34],[-2.06,.66],[-1.98,.82]],y*.69,.02)),n)for(let E=0;E<4;E++)p(new Re(.026,.008,.13).rotateX(.25).translate(y*.69,1.16-E*.035,-2.38),a);p(Lr($e(y*.1,.72,.06),$e(y*.17,.66,-.12),.045,.045,8),Kt("#23252b")),p(new Gn(.042,8,6).translate(y*.105,.735,.1),Kt("#e8e6df")),p(Ji([[-.36,.1,.6,.74,.9,y*.16],[-.12,.11,.56,.7,.9,y*.15]],10,1),Kt("#23252b")),p(new Re(.035,.012,.2).rotateX(-.35).translate(y*.08,.742,-.13),f)});{let y=[];for(let S=0;S<=24;S++){let _=S/24*6.2832,b=Math.cos(_),E=Math.sin(_);y.push($e(E*.245*(b>0?1-.28*b:1),.7-.03*b,.1+b*(b>0?.5:.42)))}let M=new os(y.map(S=>new yt(S.x,-S.z)));p(new jo(M).rotateX(-Math.PI/2).translate(0,.709,0),u),p(new Sa(new xr(y.slice(0,24),!0),n?40:20,.022,6),a);let w=[];for(let S=0;S<=10;S++){let _=(S/10-.5)*3.5+Math.PI;w.push($e(Math.sin(_)*.235,.755,.06+Math.cos(_)*.4))}if(p(Lp(w,.05,n?24:12,8),Kt("#1f2126")),p(new Re(.2,.11,.025).rotateX(-.5).translate(0,.725,.235),o),p(new Re(.085,.05,.004).rotateX(-.5).translate(0,.735,.218),Kt("#58c8ff")),n)for(let[S,_,b]of[[-.07,.75,"#ff4b4b"],[.07,.75,"#3ddc84"],[-.07,.71,"#ffd21f"],[.07,.71,"#4ea1ff"]])p(new Gn(.008,6,5).translate(S,_,.21),Kt(b));h(new Gn(.152,n?28:14,n?20:10).scale(.95,1.04,1.14).translate(0,.87,-.12),"a"),p(new Gn(.156,n?28:14,8,0,6.2832,1.22,.46).scale(.95,1.04,1.14).translate(0,.872,-.118),Kt("#101824")),h(new yr(.149,.008,6,n?28:14).rotateX(Math.PI/2).scale(.95,1,1.14).translate(0,.945,-.12),"c"),p(new Re(.05,.015,.05).translate(0,1.03,-.17),a)}{let y=w=>[$e(w*.3,.75,-.5),$e(w*.33,.9,-.36),$e(w*.325,.985,-.12),$e(w*.27,.995,.16),$e(w*.14,.985,.4)],M=[...y(-1),$e(0,.98,.47),...y(1).reverse()];p(Lp(M,.033,n?60:26,n?12:7),l),p(Ji([[.5,.03,.93,1,.9],[.62,.024,.78,.9,.9],[.72,.022,.66,.8,.9]],10,2),l),h(Lp([$e(-.17,1.012,.36),$e(0,1.014,.455),$e(.17,1.012,.36)],.016,12,6),"w")}let x=[-1,-.82,-.6,-.36,-.16,0,.16,.36,.6,.82,1],g=(y,M,w,S,_,b,E)=>x.filter(T=>b?Math.abs(T)>=b:!0).map(T=>{let P=Math.abs(T),L=Math.max(0,1-P/.36);return[T*.95,y+_*Math.sin(Math.PI*Math.min(1,P*1.02))*.6+L*.02,M-P*E,w*(1-.25*L-.15*P),S*(1-.4*L)]}),m=(y,M,w,S,_,b,E,T)=>{let P=g(y,M,w,S,_,b,E);if(!b)return h(Pr(P),T);let L=P.length/2;h(Pr(P.slice(0,L)),T),h(Pr(P.slice(L)),T)};m(.125,2.68,.3,.06,.035,0,.1,"k"),m(.165,2.5,.2,.24,.05,0,.1),m(.215,2.37,.165,.42,.06,.16,.09,"a"),m(.27,2.27,.13,.6,.06,.16,.08);for(let y of[-.085,.085])h(Ki([[2.52,.16],[2.5,.28],[2.28,.28],[2.36,.15]],y,.012),"k");let v=(y,M,w,S,_)=>[-1,-.88,-.6,-.25,0,.25,.6,.88,1].map(b=>[b*.69,y-_*(1-Math.abs(b)**3),M,w,S]);p(Pr(v(1,-1.93,.34,.16,.045)),o),p(Pr(v(.5,-1.98,.2,.3,.03)),o),p(Pr(v(.58,-2.12,.15,.55,.03)),o);for(let y of[-.09,.09])p(Ki([[-1.86,.5],[-1.9,.95],[-1.98,1.11],[-2.12,1.12],[-2.13,1.08],[-2.02,1.06],[-1.97,.92],[-1.98,.5]],y,.014),l);p(new Go(.022,.12,4,8).rotateX(Math.PI/2).translate(0,1.13,-2.12),l);{let y=[[-1.5,.095],[-1.8,.14],[-2.05,.23],[-2.24,.34]];for(let M=0;M<3;M++){let[w,S]=y[M],[_,b]=y[M+1];e.quad([-.52,S,w],[.52,S,w],[.52,b,_],[-.52,b,_],o),e.quad([-.52,b,_],[.52,b,_],[.52,S,w],[-.52,S,w],o)}for(let M of[-.52,-.36,-.2,.2,.36,.52])p(Ki([[-1.5,.085],[-1.8,.13],[-2.05,.22],[-2.24,.33],[-2.24,.2],[-1.9,.1]],M,.012),l)}p(new pn(.062,.072,.34,n?20:10,1,!0).rotateX(Math.PI/2-.12).translate(0,.6,-2.08),f),p(new pn(.055,.055,.02,n?20:10).rotateX(Math.PI/2-.12).translate(0,.61,-2.16),u),p(Ji([[-1.9,.07,.3,.43,.7],[-2.2,.06,.3,.4,.6]],12,1),l),p(new Re(.11,.15,.03).translate(0,.35,-2.205),a);{let y=Pr(v(1.09,-2.2,.24,.62,.03)),M=y.attributes.position,w=y.attributes.normal,S=y.attributes.uv=new Je(new Float32Array(M.count*2),2);for(let _=0;_<M.count;_++){let b=_-_%3,E=w.getZ(b)+w.getZ(b+1)+w.getZ(b+2)<0;S.setXY(_,(8+(.69-M.getX(_)*(E?1:-1))/1.38*620)/Sn,1-(884+Math.max(0,Math.min(1,(1.232-M.getY(_))/.165))*92)/Sn)}t.add(y,[1,1,1])}return Dp[n]={paint:t.done(),parts:e.done()}}var Np=["PEMBA COFFEE","HALDEN","KESTREL AIR","BRIGHTWELL","orla radio","VOLTA FOODS","NORRVIK"],ew=(n,t,e)=>"#"+new Yt(n).lerp(new Yt(t),e).getHexString();function Tx(n,t,e){let i=document.createElement("canvas");i.width=i.height=e;let s=i.getContext("2d",{willReadFrequently:!0});s.scale(e/Sn,e/Sn);let r=n.slot,a=new Yt(t).getHSL({}).l>.8,o=[["#f2f0ea","#14161b"],["#14161b","#f2f0ea"],["#1b2a57","#f2f0ea"],["#14161b","#ffd21f"],["#f2f0ea","#1b2a57"]][r%5],l=a?"#1b2a57":o[0],c=o[1],u=String(n.id%99+1),f=Np[r%7],h=Np[(r+3)%7],d=Np[(r+5)%7],p=y=>new Yt(y).getHSL({}).l>.5?"#14161b":"#ffffff",x=(y,M,w,S,_,b,E=0,T=0)=>{s.save(),s.translate(M,w),s.rotate(E),T&&s.transform(1,0,T,1,0,0),s.fillStyle=b,s.font=`800 ${S}px "Barlow Condensed",sans-serif`,s.textAlign="center",s.textBaseline="middle",s.fillText(y,0,0,_),s.restore()};s.fillStyle=t,s.fillRect(0,0,Sn,Sn);for(let[y,M]of Up.entries()){let w=P=>(y?P+vs-Ja:Ja-P)/vs*Sn,S=P=>M+298-P*wx,_=(P,...L)=>{s.fillStyle=P,s.beginPath();for(let[N,B]of L)s.lineTo(w(N),S(B));s.closePath(),s.fill()},b=y?-1:1;s.save(),s.beginPath(),s.rect(0,M,Sn,300),s.clip(),r%3===0?(_(l,[2.7,0],[2.7,.4],[1.5,.47],[.2,.3],[-1.3,.22],[-1.3,0]),_(c,[1.5,.47],[.2,.3],[-1.3,.22],[-1.3,.19],[.2,.255],[1.5,.435]),_(l,[-.9,1.25],[-1.35,.4],[-1.8,.4],[-1.45,1.25])):r%3===1?(_(l,[2.7,1.25],[1.05,1.25],[.6,0],[2.7,0]),_(c,[1.05,1.25],[.96,1.25],[.51,0],[.6,0]),_(l,[-1.05,1.25],[-1.55,0],[-2.5,0],[-2.5,1.25])):(_(l,[2.7,1.25],[2.7,0],[-.1,0],[.75,1.25]),_(l,[-.62,1.25],[-1.05,.62],[-2.5,.62],[-2.5,1.25]),_(c,[.84,1.25],[.75,1.25],[-.1,0],[-.01,0])),_("rgba(8,9,12,.92)",[.55,.235],[-1.8,.2],[-1.8,0],[.55,0]);let E=s.createLinearGradient(0,S(.5),0,S(.16));E.addColorStop(0,"rgba(0,0,0,0)"),E.addColorStop(1,"rgba(0,0,0,.38)"),s.fillStyle=E,s.fillRect(0,S(.5),Sn,S(.1)-S(.5));let T=(P,L)=>{let N=s.getImageData(Math.round(w(P)*e/Sn),Math.round(S(L)*e/Sn),1,1).data;return p(`rgb(${N[0]},${N[1]},${N[2]})`)};x(f,w(-.14),S(.485),46,160,T(-.14,.485),0,-.12*b),x(h,w(1.12),S(.41),24,74,T(1.12,.41)),x(u,w(-1.02),S(.93),62,70,T(-1.02,.93),0,-.12*b),x(n.name.toUpperCase(),w(-.14),S(.335),21,96,T(-.14,.335),0,-.12*b),x(d,w(-1.5),S(.86),20,66,T(-1.5,.86)),s.fillStyle=ew(t,"#000000",.72),s.fillRect(Math.min(w(-1.84),w(-2.5)),S(1.25),132,S(.3)-S(1.25)),x(h,w(-2.2),S(.98),26,92,"#ffffff"),x(u,w(-2.2),S(.74),40,60,t),s.strokeStyle="rgba(0,0,0,.3)",s.lineWidth=1.3;for(let P of[1.62,.98,-.42,-1.22])s.beginPath(),s.moveTo(w(P),S(.7)),s.lineTo(w(P),S(.12)),s.stroke();s.restore()}let g=y=>(y+vs-Ja)/vs*Sn,m=(y,M,w,S,_)=>{s.fillStyle=y,s.beginPath(),s.moveTo(g(M),Ys-S*Bl),s.lineTo(g(w),Ys-_*Bl),s.lineTo(g(w),Ys+_*Bl),s.lineTo(g(M),Ys+S*Bl),s.fill()};s.save(),s.beginPath(),s.rect(0,602,Sn,276),s.clip(),s.fillStyle=t,s.fillRect(0,600,Sn,280),r%3===0?(m(l,2.7,.75,.07,.13),m(c,2.7,2.46,.2,.2)):r%3===1?(s.fillStyle=l,s.fillRect(g(.9),600,Sn,280),s.fillStyle=c,s.fillRect(g(.86),600,9,280),m(t,2.7,1,.05,.09),s.fillStyle=l,s.fillRect(0,600,g(-1.2),280)):(s.fillStyle=l,s.fillRect(g(.35),600,Sn,280),s.fillRect(0,600,g(-1.05),280),s.fillStyle=c,s.fillRect(g(.35),600,10,280),m(t,2.7,1.15,.045,.07));{let y=r%3===1?t:r%3===0?l:t;s.fillStyle=y,s.beginPath(),s.arc(g(1.28),Ys,30,0,7),s.fill(),s.lineWidth=3,s.strokeStyle=p(y),s.stroke(),x(u,g(1.28),Ys,42,46,p(y),-Math.PI/2)}x(h,g(1.9),Ys,17,44,r%3===0?p(l):p(t),-Math.PI/2),s.strokeStyle="rgba(0,0,0,.28)",s.lineWidth=1.3;for(let y of[1.62,.98])s.beginPath(),s.moveTo(g(y),600),s.lineTo(g(y),880),s.stroke();s.restore(),s.fillStyle=l,s.fillRect(0,880,640,100),x(r%2?"CHALK GP":f,320,932,88,560,p(l)),s.fillStyle=c,s.fillRect(0,880,640,6),s.fillRect(0,974,640,6);for(let[y,M]of[["c",t],["a",l],["k","#17191e"],["w","#f2f0ea"]])s.fillStyle=M,s.fillRect(Ex[y]-40,940,80,84);let v=new jn(i);return v.colorSpace=sn,v.anisotropy=e>600?8:4,v}function Ax(n){let t=n?44:24,e=new Ve,i=Kt("#17181a"),s=Kt("#1f2023"),r=Kt("#33363c"),a=Kt("#5a6068"),o=Kt("#c9322f"),l=[[.6,-.47],[.72,-.5],[.86,-.5],[.945,-.465],[.985,-.39],[1,-.28],[1,.28],[.985,.39],[.945,.465],[.86,.5],[.72,.5],[.6,.47]];e.add(new Ds(l.map(u=>new yt(...u)),t).rotateZ(-Math.PI/2),i);for(let u of[-.17,.17])e.add(new pn(1.002,1.002,.012,t,1,!0).rotateZ(Math.PI/2).translate(u,0,0),s);for(let u of[-1,1]){e.add(new Ds([[.001,.3],[.14,.3],[.2,.36],[.46,.42],[.57,.47],[.61,.485],[.63,.47]].map(([f,h])=>new yt(f,h)),t).rotateZ(-Math.PI/2).scale(u,1,1),r),e.add(new Hi(.575,.62,t).rotateY(u*Math.PI/2).translate(u*.492,0,0),a),e.add(new pn(.075,.085,.12,6).rotateZ(Math.PI/2).translate(u*.34,0,0),o),e.add(new Hi(.12,.145,t).rotateY(u*Math.PI/2).translate(u*.325,0,0),a);for(let f=0;f<(n?10:5);f++)e.add(new Re(.012,.2,.045).translate(u*.425,.36,0).rotateX(f/(n?10:5)*6.2832),Kt("#0c0d0f"))}return e.done()}function Rx(){let n=document.createElement("canvas");n.width=n.height=512;let t=n.getContext("2d");t.translate(256,256),t.strokeStyle=t.fillStyle="#fff",t.textAlign="center",t.textBaseline="middle",t.font='800 40px "Barlow Condensed",sans-serif';for(let i of[0,Math.PI]){[..."NORRVIK"].forEach((s,r)=>{t.save(),t.rotate(i+(r-3)*.105),t.fillText(s,0,-228),t.restore()});for(let s of[-1,1]){t.lineWidth=13,t.beginPath();let r=i-Math.PI/2+s*.98;t.arc(0,0,228,r-.48,r+.48),t.stroke()}}let e=new jn(n);return e.colorSpace=sn,e.anisotropy=4,e}function kl(n,t=14,e=.62,i=0){let s=[],r=[];n.forEach(([l,c,u,f])=>{for(let h=0;h<t;h++){let d=h/t*Math.PI*2,p=Math.cos(d),x=Math.sin(d);s.push(i+Math.sign(p)*Math.abs(p)**e*c,(u+f)/2+Math.sign(x)*Math.abs(x)**e*(f-u)/2,l)}});for(let l=0;l<n.length-1;l++)for(let c=0;c<t;c++){let u=l*t+c,f=l*t+(c+1)%t,h=u+t,d=f+t;r.push(u,f,h,f,d,h)}let a=(l,c)=>{let u=n[l],f=s.length/3;s.push(i,(u[2]+u[3])/2,u[0]);for(let h=0;h<t;h++){let d=l*t+h,p=l*t+(h+1)%t;c?r.push(f,p,d):r.push(f,d,p)}};a(0,!0),a(n.length-1,!1);let o=new Ue;return o.setAttribute("position",new he(s,3)),o.setIndex(r),o.computeVertexNormals(),o}var Ix=[["c","w","c","w"],["w","c","c","k"],["k","c","c","k"],["c","c","k","w"],["w","w","c","c"],["c","k","w","c"]];function Cx(n,t,e){let i=new Ve,s={c:Kt(n),w:Kt("#eeece6"),k:Kt("#1c1e23")},[r,a,o,l]=Ix[t%6].map(p=>s[p]),c=s.c,u=Kt("#17181c"),f=Kt("#23252b"),h=Kt("#6f747c"),d=e?10:18;i.add(kl([[1,.3,.19,.58],[1.5,.235,.22,.51],[2,.175,.25,.42],[2.35,.13,.26,.36],[2.58,.085,.27,.33]],d,.7),r),i.add(kl([[-1.98,.13,.3,.5],[-1.6,.27,.2,.7],[-.9,.41,.14,.82],[-.35,.42,.13,.74],[.1,.4,.13,.68],[.55,.35,.15,.645],[1.02,.3,.19,.58]],d,.66),a),i.add(kl([[-1.98,.035,.55,.66],[-1.4,.1,.58,.92],[-.85,.17,.6,1.1],[-.55,.185,.62,1.17],[-.44,.15,.74,1.14]],d,.75),l),i.add(kl([[-.47,.115,.86,1.09],[-.42,.1,.88,1.07]],10),u),i.box(0,1.02,-1.3,.025,.36,.9,l);for(let p of[-1,1]){i.add(kl([[-1.75,.05,.17,.3],[-1.3,.17,.15,.43],[-.8,.27,.13,.55],[-.2,.33,.13,.63],[.2,.31,.17,.63],[.34,.25,.24,.6]],d-4,.6,p*.58),o),i.box(p*.6,.43,.35,.38,.2,.03,u),i.box(p*.6,.655,-.15,.3,.02,.4,u),i.box(p*.8,.2,.55,.03,.28,.5,f),i.box(p*.87,.09,-.2,.05,.06,2.7,c),i.add(new Re(.2,.11,.09).rotateY(p*-.12).translate(p*.63,.8,.5),r),i.box(p*.63,.8,.452,.17,.085,.01,Kt("#8fa3b5")),i.box(p*.47,.75,.5,.22,.025,.04,f);for(let[x,g,m]of[[1.62,.22,.4],[-1.5,.24,.46]])for(let[v,y]of[[.26,g],[-.26,g],[.18,m],[-.18,m]]){let M=new ue().makeRotationY(p*(v>0?-.3:.3)).setPosition(p*.46,y,x+v*.55);i.box(0,0,0,.66,.03,.055,f,M)}i.box(p*.96,.24,2.36,.025,.26,.6,c),i.box(p*.9,.3,2.22,.2,.025,.24,c),i.add(new Re(.035,.82,.66).translate(p*.7,.78,-2.17),u),i.box(p*.722,.98,-2.17,.012,.32,.6,c)}i.box(0,.095,-.3,1.72,.04,3.1,f),i.add(new Re(1.3,.03,.62).rotateX(.42).translate(0,.24,-2.02),f);for(let p of[-.45,-.15,.15,.45])i.box(p,.22,-2.05,.025,.22,.55,u);i.box(0,.15,2.5,1.9,.03,.28,c),i.add(new Re(1.84,.022,.17).rotateX(.24).translate(0,.21,2.33),s.w),i.add(new Re(1.8,.022,.15).rotateX(.42).translate(0,.28,2.18),c),i.add(new Re(1.38,.045,.4).rotateX(-.12).translate(0,1.02,-2.12),c),i.add(new Re(1.38,.035,.22).rotateX(-.62).translate(0,1.14,-2.35),s.w),i.box(0,.52,-2.16,1.34,.03,.24,f);for(let p of[-.11,.11])i.box(p,.76,-2.06,.035,.52,.2,u);i.add(new pn(.075,.09,.34,10,1,!0).rotateX(Math.PI/2).translate(0,.58,-2.06),h),i.add(new Gn(.34,14,6,0,6.3,0,1.2).scale(.82,.28,1.35).translate(0,.62,.12),u),i.add(new Gn(.165,14,10).scale(1,1.05,1.12).translate(0,.84,-.1),t%2?s.w:c),i.add(new Gn(.17,12,6,0,6.3,1.25,.5).scale(1,1,1.12).translate(0,.85,-.095),Kt("#1a2434"));{let p=new yr(.33,.032,7,18,Math.PI);p.rotateX(-Math.PI/2),p.rotateY(Math.PI),p.scale(1,1,1.55),p.translate(0,.99,-.02),i.add(p,f),i.add(new Re(.045,.36,.05).rotateX(-.5).translate(0,.84,.57),f);for(let x of[-1,1])i.add(new Re(.05,.3,.1).rotateX(.35).translate(x*.33,.86,-.08),f)}return i.done()}function nw(n){let t=n?16:26,e=new Ve,i=Kt("#1b1c1f"),s=Kt("#8d939b"),r=Kt("#303339"),a=[[.6,-.5],[.93,-.5],[.985,-.44],[1,-.34],[1,.34],[.985,.44],[.93,.5],[.6,.5]];e.add(new Ds(a.map(o=>new yt(...o)),t).rotateZ(-Math.PI/2),i);for(let o of[-1,1]){e.add(new Hi(.74,.8,t).rotateY(o*Math.PI/2).translate(o*.505,0,0),Kt("#26272b")),e.add(new gr(.6,t).rotateY(o*Math.PI/2).translate(o*.3,0,0),r),e.add(new Hi(.52,.61,t).rotateY(o*Math.PI/2).translate(o*.49,0,0),s);for(let l=0;l<(n?5:9);l++)e.add(new Re(.05,.56,.1).translate(o*.43,.3,0).rotateX(l/(n?5:9)*6.2832),s);e.add(new pn(.13,.13,.1,8).rotateZ(Math.PI/2).translate(o*.46,0,0),r)}return e.done()}function iw(n,t,e,i){let s=e?256:512,r=document.createElement("canvas");r.width=s,r.height=s/2;let a=r.getContext("2d"),o=s/2,l=(x,g,m,v,y,M)=>{a.fillStyle=M,a.font=`800 ${g}px "Barlow Condensed",sans-serif`,a.fillText(x,m,v,y)};a.textAlign="center",a.textBaseline="middle",l("CHALK GP",o*.3,s*.5,o*.16,s*.94,"#17181c"),l(String(t),o*.56,s*.25,o*.67,s*.4,"#17181c"),l(String(t),o*.56,s*.75,o*.67,s*.4,"#ffffff");let c=new jn(r);c.colorSpace=sn,c.anisotropy=4;let u=new Ve,f=(x,g,m,v,y)=>{let M=x.attributes.uv;for(let w=0;w<M.count;w++)M.setXY(w,g+(v-g)*M.getX(w),m+(y-m)*M.getY(w));u.add(x,[1,1,1])},h=Ix[i%6];f(new bn(1.24,.2).rotateY(Math.PI).rotateX(.95).translate(0,1.158,-2.363),0,.68,1,1);let d=h[0]==="k"?[.5,1]:[0,.5],p=h[3]==="k"?[.5,1]:[0,.5];f(new bn(.3,.34).rotateX(-Math.PI/2+.13).rotateY(Math.PI).translate(0,.572,1.32),d[0],0,d[1],.64);for(let x of[-1,1])f(new bn(.42,.3).rotateY(x*Math.PI/2).translate(x*.024,1.03,-1.27),p[0],0,p[1],.64);return new Oe(u.done(),new gn({map:c,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}))}function sw(n,t){let e=document.createElement("canvas");e.width=256,e.height=56;let i=e.getContext("2d");i.font='700 38px "Barlow Condensed",sans-serif';let s=Math.min(240,i.measureText(n).width+30);i.fillStyle="rgba(11,30,74,.88)",i.fillRect(128-s/2,4,s,44),i.fillStyle=Ye[t],i.fillRect(128-s/2,44,s,6),i.textAlign="center",i.textBaseline="middle",i.fillText(n,128,28,226);let r=new jn(e);r.colorSpace=sn;let a=new Fo(new xa({map:r,depthWrite:!1,transparent:!0,fog:!1}));return a.renderOrder=20,a}var zl=class{constructor(t,e,i,s,r,a){this.wet=a,this.scene=t,this.tier=i;let o=e.length,l=i==="high",c=i==="low",u=c?new gn({vertexColors:!0}):new ls({vertexColors:!0,roughness:a?.2:.32,metalness:.12,envMap:r,envMapIntensity:a?1.5:.62});this.mat=u,c||(this.parts=new ls({vertexColors:!0,roughness:a?.3:.48,metalness:.25,envMap:r,envMapIntensity:a?1.2:.6,side:xn})),this.items=new Map,this.lampOn=new Mn({color:a?new Yt(5,.2,.18):"#ff2a3c"}),this.lampOff=new Mn({color:"#5a1a22"});let f=new Re(.16,.16,.05);e.forEach((y,M)=>{let w=new Ni,S=new Ni,_=new Oe(f,this.lampOff);_.position.set(0,.34,-2.08);let b=null;if(c)S.add(new Oe(Cx(Ye[y.color],y.slot,c),u),_,iw(y,y.id%99+1,c,y.slot));else{let T={map:Tx(y,Ye[y.color],l?1024:512),roughness:a?.22:.34,metalness:.08,envMap:r,envMapIntensity:a?1.5:.7},P=l?new Qo({...T,clearcoat:1,clearcoatRoughness:.05}):new ls(T);b=new Oe(ef(l).paint,P);let L=new Oe(ef(l).parts,this.parts);b.castShadow=L.castShadow=b.receiveShadow=L.receiveShadow=l,S.add(b,L,_),_.position.z=-2.225,_.scale.set(.6,.8,.4),b.userData.parts=L}w.add(S),w.rotation.order="YXZ";let E=sw(y.name,y.color);t.add(w,E),this.items.set(y.id,{skin:b,k:M,root:w,shell:S,lamp:_,tag:E,spin:0,roll:0,pitch:0,u:0,last:[null,null]})}),this.wheels=new zi(c?nw(c):Ax(l),c?new gn({vertexColors:!0}):new ls({vertexColors:!0,roughness:a?.45:.72,metalness:.05,envMap:r,envMapIntensity:a?1:.5}),o*4),this.wheels.frustumCulled=!1,this.wheels.castShadow=l,t.add(this.wheels);let h=new Ve;for(let y of[-1,1])h.add(new Hi(c?.7:.66,c?.84:.93,c?16:26).rotateY(y*Math.PI/2).translate(y*.512,0,0),[1,1,1]);this.bands=new zi(h.done(),new gn({vertexColors:!0,side:c?xn:Gi,map:c?null:Rx(),transparent:!c,depthWrite:c,polygonOffset:!c,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),o*4),this.bands.frustumCulled=!1,t.add(this.bands),this.C=new Yt,e.forEach(y=>this.tyre(y.id,y.ty??1));let d=document.createElement("canvas");d.width=d.height=64;let p=d.getContext("2d");p.filter="none";let x=p.createRadialGradient(32,32,4,32,32,32);x.addColorStop(0,"rgba(0,0,0,.62)"),x.addColorStop(.6,"rgba(0,0,0,.42)"),x.addColorStop(1,"rgba(0,0,0,0)"),p.fillStyle=x,p.fillRect(0,0,64,64),this.blob=new zi(new bn(2.7,6).rotateX(-Math.PI/2),new Mn({map:new jn(d),transparent:!0,depthWrite:!1,opacity:l?.55:.95,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),o),this.blob.frustumCulled=!1,this.blob.renderOrder=4,t.add(this.blob),this.sn=i==="low"?300:1100,this.si=0,this.sp=new Float32Array(this.sn*12);let g=new Ue;this.sa=new Je(this.sp,3).setUsage(ks),g.setAttribute("position",this.sa);let m=[];for(let y=0;y<this.sn;y++)m.push(y*4,y*4+1,y*4+2,y*4+1,y*4+3,y*4+2);g.setIndex(m),this.skids=new Oe(g,new Mn({color:"#17181c",transparent:!0,opacity:.42,depthWrite:!1,side:xn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.skids.frustumCulled=!1,this.skids.renderOrder=3,t.add(this.skids),this.dn=i==="low"?50:150,this.di=0,this.dp=new Float32Array(this.dn*3).fill(-99),this.dd=new Float32Array(this.dn*4),this.dv=new Float32Array(this.dn*3);let v=new Ue;this.pa=new Je(this.dp,3).setUsage(ks),this.qa=new Je(this.dd,4).setUsage(ks),v.setAttribute("position",this.pa),v.setAttribute("data",this.qa),this.uS={value:500},this.dust=new Ls(v,new mn({transparent:!0,depthWrite:!1,uniforms:{s:this.uS},vertexShader:"attribute vec4 data;varying vec4 v;uniform float s;void main(){v=data;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(220.,s*(1.+(1.-data.a)*2.4)/max(.5,-p.z));}",fragmentShader:`varying vec4 v;void main(){float d=length(gl_PointCoord-.5)*2.;float a=v.a*(1.-smoothstep(.2,1.,d))*.42;if(a<.01)discard;gl_FragColor=vec4(v.rgb,a);
#include <colorspace_fragment>
}`})),this.dust.frustumCulled=!1,this.dust.renderOrder=8,t.add(this.dust),this.cSmoke=Kt("#eeeae4"),this.cDust=Kt(s.grass),this.M=new ue,this.W=new ue,this.E=new Jn(0,0,0,"YXZ"),this.Q=new En,this.V=new O,this.S=new O}glow(t){if(!this.gl){let i=document.createElement("canvas");i.width=i.height=64;let s=i.getContext("2d"),r=s.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,"rgba(255,200,190,1)"),r.addColorStop(.12,"rgba(255,60,50,.75)"),r.addColorStop(.45,"rgba(255,20,20,.16)"),r.addColorStop(1,"rgba(255,0,0,0)"),s.fillStyle=r,s.fillRect(0,0,64,64);let a=new Ue;this.ga=new Je(new Float32Array(t.length*3),3).setUsage(ks),a.setAttribute("position",this.ga),this.gl=new Ls(a,new Ps({map:new jn(i),size:2,color:new Yt(1.25,1.25,1.25),transparent:!0,depthWrite:!1,blending:cs})),this.gl.frustumCulled=!1,this.gl.renderOrder=10,this.gl.layers.enable(1),this.scene.add(this.gl),this.scene.traverse(o=>{if(o.isMesh&&!o.isSprite&&!(o===this.blob||o===this.skids||o===this.dust)&&this.items.size){let l=o;for(;l&&l!==this.scene;){for(let c of this.items.values())l===c.root&&o.layers.enable(1);l=l.parent}}}),this.wheels.layers.enable(1),this.bands.layers.enable(1)}let e=performance.now()%260<170;t.forEach((i,s)=>{let r=Math.sin(i.yaw),a=Math.cos(i.yaw),o=e||i.flags&Yi;this.ga.setXYZ(s,i.x-r*2.22,o?i.y+.36:-99,i.z-a*2.22),this.items.get(i.id).lamp.material=o?this.lampOn:this.lampOff}),this.ga.needsUpdate=!0}tyre(t,e){let i=this.items.get(t)?.k;if(i!==void 0){for(let s=0;s<4;s++)this.bands.setColorAt(i*4+s,this.C.set(ln[e].color));this.bands.instanceColor.needsUpdate=!0}}puff(t,e,i,s,r,a){let o=this.di=(this.di+1)%this.dn;this.dp.set([t,e,i],o*3),this.dv.set([s,.9,r],o*3),this.dd.set([a[0],a[1],a[2],1],o*4)}mark(t,e,i,s,r,a,o){let l=t.last[e],c=t.last[e]=[i-a*.19,s,r-o*.19,i+a*.19,s,r+o*.19];if(!l)return;let u=(l[0]-c[0])**2+(l[2]-c[2])**2;if(u<.5){t.last[e]=l;return}if(u>40)return;let f=this.si=(this.si+1)%this.sn,h=f*12;this.sp.set(l,h),this.sp.set(c,h+6),this.sa.addUpdateRange(h,12),this.sa.needsUpdate=!0}pose(t,e,i,s,r){let a=this.items.get(t);if(!a)return;let o=Math.sin(e.yaw),l=Math.cos(e.yaw),c=(e.speed-a.u)/Math.max(i,.004);a.u=e.speed;let u=Math.min(1,i*8),f=-Math.atan(e.slope*(o*e.cx+l*e.cz));a.pitch+=(Math.max(-.045,Math.min(.045,-c*.0018))-a.pitch)*u,a.roll+=(Math.max(-.05,Math.min(.05,e.r*e.speed*.0012))-a.roll)*u,a.grade=(a.grade??f)+(f-(a.grade??f))*u,a.root.position.set(e.x,e.y,e.z),a.root.rotation.set(a.grade,e.yaw,0),a.shell.rotation.set(a.pitch,0,a.roll),a.shell.position.y=e.flags&Wn?Math.random()*.035:0,a.lamp.material=e.flags&Yi?this.lampOn:this.lampOff,a.spin+=e.speed*i/.35,a.root.updateMatrix();for(let x=0;x<4;x++){let g=x<2,m=x&1?1:-1,v=g?.335:.36;this.E.set(a.spin%6.2832,g?-e.steer*.32:0,0),this.W.compose(this.V.set(m*(g?.82:.8),v,g?1.62:-1.5),this.Q.setFromEuler(this.E),this.S.set(g?.33:.44,v,v)),this.W.premultiply(a.root.matrix),this.wheels.setMatrixAt(a.k*4+x,this.W),this.bands.setMatrixAt(a.k*4+x,this.W)}this.M.copy(a.root.matrix).multiply(this.W.makeTranslation(0,.035,0)),this.blob.setMatrixAt(a.k,this.M);let h=Math.hypot(s.position.x-e.x,s.position.z-e.z),d=e.flags&(Na|fs),p=e.flags&Wn;if(a.skin&&this.tier==="high"){let x=ef(h*Math.tan((s.fov||60)*.00873)<24);a.skin.geometry!==x.paint&&(a.skin.geometry=x.paint,a.skin.userData.parts.geometry=x.parts)}if(d&&!p&&h<120){let x=e.flags&fs?-1.6:1.5;for(let g=0;g<2;g++){let m=g?.79:-.79;this.mark(a,g,e.x-o*x-l*m,e.y+.025,e.z-l*x+o*m,-l,o)}}else a.last[0]=a.last[1]=null;if((d||p)&&!(this.wet&&!p)&&Math.abs(e.speed)>9&&h<70&&Math.random()<i*(this.tier==="low"?14:34)){let x=Math.random()<.5?.8:-.8;this.puff(e.x-o*1.7-l*x,e.y+.3,e.z-l*1.7+o*x,e.vx*.25,e.vz*.25,p?this.cDust:this.cSmoke)}if(a.tag.visible=!r&&h<130&&h>5,a.tag.visible){let x=Math.max(2.6,h*.115);a.tag.position.set(e.x,e.y+1.7+x*.14,e.z),a.tag.scale.set(x,x*.22,1),a.tag.material.opacity=Math.min(1,(130-h)/40)}}end(t,e){this.uS.value=e,this.bands.instanceMatrix.needsUpdate=this.wheels.instanceMatrix.needsUpdate=this.blob.instanceMatrix.needsUpdate=!0;for(let i=0;i<this.dn;i++)this.dd[i*4+3]<=0||(this.dd[i*4+3]=Math.max(0,this.dd[i*4+3]-t*1.5),this.dp[i*3]+=this.dv[i*3]*t,this.dp[i*3+1]+=this.dv[i*3+1]*t,this.dp[i*3+2]+=this.dv[i*3+2]*t);this.pa.needsUpdate=this.qa.needsUpdate=!0}ghost(t){if(!this.gh){let e=new Oe(Cx("#ffffff",4,!0),new Mn({color:"#9fd0ff",transparent:!0,opacity:.34,depthWrite:!1}));e.renderOrder=9,this.scene.add(e),this.gh=e}this.gh.visible=!!t,t&&(this.gh.position.set(t.x,t.y,t.z),this.gh.rotation.y=t.yaw)}hide(t,e){let i=this.items.get(t);i&&(i.root.visible=!e)}};var cn={steer:0,throttle:0,brake:0,touch:matchMedia("(pointer: coarse)").matches},$s=new Set,Hl=0,Bp=!1,kp=!1,zp=!1,Fp=0,pi=new Set,Op={ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",ArrowUp:"g",KeyW:"g",ArrowDown:"b",KeyS:"b",Space:"b",ShiftLeft:"x",ShiftRight:"x"};addEventListener("keydown",n=>{n.target.matches?.("input")||(Op[n.code]&&($s.add(Op[n.code]),document.body.dataset.screen==="race"&&n.preventDefault()),n.repeat||pi.add(n.code))});addEventListener("keyup",n=>$s.delete(Op[n.code]));addEventListener("blur",()=>{$s.clear(),Bp=kp=zp=!1,Hl=0});function Px(n,t,e,i,s){let r=null,a=0,o=()=>Math.min(78,Math.max(48,innerWidth*.085)),l=t.parentElement,c=h=>{let d=o(),p=h-a;p>d&&(a=h-d,p=d),p<-d&&(a=h+d,p=-d);let x=p/d;Hl=Math.sign(x)*Math.max(0,(Math.abs(x)-.06)/.94)**1.25,t.style.transform=`translateX(${p}px)`};n.addEventListener("pointerdown",h=>{if(r===null){r=h.pointerId;try{n.setPointerCapture(r)}catch{}a=h.clientX,l.style.left=a+"px",l.style.top=h.clientY+"px",l.classList.add("on"),c(h.clientX),h.preventDefault()}}),n.addEventListener("pointermove",h=>{h.pointerId===r&&c(h.clientX)});let u=h=>{h.pointerId===r&&(r=null,Hl=0,t.style.transform="",l.classList.remove("on"))};for(let h of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(h,u);let f=(h,d)=>{let p=new Set,x=g=>{p.delete(g.pointerId),d(p.size>0),h.classList.toggle("on",p.size>0)};h.addEventListener("pointerdown",g=>{g.preventDefault(),p.add(g.pointerId);try{h.setPointerCapture(g.pointerId)}catch{}d(!0),h.classList.add("on")});for(let g of["pointerup","pointercancel","lostpointercapture"])h.addEventListener(g,x)};f(e,h=>Bp=h),f(i,h=>kp=h),f(s,h=>zp=h)}function Lx(n){let t=($s.has("r")?1:0)-($s.has("l")?1:0),e=$s.has("g")?1:0,i=$s.has("b")?1:0;Hl&&(t=Hl),Bp&&(e=1),kp&&(i=1);let s=$s.has("x")||zp,r=navigator.getGamepads?.()||[];for(let a of r){if(!a?.connected)continue;let o=a.axes[0]||0;Math.abs(o)>.12&&(t=Math.sign(o)*((Math.abs(o)-.12)/.88)**1.4),e=Math.max(e,a.buttons[7]?.value||0,a.buttons[0]?.pressed?1:0),i=Math.max(i,a.buttons[6]?.value||0,a.buttons[2]?.pressed?1:0),a.buttons[5]?.pressed&&(s=!0);let l=(a.buttons[3]?.pressed?1:0)|(a.buttons[12]?.pressed?2:0);l&~Fp&1&&pi.add("KeyB"),l&~Fp&2&&pi.add("KeyT"),Fp=l}return n&&!i&&(e=1),cn.steer=t,cn.throttle=e,cn.brake=i,cn.boost=s,cn}var jp={};Rm(jp,{call:()=>hn,enable:()=>qp,expert:()=>cf,hush:()=>Wl,info:()=>aw,learn:()=>Zp,prime:()=>Kp,setup:()=>Xp,silence:()=>hf,spoken:()=>$p});var nf={start:["{n} gets a brilliant start!"],leader:["{n} takes the lead!","And it is {n} who leads the race!"],pass:["{n} goes through!","{n}, down the inside, and makes it stick!","Brilliant move from {n}!"],dive:["{n} dives down the inside!","Late on the brakes, {n}!"],lost:["{n} loses a place."],off:["{n} goes off the line!","{n} is off the road!"],lock:["{n} locks the front wheels!"],spin:["{n} is in trouble!"],contact:["Contact! {n} is involved!"],pit:["{n} is into the pits.","In comes {n} for new tyres."],out:["{n} is back out on fresh tyres."],worn:["The tyres are gone for {n}."],penalty:["{n} gets a five second penalty."],limits:["{n} is on a warning for track limits."],fastest:["Fastest lap of the race, {n}!"],last:["Last lap for {n}."],win:["{n} wins the race!","{n} takes the chequered flag!"],podium:["{n} is on the podium!"],practice:["{n} is out on track."]},Hp={hello:["Welcome to Chalk G P. The grid is set.","Engines are running. We are nearly ready."],go:["It's lights out, and away we go!","Go, go, go! And we are racing!"],side:["Side by side into the corner!","They are wheel to wheel!","They are nose to tail!"],wow:["What a move!","Oh, that is sensational!"],final:["This is the final lap!","One lap to go!"],flag:["And there is the chequered flag!"],contact:["Contact! There is contact!"],green:["The pit lane is open. Practice is under way."]},sf={start:["Watch the run down to turn one. Everybody wants the same piece of road.","Cold tyres here. Be careful with that first corner."],pass:["Braked later, hit the apex, job done. Textbook.","That was set up two corners ago. Lovely to watch.","You leave the door open, somebody walks through it."],dive:["That was late. Very late. But it is a move.","That came from a long way back. Brave."],off:["Too much speed on the way in. Simply ran out of road.","Once you are on the dirt, there is no grip at all."],lock:["Lock the fronts and you go straight on. You have to come off the brake."],contact:["The stewards will want to look at that.","Not enough room for two cars there."],penalty:["Five seconds. That could cost two or three places.","I think that is fair. The other car had nowhere to go."],limits:["The white line is the white line. Everyone gets the same rule."],pit:["Fresh rubber now. Watch how much quicker that car is through the corners.","You lose the time now, and you get it back later. That is the gamble."],worn:["Look at the car sliding. Those tyres are finished.","Time to stop. The grip has fallen off a cliff."],close:["The gap is under a second. That is striking distance.","In the tow now. This is the moment."],final:["Everything you have left, you use it now."],win:["Controlled from start to finish. Well driven.","That is how you win a race. No mistakes when it mattered."],quiet:["The leaders are managing their tyres. The race is won in the last few laps.","It is all about the exits here. Get on the power early.","Smooth hands, clean lines. That is where the lap time is.","Look how much downforce these cars have in the fast corners.","Save the battery for the straight. That is where you want it."],practice:["No pressure here. Find your braking points, then build up.","Try a different tyre. Learn what each one does."]};var Dx=1.05;var rw=24e3,ja=new Map,rf={},of=null,Nx=null,Gp=null,Zs=null,Gl=new Set,Vl=!0,lf=()=>{},Dr=()=>{},Ai=null,Ka=null,Wp=0,Nr="off",Xp=n=>{lf=n.caption,Dr=n.status},qp=n=>{Vl=n,n||Wl()},aw=()=>({state:Nr,live:ja.size,stock:!!of,asked:Gl.size});async function Yp(){return Gp||(Gp=(async()=>{try{let[n,t]=await Promise.all([fetch("voice.json"),fetch("voice.bin")]);Nx=await t.arrayBuffer(),of=await n.json()}catch{Gp=null}})())}var Ux=()=>new Promise((n,t)=>{try{let e=indexedDB.open("chalk-voice",1);e.onupgradeneeded=()=>e.result.createObjectStore("c"),e.onsuccess=()=>n(e.result),e.onerror=t}catch(e){t(e)}}),ow=async(n,t)=>{try{(await Ux()).transaction("c","readwrite").objectStore("c").put(t,n)}catch{}},lw=async n=>{try{let t=(await Ux()).transaction("c").objectStore("c");return Promise.all(n.map(e=>new Promise(i=>{let s=t.get(e);s.onsuccess=()=>i(s.result),s.onerror=()=>i()})))}catch{return[]}},cw=["pass","leader","win","off","start","pit","lost","penalty","last","fastest","lock","contact","podium","out","dive","limits","worn","practice","spin"],$p=n=>String(n||"").replace(/[^\p{L}\p{N} '.-]/gu," ").replace(/\s+/g," ").trim();async function Zp(n){if(!Vl)return;Yp();let t=[];for(let e of n.map($p).filter(Boolean)){if(Gl.has(e))continue;Gl.add(e);let i=[];for(let r=0;r<3;r++)for(let a of cw)nf[a][r]&&i.push({id:`N.${a}.${r}.${e}`,text:nf[a][r].replaceAll("{n}",e)});let s=await lw(i.map(r=>r.id));i.forEach((r,a)=>s[a]?ja.set(r.id,s[a]):t.push(r))}if(!t.length){Gl.size&&Dr(Nr="ready");return}if(!Zs){try{Zs=new Worker("tts.js",{type:"module"})}catch{return Dr(Nr="fail")}Zs.onmessage=e=>{let i=e.data;i.t==="clip"?(ja.set(i.id,i.x),ow(i.id,i.x)):i.t==="load"?i.label==="model"&&Dr(Nr="load",i.p):i.t==="ready"?Dr(Nr="ready"):(Dr(Nr="fail"),Zs.terminate(),Zs=null,Gl.clear())},Zs.onerror=()=>{Dr(Nr="fail"),Zs=null}}Zs.postMessage({jobs:t})}var Jp=(n,t)=>{let e=n[t]?.length;if(!e)return-1;let i=Math.random()*e|0;return e>1&&i===rf[t]&&(i=(i+1)%e),rf[t]=i,i};async function hw(n){if(ja.has(n))return bp(ja.get(n),rw);await Yp();let t=of?.[n];return t?qu(Nx.slice(t[0],t[0]+t[1])):null}function uw(n,t){if(t){let i=$p(t),s=(nf[n]||[]).map((r,a)=>[`N.${n}.${a}.${i}`,r.replaceAll("{n}",i)]).filter(([r])=>ja.has(r)||of?.[r]);if(s.length){let r=Math.random()*s.length|0;return s.length>1&&s[r][0]===rf.n&&(r=(r+1)%s.length),rf.n=s[r][0],s[r]}if(n={pass:"wow",leader:"wow",win:"flag",last:"final",contact:"contact"}[n],!n)return null}let e=Jp(Hp,n);return e<0?null:[`L.${n}.${e}`,Hp[n][e]]}function hn(n,{name:t="",level:e=2,then:i="",chance:s=.5}={}){if(!Vl||!Xu())return;let r={what:n,name:t,level:e,then:i&&Math.random()<s?i:"",at:performance.now()};if(Ai)if(e>Ai.level+1)Wl();else{(!Ka||e>=Ka.level)&&(Ka=r);return}af(r)}async function af(n){Ai=n;let t=n.pundit?[`P.${n.pundit}`,sf[n.pundit.split(".")[0]][+n.pundit.split(".")[1]]]:uw(n.what,n.name),e=t&&await hw(t[0]).catch(()=>null);if(Ai===n){if(!e)return Vp(n);lf(t[1],!!n.pundit),n.stop=Sp(e,Dx*(n.pundit?.98:1),()=>Vp(n)),n.end=setTimeout(()=>Vp(n),e.duration*1e3+1500)}}function Vp(n){if(Ai!==n)return;clearTimeout(n.end),Ai=null,Wp=performance.now(),lf("");let t=Ka;if(Ka=null,t&&performance.now()-t.at<2600)return void af(t);if(n.then){let e=Jp(sf,n.then);e>=0&&setTimeout(()=>{Ai||af({pundit:`${n.then}.${e}`,level:1})},220)}}function cf(n){if(Vl&&Xu()&&!Ai){let t=Jp(sf,n);t>=0&&af({pundit:`${n}.${t}`,level:1})}}var hf=()=>Ai?0:performance.now()-Wp;function Wl(){let n=Ai;Ai=Ka=null,n&&(clearTimeout(n.end),n.stop?.(),lf(""))}var Kp=()=>{Wp=performance.now(),Vl&&Yp()};var fw="http://www.w3.org/2000/svg",an=(n,t,e,i)=>{let s=document.createElementNS(fw,n);for(let r in t)s.setAttribute(r,t[r]);return i!==void 0&&(s.textContent=i),e?.append(s),s};var Xl=(n,t)=>[130+n*Math.cos(t*Math.PI/180),130+n*Math.sin(t*Math.PI/180)],Qp=(n,t,e)=>{let[i,s]=Xl(n,t),[r,a]=Xl(n,e);return`M${i.toFixed(2)} ${s.toFixed(2)}A${n} ${n} 0 ${Math.abs(e-t)>180?1:0} ${e>t?1:0} ${r.toFixed(2)} ${a.toFixed(2)}`},uf=class{constructor(t){let e=this.v=an("svg",{viewBox:"0 0 260 226","aria-hidden":"true"});t.append(e),this.m={};let i=(s,r,a,o,l)=>(an("path",{d:Qp(s,r,a),class:"trk","stroke-width":o},e),an("path",{d:Qp(s,r,a),class:l,"stroke-width":o,pathLength:100,"stroke-dasharray":"0 200"},e));an("circle",{cx:130,cy:130,r:126,class:"face"},e),this.speed=i(103,144,396,9,"spd");for(let s=0;s<=340;s+=20){let r=144+s/340*252,a=s%100===0,[o,l]=Xl(97,r),[c,u]=Xl(a?88:93,r);if(an("line",{x1:o,y1:l,x2:c,y2:u,class:a?"tk b":"tk"},e),a){let[f,h]=Xl(77,r);an("text",{x:f,y:h+5,class:"num"},e,s)}}this.leds=Array.from({length:15},(s,r)=>an("path",{d:Qp(119,198+r*9.7,198+r*9.7+7.4),class:"led "+(r<5?"g":r<10?"r":"b"),"stroke-width":8},e)),this.gas=i(64,158,262,7,"gas"),this.brk=i(64,382,278,7,"brk"),this.gear=an("text",{x:130,y:128,class:"gear"},e,"N"),this.kmh=an("text",{x:130,y:171,class:"kmh"},e,"0"),an("text",{x:130,y:187,class:"unit"},e,"km/h"),an("rect",{x:82,y:203,width:96,height:11,rx:2,class:"cell"},e),this.ers=an("rect",{x:84,y:205,width:92,height:7,class:"ers"},e),this.et=an("text",{x:130,y:224,class:"unit"},e,"")}set(t,e,i){this.m[t]!==e&&(this.m[t]=e,i(e))}draw({u:t,rpm:e,gear:i,gas:s,brk:r,ers:a,boost:o,flash:l}){let c=(f,h,d)=>this.set(h,Math.round(Math.max(0,Math.min(1,d))*250),p=>f.setAttribute("stroke-dasharray",`${p/2.5} 200`)),u=Math.abs(t)*3.6;c(this.speed,"s",u/340),c(this.gas,"g",s),c(this.brk,"b",r),this.set("n",Math.round(e*15),f=>this.leds.forEach((h,d)=>h.classList.toggle("on",d<f))),this.set("fl",l,f=>this.v.classList.toggle("shift",f)),this.set("k",Math.round(u),f=>this.kmh.textContent=f),this.set("ge",i,f=>this.gear.textContent=f),this.set("e",Math.round(a*92),f=>this.ers.setAttribute("width",f)),this.set("bo",!!o,f=>this.v.classList.toggle("boost",f))}},dw=n=>n<80?"#5aa9ff":n<112?"#3ddc84":n<124?"#ffb020":"#ff3b4e",pw=n=>n<.5?"#3ddc84":n<.78?"#ffd21f":"#ff3b4e",ff=class{constructor(t){let e=this.v=an("svg",{viewBox:"0 0 96 112",role:"img","aria-label":"Tyre condition"});t.append(e),an("path",{d:"M48 8l6 16v24l8 10v26l-8 12H42l-8-12V58l8-10V24z",class:"chassis"},e),this.t=[[4,10],[66,10],[4,66],[66,66]].map(([i,s])=>(an("rect",{x:i,y:s,width:26,height:36,rx:5,class:"tb"},e),{x:i,y:s,fill:an("rect",{x:i+2,y:s+2,width:22,height:32,rx:3},e),rim:an("rect",{x:i+.5,y:s+.5,width:25,height:35,rx:5,class:"rim"},e),n:an("text",{x:i+13,y:s+23.5},e,"")})),this.ring=an("circle",{cx:48,cy:57,r:12,class:"ring"},e),this.k=an("text",{x:48,y:62.5,class:"kind"},e,""),this.key=""}draw(t,e,i){let s=t.map(r=>Math.round(r*100)).join()+(e/3|0)+i.k;s!==this.key&&(this.key=s,this.ring.setAttribute("stroke",i.color),this.k.textContent=i.k,t.forEach((r,a)=>{let o=this.t[a],l=Math.max(0,Math.min(1,1-r));o.fill.setAttribute("height",32*l),o.fill.setAttribute("y",o.y+2+32*(1-l)),o.fill.setAttribute("fill",pw(r)),o.rim.setAttribute("stroke",dw(e)),o.n.textContent=Math.round(l*100)}))}};var mw="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",tm=(n,t,e=!1)=>new mn({vertexShader:mw,fragmentShader:n,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:e}),df=class{constructor(t,e){this.R=t,this.blur=e;let i=On;this.rt=new dn(4,4,{type:i,samples:4,depthTexture:new bi(4,4,ei)}),this.lv=[0,1,2,3,4].map(()=>new dn(4,4,{type:i,depthBuffer:!1})),this.up=[0,1,2,3].map(()=>new dn(4,4,{type:i,depthBuffer:!1})),this.cam=new Mr(-1,1,1,-1,0,1),this.q=new Oe(new bn(2,2)),this.q.frustumCulled=!1,this.s=new as,this.s.add(this.q);let s=r=>({value:r});this.mDown=tm("uniform sampler2D t;uniform vec2 p;uniform float k;varying vec2 v;void main(){vec3 c=texture2D(t,v).rgb*4.;c+=texture2D(t,v+p).rgb+texture2D(t,v-p).rgb+texture2D(t,v+vec2(p.x,-p.y)).rgb+texture2D(t,v+vec2(-p.x,p.y)).rgb;c/=8.;if(k>0.){float l=max(c.r,max(c.g,c.b));c*=clamp((l-k)/max(l,.001),0.,1.);c=min(c,vec3(14.));}gl_FragColor=vec4(c,1.);}",{t:s(null),p:s(new yt),k:s(0)}),this.mUp=tm("uniform sampler2D t,o;uniform vec2 p;varying vec2 v;void main(){vec3 c=texture2D(t,v+vec2(p.x*2.,0.)).rgb+texture2D(t,v-vec2(p.x*2.,0.)).rgb+texture2D(t,v+vec2(0.,p.y*2.)).rgb+texture2D(t,v-vec2(0.,p.y*2.)).rgb+2.*(texture2D(t,v+p).rgb+texture2D(t,v-p).rgb+texture2D(t,v+vec2(p.x,-p.y)).rgb+texture2D(t,v+vec2(-p.x,p.y)).rgb);gl_FragColor=vec4(c/12.*.85+texture2D(o,v).rgb,1.);}",{t:s(null),o:s(null),p:s(new yt)}),this.mOut=tm(`uniform sampler2D t,b,d;uniform mat4 inv,prev;uniform vec4 cars[6];uniform vec3 mv[6];uniform float amt,glow,seed,vig,grain;varying vec2 v;
      float h(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233))+seed)*43758.5453);}
      void main(){vec3 c=texture2D(t,v).rgb;
        if(amt>0.){float z=texture2D(d,v).r;vec4 w=inv*vec4(vec3(v,z)*2.-1.,1.);w/=w.w;vec3 o=w.xyz;for(int i=0;i<6;i++){vec3 q=w.xyz-cars[i].xyz;if(dot(q.xz,q.xz)<cars[i].w&&q.y>.04&&q.y<1.6){o-=mv[i];break;}}
          vec4 p=prev*vec4(o,1.);vec2 m=(v-(p.xy/p.w*.5+.5))*amt;if(p.w<=0.)m=vec2(0.);float l=length(m);m*=min(1.,.045/max(l,1e-5));if(l>.0012){float j=h(v)-.5;for(int i=1;i<9;i++)c+=texture2D(t,v+m*((float(i)+j)/8.-.5)).rgb;c/=9.;}}
        c+=texture2D(b,v).rgb*glow;vec2 e=v-.5;c*=1.-vig*dot(e,e);c*=1.+(h(v+.37)-.5)*grain;gl_FragColor=vec4(max(c,0.),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,{t:s(null),b:s(null),d:s(null),inv:s(new ue),prev:s(new ue),cars:s([0,1,2,3,4,5].map(()=>new Ge(0,-999,0,0))),mv:s([0,1,2,3,4,5].map(()=>new O)),amt:s(0),glow:s(.3),seed:s(0),vig:s(.5),grain:s(.05)},!0),this.vp=new ue,this.sz=new yt,this.last=new O(1e9,0,0)}size(){this.R.getDrawingBufferSize(this.sz);let{x:t,y:e}=this.sz;t===this.w&&e===this.h||(this.w=t,this.h=e,this.rt.setSize(t,e),this.lv.forEach((i,s)=>i.setSize(Math.max(2,t>>s+1),Math.max(2,e>>s+1))),this.up.forEach((i,s)=>i.setSize(Math.max(2,t>>s+1),Math.max(2,e>>s+1))))}pass(t,e){this.q.material=t,this.R.setRenderTarget(e),this.R.render(this.s,this.cam)}render(t,e,i,s,r){this.size();let a=this.R;a.setRenderTarget(this.rt),a.render(t,e);let o=this.rt.texture,l=this.w,c=this.h,u=this.mDown.uniforms,f=this.mUp.uniforms,h=this.mOut.uniforms,d=a.shadowMap.autoUpdate;a.shadowMap.autoUpdate=!1,this.lv.forEach((m,v)=>{u.t.value=o,u.p.value.set(1/l,1/c),u.k.value=v?0:s.over,this.pass(this.mDown,m),o=m.texture,l=m.width,c=m.height});for(let m=3;m>=0;m--){f.t.value=o,f.o.value=this.lv[m].texture;let v=m===3?this.lv[4]:this.up[m+1];f.p.value.set(.5/v.width,.5/v.height),this.pass(this.mUp,this.up[m]),o=this.up[m].texture}let p=this.next||(this.next=new ue);p.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);let x=this.last.distanceToSquared(e.position)>64;this.last.copy(e.position),h.t.value=this.rt.texture,h.b.value=o,h.d.value=this.rt.depthTexture,h.glow.value=s.glow,h.vig.value=s.vig,h.grain.value=s.grain,h.seed.value=performance.now()%1e3/100,h.inv.value.copy(p).invert(),h.prev.value.copy(this.vp),h.amt.value=this.blur&&!x&&i>0?Math.min(2.2,s.blur*.0167/i):0;let g=r.map(m=>[(m.x-e.position.x)**2+(m.z-e.position.z)**2,m]).sort((m,v)=>m[0]-v[0]);for(let m=0;m<6;m++){let v=g[m]?.[1];v?(h.cars.value[m].set(v.x,v.y,v.z,8.5),h.mv.value[m].set(v.vx*i,0,v.vz*i)):h.cars.value[m].set(0,-999,0,0)}this.vp.copy(p),this.pass(this.mOut,null),a.shadowMap.autoUpdate=d}dispose(){this.rt.depthTexture.dispose(),this.rt.dispose();for(let t of[...this.lv,...this.up])t.dispose();for(let t of[this.mDown,this.mUp,this.mOut])t.dispose();this.q.geometry.dispose()}};var Gt=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e!==void 0&&(i.textContent=e),i},F=n=>document.getElementById(n),je=document.body,Yl=n=>new Promise(t=>setTimeout(t,n)),se={get(n,t){try{let e=localStorage.getItem("chalk."+n);return e===null?t:JSON.parse(e)}catch{return t}},set(n,t){try{localStorage.setItem("chalk."+n,JSON.stringify(t))}catch{}},del(n){try{localStorage.removeItem("chalk."+n)}catch{}}},gf=cn.touch;je.classList.toggle("touch",gf);addEventListener("touchstart",()=>{je.classList.contains("touch")||(cn.touch=!0,je.classList.add("touch"))},{once:!0,passive:!0});var Me={aid:se.get("aid",se.get("abs",!0)?"full":"some"),com:se.get("com",!0),nam:se.get("nam",!gf),tyre:se.get("tyre",1),gas:se.get("gas",gf),snd:se.get("snd",!0),mus:se.get("mus",!0),gfx:se.get("gfx","auto"),man:se.get("man",!1),line:se.get("line",!0),ghost:se.get("ghost",!0)},Zl=se.get("token","");Zl||(Zl=Array.from({length:4},()=>Math.random().toString(36).slice(2,10)).join(""),se.set("token",Zl));new URLSearchParams(location.search).has("guest")&&(Zl+=Math.random().toString(36).slice(2));var ji=n=>{je.dataset.screen=n,n!=="race"&&xs("menu")};function Bn(n){return n=Math.max(0,Math.round(n)),`${Math.floor(n/6e4)}:${(n%6e4/1e3).toFixed(3).padStart(6,"0")}`}var Fx,zr=n=>{F("toast").textContent=n,F("toast").classList.add("on"),clearTimeout(Fx),Fx=setTimeout(()=>F("toast").classList.remove("on"),2600)},Ox=_x(new URLSearchParams(location.search).get("c")||"");addEventListener("click",n=>{n.target.closest?.("button")&&Tp()});document.addEventListener("gesturestart",n=>n.preventDefault());document.addEventListener("contextmenu",n=>{n.target.tagName!=="INPUT"&&n.preventDefault()});document.addEventListener("dblclick",n=>n.preventDefault());location.hostname==="127.0.0.1"&&/[?&]host/.test(location.search)&&(window.__host=new Worker("host.js"+location.search));var ql=0,Le=0,Hr=!1,ai="",gw={},ri=null,Ln=null,bs=new Map,_t=null,tr=new Il(n=>ge===tr&&Kx(n)),kn=new Gu(n=>ge===kn&&Kx(n)),ge=tr,zn="menu",Xe=()=>ge===tr,dm=()=>se.get("name","")||"You";Ju(Me.mus);Wu(!Me.snd);se.get("guest","")||se.set("guest",`Player ${10+Math.random()*89|0}`);var Zx={full:{brake:!0,steer:!0,tc:!0,abs:!0},some:{tc:!0,abs:!0},none:{tc:!1,abs:!1}},xw=()=>({name:se.get("name","")||se.get("guest","Player"),ty:Me.tyre,color:se.get("color",null)});function Jx(n=""){zn="friends",tr.end(),Qs(!0),ge=kn,ai="",Ln=null,ri=null,ji("hall"),F("name").value=se.get("name","")||se.get("guest",""),F("people2").textContent="",F("rooms").textContent="",F("roomsbox").hidden=!0,F("alone").textContent="",F("joinmsg").textContent="Connecting\u2026",F("link").textContent="",tc(),Hr=!0;let t=n;kn.connect(()=>{let e=t;return{...xw(),token:Zl,visible:se.get("vis",!0),room:ai||e,resume:ai,race:_t?.m.id||0}}),bm()}function Ql(){kn.stop=!0,Hr=!1;let n=kn.ws;kn.ws=null,clearTimeout(kn.swapT);try{n?.close()}catch{}ai="",Ln=null;for(let t of Br.values())t.remove();Br.clear()}addEventListener("pointerdown",()=>ms(),!0);addEventListener("pointerup",()=>setTimeout(ro,1500),{once:!0});addEventListener("keydown",()=>ms(),{once:!0});function Kx(n){switch(n.t){case"hi":case"resumed":ql=n.t==="resumed"?0:ql;break;case"hall":ri=n,_w();break;case"hallway":if(n.miss&&ql++<5){ge.retry();break}ql=0,ai="",Le=0,Ln=null,_t&&!_t.show&&Qs(!0),nm(),ji("hall"),F("joinmsg").textContent=n.msg||"",bm();break;case"challenged":yw(n);break;case"unask":Br.get(n.id)?.remove(),Br.delete(n.id);break;case"welcome":ql=0,(ai!==n.room.code||Xe())&&(nm(),_t&&!_t.show&&Qs(!0)),ai=n.room.code,gw=n.room,Le=n.id,setTimeout(()=>ge.send({t:"tyre",ty:Me.tyre}),0),bs.clear(),Xe()||(ji("lobby"),F("joinmsg").textContent="");break;case"down":je.dataset.screen==="hall"?F("joinmsg").textContent="Cannot reach the game server. Trying again. Solo modes still work.":zr("Lost the host. Reconnecting\u2026");break;case"replaced":vw("You joined from another tab, so this one stopped.");break;case"toast":zr(n.msg);break;case"track":{let t=bs.get(n.id);bs.set(n.id,n),t&&Ss.has(n.id)&&(Ss.get(n.id).remove(),Ss.delete(n.id),Ln&&no());break}case"sec":_t&&Iw(n);break;case"cut":_t&&(mi("Track limits, lap deleted",2400,"bad"),_t.cut=!0);break;case"pen":_t&&bw(n);break;case"warn":if(_t){let t=_t.byId.get(n.id);n.id===Le&&mi("Final warning: track limits",2600,"bad"),Ms(n.id)&&hn("limits",{name:t?.name,level:2,then:"limits"})}break;case"hit":if(_t&&!_t.done){let t=Ms(n.a)||Ms(n.b);n.v>8&&t&&hn("contact",{name:_t.byId.get(n.a===Le||n.b!==Le&&Ms(n.a)?n.a:n.b)?.name,level:3,then:"contact"})}break;case"pitin":if(_t){let t=_t.byId.get(n.id);Ms(n.id)&&hn("pit",{name:t?.name,level:2,then:"pit",chance:.4}),n.id!==Le&&r1(`${t?.name} in the pits`)}break;case"pitout":if(_t){let t=_t.byId.get(n.id);t&&(t.ty=n.ty,_t.f.tyre(n.id,n.ty)),n.id===Le&&(hn("out",{name:t?.name,level:1}),n.served&&mi(`${n.served} second penalty served`,2200))}break;case"record":if(_t){if(Xe()&&_t.lastTrace?.length>60){let t=bs.get(n.id);se.set("rec."+n.id,{name:dm(),ms:n.ms,color:7,ghost:_t.lastTrace})}_t.beat=n.ms,_t.lastTrace?.length>60&&ge.send({t:"ghost",id:n.id,ms:n.ms,d:_t.lastTrace})}break;case"lobby":Ln=n,no();break;case"race":Rw(n);break;case"go":_t&&(_t.goAt=n.at);break;case"snap":_t&&u1(n.v);break;case"control":_t?.mine&&(Object.assign(_t.mine,{x:n.x,z:n.z,yaw:n.yaw,vx:n.vx,vz:n.vz,i:n.i,prog:n.prog,pi:n.pi,r:0,steer:0,ers:n.ers??.5,pen:n.pen||0,pit:0,box:!1}),n.ty!==_t.mine.ty&&ds(_t.mine,n.ty),_t.mine.w=n.w||0,_t.mine.wt=_t.mine.wt.map(()=>_t.mine.w),_t.auto=!1,$i(_t.t,_t.mine));break;case"ord":_t&&(_t.ord=n.o,Sw(_t));break;case"lap":_t&&Cw(n);break;case"closing":_t&&(_t.closeAt=n.at);break;case"results":_t&&x1(n);break;case"tolobby":Qs();break}}function vw(n){Ql(),nr(),zr(n)}function nm(){for(let n of Ss.values())n.remove();Ss.clear(),er=""}var Br=new Map;function _w(){F("joinmsg").textContent="",F("link").textContent=`Connected${kn.rtt?`, ${Math.round(kn.rtt)} ms`:""}.${kn.slow?" This network blocks live connections, so the game is using a slower route.":""}`,(!document.querySelector("#hall .colors [aria-checked=true]")||se.get("color",null)===null)&&tc();let n=ri.people.filter(r=>r.id!==ri.me),t=ri.people.find(r=>r.id===ri.me),e=F("people2");e.textContent="",F("near").textContent=n.filter(r=>r.room!==ai).length||"",F("alone").textContent=ri.visible?n.length?"Tap a player to challenge them.":"Nobody else is here yet. Anyone on the same Wi-Fi who opens Play friends shows up. On different networks? Host a game and give them the code.":"You are hidden, so nobody can see or challenge you. Change it in More settings.";let i=(r,a)=>{let o=Gt("li",a?"own":r.state);if(o.style.setProperty("--c",Ye[r.color??7]||Ye[7]),o.append($a(),Gt("b","",r.name),Gt("em","",a?ri.visible?"You":"You, hidden":r.state==="free"?"Free to race":r.state==="room"?"In a room":"Racing now")),!a){let l=Gt("button",r.state==="free"?"go":"","Challenge");l.disabled=r.state==="racing"||!ri.visible,l.onclick=()=>{ms(),l.disabled=!0,ge.send({t:"challenge",id:r.id})},o.append(l)}e.append(o)};for(let r of n.sort((a,o)=>(a.state==="racing")-(o.state==="racing")||a.name.localeCompare(o.name)))i(r);let s=F("rooms");s.textContent="",F("roomsbox").hidden=!ri.rooms.length;for(let r of ri.rooms){let a=Gt("li"),o=Gt("button","",r.full?"Full":r.phase==="lobby"?"Join":"Watch");o.disabled=r.full,o.onclick=()=>{ms(),ge.send({t:"enter",code:r.code})},a.append(Gt("span","",r.name),Gt("em","",`${r.n} of ${10}${r.phase==="lobby"?"":", racing"}${r.near?", nearby":""}`),o),s.append(a)}}function yw(n){Br.get(n.id)?.remove();let t=Gt("div","ask"),e=Gt("button","go","Race"),i=Gt("button","","Not now");t.style.setProperty("--c",Ye[n.color??7]||Ye[7]),t.append(Gt("b","",`${n.name} challenges you`)),n.room&&t.append(Gt("small","",n.room));let s=a=>{ms(),ge.send({t:"answer",id:n.id,yes:a}),t.remove(),Br.delete(n.id)};e.onclick=()=>s(!0),i.onclick=()=>s(!1);let r=Gt("div","acts");r.append(e,i),t.append(r),F("asks").append(t),Br.set(n.id,t),gs(660,.15,.2,"triangle"),setTimeout(()=>gs(880,.2,.2,"triangle"),140),hm(12)}F("openroom").onclick=()=>{ms(),ge.send({t:"open"})};F("tohall").onclick=()=>ge.send({t:"exit"});F("hallback").onclick=()=>{Ql(),nr()};F("name").onchange=()=>{let n=F("name").value.trim();n&&(se.set("name",n),F("name0").value=n,ro(),Hr&&kn.send({t:"me",name:n}))};F("codeform").onsubmit=n=>{n.preventDefault();let t=F("code").value.trim();t.length===4&&ge.send({t:"enter",code:t}),F("code").blur()};F("o-vis").checked=se.get("vis",!0);F("o-vis").onchange=n=>{se.set("vis",n.target.checked),ge.send({t:"visible",on:n.target.checked})};var Ur=()=>Ln?.leader===Le,pm=()=>Ln?.players.find(n=>n.id===Le),im={day:"Noon",sunset:"Golden hour",overcast:"Overcast",dusk:"Dusk",rain:"Night rain"},sm={easy:"Easy",quick:"Normal",fierce:"Hard"},rm={laps:["Laps",Eu,n=>n],grid:["Cars",Tu,n=>n||"No bots"],pace:["Difficulty",Object.keys(sm),n=>sm[n]],time:["Time of day",Object.keys(im),n=>im[n]],wear:["Tyre wear",["off","normal","fast"],n=>({off:"Off",normal:"Normal",fast:"Fast"})[n]],pens:["Penalties",[!0,!1],n=>n?"On":"Off"],kind:["Session",["race","practice"],n=>n==="race"?"Race":"Practice"]};for(let n in rm){let[t,e,i]=rm[n],s=Gt("div","seg");s.setAttribute("role","radiogroup"),s.setAttribute("aria-label",t),s.id="r-"+n;for(let r of e){let a=Gt("button","",i(r));a.dataset.v=r,a.onclick=()=>ge.send({t:"set",[n]:r}),s.append(a)}{let r=Gt("p","lab",t);r.dataset.k=s.dataset.k=n,F("rules").append(r,s)}}{let n=Gt("div","seg"),t=Gt("p","lab","Your tyre");n.id="r-tyre",n.setAttribute("role","radiogroup"),n.setAttribute("aria-label","Your tyre"),ln.forEach((e,i)=>{let s=Gt("button","ty",e.name);s.style.setProperty("--t",e.color),s.onclick=()=>jx(i),n.append(s)}),F("rules").prepend(t,n),t.dataset.k=n.dataset.k="tyre"}function jx(n){Me.tyre=n,se.set("tyre",n),ge.send({t:"tyre",ty:n}),[...F("r-tyre").children].forEach((t,e)=>t.setAttribute("aria-checked",e===n))}[...F("r-tyre").children].forEach((n,t)=>n.setAttribute("aria-checked",t===Me.tyre));var Qx=()=>{F("setup").insertBefore(F("rules"),F("setup").querySelector(".acts")),F("setup").showModal()};F("setupbtn").onclick=Qx;F("setupclose").onclick=()=>F("setup").close();var Ss=new Map,Bx="",er="",xf=()=>se.get("mine",[]),Mw=()=>{let n=new Map;for(let e of Ln.players)e.vote&&n.set(e.vote,(n.get(e.vote)||0)+1);let t=null;for(let[e,i]of n)(!t||i>n.get(t))&&(t=e);return t};function no(){Xe()?(F("setup").open||F("solobox").append(F("rules")),je.dataset.mode=zn,se.set("level",Ln.set.pace)):je.dataset.mode="friends";let n=Ln,t=F("players"),e=Math.max(0,n.set.grid-n.players.length);t.textContent="";for(let h=0;h<10;h++){let d=n.players[h],p=!d&&h<n.players.length+e,x=Gt("li",d?d.on?"":"off":p?"bot":"empty");if(x.append(Gt("i","n",h+1)),t.append(x),!d){p&&x.append($a(),Gt("b","","Bot"));continue}if(x.style.setProperty("--c",Ye[d.color]),x.append($a(),Gt("b","",d.name),Gt("em","",d.on?[d.id===Le&&"you",d.id===n.leader&&"leader",d.wins&&`${d.wins} win${d.wins>1?"s":""}`].filter(Boolean).join(", "):"away")),Ur()&&d.id!==Le&&n.phase==="lobby"){let g=Gt("button","x","\xD7");g.setAttribute("aria-label",`Remove ${d.name}`),g.onclick=()=>ge.send({t:"kick",id:d.id}),x.append(g)}}let i=/^(localhost|127\.|\[)/.test(location.hostname),s=i&&n.urls[0]?n.urls[0]:location.origin+(location.pathname==="/"?"":location.pathname),r=`${s}${s.endsWith("/")?"":"/"}?r=${ai}`;if(am=s,F("url").textContent=s.replace(/^https?:\/\//,"")+`  code ${ai}`,Bx!==r){Bx=r;let h=(0,$x.default)(0,"L");h.addData(r),h.make();let d=h.getModuleCount(),p=F("qr");p.width=p.height=d+4;let x=p.getContext("2d");x.fillStyle="#fff",x.fillRect(0,0,d+4,d+4),x.fillStyle="#071a45";for(let g=0;g<d;g++)for(let m=0;m<d;m++)h.isDark(g,m)&&x.fillRect(m+2,g+2,1,1)}let a=n.urls.filter(h=>h!==s);F("others").hidden=!a.length,F("alts").textContent=a.map(h=>h.replace("http://","")).join("   ");let o=F("wall"),l=Mw(),c=pm()?.vote,u=bs.get(c||l||n.wall[0]);for(let[h,d]of Ss)n.wall.includes(h)||(d.remove(),Ss.delete(h));if(n.wall.forEach((h,d)=>{let p=bs.get(h);if(!p)return;let x=Ss.get(h);if(!x){x=Gt("li");let g=Gt("button"),m=Gt("canvas"),v=Gt("div","votes");g.append(m,Gt("b","",p.name),Gt("small","",p.desc||(p.by?`Drawn by ${p.by}`:"")),v),g.onclick=()=>ge.send({t:"vote",id:h}),x.append(g),x.b=g,x.v=v,Ss.set(h,x);let y=Qu(p);y&&Za(m,y,{size:[280,168],full:!1,color:p.by?Ye[p.color]:"#ffffff"})}o.children[d]!==x&&o.insertBefore(x,o.children[d]||null),x.v.textContent="";for(let g of n.players)if(g.vote===h){let m=$a();m.style.setProperty("--c",Ye[g.color]),x.v.append(m)}x.b.setAttribute("aria-pressed",c===h)}),u){let h=Qu(u),d=u.id+innerWidth+innerHeight;F("fname").textContent=u.name,F("fdesc").textContent=u.desc||[u.by&&`Drawn by ${u.by}`,Au[u.env].toLowerCase()].filter(Boolean).join(", "),h&&er!==d&&je.dataset.screen==="lobby"&&(er=d,requestAnimationFrame(()=>Za(F("fplan"),h))),t1(F("fstats"),h,u.rec)}for(let h in rm)for(let d of F("r-"+h).children)d.setAttribute("aria-checked",String(n.set[h])===d.dataset.v),d.disabled=!Ur();if(F("summary").textContent=`${n.set.kind==="practice"?"Practice":`${n.set.laps} lap${n.set.laps>1?"s":""}`}, ${n.set.grid?`${Math.max(n.set.grid,n.players.length)} cars, ${sm[n.set.pace].toLowerCase()} bots`:"no bots"}, ${im[n.set.time].toLowerCase()}`,je.classList.toggle("solo",Xe()),F("forget").hidden=!(Xe()&&u&&String(u.id).startsWith("m")),F("start").textContent=n.set.kind==="practice"?"Go out on track":Xe()?"Race":"Start race",Xe()){let h={...n.set};delete h.kind,se.set(zn==="time"?"rulesT":zn==="prac"?"rulesP":"rules",h)}let f=n.players.find(h=>h.id===n.leader);F("start").hidden=!Ur(),F("waiting").hidden=Ur(),F("waiting").textContent=n.phase==="lobby"?`Waiting for ${f?.name||"the leader"} to start`:"A race is on",F("rematch").hidden=F("tolobby").hidden=!Ur(),b1(),F("rwait").textContent=Ur()?"":`${f?.name||"The leader"} picks what happens next.`,tc()}var am=location.origin;function t1(n,t,e){if(n.textContent="",!t)return;let i=(s,r)=>{let a=Gt("div");a.append(Gt("dt","",s),Gt("dd","",r)),n.append(a)};i("Length",`${(t.len/1e3).toFixed(3)} km`),i("Corners",t.corners),i("Longest straight",`${t.straight} m`),t.bridges&&i("Bridges",t.bridges),e!==void 0&&i("Lap record",e?`${Bn(e.ms)} ${e.name}`:"Not set")}addEventListener("resize",()=>{er="",Ln&&je.dataset.screen==="lobby"&&no()});F("start").onclick=()=>{ms(),ge.send({t:"start"})};F("rematch").onclick=()=>ge.send({t:"start",again:!0});F("tolobby").onclick=()=>{Xe()&&zn==="draw"&&(zn="quick"),ge.send({t:"lobby"})};F("helpbtn").onclick=()=>F("help").showModal();F("helpclose").onclick=()=>F("help").close();var kx=["Mango","Monsoon","Copper","Lantern","Harbour","Quarry","Saffron","Willow","Falcon","Marble"],zx=["Ring","Mile","Park","Bend","Circuit","Heights","Loop","Cross"],mm="country",gm=!1;for(let n of yl){let t=Gt("button","",Au[n]);t.type="button",t.dataset.v=n,t.onclick=()=>{mm=n,e1()},F("envs").append(t)}var e1=()=>{for(let n of F("envs").children)n.setAttribute("aria-checked",n.dataset.v===mm)};e1();var en=new ju(F("sheet"),n=>{je.classList.toggle("live",n.live);let t=n.res?.ok;if(F("tools").hidden=!t,F("close").hidden=!n.open,F("coach").hidden=n.live||!!n.raw.length||!!n.pts,F("note").textContent=n.note,F("note").classList.toggle("bad",!!n.res&&!t),F("undo").disabled=!n.past.length,F("clear").disabled=!n.raw.length&&!n.pts,t)t1(F("stats"),n.res.track),se.set("drawing",{pts:n.pts,flip:n.flip,start:n.start}),(!F("tname").value||!gm&&!n.live&&!n.flip&&!n.start)&&(F("tname").value=`${kx[Math.random()*kx.length|0]} ${zx[Math.random()*zx.length|0]}`);else{F("stats").textContent="";let e=n.info;if(e&&n.raw.length>5&&!n.pts)for(let[i,s]of[["Length",`${(e.length/1e3).toFixed(2)} km`],["Corners",e.corners.length],["Longest straight",`${Math.round(e.straight/10)*10} m`]]){let r=Gt("div");r.append(Gt("dt","",i),Gt("dd","",String(s))),F("stats").append(r)}}F("tname").hidden=!t});en.room=()=>{let n=F("sheet").getBoundingClientRect().top,t=e=>F(e).getBoundingClientRect();return[(F("note").textContent?t("note"):t("tname")).bottom-n,t("pin").top-n]};F("tname").oninput=()=>gm=!0;var n1=()=>{ji("draw"),F("drawgo").textContent=Xe()?"Race this circuit":"Add this circuit",F("drawset").hidden=!Xe(),en.past=[],en.blank(),en.size(),gm=!1,F("tname").value="",F("last").hidden=!se.get("drawing",null),en.tell()};F("drawbtn").onclick=n1;F("drawset").onclick=()=>Qx();F("drawback").onclick=()=>{if(zn==="draw")return nr();ji("lobby"),er="",no()};F("undo").onclick=()=>en.undo();F("clear").onclick=()=>en.clear();F("last").onclick=()=>{let n=se.get("drawing",null);n&&(en.save(),en.load(n))};F("close").onclick=()=>{en.save(),en.finish(!0)};F("flip").onclick=()=>{en.save(),en.flip=!en.flip,en.start=-en.start,en.check()};addEventListener("keydown",n=>{je.dataset.screen==="draw"&&(n.ctrlKey||n.metaKey)&&n.key==="z"&&(n.preventDefault(),en.undo())});F("pin").onsubmit=n=>{if(n.preventDefault(),!en.res?.ok)return;F("tname").blur();let t={name:F("tname").value.trim()||"My circuit",env:mm,pts:en.pts,flip:en.flip,start:en.start};if(Xe())return y1(t);ge.send({t:"draw",...t}),ji("lobby"),er="",F("strip").scrollLeft=0};function tc(){let n=new Set(Xe()?[]:Ln?.players.map(e=>e.color)),t=pm()?.color??se.get("color",null)??ri?.people.find(e=>e.id===ri.me)?.color??0;for(let e of document.querySelectorAll(".colors"))e.textContent="",Ye.forEach((i,s)=>{let r=Gt("button");r.type="button",r.style.setProperty("--c",i),r.setAttribute("role","radio"),r.setAttribute("aria-label",Yg[s]),r.setAttribute("aria-checked",s===t),r.disabled=n.has(s)&&s!==t||!!_t&&!_t.show,r.onclick=()=>{se.set("color",s),ge.send({t:"me",color:s}),tc()},e.append(r)})}var so=()=>{for(let n of["aid","com","nam","gas","snd","mus","gfx","man","line","ghost"])se.set(n,Me[n]);je.classList.toggle("autogas",Me.gas),Wu(!Me.snd),Ju(Me.mus),qp(Me.com);for(let n of F("aid").children)n.setAttribute("aria-checked",n.dataset.v===Me.aid);F("aidnote").textContent={full:"Brakes for corners and helps you turn in. You choose the line.",some:"You brake and steer. Anti-lock brakes and traction control stay on.",none:"No help. Brake too hard and the wheels lock, too much throttle and the car slides."}[Me.aid],_t?.w&&!_t.show&&(_t.w.aid.visible=Me.line),Mm()};F("o-com").checked=Me.com;F("o-nam").checked=Me.nam;for(let n of F("aid").children)n.onclick=()=>{Me.aid=n.dataset.v,so()};F("o-gas").checked=Me.gas;F("o-snd").checked=Me.snd;F("o-mus").checked=Me.mus;F("o-gfx").value=Me.gfx;F("o-man").checked=Me.man;F("o-line").checked=Me.line;F("o-ghost").checked=Me.ghost;so();for(let[n,t]of[["o-com","com"],["o-nam","nam"],["o-gas","gas"],["o-snd","snd"],["o-mus","mus"],["o-man","man"],["o-line","line"],["o-ghost","ghost"]])F(n).onchange=e=>{Me[t]=e.target.checked,so(),(t==="com"||t==="nam")&&ro()};F("o-gfx").onchange=n=>{Me.gfx=n.target.value,so(),_t&&zr("Graphics change from the next race.")};var _f=()=>{tc(),F("leaveroom").hidden=Xe()||!ai,F("perf").textContent=_t?`${Math.round(fe.fps)} fps, ${Math.round(ge.rtt)} ms to the host`:"",F("opts").open||F("opts").showModal()},xm=()=>{let n=_t;if(!n?.ready||n.show||!F("results").hidden)return _f();if(F("pause").open)return F("pause").close();Xe()&&(rn.pause(),Xa(),qa(!0)),F("ptitle").textContent=Xe()?"Paused":"Menu",F("pnote").textContent=`Yellow is the line you drove.${Xe()?"":" The race keeps going while this is open."}`,F("restart").hidden=!Xe(),F("endrace").hidden=Xe()||!Ur(),F("leaveroom2").textContent=Xe()?"Quit":"Leave game";let t=n.ord.findIndex(i=>i[0]===n.watch),e=n.ord[t];F("pwhere").textContent=n.m.name+(e?`, lap ${Math.min(n.m.laps,e[1]+1)} of ${n.m.laps}, P${t+1} of ${n.cars.length}`:""),F("pause").showModal(),Za(F("pplan"),n.t,{trace:n.trace?.length>2?n.trace:null})};F("pause").addEventListener("close",()=>{F("opts").open||i1()});F("opts").addEventListener("close",()=>i1());function i1(){rn.paused&&!document.hidden&&(rn.resume(),qa(!1),kr=performance.now())}F("restart").onclick=()=>{F("pause").close(),ge.send({t:"restart"})};F("mine").onclick=_f;F("menu").onclick=xm;F("resume").onclick=()=>F("pause").close();F("psettings").onclick=()=>{_f(),F("pause").close()};F("leaveroom").onclick=F("leaveroom2").onclick=()=>{F("opts").close(),F("pause").close(),Xe()?nr():ge.send({t:"exit"})};F("optclose").onclick=()=>F("opts").close();F("endrace").onclick=()=>{F("pause").close(),ge.send({t:"lobby"})};{let n=document.documentElement,t=n.requestFullscreen||n.webkitRequestFullscreen;F("full").hidden=!t,F("full").onclick=()=>{document.fullscreenElement?document.exitFullscreen?.():Promise.resolve(t.call(n)).then(()=>window.screen.orientation?.lock?.("landscape").catch(()=>{})).catch(()=>{}),F("opts").close()}}var Hx;Xp({caption:(n,t)=>{clearTimeout(Hx),n?(F("cap").textContent=n,F("cap").className="on"+(t?" second":"")):Hx=setTimeout(()=>F("cap").classList.remove("on"),350)},status:(n,t)=>{F("namnote").textContent={load:`Loading the voice, ${Math.round(t*100)}%`,ready:"Ready. The voice runs on this device.",fail:"The voice could not start here. You still get the other commentary."}[n]||s1}});var s1="Downloads a 38 MB voice once. It runs on this device.";F("namnote").textContent=s1;function ro(){if(!Me.com||(Kp(),!Me.nam))return;let n=se.get("name",""),t=Xe()?[]:(Ln?.players||[]).filter(e=>e.id!==Le).map(e=>e.name).slice(0,gf?1:5);Zp([n,...t].filter(Boolean))}var Ms=n=>{let t=_t;if(!t)return!1;let e=t.ord.findIndex(s=>s[0]===n),i=t.ord.findIndex(s=>s[0]===t.watch);return n===Le||n===t.watch||e<3||Math.abs(e-i)<2},r1=n=>{let t=_t;!t||t.done||(F("feed").textContent=n,F("feed").classList.add("on"),clearTimeout(t.feedT),t.feedT=setTimeout(()=>F("feed").classList.remove("on"),2600))};function bw(n){let t=_t.byId.get(n.id);t&&(t.pen=n.pen,n.id===Le?(mi(`+${n.sec} seconds: ${n.why}`,3200,"bad"),Xn("bad",.8)):r1(`${t.name} +${n.sec}s, ${n.why}`),Ms(n.id)&&hn("penalty",{name:t.name,level:3,then:"penalty",chance:.6}))}function Sw(n){let t=n.ord,e=performance.now();if(!n.goAt||ge.now()<n.goAt||n.m.practice||n.done)return;let i=ge.now()-n.goAt,s=t.map(l=>l[0]);if(t.forEach(l=>{let c=n.byId.get(l[0]);c&&(c.pen=c===n.mine?c.pen:l[4],c!==n.mine&&l[5]!==void 0&&c.ty!==l[5]&&(c.ty=l[5],n.f?.tyre(c.id,l[5])))}),!n.said){n.said=s;return}if(i<9e3){if(i>6500&&!n.launch){n.launch=!0;let l=s.map((f,h)=>[n.byId.get(f),n.byId.get(f).slot-h]).sort((f,h)=>h[1]-f[1])[0],c=s.indexOf(Le),u=c>=0&&n.mine.slot-c>1?n.mine:l[1]>1?l[0]:null;u&&hn("start",{name:u.name,level:2,then:"start"}),n.said=s}return}if(s.join()!==n.maybe)n.maybe=s.join(),n.maybeAt=e;else if(e-n.maybeAt>700&&n.maybe!==n.said.join()){let l=n.said;n.said=s;let c=s.filter((d,p)=>{let x=n.byId.get(d);return p<l.indexOf(d)&&!(x.flags&ii)&&!l.slice(p,l.indexOf(d)).every(g=>n.byId.get(g)?.flags&ii)}),u=s[0]!==l[0]&&c.includes(s[0]),f=u?s[0]:c.includes(Le)?Le:c.find(Ms),h=s.indexOf(Le)>l.indexOf(Le)&&Le&&s.includes(Le);if(f){let d=n.byId.get(f),p=d.flags&Yi||n.t.brake[d.i];hn(u?"leader":p&&Math.random()<.5?"dive":"pass",{name:d.name,level:u?4:f===Le?3:2,then:p?"dive":"pass",chance:.4})}else h&&!(n.mine.flags&ii)&&hn("lost",{name:n.mine.name,level:2})}let r=s.indexOf(n.watch),a=t[r-1],o=t[r];if(a&&o&&o[1]>0){let l=(a[2]-o[2])/55;n.close=l<.9&&l>.12?(n.close||0)+1:0,n.close===24&&cf("close"),l<.1&&hf()>9e3&&hn("side",{level:1})}hf()>21e3&&!n.closeAt&&cf("quiet")}function ww(n){let t=performance.now();for(let i of n.cars){let s=i.flags,r=i.wasF||0;i.wasF=s,!(!Ms(i.id)||t-(i.told||0)<9e3)&&(s&Wn&&!(r&Wn)&&(i.offAt=t),s&Wn&&i.offAt&&t-i.offAt>450&&Math.abs(i.speed)>8?(i.offAt=0,i.told=t,hn("off",{name:i.name,level:2,then:"off",chance:.4})):s&fs&&!(r&fs)&&(i.told=t,hn("lock",{name:i.name,level:2,then:"lock",chance:.3})))}let e=n.mine;e&&e.w>.86&&!n.wornSaid&&(n.wornSaid=!0,hn("worn",{name:e.name,level:2,then:"worn"})),e&&e.w<.3&&(n.wornSaid=!1)}var nn=null,de=new wn(62,1,.3,3e3),fe={tier:"mid",cap:1.5,scale:1,fps:60,n:0,t:0,last:99,stuck:0,warm:0,shadows:!0,film:!0};function Ew(){if(Me.gfx!=="auto")return Me.gfx;let n="";try{let t=nn.getContext(),e=t.getExtension("WEBGL_debug_renderer_info");n=String(t.getParameter(e?e.UNMASKED_RENDERER_WEBGL:t.RENDERER))}catch{}return/swiftshader|llvmpipe|basic render|mali-[4t]|adreno.*[ (][2-5]\d\d|powervr/i.test(n)||(navigator.deviceMemory||8)<=3?"low":cn.touch||/intel|uhd|iris/i.test(n)||(navigator.hardwareConcurrency||8)<=4?"mid":"high"}function a1(){nn||(nn=new Mu({canvas:F("gl"),antialias:!0,powerPreference:"high-performance",stencil:!1}),nn.shadowMap.type=br,nn.toneMapping=ll,nn.info.autoReset=!0,F("gl").addEventListener("webglcontextlost",t=>t.preventDefault()),F("gl").addEventListener("webglcontextrestored",()=>{_t&&location.reload()}));let n=Ew();(fe.tier!==n||!fe.set)&&(fe.scale=1,fe.shadows=fe.film=!0),fe.set=!0,fe.tier=n,fe.cap=n==="low"?1:1.5,fe.warm=0,fe.stuck=0,fe.last=99,nn.shadowMap.enabled=n==="high",vm()}function vm(){if(!nn)return;let n=innerWidth,t=innerHeight;nn.setPixelRatio(Math.min(devicePixelRatio||1,fe.cap)*fe.scale),nn.setSize(n,t,!1),de.aspect=n/t,de.updateProjectionMatrix()}addEventListener("resize",()=>{vm(),_t&&g1()});function o1(n){let t=new Ia(nn),e=new as;if(n.wet)for(let[r,a,o,l,c]of[[-14,12,0,3,40],[14,12,6,3,40],[0,16,-24,26,3],[0,9,26,30,2]]){let u=new Oe(new Re(l,.4,c),new Mn({color:new Yt(5,5.6,6.4)}));u.position.set(r,a,o),e.add(u)}let i=n.scene.children.find(r=>r.renderOrder===-10);e.add(i.clone());let s=t.fromScene(e,.02,1,3e3);return t.dispose(),s}function Tw(n){if(fe.t+=n,fe.n++,fe.t<1.2)return;let t=fe.t/fe.n*1e3;if(fe.fps=1e3/t,fe.t=fe.n=0,!(++fe.warm<3||document.hidden)&&t>18.6){if(fe.stuck>=2)return;fe.last-t<.8&&fe.last<90&&fe.stuck++,fe.last=t,fe.scale>.62?(fe.scale=Math.max(.6,fe.scale*.86),vm()):fe.shadows&&fe.tier==="high"?(fe.shadows=!1,_t?.w.shadows(!1)):fe.film&&(fe.film=!1,fe.stuck=0,fe.last=99)}}var Qa=null,om=matchMedia("(prefers-reduced-motion:reduce)");function l1(n,t,e,i){let s=n.w.wet,r=n.w.scene;if(s){s.tick(rn.now()/1e3,e,de);for(let o of n.cars)s.throw(o,e,de,i&&o===t);n.f.glow(n.cars),fe.film&&de.position.y<t.y+60?s.reflect(nn,de,t.y+.01):s.uH.value=9999}if(!(fe.film&&(fe.tier==="high"||fe.tier==="mid"&&!cn.touch&&!!s)))return Qa&&(Qa.dispose(),Qa=null),nn.render(r,de);Qa||(Qa=new df(nn,fe.tier==="high")),Qa.render(r,de,e,s?{glow:.3,over:.9,vig:.75,grain:.09,blur:om.matches?0:.8}:{glow:.16,over:1.05,vig:.35,grain:.03,blur:om.matches?0:.5},n.cars)}var Js=new O,Gx=["low","low","high","side","nose","wing","halo","low"];function c1(n,t,e,i){let s=n.t,r=s.n,a=n.shot,o=a?.p&&((t.i-a.i)%r+r)%r*s.ds,l=Math.abs(t.speed);if(!a||a.car!==t.id||i-a.at>a.hold||a.p&&o>34&&o<s.len/2||l<8&&a.kind!=="low"&&a.kind!=="nose"&&i-a.at>3e3){let p;do p=Gx[Math.random()*Gx.length|0];while(p===a?.kind&&p!=="low");l<8&&(p=Math.random()<.5?"low":"nose");let x=Math.random()<.5?1:-1,g=Math.round((l<8?14:30+l*.75)/s.ds),m=(t.i+g)%r;if(a=n.shot={kind:p,side:x,i:m,at:i,car:t.id,hold:p==="low"||p==="high"?6500:3200+Math.random()*1600,look:null},p==="low"||p==="high"){let v=(x>0?s.lr[m]:s.ll[m])+(p==="high"?1.5:-.7),y=p==="high"?7+Math.random()*5:.5+Math.random()*.9;a.p=new O(s.x[m]-s.tz[m]*v*x,s.h[m]+y,s.z[m]+s.tx[m]*v*x)}}let c=Math.sin(t.yaw),u=Math.cos(t.yaw),f=(p,x,g)=>de.position.set(t.x+c*p+u*x,t.y+g,t.z+u*p-c*x),h=40,d=(i-a.at)/1e3;if(Js.set(t.x+c*.2,t.y+.55,t.z+u*.2),a.p){de.position.copy(a.p);let p=a.p.distanceTo(Js);h=Math.max(9,Math.min(55,620/p)),a.look=a.look?a.look.lerp(Js,1-Math.exp(-e*16)):Js.clone(),Js.copy(a.look)}else a.kind==="side"?(f(2.6-d*.7,a.side*5.2,.75),h=38):a.kind==="nose"?(f(8.5-d*.4,a.side*1.6,.55),h=34):a.kind==="wing"?(f(-4.3,a.side*.9,1.45),Js.set(t.x+c*16,t.y+.4,t.z+u*16),h=52):(f(-.62,0,1.34),Js.set(t.x+c*14,t.y+.55,t.z+u*14),h=74);Math.abs(de.fov-h)>.05&&(de.fov=a.p&&a.set?de.fov+(h-de.fov)*Math.min(1,e*6):h,de.updateProjectionMatrix()),a.set=!0,de.up.set(0,1,0),de.lookAt(Js),!a.p&&l>20&&!om.matches&&de.rotateZ((Math.random()-.5)*.0016),de.updateMatrixWorld()}var Aw=new DataView(new ArrayBuffer(31)),Fr=new O,em=new O,_s=new O,Or=new O,Ri=se.get("cam",0);async function Rw(n){Qs(!0),ji("race"),je.classList.remove("show"),F("opts").open&&F("opts").close(),F("loading").classList.remove("off"),F("loadname").textContent=n.name,xs("grid"),F("loadby").textContent=`${n.practice?"Free practice":`${n.laps} lap${n.laps>1?"s":""}`}, ${n.desc||(n.by?`drawn by ${n.by}`:Au[n.env])}`,F("loadgrid").textContent="";for(let o of n.cars){let l=Gt("li");l.style.setProperty("--c",Ye[o.color]),l.append(Gt("i","n",o.slot+1),$a(),Gt("b","",o.name),Gt("span","",o.how||(o.id===Le?"You":""))),F("loadgrid").append(l)}F("results").hidden=!0,F("msg").classList.remove("on"),F("lights").className="",F("pause").open&&F("pause").close(),F("setup").open&&F("setup").close(),F("sharebox").open&&F("sharebox").close(),n.showLine=Me.line;let t=_t={m:n,t:null,cars:[],byId:new Map,mine:null,auto:!1,goAt:0,acc:0,sent:0,ord:[],lapT:0,best:0,last:0,stage:-1,cam:0,wrong:0,hud:0,ready:!1,watch:0,done:0,beat:n.rec?.ms||0,trace:[],lap:[],lapAt:0,secs:[],gearN:1};try{await Promise.race([Promise.all([700,800].map(o=>document.fonts.load(`${o} 40px 'Barlow Condensed'`))),Yl(1500)])}catch{}if(await Yl(40),_t!==t)return;let e=t.t=Hu(n.track);if(Za(F("loadpic"),e),await Yl(60),_t!==t)return;a1();for(let o of n.cars){let l=Hs(o.id);Object.assign(l,{name:o.name,color:o.color,bot:o.bot,ty:o.ty??1,ex:0,ez:0,eyaw:0,snap:null}),wl(e,l,o.slot),l.wet=n.time==="rain",ds(l,o.ty??1,n.wm||0),l.next=l.ty,l.speed=0,t.cars.push(l),t.byId.set(o.id,l),o.id===Le&&(t.mine=l)}t.watch=t.mine?Le:n.cars[n.cars.length-1].id,t.w=Pp(e,n,fe.tier,fe.tier==="high"||fe.tier==="mid"&&!cn.touch);for(let o of t.cars)o.wet=n.time==="rain";nn.toneMappingExposure=t.w.pal.exp,t.env=fe.tier==="low"?null:o1(t.w),t.f=new zl(t.w.scene,n.cars,fe.tier,t.w.pal,t.env?.texture,n.time==="rain"),t.w.shadows(fe.shadows);let i=1e9,s=-1e9,r=1e9,a=-1e9;for(let o=0;o<e.n;o++)i=Math.min(i,e.x[o]),s=Math.max(s,e.x[o]),r=Math.min(r,e.z[o]),a=Math.max(a,e.z[o]);t.box={x:(i+s)/2,z:(r+a)/2,w:s-i,h:a-r},g1(),F("best").textContent=F("lastl").textContent="-:--.---",F("beatk").hidden=F("beat").hidden=!t.beat,F("beat").textContent=t.beat?`${Bn(t.beat)}`:"";for(let o of F("secs").children)o.className="";F("board").textContent="";for(let o in io)delete io[o];t.rows=n.cars.map(()=>{let o=Gt("li"),l=Gt("b","n"),c=Gt("i"),u=Gt("span"),f=Gt("small"),h=Gt("u");return o.append(l,c,u,h,f),F("board").append(o),{li:o,n:l,s:u,q:f,y:h,key:""}});for(let o of t.cars)t.f.pose(o.id,o,.016,de,!0);t.f.end(.016,500),cm(t,0),t.w.follow(t.cars[0],de),nn.compile(t.w.scene,de),nn.render(t.w.scene,de),await Yl(30),_t===t&&(t.ready=!0,je.classList.toggle("practice",!!n.practice),F("tyres").hidden=!n.wm,ro(),setTimeout(()=>_t===t&&hn(n.practice?"practice":"hello",{name:n.practice?t.mine?.name:"",level:1,then:n.practice?"practice":""}),900),ge.send({t:"loaded"}),F("loading").classList.add("off"),kr=performance.now(),Kl||(Kl=!0,requestAnimationFrame(vf)))}function h1(n){if(n?.w){n.env?.dispose(),n.f.wheels.dispose(),n.f.blob.dispose();for(let t of n.f.items.values())t.tag.material.map.dispose();n.w.dispose(),nn.renderLists.dispose()}}function Qs(n){let t=_t;_t=null,rn.paused&&rn.resume(),Wl(),Xa(),t?.show&&eo.end(),h1(t),je.classList.remove("show"),F("results").hidden=!0,je.classList.remove("intro-on"),F("pause").open&&F("pause").close(),!n&&ai&&(er="",ji("lobby"),Ln&&no())}function lm(n,t,e,i){let s=Math.max(0,Math.min(.25,(e-t.stamp)/1e3)),r=t.r*s/2,a=Math.cos(r),o=Math.sin(r);return i.x=t.x+(t.vx*a+t.vz*o)*s,i.z=t.z+(t.vz*a-t.vx*o)*s,i.yaw=t.yaw+t.r*s,i}var js={},pf={},_m=n=>Math.atan2(Math.sin(n),Math.cos(n));function u1(n){let t=_t;if(!t.ready)return;let e=t.show?rn.now():ge.now(),i=6;for(let s=n.getUint8(5);s--;i+=27){let r=t.byId.get(n.getUint8(i));if(!r)continue;let a=r.spare||{};if(a.stamp=n.getUint32(i+1,!0),a.x=n.getFloat32(i+5,!0),a.z=n.getFloat32(i+9,!0),a.yaw=n.getFloat32(i+13,!0),a.vx=n.getInt16(i+17,!0)/100,a.vz=n.getInt16(i+19,!0)/100,a.r=n.getInt16(i+21,!0)/3e3,a.steer=n.getInt8(i+23)/100,a.flags=n.getUint8(i+24),a.i=n.getUint16(i+25,!0),r===t.mine){let o=t.auto;if(t.auto=!!(a.flags&Cu),t.auto&&!o&&(r.ex=r.ez=r.eyaw=0,r.snap=null),!t.auto){r.spare=a;continue}}r.snap&&(lm(r,r.snap,e,js),lm(r,a,e,pf),r.ex+=js.x-pf.x,r.ez+=js.z-pf.z,r.eyaw=_m(r.eyaw+js.yaw-pf.yaw),Math.hypot(r.ex,r.ez)>14&&(r.ex=r.ez=r.eyaw=0)),r.spare=r.snap,r.snap=a}}function Cw(n){let t=_t,e=t.byId.get(n.id)?.name;if(n.id===t.mine?.id){t.last=n.ms,t.lapT=n.total,t.cut=!1,Jl("lastl",Bn(n.ms)),F("lastl").className=n.ok?"":"bad";let i=n.ok&&(!t.best||n.ms<t.best);i&&(t.best=n.ms,Jl("best",Bn(n.ms))),F("best").className=n.fl?"purple":"",n.lap>=t.m.laps?(t.done=n.total,mi("Finished",4e3),Ep(),xs("results")):(n.lap===t.m.laps-1&&xs("last"),n.lap===t.m.laps-1&&!t.fin&&(t.fin=!0,hn("last",{name:e,level:4,then:"final"})),mi(n.lap===t.m.laps-1?"Last lap":n.fl&&n.lap>1?"Fastest lap":i&&n.lap>1?"Best lap":Bn(n.ms),2200,n.fl&&n.lap>1?"purple":""),gs(880,.12,.2,"triangle"))}else n.lap>=t.m.laps&&!t.first?mi(`${e} wins`,2600):n.fl&&n.lap>1&&mi(`Fastest lap ${e} ${Bn(n.ms)}`,2200,"purple");n.fl&&n.lap>1&&n.lap<t.m.laps&&Ms(n.id)&&hn("fastest",{name:e,level:2}),n.lap>=t.m.laps&&!t.first?hn("win",{name:e,level:5,then:"win",chance:.7}):n.lap>=t.m.laps&&n.id===t.mine?.id&&t.ord.findIndex(i=>i[0]===Le)<3&&hn("podium",{name:e,level:4}),n.lap>=t.m.laps&&(t.first=!0)}function Iw(n){let t=_t;if(n.id!==t.watch)return;if(n.k===0)for(let i of F("secs").children)i.className="";let e=F("secs").children[n.k];e.className=["yellow","green","purple"][n.c],e.textContent=(n.ms/1e3).toFixed(2),clearTimeout(t.secT),n.k===2&&(t.secT=setTimeout(()=>{[...F("secs").children].forEach((i,s)=>{i.className="",i.textContent="S"+(s+1)})},4e3))}var Vx;function mi(n,t,e=""){F("msg").textContent=n,F("msg").className="on "+e,clearTimeout(Vx),Vx=setTimeout(()=>F("msg").classList.remove("on"),t)}function cm(n,t){let e=n.box,i=Math.tan(de.fov*Math.PI/360),s=Math.max(e.h/2/i,e.w/2/i/de.aspect)*1.18+20;_s.set(e.x,s,e.z+1),Or.set(e.x,0,e.z),t||(de.up.set(0,0,-1),de.position.copy(_s),de.lookAt(Or),de.up.set(0,1,0)),n.w.scene.fog.near=260+(1-t)*4e3,n.w.scene.fog.far=1700+(1-t)*6e3}var Wx=new En,Xx=new En,mf=new O;function qx(n,t,e,i){if(Ri===3){c1(n,t,e,performance.now()),n.camYaw=null;return}let s=Math.sin(t.yaw),r=Math.cos(t.yaw),a=Math.max(0,t.speed),o=Ri;if(o===2)_s.set(t.x-s*.62,t.y+1.34,t.z-r*.62),Or.set(t.x+s*14,t.y+.55,t.z+r*14),Fr.copy(_s),em.copy(Or);else{let c=(o?4.7:6.4)+a*.012,u=o?1.7:2.5,f=n.camYaw??t.yaw;f+=_m(t.yaw-f)*(i?1:1-Math.exp(-e*7)),n.camYaw=f;let h=Math.sin(f),d=Math.cos(f);_s.set(t.x-h*c,t.y+u,t.z-d*c),n.camY=i||n.camY==null?_s.y:n.camY+(_s.y-n.camY)*(1-Math.exp(-e*9)),_s.y=Math.max(n.camY,t.y+.9),Or.set(t.x+h*7,t.y+1,t.z+d*7),Fr.copy(_s),em.copy(Or)}let l=62+Math.min(16,a*.2);Math.abs(de.fov-l)>.05&&(de.fov+=(l-de.fov)*(i?1:Math.min(1,e*4)),de.updateProjectionMatrix()),t.flags&Wn&&a>6&&!matchMedia("(prefers-reduced-motion:reduce)").matches&&(Fr.y+=(Math.random()-.5)*.07),de.position.copy(Fr),de.lookAt(em)}var kr=0,Kl=!1;function vf(n){let t=_t;if(!t||!t.ready){t?requestAnimationFrame(vf):Kl=!1;return}if(requestAnimationFrame(vf),rn.paused){kr=n;return}let e=(n-kr)/1e3;if(e<=0)return;kr=n;let i=Math.min(.1,e),s=t.show?rn.now():ge.now(),r=t.t,a=t.mine,o=t.goAt&&s>=t.goAt;e<.3&&Tw(e);let l=Lx(Me.gas),c=a&&!t.auto;pi.has("KeyC")&&d1(),pi.has("KeyR")&&f1(),pi.has("KeyH")&&je.classList.toggle("nohud"),pi.has("KeyE")&&(t.gearN=Math.min(8,t.gearN+1)),pi.has("KeyQ")&&(t.gearN=Math.max(1,t.gearN-1)),pi.has("KeyB")&&m1(),pi.has("KeyT")&&ym(),pi.clear();for(let v of t.cars){if(v===a&&c)continue;let y=v.snap;if(y){lm(v,y,s,js);let M=Math.exp(-i*8);v.ex*=M,v.ez*=M,v.eyaw*=M,v.x=js.x+v.ex,v.z=js.z+v.ez,v.yaw=js.yaw+v.eyaw,v.vx=y.vx,v.vz=y.vz,v.r=y.r,v.steer=y.steer,v.flags=y.flags,v.i=y.i,v.speed=y.vx*Math.sin(v.yaw)+y.vz*Math.cos(v.yaw),$i(r,v)}}if(t.show)return Zw(t,i,s,n);if(c){if(o){t.acc=Math.min(t.acc+i,.12);let v={steer:l.steer,throttle:l.throttle,brake:l.brake,boost:l.boost};if(Me.man&&!cn.touch){let M=a.speed,w=(t.gearN-1)*11,S=t.gearN*11.6;t.gearN<8&&M>S?v.throttle=0:M<w*.8&&(v.throttle*=.4)}for(a.pit||hp(r,a,v,Zx[Me.aid]);t.acc>=fi;){t.acc-=fi;let M=Bu(a,t.cars);t.tow=M;let w=a.pit,S=Uu(r,a,fi);a.pit===2&&w<2&&ge.send({t:"pitin",ty:a.ty}),a.served&&(a.served=!1,ge.send({t:"pitout",ty:a.ty}),a.pen=0,t.f.tyre(Le,a.ty),Xn("gun",.5,1.2)),Nu(r,a,S||v,fi,M),S?t.pg=S:t.pg=null,a.hit>2.5&&(Zu(a.hit),hm(a.hit));for(let _ of t.cars)if(_!==a){let b=Ou(a,_);b&&b.v>5.5&&s-(_.metAt||-9e9)>1500&&(_.metAt=s,ge.send({t:"touch",id:_.id,v:b.v,f:b.f,along:b.along}));let E=Fu(a,_,.5);E>1.5&&(Zu(E),hm(E))}Lu(r,a)&&(t.lastTrace=t.lap,t.lap=[],t.lapAt=s,t.trace=[])}for(t.lapAt||(t.lapAt=t.goAt);t.lap.length/3*100<=s-t.lapAt&&t.lap.length<7200;)t.lap.push(Math.round(a.x*10),Math.round(a.z*10),Math.round(a.yaw*100));s-(t.trT||0)>120&&(t.trT=s,t.trace.push([a.x,a.z]),t.trace.length>1400&&t.trace.shift()),t.gas=(t.pg||v).throttle,t.brk=(t.pg||v).brake,ww(t);let y=Math.sin(a.yaw)*a.cx+Math.cos(a.yaw)*a.cz<-.2;t.wrong=y||Math.abs(a.speed)<2.5&&s-t.goAt>4e3?t.wrong+i:0,F("putback").hidden=!(t.wrong>1.4&&!t.done),a.pit&&(t.wrong=0),y&&t.wrong>.6&&s-(t.ww||0)>1500&&(t.ww=s,mi("Wrong way",1600,"bad"))}s-t.sent>1e3/wu-3&&(t.sent=s,Lw(a,s-t.acc*1e3))}else t.auto&&!t.done&&o&&!document.hidden&&s-(t.askT||0)>600&&(t.askT=s,t.acc=0,ge.send({t:"back"}));let u=a&&!t.done;u&&(t.watch=a.id);let f=t.byId.get(t.watch)||t.cars[0];je.classList.toggle("idle",!u),F("watch").hidden!==!!u&&(F("watch").hidden=!!u);let h=a?.x,d=a?.z,p=a?.yaw;c&&o&&(a.x+=a.vx*t.acc,a.z+=a.vz*t.acc,a.yaw+=a.r*t.acc);let x=t.goAt?t.goAt-s:1e9,g=1-Math.max(0,Math.min(1,(x-4300)/2900));if(je.classList.toggle("intro-on",g<=.35),g<=0)cm(t,0),t.w.scene.fog.near=4e3,t.w.scene.fog.far=9e3;else if(g<1){de.fov=62,de.updateProjectionMatrix(),cm(t,0),mf.copy(de.position),Wx.copy(de.quaternion),t.camYaw=null,qx(t,f,i,!0),Xx.copy(de.quaternion),Fr.copy(de.position);let v=g*g*(3-2*g),y=v**.55;de.position.lerpVectors(mf,Fr,y),de.position.y=mf.y+(Fr.y-mf.y)*y,de.quaternion.slerpQuaternions(Wx,Xx,v*v);let M=t.w.pal.fog;t.w.scene.fog.near=4e3+(M[0]-4e3)*v,t.w.scene.fog.far=9e3+(M[1]-9e3)*v}else t.w.scene.fog.near=t.w.pal.fog[0],t.w.scene.fog.far=t.w.pal.fog[1],qx(t,f,i,t.lastWatch!==t.watch),t.lastWatch=t.watch;for(let v of t.cars)t.f.pose(v.id,v,i,de,v===f||Ri===3);{let v=t.m.rec?.ghost,y=null;if(v&&Me.ghost&&o&&u&&t.lapAt){let M=(s-t.lapAt)/100,w=Math.floor(M)*3,S=M%1;if(w>=0&&w+5<v.length){let _=t.gc||(t.gc=Hs(0));_.x=(v[w]+(v[w+3]-v[w])*S)/10,_.z=(v[w+1]+(v[w+4]-v[w+1])*S)/10,_.yaw=v[w+2]/100+_m((v[w+5]-v[w+2])/100)*S,$i(r,_,!t.gi),t.gi=1,y=_}}(y||t.f.gh)&&t.f.ghost(y)}t.f.end(i,nn.domElement.height*.9),t.w.follow(f,de),t.w.time(n/1e3);let m=!t.goAt||x>4e3?0:x>0?Math.min(5,1+Math.floor((4e3-x)/800)):x>-1300?9:10;if(m!==t.stage){t.stage=m,t.w.lights(m===10?0:m);let v=F("lights");v.className=m>0&&m<10?m===9?"on g":"on":"",[...v.children].forEach((y,M)=>y.className=m<9&&M<m?"r":""),m>0&&m<6&&Xn("light",.8),m===9&&(Xn("green",.8),xs("race"),hn(t.m.practice?"green":"go",{level:5}))}Pw(t,f,l,o,u,i),l1(t,f,i,g>.98&&Ri!==3),c&&(a.x=h,a.z=d,a.yaw=p),Fw(t,f,l,o,u),n-t.hud>90&&(t.hud=n,Bw(t,f,l,s,o,u))}function Pw(n,t,e,i,s,r){if(!F("results").hidden)return;let a=Ri===3?n.shot?.p?"tv":n.shot?.kind==="halo"?"halo":"close":["chase","close","halo"][Ri];wp(a);let o=de.position,l=Or.set(1,0,0).applyQuaternion(de.quaternion),c=a==="tv",u=c?0:t.vx,f=c?0:t.vz,h=n.cars.map(m=>{let v=m.x-o.x,y=m.y-o.y,M=m.z-o.z,w=Math.max(1,Math.hypot(v,y,M)),S=m===t&&!c,_=-((m.vx-u)*v+(m.vz-f)*M)/w,b=S&&s&&Me.man&&!cn.touch,E=!i&&m===n.mine;return{id:m.id,me:S,u:m.speed,rpm:E?.1+e.throttle*(.62+Math.random()*.03):b?Math.max(.08,Math.min(1,(t.speed-(n.gearN-1)*9)/24)):void 0,gear:b?n.gearN:void 0,gas:m===n.mine&&s?i?n.gas>.1:e.throttle>.1:i?!(m.flags&Yi)&&m.pit!==3:!1,vol:S?.9:Math.min(1,9/(w+3))*(c?1.5:.85),pan:S?0:Math.max(-.85,Math.min(.85,(v*l.x+M*l.z)/w)),dop:S?1:Math.max(.72,Math.min(1.4,343/(343-Math.max(-90,Math.min(90,_))*.9))),dist:S?0:w}}).sort((m,v)=>v.me-m.me||v.vol-m.vol).slice(0,3);Yu(h,r);let d=t.flags&Wn,p=Math.abs(t.d),x=c?.4:1,g=n.t.pit?Math.min(t.i,n.t.n-t.i)*n.t.ds:999;$u({slide:(t.flags&(Na|fs)&&!d?1:0)*x,kerb:!d&&p>6.5-.9&&p<6.5+1?x:0,dirt:d?x:0,u:t.speed,rain:n.w.wet?1:0,spray:n.w.wet?x:0,crowd:Math.max(0,1-g/160)}),t.pit===3&&!n.gunned&&(n.gunned=!0,Xn("gun",.8),setTimeout(()=>_t===n&&Xn("gun",.7,1.12),1150)),t.pit!==3&&(n.gunned=!1)}function Lw(n,t){if(!ge.open)return;let e=Aw;e.setUint8(0,1),e.setUint32(1,Math.max(0,Math.round(t)),!0),[n.x,n.z,n.yaw,n.vx,n.vz,n.r].forEach((i,s)=>e.setFloat32(5+s*4,i,!0)),e.setInt8(29,Math.round(n.steer*100)),e.setUint8(30,n.flags),ge.raw(e.buffer)}var hm=n=>{if(cn.touch)try{navigator.vibrate?.(Math.min(60,n*5))}catch{}};function f1(){let n=_t;!n?.mine||n.auto||!n.goAt||ge.now()<n.goAt||ge.now()-(n.putT||0)<2500||(n.putT=ge.now(),Du(n.t,n.mine),n.wrong=0,F("putback").hidden=!0,n.camYaw=null)}F("putback").onclick=f1;var d1=()=>{Ri=(Ri+1)%4,_t&&(_t.camYaw=null,mi(["Chase camera","Close camera","Driver camera","TV cameras"][Ri],1100)),se.set("cam",Ri)};F("cam").onclick=d1;var p1=n=>{let t=_t;if(!t)return;let e=t.cars.findIndex(i=>i.id===t.watch);t.watch=t.cars[(e+n+t.cars.length)%t.cars.length].id};F("prev").onclick=()=>p1(-1);F("next").onclick=()=>p1(1);Px(F("steer"),document.querySelector("#stick b"),F("gas"),F("brake"),F("boostb"));var io={},Jl=(n,t)=>{io[n]!==t&&(io[n]=t,F(n).textContent=t)},Dw=()=>{let n=navigator.getGamepads&&[...navigator.getGamepads()].some(t=>t?.connected);return cn.touch?[Me.gas?"Throttle is automatic. Drag on the left to steer.":"Hold Throttle when the lights go green.","Drag anywhere on the left half to steer.","Pit when the tyre blocks turn red."]:n?["Hold the right trigger when the lights go green.","Steer with the left stick.","Left trigger brakes."]:[Me.gas?"Throttle is automatic.":"Hold the up arrow when the lights go green.","Steer with the left and right arrows.","Shift is boost. B calls a pit stop."]},Nw=new uf(F("dial")),Uw=new ff(F("tyres"));function Fw(n,t,e,i,s){let r=Dl(t.speed),a=Me.man&&!cn.touch&&s,o=a?Math.max(.08,Math.min(1,(t.speed-(n.gearN-1)*9)/24)):r.rpm,l=!i&&s;Nw.draw({u:t.speed,rpm:l?e.throttle*(.7+Math.random()*.08)+.1:o,gear:t.speed<-.5?"R":l||t.pit===3?"N":a?n.gearN:r.n,gas:s&&i?n.gas||0:s?e.throttle:t.flags&Yi?0:1,brk:s&&i?n.brk||0:t.flags&Yi?1:0,ers:s?t.ers:1,boost:t.flags&Ru,flash:o>.95&&r.n<8&&!l})}function m1(){let n=_t?.mine;if(!(!n||_t.auto||!_t.goAt||_t.done)&&!(n.pit>=2)){if(ge.now()<_t.goAt)return ym();n.box=!n.box,n.pit=0,mi(n.box?`Pitting this lap for ${ln[n.next].name.toLowerCase()} tyres`:"Stop cancelled",1800)}}function ym(){let n=_t?.mine;!n||_t.auto||_t.done||!_t.m.wm||(n.next=(n.next+1)%3,(!_t.goAt||ge.now()<_t.goAt)&&(ds(n,n.next),_t.f.tyre(Le,n.next),jx(n.next)),_t.pk="")}F("pitbtn").onclick=n=>{n.target.closest("i")?ym():m1()};function Ow(n,t){let e=n.mine,i=F("pitbtn");if(i.hidden=!t||!n.m.wm,!t||!e)return;n.m.wm&&Uw.draw(e.wt,e.temp,ln[e.ty]);let s=!n.goAt||ge.now()<n.goAt,r=ln[e.next],a=s?"Start on":e.pit===3?`Stopped ${Math.max(0,e.hold).toFixed(1)}`:e.pit>=2?"Pit lane":e.box?"Pit this lap":"Pit for",o=a+e.next+(e.w>.75);if(o===n.pk)return;n.pk=o,i.textContent="",i.className=e.box||e.pit?"on":e.w>.75?"warn":"";let l=Gt("i","",r.name);l.style.setProperty("--t",r.color),i.append(Gt("span","",a),l),cn.touch||i.append(Gt("kbd","",s?"T":"B"))}function Bw(n,t,e,i,s,r){let a=n.ord.length?n.ord:n.cars.map(p=>[p.id,0,p.prog,0]),o=a.findIndex(p=>p[0]===t.id),l=a[o];Ow(n,r),Jl("lap",n.m.practice?`Practice, lap ${(l?.[1]||0)+1}`:`Lap ${Math.min(n.m.laps,(l?.[1]||0)+1)} of ${n.m.laps}`),Jl("now",n.done?Bn(n.done):s?Bn(i-n.goAt-(r?n.lapT:0)):"0:00.000"),F("now").className=n.cut?"bad":"",r||Jl("who",`${n.done?"Watching":"Spectating"} ${t.name}`);let c=a[0],u=innerHeight<480||innerWidth<innerHeight,f=u?Math.max(0,Math.min(o-2,a.length-5)):0,h=u?f+5:99;if(a.forEach((p,x)=>{let g=n.rows[x],m=n.byId.get(p[0]);if(!g||!m)return;let v=p[4]?` +${p[4]}s`:"",y=n.m.practice?p[7]?Bn(p[7]):"No time":(m.flags&ii?"Pit":p[3]?"Finished":x?"+"+(Math.max(0,c[2]-p[2])/Math.max(28,m.speed)).toFixed(1):"Leader")+v,M=x>=f&&x<h,w=ln[m===n.mine?m.ty:p[5]??1],S=p[0]+y+M+w.k;g.key!==S&&(g.key=S,g.n.textContent=x+1,g.s.textContent=m.name,g.q.textContent=y,g.q.className=v?"pen":"",g.y.textContent=n.m.wm?w.k:"",g.y.style.setProperty("--t",w.color),g.li.style.setProperty("--c",Ye[m.color]),g.li.className=m.id===n.mine?.id?"me":"",g.li.hidden=!M)}),n.closeAt&&!n.done&&r){let p=Math.ceil((n.closeAt-i)/1e3);p>=0&&p!==n.cs&&(p%10===0||p<=5)&&(n.cs=p,mi(`Race closes in ${p}`,900))}let d="";if(r&&se.get("taught",0)<2){let p=n.hints||(n.hints=Dw()),x=i-n.goAt;d=!n.goAt||x<2500?n.goAt&&x>-5e3?p[0]:"":x<7500?p[1]:x<13e3?p[2]:"",x>13500&&!n.taught&&(n.taught=!0,se.set("taught",se.get("taught",0)+1))}io.hint2!==d&&(d&&(F("hint2").textContent=d),io.hint2=d,F("hint2").classList.toggle("on",!!d)),kw(n,t)}var $l=null,ys=null;function g1(){let n=_t;if(!n?.t)return;let t=F("map"),e=Math.min(2,devicePixelRatio||1),i=t.getBoundingClientRect(),s=Math.max(80,i.width)*e;t.width=t.height=s,$l=document.createElement("canvas"),$l.width=$l.height=s;let r=$l.getContext("2d"),a=n.box,o=(s-34*e)/Math.max(a.w,a.h);ys={k:o,x:s/2-a.x*o,y:s/2-a.z*o,d:e};let l=()=>{r.beginPath();for(let c=0;c<n.t.n;c+=2)r.lineTo(n.t.x[c]*o+ys.x,n.t.z[c]*o+ys.y);r.closePath()};r.lineJoin="round",r.strokeStyle="#ffffff",r.lineWidth=3*e,l(),r.stroke()}function kw(n,t){let e=F("map"),i=e.getContext("2d");i.clearRect(0,0,e.width,e.height),i.drawImage($l,0,0);let s=(r,a)=>{i.beginPath(),i.arc(r.x*ys.k+ys.x,r.z*ys.k+ys.y,a*ys.d,0,7),i.fillStyle=Ye[r.color],i.fill(),i.lineWidth=1.5*ys.d,i.strokeStyle=r===t?"#fff":"#23252c",i.stroke()};for(let r of n.cars)r!==t&&s(r,4);s(t,6.5)}var to=null,Ks="class";function x1(n){let t=_t;to=n,Xa(),xs("results"),F("pause").open&&F("pause").close();let e=n.rows.findIndex(a=>a.id===Le),i=n.rows[0],s=n.rows[e];F("winner").textContent=e===0?"You win":e>0?`You finished P${e+1}`:`${i.name} wins`;let r=n.rows.filter(a=>a.best).sort((a,o)=>a.best-o.best)[0];F("rsub").textContent=[`${t.m.name}, ${t.m.laps} lap${t.m.laps>1?"s":""}`,r&&`Fastest lap ${Bn(r.best)} by ${r.id===Le?"you":r.name}`].filter(Boolean).join(". "),Ks="class",zn==="tour"&&Ww(n),F("tabs").lastElementChild.hidden=zn!=="tour",b1(),v1(),F("results").hidden=!1,F("putback").hidden=!0,t.done||(t.done=1),F("share").hidden=!bs.get(t.m.wall)}for(let n of F("tabs").children)n.onclick=()=>{Ks=n.dataset.t,v1()};function v1(){if(Ks==="tour")return Xw();let n=to,t=F("rbody");t.textContent="";for(let u of F("tabs").children)u.setAttribute("aria-checked",u.dataset.t===Ks);let e=Math.min(...n.rows.filter(u=>u.best).map(u=>u.best)),i=n.rows[0].total,s=Math.max(...n.rows.map(u=>u.top||0)),r=u=>{let f=Gt("td","who"),h=Gt("i");return h.style.setProperty("--c",Ye[u.color]),f.append(h,Gt("b","",u.name)),f},a=u=>{let f=Gt("td","used");for(let h of u.used||[]){let d=Gt("u","",ln[h].k);d.style.setProperty("--t",ln[h].color),f.append(d)}return f},o=Gt("table",Ks),l=Gt("tr"),c=(...u)=>u.forEach(f=>l.append(Gt("th","",f)));if(Ks==="class")c("","Driver","Time","Penalty","Best lap","Tyres","Top speed","Started"),o.append(l),n.rows.forEach(u=>{let f=Gt("tr",u.id===Le?"me":""),h=u.slot-u.pos,d=Gt("td",h>0?"up":h<0?"dn":"",`P${u.slot}${h?` ${h>0?"\u25B2":"\u25BC"}${Math.abs(h)}`:""}`);f.append(Gt("td","n",u.pos),r(u),Gt("td","",u.total?u.pos===1?Bn(u.total):`+${((u.total-i)/1e3).toFixed(3)}`:`Lap ${u.lap+1}, not finished`),Gt("td",u.pen?"pn":"",u.pen?`+${u.pen}s`:""),Gt("td",u.best===e?"purple":"",u.best?Bn(u.best):""),a(u),Gt("td",u.top===s?"purple":"",u.top?`${u.top} km/h`:""),d),o.append(f)});else if(Ks==="laps"){c("Driver");let u=Math.max(1,...n.rows.map(f=>f.laps?.length||0));for(let f=0;f<u;f++)c(`Lap ${f+1}`);o.append(l);for(let f of n.rows){let h=Gt("tr",f.id===Le?"me":"");h.append(r(f));for(let d=0;d<u;d++){let p=f.laps?.[d];h.append(Gt("td",p?p<0?"bad":p===e?"purple":p===f.best?"green":"":"",p?Bn(Math.abs(p)):""))}o.append(h)}}else{let u=n.rows.length,f=Math.max(1,...n.rows.map(y=>y.hist?.length||0)),h=900,d=46*u+30,p=y=>60+y/f*(h-240),x=y=>28+(y-1)*46,g="http://www.w3.org/2000/svg",m=(y,M,w)=>{let S=document.createElementNS(g,y);for(let _ in M)S.setAttribute(_,M[_]);return w!==void 0&&(S.textContent=w),S},v=m("svg",{viewBox:`0 0 ${h} ${d}`,class:"chart"});for(let y=0;y<=f;y++)v.append(m("line",{x1:p(y),x2:p(y),y1:10,y2:d-26,class:"gl"}),m("text",{x:p(y),y:d-4,"text-anchor":"middle",class:"ax"},y?f<12||y%2===0?`Lap ${y}`:"":"Grid"));for(let y of[...n.rows].reverse()){let M=[y.slot,...y.hist||[]],w=Ye[y.color];v.append(m("polyline",{points:M.map((S,_)=>`${p(_)},${x(S)}`).join(" "),stroke:w,class:y.id===Le?"mine":""})),M.forEach((S,_)=>v.append(m("circle",{cx:p(_),cy:x(S),r:y.id===Le?7:5,fill:w}))),v.append(m("text",{x:44,y:x(y.slot)+6,"text-anchor":"end"},y.slot),m("text",{x:p(M.length-1)+16,y:x(M[M.length-1])+6,class:y.id===Le?"mt":""},y.name))}t.append(v);return}t.append(o)}var um=0,_1=()=>{let n=bs.get(_t?.m.wall),t=to?.rows.find(e=>e.id===Le);for(let e of F("shape").children)e.setAttribute("aria-checked",+e.dataset.s===um);n&&yx(F("card"),Qu(n),{name:n.name,head:t?`P${t.pos} of ${to.rows.length}`:`${to.rows[0].name} wins`,lines:[t?.best&&`Best lap ${Bn(t.best)}`,`${(n.len/1e3).toFixed(2)} km, ${n.corners} corners`,n.by?`Drawn by ${n.by}`:""].filter(Boolean)},!!um)};F("share").onclick=()=>{_1(),F("sharebox").showModal()};F("shareclose").onclick=()=>F("sharebox").close();for(let n of F("shape").children)n.onclick=()=>{um=+n.dataset.s,_1()};F("saveimg").onclick=()=>F("card").toBlob(n=>{let t=new File([n],"chalk-gp.png",{type:"image/png"});if(cn.touch&&navigator.canShare?.({files:[t]}))return navigator.share({files:[t]}).catch(()=>{});let e=Gt("a");e.href=URL.createObjectURL(n),e.download="chalk-gp.png",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),4e3)},"image/png");F("copylink").onclick=async()=>{let n=bs.get(_t?.m.wall),t=to?.rows.find(i=>i.id===Le);if(!n)return;let e=vx(am+(am.endsWith("/")?"":"/"),n,t?.best?{name:t.name,ms:t.best}:n.rec);try{await navigator.clipboard.writeText(e)}catch{let i=Gt("textarea");i.value=e,F("sharebox").append(i),i.select();let s=document.execCommand("copy");if(i.remove(),!s)return zr("The browser blocked copying.")}zr("Link copied. Send it to anyone who can open this site.")};addEventListener("keydown",n=>{n.target.matches?.("input")||(je.dataset.screen==="race"&&(n.key==="Escape"||n.code==="KeyP")&&!document.querySelector("dialog[open]")&&(n.preventDefault(),xm()),n.code==="KeyM"&&Hr&&(Me.snd=!Me.snd,F("o-snd").checked=Me.snd,so(),zr(Me.snd?"Sound on":"Sound off")))});document.addEventListener("visibilitychange",()=>{document.hidden?(Xe()&&_t&&!_t.show&&_t.ready&&F("results").hidden&&!F("pause").open&&xm(),Xa(),qa(!0)):(kr=performance.now(),rn.paused||qa(!1),Hr&&!kn.open&&kn.ws?.readyState>1&&kn.connect(kn.hello))});function jl(){return se.get("level","quick")}var fm=()=>({laps:3,grid:8,time:"day",...se.get("rules",{}),pace:jl()}),zw=[["p1","day"],["p2","sunset"],["p4","rain"],["p3","day"],["p6","sunset"],["p5","dusk"]],Hw=["Okafor","Lindqvist","Tanaka","Haddad","Pires","Novak","Duval"],Yx=[10,8,6,5,4,3,2,1],Gw=n=>{let t={};for(let e of[...Ba.map(i=>i.id),...n.map(i=>i.id)]){let i=se.get("rec."+e,null);i&&(t[e]=i)}return t};function yf(n,t={}){zn=n,Hr&&Ql(),ge=tr,Qs(!0),ro(),je.classList.remove("show");let e=xf();tr.begin({name:dm(),color:se.get("color",null)??0},{extra:e,recs:Gw(e),rules:fm(),...t})}function nr(){zn="menu",tr.end(),ai="",Ln=null,nm(),_t&&!_t.show&&Qs(!0),Hr&&Ql(),ge=tr,F("results").hidden=!0,ji("home"),Mm();let n=se.get("tour",null);F("tourline").textContent=n?.i?`Race ${n.i+1} of 6 is next`:"Six circuits, points for every finish",bm(!0)}var Mf=n=>{yf(n,n==="prac"?{rules:{...fm(),grid:0,...se.get("rulesP",{}),kind:"practice",pace:jl()}}:n==="time"?{rules:{...fm(),laps:5,...se.get("rulesT",{}),grid:0,wear:"off",pens:!1,pace:jl()}}:{}),F("solobox").append(F("rules")),er="",ji("lobby"),Vw()},Vw=()=>setTimeout(()=>Ln&&no(),0);F("m-prac").onclick=()=>Mf("prac");F("name0").value=se.get("name","");F("name0").onchange=()=>{let n=F("name0").value.trim();se.set("name",n),F("name").value=n,ro()};F("name0").onkeydown=n=>{n.key==="Enter"&&F("name0").blur()};F("m-quick").onclick=()=>Mf("quick");F("m-time").onclick=()=>Mf("time");F("m-friends").onclick=()=>Jx();F("m-draw").onclick=()=>{yf("draw"),setTimeout(n1,0)};F("lobbyback").onclick=()=>{Xe()?nr():ge.send({t:"exit"})};F("tomenu").onclick=()=>{Xe()||Ql(),nr()};function y1(n,t){let e=xf(),i="m"+Date.now().toString(36);for(e.unshift({id:i,desc:"Your circuit",...n});e.length>12;)se.del("rec."+e.pop().id);se.set("mine",e),t&&se.set("rec."+i,{...t,color:7}),yf("draw"),setTimeout(()=>{ge.send({t:"vote",id:i}),ge.send({t:"start"})},0)}F("forget").onclick=()=>{let n=pm()?.vote||xf()[0]?.id;se.set("mine",xf().filter(t=>t.id!==n)),se.del("rec."+n),Mf(zn)};F("m-tour").onclick=()=>{let n=se.get("tour",null);(!n||n.i>=6)&&se.set("tour",{i:0,pts:{}}),M1()};function M1(){let n=se.get("tour",{i:0,pts:{}}),[t,e]=zw[n.i];yf("tour",{roster:Hw,rules:{laps:3,grid:8,time:e,pace:jl()}}),setTimeout(()=>{ge.send({t:"vote",id:t}),ge.send({t:"start"})},0)}function Ww(n){let t=se.get("tour",{i:0,pts:{}});if(!_t.scored){_t.scored=!0;for(let e of n.rows){let i=e.id===Le?"*":e.name;t.pts[i]=(t.pts[i]||0)+(Yx[e.pos-1]||0)}if(t.i++,t.last=Object.fromEntries(n.rows.map(e=>[e.id===Le?"*":e.name,Yx[e.pos-1]||0])),se.set("tour",t),_t.tour=t,t.i>=6){let e=Object.entries(t.pts).sort((i,s)=>s[1]-i[1])[0][0];F("winner").textContent=e==="*"?"You win the tour":`${e} wins the tour`,Ks="tour"}}}function Xw(){let n=_t.tour,t=F("rbody"),e=Gt("table","class"),i=Gt("tr");t.textContent="";for(let s of F("tabs").children)s.setAttribute("aria-checked",s.dataset.t==="tour");for(let s of["","Driver","This race","Points"])i.append(Gt("th","",s));e.append(i),Object.entries(n.pts).sort((s,r)=>r[1]-s[1]).forEach(([s,r],a)=>{let o=Gt("tr",s==="*"?"me":""),l=Gt("td","who");l.append(Gt("b","",s==="*"?dm():s)),o.append(Gt("td","n",a+1),l,Gt("td","",`+${n.last[s]||0}`),Gt("td","",r)),e.append(o)}),t.append(e)}function b1(){let n=zn==="tour"&&_t?.tour;F("nextrace").hidden=!n,F("nextrace").textContent=n&&n.i>=6?"New tour":"Next race",F("rematch").classList.toggle("go",!n),zn==="tour"&&(F("rematch").hidden=F("tolobby").hidden=!0),F("tomenu").textContent=Xe()?"Main menu":"Leave",F("rwait").textContent=Xe()?n&&n.i<6?`Race ${n.i} of 6 done`:"":F("rwait").textContent}F("nextrace").onclick=()=>{_t.tour.i>=6&&se.set("tour",{i:0,pts:{}}),M1()};function Mm(){let n=[["t-gas","gas","Auto throttle"],["t-snd","snd","Sound"],["t-mus","mus","Music"]];for(let[t,e,i]of n)F(t).textContent=`${i}: ${Me[e]?"on":"off"}`,F(t).setAttribute("aria-pressed",Me[e]),F("o-"+e).checked=Me[e];for(let t of F("level").children)t.setAttribute("aria-checked",t.dataset.v===jl())}for(let n of["gas","snd","mus"])F("t-"+n).onclick=()=>{Me[n]=!Me[n],so()};for(let n of F("level").children)n.onclick=()=>{se.set("level",n.dataset.v),Mm()};F("t-more").onclick=_f;if(Ox){let n=Ox;F("m-dare").hidden=!1,F("m-draw").classList.remove("go"),F("m-dare").children[0].textContent=`Race ${n.name}`,F("m-dare").children[1].textContent=n.rec?`${n.rec.name} set ${Bn(n.rec.ms)}. Your turn.`:"Someone sent you this circuit.",F("m-dare").onclick=()=>{history.replaceState(null,"",location.pathname+location.hash),F("m-dare").hidden=!0,F("m-draw").classList.add("go"),y1({name:n.name.slice(0,18),env:yl.includes(n.env)?n.env:"country",pts:n.pts,flip:n.flip,start:n.start,desc:"From a challenge"},n.rec)}}var qw=matchMedia("(prefers-reduced-motion:reduce)").matches,eo=new Il(n=>Yw(n));function bm(){if(qw||_t?.show)return;Qs(!0);let n=Ba[Math.random()*Ba.length|0];eo.begin({name:"",color:9},{watch:!0,rules:{laps:10,grid:8,pace:"quick",time:["rain","rain","sunset","day"][Math.random()*4|0]}}),setTimeout(()=>{eo.send({t:"vote",id:n.id}),eo.send({t:"start"})},30)}function Yw(n){n.t==="race"?$w(n):_t?.show&&(n.t==="go"?_t.goAt=n.at:n.t==="snap"?u1(n.v):n.t==="ord"?_t.ord=n.o:n.t==="results"&&eo.send({t:"restart"}))}async function $w(n){if(_t&&!_t.show)return;if(_t?.show){let s=_t;_t=null,h1(s)}let t=_t={m:n,show:!0,cars:[],byId:new Map,mine:null,goAt:0,ord:[],ready:!1};try{await document.fonts.load("700 40px 'Barlow Condensed'")}catch{}if(await Yl(60),_t!==t)return;let e=t.t=Hu(n.track);n.showLine=!1,a1();for(let s of n.cars){let r=Hs(s.id);Object.assign(r,{name:s.name,color:s.color,bot:!0,ex:0,ez:0,eyaw:0,snap:null}),wl(e,r,s.slot),t.cars.push(r),t.byId.set(s.id,r)}let i=fe.tier==="high"?"mid":fe.tier;t.w=Pp(e,n,i,fe.tier==="high"||fe.tier==="mid"&&!cn.touch),nn.toneMappingExposure=t.w.pal.exp,t.env=i==="low"?null:o1(t.w),t.f=new zl(t.w.scene,n.cars,i,t.w.pal,t.env?.texture,n.time==="rain");for(let s of t.f.items.values())s.tag.material.opacity=0;t.cam=null,t.ready=!0,eo.send({t:"loaded"}),je.classList.add("show"),kr=performance.now(),Kl||(Kl=!0,requestAnimationFrame(vf))}function Zw(n,t,e,i){let s=je.dataset.screen;if(s!=="home"&&s!=="hall")return;let r=n.t,a=n.byId.get(n.ord[1]?.[0]??n.cars[0].id)||n.cars[0],o=r.n,l=n.cam;c1(n,a,t,i),n.shot.kind==="halo"&&(n.shot.at-=9e3),innerWidth>900?de.setViewOffset(innerWidth,innerHeight,-innerWidth*.17,0,innerWidth,innerHeight):de.clearViewOffset(),n.w.scene.fog.near=n.w.pal.fog[0],n.w.scene.fog.far=n.w.pal.fog[1];for(let c of n.cars)n.f.pose(c.id,c,t,de,!0);n.f.end(t,nn.domElement.height*.9),n.w.follow(a,de),n.w.time(i/1e3),l1(n,a,t,!1),de.clearViewOffset()}{let n=new URLSearchParams(location.search).get("r");n?(history.replaceState(null,"",location.pathname+location.hash),Jx(n)):nr()}location.hash==="#debug"&&(window.__dbg={setCam:n=>{Ri=n,_t&&(_t.camYaw=null)},board:en,booth:jp,opt:Me,assist:hp,AIDS:Zx,get G(){return _t},perf:fe,get R3(){return nn},cam3:de,input:cn,snd:Ku,showResults:x1,clock:rn,get mode(){return zn},get net(){return ge}});
