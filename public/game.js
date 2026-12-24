var Km=Object.create;var _h=Object.defineProperty;var jm=Object.getOwnPropertyDescriptor;var Qm=Object.getOwnPropertyNames;var t0=Object.getPrototypeOf,e0=Object.prototype.hasOwnProperty;var n0=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},i0=(n,t)=>{for(var e in t)_h(n,e,{get:t[e],enumerable:!0})},s0=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Qm(t))!e0.call(n,s)&&s!==e&&_h(n,s,{get:()=>t[s],enumerable:!(i=jm(t,s))||i.enumerable});return n};var r0=(n,t,e)=>(e=n!=null?Km(t0(n)):{},s0(t||!n||!n.__esModule?_h(e,"default",{value:n,enumerable:!0}):e,n));var zp=n0((Bp,kp)=>{var Op=(function(){var n=function(m,S){var y=236,w=17,M=m,_=e[S],b=null,T=0,C=null,I=[],U={},L=function(X,$){T=M*4+17,b=(function(Y){for(var W=new Array(Y),nt=0;nt<Y;nt+=1){W[nt]=new Array(Y);for(var xt=0;xt<Y;xt+=1)W[nt][xt]=null}return W})(T),k(0,0),k(T-7,0),k(0,T-7),K(),it(),st(X,$),M>=7&&dt(X),C==null&&(C=Ot(M,_,I)),lt(C,$)},k=function(X,$){for(var Y=-1;Y<=7;Y+=1)if(!(X+Y<=-1||T<=X+Y))for(var W=-1;W<=7;W+=1)$+W<=-1||T<=$+W||(0<=Y&&Y<=6&&(W==0||W==6)||0<=W&&W<=6&&(Y==0||Y==6)||2<=Y&&Y<=4&&2<=W&&W<=4?b[X+Y][$+W]=!0:b[X+Y][$+W]=!1)},V=function(){for(var X=0,$=0,Y=0;Y<8;Y+=1){L(!0,Y);var W=s.getLostPoint(U);(Y==0||X>W)&&(X=W,$=Y)}return $},it=function(){for(var X=8;X<T-8;X+=1)b[X][6]==null&&(b[X][6]=X%2==0);for(var $=8;$<T-8;$+=1)b[6][$]==null&&(b[6][$]=$%2==0)},K=function(){for(var X=s.getPatternPosition(M),$=0;$<X.length;$+=1)for(var Y=0;Y<X.length;Y+=1){var W=X[$],nt=X[Y];if(b[W][nt]==null)for(var xt=-2;xt<=2;xt+=1)for(var yt=-2;yt<=2;yt+=1)xt==-2||xt==2||yt==-2||yt==2||xt==0&&yt==0?b[W+xt][nt+yt]=!0:b[W+xt][nt+yt]=!1}},dt=function(X){for(var $=s.getBCHTypeNumber(M),Y=0;Y<18;Y+=1){var W=!X&&($>>Y&1)==1;b[Math.floor(Y/3)][Y%3+T-8-3]=W}for(var Y=0;Y<18;Y+=1){var W=!X&&($>>Y&1)==1;b[Y%3+T-8-3][Math.floor(Y/3)]=W}},st=function(X,$){for(var Y=_<<3|$,W=s.getBCHTypeInfo(Y),nt=0;nt<15;nt+=1){var xt=!X&&(W>>nt&1)==1;nt<6?b[nt][8]=xt:nt<8?b[nt+1][8]=xt:b[T-15+nt][8]=xt}for(var nt=0;nt<15;nt+=1){var xt=!X&&(W>>nt&1)==1;nt<8?b[8][T-nt-1]=xt:nt<9?b[8][15-nt-1+1]=xt:b[8][15-nt-1]=xt}b[T-8][8]=!X},lt=function(X,$){for(var Y=-1,W=T-1,nt=7,xt=0,yt=s.getMaskFunction($),Rt=T-1;Rt>0;Rt-=2)for(Rt==6&&(Rt-=1);;){for(var Kt=0;Kt<2;Kt+=1)if(b[W][Rt-Kt]==null){var N=!1;xt<X.length&&(N=(X[xt]>>>nt&1)==1);var H=yt(W,Rt-Kt);H&&(N=!N),b[W][Rt-Kt]=N,nt-=1,nt==-1&&(xt+=1,nt=7)}if(W+=Y,W<0||T<=W){W-=Y,Y=-Y;break}}},wt=function(X,$){for(var Y=0,W=0,nt=0,xt=new Array($.length),yt=new Array($.length),Rt=0;Rt<$.length;Rt+=1){var Kt=$[Rt].dataCount,N=$[Rt].totalCount-Kt;W=Math.max(W,Kt),nt=Math.max(nt,N),xt[Rt]=new Array(Kt);for(var H=0;H<xt[Rt].length;H+=1)xt[Rt][H]=255&X.getBuffer()[H+Y];Y+=Kt;var rt=s.getErrorCorrectPolynomial(N),gt=a(xt[Rt],rt.getLength()-1),St=gt.mod(rt);yt[Rt]=new Array(rt.getLength()-1);for(var H=0;H<yt[Rt].length;H+=1){var Wt=H+St.getLength()-yt[Rt].length;yt[Rt][H]=Wt>=0?St.getAt(Wt):0}}for(var $t=0,H=0;H<$.length;H+=1)$t+=$[H].totalCount;for(var he=new Array($t),oe=0,H=0;H<W;H+=1)for(var Rt=0;Rt<$.length;Rt+=1)H<xt[Rt].length&&(he[oe]=xt[Rt][H],oe+=1);for(var H=0;H<nt;H+=1)for(var Rt=0;Rt<$.length;Rt+=1)H<yt[Rt].length&&(he[oe]=yt[Rt][H],oe+=1);return he},Ot=function(X,$,Y){for(var W=o.getRSBlocks(X,$),nt=l(),xt=0;xt<Y.length;xt+=1){var yt=Y[xt];nt.put(yt.getMode(),4),nt.put(yt.getLength(),s.getLengthInBits(yt.getMode(),X)),yt.write(nt)}for(var Rt=0,xt=0;xt<W.length;xt+=1)Rt+=W[xt].dataCount;if(nt.getLengthInBits()>Rt*8)throw"code length overflow. ("+nt.getLengthInBits()+">"+Rt*8+")";for(nt.getLengthInBits()+4<=Rt*8&&nt.put(0,4);nt.getLengthInBits()%8!=0;)nt.putBit(!1);for(;!(nt.getLengthInBits()>=Rt*8||(nt.put(y,8),nt.getLengthInBits()>=Rt*8));)nt.put(w,8);return wt(nt,W)};U.addData=function(X,$){$=$||"Byte";var Y=null;switch($){case"Numeric":Y=c(X);break;case"Alphanumeric":Y=u(X);break;case"Byte":Y=d(X);break;case"Kanji":Y=h(X);break;default:throw"mode:"+$}I.push(Y),C=null},U.isDark=function(X,$){if(X<0||T<=X||$<0||T<=$)throw X+","+$;return b[X][$]},U.getModuleCount=function(){return T},U.make=function(){if(M<1){for(var X=1;X<40;X++){for(var $=o.getRSBlocks(X,_),Y=l(),W=0;W<I.length;W++){var nt=I[W];Y.put(nt.getMode(),4),Y.put(nt.getLength(),s.getLengthInBits(nt.getMode(),X)),nt.write(Y)}for(var xt=0,W=0;W<$.length;W++)xt+=$[W].dataCount;if(Y.getLengthInBits()<=xt*8)break}M=X}L(!1,V())},U.createTableTag=function(X,$){X=X||2,$=typeof $>"u"?X*4:$;var Y="";Y+='<table style="',Y+=" border-width: 0px; border-style: none;",Y+=" border-collapse: collapse;",Y+=" padding: 0px; margin: "+$+"px;",Y+='">',Y+="<tbody>";for(var W=0;W<U.getModuleCount();W+=1){Y+="<tr>";for(var nt=0;nt<U.getModuleCount();nt+=1)Y+='<td style="',Y+=" border-width: 0px; border-style: none;",Y+=" border-collapse: collapse;",Y+=" padding: 0px; margin: 0px;",Y+=" width: "+X+"px;",Y+=" height: "+X+"px;",Y+=" background-color: ",Y+=U.isDark(W,nt)?"#000000":"#ffffff",Y+=";",Y+='"/>';Y+="</tr>"}return Y+="</tbody>",Y+="</table>",Y},U.createSvgTag=function(X,$,Y,W){var nt={};typeof arguments[0]=="object"&&(nt=arguments[0],X=nt.cellSize,$=nt.margin,Y=nt.alt,W=nt.title),X=X||2,$=typeof $>"u"?X*4:$,Y=typeof Y=="string"?{text:Y}:Y||{},Y.text=Y.text||null,Y.id=Y.text?Y.id||"qrcode-description":null,W=typeof W=="string"?{text:W}:W||{},W.text=W.text||null,W.id=W.text?W.id||"qrcode-title":null;var xt=U.getModuleCount()*X+$*2,yt,Rt,Kt,N,H="",rt;for(rt="l"+X+",0 0,"+X+" -"+X+",0 0,-"+X+"z ",H+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',H+=nt.scalable?"":' width="'+xt+'px" height="'+xt+'px"',H+=' viewBox="0 0 '+xt+" "+xt+'" ',H+=' preserveAspectRatio="xMinYMin meet"',H+=W.text||Y.text?' role="img" aria-labelledby="'+ee([W.id,Y.id].join(" ").trim())+'"':"",H+=">",H+=W.text?'<title id="'+ee(W.id)+'">'+ee(W.text)+"</title>":"",H+=Y.text?'<description id="'+ee(Y.id)+'">'+ee(Y.text)+"</description>":"",H+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',H+='<path d="',Kt=0;Kt<U.getModuleCount();Kt+=1)for(N=Kt*X+$,yt=0;yt<U.getModuleCount();yt+=1)U.isDark(Kt,yt)&&(Rt=yt*X+$,H+="M"+Rt+","+N+rt);return H+='" stroke="transparent" fill="black"/>',H+="</svg>",H},U.createDataURL=function(X,$){X=X||2,$=typeof $>"u"?X*4:$;var Y=U.getModuleCount()*X+$*2,W=$,nt=Y-$;return p(Y,Y,function(xt,yt){if(W<=xt&&xt<nt&&W<=yt&&yt<nt){var Rt=Math.floor((xt-W)/X),Kt=Math.floor((yt-W)/X);return U.isDark(Kt,Rt)?0:1}else return 1})},U.createImgTag=function(X,$,Y){X=X||2,$=typeof $>"u"?X*4:$;var W=U.getModuleCount()*X+$*2,nt="";return nt+="<img",nt+=' src="',nt+=U.createDataURL(X,$),nt+='"',nt+=' width="',nt+=W,nt+='"',nt+=' height="',nt+=W,nt+='"',Y&&(nt+=' alt="',nt+=ee(Y),nt+='"'),nt+="/>",nt};var ee=function(X){for(var $="",Y=0;Y<X.length;Y+=1){var W=X.charAt(Y);switch(W){case"<":$+="&lt;";break;case">":$+="&gt;";break;case"&":$+="&amp;";break;case'"':$+="&quot;";break;default:$+=W;break}}return $},ht=function(X){var $=1;X=typeof X>"u"?$*2:X;var Y=U.getModuleCount()*$+X*2,W=X,nt=Y-X,xt,yt,Rt,Kt,N,H={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},rt={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},gt="";for(xt=0;xt<Y;xt+=2){for(Rt=Math.floor((xt-W)/$),Kt=Math.floor((xt+1-W)/$),yt=0;yt<Y;yt+=1)N="\u2588",W<=yt&&yt<nt&&W<=xt&&xt<nt&&U.isDark(Rt,Math.floor((yt-W)/$))&&(N=" "),W<=yt&&yt<nt&&W<=xt+1&&xt+1<nt&&U.isDark(Kt,Math.floor((yt-W)/$))?N+=" ":N+="\u2588",gt+=X<1&&xt+1>=nt?rt[N]:H[N];gt+=`
`}return Y%2&&X>0?gt.substring(0,gt.length-Y-1)+Array(Y+1).join("\u2580"):gt.substring(0,gt.length-1)};return U.createASCII=function(X,$){if(X=X||1,X<2)return ht($);X-=1,$=typeof $>"u"?X*2:$;var Y=U.getModuleCount()*X+$*2,W=$,nt=Y-$,xt,yt,Rt,Kt,N=Array(X+1).join("\u2588\u2588"),H=Array(X+1).join("  "),rt="",gt="";for(xt=0;xt<Y;xt+=1){for(Rt=Math.floor((xt-W)/X),gt="",yt=0;yt<Y;yt+=1)Kt=1,W<=yt&&yt<nt&&W<=xt&&xt<nt&&U.isDark(Rt,Math.floor((yt-W)/X))&&(Kt=0),gt+=Kt?N:H;for(Rt=0;Rt<X;Rt+=1)rt+=gt+`
`}return rt.substring(0,rt.length-1)},U.renderTo2dContext=function(X,$){$=$||2;for(var Y=U.getModuleCount(),W=0;W<Y;W++)for(var nt=0;nt<Y;nt++)X.fillStyle=U.isDark(W,nt)?"black":"white",X.fillRect(W*$,nt*$,$,$)},U};n.stringToBytesFuncs={default:function(m){for(var S=[],y=0;y<m.length;y+=1){var w=m.charCodeAt(y);S.push(w&255)}return S}},n.stringToBytes=n.stringToBytesFuncs.default,n.createStringToBytes=function(m,S){var y=(function(){for(var M=v(m),_=function(){var it=M.read();if(it==-1)throw"eof";return it},b=0,T={};;){var C=M.read();if(C==-1)break;var I=_(),U=_(),L=_(),k=String.fromCharCode(C<<8|I),V=U<<8|L;T[k]=V,b+=1}if(b!=S)throw b+" != "+S;return T})(),w=63;return function(M){for(var _=[],b=0;b<M.length;b+=1){var T=M.charCodeAt(b);if(T<128)_.push(T);else{var C=y[M.charAt(b)];typeof C=="number"?(C&255)==C?_.push(C):(_.push(C>>>8),_.push(C&255)):_.push(w)}}return _}};var t={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},e={L:1,M:0,Q:3,H:2},i={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},s=(function(){var m=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],S=1335,y=7973,w=21522,M={},_=function(b){for(var T=0;b!=0;)T+=1,b>>>=1;return T};return M.getBCHTypeInfo=function(b){for(var T=b<<10;_(T)-_(S)>=0;)T^=S<<_(T)-_(S);return(b<<10|T)^w},M.getBCHTypeNumber=function(b){for(var T=b<<12;_(T)-_(y)>=0;)T^=y<<_(T)-_(y);return b<<12|T},M.getPatternPosition=function(b){return m[b-1]},M.getMaskFunction=function(b){switch(b){case i.PATTERN000:return function(T,C){return(T+C)%2==0};case i.PATTERN001:return function(T,C){return T%2==0};case i.PATTERN010:return function(T,C){return C%3==0};case i.PATTERN011:return function(T,C){return(T+C)%3==0};case i.PATTERN100:return function(T,C){return(Math.floor(T/2)+Math.floor(C/3))%2==0};case i.PATTERN101:return function(T,C){return T*C%2+T*C%3==0};case i.PATTERN110:return function(T,C){return(T*C%2+T*C%3)%2==0};case i.PATTERN111:return function(T,C){return(T*C%3+(T+C)%2)%2==0};default:throw"bad maskPattern:"+b}},M.getErrorCorrectPolynomial=function(b){for(var T=a([1],0),C=0;C<b;C+=1)T=T.multiply(a([1,r.gexp(C)],0));return T},M.getLengthInBits=function(b,T){if(1<=T&&T<10)switch(b){case t.MODE_NUMBER:return 10;case t.MODE_ALPHA_NUM:return 9;case t.MODE_8BIT_BYTE:return 8;case t.MODE_KANJI:return 8;default:throw"mode:"+b}else if(T<27)switch(b){case t.MODE_NUMBER:return 12;case t.MODE_ALPHA_NUM:return 11;case t.MODE_8BIT_BYTE:return 16;case t.MODE_KANJI:return 10;default:throw"mode:"+b}else if(T<41)switch(b){case t.MODE_NUMBER:return 14;case t.MODE_ALPHA_NUM:return 13;case t.MODE_8BIT_BYTE:return 16;case t.MODE_KANJI:return 12;default:throw"mode:"+b}else throw"type:"+T},M.getLostPoint=function(b){for(var T=b.getModuleCount(),C=0,I=0;I<T;I+=1)for(var U=0;U<T;U+=1){for(var L=0,k=b.isDark(I,U),V=-1;V<=1;V+=1)if(!(I+V<0||T<=I+V))for(var it=-1;it<=1;it+=1)U+it<0||T<=U+it||V==0&&it==0||k==b.isDark(I+V,U+it)&&(L+=1);L>5&&(C+=3+L-5)}for(var I=0;I<T-1;I+=1)for(var U=0;U<T-1;U+=1){var K=0;b.isDark(I,U)&&(K+=1),b.isDark(I+1,U)&&(K+=1),b.isDark(I,U+1)&&(K+=1),b.isDark(I+1,U+1)&&(K+=1),(K==0||K==4)&&(C+=3)}for(var I=0;I<T;I+=1)for(var U=0;U<T-6;U+=1)b.isDark(I,U)&&!b.isDark(I,U+1)&&b.isDark(I,U+2)&&b.isDark(I,U+3)&&b.isDark(I,U+4)&&!b.isDark(I,U+5)&&b.isDark(I,U+6)&&(C+=40);for(var U=0;U<T;U+=1)for(var I=0;I<T-6;I+=1)b.isDark(I,U)&&!b.isDark(I+1,U)&&b.isDark(I+2,U)&&b.isDark(I+3,U)&&b.isDark(I+4,U)&&!b.isDark(I+5,U)&&b.isDark(I+6,U)&&(C+=40);for(var dt=0,U=0;U<T;U+=1)for(var I=0;I<T;I+=1)b.isDark(I,U)&&(dt+=1);var st=Math.abs(100*dt/T/T-50)/5;return C+=st*10,C},M})(),r=(function(){for(var m=new Array(256),S=new Array(256),y=0;y<8;y+=1)m[y]=1<<y;for(var y=8;y<256;y+=1)m[y]=m[y-4]^m[y-5]^m[y-6]^m[y-8];for(var y=0;y<255;y+=1)S[m[y]]=y;var w={};return w.glog=function(M){if(M<1)throw"glog("+M+")";return S[M]},w.gexp=function(M){for(;M<0;)M+=255;for(;M>=256;)M-=255;return m[M]},w})();function a(m,S){if(typeof m.length>"u")throw m.length+"/"+S;var y=(function(){for(var M=0;M<m.length&&m[M]==0;)M+=1;for(var _=new Array(m.length-M+S),b=0;b<m.length-M;b+=1)_[b]=m[b+M];return _})(),w={};return w.getAt=function(M){return y[M]},w.getLength=function(){return y.length},w.multiply=function(M){for(var _=new Array(w.getLength()+M.getLength()-1),b=0;b<w.getLength();b+=1)for(var T=0;T<M.getLength();T+=1)_[b+T]^=r.gexp(r.glog(w.getAt(b))+r.glog(M.getAt(T)));return a(_,0)},w.mod=function(M){if(w.getLength()-M.getLength()<0)return w;for(var _=r.glog(w.getAt(0))-r.glog(M.getAt(0)),b=new Array(w.getLength()),T=0;T<w.getLength();T+=1)b[T]=w.getAt(T);for(var T=0;T<M.getLength();T+=1)b[T]^=r.gexp(r.glog(M.getAt(T))+_);return a(b,0).mod(M)},w}var o=(function(){var m=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],S=function(M,_){var b={};return b.totalCount=M,b.dataCount=_,b},y={},w=function(M,_){switch(_){case e.L:return m[(M-1)*4+0];case e.M:return m[(M-1)*4+1];case e.Q:return m[(M-1)*4+2];case e.H:return m[(M-1)*4+3];default:return}};return y.getRSBlocks=function(M,_){var b=w(M,_);if(typeof b>"u")throw"bad rs block @ typeNumber:"+M+"/errorCorrectionLevel:"+_;for(var T=b.length/3,C=[],I=0;I<T;I+=1)for(var U=b[I*3+0],L=b[I*3+1],k=b[I*3+2],V=0;V<U;V+=1)C.push(S(L,k));return C},y})(),l=function(){var m=[],S=0,y={};return y.getBuffer=function(){return m},y.getAt=function(w){var M=Math.floor(w/8);return(m[M]>>>7-w%8&1)==1},y.put=function(w,M){for(var _=0;_<M;_+=1)y.putBit((w>>>M-_-1&1)==1)},y.getLengthInBits=function(){return S},y.putBit=function(w){var M=Math.floor(S/8);m.length<=M&&m.push(0),w&&(m[M]|=128>>>S%8),S+=1},y},c=function(m){var S=t.MODE_NUMBER,y=m,w={};w.getMode=function(){return S},w.getLength=function(b){return y.length},w.write=function(b){for(var T=y,C=0;C+2<T.length;)b.put(M(T.substring(C,C+3)),10),C+=3;C<T.length&&(T.length-C==1?b.put(M(T.substring(C,C+1)),4):T.length-C==2&&b.put(M(T.substring(C,C+2)),7))};var M=function(b){for(var T=0,C=0;C<b.length;C+=1)T=T*10+_(b.charAt(C));return T},_=function(b){if("0"<=b&&b<="9")return b.charCodeAt(0)-48;throw"illegal char :"+b};return w},u=function(m){var S=t.MODE_ALPHA_NUM,y=m,w={};w.getMode=function(){return S},w.getLength=function(_){return y.length},w.write=function(_){for(var b=y,T=0;T+1<b.length;)_.put(M(b.charAt(T))*45+M(b.charAt(T+1)),11),T+=2;T<b.length&&_.put(M(b.charAt(T)),6)};var M=function(_){if("0"<=_&&_<="9")return _.charCodeAt(0)-48;if("A"<=_&&_<="Z")return _.charCodeAt(0)-65+10;switch(_){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+_}};return w},d=function(m){var S=t.MODE_8BIT_BYTE,y=m,w=n.stringToBytes(m),M={};return M.getMode=function(){return S},M.getLength=function(_){return w.length},M.write=function(_){for(var b=0;b<w.length;b+=1)_.put(w[b],8)},M},h=function(m){var S=t.MODE_KANJI,y=m,w=n.stringToBytesFuncs.SJIS;if(!w)throw"sjis not supported.";(function(b,T){var C=w(b);if(C.length!=2||(C[0]<<8|C[1])!=T)throw"sjis not supported."})("\u53CB",38726);var M=w(m),_={};return _.getMode=function(){return S},_.getLength=function(b){return~~(M.length/2)},_.write=function(b){for(var T=M,C=0;C+1<T.length;){var I=(255&T[C])<<8|255&T[C+1];if(33088<=I&&I<=40956)I-=33088;else if(57408<=I&&I<=60351)I-=49472;else throw"illegal char at "+(C+1)+"/"+I;I=(I>>>8&255)*192+(I&255),b.put(I,13),C+=2}if(C<T.length)throw"illegal char at "+(C+1)},_},f=function(){var m=[],S={};return S.writeByte=function(y){m.push(y&255)},S.writeShort=function(y){S.writeByte(y),S.writeByte(y>>>8)},S.writeBytes=function(y,w,M){w=w||0,M=M||y.length;for(var _=0;_<M;_+=1)S.writeByte(y[_+w])},S.writeString=function(y){for(var w=0;w<y.length;w+=1)S.writeByte(y.charCodeAt(w))},S.toByteArray=function(){return m},S.toString=function(){var y="";y+="[";for(var w=0;w<m.length;w+=1)w>0&&(y+=","),y+=m[w];return y+="]",y},S},g=function(){var m=0,S=0,y=0,w="",M={},_=function(T){w+=String.fromCharCode(b(T&63))},b=function(T){if(!(T<0)){if(T<26)return 65+T;if(T<52)return 97+(T-26);if(T<62)return 48+(T-52);if(T==62)return 43;if(T==63)return 47}throw"n:"+T};return M.writeByte=function(T){for(m=m<<8|T&255,S+=8,y+=1;S>=6;)_(m>>>S-6),S-=6},M.flush=function(){if(S>0&&(_(m<<6-S),m=0,S=0),y%3!=0)for(var T=3-y%3,C=0;C<T;C+=1)w+="="},M.toString=function(){return w},M},v=function(m){var S=m,y=0,w=0,M=0,_={};_.read=function(){for(;M<8;){if(y>=S.length){if(M==0)return-1;throw"unexpected end of file./"+M}var T=S.charAt(y);if(y+=1,T=="=")return M=0,-1;if(T.match(/^\s$/))continue;w=w<<6|b(T.charCodeAt(0)),M+=6}var C=w>>>M-8&255;return M-=8,C};var b=function(T){if(65<=T&&T<=90)return T-65;if(97<=T&&T<=122)return T-97+26;if(48<=T&&T<=57)return T-48+52;if(T==43)return 62;if(T==47)return 63;throw"c:"+T};return _},x=function(m,S){var y=m,w=S,M=new Array(m*S),_={};_.setPixel=function(I,U,L){M[U*y+I]=L},_.write=function(I){I.writeString("GIF87a"),I.writeShort(y),I.writeShort(w),I.writeByte(128),I.writeByte(0),I.writeByte(0),I.writeByte(0),I.writeByte(0),I.writeByte(0),I.writeByte(255),I.writeByte(255),I.writeByte(255),I.writeString(","),I.writeShort(0),I.writeShort(0),I.writeShort(y),I.writeShort(w),I.writeByte(0);var U=2,L=T(U);I.writeByte(U);for(var k=0;L.length-k>255;)I.writeByte(255),I.writeBytes(L,k,255),k+=255;I.writeByte(L.length-k),I.writeBytes(L,k,L.length-k),I.writeByte(0),I.writeString(";")};var b=function(I){var U=I,L=0,k=0,V={};return V.write=function(it,K){if(it>>>K)throw"length over";for(;L+K>=8;)U.writeByte(255&(it<<L|k)),K-=8-L,it>>>=8-L,k=0,L=0;k=it<<L|k,L=L+K},V.flush=function(){L>0&&U.writeByte(k)},V},T=function(I){for(var U=1<<I,L=(1<<I)+1,k=I+1,V=C(),it=0;it<U;it+=1)V.add(String.fromCharCode(it));V.add(String.fromCharCode(U)),V.add(String.fromCharCode(L));var K=f(),dt=b(K);dt.write(U,k);var st=0,lt=String.fromCharCode(M[st]);for(st+=1;st<M.length;){var wt=String.fromCharCode(M[st]);st+=1,V.contains(lt+wt)?lt=lt+wt:(dt.write(V.indexOf(lt),k),V.size()<4095&&(V.size()==1<<k&&(k+=1),V.add(lt+wt)),lt=wt)}return dt.write(V.indexOf(lt),k),dt.write(L,k),dt.flush(),K.toByteArray()},C=function(){var I={},U=0,L={};return L.add=function(k){if(L.contains(k))throw"dup key:"+k;I[k]=U,U+=1},L.size=function(){return U},L.indexOf=function(k){return I[k]},L.contains=function(k){return typeof I[k]<"u"},L};return _},p=function(m,S,y){for(var w=x(m,S),M=0;M<S;M+=1)for(var _=0;_<m;_+=1)w.setPixel(_,M,y(_,M));var b=f();w.write(b);for(var T=g(),C=b.toByteArray(),I=0;I<C.length;I+=1)T.writeByte(C[I]);return T.flush(),"data:image/gif;base64,"+T};return n})();(function(){Op.stringToBytesFuncs["UTF-8"]=function(n){function t(e){for(var i=[],s=0;s<e.length;s++){var r=e.charCodeAt(s);r<128?i.push(r):r<2048?i.push(192|r>>6,128|r&63):r<55296||r>=57344?i.push(224|r>>12,128|r>>6&63,128|r&63):(s++,r=65536+((r&1023)<<10|e.charCodeAt(s)&1023),i.push(240|r>>18,128|r>>12&63,128|r>>6&63,128|r&63))}return i}return t(n)}})();(function(n){typeof define=="function"&&define.amd?define([],n):typeof Bp=="object"&&(kp.exports=n())})(function(){return Op})});var gf=0,jh=1,xf=2;var Ps=1,_f=2,Or=3,is=0,ln=1,cn=2,Ls=0,Br=1,$a=2,Qh=3,tu=4,vf=5;var Ds=100,yf=101,Mf=102,bf=103,Sf=104,wf=200,Ef=201,Tf=202,Af=203,eu=204,nu=205,Rf=206,Cf=207,If=208,Pf=209,Lf=210,Df=211,Nf=212,Uf=213,Ff=214,pl=0,ml=1,gl=2,Er=3,xl=4,_l=5,vl=6,yl=7,Za=0,Of=1,Bf=2,gi=0,iu=1,su=2,ru=3,Ja=4,au=5,ou=6,lu=7;var cu=300,Oi=301,ss=302,Ka=303,ja=304,Tr=1e3,hi=1001,Ml=1002,Ge=1003,ql=1004;var hu=1005;var yn=1006,kf=1007;var Ns=1008;var En=1009,uu=1010,du=1011,kr=1012,Yl=1013,Qn=1014,Un=1015,ti=1016,$l=1017,Zl=1018,Us=1020,fu=35902,pu=35899,mu=1021,gu=1022,ei=1023,fi=1026,xi=1027,Jl=1028,Kl=1029,rs=1030,jl=1031;var Ql=1033,Qa=33776,to=33777,eo=33778,no=33779,tc=35840,ec=35841,nc=35842,ic=35843,sc=36196,rc=37492,ac=37496,oc=37488,lc=37489,io=37490,cc=37491,hc=37808,uc=37809,dc=37810,fc=37811,pc=37812,mc=37813,gc=37814,xc=37815,_c=37816,vc=37817,yc=37818,Mc=37819,bc=37820,Sc=37821,wc=36492,Ec=36494,Tc=36495,Ac=36283,Rc=36284,so=36285,Cc=36286;var ya=2300,bl=2301,dl=2302,Wh=2303,Xh=2400,qh=2401,Yh=2402;var zf=3200;var zr=0,Hf=1,Bi="",nn="srgb",Ma="srgb-linear",ba="linear",Ce="srgb";var fl=7680;var Gf=519,Vf=512,Wf=513,Xf=514,xu=515,qf=516,Yf=517,_u=518,vu=519,yu=35044,ro=35048;var Mu="300 es",Gn=2e3,Ar=2001;function a0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var o0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(o0.Float16Array=Float16Array);function l0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Sa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $f(){let n=Sa("canvas");return n.style.display="block",n}var Fd={},Rr=null;function wa(...n){let t="THREE."+n.shift();Rr?Rr("log",t,...n):console.log(t,...n)}function Zf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ae(...n){n=Zf(n);let t="THREE."+n.shift();if(Rr)Rr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function re(...n){n=Zf(n);let t="THREE."+n.shift();if(Rr)Rr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ui(...n){let t=n.join(" ");t in Fd||(Fd[t]=!0,ae(...n))}function Jf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Kf={[pl]:pl,[gl]:vl,[xl]:xl,[Er]:_l,[ml]:ml,[vl]:gl,[yl]:yl,[_l]:Er},pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var vh=Math.PI/180,Sl=180/Math.PI;function Fs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function Se(n,t,e){return Math.max(t,Math.min(e,n))}function c0(n,t){return(n%t+t)%t}function yh(n,t,e){return(1-e)*n+e*t}function Ic(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Pc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Pc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Qf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Pc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Tu=class Tu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Tu.prototype.isVector2=!0;var qt=Tu,on=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(d!==v||l!==h||c!==f||u!==g){let x=l*h+c*f+u*g+d*v;x<0&&(h=-h,f=-f,g=-g,v=-v,x=-x);let p=1-o;if(x<.9995){let m=Math.acos(x),S=Math.sin(m);p=Math.sin(p*m)/S,o=Math.sin(o*m)/S,l=l*p+h*o,c=c*p+f*o,u=u*p+g*o,d=d*p+v*o}else{l=l*p+h*o,c=c*p+f*o,u=u*p+g*o,d=d*p+v*o;let m=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=m,c*=m,u*=m,d*=m}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+u*d+l*f-c*h,t[e+1]=l*g+u*h+c*d-o*f,t[e+2]=c*g+u*f+o*h-l*d,t[e+3]=u*g-o*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),h=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:ae("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=i+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Au=class Au{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Od.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Od.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Mh.copy(this).projectOnVector(t),this.sub(Mh)}reflect(t){return this.sub(Mh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Au.prototype.isVector3=!0;var G=Au,Mh=new G,Od=new on,Ru=class Ru{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],g=i[8],v=s[0],x=s[3],p=s[6],m=s[1],S=s[4],y=s[7],w=s[2],M=s[5],_=s[8];return r[0]=a*v+o*m+l*w,r[3]=a*x+o*S+l*M,r[6]=a*p+o*y+l*_,r[1]=c*v+u*m+d*w,r[4]=c*x+u*S+d*M,r[7]=c*p+u*y+d*_,r[2]=h*v+f*m+g*w,r[5]=h*x+f*S+g*M,r[8]=h*p+f*y+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,g=e*d+i*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=d*v,t[1]=(s*c-u*i)*v,t[2]=(o*i-s*a)*v,t[3]=h*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bh.makeScale(t,e)),this}rotate(t){return ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bh.makeRotation(-t)),this}translate(t,e){return ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ru.prototype.isMatrix3=!0;var ce=Ru,bh=new ce,Bd=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kd=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function h0(){let n={enabled:!0,workingColorSpace:Ma,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ce&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ce&&(s.r=wr(s.r),s.g=wr(s.g),s.b=wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?ba:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ma]:{primaries:t,whitePoint:i,transfer:ba,toXYZ:Bd,fromXYZ:kd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:i,transfer:Ce,toXYZ:Bd,fromXYZ:kd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),n}var we=h0();function Pi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function wr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ar,wl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ar===void 0&&(ar=Sa("canvas")),ar.width=t.width,ar.height=t.height;let s=ar.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ar}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Sa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Pi(e[i]/255)*255):e[i]=Pi(e[i]);return{data:e,width:t.width,height:t.height}}else return ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},u0=0,Cr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=Fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sh(s[a].image)):r.push(Sh(s[a]))}else r=Sh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Sh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?wl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ae("Texture: Unable to serialize Texture."),{})}var d0=0,wh=new G,Mn=class n extends pi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=hi,s=hi,r=yn,a=Ns,o=ei,l=En,c=n.DEFAULT_ANISOTROPY,u=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=Fs(),this.name="",this.source=new Cr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wh).x}get height(){return this.source.getSize(wh).y}get depth(){return this.source.getSize(wh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ae(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ae(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Tr:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case Ml:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Tr:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case Ml:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=cu;Mn.DEFAULT_ANISOTROPY=1;var Cu=class Cu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Se(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],v=l[2],x=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(g-x)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(g+x)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,y=(f+1)/2,w=(p+1)/2,M=(u+h)/4,_=(d+v)/4,b=(g+x)/4;return S>y&&S>w?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=M/i,r=_/i):y>w?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=M/s,r=b/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=_/r,s=b/r),this.set(i,s,r,e),this}let m=Math.sqrt((x-g)*(x-g)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(m)<.001&&(m=1),this.x=(x-g)/m,this.y=(d-v)/m,this.z=(h-u)/m,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Cu.prototype.isVector4=!0;var Ne=Cu,El=class extends pi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Cr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends El{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ea=class extends Mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tl=class extends Mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Xl=class Xl{constructor(t,e,i,s,r,a,o,l,c,u,d,h,f,g,v,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,d,h,f,g,v,x)}set(t,e,i,s,r,a,o,l,c,u,d,h,f,g,v,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=v,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/or.setFromMatrixColumn(t,0).length(),r=1/or.setFromMatrixColumn(t,1).length(),a=1/or.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,f=a*d,g=o*u,v=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=h-v*c,e[9]=-o*l,e[2]=v-h*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,g=c*u,v=c*d;e[0]=h+v*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=f*o-g,e[6]=v+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,g=c*u,v=c*d;e[0]=h-v*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*u,e[9]=v-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,f=a*d,g=o*u,v=o*d;e[0]=l*u,e[4]=g*c-f,e[8]=h*c+v,e[1]=l*d,e[5]=v*c+h,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*u,e[4]=v-h*d,e[8]=g*d+f,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*d+g,e[10]=h-v*d}else if(t.order==="XZY"){let h=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+v,e[5]=a*u,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*u,e[10]=v*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(f0,t,p0)}lookAt(t,e,i){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),Zi.crossVectors(i,In),Zi.lengthSq()===0&&(Math.abs(i.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Zi.crossVectors(i,In)),Zi.normalize(),Uo.crossVectors(In,Zi),s[0]=Zi.x,s[4]=Uo.x,s[8]=In.x,s[1]=Zi.y,s[5]=Uo.y,s[9]=In.y,s[2]=Zi.z,s[6]=Uo.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],g=i[2],v=i[6],x=i[10],p=i[14],m=i[3],S=i[7],y=i[11],w=i[15],M=s[0],_=s[4],b=s[8],T=s[12],C=s[1],I=s[5],U=s[9],L=s[13],k=s[2],V=s[6],it=s[10],K=s[14],dt=s[3],st=s[7],lt=s[11],wt=s[15];return r[0]=a*M+o*C+l*k+c*dt,r[4]=a*_+o*I+l*V+c*st,r[8]=a*b+o*U+l*it+c*lt,r[12]=a*T+o*L+l*K+c*wt,r[1]=u*M+d*C+h*k+f*dt,r[5]=u*_+d*I+h*V+f*st,r[9]=u*b+d*U+h*it+f*lt,r[13]=u*T+d*L+h*K+f*wt,r[2]=g*M+v*C+x*k+p*dt,r[6]=g*_+v*I+x*V+p*st,r[10]=g*b+v*U+x*it+p*lt,r[14]=g*T+v*L+x*K+p*wt,r[3]=m*M+S*C+y*k+w*dt,r[7]=m*_+S*I+y*V+w*st,r[11]=m*b+S*U+y*it+w*lt,r[15]=m*T+S*L+y*K+w*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],g=t[3],v=t[7],x=t[11],p=t[15],m=l*f-c*h,S=o*f-c*d,y=o*h-l*d,w=a*f-c*u,M=a*h-l*u,_=a*d-o*u;return e*(v*m-x*S+p*y)-i*(g*m-x*w+p*M)+s*(g*S-v*w+p*_)-r*(g*y-v*M+x*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],g=t[12],v=t[13],x=t[14],p=t[15],m=e*o-i*a,S=e*l-s*a,y=e*c-r*a,w=i*l-s*o,M=i*c-r*o,_=s*c-r*l,b=u*v-d*g,T=u*x-h*g,C=u*p-f*g,I=d*x-h*v,U=d*p-f*v,L=h*p-f*x,k=m*L-S*U+y*I+w*C-M*T+_*b;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/k;return t[0]=(o*L-l*U+c*I)*V,t[1]=(s*U-i*L-r*I)*V,t[2]=(v*_-x*M+p*w)*V,t[3]=(h*M-d*_-f*w)*V,t[4]=(l*C-a*L-c*T)*V,t[5]=(e*L-s*C+r*T)*V,t[6]=(x*y-g*_-p*S)*V,t[7]=(u*_-h*y+f*S)*V,t[8]=(a*U-o*C+c*b)*V,t[9]=(i*C-e*U-r*b)*V,t[10]=(g*M-v*y+p*m)*V,t[11]=(d*y-u*M-f*m)*V,t[12]=(o*T-a*I-l*b)*V,t[13]=(e*I-i*T+s*b)*V,t[14]=(v*S-g*w-x*m)*V,t[15]=(u*w-d*S+h*m)*V,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,g=r*d,v=a*u,x=a*d,p=o*d,m=l*c,S=l*u,y=l*d,w=i.x,M=i.y,_=i.z;return s[0]=(1-(v+p))*w,s[1]=(f+y)*w,s[2]=(g-S)*w,s[3]=0,s[4]=(f-y)*M,s[5]=(1-(h+p))*M,s[6]=(x+m)*M,s[7]=0,s[8]=(g+S)*_,s[9]=(x-m)*_,s[10]=(1-(h+v))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=or.set(s[0],s[1],s[2]).length(),o=or.set(s[4],s[5],s[6]).length(),l=or.set(s[8],s[9],s[10]).length();r<0&&(a=-a),$n.copy(this);let c=1/a,u=1/o,d=1/l;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=u,$n.elements[5]*=u,$n.elements[6]*=u,$n.elements[8]*=d,$n.elements[9]*=d,$n.elements[10]*=d,e.setFromRotationMatrix($n),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Gn,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(i-s),h=(e+t)/(e-t),f=(i+s)/(i-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===Gn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ar)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Gn,l=!1){let c=this.elements,u=2/(e-t),d=2/(i-s),h=-(e+t)/(e-t),f=-(i+s)/(i-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===Gn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ar)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Xl.prototype.isMatrix4=!0;var me=Xl,or=new G,$n=new me,f0=new G(0,0,0),p0=new G(1,1,1),Zi=new G,Uo=new G,In=new G,zd=new me,Hd=new on,Dn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Se(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return zd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hd.setFromEuler(this),this.setFromQuaternion(Hd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";var Ta=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},m0=0,Gd=new G,lr=new on,Ti=new me,Fo=new G,ua=new G,g0=new G,x0=new on,Vd=new G(1,0,0),Wd=new G(0,1,0),Xd=new G(0,0,1),qd={type:"added"},_0={type:"removed"},cr={type:"childadded",child:null},Eh={type:"childremoved",child:null},Th=!0,Ah=!0,fn=class n extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new G,e=new Dn,i=new on,s=new G(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new ce}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Th,this.matrixWorldAutoUpdate=Ah,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.multiply(lr),this}rotateOnWorldAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.premultiply(lr),this}rotateX(t){return this.rotateOnAxis(Vd,t)}rotateY(t){return this.rotateOnAxis(Wd,t)}rotateZ(t){return this.rotateOnAxis(Xd,t)}translateOnAxis(t,e){return Gd.copy(t).applyQuaternion(this.quaternion),this.position.add(Gd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vd,t)}translateY(t){return this.translateOnAxis(Wd,t)}translateZ(t){return this.translateOnAxis(Xd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Fo.copy(t):Fo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(ua,Fo,this.up):Ti.lookAt(Fo,ua,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),lr.setFromRotationMatrix(Ti),this.quaternion.premultiply(lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qd),cr.child=t,this.dispatchEvent(cr),cr.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_0),Eh.child=t,this.dispatchEvent(Eh),Eh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qd),cr.child=t,this.dispatchEvent(cr),cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,t,g0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,x0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Th}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Th=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ah}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ah=t}};fn.DEFAULT_UP=new G(0,1,0);var di=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},v0={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let x=e.getJointPose(v,i),p=this._getHandJoint(c,v);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(v0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new di;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},tp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},bs={h:0,s:0,l:0};function Rh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=i,we.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=we.workingColorSpace){if(t=c0(t,1),e=Se(e,0,1),i=Se(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Rh(a,r,t+1/3),this.g=Rh(a,r,t),this.b=Rh(a,r,t-1/3)}return we.colorSpaceToWorking(this,s),this}setStyle(t,e=nn){function i(r){r!==void 0&&parseFloat(r)<1&&ae("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ae("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let i=tp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=wr(t.r),this.g=wr(t.g),this.b=wr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return we.workingToColorSpace(dn.copy(this),t),Math.round(Se(dn.r*255,0,255))*65536+Math.round(Se(dn.g*255,0,255))*256+Math.round(Se(dn.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(dn.copy(this),e);let i=dn.r,s=dn.g,r=dn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=nn){we.workingToColorSpace(dn.copy(this),t);let e=dn.r,i=dn.g,s=dn.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Zn),this.setHSL(Zn.h+t,Zn.s+e,Zn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Zn),t.getHSL(bs),Zn.s===0&&(Zn.h=bs.h),bs.s===0&&(bs.h=Zn.h);let i=yh(Zn.h,bs.h,e),s=yh(Zn.s,bs.s,e),r=yh(Zn.l,bs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new Zt;Zt.NAMES=tp;var Aa=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Zt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},As=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Jn=new G,Ai=new G,Ch=new G,Ri=new G,hr=new G,ur=new G,Yd=new G,Ih=new G,Ph=new G,Lh=new G,Dh=new Ne,Nh=new Ne,Uh=new Ne,Pr=class n{constructor(t=new G,e=new G,i=new G){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Jn.subVectors(t,e),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Jn.subVectors(s,e),Ai.subVectors(i,e),Ch.subVectors(t,e);let a=Jn.dot(Jn),o=Jn.dot(Ai),l=Jn.dot(Ch),c=Ai.dot(Ai),u=Ai.dot(Ch),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ri.x),l.addScaledVector(a,Ri.y),l.addScaledVector(o,Ri.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Dh.setScalar(0),Nh.setScalar(0),Uh.setScalar(0),Dh.fromBufferAttribute(t,e),Nh.fromBufferAttribute(t,i),Uh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Dh,r.x),a.addScaledVector(Nh,r.y),a.addScaledVector(Uh,r.z),a}static isFrontFacing(t,e,i,s){return Jn.subVectors(i,e),Ai.subVectors(t,e),Jn.cross(Ai).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),Jn.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;hr.subVectors(s,i),ur.subVectors(r,i),Ih.subVectors(t,i);let l=hr.dot(Ih),c=ur.dot(Ih);if(l<=0&&c<=0)return e.copy(i);Ph.subVectors(t,s);let u=hr.dot(Ph),d=ur.dot(Ph);if(u>=0&&d<=u)return e.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(hr,a);Lh.subVectors(t,r);let f=hr.dot(Lh),g=ur.dot(Lh);if(g>=0&&f<=g)return e.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(ur,o);let x=u*g-f*d;if(x<=0&&d-u>=0&&f-g>=0)return Yd.subVectors(r,s),o=(d-u)/(d-u+(f-g)),e.copy(s).addScaledVector(Yd,o);let p=1/(x+v+h);return a=v*p,o=h*p,e.copy(i).addScaledVector(hr,a).addScaledVector(ur,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mi=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Kn):Kn.fromBufferAttribute(r,a),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Oo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Oo.copy(i.boundingBox)),Oo.applyMatrix4(t.matrixWorld),this.union(Oo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(da),Bo.subVectors(this.max,da),dr.subVectors(t.a,da),fr.subVectors(t.b,da),pr.subVectors(t.c,da),!Fh(y0,dr,fr,pr,Bo)))return!1;Ji.subVectors(fr,dr),Ki.subVectors(pr,fr),Ss.subVectors(dr,pr);let e=[0,-Ji.z,Ji.y,0,-Ki.z,Ki.y,0,-Ss.z,Ss.y,Ji.z,0,-Ji.x,Ki.z,0,-Ki.x,Ss.z,0,-Ss.x,-Ji.y,Ji.x,0,-Ki.y,Ki.x,0,-Ss.y,Ss.x,0];return Fh(e,dr,fr,pr,Bo)?(ko.crossVectors(Ji,Ki),e=[ko.x,ko.y,ko.z],Fh(e,dr,fr,pr,Bo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ci=[new G,new G,new G,new G,new G,new G,new G,new G],Kn=new G,Oo=new mi,dr=new G,fr=new G,pr=new G,Ji=new G,Ki=new G,Ss=new G,da=new G,Bo=new G,ko=new G,ws=new G,y0=[1,0,0,0,1,0,0,0,1];function Fh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ws.fromArray(n,r);let o=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),l=t.dot(ws),c=e.dot(ws),u=i.dot(ws);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Je=new G,zo=new qt,M0=0,sn=class extends pi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:M0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=yu,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=t!==void 0?Pc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)zo.fromBufferAttribute(this,e),zo.applyMatrix3(t),this.setXY(e,zo.x,zo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):jf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qf(t,this.array)}};var Ra=class extends sn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ca=class extends sn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var xe=class extends sn{constructor(t,e,i){super(new Float32Array(t),e,i)}},b0=new mi,fa=new G,Oh=new G,Li=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):b0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fa.subVectors(t,this.center);let e=fa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(fa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fa.copy(t.center).add(Oh)),this.expandByPoint(fa.copy(t.center).sub(Oh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},S0=0,Hn=new me,Bh=new fn,mr=new G,Pn=new mi,pa=new mi,li=new G,Ho=new G,Go=new G,ke=class n extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(a0(t)?Ca:Ra)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ce().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,i){return Hn.makeTranslation(t,e,i),this.applyMatrix4(Hn),this}scale(t,e,i){return Hn.makeScale(t,e,i),this.applyMatrix4(Hn),this}lookAt(t){return Bh.lookAt(t),Bh.updateMatrix(),this.applyMatrix4(Bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ho.addVectors(this.boundingBox.min,Pn.min),Go.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Ho),this.boundingBox.expandByPoint(Go)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let i=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];pa.setFromBufferAttribute(o),this.morphTargetsRelative?(Ho.addVectors(Pn.min,pa.min),Go.addVectors(Pn.max,pa.max),Pn.expandByPoint(Ho),Pn.expandByPoint(Go)):(Pn.expandByPoint(pa.min),Pn.expandByPoint(pa.max))}Pn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)li.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(li));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)li.fromBufferAttribute(o,c),l&&(mr.fromBufferAttribute(t,c),li.add(mr)),s=Math.max(s,i.distanceToSquared(li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new sn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let T=0;T<i.count;T++)o[T]=new G,l[T]=new G;let u=new G,d=new G,h=new G,f=new qt,g=new qt,v=new qt,x=new G,p=new G;function m(T,C,I){c[T]=c[C]=c[I]=1,u.fromBufferAttribute(i,T),d.fromBufferAttribute(i,C),h.fromBufferAttribute(i,I),f.fromBufferAttribute(r,T),g.fromBufferAttribute(r,C),v.fromBufferAttribute(r,I),d.sub(u),h.sub(u),g.sub(f),v.sub(f);let U=1/(g.x*v.y-v.x*g.y);isFinite(U)&&(x.copy(d).multiplyScalar(v.y).addScaledVector(h,-g.y).multiplyScalar(U),p.copy(h).multiplyScalar(g.x).addScaledVector(d,-v.x).multiplyScalar(U),o[T].add(x),o[C].add(x),o[I].add(x),l[T].add(p),l[C].add(p),l[I].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let T=0,C=S.length;T<C;++T){let I=S[T],U=I.start,L=I.count;for(let k=U,V=Math.min(t.count,U+L);k<V;k+=3)m(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let y=new G,w=new G,M=new G,_=new G;function b(T){M.fromBufferAttribute(s,T),_.copy(M);let C=o[T];y.copy(C),y.sub(M.multiplyScalar(M.dot(C))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),w.crossVectors(_,C);let U=w.dot(l[T])<0?-1:1;a.setXYZW(T,y.x,y.y,y.z,U)}for(let T=0,C=i.count;T<C;++T)c[T]&&b(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,u=new G,d=new G;if(t)for(let h=0,f=t.count;h<f;h+=3){let g=t.getX(h+0),v=t.getX(h+1),x=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,x),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,x),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)li.fromBufferAttribute(t,e),li.normalize(),t.setXYZ(e,li.x,li.y,li.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let v=0,x=l.length;v<x;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*u;for(let p=0;p<u;p++)h[g++]=c[f++]}return new sn(h,u,d)}if(this.index===null)return ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=t(h,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Al=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=yu,this.updateRanges=[],this.version=0,this.uuid=Fs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=$d(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=$d(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function $d(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Fs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var _n=new G,Ia=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Pc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){wa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new sn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){wa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):jf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qf(t,this.data.array)}},kh=new G,w0=new G,E0=new ce,jn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=kh.subVectors(i,e).cross(w0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(kh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||E0.getNormalMatrix(t),s=this.coplanarPoint(kh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},T0=0,Vn=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=Br,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eu,this.blendDst=nu,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fl,this.stencilZFail=fl,this.stencilZPass=fl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ae(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ae(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new jn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new qt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Lr=class extends Vn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gr,ma=new G,xr=new G,_r=new G,vr=new qt,ga=new qt,ep=new me,Vo=new G,xa=new G,Wo=new G,Zd=new qt,zh=new qt,Jd=new qt,Pa=class extends fn{constructor(t=new Lr){if(super(),this.isSprite=!0,this.type="Sprite",gr===void 0){gr=new ke;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Al(e,5);gr.setIndex([0,1,2,0,2,3]),gr.setAttribute("position",new Ia(i,3,0,!1)),gr.setAttribute("uv",new Ia(i,2,3,!1))}this.geometry=gr,this.material=t,this.center=new qt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&re('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xr.setFromMatrixScale(this.matrixWorld),ep.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),_r.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xr.multiplyScalar(-_r.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Xo(Vo.set(-.5,-.5,0),_r,a,xr,s,r),Xo(xa.set(.5,-.5,0),_r,a,xr,s,r),Xo(Wo.set(.5,.5,0),_r,a,xr,s,r),Zd.set(0,0),zh.set(1,0),Jd.set(1,1);let o=t.ray.intersectTriangle(Vo,xa,Wo,!1,ma);if(o===null&&(Xo(xa.set(-.5,.5,0),_r,a,xr,s,r),zh.set(0,1),o=t.ray.intersectTriangle(Vo,Wo,xa,!1,ma),o===null))return;let l=t.ray.origin.distanceTo(ma);l<t.near||l>t.far||e.push({distance:l,point:ma.clone(),uv:Pr.getInterpolation(ma,Vo,xa,Wo,Zd,zh,Jd,new qt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Xo(n,t,e,i,s,r){vr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ga.x=r*vr.x-s*vr.y,ga.y=s*vr.x+r*vr.y):ga.copy(vr),n.copy(t),n.x+=ga.x,n.y+=ga.y,n.applyMatrix4(ep)}var Ii=new G,Hh=new G,qo=new G,Yo=new G,La=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Hh.copy(t).add(e).multiplyScalar(.5),qo.copy(e).sub(t).normalize(),Yo.copy(this.origin).sub(Hh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(qo),o=Yo.dot(this.direction),l=-Yo.dot(qo),c=Yo.lengthSq(),u=Math.abs(1-a*a),d,h,f,g;if(u>0)if(d=a*l-o,h=a*o-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let v=1/u;d*=v,h*=v,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Hh).addScaledVector(qo,h),f}intersectSphere(t,e){if(t.radius<0)return null;Ii.subVectors(t.center,this.origin);let i=Ii.dot(this.direction),s=Ii.dot(Ii)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,h=t.y-a.y,f=t.z-a.z,g=e.x-a.x,v=e.y-a.y,x=e.z-a.z,p=i.x-a.x,m=i.y-a.y,S=i.z-a.z,y=Math.abs(l),w=Math.abs(c),M=Math.abs(u),_,b,T,C,I,U,L,k,V,it,K,dt;if(y>=w&&y>=M?(T=l,U=d,V=g,dt=p,l>=0?(_=c,b=u,C=h,I=f,L=v,k=x,it=m,K=S):(_=u,b=c,C=f,I=h,L=x,k=v,it=S,K=m)):w>=M?(T=c,U=h,V=v,dt=m,c>=0?(_=u,b=l,C=f,I=d,L=x,k=g,it=S,K=p):(_=l,b=u,C=d,I=f,L=g,k=x,it=p,K=S)):(T=u,U=f,V=x,dt=S,u>=0?(_=l,b=c,C=d,I=h,L=g,k=v,it=p,K=m):(_=c,b=l,C=h,I=d,L=v,k=g,it=m,K=p)),T===0)return null;let st=_/T,lt=b/T,wt=1/T,Ot=C-st*U,ee=I-lt*U,ht=L-st*V,X=k-lt*V,$=it-st*dt,Y=K-lt*dt,W=$*X-Y*ht,nt=Ot*Y-ee*$,xt=ht*ee-X*Ot;if(s){if(W<0||nt<0||xt<0)return null}else if((W<0||nt<0||xt<0)&&(W>0||nt>0||xt>0))return null;let yt=W+nt+xt;if(yt===0)return null;let Rt=wt*(W*U+nt*V+xt*dt);return(yt>0?Rt<0:Rt>0)?null:this.at(Rt/yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pn=class extends Vn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Za,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Kd=new me,Es=new La,$o=new Li,jd=new G,Zo=new G,Jo=new G,Ko=new G,Qd=new G,tf=new G,ef=new G,jo=new qt,Qo=new qt,tl=new qt,Gh=new Ne,el=new Ne,nf=new G,nl=new G,Le=class extends fn{constructor(t=new ke,e=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){el.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(Gh.fromBufferAttribute(a[c],e),o?el.addScaledVector(Gh,d):el.addScaledVector(Gh.sub(i),d))}i.add(el)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$o.copy(i.boundingSphere),$o.applyMatrix4(r),Es.copy(t.ray).recast(t.near),!($o.containsPoint(Es.origin)===!1&&(Es.intersectSphere($o,jd)===null||Es.origin.distanceToSquared(jd)>(t.far-t.near)**2))&&(Kd.copy(r).invert(),Es.copy(t.ray).applyMatrix4(Kd),!(i.boundingBox!==null&&Es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Es)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){let x=h[g],p=a[x.materialIndex],m=Math.max(x.start,f.start),S=Math.min(o.count,Math.min(x.start+x.count,f.start+f.count));for(let y=m,w=S;y<w;y+=3){let M=o.getX(y),_=o.getX(y+1),b=o.getX(y+2);s=il(this,p,t,i,c,u,d,M,_,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let x=g,p=v;x<p;x+=3){let m=o.getX(x),S=o.getX(x+1),y=o.getX(x+2);s=il(this,a,t,i,c,u,d,m,S,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){let x=h[g],p=a[x.materialIndex],m=Math.max(x.start,f.start),S=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let y=m,w=S;y<w;y+=3){let M=y,_=y+1,b=y+2;s=il(this,p,t,i,c,u,d,M,_,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let x=g,p=v;x<p;x+=3){let m=x,S=x+1,y=x+2;s=il(this,a,t,i,c,u,d,m,S,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function A0(n,t,e,i,s,r,a,o){let l;if(t.side===ln?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===is,o),l===null)return null;nl.copy(o),nl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(nl);return c<e.near||c>e.far?null:{distance:c,point:nl.clone(),object:n}}function il(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Zo),n.getVertexAttribute("position",l,Jo),n.getVertexAttribute("position",c,Ko);let u=A0(n,t,e,i,Zo,Jo,Ko,nf);if(u){let d=new G;Pr.getBarycoord(nf,Zo,Jo,Ko,d),s&&(n.getVertexAttribute("uv",o,jo),n.getVertexAttribute("uv",l,Qo),n.getVertexAttribute("uv",c,tl),u.uv=new qt().addScaledVector(jo,d.x).addScaledVector(Qo,d.y).addScaledVector(tl,d.z)),r&&(n.getVertexAttribute("uv1",o,jo),n.getVertexAttribute("uv1",l,Qo),n.getVertexAttribute("uv1",c,tl),u.uv1=new qt().addScaledVector(jo,d.x).addScaledVector(Qo,d.y).addScaledVector(tl,d.z)),a&&(n.getVertexAttribute("normal",o,Qd),n.getVertexAttribute("normal",l,tf),n.getVertexAttribute("normal",c,ef),u.normal=new G().addScaledVector(Qd,d.x).addScaledVector(tf,d.y).addScaledVector(ef,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new G,materialIndex:0};Pr.getNormal(Zo,Jo,Ko,h.normal),u.face=h,u.barycoord=d}return u}var Da=class extends Mn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Ge,u=Ge,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Na=class extends sn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},yr=new me,sf=new me,sl=[],rf=new mi,R0=new me,_a=new Le,va=new Li,Di=class extends Le{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Na(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,R0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,yr),rf.copy(t.boundingBox).applyMatrix4(yr),this.boundingBox.union(rf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,yr),va.copy(t.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(va)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(_a.geometry=this.geometry,_a.material=this.material,_a.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),va.copy(this.boundingSphere),va.applyMatrix4(i),t.ray.intersectsSphere(va)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yr),sf.multiplyMatrices(i,yr),_a.matrixWorld=sf,_a.raycast(t,sl);for(let a=0,o=sl.length;a<o;a++){let l=sl[a];l.instanceId=r,l.object=this,e.push(l)}sl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Na(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Da(new Float32Array(s*this.count),s,this.count,Jl,Un));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ts=new Li,C0=new qt(.5,.5),rl=new G,Qi=class{constructor(t=new jn,e=new jn,i=new jn,s=new jn,r=new jn,a=new jn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Gn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],v=r[9],x=r[10],p=r[11],m=r[12],S=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-a,f-u,p-g,w-m).normalize(),s[1].setComponents(c+a,f+u,p+g,w+m).normalize(),s[2].setComponents(c+o,f+d,p+v,w+S).normalize(),s[3].setComponents(c-o,f-d,p-v,w-S).normalize(),i)s[4].setComponents(l,h,x,y).normalize(),s[5].setComponents(c-l,f-h,p-x,w-y).normalize();else if(s[4].setComponents(c-l,f-h,p-x,w-y).normalize(),e===Gn)s[5].setComponents(c+l,f+h,p+x,w+y).normalize();else if(e===Ar)s[5].setComponents(l,h,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(t){Ts.center.set(0,0,0);let e=C0.distanceTo(t.center);return Ts.radius=.7071067811865476+e,Ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(rl.x=s.normal.x>0?t.max.x:t.min.x,rl.y=s.normal.y>0?t.max.y:t.min.y,rl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(rl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},af=new me,Rl=class n{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];af.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Qi),i[s].setFromProjectionMatrix(af,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Qi),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Dr=class extends Vn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},of=new me,$h=new La,al=new Li,ol=new G,Rs=class extends fn{constructor(t=new ke,e=new Dr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),al.copy(i.boundingSphere),al.applyMatrix4(s),al.radius+=r,t.ray.intersectsSphere(al)===!1)return;of.copy(s).invert(),$h.copy(t.ray).applyMatrix4(of);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=h,v=f;g<v;g++){let x=c.getX(g);ol.fromBufferAttribute(d,x),lf(ol,x,l,s,t,e,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=h,v=f;g<v;g++)ol.fromBufferAttribute(d,g),lf(ol,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function lf(n,t,e,i,s,r,a){let o=$h.distanceSqToPoint(n);if(o<e){let l=new G;$h.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ua=class extends Mn{constructor(t=[],e=Oi,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ni=class extends Mn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ui=class extends Mn{constructor(t,e,i=Qn,s,r,a,o=Ge,l=Ge,c,u=fi,d=1){if(u!==fi&&u!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Fa=class extends Ui{constructor(t,e=Qn,i=Oi,s,r,a=Ge,o=Ge,l,c=fi){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Oa=class extends Mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ye=class n extends ke{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(d,2));function g(v,x,p,m,S,y,w,M,_,b,T){let C=y/_,I=w/b,U=y/2,L=w/2,k=M/2,V=_+1,it=b+1,K=0,dt=0,st=new G;for(let lt=0;lt<it;lt++){let wt=lt*I-L;for(let Ot=0;Ot<V;Ot++){let ee=Ot*C-U;st[v]=ee*m,st[x]=wt*S,st[p]=k,c.push(st.x,st.y,st.z),st[v]=0,st[x]=0,st[p]=M>0?1:-1,u.push(st.x,st.y,st.z),d.push(Ot/_),d.push(1-lt/b),K+=1}}for(let lt=0;lt<b;lt++)for(let wt=0;wt<_;wt++){let Ot=h+wt+V*lt,ee=h+wt+V*(lt+1),ht=h+(wt+1)+V*(lt+1),X=h+(wt+1)+V*lt;l.push(Ot,ee,X),l.push(ee,ht,X),dt+=6}o.addGroup(f,dt,T),f+=dt,h+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Cs=class n extends ke{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new G,u=new qt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){let f=i+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new xe(a,3)),this.setAttribute("normal",new xe(o,3)),this.setAttribute("uv",new xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Wn=class n extends ke{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,v=[],x=i/2,p=0;m(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new xe(d,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(f,2));function m(){let y=new G,w=new G,M=0,_=(e-t)/i;for(let b=0;b<=r;b++){let T=[],C=b/r,I=C*(e-t)+t;for(let U=0;U<=s;U++){let L=U/s,k=L*l+o,V=Math.sin(k),it=Math.cos(k);w.x=I*V,w.y=-C*i+x,w.z=I*it,d.push(w.x,w.y,w.z),y.set(V,_,it).normalize(),h.push(y.x,y.y,y.z),f.push(L,1-C),T.push(g++)}v.push(T)}for(let b=0;b<s;b++)for(let T=0;T<r;T++){let C=v[T][b],I=v[T+1][b],U=v[T+1][b+1],L=v[T][b+1];(t>0||T!==0)&&(u.push(C,I,L),M+=3),(e>0||T!==r-1)&&(u.push(I,U,L),M+=3)}c.addGroup(p,M,0),p+=M}function S(y){let w=g,M=new qt,_=new G,b=0,T=y===!0?t:e,C=y===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,x*C,0),h.push(0,C,0),f.push(.5,.5),g++;let I=g;for(let U=0;U<=s;U++){let k=U/s*l+o,V=Math.cos(k),it=Math.sin(k);_.x=T*it,_.y=x*C,_.z=T*V,d.push(_.x,_.y,_.z),h.push(0,C,0),M.x=V*.5+.5,M.y=it*.5*C+.5,f.push(M.x,M.y),g++}for(let U=0;U<s;U++){let L=w+U,k=I+U;y===!0?u.push(k,k+1,L):u.push(k+1,k,L),b+=3}c.addGroup(p,b,y===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Nr=class n extends Wn{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cl=class n extends ke{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new xe(r,3)),this.setAttribute("normal",new xe(r.slice(),3)),this.setAttribute("uv",new xe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(m){let S=new G,y=new G,w=new G;for(let M=0;M<e.length;M+=3)f(e[M+0],S),f(e[M+1],y),f(e[M+2],w),l(S,y,w,m)}function l(m,S,y,w){let M=w+1,_=[];for(let b=0;b<=M;b++){_[b]=[];let T=m.clone().lerp(y,b/M),C=S.clone().lerp(y,b/M),I=M-b;for(let U=0;U<=I;U++)U===0&&b===M?_[b][U]=T:_[b][U]=T.clone().lerp(C,U/I)}for(let b=0;b<M;b++)for(let T=0;T<2*(M-b)-1;T++){let C=Math.floor(T/2);T%2===0?(h(_[b][C+1]),h(_[b+1][C]),h(_[b][C])):(h(_[b][C+1]),h(_[b+1][C+1]),h(_[b+1][C]))}}function c(m){let S=new G;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(m),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function u(){let m=new G;for(let S=0;S<r.length;S+=3){m.x=r[S+0],m.y=r[S+1],m.z=r[S+2];let y=x(m)/2/Math.PI+.5,w=p(m)/Math.PI+.5;a.push(y,1-w)}g(),d()}function d(){for(let m=0;m<a.length;m+=6){let S=a[m+0],y=a[m+2],w=a[m+4],M=Math.max(S,y,w),_=Math.min(S,y,w);M>.9&&_<.1&&(S<.2&&(a[m+0]+=1),y<.2&&(a[m+2]+=1),w<.2&&(a[m+4]+=1))}}function h(m){r.push(m.x,m.y,m.z)}function f(m,S){let y=m*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function g(){let m=new G,S=new G,y=new G,w=new G,M=new qt,_=new qt,b=new qt;for(let T=0,C=0;T<r.length;T+=9,C+=6){m.set(r[T+0],r[T+1],r[T+2]),S.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),M.set(a[C+0],a[C+1]),_.set(a[C+2],a[C+3]),b.set(a[C+4],a[C+5]),w.copy(m).add(S).add(y).divideScalar(3);let I=x(w);v(M,C+0,m,I),v(_,C+2,S,I),v(b,C+4,y,I)}}function v(m,S,y,w){w<0&&m.x===1&&(a[S]=m.x-1),y.x===0&&y.z===0&&(a[S]=w/2/Math.PI+.5)}function x(m){return Math.atan2(m.z,-m.x)}function p(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Is=class n extends Cl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ba=class n extends ke{constructor(t=[new qt(0,-.5),new qt(.5,0),new qt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Se(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,d=new G,h=new qt,f=new G,g=new G,v=new G,x=0,p=0;for(let m=0;m<=t.length-1;m++)switch(m){case 0:x=t[m+1].x-t[m].x,p=t[m+1].y-t[m].y,f.x=p*1,f.y=-x,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:x=t[m+1].x-t[m].x,p=t[m+1].y-t[m].y,f.x=p*1,f.y=-x,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let m=0;m<=e;m++){let S=i+m*u*s,y=Math.sin(S),w=Math.cos(S);for(let M=0;M<=t.length-1;M++){d.x=t[M].x*y,d.y=t[M].y,d.z=t[M].x*w,a.push(d.x,d.y,d.z),h.x=m/e,h.y=M/(t.length-1),o.push(h.x,h.y);let _=l[3*M+0]*y,b=l[3*M+1],T=l[3*M+0]*w;c.push(_,b,T)}}for(let m=0;m<e;m++)for(let S=0;S<t.length-1;S++){let y=S+m*t.length,w=y,M=y+t.length,_=y+t.length+1,b=y+1;r.push(w,M,b),r.push(_,b,M)}this.setIndex(r),this.setAttribute("position",new xe(a,3)),this.setAttribute("uv",new xe(o,2)),this.setAttribute("normal",new xe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var mn=class n extends ke{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=t/o,h=e/l,f=[],g=[],v=[],x=[];for(let p=0;p<u;p++){let m=p*h-a;for(let S=0;S<c;S++){let y=S*d-r;g.push(y,-m,0),v.push(0,0,1),x.push(S/o),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let m=0;m<o;m++){let S=m+c*p,y=m+c*(p+1),w=m+1+c*(p+1),M=m+1+c*p;f.push(S,y,M),f.push(y,w,M)}this.setIndex(f),this.setAttribute("position",new xe(g,3)),this.setAttribute("normal",new xe(v,3)),this.setAttribute("uv",new xe(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ur=class n extends ke{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],u=[],d=t,h=(e-t)/s,f=new G,g=new qt;for(let v=0;v<=s;v++){for(let x=0;x<=i;x++){let p=r+x/i*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,u.push(g.x,g.y)}d+=h}for(let v=0;v<s;v++){let x=v*(i+1);for(let p=0;p<i;p++){let m=p+x,S=m,y=m+i+1,w=m+i+2,M=m+1;o.push(S,y,M),o.push(y,w,M)}}this.setIndex(o),this.setAttribute("position",new xe(l,3)),this.setAttribute("normal",new xe(c,3)),this.setAttribute("uv",new xe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Fi=class n extends ke{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new G,h=new G,f=[],g=[],v=[],x=[];for(let p=0;p<=i;p++){let m=[],S=p/i,y=a+S*o,w=t*Math.cos(y),M=Math.sqrt(t*t-w*w),_=0;p===0&&a===0?_=.5/e:p===i&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let T=b/e,C=s+T*r;d.x=-M*Math.cos(C),d.y=w,d.z=M*Math.sin(C),g.push(d.x,d.y,d.z),h.copy(d).normalize(),v.push(h.x,h.y,h.z),x.push(T+_,1-S),m.push(c++)}u.push(m)}for(let p=0;p<i;p++)for(let m=0;m<e;m++){let S=u[p][m+1],y=u[p][m],w=u[p+1][m],M=u[p+1][m+1];(p!==0||a>0)&&f.push(S,y,M),(p!==i-1||l<Math.PI)&&f.push(y,w,M)}this.setIndex(f),this.setAttribute("position",new xe(g,3)),this.setAttribute("normal",new xe(v,3)),this.setAttribute("uv",new xe(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ka=class n extends ke{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new G,f=new G,g=new G;for(let v=0;v<=i;v++){let x=a+v/i*o;for(let p=0;p<=s;p++){let m=p/s*r;f.x=(t+e*Math.cos(x))*Math.cos(m),f.y=(t+e*Math.cos(x))*Math.sin(m),f.z=e*Math.sin(x),c.push(f.x,f.y,f.z),h.x=t*Math.cos(m),h.y=t*Math.sin(m),g.subVectors(f,h).normalize(),u.push(g.x,g.y,g.z),d.push(p/s),d.push(v/i)}}for(let v=1;v<=i;v++)for(let x=1;x<=s;x++){let p=(s+1)*v+x-1,m=(s+1)*(v-1)+x-1,S=(s+1)*(v-1)+x,y=(s+1)*v+x;l.push(p,m,y),l.push(m,S,y)}this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Os(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(cf(s))s.isRenderTargetTexture?(ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(cf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function gn(n){let t={};for(let e=0;e<n.length;e++){let i=Os(n[e]);for(let s in i)t[s]=i[s]}return t}function cf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function I0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function bu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var np={clone:Os,merge:gn},P0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wn=class extends Vn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=P0,this.fragmentShader=L0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=I0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Zt().setHex(s.value);break;case"v2":this.uniforms[i].value=new qt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new G().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ne().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ce().fromArray(s.value);break;case"m4":this.uniforms[i].value=new me().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Il=class extends wn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},za=class extends Vn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zr,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ha=class extends Vn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Zt(16777215),this.specular=new Zt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zr,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Za,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var rn=class extends Vn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zr,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Za,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Pl=class extends Vn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ll=class extends Vn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Mr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ll(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ts=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Dl=class extends ts{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xh,endingEnd:Xh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case qh:r=t,o=2*e-i;break;case Yh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case qh:a=t,l=2*i-e;break;case Yh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),v=g*g,x=v*g,p=-h*x+2*h*v-h*g,m=(1+h)*x+(-1.5-2*h)*v+(-.5+h)*g+1,S=(-1-f)*x+(1.5+f)*v+.5*g,y=f*x-f*v;for(let w=0;w!==o;++w)r[w]=p*a[u+w]+m*a[c+w]+S*a[l+w]+y*a[d+w];return r}},Nl=class extends ts{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},Ul=class extends ts{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fl=class extends ts{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(i-e)/(s-e),v=1-g;for(let x=0;x!==o;++x)r[x]=a[c+x]*v+a[l+x]*g;return r}let h=o*2,f=t-1;for(let g=0;g!==o;++g){let v=a[c+g],x=a[l+g],p=f*h+g*2,m=d[p],S=d[p+1],y=t*h+g*2,w=u[y],M=u[y+1],_=N0(i,e,m,w,s);r[g]=ip(_,v,S,M,x)}return r}};function ip(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function D0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function N0(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=ip(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=D0(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Nn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Mr(e,this.TimeBufferType),this.values=Mr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Mr(t.times,Array),values:Mr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ll(t.settings)&&(i.settings={inTangents:Mr(t.settings.inTangents,Array),outTangents:Mr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ya:e=this.InterpolantFactoryMethodDiscrete;break;case bl:e=this.InterpolantFactoryMethodLinear;break;case dl:e=this.InterpolantFactoryMethodSmooth;break;case Wh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ae("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return bl;case this.InterpolantFactoryMethodSmooth:return dl;case this.InterpolantFactoryMethodBezier:return Wh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;ll(this.settings)&&(hf(this.settings.inTangents,t),hf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;ll(this.settings)&&(uf(this.settings.inTangents,t),uf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){re("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){re("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&l0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){re("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===dl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,h=d-i,f=d+i;for(let g=0;g!==i;++g){let v=e[d+g];if(v!==e[h+g]||v!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,h=a*i;for(let f=0;f!==i;++f)e[h+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,ll(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function hf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function uf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=bl;var es=class extends Nn{constructor(t,e,i){super(t,e,i)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=ya;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends Nn{constructor(t,e,i,s){super(t,e,i,s)}};Ol.prototype.ValueTypeName="color";var Bl=class extends Nn{constructor(t,e,i,s){super(t,e,i,s)}};Bl.prototype.ValueTypeName="number";var kl=class extends ts{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)on.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ga=class extends Nn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}};Ga.prototype.ValueTypeName="quaternion";Ga.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Nn{constructor(t,e,i){super(t,e,i)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=ya;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends Nn{constructor(t,e,i,s){super(t,e,i,s)}};zl.prototype.ValueTypeName="vector";var Hl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},sp=new Hl,Gl=class{constructor(t){this.manager=t!==void 0?t:sp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Va=class extends fn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Wa=class extends Va{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Vh=new me,df=new G,ff=new G,Vl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;df.setFromMatrixPosition(t.matrixWorld),e.position.copy(df),ff.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ff),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Vh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Vh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ar||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Vh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},cl=new G,hl=new on,ci=new G,Xa=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(cl,hl,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cl,hl,ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(cl,hl,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cl,hl,ci.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ji=new G,pf=new qt,mf=new qt,vn=class extends Xa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Sl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sl*2*Math.atan(Math.tan(vh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,pf,mf),e.subVectors(mf,pf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var qa=class extends Xa{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zh=class extends Vl{constructor(){super(new qa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ya=class extends Va{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new Zh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var br=-90,Sr=1,Fr=class extends fn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(br,Sr,t,e);s.layers=this.layers,this.add(s);let r=new vn(br,Sr,t,e);r.layers=this.layers,this.add(r);let a=new vn(br,Sr,t,e);a.layers=this.layers,this.add(a);let o=new vn(br,Sr,t,e);o.layers=this.layers,this.add(o);let l=new vn(br,Sr,t,e);l.layers=this.layers,this.add(l);let c=new vn(br,Sr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Gn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ar)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Wl=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Su="\\[\\]\\.:\\/",U0=new RegExp("["+Su+"]","g"),wu="[^"+Su+"]",F0="[^"+Su.replace("\\.","")+"]",O0=/((?:WC+[\/:])*)/.source.replace("WC",wu),B0=/(WCOD+)?/.source.replace("WCOD",F0),k0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wu),z0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wu),H0=new RegExp("^"+O0+B0+k0+z0+"$"),G0=["material","materials","bones","map"],ul=["__proto__","constructor","prototype"],Jh=class{constructor(t,e,i){let s=i||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Be=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(U0,"")}static parseTrackName(t){let e=H0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);G0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(ul.includes(i)||ul.includes(e.objectIndex)||ul.includes(s)||ul.includes(r)){re("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;re("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){re("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Jh;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var T1=new Float32Array(1);var Iu=class Iu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Iu.prototype.isMatrix2=!0;var Kh=Iu;function Eu(n,t,e,i){let s=V0(i);switch(e){case mu:return n*t;case Jl:return n*t/s.components*s.byteLength;case Kl:return n*t/s.components*s.byteLength;case rs:return n*t*2/s.components*s.byteLength;case jl:return n*t*2/s.components*s.byteLength;case gu:return n*t*3/s.components*s.byteLength;case ei:return n*t*4/s.components*s.byteLength;case Ql:return n*t*4/s.components*s.byteLength;case Qa:case to:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case eo:case no:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ec:case ic:return Math.max(n,16)*Math.max(t,8)/4;case tc:case nc:return Math.max(n,8)*Math.max(t,8)/2;case sc:case rc:case oc:case lc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ac:case io:case cc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case dc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case fc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case pc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case mc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case gc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case xc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case _c:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case vc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case yc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Mc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case bc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case wc:case Ec:case Tc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ac:case Rc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case so:case Cc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function V0(n){switch(n){case En:case uu:return{byteLength:1,components:1};case kr:case du:case ti:return{byteLength:2,components:1};case $l:case Zl:return{byteLength:2,components:4};case Qn:case Yl:case Un:return{byteLength:4,components:1};case fu:case pu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Tp(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function X0(n){let t=new WeakMap;function e(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,u,d),l.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=n.HALF_FLOAT;else if(u instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let d=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let g=1;g<h.length;g++){let v=h[f],x=h[g];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++f,h[f]=x)}h.length=f+1;for(let g=0,v=h.length;g<v;g++){let x=h[g];n.bufferSubData(u,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var q0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Y0=`#ifdef USE_ALPHAHASH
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
#endif`,$0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Z0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,K0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,j0=`#ifdef USE_AOMAP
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
#endif`,Q0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tg=`#ifdef USE_BATCHING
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
#endif`,eg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ng=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ig=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rg=`#ifdef USE_IRIDESCENCE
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
#endif`,ag=`#ifdef USE_BUMPMAP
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
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mg=`#define PI 3.141592653589793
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
} // validated`,gg=`vec3 transformedNormal = objectNormal;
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
#endif`,xg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_g=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mg="gl_FragColor = linearToOutputTexel( gl_FragColor );",bg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sg=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ig=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lg=`#ifdef USE_GRADIENTMAP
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
}`,Dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Og=`#ifdef USE_ANISOTROPY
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
#endif`,Bg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gg=`PhysicalMaterial material;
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
#endif`,Vg=`uniform sampler2D dfgLUT;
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
}`,Wg=`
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
#endif`,Xg=`#if defined( RE_IndirectDiffuse )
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
#endif`,qg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ex=`#if defined( USE_POINTS_UV )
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
#endif`,nx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ix=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rx=`#if defined( USE_MORPHCOLORS )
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
#endif`,ax=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ox=`#ifdef USE_MORPHTARGETS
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
#endif`,lx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,px=`#ifdef USE_NORMALMAP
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
#endif`,mx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_x=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ex=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ax=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ix=`float getShadowMask() {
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
}`,Px=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lx=`#ifdef USE_SKINNING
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
#endif`,Dx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nx=`#ifdef USE_SKINNING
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
#endif`,Ux=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ox=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kx=`#ifdef USE_TRANSMISSION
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
#endif`,zx=`#ifdef USE_TRANSMISSION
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
#endif`,Hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qx=`uniform sampler2D t2D;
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
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$x=`uniform float backgroundBlurriness;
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
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`#include <common>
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
}`,jx=`#if DEPTH_PACKING == 3200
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
}`,Qx=`#define DISTANCE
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
}`,t_=`#define DISTANCE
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
}`,e_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i_=`uniform float scale;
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
}`,s_=`uniform vec3 diffuse;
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
}`,r_=`#include <common>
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
}`,a_=`uniform vec3 diffuse;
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
}`,o_=`#define LAMBERT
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
}`,l_=`#define LAMBERT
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
}`,c_=`#define MATCAP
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
}`,h_=`#define MATCAP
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
}`,u_=`#define NORMAL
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
}`,d_=`#define NORMAL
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
}`,f_=`#define PHONG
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
}`,p_=`#define PHONG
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
}`,m_=`#define STANDARD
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
}`,g_=`#define STANDARD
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
}`,x_=`#define TOON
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
}`,__=`#define TOON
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
}`,v_=`uniform float size;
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
}`,y_=`uniform vec3 diffuse;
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
}`,M_=`#include <common>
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
}`,b_=`uniform vec3 color;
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
}`,S_=`uniform float rotation;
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
}`,w_=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:q0,alphahash_pars_fragment:Y0,alphamap_fragment:$0,alphamap_pars_fragment:Z0,alphatest_fragment:J0,alphatest_pars_fragment:K0,aomap_fragment:j0,aomap_pars_fragment:Q0,batching_pars_vertex:tg,batching_vertex:eg,begin_vertex:ng,beginnormal_vertex:ig,bsdfs:sg,iridescence_fragment:rg,bumpmap_pars_fragment:ag,clipping_planes_fragment:og,clipping_planes_pars_fragment:lg,clipping_planes_pars_vertex:cg,clipping_planes_vertex:hg,color_fragment:ug,color_pars_fragment:dg,color_pars_vertex:fg,color_vertex:pg,common:mg,defaultnormal_vertex:gg,displacementmap_pars_vertex:xg,displacementmap_vertex:_g,emissivemap_fragment:vg,emissivemap_pars_fragment:yg,colorspace_fragment:Mg,colorspace_pars_fragment:bg,envmap_fragment:Sg,envmap_common_pars_fragment:wg,envmap_pars_fragment:Eg,envmap_pars_vertex:Tg,envmap_physical_pars_fragment:Og,envmap_vertex:Ag,fog_vertex:Rg,fog_pars_vertex:Cg,fog_fragment:Ig,fog_pars_fragment:Pg,gradientmap_pars_fragment:Lg,lightmap_pars_fragment:Dg,lights_lambert_fragment:Ng,lights_lambert_pars_fragment:Ug,lights_pars_begin:Fg,lights_toon_fragment:Bg,lights_toon_pars_fragment:kg,lights_phong_fragment:zg,lights_phong_pars_fragment:Hg,lights_physical_fragment:Gg,lights_physical_pars_fragment:Vg,lights_fragment_begin:Wg,lights_fragment_maps:Xg,lights_fragment_end:qg,lightprobes_pars_fragment:Yg,logdepthbuf_fragment:$g,logdepthbuf_pars_fragment:Zg,logdepthbuf_pars_vertex:Jg,logdepthbuf_vertex:Kg,map_fragment:jg,map_pars_fragment:Qg,map_particle_fragment:tx,map_particle_pars_fragment:ex,metalnessmap_fragment:nx,metalnessmap_pars_fragment:ix,morphinstance_vertex:sx,morphcolor_vertex:rx,morphnormal_vertex:ax,morphtarget_pars_vertex:ox,morphtarget_vertex:lx,normal_fragment_begin:cx,normal_fragment_maps:hx,normal_pars_fragment:ux,normal_pars_vertex:dx,normal_vertex:fx,normalmap_pars_fragment:px,clearcoat_normal_fragment_begin:mx,clearcoat_normal_fragment_maps:gx,clearcoat_pars_fragment:xx,iridescence_pars_fragment:_x,opaque_fragment:vx,packing:yx,premultiplied_alpha_fragment:Mx,project_vertex:bx,dithering_fragment:Sx,dithering_pars_fragment:wx,roughnessmap_fragment:Ex,roughnessmap_pars_fragment:Tx,shadowmap_pars_fragment:Ax,shadowmap_pars_vertex:Rx,shadowmap_vertex:Cx,shadowmask_pars_fragment:Ix,skinbase_vertex:Px,skinning_pars_vertex:Lx,skinning_vertex:Dx,skinnormal_vertex:Nx,specularmap_fragment:Ux,specularmap_pars_fragment:Fx,tonemapping_fragment:Ox,tonemapping_pars_fragment:Bx,transmission_fragment:kx,transmission_pars_fragment:zx,uv_pars_fragment:Hx,uv_pars_vertex:Gx,uv_vertex:Vx,worldpos_vertex:Wx,background_vert:Xx,background_frag:qx,backgroundCube_vert:Yx,backgroundCube_frag:$x,cube_vert:Zx,cube_frag:Jx,depth_vert:Kx,depth_frag:jx,distance_vert:Qx,distance_frag:t_,equirect_vert:e_,equirect_frag:n_,linedashed_vert:i_,linedashed_frag:s_,meshbasic_vert:r_,meshbasic_frag:a_,meshlambert_vert:o_,meshlambert_frag:l_,meshmatcap_vert:c_,meshmatcap_frag:h_,meshnormal_vert:u_,meshnormal_frag:d_,meshphong_vert:f_,meshphong_frag:p_,meshphysical_vert:m_,meshphysical_frag:g_,meshtoon_vert:x_,meshtoon_frag:__,points_vert:v_,points_frag:y_,shadow_vert:M_,shadow_frag:b_,sprite_vert:S_,sprite_frag:w_},lo=class extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ua(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ye(5,5,5),r=new wn({name:"CubemapFromEquirect",uniforms:Os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:Ls});r.uniforms.tEquirect.value=e;let a=new Le(s,r),o=e.minFilter;return e.minFilter===Ns&&(e.minFilter=yn),new Fr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Nc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Fr(1,10,null),this._boxMesh=new Le(new Ye(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Oi||t.mapping===ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=ap(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ap(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Uc(n,t,e){return new lo(n,{minFilter:Ns,generateMipmaps:t,type:ti,colorSpace:Ma,depthBuffer:e})}function Vr(n,t,e){return new wn({name:n,uniforms:t,vertexShader:_e.cube_vert,fragmentShader:e,side:ln,blending:Ls,depthTest:!1,depthWrite:!1})}function rp(n){return Vr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ap(n){return Vr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var E_=256,op=256,T_=512,Du=class{constructor(t){this._cubeMapGenerator=new Nc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ic(6/r),16),E_),o=Math.min(2*a,op),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Uc(a,!1,!1),i.texture.minFilter=yn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=A_());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Oi||t.mapping===ss?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ic(s),op),T_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Uc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function A_(){return Vr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var kt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},vi={basic:{uniforms:gn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:gn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:gn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:gn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:gn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:gn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:gn([kt.points,kt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:gn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:gn([kt.common,kt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:gn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:gn([kt.sprite,kt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distance:{uniforms:gn([kt.common,kt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distance_vert,fragmentShader:_e.distance_frag},shadow:{uniforms:gn([kt.lights,kt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};vi.physical={uniforms:gn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var Lc={r:0,b:0,g:0},R_=new me,Ap=new ce;Ap.set(-1,0,0,0,1,0,0,0,1);function C_(n,t,e,i,s,r){let a=new Zt(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,g=null;function v(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let _=M.mapping;(_===Oi||_===ss||_===Ka||_===ja)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=x(w):M=t.get(M)}return M}function x(w){let M=w.background,_=f.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(w,_));let b=w.backgroundBlurriness;if(_.texture!==M||_.version!==M.pmremVersion||_.blurriness!==b){let T=M.image;if(!(T&&(M.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;g===null&&(g=new Du(n)),_.renderTarget=g.fromTexture(M,b,_.renderTarget),_.texture!==M&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),M.addEventListener("dispose",_.onTextureDispose),_.texture=M),_.version=M.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function p(w){let M=!1,_=v(w);_===null?S(a,o):_&&_.isColor&&(S(_,1),M=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(w,M){let _=v(M);_&&_.isCubeTexture?(c===void 0&&(c=new Le(new Ye(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:Os(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(R_.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ap),c.material.toneMapped=we.getTransfer(_.colorSpace)!==Ce,(u!==_||d!==_.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,h=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Le(new mn(2,2),new wn({name:"BackgroundMaterial",uniforms:Os(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=we.getTransfer(_.colorSpace)!==Ce,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,h=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function S(w,M){w.getRGB(Lc,bu(n)),e.buffers.color.setClear(Lc.r,Lc.g,Lc.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),o=M,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,S(a,o)},render:p,addToRenderList:m,dispose:y}}function I_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(I,U,L,k,V){let it=!1,K=d(I,k,L,U);r!==K&&(r=K,c(r.object)),it=f(I,k,L,V),it&&g(I,k,L,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(it||a)&&(a=!1,y(I,U,L,k),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function u(I){return n.deleteVertexArray(I)}function d(I,U,L,k){let V=k.wireframe===!0,it=i[U.id];it===void 0&&(it={},i[U.id]=it);let K=I.isInstancedMesh===!0?I.id:0,dt=it[K];dt===void 0&&(dt={},it[K]=dt);let st=dt[L.id];st===void 0&&(st={},dt[L.id]=st);let lt=st[V];return lt===void 0&&(lt=h(l()),st[V]=lt),lt}function h(I){let U=[],L=[],k=[];for(let V=0;V<e;V++)U[V]=0,L[V]=0,k[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:L,attributeDivisors:k,object:I,attributes:{},index:null}}function f(I,U,L,k){let V=r.attributes,it=U.attributes,K=0,dt=L.getAttributes();for(let st in dt)if(dt[st].location>=0){let wt=V[st],Ot=it[st];if(Ot===void 0&&(st==="instanceMatrix"&&I.instanceMatrix&&(Ot=I.instanceMatrix),st==="instanceColor"&&I.instanceColor&&(Ot=I.instanceColor)),wt===void 0||wt.attribute!==Ot||Ot&&wt.data!==Ot.data)return!0;K++}return r.attributesNum!==K||r.index!==k}function g(I,U,L,k){let V={},it=U.attributes,K=0,dt=L.getAttributes();for(let st in dt)if(dt[st].location>=0){let wt=it[st];wt===void 0&&(st==="instanceMatrix"&&I.instanceMatrix&&(wt=I.instanceMatrix),st==="instanceColor"&&I.instanceColor&&(wt=I.instanceColor));let Ot={};Ot.attribute=wt,wt&&wt.data&&(Ot.data=wt.data),V[st]=Ot,K++}r.attributes=V,r.attributesNum=K,r.index=k}function v(){let I=r.newAttributes;for(let U=0,L=I.length;U<L;U++)I[U]=0}function x(I){p(I,0)}function p(I,U){let L=r.newAttributes,k=r.enabledAttributes,V=r.attributeDivisors;L[I]=1,k[I]===0&&(n.enableVertexAttribArray(I),k[I]=1),V[I]!==U&&(n.vertexAttribDivisor(I,U),V[I]=U)}function m(){let I=r.newAttributes,U=r.enabledAttributes;for(let L=0,k=U.length;L<k;L++)U[L]!==I[L]&&(n.disableVertexAttribArray(L),U[L]=0)}function S(I,U,L,k,V,it,K){K===!0?n.vertexAttribIPointer(I,U,L,V,it):n.vertexAttribPointer(I,U,L,k,V,it)}function y(I,U,L,k){v();let V=k.attributes,it=L.getAttributes(),K=U.defaultAttributeValues;for(let dt in it){let st=it[dt];if(st.location>=0){let lt=V[dt];if(lt===void 0&&(dt==="instanceMatrix"&&I.instanceMatrix&&(lt=I.instanceMatrix),dt==="instanceColor"&&I.instanceColor&&(lt=I.instanceColor)),lt!==void 0){let wt=lt.normalized,Ot=lt.itemSize,ee=t.get(lt);if(ee===void 0)continue;let ht=ee.buffer,X=ee.type,$=ee.bytesPerElement,Y=X===n.INT||X===n.UNSIGNED_INT||lt.gpuType===Yl;if(lt.isInterleavedBufferAttribute){let W=lt.data,nt=W.isInterleavedBuffer===!0?W.stride:W.itemSize,xt=lt.offset;if(W.isInstancedInterleavedBuffer||W.isInstancedBufferAttribute){for(let yt=0;yt<st.locationSize;yt++)p(st.location+yt,W.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let yt=0;yt<st.locationSize;yt++)x(st.location+yt);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let yt=0;yt<st.locationSize;yt++)S(st.location+yt,Ot/st.locationSize,X,wt,nt*$,(xt+Ot/st.locationSize*yt)*$,Y)}else{if(lt.isInstancedBufferAttribute){for(let W=0;W<st.locationSize;W++)p(st.location+W,lt.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let W=0;W<st.locationSize;W++)x(st.location+W);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let W=0;W<st.locationSize;W++)S(st.location+W,Ot/st.locationSize,X,wt,Ot*$,Ot/st.locationSize*W*$,Y)}}else if(K!==void 0){let wt=K[dt];if(wt!==void 0)switch(wt.length){case 2:n.vertexAttrib2fv(st.location,wt);break;case 3:n.vertexAttrib3fv(st.location,wt);break;case 4:n.vertexAttrib4fv(st.location,wt);break;default:n.vertexAttrib1fv(st.location,wt)}}}}m()}function w(){T();for(let I in i){let U=i[I];for(let L in U){let k=U[L];for(let V in k){let it=k[V];for(let K in it)u(it[K].object),delete it[K];delete k[V]}}delete i[I]}}function M(I){if(i[I.id]===void 0)return;let U=i[I.id];for(let L in U){let k=U[L];for(let V in k){let it=k[V];for(let K in it)u(it[K].object),delete it[K];delete k[V]}}delete i[I.id]}function _(I){for(let U in i){let L=i[U];for(let k in L){let V=L[k];if(V[I.id]===void 0)continue;let it=V[I.id];for(let K in it)u(it[K].object),delete it[K];delete V[I.id]}}}function b(I){for(let U in i){let L=i[U],k=I.isInstancedMesh===!0?I.id:0,V=L[k];if(V!==void 0){for(let it in V){let K=V[it];for(let dt in K)u(K[dt].object),delete K[dt];delete V[it]}delete L[k],Object.keys(L).length===0&&delete i[U]}}}function T(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:x,disableUnusedAttributes:m}}function P_(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function L_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==ei&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==En&&_!==Un&&!b&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(ae("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:m,maxVaryings:S,maxFragmentUniforms:y,maxSamples:w,samples:M}}function D_(n){let t=this,e=null,i=0,s=!1,r=!1,a=new jn,o=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,v=d.clipIntersection,x=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!x)r?u(null):c();else{let m=r?0:i,S=m*4,y=p.clippingState||null;l.value=y,y=u(g,h,S,f);for(let w=0;w!==S;++w)y[w]=e[w];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,h,f,g){let v=d!==null?d.length:0,x=null;if(v!==0){if(x=l.value,g!==!0||x===null){let p=f+v*4,m=h.matrixWorldInverse;o.getNormalMatrix(m),(x===null||x.length<p)&&(x=new Float32Array(p));for(let S=0,y=f;S!==v;++S,y+=4)a.copy(d[S]).applyMatrix4(m,o),a.normal.toArray(x,y),x[y+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,x}}var lp=256,N_=3,U_=20,Rp=256,Cp=16,F_=3,O_=new G,B_=new Zt,Gr=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Nc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=O_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(B_));let x=new Fr(i,s,u);return x.position.copy(o),x.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=g,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(lp,Ic(t))}_fromTexture(t,e){t.mapping===Oi||t.mapping===ss?this._setSize(t.image.length===0?lp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Uc(t,!1,!1),i=Math.log2(t)-N_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Uc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=k_(),this._integrationMaterial=z_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Cp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-F_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Rp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=H_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function k_(){return Vr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rp}u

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
	`)}function z_(){return Vr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cp}},`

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
	`)}function H_(){return Vr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${U_}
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
	`)}function G_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Ka||f===ja)if(t.has(h)){let g=t.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let v=new lo(g.height);return v.fromEquirectangularTexture(n,h),t.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===Ka||f===ja,v=f===Oi||f===ss;if(g||v){let x=e.get(h),p=x!==void 0?x.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new Gr(n)),x=g?i.fromEquirectangular(h,x):i.fromCubemap(h,x),x.texture.pmremVersion=h.pmremVersion,e.set(h,x),x.texture;if(x!==void 0)return x.texture;{let m=h.image;return g&&m&&m.height>0||v&&m&&l(m)?(i===null&&(i=new Gr(n)),x=g?i.fromEquirectangular(h):i.fromCubemap(h),x.texture.pmremVersion=h.pmremVersion,e.set(h,x),h.addEventListener("dispose",u),x.texture):null}}}return h}function o(h,f){return f===Ka?h.mapping=Oi:f===ja&&(h.mapping=ss),h}function l(h){let f=0,g=6;for(let v=0;v<g;v++)h[v]!==void 0&&f++;return f===g}function c(h){let f=h.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function V_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ui("WebGLRenderer: "+i+" extension not supported."),s}}}function W_(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let x in g.attributes)t.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function u(g){let v=g.attributes;for(let x in v)t.update(v[x],n.ARRAY_BUFFER)}function d(g){let v=g.index,x=g.attributes.position,p=0;if(x===void 0)return;let m=v!==null?v.count:x.count-1,S=x.count>=65535?Ca:Ra,y=new S(Math.ceil(m/3)*6,1),w=y.array;if(v!==null){let _=v.array;p=v.version;for(let b=0,T=0;b<m;b+=3){let C=_[b+0],I=_[b+1],U=_[b+2];w[T++]=C,w[T++]=I,w[T++]=I,w[T++]=U,w[T++]=U,w[T++]=C}}else{p=x.version;for(let _=0,b=0;_<m;_+=3){let T=_+0,C=_+1,I=_+2;w[b++]=T,w[b++]=C,w[b++]=C,w[b++]=I,w[b++]=I,w[b++]=T}}y.version=p;let M=r.get(g);M&&t.remove(M),r.set(g,y)}function h(g){let v=r.get(g);if(v){let x=g.index;x!==null&&v.version<x.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function X_(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*a),e.update(h,i,1)}function c(d,h,f){f!==0&&(n.drawElementsInstanced(i,h,r,d*a,f),e.update(h,i,f))}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,f);let v=0;for(let x=0;x<f;x++)v+=h[x];e.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function q_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:re("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Y_(n,t,e){let i=new WeakMap,s=new Ne;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let T=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let y=o.attributes.position.count*S,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*w*4*d),_=new Ea(M,y,w,d);_.type=Un,_.needsUpdate=!0;let b=S*4;for(let C=0;C<d;C++){let I=x[C],U=p[C],L=m[C],k=y*w*4*C;for(let V=0;V<I.count;V++){let it=V*b;f===!0&&(s.fromBufferAttribute(I,V),M[k+it+0]=s.x,M[k+it+1]=s.y,M[k+it+2]=s.z,M[k+it+3]=0),g===!0&&(s.fromBufferAttribute(U,V),M[k+it+4]=s.x,M[k+it+5]=s.y,M[k+it+6]=s.z,M[k+it+7]=0),v===!0&&(s.fromBufferAttribute(L,V),M[k+it+8]=s.x,M[k+it+9]=s.y,M[k+it+10]=s.z,M[k+it+11]=L.itemSize===4?s.w:1)}}h={count:d,texture:_,size:new qt(y,w)},i.set(o,h),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function $_(n,t,e,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Z_={[iu]:"LINEAR_TONE_MAPPING",[su]:"REINHARD_TONE_MAPPING",[ru]:"CINEON_TONE_MAPPING",[Ja]:"ACES_FILMIC_TONE_MAPPING",[ou]:"AGX_TONE_MAPPING",[lu]:"NEUTRAL_TONE_MAPPING",[au]:"CUSTOM_TONE_MAPPING"};function J_(n,t,e,i,s,r){let a=new Ln(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new ke;u.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new xe([0,2,0,0,2,0],2));let d=new Il({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Le(u,d),f=new qa(-1,1,1,-1,0,1),g=null,v=null,x=!1,p,m=null,S=[],y=!1,w=performance.now();this.setSize=function(M,_){a.setSize(M,_),o!==null&&o.setSize(M,_),l!==null&&l.setSize(M,_);for(let b=0;b<S.length;b++){let T=S[b];T.setSize&&T.setSize(M,_)}},this.setEffects=function(M){S=M,y=S.length>0&&S[0].isRenderPass===!0;let _=a.width,b=a.height;S.length>0&&o===null&&(o=new Ln(_,b,{type:ti,depthBuffer:!1,stencilBuffer:!1}),l=new Ln(_,b,{type:ti,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&S.some(C=>C.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new Ui(_,b),r===!0&&(c.format=xi,c.type=Us)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let C=0;C<S.length;C++){let I=S[C];I.setSize&&I.setSize(_,b),T&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(M,_){if(x||M.toneMapping===gi&&S.length===0)return!1;if(m=_,_!==null){let b=_.width,T=_.height;(a.width!==b||a.height!==T)&&this.setSize(b,T)}return y===!1&&M.setRenderTarget(a),p=M.toneMapping,M.toneMapping=gi,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=p,x=!0;let _=performance.now(),b=(_-w)/1e3;w=_;let T=a,C=o;for(let I=0;I<S.length;I++){let U=S[I];U.enabled!==!1&&(U.render(M,C,T,b),U.needsSwap!==!1&&(T=C,C=C===o?l:o))}if(g!==M.outputColorSpace||v!==M.toneMapping){g=M.outputColorSpace,v=M.toneMapping,d.defines={},we.getTransfer(g)===Ce&&(d.defines.SRGB_TRANSFER="");let I=Z_[v];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=T.texture,M.setRenderTarget(m),M.render(h,f),m=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Ip=new Mn,Pp=new Ui(1,1),Lp=new Fa(1),Dp=new Ea,Np=new Tl,Up=new Ua,cp=[],hp=[],up=new Float32Array(16),dp=new Float32Array(9),fp=new Float32Array(4);function Wr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=cp[s];if(r===void 0&&(r=new Float32Array(s),cp[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function tn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function en(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Oc(n,t){let e=hp[t];e===void 0&&(e=new Int32Array(t),hp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function K_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function j_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2fv(this.addr,t),en(e,t)}}function Q_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;n.uniform3fv(this.addr,t),en(e,t)}}function tv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4fv(this.addr,t),en(e,t)}}function ev(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;fp.set(i),n.uniformMatrix2fv(this.addr,!1,fp),en(e,i)}}function nv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;dp.set(i),n.uniformMatrix3fv(this.addr,!1,dp),en(e,i)}}function iv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;up.set(i),n.uniformMatrix4fv(this.addr,!1,up),en(e,i)}}function sv(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function rv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2iv(this.addr,t),en(e,t)}}function av(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;n.uniform3iv(this.addr,t),en(e,t)}}function ov(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4iv(this.addr,t),en(e,t)}}function lv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function cv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2uiv(this.addr,t),en(e,t)}}function hv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;n.uniform3uiv(this.addr,t),en(e,t)}}function uv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4uiv(this.addr,t),en(e,t)}}function Bc(n){return n.version===0&&(n.compareFunction=vu,n.needsUpdate=!0),n}function dv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Bc(Pp):r=Ip,e.setTexture2D(t||r,s)}function fv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Np,s)}function pv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Bc(Lp):r=Up,e.setTextureCube(t||r,s)}function mv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Dp,s)}function gv(n){switch(n){case 5126:return K_;case 35664:return j_;case 35665:return Q_;case 35666:return tv;case 35674:return ev;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return av;case 35669:case 35673:return ov;case 5125:return lv;case 36294:return cv;case 36295:return hv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}function xv(n,t){n.uniform1fv(this.addr,t)}function _v(n,t){let e=Wr(t,this.size,2);n.uniform2fv(this.addr,e)}function vv(n,t){let e=Wr(t,this.size,3);n.uniform3fv(this.addr,e)}function yv(n,t){let e=Wr(t,this.size,4);n.uniform4fv(this.addr,e)}function Mv(n,t){let e=Wr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function bv(n,t){let e=Wr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Sv(n,t){let e=Wr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function wv(n,t){n.uniform1iv(this.addr,t)}function Ev(n,t){n.uniform2iv(this.addr,t)}function Tv(n,t){n.uniform3iv(this.addr,t)}function Av(n,t){n.uniform4iv(this.addr,t)}function Rv(n,t){n.uniform1uiv(this.addr,t)}function Cv(n,t){n.uniform2uiv(this.addr,t)}function Iv(n,t){n.uniform3uiv(this.addr,t)}function Pv(n,t){n.uniform4uiv(this.addr,t)}function Lv(n,t,e){let i=this.cache,s=t.length,r=Oc(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Bc(Pp):a=Ip;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Dv(n,t,e){let i=this.cache,s=t.length,r=Oc(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Np,r[a])}function Nv(n,t,e){let i=this.cache,s=t.length,r=Oc(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Bc(Lp):a=Up;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Uv(n,t,e){let i=this.cache,s=t.length,r=Oc(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Dp,r[a])}function Fv(n){switch(n){case 5126:return xv;case 35664:return _v;case 35665:return vv;case 35666:return yv;case 35674:return Mv;case 35675:return bv;case 35676:return Sv;case 5124:case 35670:return wv;case 35667:case 35671:return Ev;case 35668:case 35672:return Tv;case 35669:case 35673:return Av;case 5125:return Rv;case 36294:return Cv;case 36295:return Iv;case 36296:return Pv;case 35678:case 36198:case 36298:case 36306:case 35682:return Lv;case 35679:case 36299:case 36307:return Dv;case 35680:case 36300:case 36308:case 36293:return Nv;case 36289:case 36303:case 36311:case 36292:return Uv}}var Nu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=gv(e.type)}},Uu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fv(e.type)}},Fu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Pu=/(\w+)(\])?(\[|\.)?/g;function pp(n,t){n.seq.push(t),n.map[t.id]=t}function Ov(n,t,e){let i=n.name,s=i.length;for(Pu.lastIndex=0;;){let r=Pu.exec(i),a=Pu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){pp(e,c===void 0?new Nu(o,n,t):new Uu(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Fu(o),pp(e,d)),e=d}}}var Hr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ov(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function mp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Bv=37297,kv=0;function zv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var gp=new ce;function Hv(n){we._getMatrix(gp,we.workingColorSpace,n);let t=`mat3( ${gp.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(n)){case ba:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return ae("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function xp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+zv(n.getShaderSource(t),o)}else return r}function Gv(n,t){let e=Hv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vv={[iu]:"Linear",[su]:"Reinhard",[ru]:"Cineon",[Ja]:"ACESFilmic",[ou]:"AgX",[lu]:"Neutral",[au]:"Custom"};function Wv(n,t){let e=Vv[t];return e===void 0?(ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Dc=new G;function Xv(){we.getLuminanceCoefficients(Dc);let n=Dc.x.toFixed(4),t=Dc.y.toFixed(4),e=Dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function Yv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function $v(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function oo(n){return n!==""}function _p(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ou(n){return n.replace(Zv,Jv)}function Jv(n,t){let e=_e[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ou(e)}var Kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yp(n){return n.replace(Kv,jv)}function jv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Qv={[Ps]:"SHADOWMAP_TYPE_PCF",[Or]:"SHADOWMAP_TYPE_VSM"};function ty(n){return Qv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ey={[ss]:"ENVMAP_MODE_REFRACTION"};function ny(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ey[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var iy={[Za]:"ENVMAP_BLENDING_MULTIPLY",[Of]:"ENVMAP_BLENDING_MIX",[Bf]:"ENVMAP_BLENDING_ADD"};function sy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":iy[n.combine]||"ENVMAP_BLENDING_NONE"}function ry(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ty(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=ny(e),d=sy(e),h=qv(e),f=Yv(r),g=s.createProgram(),v,x,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(oo).join(`
`),v.length>0&&(v+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(oo).join(`
`),x.length>0&&(x+=`
`)):(v=[Mp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),x=[Mp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gi?"#define TONE_MAPPING":"",e.toneMapping!==gi?_e.tonemapping_pars_fragment:"",e.toneMapping!==gi?Wv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,Gv("linearToOutputTexel",e.outputColorSpace),Xv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(oo).join(`
`)),a=Ou(a),a=_p(a,e),a=vp(a,e),o=Ou(o),o=_p(o,e),o=vp(o,e),a=yp(a),o=yp(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,x=["#define varying in",e.glslVersion===Mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let m=p+v+a,S=p+x+o,y=mp(s,s.VERTEX_SHADER,m),w=mp(s,s.FRAGMENT_SHADER,S);s.attachShader(g,y),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(C){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(w)||"",k=I.trim(),V=U.trim(),it=L.trim(),K=!0,dt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,y,w);else{let st=xp(s,y,"vertex"),lt=xp(s,w,"fragment");re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+st+`
`+lt)}else k!==""?ae("WebGLProgram: Program Info Log:",k):(V===""||it==="")&&(dt=!1);dt&&(C.diagnostics={runnable:K,programLog:k,vertexShader:{log:V,prefix:v},fragmentShader:{log:it,prefix:x}})}s.deleteShader(y),s.deleteShader(w),_=new Hr(s,g),b=$v(s,g)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(g,Bv)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=w,this}var ay=0,Bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ku(t),e.set(t,i)),i}},ku=class{constructor(t){this.id=ay++,this.code=t,this.usedTimes=0}};function oy(n){return n===rs||n===io||n===so}function ly(n,t,e,i,s,r){let a=new Ta,o=new Bu,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,b,T,C,I,U){let L=C.fog,k=I.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,it=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,K=t.get(_.envMap||V,it),dt=h[_.type],st=i.precision;_.precision!==null&&(st=i.getMaxPrecision(_.precision),st!==_.precision&&ae("WebGLProgram.getParameters:",_.precision,"not supported, using",st,"instead."));let lt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,wt=lt!==void 0?lt.length:0,Ot=0;k.morphAttributes.position!==void 0&&(Ot=1),k.morphAttributes.normal!==void 0&&(Ot=2),k.morphAttributes.color!==void 0&&(Ot=3);let ee,ht,X,$;if(dt){let Ut=vi[dt];ee=Ut.vertexShader,ht=Ut.fragmentShader}else{ee=_.vertexShader,ht=_.fragmentShader;let Ut=o.getVertexShaderStage(_),pe=o.getFragmentShaderStage(_);o.update(_,Ut,pe),X=Ut.id,$=pe.id}let Y=n.getRenderTarget(),W=n.state.buffers.depth.getReversed(),nt=I.isInstancedMesh===!0,xt=I.isBatchedMesh===!0,yt=!!_.map,Rt=!!_.matcap,Kt=!!K,N=Kt&&K.isPMREMTexture===!0,H=!!_.aoMap,rt=!!_.lightMap,gt=!!_.bumpMap&&_.wireframe===!1,St=!!_.normalMap,Wt=!!_.displacementMap,$t=!!_.emissiveMap,he=!!_.metalnessMap,oe=!!_.roughnessMap,Re=_.anisotropy>0,F=_.clearcoat>0,le=_.diffuseRoughness>0,Te=_.dispersion>0,Ae=_.retroreflectivity>0,At=_.iridescence>0,be=_.sheen>0,jt=_.transmission>0,te=Re&&!!_.anisotropyMap,P=F&&!!_.clearcoatMap,A=F&&!!_.clearcoatNormalMap,j=F&&!!_.clearcoatRoughnessMap,_t=le&&!!_.diffuseRoughnessMap,mt=At&&!!_.iridescenceMap,Tt=At&&!!_.iridescenceThicknessMap,Ct=be&&!!_.sheenColorMap,ut=be&&!!_.sheenRoughnessMap,ft=!!_.specularMap,It=!!_.specularColorMap,zt=!!_.specularIntensityMap,B=jt&&!!_.transmissionMap,ct=jt&&!!_.thicknessMap,vt=!!_.gradientMap,Et=!!_.alphaMap,Dt=_.alphaTest>0,Nt=!!_.alphaHash,ie=!!_.extensions,bt=gi;_.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(bt=n.toneMapping);let ue=N?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,Vt={shaderID:dt,shaderType:_.type,shaderName:_.name,vertexShader:ee,fragmentShader:ht,defines:_.defines,customVertexShaderID:X,customFragmentShaderID:$,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:st,batching:xt,batchingColor:xt&&I._colorsTexture!==null,instancing:nt,instancingColor:nt&&I.instanceColor!==null,instancingMorph:nt&&I.morphTexture!==null,outputColorSpace:Y===null?n.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:yt,matcap:Rt,envMap:Kt,envMapMode:Kt&&K.mapping,envMapPMREM:N,envMapMaxLod:N?ue.length-1:null,envMapSize:N?ue[0].width:null,aoMap:H,lightMap:rt,bumpMap:gt,normalMap:St,displacementMap:Wt,emissiveMap:$t,normalMapObjectSpace:St&&_.normalMapType===Hf,normalMapTangentSpace:St&&_.normalMapType===zr,packedNormalMap:St&&_.normalMapType===zr&&oy(_.normalMap.format),metalnessMap:he,roughnessMap:oe,anisotropy:Re,anisotropyMap:te,clearcoat:F,clearcoatMap:P,clearcoatNormalMap:A,clearcoatRoughnessMap:j,diffuseRoughness:le,diffuseRoughnessMap:_t,dispersion:Te,retroreflection:Ae,iridescence:At,iridescenceMap:mt,iridescenceThicknessMap:Tt,sheen:be,sheenColorMap:Ct,sheenRoughnessMap:ut,specularMap:ft,specularColorMap:It,specularIntensityMap:zt,transmission:jt,transmissionMap:B,thicknessMap:ct,gradientMap:vt,opaque:_.transparent===!1&&_.blending===Br&&_.alphaToCoverage===!1,alphaMap:Et,alphaTest:Dt,alphaHash:Nt,combine:_.combine,mapUv:yt&&f(_.map.channel),aoMapUv:H&&f(_.aoMap.channel),lightMapUv:rt&&f(_.lightMap.channel),bumpMapUv:gt&&f(_.bumpMap.channel),normalMapUv:St&&f(_.normalMap.channel),displacementMapUv:Wt&&f(_.displacementMap.channel),emissiveMapUv:$t&&f(_.emissiveMap.channel),metalnessMapUv:he&&f(_.metalnessMap.channel),roughnessMapUv:oe&&f(_.roughnessMap.channel),anisotropyMapUv:te&&f(_.anisotropyMap.channel),clearcoatMapUv:P&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_t&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:mt&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:ut&&f(_.sheenRoughnessMap.channel),specularMapUv:ft&&f(_.specularMap.channel),specularColorMapUv:It&&f(_.specularColorMap.channel),specularIntensityMapUv:zt&&f(_.specularIntensityMap.channel),transmissionMapUv:B&&f(_.transmissionMap.channel),thicknessMapUv:ct&&f(_.thicknessMap.channel),alphaMapUv:Et&&f(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(St||Re),vertexNormals:!!k.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!k.attributes.uv&&(yt||Et),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||k.attributes.normal===void 0&&St===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:W,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Ot,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Ut=>Ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:bt,decodeVideoTexture:yt&&_.map.isVideoTexture===!0&&we.getTransfer(_.map.colorSpace)===Ce,decodeVideoTextureEmissive:$t&&_.emissiveMap.isVideoTexture===!0&&we.getTransfer(_.emissiveMap.colorSpace)===Ce,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===cn,flipSided:_.side===ln,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ie&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&_.extensions.multiDraw===!0||xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Vt.vertexUv1s=l.has(1),Vt.vertexUv2s=l.has(2),Vt.vertexUv3s=l.has(3),l.clear(),Vt}function v(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let T in _.defines)b.push(T),b.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(x(b,_),p(b,_)),b.push(_.customProgramCacheKey),b.join()}function x(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function p(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function m(_){let b=h[_.type],T;if(b){let C=vi[b];T=np.clone(C.uniforms)}else T=_.uniforms;return T}function S(_,b){let T=u.get(b);return T!==void 0?++T.usedTimes:(T=new ry(n,b,_,s),c.push(T),u.set(b,T)),T}function y(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:m,acquireProgram:S,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:M}}function cy(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function hy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function bp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Sp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,v,x,p){let m=n[t];return m===void 0?(m={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:x,group:p},n[t]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=g,m.materialVariant=a(h),m.groupOrder=v,m.renderOrder=h.renderOrder,m.z=x,m.group=p),t++,m}function l(h,f,g,v,x,p,m){m.reversedDepth===!0&&(x=-x);let S=o(h,f,g,v,x,p);g.transmission>0?i.push(S):g.transparent===!0?s.push(S):e.push(S)}function c(h,f,g,v,x,p){let m=o(h,f,g,v,x,p);g.transmission>0?i.unshift(m):g.transparent===!0?s.unshift(m):e.unshift(m)}function u(h,f){e.length>1&&e.sort(h||hy),i.length>1&&i.sort(f||bp),s.length>1&&s.sort(f||bp)}function d(){for(let h=t,f=n.length;h<f;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function uy(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Sp,n.set(i,[a])):s>=r.length?(a=new Sp,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function dy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Zt};break;case"SpotLight":e={position:new G,direction:new G,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new G,halfWidth:new G,halfHeight:new G};break}return n[t.id]=e,e}}}function fy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var py=0;function my(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function gy(n){let t=new dy,e=fy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new me,a=new me;function o(c){let u=0,d=0,h=0,f=0,g=0,v=0,x=0,p=0,m=0,S=0,y=0,w=0,M=0,_=0,b=0,T=0;c.sort(my);for(let I=0,U=c.length;I<U;I++){let L=c[I],k=L.color,V=L.intensity,it=L.distance,K=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===rs?K=L.shadow.map.texture:K=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=k.r*V,d+=k.g*V,h+=k.b*V;else if(L.isSunLight){let dt=t.get(L);if(dt.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let st=L.shadow,lt=e.get(L);lt.shadowIntensity=st.intensity,lt.shadowBias=st.bias,lt.shadowNormalBias=st.normalBias,lt.shadowRadius=st.radius,lt.shadowMapSize.copy(st.mapSize).multiply(st.getFrameExtents()),i.sunShadow[g]=lt,i.sunShadowMap[g]=K;let wt=st.getViewportCount();for(let Ot=0;Ot<wt;Ot++)i.sunShadowMatrix[v+Ot]=st.getMatrix(Ot),i.sunShadowCascade[v+Ot]=st._cascadeData[Ot];v+=wt,g++}i.sun[f]=dt,f++}else if(L.isDirectionalLight){let dt=t.get(L);if(dt.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let st=L.shadow,lt=e.get(L);lt.shadowIntensity=st.intensity,lt.shadowBias=st.bias,lt.shadowNormalBias=st.normalBias,lt.shadowRadius=st.radius,lt.shadowMapSize=st.mapSize,i.directionalShadow[x]=lt,i.directionalShadowMap[x]=K,i.directionalShadowMatrix[x]=L.shadow.matrix,w++}i.directional[x]=dt,x++}else if(L.isSpotLight){let dt=t.get(L);dt.position.setFromMatrixPosition(L.matrixWorld),dt.color.copy(k).multiplyScalar(V),dt.distance=it,dt.coneCos=Math.cos(L.angle),dt.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),dt.decay=L.decay,i.spot[m]=dt;let st=L.shadow;if(L.map&&(i.spotLightMap[b]=L.map,b++,st.updateMatrices(L),L.castShadow&&T++),i.spotLightMatrix[m]=st.matrix,L.castShadow){let lt=e.get(L);lt.shadowIntensity=st.intensity,lt.shadowBias=st.bias,lt.shadowNormalBias=st.normalBias,lt.shadowRadius=st.radius,lt.shadowMapSize=st.mapSize,i.spotShadow[m]=lt,i.spotShadowMap[m]=K,_++}m++}else if(L.isRectAreaLight){let dt=t.get(L);dt.color.copy(k).multiplyScalar(V),dt.halfWidth.set(L.width*.5,0,0),dt.halfHeight.set(0,L.height*.5,0),i.rectArea[S]=dt,S++}else if(L.isPointLight){let dt=t.get(L);if(dt.color.copy(L.color).multiplyScalar(L.intensity),dt.distance=L.distance,dt.decay=L.decay,L.castShadow){let st=L.shadow,lt=e.get(L);lt.shadowIntensity=st.intensity,lt.shadowBias=st.bias,lt.shadowNormalBias=st.normalBias,lt.shadowRadius=st.radius,lt.shadowMapSize=st.mapSize,lt.shadowCameraNear=st.camera.near,lt.shadowCameraFar=st.camera.far,i.pointShadow[p]=lt,i.pointShadowMap[p]=K,i.pointShadowMatrix[p]=L.shadow.matrix,M++}i.point[p]=dt,p++}else if(L.isHemisphereLight){let dt=t.get(L);dt.skyColor.copy(L.color).multiplyScalar(V),dt.groundColor.copy(L.groundColor).multiplyScalar(V),i.hemi[y]=dt,y++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=kt.LTC_FLOAT_1,i.rectAreaLTC2=kt.LTC_FLOAT_2):(i.rectAreaLTC1=kt.LTC_HALF_1,i.rectAreaLTC2=kt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let C=i.hash;(C.sunLength!==f||C.directionalLength!==x||C.pointLength!==p||C.spotLength!==m||C.rectAreaLength!==S||C.hemiLength!==y||C.numSunShadows!==g||C.numDirectionalShadows!==w||C.numPointShadows!==M||C.numSpotShadows!==_||C.numSpotMaps!==b)&&(i.sun.length=f,i.directional.length=x,i.spot.length=m,i.rectArea.length=S,i.point.length=p,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-T,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=T,C.sunLength=f,C.directionalLength=x,C.pointLength=p,C.spotLength=m,C.rectAreaLength=S,C.hemiLength=y,C.numSunShadows=g,C.numDirectionalShadows=w,C.numPointShadows=M,C.numSpotShadows=_,C.numSpotMaps=b,i.version=py++)}function l(c,u){let d=0,h=0,f=0,g=0,v=0,x=0,p=u.matrixWorldInverse;for(let m=0,S=c.length;m<S;m++){let y=c[m];if(y.isSunLight){let w=i.sun[d];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(p),d++}else if(y.isDirectionalLight){let w=i.directional[h];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),h++}else if(y.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),g++}else if(y.isRectAreaLight){let w=i.rectArea[v];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let w=i.hemi[x];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(p),x++}}}return{setup:o,setupView:l,state:i}}function wp(n){let t=new gy(n),e=[],i=[],s=[];function r(d){u.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function xy(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new wp(n),t.set(s,[o])):r>=a.length?(o=new wp(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var _y=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vy=`uniform sampler2D shadow_pass;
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
}`,yy=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],My=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Ep=new me,ao=new G,Lu=new G;function by(n,t,e){let i=new Qi,s=new qt,r=new qt,a=new Ne,o=new Pl,l=new Ll,c={},u=e.maxTextureSize,d={[is]:ln,[ln]:is,[cn]:cn},h=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:_y,fragmentShader:vy}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new ke;g.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Le(g,h),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ps;let p=this.type;this.render=function(M,_,b){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||M.length===0)return;this.type===_f&&(ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ps);let T=n.getRenderTarget(),C=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Ls),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let L=p!==this.type;L&&_.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(V=>V.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,V=M.length;k<V;k++){let it=M[k],K=it.shadow;if(K===void 0){ae("WebGLShadowMap:",it,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let dt=K.getFrameExtents();s.multiply(dt),r.copy(K.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/dt.x),s.x=r.x*dt.x,K.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/dt.y),s.y=r.y*dt.y,K.mapSize.y=r.y));let st=n.state.buffers.depth.getReversed();if(K.camera._reversedDepth=st,K.map===null||L===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===Or){if(it.isPointLight){ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new Ln(s.x,s.y,{format:rs,type:ti,minFilter:yn,magFilter:yn,generateMipmaps:!1}),K.map.texture.name=it.name+".shadowMap",K.map.depthTexture=new Ui(s.x,s.y,Un),K.map.depthTexture.name=it.name+".shadowMapDepth",K.map.depthTexture.format=fi,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Ge,K.map.depthTexture.magFilter=Ge}else it.isPointLight?(K.map=new lo(s.x),K.map.depthTexture=new Fa(s.x,Qn)):(K.map=new Ln(s.x,s.y),K.map.depthTexture=new Ui(s.x,s.y,Qn)),K.map.depthTexture.name=it.name+".shadowMap",K.map.depthTexture.format=fi,this.type===Ps?(K.map.depthTexture.compareFunction=st?_u:xu,K.map.depthTexture.minFilter=yn,K.map.depthTexture.magFilter=yn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Ge,K.map.depthTexture.magFilter=Ge);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let lt=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();it.isPointLight!==!0&&K.updateMatrices(it,b);let wt=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:b.layers;for(let Ot=0;Ot<lt;Ot++){let ee=K.getCamera(Ot);if(it.isPointLight){let ht=K.camera,X=K.matrix,$=it.distance||ht.far;$!==ht.far&&(ht.far=$,ht.updateProjectionMatrix()),ao.setFromMatrixPosition(it.matrixWorld),ht.position.copy(ao),Lu.copy(ht.position),Lu.add(yy[Ot]),ht.up.copy(My[Ot]),ht.lookAt(Lu),ht.updateMatrixWorld(),X.makeTranslation(-ao.x,-ao.y,-ao.z),Ep.multiplyMatrices(ht.projectionMatrix,ht.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Ep,ht.coordinateSystem,ht.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)n.setRenderTarget(K.map,Ot),n.clear();else{Ot===0&&(n.setRenderTarget(K.map),n.clear());let ht=K.getViewport(Ot);a.set(r.x*ht.x,r.y*ht.y,r.x*ht.z,r.y*ht.w),U.viewport(a)}i=K.getFrustum(Ot),y(_,b,ee,it,wt,this.type)}K.isPointLightShadow!==!0&&this.type===Or&&m(K,b),K.needsUpdate=!1}p=this.type,x.needsUpdate=!1,n.setRenderTarget(T,C,I)};function m(M,_){let b=t.update(v);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ln(s.x,s.y,{format:rs,type:ti}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(_,null,b,h,v,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(_,null,b,f,v,null)}function S(M,_,b,T){let C=null,I=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)C=I;else if(C=b.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let U=C.uuid,L=_.uuid,k=c[U];k===void 0&&(k={},c[U]=k);let V=k[L];V===void 0&&(V=C.clone(),k[L]=V,_.addEventListener("dispose",w)),C=V}if(C.visible=_.visible,C.wireframe=_.wireframe,T===Or?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:d[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=n.properties.get(C);U.light=b}return C}function y(M,_,b,T,C,I){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===Or)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let k=t.update(M),V=M.material;if(Array.isArray(V)){let it=k.groups;for(let K=0,dt=it.length;K<dt;K++){let st=it[K],lt=V[st.materialIndex];if(lt&&lt.visible){let wt=S(M,lt,T,I);M.onBeforeShadow(n,M,_,b,k,wt,st),n.renderBufferDirect(b,null,k,wt,M,st),M.onAfterShadow(n,M,_,b,k,wt,st)}}}else if(V.visible){let it=S(M,V,T,I);M.onBeforeShadow(n,M,_,b,k,it,null),n.renderBufferDirect(b,null,k,it,M,null),M.onAfterShadow(n,M,_,b,k,it,null)}}let L=M.children;for(let k=0,V=L.length;k<V;k++)y(L[k],_,b,T,C,I)}function w(M){M.target.removeEventListener("dispose",w);for(let b in c){let T=c[b],C=M.target.uuid;C in T&&(T[C].dispose(),delete T[C])}}}function Sy(n,t){function e(){let B=!1,ct=new Ne,vt=null,Et=new Ne(0,0,0,0);return{setMask:function(Dt){vt!==Dt&&!B&&(n.colorMask(Dt,Dt,Dt,Dt),vt=Dt)},setLocked:function(Dt){B=Dt},setClear:function(Dt,Nt,ie,bt,ue){ue===!0&&(Dt*=bt,Nt*=bt,ie*=bt),ct.set(Dt,Nt,ie,bt),Et.equals(ct)===!1&&(n.clearColor(Dt,Nt,ie,bt),Et.copy(ct))},reset:function(){B=!1,vt=null,Et.set(-1,0,0,0)}}}function i(){let B=!1,ct=!1,vt=null,Et=null,Dt=null;return{setReversed:function(Nt){if(ct!==Nt){let ie=t.get("EXT_clip_control");Nt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),ct=Nt;let bt=Dt;Dt=null,this.setClear(bt)}},getReversed:function(){return ct},setTest:function(Nt){Nt?W(n.DEPTH_TEST):nt(n.DEPTH_TEST)},setMask:function(Nt){vt!==Nt&&!B&&(n.depthMask(Nt),vt=Nt)},setFunc:function(Nt){if(ct&&(Nt=Kf[Nt]),Et!==Nt){switch(Nt){case pl:n.depthFunc(n.NEVER);break;case ml:n.depthFunc(n.ALWAYS);break;case gl:n.depthFunc(n.LESS);break;case Er:n.depthFunc(n.LEQUAL);break;case xl:n.depthFunc(n.EQUAL);break;case _l:n.depthFunc(n.GEQUAL);break;case vl:n.depthFunc(n.GREATER);break;case yl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Et=Nt}},setLocked:function(Nt){B=Nt},setClear:function(Nt){Dt!==Nt&&(Dt=Nt,ct&&(Nt=1-Nt),n.clearDepth(Nt))},reset:function(){B=!1,vt=null,Et=null,Dt=null,ct=!1}}}function s(){let B=!1,ct=null,vt=null,Et=null,Dt=null,Nt=null,ie=null,bt=null,ue=null;return{setTest:function(Vt){B||(Vt?W(n.STENCIL_TEST):nt(n.STENCIL_TEST))},setMask:function(Vt){ct!==Vt&&!B&&(n.stencilMask(Vt),ct=Vt)},setFunc:function(Vt,Ut,pe){(vt!==Vt||Et!==Ut||Dt!==pe)&&(n.stencilFunc(Vt,Ut,pe),vt=Vt,Et=Ut,Dt=pe)},setOp:function(Vt,Ut,pe){(Nt!==Vt||ie!==Ut||bt!==pe)&&(n.stencilOp(Vt,Ut,pe),Nt=Vt,ie=Ut,bt=pe)},setLocked:function(Vt){B=Vt},setClear:function(Vt){ue!==Vt&&(n.clearStencil(Vt),ue=Vt)},reset:function(){B=!1,ct=null,vt=null,Et=null,Dt=null,Nt=null,ie=null,bt=null,ue=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],v=null,x=!1,p=null,m=null,S=null,y=null,w=null,M=null,_=null,b=new Zt(0,0,0),T=0,C=!1,I=null,U=null,L=null,k=null,V=null,it=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,dt=0,st=n.getParameter(n.VERSION);st.indexOf("WebGL")!==-1?(dt=parseFloat(/^WebGL (\d)/.exec(st)[1]),K=dt>=1):st.indexOf("OpenGL ES")!==-1&&(dt=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),K=dt>=2);let lt=null,wt={},Ot=n.getParameter(n.SCISSOR_BOX),ee=n.getParameter(n.VIEWPORT),ht=new Ne().fromArray(Ot),X=new Ne().fromArray(ee);function $(B,ct,vt,Et){let Dt=new Uint8Array(4),Nt=n.createTexture();n.bindTexture(B,Nt),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ie=0;ie<vt;ie++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(ct,0,n.RGBA,1,1,Et,0,n.RGBA,n.UNSIGNED_BYTE,Dt):n.texImage2D(ct+ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Dt);return Nt}let Y={};Y[n.TEXTURE_2D]=$(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=$(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=$(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=$(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),W(n.DEPTH_TEST),a.setFunc(Er),St(!1),Wt(jh),W(n.CULL_FACE),rt(Ls);function W(B){u[B]!==!0&&(n.enable(B),u[B]=!0)}function nt(B){u[B]!==!1&&(n.disable(B),u[B]=!1)}function xt(B,ct){return B===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===ct&&h[n.READ_FRAMEBUFFER]===ct?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ct),h[n.DRAW_FRAMEBUFFER]=ct,h[n.READ_FRAMEBUFFER]=ct,!0):h[B]===ct?!1:(n.bindFramebuffer(B,ct),h[B]=ct,!0)}function yt(B){return B===n.FRAMEBUFFER&&(B=n.DRAW_FRAMEBUFFER),h[B]||null}function Rt(B,ct){let vt=g,Et=!1;if(B){vt=f.get(ct),vt===void 0&&(vt=[],f.set(ct,vt));let Dt=B.textures;if(vt.length!==Dt.length||vt[0]!==n.COLOR_ATTACHMENT0){for(let Nt=0,ie=Dt.length;Nt<ie;Nt++)vt[Nt]=n.COLOR_ATTACHMENT0+Nt;vt.length=Dt.length,Et=!0}}else vt[0]!==n.BACK&&(vt[0]=n.BACK,Et=!0);Et&&n.drawBuffers(vt)}function Kt(B){return v!==B?(n.useProgram(B),v=B,!0):!1}let N={[Ds]:n.FUNC_ADD,[yf]:n.FUNC_SUBTRACT,[Mf]:n.FUNC_REVERSE_SUBTRACT};N[bf]=n.MIN,N[Sf]=n.MAX;let H={[wf]:n.ZERO,[Ef]:n.ONE,[Tf]:n.SRC_COLOR,[eu]:n.SRC_ALPHA,[Lf]:n.SRC_ALPHA_SATURATE,[If]:n.DST_COLOR,[Rf]:n.DST_ALPHA,[Af]:n.ONE_MINUS_SRC_COLOR,[nu]:n.ONE_MINUS_SRC_ALPHA,[Pf]:n.ONE_MINUS_DST_COLOR,[Cf]:n.ONE_MINUS_DST_ALPHA,[Df]:n.CONSTANT_COLOR,[Nf]:n.ONE_MINUS_CONSTANT_COLOR,[Uf]:n.CONSTANT_ALPHA,[Ff]:n.ONE_MINUS_CONSTANT_ALPHA};function rt(B,ct,vt,Et,Dt,Nt,ie,bt,ue,Vt){if(B===Ls){x===!0&&(nt(n.BLEND),x=!1);return}if(x===!1&&(W(n.BLEND),x=!0),B!==vf){if(B!==p||Vt!==C){if((m!==Ds||w!==Ds)&&(n.blendEquation(n.FUNC_ADD),m=Ds,w=Ds),Vt)switch(B){case Br:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $a:n.blendFunc(n.ONE,n.ONE);break;case Qh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case tu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:re("WebGLState: Invalid blending: ",B);break}else switch(B){case Br:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $a:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Qh:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tu:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",B);break}S=null,y=null,M=null,_=null,b.set(0,0,0),T=0,p=B,C=Vt}return}Dt=Dt||ct,Nt=Nt||vt,ie=ie||Et,(ct!==m||Dt!==w)&&(n.blendEquationSeparate(N[ct],N[Dt]),m=ct,w=Dt),(vt!==S||Et!==y||Nt!==M||ie!==_)&&(n.blendFuncSeparate(H[vt],H[Et],H[Nt],H[ie]),S=vt,y=Et,M=Nt,_=ie),(bt.equals(b)===!1||ue!==T)&&(n.blendColor(bt.r,bt.g,bt.b,ue),b.copy(bt),T=ue),p=B,C=!1}function gt(B,ct){B.side===cn?nt(n.CULL_FACE):W(n.CULL_FACE);let vt=B.side===ln;ct&&(vt=!vt),St(vt),B.blending===Br&&B.transparent===!1?rt(Ls):rt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Et=B.stencilWrite;o.setTest(Et),Et&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),he(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?W(n.SAMPLE_ALPHA_TO_COVERAGE):nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function St(B){I!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),I=B)}function Wt(B){B!==gf?(W(n.CULL_FACE),B!==U&&(B===jh?n.cullFace(n.BACK):B===xf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):nt(n.CULL_FACE),U=B}function $t(B){B!==L&&(K&&n.lineWidth(B),L=B)}function he(B,ct,vt){B?(W(n.POLYGON_OFFSET_FILL),(k!==ct||V!==vt)&&(k=ct,V=vt,a.getReversed()&&(ct=-ct,vt=-vt),n.polygonOffset(ct,vt))):nt(n.POLYGON_OFFSET_FILL)}function oe(B){B?W(n.SCISSOR_TEST):nt(n.SCISSOR_TEST)}function Re(B){B===void 0&&(B=n.TEXTURE0+it-1),lt!==B&&(n.activeTexture(B),lt=B)}function F(B,ct,vt){vt===void 0&&(lt===null?vt=n.TEXTURE0+it-1:vt=lt);let Et=wt[vt];Et===void 0&&(Et={type:void 0,texture:void 0},wt[vt]=Et),(Et.type!==B||Et.texture!==ct)&&(lt!==vt&&(n.activeTexture(vt),lt=vt),n.bindTexture(B,ct||Y[B]),Et.type=B,Et.texture=ct)}function le(){let B=wt[lt];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Te(){try{n.compressedTexImage2D(...arguments)}catch(B){re("WebGLState:",B)}}function Ae(){try{n.compressedTexImage3D(...arguments)}catch(B){re("WebGLState:",B)}}function At(){try{n.texSubImage2D(...arguments)}catch(B){re("WebGLState:",B)}}function be(){try{n.texSubImage3D(...arguments)}catch(B){re("WebGLState:",B)}}function jt(){try{n.compressedTexSubImage2D(...arguments)}catch(B){re("WebGLState:",B)}}function te(){try{n.compressedTexSubImage3D(...arguments)}catch(B){re("WebGLState:",B)}}function P(){try{n.texStorage2D(...arguments)}catch(B){re("WebGLState:",B)}}function A(){try{n.texStorage3D(...arguments)}catch(B){re("WebGLState:",B)}}function j(){try{n.texImage2D(...arguments)}catch(B){re("WebGLState:",B)}}function _t(){try{n.texImage3D(...arguments)}catch(B){re("WebGLState:",B)}}function mt(B){return d[B]!==void 0?d[B]:n.getParameter(B)}function Tt(B,ct){d[B]!==ct&&(n.pixelStorei(B,ct),d[B]=ct)}function Ct(B){ht.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),ht.copy(B))}function ut(B){X.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),X.copy(B))}function ft(B,ct){let vt=c.get(ct);vt===void 0&&(vt=new WeakMap,c.set(ct,vt));let Et=vt.get(B);Et===void 0&&(Et=n.getUniformBlockIndex(ct,B.name),n.uniformBlockBinding(ct,Et,Et),vt.set(B,Et))}function It(B,ct,vt){let Dt=c.get(ct).get(B);l[Dt]!==vt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Dt,vt),l[Dt]=vt)}function zt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},lt=null,wt={},h={},l={},f=new WeakMap,g=[],v=null,x=!1,p=null,m=null,S=null,y=null,w=null,M=null,_=null,b=new Zt(0,0,0),T=0,C=!1,I=null,U=null,L=null,k=null,V=null,ht.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:W,disable:nt,bindFramebuffer:xt,getBoundFramebuffer:yt,drawBuffers:Rt,useProgram:Kt,setBlending:rt,setMaterial:gt,setFlipSided:St,setCullFace:Wt,setLineWidth:$t,setPolygonOffset:he,setScissorTest:oe,activeTexture:Re,bindTexture:F,unbindTexture:le,compressedTexImage2D:Te,compressedTexImage3D:Ae,texImage2D:j,texImage3D:_t,pixelStorei:Tt,getParameter:mt,updateUBOMapping:ft,uniformBlockBinding:It,texStorage2D:P,texStorage3D:A,texSubImage2D:At,texSubImage3D:be,compressedTexSubImage2D:jt,compressedTexSubImage3D:te,scissor:Ct,viewport:ut,reset:zt}}function wy(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qt,u=new WeakMap,d=new Set,h,f=new WeakMap,g=new Set,v=new FinalizationRegistry(P=>g.delete(P)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,A){return x?new OffscreenCanvas(P,A):Sa("canvas")}function m(P,A,j){let _t=1,mt=te(P);if((mt.width>j||mt.height>j)&&(_t=j/Math.max(mt.width,mt.height)),_t<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Tt=Math.floor(_t*mt.width),Ct=Math.floor(_t*mt.height);h===void 0&&(h=p(Tt,Ct));let ut=A?p(Tt,Ct):h;return ut.width=Tt,ut.height=Ct,ut.getContext("2d").drawImage(P,0,0,Tt,Ct),ae("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+Tt+"x"+Ct+")."),ut}else return"data"in P&&ae("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),P;return P}function S(P){return P.type===Un&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function y(P){n.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(P,A,j,_t,mt,Tt=!1){if(P!==null){if(n[P]!==void 0)return n[P];ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ct;_t&&(Ct=t.get("EXT_texture_norm16"),Ct||ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ut=A;if(A===n.RED&&(j===n.FLOAT&&(ut=n.R32F),j===n.HALF_FLOAT&&(ut=n.R16F),j===n.UNSIGNED_BYTE&&(ut=n.R8),j===n.UNSIGNED_SHORT&&Ct&&(ut=Ct.R16_EXT),j===n.SHORT&&Ct&&(ut=Ct.R16_SNORM_EXT)),A===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(ut=n.R8UI),j===n.UNSIGNED_SHORT&&(ut=n.R16UI),j===n.UNSIGNED_INT&&(ut=n.R32UI),j===n.BYTE&&(ut=n.R8I),j===n.SHORT&&(ut=n.R16I),j===n.INT&&(ut=n.R32I)),A===n.RG&&(j===n.FLOAT&&(ut=n.RG32F),j===n.HALF_FLOAT&&(ut=n.RG16F),j===n.UNSIGNED_BYTE&&(ut=n.RG8),j===n.UNSIGNED_SHORT&&Ct&&(ut=Ct.RG16_EXT),j===n.SHORT&&Ct&&(ut=Ct.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(ut=n.RG8UI),j===n.UNSIGNED_SHORT&&(ut=n.RG16UI),j===n.UNSIGNED_INT&&(ut=n.RG32UI),j===n.BYTE&&(ut=n.RG8I),j===n.SHORT&&(ut=n.RG16I),j===n.INT&&(ut=n.RG32I)),A===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(ut=n.RGB8UI),j===n.UNSIGNED_SHORT&&(ut=n.RGB16UI),j===n.UNSIGNED_INT&&(ut=n.RGB32UI),j===n.BYTE&&(ut=n.RGB8I),j===n.SHORT&&(ut=n.RGB16I),j===n.INT&&(ut=n.RGB32I)),A===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(ut=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(ut=n.RGBA16UI),j===n.UNSIGNED_INT&&(ut=n.RGBA32UI),j===n.BYTE&&(ut=n.RGBA8I),j===n.SHORT&&(ut=n.RGBA16I),j===n.INT&&(ut=n.RGBA32I)),A===n.RGB&&(j===n.UNSIGNED_SHORT&&Ct&&(ut=Ct.RGB16_EXT),j===n.SHORT&&Ct&&(ut=Ct.RGB16_SNORM_EXT),j===n.UNSIGNED_INT_5_9_9_9_REV&&(ut=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(ut=n.R11F_G11F_B10F)),A===n.RGBA){let ft=Tt?ba:we.getTransfer(mt);j===n.FLOAT&&(ut=n.RGBA32F),j===n.HALF_FLOAT&&(ut=n.RGBA16F),j===n.UNSIGNED_BYTE&&(ut=ft===Ce?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT&&Ct&&(ut=Ct.RGBA16_EXT),j===n.SHORT&&Ct&&(ut=Ct.RGBA16_SNORM_EXT),j===n.UNSIGNED_SHORT_4_4_4_4&&(ut=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(ut=n.RGB5_A1)}return(ut===n.R16F||ut===n.R32F||ut===n.RG16F||ut===n.RG32F||ut===n.RGBA16F||ut===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function _(P,A){let j;return P?A===null||A===Qn||A===Us?j=n.DEPTH24_STENCIL8:A===Un?j=n.DEPTH32F_STENCIL8:A===kr&&(j=n.DEPTH24_STENCIL8,ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Qn||A===Us?j=n.DEPTH_COMPONENT24:A===Un?j=n.DEPTH_COMPONENT32F:A===kr&&(j=n.DEPTH_COMPONENT16),j}function b(P,A){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ge&&P.minFilter!==yn?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function T(P){let A=new WeakRef(P);i.get(P).__ref=A,g.add(A),v.register(P,A,A)}function C(P){let A=i.get(P).__ref;A!==void 0&&(g.delete(A),v.unregister(A))}function I(P){L(P.target)}function U(P){k(P.target)}function L(P){P.removeEventListener("dispose",I),C(P),it(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&d.delete(P)}function k(P){P.removeEventListener("dispose",U),C(P),dt(P)}function V(){for(let P of g){let A=P.deref();A!==void 0&&(A.isRenderTarget===!0?k(A):L(A))}g.clear(),d.clear()}function it(P){let A=i.get(P);if(A.__webglInit===void 0)return;let j=P.source,_t=f.get(j);if(_t){let mt=_t[A.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&K(P),Object.keys(_t).length===0&&f.delete(j)}i.remove(P)}function K(P){let A=i.get(P);n.deleteTexture(A.__webglTexture);let j=P.source,_t=f.get(j);delete _t[A.__cacheKey],a.memory.textures--}function dt(P){let A=i.get(P);A.__depthDisposeCallback&&A.__depthDisposeCallback();let j=P.depthTexture;if(j&&j.renderTarget===P&&L(j),P.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(A.__webglFramebuffer[mt]))for(let Tt=0;Tt<A.__webglFramebuffer[mt].length;Tt++)n.deleteFramebuffer(A.__webglFramebuffer[mt][Tt]);else n.deleteFramebuffer(A.__webglFramebuffer[mt]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[mt])}else{if(Array.isArray(A.__webglFramebuffer))for(let mt=0;mt<A.__webglFramebuffer.length;mt++)n.deleteFramebuffer(A.__webglFramebuffer[mt]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let mt=0;mt<A.__webglColorRenderbuffer.length;mt++)A.__webglColorRenderbuffer[mt]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[mt]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let _t=P.textures;for(let mt=0,Tt=_t.length;mt<Tt;mt++){let Ct=i.get(_t[mt]);Ct.__webglTexture&&(n.deleteTexture(Ct.__webglTexture),a.memory.textures--),i.remove(_t[mt])}i.remove(P)}let st=0;function lt(){st=0}function wt(){return st}function Ot(P){st=P}function ee(){let P=st;return P>=s.maxTextures&&ae("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),st+=1,P}function ht(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.mipmapsAutoUpdate),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function X(P,A){let j=i.get(P);if(P.isVideoTexture&&be(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&j.__version!==P.version){let _t=P.image;if(_t===null)ae("WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)ae("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(j,P,A);return}}else P.isExternalTexture&&(j.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+A)}function $(P,A){let j=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){rt(j,P,A);return}else P.isExternalTexture&&(j.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+A)}function Y(P,A){let j=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){rt(j,P,A);return}e.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+A)}function W(P,A){let j=i.get(P);if(P.version>0&&j.__version!==P.version){gt(j,P,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+A)}let nt={[Tr]:n.REPEAT,[hi]:n.CLAMP_TO_EDGE,[Ml]:n.MIRRORED_REPEAT},xt={[Ge]:n.NEAREST,[ql]:n.NEAREST_MIPMAP_NEAREST,[hu]:n.NEAREST_MIPMAP_LINEAR,[yn]:n.LINEAR,[kf]:n.LINEAR_MIPMAP_NEAREST,[Ns]:n.LINEAR_MIPMAP_LINEAR},yt={[Vf]:n.NEVER,[vu]:n.ALWAYS,[Wf]:n.LESS,[xu]:n.LEQUAL,[Xf]:n.EQUAL,[_u]:n.GEQUAL,[qf]:n.GREATER,[Yf]:n.NOTEQUAL};function Rt(P,A){let j=A.magFilter,_t=A.minFilter;if(A.type===Un&&A.format!==fi&&A.format!==xi&&t.has("OES_texture_float_linear")===!1&&((j!==Ge||_t!==Ge&&_t!==ql)&&ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=Ge,_t=_t!==Ge&&_t!==yn&&A.mipmaps.length>0?ql:Ge),n.texParameteri(P,n.TEXTURE_WRAP_S,nt[A.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,nt[A.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,nt[A.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,xt[j]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,xt[_t]),A.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,yt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ge||A.minFilter!==hu&&A.minFilter!==Ns||A.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let mt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,mt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Kt(P,A){let j=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",I),T(A));let _t=A.source,mt=f.get(_t);mt===void 0&&(mt={},f.set(_t,mt));let Tt=ht(A);if(Tt!==P.__cacheKey){mt[Tt]===void 0&&(mt[Tt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,j=!0),mt[Tt].usedTimes++;let Ct=mt[P.__cacheKey];Ct!==void 0&&(mt[P.__cacheKey].usedTimes--,Ct.usedTimes===0&&K(A)),P.__cacheKey=Tt,P.__webglTexture=mt[Tt].texture}return j}function N(P,A,j){return Math.floor(Math.floor(P/j)/A)}function H(P,A,j,_t){let Tt=P.updateRanges;if(Tt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,j,_t,A.data);else{Tt.sort((zt,B)=>zt.start-B.start);let Ct=0;for(let zt=1;zt<Tt.length;zt++){let B=Tt[Ct],ct=Tt[zt],vt=B.start+B.count,Et=N(ct.start,A.width,4),Dt=N(B.start,A.width,4);ct.start<=vt+1&&Et===Dt&&N(ct.start+ct.count-1,A.width,4)===Et?B.count=Math.max(B.count,ct.start+ct.count-B.start):(++Ct,Tt[Ct]=ct)}Tt.length=Ct+1;let ut=e.getParameter(n.UNPACK_ROW_LENGTH),ft=e.getParameter(n.UNPACK_SKIP_PIXELS),It=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let zt=0,B=Tt.length;zt<B;zt++){let ct=Tt[zt],vt=Math.floor(ct.start/4),Et=Math.ceil(ct.count/4),Dt=vt%A.width,Nt=Math.floor(vt/A.width),ie=Et,bt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Dt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(n.TEXTURE_2D,0,Dt,Nt,ie,bt,j,_t,A.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ut),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(n.UNPACK_SKIP_ROWS,It)}}function rt(P,A,j){let _t=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(_t=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(_t=n.TEXTURE_3D);let mt=Kt(P,A),Tt=A.source;e.bindTexture(_t,P.__webglTexture,n.TEXTURE0+j);let Ct=i.get(Tt);if(Tt.version!==Ct.__version||mt===!0){if(e.activeTexture(n.TEXTURE0+j),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let bt=we.getPrimaries(we.workingColorSpace),ue=A.colorSpace===Bi?null:we.getPrimaries(A.colorSpace),Vt=A.colorSpace===Bi||bt===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let ft=m(A.image,!1,s.maxTextureSize);ft=jt(A,ft);let It=r.convert(A.format,A.colorSpace),zt=r.convert(A.type),B=M(A.internalFormat,It,zt,A.normalized,A.colorSpace,A.isVideoTexture);Rt(_t,A);let ct,vt=A.mipmaps,Et=A.isVideoTexture!==!0,Dt=Ct.__version===void 0||mt===!0,Nt=Tt.dataReady,ie=b(A,ft);if(A.isDepthTexture)B=_(A.format===xi,A.type),Dt&&(Et?e.texStorage2D(n.TEXTURE_2D,1,B,ft.width,ft.height):e.texImage2D(n.TEXTURE_2D,0,B,ft.width,ft.height,0,It,zt,null));else if(A.isDataTexture)if(vt.length>0){Et&&Dt&&e.texStorage2D(n.TEXTURE_2D,ie,B,vt[0].width,vt[0].height);for(let bt=0,ue=vt.length;bt<ue;bt++)ct=vt[bt],Et?Nt&&e.texSubImage2D(n.TEXTURE_2D,bt,0,0,ct.width,ct.height,It,zt,ct.data):e.texImage2D(n.TEXTURE_2D,bt,B,ct.width,ct.height,0,It,zt,ct.data);A.generateMipmaps=!1}else Et?(Dt&&e.texStorage2D(n.TEXTURE_2D,ie,B,ft.width,ft.height),Nt&&H(A,ft,It,zt)):e.texImage2D(n.TEXTURE_2D,0,B,ft.width,ft.height,0,It,zt,ft.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Et&&Dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ie,B,vt[0].width,vt[0].height,ft.depth);for(let bt=0,ue=vt.length;bt<ue;bt++)if(ct=vt[bt],A.format!==ei)if(It!==null)if(Et){if(Nt)if(A.layerUpdates.size>0){let Vt=Eu(ct.width,ct.height,A.format,A.type);for(let Ut of A.layerUpdates){let pe=ct.data.subarray(Ut*Vt/ct.data.BYTES_PER_ELEMENT,(Ut+1)*Vt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,bt,0,0,Ut,ct.width,ct.height,1,It,pe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,bt,0,0,0,ct.width,ct.height,ft.depth,It,ct.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,bt,B,ct.width,ct.height,ft.depth,0,ct.data,0,0);else ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Et?Nt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,bt,0,0,0,ct.width,ct.height,ft.depth,It,zt,ct.data):e.texImage3D(n.TEXTURE_2D_ARRAY,bt,B,ct.width,ct.height,ft.depth,0,It,zt,ct.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Et&&Dt&&e.texStorage2D(n.TEXTURE_2D,ie,B,vt[0].width,vt[0].height);for(let bt=0,ue=vt.length;bt<ue;bt++)ct=vt[bt],A.format!==ei?It!==null?Et?Nt&&e.compressedTexSubImage2D(n.TEXTURE_2D,bt,0,0,ct.width,ct.height,It,ct.data):e.compressedTexImage2D(n.TEXTURE_2D,bt,B,ct.width,ct.height,0,ct.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Et?Nt&&e.texSubImage2D(n.TEXTURE_2D,bt,0,0,ct.width,ct.height,It,zt,ct.data):e.texImage2D(n.TEXTURE_2D,bt,B,ct.width,ct.height,0,It,zt,ct.data)}else if(A.isDataArrayTexture)if(Et){if(Dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ie,B,ft.width,ft.height,ft.depth),Nt)if(A.layerUpdates.size>0){let bt=Eu(ft.width,ft.height,A.format,A.type);for(let ue of A.layerUpdates){let Vt=ft.data.subarray(ue*bt/ft.data.BYTES_PER_ELEMENT,(ue+1)*bt/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ue,ft.width,ft.height,1,It,zt,Vt)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,It,zt,ft.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,B,ft.width,ft.height,ft.depth,0,It,zt,ft.data);else if(A.isData3DTexture)Et?(Dt&&e.texStorage3D(n.TEXTURE_3D,ie,B,ft.width,ft.height,ft.depth),Nt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,It,zt,ft.data)):e.texImage3D(n.TEXTURE_3D,0,B,ft.width,ft.height,ft.depth,0,It,zt,ft.data);else if(A.isFramebufferTexture){if(Dt)if(Et)e.texStorage2D(n.TEXTURE_2D,ie,B,ft.width,ft.height);else{let bt=ft.width,ue=ft.height;for(let Vt=0;Vt<ie;Vt++)e.texImage2D(n.TEXTURE_2D,Vt,B,bt,ue,0,It,zt,null),bt>>=1,ue>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let bt=n.canvas;if(bt.getAttribute("content")!=="drawable"&&bt.setAttribute("content","drawable"),ft.hasAttribute("drawable")||ft.setAttribute("drawable",""),ft.parentNode!==bt){bt.appendChild(ft),d.add(A),bt.onpaint=pe=>{let Pe=pe.changedElements;for(let Sn of d)Pe.includes(Sn.image)&&(Sn.needsUpdate=!0)},bt.requestPaint();return}let ue;try{ue=bt.getElementImageDefaultSize(ft)}catch(pe){if(pe.name!=="InvalidStateError")throw pe;bt.requestPaint();return}let Vt=Math.ceil(ue.width),Ut=Math.ceil(ue.height);if(Vt===0||Ut===0)return;(Dt||P.__width!==Vt||P.__height!==Ut)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Vt,Ut,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=Vt,P.__height=Ut),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ft,{width:Vt,height:Ut}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(vt.length>0){if(Et&&Dt){let bt=te(vt[0]);e.texStorage2D(n.TEXTURE_2D,ie,B,bt.width,bt.height)}for(let bt=0,ue=vt.length;bt<ue;bt++)ct=vt[bt],Et?Nt&&e.texSubImage2D(n.TEXTURE_2D,bt,0,0,It,zt,ct):e.texImage2D(n.TEXTURE_2D,bt,B,It,zt,ct);A.generateMipmaps=!1}else if(Et){if(Dt){let bt=te(ft);e.texStorage2D(n.TEXTURE_2D,ie,B,bt.width,bt.height)}Nt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,It,zt,ft)}else e.texImage2D(n.TEXTURE_2D,0,B,It,zt,ft);S(A)&&A.mipmapsAutoUpdate===!0&&y(_t),Ct.__version=Tt.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function gt(P,A,j){if(A.image.length!==6)return;let _t=Kt(P,A),mt=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+j);let Tt=i.get(mt);if(mt.version!==Tt.__version||_t===!0){e.activeTexture(n.TEXTURE0+j);let Ct=we.getPrimaries(we.workingColorSpace),ut=A.colorSpace===Bi?null:we.getPrimaries(A.colorSpace),ft=A.colorSpace===Bi||Ct===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let It=A.isCompressedTexture||A.image[0].isCompressedTexture,zt=A.image[0]&&A.image[0].isDataTexture,B=[];for(let Ut=0;Ut<6;Ut++)!It&&!zt?B[Ut]=m(A.image[Ut],!0,s.maxCubemapSize):B[Ut]=zt?A.image[Ut].image:A.image[Ut],B[Ut]=jt(A,B[Ut]);let ct=B[0],vt=r.convert(A.format,A.colorSpace),Et=r.convert(A.type),Dt=M(A.internalFormat,vt,Et,A.normalized,A.colorSpace),Nt=A.isVideoTexture!==!0,ie=Tt.__version===void 0||_t===!0,bt=mt.dataReady,ue=b(A,ct);Rt(n.TEXTURE_CUBE_MAP,A);let Vt;if(A.isDepthTexture){if(Dt=_(A.format===xi,A.type),ie)if(Nt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Dt,ct.width,ct.height);else for(let Ut=0;Ut<6;Ut++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Dt,ct.width,ct.height,0,vt,Et,null)}else if(It){Nt&&ie&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ue,Dt,ct.width,ct.height);for(let Ut=0;Ut<6;Ut++){Vt=B[Ut].mipmaps;for(let pe=0;pe<Vt.length;pe++){let Pe=Vt[pe];A.format!==ei?vt!==null?Nt?bt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,pe,0,0,Pe.width,Pe.height,vt,Pe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,pe,Dt,Pe.width,Pe.height,0,Pe.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,pe,0,0,Pe.width,Pe.height,vt,Et,Pe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,pe,Dt,Pe.width,Pe.height,0,vt,Et,Pe.data)}}}else{if(Vt=A.mipmaps,Nt&&ie){Vt.length>0&&ue++;let Ut=te(B[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ue,Dt,Ut.width,Ut.height)}for(let Ut=0;Ut<6;Ut++)if(zt){Nt?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,B[Ut].width,B[Ut].height,vt,Et,B[Ut].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Dt,B[Ut].width,B[Ut].height,0,vt,Et,B[Ut].data);for(let pe=0;pe<Vt.length;pe++){let Sn=Vt[pe].image[Ut].image;Nt?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,pe+1,0,0,Sn.width,Sn.height,vt,Et,Sn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,pe+1,Dt,Sn.width,Sn.height,0,vt,Et,Sn.data)}}else{Nt?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,vt,Et,B[Ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Dt,vt,Et,B[Ut]);for(let pe=0;pe<Vt.length;pe++){let Pe=Vt[pe];Nt?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,pe+1,0,0,vt,Et,Pe.image[Ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,pe+1,Dt,vt,Et,Pe.image[Ut])}}}S(A)&&A.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),Tt.__version=mt.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function St(P,A,j,_t,mt,Tt){let Ct=r.convert(j.format,j.colorSpace),ut=r.convert(j.type),ft=M(j.internalFormat,Ct,ut,j.normalized,j.colorSpace),It=i.get(A),zt=i.get(j);if(zt.__renderTarget=A,!It.__hasExternalTextures){let B=Math.max(1,A.width>>Tt),ct=Math.max(1,A.height>>Tt);mt===n.TEXTURE_3D||mt===n.TEXTURE_2D_ARRAY?e.texImage3D(mt,Tt,ft,B,ct,A.depth,0,Ct,ut,null):e.texImage2D(mt,Tt,ft,B,ct,0,Ct,ut,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),At(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,mt,zt.__webglTexture,0,Ae(A)):(mt===n.TEXTURE_2D||mt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,_t,mt,zt.__webglTexture,Tt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Wt(P,A,j){if(n.bindRenderbuffer(n.RENDERBUFFER,P),A.depthBuffer){let _t=A.depthTexture,mt=_t&&_t.isDepthTexture?_t.type:null,Tt=_(A.stencilBuffer,mt),Ct=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;At(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae(A),Tt,A.width,A.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae(A),Tt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Tt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ct,n.RENDERBUFFER,P)}else{let _t=A.textures;for(let mt=0;mt<_t.length;mt++){let Tt=_t[mt],Ct=r.convert(Tt.format,Tt.colorSpace),ut=r.convert(Tt.type),ft=M(Tt.internalFormat,Ct,ut,Tt.normalized,Tt.colorSpace);At(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae(A),ft,A.width,A.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae(A),ft,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ft,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $t(P,A,j){let _t=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let mt=i.get(A.depthTexture);mt.__renderTarget=A;let Tt=_t?A.depthTexture.image[0]:A.depthTexture.image;(!mt.__webglTexture||Tt.width!==A.width||Tt.height!==A.height)&&(Tt.width=A.width,Tt.height=A.height,A.depthTexture.needsUpdate=!0),_t?W(A.depthTexture,0):X(A.depthTexture,0);let Ct=mt.__webglTexture,ut=Ae(A),ft=_t?n.TEXTURE_CUBE_MAP_POSITIVE_X+j:n.TEXTURE_2D,It=A.depthTexture.format===xi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===fi)At(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,It,ft,Ct,0,ut):n.framebufferTexture2D(n.FRAMEBUFFER,It,ft,Ct,0);else if(A.depthTexture.format===xi)At(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,It,ft,Ct,0,ut):n.framebufferTexture2D(n.FRAMEBUFFER,It,ft,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function he(P){let A=i.get(P),j=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let _t=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),_t){let mt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,_t.removeEventListener("dispose",mt)};_t.addEventListener("dispose",mt),A.__depthDisposeCallback=mt}A.__boundDepthTexture=_t}if(P.depthTexture&&!A.__autoAllocateDepthBuffer)if(j)for(let _t=0;_t<6;_t++)$t(A.__webglFramebuffer[_t],P,_t);else P.texture.mipmaps.length>0?$t(A.__webglFramebuffer[0],P,0):$t(A.__webglFramebuffer,P,0);else if(j){A.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[_t]),A.__webglDepthbuffer[_t]===void 0)A.__webglDepthbuffer[_t]=n.createRenderbuffer(),Wt(A.__webglDepthbuffer[_t],P,!1);else{let mt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=A.__webglDepthbuffer[_t];n.bindRenderbuffer(n.RENDERBUFFER,Tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,Tt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Wt(A.__webglDepthbuffer,P,!1);else{let mt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,Tt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(P,A,j){let _t=i.get(P);A!==void 0&&St(_t.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&he(P)}function Re(P){let A=P.texture,j=i.get(P),_t=i.get(A);P.addEventListener("dispose",U),T(P);let mt=P.textures,Tt=P.isWebGLCubeRenderTarget===!0,Ct=mt.length>1;if(Ct||(_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture()),_t.__version=A.version,a.memory.textures++),Tt){j.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(A.mipmaps.length>0){j.__webglFramebuffer[ut]=[];for(let ft=0;ft<A.mipmaps.length;ft++)j.__webglFramebuffer[ut][ft]=n.createFramebuffer()}else j.__webglFramebuffer[ut]=n.createFramebuffer()}else{if(A.mipmaps.length>0){j.__webglFramebuffer=[];for(let ut=0;ut<A.mipmaps.length;ut++)j.__webglFramebuffer[ut]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(Ct)for(let ut=0,ft=mt.length;ut<ft;ut++){let It=i.get(mt[ut]);It.__webglTexture===void 0&&(It.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&At(P)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ut=0;ut<mt.length;ut++){let ft=mt[ut];j.__webglColorRenderbuffer[ut]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[ut]);let It=r.convert(ft.format,ft.colorSpace),zt=r.convert(ft.type),B=M(ft.internalFormat,It,zt,ft.normalized,ft.colorSpace,P.isXRRenderTarget===!0),ct=Ae(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,B,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,j.__webglColorRenderbuffer[ut])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),Wt(j.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(n.TEXTURE_CUBE_MAP,_t.__webglTexture),Rt(n.TEXTURE_CUBE_MAP,A);for(let ut=0;ut<6;ut++)if(A.mipmaps.length>0)for(let ft=0;ft<A.mipmaps.length;ft++)St(j.__webglFramebuffer[ut][ft],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ft);else St(j.__webglFramebuffer[ut],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);S(A)?y(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(Ct){for(let ut=0,ft=mt.length;ut<ft;ut++){let It=mt[ut],zt=i.get(It),B=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(B=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(B,zt.__webglTexture),Rt(B,It),St(j.__webglFramebuffer,P,It,n.COLOR_ATTACHMENT0+ut,B,0),S(It)&&y(B)}e.unbindTexture()}else{let ut=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ut=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ut,_t.__webglTexture),Rt(ut,A),A.mipmaps.length>0)for(let ft=0;ft<A.mipmaps.length;ft++)St(j.__webglFramebuffer[ft],P,A,n.COLOR_ATTACHMENT0,ut,ft);else St(j.__webglFramebuffer,P,A,n.COLOR_ATTACHMENT0,ut,0);S(A)?y(ut):A.mipmaps.length>0&&n.texParameteri(ut,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&he(P)}function F(P){let A=P.textures;for(let j=0,_t=A.length;j<_t;j++){let mt=A[j];if(S(mt)&&mt.mipmapsAutoUpdate===!0){let Tt=w(P),Ct=i.get(mt).__webglTexture;e.bindTexture(Tt,Ct),y(Tt),e.unbindTexture()}}}let le=[];function Te(P){if(P.samples>0){if(At(P)===!1){let A=P.textures,j=P.width,_t=P.height,mt=n.COLOR_BUFFER_BIT,Tt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=i.get(P),ut=A.length>1;if(ut)for(let It=0;It<A.length;It++)e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let It=0;It<A.length;It++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(mt|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(mt|=n.STENCIL_BUFFER_BIT)),ut){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[It]);let zt=i.get(A[It]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,zt,0)}n.blitFramebuffer(0,0,j,_t,0,0,j,_t,mt,n.NEAREST),l===!0&&(le.length=0,le.push(n.COLOR_ATTACHMENT0+It),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&le.push(Tt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,le))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ut)for(let It=0;It<A.length;It++){e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[It]);let zt=i.get(A[It]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,zt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let A=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Ae(P){return Math.min(s.maxSamples,P.samples)}function At(P){let A=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function be(P){let A=a.render.frame;u.get(P)!==A&&(u.set(P,A),P.update())}function jt(P,A){let j=P.colorSpace,_t=P.format,mt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||j!==Ma&&j!==Bi&&(we.getTransfer(j)===Ce?(_t!==ei||mt!==En)&&ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",j)),A}function te(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=ee,this.resetTextureUnits=lt,this.getTextureUnits=wt,this.setTextureUnits=Ot,this.setTexture2D=X,this.setTexture2DArray=$,this.setTexture3D=Y,this.setTextureCube=W,this.rebindTextures=oe,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=St,this.useMultisampledRTT=At,this.dispose=V}function Ey(n,t){function e(i,s=Bi){let r,a=we.getTransfer(s);if(i===En)return n.UNSIGNED_BYTE;if(i===$l)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Zl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===fu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===pu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===uu)return n.BYTE;if(i===du)return n.SHORT;if(i===kr)return n.UNSIGNED_SHORT;if(i===Yl)return n.INT;if(i===Qn)return n.UNSIGNED_INT;if(i===Un)return n.FLOAT;if(i===ti)return n.HALF_FLOAT;if(i===mu)return n.ALPHA;if(i===gu)return n.RGB;if(i===ei)return n.RGBA;if(i===fi)return n.DEPTH_COMPONENT;if(i===xi)return n.DEPTH_STENCIL;if(i===Jl)return n.RED;if(i===Kl)return n.RED_INTEGER;if(i===rs)return n.RG;if(i===jl)return n.RG_INTEGER;if(i===Ql)return n.RGBA_INTEGER;if(i===Qa||i===to||i===eo||i===no)if(a===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===no)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===tc||i===ec||i===nc||i===ic)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sc||i===rc||i===ac||i===oc||i===lc||i===io||i===cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===sc||i===rc)return a===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ac)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===oc)return r.COMPRESSED_R11_EAC;if(i===lc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===io)return r.COMPRESSED_RG11_EAC;if(i===cc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===hc||i===uc||i===dc||i===fc||i===pc||i===mc||i===gc||i===xc||i===_c||i===vc||i===yc||i===Mc||i===bc||i===Sc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===hc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===uc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===dc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===mc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_c)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wc||i===Ec||i===Tc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===wc)return a===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ac||i===Rc||i===so||i===Cc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ac)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===so)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Us?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ay=`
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

}`,zu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Oa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new wn({vertexShader:Ty,fragmentShader:Ay,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Le(new mn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hu=class extends pi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null,v=typeof XRWebGLBinding<"u",x=new zu,p={},m=e.getContextAttributes(),S=null,y=null,w=[],M=[],_=new qt,b=null,T=null,C=new vn;C.viewport=new Ne;let I=new vn;I.viewport=new Ne;let U=[C,I],L=new Wl,k=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ht){let X=w[ht];return X===void 0&&(X=new Ir,w[ht]=X),X.getTargetRaySpace()},this.getControllerGrip=function(ht){let X=w[ht];return X===void 0&&(X=new Ir,w[ht]=X),X.getGripSpace()},this.getHand=function(ht){let X=w[ht];return X===void 0&&(X=new Ir,w[ht]=X),X.getHandSpace()};function it(ht){let X=M.indexOf(ht.inputSource);if(X===-1)return;let $=w[X];$!==void 0&&($.update(ht.inputSource,ht.frame,c||a),$.dispatchEvent({type:ht.type,data:ht.inputSource}))}function K(){s.removeEventListener("select",it),s.removeEventListener("selectstart",it),s.removeEventListener("selectend",it),s.removeEventListener("squeeze",it),s.removeEventListener("squeezestart",it),s.removeEventListener("squeezeend",it),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",dt);for(let ht=0;ht<w.length;ht++){let X=M[ht];X!==null&&(M[ht]=null,w[ht].disconnect(X))}k=null,V=null,x.reset();for(let ht in p)delete p[ht];if(t.setRenderTarget(S),f=null,h=null,d=null,s=null,y=null,ee.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),T!==null){let ht=T.camera;ht.fov=T.fov,ht.zoom=T.zoom,ht.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ht){r=ht,i.isPresenting===!0&&ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ht){o=ht,i.isPresenting===!0&&ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ht){c=ht},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ht){if(s=ht,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",it),s.addEventListener("selectstart",it),s.addEventListener("selectend",it),s.addEventListener("squeeze",it),s.addEventListener("squeezestart",it),s.addEventListener("squeezeend",it),s.addEventListener("end",K),s.addEventListener("inputsourceschange",dt),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,Y=null,W=null;m.depth&&(W=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$=m.stencil?xi:fi,Y=m.stencil?Us:Qn);let nt={colorFormat:e.RGBA8,depthFormat:W,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(nt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),y=new Ln(h.textureWidth,h.textureHeight,{format:ei,type:En,depthTexture:new Ui(h.textureWidth,h.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let $={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,$),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ln(f.framebufferWidth,f.framebufferHeight,{format:ei,type:En,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ee.setContext(s),ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function dt(ht){for(let X=0;X<ht.removed.length;X++){let $=ht.removed[X],Y=M.indexOf($);Y>=0&&(M[Y]=null,w[Y].disconnect($))}for(let X=0;X<ht.added.length;X++){let $=ht.added[X],Y=M.indexOf($);if(Y===-1){for(let nt=0;nt<w.length;nt++)if(nt>=M.length){M.push($),Y=nt;break}else if(M[nt]===null){M[nt]=$,Y=nt;break}if(Y===-1)break}let W=w[Y];W&&W.connect($)}}function st(ht,X){X===null?ht.matrixWorld.copy(ht.matrix):ht.matrixWorld.multiplyMatrices(X.matrixWorld,ht.matrix),ht.matrixWorldInverse.copy(ht.matrixWorld).invert()}this.updateCamera=function(ht){if(s===null)return;let X=ht.near,$=ht.far;x.texture!==null&&(x.depthNear>0&&(X=x.depthNear),x.depthFar>0&&($=x.depthFar)),L.near=I.near=C.near=X,L.far=I.far=C.far=$,(k!==L.near||V!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),k=L.near,V=L.far),L.layers.mask=ht.layers.mask|6,C.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let Y=ht.parent,W=L.cameras;st(L,Y);for(let nt=0;nt<W.length;nt++)st(W[nt],Y);L.projectionMatrix.copy(C.projectionMatrix),L.projectionMatrixInverse.copy(C.projectionMatrixInverse),T===null&&ht.isPerspectiveCamera&&(T={camera:ht,fov:ht.fov,zoom:ht.zoom}),lt(ht,L,Y)};function lt(ht,X,$){$===null?ht.matrix.copy(X.matrixWorld):(ht.matrix.copy($.matrixWorld),ht.matrix.invert(),ht.matrix.multiply(X.matrixWorld)),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.updateMatrixWorld(!0),ht.projectionMatrix.copy(X.projectionMatrix),ht.projectionMatrixInverse.copy(X.projectionMatrixInverse),ht.isPerspectiveCamera&&(ht.fov=Sl*2*Math.atan(1/ht.projectionMatrix.elements[5]),ht.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(ht){l=ht,h!==null&&(h.fixedFoveation=ht),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ht)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(L)},this.getCameraTexture=function(ht){return p[ht]};let wt=null;function Ot(ht,X){if(u=X.getViewerPose(c||a),g=X,u!==null){let $=u.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Y=!1;$.length!==L.cameras.length&&(L.cameras.length=0,Y=!0);for(let yt=0;yt<$.length;yt++){let Rt=$[yt],Kt=null;if(f!==null)Kt=f.getViewport(Rt);else{let H=d.getViewSubImage(h,Rt);Kt=H.viewport,yt===0&&(t.setRenderTargetTextures(y,H.colorTexture,H.depthStencilTexture),t.setRenderTarget(y))}let N=U[yt];N===void 0&&(N=new vn,N.layers.enable(yt),N.viewport=new Ne,U[yt]=N),N.matrix.fromArray(Rt.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(Rt.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),yt===0&&(L.matrix.copy(N.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Y===!0&&L.cameras.push(N)}let W=s.enabledFeatures;if(W&&W.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let yt=d.getDepthInformation($[0]);yt&&yt.isValid&&yt.texture&&x.init(yt,s.renderState)}if(W&&W.includes("camera-access")&&v){t.state.unbindTexture(),d=i.getBinding();for(let yt=0;yt<$.length;yt++){let Rt=$[yt].camera;if(Rt){let Kt=p[Rt];Kt||(Kt=new Oa,p[Rt]=Kt);let N=d.getCameraImage(Rt);Kt.sourceTexture=N}}}}for(let $=0;$<w.length;$++){let Y=M[$],W=w[$];Y!==null&&W!==void 0&&W.update(Y,X,c||a)}wt&&wt(ht,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),g=null}let ee=new Tp;ee.setAnimationLoop(Ot),this.setAnimationLoop=function(ht){wt=ht},this.dispose=function(){}}},Ry=new me,Fp=new ce;Fp.set(-1,0,0,0,1,0,0,0,1);function Cy(n,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function i(x,p){p.color.getRGB(x.fogColor.value,bu(n)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,m,S,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(x,p):p.isMeshLambertMaterial?(r(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(x,p),d(x,p)):p.isMeshPhongMaterial?(r(x,p),u(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(x,p),h(x,p),p.isMeshPhysicalMaterial&&f(x,p,y)):p.isMeshMatcapMaterial?(r(x,p),g(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),v(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?l(x,p,m,S):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===ln&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===ln&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let m=t.get(p),S=m.envMap,y=m.envMapRotation;S&&(x.envMap.value=S,x.envMapRotation.value.setFromMatrix4(Ry.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Fp),x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,m,S){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*m,x.scale.value=S*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function u(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function d(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function h(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function f(x,p,m){x.ior.value=p.ior,p.diffuseRoughness>0&&(x.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.retroreflectivity>0&&(x.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=m.texture,x.transmissionSamplerSize.value.set(m.width,m.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,p){p.matcap&&(x.matcap.value=p.matcap)}function v(x,p){let m=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(m.matrixWorld),x.nearDistance.value=m.shadow.camera.near,x.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Iy(n,t,e,i){let s={},r={};function a(m,S){let y=S.program;i.uniformBlockBinding(m,y,s[m.id])}function o(m,S){let y=s[m.id];y===void 0&&(g(m),y=l(m),s[m.id]=y,m.addEventListener("dispose",x));let w=S.program;i.updateUBOMapping(m,w);let M=t.render.frame;r[m.id]!==M&&(c(m),r[m.id]=M)}function l(m){let S=n.createBuffer(),y=m.__size,w=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,y,w),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(m){let S=s[m.id],y=m.uniforms,w=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let M=0,_=y.length;M<_;M++){let b=y[M];if(Array.isArray(b))for(let T=0,C=b.length;T<C;T++)u(b[T],M,T,w);else u(b,M,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(m,S,y,w){if(h(m,S,y,w)===!0){let M=m.__offset,_=m.value;if(Array.isArray(_)){let b=0;for(let T=0;T<_.length;T++){let C=_[T],I=v(C,!0);d(C,m.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,m.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,m.__data)}}function d(m,S,y){typeof m=="number"||typeof m=="boolean"?S[y]=m:m.isMatrix3?(S[y]=m.elements[0],S[y+1]=m.elements[1],S[y+2]=m.elements[2],S[y+3]=0,S[y+4]=m.elements[3],S[y+5]=m.elements[4],S[y+6]=m.elements[5],S[y+7]=0,S[y+8]=m.elements[6],S[y+9]=m.elements[7],S[y+10]=m.elements[8],S[y+11]=0):ArrayBuffer.isView(m)?S.set(m.subarray(0,S.length-y),y):m.toArray(S,y)}function h(m,S,y,w){let M=m.value,_=S+"_"+y;if(Array.isArray(M)){w[_]===void 0&&(w[_]=[]);let b=w[_],T=!1;for(let C=0;C<M.length;C++)f(M[C],b,C)===!0&&(T=!0);return T}return f(M,w,_)}function f(m,S,y){if(S[y]===void 0)return typeof m=="number"||typeof m=="boolean"?S[y]=m:ArrayBuffer.isView(m)?S[y]=m.slice():S[y]=m.clone(),!0;{let w=S[y];if(typeof m=="number"||typeof m=="boolean"){if(w!==m)return S[y]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(w.equals(m)===!1)return w.copy(m),!0}}return!1}function g(m){let S=m.uniforms,y=0,w=16;for(let _=0,b=S.length;_<b;_++){let T=Array.isArray(S[_])?S[_]:[S[_]];for(let C=0,I=T.length;C<I;C++){let U=T[C],L=Array.isArray(U.value)?U.value:[U.value],k=Array.isArray(S[_])||Array.isArray(U.value),V=y;for(let K=0,dt=L.length;K<dt;K++){let st=L[K],lt=v(st,k),wt=y%w,Ot=wt%lt.boundary,ee=wt+Ot;y+=Ot,ee!==0&&w-ee<lt.storage&&(y+=w-ee),K===0&&(V=y),y+=lt.storage}let it=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new it((y-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}let M=y%w;return M>0&&(y+=w-M),m.__size=y,m.__cache={},this}function v(m,S){let y={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(y.boundary=4,y.storage=4):m.isVector2?(y.boundary=8,y.storage=8):m.isVector3||m.isColor?(y.boundary=16,y.storage=12):m.isVector4?(y.boundary=16,y.storage=16):m.isMatrix3?(y.boundary=16,y.storage=48):m.isMatrix4?(y.boundary=16,y.storage=64):m.isTexture?ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(y.boundary=16,y.storage=m.byteLength):ae("WebGLRenderer: Unsupported uniform value type.",m),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function x(m){let S=m.target;S.removeEventListener("dispose",x),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let m in s)n.deleteBuffer(s[m]);s={},r={}}return{bind:a,update:o,dispose:p}}var Py=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;function Ly(){return _i===null&&(_i=new Da(Py,16,16,rs,ti),_i.name="DFG_LUT",_i.minFilter=yn,_i.magFilter=yn,_i.wrapS=hi,_i.wrapT=hi,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}var Fc=class{constructor(t={}){let{canvas:e=$f(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=En}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let v=f,x=new Set([Ql,jl,Kl]),p=new Set([En,Qn,kr,Us,$l,Zl]),m=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,_=[],b=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1,U=null,L=null,k=null,V=null;this._outputColorSpace=nn;let it=0,K=0,dt=null,st=-1,lt=null,wt=new Ne,Ot=new Ne,ee=null,ht=new Zt(0),X=0,$=e.width,Y=e.height,W=1,nt=null,xt=null,yt=new Ne(0,0,$,Y),Rt=new Ne(0,0,$,Y),Kt=!1,N=new Qi,H=new Rl,rt=!1,gt=!1,St=new me,Wt=new G,$t=new Ne,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function Re(){return dt===null?W:1}let F=i;function le(R,z){return e.getContext(R,z)}let Te,Ae,At,be,jt,te,P,A,j,_t,mt,Tt,Ct,ut,ft,It,zt,B,ct,vt,Et,Dt,Nt;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ue,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),F===null){let z="webgl2";if(F=le(z,R),F===null)throw le(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(R){throw e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),re("WebGLRenderer: "+R.message),R}function ie(){Te=new V_(F),Te.init(),Et=new Ey(F,Te),Ae=new L_(F,Te,t,Et),At=new Sy(F,Te),Ae.reversedDepthBuffer&&h&&At.buffers.depth.setReversed(!0),L=F.createFramebuffer(),k=F.createFramebuffer(),V=F.createFramebuffer(),be=new q_(F),jt=new cy,te=new wy(F,Te,At,jt,Ae,Et,be),P=new G_(C),A=new X0(F),Dt=new I_(F,A),j=new W_(F,A,be,Dt),_t=new $_(F,j,A,Dt,be),B=new Y_(F,Ae,te),ft=new D_(jt),mt=new ly(C,P,Te,Ae,Dt,ft),Tt=new Cy(C,jt),Ct=new uy,ut=new xy(Te),zt=new C_(C,P,At,_t,g,l),It=new by(C,_t,Ae),Nt=new Iy(F,be,Ae,At),ct=new P_(F,Te,be),vt=new X_(F,Te,be),be.programs=mt.programs,C.capabilities=Ae,C.extensions=Te,C.properties=jt,C.renderLists=Ct,C.shadowMap=It,C.state=At,C.info=be}v!==En&&(T=new J_(v,e.width,e.height,o,s,r));let bt=new Hu(C,F);this.xr=bt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let R=Te.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Te.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(R){R===void 0||R===W||(W=R,this.setSize($,Y,!1))},this.getSize=function(R){return R.set($,Y)},this.setSize=function(R,z,at=!0){if(bt.isPresenting){ae("WebGLRenderer: Can't change size while VR device is presenting.");return}$=R,Y=z,e.width=Math.floor(R*W),e.height=Math.floor(z*W),at===!0&&(e.style.width=R+"px",e.style.height=z+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set($*W,Y*W).floor()},this.setDrawingBufferSize=function(R,z,at){$=R,Y=z,W=at,e.width=Math.floor(R*at),e.height=Math.floor(z*at),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,R,z)},this.setEffects=function(R){if(v===En){re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let z=0;z<R.length;z++)if(R[z].isOutputPass===!0){ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(wt)},this.getViewport=function(R){return R.copy(yt)},this.setViewport=function(R,z,at,Q){R.isVector4?yt.set(R.x,R.y,R.z,R.w):yt.set(R,z,at,Q),At.viewport(wt.copy(yt).multiplyScalar(Re()).round())},this.getScissor=function(R){return R.copy(Rt)},this.setScissor=function(R,z,at,Q){R.isVector4?Rt.set(R.x,R.y,R.z,R.w):Rt.set(R,z,at,Q),At.scissor(Ot.copy(Rt).multiplyScalar(Re()).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(R){At.setScissorTest(Kt=R)},this.setOpaqueSort=function(R){nt=R},this.setTransparentSort=function(R){xt=R},this.getClearColor=function(R){return R.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(R=!0,z=!0,at=!0){let Q=0;if(R){let et=!1;if(dt!==null){let Lt=dt.texture.format;et=x.has(Lt)}if(et){let Lt=dt.texture.type,Gt=p.has(Lt),Pt=zt.getClearColor(),Bt=zt.getClearAlpha(),Yt=Pt.r,ne=Pt.g,ye=Pt.b;Gt?(m[0]=Yt,m[1]=ne,m[2]=ye,m[3]=Bt,F.clearBufferuiv(F.COLOR,0,m)):(S[0]=Yt,S[1]=ne,S[2]=ye,S[3]=Bt,F.clearBufferiv(F.COLOR,0,S))}else Q|=F.COLOR_BUFFER_BIT}z&&(Q|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),at&&(Q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&F.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),U=R},this.dispose=function(){e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),T!==null&&T.dispose(),zt.dispose(),Ct.dispose(),ut.dispose(),te.dispose(),jt.dispose(),P.dispose(),_t.dispose(),j.dispose(),Dt.dispose(),Nt.dispose(),mt.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",Qs),bt.removeEventListener("sessionend",tr),ri.stop()};function ue(R){R.preventDefault(),wa("WebGLRenderer: Context Lost."),I=!0}function Vt(){wa("WebGLRenderer: Context Restored."),I=!1;let R=be.autoReset,z=It.enabled,at=It.autoUpdate,Q=It.needsUpdate,et=It.type;ie(),be.autoReset=R,It.enabled=z,It.autoUpdate=at,It.needsUpdate=Q,It.type=et}function Ut(R){re("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function pe(R){let z=R.target;z.removeEventListener("dispose",pe),Pe(z)}function Pe(R){Sn(R),jt.remove(R)}function Sn(R){let z=jt.get(R).programs;z!==void 0&&(z.forEach(function(at){mt.releaseProgram(at)}),(R.isShaderMaterial||R.isNodeMaterial)&&mt.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,at,Q,et,Lt){z===null&&(z=he);let Gt=et.isMesh&&et.matrixWorld.determinantAffine()<0,Pt=ca(R,z,at,Q,et);At.setMaterial(Q,Gt);let Bt=at.index,Yt=1;if(Q.wireframe===!0){if(Bt=j.getWireframeAttribute(at),Bt===void 0)return;Yt=2}let ne=at.drawRange,ye=at.attributes.position,E=ne.start*Yt,O=(ne.start+ne.count)*Yt;Lt!==null&&(E=Math.max(E,Lt.start*Yt),O=Math.min(O,(Lt.start+Lt.count)*Yt)),Bt!==null?(E=Math.max(E,0),O=Math.min(O,Bt.count)):ye!=null&&(E=Math.max(E,0),O=Math.min(O,ye.count));let q=O-E;if(q<0||q===1/0)return;Dt.setup(et,Q,Pt,at,Bt);let Z,J=ct;if(Bt!==null&&(Z=A.get(Bt),J=vt,J.setIndex(Z)),et.isMesh)Q.wireframe===!0?(At.setLineWidth(Q.wireframeLinewidth*Re()),J.setMode(F.LINES)):J.setMode(F.TRIANGLES);else if(et.isLine){let ot=Q.linewidth;ot===void 0&&(ot=1),At.setLineWidth(ot*Re()),et.isLineSegments?J.setMode(F.LINES):et.isLineLoop?J.setMode(F.LINE_LOOP):J.setMode(F.LINE_STRIP)}else et.isPoints?J.setMode(F.POINTS):et.isSprite&&J.setMode(F.TRIANGLES);if(et.isBatchedMesh)if(Te.get("WEBGL_multi_draw"))J.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let ot=et._multiDrawStarts,tt=et._multiDrawCounts,Mt=et._multiDrawCount,pt=Bt?A.get(Bt).bytesPerElement:1,Xt=jt.get(Q).currentProgram.getUniforms();for(let se=0;se<Mt;se++)Xt.setValue(F,"_gl_DrawID",se),J.render(ot[se]/pt,tt[se])}else if(et.isInstancedMesh)J.renderInstances(E,q,et.count);else if(at.isInstancedBufferGeometry){let ot=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,tt=Math.min(at.instanceCount,ot);J.renderInstances(E,q,tt)}else J.render(E,q)};function No(R,z,at,Q){U!==null&&R.isNodeMaterial&&U.setObject(Q,R),rt===!0&&ft.setState(R,at,!1),R.transparent===!0&&R.side===cn&&R.forceSinglePass===!1?(R.side=ln,R.needsUpdate=!0,kn(R,z,Q),R.side=is,R.needsUpdate=!0,kn(R,z,Q),R.side=cn):kn(R,z,Q)}this.compile=function(R,z,at=null){at===null&&(at=R),U!==null&&U.renderStart(R,z,at),M=ut.get(at),M.init(z),b.push(M),at.traverseVisible(function(et){et.isLight&&et.layers.test(z.layers)&&(M.pushLight(et),et.castShadow&&M.pushShadow(et))}),R!==at&&R.traverseVisible(function(et){et.isLight&&et.layers.test(z.layers)&&(M.pushLight(et),et.castShadow&&M.pushShadow(et))}),M.setupLights(),U!==null&&U.updateLights(M.state.lightsArray),gt=this.localClippingEnabled,rt=ft.init(this.clippingPlanes,gt),rt===!0&&ft.setGlobalState(this.clippingPlanes,z),U!==null&&It.render(M.state.shadowsArray,at,z);let Q=new Set;return R.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let Lt=et.material;if(Lt)if(Array.isArray(Lt))for(let Gt=0;Gt<Lt.length;Gt++){let Pt=Lt[Gt];No(Pt,at,z,et),Q.add(Pt)}else No(Lt,at,z,et),Q.add(Lt)}),M=b.pop(),U!==null&&U.renderEnd(),Q},this.compileAsync=function(R,z,at=null){let Q=this.compile(R,z,at);return new Promise(et=>{function Lt(){if(Q.forEach(function(Gt){let Bt=jt.get(Gt).currentProgram;(Bt===void 0||Bt.isReady())&&Q.delete(Gt)}),Q.size===0){et(R);return}setTimeout(Lt,10)}Te.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let Cn=null;function xh(R){Cn&&Cn(R)}function Qs(){ri.stop()}function tr(){ri.start()}let ri=new Tp;ri.setAnimationLoop(xh),typeof self<"u"&&ri.setContext(self),this.setAnimationLoop=function(R){Cn=R,bt.setAnimationLoop(R),R===null?ri.stop():ri.start()},bt.addEventListener("sessionstart",Qs),bt.addEventListener("sessionend",tr),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(R,z);let at=bt.enabled===!0&&bt.isPresenting===!0,Q=T!==null&&(dt===null||at)&&T.begin(C,dt);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(z),z=bt.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,z,dt),M=ut.get(R,b.length),M.init(z),M.state.textureUnits=te.getTextureUnits(),b.push(M),St.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?H.setFromArrayCamera(z):N.setFromProjectionMatrix(St,Gn,z.reversedDepth),gt=this.localClippingEnabled,rt=ft.init(this.clippingPlanes,gt),w=Ct.get(R,_.length),w.init(),_.push(w),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let Gt=C.xr.getDepthSensingMesh();Gt!==null&&er(Gt,z,-1/0,C.sortObjects)}er(R,z,0,C.sortObjects),w.finish(),U!==null&&U.updateLights(M.state.lightsArray),C.sortObjects===!0&&w.sort(nt,xt),oe=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,oe&&zt.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),rt===!0&&ft.beginShadows();let et=M.state.shadowsArray;if(It.render(et,R,z),rt===!0&&ft.endShadows(),(Q&&T.hasRenderPass())===!1){let Gt=w.opaque,Pt=w.transmissive;if(M.setupLights(),z.isArrayCamera){let Bt=z.cameras;if(Pt.length>0)for(let Yt=0,ne=Bt.length;Yt<ne;Yt++){let ye=Bt[Yt];_s(Gt,Pt,R,ye)}oe&&zt.render(R);for(let Yt=0,ne=Bt.length;Yt<ne;Yt++){let ye=Bt[Yt];wi(w,R,ye,ye.viewport)}}else Pt.length>0&&_s(Gt,Pt,R,z),oe&&zt.render(R),wi(w,R,z)}dt!==null&&K===0&&(te.updateMultisampleRenderTarget(dt),te.updateRenderTargetMipmap(dt)),Q&&T.end(C),R.isScene===!0&&R.onAfterRender(C,R,z),Dt.resetDefaultState(),st=-1,lt=null,b.pop(),b.length>0?(M=b[b.length-1],te.setTextureUnits(M.state.textureUnits),rt===!0&&ft.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,U!==null&&U.renderEnd()};function er(R,z,at,Q){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)at=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)M.pushLight(R),R.castShadow&&M.pushShadow(R);else if(R.isSprite){let Gt=z.isArrayCamera?H:N;if(!R.frustumCulled||R.intersectsFrustum(Gt)){Q&&$t.setFromMatrixPosition(R.matrixWorld).applyMatrix4(St);let Pt=_t.update(R),Bt=R.material;Bt.visible&&w.push(R,Pt,Bt,at,$t.z,null,z)}}else if(R.isMesh||R.isLine||R.isPoints){let Gt=z.isArrayCamera?H:N;if(!R.frustumCulled||R.intersectsFrustum(Gt)){let Pt=_t.update(R),Bt=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),$t.copy(R.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),$t.copy(Pt.boundingSphere.center)),$t.applyMatrix4(R.matrixWorld).applyMatrix4(St)),Array.isArray(Bt)){let Yt=Pt.groups;for(let ne=0,ye=Yt.length;ne<ye;ne++){let E=Yt[ne],O=Bt[E.materialIndex];O&&O.visible&&w.push(R,Pt,O,at,$t.z,E,z)}}else Bt.visible&&w.push(R,Pt,Bt,at,$t.z,null,z)}}}let Lt=R.children;for(let Gt=0,Pt=Lt.length;Gt<Pt;Gt++)er(Lt[Gt],z,at,Q)}function wi(R,z,at,Q){let{opaque:et,transmissive:Lt,transparent:Gt}=R;M.setupLightsView(at),rt===!0&&ft.setGlobalState(C.clippingPlanes,at),Q&&At.viewport(wt.copy(Q)),et.length>0&&Bn(et,z,at),Lt.length>0&&Bn(Lt,z,at),Gt.length>0&&Bn(Gt,z,at),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function _s(R,z,at,Q){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Q.id]===void 0){let E=Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Q.id]=new Ln(1,1,{generateMipmaps:!0,type:E?ti:En,minFilter:Ns,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let Lt=M.state.transmissionRenderTarget[Q.id],Gt=Q.viewport||wt;Lt.setSize(Gt.z*C.transmissionResolutionScale,Gt.w*C.transmissionResolutionScale);let Pt=C.getRenderTarget(),Bt=C.getActiveCubeFace(),Yt=C.getActiveMipmapLevel();C.setRenderTarget(Lt),C.getClearColor(ht),X=C.getClearAlpha(),X<1&&C.setClearColor(16777215,.5),C.clear(),oe&&zt.render(at);let ne=C.toneMapping;C.toneMapping=gi;let ye=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),M.setupLightsView(Q),rt===!0&&ft.setGlobalState(C.clippingPlanes,Q),Bn(R,at,Q),te.updateMultisampleRenderTarget(Lt),te.updateRenderTargetMipmap(Lt),Te.has("WEBGL_multisampled_render_to_texture")===!1){let E=!1;for(let O=0,q=z.length;O<q;O++){let Z=z[O],{object:J,geometry:ot,material:tt,group:Mt}=Z;if(tt.side===cn&&J.layers.test(Q.layers)){let pt=tt.side;tt.side=ln,tt.needsUpdate=!0,ai(J,at,Q,ot,tt,Mt),tt.side=pt,tt.needsUpdate=!0,E=!0}}E===!0&&(te.updateMultisampleRenderTarget(Lt),te.updateRenderTargetMipmap(Lt))}C.setRenderTarget(Pt,Bt,Yt),C.setClearColor(ht,X),ye!==void 0&&(Q.viewport=ye),C.toneMapping=ne}function Bn(R,z,at){let Q=z.isScene===!0?z.overrideMaterial:null;for(let et=0,Lt=R.length;et<Lt;et++){let Gt=R[et],{object:Pt,geometry:Bt,group:Yt}=Gt,ne=Gt.material;ne.allowOverride===!0&&Q!==null&&(ne=Q),Pt.layers.test(at.layers)&&ai(Pt,z,at,Bt,ne,Yt)}}function ai(R,z,at,Q,et,Lt){U!==null&&et.isNodeMaterial&&U.setObject(R,et),R.onBeforeRender(C,z,at,Q,et,Lt),R.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),et.onBeforeRender(C,z,at,Q,R,Lt),et.transparent===!0&&et.side===cn&&et.forceSinglePass===!1?(et.side=ln,et.needsUpdate=!0,C.renderBufferDirect(at,z,Q,et,R,Lt),et.side=is,et.needsUpdate=!0,C.renderBufferDirect(at,z,Q,et,R,Lt),et.side=cn):C.renderBufferDirect(at,z,Q,et,R,Lt),R.onAfterRender(C,z,at,Q,et,Lt)}function Yi(R){let z=0;for(let at of R)at.texture!==null&&z++;return z}function kn(R,z,at){z.isScene!==!0&&(z=he);let Q=jt.get(R),et=M.state.lights,Lt=M.state.shadowsArray,Gt=et.state.version,Pt=mt.getParameters(R,et.state,Lt,z,at,M.state.lightProbeGridArray),Bt=mt.getProgramCacheKey(Pt),Yt=Q.programs;Q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?z.environment:null,Q.fog=z.fog;let ne=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Q.envMap=P.get(R.envMap||Q.environment,ne),Q.envMapRotation=Q.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,Yt===void 0&&(R.addEventListener("dispose",pe),Yt=new Map,Q.programs=Yt,Q.programVariants=new Map);let ye=Yt.get(Bt);if(ye!==void 0){if(Q.currentProgram===ye&&Q.lightsStateVersion===Gt)return $i(R,Pt),ye}else Pt.uniforms=mt.getUniforms(R),U!==null&&R.isNodeMaterial&&U.build(R,at,Pt),R.onBeforeCompile(Pt,C),ye=mt.acquireProgram(Pt,Bt),Yt.set(Bt,ye),Q.uniforms=Pt.uniforms;let E=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(E.clippingPlanes=ft.uniform),$i(R,Pt),Q.needsLights=ir(R),Q.lightsStateVersion=Gt,Q.needsLights&&(E.ambientLightColor.value=et.state.ambient,E.sunLights.value=et.state.sun,E.sunLightShadows.value=et.state.sunShadow,E.directionalLights.value=et.state.directional,E.directionalLightShadows.value=et.state.directionalShadow,E.spotLights.value=et.state.spot,E.spotLightShadows.value=et.state.spotShadow,E.rectAreaLights.value=et.state.rectArea,E.ltc_1.value=et.state.rectAreaLTC1,E.ltc_2.value=et.state.rectAreaLTC2,E.pointLights.value=et.state.point,E.pointLightShadows.value=et.state.pointShadow,E.hemisphereLights.value=et.state.hemi,E.sunShadowMatrix.value=et.state.sunShadowMatrix,E.sunShadowCascade.value=et.state.sunShadowCascade,E.directionalShadowMatrix.value=et.state.directionalShadowMatrix,E.spotLightMatrix.value=et.state.spotLightMatrix,E.spotLightMap.value=et.state.spotLightMap,E.pointShadowMatrix.value=et.state.pointShadowMatrix),Q.numLightProbeGrids=Yi(M.state.lightProbeGridArray),Q.currentProgram=ye,Q.uniformsList=null,ye}function Ei(R,z,at,Q,et){let Lt=jt.get(R),Gt=Lt.currentProgram.id+","+Q+","+et,Pt=Lt.programVariants.get(Gt);return Pt===void 0?(Pt=kn(R,z,at),Lt.programVariants.set(Gt,Pt)):(Lt.currentProgram=Pt,Lt.uniformsList=null,Lt.outputColorSpace=Q,Lt.toneMapping=et),Pt}function vs(R){if(R.uniformsList===null){let z=R.currentProgram.getUniforms();R.uniformsList=Hr.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function $i(R,z){let at=jt.get(R);at.outputColorSpace=z.outputColorSpace,at.batching=z.batching,at.batchingColor=z.batchingColor,at.instancing=z.instancing,at.instancingColor=z.instancingColor,at.instancingMorph=z.instancingMorph,at.skinning=z.skinning,at.morphTargets=z.morphTargets,at.morphNormals=z.morphNormals,at.morphColors=z.morphColors,at.morphTargetsCount=z.morphTargetsCount,at.numClippingPlanes=z.numClippingPlanes,at.numIntersection=z.numClipIntersection,at.vertexAlphas=z.vertexAlphas,at.vertexTangents=z.vertexTangents,at.toneMapping=z.toneMapping}function ca(R,z,at,Q,et){z.isScene!==!0&&(z=he),te.resetTextureUnits();let Lt=z.fog,Gt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?z.environment:null,Pt=dt===null?C.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:we.workingColorSpace,Bt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Yt=P.get(Q.envMap||Gt,Bt),ne=Q.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,ye=!!at.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),E=!!at.morphAttributes.position,O=!!at.morphAttributes.normal,q=!!at.morphAttributes.color,Z=gi;Q.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Z=C.toneMapping);let J=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,ot=J!==void 0?J.length:0,tt=jt.get(Q),Mt=M.state.lights;if(rt===!0&&(gt===!0||R!==lt)){let Ie=R===lt&&Q.id===st;ft.setState(Q,R,Ie)}let pt=!1,Xt=!1;Q.version===tt.__version?tt.needsLights&&tt.lightsStateVersion!==Mt.state.version||et.isBatchedMesh&&tt.batching===!1||!et.isBatchedMesh&&tt.batching===!0||et.isBatchedMesh&&tt.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&tt.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&tt.instancing===!1||!et.isInstancedMesh&&tt.instancing===!0||et.isSkinnedMesh&&tt.skinning===!1||!et.isSkinnedMesh&&tt.skinning===!0||et.isInstancedMesh&&tt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&tt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&tt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&tt.instancingMorph===!1&&et.morphTexture!==null||tt.envMap!==Yt||Q.fog===!0&&tt.fog!==Lt||tt.numClippingPlanes!==void 0&&(tt.numClippingPlanes!==ft.numPlanes||tt.numIntersection!==ft.numIntersection)||tt.vertexAlphas!==ne||tt.vertexTangents!==ye||tt.morphTargets!==E||tt.morphNormals!==O||tt.morphColors!==q||tt.morphTargetsCount!==ot||tt.numLightProbeGrids!==Yi(M.state.lightProbeGridArray)?pt=!0:(tt.outputColorSpace!==Pt||tt.toneMapping!==Z)&&(Xt=!0):(pt=!0,tt.__version=Q.version);let se=tt.currentProgram;(pt===!0||Xt===!0)&&(se=Xt===!0?Ei(Q,z,et,Pt,Z):kn(Q,z,et),U&&Q.isNodeMaterial&&U.onUpdateProgram(Q,se,tt));let De=!1,Fe=!1,zn=!1,Me=se.getUniforms(),qe=tt.uniforms;if(At.useProgram(se.program)&&(De=!0,Fe=!0,zn=!0),Q.id!==st&&(st=Q.id,Fe=!0),De||lt!==R){At.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Me.setValue(F,"projectionMatrix",R.projectionMatrix),Me.setValue(F,"viewMatrix",R.matrixWorldInverse);let He=Me.map.cameraPosition;He!==void 0&&He.setValue(F,Wt.setFromMatrixPosition(R.matrixWorld)),Ae.logarithmicDepthBuffer&&Me.setValue(F,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Me.setValue(F,"isOrthographic",R.isOrthographicCamera===!0),lt!==R&&(lt=R,Fe=!0,zn=!0)}if(tt.needsLights&&(Mt.state.sunShadowMap.length>0&&Me.setValue(F,"sunShadowMap",Mt.state.sunShadowMap,te),Mt.state.directionalShadowMap.length>0&&Me.setValue(F,"directionalShadowMap",Mt.state.directionalShadowMap,te),Mt.state.spotShadowMap.length>0&&Me.setValue(F,"spotShadowMap",Mt.state.spotShadowMap,te),Mt.state.pointShadowMap.length>0&&Me.setValue(F,"pointShadowMap",Mt.state.pointShadowMap,te)),et.isSkinnedMesh){Me.setOptional(F,et,"bindMatrix"),Me.setOptional(F,et,"bindMatrixInverse");let Ie=et.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),Me.setValue(F,"boneTexture",Ie.boneTexture,te))}et.isBatchedMesh&&(Me.setOptional(F,et,"batchingTexture"),Me.setValue(F,"batchingTexture",et._matricesTexture,te),Me.setOptional(F,et,"batchingIdTexture"),Me.setValue(F,"batchingIdTexture",et._indirectTexture,te),Me.setOptional(F,et,"batchingColorTexture"),et._colorsTexture!==null&&Me.setValue(F,"batchingColorTexture",et._colorsTexture,te));let an=at.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&B.update(et,at,se),(Fe||tt.receiveShadow!==et.receiveShadow)&&(tt.receiveShadow=et.receiveShadow,Me.setValue(F,"receiveShadow",et.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&z.environment!==null&&(qe.envMapIntensity.value=z.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=Ly()),Fe){if(Me.setValue(F,"toneMappingExposure",C.toneMappingExposure),tt.needsLights&&nr(qe,zn),Lt&&Q.fog===!0&&Tt.refreshFogUniforms(qe,Lt),Tt.refreshMaterialUniforms(qe,Q,W,Y,M.state.transmissionRenderTarget[R.id]),tt.needsLights&&tt.numLightProbeGrids>0){let Ie=y,He=0;for(let Oe of M.state.lightProbeGridArray)Oe.texture!==null&&(Ie.textures[He]=Oe.texture,Ie.min[He]=Oe.boundingBox.min,Ie.max[He]=Oe.boundingBox.max,Ie.resolution[He]=Oe.resolution,Ie.intensity[He]=Oe.intensity,He++);for(let Oe in Ie)Ie[Oe].length=He;qe.probesSH.value=Ie.textures,qe.probesMin.value=Ie.min,qe.probesMax.value=Ie.max,qe.probesResolution.value=Ie.resolution,qe.probesIntensity.value=Ie.intensity}Hr.upload(F,vs(tt),qe,te)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Hr.upload(F,vs(tt),qe,te),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Me.setValue(F,"center",et.center),Me.setValue(F,"modelViewMatrix",et.modelViewMatrix),Me.setValue(F,"normalMatrix",et.normalMatrix),Me.setValue(F,"modelMatrix",et.matrixWorld),Q.uniformsGroups!==void 0){let Ie=Q.uniformsGroups;for(let He=0,Oe=Ie.length;He<Oe;He++){let oi=Ie[He];Nt.update(oi,se),Nt.bind(oi,se)}}return se}function nr(R,z){R.ambientLightColor.needsUpdate=z,R.sunLights.needsUpdate=z,R.sunLightShadows.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function ir(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return it},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return dt},this.setRenderTargetTextures=function(R,z,at){let Q=jt.get(R);Q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),jt.get(R.texture).__webglTexture=z,jt.get(R.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:at,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,z){let at=jt.get(R);at.__webglFramebuffer=z,at.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,at=0){dt=R,it=z,K=at;let Q=null,et=!1,Lt=!1;if(R){let Pt=jt.get(R);if(Pt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(F.FRAMEBUFFER,Pt.__webglFramebuffer),wt.copy(R.viewport),Ot.copy(R.scissor),ee=R.scissorTest,At.viewport(wt),At.scissor(Ot),At.setScissorTest(ee),st=-1;return}else if(Pt.__webglFramebuffer===void 0)te.setupRenderTarget(R);else if(Pt.__hasExternalTextures)te.rebindTextures(R,jt.get(R.texture).__webglTexture,jt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ne=R.depthTexture;if(Pt.__boundDepthTexture!==ne){if(ne!==null&&jt.has(ne)&&(R.width!==ne.image.width||R.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(R)}}let Bt=R.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Lt=!0);let Yt=jt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Yt[z])?Q=Yt[z][at]:Q=Yt[z],et=!0):R.samples>0&&te.useMultisampledRTT(R)===!1?Q=jt.get(R).__webglMultisampledFramebuffer:Array.isArray(Yt)?Q=Yt[at]:Q=Yt,wt.copy(R.viewport),Ot.copy(R.scissor),ee=R.scissorTest}else wt.copy(yt).multiplyScalar(W).round(),Ot.copy(Rt).multiplyScalar(W).round(),ee=Kt;if(at!==0&&(Q=L),At.bindFramebuffer(F.FRAMEBUFFER,Q)&&At.drawBuffers(R,Q),At.viewport(wt),At.scissor(Ot),At.setScissorTest(ee),et){let Pt=jt.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+z,Pt.__webglTexture,at)}else if(Lt){let Pt=z;for(let Bt=0;Bt<R.textures.length;Bt++){let Yt=jt.get(R.textures[Bt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Bt,Yt.__webglTexture,at,Pt)}}else if(R!==null&&at!==0){let Pt=jt.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Pt.__webglTexture,at)}st=-1};function sr(R){let z=jt.get(R);return(z.__readFormat!==R.format||z.__readType!==R.type)&&(z.__readFormat=R.format,z.__readType=R.type,z.__formatReadable=Ae.textureFormatReadable(R.format),z.__typeReadable=Ae.textureTypeReadable(R.type)),z}this.readRenderTargetPixels=function(R,z,at,Q,et,Lt,Gt,Pt=0){if(!(R&&R.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=jt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Gt!==void 0&&(Bt=Bt[Gt]),Array.isArray(Bt)&&(Bt=Bt[0]),Bt){let Yt=At.getBoundFramebuffer(F.READ_FRAMEBUFFER);At.bindFramebuffer(F.READ_FRAMEBUFFER,Bt);try{let ne=R.textures[Pt],ye=ne.format,E=ne.type;R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Pt);let O=sr(ne);if(O.__formatReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(O.__typeReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-Q&&at>=0&&at<=R.height-et&&F.readPixels(z,at,Q,et,Et.convert(ye),Et.convert(E),Lt)}finally{At.bindFramebuffer(F.READ_FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(R,z,at,Q,et,Lt,Gt,Pt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=jt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Gt!==void 0&&(Bt=Bt[Gt]),Array.isArray(Bt)&&(Bt=Bt[0]),Bt)if(z>=0&&z<=R.width-Q&&at>=0&&at<=R.height-et){let Yt=At.getBoundFramebuffer(F.READ_FRAMEBUFFER);At.bindFramebuffer(F.READ_FRAMEBUFFER,Bt);let ne=R.textures[Pt],ye=ne.format,E=ne.type;R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Pt);let O=sr(ne);if(O.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(O.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let q=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,q),F.bufferData(F.PIXEL_PACK_BUFFER,Lt.byteLength,F.STREAM_READ),F.readPixels(z,at,Q,et,Et.convert(ye),Et.convert(E),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),At.bindFramebuffer(F.READ_FRAMEBUFFER,Yt);let Z=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Jf(F,Z,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,q),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Lt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(q),F.deleteSync(Z),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,z=null,at=0){let Q=Math.pow(2,-at),et=Math.floor(R.image.width*Q),Lt=Math.floor(R.image.height*Q),Gt=z!==null?z.x:0,Pt=z!==null?z.y:0;te.setTexture2D(R,0),At.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,at,0,0,Gt,Pt,et,Lt),At.unbindTexture()},this.copyTextureToTexture=function(R,z,at=null,Q=null,et=0,Lt=0){let Gt,Pt,Bt,Yt,ne,ye,E,O,q,Z=R.isCompressedTexture?R.mipmaps[Lt]:R.image;if(at!==null)Gt=at.max.x-at.min.x,Pt=at.max.y-at.min.y,Bt=at.isBox3?at.max.z-at.min.z:1,Yt=at.min.x,ne=at.min.y,ye=at.isBox3?at.min.z:0;else{let Me=Math.pow(2,-et);Gt=Math.floor(R.width*Me),Pt=Math.floor(R.height*Me),R.isDataArrayTexture?Bt=Z.depth:R.isData3DTexture?Bt=Math.floor(Z.depth*Me):Bt=1,Yt=0,ne=0,ye=0}Q!==null?(E=Q.x,O=Q.y,q=Q.z):(E=0,O=0,q=0);let J=Et.convert(z.format),ot=Et.convert(z.type),tt;z.isData3DTexture?(te.setTexture3D(z,0),tt=F.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(te.setTexture2DArray(z,0),tt=F.TEXTURE_2D_ARRAY):(te.setTexture2D(z,0),tt=F.TEXTURE_2D),At.activeTexture(F.TEXTURE0),At.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,z.flipY),At.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),At.pixelStorei(F.UNPACK_ALIGNMENT,z.unpackAlignment);let Mt=At.getParameter(F.UNPACK_ROW_LENGTH),pt=At.getParameter(F.UNPACK_IMAGE_HEIGHT),Xt=At.getParameter(F.UNPACK_SKIP_PIXELS),se=At.getParameter(F.UNPACK_SKIP_ROWS),De=At.getParameter(F.UNPACK_SKIP_IMAGES);At.pixelStorei(F.UNPACK_ROW_LENGTH,Z.width),At.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Z.height),At.pixelStorei(F.UNPACK_SKIP_PIXELS,Yt),At.pixelStorei(F.UNPACK_SKIP_ROWS,ne),At.pixelStorei(F.UNPACK_SKIP_IMAGES,ye);let Fe=R.isDataArrayTexture||R.isData3DTexture,zn=z.isDataArrayTexture||z.isData3DTexture;if(R.isDepthTexture){let Me=jt.get(R),qe=jt.get(z),an=jt.get(Me.__renderTarget),Ie=jt.get(qe.__renderTarget);At.bindFramebuffer(F.READ_FRAMEBUFFER,an.__webglFramebuffer),At.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let He=0;He<Bt;He++)Fe&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,jt.get(R).__webglTexture,et,ye+He),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,jt.get(z).__webglTexture,Lt,q+He)),F.blitFramebuffer(Yt,ne,Yt+Gt,ne+Pt,E,O,E+Gt,O+Pt,F.DEPTH_BUFFER_BIT,F.NEAREST);At.bindFramebuffer(F.READ_FRAMEBUFFER,null),At.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(et!==0||R.isRenderTargetTexture||jt.has(R)){let Me=jt.get(R),qe=jt.get(z);At.bindFramebuffer(F.READ_FRAMEBUFFER,k),At.bindFramebuffer(F.DRAW_FRAMEBUFFER,V);for(let an=0;an<Bt;an++)Fe?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Me.__webglTexture,et,ye+an):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Me.__webglTexture,et),zn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,qe.__webglTexture,Lt,q+an):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,qe.__webglTexture,Lt),et!==0?F.blitFramebuffer(Yt,ne,Yt+Gt,ne+Pt,E,O,E+Gt,O+Pt,F.COLOR_BUFFER_BIT,F.NEAREST):zn?F.copyTexSubImage3D(tt,Lt,E,O,q+an,Yt,ne,Gt,Pt):F.copyTexSubImage2D(tt,Lt,E,O,Yt,ne,Gt,Pt);At.bindFramebuffer(F.READ_FRAMEBUFFER,null),At.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else zn?R.isDataTexture||R.isData3DTexture?F.texSubImage3D(tt,Lt,E,O,q,Gt,Pt,Bt,J,ot,Z.data):z.isCompressedArrayTexture?F.compressedTexSubImage3D(tt,Lt,E,O,q,Z.width,Z.height,Bt,J,Z.data):F.texSubImage3D(tt,Lt,E,O,q,Gt,Pt,Bt,J,ot,Z):R.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Lt,E,O,Gt,Pt,J,ot,Z.data):R.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Lt,E,O,Z.width,Z.height,J,Z.data):F.texSubImage2D(F.TEXTURE_2D,Lt,E,O,Gt,Pt,J,ot,Z);At.pixelStorei(F.UNPACK_ROW_LENGTH,Mt),At.pixelStorei(F.UNPACK_IMAGE_HEIGHT,pt),At.pixelStorei(F.UNPACK_SKIP_PIXELS,Xt),At.pixelStorei(F.UNPACK_SKIP_ROWS,se),At.pixelStorei(F.UNPACK_SKIP_IMAGES,De),Lt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&F.generateMipmap(tt),At.unbindTexture()},this.initRenderTarget=function(R){jt.get(R).__webglFramebuffer===void 0&&te.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?te.setTextureCube(R,0):R.isData3DTexture?te.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?te.setTexture2DArray(R,0):te.setTexture2D(R,0),At.unbindTexture()},this.resetState=function(){it=0,K=0,dt=null,At.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}};var Am=r0(zp(),1);var yi=.016666666666666666,kc=30,ze=["#ff6b5e","#5bc0f8","#ffd84d","#5fe3a1","#b79cff","#ff9f45","#ff8ac9","#f4f1e8","#2fd3c9","#c5ec4b"],Hp=["Coral","Sky","Lemon","Mint","Lilac","Orange","Pink","White","Teal","Lime"],zc=[1,3,5,10],Hc=[0,4,6,8,10],Vu={easy:.8,quick:.9,fierce:.985},Gp=["day","sunset","overcast","dusk"],co=["country","town","forest","coast","hills"],Gc={country:"Countryside",town:"Old town",forest:"Forest",coast:"Coast",hills:"Mountains"},Vp=6.5+1.7,Bs=1,Xr=2,as=4,Vc=128;var Wc=82,Xc=22,qc=.0042,Wu=24,Wp=800,Dy=Wp/Wc**3,Ny=14,Uy=1.05,qr=(n,t,e)=>n<t?t:n>e?e:n;function os(n){return{id:n,x:0,z:0,y:0,yaw:0,vx:0,vz:0,r:0,steer:0,i:0,f:0,d:0,slope:0,speed:0,flags:0,hit:0,prog:0,pi:0}}function Mi(n,t,e){let i=n.n,s=0,r=0,a=1e12,o=e?0:t.i-7,l=e?i-1:t.i+7;for(let v=o;v<=l;v++){let x=(v+i)%i,p=(x+1)%i,m=n.x[x],S=n.z[x],y=n.x[p]-m,w=n.z[p]-S,M=qr(((t.x-m)*y+(t.z-S)*w)/(y*y+w*w||1),0,1),_=t.x-m-y*M,b=t.z-S-w*M,T=_*_+b*b;T<a&&(a=T,s=x,r=M)}let c=(s+1)%i,u=n.tx[s]*(1-r)+n.tx[c]*r,d=n.tz[s]*(1-r)+n.tz[c]*r,h=Math.hypot(u,d)||1;u/=h,d/=h;let f=t.x-(n.x[s]+(n.x[c]-n.x[s])*r),g=t.z-(n.z[s]+(n.z[c]-n.z[s])*r);t.i=s,t.f=r,t.cx=u,t.cz=d,t.d=-f*d+g*u,t.y=n.h[s]+(n.h[c]-n.h[s])*r,t.slope=(n.h[c]-n.h[s])/n.ds,t.dist=Math.sqrt(a)}function Yc(n,t){let e=(t.i+t.f)*n.ds,i=e-t.pi,s=n.len;i>s/2&&(i-=s),i<-s/2&&(i+=s);let r=Math.floor(t.prog/s);return t.pi=e,t.prog+=i,Math.floor(t.prog/s)>r&&t.prog>=s?1:0}function ho(n,t,e){let i=9+e*8,s=n.n,r=(Math.round(-i/n.ds)%s+s)%s,a=e%2?2.6:-2.6;t.x=n.x[r]-n.tz[r]*a,t.z=n.z[r]+n.tx[r]*a,t.yaw=Math.atan2(n.tx[r],n.tz[r]),t.vx=t.vz=t.r=t.steer=t.speed=t.hit=0,t.i=r,Mi(n,t),t.pi=(t.i+t.f)*n.ds,t.prog=t.pi-n.len}function $c(n,t){let e=t.i;t.x=n.x[e],t.z=n.z[e],t.yaw=Math.atan2(n.tx[e],n.tz[e]),t.vx=n.tx[e]*8,t.vz=n.tz[e]*8,t.r=0,Mi(n,t)}function Zc(n,t,e,i,s=0){let r=Math.abs(t.d)>6.5+.5,a=r?.52:1,o=qr(e.steer,-1,1),l=(Math.abs(o)<Math.abs(t.steer)||o*t.steer<0?9:5.2)*i;t.steer+=qr(o-t.steer,-l,l);let c=Math.sin(t.yaw),u=Math.cos(t.yaw),d=t.vx*c+t.vz*u,h=-t.vx*u+t.vz*c,f=e.brake,g=(Xc+qc*d*d)*a*(1-.16*f),v=-t.steer*Math.sign(d||1)*Math.min(Math.abs(d)/7.5,g*1.03/Math.max(Math.abs(d),1));t.r+=(v-t.r)*Math.min(1,11*i),t.yaw+=t.r*i;let x=0;e.throttle>0&&!f?x+=e.throttle*Math.min(Ny*a,Wp*(1+s*.22)/Math.max(d,1)):d>1&&(x-=1.8),x-=Dy*(1-s*.2)*d*Math.abs(d)+t.slope*6*(c*t.cx+u*t.cz)+(r?.17*d:0),f&&(d>.6?x-=(Wu+.003*d*d)*a*f:x-=d>-7?7*f:0),c=Math.sin(t.yaw),u=Math.cos(t.yaw),d=t.vx*c+t.vz*u,h=-t.vx*u+t.vz*c;let p=d+x*i;f&&d>0&&p<0?d=0:d=p,!e.throttle&&!f&&Math.abs(d)<.4&&(d=0);let m=g*1.12*i;h=Math.abs(h)<=m?0:h-Math.sign(h)*m,t.vx=c*d-u*h,t.vz=u*d+c*h,t.x+=t.vx*i,t.z+=t.vz*i,Mi(n,t),t.hit=0;let S=t.d>0,y=(S?n.lr[t.i]:n.ll[t.i])-Uy,w=Math.abs(t.d)-y;if(w>0){let M=S?-t.cz:t.cz,_=S?t.cx:-t.cx,b=t.vx*M+t.vz*_;if(t.x-=M*w,t.z-=_*w,t.d-=S?w:-w,b>0){t.vx-=M*b*1.25,t.vz-=_*b*1.25;let T=1-Math.min(.35,b*.022);t.vx*=T,t.vz*=T,t.hit=b;let C=Math.sin(t.yaw)*t.cx+Math.cos(t.yaw)*t.cz,U=Math.atan2(t.cx*Math.sign(C||1),t.cz*Math.sign(C||1))-t.yaw;U=Math.atan2(Math.sin(U),Math.cos(U)),t.yaw+=U*Math.min(1,.05+b*.02)}}t.speed=d,t.flags=(f>.2?Bs:0)|(Math.abs(h)>1.6||f>.8&&d>25?Xr:0)|(r?as:0)}function Jc(n,t,e){let i=n.x-t.x,s=n.z-t.z;if(i*i+s*s>36||Math.abs(n.y-t.y)>3)return 0;let r=Math.sin(n.yaw)*1.35,a=Math.cos(n.yaw)*1.35,o=Math.sin(t.yaw)*1.35,l=Math.cos(t.yaw)*1.35,c=0;for(let u=-1;u<=1;u+=2)for(let d=-1;d<=1;d+=2){let h=n.x+r*u-t.x-o*d,f=n.z+a*u-t.z-l*d,g=Math.hypot(h,f);if(g<2.05&&g>.001){let v=h/g,x=f/g,p=(2.05-g)*e*.7;n.x+=v*p,n.z+=x*p;let m=(n.vx-t.vx)*v+(n.vz-t.vz)*x;m<0&&(n.vx-=v*m*.62,n.vz-=x*m*.62,c=Math.max(c,-m))}}return c}function Kc(n,t){let e=0;if(n.speed<30)return 0;let i=Math.sin(n.yaw),s=Math.cos(n.yaw);for(let r of t){if(r===n||Math.abs(n.y-r.y)>3)continue;let a=r.x-n.x,o=r.z-n.z,l=a*i+o*s;l>4&&l<38&&Math.abs(a*s-o*i)<1.8&&(e=Math.max(e,1-(l-4)/34))}return e}function Xu(n,t,e){let i=t.i+t.f+Math.max(0,t.speed)*e/n.ds,s=Math.floor(i);return n.v[s%n.n]+(n.v[(s+1)%n.n]-n.v[s%n.n])*(i-s)}function Xp(n,t,e,i){let s=Math.max(t.speed,0),r=e.lane;for(let x of i){if(x===t||Math.abs(x.y-t.y)>3)continue;let p=x.x-t.x,m=x.z-t.z,S=p*t.cx+m*t.cz,y=x.d-t.d;S>0&&S<9+s*.25&&Math.abs(y)<2.7&&x.speed<s+2?r+=(x.d>0?-1:1)*(e.clean?3.8:3.1):e.guard&&S<0&&S>-14&&x.speed>s-1?r+=Math.sign(y||1)*.9:Math.abs(S)<5.5&&Math.abs(y)<3&&(r-=Math.sign(y||1)*1.2)}e.off=(e.off||0)+(r-(e.off||0))*.035;let a=9+s*.3,o=Math.round(t.i+t.f+a/n.ds)%n.n,l=qr(n.line[o]+e.off,-6.5+1.2,6.5-1.2),c=n.x[o]-n.tz[o]*l-t.x,u=n.z[o]+n.tx[o]*l-t.z,d=Math.atan2(c,u)-t.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));let h=Math.min(Math.max(s,1)/7.5,(Xc+qc*s*s)/Math.max(s,1)),f=qr(-(2*Math.max(s,4)*Math.sin(d)/a)/h,-1,1),g=Xu(n,t,.1)*e.pace,v=!1;if(s<8&&g>14)for(let x of i){if(x===t||Math.abs(x.y-t.y)>3)continue;let p=x.x-t.x,m=x.z-t.z,S=p*t.cx+m*t.cz;if(p*p+m*m<25&&(S>.05||Math.abs(S)<=.05&&x.id<t.id)){v=!0;break}}return e.jam=v?(e.jam||0)+1:Math.max(0,(e.jam||0)-3),e.jam>70&&(e.jam=0,e.lift=45),e.lift>0?(e.lift--,{steer:0,throttle:0,brake:s>.5?1:0}):{steer:f,throttle:s<g?1:s<g+1?.4:0,brake:s>g+1.5?qr((s-g)/5,.2,1):0}}var Jp=17,xn=3,ki=6.5*2+4.5,qp=7,Yp=.095,hn=(n,t)=>(n%t+t)%t;function ni(n,t){let e=n.length,i=[0];for(let l=0;l<e;l++){let c=n[l],u=n[(l+1)%e];i.push(i[l]+Math.hypot(u[0]-c[0],u[1]-c[1]))}let s=i[e],r=Math.min(5e3,Math.max(12,Math.round(s/t)||12)),a=[],o=0;for(let l=0;l<r;l++){let c=l/r*s;for(;o<e-1&&i[o+1]<c;)o++;let u=n[o],d=n[(o+1)%e],h=(c-i[o])/(i[o+1]-i[o]||1);a.push([u[0]+(d[0]-u[0])*h,u[1]+(d[1]-u[1])*h])}return a}var jc=n=>{let t=0;for(let e=0;e<n.length;e++){let i=n[(e+1)%n.length];t+=Math.hypot(i[0]-n[e][0],i[1]-n[e][1])}return t};function ks(n,t){let e=n.length;for(let i=0;i<t;i++){let s=n.map(r=>[r[0],r[1]]);for(let r=0;r<e;r++){let a=s[(r+e-1)%e],o=s[(r+1)%e];n[r][0]=s[r][0]*.5+(a[0]+o[0])*.25,n[r][1]=s[r][1]*.5+(a[1]+o[1])*.25}}return n}function go(n){let t=n.length,e=new Float32Array(t);for(let i=0;i<t;i++){let s=n[(i+t-1)%t],r=n[i],a=n[(i+1)%t],o=r[0]-s[0],l=r[1]-s[1],c=a[0]-r[0],u=a[1]-r[1];e[i]=Math.atan2(o*u-l*c,o*c+l*u)/((Math.hypot(o,l)+Math.hypot(c,u))/2||1)}return e}function uo(n,t){for(let e=0;e<14;e++){let i=0;for(let s=0;s<25;s++){let r=go(n),a=n.length,o=0,l=new Map;for(let c=0;c<a;c++)if(Math.abs(r[c])>1/Jp){o++;for(let u=-2;u<=2;u++){let d=hn(c+u,a),h=n[(d+a-1)%a],f=n[(d+1)%a];l.set(d,[(h[0]+f[0])/2-n[d][0],(h[1]+f[1])/2-n[d][1]])}}for(let[c,[u,d]]of l)n[c][0]+=u*.8,n[c][1]+=d*.8;if(i=o,!o)break}if(n=ni(n,t),!i)break}return n}function Yr(n){let t=n.length,e=[];for(let i=0;i<t;i++){let s=n[i],r=n[(i+1)%t],a=r[0]-s[0],o=r[1]-s[1];for(let l=i+2;l<t;l++){if(i===0&&l===t-1)continue;let c=n[l];if(Math.abs(c[0]-s[0])>14||Math.abs(c[1]-s[1])>14)continue;let u=n[(l+1)%t],d=u[0]-c[0],h=u[1]-c[1],f=a*h-o*d;if(!f)continue;let g=((c[0]-s[0])*h-(c[1]-s[1])*d)/f,v=((c[0]-s[0])*o-(c[1]-s[1])*a)/f;g>=0&&g<1&&v>=0&&v<1&&e.push({i,j:l,sin:Math.abs(f)/(Math.hypot(a,o)*Math.hypot(d,h)),x:s[0]+a*g,y:s[1]+o*g})}}return e}var po=(n,t,e)=>{let i=Math.abs(n-t);return Math.min(i,e-i)};function Fy(n,t,e,i,s){for(let r of e){let a=(ki*1.35/Math.max(.3,r.sin)+8)/s;if(po(n,r.i,i)<a&&po(t,r.j,i)<a||po(n,r.j,i)<a&&po(t,r.i,i)<a)return!0}return!1}function qu(n,t,e,i){let s=n.length,r=Math.ceil(62/t),a=null;for(let o=0;o<s;o++)for(let l=o+r;l<s;l++){if(s-(l-o)<r)continue;let c=n[l][0]-n[o][0],u=n[l][1]-n[o][1];if(c>ki||c<-ki||u>ki||u<-ki)continue;let d=Math.hypot(c,u);if(!(d>=ki||Fy(o,l,e,s,t))&&((!a||d<a.d)&&(a={d,x:(n[o][0]+n[l][0])/2,y:(n[o][1]+n[l][1])/2}),i)){let h=(ki+.6-d)*.22/(d||1);n[o][0]-=c*h,n[o][1]-=u*h,n[l][0]+=c*h,n[l][1]+=u*h}}return a}function $p(n,t,e){let i=n.length;if(!t.length)return new Float32Array(i);let s=t.map(o=>{let l=Math.ceil(((6.5+3)/Math.max(.3,o.sin)+9)/e),c=[],u=[];for(let d=-l;d<=l;d++)c.push(hn(o.i+d,i)),u.push(hn(o.j+d,i));return[c,u]}),r=null,a=1e9;for(let o=0;o<1<<t.length;o++){let l=new Float32Array(i),c=!1;for(let d=0;d<24;d++){let h=!1;if(s.forEach((f,g)=>{let[v,x]=o>>g&1?f:[f[1],f[0]],p=0;for(let m of x)l[m]>p&&(p=l[m]);for(let m of v)l[m]<p+qp-.01&&(l[m]=p+qp,h=!0)}),!h){c=!0;break}for(let f=0;f<2;f++){for(let g=0;g<i;g++){let v=l[hn(g-1,i)]-Yp*e;l[g]<v&&(l[g]=v)}for(let g=i-1;g>=0;g--){let v=l[(g+1)%i]-Yp*e;l[g]<v&&(l[g]=v)}}}let u=Math.max(...l);c&&u<a&&(a=u,r=l)}if(!r||a>24)return null;for(let o=0;o<14;o++){let l=r.slice();for(let c=0;c<i;c++)r[c]=(l[hn(c-1,i)]+l[c]*2+l[(c+1)%i])/4}for(let o of t)if(Math.abs(r[o.i]-r[o.j])<5.4)return null;return r}var mo=.95,Yu=1350,$r=4300,$u=4,Qc=135,ls=(n,t,e)=>Math.min(n.j-n.i,t-(n.j-n.i))*e;function fo(n,t,e){let i=n.filter(s=>s.bridge=s.sin>=.42&&ls(s,t,e)>=Qc);return i.length>$u&&i.sort((s,r)=>ls(r,t,e)-ls(s,t,e)).slice($u).forEach(s=>s.bridge=!1),n}function Zp(n,t,e){let{i,j:s}=t,r=n.length;return(s-i)*e<Qc?n.slice(0,i+1).concat(n.slice(s+1)):(r-(s-i))*e<Qc?n.slice(i+1,s+1):n.slice(0,i+1).concat(n.slice(i+1,s+1).reverse(),n.slice(s+1))}function Oy(n,t){let e=0,i=0,s=0,r=0,a=0;for(let[f,g]of n)e+=f/n.length,i+=g/n.length;for(let[f,g]of n)s+=(f-e)**2,r+=(f-e)*(g-i),a+=(g-i)**2;let o=Math.atan2(2*r,s-a)/2,l=-Math.sin(o),c=Math.cos(o),u=1e9,d=-1e9;for(let[f,g]of n){let v=(f-e)*l+(g-i)*c;u=Math.min(u,v),d=Math.max(d,v)}if(d-u>=t)return;let h=t/Math.max(1,d-u)-1;for(let f of n){let g=((f[0]-e)*l+(f[1]-i)*c)*h;f[0]+=l*g,f[1]+=c*g}}function bi(n,t=!1,e=0){let i=[];for(let v of n)(!i.length||Math.hypot(v[0]-i[i.length-1][0],v[1]-i[i.length-1][1])>1e-6)&&i.push([+v[0],+v[1]]);let s=i.length>2?jc(i):0;if(i.length<6||!(s>150))return{ok:!1,msg:"Draw a bigger loop."};let r=1e9,a=1e9,o=-1e9,l=-1e9;for(let[v,x]of i)r=Math.min(r,v),a=Math.min(a,x),o=Math.max(o,v),l=Math.max(l,x);let c=(r+o)/2,u=(a+l)/2,d=6,h=mo,f=[],g=1;for(let v=0;v<16;v++){let x=v>=13;f=[];let p=ni(i.map(L=>[(L[0]-c)*h,(L[1]-u)*h]),d);if(p=ks(p,5+(v>4?(v-4)**2*5:0)),v>8&&Oy(p,45*(v-8)),x){let L=p.length;p=ni(ks(ni(p,jc(p)/60),6+(v-13)*40),d)}let m=jc(p);if(!(m>60))return{ok:!1,msg:"Draw a bigger loop."};if(m*g<Yu||m>$r){let L=m>$r?$r*.97/m:Yu*1.03/m;h*=L;for(let k of p)k[0]*=L,k[1]*=L;p=ni(p,d)}let S=[];{let L=go(ks(p.map(V=>V.slice()),1)),k=p.length;for(let V=0;V<k;V++)Math.abs(L[V])>1/(Jp-2)&&Math.abs(L[V])>=Math.abs(L[hn(V-1,k)])&&Math.abs(L[V])>Math.abs(L[(V+1)%k])&&S.push(p[V].slice())}p=uo(p,d);let y=fo(Yr(p),p.length,d),w=L=>(ls(L,p.length,d)>48&&f.push([L.x,L.y]),p=Zp(p,L,d),p.length<24?!1:(p=uo(ks(ni(p,d),4),d),y=fo(Yr(p),p.length,d),!0)),M=!0;for(let L=0;L<40&&M;L++){let k=y.filter(V=>!V.bridge).sort((V,it)=>ls(V,p.length,d)-ls(it,p.length,d))[0];if(!k)break;M=w(k)}if(!M||y.some(L=>!L.bridge))continue;for(let L=0;L<60&&qu(p,d,y,!0);L++)ks(p,1),L%6===5&&(p=uo(ni(p,d),d),y=Yr(p));p=uo(ni(p,d),d),p=ks(ni(p,xn),4),p=ni(p,xn),y=fo(Yr(p),p.length,xn);let _=jc(p),b=qu(p,xn,y,!1);if(y.some(L=>!L.bridge)){v>1&&(g=1);continue}if((!(_>Yu*.72)||_>$r*1.15)&&!x){h*=_>$r?.93:1.1;continue}if(b&&b.d<ki-2.2){_*1.13<$r&&(h*=1.13,g=9);continue}t&&(p.reverse(),y=fo(Yr(p),p.length,xn));let T=$p(p,y,xn);if(!T){let L=y.sort((k,V)=>ls(k,p.length,xn)-ls(V,p.length,xn))[0];if(p=uo(ks(ni(Zp(p,L,xn),xn),6),xn),f.push([L.x,L.y]),y=fo(Yr(p),p.length,xn),y.some(k=>!k.bridge)||(T=qu(p,xn,y,!1))&&T.d<ki-2.2||!(T=$p(p,y,xn)))continue}if(go(p).some(k=>Math.abs(k)>1/13))continue;let C=By(p,T,y.length,e),I=L=>({x:L[0]/h+c,y:L[1]/h+u}),U=new Set;for(let L of S){let k=null,V=34;C.cn.forEach(([it],K)=>{let dt=Math.hypot(C.x[it]-L[0],C.z[it]-L[1]);dt<V&&(V=dt,k=K+1)}),k&&U.add(k)}return{ok:!0,track:C,map:(L,k)=>[L/h+c,k/h+u],notes:{bridges:y.length,untangled:f.map(I),eased:[...U].sort((L,k)=>L-k),scaled:h>mo*1.06?1:h<mo*.94?-1:0}}}return{ok:!1,msg:"This line did not make a circuit. Undo, or draw another loop."}}function Kp(n){let t=[];for(let d of n)(!t.length||Math.hypot(d[0]-t[t.length-1][0],d[1]-t[t.length-1][1])>.5)&&t.push(d);let e=7,i={corners:[],crossings:[],length:0,straight:0};if(t.length<4)return i;let s=[t[0].slice()],r=e/mo;for(let d=1;d<t.length;d++){let[h,f]=t[d-1],[g,v]=t[d],x=Math.hypot(g-h,v-f);for(;x>=r;)h+=(g-h)*r/x,f+=(v-f)*r/x,s.push([h,f]),x=Math.hypot(g-h,v-f),r=e/mo;r-=x}let a=s.length;if(i.length=a*e,a<8)return i;for(let d=0;d<7;d++){let h=s.map(f=>f.slice());for(let f=1;f<a-1;f++)for(let g of[0,1])s[f][g]=h[f][g]*.5+(h[f-1][g]+h[f+1][g])*.25}let o=new Float32Array(a);for(let d=1;d<a-1;d++){let h=s[d][0]-s[d-1][0],f=s[d][1]-s[d-1][1],g=s[d+1][0]-s[d][0],v=s[d+1][1]-s[d][1];o[d]=Math.atan2(h*v-f*g,h*g+f*v)/e}let l=0;for(let d=1;d<a-3;){let h=Math.abs(o[d])>.007692307692307693?Math.sign(o[d]):0;if(!h){l++,i.straight=Math.max(i.straight,l*e),d++;continue}let f=d,g=d,v=0;for(;f<a-1&&Math.sign(o[f])===h&&Math.abs(o[f])>1/130;)v+=Math.abs(o[f])*e,Math.abs(o[f])>Math.abs(o[g])&&(g=f),f++;if(v>.35&&f<a-2){let x=s[g-1],p=s[g+1],m=Math.hypot(p[0]-x[0],p[1]-x[1])||1;i.corners.push({x:s[g][0],y:s[g][1],ox:(p[1]-x[1])/m*h,oy:-(p[0]-x[0])/m*h}),l=0}d=f}let c=[];for(let d=0;d<a-1;d++){let h=s[d],f=s[d+1],g=f[0]-h[0],v=f[1]-h[1];for(let x=d+3;x<a-1;x++){let p=s[x];if(Math.abs(p[0]-h[0])>20||Math.abs(p[1]-h[1])>20)continue;let m=s[x+1][0]-p[0],S=s[x+1][1]-p[1],y=g*S-v*m;if(!y)continue;let w=((p[0]-h[0])*S-(p[1]-h[1])*m)/y,M=((p[0]-h[0])*v-(p[1]-h[1])*g)/y;w>=0&&w<1&&M>=0&&M<1&&c.push({x:h[0]+g*w,y:h[1]+v*w,arc:(x-d)*e,sin:Math.abs(y)/(Math.hypot(g,v)*Math.hypot(m,S))})}}let u=0;for(let d of c)d.bridge=d.sin>=.42&&d.arc>=Qc&&u<$u,d.bridge&&u++;return i.crossings=c,i}function jp(n){let t=n.length;if(t<6)return n;let e=n[t-1],i=n[0],s=Math.hypot(i[0]-e[0],i[1]-e[1]);if(s<8)return n;let r=(d,h)=>{let f=d,g=0;for(;f+h>=0&&f+h<t&&g<34;)g+=Math.hypot(n[f+h][0]-n[f][0],n[f+h][1]-n[f][1]),f+=h;let v=Math.hypot(n[f][0]-n[d][0],n[f][1]-n[d][1])||1;return[(n[d][0]-n[f][0])/v,(n[d][1]-n[f][1])/v]},a=r(t-1,-1),o=r(0,1),l=Math.min(s*.85,210)/3*1.25,c=n.slice(),u=Math.max(3,Math.round(s/7));for(let d=1;d<u;d++){let h=d/u,f=1-h;c.push([0,1].map(g=>f**3*e[g]+3*f*f*h*(e[g]+a[g]*l)+3*f*h*h*(i[g]+o[g]*l)+h**3*i[g]))}return c}function By(n,t,e,i){let s=n.length,r=go(n);for(let m=0;m<6;m++){let S=r.slice();for(let y=0;y<s;y++)r[y]=(S[hn(y-1,s)]+2*S[y]+S[(y+1)%s])/4}let a=0,o=-1;for(let m=0;m<s;m++){let S=0;for(;S<s&&Math.abs(r[(m+S)%s])<.0045&&t[(m+S)%s]<.3;)S++;S>o&&(o=S,a=m)}let l=hn(a+Math.round(Math.min(Math.max(o*.45,Math.min(30,o*.8)),48)),s),c=!0,u=Math.round(o*xn),d=l;if(i){l=hn(l+Math.round(i*s),s);for(let m=-30;m<6;m++){let S=hn(l+m,s);(t[S]>.5||Math.abs(r[S])>1/70)&&(c=!1)}c||(l=d)}let h=m=>Array.from({length:s},(S,y)=>m[(y+l)%s]);n=h(n),t=h(t),r=h(r);let f=[],g=[];for(let m=0;m<s;m++){let S=n[hn(m-1,s)],y=n[(m+1)%s],w=Math.hypot(y[0]-S[0],y[1]-S[1]),M=-(y[1]-S[1])/w,_=(y[0]-S[0])/w,b=t[m]>.8?6.5+1.3:6.5+6.5,T=b,C=b;for(let I=0;I<s;I++){if(po(m,I,s)*xn<45||Math.abs(t[m]-t[I])>4.5)continue;let U=n[I][0]-n[m][0],L=n[I][1]-n[m][1];if(Math.abs(U)>30||Math.abs(L)>30)continue;let k=Math.hypot(U,L),V=U*M+L*_,it=Math.max(6.5+.9,k/2-.8);V>0?T=Math.min(T,it):C=Math.min(C,it)}g.push(T),f.push(C)}let v=m=>{let S=m.map((y,w)=>{let M=99;for(let _=-5;_<=5;_++)M=Math.min(M,m[hn(w+_,s)]);return M});for(let y=0;y<6;y++)S=S.map((w,M)=>(S[hn(M-1,s)]+2*w+S[(M+1)%s])/4);return S},x=[];for(let m=0;m<s;){let S=Math.abs(r[m])>.007692307692307693?Math.sign(r[m]):0;if(!S){m++;continue}let y=m,w=m;for(;y<s&&Math.sign(r[y])===S&&Math.abs(r[y])>1/130;)Math.abs(r[y])>Math.abs(r[w])&&(w=y),y++;y-m>5&&x.push([w,S]),m=y}let p=m=>m.map(S=>Math.round(S*100)/100);return th({x:p(n.map(m=>m[0])),z:p(n.map(m=>m[1])),h:p(t),ll:p(v(f)),lr:p(v(g)),cn:x,straight:u,bridges:e,startOk:c})}var Qp=n=>({x:n.x,z:n.z,h:n.h,ll:n.ll,lr:n.lr,cn:n.cn,straight:n.straight,bridges:n.bridges});function th(n){let t=n.x.length,e=0;n.n=t,n.tx=new Float32Array(t),n.tz=new Float32Array(t);for(let h=0;h<t;h++){let f=hn(h-1,t),g=(h+1)%t,v=n.x[g]-n.x[f],x=n.z[g]-n.z[f],p=Math.hypot(v,x)||1;n.tx[h]=v/p,n.tz[h]=x/p,e+=Math.hypot(n.x[g]-n.x[h],n.z[g]-n.z[h])}n.len=e,n.ds=e/t;let i=new Float32Array(t),s=h=>n.x[h]-n.tz[h]*i[h],r=h=>n.z[h]+n.tx[h]*i[h],a=6.5-1.7;for(let[h,f]of[[14,60],[8,80],[4,90],[2,60],[1,40]])for(let g=0;g<f;g++)for(let v=0;v<t;v++){let x=hn(v-h,t),p=(v+h)%t,m=(s(x)+s(p))/2-s(v),S=(r(x)+r(p))/2-r(v);i[v]=Math.max(-a,Math.min(a,i[v]+(-m*n.tz[v]+S*n.tx[v])*.7))}for(let h=0;h<6;h++){let f=i.slice();for(let g=0;g<t;g++)i[g]=(f[hn(g-1,t)]+2*f[g]+f[(g+1)%t])/4}n.line=i;let o=Array.from({length:t},(h,f)=>[s(f),r(f)]),l=new Float32Array(t),c=h=>{let f=o[(h+1)%t];return Math.hypot(f[0]-o[h][0],f[1]-o[h][1])},u=go(o);for(let h=0;h<4;h++){let f=u.slice();for(let g=0;g<t;g++)u[g]=(f[hn(g-1,t)]+2*f[g]+f[(g+1)%t])/4}for(let h=0;h<t;h++){let f=1/Math.max(1e-5,Math.abs(u[h])),g=1-qc*.9*f;l[h]=g<=0?Wc:Math.min(Wc,Math.sqrt(Xc*.9*f/g))}let d=l.slice();n.brake=new Uint8Array(t);for(let h=0;h<2;h++)for(let f=t-1;f>=0;f--){let g=Math.sqrt(l[(f+1)%t]**2+2*Wu*.82*c(f));g<l[f]&&(l[f]=g)}for(let h=0;h<t;h++){let f=l[(h+1)%t];n.brake[h]=l[h]<d[h]-1&&f<l[h]-.15?1:0}n.v=l,n.corners=n.cn.length,n.trap=Math.round(t*.12);{let h=0;for(let f=Math.round(20/n.ds);f<t;f++)n.brake[(f+1)%t]&&!n.brake[f]&&l[f]>h+.5&&(h=l[f],n.trap=(f-3+t)%t)}return n}var eh=class{constructor(t){this.on=t,this.samples=[],this.offset=0,this.rtt=0,this.open=!1,this.stop=!1}connect(t){this.hello=t,this.stop=!1,clearTimeout(this.swapT);let e=this.ws=this.dial(),i=!1;e.onopen=()=>{i=!0,this.open=!0,this.samples=[],this.send({t:"hello",...this.hello()}),this.sync(),this.on({t:"open"})},this.listen(e),e.onclose=()=>this.lost(e,i),clearInterval(this.timer),this.timer=setInterval(()=>this.ping(),1e3)}dial(){let t=new WebSocket((document.querySelector("meta[name=chalk-server]")?.content||`${location.protocol==="https:"?"wss":"ws"}://${location.host}`)+"/ws");return t.binaryType="arraybuffer",t}sync(){for(let t=0;t<6;t++)setTimeout(()=>this.ping(),t*90)}lost(t,e){this.ws===t&&(this.open=!1,this.stop||(this.on({t:"down"}),setTimeout(()=>{this.ws===t&&!this.stop&&this.connect(this.hello)},e?150:1200)))}listen(t){t.onmessage=e=>{if(this.ws!==t)return;if(typeof e.data!="string")return this.on({t:"snap",v:new DataView(e.data)});let i=JSON.parse(e.data);if(i.t==="pong"){let s=performance.now(),r=s-i.c;this.samples.push({rtt:r,off:i.s-(s-r/2)}),this.samples.length>12&&this.samples.shift();let a=this.samples.reduce((o,l)=>l.rtt<o.rtt?l:o);this.offset=a.off,this.rtt=r;return}i.t==="hi"&&(this.inst=i.inst,i.life&&this.plan(i.life*1e3-35e3)),this.on(i)}}plan(t){clearTimeout(this.swapT),this.swapT=setTimeout(()=>this.swap(),t)}swap(){let t=this.ws;if(this.stop||t?.readyState!==1)return;let e=this.dial(),i=()=>{this.ws===t&&(e.onmessage=e.onclose=null,e.close(),this.plan(4e3))},s=setTimeout(i,6e3);e.onclose=()=>{clearTimeout(s),i()},e.onopen=()=>e.send('{"t":"probe"}'),e.onmessage=r=>{let a;try{a=JSON.parse(r.data)}catch{return}if(a.t==="inst"){if(clearTimeout(s),a.inst!==this.inst||this.ws!==t)return i();t.onclose=null,this.ws=e,this.listen(e),e.onclose=()=>this.lost(e,!0),this.send({t:"hello",swap:!0,...this.hello()})}}}retry(){let t=this.ws;this.ws=null,t.onclose=null,t.close(),this.open=!1,setTimeout(()=>{!this.stop&&!this.ws&&this.connect(this.hello)},400)}ping(){this.ws?.readyState===1&&this.ws.send(`{"t":"ping","c":${performance.now()}}`)}send(t){this.ws?.readyState===1&&this.ws.send(JSON.stringify(t))}raw(t){this.ws?.readyState===1&&this.ws.bufferedAmount<4e3&&this.ws.send(t)}now(){return performance.now()+this.offset}};var Zr=n=>{let t=[],e=n.length;for(let i=0;i<e;i++){let[s,r,a,o]=[-1,0,1,2].map(l=>n[(i+l+e)%e]);for(let l=0;l<1;l+=.1)t.push([0,1].map(c=>Math.round(.5*(2*r[c]+(a[c]-s[c])*l+(2*s[c]-5*r[c]+4*a[c]-o[c])*l*l+(3*r[c]-s[c]-3*a[c]+o[c])*l**3))))}return t},Jr=[{id:"p1",name:"Kite Bay",env:"coast",desc:"Fast sweeps along the sea",pts:Zr([[120,420],[420,430],[720,420],[880,330],[860,180],[700,110],[560,190],[420,230],[280,120],[120,140],[50,280]])},{id:"p2",name:"Shoelace",env:"country",desc:"Crosses over itself on a bridge",pts:Zr([[80,470],[300,400],[520,270],[740,120],[900,110],[950,260],[860,420],[700,430],[520,270],[330,110],[130,90],[40,250]])},{id:"p3",name:"Paperclip",env:"forest",desc:"Long straights, slow hairpins",pts:Zr([[80,500],[500,505],[860,490],[930,400],[830,330],[500,335],[250,320],[200,240],[290,170],[600,180],[840,160],[890,80],[780,20],[400,25],[90,40],[20,240]])},{id:"p4",name:"Bell Street",env:"town",desc:"Tight corners between houses",pts:Zr([[100,480],[420,500],[640,400],[800,480],[940,400],[900,260],[760,210],[840,90],[700,20],[520,90],[470,240],[340,280],[240,160],[100,190],[40,340]])},{id:"p5",name:"Goat Pass",env:"hills",desc:"Mountain switchbacks",pts:Zr([[60,520],[500,530],[900,510],[960,420],[860,350],[640,400],[520,330],[640,240],[860,250],[930,150],[820,60],[600,110],[430,60],[330,160],[380,300],[240,390],[110,300],[40,400]])},{id:"p6",name:"The Dish",env:"country",desc:"Two bends, nowhere to hide",pts:Zr([[220,100],[500,90],[780,100],[930,200],[930,330],[780,430],[500,440],[220,430],[70,330],[70,200]])}];var tm=0,zs=0,Ke={now:()=>(zs||performance.now())-tm,get paused(){return!!zs},pause(){zs||(zs=performance.now())},resume(){zs&&(tm+=performance.now()-zs,zs=0)}};var je=()=>Math.round(Ke.now()),Zu=(n,t)=>String(n??"").replace(/[\u0000-\u001f<>]/g,"").trim().slice(0,t),Ju=n=>({len:Math.round(n.len),corners:n.corners,bridges:n.bridges,straight:n.straight}),ky=Jr.map(n=>({id:n.id,name:n.name,by:"",color:7,pts:n.pts,flip:!1,start:0,env:n.env,desc:n.desc,...Ju(bi(n.pts).track)}));function em(n,{urls:t,onKick:e,onChange:i,extra:s=[],recs:r={},rules:a={},roster:o=null,watch:l=!1}){let c=new Map,u=[];for(let N of s){let H=bi(N.pts,N.flip,N.start||0);H.ok&&u.push({by:"",color:7,start:0,...N,...Ju(H.track)})}for(let N of ky)u.push({...N});for(let N of u)r[N.id]&&(N.rec=r[N.id]);let d={laps:3,grid:6,pace:"quick",time:"day",...a},h=1,f=1,g=0,v=null,x="lobby",p=(N,H)=>{N.ws?.open&&N.ws.send(JSON.stringify(H))},m=N=>{let H=JSON.stringify(N);for(let rt of c.values())rt.ws?.open&&rt.ws.send(H)},S=()=>[...c.values()].filter(N=>N.ws);function y(){c.get(g)?.ws||(g=S()[0]?.id||0),i(),m({t:"lobby",phase:x,leader:g,set:d,urls:t(),players:[...c.values()].map(N=>({id:N.id,name:N.name,color:N.color,wins:N.wins,vote:N.vote,on:!!N.ws})),wall:u.map(N=>N.id)})}let w=N=>({t:"track",id:N.id,name:N.name,by:N.by,color:N.color,pts:N.pts,flip:N.flip,start:N.start,env:N.env,desc:N.desc||"",len:N.len,corners:N.corners,bridges:N.bridges,straight:N.straight,rec:N.rec?{name:N.rec.name,ms:N.rec.ms,color:N.rec.color}:null}),M=N=>{let H=new Set([...c.values()].map(rt=>rt.color));return Number.isInteger(N)&&ze[N]&&!H.has(N)?N:ze.findIndex((rt,gt)=>!H.has(gt))};function _(N){c.delete(N.id);for(let H of c.values())u.some(rt=>rt.id===H.vote)||(H.vote=null)}let b=N=>[...c.values()].some(H=>H.token===N),T=()=>[...c.values()].filter(N=>N.ws||v?.cars.some(H=>H.id===N.id)).length>=10;function C(N){let H=[...c.values()].find(rt=>rt.token===N.token);if(H)H.name=N.name;else{for(let rt of[...c.values()])c.size>=10&&!rt.ws&&!v?.cars.some(gt=>gt.id===rt.id)&&_(rt);if(c.size>=10)return!1;for(;c.has(h)||v?.cars.some(rt=>rt.id===h);)h=h%199+1;H={id:h,token:N.token,name:N.name,color:M(N.color),wins:0,vote:null},h=h%199+1,c.set(H.id,H)}H.ws=N.ws,clearTimeout(H.bye),N.player=H,p(H,{t:"welcome",id:H.id,color:H.color,now:je(),room:{code:V.code,name:V.name,main:V.main}});for(let rt of u)p(H,w(rt));return y(),v&&(H.loaded=!1,p(H,lt()),v.goAt&&p(H,{t:"go",at:v.goAt}),x==="results"&&p(H,v.results)),!0}function I(N,H){let rt=[...c.values()].find(gt=>gt.token===N.token);return rt?(rt.ws=N.ws,clearTimeout(rt.bye),N.player=rt,p(rt,{t:"resumed"}),y(),v&&v.id!==H?(rt.loaded=!1,p(rt,lt())):!v&&H&&p(rt,{t:"tolobby"}),v&&(v.goAt&&p(rt,{t:"go",at:v.goAt}),x==="results"&&p(rt,v.results)),!0):C(N)}function U(N,H){let rt=N.player;if(N.player=null,!rt||rt.ws!==N.ws)return;rt.ws=null;let gt=v?.cars.find(St=>St.id===rt.id);gt&&(gt.auto=!0),H?_(rt):rt.bye=setTimeout(()=>{!rt.ws&&!v?.cars.some(St=>St.id===rt.id)&&(_(rt),y())},15e3),S().length||(v=null,x="lobby",L=je()),y(),wt()}let L=je(),k=0,V={...n,enter:C,resume:I,leave:U,tick:yt,holds:b,full:T,message:(N,H)=>N.player&&it(N.player,H),state:(N,H)=>N.player&&Ot(N.player,H),rename:N=>{N.player&&(N.player.name=N.name,y())},invite:()=>{d.grid=0},get count(){return S().length},get phase(){return x},get idle(){return S().length?0:je()-L},close(){for(let N of c.values())clearTimeout(N.bye)}};function it(N,H){let rt=N.id===g;switch(H.t){case"me":return H.name&&(N.name=Zu(H.name,12)||N.name),x==="lobby"&&Number.isInteger(H.color)&&H.color!==N.color&&(N.color=M(H.color)===H.color?H.color:N.color),y();case"vote":return u.some(gt=>gt.id===H.id)&&(N.vote=N.vote===H.id?null:H.id),y();case"draw":{if(!Array.isArray(H.pts)||H.pts.length>400||je()-(N.lastDraw||-9e9)<700)return;N.lastDraw=je();let gt=H.pts.filter(oe=>Array.isArray(oe)&&Number.isFinite(oe[0])&&Number.isFinite(oe[1])).map(oe=>[Math.round(Math.max(-5e3,Math.min(5e3,oe[0]))),Math.round(Math.max(-5e3,Math.min(5e3,oe[1])))]),St=Number.isFinite(H.start)?Math.max(-1,Math.min(1,H.start)):0,Wt=bi(gt,!!H.flip,St);if(!Wt.ok)return p(N,{t:"toast",msg:Wt.msg});let $t={id:"t"+f++,name:Zu(H.name,18)||N.name+"'s loop",by:N.name,color:N.color,pts:gt,flip:!!H.flip,start:St,env:co.includes(H.env)?H.env:"country",...Ju(Wt.track)};H.rec&&Number.isFinite(H.rec.ms)&&H.rec.ms>8e3&&H.rec.ms<9e5&&($t.rec={name:Zu(H.rec.name,12)||"A friend",ms:Math.round(H.rec.ms),color:7});let he=u.filter(oe=>!oe.id.startsWith("p"));if(he.length>=16){let oe=u.indexOf(he[0]);u.splice(oe,1);for(let Re of c.values())Re.vote===he[0].id&&(Re.vote=null)}return u.unshift($t),N.vote=$t.id,m(w($t)),y()}case"set":return rt?(zc.includes(H.laps)&&(d.laps=H.laps),Hc.includes(H.grid)&&(d.grid=H.grid),Object.hasOwn(Vu,H.pace)&&(d.pace=H.pace),Gp.includes(H.time)&&(d.time=H.time),y()):void 0;case"start":rt&&x!=="race"&&st(H.again?v?.wallId:null);return;case"restart":rt&&v&&S().length===1&&st(v.wallId);return;case"lobby":if(rt&&v){v=null,x="lobby";for(let gt of[...c.values()])gt.ws||_(gt);m({t:"tolobby"}),y()}return;case"loaded":return N.loaded=!0,wt();case"ghost":{let gt=u.find(St=>St.id===H.id);if(!gt?.rec||gt.rec.pid!==N.id||gt.rec.ms!==H.ms||!Array.isArray(H.d)||H.d.length>7200||H.d.length%3||!H.d.every(Number.isFinite))return;gt.rec.ghost=H.d;return}case"back":{let gt=v?.cars.find(St=>St.id===N.id);gt&&gt.auto&&!gt.done&&(gt.auto=!1,gt.at=je(),p(N,{t:"control",x:gt.x,z:gt.z,yaw:gt.yaw,vx:gt.vx,vz:gt.vz,i:gt.i,prog:gt.prog,pi:gt.pi}));return}case"kick":if(rt&&H.id!==N.id){let gt=c.get(H.id);gt&&x==="lobby"&&(gt.ws?e(gt.token):_(gt),y())}return}}let K=[{name:"Okafor",how:"Sits close and looks for a gap at every corner.",hunt:1},{name:"Lindqvist",how:"Hard to pass. Covers the inside.",guard:1},{name:"Moreau",how:"The same lap, every lap.",flat:1},{name:"Tanaka",how:"Quick, and sometimes too quick.",wild:1},{name:"Haddad",how:"Gets faster when the end is in sight.",late:1},{name:"Pires",how:"Best starts on the grid.",jump:1},{name:"Novak",how:"Races clean and leaves you room.",clean:1},{name:"Baines",how:"Slow to start, then relentless.",late:1,hunt:1},{name:"Iyer",how:"Brakes later than is sensible.",wild:1,hunt:1},{name:"Duval",how:"Never puts a wheel wrong.",flat:1,clean:1}];function dt(N){let H=u.find(Wt=>Wt.id===N);if(H)return H;let rt=new Map;for(let Wt of S())Wt.vote&&rt.set(Wt.vote,(rt.get(Wt.vote)||0)+1);let gt=Math.max(0,...rt.values()),St=gt?u.filter(Wt=>rt.get(Wt.id)===gt):u;return St[Math.floor(Math.random()*St.length)]}function st(N){let H=dt(N),rt=bi(H.pts,H.flip,H.start).track,gt=l?[]:S(),St=[];for(let F of[...c.values()])F.ws||_(F);let Wt=[...gt].sort((F,le)=>F.wins-le.wins||Math.random()-.5),$t=Math.max(0,Math.min(10,d.grid)-gt.length),he=new Set(gt.map(F=>F.color)),oe=ze.map((F,le)=>le).filter(F=>!he.has(F)),Re=o?o.map(F=>K.find(le=>le.name===F)).filter(Boolean):[...K].sort(()=>Math.random()-.5);for(let F=0;F<$t;F++){let le=os(200+F),Te=Re[F];le.how=Te.how,le.bot={...Te,base:Vu[d.pace]*(1-F*.007),pace:.8,lane:Te.guard?1.1:(F%5-2)*.5,react:Te.jump?0:120+Math.random()*380},le.name=Te.name,le.color=oe[F],St.push(le)}for(let F of Wt){let le=os(F.id);le.name=F.name,le.color=F.color,le.bot={base:.9,pace:.9,lane:0,react:0},le.human=!0,St.push(le)}St.forEach((F,le)=>{ho(rt,F,le),F.slot=le,F.auto=!F.human,F.stamp=F.at=0,F.best=0,F.last=0,F.lap=0,F.done=0,F.stuck=0,F.sb=F.sAt=0,F.pbs=[0,0,0],F.laps=[],F.hist=[],F.top=0,F.cut=!1});for(let F of gt)F.loaded=!1;v={id:++k,wallId:H.id,w:H,track:rt,packed:Qp(rt),cars:St,laps:d.laps,time:d.time,goAt:0,made:je(),endAt:0,ord:[],sbest:[0,0,0],fl:null},x="race",y(),m(lt())}let lt=()=>({t:"race",id:v.id,track:v.packed,name:v.w.name,by:v.w.by,color:v.w.color,wall:v.wallId,env:v.w.env,desc:v.w.desc||"",rec:v.w.rec?{name:v.w.rec.name,ms:v.w.rec.ms,ghost:v.w.rec.ghost||null}:null,laps:v.laps,time:v.time,cars:v.cars.map(N=>({id:N.id,name:N.name,color:N.color,bot:!N.human,slot:N.slot,how:N.how}))});function wt(){if(!(!v||v.goAt||x!=="race"||S().filter(H=>v.cars.some(rt=>rt.id===H.id)&&!H.loaded).length&&je()-v.made<15e3)){v.goAt=je()+(l?400:8200);for(let H of v.cars)H.at=v.goAt;m({t:"go",at:v.goAt})}}function Ot(N,H){if(!v||x!=="race"||H.byteLength<31)return;let rt=new DataView(H.buffer,H.byteOffset,H.byteLength);if(rt.getUint8(0)!==1)return;let gt=v.cars.find(oe=>oe.id===N.id);if(!gt||gt.auto||gt.done)return;let St=rt.getUint32(1,!0),Wt=[5,9,13,17,21,25].map(oe=>rt.getFloat32(oe,!0));if(!Wt.every(Number.isFinite))return;if(!v.goAt||je()<v.goAt-50){gt.at=je();return}let $t=gt.prog,he=gt.stamp||v.goAt;[gt.x,gt.z,gt.yaw,gt.vx,gt.vz,gt.r]=Wt,gt.steer=rt.getInt8(29)/100,gt.flags=rt.getUint8(30)&127,gt.stamp=Math.min(St,je()+5),gt.at=je(),gt.speed=gt.vx*Math.sin(gt.yaw)+gt.vz*Math.cos(gt.yaw),Mi(v.track,gt),gt.dist>40&&Mi(v.track,gt,!0),ee(gt,$t,he,gt.stamp)}function ee(N,H,rt,gt){let St=Yc(v.track,N),Wt=v.track.len,$t=Wt/3;if(N.done)return;if(N.speed>N.top&&(N.top=N.speed),!N.cut&&Math.abs(N.d)>Vp&&N.speed>12&&N.prog>0){N.cut=!0;let be=c.get(N.id);be&&!N.auto&&p(be,{t:"cut"})}for(let be=Math.floor(H/$t)+1;be<=Math.floor(N.prog/$t);be++)if(be>=1&&be>N.sb){let jt=rt+(gt-rt)*Math.min(1,Math.max(0,(be*$t-H)/(N.prog-H||1)))-v.goAt,te=Math.round(jt-N.sAt),P=(be-1)%3;N.sAt=jt,N.sb=be;let A=!v.sbest[P]||te<v.sbest[P],j=!N.pbs[P]||te<N.pbs[P];A&&(v.sbest[P]=te),j&&(N.pbs[P]=te),m({t:"sec",id:N.id,k:P,ms:te,c:A?2:j?1:0})}if(!St)return;let he=Math.floor(N.prog/Wt)*Wt;if(he/Wt<=N.lap)return;let oe=rt+(gt-rt)*Math.min(1,Math.max(0,(he-H)/(N.prog-H||1)))-v.goAt,Re=oe-N.last;N.lap++,N.last=oe;let F=!N.cut,le=Math.round(Re);N.cut=!1,N.laps.push(F?le:-le),F&&(!N.best||Re<N.best)&&(N.best=Re);let Te=F&&(!v.fl||le<v.fl.ms);Te&&(v.fl={id:N.id,ms:le}),N.hist.push(ht().indexOf(N)+1);let Ae=v.w,At=c.get(N.id);if(F&&At&&!N.auto&&(!Ae.rec||le<Ae.rec.ms)&&(Ae.rec={name:N.name,ms:le,color:N.color,pid:N.id},p(At,{t:"record",id:Ae.id,ms:le}),m(w(Ae))),m({t:"lap",id:N.id,lap:N.lap,ms:le,ok:F,fl:Te,total:Math.round(oe)}),N.lap>=v.laps&&!N.done){N.done=Math.round(oe),N.auto=!0,N.bot.pace=.72,N.bot.done=1;let be=je()+(N.human?45e3:7e4);(!v.endAt||N.human&&!v.humanIn&&be<v.endAt)&&(v.endAt=be,m({t:"closing",at:be})),N.human&&(v.humanIn=!0)}}function ht(){return[...v.cars].sort((H,rt)=>H.done&&rt.done?H.done-rt.done:H.done?-1:rt.done?1:rt.prog-H.prog||H.slot-rt.slot)}function X(){let N=ht();x="results";let H=N.find(rt=>rt.done&&rt.human)&&N[0].human?c.get(N[0].id):null;H&&H.wins++,v.results={t:"results",name:v.w.name,rows:N.map((rt,gt)=>({id:rt.id,name:rt.name,color:rt.color,bot:!rt.human,pos:gt+1,total:rt.done,best:Math.round(rt.best),lap:rt.lap,laps:rt.laps,hist:rt.hist,top:Math.round(rt.top*3.6),slot:rt.slot+1}))},m(v.results),y()}let $=Ke.now(),Y=0,W=0,nt=new Uint8Array(276),xt=new DataView(nt.buffer);function yt(){let N=Ke.now();for(N-$>250&&($=N-250);N-$>=yi*1e3;)$+=yi*1e3,v&&x!=="lobby"&&v.goAt&&$>=v.goAt&&Rt($);if(v&&x!=="lobby"&&N-Y>=1e3/kc-2&&(Y=N,Kt()),v&&x==="race"&&N-W>250){W=N,wt();let H=ht(),rt=v.track.len,gt=H.map($t=>[$t.id,$t.lap,Math.round($t.prog),$t.done]);m({t:"ord",o:gt});let St=v.cars.filter($t=>$t.human),Wt=()=>v.cars;v.goAt&&((St.length?St:Wt()).every($t=>$t.done||$t.human&&!c.get($t.id)?.ws)||v.endAt&&je()>v.endAt)&&(v.fin?je()>v.fin&&X():v.fin=je()+2500)}}function Rt(N){let{track:H,cars:rt}=v,gt=rt.map(St=>{if(St.auto)return St;let Wt=St.ghost||(St.ghost=os(St.id)),$t=Math.min(.15,Math.max(0,(N-St.stamp)/1e3));return St.stamp?(Object.assign(Wt,{x:St.x+St.vx*$t,z:St.z+St.vz*$t,vx:St.vx,vz:St.vz,yaw:St.yaw+St.r*$t,y:St.y,d:St.d,speed:St.speed,auto:!1,of:St}),Wt):St});for(let St of rt){if(!St.auto)if(je()-St.at>1500)St.auto=!0;else continue;let Wt=St.bot,$t=N-v.goAt,he=St.prog/(v.laps*H.len),oe=St.prog;St.done||(Wt.pace=Wt.base*(1+(Wt.late?-.02+.05*Math.max(0,he):0)+(Wt.wild?.025*Math.sin($t/5200+St.slot*2)+.012:0)+(Wt.flat?.006:0)));let Re=Xp(H,St,Wt,gt);$t<Wt.react?Re.throttle=0:Wt.jump&&$t<3500&&(Re.throttle=1),Zc(H,St,Re,yi,Kc(St,gt)*(Wt.hunt?1.25:1));for(let F of gt)F!==St&&Jc(St,F,F.auto?.5:1);St.stuck=Math.abs(St.speed)<2?St.stuck+yi:0,St.stuck>2.5&&($c(H,St),St.stuck=0),St.stamp=Math.round(N),ee(St,oe,N-yi*1e3,N)}}function Kt(){xt.setUint8(0,2),xt.setUint32(1,je(),!0),xt.setUint8(5,v.cars.length);let N=6;for(let rt of v.cars)xt.setUint8(N,rt.id),xt.setUint32(N+1,rt.stamp||0,!0),xt.setFloat32(N+5,rt.x,!0),xt.setFloat32(N+9,rt.z,!0),xt.setFloat32(N+13,rt.yaw,!0),xt.setInt16(N+17,Math.round(rt.vx*100),!0),xt.setInt16(N+19,Math.round(rt.vz*100),!0),xt.setInt16(N+21,Math.round(Math.max(-9,Math.min(9,rt.r))*3e3),!0),xt.setInt8(N+23,Math.round(rt.steer*100)),xt.setUint8(N+24,rt.flags&127|(rt.auto?Vc:0)),xt.setUint16(N+25,rt.i,!0),N+=27;let H=nt.slice(0,N);for(let rt of c.values())rt.ws?.open&&!(rt.ws.queued>2e4)&&rt.ws.send(H)}return V}var xo=class{constructor(t){this.on=t,this.rtt=0,this.open=!1,this.run=0}begin(t,e={}){this.end();let i=++this.run;this.open=!0,Ke.resume(),this.room=em({code:"SOLO",name:"",group:"",main:!1},{urls:()=>[],onKick(){},onChange(){},...e});let s=r=>queueMicrotask(()=>{i===this.run&&this.on(typeof r=="string"?JSON.parse(r):{t:"snap",v:new DataView(r.buffer,r.byteOffset,r.byteLength)})});this.seat={token:"me",name:t.name,color:t.color,player:null,ws:{open:!0,queued:0,send:s}},this.room.enter(this.seat),this.timer=setInterval(()=>{Ke.paused||this.room.tick()},4)}end(){this.run++,clearInterval(this.timer),this.room?.close(),this.room=null,this.open=!1,Ke.resume()}send(t){this.room?.message(this.seat,t)}raw(t){this.room?.state(this.seat,new Uint8Array(t))}now(){return Ke.now()}};var nd={};i0(nd,{beep:()=>Xn,engines:()=>sh,gear:()=>ih,music:()=>Gi,muted:()=>Qu,probe:()=>Vy,quiet:()=>ta,scratch:()=>yo,setMusic:()=>oh,setMuted:()=>nh,sleep:()=>ea,tap:()=>ed,thud:()=>ah,tune:()=>td,tyres:()=>rh,unlock:()=>Hi});var Qt=null,zi,Hs,nm=[],Qu=!1;function Hi(){if(Qt){Qt.state!=="running"&&Qt.resume().catch(()=>{});return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Qt=new n,zi=Qt.createGain(),zi.gain.value=Qu?0:.5;let t=Qt.createDynamicsCompressor();zi.connect(t),t.connect(Qt.destination);let e=Qt.createBuffer(1,Qt.sampleRate,Qt.sampleRate),i=e.getChannelData(0);for(let s=0;s<i.length;s++)i[s]=Math.random()*2-1;Hs=Qt.createBufferSource(),Hs.buffer=e,Hs.loop=!0,Hs.start();for(let s=0;s<3;s++){let r=Qt.createBiquadFilter(),a=Qt.createGain(),o=Qt.createOscillator(),l=Qt.createOscillator(),c=Qt.createGain();r.type="lowpass",r.Q.value=1.2,a.gain.value=0,o.type="sawtooth",l.type="square",c.gain.value=.35,o.connect(r),l.connect(c),c.connect(r),r.connect(a),a.connect(zi),o.start(),l.start(),nm.push({f:r,g:a,a:o,s:l})}im=Ku(1500,3),sm=Ku(500,.6),Gs=Ku(3400,.9),Qt.resume?.().catch(()=>{}),Hy()}var im,sm,Gs;function Ku(n,t){let e=Qt.createBiquadFilter(),i=Qt.createGain();return e.type="bandpass",e.frequency.value=n,e.Q.value=t,i.gain.value=0,Hs.connect(e),e.connect(i),i.connect(zi),{f:e,g:i}}function nh(n){Qu=n,Qt&&zi.gain.setTargetAtTime(n?0:.5,Qt.currentTime,.03)}function ih(n){n=Math.max(0,n);let t=Math.min(7,Math.floor(n/11)),e=t*11;return{n:t+1,rpm:t>=7?.55+Math.min(.45,(n-77)/14):(t?.5:.15)+(t?.5:.85)*(n-e)/11}}function sh(n){if(!Qt)return;let t=Qt.currentTime;for(let e=0;e<3;e++){let i=nm[e],s=n[e];if(!s){i.g.gain.setTargetAtTime(0,t,.08);continue}let r=62+ih(s.u).rpm*205;i.a.frequency.setTargetAtTime(r,t,.025),i.s.frequency.setTargetAtTime(r*.5,t,.025),i.f.frequency.setTargetAtTime(500+r*(s.gas?7:3),t,.05),i.g.gain.setTargetAtTime(s.vol*(s.gas?.15:.09),t,.05)}}function rh(n,t){if(!Qt)return;let e=Qt.currentTime;im.g.gain.setTargetAtTime(n*.16,e,.05),sm.g.gain.setTargetAtTime(Math.min(.09,t*.0011),e,.1)}function ta(){Qt&&(sh([]),rh(0,0))}function Xn(n=440,t=.16,e=.3,i="square"){if(!Qt)return;let s=Qt.createOscillator(),r=Qt.createGain(),a=Qt.currentTime;s.type=i,s.frequency.value=n,r.gain.setValueAtTime(e,a),r.gain.exponentialRampToValueAtTime(.001,a+t),s.connect(r),r.connect(zi),s.start(),s.stop(a+t)}function ah(n){if(!Qt)return;let t=Qt.createBiquadFilter(),e=Qt.createGain(),i=Qt.currentTime;t.type="lowpass",t.frequency.value=420,e.gain.setValueAtTime(Math.min(.8,n*.06),i),e.gain.exponentialRampToValueAtTime(.001,i+.22),Hs.connect(t),t.connect(e),e.connect(zi),setTimeout(()=>{Hs.disconnect(t),e.disconnect()},260)}function td(){[523,659,784,1047].forEach((n,t)=>setTimeout(()=>Xn(n,.3,.2,"triangle"),t*110))}function ea(n){Qt&&(n?Qt.suspend():Qt.resume())?.catch?.(()=>{})}function yo(n){Qt&&(Gs.g.gain.setTargetAtTime(Math.min(.32,n*.02),Qt.currentTime,.02),Gs.f.frequency.setTargetAtTime(2600+Math.min(2200,n*60),Qt.currentTime,.04))}function ed(){if(!Qt)return;let n=Qt.currentTime;Gs.g.gain.cancelScheduledValues(n),Gs.g.gain.setValueAtTime(.22,n),Gs.g.gain.exponentialRampToValueAtTime(.001,n+.07),Gs.g.gain.setValueAtTime(0,n+.08)}var zy=7680/148,ju=.5,_o=null,vo=[],hs,Kr,jr,Qr="off",rm=!0;async function Hy(){hs=Qt.createGain(),Kr=Qt.createGain(),jr=Qt.createGain(),Kr.gain.value=jr.gain.value=0,hs.gain.value=rm?1:0,Kr.connect(hs),jr.connect(hs),hs.connect(zi);try{_o=await Promise.all(["theme-calm.mp3","theme-drive.mp3"].map(async t=>{let e=await(await fetch(t)).arrayBuffer();return new Promise((i,s)=>Qt.decodeAudioData(e,i,s))}))}catch{return}let n=Qr;Qr="off",Gi(n)}function Gy(){for(let t of vo)try{t.stop()}catch{}let n=Qt.currentTime+.03;vo=_o.map((t,e)=>{let i=Qt.createBufferSource();return i.buffer=t,i.loop=!0,i.loopStart=ju,i.loopEnd=ju+zy,i.connect(e?jr:Kr),i.start(n,ju),i})}function Gi(n){if(n===Qr)return;let t=Qr;if(Qr=n,!Qt||!_o)return;let e=Qt.currentTime,i=(o,l,c)=>{o.gain.cancelScheduledValues(e),o.gain.setTargetAtTime(l,e,c)};(n==="menu"&&t!=="race"&&t!=="last"&&t!=="results"||n==="race"&&t!=="last"||!vo.length)&&Gy();let[s,r,a]={off:[0,0,.2],menu:[.62,0,.5],grid:[0,0,.5],race:[.3,.42,.02],last:[.33,.48,.1],results:[.6,.25,.6]}[n];i(Kr,s,a),i(jr,r,a);for(let o of vo)o.playbackRate.setTargetAtTime(n==="last"?1.075:1,e,.25)}function oh(n){rm=n,Qt&&hs&&hs.gain.setTargetAtTime(n?1:0,Qt.currentTime,.08)}var Vy=()=>({ready:!!_o,mode:Qr,state:Qt?.state,calm:Kr?.gain.value,drive:jr?.gain.value,rate:vo[0]?.playbackRate.value,length:_o?.[0].duration,bus:hs,A:Qt});var id={};function rd(n,t){if(!id[t]){let e=document.createElement("canvas");e.width=e.height=96;let i=e.getContext("2d"),s=i.createImageData(96,96),r=parseInt(t.slice(1),16);for(let a=0;a<s.data.length;a+=4)s.data[a]=r>>16,s.data[a+1]=r>>8&255,s.data[a+2]=r&255,s.data[a+3]=Math.random()<.16?70:190+Math.random()*65;i.putImageData(s,0,0),id[t]=e}return n.createPattern(id[t],"repeat")}var Mo=(n,t,e)=>{n.beginPath(),t.forEach((i,s)=>s?n.lineTo(i[0],i[1]):n.moveTo(i[0],i[1])),e&&n.closePath()};function ia(){let n="http://www.w3.org/2000/svg",t=document.createElementNS(n,"svg"),e=document.createElementNS(n,"use");return e.setAttribute("href","#car"),t.setAttribute("class","car"),t.setAttribute("viewBox","0 0 86 40"),t.setAttribute("aria-hidden","true"),t.append(e),t}var na=new Map;function ch(n){if(!na.has(n.id)){let t=bi(n.pts,n.flip,n.start||0);na.set(n.id,t.ok?t.track:null),na.size>60&&na.delete(na.keys().next().value)}return na.get(n.id)}function lm(n,t,e,{color:i="#ffffff",w:s=4,full:r=!0,u:a=1,trace:o}={}){let l=t.n,c=[];for(let h=0;h<l;h+=2)c.push(e(h));if(n.save(),n.lineJoin=n.lineCap="round",r&&t.bridges){n.lineWidth=s*3,n.strokeStyle="rgba(255,255,255,.2)";for(let h=0;h<l;h++)t.h[h]>4&&(Mo(n,[e(h),e((h+1)%l)]),n.stroke())}n.strokeStyle=rd(n,i),n.lineWidth=s,Mo(n,c,!0),n.stroke(),o&&(n.strokeStyle="#ffd21f",n.lineWidth=s*.6,Mo(n,o),n.stroke());let u=h=>{let f=e((h-2+l)%l),g=e((h+2)%l),v=Math.hypot(g[0]-f[0],g[1]-f[1])||1;return[(g[0]-f[0])/v,(g[1]-f[1])/v]},d=(h,f,g,v)=>{let x=e(h),p=u(h);n.strokeStyle=v,n.lineWidth=g,n.lineCap="butt",n.beginPath(),n.moveTo(x[0]-p[1]*f,x[1]+p[0]*f),n.lineTo(x[0]+p[1]*f,x[1]-p[0]*f),n.stroke()};if(d(0,s*2.6,Math.max(3,s*1.3),"#ffd21f"),r){n.textAlign="center",n.textBaseline="middle";let h=e(0),f=u(0),g=[h[0]+f[1]*25*a,h[1]-f[0]*25*a];n.lineCap="round",n.strokeStyle="#ffd21f",n.lineWidth=2.5*a,n.beginPath(),n.moveTo(g[0]-f[0]*15*a,g[1]-f[1]*15*a),n.lineTo(g[0]+f[0]*15*a,g[1]+f[1]*15*a);for(let x of[-1,1])n.moveTo(g[0]+f[0]*15*a,g[1]+f[1]*15*a),n.lineTo(g[0]+f[0]*7*a-f[1]*6*a*x,g[1]+f[1]*7*a+f[0]*6*a*x);n.stroke();let v=t.cn.map(([x,p])=>{let m=e(x),S=u(x),y=24*a*-p;return[m[0]-S[1]*y,m[1]+S[0]*y]}).concat([g]);n.font=`600 ${15*a}px "Barlow Condensed",sans-serif`;for(let[x,p]of[[Math.round(l/3),"S1"],[Math.round(l*2/3),"S2"],[t.trap,"Trap"]]){let m=e(x),S=u(x);d(x,9*a,2*a,"#ffffff"),n.fillStyle="#cfe0ff";let y=T=>[m[0]+S[1]*T*a,m[1]-S[0]*T*a],w=T=>Math.min(...v.map(C=>Math.hypot(C[0]-T[0],C[1]-T[1]))),M=y(22),_=y(-22),b=w(M)>26*a||w(M)>=w(_)?M:_;n.fillText(p,b[0],b[1])}n.font=`700 ${16*a}px "Barlow Condensed",sans-serif`,t.cn.forEach(([x,p],m)=>{let S=e(x),y=u(x),w=24*a*-p,M=S[0]-y[1]*w,_=S[1]+y[0]*w;n.beginPath(),n.arc(M,_,12*a,0,7),n.fillStyle="#ffffff",n.fill(),n.fillStyle="#0c2a6b",n.fillText(m+1,M,_+a)})}n.restore()}function Wy(n,t,e,i){let s=1e9,r=1e9,a=-1e9,o=-1e9;for(let c=0;c<n.n;c++)s=Math.min(s,n.x[c]),a=Math.max(a,n.x[c]),r=Math.min(r,n.z[c]),o=Math.max(o,n.z[c]);let l=Math.min((t-i*2)/(a-s),(e-i*2)/(o-r));return{k:l,x:t/2-(s+a)/2*l,y:e/2-(r+o)/2*l}}function sa(n,t,e={}){let i=n.getBoundingClientRect(),s=e.size?1:Math.min(2,devicePixelRatio||1),r=e.size?e.size[0]:i.width,a=e.size?e.size[1]:i.height;if(r<4||a<4)return;n.width=r*s,n.height=a*s;let o=n.getContext("2d");o.scale(s,s);let l=e.u||Math.max(.62,Math.min(1.05,a/420)),c=Wy(t,r,a,e.full===!1?r*.07:46*l);lm(o,t,u=>[t.x[u]*c.k+c.x,t.z[u]*c.k+c.y],{u:l,w:e.full===!1?Math.max(2.5,r/62):5*l,...e,trace:e.trace?.map(u=>[u[0]*c.k+c.x,u[1]*c.k+c.y])})}function ad(n,t){if(n.length<3)return n;let e=new Uint8Array(n.length);e[0]=e[n.length-1]=1;let i=[[0,n.length-1]];for(;i.length;){let[s,r]=i.pop(),[a,o]=n[s],l=n[r][0]-a,c=n[r][1]-o,u=Math.hypot(l,c),d=t,h=-1;for(let f=s+1;f<r;f++){let g=u?Math.abs((n[f][0]-a)*c-(n[f][1]-o)*l)/u:Math.hypot(n[f][0]-a,n[f][1]-o);g>d&&(d=g,h=f)}h>0&&(e[h]=1,i.push([s,h],[h,r]))}return n.filter((s,r)=>e[r])}var lh=class{constructor(t,e){this.cv=t,this.onChange=e,this.color="#ffffff",this.past=[],this.blank();let i=null,s="",r=o=>{let l=t.getBoundingClientRect();return[o.clientX-l.left,o.clientY-l.top]},a=(o,l,c)=>Math.hypot(o[0]-l[0],o[1]-l[1])<c;t.addEventListener("pointerdown",o=>{if(i!==null||this.anim)return;o.preventDefault(),i=o.pointerId;try{t.setPointerCapture(i)}catch{}let l=r(o);if(this.res?.ok&&a(l,this.pt(0),30)){s="start",this.save();return}this.save(),s="draw",this.open&&a(l,this.raw[this.raw.length-1],34)?this.res=null:(this.blank(),this.raw=[l]),this.tip=l,this.read(!0),this.live=!0,this.open=!1,this.tell()}),t.addEventListener("pointermove",o=>{if(o.pointerId===i){if(s==="start"){let l=r(o),c=this.res.track,u=0,d=1e9;for(let v=0;v<c.n;v++){let x=this.pt(v),p=Math.hypot(x[0]-l[0],x[1]-l[1]);p<d&&(d=p,u=v)}let f=this.start+u/c.n;f>.5&&(f-=1),f<-.5&&(f+=1);let g=bi(this.pts,this.flip,f);g.ok&&g.track.startOk?(this.start=f,this.res=g,this.note=""):this.note="The start line needs a flat, straight bit of track.",this.tell();return}for(let l of o.getCoalescedEvents?.().length?o.getCoalescedEvents():[o]){let c=r(l),u=this.raw[this.raw.length-1],d=[u[0]+(c[0]-u[0])*.55,u[1]+(c[1]-u[1])*.55],h=Math.hypot(d[0]-u[0],d[1]-u[1]);this.tip=c,h>1.4&&(this.raw.push(d),yo(h*1.8),clearTimeout(this.hush),this.hush=setTimeout(()=>yo(0),60))}this.queue(),o.timeStamp-(this.readAt||0)>80&&(this.readAt=o.timeStamp,this.read())}});for(let o of["pointerup","pointercancel"])t.addEventListener(o,l=>{l.pointerId===i&&(i=null,this.live=!1,yo(0),s==="draw"&&(this.raw.length>1&&this.tip&&this.raw.push(this.tip),this.tip=null,this.read(),this.finish(!1)))});addEventListener("resize",()=>{document.body.dataset.screen==="draw"&&(this.size(),this.frame())}),t.addEventListener("keydown",o=>{let l=o.shiftKey?40:10,c={ArrowLeft:[-l,0],ArrowRight:[l,0],ArrowUp:[0,-l],ArrowDown:[0,l]}[o.key];if(this.cur||(this.cur=[this.w/2,this.h/2]),c)this.cur=[Math.max(0,Math.min(this.w,this.cur[0]+c[0])),Math.max(0,Math.min(this.h,this.cur[1]+c[1]))];else if(o.key===" ")this.keys||(this.save(),this.blank(),this.keys=[]),this.keys.push(this.cur.slice()),this.raw=Xy(this.keys);else if(o.key==="Enter"&&this.keys?.length>3)this.finish(!0),this.keys=null;else return;o.preventDefault(),this.paint()})}blank(){this.raw=[],this.res=null,this.pts=null,this.flip=!1,this.start=0,this.live=!1,this.open=!1,this.note="",this.keys=null,this.info=null,this.marks=[],this.rings=[],this.home=!1,this.view=null,this.anim=this.mix=null}get k(){return 1e3/Math.max(this.w,this.h)}read(t){let e=this.k,i=this.info=Kp(this.raw.map(c=>[c[0]*e,c[1]*e])),s=performance.now(),r=(c,u,d)=>Math.hypot(c.x-u.x,c.y-u.y)>d;i.corners.forEach((c,u)=>{let d=this.marks[u];d?Object.assign(d,c):(this.marks.push({...c,t:s}),!t&&this.live&&Xn(520+Math.min(12,u)*35,.07,.1,"triangle"))}),this.marks.length=i.corners.length;let a=null,o=i.crossings.map(c=>{let u=this.rings.find(d=>!r(d,c,30));return u||(a=c),{...c,t:u?u.t:s}});this.rings=o,a&&!t&&this.live&&Xn(a.bridge?392:220,.16,.14,"triangle");let l=this.live&&this.canClose();a&&(this.said=s),l?this.note="Let go to close the loop.":a?this.note=a.bridge?"The line crosses itself here. It becomes a bridge.":"The line crosses itself here. This crossing will be untangled.":this.live&&(this.home||s-(this.said||0)>2600)&&(this.note=""),this.home=l,this.tell()}span(){let t=0;for(let e=1;e<this.raw.length;e++)t+=Math.hypot(this.raw[e][0]-this.raw[e-1][0],this.raw[e][1]-this.raw[e-1][1]);return t}canClose(){let t=this.span();if(t*this.k<200||this.raw.length<8)return!1;let e=this.raw[0],i=this.live&&this.tip||this.raw[this.raw.length-1];return Math.hypot(e[0]-i[0],e[1]-i[1])<Math.min(60,Math.max(30,t*.07))}save(){this.past.push({raw:this.raw.slice(),res:this.res,pts:this.pts,flip:this.flip,start:this.start,open:this.open,view:this.view}),this.past.length>30&&this.past.shift()}undo(){let t=this.past.pop();t&&(this.blank(),Object.assign(this,t,{raw:t.raw.slice()}),this.open?(this.read(!0),this.note="Keep going from the ring, or close the loop."):this.res&&(this.note=this.res.ok?om(this.res.notes):this.res.msg),this.tell())}clear(){!this.raw.length&&!this.pts||(this.save(),this.blank(),this.note="Cleared. Undo brings it back.",this.tell())}load(t){this.blank(),this.pts=t.pts,this.flip=t.flip,this.start=t.start||0,this.raw=[],this.check()}size(){let t=Math.min(2,devicePixelRatio||1),e=this.cv.getBoundingClientRect();this.cv.width=e.width*t,this.cv.height=e.height*t,this.g=this.cv.getContext("2d"),this.g.setTransform(t,0,0,t,0,0),this.w=e.width,this.h=e.height,this.paint()}queue(){this.q||(this.q=!0,requestAnimationFrame(()=>{this.q=!1,this.paint()}))}tell(){this.paint(),this.onChange(this)}finish(t){let e=this.raw[0],i=this.raw.length>1?this.span():0;if(this.raw.length<8||i*this.k<160){let c=this.past.pop();return this.blank(),c&&Object.assign(this,c),this.note="Draw a bigger loop.",this.tell()}let s=-1;if(!t){let c=Math.min(46,Math.max(24,i*.05));for(let u=Math.floor(this.raw.length*.7);u<this.raw.length;u++){let d=Math.hypot(this.raw[u][0]-e[0],this.raw[u][1]-e[1]);d<c&&(c=d,s=u)}if(s<0&&!this.canClose())return this.open=!0,this.note="Keep going from the ring, or close the loop.",this.tell()}let r=s>0?this.raw.slice(0,s+1):this.raw,a=this.keys?r:jp(r),o=a.slice(r.length);this.open=!1,this.raw=r,this.marks=this.info?.corners.length?this.marks:[],this.note="";let l=()=>{this.raw=a;let c=this.k,u=a.map(f=>[f[0]*c,f[1]*c]),d=1.1,h=ad(u,d);for(;h.length>360;)h=ad(u,d*=1.5);this.pts=h.map(f=>[Math.round(f[0]),Math.round(f[1])]),this.flip=!1,this.start=0,this.check(),this.res.ok&&(Xn(660,.18,.16,"triangle"),this.morph(a))};if(!o.length||sd())return l();this.play(180,c=>{this.raw=r.concat(o.slice(0,Math.ceil(c*o.length)))},l),this.onChange(this)}play(t,e,i){let s=performance.now(),r=this.anim={},a=()=>{if(this.anim!==r)return;let o=Math.min(1,(performance.now()-s)/t);e(o),o>=1?(this.anim=null,i?.(),this.paint()):(this.paint(),requestAnimationFrame(a))};a()}morph(t){if(sd())return;let e=240,i=this.res.track,s=am(Array.from({length:i.n},(l,c)=>this.pt(c)),e),r=am(t,e),a=1e18,o=r;for(let l of[r,r.slice().reverse()])for(let c=0;c<e;c+=4){let u=0;for(let d=0;d<e;d+=6){let h=l[(d+c)%e],f=s[d];u+=(h[0]-f[0])**2+(h[1]-f[1])**2}u<a&&(a=u,o=l.map((d,h)=>l[(h+c)%e]))}this.play(420,l=>{let c=l*l*(3-2*l);this.mix=o.map((u,d)=>[u[0]+(s[d][0]-u[0])*c,u[1]+(s[d][1]-u[1])*c])},()=>{this.mix=null})}check(){this.anim=this.mix=null,this.res=bi(this.pts,this.flip,this.start),this.note=this.res.ok?om(this.res.notes):this.res.msg,this.marks=[],this.rings=[],this.view=null,this.tell(),this.frame()}frame(){if(this.view=null,!this.res?.ok||!this.room)return;let[t,e]=this.room(),i=34,s=this.res.track,r=1e9,a=1e9,o=-1e9,l=-1e9;for(let h=0;h<s.n;h+=2){let f=this.pt(h);r=Math.min(r,f[0]),o=Math.max(o,f[0]),a=Math.min(a,f[1]),l=Math.max(l,f[1])}if(r>i*.6&&o<this.w-i*.6&&a>t+14&&l<e-14)return this.paint();let c=Math.max(80,e-t-i*2),u=Math.min(1,(this.w-i*2)/(o-r),c/(l-a)),d=Math.max(i-r*u,Math.min(this.w-i-o*u,(r+o)/2*(1-u)));this.view=[u,d,Math.max(t+i-a*u,Math.min(e-i-l*u,(a+l)/2*(1-u)))],this.paint()}pt(t){let e=this.res.track,i=1e3/Math.max(this.w,this.h),s=this.res.map(e.x[t],e.z[t]),r=this.view||[1,0,0];return[s[0]/i*r[0]+r[1],s[1]/i*r[0]+r[2]]}paint(){let t=this.g;if(!t)return;t.clearRect(0,0,this.w,this.h),t.lineJoin=t.lineCap="round";let e=this.res,i=Math.max(.72,Math.min(1.1,this.h/620)),s=this.k;if(this.mix)t.strokeStyle=rd(t,"#ffffff"),t.lineWidth=5.5*i,Mo(t,this.mix,!0),t.stroke();else if(e?.ok){lm(t,e.track,a=>this.pt(a),{u:i,w:5.5*i});let r=this.pt(0);t.strokeStyle="rgba(255,210,31,.55)",t.lineWidth=2,t.setLineDash([5,5]),t.beginPath(),t.arc(r[0],r[1],26,0,7),t.stroke(),t.setLineDash([])}else if(this.raw.length){t.strokeStyle=rd(t,"#ffffff"),t.lineWidth=6,Mo(t,this.live&&this.tip?[...this.raw,this.tip]:this.raw,!!e),t.stroke();let r=this.raw[0],a=this.raw[this.raw.length-1],o=performance.now(),l=c=>{let u=Math.min(1,(o-c)/160);return u<1&&this.queue(),sd()?1:u*(2-u)};for(let c of this.rings){let u=c.x/s,d=c.y/s;t.strokeStyle=c.bridge?"#ffd21f":"#ffffff",t.lineWidth=2.5,t.setLineDash(c.bridge?[]:[5,5]),t.beginPath(),t.arc(u,d,20*i*(1.6-.6*l(c.t)),0,7),t.stroke(),t.setLineDash([])}if(t.textAlign="center",t.textBaseline="middle",this.marks.forEach((c,u)=>{let d=l(c.t),h=c.x/s+c.ox*24*i,f=c.y/s+c.oy*24*i;t.beginPath(),t.arc(h,f,12*i*d,0,7),t.fillStyle="#ffffff",t.fill(),t.font=`700 ${16*i*d}px "Barlow Condensed",sans-serif`,t.fillStyle="#0c2a6b",t.fillText(u+1,h,f+i)}),this.live||this.open){t.strokeStyle="#ffd21f",t.lineWidth=3;for(let c of this.open?[r,a]:[r])t.beginPath(),t.arc(c[0],c[1],this.home?24:15,0,7),this.home&&(t.fillStyle="rgba(255,210,31,.3)",t.fill()),t.stroke()}}if(this.keys)for(let r of this.keys)t.fillStyle="#ffd21f",t.beginPath(),t.arc(r[0],r[1],5,0,7),t.fill();if(this.cur&&document.activeElement===this.cv){let[r,a]=this.cur;t.strokeStyle="#ffd21f",t.lineWidth=2,t.beginPath(),t.moveTo(r-16,a),t.lineTo(r+16,a),t.moveTo(r,a-16),t.lineTo(r,a+16),t.stroke()}}},sd=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;function am(n,t){let e=n.length,i=[0];for(let a=0;a<e;a++){let o=n[a],l=n[(a+1)%e];i.push(i[a]+Math.hypot(l[0]-o[0],l[1]-o[1]))}let s=[],r=0;for(let a=0;a<t;a++){let o=i[e]*a/t;for(;i[r+1]<o;)r++;let l=(o-i[r])/(i[r+1]-i[r]||1),c=n[r],u=n[(r+1)%e];s.push([c[0]+(u[0]-c[0])*l,c[1]+(u[1]-c[1])*l])}return s}function om(n){let t=[],e=n.untangled.length,i=n.eased;return n.bridges&&t.push(`The line crosses itself, so there ${n.bridges>1?`are ${n.bridges} bridges`:"is a bridge"}.`),e&&t.push(`${e>1?`${e} crossings`:"One crossing"} had no room for a bridge and ${e>1?"were":"was"} untangled.`),i.length&&t.push(i.length===1?`Corner ${i[0]} was too tight for a car, so it is wider.`:"The tightest corners were too tight for a car, so they are wider."),n.scaled&&t.push(n.scaled>0?"The loop was short, so it is scaled up.":"The loop was long for one lap, so it is scaled down."),t.slice(0,2).join(" ")}function Xy(n){if(n.length<3)return n;let t=[],e=n.length;for(let i=0;i<e;i++)for(let s=0;s<1;s+=.1){let[r,a,o,l]=[-1,0,1,2].map(c=>n[(i+c+e)%e]);t.push([0,1].map(c=>.5*(2*a[c]+(o[c]-r[c])*s+(2*r[c]-5*a[c]+4*o[c]-l[c])*s*s+(3*a[c]-r[c]-3*o[c]+l[c])*s**3)))}return t}var qy=n=>btoa(unescape(encodeURIComponent(n))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),Yy=n=>decodeURIComponent(escape(atob(n.replace(/-/g,"+").replace(/_/g,"/"))));function cm(n,t,e){let i=t.pts,s=1.5;for(;i.length>110;)i=ad(t.pts,s*=1.4);let r=[],a=0,o=0;for(let l of i)r.push(l[0]-a,l[1]-o),[a,o]=l;return`${n}?c=${qy(JSON.stringify([1,t.name,t.env,t.flip?1:0,+(t.start||0).toFixed(4),r,e?[e.name,e.ms]:0]))}`}function hm(n){try{let[t,e,i,s,r,a,o]=JSON.parse(Yy(n));if(t!==1||!Array.isArray(a)||a.length<16)return null;let l=[],c=0,u=0;for(let d=0;d+1<a.length;d+=2)l.push([c+=+a[d],u+=+a[d+1]]);return bi(l,!!s,r).ok?{name:String(e),env:i,flip:!!s,start:r,pts:l,rec:o?{name:String(o[0]),ms:+o[1]}:null}:null}catch{return null}}function um(n,t,e,i){let s=i?1080:1200,r=i?1350:630;n.width=s,n.height=r;let a=n.getContext("2d"),o=(h,f,g,v,x=700,p="#fff",m="left")=>{a.font=`${x} ${v}px "Barlow Condensed",sans-serif`,a.fillStyle=p,a.textAlign=m,a.textBaseline="alphabetic",a.fillText(h,f,g,s-100)};a.fillStyle="#14409b",a.fillRect(0,0,s,r),a.strokeStyle="rgba(255,255,255,.09)",a.lineWidth=1;for(let h=0;h<s;h+=30)a.beginPath(),a.moveTo(h,0),a.lineTo(h,r),a.stroke();for(let h=0;h<r;h+=30)a.beginPath(),a.moveTo(0,h),a.lineTo(s,h),a.stroke();let l=document.createElement("canvas");sa(l,t,{size:[i?1e3:640,i?760:560],u:i?1.7:1.3,w:i?9:7}),a.drawImage(l,i?40:530,i?250:35),o("CHALK GP",50,78,40,800,"#ffd21f"),o(e.name,50,i?190:175,i?116:92,800);let d=i?1080:300;o(e.head,50,d,i?84:66,800,"#ffd21f"),e.lines.forEach((h,f)=>o(h,50,d+(i?62:48)*(f+1),i?46:36,600,"#dfe9ff"))}var dm={day:{top:"#2f6fb5",low:"#c4dcea",grass:"#6d8250",grass2:"#5c7343",road:"#74767b",sun:"#fff1d6",sunI:3.4,hemi:"#bcd6f2",gnd:"#77705a",hemiI:1.55,dir:[-.55,.62,.35],hill:["#6f8f86","#9ab6c0"],fog:[240,1700],cloud:"#ffffff",cloudO:.95,lit:0,sea:"#2f7f97",exp:1.02},sunset:{top:"#38568f",low:"#f3c59c",grass:"#7d8242",grass2:"#6b7038",road:"#767679",sun:"#ffb878",sunI:4,hemi:"#d3cdd2",gnd:"#8a7a68",hemiI:1.9,dir:[-.8,.3,.5],hill:["#7c6f82","#c29a8f"],fog:[200,1450],cloud:"#ffd8bd",cloudO:.9,lit:.7,sea:"#5f7f92",exp:1.05},overcast:{top:"#8a99a6",low:"#c9d0d3",grass:"#647558",grass2:"#56664b",road:"#5c6066",sun:"#e8eef2",sunI:1.1,hemi:"#d3dde4",gnd:"#6f6f64",hemiI:2.5,dir:[-.3,.85,.3],hill:["#7d8d8c","#a6b1b4"],fog:[130,1e3],cloud:"#e4e9ec",cloudO:.8,lit:.35,sea:"#5d7a85",exp:1},dusk:{top:"#131c40",low:"#7b6a9c",grass:"#3f5a4c",grass2:"#364d42",road:"#6a6e7c",sun:"#a5b4f5",sunI:1.5,hemi:"#a3abc9",gnd:"#555a66",hemiI:2.2,dir:[.5,.55,-.5],hill:["#363d63","#574f80"],fog:[150,1200],cloud:"#81759f",cloudO:.7,lit:1.6,sea:"#2a3f66",exp:1.15}},$y=[["NORRVIK TYRES","#10243f","#ffffff"],["Pemba Coffee","#6b2f1a","#ffe9c9"],["HALDEN","#ffffff","#c8202f"],["Kestrel Air","#0f6d8c","#ffffff"],["BRIGHTWELL OIL","#ffd21f","#1b1b1f"],["orla radio","#5b2a86","#ffffff"],["Volta Foods","#1f7a4d","#ffffff"],["CHALK GP","#123a8c","#ffffff"]],de=n=>{let t=new Zt(n);return[t.r,t.g,t.b]};function Zy(n){let t=(n|0)%2147483646+1;return()=>(t=t*16807%2147483647)/2147483647}function ii(n,t,e){let i=document.createElement("canvas");return i.width=n,i.height=t,e(i.getContext("2d"),n,t),i}function si(n,t=!0,e=4){let i=new Ni(n);return i.colorSpace=nn,t&&(i.wrapS=i.wrapT=Tr),i.anisotropy=e,i}var Ve=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}tri(t,e,i,s,r,a,o,l){this.p.push(...t,...e,...i);for(let c=0;c<3;c++)this.n.push(...s),this.c.push(...r);this.u.push(...a,...o,...l)}quad(t,e,i,s,r,a,o){if(!o){let l=e[0]-t[0],c=e[1]-t[1],u=e[2]-t[2],d=s[0]-t[0],h=s[1]-t[1],f=s[2]-t[2];o=[c*f-u*h,u*d-l*f,l*h-c*d];let g=Math.hypot(...o)||1;o=o.map(v=>v/g)}a||(a=[[0,0],[1,0],[1,1],[0,1]]),this.tri(t,e,s,o,r,a[0],a[1],a[3]),this.tri(e,i,s,o,r,a[1],a[2],a[3])}box(t,e,i,s,r,a,o,l){let c=new Ye(s,r,a);c.translate(t,e,i),l&&c.applyMatrix4(l),this.add(c,o)}add(t,e){t=t.index?t.toNonIndexed():t;let i=t.attributes.position.array,s=t.attributes.normal.array,r=t.attributes.uv?.array;for(let a=0;a<i.length;a++)this.p.push(i[a]),this.n.push(s[a]);for(let a=0;a<i.length/3;a++)this.c.push(...e),this.u.push(r?r[a*2]:0,r?r[a*2+1]:0)}done(){let t=new ke;return t.setAttribute("position",new xe(this.p,3)),t.setAttribute("normal",new xe(this.n,3)),t.setAttribute("color",new xe(this.c,3)),t.setAttribute("uv",new xe(this.u,2)),this.p=this.n=this.c=this.u=null,t.computeBoundingSphere(),t}};function od(n,t,e){let i={...dm[t.time]||dm.day},s=t.env||"country",r=Zy(n.len*7+n.n),a=n.n,o=new As,l=e==="high",c=e==="low";o.fog=new Aa(i.low,i.fog[0],i.fog[1]);let u=(E,O,q)=>(E=(E+a)%a,[n.x[E]-n.tz[E]*O,n.h[E]+q,n.z[E]+n.tx[E]*O]),d=new Float32Array(a);for(let E=0;E<a;E++){let O=0;for(let q=-3;q<3;q++){let Z=(E+q+a)%a,J=(Z+1)%a;O+=n.tx[Z]*n.tz[J]-n.tz[Z]*n.tx[J]}d[E]=O/(6*n.ds)}let h=(E,O,q=3)=>{let Z=1e9;for(let J=0;J<a;J+=q){let ot=n.x[J]-E,tt=n.z[J]-O,Mt=ot*ot+tt*tt;Mt<Z&&(Z=Mt)}return Math.sqrt(Z)};s==="coast"&&(i.grass2="#8a8654"),s==="forest"&&(i.grass="#5d7540",i.grass2="#4c6236"),s==="hills"&&(i.grass="#74804f",i.grass2="#7f7a60"),t.time==="dusk"&&(i.grass="#3f5a4c",i.grass2="#364d42");let f=c?256:512,g=si(ii(f,f*2,(E,O,q)=>{E.fillStyle="#d6d6d6",E.fillRect(0,0,O,q);for(let Z=0;Z<O*60;Z++){let J=140+Math.random()*115|0;E.fillStyle=`rgba(${J},${J},${J},.5)`,E.fillRect(Math.random()*O,Math.random()*q,1.5,1.5)}for(let Z=0;Z<5;Z++)E.fillStyle=`rgba(${Z&1?0:255},${Z&1?0:255},${Z&1?0:255},.05)`,E.fillRect(Math.random()*O*.7,Math.random()*q*.8,O*(.2+Math.random()*.4),q*(.06+Math.random()*.2));E.strokeStyle="rgba(20,20,22,.4)",E.lineWidth=O/230;for(let Z=0;Z<4;Z++){E.beginPath();let J=Math.random()*O,ot=Math.random()*q;E.moveTo(J,ot);for(let tt=0;tt<9;tt++)E.lineTo(J+=(Math.random()-.5)*O*.13,ot+=(Math.random()-.3)*q*.05);E.stroke()}E.fillStyle="rgba(0,0,0,.2)",E.fillRect(O*.498,0,O*.006,q)}),!0,c?2:8),v=si(ii(64,256,(E,O,q)=>{let Z=E.createImageData(O,q);for(let J=0;J<q;J++)for(let ot=0;ot<O;ot++){let tt=ot/O,Mt=Math.exp(-(((tt-.3)/.11)**2))+Math.exp(-(((tt-.7)/.11)**2)),pt=(J*O+ot)*4;Z.data[pt]=Z.data[pt+1]=Z.data[pt+2]=14,Z.data[pt+3]=Math.min(150,Mt*105*(.75+Math.random()*.5)+34*Math.sin(Math.PI*tt))}E.putImageData(Z,0,0)})),x=si(ii(256,256,(E,O)=>{E.fillStyle="#f2f2f2",E.fillRect(0,0,O,O);for(let q=0;q<5200;q++){let Z=195+Math.random()*60|0;E.fillStyle=`rgba(${Z},${Z},${Z-12},.6)`,E.fillRect(Math.random()*O,Math.random()*O,1.5,2+Math.random()*4)}}),!0,c?2:4),p=si(ii(64,256,(E,O,q)=>{let Z=E.createImageData(O,q);for(let J=0;J<q;J++)for(let ot=0;ot<O;ot++){let tt=Math.min(ot,O-1-ot)/O,Mt=Math.min(1,tt*7)*(Math.random()<.2?.12:.6+Math.random()*.4),pt=(J*O+ot)*4;Z.data[pt]=Z.data[pt+1]=Z.data[pt+2]=255,Z.data[pt+3]=Mt*235}E.putImageData(Z,0,0)})),m=new Ve,S=new Ve,y=new Ve,w=new Ve,M=de("#eceae4"),_=de("#7d7f85"),b=de("#a9a8a2"),T=de("#f3f1ea"),C=de(t.color===7?"#ff6b5e":ze[t.color]||"#ff6b5e"),I=de(i.grass),U=de(i.road),L=de("#5f6066"),k=de("#"+new Zt(i.grass).lerp(new Zt(i.grass2),.75).getHexString()),V=de(t.time==="dusk"?"#6d6a68":"#b8a37c"),it=de("#a7adb3"),K=de("#6d7379"),dt=de("#c4242f"),st=s==="town",lt=new Uint8Array(a);for(let E=0;E<a;E++)if(n.h[E]>4){for(let O=0;O<a;O++)if(n.h[E]-n.h[O]>4&&(n.x[E]-n.x[O])**2+(n.z[E]-n.z[O])**2<260){lt[E]=1;break}}let wt=[0,1,0],Ot=6.5-.32;for(let E=0;E<a;E++){let O=(E+1)%a,q=E*n.ds/9,Z=(E+1)*n.ds/9,J=(Mt,pt,Xt,se,De,Fe,zn,Me,qe,an,Ie,He)=>Mt.quad(u(E,pt,Xt),u(E,Fe,zn),u(O,Me,qe),u(O,se,De),an,Ie,He);J(m,-Ot,0,-Ot,0,0,0,0,0,U,[[0,q],[.5,q],[.5,Z],[0,Z]],wt),J(m,0,0,0,0,Ot,0,Ot,0,U,[[.5,q],[1,q],[1,Z],[.5,Z]],wt);let ot=Math.abs(d[E])>1/120||Math.abs(d[(E+4)%a])>1/120,tt=E&1?T:dt;for(let Mt of[-1,1]){let pt=Mt>0?n.lr[E]:n.ll[E],Xt=Mt>0?n.lr[O]:n.ll[O],se=(Oe,oi,ys,Ms,Yn,ha,Pd,Ld,Dd,Nd,rr,Ud)=>Mt>0?J(Oe,oi,ys,Ms,Yn,ha,Pd,Ld,Dd,Nd,rr,Ud):J(Oe,-ha,Pd,-Ld,Dd,-oi,ys,-Ms,Yn,Nd,rr&&[rr[1],rr[0],rr[3],rr[2]],Ud);se(y,Ot,0,Ot,0,6.5-.1,0,6.5-.1,0,M,null,wt);let De=6.5+.75;if(se(y,6.5-.1,0,6.5-.1,0,De,ot?.06:0,De,ot?.06:0,ot?tt:U,null,wt),pt>De+.05||Xt>De+.05){let Oe=u(E,Mt*De,0),oi=u(E,Mt*pt,0),ys=u(O,Mt*Xt,0),Ms=u(O,Mt*De,0),Yn=ha=>[ha[0]/14,ha[2]/14];se(S,De,0,De,0,pt,0,Xt,0,n.h[E]>.8?_:st?b:Math.abs(d[E])>1/95&&(d[E]>0?Mt<0:Mt>0)?V:E>>2&1?I:k,[Yn(Oe),Yn(oi),Yn(ys),Yn(Ms)],wt)}let Fe=.85,zn=st||n.h[E]>.5||n.h[O]>.5;if(zn){let Oe=ot&&!st?E>>1&1?M:dt:b;se(y,pt,0,Xt,0,pt,Fe,Xt,Fe,Oe),se(y,pt,Fe,Xt,Fe,pt+.35,Fe,Xt+.35,Fe,M,null,wt)}else if(se(y,pt,.34,Xt,.34,pt-.07,.47,Xt-.07,.47,K),se(y,pt-.07,.47,Xt-.07,.47,pt,.58,Xt,.58,it),se(y,pt,.58,Xt,.58,pt-.07,.71,Xt-.07,.71,K),se(y,pt-.07,.71,Xt-.07,.71,pt,.84,Xt,.84,it),se(y,pt,.84,Xt,.84,pt+.05,.3,Xt+.05,.3,K),E%2===0){let Oe=u(E,Mt*(pt+.14),.45);y.box(Oe[0],Oe[1],Oe[2],.12,.95,.12,K)}let Me=E*n.ds,qe=Me<90||Me>n.len-130;if(!c&&!(lt[E]||lt[O])&&(st||qe)){let Oe=pt+.3,oi=Xt+.3,ys=E*n.ds/2.4,Ms=(E+1)*n.ds/2.4;if(se(w,Oe,.8,oi,.8,Oe,3.6,oi,3.6,[1,1,1],[[ys,0],[ys,1],[Ms,1],[Ms,0]]),E%3===0){let Yn=u(E,Mt*Oe,1.9);y.box(Yn[0],Yn[1],Yn[2],.1,3.7,.1,K)}}let an=lt[E]||lt[O],Ie=an?-1.3:-n.h[E]-.1,He=an?-1.3:-n.h[O]-.1;(zn||an)&&se(y,pt+.35,Fe,Xt+.35,Fe,pt+.35,Ie,Xt+.35,He,b)}if((lt[E]||lt[O])&&J(y,n.lr[E]+.35,-1.3,n.lr[O]+.35,-1.3,-n.ll[E]-.35,-1.3,-n.ll[O]-.35,-1.3,L),lt[E]!==lt[O]){let Mt=lt[E]?O:E,pt=u(Mt,-n.ll[Mt]-.35,-1.3),Xt=u(Mt,n.lr[Mt]+.35,-1.3),se=[Xt[0],-.1,Xt[2]],De=[pt[0],-.1,pt[2]];y.quad(pt,Xt,se,De,b),y.quad(Xt,pt,De,se,b)}}let ee=new Ve;for(let E=0;E<2;E++)for(let O=0;O<12;O++){let q=Ot*2/12,Z=-Ot+O*q,J=E*.7,ot=(tt,Mt)=>{let pt=u(0,tt,.02);return[pt[0]+n.tx[0]*Mt,pt[1],pt[2]+n.tz[0]*Mt]};ee.quad(ot(Z,J),ot(Z+q,J),ot(Z+q,J+.7),ot(Z,J+.7),O+E&1?M:de("#2a2b30"),null,wt)}for(let E=0;E<10;E++){let O=9+E*8-3,q=(Math.round(-O/n.ds)%a+a)%a,Z=E%2?2.6:-2.6,J=(ot,tt)=>{let Mt=u(q,Z+ot,.02);return[Mt[0]+n.tx[q]*tt,Mt[1],Mt[2]+n.tz[q]*tt]};ee.quad(J(-1.3,0),J(1.3,0),J(1.3,.16),J(-1.3,.16),M,null,wt);for(let ot of[-1.3,1.14])ee.quad(J(ot,-1.3),J(ot+.16,-1.3),J(ot+.16,0),J(ot,0),M,null,wt)}let ht=new Ve;for(let E=0;E<a;E++){let O=(E+1)%a,q=1.75,Z=[1,1,1],J=ot=>Math.max(-6.5+2.1,Math.min(6.5-2.1,n.line[ot]));ht.quad(u(E,J(E)-q,.012),u(E,J(E)+q,.012),u(O,J(O)+q,.012),u(O,J(O)-q,.012),Z,[[0,E*.12],[1,E*.12],[1,E*.12+.12],[0,E*.12+.12]],wt)}let X=new Ve,$=de("#ffffff"),Y=de("#ff3048");for(let E=0;E<a;E++){let O=(E+1)%a,q=.13;!n.brake[E]&&E%4>1||X.quad(u(E,n.line[E]-q,.02),u(E,n.line[E]+q,.02),u(O,n.line[O]+q,.02),u(O,n.line[O]-q,.02),n.brake[E]?Y:$,[[0,E*.4],[1,E*.4],[1,E*.4+.4],[0,E*.4+.4]],wt)}let W=1e9,nt=1e9,xt=-1e9,yt=-1e9;for(let E=0;E<a;E++)W=Math.min(W,n.x[E]),xt=Math.max(xt,n.x[E]),nt=Math.min(nt,n.z[E]),yt=Math.max(yt,n.z[E]);let Rt=(W+xt)/2,Kt=(nt+yt)/2,N=new mn(4200,4200,70,70);N.rotateX(-Math.PI/2),N.translate(Rt,-.07,Kt);{let E=N.attributes.position,O=N.attributes.uv,q=new Float32Array(E.count*3),Z=new Zt(i.grass),J=new Zt(i.grass2),ot=new Zt;for(let tt=0;tt<E.count;tt++){let Mt=E.getX(tt),pt=E.getZ(tt);O.setXY(tt,Mt/14,pt/14),ot.lerpColors(Z,J,.5+.5*Math.sin(Mt*.013+Math.sin(pt*.009)*2)*Math.cos(pt*.011)),ot.toArray(q,tt*3)}N.setAttribute("color",new sn(q,3))}let H=E=>new rn({vertexColors:!0,...E}),rt=H({map:x}),gt=H(),St=H({polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Wt=(E,O,q)=>{let Z=new Le(E,O);return Z.matrixAutoUpdate=!1,l&&(Z.receiveShadow=!0,Z.castShadow=!!q),o.add(Z),Z};if(Wt(N,rt),Wt(m.done(),H({map:g})),Wt(S.done(),rt),Wt(y.done(),gt),Wt(ee.done(),St).renderOrder=2,Wt(ht.done(),new rn({map:v,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),w.p.length){let E=si(ii(64,64,(q,Z)=>{q.clearRect(0,0,Z,Z),q.strokeStyle="rgba(196,203,209,.5)",q.lineWidth=1.2;for(let J=-64;J<128;J+=16)q.beginPath(),q.moveTo(J,0),q.lineTo(J+64,64),q.moveTo(J+64,0),q.lineTo(J,64),q.stroke();q.fillStyle="rgba(190,198,205,.9)",q.fillRect(0,0,64,3)}),!0,4),O=Wt(w.done(),new rn({map:E,transparent:!0,depthWrite:!1,side:cn}));O.receiveShadow=!1,O.renderOrder=6}let $t=Wt(X.done(),new pn({opacity:.62,vertexColors:!0,map:p,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));$t.renderOrder=2,$t.visible=t.showLine!==!1;let he=new Ya(i.sun,i.sunI),oe=new G(...i.dir).normalize();if(he.position.copy(oe).multiplyScalar(120),o.add(he,he.target),o.add(new Wa(i.hemi,i.gnd,i.hemiI)),l){he.castShadow=!0,he.shadow.mapSize.set(2048,2048);let E=he.shadow.camera;E.left=E.bottom=-65,E.right=E.top=65,E.near=1,E.far=320,he.shadow.bias=-6e-4,he.shadow.normalBias=.05}let Re=new Le(new Fi(2600,24,14),new wn({side:ln,depthWrite:!1,fog:!1,uniforms:{a:{value:new Zt(i.top)},b:{value:new Zt(i.low)},s:{value:oe},k:{value:new Zt(i.sun)}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 a,b,s,k;varying vec3 d;void main(){vec3 n=normalize(d);float h=max(n.y,0.);vec3 c=mix(b,a,pow(min(h*1.7,1.),.62));float q=max(dot(n,s),0.);c+=k*(pow(q,900.)*1.5+pow(q,14.)*.16);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));Re.renderOrder=-10,o.add(Re);let F=new Ve;i.hill.forEach((E,O)=>{let q=de(E),Z=1500+O*420,J=s==="hills"?200:120,ot=s==="hills"?3.2:s==="coast"?.55:1,tt=Mt=>ot*(40+O*70+62*Math.sin(Mt*3+O*2)*Math.sin(Mt*5+O)+34*Math.sin(Mt*11+O*4)+(s==="hills"?26:14)*Math.abs(Math.sin(Mt*23)));for(let Mt=0;Mt<J;Mt++){let pt=Mt/J*6.2832,Xt=(Mt+1)/J*6.2832,se=(De,Fe)=>[Math.cos(De)*Z,Fe,Math.sin(De)*Z];F.quad(se(pt,-20),se(Xt,-20),se(Xt,tt(Xt)),se(pt,tt(pt)),q,null,wt)}});let le=new Le(F.done(),new pn({vertexColors:!0,fog:!1,side:cn}));o.add(le),le.renderOrder=-8;let Te=si(ii(256,128,(E,O,q)=>{for(let Z=0;Z<70;Z++){let J=40+Math.random()*176,ot=82-Math.random()*46*(1-Math.abs(J-128)/105),tt=7+Math.random()*20,Mt=E.createRadialGradient(J,ot,0,J,ot,tt),pt=200+Math.max(0,82-ot)*1.2|0;Mt.addColorStop(0,`rgba(${pt},${pt},${pt},.34)`),Mt.addColorStop(1,"rgba(255,255,255,0)"),E.fillStyle=Mt,E.fillRect(0,0,O,q)}}),!1),Ae=new Ve;for(let E=0;E<(t.time==="overcast"?30:17);E++){let O=r()*6.283,q=1900,Z=260+r()*r()*900,J=260+r()*420,ot=J*(.2+r()*.12),tt=[Math.cos(O)*q,Z,Math.sin(O)*q],Mt=[-Math.sin(O)*J,0,Math.cos(O)*J];Ae.quad([tt[0]-Mt[0],Z-ot,tt[2]-Mt[2]],[tt[0]+Mt[0],Z-ot,tt[2]+Mt[2]],[tt[0]+Mt[0],Z+ot,tt[2]+Mt[2]],[tt[0]-Mt[0],Z+ot,tt[2]-Mt[2]],[1,1,1])}let At=new Le(Ae.done(),new pn({map:Te,color:i.cloud,transparent:!0,depthWrite:!1,fog:!1,side:cn,opacity:i.cloudO}));At.renderOrder=-9,o.add(At);let be=new me,jt=new on,te=new G,P=new G,A=new G(0,1,0),j=new Zt,_t=(E,O,q,Z)=>{if(!q.length)return null;let J=new Di(E,O,q.length);return q.forEach((ot,tt)=>{J.setMatrixAt(tt,be.compose(te.set(ot.x,ot.y||0,ot.z),jt.setFromAxisAngle(A,ot.r||0),P.set(ot.s||1,ot.sy||ot.s||1,ot.sz||ot.s||1))),ot.c&&J.setColorAt(tt,j.set(ot.c))}),J.computeBoundingSphere(),l&&(J.castShadow=Z,J.receiveShadow=!1),J.matrixAutoUpdate=!1,o.add(J),J},mt=de("#5b4636"),Tt=new Ve,Ct=new Ve,ut=(E,O,q)=>{let Z=E.p,J=E.c;for(let ot=0;ot<Z.length;ot+=3)if(J[ot]>.99){let tt=.42+.58*Math.max(0,Math.min(1,(Z[ot+1]-O)/(q-O)));J[ot]=J[ot+1]=J[ot+2]=tt}return E},ft=(E,O,q,Z,J=1)=>{let ot=new Is(E,J),tt=ot.attributes.position;for(let pt=0;pt<tt.count;pt++){let Xt=tt.getX(pt),se=tt.getY(pt),De=tt.getZ(pt),Fe=1+.16*Math.sin(Xt*5.1+O*3)*Math.cos(se*4.3+Z)+.1*Math.sin(De*7+q);tt.setXYZ(pt,Xt*Fe,se*Fe*.86,De*Fe)}let Mt=ot.attributes.normal;for(let pt=0;pt<tt.count;pt++){let Xt=Math.hypot(tt.getX(pt),tt.getY(pt),tt.getZ(pt))||1;Mt.setXYZ(pt,tt.getX(pt)/Xt,tt.getY(pt)/Xt,tt.getZ(pt)/Xt)}return ot.translate(O,q,Z)};Tt.add(new Wn(.16,.3,1.8,5).translate(0,.9,0),mt);for(let[E,O,q]of[[2,2.7,2.7],[1.7,2.6,4.2],[1.3,2.4,5.7],[.85,2.3,7.1]].slice(c?1:0))Tt.add(new Nr(E,O,8,1,!0).translate(0,q,0),[1,1,1]);ut(Tt,1.2,8),Ct.add(new Wn(.18,.36,2.6,6).translate(0,1.3,0),mt);for(let E of[[1.9,0,4.1,0],[1.45,1.35,3.5,.5],[1.4,-1.2,3.7,.7],[1.35,.2,3.5,-1.3],[1.35,.3,5.4,.2]].slice(0,c?3:5))Ct.add(ft(...E),[1,1,1]);ut(Ct,2.1,6.2);let It={country:1,town:.55,forest:1.9,coast:.5,hills:.95}[s],zt=[[],[]],B=(c?210:l?620:400)*It|0,ct=t.time==="dusk"?["#35574f","#2f4d4c","#40625a","#3a5a4a"]:t.time==="sunset"?["#7d7a3c","#6d7038","#94803f","#5f6a38"]:s==="forest"?["#3f6237","#34552f","#4d6d3c","#3c5a3a"]:["#567a37","#4a6d33","#688a40","#3f6233"],vt=yt+74,Et=[],Dt=s==="forest"?-1.5:-.1;for(let E=0;E<12e3&&zt[0].length+zt[1].length<B;E++){let O=W-170+r()*(xt-W+340),q=nt-170+r()*(yt-nt+340),Z=r()<.62;if(Z){let tt=r()*a|0,Mt=r()<.5?-1:1,pt=u(tt,Mt*((Mt>0?n.lr[tt]:n.ll[tt])+7+r()*r()*60),0);O=pt[0],q=pt[2]}if(s==="coast"&&q>vt-26||!Z&&Math.sin(O*.021+2)+Math.sin(q*.024+1)+Math.sin((O+q)*.012)<Dt+r()*.8||h(O,q)<18.5)continue;let ot=s==="forest"||s==="hills"?r()<.82:Math.sin(O*.006)+Math.cos(q*.007)>.7;zt[ot?0:1].push({x:O,z:q,r:r()*6.28,s:.85+r()*.8,c:ct[r()*4|0]})}let Nt=(E,O,q)=>zt.forEach((Z,J)=>{zt[J]=Z.filter(ot=>(ot.x-E)**2+(ot.z-O)**2>q*q)}),ie=ii(128,128,(E,O)=>{E.fillStyle="#fff",E.fillRect(0,0,O,O);for(let q=0;q<3;q++)for(let Z=0;Z<3;Z++)E.fillStyle="#4b5a70",E.fillRect(15+Z*39,12+q*40,20,25),E.fillStyle="#e9e6dc",E.fillRect(12+Z*39,37+q*40,26,3)}),bt=ii(128,128,(E,O)=>{E.fillStyle="#000",E.fillRect(0,0,O,O),E.fillStyle="#ffce7a",[[0,0],[2,0],[1,1],[2,1],[0,2]].forEach(([q,Z])=>E.fillRect(15+q*39,12+Z*40,20,25))}),ue={country:16,town:120,forest:5,coast:34,hills:10}[s]*(c?.5:1),Vt=[];for(let E=0;E<4e3&&Vt.length<ue;E++){let O=r()*a|0,q=r()<.5?-1:1,Z=q>0?n.lr[O]:n.ll[O],J=s==="town"?Z+9+r()*5:34+r()*26,ot=u(O,q*J,0),tt=7+r()*4;s==="town"&&(O*n.ds<70||O*n.ds>n.len-110)||s==="coast"&&ot[2]>vt-20||h(ot[0],ot[2])<(s==="town"?Z+6.5:30)||Vt.some(Mt=>(Mt.x-ot[0])**2+(Mt.z-ot[2])**2<150)||(Vt.push({x:ot[0],z:ot[2],r:Math.atan2(n.tx[O],n.tz[O]),s:tt,sy:s==="town"?8+r()*6:5+r()*4,sz:tt+2,c:(s==="coast"?["#eae6da","#f0ece2","#dfe3e2","#e9dcc6"]:["#cdb893","#bd8f76","#cfc6b3","#a9907a","#c9ad78","#b7a99a"])[r()*4|0]}),Nt(ot[0],ot[2],9))}let Ut=new Ye(1,1,1).translate(0,.5,0),pe=new Nr(.82,.5,4,1).rotateY(Math.PI/4).translate(0,.25,0);_t(Ut,new rn({map:si(ie,!1),emissive:"#ffffff",emissiveMap:si(bt,!1),emissiveIntensity:i.lit}),Vt,!0),_t(pe,new rn({flatShading:!0}),Vt.map(E=>({...E,y:E.sy,sy:6,c:["#8e4636","#7a3f35","#54565c"][E.s*7%3|0]})),!0);let Pe=new Ve,Sn=[],No=de("#9fa2a4"),Cn=de("#4c535c"),xh=de("#d5d9dc"),Qs=(E,O,q)=>{let Z=Math.max(n.lr[E],n.ll[E]);if(n.h[E]>.3)return;let J=u(E,O*(Z+10),0);if(h(J[0],J[2])<15)return;let ot=u(E,O*(Z+19),0);if(h(ot[0],ot[2])<21)return;let tt=new me().makeRotationY(Math.atan2(O*-n.tz[E],O*n.tx[E])).setPosition(...u(E,O*(Z+3),0)),Mt=new G;for(let pt=0;pt<6;pt++){Pe.box(0,.7+pt*.75,pt*1.5,q,1.4+pt*1.5>0?.75:0,1.6,No,tt);for(let Xt=0;Xt<q/.85;Xt++)r()<(c?.4:.78)&&(Mt.set(-q/2+.5+Xt*.85,1.05+pt*.75,pt*1.5).applyMatrix4(tt),Sn.push({x:Mt.x,y:Mt.y,z:Mt.z,r:Math.atan2(O*-n.tz[E],O*n.tx[E]),s:.9+r()*.25,c:["#b3282e","#d8dadb","#28406e","#d9a520","#2e2f34","#e2e0d6","#7b8a94","#c8622d"][r()*8|0]}))}Pe.box(0,2.2,9.4,q,4.4,.3,Cn,tt),Pe.box(0,9,5,q+2,.3,11,xh,tt);for(let pt=0;pt<=4;pt++)Pe.box(-q/2+pt*q/4,5.6,9.4,.3,6.8,.3,Cn,tt);Nt(J[0],J[2],q*.7+6)};Qs((a-Math.round(26/n.ds))%a,-1,58),Qs((a-Math.round(30/n.ds))%a,1,40);{let E=[...n.v.keys()].sort((q,Z)=>n.v[q]-n.v[Z]),O=[0];for(let q of E){if(O.length>4)break;O.some(Z=>Math.min(Math.abs(Z-q),a-Math.abs(Z-q))*n.ds<160)||(O.push(q),Qs((q+a-12)%a,d[q]>0?-1:1,30))}}Pe.p.length&&Wt(Pe.done(),gt,!0);let tr=new Ve;tr.box(0,.4,0,.5,.8,.35,[1,1,1]),tr.add(new Is(.2,0).translate(0,1,0),de("#e8b48c"));let ri={value:0},er=H();er.onBeforeCompile=E=>{E.uniforms.uT=ri,E.vertexShader=`uniform float uT;
`+E.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y+=max(0.,sin(uT*7.+instanceMatrix[3][0]*1.7+instanceMatrix[3][2]))*.22;`)},_t(tr.done(),er,Sn,!1);let wi=new Ve,_s=Math.max(n.ll[0],n.lr[0])+.9,Bn=new me().makeRotationY(Math.atan2(n.tx[0],n.tz[0])).setPosition(...u(0,0,0)),ai=7;for(let E of[-1,1])wi.box(E*_s,3.9,ai,.5,7.8,.5,Cn,Bn);for(let E of[7.2,8.9])for(let O of[-.45,.45])wi.box(0,E,ai+O,_s*2+.5,.14,.14,Cn,Bn);for(let E=0;E<_s;E++){let O=-_s+1+E*2;wi.box(O,8.05,ai,.1,1.7,.1,Cn,Bn),wi.add(new Ye(.09,2.55,.09).rotateZ(E&1?.87:-.87).translate(O+1,8.05,ai-.45).applyMatrix4(Bn),Cn)}wi.box(0,6.1,ai-.05,6.4,.9,.35,de("#22242b"),Bn),Wt(wi.done(),gt,!0);let Yi=new Le(new mn(9.5,1.5),new pn({map:si(ii(1024,134,(E,O,q)=>{E.fillStyle="#123a8c",E.fillRect(0,0,O,q),E.fillStyle="#ffffff",E.font='700 104px "Barlow Condensed",sans-serif',E.textAlign="center",E.textBaseline="middle",E.fillText(t.name,O/2,q/2+8,O-60)}),!1)}));Yi.applyMatrix4(new me().makeRotationY(Math.PI)),Yi.position.set(0,8.05,ai-.56),Yi.updateMatrix(),Yi.applyMatrix4(Bn),o.add(Yi);let kn=new Di(new Cs(.36,16).rotateY(Math.PI),new pn,5);for(let E=0;E<5;E++)kn.setMatrixAt(E,be.makeTranslation((E-2)*-1.15,6.1,ai-.26).premultiply(Bn)),kn.setColorAt(E,j.set("#3b1d22"));o.add(kn),kn.computeBoundingSphere();let Ei=new Ve,vs=de("#1f2a36"),$i=de("#d9dcdd"),ca=de("#123a8c"),nr=(E,O,q)=>new me().makeRotationY(Math.atan2(O*-n.tz[E],O*n.tx[E])).setPosition(...u(E,O*q,0)),ir=(a-Math.round(14/n.ds))%a;for(let E of[84,60,36]){let O=n.lr[ir]+12;if(![-.5,-.25,0,.25,.5].every(ot=>{let tt=new G(ot*E,0,6).applyMatrix4(nr(ir,1,O));return h(tt.x,tt.z,1)>n.lr[ir]+5})||s==="none")continue;let Z=nr(ir,1,O),J=(...ot)=>Ei.box(...ot,Z);J(0,2,5,E,4,10,$i),J(0,5.6,5.4,E-2,3.2,9,vs),J(0,7.5,4.6,E+3,.5,12.5,$i),J(0,4.1,-.6,E,.3,2.4,ca);for(let ot=0;ot<E/6-1;ot++){let tt=-E/2+6+ot*6;J(tt,1.6,-.03,4.2,3,.2,vs),J(tt+3,5.6,.85,.25,3.2,.2,$i)}J(-E/2+6,10,6,8,5,7,$i),J(-E/2+6,10.8,6,8.3,2,7.3,vs),J(-E/2+6,12.8,6,9.2,.4,8.2,ca);for(let ot=0;ot<E/9;ot++)J(-E/2+5+ot*9,.7,-7.5,1.6,1.4,.5,ot&1?ca:$i);{let ot=new G(0,0,5).applyMatrix4(Z);Nt(ot.x,ot.z,E*.56+4)}break}let sr=[];if(s==="town"||t.time==="dusk")for(let E=6;E<a;E+=Math.round(42/n.ds)){let O=(E/14|0)&1?1:-1,q=(O>0?n.lr[E]:n.ll[E])+.9,Z=nr(E,O,q);n.h[E]>.3||(Ei.box(0,3.6,0,.16,7.2,.16,Cn,Z),Ei.box(0,7.2,-1.1,.14,.12,2.4,Cn,Z),sr.push(new G(0,7.1,-2.1).applyMatrix4(Z)))}let R=[],z=de("#e0661f"),at=[];for(let[E,O]of n.cn){let q=O>0?-1:1;if(Math.abs(d[E])<1/85||n.h[E]>.3)continue;for(let tt=-7;tt<=7;tt++){let Mt=(E+tt+a)%a,pt=(q>0?n.lr[Mt]:n.ll[Mt])-.42;if(!(pt<6.5+1.6))for(let Xt=0;Xt<3;Xt++){let se=u(Mt,q*pt,.02+Xt*.27);R.push({x:se[0],y:se[1],z:se[2],c:tt+8>>1&1?"#26272b":Xt===1?"#c4242f":"#e6e4de"},{x:se[0]+n.tx[Mt]*1.1,y:se[1],z:se[2]+n.tz[Mt]*1.1,c:tt+8>>1&1?"#26272b":Xt===1?"#c4242f":"#e6e4de"})}}let Z=(E+11)%a,J=(q>0?n.lr[Z]:n.ll[Z])+2.4,ot=nr(Z,q,J);h(...[0,2].map(tt=>u(Z,q*J,0)[tt]),1)>6.5+3&&n.h[Z]<.3&&(Ei.box(0,1.2,0,2.2,2.4,1.8,z,ot),Ei.box(0,1.6,-.92,1.5,.8,.05,vs,ot))}if(R.length&&_t(new Wn(.42,.42,.26,9).translate(0,.13,0),new rn,R,!0),Ei.p.length&&Wt(Ei.done(),gt,!0),sr.length&&i.lit>.5){let E=new ke().setFromPoints(sr),O=si(ii(64,64,(Z,J)=>{let ot=Z.createRadialGradient(32,32,0,32,32,32);ot.addColorStop(0,"rgba(255,240,205,1)"),ot.addColorStop(.2,"rgba(255,214,140,.6)"),ot.addColorStop(1,"rgba(255,200,120,0)"),Z.fillStyle=ot,Z.fillRect(0,0,J,J)}),!1),q=new Rs(E,new Dr({map:O,size:6,transparent:!0,depthWrite:!1,blending:$a}));q.renderOrder=7,o.add(q)}let Q=t.cars.filter(E=>!E.bot).concat(t.cars.filter(E=>E.bot)).slice(0,5),et=16,Lt=si(ii(c?512:1024,c?1024:2048,(E,O,q)=>{let Z=q/et;for(let J=0;J<et;J++){let ot=J*Z;if(J>=13){E.fillStyle="#f2f0ea",E.fillRect(0,ot,O,Z),E.fillStyle="#17181c",E.font=`800 ${Z*.95}px "Barlow Condensed",sans-serif`,E.textAlign="center",E.textBaseline="middle",E.fillText(["150","100","50"][J-13],O/8,ot+Z*.56,O/4-10);continue}let tt=J<8?$y[J]:[Q[(J-8)%Q.length].name.toUpperCase(),ze[Q[(J-8)%Q.length].color],"#17181c"];E.fillStyle=tt[1],E.fillRect(0,ot,O,Z),E.fillStyle=tt[2],E.font=`800 ${Z*.74}px "Barlow Condensed",sans-serif`,E.textAlign="center",E.textBaseline="middle",E.fillText(tt[0],O/2,ot+Z*.55,O-40)}}),!1,8),Gt=new Ve,Pt=(E,O,q,Z,J=1)=>{let ot=new mn(O,q).applyMatrix4(Z),tt=ot.attributes.uv;for(let Mt=0;Mt<4;Mt++)tt.setXY(Mt,tt.getX(Mt)*J,1-(E+1-tt.getY(Mt))/et);Gt.add(ot,[1,1,1])},Bt=(E,O,q)=>{E=(E+a)%a;let Z=(O>0?n.lr[E]:n.ll[E])+.55,J=u(E,O*Z,0);n.h[E]>.3||h(J[0],J[2],1)<Z-1.2||Pt(q,7.6,.95,new me().makeRotationY(Math.atan2(O*-n.tz[E],O*n.tx[E])+Math.PI).setPosition(J[0],1.36,J[2]))},Yt=Math.round(8/n.ds),ne=r()*8|0;for(let E=-10;E<9;E++)Bt(E*Yt,-1,(ne+(E+10>>1))%8),Math.abs(E)>5&&Bt(E*Yt,1,(ne+E+12)%13);for(let[E,O]of n.cn)for(let q=-3;q<=3;q++)Bt(E+6+q*Yt,O>0?-1:1,(ne+E+(q>>1)+9)%13);for(let E=0;E<a;E++)if(n.brake[E]&&!n.brake[(E+1)%a]){let O=E;for(;n.brake[(O-1+a)%a]&&E-O<80;)O--;if(n.v[(O+a)%a]-n.v[E]<16)continue;[150,100,50].forEach((q,Z)=>{let J=((E-Math.round(q/n.ds))%a+a)%a,ot=1,tt=n.lr[J]-.5,Mt=u(J,ot*tt,0),pt=new me().makeRotationY(Math.atan2(n.tx[J],n.tz[J])+Math.PI).setPosition(Mt[0],Mt[1]+1.55,Mt[2]);Pt(13+Z,1.5,1.05,pt,.25)})}if(Gt.p.length){let E=new Le(Gt.done(),new rn({map:Lt,side:cn}));E.matrixAutoUpdate=!1,E.receiveShadow=l,o.add(E)}if(s==="coast"){let E=new Le(new mn(4200,46).rotateX(-Math.PI/2).translate(Rt,-.045,vt+6),new rn({color:t.time==="dusk"?"#6f6d70":"#cdb98c",map:x}));E.geometry.attributes.uv.array.forEach((Z,J,ot)=>{ot[J]=Z*(J&1?3:280)});let O=new Le(new mn(4200,2e3).rotateX(-Math.PI/2).translate(Rt,-.03,vt+1024),new Ha({color:i.sea,shininess:90,specular:"#9fb4bd"}));o.add(E,O);let q=new Ve;for(let Z=0;Z<9;Z++){let J=W-120+r()*(xt-W+240),ot=vt+90+r()*240,tt=new me().makeRotationY(r()*6).setPosition(J,0,ot);q.box(0,.5,0,2.2,1.2,7,M,tt),q.box(0,5,0,.15,9,.15,Cn,tt);let Mt=new G(0,1.4,.3).applyMatrix4(tt),pt=new G(0,9,.2).applyMatrix4(tt),Xt=new G(0,1.4,3.4).applyMatrix4(tt);for(let se of[[Mt,pt,Xt],[Mt,Xt,pt]])q.tri(...se.map(De=>De.toArray()),[0,.4,.9],de("#f3efe4"),[0,0],[0,0],[0,0])}Wt(q.done(),gt)}if(s==="hills"||s==="coast"){let E=[];for(let O=0;O<900&&E.length<(c?40:110);O++){let q=W-140+r()*(xt-W+280),Z=nt-140+r()*(yt-nt+280);if(h(q,Z)<21||s==="coast"&&Math.abs(Z-vt)>22)continue;let J=.8+r()*r()*(s==="hills"?7:2.5);E.push({x:q,z:Z,y:J*.2,r:r()*6,s:J,sy:J*(.6+r()*.5),sz:J,c:["#86827a","#77756f","#97917f"][r()*3|0]})}_t(new Is(1,0),new rn({flatShading:!0}),E,!0)}if(s==="country"){let E=[];for(let O=0;O<400&&E.length<34;O++){let q=W-60+r()*(xt-W+120),Z=nt-60+r()*(yt-nt+120);h(q,Z)<26||E.push({x:q,z:Z,r:r()*6,c:"#c9ad62"})}_t(new Wn(.75,.75,1.3,12).rotateZ(Math.PI/2).translate(0,.75,0),new rn,E,!0)}zt.forEach((E,O)=>_t((O?Ct:Tt).done(),H(),E,!0));let ye=-1;return{scene:o,sun:he,pal:i,aid:$t,follow(E,O){if(Re.position.set(O.position.x,0,O.position.z),le.position.set(O.position.x*.9,0,O.position.z*.9),At.position.copy(Re.position),l){let q=.0634765625,Z=Math.round(E.x/q)*q,J=Math.round(E.z/q)*q;he.target.position.set(Z,E.y,J),he.position.set(Z+oe.x*150,E.y+oe.y*150,J+oe.z*150)}},time(E){ri.value=E},lights(E){if(E!==ye){ye=E;for(let O=0;O<5;O++)kn.setColorAt(O,j.set(E===9?"#46f08c":O<E?"#ff2a3c":"#3b1d22"));kn.instanceColor.needsUpdate=!0}},shadows(E){he.castShadow=E&&l},dispose(){o.traverse(E=>{if(E.geometry?.dispose(),E.material){for(let O of["map","emissiveMap"])E.material[O]?.dispose();E.material.dispose()}E.shadow?.map?.dispose(),E.isInstancedMesh&&E.dispose()})}}}function bo(n,t=14,e=.62,i=0){let s=[],r=[];n.forEach(([l,c,u,d])=>{for(let h=0;h<t;h++){let f=h/t*Math.PI*2,g=Math.cos(f),v=Math.sin(f);s.push(i+Math.sign(g)*Math.abs(g)**e*c,(u+d)/2+Math.sign(v)*Math.abs(v)**e*(d-u)/2,l)}});for(let l=0;l<n.length-1;l++)for(let c=0;c<t;c++){let u=l*t+c,d=l*t+(c+1)%t,h=u+t,f=d+t;r.push(u,d,h,d,f,h)}let a=(l,c)=>{let u=n[l],d=s.length/3;s.push(i,(u[2]+u[3])/2,u[0]);for(let h=0;h<t;h++){let f=l*t+h,g=l*t+(h+1)%t;c?r.push(d,g,f):r.push(d,f,g)}};a(0,!0),a(n.length-1,!1);let o=new ke;return o.setAttribute("position",new xe(s,3)),o.setIndex(r),o.computeVertexNormals(),o}var pm=[["c","w","c","w"],["w","c","c","k"],["k","c","c","k"],["c","c","k","w"],["w","w","c","c"],["c","k","w","c"]];function fm(n,t,e){let i=new Ve,s={c:de(n),w:de("#eeece6"),k:de("#1c1e23")},[r,a,o,l]=pm[t%6].map(g=>s[g]),c=s.c,u=de("#17181c"),d=de("#23252b"),h=de("#6f747c"),f=e?10:18;i.add(bo([[1,.3,.19,.58],[1.5,.235,.22,.51],[2,.175,.25,.42],[2.35,.13,.26,.36],[2.58,.085,.27,.33]],f,.7),r),i.add(bo([[-1.98,.13,.3,.5],[-1.6,.27,.2,.7],[-.9,.41,.14,.82],[-.35,.42,.13,.74],[.1,.4,.13,.68],[.55,.35,.15,.645],[1.02,.3,.19,.58]],f,.66),a),i.add(bo([[-1.98,.035,.55,.66],[-1.4,.1,.58,.92],[-.85,.17,.6,1.1],[-.55,.185,.62,1.17],[-.44,.15,.74,1.14]],f,.75),l),i.add(bo([[-.47,.115,.86,1.09],[-.42,.1,.88,1.07]],10),u),i.box(0,1.02,-1.3,.025,.36,.9,l);for(let g of[-1,1]){i.add(bo([[-1.75,.05,.17,.3],[-1.3,.17,.15,.43],[-.8,.27,.13,.55],[-.2,.33,.13,.63],[.2,.31,.17,.63],[.34,.25,.24,.6]],f-4,.6,g*.58),o),i.box(g*.6,.43,.35,.38,.2,.03,u),i.box(g*.6,.655,-.15,.3,.02,.4,u),i.box(g*.8,.2,.55,.03,.28,.5,d),i.box(g*.87,.09,-.2,.05,.06,2.7,c),i.add(new Ye(.2,.11,.09).rotateY(g*-.12).translate(g*.63,.8,.5),r),i.box(g*.63,.8,.452,.17,.085,.01,de("#8fa3b5")),i.box(g*.47,.75,.5,.22,.025,.04,d);for(let[v,x,p]of[[1.62,.22,.4],[-1.5,.24,.46]])for(let[m,S]of[[.26,x],[-.26,x],[.18,p],[-.18,p]]){let y=new me().makeRotationY(g*(m>0?-.3:.3)).setPosition(g*.46,S,v+m*.55);i.box(0,0,0,.66,.03,.055,d,y)}i.box(g*.96,.24,2.36,.025,.26,.6,c),i.box(g*.9,.3,2.22,.2,.025,.24,c),i.add(new Ye(.035,.82,.66).translate(g*.7,.78,-2.17),u),i.box(g*.722,.98,-2.17,.012,.32,.6,c)}i.box(0,.095,-.3,1.72,.04,3.1,d),i.add(new Ye(1.3,.03,.62).rotateX(.42).translate(0,.24,-2.02),d);for(let g of[-.45,-.15,.15,.45])i.box(g,.22,-2.05,.025,.22,.55,u);i.box(0,.15,2.5,1.9,.03,.28,c),i.add(new Ye(1.84,.022,.17).rotateX(.24).translate(0,.21,2.33),s.w),i.add(new Ye(1.8,.022,.15).rotateX(.42).translate(0,.28,2.18),c),i.add(new Ye(1.38,.045,.4).rotateX(-.12).translate(0,1.02,-2.12),c),i.add(new Ye(1.38,.035,.22).rotateX(-.62).translate(0,1.14,-2.35),s.w),i.box(0,.52,-2.16,1.34,.03,.24,d);for(let g of[-.11,.11])i.box(g,.76,-2.06,.035,.52,.2,u);i.add(new Wn(.075,.09,.34,10,1,!0).rotateX(Math.PI/2).translate(0,.58,-2.06),h),i.add(new Fi(.34,14,6,0,6.3,0,1.2).scale(.82,.28,1.35).translate(0,.62,.12),u),i.add(new Fi(.165,14,10).scale(1,1.05,1.12).translate(0,.84,-.1),t%2?s.w:c),i.add(new Fi(.17,12,6,0,6.3,1.25,.5).scale(1,1,1.12).translate(0,.85,-.095),de("#1a2434"));{let g=new ka(.33,.032,7,18,Math.PI);g.rotateX(-Math.PI/2),g.rotateY(Math.PI),g.scale(1,1,1.55),g.translate(0,.99,-.02),i.add(g,d),i.add(new Ye(.045,.36,.05).rotateX(-.5).translate(0,.84,.57),d);for(let v of[-1,1])i.add(new Ye(.05,.3,.1).rotateX(.35).translate(v*.33,.86,-.08),d)}return i.done()}function Jy(n){let t=n?16:26,e=new Ve,i=de("#1b1c1f"),s=de("#8d939b"),r=de("#303339"),a=[[.6,-.5],[.93,-.5],[.985,-.44],[1,-.34],[1,.34],[.985,.44],[.93,.5],[.6,.5]];e.add(new Ba(a.map(o=>new qt(...o)),t).rotateZ(-Math.PI/2),i);for(let o of[-1,1]){e.add(new Ur(.74,.8,t).rotateY(o*Math.PI/2).translate(o*.505,0,0),de("#ffd21f")),e.add(new Cs(.6,t).rotateY(o*Math.PI/2).translate(o*.3,0,0),r),e.add(new Ur(.52,.61,t).rotateY(o*Math.PI/2).translate(o*.49,0,0),s);for(let l=0;l<(n?5:9);l++)e.add(new Ye(.05,.56,.1).translate(o*.43,.3,0).rotateX(l/(n?5:9)*6.2832),s);e.add(new Wn(.13,.13,.1,8).rotateZ(Math.PI/2).translate(o*.46,0,0),r)}return e.done()}function Ky(n,t,e,i){let s=e?256:512,r=document.createElement("canvas");r.width=s,r.height=s/2;let a=r.getContext("2d"),o=s/2,l=(v,x,p,m,S,y)=>{a.fillStyle=y,a.font=`800 ${x}px "Barlow Condensed",sans-serif`,a.fillText(v,p,m,S)};a.textAlign="center",a.textBaseline="middle",l("CHALK GP",o*.3,s*.5,o*.16,s*.94,"#17181c"),l(String(t),o*.56,s*.25,o*.67,s*.4,"#17181c"),l(String(t),o*.56,s*.75,o*.67,s*.4,"#ffffff");let c=new Ni(r);c.colorSpace=nn,c.anisotropy=4;let u=new Ve,d=(v,x,p,m,S)=>{let y=v.attributes.uv;for(let w=0;w<y.count;w++)y.setXY(w,x+(m-x)*y.getX(w),p+(S-p)*y.getY(w));u.add(v,[1,1,1])},h=pm[i%6];d(new mn(1.24,.2).rotateY(Math.PI).rotateX(.95).translate(0,1.158,-2.363),0,.68,1,1);let f=h[0]==="k"?[.5,1]:[0,.5],g=h[3]==="k"?[.5,1]:[0,.5];d(new mn(.3,.34).rotateX(-Math.PI/2+.13).rotateY(Math.PI).translate(0,.572,1.32),f[0],0,f[1],.64);for(let v of[-1,1])d(new mn(.42,.3).rotateY(v*Math.PI/2).translate(v*.024,1.03,-1.27),g[0],0,g[1],.64);return new Le(u.done(),new rn({map:c,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}))}function jy(n,t){let e=document.createElement("canvas");e.width=256,e.height=56;let i=e.getContext("2d");i.font='700 38px "Barlow Condensed",sans-serif';let s=Math.min(240,i.measureText(n).width+30);i.fillStyle="rgba(11,30,74,.88)",i.fillRect(128-s/2,4,s,44),i.fillStyle=ze[t],i.fillRect(128-s/2,44,s,6),i.textAlign="center",i.textBaseline="middle",i.fillText(n,128,28,226);let r=new Ni(e);r.colorSpace=nn;let a=new Pa(new Lr({map:r,depthWrite:!1,transparent:!0,fog:!1}));return a.renderOrder=20,a}var So=class{constructor(t,e,i,s,r){this.scene=t,this.tier=i;let a=e.length,o=i==="high",l=i==="low",c=l?new rn({vertexColors:!0}):new za({vertexColors:!0,roughness:.32,metalness:.12,envMap:r,envMapIntensity:.62});this.mat=c,this.items=new Map,this.lampOn=new pn({color:"#ff2a3c"}),this.lampOff=new pn({color:"#5a1a22"});let u=new Ye(.16,.16,.05);e.forEach((p,m)=>{let S=new di,y=new di,w=new Le(fm(ze[p.color],p.slot,l),c),M=new Le(u,this.lampOff);M.position.set(0,.34,-2.08),w.castShadow=o,w.receiveShadow=o,y.add(w,M,Ky(p,p.id%99+1,l,p.slot)),S.add(y),S.rotation.order="YXZ";let _=jy(p.name,p.color);t.add(S,_),this.items.set(p.id,{k:m,root:S,shell:y,lamp:M,tag:_,spin:0,roll:0,pitch:0,u:0,last:[null,null]})}),this.wheels=new Di(Jy(l),new rn({vertexColors:!0}),a*4),this.wheels.frustumCulled=!1,this.wheels.castShadow=o,t.add(this.wheels);let d=document.createElement("canvas");d.width=d.height=64;let h=d.getContext("2d");h.filter="none";let f=h.createRadialGradient(32,32,4,32,32,32);f.addColorStop(0,"rgba(0,0,0,.62)"),f.addColorStop(.6,"rgba(0,0,0,.42)"),f.addColorStop(1,"rgba(0,0,0,0)"),h.fillStyle=f,h.fillRect(0,0,64,64),this.blob=new Di(new mn(2.7,6).rotateX(-Math.PI/2),new pn({map:new Ni(d),transparent:!0,depthWrite:!1,opacity:o?.55:.95,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),a),this.blob.frustumCulled=!1,this.blob.renderOrder=4,t.add(this.blob),this.sn=i==="low"?300:1100,this.si=0,this.sp=new Float32Array(this.sn*12);let g=new ke;this.sa=new sn(this.sp,3).setUsage(ro),g.setAttribute("position",this.sa);let v=[];for(let p=0;p<this.sn;p++)v.push(p*4,p*4+1,p*4+2,p*4+1,p*4+3,p*4+2);g.setIndex(v),this.skids=new Le(g,new pn({color:"#17181c",transparent:!0,opacity:.42,depthWrite:!1,side:cn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.skids.frustumCulled=!1,this.skids.renderOrder=3,t.add(this.skids),this.dn=i==="low"?50:150,this.di=0,this.dp=new Float32Array(this.dn*3).fill(-99),this.dd=new Float32Array(this.dn*4),this.dv=new Float32Array(this.dn*3);let x=new ke;this.pa=new sn(this.dp,3).setUsage(ro),this.qa=new sn(this.dd,4).setUsage(ro),x.setAttribute("position",this.pa),x.setAttribute("data",this.qa),this.uS={value:500},this.dust=new Rs(x,new wn({transparent:!0,depthWrite:!1,uniforms:{s:this.uS},vertexShader:"attribute vec4 data;varying vec4 v;uniform float s;void main(){v=data;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(220.,s*(1.+(1.-data.a)*2.4)/max(.5,-p.z));}",fragmentShader:`varying vec4 v;void main(){float d=length(gl_PointCoord-.5)*2.;float a=v.a*(1.-smoothstep(.2,1.,d))*.42;if(a<.01)discard;gl_FragColor=vec4(v.rgb,a);
#include <colorspace_fragment>
}`})),this.dust.frustumCulled=!1,this.dust.renderOrder=8,t.add(this.dust),this.cSmoke=de("#eeeae4"),this.cDust=de(s.grass),this.M=new me,this.W=new me,this.E=new Dn(0,0,0,"YXZ"),this.Q=new on,this.V=new G,this.S=new G}puff(t,e,i,s,r,a){let o=this.di=(this.di+1)%this.dn;this.dp.set([t,e,i],o*3),this.dv.set([s,.9,r],o*3),this.dd.set([a[0],a[1],a[2],1],o*4)}mark(t,e,i,s,r,a,o){let l=t.last[e],c=t.last[e]=[i-a*.19,s,r-o*.19,i+a*.19,s,r+o*.19];if(!l)return;let u=(l[0]-c[0])**2+(l[2]-c[2])**2;if(u<.5){t.last[e]=l;return}if(u>40)return;let d=this.si=(this.si+1)%this.sn,h=d*12;this.sp.set(l,h),this.sp.set(c,h+6),this.sa.addUpdateRange(h,12),this.sa.needsUpdate=!0}pose(t,e,i,s,r){let a=this.items.get(t);if(!a)return;let o=Math.sin(e.yaw),l=Math.cos(e.yaw),c=(e.speed-a.u)/Math.max(i,.004);a.u=e.speed;let u=Math.min(1,i*8),d=-Math.atan(e.slope*(o*e.cx+l*e.cz));a.pitch+=(Math.max(-.045,Math.min(.045,-c*.0018))-a.pitch)*u,a.roll+=(Math.max(-.05,Math.min(.05,e.r*e.speed*.0012))-a.roll)*u,a.grade=(a.grade??d)+(d-(a.grade??d))*u,a.root.position.set(e.x,e.y,e.z),a.root.rotation.set(a.grade,e.yaw,0),a.shell.rotation.set(a.pitch,0,a.roll),a.shell.position.y=e.flags&as?Math.random()*.035:0,a.lamp.material=e.flags&Bs?this.lampOn:this.lampOff,a.spin+=e.speed*i/.35,a.root.updateMatrix();for(let v=0;v<4;v++){let x=v<2,p=v&1?1:-1,m=x?.335:.36;this.E.set(a.spin%6.2832,x?-e.steer*.32:0,0),this.W.compose(this.V.set(p*(x?.82:.8),m,x?1.62:-1.5),this.Q.setFromEuler(this.E),this.S.set(x?.33:.44,m,m)),this.wheels.setMatrixAt(a.k*4+v,this.W.premultiply(a.root.matrix))}this.M.copy(a.root.matrix).multiply(this.W.makeTranslation(0,.035,0)),this.blob.setMatrixAt(a.k,this.M);let h=Math.hypot(s.position.x-e.x,s.position.z-e.z),f=e.flags&Xr,g=e.flags&as;if(f&&!g&&h<120)for(let v=0;v<2;v++){let x=v?.79:-.79;this.mark(a,v,e.x-o*1.5-l*x,e.y+.025,e.z-l*1.5+o*x,-l,o)}else a.last[0]=a.last[1]=null;if((f||g)&&Math.abs(e.speed)>9&&h<70&&Math.random()<i*(this.tier==="low"?14:34)){let v=Math.random()<.5?.8:-.8;this.puff(e.x-o*1.7-l*v,e.y+.3,e.z-l*1.7+o*v,e.vx*.25,e.vz*.25,g?this.cDust:this.cSmoke)}if(a.tag.visible=!r&&h<130&&h>5,a.tag.visible){let v=Math.max(2.6,h*.115);a.tag.position.set(e.x,e.y+1.7+v*.14,e.z),a.tag.scale.set(v,v*.22,1),a.tag.material.opacity=Math.min(1,(130-h)/40)}}end(t,e){this.uS.value=e,this.wheels.instanceMatrix.needsUpdate=this.blob.instanceMatrix.needsUpdate=!0;for(let i=0;i<this.dn;i++)this.dd[i*4+3]<=0||(this.dd[i*4+3]=Math.max(0,this.dd[i*4+3]-t*1.5),this.dp[i*3]+=this.dv[i*3]*t,this.dp[i*3+1]+=this.dv[i*3+1]*t,this.dp[i*3+2]+=this.dv[i*3+2]*t);this.pa.needsUpdate=this.qa.needsUpdate=!0}ghost(t){if(!this.gh){let e=new Le(fm("#ffffff",4,!0),new pn({color:"#9fd0ff",transparent:!0,opacity:.34,depthWrite:!1}));e.renderOrder=9,this.scene.add(e),this.gh=e}this.gh.visible=!!t,t&&(this.gh.position.set(t.x,t.y,t.z),this.gh.rotation.y=t.yaw)}hide(t,e){let i=this.items.get(t);i&&(i.root.visible=!e)}};var Tn={steer:0,throttle:0,brake:0,touch:matchMedia("(pointer: coarse)").matches},Vs=new Set,wo=0,cd=!1,hd=!1,us=new Set,ld={ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",ArrowUp:"g",KeyW:"g",ArrowDown:"b",KeyS:"b",Space:"b"};addEventListener("keydown",n=>{n.target.matches?.("input")||(ld[n.code]&&(Vs.add(ld[n.code]),document.body.dataset.screen==="race"&&n.preventDefault()),n.repeat||us.add(n.code))});addEventListener("keyup",n=>Vs.delete(ld[n.code]));addEventListener("blur",()=>{Vs.clear(),cd=hd=!1,wo=0});function mm(n,t,e,i){let s=null,r=0,a=()=>Math.min(78,Math.max(48,innerWidth*.085)),o=t.parentElement,l=d=>{let h=a(),f=d-r;f>h&&(r=d-h,f=h),f<-h&&(r=d+h,f=-h);let g=f/h;wo=Math.sign(g)*Math.max(0,(Math.abs(g)-.06)/.94)**1.25,t.style.transform=`translateX(${f}px)`};n.addEventListener("pointerdown",d=>{if(s===null){s=d.pointerId;try{n.setPointerCapture(s)}catch{}r=d.clientX,o.style.left=r+"px",o.style.top=d.clientY+"px",o.classList.add("on"),l(d.clientX),d.preventDefault()}}),n.addEventListener("pointermove",d=>{d.pointerId===s&&l(d.clientX)});let c=d=>{d.pointerId===s&&(s=null,wo=0,t.style.transform="",o.classList.remove("on"))};for(let d of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(d,c);let u=(d,h)=>{let f=new Set,g=v=>{f.delete(v.pointerId),h(f.size>0),d.classList.toggle("on",f.size>0)};d.addEventListener("pointerdown",v=>{v.preventDefault(),f.add(v.pointerId);try{d.setPointerCapture(v.pointerId)}catch{}h(!0),d.classList.add("on")});for(let v of["pointerup","pointercancel","lostpointercapture"])d.addEventListener(v,g)};u(e,d=>cd=d),u(i,d=>hd=d)}function gm(n){let t=(Vs.has("r")?1:0)-(Vs.has("l")?1:0),e=Vs.has("g")?1:0,i=Vs.has("b")?1:0;wo&&(t=wo),cd&&(e=1),hd&&(i=1);let s=navigator.getGamepads?.()||[];for(let r of s){if(!r?.connected)continue;let a=r.axes[0]||0;Math.abs(a)>.12&&(t=Math.sign(a)*((Math.abs(a)-.12)/.88)**1.4),e=Math.max(e,r.buttons[7]?.value||0,r.buttons[0]?.pressed?1:0),i=Math.max(i,r.buttons[6]?.value||0,r.buttons[2]?.pressed?1:0)}return n&&!i&&(e=1),Tn.steer=t,Tn.throttle=e,Tn.brake=i,Tn}var Ht=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e!==void 0&&(i.textContent=e),i},D=n=>document.getElementById(n),Xe=document.body,To=n=>new Promise(t=>setTimeout(t,n)),Jt={get(n,t){try{let e=localStorage.getItem("chalk."+n);return e===null?t:JSON.parse(e)}catch{return t}},set(n,t){try{localStorage.setItem("chalk."+n,JSON.stringify(t))}catch{}},del(n){try{localStorage.removeItem("chalk."+n)}catch{}}},Rm=Tn.touch;Xe.classList.toggle("touch",Rm);addEventListener("touchstart",()=>{Xe.classList.contains("touch")||(Tn.touch=!0,Xe.classList.add("touch"))},{once:!0,passive:!0});var Ee={abs:Jt.get("abs",!0),gas:Jt.get("gas",Rm),snd:Jt.get("snd",!0),mus:Jt.get("mus",!0),gfx:Jt.get("gfx","auto"),man:Jt.get("man",!1),line:Jt.get("line",!0),ghost:Jt.get("ghost",!0)},Ro=Jt.get("token","");Ro||(Ro=Array.from({length:4},()=>Math.random().toString(36).slice(2,10)).join(""),Jt.set("token",Ro));new URLSearchParams(location.search).has("guest")&&(Ro+=Math.random().toString(36).slice(2));var Si=n=>{Xe.dataset.screen=n,n!=="race"&&Gi("menu")};function An(n){return n=Math.max(0,Math.round(n)),`${Math.floor(n/6e4)}:${(n%6e4/1e3).toFixed(3).padStart(6,"0")}`}var xm,Ks=n=>{D("toast").textContent=n,D("toast").classList.add("on"),clearTimeout(xm),xm=setTimeout(()=>D("toast").classList.remove("on"),2600)},_m=hm(new URLSearchParams(location.search).get("c")||"");addEventListener("click",n=>{n.target.closest?.("button")&&ed()});document.addEventListener("gesturestart",n=>n.preventDefault());document.addEventListener("contextmenu",n=>{n.target.tagName!=="INPUT"&&n.preventDefault()});document.addEventListener("dblclick",n=>n.preventDefault());location.hostname==="127.0.0.1"&&/[?&]host/.test(location.search)&&(window.__host=new Worker("host.js"+location.search));var Eo=0,Qe=0,js=!1,On="",Qy={},Fn=null,bn=null,Xi=new Map,Ft=null,ms=new xo(n=>ge===ms&&Im(n)),qn=new eh(n=>ge===qn&&Im(n)),ge=ms,Rn="menu",Ue=()=>ge===ms,Md=()=>Jt.get("name","")||"You";oh(Ee.mus);nh(!Ee.snd);Jt.get("guest","")||Jt.set("guest",`Player ${10+Math.random()*89|0}`);var t1=()=>({name:Jt.get("name","")||Jt.get("guest","Player"),color:Jt.get("color",null)});function Cm(n=""){Rn="friends",ms.end(),ps(!0),ge=qn,On="",bn=null,Fn=null,Si("hall"),D("name").value=Jt.get("name","")||Jt.get("guest",""),D("people2").textContent="",D("rooms").textContent="",D("roomsbox").hidden=!0,D("alone").textContent="",D("joinmsg").textContent="Connecting\u2026",Lo(),js=!0;let t=n;qn.connect(()=>{let e=t;return{...t1(),token:Ro,visible:Jt.get("vis",!0),room:On||e,resume:On,race:Ft?.m.id||0}}),Id()}function Po(){qn.stop=!0,js=!1;let n=qn.ws;qn.ws=null,clearTimeout(qn.swapT);try{n?.close()}catch{}On="",bn=null;for(let t of Zs.values())t.remove();Zs.clear()}addEventListener("pointerdown",()=>Hi(),!0);addEventListener("keydown",()=>Hi(),{once:!0});function Im(n){switch(n.t){case"hi":case"resumed":Eo=n.t==="resumed"?0:Eo;break;case"hall":Fn=n,n1();break;case"hallway":if(n.miss&&Eo++<5){ge.retry();break}Eo=0,On="",Qe=0,bn=null,Ft&&!Ft.show&&ps(!0),dd(),Si("hall"),D("joinmsg").textContent=n.msg||"",Id();break;case"challenged":i1(n);break;case"unask":Zs.get(n.id)?.remove(),Zs.delete(n.id);break;case"welcome":Eo=0,(On!==n.room.code||Ue())&&(dd(),Ft&&!Ft.show&&ps(!0)),On=n.room.code,Qy=n.room,Qe=n.id,Xi.clear(),Ue()||(Si("lobby"),D("joinmsg").textContent="");break;case"down":Xe.dataset.screen==="hall"?D("joinmsg").textContent="Cannot reach the game server. Trying again. Solo modes still work.":Ks("Lost the host. Reconnecting\u2026");break;case"replaced":e1("You joined from another tab, so this one stopped.");break;case"toast":Ks(n.msg);break;case"track":{let t=Xi.get(n.id);Xi.set(n.id,n),t&&qi.has(n.id)&&(qi.get(n.id).remove(),qi.delete(n.id),bn&&oa());break}case"sec":Ft&&h1(n);break;case"cut":Ft&&($s("Track limits, lap deleted",2400,"bad"),Ft.cut=!0);break;case"record":if(Ft){if(Ue()&&Ft.lastTrace?.length>60){let t=Xi.get(n.id);Jt.set("rec."+n.id,{name:Md(),ms:n.ms,color:7,ghost:Ft.lastTrace})}Ft.beat=n.ms,Ft.lastTrace?.length>60&&ge.send({t:"ghost",id:n.id,ms:n.ms,d:Ft.lastTrace})}break;case"lobby":bn=n,oa();break;case"race":l1(n);break;case"go":Ft&&(Ft.goAt=n.at);break;case"snap":Ft&&km(n.v);break;case"control":Ft?.mine&&(Object.assign(Ft.mine,{x:n.x,z:n.z,yaw:n.yaw,vx:n.vx,vz:n.vz,i:n.i,prog:n.prog,pi:n.pi,r:0,steer:0}),Ft.auto=!1,Mi(Ft.t,Ft.mine));break;case"ord":Ft&&(Ft.ord=n.o);break;case"lap":Ft&&c1(n);break;case"closing":Ft&&(Ft.closeAt=n.at);break;case"results":Ft&&Wm(n);break;case"tolobby":ps();break}}function e1(n){Po(),xs(),Ks(n)}function dd(){for(let n of qi.values())n.remove();qi.clear(),gs=""}var Zs=new Map;function n1(){D("joinmsg").textContent="",(!document.querySelector("#hall .colors [aria-checked=true]")||Jt.get("color",null)===null)&&Lo();let n=Fn.people.filter(r=>r.id!==Fn.me),t=Fn.people.find(r=>r.id===Fn.me),e=D("people2");e.textContent="",D("near").textContent=n.filter(r=>r.room!==On).length||"",D("alone").textContent=Fn.visible?n.length?"Tap a player to challenge them.":"Nobody else is here yet. Anyone who opens Play friends on the same Wi-Fi shows up here.":"You are hidden, so nobody can see or challenge you. Change it in More settings.";let i=(r,a)=>{let o=Ht("li",a?"own":r.state);if(o.style.setProperty("--c",ze[r.color??7]||ze[7]),o.append(ia(),Ht("b","",r.name),Ht("em","",a?Fn.visible?"You":"You, hidden":r.state==="free"?"Free to race":r.state==="room"?"In a room":"Racing now")),!a){let l=Ht("button",r.state==="free"?"go":"","Challenge");l.disabled=r.state==="racing"||!Fn.visible,l.onclick=()=>{Hi(),l.disabled=!0,ge.send({t:"challenge",id:r.id})},o.append(l)}e.append(o)};for(let r of n.sort((a,o)=>(a.state==="racing")-(o.state==="racing")||a.name.localeCompare(o.name)))i(r);let s=D("rooms");s.textContent="",D("roomsbox").hidden=!Fn.rooms.length;for(let r of Fn.rooms){let a=Ht("li"),o=Ht("button","",r.full?"Full":r.phase==="lobby"?"Join":"Watch");o.disabled=r.full,o.onclick=()=>{Hi(),ge.send({t:"enter",code:r.code})},a.append(Ht("span","",r.name),Ht("em","",`${r.n} of ${10}${r.phase==="lobby"?"":", racing"}`),o),s.append(a)}}function i1(n){Zs.get(n.id)?.remove();let t=Ht("div","ask"),e=Ht("button","go","Race"),i=Ht("button","","Not now");t.style.setProperty("--c",ze[n.color??7]||ze[7]),t.append(Ht("b","",`${n.name} challenges you`)),n.room&&t.append(Ht("small","",n.room));let s=a=>{Hi(),ge.send({t:"answer",id:n.id,yes:a}),t.remove(),Zs.delete(n.id)};e.onclick=()=>s(!0),i.onclick=()=>s(!1);let r=Ht("div","acts");r.append(e,i),t.append(r),D("asks").append(t),Zs.set(n.id,t),Xn(660,.15,.2,"triangle"),setTimeout(()=>Xn(880,.2,.2,"triangle"),140),vd(12)}D("openroom").onclick=()=>{Hi(),ge.send({t:"open"})};D("tohall").onclick=()=>ge.send({t:"exit"});D("hallback").onclick=()=>{Po(),xs()};D("name").onchange=()=>{let n=D("name").value.trim();n&&(Jt.set("name",n),js&&qn.send({t:"me",name:n}))};D("codeform").onsubmit=n=>{n.preventDefault();let t=D("code").value.trim();t.length===4&&ge.send({t:"enter",code:t}),D("code").blur()};D("o-vis").checked=Jt.get("vis",!0);D("o-vis").onchange=n=>{Jt.set("vis",n.target.checked),ge.send({t:"visible",on:n.target.checked})};var Ws=()=>bn?.leader===Qe,bd=()=>bn?.players.find(n=>n.id===Qe),fd={day:"Noon",sunset:"Golden hour",overcast:"Overcast",dusk:"Dusk"},pd={easy:"Easy",quick:"Normal",fierce:"Hard"},md={laps:["Laps",zc,n=>n],grid:["Cars",Hc,n=>n||"No bots"],pace:["Difficulty",Object.keys(pd),n=>pd[n]],time:["Time of day",Object.keys(fd),n=>fd[n]]};for(let n in md){let[t,e,i]=md[n],s=Ht("div","seg");s.setAttribute("role","radiogroup"),s.setAttribute("aria-label",t),s.id="r-"+n;for(let r of e){let a=Ht("button","",i(r));a.dataset.v=r,a.onclick=()=>ge.send({t:"set",[n]:r}),s.append(a)}{let r=Ht("p","lab",t);r.dataset.k=s.dataset.k=n,D("rules").append(r,s)}}var Pm=()=>{D("setup").insertBefore(D("rules"),D("setup").querySelector(".acts")),D("setup").showModal()};D("setupbtn").onclick=Pm;D("setupclose").onclick=()=>D("setup").close();var qi=new Map,vm="",gs="",dh=()=>Jt.get("mine",[]),s1=()=>{let n=new Map;for(let e of bn.players)e.vote&&n.set(e.vote,(n.get(e.vote)||0)+1);let t=null;for(let[e,i]of n)(!t||i>n.get(t))&&(t=e);return t};function oa(){Ue()?(D("setup").open||D("solobox").append(D("rules")),Xe.dataset.mode=Rn,Jt.set("level",bn.set.pace)):Xe.dataset.mode="friends";let n=bn,t=D("players"),e=Math.max(0,n.set.grid-n.players.length);t.textContent="";for(let h=0;h<10;h++){let f=n.players[h],g=!f&&h<n.players.length+e,v=Ht("li",f?f.on?"":"off":g?"bot":"empty");if(v.append(Ht("i","n",h+1)),t.append(v),!f){g&&v.append(ia(),Ht("b","","Bot"));continue}if(v.style.setProperty("--c",ze[f.color]),v.append(ia(),Ht("b","",f.name),Ht("em","",f.on?[f.id===Qe&&"you",f.id===n.leader&&"leader",f.wins&&`${f.wins} win${f.wins>1?"s":""}`].filter(Boolean).join(", "):"away")),Ws()&&f.id!==Qe&&n.phase==="lobby"){let x=Ht("button","x","\xD7");x.setAttribute("aria-label",`Remove ${f.name}`),x.onclick=()=>ge.send({t:"kick",id:f.id}),v.append(x)}}let i=/^(localhost|127\.|\[)/.test(location.hostname),s=i&&n.urls[0]?n.urls[0]:location.origin+(location.pathname==="/"?"":location.pathname),r=`${s}${s.endsWith("/")?"":"/"}?r=${On}`;if(gd=s,D("url").textContent=s.replace(/^https?:\/\//,"")+`  code ${On}`,vm!==r){vm=r;let h=(0,Am.default)(0,"L");h.addData(r),h.make();let f=h.getModuleCount(),g=D("qr");g.width=g.height=f+4;let v=g.getContext("2d");v.fillStyle="#fff",v.fillRect(0,0,f+4,f+4),v.fillStyle="#071a45";for(let x=0;x<f;x++)for(let p=0;p<f;p++)h.isDark(x,p)&&v.fillRect(p+2,x+2,1,1)}let a=n.urls.filter(h=>h!==s);D("others").hidden=!a.length,D("alts").textContent=a.map(h=>h.replace("http://","")).join("   ");let o=D("wall"),l=s1(),c=bd()?.vote,u=Xi.get(c||l||n.wall[0]);for(let[h,f]of qi)n.wall.includes(h)||(f.remove(),qi.delete(h));if(n.wall.forEach((h,f)=>{let g=Xi.get(h);if(!g)return;let v=qi.get(h);if(!v){v=Ht("li");let x=Ht("button"),p=Ht("canvas"),m=Ht("div","votes");x.append(p,Ht("b","",g.name),Ht("small","",g.desc||(g.by?`Drawn by ${g.by}`:"")),m),x.onclick=()=>ge.send({t:"vote",id:h}),v.append(x),v.b=x,v.v=m,qi.set(h,v);let S=ch(g);S&&sa(p,S,{size:[280,168],full:!1,color:g.by?ze[g.color]:"#ffffff"})}o.children[f]!==v&&o.insertBefore(v,o.children[f]||null),v.v.textContent="";for(let x of n.players)if(x.vote===h){let p=ia();p.style.setProperty("--c",ze[x.color]),v.v.append(p)}v.b.setAttribute("aria-pressed",c===h)}),u){let h=ch(u),f=u.id+innerWidth+innerHeight;D("fname").textContent=u.name,D("fdesc").textContent=u.desc||[u.by&&`Drawn by ${u.by}`,Gc[u.env].toLowerCase()].filter(Boolean).join(", "),h&&gs!==f&&Xe.dataset.screen==="lobby"&&(gs=f,requestAnimationFrame(()=>sa(D("fplan"),h))),Lm(D("fstats"),h,u.rec)}for(let h in md)for(let f of D("r-"+h).children)f.setAttribute("aria-checked",String(n.set[h])===f.dataset.v),f.disabled=!Ws();if(D("summary").textContent=`${n.set.laps} lap${n.set.laps>1?"s":""}, ${n.set.grid?`${Math.max(n.set.grid,n.players.length)} cars, ${pd[n.set.pace].toLowerCase()} bots`:"no bots"}, ${fd[n.set.time].toLowerCase()}`,Xe.classList.toggle("solo",Ue()),D("forget").hidden=!(Ue()&&u&&String(u.id).startsWith("m")),D("start").textContent=Ue()?"Race":"Start race",Ue()){let h={...n.set};delete h.x,Jt.set(Rn==="time"?"rulesT":"rules",h)}let d=n.players.find(h=>h.id===n.leader);D("start").hidden=!Ws(),D("waiting").hidden=Ws(),D("waiting").textContent=n.phase==="lobby"?`Waiting for ${d?.name||"the leader"} to start`:"A race is on",D("rematch").hidden=D("tolobby").hidden=!Ws(),Jm(),D("rwait").textContent=Ws()?"":`${d?.name||"The leader"} picks what happens next.`,Lo()}var gd=location.origin;function Lm(n,t,e){if(n.textContent="",!t)return;let i=(s,r)=>{let a=Ht("div");a.append(Ht("dt","",s),Ht("dd","",r)),n.append(a)};i("Length",`${(t.len/1e3).toFixed(3)} km`),i("Corners",t.corners),i("Longest straight",`${t.straight} m`),t.bridges&&i("Bridges",t.bridges),e!==void 0&&i("Lap record",e?`${An(e.ms)} ${e.name}`:"Not set")}addEventListener("resize",()=>{gs="",bn&&Xe.dataset.screen==="lobby"&&oa()});D("start").onclick=()=>{Hi(),ge.send({t:"start"})};D("rematch").onclick=()=>ge.send({t:"start",again:!0});D("tolobby").onclick=()=>{Ue()&&Rn==="draw"&&(Rn="quick"),ge.send({t:"lobby"})};D("helpbtn").onclick=()=>D("help").showModal();D("helpclose").onclick=()=>D("help").close();var ym=["Mango","Monsoon","Copper","Lantern","Harbour","Quarry","Saffron","Willow","Falcon","Marble"],Mm=["Ring","Mile","Park","Bend","Circuit","Heights","Loop","Cross"],Sd="country",wd=!1;for(let n of co){let t=Ht("button","",Gc[n]);t.type="button",t.dataset.v=n,t.onclick=()=>{Sd=n,Dm()},D("envs").append(t)}var Dm=()=>{for(let n of D("envs").children)n.setAttribute("aria-checked",n.dataset.v===Sd)};Dm();var We=new lh(D("sheet"),n=>{Xe.classList.toggle("live",n.live);let t=n.res?.ok;if(D("tools").hidden=!t,D("close").hidden=!n.open,D("coach").hidden=n.live||!!n.raw.length||!!n.pts,D("note").textContent=n.note,D("note").classList.toggle("bad",!!n.res&&!t),D("undo").disabled=!n.past.length,D("clear").disabled=!n.raw.length&&!n.pts,t)Lm(D("stats"),n.res.track),Jt.set("drawing",{pts:n.pts,flip:n.flip,start:n.start}),(!D("tname").value||!wd&&!n.live&&!n.flip&&!n.start)&&(D("tname").value=`${ym[Math.random()*ym.length|0]} ${Mm[Math.random()*Mm.length|0]}`);else{D("stats").textContent="";let e=n.info;if(e&&n.raw.length>5&&!n.pts)for(let[i,s]of[["Length",`${(e.length/1e3).toFixed(2)} km`],["Corners",e.corners.length],["Longest straight",`${Math.round(e.straight/10)*10} m`]]){let r=Ht("div");r.append(Ht("dt","",i),Ht("dd","",String(s))),D("stats").append(r)}}D("tname").hidden=!t});We.room=()=>{let n=D("sheet").getBoundingClientRect().top,t=e=>D(e).getBoundingClientRect();return[(D("note").textContent?t("note"):t("tname")).bottom-n,t("pin").top-n]};D("tname").oninput=()=>wd=!0;var Nm=()=>{Si("draw"),D("drawgo").textContent=Ue()?"Race this circuit":"Add this circuit",D("drawset").hidden=!Ue(),We.past=[],We.blank(),We.size(),wd=!1,D("tname").value="",D("last").hidden=!Jt.get("drawing",null),We.tell()};D("drawbtn").onclick=Nm;D("drawset").onclick=()=>Pm();D("drawback").onclick=()=>{if(Rn==="draw")return xs();Si("lobby"),gs="",oa()};D("undo").onclick=()=>We.undo();D("clear").onclick=()=>We.clear();D("last").onclick=()=>{let n=Jt.get("drawing",null);n&&(We.save(),We.load(n))};D("close").onclick=()=>{We.save(),We.finish(!0)};D("flip").onclick=()=>{We.save(),We.flip=!We.flip,We.start=-We.start,We.check()};addEventListener("keydown",n=>{Xe.dataset.screen==="draw"&&(n.ctrlKey||n.metaKey)&&n.key==="z"&&(n.preventDefault(),We.undo())});D("pin").onsubmit=n=>{if(n.preventDefault(),!We.res?.ok)return;D("tname").blur();let t={name:D("tname").value.trim()||"My circuit",env:Sd,pts:We.pts,flip:We.flip,start:We.start};if(Ue())return $m(t);ge.send({t:"draw",...t}),Si("lobby"),gs="",D("strip").scrollLeft=0};function Lo(){let n=new Set(Ue()?[]:bn?.players.map(e=>e.color)),t=bd()?.color??Jt.get("color",null)??Fn?.people.find(e=>e.id===Fn.me)?.color??0;for(let e of document.querySelectorAll(".colors"))e.textContent="",ze.forEach((i,s)=>{let r=Ht("button");r.type="button",r.style.setProperty("--c",i),r.setAttribute("role","radio"),r.setAttribute("aria-label",Hp[s]),r.setAttribute("aria-checked",s===t),r.disabled=n.has(s)&&s!==t||!!Ft&&!Ft.show,r.onclick=()=>{Jt.set("color",s),ge.send({t:"me",color:s}),Lo()},e.append(r)})}var Do=()=>{for(let n of["abs","gas","snd","mus","gfx","man","line","ghost"])Jt.set(n,Ee[n]);Xe.classList.toggle("autogas",Ee.gas),nh(!Ee.snd),oh(Ee.mus),Ft?.w&&!Ft.show&&(Ft.w.aid.visible=Ee.line),Cd()};D("o-abs").checked=Ee.abs;D("o-gas").checked=Ee.gas;D("o-snd").checked=Ee.snd;D("o-mus").checked=Ee.mus;D("o-gfx").value=Ee.gfx;D("o-man").checked=Ee.man;D("o-line").checked=Ee.line;D("o-ghost").checked=Ee.ghost;Do();for(let[n,t]of[["o-abs","abs"],["o-gas","gas"],["o-snd","snd"],["o-mus","mus"],["o-man","man"],["o-line","line"],["o-ghost","ghost"]])D(n).onchange=e=>{Ee[t]=e.target.checked,Do()};D("o-gfx").onchange=n=>{Ee.gfx=n.target.value,Do(),Ft&&Ks("Graphics change from the next race.")};var ph=()=>{Lo(),D("leaveroom").hidden=Ue()||!On,D("perf").textContent=Ft?`${Math.round(ve.fps)} fps, ${Math.round(ge.rtt)} ms to the host`:"",D("opts").open||D("opts").showModal()},Ed=()=>{let n=Ft;if(!n?.ready||n.show||!D("results").hidden)return ph();if(D("pause").open)return D("pause").close();Ue()&&(Ke.pause(),ta(),ea(!0)),D("ptitle").textContent=Ue()?"Paused":"Menu",D("pnote").textContent=`Yellow is the line you drove.${Ue()?"":" The race keeps going while this is open."}`,D("restart").hidden=!Ue(),D("endrace").hidden=Ue()||!Ws(),D("leaveroom2").textContent=Ue()?"Quit":"Leave game";let t=n.ord.findIndex(i=>i[0]===n.watch),e=n.ord[t];D("pwhere").textContent=n.m.name+(e?`, lap ${Math.min(n.m.laps,e[1]+1)} of ${n.m.laps}, P${t+1} of ${n.cars.length}`:""),D("pause").showModal(),sa(D("pplan"),n.t,{trace:n.trace?.length>2?n.trace:null})};D("pause").addEventListener("close",()=>{D("opts").open||Um()});D("opts").addEventListener("close",()=>Um());function Um(){Ke.paused&&!document.hidden&&(Ke.resume(),ea(!1),Js=performance.now())}D("restart").onclick=()=>{D("pause").close(),ge.send({t:"restart"})};D("mine").onclick=ph;D("menu").onclick=Ed;D("resume").onclick=()=>D("pause").close();D("psettings").onclick=()=>{ph(),D("pause").close()};D("leaveroom").onclick=D("leaveroom2").onclick=()=>{D("opts").close(),D("pause").close(),Ue()?xs():ge.send({t:"exit"})};D("optclose").onclick=()=>D("opts").close();D("endrace").onclick=()=>{D("pause").close(),ge.send({t:"lobby"})};{let n=document.documentElement,t=n.requestFullscreen||n.webkitRequestFullscreen;D("full").hidden=!t,D("full").onclick=()=>{document.fullscreenElement?document.exitFullscreen?.():Promise.resolve(t.call(n)).then(()=>window.screen.orientation?.lock?.("landscape").catch(()=>{})).catch(()=>{}),D("opts").close()}}var Ze=null,fe=new vn(62,1,.3,3e3),ve={tier:"mid",cap:1.5,scale:1,fps:60,n:0,t:0,last:99,stuck:0,warm:0,shadows:!0};function r1(){if(Ee.gfx!=="auto")return Ee.gfx;let n="";try{let t=Ze.getContext(),e=t.getExtension("WEBGL_debug_renderer_info");n=String(t.getParameter(e?e.UNMASKED_RENDERER_WEBGL:t.RENDERER))}catch{}return/swiftshader|llvmpipe|basic render|mali-[4t]|adreno.*[ (][2-5]\d\d|powervr/i.test(n)||(navigator.deviceMemory||8)<=3?"low":Tn.touch||/intel|uhd|iris/i.test(n)||(navigator.hardwareConcurrency||8)<=4?"mid":"high"}function Fm(){Ze||(Ze=new Fc({canvas:D("gl"),antialias:!0,powerPreference:"high-performance",stencil:!1}),Ze.shadowMap.type=Ps,Ze.toneMapping=Ja,Ze.info.autoReset=!0,D("gl").addEventListener("webglcontextlost",t=>t.preventDefault()),D("gl").addEventListener("webglcontextrestored",()=>{Ft&&location.reload()}));let n=r1();(ve.tier!==n||!ve.set)&&(ve.scale=1,ve.shadows=!0),ve.set=!0,ve.tier=n,ve.cap=n==="low"?1:1.5,ve.warm=0,ve.stuck=0,ve.last=99,Ze.shadowMap.enabled=n==="high",Td()}function Td(){if(!Ze)return;let n=innerWidth,t=innerHeight;Ze.setPixelRatio(Math.min(devicePixelRatio||1,ve.cap)*ve.scale),Ze.setSize(n,t,!1),fe.aspect=n/t,fe.updateProjectionMatrix()}addEventListener("resize",()=>{Td(),Ft&&Vm()});function Om(n){let t=new Gr(Ze),e=new As,i=n.scene.children.find(r=>r.renderOrder===-10);e.add(i.clone());let s=t.fromScene(e,.02,1,3e3);return t.dispose(),s}function a1(n){if(ve.t+=n,ve.n++,ve.t<1.2)return;let t=ve.t/ve.n*1e3;if(ve.fps=1e3/t,ve.t=ve.n=0,!(++ve.warm<3||document.hidden)&&t>18.6){if(ve.stuck>=2)return;ve.last-t<.8&&ve.last<90&&ve.stuck++,ve.last=t,ve.scale>.62?(ve.scale=Math.max(.6,ve.scale*.86),Td()):ve.shadows&&ve.tier==="high"&&(ve.shadows=!1,Ft?.w.shadows(!1))}}var o1=new DataView(new ArrayBuffer(31)),qs=new G,ud=new G,Vi=new G,Ys=new G,Co=Jt.get("cam",0);async function l1(n){ps(!0),Si("race"),Xe.classList.remove("show"),D("opts").open&&D("opts").close(),D("loading").classList.remove("off"),D("loadname").textContent=n.name,Gi("grid"),D("loadby").textContent=`${n.laps} lap${n.laps>1?"s":""}, ${n.desc||(n.by?`drawn by ${n.by}`:Gc[n.env])}`,D("loadgrid").textContent="";for(let o of n.cars){let l=Ht("li");l.style.setProperty("--c",ze[o.color]),l.append(Ht("i","n",o.slot+1),ia(),Ht("b","",o.name),Ht("span","",o.how||(o.id===Qe?"You":""))),D("loadgrid").append(l)}D("results").hidden=!0,D("msg").classList.remove("on"),D("lights").className="",D("pause").open&&D("pause").close(),D("setup").open&&D("setup").close(),D("sharebox").open&&D("sharebox").close(),n.showLine=Ee.line;let t=Ft={m:n,t:null,cars:[],byId:new Map,mine:null,auto:!1,goAt:0,acc:0,sent:0,ord:[],lapT:0,best:0,last:0,stage:-1,cam:0,wrong:0,hud:0,ready:!1,watch:0,done:0,beat:n.rec?.ms||0,trace:[],lap:[],lapAt:0,secs:[],gearN:1};try{await Promise.race([Promise.all([700,800].map(o=>document.fonts.load(`${o} 40px 'Barlow Condensed'`))),To(1500)])}catch{}if(await To(40),Ft!==t)return;let e=t.t=th(n.track);if(sa(D("loadpic"),e),await To(60),Ft!==t)return;Fm();for(let o of n.cars){let l=os(o.id);Object.assign(l,{name:o.name,color:o.color,bot:o.bot,ex:0,ez:0,eyaw:0,snap:null}),ho(e,l,o.slot),l.speed=0,t.cars.push(l),t.byId.set(o.id,l),o.id===Qe&&(t.mine=l)}t.watch=t.mine?Qe:n.cars[n.cars.length-1].id,t.w=od(e,n,ve.tier),Ze.toneMappingExposure=t.w.pal.exp,t.env=ve.tier==="low"?null:Om(t.w),t.f=new So(t.w.scene,n.cars,ve.tier,t.w.pal,t.env?.texture),t.w.shadows(ve.shadows);let i=1e9,s=-1e9,r=1e9,a=-1e9;for(let o=0;o<e.n;o++)i=Math.min(i,e.x[o]),s=Math.max(s,e.x[o]),r=Math.min(r,e.z[o]),a=Math.max(a,e.z[o]);t.box={x:(i+s)/2,z:(r+a)/2,w:s-i,h:a-r},Vm(),D("best").textContent=D("lastl").textContent="-:--.---",D("beatk").hidden=D("beat").hidden=!t.beat,D("beat").textContent=t.beat?`${An(t.beat)}`:"";for(let o of D("secs").children)o.className="";D("board").textContent="";for(let o in la)delete la[o];t.rows=n.cars.map(()=>{let o=Ht("li"),l=Ht("b","n"),c=Ht("i"),u=Ht("span"),d=Ht("small");return o.append(l,c,u,d),D("board").append(o),{li:o,n:l,s:u,q:d,key:""}});for(let o of t.cars)t.f.pose(o.id,o,.016,fe,!0);t.f.end(.016,500),_d(t,0),t.w.follow(t.cars[0],fe),Ze.compile(t.w.scene,fe),Ze.render(t.w.scene,fe),await To(30),Ft===t&&(t.ready=!0,ge.send({t:"loaded"}),D("loading").classList.add("off"),Js=performance.now(),Io||(Io=!0,requestAnimationFrame(fh)))}function Bm(n){if(n?.w){n.env?.dispose(),n.f.wheels.dispose(),n.f.blob.dispose();for(let t of n.f.items.values())t.tag.material.map.dispose();n.w.dispose(),Ze.renderLists.dispose()}}function ps(n){let t=Ft;Ft=null,Ke.paused&&Ke.resume(),ta(),t?.show&&aa.end(),Bm(t),Xe.classList.remove("show"),D("results").hidden=!0,Xe.classList.remove("intro-on"),D("pause").open&&D("pause").close(),!n&&On&&(gs="",Si("lobby"),bn&&oa())}function xd(n,t,e,i){let s=Math.max(0,Math.min(.25,(e-t.stamp)/1e3)),r=t.r*s/2,a=Math.cos(r),o=Math.sin(r);return i.x=t.x+(t.vx*a+t.vz*o)*s,i.z=t.z+(t.vz*a-t.vx*o)*s,i.yaw=t.yaw+t.r*s,i}var fs={},hh={},Ad=n=>Math.atan2(Math.sin(n),Math.cos(n));function km(n){let t=Ft;if(!t.ready)return;let e=t.show?Ke.now():ge.now(),i=6;for(let s=n.getUint8(5);s--;i+=27){let r=t.byId.get(n.getUint8(i));if(!r)continue;let a=r.spare||{};if(a.stamp=n.getUint32(i+1,!0),a.x=n.getFloat32(i+5,!0),a.z=n.getFloat32(i+9,!0),a.yaw=n.getFloat32(i+13,!0),a.vx=n.getInt16(i+17,!0)/100,a.vz=n.getInt16(i+19,!0)/100,a.r=n.getInt16(i+21,!0)/3e3,a.steer=n.getInt8(i+23)/100,a.flags=n.getUint8(i+24),a.i=n.getUint16(i+25,!0),r===t.mine){let o=t.auto;if(t.auto=!!(a.flags&Vc),t.auto&&!o&&(r.ex=r.ez=r.eyaw=0,r.snap=null),!t.auto){r.spare=a;continue}}r.snap&&(xd(r,r.snap,e,fs),xd(r,a,e,hh),r.ex+=fs.x-hh.x,r.ez+=fs.z-hh.z,r.eyaw=Ad(r.eyaw+fs.yaw-hh.yaw),Math.hypot(r.ex,r.ez)>14&&(r.ex=r.ez=r.eyaw=0)),r.spare=r.snap,r.snap=a}}function c1(n){let t=Ft,e=t.byId.get(n.id)?.name;if(n.id===t.mine?.id){t.last=n.ms,t.lapT=n.total,t.cut=!1,Xs("lastl",An(n.ms)),D("lastl").className=n.ok?"":"bad";let i=n.ok&&(!t.best||n.ms<t.best);i&&(t.best=n.ms,Xs("best",An(n.ms))),D("best").className=n.fl?"purple":"",n.lap>=t.m.laps?(t.done=n.total,$s("Finished",4e3),td(),Gi("results")):(n.lap===t.m.laps-1&&Gi("last"),$s(n.lap===t.m.laps-1?"Last lap":n.fl&&n.lap>1?"Fastest lap":i&&n.lap>1?"Best lap":An(n.ms),2200,n.fl&&n.lap>1?"purple":""),Xn(880,.12,.2,"triangle"))}else n.lap>=t.m.laps&&!t.first?$s(`${e} wins`,2600):n.fl&&n.lap>1&&$s(`Fastest lap ${e} ${An(n.ms)}`,2200,"purple");n.lap>=t.m.laps&&(t.first=!0)}function h1(n){let t=Ft;if(n.id!==t.watch)return;if(n.k===0)for(let i of D("secs").children)i.className="";let e=D("secs").children[n.k];e.className=["yellow","green","purple"][n.c],e.textContent=(n.ms/1e3).toFixed(2),clearTimeout(t.secT),n.k===2&&(t.secT=setTimeout(()=>{[...D("secs").children].forEach((i,s)=>{i.className="",i.textContent="S"+(s+1)})},4e3))}var bm;function $s(n,t,e=""){D("msg").textContent=n,D("msg").className="on "+e,clearTimeout(bm),bm=setTimeout(()=>D("msg").classList.remove("on"),t)}function _d(n,t){let e=n.box,i=Math.tan(fe.fov*Math.PI/360),s=Math.max(e.h/2/i,e.w/2/i/fe.aspect)*1.18+20;Vi.set(e.x,s,e.z+1),Ys.set(e.x,0,e.z),t||(fe.up.set(0,0,-1),fe.position.copy(Vi),fe.lookAt(Ys),fe.up.set(0,1,0)),n.w.scene.fog.near=260+(1-t)*4e3,n.w.scene.fog.far=1700+(1-t)*6e3}var Sm=new on,wm=new on,uh=new G;function Em(n,t,e,i){let s=Math.sin(t.yaw),r=Math.cos(t.yaw),a=Math.max(0,t.speed),o=Co;if(o===2)Vi.set(t.x-s*.35,t.y+1.12,t.z-r*.35),Ys.set(t.x+s*14,t.y+.8,t.z+r*14),qs.copy(Vi),ud.copy(Ys);else{let c=(o?4.7:6.4)+a*.012,u=o?1.7:2.5,d=n.camYaw??t.yaw;d+=Ad(t.yaw-d)*(i?1:1-Math.exp(-e*7)),n.camYaw=d;let h=Math.sin(d),f=Math.cos(d);Vi.set(t.x-h*c,t.y+u,t.z-f*c),n.camY=i||n.camY==null?Vi.y:n.camY+(Vi.y-n.camY)*(1-Math.exp(-e*9)),Vi.y=Math.max(n.camY,t.y+.9),Ys.set(t.x+h*7,t.y+1,t.z+f*7),qs.copy(Vi),ud.copy(Ys)}let l=62+Math.min(16,a*.2);Math.abs(fe.fov-l)>.05&&(fe.fov+=(l-fe.fov)*(i?1:Math.min(1,e*4)),fe.updateProjectionMatrix()),t.flags&as&&a>6&&!matchMedia("(prefers-reduced-motion:reduce)").matches&&(qs.y+=(Math.random()-.5)*.07),fe.position.copy(qs),fe.lookAt(ud)}var Js=0,Io=!1;function fh(n){let t=Ft;if(!t||!t.ready){t?requestAnimationFrame(fh):Io=!1;return}if(requestAnimationFrame(fh),Ke.paused){Js=n;return}let e=(n-Js)/1e3;if(e<=0)return;Js=n;let i=Math.min(.1,e),s=t.show?Ke.now():ge.now(),r=t.t,a=t.mine,o=t.goAt&&s>=t.goAt;e<.3&&a1(e);let l=gm(Ee.gas),c=a&&!t.auto;us.has("KeyC")&&Hm(),us.has("KeyR")&&zm(),us.has("KeyH")&&Xe.classList.toggle("nohud"),us.has("KeyE")&&(t.gearN=Math.min(8,t.gearN+1)),us.has("KeyQ")&&(t.gearN=Math.max(1,t.gearN-1)),us.clear();for(let m of t.cars){if(m===a&&c)continue;let S=m.snap;if(S){xd(m,S,s,fs);let y=Math.exp(-i*8);m.ex*=y,m.ez*=y,m.eyaw*=y,m.x=fs.x+m.ex,m.z=fs.z+m.ez,m.yaw=fs.yaw+m.eyaw,m.vx=S.vx,m.vz=S.vz,m.r=S.r,m.steer=S.steer,m.flags=S.flags,m.i=S.i,m.speed=S.vx*Math.sin(m.yaw)+S.vz*Math.cos(m.yaw),Mi(r,m)}}if(t.show)return w1(t,i,s,n);if(c){if(o){t.acc=Math.min(t.acc+i,.12);let m={steer:l.steer,throttle:l.throttle,brake:l.brake};if(Ee.man&&!Tn.touch){let y=a.speed,w=(t.gearN-1)*11,M=t.gearN*11.6;t.gearN<8&&y>M?m.throttle=0:y<w*.8&&(m.throttle*=.4)}if(Ee.abs){let y=Xu(r,a,.12)*.99,w=a.speed-y;w>1.2?(m.brake=Math.max(m.brake,Math.min(1,w/5)),m.throttle=0):w>0&&(m.throttle=Math.min(m.throttle,.3))}for(;t.acc>=yi;){t.acc-=yi;let y=Kc(a,t.cars);t.tow=y,Zc(r,a,m,yi,y),a.hit>2.5&&(ah(a.hit),vd(a.hit));for(let w of t.cars)if(w!==a){let M=Jc(a,w,(w.bot,.5));M>1.5&&(ah(M),vd(M))}Yc(r,a)&&(t.lastTrace=t.lap,t.lap=[],t.lapAt=s,t.trace=[])}for(t.lapAt||(t.lapAt=t.goAt);t.lap.length/3*100<=s-t.lapAt&&t.lap.length<7200;)t.lap.push(Math.round(a.x*10),Math.round(a.z*10),Math.round(a.yaw*100));s-(t.trT||0)>120&&(t.trT=s,t.trace.push([a.x,a.z]),t.trace.length>1400&&t.trace.shift()),t.gas=m.throttle,t.brk=m.brake;let S=Math.sin(a.yaw)*a.cx+Math.cos(a.yaw)*a.cz<-.2;t.wrong=S||Math.abs(a.speed)<2.5&&s-t.goAt>4e3?t.wrong+i:0,D("putback").hidden=!(t.wrong>1.4&&!t.done),S&&t.wrong>.6&&s-(t.ww||0)>1500&&(t.ww=s,$s("Wrong way",1600,"bad"))}s-t.sent>1e3/kc-3&&(t.sent=s,u1(a,s-t.acc*1e3))}else t.auto&&!t.done&&o&&!document.hidden&&s-(t.askT||0)>600&&(t.askT=s,t.acc=0,ge.send({t:"back"}));let u=a&&!t.done;u&&(t.watch=a.id);let d=t.byId.get(t.watch)||t.cars[0];Xe.classList.toggle("idle",!u),D("watch").hidden!==!!u&&(D("watch").hidden=!!u);let h=a?.x,f=a?.z,g=a?.yaw;c&&o&&(a.x+=a.vx*t.acc,a.z+=a.vz*t.acc,a.yaw+=a.r*t.acc);let v=t.goAt?t.goAt-s:1e9,x=1-Math.max(0,Math.min(1,(v-4300)/2900));if(Xe.classList.toggle("intro-on",x<=.35),x<=0)_d(t,0),t.w.scene.fog.near=4e3,t.w.scene.fog.far=9e3;else if(x<1){fe.fov=62,fe.updateProjectionMatrix(),_d(t,0),uh.copy(fe.position),Sm.copy(fe.quaternion),t.camYaw=null,Em(t,d,i,!0),wm.copy(fe.quaternion),qs.copy(fe.position);let m=x*x*(3-2*x),S=m**.55;fe.position.lerpVectors(uh,qs,S),fe.position.y=uh.y+(qs.y-uh.y)*S,fe.quaternion.slerpQuaternions(Sm,wm,m*m);let y=t.w.pal.fog;t.w.scene.fog.near=4e3+(y[0]-4e3)*m,t.w.scene.fog.far=9e3+(y[1]-9e3)*m}else t.w.scene.fog.near=t.w.pal.fog[0],t.w.scene.fog.far=t.w.pal.fog[1],Em(t,d,i,t.lastWatch!==t.watch),t.lastWatch=t.watch;for(let m of t.cars)t.f.pose(m.id,m,i,fe,m===d);{let m=t.m.rec?.ghost,S=null;if(m&&Ee.ghost&&o&&u&&t.lapAt){let y=(s-t.lapAt)/100,w=Math.floor(y)*3,M=y%1;if(w>=0&&w+5<m.length){let _=t.gc||(t.gc=os(0));_.x=(m[w]+(m[w+3]-m[w])*M)/10,_.z=(m[w+1]+(m[w+4]-m[w+1])*M)/10,_.yaw=m[w+2]/100+Ad((m[w+5]-m[w+2])/100)*M,Mi(r,_,!t.gi),t.gi=1,S=_}}(S||t.f.gh)&&t.f.ghost(S)}t.f.hide(d.id,Co===2&&x>=1),t.f.end(i,Ze.domElement.height*.9),t.w.follow(d,fe),t.w.time(n/1e3);let p=!t.goAt||v>4e3?0:v>0?Math.min(5,1+Math.floor((4e3-v)/800)):v>-1300?9:10;if(p!==t.stage){t.stage=p,t.w.lights(p===10?0:p);let m=D("lights");m.className=p>0&&p<10?p===9?"on g":"on":"",[...m.children].forEach((S,y)=>S.className=p<9&&y<p?"r":""),p>0&&p<6&&Xn(392,.14,.22),p===9&&(Xn(784,.5,.28),Gi("race"))}Ze.render(t.w.scene,fe),c&&(a.x=h,a.z=f,a.yaw=g),n-t.hud>90&&(t.hud=n,f1(t,d,l,s,o,u))}function u1(n,t){if(!ge.open)return;let e=o1;e.setUint8(0,1),e.setUint32(1,Math.max(0,Math.round(t)),!0),[n.x,n.z,n.yaw,n.vx,n.vz,n.r].forEach((i,s)=>e.setFloat32(5+s*4,i,!0)),e.setInt8(29,Math.round(n.steer*100)),e.setUint8(30,n.flags),ge.raw(e.buffer)}var vd=n=>{if(Tn.touch)try{navigator.vibrate?.(Math.min(60,n*5))}catch{}};function zm(){let n=Ft;!n?.mine||n.auto||!n.goAt||ge.now()<n.goAt||ge.now()-(n.putT||0)<2500||(n.putT=ge.now(),$c(n.t,n.mine),n.wrong=0,D("putback").hidden=!0,n.camYaw=null)}D("putback").onclick=zm;var Hm=()=>{Co=(Co+1)%3,Jt.set("cam",Co)};D("cam").onclick=Hm;var Gm=n=>{let t=Ft;if(!t)return;let e=t.cars.findIndex(i=>i.id===t.watch);t.watch=t.cars[(e+n+t.cars.length)%t.cars.length].id};D("prev").onclick=()=>Gm(-1);D("next").onclick=()=>Gm(1);mm(D("steer"),document.querySelector("#stick b"),D("gas"),D("brake"));var la={},Xs=(n,t)=>{la[n]!==t&&(la[n]=t,D(n).textContent=t)},d1=()=>{let n=navigator.getGamepads&&[...navigator.getGamepads()].some(t=>t?.connected);return Tn.touch?[Ee.gas?"Throttle is automatic. Drag on the left to steer.":"Hold Throttle when the lights go green.","Drag anywhere on the left half to steer.","Hold Brake before red dashes on the road."]:n?["Hold the right trigger when the lights go green.","Steer with the left stick.","Left trigger brakes."]:[Ee.gas?"Throttle is automatic.":"Hold the up arrow when the lights go green.","Steer with the left and right arrows.","Press R to return to the track, Esc for the menu."]};function f1(n,t,e,i,s,r){let a=n.ord.length?n.ord:n.cars.map(m=>[m.id,0,m.prog,0]),o=a.findIndex(m=>m[0]===t.id),l=a[o],c=ih(t.speed),u=Ee.man&&!Tn.touch&&r,d=u?Math.max(.08,Math.min(1,(t.speed-(n.gearN-1)*9)/24)):c.rpm;Xs("kmh",Math.round(Math.abs(t.speed)*3.6)),Xs("gear",t.speed<-.5?"R":u?n.gearN:c.n),D("rev").firstElementChild.style.clipPath=`inset(0 ${(100-Math.round(d*15)/15*100).toFixed(1)}% 0 0)`,D("tbar").style.transform=`scaleX(${r&&s?n.gas||0:r?e.throttle:t.flags&Bs?0:1})`,D("bbar").style.transform=`scaleX(${r&&s?n.brk||0:t.flags&Bs?1:0})`,Xs("lap",`Lap ${Math.min(n.m.laps,(l?.[1]||0)+1)} of ${n.m.laps}`),Xs("now",n.done?An(n.done):s?An(i-n.goAt-(r?n.lapT:0)):"0:00.000"),D("now").className=n.cut?"bad":"",r||Xs("who",`${n.done?"Watching":"Spectating"} ${t.name}`);let h=a[0],f=innerHeight<480||innerWidth<innerHeight,g=f?Math.max(0,Math.min(o-2,a.length-5)):0,v=f?g+5:99;if(a.forEach((m,S)=>{let y=n.rows[S],w=n.byId.get(m[0]);if(!y||!w)return;let M=m[3]?"Finished":S?"+"+(Math.max(0,h[2]-m[2])/Math.max(28,w.speed)).toFixed(1):"Leader",_=S>=g&&S<v,b=m[0]+M+_;y.key!==b&&(y.key=b,y.n.textContent=S+1,y.s.textContent=w.name,y.q.textContent=M,y.li.style.setProperty("--c",ze[w.color]),y.li.className=w.id===n.mine?.id?"me":"",y.li.hidden=!_)}),n.closeAt&&!n.done&&r){let m=Math.ceil((n.closeAt-i)/1e3);m>=0&&m!==n.cs&&(m%10===0||m<=5)&&(n.cs=m,$s(`Race closes in ${m}`,900))}let x="";if(r&&Jt.get("taught",0)<2){let m=n.hints||(n.hints=d1()),S=i-n.goAt;x=!n.goAt||S<2500?n.goAt&&S>-5e3?m[0]:"":S<7500?m[1]:S<13e3?m[2]:"",S>13500&&!n.taught&&(n.taught=!0,Jt.set("taught",Jt.get("taught",0)+1))}la.hint2!==x&&(x&&(D("hint2").textContent=x),la.hint2=x,D("hint2").classList.toggle("on",!!x)),p1(n,t);let p=n.cars.map(m=>({u:m.speed,gas:m===t?m===n.mine&&!s?e.throttle:!(m.flags&1):!0,vol:m===t?1:Math.max(0,1-Math.hypot(m.x-t.x,m.z-t.z)/60)*.7})).filter(m=>m.vol>0).sort((m,S)=>S.vol-m.vol).slice(0,3);!s&&p[0]&&e.throttle&&(p[0].u=9+Math.random()*2),D("results").hidden&&(sh(p),rh(t.flags&Xr&&!(t.flags&as)?1:0,t.speed))}var Ao=null,Wi=null;function Vm(){let n=Ft;if(!n?.t)return;let t=D("map"),e=Math.min(2,devicePixelRatio||1),i=t.getBoundingClientRect(),s=Math.max(80,i.width)*e;t.width=t.height=s,Ao=document.createElement("canvas"),Ao.width=Ao.height=s;let r=Ao.getContext("2d"),a=n.box,o=(s-34*e)/Math.max(a.w,a.h);Wi={k:o,x:s/2-a.x*o,y:s/2-a.z*o,d:e};let l=()=>{r.beginPath();for(let c=0;c<n.t.n;c+=2)r.lineTo(n.t.x[c]*o+Wi.x,n.t.z[c]*o+Wi.y);r.closePath()};r.lineJoin="round",r.strokeStyle="#ffffff",r.lineWidth=3*e,l(),r.stroke()}function p1(n,t){let e=D("map"),i=e.getContext("2d");i.clearRect(0,0,e.width,e.height),i.drawImage(Ao,0,0);let s=(r,a)=>{i.beginPath(),i.arc(r.x*Wi.k+Wi.x,r.z*Wi.k+Wi.y,a*Wi.d,0,7),i.fillStyle=ze[r.color],i.fill(),i.lineWidth=1.5*Wi.d,i.strokeStyle=r===t?"#fff":"#23252c",i.stroke()};for(let r of n.cars)r!==t&&s(r,4);s(t,6.5)}var ra=null,ds="class";function Wm(n){let t=Ft;ra=n,ta(),Gi("results"),D("pause").open&&D("pause").close();let e=n.rows.findIndex(a=>a.id===Qe),i=n.rows[0],s=n.rows[e];D("winner").textContent=e===0?"You win":e>0?`You finished P${e+1}`:`${i.name} wins`;let r=n.rows.filter(a=>a.best).sort((a,o)=>a.best-o.best)[0];D("rsub").textContent=[`${t.m.name}, ${t.m.laps} lap${t.m.laps>1?"s":""}`,r&&`Fastest lap ${An(r.best)} by ${r.id===Qe?"you":r.name}`].filter(Boolean).join(". "),ds="class",Rn==="tour"&&v1(n),D("tabs").lastElementChild.hidden=Rn!=="tour",Jm(),Xm(),D("results").hidden=!1,D("putback").hidden=!0,t.done||(t.done=1),D("share").hidden=!Xi.get(t.m.wall)}for(let n of D("tabs").children)n.onclick=()=>{ds=n.dataset.t,Xm()};function Xm(){if(ds==="tour")return y1();let n=ra,t=D("rbody");t.textContent="";for(let c of D("tabs").children)c.setAttribute("aria-checked",c.dataset.t===ds);let e=Math.min(...n.rows.filter(c=>c.best).map(c=>c.best)),i=n.rows[0].total,s=Math.max(...n.rows.map(c=>c.top||0)),r=c=>{let u=Ht("td","who"),d=Ht("i");return d.style.setProperty("--c",ze[c.color]),u.append(d,Ht("b","",c.name)),u},a=Ht("table",ds),o=Ht("tr"),l=(...c)=>c.forEach(u=>o.append(Ht("th","",u)));if(ds==="class")l("","Driver","Time","Best lap","Top speed","Started"),a.append(o),n.rows.forEach(c=>{let u=Ht("tr",c.id===Qe?"me":""),d=c.slot-c.pos,h=Ht("td",d>0?"up":d<0?"dn":"",`P${c.slot}${d?` ${d>0?"\u25B2":"\u25BC"}${Math.abs(d)}`:""}`);u.append(Ht("td","n",c.pos),r(c),Ht("td","",c.total?c.pos===1?An(c.total):`+${((c.total-i)/1e3).toFixed(3)}`:`Lap ${c.lap+1}, not finished`),Ht("td",c.best===e?"purple":"",c.best?An(c.best):""),Ht("td",c.top===s?"purple":"",c.top?`${c.top} km/h`:""),h),a.append(u)});else if(ds==="laps"){l("Driver");let c=Math.max(1,...n.rows.map(u=>u.laps?.length||0));for(let u=0;u<c;u++)l(`Lap ${u+1}`);a.append(o);for(let u of n.rows){let d=Ht("tr",u.id===Qe?"me":"");d.append(r(u));for(let h=0;h<c;h++){let f=u.laps?.[h];d.append(Ht("td",f?f<0?"bad":f===e?"purple":f===u.best?"green":"":"",f?An(Math.abs(f)):""))}a.append(d)}}else{let c=n.rows.length,u=Math.max(1,...n.rows.map(m=>m.hist?.length||0)),d=900,h=46*c+30,f=m=>60+m/u*(d-240),g=m=>28+(m-1)*46,v="http://www.w3.org/2000/svg",x=(m,S,y)=>{let w=document.createElementNS(v,m);for(let M in S)w.setAttribute(M,S[M]);return y!==void 0&&(w.textContent=y),w},p=x("svg",{viewBox:`0 0 ${d} ${h}`,class:"chart"});for(let m=0;m<=u;m++)p.append(x("line",{x1:f(m),x2:f(m),y1:10,y2:h-26,class:"gl"}),x("text",{x:f(m),y:h-4,"text-anchor":"middle",class:"ax"},m?u<12||m%2===0?`Lap ${m}`:"":"Grid"));for(let m of[...n.rows].reverse()){let S=[m.slot,...m.hist||[]],y=ze[m.color];p.append(x("polyline",{points:S.map((w,M)=>`${f(M)},${g(w)}`).join(" "),stroke:y,class:m.id===Qe?"mine":""})),S.forEach((w,M)=>p.append(x("circle",{cx:f(M),cy:g(w),r:m.id===Qe?7:5,fill:y}))),p.append(x("text",{x:44,y:g(m.slot)+6,"text-anchor":"end"},m.slot),x("text",{x:f(S.length-1)+16,y:g(S[S.length-1])+6,class:m.id===Qe?"mt":""},m.name))}t.append(p);return}t.append(a)}var yd=0,qm=()=>{let n=Xi.get(Ft?.m.wall),t=ra?.rows.find(e=>e.id===Qe);for(let e of D("shape").children)e.setAttribute("aria-checked",+e.dataset.s===yd);n&&um(D("card"),ch(n),{name:n.name,head:t?`P${t.pos} of ${ra.rows.length}`:`${ra.rows[0].name} wins`,lines:[t?.best&&`Best lap ${An(t.best)}`,`${(n.len/1e3).toFixed(2)} km, ${n.corners} corners`,n.by?`Drawn by ${n.by}`:""].filter(Boolean)},!!yd)};D("share").onclick=()=>{qm(),D("sharebox").showModal()};D("shareclose").onclick=()=>D("sharebox").close();for(let n of D("shape").children)n.onclick=()=>{yd=+n.dataset.s,qm()};D("saveimg").onclick=()=>D("card").toBlob(n=>{let t=new File([n],"chalk-gp.png",{type:"image/png"});if(Tn.touch&&navigator.canShare?.({files:[t]}))return navigator.share({files:[t]}).catch(()=>{});let e=Ht("a");e.href=URL.createObjectURL(n),e.download="chalk-gp.png",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),4e3)},"image/png");D("copylink").onclick=async()=>{let n=Xi.get(Ft?.m.wall),t=ra?.rows.find(i=>i.id===Qe);if(!n)return;let e=cm(gd+(gd.endsWith("/")?"":"/"),n,t?.best?{name:t.name,ms:t.best}:n.rec);try{await navigator.clipboard.writeText(e)}catch{let i=Ht("textarea");i.value=e,D("sharebox").append(i),i.select();let s=document.execCommand("copy");if(i.remove(),!s)return Ks("The browser blocked copying.")}Ks("Link copied. Send it to anyone who can open this site.")};addEventListener("keydown",n=>{n.target.matches?.("input")||(Xe.dataset.screen==="race"&&(n.key==="Escape"||n.code==="KeyP")&&!document.querySelector("dialog[open]")&&(n.preventDefault(),Ed()),n.code==="KeyM"&&js&&(Ee.snd=!Ee.snd,D("o-snd").checked=Ee.snd,Do(),Ks(Ee.snd?"Sound on":"Sound off")))});document.addEventListener("visibilitychange",()=>{document.hidden?(Ue()&&Ft&&!Ft.show&&Ft.ready&&D("results").hidden&&!D("pause").open&&Ed(),ta(),ea(!0)):(Js=performance.now(),Ke.paused||ea(!1),js&&!qn.open&&qn.ws?.readyState>1&&qn.connect(qn.hello))});function mh(){return Jt.get("level","quick")}var Ym=()=>({laps:3,grid:8,time:"day",...Jt.get("rules",{}),pace:mh()}),m1=[["p1","day"],["p2","sunset"],["p4","overcast"],["p3","day"],["p6","sunset"],["p5","dusk"]],g1=["Okafor","Lindqvist","Tanaka","Haddad","Pires","Novak","Duval"],Tm=[10,8,6,5,4,3,2,1],x1=n=>{let t={};for(let e of[...Jr.map(i=>i.id),...n.map(i=>i.id)]){let i=Jt.get("rec."+e,null);i&&(t[e]=i)}return t};function gh(n,t={}){Rn=n,js&&Po(),ge=ms,ps(!0),Xe.classList.remove("show");let e=dh();ms.begin({name:Md(),color:Jt.get("color",null)??0},{extra:e,recs:x1(e),rules:Ym(),...t})}function xs(){Rn="menu",ms.end(),On="",bn=null,dd(),Ft&&!Ft.show&&ps(!0),js&&Po(),ge=ms,D("results").hidden=!0,Si("home"),Cd();let n=Jt.get("tour",null);D("tourline").textContent=n?.i?`Race ${n.i+1} of 6 is next`:"Six circuits, points for every finish",Id(!0)}var Rd=n=>{gh(n,n==="time"?{rules:{...Ym(),laps:5,...Jt.get("rulesT",{}),grid:0,pace:mh()}}:{}),D("solobox").append(D("rules")),gs="",Si("lobby"),_1()},_1=()=>setTimeout(()=>bn&&oa(),0);D("m-quick").onclick=()=>Rd("quick");D("m-time").onclick=()=>Rd("time");D("m-friends").onclick=()=>Cm();D("m-draw").onclick=()=>{gh("draw"),setTimeout(Nm,0)};D("lobbyback").onclick=()=>{Ue()?xs():ge.send({t:"exit"})};D("tomenu").onclick=()=>{Ue()||Po(),xs()};function $m(n,t){let e=dh(),i="m"+Date.now().toString(36);for(e.unshift({id:i,desc:"Your circuit",...n});e.length>12;)Jt.del("rec."+e.pop().id);Jt.set("mine",e),t&&Jt.set("rec."+i,{...t,color:7}),gh("draw"),setTimeout(()=>{ge.send({t:"vote",id:i}),ge.send({t:"start"})},0)}D("forget").onclick=()=>{let n=bd()?.vote||dh()[0]?.id;Jt.set("mine",dh().filter(t=>t.id!==n)),Jt.del("rec."+n),Rd(Rn)};D("m-tour").onclick=()=>{let n=Jt.get("tour",null);(!n||n.i>=6)&&Jt.set("tour",{i:0,pts:{}}),Zm()};function Zm(){let n=Jt.get("tour",{i:0,pts:{}}),[t,e]=m1[n.i];gh("tour",{roster:g1,rules:{laps:3,grid:8,time:e,pace:mh()}}),setTimeout(()=>{ge.send({t:"vote",id:t}),ge.send({t:"start"})},0)}function v1(n){let t=Jt.get("tour",{i:0,pts:{}});if(!Ft.scored){Ft.scored=!0;for(let e of n.rows){let i=e.id===Qe?"*":e.name;t.pts[i]=(t.pts[i]||0)+(Tm[e.pos-1]||0)}if(t.i++,t.last=Object.fromEntries(n.rows.map(e=>[e.id===Qe?"*":e.name,Tm[e.pos-1]||0])),Jt.set("tour",t),Ft.tour=t,t.i>=6){let e=Object.entries(t.pts).sort((i,s)=>s[1]-i[1])[0][0];D("winner").textContent=e==="*"?"You win the tour":`${e} wins the tour`,ds="tour"}}}function y1(){let n=Ft.tour,t=D("rbody"),e=Ht("table","class"),i=Ht("tr");t.textContent="";for(let s of D("tabs").children)s.setAttribute("aria-checked",s.dataset.t==="tour");for(let s of["","Driver","This race","Points"])i.append(Ht("th","",s));e.append(i),Object.entries(n.pts).sort((s,r)=>r[1]-s[1]).forEach(([s,r],a)=>{let o=Ht("tr",s==="*"?"me":""),l=Ht("td","who");l.append(Ht("b","",s==="*"?Md():s)),o.append(Ht("td","n",a+1),l,Ht("td","",`+${n.last[s]||0}`),Ht("td","",r)),e.append(o)}),t.append(e)}function Jm(){let n=Rn==="tour"&&Ft?.tour;D("nextrace").hidden=!n,D("nextrace").textContent=n&&n.i>=6?"New tour":"Next race",D("rematch").classList.toggle("go",!n),Rn==="tour"&&(D("rematch").hidden=D("tolobby").hidden=!0),D("tomenu").textContent=Ue()?"Main menu":"Leave",D("rwait").textContent=Ue()?n&&n.i<6?`Race ${n.i} of 6 done`:"":D("rwait").textContent}D("nextrace").onclick=()=>{Ft.tour.i>=6&&Jt.set("tour",{i:0,pts:{}}),Zm()};function Cd(){let n=[["t-gas","gas","Auto throttle"],["t-snd","snd","Sound"],["t-mus","mus","Music"]];for(let[t,e,i]of n)D(t).textContent=`${i}: ${Ee[e]?"on":"off"}`,D(t).setAttribute("aria-pressed",Ee[e]),D("o-"+e).checked=Ee[e];for(let t of D("level").children)t.setAttribute("aria-checked",t.dataset.v===mh())}for(let n of["gas","snd","mus"])D("t-"+n).onclick=()=>{Ee[n]=!Ee[n],Do()};for(let n of D("level").children)n.onclick=()=>{Jt.set("level",n.dataset.v),Cd()};D("t-more").onclick=ph;if(_m){let n=_m;D("m-dare").hidden=!1,D("m-draw").classList.remove("go"),D("m-dare").children[0].textContent=`Race ${n.name}`,D("m-dare").children[1].textContent=n.rec?`${n.rec.name} set ${An(n.rec.ms)}. Your turn.`:"Someone sent you this circuit.",D("m-dare").onclick=()=>{history.replaceState(null,"",location.pathname+location.hash),D("m-dare").hidden=!0,D("m-draw").classList.add("go"),$m({name:n.name.slice(0,18),env:co.includes(n.env)?n.env:"country",pts:n.pts,flip:n.flip,start:n.start,desc:"From a challenge"},n.rec)}}var M1=matchMedia("(prefers-reduced-motion:reduce)").matches,aa=new xo(n=>b1(n));function Id(){if(M1||Ft?.show)return;ps(!0);let n=Jr[Math.random()*Jr.length|0];aa.begin({name:"",color:9},{watch:!0,rules:{laps:10,grid:8,pace:"quick",time:["day","sunset","overcast"][Math.random()*3|0]}}),setTimeout(()=>{aa.send({t:"vote",id:n.id}),aa.send({t:"start"})},30)}function b1(n){n.t==="race"?S1(n):Ft?.show&&(n.t==="go"?Ft.goAt=n.at:n.t==="snap"?km(n.v):n.t==="ord"?Ft.ord=n.o:n.t==="results"&&aa.send({t:"restart"}))}async function S1(n){if(Ft&&!Ft.show)return;if(Ft?.show){let s=Ft;Ft=null,Bm(s)}let t=Ft={m:n,show:!0,cars:[],byId:new Map,mine:null,goAt:0,ord:[],ready:!1};try{await document.fonts.load("700 40px 'Barlow Condensed'")}catch{}if(await To(60),Ft!==t)return;let e=t.t=th(n.track);n.showLine=!1,Fm();for(let s of n.cars){let r=os(s.id);Object.assign(r,{name:s.name,color:s.color,bot:!0,ex:0,ez:0,eyaw:0,snap:null}),ho(e,r,s.slot),t.cars.push(r),t.byId.set(s.id,r)}let i=ve.tier==="high"?"mid":ve.tier;t.w=od(e,n,i),Ze.toneMappingExposure=t.w.pal.exp,t.env=i==="low"?null:Om(t.w),t.f=new So(t.w.scene,n.cars,i,t.w.pal,t.env?.texture);for(let s of t.f.items.values())s.tag.material.opacity=0;t.cam=null,t.ready=!0,aa.send({t:"loaded"}),Xe.classList.add("show"),Js=performance.now(),Io||(Io=!0,requestAnimationFrame(fh))}function w1(n,t,e,i){let s=Xe.dataset.screen;if(s!=="home"&&s!=="hall")return;let r=n.t,a=n.byId.get(n.ord[1]?.[0]??n.cars[0].id)||n.cars[0],o=r.n,l=n.cam,c=l?((l.i-a.i)%o+o)%o:0;if(!l||i-l.t0>9e3||c>24&&c<o-26&&i-l.t0>2500&&c>60){let f=(a.i+38)%o,g=Math.random()<.5?1:-1,v=(g>0?r.lr[f]:r.ll[f])-1.6,x=1.6+Math.random()*3.4;l=n.cam={i:f,t0:i,p:new G(r.x[f]-r.tz[f]*v*g,r.h[f]+x,r.z[f]+r.tx[f]*v*g),look:null}}let u=Ys.set(a.x,a.y+.7,a.z);l.look=l.look?l.look.lerp(u,1-Math.exp(-t*7)):u.clone(),fe.position.copy(l.p),fe.up.set(0,1,0),fe.lookAt(l.look);let d=l.p.distanceTo(l.look),h=Math.max(24,Math.min(58,1500/d));fe.fov+=(h-fe.fov)*Math.min(1,t*3),fe.updateProjectionMatrix(),innerWidth>900?fe.setViewOffset(innerWidth,innerHeight,-innerWidth*.17,0,innerWidth,innerHeight):fe.clearViewOffset(),n.w.scene.fog.near=n.w.pal.fog[0],n.w.scene.fog.far=n.w.pal.fog[1];for(let f of n.cars)n.f.pose(f.id,f,t,fe,!0);n.f.end(t,Ze.domElement.height*.9),n.w.follow(a,fe),n.w.time(i/1e3),Ze.render(n.w.scene,fe),fe.clearViewOffset()}{let n=new URLSearchParams(location.search).get("r");n?(history.replaceState(null,"",location.pathname+location.hash),Cm(n)):xs()}location.hash==="#debug"&&(window.__dbg={board:We,get G(){return Ft},perf:ve,get R3(){return Ze},cam3:fe,input:Tn,snd:nd,showResults:Wm,clock:Ke,get mode(){return Rn},get net(){return ge}});
