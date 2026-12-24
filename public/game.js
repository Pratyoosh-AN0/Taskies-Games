var Qp=Object.create;var Ic=Object.defineProperty;var jp=Object.getOwnPropertyDescriptor;var tm=Object.getOwnPropertyNames;var em=Object.getPrototypeOf,nm=Object.prototype.hasOwnProperty;var im=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},sm=(n,t)=>{for(var e in t)Ic(n,e,{get:t[e],enumerable:!0})},rm=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of tm(t))!nm.call(n,s)&&s!==e&&Ic(n,s,{get:()=>t[s],enumerable:!(i=jp(t,s))||i.enumerable});return n};var am=(n,t,e)=>(e=n!=null?Qp(em(n)):{},rm(t||!n||!n.__esModule?Ic(e,"default",{value:n,enumerable:!0}):e,n));var Jf=im(($f,Zf)=>{var Yf=(function(){var n=function(p,b){var y=236,w=17,v=p,m=e[b],M=null,T=0,C=null,I=[],L={},N=function(V,Y){T=v*4+17,M=(function(W){for(var H=new Array(W),tt=0;tt<W;tt+=1){H[tt]=new Array(W);for(var _t=0;_t<W;_t+=1)H[tt][_t]=null}return H})(T),B(0,0),B(T-7,0),B(0,T-7),J(),et(),nt(V,Y),v>=7&&ut(V),C==null&&(C=Lt(v,m,I)),ot(C,Y)},B=function(V,Y){for(var W=-1;W<=7;W+=1)if(!(V+W<=-1||T<=V+W))for(var H=-1;H<=7;H+=1)Y+H<=-1||T<=Y+H||(0<=W&&W<=6&&(H==0||H==6)||0<=H&&H<=6&&(W==0||W==6)||2<=W&&W<=4&&2<=H&&H<=4?M[V+W][Y+H]=!0:M[V+W][Y+H]=!1)},$=function(){for(var V=0,Y=0,W=0;W<8;W+=1){N(!0,W);var H=s.getLostPoint(L);(W==0||V>H)&&(V=H,Y=W)}return Y},et=function(){for(var V=8;V<T-8;V+=1)M[V][6]==null&&(M[V][6]=V%2==0);for(var Y=8;Y<T-8;Y+=1)M[6][Y]==null&&(M[6][Y]=Y%2==0)},J=function(){for(var V=s.getPatternPosition(v),Y=0;Y<V.length;Y+=1)for(var W=0;W<V.length;W+=1){var H=V[Y],tt=V[W];if(M[H][tt]==null)for(var _t=-2;_t<=2;_t+=1)for(var mt=-2;mt<=2;mt+=1)_t==-2||_t==2||mt==-2||mt==2||_t==0&&mt==0?M[H+_t][tt+mt]=!0:M[H+_t][tt+mt]=!1}},ut=function(V){for(var Y=s.getBCHTypeNumber(v),W=0;W<18;W+=1){var H=!V&&(Y>>W&1)==1;M[Math.floor(W/3)][W%3+T-8-3]=H}for(var W=0;W<18;W+=1){var H=!V&&(Y>>W&1)==1;M[W%3+T-8-3][Math.floor(W/3)]=H}},nt=function(V,Y){for(var W=m<<3|Y,H=s.getBCHTypeInfo(W),tt=0;tt<15;tt+=1){var _t=!V&&(H>>tt&1)==1;tt<6?M[tt][8]=_t:tt<8?M[tt+1][8]=_t:M[T-15+tt][8]=_t}for(var tt=0;tt<15;tt+=1){var _t=!V&&(H>>tt&1)==1;tt<8?M[8][T-tt-1]=_t:tt<9?M[8][15-tt-1+1]=_t:M[8][15-tt-1]=_t}M[T-8][8]=!V},ot=function(V,Y){for(var W=-1,H=T-1,tt=7,_t=0,mt=s.getMaskFunction(Y),bt=T-1;bt>0;bt-=2)for(bt==6&&(bt-=1);;){for(var Xt=0;Xt<2;Xt+=1)if(M[H][bt-Xt]==null){var Bt=!1;_t<V.length&&(Bt=(V[_t]>>>tt&1)==1);var Ut=mt(H,bt-Xt);Ut&&(Bt=!Bt),M[H][bt-Xt]=Bt,tt-=1,tt==-1&&(_t+=1,tt=7)}if(H+=W,H<0||T<=H){H-=W,W=-W;break}}},vt=function(V,Y){for(var W=0,H=0,tt=0,_t=new Array(Y.length),mt=new Array(Y.length),bt=0;bt<Y.length;bt+=1){var Xt=Y[bt].dataCount,Bt=Y[bt].totalCount-Xt;H=Math.max(H,Xt),tt=Math.max(tt,Bt),_t[bt]=new Array(Xt);for(var Ut=0;Ut<_t[bt].length;Ut+=1)_t[bt][Ut]=255&V.getBuffer()[Ut+W];W+=Xt;var ce=s.getErrorCorrectPolynomial(Bt),me=a(_t[bt],ce.getLength()-1),Me=me.mod(ce);mt[bt]=new Array(ce.getLength()-1);for(var Ut=0;Ut<mt[bt].length;Ut+=1){var be=Ut+Me.getLength()-mt[bt].length;mt[bt][Ut]=be>=0?Me.getAt(be):0}}for(var De=0,Ut=0;Ut<Y.length;Ut+=1)De+=Y[Ut].totalCount;for(var _e=new Array(De),Ue=0,Ut=0;Ut<H;Ut+=1)for(var bt=0;bt<Y.length;bt+=1)Ut<_t[bt].length&&(_e[Ue]=_t[bt][Ut],Ue+=1);for(var Ut=0;Ut<tt;Ut+=1)for(var bt=0;bt<Y.length;bt+=1)Ut<mt[bt].length&&(_e[Ue]=mt[bt][Ut],Ue+=1);return _e},Lt=function(V,Y,W){for(var H=o.getRSBlocks(V,Y),tt=l(),_t=0;_t<W.length;_t+=1){var mt=W[_t];tt.put(mt.getMode(),4),tt.put(mt.getLength(),s.getLengthInBits(mt.getMode(),V)),mt.write(tt)}for(var bt=0,_t=0;_t<H.length;_t+=1)bt+=H[_t].dataCount;if(tt.getLengthInBits()>bt*8)throw"code length overflow. ("+tt.getLengthInBits()+">"+bt*8+")";for(tt.getLengthInBits()+4<=bt*8&&tt.put(0,4);tt.getLengthInBits()%8!=0;)tt.putBit(!1);for(;!(tt.getLengthInBits()>=bt*8||(tt.put(y,8),tt.getLengthInBits()>=bt*8));)tt.put(w,8);return vt(tt,H)};L.addData=function(V,Y){Y=Y||"Byte";var W=null;switch(Y){case"Numeric":W=c(V);break;case"Alphanumeric":W=u(V);break;case"Byte":W=f(V);break;case"Kanji":W=h(V);break;default:throw"mode:"+Y}I.push(W),C=null},L.isDark=function(V,Y){if(V<0||T<=V||Y<0||T<=Y)throw V+","+Y;return M[V][Y]},L.getModuleCount=function(){return T},L.make=function(){if(v<1){for(var V=1;V<40;V++){for(var Y=o.getRSBlocks(V,m),W=l(),H=0;H<I.length;H++){var tt=I[H];W.put(tt.getMode(),4),W.put(tt.getLength(),s.getLengthInBits(tt.getMode(),V)),tt.write(W)}for(var _t=0,H=0;H<Y.length;H++)_t+=Y[H].dataCount;if(W.getLengthInBits()<=_t*8)break}v=V}N(!1,$())},L.createTableTag=function(V,Y){V=V||2,Y=typeof Y>"u"?V*4:Y;var W="";W+='<table style="',W+=" border-width: 0px; border-style: none;",W+=" border-collapse: collapse;",W+=" padding: 0px; margin: "+Y+"px;",W+='">',W+="<tbody>";for(var H=0;H<L.getModuleCount();H+=1){W+="<tr>";for(var tt=0;tt<L.getModuleCount();tt+=1)W+='<td style="',W+=" border-width: 0px; border-style: none;",W+=" border-collapse: collapse;",W+=" padding: 0px; margin: 0px;",W+=" width: "+V+"px;",W+=" height: "+V+"px;",W+=" background-color: ",W+=L.isDark(H,tt)?"#000000":"#ffffff",W+=";",W+='"/>';W+="</tr>"}return W+="</tbody>",W+="</table>",W},L.createSvgTag=function(V,Y,W,H){var tt={};typeof arguments[0]=="object"&&(tt=arguments[0],V=tt.cellSize,Y=tt.margin,W=tt.alt,H=tt.title),V=V||2,Y=typeof Y>"u"?V*4:Y,W=typeof W=="string"?{text:W}:W||{},W.text=W.text||null,W.id=W.text?W.id||"qrcode-description":null,H=typeof H=="string"?{text:H}:H||{},H.text=H.text||null,H.id=H.text?H.id||"qrcode-title":null;var _t=L.getModuleCount()*V+Y*2,mt,bt,Xt,Bt,Ut="",ce;for(ce="l"+V+",0 0,"+V+" -"+V+",0 0,-"+V+"z ",Ut+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',Ut+=tt.scalable?"":' width="'+_t+'px" height="'+_t+'px"',Ut+=' viewBox="0 0 '+_t+" "+_t+'" ',Ut+=' preserveAspectRatio="xMinYMin meet"',Ut+=H.text||W.text?' role="img" aria-labelledby="'+Qt([H.id,W.id].join(" ").trim())+'"':"",Ut+=">",Ut+=H.text?'<title id="'+Qt(H.id)+'">'+Qt(H.text)+"</title>":"",Ut+=W.text?'<description id="'+Qt(W.id)+'">'+Qt(W.text)+"</description>":"",Ut+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',Ut+='<path d="',Xt=0;Xt<L.getModuleCount();Xt+=1)for(Bt=Xt*V+Y,mt=0;mt<L.getModuleCount();mt+=1)L.isDark(Xt,mt)&&(bt=mt*V+Y,Ut+="M"+bt+","+Bt+ce);return Ut+='" stroke="transparent" fill="black"/>',Ut+="</svg>",Ut},L.createDataURL=function(V,Y){V=V||2,Y=typeof Y>"u"?V*4:Y;var W=L.getModuleCount()*V+Y*2,H=Y,tt=W-Y;return x(W,W,function(_t,mt){if(H<=_t&&_t<tt&&H<=mt&&mt<tt){var bt=Math.floor((_t-H)/V),Xt=Math.floor((mt-H)/V);return L.isDark(Xt,bt)?0:1}else return 1})},L.createImgTag=function(V,Y,W){V=V||2,Y=typeof Y>"u"?V*4:Y;var H=L.getModuleCount()*V+Y*2,tt="";return tt+="<img",tt+=' src="',tt+=L.createDataURL(V,Y),tt+='"',tt+=' width="',tt+=H,tt+='"',tt+=' height="',tt+=H,tt+='"',W&&(tt+=' alt="',tt+=Qt(W),tt+='"'),tt+="/>",tt};var Qt=function(V){for(var Y="",W=0;W<V.length;W+=1){var H=V.charAt(W);switch(H){case"<":Y+="&lt;";break;case">":Y+="&gt;";break;case"&":Y+="&amp;";break;case'"':Y+="&quot;";break;default:Y+=H;break}}return Y},ct=function(V){var Y=1;V=typeof V>"u"?Y*2:V;var W=L.getModuleCount()*Y+V*2,H=V,tt=W-V,_t,mt,bt,Xt,Bt,Ut={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},ce={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},me="";for(_t=0;_t<W;_t+=2){for(bt=Math.floor((_t-H)/Y),Xt=Math.floor((_t+1-H)/Y),mt=0;mt<W;mt+=1)Bt="\u2588",H<=mt&&mt<tt&&H<=_t&&_t<tt&&L.isDark(bt,Math.floor((mt-H)/Y))&&(Bt=" "),H<=mt&&mt<tt&&H<=_t+1&&_t+1<tt&&L.isDark(Xt,Math.floor((mt-H)/Y))?Bt+=" ":Bt+="\u2588",me+=V<1&&_t+1>=tt?ce[Bt]:Ut[Bt];me+=`
`}return W%2&&V>0?me.substring(0,me.length-W-1)+Array(W+1).join("\u2580"):me.substring(0,me.length-1)};return L.createASCII=function(V,Y){if(V=V||1,V<2)return ct(Y);V-=1,Y=typeof Y>"u"?V*2:Y;var W=L.getModuleCount()*V+Y*2,H=Y,tt=W-Y,_t,mt,bt,Xt,Bt=Array(V+1).join("\u2588\u2588"),Ut=Array(V+1).join("  "),ce="",me="";for(_t=0;_t<W;_t+=1){for(bt=Math.floor((_t-H)/V),me="",mt=0;mt<W;mt+=1)Xt=1,H<=mt&&mt<tt&&H<=_t&&_t<tt&&L.isDark(bt,Math.floor((mt-H)/V))&&(Xt=0),me+=Xt?Bt:Ut;for(bt=0;bt<V;bt+=1)ce+=me+`
`}return ce.substring(0,ce.length-1)},L.renderTo2dContext=function(V,Y){Y=Y||2;for(var W=L.getModuleCount(),H=0;H<W;H++)for(var tt=0;tt<W;tt++)V.fillStyle=L.isDark(H,tt)?"black":"white",V.fillRect(H*Y,tt*Y,Y,Y)},L};n.stringToBytesFuncs={default:function(p){for(var b=[],y=0;y<p.length;y+=1){var w=p.charCodeAt(y);b.push(w&255)}return b}},n.stringToBytes=n.stringToBytesFuncs.default,n.createStringToBytes=function(p,b){var y=(function(){for(var v=S(p),m=function(){var et=v.read();if(et==-1)throw"eof";return et},M=0,T={};;){var C=v.read();if(C==-1)break;var I=m(),L=m(),N=m(),B=String.fromCharCode(C<<8|I),$=L<<8|N;T[B]=$,M+=1}if(M!=b)throw M+" != "+b;return T})(),w=63;return function(v){for(var m=[],M=0;M<v.length;M+=1){var T=v.charCodeAt(M);if(T<128)m.push(T);else{var C=y[v.charAt(M)];typeof C=="number"?(C&255)==C?m.push(C):(m.push(C>>>8),m.push(C&255)):m.push(w)}}return m}};var t={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},e={L:1,M:0,Q:3,H:2},i={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},s=(function(){var p=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],b=1335,y=7973,w=21522,v={},m=function(M){for(var T=0;M!=0;)T+=1,M>>>=1;return T};return v.getBCHTypeInfo=function(M){for(var T=M<<10;m(T)-m(b)>=0;)T^=b<<m(T)-m(b);return(M<<10|T)^w},v.getBCHTypeNumber=function(M){for(var T=M<<12;m(T)-m(y)>=0;)T^=y<<m(T)-m(y);return M<<12|T},v.getPatternPosition=function(M){return p[M-1]},v.getMaskFunction=function(M){switch(M){case i.PATTERN000:return function(T,C){return(T+C)%2==0};case i.PATTERN001:return function(T,C){return T%2==0};case i.PATTERN010:return function(T,C){return C%3==0};case i.PATTERN011:return function(T,C){return(T+C)%3==0};case i.PATTERN100:return function(T,C){return(Math.floor(T/2)+Math.floor(C/3))%2==0};case i.PATTERN101:return function(T,C){return T*C%2+T*C%3==0};case i.PATTERN110:return function(T,C){return(T*C%2+T*C%3)%2==0};case i.PATTERN111:return function(T,C){return(T*C%3+(T+C)%2)%2==0};default:throw"bad maskPattern:"+M}},v.getErrorCorrectPolynomial=function(M){for(var T=a([1],0),C=0;C<M;C+=1)T=T.multiply(a([1,r.gexp(C)],0));return T},v.getLengthInBits=function(M,T){if(1<=T&&T<10)switch(M){case t.MODE_NUMBER:return 10;case t.MODE_ALPHA_NUM:return 9;case t.MODE_8BIT_BYTE:return 8;case t.MODE_KANJI:return 8;default:throw"mode:"+M}else if(T<27)switch(M){case t.MODE_NUMBER:return 12;case t.MODE_ALPHA_NUM:return 11;case t.MODE_8BIT_BYTE:return 16;case t.MODE_KANJI:return 10;default:throw"mode:"+M}else if(T<41)switch(M){case t.MODE_NUMBER:return 14;case t.MODE_ALPHA_NUM:return 13;case t.MODE_8BIT_BYTE:return 16;case t.MODE_KANJI:return 12;default:throw"mode:"+M}else throw"type:"+T},v.getLostPoint=function(M){for(var T=M.getModuleCount(),C=0,I=0;I<T;I+=1)for(var L=0;L<T;L+=1){for(var N=0,B=M.isDark(I,L),$=-1;$<=1;$+=1)if(!(I+$<0||T<=I+$))for(var et=-1;et<=1;et+=1)L+et<0||T<=L+et||$==0&&et==0||B==M.isDark(I+$,L+et)&&(N+=1);N>5&&(C+=3+N-5)}for(var I=0;I<T-1;I+=1)for(var L=0;L<T-1;L+=1){var J=0;M.isDark(I,L)&&(J+=1),M.isDark(I+1,L)&&(J+=1),M.isDark(I,L+1)&&(J+=1),M.isDark(I+1,L+1)&&(J+=1),(J==0||J==4)&&(C+=3)}for(var I=0;I<T;I+=1)for(var L=0;L<T-6;L+=1)M.isDark(I,L)&&!M.isDark(I,L+1)&&M.isDark(I,L+2)&&M.isDark(I,L+3)&&M.isDark(I,L+4)&&!M.isDark(I,L+5)&&M.isDark(I,L+6)&&(C+=40);for(var L=0;L<T;L+=1)for(var I=0;I<T-6;I+=1)M.isDark(I,L)&&!M.isDark(I+1,L)&&M.isDark(I+2,L)&&M.isDark(I+3,L)&&M.isDark(I+4,L)&&!M.isDark(I+5,L)&&M.isDark(I+6,L)&&(C+=40);for(var ut=0,L=0;L<T;L+=1)for(var I=0;I<T;I+=1)M.isDark(I,L)&&(ut+=1);var nt=Math.abs(100*ut/T/T-50)/5;return C+=nt*10,C},v})(),r=(function(){for(var p=new Array(256),b=new Array(256),y=0;y<8;y+=1)p[y]=1<<y;for(var y=8;y<256;y+=1)p[y]=p[y-4]^p[y-5]^p[y-6]^p[y-8];for(var y=0;y<255;y+=1)b[p[y]]=y;var w={};return w.glog=function(v){if(v<1)throw"glog("+v+")";return b[v]},w.gexp=function(v){for(;v<0;)v+=255;for(;v>=256;)v-=255;return p[v]},w})();function a(p,b){if(typeof p.length>"u")throw p.length+"/"+b;var y=(function(){for(var v=0;v<p.length&&p[v]==0;)v+=1;for(var m=new Array(p.length-v+b),M=0;M<p.length-v;M+=1)m[M]=p[M+v];return m})(),w={};return w.getAt=function(v){return y[v]},w.getLength=function(){return y.length},w.multiply=function(v){for(var m=new Array(w.getLength()+v.getLength()-1),M=0;M<w.getLength();M+=1)for(var T=0;T<v.getLength();T+=1)m[M+T]^=r.gexp(r.glog(w.getAt(M))+r.glog(v.getAt(T)));return a(m,0)},w.mod=function(v){if(w.getLength()-v.getLength()<0)return w;for(var m=r.glog(w.getAt(0))-r.glog(v.getAt(0)),M=new Array(w.getLength()),T=0;T<w.getLength();T+=1)M[T]=w.getAt(T);for(var T=0;T<v.getLength();T+=1)M[T]^=r.gexp(r.glog(v.getAt(T))+m);return a(M,0).mod(v)},w}var o=(function(){var p=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],b=function(v,m){var M={};return M.totalCount=v,M.dataCount=m,M},y={},w=function(v,m){switch(m){case e.L:return p[(v-1)*4+0];case e.M:return p[(v-1)*4+1];case e.Q:return p[(v-1)*4+2];case e.H:return p[(v-1)*4+3];default:return}};return y.getRSBlocks=function(v,m){var M=w(v,m);if(typeof M>"u")throw"bad rs block @ typeNumber:"+v+"/errorCorrectionLevel:"+m;for(var T=M.length/3,C=[],I=0;I<T;I+=1)for(var L=M[I*3+0],N=M[I*3+1],B=M[I*3+2],$=0;$<L;$+=1)C.push(b(N,B));return C},y})(),l=function(){var p=[],b=0,y={};return y.getBuffer=function(){return p},y.getAt=function(w){var v=Math.floor(w/8);return(p[v]>>>7-w%8&1)==1},y.put=function(w,v){for(var m=0;m<v;m+=1)y.putBit((w>>>v-m-1&1)==1)},y.getLengthInBits=function(){return b},y.putBit=function(w){var v=Math.floor(b/8);p.length<=v&&p.push(0),w&&(p[v]|=128>>>b%8),b+=1},y},c=function(p){var b=t.MODE_NUMBER,y=p,w={};w.getMode=function(){return b},w.getLength=function(M){return y.length},w.write=function(M){for(var T=y,C=0;C+2<T.length;)M.put(v(T.substring(C,C+3)),10),C+=3;C<T.length&&(T.length-C==1?M.put(v(T.substring(C,C+1)),4):T.length-C==2&&M.put(v(T.substring(C,C+2)),7))};var v=function(M){for(var T=0,C=0;C<M.length;C+=1)T=T*10+m(M.charAt(C));return T},m=function(M){if("0"<=M&&M<="9")return M.charCodeAt(0)-48;throw"illegal char :"+M};return w},u=function(p){var b=t.MODE_ALPHA_NUM,y=p,w={};w.getMode=function(){return b},w.getLength=function(m){return y.length},w.write=function(m){for(var M=y,T=0;T+1<M.length;)m.put(v(M.charAt(T))*45+v(M.charAt(T+1)),11),T+=2;T<M.length&&m.put(v(M.charAt(T)),6)};var v=function(m){if("0"<=m&&m<="9")return m.charCodeAt(0)-48;if("A"<=m&&m<="Z")return m.charCodeAt(0)-65+10;switch(m){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+m}};return w},f=function(p){var b=t.MODE_8BIT_BYTE,y=p,w=n.stringToBytes(p),v={};return v.getMode=function(){return b},v.getLength=function(m){return w.length},v.write=function(m){for(var M=0;M<w.length;M+=1)m.put(w[M],8)},v},h=function(p){var b=t.MODE_KANJI,y=p,w=n.stringToBytesFuncs.SJIS;if(!w)throw"sjis not supported.";(function(M,T){var C=w(M);if(C.length!=2||(C[0]<<8|C[1])!=T)throw"sjis not supported."})("\u53CB",38726);var v=w(p),m={};return m.getMode=function(){return b},m.getLength=function(M){return~~(v.length/2)},m.write=function(M){for(var T=v,C=0;C+1<T.length;){var I=(255&T[C])<<8|255&T[C+1];if(33088<=I&&I<=40956)I-=33088;else if(57408<=I&&I<=60351)I-=49472;else throw"illegal char at "+(C+1)+"/"+I;I=(I>>>8&255)*192+(I&255),M.put(I,13),C+=2}if(C<T.length)throw"illegal char at "+(C+1)},m},d=function(){var p=[],b={};return b.writeByte=function(y){p.push(y&255)},b.writeShort=function(y){b.writeByte(y),b.writeByte(y>>>8)},b.writeBytes=function(y,w,v){w=w||0,v=v||y.length;for(var m=0;m<v;m+=1)b.writeByte(y[m+w])},b.writeString=function(y){for(var w=0;w<y.length;w+=1)b.writeByte(y.charCodeAt(w))},b.toByteArray=function(){return p},b.toString=function(){var y="";y+="[";for(var w=0;w<p.length;w+=1)w>0&&(y+=","),y+=p[w];return y+="]",y},b},_=function(){var p=0,b=0,y=0,w="",v={},m=function(T){w+=String.fromCharCode(M(T&63))},M=function(T){if(!(T<0)){if(T<26)return 65+T;if(T<52)return 97+(T-26);if(T<62)return 48+(T-52);if(T==62)return 43;if(T==63)return 47}throw"n:"+T};return v.writeByte=function(T){for(p=p<<8|T&255,b+=8,y+=1;b>=6;)m(p>>>b-6),b-=6},v.flush=function(){if(b>0&&(m(p<<6-b),p=0,b=0),y%3!=0)for(var T=3-y%3,C=0;C<T;C+=1)w+="="},v.toString=function(){return w},v},S=function(p){var b=p,y=0,w=0,v=0,m={};m.read=function(){for(;v<8;){if(y>=b.length){if(v==0)return-1;throw"unexpected end of file./"+v}var T=b.charAt(y);if(y+=1,T=="=")return v=0,-1;if(T.match(/^\s$/))continue;w=w<<6|M(T.charCodeAt(0)),v+=6}var C=w>>>v-8&255;return v-=8,C};var M=function(T){if(65<=T&&T<=90)return T-65;if(97<=T&&T<=122)return T-97+26;if(48<=T&&T<=57)return T-48+52;if(T==43)return 62;if(T==47)return 63;throw"c:"+T};return m},g=function(p,b){var y=p,w=b,v=new Array(p*b),m={};m.setPixel=function(I,L,N){v[L*y+I]=N},m.write=function(I){I.writeString("GIF87a"),I.writeShort(y),I.writeShort(w),I.writeByte(128),I.writeByte(0),I.writeByte(0),I.writeByte(0),I.writeByte(0),I.writeByte(0),I.writeByte(255),I.writeByte(255),I.writeByte(255),I.writeString(","),I.writeShort(0),I.writeShort(0),I.writeShort(y),I.writeShort(w),I.writeByte(0);var L=2,N=T(L);I.writeByte(L);for(var B=0;N.length-B>255;)I.writeByte(255),I.writeBytes(N,B,255),B+=255;I.writeByte(N.length-B),I.writeBytes(N,B,N.length-B),I.writeByte(0),I.writeString(";")};var M=function(I){var L=I,N=0,B=0,$={};return $.write=function(et,J){if(et>>>J)throw"length over";for(;N+J>=8;)L.writeByte(255&(et<<N|B)),J-=8-N,et>>>=8-N,B=0,N=0;B=et<<N|B,N=N+J},$.flush=function(){N>0&&L.writeByte(B)},$},T=function(I){for(var L=1<<I,N=(1<<I)+1,B=I+1,$=C(),et=0;et<L;et+=1)$.add(String.fromCharCode(et));$.add(String.fromCharCode(L)),$.add(String.fromCharCode(N));var J=d(),ut=M(J);ut.write(L,B);var nt=0,ot=String.fromCharCode(v[nt]);for(nt+=1;nt<v.length;){var vt=String.fromCharCode(v[nt]);nt+=1,$.contains(ot+vt)?ot=ot+vt:(ut.write($.indexOf(ot),B),$.size()<4095&&($.size()==1<<B&&(B+=1),$.add(ot+vt)),ot=vt)}return ut.write($.indexOf(ot),B),ut.write(N,B),ut.flush(),J.toByteArray()},C=function(){var I={},L=0,N={};return N.add=function(B){if(N.contains(B))throw"dup key:"+B;I[B]=L,L+=1},N.size=function(){return L},N.indexOf=function(B){return I[B]},N.contains=function(B){return typeof I[B]<"u"},N};return m},x=function(p,b,y){for(var w=g(p,b),v=0;v<b;v+=1)for(var m=0;m<p;m+=1)w.setPixel(m,v,y(m,v));var M=d();w.write(M);for(var T=_(),C=M.toByteArray(),I=0;I<C.length;I+=1)T.writeByte(C[I]);return T.flush(),"data:image/gif;base64,"+T};return n})();(function(){Yf.stringToBytesFuncs["UTF-8"]=function(n){function t(e){for(var i=[],s=0;s<e.length;s++){var r=e.charCodeAt(s);r<128?i.push(r):r<2048?i.push(192|r>>6,128|r&63):r<55296||r>=57344?i.push(224|r>>12,128|r>>6&63,128|r&63):(s++,r=65536+((r&1023)<<10|e.charCodeAt(s)&1023),i.push(240|r>>18,128|r>>12&63,128|r>>6&63,128|r&63))}return i}return t(n)}})();(function(n){typeof define=="function"&&define.amd?define([],n):typeof $f=="object"&&(Zf.exports=n())})(function(){return Yf})});var Ed=0,hh=1,Td=2;var ms=1,Ad=2,gr=3,Wi=0,nn=1,sn=2,gs=0,xr=1,wa=2,uh=3,dh=4,Rd=5;var xs=100,Cd=101,Id=102,Pd=103,Ld=104,Dd=200,Nd=201,Ud=202,Fd=203,fh=204,ph=205,Od=206,Bd=207,kd=208,zd=209,Hd=210,Gd=211,Vd=212,Wd=213,Xd=214,Oo=0,Bo=1,ko=2,sr=3,zo=4,Ho=5,Go=6,Vo=7,Ea=0,qd=1,Yd=2,oi=0,mh=1,gh=2,xh=3,Ta=4,_h=5,vh=6,yh=7;var Mh=300,Ai=301,Xi=302,Aa=303,Ra=304,rr=1e3,ei=1001,Wo=1002,Oe=1003,ml=1004;var Sh=1005;var mn=1006,$d=1007;var _s=1008;var yn=1009,bh=1010,wh=1011,_r=1012,gl=1013,Vn=1014,Cn=1015,Wn=1016,xl=1017,_l=1018,vs=1020,Eh=35902,Th=35899,Ah=1021,Rh=1022,Xn=1023,si=1026,li=1027,vl=1028,yl=1029,qi=1030,Ml=1031;var Sl=1033,Ca=33776,Ia=33777,Pa=33778,La=33779,bl=35840,wl=35841,El=35842,Tl=35843,Al=36196,Rl=37492,Cl=37496,Il=37488,Pl=37489,Da=37490,Ll=37491,Dl=37808,Nl=37809,Ul=37810,Fl=37811,Ol=37812,Bl=37813,kl=37814,zl=37815,Hl=37816,Gl=37817,Vl=37818,Wl=37819,Xl=37820,ql=37821,Yl=36492,$l=36494,Zl=36495,Jl=36283,Kl=36284,Na=36285,Ql=36286;var Jr=2300,Xo=2301,Uo=2302,nh=2303,ih=2400,sh=2401,rh=2402;var Zd=3200;var vr=0,Jd=1,Ri="",$e="srgb",Kr="srgb-linear",Qr="linear",ve="srgb";var Fo=7680;var Kd=519,Qd=512,jd=513,tf=514,Ch=515,ef=516,nf=517,Ih=518,Ph=519,Lh=35044,Ua=35048;var Dh="300 es",Nn=2e3,ar=2001;function om(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var lm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(lm.Float16Array=Float16Array);function cm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function jr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function sf(){let n=jr("canvas");return n.style.display="block",n}var qu={},or=null;function ta(...n){let t="THREE."+n.shift();or?or("log",t,...n):console.log(t,...n)}function rf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function jt(...n){n=rf(n);let t="THREE."+n.shift();if(or)or("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Jt(...n){n=rf(n);let t="THREE."+n.shift();if(or)or("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ni(...n){let t=n.join(" ");t in qu||(qu[t]=!0,jt(...n))}function af(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var of={[Oo]:Oo,[ko]:Go,[zo]:zo,[sr]:Ho,[Bo]:Bo,[Go]:ko,[Vo]:Vo,[Ho]:sr},ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Pc=Math.PI/180,qo=180/Math.PI;function ys(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function fe(n,t,e){return Math.max(t,Math.min(e,n))}function hm(n,t){return(n%t+t)%t}function Lc(n,t,e){return(1-e)*n+e*t}function jl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function tc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=tc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function cf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=tc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Bh=class Bh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bh.prototype.isVector2=!0;var zt=Bh,en=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],h=r[a+0],d=r[a+1],_=r[a+2],S=r[a+3];if(f!==S||l!==h||c!==d||u!==_){let g=l*h+c*d+u*_+f*S;g<0&&(h=-h,d=-d,_=-_,S=-S,g=-g);let x=1-o;if(g<.9995){let p=Math.acos(g),b=Math.sin(p);x=Math.sin(x*p)/b,o=Math.sin(o*p)/b,l=l*x+h*o,c=c*x+d*o,u=u*x+_*o,f=f*x+S*o}else{l=l*x+h*o,c=c*x+d*o,u=u*x+_*o,f=f*x+S*o;let p=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=p,c*=p,u*=p,f*=p}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[a],h=r[a+1],d=r[a+2],_=r[a+3];return t[e]=o*_+u*f+l*d-c*h,t[e+1]=l*_+u*h+c*f-o*d,t[e+2]=c*_+u*d+o*h-l*f,t[e+3]=u*_-o*f-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),f=o(r/2),h=l(i/2),d=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*_,this._y=c*d*f-h*u*_,this._z=c*u*_+h*d*f,this._w=c*u*f-h*d*_;break;case"YXZ":this._x=h*u*f+c*d*_,this._y=c*d*f-h*u*_,this._z=c*u*_-h*d*f,this._w=c*u*f+h*d*_;break;case"ZXY":this._x=h*u*f-c*d*_,this._y=c*d*f+h*u*_,this._z=c*u*_+h*d*f,this._w=c*u*f-h*d*_;break;case"ZYX":this._x=h*u*f-c*d*_,this._y=c*d*f+h*u*_,this._z=c*u*_-h*d*f,this._w=c*u*f+h*d*_;break;case"YZX":this._x=h*u*f+c*d*_,this._y=c*d*f+h*u*_,this._z=c*u*_-h*d*f,this._w=c*u*f-h*d*_;break;case"XZY":this._x=h*u*f-c*d*_,this._y=c*d*f-h*u*_,this._z=c*u*_+h*d*f,this._w=c*u*f+h*d*_;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=i+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},kh=class kh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*u,this.y=i+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Dc.copy(this).projectOnVector(t),this.sub(Dc)}reflect(t){return this.sub(Dc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};kh.prototype.isVector3=!0;var k=kh,Dc=new k,Yu=new en,zh=class zh{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],_=i[8],S=s[0],g=s[3],x=s[6],p=s[1],b=s[4],y=s[7],w=s[2],v=s[5],m=s[8];return r[0]=a*S+o*p+l*w,r[3]=a*g+o*b+l*v,r[6]=a*x+o*y+l*m,r[1]=c*S+u*p+f*w,r[4]=c*g+u*b+f*v,r[7]=c*x+u*y+f*m,r[2]=h*S+d*p+_*w,r[5]=h*g+d*b+_*v,r[8]=h*x+d*y+_*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,h=o*l-u*r,d=c*r-a*l,_=e*f+i*h+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/_;return t[0]=f*S,t[1]=(s*c-u*i)*S,t[2]=(o*i-s*a)*S,t[3]=h*S,t[4]=(u*e-s*l)*S,t[5]=(s*r-o*e)*S,t[6]=d*S,t[7]=(i*l-c*e)*S,t[8]=(a*e-i*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nc.makeScale(t,e)),this}rotate(t){return ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nc.makeRotation(-t)),this}translate(t,e){return ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};zh.prototype.isMatrix3=!0;var ee=zh,Nc=new ee,$u=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zu=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function um(){let n={enabled:!0,workingColorSpace:Kr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ve&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ve&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ri?Qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Kr]:{primaries:t,whitePoint:i,transfer:Qr,toXYZ:$u,fromXYZ:Zu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:i,transfer:ve,toXYZ:$u,fromXYZ:Zu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),n}var pe=um();function Mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ks,Yo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ks===void 0&&(ks=jr("canvas")),ks.width=t.width,ks.height=t.height;let s=ks.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ks}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Mi(e[i]/255)*255):e[i]=Mi(e[i]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dm=0,lr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=ys(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Uc(s[a].image)):r.push(Uc(s[a]))}else r=Uc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Uc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Yo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var fm=0,Fc=new k,gn=class n extends ri{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ei,s=ei,r=mn,a=_s,o=Xn,l=yn,c=n.DEFAULT_ANISOTROPY,u=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=ys(),this.name="",this.source=new lr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fc).x}get height(){return this.source.getSize(Fc).y}get depth(){return this.source.getSize(Fc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rr:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case Wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rr:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case Wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Mh;gn.DEFAULT_ANISOTROPY=1;var Hh=class Hh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=fe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],_=l[9],S=l[2],g=l[6],x=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-S)<.01&&Math.abs(_-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+S)<.1&&Math.abs(_+g)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(d+1)/2,w=(x+1)/2,v=(u+h)/4,m=(f+S)/4,M=(_+g)/4;return b>y&&b>w?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=v/i,r=m/i):y>w?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=v/s,r=M/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=m/r,s=M/r),this.set(i,s,r,e),this}let p=Math.sqrt((g-_)*(g-_)+(f-S)*(f-S)+(h-u)*(h-u));return Math.abs(p)<.001&&(p=1),this.x=(g-_)/p,this.y=(f-S)/p,this.z=(h-u)/p,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hh.prototype.isVector4=!0;var Ce=Hh,$o=class extends ri{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new gn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new lr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends $o{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ea=class extends gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zo=class extends gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var pl=class pl{constructor(t,e,i,s,r,a,o,l,c,u,f,h,d,_,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,f,h,d,_,S,g)}set(t,e,i,s,r,a,o,l,c,u,f,h,d,_,S,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=u,x[10]=f,x[14]=h,x[3]=d,x[7]=_,x[11]=S,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/zs.setFromMatrixColumn(t,0).length(),r=1/zs.setFromMatrixColumn(t,1).length(),a=1/zs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=a*u,d=a*f,_=o*u,S=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+_*c,e[5]=h-S*c,e[9]=-o*l,e[2]=S-h*c,e[6]=_+d*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,d=l*f,_=c*u,S=c*f;e[0]=h+S*o,e[4]=_*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=d*o-_,e[6]=S+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,d=l*f,_=c*u,S=c*f;e[0]=h-S*o,e[4]=-a*f,e[8]=_+d*o,e[1]=d+_*o,e[5]=a*u,e[9]=S-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,d=a*f,_=o*u,S=o*f;e[0]=l*u,e[4]=_*c-d,e[8]=h*c+S,e[1]=l*f,e[5]=S*c+h,e[9]=d*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,d=a*c,_=o*l,S=o*c;e[0]=l*u,e[4]=S-h*f,e[8]=_*f+d,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*f+_,e[10]=h-S*f}else if(t.order==="XZY"){let h=a*l,d=a*c,_=o*l,S=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+S,e[5]=a*u,e[9]=d*f-_,e[2]=_*f-d,e[6]=o*u,e[10]=S*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pm,t,mm)}lookAt(t,e,i){let s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Fi.crossVectors(i,wn),Fi.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Fi.crossVectors(i,wn)),Fi.normalize(),io.crossVectors(wn,Fi),s[0]=Fi.x,s[4]=io.x,s[8]=wn.x,s[1]=Fi.y,s[5]=io.y,s[9]=wn.y,s[2]=Fi.z,s[6]=io.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],_=i[2],S=i[6],g=i[10],x=i[14],p=i[3],b=i[7],y=i[11],w=i[15],v=s[0],m=s[4],M=s[8],T=s[12],C=s[1],I=s[5],L=s[9],N=s[13],B=s[2],$=s[6],et=s[10],J=s[14],ut=s[3],nt=s[7],ot=s[11],vt=s[15];return r[0]=a*v+o*C+l*B+c*ut,r[4]=a*m+o*I+l*$+c*nt,r[8]=a*M+o*L+l*et+c*ot,r[12]=a*T+o*N+l*J+c*vt,r[1]=u*v+f*C+h*B+d*ut,r[5]=u*m+f*I+h*$+d*nt,r[9]=u*M+f*L+h*et+d*ot,r[13]=u*T+f*N+h*J+d*vt,r[2]=_*v+S*C+g*B+x*ut,r[6]=_*m+S*I+g*$+x*nt,r[10]=_*M+S*L+g*et+x*ot,r[14]=_*T+S*N+g*J+x*vt,r[3]=p*v+b*C+y*B+w*ut,r[7]=p*m+b*I+y*$+w*nt,r[11]=p*M+b*L+y*et+w*ot,r[15]=p*T+b*N+y*J+w*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],d=t[14],_=t[3],S=t[7],g=t[11],x=t[15],p=l*d-c*h,b=o*d-c*f,y=o*h-l*f,w=a*d-c*u,v=a*h-l*u,m=a*f-o*u;return e*(S*p-g*b+x*y)-i*(_*p-g*w+x*v)+s*(_*b-S*w+x*m)-r*(_*y-S*v+g*m)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],d=t[11],_=t[12],S=t[13],g=t[14],x=t[15],p=e*o-i*a,b=e*l-s*a,y=e*c-r*a,w=i*l-s*o,v=i*c-r*o,m=s*c-r*l,M=u*S-f*_,T=u*g-h*_,C=u*x-d*_,I=f*g-h*S,L=f*x-d*S,N=h*x-d*g,B=p*N-b*L+y*I+w*C-v*T+m*M;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/B;return t[0]=(o*N-l*L+c*I)*$,t[1]=(s*L-i*N-r*I)*$,t[2]=(S*m-g*v+x*w)*$,t[3]=(h*v-f*m-d*w)*$,t[4]=(l*C-a*N-c*T)*$,t[5]=(e*N-s*C+r*T)*$,t[6]=(g*y-_*m-x*b)*$,t[7]=(u*m-h*y+d*b)*$,t[8]=(a*L-o*C+c*M)*$,t[9]=(i*C-e*L-r*M)*$,t[10]=(_*v-S*y+x*p)*$,t[11]=(f*y-u*v-d*p)*$,t[12]=(o*T-a*I-l*M)*$,t[13]=(e*I-i*T+s*M)*$,t[14]=(S*b-_*w-g*p)*$,t[15]=(u*w-f*b+h*p)*$,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,h=r*c,d=r*u,_=r*f,S=a*u,g=a*f,x=o*f,p=l*c,b=l*u,y=l*f,w=i.x,v=i.y,m=i.z;return s[0]=(1-(S+x))*w,s[1]=(d+y)*w,s[2]=(_-b)*w,s[3]=0,s[4]=(d-y)*v,s[5]=(1-(h+x))*v,s[6]=(g+p)*v,s[7]=0,s[8]=(_+b)*m,s[9]=(g-p)*m,s[10]=(1-(h+S))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=zs.set(s[0],s[1],s[2]).length(),o=zs.set(s[4],s[5],s[6]).length(),l=zs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Bn.copy(this);let c=1/a,u=1/o,f=1/l;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=f,Bn.elements[9]*=f,Bn.elements[10]*=f,e.setFromRotationMatrix(Bn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Nn,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(i-s),h=(e+t)/(e-t),d=(i+s)/(i-s),_,S;if(l)_=r/(a-r),S=a*r/(a-r);else if(o===Nn)_=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===ar)_=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Nn,l=!1){let c=this.elements,u=2/(e-t),f=2/(i-s),h=-(e+t)/(e-t),d=-(i+s)/(i-s),_,S;if(l)_=1/(a-r),S=a/(a-r);else if(o===Nn)_=-2/(a-r),S=-(a+r)/(a-r);else if(o===ar)_=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};pl.prototype.isMatrix4=!0;var re=pl,zs=new k,Bn=new re,pm=new k(0,0,0),mm=new k(1,1,1),Fi=new k,io=new k,wn=new k,Ju=new re,Ku=new en,An=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ju.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ju,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ku.setFromEuler(this),this.setFromQuaternion(Ku,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var na=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gm=0,Qu=new k,Hs=new en,gi=new re,so=new k,Hr=new k,xm=new k,_m=new en,ju=new k(1,0,0),td=new k(0,1,0),ed=new k(0,0,1),nd={type:"added"},vm={type:"removed"},Gs={type:"childadded",child:null},Oc={type:"childremoved",child:null},Bc=!0,kc=!0,ln=class n extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new An,i=new en,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new ee}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=Bc,this.matrixWorldAutoUpdate=kc,this.matrixWorldNeedsUpdate=!1,this.layers=new na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.premultiply(Hs),this}rotateX(t){return this.rotateOnAxis(ju,t)}rotateY(t){return this.rotateOnAxis(td,t)}rotateZ(t){return this.rotateOnAxis(ed,t)}translateOnAxis(t,e){return Qu.copy(t).applyQuaternion(this.quaternion),this.position.add(Qu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ju,t)}translateY(t){return this.translateOnAxis(td,t)}translateZ(t){return this.translateOnAxis(ed,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?so.copy(t):so.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Hr,so,this.up):gi.lookAt(so,Hr,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(gi),this.quaternion.premultiply(Hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nd),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vm),Oc.child=t,this.dispatchEvent(Oc),Oc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nd),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,t,xm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,_m,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),d=a(t.animations),_=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kc=t}};ln.DEFAULT_UP=new k(0,1,0);var ii=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},ym={type:"move"},cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let S of t.hand.values()){let g=e.getJointPose(S,i),x=this._getHandJoint(c,S);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,_=.005;c.inputState.pinching&&h>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ym)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ii;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},as={h:0,s:0,l:0};function zc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Vt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=pe.workingColorSpace){if(t=hm(t,1),e=fe(e,0,1),i=fe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=zc(a,r,t+1/3),this.g=zc(a,r,t),this.b=zc(a,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=$e){function i(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let i=hf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=ir(t.r),this.g=ir(t.g),this.b=ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return pe.workingToColorSpace(on.copy(this),t),Math.round(fe(on.r*255,0,255))*65536+Math.round(fe(on.g*255,0,255))*256+Math.round(fe(on.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(on.copy(this),e);let i=on.r,s=on.g,r=on.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=$e){pe.workingToColorSpace(on.copy(this),t);let e=on.r,i=on.g,s=on.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+e,kn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(kn),t.getHSL(as),kn.s===0&&(kn.h=as.h),as.s===0&&(as.h=kn.h);let i=Lc(kn.h,as.h,e),s=Lc(kn.s,as.s,e),r=Lc(kn.l,as.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Vt;Vt.NAMES=hf;var ia=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},us=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},zn=new k,xi=new k,Hc=new k,_i=new k,Vs=new k,Ws=new k,id=new k,Gc=new k,Vc=new k,Wc=new k,Xc=new Ce,qc=new Ce,Yc=new Ce,hr=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),zn.subVectors(t,e),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){zn.subVectors(s,e),xi.subVectors(i,e),Hc.subVectors(t,e);let a=zn.dot(zn),o=zn.dot(xi),l=zn.dot(Hc),c=xi.dot(xi),u=xi.dot(Hc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,_=(a*u-o*l)*h;return r.set(1-d-_,_,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_i.x),l.addScaledVector(a,_i.y),l.addScaledVector(o,_i.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Xc.setScalar(0),qc.setScalar(0),Yc.setScalar(0),Xc.fromBufferAttribute(t,e),qc.fromBufferAttribute(t,i),Yc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Xc,r.x),a.addScaledVector(qc,r.y),a.addScaledVector(Yc,r.z),a}static isFrontFacing(t,e,i,s){return zn.subVectors(i,e),xi.subVectors(t,e),zn.cross(xi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),zn.cross(xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Vs.subVectors(s,i),Ws.subVectors(r,i),Gc.subVectors(t,i);let l=Vs.dot(Gc),c=Ws.dot(Gc);if(l<=0&&c<=0)return e.copy(i);Vc.subVectors(t,s);let u=Vs.dot(Vc),f=Ws.dot(Vc);if(u>=0&&f<=u)return e.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(Vs,a);Wc.subVectors(t,r);let d=Vs.dot(Wc),_=Ws.dot(Wc);if(_>=0&&d<=_)return e.copy(r);let S=d*c-l*_;if(S<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(i).addScaledVector(Ws,o);let g=u*_-d*f;if(g<=0&&f-u>=0&&d-_>=0)return id.subVectors(r,s),o=(f-u)/(f-u+(d-_)),e.copy(s).addScaledVector(id,o);let x=1/(g+S+h);return a=S*x,o=h*x,e.copy(i).addScaledVector(Vs,a).addScaledVector(Ws,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ai=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Hn):Hn.fromBufferAttribute(r,a),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ro.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ro.copy(i.boundingBox)),ro.applyMatrix4(t.matrixWorld),this.union(ro)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Gr),ao.subVectors(this.max,Gr),Xs.subVectors(t.a,Gr),qs.subVectors(t.b,Gr),Ys.subVectors(t.c,Gr),!$c(Mm,Xs,qs,Ys,ao)))return!1;Oi.subVectors(qs,Xs),Bi.subVectors(Ys,qs),os.subVectors(Xs,Ys);let e=[0,-Oi.z,Oi.y,0,-Bi.z,Bi.y,0,-os.z,os.y,Oi.z,0,-Oi.x,Bi.z,0,-Bi.x,os.z,0,-os.x,-Oi.y,Oi.x,0,-Bi.y,Bi.x,0,-os.y,os.x,0];return $c(e,Xs,qs,Ys,ao)?(oo.crossVectors(Oi,Bi),e=[oo.x,oo.y,oo.z],$c(e,Xs,qs,Ys,ao)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},vi=[new k,new k,new k,new k,new k,new k,new k,new k],Hn=new k,ro=new ai,Xs=new k,qs=new k,Ys=new k,Oi=new k,Bi=new k,os=new k,Gr=new k,ao=new k,oo=new k,ls=new k,Mm=[1,0,0,0,1,0,0,0,1];function $c(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ls.fromArray(n,r);let o=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),l=t.dot(ls),c=e.dot(ls),u=i.dot(ls);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ve=new k,lo=new zt,Sm=0,Ze=class extends ri{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Lh,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=t!==void 0?tc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)lo.fromBufferAttribute(this,e),lo.applyMatrix3(t),this.setXY(e,lo.x,lo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):lf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cf(t,this.array)}};var sa=class extends Ze{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ra=class extends Ze{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ae=class extends Ze{constructor(t,e,i){super(new Float32Array(t),e,i)}},bm=new ai,Vr=new k,Zc=new k,Si=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):bm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vr.subVectors(t,this.center);let e=Vr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Vr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vr.copy(t.center).add(Zc)),this.expandByPoint(Vr.copy(t.center).sub(Zc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},wm=0,Dn=new re,Jc=new ln,$s=new k,En=new ai,Wr=new ai,jn=new k,co=new k,ho=new k,Ne=class n extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(om(t)?ra:sa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ee().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,i){return Dn.makeTranslation(t,e,i),this.applyMatrix4(Dn),this}scale(t,e,i){return Dn.makeScale(t,e,i),this.applyMatrix4(Dn),this}lookAt(t){return Jc.lookAt(t),Jc.updateMatrix(),this.applyMatrix4(Jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ae(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];En.setFromBufferAttribute(r),this.morphTargetsRelative?(co.addVectors(this.boundingBox.min,En.min),ho.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(co),this.boundingBox.expandByPoint(ho)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Wr.setFromBufferAttribute(o),this.morphTargetsRelative?(co.addVectors(En.min,Wr.min),ho.addVectors(En.max,Wr.max),En.expandByPoint(co),En.expandByPoint(ho)):(En.expandByPoint(Wr.min),En.expandByPoint(Wr.max))}En.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)jn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(jn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)jn.fromBufferAttribute(o,c),l&&($s.fromBufferAttribute(t,c),jn.add($s)),s=Math.max(s,i.distanceToSquared(jn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ze(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let T=0;T<i.count;T++)o[T]=new k,l[T]=new k;let u=new k,f=new k,h=new k,d=new zt,_=new zt,S=new zt,g=new k,x=new k;function p(T,C,I){c[T]=c[C]=c[I]=1,u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,C),h.fromBufferAttribute(i,I),d.fromBufferAttribute(r,T),_.fromBufferAttribute(r,C),S.fromBufferAttribute(r,I),f.sub(u),h.sub(u),_.sub(d),S.sub(d);let L=1/(_.x*S.y-S.x*_.y);isFinite(L)&&(g.copy(f).multiplyScalar(S.y).addScaledVector(h,-_.y).multiplyScalar(L),x.copy(h).multiplyScalar(_.x).addScaledVector(f,-S.x).multiplyScalar(L),o[T].add(g),o[C].add(g),o[I].add(g),l[T].add(x),l[C].add(x),l[I].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let T=0,C=b.length;T<C;++T){let I=b[T],L=I.start,N=I.count;for(let B=L,$=Math.min(t.count,L+N);B<$;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let y=new k,w=new k,v=new k,m=new k;function M(T){v.fromBufferAttribute(s,T),m.copy(v);let C=o[T];y.copy(C),y.sub(v.multiplyScalar(v.dot(C))).normalize(),y.lengthSq()===0&&(Math.abs(m.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(m,y).normalize()),w.crossVectors(m,C);let L=w.dot(l[T])<0?-1:1;a.setXYZW(T,y.x,y.y,y.z,L)}for(let T=0,C=i.count;T<C;++T)c[T]&&M(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,u=new k,f=new k;if(t)for(let h=0,d=t.count;h<d;h+=3){let _=t.getX(h+0),S=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)jn.fromBufferAttribute(t,e),jn.normalize(),t.setXYZ(e,jn.x,jn.y,jn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,_=0;for(let S=0,g=l.length;S<g;S++){o.isInterleavedBufferAttribute?d=l[S]*o.data.stride+o.offset:d=l[S]*u;for(let x=0;x<u;x++)h[_++]=c[d++]}return new Ze(h,u,f)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=t(h,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Lh,this.updateRanges=[],this.version=0,this.uuid=ys()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=sd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=sd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function sd(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ys()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var fn=new k,aa=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?tc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ta("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ta("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):lf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cf(t,this.data.array)}},Kc=new k,Em=new k,Tm=new ee,Gn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Kc.subVectors(i,e).cross(Em.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Kc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Tm.getNormalMatrix(t),s=this.coplanarPoint(Kc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Am=0,Un=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=xr,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fh,this.blendDst=ph,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fo,this.stencilZFail=Fo,this.stencilZPass=Fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Gn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new zt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ur=class extends Un{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zs,Xr=new k,Js=new k,Ks=new k,Qs=new zt,qr=new zt,uf=new re,uo=new k,Yr=new k,fo=new k,rd=new zt,Qc=new zt,ad=new zt,oa=class extends ln{constructor(t=new ur){if(super(),this.isSprite=!0,this.type="Sprite",Zs===void 0){Zs=new Ne;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Jo(e,5);Zs.setIndex([0,1,2,0,2,3]),Zs.setAttribute("position",new aa(i,3,0,!1)),Zs.setAttribute("uv",new aa(i,2,3,!1))}this.geometry=Zs,this.material=t,this.center=new zt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Jt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Js.setFromMatrixScale(this.matrixWorld),uf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ks.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Js.multiplyScalar(-Ks.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;po(uo.set(-.5,-.5,0),Ks,a,Js,s,r),po(Yr.set(.5,-.5,0),Ks,a,Js,s,r),po(fo.set(.5,.5,0),Ks,a,Js,s,r),rd.set(0,0),Qc.set(1,0),ad.set(1,1);let o=t.ray.intersectTriangle(uo,Yr,fo,!1,Xr);if(o===null&&(po(Yr.set(-.5,.5,0),Ks,a,Js,s,r),Qc.set(0,1),o=t.ray.intersectTriangle(uo,fo,Yr,!1,Xr),o===null))return;let l=t.ray.origin.distanceTo(Xr);l<t.near||l>t.far||e.push({distance:l,point:Xr.clone(),uv:hr.getInterpolation(Xr,uo,Yr,fo,rd,Qc,ad,new zt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function po(n,t,e,i,s,r){Qs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(qr.x=r*Qs.x-s*Qs.y,qr.y=s*Qs.x+r*Qs.y):qr.copy(Qs),n.copy(t),n.x+=qr.x,n.y+=qr.y,n.applyMatrix4(uf)}var yi=new k,jc=new k,mo=new k,go=new k,la=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yi.copy(this.origin).addScaledVector(this.direction,e),yi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){jc.copy(t).add(e).multiplyScalar(.5),mo.copy(e).sub(t).normalize(),go.copy(this.origin).sub(jc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(mo),o=go.dot(this.direction),l=-go.dot(mo),c=go.lengthSq(),u=Math.abs(1-a*a),f,h,d,_;if(u>0)if(f=a*l-o,h=a*o-l,_=r*u,f>=0)if(h>=-_)if(h<=_){let S=1/u;f*=S,h*=S,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-_?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=_?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(jc).addScaledVector(mo,h),d}intersectSphere(t,e){if(t.radius<0)return null;yi.subVectors(t.center,this.origin);let i=yi.dot(this.direction),s=yi.dot(yi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,yi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-a.x,h=t.y-a.y,d=t.z-a.z,_=e.x-a.x,S=e.y-a.y,g=e.z-a.z,x=i.x-a.x,p=i.y-a.y,b=i.z-a.z,y=Math.abs(l),w=Math.abs(c),v=Math.abs(u),m,M,T,C,I,L,N,B,$,et,J,ut;if(y>=w&&y>=v?(T=l,L=f,$=_,ut=x,l>=0?(m=c,M=u,C=h,I=d,N=S,B=g,et=p,J=b):(m=u,M=c,C=d,I=h,N=g,B=S,et=b,J=p)):w>=v?(T=c,L=h,$=S,ut=p,c>=0?(m=u,M=l,C=d,I=f,N=g,B=_,et=b,J=x):(m=l,M=u,C=f,I=d,N=_,B=g,et=x,J=b)):(T=u,L=d,$=g,ut=b,u>=0?(m=l,M=c,C=f,I=h,N=_,B=S,et=x,J=p):(m=c,M=l,C=h,I=f,N=S,B=_,et=p,J=x)),T===0)return null;let nt=m/T,ot=M/T,vt=1/T,Lt=C-nt*L,Qt=I-ot*L,ct=N-nt*$,V=B-ot*$,Y=et-nt*ut,W=J-ot*ut,H=Y*V-W*ct,tt=Lt*W-Qt*Y,_t=ct*Qt-V*Lt;if(s){if(H<0||tt<0||_t<0)return null}else if((H<0||tt<0||_t<0)&&(H>0||tt>0||_t>0))return null;let mt=H+tt+_t;if(mt===0)return null;let bt=vt*(H*L+tt*$+_t*ut);return(mt>0?bt<0:bt>0)?null:this.at(bt/mt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cn=class extends Un{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Ea,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},od=new re,cs=new la,xo=new Si,ld=new k,_o=new k,vo=new k,yo=new k,cd=new k,hd=new k,ud=new k,Mo=new zt,So=new zt,bo=new zt,th=new Ce,wo=new Ce,dd=new k,Eo=new k,Te=class extends ln{constructor(t=new Ne,e=new cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){wo.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(th.fromBufferAttribute(a[c],e),o?wo.addScaledVector(th,f):wo.addScaledVector(th.sub(i),f))}i.add(wo)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xo.copy(i.boundingSphere),xo.applyMatrix4(r),cs.copy(t.ray).recast(t.near),!(xo.containsPoint(cs.origin)===!1&&(cs.intersectSphere(xo,ld)===null||cs.origin.distanceToSquared(ld)>(t.far-t.near)**2))&&(od.copy(r).invert(),cs.copy(t.ray).applyMatrix4(od),!(i.boundingBox!==null&&cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,cs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,S=h.length;_<S;_++){let g=h[_],x=a[g.materialIndex],p=Math.max(g.start,d.start),b=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=p,w=b;y<w;y+=3){let v=o.getX(y),m=o.getX(y+1),M=o.getX(y+2);s=To(this,x,t,i,c,u,f,v,m,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,d.start),S=Math.min(o.count,d.start+d.count);for(let g=_,x=S;g<x;g+=3){let p=o.getX(g),b=o.getX(g+1),y=o.getX(g+2);s=To(this,a,t,i,c,u,f,p,b,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,S=h.length;_<S;_++){let g=h[_],x=a[g.materialIndex],p=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=p,w=b;y<w;y+=3){let v=y,m=y+1,M=y+2;s=To(this,x,t,i,c,u,f,v,m,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,d.start),S=Math.min(l.count,d.start+d.count);for(let g=_,x=S;g<x;g+=3){let p=g,b=g+1,y=g+2;s=To(this,a,t,i,c,u,f,p,b,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Rm(n,t,e,i,s,r,a,o){let l;if(t.side===nn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Wi,o),l===null)return null;Eo.copy(o),Eo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Eo);return c<e.near||c>e.far?null:{distance:c,point:Eo.clone(),object:n}}function To(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,_o),n.getVertexAttribute("position",l,vo),n.getVertexAttribute("position",c,yo);let u=Rm(n,t,e,i,_o,vo,yo,dd);if(u){let f=new k;hr.getBarycoord(dd,_o,vo,yo,f),s&&(n.getVertexAttribute("uv",o,Mo),n.getVertexAttribute("uv",l,So),n.getVertexAttribute("uv",c,bo),u.uv=new zt().addScaledVector(Mo,f.x).addScaledVector(So,f.y).addScaledVector(bo,f.z)),r&&(n.getVertexAttribute("uv1",o,Mo),n.getVertexAttribute("uv1",l,So),n.getVertexAttribute("uv1",c,bo),u.uv1=new zt().addScaledVector(Mo,f.x).addScaledVector(So,f.y).addScaledVector(bo,f.z)),a&&(n.getVertexAttribute("normal",o,cd),n.getVertexAttribute("normal",l,hd),n.getVertexAttribute("normal",c,ud),u.normal=new k().addScaledVector(cd,f.x).addScaledVector(hd,f.y).addScaledVector(ud,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new k,materialIndex:0};hr.getNormal(_o,vo,yo,h.normal),u.face=h,u.barycoord=f}return u}var ca=class extends gn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Oe,u=Oe,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ha=class extends Ze{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},js=new re,fd=new re,Ao=[],pd=new ai,Cm=new re,$r=new Te,Zr=new Si,bi=class extends Te{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ha(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Cm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,js),pd.copy(t.boundingBox).applyMatrix4(js),this.boundingBox.union(pd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,js),Zr.copy(t.boundingSphere).applyMatrix4(js),this.boundingSphere.union(Zr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zr.copy(this.boundingSphere),Zr.applyMatrix4(i),t.ray.intersectsSphere(Zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,js),fd.multiplyMatrices(i,js),$r.matrixWorld=fd,$r.raycast(t,Ao);for(let a=0,o=Ao.length;a<o;a++){let l=Ao[a];l.instanceId=r,l.object=this,e.push(l)}Ao.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ha(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ca(new Float32Array(s*this.count),s,this.count,vl,Cn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},hs=new Si,Im=new zt(.5,.5),Ro=new k,zi=class{constructor(t=new Gn,e=new Gn,i=new Gn,s=new Gn,r=new Gn,a=new Gn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Nn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],_=r[8],S=r[9],g=r[10],x=r[11],p=r[12],b=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-a,d-u,x-_,w-p).normalize(),s[1].setComponents(c+a,d+u,x+_,w+p).normalize(),s[2].setComponents(c+o,d+f,x+S,w+b).normalize(),s[3].setComponents(c-o,d-f,x-S,w-b).normalize(),i)s[4].setComponents(l,h,g,y).normalize(),s[5].setComponents(c-l,d-h,x-g,w-y).normalize();else if(s[4].setComponents(c-l,d-h,x-g,w-y).normalize(),e===Nn)s[5].setComponents(c+l,d+h,x+g,w+y).normalize();else if(e===ar)s[5].setComponents(l,h,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){hs.center.set(0,0,0);let e=Im.distanceTo(t.center);return hs.radius=.7071067811865476+e,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ro.x=s.normal.x>0?t.max.x:t.min.x,Ro.y=s.normal.y>0?t.max.y:t.min.y,Ro.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ro)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},md=new re,Ko=class n{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];md.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new zi),i[s].setFromProjectionMatrix(md,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new zi),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var dr=class extends Un{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gd=new re,ah=new la,Co=new Si,Io=new k,ds=class extends ln{constructor(t=new Ne,e=new dr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Co.copy(i.boundingSphere),Co.applyMatrix4(s),Co.radius+=r,t.ray.intersectsSphere(Co)===!1)return;gd.copy(s).invert(),ah.copy(t.ray).applyMatrix4(gd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let _=h,S=d;_<S;_++){let g=c.getX(_);Io.fromBufferAttribute(f,g),xd(Io,g,l,s,t,e,this)}}else{let h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let _=h,S=d;_<S;_++)Io.fromBufferAttribute(f,_),xd(Io,_,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xd(n,t,e,i,s,r,a){let o=ah.distanceSqToPoint(n);if(o<e){let l=new k;ah.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ua=class extends gn{constructor(t=[],e=Ai,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wi=class extends gn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ei=class extends gn{constructor(t,e,i=Vn,s,r,a,o=Oe,l=Oe,c,u=si,f=1){if(u!==si&&u!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new lr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},da=class extends Ei{constructor(t,e=Vn,i=Ai,s,r,a=Oe,o=Oe,l,c=si){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fa=class extends gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},He=class n extends Ne{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;_("z","y","x",-1,-1,i,e,t,a,r,0),_("z","y","x",1,-1,i,e,-t,a,r,1),_("x","z","y",1,1,t,i,e,s,a,2),_("x","z","y",1,-1,t,i,-e,s,a,3),_("x","y","z",1,-1,t,e,i,s,r,4),_("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(u,3)),this.setAttribute("uv",new ae(f,2));function _(S,g,x,p,b,y,w,v,m,M,T){let C=y/m,I=w/M,L=y/2,N=w/2,B=v/2,$=m+1,et=M+1,J=0,ut=0,nt=new k;for(let ot=0;ot<et;ot++){let vt=ot*I-N;for(let Lt=0;Lt<$;Lt++){let Qt=Lt*C-L;nt[S]=Qt*p,nt[g]=vt*b,nt[x]=B,c.push(nt.x,nt.y,nt.z),nt[S]=0,nt[g]=0,nt[x]=v>0?1:-1,u.push(nt.x,nt.y,nt.z),f.push(Lt/m),f.push(1-ot/M),J+=1}}for(let ot=0;ot<M;ot++)for(let vt=0;vt<m;vt++){let Lt=h+vt+$*ot,Qt=h+vt+$*(ot+1),ct=h+(vt+1)+$*(ot+1),V=h+(vt+1)+$*ot;l.push(Lt,Qt,V),l.push(Qt,ct,V),ut+=6}o.addGroup(d,ut,T),d+=ut,h+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var fs=class n extends Ne{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new k,u=new zt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){let d=i+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(o,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Fn=class n extends Ne{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],_=0,S=[],g=i/2,x=0;p(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new ae(f,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(d,2));function p(){let y=new k,w=new k,v=0,m=(e-t)/i;for(let M=0;M<=r;M++){let T=[],C=M/r,I=C*(e-t)+t;for(let L=0;L<=s;L++){let N=L/s,B=N*l+o,$=Math.sin(B),et=Math.cos(B);w.x=I*$,w.y=-C*i+g,w.z=I*et,f.push(w.x,w.y,w.z),y.set($,m,et).normalize(),h.push(y.x,y.y,y.z),d.push(N,1-C),T.push(_++)}S.push(T)}for(let M=0;M<s;M++)for(let T=0;T<r;T++){let C=S[T][M],I=S[T+1][M],L=S[T+1][M+1],N=S[T][M+1];(t>0||T!==0)&&(u.push(C,I,N),v+=3),(e>0||T!==r-1)&&(u.push(I,L,N),v+=3)}c.addGroup(x,v,0),x+=v}function b(y){let w=_,v=new zt,m=new k,M=0,T=y===!0?t:e,C=y===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,g*C,0),h.push(0,C,0),d.push(.5,.5),_++;let I=_;for(let L=0;L<=s;L++){let B=L/s*l+o,$=Math.cos(B),et=Math.sin(B);m.x=T*et,m.y=g*C,m.z=T*$,f.push(m.x,m.y,m.z),h.push(0,C,0),v.x=$*.5+.5,v.y=et*.5*C+.5,d.push(v.x,v.y),_++}for(let L=0;L<s;L++){let N=w+L,B=I+L;y===!0?u.push(B,B+1,N):u.push(B+1,B,N),M+=3}c.addGroup(x,M,y===!0?1:2),x+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fr=class n extends Fn{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qo=class n extends Ne{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(p){let b=new k,y=new k,w=new k;for(let v=0;v<e.length;v+=3)d(e[v+0],b),d(e[v+1],y),d(e[v+2],w),l(b,y,w,p)}function l(p,b,y,w){let v=w+1,m=[];for(let M=0;M<=v;M++){m[M]=[];let T=p.clone().lerp(y,M/v),C=b.clone().lerp(y,M/v),I=v-M;for(let L=0;L<=I;L++)L===0&&M===v?m[M][L]=T:m[M][L]=T.clone().lerp(C,L/I)}for(let M=0;M<v;M++)for(let T=0;T<2*(v-M)-1;T++){let C=Math.floor(T/2);T%2===0?(h(m[M][C+1]),h(m[M+1][C]),h(m[M][C])):(h(m[M][C+1]),h(m[M+1][C+1]),h(m[M+1][C]))}}function c(p){let b=new k;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(p),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function u(){let p=new k;for(let b=0;b<r.length;b+=3){p.x=r[b+0],p.y=r[b+1],p.z=r[b+2];let y=g(p)/2/Math.PI+.5,w=x(p)/Math.PI+.5;a.push(y,1-w)}_(),f()}function f(){for(let p=0;p<a.length;p+=6){let b=a[p+0],y=a[p+2],w=a[p+4],v=Math.max(b,y,w),m=Math.min(b,y,w);v>.9&&m<.1&&(b<.2&&(a[p+0]+=1),y<.2&&(a[p+2]+=1),w<.2&&(a[p+4]+=1))}}function h(p){r.push(p.x,p.y,p.z)}function d(p,b){let y=p*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function _(){let p=new k,b=new k,y=new k,w=new k,v=new zt,m=new zt,M=new zt;for(let T=0,C=0;T<r.length;T+=9,C+=6){p.set(r[T+0],r[T+1],r[T+2]),b.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),v.set(a[C+0],a[C+1]),m.set(a[C+2],a[C+3]),M.set(a[C+4],a[C+5]),w.copy(p).add(b).add(y).divideScalar(3);let I=g(w);S(v,C+0,p,I),S(m,C+2,b,I),S(M,C+4,y,I)}}function S(p,b,y,w){w<0&&p.x===1&&(a[b]=p.x-1),y.x===0&&y.z===0&&(a[b]=w/2/Math.PI+.5)}function g(p){return Math.atan2(p.z,-p.x)}function x(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var ps=class n extends Qo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},pa=class n extends Ne{constructor(t=[new zt(0,-.5),new zt(.5,0),new zt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=fe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,f=new k,h=new zt,d=new k,_=new k,S=new k,g=0,x=0;for(let p=0;p<=t.length-1;p++)switch(p){case 0:g=t[p+1].x-t[p].x,x=t[p+1].y-t[p].y,d.x=x*1,d.y=-g,d.z=x*0,S.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:S.normalize(),l.push(S.x,S.y,S.z);break;default:g=t[p+1].x-t[p].x,x=t[p+1].y-t[p].y,d.x=x*1,d.y=-g,d.z=x*0,_.copy(d),d.x+=S.x,d.y+=S.y,d.z+=S.z,d.normalize(),l.push(d.x,d.y,d.z),S.copy(_)}for(let p=0;p<=e;p++){let b=i+p*u*s,y=Math.sin(b),w=Math.cos(b);for(let v=0;v<=t.length-1;v++){f.x=t[v].x*y,f.y=t[v].y,f.z=t[v].x*w,a.push(f.x,f.y,f.z),h.x=p/e,h.y=v/(t.length-1),o.push(h.x,h.y);let m=l[3*v+0]*y,M=l[3*v+1],T=l[3*v+0]*w;c.push(m,M,T)}}for(let p=0;p<e;p++)for(let b=0;b<t.length-1;b++){let y=b+p*t.length,w=y,v=y+t.length,m=y+t.length+1,M=y+1;r.push(w,v,M),r.push(m,M,v)}this.setIndex(r),this.setAttribute("position",new ae(a,3)),this.setAttribute("uv",new ae(o,2)),this.setAttribute("normal",new ae(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var hn=class n extends Ne{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,f=t/o,h=e/l,d=[],_=[],S=[],g=[];for(let x=0;x<u;x++){let p=x*h-a;for(let b=0;b<c;b++){let y=b*f-r;_.push(y,-p,0),S.push(0,0,1),g.push(b/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let p=0;p<o;p++){let b=p+c*x,y=p+c*(x+1),w=p+1+c*(x+1),v=p+1+c*x;d.push(b,y,v),d.push(y,w,v)}this.setIndex(d),this.setAttribute("position",new ae(_,3)),this.setAttribute("normal",new ae(S,3)),this.setAttribute("uv",new ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},pr=class n extends Ne{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],u=[],f=t,h=(e-t)/s,d=new k,_=new zt;for(let S=0;S<=s;S++){for(let g=0;g<=i;g++){let x=r+g/i*a;d.x=f*Math.cos(x),d.y=f*Math.sin(x),l.push(d.x,d.y,d.z),c.push(0,0,1),_.x=(d.x/e+1)/2,_.y=(d.y/e+1)/2,u.push(_.x,_.y)}f+=h}for(let S=0;S<s;S++){let g=S*(i+1);for(let x=0;x<i;x++){let p=x+g,b=p,y=p+i+1,w=p+i+2,v=p+1;o.push(b,y,v),o.push(y,w,v)}}this.setIndex(o),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ti=class n extends Ne{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new k,h=new k,d=[],_=[],S=[],g=[];for(let x=0;x<=i;x++){let p=[],b=x/i,y=a+b*o,w=t*Math.cos(y),v=Math.sqrt(t*t-w*w),m=0;x===0&&a===0?m=.5/e:x===i&&l===Math.PI&&(m=-.5/e);for(let M=0;M<=e;M++){let T=M/e,C=s+T*r;f.x=-v*Math.cos(C),f.y=w,f.z=v*Math.sin(C),_.push(f.x,f.y,f.z),h.copy(f).normalize(),S.push(h.x,h.y,h.z),g.push(T+m,1-b),p.push(c++)}u.push(p)}for(let x=0;x<i;x++)for(let p=0;p<e;p++){let b=u[x][p+1],y=u[x][p],w=u[x+1][p],v=u[x+1][p+1];(x!==0||a>0)&&d.push(b,y,v),(x!==i-1||l<Math.PI)&&d.push(y,w,v)}this.setIndex(d),this.setAttribute("position",new ae(_,3)),this.setAttribute("normal",new ae(S,3)),this.setAttribute("uv",new ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ma=class n extends Ne{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],f=[],h=new k,d=new k,_=new k;for(let S=0;S<=i;S++){let g=a+S/i*o;for(let x=0;x<=s;x++){let p=x/s*r;d.x=(t+e*Math.cos(g))*Math.cos(p),d.y=(t+e*Math.cos(g))*Math.sin(p),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),h.x=t*Math.cos(p),h.y=t*Math.sin(p),_.subVectors(d,h).normalize(),u.push(_.x,_.y,_.z),f.push(x/s),f.push(S/i)}}for(let S=1;S<=i;S++)for(let g=1;g<=s;g++){let x=(s+1)*S+g-1,p=(s+1)*(S-1)+g-1,b=(s+1)*(S-1)+g,y=(s+1)*S+g;l.push(x,p,y),l.push(p,b,y)}this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(u,3)),this.setAttribute("uv",new ae(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ms(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(_d(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(_d(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function un(n){let t={};for(let e=0;e<n.length;e++){let i=Ms(n[e]);for(let s in i)t[s]=i[s]}return t}function _d(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Pm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Nh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var df={clone:Ms,merge:un},Lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends Un{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lm,this.fragmentShader=Dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=Pm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[i].value=new zt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new k().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ce().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[i].value=new re().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},jo=class extends vn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ga=class extends Un{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vr,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var xa=class extends Un{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Vt(16777215),this.specular=new Vt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vr,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Ea,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Je=class extends Un{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vr,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Ea,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},tl=class extends Un{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},el=class extends Un{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function tr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Po(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Hi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nl=class extends Hi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ih,endingEnd:ih}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case sh:r=t,o=2*e-i;break;case rh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case sh:a=t,l=2*i-e;break;case rh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,_=(i-e)/(s-e),S=_*_,g=S*_,x=-h*g+2*h*S-h*_,p=(1+h)*g+(-1.5-2*h)*S+(-.5+h)*_+1,b=(-1-d)*g+(1.5+d)*S+.5*_,y=d*g-d*S;for(let w=0;w!==o;++w)r[w]=x*a[u+w]+p*a[c+w]+b*a[l+w]+y*a[f+w];return r}},il=class extends Hi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},sl=class extends Hi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},rl=class extends Hi{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let _=(i-e)/(s-e),S=1-_;for(let g=0;g!==o;++g)r[g]=a[c+g]*S+a[l+g]*_;return r}let h=o*2,d=t-1;for(let _=0;_!==o;++_){let S=a[c+_],g=a[l+_],x=d*h+_*2,p=f[x],b=f[x+1],y=t*h+_*2,w=u[y],v=u[y+1],m=Um(i,e,p,w,s);r[_]=ff(m,S,b,v,g)}return r}};function ff(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Nm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Um(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=ff(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Nm(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Rn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=tr(e,this.TimeBufferType),this.values=tr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:tr(t.times,Array),values:tr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Po(t.settings)&&(i.settings={inTangents:tr(t.settings.inTangents,Array),outTangents:tr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new rl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Jr:e=this.InterpolantFactoryMethodDiscrete;break;case Xo:e=this.InterpolantFactoryMethodLinear;break;case Uo:e=this.InterpolantFactoryMethodSmooth;break;case nh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return jt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return Xo;case this.InterpolantFactoryMethodSmooth:return Uo;case this.InterpolantFactoryMethodBezier:return nh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Po(this.settings)&&(vd(this.settings.inTangents,t),vd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Po(this.settings)&&(yd(this.settings.inTangents,t),yd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&cm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Uo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,h=f-i,d=f+i;for(let _=0;_!==i;++_){let S=e[f+_];if(S!==e[h+_]||S!==e[d+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,h=a*i;for(let d=0;d!==i;++d)e[h+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Po(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function yd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=Xo;var Gi=class extends Rn{constructor(t,e,i){super(t,e,i)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Jr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}};al.prototype.ValueTypeName="color";var ol=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}};ol.prototype.ValueTypeName="number";var ll=class extends Hi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)en.slerpFlat(r,0,a,c-o,a,c,l);return r}},_a=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ll(this.times,this.values,this.getValueSize(),t)}};_a.prototype.ValueTypeName="quaternion";_a.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends Rn{constructor(t,e,i){super(t,e,i)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Jr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}};cl.prototype.ValueTypeName="vector";var hl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],_=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pf=new hl,ul=class{constructor(t){this.manager=t!==void 0?t:pf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ul.DEFAULT_MATERIAL_NAME="__DEFAULT";var va=class extends ln{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ya=class extends va{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},eh=new re,Md=new k,Sd=new k,dl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zi,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Md.setFromMatrixPosition(t.matrixWorld),e.position.copy(Md),Sd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){eh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(eh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ar||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(eh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Lo=new k,Do=new en,ti=new k,Ma=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Lo,Do,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lo,Do,ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Lo,Do,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lo,Do,ti.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ki=new k,bd=new zt,wd=new zt,pn=class extends Ma{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Pc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qo*2*Math.atan(Math.tan(Pc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,bd,wd),e.subVectors(wd,bd)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Pc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Sa=class extends Ma{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},oh=class extends dl{constructor(){super(new Sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ba=class extends va{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new oh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var er=-90,nr=1,mr=class extends ln{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(er,nr,t,e);s.layers=this.layers,this.add(s);let r=new pn(er,nr,t,e);r.layers=this.layers,this.add(r);let a=new pn(er,nr,t,e);a.layers=this.layers,this.add(a);let o=new pn(er,nr,t,e);o.layers=this.layers,this.add(o);let l=new pn(er,nr,t,e);l.layers=this.layers,this.add(l);let c=new pn(er,nr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Nn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ar)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=S,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},fl=class extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Uh="\\[\\]\\.:\\/",Fm=new RegExp("["+Uh+"]","g"),Fh="[^"+Uh+"]",Om="[^"+Uh.replace("\\.","")+"]",Bm=/((?:WC+[\/:])*)/.source.replace("WC",Fh),km=/(WCOD+)?/.source.replace("WCOD",Om),zm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fh),Hm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fh),Gm=new RegExp("^"+Bm+km+zm+Hm+"$"),Vm=["material","materials","bones","map"],No=["__proto__","constructor","prototype"],lh=class{constructor(t,e,i){let s=i||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Le=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Fm,"")}static parseTrackName(t){let e=Gm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Vm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(No.includes(i)||No.includes(e.objectIndex)||No.includes(s)||No.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=lh;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vy=new Float32Array(1);var Gh=class Gh{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Gh.prototype.isMatrix2=!0;var ch=Gh;function Oh(n,t,e,i){let s=Wm(i);switch(e){case Ah:return n*t;case vl:return n*t/s.components*s.byteLength;case yl:return n*t/s.components*s.byteLength;case qi:return n*t*2/s.components*s.byteLength;case Ml:return n*t*2/s.components*s.byteLength;case Rh:return n*t*3/s.components*s.byteLength;case Xn:return n*t*4/s.components*s.byteLength;case Sl:return n*t*4/s.components*s.byteLength;case Ca:case Ia:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Pa:case La:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wl:case Tl:return Math.max(n,16)*Math.max(t,8)/4;case bl:case El:return Math.max(n,8)*Math.max(t,8)/2;case Al:case Rl:case Il:case Pl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Cl:case Da:case Ll:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case kl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case zl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Xl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ql:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Yl:case $l:case Zl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Jl:case Kl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Na:case Ql:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wm(n){switch(n){case yn:case bh:return{byteLength:1,components:1};case _r:case wh:case Wn:return{byteLength:2,components:1};case xl:case _l:return{byteLength:2,components:4};case Vn:case gl:case Cn:return{byteLength:4,components:1};case Eh:case Th:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ff(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function qm(n){let t=new WeakMap;function e(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,u,f),l.onUploadCallback();let _;if(u instanceof Float32Array)_=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=n.HALF_FLOAT;else if(u instanceof Uint16Array)_=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=n.SHORT;else if(u instanceof Uint32Array)_=n.UNSIGNED_INT;else if(u instanceof Int32Array)_=n.INT;else if(u instanceof Int8Array)_=n.BYTE;else if(u instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let f=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let _=1;_<h.length;_++){let S=h[d],g=h[_];g.start<=S.start+S.count+1?S.count=Math.max(S.count,g.start+g.count-S.start):(++d,h[d]=g)}h.length=d+1;for(let _=0,S=h.length;_<S;_++){let g=h[_];n.bufferSubData(u,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Ym=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$m=`#ifdef USE_ALPHAHASH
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
#endif`,Zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Km=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jm=`#ifdef USE_AOMAP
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
#endif`,t0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e0=`#ifdef USE_BATCHING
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
#endif`,n0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,i0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,s0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,r0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,a0=`#ifdef USE_IRIDESCENCE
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
#endif`,o0=`#ifdef USE_BUMPMAP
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
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,f0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,p0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,m0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,g0=`#define PI 3.141592653589793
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
} // validated`,x0=`vec3 transformedNormal = objectNormal;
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
#endif`,_0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,v0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,S0="gl_FragColor = linearToOutputTexel( gl_FragColor );",b0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,w0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,T0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,P0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,L0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,D0=`#ifdef USE_GRADIENTMAP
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
}`,N0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,U0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,O0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,B0=`#ifdef USE_ANISOTROPY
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
#endif`,k0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,H0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,V0=`PhysicalMaterial material;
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
#endif`,W0=`uniform sampler2D dfgLUT;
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
}`,X0=`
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
#endif`,q0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Y0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,J0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,j0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ng=`#if defined( USE_POINTS_UV )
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
#endif`,ig=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ag=`#if defined( USE_MORPHCOLORS )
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
#endif`,og=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lg=`#ifdef USE_MORPHTARGETS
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
#endif`,cg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mg=`#ifdef USE_NORMALMAP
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
#endif`,gg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_g=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ig=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pg=`float getShadowMask() {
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
}`,Lg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dg=`#ifdef USE_SKINNING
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
#endif`,Ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Og=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zg=`#ifdef USE_TRANSMISSION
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
#endif`,Hg=`#ifdef USE_TRANSMISSION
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yg=`uniform sampler2D t2D;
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zg=`uniform float backgroundBlurriness;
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`#include <common>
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
}`,jg=`#if DEPTH_PACKING == 3200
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
}`,tx=`#define DISTANCE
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
}`,ex=`#define DISTANCE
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
}`,nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ix=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sx=`uniform float scale;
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
}`,rx=`uniform vec3 diffuse;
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
}`,ax=`#include <common>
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
}`,ox=`uniform vec3 diffuse;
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
}`,lx=`#define LAMBERT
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
}`,cx=`#define LAMBERT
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
}`,hx=`#define MATCAP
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
}`,ux=`#define MATCAP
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
}`,dx=`#define NORMAL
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
}`,fx=`#define NORMAL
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
}`,px=`#define PHONG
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
}`,mx=`#define PHONG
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
}`,gx=`#define STANDARD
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
}`,xx=`#define STANDARD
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
}`,_x=`#define TOON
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
}`,vx=`#define TOON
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
}`,yx=`uniform float size;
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
}`,Mx=`uniform vec3 diffuse;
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
}`,Sx=`#include <common>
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
}`,bx=`uniform vec3 color;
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
}`,wx=`uniform float rotation;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:Ym,alphahash_pars_fragment:$m,alphamap_fragment:Zm,alphamap_pars_fragment:Jm,alphatest_fragment:Km,alphatest_pars_fragment:Qm,aomap_fragment:jm,aomap_pars_fragment:t0,batching_pars_vertex:e0,batching_vertex:n0,begin_vertex:i0,beginnormal_vertex:s0,bsdfs:r0,iridescence_fragment:a0,bumpmap_pars_fragment:o0,clipping_planes_fragment:l0,clipping_planes_pars_fragment:c0,clipping_planes_pars_vertex:h0,clipping_planes_vertex:u0,color_fragment:d0,color_pars_fragment:f0,color_pars_vertex:p0,color_vertex:m0,common:g0,defaultnormal_vertex:x0,displacementmap_pars_vertex:_0,displacementmap_vertex:v0,emissivemap_fragment:y0,emissivemap_pars_fragment:M0,colorspace_fragment:S0,colorspace_pars_fragment:b0,envmap_fragment:w0,envmap_common_pars_fragment:E0,envmap_pars_fragment:T0,envmap_pars_vertex:A0,envmap_physical_pars_fragment:B0,envmap_vertex:R0,fog_vertex:C0,fog_pars_vertex:I0,fog_fragment:P0,fog_pars_fragment:L0,gradientmap_pars_fragment:D0,lightmap_pars_fragment:N0,lights_lambert_fragment:U0,lights_lambert_pars_fragment:F0,lights_pars_begin:O0,lights_toon_fragment:k0,lights_toon_pars_fragment:z0,lights_phong_fragment:H0,lights_phong_pars_fragment:G0,lights_physical_fragment:V0,lights_physical_pars_fragment:W0,lights_fragment_begin:X0,lights_fragment_maps:q0,lights_fragment_end:Y0,lightprobes_pars_fragment:$0,logdepthbuf_fragment:Z0,logdepthbuf_pars_fragment:J0,logdepthbuf_pars_vertex:K0,logdepthbuf_vertex:Q0,map_fragment:j0,map_pars_fragment:tg,map_particle_fragment:eg,map_particle_pars_fragment:ng,metalnessmap_fragment:ig,metalnessmap_pars_fragment:sg,morphinstance_vertex:rg,morphcolor_vertex:ag,morphnormal_vertex:og,morphtarget_pars_vertex:lg,morphtarget_vertex:cg,normal_fragment_begin:hg,normal_fragment_maps:ug,normal_pars_fragment:dg,normal_pars_vertex:fg,normal_vertex:pg,normalmap_pars_fragment:mg,clearcoat_normal_fragment_begin:gg,clearcoat_normal_fragment_maps:xg,clearcoat_pars_fragment:_g,iridescence_pars_fragment:vg,opaque_fragment:yg,packing:Mg,premultiplied_alpha_fragment:Sg,project_vertex:bg,dithering_fragment:wg,dithering_pars_fragment:Eg,roughnessmap_fragment:Tg,roughnessmap_pars_fragment:Ag,shadowmap_pars_fragment:Rg,shadowmap_pars_vertex:Cg,shadowmap_vertex:Ig,shadowmask_pars_fragment:Pg,skinbase_vertex:Lg,skinning_pars_vertex:Dg,skinning_vertex:Ng,skinnormal_vertex:Ug,specularmap_fragment:Fg,specularmap_pars_fragment:Og,tonemapping_fragment:Bg,tonemapping_pars_fragment:kg,transmission_fragment:zg,transmission_pars_fragment:Hg,uv_pars_fragment:Gg,uv_pars_vertex:Vg,uv_vertex:Wg,worldpos_vertex:Xg,background_vert:qg,background_frag:Yg,backgroundCube_vert:$g,backgroundCube_frag:Zg,cube_vert:Jg,cube_frag:Kg,depth_vert:Qg,depth_frag:jg,distance_vert:tx,distance_frag:ex,equirect_vert:nx,equirect_frag:ix,linedashed_vert:sx,linedashed_frag:rx,meshbasic_vert:ax,meshbasic_frag:ox,meshlambert_vert:lx,meshlambert_frag:cx,meshmatcap_vert:hx,meshmatcap_frag:ux,meshnormal_vert:dx,meshnormal_frag:fx,meshphong_vert:px,meshphong_frag:mx,meshphysical_vert:gx,meshphysical_frag:xx,meshtoon_vert:_x,meshtoon_frag:vx,points_vert:yx,points_frag:Mx,shadow_vert:Sx,shadow_frag:bx,sprite_vert:wx,sprite_frag:Ex},Ba=class extends Tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ua(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new He(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:Ms(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:nn,blending:gs});r.uniforms.tEquirect.value=e;let a=new Te(s,r),o=e.minFilter;return e.minFilter===_s&&(e.minFilter=mn),new mr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},ic=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new mr(1,10,null),this._boxMesh=new Te(new He(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ai||t.mapping===Xi?(this._cubemapMaterial===null&&(this._cubemapMaterial=gf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function sc(n,t,e){return new Ba(n,{minFilter:_s,generateMipmaps:t,type:Wn,colorSpace:Kr,depthBuffer:e})}function Sr(n,t,e){return new vn({name:n,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:nn,blending:gs,depthTest:!1,depthWrite:!1})}function mf(n){return Sr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gf(n){return Sr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Tx=256,xf=256,Ax=512,Xh=class{constructor(t){this._cubeMapGenerator=new ic(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(jl(6/r),16),Tx),o=Math.min(2*a,xf),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=sc(a,!1,!1),i.texture.minFilter=mn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Rx());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ai||t.mapping===Xi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(jl(s),xf),Ax);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Rx(){return Sr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Dt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},hi={basic:{uniforms:un([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:un([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:un([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:un([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:un([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:un([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:un([Dt.points,Dt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:un([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:un([Dt.common,Dt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:un([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:un([Dt.sprite,Dt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:un([Dt.common,Dt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:un([Dt.lights,Dt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};hi.physical={uniforms:un([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var ec={r:0,b:0,g:0},Cx=new re,Of=new ee;Of.set(-1,0,0,0,1,0,0,0,1);function Ix(n,t,e,i,s,r){let a=new Vt(0),o=s===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,_=null;function S(w){let v=w.isScene===!0?w.background:null;if(v&&v.isTexture){let m=v.mapping;(m===Ai||m===Xi||m===Aa||m===Ra)&&w.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=g(w):v=t.get(v)}return v}function g(w){let v=w.background,m=d.get(w);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},d.set(w,m));let M=w.backgroundBlurriness;if(m.texture!==v||m.version!==v.pmremVersion||m.blurriness!==M){let T=v.image;if(!(T&&(v.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;_===null&&(_=new Xh(n)),m.renderTarget=_.fromTexture(v,M,m.renderTarget),m.texture!==v&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),v.addEventListener("dispose",m.onTextureDispose),m.texture=v),m.version=v.pmremVersion,m.blurriness=M}return m.renderTarget.texture}function x(w){let v=!1,m=S(w);m===null?b(a,o):m&&m.isColor&&(b(m,1),v=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(w,v){let m=S(v);m&&m.isCubeTexture?(c===void 0&&(c=new Te(new He(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:Ms(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Cx.makeRotationFromEuler(v.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Of),c.material.toneMapped=pe.getTransfer(m.colorSpace)!==ve,(u!==m||f!==m.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=m,f=m.version,h=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Te(new hn(2,2),new vn({name:"BackgroundMaterial",uniforms:Ms(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=pe.getTransfer(m.colorSpace)!==ve,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||f!==m.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=m,f=m.version,h=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function b(w,v){w.getRGB(ec,Nh(n)),e.buffers.color.setClear(ec.r,ec.g,ec.b,v,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(w,v=1){a.set(w),o=v,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,b(a,o)},render:x,addToRenderList:p,dispose:y}}function Px(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(I,L,N,B,$){let et=!1,J=f(I,B,N,L);r!==J&&(r=J,c(r.object)),et=d(I,B,N,$),et&&_(I,B,N,$),$!==null&&t.update($,n.ELEMENT_ARRAY_BUFFER),(et||a)&&(a=!1,y(I,L,N,B),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function u(I){return n.deleteVertexArray(I)}function f(I,L,N,B){let $=B.wireframe===!0,et=i[L.id];et===void 0&&(et={},i[L.id]=et);let J=I.isInstancedMesh===!0?I.id:0,ut=et[J];ut===void 0&&(ut={},et[J]=ut);let nt=ut[N.id];nt===void 0&&(nt={},ut[N.id]=nt);let ot=nt[$];return ot===void 0&&(ot=h(l()),nt[$]=ot),ot}function h(I){let L=[],N=[],B=[];for(let $=0;$<e;$++)L[$]=0,N[$]=0,B[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:B,object:I,attributes:{},index:null}}function d(I,L,N,B){let $=r.attributes,et=L.attributes,J=0,ut=N.getAttributes();for(let nt in ut)if(ut[nt].location>=0){let vt=$[nt],Lt=et[nt];if(Lt===void 0&&(nt==="instanceMatrix"&&I.instanceMatrix&&(Lt=I.instanceMatrix),nt==="instanceColor"&&I.instanceColor&&(Lt=I.instanceColor)),vt===void 0||vt.attribute!==Lt||Lt&&vt.data!==Lt.data)return!0;J++}return r.attributesNum!==J||r.index!==B}function _(I,L,N,B){let $={},et=L.attributes,J=0,ut=N.getAttributes();for(let nt in ut)if(ut[nt].location>=0){let vt=et[nt];vt===void 0&&(nt==="instanceMatrix"&&I.instanceMatrix&&(vt=I.instanceMatrix),nt==="instanceColor"&&I.instanceColor&&(vt=I.instanceColor));let Lt={};Lt.attribute=vt,vt&&vt.data&&(Lt.data=vt.data),$[nt]=Lt,J++}r.attributes=$,r.attributesNum=J,r.index=B}function S(){let I=r.newAttributes;for(let L=0,N=I.length;L<N;L++)I[L]=0}function g(I){x(I,0)}function x(I,L){let N=r.newAttributes,B=r.enabledAttributes,$=r.attributeDivisors;N[I]=1,B[I]===0&&(n.enableVertexAttribArray(I),B[I]=1),$[I]!==L&&(n.vertexAttribDivisor(I,L),$[I]=L)}function p(){let I=r.newAttributes,L=r.enabledAttributes;for(let N=0,B=L.length;N<B;N++)L[N]!==I[N]&&(n.disableVertexAttribArray(N),L[N]=0)}function b(I,L,N,B,$,et,J){J===!0?n.vertexAttribIPointer(I,L,N,$,et):n.vertexAttribPointer(I,L,N,B,$,et)}function y(I,L,N,B){S();let $=B.attributes,et=N.getAttributes(),J=L.defaultAttributeValues;for(let ut in et){let nt=et[ut];if(nt.location>=0){let ot=$[ut];if(ot===void 0&&(ut==="instanceMatrix"&&I.instanceMatrix&&(ot=I.instanceMatrix),ut==="instanceColor"&&I.instanceColor&&(ot=I.instanceColor)),ot!==void 0){let vt=ot.normalized,Lt=ot.itemSize,Qt=t.get(ot);if(Qt===void 0)continue;let ct=Qt.buffer,V=Qt.type,Y=Qt.bytesPerElement,W=V===n.INT||V===n.UNSIGNED_INT||ot.gpuType===gl;if(ot.isInterleavedBufferAttribute){let H=ot.data,tt=H.isInterleavedBuffer===!0?H.stride:H.itemSize,_t=ot.offset;if(H.isInstancedInterleavedBuffer||H.isInstancedBufferAttribute){for(let mt=0;mt<nt.locationSize;mt++)x(nt.location+mt,H.meshPerAttribute);I.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let mt=0;mt<nt.locationSize;mt++)g(nt.location+mt);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let mt=0;mt<nt.locationSize;mt++)b(nt.location+mt,Lt/nt.locationSize,V,vt,tt*Y,(_t+Lt/nt.locationSize*mt)*Y,W)}else{if(ot.isInstancedBufferAttribute){for(let H=0;H<nt.locationSize;H++)x(nt.location+H,ot.meshPerAttribute);I.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let H=0;H<nt.locationSize;H++)g(nt.location+H);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let H=0;H<nt.locationSize;H++)b(nt.location+H,Lt/nt.locationSize,V,vt,Lt*Y,Lt/nt.locationSize*H*Y,W)}}else if(J!==void 0){let vt=J[ut];if(vt!==void 0)switch(vt.length){case 2:n.vertexAttrib2fv(nt.location,vt);break;case 3:n.vertexAttrib3fv(nt.location,vt);break;case 4:n.vertexAttrib4fv(nt.location,vt);break;default:n.vertexAttrib1fv(nt.location,vt)}}}}p()}function w(){T();for(let I in i){let L=i[I];for(let N in L){let B=L[N];for(let $ in B){let et=B[$];for(let J in et)u(et[J].object),delete et[J];delete B[$]}}delete i[I]}}function v(I){if(i[I.id]===void 0)return;let L=i[I.id];for(let N in L){let B=L[N];for(let $ in B){let et=B[$];for(let J in et)u(et[J].object),delete et[J];delete B[$]}}delete i[I.id]}function m(I){for(let L in i){let N=i[L];for(let B in N){let $=N[B];if($[I.id]===void 0)continue;let et=$[I.id];for(let J in et)u(et[J].object),delete et[J];delete $[I.id]}}}function M(I){for(let L in i){let N=i[L],B=I.isInstancedMesh===!0?I.id:0,$=N[B];if($!==void 0){for(let et in $){let J=$[et];for(let ut in J)u(J[ut].object),delete J[ut];delete $[et]}delete N[B],Object.keys(N).length===0&&delete i[L]}}}function T(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:v,releaseStatesOfObject:M,releaseStatesOfProgram:m,initAttributes:S,enableAttribute:g,disableUnusedAttributes:p}}function Lx(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Dx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Xn&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let M=m===Wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==yn&&m!==Cn&&!M&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(jt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:p,maxVaryings:b,maxFragmentUniforms:y,maxSamples:w,samples:v}}function Nx(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Gn,o=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||i!==0||s;return s=h,i=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){let _=f.clippingPlanes,S=f.clipIntersection,g=f.clipShadows,x=n.get(f);if(!s||_===null||_.length===0||r&&!g)r?u(null):c();else{let p=r?0:i,b=p*4,y=x.clippingState||null;l.value=y,y=u(_,h,b,d);for(let w=0;w!==b;++w)y[w]=e[w];x.clippingState=y,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=p}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,h,d,_){let S=f!==null?f.length:0,g=null;if(S!==0){if(g=l.value,_!==!0||g===null){let x=d+S*4,p=h.matrixWorldInverse;o.getNormalMatrix(p),(g===null||g.length<x)&&(g=new Float32Array(x));for(let b=0,y=d;b!==S;++b,y+=4)a.copy(f[b]).applyMatrix4(p,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,g}}var _f=256,Ux=3,Fx=20,Bf=256,kf=16,Ox=3,Bx=new k,kx=new Vt,Mr=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ic(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Bx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,_=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(kx));let g=new mr(i,s,u);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=_,t.background=S,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(_f,jl(t))}_fromTexture(t,e){t.mapping===Ai||t.mapping===Xi?this._setSize(t.image.length===0?_f:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=sc(t,!1,!1),i=Math.log2(t)-Ux;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=sc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=zx(),this._integrationMaterial=Hx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/kf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Ox)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Bf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Gx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function zx(){return Sr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bf}u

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
	`)}function Hx(){return Sr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kf}},`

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
	`)}function Gx(){return Sr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Fx}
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
	`)}function Vx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Aa||d===Ra)if(t.has(h)){let _=t.get(h).texture;return o(_,h.mapping)}else{let _=h.image;if(_&&_.height>0){let S=new Ba(_.height);return S.fromEquirectangularTexture(n,h),t.set(h,S),h.addEventListener("dispose",c),o(S.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,_=d===Aa||d===Ra,S=d===Ai||d===Xi;if(_||S){let g=e.get(h),x=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return i===null&&(i=new Mr(n)),g=_?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let p=h.image;return _&&p&&p.height>0||S&&p&&l(p)?(i===null&&(i=new Mr(n)),g=_?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,d){return d===Aa?h.mapping=Ai:d===Ra&&(h.mapping=Xi),h}function l(h){let d=0,_=6;for(let S=0;S<_;S++)h[S]!==void 0&&d++;return d===_}function c(h){let d=h.target;d.removeEventListener("dispose",c);let _=t.get(d);_!==void 0&&(t.delete(d),_.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let _=e.get(d);_!==void 0&&(e.delete(d),_.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Wx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ni("WebGLRenderer: "+i+" extension not supported."),s}}}function Xx(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let g in _.attributes)t.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let S=r.get(_);S&&(t.remove(S),r.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function u(_){let S=_.attributes;for(let g in S)t.update(S[g],n.ARRAY_BUFFER)}function f(_){let S=_.index,g=_.attributes.position,x=0;if(g===void 0)return;let p=S!==null?S.count:g.count-1,b=g.count>=65535?ra:sa,y=new b(Math.ceil(p/3)*6,1),w=y.array;if(S!==null){let m=S.array;x=S.version;for(let M=0,T=0;M<p;M+=3){let C=m[M+0],I=m[M+1],L=m[M+2];w[T++]=C,w[T++]=I,w[T++]=I,w[T++]=L,w[T++]=L,w[T++]=C}}else{x=g.version;for(let m=0,M=0;m<p;m+=3){let T=m+0,C=m+1,I=m+2;w[M++]=T,w[M++]=C,w[M++]=C,w[M++]=I,w[M++]=I,w[M++]=T}}y.version=x;let v=r.get(_);v&&t.remove(v),r.set(_,y)}function h(_){let S=r.get(_);if(S){let g=_.index;g!==null&&S.version<g.version&&f(_)}else f(_);return r.get(_)}function d(){for(let _ in s){let S=s[_].deref();S!==void 0&&l(S)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function qx(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){n.drawElements(i,h,r,f*a),e.update(h,i,1)}function c(f,h,d){d!==0&&(n.drawElementsInstanced(i,h,r,f*a,d),e.update(h,i,d))}function u(f,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,d);let S=0;for(let g=0;g<d;g++)S+=h[g];e.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Yx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function $x(n,t,e){let i=new WeakMap,s=new Ce;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==f){let T=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],p=o.morphAttributes.color||[],b=0;d===!0&&(b=1),_===!0&&(b=2),S===!0&&(b=3);let y=o.attributes.position.count*b,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let v=new Float32Array(y*w*4*f),m=new ea(v,y,w,f);m.type=Cn,m.needsUpdate=!0;let M=b*4;for(let C=0;C<f;C++){let I=g[C],L=x[C],N=p[C],B=y*w*4*C;for(let $=0;$<I.count;$++){let et=$*M;d===!0&&(s.fromBufferAttribute(I,$),v[B+et+0]=s.x,v[B+et+1]=s.y,v[B+et+2]=s.z,v[B+et+3]=0),_===!0&&(s.fromBufferAttribute(L,$),v[B+et+4]=s.x,v[B+et+5]=s.y,v[B+et+6]=s.z,v[B+et+7]=0),S===!0&&(s.fromBufferAttribute(N,$),v[B+et+8]=s.x,v[B+et+9]=s.y,v[B+et+10]=s.z,v[B+et+11]=N.itemSize===4?s.w:1)}}h={count:f,texture:m,size:new zt(y,w)},i.set(o,h),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let S=0;S<c.length;S++)d+=c[S];let _=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function Zx(n,t,e,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Jx={[mh]:"LINEAR_TONE_MAPPING",[gh]:"REINHARD_TONE_MAPPING",[xh]:"CINEON_TONE_MAPPING",[Ta]:"ACES_FILMIC_TONE_MAPPING",[vh]:"AGX_TONE_MAPPING",[yh]:"NEUTRAL_TONE_MAPPING",[_h]:"CUSTOM_TONE_MAPPING"};function Kx(n,t,e,i,s,r){let a=new Tn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ne;u.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ae([0,2,0,0,2,0],2));let f=new jo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Te(u,f),d=new Sa(-1,1,1,-1,0,1),_=null,S=null,g=!1,x,p=null,b=[],y=!1,w=performance.now();this.setSize=function(v,m){a.setSize(v,m),o!==null&&o.setSize(v,m),l!==null&&l.setSize(v,m);for(let M=0;M<b.length;M++){let T=b[M];T.setSize&&T.setSize(v,m)}},this.setEffects=function(v){b=v,y=b.length>0&&b[0].isRenderPass===!0;let m=a.width,M=a.height;b.length>0&&o===null&&(o=new Tn(m,M,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new Tn(m,M,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&b.some(C=>C.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new Ei(m,M),r===!0&&(c.format=li,c.type=vs)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let C=0;C<b.length;C++){let I=b[C];I.setSize&&I.setSize(m,M),T&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(v,m){if(g||v.toneMapping===oi&&b.length===0)return!1;if(p=m,m!==null){let M=m.width,T=m.height;(a.width!==M||a.height!==T)&&this.setSize(M,T)}return y===!1&&v.setRenderTarget(a),x=v.toneMapping,v.toneMapping=oi,!0},this.hasRenderPass=function(){return y},this.end=function(v){v.toneMapping=x,g=!0;let m=performance.now(),M=(m-w)/1e3;w=m;let T=a,C=o;for(let I=0;I<b.length;I++){let L=b[I];L.enabled!==!1&&(L.render(v,C,T,M),L.needsSwap!==!1&&(T=C,C=C===o?l:o))}if(_!==v.outputColorSpace||S!==v.toneMapping){_=v.outputColorSpace,S=v.toneMapping,f.defines={},pe.getTransfer(_)===ve&&(f.defines.SRGB_TRANSFER="");let I=Jx[S];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=T.texture,v.setRenderTarget(p),v.render(h,d),p=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var zf=new gn,Hf=new Ei(1,1),Gf=new da(1),Vf=new ea,Wf=new Zo,Xf=new ua,vf=[],yf=[],Mf=new Float32Array(16),Sf=new Float32Array(9),bf=new Float32Array(4);function br(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=vf[s];if(r===void 0&&(r=new Float32Array(s),vf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Xe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ac(n,t){let e=yf[t];e===void 0&&(e=new Int32Array(t),yf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Qx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function jx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2fv(this.addr,t),qe(e,t)}}function t_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;n.uniform3fv(this.addr,t),qe(e,t)}}function e_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4fv(this.addr,t),qe(e,t)}}function n_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;bf.set(i),n.uniformMatrix2fv(this.addr,!1,bf),qe(e,i)}}function i_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;Sf.set(i),n.uniformMatrix3fv(this.addr,!1,Sf),qe(e,i)}}function s_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;Mf.set(i),n.uniformMatrix4fv(this.addr,!1,Mf),qe(e,i)}}function r_(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function a_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2iv(this.addr,t),qe(e,t)}}function o_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;n.uniform3iv(this.addr,t),qe(e,t)}}function l_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4iv(this.addr,t),qe(e,t)}}function c_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function h_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2uiv(this.addr,t),qe(e,t)}}function u_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;n.uniform3uiv(this.addr,t),qe(e,t)}}function d_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4uiv(this.addr,t),qe(e,t)}}function oc(n){return n.version===0&&(n.compareFunction=Ph,n.needsUpdate=!0),n}function f_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=oc(Hf):r=zf,e.setTexture2D(t||r,s)}function p_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Wf,s)}function m_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=oc(Gf):r=Xf,e.setTextureCube(t||r,s)}function g_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Vf,s)}function x_(n){switch(n){case 5126:return Qx;case 35664:return jx;case 35665:return t_;case 35666:return e_;case 35674:return n_;case 35675:return i_;case 35676:return s_;case 5124:case 35670:return r_;case 35667:case 35671:return a_;case 35668:case 35672:return o_;case 35669:case 35673:return l_;case 5125:return c_;case 36294:return h_;case 36295:return u_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return f_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return g_}}function __(n,t){n.uniform1fv(this.addr,t)}function v_(n,t){let e=br(t,this.size,2);n.uniform2fv(this.addr,e)}function y_(n,t){let e=br(t,this.size,3);n.uniform3fv(this.addr,e)}function M_(n,t){let e=br(t,this.size,4);n.uniform4fv(this.addr,e)}function S_(n,t){let e=br(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function b_(n,t){let e=br(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function w_(n,t){let e=br(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function E_(n,t){n.uniform1iv(this.addr,t)}function T_(n,t){n.uniform2iv(this.addr,t)}function A_(n,t){n.uniform3iv(this.addr,t)}function R_(n,t){n.uniform4iv(this.addr,t)}function C_(n,t){n.uniform1uiv(this.addr,t)}function I_(n,t){n.uniform2uiv(this.addr,t)}function P_(n,t){n.uniform3uiv(this.addr,t)}function L_(n,t){n.uniform4uiv(this.addr,t)}function D_(n,t,e){let i=this.cache,s=t.length,r=ac(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=oc(Hf):a=zf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function N_(n,t,e){let i=this.cache,s=t.length,r=ac(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Wf,r[a])}function U_(n,t,e){let i=this.cache,s=t.length,r=ac(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=oc(Gf):a=Xf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function F_(n,t,e){let i=this.cache,s=t.length,r=ac(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Vf,r[a])}function O_(n){switch(n){case 5126:return __;case 35664:return v_;case 35665:return y_;case 35666:return M_;case 35674:return S_;case 35675:return b_;case 35676:return w_;case 5124:case 35670:return E_;case 35667:case 35671:return T_;case 35668:case 35672:return A_;case 35669:case 35673:return R_;case 5125:return C_;case 36294:return I_;case 36295:return P_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return F_}}var qh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=x_(e.type)}},Yh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=O_(e.type)}},$h=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Vh=/(\w+)(\])?(\[|\.)?/g;function wf(n,t){n.seq.push(t),n.map[t.id]=t}function B_(n,t,e){let i=n.name,s=i.length;for(Vh.lastIndex=0;;){let r=Vh.exec(i),a=Vh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){wf(e,c===void 0?new qh(o,n,t):new Yh(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new $h(o),wf(e,f)),e=f}}}var yr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);B_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Ef(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var k_=37297,z_=0;function H_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Tf=new ee;function G_(n){pe._getMatrix(Tf,pe.workingColorSpace,n);let t=`mat3( ${Tf.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(n)){case Qr:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Af(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+H_(n.getShaderSource(t),o)}else return r}function V_(n,t){let e=G_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var W_={[mh]:"Linear",[gh]:"Reinhard",[xh]:"Cineon",[Ta]:"ACESFilmic",[vh]:"AgX",[yh]:"Neutral",[_h]:"Custom"};function X_(n,t){let e=W_[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var nc=new k;function q_(){pe.getLuminanceCoefficients(nc);let n=nc.x.toFixed(4),t=nc.y.toFixed(4),e=nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function $_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Z_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Oa(n){return n!==""}function Rf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Cf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var J_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zh(n){return n.replace(J_,K_)}function K_(n,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zh(e)}var Q_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function If(n){return n.replace(Q_,j_)}function j_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var tv={[ms]:"SHADOWMAP_TYPE_PCF",[gr]:"SHADOWMAP_TYPE_VSM"};function ev(n){return tv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var nv={[Xi]:"ENVMAP_MODE_REFRACTION"};function iv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":nv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sv={[Ea]:"ENVMAP_BLENDING_MULTIPLY",[qd]:"ENVMAP_BLENDING_MIX",[Yd]:"ENVMAP_BLENDING_ADD"};function rv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":sv[n.combine]||"ENVMAP_BLENDING_NONE"}function av(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ev(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=iv(e),f=rv(e),h=Y_(e),d=$_(r),_=s.createProgram(),S,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Oa).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Oa).join(`
`),g.length>0&&(g+=`
`)):(S=[Pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),g=[Pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==oi?"#define TONE_MAPPING":"",e.toneMapping!==oi?oe.tonemapping_pars_fragment:"",e.toneMapping!==oi?X_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,V_("linearToOutputTexel",e.outputColorSpace),q_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oa).join(`
`)),a=Zh(a),a=Rf(a,e),a=Cf(a,e),o=Zh(o),o=Rf(o,e),o=Cf(o,e),a=If(a),o=If(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,S=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",e.glslVersion===Dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let p=x+S+a,b=x+g+o,y=Ef(s,s.VERTEX_SHADER,p),w=Ef(s,s.FRAGMENT_SHADER,b);s.attachShader(_,y),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function v(C){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(_)||"",L=s.getShaderInfoLog(y)||"",N=s.getShaderInfoLog(w)||"",B=I.trim(),$=L.trim(),et=N.trim(),J=!0,ut=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,y,w);else{let nt=Af(s,y,"vertex"),ot=Af(s,w,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+nt+`
`+ot)}else B!==""?jt("WebGLProgram: Program Info Log:",B):($===""||et==="")&&(ut=!1);ut&&(C.diagnostics={runnable:J,programLog:B,vertexShader:{log:$,prefix:S},fragmentShader:{log:et,prefix:g}})}s.deleteShader(y),s.deleteShader(w),m=new yr(s,_),M=Z_(s,_)}let m;this.getUniforms=function(){return m===void 0&&v(this),m};let M;this.getAttributes=function(){return M===void 0&&v(this),M};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(_,k_)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=z_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=w,this}var ov=0,Jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Kh(t),e.set(t,i)),i}},Kh=class{constructor(t){this.id=ov++,this.code=t,this.usedTimes=0}};function lv(n){return n===qi||n===Da||n===Na}function cv(n,t,e,i,s,r){let a=new na,o=new Jh,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(m){return l.add(m),m===0?"uv":`uv${m}`}function _(m,M,T,C,I,L){let N=C.fog,B=I.geometry,$=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?C.environment:null,et=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,J=t.get(m.envMap||$,et),ut=h[m.type],nt=i.precision;m.precision!==null&&(nt=i.getMaxPrecision(m.precision),nt!==m.precision&&jt("WebGLProgram.getParameters:",m.precision,"not supported, using",nt,"instead."));let ot=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,vt=ot!==void 0?ot.length:0,Lt=0;B.morphAttributes.position!==void 0&&(Lt=1),B.morphAttributes.normal!==void 0&&(Lt=2),B.morphAttributes.color!==void 0&&(Lt=3);let Qt,ct,V,Y;if(ut){let It=hi[ut];Qt=It.vertexShader,ct=It.fragmentShader}else{Qt=m.vertexShader,ct=m.fragmentShader;let It=o.getVertexShaderStage(m),se=o.getFragmentShaderStage(m);o.update(m,It,se),V=It.id,Y=se.id}let W=n.getRenderTarget(),H=n.state.buffers.depth.getReversed(),tt=I.isInstancedMesh===!0,_t=I.isBatchedMesh===!0,mt=!!m.map,bt=!!m.matcap,Xt=!!J,Bt=Xt&&J.isPMREMTexture===!0,Ut=!!m.aoMap,ce=!!m.lightMap,me=!!m.bumpMap&&m.wireframe===!1,Me=!!m.normalMap,be=!!m.displacementMap,De=!!m.emissiveMap,_e=!!m.metalnessMap,Ue=!!m.roughnessMap,je=m.anisotropy>0,z=m.clearcoat>0,rn=m.diffuseRoughness>0,Ae=m.dispersion>0,we=m.retroreflectivity>0,wt=m.iridescence>0,ke=m.sheen>0,Yt=m.transmission>0,te=je&&!!m.anisotropyMap,P=z&&!!m.clearcoatMap,A=z&&!!m.clearcoatNormalMap,K=z&&!!m.clearcoatRoughnessMap,ft=rn&&!!m.diffuseRoughnessMap,dt=wt&&!!m.iridescenceMap,Mt=wt&&!!m.iridescenceThicknessMap,St=ke&&!!m.sheenColorMap,at=ke&&!!m.sheenRoughnessMap,lt=!!m.specularMap,Et=!!m.specularColorMap,Nt=!!m.specularIntensityMap,U=Yt&&!!m.transmissionMap,rt=Yt&&!!m.thicknessMap,pt=!!m.gradientMap,yt=!!m.alphaMap,Rt=m.alphaTest>0,Ct=!!m.alphaHash,$t=!!m.extensions,xt=oi;m.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(xt=n.toneMapping);let ne=Bt?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,Ot={shaderID:ut,shaderType:m.type,shaderName:m.name,vertexShader:Qt,fragmentShader:ct,defines:m.defines,customVertexShaderID:V,customFragmentShaderID:Y,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:nt,batching:_t,batchingColor:_t&&I._colorsTexture!==null,instancing:tt,instancingColor:tt&&I.instanceColor!==null,instancingMorph:tt&&I.morphTexture!==null,outputColorSpace:W===null?n.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:mt,matcap:bt,envMap:Xt,envMapMode:Xt&&J.mapping,envMapPMREM:Bt,envMapMaxLod:Bt?ne.length-1:null,envMapSize:Bt?ne[0].width:null,aoMap:Ut,lightMap:ce,bumpMap:me,normalMap:Me,displacementMap:be,emissiveMap:De,normalMapObjectSpace:Me&&m.normalMapType===Jd,normalMapTangentSpace:Me&&m.normalMapType===vr,packedNormalMap:Me&&m.normalMapType===vr&&lv(m.normalMap.format),metalnessMap:_e,roughnessMap:Ue,anisotropy:je,anisotropyMap:te,clearcoat:z,clearcoatMap:P,clearcoatNormalMap:A,clearcoatRoughnessMap:K,diffuseRoughness:rn,diffuseRoughnessMap:ft,dispersion:Ae,retroreflection:we,iridescence:wt,iridescenceMap:dt,iridescenceThicknessMap:Mt,sheen:ke,sheenColorMap:St,sheenRoughnessMap:at,specularMap:lt,specularColorMap:Et,specularIntensityMap:Nt,transmission:Yt,transmissionMap:U,thicknessMap:rt,gradientMap:pt,opaque:m.transparent===!1&&m.blending===xr&&m.alphaToCoverage===!1,alphaMap:yt,alphaTest:Rt,alphaHash:Ct,combine:m.combine,mapUv:mt&&d(m.map.channel),aoMapUv:Ut&&d(m.aoMap.channel),lightMapUv:ce&&d(m.lightMap.channel),bumpMapUv:me&&d(m.bumpMap.channel),normalMapUv:Me&&d(m.normalMap.channel),displacementMapUv:be&&d(m.displacementMap.channel),emissiveMapUv:De&&d(m.emissiveMap.channel),metalnessMapUv:_e&&d(m.metalnessMap.channel),roughnessMapUv:Ue&&d(m.roughnessMap.channel),anisotropyMapUv:te&&d(m.anisotropyMap.channel),clearcoatMapUv:P&&d(m.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&d(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&d(m.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&d(m.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&d(m.iridescenceThicknessMap.channel),sheenColorMapUv:St&&d(m.sheenColorMap.channel),sheenRoughnessMapUv:at&&d(m.sheenRoughnessMap.channel),specularMapUv:lt&&d(m.specularMap.channel),specularColorMapUv:Et&&d(m.specularColorMap.channel),specularIntensityMapUv:Nt&&d(m.specularIntensityMap.channel),transmissionMapUv:U&&d(m.transmissionMap.channel),thicknessMapUv:rt&&d(m.thicknessMap.channel),alphaMapUv:yt&&d(m.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Me||je),vertexNormals:!!B.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!B.attributes.uv&&(mt||yt),fog:!!N,useFog:m.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||B.attributes.normal===void 0&&Me===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:H,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Lt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:xt,decodeVideoTexture:mt&&m.map.isVideoTexture===!0&&pe.getTransfer(m.map.colorSpace)===ve,decodeVideoTextureEmissive:De&&m.emissiveMap.isVideoTexture===!0&&pe.getTransfer(m.emissiveMap.colorSpace)===ve,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===sn,flipSided:m.side===nn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:$t&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&m.extensions.multiDraw===!0||_t)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function S(m){let M=[];if(m.shaderID?M.push(m.shaderID):(M.push(m.customVertexShaderID),M.push(m.customFragmentShaderID)),m.defines!==void 0)for(let T in m.defines)M.push(T),M.push(m.defines[T]);return m.isRawShaderMaterial===!1&&(g(M,m),x(M,m)),M.push(m.customProgramCacheKey),M.join()}function g(m,M){m.push(M.precision),m.push(M.outputColorSpace),m.push(M.envMapMode),m.push(M.envMapPMREM),m.push(M.envMapMaxLod),m.push(M.envMapSize),m.push(M.mapUv),m.push(M.alphaMapUv),m.push(M.lightMapUv),m.push(M.aoMapUv),m.push(M.bumpMapUv),m.push(M.normalMapUv),m.push(M.displacementMapUv),m.push(M.emissiveMapUv),m.push(M.metalnessMapUv),m.push(M.roughnessMapUv),m.push(M.anisotropyMapUv),m.push(M.clearcoatMapUv),m.push(M.clearcoatNormalMapUv),m.push(M.clearcoatRoughnessMapUv),m.push(M.diffuseRoughnessMapUv),m.push(M.iridescenceMapUv),m.push(M.iridescenceThicknessMapUv),m.push(M.sheenColorMapUv),m.push(M.sheenRoughnessMapUv),m.push(M.specularMapUv),m.push(M.specularColorMapUv),m.push(M.specularIntensityMapUv),m.push(M.transmissionMapUv),m.push(M.thicknessMapUv),m.push(M.combine),m.push(M.fogExp2),m.push(M.sizeAttenuation),m.push(M.morphTargetsCount),m.push(M.numSunLights),m.push(M.numDirLights),m.push(M.numPointLights),m.push(M.numSpotLights),m.push(M.numSpotLightMaps),m.push(M.numHemiLights),m.push(M.numRectAreaLights),m.push(M.numSunLightShadows),m.push(M.numDirLightShadows),m.push(M.numPointLightShadows),m.push(M.numSpotLightShadows),m.push(M.numSpotLightShadowsWithMaps),m.push(M.numLightProbeGrids),m.push(M.shadowMapType),m.push(M.toneMapping),m.push(M.numClippingPlanes),m.push(M.numClipIntersection),m.push(M.depthPacking)}function x(m,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function p(m){let M=h[m.type],T;if(M){let C=hi[M];T=df.clone(C.uniforms)}else T=m.uniforms;return T}function b(m,M){let T=u.get(M);return T!==void 0?++T.usedTimes:(T=new av(n,M,m,s),c.push(T),u.set(M,T)),T}function y(m){if(--m.usedTimes===0){let M=c.indexOf(m);c[M]=c[c.length-1],c.pop(),u.delete(m.cacheKey),m.destroy()}}function w(m){o.remove(m)}function v(){o.dispose()}return{getParameters:_,getProgramCacheKey:S,getUniforms:p,acquireProgram:b,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:v}}function hv(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function uv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Lf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Df(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,_,S,g,x){let p=n[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:_,materialVariant:a(h),groupOrder:S,renderOrder:h.renderOrder,z:g,group:x},n[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=_,p.materialVariant=a(h),p.groupOrder=S,p.renderOrder=h.renderOrder,p.z=g,p.group=x),t++,p}function l(h,d,_,S,g,x,p){p.reversedDepth===!0&&(g=-g);let b=o(h,d,_,S,g,x);_.transmission>0?i.push(b):_.transparent===!0?s.push(b):e.push(b)}function c(h,d,_,S,g,x){let p=o(h,d,_,S,g,x);_.transmission>0?i.unshift(p):_.transparent===!0?s.unshift(p):e.unshift(p)}function u(h,d){e.length>1&&e.sort(h||uv),i.length>1&&i.sort(d||Lf),s.length>1&&s.sort(d||Lf)}function f(){for(let h=t,d=n.length;h<d;h++){let _=n[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function dv(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Df,n.set(i,[a])):s>=r.length?(a=new Df,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function fv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Vt};break;case"SpotLight":e={position:new k,direction:new k,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function pv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var mv=0;function gv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function xv(n){let t=new fv,e=pv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new re,a=new re;function o(c){let u=0,f=0,h=0,d=0,_=0,S=0,g=0,x=0,p=0,b=0,y=0,w=0,v=0,m=0,M=0,T=0;c.sort(gv);for(let I=0,L=c.length;I<L;I++){let N=c[I],B=N.color,$=N.intensity,et=N.distance,J=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===qi?J=N.shadow.map.texture:J=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=B.r*$,f+=B.g*$,h+=B.b*$;else if(N.isSunLight){let ut=t.get(N);if(ut.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let nt=N.shadow,ot=e.get(N);ot.shadowIntensity=nt.intensity,ot.shadowBias=nt.bias,ot.shadowNormalBias=nt.normalBias,ot.shadowRadius=nt.radius,ot.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),i.sunShadow[_]=ot,i.sunShadowMap[_]=J;let vt=nt.getViewportCount();for(let Lt=0;Lt<vt;Lt++)i.sunShadowMatrix[S+Lt]=nt.getMatrix(Lt),i.sunShadowCascade[S+Lt]=nt._cascadeData[Lt];S+=vt,_++}i.sun[d]=ut,d++}else if(N.isDirectionalLight){let ut=t.get(N);if(ut.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let nt=N.shadow,ot=e.get(N);ot.shadowIntensity=nt.intensity,ot.shadowBias=nt.bias,ot.shadowNormalBias=nt.normalBias,ot.shadowRadius=nt.radius,ot.shadowMapSize=nt.mapSize,i.directionalShadow[g]=ot,i.directionalShadowMap[g]=J,i.directionalShadowMatrix[g]=N.shadow.matrix,w++}i.directional[g]=ut,g++}else if(N.isSpotLight){let ut=t.get(N);ut.position.setFromMatrixPosition(N.matrixWorld),ut.color.copy(B).multiplyScalar($),ut.distance=et,ut.coneCos=Math.cos(N.angle),ut.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),ut.decay=N.decay,i.spot[p]=ut;let nt=N.shadow;if(N.map&&(i.spotLightMap[M]=N.map,M++,nt.updateMatrices(N),N.castShadow&&T++),i.spotLightMatrix[p]=nt.matrix,N.castShadow){let ot=e.get(N);ot.shadowIntensity=nt.intensity,ot.shadowBias=nt.bias,ot.shadowNormalBias=nt.normalBias,ot.shadowRadius=nt.radius,ot.shadowMapSize=nt.mapSize,i.spotShadow[p]=ot,i.spotShadowMap[p]=J,m++}p++}else if(N.isRectAreaLight){let ut=t.get(N);ut.color.copy(B).multiplyScalar($),ut.halfWidth.set(N.width*.5,0,0),ut.halfHeight.set(0,N.height*.5,0),i.rectArea[b]=ut,b++}else if(N.isPointLight){let ut=t.get(N);if(ut.color.copy(N.color).multiplyScalar(N.intensity),ut.distance=N.distance,ut.decay=N.decay,N.castShadow){let nt=N.shadow,ot=e.get(N);ot.shadowIntensity=nt.intensity,ot.shadowBias=nt.bias,ot.shadowNormalBias=nt.normalBias,ot.shadowRadius=nt.radius,ot.shadowMapSize=nt.mapSize,ot.shadowCameraNear=nt.camera.near,ot.shadowCameraFar=nt.camera.far,i.pointShadow[x]=ot,i.pointShadowMap[x]=J,i.pointShadowMatrix[x]=N.shadow.matrix,v++}i.point[x]=ut,x++}else if(N.isHemisphereLight){let ut=t.get(N);ut.skyColor.copy(N.color).multiplyScalar($),ut.groundColor.copy(N.groundColor).multiplyScalar($),i.hemi[y]=ut,y++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Dt.LTC_FLOAT_1,i.rectAreaLTC2=Dt.LTC_FLOAT_2):(i.rectAreaLTC1=Dt.LTC_HALF_1,i.rectAreaLTC2=Dt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let C=i.hash;(C.sunLength!==d||C.directionalLength!==g||C.pointLength!==x||C.spotLength!==p||C.rectAreaLength!==b||C.hemiLength!==y||C.numSunShadows!==_||C.numDirectionalShadows!==w||C.numPointShadows!==v||C.numSpotShadows!==m||C.numSpotMaps!==M)&&(i.sun.length=d,i.directional.length=g,i.spot.length=p,i.rectArea.length=b,i.point.length=x,i.hemi.length=y,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+M-T,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=T,C.sunLength=d,C.directionalLength=g,C.pointLength=x,C.spotLength=p,C.rectAreaLength=b,C.hemiLength=y,C.numSunShadows=_,C.numDirectionalShadows=w,C.numPointShadows=v,C.numSpotShadows=m,C.numSpotMaps=M,i.version=mv++)}function l(c,u){let f=0,h=0,d=0,_=0,S=0,g=0,x=u.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let y=c[p];if(y.isSunLight){let w=i.sun[f];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(x),f++}else if(y.isDirectionalLight){let w=i.directional[h];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),h++}else if(y.isSpotLight){let w=i.spot[_];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),_++}else if(y.isRectAreaLight){let w=i.rectArea[S];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(x),a.identity(),r.copy(y.matrixWorld),r.premultiply(x),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),S++}else if(y.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(x),d++}else if(y.isHemisphereLight){let w=i.hemi[g];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:i}}function Nf(n){let t=new xv(n),e=[],i=[],s=[];function r(f){u.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function _v(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Nf(n),t.set(s,[o])):r>=a.length?(o=new Nf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var vv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yv=`uniform sampler2D shadow_pass;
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
}`,Mv=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Sv=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Uf=new re,Fa=new k,Wh=new k;function bv(n,t,e){let i=new zi,s=new zt,r=new zt,a=new Ce,o=new tl,l=new el,c={},u=e.maxTextureSize,f={[Wi]:nn,[nn]:Wi,[sn]:sn},h=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:vv,fragmentShader:yv}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let _=new Ne;_.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Te(_,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ms;let x=this.type;this.render=function(v,m,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;this.type===Ad&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ms);let T=n.getRenderTarget(),C=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),L=n.state;L.setBlending(gs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=x!==this.type;N&&m.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach($=>$.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,$=v.length;B<$;B++){let et=v[B],J=et.shadow;if(J===void 0){jt("WebGLShadowMap:",et,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let ut=J.getFrameExtents();s.multiply(ut),r.copy(J.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ut.x),s.x=r.x*ut.x,J.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ut.y),s.y=r.y*ut.y,J.mapSize.y=r.y));let nt=n.state.buffers.depth.getReversed();if(J.camera._reversedDepth=nt,J.map===null||N===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===gr){if(et.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new Tn(s.x,s.y,{format:qi,type:Wn,minFilter:mn,magFilter:mn,generateMipmaps:!1}),J.map.texture.name=et.name+".shadowMap",J.map.depthTexture=new Ei(s.x,s.y,Cn),J.map.depthTexture.name=et.name+".shadowMapDepth",J.map.depthTexture.format=si,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Oe,J.map.depthTexture.magFilter=Oe}else et.isPointLight?(J.map=new Ba(s.x),J.map.depthTexture=new da(s.x,Vn)):(J.map=new Tn(s.x,s.y),J.map.depthTexture=new Ei(s.x,s.y,Vn)),J.map.depthTexture.name=et.name+".shadowMap",J.map.depthTexture.format=si,this.type===ms?(J.map.depthTexture.compareFunction=nt?Ih:Ch,J.map.depthTexture.minFilter=mn,J.map.depthTexture.magFilter=mn):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Oe,J.map.depthTexture.magFilter=Oe);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let ot=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();et.isPointLight!==!0&&J.updateMatrices(et,M);let vt=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:M.layers;for(let Lt=0;Lt<ot;Lt++){let Qt=J.getCamera(Lt);if(et.isPointLight){let ct=J.camera,V=J.matrix,Y=et.distance||ct.far;Y!==ct.far&&(ct.far=Y,ct.updateProjectionMatrix()),Fa.setFromMatrixPosition(et.matrixWorld),ct.position.copy(Fa),Wh.copy(ct.position),Wh.add(Mv[Lt]),ct.up.copy(Sv[Lt]),ct.lookAt(Wh),ct.updateMatrixWorld(),V.makeTranslation(-Fa.x,-Fa.y,-Fa.z),Uf.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),J._frustum.setFromProjectionMatrix(Uf,ct.coordinateSystem,ct.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)n.setRenderTarget(J.map,Lt),n.clear();else{Lt===0&&(n.setRenderTarget(J.map),n.clear());let ct=J.getViewport(Lt);a.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),L.viewport(a)}i=J.getFrustum(Lt),y(m,M,Qt,et,vt,this.type)}J.isPointLightShadow!==!0&&this.type===gr&&p(J,M),J.needsUpdate=!1}x=this.type,g.needsUpdate=!1,n.setRenderTarget(T,C,I)};function p(v,m){let M=t.update(S);h.defines.VSM_SAMPLES!==v.blurSamples&&(h.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null?v.mapPass=new Tn(s.x,s.y,{format:qi,type:Wn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),h.uniforms.shadow_pass.value=v.map.depthTexture,h.uniforms.resolution.value.set(v.map.width,v.map.height),h.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(m,null,M,h,S,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(m,null,M,d,S,null)}function b(v,m,M,T){let C=null,I=M.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(I!==void 0)C=I;else if(C=M.isPointLight===!0?l:o,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let L=C.uuid,N=m.uuid,B=c[L];B===void 0&&(B={},c[L]=B);let $=B[N];$===void 0&&($=C.clone(),B[N]=$,m.addEventListener("dispose",w)),C=$}if(C.visible=m.visible,C.wireframe=m.wireframe,T===gr?C.side=m.shadowSide!==null?m.shadowSide:m.side:C.side=m.shadowSide!==null?m.shadowSide:f[m.side],C.alphaMap=m.alphaMap,C.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,C.map=m.map,C.clipShadows=m.clipShadows,C.clippingPlanes=m.clippingPlanes,C.clipIntersection=m.clipIntersection,C.displacementMap=m.displacementMap,C.displacementScale=m.displacementScale,C.displacementBias=m.displacementBias,C.wireframeLinewidth=m.wireframeLinewidth,C.linewidth=m.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let L=n.properties.get(C);L.light=M}return C}function y(v,m,M,T,C,I){if(v.visible===!1)return;if(v.layers.test(C)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&I===gr)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,v.matrixWorld);let B=t.update(v),$=v.material;if(Array.isArray($)){let et=B.groups;for(let J=0,ut=et.length;J<ut;J++){let nt=et[J],ot=$[nt.materialIndex];if(ot&&ot.visible){let vt=b(v,ot,T,I);v.onBeforeShadow(n,v,m,M,B,vt,nt),n.renderBufferDirect(M,null,B,vt,v,nt),v.onAfterShadow(n,v,m,M,B,vt,nt)}}}else if($.visible){let et=b(v,$,T,I);v.onBeforeShadow(n,v,m,M,B,et,null),n.renderBufferDirect(M,null,B,et,v,null),v.onAfterShadow(n,v,m,M,B,et,null)}}let N=v.children;for(let B=0,$=N.length;B<$;B++)y(N[B],m,M,T,C,I)}function w(v){v.target.removeEventListener("dispose",w);for(let M in c){let T=c[M],C=v.target.uuid;C in T&&(T[C].dispose(),delete T[C])}}}function wv(n,t){function e(){let U=!1,rt=new Ce,pt=null,yt=new Ce(0,0,0,0);return{setMask:function(Rt){pt!==Rt&&!U&&(n.colorMask(Rt,Rt,Rt,Rt),pt=Rt)},setLocked:function(Rt){U=Rt},setClear:function(Rt,Ct,$t,xt,ne){ne===!0&&(Rt*=xt,Ct*=xt,$t*=xt),rt.set(Rt,Ct,$t,xt),yt.equals(rt)===!1&&(n.clearColor(Rt,Ct,$t,xt),yt.copy(rt))},reset:function(){U=!1,pt=null,yt.set(-1,0,0,0)}}}function i(){let U=!1,rt=!1,pt=null,yt=null,Rt=null;return{setReversed:function(Ct){if(rt!==Ct){let $t=t.get("EXT_clip_control");Ct?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),rt=Ct;let xt=Rt;Rt=null,this.setClear(xt)}},getReversed:function(){return rt},setTest:function(Ct){Ct?H(n.DEPTH_TEST):tt(n.DEPTH_TEST)},setMask:function(Ct){pt!==Ct&&!U&&(n.depthMask(Ct),pt=Ct)},setFunc:function(Ct){if(rt&&(Ct=of[Ct]),yt!==Ct){switch(Ct){case Oo:n.depthFunc(n.NEVER);break;case Bo:n.depthFunc(n.ALWAYS);break;case ko:n.depthFunc(n.LESS);break;case sr:n.depthFunc(n.LEQUAL);break;case zo:n.depthFunc(n.EQUAL);break;case Ho:n.depthFunc(n.GEQUAL);break;case Go:n.depthFunc(n.GREATER);break;case Vo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}yt=Ct}},setLocked:function(Ct){U=Ct},setClear:function(Ct){Rt!==Ct&&(Rt=Ct,rt&&(Ct=1-Ct),n.clearDepth(Ct))},reset:function(){U=!1,pt=null,yt=null,Rt=null,rt=!1}}}function s(){let U=!1,rt=null,pt=null,yt=null,Rt=null,Ct=null,$t=null,xt=null,ne=null;return{setTest:function(Ot){U||(Ot?H(n.STENCIL_TEST):tt(n.STENCIL_TEST))},setMask:function(Ot){rt!==Ot&&!U&&(n.stencilMask(Ot),rt=Ot)},setFunc:function(Ot,It,se){(pt!==Ot||yt!==It||Rt!==se)&&(n.stencilFunc(Ot,It,se),pt=Ot,yt=It,Rt=se)},setOp:function(Ot,It,se){(Ct!==Ot||$t!==It||xt!==se)&&(n.stencilOp(Ot,It,se),Ct=Ot,$t=It,xt=se)},setLocked:function(Ot){U=Ot},setClear:function(Ot){ne!==Ot&&(n.clearStencil(Ot),ne=Ot)},reset:function(){U=!1,rt=null,pt=null,yt=null,Rt=null,Ct=null,$t=null,xt=null,ne=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,_=[],S=null,g=!1,x=null,p=null,b=null,y=null,w=null,v=null,m=null,M=new Vt(0,0,0),T=0,C=!1,I=null,L=null,N=null,B=null,$=null,et=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ut=0,nt=n.getParameter(n.VERSION);nt.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(nt)[1]),J=ut>=1):nt.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),J=ut>=2);let ot=null,vt={},Lt=n.getParameter(n.SCISSOR_BOX),Qt=n.getParameter(n.VIEWPORT),ct=new Ce().fromArray(Lt),V=new Ce().fromArray(Qt);function Y(U,rt,pt,yt){let Rt=new Uint8Array(4),Ct=n.createTexture();n.bindTexture(U,Ct),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $t=0;$t<pt;$t++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(rt,0,n.RGBA,1,1,yt,0,n.RGBA,n.UNSIGNED_BYTE,Rt):n.texImage2D(rt+$t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Rt);return Ct}let W={};W[n.TEXTURE_2D]=Y(n.TEXTURE_2D,n.TEXTURE_2D,1),W[n.TEXTURE_CUBE_MAP]=Y(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[n.TEXTURE_2D_ARRAY]=Y(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),W[n.TEXTURE_3D]=Y(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),H(n.DEPTH_TEST),a.setFunc(sr),Me(!1),be(hh),H(n.CULL_FACE),ce(gs);function H(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function tt(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function _t(U,rt){return U===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===rt&&h[n.READ_FRAMEBUFFER]===rt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,rt),h[n.DRAW_FRAMEBUFFER]=rt,h[n.READ_FRAMEBUFFER]=rt,!0):h[U]===rt?!1:(n.bindFramebuffer(U,rt),h[U]=rt,!0)}function mt(U){return U===n.FRAMEBUFFER&&(U=n.DRAW_FRAMEBUFFER),h[U]||null}function bt(U,rt){let pt=_,yt=!1;if(U){pt=d.get(rt),pt===void 0&&(pt=[],d.set(rt,pt));let Rt=U.textures;if(pt.length!==Rt.length||pt[0]!==n.COLOR_ATTACHMENT0){for(let Ct=0,$t=Rt.length;Ct<$t;Ct++)pt[Ct]=n.COLOR_ATTACHMENT0+Ct;pt.length=Rt.length,yt=!0}}else pt[0]!==n.BACK&&(pt[0]=n.BACK,yt=!0);yt&&n.drawBuffers(pt)}function Xt(U){return S!==U?(n.useProgram(U),S=U,!0):!1}let Bt={[xs]:n.FUNC_ADD,[Cd]:n.FUNC_SUBTRACT,[Id]:n.FUNC_REVERSE_SUBTRACT};Bt[Pd]=n.MIN,Bt[Ld]=n.MAX;let Ut={[Dd]:n.ZERO,[Nd]:n.ONE,[Ud]:n.SRC_COLOR,[fh]:n.SRC_ALPHA,[Hd]:n.SRC_ALPHA_SATURATE,[kd]:n.DST_COLOR,[Od]:n.DST_ALPHA,[Fd]:n.ONE_MINUS_SRC_COLOR,[ph]:n.ONE_MINUS_SRC_ALPHA,[zd]:n.ONE_MINUS_DST_COLOR,[Bd]:n.ONE_MINUS_DST_ALPHA,[Gd]:n.CONSTANT_COLOR,[Vd]:n.ONE_MINUS_CONSTANT_COLOR,[Wd]:n.CONSTANT_ALPHA,[Xd]:n.ONE_MINUS_CONSTANT_ALPHA};function ce(U,rt,pt,yt,Rt,Ct,$t,xt,ne,Ot){if(U===gs){g===!0&&(tt(n.BLEND),g=!1);return}if(g===!1&&(H(n.BLEND),g=!0),U!==Rd){if(U!==x||Ot!==C){if((p!==xs||w!==xs)&&(n.blendEquation(n.FUNC_ADD),p=xs,w=xs),Ot)switch(U){case xr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wa:n.blendFunc(n.ONE,n.ONE);break;case uh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case dh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Jt("WebGLState: Invalid blending: ",U);break}else switch(U){case xr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case uh:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dh:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",U);break}b=null,y=null,v=null,m=null,M.set(0,0,0),T=0,x=U,C=Ot}return}Rt=Rt||rt,Ct=Ct||pt,$t=$t||yt,(rt!==p||Rt!==w)&&(n.blendEquationSeparate(Bt[rt],Bt[Rt]),p=rt,w=Rt),(pt!==b||yt!==y||Ct!==v||$t!==m)&&(n.blendFuncSeparate(Ut[pt],Ut[yt],Ut[Ct],Ut[$t]),b=pt,y=yt,v=Ct,m=$t),(xt.equals(M)===!1||ne!==T)&&(n.blendColor(xt.r,xt.g,xt.b,ne),M.copy(xt),T=ne),x=U,C=!1}function me(U,rt){U.side===sn?tt(n.CULL_FACE):H(n.CULL_FACE);let pt=U.side===nn;rt&&(pt=!pt),Me(pt),U.blending===xr&&U.transparent===!1?ce(gs):ce(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let yt=U.stencilWrite;o.setTest(yt),yt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),_e(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?H(n.SAMPLE_ALPHA_TO_COVERAGE):tt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Me(U){I!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),I=U)}function be(U){U!==Ed?(H(n.CULL_FACE),U!==L&&(U===hh?n.cullFace(n.BACK):U===Td?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):tt(n.CULL_FACE),L=U}function De(U){U!==N&&(J&&n.lineWidth(U),N=U)}function _e(U,rt,pt){U?(H(n.POLYGON_OFFSET_FILL),(B!==rt||$!==pt)&&(B=rt,$=pt,a.getReversed()&&(rt=-rt,pt=-pt),n.polygonOffset(rt,pt))):tt(n.POLYGON_OFFSET_FILL)}function Ue(U){U?H(n.SCISSOR_TEST):tt(n.SCISSOR_TEST)}function je(U){U===void 0&&(U=n.TEXTURE0+et-1),ot!==U&&(n.activeTexture(U),ot=U)}function z(U,rt,pt){pt===void 0&&(ot===null?pt=n.TEXTURE0+et-1:pt=ot);let yt=vt[pt];yt===void 0&&(yt={type:void 0,texture:void 0},vt[pt]=yt),(yt.type!==U||yt.texture!==rt)&&(ot!==pt&&(n.activeTexture(pt),ot=pt),n.bindTexture(U,rt||W[U]),yt.type=U,yt.texture=rt)}function rn(){let U=vt[ot];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Ae(){try{n.compressedTexImage2D(...arguments)}catch(U){Jt("WebGLState:",U)}}function we(){try{n.compressedTexImage3D(...arguments)}catch(U){Jt("WebGLState:",U)}}function wt(){try{n.texSubImage2D(...arguments)}catch(U){Jt("WebGLState:",U)}}function ke(){try{n.texSubImage3D(...arguments)}catch(U){Jt("WebGLState:",U)}}function Yt(){try{n.compressedTexSubImage2D(...arguments)}catch(U){Jt("WebGLState:",U)}}function te(){try{n.compressedTexSubImage3D(...arguments)}catch(U){Jt("WebGLState:",U)}}function P(){try{n.texStorage2D(...arguments)}catch(U){Jt("WebGLState:",U)}}function A(){try{n.texStorage3D(...arguments)}catch(U){Jt("WebGLState:",U)}}function K(){try{n.texImage2D(...arguments)}catch(U){Jt("WebGLState:",U)}}function ft(){try{n.texImage3D(...arguments)}catch(U){Jt("WebGLState:",U)}}function dt(U){return f[U]!==void 0?f[U]:n.getParameter(U)}function Mt(U,rt){f[U]!==rt&&(n.pixelStorei(U,rt),f[U]=rt)}function St(U){ct.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),ct.copy(U))}function at(U){V.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),V.copy(U))}function lt(U,rt){let pt=c.get(rt);pt===void 0&&(pt=new WeakMap,c.set(rt,pt));let yt=pt.get(U);yt===void 0&&(yt=n.getUniformBlockIndex(rt,U.name),n.uniformBlockBinding(rt,yt,yt),pt.set(U,yt))}function Et(U,rt,pt){let Rt=c.get(rt).get(U);l[Rt]!==pt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Rt,pt),l[Rt]=pt)}function Nt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},ot=null,vt={},h={},l={},d=new WeakMap,_=[],S=null,g=!1,x=null,p=null,b=null,y=null,w=null,v=null,m=null,M=new Vt(0,0,0),T=0,C=!1,I=null,L=null,N=null,B=null,$=null,ct.set(0,0,n.canvas.width,n.canvas.height),V.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:H,disable:tt,bindFramebuffer:_t,getBoundFramebuffer:mt,drawBuffers:bt,useProgram:Xt,setBlending:ce,setMaterial:me,setFlipSided:Me,setCullFace:be,setLineWidth:De,setPolygonOffset:_e,setScissorTest:Ue,activeTexture:je,bindTexture:z,unbindTexture:rn,compressedTexImage2D:Ae,compressedTexImage3D:we,texImage2D:K,texImage3D:ft,pixelStorei:Mt,getParameter:dt,updateUBOMapping:lt,uniformBlockBinding:Et,texStorage2D:P,texStorage3D:A,texSubImage2D:wt,texSubImage3D:ke,compressedTexSubImage2D:Yt,compressedTexSubImage3D:te,scissor:St,viewport:at,reset:Nt}}function Ev(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,u=new WeakMap,f=new Set,h,d=new WeakMap,_=new Set,S=new FinalizationRegistry(P=>_.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,A){return g?new OffscreenCanvas(P,A):jr("canvas")}function p(P,A,K){let ft=1,dt=te(P);if((dt.width>K||dt.height>K)&&(ft=K/Math.max(dt.width,dt.height)),ft<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Mt=Math.floor(ft*dt.width),St=Math.floor(ft*dt.height);h===void 0&&(h=x(Mt,St));let at=A?x(Mt,St):h;return at.width=Mt,at.height=St,at.getContext("2d").drawImage(P,0,0,Mt,St),jt("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+Mt+"x"+St+")."),at}else return"data"in P&&jt("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),P;return P}function b(P){return P.type===Cn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function y(P){n.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(P,A,K,ft,dt,Mt=!1){if(P!==null){if(n[P]!==void 0)return n[P];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let St;ft&&(St=t.get("EXT_texture_norm16"),St||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=A;if(A===n.RED&&(K===n.FLOAT&&(at=n.R32F),K===n.HALF_FLOAT&&(at=n.R16F),K===n.UNSIGNED_BYTE&&(at=n.R8),K===n.UNSIGNED_SHORT&&St&&(at=St.R16_EXT),K===n.SHORT&&St&&(at=St.R16_SNORM_EXT)),A===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(at=n.R8UI),K===n.UNSIGNED_SHORT&&(at=n.R16UI),K===n.UNSIGNED_INT&&(at=n.R32UI),K===n.BYTE&&(at=n.R8I),K===n.SHORT&&(at=n.R16I),K===n.INT&&(at=n.R32I)),A===n.RG&&(K===n.FLOAT&&(at=n.RG32F),K===n.HALF_FLOAT&&(at=n.RG16F),K===n.UNSIGNED_BYTE&&(at=n.RG8),K===n.UNSIGNED_SHORT&&St&&(at=St.RG16_EXT),K===n.SHORT&&St&&(at=St.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(at=n.RG8UI),K===n.UNSIGNED_SHORT&&(at=n.RG16UI),K===n.UNSIGNED_INT&&(at=n.RG32UI),K===n.BYTE&&(at=n.RG8I),K===n.SHORT&&(at=n.RG16I),K===n.INT&&(at=n.RG32I)),A===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(at=n.RGB8UI),K===n.UNSIGNED_SHORT&&(at=n.RGB16UI),K===n.UNSIGNED_INT&&(at=n.RGB32UI),K===n.BYTE&&(at=n.RGB8I),K===n.SHORT&&(at=n.RGB16I),K===n.INT&&(at=n.RGB32I)),A===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(at=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(at=n.RGBA16UI),K===n.UNSIGNED_INT&&(at=n.RGBA32UI),K===n.BYTE&&(at=n.RGBA8I),K===n.SHORT&&(at=n.RGBA16I),K===n.INT&&(at=n.RGBA32I)),A===n.RGB&&(K===n.UNSIGNED_SHORT&&St&&(at=St.RGB16_EXT),K===n.SHORT&&St&&(at=St.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(at=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(at=n.R11F_G11F_B10F)),A===n.RGBA){let lt=Mt?Qr:pe.getTransfer(dt);K===n.FLOAT&&(at=n.RGBA32F),K===n.HALF_FLOAT&&(at=n.RGBA16F),K===n.UNSIGNED_BYTE&&(at=lt===ve?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&St&&(at=St.RGBA16_EXT),K===n.SHORT&&St&&(at=St.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(at=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(at=n.RGB5_A1)}return(at===n.R16F||at===n.R32F||at===n.RG16F||at===n.RG32F||at===n.RGBA16F||at===n.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function m(P,A){let K;return P?A===null||A===Vn||A===vs?K=n.DEPTH24_STENCIL8:A===Cn?K=n.DEPTH32F_STENCIL8:A===_r&&(K=n.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Vn||A===vs?K=n.DEPTH_COMPONENT24:A===Cn?K=n.DEPTH_COMPONENT32F:A===_r&&(K=n.DEPTH_COMPONENT16),K}function M(P,A){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==Oe&&P.minFilter!==mn?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function T(P){let A=new WeakRef(P);i.get(P).__ref=A,_.add(A),S.register(P,A,A)}function C(P){let A=i.get(P).__ref;A!==void 0&&(_.delete(A),S.unregister(A))}function I(P){N(P.target)}function L(P){B(P.target)}function N(P){P.removeEventListener("dispose",I),C(P),et(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&f.delete(P)}function B(P){P.removeEventListener("dispose",L),C(P),ut(P)}function $(){for(let P of _){let A=P.deref();A!==void 0&&(A.isRenderTarget===!0?B(A):N(A))}_.clear(),f.clear()}function et(P){let A=i.get(P);if(A.__webglInit===void 0)return;let K=P.source,ft=d.get(K);if(ft){let dt=ft[A.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&J(P),Object.keys(ft).length===0&&d.delete(K)}i.remove(P)}function J(P){let A=i.get(P);n.deleteTexture(A.__webglTexture);let K=P.source,ft=d.get(K);delete ft[A.__cacheKey],a.memory.textures--}function ut(P){let A=i.get(P);A.__depthDisposeCallback&&A.__depthDisposeCallback();let K=P.depthTexture;if(K&&K.renderTarget===P&&N(K),P.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(A.__webglFramebuffer[dt]))for(let Mt=0;Mt<A.__webglFramebuffer[dt].length;Mt++)n.deleteFramebuffer(A.__webglFramebuffer[dt][Mt]);else n.deleteFramebuffer(A.__webglFramebuffer[dt]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[dt])}else{if(Array.isArray(A.__webglFramebuffer))for(let dt=0;dt<A.__webglFramebuffer.length;dt++)n.deleteFramebuffer(A.__webglFramebuffer[dt]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let dt=0;dt<A.__webglColorRenderbuffer.length;dt++)A.__webglColorRenderbuffer[dt]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[dt]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ft=P.textures;for(let dt=0,Mt=ft.length;dt<Mt;dt++){let St=i.get(ft[dt]);St.__webglTexture&&(n.deleteTexture(St.__webglTexture),a.memory.textures--),i.remove(ft[dt])}i.remove(P)}let nt=0;function ot(){nt=0}function vt(){return nt}function Lt(P){nt=P}function Qt(){let P=nt;return P>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),nt+=1,P}function ct(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.mipmapsAutoUpdate),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function V(P,A){let K=i.get(P);if(P.isVideoTexture&&ke(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&K.__version!==P.version){let ft=P.image;if(ft===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(K,P,A);return}}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+A)}function Y(P,A){let K=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){ce(K,P,A);return}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+A)}function W(P,A){let K=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){ce(K,P,A);return}e.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+A)}function H(P,A){let K=i.get(P);if(P.version>0&&K.__version!==P.version){me(K,P,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+A)}let tt={[rr]:n.REPEAT,[ei]:n.CLAMP_TO_EDGE,[Wo]:n.MIRRORED_REPEAT},_t={[Oe]:n.NEAREST,[ml]:n.NEAREST_MIPMAP_NEAREST,[Sh]:n.NEAREST_MIPMAP_LINEAR,[mn]:n.LINEAR,[$d]:n.LINEAR_MIPMAP_NEAREST,[_s]:n.LINEAR_MIPMAP_LINEAR},mt={[Qd]:n.NEVER,[Ph]:n.ALWAYS,[jd]:n.LESS,[Ch]:n.LEQUAL,[tf]:n.EQUAL,[Ih]:n.GEQUAL,[ef]:n.GREATER,[nf]:n.NOTEQUAL};function bt(P,A){let K=A.magFilter,ft=A.minFilter;if(A.type===Cn&&A.format!==si&&A.format!==li&&t.has("OES_texture_float_linear")===!1&&((K!==Oe||ft!==Oe&&ft!==ml)&&ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=Oe,ft=ft!==Oe&&ft!==mn&&A.mipmaps.length>0?ml:Oe),n.texParameteri(P,n.TEXTURE_WRAP_S,tt[A.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,tt[A.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,tt[A.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,_t[K]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,_t[ft]),A.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,mt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Oe||A.minFilter!==Sh&&A.minFilter!==_s||A.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let dt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Xt(P,A){let K=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",I),T(A));let ft=A.source,dt=d.get(ft);dt===void 0&&(dt={},d.set(ft,dt));let Mt=ct(A);if(Mt!==P.__cacheKey){dt[Mt]===void 0&&(dt[Mt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,K=!0),dt[Mt].usedTimes++;let St=dt[P.__cacheKey];St!==void 0&&(dt[P.__cacheKey].usedTimes--,St.usedTimes===0&&J(A)),P.__cacheKey=Mt,P.__webglTexture=dt[Mt].texture}return K}function Bt(P,A,K){return Math.floor(Math.floor(P/K)/A)}function Ut(P,A,K,ft){let Mt=P.updateRanges;if(Mt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,K,ft,A.data);else{Mt.sort((Nt,U)=>Nt.start-U.start);let St=0;for(let Nt=1;Nt<Mt.length;Nt++){let U=Mt[St],rt=Mt[Nt],pt=U.start+U.count,yt=Bt(rt.start,A.width,4),Rt=Bt(U.start,A.width,4);rt.start<=pt+1&&yt===Rt&&Bt(rt.start+rt.count-1,A.width,4)===yt?U.count=Math.max(U.count,rt.start+rt.count-U.start):(++St,Mt[St]=rt)}Mt.length=St+1;let at=e.getParameter(n.UNPACK_ROW_LENGTH),lt=e.getParameter(n.UNPACK_SKIP_PIXELS),Et=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let Nt=0,U=Mt.length;Nt<U;Nt++){let rt=Mt[Nt],pt=Math.floor(rt.start/4),yt=Math.ceil(rt.count/4),Rt=pt%A.width,Ct=Math.floor(pt/A.width),$t=yt,xt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(n.TEXTURE_2D,0,Rt,Ct,$t,xt,K,ft,A.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,at),e.pixelStorei(n.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Et)}}function ce(P,A,K){let ft=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ft=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ft=n.TEXTURE_3D);let dt=Xt(P,A),Mt=A.source;e.bindTexture(ft,P.__webglTexture,n.TEXTURE0+K);let St=i.get(Mt);if(Mt.version!==St.__version||dt===!0){if(e.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let xt=pe.getPrimaries(pe.workingColorSpace),ne=A.colorSpace===Ri?null:pe.getPrimaries(A.colorSpace),Ot=A.colorSpace===Ri||xt===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let lt=p(A.image,!1,s.maxTextureSize);lt=Yt(A,lt);let Et=r.convert(A.format,A.colorSpace),Nt=r.convert(A.type),U=v(A.internalFormat,Et,Nt,A.normalized,A.colorSpace,A.isVideoTexture);bt(ft,A);let rt,pt=A.mipmaps,yt=A.isVideoTexture!==!0,Rt=St.__version===void 0||dt===!0,Ct=Mt.dataReady,$t=M(A,lt);if(A.isDepthTexture)U=m(A.format===li,A.type),Rt&&(yt?e.texStorage2D(n.TEXTURE_2D,1,U,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,U,lt.width,lt.height,0,Et,Nt,null));else if(A.isDataTexture)if(pt.length>0){yt&&Rt&&e.texStorage2D(n.TEXTURE_2D,$t,U,pt[0].width,pt[0].height);for(let xt=0,ne=pt.length;xt<ne;xt++)rt=pt[xt],yt?Ct&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,rt.width,rt.height,Et,Nt,rt.data):e.texImage2D(n.TEXTURE_2D,xt,U,rt.width,rt.height,0,Et,Nt,rt.data);A.generateMipmaps=!1}else yt?(Rt&&e.texStorage2D(n.TEXTURE_2D,$t,U,lt.width,lt.height),Ct&&Ut(A,lt,Et,Nt)):e.texImage2D(n.TEXTURE_2D,0,U,lt.width,lt.height,0,Et,Nt,lt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){yt&&Rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,$t,U,pt[0].width,pt[0].height,lt.depth);for(let xt=0,ne=pt.length;xt<ne;xt++)if(rt=pt[xt],A.format!==Xn)if(Et!==null)if(yt){if(Ct)if(A.layerUpdates.size>0){let Ot=Oh(rt.width,rt.height,A.format,A.type);for(let It of A.layerUpdates){let se=rt.data.subarray(It*Ot/rt.data.BYTES_PER_ELEMENT,(It+1)*Ot/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,It,rt.width,rt.height,1,Et,se)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,rt.width,rt.height,lt.depth,Et,rt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xt,U,rt.width,rt.height,lt.depth,0,rt.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?Ct&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,rt.width,rt.height,lt.depth,Et,Nt,rt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,xt,U,rt.width,rt.height,lt.depth,0,Et,Nt,rt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{yt&&Rt&&e.texStorage2D(n.TEXTURE_2D,$t,U,pt[0].width,pt[0].height);for(let xt=0,ne=pt.length;xt<ne;xt++)rt=pt[xt],A.format!==Xn?Et!==null?yt?Ct&&e.compressedTexSubImage2D(n.TEXTURE_2D,xt,0,0,rt.width,rt.height,Et,rt.data):e.compressedTexImage2D(n.TEXTURE_2D,xt,U,rt.width,rt.height,0,rt.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?Ct&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,rt.width,rt.height,Et,Nt,rt.data):e.texImage2D(n.TEXTURE_2D,xt,U,rt.width,rt.height,0,Et,Nt,rt.data)}else if(A.isDataArrayTexture)if(yt){if(Rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,$t,U,lt.width,lt.height,lt.depth),Ct)if(A.layerUpdates.size>0){let xt=Oh(lt.width,lt.height,A.format,A.type);for(let ne of A.layerUpdates){let Ot=lt.data.subarray(ne*xt/lt.data.BYTES_PER_ELEMENT,(ne+1)*xt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,lt.width,lt.height,1,Et,Nt,Ot)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Et,Nt,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,U,lt.width,lt.height,lt.depth,0,Et,Nt,lt.data);else if(A.isData3DTexture)yt?(Rt&&e.texStorage3D(n.TEXTURE_3D,$t,U,lt.width,lt.height,lt.depth),Ct&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Et,Nt,lt.data)):e.texImage3D(n.TEXTURE_3D,0,U,lt.width,lt.height,lt.depth,0,Et,Nt,lt.data);else if(A.isFramebufferTexture){if(Rt)if(yt)e.texStorage2D(n.TEXTURE_2D,$t,U,lt.width,lt.height);else{let xt=lt.width,ne=lt.height;for(let Ot=0;Ot<$t;Ot++)e.texImage2D(n.TEXTURE_2D,Ot,U,xt,ne,0,Et,Nt,null),xt>>=1,ne>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let xt=n.canvas;if(xt.getAttribute("content")!=="drawable"&&xt.setAttribute("content","drawable"),lt.hasAttribute("drawable")||lt.setAttribute("drawable",""),lt.parentNode!==xt){xt.appendChild(lt),f.add(A),xt.onpaint=se=>{let Ee=se.changedElements;for(let _n of f)Ee.includes(_n.image)&&(_n.needsUpdate=!0)},xt.requestPaint();return}let ne;try{ne=xt.getElementImageDefaultSize(lt)}catch(se){if(se.name!=="InvalidStateError")throw se;xt.requestPaint();return}let Ot=Math.ceil(ne.width),It=Math.ceil(ne.height);if(Ot===0||It===0)return;(Rt||P.__width!==Ot||P.__height!==It)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ot,It,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=Ot,P.__height=It),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,lt,{width:Ot,height:It}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(pt.length>0){if(yt&&Rt){let xt=te(pt[0]);e.texStorage2D(n.TEXTURE_2D,$t,U,xt.width,xt.height)}for(let xt=0,ne=pt.length;xt<ne;xt++)rt=pt[xt],yt?Ct&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,Et,Nt,rt):e.texImage2D(n.TEXTURE_2D,xt,U,Et,Nt,rt);A.generateMipmaps=!1}else if(yt){if(Rt){let xt=te(lt);e.texStorage2D(n.TEXTURE_2D,$t,U,xt.width,xt.height)}Ct&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Et,Nt,lt)}else e.texImage2D(n.TEXTURE_2D,0,U,Et,Nt,lt);b(A)&&A.mipmapsAutoUpdate===!0&&y(ft),St.__version=Mt.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function me(P,A,K){if(A.image.length!==6)return;let ft=Xt(P,A),dt=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+K);let Mt=i.get(dt);if(dt.version!==Mt.__version||ft===!0){e.activeTexture(n.TEXTURE0+K);let St=pe.getPrimaries(pe.workingColorSpace),at=A.colorSpace===Ri?null:pe.getPrimaries(A.colorSpace),lt=A.colorSpace===Ri||St===at?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let Et=A.isCompressedTexture||A.image[0].isCompressedTexture,Nt=A.image[0]&&A.image[0].isDataTexture,U=[];for(let It=0;It<6;It++)!Et&&!Nt?U[It]=p(A.image[It],!0,s.maxCubemapSize):U[It]=Nt?A.image[It].image:A.image[It],U[It]=Yt(A,U[It]);let rt=U[0],pt=r.convert(A.format,A.colorSpace),yt=r.convert(A.type),Rt=v(A.internalFormat,pt,yt,A.normalized,A.colorSpace),Ct=A.isVideoTexture!==!0,$t=Mt.__version===void 0||ft===!0,xt=dt.dataReady,ne=M(A,rt);bt(n.TEXTURE_CUBE_MAP,A);let Ot;if(A.isDepthTexture){if(Rt=m(A.format===li,A.type),$t)if(Ct)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Rt,rt.width,rt.height);else for(let It=0;It<6;It++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Rt,rt.width,rt.height,0,pt,yt,null)}else if(Et){Ct&&$t&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ne,Rt,rt.width,rt.height);for(let It=0;It<6;It++){Ot=U[It].mipmaps;for(let se=0;se<Ot.length;se++){let Ee=Ot[se];A.format!==Xn?pt!==null?Ct?xt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,se,0,0,Ee.width,Ee.height,pt,Ee.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,se,Rt,Ee.width,Ee.height,0,Ee.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,se,0,0,Ee.width,Ee.height,pt,yt,Ee.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,se,Rt,Ee.width,Ee.height,0,pt,yt,Ee.data)}}}else{if(Ot=A.mipmaps,Ct&&$t){Ot.length>0&&ne++;let It=te(U[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ne,Rt,It.width,It.height)}for(let It=0;It<6;It++)if(Nt){Ct?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,U[It].width,U[It].height,pt,yt,U[It].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Rt,U[It].width,U[It].height,0,pt,yt,U[It].data);for(let se=0;se<Ot.length;se++){let _n=Ot[se].image[It].image;Ct?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,se+1,0,0,_n.width,_n.height,pt,yt,_n.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,se+1,Rt,_n.width,_n.height,0,pt,yt,_n.data)}}else{Ct?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,pt,yt,U[It]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Rt,pt,yt,U[It]);for(let se=0;se<Ot.length;se++){let Ee=Ot[se];Ct?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,se+1,0,0,pt,yt,Ee.image[It]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,se+1,Rt,pt,yt,Ee.image[It])}}}b(A)&&A.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),Mt.__version=dt.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Me(P,A,K,ft,dt,Mt){let St=r.convert(K.format,K.colorSpace),at=r.convert(K.type),lt=v(K.internalFormat,St,at,K.normalized,K.colorSpace),Et=i.get(A),Nt=i.get(K);if(Nt.__renderTarget=A,!Et.__hasExternalTextures){let U=Math.max(1,A.width>>Mt),rt=Math.max(1,A.height>>Mt);dt===n.TEXTURE_3D||dt===n.TEXTURE_2D_ARRAY?e.texImage3D(dt,Mt,lt,U,rt,A.depth,0,St,at,null):e.texImage2D(dt,Mt,lt,U,rt,0,St,at,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),wt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ft,dt,Nt.__webglTexture,0,we(A)):(dt===n.TEXTURE_2D||dt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ft,dt,Nt.__webglTexture,Mt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function be(P,A,K){if(n.bindRenderbuffer(n.RENDERBUFFER,P),A.depthBuffer){let ft=A.depthTexture,dt=ft&&ft.isDepthTexture?ft.type:null,Mt=m(A.stencilBuffer,dt),St=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;wt(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we(A),Mt,A.width,A.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,we(A),Mt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Mt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,P)}else{let ft=A.textures;for(let dt=0;dt<ft.length;dt++){let Mt=ft[dt],St=r.convert(Mt.format,Mt.colorSpace),at=r.convert(Mt.type),lt=v(Mt.internalFormat,St,at,Mt.normalized,Mt.colorSpace);wt(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we(A),lt,A.width,A.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,we(A),lt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,lt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function De(P,A,K){let ft=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=i.get(A.depthTexture);dt.__renderTarget=A;let Mt=ft?A.depthTexture.image[0]:A.depthTexture.image;(!dt.__webglTexture||Mt.width!==A.width||Mt.height!==A.height)&&(Mt.width=A.width,Mt.height=A.height,A.depthTexture.needsUpdate=!0),ft?H(A.depthTexture,0):V(A.depthTexture,0);let St=dt.__webglTexture,at=we(A),lt=ft?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,Et=A.depthTexture.format===li?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===si)wt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Et,lt,St,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,Et,lt,St,0);else if(A.depthTexture.format===li)wt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Et,lt,St,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,Et,lt,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _e(P){let A=i.get(P),K=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let ft=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ft){let dt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ft.removeEventListener("dispose",dt)};ft.addEventListener("dispose",dt),A.__depthDisposeCallback=dt}A.__boundDepthTexture=ft}if(P.depthTexture&&!A.__autoAllocateDepthBuffer)if(K)for(let ft=0;ft<6;ft++)De(A.__webglFramebuffer[ft],P,ft);else P.texture.mipmaps.length>0?De(A.__webglFramebuffer[0],P,0):De(A.__webglFramebuffer,P,0);else if(K){A.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ft]),A.__webglDepthbuffer[ft]===void 0)A.__webglDepthbuffer[ft]=n.createRenderbuffer(),be(A.__webglDepthbuffer[ft],P,!1);else{let dt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=A.__webglDepthbuffer[ft];n.bindRenderbuffer(n.RENDERBUFFER,Mt),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,Mt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),be(A.__webglDepthbuffer,P,!1);else{let dt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Mt),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,Mt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ue(P,A,K){let ft=i.get(P);A!==void 0&&Me(ft.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&_e(P)}function je(P){let A=P.texture,K=i.get(P),ft=i.get(A);P.addEventListener("dispose",L),T(P);let dt=P.textures,Mt=P.isWebGLCubeRenderTarget===!0,St=dt.length>1;if(St||(ft.__webglTexture===void 0&&(ft.__webglTexture=n.createTexture()),ft.__version=A.version,a.memory.textures++),Mt){K.__webglFramebuffer=[];for(let at=0;at<6;at++)if(A.mipmaps.length>0){K.__webglFramebuffer[at]=[];for(let lt=0;lt<A.mipmaps.length;lt++)K.__webglFramebuffer[at][lt]=n.createFramebuffer()}else K.__webglFramebuffer[at]=n.createFramebuffer()}else{if(A.mipmaps.length>0){K.__webglFramebuffer=[];for(let at=0;at<A.mipmaps.length;at++)K.__webglFramebuffer[at]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(St)for(let at=0,lt=dt.length;at<lt;at++){let Et=i.get(dt[at]);Et.__webglTexture===void 0&&(Et.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&wt(P)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let at=0;at<dt.length;at++){let lt=dt[at];K.__webglColorRenderbuffer[at]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[at]);let Et=r.convert(lt.format,lt.colorSpace),Nt=r.convert(lt.type),U=v(lt.internalFormat,Et,Nt,lt.normalized,lt.colorSpace,P.isXRRenderTarget===!0),rt=we(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,U,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,K.__webglColorRenderbuffer[at])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),be(K.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(n.TEXTURE_CUBE_MAP,ft.__webglTexture),bt(n.TEXTURE_CUBE_MAP,A);for(let at=0;at<6;at++)if(A.mipmaps.length>0)for(let lt=0;lt<A.mipmaps.length;lt++)Me(K.__webglFramebuffer[at][lt],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,lt);else Me(K.__webglFramebuffer[at],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);b(A)?y(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(St){for(let at=0,lt=dt.length;at<lt;at++){let Et=dt[at],Nt=i.get(Et),U=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(U=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(U,Nt.__webglTexture),bt(U,Et),Me(K.__webglFramebuffer,P,Et,n.COLOR_ATTACHMENT0+at,U,0),b(Et)&&y(U)}e.unbindTexture()}else{let at=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(at=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(at,ft.__webglTexture),bt(at,A),A.mipmaps.length>0)for(let lt=0;lt<A.mipmaps.length;lt++)Me(K.__webglFramebuffer[lt],P,A,n.COLOR_ATTACHMENT0,at,lt);else Me(K.__webglFramebuffer,P,A,n.COLOR_ATTACHMENT0,at,0);b(A)?y(at):A.mipmaps.length>0&&n.texParameteri(at,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&_e(P)}function z(P){let A=P.textures;for(let K=0,ft=A.length;K<ft;K++){let dt=A[K];if(b(dt)&&dt.mipmapsAutoUpdate===!0){let Mt=w(P),St=i.get(dt).__webglTexture;e.bindTexture(Mt,St),y(Mt),e.unbindTexture()}}}let rn=[];function Ae(P){if(P.samples>0){if(wt(P)===!1){let A=P.textures,K=P.width,ft=P.height,dt=n.COLOR_BUFFER_BIT,Mt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=i.get(P),at=A.length>1;if(at)for(let Et=0;Et<A.length;Et++)e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Et=0;Et<A.length;Et++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(dt|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(dt|=n.STENCIL_BUFFER_BIT)),at){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,St.__webglColorRenderbuffer[Et]);let Nt=i.get(A[Et]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Nt,0)}n.blitFramebuffer(0,0,K,ft,0,0,K,ft,dt,n.NEAREST),l===!0&&(rn.length=0,rn.push(n.COLOR_ATTACHMENT0+Et),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&rn.push(Mt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,rn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),at)for(let Et=0;Et<A.length;Et++){e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,St.__webglColorRenderbuffer[Et]);let Nt=i.get(A[Et]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,Nt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let A=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function we(P){return Math.min(s.maxSamples,P.samples)}function wt(P){let A=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ke(P){let A=a.render.frame;u.get(P)!==A&&(u.set(P,A),P.update())}function Yt(P,A){let K=P.colorSpace,ft=P.format,dt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||K!==Kr&&K!==Ri&&(pe.getTransfer(K)===ve?(ft!==Xn||dt!==yn)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",K)),A}function te(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Qt,this.resetTextureUnits=ot,this.getTextureUnits=vt,this.setTextureUnits=Lt,this.setTexture2D=V,this.setTexture2DArray=Y,this.setTexture3D=W,this.setTextureCube=H,this.rebindTextures=Ue,this.setupRenderTarget=je,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=wt,this.dispose=$}function Tv(n,t){function e(i,s=Ri){let r,a=pe.getTransfer(s);if(i===yn)return n.UNSIGNED_BYTE;if(i===xl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_l)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Eh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Th)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===bh)return n.BYTE;if(i===wh)return n.SHORT;if(i===_r)return n.UNSIGNED_SHORT;if(i===gl)return n.INT;if(i===Vn)return n.UNSIGNED_INT;if(i===Cn)return n.FLOAT;if(i===Wn)return n.HALF_FLOAT;if(i===Ah)return n.ALPHA;if(i===Rh)return n.RGB;if(i===Xn)return n.RGBA;if(i===si)return n.DEPTH_COMPONENT;if(i===li)return n.DEPTH_STENCIL;if(i===vl)return n.RED;if(i===yl)return n.RED_INTEGER;if(i===qi)return n.RG;if(i===Ml)return n.RG_INTEGER;if(i===Sl)return n.RGBA_INTEGER;if(i===Ca||i===Ia||i===Pa||i===La)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bl||i===wl||i===El||i===Tl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===El)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Al||i===Rl||i===Cl||i===Il||i===Pl||i===Da||i===Ll)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Al||i===Rl)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Cl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Il)return r.COMPRESSED_R11_EAC;if(i===Pl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Da)return r.COMPRESSED_RG11_EAC;if(i===Ll)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Dl||i===Nl||i===Ul||i===Fl||i===Ol||i===Bl||i===kl||i===zl||i===Hl||i===Gl||i===Vl||i===Wl||i===Xl||i===ql)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Dl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Nl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ul)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ol)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ql)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yl||i===$l||i===Zl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Yl)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Jl||i===Kl||i===Na||i===Ql)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Jl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===vs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Av=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rv=`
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

}`,Qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new fa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new vn({vertexShader:Av,fragmentShader:Rv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new hn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jh=class extends ri{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,_=null,S=typeof XRWebGLBinding<"u",g=new Qh,x={},p=e.getContextAttributes(),b=null,y=null,w=[],v=[],m=new zt,M=null,T=null,C=new pn;C.viewport=new Ce;let I=new pn;I.viewport=new Ce;let L=[C,I],N=new fl,B=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let V=w[ct];return V===void 0&&(V=new cr,w[ct]=V),V.getTargetRaySpace()},this.getControllerGrip=function(ct){let V=w[ct];return V===void 0&&(V=new cr,w[ct]=V),V.getGripSpace()},this.getHand=function(ct){let V=w[ct];return V===void 0&&(V=new cr,w[ct]=V),V.getHandSpace()};function et(ct){let V=v.indexOf(ct.inputSource);if(V===-1)return;let Y=w[V];Y!==void 0&&(Y.update(ct.inputSource,ct.frame,c||a),Y.dispatchEvent({type:ct.type,data:ct.inputSource}))}function J(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",ut);for(let ct=0;ct<w.length;ct++){let V=v[ct];V!==null&&(v[ct]=null,w[ct].disconnect(V))}B=null,$=null,g.reset();for(let ct in x)delete x[ct];if(t.setRenderTarget(b),d=null,h=null,f=null,s=null,y=null,Qt.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(m.width,m.height,!1),T!==null){let ct=T.camera;ct.fov=T.fov,ct.zoom=T.zoom,ct.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){r=ct,i.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){o=ct,i.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ct){c=ct},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",J),s.addEventListener("inputsourceschange",ut),p.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(m),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,W=null,H=null;p.depth&&(H=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=p.stencil?li:si,W=p.stencil?vs:Vn);let tt={colorFormat:e.RGBA8,depthFormat:H,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(tt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),y=new Tn(h.textureWidth,h.textureHeight,{format:Xn,type:yn,depthTexture:new Ei(h.textureWidth,h.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Y={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Tn(d.framebufferWidth,d.framebufferHeight,{format:Xn,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Qt.setContext(s),Qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ut(ct){for(let V=0;V<ct.removed.length;V++){let Y=ct.removed[V],W=v.indexOf(Y);W>=0&&(v[W]=null,w[W].disconnect(Y))}for(let V=0;V<ct.added.length;V++){let Y=ct.added[V],W=v.indexOf(Y);if(W===-1){for(let tt=0;tt<w.length;tt++)if(tt>=v.length){v.push(Y),W=tt;break}else if(v[tt]===null){v[tt]=Y,W=tt;break}if(W===-1)break}let H=w[W];H&&H.connect(Y)}}function nt(ct,V){V===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(V.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let V=ct.near,Y=ct.far;g.texture!==null&&(g.depthNear>0&&(V=g.depthNear),g.depthFar>0&&(Y=g.depthFar)),N.near=I.near=C.near=V,N.far=I.far=C.far=Y,(B!==N.near||$!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,$=N.far),N.layers.mask=ct.layers.mask|6,C.layers.mask=N.layers.mask&-5,I.layers.mask=N.layers.mask&-3;let W=ct.parent,H=N.cameras;nt(N,W);for(let tt=0;tt<H.length;tt++)nt(H[tt],W);N.projectionMatrix.copy(C.projectionMatrix),N.projectionMatrixInverse.copy(C.projectionMatrixInverse),T===null&&ct.isPerspectiveCamera&&(T={camera:ct,fov:ct.fov,zoom:ct.zoom}),ot(ct,N,W)};function ot(ct,V,Y){Y===null?ct.matrix.copy(V.matrixWorld):(ct.matrix.copy(Y.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(V.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(V.projectionMatrix),ct.projectionMatrixInverse.copy(V.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=qo*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(ct){l=ct,h!==null&&(h.fixedFoveation=ct),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ct)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(ct){return x[ct]};let vt=null;function Lt(ct,V){if(u=V.getViewerPose(c||a),_=V,u!==null){let Y=u.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let W=!1;Y.length!==N.cameras.length&&(N.cameras.length=0,W=!0);for(let mt=0;mt<Y.length;mt++){let bt=Y[mt],Xt=null;if(d!==null)Xt=d.getViewport(bt);else{let Ut=f.getViewSubImage(h,bt);Xt=Ut.viewport,mt===0&&(t.setRenderTargetTextures(y,Ut.colorTexture,Ut.depthStencilTexture),t.setRenderTarget(y))}let Bt=L[mt];Bt===void 0&&(Bt=new pn,Bt.layers.enable(mt),Bt.viewport=new Ce,L[mt]=Bt),Bt.matrix.fromArray(bt.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(bt.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),mt===0&&(N.matrix.copy(Bt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),W===!0&&N.cameras.push(Bt)}let H=s.enabledFeatures;if(H&&H.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){f=i.getBinding();let mt=f.getDepthInformation(Y[0]);mt&&mt.isValid&&mt.texture&&g.init(mt,s.renderState)}if(H&&H.includes("camera-access")&&S){t.state.unbindTexture(),f=i.getBinding();for(let mt=0;mt<Y.length;mt++){let bt=Y[mt].camera;if(bt){let Xt=x[bt];Xt||(Xt=new fa,x[bt]=Xt);let Bt=f.getCameraImage(bt);Xt.sourceTexture=Bt}}}}for(let Y=0;Y<w.length;Y++){let W=v[Y],H=w[Y];W!==null&&H!==void 0&&H.update(W,V,c||a)}vt&&vt(ct,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),_=null}let Qt=new Ff;Qt.setAnimationLoop(Lt),this.setAnimationLoop=function(ct){vt=ct},this.dispose=function(){}}},Cv=new re,qf=new ee;qf.set(-1,0,0,0,1,0,0,0,1);function Iv(n,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,Nh(n)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,p,b,y){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),f(g,x)):x.isMeshPhongMaterial?(r(g,x),u(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),h(g,x),x.isMeshPhysicalMaterial&&d(g,x,y)):x.isMeshMatcapMaterial?(r(g,x),_(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),S(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,p,b):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===nn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===nn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let p=t.get(x),b=p.envMap,y=p.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(Cv.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(qf),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,p,b){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*p,g.scale.value=b*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function u(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function h(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function d(g,x,p){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===nn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=p.texture,g.transmissionSamplerSize.value.set(p.width,p.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,x){x.matcap&&(g.matcap.value=x.matcap)}function S(g,x){let p=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(p.matrixWorld),g.nearDistance.value=p.shadow.camera.near,g.farDistance.value=p.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Pv(n,t,e,i){let s={},r={};function a(p,b){let y=b.program;i.uniformBlockBinding(p,y,s[p.id])}function o(p,b){let y=s[p.id];y===void 0&&(_(p),y=l(p),s[p.id]=y,p.addEventListener("dispose",g));let w=b.program;i.updateUBOMapping(p,w);let v=t.render.frame;r[p.id]!==v&&(c(p),r[p.id]=v)}function l(p){let b=n.createBuffer(),y=p.__size,w=p.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,y,w),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(p){let b=s[p.id],y=p.uniforms,w=p.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let v=0,m=y.length;v<m;v++){let M=y[v];if(Array.isArray(M))for(let T=0,C=M.length;T<C;T++)u(M[T],v,T,w);else u(M,v,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(p,b,y,w){if(h(p,b,y,w)===!0){let v=p.__offset,m=p.value;if(Array.isArray(m)){let M=0;for(let T=0;T<m.length;T++){let C=m[T],I=S(C,!0);f(C,p.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(m,p.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,p.__data)}}function f(p,b,y){typeof p=="number"||typeof p=="boolean"?b[y]=p:p.isMatrix3?(b[y]=p.elements[0],b[y+1]=p.elements[1],b[y+2]=p.elements[2],b[y+3]=0,b[y+4]=p.elements[3],b[y+5]=p.elements[4],b[y+6]=p.elements[5],b[y+7]=0,b[y+8]=p.elements[6],b[y+9]=p.elements[7],b[y+10]=p.elements[8],b[y+11]=0):ArrayBuffer.isView(p)?b.set(p.subarray(0,b.length-y),y):p.toArray(b,y)}function h(p,b,y,w){let v=p.value,m=b+"_"+y;if(Array.isArray(v)){w[m]===void 0&&(w[m]=[]);let M=w[m],T=!1;for(let C=0;C<v.length;C++)d(v[C],M,C)===!0&&(T=!0);return T}return d(v,w,m)}function d(p,b,y){if(b[y]===void 0)return typeof p=="number"||typeof p=="boolean"?b[y]=p:ArrayBuffer.isView(p)?b[y]=p.slice():b[y]=p.clone(),!0;{let w=b[y];if(typeof p=="number"||typeof p=="boolean"){if(w!==p)return b[y]=p,!0}else{if(ArrayBuffer.isView(p))return!0;if(w.equals(p)===!1)return w.copy(p),!0}}return!1}function _(p){let b=p.uniforms,y=0,w=16;for(let m=0,M=b.length;m<M;m++){let T=Array.isArray(b[m])?b[m]:[b[m]];for(let C=0,I=T.length;C<I;C++){let L=T[C],N=Array.isArray(L.value)?L.value:[L.value],B=Array.isArray(b[m])||Array.isArray(L.value),$=y;for(let J=0,ut=N.length;J<ut;J++){let nt=N[J],ot=S(nt,B),vt=y%w,Lt=vt%ot.boundary,Qt=vt+Lt;y+=Lt,Qt!==0&&w-Qt<ot.storage&&(y+=w-Qt),J===0&&($=y),y+=ot.storage}let et=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new et((y-$)/Float32Array.BYTES_PER_ELEMENT),L.__offset=$}}let v=y%w;return v>0&&(y+=w-v),p.__size=y,p.__cache={},this}function S(p,b){let y={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(y.boundary=4,y.storage=4):p.isVector2?(y.boundary=8,y.storage=8):p.isVector3||p.isColor?(y.boundary=16,y.storage=12):p.isVector4?(y.boundary=16,y.storage=16):p.isMatrix3?(y.boundary=16,y.storage=48):p.isMatrix4?(y.boundary=16,y.storage=64):p.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(p)?(y.boundary=16,y.storage=p.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",p),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(p){let b=p.target;b.removeEventListener("dispose",g),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function x(){for(let p in s)n.deleteBuffer(s[p]);s={},r={}}return{bind:a,update:o,dispose:x}}var Lv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ci=null;function Dv(){return ci===null&&(ci=new ca(Lv,16,16,qi,Wn),ci.name="DFG_LUT",ci.minFilter=mn,ci.magFilter=mn,ci.wrapS=ei,ci.wrapT=ei,ci.generateMipmaps=!1,ci.needsUpdate=!0),ci}var rc=class{constructor(t={}){let{canvas:e=sf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=yn}=t;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;let S=d,g=new Set([Sl,Ml,yl]),x=new Set([yn,Vn,_r,vs,xl,_l]),p=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,v=null,m=[],M=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1,L=null,N=null,B=null,$=null;this._outputColorSpace=$e;let et=0,J=0,ut=null,nt=-1,ot=null,vt=new Ce,Lt=new Ce,Qt=null,ct=new Vt(0),V=0,Y=e.width,W=e.height,H=1,tt=null,_t=null,mt=new Ce(0,0,Y,W),bt=new Ce(0,0,Y,W),Xt=!1,Bt=new zi,Ut=new Ko,ce=!1,me=!1,Me=new re,be=new k,De=new Ce,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ue=!1;function je(){return ut===null?H:1}let z=i;function rn(R,O){return e.getContext(R,O)}let Ae,we,wt,ke,Yt,te,P,A,K,ft,dt,Mt,St,at,lt,Et,Nt,U,rt,pt,yt,Rt,Ct;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",It,!1),z===null){let O="webgl2";if(z=rn(O,R),z===null)throw rn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(R){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",It,!1),Jt("WebGLRenderer: "+R.message),R}function $t(){Ae=new Wx(z),Ae.init(),yt=new Tv(z,Ae),we=new Dx(z,Ae,t,yt),wt=new wv(z,Ae),we.reversedDepthBuffer&&h&&wt.buffers.depth.setReversed(!0),N=z.createFramebuffer(),B=z.createFramebuffer(),$=z.createFramebuffer(),ke=new Yx(z),Yt=new hv,te=new Ev(z,Ae,wt,Yt,we,yt,ke),P=new Vx(C),A=new qm(z),Rt=new Px(z,A),K=new Xx(z,A,ke,Rt),ft=new Zx(z,K,A,Rt,ke),U=new $x(z,we,te),lt=new Nx(Yt),dt=new cv(C,P,Ae,we,Rt,lt),Mt=new Iv(C,Yt),St=new dv,at=new _v(Ae),Nt=new Ix(C,P,wt,ft,_,l),Et=new bv(C,ft,we),Ct=new Pv(z,ke,we,wt),rt=new Lx(z,Ae,ke),pt=new qx(z,Ae,ke),ke.programs=dt.programs,C.capabilities=we,C.extensions=Ae,C.properties=Yt,C.renderLists=St,C.shadowMap=Et,C.state=wt,C.info=ke}S!==yn&&(T=new Kx(S,e.width,e.height,o,s,r));let xt=new jh(C,z);this.xr=xt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let R=Ae.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ae.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(R){R===void 0||R===H||(H=R,this.setSize(Y,W,!1))},this.getSize=function(R){return R.set(Y,W)},this.setSize=function(R,O,it=!0){if(xt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}Y=R,W=O,e.width=Math.floor(R*H),e.height=Math.floor(O*H),it===!0&&(e.style.width=R+"px",e.style.height=O+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,R,O)},this.getDrawingBufferSize=function(R){return R.set(Y*H,W*H).floor()},this.setDrawingBufferSize=function(R,O,it){Y=R,W=O,H=it,e.width=Math.floor(R*it),e.height=Math.floor(O*it),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,R,O)},this.setEffects=function(R){if(S===yn){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let O=0;O<R.length;O++)if(R[O].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(vt)},this.getViewport=function(R){return R.copy(mt)},this.setViewport=function(R,O,it,Z){R.isVector4?mt.set(R.x,R.y,R.z,R.w):mt.set(R,O,it,Z),wt.viewport(vt.copy(mt).multiplyScalar(je()).round())},this.getScissor=function(R){return R.copy(bt)},this.setScissor=function(R,O,it,Z){R.isVector4?bt.set(R.x,R.y,R.z,R.w):bt.set(R,O,it,Z),wt.scissor(Lt.copy(bt).multiplyScalar(je()).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(R){wt.setScissorTest(Xt=R)},this.setOpaqueSort=function(R){tt=R},this.setTransparentSort=function(R){_t=R},this.getClearColor=function(R){return R.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(R=!0,O=!0,it=!0){let Z=0;if(R){let j=!1;if(ut!==null){let At=ut.texture.format;j=g.has(At)}if(j){let At=ut.texture.type,Ft=x.has(At),Tt=Nt.getClearColor(),Pt=Nt.getClearAlpha(),Ht=Tt.r,qt=Tt.g,le=Tt.b;Ft?(p[0]=Ht,p[1]=qt,p[2]=le,p[3]=Pt,z.clearBufferuiv(z.COLOR,0,p)):(b[0]=Ht,b[1]=qt,b[2]=le,b[3]=Pt,z.clearBufferiv(z.COLOR,0,b))}else Z|=z.COLOR_BUFFER_BIT}O&&(Z|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(Z|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&z.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),L=R},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",It,!1),T!==null&&T.dispose(),Nt.dispose(),St.dispose(),at.dispose(),te.dispose(),Yt.dispose(),P.dispose(),ft.dispose(),K.dispose(),Rt.dispose(),Ct.dispose(),dt.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",Ls),xt.removeEventListener("sessionend",Ds),Jn.stop()};function ne(R){R.preventDefault(),ta("WebGLRenderer: Context Lost."),I=!0}function Ot(){ta("WebGLRenderer: Context Restored."),I=!1;let R=ke.autoReset,O=Et.enabled,it=Et.autoUpdate,Z=Et.needsUpdate,j=Et.type;$t(),ke.autoReset=R,Et.enabled=O,Et.autoUpdate=it,Et.needsUpdate=Z,Et.type=j}function It(R){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function se(R){let O=R.target;O.removeEventListener("dispose",se),Ee(O)}function Ee(R){_n(R),Yt.remove(R)}function _n(R){let O=Yt.get(R).programs;O!==void 0&&(O.forEach(function(it){dt.releaseProgram(it)}),(R.isShaderMaterial||R.isNodeMaterial)&&dt.releaseShaderCache(R))}this.renderBufferDirect=function(R,O,it,Z,j,At){O===null&&(O=_e);let Ft=j.isMesh&&j.matrixWorld.determinantAffine()<0,Tt=kr(R,O,it,Z,j);wt.setMaterial(Z,Ft);let Pt=it.index,Ht=1;if(Z.wireframe===!0){if(Pt=K.getWireframeAttribute(it),Pt===void 0)return;Ht=2}let qt=it.drawRange,le=it.attributes.position,E=qt.start*Ht,D=(qt.start+qt.count)*Ht;At!==null&&(E=Math.max(E,At.start*Ht),D=Math.min(D,(At.start+At.count)*Ht)),Pt!==null?(E=Math.max(E,0),D=Math.min(D,Pt.count)):le!=null&&(E=Math.max(E,0),D=Math.min(D,le.count));let G=D-E;if(G<0||G===1/0)return;Rt.setup(j,Z,Tt,it,Pt);let X,q=rt;if(Pt!==null&&(X=A.get(Pt),q=pt,q.setIndex(X)),j.isMesh)Z.wireframe===!0?(wt.setLineWidth(Z.wireframeLinewidth*je()),q.setMode(z.LINES)):q.setMode(z.TRIANGLES);else if(j.isLine){let st=Z.linewidth;st===void 0&&(st=1),wt.setLineWidth(st*je()),j.isLineSegments?q.setMode(z.LINES):j.isLineLoop?q.setMode(z.LINE_LOOP):q.setMode(z.LINE_STRIP)}else j.isPoints?q.setMode(z.POINTS):j.isSprite&&q.setMode(z.TRIANGLES);if(j.isBatchedMesh)if(Ae.get("WEBGL_multi_draw"))q.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let st=j._multiDrawStarts,Q=j._multiDrawCounts,gt=j._multiDrawCount,ht=Pt?A.get(Pt).bytesPerElement:1,kt=Yt.get(Z).currentProgram.getUniforms();for(let Zt=0;Zt<gt;Zt++)kt.setValue(z,"_gl_DrawID",Zt),q.render(st[Zt]/ht,Q[Zt])}else if(j.isInstancedMesh)q.renderInstances(E,G,j.count);else if(it.isInstancedBufferGeometry){let st=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Q=Math.min(it.instanceCount,st);q.renderInstances(E,G,Q)}else q.render(E,G)};function no(R,O,it,Z){L!==null&&R.isNodeMaterial&&L.setObject(Z,R),ce===!0&&lt.setState(R,it,!1),R.transparent===!0&&R.side===sn&&R.forceSinglePass===!1?(R.side=nn,R.needsUpdate=!0,Pn(R,O,Z),R.side=Wi,R.needsUpdate=!0,Pn(R,O,Z),R.side=sn):Pn(R,O,Z)}this.compile=function(R,O,it=null){it===null&&(it=R),L!==null&&L.renderStart(R,O,it),v=at.get(it),v.init(O),M.push(v),it.traverseVisible(function(j){j.isLight&&j.layers.test(O.layers)&&(v.pushLight(j),j.castShadow&&v.pushShadow(j))}),R!==it&&R.traverseVisible(function(j){j.isLight&&j.layers.test(O.layers)&&(v.pushLight(j),j.castShadow&&v.pushShadow(j))}),v.setupLights(),L!==null&&L.updateLights(v.state.lightsArray),me=this.localClippingEnabled,ce=lt.init(this.clippingPlanes,me),ce===!0&&lt.setGlobalState(this.clippingPlanes,O),L!==null&&Et.render(v.state.shadowsArray,it,O);let Z=new Set;return R.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let At=j.material;if(At)if(Array.isArray(At))for(let Ft=0;Ft<At.length;Ft++){let Tt=At[Ft];no(Tt,it,O,j),Z.add(Tt)}else no(At,it,O,j),Z.add(At)}),v=M.pop(),L!==null&&L.renderEnd(),Z},this.compileAsync=function(R,O,it=null){let Z=this.compile(R,O,it);return new Promise(j=>{function At(){if(Z.forEach(function(Ft){let Pt=Yt.get(Ft).currentProgram;(Pt===void 0||Pt.isReady())&&Z.delete(Ft)}),Z.size===0){j(R);return}setTimeout(At,10)}Ae.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let bn=null;function Cc(R){bn&&bn(R)}function Ls(){Jn.stop()}function Ds(){Jn.start()}let Jn=new Ff;Jn.setAnimationLoop(Cc),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(R){bn=R,xt.setAnimationLoop(R),R===null?Jn.stop():Jn.start()},xt.addEventListener("sessionstart",Ls),xt.addEventListener("sessionend",Ds),this.render=function(R,O){if(O!==void 0&&O.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(R,O);let it=xt.enabled===!0&&xt.isPresenting===!0,Z=T!==null&&(ut===null||it)&&T.begin(C,ut);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(O),O=xt.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,O,ut),v=at.get(R,M.length),v.init(O),v.state.textureUnits=te.getTextureUnits(),M.push(v),Me.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Ut.setFromArrayCamera(O):Bt.setFromProjectionMatrix(Me,Nn,O.reversedDepth),me=this.localClippingEnabled,ce=lt.init(this.clippingPlanes,me),w=St.get(R,m.length),w.init(),m.push(w),this.info.render.frame++,xt.enabled===!0&&xt.isPresenting===!0){let Ft=C.xr.getDepthSensingMesh();Ft!==null&&Ns(Ft,O,-1/0,C.sortObjects)}Ns(R,O,0,C.sortObjects),w.finish(),L!==null&&L.updateLights(v.state.lightsArray),C.sortObjects===!0&&w.sort(tt,_t),Ue=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,Ue&&Nt.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),ce===!0&&lt.beginShadows();let j=v.state.shadowsArray;if(Et.render(j,R,O),ce===!0&&lt.endShadows(),(Z&&T.hasRenderPass())===!1){let Ft=w.opaque,Tt=w.transmissive;if(v.setupLights(),O.isArrayCamera){let Pt=O.cameras;if(Tt.length>0)for(let Ht=0,qt=Pt.length;Ht<qt;Ht++){let le=Pt[Ht];ns(Ft,Tt,R,le)}Ue&&Nt.render(R);for(let Ht=0,qt=Pt.length;Ht<qt;Ht++){let le=Pt[Ht];pi(w,R,le,le.viewport)}}else Tt.length>0&&ns(Ft,Tt,R,O),Ue&&Nt.render(R),pi(w,R,O)}ut!==null&&J===0&&(te.updateMultisampleRenderTarget(ut),te.updateRenderTargetMipmap(ut)),Z&&T.end(C),R.isScene===!0&&R.onAfterRender(C,R,O),Rt.resetDefaultState(),nt=-1,ot=null,M.pop(),M.length>0?(v=M[M.length-1],te.setTextureUnits(v.state.textureUnits),ce===!0&&lt.setGlobalState(C.clippingPlanes,v.state.camera)):v=null,m.pop(),m.length>0?w=m[m.length-1]:w=null,L!==null&&L.renderEnd()};function Ns(R,O,it,Z){if(R.visible===!1)return;if(R.layers.test(O.layers)){if(R.isGroup)it=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(O);else if(R.isLight)v.pushLight(R),R.castShadow&&v.pushShadow(R);else if(R.isSprite){let Ft=O.isArrayCamera?Ut:Bt;if(!R.frustumCulled||R.intersectsFrustum(Ft)){Z&&De.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Me);let Tt=ft.update(R),Pt=R.material;Pt.visible&&w.push(R,Tt,Pt,it,De.z,null,O)}}else if(R.isMesh||R.isLine||R.isPoints){let Ft=O.isArrayCamera?Ut:Bt;if(!R.frustumCulled||R.intersectsFrustum(Ft)){let Tt=ft.update(R),Pt=R.material;if(Z&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),De.copy(R.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),De.copy(Tt.boundingSphere.center)),De.applyMatrix4(R.matrixWorld).applyMatrix4(Me)),Array.isArray(Pt)){let Ht=Tt.groups;for(let qt=0,le=Ht.length;qt<le;qt++){let E=Ht[qt],D=Pt[E.materialIndex];D&&D.visible&&w.push(R,Tt,D,it,De.z,E,O)}}else Pt.visible&&w.push(R,Tt,Pt,it,De.z,null,O)}}}let At=R.children;for(let Ft=0,Tt=At.length;Ft<Tt;Ft++)Ns(At[Ft],O,it,Z)}function pi(R,O,it,Z){let{opaque:j,transmissive:At,transparent:Ft}=R;v.setupLightsView(it),ce===!0&&lt.setGlobalState(C.clippingPlanes,it),Z&&wt.viewport(vt.copy(Z)),j.length>0&&In(j,O,it),At.length>0&&In(At,O,it),Ft.length>0&&In(Ft,O,it),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function ns(R,O,it,Z){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[Z.id]===void 0){let E=Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[Z.id]=new Tn(1,1,{generateMipmaps:!0,type:E?Wn:yn,minFilter:_s,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let At=v.state.transmissionRenderTarget[Z.id],Ft=Z.viewport||vt;At.setSize(Ft.z*C.transmissionResolutionScale,Ft.w*C.transmissionResolutionScale);let Tt=C.getRenderTarget(),Pt=C.getActiveCubeFace(),Ht=C.getActiveMipmapLevel();C.setRenderTarget(At),C.getClearColor(ct),V=C.getClearAlpha(),V<1&&C.setClearColor(16777215,.5),C.clear(),Ue&&Nt.render(it);let qt=C.toneMapping;C.toneMapping=oi;let le=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),v.setupLightsView(Z),ce===!0&&lt.setGlobalState(C.clippingPlanes,Z),In(R,it,Z),te.updateMultisampleRenderTarget(At),te.updateRenderTargetMipmap(At),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let E=!1;for(let D=0,G=O.length;D<G;D++){let X=O[D],{object:q,geometry:st,material:Q,group:gt}=X;if(Q.side===sn&&q.layers.test(Z.layers)){let ht=Q.side;Q.side=nn,Q.needsUpdate=!0,Kn(q,it,Z,st,Q,gt),Q.side=ht,Q.needsUpdate=!0,E=!0}}E===!0&&(te.updateMultisampleRenderTarget(At),te.updateRenderTargetMipmap(At))}C.setRenderTarget(Tt,Pt,Ht),C.setClearColor(ct,V),le!==void 0&&(Z.viewport=le),C.toneMapping=qt}function In(R,O,it){let Z=O.isScene===!0?O.overrideMaterial:null;for(let j=0,At=R.length;j<At;j++){let Ft=R[j],{object:Tt,geometry:Pt,group:Ht}=Ft,qt=Ft.material;qt.allowOverride===!0&&Z!==null&&(qt=Z),Tt.layers.test(it.layers)&&Kn(Tt,O,it,Pt,qt,Ht)}}function Kn(R,O,it,Z,j,At){L!==null&&j.isNodeMaterial&&L.setObject(R,j),R.onBeforeRender(C,O,it,Z,j,At),R.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),j.onBeforeRender(C,O,it,Z,R,At),j.transparent===!0&&j.side===sn&&j.forceSinglePass===!1?(j.side=nn,j.needsUpdate=!0,C.renderBufferDirect(it,O,Z,j,R,At),j.side=Wi,j.needsUpdate=!0,C.renderBufferDirect(it,O,Z,j,R,At),j.side=sn):C.renderBufferDirect(it,O,Z,j,R,At),R.onAfterRender(C,O,it,Z,j,At)}function Ni(R){let O=0;for(let it of R)it.texture!==null&&O++;return O}function Pn(R,O,it){O.isScene!==!0&&(O=_e);let Z=Yt.get(R),j=v.state.lights,At=v.state.shadowsArray,Ft=j.state.version,Tt=dt.getParameters(R,j.state,At,O,it,v.state.lightProbeGridArray),Pt=dt.getProgramCacheKey(Tt),Ht=Z.programs;Z.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?O.environment:null,Z.fog=O.fog;let qt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Z.envMap=P.get(R.envMap||Z.environment,qt),Z.envMapRotation=Z.environment!==null&&R.envMap===null?O.environmentRotation:R.envMapRotation,Ht===void 0&&(R.addEventListener("dispose",se),Ht=new Map,Z.programs=Ht,Z.programVariants=new Map);let le=Ht.get(Pt);if(le!==void 0){if(Z.currentProgram===le&&Z.lightsStateVersion===Ft)return Ui(R,Tt),le}else Tt.uniforms=dt.getUniforms(R),L!==null&&R.isNodeMaterial&&L.build(R,it,Tt),R.onBeforeCompile(Tt,C),le=dt.acquireProgram(Tt,Pt),Ht.set(Pt,le),Z.uniforms=Tt.uniforms;let E=Z.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(E.clippingPlanes=lt.uniform),Ui(R,Tt),Z.needsLights=Fs(R),Z.lightsStateVersion=Ft,Z.needsLights&&(E.ambientLightColor.value=j.state.ambient,E.sunLights.value=j.state.sun,E.sunLightShadows.value=j.state.sunShadow,E.directionalLights.value=j.state.directional,E.directionalLightShadows.value=j.state.directionalShadow,E.spotLights.value=j.state.spot,E.spotLightShadows.value=j.state.spotShadow,E.rectAreaLights.value=j.state.rectArea,E.ltc_1.value=j.state.rectAreaLTC1,E.ltc_2.value=j.state.rectAreaLTC2,E.pointLights.value=j.state.point,E.pointLightShadows.value=j.state.pointShadow,E.hemisphereLights.value=j.state.hemi,E.sunShadowMatrix.value=j.state.sunShadowMatrix,E.sunShadowCascade.value=j.state.sunShadowCascade,E.directionalShadowMatrix.value=j.state.directionalShadowMatrix,E.spotLightMatrix.value=j.state.spotLightMatrix,E.spotLightMap.value=j.state.spotLightMap,E.pointShadowMatrix.value=j.state.pointShadowMatrix),Z.numLightProbeGrids=Ni(v.state.lightProbeGridArray),Z.currentProgram=le,Z.uniformsList=null,le}function mi(R,O,it,Z,j){let At=Yt.get(R),Ft=At.currentProgram.id+","+Z+","+j,Tt=At.programVariants.get(Ft);return Tt===void 0?(Tt=Pn(R,O,it),At.programVariants.set(Ft,Tt)):(At.currentProgram=Tt,At.uniformsList=null,At.outputColorSpace=Z,At.toneMapping=j),Tt}function is(R){if(R.uniformsList===null){let O=R.currentProgram.getUniforms();R.uniformsList=yr.seqWithValue(O.seq,R.uniforms)}return R.uniformsList}function Ui(R,O){let it=Yt.get(R);it.outputColorSpace=O.outputColorSpace,it.batching=O.batching,it.batchingColor=O.batchingColor,it.instancing=O.instancing,it.instancingColor=O.instancingColor,it.instancingMorph=O.instancingMorph,it.skinning=O.skinning,it.morphTargets=O.morphTargets,it.morphNormals=O.morphNormals,it.morphColors=O.morphColors,it.morphTargetsCount=O.morphTargetsCount,it.numClippingPlanes=O.numClippingPlanes,it.numIntersection=O.numClipIntersection,it.vertexAlphas=O.vertexAlphas,it.vertexTangents=O.vertexTangents,it.toneMapping=O.toneMapping}function kr(R,O,it,Z,j){O.isScene!==!0&&(O=_e),te.resetTextureUnits();let At=O.fog,Ft=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?O.environment:null,Tt=ut===null?C.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:pe.workingColorSpace,Pt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Ht=P.get(Z.envMap||Ft,Pt),qt=Z.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,le=!!it.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),E=!!it.morphAttributes.position,D=!!it.morphAttributes.normal,G=!!it.morphAttributes.color,X=oi;Z.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(X=C.toneMapping);let q=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,st=q!==void 0?q.length:0,Q=Yt.get(Z),gt=v.state.lights;if(ce===!0&&(me===!0||R!==ot)){let Se=R===ot&&Z.id===nt;lt.setState(Z,R,Se)}let ht=!1,kt=!1;Z.version===Q.__version?Q.needsLights&&Q.lightsStateVersion!==gt.state.version||j.isBatchedMesh&&Q.batching===!1||!j.isBatchedMesh&&Q.batching===!0||j.isBatchedMesh&&Q.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Q.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Q.instancing===!1||!j.isInstancedMesh&&Q.instancing===!0||j.isSkinnedMesh&&Q.skinning===!1||!j.isSkinnedMesh&&Q.skinning===!0||j.isInstancedMesh&&Q.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Q.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Q.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Q.instancingMorph===!1&&j.morphTexture!==null||Q.envMap!==Ht||Z.fog===!0&&Q.fog!==At||Q.numClippingPlanes!==void 0&&(Q.numClippingPlanes!==lt.numPlanes||Q.numIntersection!==lt.numIntersection)||Q.vertexAlphas!==qt||Q.vertexTangents!==le||Q.morphTargets!==E||Q.morphNormals!==D||Q.morphColors!==G||Q.morphTargetsCount!==st||Q.numLightProbeGrids!==Ni(v.state.lightProbeGridArray)?ht=!0:(Q.outputColorSpace!==Tt||Q.toneMapping!==X)&&(kt=!0):(ht=!0,Q.__version=Z.version);let Zt=Q.currentProgram;(ht===!0||kt===!0)&&(Zt=kt===!0?mi(Z,O,j,Tt,X):Pn(Z,O,j),L&&Z.isNodeMaterial&&L.onUpdateProgram(Z,Zt,Q));let Re=!1,Ie=!1,Ln=!1,he=Zt.getUniforms(),ze=Q.uniforms;if(wt.useProgram(Zt.program)&&(Re=!0,Ie=!0,Ln=!0),Z.id!==nt&&(nt=Z.id,Ie=!0),Re||ot!==R){wt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),he.setValue(z,"projectionMatrix",R.projectionMatrix),he.setValue(z,"viewMatrix",R.matrixWorldInverse);let Fe=he.map.cameraPosition;Fe!==void 0&&Fe.setValue(z,be.setFromMatrixPosition(R.matrixWorld)),we.logarithmicDepthBuffer&&he.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&he.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),ot!==R&&(ot=R,Ie=!0,Ln=!0)}if(Q.needsLights&&(gt.state.sunShadowMap.length>0&&he.setValue(z,"sunShadowMap",gt.state.sunShadowMap,te),gt.state.directionalShadowMap.length>0&&he.setValue(z,"directionalShadowMap",gt.state.directionalShadowMap,te),gt.state.spotShadowMap.length>0&&he.setValue(z,"spotShadowMap",gt.state.spotShadowMap,te),gt.state.pointShadowMap.length>0&&he.setValue(z,"pointShadowMap",gt.state.pointShadowMap,te)),j.isSkinnedMesh){he.setOptional(z,j,"bindMatrix"),he.setOptional(z,j,"bindMatrixInverse");let Se=j.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),he.setValue(z,"boneTexture",Se.boneTexture,te))}j.isBatchedMesh&&(he.setOptional(z,j,"batchingTexture"),he.setValue(z,"batchingTexture",j._matricesTexture,te),he.setOptional(z,j,"batchingIdTexture"),he.setValue(z,"batchingIdTexture",j._indirectTexture,te),he.setOptional(z,j,"batchingColorTexture"),j._colorsTexture!==null&&he.setValue(z,"batchingColorTexture",j._colorsTexture,te));let tn=it.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&U.update(j,it,Zt),(Ie||Q.receiveShadow!==j.receiveShadow)&&(Q.receiveShadow=j.receiveShadow,he.setValue(z,"receiveShadow",j.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&O.environment!==null&&(ze.envMapIntensity.value=O.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=Dv()),Ie){if(he.setValue(z,"toneMappingExposure",C.toneMappingExposure),Q.needsLights&&Us(ze,Ln),At&&Z.fog===!0&&Mt.refreshFogUniforms(ze,At),Mt.refreshMaterialUniforms(ze,Z,H,W,v.state.transmissionRenderTarget[R.id]),Q.needsLights&&Q.numLightProbeGrids>0){let Se=y,Fe=0;for(let Pe of v.state.lightProbeGridArray)Pe.texture!==null&&(Se.textures[Fe]=Pe.texture,Se.min[Fe]=Pe.boundingBox.min,Se.max[Fe]=Pe.boundingBox.max,Se.resolution[Fe]=Pe.resolution,Se.intensity[Fe]=Pe.intensity,Fe++);for(let Pe in Se)Se[Pe].length=Fe;ze.probesSH.value=Se.textures,ze.probesMin.value=Se.min,ze.probesMax.value=Se.max,ze.probesResolution.value=Se.resolution,ze.probesIntensity.value=Se.intensity}yr.upload(z,is(Q),ze,te)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(yr.upload(z,is(Q),ze,te),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&he.setValue(z,"center",j.center),he.setValue(z,"modelViewMatrix",j.modelViewMatrix),he.setValue(z,"normalMatrix",j.normalMatrix),he.setValue(z,"modelMatrix",j.matrixWorld),Z.uniformsGroups!==void 0){let Se=Z.uniformsGroups;for(let Fe=0,Pe=Se.length;Fe<Pe;Fe++){let Qn=Se[Fe];Ct.update(Qn,Zt),Ct.bind(Qn,Zt)}}return Zt}function Us(R,O){R.ambientLightColor.needsUpdate=O,R.sunLights.needsUpdate=O,R.sunLightShadows.needsUpdate=O,R.directionalLights.needsUpdate=O,R.directionalLightShadows.needsUpdate=O,R.pointLights.needsUpdate=O,R.pointLightShadows.needsUpdate=O,R.spotLights.needsUpdate=O,R.spotLightShadows.needsUpdate=O,R.rectAreaLights.needsUpdate=O,R.hemisphereLights.needsUpdate=O}function Fs(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return et},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return ut},this.setRenderTargetTextures=function(R,O,it){let Z=Yt.get(R);Z.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Yt.get(R.texture).__webglTexture=O,Yt.get(R.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:it,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,O){let it=Yt.get(R);it.__webglFramebuffer=O,it.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(R,O=0,it=0){ut=R,et=O,J=it;let Z=null,j=!1,At=!1;if(R){let Tt=Yt.get(R);if(Tt.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(z.FRAMEBUFFER,Tt.__webglFramebuffer),vt.copy(R.viewport),Lt.copy(R.scissor),Qt=R.scissorTest,wt.viewport(vt),wt.scissor(Lt),wt.setScissorTest(Qt),nt=-1;return}else if(Tt.__webglFramebuffer===void 0)te.setupRenderTarget(R);else if(Tt.__hasExternalTextures)te.rebindTextures(R,Yt.get(R.texture).__webglTexture,Yt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let qt=R.depthTexture;if(Tt.__boundDepthTexture!==qt){if(qt!==null&&Yt.has(qt)&&(R.width!==qt.image.width||R.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(R)}}let Pt=R.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(At=!0);let Ht=Yt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ht[O])?Z=Ht[O][it]:Z=Ht[O],j=!0):R.samples>0&&te.useMultisampledRTT(R)===!1?Z=Yt.get(R).__webglMultisampledFramebuffer:Array.isArray(Ht)?Z=Ht[it]:Z=Ht,vt.copy(R.viewport),Lt.copy(R.scissor),Qt=R.scissorTest}else vt.copy(mt).multiplyScalar(H).round(),Lt.copy(bt).multiplyScalar(H).round(),Qt=Xt;if(it!==0&&(Z=N),wt.bindFramebuffer(z.FRAMEBUFFER,Z)&&wt.drawBuffers(R,Z),wt.viewport(vt),wt.scissor(Lt),wt.setScissorTest(Qt),j){let Tt=Yt.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,Tt.__webglTexture,it)}else if(At){let Tt=O;for(let Pt=0;Pt<R.textures.length;Pt++){let Ht=Yt.get(R.textures[Pt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Pt,Ht.__webglTexture,it,Tt)}}else if(R!==null&&it!==0){let Tt=Yt.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Tt.__webglTexture,it)}nt=-1};function Os(R){let O=Yt.get(R);return(O.__readFormat!==R.format||O.__readType!==R.type)&&(O.__readFormat=R.format,O.__readType=R.type,O.__formatReadable=we.textureFormatReadable(R.format),O.__typeReadable=we.textureTypeReadable(R.type)),O}this.readRenderTargetPixels=function(R,O,it,Z,j,At,Ft,Tt=0){if(!(R&&R.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Yt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ft!==void 0&&(Pt=Pt[Ft]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){let Ht=wt.getBoundFramebuffer(z.READ_FRAMEBUFFER);wt.bindFramebuffer(z.READ_FRAMEBUFFER,Pt);try{let qt=R.textures[Tt],le=qt.format,E=qt.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Tt);let D=Os(qt);if(D.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(D.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=R.width-Z&&it>=0&&it<=R.height-j&&z.readPixels(O,it,Z,j,yt.convert(le),yt.convert(E),At)}finally{wt.bindFramebuffer(z.READ_FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(R,O,it,Z,j,At,Ft,Tt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Yt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ft!==void 0&&(Pt=Pt[Ft]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(O>=0&&O<=R.width-Z&&it>=0&&it<=R.height-j){let Ht=wt.getBoundFramebuffer(z.READ_FRAMEBUFFER);wt.bindFramebuffer(z.READ_FRAMEBUFFER,Pt);let qt=R.textures[Tt],le=qt.format,E=qt.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Tt);let D=Os(qt);if(D.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(D.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let G=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,G),z.bufferData(z.PIXEL_PACK_BUFFER,At.byteLength,z.STREAM_READ),z.readPixels(O,it,Z,j,yt.convert(le),yt.convert(E),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),wt.bindFramebuffer(z.READ_FRAMEBUFFER,Ht);let X=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await af(z,X,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,G),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,At),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(G),z.deleteSync(X),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,O=null,it=0){let Z=Math.pow(2,-it),j=Math.floor(R.image.width*Z),At=Math.floor(R.image.height*Z),Ft=O!==null?O.x:0,Tt=O!==null?O.y:0;te.setTexture2D(R,0),wt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,it,0,0,Ft,Tt,j,At),wt.unbindTexture()},this.copyTextureToTexture=function(R,O,it=null,Z=null,j=0,At=0){let Ft,Tt,Pt,Ht,qt,le,E,D,G,X=R.isCompressedTexture?R.mipmaps[At]:R.image;if(it!==null)Ft=it.max.x-it.min.x,Tt=it.max.y-it.min.y,Pt=it.isBox3?it.max.z-it.min.z:1,Ht=it.min.x,qt=it.min.y,le=it.isBox3?it.min.z:0;else{let he=Math.pow(2,-j);Ft=Math.floor(R.width*he),Tt=Math.floor(R.height*he),R.isDataArrayTexture?Pt=X.depth:R.isData3DTexture?Pt=Math.floor(X.depth*he):Pt=1,Ht=0,qt=0,le=0}Z!==null?(E=Z.x,D=Z.y,G=Z.z):(E=0,D=0,G=0);let q=yt.convert(O.format),st=yt.convert(O.type),Q;O.isData3DTexture?(te.setTexture3D(O,0),Q=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(te.setTexture2DArray(O,0),Q=z.TEXTURE_2D_ARRAY):(te.setTexture2D(O,0),Q=z.TEXTURE_2D),wt.activeTexture(z.TEXTURE0),wt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),wt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),wt.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let gt=wt.getParameter(z.UNPACK_ROW_LENGTH),ht=wt.getParameter(z.UNPACK_IMAGE_HEIGHT),kt=wt.getParameter(z.UNPACK_SKIP_PIXELS),Zt=wt.getParameter(z.UNPACK_SKIP_ROWS),Re=wt.getParameter(z.UNPACK_SKIP_IMAGES);wt.pixelStorei(z.UNPACK_ROW_LENGTH,X.width),wt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,X.height),wt.pixelStorei(z.UNPACK_SKIP_PIXELS,Ht),wt.pixelStorei(z.UNPACK_SKIP_ROWS,qt),wt.pixelStorei(z.UNPACK_SKIP_IMAGES,le);let Ie=R.isDataArrayTexture||R.isData3DTexture,Ln=O.isDataArrayTexture||O.isData3DTexture;if(R.isDepthTexture){let he=Yt.get(R),ze=Yt.get(O),tn=Yt.get(he.__renderTarget),Se=Yt.get(ze.__renderTarget);wt.bindFramebuffer(z.READ_FRAMEBUFFER,tn.__webglFramebuffer),wt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Fe=0;Fe<Pt;Fe++)Ie&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Yt.get(R).__webglTexture,j,le+Fe),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Yt.get(O).__webglTexture,At,G+Fe)),z.blitFramebuffer(Ht,qt,Ht+Ft,qt+Tt,E,D,E+Ft,D+Tt,z.DEPTH_BUFFER_BIT,z.NEAREST);wt.bindFramebuffer(z.READ_FRAMEBUFFER,null),wt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(j!==0||R.isRenderTargetTexture||Yt.has(R)){let he=Yt.get(R),ze=Yt.get(O);wt.bindFramebuffer(z.READ_FRAMEBUFFER,B),wt.bindFramebuffer(z.DRAW_FRAMEBUFFER,$);for(let tn=0;tn<Pt;tn++)Ie?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,he.__webglTexture,j,le+tn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,he.__webglTexture,j),Ln?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ze.__webglTexture,At,G+tn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ze.__webglTexture,At),j!==0?z.blitFramebuffer(Ht,qt,Ht+Ft,qt+Tt,E,D,E+Ft,D+Tt,z.COLOR_BUFFER_BIT,z.NEAREST):Ln?z.copyTexSubImage3D(Q,At,E,D,G+tn,Ht,qt,Ft,Tt):z.copyTexSubImage2D(Q,At,E,D,Ht,qt,Ft,Tt);wt.bindFramebuffer(z.READ_FRAMEBUFFER,null),wt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ln?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(Q,At,E,D,G,Ft,Tt,Pt,q,st,X.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Q,At,E,D,G,X.width,X.height,Pt,q,X.data):z.texSubImage3D(Q,At,E,D,G,Ft,Tt,Pt,q,st,X):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,At,E,D,Ft,Tt,q,st,X.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,At,E,D,X.width,X.height,q,X.data):z.texSubImage2D(z.TEXTURE_2D,At,E,D,Ft,Tt,q,st,X);wt.pixelStorei(z.UNPACK_ROW_LENGTH,gt),wt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ht),wt.pixelStorei(z.UNPACK_SKIP_PIXELS,kt),wt.pixelStorei(z.UNPACK_SKIP_ROWS,Zt),wt.pixelStorei(z.UNPACK_SKIP_IMAGES,Re),At===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(Q),wt.unbindTexture()},this.initRenderTarget=function(R){Yt.get(R).__webglFramebuffer===void 0&&te.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?te.setTextureCube(R,0):R.isData3DTexture?te.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?te.setTexture2DArray(R,0):te.setTexture2D(R,0),wt.unbindTexture()},this.resetState=function(){et=0,J=0,ut=null,wt.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var Bp=am(Jf(),1);var lc=.016666666666666666,Kf=30,Ge=["#ff6b5e","#5bc0f8","#ffd84d","#5fe3a1","#b79cff","#ff9f45","#ff8ac9","#f4f1e8","#2fd3c9","#c5ec4b"],Qf=["Coral","Sky","Lemon","Mint","Lilac","Orange","Pink","White","Teal","Lime"],jf=[1,3,5,10],tp=[0,4,6,8,10];var ep=["country","town","forest","coast","hills"],cc={country:"Countryside",town:"Old town",forest:"Forest",coast:"Coast",hills:"Mountains"},FS=6.5+1.7,Ss=1,wr=2,Yi=4,np=128;var hc=82,nu=22,iu=.0042,su=24,ip=800,Nv=ip/hc**3,Uv=14,Fv=1.05,eu=(n,t,e)=>n<t?t:n>e?e:n;function ru(n){return{id:n,x:0,z:0,y:0,yaw:0,vx:0,vz:0,r:0,steer:0,i:0,f:0,d:0,slope:0,speed:0,flags:0,hit:0,prog:0,pi:0}}function bs(n,t,e){let i=n.n,s=0,r=0,a=1e12,o=e?0:t.i-7,l=e?i-1:t.i+7;for(let S=o;S<=l;S++){let g=(S+i)%i,x=(g+1)%i,p=n.x[g],b=n.z[g],y=n.x[x]-p,w=n.z[x]-b,v=eu(((t.x-p)*y+(t.z-b)*w)/(y*y+w*w||1),0,1),m=t.x-p-y*v,M=t.z-b-w*v,T=m*m+M*M;T<a&&(a=T,s=g,r=v)}let c=(s+1)%i,u=n.tx[s]*(1-r)+n.tx[c]*r,f=n.tz[s]*(1-r)+n.tz[c]*r,h=Math.hypot(u,f)||1;u/=h,f/=h;let d=t.x-(n.x[s]+(n.x[c]-n.x[s])*r),_=t.z-(n.z[s]+(n.z[c]-n.z[s])*r);t.i=s,t.f=r,t.cx=u,t.cz=f,t.d=-d*f+_*u,t.y=n.h[s]+(n.h[c]-n.h[s])*r,t.slope=(n.h[c]-n.h[s])/n.ds,t.dist=Math.sqrt(a)}function sp(n,t){let e=(t.i+t.f)*n.ds,i=e-t.pi,s=n.len;i>s/2&&(i-=s),i<-s/2&&(i+=s);let r=Math.floor(t.prog/s);return t.pi=e,t.prog+=i,Math.floor(t.prog/s)>r&&t.prog>=s?1:0}function rp(n,t,e){let i=9+e*8,s=n.n,r=(Math.round(-i/n.ds)%s+s)%s,a=e%2?2.6:-2.6;t.x=n.x[r]-n.tz[r]*a,t.z=n.z[r]+n.tx[r]*a,t.yaw=Math.atan2(n.tx[r],n.tz[r]),t.vx=t.vz=t.r=t.steer=t.speed=t.hit=0,t.i=r,bs(n,t),t.pi=(t.i+t.f)*n.ds,t.prog=t.pi-n.len}function ap(n,t){let e=t.i;t.x=n.x[e],t.z=n.z[e],t.yaw=Math.atan2(n.tx[e],n.tz[e]),t.vx=n.tx[e]*8,t.vz=n.tz[e]*8,t.r=0,bs(n,t)}function op(n,t,e,i,s=0){let r=Math.abs(t.d)>6.5+.5,a=r?.52:1,o=eu(e.steer,-1,1),l=(Math.abs(o)<Math.abs(t.steer)||o*t.steer<0?9:5.2)*i;t.steer+=eu(o-t.steer,-l,l);let c=Math.sin(t.yaw),u=Math.cos(t.yaw),f=t.vx*c+t.vz*u,h=-t.vx*u+t.vz*c,d=e.brake,_=(nu+iu*f*f)*a*(1-.16*d),S=-t.steer*Math.sign(f||1)*Math.min(Math.abs(f)/7.5,_*1.03/Math.max(Math.abs(f),1));t.r+=(S-t.r)*Math.min(1,11*i),t.yaw+=t.r*i;let g=0;e.throttle>0&&!d?g+=e.throttle*Math.min(Uv*a,ip*(1+s*.22)/Math.max(f,1)):f>1&&(g-=1.8),g-=Nv*(1-s*.2)*f*Math.abs(f)+t.slope*6*(c*t.cx+u*t.cz)+(r?.17*f:0),d&&(f>.6?g-=(su+.003*f*f)*a*d:g-=f>-7?7*d:0),c=Math.sin(t.yaw),u=Math.cos(t.yaw),f=t.vx*c+t.vz*u,h=-t.vx*u+t.vz*c;let x=f+g*i;d&&f>0&&x<0?f=0:f=x,!e.throttle&&!d&&Math.abs(f)<.4&&(f=0);let p=_*1.12*i;h=Math.abs(h)<=p?0:h-Math.sign(h)*p,t.vx=c*f-u*h,t.vz=u*f+c*h,t.x+=t.vx*i,t.z+=t.vz*i,bs(n,t),t.hit=0;let b=t.d>0,y=(b?n.lr[t.i]:n.ll[t.i])-Fv,w=Math.abs(t.d)-y;if(w>0){let v=b?-t.cz:t.cz,m=b?t.cx:-t.cx,M=t.vx*v+t.vz*m;if(t.x-=v*w,t.z-=m*w,t.d-=b?w:-w,M>0){t.vx-=v*M*1.25,t.vz-=m*M*1.25;let T=1-Math.min(.35,M*.022);t.vx*=T,t.vz*=T,t.hit=M;let C=Math.sin(t.yaw)*t.cx+Math.cos(t.yaw)*t.cz,L=Math.atan2(t.cx*Math.sign(C||1),t.cz*Math.sign(C||1))-t.yaw;L=Math.atan2(Math.sin(L),Math.cos(L)),t.yaw+=L*Math.min(1,.05+M*.02)}}t.speed=f,t.flags=(d>.2?Ss:0)|(Math.abs(h)>1.6||d>.8&&f>25?wr:0)|(r?Yi:0)}function lp(n,t,e){let i=n.x-t.x,s=n.z-t.z;if(i*i+s*s>36||Math.abs(n.y-t.y)>3)return 0;let r=Math.sin(n.yaw)*1.35,a=Math.cos(n.yaw)*1.35,o=Math.sin(t.yaw)*1.35,l=Math.cos(t.yaw)*1.35,c=0;for(let u=-1;u<=1;u+=2)for(let f=-1;f<=1;f+=2){let h=n.x+r*u-t.x-o*f,d=n.z+a*u-t.z-l*f,_=Math.hypot(h,d);if(_<2.05&&_>.001){let S=h/_,g=d/_,x=(2.05-_)*e*.7;n.x+=S*x,n.z+=g*x;let p=(n.vx-t.vx)*S+(n.vz-t.vz)*g;p<0&&(n.vx-=S*p*.62,n.vz-=g*p*.62,c=Math.max(c,-p))}}return c}function cp(n,t){let e=0;if(n.speed<30)return 0;let i=Math.sin(n.yaw),s=Math.cos(n.yaw);for(let r of t){if(r===n||Math.abs(n.y-r.y)>3)continue;let a=r.x-n.x,o=r.z-n.z,l=a*i+o*s;l>4&&l<38&&Math.abs(a*s-o*i)<1.8&&(e=Math.max(e,1-(l-4)/34))}return e}function hp(n,t,e){let i=t.i+t.f+Math.max(0,t.speed)*e/n.ds,s=Math.floor(i);return n.v[s%n.n]+(n.v[(s+1)%n.n]-n.v[s%n.n])*(i-s)}var Ov=17,Tr=3,$i=6.5*2+4.5,up=7,dp=.095,dn=(n,t)=>(n%t+t)%t;function Er(n,t){let e=n.length,i=[0];for(let l=0;l<e;l++){let c=n[l],u=n[(l+1)%e];i.push(i[l]+Math.hypot(u[0]-c[0],u[1]-c[1]))}let s=i[e],r=Math.min(5e3,Math.max(12,Math.round(s/t)||12)),a=[],o=0;for(let l=0;l<r;l++){let c=l/r*s;for(;o<e-1&&i[o+1]<c;)o++;let u=n[o],f=n[(o+1)%e],h=(c-i[o])/(i[o+1]-i[o]||1);a.push([u[0]+(f[0]-u[0])*h,u[1]+(f[1]-u[1])*h])}return a}var au=n=>{let t=0;for(let e=0;e<n.length;e++){let i=n[(e+1)%n.length];t+=Math.hypot(i[0]-n[e][0],i[1]-n[e][1])}return t};function ou(n,t){let e=n.length;for(let i=0;i<t;i++){let s=n.map(r=>[r[0],r[1]]);for(let r=0;r<e;r++){let a=s[(r+e-1)%e],o=s[(r+1)%e];n[r][0]=s[r][0]*.5+(a[0]+o[0])*.25,n[r][1]=s[r][1]*.5+(a[1]+o[1])*.25}}return n}function cu(n){let t=n.length,e=new Float32Array(t);for(let i=0;i<t;i++){let s=n[(i+t-1)%t],r=n[i],a=n[(i+1)%t],o=r[0]-s[0],l=r[1]-s[1],c=a[0]-r[0],u=a[1]-r[1];e[i]=Math.atan2(o*u-l*c,o*c+l*u)/((Math.hypot(o,l)+Math.hypot(c,u))/2||1)}return e}function lu(n,t){for(let e=0;e<14;e++){let i=0;for(let s=0;s<25;s++){let r=cu(n),a=n.length,o=0,l=new Map;for(let c=0;c<a;c++)if(Math.abs(r[c])>1/Ov){o++;for(let u=-2;u<=2;u++){let f=dn(c+u,a),h=n[(f+a-1)%a],d=n[(f+1)%a];l.set(f,[(h[0]+d[0])/2-n[f][0],(h[1]+d[1])/2-n[f][1]])}}for(let[c,[u,f]]of l)n[c][0]+=u*.8,n[c][1]+=f*.8;if(i=o,!o)break}if(n=Er(n,t),!i)break}return n}function uc(n){let t=n.length,e=[];for(let i=0;i<t;i++){let s=n[i],r=n[(i+1)%t],a=r[0]-s[0],o=r[1]-s[1];for(let l=i+2;l<t;l++){if(i===0&&l===t-1)continue;let c=n[l];if(Math.abs(c[0]-s[0])>14||Math.abs(c[1]-s[1])>14)continue;let u=n[(l+1)%t],f=u[0]-c[0],h=u[1]-c[1],d=a*h-o*f;if(!d)continue;let _=((c[0]-s[0])*h-(c[1]-s[1])*f)/d,S=((c[0]-s[0])*o-(c[1]-s[1])*a)/d;_>=0&&_<1&&S>=0&&S<1&&e.push({i,j:l,sin:Math.abs(d)/(Math.hypot(a,o)*Math.hypot(f,h)),x:s[0]+a*_,y:s[1]+o*_})}}return e}var ka=(n,t,e)=>{let i=Math.abs(n-t);return Math.min(i,e-i)};function Bv(n,t,e,i,s){for(let r of e){let a=($i*1.35/Math.max(.3,r.sin)+8)/s;if(ka(n,r.i,i)<a&&ka(t,r.j,i)<a||ka(n,r.j,i)<a&&ka(t,r.i,i)<a)return!0}return!1}function fp(n,t,e,i){let s=n.length,r=Math.ceil(62/t),a=null;for(let o=0;o<s;o++)for(let l=o+r;l<s;l++){if(s-(l-o)<r)continue;let c=n[l][0]-n[o][0],u=n[l][1]-n[o][1];if(c>$i||c<-$i||u>$i||u<-$i)continue;let f=Math.hypot(c,u);if(!(f>=$i||Bv(o,l,e,s,t))&&((!a||f<a.d)&&(a={d:f,x:(n[o][0]+n[l][0])/2,y:(n[o][1]+n[l][1])/2}),i)){let h=($i+.6-f)*.22/(f||1);n[o][0]-=c*h,n[o][1]-=u*h,n[l][0]+=c*h,n[l][1]+=u*h}}return a}function kv(n,t,e){let i=n.length;if(!t.length)return new Float32Array(i);let s=t.map(o=>{let l=Math.ceil(((6.5+3)/Math.max(.3,o.sin)+9)/e),c=[],u=[];for(let f=-l;f<=l;f++)c.push(dn(o.i+f,i)),u.push(dn(o.j+f,i));return[c,u]}),r=null,a=1e9;for(let o=0;o<1<<t.length;o++){let l=new Float32Array(i),c=!1;for(let f=0;f<24;f++){let h=!1;if(s.forEach((d,_)=>{let[S,g]=o>>_&1?d:[d[1],d[0]],x=0;for(let p of g)l[p]>x&&(x=l[p]);for(let p of S)l[p]<x+up-.01&&(l[p]=x+up,h=!0)}),!h){c=!0;break}for(let d=0;d<2;d++){for(let _=0;_<i;_++){let S=l[dn(_-1,i)]-dp*e;l[_]<S&&(l[_]=S)}for(let _=i-1;_>=0;_--){let S=l[(_+1)%i]-dp*e;l[_]<S&&(l[_]=S)}}}let u=Math.max(...l);c&&u<a&&(a=u,r=l)}if(!r||a>24)return null;for(let o=0;o<14;o++){let l=r.slice();for(let c=0;c<i;c++)r[c]=(l[dn(c-1,i)]+l[c]*2+l[(c+1)%i])/4}for(let o of t)if(Math.abs(r[o.i]-r[o.j])<5.4)return null;return r}function za(n,t=!1,e=0){let i=[];for(let h of n)(!i.length||Math.hypot(h[0]-i[i.length-1][0],h[1]-i[i.length-1][1])>1e-6)&&i.push([+h[0],+h[1]]);if(i.length<8)return{ok:!1,msg:"Too short. Draw one big loop."};let s=1e9,r=1e9,a=-1e9,o=-1e9;for(let[h,d]of i)s=Math.min(s,h),r=Math.min(r,d),a=Math.max(a,h),o=Math.max(o,d);let l=Math.hypot(a-s,o-r);if(!(l>0))return{ok:!1,msg:"Too short. Draw one big loop."};let c=(s+a)/2,u=(r+o)/2,f=null;for(let h of[900,1120,1380]){let d=h/l,_=6,S=v=>({x:v.x/d+c,y:v.y/d+u}),g=Er(i.map(v=>[(v[0]-c)*d,(v[1]-u)*d]),_);if(g=ou(g,5),g=lu(g,_),!(au(g)>=620))return{ok:!1,msg:"That loop is too thin to drive. Give it some room."};if(au(g)>6200){f??(f={ok:!1,msg:"Too much scribble. Keep it to one loop."});break}let x=uc(g);if(x.length>5){f={ok:!1,msg:"Too many crossings. Five bridges is the limit.",at:S(x[5])};break}for(let v=0;v<60&&fp(g,_,x,!0);v++)ou(g,1),v%6===5&&(g=lu(Er(g,_),_),x=uc(g));if(g=lu(Er(g,_),_),g=ou(Er(g,Tr),4),g=Er(g,Tr),x=uc(g),!(au(g)>=560))return{ok:!1,msg:"That loop is too thin to drive. Give it some room."};let p=x.find(v=>v.sin<.42);if(p){f={ok:!1,msg:"This crossing is too shallow for a bridge. Cross at a wider angle.",at:S(p)};continue}let b=fp(g,Tr,x,!1);if(b&&b.d<$i-2.2){f={ok:!1,msg:"Two bits of track are touching here. Leave a gap.",at:S(b)};continue}t&&(g.reverse(),x=uc(g));let y=kv(g,x,Tr);if(!y){f={ok:!1,msg:"These crossings are too close together for bridges.",at:S(x[0])};continue}return{ok:!0,track:zv(g,y,x.length,e),map:(v,m)=>[v/d+c,m/d+u]}}return f}function zv(n,t,e,i){let s=n.length,r=cu(n);for(let p=0;p<6;p++){let b=r.slice();for(let y=0;y<s;y++)r[y]=(b[dn(y-1,s)]+2*b[y]+b[(y+1)%s])/4}let a=0,o=-1;for(let p=0;p<s;p++){let b=0;for(;b<s&&Math.abs(r[(p+b)%s])<.0045&&t[(p+b)%s]<.3;)b++;b>o&&(o=b,a=p)}let l=dn(a+Math.round(Math.min(Math.max(o*.45,Math.min(30,o*.8)),48)),s),c=!0,u=Math.round(o*Tr),f=l;if(i){l=dn(l+Math.round(i*s),s);for(let p=-30;p<6;p++){let b=dn(l+p,s);(t[b]>.5||Math.abs(r[b])>1/70)&&(c=!1)}c||(l=f)}let h=p=>Array.from({length:s},(b,y)=>p[(y+l)%s]);n=h(n),t=h(t),r=h(r);let d=[],_=[];for(let p=0;p<s;p++){let b=n[dn(p-1,s)],y=n[(p+1)%s],w=Math.hypot(y[0]-b[0],y[1]-b[1]),v=-(y[1]-b[1])/w,m=(y[0]-b[0])/w,M=t[p]>.8?6.5+1.3:6.5+6.5,T=M,C=M;for(let I=0;I<s;I++){if(ka(p,I,s)*Tr<45||Math.abs(t[p]-t[I])>4.5)continue;let L=n[I][0]-n[p][0],N=n[I][1]-n[p][1];if(Math.abs(L)>30||Math.abs(N)>30)continue;let B=Math.hypot(L,N),$=L*v+N*m,et=Math.max(6.5+.9,B/2-.8);$>0?T=Math.min(T,et):C=Math.min(C,et)}_.push(T),d.push(C)}let S=p=>{let b=p.map((y,w)=>{let v=99;for(let m=-5;m<=5;m++)v=Math.min(v,p[dn(w+m,s)]);return v});for(let y=0;y<6;y++)b=b.map((w,v)=>(b[dn(v-1,s)]+2*w+b[(v+1)%s])/4);return b},g=[];for(let p=0;p<s;){let b=Math.abs(r[p])>.007692307692307693?Math.sign(r[p]):0;if(!b){p++;continue}let y=p,w=p;for(;y<s&&Math.sign(r[y])===b&&Math.abs(r[y])>1/130;)Math.abs(r[y])>Math.abs(r[w])&&(w=y),y++;y-p>5&&g.push([w,b]),p=y}let x=p=>p.map(b=>Math.round(b*100)/100);return hu({x:x(n.map(p=>p[0])),z:x(n.map(p=>p[1])),h:x(t),ll:x(S(d)),lr:x(S(_)),cn:g,straight:u,bridges:e,startOk:c})}function hu(n){let t=n.x.length,e=0;n.n=t,n.tx=new Float32Array(t),n.tz=new Float32Array(t);for(let h=0;h<t;h++){let d=dn(h-1,t),_=(h+1)%t,S=n.x[_]-n.x[d],g=n.z[_]-n.z[d],x=Math.hypot(S,g)||1;n.tx[h]=S/x,n.tz[h]=g/x,e+=Math.hypot(n.x[_]-n.x[h],n.z[_]-n.z[h])}n.len=e,n.ds=e/t;let i=new Float32Array(t),s=h=>n.x[h]-n.tz[h]*i[h],r=h=>n.z[h]+n.tx[h]*i[h],a=6.5-1.7;for(let[h,d]of[[14,60],[8,80],[4,90],[2,60],[1,40]])for(let _=0;_<d;_++)for(let S=0;S<t;S++){let g=dn(S-h,t),x=(S+h)%t,p=(s(g)+s(x))/2-s(S),b=(r(g)+r(x))/2-r(S);i[S]=Math.max(-a,Math.min(a,i[S]+(-p*n.tz[S]+b*n.tx[S])*.7))}for(let h=0;h<6;h++){let d=i.slice();for(let _=0;_<t;_++)i[_]=(d[dn(_-1,t)]+2*d[_]+d[(_+1)%t])/4}n.line=i;let o=Array.from({length:t},(h,d)=>[s(d),r(d)]),l=new Float32Array(t),c=h=>{let d=o[(h+1)%t];return Math.hypot(d[0]-o[h][0],d[1]-o[h][1])},u=cu(o);for(let h=0;h<4;h++){let d=u.slice();for(let _=0;_<t;_++)u[_]=(d[dn(_-1,t)]+2*d[_]+d[(_+1)%t])/4}for(let h=0;h<t;h++){let d=1/Math.max(1e-5,Math.abs(u[h])),_=1-iu*.9*d;l[h]=_<=0?hc:Math.min(hc,Math.sqrt(nu*.9*d/_))}let f=l.slice();n.brake=new Uint8Array(t);for(let h=0;h<2;h++)for(let d=t-1;d>=0;d--){let _=Math.sqrt(l[(d+1)%t]**2+2*su*.82*c(d));_<l[d]&&(l[d]=_)}for(let h=0;h<t;h++){let d=l[(h+1)%t];n.brake[h]=l[h]<f[h]-1&&d<l[h]-.15?1:0}n.v=l,n.corners=n.cn.length,n.trap=Math.round(t*.12);{let h=0;for(let d=Math.round(20/n.ds);d<t;d++)n.brake[(d+1)%t]&&!n.brake[d]&&l[d]>h+.5&&(h=l[d],n.trap=(d-3+t)%t)}return n}var dc=class{constructor(t){this.on=t,this.samples=[],this.offset=0,this.rtt=0,this.open=!1,this.stop=!1}connect(t){this.hello=t,this.stop=!1,clearTimeout(this.swapT);let e=this.ws=this.dial(),i=!1;e.onopen=()=>{i=!0,this.open=!0,this.samples=[],this.send({t:"hello",...this.hello()}),this.sync(),this.on({t:"open"})},this.listen(e),e.onclose=()=>this.lost(e,i),clearInterval(this.timer),this.timer=setInterval(()=>this.ping(),1e3)}dial(){let t=new WebSocket((document.querySelector("meta[name=chalk-server]")?.content||`${location.protocol==="https:"?"wss":"ws"}://${location.host}`)+"/ws");return t.binaryType="arraybuffer",t}sync(){for(let t=0;t<6;t++)setTimeout(()=>this.ping(),t*90)}lost(t,e){this.ws===t&&(this.open=!1,this.stop||(this.on({t:"down"}),setTimeout(()=>{this.ws===t&&!this.stop&&this.connect(this.hello)},e?150:1200)))}listen(t){t.onmessage=e=>{if(this.ws!==t)return;if(typeof e.data!="string")return this.on({t:"snap",v:new DataView(e.data)});let i=JSON.parse(e.data);if(i.t==="pong"){let s=performance.now(),r=s-i.c;this.samples.push({rtt:r,off:i.s-(s-r/2)}),this.samples.length>12&&this.samples.shift();let a=this.samples.reduce((o,l)=>l.rtt<o.rtt?l:o);this.offset=a.off,this.rtt=r;return}i.t==="hi"&&(this.inst=i.inst,i.life&&this.plan(i.life*1e3-35e3)),this.on(i)}}plan(t){clearTimeout(this.swapT),this.swapT=setTimeout(()=>this.swap(),t)}swap(){let t=this.ws;if(this.stop||t?.readyState!==1)return;let e=this.dial(),i=()=>{this.ws===t&&(e.onmessage=e.onclose=null,e.close(),this.plan(4e3))},s=setTimeout(i,6e3);e.onclose=()=>{clearTimeout(s),i()},e.onopen=()=>e.send('{"t":"probe"}'),e.onmessage=r=>{let a;try{a=JSON.parse(r.data)}catch{return}if(a.t==="inst"){if(clearTimeout(s),a.inst!==this.inst||this.ws!==t)return i();t.onclose=null,this.ws=e,this.listen(e),e.onclose=()=>this.lost(e,!0),this.send({t:"hello",swap:!0,...this.hello()})}}}retry(){let t=this.ws;this.ws=null,t.onclose=null,t.close(),this.open=!1,setTimeout(()=>{!this.stop&&!this.ws&&this.connect(this.hello)},400)}ping(){this.ws?.readyState===1&&this.ws.send(`{"t":"ping","c":${performance.now()}}`)}send(t){this.ws?.readyState===1&&this.ws.send(JSON.stringify(t))}raw(t){this.ws?.readyState===1&&this.ws.bufferedAmount<4e3&&this.ws.send(t)}now(){return performance.now()+this.offset}};var gu={};sm(gu,{beep:()=>Ji,engines:()=>mc,gear:()=>pc,music:()=>Pi,muted:()=>fu,probe:()=>Wv,quiet:()=>Va,scratch:()=>Wa,setMusic:()=>vc,setMuted:()=>fc,sleep:()=>_c,tap:()=>mu,thud:()=>xc,tune:()=>pu,tyres:()=>gc,unlock:()=>Ii});var Wt=null,Ci,ws,pp=[],fu=!1;function Ii(){if(Wt){Wt.state!=="running"&&Wt.resume().catch(()=>{});return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Wt=new n,Ci=Wt.createGain(),Ci.gain.value=fu?0:.5;let t=Wt.createDynamicsCompressor();Ci.connect(t),t.connect(Wt.destination);let e=Wt.createBuffer(1,Wt.sampleRate,Wt.sampleRate),i=e.getChannelData(0);for(let s=0;s<i.length;s++)i[s]=Math.random()*2-1;ws=Wt.createBufferSource(),ws.buffer=e,ws.loop=!0,ws.start();for(let s=0;s<3;s++){let r=Wt.createBiquadFilter(),a=Wt.createGain(),o=Wt.createOscillator(),l=Wt.createOscillator(),c=Wt.createGain();r.type="lowpass",r.Q.value=1.2,a.gain.value=0,o.type="sawtooth",l.type="square",c.gain.value=.35,o.connect(r),l.connect(c),c.connect(r),r.connect(a),a.connect(Ci),o.start(),l.start(),pp.push({f:r,g:a,a:o,s:l})}mp=uu(1500,3),gp=uu(500,.6),Es=uu(3400,.9),Wt.resume?.().catch(()=>{}),Gv()}var mp,gp,Es;function uu(n,t){let e=Wt.createBiquadFilter(),i=Wt.createGain();return e.type="bandpass",e.frequency.value=n,e.Q.value=t,i.gain.value=0,ws.connect(e),e.connect(i),i.connect(Ci),{f:e,g:i}}function fc(n){fu=n,Wt&&Ci.gain.setTargetAtTime(n?0:.5,Wt.currentTime,.03)}function pc(n){n=Math.max(0,n);let t=Math.min(7,Math.floor(n/11)),e=t*11;return{n:t+1,rpm:t>=7?.55+Math.min(.45,(n-77)/14):(t?.5:.15)+(t?.5:.85)*(n-e)/11}}function mc(n){if(!Wt)return;let t=Wt.currentTime;for(let e=0;e<3;e++){let i=pp[e],s=n[e];if(!s){i.g.gain.setTargetAtTime(0,t,.08);continue}let r=62+pc(s.u).rpm*205;i.a.frequency.setTargetAtTime(r,t,.025),i.s.frequency.setTargetAtTime(r*.5,t,.025),i.f.frequency.setTargetAtTime(500+r*(s.gas?7:3),t,.05),i.g.gain.setTargetAtTime(s.vol*(s.gas?.15:.09),t,.05)}}function gc(n,t){if(!Wt)return;let e=Wt.currentTime;mp.g.gain.setTargetAtTime(n*.16,e,.05),gp.g.gain.setTargetAtTime(Math.min(.09,t*.0011),e,.1)}function Va(){Wt&&(mc([]),gc(0,0))}function Ji(n=440,t=.16,e=.3,i="square"){if(!Wt)return;let s=Wt.createOscillator(),r=Wt.createGain(),a=Wt.currentTime;s.type=i,s.frequency.value=n,r.gain.setValueAtTime(e,a),r.gain.exponentialRampToValueAtTime(.001,a+t),s.connect(r),r.connect(Ci),s.start(),s.stop(a+t)}function xc(n){if(!Wt)return;let t=Wt.createBiquadFilter(),e=Wt.createGain(),i=Wt.currentTime;t.type="lowpass",t.frequency.value=420,e.gain.setValueAtTime(Math.min(.8,n*.06),i),e.gain.exponentialRampToValueAtTime(.001,i+.22),ws.connect(t),t.connect(e),e.connect(Ci),setTimeout(()=>{ws.disconnect(t),e.disconnect()},260)}function pu(){[523,659,784,1047].forEach((n,t)=>setTimeout(()=>Ji(n,.3,.2,"triangle"),t*110))}function _c(n){Wt&&(n?Wt.suspend():Wt.resume())?.catch?.(()=>{})}function Wa(n){Wt&&(Es.g.gain.setTargetAtTime(Math.min(.32,n*.02),Wt.currentTime,.02),Es.f.frequency.setTargetAtTime(2600+Math.min(2200,n*60),Wt.currentTime,.04))}function mu(){if(!Wt)return;let n=Wt.currentTime;Es.g.gain.cancelScheduledValues(n),Es.g.gain.setValueAtTime(.22,n),Es.g.gain.exponentialRampToValueAtTime(.001,n+.07),Es.g.gain.setValueAtTime(0,n+.08)}var Hv=7680/148,du=.5,Ha=null,Ga=[],Zi,Ar,Rr,Cr="off",xp=!0;async function Gv(){Zi=Wt.createGain(),Ar=Wt.createGain(),Rr=Wt.createGain(),Ar.gain.value=Rr.gain.value=0,Zi.gain.value=xp?1:0,Ar.connect(Zi),Rr.connect(Zi),Zi.connect(Ci);try{Ha=await Promise.all(["theme-calm.mp3","theme-drive.mp3"].map(async t=>{let e=await(await fetch(t)).arrayBuffer();return new Promise((i,s)=>Wt.decodeAudioData(e,i,s))}))}catch{return}let n=Cr;Cr="off",Pi(n)}function Vv(){for(let t of Ga)try{t.stop()}catch{}let n=Wt.currentTime+.03;Ga=Ha.map((t,e)=>{let i=Wt.createBufferSource();return i.buffer=t,i.loop=!0,i.loopStart=du,i.loopEnd=du+Hv,i.connect(e?Rr:Ar),i.start(n,du),i})}function Pi(n){if(n===Cr)return;let t=Cr;if(Cr=n,!Wt||!Ha)return;let e=Wt.currentTime,i=(o,l,c)=>{o.gain.cancelScheduledValues(e),o.gain.setTargetAtTime(l,e,c)};(n==="menu"&&t!=="race"&&t!=="last"&&t!=="results"||n==="race"&&t!=="last"||!Ga.length)&&Vv();let[s,r,a]={off:[0,0,.2],menu:[.62,0,.5],grid:[0,0,.5],race:[.3,.42,.02],last:[.33,.48,.1],results:[.6,.25,.6]}[n];i(Ar,s,a),i(Rr,r,a);for(let o of Ga)o.playbackRate.setTargetAtTime(n==="last"?1.075:1,e,.25)}function vc(n){xp=n,Wt&&Zi&&Zi.gain.setTargetAtTime(n?1:0,Wt.currentTime,.08)}var Wv=()=>({ready:!!Ha,mode:Cr,state:Wt?.state,calm:Ar?.gain.value,drive:Rr?.gain.value,rate:Ga[0]?.playbackRate.value,length:Ha?.[0].duration,bus:Zi,A:Wt});var xu={};function vu(n,t){if(!xu[t]){let e=document.createElement("canvas");e.width=e.height=96;let i=e.getContext("2d"),s=i.createImageData(96,96),r=parseInt(t.slice(1),16);for(let a=0;a<s.data.length;a+=4)s.data[a]=r>>16,s.data[a+1]=r>>8&255,s.data[a+2]=r&255,s.data[a+3]=Math.random()<.16?70:190+Math.random()*65;i.putImageData(s,0,0),xu[t]=e}return n.createPattern(xu[t],"repeat")}var Xa=(n,t,e)=>{n.beginPath(),t.forEach((i,s)=>s?n.lineTo(i[0],i[1]):n.moveTo(i[0],i[1])),e&&n.closePath()};function Pr(){let n="http://www.w3.org/2000/svg",t=document.createElementNS(n,"svg"),e=document.createElementNS(n,"use");return e.setAttribute("href","#car"),t.setAttribute("class","car"),t.setAttribute("viewBox","0 0 86 40"),t.setAttribute("aria-hidden","true"),t.append(e),t}var Ir=new Map;function qa(n){if(!Ir.has(n.id)){let t=za(n.pts,n.flip,n.start||0);Ir.set(n.id,t.ok?t.track:null),Ir.size>60&&Ir.delete(Ir.keys().next().value)}return Ir.get(n.id)}function yu(n,t,e,{color:i="#ffffff",w:s=4,full:r=!0,u:a=1,trace:o}={}){let l=t.n,c=[];for(let h=0;h<l;h+=2)c.push(e(h));if(n.save(),n.lineJoin=n.lineCap="round",r&&t.bridges){n.lineWidth=s*3,n.strokeStyle="rgba(255,255,255,.2)";for(let h=0;h<l;h++)t.h[h]>4&&(Xa(n,[e(h),e((h+1)%l)]),n.stroke())}n.strokeStyle=vu(n,i),n.lineWidth=s,Xa(n,c,!0),n.stroke(),o&&(n.strokeStyle="#ffd21f",n.lineWidth=s*.6,Xa(n,o),n.stroke());let u=h=>{let d=e((h-2+l)%l),_=e((h+2)%l),S=Math.hypot(_[0]-d[0],_[1]-d[1])||1;return[(_[0]-d[0])/S,(_[1]-d[1])/S]},f=(h,d,_,S)=>{let g=e(h),x=u(h);n.strokeStyle=S,n.lineWidth=_,n.lineCap="butt",n.beginPath(),n.moveTo(g[0]-x[1]*d,g[1]+x[0]*d),n.lineTo(g[0]+x[1]*d,g[1]-x[0]*d),n.stroke()};if(f(0,s*2.6,Math.max(3,s*1.3),"#ffd21f"),r){n.textAlign="center",n.textBaseline="middle";let h=e(0),d=u(0),_=[h[0]+d[1]*25*a,h[1]-d[0]*25*a];n.lineCap="round",n.strokeStyle="#ffd21f",n.lineWidth=2.5*a,n.beginPath(),n.moveTo(_[0]-d[0]*15*a,_[1]-d[1]*15*a),n.lineTo(_[0]+d[0]*15*a,_[1]+d[1]*15*a);for(let g of[-1,1])n.moveTo(_[0]+d[0]*15*a,_[1]+d[1]*15*a),n.lineTo(_[0]+d[0]*7*a-d[1]*6*a*g,_[1]+d[1]*7*a+d[0]*6*a*g);n.stroke();let S=t.cn.map(([g,x])=>{let p=e(g),b=u(g),y=24*a*-x;return[p[0]-b[1]*y,p[1]+b[0]*y]}).concat([_]);n.font=`600 ${15*a}px "Barlow Condensed",sans-serif`;for(let[g,x]of[[Math.round(l/3),"S1"],[Math.round(l*2/3),"S2"],[t.trap,"Trap"]]){let p=e(g),b=u(g);f(g,9*a,2*a,"#ffffff"),n.fillStyle="#cfe0ff";let y=T=>[p[0]+b[1]*T*a,p[1]-b[0]*T*a],w=T=>Math.min(...S.map(C=>Math.hypot(C[0]-T[0],C[1]-T[1]))),v=y(22),m=y(-22),M=w(v)>26*a||w(v)>=w(m)?v:m;n.fillText(x,M[0],M[1])}n.font=`700 ${16*a}px "Barlow Condensed",sans-serif`,t.cn.forEach(([g,x],p)=>{let b=e(g),y=u(g),w=24*a*-x,v=b[0]-y[1]*w,m=b[1]+y[0]*w;n.beginPath(),n.arc(v,m,12*a,0,7),n.fillStyle="#ffffff",n.fill(),n.fillStyle="#0c2a6b",n.fillText(p+1,v,m+a)})}n.restore()}function _p(n,t,e,i){let s=1e9,r=1e9,a=-1e9,o=-1e9;for(let c=0;c<n.n;c++)s=Math.min(s,n.x[c]),a=Math.max(a,n.x[c]),r=Math.min(r,n.z[c]),o=Math.max(o,n.z[c]);let l=Math.min((t-i*2)/(a-s),(e-i*2)/(o-r));return{k:l,x:t/2-(s+a)/2*l,y:e/2-(r+o)/2*l}}function Lr(n,t,e={}){let i=n.getBoundingClientRect(),s=e.size?1:Math.min(2,devicePixelRatio||1),r=e.size?e.size[0]:i.width,a=e.size?e.size[1]:i.height;if(r<4||a<4)return;n.width=r*s,n.height=a*s;let o=n.getContext("2d");o.scale(s,s);let l=e.u||Math.max(.62,Math.min(1.05,a/420)),c=_p(t,r,a,e.full===!1?r*.07:46*l);yu(o,t,u=>[t.x[u]*c.k+c.x,t.z[u]*c.k+c.y],{u:l,w:e.full===!1?Math.max(2.5,r/62):5*l,...e,trace:e.trace?.map(u=>[u[0]*c.k+c.x,u[1]*c.k+c.y])})}function _u(n,t){if(n.length<3)return n;let e=new Uint8Array(n.length);e[0]=e[n.length-1]=1;let i=[[0,n.length-1]];for(;i.length;){let[s,r]=i.pop(),[a,o]=n[s],l=n[r][0]-a,c=n[r][1]-o,u=Math.hypot(l,c),f=t,h=-1;for(let d=s+1;d<r;d++){let _=u?Math.abs((n[d][0]-a)*c-(n[d][1]-o)*l)/u:Math.hypot(n[d][0]-a,n[d][1]-o);_>f&&(f=_,h=d)}h>0&&(e[h]=1,i.push([s,h],[h,r]))}return n.filter((s,r)=>e[r])}var yc=class{constructor(t,e){this.cv=t,this.onChange=e,this.color="#ffffff",this.past=[],this.blank();let i=null,s="",r=o=>{let l=t.getBoundingClientRect();return[o.clientX-l.left,o.clientY-l.top]},a=(o,l,c)=>Math.hypot(o[0]-l[0],o[1]-l[1])<c;t.addEventListener("pointerdown",o=>{if(i!==null)return;o.preventDefault(),i=o.pointerId;try{t.setPointerCapture(i)}catch{}let l=r(o);if(this.res?.ok&&a(l,this.pt(0),30)){s="start",this.save();return}this.save(),s="draw",this.open&&a(l,this.raw[this.raw.length-1],34)?this.res=null:(this.blank(),this.raw=[l]),this.live=!0,this.open=!1,this.tell()}),t.addEventListener("pointermove",o=>{if(o.pointerId===i){if(s==="start"){let l=r(o),c=this.res.track,u=0,f=1e9;for(let S=0;S<c.n;S++){let g=this.pt(S),x=Math.hypot(g[0]-l[0],g[1]-l[1]);x<f&&(f=x,u=S)}let d=this.start+u/c.n;d>.5&&(d-=1),d<-.5&&(d+=1);let _=za(this.pts,this.flip,d);_.ok&&_.track.startOk?(this.start=d,this.res=_,this.note=""):this.note="The start line needs a flat, straight bit of track.",this.tell();return}for(let l of o.getCoalescedEvents?.().length?o.getCoalescedEvents():[o]){let c=r(l),u=this.raw[this.raw.length-1],f=Math.hypot(c[0]-u[0],c[1]-u[1]);f>2.5&&(this.raw.push(c),Wa(f),clearTimeout(this.hush),this.hush=setTimeout(()=>Wa(0),60))}this.queue()}});for(let o of["pointerup","pointercancel"])t.addEventListener(o,l=>{l.pointerId===i&&(i=null,this.live=!1,Wa(0),s==="draw"&&this.finish(!1))});addEventListener("resize",()=>{document.body.dataset.screen==="draw"&&this.size()}),t.addEventListener("keydown",o=>{let l=o.shiftKey?40:10,c={ArrowLeft:[-l,0],ArrowRight:[l,0],ArrowUp:[0,-l],ArrowDown:[0,l]}[o.key];if(this.cur||(this.cur=[this.w/2,this.h/2]),c)this.cur=[Math.max(0,Math.min(this.w,this.cur[0]+c[0])),Math.max(0,Math.min(this.h,this.cur[1]+c[1]))];else if(o.key===" ")this.keys||(this.save(),this.blank(),this.keys=[]),this.keys.push(this.cur.slice()),this.raw=Xv(this.keys);else if(o.key==="Enter"&&this.keys?.length>3)this.finish(!0),this.keys=null;else return;o.preventDefault(),this.paint()})}blank(){this.raw=[],this.res=null,this.pts=null,this.flip=!1,this.start=0,this.live=!1,this.open=!1,this.note="",this.keys=null}save(){this.past.push({raw:this.raw,res:this.res,pts:this.pts,flip:this.flip,start:this.start,open:this.open}),this.past.length>30&&this.past.shift()}undo(){let t=this.past.pop();t&&(this.blank(),Object.assign(this,t,{raw:t.raw.slice()}),this.tell())}clear(){!this.raw.length&&!this.pts||(this.save(),this.blank(),this.note="Cleared. Undo brings it back.",this.tell())}load(t){this.blank(),this.pts=t.pts,this.flip=t.flip,this.start=t.start||0,this.raw=[],this.check()}size(){let t=Math.min(2,devicePixelRatio||1),e=this.cv.getBoundingClientRect();this.cv.width=e.width*t,this.cv.height=e.height*t,this.g=this.cv.getContext("2d"),this.g.setTransform(t,0,0,t,0,0),this.w=e.width,this.h=e.height,this.paint()}queue(){this.q||(this.q=!0,requestAnimationFrame(()=>{this.q=!1,this.paint()}))}tell(){this.paint(),this.onChange(this)}finish(t){let e=this.raw[0],i=this.raw[this.raw.length-1];if(this.raw.length<10){let d=this.past.pop();return d&&Object.assign(this,d),this.tell()}let s=0;for(let d=1;d<this.raw.length;d++)s+=Math.hypot(this.raw[d][0]-this.raw[d-1][0],this.raw[d][1]-this.raw[d-1][1]);let r=Math.max(46,s*.07),a=-1,o=r;for(let d=Math.floor(this.raw.length*.7);d<this.raw.length;d++){let _=Math.hypot(this.raw[d][0]-e[0],this.raw[d][1]-e[1]);_<o&&(o=_,a=d)}if(a<0&&!t)return this.open=!0,this.note="Keep going from the ring, or close the loop.",this.tell();let l=a>0?this.raw.slice(0,a+1):this.raw,c=1e3/Math.max(this.w,this.h),u=l.map(d=>[d[0]*c,d[1]*c]),f=1.1,h=_u(u,f);for(;h.length>360;)h=_u(u,f*=1.5);this.pts=h.map(d=>[Math.round(d[0]),Math.round(d[1])]),this.flip=!1,this.start=0,this.open=!1,this.check()}check(){this.res=za(this.pts,this.flip,this.start),this.note=this.res.ok?this.res.track.bridges?`The track crosses itself, so it gets ${this.res.track.bridges>1?this.res.track.bridges+" bridges":"a bridge"}.`:"":this.res.msg,this.tell()}pt(t){let e=this.res.track,i=1e3/Math.max(this.w,this.h),s=this.res.map(e.x[t],e.z[t]);return[s[0]/i,s[1]/i]}paint(){let t=this.g;if(!t)return;t.clearRect(0,0,this.w,this.h),t.lineJoin=t.lineCap="round";let e=this.res,i=Math.max(.72,Math.min(1.1,this.h/620));if(e?.ok){yu(t,e.track,r=>this.pt(r),{u:i,w:5.5*i});let s=this.pt(0);t.strokeStyle="rgba(255,210,31,.55)",t.lineWidth=2,t.setLineDash([5,5]),t.beginPath(),t.arc(s[0],s[1],26,0,7),t.stroke(),t.setLineDash([])}else if(this.raw.length){t.strokeStyle=vu(t,"#ffffff"),t.lineWidth=6,Xa(t,this.raw,!!e),t.stroke();let s=this.raw[0],r=this.raw[this.raw.length-1];if(this.live||this.open){t.strokeStyle="#ffd21f",t.lineWidth=3;for(let a of this.open?[s,r]:[s])t.beginPath(),t.arc(a[0],a[1],15,0,7),t.stroke()}if(e?.at){let a=1e3/Math.max(this.w,this.h);t.strokeStyle="#ff5a6b",t.lineWidth=5,t.beginPath(),t.arc(e.at.x/a,e.at.y/a,28,0,7),t.stroke()}}if(this.keys)for(let s of this.keys)t.fillStyle="#ffd21f",t.beginPath(),t.arc(s[0],s[1],5,0,7),t.fill();if(this.cur&&document.activeElement===this.cv){let[s,r]=this.cur;t.strokeStyle="#ffd21f",t.lineWidth=2,t.beginPath(),t.moveTo(s-16,r),t.lineTo(s+16,r),t.moveTo(s,r-16),t.lineTo(s,r+16),t.stroke()}}};function Xv(n){if(n.length<3)return n;let t=[],e=n.length;for(let i=0;i<e;i++)for(let s=0;s<1;s+=.1){let[r,a,o,l]=[-1,0,1,2].map(c=>n[(i+c+e)%e]);t.push([0,1].map(c=>.5*(2*a[c]+(o[c]-r[c])*s+(2*r[c]-5*a[c]+4*o[c]-l[c])*s*s+(3*a[c]-r[c]-3*o[c]+l[c])*s**3)))}return t}var Mc=class{constructor(t,e){this.cv=t,this.t=qa(e),this.on=!1,this.cars=[0,2,3,4,1].map((i,s)=>({c:Ge[i],s:this.t.n-5-s*9})),addEventListener("resize",()=>this.on&&this.size())}run(t){if(t===this.on||(this.on=t,!t))return;this.still=matchMedia("(prefers-reduced-motion:reduce)").matches,this.T=this.still?9:0,this.size(),this.last=performance.now();let e=i=>{this.on&&(document.hidden||this.draw(i),this.still||requestAnimationFrame(e))};requestAnimationFrame(e),document.fonts?.ready.then(()=>{this.bg=null})}size(){let t=this.cv.getBoundingClientRect(),e=Math.min(2,devicePixelRatio||1);this.d=e,this.W=t.width,this.H=t.height,this.cv.width=t.width*e,this.cv.height=t.height*e,this.u=Math.max(.6,Math.min(1.15,Math.min(t.width/760,t.height/520))),this.f=_p(this.t,t.width,t.height,48*this.u),this.bg=null}p(t){let e=this.t,i=Math.floor(t)%e.n,s=(i+1)%e.n,r=t-Math.floor(t);return[(e.x[i]+(e.x[s]-e.x[i])*r)*this.f.k+this.f.x,(e.z[i]+(e.z[s]-e.z[i])*r)*this.f.k+this.f.y]}draw(t){let e=Math.min(.05,(t-this.last)/1e3),i=this.cv.getContext("2d"),s=this.t,r=Math.min(1,this.T/1.6);if(this.last=t,this.T+=e,i.setTransform(this.d,0,0,this.d,0,0),i.clearRect(0,0,this.W,this.H),r<1){let a=r*r*(3-2*r),o=[];for(let l=0;l<a*s.n;l+=2)o.push(this.p(l));i.lineCap=i.lineJoin="round",i.strokeStyle=vu(i,"#ffffff"),i.lineWidth=5.5*this.u,o.length>1&&(Xa(i,o),i.stroke());return}if(!this.bg){this.bg=document.createElement("canvas"),this.bg.width=this.cv.width,this.bg.height=this.cv.height;let a=this.bg.getContext("2d");a.scale(this.d,this.d),yu(a,s,o=>this.p(o),{u:this.u,w:5.5*this.u})}i.drawImage(this.bg,0,0,this.W,this.H);for(let a of this.cars){this.still||(a.s=(a.s+s.v[Math.floor(a.s)%s.n]*.8*e/s.ds)%s.n);let o=this.p(a.s),l=this.p(a.s+1.5),c=Math.atan2(l[1]-o[1],l[0]-o[0]),u=this.u*.5;i.save(),i.translate(o[0],o[1]),i.rotate(c),i.scale(u,u),qv(i,a.c),i.restore()}}};function qv(n,t){let e=(i,s,r,a,o)=>{n.fillStyle=o,n.fillRect(i-43,s-20,r,a)};for(let[i,s,r,a]of[[8,1,17,9],[8,30,17,9],[59,2.5,14,7.5],[59,30,14,7.5],[0,8,8,24],[15,9,3,22],[65,9,2.4,22]])e(i,s,r,a,"#071a45");n.fillStyle=t,n.beginPath();for(let[i,s]of[[5,16.5],[17,16.5],[26,10],[43,10],[51,15.5],[76,18],[76,22],[51,24.5],[43,30],[26,30],[17,23.5],[5,23.5]])n.lineTo(i-43,s-20);n.fill(),e(74,7,7,26,t),e(2,8.5,3,23,"#fff"),n.fillStyle="#071a45",n.beginPath(),n.ellipse(-1,0,7.5,4.2,0,0,7),n.fill()}var Yv=n=>btoa(unescape(encodeURIComponent(n))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),$v=n=>decodeURIComponent(escape(atob(n.replace(/-/g,"+").replace(/_/g,"/"))));function vp(n,t,e){let i=t.pts,s=1.5;for(;i.length>110;)i=_u(t.pts,s*=1.4);let r=[],a=0,o=0;for(let l of i)r.push(l[0]-a,l[1]-o),[a,o]=l;return`${n}?c=${Yv(JSON.stringify([1,t.name,t.env,t.flip?1:0,+(t.start||0).toFixed(4),r,e?[e.name,e.ms]:0]))}`}function yp(n){try{let[t,e,i,s,r,a,o]=JSON.parse($v(n));if(t!==1||!Array.isArray(a)||a.length<16)return null;let l=[],c=0,u=0;for(let f=0;f+1<a.length;f+=2)l.push([c+=+a[f],u+=+a[f+1]]);return za(l,!!s,r).ok?{name:String(e),env:i,flip:!!s,start:r,pts:l,rec:o?{name:String(o[0]),ms:+o[1]}:null}:null}catch{return null}}function Mp(n,t,e,i){let s=i?1080:1200,r=i?1350:630;n.width=s,n.height=r;let a=n.getContext("2d"),o=(h,d,_,S,g=700,x="#fff",p="left")=>{a.font=`${g} ${S}px "Barlow Condensed",sans-serif`,a.fillStyle=x,a.textAlign=p,a.textBaseline="alphabetic",a.fillText(h,d,_,s-100)};a.fillStyle="#14409b",a.fillRect(0,0,s,r),a.strokeStyle="rgba(255,255,255,.09)",a.lineWidth=1;for(let h=0;h<s;h+=30)a.beginPath(),a.moveTo(h,0),a.lineTo(h,r),a.stroke();for(let h=0;h<r;h+=30)a.beginPath(),a.moveTo(0,h),a.lineTo(s,h),a.stroke();let l=document.createElement("canvas");Lr(l,t,{size:[i?1e3:640,i?760:560],u:i?1.7:1.3,w:i?9:7}),a.drawImage(l,i?40:530,i?250:35),o("CHALK GP",50,78,40,800,"#ffd21f"),o(e.name,50,i?190:175,i?116:92,800);let f=i?1080:300;o(e.head,50,f,i?84:66,800,"#ffd21f"),e.lines.forEach((h,d)=>o(h,50,f+(i?62:48)*(d+1),i?46:36,600,"#dfe9ff"))}var Dr=n=>{let t=[],e=n.length;for(let i=0;i<e;i++){let[s,r,a,o]=[-1,0,1,2].map(l=>n[(i+l+e)%e]);for(let l=0;l<1;l+=.1)t.push([0,1].map(c=>Math.round(.5*(2*r[c]+(a[c]-s[c])*l+(2*s[c]-5*r[c]+4*a[c]-o[c])*l*l+(3*r[c]-s[c]-3*a[c]+o[c])*l**3))))}return t},Sp=[{id:"p1",name:"Kite Bay",env:"coast",desc:"Fast sweeps along the sea",pts:Dr([[120,420],[420,430],[720,420],[880,330],[860,180],[700,110],[560,190],[420,230],[280,120],[120,140],[50,280]])},{id:"p2",name:"Shoelace",env:"country",desc:"Crosses over itself on a bridge",pts:Dr([[80,470],[300,400],[520,270],[740,120],[900,110],[950,260],[860,420],[700,430],[520,270],[330,110],[130,90],[40,250]])},{id:"p3",name:"Paperclip",env:"forest",desc:"Long straights, slow hairpins",pts:Dr([[80,500],[500,505],[860,490],[930,400],[830,330],[500,335],[250,320],[200,240],[290,170],[600,180],[840,160],[890,80],[780,20],[400,25],[90,40],[20,240]])},{id:"p4",name:"Bell Street",env:"town",desc:"Tight corners between houses",pts:Dr([[100,480],[420,500],[640,400],[800,480],[940,400],[900,260],[760,210],[840,90],[700,20],[520,90],[470,240],[340,280],[240,160],[100,190],[40,340]])},{id:"p5",name:"Goat Pass",env:"hills",desc:"Mountain switchbacks",pts:Dr([[60,520],[500,530],[900,510],[960,420],[860,350],[640,400],[520,330],[640,240],[860,250],[930,150],[820,60],[600,110],[430,60],[330,160],[380,300],[240,390],[110,300],[40,400]])},{id:"p6",name:"The Dish",env:"country",desc:"Two bends, nowhere to hide",pts:Dr([[220,100],[500,90],[780,100],[930,200],[930,330],[780,430],[500,440],[220,430],[70,330],[70,200]])}];var bp={day:{top:"#2f6fb5",low:"#c4dcea",grass:"#6d8250",grass2:"#5c7343",road:"#74767b",sun:"#fff1d6",sunI:3.4,hemi:"#bcd6f2",gnd:"#77705a",hemiI:1.55,dir:[-.55,.62,.35],hill:["#6f8f86","#9ab6c0"],fog:[240,1700],cloud:"#ffffff",cloudO:.95,lit:0,sea:"#2f7f97",exp:1.02},sunset:{top:"#38568f",low:"#f3c59c",grass:"#7d8242",grass2:"#6b7038",road:"#767679",sun:"#ffb878",sunI:4,hemi:"#d3cdd2",gnd:"#8a7a68",hemiI:1.9,dir:[-.8,.3,.5],hill:["#7c6f82","#c29a8f"],fog:[200,1450],cloud:"#ffd8bd",cloudO:.9,lit:.7,sea:"#5f7f92",exp:1.05},overcast:{top:"#8a99a6",low:"#c9d0d3",grass:"#647558",grass2:"#56664b",road:"#5c6066",sun:"#e8eef2",sunI:1.1,hemi:"#d3dde4",gnd:"#6f6f64",hemiI:2.5,dir:[-.3,.85,.3],hill:["#7d8d8c","#a6b1b4"],fog:[130,1e3],cloud:"#e4e9ec",cloudO:.8,lit:.35,sea:"#5d7a85",exp:1},dusk:{top:"#131c40",low:"#7b6a9c",grass:"#3f5a4c",grass2:"#364d42",road:"#6a6e7c",sun:"#a5b4f5",sunI:1.5,hemi:"#a3abc9",gnd:"#555a66",hemiI:2.2,dir:[.5,.55,-.5],hill:["#363d63","#574f80"],fog:[150,1200],cloud:"#81759f",cloudO:.7,lit:1.6,sea:"#2a3f66",exp:1.15}},Zv=[["NORRVIK TYRES","#10243f","#ffffff"],["Pemba Coffee","#6b2f1a","#ffe9c9"],["HALDEN","#ffffff","#c8202f"],["Kestrel Air","#0f6d8c","#ffffff"],["BRIGHTWELL OIL","#ffd21f","#1b1b1f"],["orla radio","#5b2a86","#ffffff"],["Volta Foods","#1f7a4d","#ffffff"],["CHALK GP","#123a8c","#ffffff"]],ie=n=>{let t=new Vt(n);return[t.r,t.g,t.b]};function Jv(n){let t=(n|0)%2147483646+1;return()=>(t=t*16807%2147483647)/2147483647}function qn(n,t,e){let i=document.createElement("canvas");return i.width=n,i.height=t,e(i.getContext("2d"),n,t),i}function Yn(n,t=!0,e=4){let i=new wi(n);return i.colorSpace=$e,t&&(i.wrapS=i.wrapT=rr),i.anisotropy=e,i}var Be=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}tri(t,e,i,s,r,a,o,l){this.p.push(...t,...e,...i);for(let c=0;c<3;c++)this.n.push(...s),this.c.push(...r);this.u.push(...a,...o,...l)}quad(t,e,i,s,r,a,o){if(!o){let l=e[0]-t[0],c=e[1]-t[1],u=e[2]-t[2],f=s[0]-t[0],h=s[1]-t[1],d=s[2]-t[2];o=[c*d-u*h,u*f-l*d,l*h-c*f];let _=Math.hypot(...o)||1;o=o.map(S=>S/_)}a||(a=[[0,0],[1,0],[1,1],[0,1]]),this.tri(t,e,s,o,r,a[0],a[1],a[3]),this.tri(e,i,s,o,r,a[1],a[2],a[3])}box(t,e,i,s,r,a,o,l){let c=new He(s,r,a);c.translate(t,e,i),l&&c.applyMatrix4(l),this.add(c,o)}add(t,e){t=t.index?t.toNonIndexed():t;let i=t.attributes.position.array,s=t.attributes.normal.array,r=t.attributes.uv?.array;for(let a=0;a<i.length;a++)this.p.push(i[a]),this.n.push(s[a]);for(let a=0;a<i.length/3;a++)this.c.push(...e),this.u.push(r?r[a*2]:0,r?r[a*2+1]:0)}done(){let t=new Ne;return t.setAttribute("position",new ae(this.p,3)),t.setAttribute("normal",new ae(this.n,3)),t.setAttribute("color",new ae(this.c,3)),t.setAttribute("uv",new ae(this.u,2)),this.p=this.n=this.c=this.u=null,t.computeBoundingSphere(),t}};function wp(n,t,e){let i={...bp[t.time]||bp.day},s=t.env||"country",r=Jv(n.len*7+n.n),a=n.n,o=new us,l=e==="high",c=e==="low";o.fog=new ia(i.low,i.fog[0],i.fog[1]);let u=(E,D,G)=>(E=(E+a)%a,[n.x[E]-n.tz[E]*D,n.h[E]+G,n.z[E]+n.tx[E]*D]),f=new Float32Array(a);for(let E=0;E<a;E++){let D=0;for(let G=-3;G<3;G++){let X=(E+G+a)%a,q=(X+1)%a;D+=n.tx[X]*n.tz[q]-n.tz[X]*n.tx[q]}f[E]=D/(6*n.ds)}let h=(E,D,G=3)=>{let X=1e9;for(let q=0;q<a;q+=G){let st=n.x[q]-E,Q=n.z[q]-D,gt=st*st+Q*Q;gt<X&&(X=gt)}return Math.sqrt(X)};s==="coast"&&(i.grass2="#8a8654"),s==="forest"&&(i.grass="#5d7540",i.grass2="#4c6236"),s==="hills"&&(i.grass="#74804f",i.grass2="#7f7a60"),t.time==="dusk"&&(i.grass="#3f5a4c",i.grass2="#364d42");let d=c?256:512,_=Yn(qn(d,d*2,(E,D,G)=>{E.fillStyle="#d6d6d6",E.fillRect(0,0,D,G);for(let X=0;X<D*60;X++){let q=140+Math.random()*115|0;E.fillStyle=`rgba(${q},${q},${q},.5)`,E.fillRect(Math.random()*D,Math.random()*G,1.5,1.5)}for(let X=0;X<5;X++)E.fillStyle=`rgba(${X&1?0:255},${X&1?0:255},${X&1?0:255},.05)`,E.fillRect(Math.random()*D*.7,Math.random()*G*.8,D*(.2+Math.random()*.4),G*(.06+Math.random()*.2));E.strokeStyle="rgba(20,20,22,.4)",E.lineWidth=D/230;for(let X=0;X<4;X++){E.beginPath();let q=Math.random()*D,st=Math.random()*G;E.moveTo(q,st);for(let Q=0;Q<9;Q++)E.lineTo(q+=(Math.random()-.5)*D*.13,st+=(Math.random()-.3)*G*.05);E.stroke()}E.fillStyle="rgba(0,0,0,.2)",E.fillRect(D*.498,0,D*.006,G)}),!0,c?2:8),S=Yn(qn(64,256,(E,D,G)=>{let X=E.createImageData(D,G);for(let q=0;q<G;q++)for(let st=0;st<D;st++){let Q=st/D,gt=Math.exp(-(((Q-.3)/.11)**2))+Math.exp(-(((Q-.7)/.11)**2)),ht=(q*D+st)*4;X.data[ht]=X.data[ht+1]=X.data[ht+2]=14,X.data[ht+3]=Math.min(150,gt*105*(.75+Math.random()*.5)+34*Math.sin(Math.PI*Q))}E.putImageData(X,0,0)})),g=Yn(qn(256,256,(E,D)=>{E.fillStyle="#f2f2f2",E.fillRect(0,0,D,D);for(let G=0;G<5200;G++){let X=195+Math.random()*60|0;E.fillStyle=`rgba(${X},${X},${X-12},.6)`,E.fillRect(Math.random()*D,Math.random()*D,1.5,2+Math.random()*4)}}),!0,c?2:4),x=Yn(qn(64,256,(E,D,G)=>{let X=E.createImageData(D,G);for(let q=0;q<G;q++)for(let st=0;st<D;st++){let Q=Math.min(st,D-1-st)/D,gt=Math.min(1,Q*7)*(Math.random()<.2?.12:.6+Math.random()*.4),ht=(q*D+st)*4;X.data[ht]=X.data[ht+1]=X.data[ht+2]=255,X.data[ht+3]=gt*235}E.putImageData(X,0,0)})),p=new Be,b=new Be,y=new Be,w=new Be,v=ie("#eceae4"),m=ie("#7d7f85"),M=ie("#a9a8a2"),T=ie("#f3f1ea"),C=ie(t.color===7?"#ff6b5e":Ge[t.color]||"#ff6b5e"),I=ie(i.grass),L=ie(i.road),N=ie("#5f6066"),B=ie("#"+new Vt(i.grass).lerp(new Vt(i.grass2),.75).getHexString()),$=ie(t.time==="dusk"?"#6d6a68":"#b8a37c"),et=ie("#a7adb3"),J=ie("#6d7379"),ut=ie("#c4242f"),nt=s==="town",ot=new Uint8Array(a);for(let E=0;E<a;E++)if(n.h[E]>4){for(let D=0;D<a;D++)if(n.h[E]-n.h[D]>4&&(n.x[E]-n.x[D])**2+(n.z[E]-n.z[D])**2<260){ot[E]=1;break}}let vt=[0,1,0],Lt=6.5-.32;for(let E=0;E<a;E++){let D=(E+1)%a,G=E*n.ds/9,X=(E+1)*n.ds/9,q=(gt,ht,kt,Zt,Re,Ie,Ln,he,ze,tn,Se,Fe)=>gt.quad(u(E,ht,kt),u(E,Ie,Ln),u(D,he,ze),u(D,Zt,Re),tn,Se,Fe);q(p,-Lt,0,-Lt,0,0,0,0,0,L,[[0,G],[.5,G],[.5,X],[0,X]],vt),q(p,0,0,0,0,Lt,0,Lt,0,L,[[.5,G],[1,G],[1,X],[.5,X]],vt);let st=Math.abs(f[E])>1/120||Math.abs(f[(E+4)%a])>1/120,Q=E&1?T:ut;for(let gt of[-1,1]){let ht=gt>0?n.lr[E]:n.ll[E],kt=gt>0?n.lr[D]:n.ll[D],Zt=(Pe,Qn,ss,rs,On,zr,Hu,Gu,Vu,Wu,Bs,Xu)=>gt>0?q(Pe,Qn,ss,rs,On,zr,Hu,Gu,Vu,Wu,Bs,Xu):q(Pe,-zr,Hu,-Gu,Vu,-Qn,ss,-rs,On,Wu,Bs&&[Bs[1],Bs[0],Bs[3],Bs[2]],Xu);Zt(y,Lt,0,Lt,0,6.5-.1,0,6.5-.1,0,v,null,vt);let Re=6.5+.75;if(Zt(y,6.5-.1,0,6.5-.1,0,Re,st?.06:0,Re,st?.06:0,st?Q:L,null,vt),ht>Re+.05||kt>Re+.05){let Pe=u(E,gt*Re,0),Qn=u(E,gt*ht,0),ss=u(D,gt*kt,0),rs=u(D,gt*Re,0),On=zr=>[zr[0]/14,zr[2]/14];Zt(b,Re,0,Re,0,ht,0,kt,0,n.h[E]>.8?m:nt?M:Math.abs(f[E])>1/95&&(f[E]>0?gt<0:gt>0)?$:E>>2&1?I:B,[On(Pe),On(Qn),On(ss),On(rs)],vt)}let Ie=.85,Ln=nt||n.h[E]>.5||n.h[D]>.5;if(Ln){let Pe=st&&!nt?E>>1&1?v:ut:M;Zt(y,ht,0,kt,0,ht,Ie,kt,Ie,Pe),Zt(y,ht,Ie,kt,Ie,ht+.35,Ie,kt+.35,Ie,v,null,vt)}else if(Zt(y,ht,.34,kt,.34,ht-.07,.47,kt-.07,.47,J),Zt(y,ht-.07,.47,kt-.07,.47,ht,.58,kt,.58,et),Zt(y,ht,.58,kt,.58,ht-.07,.71,kt-.07,.71,J),Zt(y,ht-.07,.71,kt-.07,.71,ht,.84,kt,.84,et),Zt(y,ht,.84,kt,.84,ht+.05,.3,kt+.05,.3,J),E%2===0){let Pe=u(E,gt*(ht+.14),.45);y.box(Pe[0],Pe[1],Pe[2],.12,.95,.12,J)}let he=E*n.ds,ze=he<90||he>n.len-130;if(!c&&!(ot[E]||ot[D])&&(nt||ze)){let Pe=ht+.3,Qn=kt+.3,ss=E*n.ds/2.4,rs=(E+1)*n.ds/2.4;if(Zt(w,Pe,.8,Qn,.8,Pe,3.6,Qn,3.6,[1,1,1],[[ss,0],[ss,1],[rs,1],[rs,0]]),E%3===0){let On=u(E,gt*Pe,1.9);y.box(On[0],On[1],On[2],.1,3.7,.1,J)}}let tn=ot[E]||ot[D],Se=tn?-1.3:-n.h[E]-.1,Fe=tn?-1.3:-n.h[D]-.1;(Ln||tn)&&Zt(y,ht+.35,Ie,kt+.35,Ie,ht+.35,Se,kt+.35,Fe,M)}if((ot[E]||ot[D])&&q(y,n.lr[E]+.35,-1.3,n.lr[D]+.35,-1.3,-n.ll[E]-.35,-1.3,-n.ll[D]-.35,-1.3,N),ot[E]!==ot[D]){let gt=ot[E]?D:E,ht=u(gt,-n.ll[gt]-.35,-1.3),kt=u(gt,n.lr[gt]+.35,-1.3),Zt=[kt[0],-.1,kt[2]],Re=[ht[0],-.1,ht[2]];y.quad(ht,kt,Zt,Re,M),y.quad(kt,ht,Re,Zt,M)}}let Qt=new Be;for(let E=0;E<2;E++)for(let D=0;D<12;D++){let G=Lt*2/12,X=-Lt+D*G,q=E*.7,st=(Q,gt)=>{let ht=u(0,Q,.02);return[ht[0]+n.tx[0]*gt,ht[1],ht[2]+n.tz[0]*gt]};Qt.quad(st(X,q),st(X+G,q),st(X+G,q+.7),st(X,q+.7),D+E&1?v:ie("#2a2b30"),null,vt)}for(let E=0;E<10;E++){let D=9+E*8-3,G=(Math.round(-D/n.ds)%a+a)%a,X=E%2?2.6:-2.6,q=(st,Q)=>{let gt=u(G,X+st,.02);return[gt[0]+n.tx[G]*Q,gt[1],gt[2]+n.tz[G]*Q]};Qt.quad(q(-1.3,0),q(1.3,0),q(1.3,.16),q(-1.3,.16),v,null,vt);for(let st of[-1.3,1.14])Qt.quad(q(st,-1.3),q(st+.16,-1.3),q(st+.16,0),q(st,0),v,null,vt)}let ct=new Be;for(let E=0;E<a;E++){let D=(E+1)%a,G=1.75,X=[1,1,1],q=st=>Math.max(-6.5+2.1,Math.min(6.5-2.1,n.line[st]));ct.quad(u(E,q(E)-G,.012),u(E,q(E)+G,.012),u(D,q(D)+G,.012),u(D,q(D)-G,.012),X,[[0,E*.12],[1,E*.12],[1,E*.12+.12],[0,E*.12+.12]],vt)}let V=new Be,Y=ie("#ffffff"),W=ie("#ff3048");for(let E=0;E<a;E++){let D=(E+1)%a,G=.13;!n.brake[E]&&E%4>1||V.quad(u(E,n.line[E]-G,.02),u(E,n.line[E]+G,.02),u(D,n.line[D]+G,.02),u(D,n.line[D]-G,.02),n.brake[E]?W:Y,[[0,E*.4],[1,E*.4],[1,E*.4+.4],[0,E*.4+.4]],vt)}let H=1e9,tt=1e9,_t=-1e9,mt=-1e9;for(let E=0;E<a;E++)H=Math.min(H,n.x[E]),_t=Math.max(_t,n.x[E]),tt=Math.min(tt,n.z[E]),mt=Math.max(mt,n.z[E]);let bt=(H+_t)/2,Xt=(tt+mt)/2,Bt=new hn(4200,4200,70,70);Bt.rotateX(-Math.PI/2),Bt.translate(bt,-.07,Xt);{let E=Bt.attributes.position,D=Bt.attributes.uv,G=new Float32Array(E.count*3),X=new Vt(i.grass),q=new Vt(i.grass2),st=new Vt;for(let Q=0;Q<E.count;Q++){let gt=E.getX(Q),ht=E.getZ(Q);D.setXY(Q,gt/14,ht/14),st.lerpColors(X,q,.5+.5*Math.sin(gt*.013+Math.sin(ht*.009)*2)*Math.cos(ht*.011)),st.toArray(G,Q*3)}Bt.setAttribute("color",new Ze(G,3))}let Ut=E=>new Je({vertexColors:!0,...E}),ce=Ut({map:g}),me=Ut(),Me=Ut({polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),be=(E,D,G)=>{let X=new Te(E,D);return X.matrixAutoUpdate=!1,l&&(X.receiveShadow=!0,X.castShadow=!!G),o.add(X),X};if(be(Bt,ce),be(p.done(),Ut({map:_})),be(b.done(),ce),be(y.done(),me),be(Qt.done(),Me).renderOrder=2,be(ct.done(),new Je({map:S,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),w.p.length){let E=Yn(qn(64,64,(G,X)=>{G.clearRect(0,0,X,X),G.strokeStyle="rgba(196,203,209,.5)",G.lineWidth=1.2;for(let q=-64;q<128;q+=16)G.beginPath(),G.moveTo(q,0),G.lineTo(q+64,64),G.moveTo(q+64,0),G.lineTo(q,64),G.stroke();G.fillStyle="rgba(190,198,205,.9)",G.fillRect(0,0,64,3)}),!0,4),D=be(w.done(),new Je({map:E,transparent:!0,depthWrite:!1,side:sn}));D.receiveShadow=!1,D.renderOrder=6}let De=be(V.done(),new cn({opacity:.62,vertexColors:!0,map:x,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));De.renderOrder=2,De.visible=t.showLine!==!1;let _e=new ba(i.sun,i.sunI),Ue=new k(...i.dir).normalize();if(_e.position.copy(Ue).multiplyScalar(120),o.add(_e,_e.target),o.add(new ya(i.hemi,i.gnd,i.hemiI)),l){_e.castShadow=!0,_e.shadow.mapSize.set(2048,2048);let E=_e.shadow.camera;E.left=E.bottom=-65,E.right=E.top=65,E.near=1,E.far=320,_e.shadow.bias=-6e-4,_e.shadow.normalBias=.05}let je=new Te(new Ti(2600,24,14),new vn({side:nn,depthWrite:!1,fog:!1,uniforms:{a:{value:new Vt(i.top)},b:{value:new Vt(i.low)},s:{value:Ue},k:{value:new Vt(i.sun)}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 a,b,s,k;varying vec3 d;void main(){vec3 n=normalize(d);float h=max(n.y,0.);vec3 c=mix(b,a,pow(min(h*1.7,1.),.62));float q=max(dot(n,s),0.);c+=k*(pow(q,900.)*1.5+pow(q,14.)*.16);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));je.renderOrder=-10,o.add(je);let z=new Be;i.hill.forEach((E,D)=>{let G=ie(E),X=1500+D*420,q=s==="hills"?200:120,st=s==="hills"?3.2:s==="coast"?.55:1,Q=gt=>st*(40+D*70+62*Math.sin(gt*3+D*2)*Math.sin(gt*5+D)+34*Math.sin(gt*11+D*4)+(s==="hills"?26:14)*Math.abs(Math.sin(gt*23)));for(let gt=0;gt<q;gt++){let ht=gt/q*6.2832,kt=(gt+1)/q*6.2832,Zt=(Re,Ie)=>[Math.cos(Re)*X,Ie,Math.sin(Re)*X];z.quad(Zt(ht,-20),Zt(kt,-20),Zt(kt,Q(kt)),Zt(ht,Q(ht)),G,null,vt)}});let rn=new Te(z.done(),new cn({vertexColors:!0,fog:!1,side:sn}));o.add(rn),rn.renderOrder=-8;let Ae=Yn(qn(256,128,(E,D,G)=>{for(let X=0;X<70;X++){let q=40+Math.random()*176,st=82-Math.random()*46*(1-Math.abs(q-128)/105),Q=7+Math.random()*20,gt=E.createRadialGradient(q,st,0,q,st,Q),ht=200+Math.max(0,82-st)*1.2|0;gt.addColorStop(0,`rgba(${ht},${ht},${ht},.34)`),gt.addColorStop(1,"rgba(255,255,255,0)"),E.fillStyle=gt,E.fillRect(0,0,D,G)}}),!1),we=new Be;for(let E=0;E<(t.time==="overcast"?30:17);E++){let D=r()*6.283,G=1900,X=260+r()*r()*900,q=260+r()*420,st=q*(.2+r()*.12),Q=[Math.cos(D)*G,X,Math.sin(D)*G],gt=[-Math.sin(D)*q,0,Math.cos(D)*q];we.quad([Q[0]-gt[0],X-st,Q[2]-gt[2]],[Q[0]+gt[0],X-st,Q[2]+gt[2]],[Q[0]+gt[0],X+st,Q[2]+gt[2]],[Q[0]-gt[0],X+st,Q[2]-gt[2]],[1,1,1])}let wt=new Te(we.done(),new cn({map:Ae,color:i.cloud,transparent:!0,depthWrite:!1,fog:!1,side:sn,opacity:i.cloudO}));wt.renderOrder=-9,o.add(wt);let ke=new re,Yt=new en,te=new k,P=new k,A=new k(0,1,0),K=new Vt,ft=(E,D,G,X)=>{if(!G.length)return null;let q=new bi(E,D,G.length);return G.forEach((st,Q)=>{q.setMatrixAt(Q,ke.compose(te.set(st.x,st.y||0,st.z),Yt.setFromAxisAngle(A,st.r||0),P.set(st.s||1,st.sy||st.s||1,st.sz||st.s||1))),st.c&&q.setColorAt(Q,K.set(st.c))}),q.computeBoundingSphere(),l&&(q.castShadow=X,q.receiveShadow=!1),q.matrixAutoUpdate=!1,o.add(q),q},dt=ie("#5b4636"),Mt=new Be,St=new Be,at=(E,D,G)=>{let X=E.p,q=E.c;for(let st=0;st<X.length;st+=3)if(q[st]>.99){let Q=.42+.58*Math.max(0,Math.min(1,(X[st+1]-D)/(G-D)));q[st]=q[st+1]=q[st+2]=Q}return E},lt=(E,D,G,X,q=1)=>{let st=new ps(E,q),Q=st.attributes.position;for(let ht=0;ht<Q.count;ht++){let kt=Q.getX(ht),Zt=Q.getY(ht),Re=Q.getZ(ht),Ie=1+.16*Math.sin(kt*5.1+D*3)*Math.cos(Zt*4.3+X)+.1*Math.sin(Re*7+G);Q.setXYZ(ht,kt*Ie,Zt*Ie*.86,Re*Ie)}let gt=st.attributes.normal;for(let ht=0;ht<Q.count;ht++){let kt=Math.hypot(Q.getX(ht),Q.getY(ht),Q.getZ(ht))||1;gt.setXYZ(ht,Q.getX(ht)/kt,Q.getY(ht)/kt,Q.getZ(ht)/kt)}return st.translate(D,G,X)};Mt.add(new Fn(.16,.3,1.8,5).translate(0,.9,0),dt);for(let[E,D,G]of[[2,2.7,2.7],[1.7,2.6,4.2],[1.3,2.4,5.7],[.85,2.3,7.1]].slice(c?1:0))Mt.add(new fr(E,D,8,1,!0).translate(0,G,0),[1,1,1]);at(Mt,1.2,8),St.add(new Fn(.18,.36,2.6,6).translate(0,1.3,0),dt);for(let E of[[1.9,0,4.1,0],[1.45,1.35,3.5,.5],[1.4,-1.2,3.7,.7],[1.35,.2,3.5,-1.3],[1.35,.3,5.4,.2]].slice(0,c?3:5))St.add(lt(...E),[1,1,1]);at(St,2.1,6.2);let Et={country:1,town:.55,forest:1.9,coast:.5,hills:.95}[s],Nt=[[],[]],U=(c?210:l?620:400)*Et|0,rt=t.time==="dusk"?["#35574f","#2f4d4c","#40625a","#3a5a4a"]:t.time==="sunset"?["#7d7a3c","#6d7038","#94803f","#5f6a38"]:s==="forest"?["#3f6237","#34552f","#4d6d3c","#3c5a3a"]:["#567a37","#4a6d33","#688a40","#3f6233"],pt=mt+74,yt=[],Rt=s==="forest"?-1.5:-.1;for(let E=0;E<12e3&&Nt[0].length+Nt[1].length<U;E++){let D=H-170+r()*(_t-H+340),G=tt-170+r()*(mt-tt+340),X=r()<.62;if(X){let Q=r()*a|0,gt=r()<.5?-1:1,ht=u(Q,gt*((gt>0?n.lr[Q]:n.ll[Q])+7+r()*r()*60),0);D=ht[0],G=ht[2]}if(s==="coast"&&G>pt-26||!X&&Math.sin(D*.021+2)+Math.sin(G*.024+1)+Math.sin((D+G)*.012)<Rt+r()*.8||h(D,G)<18.5)continue;let st=s==="forest"||s==="hills"?r()<.82:Math.sin(D*.006)+Math.cos(G*.007)>.7;Nt[st?0:1].push({x:D,z:G,r:r()*6.28,s:.85+r()*.8,c:rt[r()*4|0]})}let Ct=(E,D,G)=>Nt.forEach((X,q)=>{Nt[q]=X.filter(st=>(st.x-E)**2+(st.z-D)**2>G*G)}),$t=qn(128,128,(E,D)=>{E.fillStyle="#fff",E.fillRect(0,0,D,D);for(let G=0;G<3;G++)for(let X=0;X<3;X++)E.fillStyle="#4b5a70",E.fillRect(15+X*39,12+G*40,20,25),E.fillStyle="#e9e6dc",E.fillRect(12+X*39,37+G*40,26,3)}),xt=qn(128,128,(E,D)=>{E.fillStyle="#000",E.fillRect(0,0,D,D),E.fillStyle="#ffce7a",[[0,0],[2,0],[1,1],[2,1],[0,2]].forEach(([G,X])=>E.fillRect(15+G*39,12+X*40,20,25))}),ne={country:16,town:120,forest:5,coast:34,hills:10}[s]*(c?.5:1),Ot=[];for(let E=0;E<4e3&&Ot.length<ne;E++){let D=r()*a|0,G=r()<.5?-1:1,X=G>0?n.lr[D]:n.ll[D],q=s==="town"?X+9+r()*5:34+r()*26,st=u(D,G*q,0),Q=7+r()*4;s==="town"&&(D*n.ds<70||D*n.ds>n.len-110)||s==="coast"&&st[2]>pt-20||h(st[0],st[2])<(s==="town"?X+6.5:30)||Ot.some(gt=>(gt.x-st[0])**2+(gt.z-st[2])**2<150)||(Ot.push({x:st[0],z:st[2],r:Math.atan2(n.tx[D],n.tz[D]),s:Q,sy:s==="town"?8+r()*6:5+r()*4,sz:Q+2,c:(s==="coast"?["#eae6da","#f0ece2","#dfe3e2","#e9dcc6"]:["#cdb893","#bd8f76","#cfc6b3","#a9907a","#c9ad78","#b7a99a"])[r()*4|0]}),Ct(st[0],st[2],9))}let It=new He(1,1,1).translate(0,.5,0),se=new fr(.82,.5,4,1).rotateY(Math.PI/4).translate(0,.25,0);ft(It,new Je({map:Yn($t,!1),emissive:"#ffffff",emissiveMap:Yn(xt,!1),emissiveIntensity:i.lit}),Ot,!0),ft(se,new Je({flatShading:!0}),Ot.map(E=>({...E,y:E.sy,sy:6,c:["#8e4636","#7a3f35","#54565c"][E.s*7%3|0]})),!0);let Ee=new Be,_n=[],no=ie("#9fa2a4"),bn=ie("#4c535c"),Cc=ie("#d5d9dc"),Ls=(E,D,G)=>{let X=Math.max(n.lr[E],n.ll[E]);if(n.h[E]>.3)return;let q=u(E,D*(X+10),0);if(h(q[0],q[2])<15)return;let st=u(E,D*(X+19),0);if(h(st[0],st[2])<21)return;let Q=new re().makeRotationY(Math.atan2(D*-n.tz[E],D*n.tx[E])).setPosition(...u(E,D*(X+3),0)),gt=new k;for(let ht=0;ht<6;ht++){Ee.box(0,.7+ht*.75,ht*1.5,G,1.4+ht*1.5>0?.75:0,1.6,no,Q);for(let kt=0;kt<G/.85;kt++)r()<(c?.4:.78)&&(gt.set(-G/2+.5+kt*.85,1.05+ht*.75,ht*1.5).applyMatrix4(Q),_n.push({x:gt.x,y:gt.y,z:gt.z,r:Math.atan2(D*-n.tz[E],D*n.tx[E]),s:.9+r()*.25,c:["#b3282e","#d8dadb","#28406e","#d9a520","#2e2f34","#e2e0d6","#7b8a94","#c8622d"][r()*8|0]}))}Ee.box(0,2.2,9.4,G,4.4,.3,bn,Q),Ee.box(0,9,5,G+2,.3,11,Cc,Q);for(let ht=0;ht<=4;ht++)Ee.box(-G/2+ht*G/4,5.6,9.4,.3,6.8,.3,bn,Q);Ct(q[0],q[2],G*.7+6)};Ls((a-Math.round(26/n.ds))%a,-1,58),Ls((a-Math.round(30/n.ds))%a,1,40);{let E=[...n.v.keys()].sort((G,X)=>n.v[G]-n.v[X]),D=[0];for(let G of E){if(D.length>4)break;D.some(X=>Math.min(Math.abs(X-G),a-Math.abs(X-G))*n.ds<160)||(D.push(G),Ls((G+a-12)%a,f[G]>0?-1:1,30))}}Ee.p.length&&be(Ee.done(),me,!0);let Ds=new Be;Ds.box(0,.4,0,.5,.8,.35,[1,1,1]),Ds.add(new ps(.2,0).translate(0,1,0),ie("#e8b48c"));let Jn={value:0},Ns=Ut();Ns.onBeforeCompile=E=>{E.uniforms.uT=Jn,E.vertexShader=`uniform float uT;
`+E.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y+=max(0.,sin(uT*7.+instanceMatrix[3][0]*1.7+instanceMatrix[3][2]))*.22;`)},ft(Ds.done(),Ns,_n,!1);let pi=new Be,ns=Math.max(n.ll[0],n.lr[0])+.9,In=new re().makeRotationY(Math.atan2(n.tx[0],n.tz[0])).setPosition(...u(0,0,0)),Kn=7;for(let E of[-1,1])pi.box(E*ns,3.9,Kn,.5,7.8,.5,bn,In);for(let E of[7.2,8.9])for(let D of[-.45,.45])pi.box(0,E,Kn+D,ns*2+.5,.14,.14,bn,In);for(let E=0;E<ns;E++){let D=-ns+1+E*2;pi.box(D,8.05,Kn,.1,1.7,.1,bn,In),pi.add(new He(.09,2.55,.09).rotateZ(E&1?.87:-.87).translate(D+1,8.05,Kn-.45).applyMatrix4(In),bn)}pi.box(0,6.1,Kn-.05,6.4,.9,.35,ie("#22242b"),In),be(pi.done(),me,!0);let Ni=new Te(new hn(9.5,1.5),new cn({map:Yn(qn(1024,134,(E,D,G)=>{E.fillStyle="#123a8c",E.fillRect(0,0,D,G),E.fillStyle="#ffffff",E.font='700 104px "Barlow Condensed",sans-serif',E.textAlign="center",E.textBaseline="middle",E.fillText(t.name,D/2,G/2+8,D-60)}),!1)}));Ni.applyMatrix4(new re().makeRotationY(Math.PI)),Ni.position.set(0,8.05,Kn-.56),Ni.updateMatrix(),Ni.applyMatrix4(In),o.add(Ni);let Pn=new bi(new fs(.36,16).rotateY(Math.PI),new cn,5);for(let E=0;E<5;E++)Pn.setMatrixAt(E,ke.makeTranslation((E-2)*-1.15,6.1,Kn-.26).premultiply(In)),Pn.setColorAt(E,K.set("#3b1d22"));o.add(Pn),Pn.computeBoundingSphere();let mi=new Be,is=ie("#1f2a36"),Ui=ie("#d9dcdd"),kr=ie("#123a8c"),Us=(E,D,G)=>new re().makeRotationY(Math.atan2(D*-n.tz[E],D*n.tx[E])).setPosition(...u(E,D*G,0)),Fs=(a-Math.round(14/n.ds))%a;for(let E of[84,60,36]){let D=n.lr[Fs]+12;if(![-.5,-.25,0,.25,.5].every(st=>{let Q=new k(st*E,0,6).applyMatrix4(Us(Fs,1,D));return h(Q.x,Q.z,1)>n.lr[Fs]+5})||s==="none")continue;let X=Us(Fs,1,D),q=(...st)=>mi.box(...st,X);q(0,2,5,E,4,10,Ui),q(0,5.6,5.4,E-2,3.2,9,is),q(0,7.5,4.6,E+3,.5,12.5,Ui),q(0,4.1,-.6,E,.3,2.4,kr);for(let st=0;st<E/6-1;st++){let Q=-E/2+6+st*6;q(Q,1.6,-.03,4.2,3,.2,is),q(Q+3,5.6,.85,.25,3.2,.2,Ui)}q(-E/2+6,10,6,8,5,7,Ui),q(-E/2+6,10.8,6,8.3,2,7.3,is),q(-E/2+6,12.8,6,9.2,.4,8.2,kr);for(let st=0;st<E/9;st++)q(-E/2+5+st*9,.7,-7.5,1.6,1.4,.5,st&1?kr:Ui);{let st=new k(0,0,5).applyMatrix4(X);Ct(st.x,st.z,E*.56+4)}break}let Os=[];if(s==="town"||t.time==="dusk")for(let E=6;E<a;E+=Math.round(42/n.ds)){let D=(E/14|0)&1?1:-1,G=(D>0?n.lr[E]:n.ll[E])+.9,X=Us(E,D,G);n.h[E]>.3||(mi.box(0,3.6,0,.16,7.2,.16,bn,X),mi.box(0,7.2,-1.1,.14,.12,2.4,bn,X),Os.push(new k(0,7.1,-2.1).applyMatrix4(X)))}let R=[],O=ie("#e0661f"),it=[];for(let[E,D]of n.cn){let G=D>0?-1:1;if(Math.abs(f[E])<1/85||n.h[E]>.3)continue;for(let Q=-7;Q<=7;Q++){let gt=(E+Q+a)%a,ht=(G>0?n.lr[gt]:n.ll[gt])-.42;if(!(ht<6.5+1.6))for(let kt=0;kt<3;kt++){let Zt=u(gt,G*ht,.02+kt*.27);R.push({x:Zt[0],y:Zt[1],z:Zt[2],c:Q+8>>1&1?"#26272b":kt===1?"#c4242f":"#e6e4de"},{x:Zt[0]+n.tx[gt]*1.1,y:Zt[1],z:Zt[2]+n.tz[gt]*1.1,c:Q+8>>1&1?"#26272b":kt===1?"#c4242f":"#e6e4de"})}}let X=(E+11)%a,q=(G>0?n.lr[X]:n.ll[X])+2.4,st=Us(X,G,q);h(...[0,2].map(Q=>u(X,G*q,0)[Q]),1)>6.5+3&&n.h[X]<.3&&(mi.box(0,1.2,0,2.2,2.4,1.8,O,st),mi.box(0,1.6,-.92,1.5,.8,.05,is,st))}if(R.length&&ft(new Fn(.42,.42,.26,9).translate(0,.13,0),new Je,R,!0),mi.p.length&&be(mi.done(),me,!0),Os.length&&i.lit>.5){let E=new Ne().setFromPoints(Os),D=Yn(qn(64,64,(X,q)=>{let st=X.createRadialGradient(32,32,0,32,32,32);st.addColorStop(0,"rgba(255,240,205,1)"),st.addColorStop(.2,"rgba(255,214,140,.6)"),st.addColorStop(1,"rgba(255,200,120,0)"),X.fillStyle=st,X.fillRect(0,0,q,q)}),!1),G=new ds(E,new dr({map:D,size:6,transparent:!0,depthWrite:!1,blending:wa}));G.renderOrder=7,o.add(G)}let Z=t.cars.filter(E=>!E.bot).concat(t.cars.filter(E=>E.bot)).slice(0,5),j=16,At=Yn(qn(c?512:1024,c?1024:2048,(E,D,G)=>{let X=G/j;for(let q=0;q<j;q++){let st=q*X;if(q>=13){E.fillStyle="#f2f0ea",E.fillRect(0,st,D,X),E.fillStyle="#17181c",E.font=`800 ${X*.95}px "Barlow Condensed",sans-serif`,E.textAlign="center",E.textBaseline="middle",E.fillText(["150","100","50"][q-13],D/8,st+X*.56,D/4-10);continue}let Q=q<8?Zv[q]:[Z[(q-8)%Z.length].name.toUpperCase(),Ge[Z[(q-8)%Z.length].color],"#17181c"];E.fillStyle=Q[1],E.fillRect(0,st,D,X),E.fillStyle=Q[2],E.font=`800 ${X*.74}px "Barlow Condensed",sans-serif`,E.textAlign="center",E.textBaseline="middle",E.fillText(Q[0],D/2,st+X*.55,D-40)}}),!1,8),Ft=new Be,Tt=(E,D,G,X,q=1)=>{let st=new hn(D,G).applyMatrix4(X),Q=st.attributes.uv;for(let gt=0;gt<4;gt++)Q.setXY(gt,Q.getX(gt)*q,1-(E+1-Q.getY(gt))/j);Ft.add(st,[1,1,1])},Pt=(E,D,G)=>{E=(E+a)%a;let X=(D>0?n.lr[E]:n.ll[E])+.55,q=u(E,D*X,0);n.h[E]>.3||h(q[0],q[2],1)<X-1.2||Tt(G,7.6,.95,new re().makeRotationY(Math.atan2(D*-n.tz[E],D*n.tx[E])+Math.PI).setPosition(q[0],1.36,q[2]))},Ht=Math.round(8/n.ds),qt=r()*8|0;for(let E=-10;E<9;E++)Pt(E*Ht,-1,(qt+(E+10>>1))%8),Math.abs(E)>5&&Pt(E*Ht,1,(qt+E+12)%13);for(let[E,D]of n.cn)for(let G=-3;G<=3;G++)Pt(E+6+G*Ht,D>0?-1:1,(qt+E+(G>>1)+9)%13);for(let E=0;E<a;E++)if(n.brake[E]&&!n.brake[(E+1)%a]){let D=E;for(;n.brake[(D-1+a)%a]&&E-D<80;)D--;if(n.v[(D+a)%a]-n.v[E]<16)continue;[150,100,50].forEach((G,X)=>{let q=((E-Math.round(G/n.ds))%a+a)%a,st=1,Q=n.lr[q]-.5,gt=u(q,st*Q,0),ht=new re().makeRotationY(Math.atan2(n.tx[q],n.tz[q])+Math.PI).setPosition(gt[0],gt[1]+1.55,gt[2]);Tt(13+X,1.5,1.05,ht,.25)})}if(Ft.p.length){let E=new Te(Ft.done(),new Je({map:At,side:sn}));E.matrixAutoUpdate=!1,E.receiveShadow=l,o.add(E)}if(s==="coast"){let E=new Te(new hn(4200,46).rotateX(-Math.PI/2).translate(bt,-.045,pt+6),new Je({color:t.time==="dusk"?"#6f6d70":"#cdb98c",map:g}));E.geometry.attributes.uv.array.forEach((X,q,st)=>{st[q]=X*(q&1?3:280)});let D=new Te(new hn(4200,2e3).rotateX(-Math.PI/2).translate(bt,-.03,pt+1024),new xa({color:i.sea,shininess:90,specular:"#9fb4bd"}));o.add(E,D);let G=new Be;for(let X=0;X<9;X++){let q=H-120+r()*(_t-H+240),st=pt+90+r()*240,Q=new re().makeRotationY(r()*6).setPosition(q,0,st);G.box(0,.5,0,2.2,1.2,7,v,Q),G.box(0,5,0,.15,9,.15,bn,Q);let gt=new k(0,1.4,.3).applyMatrix4(Q),ht=new k(0,9,.2).applyMatrix4(Q),kt=new k(0,1.4,3.4).applyMatrix4(Q);for(let Zt of[[gt,ht,kt],[gt,kt,ht]])G.tri(...Zt.map(Re=>Re.toArray()),[0,.4,.9],ie("#f3efe4"),[0,0],[0,0],[0,0])}be(G.done(),me)}if(s==="hills"||s==="coast"){let E=[];for(let D=0;D<900&&E.length<(c?40:110);D++){let G=H-140+r()*(_t-H+280),X=tt-140+r()*(mt-tt+280);if(h(G,X)<21||s==="coast"&&Math.abs(X-pt)>22)continue;let q=.8+r()*r()*(s==="hills"?7:2.5);E.push({x:G,z:X,y:q*.2,r:r()*6,s:q,sy:q*(.6+r()*.5),sz:q,c:["#86827a","#77756f","#97917f"][r()*3|0]})}ft(new ps(1,0),new Je({flatShading:!0}),E,!0)}if(s==="country"){let E=[];for(let D=0;D<400&&E.length<34;D++){let G=H-60+r()*(_t-H+120),X=tt-60+r()*(mt-tt+120);h(G,X)<26||E.push({x:G,z:X,r:r()*6,c:"#c9ad62"})}ft(new Fn(.75,.75,1.3,12).rotateZ(Math.PI/2).translate(0,.75,0),new Je,E,!0)}Nt.forEach((E,D)=>ft((D?St:Mt).done(),Ut(),E,!0));let le=-1;return{scene:o,sun:_e,pal:i,aid:De,follow(E,D){if(je.position.set(D.position.x,0,D.position.z),rn.position.set(D.position.x*.9,0,D.position.z*.9),wt.position.copy(je.position),l){let G=.0634765625,X=Math.round(E.x/G)*G,q=Math.round(E.z/G)*G;_e.target.position.set(X,E.y,q),_e.position.set(X+Ue.x*150,E.y+Ue.y*150,q+Ue.z*150)}},time(E){Jn.value=E},lights(E){if(E!==le){le=E;for(let D=0;D<5;D++)Pn.setColorAt(D,K.set(E===9?"#46f08c":D<E?"#ff2a3c":"#3b1d22"));Pn.instanceColor.needsUpdate=!0}},shadows(E){_e.castShadow=E&&l},dispose(){o.traverse(E=>{if(E.geometry?.dispose(),E.material){for(let D of["map","emissiveMap"])E.material[D]?.dispose();E.material.dispose()}E.shadow?.map?.dispose(),E.isInstancedMesh&&E.dispose()})}}}function Ya(n,t=14,e=.62,i=0){let s=[],r=[];n.forEach(([l,c,u,f])=>{for(let h=0;h<t;h++){let d=h/t*Math.PI*2,_=Math.cos(d),S=Math.sin(d);s.push(i+Math.sign(_)*Math.abs(_)**e*c,(u+f)/2+Math.sign(S)*Math.abs(S)**e*(f-u)/2,l)}});for(let l=0;l<n.length-1;l++)for(let c=0;c<t;c++){let u=l*t+c,f=l*t+(c+1)%t,h=u+t,d=f+t;r.push(u,f,h,f,d,h)}let a=(l,c)=>{let u=n[l],f=s.length/3;s.push(i,(u[2]+u[3])/2,u[0]);for(let h=0;h<t;h++){let d=l*t+h,_=l*t+(h+1)%t;c?r.push(f,_,d):r.push(f,d,_)}};a(0,!0),a(n.length-1,!1);let o=new Ne;return o.setAttribute("position",new ae(s,3)),o.setIndex(r),o.computeVertexNormals(),o}var Tp=[["c","w","c","w"],["w","c","c","k"],["k","c","c","k"],["c","c","k","w"],["w","w","c","c"],["c","k","w","c"]];function Ep(n,t,e){let i=new Be,s={c:ie(n),w:ie("#eeece6"),k:ie("#1c1e23")},[r,a,o,l]=Tp[t%6].map(_=>s[_]),c=s.c,u=ie("#17181c"),f=ie("#23252b"),h=ie("#6f747c"),d=e?10:18;i.add(Ya([[1,.3,.19,.58],[1.5,.235,.22,.51],[2,.175,.25,.42],[2.35,.13,.26,.36],[2.58,.085,.27,.33]],d,.7),r),i.add(Ya([[-1.98,.13,.3,.5],[-1.6,.27,.2,.7],[-.9,.41,.14,.82],[-.35,.42,.13,.74],[.1,.4,.13,.68],[.55,.35,.15,.645],[1.02,.3,.19,.58]],d,.66),a),i.add(Ya([[-1.98,.035,.55,.66],[-1.4,.1,.58,.92],[-.85,.17,.6,1.1],[-.55,.185,.62,1.17],[-.44,.15,.74,1.14]],d,.75),l),i.add(Ya([[-.47,.115,.86,1.09],[-.42,.1,.88,1.07]],10),u),i.box(0,1.02,-1.3,.025,.36,.9,l);for(let _ of[-1,1]){i.add(Ya([[-1.75,.05,.17,.3],[-1.3,.17,.15,.43],[-.8,.27,.13,.55],[-.2,.33,.13,.63],[.2,.31,.17,.63],[.34,.25,.24,.6]],d-4,.6,_*.58),o),i.box(_*.6,.43,.35,.38,.2,.03,u),i.box(_*.6,.655,-.15,.3,.02,.4,u),i.box(_*.8,.2,.55,.03,.28,.5,f),i.box(_*.87,.09,-.2,.05,.06,2.7,c),i.add(new He(.2,.11,.09).rotateY(_*-.12).translate(_*.63,.8,.5),r),i.box(_*.63,.8,.452,.17,.085,.01,ie("#8fa3b5")),i.box(_*.47,.75,.5,.22,.025,.04,f);for(let[S,g,x]of[[1.62,.22,.4],[-1.5,.24,.46]])for(let[p,b]of[[.26,g],[-.26,g],[.18,x],[-.18,x]]){let y=new re().makeRotationY(_*(p>0?-.3:.3)).setPosition(_*.46,b,S+p*.55);i.box(0,0,0,.66,.03,.055,f,y)}i.box(_*.96,.24,2.36,.025,.26,.6,c),i.box(_*.9,.3,2.22,.2,.025,.24,c),i.add(new He(.035,.82,.66).translate(_*.7,.78,-2.17),u),i.box(_*.722,.98,-2.17,.012,.32,.6,c)}i.box(0,.095,-.3,1.72,.04,3.1,f),i.add(new He(1.3,.03,.62).rotateX(.42).translate(0,.24,-2.02),f);for(let _ of[-.45,-.15,.15,.45])i.box(_,.22,-2.05,.025,.22,.55,u);i.box(0,.15,2.5,1.9,.03,.28,c),i.add(new He(1.84,.022,.17).rotateX(.24).translate(0,.21,2.33),s.w),i.add(new He(1.8,.022,.15).rotateX(.42).translate(0,.28,2.18),c),i.add(new He(1.38,.045,.4).rotateX(-.12).translate(0,1.02,-2.12),c),i.add(new He(1.38,.035,.22).rotateX(-.62).translate(0,1.14,-2.35),s.w),i.box(0,.52,-2.16,1.34,.03,.24,f);for(let _ of[-.11,.11])i.box(_,.76,-2.06,.035,.52,.2,u);i.add(new Fn(.075,.09,.34,10,1,!0).rotateX(Math.PI/2).translate(0,.58,-2.06),h),i.add(new Ti(.34,14,6,0,6.3,0,1.2).scale(.82,.28,1.35).translate(0,.62,.12),u),i.add(new Ti(.165,14,10).scale(1,1.05,1.12).translate(0,.84,-.1),t%2?s.w:c),i.add(new Ti(.17,12,6,0,6.3,1.25,.5).scale(1,1,1.12).translate(0,.85,-.095),ie("#1a2434"));{let _=new ma(.33,.032,7,18,Math.PI);_.rotateX(-Math.PI/2),_.rotateY(Math.PI),_.scale(1,1,1.55),_.translate(0,.99,-.02),i.add(_,f),i.add(new He(.045,.36,.05).rotateX(-.5).translate(0,.84,.57),f);for(let S of[-1,1])i.add(new He(.05,.3,.1).rotateX(.35).translate(S*.33,.86,-.08),f)}return i.done()}function Kv(n){let t=n?16:26,e=new Be,i=ie("#1b1c1f"),s=ie("#8d939b"),r=ie("#303339"),a=[[.6,-.5],[.93,-.5],[.985,-.44],[1,-.34],[1,.34],[.985,.44],[.93,.5],[.6,.5]];e.add(new pa(a.map(o=>new zt(...o)),t).rotateZ(-Math.PI/2),i);for(let o of[-1,1]){e.add(new pr(.74,.8,t).rotateY(o*Math.PI/2).translate(o*.505,0,0),ie("#ffd21f")),e.add(new fs(.6,t).rotateY(o*Math.PI/2).translate(o*.3,0,0),r),e.add(new pr(.52,.61,t).rotateY(o*Math.PI/2).translate(o*.49,0,0),s);for(let l=0;l<(n?5:9);l++)e.add(new He(.05,.56,.1).translate(o*.43,.3,0).rotateX(l/(n?5:9)*6.2832),s);e.add(new Fn(.13,.13,.1,8).rotateZ(Math.PI/2).translate(o*.46,0,0),r)}return e.done()}function Qv(n,t,e,i){let s=e?256:512,r=document.createElement("canvas");r.width=s,r.height=s/2;let a=r.getContext("2d"),o=s/2,l=(S,g,x,p,b,y)=>{a.fillStyle=y,a.font=`800 ${g}px "Barlow Condensed",sans-serif`,a.fillText(S,x,p,b)};a.textAlign="center",a.textBaseline="middle",l("CHALK GP",o*.3,s*.5,o*.16,s*.94,"#17181c"),l(String(t),o*.56,s*.25,o*.67,s*.4,"#17181c"),l(String(t),o*.56,s*.75,o*.67,s*.4,"#ffffff");let c=new wi(r);c.colorSpace=$e,c.anisotropy=4;let u=new Be,f=(S,g,x,p,b)=>{let y=S.attributes.uv;for(let w=0;w<y.count;w++)y.setXY(w,g+(p-g)*y.getX(w),x+(b-x)*y.getY(w));u.add(S,[1,1,1])},h=Tp[i%6];f(new hn(1.24,.2).rotateY(Math.PI).rotateX(.95).translate(0,1.158,-2.363),0,.68,1,1);let d=h[0]==="k"?[.5,1]:[0,.5],_=h[3]==="k"?[.5,1]:[0,.5];f(new hn(.3,.34).rotateX(-Math.PI/2+.13).rotateY(Math.PI).translate(0,.572,1.32),d[0],0,d[1],.64);for(let S of[-1,1])f(new hn(.42,.3).rotateY(S*Math.PI/2).translate(S*.024,1.03,-1.27),_[0],0,_[1],.64);return new Te(u.done(),new Je({map:c,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}))}function jv(n,t){let e=document.createElement("canvas");e.width=256,e.height=56;let i=e.getContext("2d");i.font='700 38px "Barlow Condensed",sans-serif';let s=Math.min(240,i.measureText(n).width+30);i.fillStyle="rgba(11,30,74,.88)",i.fillRect(128-s/2,4,s,44),i.fillStyle=Ge[t],i.fillRect(128-s/2,44,s,6),i.textAlign="center",i.textBaseline="middle",i.fillText(n,128,28,226);let r=new wi(e);r.colorSpace=$e;let a=new oa(new ur({map:r,depthWrite:!1,transparent:!0,fog:!1}));return a.renderOrder=20,a}var Sc=class{constructor(t,e,i,s,r){this.scene=t,this.tier=i;let a=e.length,o=i==="high",l=i==="low",c=l?new Je({vertexColors:!0}):new ga({vertexColors:!0,roughness:.32,metalness:.12,envMap:r,envMapIntensity:.62});this.mat=c,this.items=new Map,this.lampOn=new cn({color:"#ff2a3c"}),this.lampOff=new cn({color:"#5a1a22"});let u=new He(.16,.16,.05);e.forEach((x,p)=>{let b=new ii,y=new ii,w=new Te(Ep(Ge[x.color],x.slot,l),c),v=new Te(u,this.lampOff);v.position.set(0,.34,-2.08),w.castShadow=o,w.receiveShadow=o,y.add(w,v,Qv(x,x.id%99+1,l,x.slot)),b.add(y),b.rotation.order="YXZ";let m=jv(x.name,x.color);t.add(b,m),this.items.set(x.id,{k:p,root:b,shell:y,lamp:v,tag:m,spin:0,roll:0,pitch:0,u:0,last:[null,null]})}),this.wheels=new bi(Kv(l),new Je({vertexColors:!0}),a*4),this.wheels.frustumCulled=!1,this.wheels.castShadow=o,t.add(this.wheels);let f=document.createElement("canvas");f.width=f.height=64;let h=f.getContext("2d");h.filter="none";let d=h.createRadialGradient(32,32,4,32,32,32);d.addColorStop(0,"rgba(0,0,0,.62)"),d.addColorStop(.6,"rgba(0,0,0,.42)"),d.addColorStop(1,"rgba(0,0,0,0)"),h.fillStyle=d,h.fillRect(0,0,64,64),this.blob=new bi(new hn(2.7,6).rotateX(-Math.PI/2),new cn({map:new wi(f),transparent:!0,depthWrite:!1,opacity:o?.55:.95,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),a),this.blob.frustumCulled=!1,this.blob.renderOrder=4,t.add(this.blob),this.sn=i==="low"?300:1100,this.si=0,this.sp=new Float32Array(this.sn*12);let _=new Ne;this.sa=new Ze(this.sp,3).setUsage(Ua),_.setAttribute("position",this.sa);let S=[];for(let x=0;x<this.sn;x++)S.push(x*4,x*4+1,x*4+2,x*4+1,x*4+3,x*4+2);_.setIndex(S),this.skids=new Te(_,new cn({color:"#17181c",transparent:!0,opacity:.42,depthWrite:!1,side:sn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.skids.frustumCulled=!1,this.skids.renderOrder=3,t.add(this.skids),this.dn=i==="low"?50:150,this.di=0,this.dp=new Float32Array(this.dn*3).fill(-99),this.dd=new Float32Array(this.dn*4),this.dv=new Float32Array(this.dn*3);let g=new Ne;this.pa=new Ze(this.dp,3).setUsage(Ua),this.qa=new Ze(this.dd,4).setUsage(Ua),g.setAttribute("position",this.pa),g.setAttribute("data",this.qa),this.uS={value:500},this.dust=new ds(g,new vn({transparent:!0,depthWrite:!1,uniforms:{s:this.uS},vertexShader:"attribute vec4 data;varying vec4 v;uniform float s;void main(){v=data;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(220.,s*(1.+(1.-data.a)*2.4)/max(.5,-p.z));}",fragmentShader:`varying vec4 v;void main(){float d=length(gl_PointCoord-.5)*2.;float a=v.a*(1.-smoothstep(.2,1.,d))*.42;if(a<.01)discard;gl_FragColor=vec4(v.rgb,a);
#include <colorspace_fragment>
}`})),this.dust.frustumCulled=!1,this.dust.renderOrder=8,t.add(this.dust),this.cSmoke=ie("#eeeae4"),this.cDust=ie(s.grass),this.M=new re,this.W=new re,this.E=new An(0,0,0,"YXZ"),this.Q=new en,this.V=new k,this.S=new k}puff(t,e,i,s,r,a){let o=this.di=(this.di+1)%this.dn;this.dp.set([t,e,i],o*3),this.dv.set([s,.9,r],o*3),this.dd.set([a[0],a[1],a[2],1],o*4)}mark(t,e,i,s,r,a,o){let l=t.last[e],c=t.last[e]=[i-a*.19,s,r-o*.19,i+a*.19,s,r+o*.19];if(!l)return;let u=(l[0]-c[0])**2+(l[2]-c[2])**2;if(u<.5){t.last[e]=l;return}if(u>40)return;let f=this.si=(this.si+1)%this.sn,h=f*12;this.sp.set(l,h),this.sp.set(c,h+6),this.sa.addUpdateRange(h,12),this.sa.needsUpdate=!0}pose(t,e,i,s,r){let a=this.items.get(t);if(!a)return;let o=Math.sin(e.yaw),l=Math.cos(e.yaw),c=(e.speed-a.u)/Math.max(i,.004);a.u=e.speed;let u=Math.min(1,i*8),f=-Math.atan(e.slope*(o*e.cx+l*e.cz));a.pitch+=(Math.max(-.045,Math.min(.045,-c*.0018))-a.pitch)*u,a.roll+=(Math.max(-.05,Math.min(.05,e.r*e.speed*.0012))-a.roll)*u,a.grade=(a.grade??f)+(f-(a.grade??f))*u,a.root.position.set(e.x,e.y,e.z),a.root.rotation.set(a.grade,e.yaw,0),a.shell.rotation.set(a.pitch,0,a.roll),a.shell.position.y=e.flags&Yi?Math.random()*.035:0,a.lamp.material=e.flags&Ss?this.lampOn:this.lampOff,a.spin+=e.speed*i/.35,a.root.updateMatrix();for(let S=0;S<4;S++){let g=S<2,x=S&1?1:-1,p=g?.335:.36;this.E.set(a.spin%6.2832,g?-e.steer*.32:0,0),this.W.compose(this.V.set(x*(g?.82:.8),p,g?1.62:-1.5),this.Q.setFromEuler(this.E),this.S.set(g?.33:.44,p,p)),this.wheels.setMatrixAt(a.k*4+S,this.W.premultiply(a.root.matrix))}this.M.copy(a.root.matrix).multiply(this.W.makeTranslation(0,.035,0)),this.blob.setMatrixAt(a.k,this.M);let h=Math.hypot(s.position.x-e.x,s.position.z-e.z),d=e.flags&wr,_=e.flags&Yi;if(d&&!_&&h<120)for(let S=0;S<2;S++){let g=S?.79:-.79;this.mark(a,S,e.x-o*1.5-l*g,e.y+.025,e.z-l*1.5+o*g,-l,o)}else a.last[0]=a.last[1]=null;if((d||_)&&Math.abs(e.speed)>9&&h<70&&Math.random()<i*(this.tier==="low"?14:34)){let S=Math.random()<.5?.8:-.8;this.puff(e.x-o*1.7-l*S,e.y+.3,e.z-l*1.7+o*S,e.vx*.25,e.vz*.25,_?this.cDust:this.cSmoke)}if(a.tag.visible=!r&&h<130&&h>5,a.tag.visible){let S=Math.max(2.6,h*.115);a.tag.position.set(e.x,e.y+1.7+S*.14,e.z),a.tag.scale.set(S,S*.22,1),a.tag.material.opacity=Math.min(1,(130-h)/40)}}end(t,e){this.uS.value=e,this.wheels.instanceMatrix.needsUpdate=this.blob.instanceMatrix.needsUpdate=!0;for(let i=0;i<this.dn;i++)this.dd[i*4+3]<=0||(this.dd[i*4+3]=Math.max(0,this.dd[i*4+3]-t*1.5),this.dp[i*3]+=this.dv[i*3]*t,this.dp[i*3+1]+=this.dv[i*3+1]*t,this.dp[i*3+2]+=this.dv[i*3+2]*t);this.pa.needsUpdate=this.qa.needsUpdate=!0}ghost(t){if(!this.gh){let e=new Te(Ep("#ffffff",4,!0),new cn({color:"#9fd0ff",transparent:!0,opacity:.34,depthWrite:!1}));e.renderOrder=9,this.scene.add(e),this.gh=e}this.gh.visible=!!t,t&&(this.gh.position.set(t.x,t.y,t.z),this.gh.rotation.y=t.yaw)}hide(t,e){let i=this.items.get(t);i&&(i.root.visible=!e)}};var Mn={steer:0,throttle:0,brake:0,touch:matchMedia("(pointer: coarse)").matches},Ts=new Set,$a=0,Su=!1,bu=!1,Ki=new Set,Mu={ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",ArrowUp:"g",KeyW:"g",ArrowDown:"b",KeyS:"b",Space:"b"};addEventListener("keydown",n=>{n.target.matches?.("input")||(Mu[n.code]&&(Ts.add(Mu[n.code]),document.body.dataset.screen==="race"&&n.preventDefault()),n.repeat||Ki.add(n.code))});addEventListener("keyup",n=>Ts.delete(Mu[n.code]));addEventListener("blur",()=>{Ts.clear(),Su=bu=!1,$a=0});function Ap(n,t,e,i){let s=null,r=0,a=()=>Math.min(78,Math.max(48,innerWidth*.085)),o=t.parentElement,l=f=>{let h=a(),d=f-r;d>h&&(r=f-h,d=h),d<-h&&(r=f+h,d=-h);let _=d/h;$a=Math.sign(_)*Math.max(0,(Math.abs(_)-.06)/.94)**1.25,t.style.transform=`translateX(${d}px)`};n.addEventListener("pointerdown",f=>{if(s===null){s=f.pointerId;try{n.setPointerCapture(s)}catch{}r=f.clientX,o.style.left=r+"px",o.style.top=f.clientY+"px",o.classList.add("on"),l(f.clientX),f.preventDefault()}}),n.addEventListener("pointermove",f=>{f.pointerId===s&&l(f.clientX)});let c=f=>{f.pointerId===s&&(s=null,$a=0,t.style.transform="",o.classList.remove("on"))};for(let f of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(f,c);let u=(f,h)=>{let d=new Set,_=S=>{d.delete(S.pointerId),h(d.size>0),f.classList.toggle("on",d.size>0)};f.addEventListener("pointerdown",S=>{S.preventDefault(),d.add(S.pointerId);try{f.setPointerCapture(S.pointerId)}catch{}h(!0),f.classList.add("on")});for(let S of["pointerup","pointercancel","lostpointercapture"])f.addEventListener(S,_)};u(e,f=>Su=f),u(i,f=>bu=f)}function Rp(n){let t=(Ts.has("r")?1:0)-(Ts.has("l")?1:0),e=Ts.has("g")?1:0,i=Ts.has("b")?1:0;$a&&(t=$a),Su&&(e=1),bu&&(i=1);let s=navigator.getGamepads?.()||[];for(let r of s){if(!r?.connected)continue;let a=r.axes[0]||0;Math.abs(a)>.12&&(t=Math.sign(a)*((Math.abs(a)-.12)/.88)**1.4),e=Math.max(e,r.buttons[7]?.value||0,r.buttons[0]?.pressed?1:0),i=Math.max(i,r.buttons[6]?.value||0,r.buttons[2]?.pressed?1:0)}return n&&!i&&(e=1),Mn.steer=t,Mn.throttle=e,Mn.brake=i,Mn}var Gt=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e!==void 0&&(i.textContent=e),i},F=n=>document.getElementById(n),xn=document.body,bc=n=>new Promise(t=>setTimeout(t,n)),ye={get(n,t){try{let e=localStorage.getItem("chalk."+n);return e===null?t:JSON.parse(e)}catch{return t}},set(n,t){try{localStorage.setItem("chalk."+n,JSON.stringify(t))}catch{}}},kp=Mn.touch;xn.classList.toggle("touch",kp);addEventListener("touchstart",()=>{xn.classList.contains("touch")||(Mn.touch=!0,xn.classList.add("touch"))},{once:!0,passive:!0});var xe={abs:ye.get("abs",!0),gas:ye.get("gas",kp),snd:ye.get("snd",!0),mus:ye.get("mus",!0),gfx:ye.get("gfx","auto"),man:ye.get("man",!1),line:ye.get("line",!0),ghost:ye.get("ghost",!0)},Ka=ye.get("token","");Ka||(Ka=Array.from({length:4},()=>Math.random().toString(36).slice(2,10)).join(""),ye.set("token",Ka));new URLSearchParams(location.search).has("guest")&&(Ka+=Math.random().toString(36).slice(2));var es=n=>{xn.dataset.screen=n,n!=="race"&&Pi("menu"),zp.run(n==="join")};function Sn(n){return n=Math.max(0,Math.round(n)),`${Math.floor(n/6e4)}:${(n%6e4/1e3).toFixed(3).padStart(6,"0")}`}var Cp,Qi=n=>{F("toast").textContent=n,F("toast").classList.add("on"),clearTimeout(Cp),Cp=setTimeout(()=>F("toast").classList.remove("on"),2600)},zp=new Mc(F("demo"),{...Sp[4],flip:!1}),di=yp(new URLSearchParams(location.search).get("c")||"");addEventListener("click",n=>{n.target.closest?.("button")&&mu()});document.addEventListener("gesturestart",n=>n.preventDefault());document.addEventListener("contextmenu",n=>{n.target.tagName!=="INPUT"&&n.preventDefault()});document.addEventListener("dblclick",n=>n.preventDefault());location.hostname==="127.0.0.1"&&/[?&]host/.test(location.search)&&(window.__host=new Worker("host.js"));var Za=0,Qe=0,Ps=!1,Zn="",Eu={},ui=null,fi=null,ts=new Map,Kt=null,de=new dc(ty);vc(xe.mus);fc(!xe.snd);zp.run(!0);di&&(F("dare").hidden=!1,F("dare").textContent=di.rec?`${di.rec.name} drew ${di.name} and set ${Sn(di.rec.ms)}. Your turn.`:`Someone sent you ${di.name}. Your turn.`);F("name").value=ye.get("name","");F("joinform").onsubmit=n=>{n.preventDefault();let t=F("name").value.trim();t&&(ye.set("name",t),Ii(),F("joinmsg").textContent="Connecting\u2026",F("name").blur(),!Ps&&(Ps=!0,de.connect(()=>({name:ye.get("name",t),token:Ka,color:ye.get("color",null),visible:ye.get("vis",!0),room:Zn||new URLSearchParams(location.search).get("r")||"",resume:Zn,race:Kt?.m.id||0}))))};addEventListener("pointerdown",()=>Ps&&Ii(),!0);function ty(n){switch(n.t){case"hi":case"resumed":Za=n.t==="resumed"?0:Za;break;case"hall":ui=n,ny();break;case"hallway":if(n.miss&&Za++<5){Qi("Finding your room\u2026"),de.retry();break}Za=0,Zn="",Qe=0,fi=null,to(!0);for(let t of $n.values())t.remove();$n.clear(),es("hall"),F("joinmsg").textContent="",n.msg&&Qi(n.msg),di&&de.send({t:"open"});break;case"challenged":iy(n);break;case"unask":Qa.get(n.id)?.remove(),Qa.delete(n.id);break;case"welcome":if(Za=0,Zn!==n.room.code){for(let t of $n.values())t.remove();$n.clear(),Kt&&to(!0)}if(Zn=n.room.code,Eu=n.room,Qe=n.id,ts.clear(),Kt||es("lobby"),di){let t=di;di=null,setTimeout(()=>de.send({t:"draw",...t}),300),history.replaceState(null,"",location.pathname+location.hash)}F("joinmsg").textContent="";break;case"down":xn.dataset.screen==="join"?F("joinmsg").textContent="Cannot reach the host. Trying again\u2026":Qi("Lost the host. Reconnecting\u2026");break;case"replaced":ey("You joined from another tab, so this one stopped.");break;case"toast":Qi(n.msg);break;case"track":{let t=ts.get(n.id);ts.set(n.id,n),t&&$n.has(n.id)&&($n.get(n.id).remove(),$n.delete(n.id),fi&&eo());break}case"sec":Kt&&fy(n);break;case"cut":Kt&&(Is("Track limits, lap deleted",2400,"bad"),Kt.cut=!0);break;case"record":Kt&&(Kt.beat=n.ms,Kt.lastTrace?.length>60&&de.send({t:"ghost",id:n.id,ms:n.ms,d:Kt.lastTrace}));break;case"lobby":fi=n,eo();break;case"race":hy(n);break;case"go":Kt&&(Kt.goAt=n.at);break;case"snap":Kt&&uy(n.v);break;case"control":Kt?.mine&&(Object.assign(Kt.mine,{x:n.x,z:n.z,yaw:n.yaw,vx:n.vx,vz:n.vz,i:n.i,prog:n.prog,pi:n.pi,r:0,steer:0}),Kt.auto=!1,bs(Kt.t,Kt.mine));break;case"ord":Kt&&(Kt.ord=n.o);break;case"lap":Kt&&dy(n);break;case"closing":Kt&&(Kt.closeAt=n.at);break;case"results":Kt&&Zp(n);break;case"tolobby":to();break}}function ey(n){Zn="",de.stop=!0,Ps=!1,to(),es("join"),F("joinmsg").textContent=n}var Qa=new Map;function ny(){let n=ui.people.filter(r=>r.id!==ui.me),t=ui.people.find(r=>r.id===ui.me),e=F("people2");e.textContent="",F("near").textContent=n.filter(r=>r.room!==Zn).length||"",F("alone").textContent=ui.visible?n.length?"":"Nobody else is here yet. Anyone who opens this page on the same Wi-Fi appears in this list.":"You are hidden, so nobody can see or challenge you. Change it in Settings.";let i=(r,a)=>{let o=Gt("li",a?"own":r.state);if(o.style.setProperty("--c",Ge[r.color??7]||Ge[7]),o.append(Pr(),Gt("b","",r.name),Gt("em","",a?ui.visible?"You":"You, hidden":r.state==="free"?"Free to race":r.state==="room"?"In a room":"Racing now")),!a){let l=Gt("button",r.state==="free"?"go":"","Challenge");l.disabled=r.state==="racing"||!ui.visible,l.onclick=()=>{Ii(),l.disabled=!0,de.send({t:"challenge",id:r.id})},o.append(l)}e.append(o)};i(t||{name:ye.get("name",""),color:ye.get("color",7)},!0);for(let r of n.sort((a,o)=>(a.state==="racing")-(o.state==="racing")||a.name.localeCompare(o.name)))i(r);let s=F("rooms");s.textContent="",F("norooms").hidden=ui.rooms.length>0;for(let r of ui.rooms){let a=Gt("li"),o=Gt("button","",r.full?"Full":r.phase==="lobby"?"Join":"Watch");o.disabled=r.full,o.onclick=()=>{Ii(),de.send({t:"enter",code:r.code})},a.append(Gt("span","",r.name),Gt("em","",`${r.n} of ${10}${r.phase==="lobby"?"":", racing"}`),o),s.append(a)}}function iy(n){Qa.get(n.id)?.remove();let t=Gt("div","ask"),e=Gt("button","go","Race"),i=Gt("button","","Not now");t.style.setProperty("--c",Ge[n.color??7]||Ge[7]),t.append(Gt("b","",`${n.name} challenges you`)),n.room&&t.append(Gt("small","",n.room));let s=a=>{Ii(),de.send({t:"answer",id:n.id,yes:a}),t.remove(),Qa.delete(n.id)};e.onclick=()=>s(!0),i.onclick=()=>s(!1);let r=Gt("div","acts");r.append(e,i),t.append(r),F("asks").append(t),Qa.set(n.id,t),Ji(660,.15,.2,"triangle"),setTimeout(()=>Ji(880,.2,.2,"triangle"),140),Nu(12)}F("openroom").onclick=()=>{Ii(),de.send({t:"open"})};F("tohall").onclick=()=>de.send({t:"exit"});F("hallmine").onclick=()=>Rc();F("codeform").onsubmit=n=>{n.preventDefault();let t=F("code").value.trim();t.length===4&&de.send({t:"enter",code:t}),F("code").blur()};F("o-vis").checked=ye.get("vis",!0);F("o-vis").onchange=n=>{ye.set("vis",n.target.checked),de.send({t:"visible",on:n.target.checked})};var As=()=>fi?.leader===Qe,Hp=()=>fi?.players.find(n=>n.id===Qe),Tu={day:"Noon",sunset:"Golden hour",overcast:"Overcast",dusk:"Dusk"},Au={easy:"Easy",quick:"Quick",fierce:"Fierce"},Ru={laps:["Laps",jf,n=>n],grid:["Cars on the grid",tp,n=>n?`Fill to ${n}`:"Only us"],pace:["Bot pace",Object.keys(Au),n=>Au[n]],time:["Time of day",Object.keys(Tu),n=>Tu[n]]};for(let n in Ru){let[t,e,i]=Ru[n],s=Gt("div","seg");s.setAttribute("role","radiogroup"),s.setAttribute("aria-label",t),s.id="r-"+n;for(let r of e){let a=Gt("button","",i(r));a.dataset.v=r,a.onclick=()=>de.send({t:"set",[n]:r}),s.append(a)}F("rules").append(Gt("p","lab",t),s)}F("setupbtn").onclick=()=>F("setup").showModal();F("setupclose").onclick=()=>F("setup").close();var $n=new Map,Ip="",Or="",sy=()=>{let n=new Map;for(let e of fi.players)e.vote&&n.set(e.vote,(n.get(e.vote)||0)+1);let t=null;for(let[e,i]of n)(!t||i>n.get(t))&&(t=e);return t};function eo(){let n=fi,t=F("players"),e=Math.max(0,n.set.grid-n.players.length);t.textContent="";for(let h=0;h<10;h++){let d=n.players[h],_=!d&&h<n.players.length+e,S=Gt("li",d?d.on?"":"off":_?"bot":"empty");if(S.append(Gt("i","n",h+1)),t.append(S),!d){_&&S.append(Pr(),Gt("b","","Bot"));continue}if(S.style.setProperty("--c",Ge[d.color]),S.append(Pr(),Gt("b","",d.name),Gt("em","",d.on?[d.id===Qe&&"you",d.id===n.leader&&"leader",d.wins&&`${d.wins} win${d.wins>1?"s":""}`].filter(Boolean).join(", "):"away")),As()&&d.id!==Qe&&n.phase==="lobby"){let g=Gt("button","x","\xD7");g.setAttribute("aria-label",`Remove ${d.name}`),g.onclick=()=>de.send({t:"kick",id:d.id}),S.append(g)}}let i=/^(localhost|127\.|\[)/.test(location.hostname),s=i&&n.urls[0]?n.urls[0]:location.origin+(location.pathname==="/"?"":location.pathname),r=Eu.main?s:`${s}${s.endsWith("/")?"":"/"}?r=${Zn}`;if(Cu=s,F("url").textContent=s.replace(/^https?:\/\//,"")+(Eu.main?"":`  code ${Zn}`),Ip!==r){Ip=r;let h=(0,Bp.default)(0,"L");h.addData(r),h.make();let d=h.getModuleCount(),_=F("qr");_.width=_.height=d+4;let S=_.getContext("2d");S.fillStyle="#fff",S.fillRect(0,0,d+4,d+4),S.fillStyle="#071a45";for(let g=0;g<d;g++)for(let x=0;x<d;x++)h.isDark(g,x)&&S.fillRect(x+2,g+2,1,1)}let a=n.urls.filter(h=>h!==s);F("others").hidden=!a.length,F("alts").textContent=a.map(h=>h.replace("http://","")).join("   ");let o=F("wall"),l=sy(),c=Hp()?.vote,u=ts.get(c||l||n.wall[0]);for(let[h,d]of $n)n.wall.includes(h)||(d.remove(),$n.delete(h));if(n.wall.forEach((h,d)=>{let _=ts.get(h);if(!_)return;let S=$n.get(h);if(!S){S=Gt("li");let g=Gt("button"),x=Gt("canvas"),p=Gt("div","votes");g.append(x,Gt("b","",_.name),Gt("small","",_.desc||(_.by?`Drawn by ${_.by}`:"")),p),g.onclick=()=>de.send({t:"vote",id:h}),S.append(g),S.b=g,S.v=p,$n.set(h,S);let b=qa(_);b&&Lr(x,b,{size:[280,168],full:!1,color:_.by?Ge[_.color]:"#ffffff"})}o.children[d]!==S&&o.insertBefore(S,o.children[d]||null),S.v.textContent="";for(let g of n.players)if(g.vote===h){let x=Pr();x.style.setProperty("--c",Ge[g.color]),S.v.append(x)}S.b.setAttribute("aria-pressed",c===h)}),u){let h=qa(u),d=u.id+innerWidth+innerHeight;F("fname").textContent=u.name,F("fdesc").textContent=u.desc||[u.by&&`Drawn by ${u.by}`,cc[u.env].toLowerCase()].filter(Boolean).join(", "),h&&Or!==d&&xn.dataset.screen==="lobby"&&(Or=d,requestAnimationFrame(()=>Lr(F("fplan"),h))),Gp(F("fstats"),h,u.rec)}for(let h in Ru)for(let d of F("r-"+h).children)d.setAttribute("aria-checked",String(n.set[h])===d.dataset.v),d.disabled=!As();F("summary").textContent=`${n.set.laps} lap${n.set.laps>1?"s":""}, ${n.set.grid?`${Math.max(n.set.grid,n.players.length)} cars, ${Au[n.set.pace].toLowerCase()} bots`:"no bots"}, ${Tu[n.set.time].toLowerCase()}`;let f=n.players.find(h=>h.id===n.leader);F("start").hidden=!As(),F("waiting").hidden=As(),F("waiting").textContent=n.phase==="lobby"?`Waiting for ${f?.name||"the leader"} to start`:"A race is on",F("rematch").hidden=F("tolobby").hidden=!As(),F("rwait").textContent=As()?"":`${f?.name||"The leader"} picks what happens next.`,Bu()}var Cu=location.origin;function Gp(n,t,e){if(n.textContent="",!t)return;let i=(s,r)=>{let a=Gt("div");a.append(Gt("dt","",s),Gt("dd","",r)),n.append(a)};i("Length",`${(t.len/1e3).toFixed(3)} km`),i("Corners",t.corners),i("Longest straight",`${t.straight} m`),t.bridges&&i("Bridges",t.bridges),e!==void 0&&i("Lap record",e?`${Sn(e.ms)} ${e.name}`:"Not set")}addEventListener("resize",()=>{Or="",fi&&xn.dataset.screen==="lobby"&&eo()});F("start").onclick=()=>{Ii(),de.send({t:"start"})};F("rematch").onclick=()=>de.send({t:"start",again:!0});F("tolobby").onclick=()=>de.send({t:"lobby"});F("helpbtn").onclick=()=>F("help").showModal();F("helpclose").onclick=()=>F("help").close();var Pp=["Mango","Monsoon","Copper","Lantern","Harbour","Quarry","Saffron","Willow","Falcon","Marble"],Lp=["Ring","Mile","Park","Bend","Circuit","Heights","Loop","Cross"],Fu="country",Ou=!1;for(let n of ep){let t=Gt("button","",cc[n]);t.type="button",t.dataset.v=n,t.onclick=()=>{Fu=n,Vp()},F("envs").append(t)}var Vp=()=>{for(let n of F("envs").children)n.setAttribute("aria-checked",n.dataset.v===Fu)};Vp();var We=new yc(F("sheet"),n=>{xn.classList.toggle("live",n.live);let t=n.res?.ok;F("tools").hidden=!t,F("close").hidden=!n.open,F("coach").hidden=n.live||!!n.raw.length||!!n.pts,F("note").textContent=n.note,F("note").classList.toggle("bad",!!n.res&&!t),F("undo").disabled=!n.past.length,F("clear").disabled=!n.raw.length&&!n.pts,t?(Gp(F("stats"),n.res.track),ye.set("drawing",{pts:n.pts,flip:n.flip,start:n.start}),(!F("tname").value||!Ou&&!n.live&&!n.flip&&!n.start)&&(F("tname").value=`${Pp[Math.random()*Pp.length|0]} ${Lp[Math.random()*Lp.length|0]}`)):F("stats").textContent="",F("tname").hidden=!t});F("tname").oninput=()=>Ou=!0;F("drawbtn").onclick=()=>{es("draw"),We.past=[],We.blank(),We.size(),Ou=!1,F("tname").value="",F("last").hidden=!ye.get("drawing",null),We.tell()};F("drawback").onclick=()=>{es("lobby"),Or="",eo()};F("undo").onclick=()=>We.undo();F("clear").onclick=()=>We.clear();F("last").onclick=()=>{let n=ye.get("drawing",null);n&&(We.save(),We.load(n))};F("close").onclick=()=>We.finish(!0);F("flip").onclick=()=>{We.save(),We.flip=!We.flip,We.start=-We.start,We.check()};addEventListener("keydown",n=>{xn.dataset.screen==="draw"&&(n.ctrlKey||n.metaKey)&&n.key==="z"&&(n.preventDefault(),We.undo())});F("pin").onsubmit=n=>{n.preventDefault(),We.res?.ok&&(de.send({t:"draw",pts:We.pts,flip:We.flip,start:We.start,env:Fu,name:F("tname").value}),F("tname").blur(),es("lobby"),Or="",F("strip").scrollLeft=0)};function Bu(){let n=F("colors");n.textContent="";let t=new Set(fi?.players.map(i=>i.color)),e=Hp()?.color??ye.get("color",null);Ge.forEach((i,s)=>{let r=document.createElement("button");r.type="button",r.style.setProperty("--c",i),r.setAttribute("role","radio"),r.setAttribute("aria-label",Qf[s]),r.setAttribute("aria-checked",s===e),r.disabled=t.has(s)&&s!==e||!!Kt,r.onclick=()=>{ye.set("color",s),de.send({t:"me",color:s}),Zn||Bu()},n.append(r)})}var Ac=()=>{for(let n of["abs","gas","snd","mus","gfx","man","line","ghost"])ye.set(n,xe[n]);xn.classList.toggle("autogas",xe.gas),fc(!xe.snd),vc(xe.mus),Kt?.w&&(Kt.w.aid.visible=xe.line)};F("o-abs").checked=xe.abs;F("o-gas").checked=xe.gas;F("o-snd").checked=xe.snd;F("o-mus").checked=xe.mus;F("o-gfx").value=xe.gfx;F("o-man").checked=xe.man;F("o-line").checked=xe.line;F("o-ghost").checked=xe.ghost;Ac();for(let[n,t]of[["o-abs","abs"],["o-gas","gas"],["o-snd","snd"],["o-mus","mus"],["o-man","man"],["o-line","line"],["o-ghost","ghost"]])F(n).onchange=e=>{xe[t]=e.target.checked,Ac()};F("o-gfx").onchange=n=>{xe.gfx=n.target.value,Ac(),Kt&&Qi("Graphics change from the next race.")};var Rc=()=>{Bu(),F("leaveroom").hidden=!Zn,F("perf").textContent=Kt?`${Math.round(ue.fps)} fps, ${Math.round(de.rtt)} ms to the host`:"",F("opts").open||F("opts").showModal()},Wp=()=>{let n=Kt;if(!n?.ready||!F("results").hidden)return Rc();if(F("pause").open)return F("pause").close();F("endrace").hidden=!As(),F("leaveroom2").textContent=n.done?"Leave room":"Leave race",F("pname").textContent=n.m.name;let t=n.ord.findIndex(i=>i[0]===n.watch),e=n.ord[t];F("pwhere").textContent=e?`Lap ${Math.min(n.m.laps,e[1]+1)} of ${n.m.laps}, P${t+1} of ${n.cars.length}`:"",F("pause").showModal(),Lr(F("pplan"),n.t,{trace:n.trace?.length>2?n.trace:null})};F("mine").onclick=Rc;F("menu").onclick=Wp;F("resume").onclick=()=>F("pause").close();F("psettings").onclick=()=>{F("pause").close(),Rc()};F("leaveroom").onclick=F("leaveroom2").onclick=()=>{F("opts").close(),F("pause").close(),de.send({t:"exit"})};F("optclose").onclick=()=>F("opts").close();F("endrace").onclick=()=>{F("pause").close(),de.send({t:"lobby"})};{let n=document.documentElement,t=n.requestFullscreen||n.webkitRequestFullscreen;F("full").hidden=!t,F("full").onclick=()=>{document.fullscreenElement?document.exitFullscreen?.():Promise.resolve(t.call(n)).then(()=>window.screen.orientation?.lock?.("landscape").catch(()=>{})).catch(()=>{}),F("opts").close()}}var Ke=null,ge=new pn(62,1,.3,3e3),ue={tier:"mid",cap:1.5,scale:1,fps:60,n:0,t:0,last:99,stuck:0,warm:0,shadows:!0};function ry(){if(xe.gfx!=="auto")return xe.gfx;let n="";try{let t=Ke.getContext(),e=t.getExtension("WEBGL_debug_renderer_info");n=String(t.getParameter(e?e.UNMASKED_RENDERER_WEBGL:t.RENDERER))}catch{}return/swiftshader|llvmpipe|basic render|mali-[4t]|adreno.*[ (][2-5]\d\d|powervr/i.test(n)||(navigator.deviceMemory||8)<=3?"low":Mn.touch||/intel|uhd|iris/i.test(n)||(navigator.hardwareConcurrency||8)<=4?"mid":"high"}function ay(){Ke||(Ke=new rc({canvas:F("gl"),antialias:!0,powerPreference:"high-performance",stencil:!1}),Ke.shadowMap.type=ms,Ke.toneMapping=Ta,Ke.info.autoReset=!0,F("gl").addEventListener("webglcontextlost",t=>t.preventDefault()),F("gl").addEventListener("webglcontextrestored",()=>{Kt&&location.reload()}));let n=ry();(ue.tier!==n||!ue.set)&&(ue.scale=1,ue.shadows=!0),ue.set=!0,ue.tier=n,ue.cap=n==="low"?1:1.5,ue.warm=0,ue.stuck=0,ue.last=99,Ke.shadowMap.enabled=n==="high",ku()}function ku(){if(!Ke)return;let n=innerWidth,t=innerHeight;Ke.setPixelRatio(Math.min(devicePixelRatio||1,ue.cap)*ue.scale),Ke.setSize(n,t,!1),ge.aspect=n/t,ge.updateProjectionMatrix()}addEventListener("resize",()=>{ku(),Kt&&$p()});function oy(n){let t=new Mr(Ke),e=new us,i=n.scene.children.find(r=>r.renderOrder===-10);e.add(i.clone());let s=t.fromScene(e,.02,1,3e3);return t.dispose(),s}function ly(n){if(ue.t+=n,ue.n++,ue.t<1.2)return;let t=ue.t/ue.n*1e3;if(ue.fps=1e3/t,ue.t=ue.n=0,!(++ue.warm<3||document.hidden)&&t>18.6){if(ue.stuck>=2)return;ue.last-t<.8&&ue.last<90&&ue.stuck++,ue.last=t,ue.scale>.62?(ue.scale=Math.max(.6,ue.scale*.86),ku()):ue.shadows&&ue.tier==="high"&&(ue.shadows=!1,Kt?.w.shadows(!1))}}var cy=new DataView(new ArrayBuffer(31)),Cs=new k,wu=new k,Li=new k,Nr=new k,ja=ye.get("cam",0);async function hy(n){to(!0),es("race"),F("opts").open&&F("opts").close(),F("loading").classList.remove("off"),F("loadname").textContent=n.name,Pi("grid"),F("loadby").textContent=`${n.laps} lap${n.laps>1?"s":""}, ${n.desc||(n.by?`drawn by ${n.by}`:cc[n.env])}`,F("loadgrid").textContent="";for(let o of n.cars){let l=Gt("li");l.style.setProperty("--c",Ge[o.color]),l.append(Gt("i","n",o.slot+1),Pr(),Gt("b","",o.name),Gt("span","",o.how||(o.id===Qe?"You":""))),F("loadgrid").append(l)}F("results").hidden=!0,F("msg").classList.remove("on"),F("lights").className="",F("pause").open&&F("pause").close(),F("setup").open&&F("setup").close(),F("sharebox").open&&F("sharebox").close(),n.showLine=xe.line;let t=Kt={m:n,t:null,cars:[],byId:new Map,mine:null,auto:!1,goAt:0,acc:0,sent:0,ord:[],lapT:0,best:0,last:0,stage:-1,cam:0,wrong:0,hud:0,ready:!1,watch:0,done:0,beat:n.rec?.ms||0,trace:[],lap:[],lapAt:0,secs:[],gearN:1};try{await Promise.race([Promise.all([700,800].map(o=>document.fonts.load(`${o} 40px 'Barlow Condensed'`))),bc(1500)])}catch{}if(await bc(40),Kt!==t)return;let e=t.t=hu(n.track);if(Lr(F("loadpic"),e),await bc(60),Kt!==t)return;ay();for(let o of n.cars){let l=ru(o.id);Object.assign(l,{name:o.name,color:o.color,bot:o.bot,ex:0,ez:0,eyaw:0,snap:null}),rp(e,l,o.slot),l.speed=0,t.cars.push(l),t.byId.set(o.id,l),o.id===Qe&&(t.mine=l)}t.watch=t.mine?Qe:n.cars[n.cars.length-1].id,t.w=wp(e,n,ue.tier),Ke.toneMappingExposure=t.w.pal.exp,t.env=ue.tier==="low"?null:oy(t.w),t.f=new Sc(t.w.scene,n.cars,ue.tier,t.w.pal,t.env?.texture),t.w.shadows(ue.shadows);let i=1e9,s=-1e9,r=1e9,a=-1e9;for(let o=0;o<e.n;o++)i=Math.min(i,e.x[o]),s=Math.max(s,e.x[o]),r=Math.min(r,e.z[o]),a=Math.max(a,e.z[o]);t.box={x:(i+s)/2,z:(r+a)/2,w:s-i,h:a-r},$p(),F("best").textContent=F("lastl").textContent="-:--.---",F("beatk").hidden=F("beat").hidden=!t.beat,F("beat").textContent=t.beat?`${Sn(t.beat)}`:"";for(let o of F("secs").children)o.className="";F("board").textContent="";for(let o in Br)delete Br[o];t.rows=n.cars.map(()=>{let o=Gt("li"),l=Gt("b","n"),c=Gt("i"),u=Gt("span"),f=Gt("small");return o.append(l,c,u,f),F("board").append(o),{li:o,n:l,s:u,q:f,key:""}});for(let o of t.cars)t.f.pose(o.id,o,.016,ge,!0);t.f.end(.016,500),Pu(t,0),t.w.follow(t.cars[0],ge),Ke.compile(t.w.scene,ge),Ke.render(t.w.scene,ge),await bc(30),Kt===t&&(t.ready=!0,de.send({t:"loaded"}),F("loading").classList.add("off"),Tc=performance.now(),Lu||(Lu=!0,requestAnimationFrame(Du)))}function to(n){let t=Kt;if(Kt=null,Va(),t?.w){t.env?.dispose(),t.f.wheels.dispose(),t.f.blob.dispose();for(let e of t.f.items.values())e.tag.material.map.dispose();t.w.dispose(),Ke.renderLists.dispose()}F("results").hidden=!0,xn.classList.remove("intro-on"),F("pause").open&&F("pause").close(),!n&&Ps&&(Or="",es("lobby"),fi&&eo())}function Iu(n,t,e,i){let s=Math.max(0,Math.min(.25,(e-t.stamp)/1e3)),r=t.r*s/2,a=Math.cos(r),o=Math.sin(r);return i.x=t.x+(t.vx*a+t.vz*o)*s,i.z=t.z+(t.vz*a-t.vx*o)*s,i.yaw=t.yaw+t.r*s,i}var ji={},wc={},zu=n=>Math.atan2(Math.sin(n),Math.cos(n));function uy(n){let t=Kt;if(!t.ready)return;let e=de.now(),i=6;for(let s=n.getUint8(5);s--;i+=27){let r=t.byId.get(n.getUint8(i));if(!r)continue;let a=r.spare||{};if(a.stamp=n.getUint32(i+1,!0),a.x=n.getFloat32(i+5,!0),a.z=n.getFloat32(i+9,!0),a.yaw=n.getFloat32(i+13,!0),a.vx=n.getInt16(i+17,!0)/100,a.vz=n.getInt16(i+19,!0)/100,a.r=n.getInt16(i+21,!0)/3e3,a.steer=n.getInt8(i+23)/100,a.flags=n.getUint8(i+24),a.i=n.getUint16(i+25,!0),r===t.mine){let o=t.auto;if(t.auto=!!(a.flags&np),t.auto&&!o&&(r.ex=r.ez=r.eyaw=0,r.snap=null),!t.auto){r.spare=a;continue}}r.snap&&(Iu(r,r.snap,e,ji),Iu(r,a,e,wc),r.ex+=ji.x-wc.x,r.ez+=ji.z-wc.z,r.eyaw=zu(r.eyaw+ji.yaw-wc.yaw),Math.hypot(r.ex,r.ez)>14&&(r.ex=r.ez=r.eyaw=0)),r.spare=r.snap,r.snap=a}}function dy(n){let t=Kt,e=t.byId.get(n.id)?.name;if(n.id===t.mine?.id){t.last=n.ms,t.lapT=n.total,t.cut=!1,Rs("lastl",Sn(n.ms)),F("lastl").className=n.ok?"":"bad";let i=n.ok&&(!t.best||n.ms<t.best);i&&(t.best=n.ms,Rs("best",Sn(n.ms))),F("best").className=n.fl?"purple":"",n.lap>=t.m.laps?(t.done=n.total,Is("Finished",4e3),pu(),Pi("results")):(n.lap===t.m.laps-1&&Pi("last"),Is(n.lap===t.m.laps-1?"Last lap":n.fl&&n.lap>1?"Fastest lap":i&&n.lap>1?"Best lap":Sn(n.ms),2200,n.fl&&n.lap>1?"purple":""),Ji(880,.12,.2,"triangle"))}else n.lap>=t.m.laps&&!t.first?Is(`${e} wins`,2600):n.fl&&n.lap>1&&Is(`Fastest lap ${e} ${Sn(n.ms)}`,2200,"purple");n.lap>=t.m.laps&&(t.first=!0)}function fy(n){let t=Kt;if(n.id!==t.watch)return;if(n.k===0)for(let i of F("secs").children)i.className="";let e=F("secs").children[n.k];e.className=["yellow","green","purple"][n.c],e.textContent=(n.ms/1e3).toFixed(2),clearTimeout(t.secT),n.k===2&&(t.secT=setTimeout(()=>{[...F("secs").children].forEach((i,s)=>{i.className="",i.textContent="S"+(s+1)})},4e3))}var Dp;function Is(n,t,e=""){F("msg").textContent=n,F("msg").className="on "+e,clearTimeout(Dp),Dp=setTimeout(()=>F("msg").classList.remove("on"),t)}function Pu(n,t){let e=n.box,i=Math.tan(ge.fov*Math.PI/360),s=Math.max(e.h/2/i,e.w/2/i/ge.aspect)*1.18+20;Li.set(e.x,s,e.z+1),Nr.set(e.x,0,e.z),t||(ge.up.set(0,0,-1),ge.position.copy(Li),ge.lookAt(Nr),ge.up.set(0,1,0)),n.w.scene.fog.near=260+(1-t)*4e3,n.w.scene.fog.far=1700+(1-t)*6e3}var Np=new en,Up=new en,Ec=new k;function Fp(n,t,e,i){let s=Math.sin(t.yaw),r=Math.cos(t.yaw),a=Math.max(0,t.speed),o=ja;if(o===2)Li.set(t.x-s*.35,t.y+1.12,t.z-r*.35),Nr.set(t.x+s*14,t.y+.8,t.z+r*14),Cs.copy(Li),wu.copy(Nr);else{let c=(o?4.7:6.4)+a*.012,u=o?1.7:2.5,f=n.camYaw??t.yaw;f+=zu(t.yaw-f)*(i?1:1-Math.exp(-e*7)),n.camYaw=f;let h=Math.sin(f),d=Math.cos(f);Li.set(t.x-h*c,t.y+u,t.z-d*c),n.camY=i||n.camY==null?Li.y:n.camY+(Li.y-n.camY)*(1-Math.exp(-e*9)),Li.y=Math.max(n.camY,t.y+.9),Nr.set(t.x+h*7,t.y+1,t.z+d*7),Cs.copy(Li),wu.copy(Nr)}let l=62+Math.min(16,a*.2);Math.abs(ge.fov-l)>.05&&(ge.fov+=(l-ge.fov)*(i?1:Math.min(1,e*4)),ge.updateProjectionMatrix()),t.flags&Yi&&a>6&&!matchMedia("(prefers-reduced-motion:reduce)").matches&&(Cs.y+=(Math.random()-.5)*.07),ge.position.copy(Cs),ge.lookAt(wu)}var Tc=0,Lu=!1;function Du(n){let t=Kt;if(!t||!t.ready){t?requestAnimationFrame(Du):Lu=!1;return}requestAnimationFrame(Du);let e=(n-Tc)/1e3;if(e<=0)return;Tc=n;let i=Math.min(.1,e),s=de.now(),r=t.t,a=t.mine,o=t.goAt&&s>=t.goAt;e<.3&&ly(e);let l=Rp(xe.gas),c=a&&!t.auto;Ki.has("KeyC")&&qp(),Ki.has("KeyR")&&Xp(),Ki.has("KeyH")&&xn.classList.toggle("nohud"),Ki.has("KeyE")&&(t.gearN=Math.min(8,t.gearN+1)),Ki.has("KeyQ")&&(t.gearN=Math.max(1,t.gearN-1)),Ki.clear();for(let p of t.cars){if(p===a&&c)continue;let b=p.snap;if(b){Iu(p,b,s,ji);let y=Math.exp(-i*8);p.ex*=y,p.ez*=y,p.eyaw*=y,p.x=ji.x+p.ex,p.z=ji.z+p.ez,p.yaw=ji.yaw+p.eyaw,p.vx=b.vx,p.vz=b.vz,p.r=b.r,p.steer=b.steer,p.flags=b.flags,p.i=b.i,p.speed=b.vx*Math.sin(p.yaw)+b.vz*Math.cos(p.yaw),bs(r,p)}}if(c){if(o){t.acc=Math.min(t.acc+i,.12);let p={steer:l.steer,throttle:l.throttle,brake:l.brake};if(xe.man&&!Mn.touch){let y=a.speed,w=(t.gearN-1)*11,v=t.gearN*11.6;t.gearN<8&&y>v?p.throttle=0:y<w*.8&&(p.throttle*=.4)}if(xe.abs){let y=hp(r,a,.12)*.99,w=a.speed-y;w>1.2?(p.brake=Math.max(p.brake,Math.min(1,w/5)),p.throttle=0):w>0&&(p.throttle=Math.min(p.throttle,.3))}for(;t.acc>=lc;){t.acc-=lc;let y=cp(a,t.cars);t.tow=y,op(r,a,p,lc,y),a.hit>2.5&&(xc(a.hit),Nu(a.hit));for(let w of t.cars)if(w!==a){let v=lp(a,w,(w.bot,.5));v>1.5&&(xc(v),Nu(v))}sp(r,a)&&(t.lastTrace=t.lap,t.lap=[],t.lapAt=s,t.trace=[])}for(t.lapAt||(t.lapAt=t.goAt);t.lap.length/3*100<=s-t.lapAt&&t.lap.length<7200;)t.lap.push(Math.round(a.x*10),Math.round(a.z*10),Math.round(a.yaw*100));s-(t.trT||0)>120&&(t.trT=s,t.trace.push([a.x,a.z]),t.trace.length>1400&&t.trace.shift()),t.gas=p.throttle,t.brk=p.brake;let b=Math.sin(a.yaw)*a.cx+Math.cos(a.yaw)*a.cz<-.2;t.wrong=b||Math.abs(a.speed)<2.5&&s-t.goAt>4e3?t.wrong+i:0,F("putback").hidden=!(t.wrong>1.4&&!t.done),b&&t.wrong>.6&&s-(t.ww||0)>1500&&(t.ww=s,Is("Wrong way",1600,"bad"))}s-t.sent>1e3/Kf-3&&(t.sent=s,py(a,s-t.acc*1e3))}else t.auto&&!t.done&&o&&!document.hidden&&s-(t.askT||0)>600&&(t.askT=s,t.acc=0,de.send({t:"back"}));let u=a&&!t.done;u&&(t.watch=a.id);let f=t.byId.get(t.watch)||t.cars[0];xn.classList.toggle("idle",!u),F("watch").hidden!==!!u&&(F("watch").hidden=!!u);let h=a?.x,d=a?.z,_=a?.yaw;c&&o&&(a.x+=a.vx*t.acc,a.z+=a.vz*t.acc,a.yaw+=a.r*t.acc);let S=t.goAt?t.goAt-s:1e9,g=1-Math.max(0,Math.min(1,(S-4300)/2900));if(xn.classList.toggle("intro-on",g<=.35),g<=0)Pu(t,0),t.w.scene.fog.near=4e3,t.w.scene.fog.far=9e3;else if(g<1){ge.fov=62,ge.updateProjectionMatrix(),Pu(t,0),Ec.copy(ge.position),Np.copy(ge.quaternion),t.camYaw=null,Fp(t,f,i,!0),Up.copy(ge.quaternion),Cs.copy(ge.position);let p=g*g*(3-2*g),b=p**.55;ge.position.lerpVectors(Ec,Cs,b),ge.position.y=Ec.y+(Cs.y-Ec.y)*b,ge.quaternion.slerpQuaternions(Np,Up,p*p);let y=t.w.pal.fog;t.w.scene.fog.near=4e3+(y[0]-4e3)*p,t.w.scene.fog.far=9e3+(y[1]-9e3)*p}else t.w.scene.fog.near=t.w.pal.fog[0],t.w.scene.fog.far=t.w.pal.fog[1],Fp(t,f,i,t.lastWatch!==t.watch),t.lastWatch=t.watch;for(let p of t.cars)t.f.pose(p.id,p,i,ge,p===f);{let p=t.m.rec?.ghost,b=null;if(p&&xe.ghost&&o&&u&&t.lapAt){let y=(s-t.lapAt)/100,w=Math.floor(y)*3,v=y%1;if(w>=0&&w+5<p.length){let m=t.gc||(t.gc=ru(0));m.x=(p[w]+(p[w+3]-p[w])*v)/10,m.z=(p[w+1]+(p[w+4]-p[w+1])*v)/10,m.yaw=p[w+2]/100+zu((p[w+5]-p[w+2])/100)*v,bs(r,m,!t.gi),t.gi=1,b=m}}(b||t.f.gh)&&t.f.ghost(b)}t.f.hide(f.id,ja===2&&g>=1),t.f.end(i,Ke.domElement.height*.9),t.w.follow(f,ge),t.w.time(n/1e3);let x=!t.goAt||S>4e3?0:S>0?Math.min(5,1+Math.floor((4e3-S)/800)):S>-1300?9:10;if(x!==t.stage){t.stage=x,t.w.lights(x===10?0:x);let p=F("lights");p.className=x>0&&x<10?x===9?"on g":"on":"",[...p.children].forEach((b,y)=>b.className=x<9&&y<x?"r":""),x>0&&x<6&&Ji(392,.14,.22),x===9&&(Ji(784,.5,.28),Pi("race"))}Ke.render(t.w.scene,ge),c&&(a.x=h,a.z=d,a.yaw=_),n-t.hud>90&&(t.hud=n,gy(t,f,l,s,o,u))}function py(n,t){if(!de.open)return;let e=cy;e.setUint8(0,1),e.setUint32(1,Math.max(0,Math.round(t)),!0),[n.x,n.z,n.yaw,n.vx,n.vz,n.r].forEach((i,s)=>e.setFloat32(5+s*4,i,!0)),e.setInt8(29,Math.round(n.steer*100)),e.setUint8(30,n.flags),de.raw(e.buffer)}var Nu=n=>{if(Mn.touch)try{navigator.vibrate?.(Math.min(60,n*5))}catch{}};function Xp(){let n=Kt;!n?.mine||n.auto||!n.goAt||de.now()<n.goAt||de.now()-(n.putT||0)<2500||(n.putT=de.now(),ap(n.t,n.mine),n.wrong=0,F("putback").hidden=!0,n.camYaw=null)}F("putback").onclick=Xp;var qp=()=>{ja=(ja+1)%3,ye.set("cam",ja)};F("cam").onclick=qp;var Yp=n=>{let t=Kt;if(!t)return;let e=t.cars.findIndex(i=>i.id===t.watch);t.watch=t.cars[(e+n+t.cars.length)%t.cars.length].id};F("prev").onclick=()=>Yp(-1);F("next").onclick=()=>Yp(1);Ap(F("steer"),document.querySelector("#stick b"),F("gas"),F("brake"));var Br={},Rs=(n,t)=>{Br[n]!==t&&(Br[n]=t,F(n).textContent=t)},my=()=>{let n=navigator.getGamepads&&[...navigator.getGamepads()].some(t=>t?.connected);return Mn.touch?[xe.gas?"Throttle is automatic. Drag on the left to steer.":"Hold Throttle when the lights go green.","Drag anywhere on the left half to steer.","Hold Brake before red dashes on the road."]:n?["Hold the right trigger when the lights go green.","Steer with the left stick.","Left trigger brakes."]:[xe.gas?"Throttle is automatic.":"Hold the up arrow when the lights go green.","Steer with the left and right arrows.","Press R to return to the track, Esc for the menu."]};function gy(n,t,e,i,s,r){let a=n.ord.length?n.ord:n.cars.map(p=>[p.id,0,p.prog,0]),o=a.findIndex(p=>p[0]===t.id),l=a[o],c=pc(t.speed),u=xe.man&&!Mn.touch&&r,f=u?Math.max(.08,Math.min(1,(t.speed-(n.gearN-1)*9)/24)):c.rpm;Rs("kmh",Math.round(Math.abs(t.speed)*3.6)),Rs("gear",t.speed<-.5?"R":u?n.gearN:c.n),F("rev").firstElementChild.style.clipPath=`inset(0 ${(100-Math.round(f*15)/15*100).toFixed(1)}% 0 0)`,F("tbar").style.transform=`scaleX(${r&&s?n.gas||0:r?e.throttle:t.flags&Ss?0:1})`,F("bbar").style.transform=`scaleX(${r&&s?n.brk||0:t.flags&Ss?1:0})`,Rs("lap",`Lap ${Math.min(n.m.laps,(l?.[1]||0)+1)} of ${n.m.laps}`),Rs("now",n.done?Sn(n.done):s?Sn(i-n.goAt-(r?n.lapT:0)):"0:00.000"),F("now").className=n.cut?"bad":"",r||Rs("who",`${n.done?"Watching":"Spectating"} ${t.name}`);let h=a[0],d=innerHeight<480||innerWidth<innerHeight,_=d?Math.max(0,Math.min(o-2,a.length-5)):0,S=d?_+5:99;if(a.forEach((p,b)=>{let y=n.rows[b],w=n.byId.get(p[0]);if(!y||!w)return;let v=p[3]?"Finished":b?"+"+(Math.max(0,h[2]-p[2])/Math.max(28,w.speed)).toFixed(1):"Leader",m=b>=_&&b<S,M=p[0]+v+m;y.key!==M&&(y.key=M,y.n.textContent=b+1,y.s.textContent=w.name,y.q.textContent=v,y.li.style.setProperty("--c",Ge[w.color]),y.li.className=w.id===n.mine?.id?"me":"",y.li.hidden=!m)}),n.closeAt&&!n.done&&r){let p=Math.ceil((n.closeAt-i)/1e3);p>=0&&p!==n.cs&&(p%10===0||p<=5)&&(n.cs=p,Is(`Race closes in ${p}`,900))}let g="";if(r&&ye.get("taught",0)<2){let p=n.hints||(n.hints=my()),b=i-n.goAt;g=!n.goAt||b<2500?n.goAt&&b>-5e3?p[0]:"":b<7500?p[1]:b<13e3?p[2]:"",b>13500&&!n.taught&&(n.taught=!0,ye.set("taught",ye.get("taught",0)+1))}Br.hint2!==g&&(g&&(F("hint2").textContent=g),Br.hint2=g,F("hint2").classList.toggle("on",!!g)),xy(n,t);let x=n.cars.map(p=>({u:p.speed,gas:p===t?p===n.mine&&!s?e.throttle:!(p.flags&1):!0,vol:p===t?1:Math.max(0,1-Math.hypot(p.x-t.x,p.z-t.z)/60)*.7})).filter(p=>p.vol>0).sort((p,b)=>b.vol-p.vol).slice(0,3);!s&&x[0]&&e.throttle&&(x[0].u=9+Math.random()*2),F("results").hidden&&(mc(x),gc(t.flags&wr&&!(t.flags&Yi)?1:0,t.speed))}var Ja=null,Di=null;function $p(){let n=Kt;if(!n?.t)return;let t=F("map"),e=Math.min(2,devicePixelRatio||1),i=t.getBoundingClientRect(),s=Math.max(80,i.width)*e;t.width=t.height=s,Ja=document.createElement("canvas"),Ja.width=Ja.height=s;let r=Ja.getContext("2d"),a=n.box,o=(s-34*e)/Math.max(a.w,a.h);Di={k:o,x:s/2-a.x*o,y:s/2-a.z*o,d:e};let l=()=>{r.beginPath();for(let c=0;c<n.t.n;c+=2)r.lineTo(n.t.x[c]*o+Di.x,n.t.z[c]*o+Di.y);r.closePath()};r.lineJoin="round",r.strokeStyle="#ffffff",r.lineWidth=3*e,l(),r.stroke()}function xy(n,t){let e=F("map"),i=e.getContext("2d");i.clearRect(0,0,e.width,e.height),i.drawImage(Ja,0,0);let s=(r,a)=>{i.beginPath(),i.arc(r.x*Di.k+Di.x,r.z*Di.k+Di.y,a*Di.d,0,7),i.fillStyle=Ge[r.color],i.fill(),i.lineWidth=1.5*Di.d,i.strokeStyle=r===t?"#fff":"#23252c",i.stroke()};for(let r of n.cars)r!==t&&s(r,4);s(t,6.5)}var Fr=null,Ur="class";function Zp(n){let t=Kt;Fr=n,Va(),Pi("results"),F("pause").open&&F("pause").close();let e=n.rows.findIndex(a=>a.id===Qe),i=n.rows[0],s=n.rows[e];F("winner").textContent=e===0?"You win":e>0?`You finished P${e+1}`:`${i.name} wins`;let r=n.rows.filter(a=>a.best).sort((a,o)=>a.best-o.best)[0];F("rsub").textContent=[`${t.m.name}, ${t.m.laps} lap${t.m.laps>1?"s":""}`,r&&`Fastest lap ${Sn(r.best)} by ${r.id===Qe?"you":r.name}`].filter(Boolean).join(". "),Ur="class",Jp(),F("results").hidden=!1,F("putback").hidden=!0,t.done||(t.done=1),F("share").hidden=!ts.get(t.m.wall)}for(let n of F("tabs").children)n.onclick=()=>{Ur=n.dataset.t,Jp()};function Jp(){let n=Fr,t=F("rbody");t.textContent="";for(let c of F("tabs").children)c.setAttribute("aria-checked",c.dataset.t===Ur);let e=Math.min(...n.rows.filter(c=>c.best).map(c=>c.best)),i=n.rows[0].total,s=Math.max(...n.rows.map(c=>c.top||0)),r=c=>{let u=Gt("td","who"),f=Gt("i");return f.style.setProperty("--c",Ge[c.color]),u.append(f,Gt("b","",c.name)),u},a=Gt("table",Ur),o=Gt("tr"),l=(...c)=>c.forEach(u=>o.append(Gt("th","",u)));if(Ur==="class")l("","Driver","Time","Best lap","Top speed","Started"),a.append(o),n.rows.forEach(c=>{let u=Gt("tr",c.id===Qe?"me":""),f=c.slot-c.pos,h=Gt("td",f>0?"up":f<0?"dn":"",`P${c.slot}${f?` ${f>0?"\u25B2":"\u25BC"}${Math.abs(f)}`:""}`);u.append(Gt("td","n",c.pos),r(c),Gt("td","",c.total?c.pos===1?Sn(c.total):`+${((c.total-i)/1e3).toFixed(3)}`:`Lap ${c.lap+1}, not finished`),Gt("td",c.best===e?"purple":"",c.best?Sn(c.best):""),Gt("td",c.top===s?"purple":"",c.top?`${c.top} km/h`:""),h),a.append(u)});else if(Ur==="laps"){l("Driver");let c=Math.max(1,...n.rows.map(u=>u.laps?.length||0));for(let u=0;u<c;u++)l(`Lap ${u+1}`);a.append(o);for(let u of n.rows){let f=Gt("tr",u.id===Qe?"me":"");f.append(r(u));for(let h=0;h<c;h++){let d=u.laps?.[h];f.append(Gt("td",d?d<0?"bad":d===e?"purple":d===u.best?"green":"":"",d?Sn(Math.abs(d)):""))}a.append(f)}}else{let c=n.rows.length,u=Math.max(1,...n.rows.map(p=>p.hist?.length||0)),f=900,h=46*c+30,d=p=>60+p/u*(f-240),_=p=>28+(p-1)*46,S="http://www.w3.org/2000/svg",g=(p,b,y)=>{let w=document.createElementNS(S,p);for(let v in b)w.setAttribute(v,b[v]);return y!==void 0&&(w.textContent=y),w},x=g("svg",{viewBox:`0 0 ${f} ${h}`,class:"chart"});for(let p=0;p<=u;p++)x.append(g("line",{x1:d(p),x2:d(p),y1:10,y2:h-26,class:"gl"}),g("text",{x:d(p),y:h-4,"text-anchor":"middle",class:"ax"},p?u<12||p%2===0?`Lap ${p}`:"":"Grid"));for(let p of[...n.rows].reverse()){let b=[p.slot,...p.hist||[]],y=Ge[p.color];x.append(g("polyline",{points:b.map((w,v)=>`${d(v)},${_(w)}`).join(" "),stroke:y,class:p.id===Qe?"mine":""})),b.forEach((w,v)=>x.append(g("circle",{cx:d(v),cy:_(w),r:p.id===Qe?7:5,fill:y}))),x.append(g("text",{x:44,y:_(p.slot)+6,"text-anchor":"end"},p.slot),g("text",{x:d(b.length-1)+16,y:_(b[b.length-1])+6,class:p.id===Qe?"mt":""},p.name))}t.append(x);return}t.append(a)}var Uu=0,Kp=()=>{let n=ts.get(Kt?.m.wall),t=Fr?.rows.find(e=>e.id===Qe);for(let e of F("shape").children)e.setAttribute("aria-checked",+e.dataset.s===Uu);n&&Mp(F("card"),qa(n),{name:n.name,head:t?`P${t.pos} of ${Fr.rows.length}`:`${Fr.rows[0].name} wins`,lines:[t?.best&&`Best lap ${Sn(t.best)}`,`${(n.len/1e3).toFixed(2)} km, ${n.corners} corners`,n.by?`Drawn by ${n.by}`:""].filter(Boolean)},!!Uu)};F("share").onclick=()=>{Kp(),F("sharebox").showModal()};F("shareclose").onclick=()=>F("sharebox").close();for(let n of F("shape").children)n.onclick=()=>{Uu=+n.dataset.s,Kp()};F("saveimg").onclick=()=>F("card").toBlob(n=>{let t=new File([n],"chalk-gp.png",{type:"image/png"});if(Mn.touch&&navigator.canShare?.({files:[t]}))return navigator.share({files:[t]}).catch(()=>{});let e=Gt("a");e.href=URL.createObjectURL(n),e.download="chalk-gp.png",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),4e3)},"image/png");F("copylink").onclick=async()=>{let n=ts.get(Kt?.m.wall),t=Fr?.rows.find(i=>i.id===Qe);if(!n)return;let e=vp(Cu+(Cu.endsWith("/")?"":"/"),n,t?.best?{name:t.name,ms:t.best}:n.rec);try{await navigator.clipboard.writeText(e)}catch{let i=Gt("textarea");i.value=e,F("sharebox").append(i),i.select();let s=document.execCommand("copy");if(i.remove(),!s)return Qi("The browser blocked copying.")}Qi("Link copied. Send it to anyone who can open this site.")};addEventListener("keydown",n=>{n.target.matches?.("input")||(xn.dataset.screen==="race"&&(n.key==="Escape"||n.code==="KeyP")&&!document.querySelector("dialog[open]")&&(n.preventDefault(),Wp()),n.code==="KeyM"&&Ps&&(xe.snd=!xe.snd,F("o-snd").checked=xe.snd,Ac(),Qi(xe.snd?"Sound on":"Sound off")))});document.addEventListener("visibilitychange",()=>{document.hidden?(Va(),_c(!0)):(_c(!1),Tc=performance.now(),Ps&&!de.open&&de.ws?.readyState>1&&de.connect(de.hello))});location.hash==="#debug"&&(window.__dbg={get G(){return Kt},perf:ue,net:de,get R3(){return Ke},cam3:ge,input:Mn,snd:gu,showResults:Zp});
