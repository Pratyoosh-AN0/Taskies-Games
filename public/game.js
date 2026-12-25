var rv=Object.create;var Yf=Object.defineProperty;var av=Object.getOwnPropertyDescriptor;var ov=Object.getOwnPropertyNames;var lv=Object.getPrototypeOf,cv=Object.prototype.hasOwnProperty;var hv=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},Qm=(n,t)=>{for(var e in t)Yf(n,e,{get:t[e],enumerable:!0})},uv=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of ov(t))!cv.call(n,s)&&s!==e&&Yf(n,s,{get:()=>t[s],enumerable:!(i=av(t,s))||i.enumerable});return n};var fv=(n,t,e)=>(e=n!=null?rv(lv(n)):{},uv(t||!n||!n.__esModule?Yf(e,"default",{value:n,enumerable:!0}):e,n));var gx=hv((px,mx)=>{var dx=(function(){var n=function(v,y){var M=236,w=17,b=v,_=e[y],S=null,E=0,T=null,I=[],D={},L=function(X,J){E=b*4+17,S=(function(q){for(var Y=new Array(q),et=0;et<q;et+=1){Y[et]=new Array(q);for(var Rt=0;Rt<q;Rt+=1)Y[et][Rt]=null}return Y})(E),B(0,0),B(E-7,0),B(0,E-7),$(),Z(),j(X,J),b>=7&&nt(X),T==null&&(T=Ht(b,_,I)),lt(T,J)},B=function(X,J){for(var q=-1;q<=7;q+=1)if(!(X+q<=-1||E<=X+q))for(var Y=-1;Y<=7;Y+=1)J+Y<=-1||E<=J+Y||(0<=q&&q<=6&&(Y==0||Y==6)||0<=Y&&Y<=6&&(q==0||q==6)||2<=q&&q<=4&&2<=Y&&Y<=4?S[X+q][J+Y]=!0:S[X+q][J+Y]=!1)},z=function(){for(var X=0,J=0,q=0;q<8;q+=1){L(!0,q);var Y=s.getLostPoint(D);(q==0||X>Y)&&(X=Y,J=q)}return J},Z=function(){for(var X=8;X<E-8;X+=1)S[X][6]==null&&(S[X][6]=X%2==0);for(var J=8;J<E-8;J+=1)S[6][J]==null&&(S[6][J]=J%2==0)},$=function(){for(var X=s.getPatternPosition(b),J=0;J<X.length;J+=1)for(var q=0;q<X.length;q+=1){var Y=X[J],et=X[q];if(S[Y][et]==null)for(var Rt=-2;Rt<=2;Rt+=1)for(var St=-2;St<=2;St+=1)Rt==-2||Rt==2||St==-2||St==2||Rt==0&&St==0?S[Y+Rt][et+St]=!0:S[Y+Rt][et+St]=!1}},nt=function(X){for(var J=s.getBCHTypeNumber(b),q=0;q<18;q+=1){var Y=!X&&(J>>q&1)==1;S[Math.floor(q/3)][q%3+E-8-3]=Y}for(var q=0;q<18;q+=1){var Y=!X&&(J>>q&1)==1;S[q%3+E-8-3][Math.floor(q/3)]=Y}},j=function(X,J){for(var q=_<<3|J,Y=s.getBCHTypeInfo(q),et=0;et<15;et+=1){var Rt=!X&&(Y>>et&1)==1;et<6?S[et][8]=Rt:et<8?S[et+1][8]=Rt:S[E-15+et][8]=Rt}for(var et=0;et<15;et+=1){var Rt=!X&&(Y>>et&1)==1;et<8?S[8][E-et-1]=Rt:et<9?S[8][15-et-1+1]=Rt:S[8][15-et-1]=Rt}S[E-8][8]=!X},lt=function(X,J){for(var q=-1,Y=E-1,et=7,Rt=0,St=s.getMaskFunction(J),Ct=E-1;Ct>0;Ct-=2)for(Ct==6&&(Ct-=1);;){for(var le=0;le<2;le+=1)if(S[Y][Ct-le]==null){var ct=!1;Rt<X.length&&(ct=(X[Rt]>>>et&1)==1);var mt=St(Y,Ct-le);mt&&(ct=!ct),S[Y][Ct-le]=ct,et-=1,et==-1&&(Rt+=1,et=7)}if(Y+=q,Y<0||E<=Y){Y-=q,q=-q;break}}},yt=function(X,J){for(var q=0,Y=0,et=0,Rt=new Array(J.length),St=new Array(J.length),Ct=0;Ct<J.length;Ct+=1){var le=J[Ct].dataCount,ct=J[Ct].totalCount-le;Y=Math.max(Y,le),et=Math.max(et,ct),Rt[Ct]=new Array(le);for(var mt=0;mt<Rt[Ct].length;mt+=1)Rt[Ct][mt]=255&X.getBuffer()[mt+q];q+=le;var Mt=s.getErrorCorrectPolynomial(ct),Ut=a(Rt[Ct],Mt.getLength()-1),wt=Ut.mod(Mt);St[Ct]=new Array(Mt.getLength()-1);for(var mt=0;mt<St[Ct].length;mt+=1){var xe=mt+wt.getLength()-St[Ct].length;St[Ct][mt]=xe>=0?wt.getAt(xe):0}}for(var se=0,mt=0;mt<J.length;mt+=1)se+=J[mt].totalCount;for(var we=new Array(se),F=0,mt=0;mt<Y;mt+=1)for(var Ct=0;Ct<J.length;Ct+=1)mt<Rt[Ct].length&&(we[F]=Rt[Ct][mt],F+=1);for(var mt=0;mt<et;mt+=1)for(var Ct=0;Ct<J.length;Ct+=1)mt<St[Ct].length&&(we[F]=St[Ct][mt],F+=1);return we},Ht=function(X,J,q){for(var Y=o.getRSBlocks(X,J),et=l(),Rt=0;Rt<q.length;Rt+=1){var St=q[Rt];et.put(St.getMode(),4),et.put(St.getLength(),s.getLengthInBits(St.getMode(),X)),St.write(et)}for(var Ct=0,Rt=0;Rt<Y.length;Rt+=1)Ct+=Y[Rt].dataCount;if(et.getLengthInBits()>Ct*8)throw"code length overflow. ("+et.getLengthInBits()+">"+Ct*8+")";for(et.getLengthInBits()+4<=Ct*8&&et.put(0,4);et.getLengthInBits()%8!=0;)et.putBit(!1);for(;!(et.getLengthInBits()>=Ct*8||(et.put(M,8),et.getLengthInBits()>=Ct*8));)et.put(w,8);return yt(et,Y)};D.addData=function(X,J){J=J||"Byte";var q=null;switch(J){case"Numeric":q=c(X);break;case"Alphanumeric":q=u(X);break;case"Byte":q=f(X);break;case"Kanji":q=h(X);break;default:throw"mode:"+J}I.push(q),T=null},D.isDark=function(X,J){if(X<0||E<=X||J<0||E<=J)throw X+","+J;return S[X][J]},D.getModuleCount=function(){return E},D.make=function(){if(b<1){for(var X=1;X<40;X++){for(var J=o.getRSBlocks(X,_),q=l(),Y=0;Y<I.length;Y++){var et=I[Y];q.put(et.getMode(),4),q.put(et.getLength(),s.getLengthInBits(et.getMode(),X)),et.write(q)}for(var Rt=0,Y=0;Y<J.length;Y++)Rt+=J[Y].dataCount;if(q.getLengthInBits()<=Rt*8)break}b=X}L(!1,z())},D.createTableTag=function(X,J){X=X||2,J=typeof J>"u"?X*4:J;var q="";q+='<table style="',q+=" border-width: 0px; border-style: none;",q+=" border-collapse: collapse;",q+=" padding: 0px; margin: "+J+"px;",q+='">',q+="<tbody>";for(var Y=0;Y<D.getModuleCount();Y+=1){q+="<tr>";for(var et=0;et<D.getModuleCount();et+=1)q+='<td style="',q+=" border-width: 0px; border-style: none;",q+=" border-collapse: collapse;",q+=" padding: 0px; margin: 0px;",q+=" width: "+X+"px;",q+=" height: "+X+"px;",q+=" background-color: ",q+=D.isDark(Y,et)?"#000000":"#ffffff",q+=";",q+='"/>';q+="</tr>"}return q+="</tbody>",q+="</table>",q},D.createSvgTag=function(X,J,q,Y){var et={};typeof arguments[0]=="object"&&(et=arguments[0],X=et.cellSize,J=et.margin,q=et.alt,Y=et.title),X=X||2,J=typeof J>"u"?X*4:J,q=typeof q=="string"?{text:q}:q||{},q.text=q.text||null,q.id=q.text?q.id||"qrcode-description":null,Y=typeof Y=="string"?{text:Y}:Y||{},Y.text=Y.text||null,Y.id=Y.text?Y.id||"qrcode-title":null;var Rt=D.getModuleCount()*X+J*2,St,Ct,le,ct,mt="",Mt;for(Mt="l"+X+",0 0,"+X+" -"+X+",0 0,-"+X+"z ",mt+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',mt+=et.scalable?"":' width="'+Rt+'px" height="'+Rt+'px"',mt+=' viewBox="0 0 '+Rt+" "+Rt+'" ',mt+=' preserveAspectRatio="xMinYMin meet"',mt+=Y.text||q.text?' role="img" aria-labelledby="'+Jt([Y.id,q.id].join(" ").trim())+'"':"",mt+=">",mt+=Y.text?'<title id="'+Jt(Y.id)+'">'+Jt(Y.text)+"</title>":"",mt+=q.text?'<description id="'+Jt(q.id)+'">'+Jt(q.text)+"</description>":"",mt+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',mt+='<path d="',le=0;le<D.getModuleCount();le+=1)for(ct=le*X+J,St=0;St<D.getModuleCount();St+=1)D.isDark(le,St)&&(Ct=St*X+J,mt+="M"+Ct+","+ct+Mt);return mt+='" stroke="transparent" fill="black"/>',mt+="</svg>",mt},D.createDataURL=function(X,J){X=X||2,J=typeof J>"u"?X*4:J;var q=D.getModuleCount()*X+J*2,Y=J,et=q-J;return m(q,q,function(Rt,St){if(Y<=Rt&&Rt<et&&Y<=St&&St<et){var Ct=Math.floor((Rt-Y)/X),le=Math.floor((St-Y)/X);return D.isDark(le,Ct)?0:1}else return 1})},D.createImgTag=function(X,J,q){X=X||2,J=typeof J>"u"?X*4:J;var Y=D.getModuleCount()*X+J*2,et="";return et+="<img",et+=' src="',et+=D.createDataURL(X,J),et+='"',et+=' width="',et+=Y,et+='"',et+=' height="',et+=Y,et+='"',q&&(et+=' alt="',et+=Jt(q),et+='"'),et+="/>",et};var Jt=function(X){for(var J="",q=0;q<X.length;q+=1){var Y=X.charAt(q);switch(Y){case"<":J+="&lt;";break;case">":J+="&gt;";break;case"&":J+="&amp;";break;case'"':J+="&quot;";break;default:J+=Y;break}}return J},at=function(X){var J=1;X=typeof X>"u"?J*2:X;var q=D.getModuleCount()*J+X*2,Y=X,et=q-X,Rt,St,Ct,le,ct,mt={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},Mt={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},Ut="";for(Rt=0;Rt<q;Rt+=2){for(Ct=Math.floor((Rt-Y)/J),le=Math.floor((Rt+1-Y)/J),St=0;St<q;St+=1)ct="\u2588",Y<=St&&St<et&&Y<=Rt&&Rt<et&&D.isDark(Ct,Math.floor((St-Y)/J))&&(ct=" "),Y<=St&&St<et&&Y<=Rt+1&&Rt+1<et&&D.isDark(le,Math.floor((St-Y)/J))?ct+=" ":ct+="\u2588",Ut+=X<1&&Rt+1>=et?Mt[ct]:mt[ct];Ut+=`
`}return q%2&&X>0?Ut.substring(0,Ut.length-q-1)+Array(q+1).join("\u2580"):Ut.substring(0,Ut.length-1)};return D.createASCII=function(X,J){if(X=X||1,X<2)return at(J);X-=1,J=typeof J>"u"?X*2:J;var q=D.getModuleCount()*X+J*2,Y=J,et=q-J,Rt,St,Ct,le,ct=Array(X+1).join("\u2588\u2588"),mt=Array(X+1).join("  "),Mt="",Ut="";for(Rt=0;Rt<q;Rt+=1){for(Ct=Math.floor((Rt-Y)/X),Ut="",St=0;St<q;St+=1)le=1,Y<=St&&St<et&&Y<=Rt&&Rt<et&&D.isDark(Ct,Math.floor((St-Y)/X))&&(le=0),Ut+=le?ct:mt;for(Ct=0;Ct<X;Ct+=1)Mt+=Ut+`
`}return Mt.substring(0,Mt.length-1)},D.renderTo2dContext=function(X,J){J=J||2;for(var q=D.getModuleCount(),Y=0;Y<q;Y++)for(var et=0;et<q;et++)X.fillStyle=D.isDark(Y,et)?"black":"white",X.fillRect(Y*J,et*J,J,J)},D};n.stringToBytesFuncs={default:function(v){for(var y=[],M=0;M<v.length;M+=1){var w=v.charCodeAt(M);y.push(w&255)}return y}},n.stringToBytes=n.stringToBytesFuncs.default,n.createStringToBytes=function(v,y){var M=(function(){for(var b=x(v),_=function(){var Z=b.read();if(Z==-1)throw"eof";return Z},S=0,E={};;){var T=b.read();if(T==-1)break;var I=_(),D=_(),L=_(),B=String.fromCharCode(T<<8|I),z=D<<8|L;E[B]=z,S+=1}if(S!=y)throw S+" != "+y;return E})(),w=63;return function(b){for(var _=[],S=0;S<b.length;S+=1){var E=b.charCodeAt(S);if(E<128)_.push(E);else{var T=M[b.charAt(S)];typeof T=="number"?(T&255)==T?_.push(T):(_.push(T>>>8),_.push(T&255)):_.push(w)}}return _}};var t={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},e={L:1,M:0,Q:3,H:2},i={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},s=(function(){var v=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],y=1335,M=7973,w=21522,b={},_=function(S){for(var E=0;S!=0;)E+=1,S>>>=1;return E};return b.getBCHTypeInfo=function(S){for(var E=S<<10;_(E)-_(y)>=0;)E^=y<<_(E)-_(y);return(S<<10|E)^w},b.getBCHTypeNumber=function(S){for(var E=S<<12;_(E)-_(M)>=0;)E^=M<<_(E)-_(M);return S<<12|E},b.getPatternPosition=function(S){return v[S-1]},b.getMaskFunction=function(S){switch(S){case i.PATTERN000:return function(E,T){return(E+T)%2==0};case i.PATTERN001:return function(E,T){return E%2==0};case i.PATTERN010:return function(E,T){return T%3==0};case i.PATTERN011:return function(E,T){return(E+T)%3==0};case i.PATTERN100:return function(E,T){return(Math.floor(E/2)+Math.floor(T/3))%2==0};case i.PATTERN101:return function(E,T){return E*T%2+E*T%3==0};case i.PATTERN110:return function(E,T){return(E*T%2+E*T%3)%2==0};case i.PATTERN111:return function(E,T){return(E*T%3+(E+T)%2)%2==0};default:throw"bad maskPattern:"+S}},b.getErrorCorrectPolynomial=function(S){for(var E=a([1],0),T=0;T<S;T+=1)E=E.multiply(a([1,r.gexp(T)],0));return E},b.getLengthInBits=function(S,E){if(1<=E&&E<10)switch(S){case t.MODE_NUMBER:return 10;case t.MODE_ALPHA_NUM:return 9;case t.MODE_8BIT_BYTE:return 8;case t.MODE_KANJI:return 8;default:throw"mode:"+S}else if(E<27)switch(S){case t.MODE_NUMBER:return 12;case t.MODE_ALPHA_NUM:return 11;case t.MODE_8BIT_BYTE:return 16;case t.MODE_KANJI:return 10;default:throw"mode:"+S}else if(E<41)switch(S){case t.MODE_NUMBER:return 14;case t.MODE_ALPHA_NUM:return 13;case t.MODE_8BIT_BYTE:return 16;case t.MODE_KANJI:return 12;default:throw"mode:"+S}else throw"type:"+E},b.getLostPoint=function(S){for(var E=S.getModuleCount(),T=0,I=0;I<E;I+=1)for(var D=0;D<E;D+=1){for(var L=0,B=S.isDark(I,D),z=-1;z<=1;z+=1)if(!(I+z<0||E<=I+z))for(var Z=-1;Z<=1;Z+=1)D+Z<0||E<=D+Z||z==0&&Z==0||B==S.isDark(I+z,D+Z)&&(L+=1);L>5&&(T+=3+L-5)}for(var I=0;I<E-1;I+=1)for(var D=0;D<E-1;D+=1){var $=0;S.isDark(I,D)&&($+=1),S.isDark(I+1,D)&&($+=1),S.isDark(I,D+1)&&($+=1),S.isDark(I+1,D+1)&&($+=1),($==0||$==4)&&(T+=3)}for(var I=0;I<E;I+=1)for(var D=0;D<E-6;D+=1)S.isDark(I,D)&&!S.isDark(I,D+1)&&S.isDark(I,D+2)&&S.isDark(I,D+3)&&S.isDark(I,D+4)&&!S.isDark(I,D+5)&&S.isDark(I,D+6)&&(T+=40);for(var D=0;D<E;D+=1)for(var I=0;I<E-6;I+=1)S.isDark(I,D)&&!S.isDark(I+1,D)&&S.isDark(I+2,D)&&S.isDark(I+3,D)&&S.isDark(I+4,D)&&!S.isDark(I+5,D)&&S.isDark(I+6,D)&&(T+=40);for(var nt=0,D=0;D<E;D+=1)for(var I=0;I<E;I+=1)S.isDark(I,D)&&(nt+=1);var j=Math.abs(100*nt/E/E-50)/5;return T+=j*10,T},b})(),r=(function(){for(var v=new Array(256),y=new Array(256),M=0;M<8;M+=1)v[M]=1<<M;for(var M=8;M<256;M+=1)v[M]=v[M-4]^v[M-5]^v[M-6]^v[M-8];for(var M=0;M<255;M+=1)y[v[M]]=M;var w={};return w.glog=function(b){if(b<1)throw"glog("+b+")";return y[b]},w.gexp=function(b){for(;b<0;)b+=255;for(;b>=256;)b-=255;return v[b]},w})();function a(v,y){if(typeof v.length>"u")throw v.length+"/"+y;var M=(function(){for(var b=0;b<v.length&&v[b]==0;)b+=1;for(var _=new Array(v.length-b+y),S=0;S<v.length-b;S+=1)_[S]=v[S+b];return _})(),w={};return w.getAt=function(b){return M[b]},w.getLength=function(){return M.length},w.multiply=function(b){for(var _=new Array(w.getLength()+b.getLength()-1),S=0;S<w.getLength();S+=1)for(var E=0;E<b.getLength();E+=1)_[S+E]^=r.gexp(r.glog(w.getAt(S))+r.glog(b.getAt(E)));return a(_,0)},w.mod=function(b){if(w.getLength()-b.getLength()<0)return w;for(var _=r.glog(w.getAt(0))-r.glog(b.getAt(0)),S=new Array(w.getLength()),E=0;E<w.getLength();E+=1)S[E]=w.getAt(E);for(var E=0;E<b.getLength();E+=1)S[E]^=r.gexp(r.glog(b.getAt(E))+_);return a(S,0).mod(b)},w}var o=(function(){var v=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],y=function(b,_){var S={};return S.totalCount=b,S.dataCount=_,S},M={},w=function(b,_){switch(_){case e.L:return v[(b-1)*4+0];case e.M:return v[(b-1)*4+1];case e.Q:return v[(b-1)*4+2];case e.H:return v[(b-1)*4+3];default:return}};return M.getRSBlocks=function(b,_){var S=w(b,_);if(typeof S>"u")throw"bad rs block @ typeNumber:"+b+"/errorCorrectionLevel:"+_;for(var E=S.length/3,T=[],I=0;I<E;I+=1)for(var D=S[I*3+0],L=S[I*3+1],B=S[I*3+2],z=0;z<D;z+=1)T.push(y(L,B));return T},M})(),l=function(){var v=[],y=0,M={};return M.getBuffer=function(){return v},M.getAt=function(w){var b=Math.floor(w/8);return(v[b]>>>7-w%8&1)==1},M.put=function(w,b){for(var _=0;_<b;_+=1)M.putBit((w>>>b-_-1&1)==1)},M.getLengthInBits=function(){return y},M.putBit=function(w){var b=Math.floor(y/8);v.length<=b&&v.push(0),w&&(v[b]|=128>>>y%8),y+=1},M},c=function(v){var y=t.MODE_NUMBER,M=v,w={};w.getMode=function(){return y},w.getLength=function(S){return M.length},w.write=function(S){for(var E=M,T=0;T+2<E.length;)S.put(b(E.substring(T,T+3)),10),T+=3;T<E.length&&(E.length-T==1?S.put(b(E.substring(T,T+1)),4):E.length-T==2&&S.put(b(E.substring(T,T+2)),7))};var b=function(S){for(var E=0,T=0;T<S.length;T+=1)E=E*10+_(S.charAt(T));return E},_=function(S){if("0"<=S&&S<="9")return S.charCodeAt(0)-48;throw"illegal char :"+S};return w},u=function(v){var y=t.MODE_ALPHA_NUM,M=v,w={};w.getMode=function(){return y},w.getLength=function(_){return M.length},w.write=function(_){for(var S=M,E=0;E+1<S.length;)_.put(b(S.charAt(E))*45+b(S.charAt(E+1)),11),E+=2;E<S.length&&_.put(b(S.charAt(E)),6)};var b=function(_){if("0"<=_&&_<="9")return _.charCodeAt(0)-48;if("A"<=_&&_<="Z")return _.charCodeAt(0)-65+10;switch(_){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+_}};return w},f=function(v){var y=t.MODE_8BIT_BYTE,M=v,w=n.stringToBytes(v),b={};return b.getMode=function(){return y},b.getLength=function(_){return w.length},b.write=function(_){for(var S=0;S<w.length;S+=1)_.put(w[S],8)},b},h=function(v){var y=t.MODE_KANJI,M=v,w=n.stringToBytesFuncs.SJIS;if(!w)throw"sjis not supported.";(function(S,E){var T=w(S);if(T.length!=2||(T[0]<<8|T[1])!=E)throw"sjis not supported."})("\u53CB",38726);var b=w(v),_={};return _.getMode=function(){return y},_.getLength=function(S){return~~(b.length/2)},_.write=function(S){for(var E=b,T=0;T+1<E.length;){var I=(255&E[T])<<8|255&E[T+1];if(33088<=I&&I<=40956)I-=33088;else if(57408<=I&&I<=60351)I-=49472;else throw"illegal char at "+(T+1)+"/"+I;I=(I>>>8&255)*192+(I&255),S.put(I,13),T+=2}if(T<E.length)throw"illegal char at "+(T+1)},_},d=function(){var v=[],y={};return y.writeByte=function(M){v.push(M&255)},y.writeShort=function(M){y.writeByte(M),y.writeByte(M>>>8)},y.writeBytes=function(M,w,b){w=w||0,b=b||M.length;for(var _=0;_<b;_+=1)y.writeByte(M[_+w])},y.writeString=function(M){for(var w=0;w<M.length;w+=1)y.writeByte(M.charCodeAt(w))},y.toByteArray=function(){return v},y.toString=function(){var M="";M+="[";for(var w=0;w<v.length;w+=1)w>0&&(M+=","),M+=v[w];return M+="]",M},y},p=function(){var v=0,y=0,M=0,w="",b={},_=function(E){w+=String.fromCharCode(S(E&63))},S=function(E){if(!(E<0)){if(E<26)return 65+E;if(E<52)return 97+(E-26);if(E<62)return 48+(E-52);if(E==62)return 43;if(E==63)return 47}throw"n:"+E};return b.writeByte=function(E){for(v=v<<8|E&255,y+=8,M+=1;y>=6;)_(v>>>y-6),y-=6},b.flush=function(){if(y>0&&(_(v<<6-y),v=0,y=0),M%3!=0)for(var E=3-M%3,T=0;T<E;T+=1)w+="="},b.toString=function(){return w},b},x=function(v){var y=v,M=0,w=0,b=0,_={};_.read=function(){for(;b<8;){if(M>=y.length){if(b==0)return-1;throw"unexpected end of file./"+b}var E=y.charAt(M);if(M+=1,E=="=")return b=0,-1;if(E.match(/^\s$/))continue;w=w<<6|S(E.charCodeAt(0)),b+=6}var T=w>>>b-8&255;return b-=8,T};var S=function(E){if(65<=E&&E<=90)return E-65;if(97<=E&&E<=122)return E-97+26;if(48<=E&&E<=57)return E-48+52;if(E==43)return 62;if(E==47)return 63;throw"c:"+E};return _},g=function(v,y){var M=v,w=y,b=new Array(v*y),_={};_.setPixel=function(I,D,L){b[D*M+I]=L},_.write=function(I){I.writeString("GIF87a"),I.writeShort(M),I.writeShort(w),I.writeByte(128),I.writeByte(0),I.writeByte(0),I.writeByte(0),I.writeByte(0),I.writeByte(0),I.writeByte(255),I.writeByte(255),I.writeByte(255),I.writeString(","),I.writeShort(0),I.writeShort(0),I.writeShort(M),I.writeShort(w),I.writeByte(0);var D=2,L=E(D);I.writeByte(D);for(var B=0;L.length-B>255;)I.writeByte(255),I.writeBytes(L,B,255),B+=255;I.writeByte(L.length-B),I.writeBytes(L,B,L.length-B),I.writeByte(0),I.writeString(";")};var S=function(I){var D=I,L=0,B=0,z={};return z.write=function(Z,$){if(Z>>>$)throw"length over";for(;L+$>=8;)D.writeByte(255&(Z<<L|B)),$-=8-L,Z>>>=8-L,B=0,L=0;B=Z<<L|B,L=L+$},z.flush=function(){L>0&&D.writeByte(B)},z},E=function(I){for(var D=1<<I,L=(1<<I)+1,B=I+1,z=T(),Z=0;Z<D;Z+=1)z.add(String.fromCharCode(Z));z.add(String.fromCharCode(D)),z.add(String.fromCharCode(L));var $=d(),nt=S($);nt.write(D,B);var j=0,lt=String.fromCharCode(b[j]);for(j+=1;j<b.length;){var yt=String.fromCharCode(b[j]);j+=1,z.contains(lt+yt)?lt=lt+yt:(nt.write(z.indexOf(lt),B),z.size()<4095&&(z.size()==1<<B&&(B+=1),z.add(lt+yt)),lt=yt)}return nt.write(z.indexOf(lt),B),nt.write(L,B),nt.flush(),$.toByteArray()},T=function(){var I={},D=0,L={};return L.add=function(B){if(L.contains(B))throw"dup key:"+B;I[B]=D,D+=1},L.size=function(){return D},L.indexOf=function(B){return I[B]},L.contains=function(B){return typeof I[B]<"u"},L};return _},m=function(v,y,M){for(var w=g(v,y),b=0;b<y;b+=1)for(var _=0;_<v;_+=1)w.setPixel(_,b,M(_,b));var S=d();w.write(S);for(var E=p(),T=S.toByteArray(),I=0;I<T.length;I+=1)E.writeByte(T[I]);return E.flush(),"data:image/gif;base64,"+E};return n})();(function(){dx.stringToBytesFuncs["UTF-8"]=function(n){function t(e){for(var i=[],s=0;s<e.length;s++){var r=e.charCodeAt(s);r<128?i.push(r):r<2048?i.push(192|r>>6,128|r&63):r<55296||r>=57344?i.push(224|r>>12,128|r>>6&63,128|r&63):(s++,r=65536+((r&1023)<<10|e.charCodeAt(s)&1023),i.push(240|r>>18,128|r>>12&63,128|r>>6&63,128|r&63))}return i}return t(n)}})();(function(n){typeof define=="function"&&define.amd?define([],n):typeof px=="object"&&(mx.exports=n())})(function(){return dx})});var V0=0,Nd=1,W0=2;var El=1,qh=2,qa=3,Ci=0,On=1,rn=2,kr=0,Ya=1,ss=2,Ud=3,Fd=4,X0=5;var zr=100,q0=101,Y0=102,$0=103,Z0=104,J0=200,K0=201,j0=202,Q0=203,Od=204,Bd=205,tg=206,eg=207,ng=208,ig=209,sg=210,rg=211,ag=212,og=213,lg=214,ah=0,oh=1,lh=2,La=3,ch=4,hh=5,uh=6,fh=7,Tl=0,cg=1,hg=2,rs=0,kd=1,zd=2,Hd=3,Al=4,Gd=5,Vd=6,Wd=7;var Xd=300,Is=301,nr=302,Rl=303,Cl=304,As=1e3,Ji=1001,dh=1002,fn=1003,Yh=1004;var qd=1005;var Un=1006,ug=1007;var Ps=1008;var ni=1009,Yd=1010,$d=1011,$a=1012,$h=1013,di=1014,pi=1015,Kn=1016,Zh=1017,Jh=1018,Hr=1020,Zd=35902,Jd=35899,Kd=1021,jd=1022,mi=1023,Qi=1026,as=1027,Kh=1028,jh=1029,ir=1030,Qh=1031;var tu=1033,Il=33776,Pl=33777,Ll=33778,Dl=33779,eu=35840,nu=35841,iu=35842,su=35843,ru=36196,au=37492,ou=37496,lu=37488,cu=37489,Nl=37490,hu=37491,uu=37808,fu=37809,du=37810,pu=37811,mu=37812,gu=37813,xu=37814,vu=37815,_u=37816,yu=37817,Mu=37818,bu=37819,Su=37820,wu=37821,Eu=36492,Tu=36494,Au=36495,Ru=36283,Cu=36284,Ul=36285,Iu=36286;var Vo=2300,ph=2301,sh=2302,Sd=2303,wd=2400,Ed=2401,Td=2402;var fg=3200;var Za=0,dg=1,ki="",ln="srgb",Wo="srgb-linear",Xo="linear",qe="srgb";var rh=7680;var pg=519,mg=512,gg=513,xg=514,Qd=515,vg=516,_g=517,tp=518,ep=519,np=35044,os=35048;var ip="300 es",Ai=2e3,Da=2001;function dv(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var pv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(pv.Float16Array=Float16Array);function mv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function qo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function yg(){let n=qo("canvas");return n.style.display="block",n}var t0={},Na=null;function Yo(...n){let t="THREE."+n.shift();Na?Na("log",t,...n):console.log(t,...n)}function Mg(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ye(...n){n=Mg(n);let t="THREE."+n.shift();if(Na)Na("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function _e(...n){n=Mg(n);let t="THREE."+n.shift();if(Na)Na("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ri(...n){let t=n.join(" ");t in t0||(t0[t]=!0,ye(...n))}function bg(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Sg={[ah]:ah,[lh]:uh,[ch]:ch,[La]:hh,[oh]:oh,[uh]:lh,[fh]:fh,[hh]:La},ts=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var $f=Math.PI/180,mh=180/Math.PI;function sr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]+"-"+Gn[t&255]+Gn[t>>8&255]+"-"+Gn[t>>16&15|64]+Gn[t>>24&255]+"-"+Gn[e&63|128]+Gn[e>>8&255]+"-"+Gn[e>>16&255]+Gn[e>>24&255]+Gn[i&255]+Gn[i>>8&255]+Gn[i>>16&255]+Gn[i>>24&255]).toLowerCase()}function Pe(n,t,e){return Math.max(t,Math.min(e,n))}function gv(n,t){return(n%t+t)%t}function Zf(n,t,e){return(1-e)*n+e*t}function Pu(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Lu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wg(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Lu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Eg(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Lu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var cp=class cp{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};cp.prototype.isVector2=!0;var vt=cp,wn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],h=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(f!==x||l!==h||c!==d||u!==p){let g=l*h+c*d+u*p+f*x;g<0&&(h=-h,d=-d,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),y=Math.sin(v);m=Math.sin(m*v)/y,o=Math.sin(o*v)/y,l=l*m+h*o,c=c*m+d*o,u=u*m+p*o,f=f*m+x*o}else{l=l*m+h*o,c=c*m+d*o,u=u*m+p*o,f=f*m+x*o;let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[a],h=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+u*f+l*d-c*h,t[e+1]=l*p+u*h+c*f-o*d,t[e+2]=c*p+u*d+o*h-l*f,t[e+3]=u*p-o*f-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),f=o(r/2),h=l(i/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=i+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},hp=class hp{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(e0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(e0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*u,this.y=i+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Jf.copy(this).projectOnVector(t),this.sub(Jf)}reflect(t){return this.sub(Jf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hp.prototype.isVector3=!0;var O=hp,Jf=new O,e0=new wn,up=class up{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],p=i[8],x=s[0],g=s[3],m=s[6],v=s[1],y=s[4],M=s[7],w=s[2],b=s[5],_=s[8];return r[0]=a*x+o*v+l*w,r[3]=a*g+o*y+l*b,r[6]=a*m+o*M+l*_,r[1]=c*x+u*v+f*w,r[4]=c*g+u*y+f*b,r[7]=c*m+u*M+f*_,r[2]=h*x+d*v+p*w,r[5]=h*g+d*y+p*b,r[8]=h*m+d*M+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,h=o*l-u*r,d=c*r-a*l,p=e*f+i*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(s*c-u*i)*x,t[2]=(o*i-s*a)*x,t[3]=h*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kf.makeScale(t,e)),this}rotate(t){return Ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kf.makeRotation(-t)),this}translate(t,e){return Ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};up.prototype.isMatrix3=!0;var be=up,Kf=new be,n0=new be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),i0=new be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xv(){let n={enabled:!0,workingColorSpace:Wo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===qe&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===qe&&(s.r=Pa(s.r),s.g=Pa(s.g),s.b=Pa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?Xo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Wo]:{primaries:t,whitePoint:i,transfer:Xo,toXYZ:n0,fromXYZ:i0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:i,transfer:qe,toXYZ:n0,fromXYZ:i0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),n}var Oe=xv();function Ts(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Pa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var da,gh=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{da===void 0&&(da=qo("canvas")),da.width=t.width,da.height=t.height;let s=da.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=da}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ts(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ts(e[i]/255)*255):e[i]=Ts(e[i]);return{data:e,width:t.width,height:t.height}}else return ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vv=0,Ua=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vv++}),this.uuid=sr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(jf(s[a].image)):r.push(jf(s[a]))}else r=jf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function jf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?gh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ye("Texture: Unable to serialize Texture."),{})}var _v=0,Qf=new O,$n=class n extends ts{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ji,s=Ji,r=Un,a=Ps,o=mi,l=ni,c=n.DEFAULT_ANISOTROPY,u=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_v++}),this.uuid=sr(),this.name="",this.source=new Ua(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qf).x}get height(){return this.source.getSize(Qf).y}get depth(){return this.source.getSize(Qf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ye(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ye(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case As:t.x=t.x-Math.floor(t.x);break;case Ji:t.x=t.x<0?0:1;break;case dh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case As:t.y=t.y-Math.floor(t.y);break;case Ji:t.y=t.y<0?0:1;break;case dh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=Xd;$n.DEFAULT_ANISOTROPY=1;var fp=class fp{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Pe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(d+1)/2,w=(m+1)/2,b=(u+h)/4,_=(f+x)/4,S=(p+g)/4;return y>M&&y>w?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=b/i,r=_/i):M>w?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=b/s,r=S/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=_/r,s=S/r),this.set(i,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(f-x)/v,this.z=(h-u)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this.w=Pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this.w=Pe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};fp.prototype.isVector4=!0;var Ye=fp,xh=class extends ts{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new $n({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ua(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends xh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},$o=class extends $n{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vh=class extends $n{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Xh=class Xh{constructor(t,e,i,s,r,a,o,l,c,u,f,h,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,f,h,d,p,x,g)}set(t,e,i,s,r,a,o,l,c,u,f,h,d,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=h,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xh().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/pa.setFromMatrixColumn(t,0).length(),r=1/pa.setFromMatrixColumn(t,1).length(),a=1/pa.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=a*u,d=a*f,p=o*u,x=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=h-x*c,e[9]=-o*l,e[2]=x-h*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,d=l*f,p=c*u,x=c*f;e[0]=h+x*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=d*o-p,e[6]=x+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,d=l*f,p=c*u,x=c*f;e[0]=h-x*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*u,e[9]=x-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,d=a*f,p=o*u,x=o*f;e[0]=l*u,e[4]=p*c-d,e[8]=h*c+x,e[1]=l*f,e[5]=x*c+h,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*u,e[4]=x-h*f,e[8]=p*f+d,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*f+p,e[10]=h-x*f}else if(t.order==="XZY"){let h=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+x,e[5]=a*u,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*u,e[10]=x*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yv,t,Mv)}lookAt(t,e,i){let s=this.elements;return ai.subVectors(t,e),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),Xs.crossVectors(i,ai),Xs.lengthSq()===0&&(Math.abs(i.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),Xs.crossVectors(i,ai)),Xs.normalize(),Sc.crossVectors(ai,Xs),s[0]=Xs.x,s[4]=Sc.x,s[8]=ai.x,s[1]=Xs.y,s[5]=Sc.y,s[9]=ai.y,s[2]=Xs.z,s[6]=Sc.z,s[10]=ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],p=i[2],x=i[6],g=i[10],m=i[14],v=i[3],y=i[7],M=i[11],w=i[15],b=s[0],_=s[4],S=s[8],E=s[12],T=s[1],I=s[5],D=s[9],L=s[13],B=s[2],z=s[6],Z=s[10],$=s[14],nt=s[3],j=s[7],lt=s[11],yt=s[15];return r[0]=a*b+o*T+l*B+c*nt,r[4]=a*_+o*I+l*z+c*j,r[8]=a*S+o*D+l*Z+c*lt,r[12]=a*E+o*L+l*$+c*yt,r[1]=u*b+f*T+h*B+d*nt,r[5]=u*_+f*I+h*z+d*j,r[9]=u*S+f*D+h*Z+d*lt,r[13]=u*E+f*L+h*$+d*yt,r[2]=p*b+x*T+g*B+m*nt,r[6]=p*_+x*I+g*z+m*j,r[10]=p*S+x*D+g*Z+m*lt,r[14]=p*E+x*L+g*$+m*yt,r[3]=v*b+y*T+M*B+w*nt,r[7]=v*_+y*I+M*z+w*j,r[11]=v*S+y*D+M*Z+w*lt,r[15]=v*E+y*L+M*$+w*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15],v=l*d-c*h,y=o*d-c*f,M=o*h-l*f,w=a*d-c*u,b=a*h-l*u,_=a*f-o*u;return e*(x*v-g*y+m*M)-i*(p*v-g*w+m*b)+s*(p*y-x*w+m*_)-r*(p*M-x*b+g*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=e*o-i*a,y=e*l-s*a,M=e*c-r*a,w=i*l-s*o,b=i*c-r*o,_=s*c-r*l,S=u*x-f*p,E=u*g-h*p,T=u*m-d*p,I=f*g-h*x,D=f*m-d*x,L=h*m-d*g,B=v*L-y*D+M*I+w*T-b*E+_*S;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/B;return t[0]=(o*L-l*D+c*I)*z,t[1]=(s*D-i*L-r*I)*z,t[2]=(x*_-g*b+m*w)*z,t[3]=(h*b-f*_-d*w)*z,t[4]=(l*T-a*L-c*E)*z,t[5]=(e*L-s*T+r*E)*z,t[6]=(g*M-p*_-m*y)*z,t[7]=(u*_-h*M+d*y)*z,t[8]=(a*D-o*T+c*S)*z,t[9]=(i*T-e*D-r*S)*z,t[10]=(p*b-x*M+m*v)*z,t[11]=(f*M-u*b-d*v)*z,t[12]=(o*E-a*I-l*S)*z,t[13]=(e*I-i*E+s*S)*z,t[14]=(x*y-p*w-g*v)*z,t[15]=(u*w-f*y+h*v)*z,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,h=r*c,d=r*u,p=r*f,x=a*u,g=a*f,m=o*f,v=l*c,y=l*u,M=l*f,w=i.x,b=i.y,_=i.z;return s[0]=(1-(x+m))*w,s[1]=(d+M)*w,s[2]=(p-y)*w,s[3]=0,s[4]=(d-M)*b,s[5]=(1-(h+m))*b,s[6]=(g+v)*b,s[7]=0,s[8]=(p+y)*_,s[9]=(g-v)*_,s[10]=(1-(h+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=pa.set(s[0],s[1],s[2]).length(),o=pa.set(s[4],s[5],s[6]).length(),l=pa.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Di.copy(this);let c=1/a,u=1/o,f=1/l;return Di.elements[0]*=c,Di.elements[1]*=c,Di.elements[2]*=c,Di.elements[4]*=u,Di.elements[5]*=u,Di.elements[6]*=u,Di.elements[8]*=f,Di.elements[9]*=f,Di.elements[10]*=f,e.setFromRotationMatrix(Di),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Ai,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(i-s),h=(e+t)/(e-t),d=(i+s)/(i-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Ai)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Da)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Ai,l=!1){let c=this.elements,u=2/(e-t),f=2/(i-s),h=-(e+t)/(e-t),d=-(i+s)/(i-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Ai)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Da)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Xh.prototype.isMatrix4=!0;var fe=Xh,pa=new O,Di=new fe,yv=new O(0,0,0),Mv=new O(1,1,1),Xs=new O,Sc=new O,ai=new O,s0=new fe,r0=new wn,Zn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return s0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(s0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return r0.setFromEuler(this),this.setFromQuaternion(r0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var Zo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bv=0,a0=new O,ma=new wn,Ms=new fe,wc=new O,Io=new O,Sv=new O,wv=new wn,o0=new O(1,0,0),l0=new O(0,1,0),c0=new O(0,0,1),h0={type:"added"},Ev={type:"removed"},ga={type:"childadded",child:null},td={type:"childremoved",child:null},ed=!0,nd=!0,Fn=class n extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bv++}),this.uuid=sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new O,e=new Zn,i=new wn,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new be}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=ed,this.matrixWorldAutoUpdate=nd,this.matrixWorldNeedsUpdate=!1,this.layers=new Zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ma.setFromAxisAngle(t,e),this.quaternion.multiply(ma),this}rotateOnWorldAxis(t,e){return ma.setFromAxisAngle(t,e),this.quaternion.premultiply(ma),this}rotateX(t){return this.rotateOnAxis(o0,t)}rotateY(t){return this.rotateOnAxis(l0,t)}rotateZ(t){return this.rotateOnAxis(c0,t)}translateOnAxis(t,e){return a0.copy(t).applyQuaternion(this.quaternion),this.position.add(a0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(o0,t)}translateY(t){return this.translateOnAxis(l0,t)}translateZ(t){return this.translateOnAxis(c0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ms.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?wc.copy(t):wc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ms.lookAt(Io,wc,this.up):Ms.lookAt(wc,Io,this.up),this.quaternion.setFromRotationMatrix(Ms),s&&(Ms.extractRotation(s.matrixWorld),ma.setFromRotationMatrix(Ms),this.quaternion.premultiply(ma.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(_e("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(h0),ga.child=t,this.dispatchEvent(ga),ga.child=null):_e("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ev),td.child=t,this.dispatchEvent(td),td.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ms.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ms.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ms),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(h0),ga.child=t,this.dispatchEvent(ga),ga.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,t,Sv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,wv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ed}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ed=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nd=t}};Fn.DEFAULT_UP=new O(0,1,0);var Ki=class extends Fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tv={type:"move"},Fa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ki,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ki,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ki,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ki;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Tg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},Tr={h:0,s:0,l:0};function id(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Xt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Oe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,Oe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Oe.workingColorSpace){if(t=gv(t,1),e=Pe(e,0,1),i=Pe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=id(a,r,t+1/3),this.g=id(a,r,t),this.b=id(a,r,t-1/3)}return Oe.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function i(r){r!==void 0&&parseFloat(r)<1&&ye("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ye("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ye("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let i=Tg[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ye("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}copyLinearToSRGB(t){return this.r=Pa(t.r),this.g=Pa(t.g),this.b=Pa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return Oe.workingToColorSpace(Vn.copy(this),t),Math.round(Pe(Vn.r*255,0,255))*65536+Math.round(Pe(Vn.g*255,0,255))*256+Math.round(Pe(Vn.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Oe.workingColorSpace){Oe.workingToColorSpace(Vn.copy(this),e);let i=Vn.r,s=Vn.g,r=Vn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Oe.workingColorSpace){return Oe.workingToColorSpace(Vn.copy(this),e),t.r=Vn.r,t.g=Vn.g,t.b=Vn.b,t}getStyle(t=ln){Oe.workingToColorSpace(Vn.copy(this),t);let e=Vn.r,i=Vn.g,s=Vn.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(Tr),Ni.s===0&&(Ni.h=Tr.h),Tr.s===0&&(Tr.h=Ni.h);let i=Zf(Ni.h,Tr.h,e),s=Zf(Ni.s,Tr.s,e),r=Zf(Ni.l,Tr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new Xt;Xt.NAMES=Tg;var Jo=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Xt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Rs=class extends Fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ui=new O,bs=new O,sd=new O,Ss=new O,xa=new O,va=new O,u0=new O,rd=new O,ad=new O,od=new O,ld=new Ye,cd=new Ye,hd=new Ye,Oa=class n{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ui.subVectors(t,e),s.cross(Ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ui.subVectors(s,e),bs.subVectors(i,e),sd.subVectors(t,e);let a=Ui.dot(Ui),o=Ui.dot(bs),l=Ui.dot(sd),c=bs.dot(bs),u=bs.dot(sd),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,p=(a*u-o*l)*h;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ss)===null?!1:Ss.x>=0&&Ss.y>=0&&Ss.x+Ss.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ss.x),l.addScaledVector(a,Ss.y),l.addScaledVector(o,Ss.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return ld.setScalar(0),cd.setScalar(0),hd.setScalar(0),ld.fromBufferAttribute(t,e),cd.fromBufferAttribute(t,i),hd.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ld,r.x),a.addScaledVector(cd,r.y),a.addScaledVector(hd,r.z),a}static isFrontFacing(t,e,i,s){return Ui.subVectors(i,e),bs.subVectors(t,e),Ui.cross(bs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ui.subVectors(this.c,this.b),bs.subVectors(this.a,this.b),Ui.cross(bs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;xa.subVectors(s,i),va.subVectors(r,i),rd.subVectors(t,i);let l=xa.dot(rd),c=va.dot(rd);if(l<=0&&c<=0)return e.copy(i);ad.subVectors(t,s);let u=xa.dot(ad),f=va.dot(ad);if(u>=0&&f<=u)return e.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(xa,a);od.subVectors(t,r);let d=xa.dot(od),p=va.dot(od);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(va,o);let g=u*p-d*f;if(g<=0&&f-u>=0&&d-p>=0)return u0.subVectors(r,s),o=(f-u)/(f-u+(d-p)),e.copy(s).addScaledVector(u0,o);let m=1/(g+x+h);return a=x*m,o=h*m,e.copy(i).addScaledVector(xa,a).addScaledVector(va,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},es=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Fi):Fi.fromBufferAttribute(r,a),Fi.applyMatrix4(t.matrixWorld),this.expandByPoint(Fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ec.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ec.copy(i.boundingBox)),Ec.applyMatrix4(t.matrixWorld),this.union(Ec)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Fi),Fi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Po),Tc.subVectors(this.max,Po),_a.subVectors(t.a,Po),ya.subVectors(t.b,Po),Ma.subVectors(t.c,Po),!ud(Av,_a,ya,Ma,Tc)))return!1;qs.subVectors(ya,_a),Ys.subVectors(Ma,ya),Ar.subVectors(_a,Ma);let e=[0,-qs.z,qs.y,0,-Ys.z,Ys.y,0,-Ar.z,Ar.y,qs.z,0,-qs.x,Ys.z,0,-Ys.x,Ar.z,0,-Ar.x,-qs.y,qs.x,0,-Ys.y,Ys.x,0,-Ar.y,Ar.x,0];return ud(e,_a,ya,Ma,Tc)?(Ac.crossVectors(qs,Ys),e=[Ac.x,Ac.y,Ac.z],ud(e,_a,ya,Ma,Tc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ws[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ws[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ws[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ws[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ws[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ws[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ws[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ws[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ws),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ws=[new O,new O,new O,new O,new O,new O,new O,new O],Fi=new O,Ec=new es,_a=new O,ya=new O,Ma=new O,qs=new O,Ys=new O,Ar=new O,Po=new O,Tc=new O,Ac=new O,Rr=new O,Av=[1,0,0,0,1,0,0,0,1];function ud(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Rr.fromArray(n,r);let o=s.x*Math.abs(Rr.x)+s.y*Math.abs(Rr.y)+s.z*Math.abs(Rr.z),l=t.dot(Rr),c=e.dot(Rr),u=i.dot(Rr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Sn=new O,Rc=new vt,Rv=0,Je=class extends ts{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=np,this.updateRanges=[],this.gpuType=pi,this.version=0,this._normalizationScale=t!==void 0?Lu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Rc.fromBufferAttribute(this,e),Rc.applyMatrix3(t),this.setXY(e,Rc.x,Rc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix3(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wg(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Eg(t,this.array)}};var Ko=class extends Je{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var jo=class extends Je{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var te=class extends Je{constructor(t,e,i){super(new Float32Array(t),e,i)}},Cv=new es,Lo=new O,fd=new O,ns=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Cv.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lo.subVectors(t,this.center);let e=Lo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Lo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lo.copy(t.center).add(fd)),this.expandByPoint(Lo.copy(t.center).sub(fd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Iv=0,Ti=new fe,dd=new Fn,ba=new O,oi=new es,Do=new es,$i=new O,Cc=new O,Ic=new O,Ae=class n extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Iv++}),this.uuid=sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dv(t)?jo:Ko)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new be().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ti.makeRotationFromQuaternion(t),this.applyMatrix4(Ti),this}rotateX(t){return Ti.makeRotationX(t),this.applyMatrix4(Ti),this}rotateY(t){return Ti.makeRotationY(t),this.applyMatrix4(Ti),this}rotateZ(t){return Ti.makeRotationZ(t),this.applyMatrix4(Ti),this}translate(t,e,i){return Ti.makeTranslation(t,e,i),this.applyMatrix4(Ti),this}scale(t,e,i){return Ti.makeScale(t,e,i),this.applyMatrix4(Ti),this}lookAt(t){return dd.lookAt(t),dd.updateMatrix(),this.applyMatrix4(dd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ba).negate(),this.translate(ba.x,ba.y,ba.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];oi.setFromBufferAttribute(r),this.morphTargetsRelative?(Cc.addVectors(this.boundingBox.min,oi.min),Ic.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(Cc),this.boundingBox.expandByPoint(Ic)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(oi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Do.setFromBufferAttribute(o),this.morphTargetsRelative?(Cc.addVectors(oi.min,Do.min),Ic.addVectors(oi.max,Do.max),oi.expandByPoint(Cc),oi.expandByPoint(Ic)):(oi.expandByPoint(Do.min),oi.expandByPoint(Do.max))}oi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)$i.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared($i));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)$i.fromBufferAttribute(o,c),l&&(ba.fromBufferAttribute(t,c),$i.add(ba)),s=Math.max(s,i.distanceToSquared($i))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&_e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){_e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Je(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let E=0;E<i.count;E++)o[E]=new O,l[E]=new O;let u=new O,f=new O,h=new O,d=new vt,p=new vt,x=new vt,g=new O,m=new O;function v(E,T,I){c[E]=c[T]=c[I]=1,u.fromBufferAttribute(i,E),f.fromBufferAttribute(i,T),h.fromBufferAttribute(i,I),d.fromBufferAttribute(r,E),p.fromBufferAttribute(r,T),x.fromBufferAttribute(r,I),f.sub(u),h.sub(u),p.sub(d),x.sub(d);let D=1/(p.x*x.y-x.x*p.y);isFinite(D)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(D),m.copy(h).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(D),o[E].add(g),o[T].add(g),o[I].add(g),l[E].add(m),l[T].add(m),l[I].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let E=0,T=y.length;E<T;++E){let I=y[E],D=I.start,L=I.count;for(let B=D,z=Math.min(t.count,D+L);B<z;B+=3)v(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let M=new O,w=new O,b=new O,_=new O;function S(E){b.fromBufferAttribute(s,E),_.copy(b);let T=o[E];M.copy(T),M.sub(b.multiplyScalar(b.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),w.crossVectors(_,T);let D=w.dot(l[E])<0?-1:1;a.setXYZW(E,M.x,M.y,M.z,D)}for(let E=0,T=i.count;E<T;++E)c[E]&&S(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,u=new O,f=new O;if(t)for(let h=0,d=t.count;h<d;h+=3){let p=t.getX(h+0),x=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)$i.fromBufferAttribute(t,e),$i.normalize(),t.setXYZ(e,$i.x,$i.y,$i.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let m=0;m<u;m++)h[p++]=c[d++]}return new Je(h,u,f)}if(this.index===null)return ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=t(h,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_h=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=np,this.updateRanges=[],this.version=0,this.uuid=sr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=f0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=f0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function f0(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=sr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Yn=new O,Qo=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Lu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Yn.fromBufferAttribute(this,e),Yn.applyMatrix4(t),this.setXYZ(e,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Yn.fromBufferAttribute(this,e),Yn.applyNormalMatrix(t),this.setXYZ(e,Yn.x,Yn.y,Yn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Yn.fromBufferAttribute(this,e),Yn.transformDirection(t),this.setXYZ(e,Yn.x,Yn.y,Yn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Yo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Yo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wg(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Eg(t,this.data.array)}},pd=new O,Pv=new O,Lv=new be,Oi=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=pd.subVectors(i,e).cross(Pv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(pd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Lv.getNormalMatrix(t),s=this.coplanarPoint(pd).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Dv=0,li=class extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dv++}),this.uuid=sr(),this.name="",this.type="Material",this.blending=Ya,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Od,this.blendDst=Bd,this.blendEquation=zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=La,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rh,this.stencilZFail=rh,this.stencilZPass=rh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ye(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ye(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Oi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new vt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ba=class extends li{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Sa,No=new O,wa=new O,Ea=new O,Ta=new vt,Uo=new vt,Ag=new fe,Pc=new O,Fo=new O,Lc=new O,d0=new vt,md=new vt,p0=new vt,tl=class extends Fn{constructor(t=new Ba){if(super(),this.isSprite=!0,this.type="Sprite",Sa===void 0){Sa=new Ae;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new _h(e,5);Sa.setIndex([0,1,2,0,2,3]),Sa.setAttribute("position",new Qo(i,3,0,!1)),Sa.setAttribute("uv",new Qo(i,2,3,!1))}this.geometry=Sa,this.material=t,this.center=new vt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&_e('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),wa.setFromMatrixScale(this.matrixWorld),Ag.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ea.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&wa.multiplyScalar(-Ea.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Dc(Pc.set(-.5,-.5,0),Ea,a,wa,s,r),Dc(Fo.set(.5,-.5,0),Ea,a,wa,s,r),Dc(Lc.set(.5,.5,0),Ea,a,wa,s,r),d0.set(0,0),md.set(1,0),p0.set(1,1);let o=t.ray.intersectTriangle(Pc,Fo,Lc,!1,No);if(o===null&&(Dc(Fo.set(-.5,.5,0),Ea,a,wa,s,r),md.set(0,1),o=t.ray.intersectTriangle(Pc,Lc,Fo,!1,No),o===null))return;let l=t.ray.origin.distanceTo(No);l<t.near||l>t.far||e.push({distance:l,point:No.clone(),uv:Oa.getInterpolation(No,Pc,Fo,Lc,d0,md,p0,new vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Dc(n,t,e,i,s,r){Ta.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Uo.x=r*Ta.x-s*Ta.y,Uo.y=s*Ta.x+r*Ta.y):Uo.copy(Ta),n.copy(t),n.x+=Uo.x,n.y+=Uo.y,n.applyMatrix4(Ag)}var Es=new O,gd=new O,Nc=new O,Uc=new O,ka=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Es)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Es.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Es.copy(this.origin).addScaledVector(this.direction,e),Es.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){gd.copy(t).add(e).multiplyScalar(.5),Nc.copy(e).sub(t).normalize(),Uc.copy(this.origin).sub(gd);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Nc),o=Uc.dot(this.direction),l=-Uc.dot(Nc),c=Uc.lengthSq(),u=Math.abs(1-a*a),f,h,d,p;if(u>0)if(f=a*l-o,h=a*o-l,p=r*u,f>=0)if(h>=-p)if(h<=p){let x=1/u;f*=x,h*=x,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(gd).addScaledVector(Nc,h),d}intersectSphere(t,e){if(t.radius<0)return null;Es.subVectors(t.center,this.origin);let i=Es.dot(this.direction),s=Es.dot(Es)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Es)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-a.x,h=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=i.x-a.x,v=i.y-a.y,y=i.z-a.z,M=Math.abs(l),w=Math.abs(c),b=Math.abs(u),_,S,E,T,I,D,L,B,z,Z,$,nt;if(M>=w&&M>=b?(E=l,D=f,z=p,nt=m,l>=0?(_=c,S=u,T=h,I=d,L=x,B=g,Z=v,$=y):(_=u,S=c,T=d,I=h,L=g,B=x,Z=y,$=v)):w>=b?(E=c,D=h,z=x,nt=v,c>=0?(_=u,S=l,T=d,I=f,L=g,B=p,Z=y,$=m):(_=l,S=u,T=f,I=d,L=p,B=g,Z=m,$=y)):(E=u,D=d,z=g,nt=y,u>=0?(_=l,S=c,T=f,I=h,L=p,B=x,Z=m,$=v):(_=c,S=l,T=h,I=f,L=x,B=p,Z=v,$=m)),E===0)return null;let j=_/E,lt=S/E,yt=1/E,Ht=T-j*D,Jt=I-lt*D,at=L-j*z,X=B-lt*z,J=Z-j*nt,q=$-lt*nt,Y=J*X-q*at,et=Ht*q-Jt*J,Rt=at*Jt-X*Ht;if(s){if(Y<0||et<0||Rt<0)return null}else if((Y<0||et<0||Rt<0)&&(Y>0||et>0||Rt>0))return null;let St=Y+et+Rt;if(St===0)return null;let Ct=yt*(Y*D+et*z+Rt*nt);return(St>0?Ct<0:Ct>0)?null:this.at(Ct/St,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pn=class extends li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},m0=new fe,Cr=new ka,Fc=new ns,g0=new O,Oc=new O,Bc=new O,kc=new O,x0=new O,v0=new O,_0=new O,zc=new vt,Hc=new vt,Gc=new vt,xd=new Ye,Vc=new Ye,y0=new O,Wc=new O,ke=class extends Fn{constructor(t=new Ae,e=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Vc.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(xd.fromBufferAttribute(a[c],e),o?Vc.addScaledVector(xd,f):Vc.addScaledVector(xd.sub(i),f))}i.add(Vc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fc.copy(i.boundingSphere),Fc.applyMatrix4(r),Cr.copy(t.ray).recast(t.near),!(Fc.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(Fc,g0)===null||Cr.origin.distanceToSquared(g0)>(t.far-t.near)**2))&&(m0.copy(r).invert(),Cr.copy(t.ray).applyMatrix4(m0),!(i.boundingBox!==null&&Cr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Cr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),y=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=v,w=y;M<w;M+=3){let b=o.getX(M),_=o.getX(M+1),S=o.getX(M+2);s=Xc(this,m,t,i,c,u,f,b,_,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=o.getX(g),y=o.getX(g+1),M=o.getX(g+2);s=Xc(this,a,t,i,c,u,f,v,y,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=v,w=y;M<w;M+=3){let b=M,_=M+1,S=M+2;s=Xc(this,m,t,i,c,u,f,b,_,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=g,y=g+1,M=g+2;s=Xc(this,a,t,i,c,u,f,v,y,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Nv(n,t,e,i,s,r,a,o){let l;if(t.side===On?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ci,o),l===null)return null;Wc.copy(o),Wc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Wc);return c<e.near||c>e.far?null:{distance:c,point:Wc.clone(),object:n}}function Xc(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Oc),n.getVertexAttribute("position",l,Bc),n.getVertexAttribute("position",c,kc);let u=Nv(n,t,e,i,Oc,Bc,kc,y0);if(u){let f=new O;Oa.getBarycoord(y0,Oc,Bc,kc,f),s&&(n.getVertexAttribute("uv",o,zc),n.getVertexAttribute("uv",l,Hc),n.getVertexAttribute("uv",c,Gc),u.uv=new vt().addScaledVector(zc,f.x).addScaledVector(Hc,f.y).addScaledVector(Gc,f.z)),r&&(n.getVertexAttribute("uv1",o,zc),n.getVertexAttribute("uv1",l,Hc),n.getVertexAttribute("uv1",c,Gc),u.uv1=new vt().addScaledVector(zc,f.x).addScaledVector(Hc,f.y).addScaledVector(Gc,f.z)),a&&(n.getVertexAttribute("normal",o,x0),n.getVertexAttribute("normal",l,v0),n.getVertexAttribute("normal",c,_0),u.normal=new O().addScaledVector(x0,f.x).addScaledVector(v0,f.y).addScaledVector(_0,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new O,materialIndex:0};Oa.getNormal(Oc,Bc,kc,h.normal),u.face=h,u.barycoord=f}return u}var Pr=class extends $n{constructor(t=null,e=1,i=1,s,r,a,o,l,c=fn,u=fn,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Lr=class extends Je{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Aa=new fe,M0=new fe,qc=[],b0=new es,Uv=new fe,Oo=new ke,Bo=new ns,ci=class extends ke{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Lr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Uv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new es),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Aa),b0.copy(t.boundingBox).applyMatrix4(Aa),this.boundingBox.union(b0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ns),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Aa),Bo.copy(t.boundingSphere).applyMatrix4(Aa),this.boundingSphere.union(Bo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Oo.geometry=this.geometry,Oo.material=this.material,Oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bo.copy(this.boundingSphere),Bo.applyMatrix4(i),t.ray.intersectsSphere(Bo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Aa),M0.multiplyMatrices(i,Aa),Oo.matrixWorld=M0,Oo.raycast(t,qc);for(let a=0,o=qc.length;a<o;a++){let l=qc[a];l.instanceId=r,l.object=this,e.push(l)}qc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Pr(new Float32Array(s*this.count),s,this.count,Kh,pi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ir=new ns,Fv=new vt(.5,.5),Yc=new O,Zs=class{constructor(t=new Oi,e=new Oi,i=new Oi,s=new Oi,r=new Oi,a=new Oi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ai,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],y=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-a,d-u,m-p,w-v).normalize(),s[1].setComponents(c+a,d+u,m+p,w+v).normalize(),s[2].setComponents(c+o,d+f,m+x,w+y).normalize(),s[3].setComponents(c-o,d-f,m-x,w-y).normalize(),i)s[4].setComponents(l,h,g,M).normalize(),s[5].setComponents(c-l,d-h,m-g,w-M).normalize();else if(s[4].setComponents(c-l,d-h,m-g,w-M).normalize(),e===Ai)s[5].setComponents(c+l,d+h,m+g,w+M).normalize();else if(e===Da)s[5].setComponents(l,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ir.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ir.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ir)}intersectsSprite(t){Ir.center.set(0,0,0);let e=Fv.distanceTo(t.center);return Ir.radius=.7071067811865476+e,Ir.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ir)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Yc.x=s.normal.x>0?t.max.x:t.min.x,Yc.y=s.normal.y>0?t.max.y:t.min.y,Yc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Yc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},S0=new fe,yh=class n{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];S0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Zs),i[s].setFromProjectionMatrix(S0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Zs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var za=class extends li{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Mh=new O,bh=new O,w0=new fe,ko=new ka,$c=new ns,vd=new O,E0=new O,Sh=class extends Fn{constructor(t=new Ae,e=new za){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Mh.fromBufferAttribute(e,s-1),bh.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Mh.distanceTo(bh);t.setAttribute("lineDistance",new te(i,1))}else ye("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$c.copy(i.boundingSphere),$c.applyMatrix4(s),$c.radius+=r,t.ray.intersectsSphere($c)===!1)return;w0.copy(s).invert(),ko.copy(t.ray).applyMatrix4(w0);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){let m=u.getX(x),v=u.getX(x+1),y=Zc(this,t,ko,l,m,v,x);y&&e.push(y)}if(this.isLineLoop){let x=u.getX(p-1),g=u.getX(d),m=Zc(this,t,ko,l,x,g,p-1);m&&e.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){let m=Zc(this,t,ko,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=Zc(this,t,ko,l,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Zc(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(Mh.fromBufferAttribute(o,s),bh.fromBufferAttribute(o,r),e.distanceSqToSegment(Mh,bh,vd,E0)>i)return;vd.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(vd);if(!(c<t.near||c>t.far))return{distance:c,point:E0.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var T0=new O,A0=new O,Dr=class extends Sh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)T0.fromBufferAttribute(e,s),A0.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+T0.distanceTo(A0);t.setAttribute("lineDistance",new te(i,1))}else ye("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Js=class extends li{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},R0=new fe,Ad=new ka,Jc=new ns,Kc=new O,Ks=class extends Fn{constructor(t=new Ae,e=new Js){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jc.copy(i.boundingSphere),Jc.applyMatrix4(s),Jc.radius+=r,t.ray.intersectsSphere(Jc)===!1)return;R0.copy(s).invert(),Ad.copy(t.ray).applyMatrix4(R0);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=h,x=d;p<x;p++){let g=c.getX(p);Kc.fromBufferAttribute(f,g),C0(Kc,g,l,s,t,e,this)}}else{let h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=h,x=d;p<x;p++)Kc.fromBufferAttribute(f,p),C0(Kc,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function C0(n,t,e,i,s,r,a){let o=Ad.distanceSqToPoint(n);if(o<e){let l=new O;Ad.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var el=class extends $n{constructor(t=[],e=Is,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jn=class extends $n{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bi=class extends $n{constructor(t,e,i=di,s,r,a,o=fn,l=fn,c,u=Qi,f=1){if(u!==Qi&&u!==as)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ua(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},nl=class extends Bi{constructor(t,e=di,i=Is,s,r,a=fn,o=fn,l,c=Qi){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},il=class extends $n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ce=class n extends Ae{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(f,2));function p(x,g,m,v,y,M,w,b,_,S,E){let T=M/_,I=w/S,D=M/2,L=w/2,B=b/2,z=_+1,Z=S+1,$=0,nt=0,j=new O;for(let lt=0;lt<Z;lt++){let yt=lt*I-L;for(let Ht=0;Ht<z;Ht++){let Jt=Ht*T-D;j[x]=Jt*v,j[g]=yt*y,j[m]=B,c.push(j.x,j.y,j.z),j[x]=0,j[g]=0,j[m]=b>0?1:-1,u.push(j.x,j.y,j.z),f.push(Ht/_),f.push(1-lt/S),$+=1}}for(let lt=0;lt<S;lt++)for(let yt=0;yt<_;yt++){let Ht=h+yt+z*lt,Jt=h+yt+z*(lt+1),at=h+(yt+1)+z*(lt+1),X=h+(yt+1)+z*lt;l.push(Ht,Jt,X),l.push(Jt,at,X),nt+=6}o.addGroup(d,nt,E),d+=nt,h+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},sl=class n extends Ae{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=e/2,f=Math.PI/2*t,h=e,d=2*f+h,p=i*2+r,x=s+1,g=new O,m=new O;for(let v=0;v<=p;v++){let y=0,M=0,w=0,b=0;if(v<=i){let E=v/i,T=E*Math.PI/2;M=-u-t*Math.cos(T),w=t*Math.sin(T),b=-t*Math.cos(T),y=E*f}else if(v<=i+r){let E=(v-i)/r;M=-u+E*e,w=t,b=0,y=f+E*h}else{let E=(v-i-r)/i,T=E*Math.PI/2;M=u+t*Math.sin(T),w=t*Math.cos(T),b=t*Math.sin(T),y=f+h+E*f}let _=Math.max(0,Math.min(1,y/d)),S=0;v===0?S=-.5/s:v===p&&(S=.5/s);for(let E=0;E<=s;E++){let T=E/s,I=T*Math.PI*2,D=Math.sin(I),L=Math.cos(I);m.x=-w*L,m.y=M,m.z=w*D,o.push(m.x,m.y,m.z),g.set(-w*L,b,w*D),g.normalize(),l.push(g.x,g.y,g.z),c.push(T+S,_)}if(v>0){let E=(v-1)*x;for(let T=0;T<s;T++){let I=E+T,D=E+T+1,L=v*x+T,B=v*x+T+1;a.push(I,D,L),a.push(D,B,L)}}}this.setIndex(a),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Nr=class n extends Ae{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new O,u=new vt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){let d=i+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(o,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Tn=class n extends Ae{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,x=[],g=i/2,m=0;v(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new te(f,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(d,2));function v(){let M=new O,w=new O,b=0,_=(e-t)/i;for(let S=0;S<=r;S++){let E=[],T=S/r,I=T*(e-t)+t;for(let D=0;D<=s;D++){let L=D/s,B=L*l+o,z=Math.sin(B),Z=Math.cos(B);w.x=I*z,w.y=-T*i+g,w.z=I*Z,f.push(w.x,w.y,w.z),M.set(z,_,Z).normalize(),h.push(M.x,M.y,M.z),d.push(L,1-T),E.push(p++)}x.push(E)}for(let S=0;S<s;S++)for(let E=0;E<r;E++){let T=x[E][S],I=x[E+1][S],D=x[E+1][S+1],L=x[E][S+1];(t>0||E!==0)&&(u.push(T,I,L),b+=3),(e>0||E!==r-1)&&(u.push(I,D,L),b+=3)}c.addGroup(m,b,0),m+=b}function y(M){let w=p,b=new vt,_=new O,S=0,E=M===!0?t:e,T=M===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,g*T,0),h.push(0,T,0),d.push(.5,.5),p++;let I=p;for(let D=0;D<=s;D++){let B=D/s*l+o,z=Math.cos(B),Z=Math.sin(B);_.x=E*Z,_.y=g*T,_.z=E*z,f.push(_.x,_.y,_.z),h.push(0,T,0),b.x=z*.5+.5,b.y=Z*.5*T+.5,d.push(b.x,b.y),p++}for(let D=0;D<s;D++){let L=w+D,B=I+D;M===!0?u.push(B,B+1,L):u.push(B+1,B,L),S+=3}c.addGroup(m,S,M===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},rl=class n extends Tn{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wh=class n extends Ae{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new O,M=new O,w=new O;for(let b=0;b<e.length;b+=3)d(e[b+0],y),d(e[b+1],M),d(e[b+2],w),l(y,M,w,v)}function l(v,y,M,w){let b=w+1,_=[];for(let S=0;S<=b;S++){_[S]=[];let E=v.clone().lerp(M,S/b),T=y.clone().lerp(M,S/b),I=b-S;for(let D=0;D<=I;D++)D===0&&S===b?_[S][D]=E:_[S][D]=E.clone().lerp(T,D/I)}for(let S=0;S<b;S++)for(let E=0;E<2*(b-S)-1;E++){let T=Math.floor(E/2);E%2===0?(h(_[S][T+1]),h(_[S+1][T]),h(_[S][T])):(h(_[S][T+1]),h(_[S+1][T+1]),h(_[S+1][T]))}}function c(v){let y=new O;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(v),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function u(){let v=new O;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let M=g(v)/2/Math.PI+.5,w=m(v)/Math.PI+.5;a.push(M,1-w)}p(),f()}function f(){for(let v=0;v<a.length;v+=6){let y=a[v+0],M=a[v+2],w=a[v+4],b=Math.max(y,M,w),_=Math.min(y,M,w);b>.9&&_<.1&&(y<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function d(v,y){let M=v*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function p(){let v=new O,y=new O,M=new O,w=new O,b=new vt,_=new vt,S=new vt;for(let E=0,T=0;E<r.length;E+=9,T+=6){v.set(r[E+0],r[E+1],r[E+2]),y.set(r[E+3],r[E+4],r[E+5]),M.set(r[E+6],r[E+7],r[E+8]),b.set(a[T+0],a[T+1]),_.set(a[T+2],a[T+3]),S.set(a[T+4],a[T+5]),w.copy(v).add(y).add(M).divideScalar(3);let I=g(w);x(b,T+0,v,I),x(_,T+2,y,I),x(S,T+4,M,I)}}function x(v,y,M,w){w<0&&v.x===1&&(a[y]=v.x-1),M.x===0&&M.z===0&&(a[y]=w/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ye("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],h=i[s+1]-u,d=(a-u)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new vt:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new O,s=[],r=[],a=[],o=new O,l=new fe;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Pe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Pe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ha=class extends hi{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new vt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Eh=class extends Ha{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function sp(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,d*=u,s(a,o,h,d)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var I0=new O,P0=new O,_d=new sp,yd=new sp,Md=new sp,Ur=class extends hi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new O){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(P0.subVectors(s[0],s[1]).add(s[0]),c=P0);let f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(I0.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=I0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),_d.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,p,x,g),yd.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,p,x,g),Md.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(_d.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),yd.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Md.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(_d.calc(l),yd.calc(l),Md.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function L0(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Ov(n,t){let e=1-n;return e*e*t}function Bv(n,t){return 2*(1-n)*n*t}function kv(n,t){return n*n*t}function Ho(n,t,e,i){return Ov(n,t)+Bv(n,e)+kv(n,i)}function zv(n,t){let e=1-n;return e*e*e*t}function Hv(n,t){let e=1-n;return 3*e*e*n*t}function Gv(n,t){return 3*(1-n)*n*n*t}function Vv(n,t){return n*n*n*t}function Go(n,t,e,i,s){return zv(n,t)+Hv(n,e)+Gv(n,i)+Vv(n,s)}var al=class extends hi{constructor(t=new vt,e=new vt,i=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new vt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Go(t,s.x,r.x,a.x,o.x),Go(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Th=class extends hi{constructor(t=new O,e=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Go(t,s.x,r.x,a.x,o.x),Go(t,s.y,r.y,a.y,o.y),Go(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ol=class extends hi{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ah=class extends hi{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ll=class extends hi{constructor(t=new vt,e=new vt,i=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new vt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Ho(t,s.x,r.x,a.x),Ho(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cl=class extends hi{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Ho(t,s.x,r.x,a.x),Ho(t,s.y,r.y,a.y),Ho(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hl=class extends hi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(L0(o,l.x,c.x,u.x,f.x),L0(o,l.y,c.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},Rh=Object.freeze({__proto__:null,ArcCurve:Eh,CatmullRomCurve3:Ur,CubicBezierCurve:al,CubicBezierCurve3:Th,EllipseCurve:Ha,LineCurve:ol,LineCurve3:Ah,QuadraticBezierCurve:ll,QuadraticBezierCurve3:cl,SplineCurve:hl}),Ch=class extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Rh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ul=class extends Ch{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ol(this.currentPoint.clone(),new vt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ll(this.currentPoint.clone(),new vt(t,e),new vt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new al(this.currentPoint.clone(),new vt(t,e),new vt(i,s),new vt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new hl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Ha(t,e,i,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Cs=class extends ul{constructor(t){super(t),this.uuid=sr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ul().fromJSON(s))}return this}};function Wv(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Rg(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Zv(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let u=o,f=l;for(let h=e;h<s;h+=e){let d=n[h],p=n[h+1];d<o&&(o=d),p<l&&(l=p),d>u&&(u=d),p>f&&(f=p)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return fl(r,a,e,o,l,c,0),a}function Rg(n,t,e,i,s){let r;if(s===a_(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=D0(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=D0(a/i|0,n[a],n[a+1],r);return r&&Ga(r,r.next)&&(pl(r),r=r.next),r}function Fr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ga(e,e.next)||un(e.prev,e,e.next)===0)){if(pl(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function fl(n,t,e,i,s,r,a){if(!n)return;!a&&r&&t_(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?qv(n,i,s,r):Xv(n)){t.push(l.i,n.i,c.i),pl(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Yv(Fr(n),t),fl(n,t,e,i,s,r,2)):a===2&&$v(n,t,e,i,s,r):fl(Fr(n),t,e,i,s,r,1);break}}}function Xv(n){let t=n.prev,e=n,i=n.next;if(un(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,u=Math.min(s,r,a),f=Math.min(o,l,c),h=Math.max(s,r,a),d=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&zo(s,o,r,l,a,c,p.x,p.y)&&un(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function qv(n,t,e,i){let s=n.prev,r=n,a=n.next;if(un(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,h=a.y,d=Math.min(o,l,c),p=Math.min(u,f,h),x=Math.max(o,l,c),g=Math.max(u,f,h),m=Rd(d,p,t,e,i),v=Rd(x,g,t,e,i),y=n.prevZ,M=n.nextZ;for(;y&&y.z>=m&&M&&M.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&zo(o,u,l,f,c,h,y.x,y.y)&&un(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&zo(o,u,l,f,c,h,M.x,M.y)&&un(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&zo(o,u,l,f,c,h,y.x,y.y)&&un(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&zo(o,u,l,f,c,h,M.x,M.y)&&un(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Yv(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Ga(i,s)&&Ig(i,e,e.next,s)&&dl(i,s)&&dl(s,i)&&(t.push(i.i,e.i,s.i),pl(e),pl(e.next),e=n=s),e=e.next}while(e!==n);return Fr(e)}function $v(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&i_(a,o)){let l=Pg(a,o);a=Fr(a,a.next),l=Fr(l,l.next),fl(a,t,e,i,s,r,0),fl(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Zv(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Rg(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(n_(c))}s.sort(Jv);for(let r=0;r<s.length;r++)e=Kv(s[r],e);return e}function Jv(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Kv(n,t){let e=jv(n,t);if(!e)return t;let i=Pg(e,n);return Fr(i,i.next),Fr(e,e.next)}function jv(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Ga(n,e))return e;do{if(Ga(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Cg(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);dl(e,n)&&(f<u||f===u&&(e.x>a.x||e.x===a.x&&Qv(a,e)))&&(a=e,u=f)}e=e.next}while(e!==o);return a}function Qv(n,t){return un(n.prev,n,t.prev)<0&&un(t.next,n,n.next)<0}function t_(n,t,e,i){let s=n;do s.z===0&&(s.z=Rd(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,e_(s)}function e_(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Rd(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function n_(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Cg(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function zo(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Cg(n,t,e,i,s,r,a,o)}function i_(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!s_(n,t)&&(dl(n,t)&&dl(t,n)&&r_(n,t)&&(un(n.prev,n,t.prev)||un(n,t.prev,t))||Ga(n,t)&&un(n.prev,n,n.next)>0&&un(t.prev,t,t.next)>0)}function un(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ga(n,t){return n.x===t.x&&n.y===t.y}function Ig(n,t,e,i){let s=Qc(un(n,t,e)),r=Qc(un(n,t,i)),a=Qc(un(e,i,n)),o=Qc(un(e,i,t));return!!(s!==r&&a!==o||s===0&&jc(n,e,t)||r===0&&jc(n,i,t)||a===0&&jc(e,n,i)||o===0&&jc(e,t,i))}function jc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Qc(n){return n>0?1:n<0?-1:0}function s_(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Ig(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function dl(n,t){return un(n.prev,n,n.next)<0?un(n,t,n.next)>=0&&un(n,n.prev,t)>=0:un(n,t,n.prev)<0||un(n,n.next,t)<0}function r_(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Pg(n,t){let e=Cd(n.i,n.x,n.y),i=Cd(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function D0(n,t,e,i){let s=Cd(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function pl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Cd(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function a_(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Id=class{static triangulate(t,e,i=2){return Wv(t,e,i)}},ji=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];N0(t),U0(i,t);let a=t.length;e.forEach(N0);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,U0(i,e[l]);let o=Id.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function N0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function U0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Va=class n extends Ae{constructor(t=new Cs([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new te(s,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:o_,y,M=!1,w,b,_,S;if(m){y=m.getSpacedPoints(u),M=!0,h=!1;let ct=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(u,ct),b=new O,_=new O,S=new O}h||(g=0,d=0,p=0,x=0);let E=o.extractPoints(c),T=E.shape,I=E.holes;!ji.isClockWise(T)&&(T=T.reverse());for(let ct=0,mt=I.length;ct<mt;ct++){let Mt=I[ct];ji.isClockWise(Mt)&&(I[ct]=Mt.reverse())}function L(ct){let Mt=10000000000000001e-36,Ut=ct[0];for(let wt=1;wt<=ct.length;wt++){let xe=wt%ct.length,se=ct[xe],we=se.x-Ut.x,F=se.y-Ut.y,V=we*we+F*F,C=Math.max(Math.abs(se.x),Math.abs(se.y),Math.abs(Ut.x),Math.abs(Ut.y)),st=Mt*C*C;if(V<=st){ct.splice(xe,1),wt--;continue}Ut=se}}L(T),I.forEach(L);let B=I.length,z=T;for(let ct=0;ct<B;ct++){let mt=I[ct];T=T.concat(mt)}function Z(ct,mt,Mt){return mt||_e("ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(mt,Mt)}let $=T.length;function nt(ct,mt,Mt){let Ut,wt,xe,se=ct.x-mt.x,we=ct.y-mt.y,F=Mt.x-ct.x,V=Mt.y-ct.y,C=se*se+we*we,st=se*V-we*F;if(Math.abs(st)>Number.EPSILON){let it=Math.sqrt(C),Ft=Math.sqrt(F*F+V*V),ot=mt.x-we/it,ge=mt.y+se/it,Gt=Mt.x-V/Ft,Qt=Mt.y+F/Ft,N=((Gt-ot)*V-(Qt-ge)*F)/(se*V-we*F);Ut=ot+se*N-ct.x,wt=ge+we*N-ct.y;let A=Ut*Ut+wt*wt;if(A<=2)return new vt(Ut,wt);xe=Math.sqrt(A/2)}else{let it=!1;se>Number.EPSILON?F>Number.EPSILON&&(it=!0):se<-Number.EPSILON?F<-Number.EPSILON&&(it=!0):Math.sign(we)===Math.sign(V)&&(it=!0),it?(Ut=-we,wt=se,xe=Math.sqrt(C)):(Ut=se,wt=we,xe=Math.sqrt(C/2))}return new vt(Ut/xe,wt/xe)}let j=[];for(let ct=0,mt=z.length,Mt=mt-1,Ut=ct+1;ct<mt;ct++,Mt++,Ut++)Mt===mt&&(Mt=0),Ut===mt&&(Ut=0),j[ct]=nt(z[ct],z[Mt],z[Ut]);let lt=[],yt,Ht=j.concat();for(let ct=0,mt=B;ct<mt;ct++){let Mt=I[ct];yt=[];for(let Ut=0,wt=Mt.length,xe=wt-1,se=Ut+1;Ut<wt;Ut++,xe++,se++)xe===wt&&(xe=0),se===wt&&(se=0),yt[Ut]=nt(Mt[Ut],Mt[xe],Mt[se]);lt.push(yt),Ht=Ht.concat(yt)}let Jt;if(g===0)Jt=ji.triangulateShape(z,I);else{let ct=[],mt=[];for(let Mt=0;Mt<g;Mt++){let Ut=Mt/g,wt=d*Math.cos(Ut*Math.PI/2),xe=p*Math.sin(Ut*Math.PI/2)+x;for(let se=0,we=z.length;se<we;se++){let F=Z(z[se],j[se],xe);et(F.x,F.y,-wt),Ut===0&&ct.push(F)}for(let se=0,we=B;se<we;se++){let F=I[se];yt=lt[se];let V=[];for(let C=0,st=F.length;C<st;C++){let it=Z(F[C],yt[C],xe);et(it.x,it.y,-wt),Ut===0&&V.push(it)}Ut===0&&mt.push(V)}}Jt=ji.triangulateShape(ct,mt)}let at=Jt.length,X=p+x;for(let ct=0;ct<$;ct++){let mt=h?Z(T[ct],Ht[ct],X):T[ct];M?(_.copy(w.normals[0]).multiplyScalar(mt.x),b.copy(w.binormals[0]).multiplyScalar(mt.y),S.copy(y[0]).add(_).add(b),et(S.x,S.y,S.z)):et(mt.x,mt.y,0)}for(let ct=1;ct<=u;ct++)for(let mt=0;mt<$;mt++){let Mt=h?Z(T[mt],Ht[mt],X):T[mt];M?(_.copy(w.normals[ct]).multiplyScalar(Mt.x),b.copy(w.binormals[ct]).multiplyScalar(Mt.y),S.copy(y[ct]).add(_).add(b),et(S.x,S.y,S.z)):et(Mt.x,Mt.y,f/u*ct)}for(let ct=g-1;ct>=0;ct--){let mt=ct/g,Mt=d*Math.cos(mt*Math.PI/2),Ut=p*Math.sin(mt*Math.PI/2)+x;for(let wt=0,xe=z.length;wt<xe;wt++){let se=Z(z[wt],j[wt],Ut);et(se.x,se.y,f+Mt)}for(let wt=0,xe=I.length;wt<xe;wt++){let se=I[wt];yt=lt[wt];for(let we=0,F=se.length;we<F;we++){let V=Z(se[we],yt[we],Ut);M?et(V.x,V.y+y[u-1].y,y[u-1].x+Mt):et(V.x,V.y,f+Mt)}}}J(),q();function J(){let ct=s.length/3;if(h){let mt=0,Mt=$*mt;for(let Ut=0;Ut<at;Ut++){let wt=Jt[Ut];Rt(wt[2]+Mt,wt[1]+Mt,wt[0]+Mt)}mt=u+g*2,Mt=$*mt;for(let Ut=0;Ut<at;Ut++){let wt=Jt[Ut];Rt(wt[0]+Mt,wt[1]+Mt,wt[2]+Mt)}}else{for(let mt=0;mt<at;mt++){let Mt=Jt[mt];Rt(Mt[2],Mt[1],Mt[0])}for(let mt=0;mt<at;mt++){let Mt=Jt[mt];Rt(Mt[0]+$*u,Mt[1]+$*u,Mt[2]+$*u)}}i.addGroup(ct,s.length/3-ct,0)}function q(){let ct=s.length/3,mt=0;Y(z,mt),mt+=z.length;for(let Mt=0,Ut=I.length;Mt<Ut;Mt++){let wt=I[Mt];Y(wt,mt),mt+=wt.length}i.addGroup(ct,s.length/3-ct,1)}function Y(ct,mt){let Mt=ct.length;for(;--Mt>=0;){let Ut=Mt,wt=Mt-1;wt<0&&(wt=ct.length-1);for(let xe=0,se=u+g*2;xe<se;xe++){let we=$*xe,F=$*(xe+1),V=mt+Ut+we,C=mt+wt+we,st=mt+wt+F,it=mt+Ut+F;St(V,C,st,it)}}}function et(ct,mt,Mt){l.push(ct),l.push(mt),l.push(Mt)}function Rt(ct,mt,Mt){Ct(ct),Ct(mt),Ct(Mt);let Ut=s.length/3,wt=v.generateTopUV(i,s,Ut-3,Ut-2,Ut-1);le(wt[0]),le(wt[1]),le(wt[2])}function St(ct,mt,Mt,Ut){Ct(ct),Ct(mt),Ct(Ut),Ct(mt),Ct(Mt),Ct(Ut);let wt=s.length/3,xe=v.generateSideWallUV(i,s,wt-6,wt-3,wt-2,wt-1);le(xe[0]),le(xe[1]),le(xe[3]),le(xe[1]),le(xe[2]),le(xe[3])}function Ct(ct){s.push(l[ct*3+0]),s.push(l[ct*3+1]),s.push(l[ct*3+2])}function le(ct){r.push(ct.x),r.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return l_(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Rh[s.type]().fromJSON(s)),new n(i,t.options)}},o_={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new vt(r,a),new vt(o,l),new vt(c,u)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],f=t[i*3+2],h=t[s*3],d=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new vt(a,1-l),new vt(c,1-f),new vt(h,1-p),new vt(x,1-m)]:[new vt(o,1-l),new vt(u,1-f),new vt(d,1-p),new vt(g,1-m)]}};function l_(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ml=class n extends wh{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},js=class n extends Ae{constructor(t=[new vt(0,-.5),new vt(.5,0),new vt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Pe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,f=new O,h=new vt,d=new O,p=new O,x=new O,g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let v=0;v<=e;v++){let y=i+v*u*s,M=Math.sin(y),w=Math.cos(y);for(let b=0;b<=t.length-1;b++){f.x=t[b].x*M,f.y=t[b].y,f.z=t[b].x*w,a.push(f.x,f.y,f.z),h.x=v/e,h.y=b/(t.length-1),o.push(h.x,h.y);let _=l[3*b+0]*M,S=l[3*b+1],E=l[3*b+0]*w;c.push(_,S,E)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){let M=y+v*t.length,w=M,b=M+t.length,_=M+t.length+1,S=M+1;r.push(w,b,S),r.push(_,S,b)}this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("uv",new te(o,2)),this.setAttribute("normal",new te(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Ln=class n extends Ae{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,f=t/o,h=e/l,d=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let v=m*h-a;for(let y=0;y<c;y++){let M=y*f-r;p.push(M,-v,0),x.push(0,0,1),g.push(y/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let y=v+c*m,M=v+c*(m+1),w=v+1+c*(m+1),b=v+1+c*m;d.push(y,M,b),d.push(M,w,b)}this.setIndex(d),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},is=class n extends Ae{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],u=[],f=t,h=(e-t)/s,d=new O,p=new vt;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let m=r+g/i*a;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,u.push(p.x,p.y)}f+=h}for(let x=0;x<s;x++){let g=x*(i+1);for(let m=0;m<i;m++){let v=m+g,y=v,M=v+i+1,w=v+i+2,b=v+1;o.push(y,M,b),o.push(M,w,b)}}this.setIndex(o),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},gl=class n extends Ae{constructor(t=new Cs([new vt(0,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new te(s,3)),this.setAttribute("normal",new te(r,3)),this.setAttribute("uv",new te(a,2));function c(u){let f=s.length/3,h=u.extractPoints(e),d=h.shape,p=h.holes;ji.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let v=p[g];ji.isClockWise(v)===!0&&(p[g]=v.reverse())}let x=ji.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let v=p[g];d=d.concat(v)}for(let g=0,m=d.length;g<m;g++){let v=d[g];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let g=0,m=x.length;g<m;g++){let v=x[g],y=v[0]+f,M=v[1]+f,w=v[2]+f;i.push(y,M,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return c_(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function c_(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var ei=class n extends Ae{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new O,h=new O,d=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let v=[],y=m/i,M=a+y*o,w=t*Math.cos(M),b=Math.sqrt(t*t-w*w),_=0;m===0&&a===0?_=.5/e:m===i&&l===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let E=S/e,T=s+E*r;f.x=-b*Math.cos(T),f.y=w,f.z=b*Math.sin(T),p.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),g.push(E+_,1-y),v.push(c++)}u.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let y=u[m][v+1],M=u[m][v],w=u[m+1][v],b=u[m+1][v+1];(m!==0||a>0)&&d.push(y,M,b),(m!==i-1||l<Math.PI)&&d.push(M,w,b)}this.setIndex(d),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Or=class n extends Ae{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],f=[],h=new O,d=new O,p=new O;for(let x=0;x<=i;x++){let g=a+x/i*o;for(let m=0;m<=s;m++){let v=m/s*r;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),p.subVectors(d,h).normalize(),u.push(p.x,p.y,p.z),f.push(m/s),f.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,v=(s+1)*(x-1)+g-1,y=(s+1)*(x-1)+g,M=(s+1)*x+g;l.push(m,v,M),l.push(v,y,M)}this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Wa=class n extends Ae{constructor(t=new cl(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,l=new O,c=new vt,u=new O,f=[],h=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new te(f,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(d,2));function x(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),v(),m()}function g(y){u=t.getPointAt(y/e,u);let M=a.normals[y],w=a.binormals[y];for(let b=0;b<=s;b++){let _=b/s*Math.PI*2,S=Math.sin(_),E=-Math.cos(_);l.x=E*M.x+S*w.x,l.y=E*M.y+S*w.y,l.z=E*M.z+S*w.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,f.push(o.x,o.y,o.z)}}function m(){for(let y=1;y<=e;y++)for(let M=1;M<=s;M++){let w=(s+1)*(y-1)+(M-1),b=(s+1)*y+(M-1),_=(s+1)*y+M,S=(s+1)*(y-1)+M;p.push(w,b,S),p.push(b,_,S)}}function v(){for(let y=0;y<=e;y++)for(let M=0;M<=s;M++)c.x=y/e,c.y=M/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Rh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Gr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(F0(s))s.isRenderTargetTexture?(ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(F0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Wn(n){let t={};for(let e=0;e<n.length;e++){let i=Gr(n[e]);for(let s in i)t[s]=i[s]}return t}function F0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function h_(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function rp(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Oe.workingColorSpace}var Lg={clone:Gr,merge:Wn},u_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=u_,this.fragmentShader=f_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gr(t.uniforms),this.uniformsGroups=h_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Xt().setHex(s.value);break;case"v2":this.uniforms[i].value=new vt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ye().fromArray(s.value);break;case"m3":this.uniforms[i].value=new be().fromArray(s.value);break;case"m4":this.uniforms[i].value=new fe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ih=class extends An{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ui=class extends li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Za,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},xl=class extends ui{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new vt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Pe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ri('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ri('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},vl=class extends li{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Xt(16777215),this.specular=new Xt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Za,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Tl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ke=class extends li{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Za,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Tl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ph=class extends li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Lh=class extends li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ra(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function th(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Qs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Dh=class extends Qs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wd,endingEnd:wd}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ed:r=t,o=2*e-i;break;case Td:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ed:a=t,l=2*i-e;break;case Td:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),x=p*p,g=x*p,m=-h*g+2*h*x-h*p,v=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*p+1,y=(-1-d)*g+(1.5+d)*x+.5*p,M=d*g-d*x;for(let w=0;w!==o;++w)r[w]=m*a[u+w]+v*a[c+w]+y*a[l+w]+M*a[f+w];return r}},Nh=class extends Qs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},Uh=class extends Qs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fh=class extends Qs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(i-e)/(s-e),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let h=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=d*h+p*2,v=f[m],y=f[m+1],M=t*h+p*2,w=u[M],b=u[M+1],_=p_(i,e,v,w,s);r[p]=Dg(_,x,y,b,g)}return r}};function Dg(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function d_(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function p_(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Dg(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=d_(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var fi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ra(e,this.TimeBufferType),this.values=Ra(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ra(t.times,Array),values:Ra(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),th(t.settings)&&(i.settings={inTangents:Ra(t.settings.inTangents,Array),outTangents:Ra(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Uh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Nh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Dh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Vo:e=this.InterpolantFactoryMethodDiscrete;break;case ph:e=this.InterpolantFactoryMethodLinear;break;case sh:e=this.InterpolantFactoryMethodSmooth;break;case Sd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ye("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vo;case this.InterpolantFactoryMethodLinear:return ph;case this.InterpolantFactoryMethodSmooth:return sh;case this.InterpolantFactoryMethodBezier:return Sd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;th(this.settings)&&(O0(this.settings.inTangents,t),O0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;th(this.settings)&&(B0(this.settings.inTangents,t),B0(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(_e("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(_e("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){_e("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){_e("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&mv(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){_e("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===sh,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,h=f-i,d=f+i;for(let p=0;p!==i;++p){let x=e[f+p];if(x!==e[h+p]||x!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,h=a*i;for(let d=0;d!==i;++d)e[h+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,th(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function O0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function B0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=ph;var tr=class extends fi{constructor(t,e,i){super(t,e,i)}};tr.prototype.ValueTypeName="bool";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=Vo;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Oh=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}};Oh.prototype.ValueTypeName="color";var Bh=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}};Bh.prototype.ValueTypeName="number";var kh=class extends Qs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)wn.slerpFlat(r,0,a,c-o,a,c,l);return r}},_l=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new kh(this.times,this.values,this.getValueSize(),t)}};_l.prototype.ValueTypeName="quaternion";_l.prototype.InterpolantFactoryMethodSmooth=void 0;var er=class extends fi{constructor(t,e,i){super(t,e,i)}};er.prototype.ValueTypeName="string";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=Vo;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var zh=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}};zh.prototype.ValueTypeName="vector";var Hh=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ng=new Hh,Gh=class{constructor(t){this.manager=t!==void 0?t:Ng,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Gh.DEFAULT_MATERIAL_NAME="__DEFAULT";var yl=class extends Fn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ml=class extends yl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},bd=new fe,k0=new O,z0=new O,Vh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zs,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;k0.setFromMatrixPosition(t.matrixWorld),e.position.copy(k0),z0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(z0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){bd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(bd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Da||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(bd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},eh=new O,nh=new wn,Zi=new O,bl=class extends Fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(eh,nh,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eh,nh,Zi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(eh,nh,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eh,nh,Zi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},$s=new O,H0=new vt,G0=new vt,Nn=class extends bl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=mh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($f*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mh*2*Math.atan(Math.tan($f*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){$s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($s.x,$s.y).multiplyScalar(-t/$s.z),$s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($s.x,$s.y).multiplyScalar(-t/$s.z)}getViewSize(t,e){return this.getViewBounds(t,H0,G0),e.subVectors(G0,H0)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($f*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Br=class extends bl{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Pd=class extends Vh{constructor(){super(new Br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sl=class extends yl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.target=new Fn,this.shadow=new Pd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var wl=class extends Ae{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ca=-90,Ia=1,Xa=class extends Fn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(Ca,Ia,t,e);s.layers=this.layers,this.add(s);let r=new Nn(Ca,Ia,t,e);r.layers=this.layers,this.add(r);let a=new Nn(Ca,Ia,t,e);a.layers=this.layers,this.add(a);let o=new Nn(Ca,Ia,t,e);o.layers=this.layers,this.add(o);let l=new Nn(Ca,Ia,t,e);l.layers=this.layers,this.add(l);let c=new Nn(Ca,Ia,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Da)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Wh=class extends Nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ap="\\[\\]\\.:\\/",m_=new RegExp("["+ap+"]","g"),op="[^"+ap+"]",g_="[^"+ap.replace("\\.","")+"]",x_=/((?:WC+[\/:])*)/.source.replace("WC",op),v_=/(WCOD+)?/.source.replace("WCOD",g_),__=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",op),y_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",op),M_=new RegExp("^"+x_+v_+__+y_+"$"),b_=["material","materials","bones","map"],ih=["__proto__","constructor","prototype"],Ld=class{constructor(t,e,i){let s=i||sn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},sn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(m_,"")}static parseTrackName(t){let e=M_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);b_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(ih.includes(i)||ih.includes(e.objectIndex)||ih.includes(s)||ih.includes(r)){_e("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){_e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){_e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){_e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){_e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){_e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){_e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){_e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;_e("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){_e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){_e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){_e("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sn.Composite=Ld;sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};sn.prototype.GetterByBindingType=[sn.prototype._getValue_direct,sn.prototype._getValue_array,sn.prototype._getValue_arrayElement,sn.prototype._getValue_toArray];sn.prototype.SetterByBindingTypeAndVersioning=[[sn.prototype._setValue_direct,sn.prototype._setValue_direct_setNeedsUpdate,sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_array,sn.prototype._setValue_array_setNeedsUpdate,sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_arrayElement,sn.prototype._setValue_arrayElement_setNeedsUpdate,sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_fromArray,sn.prototype._setValue_fromArray_setNeedsUpdate,sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var I2=new Float32Array(1);var dp=class dp{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};dp.prototype.isMatrix2=!0;var Dd=dp;function lp(n,t,e,i){let s=S_(i);switch(e){case Kd:return n*t;case Kh:return n*t/s.components*s.byteLength;case jh:return n*t/s.components*s.byteLength;case ir:return n*t*2/s.components*s.byteLength;case Qh:return n*t*2/s.components*s.byteLength;case jd:return n*t*3/s.components*s.byteLength;case mi:return n*t*4/s.components*s.byteLength;case tu:return n*t*4/s.components*s.byteLength;case Il:case Pl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ll:case Dl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nu:case su:return Math.max(n,16)*Math.max(t,8)/4;case eu:case iu:return Math.max(n,8)*Math.max(t,8)/2;case ru:case au:case lu:case cu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ou:case Nl:case hu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case du:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case pu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case mu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case gu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case xu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case vu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case _u:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case yu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Mu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case bu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Su:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case wu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Eu:case Tu:case Au:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ru:case Cu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ul:case Iu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function S_(n){switch(n){case ni:case Yd:return{byteLength:1,components:1};case $a:case $d:case Kn:return{byteLength:2,components:1};case Zh:case Jh:return{byteLength:2,components:4};case di:case $h:case pi:return{byteLength:4,components:1};case Zd:case Jd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function nx(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function E_(n){let t=new WeakMap;function e(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let f=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){let x=h[d],g=h[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,h[d]=g)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){let g=h[p];n.bufferSubData(u,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var T_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A_=`#ifdef USE_ALPHAHASH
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
#endif`,R_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,C_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,P_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,L_=`#ifdef USE_AOMAP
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
#endif`,D_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,N_=`#ifdef USE_BATCHING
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
#endif`,U_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,O_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,B_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,k_=`#ifdef USE_IRIDESCENCE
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
#endif`,z_=`#ifdef USE_BUMPMAP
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
#endif`,H_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,G_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,V_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,X_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,q_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Y_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Z_=`#define PI 3.141592653589793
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
} // validated`,J_=`vec3 transformedNormal = objectNormal;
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
#endif`,K_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,j_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Q_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ty=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ey="gl_FragColor = linearToOutputTexel( gl_FragColor );",ny=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,iy=`#ifdef USE_ENVMAP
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
#endif`,sy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ry=`#ifdef USE_ENVMAP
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
#endif`,ay=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,oy=`#ifdef USE_ENVMAP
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
#endif`,ly=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fy=`#ifdef USE_GRADIENTMAP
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
}`,dy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,py=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,my=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xy=`#ifdef USE_ANISOTROPY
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
#endif`,vy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,My=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,by=`PhysicalMaterial material;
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
#endif`,Sy=`uniform sampler2D dfgLUT;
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
}`,wy=`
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
#endif`,Ey=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ty=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ay=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ry=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Iy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Py=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ly=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ny=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uy=`#if defined( USE_POINTS_UV )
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
#endif`,Fy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Oy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,By=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ky=`#if defined( USE_MORPHCOLORS )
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
#endif`,zy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hy=`#ifdef USE_MORPHTARGETS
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
#endif`,Gy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$y=`#ifdef USE_NORMALMAP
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
#endif`,Zy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ky=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,aM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,oM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hM=`float getShadowMask() {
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
}`,uM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fM=`#ifdef USE_SKINNING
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
#endif`,dM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pM=`#ifdef USE_SKINNING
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
#endif`,mM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_M=`#ifdef USE_TRANSMISSION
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
#endif`,yM=`#ifdef USE_TRANSMISSION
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
#endif`,MM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,EM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,TM=`uniform sampler2D t2D;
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
}`,AM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,RM=`uniform float backgroundBlurriness;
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
}`,CM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,IM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,PM=`#include <common>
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
}`,LM=`#if DEPTH_PACKING == 3200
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
}`,DM=`#define DISTANCE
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
}`,NM=`#define DISTANCE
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
}`,UM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,FM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OM=`uniform float scale;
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
}`,BM=`uniform vec3 diffuse;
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
}`,kM=`#include <common>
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
}`,zM=`uniform vec3 diffuse;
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
}`,HM=`#define LAMBERT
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
}`,GM=`#define LAMBERT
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
}`,VM=`#define MATCAP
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
}`,WM=`#define MATCAP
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
}`,XM=`#define NORMAL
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
}`,qM=`#define NORMAL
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
}`,YM=`#define PHONG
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
}`,$M=`#define PHONG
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
}`,ZM=`#define STANDARD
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
}`,JM=`#define STANDARD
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
}`,KM=`#define TOON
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
}`,jM=`#define TOON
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
}`,QM=`uniform float size;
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
}`,tb=`uniform vec3 diffuse;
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
}`,eb=`#include <common>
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
}`,nb=`uniform vec3 color;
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
}`,ib=`uniform float rotation;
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
}`,sb=`uniform vec3 diffuse;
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
}`,Ie={alphahash_fragment:T_,alphahash_pars_fragment:A_,alphamap_fragment:R_,alphamap_pars_fragment:C_,alphatest_fragment:I_,alphatest_pars_fragment:P_,aomap_fragment:L_,aomap_pars_fragment:D_,batching_pars_vertex:N_,batching_vertex:U_,begin_vertex:F_,beginnormal_vertex:O_,bsdfs:B_,iridescence_fragment:k_,bumpmap_pars_fragment:z_,clipping_planes_fragment:H_,clipping_planes_pars_fragment:G_,clipping_planes_pars_vertex:V_,clipping_planes_vertex:W_,color_fragment:X_,color_pars_fragment:q_,color_pars_vertex:Y_,color_vertex:$_,common:Z_,defaultnormal_vertex:J_,displacementmap_pars_vertex:K_,displacementmap_vertex:j_,emissivemap_fragment:Q_,emissivemap_pars_fragment:ty,colorspace_fragment:ey,colorspace_pars_fragment:ny,envmap_fragment:iy,envmap_common_pars_fragment:sy,envmap_pars_fragment:ry,envmap_pars_vertex:ay,envmap_physical_pars_fragment:xy,envmap_vertex:oy,fog_vertex:ly,fog_pars_vertex:cy,fog_fragment:hy,fog_pars_fragment:uy,gradientmap_pars_fragment:fy,lightmap_pars_fragment:dy,lights_lambert_fragment:py,lights_lambert_pars_fragment:my,lights_pars_begin:gy,lights_toon_fragment:vy,lights_toon_pars_fragment:_y,lights_phong_fragment:yy,lights_phong_pars_fragment:My,lights_physical_fragment:by,lights_physical_pars_fragment:Sy,lights_fragment_begin:wy,lights_fragment_maps:Ey,lights_fragment_end:Ty,lightprobes_pars_fragment:Ay,logdepthbuf_fragment:Ry,logdepthbuf_pars_fragment:Cy,logdepthbuf_pars_vertex:Iy,logdepthbuf_vertex:Py,map_fragment:Ly,map_pars_fragment:Dy,map_particle_fragment:Ny,map_particle_pars_fragment:Uy,metalnessmap_fragment:Fy,metalnessmap_pars_fragment:Oy,morphinstance_vertex:By,morphcolor_vertex:ky,morphnormal_vertex:zy,morphtarget_pars_vertex:Hy,morphtarget_vertex:Gy,normal_fragment_begin:Vy,normal_fragment_maps:Wy,normal_pars_fragment:Xy,normal_pars_vertex:qy,normal_vertex:Yy,normalmap_pars_fragment:$y,clearcoat_normal_fragment_begin:Zy,clearcoat_normal_fragment_maps:Jy,clearcoat_pars_fragment:Ky,iridescence_pars_fragment:jy,opaque_fragment:Qy,packing:tM,premultiplied_alpha_fragment:eM,project_vertex:nM,dithering_fragment:iM,dithering_pars_fragment:sM,roughnessmap_fragment:rM,roughnessmap_pars_fragment:aM,shadowmap_pars_fragment:oM,shadowmap_pars_vertex:lM,shadowmap_vertex:cM,shadowmask_pars_fragment:hM,skinbase_vertex:uM,skinning_pars_vertex:fM,skinning_vertex:dM,skinnormal_vertex:pM,specularmap_fragment:mM,specularmap_pars_fragment:gM,tonemapping_fragment:xM,tonemapping_pars_fragment:vM,transmission_fragment:_M,transmission_pars_fragment:yM,uv_pars_fragment:MM,uv_pars_vertex:bM,uv_vertex:SM,worldpos_vertex:wM,background_vert:EM,background_frag:TM,backgroundCube_vert:AM,backgroundCube_frag:RM,cube_vert:CM,cube_frag:IM,depth_vert:PM,depth_frag:LM,distance_vert:DM,distance_frag:NM,equirect_vert:UM,equirect_frag:FM,linedashed_vert:OM,linedashed_frag:BM,meshbasic_vert:kM,meshbasic_frag:zM,meshlambert_vert:HM,meshlambert_frag:GM,meshmatcap_vert:VM,meshmatcap_frag:WM,meshnormal_vert:XM,meshnormal_frag:qM,meshphong_vert:YM,meshphong_frag:$M,meshphysical_vert:ZM,meshphysical_frag:JM,meshtoon_vert:KM,meshtoon_frag:jM,points_vert:QM,points_frag:tb,shadow_vert:eb,shadow_frag:nb,sprite_vert:ib,sprite_frag:sb},Bl=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new el(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ce(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:Gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:On,blending:kr});r.uniforms.tEquirect.value=e;let a=new ke(s,r),o=e.minFilter;return e.minFilter===Ps&&(e.minFilter=Un),new Xa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Uu=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Xa(1,10,null),this._boxMesh=new ke(new Ce(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Is||t.mapping===nr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ug(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ug(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Fu(n,t,e){return new Bl(n,{minFilter:Ps,generateMipmaps:t,type:Kn,colorSpace:Wo,depthBuffer:e})}function ja(n,t,e){return new An({name:n,uniforms:t,vertexShader:Ie.cube_vert,fragmentShader:e,side:On,blending:kr,depthTest:!1,depthWrite:!1})}function Ug(n){return ja(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Fg(n){return ja(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var rb=256,Og=256,ab=512,gp=class{constructor(t){this._cubeMapGenerator=new Uu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Pu(6/r),16),rb),o=Math.min(2*a,Og),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Fu(a,!1,!1),i.texture.minFilter=Un);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ob());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Is||t.mapping===nr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Pu(s),Og),ab);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fu(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function ob(){return ja("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var $t={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new be}},envmap:{envMap:{value:null},envMapRotation:{value:new be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new be},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0},uvTransform:{value:new be}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}}},cs={basic:{uniforms:Wn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:Wn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:Wn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:Wn([$t.common,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.roughnessmap,$t.metalnessmap,$t.fog,$t.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:Wn([$t.common,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.gradientmap,$t.fog,$t.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:Wn([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:Wn([$t.points,$t.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:Wn([$t.common,$t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:Wn([$t.common,$t.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:Wn([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:Wn([$t.sprite,$t.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new be}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distance:{uniforms:Wn([$t.common,$t.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distance_vert,fragmentShader:Ie.distance_frag},shadow:{uniforms:Wn([$t.lights,$t.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};cs.physical={uniforms:Wn([cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new be},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new be},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new be},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new be},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new be},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new be}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};var Du={r:0,b:0,g:0},lb=new fe,ix=new be;ix.set(-1,0,0,0,1,0,0,0,1);function cb(n,t,e,i,s,r){let a=new Xt(0),o=s===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,p=null;function x(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let _=b.mapping;(_===Is||_===nr||_===Rl||_===Cl)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(w):b=t.get(b)}return b}function g(w){let b=w.background,_=d.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(w,_));let S=w.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==S){let E=b.image;if(!(E&&(b.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;p===null&&(p=new gp(n)),_.renderTarget=p.fromTexture(b,S,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function m(w){let b=!1,_=x(w);_===null?y(a,o):_&&_.isColor&&(y(_,1),b=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(w,b){let _=x(b);_&&_.isCubeTexture?(c===void 0&&(c=new ke(new Ce(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:Gr(cs.backgroundCube.uniforms),vertexShader:cs.backgroundCube.vertexShader,fragmentShader:cs.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(lb.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ix),c.material.toneMapped=Oe.getTransfer(_.colorSpace)!==qe,(u!==_||f!==_.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,h=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ke(new Ln(2,2),new An({name:"BackgroundMaterial",uniforms:Gr(cs.background.uniforms),vertexShader:cs.background.vertexShader,fragmentShader:cs.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Oe.getTransfer(_.colorSpace)!==qe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,h=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function y(w,b){w.getRGB(Du,rp(n)),e.buffers.color.setClear(Du.r,Du.g,Du.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,y(a,o)},render:m,addToRenderList:v,dispose:M}}function hb(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(I,D,L,B,z){let Z=!1,$=f(I,B,L,D);r!==$&&(r=$,c(r.object)),Z=d(I,B,L,z),Z&&p(I,B,L,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,M(I,D,L,B),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function u(I){return n.deleteVertexArray(I)}function f(I,D,L,B){let z=B.wireframe===!0,Z=i[D.id];Z===void 0&&(Z={},i[D.id]=Z);let $=I.isInstancedMesh===!0?I.id:0,nt=Z[$];nt===void 0&&(nt={},Z[$]=nt);let j=nt[L.id];j===void 0&&(j={},nt[L.id]=j);let lt=j[z];return lt===void 0&&(lt=h(l()),j[z]=lt),lt}function h(I){let D=[],L=[],B=[];for(let z=0;z<e;z++)D[z]=0,L[z]=0,B[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:B,object:I,attributes:{},index:null}}function d(I,D,L,B){let z=r.attributes,Z=D.attributes,$=0,nt=L.getAttributes();for(let j in nt)if(nt[j].location>=0){let yt=z[j],Ht=Z[j];if(Ht===void 0&&(j==="instanceMatrix"&&I.instanceMatrix&&(Ht=I.instanceMatrix),j==="instanceColor"&&I.instanceColor&&(Ht=I.instanceColor)),yt===void 0||yt.attribute!==Ht||Ht&&yt.data!==Ht.data)return!0;$++}return r.attributesNum!==$||r.index!==B}function p(I,D,L,B){let z={},Z=D.attributes,$=0,nt=L.getAttributes();for(let j in nt)if(nt[j].location>=0){let yt=Z[j];yt===void 0&&(j==="instanceMatrix"&&I.instanceMatrix&&(yt=I.instanceMatrix),j==="instanceColor"&&I.instanceColor&&(yt=I.instanceColor));let Ht={};Ht.attribute=yt,yt&&yt.data&&(Ht.data=yt.data),z[j]=Ht,$++}r.attributes=z,r.attributesNum=$,r.index=B}function x(){let I=r.newAttributes;for(let D=0,L=I.length;D<L;D++)I[D]=0}function g(I){m(I,0)}function m(I,D){let L=r.newAttributes,B=r.enabledAttributes,z=r.attributeDivisors;L[I]=1,B[I]===0&&(n.enableVertexAttribArray(I),B[I]=1),z[I]!==D&&(n.vertexAttribDivisor(I,D),z[I]=D)}function v(){let I=r.newAttributes,D=r.enabledAttributes;for(let L=0,B=D.length;L<B;L++)D[L]!==I[L]&&(n.disableVertexAttribArray(L),D[L]=0)}function y(I,D,L,B,z,Z,$){$===!0?n.vertexAttribIPointer(I,D,L,z,Z):n.vertexAttribPointer(I,D,L,B,z,Z)}function M(I,D,L,B){x();let z=B.attributes,Z=L.getAttributes(),$=D.defaultAttributeValues;for(let nt in Z){let j=Z[nt];if(j.location>=0){let lt=z[nt];if(lt===void 0&&(nt==="instanceMatrix"&&I.instanceMatrix&&(lt=I.instanceMatrix),nt==="instanceColor"&&I.instanceColor&&(lt=I.instanceColor)),lt!==void 0){let yt=lt.normalized,Ht=lt.itemSize,Jt=t.get(lt);if(Jt===void 0)continue;let at=Jt.buffer,X=Jt.type,J=Jt.bytesPerElement,q=X===n.INT||X===n.UNSIGNED_INT||lt.gpuType===$h;if(lt.isInterleavedBufferAttribute){let Y=lt.data,et=Y.isInterleavedBuffer===!0?Y.stride:Y.itemSize,Rt=lt.offset;if(Y.isInstancedInterleavedBuffer||Y.isInstancedBufferAttribute){for(let St=0;St<j.locationSize;St++)m(j.location+St,Y.meshPerAttribute);I.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let St=0;St<j.locationSize;St++)g(j.location+St);n.bindBuffer(n.ARRAY_BUFFER,at);for(let St=0;St<j.locationSize;St++)y(j.location+St,Ht/j.locationSize,X,yt,et*J,(Rt+Ht/j.locationSize*St)*J,q)}else{if(lt.isInstancedBufferAttribute){for(let Y=0;Y<j.locationSize;Y++)m(j.location+Y,lt.meshPerAttribute);I.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Y=0;Y<j.locationSize;Y++)g(j.location+Y);n.bindBuffer(n.ARRAY_BUFFER,at);for(let Y=0;Y<j.locationSize;Y++)y(j.location+Y,Ht/j.locationSize,X,yt,Ht*J,Ht/j.locationSize*Y*J,q)}}else if($!==void 0){let yt=$[nt];if(yt!==void 0)switch(yt.length){case 2:n.vertexAttrib2fv(j.location,yt);break;case 3:n.vertexAttrib3fv(j.location,yt);break;case 4:n.vertexAttrib4fv(j.location,yt);break;default:n.vertexAttrib1fv(j.location,yt)}}}}v()}function w(){E();for(let I in i){let D=i[I];for(let L in D){let B=D[L];for(let z in B){let Z=B[z];for(let $ in Z)u(Z[$].object),delete Z[$];delete B[z]}}delete i[I]}}function b(I){if(i[I.id]===void 0)return;let D=i[I.id];for(let L in D){let B=D[L];for(let z in B){let Z=B[z];for(let $ in Z)u(Z[$].object),delete Z[$];delete B[z]}}delete i[I.id]}function _(I){for(let D in i){let L=i[D];for(let B in L){let z=L[B];if(z[I.id]===void 0)continue;let Z=z[I.id];for(let $ in Z)u(Z[$].object),delete Z[$];delete z[I.id]}}}function S(I){for(let D in i){let L=i[D],B=I.isInstancedMesh===!0?I.id:0,z=L[B];if(z!==void 0){for(let Z in z){let $=z[Z];for(let nt in $)u($[nt].object),delete $[nt];delete z[Z]}delete L[B],Object.keys(L).length===0&&delete i[D]}}}function E(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function ub(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function fb(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==mi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===Kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==ni&&_!==pi&&!S&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(ye("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:M,maxSamples:w,samples:b}}function db(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Oi,o=new be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||i!==0||s;return s=h,i=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let v=r?0:i,y=v*4,M=m.clippingState||null;l.value=M,M=u(p,h,y,d);for(let w=0;w!==y;++w)M[w]=e[w];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,h,d,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,M=d;y!==x;++y,M+=4)a.copy(f[y]).applyMatrix4(v,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Bg=256,pb=3,mb=20,sx=256,rx=16,gb=3,xb=new O,vb=new Xt,Ka=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Uu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=xb}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(vb));let g=new Xa(i,s,u);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Bg,Pu(t))}_fromTexture(t,e){t.mapping===Is||t.mapping===nr?this._setSize(t.image.length===0?Bg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Fu(t,!1,!1),i=Math.log2(t)-pb;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Fu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_b(),this._integrationMaterial=yb());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/rx);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-gb)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(sx*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Mb());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function _b(){return ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sx}u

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
	`)}function yb(){return ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rx}},`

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
	`)}function Mb(){return ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mb}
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
	`)}function bb(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Rl||d===Cl)if(t.has(h)){let p=t.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new Bl(p.height);return x.fromEquirectangularTexture(n,h),t.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===Rl||d===Cl,x=d===Is||d===nr;if(p||x){let g=e.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return i===null&&(i=new Ka(n)),g=p?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let v=h.image;return p&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Ka(n)),g=p?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,d){return d===Rl?h.mapping=Is:d===Cl&&(h.mapping=nr),h}function l(h){let d=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Sb(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ri("WebGLRenderer: "+i+" extension not supported."),s}}}function wb(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(p){let x=p.attributes;for(let g in x)t.update(x[g],n.ARRAY_BUFFER)}function f(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=x!==null?x.count:g.count-1,y=g.count>=65535?jo:Ko,M=new y(Math.ceil(v/3)*6,1),w=M.array;if(x!==null){let _=x.array;m=x.version;for(let S=0,E=0;S<v;S+=3){let T=_[S+0],I=_[S+1],D=_[S+2];w[E++]=T,w[E++]=I,w[E++]=I,w[E++]=D,w[E++]=D,w[E++]=T}}else{m=g.version;for(let _=0,S=0;_<v;_+=3){let E=_+0,T=_+1,I=_+2;w[S++]=E,w[S++]=T,w[S++]=T,w[S++]=I,w[S++]=I,w[S++]=E}}M.version=m;let b=r.get(p);b&&t.remove(b),r.set(p,M)}function h(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function Eb(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){n.drawElements(i,h,r,f*a),e.update(h,i,1)}function c(f,h,d){d!==0&&(n.drawElementsInstanced(i,h,r,f*a,d),e.update(h,i,d))}function u(f,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,d);let x=0;for(let g=0;g<d;g++)x+=h[g];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Tb(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:_e("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Ab(n,t,e){let i=new WeakMap,s=new Ye;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==f){let E=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let M=o.attributes.position.count*y,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*w*4*f),_=new $o(b,M,w,f);_.type=pi,_.needsUpdate=!0;let S=y*4;for(let T=0;T<f;T++){let I=g[T],D=m[T],L=v[T],B=M*w*4*T;for(let z=0;z<I.count;z++){let Z=z*S;d===!0&&(s.fromBufferAttribute(I,z),b[B+Z+0]=s.x,b[B+Z+1]=s.y,b[B+Z+2]=s.z,b[B+Z+3]=0),p===!0&&(s.fromBufferAttribute(D,z),b[B+Z+4]=s.x,b[B+Z+5]=s.y,b[B+Z+6]=s.z,b[B+Z+7]=0),x===!0&&(s.fromBufferAttribute(L,z),b[B+Z+8]=s.x,b[B+Z+9]=s.y,b[B+Z+10]=s.z,b[B+Z+11]=L.itemSize===4?s.w:1)}}h={count:f,texture:_,size:new vt(M,w)},i.set(o,h),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function Rb(n,t,e,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Cb={[kd]:"LINEAR_TONE_MAPPING",[zd]:"REINHARD_TONE_MAPPING",[Hd]:"CINEON_TONE_MAPPING",[Al]:"ACES_FILMIC_TONE_MAPPING",[Vd]:"AGX_TONE_MAPPING",[Wd]:"NEUTRAL_TONE_MAPPING",[Gd]:"CUSTOM_TONE_MAPPING"};function Ib(n,t,e,i,s,r){let a=new En(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ae;u.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new te([0,2,0,0,2,0],2));let f=new Ih({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ke(u,f),d=new Br(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,v=null,y=[],M=!1,w=performance.now();this.setSize=function(b,_){a.setSize(b,_),o!==null&&o.setSize(b,_),l!==null&&l.setSize(b,_);for(let S=0;S<y.length;S++){let E=y[S];E.setSize&&E.setSize(b,_)}},this.setEffects=function(b){y=b,M=y.length>0&&y[0].isRenderPass===!0;let _=a.width,S=a.height;y.length>0&&o===null&&(o=new En(_,S,{type:Kn,depthBuffer:!1,stencilBuffer:!1}),l=new En(_,S,{type:Kn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&y.some(T=>T.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new Bi(_,S),r===!0&&(c.format=as,c.type=Hr)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let T=0;T<y.length;T++){let I=y[T];I.setSize&&I.setSize(_,S),E&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(b,_){if(g||b.toneMapping===rs&&y.length===0)return!1;if(v=_,_!==null){let S=_.width,E=_.height;(a.width!==S||a.height!==E)&&this.setSize(S,E)}return M===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=rs,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=m,g=!0;let _=performance.now(),S=(_-w)/1e3;w=_;let E=a,T=o;for(let I=0;I<y.length;I++){let D=y[I];D.enabled!==!1&&(D.render(b,T,E,S),D.needsSwap!==!1&&(E=T,T=T===o?l:o))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,f.defines={},Oe.getTransfer(p)===qe&&(f.defines.SRGB_TRANSFER="");let I=Cb[x];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=E.texture,b.setRenderTarget(v),b.render(h,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var ax=new $n,ox=new Bi(1,1),lx=new nl(1),cx=new $o,hx=new vh,ux=new el,kg=[],zg=[],Hg=new Float32Array(16),Gg=new Float32Array(9),Vg=new Float32Array(4);function Qa(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=kg[s];if(r===void 0&&(r=new Float32Array(s),kg[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Rn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Cn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Bu(n,t){let e=zg[t];e===void 0&&(e=new Int32Array(t),zg[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Pb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Lb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;n.uniform2fv(this.addr,t),Cn(e,t)}}function Db(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Rn(e,t))return;n.uniform3fv(this.addr,t),Cn(e,t)}}function Nb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;n.uniform4fv(this.addr,t),Cn(e,t)}}function Ub(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Rn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,i))return;Vg.set(i),n.uniformMatrix2fv(this.addr,!1,Vg),Cn(e,i)}}function Fb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Rn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,i))return;Gg.set(i),n.uniformMatrix3fv(this.addr,!1,Gg),Cn(e,i)}}function Ob(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Rn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,i))return;Hg.set(i),n.uniformMatrix4fv(this.addr,!1,Hg),Cn(e,i)}}function Bb(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function kb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;n.uniform2iv(this.addr,t),Cn(e,t)}}function zb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rn(e,t))return;n.uniform3iv(this.addr,t),Cn(e,t)}}function Hb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;n.uniform4iv(this.addr,t),Cn(e,t)}}function Gb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Vb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;n.uniform2uiv(this.addr,t),Cn(e,t)}}function Wb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rn(e,t))return;n.uniform3uiv(this.addr,t),Cn(e,t)}}function Xb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;n.uniform4uiv(this.addr,t),Cn(e,t)}}function ku(n){return n.version===0&&(n.compareFunction=ep,n.needsUpdate=!0),n}function qb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ku(ox):r=ax,e.setTexture2D(t||r,s)}function Yb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||hx,s)}function $b(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ku(lx):r=ux,e.setTextureCube(t||r,s)}function Zb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||cx,s)}function Jb(n){switch(n){case 5126:return Pb;case 35664:return Lb;case 35665:return Db;case 35666:return Nb;case 35674:return Ub;case 35675:return Fb;case 35676:return Ob;case 5124:case 35670:return Bb;case 35667:case 35671:return kb;case 35668:case 35672:return zb;case 35669:case 35673:return Hb;case 5125:return Gb;case 36294:return Vb;case 36295:return Wb;case 36296:return Xb;case 35678:case 36198:case 36298:case 36306:case 35682:return qb;case 35679:case 36299:case 36307:return Yb;case 35680:case 36300:case 36308:case 36293:return $b;case 36289:case 36303:case 36311:case 36292:return Zb}}function Kb(n,t){n.uniform1fv(this.addr,t)}function jb(n,t){let e=Qa(t,this.size,2);n.uniform2fv(this.addr,e)}function Qb(n,t){let e=Qa(t,this.size,3);n.uniform3fv(this.addr,e)}function tS(n,t){let e=Qa(t,this.size,4);n.uniform4fv(this.addr,e)}function eS(n,t){let e=Qa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function nS(n,t){let e=Qa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function iS(n,t){let e=Qa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function sS(n,t){n.uniform1iv(this.addr,t)}function rS(n,t){n.uniform2iv(this.addr,t)}function aS(n,t){n.uniform3iv(this.addr,t)}function oS(n,t){n.uniform4iv(this.addr,t)}function lS(n,t){n.uniform1uiv(this.addr,t)}function cS(n,t){n.uniform2uiv(this.addr,t)}function hS(n,t){n.uniform3uiv(this.addr,t)}function uS(n,t){n.uniform4uiv(this.addr,t)}function fS(n,t,e){let i=this.cache,s=t.length,r=Bu(e,s);Rn(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ku(ox):a=ax;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function dS(n,t,e){let i=this.cache,s=t.length,r=Bu(e,s);Rn(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||hx,r[a])}function pS(n,t,e){let i=this.cache,s=t.length,r=Bu(e,s);Rn(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ku(lx):a=ux;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function mS(n,t,e){let i=this.cache,s=t.length,r=Bu(e,s);Rn(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||cx,r[a])}function gS(n){switch(n){case 5126:return Kb;case 35664:return jb;case 35665:return Qb;case 35666:return tS;case 35674:return eS;case 35675:return nS;case 35676:return iS;case 5124:case 35670:return sS;case 35667:case 35671:return rS;case 35668:case 35672:return aS;case 35669:case 35673:return oS;case 5125:return lS;case 36294:return cS;case 36295:return hS;case 36296:return uS;case 35678:case 36198:case 36298:case 36306:case 35682:return fS;case 35679:case 36299:case 36307:return dS;case 35680:case 36300:case 36308:case 36293:return pS;case 36289:case 36303:case 36311:case 36292:return mS}}var xp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Jb(e.type)}},vp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gS(e.type)}},_p=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},pp=/(\w+)(\])?(\[|\.)?/g;function Wg(n,t){n.seq.push(t),n.map[t.id]=t}function xS(n,t,e){let i=n.name,s=i.length;for(pp.lastIndex=0;;){let r=pp.exec(i),a=pp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Wg(e,c===void 0?new xp(o,n,t):new vp(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new _p(o),Wg(e,f)),e=f}}}var Ja=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);xS(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Xg(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var vS=37297,_S=0;function yS(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var qg=new be;function MS(n){Oe._getMatrix(qg,Oe.workingColorSpace,n);let t=`mat3( ${qg.elements.map(e=>e.toFixed(4))} )`;switch(Oe.getTransfer(n)){case Xo:return[t,"LinearTransferOETF"];case qe:return[t,"sRGBTransferOETF"];default:return ye("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Yg(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+yS(n.getShaderSource(t),o)}else return r}function bS(n,t){let e=MS(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var SS={[kd]:"Linear",[zd]:"Reinhard",[Hd]:"Cineon",[Al]:"ACESFilmic",[Vd]:"AgX",[Wd]:"Neutral",[Gd]:"Custom"};function wS(n,t){let e=SS[t];return e===void 0?(ye("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Nu=new O;function ES(){Oe.getLuminanceCoefficients(Nu);let n=Nu.x.toFixed(4),t=Nu.y.toFixed(4),e=Nu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function TS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ol).join(`
`)}function AS(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function RS(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ol(n){return n!==""}function $g(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Zg(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var CS=/^[ \t]*#include +<([\w\d./]+)>/gm;function yp(n){return n.replace(CS,IS)}function IS(n,t){let e=Ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yp(e)}var PS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jg(n){return n.replace(PS,LS)}function LS(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kg(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var DS={[El]:"SHADOWMAP_TYPE_PCF",[qa]:"SHADOWMAP_TYPE_VSM"};function NS(n){return DS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var US={[nr]:"ENVMAP_MODE_REFRACTION"};function FS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":US[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var OS={[Tl]:"ENVMAP_BLENDING_MULTIPLY",[cg]:"ENVMAP_BLENDING_MIX",[hg]:"ENVMAP_BLENDING_ADD"};function BS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":OS[n.combine]||"ENVMAP_BLENDING_NONE"}function kS(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=NS(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=FS(e),f=BS(e),h=TS(e),d=AS(r),p=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ol).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ol).join(`
`),g.length>0&&(g+=`
`)):(x=[Kg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ol).join(`
`),g=[Kg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==rs?"#define TONE_MAPPING":"",e.toneMapping!==rs?Ie.tonemapping_pars_fragment:"",e.toneMapping!==rs?wS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,bS("linearToOutputTexel",e.outputColorSpace),ES(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ol).join(`
`)),a=yp(a),a=$g(a,e),a=Zg(a,e),o=yp(o),o=$g(o,e),o=Zg(o,e),a=Jg(a),o=Jg(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===ip?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ip?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+x+a,y=m+g+o,M=Xg(s,s.VERTEX_SHADER,v),w=Xg(s,s.FRAGMENT_SHADER,y);s.attachShader(p,M),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(T){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(w)||"",B=I.trim(),z=D.trim(),Z=L.trim(),$=!0,nt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,M,w);else{let j=Yg(s,M,"vertex"),lt=Yg(s,w,"fragment");_e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+B+`
`+j+`
`+lt)}else B!==""?ye("WebGLProgram: Program Info Log:",B):(z===""||Z==="")&&(nt=!1);nt&&(T.diagnostics={runnable:$,programLog:B,vertexShader:{log:z,prefix:x},fragmentShader:{log:Z,prefix:g}})}s.deleteShader(M),s.deleteShader(w),_=new Ja(s,p),S=RS(s,p)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(p,vS)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_S++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=w,this}var zS=0,Mp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new bp(t),e.set(t,i)),i}},bp=class{constructor(t){this.id=zS++,this.code=t,this.usedTimes=0}};function HS(n){return n===ir||n===Nl||n===Ul}function GS(n,t,e,i,s,r){let a=new Zo,o=new Mp,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,S,E,T,I,D){let L=T.fog,B=I.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,$=t.get(_.envMap||z,Z),nt=h[_.type],j=i.precision;_.precision!==null&&(j=i.getMaxPrecision(_.precision),j!==_.precision&&ye("WebGLProgram.getParameters:",_.precision,"not supported, using",j,"instead."));let lt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,yt=lt!==void 0?lt.length:0,Ht=0;B.morphAttributes.position!==void 0&&(Ht=1),B.morphAttributes.normal!==void 0&&(Ht=2),B.morphAttributes.color!==void 0&&(Ht=3);let Jt,at,X,J;if(nt){let Wt=cs[nt];Jt=Wt.vertexShader,at=Wt.fragmentShader}else{Jt=_.vertexShader,at=_.fragmentShader;let Wt=o.getVertexShaderStage(_),Te=o.getFragmentShaderStage(_);o.update(_,Wt,Te),X=Wt.id,J=Te.id}let q=n.getRenderTarget(),Y=n.state.buffers.depth.getReversed(),et=I.isInstancedMesh===!0,Rt=I.isBatchedMesh===!0,St=!!_.map,Ct=!!_.matcap,le=!!$,ct=le&&$.isPMREMTexture===!0,mt=!!_.aoMap,Mt=!!_.lightMap,Ut=!!_.bumpMap&&_.wireframe===!1,wt=!!_.normalMap,xe=!!_.displacementMap,se=!!_.emissiveMap,we=!!_.metalnessMap,F=!!_.roughnessMap,V=_.anisotropy>0,C=_.clearcoat>0,st=_.diffuseRoughness>0,it=_.dispersion>0,Ft=_.retroreflectivity>0,ot=_.iridescence>0,ge=_.sheen>0,Gt=_.transmission>0,Qt=V&&!!_.anisotropyMap,N=C&&!!_.clearcoatMap,A=C&&!!_.clearcoatNormalMap,W=C&&!!_.clearcoatRoughnessMap,_t=st&&!!_.diffuseRoughnessMap,pt=ot&&!!_.iridescenceMap,bt=ot&&!!_.iridescenceThicknessMap,Lt=ge&&!!_.sheenColorMap,ut=ge&&!!_.sheenRoughnessMap,dt=!!_.specularMap,Ot=!!_.specularColorMap,Yt=!!_.specularIntensityMap,k=Gt&&!!_.transmissionMap,gt=Gt&&!!_.thicknessMap,Et=!!_.gradientMap,Dt=!!_.alphaMap,zt=_.alphaTest>0,Vt=!!_.alphaHash,ve=!!_.extensions,At=rs;_.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(At=n.toneMapping);let he=ct?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,ee={shaderID:nt,shaderType:_.type,shaderName:_.name,vertexShader:Jt,fragmentShader:at,defines:_.defines,customVertexShaderID:X,customFragmentShaderID:J,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:j,batching:Rt,batchingColor:Rt&&I._colorsTexture!==null,instancing:et,instancingColor:et&&I.instanceColor!==null,instancingMorph:et&&I.morphTexture!==null,outputColorSpace:q===null?n.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Oe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:St,matcap:Ct,envMap:le,envMapMode:le&&$.mapping,envMapPMREM:ct,envMapMaxLod:ct?he.length-1:null,envMapSize:ct?he[0].width:null,aoMap:mt,lightMap:Mt,bumpMap:Ut,normalMap:wt,displacementMap:xe,emissiveMap:se,normalMapObjectSpace:wt&&_.normalMapType===dg,normalMapTangentSpace:wt&&_.normalMapType===Za,packedNormalMap:wt&&_.normalMapType===Za&&HS(_.normalMap.format),metalnessMap:we,roughnessMap:F,anisotropy:V,anisotropyMap:Qt,clearcoat:C,clearcoatMap:N,clearcoatNormalMap:A,clearcoatRoughnessMap:W,diffuseRoughness:st,diffuseRoughnessMap:_t,dispersion:it,retroreflection:Ft,iridescence:ot,iridescenceMap:pt,iridescenceThicknessMap:bt,sheen:ge,sheenColorMap:Lt,sheenRoughnessMap:ut,specularMap:dt,specularColorMap:Ot,specularIntensityMap:Yt,transmission:Gt,transmissionMap:k,thicknessMap:gt,gradientMap:Et,opaque:_.transparent===!1&&_.blending===Ya&&_.alphaToCoverage===!1,alphaMap:Dt,alphaTest:zt,alphaHash:Vt,combine:_.combine,mapUv:St&&d(_.map.channel),aoMapUv:mt&&d(_.aoMap.channel),lightMapUv:Mt&&d(_.lightMap.channel),bumpMapUv:Ut&&d(_.bumpMap.channel),normalMapUv:wt&&d(_.normalMap.channel),displacementMapUv:xe&&d(_.displacementMap.channel),emissiveMapUv:se&&d(_.emissiveMap.channel),metalnessMapUv:we&&d(_.metalnessMap.channel),roughnessMapUv:F&&d(_.roughnessMap.channel),anisotropyMapUv:Qt&&d(_.anisotropyMap.channel),clearcoatMapUv:N&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_t&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:pt&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:ut&&d(_.sheenRoughnessMap.channel),specularMapUv:dt&&d(_.specularMap.channel),specularColorMapUv:Ot&&d(_.specularColorMap.channel),specularIntensityMapUv:Yt&&d(_.specularIntensityMap.channel),transmissionMapUv:k&&d(_.transmissionMap.channel),thicknessMapUv:gt&&d(_.thicknessMap.channel),alphaMapUv:Dt&&d(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(wt||V),vertexNormals:!!B.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!B.attributes.uv&&(St||Dt),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||B.attributes.normal===void 0&&wt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Y,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Ht,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Wt=>Wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:At,decodeVideoTexture:St&&_.map.isVideoTexture===!0&&Oe.getTransfer(_.map.colorSpace)===qe,decodeVideoTextureEmissive:se&&_.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(_.emissiveMap.colorSpace)===qe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===rn,flipSided:_.side===On,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ve&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&_.extensions.multiDraw===!0||Rt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ee.vertexUv1s=l.has(1),ee.vertexUv2s=l.has(2),ee.vertexUv3s=l.has(3),l.clear(),ee}function x(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let E in _.defines)S.push(E),S.push(_.defines[E]);return _.isRawShaderMaterial===!1&&(g(S,_),m(S,_)),S.push(_.customProgramCacheKey),S.join()}function g(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function m(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let S=h[_.type],E;if(S){let T=cs[S];E=Lg.clone(T.uniforms)}else E=_.uniforms;return E}function y(_,S){let E=u.get(S);return E!==void 0?++E.usedTimes:(E=new kS(n,S,_,s),c.push(E),u.set(S,E)),E}function M(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:y,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:b}}function VS(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function WS(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function jg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Qg(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,x,g,m){let v=n[t];return v===void 0?(v={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:g,group:m},n[t]=v):(v.id=h.id,v.object=h,v.geometry=d,v.material=p,v.materialVariant=a(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=g,v.group=m),t++,v}function l(h,d,p,x,g,m,v){v.reversedDepth===!0&&(g=-g);let y=o(h,d,p,x,g,m);p.transmission>0?i.push(y):p.transparent===!0?s.push(y):e.push(y)}function c(h,d,p,x,g,m){let v=o(h,d,p,x,g,m);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function u(h,d){e.length>1&&e.sort(h||WS),i.length>1&&i.sort(d||jg),s.length>1&&s.sort(d||jg)}function f(){for(let h=t,d=n.length;h<d;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function XS(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Qg,n.set(i,[a])):s>=r.length?(a=new Qg,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function qS(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Xt};break;case"SpotLight":e={position:new O,direction:new O,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function YS(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var $S=0;function ZS(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function JS(n){let t=new qS,e=YS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new fe,a=new fe;function o(c){let u=0,f=0,h=0,d=0,p=0,x=0,g=0,m=0,v=0,y=0,M=0,w=0,b=0,_=0,S=0,E=0;c.sort(ZS);for(let I=0,D=c.length;I<D;I++){let L=c[I],B=L.color,z=L.intensity,Z=L.distance,$=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ir?$=L.shadow.map.texture:$=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=B.r*z,f+=B.g*z,h+=B.b*z;else if(L.isSunLight){let nt=t.get(L);if(nt.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let j=L.shadow,lt=e.get(L);lt.shadowIntensity=j.intensity,lt.shadowBias=j.bias,lt.shadowNormalBias=j.normalBias,lt.shadowRadius=j.radius,lt.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[p]=lt,i.sunShadowMap[p]=$;let yt=j.getViewportCount();for(let Ht=0;Ht<yt;Ht++)i.sunShadowMatrix[x+Ht]=j.getMatrix(Ht),i.sunShadowCascade[x+Ht]=j._cascadeData[Ht];x+=yt,p++}i.sun[d]=nt,d++}else if(L.isDirectionalLight){let nt=t.get(L);if(nt.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let j=L.shadow,lt=e.get(L);lt.shadowIntensity=j.intensity,lt.shadowBias=j.bias,lt.shadowNormalBias=j.normalBias,lt.shadowRadius=j.radius,lt.shadowMapSize=j.mapSize,i.directionalShadow[g]=lt,i.directionalShadowMap[g]=$,i.directionalShadowMatrix[g]=L.shadow.matrix,w++}i.directional[g]=nt,g++}else if(L.isSpotLight){let nt=t.get(L);nt.position.setFromMatrixPosition(L.matrixWorld),nt.color.copy(B).multiplyScalar(z),nt.distance=Z,nt.coneCos=Math.cos(L.angle),nt.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),nt.decay=L.decay,i.spot[v]=nt;let j=L.shadow;if(L.map&&(i.spotLightMap[S]=L.map,S++,j.updateMatrices(L),L.castShadow&&E++),i.spotLightMatrix[v]=j.matrix,L.castShadow){let lt=e.get(L);lt.shadowIntensity=j.intensity,lt.shadowBias=j.bias,lt.shadowNormalBias=j.normalBias,lt.shadowRadius=j.radius,lt.shadowMapSize=j.mapSize,i.spotShadow[v]=lt,i.spotShadowMap[v]=$,_++}v++}else if(L.isRectAreaLight){let nt=t.get(L);nt.color.copy(B).multiplyScalar(z),nt.halfWidth.set(L.width*.5,0,0),nt.halfHeight.set(0,L.height*.5,0),i.rectArea[y]=nt,y++}else if(L.isPointLight){let nt=t.get(L);if(nt.color.copy(L.color).multiplyScalar(L.intensity),nt.distance=L.distance,nt.decay=L.decay,L.castShadow){let j=L.shadow,lt=e.get(L);lt.shadowIntensity=j.intensity,lt.shadowBias=j.bias,lt.shadowNormalBias=j.normalBias,lt.shadowRadius=j.radius,lt.shadowMapSize=j.mapSize,lt.shadowCameraNear=j.camera.near,lt.shadowCameraFar=j.camera.far,i.pointShadow[m]=lt,i.pointShadowMap[m]=$,i.pointShadowMatrix[m]=L.shadow.matrix,b++}i.point[m]=nt,m++}else if(L.isHemisphereLight){let nt=t.get(L);nt.skyColor.copy(L.color).multiplyScalar(z),nt.groundColor.copy(L.groundColor).multiplyScalar(z),i.hemi[M]=nt,M++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=$t.LTC_FLOAT_1,i.rectAreaLTC2=$t.LTC_FLOAT_2):(i.rectAreaLTC1=$t.LTC_HALF_1,i.rectAreaLTC2=$t.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let T=i.hash;(T.sunLength!==d||T.directionalLength!==g||T.pointLength!==m||T.spotLength!==v||T.rectAreaLength!==y||T.hemiLength!==M||T.numSunShadows!==p||T.numDirectionalShadows!==w||T.numPointShadows!==b||T.numSpotShadows!==_||T.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=g,i.spot.length=v,i.rectArea.length=y,i.point.length=m,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-E,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=E,T.sunLength=d,T.directionalLength=g,T.pointLength=m,T.spotLength=v,T.rectAreaLength=y,T.hemiLength=M,T.numSunShadows=p,T.numDirectionalShadows=w,T.numPointShadows=b,T.numSpotShadows=_,T.numSpotMaps=S,i.version=$S++)}function l(c,u){let f=0,h=0,d=0,p=0,x=0,g=0,m=u.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){let M=c[v];if(M.isSunLight){let w=i.sun[f];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),f++}else if(M.isDirectionalLight){let w=i.directional[h];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),h++}else if(M.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let w=i.hemi[g];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function tx(n){let t=new JS(n),e=[],i=[],s=[];function r(f){u.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function KS(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new tx(n),t.set(s,[o])):r>=a.length?(o=new tx(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var jS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,QS=`uniform sampler2D shadow_pass;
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
}`,tw=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],ew=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],ex=new fe,Fl=new O,mp=new O;function nw(n,t,e){let i=new Zs,s=new vt,r=new vt,a=new Ye,o=new Ph,l=new Lh,c={},u=e.maxTextureSize,f={[Ci]:On,[On]:Ci,[rn]:rn},h=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:jS,fragmentShader:QS}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ae;p.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ke(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=El;let m=this.type;this.render=function(b,_,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===qh&&(ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=El);let E=n.getRenderTarget(),T=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),D=n.state;D.setBlending(kr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let L=m!==this.type;L&&_.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(z=>z.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,z=b.length;B<z;B++){let Z=b[B],$=Z.shadow;if($===void 0){ye("WebGLShadowMap:",Z,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let nt=$.getFrameExtents();s.multiply(nt),r.copy($.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/nt.x),s.x=r.x*nt.x,$.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/nt.y),s.y=r.y*nt.y,$.mapSize.y=r.y));let j=n.state.buffers.depth.getReversed();if($.camera._reversedDepth=j,$.map===null||L===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===qa){if(Z.isPointLight){ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new En(s.x,s.y,{format:ir,type:Kn,minFilter:Un,magFilter:Un,generateMipmaps:!1}),$.map.texture.name=Z.name+".shadowMap",$.map.depthTexture=new Bi(s.x,s.y,pi),$.map.depthTexture.name=Z.name+".shadowMapDepth",$.map.depthTexture.format=Qi,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=fn,$.map.depthTexture.magFilter=fn}else Z.isPointLight?($.map=new Bl(s.x),$.map.depthTexture=new nl(s.x,di)):($.map=new En(s.x,s.y),$.map.depthTexture=new Bi(s.x,s.y,di)),$.map.depthTexture.name=Z.name+".shadowMap",$.map.depthTexture.format=Qi,this.type===El?($.map.depthTexture.compareFunction=j?tp:Qd,$.map.depthTexture.minFilter=Un,$.map.depthTexture.magFilter=Un):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=fn,$.map.depthTexture.magFilter=fn);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let lt=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();Z.isPointLight!==!0&&$.updateMatrices(Z,S);let yt=($.camera.layers.mask&4294967294)!==0?$.camera.layers:S.layers;for(let Ht=0;Ht<lt;Ht++){let Jt=$.getCamera(Ht);if(Z.isPointLight){let at=$.camera,X=$.matrix,J=Z.distance||at.far;J!==at.far&&(at.far=J,at.updateProjectionMatrix()),Fl.setFromMatrixPosition(Z.matrixWorld),at.position.copy(Fl),mp.copy(at.position),mp.add(tw[Ht]),at.up.copy(ew[Ht]),at.lookAt(mp),at.updateMatrixWorld(),X.makeTranslation(-Fl.x,-Fl.y,-Fl.z),ex.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),$._frustum.setFromProjectionMatrix(ex,at.coordinateSystem,at.reversedDepth)}if($.map.isWebGLCubeRenderTarget)n.setRenderTarget($.map,Ht),n.clear();else{Ht===0&&(n.setRenderTarget($.map),n.clear());let at=$.getViewport(Ht);a.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),D.viewport(a)}i=$.getFrustum(Ht),M(_,S,Jt,Z,yt,this.type)}$.isPointLightShadow!==!0&&this.type===qa&&v($,S),$.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(E,T,I)};function v(b,_){let S=t.update(x);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new En(s.x,s.y,{format:ir,type:Kn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(_,null,S,h,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(_,null,S,d,x,null)}function y(b,_,S,E){let T=null,I=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)T=I;else if(T=S.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let D=T.uuid,L=_.uuid,B=c[D];B===void 0&&(B={},c[D]=B);let z=B[L];z===void 0&&(z=T.clone(),B[L]=z,_.addEventListener("dispose",w)),T=z}if(T.visible=_.visible,T.wireframe=_.wireframe,E===qa?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:f[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let D=n.properties.get(T);D.light=S}return T}function M(b,_,S,E,T,I){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===qa)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let B=t.update(b),z=b.material;if(Array.isArray(z)){let Z=B.groups;for(let $=0,nt=Z.length;$<nt;$++){let j=Z[$],lt=z[j.materialIndex];if(lt&&lt.visible){let yt=y(b,lt,E,I);b.onBeforeShadow(n,b,_,S,B,yt,j),n.renderBufferDirect(S,null,B,yt,b,j),b.onAfterShadow(n,b,_,S,B,yt,j)}}}else if(z.visible){let Z=y(b,z,E,I);b.onBeforeShadow(n,b,_,S,B,Z,null),n.renderBufferDirect(S,null,B,Z,b,null),b.onAfterShadow(n,b,_,S,B,Z,null)}}let L=b.children;for(let B=0,z=L.length;B<z;B++)M(L[B],_,S,E,T,I)}function w(b){b.target.removeEventListener("dispose",w);for(let S in c){let E=c[S],T=b.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}function iw(n,t){function e(){let k=!1,gt=new Ye,Et=null,Dt=new Ye(0,0,0,0);return{setMask:function(zt){Et!==zt&&!k&&(n.colorMask(zt,zt,zt,zt),Et=zt)},setLocked:function(zt){k=zt},setClear:function(zt,Vt,ve,At,he){he===!0&&(zt*=At,Vt*=At,ve*=At),gt.set(zt,Vt,ve,At),Dt.equals(gt)===!1&&(n.clearColor(zt,Vt,ve,At),Dt.copy(gt))},reset:function(){k=!1,Et=null,Dt.set(-1,0,0,0)}}}function i(){let k=!1,gt=!1,Et=null,Dt=null,zt=null;return{setReversed:function(Vt){if(gt!==Vt){let ve=t.get("EXT_clip_control");Vt?ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.ZERO_TO_ONE_EXT):ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.NEGATIVE_ONE_TO_ONE_EXT),gt=Vt;let At=zt;zt=null,this.setClear(At)}},getReversed:function(){return gt},setTest:function(Vt){Vt?Y(n.DEPTH_TEST):et(n.DEPTH_TEST)},setMask:function(Vt){Et!==Vt&&!k&&(n.depthMask(Vt),Et=Vt)},setFunc:function(Vt){if(gt&&(Vt=Sg[Vt]),Dt!==Vt){switch(Vt){case ah:n.depthFunc(n.NEVER);break;case oh:n.depthFunc(n.ALWAYS);break;case lh:n.depthFunc(n.LESS);break;case La:n.depthFunc(n.LEQUAL);break;case ch:n.depthFunc(n.EQUAL);break;case hh:n.depthFunc(n.GEQUAL);break;case uh:n.depthFunc(n.GREATER);break;case fh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Dt=Vt}},setLocked:function(Vt){k=Vt},setClear:function(Vt){zt!==Vt&&(zt=Vt,gt&&(Vt=1-Vt),n.clearDepth(Vt))},reset:function(){k=!1,Et=null,Dt=null,zt=null,gt=!1}}}function s(){let k=!1,gt=null,Et=null,Dt=null,zt=null,Vt=null,ve=null,At=null,he=null;return{setTest:function(ee){k||(ee?Y(n.STENCIL_TEST):et(n.STENCIL_TEST))},setMask:function(ee){gt!==ee&&!k&&(n.stencilMask(ee),gt=ee)},setFunc:function(ee,Wt,Te){(Et!==ee||Dt!==Wt||zt!==Te)&&(n.stencilFunc(ee,Wt,Te),Et=ee,Dt=Wt,zt=Te)},setOp:function(ee,Wt,Te){(Vt!==ee||ve!==Wt||At!==Te)&&(n.stencilOp(ee,Wt,Te),Vt=ee,ve=Wt,At=Te)},setLocked:function(ee){k=ee},setClear:function(ee){he!==ee&&(n.clearStencil(ee),he=ee)},reset:function(){k=!1,gt=null,Et=null,Dt=null,zt=null,Vt=null,ve=null,At=null,he=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],x=null,g=!1,m=null,v=null,y=null,M=null,w=null,b=null,_=null,S=new Xt(0,0,0),E=0,T=!1,I=null,D=null,L=null,B=null,z=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,nt=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(j)[1]),$=nt>=1):j.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),$=nt>=2);let lt=null,yt={},Ht=n.getParameter(n.SCISSOR_BOX),Jt=n.getParameter(n.VIEWPORT),at=new Ye().fromArray(Ht),X=new Ye().fromArray(Jt);function J(k,gt,Et,Dt){let zt=new Uint8Array(4),Vt=n.createTexture();n.bindTexture(k,Vt),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ve=0;ve<Et;ve++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(gt,0,n.RGBA,1,1,Dt,0,n.RGBA,n.UNSIGNED_BYTE,zt):n.texImage2D(gt+ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,zt);return Vt}let q={};q[n.TEXTURE_2D]=J(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=J(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=J(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=J(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Y(n.DEPTH_TEST),a.setFunc(La),wt(!1),xe(Nd),Y(n.CULL_FACE),Mt(kr);function Y(k){u[k]!==!0&&(n.enable(k),u[k]=!0)}function et(k){u[k]!==!1&&(n.disable(k),u[k]=!1)}function Rt(k,gt){return k===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===gt&&h[n.READ_FRAMEBUFFER]===gt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,gt),h[n.DRAW_FRAMEBUFFER]=gt,h[n.READ_FRAMEBUFFER]=gt,!0):h[k]===gt?!1:(n.bindFramebuffer(k,gt),h[k]=gt,!0)}function St(k){return k===n.FRAMEBUFFER&&(k=n.DRAW_FRAMEBUFFER),h[k]||null}function Ct(k,gt){let Et=p,Dt=!1;if(k){Et=d.get(gt),Et===void 0&&(Et=[],d.set(gt,Et));let zt=k.textures;if(Et.length!==zt.length||Et[0]!==n.COLOR_ATTACHMENT0){for(let Vt=0,ve=zt.length;Vt<ve;Vt++)Et[Vt]=n.COLOR_ATTACHMENT0+Vt;Et.length=zt.length,Dt=!0}}else Et[0]!==n.BACK&&(Et[0]=n.BACK,Dt=!0);Dt&&n.drawBuffers(Et)}function le(k){return x!==k?(n.useProgram(k),x=k,!0):!1}let ct={[zr]:n.FUNC_ADD,[q0]:n.FUNC_SUBTRACT,[Y0]:n.FUNC_REVERSE_SUBTRACT};ct[$0]=n.MIN,ct[Z0]=n.MAX;let mt={[J0]:n.ZERO,[K0]:n.ONE,[j0]:n.SRC_COLOR,[Od]:n.SRC_ALPHA,[sg]:n.SRC_ALPHA_SATURATE,[ng]:n.DST_COLOR,[tg]:n.DST_ALPHA,[Q0]:n.ONE_MINUS_SRC_COLOR,[Bd]:n.ONE_MINUS_SRC_ALPHA,[ig]:n.ONE_MINUS_DST_COLOR,[eg]:n.ONE_MINUS_DST_ALPHA,[rg]:n.CONSTANT_COLOR,[ag]:n.ONE_MINUS_CONSTANT_COLOR,[og]:n.CONSTANT_ALPHA,[lg]:n.ONE_MINUS_CONSTANT_ALPHA};function Mt(k,gt,Et,Dt,zt,Vt,ve,At,he,ee){if(k===kr){g===!0&&(et(n.BLEND),g=!1);return}if(g===!1&&(Y(n.BLEND),g=!0),k!==X0){if(k!==m||ee!==T){if((v!==zr||w!==zr)&&(n.blendEquation(n.FUNC_ADD),v=zr,w=zr),ee)switch(k){case Ya:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ss:n.blendFunc(n.ONE,n.ONE);break;case Ud:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:_e("WebGLState: Invalid blending: ",k);break}else switch(k){case Ya:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ss:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ud:_e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fd:_e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_e("WebGLState: Invalid blending: ",k);break}y=null,M=null,b=null,_=null,S.set(0,0,0),E=0,m=k,T=ee}return}zt=zt||gt,Vt=Vt||Et,ve=ve||Dt,(gt!==v||zt!==w)&&(n.blendEquationSeparate(ct[gt],ct[zt]),v=gt,w=zt),(Et!==y||Dt!==M||Vt!==b||ve!==_)&&(n.blendFuncSeparate(mt[Et],mt[Dt],mt[Vt],mt[ve]),y=Et,M=Dt,b=Vt,_=ve),(At.equals(S)===!1||he!==E)&&(n.blendColor(At.r,At.g,At.b,he),S.copy(At),E=he),m=k,T=!1}function Ut(k,gt){k.side===rn?et(n.CULL_FACE):Y(n.CULL_FACE);let Et=k.side===On;gt&&(Et=!Et),wt(Et),k.blending===Ya&&k.transparent===!1?Mt(kr):Mt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let Dt=k.stencilWrite;o.setTest(Dt),Dt&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),we(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Y(n.SAMPLE_ALPHA_TO_COVERAGE):et(n.SAMPLE_ALPHA_TO_COVERAGE)}function wt(k){I!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),I=k)}function xe(k){k!==V0?(Y(n.CULL_FACE),k!==D&&(k===Nd?n.cullFace(n.BACK):k===W0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):et(n.CULL_FACE),D=k}function se(k){k!==L&&($&&n.lineWidth(k),L=k)}function we(k,gt,Et){k?(Y(n.POLYGON_OFFSET_FILL),(B!==gt||z!==Et)&&(B=gt,z=Et,a.getReversed()&&(gt=-gt,Et=-Et),n.polygonOffset(gt,Et))):et(n.POLYGON_OFFSET_FILL)}function F(k){k?Y(n.SCISSOR_TEST):et(n.SCISSOR_TEST)}function V(k){k===void 0&&(k=n.TEXTURE0+Z-1),lt!==k&&(n.activeTexture(k),lt=k)}function C(k,gt,Et){Et===void 0&&(lt===null?Et=n.TEXTURE0+Z-1:Et=lt);let Dt=yt[Et];Dt===void 0&&(Dt={type:void 0,texture:void 0},yt[Et]=Dt),(Dt.type!==k||Dt.texture!==gt)&&(lt!==Et&&(n.activeTexture(Et),lt=Et),n.bindTexture(k,gt||q[k]),Dt.type=k,Dt.texture=gt)}function st(){let k=yt[lt];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function it(){try{n.compressedTexImage2D(...arguments)}catch(k){_e("WebGLState:",k)}}function Ft(){try{n.compressedTexImage3D(...arguments)}catch(k){_e("WebGLState:",k)}}function ot(){try{n.texSubImage2D(...arguments)}catch(k){_e("WebGLState:",k)}}function ge(){try{n.texSubImage3D(...arguments)}catch(k){_e("WebGLState:",k)}}function Gt(){try{n.compressedTexSubImage2D(...arguments)}catch(k){_e("WebGLState:",k)}}function Qt(){try{n.compressedTexSubImage3D(...arguments)}catch(k){_e("WebGLState:",k)}}function N(){try{n.texStorage2D(...arguments)}catch(k){_e("WebGLState:",k)}}function A(){try{n.texStorage3D(...arguments)}catch(k){_e("WebGLState:",k)}}function W(){try{n.texImage2D(...arguments)}catch(k){_e("WebGLState:",k)}}function _t(){try{n.texImage3D(...arguments)}catch(k){_e("WebGLState:",k)}}function pt(k){return f[k]!==void 0?f[k]:n.getParameter(k)}function bt(k,gt){f[k]!==gt&&(n.pixelStorei(k,gt),f[k]=gt)}function Lt(k){at.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),at.copy(k))}function ut(k){X.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),X.copy(k))}function dt(k,gt){let Et=c.get(gt);Et===void 0&&(Et=new WeakMap,c.set(gt,Et));let Dt=Et.get(k);Dt===void 0&&(Dt=n.getUniformBlockIndex(gt,k.name),n.uniformBlockBinding(gt,Dt,Dt),Et.set(k,Dt))}function Ot(k,gt,Et){let zt=c.get(gt).get(k);l[zt]!==Et&&(n.bindBufferBase(n.UNIFORM_BUFFER,zt,Et),l[zt]=Et)}function Yt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},lt=null,yt={},h={},l={},d=new WeakMap,p=[],x=null,g=!1,m=null,v=null,y=null,M=null,w=null,b=null,_=null,S=new Xt(0,0,0),E=0,T=!1,I=null,D=null,L=null,B=null,z=null,at.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Y,disable:et,bindFramebuffer:Rt,getBoundFramebuffer:St,drawBuffers:Ct,useProgram:le,setBlending:Mt,setMaterial:Ut,setFlipSided:wt,setCullFace:xe,setLineWidth:se,setPolygonOffset:we,setScissorTest:F,activeTexture:V,bindTexture:C,unbindTexture:st,compressedTexImage2D:it,compressedTexImage3D:Ft,texImage2D:W,texImage3D:_t,pixelStorei:bt,getParameter:pt,updateUBOMapping:dt,uniformBlockBinding:Ot,texStorage2D:N,texStorage3D:A,texSubImage2D:ot,texSubImage3D:ge,compressedTexSubImage2D:Gt,compressedTexSubImage3D:Qt,scissor:Lt,viewport:ut,reset:Yt}}function sw(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,x=new FinalizationRegistry(N=>p.delete(N)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,A){return g?new OffscreenCanvas(N,A):qo("canvas")}function v(N,A,W){let _t=1,pt=Qt(N);if((pt.width>W||pt.height>W)&&(_t=W/Math.max(pt.width,pt.height)),_t<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let bt=Math.floor(_t*pt.width),Lt=Math.floor(_t*pt.height);h===void 0&&(h=m(bt,Lt));let ut=A?m(bt,Lt):h;return ut.width=bt,ut.height=Lt,ut.getContext("2d").drawImage(N,0,0,bt,Lt),ye("WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+bt+"x"+Lt+")."),ut}else return"data"in N&&ye("WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),N;return N}function y(N){return N.type===pi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function M(N){n.generateMipmap(N)}function w(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(N,A,W,_t,pt,bt=!1){if(N!==null){if(n[N]!==void 0)return n[N];ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Lt;_t&&(Lt=t.get("EXT_texture_norm16"),Lt||ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ut=A;if(A===n.RED&&(W===n.FLOAT&&(ut=n.R32F),W===n.HALF_FLOAT&&(ut=n.R16F),W===n.UNSIGNED_BYTE&&(ut=n.R8),W===n.UNSIGNED_SHORT&&Lt&&(ut=Lt.R16_EXT),W===n.SHORT&&Lt&&(ut=Lt.R16_SNORM_EXT)),A===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(ut=n.R8UI),W===n.UNSIGNED_SHORT&&(ut=n.R16UI),W===n.UNSIGNED_INT&&(ut=n.R32UI),W===n.BYTE&&(ut=n.R8I),W===n.SHORT&&(ut=n.R16I),W===n.INT&&(ut=n.R32I)),A===n.RG&&(W===n.FLOAT&&(ut=n.RG32F),W===n.HALF_FLOAT&&(ut=n.RG16F),W===n.UNSIGNED_BYTE&&(ut=n.RG8),W===n.UNSIGNED_SHORT&&Lt&&(ut=Lt.RG16_EXT),W===n.SHORT&&Lt&&(ut=Lt.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(ut=n.RG8UI),W===n.UNSIGNED_SHORT&&(ut=n.RG16UI),W===n.UNSIGNED_INT&&(ut=n.RG32UI),W===n.BYTE&&(ut=n.RG8I),W===n.SHORT&&(ut=n.RG16I),W===n.INT&&(ut=n.RG32I)),A===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(ut=n.RGB8UI),W===n.UNSIGNED_SHORT&&(ut=n.RGB16UI),W===n.UNSIGNED_INT&&(ut=n.RGB32UI),W===n.BYTE&&(ut=n.RGB8I),W===n.SHORT&&(ut=n.RGB16I),W===n.INT&&(ut=n.RGB32I)),A===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(ut=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(ut=n.RGBA16UI),W===n.UNSIGNED_INT&&(ut=n.RGBA32UI),W===n.BYTE&&(ut=n.RGBA8I),W===n.SHORT&&(ut=n.RGBA16I),W===n.INT&&(ut=n.RGBA32I)),A===n.RGB&&(W===n.UNSIGNED_SHORT&&Lt&&(ut=Lt.RGB16_EXT),W===n.SHORT&&Lt&&(ut=Lt.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(ut=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(ut=n.R11F_G11F_B10F)),A===n.RGBA){let dt=bt?Xo:Oe.getTransfer(pt);W===n.FLOAT&&(ut=n.RGBA32F),W===n.HALF_FLOAT&&(ut=n.RGBA16F),W===n.UNSIGNED_BYTE&&(ut=dt===qe?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&Lt&&(ut=Lt.RGBA16_EXT),W===n.SHORT&&Lt&&(ut=Lt.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(ut=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(ut=n.RGB5_A1)}return(ut===n.R16F||ut===n.R32F||ut===n.RG16F||ut===n.RG32F||ut===n.RGBA16F||ut===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function _(N,A){let W;return N?A===null||A===di||A===Hr?W=n.DEPTH24_STENCIL8:A===pi?W=n.DEPTH32F_STENCIL8:A===$a&&(W=n.DEPTH24_STENCIL8,ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===di||A===Hr?W=n.DEPTH_COMPONENT24:A===pi?W=n.DEPTH_COMPONENT32F:A===$a&&(W=n.DEPTH_COMPONENT16),W}function S(N,A){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==fn&&N.minFilter!==Un?Math.log2(Math.max(A.width,A.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?A.mipmaps.length:1}function E(N){let A=new WeakRef(N);i.get(N).__ref=A,p.add(A),x.register(N,A,A)}function T(N){let A=i.get(N).__ref;A!==void 0&&(p.delete(A),x.unregister(A))}function I(N){L(N.target)}function D(N){B(N.target)}function L(N){N.removeEventListener("dispose",I),T(N),Z(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&f.delete(N)}function B(N){N.removeEventListener("dispose",D),T(N),nt(N)}function z(){for(let N of p){let A=N.deref();A!==void 0&&(A.isRenderTarget===!0?B(A):L(A))}p.clear(),f.clear()}function Z(N){let A=i.get(N);if(A.__webglInit===void 0)return;let W=N.source,_t=d.get(W);if(_t){let pt=_t[A.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&$(N),Object.keys(_t).length===0&&d.delete(W)}i.remove(N)}function $(N){let A=i.get(N);n.deleteTexture(A.__webglTexture);let W=N.source,_t=d.get(W);delete _t[A.__cacheKey],a.memory.textures--}function nt(N){let A=i.get(N);A.__depthDisposeCallback&&A.__depthDisposeCallback();let W=N.depthTexture;if(W&&W.renderTarget===N&&L(W),N.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(A.__webglFramebuffer[pt]))for(let bt=0;bt<A.__webglFramebuffer[pt].length;bt++)n.deleteFramebuffer(A.__webglFramebuffer[pt][bt]);else n.deleteFramebuffer(A.__webglFramebuffer[pt]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[pt])}else{if(Array.isArray(A.__webglFramebuffer))for(let pt=0;pt<A.__webglFramebuffer.length;pt++)n.deleteFramebuffer(A.__webglFramebuffer[pt]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let pt=0;pt<A.__webglColorRenderbuffer.length;pt++)A.__webglColorRenderbuffer[pt]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[pt]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let _t=N.textures;for(let pt=0,bt=_t.length;pt<bt;pt++){let Lt=i.get(_t[pt]);Lt.__webglTexture&&(n.deleteTexture(Lt.__webglTexture),a.memory.textures--),i.remove(_t[pt])}i.remove(N)}let j=0;function lt(){j=0}function yt(){return j}function Ht(N){j=N}function Jt(){let N=j;return N>=s.maxTextures&&ye("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,N}function at(N){let A=[];return A.push(N.wrapS),A.push(N.wrapT),A.push(N.wrapR||0),A.push(N.magFilter),A.push(N.minFilter),A.push(N.anisotropy),A.push(N.internalFormat),A.push(N.format),A.push(N.type),A.push(N.generateMipmaps),A.push(N.mipmapsAutoUpdate),A.push(N.premultiplyAlpha),A.push(N.flipY),A.push(N.unpackAlignment),A.push(N.colorSpace),A.join()}function X(N,A){let W=i.get(N);if(N.isVideoTexture&&ge(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&W.__version!==N.version){let _t=N.image;if(_t===null)ye("WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)ye("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(W,N,A);return}}else N.isExternalTexture&&(W.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+A)}function J(N,A){let W=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){Mt(W,N,A);return}else N.isExternalTexture&&(W.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+A)}function q(N,A){let W=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){Mt(W,N,A);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+A)}function Y(N,A){let W=i.get(N);if(N.version>0&&W.__version!==N.version){Ut(W,N,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+A)}let et={[As]:n.REPEAT,[Ji]:n.CLAMP_TO_EDGE,[dh]:n.MIRRORED_REPEAT},Rt={[fn]:n.NEAREST,[Yh]:n.NEAREST_MIPMAP_NEAREST,[qd]:n.NEAREST_MIPMAP_LINEAR,[Un]:n.LINEAR,[ug]:n.LINEAR_MIPMAP_NEAREST,[Ps]:n.LINEAR_MIPMAP_LINEAR},St={[mg]:n.NEVER,[ep]:n.ALWAYS,[gg]:n.LESS,[Qd]:n.LEQUAL,[xg]:n.EQUAL,[tp]:n.GEQUAL,[vg]:n.GREATER,[_g]:n.NOTEQUAL};function Ct(N,A){let W=A.magFilter,_t=A.minFilter;if(A.type===pi&&A.format!==Qi&&A.format!==as&&t.has("OES_texture_float_linear")===!1&&((W!==fn||_t!==fn&&_t!==Yh)&&Ri("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=fn,_t=_t!==fn&&_t!==Un&&A.mipmaps.length>0?Yh:fn),n.texParameteri(N,n.TEXTURE_WRAP_S,et[A.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,et[A.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,et[A.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,Rt[W]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,Rt[_t]),A.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,St[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===fn||A.minFilter!==qd&&A.minFilter!==Ps||A.type===pi&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let pt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,pt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function le(N,A){let W=!1;N.__webglInit===void 0&&(N.__webglInit=!0,A.addEventListener("dispose",I),E(A));let _t=A.source,pt=d.get(_t);pt===void 0&&(pt={},d.set(_t,pt));let bt=at(A);if(bt!==N.__cacheKey){pt[bt]===void 0&&(pt[bt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),pt[bt].usedTimes++;let Lt=pt[N.__cacheKey];Lt!==void 0&&(pt[N.__cacheKey].usedTimes--,Lt.usedTimes===0&&$(A)),N.__cacheKey=bt,N.__webglTexture=pt[bt].texture}return W}function ct(N,A,W){return Math.floor(Math.floor(N/W)/A)}function mt(N,A,W,_t){let bt=N.updateRanges;if(bt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,W,_t,A.data);else{bt.sort((Yt,k)=>Yt.start-k.start);let Lt=0;for(let Yt=1;Yt<bt.length;Yt++){let k=bt[Lt],gt=bt[Yt],Et=k.start+k.count,Dt=ct(gt.start,A.width,4),zt=ct(k.start,A.width,4);gt.start<=Et+1&&Dt===zt&&ct(gt.start+gt.count-1,A.width,4)===Dt?k.count=Math.max(k.count,gt.start+gt.count-k.start):(++Lt,bt[Lt]=gt)}bt.length=Lt+1;let ut=e.getParameter(n.UNPACK_ROW_LENGTH),dt=e.getParameter(n.UNPACK_SKIP_PIXELS),Ot=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let Yt=0,k=bt.length;Yt<k;Yt++){let gt=bt[Yt],Et=Math.floor(gt.start/4),Dt=Math.ceil(gt.count/4),zt=Et%A.width,Vt=Math.floor(Et/A.width),ve=Dt,At=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,zt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Vt),e.texSubImage2D(n.TEXTURE_2D,0,zt,Vt,ve,At,W,_t,A.data)}N.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ut),e.pixelStorei(n.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ot)}}function Mt(N,A,W){let _t=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(_t=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(_t=n.TEXTURE_3D);let pt=le(N,A),bt=A.source;e.bindTexture(_t,N.__webglTexture,n.TEXTURE0+W);let Lt=i.get(bt);if(bt.version!==Lt.__version||pt===!0){if(e.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let At=Oe.getPrimaries(Oe.workingColorSpace),he=A.colorSpace===ki?null:Oe.getPrimaries(A.colorSpace),ee=A.colorSpace===ki||At===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let dt=v(A.image,!1,s.maxTextureSize);dt=Gt(A,dt);let Ot=r.convert(A.format,A.colorSpace),Yt=r.convert(A.type),k=b(A.internalFormat,Ot,Yt,A.normalized,A.colorSpace,A.isVideoTexture);Ct(_t,A);let gt,Et=A.mipmaps,Dt=A.isVideoTexture!==!0,zt=Lt.__version===void 0||pt===!0,Vt=bt.dataReady,ve=S(A,dt);if(A.isDepthTexture)k=_(A.format===as,A.type),zt&&(Dt?e.texStorage2D(n.TEXTURE_2D,1,k,dt.width,dt.height):e.texImage2D(n.TEXTURE_2D,0,k,dt.width,dt.height,0,Ot,Yt,null));else if(A.isDataTexture)if(Et.length>0){Dt&&zt&&e.texStorage2D(n.TEXTURE_2D,ve,k,Et[0].width,Et[0].height);for(let At=0,he=Et.length;At<he;At++)gt=Et[At],Dt?Vt&&e.texSubImage2D(n.TEXTURE_2D,At,0,0,gt.width,gt.height,Ot,Yt,gt.data):e.texImage2D(n.TEXTURE_2D,At,k,gt.width,gt.height,0,Ot,Yt,gt.data);A.generateMipmaps=!1}else Dt?(zt&&e.texStorage2D(n.TEXTURE_2D,ve,k,dt.width,dt.height),Vt&&mt(A,dt,Ot,Yt)):e.texImage2D(n.TEXTURE_2D,0,k,dt.width,dt.height,0,Ot,Yt,dt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Dt&&zt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ve,k,Et[0].width,Et[0].height,dt.depth);for(let At=0,he=Et.length;At<he;At++)if(gt=Et[At],A.format!==mi)if(Ot!==null)if(Dt){if(Vt)if(A.layerUpdates.size>0){let ee=lp(gt.width,gt.height,A.format,A.type);for(let Wt of A.layerUpdates){let Te=gt.data.subarray(Wt*ee/gt.data.BYTES_PER_ELEMENT,(Wt+1)*ee/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,At,0,0,Wt,gt.width,gt.height,1,Ot,Te)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,At,0,0,0,gt.width,gt.height,dt.depth,Ot,gt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,At,k,gt.width,gt.height,dt.depth,0,gt.data,0,0);else ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?Vt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,At,0,0,0,gt.width,gt.height,dt.depth,Ot,Yt,gt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,At,k,gt.width,gt.height,dt.depth,0,Ot,Yt,gt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Dt&&zt&&e.texStorage2D(n.TEXTURE_2D,ve,k,Et[0].width,Et[0].height);for(let At=0,he=Et.length;At<he;At++)gt=Et[At],A.format!==mi?Ot!==null?Dt?Vt&&e.compressedTexSubImage2D(n.TEXTURE_2D,At,0,0,gt.width,gt.height,Ot,gt.data):e.compressedTexImage2D(n.TEXTURE_2D,At,k,gt.width,gt.height,0,gt.data):ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?Vt&&e.texSubImage2D(n.TEXTURE_2D,At,0,0,gt.width,gt.height,Ot,Yt,gt.data):e.texImage2D(n.TEXTURE_2D,At,k,gt.width,gt.height,0,Ot,Yt,gt.data)}else if(A.isDataArrayTexture)if(Dt){if(zt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ve,k,dt.width,dt.height,dt.depth),Vt)if(A.layerUpdates.size>0){let At=lp(dt.width,dt.height,A.format,A.type);for(let he of A.layerUpdates){let ee=dt.data.subarray(he*At/dt.data.BYTES_PER_ELEMENT,(he+1)*At/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,he,dt.width,dt.height,1,Ot,Yt,ee)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Ot,Yt,dt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,k,dt.width,dt.height,dt.depth,0,Ot,Yt,dt.data);else if(A.isData3DTexture)Dt?(zt&&e.texStorage3D(n.TEXTURE_3D,ve,k,dt.width,dt.height,dt.depth),Vt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Ot,Yt,dt.data)):e.texImage3D(n.TEXTURE_3D,0,k,dt.width,dt.height,dt.depth,0,Ot,Yt,dt.data);else if(A.isFramebufferTexture){if(zt)if(Dt)e.texStorage2D(n.TEXTURE_2D,ve,k,dt.width,dt.height);else{let At=dt.width,he=dt.height;for(let ee=0;ee<ve;ee++)e.texImage2D(n.TEXTURE_2D,ee,k,At,he,0,Ot,Yt,null),At>>=1,he>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let At=n.canvas;if(At.getAttribute("content")!=="drawable"&&At.setAttribute("content","drawable"),dt.hasAttribute("drawable")||dt.setAttribute("drawable",""),dt.parentNode!==At){At.appendChild(dt),f.add(A),At.onpaint=Te=>{let an=Te.changedElements;for(let Qe of f)an.includes(Qe.image)&&(Qe.needsUpdate=!0)},At.requestPaint();return}let he;try{he=At.getElementImageDefaultSize(dt)}catch(Te){if(Te.name!=="InvalidStateError")throw Te;At.requestPaint();return}let ee=Math.ceil(he.width),Wt=Math.ceil(he.height);if(ee===0||Wt===0)return;(zt||N.__width!==ee||N.__height!==Wt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ee,Wt,0,n.RGBA,n.UNSIGNED_BYTE,null),N.__width=ee,N.__height=Wt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,dt,{width:ee,height:Wt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Et.length>0){if(Dt&&zt){let At=Qt(Et[0]);e.texStorage2D(n.TEXTURE_2D,ve,k,At.width,At.height)}for(let At=0,he=Et.length;At<he;At++)gt=Et[At],Dt?Vt&&e.texSubImage2D(n.TEXTURE_2D,At,0,0,Ot,Yt,gt):e.texImage2D(n.TEXTURE_2D,At,k,Ot,Yt,gt);A.generateMipmaps=!1}else if(Dt){if(zt){let At=Qt(dt);e.texStorage2D(n.TEXTURE_2D,ve,k,At.width,At.height)}Vt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ot,Yt,dt)}else e.texImage2D(n.TEXTURE_2D,0,k,Ot,Yt,dt);y(A)&&A.mipmapsAutoUpdate===!0&&M(_t),Lt.__version=bt.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function Ut(N,A,W){if(A.image.length!==6)return;let _t=le(N,A),pt=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+W);let bt=i.get(pt);if(pt.version!==bt.__version||_t===!0){e.activeTexture(n.TEXTURE0+W);let Lt=Oe.getPrimaries(Oe.workingColorSpace),ut=A.colorSpace===ki?null:Oe.getPrimaries(A.colorSpace),dt=A.colorSpace===ki||Lt===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Ot=A.isCompressedTexture||A.image[0].isCompressedTexture,Yt=A.image[0]&&A.image[0].isDataTexture,k=[];for(let Wt=0;Wt<6;Wt++)!Ot&&!Yt?k[Wt]=v(A.image[Wt],!0,s.maxCubemapSize):k[Wt]=Yt?A.image[Wt].image:A.image[Wt],k[Wt]=Gt(A,k[Wt]);let gt=k[0],Et=r.convert(A.format,A.colorSpace),Dt=r.convert(A.type),zt=b(A.internalFormat,Et,Dt,A.normalized,A.colorSpace),Vt=A.isVideoTexture!==!0,ve=bt.__version===void 0||_t===!0,At=pt.dataReady,he=S(A,gt);Ct(n.TEXTURE_CUBE_MAP,A);let ee;if(A.isDepthTexture){if(zt=_(A.format===as,A.type),ve)if(Vt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,zt,gt.width,gt.height);else for(let Wt=0;Wt<6;Wt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,zt,gt.width,gt.height,0,Et,Dt,null)}else if(Ot){Vt&&ve&&e.texStorage2D(n.TEXTURE_CUBE_MAP,he,zt,gt.width,gt.height);for(let Wt=0;Wt<6;Wt++){ee=k[Wt].mipmaps;for(let Te=0;Te<ee.length;Te++){let an=ee[Te];A.format!==mi?Et!==null?Vt?At&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Te,0,0,an.width,an.height,Et,an.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Te,zt,an.width,an.height,0,an.data):ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Te,0,0,an.width,an.height,Et,Dt,an.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Te,zt,an.width,an.height,0,Et,Dt,an.data)}}}else{if(ee=A.mipmaps,Vt&&ve){ee.length>0&&he++;let Wt=Qt(k[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,he,zt,Wt.width,Wt.height)}for(let Wt=0;Wt<6;Wt++)if(Yt){Vt?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,0,0,k[Wt].width,k[Wt].height,Et,Dt,k[Wt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,zt,k[Wt].width,k[Wt].height,0,Et,Dt,k[Wt].data);for(let Te=0;Te<ee.length;Te++){let Qe=ee[Te].image[Wt].image;Vt?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Te+1,0,0,Qe.width,Qe.height,Et,Dt,Qe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Te+1,zt,Qe.width,Qe.height,0,Et,Dt,Qe.data)}}else{Vt?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,0,0,Et,Dt,k[Wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,zt,Et,Dt,k[Wt]);for(let Te=0;Te<ee.length;Te++){let an=ee[Te];Vt?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Te+1,0,0,Et,Dt,an.image[Wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Te+1,zt,Et,Dt,an.image[Wt])}}}y(A)&&A.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),bt.__version=pt.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function wt(N,A,W,_t,pt,bt){let Lt=r.convert(W.format,W.colorSpace),ut=r.convert(W.type),dt=b(W.internalFormat,Lt,ut,W.normalized,W.colorSpace),Ot=i.get(A),Yt=i.get(W);if(Yt.__renderTarget=A,!Ot.__hasExternalTextures){let k=Math.max(1,A.width>>bt),gt=Math.max(1,A.height>>bt);pt===n.TEXTURE_3D||pt===n.TEXTURE_2D_ARRAY?e.texImage3D(pt,bt,dt,k,gt,A.depth,0,Lt,ut,null):e.texImage2D(pt,bt,dt,k,gt,0,Lt,ut,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),ot(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,pt,Yt.__webglTexture,0,Ft(A)):(pt===n.TEXTURE_2D||pt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,_t,pt,Yt.__webglTexture,bt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function xe(N,A,W){if(n.bindRenderbuffer(n.RENDERBUFFER,N),A.depthBuffer){let _t=A.depthTexture,pt=_t&&_t.isDepthTexture?_t.type:null,bt=_(A.stencilBuffer,pt),Lt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ot(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ft(A),bt,A.width,A.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft(A),bt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,bt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,N)}else{let _t=A.textures;for(let pt=0;pt<_t.length;pt++){let bt=_t[pt],Lt=r.convert(bt.format,bt.colorSpace),ut=r.convert(bt.type),dt=b(bt.internalFormat,Lt,ut,bt.normalized,bt.colorSpace);ot(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ft(A),dt,A.width,A.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft(A),dt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,dt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function se(N,A,W){let _t=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pt=i.get(A.depthTexture);pt.__renderTarget=A;let bt=_t?A.depthTexture.image[0]:A.depthTexture.image;(!pt.__webglTexture||bt.width!==A.width||bt.height!==A.height)&&(bt.width=A.width,bt.height=A.height,A.depthTexture.needsUpdate=!0),_t?Y(A.depthTexture,0):X(A.depthTexture,0);let Lt=pt.__webglTexture,ut=Ft(A),dt=_t?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,Ot=A.depthTexture.format===as?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Qi)ot(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ot,dt,Lt,0,ut):n.framebufferTexture2D(n.FRAMEBUFFER,Ot,dt,Lt,0);else if(A.depthTexture.format===as)ot(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ot,dt,Lt,0,ut):n.framebufferTexture2D(n.FRAMEBUFFER,Ot,dt,Lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function we(N){let A=i.get(N),W=N.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==N.depthTexture){let _t=N.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),_t){let pt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,_t.removeEventListener("dispose",pt)};_t.addEventListener("dispose",pt),A.__depthDisposeCallback=pt}A.__boundDepthTexture=_t}if(N.depthTexture&&!A.__autoAllocateDepthBuffer)if(W)for(let _t=0;_t<6;_t++)se(A.__webglFramebuffer[_t],N,_t);else N.texture.mipmaps.length>0?se(A.__webglFramebuffer[0],N,0):se(A.__webglFramebuffer,N,0);else if(W){A.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[_t]),A.__webglDepthbuffer[_t]===void 0)A.__webglDepthbuffer[_t]=n.createRenderbuffer(),xe(A.__webglDepthbuffer[_t],N,!1);else{let pt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=A.__webglDepthbuffer[_t];n.bindRenderbuffer(n.RENDERBUFFER,bt),n.framebufferRenderbuffer(n.FRAMEBUFFER,pt,n.RENDERBUFFER,bt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),xe(A.__webglDepthbuffer,N,!1);else{let pt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,bt),n.framebufferRenderbuffer(n.FRAMEBUFFER,pt,n.RENDERBUFFER,bt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function F(N,A,W){let _t=i.get(N);A!==void 0&&wt(_t.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&we(N)}function V(N){let A=N.texture,W=i.get(N),_t=i.get(A);N.addEventListener("dispose",D),E(N);let pt=N.textures,bt=N.isWebGLCubeRenderTarget===!0,Lt=pt.length>1;if(Lt||(_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture()),_t.__version=A.version,a.memory.textures++),bt){W.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(A.mipmaps.length>0){W.__webglFramebuffer[ut]=[];for(let dt=0;dt<A.mipmaps.length;dt++)W.__webglFramebuffer[ut][dt]=n.createFramebuffer()}else W.__webglFramebuffer[ut]=n.createFramebuffer()}else{if(A.mipmaps.length>0){W.__webglFramebuffer=[];for(let ut=0;ut<A.mipmaps.length;ut++)W.__webglFramebuffer[ut]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Lt)for(let ut=0,dt=pt.length;ut<dt;ut++){let Ot=i.get(pt[ut]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=n.createTexture(),a.memory.textures++)}if(N.samples>0&&ot(N)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ut=0;ut<pt.length;ut++){let dt=pt[ut];W.__webglColorRenderbuffer[ut]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[ut]);let Ot=r.convert(dt.format,dt.colorSpace),Yt=r.convert(dt.type),k=b(dt.internalFormat,Ot,Yt,dt.normalized,dt.colorSpace,N.isXRRenderTarget===!0),gt=Ft(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,k,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,W.__webglColorRenderbuffer[ut])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),xe(W.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(bt){e.bindTexture(n.TEXTURE_CUBE_MAP,_t.__webglTexture),Ct(n.TEXTURE_CUBE_MAP,A);for(let ut=0;ut<6;ut++)if(A.mipmaps.length>0)for(let dt=0;dt<A.mipmaps.length;dt++)wt(W.__webglFramebuffer[ut][dt],N,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,dt);else wt(W.__webglFramebuffer[ut],N,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);y(A)?M(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(Lt){for(let ut=0,dt=pt.length;ut<dt;ut++){let Ot=pt[ut],Yt=i.get(Ot),k=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(k=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(k,Yt.__webglTexture),Ct(k,Ot),wt(W.__webglFramebuffer,N,Ot,n.COLOR_ATTACHMENT0+ut,k,0),y(Ot)&&M(k)}e.unbindTexture()}else{let ut=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ut=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ut,_t.__webglTexture),Ct(ut,A),A.mipmaps.length>0)for(let dt=0;dt<A.mipmaps.length;dt++)wt(W.__webglFramebuffer[dt],N,A,n.COLOR_ATTACHMENT0,ut,dt);else wt(W.__webglFramebuffer,N,A,n.COLOR_ATTACHMENT0,ut,0);y(A)?M(ut):A.mipmaps.length>0&&n.texParameteri(ut,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&we(N)}function C(N){let A=N.textures;for(let W=0,_t=A.length;W<_t;W++){let pt=A[W];if(y(pt)&&pt.mipmapsAutoUpdate===!0){let bt=w(N),Lt=i.get(pt).__webglTexture;e.bindTexture(bt,Lt),M(bt),e.unbindTexture()}}}let st=[];function it(N){if(N.samples>0){if(ot(N)===!1){let A=N.textures,W=N.width,_t=N.height,pt=n.COLOR_BUFFER_BIT,bt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=i.get(N),ut=A.length>1;if(ut)for(let Ot=0;Ot<A.length;Ot++)e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Ot=0;Ot<A.length;Ot++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(pt|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(pt|=n.STENCIL_BUFFER_BIT)),ut){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Ot]);let Yt=i.get(A[Ot]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Yt,0)}n.blitFramebuffer(0,0,W,_t,0,0,W,_t,pt,n.NEAREST),l===!0&&(st.length=0,st.push(n.COLOR_ATTACHMENT0+Ot),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&st.push(bt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ut)for(let Ot=0;Ot<A.length;Ot++){e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Ot]);let Yt=i.get(A[Ot]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,Yt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let A=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Ft(N){return Math.min(s.maxSamples,N.samples)}function ot(N){let A=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ge(N){let A=a.render.frame;u.get(N)!==A&&(u.set(N,A),N.update())}function Gt(N,A){let W=N.colorSpace,_t=N.format,pt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||W!==Wo&&W!==ki&&(Oe.getTransfer(W)===qe?(_t!==mi||pt!==ni)&&ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_e("WebGLTextures: Unsupported texture color space:",W)),A}function Qt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Jt,this.resetTextureUnits=lt,this.getTextureUnits=yt,this.setTextureUnits=Ht,this.setTexture2D=X,this.setTexture2DArray=J,this.setTexture3D=q,this.setTextureCube=Y,this.rebindTextures=F,this.setupRenderTarget=V,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=ot,this.dispose=z}function rw(n,t){function e(i,s=ki){let r,a=Oe.getTransfer(s);if(i===ni)return n.UNSIGNED_BYTE;if(i===Zh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Jh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Jd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yd)return n.BYTE;if(i===$d)return n.SHORT;if(i===$a)return n.UNSIGNED_SHORT;if(i===$h)return n.INT;if(i===di)return n.UNSIGNED_INT;if(i===pi)return n.FLOAT;if(i===Kn)return n.HALF_FLOAT;if(i===Kd)return n.ALPHA;if(i===jd)return n.RGB;if(i===mi)return n.RGBA;if(i===Qi)return n.DEPTH_COMPONENT;if(i===as)return n.DEPTH_STENCIL;if(i===Kh)return n.RED;if(i===jh)return n.RED_INTEGER;if(i===ir)return n.RG;if(i===Qh)return n.RG_INTEGER;if(i===tu)return n.RGBA_INTEGER;if(i===Il||i===Pl||i===Ll||i===Dl)if(a===qe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Il)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Il)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ll)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Dl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===eu||i===nu||i===iu||i===su)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===eu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===iu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===su)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ru||i===au||i===ou||i===lu||i===cu||i===Nl||i===hu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ru||i===au)return a===qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ou)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===lu)return r.COMPRESSED_R11_EAC;if(i===cu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Nl)return r.COMPRESSED_RG11_EAC;if(i===hu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===uu||i===fu||i===du||i===pu||i===mu||i===gu||i===xu||i===vu||i===_u||i===yu||i===Mu||i===bu||i===Su||i===wu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===uu)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fu)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===du)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===pu)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mu)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gu)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xu)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vu)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_u)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yu)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mu)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bu)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Su)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wu)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Eu||i===Tu||i===Au)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Eu)return a===qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Tu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Au)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ru||i===Cu||i===Ul||i===Iu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ru)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Cu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Iu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var aw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ow=`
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

}`,Sp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new il(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new An({vertexShader:aw,fragmentShader:ow,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ke(new Ln(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wp=class extends ts{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new Sp,m={},v=e.getContextAttributes(),y=null,M=null,w=[],b=[],_=new vt,S=null,E=null,T=new Nn;T.viewport=new Ye;let I=new Nn;I.viewport=new Ye;let D=[T,I],L=new Wh,B=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let X=w[at];return X===void 0&&(X=new Fa,w[at]=X),X.getTargetRaySpace()},this.getControllerGrip=function(at){let X=w[at];return X===void 0&&(X=new Fa,w[at]=X),X.getGripSpace()},this.getHand=function(at){let X=w[at];return X===void 0&&(X=new Fa,w[at]=X),X.getHandSpace()};function Z(at){let X=b.indexOf(at.inputSource);if(X===-1)return;let J=w[X];J!==void 0&&(J.update(at.inputSource,at.frame,c||a),J.dispatchEvent({type:at.type,data:at.inputSource}))}function $(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",nt);for(let at=0;at<w.length;at++){let X=b[at];X!==null&&(b[at]=null,w[at].disconnect(X))}B=null,z=null,g.reset();for(let at in m)delete m[at];if(t.setRenderTarget(y),d=null,h=null,f=null,s=null,M=null,Jt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),E!==null){let at=E.camera;at.fov=E.fov,at.zoom=E.zoom,at.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){r=at,i.isPresenting===!0&&ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){o=at,i.isPresenting===!0&&ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(at){c=at},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(at){if(s=at,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",$),s.addEventListener("inputsourceschange",nt),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,q=null,Y=null;v.depth&&(Y=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=v.stencil?as:Qi,q=v.stencil?Hr:di);let et={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(et),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new En(h.textureWidth,h.textureHeight,{format:mi,type:ni,depthTexture:new Bi(h.textureWidth,h.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let J={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new En(d.framebufferWidth,d.framebufferHeight,{format:mi,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Jt.setContext(s),Jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function nt(at){for(let X=0;X<at.removed.length;X++){let J=at.removed[X],q=b.indexOf(J);q>=0&&(b[q]=null,w[q].disconnect(J))}for(let X=0;X<at.added.length;X++){let J=at.added[X],q=b.indexOf(J);if(q===-1){for(let et=0;et<w.length;et++)if(et>=b.length){b.push(J),q=et;break}else if(b[et]===null){b[et]=J,q=et;break}if(q===-1)break}let Y=w[q];Y&&Y.connect(J)}}function j(at,X){X===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(X.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(s===null)return;let X=at.near,J=at.far;g.texture!==null&&(g.depthNear>0&&(X=g.depthNear),g.depthFar>0&&(J=g.depthFar)),L.near=I.near=T.near=X,L.far=I.far=T.far=J,(B!==L.near||z!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,z=L.far),L.layers.mask=at.layers.mask|6,T.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let q=at.parent,Y=L.cameras;j(L,q);for(let et=0;et<Y.length;et++)j(Y[et],q);L.projectionMatrix.copy(T.projectionMatrix),L.projectionMatrixInverse.copy(T.projectionMatrixInverse),E===null&&at.isPerspectiveCamera&&(E={camera:at,fov:at.fov,zoom:at.zoom}),lt(at,L,q)};function lt(at,X,J){J===null?at.matrix.copy(X.matrixWorld):(at.matrix.copy(J.matrixWorld),at.matrix.invert(),at.matrix.multiply(X.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(X.projectionMatrix),at.projectionMatrixInverse.copy(X.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=mh*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(at){l=at,h!==null&&(h.fixedFoveation=at),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=at)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(at){return m[at]};let yt=null;function Ht(at,X){if(u=X.getViewerPose(c||a),p=X,u!==null){let J=u.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let q=!1;J.length!==L.cameras.length&&(L.cameras.length=0,q=!0);for(let St=0;St<J.length;St++){let Ct=J[St],le=null;if(d!==null)le=d.getViewport(Ct);else{let mt=f.getViewSubImage(h,Ct);le=mt.viewport,St===0&&(t.setRenderTargetTextures(M,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(M))}let ct=D[St];ct===void 0&&(ct=new Nn,ct.layers.enable(St),ct.viewport=new Ye,D[St]=ct),ct.matrix.fromArray(Ct.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(Ct.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(le.x,le.y,le.width,le.height),St===0&&(L.matrix.copy(ct.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),q===!0&&L.cameras.push(ct)}let Y=s.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let St=f.getDepthInformation(J[0]);St&&St.isValid&&St.texture&&g.init(St,s.renderState)}if(Y&&Y.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let St=0;St<J.length;St++){let Ct=J[St].camera;if(Ct){let le=m[Ct];le||(le=new il,m[Ct]=le);let ct=f.getCameraImage(Ct);le.sourceTexture=ct}}}}for(let J=0;J<w.length;J++){let q=b[J],Y=w[J];q!==null&&Y!==void 0&&Y.update(q,X,c||a)}yt&&yt(at,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),p=null}let Jt=new nx;Jt.setAnimationLoop(Ht),this.setAnimationLoop=function(at){yt=at},this.dispose=function(){}}},lw=new fe,fx=new be;fx.set(-1,0,0,0,1,0,0,0,1);function cw(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,rp(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,y,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&d(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===On&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===On&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),y=v.envMap,M=v.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(lw.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(fx),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===On&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function hw(n,t,e,i){let s={},r={};function a(v,y){let M=y.program;i.uniformBlockBinding(v,M,s[v.id])}function o(v,y){let M=s[v.id];M===void 0&&(p(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",g));let w=y.program;i.updateUBOMapping(v,w);let b=t.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let y=n.createBuffer(),M=v.__size,w=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(v){let y=s[v.id],M=v.uniforms,w=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let b=0,_=M.length;b<_;b++){let S=M[b];if(Array.isArray(S))for(let E=0,T=S.length;E<T;E++)u(S[E],b,E,w);else u(S,b,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,y,M,w){if(h(v,y,M,w)===!0){let b=v.__offset,_=v.value;if(Array.isArray(_)){let S=0;for(let E=0;E<_.length;E++){let T=_[E],I=x(T,!0);f(T,v.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,v.__data)}}function f(v,y,M){typeof v=="number"||typeof v=="boolean"?y[M]=v:v.isMatrix3?(y[M]=v.elements[0],y[M+1]=v.elements[1],y[M+2]=v.elements[2],y[M+3]=0,y[M+4]=v.elements[3],y[M+5]=v.elements[4],y[M+6]=v.elements[5],y[M+7]=0,y[M+8]=v.elements[6],y[M+9]=v.elements[7],y[M+10]=v.elements[8],y[M+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-M),M):v.toArray(y,M)}function h(v,y,M,w){let b=v.value,_=y+"_"+M;if(Array.isArray(b)){w[_]===void 0&&(w[_]=[]);let S=w[_],E=!1;for(let T=0;T<b.length;T++)d(b[T],S,T)===!0&&(E=!0);return E}return d(b,w,_)}function d(v,y,M){if(y[M]===void 0)return typeof v=="number"||typeof v=="boolean"?y[M]=v:ArrayBuffer.isView(v)?y[M]=v.slice():y[M]=v.clone(),!0;{let w=y[M];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return y[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){let y=v.uniforms,M=0,w=16;for(let _=0,S=y.length;_<S;_++){let E=Array.isArray(y[_])?y[_]:[y[_]];for(let T=0,I=E.length;T<I;T++){let D=E[T],L=Array.isArray(D.value)?D.value:[D.value],B=Array.isArray(y[_])||Array.isArray(D.value),z=M;for(let $=0,nt=L.length;$<nt;$++){let j=L[$],lt=x(j,B),yt=M%w,Ht=yt%lt.boundary,Jt=yt+Ht;M+=Ht,Jt!==0&&w-Jt<lt.storage&&(M+=w-Jt),$===0&&(z=M),M+=lt.storage}let Z=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new Z((M-z)/Float32Array.BYTES_PER_ELEMENT),D.__offset=z}}let b=M%w;return b>0&&(M+=w-b),v.__size=M,v.__cache={},this}function x(v,y){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):ye("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(v){let y=v.target;y.removeEventListener("dispose",g),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var uw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ls=null;function fw(){return ls===null&&(ls=new Pr(uw,16,16,ir,Kn),ls.name="DFG_LUT",ls.minFilter=Un,ls.magFilter=Un,ls.wrapS=Ji,ls.wrapT=Ji,ls.generateMipmaps=!1,ls.needsUpdate=!0),ls}var Ou=class{constructor(t={}){let{canvas:e=yg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=ni}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=d,g=new Set([tu,Qh,jh]),m=new Set([ni,di,$a,Hr,Zh,Jh]),v=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,_=[],S=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,I=!1,D=null,L=null,B=null,z=null;this._outputColorSpace=ln;let Z=0,$=0,nt=null,j=-1,lt=null,yt=new Ye,Ht=new Ye,Jt=null,at=new Xt(0),X=0,J=e.width,q=e.height,Y=1,et=null,Rt=null,St=new Ye(0,0,J,q),Ct=new Ye(0,0,J,q),le=!1,ct=new Zs,mt=new yh,Mt=!1,Ut=!1,wt=new fe,xe=new O,se=new Ye,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},F=!1;function V(){return nt===null?Y:1}let C=i;function st(P,G){return e.getContext(P,G)}let it,Ft,ot,ge,Gt,Qt,N,A,W,_t,pt,bt,Lt,ut,dt,Ot,Yt,k,gt,Et,Dt,zt,Vt;try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",he,!1),e.addEventListener("webglcontextrestored",ee,!1),e.addEventListener("webglcontextcreationerror",Wt,!1),C===null){let G="webgl2";if(C=st(G,P),C===null)throw st(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ve()}catch(P){throw e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),_e("WebGLRenderer: "+P.message),P}function ve(){it=new Sb(C),it.init(),Dt=new rw(C,it),Ft=new fb(C,it,t,Dt),ot=new iw(C,it),Ft.reversedDepthBuffer&&h&&ot.buffers.depth.setReversed(!0),L=C.createFramebuffer(),B=C.createFramebuffer(),z=C.createFramebuffer(),ge=new Tb(C),Gt=new VS,Qt=new sw(C,it,ot,Gt,Ft,Dt,ge),N=new bb(T),A=new E_(C),zt=new hb(C,A),W=new wb(C,A,ge,zt),_t=new Rb(C,W,A,zt,ge),k=new Ab(C,Ft,Qt),dt=new db(Gt),pt=new GS(T,N,it,Ft,zt,dt),bt=new cw(T,Gt),Lt=new XS,ut=new KS(it),Yt=new cb(T,N,ot,_t,p,l),Ot=new nw(T,_t,Ft),Vt=new hw(C,ge,Ft,ot),gt=new ub(C,it,ge),Et=new Eb(C,it,ge),ge.programs=pt.programs,T.capabilities=Ft,T.extensions=it,T.properties=Gt,T.renderLists=Lt,T.shadowMap=Ot,T.state=ot,T.info=ge}x!==ni&&(E=new Ib(x,e.width,e.height,o,s,r));let At=new wp(T,C);this.xr=At,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let P=it.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=it.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(P){P===void 0||P===Y||(Y=P,this.setSize(J,q,!1))},this.getSize=function(P){return P.set(J,q)},this.setSize=function(P,G,rt=!0){if(At.isPresenting){ye("WebGLRenderer: Can't change size while VR device is presenting.");return}J=P,q=G,e.width=Math.floor(P*Y),e.height=Math.floor(G*Y),rt===!0&&(e.style.width=P+"px",e.style.height=G+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,P,G)},this.getDrawingBufferSize=function(P){return P.set(J*Y,q*Y).floor()},this.setDrawingBufferSize=function(P,G,rt){J=P,q=G,Y=rt,e.width=Math.floor(P*rt),e.height=Math.floor(G*rt),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,P,G)},this.setEffects=function(P){if(x===ni){_e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let G=0;G<P.length;G++)if(P[G].isOutputPass===!0){ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(yt)},this.getViewport=function(P){return P.copy(St)},this.setViewport=function(P,G,rt,Q){P.isVector4?St.set(P.x,P.y,P.z,P.w):St.set(P,G,rt,Q),ot.viewport(yt.copy(St).multiplyScalar(V()).round())},this.getScissor=function(P){return P.copy(Ct)},this.setScissor=function(P,G,rt,Q){P.isVector4?Ct.set(P.x,P.y,P.z,P.w):Ct.set(P,G,rt,Q),ot.scissor(Ht.copy(Ct).multiplyScalar(V()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(P){ot.setScissorTest(le=P)},this.setOpaqueSort=function(P){et=P},this.setTransparentSort=function(P){Rt=P},this.getClearColor=function(P){return P.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor(...arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha(...arguments)},this.clear=function(P=!0,G=!0,rt=!0){let Q=0;if(P){let tt=!1;if(nt!==null){let kt=nt.texture.format;tt=g.has(kt)}if(tt){let kt=nt.texture.type,ie=m.has(kt),Nt=Yt.getClearColor(),qt=Yt.getClearAlpha(),de=Nt.r,ce=Nt.g,Le=Nt.b;ie?(v[0]=de,v[1]=ce,v[2]=Le,v[3]=qt,C.clearBufferuiv(C.COLOR,0,v)):(y[0]=de,y[1]=ce,y[2]=Le,y[3]=qt,C.clearBufferiv(C.COLOR,0,y))}else Q|=C.COLOR_BUFFER_BIT}G&&(Q|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(Q|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&C.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),D=P},this.dispose=function(){e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),E!==null&&E.dispose(),Yt.dispose(),Lt.dispose(),ut.dispose(),Qt.dispose(),Gt.dispose(),N.dispose(),_t.dispose(),W.dispose(),zt.dispose(),Vt.dispose(),pt.dispose(),At.dispose(),At.removeEventListener("sessionstart",bo),At.removeEventListener("sessionend",_c),vs.stop()};function he(P){P.preventDefault(),Yo("WebGLRenderer: Context Lost."),I=!0}function ee(){Yo("WebGLRenderer: Context Restored."),I=!1;let P=ge.autoReset,G=Ot.enabled,rt=Ot.autoUpdate,Q=Ot.needsUpdate,tt=Ot.type;ve(),ge.autoReset=P,Ot.enabled=G,Ot.autoUpdate=rt,Ot.needsUpdate=Q,Ot.type=tt}function Wt(P){_e("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Te(P){let G=P.target;G.removeEventListener("dispose",Te),an(G)}function an(P){Qe(P),Gt.remove(P)}function Qe(P){let G=Gt.get(P).programs;G!==void 0&&(G.forEach(function(rt){pt.releaseProgram(rt)}),(P.isShaderMaterial||P.isNodeMaterial)&&pt.releaseShaderCache(P))}this.renderBufferDirect=function(P,G,rt,Q,tt,kt){G===null&&(G=we);let ie=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,Nt=ys(P,G,rt,Q,tt);ot.setMaterial(Q,ie);let qt=rt.index,de=1;if(Q.wireframe===!0){if(qt=W.getWireframeAttribute(rt),qt===void 0)return;de=2}let ce=rt.drawRange,Le=rt.attributes.position,ne=ce.start*de,Ee=(ce.start+ce.count)*de;kt!==null&&(ne=Math.max(ne,kt.start*de),Ee=Math.min(Ee,(kt.start+kt.count)*de)),qt!==null?(ne=Math.max(ne,0),Ee=Math.min(Ee,qt.count)):Le!=null&&(ne=Math.max(ne,0),Ee=Math.min(Ee,Le.count));let Ze=Ee-ne;if(Ze<0||Ze===1/0)return;zt.setup(tt,Q,Nt,rt,qt);let Ge,Be=gt;if(qt!==null&&(Ge=A.get(qt),Be=Et,Be.setIndex(Ge)),tt.isMesh)Q.wireframe===!0?(ot.setLineWidth(Q.wireframeLinewidth*V()),Be.setMode(C.LINES)):Be.setMode(C.TRIANGLES);else if(tt.isLine){let mn=Q.linewidth;mn===void 0&&(mn=1),ot.setLineWidth(mn*V()),tt.isLineSegments?Be.setMode(C.LINES):tt.isLineLoop?Be.setMode(C.LINE_LOOP):Be.setMode(C.LINE_STRIP)}else tt.isPoints?Be.setMode(C.POINTS):tt.isSprite&&Be.setMode(C.TRIANGLES);if(tt.isBatchedMesh)if(it.get("WEBGL_multi_draw"))Be.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let mn=tt._multiDrawStarts,Kt=tt._multiDrawCounts,nn=tt._multiDrawCount,Ue=qt?A.get(qt).bytesPerElement:1,si=Gt.get(Q).currentProgram.getUniforms();for(let yn=0;yn<nn;yn++)si.setValue(C,"_gl_DrawID",yn),Be.render(mn[yn]/Ue,Kt[yn])}else if(tt.isInstancedMesh)Be.renderInstances(ne,Ze,tt.count);else if(rt.isInstancedBufferGeometry){let mn=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Kt=Math.min(rt.instanceCount,mn);Be.renderInstances(ne,Ze,Kt)}else Be.render(ne,Ze)};function Vs(P,G,rt,Q){D!==null&&P.isNodeMaterial&&D.setObject(Q,P),Mt===!0&&dt.setState(P,rt,!1),P.transparent===!0&&P.side===rn&&P.forceSinglePass===!1?(P.side=On,P.needsUpdate=!0,wr(P,G,Q),P.side=Ci,P.needsUpdate=!0,wr(P,G,Q),P.side=rn):wr(P,G,Q)}this.compile=function(P,G,rt=null){rt===null&&(rt=P),D!==null&&D.renderStart(P,G,rt),b=ut.get(rt),b.init(G),S.push(b),rt.traverseVisible(function(tt){tt.isLight&&tt.layers.test(G.layers)&&(b.pushLight(tt),tt.castShadow&&b.pushShadow(tt))}),P!==rt&&P.traverseVisible(function(tt){tt.isLight&&tt.layers.test(G.layers)&&(b.pushLight(tt),tt.castShadow&&b.pushShadow(tt))}),b.setupLights(),D!==null&&D.updateLights(b.state.lightsArray),Ut=this.localClippingEnabled,Mt=dt.init(this.clippingPlanes,Ut),Mt===!0&&dt.setGlobalState(this.clippingPlanes,G),D!==null&&Ot.render(b.state.shadowsArray,rt,G);let Q=new Set;return P.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let kt=tt.material;if(kt)if(Array.isArray(kt))for(let ie=0;ie<kt.length;ie++){let Nt=kt[ie];Vs(Nt,rt,G,tt),Q.add(Nt)}else Vs(kt,rt,G,tt),Q.add(kt)}),b=S.pop(),D!==null&&D.renderEnd(),Q},this.compileAsync=function(P,G,rt=null){let Q=this.compile(P,G,rt);return new Promise(tt=>{function kt(){if(Q.forEach(function(ie){let qt=Gt.get(ie).currentProgram;(qt===void 0||qt.isReady())&&Q.delete(ie)}),Q.size===0){tt(P);return}setTimeout(kt,10)}it.get("KHR_parallel_shader_compile")!==null?kt():setTimeout(kt,10)})};let ha=null;function vc(P){ha&&ha(P)}function bo(){vs.stop()}function _c(){vs.start()}let vs=new nx;vs.setAnimationLoop(vc),typeof self<"u"&&vs.setContext(self),this.setAnimationLoop=function(P){ha=P,At.setAnimationLoop(P),P===null?vs.stop():vs.start()},At.addEventListener("sessionstart",bo),At.addEventListener("sessionend",_c),this.render=function(P,G){if(G!==void 0&&G.isCamera!==!0){_e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(P,G);let rt=At.enabled===!0&&At.isPresenting===!0,Q=E!==null&&(nt===null||rt)&&E.begin(T,nt);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(At.cameraAutoUpdate===!0&&At.updateCamera(G),G=At.getCamera()),P.isScene===!0&&P.onBeforeRender(T,P,G,nt),b=ut.get(P,S.length),b.init(G),b.state.textureUnits=Qt.getTextureUnits(),S.push(b),wt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?mt.setFromArrayCamera(G):ct.setFromProjectionMatrix(wt,Ai,G.reversedDepth),Ut=this.localClippingEnabled,Mt=dt.init(this.clippingPlanes,Ut),w=Lt.get(P,_.length),w.init(),_.push(w),this.info.render.frame++,At.enabled===!0&&At.isPresenting===!0){let ie=T.xr.getDepthSensingMesh();ie!==null&&So(ie,G,-1/0,T.sortObjects)}So(P,G,0,T.sortObjects),w.finish(),D!==null&&D.updateLights(b.state.lightsArray),T.sortObjects===!0&&w.sort(et,Rt),F=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,F&&Yt.addToRenderList(w,P),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&dt.beginShadows();let tt=b.state.shadowsArray;if(Ot.render(tt,P,G),Mt===!0&&dt.endShadows(),(Q&&E.hasRenderPass())===!1){let ie=w.opaque,Nt=w.transmissive;if(b.setupLights(),G.isArrayCamera){let qt=G.cameras;if(Nt.length>0)for(let de=0,ce=qt.length;de<ce;de++){let Le=qt[de];ua(ie,Nt,P,Le)}F&&Yt.render(P);for(let de=0,ce=qt.length;de<ce;de++){let Le=qt[de];yc(w,P,Le,Le.viewport)}}else Nt.length>0&&ua(ie,Nt,P,G),F&&Yt.render(P),yc(w,P,G)}nt!==null&&$===0&&(Qt.updateMultisampleRenderTarget(nt),Qt.updateRenderTargetMipmap(nt)),Q&&E.end(T),P.isScene===!0&&P.onAfterRender(T,P,G),zt.resetDefaultState(),j=-1,lt=null,S.pop(),S.length>0?(b=S[S.length-1],Qt.setTextureUnits(b.state.textureUnits),Mt===!0&&dt.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,D!==null&&D.renderEnd()};function So(P,G,rt,Q){if(P.visible===!1)return;if(P.layers.test(G.layers)){if(P.isGroup)rt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(G);else if(P.isLight)b.pushLight(P),P.castShadow&&b.pushShadow(P);else if(P.isSprite){let ie=G.isArrayCamera?mt:ct;if(!P.frustumCulled||P.intersectsFrustum(ie)){Q&&se.setFromMatrixPosition(P.matrixWorld).applyMatrix4(wt);let Nt=_t.update(P),qt=P.material;qt.visible&&w.push(P,Nt,qt,rt,se.z,null,G)}}else if(P.isMesh||P.isLine||P.isPoints){let ie=G.isArrayCamera?mt:ct;if(!P.frustumCulled||P.intersectsFrustum(ie)){let Nt=_t.update(P),qt=P.material;if(Q&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),se.copy(P.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),se.copy(Nt.boundingSphere.center)),se.applyMatrix4(P.matrixWorld).applyMatrix4(wt)),Array.isArray(qt)){let de=Nt.groups;for(let ce=0,Le=de.length;ce<Le;ce++){let ne=de[ce],Ee=qt[ne.materialIndex];Ee&&Ee.visible&&w.push(P,Nt,Ee,rt,se.z,ne,G)}}else qt.visible&&w.push(P,Nt,qt,rt,se.z,null,G)}}}let kt=P.children;for(let ie=0,Nt=kt.length;ie<Nt;ie++)So(kt[ie],G,rt,Q)}function yc(P,G,rt,Q){let{opaque:tt,transmissive:kt,transparent:ie}=P;b.setupLightsView(rt),Mt===!0&&dt.setGlobalState(T.clippingPlanes,rt),Q&&ot.viewport(yt.copy(Q)),tt.length>0&&_i(tt,G,rt),kt.length>0&&_i(kt,G,rt),ie.length>0&&_i(ie,G,rt),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function ua(P,G,rt,Q){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Q.id]===void 0){let ne=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Q.id]=new En(1,1,{generateMipmaps:!0,type:ne?Kn:ni,minFilter:Ps,samples:Math.max(4,Ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Oe.workingColorSpace})}let kt=b.state.transmissionRenderTarget[Q.id],ie=Q.viewport||yt;kt.setSize(ie.z*T.transmissionResolutionScale,ie.w*T.transmissionResolutionScale);let Nt=T.getRenderTarget(),qt=T.getActiveCubeFace(),de=T.getActiveMipmapLevel();T.setRenderTarget(kt),T.getClearColor(at),X=T.getClearAlpha(),X<1&&T.setClearColor(16777215,.5),T.clear(),F&&Yt.render(rt);let ce=T.toneMapping;T.toneMapping=rs;let Le=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),b.setupLightsView(Q),Mt===!0&&dt.setGlobalState(T.clippingPlanes,Q),_i(P,rt,Q),Qt.updateMultisampleRenderTarget(kt),Qt.updateRenderTargetMipmap(kt),it.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let Ee=0,Ze=G.length;Ee<Ze;Ee++){let Ge=G[Ee],{object:Be,geometry:mn,material:Kt,group:nn}=Ge;if(Kt.side===rn&&Be.layers.test(Q.layers)){let Ue=Kt.side;Kt.side=On,Kt.needsUpdate=!0,Mc(Be,rt,Q,mn,Kt,nn),Kt.side=Ue,Kt.needsUpdate=!0,ne=!0}}ne===!0&&(Qt.updateMultisampleRenderTarget(kt),Qt.updateRenderTargetMipmap(kt))}T.setRenderTarget(Nt,qt,de),T.setClearColor(at,X),Le!==void 0&&(Q.viewport=Le),T.toneMapping=ce}function _i(P,G,rt){let Q=G.isScene===!0?G.overrideMaterial:null;for(let tt=0,kt=P.length;tt<kt;tt++){let ie=P[tt],{object:Nt,geometry:qt,group:de}=ie,ce=ie.material;ce.allowOverride===!0&&Q!==null&&(ce=Q),Nt.layers.test(rt.layers)&&Mc(Nt,G,rt,qt,ce,de)}}function Mc(P,G,rt,Q,tt,kt){D!==null&&tt.isNodeMaterial&&D.setObject(P,tt),P.onBeforeRender(T,G,rt,Q,tt,kt),P.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),tt.onBeforeRender(T,G,rt,Q,P,kt),tt.transparent===!0&&tt.side===rn&&tt.forceSinglePass===!1?(tt.side=On,tt.needsUpdate=!0,T.renderBufferDirect(rt,G,Q,tt,P,kt),tt.side=Ci,tt.needsUpdate=!0,T.renderBufferDirect(rt,G,Q,tt,P,kt),tt.side=rn):T.renderBufferDirect(rt,G,Q,tt,P,kt),P.onAfterRender(T,G,rt,Q,tt,kt)}function yi(P){let G=0;for(let rt of P)rt.texture!==null&&G++;return G}function wr(P,G,rt){G.isScene!==!0&&(G=we);let Q=Gt.get(P),tt=b.state.lights,kt=b.state.shadowsArray,ie=tt.state.version,Nt=pt.getParameters(P,tt.state,kt,G,rt,b.state.lightProbeGridArray),qt=pt.getProgramCacheKey(Nt),de=Q.programs;Q.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?G.environment:null,Q.fog=G.fog;let ce=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;Q.envMap=N.get(P.envMap||Q.environment,ce),Q.envMapRotation=Q.environment!==null&&P.envMap===null?G.environmentRotation:P.envMapRotation,de===void 0&&(P.addEventListener("dispose",Te),de=new Map,Q.programs=de,Q.programVariants=new Map);let Le=de.get(qt);if(Le!==void 0){if(Q.currentProgram===Le&&Q.lightsStateVersion===ie)return Er(P,Nt),Le}else Nt.uniforms=pt.getUniforms(P),D!==null&&P.isNodeMaterial&&D.build(P,rt,Nt),P.onBeforeCompile(Nt,T),Le=pt.acquireProgram(Nt,qt),de.set(qt,Le),Q.uniforms=Nt.uniforms;let ne=Q.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(ne.clippingPlanes=dt.uniform),Er(P,Nt),Q.needsLights=Vf(P),Q.lightsStateVersion=ie,Q.needsLights&&(ne.ambientLightColor.value=tt.state.ambient,ne.sunLights.value=tt.state.sun,ne.sunLightShadows.value=tt.state.sunShadow,ne.directionalLights.value=tt.state.directional,ne.directionalLightShadows.value=tt.state.directionalShadow,ne.spotLights.value=tt.state.spot,ne.spotLightShadows.value=tt.state.spotShadow,ne.rectAreaLights.value=tt.state.rectArea,ne.ltc_1.value=tt.state.rectAreaLTC1,ne.ltc_2.value=tt.state.rectAreaLTC2,ne.pointLights.value=tt.state.point,ne.pointLightShadows.value=tt.state.pointShadow,ne.hemisphereLights.value=tt.state.hemi,ne.sunShadowMatrix.value=tt.state.sunShadowMatrix,ne.sunShadowCascade.value=tt.state.sunShadowCascade,ne.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,ne.spotLightMatrix.value=tt.state.spotLightMatrix,ne.spotLightMap.value=tt.state.spotLightMap,ne.pointShadowMatrix.value=tt.state.pointShadowMatrix),Q.numLightProbeGrids=yi(b.state.lightProbeGridArray),Q.currentProgram=Le,Q.uniformsList=null,Le}function wo(P,G,rt,Q,tt){let kt=Gt.get(P),ie=kt.currentProgram.id+","+Q+","+tt,Nt=kt.programVariants.get(ie);return Nt===void 0?(Nt=wr(P,G,rt),kt.programVariants.set(ie,Nt)):(kt.currentProgram=Nt,kt.uniformsList=null,kt.outputColorSpace=Q,kt.toneMapping=tt),Nt}function _s(P){if(P.uniformsList===null){let G=P.currentProgram.getUniforms();P.uniformsList=Ja.seqWithValue(G.seq,P.uniforms)}return P.uniformsList}function Er(P,G){let rt=Gt.get(P);rt.outputColorSpace=G.outputColorSpace,rt.batching=G.batching,rt.batchingColor=G.batchingColor,rt.instancing=G.instancing,rt.instancingColor=G.instancingColor,rt.instancingMorph=G.instancingMorph,rt.skinning=G.skinning,rt.morphTargets=G.morphTargets,rt.morphNormals=G.morphNormals,rt.morphColors=G.morphColors,rt.morphTargetsCount=G.morphTargetsCount,rt.numClippingPlanes=G.numClippingPlanes,rt.numIntersection=G.numClipIntersection,rt.vertexAlphas=G.vertexAlphas,rt.vertexTangents=G.vertexTangents,rt.toneMapping=G.toneMapping}function ys(P,G,rt,Q,tt){G.isScene!==!0&&(G=we),Qt.resetTextureUnits();let kt=G.fog,ie=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?G.environment:null,Nt=nt===null?T.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Oe.workingColorSpace,qt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,de=N.get(Q.envMap||ie,qt),ce=Q.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,Le=!!rt.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),ne=!!rt.morphAttributes.position,Ee=!!rt.morphAttributes.normal,Ze=!!rt.morphAttributes.color,Ge=rs;Q.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Ge=T.toneMapping);let Be=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,mn=Be!==void 0?Be.length:0,Kt=Gt.get(Q),nn=b.state.lights;if(Mt===!0&&(Ut===!0||P!==lt)){let Xe=P===lt&&Q.id===j;dt.setState(Q,P,Xe)}let Ue=!1,si=!1;Q.version===Kt.__version?Kt.needsLights&&Kt.lightsStateVersion!==nn.state.version||tt.isBatchedMesh&&Kt.batching===!1||!tt.isBatchedMesh&&Kt.batching===!0||tt.isBatchedMesh&&Kt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&Kt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&Kt.instancing===!1||!tt.isInstancedMesh&&Kt.instancing===!0||tt.isSkinnedMesh&&Kt.skinning===!1||!tt.isSkinnedMesh&&Kt.skinning===!0||tt.isInstancedMesh&&Kt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Kt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Kt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Kt.instancingMorph===!1&&tt.morphTexture!==null||Kt.envMap!==de||Q.fog===!0&&Kt.fog!==kt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==dt.numPlanes||Kt.numIntersection!==dt.numIntersection)||Kt.vertexAlphas!==ce||Kt.vertexTangents!==Le||Kt.morphTargets!==ne||Kt.morphNormals!==Ee||Kt.morphColors!==Ze||Kt.morphTargetsCount!==mn||Kt.numLightProbeGrids!==yi(b.state.lightProbeGridArray)?Ue=!0:(Kt.outputColorSpace!==Nt||Kt.toneMapping!==Ge)&&(si=!0):(Ue=!0,Kt.__version=Q.version);let yn=Kt.currentProgram;(Ue===!0||si===!0)&&(yn=si===!0?wo(Q,G,tt,Nt,Ge):wr(Q,G,tt),D&&Q.isNodeMaterial&&D.onUpdateProgram(Q,yn,Kt));let qi=!1,ri=!1,Mi=!1,Ne=yn.getUniforms(),Mn=Kt.uniforms;if(ot.useProgram(yn.program)&&(qi=!0,ri=!0,Mi=!0),Q.id!==j&&(j=Q.id,ri=!0),qi||lt!==P){ot.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Ne.setValue(C,"projectionMatrix",P.projectionMatrix),Ne.setValue(C,"viewMatrix",P.matrixWorldInverse);let hn=Ne.map.cameraPosition;hn!==void 0&&hn.setValue(C,xe.setFromMatrixPosition(P.matrixWorld)),Ft.logarithmicDepthBuffer&&Ne.setValue(C,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Ne.setValue(C,"isOrthographic",P.isOrthographicCamera===!0),lt!==P&&(lt=P,ri=!0,Mi=!0)}if(Kt.needsLights&&(nn.state.sunShadowMap.length>0&&Ne.setValue(C,"sunShadowMap",nn.state.sunShadowMap,Qt),nn.state.directionalShadowMap.length>0&&Ne.setValue(C,"directionalShadowMap",nn.state.directionalShadowMap,Qt),nn.state.spotShadowMap.length>0&&Ne.setValue(C,"spotShadowMap",nn.state.spotShadowMap,Qt),nn.state.pointShadowMap.length>0&&Ne.setValue(C,"pointShadowMap",nn.state.pointShadowMap,Qt)),tt.isSkinnedMesh){Ne.setOptional(C,tt,"bindMatrix"),Ne.setOptional(C,tt,"bindMatrixInverse");let Xe=tt.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),Ne.setValue(C,"boneTexture",Xe.boneTexture,Qt))}tt.isBatchedMesh&&(Ne.setOptional(C,tt,"batchingTexture"),Ne.setValue(C,"batchingTexture",tt._matricesTexture,Qt),Ne.setOptional(C,tt,"batchingIdTexture"),Ne.setValue(C,"batchingIdTexture",tt._indirectTexture,Qt),Ne.setOptional(C,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Ne.setValue(C,"batchingColorTexture",tt._colorsTexture,Qt));let bi=rt.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&k.update(tt,rt,yn),(ri||Kt.receiveShadow!==tt.receiveShadow)&&(Kt.receiveShadow=tt.receiveShadow,Ne.setValue(C,"receiveShadow",tt.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&G.environment!==null&&(Mn.envMapIntensity.value=G.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=fw()),ri){if(Ne.setValue(C,"toneMappingExposure",T.toneMappingExposure),Kt.needsLights&&Vm(Mn,Mi),kt&&Q.fog===!0&&bt.refreshFogUniforms(Mn,kt),bt.refreshMaterialUniforms(Mn,Q,Y,q,b.state.transmissionRenderTarget[P.id]),Kt.needsLights&&Kt.numLightProbeGrids>0){let Xe=M,hn=0;for(let Si of b.state.lightProbeGridArray)Si.texture!==null&&(Xe.textures[hn]=Si.texture,Xe.min[hn]=Si.boundingBox.min,Xe.max[hn]=Si.boundingBox.max,Xe.resolution[hn]=Si.resolution,Xe.intensity[hn]=Si.intensity,hn++);for(let Si in Xe)Xe[Si].length=hn;Mn.probesSH.value=Xe.textures,Mn.probesMin.value=Xe.min,Mn.probesMax.value=Xe.max,Mn.probesResolution.value=Xe.resolution,Mn.probesIntensity.value=Xe.intensity}Ja.upload(C,_s(Kt),Mn,Qt)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Ja.upload(C,_s(Kt),Mn,Qt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Ne.setValue(C,"center",tt.center),Ne.setValue(C,"modelViewMatrix",tt.modelViewMatrix),Ne.setValue(C,"normalMatrix",tt.normalMatrix),Ne.setValue(C,"modelMatrix",tt.matrixWorld),Q.uniformsGroups!==void 0){let Xe=Q.uniformsGroups;for(let hn=0,Si=Xe.length;hn<Si;hn++){let fa=Xe[hn];Vt.update(fa,yn),Vt.bind(fa,yn)}}return yn}function Vm(P,G){P.ambientLightColor.needsUpdate=G,P.sunLights.needsUpdate=G,P.sunLightShadows.needsUpdate=G,P.directionalLights.needsUpdate=G,P.directionalLightShadows.needsUpdate=G,P.pointLights.needsUpdate=G,P.pointLightShadows.needsUpdate=G,P.spotLights.needsUpdate=G,P.spotLightShadows.needsUpdate=G,P.rectAreaLights.needsUpdate=G,P.hemisphereLights.needsUpdate=G}function Vf(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(P,G,rt){let Q=Gt.get(P);Q.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Gt.get(P.texture).__webglTexture=G,Gt.get(P.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:rt,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,G){let rt=Gt.get(P);rt.__webglFramebuffer=G,rt.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(P,G=0,rt=0){nt=P,Z=G,$=rt;let Q=null,tt=!1,kt=!1;if(P){let Nt=Gt.get(P);if(Nt.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(C.FRAMEBUFFER,Nt.__webglFramebuffer),yt.copy(P.viewport),Ht.copy(P.scissor),Jt=P.scissorTest,ot.viewport(yt),ot.scissor(Ht),ot.setScissorTest(Jt),j=-1;return}else if(Nt.__webglFramebuffer===void 0)Qt.setupRenderTarget(P);else if(Nt.__hasExternalTextures)Qt.rebindTextures(P,Gt.get(P.texture).__webglTexture,Gt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let ce=P.depthTexture;if(Nt.__boundDepthTexture!==ce){if(ce!==null&&Gt.has(ce)&&(P.width!==ce.image.width||P.height!==ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(P)}}let qt=P.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(kt=!0);let de=Gt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(de[G])?Q=de[G][rt]:Q=de[G],tt=!0):P.samples>0&&Qt.useMultisampledRTT(P)===!1?Q=Gt.get(P).__webglMultisampledFramebuffer:Array.isArray(de)?Q=de[rt]:Q=de,yt.copy(P.viewport),Ht.copy(P.scissor),Jt=P.scissorTest}else yt.copy(St).multiplyScalar(Y).round(),Ht.copy(Ct).multiplyScalar(Y).round(),Jt=le;if(rt!==0&&(Q=L),ot.bindFramebuffer(C.FRAMEBUFFER,Q)&&ot.drawBuffers(P,Q),ot.viewport(yt),ot.scissor(Ht),ot.setScissorTest(Jt),tt){let Nt=Gt.get(P.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+G,Nt.__webglTexture,rt)}else if(kt){let Nt=G;for(let qt=0;qt<P.textures.length;qt++){let de=Gt.get(P.textures[qt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+qt,de.__webglTexture,rt,Nt)}}else if(P!==null&&rt!==0){let Nt=Gt.get(P.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Nt.__webglTexture,rt)}j=-1};function Eo(P){let G=Gt.get(P);return(G.__readFormat!==P.format||G.__readType!==P.type)&&(G.__readFormat=P.format,G.__readType=P.type,G.__formatReadable=Ft.textureFormatReadable(P.format),G.__typeReadable=Ft.textureTypeReadable(P.type)),G}this.readRenderTargetPixels=function(P,G,rt,Q,tt,kt,ie,Nt=0){if(!(P&&P.isWebGLRenderTarget)){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=Gt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ie!==void 0&&(qt=qt[ie]),Array.isArray(qt)&&(qt=qt[0]),qt){let de=ot.getBoundFramebuffer(C.READ_FRAMEBUFFER);ot.bindFramebuffer(C.READ_FRAMEBUFFER,qt);try{let ce=P.textures[Nt],Le=ce.format,ne=ce.type;P.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Nt);let Ee=Eo(ce);if(Ee.__formatReadable===!1){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=P.width-Q&&rt>=0&&rt<=P.height-tt&&C.readPixels(G,rt,Q,tt,Dt.convert(Le),Dt.convert(ne),kt)}finally{ot.bindFramebuffer(C.READ_FRAMEBUFFER,de)}}},this.readRenderTargetPixelsAsync=async function(P,G,rt,Q,tt,kt,ie,Nt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=Gt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ie!==void 0&&(qt=qt[ie]),Array.isArray(qt)&&(qt=qt[0]),qt)if(G>=0&&G<=P.width-Q&&rt>=0&&rt<=P.height-tt){let de=ot.getBoundFramebuffer(C.READ_FRAMEBUFFER);ot.bindFramebuffer(C.READ_FRAMEBUFFER,qt);let ce=P.textures[Nt],Le=ce.format,ne=ce.type;P.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Nt);let Ee=Eo(ce);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ze),C.bufferData(C.PIXEL_PACK_BUFFER,kt.byteLength,C.STREAM_READ),C.readPixels(G,rt,Q,tt,Dt.convert(Le),Dt.convert(ne),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(C.READ_FRAMEBUFFER,de);let Ge=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await bg(C,Ge,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ze),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,kt),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(Ze),C.deleteSync(Ge),kt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,G=null,rt=0){let Q=Math.pow(2,-rt),tt=Math.floor(P.image.width*Q),kt=Math.floor(P.image.height*Q),ie=G!==null?G.x:0,Nt=G!==null?G.y:0;Qt.setTexture2D(P,0),ot.activeTexture(C.TEXTURE0),C.copyTexSubImage2D(C.TEXTURE_2D,rt,0,0,ie,Nt,tt,kt),ot.unbindTexture()},this.copyTextureToTexture=function(P,G,rt=null,Q=null,tt=0,kt=0){let ie,Nt,qt,de,ce,Le,ne,Ee,Ze,Ge=P.isCompressedTexture?P.mipmaps[kt]:P.image;if(rt!==null)ie=rt.max.x-rt.min.x,Nt=rt.max.y-rt.min.y,qt=rt.isBox3?rt.max.z-rt.min.z:1,de=rt.min.x,ce=rt.min.y,Le=rt.isBox3?rt.min.z:0;else{let Ne=Math.pow(2,-tt);ie=Math.floor(P.width*Ne),Nt=Math.floor(P.height*Ne),P.isDataArrayTexture?qt=Ge.depth:P.isData3DTexture?qt=Math.floor(Ge.depth*Ne):qt=1,de=0,ce=0,Le=0}Q!==null?(ne=Q.x,Ee=Q.y,Ze=Q.z):(ne=0,Ee=0,Ze=0);let Be=Dt.convert(G.format),mn=Dt.convert(G.type),Kt;G.isData3DTexture?(Qt.setTexture3D(G,0),Kt=C.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Qt.setTexture2DArray(G,0),Kt=C.TEXTURE_2D_ARRAY):(Qt.setTexture2D(G,0),Kt=C.TEXTURE_2D),ot.activeTexture(C.TEXTURE0),ot.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,G.flipY),ot.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ot.pixelStorei(C.UNPACK_ALIGNMENT,G.unpackAlignment);let nn=ot.getParameter(C.UNPACK_ROW_LENGTH),Ue=ot.getParameter(C.UNPACK_IMAGE_HEIGHT),si=ot.getParameter(C.UNPACK_SKIP_PIXELS),yn=ot.getParameter(C.UNPACK_SKIP_ROWS),qi=ot.getParameter(C.UNPACK_SKIP_IMAGES);ot.pixelStorei(C.UNPACK_ROW_LENGTH,Ge.width),ot.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ge.height),ot.pixelStorei(C.UNPACK_SKIP_PIXELS,de),ot.pixelStorei(C.UNPACK_SKIP_ROWS,ce),ot.pixelStorei(C.UNPACK_SKIP_IMAGES,Le);let ri=P.isDataArrayTexture||P.isData3DTexture,Mi=G.isDataArrayTexture||G.isData3DTexture;if(P.isDepthTexture){let Ne=Gt.get(P),Mn=Gt.get(G),bi=Gt.get(Ne.__renderTarget),Xe=Gt.get(Mn.__renderTarget);ot.bindFramebuffer(C.READ_FRAMEBUFFER,bi.__webglFramebuffer),ot.bindFramebuffer(C.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let hn=0;hn<qt;hn++)ri&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Gt.get(P).__webglTexture,tt,Le+hn),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Gt.get(G).__webglTexture,kt,Ze+hn)),C.blitFramebuffer(de,ce,de+ie,ce+Nt,ne,Ee,ne+ie,Ee+Nt,C.DEPTH_BUFFER_BIT,C.NEAREST);ot.bindFramebuffer(C.READ_FRAMEBUFFER,null),ot.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(tt!==0||P.isRenderTargetTexture||Gt.has(P)){let Ne=Gt.get(P),Mn=Gt.get(G);ot.bindFramebuffer(C.READ_FRAMEBUFFER,B),ot.bindFramebuffer(C.DRAW_FRAMEBUFFER,z);for(let bi=0;bi<qt;bi++)ri?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ne.__webglTexture,tt,Le+bi):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ne.__webglTexture,tt),Mi?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Mn.__webglTexture,kt,Ze+bi):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Mn.__webglTexture,kt),tt!==0?C.blitFramebuffer(de,ce,de+ie,ce+Nt,ne,Ee,ne+ie,Ee+Nt,C.COLOR_BUFFER_BIT,C.NEAREST):Mi?C.copyTexSubImage3D(Kt,kt,ne,Ee,Ze+bi,de,ce,ie,Nt):C.copyTexSubImage2D(Kt,kt,ne,Ee,de,ce,ie,Nt);ot.bindFramebuffer(C.READ_FRAMEBUFFER,null),ot.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Mi?P.isDataTexture||P.isData3DTexture?C.texSubImage3D(Kt,kt,ne,Ee,Ze,ie,Nt,qt,Be,mn,Ge.data):G.isCompressedArrayTexture?C.compressedTexSubImage3D(Kt,kt,ne,Ee,Ze,Ge.width,Ge.height,qt,Be,Ge.data):C.texSubImage3D(Kt,kt,ne,Ee,Ze,ie,Nt,qt,Be,mn,Ge):P.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,kt,ne,Ee,ie,Nt,Be,mn,Ge.data):P.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,kt,ne,Ee,Ge.width,Ge.height,Be,Ge.data):C.texSubImage2D(C.TEXTURE_2D,kt,ne,Ee,ie,Nt,Be,mn,Ge);ot.pixelStorei(C.UNPACK_ROW_LENGTH,nn),ot.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ue),ot.pixelStorei(C.UNPACK_SKIP_PIXELS,si),ot.pixelStorei(C.UNPACK_SKIP_ROWS,yn),ot.pixelStorei(C.UNPACK_SKIP_IMAGES,qi),kt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&C.generateMipmap(Kt),ot.unbindTexture()},this.initRenderTarget=function(P){Gt.get(P).__webglFramebuffer===void 0&&Qt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Qt.setTextureCube(P,0):P.isData3DTexture?Qt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Qt.setTexture2DArray(P,0):Qt.setTexture2D(P,0),ot.unbindTexture()},this.resetState=function(){Z=0,$=0,nt=null,ot.reset(),zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Oe._getUnpackColorSpace()}};var D1=fv(gx(),1);var zi=.016666666666666666,zu=30,tn=["#ff6b5e","#5bc0f8","#ffd84d","#5fe3a1","#b79cff","#ff9f45","#ff8ac9","#f4f1e8","#2fd3c9","#c5ec4b"],xx=["Coral","Sky","Lemon","Mint","Lilac","Orange","Pink","White","Teal","Lime"],Hu=[1,3,5,10],Gu=[0,4,6,8,10],Ep={easy:.8,quick:.9,fierce:.985},vx=["day","sunset","overcast","dusk","rain"],kl=["country","town","forest","coast","hills"],Vu={country:"Countryside",town:"Old town",forest:"Forest",coast:"Coast",hills:"Mountains"},_x=6.5+1.7,hs=1,to=2,ii=4,rr=8,Ds=16,Wu=32,Xu=128;var qu=88,Yu=19.5,$u=.0047,Cp=20,Ip=.0045,wx=900,dw=wx/qu**3,pw=14.5,yx=3,Tp=1.67,Ap=1.43,Zu=2.1,Mx=.105,bx=.085,Vr=2.62,Wr=.97,xn=(n,t,e)=>n<t?t:n>e?e:n,mw=n=>(n=xn(n,0,1),n*n*(3-2*n)),gw=.88,Sx=n=>{let t=Math.abs(n),e=t<1?t*(1.5-.5*t*t):Math.max(.8,1-.055*(t-1));return n<0?-e:e};function ar(n){return{id:n,x:0,z:0,y:0,yaw:0,vx:0,vz:0,r:0,steer:0,gas:0,brk:0,i:0,f:0,d:0,slope:0,speed:0,flags:0,hit:0,prog:0,pi:0,ers:.8,pen:0,slot:0,safe:0,mu:1,ax:0,sr:0,latG:0,lonG:0}}function Hi(n,t,e){let i=n.n,s=0,r=0,a=1e12,o=e?0:t.i-7,l=e?i-1:t.i+7;for(let x=o;x<=l;x++){let g=(x+i)%i,m=(g+1)%i,v=n.x[g],y=n.z[g],M=n.x[m]-v,w=n.z[m]-y,b=xn(((t.x-v)*M+(t.z-y)*w)/(M*M+w*w||1),0,1),_=t.x-v-M*b,S=t.z-y-w*b,E=_*_+S*S;E<a&&(a=E,s=g,r=b)}let c=(s+1)%i,u=n.tx[s]*(1-r)+n.tx[c]*r,f=n.tz[s]*(1-r)+n.tz[c]*r,h=Math.hypot(u,f)||1;u/=h,f/=h;let d=t.x-(n.x[s]+(n.x[c]-n.x[s])*r),p=t.z-(n.z[s]+(n.z[c]-n.z[s])*r);t.i=s,t.f=r,t.cx=u,t.cz=f,t.d=-d*f+p*u,t.y=n.h[s]+(n.h[c]-n.h[s])*r,t.slope=(n.h[c]-n.h[s])/n.ds,t.dist=Math.sqrt(a)}function Ju(n,t){let e=(t.i+t.f)*n.ds,i=e-t.pi,s=n.len;i>s/2&&(i-=s),i<-s/2&&(i+=s);let r=Math.floor(t.prog/s);return t.pi=e,t.prog+=i,Math.floor(t.prog/s)>r&&t.prog>=s?1:0}function zl(n,t,e){let i=9+e*8,s=n.n,r=(Math.round(-i/n.ds)%s+s)%s,a=e%2?2.6:-2.6;t.x=n.x[r]-n.tz[r]*a,t.z=n.z[r]+n.tx[r]*a,t.yaw=Math.atan2(n.tx[r],n.tz[r]),t.vx=t.vz=t.r=t.steer=t.gas=t.brk=t.ax=t.sr=t.speed=t.hit=0,t.i=r,Hi(n,t),t.pi=(t.i+t.f)*n.ds,t.prog=t.pi-n.len,t.slot=e}function Ku(n,t){let e=t.i;t.x=n.x[e],t.z=n.z[e],t.yaw=Math.atan2(n.tx[e],n.tz[e]),t.vx=n.tx[e]*8,t.vz=n.tz[e]*8,t.r=t.sr=0,t.safe=2.5,Hi(n,t)}var Pp=(n,t)=>n.gk[t.i]>.5&&t.d*n.gs[t.i]>6.5+3;function ju(n,t,e,i,s=0){t.safe>0&&(t.safe-=i);let r=Math.abs(t.d)>6.5+.5,a=r&&Pp(n,t),o=(t.mu=t.wet?gw:1)*(a?.46:r?.55:1),l=i/yx,c=xn(e.steer,-1,1),u=Math.abs(c)<Math.abs(t.steer)||c*t.steer<0,f=(u?9:4.6)*i;t.steer+=xn(c-t.steer,-f,f);let h=xn(e.brake,0,1),d=h>.05?0:xn(e.throttle,0,1);t.gas+=xn(d-t.gas,-12*i,4.5*i),t.brk+=xn(h-t.brk,-12*i,6.5*i);let p=e.boost&&t.ers>.01&&t.gas>.5&&t.speed>15,x=0,g=0,m=0,v=0,y=0,M=0,w=0;for(let _=0;_<yx;_++){let S=Math.sin(t.yaw),E=Math.cos(t.yaw);x=t.vx*S+t.vz*E,g=t.vx*E-t.vz*S;let T=Math.abs(x),I=(Yu+$u*x*x)*o*(1-.05*s),D=xn(.46-t.ax*.0042,.34,.64),L=I*D,B=I*(1-D)*1.15;m=0;let z=0,Z=0;if(t.brk>.01)if(x>.5){let St=(Cp+Ip*x*x)*o*t.brk;z=St*.63,Z=-St*.37}else Z=x>-7?-7*t.brk:0;else t.gas>.01?Z=t.gas*Math.min(pw,wx*(1+s*.2+(p?.2:0))/Math.max(x,1)):x>1&&(Z=-2.4);v=x>6&&z>L&&Math.abs(t.steer)>.5?1:0;let $=Math.min(1,z/L),nt=v?.36:Math.max(.44,Math.sqrt(1-$*$*.92)),j=Z>0?Z/B:0;y=xn((j-.9)*3,0,1),Z>0&&(Z=Math.min(Z,B*(1-.12*y)));let lt=Math.min(1,Math.abs(Z)/B)*(Z>0?.78:.7),yt=Math.max(Z>0?.5:.66,Math.sqrt(1-lt*lt)),Ht=g+Tp*t.r,Jt=Math.atan2(Ht,Math.max(T,3)),at=xn(Jt-Math.sign(x||1)*t.steer*Mx*1.15,-.44,.44),X=-L*nt*Sx((Jt-at)/Mx);M=Math.atan2(g-Ap*t.r,Math.max(T,3));let J=-B*yt*Sx(M/bx);w=X*Math.cos(at)+J,m=Z-z-X*Math.sin(at)*Math.sign(x||1)-dw*(1-s*.2)*x*T-t.slope*6*(S*t.cx+E*t.cz)-(a?.5*x:r?.2*x:0);let q=mw((T-2)/5),Y=x+m*l;t.brk>.01&&x>0&&Y<0&&(Y=0),t.gas<.01&&t.brk<.01&&Math.abs(Y)<.4&&(Y=0),t.r+=(Tp*X*Math.cos(at)-Ap*J)/Zu*l*q,t.r*=1-.9*l,q<1&&(t.r+=(-x*Math.tan(t.steer*.34)/(Tp+Ap)-t.r)*Math.min(1,14*l)*(1-q));let et=(T<2?0:w)*l,Rt=g+et;q<1&&(Rt*=1-Math.min(1,14*l)*(1-q)),Math.abs(Rt)>Math.abs(g)+2*Math.abs(et)&&(Rt=g),t.vx=S*Y+E*Rt,t.vz=E*Y-S*Rt,t.yaw+=t.r*l,t.x+=t.vx*l,t.z+=t.vz*l,t.ax+=(m-t.ax)*Math.min(1,9*l)}t.ers=xn(t.ers+(p?-i/8:t.brk>.2&&x>12?i/7*t.brk:t.gas>.1?i/60:i/22),0,1),Hi(n,t),xw(n,t),t.speed=t.vx*Math.sin(t.yaw)+t.vz*Math.cos(t.yaw),t.sr=M,t.latG+=(w/9.8-t.latG)*Math.min(1,i*10),t.lonG+=(m/9.8-t.lonG)*Math.min(1,i*10);let b=t.speed>5&&(Math.abs(M)>bx*1.7||y>.35&&Math.abs(t.steer)>.3);t.flags=(t.brk>.2?hs:0)|(b?to:0)|(r?ii:0)|(t.safe>0?rr:0)|(v?Ds:0)|(p?Wu:0)}function Xr(n,t,e,i,s,r=.75){n.vx+=t,n.vz+=e;let a=i-n.x,o=s-n.z;n.r=xn(n.r+(o*t-a*e)/Zu*r,-7,7)}var Rp=(n,t,e)=>[n.vx+n.r*(e-n.z),n.vz-n.r*(t-n.x)];function xw(n,t){t.hit=0;let e=-t.cz,i=t.cx,s=Math.sin(t.yaw),r=Math.cos(t.yaw),a=n.lr[t.i],o=n.ll[t.i],l=0,c=0,u=0,f=0;for(let _ of[-Vr,Vr])for(let S of[-Wr,Wr]){let E=s*_+r*S,T=r*_-s*S,I=t.d+E*e+T*i,D=I>0?I-a:-I-o;D>l&&(l=D,c=I>0?1:-1,u=t.x+E,f=t.z+T)}if(!c)return;let h=e*c,d=i*c;t.x-=h*l,t.z-=d*l,t.d-=c*l,u-=h*l,f-=d*l;let[p,x]=Rp(t,u,f),g=p*h+x*d;if(g<=0)return;let m=(f-t.z)*h-(u-t.x)*d,v=g*1.22/(1+m*m/Zu),y=-d,M=h,w=p*y+x*M,b=xn(-w*.3,-v*.32,v*.32);Xr(t,-h*v+y*b,-d*v+M*b,u,f,.55),t.r*=.86,t.hit=g,t.hx=u,t.hz=f}var Ex=(n,t)=>(n.flags|t.flags)&rr||n.safe>0||t.safe>0;function Qu(n,t,e=!0,i=!1,s=!1){let r=n.x-t.x,a=n.z-t.z;if(r*r+a*a>32||Math.abs(n.y-t.y)>2.2||Ex(n,t))return null;let o=Math.sin(n.yaw),l=Math.cos(n.yaw),c=Math.sin(t.yaw),u=Math.cos(t.yaw),f=1e9,h=0,d=0;for(let[nt,j]of[[o,l],[l,-o],[c,u],[u,-c]]){let lt=Vr*Math.abs(o*nt+l*j)+Wr*Math.abs(l*nt-o*j),yt=Vr*Math.abs(c*nt+u*j)+Wr*Math.abs(u*nt-c*j),Ht=r*nt+a*j,Jt=lt+yt-Math.abs(Ht);if(Jt<=0)return null;if(Jt<f){f=Jt;let at=Ht<0?-1:1;h=nt*at,d=j*at}}let p=0,x=0,g=0,m=(nt,j,lt,yt,Ht)=>{let Jt=yt-nt.x,at=Ht-nt.z;return Math.abs(Jt*j+at*lt)<=Vr+.02&&Math.abs(Jt*lt-at*j)<=Wr+.02};for(let nt of[-Vr,Vr])for(let j of[-Wr,Wr]){let lt=n.x+o*nt+l*j,yt=n.z+l*nt-o*j;m(t,c,u,lt,yt)&&(p+=lt,x+=yt,g++),lt=t.x+c*nt+u*j,yt=t.z+u*nt-c*j,m(n,o,l,lt,yt)&&(p+=lt,x+=yt,g++)}g?(p/=g,x/=g):(p=(n.x+t.x)/2,x=(n.z+t.z)/2);let v=Math.min(f,.5)*(e&&i?.5:.55);e&&(n.x+=h*v,n.z+=d*v),i&&(t.x-=h*v,t.z-=d*v);let[y,M]=Rp(n,p,x),[w,b]=Rp(t,p,x),_=y-w,S=M-b,E=_*h+S*d,T={v:Math.max(0,-E),x:p,z:x,jx:0,jz:0,f:r*t.cx+a*t.cz};if(E>=0||s)return T;let I=(x-n.z)*h-(p-n.x)*d,D=(x-t.z)*h-(p-t.x)*d,L=-E*(E<-2?1.28:1)/(2+(I*I+D*D)/Zu*.75),B=-d,z=h,Z=_*B+S*z,$=xn(-Z*.25,-L*.3,L*.3);return T.jx=h*L+B*$,T.jz=d*L+z*$,e&&Xr(n,T.jx,T.jz,p,x),i&&Xr(t,-T.jx,-T.jz,p,x),T}function tf(n,t){let e=n.x-t.x,i=n.z-t.z;if(e*e+i*i>34||Math.abs(n.y-t.y)>3||Ex(n,t))return null;let s=e*t.cx+i*t.cz,r=Math.abs(n.d-t.d);if(Math.abs(s)>5.5||r>2.1)return null;let a=Math.hypot(e,i)||1;return{v:-((n.vx-t.vx)*e+(n.vz-t.vz)*i)/a,f:s,along:-Math.sign(s)*((n.vx-t.vx)*t.cx+(n.vz-t.vz)*t.cz)}}function ef(n,t){let e=0;if(n.speed<30)return 0;let i=Math.sin(n.yaw),s=Math.cos(n.yaw);for(let r of t){if(r===n||Math.abs(n.y-r.y)>3)continue;let a=r.x-n.x,o=r.z-n.z,l=a*i+o*s;l>4&&l<38&&Math.abs(a*s-o*i)<1.8&&(e=Math.max(e,1-(l-4)/34))}return e}function vw(n,t,e){let i=t.i+t.f+Math.max(0,t.speed)*e/n.ds,s=Math.floor(i);return(n.v[s%n.n]+(n.v[(s+1)%n.n]-n.v[s%n.n])*(i-s))*Math.sqrt(t.mu||1)}function _w(n,t,e,i=0){let s=Math.max(t.speed,0),r=i||9+s*.3,a=Math.round(t.i+t.f+r/n.ds)%n.n,o=n.x[a]-n.tz[a]*e-t.x,l=n.z[a]+n.tx[a]*e-t.z,c=Math.hypot(t.vx,t.vz)>6&&s>5?Math.atan2(t.vx,t.vz):t.yaw,u=Math.atan2(o,l)-c;if(u=Math.atan2(Math.sin(u),Math.cos(u)),Math.abs(u)>1.7)return{steer:-Math.sign(u)};let f=Math.min(Math.max(s,1)/8.5,(Yu+$u*s*s)*(t.mu||1)/Math.max(s,1)),h=xn((2*Math.max(s,4)*Math.sin(u)/r*1.04+(s>9?(2*s*Math.sin(u)/r-t.r)*.22:0))/f,-1.1,1.1),d=Math.abs(h);return{steer:xn(-Math.sign(h)*d*(.62+.3*d*d*d),-1,1)}}function Tx(n,t,e,i){let s=Math.max(t.speed,0),r=n.n,a=n.cn.length?n.cn[n.nx[t.i]]:null,o=a?(a[0]-t.i+r)%r*n.ds:999,l=a?a[1]:1,c=e.aggr??.4,u=null,f=40,h=null,d=-26;for(let T of i){if(T===t||Math.abs(T.y-t.y)>3||T.flags&rr)continue;let I=(T.x-t.x)*t.cx+(T.z-t.z)*t.cz;Math.abs(T.d-t.d)>9||(I>1&&I<f&&(f=I,u=T),I<0&&I>d&&(d=I,h=T))}if(a&&e.ck!==n.nx[t.i]&&(e.ck=n.nx[t.i],e.plan=0,e.late=1,e.rolled=!1,e.wide=Math.random()<(e.push??.3)),a&&!e.rolled&&o<60+s*1.3&&!e.done&&!e.tame){let T=Math.random(),I=h&&d>-14;if(e.rolled=!0,u&&f<11+s*.24&&s>u.speed-4&&T<c){let D=u.d*l>1.6;e.plan=D?2:1,e.late=D?1.01:1.045+c*.065}else I&&h.speed>s-3&&T<(e.def??.35)?e.plan=3:Math.random()<(e.slip??.025)*(I?1.8:1)&&(e.plan=4,e.late=1.06+Math.random()*.05)}let p=9+s*.3,x=Math.round(t.i+t.f+p/n.ds)%r,g=n.line[x]+e.lane,m=3.1;e.plan===1?(g=l*(6.5-1.5),m=0):e.plan===2?g=-l*(6.5-1.6):e.plan===3&&(g=o>40?l*(6.5-2.6):g*.5+l*(6.5-2.6)*.5);let v=vw(n,t,.1)*e.pace*(o>12&&e.late||1),y=!1,M=!1,w=0,b=0;for(let T of i){if(T===t||Math.abs(T.y-t.y)>3||T.flags&rr)continue;let I=T.x-t.x,D=T.z-t.z,L=I*t.cx+D*t.cz,B=T.d-t.d,z=Math.abs(B);L>0&&L<9+s*.25&&z<2.7&&T.speed<s+2?m&&(g+=(T.d>0?-1:1)*(e.clean?3.8:m)):Math.abs(L)<5.5&&z<3&&(g-=Math.sign(B||1)*(e.wide&&o>60?-(e.push??.3)*.9:1.2)),Math.abs(L)<4.7&&z<2.05&&(b=-Math.sign(B||1));let Z=s-T.speed;if(L>0&&L<10+Math.max(0,Z)**2/26&&Z>-2){let $=B+((T.vx-t.vx)*-t.cz+(T.vz-t.vz)*t.cx)*Math.min(.5,L/Math.max(Z,8));Math.min(z,Math.abs($))<(e.plan===1?1.75:2.1)&&(v=Math.min(v,Math.max(T.speed<9?7:0,T.speed+Math.sqrt(34*Math.max(0,L-6.2))-(L<5.6?1.5:0)+(e.push>.5?1.2:0))))}s<8&&v>14&&I*I+D*D<25&&(y=!0,M=L>.3||L>-.3&&T.id<t.id,w=Math.sign(B||1))}if(e.off=e.off??t.d,e.off+=(g-e.off)*(e.plan===1?.06:.04),b){let T=t.d+b*(s<15?2.2:1.1);(T-e.off)*b>0&&(e.off+=(T-e.off)*.3)}if(e.jam=y?(e.jam||0)+1:Math.max(0,(e.jam||0)-3),e.jam>60&&(e.jam=0,M?e.lift=45:e.off=t.d-w*2.4),e.lift>0)return e.lift--,{steer:0,throttle:0,brake:s>.5?1:0};let _=o>90&&s>35&&!e.done&&(u&&f<26?t.ers>.12:h?t.ers>.3:t.ers>.85),S=_w(n,t,xn(e.off,-6.5+1.2,6.5-1.2),p),E=1-xn(Math.abs(S.steer)*1.1-.2,0,1)*xn(1.5-s/45,0,.75)-(Math.abs(t.sr||0)>.16?.5:0);return{...S,throttle:(s<v?1:s<v+1?.4:0)*Math.max(0,E),brake:s>v+1.5?xn((s-v)/4.5,.2,1):0,boost:_}}var Px=17,Xn=3,Ns=6.5*2+4.5,Ax=7,Rx=.095,Bn=(n,t)=>(n%t+t)%t;function Gi(n,t){let e=n.length,i=[0];for(let l=0;l<e;l++){let c=n[l],u=n[(l+1)%e];i.push(i[l]+Math.hypot(u[0]-c[0],u[1]-c[1]))}let s=i[e],r=Math.min(5e3,Math.max(12,Math.round(s/t)||12)),a=[],o=0;for(let l=0;l<r;l++){let c=l/r*s;for(;o<e-1&&i[o+1]<c;)o++;let u=n[o],f=n[(o+1)%e],h=(c-i[o])/(i[o+1]-i[o]||1);a.push([u[0]+(f[0]-u[0])*h,u[1]+(f[1]-u[1])*h])}return a}var nf=n=>{let t=0;for(let e=0;e<n.length;e++){let i=n[(e+1)%n.length];t+=Math.hypot(i[0]-n[e][0],i[1]-n[e][1])}return t};function qr(n,t){let e=n.length;for(let i=0;i<t;i++){let s=n.map(r=>[r[0],r[1]]);for(let r=0;r<e;r++){let a=s[(r+e-1)%e],o=s[(r+1)%e];n[r][0]=s[r][0]*.5+(a[0]+o[0])*.25,n[r][1]=s[r][1]*.5+(a[1]+o[1])*.25}}return n}function Xl(n){let t=n.length,e=new Float32Array(t);for(let i=0;i<t;i++){let s=n[(i+t-1)%t],r=n[i],a=n[(i+1)%t],o=r[0]-s[0],l=r[1]-s[1],c=a[0]-r[0],u=a[1]-r[1];e[i]=Math.atan2(o*u-l*c,o*c+l*u)/((Math.hypot(o,l)+Math.hypot(c,u))/2||1)}return e}function Hl(n,t){for(let e=0;e<14;e++){let i=0;for(let s=0;s<25;s++){let r=Xl(n),a=n.length,o=0,l=new Map;for(let c=0;c<a;c++)if(Math.abs(r[c])>1/Px){o++;for(let u=-2;u<=2;u++){let f=Bn(c+u,a),h=n[(f+a-1)%a],d=n[(f+1)%a];l.set(f,[(h[0]+d[0])/2-n[f][0],(h[1]+d[1])/2-n[f][1]])}}for(let[c,[u,f]]of l)n[c][0]+=u*.8,n[c][1]+=f*.8;if(i=o,!o)break}if(n=Gi(n,t),!i)break}return n}function eo(n){let t=n.length,e=[];for(let i=0;i<t;i++){let s=n[i],r=n[(i+1)%t],a=r[0]-s[0],o=r[1]-s[1];for(let l=i+2;l<t;l++){if(i===0&&l===t-1)continue;let c=n[l];if(Math.abs(c[0]-s[0])>14||Math.abs(c[1]-s[1])>14)continue;let u=n[(l+1)%t],f=u[0]-c[0],h=u[1]-c[1],d=a*h-o*f;if(!d)continue;let p=((c[0]-s[0])*h-(c[1]-s[1])*f)/d,x=((c[0]-s[0])*o-(c[1]-s[1])*a)/d;p>=0&&p<1&&x>=0&&x<1&&e.push({i,j:l,sin:Math.abs(d)/(Math.hypot(a,o)*Math.hypot(f,h)),x:s[0]+a*p,y:s[1]+o*p})}}return e}var Vl=(n,t,e)=>{let i=Math.abs(n-t);return Math.min(i,e-i)};function yw(n,t,e,i,s){for(let r of e){let a=(Ns*1.35/Math.max(.3,r.sin)+8)/s;if(Vl(n,r.i,i)<a&&Vl(t,r.j,i)<a||Vl(n,r.j,i)<a&&Vl(t,r.i,i)<a)return!0}return!1}function Lp(n,t,e,i){let s=n.length,r=Math.ceil(62/t),a=null;for(let o=0;o<s;o++)for(let l=o+r;l<s;l++){if(s-(l-o)<r)continue;let c=n[l][0]-n[o][0],u=n[l][1]-n[o][1];if(c>Ns||c<-Ns||u>Ns||u<-Ns)continue;let f=Math.hypot(c,u);if(!(f>=Ns||yw(o,l,e,s,t))&&((!a||f<a.d)&&(a={d:f,x:(n[o][0]+n[l][0])/2,y:(n[o][1]+n[l][1])/2}),i)){let h=(Ns+.6-f)*.22/(f||1);n[o][0]-=c*h,n[o][1]-=u*h,n[l][0]+=c*h,n[l][1]+=u*h}}return a}function Cx(n,t,e){let i=n.length;if(!t.length)return new Float32Array(i);let s=t.map(o=>{let l=Math.ceil(((6.5+3)/Math.max(.3,o.sin)+9)/e),c=[],u=[];for(let f=-l;f<=l;f++)c.push(Bn(o.i+f,i)),u.push(Bn(o.j+f,i));return[c,u]}),r=null,a=1e9;for(let o=0;o<1<<t.length;o++){let l=new Float32Array(i),c=!1;for(let f=0;f<24;f++){let h=!1;if(s.forEach((d,p)=>{let[x,g]=o>>p&1?d:[d[1],d[0]],m=0;for(let v of g)l[v]>m&&(m=l[v]);for(let v of x)l[v]<m+Ax-.01&&(l[v]=m+Ax,h=!0)}),!h){c=!0;break}for(let d=0;d<2;d++){for(let p=0;p<i;p++){let x=l[Bn(p-1,i)]-Rx*e;l[p]<x&&(l[p]=x)}for(let p=i-1;p>=0;p--){let x=l[(p+1)%i]-Rx*e;l[p]<x&&(l[p]=x)}}}let u=Math.max(...l);c&&u<a&&(a=u,r=l)}if(!r||a>24)return null;for(let o=0;o<14;o++){let l=r.slice();for(let c=0;c<i;c++)r[c]=(l[Bn(c-1,i)]+l[c]*2+l[(c+1)%i])/4}for(let o of t)if(Math.abs(r[o.i]-r[o.j])<5.4)return null;return r}var Wl=.95,Dp=1350,no=4300,Np=4,sf=135,or=(n,t,e)=>Math.min(n.j-n.i,t-(n.j-n.i))*e;function Gl(n,t,e){let i=n.filter(s=>s.bridge=s.sin>=.42&&or(s,t,e)>=sf);return i.length>Np&&i.sort((s,r)=>or(r,t,e)-or(s,t,e)).slice(Np).forEach(s=>s.bridge=!1),n}function Ix(n,t,e){let{i,j:s}=t,r=n.length;return(s-i)*e<sf?n.slice(0,i+1).concat(n.slice(s+1)):(r-(s-i))*e<sf?n.slice(i+1,s+1):n.slice(0,i+1).concat(n.slice(i+1,s+1).reverse(),n.slice(s+1))}function Mw(n,t){let e=0,i=0,s=0,r=0,a=0;for(let[d,p]of n)e+=d/n.length,i+=p/n.length;for(let[d,p]of n)s+=(d-e)**2,r+=(d-e)*(p-i),a+=(p-i)**2;let o=Math.atan2(2*r,s-a)/2,l=-Math.sin(o),c=Math.cos(o),u=1e9,f=-1e9;for(let[d,p]of n){let x=(d-e)*l+(p-i)*c;u=Math.min(u,x),f=Math.max(f,x)}if(f-u>=t)return;let h=t/Math.max(1,f-u)-1;for(let d of n){let p=((d[0]-e)*l+(d[1]-i)*c)*h;d[0]+=l*p,d[1]+=c*p}}function us(n,t=!1,e=0){let i=[];for(let x of n)(!i.length||Math.hypot(x[0]-i[i.length-1][0],x[1]-i[i.length-1][1])>1e-6)&&i.push([+x[0],+x[1]]);let s=i.length>2?nf(i):0;if(i.length<6||!(s>150))return{ok:!1,msg:"Draw a bigger loop."};let r=1e9,a=1e9,o=-1e9,l=-1e9;for(let[x,g]of i)r=Math.min(r,x),a=Math.min(a,g),o=Math.max(o,x),l=Math.max(l,g);let c=(r+o)/2,u=(a+l)/2,f=6,h=Wl,d=[],p=1;for(let x=0;x<16;x++){let g=x>=13;d=[];let m=Gi(i.map(L=>[(L[0]-c)*h,(L[1]-u)*h]),f);if(m=qr(m,5+(x>4?(x-4)**2*5:0)),x>8&&Mw(m,45*(x-8)),g){let L=m.length;m=Gi(qr(Gi(m,nf(m)/60),6+(x-13)*40),f)}let v=nf(m);if(!(v>60))return{ok:!1,msg:"Draw a bigger loop."};if(v*p<Dp||v>no){let L=v>no?no*.97/v:Dp*1.03/v;h*=L;for(let B of m)B[0]*=L,B[1]*=L;m=Gi(m,f)}let y=[];{let L=Xl(qr(m.map(z=>z.slice()),1)),B=m.length;for(let z=0;z<B;z++)Math.abs(L[z])>1/(Px-2)&&Math.abs(L[z])>=Math.abs(L[Bn(z-1,B)])&&Math.abs(L[z])>Math.abs(L[(z+1)%B])&&y.push(m[z].slice())}m=Hl(m,f);let M=Gl(eo(m),m.length,f),w=L=>(or(L,m.length,f)>48&&d.push([L.x,L.y]),m=Ix(m,L,f),m.length<24?!1:(m=Hl(qr(Gi(m,f),4),f),M=Gl(eo(m),m.length,f),!0)),b=!0;for(let L=0;L<40&&b;L++){let B=M.filter(z=>!z.bridge).sort((z,Z)=>or(z,m.length,f)-or(Z,m.length,f))[0];if(!B)break;b=w(B)}if(!b||M.some(L=>!L.bridge))continue;for(let L=0;L<60&&Lp(m,f,M,!0);L++)qr(m,1),L%6===5&&(m=Hl(Gi(m,f),f),M=eo(m));m=Hl(Gi(m,f),f),m=qr(Gi(m,Xn),4),m=Gi(m,Xn),M=Gl(eo(m),m.length,Xn);let _=nf(m),S=Lp(m,Xn,M,!1);if(M.some(L=>!L.bridge)){x>1&&(p=1);continue}if((!(_>Dp*.72)||_>no*1.15)&&!g){h*=_>no?.93:1.1;continue}if(S&&S.d<Ns-2.2){_*1.13<no&&(h*=1.13,p=9);continue}t&&(m.reverse(),M=Gl(eo(m),m.length,Xn));let E=Cx(m,M,Xn);if(!E){let L=M.sort((B,z)=>or(B,m.length,Xn)-or(z,m.length,Xn))[0];if(m=Hl(qr(Gi(Ix(m,L,Xn),Xn),6),Xn),d.push([L.x,L.y]),M=Gl(eo(m),m.length,Xn),M.some(B=>!B.bridge)||(E=Lp(m,Xn,M,!1))&&E.d<Ns-2.2||!(E=Cx(m,M,Xn)))continue}if(Xl(m).some(B=>Math.abs(B)>1/13))continue;let T=bw(m,E,M.length,e),I=L=>({x:L[0]/h+c,y:L[1]/h+u}),D=new Set;for(let L of y){let B=null,z=34;T.cn.forEach(([Z],$)=>{let nt=Math.hypot(T.x[Z]-L[0],T.z[Z]-L[1]);nt<z&&(z=nt,B=$+1)}),B&&D.add(B)}return{ok:!0,track:T,map:(L,B)=>[L/h+c,B/h+u],notes:{bridges:M.length,untangled:d.map(I),eased:[...D].sort((L,B)=>L-B),scaled:h>Wl*1.06?1:h<Wl*.94?-1:0}}}return{ok:!1,msg:"This line did not make a circuit. Undo, or draw another loop."}}function Lx(n){let t=[];for(let f of n)(!t.length||Math.hypot(f[0]-t[t.length-1][0],f[1]-t[t.length-1][1])>.5)&&t.push(f);let e=7,i={corners:[],crossings:[],length:0,straight:0};if(t.length<4)return i;let s=[t[0].slice()],r=e/Wl;for(let f=1;f<t.length;f++){let[h,d]=t[f-1],[p,x]=t[f],g=Math.hypot(p-h,x-d);for(;g>=r;)h+=(p-h)*r/g,d+=(x-d)*r/g,s.push([h,d]),g=Math.hypot(p-h,x-d),r=e/Wl;r-=g}let a=s.length;if(i.length=a*e,a<8)return i;for(let f=0;f<7;f++){let h=s.map(d=>d.slice());for(let d=1;d<a-1;d++)for(let p of[0,1])s[d][p]=h[d][p]*.5+(h[d-1][p]+h[d+1][p])*.25}let o=new Float32Array(a);for(let f=1;f<a-1;f++){let h=s[f][0]-s[f-1][0],d=s[f][1]-s[f-1][1],p=s[f+1][0]-s[f][0],x=s[f+1][1]-s[f][1];o[f]=Math.atan2(h*x-d*p,h*p+d*x)/e}let l=0;for(let f=1;f<a-3;){let h=Math.abs(o[f])>.007692307692307693?Math.sign(o[f]):0;if(!h){l++,i.straight=Math.max(i.straight,l*e),f++;continue}let d=f,p=f,x=0;for(;d<a-1&&Math.sign(o[d])===h&&Math.abs(o[d])>1/130;)x+=Math.abs(o[d])*e,Math.abs(o[d])>Math.abs(o[p])&&(p=d),d++;if(x>.35&&d<a-2){let g=s[p-1],m=s[p+1],v=Math.hypot(m[0]-g[0],m[1]-g[1])||1;i.corners.push({x:s[p][0],y:s[p][1],ox:(m[1]-g[1])/v*h,oy:-(m[0]-g[0])/v*h}),l=0}f=d}let c=[];for(let f=0;f<a-1;f++){let h=s[f],d=s[f+1],p=d[0]-h[0],x=d[1]-h[1];for(let g=f+3;g<a-1;g++){let m=s[g];if(Math.abs(m[0]-h[0])>20||Math.abs(m[1]-h[1])>20)continue;let v=s[g+1][0]-m[0],y=s[g+1][1]-m[1],M=p*y-x*v;if(!M)continue;let w=((m[0]-h[0])*y-(m[1]-h[1])*v)/M,b=((m[0]-h[0])*x-(m[1]-h[1])*p)/M;w>=0&&w<1&&b>=0&&b<1&&c.push({x:h[0]+p*w,y:h[1]+x*w,arc:(g-f)*e,sin:Math.abs(M)/(Math.hypot(p,x)*Math.hypot(v,y))})}}let u=0;for(let f of c)f.bridge=f.sin>=.42&&f.arc>=sf&&u<Np,f.bridge&&u++;return i.crossings=c,i}function Dx(n){let t=n.length;if(t<6)return n;let e=n[t-1],i=n[0],s=Math.hypot(i[0]-e[0],i[1]-e[1]);if(s<8)return n;let r=(f,h)=>{let d=f,p=0;for(;d+h>=0&&d+h<t&&p<34;)p+=Math.hypot(n[d+h][0]-n[d][0],n[d+h][1]-n[d][1]),d+=h;let x=Math.hypot(n[d][0]-n[f][0],n[d][1]-n[f][1])||1;return[(n[f][0]-n[d][0])/x,(n[f][1]-n[d][1])/x]},a=r(t-1,-1),o=r(0,1),l=Math.min(s*.85,210)/3*1.25,c=n.slice(),u=Math.max(3,Math.round(s/7));for(let f=1;f<u;f++){let h=f/u,d=1-h;c.push([0,1].map(p=>d**3*e[p]+3*d*d*h*(e[p]+a[p]*l)+3*d*h*h*(i[p]+o[p]*l)+h**3*i[p]))}return c}function bw(n,t,e,i){let s=n.length,r=Xl(n);for(let v=0;v<6;v++){let y=r.slice();for(let M=0;M<s;M++)r[M]=(y[Bn(M-1,s)]+2*y[M]+y[(M+1)%s])/4}let a=0,o=-1;for(let v=0;v<s;v++){let y=0;for(;y<s&&Math.abs(r[(v+y)%s])<.0045&&t[(v+y)%s]<.3;)y++;y>o&&(o=y,a=v)}let l=Bn(a+Math.round(Math.min(Math.max(o*.45,Math.min(30,o*.8)),48)),s),c=!0,u=Math.round(o*Xn),f=l;if(i){l=Bn(l+Math.round(i*s),s);for(let v=-30;v<6;v++){let y=Bn(l+v,s);(t[y]>.5||Math.abs(r[y])>1/70)&&(c=!1)}c||(l=f)}let h=v=>Array.from({length:s},(y,M)=>v[(M+l)%s]);n=h(n),t=h(t),r=h(r);let d=[],p=[];for(let v=0;v<s;v++){let y=n[Bn(v-1,s)],M=n[(v+1)%s],w=Math.hypot(M[0]-y[0],M[1]-y[1]),b=-(M[1]-y[1])/w,_=(M[0]-y[0])/w,S=t[v]>.8?6.5+1.3:6.5+6.5,E=S,T=S;for(let I=0;I<s;I++){if(Vl(v,I,s)*Xn<45||Math.abs(t[v]-t[I])>4.5)continue;let D=n[I][0]-n[v][0],L=n[I][1]-n[v][1];if(Math.abs(D)>30||Math.abs(L)>30)continue;let B=Math.hypot(D,L),z=D*b+L*_,Z=Math.max(6.5+.9,B/2-.8);z>0?E=Math.min(E,Z):T=Math.min(T,Z)}p.push(E),d.push(T)}let x=v=>{let y=v.map((M,w)=>{let b=99;for(let _=-5;_<=5;_++)b=Math.min(b,v[Bn(w+_,s)]);return b});for(let M=0;M<6;M++)y=y.map((w,b)=>(y[Bn(b-1,s)]+2*w+y[(b+1)%s])/4);return y},g=[];for(let v=0;v<s;){let y=Math.abs(r[v])>.007692307692307693?Math.sign(r[v]):0;if(!y){v++;continue}let M=v,w=v;for(;M<s&&Math.sign(r[M])===y&&Math.abs(r[M])>1/130;)Math.abs(r[M])>Math.abs(r[w])&&(w=M),M++;M-v>5&&g.push([w,y]),v=M}let m=v=>v.map(y=>Math.round(y*100)/100);return rf({x:m(n.map(v=>v[0])),z:m(n.map(v=>v[1])),h:m(t),ll:m(x(d)),lr:m(x(p)),cn:g,straight:u,bridges:e,startOk:c})}var Nx=n=>({x:n.x,z:n.z,h:n.h,ll:n.ll,lr:n.lr,cn:n.cn,straight:n.straight,bridges:n.bridges});function rf(n){let t=n.x.length,e=0;n.n=t,n.tx=new Float32Array(t),n.tz=new Float32Array(t);for(let h=0;h<t;h++){let d=Bn(h-1,t),p=(h+1)%t,x=n.x[p]-n.x[d],g=n.z[p]-n.z[d],m=Math.hypot(x,g)||1;n.tx[h]=x/m,n.tz[h]=g/m,e+=Math.hypot(n.x[p]-n.x[h],n.z[p]-n.z[h])}n.len=e,n.ds=e/t;let i=new Float32Array(t),s=h=>n.x[h]-n.tz[h]*i[h],r=h=>n.z[h]+n.tx[h]*i[h],a=6.5-1.7;for(let[h,d]of[[14,60],[8,80],[4,90],[2,60],[1,40]])for(let p=0;p<d;p++)for(let x=0;x<t;x++){let g=Bn(x-h,t),m=(x+h)%t,v=(s(g)+s(m))/2-s(x),y=(r(g)+r(m))/2-r(x);i[x]=Math.max(-a,Math.min(a,i[x]+(-v*n.tz[x]+y*n.tx[x])*.7))}for(let h=0;h<6;h++){let d=i.slice();for(let p=0;p<t;p++)i[p]=(d[Bn(p-1,t)]+2*d[p]+d[(p+1)%t])/4}n.line=i;let o=Array.from({length:t},(h,d)=>[s(d),r(d)]),l=new Float32Array(t),c=h=>{let d=o[(h+1)%t];return Math.hypot(d[0]-o[h][0],d[1]-o[h][1])},u=Xl(o);for(let h=0;h<4;h++){let d=u.slice();for(let p=0;p<t;p++)u[p]=(d[Bn(p-1,t)]+2*d[p]+d[(p+1)%t])/4}for(let h=0;h<t;h++){let d=1/Math.max(1e-5,Math.abs(u[h])),p=1-$u*.9*d;l[h]=p<=0?qu:Math.min(qu,Math.sqrt(Yu*.9*d/p))}let f=l.slice();n.brake=new Uint8Array(t);for(let h=0;h<2;h++)for(let d=t-1;d>=0;d--){let p=Math.sqrt(l[(d+1)%t]**2+2*(Cp+Ip*l[(d+1)%t]**2)*.8*c(d));p<l[d]&&(l[d]=p)}for(let h=0;h<t;h++){let d=l[(h+1)%t];n.brake[h]=l[h]<f[h]-1&&d<l[h]-.15?1:0}{let h=new Float32Array(t),d=new Float32Array(t);n.gs=new Int8Array(t),n.gk=new Float32Array(t);for(let x=0;x<t;x++){let g=0;for(let m=-3;m<3;m++){let v=(x+m+t)%t,y=(v+1)%t;g+=n.tx[v]*n.tz[y]-n.tz[v]*n.tx[y]}h[x]=g/(6*n.ds),d[x]=Math.abs(h[x])>1/130&&n.h[x]<.4?1:0}let p=Math.round(16/n.ds);for(let x=0;x<t;x++){let g=0,m=0;for(let v=-p;v<=p;v++){let y=(x+v+t)%t;g+=d[y],m+=d[y]*h[y]}n.gk[x]=Math.min(1,g/p*.9),n.gs[x]=m>0?-1:1}n.k=h}if(n.nx=new Uint16Array(t),n.cn.length)for(let h=0;h<t;h++){let d=0,p=1e9;n.cn.forEach(([x],g)=>{let m=(x-h+t)%t;m<p&&(p=m,d=g)}),n.nx[h]=d}n.v=l,n.corners=n.cn.length,n.trap=Math.round(t*.12);{let h=0;for(let d=Math.round(20/n.ds);d<t;d++)n.brake[(d+1)%t]&&!n.brake[d]&&l[d]>h+.5&&(h=l[d],n.trap=(d-3+t)%t)}return n}var Up=class{constructor(t){this.url=t+"?s="+Array.from(crypto.getRandomValues(new Uint8Array(16)),i=>i.toString(16).padStart(2,"0")).join(""),this.readyState=0,this.out=[],this.state=null,this.busy=0,this.bufferedAmount=0;let e=this.es=new EventSource(this.url);e.onopen=()=>{this.readyState||(this.readyState=1,this.onopen?.())},e.onmessage=i=>this.onmessage?.({data:i.data}),e.addEventListener("b",i=>{let s=atob(i.data),r=new Uint8Array(s.length);for(let a=0;a<s.length;a++)r[a]=s.charCodeAt(a);this.onmessage?.({data:r.buffer})}),e.onerror=()=>this.close()}send(t){this.readyState===1&&(typeof t=="string"?this.out.push(t):this.state=btoa(String.fromCharCode(...new Uint8Array(t))),this.t||(this.t=setTimeout(()=>this.flush(),typeof t=="string"?8:40)))}async flush(){if(this.t=0,this.busy>2){this.t=setTimeout(()=>this.flush(),30);return}let t=[...this.out,this.state].filter(Boolean).join(`
`);if(this.out=[],this.state=null,!!t){this.busy++;try{(await fetch(this.url,{method:"POST",body:t})).status===410&&this.close()}catch{this.close()}this.busy--}}close(){this.readyState!==3&&(this.readyState=3,clearTimeout(this.t),this.es.close(),setTimeout(()=>this.onclose?.({}),0))}},af=class{constructor(t){this.on=t,this.samples=[],this.offset=0,this.rtt=0,this.open=!1,this.stop=!1,this.slow=!1,this.fails=0}connect(t){this.hello=t,this.stop=!1,clearTimeout(this.swapT);let e=this.ws=this.dial(),i=!1;e.onopen=()=>{clearTimeout(s),this.fails=0,i=!0,this.open=!0,this.samples=[],this.send({t:"hello",...this.hello()}),this.sync(),this.on({t:"open"})};let s=setTimeout(()=>{!i&&this.ws===e&&(this.slow=!this.slow,e.onclose=null,e.close(),this.lost(e,!1))},6e3);this.listen(e),e.onclose=()=>{clearTimeout(s),!i&&++this.fails>=2&&(this.fails=0,this.slow=!this.slow),this.lost(e,i)},clearInterval(this.timer),this.timer=setInterval(()=>this.ping(),1e3)}dial(){let t=(document.querySelector("meta[name=chalk-server]")?.content||`${location.protocol==="https:"?"wss":"ws"}://${location.host}`)+"/ws";if(this.slow)return new Up(t.replace(/^ws/,"http"));let e=new WebSocket(t);return e.binaryType="arraybuffer",e}sync(){for(let t=0;t<6;t++)setTimeout(()=>this.ping(),t*90)}lost(t,e){this.ws===t&&(this.open=!1,this.stop||(this.on({t:"down"}),setTimeout(()=>{this.ws===t&&!this.stop&&this.connect(this.hello)},e?150:500)))}listen(t){t.onmessage=e=>{if(this.ws!==t)return;if(typeof e.data!="string")return this.on({t:"snap",v:new DataView(e.data)});let i=JSON.parse(e.data);if(i.t==="pong"){let s=performance.now(),r=s-i.c;this.samples.push({rtt:r,off:i.s-(s-r/2)}),this.samples.length>12&&this.samples.shift();let a=this.samples.reduce((o,l)=>l.rtt<o.rtt?l:o);this.offset=a.off,this.rtt=r;return}i.t==="hi"&&(this.inst=i.inst,i.life&&this.plan(i.life*1e3-35e3)),this.on(i)}}plan(t){clearTimeout(this.swapT),this.swapT=setTimeout(()=>this.swap(),t)}swap(){let t=this.ws;if(this.stop||t?.readyState!==1)return;let e=this.dial(),i=()=>{this.ws===t&&(e.onmessage=e.onclose=null,e.close(),this.plan(4e3))},s=setTimeout(i,6e3);e.onclose=()=>{clearTimeout(s),i()},e.onopen=()=>e.send('{"t":"probe"}'),e.onmessage=r=>{let a;try{a=JSON.parse(r.data)}catch{return}if(a.t==="inst"){if(clearTimeout(s),a.inst!==this.inst||this.ws!==t)return i();t.onclose=null,this.ws=e,this.listen(e),e.onclose=()=>this.lost(e,!0),this.send({t:"hello",swap:!0,...this.hello()})}}}retry(){let t=this.ws;this.ws=null,t.onclose=null,t.close(),this.open=!1,setTimeout(()=>{!this.stop&&!this.ws&&this.connect(this.hello)},400)}ping(){this.ws?.readyState===1&&this.ws.send(`{"t":"ping","c":${performance.now()}}`)}send(t){this.ws?.readyState===1&&this.ws.send(JSON.stringify(t))}raw(t){this.ws?.readyState===1&&this.ws.bufferedAmount<4e3&&this.ws.send(t)}now(){return performance.now()+this.offset}};var io=n=>{let t=[],e=n.length;for(let i=0;i<e;i++){let[s,r,a,o]=[-1,0,1,2].map(l=>n[(i+l+e)%e]);for(let l=0;l<1;l+=.1)t.push([0,1].map(c=>Math.round(.5*(2*r[c]+(a[c]-s[c])*l+(2*s[c]-5*r[c]+4*a[c]-o[c])*l*l+(3*r[c]-s[c]-3*a[c]+o[c])*l**3))))}return t},so=[{id:"p1",name:"Kite Bay",env:"coast",desc:"Fast sweeps along the sea",pts:io([[120,420],[420,430],[720,420],[880,330],[860,180],[700,110],[560,190],[420,230],[280,120],[120,140],[50,280]])},{id:"p2",name:"Shoelace",env:"country",desc:"Crosses over itself on a bridge",pts:io([[80,470],[300,400],[520,270],[740,120],[900,110],[950,260],[860,420],[700,430],[520,270],[330,110],[130,90],[40,250]])},{id:"p3",name:"Paperclip",env:"forest",desc:"Long straights, slow hairpins",pts:io([[80,500],[500,505],[860,490],[930,400],[830,330],[500,335],[250,320],[200,240],[290,170],[600,180],[840,160],[890,80],[780,20],[400,25],[90,40],[20,240]])},{id:"p4",name:"Bell Street",env:"town",desc:"Tight corners between houses",pts:io([[100,480],[420,500],[640,400],[800,480],[940,400],[900,260],[760,210],[840,90],[700,20],[520,90],[470,240],[340,280],[240,160],[100,190],[40,340]])},{id:"p5",name:"Goat Pass",env:"hills",desc:"Mountain switchbacks",pts:io([[60,520],[500,530],[900,510],[960,420],[860,350],[640,400],[520,330],[640,240],[860,250],[930,150],[820,60],[600,110],[430,60],[330,160],[380,300],[240,390],[110,300],[40,400]])},{id:"p6",name:"The Dish",env:"country",desc:"Two bends, nowhere to hide",pts:io([[220,100],[500,90],[780,100],[930,200],[930,330],[780,430],[500,440],[220,430],[70,330],[70,200]])}];var Ux=0,Yr=0,vn={now:()=>(Yr||performance.now())-Ux,get paused(){return!!Yr},pause(){Yr||(Yr=performance.now())},resume(){Yr&&(Ux+=performance.now()-Yr,Yr=0)}};var dn=()=>Math.round(vn.now()),Fp=(n,t)=>String(n??"").replace(/[\u0000-\u001f<>]/g,"").trim().slice(0,t),Op=n=>({len:Math.round(n.len),corners:n.corners,bridges:n.bridges,straight:n.straight}),Sw=so.map(n=>({id:n.id,name:n.name,by:"",color:7,pts:n.pts,flip:!1,start:0,env:n.env,desc:n.desc,...Op(us(n.pts).track)}));function Fx(n,{urls:t,onKick:e,onChange:i,extra:s=[],recs:r={},rules:a={},roster:o=null,watch:l=!1}){let c=new Map,u=[];for(let F of s){let V=us(F.pts,F.flip,F.start||0);V.ok&&u.push({by:"",color:7,start:0,...F,...Op(V.track)})}for(let F of Sw)u.push({...F});for(let F of u)r[F.id]&&(F.rec=r[F.id]);let f={laps:3,grid:6,pace:"quick",time:"day",pens:!0,kind:"race",...a},h=1,d=1,p=0,x=null,g="lobby",m=(F,V)=>{F.ws?.open&&F.ws.send(JSON.stringify(V))},v=F=>{let V=JSON.stringify(F);for(let C of c.values())C.ws?.open&&C.ws.send(V)},y=()=>[...c.values()].filter(F=>F.ws);function M(){c.get(p)?.ws||(p=y()[0]?.id||0),i(),v({t:"lobby",phase:g,leader:p,set:f,urls:t(),players:[...c.values()].map(F=>({id:F.id,name:F.name,color:F.color,wins:F.wins,vote:F.vote,on:!!F.ws})),wall:u.map(F=>F.id)})}let w=F=>({t:"track",id:F.id,name:F.name,by:F.by,color:F.color,pts:F.pts,flip:F.flip,start:F.start,env:F.env,desc:F.desc||"",len:F.len,corners:F.corners,bridges:F.bridges,straight:F.straight,rec:F.rec?{name:F.rec.name,ms:F.rec.ms,color:F.rec.color}:null}),b=F=>{let V=new Set([...c.values()].map(C=>C.color));return Number.isInteger(F)&&tn[F]&&!V.has(F)?F:tn.findIndex((C,st)=>!V.has(st))};function _(F){c.delete(F.id);for(let V of c.values())u.some(C=>C.id===V.vote)||(V.vote=null)}let S=F=>[...c.values()].some(V=>V.token===F),E=()=>[...c.values()].filter(F=>F.ws||x?.cars.some(V=>V.id===F.id)).length>=10;function T(F){let V=[...c.values()].find(C=>C.token===F.token);if(V)V.name=F.name;else{for(let C of[...c.values()])c.size>=10&&!C.ws&&!x?.cars.some(st=>st.id===C.id)&&_(C);if(c.size>=10)return!1;for(;c.has(h)||x?.cars.some(C=>C.id===h);)h=h%199+1;V={id:h,token:F.token,name:F.name,color:b(F.color),wins:0,vote:null},h=h%199+1,c.set(V.id,V)}V.ws=F.ws,clearTimeout(V.bye),F.player=V,m(V,{t:"welcome",id:V.id,color:V.color,now:dn(),room:{code:z.code,name:z.name,main:z.main}});for(let C of u)m(V,w(C));return M(),x&&(V.loaded=!1,m(V,lt()),x.goAt&&m(V,{t:"go",at:x.goAt}),g==="results"&&m(V,x.results)),!0}function I(F,V){let C=[...c.values()].find(st=>st.token===F.token);return C?(C.ws=F.ws,clearTimeout(C.bye),F.player=C,m(C,{t:"resumed"}),M(),x&&x.id!==V?(C.loaded=!1,m(C,lt())):!x&&V&&m(C,{t:"tolobby"}),x&&(x.goAt&&m(C,{t:"go",at:x.goAt}),g==="results"&&m(C,x.results)),!0):T(F)}function D(F,V){let C=F.player;if(F.player=null,!C||C.ws!==F.ws)return;C.ws=null;let st=x?.cars.find(it=>it.id===C.id);st&&(st.auto=!0),V?_(C):C.bye=setTimeout(()=>{!C.ws&&!x?.cars.some(it=>it.id===C.id)&&(_(C),M())},15e3),y().length||(x=null,g="lobby",L=dn()),M(),yt()}let L=dn(),B=0,z={...n,enter:T,resume:I,leave:D,tick:xe,holds:S,full:E,message:(F,V)=>F.player&&Z(F.player,V),state:(F,V)=>F.player&&Ht(F.player,V),rename:F=>{F.player&&(F.player.name=F.name,M())},invite:()=>{f.grid=0},get count(){return y().length},get phase(){return g},get idle(){return y().length?0:dn()-L},close(){for(let F of c.values())clearTimeout(F.bye)}};function Z(F,V){let C=F.id===p;switch(V.t){case"me":return V.name&&(F.name=Fp(V.name,12)||F.name),g==="lobby"&&Number.isInteger(V.color)&&V.color!==F.color&&(F.color=b(V.color)===V.color?V.color:F.color),M();case"vote":return u.some(st=>st.id===V.id)&&(F.vote=F.vote===V.id?null:V.id),M();case"draw":{if(!Array.isArray(V.pts)||V.pts.length>400||dn()-(F.lastDraw||-9e9)<700)return;F.lastDraw=dn();let st=V.pts.filter(Gt=>Array.isArray(Gt)&&Number.isFinite(Gt[0])&&Number.isFinite(Gt[1])).map(Gt=>[Math.round(Math.max(-5e3,Math.min(5e3,Gt[0]))),Math.round(Math.max(-5e3,Math.min(5e3,Gt[1])))]),it=Number.isFinite(V.start)?Math.max(-1,Math.min(1,V.start)):0,Ft=us(st,!!V.flip,it);if(!Ft.ok)return m(F,{t:"toast",msg:Ft.msg});let ot={id:"t"+d++,name:Fp(V.name,18)||F.name+"'s loop",by:F.name,color:F.color,pts:st,flip:!!V.flip,start:it,env:kl.includes(V.env)?V.env:"country",...Op(Ft.track)};V.rec&&Number.isFinite(V.rec.ms)&&V.rec.ms>8e3&&V.rec.ms<9e5&&(ot.rec={name:Fp(V.rec.name,12)||"A friend",ms:Math.round(V.rec.ms),color:7});let ge=u.filter(Gt=>!Gt.id.startsWith("p"));if(ge.length>=16){let Gt=u.indexOf(ge[0]);u.splice(Gt,1);for(let Qt of c.values())Qt.vote===ge[0].id&&(Qt.vote=null)}return u.unshift(ot),F.vote=ot.id,v(w(ot)),M()}case"set":return C?(Hu.includes(V.laps)&&(f.laps=V.laps),Gu.includes(V.grid)&&(f.grid=V.grid),typeof V.pens=="boolean"&&(f.pens=V.pens),(V.kind==="race"||V.kind==="practice")&&(f.kind=V.kind),Object.hasOwn(Ep,V.pace)&&(f.pace=V.pace),vx.includes(V.time)&&(f.time=V.time),M()):void 0;case"start":C&&g!=="race"&&j(V.again?x?.wallId:null);return;case"restart":C&&x&&y().length===1&&j(x.wallId);return;case"lobby":if(C&&x){x=null,g="lobby";for(let st of[...c.values()])st.ws||_(st);v({t:"tolobby"}),M()}return;case"loaded":return F.loaded=!0,yt();case"ghost":{let st=u.find(it=>it.id===V.id);if(!st?.rec||st.rec.pid!==F.id||st.rec.ms!==V.ms||!Array.isArray(V.d)||V.d.length>7200||V.d.length%3||!V.d.every(Number.isFinite))return;st.rec.ghost=V.d;return}case"touch":{let st=x?.cars.find(Ft=>Ft.id===F.id),it=x?.cars.find(Ft=>Ft.id===V.id);return!x||g!=="race"||!st||!it||st===it||st.auto||![V.v,V.f,V.along].every(Number.isFinite)||Math.hypot(st.x-it.x,st.z-it.z)>25||(st.flags|it.flags)&rr?void 0:(Rt(st,it,V),x.pens&&q(st,it,V,dn()))}case"back":{let st=x?.cars.find(it=>it.id===F.id);st&&st.auto&&!st.done&&(st.auto=!1,st.at=dn(),m(F,{t:"control",x:st.x,z:st.z,yaw:st.yaw,vx:st.vx,vz:st.vz,i:st.i,prog:st.prog,pi:st.pi,ers:st.ers,pen:st.pen}));return}case"kick":if(C&&V.id!==F.id){let st=c.get(V.id);st&&g==="lobby"&&(st.ws?e(st.token):_(st),M())}return}}let $=[{name:"Okafor",how:"Sits close and looks for a gap at every corner.",hunt:1,aggr:.7,push:.4},{name:"Lindqvist",how:"Hard to pass. Covers the inside.",guard:1,def:.85,push:.6},{name:"Moreau",how:"The same lap, every lap.",flat:1,slip:.004},{name:"Tanaka",how:"Quick, and sometimes too quick.",wild:1,aggr:.6,slip:.07},{name:"Haddad",how:"Gets faster when the end is in sight.",late:1,aggr:.5},{name:"Pires",how:"Best starts on the grid.",jump:1,def:.5},{name:"Novak",how:"Races clean and leaves you room.",clean:1,aggr:.3,push:0},{name:"Baines",how:"Slow to start, then relentless.",late:1,hunt:1,aggr:.6,push:.5},{name:"Iyer",how:"Brakes later than is sensible.",wild:1,hunt:1,aggr:.85,push:.7,slip:.055},{name:"Duval",how:"Never puts a wheel wrong.",flat:1,clean:1,aggr:.3,push:.1,slip:.003}];function nt(F){let V=u.find(Ft=>Ft.id===F);if(V)return V;let C=new Map;for(let Ft of y())Ft.vote&&C.set(Ft.vote,(C.get(Ft.vote)||0)+1);let st=Math.max(0,...C.values()),it=st?u.filter(Ft=>C.get(Ft.id)===st):u;return it[Math.floor(Math.random()*it.length)]}function j(F){let V=nt(F),C=us(V.pts,V.flip,V.start).track,st=l?[]:y(),it=[];for(let A of[...c.values()])A.ws||_(A);let Ft=[...st].sort((A,W)=>A.wins-W.wins||Math.random()-.5),ot=Math.max(0,Math.min(10,f.grid)-st.length),ge=new Set(st.map(A=>A.color)),Gt=tn.map((A,W)=>W).filter(A=>!ge.has(A)),Qt=o?o.map(A=>$.find(W=>W.name===A)).filter(Boolean):[...$].sort(()=>Math.random()-.5);for(let A=0;A<ot;A++){let W=ar(200+A),_t=Qt[A];W.how=_t.how,W.bot={..._t,base:Ep[f.pace]*(1-A*.007),pace:.8,lane:_t.guard?1.1:(A%5-2)*.5,react:_t.jump?0:120+Math.random()*380,form:0},f.pace==="easy"&&(W.bot.aggr=(_t.aggr??.4)*.45,W.bot.push=(_t.push??.3)*.4),W.name=_t.name,W.color=Gt[A],it.push(W)}for(let A of Ft){let W=ar(A.id);W.name=A.name,W.color=A.color,W.bot={base:.9,pace:.9,lane:0,react:0,tame:1},W.human=!0,it.push(W)}let N=f.kind==="practice";it.forEach((A,W)=>{zl(C,A,W),A.wet=f.time==="rain",A.pen=0,A.cuts=0,A.noted=0,A.slot=W,A.auto=!A.human,A.stamp=A.at=0,A.best=0,A.last=0,A.lap=0,A.done=0,A.stuck=0,A.sb=A.sAt=0,A.pbs=[0,0,0],A.laps=[],A.hist=[],A.top=0,A.cut=!1});for(let A of st)A.loaded=!1;x={id:++B,wallId:V.id,w:V,track:C,packed:Nx(C),cars:it,laps:N?999:f.laps,practice:N,pens:f.pens&&!N,inc:[],pairs:new Map,met:new Map,time:f.time,goAt:0,made:dn(),endAt:0,ord:[],sbest:[0,0,0],fl:null},g="race",M(),v(lt())}let lt=()=>({t:"race",id:x.id,track:x.packed,name:x.w.name,by:x.w.by,color:x.w.color,wall:x.wallId,env:x.w.env,desc:x.w.desc||"",rec:x.w.rec?{name:x.w.rec.name,ms:x.w.rec.ms,ghost:x.w.rec.ghost||null}:null,laps:x.laps,practice:x.practice,pens:x.pens,time:x.time,cars:x.cars.map(F=>({id:F.id,name:F.name,color:F.color,bot:!F.human,slot:F.slot,how:F.how}))});function yt(){if(!(!x||x.goAt||g!=="race"||y().filter(V=>x.cars.some(C=>C.id===V.id)&&!V.loaded).length&&dn()-x.made<15e3)){x.goAt=dn()+(l?400:x.practice?5200:8200);for(let V of x.cars)V.at=x.goAt;v({t:"go",at:x.goAt})}}function Ht(F,V){if(!x||g!=="race"||V.byteLength<31)return;let C=new DataView(V.buffer,V.byteOffset,V.byteLength);if(C.getUint8(0)!==1)return;let st=x.cars.find(Gt=>Gt.id===F.id);if(!st||st.auto||st.done)return;let it=C.getUint32(1,!0),Ft=[5,9,13,17,21,25].map(Gt=>C.getFloat32(Gt,!0));if(!Ft.every(Number.isFinite))return;if(!x.goAt||dn()<x.goAt-50){st.at=dn();return}let ot=st.prog,ge=st.stamp||x.goAt;[st.x,st.z,st.yaw,st.vx,st.vz,st.r]=Ft,st.steer=C.getInt8(29)/100,st.flags=C.getUint8(30)&127,st.stamp=Math.min(it,dn()+5),st.at=dn(),st.speed=st.vx*Math.sin(st.yaw)+st.vz*Math.cos(st.yaw),Hi(x.track,st),st.dist>40&&Hi(x.track,st,!0),Jt(st,ot,ge,st.stamp)}function Jt(F,V,C,st){let it=Ju(x.track,F),Ft=x.track.len,ot=Ft/3;if(F.done)return;if(F.speed>F.top&&(F.top=F.speed),!F.cut&&Math.abs(F.d)>_x&&F.speed>12&&F.prog>0&&!(F.flags&rr)){F.cut=!0;let bt=c.get(F.id);bt&&!F.auto&&m(bt,{t:"cut"}),J(F)}for(let bt=Math.floor(V/ot)+1;bt<=Math.floor(F.prog/ot);bt++)if(bt>=1&&bt>F.sb){let Lt=C+(st-C)*Math.min(1,Math.max(0,(bt*ot-V)/(F.prog-V||1)))-x.goAt,ut=Math.round(Lt-F.sAt),dt=(bt-1)%3;F.sAt=Lt,F.sb=bt;let Ot=!x.sbest[dt]||ut<x.sbest[dt],Yt=!F.pbs[dt]||ut<F.pbs[dt];Ot&&(x.sbest[dt]=ut),Yt&&(F.pbs[dt]=ut),v({t:"sec",id:F.id,k:dt,ms:ut,c:Ot?2:Yt?1:0})}if(!it)return;let ge=Math.floor(F.prog/Ft)*Ft;if(ge/Ft<=F.lap)return;let Gt=C+(st-C)*Math.min(1,Math.max(0,(ge-V)/(F.prog-V||1)))-x.goAt,Qt=Gt-F.last;F.lap++,F.last=Gt;let N=!F.cut,A=Math.round(Qt);F.cut=!1,F.laps.push(N?A:-A),N&&(!F.best||Qt<F.best)&&(F.best=Qt);let W=N&&(!x.fl||A<x.fl.ms);W&&(x.fl={id:F.id,ms:A}),F.hist.push(Ct().indexOf(F)+1);let _t=x.w,pt=c.get(F.id);if(N&&pt&&!F.auto&&(!_t.rec||A<_t.rec.ms)&&(_t.rec={name:F.name,ms:A,color:F.color,pid:F.id},m(pt,{t:"record",id:_t.id,ms:A}),v(w(_t))),v({t:"lap",id:F.id,lap:F.lap,ms:A,ok:N,fl:W,total:Math.round(Gt)}),F.lap>=x.laps&&!F.done){F.done=Math.round(Gt),F.auto=!0,F.bot.pace=.72,F.bot.done=1;let bt=dn()+(F.human?45e3:7e4);(!x.endAt||F.human&&!x.humanIn&&bt<x.endAt)&&(x.endAt=bt,v({t:"closing",at:bt})),F.human&&(x.humanIn=!0)}}let at=F=>F.done+F.pen*1e3;function X(F,V,C){!x.pens||F.done&&x.fin||(F.pen+=V,v({t:"pen",id:F.id,sec:V,why:C,pen:F.pen}))}function J(F){x.pens&&(F.cuts++,F.cuts===3?v({t:"warn",id:F.id}):F.cuts>3&&X(F,5,"track limits"))}function q(F,V,C,st){if(C.v<5.5)return;let it=St(F,V);if(st-(x.pairs.get(it)||-9e9)<5e3||(x.pairs.set(it,st),v({t:"hit",a:F.id,b:V.id,v:Math.round(C.v)}),Math.abs(C.f)<1.6||C.along<4||st-x.goAt<7e3))return;let Ft=C.f>0?F:V,ot=C.f>0?V:F;x.inc.push({at:st+2e3,front:Ft,rear:ot,v:C.along,u:Ft.speed,off:Ft.flags&ii})}function Y(F){if(!x.pens)return;let V=x.cars;for(let C=0;C<V.length;C++)for(let st=C+1;st<V.length;st++){let it=tf(V[C],V[st]);it&&it.v>5.5&&q(V[C],V[st],it,F)}for(;x.inc.length&&x.inc[0].at<F;){let C=x.inc.shift(),st=C.front;st.done||C.rear.done||C.off||F-(C.rear.judged||-9e9)<12e3||(st.flags&ii&&st.prog<C.rear.prog+40||st.speed<C.u*.5&&st.speed<et(st)*.5||C.v>9&&st.prog<C.rear.prog)&&(C.rear.judged=F,X(C.rear,C.v>15?10:5,"causing a collision"))}}let et=F=>x.track.v[F.i];function Rt(F,V,C){if(![C.jx,C.jz,C.x,C.z].every(Number.isFinite)||Math.hypot(C.x-V.x,C.z-V.z)>8)return;let st=St(F,V),it=dn();if(it-(x.met.get(st)||-9e9)<240)return;x.met.set(st,it);let Ft=Math.hypot(C.jx,C.jz),ot=Ft>45?45/Ft:1;if(V.auto)Xr(V,-C.jx*ot,-C.jz*ot,C.x,C.z);else{let ge=c.get(V.id);ge&&m(ge,{t:"shove",id:F.id,jx:-C.jx*ot,jz:-C.jz*ot,x:C.x,z:C.z})}}let St=(F,V)=>Math.min(F.id,V.id)*1e3+Math.max(F.id,V.id);function Ct(){return[...x.cars].sort((V,C)=>x.practice?(V.best||9e9)-(C.best||9e9)||V.slot-C.slot:V.done&&C.done?at(V)-at(C):V.done?-1:C.done?1:C.prog-V.prog||V.slot-C.slot)}function le(){if(!x.practice&&x.cars.some(C=>C.done)){for(let C of x.cars)if(!C.done){let st=dn()-x.goAt;C.done=Math.round(st+Math.max(.1,x.laps*x.track.len-C.prog)/Math.max(15,C.prog/st*1e3)*1e3),C.proj=!0}}let F=Ct();g="results";let V=F.find(C=>C.done&&C.human&&!C.proj)&&F[0].human?c.get(F[0].id):null;V&&V.wins++,x.results={t:"results",name:x.w.name,rows:F.map((C,st)=>({id:C.id,name:C.name,color:C.color,bot:!C.human,pos:st+1,total:C.done&&at(C),proj:C.proj,pen:C.pen,best:Math.round(C.best),lap:C.lap,laps:C.laps,hist:C.hist,top:Math.round(C.top*3.6),slot:C.slot+1}))},v(x.results),M()}let ct=vn.now(),mt=0,Mt=0,Ut=new Uint8Array(276),wt=new DataView(Ut.buffer);function xe(){let F=vn.now();for(F-ct>250&&(ct=F-250);F-ct>=zi*1e3;)ct+=zi*1e3,x&&g!=="lobby"&&x.goAt&&ct>=x.goAt&&se(ct);if(x&&g!=="lobby"&&F-mt>=1e3/zu-2&&(mt=F,we()),x&&g==="race"&&F-Mt>250){Mt=F,yt();let V=Ct(),C=x.track.len,st=V.map(ot=>[ot.id,ot.lap,Math.round(ot.prog),ot.done,ot.pen,Math.round(ot.best||0)]);v({t:"ord",o:st});let it=x.cars.filter(ot=>ot.human),Ft=()=>x.cars;x.goAt&&!(x.practice&&it.some(ot=>c.get(ot.id)?.ws))&&((it.length?it:Ft()).every(ot=>ot.done||ot.human&&!c.get(ot.id)?.ws)||x.endAt&&dn()>x.endAt)&&(x.fin?dn()>x.fin&&le():x.fin=dn()+2500)}}function se(F){let{track:V,cars:C}=x,st=C.map(it=>{if(it.auto)return it;let Ft=it.ghost||(it.ghost=ar(it.id)),ot=Math.min(.15,Math.max(0,(F-it.stamp)/1e3));return it.stamp?(Object.assign(Ft,{x:it.x+it.vx*ot,z:it.z+it.vz*ot,vx:it.vx,vz:it.vz,yaw:it.yaw+it.r*ot,y:it.y,d:it.d,speed:it.speed,auto:!1,of:it}),Ft):it});for(let it of C){if(!it.auto)if(dn()-it.at>1500)it.auto=!0;else continue;let Ft=it.bot,ot=F-x.goAt,ge=it.prog/(x.laps*V.len),Gt=it.prog;it.done||(Ft.pace=Ft.base*(1+(Ft.late?-.02+.05*Math.max(0,ge):0)+(Ft.wild?.025*Math.sin(ot/5200+it.slot*2)+.012:0)+(Ft.flat?.006:0)+(Ft.form||0))),!it.human&&it.lap!==Ft.lapSeen&&(Ft.lapSeen=it.lap,Ft.form=Ft.flat?0:Math.max(-.012,Math.min(.012,(Ft.form||0)+(Math.random()-.5)*.014)));let Qt=Tx(V,it,Ft,st);ot<Ft.react?Qt.throttle=0:Ft.jump&&ot<3500&&(Qt.throttle=1),ju(V,it,Qt,zi,ef(it,st)*(Ft.hunt?1.25:1)),it.stuck=Math.abs(it.speed)<2.5||Math.sin(it.yaw)*it.cx+Math.cos(it.yaw)*it.cz<-.1?it.stuck+zi:Math.max(0,it.stuck-zi*2),it.stuck>2.2&&(Ku(V,it),it.stuck=0),it.stamp=Math.round(F),Jt(it,Gt,F-zi*1e3,F)}for(let it=0;it<C.length;it++)for(let Ft=it+1;Ft<C.length;Ft++){let ot=C[it],ge=C[Ft];if(!ot.auto&&!ge.auto)continue;let Gt=ot.auto?ot:st[it],Qt=ge.auto?ge:st[Ft],N=St(ot,ge),A=F-(x.met.get(N)||-9e9)<240,W=Qu(Gt,Qt,ot.auto,ge.auto,A&&!(ot.auto&&ge.auto));if(!W||ot.auto&&ge.auto||A||W.v<1.2)continue;x.met.set(N,F);let _t=ot.auto?ge:ot,pt=ot.auto?-1:1,bt=c.get(_t.id);bt&&m(bt,{t:"shove",id:ot.auto?ot.id:ge.id,jx:W.jx*pt,jz:W.jz*pt,x:W.x,z:W.z})}for(let it of C)it.auto&&Hi(V,it);Y(F)}function we(){wt.setUint8(0,2),wt.setUint32(1,dn(),!0),wt.setUint8(5,x.cars.length);let F=6;for(let C of x.cars)wt.setUint8(F,C.id),wt.setUint32(F+1,C.stamp||0,!0),wt.setFloat32(F+5,C.x,!0),wt.setFloat32(F+9,C.z,!0),wt.setFloat32(F+13,C.yaw,!0),wt.setInt16(F+17,Math.round(C.vx*100),!0),wt.setInt16(F+19,Math.round(C.vz*100),!0),wt.setInt16(F+21,Math.round(Math.max(-9,Math.min(9,C.r))*3e3),!0),wt.setInt8(F+23,Math.round(C.steer*100)),wt.setUint8(F+24,C.flags&127|(C.auto?Xu:0)),wt.setUint16(F+25,C.i,!0),F+=27;let V=Ut.slice(0,F);for(let C of c.values())C.ws?.open&&!(C.ws.queued>2e4)&&C.ws.send(V)}return z}var ql=class{constructor(t){this.on=t,this.rtt=0,this.open=!1,this.run=0}begin(t,e={}){this.end();let i=++this.run;this.open=!0,vn.resume(),this.room=Fx({code:"SOLO",name:"",group:"",main:!1},{urls:()=>[],onKick(){},onChange(){},...e});let s=r=>queueMicrotask(()=>{i===this.run&&this.on(typeof r=="string"?JSON.parse(r):{t:"snap",v:new DataView(r.buffer,r.byteOffset,r.byteLength)})});this.seat={token:"me",name:t.name,color:t.color,player:null,ws:{open:!0,queued:0,send:s}},this.room.enter(this.seat),this.timer=setInterval(()=>{vn.paused||this.room.tick()},4)}end(){this.run++,clearInterval(this.timer),this.room?.close(),this.room=null,this.open=!1,vn.resume()}send(t){this.room?.message(this.seat,t)}raw(t){this.room?.state(this.seat,new Uint8Array(t))}now(){return vn.now()}};var df={};Qm(df,{awake:()=>cf,beep:()=>Fs,camera:()=>Wp,decode:()=>hf,engines:()=>uf,gear:()=>Zl,muted:()=>ao,play:()=>Pi,probe:()=>Tw,quiet:()=>oo,raw:()=>Gp,scratch:()=>Jl,setMuted:()=>lf,sleep:()=>lo,tap:()=>Yp,thud:()=>Xp,tune:()=>qp,unlock:()=>Us,voice:()=>Vp,world:()=>ff});var Me=null,Jr,Hp,Yl,$r,of=0,Ii=null,cr=null,Bp=[],$l={},ao=!1;function Us(){if(Me){Me.state!=="running"&&Me.resume().catch(()=>{});return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Me=new n;let t=(l,c)=>{let u=Me.createGain();return u.gain.value=l,u.connect(c),u},e=(l,c,u,f)=>{let h=Me.createBiquadFilter();return h.type=l,h.frequency.value=c,h.Q.value=u,h.connect(f),h},i=Me.createDynamicsCompressor();i.threshold.value=-5,i.knee.value=4,i.ratio.value=14,i.attack.value=.002,i.release.value=.12,i.connect(Me.destination),Jr=t(ao?0:1,i),Yl=t(1,Jr);let s=e("peaking",2600,1,i);s.gain.value=4,Hp=t(ao?0:1,e("highpass",130,.7,s));let r=Me.createBuffer(1,Me.sampleRate,Me.sampleRate),a=r.getChannelData(0);for(let l=0;l<a.length;l++)a[l]=Math.random()*2-1;let o=Me.createBufferSource();o.buffer=r,o.loop=!0,o.start(),ro={g:t(0,Jr)},ro.f=e("bandpass",3400,.9,ro.g),o.connect(ro.f),Me.resume?.().catch(()=>{}),Ew(t,e)}var ro,ww=Float32Array.from({length:1025},(n,t)=>{let e=t/512-1;return Math.tanh(e*2+.3*e*e)});async function Ew(n,t){try{let[c,u]=await Promise.all([fetch("sounds.json").then(f=>f.json()),fetch("sounds.mp3").then(f=>f.arrayBuffer())]);cr=await hf(u),Ii=c}catch{return}let e=Me.createConvolver(),i=Ii.room,s=Math.round(i[1]*cr.sampleRate),r=Me.createBuffer(2,s,cr.sampleRate),a=cr.getChannelData(0),o=Math.round(i[0]*cr.sampleRate);for(let c of[0,1]){let u=r.getChannelData(c),f=c?Math.round(.007*cr.sampleRate):0;for(let h=0;h<s;h++)u[h]=a[o+h+f]||0}e.buffer=r,e.connect(Jr),$r=n(.1,e);let l=(c,u)=>{let f=Me.createBufferSource(),h=n(0,u);return f.buffer=cr,f.loop=!0,f.loopStart=Ii[c][0],f.loopEnd=Ii[c][0]+Ii[c][1],f.connect(h),f.start(0,Ii[c][0]+Math.random()*Ii[c][1]),{s:f,g:h,f:Ii[c][2]||0,v:-1}};for(let c=0;c<3;c++){let u=Me.createStereoPanner?Me.createStereoPanner():null,f=n(0,u||Yl);u?(u.connect(Yl),u.connect($r)):f.connect($r);let h=t("lowpass",9e3,.5,f),d=t("peaking",380,.55,h),p=t("peaking",2700,.8,d),x=Me.createWaveShaper(),g=n(1,x);x.curve=ww,x.oversample="2x",x.connect(t("highpass",38,.7,p)),Bp.push({bus:f,lp:h,body:d,bite:p,drive:g,pan:u,on:(c?[1,3,5]:[0,1,2,3,4,5]).map(m=>l("on"+m,g)),off:(c?[1]:[0,1,2]).map(m=>l("off"+m,g)),rev:160,load:0,gear:1,cut:0})}for(let c of["scrape","squeal","kerb","dirt","wind","rain","spray","crowd"])$l[c]=l(c,Yl);$l.squeal.g.connect($r)}function lf(n){ao=n,Me&&(kp(),Hp.gain.setTargetAtTime(n?0:1,Me.currentTime,.03))}var kp=()=>Jr.gain.setTargetAtTime(ao?0:of?.5:1,Me.currentTime,of?.06:.35),cf=()=>Me?.state==="running"&&!ao;function Gp(n,t){let e=Me.createBuffer(1,n.length,t);return e.copyToChannel(n,0),e}var hf=n=>new Promise((t,e)=>Me.decodeAudioData(n,t,e));function Vp(n,t,e){let i=Me.createBufferSource();i.buffer=n,i.playbackRate.value=t,i.connect(Hp),of++,kp();let s=!1,r=a=>{s||(s=!0,of--,kp(),a&&e())};return i.onended=()=>r(!0),i.start(),()=>{r(!1);try{i.stop()}catch{}}}function Pi(n,t=1,e=1,i=0){if(!Ii?.[n])return;let s=Me.createBufferSource(),r=Me.createGain();s.buffer=cr,s.playbackRate.value=e,r.gain.value=t,s.connect(r);let a=r;i&&Me.createStereoPanner&&(a=Me.createStereoPanner(),a.pan.value=i,r.connect(a)),a.connect(Yl),$r&&a.connect($r),s.start(0,Ii[n][0],Ii[n][1])}function Zl(n){n=Math.max(0,n);let t=Math.min(7,Math.floor(n/11)),e=t*11;return{n:t+1,rpm:t>=7?.55+Math.min(.45,(n-77)/14):(t?.5:.15)+(t?.5:.85)*(n-e)/11}}var kx=(n,t,e,i)=>{(Math.abs(t-n.v)>.004||t===0&&n.v)&&(n.v=t,n.g.gain.setTargetAtTime(t,e,i))};function Ox(n,t,e,i,s){let r=0;for(;r<n.length-2&&n[r+1].f<t;)r++;let a=n[r],o=n[r+1],l=o?Math.max(0,Math.min(1,(t-a.f)/(o.f-a.f))):0;n.forEach((c,u)=>{let f=u===r?Math.cos(l*1.5708):o&&u===r+1?Math.sin(l*1.5708):0;f>.003&&c.s.playbackRate.setTargetAtTime(t/c.f*i,s,.012),kx(c,f*e,s,.02)})}var zp={chase:{lp:12500,body:5,bite:3,room:.16,wind:.45,me:1},close:{lp:14500,body:6,bite:4,room:.13,wind:.5,me:1.08},halo:{lp:9e3,body:9,bite:1,room:.05,wind:.9,me:1.12},tv:{lp:15e3,body:3,bite:5,room:.42,wind:.1,me:1.25}},Zr=zp.chase;function Wp(n){let t=zp[n]||zp.chase;t===Zr||!Me||(Zr=t,$r?.gain.setTargetAtTime(t.room,Me.currentTime,.08))}function uf(n,t=.016){if(!Bp.length)return;let e=Me.currentTime;Bp.forEach((i,s)=>{let r=n[s];if(!r){i.live&&(i.bus.gain.setTargetAtTime(0,e,.08),i.live=!1);return}let a=r.rpm??Zl(r.u).rpm,o=r.gear??Zl(r.u).n,l=i.id!==r.id||!i.live;i.id=r.id,i.live=!0;let c=82+224*a;if(l&&(i.rev=c,i.gear=o),o!==i.gear){let d=o>i.gear;i.gear=o,r.u>6&&r.vol>.15&&(d&&r.gas?(i.cut=.05,i.kick=.09,Pi("up",.95*r.vol,.95+Math.random()*.1,r.pan)):d||(i.blip=.09,Pi("down",.7*r.vol,.95+Math.random()*.1,r.pan),Pi("pop"+(Math.random()*3|0),.95*r.vol,.9+Math.random()*.25,r.pan)))}i.cut=Math.max(0,i.cut-t),i.blip=Math.max(0,(i.blip||0)-t),i.rev+=(c*(i.blip?1.12:1)-i.rev)*Math.min(1,t*(c<i.rev?30:38)),i.load+=((i.blip||r.gas?1:0)-i.load)*Math.min(1,t*(r.gas?22:14)),!r.gas&&i.load>.6&&a>.55&&r.vol>.15&&Math.random()<.8&&Pi("pop"+(Math.random()*3|0),.8*r.vol*a,.8+Math.random()*.4,r.pan),i.kick=Math.max(0,(i.kick||0)-t),i.n=(i.n||0)+t;let u=1+.006*Math.sin(i.n*41)+.004*Math.sin(i.n*67+1)+(Math.random()-.5)*.004,f=r.gas&&a>.985&&r.me?.75+.25*Math.sign(Math.sin(e*95)):1,h=i.load*(i.cut?.06:i.kick?1.35:1)*f;Ox(i.on,i.rev*u,h,r.dop||1,e),Ox(i.off,i.rev*u,(1-i.load)*.9,r.dop||1,e),i.drive.gain.setTargetAtTime(.75+.75*a*i.load,e,.03),i.bite.gain.setTargetAtTime((r.me?Zr.bite:2)+4*a*i.load-2,e,.05),i.bus.gain.setTargetAtTime(r.vol*(r.me?Zr.me:1)*.4,e,.04),i.lp.frequency.setTargetAtTime(Math.max(700,(r.me?Zr.lp:11e3)/(1+(r.dist||0)/55)),e,.06),i.body.gain.setTargetAtTime(r.me?Zr.body:2,e,.1),i.pan?.pan.setTargetAtTime(r.pan||0,e,.05)})}function ff({scrape:n=0,slide:t=0,kerb:e=0,dirt:i=0,u:s=0,rain:r=0,spray:a=0,crowd:o=0}){if(!$l.wind)return;let l=Me.currentTime,c=(f,h,d)=>{d&&$l[f].s.playbackRate.setTargetAtTime(d,l,.06),kx($l[f],h,l,.06)},u=Math.min(1,s/85);c("scrape",n*.9*Math.min(1,s/14),.75+u*.5),c("squeal",t*.7*(r?.35:1),.86+u*.22),c("kerb",e*.9*Math.min(1,s/20),Math.max(.4,s/38)),c("dirt",i*.8*Math.min(1,s/14),.7+u*.5),c("wind",u*u*.62*Zr.wind,.75+u*.7),c("rain",r*.42),c("spray",a*.5*u,.8+u*.3),c("crowd",o*.55)}function oo(){Me&&(uf([]),ff({}))}function Fs(n=440,t=.16,e=.3,i="sine"){if(!Me)return;let s=Me.createOscillator(),r=Me.createGain(),a=Me.currentTime;s.type=i,s.frequency.value=n,r.gain.setValueAtTime(0,a),r.gain.linearRampToValueAtTime(e*.7,a+.006),r.gain.exponentialRampToValueAtTime(.001,a+t),s.connect(r),r.connect(Jr),s.start(),s.stop(a+t)}var Bx=0;function Xp(n){!Me||Me.currentTime-Bx<.12||(Bx=Me.currentTime,Pi(n>16?"smash":n>5?"crunch":"bump",Math.min(1.3,.3+n*.06),.85+Math.random()*.3))}function qp(){Pi("good",.8)}function lo(n){Me&&(n?Me.suspend():Me.resume())?.catch?.(()=>{})}function Jl(n){Me&&(ro.g.gain.setTargetAtTime(Math.min(.2,n*.013),Me.currentTime,.02),ro.f.frequency.setTargetAtTime(2600+Math.min(2200,n*60),Me.currentTime,.04))}function Yp(){Pi("tick",.55)}var Tw=()=>({state:Me?.state,sounds:!!Ii,out:Jr,A:Me});var $p={};function Jp(n,t){if(!$p[t]){let e=document.createElement("canvas");e.width=e.height=96;let i=e.getContext("2d"),s=i.createImageData(96,96),r=parseInt(t.slice(1),16);for(let a=0;a<s.data.length;a+=4)s.data[a]=r>>16,s.data[a+1]=r>>8&255,s.data[a+2]=r&255,s.data[a+3]=Math.random()<.16?70:190+Math.random()*65;i.putImageData(s,0,0),$p[t]=e}return n.createPattern($p[t],"repeat")}var Kl=(n,t,e)=>{n.beginPath(),t.forEach((i,s)=>s?n.lineTo(i[0],i[1]):n.moveTo(i[0],i[1])),e&&n.closePath()};function ho(){let n="http://www.w3.org/2000/svg",t=document.createElementNS(n,"svg"),e=document.createElementNS(n,"use");return e.setAttribute("href","#car"),t.setAttribute("class","car"),t.setAttribute("viewBox","0 0 86 40"),t.setAttribute("aria-hidden","true"),t.append(e),t}var co=new Map;function mf(n){if(!co.has(n.id)){let t=us(n.pts,n.flip,n.start||0);co.set(n.id,t.ok?t.track:null),co.size>60&&co.delete(co.keys().next().value)}return co.get(n.id)}function Gx(n,t,e,{color:i="#ffffff",w:s=4,full:r=!0,u:a=1,trace:o}={}){let l=t.n,c=[];for(let h=0;h<l;h+=2)c.push(e(h));if(n.save(),n.lineJoin=n.lineCap="round",r&&t.bridges){n.lineWidth=s*3,n.strokeStyle="rgba(255,255,255,.2)";for(let h=0;h<l;h++)t.h[h]>4&&(Kl(n,[e(h),e((h+1)%l)]),n.stroke())}n.strokeStyle=Jp(n,i),n.lineWidth=s,Kl(n,c,!0),n.stroke(),o&&(n.strokeStyle="#ffd21f",n.lineWidth=s*.6,Kl(n,o),n.stroke());let u=h=>{let d=e((h-2+l)%l),p=e((h+2)%l),x=Math.hypot(p[0]-d[0],p[1]-d[1])||1;return[(p[0]-d[0])/x,(p[1]-d[1])/x]},f=(h,d,p,x)=>{let g=e(h),m=u(h);n.strokeStyle=x,n.lineWidth=p,n.lineCap="butt",n.beginPath(),n.moveTo(g[0]-m[1]*d,g[1]+m[0]*d),n.lineTo(g[0]+m[1]*d,g[1]-m[0]*d),n.stroke()};if(f(0,s*2.6,Math.max(3,s*1.3),"#ffd21f"),r){n.textAlign="center",n.textBaseline="middle";let h=e(0),d=u(0),p=[h[0]+d[1]*25*a,h[1]-d[0]*25*a];n.lineCap="round",n.strokeStyle="#ffd21f",n.lineWidth=2.5*a,n.beginPath(),n.moveTo(p[0]-d[0]*15*a,p[1]-d[1]*15*a),n.lineTo(p[0]+d[0]*15*a,p[1]+d[1]*15*a);for(let g of[-1,1])n.moveTo(p[0]+d[0]*15*a,p[1]+d[1]*15*a),n.lineTo(p[0]+d[0]*7*a-d[1]*6*a*g,p[1]+d[1]*7*a+d[0]*6*a*g);n.stroke();let x=t.cn.map(([g,m])=>{let v=e(g),y=u(g),M=24*a*-m;return[v[0]-y[1]*M,v[1]+y[0]*M]}).concat([p]);n.font=`600 ${15*a}px "Barlow Condensed",sans-serif`;for(let[g,m]of[[Math.round(l/3),"S1"],[Math.round(l*2/3),"S2"],[t.trap,"Trap"]]){let v=e(g),y=u(g);f(g,9*a,2*a,"#ffffff"),n.fillStyle="#cfe0ff";let M=E=>[v[0]+y[1]*E*a,v[1]-y[0]*E*a],w=E=>Math.min(...x.map(T=>Math.hypot(T[0]-E[0],T[1]-E[1]))),b=M(22),_=M(-22),S=w(b)>26*a||w(b)>=w(_)?b:_;n.fillText(m,S[0],S[1])}n.font=`700 ${16*a}px "Barlow Condensed",sans-serif`,t.cn.forEach(([g,m],v)=>{let y=e(g),M=u(g),w=24*a*-m,b=y[0]-M[1]*w,_=y[1]+M[0]*w;n.beginPath(),n.arc(b,_,12*a,0,7),n.fillStyle="#ffffff",n.fill(),n.fillStyle="#0c2a6b",n.fillText(v+1,b,_+a)})}n.restore()}function Aw(n,t,e,i){let s=1e9,r=1e9,a=-1e9,o=-1e9;for(let c=0;c<n.n;c++)s=Math.min(s,n.x[c]),a=Math.max(a,n.x[c]),r=Math.min(r,n.z[c]),o=Math.max(o,n.z[c]);let l=Math.min((t-i*2)/(a-s),(e-i*2)/(o-r));return{k:l,x:t/2-(s+a)/2*l,y:e/2-(r+o)/2*l}}function uo(n,t,e={}){let i=n.getBoundingClientRect(),s=e.size?1:Math.min(2,devicePixelRatio||1),r=e.size?e.size[0]:i.width,a=e.size?e.size[1]:i.height;if(r<4||a<4)return;n.width=r*s,n.height=a*s;let o=n.getContext("2d");o.scale(s,s);let l=e.u||Math.max(.62,Math.min(1.05,a/420)),c=Aw(t,r,a,e.full===!1?r*.07:46*l);Gx(o,t,u=>[t.x[u]*c.k+c.x,t.z[u]*c.k+c.y],{u:l,w:e.full===!1?Math.max(2.5,r/62):5*l,...e,trace:e.trace?.map(u=>[u[0]*c.k+c.x,u[1]*c.k+c.y])})}function Kp(n,t){if(n.length<3)return n;let e=new Uint8Array(n.length);e[0]=e[n.length-1]=1;let i=[[0,n.length-1]];for(;i.length;){let[s,r]=i.pop(),[a,o]=n[s],l=n[r][0]-a,c=n[r][1]-o,u=Math.hypot(l,c),f=t,h=-1;for(let d=s+1;d<r;d++){let p=u?Math.abs((n[d][0]-a)*c-(n[d][1]-o)*l)/u:Math.hypot(n[d][0]-a,n[d][1]-o);p>f&&(f=p,h=d)}h>0&&(e[h]=1,i.push([s,h],[h,r]))}return n.filter((s,r)=>e[r])}var pf=class{constructor(t,e){this.cv=t,this.onChange=e,this.color="#ffffff",this.past=[],this.blank();let i=null,s="",r=o=>{let l=t.getBoundingClientRect();return[o.clientX-l.left,o.clientY-l.top]},a=(o,l,c)=>Math.hypot(o[0]-l[0],o[1]-l[1])<c;t.addEventListener("pointerdown",o=>{if(i!==null||this.anim)return;o.preventDefault(),i=o.pointerId;try{t.setPointerCapture(i)}catch{}let l=r(o);if(this.res?.ok&&a(l,this.pt(0),30)){s="start",this.save();return}this.save(),s="draw",this.open&&a(l,this.raw[this.raw.length-1],34)?this.res=null:(this.blank(),this.raw=[l]),this.tip=l,this.read(!0),this.live=!0,this.open=!1,this.tell()}),t.addEventListener("pointermove",o=>{if(o.pointerId===i){if(s==="start"){let l=r(o),c=this.res.track,u=0,f=1e9;for(let x=0;x<c.n;x++){let g=this.pt(x),m=Math.hypot(g[0]-l[0],g[1]-l[1]);m<f&&(f=m,u=x)}let d=this.start+u/c.n;d>.5&&(d-=1),d<-.5&&(d+=1);let p=us(this.pts,this.flip,d);p.ok&&p.track.startOk?(this.start=d,this.res=p,this.note=""):this.note="The start line needs a flat, straight bit of track.",this.tell();return}for(let l of o.getCoalescedEvents?.().length?o.getCoalescedEvents():[o]){let c=r(l),u=this.raw[this.raw.length-1],f=[u[0]+(c[0]-u[0])*.55,u[1]+(c[1]-u[1])*.55],h=Math.hypot(f[0]-u[0],f[1]-u[1]);this.tip=c,h>1.4&&(this.raw.push(f),Jl(h*1.8),clearTimeout(this.hush),this.hush=setTimeout(()=>Jl(0),60))}this.queue(),o.timeStamp-(this.readAt||0)>80&&(this.readAt=o.timeStamp,this.read())}});for(let o of["pointerup","pointercancel"])t.addEventListener(o,l=>{l.pointerId===i&&(i=null,this.live=!1,Jl(0),s==="draw"&&(this.raw.length>1&&this.tip&&this.raw.push(this.tip),this.tip=null,this.read(),this.finish(!1)))});addEventListener("resize",()=>{document.body.dataset.screen==="draw"&&(this.size(),this.frame())}),t.addEventListener("keydown",o=>{let l=o.shiftKey?40:10,c={ArrowLeft:[-l,0],ArrowRight:[l,0],ArrowUp:[0,-l],ArrowDown:[0,l]}[o.key];if(this.cur||(this.cur=[this.w/2,this.h/2]),c)this.cur=[Math.max(0,Math.min(this.w,this.cur[0]+c[0])),Math.max(0,Math.min(this.h,this.cur[1]+c[1]))];else if(o.key===" ")this.keys||(this.save(),this.blank(),this.keys=[]),this.keys.push(this.cur.slice()),this.raw=Rw(this.keys);else if(o.key==="Enter"&&this.keys?.length>3)this.finish(!0),this.keys=null;else return;o.preventDefault(),this.paint()})}blank(){this.raw=[],this.res=null,this.pts=null,this.flip=!1,this.start=0,this.live=!1,this.open=!1,this.note="",this.keys=null,this.info=null,this.marks=[],this.rings=[],this.home=!1,this.view=null,this.anim=this.mix=null}get k(){return 1e3/Math.max(this.w,this.h)}read(t){let e=this.k,i=this.info=Lx(this.raw.map(c=>[c[0]*e,c[1]*e])),s=performance.now(),r=(c,u,f)=>Math.hypot(c.x-u.x,c.y-u.y)>f;i.corners.forEach((c,u)=>{let f=this.marks[u];f?Object.assign(f,c):(this.marks.push({...c,t:s}),!t&&this.live&&Fs(520+Math.min(12,u)*35,.07,.1,"triangle"))}),this.marks.length=i.corners.length;let a=null,o=i.crossings.map(c=>{let u=this.rings.find(f=>!r(f,c,30));return u||(a=c),{...c,t:u?u.t:s}});this.rings=o,a&&!t&&this.live&&Fs(a.bridge?392:220,.16,.14,"triangle");let l=this.live&&this.canClose();a&&(this.said=s),l?this.note="Let go to close the loop.":a?this.note=a.bridge?"The line crosses itself here. It becomes a bridge.":"The line crosses itself here. This crossing will be untangled.":this.live&&(this.home||s-(this.said||0)>2600)&&(this.note=""),this.home=l,this.tell()}span(){let t=0;for(let e=1;e<this.raw.length;e++)t+=Math.hypot(this.raw[e][0]-this.raw[e-1][0],this.raw[e][1]-this.raw[e-1][1]);return t}canClose(){let t=this.span();if(t*this.k<200||this.raw.length<8)return!1;let e=this.raw[0],i=this.live&&this.tip||this.raw[this.raw.length-1];return Math.hypot(e[0]-i[0],e[1]-i[1])<Math.min(60,Math.max(30,t*.07))}save(){this.past.push({raw:this.raw.slice(),res:this.res,pts:this.pts,flip:this.flip,start:this.start,open:this.open,view:this.view}),this.past.length>30&&this.past.shift()}undo(){let t=this.past.pop();t&&(this.blank(),Object.assign(this,t,{raw:t.raw.slice()}),this.open?(this.read(!0),this.note="Keep going from the ring, or close the loop."):this.res&&(this.note=this.res.ok?Hx(this.res.notes):this.res.msg),this.tell())}clear(){!this.raw.length&&!this.pts||(this.save(),this.blank(),this.note="Cleared. Undo brings it back.",this.tell())}load(t){this.blank(),this.pts=t.pts,this.flip=t.flip,this.start=t.start||0,this.raw=[],this.check()}size(){let t=Math.min(2,devicePixelRatio||1),e=this.cv.getBoundingClientRect();this.cv.width=e.width*t,this.cv.height=e.height*t,this.g=this.cv.getContext("2d"),this.g.setTransform(t,0,0,t,0,0),this.w=e.width,this.h=e.height,this.paint()}queue(){this.q||(this.q=!0,requestAnimationFrame(()=>{this.q=!1,this.paint()}))}tell(){this.paint(),this.onChange(this)}finish(t){let e=this.raw[0],i=this.raw.length>1?this.span():0;if(this.raw.length<8||i*this.k<160){let c=this.past.pop();return this.blank(),c&&Object.assign(this,c),this.note="Draw a bigger loop.",this.tell()}let s=-1;if(!t){let c=Math.min(46,Math.max(24,i*.05));for(let u=Math.floor(this.raw.length*.7);u<this.raw.length;u++){let f=Math.hypot(this.raw[u][0]-e[0],this.raw[u][1]-e[1]);f<c&&(c=f,s=u)}if(s<0&&!this.canClose())return this.open=!0,this.note="Keep going from the ring, or close the loop.",this.tell()}let r=s>0?this.raw.slice(0,s+1):this.raw,a=this.keys?r:Dx(r),o=a.slice(r.length);this.open=!1,this.raw=r,this.marks=this.info?.corners.length?this.marks:[],this.note="";let l=()=>{this.raw=a;let c=this.k,u=a.map(d=>[d[0]*c,d[1]*c]),f=1.1,h=Kp(u,f);for(;h.length>360;)h=Kp(u,f*=1.5);this.pts=h.map(d=>[Math.round(d[0]),Math.round(d[1])]),this.flip=!1,this.start=0,this.check(),this.res.ok&&(Fs(660,.18,.16,"triangle"),this.morph(a))};if(!o.length||Zp())return l();this.play(180,c=>{this.raw=r.concat(o.slice(0,Math.ceil(c*o.length)))},l),this.onChange(this)}play(t,e,i){let s=performance.now(),r=this.anim={},a=()=>{if(this.anim!==r)return;let o=Math.min(1,(performance.now()-s)/t);e(o),o>=1?(this.anim=null,i?.(),this.paint()):(this.paint(),requestAnimationFrame(a))};a()}morph(t){if(Zp())return;let e=240,i=this.res.track,s=zx(Array.from({length:i.n},(l,c)=>this.pt(c)),e),r=zx(t,e),a=1e18,o=r;for(let l of[r,r.slice().reverse()])for(let c=0;c<e;c+=4){let u=0;for(let f=0;f<e;f+=6){let h=l[(f+c)%e],d=s[f];u+=(h[0]-d[0])**2+(h[1]-d[1])**2}u<a&&(a=u,o=l.map((f,h)=>l[(h+c)%e]))}this.play(420,l=>{let c=l*l*(3-2*l);this.mix=o.map((u,f)=>[u[0]+(s[f][0]-u[0])*c,u[1]+(s[f][1]-u[1])*c])},()=>{this.mix=null})}check(){this.anim=this.mix=null,this.res=us(this.pts,this.flip,this.start),this.note=this.res.ok?Hx(this.res.notes):this.res.msg,this.marks=[],this.rings=[],this.view=null,this.tell(),this.frame()}frame(){if(this.view=null,!this.res?.ok||!this.room)return;let[t,e]=this.room(),i=34,s=this.res.track,r=1e9,a=1e9,o=-1e9,l=-1e9;for(let h=0;h<s.n;h+=2){let d=this.pt(h);r=Math.min(r,d[0]),o=Math.max(o,d[0]),a=Math.min(a,d[1]),l=Math.max(l,d[1])}if(r>i*.6&&o<this.w-i*.6&&a>t+14&&l<e-14)return this.paint();let c=Math.max(80,e-t-i*2),u=Math.min(1,(this.w-i*2)/(o-r),c/(l-a)),f=Math.max(i-r*u,Math.min(this.w-i-o*u,(r+o)/2*(1-u)));this.view=[u,f,Math.max(t+i-a*u,Math.min(e-i-l*u,(a+l)/2*(1-u)))],this.paint()}pt(t){let e=this.res.track,i=1e3/Math.max(this.w,this.h),s=this.res.map(e.x[t],e.z[t]),r=this.view||[1,0,0];return[s[0]/i*r[0]+r[1],s[1]/i*r[0]+r[2]]}paint(){let t=this.g;if(!t)return;t.clearRect(0,0,this.w,this.h),t.lineJoin=t.lineCap="round";let e=this.res,i=Math.max(.72,Math.min(1.1,this.h/620)),s=this.k;if(this.mix)t.strokeStyle=Jp(t,"#ffffff"),t.lineWidth=5.5*i,Kl(t,this.mix,!0),t.stroke();else if(e?.ok){Gx(t,e.track,a=>this.pt(a),{u:i,w:5.5*i});let r=this.pt(0);t.strokeStyle="rgba(255,210,31,.55)",t.lineWidth=2,t.setLineDash([5,5]),t.beginPath(),t.arc(r[0],r[1],26,0,7),t.stroke(),t.setLineDash([])}else if(this.raw.length){t.strokeStyle=Jp(t,"#ffffff"),t.lineWidth=6,Kl(t,this.live&&this.tip?[...this.raw,this.tip]:this.raw,!!e),t.stroke();let r=this.raw[0],a=this.raw[this.raw.length-1],o=performance.now(),l=c=>{let u=Math.min(1,(o-c)/160);return u<1&&this.queue(),Zp()?1:u*(2-u)};for(let c of this.rings){let u=c.x/s,f=c.y/s;t.strokeStyle=c.bridge?"#ffd21f":"#ffffff",t.lineWidth=2.5,t.setLineDash(c.bridge?[]:[5,5]),t.beginPath(),t.arc(u,f,20*i*(1.6-.6*l(c.t)),0,7),t.stroke(),t.setLineDash([])}if(t.textAlign="center",t.textBaseline="middle",this.marks.forEach((c,u)=>{let f=l(c.t),h=c.x/s+c.ox*24*i,d=c.y/s+c.oy*24*i;t.beginPath(),t.arc(h,d,12*i*f,0,7),t.fillStyle="#ffffff",t.fill(),t.font=`700 ${16*i*f}px "Barlow Condensed",sans-serif`,t.fillStyle="#0c2a6b",t.fillText(u+1,h,d+i)}),this.live||this.open){t.strokeStyle="#ffd21f",t.lineWidth=3;for(let c of this.open?[r,a]:[r])t.beginPath(),t.arc(c[0],c[1],this.home?24:15,0,7),this.home&&(t.fillStyle="rgba(255,210,31,.3)",t.fill()),t.stroke()}}if(this.keys)for(let r of this.keys)t.fillStyle="#ffd21f",t.beginPath(),t.arc(r[0],r[1],5,0,7),t.fill();if(this.cur&&document.activeElement===this.cv){let[r,a]=this.cur;t.strokeStyle="#ffd21f",t.lineWidth=2,t.beginPath(),t.moveTo(r-16,a),t.lineTo(r+16,a),t.moveTo(r,a-16),t.lineTo(r,a+16),t.stroke()}}},Zp=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;function zx(n,t){let e=n.length,i=[0];for(let a=0;a<e;a++){let o=n[a],l=n[(a+1)%e];i.push(i[a]+Math.hypot(l[0]-o[0],l[1]-o[1]))}let s=[],r=0;for(let a=0;a<t;a++){let o=i[e]*a/t;for(;i[r+1]<o;)r++;let l=(o-i[r])/(i[r+1]-i[r]||1),c=n[r],u=n[(r+1)%e];s.push([c[0]+(u[0]-c[0])*l,c[1]+(u[1]-c[1])*l])}return s}function Hx(n){let t=[],e=n.untangled.length,i=n.eased;return n.bridges&&t.push(`The line crosses itself, so there ${n.bridges>1?`are ${n.bridges} bridges`:"is a bridge"}.`),e&&t.push(`${e>1?`${e} crossings`:"One crossing"} had no room for a bridge and ${e>1?"were":"was"} untangled.`),i.length&&t.push(i.length===1?`Corner ${i[0]} was too tight for a car, so it is wider.`:"The tightest corners were too tight for a car, so they are wider."),n.scaled&&t.push(n.scaled>0?"The loop was short, so it is scaled up.":"The loop was long for one lap, so it is scaled down."),t.slice(0,2).join(" ")}function Rw(n){if(n.length<3)return n;let t=[],e=n.length;for(let i=0;i<e;i++)for(let s=0;s<1;s+=.1){let[r,a,o,l]=[-1,0,1,2].map(c=>n[(i+c+e)%e]);t.push([0,1].map(c=>.5*(2*a[c]+(o[c]-r[c])*s+(2*r[c]-5*a[c]+4*o[c]-l[c])*s*s+(3*a[c]-r[c]-3*o[c]+l[c])*s**3)))}return t}var Cw=n=>btoa(unescape(encodeURIComponent(n))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),Iw=n=>decodeURIComponent(escape(atob(n.replace(/-/g,"+").replace(/_/g,"/"))));function Vx(n,t,e){let i=t.pts,s=1.5;for(;i.length>110;)i=Kp(t.pts,s*=1.4);let r=[],a=0,o=0;for(let l of i)r.push(l[0]-a,l[1]-o),[a,o]=l;return`${n}?c=${Cw(JSON.stringify([1,t.name,t.env,t.flip?1:0,+(t.start||0).toFixed(4),r,e?[e.name,e.ms]:0]))}`}function Wx(n){try{let[t,e,i,s,r,a,o]=JSON.parse(Iw(n));if(t!==1||!Array.isArray(a)||a.length<16)return null;let l=[],c=0,u=0;for(let f=0;f+1<a.length;f+=2)l.push([c+=+a[f],u+=+a[f+1]]);return us(l,!!s,r).ok?{name:String(e),env:i,flip:!!s,start:r,pts:l,rec:o?{name:String(o[0]),ms:+o[1]}:null}:null}catch{return null}}function Xx(n,t,e,i){let s=i?1080:1200,r=i?1350:630;n.width=s,n.height=r;let a=n.getContext("2d"),o=(h,d,p,x,g=700,m="#fff",v="left")=>{a.font=`${g} ${x}px "Barlow Condensed",sans-serif`,a.fillStyle=m,a.textAlign=v,a.textBaseline="alphabetic",a.fillText(h,d,p,s-100)};a.fillStyle="#14409b",a.fillRect(0,0,s,r),a.strokeStyle="rgba(255,255,255,.09)",a.lineWidth=1;for(let h=0;h<s;h+=30)a.beginPath(),a.moveTo(h,0),a.lineTo(h,r),a.stroke();for(let h=0;h<r;h+=30)a.beginPath(),a.moveTo(0,h),a.lineTo(s,h),a.stroke();let l=document.createElement("canvas");uo(l,t,{size:[i?1e3:640,i?760:560],u:i?1.7:1.3,w:i?9:7}),a.drawImage(l,i?40:530,i?250:35),o("CHALK GP",50,78,40,800,"#ffd21f"),o(e.name,50,i?190:175,i?116:92,800);let f=i?1080:300;o(e.head,50,f,i?84:66,800,"#ffd21f"),e.lines.forEach((h,d)=>o(h,50,f+(i?62:48)*(d+1),i?46:36,600,"#dfe9ff"))}var qx="float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1.,0.)),f.x),mix(hh(i+vec2(0.,1.)),hh(i+vec2(1.,1.)),f.x),f.y);}",gf=class{constructor(t,e,i){this.scene=t,this.uT={value:0},this.mirror=i,this.sky={value:new Xt("#4a545f")},i&&(this.rt=new En(4,4,{type:Kn}),this.vc=new Nn,this.vc.layers.set(1)),this.uR={value:this.rt?.texture||null},this.uM={value:new fe},this.uH={value:0};let s=e==="high"?2600:e==="mid"?1300:450,r=new Float32Array(s*6),a=new Float32Array(s*2);for(let f=0;f<s;f++){let h=[Math.random(),Math.random(),Math.random()];r.set(h,f*6),r.set(h,f*6+3),a[f*2+1]=1}let o=new Ae;o.setAttribute("position",new Je(r,3)),o.setAttribute("e",new Je(a,1)),this.uC={value:new O},this.uV={value:new O},this.rain=new Dr(o,new An({transparent:!0,depthWrite:!1,blending:ss,uniforms:{t:this.uT,c:this.uC,w:this.uV},vertexShader:"attribute float e;uniform float t;uniform vec3 c,w;varying float a;void main(){vec3 b=vec3(34.,18.,34.),f=vec3(2.4,-19.-fract(position.x*91.)*7.,1.2),q=mod(position*b+f*t-c,b)+c-b*.5;vec3 r=(f-w)*.022;float l=length(r);r*=min(1.,1.5/l);q+=r*e;vec4 m=viewMatrix*vec4(q,1.);a=(1.-e*.8)*smoothstep(.6,3.,-m.z)*(1.-smoothstep(10.,17.,-m.z));gl_Position=projectionMatrix*m;}",fragmentShader:`varying float a;void main(){gl_FragColor=vec4(vec3(.62,.7,.8)*a*.30,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.rain.frustumCulled=!1,this.rain.renderOrder=12,t.add(this.rain);let l=this.N=e==="high"?2200:e==="mid"?700:200,c=new wl;c.setAttribute("position",new te([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),c.setIndex([0,1,2,0,2,3]),c.instanceCount=l,this.k=0,this.rate={high:1,mid:.5,low:.2}[e];let u=(f,h)=>{let d=new Lr(new Float32Array(l*h),h).setUsage(os);return c.setAttribute(f,d),d};this.aP=u("o",4),this.aV=u("v",4),this.aC=u("q",4);for(let f=0;f<l;f++)this.aP.array[f*4+3]=-99;this.spray=new ke(c,new An({transparent:!0,depthWrite:!1,uniforms:{t:this.uT},vertexShader:"attribute vec4 o,v,q;uniform float t;varying vec2 u;varying vec4 c;void main(){float a=t-o.w,L=v.w,k=a/L;if(k>1.||k<0.){gl_Position=vec4(2.,2.,2.,1.);return;}float d=1.5;vec3 p=o.xyz+v.xyz*(1.-exp(-a*d))/d;p.y+=.25*a-.35*a*a*.3;p.y=max(p.y,.25);float s=mix(.35,q.w,sqrt(k)),r=q.x*6.28+a*(q.x-.5)*2.;u=position.xy;vec2 e=vec2(u.x*cos(r)-u.y*sin(r),u.x*sin(r)+u.y*cos(r))*s;vec4 m=viewMatrix*vec4(p,1.);m.xy+=e;c=vec4(mix(vec3(.60,.65,.71),vec3(1.5,.22,.2),q.y*exp(-a*7.)),q.z*(1.-k)*smoothstep(0.,.08,k)*smoothstep(1.2,6.,-m.z));gl_Position=projectionMatrix*m;}",fragmentShader:qx+`varying vec2 u;varying vec4 c;void main(){float d=dot(u,u);float a=c.a*exp(-d*3.4)*(1.-smoothstep(.7,1.,d))*(.25+1.2*nn(u*2.2+c.a*60.));if(a<.004)discard;gl_FragColor=vec4(c.rgb*.62,a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.spray.frustumCulled=!1,this.spray.renderOrder=9,this.spray.layers.enable(1),t.add(this.spray),this.L=new O,this.T=new O,this.B=new fe().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1)}soak(t,e=1){let i={mR:this.uR,mM:this.uM,mH:this.uH,mS:this.sky,wT:this.uT,wA:{value:e}},s=this.mirror?1:0,r=t.onBeforeCompile,a=t.customProgramCacheKey?.()||"";return t.onBeforeCompile=o=>{r?.call(t,o),Object.assign(o.uniforms,i),o.vertexShader=`varying vec3 wP;
`+o.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
wP=(modelMatrix*vec4(transformed,1.)).xyz;`),o.fragmentShader=`varying vec3 wP;uniform sampler2D mR;uniform mat4 mM;uniform float mH,wT,wA;uniform vec3 mS;${qx}
`+o.fragmentShader.replace("#include <opaque_fragment>",`{
        vec3 V=normalize(cameraPosition-wP);float dist=length(cameraPosition-wP),pud=smoothstep(.42,.72,nn(wP.xz*.16)*.65+nn(wP.xz*.55)*.35),fr=.06+.94*pow(1.-clamp(V.y,0.,1.),3.6);
        vec2 rip=(vec2(nn(wP.xz*7.+wT*3.),nn(wP.zx*7.-wT*2.6))-.5);vec3 R=mS*(.35+.5*pow(1.-clamp(V.y,0.,1.),3.));
        #if ${s}
          vec4 q=mM*vec4(wP,1.);vec2 uv=q.xy/q.w;float rough=mix(1.,.28,pud),j=hh(gl_FragCoord.xy*.37+wT)-.5;vec3 a=vec3(0.);float ws=0.;
          for(int i=0;i<7;i++){float f=(float(i)-3.+j)/3.;float w=exp(-f*f*1.4);vec2 o=vec2(f*f*sign(f)*.006,f*.085)*rough+rip*vec2(.012,.03)*mix(.5,1.,pud);a+=min(texture2D(mR,clamp(uv+o,.002,.998)).rgb,vec3(9.))*w;ws+=w;}
          a/=ws;R=mix(R,a,1.-smoothstep(1.2,3.5,abs(wP.y-mH)));
        #endif
        outgoingLight=outgoingLight*mix(.62,.42,pud)+R*fr*mix(.55,1.25,pud)*wA;}
        #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"wet"+s+a,t.needsUpdate=!0,t}reflect(t,e,i){if(!this.mirror)return;t.getDrawingBufferSize(this.sz||(this.sz=new vt));let s=Math.max(64,this.sz.x>>1),r=Math.max(64,this.sz.y>>1);(this.rt.width!==s||this.rt.height!==r)&&this.rt.setSize(s,r);let a=this.vc;e.updateMatrixWorld(),this.uH.value=i,a.position.copy(e.position),a.position.y=2*i-e.position.y,e.getWorldDirection(this.L),this.T.set(a.position.x+this.L.x,a.position.y-this.L.y,a.position.z+this.L.z),a.up.set(0,1,0).applyQuaternion(e.quaternion),a.up.y*=-1,a.lookAt(this.T),a.projectionMatrix.copy(e.projectionMatrix),a.projectionMatrixInverse.copy(e.projectionMatrixInverse),a.updateMatrixWorld(),this.uM.value.copy(this.B).multiply(a.projectionMatrix).multiply(a.matrixWorldInverse);let o=t.shadowMap.autoUpdate;t.shadowMap.autoUpdate=!1,this.rain.visible=!1,t.setRenderTarget(this.rt),t.render(this.scene,a),t.setRenderTarget(null),this.rain.visible=!0,t.shadowMap.autoUpdate=o}throw(t,e,i,s){let r=Math.abs(t.speed);if(r<7)return;let a=i.position.x-t.x,o=i.position.z-t.z;if(a*a+o*o>4e4)return;let l=Math.min(1,r/70);t.sp=(t.sp||0)+e*(35+150*l)*this.rate*(s?.3:1);let c=Math.sin(t.yaw),u=Math.cos(t.yaw);for(;t.sp>1;){t.sp--;let f=this.k=(this.k+1)%this.N,h=Math.random(),d=h>.62,p=h>.31?1:-1,x=d?(Math.random()-.5)*.9:p*(.78+Math.random()*.2),g=d?2.3:1.6+Math.random()*.4,m=s?.5:1.6+Math.random()*3.4*l,v=(Math.random()-.5)*3+(d?0:p*1.7),y=.5+Math.random()*.22,M=Math.random()*e;this.aP.setXYZW(f,t.x-c*g-u*x-t.vx*M,t.y+(d?.5:.25),t.z-u*g+c*x-t.vz*M,this.uT.value),this.aV.setXYZW(f,t.vx*y-u*v,m,t.vz*y+c*v,s?.5:.9+Math.random()*1.1),this.aC.setXYZW(f,Math.random(),d?.8:.12,(s?.07:.24)*(.4+.6*l),s?1:2.2+Math.random()*2.8*l);for(let w of[this.aP,this.aV,this.aC])w.addUpdateRange(f*w.itemSize,w.itemSize),w.needsUpdate=!0}}tick(t,e,i){this.uT.value=t%1e3,e>0&&(this.uV.value.copy(i.position).sub(this.uC.value).divideScalar(e),this.uV.value.length()>110&&this.uV.value.setLength(0)),this.uC.value.copy(i.position)}dispose(){this.rt?.dispose()}};var jp=new Map,ds=(n,t)=>(jp.has(n)||jp.set(n,t()),jp.get(n)),Vi=1,jt=()=>(Vi=Vi*16807%2147483647)/2147483647,Li=(n,t,e)=>n<t?t:n>e?e:n,jl=(n,t)=>{let e=document.createElement("canvas");return e.width=n,e.height=t,e},xf=new Set;function fs(n,t,e,i,s=8){let r=new Pr(n,t,e,mi);return r.wrapS=r.wrapT=As,r.magFilter=Un,r.minFilter=Ps,r.generateMipmaps=!0,r.anisotropy=s,i&&(r.colorSpace=ln),r.needsUpdate=!0,xf.add(r),r}function vf(n,t=!0,e=8){let i=new Jn(n);return i.colorSpace=ln,t&&(i.wrapS=i.wrapT=As),i.anisotropy=e,xf.add(i),i}function hr(n,t){let e=new Float32Array(n*n),i=0;for(let[s,r]of t){i+=r;let a=new Float32Array(s*s);for(let c=0;c<a.length;c++)a[c]=jt();let o=new Int32Array(n),l=new Float32Array(n);for(let c=0;c<n;c++){let u=c/n*s;o[c]=u|0;let f=u-o[c];l[c]=f*f*(3-2*f)}for(let c=0;c<n;c++){let u=o[c]*s,f=(o[c]+1)%s*s,h=l[c];for(let d=0;d<n;d++){let p=o[d],x=(p+1)%s,g=l[d],m=a[u+p]+(a[u+x]-a[u+p])*g,v=a[f+p]+(a[f+x]-a[f+p])*g;e[c*n+d]+=r*(m+(v-m)*h)}}}for(let s=0;s<e.length;s++)e[s]/=i;return e}function _f(n,t,e){let i=new Uint8Array(t*t*4);for(let s=0;s<t;s++)for(let r=0;r<t;r++){let a=n[s*t+(r+t-1)%t]-n[s*t+(r+1)%t],o=n[(s+t-1)%t*t+r]-n[(s+1)%t*t+r],l=1/Math.hypot(a*e,o*e,1),c=(s*t+r)*4;i[c]=127.5+127.5*a*e*l,i[c+1]=127.5+127.5*o*e*l,i[c+2]=127.5+127.5*l,i[c+3]=255}return i}function Yx(n,t,e,i){for(let[s,r,a]of t)for(let o=0;o<s;o++){let l=jt()*n,c=jt()*n,u=r+jt()*(a-r),f=.45+jt()*.55,h=jt(),d=Math.ceil(u);for(let p=-d;p<=d;p++)for(let x=-d;x<=d;x++){let g=(x*x+p*p)/(u*u);if(g>1)continue;let m=((c+p|0)+n)%n*n+((l+x|0)+n)%n,v=f*Math.sqrt(1-g);v>e[m]&&(e[m]=v,i[m]=h)}}}var yf=()=>ds("macro",()=>{Vi=9;let n=256,t=hr(n,[[3,1],[7,.6],[17,.35],[41,.2]]),e=hr(n,[[8,1],[19,.6],[47,.4],[90,.25]]),i=hr(n,[[5,1],[11,.55],[23,.32],[48,.2],[97,.12]]),s=hr(n,[[64,1],[128,.7]]),r=new Uint8Array(n*n*4),a=(o,l)=>Li((o-.5)*l+.5,0,1)*255;for(let o=0;o<n*n;o++)r[o*4]=a(t[o],2.6),r[o*4+1]=a(e[o],2.6),r[o*4+2]=a(i[o],2.4),r[o*4+3]=a(s[o],1.8);return fs(r,n,n,!1,4)}),$x=n=>ds("asphalt"+n,()=>{Vi=21;let t=new Float32Array(n*n),e=new Float32Array(n*n).fill(.5),i=n/512;Yx(n,[[1500*i*i,4*i,6.5*i],[9e3*i*i,2*i,3.6*i],[22e3*i*i,1,2*i]],t,e);let s=hr(n,[[4,1],[9,.7],[128,.5]]),r=new Uint8Array(n*n*4);for(let a=0;a<n*n;a++){let o=74+t[a]*26+(e[a]-.5)*40*(e[a]>.9?1.9:.7)+(s[a]-.5)*26,l=(e[a]*7%1-.5)*9;r[a*4]=Li(o+l+2,0,255),r[a*4+1]=Li(o,0,255),r[a*4+2]=Li(o-l,0,255),r[a*4+3]=255}return{map:fs(r,n,n,!0,16),nrm:fs(_f(t,n,1.5*i),n,n,!1,16)}}),Zx=n=>ds("hist"+n,()=>{Vi=33;let t=n?256:512,e=t*4,i=jl(t,e),s=i.getContext("2d"),r=t/13;s.fillStyle="#808080",s.fillRect(0,0,t,e);for(let l=0;l<9;l++){let c=jt()*e,u=(2+jt()*4)*r,f=(3+jt()*9)*r,h=jt()*(t-u),d=jt()<.5?0:255;s.fillStyle=`rgba(${d},${d},${d},${.04+jt()*.07})`,s.fillRect(h,c,u,f),s.strokeStyle="rgba(12,12,14,.35)",s.lineWidth=r*.05,s.strokeRect(h,c,u,f)}s.fillStyle="rgba(10,10,12,.34)",s.fillRect(t*.499,0,r*.045,e),s.fillRect(t*.25,0,r*.02,e);for(let l=0;l<6;l++)s.fillRect(0,(l+.5)/6*e+jt()*30,t,r*.035);let a=(l,c,u,f)=>{s.beginPath(),s.moveTo(l,c);for(let h=0;h<f;h++)u+=(jt()-.5)*.9,l+=Math.cos(u)*r*.28,c+=Math.sin(u)*r*.28,s.lineTo(l,c),jt()<.06&&f>12&&(s.stroke(),a(l,c,u+(jt()<.5?1:-1),f/2|0),s.beginPath(),s.moveTo(l,c));s.stroke()};s.lineCap="round";for(let l=0;l<13;l++)s.strokeStyle=`rgba(8,8,10,${.35+jt()*.3})`,s.lineWidth=r*(.018+jt()*.03),a(jt()*t,jt()*e,jt()<.6?jt()*.6:1.57+jt(),10+jt()*34|0);for(let l=0;l<12;l++)s.strokeStyle=`rgba(14,14,16,${.35+jt()*.3})`,s.lineWidth=r*.075,a(jt()*t,jt()*e,jt()<.7?0:1.57,8+jt()*16|0);for(let l=0;l<26;l++){let c=jt()*t,u=jt()*e,f=(.15+jt()*.7)*r,h=s.createRadialGradient(c,u,0,c,u,f);h.addColorStop(0,`rgba(12,12,14,${.1+jt()*.2})`),h.addColorStop(1,"rgba(12,12,14,0)"),s.fillStyle=h,s.fillRect(c-f,u-f,f*2,f*2)}for(let l=0;l<15;l++){let c=(.14+jt()*.7)*t,u=jt()*e,f=(4+jt()*22)*r,h=(jt()-.5)*r*1.4,d=.1+jt()*.2;for(let p of[0,1.62*r]){let x=s.createLinearGradient(0,u,0,u+f);x.addColorStop(0,"rgba(8,8,9,0)"),x.addColorStop(.3,`rgba(8,8,9,${d})`),x.addColorStop(1,`rgba(8,8,9,${d*.4})`),s.strokeStyle=x,s.lineWidth=r*.3,s.beginPath(),s.moveTo(c+p,u),s.quadraticCurveTo(c+p,u+f/2,c+p+h,u+f),s.stroke()}}let o=vf(i,!0,16);return o.colorSpace=ki,o}),Jx=n=>ds("turf"+n,()=>{Vi=5;let t=jl(n,n),e=t.getContext("2d"),i=n/512;e.fillStyle="#5b5f3a",e.fillRect(0,0,n,n);let s=[[86,96,50],[104,108,58],[74,84,44],[128,120,74],[96,92,54],[62,74,38],[150,138,92]];for(let o=0;o<26e3*i*i;o++){let l=s[jt()*jt()*7|0],c=.62+o/(26e3*i*i)*.5+(jt()-.5)*.22,u=jt()*n,f=jt()*n,h=jt()*6.28,d=(3+jt()*8)*i;e.strokeStyle=`rgb(${l[0]*c|0},${l[1]*c|0},${l[2]*c|0})`,e.lineWidth=(.8+jt()*.9)*i;for(let[p,x]of[[0,0],[u<12?n:u>n-12?-n:0,f<12?n:f>n-12?-n:0]])e.beginPath(),e.moveTo(u+p,f+x),e.lineTo(u+p+Math.cos(h)*d,f+x+Math.sin(h)*d),e.stroke()}let r=e.getImageData(0,0,n,n).data,a=new Float32Array(n*n);for(let o=0;o<n*n;o++)a[o]=(r[o*4]+r[o*4+1])/510;return{map:vf(t,!0,8),nrm:fs(_f(a,n,2.4),n,n,!1,8)}}),Kx=n=>ds("gravel"+n,()=>{Vi=77;let t=new Float32Array(n*n),e=new Float32Array(n*n).fill(.5),i=n/512;Yx(n,[[2600*i*i,4*i,8*i],[9e3*i*i,2.4*i,4.5*i],[12e3*i*i,1.2*i,2.6*i]],t,e);let s=new Uint8Array(n*n*4);for(let r=0;r<n;r++)for(let a=0;a<n;a++){let o=r*n+a,l=.5+.5*Math.sin(r/n*6.2832*5),c=.42+t[o]*.34+(e[o]-.5)*.36+l*.2;t[o]+=l*1.9,s[o*4]=Li(c*204,0,255),s[o*4+1]=Li(c*(184+e[o]*8),0,255),s[o*4+2]=Li(c*(150+e[o]*24),0,255),s[o*4+3]=255}return{map:fs(s,n,n,!0,8),nrm:fs(_f(t,n,1.25),n,n,!1,8)}}),jx=n=>ds("conc"+n,()=>{Vi=41;let t=hr(n,[[4,1],[11,.7],[37,.5],[90,.4],[n/2,.5]]),e=hr(n,[[23,1],[61,.7]]),i=new Float32Array(n*n),s=new Uint8Array(n*n*4);for(let r=0;r<n*n;r++){let a=e[r]>.72?-.25:0,o=176+(t[r]-.5)*120+a*90;i[r]=t[r]+a,s[r*4]=Li(o+3,0,255),s[r*4+1]=Li(o,0,255),s[r*4+2]=Li(o-6,0,255),s[r*4+3]=255}return{map:fs(s,n,n,!0,8),nrm:fs(_f(i,n,1.6),n,n,!1,8)}}),Qp=()=>ds("steel",()=>{Vi=14;let n=256,t=hr(n,[[5,1],[13,.7],[40,.4]]),e=new Uint8Array(n*n*4),i=Float32Array.from({length:n},jt);for(let s=0;s<n;s++)for(let r=0;r<n;r++){let a=s*n+r,o=178+(t[a]-.5)*88+(i[s]-.5)*26+(jt()-.5)*10;e[a*4]=e[a*4+1]=Li(o,0,255),e[a*4+2]=Li(o+4,0,255),e[a*4+3]=255}return fs(e,n,n,!0,8)}),Qx=()=>ds("mesh",()=>{let t=jl(128,128),e=t.getContext("2d");e.strokeStyle="rgba(176,184,190,.95)",e.lineWidth=2.6;for(let i=-128;i<256;i+=32)e.beginPath(),e.moveTo(i,0),e.lineTo(i+128,128),e.moveTo(i+128,0),e.lineTo(i,128),e.stroke();return vf(t,!0,8)}),t1=n=>ds("leaf"+n,()=>{Vi=63;let t=jl(n,n),e=t.getContext("2d"),i=n/2,s=n/1024,r=(f,h,d)=>{e.save(),e.beginPath(),e.rect(f*i,h*i,i,i),e.clip(),e.translate(f*i+i/2,h*i+i/2),d(),e.restore()},a=(f,h,d)=>{let p=x=>h[x]+(d[x]-h[x])*jt();return`rgb(${p(0)*f|0},${p(1)*f|0},${p(2)*f|0})`},o=(f,h,d,p,x,g,m,v)=>{for(let y=0;y<f;y++){let M=jt()*6.28,w=Math.sqrt(jt())*(.86+.08*Math.sin(M*4+1)+.09*Math.sin(M*9)+.07*Math.sin(M*17+2)),b=Math.cos(M)*w*h*i,_=Math.sin(M)*w*d*i,S=y/f,E=.4+.5*S+.25*(-_/i)+jt()*.12,T=p*(.7+jt()*.7)*s;e.fillStyle=a(E,g,m),e.save(),e.translate(b,_),e.rotate(v?v(b,_):jt()*6.28),e.beginPath(),e.ellipse(0,0,T,T*x,0,0,7),e.fill(),e.restore()}};r(0,0,()=>{o(1500,.43,.41,15,.52,[150,168,84],[196,206,120])}),r(1,0,()=>{o(2200,.45,.38,22,.085,[132,158,98],[178,196,128])}),r(0,1,()=>{o(1300,.46,.4,12,.5,[168,160,90],[206,196,128])}),r(1,1,()=>{for(let f=0;f<620;f++){let h=(jt()-.5)*i*.84,d=i*(.3+jt()*.58)*(1-Math.abs(h/i)*.9),p=(jt()-.5)*i*.34,x=.5+jt()*.55;e.strokeStyle=a(x,[196,176,112],[226,208,150]),e.lineWidth=(2.2+jt()*2.6)*s,e.beginPath(),e.moveTo(h,i/2),e.quadraticCurveTo(h+p*.2,i/2-d*.6,h+p,i/2-d),e.stroke()}});let l=e.getImageData(0,0,n,n),c=l.data;for(let f=0;f<c.length;f+=4)c[f+3]<40&&(c[f]=118,c[f+1]=124,c[f+2]=70);let u=fs(new Uint8Array(c.buffer.slice(0)),n,n,!0,4);return u.flipY=!1,u}),e1=n=>ds("crowd"+n,()=>{Vi=88;let t=n?512:2048,e=t/8,i=jl(t,e),s=i.getContext("2d"),r=["#b3282e","#d9d9d6","#28406e","#cf9a26","#33343a","#e6e3d8","#7d8a94","#bf5a2c","#35694f","#8f2f4b","#4a78a8","#f0f0ee"],a=["#e0b08c","#c99672","#9a6a48","#6d482f","#eec6a4"],o=["#241a14","#3d2a1c","#6b4a2b","#171717","#8c8b88"];for(let l=0;l<2;l++)for(let u=0;u<58;u++){if(jt()<.06)continue;let f=t/58,h=(u+.5+l*.5+(jt()-.5)*.3)*f,d=f*(.9+jt()*.25),p=e*(.44+l*.16)-jt()*e*.07,x=l?1:.72,g=new Xt(r[jt()*r.length|0]).multiplyScalar(x).getStyle();for(let m of[0,-t]){let v=h+m;s.fillStyle=g,s.beginPath(),s.ellipse(v,p+d*1.25,d*.62,d*1.1,0,0,7),s.fill(),s.fillRect(v-d*.6,p+d*1.2,d*1.2,e);let y=a[jt()*5|0];jt()<.16&&(s.strokeStyle=y,s.lineWidth=d*.24,s.beginPath(),s.moveTo(v-d*.5,p+d*.8),s.lineTo(v-d*.75,p-d*.55),s.moveTo(v+d*.5,p+d*.8),s.lineTo(v+d*.7,p-d*.6),s.stroke()),s.fillStyle=y,s.beginPath(),s.ellipse(v,p,d*.33,d*.42,0,0,7),s.fill(),s.fillStyle=jt()<.3?r[jt()*12|0]:o[jt()*5|0],s.beginPath(),s.ellipse(v,p-d*.12,d*.36,d*.34,0,3.05,6.4),s.fill(),s.fillStyle="rgba(0,0,0,.22)",s.fillRect(v-d*.62,p+d*1.7,d*.22,e)}}return vf(i,!0,4)});var Mf=Ie,n1=n=>`vec3(${n.map(t=>t.toFixed(4)).join()})`;Mf.fog_pars_vertex=`#ifdef USE_FOG
varying float vFogDepth;varying vec3 vFogV;
#endif`;Mf.fog_vertex=`#ifdef USE_FOG
vFogDepth=-mvPosition.z;vFogV=mvPosition.xyz;
#endif`;Mf.fog_pars_fragment=`#ifdef USE_FOG
uniform vec3 fogColor;uniform float fogNear,fogFar;varying float vFogDepth;varying vec3 vFogV;
#endif`;function i1(n,t,e){Mf.fog_fragment=`#ifdef USE_FOG
{float fx=max(0.,length(vFogV)-fogNear)/(fogFar-fogNear);float ff=1.-exp(-2.6*fx);vec3 fd=normalize((vec4(vFogV,0.)*viewMatrix).xyz);float fs=max(dot(fd,${n1(n)}),0.);gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor+${n1(t)}*(pow(fs,5.)*.5+pow(fs,24.)*.8)*${e.toFixed(3)},ff);}
#endif`}function s1(n,t,e,i){let s=a=>({value:new Xt(a)}),r=new ke(new ei(2600,32,20),new An({side:On,depthWrite:!1,fog:!1,uniforms:{a:s(n.top),b:s(n.low),k:s(n.sun),cl:s(n.cloud),cd:s(n.cloudD),s:{value:t},g:{value:new O(...e)},mac:{value:yf()},cov:{value:n.cover},gs:{value:n.glow},disc:{value:n.disc}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",defines:{RICH:i==="high"?1:0},fragmentShader:`uniform vec3 a,b,k,s,g,cl,cd;uniform sampler2D mac;uniform float cov,gs,disc;varying vec3 d;
      float den(vec2 p){
#if RICH==0
return smoothstep(1.-cov,1.-cov+.34,texture2D(mac,p*.11).b*.7+texture2D(mac,p*.37+.3).b*.36);
#endif
float f=texture2D(mac,p*.11).b*.62+texture2D(mac,p*.31+.3).b*.3+texture2D(mac,p*.9+.7).g*.13+texture2D(mac,p*2.7).g*.06;return smoothstep(1.-cov,1.-cov+.34,f);}
      void main(){vec3 n=normalize(d);float h=max(n.y,0.),q=max(dot(n,s),0.);vec3 c=mix(b,a,1.-exp(-h*4.2));c=mix(c,a*.82,smoothstep(.35,1.,h));
        vec3 haze=b+g*(pow(q,5.)*.5+pow(q,24.)*.8)*gs;c=mix(c,haze,exp(-h*9.));c+=g*pow(q,8.)*.16*gs+k*(pow(q,350.)*.5+smoothstep(.99965,.9998,q)*9.)*disc;
        if(n.y>.012){vec2 p=n.xz/(n.y+.14)*1.35;float e=den(p);if(e>.003){vec2 l=s.xz*.1;
#if RICH==1
float t=clamp(e-den(p+l)*.75,0.,1.);
#else
float t=.3*(1.-e);
#endif
vec3 lit=mix(cd,cl,clamp(.28+t*1.5+(1.-e)*.45,0.,1.));lit+=g*pow(q,9.)*(1.-e)*1.1*gs;lit=mix(haze,lit,smoothstep(.0,.2,n.y));c=mix(c,lit,e*.94*smoothstep(.012,.13,n.y));}}
        gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));return r.renderOrder=-10,r.frustumCulled=!1,r}function r1(n,t,e){let i=[],s=[],r=new Xt(n.low),a=new Xt,o=new Xt,l=(d,p)=>Math.sin(d*3+p)*.5+Math.sin(d*7+p*2.3)*.3+Math.sin(d*17+p*1.7)*.13+Math.sin(d*41+p)*.06+Math.sin(d*97+p*3)*.025,c=(d,p,x,g,m,v)=>{a.set(g).lerp(r,m),o.set(g).lerp(r,v);for(let y=0;y<p;y++){let M=y/p*6.28319,w=(y+1)/p*6.28319,b=[Math.cos(M)*d,Math.sin(M)*d],_=[Math.cos(w)*d,Math.sin(w)*d],S=x(M),E=x(w);i.push(b[0],-30,b[1],_[0],-30,_[1],_[0],E,_[1],b[0],-30,b[1],_[0],E,_[1],b[0],S,b[1]);for(let T of[o,o,a,o,a,a])s.push(T.r,T.g,T.b)}},u=t==="hills"?3.1:t==="coast"?.5:1;c(2300,260,d=>u*(95+90*l(d,1)),n.hill[1],.62,.97),c(1900,300,d=>u*(48+62*l(d,4)),n.hill[0],.45,.93),t!=="coast"&&c(1250,900,d=>13+5*l(d*2,2)+3.4*Math.abs(Math.sin(d*190))+2.6*Math.abs(Math.sin(d*311)),e?"#1c231f":n.grove,.42,.7);let f=new Ae;f.setAttribute("position",new te(i,3)),f.setAttribute("color",new te(s,3));let h=new ke(f,new Pn({vertexColors:!0,fog:!1,side:rn}));return h.renderOrder=-8,h.frustumCulled=!1,h}var tm=3,_n=()=>(tm=tm*16807%2147483647)/2147483647,ur=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[]}add(t,e,i,s,r,a,o,l,c,u,f=1){let h=new fe().makeRotationFromEuler(new Zn(o,a,0,"YXZ")).setPosition(t,e,i),d=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]].map(([p,x])=>({v:new O(p*s,x*r,0).applyMatrix4(h),u:[(l+.012+(p+.5)*.976)/2,(c+.012+(.5-x)*.976)/2]}));for(let p of[0,1,2,0,2,3]){let{v:x,u:g}=d[p],m=new O(x.x-u[0],(x.y-u[1])*1.15+.25,x.z-u[2]).normalize();this.p.push(x.x,x.y,x.z),this.n.push(m.x,m.y,m.z),this.u.push(...g),this.c.push(f,f,f)}}done(){let t=new Ae;for(let[e,i,s]of[["position",this.p,3],["normal",this.n,3],["uv",this.u,2],["color",this.c,3]])t.setAttribute(e,new te(i,s));return t}};function Kr(n,t,e,i,s,r=6){let a=new O(...t),o=new O(...e),l=o.clone().sub(a),c=new Tn(s,i,l.length(),r,1,!0).translate(0,l.length()/2,0).applyQuaternion(new wn().setFromUnitVectors(new O(0,1,0),l.normalize())).translate(...t).toNonIndexed();n.push(c)}function bf(n){let t=[],e=[];for(let s of n)t.push(...s.attributes.position.array),e.push(...s.attributes.normal.array);let i=new Ae;return i.setAttribute("position",new te(t,3)),i.setAttribute("normal",new te(e,3)),i}var Lw={oak(n){let t=new ur,e=[];Kr(e,[0,0,0],[.1,2.6,0],.32,.2);for(let[s,r,a]of[[1.5,4.6,.3],[-1.4,4.4,.6],[.1,5.2,-1.4],[.2,5.8,.8]])Kr(e,[.1,2.4,0],[s,r,a],.16,.06,4);let i=[[0,5.9,0,2],[1.7,4.8,.3,1.55],[-1.6,4.7,.7,1.6],[.2,4.9,-1.7,1.5],[.3,4.6,1.8,1.45]];for(let[s,r,a,o]of i)for(let l=0;l<n;l++){let c=_n()*6.28,u=Math.acos(1-1.75*_n())-1.57,f=o*(.55+_n()*.4),h=o*(.95+_n()*.5);t.add(s+Math.cos(c)*Math.cos(u)*f,r-Math.sin(u)*f*.85,a+Math.sin(c)*Math.cos(u)*f,h,h,_n()*6.28,(_n()-.5)*1.2,0,0,[0,4.4,0],.55+.45*Math.min(1,Math.max(0,(r-Math.sin(u)*f-3)/3.6)))}return[bf(e),t.done()]},pine(n){let t=new ur,e=[];Kr(e,[0,0,0],[.35,4.2,.1],.27,.2),Kr(e,[.35,4.2,.1],[.2,7.3,0],.2,.12);for(let[i,s,r]of[[2,8,.4],[-1.9,8.1,.7],[.4,8.3,-1.9],[.3,8.2,1.9]])Kr(e,[.25,6.3,0],[i,s,r],.11,.05,4);for(let i=0;i<n*5;i++){let s=_n()*6.28,r=Math.sqrt(_n())*3.1,a=8.2+(1-(r/3.1)**2)*1.25+(_n()-.5)*.4,o=1.7+_n()*.9;t.add(.2+Math.cos(s)*r,a,Math.sin(s)*r,o*1.25,o*.85,_n()*6.28,(_n()-.5)*1.5,i&1,0,[.2,6.4,0],.6+.4*Math.min(1,Math.max(0,(a-7.9)/1.3)))}return[bf(e),t.done()]},fir(n){let t=new ur,e=[];Kr(e,[0,0,0],[0,10.6,0],.24,.03);let i=9;for(let s=0;s<i;s++){let r=1.5+s*1.02,a=2.35*(1-s/(i+.4));for(let o=0;o<Math.max(4,n*.72|0);o++){let l=_n()*6.28,c=a*.52;t.add(Math.cos(l)*c,r+(_n()-.5)*.5,Math.sin(l)*c,a*1.35+.5,a*.95+.7,l+1.57+(_n()-.5)*.5,.75,1,0,[0,r-.7,0],.45+.5*s/i)}}return t.add(0,10.4,0,.9,1.7,0,0,1,0,[0,9,0]),t.add(0,10.4,0,.9,1.7,1.57,0,1,0,[0,9,0]),[bf(e),t.done()]},poplar(n){let t=new ur,e=[];Kr(e,[0,0,0],[0,8,0],.2,.05);for(let i=0;i<n*4;i++){let s=i/(n*4),r=1.5+s*8,a=.95*Math.sin(Math.PI*(.12+s*.82)),o=_n()*6.28,l=1.3+_n()*.8;t.add(Math.cos(o)*a*.6,r,Math.sin(o)*a*.6,l,l*1.3,_n()*6.28,(_n()-.5)*.6,0,0,[0,r-.4,0],.6+.4*s)}return[bf(e),t.done()]},bush(){let n=new ur;for(let t=0;t<7;t++){let e=t/7*6.28,i=1.3+_n()*.5;n.add(Math.cos(e)*.42,.5+t%3*.16,Math.sin(e)*.42,i,i*.85,e,(_n()-.5)*.5,0,t&1,[0,.1,0],.75+t%3*.12)}return[null,n.done()]},reed(){let n=new ur;for(let t=0;t<3;t++)n.add(0,.47,0,1.5,1,t*1.05,0,1,1,[0,-.6,0],.95);return[null,n.done()]}};function a1(n,t,e){let i=t==="low",s=t1(i?512:1024),r=new Ke({map:s,vertexColors:!0,alphaTest:.42,side:rn}),a=new Ke({color:"#6a5847"});r.onBeforeCompile=d=>{d.uniforms.uT=e,d.vertexShader=`uniform float uT;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float wq=uT*1.5+instanceMatrix[3][0]*.31+instanceMatrix[3][2]*.17;transformed.x+=sin(wq+position.y)*.014*position.y;transformed.z+=cos(wq*.8+position.x)*.011*position.y;`),d.fragmentShader=d.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
{vec2 e=vMapUv*${i?"512.":"1024."};float l=max(0.,.5*log2(max(dot(dFdx(e),dFdx(e)),dot(dFdy(e),dFdy(e)))));diffuseColor.a*=1.+l*.42;}`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`).replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*directLightColor()*pow(max(dot(normalize(vFogV),sunV()),0.),3.)*.55;
#include <opaque_fragment>`).replace("void main() {",`#if NUM_DIR_LIGHTS > 0
vec3 directLightColor(){return directionalLights[0].color*.32;}vec3 sunV(){return directionalLights[0].direction;}
#else
vec3 directLightColor(){return vec3(0.);}vec3 sunV(){return vec3(0.);}
#endif
void main() {`)};let o=new fe,l=new wn,c=new O,u=new O,f=new O(0,1,0),h=new Xt;return(d,p,x)=>{if(!p.length)return;tm=17;let[g,m]=Lw[d](i?5:t==="mid"?7:11);for(let[v,y]of[[g,a],[m,r]]){if(!v)continue;let M=new ci(v,y,p.length);p.forEach((w,b)=>{M.setMatrixAt(b,o.compose(c.set(w.x,w.y||0,w.z),l.setFromAxisAngle(f,w.r||0),u.set(w.s,w.s*(w.t||1),w.s))),y===r&&M.setColorAt(b,h.set(w.c||"#ffffff"))}),M.computeBoundingSphere(),M.castShadow=!!x&&t==="high",M.matrixAutoUpdate=!1,n.add(M)}}}var o1={day:{top:"#2a68b8",low:"#b9cfdc",tint:"#fff8e6",road:"#ffffff",sun:"#fff0d4",sunI:4.3,hemi:"#bcd2ee",gnd:"#6d6a52",hemiI:.95,dir:[-.62,.56,.42],hill:["#64786c","#7f97a6"],grove:"#4d5f3c",fog:[60,1250],cloud:"#ffffff",cloudD:"#8fa3b8",cover:.5,glow:.22,glowC:"#ffe9c4",disc:1,lit:0,sea:"#2c6f86",exp:.92},sunset:{top:"#2f66a8",low:"#dcc8b0",tint:"#fff6de",road:"#ffffff",sun:"#ffcf9c",sunI:5.2,hemi:"#a9c0ea",gnd:"#7b6a52",hemiI:.85,dir:[-.86,.27,.43],hill:["#6d6a6c","#a08c8a"],grove:"#5f6240",fog:[40,1e3],cloud:"#ffe3c8",cloudD:"#8d8ea6",cover:.52,glow:.62,glowC:"#ffbd7c",disc:1,lit:.7,sea:"#5b7688",exp:.9},overcast:{top:"#75828d",low:"#b9c1c4",tint:"#eaf0ea",road:"#eef2f6",sun:"#e4ebf0",sunI:1.1,hemi:"#d0dae2",gnd:"#6a6a60",hemiI:1.9,dir:[-.3,.85,.3],hill:["#717f7e","#96a1a4"],grove:"#4c5a46",fog:[40,800],cloud:"#d6dce0",cloudD:"#7c8890",cover:.93,glow:.06,glowC:"#ffffff",disc:0,lit:.35,sea:"#56707a",exp:1},dusk:{top:"#0e1738",low:"#6d5f8e",tint:"#8f9fc8",road:"#aab2cc",sun:"#a9b8f5",sunI:1.5,hemi:"#8f99c4",gnd:"#474b5a",hemiI:1.5,dir:[.5,.55,-.5],hill:["#2d3354","#4b456f"],grove:"#27324a",fog:[60,1e3],cloud:"#9d86ad",cloudD:"#2c3258",cover:.55,glow:.25,glowC:"#ff9d7d",disc:0,lit:1.6,sea:"#2a3f66",exp:1.2},rain:{top:"#0b0e12",low:"#2b3138",tint:"#6f7f78",road:"#8b929c",sun:"#dfe9f7",sunI:2.1,hemi:"#93a2b6",gnd:"#3a3e43",hemiI:1.25,dir:[-.35,.85,.3],hill:["#1b2025","#22282e"],grove:"#141a18",fog:[10,380],cloud:"#2a3037",cloudD:"#14181d",cover:.95,glow:.05,glowC:"#9fb2c8",disc:0,lit:2.2,sea:"#141c22",exp:1.5}},Dw=[["NORRVIK TYRES","#10243f","#ffffff"],["Pemba Coffee","#6b2f1a","#ffe9c9"],["HALDEN","#ffffff","#c8202f"],["Kestrel Air","#0f6d8c","#ffffff"],["BRIGHTWELL OIL","#ffd21f","#1b1b1f"],["orla radio","#5b2a86","#ffffff"],["Volta Foods","#1f7a4d","#ffffff"],["CHALK GP","#123a8c","#ffffff"]],ae=n=>{let t=new Xt(n);return[t.r,t.g,t.b]};function Nw(n){let t=(n|0)%2147483646+1;return()=>(t=t*16807%2147483647)/2147483647}function jr(n,t,e){let i=document.createElement("canvas");return i.width=n,i.height=t,e(i.getContext("2d"),n,t),i}function Qr(n,t=!0,e=4){let i=new Jn(n);return i.colorSpace=ln,t&&(i.wrapS=i.wrapT=As),i.anisotropy=e,i}var $e=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}tri(t,e,i,s,r,a,o,l){this.p.push(...t,...e,...i);for(let c=0;c<3;c++)this.n.push(...s),this.c.push(...r);this.u.push(...a,...o,...l)}quad(t,e,i,s,r,a,o){if(!o){let l=e[0]-t[0],c=e[1]-t[1],u=e[2]-t[2],f=s[0]-t[0],h=s[1]-t[1],d=s[2]-t[2];o=[c*d-u*h,u*f-l*d,l*h-c*f];let p=Math.hypot(...o)||1;o=o.map(x=>x/p)}a||(a=[[0,0],[1,0],[1,1],[0,1]]),this.tri(t,e,s,o,r,a[0],a[1],a[3]),this.tri(e,i,s,o,r,a[1],a[2],a[3])}box(t,e,i,s,r,a,o,l){let c=new Ce(s,r,a);c.translate(t,e,i),l&&c.applyMatrix4(l),this.add(c,o)}add(t,e){t=t.index?t.toNonIndexed():t;let i=t.attributes.position.array,s=t.attributes.normal.array,r=t.attributes.uv?.array;for(let a=0;a<i.length;a++)this.p.push(i[a]),this.n.push(s[a]);for(let a=0;a<i.length/3;a++)this.c.push(...e),this.u.push(r?r[a*2]:0,r?r[a*2+1]:0)}done(){let t=new Ae;return t.setAttribute("position",new te(this.p,3)),t.setAttribute("normal",new te(this.n,3)),t.setAttribute("color",new te(this.c,3)),t.setAttribute("uv",new te(this.u,2)),this.p=this.n=this.c=this.u=null,t.computeBoundingSphere(),t}};function em(n,t,e,i=!1){let s={...o1[t.time]||o1.day},r=t.env||"country",a=Nw(n.len*7+n.n),o=n.n,l=new Rs,c=e==="high",u=e==="low",f=t.time==="rain",h=t.time==="dusk"||f,d=f?.62:1,p=Math.round(36/n.ds),x=R=>{if(!f)return 1;let H=Math.min(R%p,p-R%p)*n.ds;return d+.75*Math.exp(-H*H/130)};l.fog=new Jo(s.low,s.fog[0],s.fog[1]);let g=(R,H,K)=>(R=(R+o)%o,[n.x[R]-n.tz[R]*H,n.h[R]+K,n.z[R]+n.tx[R]*H]),m=new Float32Array(o);for(let R=0;R<o;R++){let H=0;for(let K=-3;K<3;K++){let ht=(R+K+o)%o,ft=(ht+1)%o;H+=n.tx[ht]*n.tz[ft]-n.tz[ht]*n.tx[ft]}m[R]=H/(6*n.ds)}let v=(R,H,K=3)=>{let ht=1e9;for(let ft=0;ft<o;ft+=K){let xt=n.x[ft]-R,It=n.z[ft]-H,Bt=xt*xt+It*It;Bt<ht&&(ht=Bt)}return Math.sqrt(ht)},y=u?256:512,M=!u,w=c,b=new Xt(s.glowC),_=new O(...s.dir).normalize();i1(_.toArray(),[b.r,b.g,b.b],s.glow);let S={value:yf()},E={value:Zx(u)},T=(R,H,{amt:K=1,rough:ht=.95,hist:ft=!1,bump:xt=1,...It}={})=>{let Bt=w?new ui({vertexColors:!0,map:R.map,normalMap:R.nrm,normalScale:new vt(xt,xt),roughness:ht,metalness:0,envMapIntensity:.55,...It}):new Ke({vertexColors:!0,map:R.map,...It});return Bt.onBeforeCompile=re=>{re.uniforms.uMac=S,re.uniforms.uHist=E;let Pt=(1/H).toFixed(5);re.vertexShader=re.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vM=uv;vMapUv=uv*${Pt};${w?`vNormalMapUv=uv*${Pt};`:""}`).replace("void main() {",`varying vec2 vM;
void main() {`),re.fragmentShader=re.fragmentShader.replace("void main() {",`uniform sampler2D uMac,uHist;varying vec2 vM;
void main() {`).replace("#include <map_fragment>",`{vec3 a=texture2D(map,vMapUv).rgb;${u?"":"a=mix(a,texture2D(map,vMapUv*.31+vec2(.37,.11)).rgb,.3+.35*smoothstep(8.,70.,length(vFogV)));"}
        ${u?`a*=mix(1.,.55+.9*texture2D(uMac,vM*.013).b,${K.toFixed(2)});`:`vec4 p=texture2D(uMac,vM*.0061),q=texture2D(uMac,vM*.043+.4);a*=mix(1.,(.58+.84*p.r)*(.72+.56*q.g),${K.toFixed(2)});`}${ft?"a*=pow(texture2D(uHist,vec2(vM.x/13.+.5,vM.y/52.)).rgb*1.98,vec3(1.35));":""}diffuseColor.rgb*=a;}`),w&&xt&&(re.fragmentShader=re.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=normalize(mix(normal,nonPerturbedNormal,smoothstep(10.,90.,length(vFogV))));`))},Bt.customProgramCacheKey=()=>"g"+H+K+ft+xt,Bt},I=(R,H={})=>{let K=w?new ui({vertexColors:!0,roughness:.85,envMapIntensity:.6,...H}):new Ke({vertexColors:!0,side:H.side||Ci});return R&&(K.map=R.map,w&&R.nrm&&(K.normalMap=R.nrm)),K},D=Qr(jr(64,256,(R,H,K)=>{let ht=R.createImageData(H,K);for(let ft=0;ft<K;ft++)for(let xt=0;xt<H;xt++){let It=xt/H,Bt=Math.exp(-(((It-.3)/.12)**2))+Math.exp(-(((It-.7)/.12)**2)),re=(ft*H+xt)*4;ht.data[re]=ht.data[re+1]=ht.data[re+2]=9,ht.data[re+3]=Math.min(150,Bt*92*(.8+Math.random()*.4)+46*Math.sin(Math.PI*It)**2)}R.putImageData(ht,0,0)})),L=Qr(jr(64,256,(R,H,K)=>{let ht=R.createImageData(H,K);for(let ft=0;ft<K;ft++)for(let xt=0;xt<H;xt++){let It=Math.min(xt,H-1-xt)/H,Bt=Math.min(1,It*7)*(Math.random()<.2?.12:.6+Math.random()*.4),re=(ft*H+xt)*4;ht.data[re]=ht.data[re+1]=ht.data[re+2]=255,ht.data[re+3]=Bt*235}R.putImageData(ht,0,0)})),B=new $e,z=new $e,Z=new $e,$=new $e,nt=new $e,j=new $e,lt=new $e,yt=ae("#eceae4"),Ht=ae("#7d7f85"),Jt=ae("#a9a8a2"),at=ae("#f3f1ea"),X=ae(t.color===7?"#ff6b5e":tn[t.color]||"#ff6b5e"),J=R=>ae("#"+new Xt(s.tint).multiply(new Xt(R)).getHexString()),q=J({country:"#e9f2d8",town:"#e2e8d0",forest:"#c3d6ae",coast:"#fff3d2",hills:"#f1e6cc"}[r]),Y=ae(s.road),et=ae("#5f6066"),Rt=q,St=J("#ffffff"),Ct=ae(h?"#8c939c":"#c3c8cc"),le=ae(h?"#4e545b":"#777d83"),ct=ae("#c4242f"),mt=r==="town",Mt=new Uint8Array(o);for(let R=0;R<o;R++)if(n.h[R]>4){for(let H=0;H<o;H++)if(n.h[R]-n.h[H]>4&&(n.x[R]-n.x[H])**2+(n.z[R]-n.z[H])**2<260){Mt[R]=1;break}}let Ut=[0,1,0],wt=6.5-.3,xe=1.25,se=R=>Math.abs(m[(R+o)%o])>1/120||Math.abs(m[(R+4)%o])>1/120,we=R=>m[R]>0?1:-1,F=ae(f?"#767c85":"#ffffff"),V=0;for(let R=0;R<o;R++){let H=(R+1)%o,K=R*n.ds,ht=(R+1)*n.ds,ft=x(R),xt=x(H),It=se(R),Bt=(Pt,ue,Ve,We,Re,Fe,on,bn,wi,Yi,zn=Ut)=>{let Hn=g(R,ue,Ve),Ei=g(R,Fe,on),Ws=g(H,bn,wi),To=g(H,We,Re),Ao=f?Yi.map(bc=>bc*ft):Yi;Fe>ue||bn>We?Pt.quad(Hn,Ei,Ws,To,Ao,[[ue,K],[Fe,K],[bn,ht],[We,ht]],zn):Pt.quad(Ei,Hn,To,Ws,Ao,[[Fe,K],[ue,K],[We,ht],[bn,ht]],zn)};Bt(B,-wt,0,-wt,0,0,0,0,0,Y),Bt(B,0,0,0,0,wt,0,wt,0,Y);for(let Pt of[-1,1]){let ue=Pt>0?n.lr[R]:n.ll[R],Ve=Pt>0?n.lr[H]:n.ll[H],We=mt||n.h[R]>.5||n.h[H]>.5,Re=It?6.5+xe:6.5+.12;if(Bt(j,Pt*wt,0,Pt*wt,0,Pt*(6.5-.1),0,Pt*(6.5-.1),0,yt),It){let zn=R&1?yt:ct,Hn=6.5+.62;Bt(j,Pt*(6.5-.1),0,Pt*(6.5-.1),0,Pt*Hn,.055,Pt*Hn,.055,zn,[0,1,0]),Bt(j,Pt*Hn,.055,Pt*Hn,.055,Pt*Re,.035,Pt*Re,.035,zn,[0,1,0]),We||Bt(j,Pt*Re,.035,Pt*Re,.035,Pt*(Re+.02),-.05,Pt*(Re+.02),-.05,Jt)}else Bt(B,Pt*(6.5-.1),0,Pt*(6.5-.1),0,Pt*Re,0,Pt*Re,0,Y);if(We)Bt($,Pt*Re,0,Pt*Re,0,Pt*ue,0,Pt*Ve,0,F);else{let zn=n.gs[R]===Pt?n.gk[R]:0,Hn=n.gs[H]===Pt?n.gk[H]:0;if(zn>.02||Hn>.02){let Ei=ue-.7-(ue-.7-6.5-3)*zn,Ws=Ve-.7-(Ve-.7-6.5-3)*Hn;Bt(z,Pt*Re,0,Pt*Re,0,Pt*Ei,0,Pt*Ws,0,q),Bt(Z,Pt*Ei,-.015,Pt*Ws,-.015,Pt*(ue-.7),-.015,Pt*(Ve-.7),-.015,St),Bt(z,Pt*(ue-.7),0,Pt*(Ve-.7),0,Pt*(ue+1.2),0,Pt*(Ve+1.2),0,q)}else Bt(z,Pt*Re,0,Pt*Re,0,Pt*(ue+1.2),0,Pt*(Ve+1.2),0,q)}let Fe=1,on=Mt[R]||Mt[H],bn=on?-1.3:-n.h[R]-.1,wi=on?-1.3:-n.h[H]-.1,Yi=(zn,Hn,Ei,Ws,To,Ao,bc,qm,Ym,$m)=>{let Zm=g(R,Pt*Hn,Ei),Jm=g(R,Pt*Ao,bc),Km=g(H,Pt*qm,Ym),jm=g(H,Pt*Ws,To),Ro=[[K,Ei],[K,bc+Math.abs(Ao-Hn)],[ht,Ym+Math.abs(qm-Ws)],[ht,To]];Pt>0?zn.quad(Zm,Jm,Km,jm,$m,Ro.map(Co=>[Co[0]/3,Co[1]/3])):zn.quad(jm,Km,Jm,Zm,$m,[Ro[3],Ro[2],Ro[1],Ro[0]].map(Co=>[Co[0]/3,Co[1]/3]))};if(We){let zn=It&&!mt?R>>1&1?yt:ct:Jt;Yi(nt,ue,0,Ve,0,ue,Fe,Ve,Fe,zn),Yi(nt,ue,Fe,Ve,Fe,ue+.35,Fe,Ve+.35,Fe,yt)}(We||on)&&Yi(nt,ue+.35,Fe,Ve+.35,Fe,ue+.35,bn,Ve+.35,wi,Jt)}let re=(Pt,ue,Ve,We,Re,Fe,on,bn,wi,Yi)=>Pt.quad(g(R,ue,Ve),g(R,Fe,on),g(H,bn,wi),g(H,We,Re),Yi);if((Mt[R]||Mt[H])&&re(nt,n.lr[R]+.35,-1.3,n.lr[H]+.35,-1.3,-n.ll[R]-.35,-1.3,-n.ll[H]-.35,-1.3,et),Mt[R]!==Mt[H]){let Pt=Mt[R]?H:R,ue=g(Pt,-n.ll[Pt]-.35,-1.3),Ve=g(Pt,n.lr[Pt]+.35,-1.3),We=[Ve[0],-.1,Ve[2]],Re=[ue[0],-.1,ue[2]];nt.quad(ue,Ve,We,Re,Jt),nt.quad(Ve,ue,Re,We,Jt)}}let C={p:[],n:[],c:[],u:[],x:[]},st=[],it=[[0,0],[.03,.035],[.075,.085],[.12,.085],[.155,.03],[.17,.02],[.185,.03],[.22,.085],[.265,.085],[.31,.035],[.34,0]].filter((R,H)=>!u||H%2===0),Ft=u?[.3]:[.12,.5,.88],ot=R=>mt||n.h[R]>.5;for(let R of[-1,1])for(let H of u?[.32,.68]:Ft){let K=-1;for(let ht=0;ht<=o;ht++){let ft=ht%o;if(ot(ft)||ot((ft+1)%o)&&ot((ft+o-1)%o)){K=-1;continue}let xt=R>0?n.lr[ft]:n.ll[ft],It=C.p.length/3,Bt=f?x(ft):1;if(it.forEach(([re,Pt],ue)=>{let Ve=g(ft,R*(xt+.09-Pt),H+re);C.p.push(...Ve);let We=it[Math.max(0,ue-1)],Re=it[Math.min(it.length-1,ue+1)],Fe=Re[0]-We[0],on=Re[1]-We[1],bn=Math.hypot(Fe,on);C.n.push(n.tz[ft]*R*Fe/bn,-on/bn*1,-n.tx[ft]*R*Fe/bn);let wi=.72+.28*Math.min(1,(H+re)/.5);C.c.push(Ct[0]*wi*Bt,Ct[1]*wi*Bt,Ct[2]*wi*Bt),C.u.push(ht*n.ds/4,(H+re)*.9)}),K>=0)for(let re=0;re<it.length-1;re++){let Pt=K+re,ue=It+re;R>0?C.x.push(Pt,ue,Pt+1,ue,ue+1,Pt+1):C.x.push(Pt,Pt+1,ue,ue,Pt+1,ue+1)}K=It}}for(let R=0;R<o;R++)if(!ot(R)&&(!u||R%2===0))for(let H of[-1,1]){let K=g(R,H*((H>0?n.lr[R]:n.ll[R])+.2),0);st.push({x:K[0],y:K[1],z:K[2],r:Math.atan2(n.tx[R],n.tz[R]),s:1})}let ge=[],Gt=(R,H)=>{if(Mt[R]||n.h[R]>.5)return!1;let K=R*n.ds;return mt||K<170||K>n.len-260||n.gs[R]===H&&n.gk[R]>.1};if(!u)for(let R=0;R<o;R++)for(let H of[-1,1]){let K=(R+1)%o;if(!Gt(R,H)||!Gt(K,H))continue;let ht=(H>0?n.lr[R]:n.ll[R])+.55,ft=(H>0?n.lr[K]:n.ll[K])+.55,xt=R*n.ds/.55,It=(R+1)*n.ds/.55;for(let[Bt,re,Pt,ue,Ve,We]of[[0,.3,0,3.7,0,6.2],[0,3.7,-.75,4.6,6.2,8.3]])lt.quad(g(R,H*(ht+Bt),re),g(R,H*(ht+Pt),ue),g(K,H*(ft+Pt),ue),g(K,H*(ft+Bt),re),[1,1,1],[[xt,Ve],[xt,We],[It,We],[It,Ve]]);if(R%2===0){let Bt=g(R,H*ht,0);ge.push({x:Bt[0],y:Bt[1],z:Bt[2],r:Math.atan2(H*-n.tz[R],H*n.tx[R]),s:1})}}let Qt=new $e;for(let R=0;R<2;R++)for(let H=0;H<12;H++){let K=wt*2/12,ht=-wt+H*K,ft=R*.7,xt=(It,Bt)=>{let re=g(0,It,.02);return[re[0]+n.tx[0]*Bt,re[1],re[2]+n.tz[0]*Bt]};Qt.quad(xt(ht,ft),xt(ht+K,ft),xt(ht+K,ft+.7),xt(ht,ft+.7),H+R&1?yt:ae("#2a2b30"),null,Ut)}for(let R=0;R<10;R++){let H=9+R*8-3,K=(Math.round(-H/n.ds)%o+o)%o,ht=R%2?2.6:-2.6,ft=(xt,It)=>{let Bt=g(K,ht+xt,.02);return[Bt[0]+n.tx[K]*It,Bt[1],Bt[2]+n.tz[K]*It]};Qt.quad(ft(-1.3,0),ft(1.3,0),ft(1.3,.16),ft(-1.3,.16),yt,null,Ut);for(let xt of[-1.3,1.14])Qt.quad(ft(xt,-1.3),ft(xt+.16,-1.3),ft(xt+.16,0),ft(xt,0),yt,null,Ut)}let N=new $e;for(let R=0;R<o;R++){let H=(R+1)%o,K=1.9,ht=[1,1,1],ft=xt=>Math.max(-6.5+2.1,Math.min(6.5-2.1,n.line[xt]));N.quad(g(R,ft(R)-K,.012),g(R,ft(R)+K,.012),g(H,ft(H)+K,.012),g(H,ft(H)-K,.012),ht,[[0,R*.12],[1,R*.12],[1,R*.12+.12],[0,R*.12+.12]],Ut)}let A=new $e,W=ae("#ffffff"),_t=ae("#ff3048");for(let R=0;R<o;R++){let H=(R+1)%o,K=.13;!n.brake[R]&&R%4>1||A.quad(g(R,n.line[R]-K,.02),g(R,n.line[R]+K,.02),g(H,n.line[H]+K,.02),g(H,n.line[H]-K,.02),n.brake[R]?_t:W,[[0,R*.4],[1,R*.4],[1,R*.4+.4],[0,R*.4+.4]],Ut)}let pt=1e9,bt=1e9,Lt=-1e9,ut=-1e9;for(let R=0;R<o;R++)pt=Math.min(pt,n.x[R]),Lt=Math.max(Lt,n.x[R]),bt=Math.min(bt,n.z[R]),ut=Math.max(ut,n.z[R]);let dt=(pt+Lt)/2,Ot=(bt+ut)/2,Yt=new Ln(4600,4600,1,1);Yt.rotateX(-Math.PI/2),Yt.translate(dt,-.09,Ot);{let R=Yt.attributes.position,H=Yt.attributes.uv,K=new Float32Array(R.count*3);for(let ht=0;ht<R.count;ht++)H.setXY(ht,R.getX(ht),R.getZ(ht)),K.set(q,ht*3);Yt.setAttribute("color",new Je(K,3))}let k=R=>new Ke({vertexColors:!0,...R}),gt=$x(y),Et=Jx(y),Dt=jx(y),zt=T(Et,3.1,{bump:.8}),Vt=I(null),ve=I(Dt,{roughness:.92}),At=k({polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),he=(R,H,K)=>{let ht=new ke(R,H);return ht.matrixAutoUpdate=!1,c&&(ht.receiveShadow=!0,ht.castShadow=!!K),l.add(ht),ht},ee=f?new gf(l,e,i):null,Wt=(R,H)=>ee?ee.soak(R,H):R;if(he(Yt,zt),he(z.done(),zt),Z.p.length&&he(Z.done(),T(Kx(y),3.4,{amt:.55,bump:1})),he(B.done(),Wt(T(gt,2.3,{hist:!0,rough:.86,amt:.8,bump:f?.3:.5}),1.9)),$.p.length&&he($.done(),Wt(T(gt,2.3,{rough:.9,amt:1.1,bump:.5}))),he(j.done(),Wt(T(Dt,2.2,{amt:.55,rough:.7,bump:.5}),.8)),he(nt.done(),ve,!0),he(Qt.done(),At).renderOrder=2,C.p.length){let R=new Ae;for(let[K,ht,ft]of[["position",C.p,3],["normal",C.n,3],["color",C.c,3],["uv",C.u,2]])R.setAttribute(K,new te(ht,ft));R.setIndex(C.x);let H=c?new ui({vertexColors:!0,map:Qp(),roughness:f?.3:.46,metalness:.72,envMapIntensity:1.1,side:rn}):new Ke({vertexColors:!0,map:Qp(),side:rn});he(R,H,!0)}if(he(N.done(),new Ke({map:D,opacity:f?.3:.85,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),lt.p.length){let R=he(lt.done(),new Ke({map:Qx(),color:h?"#8d949c":"#ffffff",transparent:!0,depthWrite:!1,side:rn,opacity:.8}));R.receiveShadow=!1,R.renderOrder=6}let Te=he(A.done(),new Pn({opacity:.62,vertexColors:!0,map:L,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));Te.renderOrder=2,Te.visible=t.showLine!==!1;let an=72,Qe=new Sl(s.sun,s.sunI),Vs=_;if(Qe.position.copy(Vs).multiplyScalar(120),l.add(Qe,Qe.target),l.add(new Ml(s.hemi,s.gnd,s.hemiI*(c?.55:u?2.1:1.55))),c){Qe.castShadow=!0,Qe.shadow.mapSize.set(4096,4096);let R=Qe.shadow.camera;R.left=R.bottom=-an,R.right=R.top=an,R.near=1,R.far=420,Qe.shadow.bias=-4e-4,Qe.shadow.normalBias=.035,Qe.shadow.radius=2.2}let ha=s1(s,Vs,[b.r,b.g,b.b],e);l.add(ha);let vc=r1(s,r,f);l.add(vc);let bo=new fe,_c=new wn,vs=new O,So=new O,yc=new O(0,1,0),ua=new Xt,_i=(R,H,K,ht)=>{if(!K.length)return null;let ft=new ci(R,H,K.length);return K.forEach((xt,It)=>{ft.setMatrixAt(It,bo.compose(vs.set(xt.x,xt.y||0,xt.z),_c.setFromAxisAngle(yc,xt.r||0),So.set(xt.s||1,xt.sy||xt.s||1,xt.sz||xt.s||1))),xt.c&&ft.setColorAt(It,ua.set(xt.c))}),ft.computeBoundingSphere(),c&&(ft.castShadow=ht,ft.receiveShadow=!1),ft.matrixAutoUpdate=!1,l.add(ft),ft},Mc={country:1,town:.5,forest:2,coast:.7,hills:1}[r],yi=[[],[],[]],wr=(u?200:c?620:380)*Mc|0,wo={value:0},_s=a1(l,e,wo),Er=f?["#39463c","#333f37","#414e44"]:t.time==="dusk"?["#56688a","#4c5d7c","#5f7090"]:t.time==="sunset"?["#e0cf9a","#cfc48c","#efd79c","#b9b880"]:r==="forest"?["#9fb48a","#8aa37c","#b2c096"]:["#c4cf9e","#aebf8c","#d6d4a4","#9db184"],ys=ut+74,Vm=[],Vf=r==="forest"?-1.5:-.1;for(let R=0;R<12e3&&yi[0].length+yi[1].length+yi[2].length<wr;R++){let H=pt-170+a()*(Lt-pt+340),K=bt-170+a()*(ut-bt+340),ht=a()<.62;if(ht){let re=a()*o|0,Pt=a()<.5?-1:1,ue=g(re,Pt*((Pt>0?n.lr[re]:n.ll[re])+7+a()*a()*60),0);H=ue[0],K=ue[2]}if(r==="coast"&&K>ys-26||!ht&&Math.sin(H*.021+2)+Math.sin(K*.024+1)+Math.sin((H+K)*.012)<Vf+a()*.8||v(H,K)<17.5)continue;let xt={forest:[.84,.97],hills:[.8,.95],coast:[.08,.8],town:[.1,.45],country:[.12,.3]}[r],It=a(),Bt=It<xt[0]?0:It<xt[1]?1:2;yi[Bt].push({x:H,z:K,r:a()*6.28,s:.8+a()*.65,t:.9+a()*.25,c:Er[a()*Er.length|0]})}let Eo=[],P=(R,H,K)=>(Eo.push([R,H,K]),yi.forEach((ht,ft)=>{yi[ft]=ht.filter(xt=>(xt.x-R)**2+(xt.z-H)**2>K*K)})),G=jr(512,512,(R,H)=>{R.fillStyle="#ece8e0",R.fillRect(0,0,H,H);for(let ht=0;ht<2600;ht++){let ft=Math.random()<.5?0:255;R.fillStyle=`rgba(${ft},${ft},${ft},.03)`,R.fillRect(Math.random()*H,Math.random()*H,4+Math.random()*30,3+Math.random()*12)}let K=R.createLinearGradient(0,0,0,H);K.addColorStop(.55,"rgba(70,58,44,0)"),K.addColorStop(1,"rgba(70,58,44,.34)"),R.fillStyle=K,R.fillRect(0,0,H,H);for(let ht=0;ht<3;ht++)for(let ft=0;ft<3;ft++){let xt=60+ft*156,It=48+ht*160;R.fillStyle="rgba(0,0,0,.25)",R.fillRect(xt-5,It-6,90,116),R.fillStyle="#f4f1ea",R.fillRect(xt-4,It-4,88,108);let Bt=R.createLinearGradient(xt,It,xt+60,It+100);Bt.addColorStop(0,"#2a3440"),Bt.addColorStop(.5,"#5d7183"),Bt.addColorStop(1,"#1d252e"),R.fillStyle=Bt,R.fillRect(xt,It,80,100),R.fillStyle="#f4f1ea",R.fillRect(xt+37,It,6,100),R.fillRect(xt,It+44,80,5),R.fillStyle="#d6d0c4",R.fillRect(xt-10,It+100,100,10),R.fillStyle="#4e6458";for(let re of[-34,84]){R.fillRect(xt+re,It-2,30,104),R.fillStyle="rgba(0,0,0,.18)";for(let Pt=0;Pt<12;Pt++)R.fillRect(xt+re,It+2+Pt*8.5,30,3);R.fillStyle="#4e6458"}}}),rt=jr(128,128,(R,H)=>{R.fillStyle="#000",R.fillRect(0,0,H,H),R.fillStyle="#ffce7a",[[0,0],[2,0],[1,1],[2,1],[0,2]].forEach(([K,ht])=>R.fillRect(15+K*39,12+ht*40,20,25))}),Q={country:16,town:120,forest:5,coast:34,hills:10}[r]*(u?.5:1),tt=[];for(let R=0;R<4e3&&tt.length<Q;R++){let H=a()*o|0,K=a()<.5?-1:1,ht=K>0?n.lr[H]:n.ll[H],ft=r==="town"?ht+9+a()*5:34+a()*26,xt=g(H,K*ft,0),It=7+a()*4;r==="town"&&(H*n.ds<70||H*n.ds>n.len-110)||r==="coast"&&xt[2]>ys-20||v(xt[0],xt[2])<(r==="town"?ht+6.5:30)||tt.some(Bt=>(Bt.x-xt[0])**2+(Bt.z-xt[2])**2<150)||(tt.push({x:xt[0],z:xt[2],r:Math.atan2(n.tx[H],n.tz[H]),s:It,sy:r==="town"?8+a()*6:5+a()*4,sz:It+2,c:(r==="coast"?["#eae6da","#f0ece2","#dfe3e2","#e9dcc6"]:["#cdb893","#bd8f76","#cfc6b3","#a9907a","#c9ad78","#b7a99a"])[a()*4|0]}),P(xt[0],xt[2],9))}let kt=new Ce(1,1,1).translate(0,.5,0),ie=new rl(.82,.5,4,1).rotateY(Math.PI/4).translate(0,.25,0);_i(kt,new Ke({map:Qr(G,!1,8),emissive:"#ffffff",emissiveMap:Qr(rt,!1),emissiveIntensity:s.lit}),tt,!0),_i(ie,new Ke({flatShading:!0}),tt.map(R=>({...R,y:R.sy,sy:6,c:["#8e4636","#7a3f35","#54565c"][R.s*7%3|0]})),!0);let Nt=new $e,qt=new $e,de=ae(h?"#6d7075":"#a9abab"),ce=ae("#4c535c"),Le=ae(h?"#4b515b":"#59636b"),ne=(R,H,K)=>{let ht=Math.max(n.lr[R],n.ll[R]);if(n.h[R]>.3)return;let ft=g(R,H*(ht+10),0);if(v(ft[0],ft[2])<15)return;let xt=g(R,H*(ht+16),0);if(v(xt[0],xt[2])<19)return;let It=new fe().makeRotationY(Math.atan2(H*-n.tz[R],H*n.tx[R])).setPosition(...g(R,H*(ht+3),0)),Bt=new O,re=11,Pt=9.2,ue=(Re,Fe,on)=>Bt.set(Re,Fe,on).applyMatrix4(It).toArray(),Ve=new O(0,.35,-1).transformDirection(It).toArray();for(let Re=0;Re<re;Re++){let Fe=.9+Re*.62,on=Re*.86;Nt.box(0,Fe/2,on,K,Fe,.88,de,It),Re===0&&Nt.box(0,1.35,-.48,K,.9,.06,ae("#e9e7e0"),It);let bn=a(),wi=1.18,Yi=K*.012,zn=-K/2+.4,Hn=K/2-.4,Ei=.62+.38*(1-Re/re);qt.quad(ue(Hn,Fe-.1,on+.12),ue(zn,Fe-.1,on+.12),ue(zn,Fe-.1+wi,on+.2),ue(Hn,Fe-.1+wi,on+.2),[Ei,Ei,Ei],[[bn,0],[bn+K/Pt,0],[bn+K/Pt,1],[bn,1]],Ve)}let We=re*.86;for(let Re of[-1,1])Nt.box(Re*(K/2+.1),3.4,We/2-.4,.2,7.2,We,ce,It);Nt.box(0,4.4,We+.1,K,8.8,.3,ce,It),Nt.box(0,10.9,We/2-1.6,K+3,.28,We+5,Le,It),Nt.box(0,10.7,-3.6+.1,K+3,.7,.2,ae("#e9e7e0"),It);for(let Re=0;Re<=Math.round(K/9);Re++){let Fe=-K/2+Re*K/Math.round(K/9);Nt.box(Fe,9.7,We,.32,2.6,.32,ce,It),Nt.box(Fe,10.45,We/2-1.6,.16,.5,We+4,ce,It)}P(ft[0],ft[2],K*.7+6)};ne((o-Math.round(26/n.ds))%o,-1,62),ne((o-Math.round(98/n.ds))%o,-1,62),ne(Math.round(62/n.ds)%o,-1,54),ne((o-Math.round(104/n.ds))%o,1,48);{let R=[...n.v.keys()].sort((K,ht)=>n.v[K]-n.v[ht]),H=[0];for(let K of R){if(H.length>6)break;H.some(ht=>Math.min(Math.abs(ht-K),o-Math.abs(ht-K))*n.ds<160)||(H.push(K),ne((K+o-12)%o,m[K]>0?-1:1,40))}}if(Nt.p.length){he(Nt.done(),I(null),!0);let R=new Ke({map:e1(u),vertexColors:!0,alphaTest:.5,side:rn,color:h?"#9aa0aa":"#ffffff"});R.onBeforeCompile=H=>{H.uniforms.uT=wo,H.vertexShader=`uniform float uT;
`+H.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y+=uv.y*(sin(uT*5.+position.x*.9+position.z*.7+position.y*3.)*.05+sin(uT*3.1+position.y*2.)*.04);`)},he(qt.done(),R)}let Ee=new $e,Ze=Math.max(n.ll[0],n.lr[0])+.9,Ge=new fe().makeRotationY(Math.atan2(n.tx[0],n.tz[0])).setPosition(...g(0,0,0)),Be=7;for(let R of[-1,1])Ee.box(R*Ze,3.9,Be,.5,7.8,.5,ce,Ge);for(let R of[7.2,8.9])for(let H of[-.45,.45])Ee.box(0,R,Be+H,Ze*2+.5,.14,.14,ce,Ge);for(let R=0;R<Ze;R++){let H=-Ze+1+R*2;Ee.box(H,8.05,Be,.1,1.7,.1,ce,Ge),Ee.add(new Ce(.09,2.55,.09).rotateZ(R&1?.87:-.87).translate(H+1,8.05,Be-.45).applyMatrix4(Ge),ce)}Ee.box(0,6.1,Be-.05,6.4,.9,.35,ae("#22242b"),Ge),he(Ee.done(),Vt,!0);let mn=new ke(new Ln(9.5,1.5),new Pn({map:Qr(jr(1024,134,(R,H,K)=>{R.fillStyle="#123a8c",R.fillRect(0,0,H,K),R.fillStyle="#ffffff",R.font='700 104px "Barlow Condensed",sans-serif',R.textAlign="center",R.textBaseline="middle",R.fillText(t.name,H/2,K/2+8,H-60)}),!1)}));mn.applyMatrix4(new fe().makeRotationY(Math.PI)),mn.position.set(0,8.05,Be-.56),mn.updateMatrix(),mn.applyMatrix4(Ge),l.add(mn);let Kt=new ci(new Nr(.36,16).rotateY(Math.PI),new Pn,5);for(let R=0;R<5;R++)Kt.setMatrixAt(R,bo.makeTranslation((R-2)*-1.15,6.1,Be-.26).premultiply(Ge)),Kt.setColorAt(R,ua.set("#3b1d22"));l.add(Kt),Kt.computeBoundingSphere();let nn=new $e,Ue=ae("#1f2a36"),si=ae("#d9dcdd"),yn=ae("#123a8c"),qi=(R,H,K)=>new fe().makeRotationY(Math.atan2(H*-n.tz[R],H*n.tx[R])).setPosition(...g(R,H*K,0)),ri=(o-Math.round(14/n.ds))%o;for(let R of[84,60,36]){let H=n.lr[ri]+12;if(![-.5,-.25,0,.25,.5].every(xt=>{let It=new O(xt*R,0,6).applyMatrix4(qi(ri,1,H));return v(It.x,It.z,1)>n.lr[ri]+5})||r==="none")continue;let ht=qi(ri,1,H),ft=(...xt)=>nn.box(...xt,ht);ft(0,2,5,R,4,10,si),ft(0,5.6,5.4,R-2,3.2,9,Ue),ft(0,7.5,4.6,R+3,.5,12.5,si),ft(0,4.1,-.6,R,.3,2.4,yn);for(let xt=0;xt<R/6-1;xt++){let It=-R/2+6+xt*6;ft(It,1.6,-.03,4.2,3,.2,Ue),ft(It+3,5.6,.85,.25,3.2,.2,si)}ft(-R/2+6,10,6,8,5,7,si),ft(-R/2+6,10.8,6,8.3,2,7.3,Ue),ft(-R/2+6,12.8,6,9.2,.4,8.2,yn);for(let xt=0;xt<R/9;xt++)ft(-R/2+5+xt*9,.7,-7.5,1.6,1.4,.5,xt&1?yn:si);{let xt=new O(0,0,5).applyMatrix4(ht);P(xt.x,xt.z,R*.56+4)}break}let Mi=[];if(f)for(let R=0,H=0;R<o-4;R+=p,H++){let K=H&1?1:-1,ht=(K>0?n.lr[R]:n.ll[R])+1.2,ft=qi(R,K,ht),xt=new O(0,0,3).applyMatrix4(ft);if(!(v(xt.x,xt.z,1)<ht-1)){nn.box(0,6.5,.6,.24,13,.24,ce,ft),nn.box(0,13,0,3.6,.9,.2,ae("#3b3f45"),ft);for(let It of[-1.2,0,1.2])Mi.push(new O(It,13,-.35).applyMatrix4(ft))}}else if(r==="town"||t.time==="dusk")for(let R=6;R<o;R+=Math.round(42/n.ds)){let H=(R/14|0)&1?1:-1,K=(H>0?n.lr[R]:n.ll[R])+.9,ht=qi(R,H,K);n.h[R]>.3||(nn.box(0,3.6,0,.16,7.2,.16,ce,ht),nn.box(0,7.2,-1.1,.14,.12,2.4,ce,ht),Mi.push(new O(0,7.1,-2.1).applyMatrix4(ht)))}let Ne=[],Mn=ae("#e0661f"),bi=[];for(let[R,H]of n.cn){let K=H>0?-1:1;if(Math.abs(m[R])<1/85||n.h[R]>.3)continue;for(let It=-7;It<=7;It++){let Bt=(R+It+o)%o,re=(K>0?n.lr[Bt]:n.ll[Bt])-.42;if(!(re<6.5+1.6))for(let Pt=0;Pt<3;Pt++){let ue=g(Bt,K*re,.02+Pt*.27);Ne.push({x:ue[0],y:ue[1],z:ue[2],c:It+8>>1&1?"#26272b":Pt===1?"#c4242f":"#e6e4de"},{x:ue[0]+n.tx[Bt]*1.1,y:ue[1],z:ue[2]+n.tz[Bt]*1.1,c:It+8>>1&1?"#26272b":Pt===1?"#c4242f":"#e6e4de"})}}let ht=(R+11)%o,ft=(K>0?n.lr[ht]:n.ll[ht])+2.4,xt=qi(ht,K,ft);v(...[0,2].map(It=>g(ht,K*ft,0)[It]),1)>6.5+3&&n.h[ht]<.3&&(nn.box(0,1.2,0,2.2,2.4,1.8,Mn,xt),nn.box(0,1.6,-.92,1.5,.8,.05,Ue,xt))}if(Ne.length&&_i(new Tn(.42,.42,.26,9).translate(0,.13,0),new Ke,Ne,!0),nn.p.length&&he(nn.done(),Vt,!0),Mi.length&&s.lit>.5){let R=new Ae().setFromPoints(Mi),H=Qr(jr(64,64,(ht,ft)=>{let xt=ht.createRadialGradient(32,32,0,32,32,32);xt.addColorStop(0,"rgba(255,240,205,1)"),xt.addColorStop(f?.07:.2,f?"rgba(235,240,255,.3)":"rgba(255,214,140,.6)"),f&&xt.addColorStop(.35,"rgba(210,225,255,.06)"),xt.addColorStop(1,f?"rgba(200,220,255,0)":"rgba(255,200,120,0)"),ht.fillStyle=xt,ht.fillRect(0,0,ft,ft)}),!1),K=new Ks(R,new Js({map:H,size:f?5.5:6,color:f?new Xt(2.1,2.3,2.6):"#ffffff",fog:!f,transparent:!0,depthWrite:!1,blending:ss}));K.layers.enable(1),K.renderOrder=7,l.add(K)}let Xe=t.cars.filter(R=>!R.bot).concat(t.cars.filter(R=>R.bot)).slice(0,5),hn=16,Si=Qr(jr(u?512:1024,u?1024:2048,(R,H,K)=>{let ht=K/hn;for(let ft=0;ft<hn;ft++){let xt=ft*ht;if(ft>=13){R.fillStyle="#f2f0ea",R.fillRect(0,xt,H,ht),R.fillStyle="#17181c",R.font=`800 ${ht*.95}px "Barlow Condensed",sans-serif`,R.textAlign="center",R.textBaseline="middle",R.fillText(["150","100","50"][ft-13],H/8,xt+ht*.56,H/4-10);continue}let It=ft<8?Dw[ft]:[Xe[(ft-8)%Xe.length].name.toUpperCase(),tn[Xe[(ft-8)%Xe.length].color],"#17181c"];R.fillStyle=It[1],R.fillRect(0,xt,H,ht),R.fillStyle=It[2],R.font=`800 ${ht*.74}px "Barlow Condensed",sans-serif`,R.textAlign="center",R.textBaseline="middle",R.fillText(It[0],H/2,xt+ht*.55,H-40)}}),!1,8),fa=new $e,Wm=(R,H,K,ht,ft=1)=>{let xt=new Ln(H,K).applyMatrix4(ht),It=xt.attributes.uv;for(let Bt=0;Bt<4;Bt++)It.setXY(Bt,It.getX(Bt)*ft,1-(R+1-It.getY(Bt))/hn);fa.add(xt,[1,1,1])},Wf=(R,H,K)=>{R=(R+o)%o;let ht=(H>0?n.lr[R]:n.ll[R])+.55,ft=g(R,H*ht,0);n.h[R]>.3||v(ft[0],ft[2],1)<ht-1.2||Wm(K,7.6,.95,new fe().makeRotationY(Math.atan2(H*-n.tz[R],H*n.tx[R])+Math.PI).setPosition(ft[0],1.36,ft[2]))},Xf=Math.round(8/n.ds),qf=a()*8|0;for(let R=-10;R<9;R++)Wf(R*Xf,-1,(qf+(R+10>>1))%8),Math.abs(R)>5&&Wf(R*Xf,1,(qf+R+12)%13);for(let[R,H]of n.cn)for(let K=-3;K<=3;K++)Wf(R+6+K*Xf,H>0?-1:1,(qf+R+(K>>1)+9)%13);for(let R=0;R<o;R++)if(n.brake[R]&&!n.brake[(R+1)%o]){let H=R;for(;n.brake[(H-1+o)%o]&&R-H<80;)H--;if(n.v[(H+o)%o]-n.v[R]<16)continue;[150,100,50].forEach((K,ht)=>{let ft=((R-Math.round(K/n.ds))%o+o)%o,xt=1,It=n.lr[ft]-.5,Bt=g(ft,xt*It,0),re=new fe().makeRotationY(Math.atan2(n.tx[ft],n.tz[ft])+Math.PI).setPosition(Bt[0],Bt[1]+1.55,Bt[2]);Wm(13+ht,1.5,1.05,re,.25)})}if(fa.p.length){let R=new ke(fa.done(),new Ke({map:Si,side:rn}));R.matrixAutoUpdate=!1,R.receiveShadow=c,l.add(R)}if(r==="coast"){let R=new ke(new Ln(4200,46).rotateX(-Math.PI/2).translate(dt,-.045,ys+6),new Ke({color:f?"#3c3b3b":h?"#6f6d70":"#cdb98c",map:Et.map}));R.geometry.attributes.uv.array.forEach((ht,ft,xt)=>{xt[ft]=ht*(ft&1?3:280)});let H=new ke(new Ln(4200,2e3).rotateX(-Math.PI/2).translate(dt,-.03,ys+1024),new vl({color:s.sea,shininess:90,specular:"#9fb4bd"}));l.add(R,H);let K=new $e;for(let ht=0;ht<9;ht++){let ft=pt-120+a()*(Lt-pt+240),xt=ys+90+a()*240,It=new fe().makeRotationY(a()*6).setPosition(ft,0,xt);K.box(0,.5,0,2.2,1.2,7,yt,It),K.box(0,5,0,.15,9,.15,ce,It);let Bt=new O(0,1.4,.3).applyMatrix4(It),re=new O(0,9,.2).applyMatrix4(It),Pt=new O(0,1.4,3.4).applyMatrix4(It);for(let ue of[[Bt,re,Pt],[Bt,Pt,re]])K.tri(...ue.map(Ve=>Ve.toArray()),[0,.4,.9],ae("#f3efe4"),[0,0],[0,0],[0,0])}he(K.done(),Vt)}if(r==="hills"||r==="coast"){let R=[];for(let H=0;H<900&&R.length<(u?40:110);H++){let K=pt-140+a()*(Lt-pt+280),ht=bt-140+a()*(ut-bt+280);if(v(K,ht)<21||r==="coast"&&Math.abs(ht-ys)>22)continue;let ft=.8+a()*a()*(r==="hills"?7:2.5);R.push({x:K,z:ht,y:ft*.2,r:a()*6,s:ft,sy:ft*(.6+a()*.5),sz:ft,c:["#86827a","#77756f","#97917f"][a()*3|0]})}_i(new ml(1,0),new Ke({flatShading:!0}),R,!0)}if(r==="country"){let R=[];for(let H=0;H<400&&R.length<34;H++){let K=pt-60+a()*(Lt-pt+120),ht=bt-60+a()*(ut-bt+120);v(K,ht)<26||R.push({x:K,z:ht,r:a()*6,c:"#c9ad62"})}_i(new Tn(.75,.75,1.3,12).rotateZ(Math.PI/2).translate(0,.75,0),new Ke,R,!0)}_s("fir",yi[0],!0),_s("pine",yi[1],!0);{let R=yi[2];_s("oak",R.filter((H,K)=>K%5),!0),_s("poplar",R.filter((H,K)=>!(K%5)),!0)}{let R=[],H=[],K=u?90:c?1100:320,ht=u?0:c?3600:700,ft=r==="town"?0:1;for(let It=0;It<(K+ht)*2*ft;It++){let Bt=a()*o|0,re=a()<.5?-1:1,Pt=re>0?n.lr[Bt]:n.ll[Bt];if(n.h[Bt]>.3)continue;let ue=It%4===0,Ve=Pt+(ue?2+a()*a()*16:.75+a()*a()*9),We=g(Bt,re*Ve,0),Re=(a()-.5)*n.ds,Fe=We[0]+n.tx[Bt]*Re,on=We[2]+n.tz[Bt]*Re;if((ue?R.length>=K:H.length>=ht)||r==="coast"&&on>ys-8||Math.sin(Fe*.05)+Math.cos(on*.043)<-.5+a()*.7||v(Fe,on,2)<(re>0?n.lr[Bt]:n.ll[Bt])+.6)continue;let bn=f?"#4a5148":t.time==="dusk"?"#6b7795":null;ue?R.push({x:Fe,z:on,r:a()*6,s:.8+a()*1.1,c:bn||Er[a()*Er.length|0]}):H.push({x:Fe,z:on,r:a()*6,s:.55+a()*.75,c:bn||(a()<.5?"#e6dcb4":"#c9cc98")})}let xt=It=>It.filter(Bt=>!Eo.some(re=>(Bt.x-re[0])**2+(Bt.z-re[1])**2<re[2]*re[2]));_s("bush",xt(R),!0),_s("reed",xt(H),!1)}if(st.length&&_i(new Ce(.13,1.25,.1).translate(0,.6,0),I(null,{roughness:.6,metalness:.5}),st.map(R=>({...R,c:h?"#4b5158":"#7a8086"})),!0),ge.length&&_i((()=>{let R=new $e;return R.box(0,1.85,0,.1,3.7,.1,[1,1,1]),R.add(new Ce(.08,1.2,.08).rotateX(-.69).translate(0,4.14,-.38),[1,1,1]),R.done()})(),I(null,{roughness:.5,metalness:.6}),ge.map(R=>({...R,c:h?"#555b63":"#8b9197"})),!0),ee){Qe.layers.enable(1),l.traverse(R=>{(R.isLight||R.isMesh||R.isPoints||R.isInstancedMesh)&&R!==ee.rain&&R.layers.enable(1)});for(let R of l.children)(R.geometry===Yt||R.renderOrder===2||R.renderOrder===6)&&R.layers.disable(1);l.children.forEach(R=>{[gt.map,Et.map,D].includes(R.material?.map)&&R.layers.disable(1)})}let Xm=-1;return{scene:l,sun:Qe,pal:s,aid:Te,wet:ee,follow(R,H){if(ha.position.set(H.position.x,0,H.position.z),vc.position.set(H.position.x*.9,0,H.position.z*.9),c){let K=an*2/4096,ht=Math.round(R.x/K)*K,ft=Math.round(R.z/K)*K;Qe.target.position.set(ht,R.y,ft),Qe.position.set(ht+Vs.x*180,R.y+Vs.y*180,ft+Vs.z*180)}},time(R){wo.value=R},lights(R){if(R!==Xm){Xm=R;for(let H=0;H<5;H++)Kt.setColorAt(H,ua.set(R===9?"#46f08c":H<R?"#ff2a3c":"#3b1d22"));Kt.instanceColor.needsUpdate=!0}},shadows(R){Qe.castShadow=R&&c},dispose(){ee?.dispose(),l.traverse(R=>{if(R.geometry?.dispose(),R.material){for(let H of["map","emissiveMap"])!xf.has(R.material[H])&&R.material[H]?.dispose();R.material.dispose()}R.shadow?.map?.dispose(),R.isInstancedMesh&&R.dispose()})}}}var en=(n,t,e)=>new O(n,t,e),fo=2.7,Os=5.2,Dn=1024,rm=[0,300],fr=740,c1=236,Ql=150,h1={c:690,a:770,k:850,w:930},Uw=985;function ps(n,t,e){let i=n.map(f=>[f[0],f[1],f[2],f[3],f[4]??.7,f[5]??0]),s=[],r=(f,h,d,p,x)=>.5*(2*h+(d-f)*x+(2*f-5*h+4*d-p)*x*x+(3*h-f-3*d+p)*x**3);for(let f=0;f<i.length-1;f++)for(let h=0;h<e;h++){let d=[i[Math.max(0,f-1)],i[f],i[f+1],i[Math.min(i.length-1,f+2)]];s.push(i[0].map((p,x)=>r(d[0][x],d[1][x],d[2][x],d[3][x],h/e)))}s.push(i[i.length-1]);let a=[],o=[],l=s[0][0]<s[s.length-1][0];for(let[f,h,d,p,x,g]of s)for(let m=0;m<t;m++){let v=m/t*6.283185,y=Math.cos(v),M=Math.sin(v);a.push(g+Math.sign(y)*Math.abs(y)**x*h,(d+p)/2+Math.sign(M)*Math.abs(M)**x*(p-d)/2,f)}let c=(f,h,d)=>l?o.push(f,h,d):o.push(f,d,h);for(let f=0;f<s.length-1;f++)for(let h=0;h<t;h++){let d=f*t+h,p=f*t+(h+1)%t;c(d,p,d+t),c(p,p+t,d+t)}for(let[f,h]of[[0,!0],[s.length-1,!1]]){let d=s[f],p=a.length/3;a.push(d[5],(d[2]+d[3])/2,d[0]);for(let x=0;x<t;x++){let g=f*t+x,m=f*t+(x+1)%t;h?c(p,m,g):c(p,g,m)}}let u=new Ae;return u.setAttribute("position",new te(a,3)),u.setIndex(o),u.computeVertexNormals(),u}var l1=[[0,0],[.04,.055],[.16,.1],[.38,.105],[.68,.06],[1,.008],[1,-.004],[.62,.004],[.3,-.012],[.08,-.03]];function ta(n){let t=[],e=[],i=l1.length;for(let[a,o,l,c,u]of n){let f=Math.sin(u),h=Math.cos(u);for(let[d,p]of l1)t.push(a,o+(p*-1*h+d*f)*c,l-(d*h+p*f)*c)}for(let a=0;a<n.length-1;a++)for(let o=0;o<i;o++){let l=a*i+o,c=a*i+(o+1)%i;e.push(l,c,l+i,c,c+i,l+i)}for(let[a,o]of[[0,1],[n.length-1,0]])for(let l=1;l<i-1;l++)o?e.push(a*i,a*i+l+1,a*i+l):e.push(a*i,a*i+l,a*i+l+1);let s=new Ae;s.setAttribute("position",new te(t,3)),s.setIndex(e);let r=s.toNonIndexed();return r.computeVertexNormals(),r}function ea(n,t,e,i,s){let r=t.clone().sub(n),a=r.length();r.normalize();let o=en(0,0,1).addScaledVector(r,-r.z).normalize(),l=o.clone().cross(r);return new Tn(1,1,a,s,1).scale(e,1,i).applyMatrix4(new fe().makeBasis(o,r,l).setPosition(n.clone().add(t).multiplyScalar(.5)))}var nm=(n,t,e,i)=>new Wa(new Ur(n),e,t,i);function ms(n,t,e,i=0){let s=new Cs(n.map(([a,o])=>new vt(a,o))),r=new Va(s,{depth:e,bevelEnabled:!1,curveSegments:6});if(r.rotateY(-Math.PI/2),r.translate(t+e/2,0,0),i){let a=r.attributes.position;for(let o=0;o<a.count;o++)a.setX(o,a.getX(o)+(a.getY(o)-n[0][1])*i)}return r.computeVertexNormals(),r}function Fw(n,t,e){let i=new Cs(n.map(([r,a])=>new vt(r,-a))),s=new Va(i,{depth:e,bevelEnabled:!1});return s.rotateX(-Math.PI/2),s.translate(0,t,0),s}var im={};function Sf(n){if(im[n])return im[n];let t=new $e,e=new $e,i=n?28:14,s=n?5:2,r=n?10:6,a=ae("#0d0e11"),o=ae("#1b1d21"),l=ae("#2a2d33"),c=ae("#8f959d"),u=ae("#050608"),f=ae("#a8874a"),h=(y,M)=>{y=y.index?y.toNonIndexed():y;let w=y.attributes.position.array,b=y.attributes.normal.array,_=new Float32Array(w.length/3*2);for(let S=0;S<w.length;S+=9){let E=0,T=0;for(let D=0;D<9;D+=3)E+=b[S+D],T+=b[S+D+1];let I=Math.abs(E)>Math.abs(T)*.8?Math.sign(E):0;for(let D=0;D<9;D+=3){let L=w[S+D],B=w[S+D+1],z=w[S+D+2],Z=(S+D)/3*2,$,nt;M?($=h1[M]/Dn,nt=Uw):I?($=I>0?(fo-z)/Os:(z+Os-fo)/Os,nt=(I>0?rm[0]:rm[1])+298-B*c1):($=(z+Os-fo)/Os,nt=fr-L*Ql),_[Z]=Math.min(.999,Math.max(.001,$)),_[Z+1]=1-nt/Dn}}y.setAttribute("uv",new Je(_,2)),t.add(y,[1,1,1])},d=y=>{for(let M of[-1,1])y(M)},p=(y,M)=>e.add(y,M);h(ps([[2.56,.05,.255,.315,.8],[2.5,.1,.235,.345,.75],[2.3,.135,.235,.385,.7],[1.95,.175,.24,.445,.62],[1.55,.215,.22,.52,.55],[1.1,.27,.19,.6,.52],[.72,.315,.165,.655,.5],[.4,.35,.15,.68,.5],[0,.375,.14,.7,.52],[-.45,.375,.14,.76,.56],[-.95,.33,.15,.74,.62],[-1.45,.22,.2,.62,.7],[-1.95,.1,.29,.47,.8]],i,s)),h(ps([[-.5,.135,.72,1.12,.8],[-.62,.165,.66,1.135,.78],[-.85,.19,.56,1.09,.74],[-1.15,.175,.5,.99,.74],[-1.5,.125,.46,.85,.78],[-1.85,.075,.43,.7,.85],[-2.08,.045,.42,.58,.9]],i,s)),p(ps([[-.555,.105,.86,1.095,.85],[-.47,.118,.845,1.108,.85]],i,1),a),p(ps([[-.5,.09,.87,1.08,.85],[-.462,.1,.86,1.09,.85]],i,1),u),h(ms([[-.82,1.05],[-1,1.12],[-1.85,1],[-2.02,.93],[-2,.55],[-1.4,.78]],0,.016)),p(new Ce(.2,.045,.09).translate(0,1.165,-.6),f),p(new Ce(.03,.06,.05).translate(0,1.13,-.6),o),p(ea(en(0,.5,1.62),en(0,.6,1.64),.008,.008,5),c),p(ea(en(0,.6,1.64),en(0,.6,1.72),.006,.006,5),c),p(ea(en(.09,.62,.98),en(.09,.74,.95),.004,.004,4),a),d(y=>{h(ps([[.5,.2,.4,.635,.6,y*.56],[.44,.235,.36,.66,.56,y*.56],[.2,.275,.28,.672,.55,y*.565],[-.2,.29,.22,.66,.58,y*.555],[-.65,.26,.18,.6,.62,y*.51],[-1.1,.19,.16,.47,.7,y*.42],[-1.5,.1,.16,.32,.8,y*.32],[-1.72,.05,.17,.25,.9,y*.27]],i,s)),p(ps([[.46,.17,.43,.615,.62,y*.56],[.512,.182,.417,.622,.62,y*.56]],i,1),u);for(let E of[-.06,.06])p(new Ce(.012,.17,.02).translate(y*.56+E,.52,.512),o);if(n)for(let E=0;E<7;E++)p(new Ce(.17,.012,.035).rotateX(-.5).rotateZ(-y*.1).translate(y*(.55-E*.006),.672-E*.013,-.12-E*.085),a);p(Fw([[0,.62],[y*.34,.62],[y*.56,.5],[y*.76,.3],[y*.8,.02],[y*.79,-.55],[y*.74,-.8],[y*.8,-.95],[y*.74,-1.12],[y*.56,-1.2],[y*.5,-1.95],[0,-1.95]].sort(()=>0),.085,.022),o),p(new Ce(.05,.008,1.25).rotateZ(y*.5).translate(y*.815,.125,-.3),l);for(let E of[.15,-.25,-.65])p(new Ce(.05,.03,.02).translate(y*.795,.108,E),l);for(let E=0;E<4;E++)p(ms([[.72-E*.05,.09],[.6-E*.05,.24-E*.018],[.36-E*.04,.2-E*.012],[.24,.09]],y*(.42+E*.1),.01,y*.28),o);h(ms([[.62,.1],[.7,.26],[.5,.34],[.28,.3],[.3,.1]],y*.79,.012,y*.1),"k"),h(ps([[.45,.1,.765,.855,.6,y*.66],[.5,.112,.755,.865,.62,y*.66],[.56,.1,.765,.855,.7,y*.655],[.6,.05,.79,.835,.8,y*.65]],n?16:10,2),"a"),p(new Ce(.18,.076,.006).translate(y*.66,.81,.446),ae("#a9bccb")),p(ea(en(y*.56,.79,.53),en(y*.33,.66,.55),.035,.006,6),o),p(ea(en(y*.7,.77,.52),en(y*.66,.66,.3),.03,.006,6),o);let M=(E,T,I=.034,D=.009)=>p(ea(en(y*E[0],E[1],E[2]),en(y*T[0],T[1],T[2]),I,D,r),o),w=[.68,.47,1.62],b=[.7,.21,1.62],_=[.62,.52,-1.5],S=[.64,.2,-1.5];M([.2,.5,1.86],w),M([.24,.53,1.36],w),M([.19,.27,1.9],b),M([.25,.24,1.3],b),M([.22,.47,1.5],[.68,.25,1.6],.016,.011),M([.18,.4,1.8],[.7,.39,1.76],.022,.008),M([.2,.57,-1.1],_),M([.1,.55,-1.72],_),M([.27,.24,-1.02],S),M([.12,.27,-1.75],S),M([.18,.38,-1.42],[.62,.48,-1.44],.016,.011),M([.08,.34,-1.5],[.62,.35,-1.5],.024,.02),M([.1,.31,-1.86],[.64,.33,-1.7],.02,.008);for(let[E,T,I]of[[.745,1.62,.215],[.7,-1.5,.22]])p(new Tn(I,I*.94,.16,n?24:12).rotateZ(Math.PI/2).translate(y*E,.345,T),o),p(ms([[T+.12,.24],[T+.2,.34],[T+.14,.5],[T-.02,.53],[T-.1,.4],[T-.06,.22]],y*(E-.1),.02),l);if(h(ms([[2.62,.1],[2.6,.2],[2.42,.3],[2.12,.335],[2.06,.3],[2.08,.1]],y*.955,.014,y*.12)),p(new Ce(.13,.01,.5).translate(y*.92,.1,2.33),o),p(ms([[2.5,.22],[2.3,.34],[2.14,.35],[2.2,.25]],y*.99,.01,y*.5),o),h(ms([[-1.9,.98],[-1.86,1.12],[-1.92,1.2],[-2.42,1.23],[-2.47,1.16],[-2.47,.84],[-2.36,.62],[-2.3,.36],[-2.16,.34],[-2.06,.66],[-1.98,.82]],y*.69,.02)),n)for(let E=0;E<4;E++)p(new Ce(.026,.008,.13).rotateX(.25).translate(y*.69,1.16-E*.035,-2.38),a);p(ea(en(y*.1,.72,.06),en(y*.17,.66,-.12),.045,.045,8),ae("#23252b")),p(new ei(.042,8,6).translate(y*.105,.735,.1),ae("#e8e6df")),p(ps([[-.36,.1,.6,.74,.9,y*.16],[-.12,.11,.56,.7,.9,y*.15]],10,1),ae("#23252b")),p(new Ce(.035,.012,.2).rotateX(-.35).translate(y*.08,.742,-.13),f)});{let y=[];for(let b=0;b<=24;b++){let _=b/24*6.2832,S=Math.cos(_),E=Math.sin(_);y.push(en(E*.245*(S>0?1-.28*S:1),.7-.03*S,.1+S*(S>0?.5:.42)))}let M=new Cs(y.map(b=>new vt(b.x,-b.z)));p(new gl(M).rotateX(-Math.PI/2).translate(0,.709,0),u),p(new Wa(new Ur(y.slice(0,24),!0),n?40:20,.022,6),a);let w=[];for(let b=0;b<=10;b++){let _=(b/10-.5)*3.5+Math.PI;w.push(en(Math.sin(_)*.235,.755,.06+Math.cos(_)*.4))}if(p(nm(w,.05,n?24:12,8),ae("#1f2126")),p(new Ce(.2,.11,.025).rotateX(-.5).translate(0,.725,.235),o),p(new Ce(.085,.05,.004).rotateX(-.5).translate(0,.735,.218),ae("#58c8ff")),n)for(let[b,_,S]of[[-.07,.75,"#ff4b4b"],[.07,.75,"#3ddc84"],[-.07,.71,"#ffd21f"],[.07,.71,"#4ea1ff"]])p(new ei(.008,6,5).translate(b,_,.21),ae(S));h(new ei(.152,n?28:14,n?20:10).scale(.95,1.04,1.14).translate(0,.87,-.12),"a"),p(new ei(.156,n?28:14,8,0,6.2832,1.22,.46).scale(.95,1.04,1.14).translate(0,.872,-.118),ae("#101824")),h(new Or(.149,.008,6,n?28:14).rotateX(Math.PI/2).scale(.95,1,1.14).translate(0,.945,-.12),"c"),p(new Ce(.05,.015,.05).translate(0,1.03,-.17),a)}{let y=w=>[en(w*.3,.75,-.5),en(w*.33,.9,-.36),en(w*.325,.985,-.12),en(w*.27,.995,.16),en(w*.14,.985,.4)],M=[...y(-1),en(0,.98,.47),...y(1).reverse()];p(nm(M,.033,n?60:26,n?12:7),l),p(ps([[.5,.03,.93,1,.9],[.62,.024,.78,.9,.9],[.72,.022,.66,.8,.9]],10,2),l),h(nm([en(-.17,1.012,.36),en(0,1.014,.455),en(.17,1.012,.36)],.016,12,6),"w")}let x=[-1,-.82,-.6,-.36,-.16,0,.16,.36,.6,.82,1],g=(y,M,w,b,_,S,E)=>x.filter(T=>S?Math.abs(T)>=S:!0).map(T=>{let I=Math.abs(T),D=Math.max(0,1-I/.36);return[T*.95,y+_*Math.sin(Math.PI*Math.min(1,I*1.02))*.6+D*.02,M-I*E,w*(1-.25*D-.15*I),b*(1-.4*D)]}),m=(y,M,w,b,_,S,E,T)=>{let I=g(y,M,w,b,_,S,E);if(!S)return h(ta(I),T);let D=I.length/2;h(ta(I.slice(0,D)),T),h(ta(I.slice(D)),T)};m(.125,2.68,.3,.06,.035,0,.1,"k"),m(.165,2.5,.2,.24,.05,0,.1),m(.215,2.37,.165,.42,.06,.16,.09,"a"),m(.27,2.27,.13,.6,.06,.16,.08);for(let y of[-.085,.085])h(ms([[2.52,.16],[2.5,.28],[2.28,.28],[2.36,.15]],y,.012),"k");let v=(y,M,w,b,_)=>[-1,-.88,-.6,-.25,0,.25,.6,.88,1].map(S=>[S*.69,y-_*(1-Math.abs(S)**3),M,w,b]);p(ta(v(1,-1.93,.34,.16,.045)),o),p(ta(v(.5,-1.98,.2,.3,.03)),o),p(ta(v(.58,-2.12,.15,.55,.03)),o);for(let y of[-.09,.09])p(ms([[-1.86,.5],[-1.9,.95],[-1.98,1.11],[-2.12,1.12],[-2.13,1.08],[-2.02,1.06],[-1.97,.92],[-1.98,.5]],y,.014),l);p(new sl(.022,.12,4,8).rotateX(Math.PI/2).translate(0,1.13,-2.12),l);{let y=[[-1.5,.095],[-1.8,.14],[-2.05,.23],[-2.24,.34]];for(let M=0;M<3;M++){let[w,b]=y[M],[_,S]=y[M+1];e.quad([-.52,b,w],[.52,b,w],[.52,S,_],[-.52,S,_],o),e.quad([-.52,S,_],[.52,S,_],[.52,b,w],[-.52,b,w],o)}for(let M of[-.52,-.36,-.2,.2,.36,.52])p(ms([[-1.5,.085],[-1.8,.13],[-2.05,.22],[-2.24,.33],[-2.24,.2],[-1.9,.1]],M,.012),l)}p(new Tn(.062,.072,.34,n?20:10,1,!0).rotateX(Math.PI/2-.12).translate(0,.6,-2.08),f),p(new Tn(.055,.055,.02,n?20:10).rotateX(Math.PI/2-.12).translate(0,.61,-2.16),u),p(ps([[-1.9,.07,.3,.43,.7],[-2.2,.06,.3,.4,.6]],12,1),l),p(new Ce(.11,.15,.03).translate(0,.35,-2.205),a);{let y=ta(v(1.09,-2.2,.24,.62,.03)),M=y.attributes.position,w=y.attributes.normal,b=y.attributes.uv=new Je(new Float32Array(M.count*2),2);for(let _=0;_<M.count;_++){let S=_-_%3,E=w.getZ(S)+w.getZ(S+1)+w.getZ(S+2)<0;b.setXY(_,(8+(.69-M.getX(_)*(E?1:-1))/1.38*620)/Dn,1-(884+Math.max(0,Math.min(1,(1.232-M.getY(_))/.165))*92)/Dn)}t.add(y,[1,1,1])}return im[n]={paint:t.done(),parts:e.done()}}var sm=["PEMBA COFFEE","HALDEN","KESTREL AIR","BRIGHTWELL","orla radio","VOLTA FOODS","NORRVIK"],Ow=(n,t,e)=>"#"+new Xt(n).lerp(new Xt(t),e).getHexString();function u1(n,t,e){let i=document.createElement("canvas");i.width=i.height=e;let s=i.getContext("2d",{willReadFrequently:!0});s.scale(e/Dn,e/Dn);let r=n.slot,a=new Xt(t).getHSL({}).l>.8,o=[["#f2f0ea","#14161b"],["#14161b","#f2f0ea"],["#1b2a57","#f2f0ea"],["#14161b","#ffd21f"],["#f2f0ea","#1b2a57"]][r%5],l=a?"#1b2a57":o[0],c=o[1],u=String(n.id%99+1),f=sm[r%7],h=sm[(r+3)%7],d=sm[(r+5)%7],p=y=>new Xt(y).getHSL({}).l>.5?"#14161b":"#ffffff",x=(y,M,w,b,_,S,E=0,T=0)=>{s.save(),s.translate(M,w),s.rotate(E),T&&s.transform(1,0,T,1,0,0),s.fillStyle=S,s.font=`800 ${b}px "Barlow Condensed",sans-serif`,s.textAlign="center",s.textBaseline="middle",s.fillText(y,0,0,_),s.restore()};s.fillStyle=t,s.fillRect(0,0,Dn,Dn);for(let[y,M]of rm.entries()){let w=I=>(y?I+Os-fo:fo-I)/Os*Dn,b=I=>M+298-I*c1,_=(I,...D)=>{s.fillStyle=I,s.beginPath();for(let[L,B]of D)s.lineTo(w(L),b(B));s.closePath(),s.fill()},S=y?-1:1;s.save(),s.beginPath(),s.rect(0,M,Dn,300),s.clip(),r%3===0?(_(l,[2.7,0],[2.7,.4],[1.5,.47],[.2,.3],[-1.3,.22],[-1.3,0]),_(c,[1.5,.47],[.2,.3],[-1.3,.22],[-1.3,.19],[.2,.255],[1.5,.435]),_(l,[-.9,1.25],[-1.35,.4],[-1.8,.4],[-1.45,1.25])):r%3===1?(_(l,[2.7,1.25],[1.05,1.25],[.6,0],[2.7,0]),_(c,[1.05,1.25],[.96,1.25],[.51,0],[.6,0]),_(l,[-1.05,1.25],[-1.55,0],[-2.5,0],[-2.5,1.25])):(_(l,[2.7,1.25],[2.7,0],[-.1,0],[.75,1.25]),_(l,[-.62,1.25],[-1.05,.62],[-2.5,.62],[-2.5,1.25]),_(c,[.84,1.25],[.75,1.25],[-.1,0],[-.01,0])),_("rgba(8,9,12,.92)",[.55,.235],[-1.8,.2],[-1.8,0],[.55,0]);let E=s.createLinearGradient(0,b(.5),0,b(.16));E.addColorStop(0,"rgba(0,0,0,0)"),E.addColorStop(1,"rgba(0,0,0,.38)"),s.fillStyle=E,s.fillRect(0,b(.5),Dn,b(.1)-b(.5));let T=(I,D)=>{let L=s.getImageData(Math.round(w(I)*e/Dn),Math.round(b(D)*e/Dn),1,1).data;return p(`rgb(${L[0]},${L[1]},${L[2]})`)};x(f,w(-.14),b(.485),46,160,T(-.14,.485),0,-.12*S),x(h,w(1.12),b(.41),24,74,T(1.12,.41)),x(u,w(-1.02),b(.93),62,70,T(-1.02,.93),0,-.12*S),x(n.name.toUpperCase(),w(-.14),b(.335),21,96,T(-.14,.335),0,-.12*S),x(d,w(-1.5),b(.86),20,66,T(-1.5,.86)),s.fillStyle=Ow(t,"#000000",.72),s.fillRect(Math.min(w(-1.84),w(-2.5)),b(1.25),132,b(.3)-b(1.25)),x(h,w(-2.2),b(.98),26,92,"#ffffff"),x(u,w(-2.2),b(.74),40,60,t),s.strokeStyle="rgba(0,0,0,.3)",s.lineWidth=1.3;for(let I of[1.62,.98,-.42,-1.22])s.beginPath(),s.moveTo(w(I),b(.7)),s.lineTo(w(I),b(.12)),s.stroke();s.restore()}let g=y=>(y+Os-fo)/Os*Dn,m=(y,M,w,b,_)=>{s.fillStyle=y,s.beginPath(),s.moveTo(g(M),fr-b*Ql),s.lineTo(g(w),fr-_*Ql),s.lineTo(g(w),fr+_*Ql),s.lineTo(g(M),fr+b*Ql),s.fill()};s.save(),s.beginPath(),s.rect(0,602,Dn,276),s.clip(),s.fillStyle=t,s.fillRect(0,600,Dn,280),r%3===0?(m(l,2.7,.75,.07,.13),m(c,2.7,2.46,.2,.2)):r%3===1?(s.fillStyle=l,s.fillRect(g(.9),600,Dn,280),s.fillStyle=c,s.fillRect(g(.86),600,9,280),m(t,2.7,1,.05,.09),s.fillStyle=l,s.fillRect(0,600,g(-1.2),280)):(s.fillStyle=l,s.fillRect(g(.35),600,Dn,280),s.fillRect(0,600,g(-1.05),280),s.fillStyle=c,s.fillRect(g(.35),600,10,280),m(t,2.7,1.15,.045,.07));{let y=r%3===1?t:r%3===0?l:t;s.fillStyle=y,s.beginPath(),s.arc(g(1.28),fr,30,0,7),s.fill(),s.lineWidth=3,s.strokeStyle=p(y),s.stroke(),x(u,g(1.28),fr,42,46,p(y),-Math.PI/2)}x(h,g(1.9),fr,17,44,r%3===0?p(l):p(t),-Math.PI/2),s.strokeStyle="rgba(0,0,0,.28)",s.lineWidth=1.3;for(let y of[1.62,.98])s.beginPath(),s.moveTo(g(y),600),s.lineTo(g(y),880),s.stroke();s.restore(),s.fillStyle=l,s.fillRect(0,880,640,100),x(r%2?"CHALK GP":f,320,932,88,560,p(l)),s.fillStyle=c,s.fillRect(0,880,640,6),s.fillRect(0,974,640,6);for(let[y,M]of[["c",t],["a",l],["k","#17191e"],["w","#f2f0ea"]])s.fillStyle=M,s.fillRect(h1[y]-40,940,80,84);let v=new Jn(i);return v.colorSpace=ln,v.anisotropy=e>600?8:4,v}function f1(n){let t=n?44:24,e=new $e,i=ae("#17181a"),s=ae("#1f2023"),r=ae("#33363c"),a=ae("#5a6068"),o=ae("#c9322f"),l=[[.6,-.47],[.72,-.5],[.86,-.5],[.945,-.465],[.985,-.39],[1,-.28],[1,.28],[.985,.39],[.945,.465],[.86,.5],[.72,.5],[.6,.47]];e.add(new js(l.map(u=>new vt(...u)),t).rotateZ(-Math.PI/2),i);for(let u of[-.17,.17])e.add(new Tn(1.002,1.002,.012,t,1,!0).rotateZ(Math.PI/2).translate(u,0,0),s);for(let u of[-1,1]){e.add(new js([[.001,.3],[.14,.3],[.2,.36],[.46,.42],[.57,.47],[.61,.485],[.63,.47]].map(([f,h])=>new vt(f,h)),t).rotateZ(-Math.PI/2).scale(u,1,1),r),e.add(new is(.575,.62,t).rotateY(u*Math.PI/2).translate(u*.492,0,0),a),e.add(new Tn(.075,.085,.12,6).rotateZ(Math.PI/2).translate(u*.34,0,0),o),e.add(new is(.12,.145,t).rotateY(u*Math.PI/2).translate(u*.325,0,0),a);for(let f=0;f<(n?10:5);f++)e.add(new Ce(.012,.2,.045).translate(u*.425,.36,0).rotateX(f/(n?10:5)*6.2832),ae("#0c0d0f"))}return e.done()}function d1(){let n=document.createElement("canvas");n.width=n.height=512;let t=n.getContext("2d");t.translate(256,256),t.strokeStyle=t.fillStyle="#fff",t.textAlign="center",t.textBaseline="middle",t.font='800 40px "Barlow Condensed",sans-serif';for(let i of[0,Math.PI]){[..."NORRVIK"].forEach((s,r)=>{t.save(),t.rotate(i+(r-3)*.105),t.fillText(s,0,-228),t.restore()});for(let s of[-1,1]){t.lineWidth=13,t.beginPath();let r=i-Math.PI/2+s*.98;t.arc(0,0,228,r-.48,r+.48),t.stroke()}}let e=new Jn(n);return e.colorSpace=ln,e.anisotropy=4,e}function tc(n,t=14,e=.62,i=0){let s=[],r=[];n.forEach(([l,c,u,f])=>{for(let h=0;h<t;h++){let d=h/t*Math.PI*2,p=Math.cos(d),x=Math.sin(d);s.push(i+Math.sign(p)*Math.abs(p)**e*c,(u+f)/2+Math.sign(x)*Math.abs(x)**e*(f-u)/2,l)}});for(let l=0;l<n.length-1;l++)for(let c=0;c<t;c++){let u=l*t+c,f=l*t+(c+1)%t,h=u+t,d=f+t;r.push(u,f,h,f,d,h)}let a=(l,c)=>{let u=n[l],f=s.length/3;s.push(i,(u[2]+u[3])/2,u[0]);for(let h=0;h<t;h++){let d=l*t+h,p=l*t+(h+1)%t;c?r.push(f,p,d):r.push(f,d,p)}};a(0,!0),a(n.length-1,!1);let o=new Ae;return o.setAttribute("position",new te(s,3)),o.setIndex(r),o.computeVertexNormals(),o}var m1=[["c","w","c","w"],["w","c","c","k"],["k","c","c","k"],["c","c","k","w"],["w","w","c","c"],["c","k","w","c"]];function p1(n,t,e){let i=new $e,s={c:ae(n),w:ae("#eeece6"),k:ae("#1c1e23")},[r,a,o,l]=m1[t%6].map(p=>s[p]),c=s.c,u=ae("#17181c"),f=ae("#23252b"),h=ae("#6f747c"),d=e?10:18;i.add(tc([[1,.3,.19,.58],[1.5,.235,.22,.51],[2,.175,.25,.42],[2.35,.13,.26,.36],[2.58,.085,.27,.33]],d,.7),r),i.add(tc([[-1.98,.13,.3,.5],[-1.6,.27,.2,.7],[-.9,.41,.14,.82],[-.35,.42,.13,.74],[.1,.4,.13,.68],[.55,.35,.15,.645],[1.02,.3,.19,.58]],d,.66),a),i.add(tc([[-1.98,.035,.55,.66],[-1.4,.1,.58,.92],[-.85,.17,.6,1.1],[-.55,.185,.62,1.17],[-.44,.15,.74,1.14]],d,.75),l),i.add(tc([[-.47,.115,.86,1.09],[-.42,.1,.88,1.07]],10),u),i.box(0,1.02,-1.3,.025,.36,.9,l);for(let p of[-1,1]){i.add(tc([[-1.75,.05,.17,.3],[-1.3,.17,.15,.43],[-.8,.27,.13,.55],[-.2,.33,.13,.63],[.2,.31,.17,.63],[.34,.25,.24,.6]],d-4,.6,p*.58),o),i.box(p*.6,.43,.35,.38,.2,.03,u),i.box(p*.6,.655,-.15,.3,.02,.4,u),i.box(p*.8,.2,.55,.03,.28,.5,f),i.box(p*.87,.09,-.2,.05,.06,2.7,c),i.add(new Ce(.2,.11,.09).rotateY(p*-.12).translate(p*.63,.8,.5),r),i.box(p*.63,.8,.452,.17,.085,.01,ae("#8fa3b5")),i.box(p*.47,.75,.5,.22,.025,.04,f);for(let[x,g,m]of[[1.62,.22,.4],[-1.5,.24,.46]])for(let[v,y]of[[.26,g],[-.26,g],[.18,m],[-.18,m]]){let M=new fe().makeRotationY(p*(v>0?-.3:.3)).setPosition(p*.46,y,x+v*.55);i.box(0,0,0,.66,.03,.055,f,M)}i.box(p*.96,.24,2.36,.025,.26,.6,c),i.box(p*.9,.3,2.22,.2,.025,.24,c),i.add(new Ce(.035,.82,.66).translate(p*.7,.78,-2.17),u),i.box(p*.722,.98,-2.17,.012,.32,.6,c)}i.box(0,.095,-.3,1.72,.04,3.1,f),i.add(new Ce(1.3,.03,.62).rotateX(.42).translate(0,.24,-2.02),f);for(let p of[-.45,-.15,.15,.45])i.box(p,.22,-2.05,.025,.22,.55,u);i.box(0,.15,2.5,1.9,.03,.28,c),i.add(new Ce(1.84,.022,.17).rotateX(.24).translate(0,.21,2.33),s.w),i.add(new Ce(1.8,.022,.15).rotateX(.42).translate(0,.28,2.18),c),i.add(new Ce(1.38,.045,.4).rotateX(-.12).translate(0,1.02,-2.12),c),i.add(new Ce(1.38,.035,.22).rotateX(-.62).translate(0,1.14,-2.35),s.w),i.box(0,.52,-2.16,1.34,.03,.24,f);for(let p of[-.11,.11])i.box(p,.76,-2.06,.035,.52,.2,u);i.add(new Tn(.075,.09,.34,10,1,!0).rotateX(Math.PI/2).translate(0,.58,-2.06),h),i.add(new ei(.34,14,6,0,6.3,0,1.2).scale(.82,.28,1.35).translate(0,.62,.12),u),i.add(new ei(.165,14,10).scale(1,1.05,1.12).translate(0,.84,-.1),t%2?s.w:c),i.add(new ei(.17,12,6,0,6.3,1.25,.5).scale(1,1,1.12).translate(0,.85,-.095),ae("#1a2434"));{let p=new Or(.33,.032,7,18,Math.PI);p.rotateX(-Math.PI/2),p.rotateY(Math.PI),p.scale(1,1,1.55),p.translate(0,.99,-.02),i.add(p,f),i.add(new Ce(.045,.36,.05).rotateX(-.5).translate(0,.84,.57),f);for(let x of[-1,1])i.add(new Ce(.05,.3,.1).rotateX(.35).translate(x*.33,.86,-.08),f)}return i.done()}function Bw(n){let t=n?16:26,e=new $e,i=ae("#1b1c1f"),s=ae("#8d939b"),r=ae("#303339"),a=[[.6,-.5],[.93,-.5],[.985,-.44],[1,-.34],[1,.34],[.985,.44],[.93,.5],[.6,.5]];e.add(new js(a.map(o=>new vt(...o)),t).rotateZ(-Math.PI/2),i);for(let o of[-1,1]){e.add(new is(.74,.8,t).rotateY(o*Math.PI/2).translate(o*.505,0,0),ae("#26272b")),e.add(new Nr(.6,t).rotateY(o*Math.PI/2).translate(o*.3,0,0),r),e.add(new is(.52,.61,t).rotateY(o*Math.PI/2).translate(o*.49,0,0),s);for(let l=0;l<(n?5:9);l++)e.add(new Ce(.05,.56,.1).translate(o*.43,.3,0).rotateX(l/(n?5:9)*6.2832),s);e.add(new Tn(.13,.13,.1,8).rotateZ(Math.PI/2).translate(o*.46,0,0),r)}return e.done()}function kw(n,t,e,i){let s=e?256:512,r=document.createElement("canvas");r.width=s,r.height=s/2;let a=r.getContext("2d"),o=s/2,l=(x,g,m,v,y,M)=>{a.fillStyle=M,a.font=`800 ${g}px "Barlow Condensed",sans-serif`,a.fillText(x,m,v,y)};a.textAlign="center",a.textBaseline="middle",l("CHALK GP",o*.3,s*.5,o*.16,s*.94,"#17181c"),l(String(t),o*.56,s*.25,o*.67,s*.4,"#17181c"),l(String(t),o*.56,s*.75,o*.67,s*.4,"#ffffff");let c=new Jn(r);c.colorSpace=ln,c.anisotropy=4;let u=new $e,f=(x,g,m,v,y)=>{let M=x.attributes.uv;for(let w=0;w<M.count;w++)M.setXY(w,g+(v-g)*M.getX(w),m+(y-m)*M.getY(w));u.add(x,[1,1,1])},h=m1[i%6];f(new Ln(1.24,.2).rotateY(Math.PI).rotateX(.95).translate(0,1.158,-2.363),0,.68,1,1);let d=h[0]==="k"?[.5,1]:[0,.5],p=h[3]==="k"?[.5,1]:[0,.5];f(new Ln(.3,.34).rotateX(-Math.PI/2+.13).rotateY(Math.PI).translate(0,.572,1.32),d[0],0,d[1],.64);for(let x of[-1,1])f(new Ln(.42,.3).rotateY(x*Math.PI/2).translate(x*.024,1.03,-1.27),p[0],0,p[1],.64);return new ke(u.done(),new Ke({map:c,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}))}function zw(n,t){let e=document.createElement("canvas");e.width=256,e.height=56;let i=e.getContext("2d");i.font='700 38px "Barlow Condensed",sans-serif';let s=Math.min(240,i.measureText(n).width+30);i.fillStyle="rgba(11,30,74,.88)",i.fillRect(128-s/2,4,s,44),i.fillStyle=tn[t],i.fillRect(128-s/2,44,s,6),i.textAlign="center",i.textBaseline="middle",i.fillText(n,128,28,226);let r=new Jn(e);r.colorSpace=ln;let a=new tl(new Ba({map:r,depthWrite:!1,transparent:!0,fog:!1}));return a.renderOrder=20,a}var ec=class{constructor(t,e,i,s,r,a){this.wet=a,this.scene=t,this.tier=i;let o=e.length,l=i==="high",c=i==="low",u=c?new Ke({vertexColors:!0}):new ui({vertexColors:!0,roughness:a?.2:.32,metalness:.12,envMap:r,envMapIntensity:a?1.5:.62});this.mat=u,c||(this.parts=new ui({vertexColors:!0,roughness:a?.3:.48,metalness:.25,envMap:r,envMapIntensity:a?1.2:.6,side:rn})),this.items=new Map,this.lampOn=new Pn({color:a?new Xt(5,.2,.18):"#ff2a3c"}),this.lampOff=new Pn({color:"#5a1a22"});let f=new Ce(.16,.16,.05);e.forEach((y,M)=>{let w=new Ki,b=new Ki,_=new ke(f,this.lampOff);_.position.set(0,.34,-2.08);let S=null;if(c)b.add(new ke(p1(tn[y.color],y.slot,c),u),_,kw(y,y.id%99+1,c,y.slot));else{let T={map:u1(y,tn[y.color],l?1024:512),roughness:a?.22:.34,metalness:.08,envMap:r,envMapIntensity:a?1.5:.7},I=l?new xl({...T,clearcoat:1,clearcoatRoughness:.05}):new ui(T);S=new ke(Sf(l).paint,I);let D=new ke(Sf(l).parts,this.parts);S.castShadow=D.castShadow=S.receiveShadow=D.receiveShadow=l,b.add(S,D,_),_.position.z=-2.225,_.scale.set(.6,.8,.4),S.userData.parts=D}w.add(b),w.rotation.order="YXZ";let E=zw(y.name,y.color);t.add(w,E),this.items.set(y.id,{skin:S,k:M,root:w,shell:b,lamp:_,tag:E,spin:0,roll:0,pitch:0,u:0,last:[null,null]})}),this.wheels=new ci(c?Bw(c):f1(l),c?new Ke({vertexColors:!0}):new ui({vertexColors:!0,roughness:a?.45:.72,metalness:.05,envMap:r,envMapIntensity:a?1:.5}),o*4),this.wheels.frustumCulled=!1,this.wheels.castShadow=l,t.add(this.wheels);let h=new $e;for(let y of[-1,1])h.add(new is(c?.7:.66,c?.84:.93,c?16:26).rotateY(y*Math.PI/2).translate(y*.512,0,0),[1,1,1]);this.bands=new ci(h.done(),new Ke({vertexColors:!0,side:c?rn:Ci,map:c?null:d1(),transparent:!c,depthWrite:c,polygonOffset:!c,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),o*4),this.bands.frustumCulled=!1,t.add(this.bands),this.C=new Xt("#ffcf1f");for(let y=0;y<o*4;y++)this.bands.setColorAt(y,this.C);let d=document.createElement("canvas");d.width=d.height=64;let p=d.getContext("2d");p.filter="none";let x=p.createRadialGradient(32,32,4,32,32,32);x.addColorStop(0,"rgba(0,0,0,.62)"),x.addColorStop(.6,"rgba(0,0,0,.42)"),x.addColorStop(1,"rgba(0,0,0,0)"),p.fillStyle=x,p.fillRect(0,0,64,64),this.blob=new ci(new Ln(2.7,6).rotateX(-Math.PI/2),new Pn({map:new Jn(d),transparent:!0,depthWrite:!1,opacity:l?.55:.95,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),o),this.blob.frustumCulled=!1,this.blob.renderOrder=4,t.add(this.blob),this.sn=i==="low"?300:1100,this.si=0,this.sp=new Float32Array(this.sn*12);let g=new Ae;this.sa=new Je(this.sp,3).setUsage(os),g.setAttribute("position",this.sa);let m=[];for(let y=0;y<this.sn;y++)m.push(y*4,y*4+1,y*4+2,y*4+1,y*4+3,y*4+2);g.setIndex(m),this.skids=new ke(g,new Pn({color:"#17181c",transparent:!0,opacity:.42,depthWrite:!1,side:rn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.skids.frustumCulled=!1,this.skids.renderOrder=3,t.add(this.skids),this.dn=i==="low"?60:340,this.di=0,this.dp=new Float32Array(this.dn*3).fill(-99),this.dd=new Float32Array(this.dn*4),this.dv=new Float32Array(this.dn*3);let v=new Ae;this.pa=new Je(this.dp,3).setUsage(os),this.qa=new Je(this.dd,4).setUsage(os),v.setAttribute("position",this.pa),v.setAttribute("data",this.qa),this.uS={value:500},this.dust=new Ks(v,new An({transparent:!0,depthWrite:!1,uniforms:{s:this.uS},vertexShader:"attribute vec4 data;varying vec4 v;uniform float s;void main(){v=data;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(420.,s*(.8+(1.-data.a)*3.6)/max(.5,-p.z));}",fragmentShader:`varying vec4 v;void main(){float d=length(gl_PointCoord-.5)*2.;float a=v.a*(1.-smoothstep(.1,1.,d))*.36*(.55+.45*sin(v.r*90.+gl_PointCoord.x*7.)*sin(gl_PointCoord.y*8.+v.a*5.));if(a<.01)discard;gl_FragColor=vec4(v.rgb,a);
#include <colorspace_fragment>
}`})),this.dust.frustumCulled=!1,this.dust.renderOrder=8,t.add(this.dust),this.cSmoke=ae("#eeeae4"),this.cDust=ae(s.lit>1?"#3c3b34":"#8b7f5e"),this.cSand=ae(s.lit>1?"#54504a":"#c9b48c"),this.M=new fe,this.W=new fe,this.E=new Zn(0,0,0,"YXZ"),this.Q=new wn,this.V=new O,this.S=new O}kit(){let t=this.fn=this.tier==="low"?90:420;this.fi=0,this.fp=new Float32Array(t*3),this.fv=new Float32Array(t*3),this.fl=new Float32Array(t);let e=new Ae;this.fa=new Je(new Float32Array(t*6).fill(-99),3).setUsage(os),this.fc=new Je(new Float32Array(t*6),3).setUsage(os),e.setAttribute("position",this.fa),e.setAttribute("color",this.fc),this.fm=new Dr(e,new za({vertexColors:!0,transparent:!0,blending:ss,depthWrite:!1,fog:!1})),this.fm.frustumCulled=!1,this.fm.renderOrder=11,this.scene.add(this.fm);let i=this.bn=this.tier==="low"?16:70;this.bi=0,this.bits=Array.from({length:i},()=>null);let s=new Ae;s.setAttribute("position",new te([-.5,0,-.3,.5,.02,-.4,.1,.05,.5,.5,.02,-.4,.7,0,.2,.1,.05,.5],3)),s.computeVertexNormals(),this.bm=new ci(s,new Ke({side:rn}),i),this.bm.frustumCulled=!1,this.bm.castShadow=this.tier==="high";let r=new fe().makeScale(0,0,0);for(let a=0;a<i;a++)this.bm.setMatrixAt(a,r),this.bm.setColorAt(a,this.C);this.scene.add(this.bm)}spark(t,e,i,s,r,a,o=.35){this.fm||this.kit();let l=this.fi=(this.fi+1)%this.fn;this.fp.set([t,e,i],l*3),this.fv.set([s,r,a],l*3),this.fl[l]=o*(.6+Math.random()*.8),this.hot=!0}scrape(t,e,i,s){let r=Math.min(9,2+Math.abs(t.speed)*.12);for(let a=0;a<r;a++)this.spark(e,t.y+.25+Math.random()*.5,i,t.vx*(.25+Math.random()*.6)+(Math.random()-.5)*5,Math.random()*3.4,t.vz*(.25+Math.random()*.6)+(Math.random()-.5)*5,.4)}burst(t,e,i,s,r,a,o){let l=Math.min(1,a/22),c=6+l*46;for(let u=0;u<c;u++)this.spark(t,e,i,s*(.3+Math.random()*.7)+(Math.random()-.5)*15,Math.random()*6,r*(.3+Math.random()*.7)+(Math.random()-.5)*15,.5);if(!(a<4)){for(let u=0;u<2+l*12;u++){let f=o[u%o.length],h=this.bi=(this.bi+1)%this.bn,d=.5+Math.random()*.3;this.bits[h]={x:t,y:e+.1,z:i,vx:s*d+(Math.random()-.5)*9,vy:1+Math.random()*5,vz:r*d+(Math.random()-.5)*9,a:Math.random()*6,b:Math.random()*6,wa:(Math.random()-.5)*26,wb:(Math.random()-.5)*26,s:.16+Math.random()*.42,life:9,g:f.y},this.bm.setColorAt(h,new Xt(u%3?"#1a1b1f":tn[f.color]||"#ffffff"))}this.bm.instanceColor.needsUpdate=!0;for(let u=0;u<1+l*3;u++)this.puff(t+(Math.random()-.5),e,i+(Math.random()-.5),s*.4+(Math.random()-.5)*4,r*.4+(Math.random()-.5)*4,this.cSmoke)}}fly(t){if(!this.fm)return;if(this.hot){let i=!1,s=this.fa.array,r=this.fc.array;for(let a=0;a<this.fn;a++){if(this.fl[a]<=0){r[a*6]&&r.fill(0,a*6,a*6+6);continue}i=!0,this.fl[a]-=t;let o=a*3,l=this.fv;l[o+1]-=14*t;for(let f=0;f<3;f++)this.fp[o+f]+=l[o+f]*t;this.fp[o+1]<.02&&l[o+1]<0&&(l[o+1]*=-.4);let c=Math.max(0,Math.min(1,this.fl[a]*4)),u=.022;for(let f=0;f<3;f++)s[a*6+f]=this.fp[o+f],s[a*6+3+f]=this.fp[o+f]-l[o+f]*u;r[a*6]=6*c,r[a*6+1]=3.1*c*c,r[a*6+2]=.8*c*c*c,r[a*6+3]=1.6*c,r[a*6+4]=.4*c,r[a*6+5]=0}this.fa.needsUpdate=this.fc.needsUpdate=!0,this.hot=i}let e=!1;this.bits.forEach((i,s)=>{if(i){if(e=!0,i.life-=t,i.life<=0){this.bits[s]=null,this.bm.setMatrixAt(s,this.M.makeScale(0,0,0));return}if(i.vy-=15*t,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t,i.y<i.g+.04){i.y=i.g+.04,i.vy*=i.vy<-1?-.35:0;let r=Math.exp(-t*3.2);i.vx*=r,i.vz*=r,i.wa*=r,i.wb*=r}i.a+=i.wa*t,i.b+=i.wb*t,this.bm.setMatrixAt(s,this.M.compose(this.V.set(i.x,i.y,i.z),this.Q.setFromEuler(this.E.set(i.a,i.b,0)),this.S.setScalar(i.s)))}}),e&&(this.bm.instanceMatrix.needsUpdate=!0)}glow(t){if(!this.gl){let i=document.createElement("canvas");i.width=i.height=64;let s=i.getContext("2d"),r=s.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,"rgba(255,200,190,1)"),r.addColorStop(.12,"rgba(255,60,50,.75)"),r.addColorStop(.45,"rgba(255,20,20,.16)"),r.addColorStop(1,"rgba(255,0,0,0)"),s.fillStyle=r,s.fillRect(0,0,64,64);let a=new Ae;this.ga=new Je(new Float32Array(t.length*3),3).setUsage(os),a.setAttribute("position",this.ga),this.gl=new Ks(a,new Js({map:new Jn(i),size:2,color:new Xt(1.25,1.25,1.25),transparent:!0,depthWrite:!1,blending:ss})),this.gl.frustumCulled=!1,this.gl.renderOrder=10,this.gl.layers.enable(1),this.scene.add(this.gl),this.scene.traverse(o=>{if(o.isMesh&&!o.isSprite&&!(o===this.blob||o===this.skids||o===this.dust)&&this.items.size){let l=o;for(;l&&l!==this.scene;){for(let c of this.items.values())l===c.root&&o.layers.enable(1);l=l.parent}}}),this.wheels.layers.enable(1),this.bands.layers.enable(1)}let e=performance.now()%260<170;t.forEach((i,s)=>{let r=Math.sin(i.yaw),a=Math.cos(i.yaw),o=e||i.flags&hs;this.ga.setXYZ(s,i.x-r*2.22,o?i.y+.36:-99,i.z-a*2.22),this.items.get(i.id).lamp.material=o?this.lampOn:this.lampOff}),this.ga.needsUpdate=!0}puff(t,e,i,s,r,a){let o=this.di=(this.di+1)%this.dn;this.dp.set([t,e,i],o*3),this.dv.set([s,.9,r],o*3),this.dd.set([a[0],a[1],a[2],1],o*4)}mark(t,e,i,s,r,a,o){let l=t.last[e],c=t.last[e]=[i-a*.19,s,r-o*.19,i+a*.19,s,r+o*.19];if(!l)return;let u=(l[0]-c[0])**2+(l[2]-c[2])**2;if(u<.5){t.last[e]=l;return}if(u>40)return;let f=this.si=(this.si+1)%this.sn,h=f*12;this.sp.set(l,h),this.sp.set(c,h+6),this.sa.addUpdateRange(h,12),this.sa.needsUpdate=!0}pose(t,e,i,s,r){let a=this.items.get(t);if(!a)return;let o=Math.sin(e.yaw),l=Math.cos(e.yaw),c=(e.speed-a.u)/Math.max(i,.004);a.u=e.speed;let u=Math.min(1,i*8),f=-Math.atan(e.slope*(o*e.cx+l*e.cz));a.pitch+=(Math.max(-.045,Math.min(.045,-c*.0018))-a.pitch)*u,a.roll+=(Math.max(-.05,Math.min(.05,e.r*e.speed*.0012))-a.roll)*u,a.grade=(a.grade??f)+(f-(a.grade??f))*u,a.root.position.set(e.x,e.y,e.z),a.root.rotation.set(a.grade,e.yaw,0),a.shell.rotation.set(a.pitch,0,a.roll),a.shell.position.y=e.flags&ii?Math.random()*.035:0,a.lamp.material=e.flags&hs?this.lampOn:this.lampOff,a.spin+=e.speed*i/.35,a.root.updateMatrix();for(let g=0;g<4;g++){let m=g<2,v=g&1?1:-1,y=m?.335:.36;this.E.set(a.spin%6.2832,m?-e.steer*.32:0,0),this.W.compose(this.V.set(v*(m?.82:.8),y,m?1.62:-1.5),this.Q.setFromEuler(this.E),this.S.set(m?.33:.44,y,y)),this.W.premultiply(a.root.matrix),this.wheels.setMatrixAt(a.k*4+g,this.W),this.bands.setMatrixAt(a.k*4+g,this.W)}this.M.copy(a.root.matrix).multiply(this.W.makeTranslation(0,.035,0)),this.blob.setMatrixAt(a.k,this.M);let h=Math.hypot(s.position.x-e.x,s.position.z-e.z),d=e.flags&(to|Ds),p=e.flags&ii;if(a.skin&&this.tier==="high"){let g=Sf(h*Math.tan((s.fov||60)*.00873)<24);a.skin.geometry!==g.paint&&(a.skin.geometry=g.paint,a.skin.userData.parts.geometry=g.parts)}if(d&&!p&&h<120){let g=e.flags&Ds?-1.6:1.5;for(let m=0;m<2;m++){let v=m?.79:-.79;this.mark(a,m,e.x-o*g-l*v,e.y+.025,e.z-l*g+o*v,-l,o)}}else a.last[0]=a.last[1]=null;let x=p&&this.t&&Pp(this.t,e);if(!p&&!this.wet&&h<90&&e.speed>74&&Math.random()<i*9)for(let g=0;g<7;g++)this.spark(e.x-o*1.9+(Math.random()-.5)*.5,e.y+.05,e.z-l*1.9+(Math.random()-.5)*.5,e.vx*.72+(Math.random()-.5)*5,.8+Math.random()*2.4,e.vz*.72+(Math.random()-.5)*5,.3);if((d||p)&&!(this.wet&&!p)&&Math.abs(e.speed)>7&&h<110)for(let g=Math.random()+i*(this.tier==="low"?12:x?95:55);g>1;g--){let m=Math.random()<.5?.8:-.8;this.puff(e.x-o*1.7-l*m,e.y+.3,e.z-l*1.7+o*m,e.vx*.25,e.vz*.25,x?this.cSand:p?this.cDust:this.cSmoke)}if(a.tag.visible=!r&&h<110&&h>7,a.tag.visible){let g=Math.max(1.5,h*.075);a.tag.position.set(e.x,e.y+1.7+g*.14,e.z),a.tag.scale.set(g,g*.22,1),a.tag.material.opacity=Math.min(1,(110-h)/40*.9)}}end(t,e){this.fly(t),this.uS.value=e,this.bands.instanceMatrix.needsUpdate=this.wheels.instanceMatrix.needsUpdate=this.blob.instanceMatrix.needsUpdate=!0;for(let i=0;i<this.dn;i++)this.dd[i*4+3]<=0||(this.dd[i*4+3]=Math.max(0,this.dd[i*4+3]-t*.85),this.dp[i*3]+=this.dv[i*3]*t,this.dp[i*3+1]+=this.dv[i*3+1]*t,this.dp[i*3+2]+=this.dv[i*3+2]*t);this.pa.needsUpdate=this.qa.needsUpdate=!0}ghost(t){if(!this.gh){let e=new ke(p1("#ffffff",4,!0),new Pn({color:"#9fd0ff",transparent:!0,opacity:.34,depthWrite:!1}));e.renderOrder=9,this.scene.add(e),this.gh=e}this.gh.visible=!!t,t&&(this.gh.position.set(t.x,t.y,t.z),this.gh.rotation.y=t.yaw)}hide(t,e){let i=this.items.get(t);i&&(i.root.visible=!e)}};var In={steer:0,throttle:0,brake:0,touch:matchMedia("(pointer: coarse)").matches},dr=new Set,nc=0,om=!1,lm=!1,cm=!1,pr=new Set,am={ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",ArrowUp:"g",KeyW:"g",ArrowDown:"b",KeyS:"b",Space:"b",ShiftLeft:"x",ShiftRight:"x"};addEventListener("keydown",n=>{n.target.matches?.("input")||(am[n.code]&&(dr.add(am[n.code]),document.body.dataset.screen==="race"&&n.preventDefault()),n.repeat||pr.add(n.code))});addEventListener("keyup",n=>dr.delete(am[n.code]));addEventListener("blur",()=>{dr.clear(),om=lm=cm=!1,nc=0});function g1(n,t,e,i,s){let r=null,a=0,o=()=>Math.min(78,Math.max(48,innerWidth*.085)),l=t.parentElement,c=h=>{let d=o(),p=h-a;p>d&&(a=h-d,p=d),p<-d&&(a=h+d,p=-d);let x=p/d;nc=Math.sign(x)*Math.max(0,(Math.abs(x)-.06)/.94)**1.25,t.style.transform=`translateX(${p}px)`};n.addEventListener("pointerdown",h=>{if(r===null){r=h.pointerId;try{n.setPointerCapture(r)}catch{}a=h.clientX,l.style.left=a+"px",l.style.top=h.clientY+"px",l.classList.add("on"),c(h.clientX),h.preventDefault()}}),n.addEventListener("pointermove",h=>{h.pointerId===r&&c(h.clientX)});let u=h=>{h.pointerId===r&&(r=null,nc=0,t.style.transform="",l.classList.remove("on"))};for(let h of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(h,u);let f=(h,d)=>{let p=new Set,x=g=>{p.delete(g.pointerId),d(p.size>0),h.classList.toggle("on",p.size>0)};h.addEventListener("pointerdown",g=>{g.preventDefault(),p.add(g.pointerId);try{h.setPointerCapture(g.pointerId)}catch{}d(!0),h.classList.add("on")});for(let g of["pointerup","pointercancel","lostpointercapture"])h.addEventListener(g,x)};f(e,h=>om=h),f(i,h=>lm=h),f(s,h=>cm=h)}function x1(n){let t=(dr.has("r")?1:0)-(dr.has("l")?1:0),e=dr.has("g")?1:0,i=dr.has("b")?1:0;nc&&(t=nc),om&&(e=1),lm&&(i=1);let s=dr.has("x")||cm,r=navigator.getGamepads?.()||[];for(let a of r){if(!a?.connected)continue;let o=a.axes[0]||0;Math.abs(o)>.12&&(t=Math.sign(o)*((Math.abs(o)-.12)/.88)**1.4),e=Math.max(e,a.buttons[7]?.value||0,a.buttons[0]?.pressed?1:0),i=Math.max(i,a.buttons[6]?.value||0,a.buttons[2]?.pressed?1:0),a.buttons[5]?.pressed&&(s=!0)}return n&&!i&&(e=1),In.steer=t,In.throttle=e,In.brake=i,In.boost=s,In}var Mm={};Qm(Mm,{call:()=>kn,enable:()=>mm,expert:()=>If,hush:()=>rc,info:()=>Gw,learn:()=>vm,prime:()=>ym,setup:()=>pm,silence:()=>Pf,spoken:()=>xm});var wf={start:["{n} gets a brilliant start!"],leader:["{n} takes the lead!","And it is {n} who leads the race!"],pass:["{n} goes through!","{n}, down the inside, and makes it stick!","Brilliant move from {n}!"],dive:["{n} dives down the inside!","Late on the brakes, {n}!"],lost:["{n} loses a place."],off:["{n} goes off the line!","{n} is off the road!"],lock:["{n} locks the front wheels!"],spin:["{n} is in trouble!"],contact:["Contact! {n} is involved!"],penalty:["{n} gets a five second penalty."],limits:["{n} is on a warning for track limits."],fastest:["Fastest lap of the race, {n}!"],last:["Last lap for {n}."],win:["{n} wins the race!","{n} takes the chequered flag!"],podium:["{n} is on the podium!"],practice:["{n} is out on track."]},hm={hello:["Welcome to Chalk G P. The grid is set.","Engines are running. We are nearly ready."],go:["It's lights out, and away we go!","Go, go, go! And we are racing!"],side:["Side by side into the corner!","They are wheel to wheel!","They are nose to tail!"],wow:["What a move!","Oh, that is sensational!"],final:["This is the final lap!","One lap to go!"],flag:["And there is the chequered flag!"],contact:["Contact! There is contact!"],green:[null]},Ef={start:["Watch the run down to turn one. Everybody wants the same piece of road.","Cold tyres here. Be careful with that first corner."],pass:["Braked later, hit the apex, job done. Textbook.","That was set up two corners ago. Lovely to watch.","You leave the door open, somebody walks through it."],dive:["That was late. Very late. But it is a move.","That came from a long way back. Brave."],off:["Too much speed on the way in. Simply ran out of road.","Once you are on the dirt, there is no grip at all."],lock:["Lock the fronts and you go straight on. You have to come off the brake."],contact:["The stewards will want to look at that.","Not enough room for two cars there."],penalty:["Five seconds. That could cost two or three places.","I think that is fair. The other car had nowhere to go."],limits:["The white line is the white line. Everyone gets the same rule."],close:["The gap is under a second. That is striking distance.","In the tow now. This is the moment."],final:["Everything you have left, you use it now."],win:["Controlled from start to finish. Well driven.","That is how you win a race. No mistakes when it mattered."],quiet:[null,"It is all about the exits here. Get on the power early.","Smooth hands, clean lines. That is where the lap time is.","Look how much downforce these cars have in the fast corners.","Save the battery for the straight. That is where you want it."],practice:["No pressure here. Find your braking points, then build up."]};var v1=1.05;var Hw=24e3,mo=new Map,Tf={},Rf=null,_1=null,um=null,mr=null,ic=new Set,sc=!0,Cf=()=>{},na=()=>{},Wi=null,po=null,dm=0,ia="off",pm=n=>{Cf=n.caption,na=n.status},mm=n=>{sc=n,n||rc()},Gw=()=>({state:ia,live:mo.size,stock:!!Rf,asked:ic.size});async function gm(){return um||(um=(async()=>{try{let[n,t]=await Promise.all([fetch("voice.json"),fetch("voice.bin")]);_1=await t.arrayBuffer(),Rf=await n.json()}catch{um=null}})())}var y1=()=>new Promise((n,t)=>{try{let e=indexedDB.open("chalk-voice",1);e.onupgradeneeded=()=>e.result.createObjectStore("c"),e.onsuccess=()=>n(e.result),e.onerror=t}catch(e){t(e)}}),Vw=async(n,t)=>{try{(await y1()).transaction("c","readwrite").objectStore("c").put(t,n)}catch{}},Ww=async n=>{try{let t=(await y1()).transaction("c").objectStore("c");return Promise.all(n.map(e=>new Promise(i=>{let s=t.get(e);s.onsuccess=()=>i(s.result),s.onerror=()=>i()})))}catch{return[]}},Xw=["pass","leader","win","off","start","lost","penalty","last","fastest","lock","contact","podium","dive","limits","practice","spin"],xm=n=>String(n||"").replace(/[^\p{L}\p{N} '.-]/gu," ").replace(/\s+/g," ").trim();async function vm(n){if(!sc)return;gm();let t=[];for(let e of n.map(xm).filter(Boolean)){if(ic.has(e))continue;ic.add(e);let i=[];for(let r=0;r<3;r++)for(let a of Xw)wf[a][r]&&i.push({id:`N.${a}.${r}.${e}`,text:wf[a][r].replaceAll("{n}",e)});let s=await Ww(i.map(r=>r.id));i.forEach((r,a)=>s[a]?mo.set(r.id,s[a]):t.push(r))}if(!t.length){ic.size&&na(ia="ready");return}if(!mr){try{mr=new Worker("tts.js",{type:"module"})}catch{return na(ia="fail")}mr.onmessage=e=>{let i=e.data;i.t==="clip"?(mo.set(i.id,i.x),Vw(i.id,i.x)):i.t==="load"?i.label==="model"&&na(ia="load",i.p):i.t==="ready"?na(ia="ready"):(na(ia="fail"),mr.terminate(),mr=null,ic.clear())},mr.onerror=()=>{na(ia="fail"),mr=null}}mr.postMessage({jobs:t})}var _m=(n,t)=>{let e=(n[t]||[]).map((r,a)=>r?a:-1).filter(r=>r>=0);if(!e.length)return-1;let i=e.filter(r=>r!==Tf[t]),s=(i.length?i:e)[Math.random()*(i.length||e.length)|0];return Tf[t]=s};async function qw(n){if(mo.has(n))return Gp(mo.get(n),Hw);await gm();let t=Rf?.[n];return t?hf(_1.slice(t[0],t[0]+t[1])):null}function Yw(n,t){if(t){let i=xm(t),s=(wf[n]||[]).map((r,a)=>[`N.${n}.${a}.${i}`,r.replaceAll("{n}",i)]).filter(([r])=>mo.has(r)||Rf?.[r]);if(s.length){let r=Math.random()*s.length|0;return s.length>1&&s[r][0]===Tf.n&&(r=(r+1)%s.length),Tf.n=s[r][0],s[r]}if(n={pass:"wow",leader:"wow",win:"flag",last:"final",contact:"contact"}[n],!n)return null}let e=_m(hm,n);return e<0?null:[`L.${n}.${e}`,hm[n][e]]}function kn(n,{name:t="",level:e=2,then:i="",chance:s=.5}={}){if(!sc||!cf())return;let r={what:n,name:t,level:e,then:i&&Math.random()<s?i:"",at:performance.now()};if(Wi)if(e>Wi.level+1)rc();else{(!po||e>=po.level)&&(po=r);return}Af(r)}async function Af(n){Wi=n;let t=n.pundit?[`P.${n.pundit}`,Ef[n.pundit.split(".")[0]][+n.pundit.split(".")[1]]]:Yw(n.what,n.name),e=t&&await qw(t[0]).catch(()=>null);if(Wi===n){if(!e)return fm(n);Cf(t[1],!!n.pundit),n.stop=Vp(e,v1*(n.pundit?.98:1),()=>fm(n)),n.end=setTimeout(()=>fm(n),e.duration*1e3+1500)}}function fm(n){if(Wi!==n)return;clearTimeout(n.end),Wi=null,dm=performance.now(),Cf("");let t=po;if(po=null,t&&performance.now()-t.at<2600)return void Af(t);if(n.then){let e=_m(Ef,n.then);e>=0&&setTimeout(()=>{Wi||Af({pundit:`${n.then}.${e}`,level:1})},220)}}function If(n){if(sc&&cf()&&!Wi){let t=_m(Ef,n);t>=0&&Af({pundit:`${n}.${t}`,level:1})}}var Pf=()=>Wi?0:performance.now()-dm;function rc(){let n=Wi;Wi=po=null,n&&(clearTimeout(n.end),n.stop?.(),Cf(""))}var ym=()=>{dm=performance.now(),sc&&gm()};var $w="http://www.w3.org/2000/svg",gi=(n,t,e,i)=>{let s=document.createElementNS($w,n);for(let r in t)s.setAttribute(r,t[r]);return i!==void 0&&(s.textContent=i),e?.append(s),s};var ac=(n,t)=>[130+n*Math.cos(t*Math.PI/180),130+n*Math.sin(t*Math.PI/180)],bm=(n,t,e)=>{let[i,s]=ac(n,t),[r,a]=ac(n,e);return`M${i.toFixed(2)} ${s.toFixed(2)}A${n} ${n} 0 ${Math.abs(e-t)>180?1:0} ${e>t?1:0} ${r.toFixed(2)} ${a.toFixed(2)}`},Lf=class{constructor(t){let e=this.v=gi("svg",{viewBox:"0 0 260 226","aria-hidden":"true"});t.append(e),this.m={};let i=(s,r,a,o,l)=>(gi("path",{d:bm(s,r,a),class:"trk","stroke-width":o},e),gi("path",{d:bm(s,r,a),class:l,"stroke-width":o,pathLength:100,"stroke-dasharray":"0 200"},e));gi("circle",{cx:130,cy:130,r:126,class:"face"},e),this.speed=i(103,144,396,9,"spd");for(let s=0;s<=340;s+=20){let r=144+s/340*252,a=s%100===0,[o,l]=ac(97,r),[c,u]=ac(a?88:93,r);if(gi("line",{x1:o,y1:l,x2:c,y2:u,class:a?"tk b":"tk"},e),a){let[f,h]=ac(77,r);gi("text",{x:f,y:h+5,class:"num"},e,s)}}this.leds=Array.from({length:15},(s,r)=>gi("path",{d:bm(119,198+r*9.7,198+r*9.7+7.4),class:"led "+(r<5?"g":r<10?"r":"b"),"stroke-width":8},e)),this.gas=i(64,158,262,7,"gas"),this.brk=i(64,382,278,7,"brk"),this.gear=gi("text",{x:130,y:128,class:"gear"},e,"N"),this.kmh=gi("text",{x:130,y:171,class:"kmh"},e,"0"),gi("text",{x:130,y:187,class:"unit"},e,"km/h"),gi("rect",{x:82,y:203,width:96,height:11,rx:2,class:"cell"},e),this.ers=gi("rect",{x:84,y:205,width:92,height:7,class:"ers"},e),this.et=gi("text",{x:130,y:224,class:"unit"},e,"")}set(t,e,i){this.m[t]!==e&&(this.m[t]=e,i(e))}draw({u:t,rpm:e,gear:i,gas:s,brk:r,ers:a,boost:o,flash:l}){let c=(f,h,d)=>this.set(h,Math.round(Math.max(0,Math.min(1,d))*250),p=>f.setAttribute("stroke-dasharray",`${p/2.5} 200`)),u=Math.abs(t)*3.6;c(this.speed,"s",u/340),c(this.gas,"g",s),c(this.brk,"b",r),this.set("n",Math.round(e*15),f=>this.leds.forEach((h,d)=>h.classList.toggle("on",d<f))),this.set("fl",l,f=>this.v.classList.toggle("shift",f)),this.set("k",Math.round(u),f=>this.kmh.textContent=f),this.set("ge",i,f=>this.gear.textContent=f),this.set("e",Math.round(a*92),f=>this.ers.setAttribute("width",f)),this.set("bo",!!o,f=>this.v.classList.toggle("boost",f))}};var Zw="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",oc=(n,t,e=!1)=>new An({vertexShader:Zw,fragmentShader:n,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:e}),Df=class{constructor(t,e){this.R=t,this.blur=e;let i=Kn;this.rt=new En(4,4,{type:i,samples:4,depthTexture:new Bi(4,4,di)}),this.lv=[0,1,2,3,4].map(()=>new En(4,4,{type:i,depthBuffer:!1})),this.up=[0,1,2,3].map(()=>new En(4,4,{type:i,depthBuffer:!1})),this.cam=new Br(-1,1,1,-1,0,1),this.q=new ke(new Ln(2,2)),this.q.frustumCulled=!1,this.s=new Rs,this.s.add(this.q);let s=r=>({value:r});this.mDown=oc("uniform sampler2D t;uniform vec2 p;uniform float k;varying vec2 v;void main(){vec3 c=texture2D(t,v).rgb*4.;c+=texture2D(t,v+p).rgb+texture2D(t,v-p).rgb+texture2D(t,v+vec2(p.x,-p.y)).rgb+texture2D(t,v+vec2(-p.x,p.y)).rgb;c/=8.;if(k>0.){float l=max(c.r,max(c.g,c.b));c*=clamp((l-k)/max(l,.001),0.,1.);c=min(c,vec3(14.));}gl_FragColor=vec4(c,1.);}",{t:s(null),p:s(new vt),k:s(0)}),this.mUp=oc("uniform sampler2D t,o;uniform vec2 p;varying vec2 v;void main(){vec3 c=texture2D(t,v+vec2(p.x*2.,0.)).rgb+texture2D(t,v-vec2(p.x*2.,0.)).rgb+texture2D(t,v+vec2(0.,p.y*2.)).rgb+texture2D(t,v-vec2(0.,p.y*2.)).rgb+2.*(texture2D(t,v+p).rgb+texture2D(t,v-p).rgb+texture2D(t,v+vec2(p.x,-p.y)).rgb+texture2D(t,v+vec2(-p.x,p.y)).rgb);gl_FragColor=vec4(c/12.*.85+texture2D(o,v).rgb,1.);}",{t:s(null),o:s(null),p:s(new vt)}),this.ao=[0,1].map(()=>new En(4,4,{depthBuffer:!1})),this.mAO=oc(`uniform sampler2D d;uniform mat4 ip;uniform vec2 px;uniform vec3 pr;varying vec2 v;
      vec3 at(vec2 u){vec4 p=ip*vec4(vec3(u,texture2D(d,u).r)*2.-1.,1.);return p.xyz/p.w;}
      void main(){vec3 p=at(v);if(-p.z>90.){gl_FragColor=vec4(1.);return;}vec3 r=at(v+vec2(px.x,0.))-p,l=p-at(v-vec2(px.x,0.)),t=at(v+vec2(0.,px.y))-p,b=p-at(v-vec2(0.,px.y));vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(t.z)<abs(b.z)?t:b));
        float R=.75,a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,o=0.;vec2 k=vec2(pr.x,pr.y)*R/max(-p.z,.6)*.5;k=min(k,vec2(.16));
        for(int i=0;i<12;i++){float f=(float(i)+.5)/12.;vec2 u=v+vec2(cos(a),sin(a))*k*f;a+=2.39996;vec3 q=at(u)-p;float m=length(q);o+=max(0.,dot(q,n)/max(m,1e-3)-.12)*(1.-smoothstep(R*.4,R*1.6,m));}
        gl_FragColor=vec4(vec3(pow(clamp(1.-o/12.*2.3,0.,1.),1.35)),1.);}`,{d:s(null),ip:s(new fe),px:s(new vt),pr:s(new O)}),this.mSoft=oc("uniform sampler2D t,d;uniform vec2 px;uniform vec2 nf;varying vec2 v;float z(vec2 u){float q=texture2D(d,u).r;return nf.x*nf.y/(nf.y-q*(nf.y-nf.x));}void main(){float c=z(v),s=0.,w=0.;for(int x=-2;x<2;x++)for(int y=-2;y<2;y++){vec2 u=v+(vec2(float(x),float(y))+.5)*px;float k=1./(1.+abs(z(u)-c)*9./max(1.,c*.15));s+=texture2D(t,u).r*k;w+=k;}gl_FragColor=vec4(vec3(s/w),1.);}",{t:s(null),d:s(null),px:s(new vt),nf:s(new vt)}),this.mOut=oc(`uniform sampler2D t,b,d;uniform mat4 inv,prev;uniform vec4 cars[6];uniform vec3 mv[6];uniform float amt,glow,seed,vig,grain,shade,sat;uniform sampler2D ao;varying vec2 v;
      float h(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233))+seed)*43758.5453);}
      void main(){vec3 c=texture2D(t,v).rgb;
        if(amt>0.){float z=texture2D(d,v).r;vec4 w=inv*vec4(vec3(v,z)*2.-1.,1.);w/=w.w;vec3 o=w.xyz;for(int i=0;i<6;i++){vec3 q=w.xyz-cars[i].xyz;if(dot(q.xz,q.xz)<cars[i].w&&q.y>.04&&q.y<1.6){o-=mv[i];break;}}
          vec4 p=prev*vec4(o,1.);vec2 m=(v-(p.xy/p.w*.5+.5))*amt;if(p.w<=0.)m=vec2(0.);float l=length(m);m*=min(1.,.045/max(l,1e-5));if(l>.0012){float j=h(v)-.5;for(int i=1;i<9;i++)c+=texture2D(t,v+m*((float(i)+j)/8.-.5)).rgb;c/=9.;}}
        if(shade>0.)c*=mix(1.,texture2D(ao,v).r,shade);c+=texture2D(b,v).rgb*glow;vec2 e=v-.5;c*=1.-vig*dot(e,e);c*=1.+(h(v+.37)-.5)*grain;gl_FragColor=vec4(max(c,0.),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        vec3 g=gl_FragColor.rgb;float y=dot(g,vec3(.299,.587,.114));g=mix(vec3(y),g,sat);g=mix(g,g*g*(3.-2.*g),.26);g+=mix(vec3(-.006,.002,.014),vec3(.022,.008,-.02),smoothstep(.12,.75,y));gl_FragColor.rgb=g;
      }`,{ao:s(null),shade:s(0),sat:s(1.08),t:s(null),b:s(null),d:s(null),inv:s(new fe),prev:s(new fe),cars:s([0,1,2,3,4,5].map(()=>new Ye(0,-999,0,0))),mv:s([0,1,2,3,4,5].map(()=>new O)),amt:s(0),glow:s(.3),seed:s(0),vig:s(.5),grain:s(.05)},!0),this.vp=new fe,this.sz=new vt,this.last=new O(1e9,0,0)}size(){this.R.getDrawingBufferSize(this.sz);let{x:t,y:e}=this.sz;if(!(t===this.w&&e===this.h)){this.w=t,this.h=e,this.rt.setSize(t,e),this.lv.forEach((i,s)=>i.setSize(Math.max(2,t>>s+1),Math.max(2,e>>s+1)));for(let i of this.ao)i.setSize(Math.max(2,t>>1),Math.max(2,e>>1));this.up.forEach((i,s)=>i.setSize(Math.max(2,t>>s+1),Math.max(2,e>>s+1)))}}pass(t,e){this.q.material=t,this.R.setRenderTarget(e),this.R.render(this.s,this.cam)}render(t,e,i,s,r){this.size();let a=this.R;a.setRenderTarget(this.rt),a.render(t,e);let o=this.rt.texture,l=this.w,c=this.h,u=this.mDown.uniforms,f=this.mUp.uniforms,h=this.mOut.uniforms,d=a.shadowMap.autoUpdate;a.shadowMap.autoUpdate=!1,this.lv.forEach((m,v)=>{u.t.value=o,u.p.value.set(1/l,1/c),u.k.value=v?0:s.over,this.pass(this.mDown,m),o=m.texture,l=m.width,c=m.height});for(let m=3;m>=0;m--){f.t.value=o,f.o.value=this.lv[m].texture;let v=m===3?this.lv[4]:this.up[m+1];f.p.value.set(.5/v.width,.5/v.height),this.pass(this.mUp,this.up[m]),o=this.up[m].texture}if(h.shade.value=0,this.blur){let m=this.mAO.uniforms,v=this.mSoft.uniforms,y=e.projectionMatrix.elements;m.d.value=v.d.value=this.rt.depthTexture,m.ip.value.copy(e.projectionMatrixInverse),m.px.value.set(1/this.w,1/this.h),m.pr.value.set(y[0],y[5],0),this.pass(this.mAO,this.ao[0]),v.t.value=this.ao[0].texture,v.px.value.set(2/this.w,2/this.h),v.nf.value.set(e.near,e.far),this.pass(this.mSoft,this.ao[1]),h.ao.value=this.ao[1].texture,h.shade.value=s.shade??.85}let p=this.next||(this.next=new fe);p.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);let x=this.last.distanceToSquared(e.position)>64;this.last.copy(e.position),h.t.value=this.rt.texture,h.b.value=o,h.d.value=this.rt.depthTexture,h.glow.value=s.glow,h.vig.value=s.vig,h.grain.value=s.grain,h.seed.value=performance.now()%1e3/100,h.inv.value.copy(p).invert(),h.prev.value.copy(this.vp),h.amt.value=this.blur&&!x&&i>0?Math.min(2.2,s.blur*.0167/i):0;let g=r.map(m=>[(m.x-e.position.x)**2+(m.z-e.position.z)**2,m]).sort((m,v)=>m[0]-v[0]);for(let m=0;m<6;m++){let v=g[m]?.[1];v?(h.cars.value[m].set(v.x,v.y,v.z,8.5),h.mv.value[m].set(v.vx*i,0,v.vz*i)):h.cars.value[m].set(0,-999,0,0)}this.vp.copy(p),this.pass(this.mOut,null),a.shadowMap.autoUpdate=d}dispose(){this.rt.depthTexture.dispose(),this.rt.dispose();for(let t of[...this.lv,...this.up,...this.ao])t.dispose();for(let t of[this.mDown,this.mUp,this.mOut,this.mAO,this.mSoft])t.dispose();this.q.geometry.dispose()}};var Zt=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e!==void 0&&(i.textContent=e),i},U=n=>document.getElementById(n),cn=document.body,cc=n=>new Promise(t=>setTimeout(t,n)),oe={get(n,t){try{let e=localStorage.getItem("chalk."+n);return e===null?t:JSON.parse(e)}catch{return t}},set(n,t){try{localStorage.setItem("chalk."+n,JSON.stringify(t))}catch{}},del(n){try{localStorage.removeItem("chalk."+n)}catch{}}},Nm=In.touch;cn.classList.toggle("touch",Nm);addEventListener("touchstart",()=>{cn.classList.contains("touch")||(In.touch=!0,cn.classList.add("touch"))},{once:!0,passive:!0});oe.get("v",0)<4&&(oe.set("v",4),oe.set("line",!1),oe.set("gas",!1));var De={com:oe.get("com",!0),nam:oe.get("nam",!Nm),gas:oe.get("gas",!1),snd:oe.get("snd",!0),gfx:oe.get("gfx","auto"),man:oe.get("man",!1),line:oe.get("line",!1),ghost:oe.get("ghost",!0)},uc=oe.get("token","");uc||(uc=Array.from({length:4},()=>Math.random().toString(36).slice(2,10)).join(""),oe.set("token",uc));new URLSearchParams(location.search).has("guest")&&(uc+=Math.random().toString(36).slice(2));var xs=n=>{cn.dataset.screen=n};function jn(n){return n=Math.max(0,Math.round(n)),`${Math.floor(n/6e4)}:${(n%6e4/1e3).toFixed(3).padStart(6,"0")}`}var M1,la=n=>{U("toast").textContent=n,U("toast").classList.add("on"),clearTimeout(M1),M1=setTimeout(()=>U("toast").classList.remove("on"),2600)},b1=Wx(new URLSearchParams(location.search).get("c")||"");addEventListener("click",n=>{n.target.closest?.("button")&&Yp()});document.addEventListener("gesturestart",n=>n.preventDefault());document.addEventListener("contextmenu",n=>{n.target.tagName!=="INPUT"&&n.preventDefault()});document.addEventListener("dblclick",n=>n.preventDefault());location.hostname==="127.0.0.1"&&/[?&]host/.test(location.search)&&(window.__host=new Worker("host.js"+location.search));var lc=0,He=0,ca=!1,vi="",Jw={},xi=null,qn=null,Hs=new Map,Tt=null,Mr=new ql(n=>Se===Mr&&U1(n)),Qn=new af(n=>Se===Qn&&U1(n)),Se=Mr,ti="menu",je=()=>Se===Mr,Um=()=>oe.get("name","")||"You";lf(!De.snd);oe.get("guest","")||oe.set("guest",`Player ${10+Math.random()*89|0}`);var Kw=()=>({name:oe.get("name","")||oe.get("guest","Player"),color:oe.get("color",null)});function N1(n=""){ti="friends",Mr.end(),yr(!0),Se=Qn,vi="",qn=null,xi=null,xs("hall"),U("name").value=oe.get("name","")||oe.get("guest",""),U("people2").textContent="",U("rooms").textContent="",U("roomsbox").hidden=!0,U("alone").textContent="",U("joinmsg").textContent="Connecting\u2026",U("link").textContent="",gc(),ca=!0;let t=n;Qn.connect(()=>{let e=t;return{...Kw(),token:uc,visible:oe.get("vis",!0),room:vi||e,resume:vi,race:Tt?.m.id||0}}),Gm()}function mc(){Qn.stop=!0,ca=!1;let n=Qn.ws;Qn.ws=null,clearTimeout(Qn.swapT);try{n?.close()}catch{}vi="",qn=null;for(let t of aa.values())t.remove();aa.clear()}addEventListener("pointerdown",()=>Us(),!0);addEventListener("pointerup",()=>setTimeout(Mo,1500),{once:!0});addEventListener("keydown",()=>Us(),{once:!0});function U1(n){switch(n.t){case"hi":case"resumed":lc=n.t==="resumed"?0:lc;break;case"hall":xi=n,Qw();break;case"hallway":if(n.miss&&lc++<5){Se.retry();break}lc=0,vi="",He=0,qn=null,Tt&&!Tt.show&&yr(!0),wm(),xs("hall"),U("joinmsg").textContent=n.msg||"",Gm();break;case"challenged":t2(n);break;case"unask":aa.get(n.id)?.remove(),aa.delete(n.id);break;case"welcome":lc=0,(vi!==n.room.code||je())&&(wm(),Tt&&!Tt.show&&yr(!0)),vi=n.room.code,Jw=n.room,He=n.id,Hs.clear(),je()||(xs("lobby"),U("joinmsg").textContent="");break;case"down":cn.dataset.screen==="hall"?U("joinmsg").textContent="Cannot reach the game server. Trying again. Solo modes still work.":la("Lost the host. Reconnecting\u2026");break;case"replaced":jw("You joined from another tab, so this one stopped.");break;case"toast":la(n.msg);break;case"track":{let t=Hs.get(n.id);Hs.set(n.id,n),t&&Gs.has(n.id)&&(Gs.get(n.id).remove(),Gs.delete(n.id),qn&&_o());break}case"sec":Tt&&u2(n);break;case"cut":Tt&&(gs("Track limits, lap deleted",2400,"bad"),Tt.cut=!0);break;case"pen":Tt&&i2(n);break;case"warn":if(Tt){let t=Tt.byId.get(n.id);n.id===He&&gs("Final warning: track limits",2600,"bad"),vr(n.id)&&kn("limits",{name:t?.name,level:2,then:"limits"})}break;case"hit":if(Tt){let t=Tt.byId.get(n.a),e=Tt.byId.get(n.b);t&&e&&t!==Tt.mine&&e!==Tt.mine&&Tt.f.burst((t.x+e.x)/2,t.y+.4,(t.z+e.z)/2,t.vx,t.vz,n.v,[t,e])}if(Tt&&!Tt.done){let t=vr(n.a)||vr(n.b);n.v>8&&t&&kn("contact",{name:Tt.byId.get(n.a===He||n.b!==He&&vr(n.a)?n.a:n.b)?.name,level:3,then:"contact"})}break;case"shove":if(Tt?.mine&&!Tt.auto&&!Tt.done){let t=Tt.byId.get(n.id),e=Se.now();if(!t||e-(t.metAt||-9e9)<240)break;t.metAt=e,Xr(Tt.mine,n.jx,n.jz,n.x,n.z),Pm(Tt,Math.hypot(n.jx,n.jz)*2,n.x,n.z,Tt.mine,t)}break;case"record":if(Tt){if(je()&&Tt.lastTrace?.length>60){let t=Hs.get(n.id);oe.set("rec."+n.id,{name:Um(),ms:n.ms,color:7,ghost:Tt.lastTrace})}Tt.beat=n.ms,Tt.lastTrace?.length>60&&Se.send({t:"ghost",id:n.id,ms:n.ms,d:Tt.lastTrace})}break;case"lobby":qn=n,_o();break;case"race":c2(n);break;case"go":Tt&&(Tt.goAt=n.at);break;case"snap":Tt&&Y1(n.v);break;case"control":Tt?.mine&&(Object.assign(Tt.mine,{x:n.x,z:n.z,yaw:n.yaw,vx:n.vx,vz:n.vz,i:n.i,prog:n.prog,pi:n.pi,r:0,steer:0,ers:n.ers??.5,pen:n.pen||0,gas:0,brk:0,ax:0}),Tt.auto=!1,Hi(Tt.t,Tt.mine));break;case"ord":Tt&&(Tt.ord=n.o,s2(Tt));break;case"lap":Tt&&h2(n);break;case"closing":Tt&&(Tt.closeAt=n.at);break;case"results":Tt&&Q1(n);break;case"tolobby":yr();break}}function jw(n){mc(),Sr(),la(n)}function wm(){for(let n of Gs.values())n.remove();Gs.clear(),br=""}var aa=new Map;function Qw(){U("joinmsg").textContent="",U("link").textContent=`Connected${Qn.rtt?`, ${Math.round(Qn.rtt)} ms`:""}.${Qn.slow?" This network blocks live connections, so the game is using a slower route.":""}`,(!document.querySelector("#hall .colors [aria-checked=true]")||oe.get("color",null)===null)&&gc();let n=xi.people.filter(r=>r.id!==xi.me),t=xi.people.find(r=>r.id===xi.me),e=U("people2");e.textContent="",U("near").textContent=n.filter(r=>r.room!==vi).length||"",U("alone").textContent=xi.visible?n.length?"Tap a player to challenge them.":"Nobody else is here yet. Anyone on the same Wi-Fi who opens Play friends shows up. On different networks? Host a game and give them the code.":"You are hidden, so nobody can see or challenge you. Change it in More settings.";let i=(r,a)=>{let o=Zt("li",a?"own":r.state);if(o.style.setProperty("--c",tn[r.color??7]||tn[7]),o.append(ho(),Zt("b","",r.name),Zt("em","",a?xi.visible?"You":"You, hidden":r.state==="free"?"Free to race":r.state==="room"?"In a room":"Racing now")),!a){let l=Zt("button",r.state==="free"?"go":"","Challenge");l.disabled=r.state==="racing"||!xi.visible,l.onclick=()=>{Us(),l.disabled=!0,Se.send({t:"challenge",id:r.id})},o.append(l)}e.append(o)};for(let r of n.sort((a,o)=>(a.state==="racing")-(o.state==="racing")||a.name.localeCompare(o.name)))i(r);let s=U("rooms");s.textContent="",U("roomsbox").hidden=!xi.rooms.length;for(let r of xi.rooms){let a=Zt("li"),o=Zt("button","",r.full?"Full":r.phase==="lobby"?"Join":"Watch");o.disabled=r.full,o.onclick=()=>{Us(),Se.send({t:"enter",code:r.code})},a.append(Zt("span","",r.name),Zt("em","",`${r.n} of ${10}${r.phase==="lobby"?"":", racing"}${r.near?", nearby":""}`),o),s.append(a)}}function t2(n){aa.get(n.id)?.remove();let t=Zt("div","ask"),e=Zt("button","go","Race"),i=Zt("button","","Not now");t.style.setProperty("--c",tn[n.color??7]||tn[7]),t.append(Zt("b","",`${n.name} challenges you`)),n.room&&t.append(Zt("small","",n.room));let s=a=>{Us(),Se.send({t:"answer",id:n.id,yes:a}),t.remove(),aa.delete(n.id)};e.onclick=()=>s(!0),i.onclick=()=>s(!1);let r=Zt("div","acts");r.append(e,i),t.append(r),U("asks").append(t),aa.set(n.id,t),Fs(660,.15,.2,"triangle"),setTimeout(()=>Fs(880,.2,.2,"triangle"),140),$1(12)}U("openroom").onclick=()=>{Us(),Se.send({t:"open"})};U("tohall").onclick=()=>Se.send({t:"exit"});U("hallback").onclick=()=>{mc(),Sr()};U("name").onchange=()=>{let n=U("name").value.trim();n&&(oe.set("name",n),U("name0").value=n,Mo(),ca&&Qn.send({t:"me",name:n}))};U("codeform").onsubmit=n=>{n.preventDefault();let t=U("code").value.trim();t.length===4&&Se.send({t:"enter",code:t}),U("code").blur()};U("o-vis").checked=oe.get("vis",!0);U("o-vis").onchange=n=>{oe.set("vis",n.target.checked),Se.send({t:"visible",on:n.target.checked})};var sa=()=>qn?.leader===He,Fm=()=>qn?.players.find(n=>n.id===He),Em={day:"Noon",sunset:"Golden hour",overcast:"Overcast",dusk:"Dusk",rain:"Night rain"},Tm={easy:"Easy",quick:"Normal",fierce:"Hard"},Am={laps:["Laps",Hu,n=>n],grid:["Cars",Gu,n=>n||"No bots"],pace:["Difficulty",Object.keys(Tm),n=>Tm[n]],time:["Time of day",Object.keys(Em),n=>Em[n]],pens:["Penalties",[!0,!1],n=>n?"On":"Off"],kind:["Session",["race","practice"],n=>n==="race"?"Race":"Practice"]};for(let n in Am){let[t,e,i]=Am[n],s=Zt("div","seg");s.setAttribute("role","radiogroup"),s.setAttribute("aria-label",t),s.id="r-"+n;for(let r of e){let a=Zt("button","",i(r));a.dataset.v=r,a.onclick=()=>Se.send({t:"set",[n]:r}),s.append(a)}{let r=Zt("p","lab",t);r.dataset.k=s.dataset.k=n,U("rules").append(r,s)}}var F1=()=>{U("setup").insertBefore(U("rules"),U("setup").querySelector(".acts")),U("setup").showModal()};U("setupbtn").onclick=F1;U("setupclose").onclick=()=>U("setup").close();var Gs=new Map,S1="",br="",Ff=()=>oe.get("mine",[]),e2=()=>{let n=new Map;for(let e of qn.players)e.vote&&n.set(e.vote,(n.get(e.vote)||0)+1);let t=null;for(let[e,i]of n)(!t||i>n.get(t))&&(t=e);return t};function _o(){je()?(U("setup").open||U("solobox").append(U("rules")),cn.dataset.mode=ti,oe.set("level",qn.set.pace)):cn.dataset.mode="friends";let n=qn,t=U("players"),e=Math.max(0,n.set.grid-n.players.length);t.textContent="";for(let h=0;h<10;h++){let d=n.players[h],p=!d&&h<n.players.length+e,x=Zt("li",d?d.on?"":"off":p?"bot":"empty");if(x.append(Zt("i","n",h+1)),t.append(x),!d){p&&x.append(ho(),Zt("b","","Bot"));continue}if(x.style.setProperty("--c",tn[d.color]),x.append(ho(),Zt("b","",d.name),Zt("em","",d.on?[d.id===He&&"you",d.id===n.leader&&"leader",d.wins&&`${d.wins} win${d.wins>1?"s":""}`].filter(Boolean).join(", "):"away")),sa()&&d.id!==He&&n.phase==="lobby"){let g=Zt("button","x","\xD7");g.setAttribute("aria-label",`Remove ${d.name}`),g.onclick=()=>Se.send({t:"kick",id:d.id}),x.append(g)}}let i=/^(localhost|127\.|\[)/.test(location.hostname),s=i&&n.urls[0]?n.urls[0]:location.origin+(location.pathname==="/"?"":location.pathname),r=`${s}${s.endsWith("/")?"":"/"}?r=${vi}`;if(Rm=s,U("url").textContent=s.replace(/^https?:\/\//,"")+`  code ${vi}`,S1!==r){S1=r;let h=(0,D1.default)(0,"L");h.addData(r),h.make();let d=h.getModuleCount(),p=U("qr");p.width=p.height=d+4;let x=p.getContext("2d");x.fillStyle="#fff",x.fillRect(0,0,d+4,d+4),x.fillStyle="#071a45";for(let g=0;g<d;g++)for(let m=0;m<d;m++)h.isDark(g,m)&&x.fillRect(m+2,g+2,1,1)}let a=n.urls.filter(h=>h!==s);U("others").hidden=!a.length,U("alts").textContent=a.map(h=>h.replace("http://","")).join("   ");let o=U("wall"),l=e2(),c=Fm()?.vote,u=Hs.get(c||l||n.wall[0]);for(let[h,d]of Gs)n.wall.includes(h)||(d.remove(),Gs.delete(h));if(n.wall.forEach((h,d)=>{let p=Hs.get(h);if(!p)return;let x=Gs.get(h);if(!x){x=Zt("li");let g=Zt("button"),m=Zt("canvas"),v=Zt("div","votes");g.append(m,Zt("b","",p.name),Zt("small","",p.desc||(p.by?`Drawn by ${p.by}`:"")),v),g.onclick=()=>Se.send({t:"vote",id:h}),x.append(g),x.b=g,x.v=v,Gs.set(h,x);let y=mf(p);y&&uo(m,y,{size:[280,168],full:!1,color:p.by?tn[p.color]:"#ffffff"})}o.children[d]!==x&&o.insertBefore(x,o.children[d]||null),x.v.textContent="";for(let g of n.players)if(g.vote===h){let m=ho();m.style.setProperty("--c",tn[g.color]),x.v.append(m)}x.b.setAttribute("aria-pressed",c===h)}),u){let h=mf(u),d=u.id+innerWidth+innerHeight;U("fname").textContent=u.name,U("fdesc").textContent=u.desc||[u.by&&`Drawn by ${u.by}`,Vu[u.env].toLowerCase()].filter(Boolean).join(", "),h&&br!==d&&cn.dataset.screen==="lobby"&&(br=d,requestAnimationFrame(()=>uo(U("fplan"),h))),O1(U("fstats"),h,u.rec)}for(let h in Am)for(let d of U("r-"+h).children)d.setAttribute("aria-checked",String(n.set[h])===d.dataset.v),d.disabled=!sa();if(U("summary").textContent=`${n.set.kind==="practice"?"Practice":`${n.set.laps} lap${n.set.laps>1?"s":""}`}, ${n.set.grid?`${Math.max(n.set.grid,n.players.length)} cars, ${Tm[n.set.pace].toLowerCase()} bots`:"no bots"}, ${Em[n.set.time].toLowerCase()}`,cn.classList.toggle("solo",je()),U("forget").hidden=!(je()&&u&&String(u.id).startsWith("m")),U("start").textContent=n.set.kind==="practice"?"Go out on track":je()?"Race":"Start race",je()){let h={...n.set};delete h.kind,oe.set(ti==="time"?"rulesT":ti==="prac"?"rulesP":"rules",h)}let f=n.players.find(h=>h.id===n.leader);U("start").hidden=!sa(),U("waiting").hidden=sa(),U("waiting").textContent=n.phase==="lobby"?`Waiting for ${f?.name||"the leader"} to start`:"A race is on",U("rematch").hidden=U("tolobby").hidden=!sa(),sv(),U("rwait").textContent=sa()?"":`${f?.name||"The leader"} picks what happens next.`,gc()}var Rm=location.origin;function O1(n,t,e){if(n.textContent="",!t)return;let i=(s,r)=>{let a=Zt("div");a.append(Zt("dt","",s),Zt("dd","",r)),n.append(a)};i("Length",`${(t.len/1e3).toFixed(3)} km`),i("Corners",t.corners),i("Longest straight",`${t.straight} m`),t.bridges&&i("Bridges",t.bridges),e!==void 0&&i("Lap record",e?`${jn(e.ms)} ${e.name}`:"Not set")}addEventListener("resize",()=>{br="",qn&&cn.dataset.screen==="lobby"&&_o()});U("start").onclick=()=>{Us(),Se.send({t:"start"})};U("rematch").onclick=()=>Se.send({t:"start",again:!0});U("tolobby").onclick=()=>{je()&&ti==="draw"&&(ti="quick"),Se.send({t:"lobby"})};U("helpbtn").onclick=()=>U("help").showModal();U("helpclose").onclick=()=>U("help").close();var w1=["Mango","Monsoon","Copper","Lantern","Harbour","Quarry","Saffron","Willow","Falcon","Marble"],E1=["Ring","Mile","Park","Bend","Circuit","Heights","Loop","Cross"],Om="country",Bm=!1;for(let n of kl){let t=Zt("button","",Vu[n]);t.type="button",t.dataset.v=n,t.onclick=()=>{Om=n,B1()},U("envs").append(t)}var B1=()=>{for(let n of U("envs").children)n.setAttribute("aria-checked",n.dataset.v===Om)};B1();var pn=new pf(U("sheet"),n=>{cn.classList.toggle("live",n.live);let t=n.res?.ok;if(U("tools").hidden=!t,U("close").hidden=!n.open,U("coach").hidden=n.live||!!n.raw.length||!!n.pts,U("note").textContent=n.note,U("note").classList.toggle("bad",!!n.res&&!t),U("undo").disabled=!n.past.length,U("clear").disabled=!n.raw.length&&!n.pts,t)O1(U("stats"),n.res.track),oe.set("drawing",{pts:n.pts,flip:n.flip,start:n.start}),(!U("tname").value||!Bm&&!n.live&&!n.flip&&!n.start)&&(U("tname").value=`${w1[Math.random()*w1.length|0]} ${E1[Math.random()*E1.length|0]}`);else{U("stats").textContent="";let e=n.info;if(e&&n.raw.length>5&&!n.pts)for(let[i,s]of[["Length",`${(e.length/1e3).toFixed(2)} km`],["Corners",e.corners.length],["Longest straight",`${Math.round(e.straight/10)*10} m`]]){let r=Zt("div");r.append(Zt("dt","",i),Zt("dd","",String(s))),U("stats").append(r)}}U("tname").hidden=!t});pn.room=()=>{let n=U("sheet").getBoundingClientRect().top,t=e=>U(e).getBoundingClientRect();return[(U("note").textContent?t("note"):t("tname")).bottom-n,t("pin").top-n]};U("tname").oninput=()=>Bm=!0;var k1=()=>{xs("draw"),U("drawgo").textContent=je()?"Race this circuit":"Add this circuit",U("drawset").hidden=!je(),pn.past=[],pn.blank(),pn.size(),Bm=!1,U("tname").value="",U("last").hidden=!oe.get("drawing",null),pn.tell()};U("drawbtn").onclick=k1;U("drawset").onclick=()=>F1();U("drawback").onclick=()=>{if(ti==="draw")return Sr();xs("lobby"),br="",_o()};U("undo").onclick=()=>pn.undo();U("clear").onclick=()=>pn.clear();U("last").onclick=()=>{let n=oe.get("drawing",null);n&&(pn.save(),pn.load(n))};U("close").onclick=()=>{pn.save(),pn.finish(!0)};U("flip").onclick=()=>{pn.save(),pn.flip=!pn.flip,pn.start=-pn.start,pn.check()};addEventListener("keydown",n=>{cn.dataset.screen==="draw"&&(n.ctrlKey||n.metaKey)&&n.key==="z"&&(n.preventDefault(),pn.undo())});U("pin").onsubmit=n=>{if(n.preventDefault(),!pn.res?.ok)return;U("tname").blur();let t={name:U("tname").value.trim()||"My circuit",env:Om,pts:pn.pts,flip:pn.flip,start:pn.start};if(je())return nv(t);Se.send({t:"draw",...t}),xs("lobby"),br="",U("strip").scrollLeft=0};function gc(){let n=new Set(je()?[]:qn?.players.map(e=>e.color)),t=Fm()?.color??oe.get("color",null)??xi?.people.find(e=>e.id===xi.me)?.color??0;for(let e of document.querySelectorAll(".colors"))e.textContent="",tn.forEach((i,s)=>{let r=Zt("button");r.type="button",r.style.setProperty("--c",i),r.setAttribute("role","radio"),r.setAttribute("aria-label",xx[s]),r.setAttribute("aria-checked",s===t),r.disabled=n.has(s)&&s!==t||!!Tt&&!Tt.show,r.onclick=()=>{oe.set("color",s),Se.send({t:"me",color:s}),gc()},e.append(r)})}var xc=()=>{for(let n of["com","nam","gas","snd","gfx","man","line","ghost"])oe.set(n,De[n]);cn.classList.toggle("autogas",De.gas),lf(!De.snd),mm(De.com),Tt?.w&&!Tt.show&&(Tt.w.aid.visible=De.line),Hm()};U("o-com").checked=De.com;U("o-nam").checked=De.nam;U("o-gas").checked=De.gas;U("o-snd").checked=De.snd;U("o-gfx").value=De.gfx;U("o-man").checked=De.man;U("o-line").checked=De.line;U("o-ghost").checked=De.ghost;xc();for(let[n,t]of[["o-com","com"],["o-nam","nam"],["o-gas","gas"],["o-snd","snd"],["o-man","man"],["o-line","line"],["o-ghost","ghost"]])U(n).onchange=e=>{De[t]=e.target.checked,xc(),(t==="com"||t==="nam")&&Mo()};U("o-gfx").onchange=n=>{De.gfx=n.target.value,xc(),Tt&&la("Graphics change from the next race.")};var zf=()=>{gc(),U("leaveroom").hidden=je()||!vi,U("perf").textContent=Tt?`${Math.round(pe.fps)} fps, ${Math.round(Se.rtt)} ms to the host`:"",U("opts").open||U("opts").showModal()},km=()=>{let n=Tt;if(!n?.ready||n.show||!U("results").hidden)return zf();if(U("pause").open)return U("pause").close();je()&&(vn.pause(),oo(),lo(!0)),U("ptitle").textContent=je()?"Paused":"Menu",U("pnote").textContent=`Yellow is the line you drove.${je()?"":" The race keeps going while this is open."}`,U("restart").hidden=!je(),U("endrace").hidden=je()||!sa(),U("leaveroom2").textContent=je()?"Quit":"Leave game";let t=n.ord.findIndex(i=>i[0]===n.watch),e=n.ord[t];U("pwhere").textContent=n.m.name+(e?`, lap ${Math.min(n.m.laps,e[1]+1)} of ${n.m.laps}, P${t+1} of ${n.cars.length}`:""),U("pause").showModal(),uo(U("pplan"),n.t,{trace:n.trace?.length>2?n.trace:null})};U("pause").addEventListener("close",()=>{U("opts").open||z1()});U("opts").addEventListener("close",()=>z1());function z1(){vn.paused&&!document.hidden&&(vn.resume(),lo(!1),oa=performance.now())}U("restart").onclick=()=>{U("pause").close(),Se.send({t:"restart"})};U("mine").onclick=zf;U("menu").onclick=km;U("resume").onclick=()=>U("pause").close();U("psettings").onclick=()=>{zf(),U("pause").close()};U("leaveroom").onclick=U("leaveroom2").onclick=()=>{U("opts").close(),U("pause").close(),je()?Sr():Se.send({t:"exit"})};U("optclose").onclick=()=>U("opts").close();U("endrace").onclick=()=>{U("pause").close(),Se.send({t:"lobby"})};{let n=document.documentElement,t=n.requestFullscreen||n.webkitRequestFullscreen;U("full").hidden=!t,U("full").onclick=()=>{document.fullscreenElement?document.exitFullscreen?.():Promise.resolve(t.call(n)).then(()=>window.screen.orientation?.lock?.("landscape").catch(()=>{})).catch(()=>{}),U("opts").close()}}var T1;pm({caption:(n,t)=>{clearTimeout(T1),n?(U("cap").textContent=n,U("cap").className="on"+(t?" second":"")):T1=setTimeout(()=>U("cap").classList.remove("on"),350)},status:(n,t)=>{U("namnote").textContent={load:`Loading the voice, ${Math.round(t*100)}%`,ready:"Ready. The voice runs on this device.",fail:"The voice could not start here. You still get the other commentary."}[n]||H1}});var H1="Downloads a 38 MB voice once. It runs on this device.";U("namnote").textContent=H1;function Mo(){if(!De.com||(ym(),!De.nam))return;let n=oe.get("name",""),t=je()?[]:(qn?.players||[]).filter(e=>e.id!==He).map(e=>e.name).slice(0,Nm?1:5);vm([n,...t].filter(Boolean))}var vr=n=>{let t=Tt;if(!t)return!1;let e=t.ord.findIndex(s=>s[0]===n),i=t.ord.findIndex(s=>s[0]===t.watch);return n===He||n===t.watch||e<3||Math.abs(e-i)<2},n2=n=>{let t=Tt;!t||t.done||(U("feed").textContent=n,U("feed").classList.add("on"),clearTimeout(t.feedT),t.feedT=setTimeout(()=>U("feed").classList.remove("on"),2600))};function i2(n){let t=Tt.byId.get(n.id);t&&(t.pen=n.pen,n.id===He?(gs(`+${n.sec} seconds: ${n.why}`,3200,"bad"),Pi("bad",.8)):n2(`${t.name} +${n.sec}s, ${n.why}`),vr(n.id)&&kn("penalty",{name:t.name,level:3,then:"penalty",chance:.6}))}function s2(n){let t=n.ord,e=performance.now();if(!n.goAt||Se.now()<n.goAt||n.m.practice||n.done)return;let i=Se.now()-n.goAt,s=t.map(l=>l[0]);if(t.forEach(l=>{let c=n.byId.get(l[0]);c&&(c.pen=c===n.mine?c.pen:l[4])}),!n.said){n.said=s;return}if(i<9e3){if(i>6500&&!n.launch){n.launch=!0;let l=s.map((f,h)=>[n.byId.get(f),n.byId.get(f).slot-h]).sort((f,h)=>h[1]-f[1])[0],c=s.indexOf(He),u=c>=0&&n.mine.slot-c>1?n.mine:l[1]>1?l[0]:null;u&&kn("start",{name:u.name,level:2,then:"start"}),n.said=s}return}if(s.join()!==n.maybe)n.maybe=s.join(),n.maybeAt=e;else if(e-n.maybeAt>700&&n.maybe!==n.said.join()){let l=n.said;n.said=s;let c=s.filter((d,p)=>{let x=n.byId.get(d);return p<l.indexOf(d)}),u=s[0]!==l[0]&&c.includes(s[0]),f=u?s[0]:c.includes(He)?He:c.find(vr),h=s.indexOf(He)>l.indexOf(He)&&He&&s.includes(He);if(f){let d=n.byId.get(f),p=d.flags&hs||n.t.brake[d.i];kn(u?"leader":p&&Math.random()<.5?"dive":"pass",{name:d.name,level:u?4:f===He?3:2,then:p?"dive":"pass",chance:.4})}else h&&kn("lost",{name:n.mine.name,level:2})}let r=s.indexOf(n.watch),a=t[r-1],o=t[r];if(a&&o&&o[1]>0){let l=(a[2]-o[2])/55;n.close=l<.9&&l>.12?(n.close||0)+1:0,n.close===24&&If("close"),l<.1&&Pf()>9e3&&kn("side",{level:1})}Pf()>21e3&&!n.closeAt&&If("quiet")}function r2(n){let t=performance.now();for(let e of n.cars){let i=e.flags,s=e.wasF||0;e.wasF=i,!(!vr(e.id)||t-(e.told||0)<9e3)&&(i&ii&&!(s&ii)&&(e.offAt=t),i&ii&&e.offAt&&t-e.offAt>450&&Math.abs(e.speed)>8?(e.offAt=0,e.told=t,kn("off",{name:e.name,level:2,then:"off",chance:.4})):i&Ds&&!(s&Ds)&&(e.told=t,kn("lock",{name:e.name,level:2,then:"lock",chance:.3})))}}var gn=null,me=new Nn(62,1,.3,3e3),pe={tier:"mid",cap:1.5,scale:1,fps:60,n:0,t:0,last:99,stuck:0,warm:0,shadows:!0,film:!0};function a2(){if(De.gfx!=="auto")return De.gfx;let n="";try{let t=gn.getContext(),e=t.getExtension("WEBGL_debug_renderer_info");n=String(t.getParameter(e?e.UNMASKED_RENDERER_WEBGL:t.RENDERER))}catch{}return/swiftshader|llvmpipe|basic render|mali-[4t]|adreno.*[ (][2-5]\d\d|powervr/i.test(n)||(navigator.deviceMemory||8)<=3?"low":In.touch||/intel|uhd|iris/i.test(n)||(navigator.hardwareConcurrency||8)<=4?"mid":"high"}function G1(){gn||(gn=new Ou({canvas:U("gl"),antialias:!0,powerPreference:"high-performance",stencil:!1}),gn.shadowMap.type=qh,gn.toneMapping=Al,gn.info.autoReset=!0,U("gl").addEventListener("webglcontextlost",t=>t.preventDefault()),U("gl").addEventListener("webglcontextrestored",()=>{Tt&&location.reload()}));let n=a2();(pe.tier!==n||!pe.set)&&(pe.scale=1,pe.shadows=pe.film=!0),pe.set=!0,pe.tier=n,pe.cap=n==="low"?1:1.5,pe.warm=0,pe.stuck=0,pe.last=99,gn.shadowMap.enabled=n==="high",zm()}function zm(){if(!gn)return;let n=innerWidth,t=innerHeight;gn.setPixelRatio(Math.min(devicePixelRatio||1,pe.cap)*pe.scale),gn.setSize(n,t,!1),me.aspect=n/t,me.updateProjectionMatrix()}addEventListener("resize",()=>{zm(),Tt&&j1()});function V1(n){let t=new Ka(gn),e=new Rs;if(n.wet)for(let[r,a,o,l,c]of[[-14,12,0,3,40],[14,12,6,3,40],[0,16,-24,26,3],[0,9,26,30,2]]){let u=new ke(new Ce(l,.4,c),new Pn({color:new Xt(5,5.6,6.4)}));u.position.set(r,a,o),e.add(u)}let i=n.scene.children.find(r=>r.renderOrder===-10);e.add(i.clone());let s=t.fromScene(e,.02,1,3e3);return t.dispose(),s}function o2(n){if(pe.t+=n,pe.n++,pe.t<1.2)return;let t=pe.t/pe.n*1e3;if(pe.fps=1e3/t,pe.t=pe.n=0,!(++pe.warm<3||document.hidden)&&t>18.6){if(pe.stuck>=2)return;pe.last-t<.8&&pe.last<90&&pe.stuck++,pe.last=t,pe.scale>.62?(pe.scale=Math.max(.6,pe.scale*.86),zm()):pe.shadows&&pe.tier==="high"?(pe.shadows=!1,Tt?.w.shadows(!1)):pe.film&&(pe.film=!1,pe.stuck=0,pe.last=99)}}var go=null,Of=matchMedia("(prefers-reduced-motion:reduce)");function W1(n,t,e,i){let s=n.w.wet,r=n.w.scene;if(s){s.tick(vn.now()/1e3,e,me);for(let o of n.cars)s.throw(o,e,me,i&&o===t);n.f.glow(n.cars),pe.film&&me.position.y<t.y+60?s.reflect(gn,me,t.y+.01):s.uH.value=9999}if(!(pe.film&&(pe.tier==="high"||pe.tier==="mid"&&!In.touch&&!!s)))return go&&(go.dispose(),go=null),gn.render(r,me);go||(go=new Df(gn,pe.tier==="high")),go.render(r,me,e,s?{glow:.3,over:.9,vig:.75,grain:.09,blur:Of.matches?0:.8}:{glow:.16,over:1.05,vig:.35,grain:.03,blur:Of.matches?0:.5},n.cars)}var gr=new O,A1=["low","low","high","side","nose","wing","halo","low"];function X1(n,t,e,i){let s=n.t,r=s.n,a=n.shot,o=a?.p&&((t.i-a.i)%r+r)%r*s.ds,l=Math.abs(t.speed);if(!a||a.car!==t.id||i-a.at>a.hold||a.p&&o>34&&o<s.len/2||l<8&&a.kind!=="low"&&a.kind!=="nose"&&i-a.at>3e3){let p;do p=A1[Math.random()*A1.length|0];while(p===a?.kind&&p!=="low");l<8&&(p=Math.random()<.5?"low":"nose");let x=Math.random()<.5?1:-1,g=Math.round((l<8?14:30+l*.75)/s.ds),m=(t.i+g)%r;if(a=n.shot={kind:p,side:x,i:m,at:i,car:t.id,hold:p==="low"||p==="high"?6500:3200+Math.random()*1600,look:null},p==="low"||p==="high"){let v=(x>0?s.lr[m]:s.ll[m])+(p==="high"?1.5:-.7),y=p==="high"?7+Math.random()*5:.5+Math.random()*.9;a.p=new O(s.x[m]-s.tz[m]*v*x,s.h[m]+y,s.z[m]+s.tx[m]*v*x)}}let c=Math.sin(t.yaw),u=Math.cos(t.yaw),f=(p,x,g)=>me.position.set(t.x+c*p+u*x,t.y+g,t.z+u*p-c*x),h=40,d=(i-a.at)/1e3;if(gr.set(t.x+c*.2,t.y+.55,t.z+u*.2),a.p){me.position.copy(a.p);let p=a.p.distanceTo(gr);h=Math.max(9,Math.min(55,620/p)),a.look=a.look?a.look.lerp(gr,1-Math.exp(-e*16)):gr.clone(),gr.copy(a.look)}else a.kind==="side"?(f(2.6-d*.7,a.side*5.2,.75),h=38):a.kind==="nose"?(f(8.5-d*.4,a.side*1.6,.55),h=34):a.kind==="wing"?(f(-4.3,a.side*.9,1.45),gr.set(t.x+c*16,t.y+.4,t.z+u*16),h=52):(f(-.62,0,1.34),gr.set(t.x+c*14,t.y+.55,t.z+u*14),h=74);Math.abs(me.fov-h)>.05&&(me.fov=a.p&&a.set?me.fov+(h-me.fov)*Math.min(1,e*6):h,me.updateProjectionMatrix()),a.set=!0,me.up.set(0,1,0),me.lookAt(gr),!a.p&&l>20&&!Of.matches&&me.rotateZ((Math.random()-.5)*.0016),me.updateMatrixWorld()}var l2=new DataView(new ArrayBuffer(31)),ks=new O,Sm=new O,Bs=new O,ra=new O,Xi=oe.get("cam",0);async function c2(n){yr(!0),xs("race"),cn.classList.remove("show"),U("opts").open&&U("opts").close(),U("loading").classList.remove("off"),U("loadname").textContent=n.name,U("loadby").textContent=`${n.practice?"Free practice":`${n.laps} lap${n.laps>1?"s":""}`}, ${n.desc||(n.by?`drawn by ${n.by}`:Vu[n.env])}`,U("loadgrid").textContent="";for(let o of n.cars){let l=Zt("li");l.style.setProperty("--c",tn[o.color]),l.append(Zt("i","n",o.slot+1),ho(),Zt("b","",o.name),Zt("span","",o.how||(o.id===He?"You":""))),U("loadgrid").append(l)}U("results").hidden=!0,U("msg").classList.remove("on"),U("lights").className="",U("pause").open&&U("pause").close(),U("setup").open&&U("setup").close(),U("sharebox").open&&U("sharebox").close(),n.showLine=De.line;let t=Tt={m:n,t:null,cars:[],byId:new Map,mine:null,auto:!1,goAt:0,acc:0,sent:0,ord:[],lapT:0,best:0,last:0,stage:-1,cam:0,wrong:0,hud:0,ready:!1,watch:0,done:0,beat:n.rec?.ms||0,trace:[],lap:[],lapAt:0,secs:[],gearN:1};try{await Promise.race([Promise.all([700,800].map(o=>document.fonts.load(`${o} 40px 'Barlow Condensed'`))),cc(1500)])}catch{}if(await cc(40),Tt!==t)return;let e=t.t=rf(n.track);if(uo(U("loadpic"),e),await cc(60),Tt!==t)return;G1();for(let o of n.cars){let l=ar(o.id);Object.assign(l,{name:o.name,color:o.color,bot:o.bot,ex:0,ez:0,eyaw:0,snap:null}),zl(e,l,o.slot),l.wet=n.time==="rain",l.speed=0,t.cars.push(l),t.byId.set(o.id,l),o.id===He&&(t.mine=l)}t.watch=t.mine?He:n.cars[n.cars.length-1].id,t.w=em(e,n,pe.tier,pe.tier==="high"||pe.tier==="mid"&&!In.touch);for(let o of t.cars)o.wet=n.time==="rain";gn.toneMappingExposure=t.w.pal.exp,t.env=pe.tier==="low"?null:V1(t.w),t.env&&pe.tier==="high"&&(t.w.scene.environment=t.env.texture),t.f=new ec(t.w.scene,n.cars,pe.tier,t.w.pal,t.env?.texture,n.time==="rain"),t.f.t=e,t.w.shadows(pe.shadows);let i=1e9,s=-1e9,r=1e9,a=-1e9;for(let o=0;o<e.n;o++)i=Math.min(i,e.x[o]),s=Math.max(s,e.x[o]),r=Math.min(r,e.z[o]),a=Math.max(a,e.z[o]);t.box={x:(i+s)/2,z:(r+a)/2,w:s-i,h:a-r},j1(),U("best").textContent=U("lastl").textContent="-:--.---",U("beatk").hidden=U("beat").hidden=!t.beat,U("beat").textContent=t.beat?`${jn(t.beat)}`:"";for(let o of U("secs").children)o.className="";U("board").textContent="";for(let o in yo)delete yo[o];t.rows=n.cars.map(()=>{let o=Zt("li"),l=Zt("b","n"),c=Zt("i"),u=Zt("span"),f=Zt("small");return o.append(l,c,u,f),U("board").append(o),{li:o,n:l,s:u,q:f,key:""}});for(let o of t.cars)t.f.pose(o.id,o,.016,me,!0);t.f.end(.016,500),Im(t,0),t.w.follow(t.cars[0],me),gn.compile(t.w.scene,me),gn.render(t.w.scene,me),await cc(30),Tt===t&&(t.ready=!0,cn.classList.toggle("practice",!!n.practice),Mo(),setTimeout(()=>Tt===t&&kn(n.practice?"practice":"hello",{name:n.practice?t.mine?.name:"",level:1,then:n.practice?"practice":""}),900),Se.send({t:"loaded"}),U("loading").classList.add("off"),oa=performance.now(),dc||(dc=!0,requestAnimationFrame(kf)))}function q1(n){if(n?.w){n.env?.dispose(),n.f.wheels.dispose(),n.f.blob.dispose();for(let t of n.f.items.values())t.tag.material.map.dispose();n.w.dispose(),gn.renderLists.dispose()}}function yr(n){let t=Tt;Tt=null,vn.paused&&vn.resume(),rc(),oo(),t?.show&&vo.end(),q1(t),cn.classList.remove("show"),U("results").hidden=!0,cn.classList.remove("intro-on"),U("pause").open&&U("pause").close(),!n&&vi&&(br="",xs("lobby"),qn&&_o())}function Cm(n,t,e,i){let s=Math.max(0,Math.min(.25,(e-t.stamp)/1e3)),r=t.r*s/2,a=Math.cos(r),o=Math.sin(r);return i.x=t.x+(t.vx*a+t.vz*o)*s,i.z=t.z+(t.vz*a-t.vx*o)*s,i.yaw=t.yaw+t.r*s,i}var _r={},Nf={},Bf=n=>Math.atan2(Math.sin(n),Math.cos(n));function Y1(n){let t=Tt;if(!t.ready)return;let e=t.show?vn.now():Se.now(),i=6;for(let s=n.getUint8(5);s--;i+=27){let r=t.byId.get(n.getUint8(i));if(!r)continue;let a=r.spare||{};if(a.stamp=n.getUint32(i+1,!0),a.x=n.getFloat32(i+5,!0),a.z=n.getFloat32(i+9,!0),a.yaw=n.getFloat32(i+13,!0),a.vx=n.getInt16(i+17,!0)/100,a.vz=n.getInt16(i+19,!0)/100,a.r=n.getInt16(i+21,!0)/3e3,a.steer=n.getInt8(i+23)/100,a.flags=n.getUint8(i+24),a.i=n.getUint16(i+25,!0),r===t.mine){let o=t.auto;if(t.auto=!!(a.flags&Xu),t.auto&&!o&&(r.ex=r.ez=r.eyaw=0,r.snap=null),!t.auto){r.spare=a;continue}}r.snap&&(Cm(r,r.snap,e,_r),Cm(r,a,e,Nf),r.ex+=_r.x-Nf.x,r.ez+=_r.z-Nf.z,r.eyaw=Bf(r.eyaw+_r.yaw-Nf.yaw),Math.hypot(r.ex,r.ez)>14&&(r.ex=r.ez=r.eyaw=0)),r.spare=r.snap,r.snap=a}}function h2(n){let t=Tt,e=t.byId.get(n.id)?.name;if(n.id===t.mine?.id){t.last=n.ms,t.lapT=n.total,t.cut=!1,fc("lastl",jn(n.ms)),U("lastl").className=n.ok?"":"bad";let i=n.ok&&(!t.best||n.ms<t.best);i&&(t.best=n.ms,fc("best",jn(n.ms))),U("best").className=n.fl?"purple":"",n.lap>=t.m.laps?(t.done=n.total,gs("Finished",4e3),qp()):(n.lap===t.m.laps-1&&!t.fin&&(t.fin=!0,kn("last",{name:e,level:4,then:"final"})),gs(n.lap===t.m.laps-1?"Last lap":n.fl&&n.lap>1?"Fastest lap":i&&n.lap>1?"Best lap":jn(n.ms),2200,n.fl&&n.lap>1?"purple":""),Fs(880,.12,.2,"triangle"))}else n.lap>=t.m.laps&&!t.first?gs(`${e} wins`,2600):n.fl&&n.lap>1&&gs(`Fastest lap ${e} ${jn(n.ms)}`,2200,"purple");n.fl&&n.lap>1&&n.lap<t.m.laps&&vr(n.id)&&kn("fastest",{name:e,level:2}),n.lap>=t.m.laps&&!t.first?kn("win",{name:e,level:5,then:"win",chance:.7}):n.lap>=t.m.laps&&n.id===t.mine?.id&&t.ord.findIndex(i=>i[0]===He)<3&&kn("podium",{name:e,level:4}),n.lap>=t.m.laps&&(t.first=!0)}function u2(n){let t=Tt;if(n.id!==t.watch)return;if(n.k===0)for(let i of U("secs").children)i.className="";let e=U("secs").children[n.k];e.className=["yellow","green","purple"][n.c],e.textContent=(n.ms/1e3).toFixed(2),clearTimeout(t.secT),n.k===2&&(t.secT=setTimeout(()=>{[...U("secs").children].forEach((i,s)=>{i.className="",i.textContent="S"+(s+1)})},4e3))}var R1;function gs(n,t,e=""){U("msg").textContent=n,U("msg").className="on "+e,clearTimeout(R1),R1=setTimeout(()=>U("msg").classList.remove("on"),t)}function Im(n,t){let e=n.box,i=Math.tan(me.fov*Math.PI/360),s=Math.max(e.h/2/i,e.w/2/i/me.aspect)*1.18+20;Bs.set(e.x,s,e.z+1),ra.set(e.x,0,e.z),t||(me.up.set(0,0,-1),me.position.copy(Bs),me.lookAt(ra),me.up.set(0,1,0)),n.w.scene.fog.near=260+(1-t)*4e3,n.w.scene.fog.far=1700+(1-t)*6e3}var C1=new wn,I1=new wn,Uf=new O;function P1(n,t,e,i){if(Xi===3){X1(n,t,e,performance.now()),n.camYaw=null;return}let s=Math.sin(t.yaw),r=Math.cos(t.yaw),a=Math.max(0,t.speed),o=Xi;if(o===2)Bs.set(t.x-s*.62,t.y+1.34,t.z-r*.62),ra.set(t.x+s*14,t.y+.55,t.z+r*14),ks.copy(Bs),Sm.copy(ra);else{let c=(o?4.35:5.35)+a*.008,u=o?1.28:1.72,f=a>8?Math.atan2(t.vx,t.vz):t.yaw,h=t.yaw+Bf(f-t.yaw)*.55,d=n.camYaw??t.yaw;d+=Bf(h-d)*(i?1:1-Math.exp(-e*8.5)),n.camYaw=d;let p=Math.sin(d),x=Math.cos(d);n.camB=i||n.camB==null?0:n.camB+((t.lonG||0)*.11-n.camB)*(1-Math.exp(-e*5));let g=c+Math.max(-.55,Math.min(.35,n.camB));Bs.set(t.x-p*g,t.y+u,t.z-x*g),n.camY=i||n.camY==null?Bs.y:n.camY+(Bs.y-n.camY)*(1-Math.exp(-e*9)),Bs.y=Math.max(n.camY,t.y+.8),ra.set(t.x+p*9,t.y+(o?.95:1.02),t.z+x*9),ks.copy(Bs),Sm.copy(ra)}let l=58+Math.min(18,a*.21);if(Math.abs(me.fov-l)>.05&&(me.fov+=(l-me.fov)*(i?1:Math.min(1,e*4)),me.updateProjectionMatrix()),n.shake=Math.max(0,(n.shake||0)-e*2.6),!Of.matches){let c=n.shake*n.shake*.32+(t.flags&ii&&a>6?.045:0)+(a>45?(a-45)*22e-5:0);ks.x+=(Math.random()-.5)*c,ks.y+=(Math.random()-.5)*c,ks.z+=(Math.random()-.5)*c}me.position.copy(ks),me.lookAt(Sm)}var oa=0,dc=!1;function kf(n){let t=Tt;if(!t||!t.ready){t?requestAnimationFrame(kf):dc=!1;return}if(requestAnimationFrame(kf),vn.paused){oa=n;return}let e=(n-oa)/1e3;if(e<=0)return;oa=n;let i=Math.min(.1,e),s=t.show?vn.now():Se.now(),r=t.t,a=t.mine,o=t.goAt&&s>=t.goAt;e<.3&&o2(e);let l=x1(De.gas),c=a&&!t.auto;pr.has("KeyC")&&J1(),pr.has("KeyR")&&Z1(),pr.has("KeyH")&&cn.classList.toggle("nohud"),pr.has("KeyE")&&(t.gearN=Math.min(8,t.gearN+1)),pr.has("KeyQ")&&(t.gearN=Math.max(1,t.gearN-1)),pr.clear();for(let v of t.cars){if(v===a&&c)continue;let y=v.snap;if(y){Cm(v,y,s,_r);let M=Math.exp(-i*8);v.ex*=M,v.ez*=M,v.eyaw*=M,v.x=_r.x+v.ex,v.z=_r.z+v.ez,v.yaw=_r.yaw+v.eyaw,v.vx=y.vx,v.vz=y.vz,v.r=y.r,v.steer=y.steer,v.flags=y.flags,v.i=y.i,v.speed=y.vx*Math.sin(v.yaw)+y.vz*Math.cos(v.yaw),Hi(r,v)}}if(t.show)return R2(t,i,s,n);if(c){if(o){t.acc=Math.min(t.acc+i,.12);let v={steer:l.steer,throttle:l.throttle,brake:l.brake,boost:l.boost};if(De.man&&!In.touch){let M=a.speed,w=(t.gearN-1)*11,b=t.gearN*11.6;t.gearN<8&&M>b?v.throttle=0:M<w*.8&&(v.throttle*=.4)}for(;t.acc>=zi;){t.acc-=zi;let M=ef(a,t.cars);t.tow=M,ju(r,a,v,zi,M),a.hit>.4&&(t.f.scrape(a,a.hx,a.hz,a.hit),t.scrape=Math.min(1,(t.scrape||0)+.3),a.hit>2.5&&Pm(t,a.hit,a.hx,a.hz,a));for(let w of t.cars)if(w!==a){let b=tf(a,w),_=s-(w.metAt||-9e9)<240,S=Qu(a,w,!0,!1,_);if(!S||_||S.v<1.2)continue;w.metAt=s,Se.send({t:"touch",id:w.id,v:b?.v||0,f:b?.f||0,along:b?.along||0,jx:S.jx,jz:S.jz,x:S.x,z:S.z}),Pm(t,S.v,S.x,S.z,a,w)}Ju(r,a)&&(t.lastTrace=t.lap,t.lap=[],t.lapAt=s,t.trace=[])}for(t.lapAt||(t.lapAt=t.goAt);t.lap.length/3*100<=s-t.lapAt&&t.lap.length<7200;)t.lap.push(Math.round(a.x*10),Math.round(a.z*10),Math.round(a.yaw*100));s-(t.trT||0)>120&&(t.trT=s,t.trace.push([a.x,a.z]),t.trace.length>1400&&t.trace.shift()),t.gas=a.gas,t.brk=a.brk,r2(t);let y=Math.sin(a.yaw)*a.cx+Math.cos(a.yaw)*a.cz<-.2;t.wrong=y||Math.abs(a.speed)<2.5&&s-t.goAt>4e3?t.wrong+i:0,U("putback").hidden=!(t.wrong>1.4&&!t.done),y&&t.wrong>.6&&s-(t.ww||0)>1500&&(t.ww=s,gs("Wrong way",1600,"bad"))}s-t.sent>1e3/zu-3&&(t.sent=s,d2(a,s-t.acc*1e3))}else t.auto&&!t.done&&o&&!document.hidden&&s-(t.askT||0)>600&&(t.askT=s,t.acc=0,Se.send({t:"back"}));let u=a&&!t.done;u&&(t.watch=a.id);let f=t.byId.get(t.watch)||t.cars[0];cn.classList.toggle("idle",!u),U("watch").hidden!==!!u&&(U("watch").hidden=!!u);let h=a?.x,d=a?.z,p=a?.yaw;c&&o&&(a.x+=a.vx*t.acc,a.z+=a.vz*t.acc,a.yaw+=a.r*t.acc);let x=t.goAt?t.goAt-s:1e9,g=1-Math.max(0,Math.min(1,(x-4300)/2900));if(cn.classList.toggle("intro-on",g<=.35),g<=0)Im(t,0),t.w.scene.fog.near=4e3,t.w.scene.fog.far=9e3;else if(g<1){me.fov=62,me.updateProjectionMatrix(),Im(t,0),Uf.copy(me.position),C1.copy(me.quaternion),t.camYaw=null,P1(t,f,i,!0),I1.copy(me.quaternion),ks.copy(me.position);let v=g*g*(3-2*g),y=v**.55;me.position.lerpVectors(Uf,ks,y),me.position.y=Uf.y+(ks.y-Uf.y)*y,me.quaternion.slerpQuaternions(C1,I1,v*v);let M=t.w.pal.fog;t.w.scene.fog.near=4e3+(M[0]-4e3)*v,t.w.scene.fog.far=9e3+(M[1]-9e3)*v}else t.w.scene.fog.near=t.w.pal.fog[0],t.w.scene.fog.far=t.w.pal.fog[1],P1(t,f,i,t.lastWatch!==t.watch),t.lastWatch=t.watch;for(let v of t.cars)t.f.pose(v.id,v,i,me,v===f||Xi===3);{let v=t.m.rec?.ghost,y=null;if(v&&De.ghost&&o&&u&&t.lapAt){let M=(s-t.lapAt)/100,w=Math.floor(M)*3,b=M%1;if(w>=0&&w+5<v.length){let _=t.gc||(t.gc=ar(0));_.x=(v[w]+(v[w+3]-v[w])*b)/10,_.z=(v[w+1]+(v[w+4]-v[w+1])*b)/10,_.yaw=v[w+2]/100+Bf((v[w+5]-v[w+2])/100)*b,Hi(r,_,!t.gi),t.gi=1,y=_}}(y||t.f.gh)&&t.f.ghost(y)}t.f.end(i,gn.domElement.height*.9),t.w.follow(f,me),t.w.time(n/1e3);let m=!t.goAt||x>4e3?0:x>0?Math.min(5,1+Math.floor((4e3-x)/800)):x>-1300?9:10;if(m!==t.stage){t.stage=m,t.w.lights(m===10?0:m);let v=U("lights");v.className=m>0&&m<10?m===9?"on g":"on":"",[...v.children].forEach((y,M)=>y.className=m<9&&M<m?"r":""),m>0&&m<6&&Pi("light",.8),m===9&&(Pi("green",.8),kn(t.m.practice?"green":"go",{level:5}))}f2(t,f,l,o,u,i),W1(t,f,i,g>.98&&Xi!==3),c&&(a.x=h,a.z=d,a.yaw=p),g2(t,f,l,o,u),n-t.hud>90&&(t.hud=n,x2(t,f,l,s,o,u))}function f2(n,t,e,i,s,r){if(!U("results").hidden)return;let a=Xi===3?n.shot?.p?"tv":n.shot?.kind==="halo"?"halo":"close":["chase","close","halo"][Xi];Wp(a);let o=me.position,l=ra.set(1,0,0).applyQuaternion(me.quaternion),c=a==="tv",u=c?0:t.vx,f=c?0:t.vz,h=n.cars.map(m=>{let v=m.x-o.x,y=m.y-o.y,M=m.z-o.z,w=Math.max(1,Math.hypot(v,y,M)),b=m===t&&!c,_=-((m.vx-u)*v+(m.vz-f)*M)/w,S=b&&s&&De.man&&!In.touch,E=!i&&m===n.mine;return{id:m.id,me:b,u:m.speed,rpm:E?.1+e.throttle*(.62+Math.random()*.03):S?Math.max(.08,Math.min(1,(t.speed-(n.gearN-1)*9)/24)):void 0,gear:S?n.gearN:void 0,gas:m===n.mine&&s?i?n.gas>.1:e.throttle>.1:i?!(m.flags&hs):!1,vol:b?.9:Math.min(1,9/(w+3))*(c?1.5:.85),pan:b?0:Math.max(-.85,Math.min(.85,(v*l.x+M*l.z)/w)),dop:b?1:Math.max(.72,Math.min(1.4,343/(343-Math.max(-90,Math.min(90,_))*.9))),dist:b?0:w}}).sort((m,v)=>v.me-m.me||v.vol-m.vol).slice(0,3);uf(h,r);let d=t.flags&ii,p=Math.abs(t.d),x=c?.4:1,g=Math.min(t.i,n.t.n-t.i)*n.t.ds;n.scrape=Math.max(0,(n.scrape||0)-r*5),ff({scrape:(n.scrape||0)*x,slide:(t.flags&(to|Ds)&&!d?1:0)*x,kerb:!d&&p>6.5-.9&&p<6.5+1?x:0,dirt:d?x:0,u:t.speed,rain:n.w.wet?1:0,spray:n.w.wet?x:0,crowd:Math.max(0,1-g/160)})}function d2(n,t){if(!Se.open)return;let e=l2;e.setUint8(0,1),e.setUint32(1,Math.max(0,Math.round(t)),!0),[n.x,n.z,n.yaw,n.vx,n.vz,n.r].forEach((i,s)=>e.setFloat32(5+s*4,i,!0)),e.setInt8(29,Math.round(n.steer*100)),e.setUint8(30,n.flags),Se.raw(e.buffer)}function Pm(n,t,e,i,s,r){Xp(t),$1(t),n.shake=Math.min(1.4,(n.shake||0)+t*.055),n.f.burst(e,s.y+.4,i,s.vx,s.vz,t,r?[s,r]:[s])}var $1=n=>{if(In.touch)try{navigator.vibrate?.(Math.min(60,n*5))}catch{}};function Z1(){let n=Tt;!n?.mine||n.auto||!n.goAt||Se.now()<n.goAt||Se.now()-(n.putT||0)<2500||(n.putT=Se.now(),Ku(n.t,n.mine),n.wrong=0,U("putback").hidden=!0,n.camYaw=null)}U("putback").onclick=Z1;var J1=()=>{Xi=(Xi+1)%4,Tt&&(Tt.camYaw=null,gs(["Chase camera","Close camera","Driver camera","TV cameras"][Xi],1100)),oe.set("cam",Xi)};U("cam").onclick=J1;var K1=n=>{let t=Tt;if(!t)return;let e=t.cars.findIndex(i=>i.id===t.watch);t.watch=t.cars[(e+n+t.cars.length)%t.cars.length].id};U("prev").onclick=()=>K1(-1);U("next").onclick=()=>K1(1);g1(U("steer"),document.querySelector("#stick b"),U("gas"),U("brake"),U("boostb"));var yo={},fc=(n,t)=>{yo[n]!==t&&(yo[n]=t,U(n).textContent=t)},p2=()=>{let n=navigator.getGamepads&&[...navigator.getGamepads()].some(t=>t?.connected);return In.touch?[De.gas?"Throttle is automatic. Drag on the left to steer.":"Hold Throttle when the lights go green.","Drag anywhere on the left half to steer.","Brake before you turn. Nobody does it for you."]:n?["Hold the right trigger when the lights go green.","Steer with the left stick.","Left trigger brakes. Do it in a straight line."]:[De.gas?"Throttle is automatic.":"Hold the up arrow when the lights go green.","Steer with the left and right arrows.","Brake with the down arrow before you turn. Shift is boost."]},m2=new Lf(U("dial"));function g2(n,t,e,i,s){let r=Zl(t.speed),a=De.man&&!In.touch&&s,o=a?Math.max(.08,Math.min(1,(t.speed-(n.gearN-1)*9)/24)):r.rpm,l=!i&&s;m2.draw({u:t.speed,rpm:l?e.throttle*(.7+Math.random()*.08)+.1:o,gear:t.speed<-.5?"R":l?"N":a?n.gearN:r.n,gas:s&&i?n.gas||0:s?e.throttle:t.flags&hs?0:1,brk:s&&i?n.brk||0:t.flags&hs?1:0,ers:s?t.ers:1,boost:t.flags&Wu,flash:o>.95&&r.n<8&&!l})}function x2(n,t,e,i,s,r){let a=n.ord.length?n.ord:n.cars.map(p=>[p.id,0,p.prog,0]),o=a.findIndex(p=>p[0]===t.id),l=a[o];fc("lap",n.m.practice?`Practice, lap ${(l?.[1]||0)+1}`:`Lap ${Math.min(n.m.laps,(l?.[1]||0)+1)} of ${n.m.laps}`),fc("now",n.done?jn(n.done):s?jn(i-n.goAt-(r?n.lapT:0)):"0:00.000"),U("now").className=n.cut?"bad":"",r||fc("who",`${n.done?"Watching":"Spectating"} ${t.name}`);let c=a[0],u=innerHeight<480||innerWidth<innerHeight,f=u?Math.max(0,Math.min(o-2,a.length-5)):0,h=u?f+5:99;if(a.forEach((p,x)=>{let g=n.rows[x],m=n.byId.get(p[0]);if(!g||!m)return;let v=p[4]?` +${p[4]}s`:"",y=n.m.practice?p[5]?jn(p[5]):"No time":(p[3]?"Finished":x?"+"+(Math.max(0,c[2]-p[2])/Math.max(28,m.speed)).toFixed(1):"Leader")+v,M=x>=f&&x<h,w=p[0]+y+M;g.key!==w&&(g.key=w,g.n.textContent=x+1,g.s.textContent=m.name,g.q.textContent=y,g.q.className=v?"pen":"",g.li.style.setProperty("--c",tn[m.color]),g.li.className=m.id===n.mine?.id?"me":"",g.li.hidden=!M)}),n.closeAt&&!n.done&&r){let p=Math.ceil((n.closeAt-i)/1e3);p>=0&&p!==n.cs&&(p%10===0||p<=5)&&(n.cs=p,gs(`Race closes in ${p}`,900))}let d="";if(r&&oe.get("taught",0)<2){let p=n.hints||(n.hints=p2()),x=i-n.goAt;d=!n.goAt||x<2500?n.goAt&&x>-5e3?p[0]:"":x<7500?p[1]:x<13e3?p[2]:"",x>13500&&!n.taught&&(n.taught=!0,oe.set("taught",oe.get("taught",0)+1))}yo.hint2!==d&&(d&&(U("hint2").textContent=d),yo.hint2=d,U("hint2").classList.toggle("on",!!d)),v2(n,t)}var hc=null,zs=null;function j1(){let n=Tt;if(!n?.t)return;let t=U("map"),e=Math.min(2,devicePixelRatio||1),i=t.getBoundingClientRect(),s=Math.max(80,i.width)*e;t.width=t.height=s,hc=document.createElement("canvas"),hc.width=hc.height=s;let r=hc.getContext("2d"),a=n.box,o=(s-34*e)/Math.max(a.w,a.h);zs={k:o,x:s/2-a.x*o,y:s/2-a.z*o,d:e};let l=()=>{r.beginPath();for(let c=0;c<n.t.n;c+=2)r.lineTo(n.t.x[c]*o+zs.x,n.t.z[c]*o+zs.y);r.closePath()};r.lineJoin="round",r.strokeStyle="#ffffff",r.lineWidth=3*e,l(),r.stroke()}function v2(n,t){let e=U("map"),i=e.getContext("2d");i.clearRect(0,0,e.width,e.height),i.drawImage(hc,0,0);let s=(r,a)=>{i.beginPath(),i.arc(r.x*zs.k+zs.x,r.z*zs.k+zs.y,a*zs.d,0,7),i.fillStyle=tn[r.color],i.fill(),i.lineWidth=1.5*zs.d,i.strokeStyle=r===t?"#fff":"#23252c",i.stroke()};for(let r of n.cars)r!==t&&s(r,4);s(t,6.5)}var xo=null,xr="class";function Q1(n){let t=Tt;xo=n,oo(),U("pause").open&&U("pause").close();let e=n.rows.findIndex(a=>a.id===He),i=n.rows[0],s=n.rows[e];U("winner").textContent=e===0?"You win":e>0?`You finished P${e+1}`:`${i.name} wins`;let r=n.rows.filter(a=>a.best).sort((a,o)=>a.best-o.best)[0];U("rsub").textContent=[`${t.m.name}, ${t.m.laps} lap${t.m.laps>1?"s":""}`,r&&`Fastest lap ${jn(r.best)} by ${r.id===He?"you":r.name}`].filter(Boolean).join(". "),xr="class",ti==="tour"&&S2(n),U("tabs").lastElementChild.hidden=ti!=="tour",sv(),tv(),U("results").hidden=!1,U("putback").hidden=!0,t.done||(t.done=1),U("share").hidden=!Hs.get(t.m.wall)}for(let n of U("tabs").children)n.onclick=()=>{xr=n.dataset.t,tv()};function tv(){if(xr==="tour")return w2();let n=xo,t=U("rbody");t.textContent="";for(let c of U("tabs").children)c.setAttribute("aria-checked",c.dataset.t===xr);let e=Math.min(...n.rows.filter(c=>c.best).map(c=>c.best)),i=n.rows[0].total,s=Math.max(...n.rows.map(c=>c.top||0)),r=c=>{let u=Zt("td","who"),f=Zt("i");return f.style.setProperty("--c",tn[c.color]),u.append(f,Zt("b","",c.name)),u},a=Zt("table",xr),o=Zt("tr"),l=(...c)=>c.forEach(u=>o.append(Zt("th","",u)));if(xr==="class")l("","Driver","Time","Penalty","Best lap","Top speed","Started"),a.append(o),n.rows.forEach(c=>{let u=Zt("tr",c.id===He?"me":""),f=c.slot-c.pos,h=Zt("td",f>0?"up":f<0?"dn":"",`P${c.slot}${f?` ${f>0?"\u25B2":"\u25BC"}${Math.abs(f)}`:""}`);u.append(Zt("td","n",c.pos),r(c),Zt("td","",c.total?c.pos===1?jn(c.total):`+${((c.total-i)/1e3).toFixed(3)}`:`Lap ${c.lap+1}, not finished`),Zt("td",c.pen?"pn":"",c.pen?`+${c.pen}s`:""),Zt("td",c.best===e?"purple":"",c.best?jn(c.best):""),Zt("td",c.top===s?"purple":"",c.top?`${c.top} km/h`:""),h),a.append(u)});else if(xr==="laps"){l("Driver");let c=Math.max(1,...n.rows.map(u=>u.laps?.length||0));for(let u=0;u<c;u++)l(`Lap ${u+1}`);a.append(o);for(let u of n.rows){let f=Zt("tr",u.id===He?"me":"");f.append(r(u));for(let h=0;h<c;h++){let d=u.laps?.[h];f.append(Zt("td",d?d<0?"bad":d===e?"purple":d===u.best?"green":"":"",d?jn(Math.abs(d)):""))}a.append(f)}}else{let c=n.rows.length,u=Math.max(1,...n.rows.map(v=>v.hist?.length||0)),f=900,h=46*c+30,d=v=>60+v/u*(f-240),p=v=>28+(v-1)*46,x="http://www.w3.org/2000/svg",g=(v,y,M)=>{let w=document.createElementNS(x,v);for(let b in y)w.setAttribute(b,y[b]);return M!==void 0&&(w.textContent=M),w},m=g("svg",{viewBox:`0 0 ${f} ${h}`,class:"chart"});for(let v=0;v<=u;v++)m.append(g("line",{x1:d(v),x2:d(v),y1:10,y2:h-26,class:"gl"}),g("text",{x:d(v),y:h-4,"text-anchor":"middle",class:"ax"},v?u<12||v%2===0?`Lap ${v}`:"":"Grid"));for(let v of[...n.rows].reverse()){let y=[v.slot,...v.hist||[]],M=tn[v.color];m.append(g("polyline",{points:y.map((w,b)=>`${d(b)},${p(w)}`).join(" "),stroke:M,class:v.id===He?"mine":""})),y.forEach((w,b)=>m.append(g("circle",{cx:d(b),cy:p(w),r:v.id===He?7:5,fill:M}))),m.append(g("text",{x:44,y:p(v.slot)+6,"text-anchor":"end"},v.slot),g("text",{x:d(y.length-1)+16,y:p(y[y.length-1])+6,class:v.id===He?"mt":""},v.name))}t.append(m);return}t.append(a)}var Lm=0,ev=()=>{let n=Hs.get(Tt?.m.wall),t=xo?.rows.find(e=>e.id===He);for(let e of U("shape").children)e.setAttribute("aria-checked",+e.dataset.s===Lm);n&&Xx(U("card"),mf(n),{name:n.name,head:t?`P${t.pos} of ${xo.rows.length}`:`${xo.rows[0].name} wins`,lines:[t?.best&&`Best lap ${jn(t.best)}`,`${(n.len/1e3).toFixed(2)} km, ${n.corners} corners`,n.by?`Drawn by ${n.by}`:""].filter(Boolean)},!!Lm)};U("share").onclick=()=>{ev(),U("sharebox").showModal()};U("shareclose").onclick=()=>U("sharebox").close();for(let n of U("shape").children)n.onclick=()=>{Lm=+n.dataset.s,ev()};U("saveimg").onclick=()=>U("card").toBlob(n=>{let t=new File([n],"chalk-gp.png",{type:"image/png"});if(In.touch&&navigator.canShare?.({files:[t]}))return navigator.share({files:[t]}).catch(()=>{});let e=Zt("a");e.href=URL.createObjectURL(n),e.download="chalk-gp.png",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),4e3)},"image/png");U("copylink").onclick=async()=>{let n=Hs.get(Tt?.m.wall),t=xo?.rows.find(i=>i.id===He);if(!n)return;let e=Vx(Rm+(Rm.endsWith("/")?"":"/"),n,t?.best?{name:t.name,ms:t.best}:n.rec);try{await navigator.clipboard.writeText(e)}catch{let i=Zt("textarea");i.value=e,U("sharebox").append(i),i.select();let s=document.execCommand("copy");if(i.remove(),!s)return la("The browser blocked copying.")}la("Link copied. Send it to anyone who can open this site.")};addEventListener("keydown",n=>{n.target.matches?.("input")||(cn.dataset.screen==="race"&&(n.key==="Escape"||n.code==="KeyP")&&!document.querySelector("dialog[open]")&&(n.preventDefault(),km()),n.code==="KeyM"&&ca&&(De.snd=!De.snd,U("o-snd").checked=De.snd,xc(),la(De.snd?"Sound on":"Sound off")))});document.addEventListener("visibilitychange",()=>{document.hidden?(je()&&Tt&&!Tt.show&&Tt.ready&&U("results").hidden&&!U("pause").open&&km(),oo(),lo(!0)):(oa=performance.now(),vn.paused||lo(!1),ca&&!Qn.open&&Qn.ws?.readyState>1&&Qn.connect(Qn.hello))});function pc(){return oe.get("level","quick")}var Dm=()=>({laps:3,grid:8,time:"sunset",...oe.get("rules",{}),pace:pc()}),_2=[["p1","day"],["p2","sunset"],["p4","rain"],["p3","day"],["p6","sunset"],["p5","dusk"]],y2=["Okafor","Lindqvist","Tanaka","Haddad","Pires","Novak","Duval"],L1=[10,8,6,5,4,3,2,1],M2=n=>{let t={};for(let e of[...so.map(i=>i.id),...n.map(i=>i.id)]){let i=oe.get("rec."+e,null);i&&(t[e]=i)}return t};function Hf(n,t={}){ti=n,ca&&mc(),Se=Mr,yr(!0),Mo(),cn.classList.remove("show");let e=Ff();Mr.begin({name:Um(),color:oe.get("color",null)??0},{extra:e,recs:M2(e),rules:Dm(),...t})}function Sr(){ti="menu",Mr.end(),vi="",qn=null,wm(),Tt&&!Tt.show&&yr(!0),ca&&mc(),Se=Mr,U("results").hidden=!0,xs("home"),Hm();let n=oe.get("tour",null);U("tourline").textContent=n?.i?`Race ${n.i+1} of 6 is next`:"Six circuits, points for every finish",Gm(!0)}var Gf=n=>{Hf(n,n==="prac"?{rules:{...Dm(),grid:0,...oe.get("rulesP",{}),kind:"practice",pace:pc()}}:n==="time"?{rules:{...Dm(),laps:5,...oe.get("rulesT",{}),grid:0,pens:!1,pace:pc()}}:{}),U("solobox").append(U("rules")),br="",xs("lobby"),b2()},b2=()=>setTimeout(()=>qn&&_o(),0);U("m-prac").onclick=()=>Gf("prac");U("name0").value=oe.get("name","");U("name0").onchange=()=>{let n=U("name0").value.trim();oe.set("name",n),U("name").value=n,Mo()};U("name0").onkeydown=n=>{n.key==="Enter"&&U("name0").blur()};U("m-quick").onclick=()=>Gf("quick");U("m-time").onclick=()=>Gf("time");U("m-friends").onclick=()=>N1();U("m-draw").onclick=()=>{Hf("draw"),setTimeout(k1,0)};U("lobbyback").onclick=()=>{je()?Sr():Se.send({t:"exit"})};U("tomenu").onclick=()=>{je()||mc(),Sr()};function nv(n,t){let e=Ff(),i="m"+Date.now().toString(36);for(e.unshift({id:i,desc:"Your circuit",...n});e.length>12;)oe.del("rec."+e.pop().id);oe.set("mine",e),t&&oe.set("rec."+i,{...t,color:7}),Hf("draw"),setTimeout(()=>{Se.send({t:"vote",id:i}),Se.send({t:"start"})},0)}U("forget").onclick=()=>{let n=Fm()?.vote||Ff()[0]?.id;oe.set("mine",Ff().filter(t=>t.id!==n)),oe.del("rec."+n),Gf(ti)};U("m-tour").onclick=()=>{let n=oe.get("tour",null);(!n||n.i>=6)&&oe.set("tour",{i:0,pts:{}}),iv()};function iv(){let n=oe.get("tour",{i:0,pts:{}}),[t,e]=_2[n.i];Hf("tour",{roster:y2,rules:{laps:3,grid:8,time:e,pace:pc()}}),setTimeout(()=>{Se.send({t:"vote",id:t}),Se.send({t:"start"})},0)}function S2(n){let t=oe.get("tour",{i:0,pts:{}});if(!Tt.scored){Tt.scored=!0;for(let e of n.rows){let i=e.id===He?"*":e.name;t.pts[i]=(t.pts[i]||0)+(L1[e.pos-1]||0)}if(t.i++,t.last=Object.fromEntries(n.rows.map(e=>[e.id===He?"*":e.name,L1[e.pos-1]||0])),oe.set("tour",t),Tt.tour=t,t.i>=6){let e=Object.entries(t.pts).sort((i,s)=>s[1]-i[1])[0][0];U("winner").textContent=e==="*"?"You win the tour":`${e} wins the tour`,xr="tour"}}}function w2(){let n=Tt.tour,t=U("rbody"),e=Zt("table","class"),i=Zt("tr");t.textContent="";for(let s of U("tabs").children)s.setAttribute("aria-checked",s.dataset.t==="tour");for(let s of["","Driver","This race","Points"])i.append(Zt("th","",s));e.append(i),Object.entries(n.pts).sort((s,r)=>r[1]-s[1]).forEach(([s,r],a)=>{let o=Zt("tr",s==="*"?"me":""),l=Zt("td","who");l.append(Zt("b","",s==="*"?Um():s)),o.append(Zt("td","n",a+1),l,Zt("td","",`+${n.last[s]||0}`),Zt("td","",r)),e.append(o)}),t.append(e)}function sv(){let n=ti==="tour"&&Tt?.tour;U("nextrace").hidden=!n,U("nextrace").textContent=n&&n.i>=6?"New tour":"Next race",U("rematch").classList.toggle("go",!n),ti==="tour"&&(U("rematch").hidden=U("tolobby").hidden=!0),U("tomenu").textContent=je()?"Main menu":"Leave",U("rwait").textContent=je()?n&&n.i<6?`Race ${n.i} of 6 done`:"":U("rwait").textContent}U("nextrace").onclick=()=>{Tt.tour.i>=6&&oe.set("tour",{i:0,pts:{}}),iv()};function Hm(){let n=[["t-snd","snd","Sound"]];for(let[t,e,i]of n)U(t).textContent=`${i}: ${De[e]?"on":"off"}`,U(t).setAttribute("aria-pressed",De[e]),U("o-"+e).checked=De[e];for(let t of U("level").children)t.setAttribute("aria-checked",t.dataset.v===pc())}for(let n of["snd"])U("t-"+n).onclick=()=>{De[n]=!De[n],xc()};for(let n of U("level").children)n.onclick=()=>{oe.set("level",n.dataset.v),Hm()};U("t-more").onclick=zf;if(b1){let n=b1;U("m-dare").hidden=!1,U("m-draw").classList.remove("go"),U("m-dare").children[0].textContent=`Race ${n.name}`,U("m-dare").children[1].textContent=n.rec?`${n.rec.name} set ${jn(n.rec.ms)}. Your turn.`:"Someone sent you this circuit.",U("m-dare").onclick=()=>{history.replaceState(null,"",location.pathname+location.hash),U("m-dare").hidden=!0,U("m-draw").classList.add("go"),nv({name:n.name.slice(0,18),env:kl.includes(n.env)?n.env:"country",pts:n.pts,flip:n.flip,start:n.start,desc:"From a challenge"},n.rec)}}var E2=matchMedia("(prefers-reduced-motion:reduce)").matches,vo=new ql(n=>T2(n));function Gm(){if(E2||Tt?.show)return;yr(!0);let n=so[Math.random()*so.length|0];vo.begin({name:"",color:9},{watch:!0,rules:{laps:10,grid:8,pace:"quick",time:["rain","rain","sunset","day"][Math.random()*4|0]}}),setTimeout(()=>{vo.send({t:"vote",id:n.id}),vo.send({t:"start"})},30)}function T2(n){n.t==="race"?A2(n):Tt?.show&&(n.t==="go"?Tt.goAt=n.at:n.t==="snap"?Y1(n.v):n.t==="ord"?Tt.ord=n.o:n.t==="results"&&vo.send({t:"restart"}))}async function A2(n){if(Tt&&!Tt.show)return;if(Tt?.show){let s=Tt;Tt=null,q1(s)}let t=Tt={m:n,show:!0,cars:[],byId:new Map,mine:null,goAt:0,ord:[],ready:!1};try{await document.fonts.load("700 40px 'Barlow Condensed'")}catch{}if(await cc(60),Tt!==t)return;let e=t.t=rf(n.track);n.showLine=!1,G1();for(let s of n.cars){let r=ar(s.id);Object.assign(r,{name:s.name,color:s.color,bot:!0,ex:0,ez:0,eyaw:0,snap:null}),zl(e,r,s.slot),t.cars.push(r),t.byId.set(s.id,r)}let i=pe.tier==="high"?"mid":pe.tier;t.w=em(e,n,i,pe.tier==="high"||pe.tier==="mid"&&!In.touch),gn.toneMappingExposure=t.w.pal.exp,t.env=i==="low"?null:V1(t.w),t.f=new ec(t.w.scene,n.cars,i,t.w.pal,t.env?.texture,n.time==="rain"),t.f.t=e;for(let s of t.f.items.values())s.tag.material.opacity=0;t.cam=null,t.ready=!0,vo.send({t:"loaded"}),cn.classList.add("show"),oa=performance.now(),dc||(dc=!0,requestAnimationFrame(kf))}function R2(n,t,e,i){let s=cn.dataset.screen;if(s!=="home"&&s!=="hall")return;let r=n.t,a=n.byId.get(n.ord[1]?.[0]??n.cars[0].id)||n.cars[0],o=r.n,l=n.cam;X1(n,a,t,i),n.shot.kind==="halo"&&(n.shot.at-=9e3),innerWidth>900?me.setViewOffset(innerWidth,innerHeight,-innerWidth*.17,0,innerWidth,innerHeight):me.clearViewOffset(),n.w.scene.fog.near=n.w.pal.fog[0],n.w.scene.fog.far=n.w.pal.fog[1];for(let c of n.cars)n.f.pose(c.id,c,t,me,!0);n.f.end(t,gn.domElement.height*.9),n.w.follow(a,me),n.w.time(i/1e3),W1(n,a,t,!1),me.clearViewOffset()}{let n=new URLSearchParams(location.search).get("r");n?(history.replaceState(null,"",location.pathname+location.hash),N1(n)):Sr()}location.hash==="#debug"&&(window.__dbg={setCam:n=>{Xi=n,Tt&&(Tt.camYaw=null)},board:pn,booth:Mm,opt:De,get G(){return Tt},perf:pe,get R3(){return gn},cam3:me,input:In,snd:df,showResults:Q1,clock:vn,get mode(){return ti},get net(){return Se}});
