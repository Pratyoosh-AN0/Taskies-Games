var vg=Object.create;var au=Object.defineProperty;var yg=Object.getOwnPropertyDescriptor;var Mg=Object.getOwnPropertyNames;var bg=Object.getPrototypeOf,Sg=Object.prototype.hasOwnProperty;var wg=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},$f=(n,t)=>{for(var e in t)au(n,e,{get:t[e],enumerable:!0})},Tg=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Mg(t))!Sg.call(n,s)&&s!==e&&au(n,s,{get:()=>t[s],enumerable:!(i=yg(t,s))||i.enumerable});return n};var Eg=(n,t,e)=>(e=n!=null?vg(bg(n)):{},Tg(t||!n||!n.__esModule?au(e,"default",{value:n,enumerable:!0}):e,n));var jm=wg((Jm,Km)=>{var Zm=(function(){var n=function(_,S){var M=236,w=17,b=_,v=e[S],y=null,T=0,I=null,P=[],F={},U=function(X,j){T=b*4+17,y=(function(Y){for(var $=new Array(Y),ot=0;ot<Y;ot+=1){$[ot]=new Array(Y);for(var At=0;At<Y;At+=1)$[ot][At]=null}return $})(T),k(0,0),k(T-7,0),k(0,T-7),K(),rt(),nt(X,j),b>=7&&ct(X),I==null&&(I=Ut(b,v,P)),lt(I,j)},k=function(X,j){for(var Y=-1;Y<=7;Y+=1)if(!(X+Y<=-1||T<=X+Y))for(var $=-1;$<=7;$+=1)j+$<=-1||T<=j+$||(0<=Y&&Y<=6&&($==0||$==6)||0<=$&&$<=6&&(Y==0||Y==6)||2<=Y&&Y<=4&&2<=$&&$<=4?y[X+Y][j+$]=!0:y[X+Y][j+$]=!1)},G=function(){for(var X=0,j=0,Y=0;Y<8;Y+=1){U(!0,Y);var $=s.getLostPoint(F);(Y==0||X>$)&&(X=$,j=Y)}return j},rt=function(){for(var X=8;X<T-8;X+=1)y[X][6]==null&&(y[X][6]=X%2==0);for(var j=8;j<T-8;j+=1)y[6][j]==null&&(y[6][j]=j%2==0)},K=function(){for(var X=s.getPatternPosition(b),j=0;j<X.length;j+=1)for(var Y=0;Y<X.length;Y+=1){var $=X[j],ot=X[Y];if(y[$][ot]==null)for(var At=-2;At<=2;At+=1)for(var bt=-2;bt<=2;bt+=1)At==-2||At==2||bt==-2||bt==2||At==0&&bt==0?y[$+At][ot+bt]=!0:y[$+At][ot+bt]=!1}},ct=function(X){for(var j=s.getBCHTypeNumber(b),Y=0;Y<18;Y+=1){var $=!X&&(j>>Y&1)==1;y[Math.floor(Y/3)][Y%3+T-8-3]=$}for(var Y=0;Y<18;Y+=1){var $=!X&&(j>>Y&1)==1;y[Y%3+T-8-3][Math.floor(Y/3)]=$}},nt=function(X,j){for(var Y=v<<3|j,$=s.getBCHTypeInfo(Y),ot=0;ot<15;ot+=1){var At=!X&&($>>ot&1)==1;ot<6?y[ot][8]=At:ot<8?y[ot+1][8]=At:y[T-15+ot][8]=At}for(var ot=0;ot<15;ot+=1){var At=!X&&($>>ot&1)==1;ot<8?y[8][T-ot-1]=At:ot<9?y[8][15-ot-1+1]=At:y[8][15-ot-1]=At}y[T-8][8]=!X},lt=function(X,j){for(var Y=-1,$=T-1,ot=7,At=0,bt=s.getMaskFunction(j),Ct=T-1;Ct>0;Ct-=2)for(Ct==6&&(Ct-=1);;){for(var Yt=0;Yt<2;Yt+=1)if(y[$][Ct-Yt]==null){var $t=!1;At<X.length&&($t=(X[At]>>>ot&1)==1);var Ht=bt($,Ct-Yt);Ht&&($t=!$t),y[$][Ct-Yt]=$t,ot-=1,ot==-1&&(At+=1,ot=7)}if($+=Y,$<0||T<=$){$-=Y,Y=-Y;break}}},Tt=function(X,j){for(var Y=0,$=0,ot=0,At=new Array(j.length),bt=new Array(j.length),Ct=0;Ct<j.length;Ct+=1){var Yt=j[Ct].dataCount,$t=j[Ct].totalCount-Yt;$=Math.max($,Yt),ot=Math.max(ot,$t),At[Ct]=new Array(Yt);for(var Ht=0;Ht<At[Ct].length;Ht+=1)At[Ct][Ht]=255&X.getBuffer()[Ht+Y];Y+=Yt;var fe=s.getErrorCorrectPolynomial($t),Ae=a(At[Ct],fe.getLength()-1),Ce=Ae.mod(fe);bt[Ct]=new Array(fe.getLength()-1);for(var Ht=0;Ht<bt[Ct].length;Ht+=1){var Re=Ht+Ce.getLength()-bt[Ct].length;bt[Ct][Ht]=Re>=0?Ce.getAt(Re):0}}for(var Ge=0,Ht=0;Ht<j.length;Ht+=1)Ge+=j[Ht].totalCount;for(var Pe=new Array(Ge),qe=0,Ht=0;Ht<$;Ht+=1)for(var Ct=0;Ct<j.length;Ct+=1)Ht<At[Ct].length&&(Pe[qe]=At[Ct][Ht],qe+=1);for(var Ht=0;Ht<ot;Ht+=1)for(var Ct=0;Ct<j.length;Ct+=1)Ht<bt[Ct].length&&(Pe[qe]=bt[Ct][Ht],qe+=1);return Pe},Ut=function(X,j,Y){for(var $=o.getRSBlocks(X,j),ot=l(),At=0;At<Y.length;At+=1){var bt=Y[At];ot.put(bt.getMode(),4),ot.put(bt.getLength(),s.getLengthInBits(bt.getMode(),X)),bt.write(ot)}for(var Ct=0,At=0;At<$.length;At+=1)Ct+=$[At].dataCount;if(ot.getLengthInBits()>Ct*8)throw"code length overflow. ("+ot.getLengthInBits()+">"+Ct*8+")";for(ot.getLengthInBits()+4<=Ct*8&&ot.put(0,4);ot.getLengthInBits()%8!=0;)ot.putBit(!1);for(;!(ot.getLengthInBits()>=Ct*8||(ot.put(M,8),ot.getLengthInBits()>=Ct*8));)ot.put(w,8);return Tt(ot,$)};F.addData=function(X,j){j=j||"Byte";var Y=null;switch(j){case"Numeric":Y=c(X);break;case"Alphanumeric":Y=u(X);break;case"Byte":Y=f(X);break;case"Kanji":Y=h(X);break;default:throw"mode:"+j}P.push(Y),I=null},F.isDark=function(X,j){if(X<0||T<=X||j<0||T<=j)throw X+","+j;return y[X][j]},F.getModuleCount=function(){return T},F.make=function(){if(b<1){for(var X=1;X<40;X++){for(var j=o.getRSBlocks(X,v),Y=l(),$=0;$<P.length;$++){var ot=P[$];Y.put(ot.getMode(),4),Y.put(ot.getLength(),s.getLengthInBits(ot.getMode(),X)),ot.write(Y)}for(var At=0,$=0;$<j.length;$++)At+=j[$].dataCount;if(Y.getLengthInBits()<=At*8)break}b=X}U(!1,G())},F.createTableTag=function(X,j){X=X||2,j=typeof j>"u"?X*4:j;var Y="";Y+='<table style="',Y+=" border-width: 0px; border-style: none;",Y+=" border-collapse: collapse;",Y+=" padding: 0px; margin: "+j+"px;",Y+='">',Y+="<tbody>";for(var $=0;$<F.getModuleCount();$+=1){Y+="<tr>";for(var ot=0;ot<F.getModuleCount();ot+=1)Y+='<td style="',Y+=" border-width: 0px; border-style: none;",Y+=" border-collapse: collapse;",Y+=" padding: 0px; margin: 0px;",Y+=" width: "+X+"px;",Y+=" height: "+X+"px;",Y+=" background-color: ",Y+=F.isDark($,ot)?"#000000":"#ffffff",Y+=";",Y+='"/>';Y+="</tr>"}return Y+="</tbody>",Y+="</table>",Y},F.createSvgTag=function(X,j,Y,$){var ot={};typeof arguments[0]=="object"&&(ot=arguments[0],X=ot.cellSize,j=ot.margin,Y=ot.alt,$=ot.title),X=X||2,j=typeof j>"u"?X*4:j,Y=typeof Y=="string"?{text:Y}:Y||{},Y.text=Y.text||null,Y.id=Y.text?Y.id||"qrcode-description":null,$=typeof $=="string"?{text:$}:$||{},$.text=$.text||null,$.id=$.text?$.id||"qrcode-title":null;var At=F.getModuleCount()*X+j*2,bt,Ct,Yt,$t,Ht="",fe;for(fe="l"+X+",0 0,"+X+" -"+X+",0 0,-"+X+"z ",Ht+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',Ht+=ot.scalable?"":' width="'+At+'px" height="'+At+'px"',Ht+=' viewBox="0 0 '+At+" "+At+'" ',Ht+=' preserveAspectRatio="xMinYMin meet"',Ht+=$.text||Y.text?' role="img" aria-labelledby="'+ae([$.id,Y.id].join(" ").trim())+'"':"",Ht+=">",Ht+=$.text?'<title id="'+ae($.id)+'">'+ae($.text)+"</title>":"",Ht+=Y.text?'<description id="'+ae(Y.id)+'">'+ae(Y.text)+"</description>":"",Ht+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',Ht+='<path d="',Yt=0;Yt<F.getModuleCount();Yt+=1)for($t=Yt*X+j,bt=0;bt<F.getModuleCount();bt+=1)F.isDark(Yt,bt)&&(Ct=bt*X+j,Ht+="M"+Ct+","+$t+fe);return Ht+='" stroke="transparent" fill="black"/>',Ht+="</svg>",Ht},F.createDataURL=function(X,j){X=X||2,j=typeof j>"u"?X*4:j;var Y=F.getModuleCount()*X+j*2,$=j,ot=Y-j;return m(Y,Y,function(At,bt){if($<=At&&At<ot&&$<=bt&&bt<ot){var Ct=Math.floor((At-$)/X),Yt=Math.floor((bt-$)/X);return F.isDark(Yt,Ct)?0:1}else return 1})},F.createImgTag=function(X,j,Y){X=X||2,j=typeof j>"u"?X*4:j;var $=F.getModuleCount()*X+j*2,ot="";return ot+="<img",ot+=' src="',ot+=F.createDataURL(X,j),ot+='"',ot+=' width="',ot+=$,ot+='"',ot+=' height="',ot+=$,ot+='"',Y&&(ot+=' alt="',ot+=ae(Y),ot+='"'),ot+="/>",ot};var ae=function(X){for(var j="",Y=0;Y<X.length;Y+=1){var $=X.charAt(Y);switch($){case"<":j+="&lt;";break;case">":j+="&gt;";break;case"&":j+="&amp;";break;case'"':j+="&quot;";break;default:j+=$;break}}return j},ft=function(X){var j=1;X=typeof X>"u"?j*2:X;var Y=F.getModuleCount()*j+X*2,$=X,ot=Y-X,At,bt,Ct,Yt,$t,Ht={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},fe={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},Ae="";for(At=0;At<Y;At+=2){for(Ct=Math.floor((At-$)/j),Yt=Math.floor((At+1-$)/j),bt=0;bt<Y;bt+=1)$t="\u2588",$<=bt&&bt<ot&&$<=At&&At<ot&&F.isDark(Ct,Math.floor((bt-$)/j))&&($t=" "),$<=bt&&bt<ot&&$<=At+1&&At+1<ot&&F.isDark(Yt,Math.floor((bt-$)/j))?$t+=" ":$t+="\u2588",Ae+=X<1&&At+1>=ot?fe[$t]:Ht[$t];Ae+=`
`}return Y%2&&X>0?Ae.substring(0,Ae.length-Y-1)+Array(Y+1).join("\u2580"):Ae.substring(0,Ae.length-1)};return F.createASCII=function(X,j){if(X=X||1,X<2)return ft(j);X-=1,j=typeof j>"u"?X*2:j;var Y=F.getModuleCount()*X+j*2,$=j,ot=Y-j,At,bt,Ct,Yt,$t=Array(X+1).join("\u2588\u2588"),Ht=Array(X+1).join("  "),fe="",Ae="";for(At=0;At<Y;At+=1){for(Ct=Math.floor((At-$)/X),Ae="",bt=0;bt<Y;bt+=1)Yt=1,$<=bt&&bt<ot&&$<=At&&At<ot&&F.isDark(Ct,Math.floor((bt-$)/X))&&(Yt=0),Ae+=Yt?$t:Ht;for(Ct=0;Ct<X;Ct+=1)fe+=Ae+`
`}return fe.substring(0,fe.length-1)},F.renderTo2dContext=function(X,j){j=j||2;for(var Y=F.getModuleCount(),$=0;$<Y;$++)for(var ot=0;ot<Y;ot++)X.fillStyle=F.isDark($,ot)?"black":"white",X.fillRect($*j,ot*j,j,j)},F};n.stringToBytesFuncs={default:function(_){for(var S=[],M=0;M<_.length;M+=1){var w=_.charCodeAt(M);S.push(w&255)}return S}},n.stringToBytes=n.stringToBytesFuncs.default,n.createStringToBytes=function(_,S){var M=(function(){for(var b=p(_),v=function(){var rt=b.read();if(rt==-1)throw"eof";return rt},y=0,T={};;){var I=b.read();if(I==-1)break;var P=v(),F=v(),U=v(),k=String.fromCharCode(I<<8|P),G=F<<8|U;T[k]=G,y+=1}if(y!=S)throw y+" != "+S;return T})(),w=63;return function(b){for(var v=[],y=0;y<b.length;y+=1){var T=b.charCodeAt(y);if(T<128)v.push(T);else{var I=M[b.charAt(y)];typeof I=="number"?(I&255)==I?v.push(I):(v.push(I>>>8),v.push(I&255)):v.push(w)}}return v}};var t={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},e={L:1,M:0,Q:3,H:2},i={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},s=(function(){var _=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],S=1335,M=7973,w=21522,b={},v=function(y){for(var T=0;y!=0;)T+=1,y>>>=1;return T};return b.getBCHTypeInfo=function(y){for(var T=y<<10;v(T)-v(S)>=0;)T^=S<<v(T)-v(S);return(y<<10|T)^w},b.getBCHTypeNumber=function(y){for(var T=y<<12;v(T)-v(M)>=0;)T^=M<<v(T)-v(M);return y<<12|T},b.getPatternPosition=function(y){return _[y-1]},b.getMaskFunction=function(y){switch(y){case i.PATTERN000:return function(T,I){return(T+I)%2==0};case i.PATTERN001:return function(T,I){return T%2==0};case i.PATTERN010:return function(T,I){return I%3==0};case i.PATTERN011:return function(T,I){return(T+I)%3==0};case i.PATTERN100:return function(T,I){return(Math.floor(T/2)+Math.floor(I/3))%2==0};case i.PATTERN101:return function(T,I){return T*I%2+T*I%3==0};case i.PATTERN110:return function(T,I){return(T*I%2+T*I%3)%2==0};case i.PATTERN111:return function(T,I){return(T*I%3+(T+I)%2)%2==0};default:throw"bad maskPattern:"+y}},b.getErrorCorrectPolynomial=function(y){for(var T=a([1],0),I=0;I<y;I+=1)T=T.multiply(a([1,r.gexp(I)],0));return T},b.getLengthInBits=function(y,T){if(1<=T&&T<10)switch(y){case t.MODE_NUMBER:return 10;case t.MODE_ALPHA_NUM:return 9;case t.MODE_8BIT_BYTE:return 8;case t.MODE_KANJI:return 8;default:throw"mode:"+y}else if(T<27)switch(y){case t.MODE_NUMBER:return 12;case t.MODE_ALPHA_NUM:return 11;case t.MODE_8BIT_BYTE:return 16;case t.MODE_KANJI:return 10;default:throw"mode:"+y}else if(T<41)switch(y){case t.MODE_NUMBER:return 14;case t.MODE_ALPHA_NUM:return 13;case t.MODE_8BIT_BYTE:return 16;case t.MODE_KANJI:return 12;default:throw"mode:"+y}else throw"type:"+T},b.getLostPoint=function(y){for(var T=y.getModuleCount(),I=0,P=0;P<T;P+=1)for(var F=0;F<T;F+=1){for(var U=0,k=y.isDark(P,F),G=-1;G<=1;G+=1)if(!(P+G<0||T<=P+G))for(var rt=-1;rt<=1;rt+=1)F+rt<0||T<=F+rt||G==0&&rt==0||k==y.isDark(P+G,F+rt)&&(U+=1);U>5&&(I+=3+U-5)}for(var P=0;P<T-1;P+=1)for(var F=0;F<T-1;F+=1){var K=0;y.isDark(P,F)&&(K+=1),y.isDark(P+1,F)&&(K+=1),y.isDark(P,F+1)&&(K+=1),y.isDark(P+1,F+1)&&(K+=1),(K==0||K==4)&&(I+=3)}for(var P=0;P<T;P+=1)for(var F=0;F<T-6;F+=1)y.isDark(P,F)&&!y.isDark(P,F+1)&&y.isDark(P,F+2)&&y.isDark(P,F+3)&&y.isDark(P,F+4)&&!y.isDark(P,F+5)&&y.isDark(P,F+6)&&(I+=40);for(var F=0;F<T;F+=1)for(var P=0;P<T-6;P+=1)y.isDark(P,F)&&!y.isDark(P+1,F)&&y.isDark(P+2,F)&&y.isDark(P+3,F)&&y.isDark(P+4,F)&&!y.isDark(P+5,F)&&y.isDark(P+6,F)&&(I+=40);for(var ct=0,F=0;F<T;F+=1)for(var P=0;P<T;P+=1)y.isDark(P,F)&&(ct+=1);var nt=Math.abs(100*ct/T/T-50)/5;return I+=nt*10,I},b})(),r=(function(){for(var _=new Array(256),S=new Array(256),M=0;M<8;M+=1)_[M]=1<<M;for(var M=8;M<256;M+=1)_[M]=_[M-4]^_[M-5]^_[M-6]^_[M-8];for(var M=0;M<255;M+=1)S[_[M]]=M;var w={};return w.glog=function(b){if(b<1)throw"glog("+b+")";return S[b]},w.gexp=function(b){for(;b<0;)b+=255;for(;b>=256;)b-=255;return _[b]},w})();function a(_,S){if(typeof _.length>"u")throw _.length+"/"+S;var M=(function(){for(var b=0;b<_.length&&_[b]==0;)b+=1;for(var v=new Array(_.length-b+S),y=0;y<_.length-b;y+=1)v[y]=_[y+b];return v})(),w={};return w.getAt=function(b){return M[b]},w.getLength=function(){return M.length},w.multiply=function(b){for(var v=new Array(w.getLength()+b.getLength()-1),y=0;y<w.getLength();y+=1)for(var T=0;T<b.getLength();T+=1)v[y+T]^=r.gexp(r.glog(w.getAt(y))+r.glog(b.getAt(T)));return a(v,0)},w.mod=function(b){if(w.getLength()-b.getLength()<0)return w;for(var v=r.glog(w.getAt(0))-r.glog(b.getAt(0)),y=new Array(w.getLength()),T=0;T<w.getLength();T+=1)y[T]=w.getAt(T);for(var T=0;T<b.getLength();T+=1)y[T]^=r.gexp(r.glog(b.getAt(T))+v);return a(y,0).mod(b)},w}var o=(function(){var _=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],S=function(b,v){var y={};return y.totalCount=b,y.dataCount=v,y},M={},w=function(b,v){switch(v){case e.L:return _[(b-1)*4+0];case e.M:return _[(b-1)*4+1];case e.Q:return _[(b-1)*4+2];case e.H:return _[(b-1)*4+3];default:return}};return M.getRSBlocks=function(b,v){var y=w(b,v);if(typeof y>"u")throw"bad rs block @ typeNumber:"+b+"/errorCorrectionLevel:"+v;for(var T=y.length/3,I=[],P=0;P<T;P+=1)for(var F=y[P*3+0],U=y[P*3+1],k=y[P*3+2],G=0;G<F;G+=1)I.push(S(U,k));return I},M})(),l=function(){var _=[],S=0,M={};return M.getBuffer=function(){return _},M.getAt=function(w){var b=Math.floor(w/8);return(_[b]>>>7-w%8&1)==1},M.put=function(w,b){for(var v=0;v<b;v+=1)M.putBit((w>>>b-v-1&1)==1)},M.getLengthInBits=function(){return S},M.putBit=function(w){var b=Math.floor(S/8);_.length<=b&&_.push(0),w&&(_[b]|=128>>>S%8),S+=1},M},c=function(_){var S=t.MODE_NUMBER,M=_,w={};w.getMode=function(){return S},w.getLength=function(y){return M.length},w.write=function(y){for(var T=M,I=0;I+2<T.length;)y.put(b(T.substring(I,I+3)),10),I+=3;I<T.length&&(T.length-I==1?y.put(b(T.substring(I,I+1)),4):T.length-I==2&&y.put(b(T.substring(I,I+2)),7))};var b=function(y){for(var T=0,I=0;I<y.length;I+=1)T=T*10+v(y.charAt(I));return T},v=function(y){if("0"<=y&&y<="9")return y.charCodeAt(0)-48;throw"illegal char :"+y};return w},u=function(_){var S=t.MODE_ALPHA_NUM,M=_,w={};w.getMode=function(){return S},w.getLength=function(v){return M.length},w.write=function(v){for(var y=M,T=0;T+1<y.length;)v.put(b(y.charAt(T))*45+b(y.charAt(T+1)),11),T+=2;T<y.length&&v.put(b(y.charAt(T)),6)};var b=function(v){if("0"<=v&&v<="9")return v.charCodeAt(0)-48;if("A"<=v&&v<="Z")return v.charCodeAt(0)-65+10;switch(v){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+v}};return w},f=function(_){var S=t.MODE_8BIT_BYTE,M=_,w=n.stringToBytes(_),b={};return b.getMode=function(){return S},b.getLength=function(v){return w.length},b.write=function(v){for(var y=0;y<w.length;y+=1)v.put(w[y],8)},b},h=function(_){var S=t.MODE_KANJI,M=_,w=n.stringToBytesFuncs.SJIS;if(!w)throw"sjis not supported.";(function(y,T){var I=w(y);if(I.length!=2||(I[0]<<8|I[1])!=T)throw"sjis not supported."})("\u53CB",38726);var b=w(_),v={};return v.getMode=function(){return S},v.getLength=function(y){return~~(b.length/2)},v.write=function(y){for(var T=b,I=0;I+1<T.length;){var P=(255&T[I])<<8|255&T[I+1];if(33088<=P&&P<=40956)P-=33088;else if(57408<=P&&P<=60351)P-=49472;else throw"illegal char at "+(I+1)+"/"+P;P=(P>>>8&255)*192+(P&255),y.put(P,13),I+=2}if(I<T.length)throw"illegal char at "+(I+1)},v},d=function(){var _=[],S={};return S.writeByte=function(M){_.push(M&255)},S.writeShort=function(M){S.writeByte(M),S.writeByte(M>>>8)},S.writeBytes=function(M,w,b){w=w||0,b=b||M.length;for(var v=0;v<b;v+=1)S.writeByte(M[v+w])},S.writeString=function(M){for(var w=0;w<M.length;w+=1)S.writeByte(M.charCodeAt(w))},S.toByteArray=function(){return _},S.toString=function(){var M="";M+="[";for(var w=0;w<_.length;w+=1)w>0&&(M+=","),M+=_[w];return M+="]",M},S},g=function(){var _=0,S=0,M=0,w="",b={},v=function(T){w+=String.fromCharCode(y(T&63))},y=function(T){if(!(T<0)){if(T<26)return 65+T;if(T<52)return 97+(T-26);if(T<62)return 48+(T-52);if(T==62)return 43;if(T==63)return 47}throw"n:"+T};return b.writeByte=function(T){for(_=_<<8|T&255,S+=8,M+=1;S>=6;)v(_>>>S-6),S-=6},b.flush=function(){if(S>0&&(v(_<<6-S),_=0,S=0),M%3!=0)for(var T=3-M%3,I=0;I<T;I+=1)w+="="},b.toString=function(){return w},b},p=function(_){var S=_,M=0,w=0,b=0,v={};v.read=function(){for(;b<8;){if(M>=S.length){if(b==0)return-1;throw"unexpected end of file./"+b}var T=S.charAt(M);if(M+=1,T=="=")return b=0,-1;if(T.match(/^\s$/))continue;w=w<<6|y(T.charCodeAt(0)),b+=6}var I=w>>>b-8&255;return b-=8,I};var y=function(T){if(65<=T&&T<=90)return T-65;if(97<=T&&T<=122)return T-97+26;if(48<=T&&T<=57)return T-48+52;if(T==43)return 62;if(T==47)return 63;throw"c:"+T};return v},x=function(_,S){var M=_,w=S,b=new Array(_*S),v={};v.setPixel=function(P,F,U){b[F*M+P]=U},v.write=function(P){P.writeString("GIF87a"),P.writeShort(M),P.writeShort(w),P.writeByte(128),P.writeByte(0),P.writeByte(0),P.writeByte(0),P.writeByte(0),P.writeByte(0),P.writeByte(255),P.writeByte(255),P.writeByte(255),P.writeString(","),P.writeShort(0),P.writeShort(0),P.writeShort(M),P.writeShort(w),P.writeByte(0);var F=2,U=T(F);P.writeByte(F);for(var k=0;U.length-k>255;)P.writeByte(255),P.writeBytes(U,k,255),k+=255;P.writeByte(U.length-k),P.writeBytes(U,k,U.length-k),P.writeByte(0),P.writeString(";")};var y=function(P){var F=P,U=0,k=0,G={};return G.write=function(rt,K){if(rt>>>K)throw"length over";for(;U+K>=8;)F.writeByte(255&(rt<<U|k)),K-=8-U,rt>>>=8-U,k=0,U=0;k=rt<<U|k,U=U+K},G.flush=function(){U>0&&F.writeByte(k)},G},T=function(P){for(var F=1<<P,U=(1<<P)+1,k=P+1,G=I(),rt=0;rt<F;rt+=1)G.add(String.fromCharCode(rt));G.add(String.fromCharCode(F)),G.add(String.fromCharCode(U));var K=d(),ct=y(K);ct.write(F,k);var nt=0,lt=String.fromCharCode(b[nt]);for(nt+=1;nt<b.length;){var Tt=String.fromCharCode(b[nt]);nt+=1,G.contains(lt+Tt)?lt=lt+Tt:(ct.write(G.indexOf(lt),k),G.size()<4095&&(G.size()==1<<k&&(k+=1),G.add(lt+Tt)),lt=Tt)}return ct.write(G.indexOf(lt),k),ct.write(U,k),ct.flush(),K.toByteArray()},I=function(){var P={},F=0,U={};return U.add=function(k){if(U.contains(k))throw"dup key:"+k;P[k]=F,F+=1},U.size=function(){return F},U.indexOf=function(k){return P[k]},U.contains=function(k){return typeof P[k]<"u"},U};return v},m=function(_,S,M){for(var w=x(_,S),b=0;b<S;b+=1)for(var v=0;v<_;v+=1)w.setPixel(v,b,M(v,b));var y=d();w.write(y);for(var T=g(),I=y.toByteArray(),P=0;P<I.length;P+=1)T.writeByte(I[P]);return T.flush(),"data:image/gif;base64,"+T};return n})();(function(){Zm.stringToBytesFuncs["UTF-8"]=function(n){function t(e){for(var i=[],s=0;s<e.length;s++){var r=e.charCodeAt(s);r<128?i.push(r):r<2048?i.push(192|r>>6,128|r&63):r<55296||r>=57344?i.push(224|r>>12,128|r>>6&63,128|r&63):(s++,r=65536+((r&1023)<<10|e.charCodeAt(s)&1023),i.push(240|r>>18,128|r>>12&63,128|r>>6&63,128|r&63))}return i}return t(n)}})();(function(n){typeof define=="function"&&define.amd?define([],n):typeof Jm=="object"&&(Km.exports=n())})(function(){return Zm})});var Rp=0,zu=1,Cp=2;var $s=1,Ip=2,$r=3,fs=0,fn=1,un=2,Zs=0,Zr=1,uo=2,Hu=3,Gu=4,Pp=5;var Js=100,Lp=101,Dp=102,Np=103,Up=104,Fp=200,Op=201,Bp=202,kp=203,Vu=204,Wu=205,zp=206,Hp=207,Gp=208,Vp=209,Wp=210,Xp=211,qp=212,Yp=213,$p=214,zl=0,Hl=1,Gl=2,Or=3,Vl=4,Wl=5,Xl=6,ql=7,fo=0,Zp=1,Jp=2,Ri=0,Xu=1,qu=2,Yu=3,po=4,$u=5,Zu=6,Ju=7;var Ku=300,Yi=301,ps=302,mo=303,go=304,Br=1e3,Mi=1001,Yl=1002,Ye=1003,_c=1004;var ju=1005;var Tn=1006,Kp=1007;var Ks=1008;var Dn=1009,Qu=1010,td=1011,Jr=1012,vc=1013,ci=1014,Vn=1015,hi=1016,yc=1017,Mc=1018,js=1020,ed=35902,nd=35899,id=1021,sd=1022,ui=1023,wi=1026,Ci=1027,bc=1028,Sc=1029,ms=1030,wc=1031;var Tc=1033,xo=33776,_o=33777,vo=33778,yo=33779,Ec=35840,Ac=35841,Rc=35842,Cc=35843,Ic=36196,Pc=37492,Lc=37496,Dc=37488,Nc=37489,Mo=37490,Uc=37491,Fc=37808,Oc=37809,Bc=37810,kc=37811,zc=37812,Hc=37813,Gc=37814,Vc=37815,Wc=37816,Xc=37817,qc=37818,Yc=37819,$c=37820,Zc=37821,Jc=36492,Kc=36494,jc=36495,Qc=36283,th=36284,bo=36285,eh=36286;var Oa=2300,$l=2301,Bl=2302,Lu=2303,Du=2400,Nu=2401,Uu=2402;var jp=3200;var Kr=0,Qp=1,$i="",cn="srgb",Ba="srgb-linear",ka="linear",De="srgb";var kl=7680;var tm=519,em=512,nm=513,im=514,rd=515,sm=516,rm=517,ad=518,od=519,ld=35044,So=35048;var cd="300 es",Jn=2e3,kr=2001;function Ag(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Rg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Rg.Float16Array=Float16Array);function Cg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function za(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function am(){let n=za("canvas");return n.style.display="block",n}var Zf={},zr=null;function Ha(...n){let t="THREE."+n.shift();zr?zr("log",t,...n):console.log(t,...n)}function om(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function le(...n){n=om(n);let t="THREE."+n.shift();if(zr)zr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function oe(...n){n=om(n);let t="THREE."+n.shift();if(zr)zr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function bi(...n){let t=n.join(" ");t in Zf||(Zf[t]=!0,le(...n))}function lm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var cm={[zl]:zl,[Gl]:Xl,[Vl]:Vl,[Or]:Wl,[Hl]:Hl,[Xl]:Gl,[ql]:ql,[Wl]:Or},Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ou=Math.PI/180,Zl=180/Math.PI;function Qs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[e&63|128]+pn[e>>8&255]+"-"+pn[e>>16&255]+pn[e>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function we(n,t,e){return Math.max(t,Math.min(e,n))}function Ig(n,t){return(n%t+t)%t}function lu(n,t,e){return(1-e)*n+e*t}function nh(n){return Math.pow(2,Math.floor(Math.log2(n)))}function ih(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hm(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ih(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function um(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ih(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var pd=class pd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(we(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(we(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};pd.prototype.isVector2=!0;var te=pd,dn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],h=r[a+0],d=r[a+1],g=r[a+2],p=r[a+3];if(f!==p||l!==h||c!==d||u!==g){let x=l*h+c*d+u*g+f*p;x<0&&(h=-h,d=-d,g=-g,p=-p,x=-x);let m=1-o;if(x<.9995){let _=Math.acos(x),S=Math.sin(_);m=Math.sin(m*_)/S,o=Math.sin(o*_)/S,l=l*m+h*o,c=c*m+d*o,u=u*m+g*o,f=f*m+p*o}else{l=l*m+h*o,c=c*m+d*o,u=u*m+g*o,f=f*m+p*o;let _=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=_,c*=_,u*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[a],h=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+u*f+l*d-c*h,t[e+1]=l*g+u*h+c*f-o*d,t[e+2]=c*g+u*d+o*h-l*f,t[e+3]=u*g-o*f-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),f=o(r/2),h=l(i/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"YXZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"ZXY":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"ZYX":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"YZX":this._x=h*u*f+c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f-h*d*g;break;case"XZY":this._x=h*u*f-c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f+h*d*g;break;default:le("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=i+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},md=class md{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*u,this.y=i+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(we(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return cu.copy(this).projectOnVector(t),this.sub(cu)}reflect(t){return this.sub(cu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(we(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};md.prototype.isVector3=!0;var W=md,cu=new W,Jf=new dn,gd=class gd{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],g=i[8],p=s[0],x=s[3],m=s[6],_=s[1],S=s[4],M=s[7],w=s[2],b=s[5],v=s[8];return r[0]=a*p+o*_+l*w,r[3]=a*x+o*S+l*b,r[6]=a*m+o*M+l*v,r[1]=c*p+u*_+f*w,r[4]=c*x+u*S+f*b,r[7]=c*m+u*M+f*v,r[2]=h*p+d*_+g*w,r[5]=h*x+d*S+g*b,r[8]=h*m+d*M+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,h=o*l-u*r,d=c*r-a*l,g=e*f+i*h+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/g;return t[0]=f*p,t[1]=(s*c-u*i)*p,t[2]=(o*i-s*a)*p,t[3]=h*p,t[4]=(u*e-s*l)*p,t[5]=(s*r-o*e)*p,t[6]=d*p,t[7]=(i*l-c*e)*p,t[8]=(a*e-i*r)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return bi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hu.makeScale(t,e)),this}rotate(t){return bi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hu.makeRotation(-t)),this}translate(t,e){return bi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};gd.prototype.isMatrix3=!0;var ue=gd,hu=new ue,Kf=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jf=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pg(){let n={enabled:!0,workingColorSpace:Ba,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===De&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===De&&(s.r=Fr(s.r),s.g=Fr(s.g),s.b=Fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$i?ka:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ba]:{primaries:t,whitePoint:i,transfer:ka,toXYZ:Kf,fromXYZ:jf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:i,transfer:De,toXYZ:Kf,fromXYZ:jf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),n}var Ee=Pg();function Gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _r,Jl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{_r===void 0&&(_r=za("canvas")),_r.width=t.width,_r.height=t.height;let s=_r.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=_r}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=za("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Gi(e[i]/255)*255):e[i]=Gi(e[i]);return{data:e,width:t.width,height:t.height}}else return le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lg=0,Hr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=Qs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(uu(s[a].image)):r.push(uu(s[a]))}else r=uu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function uu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Jl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(le("Texture: Unable to serialize Texture."),{})}var Dg=0,du=new W,En=class n extends Ti{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Mi,s=Mi,r=Tn,a=Ks,o=ui,l=Dn,c=n.DEFAULT_ANISOTROPY,u=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=Qs(),this.name="",this.source=new Hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(du).x}get height(){return this.source.getSize(du).y}get depth(){return this.source.getSize(du).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){le(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){le(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ku)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Br:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case Yl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Br:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case Yl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Ku;En.DEFAULT_ANISOTROPY=1;var xd=class xd{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=we(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],g=l[9],p=l[2],x=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-p)<.01&&Math.abs(g-x)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+p)<.1&&Math.abs(g+x)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(d+1)/2,w=(m+1)/2,b=(u+h)/4,v=(f+p)/4,y=(g+x)/4;return S>M&&S>w?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=b/i,r=v/i):M>w?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=b/s,r=y/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=v/r,s=y/r),this.set(i,s,r,e),this}let _=Math.sqrt((x-g)*(x-g)+(f-p)*(f-p)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(x-g)/_,this.y=(f-p)/_,this.z=(h-u)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this.w=we(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this.w=we(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(we(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xd.prototype.isVector4=!0;var Oe=xd,Kl=class extends Ti{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new En({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Hr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends Kl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ga=class extends En{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var jl=class extends En{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var xc=class xc{constructor(t,e,i,s,r,a,o,l,c,u,f,h,d,g,p,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,f,h,d,g,p,x)}set(t,e,i,s,r,a,o,l,c,u,f,h,d,g,p,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=h,m[3]=d,m[7]=g,m[11]=p,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/vr.setFromMatrixColumn(t,0).length(),r=1/vr.setFromMatrixColumn(t,1).length(),a=1/vr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=a*u,d=a*f,g=o*u,p=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=h-p*c,e[9]=-o*l,e[2]=p-h*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,d=l*f,g=c*u,p=c*f;e[0]=h+p*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=d*o-g,e[6]=p+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,d=l*f,g=c*u,p=c*f;e[0]=h-p*o,e[4]=-a*f,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*u,e[9]=p-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,d=a*f,g=o*u,p=o*f;e[0]=l*u,e[4]=g*c-d,e[8]=h*c+p,e[1]=l*f,e[5]=p*c+h,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,d=a*c,g=o*l,p=o*c;e[0]=l*u,e[4]=p-h*f,e[8]=g*f+d,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*f+g,e[10]=h-p*f}else if(t.order==="XZY"){let h=a*l,d=a*c,g=o*l,p=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+p,e[5]=a*u,e[9]=d*f-g,e[2]=g*f-d,e[6]=o*u,e[10]=p*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ng,t,Ug)}lookAt(t,e,i){let s=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),rs.crossVectors(i,Bn),rs.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),rs.crossVectors(i,Bn)),rs.normalize(),ol.crossVectors(Bn,rs),s[0]=rs.x,s[4]=ol.x,s[8]=Bn.x,s[1]=rs.y,s[5]=ol.y,s[9]=Bn.y,s[2]=rs.z,s[6]=ol.z,s[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],g=i[2],p=i[6],x=i[10],m=i[14],_=i[3],S=i[7],M=i[11],w=i[15],b=s[0],v=s[4],y=s[8],T=s[12],I=s[1],P=s[5],F=s[9],U=s[13],k=s[2],G=s[6],rt=s[10],K=s[14],ct=s[3],nt=s[7],lt=s[11],Tt=s[15];return r[0]=a*b+o*I+l*k+c*ct,r[4]=a*v+o*P+l*G+c*nt,r[8]=a*y+o*F+l*rt+c*lt,r[12]=a*T+o*U+l*K+c*Tt,r[1]=u*b+f*I+h*k+d*ct,r[5]=u*v+f*P+h*G+d*nt,r[9]=u*y+f*F+h*rt+d*lt,r[13]=u*T+f*U+h*K+d*Tt,r[2]=g*b+p*I+x*k+m*ct,r[6]=g*v+p*P+x*G+m*nt,r[10]=g*y+p*F+x*rt+m*lt,r[14]=g*T+p*U+x*K+m*Tt,r[3]=_*b+S*I+M*k+w*ct,r[7]=_*v+S*P+M*G+w*nt,r[11]=_*y+S*F+M*rt+w*lt,r[15]=_*T+S*U+M*K+w*Tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],d=t[14],g=t[3],p=t[7],x=t[11],m=t[15],_=l*d-c*h,S=o*d-c*f,M=o*h-l*f,w=a*d-c*u,b=a*h-l*u,v=a*f-o*u;return e*(p*_-x*S+m*M)-i*(g*_-x*w+m*b)+s*(g*S-p*w+m*v)-r*(g*M-p*b+x*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],d=t[11],g=t[12],p=t[13],x=t[14],m=t[15],_=e*o-i*a,S=e*l-s*a,M=e*c-r*a,w=i*l-s*o,b=i*c-r*o,v=s*c-r*l,y=u*p-f*g,T=u*x-h*g,I=u*m-d*g,P=f*x-h*p,F=f*m-d*p,U=h*m-d*x,k=_*U-S*F+M*P+w*I-b*T+v*y;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/k;return t[0]=(o*U-l*F+c*P)*G,t[1]=(s*F-i*U-r*P)*G,t[2]=(p*v-x*b+m*w)*G,t[3]=(h*b-f*v-d*w)*G,t[4]=(l*I-a*U-c*T)*G,t[5]=(e*U-s*I+r*T)*G,t[6]=(x*M-g*v-m*S)*G,t[7]=(u*v-h*M+d*S)*G,t[8]=(a*F-o*I+c*y)*G,t[9]=(i*I-e*F-r*y)*G,t[10]=(g*b-p*M+m*_)*G,t[11]=(f*M-u*b-d*_)*G,t[12]=(o*T-a*P-l*y)*G,t[13]=(e*P-i*T+s*y)*G,t[14]=(p*S-g*w-x*_)*G,t[15]=(u*w-f*S+h*_)*G,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,h=r*c,d=r*u,g=r*f,p=a*u,x=a*f,m=o*f,_=l*c,S=l*u,M=l*f,w=i.x,b=i.y,v=i.z;return s[0]=(1-(p+m))*w,s[1]=(d+M)*w,s[2]=(g-S)*w,s[3]=0,s[4]=(d-M)*b,s[5]=(1-(h+m))*b,s[6]=(x+_)*b,s[7]=0,s[8]=(g+S)*v,s[9]=(x-_)*v,s[10]=(1-(h+p))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=vr.set(s[0],s[1],s[2]).length(),o=vr.set(s[4],s[5],s[6]).length(),l=vr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),si.copy(this);let c=1/a,u=1/o,f=1/l;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=u,si.elements[5]*=u,si.elements[6]*=u,si.elements[8]*=f,si.elements[9]*=f,si.elements[10]*=f,e.setFromRotationMatrix(si),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Jn,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(i-s),h=(e+t)/(e-t),d=(i+s)/(i-s),g,p;if(l)g=r/(a-r),p=a*r/(a-r);else if(o===Jn)g=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===kr)g=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Jn,l=!1){let c=this.elements,u=2/(e-t),f=2/(i-s),h=-(e+t)/(e-t),d=-(i+s)/(i-s),g,p;if(l)g=1/(a-r),p=a/(a-r);else if(o===Jn)g=-2/(a-r),p=-(a+r)/(a-r);else if(o===kr)g=-1/(a-r),p=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};xc.prototype.isMatrix4=!0;var xe=xc,vr=new W,si=new xe,Ng=new W(0,0,0),Ug=new W(1,1,1),rs=new W,ol=new W,Bn=new W,Qf=new xe,tp=new dn,Hn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-we(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-we(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(we(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:le("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Qf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tp.setFromEuler(this),this.setFromQuaternion(tp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var Va=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fg=0,ep=new W,yr=new dn,Oi=new xe,ll=new W,Ra=new W,Og=new W,Bg=new dn,np=new W(1,0,0),ip=new W(0,1,0),sp=new W(0,0,1),rp={type:"added"},kg={type:"removed"},Mr={type:"childadded",child:null},fu={type:"childremoved",child:null},pu=!0,mu=!0,gn=class n extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new W,e=new Hn,i=new dn,s=new W(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new ue}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=pu,this.matrixWorldAutoUpdate=mu,this.matrixWorldNeedsUpdate=!1,this.layers=new Va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.multiply(yr),this}rotateOnWorldAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.premultiply(yr),this}rotateX(t){return this.rotateOnAxis(np,t)}rotateY(t){return this.rotateOnAxis(ip,t)}rotateZ(t){return this.rotateOnAxis(sp,t)}translateOnAxis(t,e){return ep.copy(t).applyQuaternion(this.quaternion),this.position.add(ep.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(np,t)}translateY(t){return this.translateOnAxis(ip,t)}translateZ(t){return this.translateOnAxis(sp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ll.copy(t):ll.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Ra,ll,this.up):Oi.lookAt(ll,Ra,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(Oi),this.quaternion.premultiply(yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rp),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kg),fu.child=t,this.dispatchEvent(fu),fu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rp),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,t,Og),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,Bg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mu=t}};gn.DEFAULT_UP=new W(0,1,0);var Si=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},zg={type:"move"},Gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let p of t.hand.values()){let x=e.getJointPose(p,i),m=this._getHandJoint(c,p);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&h>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Si;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},dm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function gu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ee=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ee.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ee.workingColorSpace){if(t=Ig(t,1),e=we(e,0,1),i=we(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=gu(a,r,t+1/3),this.g=gu(a,r,t),this.b=gu(a,r,t-1/3)}return Ee.colorSpaceToWorking(this,s),this}setStyle(t,e=cn){function i(r){r!==void 0&&parseFloat(r)<1&&le("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:le("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);le("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){let i=dm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):le("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=Fr(t.r),this.g=Fr(t.g),this.b=Fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return Ee.workingToColorSpace(mn.copy(this),t),Math.round(we(mn.r*255,0,255))*65536+Math.round(we(mn.g*255,0,255))*256+Math.round(we(mn.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.workingToColorSpace(mn.copy(this),e);let i=mn.r,s=mn.g,r=mn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Ee.workingColorSpace){return Ee.workingToColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=cn){Ee.workingToColorSpace(mn.copy(this),t);let e=mn.r,i=mn.g,s=mn.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(Bs),ri.s===0&&(ri.h=Bs.h),Bs.s===0&&(Bs.h=ri.h);let i=lu(ri.h,Bs.h,e),s=lu(ri.s,Bs.s,e),r=lu(ri.l,Bs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new ee;ee.NAMES=dm;var Wa=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ee(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vs=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ai=new W,Bi=new W,xu=new W,ki=new W,br=new W,Sr=new W,ap=new W,_u=new W,vu=new W,yu=new W,Mu=new Oe,bu=new Oe,Su=new Oe,Vr=class n{constructor(t=new W,e=new W,i=new W){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ai.subVectors(t,e),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ai.subVectors(s,e),Bi.subVectors(i,e),xu.subVectors(t,e);let a=ai.dot(ai),o=ai.dot(Bi),l=ai.dot(xu),c=Bi.dot(Bi),u=Bi.dot(xu),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(a,ki.y),l.addScaledVector(o,ki.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Mu.setScalar(0),bu.setScalar(0),Su.setScalar(0),Mu.fromBufferAttribute(t,e),bu.fromBufferAttribute(t,i),Su.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Mu,r.x),a.addScaledVector(bu,r.y),a.addScaledVector(Su,r.z),a}static isFrontFacing(t,e,i,s){return ai.subVectors(i,e),Bi.subVectors(t,e),ai.cross(Bi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ai.cross(Bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;br.subVectors(s,i),Sr.subVectors(r,i),_u.subVectors(t,i);let l=br.dot(_u),c=Sr.dot(_u);if(l<=0&&c<=0)return e.copy(i);vu.subVectors(t,s);let u=br.dot(vu),f=Sr.dot(vu);if(u>=0&&f<=u)return e.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(br,a);yu.subVectors(t,r);let d=br.dot(yu),g=Sr.dot(yu);if(g>=0&&d<=g)return e.copy(r);let p=d*c-l*g;if(p<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Sr,o);let x=u*g-d*f;if(x<=0&&f-u>=0&&d-g>=0)return ap.subVectors(r,s),o=(f-u)/(f-u+(d-g)),e.copy(s).addScaledVector(ap,o);let m=1/(x+p+h);return a=p*m,o=h*m,e.copy(i).addScaledVector(br,a).addScaledVector(Sr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ei=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,oi):oi.fromBufferAttribute(r,a),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),cl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),cl.copy(i.boundingBox)),cl.applyMatrix4(t.matrixWorld),this.union(cl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ca),hl.subVectors(this.max,Ca),wr.subVectors(t.a,Ca),Tr.subVectors(t.b,Ca),Er.subVectors(t.c,Ca),!wu(Hg,wr,Tr,Er,hl)))return!1;as.subVectors(Tr,wr),os.subVectors(Er,Tr),ks.subVectors(wr,Er);let e=[0,-as.z,as.y,0,-os.z,os.y,0,-ks.z,ks.y,as.z,0,-as.x,os.z,0,-os.x,ks.z,0,-ks.x,-as.y,as.x,0,-os.y,os.x,0,-ks.y,ks.x,0];return wu(e,wr,Tr,Er,hl)?(ul.crossVectors(as,os),e=[ul.x,ul.y,ul.z],wu(e,wr,Tr,Er,hl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zi=[new W,new W,new W,new W,new W,new W,new W,new W],oi=new W,cl=new Ei,wr=new W,Tr=new W,Er=new W,as=new W,os=new W,ks=new W,Ca=new W,hl=new W,ul=new W,zs=new W,Hg=[1,0,0,0,1,0,0,0,1];function wu(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){zs.fromArray(n,r);let o=s.x*Math.abs(zs.x)+s.y*Math.abs(zs.y)+s.z*Math.abs(zs.z),l=t.dot(zs),c=e.dot(zs),u=i.dot(zs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Qe=new W,dl=new te,Gg=0,hn=class extends Ti{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ld,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=t!==void 0?ih(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)dl.fromBufferAttribute(this,e),dl.applyMatrix3(t),this.setXY(e,dl.x,dl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):um(t,this.array)}};var Xa=class extends hn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var qa=class extends hn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ye=class extends hn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Vg=new Ei,Ia=new W,Tu=new W,Vi=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Vg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ia.subVectors(t,this.center);let e=Ia.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ia,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ia.copy(t.center).add(Tu)),this.expandByPoint(Ia.copy(t.center).sub(Tu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Wg=0,Zn=new xe,Eu=new gn,Ar=new W,kn=new Ei,Pa=new Ei,vi=new W,fl=new W,pl=new W,Ve=class n extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ag(t)?qa:Xa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ue().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,i){return Zn.makeTranslation(t,e,i),this.applyMatrix4(Zn),this}scale(t,e,i){return Zn.makeScale(t,e,i),this.applyMatrix4(Zn),this}lookAt(t){return Eu.lookAt(t),Eu.updateMatrix(),this.applyMatrix4(Eu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ye(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(fl.addVectors(this.boundingBox.min,kn.min),pl.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(fl),this.boundingBox.expandByPoint(pl)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let i=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Pa.setFromBufferAttribute(o),this.morphTargetsRelative?(fl.addVectors(kn.min,Pa.min),pl.addVectors(kn.max,Pa.max),kn.expandByPoint(fl),kn.expandByPoint(pl)):(kn.expandByPoint(Pa.min),kn.expandByPoint(Pa.max))}kn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)vi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(vi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)vi.fromBufferAttribute(o,c),l&&(Ar.fromBufferAttribute(t,c),vi.add(Ar)),s=Math.max(s,i.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new hn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let T=0;T<i.count;T++)o[T]=new W,l[T]=new W;let u=new W,f=new W,h=new W,d=new te,g=new te,p=new te,x=new W,m=new W;function _(T,I,P){c[T]=c[I]=c[P]=1,u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,I),h.fromBufferAttribute(i,P),d.fromBufferAttribute(r,T),g.fromBufferAttribute(r,I),p.fromBufferAttribute(r,P),f.sub(u),h.sub(u),g.sub(d),p.sub(d);let F=1/(g.x*p.y-p.x*g.y);isFinite(F)&&(x.copy(f).multiplyScalar(p.y).addScaledVector(h,-g.y).multiplyScalar(F),m.copy(h).multiplyScalar(g.x).addScaledVector(f,-p.x).multiplyScalar(F),o[T].add(x),o[I].add(x),o[P].add(x),l[T].add(m),l[I].add(m),l[P].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let T=0,I=S.length;T<I;++T){let P=S[T],F=P.start,U=P.count;for(let k=F,G=Math.min(t.count,F+U);k<G;k+=3)_(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let M=new W,w=new W,b=new W,v=new W;function y(T){b.fromBufferAttribute(s,T),v.copy(b);let I=o[T];M.copy(I),M.sub(b.multiplyScalar(b.dot(I))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),w.crossVectors(v,I);let F=w.dot(l[T])<0?-1:1;a.setXYZW(T,M.x,M.y,M.z,F)}for(let T=0,I=i.count;T<I;++T)c[T]&&y(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new hn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,u=new W,f=new W;if(t)for(let h=0,d=t.count;h<d;h+=3){let g=t.getX(h+0),p=t.getX(h+1),x=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,p),a.fromBufferAttribute(e,x),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(p,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)vi.fromBufferAttribute(t,e),vi.normalize(),t.setXYZ(e,vi.x,vi.y,vi.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,g=0;for(let p=0,x=l.length;p<x;p++){o.isInterleavedBufferAttribute?d=l[p]*o.data.stride+o.offset:d=l[p]*u;for(let m=0;m<u;m++)h[g++]=c[d++]}return new hn(h,u,f)}if(this.index===null)return le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=t(h,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ql=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ld,this.updateRanges=[],this.version=0,this.uuid=Qs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=op(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=op(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function op(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Qs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Sn=new W,Ya=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?ih(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ha("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new hn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ha("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hm(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):um(t,this.data.array)}},Au=new W,Xg=new W,qg=new ue,li=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Au.subVectors(i,e).cross(Xg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Au),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||qg.getNormalMatrix(t),s=this.coplanarPoint(Au).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Yg=0,Kn=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=Qs(),this.name="",this.type="Material",this.blending=Zr,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vu,this.blendDst=Wu,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kl,this.stencilZFail=kl,this.stencilZPass=kl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){le(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){le(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new li().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new te().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new te().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Wr=class extends Kn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Rr,La=new W,Cr=new W,Ir=new W,Pr=new te,Da=new te,fm=new xe,ml=new W,Na=new W,gl=new W,lp=new te,Ru=new te,cp=new te,$a=class extends gn{constructor(t=new Wr){if(super(),this.isSprite=!0,this.type="Sprite",Rr===void 0){Rr=new Ve;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ql(e,5);Rr.setIndex([0,1,2,0,2,3]),Rr.setAttribute("position",new Ya(i,3,0,!1)),Rr.setAttribute("uv",new Ya(i,2,3,!1))}this.geometry=Rr,this.material=t,this.center=new te(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&oe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cr.setFromMatrixScale(this.matrixWorld),fm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ir.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cr.multiplyScalar(-Ir.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;xl(ml.set(-.5,-.5,0),Ir,a,Cr,s,r),xl(Na.set(.5,-.5,0),Ir,a,Cr,s,r),xl(gl.set(.5,.5,0),Ir,a,Cr,s,r),lp.set(0,0),Ru.set(1,0),cp.set(1,1);let o=t.ray.intersectTriangle(ml,Na,gl,!1,La);if(o===null&&(xl(Na.set(-.5,.5,0),Ir,a,Cr,s,r),Ru.set(0,1),o=t.ray.intersectTriangle(ml,gl,Na,!1,La),o===null))return;let l=t.ray.origin.distanceTo(La);l<t.near||l>t.far||e.push({distance:l,point:La.clone(),uv:Vr.getInterpolation(La,ml,Na,gl,lp,Ru,cp,new te),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function xl(n,t,e,i,s,r){Pr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Da.x=r*Pr.x-s*Pr.y,Da.y=s*Pr.x+r*Pr.y):Da.copy(Pr),n.copy(t),n.x+=Da.x,n.y+=Da.y,n.applyMatrix4(fm)}var Hi=new W,Cu=new W,_l=new W,vl=new W,Za=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Cu.copy(t).add(e).multiplyScalar(.5),_l.copy(e).sub(t).normalize(),vl.copy(this.origin).sub(Cu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(_l),o=vl.dot(this.direction),l=-vl.dot(_l),c=vl.lengthSq(),u=Math.abs(1-a*a),f,h,d,g;if(u>0)if(f=a*l-o,h=a*o-l,g=r*u,f>=0)if(h>=-g)if(h<=g){let p=1/u;f*=p,h*=p,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-g?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=g?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Cu).addScaledVector(_l,h),d}intersectSphere(t,e){if(t.radius<0)return null;Hi.subVectors(t.center,this.origin);let i=Hi.dot(this.direction),s=Hi.dot(Hi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-a.x,h=t.y-a.y,d=t.z-a.z,g=e.x-a.x,p=e.y-a.y,x=e.z-a.z,m=i.x-a.x,_=i.y-a.y,S=i.z-a.z,M=Math.abs(l),w=Math.abs(c),b=Math.abs(u),v,y,T,I,P,F,U,k,G,rt,K,ct;if(M>=w&&M>=b?(T=l,F=f,G=g,ct=m,l>=0?(v=c,y=u,I=h,P=d,U=p,k=x,rt=_,K=S):(v=u,y=c,I=d,P=h,U=x,k=p,rt=S,K=_)):w>=b?(T=c,F=h,G=p,ct=_,c>=0?(v=u,y=l,I=d,P=f,U=x,k=g,rt=S,K=m):(v=l,y=u,I=f,P=d,U=g,k=x,rt=m,K=S)):(T=u,F=d,G=x,ct=S,u>=0?(v=l,y=c,I=f,P=h,U=g,k=p,rt=m,K=_):(v=c,y=l,I=h,P=f,U=p,k=g,rt=_,K=m)),T===0)return null;let nt=v/T,lt=y/T,Tt=1/T,Ut=I-nt*F,ae=P-lt*F,ft=U-nt*G,X=k-lt*G,j=rt-nt*ct,Y=K-lt*ct,$=j*X-Y*ft,ot=Ut*Y-ae*j,At=ft*ae-X*Ut;if(s){if($<0||ot<0||At<0)return null}else if(($<0||ot<0||At<0)&&($>0||ot>0||At>0))return null;let bt=$+ot+At;if(bt===0)return null;let Ct=Tt*($*F+ot*G+At*ct);return(bt>0?Ct<0:Ct>0)?null:this.at(Ct/bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xn=class extends Kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},hp=new xe,Hs=new Za,yl=new Vi,up=new W,Ml=new W,bl=new W,Sl=new W,dp=new W,fp=new W,pp=new W,wl=new te,Tl=new te,El=new te,Iu=new Oe,Al=new Oe,mp=new W,Rl=new W,Ue=class extends gn{constructor(t=new Ve,e=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Al.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(Iu.fromBufferAttribute(a[c],e),o?Al.addScaledVector(Iu,f):Al.addScaledVector(Iu.sub(i),f))}i.add(Al)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yl.copy(i.boundingSphere),yl.applyMatrix4(r),Hs.copy(t.ray).recast(t.near),!(yl.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(yl,up)===null||Hs.origin.distanceToSquared(up)>(t.far-t.near)**2))&&(hp.copy(r).invert(),Hs.copy(t.ray).applyMatrix4(hp),!(i.boundingBox!==null&&Hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Hs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,p=h.length;g<p;g++){let x=h[g],m=a[x.materialIndex],_=Math.max(x.start,d.start),S=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let M=_,w=S;M<w;M+=3){let b=o.getX(M),v=o.getX(M+1),y=o.getX(M+2);s=Cl(this,m,t,i,c,u,f,b,v,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),p=Math.min(o.count,d.start+d.count);for(let x=g,m=p;x<m;x+=3){let _=o.getX(x),S=o.getX(x+1),M=o.getX(x+2);s=Cl(this,a,t,i,c,u,f,_,S,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,p=h.length;g<p;g++){let x=h[g],m=a[x.materialIndex],_=Math.max(x.start,d.start),S=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let M=_,w=S;M<w;M+=3){let b=M,v=M+1,y=M+2;s=Cl(this,m,t,i,c,u,f,b,v,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),p=Math.min(l.count,d.start+d.count);for(let x=g,m=p;x<m;x+=3){let _=x,S=x+1,M=x+2;s=Cl(this,a,t,i,c,u,f,_,S,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function $g(n,t,e,i,s,r,a,o){let l;if(t.side===fn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===fs,o),l===null)return null;Rl.copy(o),Rl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Rl);return c<e.near||c>e.far?null:{distance:c,point:Rl.clone(),object:n}}function Cl(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Ml),n.getVertexAttribute("position",l,bl),n.getVertexAttribute("position",c,Sl);let u=$g(n,t,e,i,Ml,bl,Sl,mp);if(u){let f=new W;Vr.getBarycoord(mp,Ml,bl,Sl,f),s&&(n.getVertexAttribute("uv",o,wl),n.getVertexAttribute("uv",l,Tl),n.getVertexAttribute("uv",c,El),u.uv=new te().addScaledVector(wl,f.x).addScaledVector(Tl,f.y).addScaledVector(El,f.z)),r&&(n.getVertexAttribute("uv1",o,wl),n.getVertexAttribute("uv1",l,Tl),n.getVertexAttribute("uv1",c,El),u.uv1=new te().addScaledVector(wl,f.x).addScaledVector(Tl,f.y).addScaledVector(El,f.z)),a&&(n.getVertexAttribute("normal",o,dp),n.getVertexAttribute("normal",l,fp),n.getVertexAttribute("normal",c,pp),u.normal=new W().addScaledVector(dp,f.x).addScaledVector(fp,f.y).addScaledVector(pp,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new W,materialIndex:0};Vr.getNormal(Ml,bl,Sl,h.normal),u.face=h,u.barycoord=f}return u}var Ja=class extends En{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Ye,u=Ye,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ka=class extends hn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Lr=new xe,gp=new xe,Il=[],xp=new Ei,Zg=new xe,Ua=new Ue,Fa=new Vi,Ai=class extends Ue{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ka(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Zg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Lr),xp.copy(t.boundingBox).applyMatrix4(Lr),this.boundingBox.union(xp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Lr),Fa.copy(t.boundingSphere).applyMatrix4(Lr),this.boundingSphere.union(Fa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ua.geometry=this.geometry,Ua.material=this.material,Ua.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fa.copy(this.boundingSphere),Fa.applyMatrix4(i),t.ray.intersectsSphere(Fa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Lr),gp.multiplyMatrices(i,Lr),Ua.matrixWorld=gp,Ua.raycast(t,Il);for(let a=0,o=Il.length;a<o;a++){let l=Il[a];l.instanceId=r,l.object=this,e.push(l)}Il.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ka(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ja(new Float32Array(s*this.count),s,this.count,bc,Vn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Gs=new Vi,Jg=new te(.5,.5),Pl=new W,cs=class{constructor(t=new li,e=new li,i=new li,s=new li,r=new li,a=new li){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Jn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],g=r[8],p=r[9],x=r[10],m=r[11],_=r[12],S=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-a,d-u,m-g,w-_).normalize(),s[1].setComponents(c+a,d+u,m+g,w+_).normalize(),s[2].setComponents(c+o,d+f,m+p,w+S).normalize(),s[3].setComponents(c-o,d-f,m-p,w-S).normalize(),i)s[4].setComponents(l,h,x,M).normalize(),s[5].setComponents(c-l,d-h,m-x,w-M).normalize();else if(s[4].setComponents(c-l,d-h,m-x,w-M).normalize(),e===Jn)s[5].setComponents(c+l,d+h,m+x,w+M).normalize();else if(e===kr)s[5].setComponents(l,h,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(t){Gs.center.set(0,0,0);let e=Jg.distanceTo(t.center);return Gs.radius=.7071067811865476+e,Gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Pl.x=s.normal.x>0?t.max.x:t.min.x,Pl.y=s.normal.y>0?t.max.y:t.min.y,Pl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Pl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_p=new xe,tc=class n{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];_p.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new cs),i[s].setFromProjectionMatrix(_p,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new cs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Xr=class extends Kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vp=new xe,Fu=new Za,Ll=new Vi,Dl=new W,Ws=class extends gn{constructor(t=new Ve,e=new Xr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ll.copy(i.boundingSphere),Ll.applyMatrix4(s),Ll.radius+=r,t.ray.intersectsSphere(Ll)===!1)return;vp.copy(s).invert(),Fu.copy(t.ray).applyMatrix4(vp);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=h,p=d;g<p;g++){let x=c.getX(g);Dl.fromBufferAttribute(f,x),yp(Dl,x,l,s,t,e,this)}}else{let h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=h,p=d;g<p;g++)Dl.fromBufferAttribute(f,g),yp(Dl,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function yp(n,t,e,i,s,r,a){let o=Fu.distanceSqToPoint(n);if(o<e){let l=new W;Fu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ja=class extends En{constructor(t=[],e=Yi,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wi=class extends En{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xi=class extends En{constructor(t,e,i=ci,s,r,a,o=Ye,l=Ye,c,u=wi,f=1){if(u!==wi&&u!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Qa=class extends Xi{constructor(t,e=ci,i=Yi,s,r,a=Ye,o=Ye,l,c=wi){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},to=class extends En{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Je=class n extends Ve{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(u,3)),this.setAttribute("uv",new ye(f,2));function g(p,x,m,_,S,M,w,b,v,y,T){let I=M/v,P=w/y,F=M/2,U=w/2,k=b/2,G=v+1,rt=y+1,K=0,ct=0,nt=new W;for(let lt=0;lt<rt;lt++){let Tt=lt*P-U;for(let Ut=0;Ut<G;Ut++){let ae=Ut*I-F;nt[p]=ae*_,nt[x]=Tt*S,nt[m]=k,c.push(nt.x,nt.y,nt.z),nt[p]=0,nt[x]=0,nt[m]=b>0?1:-1,u.push(nt.x,nt.y,nt.z),f.push(Ut/v),f.push(1-lt/y),K+=1}}for(let lt=0;lt<y;lt++)for(let Tt=0;Tt<v;Tt++){let Ut=h+Tt+G*lt,ae=h+Tt+G*(lt+1),ft=h+(Tt+1)+G*(lt+1),X=h+(Tt+1)+G*lt;l.push(Ut,ae,X),l.push(ae,ft,X),ct+=6}o.addGroup(d,ct,T),d+=ct,h+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Xs=class n extends Ve{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new W,u=new te;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){let d=i+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ye(a,3)),this.setAttribute("normal",new ye(o,3)),this.setAttribute("uv",new ye(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},jn=class n extends Ve{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],g=0,p=[],x=i/2,m=0;_(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new ye(f,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(d,2));function _(){let M=new W,w=new W,b=0,v=(e-t)/i;for(let y=0;y<=r;y++){let T=[],I=y/r,P=I*(e-t)+t;for(let F=0;F<=s;F++){let U=F/s,k=U*l+o,G=Math.sin(k),rt=Math.cos(k);w.x=P*G,w.y=-I*i+x,w.z=P*rt,f.push(w.x,w.y,w.z),M.set(G,v,rt).normalize(),h.push(M.x,M.y,M.z),d.push(U,1-I),T.push(g++)}p.push(T)}for(let y=0;y<s;y++)for(let T=0;T<r;T++){let I=p[T][y],P=p[T+1][y],F=p[T+1][y+1],U=p[T][y+1];(t>0||T!==0)&&(u.push(I,P,U),b+=3),(e>0||T!==r-1)&&(u.push(P,F,U),b+=3)}c.addGroup(m,b,0),m+=b}function S(M){let w=g,b=new te,v=new W,y=0,T=M===!0?t:e,I=M===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,x*I,0),h.push(0,I,0),d.push(.5,.5),g++;let P=g;for(let F=0;F<=s;F++){let k=F/s*l+o,G=Math.cos(k),rt=Math.sin(k);v.x=T*rt,v.y=x*I,v.z=T*G,f.push(v.x,v.y,v.z),h.push(0,I,0),b.x=G*.5+.5,b.y=rt*.5*I+.5,d.push(b.x,b.y),g++}for(let F=0;F<s;F++){let U=w+F,k=P+F;M===!0?u.push(k,k+1,U):u.push(k+1,k,U),y+=3}c.addGroup(m,y,M===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qr=class n extends jn{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ec=class n extends Ve{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new ye(r,3)),this.setAttribute("normal",new ye(r.slice(),3)),this.setAttribute("uv",new ye(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let S=new W,M=new W,w=new W;for(let b=0;b<e.length;b+=3)d(e[b+0],S),d(e[b+1],M),d(e[b+2],w),l(S,M,w,_)}function l(_,S,M,w){let b=w+1,v=[];for(let y=0;y<=b;y++){v[y]=[];let T=_.clone().lerp(M,y/b),I=S.clone().lerp(M,y/b),P=b-y;for(let F=0;F<=P;F++)F===0&&y===b?v[y][F]=T:v[y][F]=T.clone().lerp(I,F/P)}for(let y=0;y<b;y++)for(let T=0;T<2*(b-y)-1;T++){let I=Math.floor(T/2);T%2===0?(h(v[y][I+1]),h(v[y+1][I]),h(v[y][I])):(h(v[y][I+1]),h(v[y+1][I+1]),h(v[y+1][I]))}}function c(_){let S=new W;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(_),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function u(){let _=new W;for(let S=0;S<r.length;S+=3){_.x=r[S+0],_.y=r[S+1],_.z=r[S+2];let M=x(_)/2/Math.PI+.5,w=m(_)/Math.PI+.5;a.push(M,1-w)}g(),f()}function f(){for(let _=0;_<a.length;_+=6){let S=a[_+0],M=a[_+2],w=a[_+4],b=Math.max(S,M,w),v=Math.min(S,M,w);b>.9&&v<.1&&(S<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function d(_,S){let M=_*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function g(){let _=new W,S=new W,M=new W,w=new W,b=new te,v=new te,y=new te;for(let T=0,I=0;T<r.length;T+=9,I+=6){_.set(r[T+0],r[T+1],r[T+2]),S.set(r[T+3],r[T+4],r[T+5]),M.set(r[T+6],r[T+7],r[T+8]),b.set(a[I+0],a[I+1]),v.set(a[I+2],a[I+3]),y.set(a[I+4],a[I+5]),w.copy(_).add(S).add(M).divideScalar(3);let P=x(w);p(b,I+0,_,P),p(v,I+2,S,P),p(y,I+4,M,P)}}function p(_,S,M,w){w<0&&_.x===1&&(a[S]=_.x-1),M.x===0&&M.z===0&&(a[S]=w/2/Math.PI+.5)}function x(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var qs=class n extends ec{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},eo=class n extends Ve{constructor(t=[new te(0,-.5),new te(.5,0),new te(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=we(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,f=new W,h=new te,d=new W,g=new W,p=new W,x=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:x=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-x,d.z=m*0,p.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:p.normalize(),l.push(p.x,p.y,p.z);break;default:x=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-x,d.z=m*0,g.copy(d),d.x+=p.x,d.y+=p.y,d.z+=p.z,d.normalize(),l.push(d.x,d.y,d.z),p.copy(g)}for(let _=0;_<=e;_++){let S=i+_*u*s,M=Math.sin(S),w=Math.cos(S);for(let b=0;b<=t.length-1;b++){f.x=t[b].x*M,f.y=t[b].y,f.z=t[b].x*w,a.push(f.x,f.y,f.z),h.x=_/e,h.y=b/(t.length-1),o.push(h.x,h.y);let v=l[3*b+0]*M,y=l[3*b+1],T=l[3*b+0]*w;c.push(v,y,T)}}for(let _=0;_<e;_++)for(let S=0;S<t.length-1;S++){let M=S+_*t.length,w=M,b=M+t.length,v=M+t.length+1,y=M+1;r.push(w,b,y),r.push(v,y,b)}this.setIndex(r),this.setAttribute("position",new ye(a,3)),this.setAttribute("uv",new ye(o,2)),this.setAttribute("normal",new ye(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var _n=class n extends Ve{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,f=t/o,h=e/l,d=[],g=[],p=[],x=[];for(let m=0;m<u;m++){let _=m*h-a;for(let S=0;S<c;S++){let M=S*f-r;g.push(M,-_,0),p.push(0,0,1),x.push(S/o),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let S=_+c*m,M=_+c*(m+1),w=_+1+c*(m+1),b=_+1+c*m;d.push(S,M,b),d.push(M,w,b)}this.setIndex(d),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(p,3)),this.setAttribute("uv",new ye(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ys=class n extends Ve{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],u=[],f=t,h=(e-t)/s,d=new W,g=new te;for(let p=0;p<=s;p++){for(let x=0;x<=i;x++){let m=r+x/i*a;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,u.push(g.x,g.y)}f+=h}for(let p=0;p<s;p++){let x=p*(i+1);for(let m=0;m<i;m++){let _=m+x,S=_,M=_+i+1,w=_+i+2,b=_+1;o.push(S,M,b),o.push(M,w,b)}}this.setIndex(o),this.setAttribute("position",new ye(l,3)),this.setAttribute("normal",new ye(c,3)),this.setAttribute("uv",new ye(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var qi=class n extends Ve{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new W,h=new W,d=[],g=[],p=[],x=[];for(let m=0;m<=i;m++){let _=[],S=m/i,M=a+S*o,w=t*Math.cos(M),b=Math.sqrt(t*t-w*w),v=0;m===0&&a===0?v=.5/e:m===i&&l===Math.PI&&(v=-.5/e);for(let y=0;y<=e;y++){let T=y/e,I=s+T*r;f.x=-b*Math.cos(I),f.y=w,f.z=b*Math.sin(I),g.push(f.x,f.y,f.z),h.copy(f).normalize(),p.push(h.x,h.y,h.z),x.push(T+v,1-S),_.push(c++)}u.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){let S=u[m][_+1],M=u[m][_],w=u[m+1][_],b=u[m+1][_+1];(m!==0||a>0)&&d.push(S,M,b),(m!==i-1||l<Math.PI)&&d.push(M,w,b)}this.setIndex(d),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(p,3)),this.setAttribute("uv",new ye(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var no=class n extends Ve{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],f=[],h=new W,d=new W,g=new W;for(let p=0;p<=i;p++){let x=a+p/i*o;for(let m=0;m<=s;m++){let _=m/s*r;d.x=(t+e*Math.cos(x))*Math.cos(_),d.y=(t+e*Math.cos(x))*Math.sin(_),d.z=e*Math.sin(x),c.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),g.subVectors(d,h).normalize(),u.push(g.x,g.y,g.z),f.push(m/s),f.push(p/i)}}for(let p=1;p<=i;p++)for(let x=1;x<=s;x++){let m=(s+1)*p+x-1,_=(s+1)*(p-1)+x-1,S=(s+1)*(p-1)+x,M=(s+1)*p+x;l.push(m,_,M),l.push(_,S,M)}this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(u,3)),this.setAttribute("uv",new ye(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function tr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Mp(s))s.isRenderTargetTexture?(le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Mp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function vn(n){let t={};for(let e=0;e<n.length;e++){let i=tr(n[e]);for(let s in i)t[s]=i[s]}return t}function Mp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Kg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function hd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}var pm={clone:tr,merge:vn},jg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends Kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jg,this.fragmentShader=Qg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=tr(t.uniforms),this.uniformsGroups=Kg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ee().setHex(s.value);break;case"v2":this.uniforms[i].value=new te().fromArray(s.value);break;case"v3":this.uniforms[i].value=new W().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Oe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ue().fromArray(s.value);break;case"m4":this.uniforms[i].value=new xe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},nc=class extends Ln{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},io=class extends Kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kr,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var so=class extends Kn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ee(16777215),this.specular=new ee(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kr,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=fo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var sn=class extends Kn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kr,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=fo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ic=class extends Kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},sc=class extends Kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Dr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Nl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var hs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rc=class extends hs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Du,endingEnd:Du}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nu:r=t,o=2*e-i;break;case Uu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Nu:a=t,l=2*i-e;break;case Uu:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),p=g*g,x=p*g,m=-h*x+2*h*p-h*g,_=(1+h)*x+(-1.5-2*h)*p+(-.5+h)*g+1,S=(-1-d)*x+(1.5+d)*p+.5*g,M=d*x-d*p;for(let w=0;w!==o;++w)r[w]=m*a[u+w]+_*a[c+w]+S*a[l+w]+M*a[f+w];return r}},ac=class extends hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},oc=class extends hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},lc=class extends hs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let g=(i-e)/(s-e),p=1-g;for(let x=0;x!==o;++x)r[x]=a[c+x]*p+a[l+x]*g;return r}let h=o*2,d=t-1;for(let g=0;g!==o;++g){let p=a[c+g],x=a[l+g],m=d*h+g*2,_=f[m],S=f[m+1],M=t*h+g*2,w=u[M],b=u[M+1],v=ex(i,e,_,w,s);r[g]=mm(v,p,S,b,x)}return r}};function mm(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function tx(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function ex(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=mm(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=tx(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Gn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Dr(e,this.TimeBufferType),this.values=Dr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Dr(t.times,Array),values:Dr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Nl(t.settings)&&(i.settings={inTangents:Dr(t.settings.inTangents,Array),outTangents:Dr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new lc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Oa:e=this.InterpolantFactoryMethodDiscrete;break;case $l:e=this.InterpolantFactoryMethodLinear;break;case Bl:e=this.InterpolantFactoryMethodSmooth;break;case Lu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return le("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oa;case this.InterpolantFactoryMethodLinear:return $l;case this.InterpolantFactoryMethodSmooth:return Bl;case this.InterpolantFactoryMethodBezier:return Lu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Nl(this.settings)&&(bp(this.settings.inTangents,t),bp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Nl(this.settings)&&(Sp(this.settings.inTangents,t),Sp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(oe("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(oe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){oe("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){oe("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Cg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){oe("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Bl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,h=f-i,d=f+i;for(let g=0;g!==i;++g){let p=e[f+g];if(p!==e[h+g]||p!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,h=a*i;for(let d=0;d!==i;++d)e[h+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Nl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Sp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=$l;var us=class extends Gn{constructor(t,e,i){super(t,e,i)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Oa;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}};cc.prototype.ValueTypeName="color";var hc=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}};hc.prototype.ValueTypeName="number";var uc=class extends hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)dn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ro=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new uc(this.times,this.values,this.getValueSize(),t)}};ro.prototype.ValueTypeName="quaternion";ro.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Gn{constructor(t,e,i){super(t,e,i)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Oa;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}};dc.prototype.ValueTypeName="vector";var fc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gm=new fc,pc=class{constructor(t){this.manager=t!==void 0?t:gm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};pc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ao=class extends gn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},oo=class extends ao{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Pu=new xe,wp=new W,Tp=new W,mc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cs,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;wp.setFromMatrixPosition(t.matrixWorld),e.position.copy(wp),Tp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Tp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Pu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Pu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===kr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Pu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ul=new W,Fl=new dn,yi=new W,lo=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ul,Fl,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ul,Fl,yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ul,Fl,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ul,Fl,yi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ls=new W,Ep=new te,Ap=new te,wn=class extends lo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ou*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zl*2*Math.atan(Math.tan(ou*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ls.x,ls.y).multiplyScalar(-t/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ls.x,ls.y).multiplyScalar(-t/ls.z)}getViewSize(t,e){return this.getViewBounds(t,Ep,Ap),e.subVectors(Ap,Ep)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ou*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var co=class extends lo{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ou=class extends mc{constructor(){super(new co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ho=class extends ao{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new Ou}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Nr=-90,Ur=1,Yr=class extends gn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wn(Nr,Ur,t,e);s.layers=this.layers,this.add(s);let r=new wn(Nr,Ur,t,e);r.layers=this.layers,this.add(r);let a=new wn(Nr,Ur,t,e);a.layers=this.layers,this.add(a);let o=new wn(Nr,Ur,t,e);o.layers=this.layers,this.add(o);let l=new wn(Nr,Ur,t,e);l.layers=this.layers,this.add(l);let c=new wn(Nr,Ur,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===kr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let p=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=p,t.setRenderTarget(i,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},gc=class extends wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ud="\\[\\]\\.:\\/",nx=new RegExp("["+ud+"]","g"),dd="[^"+ud+"]",ix="[^"+ud.replace("\\.","")+"]",sx=/((?:WC+[\/:])*)/.source.replace("WC",dd),rx=/(WCOD+)?/.source.replace("WCOD",ix),ax=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dd),ox=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dd),lx=new RegExp("^"+sx+rx+ax+ox+"$"),cx=["material","materials","bones","map"],Ol=["__proto__","constructor","prototype"],Bu=class{constructor(t,e,i){let s=i||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ke=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nx,"")}static parseTrackName(t){let e=lx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);cx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){le("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ol.includes(i)||Ol.includes(e.objectIndex)||Ol.includes(s)||Ol.includes(r)){oe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;oe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){oe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=Bu;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fb=new Float32Array(1);var _d=class _d{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};_d.prototype.isMatrix2=!0;var ku=_d;function fd(n,t,e,i){let s=hx(i);switch(e){case id:return n*t;case bc:return n*t/s.components*s.byteLength;case Sc:return n*t/s.components*s.byteLength;case ms:return n*t*2/s.components*s.byteLength;case wc:return n*t*2/s.components*s.byteLength;case sd:return n*t*3/s.components*s.byteLength;case ui:return n*t*4/s.components*s.byteLength;case Tc:return n*t*4/s.components*s.byteLength;case xo:case _o:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case vo:case yo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ac:case Cc:return Math.max(n,16)*Math.max(t,8)/4;case Ec:case Rc:return Math.max(n,8)*Math.max(t,8)/2;case Ic:case Pc:case Dc:case Nc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Lc:case Mo:case Uc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Bc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case kc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case zc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Wc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case qc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Yc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case $c:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Zc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Jc:case Kc:case jc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Qc:case th:return Math.ceil(n/4)*Math.ceil(t/4)*8;case bo:case eh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hx(n){switch(n){case Dn:case Qu:return{byteLength:1,components:1};case Jr:case td:case hi:return{byteLength:2,components:1};case yc:case Mc:return{byteLength:2,components:4};case ci:case vc:case Vn:return{byteLength:4,components:1};case ed:case nd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Bm(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function dx(n){let t=new WeakMap;function e(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,u,f),l.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=n.HALF_FLOAT;else if(u instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let f=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let g=1;g<h.length;g++){let p=h[d],x=h[g];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,h[d]=x)}h.length=d+1;for(let g=0,p=h.length;g<p;g++){let x=h[g];n.bufferSubData(u,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var fx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,px=`#ifdef USE_ALPHAHASH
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
#endif`,mx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_x=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vx=`#ifdef USE_AOMAP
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
#endif`,yx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mx=`#ifdef USE_BATCHING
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
#endif`,bx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ex=`#ifdef USE_IRIDESCENCE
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
#endif`,Ax=`#ifdef USE_BUMPMAP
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
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fx=`#define PI 3.141592653589793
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
} // validated`,Ox=`vec3 transformedNormal = objectNormal;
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
#endif`,Bx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wx=`#ifdef USE_ENVMAP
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
#endif`,Xx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qx=`#ifdef USE_ENVMAP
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
#endif`,Yx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$x=`#ifdef USE_ENVMAP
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
#endif`,Zx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qx=`#ifdef USE_GRADIENTMAP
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
}`,t_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,s_=`#ifdef USE_ANISOTROPY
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
#endif`,r_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c_=`PhysicalMaterial material;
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
#endif`,h_=`uniform sampler2D dfgLUT;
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
}`,u_=`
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
#endif`,d_=`#if defined( RE_IndirectDiffuse )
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
#endif`,f_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,m_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,__=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b_=`#if defined( USE_POINTS_UV )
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
#endif`,S_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E_=`#if defined( USE_MORPHCOLORS )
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
#endif`,A_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R_=`#ifdef USE_MORPHTARGETS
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
#endif`,C_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,U_=`#ifdef USE_NORMALMAP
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
#endif`,F_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K_=`float getShadowMask() {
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
}`,j_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q_=`#ifdef USE_SKINNING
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
#endif`,tv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ev=`#ifdef USE_SKINNING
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
#endif`,nv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,av=`#ifdef USE_TRANSMISSION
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
#endif`,ov=`#ifdef USE_TRANSMISSION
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
#endif`,lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fv=`uniform sampler2D t2D;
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
}`,pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mv=`uniform float backgroundBlurriness;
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
}`,gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_v=`#include <common>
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
}`,vv=`#if DEPTH_PACKING == 3200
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
}`,yv=`#define DISTANCE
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
}`,Mv=`#define DISTANCE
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
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wv=`uniform float scale;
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
}`,Tv=`uniform vec3 diffuse;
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
}`,Ev=`#include <common>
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
}`,Av=`uniform vec3 diffuse;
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
}`,Rv=`#define LAMBERT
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
}`,Cv=`#define LAMBERT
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
}`,Iv=`#define MATCAP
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
}`,Pv=`#define MATCAP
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
}`,Lv=`#define NORMAL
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
}`,Dv=`#define NORMAL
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
}`,Nv=`#define PHONG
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
}`,Uv=`#define PHONG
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
}`,Fv=`#define STANDARD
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
}`,Ov=`#define STANDARD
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
}`,Bv=`#define TOON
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
}`,kv=`#define TOON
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
}`,zv=`uniform float size;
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
}`,Hv=`uniform vec3 diffuse;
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
}`,Gv=`#include <common>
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
}`,Vv=`uniform vec3 color;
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
}`,Wv=`uniform float rotation;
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
}`,Xv=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:fx,alphahash_pars_fragment:px,alphamap_fragment:mx,alphamap_pars_fragment:gx,alphatest_fragment:xx,alphatest_pars_fragment:_x,aomap_fragment:vx,aomap_pars_fragment:yx,batching_pars_vertex:Mx,batching_vertex:bx,begin_vertex:Sx,beginnormal_vertex:wx,bsdfs:Tx,iridescence_fragment:Ex,bumpmap_pars_fragment:Ax,clipping_planes_fragment:Rx,clipping_planes_pars_fragment:Cx,clipping_planes_pars_vertex:Ix,clipping_planes_vertex:Px,color_fragment:Lx,color_pars_fragment:Dx,color_pars_vertex:Nx,color_vertex:Ux,common:Fx,defaultnormal_vertex:Ox,displacementmap_pars_vertex:Bx,displacementmap_vertex:kx,emissivemap_fragment:zx,emissivemap_pars_fragment:Hx,colorspace_fragment:Gx,colorspace_pars_fragment:Vx,envmap_fragment:Wx,envmap_common_pars_fragment:Xx,envmap_pars_fragment:qx,envmap_pars_vertex:Yx,envmap_physical_pars_fragment:s_,envmap_vertex:$x,fog_vertex:Zx,fog_pars_vertex:Jx,fog_fragment:Kx,fog_pars_fragment:jx,gradientmap_pars_fragment:Qx,lightmap_pars_fragment:t_,lights_lambert_fragment:e_,lights_lambert_pars_fragment:n_,lights_pars_begin:i_,lights_toon_fragment:r_,lights_toon_pars_fragment:a_,lights_phong_fragment:o_,lights_phong_pars_fragment:l_,lights_physical_fragment:c_,lights_physical_pars_fragment:h_,lights_fragment_begin:u_,lights_fragment_maps:d_,lights_fragment_end:f_,lightprobes_pars_fragment:p_,logdepthbuf_fragment:m_,logdepthbuf_pars_fragment:g_,logdepthbuf_pars_vertex:x_,logdepthbuf_vertex:__,map_fragment:v_,map_pars_fragment:y_,map_particle_fragment:M_,map_particle_pars_fragment:b_,metalnessmap_fragment:S_,metalnessmap_pars_fragment:w_,morphinstance_vertex:T_,morphcolor_vertex:E_,morphnormal_vertex:A_,morphtarget_pars_vertex:R_,morphtarget_vertex:C_,normal_fragment_begin:I_,normal_fragment_maps:P_,normal_pars_fragment:L_,normal_pars_vertex:D_,normal_vertex:N_,normalmap_pars_fragment:U_,clearcoat_normal_fragment_begin:F_,clearcoat_normal_fragment_maps:O_,clearcoat_pars_fragment:B_,iridescence_pars_fragment:k_,opaque_fragment:z_,packing:H_,premultiplied_alpha_fragment:G_,project_vertex:V_,dithering_fragment:W_,dithering_pars_fragment:X_,roughnessmap_fragment:q_,roughnessmap_pars_fragment:Y_,shadowmap_pars_fragment:$_,shadowmap_pars_vertex:Z_,shadowmap_vertex:J_,shadowmask_pars_fragment:K_,skinbase_vertex:j_,skinning_pars_vertex:Q_,skinning_vertex:tv,skinnormal_vertex:ev,specularmap_fragment:nv,specularmap_pars_fragment:iv,tonemapping_fragment:sv,tonemapping_pars_fragment:rv,transmission_fragment:av,transmission_pars_fragment:ov,uv_pars_fragment:lv,uv_pars_vertex:cv,uv_vertex:hv,worldpos_vertex:uv,background_vert:dv,background_frag:fv,backgroundCube_vert:pv,backgroundCube_frag:mv,cube_vert:gv,cube_frag:xv,depth_vert:_v,depth_frag:vv,distance_vert:yv,distance_frag:Mv,equirect_vert:bv,equirect_frag:Sv,linedashed_vert:wv,linedashed_frag:Tv,meshbasic_vert:Ev,meshbasic_frag:Av,meshlambert_vert:Rv,meshlambert_frag:Cv,meshmatcap_vert:Iv,meshmatcap_frag:Pv,meshnormal_vert:Lv,meshnormal_frag:Dv,meshphong_vert:Nv,meshphong_frag:Uv,meshphysical_vert:Fv,meshphysical_frag:Ov,meshtoon_vert:Bv,meshtoon_frag:kv,points_vert:zv,points_frag:Hv,shadow_vert:Gv,shadow_frag:Vv,sprite_vert:Wv,sprite_frag:Xv},Eo=class extends zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ja(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Je(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:Zs});r.uniforms.tEquirect.value=e;let a=new Ue(s,r),o=e.minFilter;return e.minFilter===Ks&&(e.minFilter=Tn),new Yr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},ah=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Yr(1,10,null),this._boxMesh=new Ue(new Je(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Yi||t.mapping===ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=_m(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xm(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_m(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function oh(n,t,e){return new Eo(n,{minFilter:Ks,generateMipmaps:t,type:hi,colorSpace:Ba,depthBuffer:e})}function ta(n,t,e){return new Ln({name:n,uniforms:t,vertexShader:Me.cube_vert,fragmentShader:e,side:fn,blending:Zs,depthTest:!1,depthWrite:!1})}function xm(n){return ta(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _m(n){return ta(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var qv=256,vm=256,Yv=512,Md=class{constructor(t){this._cubeMapGenerator=new ah(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(nh(6/r),16),qv),o=Math.min(2*a,vm),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=oh(a,!1,!1),i.texture.minFilter=Tn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=$v());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Yi||t.mapping===ps?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(nh(s),vm),Yv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=oh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function $v(){return ta("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var kt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},Pi={basic:{uniforms:vn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:vn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:vn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:vn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:vn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new ee(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:vn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:vn([kt.points,kt.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:vn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:vn([kt.common,kt.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:vn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:vn([kt.sprite,kt.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distance:{uniforms:vn([kt.common,kt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distance_vert,fragmentShader:Me.distance_frag},shadow:{uniforms:vn([kt.lights,kt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};Pi.physical={uniforms:vn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};var sh={r:0,b:0,g:0},Zv=new xe,km=new ue;km.set(-1,0,0,0,1,0,0,0,1);function Jv(n,t,e,i,s,r){let a=new ee(0),o=s===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,g=null;function p(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let v=b.mapping;(v===Yi||v===ps||v===mo||v===go)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=x(w):b=t.get(b)}return b}function x(w){let b=w.background,v=d.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(w,v));let y=w.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==y){let T=b.image;if(!(T&&(b.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;g===null&&(g=new Md(n)),v.renderTarget=g.fromTexture(b,y,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=y}return v.renderTarget.texture}function m(w){let b=!1,v=p(w);v===null?S(a,o):v&&v.isColor&&(S(v,1),b=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(w,b){let v=p(b);v&&v.isCubeTexture?(c===void 0&&(c=new Ue(new Je(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:tr(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,T,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Zv.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(km),c.material.toneMapped=Ee.getTransfer(v.colorSpace)!==De,(u!==v||f!==v.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,h=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ue(new _n(2,2),new Ln({name:"BackgroundMaterial",uniforms:tr(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Ee.getTransfer(v.colorSpace)!==De,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,h=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function S(w,b){w.getRGB(sh,hd(n)),e.buffers.color.setClear(sh.r,sh.g,sh.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,S(a,o)},render:m,addToRenderList:_,dispose:M}}function Kv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(P,F,U,k,G){let rt=!1,K=f(P,k,U,F);r!==K&&(r=K,c(r.object)),rt=d(P,k,U,G),rt&&g(P,k,U,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),(rt||a)&&(a=!1,M(P,F,U,k),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function u(P){return n.deleteVertexArray(P)}function f(P,F,U,k){let G=k.wireframe===!0,rt=i[F.id];rt===void 0&&(rt={},i[F.id]=rt);let K=P.isInstancedMesh===!0?P.id:0,ct=rt[K];ct===void 0&&(ct={},rt[K]=ct);let nt=ct[U.id];nt===void 0&&(nt={},ct[U.id]=nt);let lt=nt[G];return lt===void 0&&(lt=h(l()),nt[G]=lt),lt}function h(P){let F=[],U=[],k=[];for(let G=0;G<e;G++)F[G]=0,U[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:U,attributeDivisors:k,object:P,attributes:{},index:null}}function d(P,F,U,k){let G=r.attributes,rt=F.attributes,K=0,ct=U.getAttributes();for(let nt in ct)if(ct[nt].location>=0){let Tt=G[nt],Ut=rt[nt];if(Ut===void 0&&(nt==="instanceMatrix"&&P.instanceMatrix&&(Ut=P.instanceMatrix),nt==="instanceColor"&&P.instanceColor&&(Ut=P.instanceColor)),Tt===void 0||Tt.attribute!==Ut||Ut&&Tt.data!==Ut.data)return!0;K++}return r.attributesNum!==K||r.index!==k}function g(P,F,U,k){let G={},rt=F.attributes,K=0,ct=U.getAttributes();for(let nt in ct)if(ct[nt].location>=0){let Tt=rt[nt];Tt===void 0&&(nt==="instanceMatrix"&&P.instanceMatrix&&(Tt=P.instanceMatrix),nt==="instanceColor"&&P.instanceColor&&(Tt=P.instanceColor));let Ut={};Ut.attribute=Tt,Tt&&Tt.data&&(Ut.data=Tt.data),G[nt]=Ut,K++}r.attributes=G,r.attributesNum=K,r.index=k}function p(){let P=r.newAttributes;for(let F=0,U=P.length;F<U;F++)P[F]=0}function x(P){m(P,0)}function m(P,F){let U=r.newAttributes,k=r.enabledAttributes,G=r.attributeDivisors;U[P]=1,k[P]===0&&(n.enableVertexAttribArray(P),k[P]=1),G[P]!==F&&(n.vertexAttribDivisor(P,F),G[P]=F)}function _(){let P=r.newAttributes,F=r.enabledAttributes;for(let U=0,k=F.length;U<k;U++)F[U]!==P[U]&&(n.disableVertexAttribArray(U),F[U]=0)}function S(P,F,U,k,G,rt,K){K===!0?n.vertexAttribIPointer(P,F,U,G,rt):n.vertexAttribPointer(P,F,U,k,G,rt)}function M(P,F,U,k){p();let G=k.attributes,rt=U.getAttributes(),K=F.defaultAttributeValues;for(let ct in rt){let nt=rt[ct];if(nt.location>=0){let lt=G[ct];if(lt===void 0&&(ct==="instanceMatrix"&&P.instanceMatrix&&(lt=P.instanceMatrix),ct==="instanceColor"&&P.instanceColor&&(lt=P.instanceColor)),lt!==void 0){let Tt=lt.normalized,Ut=lt.itemSize,ae=t.get(lt);if(ae===void 0)continue;let ft=ae.buffer,X=ae.type,j=ae.bytesPerElement,Y=X===n.INT||X===n.UNSIGNED_INT||lt.gpuType===vc;if(lt.isInterleavedBufferAttribute){let $=lt.data,ot=$.isInterleavedBuffer===!0?$.stride:$.itemSize,At=lt.offset;if($.isInstancedInterleavedBuffer||$.isInstancedBufferAttribute){for(let bt=0;bt<nt.locationSize;bt++)m(nt.location+bt,$.meshPerAttribute);P.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let bt=0;bt<nt.locationSize;bt++)x(nt.location+bt);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let bt=0;bt<nt.locationSize;bt++)S(nt.location+bt,Ut/nt.locationSize,X,Tt,ot*j,(At+Ut/nt.locationSize*bt)*j,Y)}else{if(lt.isInstancedBufferAttribute){for(let $=0;$<nt.locationSize;$++)m(nt.location+$,lt.meshPerAttribute);P.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let $=0;$<nt.locationSize;$++)x(nt.location+$);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let $=0;$<nt.locationSize;$++)S(nt.location+$,Ut/nt.locationSize,X,Tt,Ut*j,Ut/nt.locationSize*$*j,Y)}}else if(K!==void 0){let Tt=K[ct];if(Tt!==void 0)switch(Tt.length){case 2:n.vertexAttrib2fv(nt.location,Tt);break;case 3:n.vertexAttrib3fv(nt.location,Tt);break;case 4:n.vertexAttrib4fv(nt.location,Tt);break;default:n.vertexAttrib1fv(nt.location,Tt)}}}}_()}function w(){T();for(let P in i){let F=i[P];for(let U in F){let k=F[U];for(let G in k){let rt=k[G];for(let K in rt)u(rt[K].object),delete rt[K];delete k[G]}}delete i[P]}}function b(P){if(i[P.id]===void 0)return;let F=i[P.id];for(let U in F){let k=F[U];for(let G in k){let rt=k[G];for(let K in rt)u(rt[K].object),delete rt[K];delete k[G]}}delete i[P.id]}function v(P){for(let F in i){let U=i[F];for(let k in U){let G=U[k];if(G[P.id]===void 0)continue;let rt=G[P.id];for(let K in rt)u(rt[K].object),delete rt[K];delete G[P.id]}}}function y(P){for(let F in i){let U=i[F],k=P.isInstancedMesh===!0?P.id:0,G=U[k];if(G!==void 0){for(let rt in G){let K=G[rt];for(let ct in K)u(K[ct].object),delete K[ct];delete G[rt]}delete U[k],Object.keys(U).length===0&&delete i[F]}}}function T(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:I,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:v,initAttributes:p,enableAttribute:x,disableUnusedAttributes:_}}function jv(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Qv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==ui&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let y=v===hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Dn&&v!==Vn&&!y&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(le("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:p,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:M,maxSamples:w,samples:b}}function ty(n){let t=this,e=null,i=0,s=!1,r=!1,a=new li,o=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||i!==0||s;return s=h,i=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){let g=f.clippingPlanes,p=f.clipIntersection,x=f.clipShadows,m=n.get(f);if(!s||g===null||g.length===0||r&&!x)r?u(null):c();else{let _=r?0:i,S=_*4,M=m.clippingState||null;l.value=M,M=u(g,h,S,d);for(let w=0;w!==S;++w)M[w]=e[w];m.clippingState=M,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,h,d,g){let p=f!==null?f.length:0,x=null;if(p!==0){if(x=l.value,g!==!0||x===null){let m=d+p*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(x===null||x.length<m)&&(x=new Float32Array(m));for(let S=0,M=d;S!==p;++S,M+=4)a.copy(f[S]).applyMatrix4(_,o),a.normal.toArray(x,M),x[M+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,x}}var ym=256,ey=3,ny=20,zm=256,Hm=16,iy=3,sy=new W,ry=new ee,Qr=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ah(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=sy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,p=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,p===null&&(t.background=l.getClearColor(ry));let x=new Yr(i,s,u);return x.position.copy(o),x.update(l,t),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=g,t.background=p,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ym,nh(t))}_fromTexture(t,e){t.mapping===Yi||t.mapping===ps?this._setSize(t.image.length===0?ym:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=oh(t,!1,!1),i=Math.log2(t)-ey;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=oh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ay(),this._integrationMaterial=oy());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Hm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-iy)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(zm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ly());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function ay(){return ta("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zm}u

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
	`)}function oy(){return ta("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hm}},`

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
	`)}function ly(){return ta("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ny}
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
	`)}function cy(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===mo||d===go)if(t.has(h)){let g=t.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let p=new Eo(g.height);return p.fromEquirectangularTexture(n,h),t.set(h,p),h.addEventListener("dispose",c),o(p.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,g=d===mo||d===go,p=d===Yi||d===ps;if(g||p){let x=e.get(h),m=x!==void 0?x.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return i===null&&(i=new Qr(n)),x=g?i.fromEquirectangular(h,x):i.fromCubemap(h,x),x.texture.pmremVersion=h.pmremVersion,e.set(h,x),x.texture;if(x!==void 0)return x.texture;{let _=h.image;return g&&_&&_.height>0||p&&_&&l(_)?(i===null&&(i=new Qr(n)),x=g?i.fromEquirectangular(h):i.fromCubemap(h),x.texture.pmremVersion=h.pmremVersion,e.set(h,x),h.addEventListener("dispose",u),x.texture):null}}}return h}function o(h,d){return d===mo?h.mapping=Yi:d===go&&(h.mapping=ps),h}function l(h){let d=0,g=6;for(let p=0;p<g;p++)h[p]!==void 0&&d++;return d===g}function c(h){let d=h.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function hy(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&bi("WebGLRenderer: "+i+" extension not supported."),s}}}function uy(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let x in g.attributes)t.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let p=r.get(g);p&&(t.remove(p),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,p){return s[p.id]!==void 0||(p.addEventListener("dispose",o),s[p.id]=new WeakRef(p),a.register(p,p.id,p),e.memory.geometries++),p}function u(g){let p=g.attributes;for(let x in p)t.update(p[x],n.ARRAY_BUFFER)}function f(g){let p=g.index,x=g.attributes.position,m=0;if(x===void 0)return;let _=p!==null?p.count:x.count-1,S=x.count>=65535?qa:Xa,M=new S(Math.ceil(_/3)*6,1),w=M.array;if(p!==null){let v=p.array;m=p.version;for(let y=0,T=0;y<_;y+=3){let I=v[y+0],P=v[y+1],F=v[y+2];w[T++]=I,w[T++]=P,w[T++]=P,w[T++]=F,w[T++]=F,w[T++]=I}}else{m=x.version;for(let v=0,y=0;v<_;v+=3){let T=v+0,I=v+1,P=v+2;w[y++]=T,w[y++]=I,w[y++]=I,w[y++]=P,w[y++]=P,w[y++]=T}}M.version=m;let b=r.get(g);b&&t.remove(b),r.set(g,M)}function h(g){let p=r.get(g);if(p){let x=g.index;x!==null&&p.version<x.version&&f(g)}else f(g);return r.get(g)}function d(){for(let g in s){let p=s[g].deref();p!==void 0&&l(p)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function dy(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){n.drawElements(i,h,r,f*a),e.update(h,i,1)}function c(f,h,d){d!==0&&(n.drawElementsInstanced(i,h,r,f*a,d),e.update(h,i,d))}function u(f,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,d);let p=0;for(let x=0;x<d;x++)p+=h[x];e.update(p,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function fy(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:oe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function py(n,t,e){let i=new WeakMap,s=new Oe;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==f){let T=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),p===!0&&(S=3);let M=o.attributes.position.count*S,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*w*4*f),v=new Ga(b,M,w,f);v.type=Vn,v.needsUpdate=!0;let y=S*4;for(let I=0;I<f;I++){let P=x[I],F=m[I],U=_[I],k=M*w*4*I;for(let G=0;G<P.count;G++){let rt=G*y;d===!0&&(s.fromBufferAttribute(P,G),b[k+rt+0]=s.x,b[k+rt+1]=s.y,b[k+rt+2]=s.z,b[k+rt+3]=0),g===!0&&(s.fromBufferAttribute(F,G),b[k+rt+4]=s.x,b[k+rt+5]=s.y,b[k+rt+6]=s.z,b[k+rt+7]=0),p===!0&&(s.fromBufferAttribute(U,G),b[k+rt+8]=s.x,b[k+rt+9]=s.y,b[k+rt+10]=s.z,b[k+rt+11]=U.itemSize===4?s.w:1)}}h={count:f,texture:v,size:new te(M,w)},i.set(o,h),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let p=0;p<c.length;p++)d+=c[p];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function my(n,t,e,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var gy={[Xu]:"LINEAR_TONE_MAPPING",[qu]:"REINHARD_TONE_MAPPING",[Yu]:"CINEON_TONE_MAPPING",[po]:"ACES_FILMIC_TONE_MAPPING",[Zu]:"AGX_TONE_MAPPING",[Ju]:"NEUTRAL_TONE_MAPPING",[$u]:"CUSTOM_TONE_MAPPING"};function xy(n,t,e,i,s,r){let a=new zn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ve;u.setAttribute("position",new ye([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ye([0,2,0,0,2,0],2));let f=new nc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ue(u,f),d=new co(-1,1,1,-1,0,1),g=null,p=null,x=!1,m,_=null,S=[],M=!1,w=performance.now();this.setSize=function(b,v){a.setSize(b,v),o!==null&&o.setSize(b,v),l!==null&&l.setSize(b,v);for(let y=0;y<S.length;y++){let T=S[y];T.setSize&&T.setSize(b,v)}},this.setEffects=function(b){S=b,M=S.length>0&&S[0].isRenderPass===!0;let v=a.width,y=a.height;S.length>0&&o===null&&(o=new zn(v,y,{type:hi,depthBuffer:!1,stencilBuffer:!1}),l=new zn(v,y,{type:hi,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&S.some(I=>I.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new Xi(v,y),r===!0&&(c.format=Ci,c.type=js)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let I=0;I<S.length;I++){let P=S[I];P.setSize&&P.setSize(v,y),T&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(b,v){if(x||b.toneMapping===Ri&&S.length===0)return!1;if(_=v,v!==null){let y=v.width,T=v.height;(a.width!==y||a.height!==T)&&this.setSize(y,T)}return M===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=Ri,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=m,x=!0;let v=performance.now(),y=(v-w)/1e3;w=v;let T=a,I=o;for(let P=0;P<S.length;P++){let F=S[P];F.enabled!==!1&&(F.render(b,I,T,y),F.needsSwap!==!1&&(T=I,I=I===o?l:o))}if(g!==b.outputColorSpace||p!==b.toneMapping){g=b.outputColorSpace,p=b.toneMapping,f.defines={},Ee.getTransfer(g)===De&&(f.defines.SRGB_TRANSFER="");let P=gy[p];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=T.texture,b.setRenderTarget(_),b.render(h,d),_=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var Gm=new En,Vm=new Xi(1,1),Wm=new Qa(1),Xm=new Ga,qm=new jl,Ym=new ja,Mm=[],bm=[],Sm=new Float32Array(16),wm=new Float32Array(9),Tm=new Float32Array(4);function ea(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Mm[s];if(r===void 0&&(r=new Float32Array(s),Mm[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function rn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function an(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ch(n,t){let e=bm[t];e===void 0&&(e=new Int32Array(t),bm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function _y(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function vy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2fv(this.addr,t),an(e,t)}}function yy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;n.uniform3fv(this.addr,t),an(e,t)}}function My(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4fv(this.addr,t),an(e,t)}}function by(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(rn(e,i))return;Tm.set(i),n.uniformMatrix2fv(this.addr,!1,Tm),an(e,i)}}function Sy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(rn(e,i))return;wm.set(i),n.uniformMatrix3fv(this.addr,!1,wm),an(e,i)}}function wy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(rn(e,i))return;Sm.set(i),n.uniformMatrix4fv(this.addr,!1,Sm),an(e,i)}}function Ty(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ey(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2iv(this.addr,t),an(e,t)}}function Ay(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;n.uniform3iv(this.addr,t),an(e,t)}}function Ry(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4iv(this.addr,t),an(e,t)}}function Cy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Iy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2uiv(this.addr,t),an(e,t)}}function Py(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;n.uniform3uiv(this.addr,t),an(e,t)}}function Ly(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4uiv(this.addr,t),an(e,t)}}function hh(n){return n.version===0&&(n.compareFunction=od,n.needsUpdate=!0),n}function Dy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=hh(Vm):r=Gm,e.setTexture2D(t||r,s)}function Ny(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||qm,s)}function Uy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=hh(Wm):r=Ym,e.setTextureCube(t||r,s)}function Fy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Xm,s)}function Oy(n){switch(n){case 5126:return _y;case 35664:return vy;case 35665:return yy;case 35666:return My;case 35674:return by;case 35675:return Sy;case 35676:return wy;case 5124:case 35670:return Ty;case 35667:case 35671:return Ey;case 35668:case 35672:return Ay;case 35669:case 35673:return Ry;case 5125:return Cy;case 36294:return Iy;case 36295:return Py;case 36296:return Ly;case 35678:case 36198:case 36298:case 36306:case 35682:return Dy;case 35679:case 36299:case 36307:return Ny;case 35680:case 36300:case 36308:case 36293:return Uy;case 36289:case 36303:case 36311:case 36292:return Fy}}function By(n,t){n.uniform1fv(this.addr,t)}function ky(n,t){let e=ea(t,this.size,2);n.uniform2fv(this.addr,e)}function zy(n,t){let e=ea(t,this.size,3);n.uniform3fv(this.addr,e)}function Hy(n,t){let e=ea(t,this.size,4);n.uniform4fv(this.addr,e)}function Gy(n,t){let e=ea(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Vy(n,t){let e=ea(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Wy(n,t){let e=ea(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Xy(n,t){n.uniform1iv(this.addr,t)}function qy(n,t){n.uniform2iv(this.addr,t)}function Yy(n,t){n.uniform3iv(this.addr,t)}function $y(n,t){n.uniform4iv(this.addr,t)}function Zy(n,t){n.uniform1uiv(this.addr,t)}function Jy(n,t){n.uniform2uiv(this.addr,t)}function Ky(n,t){n.uniform3uiv(this.addr,t)}function jy(n,t){n.uniform4uiv(this.addr,t)}function Qy(n,t,e){let i=this.cache,s=t.length,r=ch(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),an(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=hh(Vm):a=Gm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function t1(n,t,e){let i=this.cache,s=t.length,r=ch(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||qm,r[a])}function e1(n,t,e){let i=this.cache,s=t.length,r=ch(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),an(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=hh(Wm):a=Ym;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function n1(n,t,e){let i=this.cache,s=t.length,r=ch(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Xm,r[a])}function i1(n){switch(n){case 5126:return By;case 35664:return ky;case 35665:return zy;case 35666:return Hy;case 35674:return Gy;case 35675:return Vy;case 35676:return Wy;case 5124:case 35670:return Xy;case 35667:case 35671:return qy;case 35668:case 35672:return Yy;case 35669:case 35673:return $y;case 5125:return Zy;case 36294:return Jy;case 36295:return Ky;case 36296:return jy;case 35678:case 36198:case 36298:case 36306:case 35682:return Qy;case 35679:case 36299:case 36307:return t1;case 35680:case 36300:case 36308:case 36293:return e1;case 36289:case 36303:case 36311:case 36292:return n1}}var bd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Oy(e.type)}},Sd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=i1(e.type)}},wd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},vd=/(\w+)(\])?(\[|\.)?/g;function Em(n,t){n.seq.push(t),n.map[t.id]=t}function s1(n,t,e){let i=n.name,s=i.length;for(vd.lastIndex=0;;){let r=vd.exec(i),a=vd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Em(e,c===void 0?new bd(o,n,t):new Sd(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new wd(o),Em(e,f)),e=f}}}var jr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);s1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Am(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var r1=37297,a1=0;function o1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Rm=new ue;function l1(n){Ee._getMatrix(Rm,Ee.workingColorSpace,n);let t=`mat3( ${Rm.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(n)){case ka:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return le("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Cm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+o1(n.getShaderSource(t),o)}else return r}function c1(n,t){let e=l1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var h1={[Xu]:"Linear",[qu]:"Reinhard",[Yu]:"Cineon",[po]:"ACESFilmic",[Zu]:"AgX",[Ju]:"Neutral",[$u]:"Custom"};function u1(n,t){let e=h1[t];return e===void 0?(le("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var rh=new W;function d1(){Ee.getLuminanceCoefficients(rh);let n=rh.x.toFixed(4),t=rh.y.toFixed(4),e=rh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(To).join(`
`)}function p1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function m1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function To(n){return n!==""}function Im(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Pm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var g1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Td(n){return n.replace(g1,x1)}function x1(n,t){let e=Me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Td(e)}var _1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lm(n){return n.replace(_1,v1)}function v1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var y1={[$s]:"SHADOWMAP_TYPE_PCF",[$r]:"SHADOWMAP_TYPE_VSM"};function M1(n){return y1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var b1={[ps]:"ENVMAP_MODE_REFRACTION"};function S1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":b1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var w1={[fo]:"ENVMAP_BLENDING_MULTIPLY",[Zp]:"ENVMAP_BLENDING_MIX",[Jp]:"ENVMAP_BLENDING_ADD"};function T1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":w1[n.combine]||"ENVMAP_BLENDING_NONE"}function E1(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=M1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=S1(e),f=T1(e),h=f1(e),d=p1(r),g=s.createProgram(),p,x,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(To).join(`
`),p.length>0&&(p+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(To).join(`
`),x.length>0&&(x+=`
`)):(p=[Dm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(To).join(`
`),x=[Dm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?Me.tonemapping_pars_fragment:"",e.toneMapping!==Ri?u1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,c1("linearToOutputTexel",e.outputColorSpace),d1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(To).join(`
`)),a=Td(a),a=Im(a,e),a=Pm(a,e),o=Td(o),o=Im(o,e),o=Pm(o,e),a=Lm(a),o=Lm(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,p=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,x=["#define varying in",e.glslVersion===cd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let _=m+p+a,S=m+x+o,M=Am(s,s.VERTEX_SHADER,_),w=Am(s,s.FRAGMENT_SHADER,S);s.attachShader(g,M),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(I){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(M)||"",U=s.getShaderInfoLog(w)||"",k=P.trim(),G=F.trim(),rt=U.trim(),K=!0,ct=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,w);else{let nt=Cm(s,M,"vertex"),lt=Cm(s,w,"fragment");oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+k+`
`+nt+`
`+lt)}else k!==""?le("WebGLProgram: Program Info Log:",k):(G===""||rt==="")&&(ct=!1);ct&&(I.diagnostics={runnable:K,programLog:k,vertexShader:{log:G,prefix:p},fragmentShader:{log:rt,prefix:x}})}s.deleteShader(M),s.deleteShader(w),v=new jr(s,g),y=m1(s,g)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(g,r1)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=a1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=w,this}var A1=0,Ed=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ad(t),e.set(t,i)),i}},Ad=class{constructor(t){this.id=A1++,this.code=t,this.usedTimes=0}};function R1(n){return n===ms||n===Mo||n===bo}function C1(n,t,e,i,s,r){let a=new Va,o=new Ed,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,y,T,I,P,F){let U=I.fog,k=P.geometry,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,rt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,K=t.get(v.envMap||G,rt),ct=h[v.type],nt=i.precision;v.precision!==null&&(nt=i.getMaxPrecision(v.precision),nt!==v.precision&&le("WebGLProgram.getParameters:",v.precision,"not supported, using",nt,"instead."));let lt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Tt=lt!==void 0?lt.length:0,Ut=0;k.morphAttributes.position!==void 0&&(Ut=1),k.morphAttributes.normal!==void 0&&(Ut=2),k.morphAttributes.color!==void 0&&(Ut=3);let ae,ft,X,j;if(ct){let Ft=Pi[ct];ae=Ft.vertexShader,ft=Ft.fragmentShader}else{ae=v.vertexShader,ft=v.fragmentShader;let Ft=o.getVertexShaderStage(v),he=o.getFragmentShaderStage(v);o.update(v,Ft,he),X=Ft.id,j=he.id}let Y=n.getRenderTarget(),$=n.state.buffers.depth.getReversed(),ot=P.isInstancedMesh===!0,At=P.isBatchedMesh===!0,bt=!!v.map,Ct=!!v.matcap,Yt=!!K,$t=Yt&&K.isPMREMTexture===!0,Ht=!!v.aoMap,fe=!!v.lightMap,Ae=!!v.bumpMap&&v.wireframe===!1,Ce=!!v.normalMap,Re=!!v.displacementMap,Ge=!!v.emissiveMap,Pe=!!v.metalnessMap,qe=!!v.roughnessMap,D=v.anisotropy>0,R=v.clearcoat>0,q=v.diffuseRoughness>0,et=v.dispersion>0,gt=v.retroreflectivity>0,mt=v.iridescence>0,Zt=v.sheen>0,Wt=v.transmission>0,zt=D&&!!v.anisotropyMap,N=R&&!!v.clearcoatMap,A=R&&!!v.clearcoatNormalMap,J=R&&!!v.clearcoatRoughnessMap,Mt=q&&!!v.diffuseRoughnessMap,Z=mt&&!!v.iridescenceMap,_t=mt&&!!v.iridescenceThicknessMap,St=Zt&&!!v.sheenColorMap,pt=Zt&&!!v.sheenRoughnessMap,dt=!!v.specularMap,Rt=!!v.specularColorMap,Gt=!!v.specularIntensityMap,O=Wt&&!!v.transmissionMap,ht=Wt&&!!v.thicknessMap,Et=!!v.gradientMap,It=!!v.alphaMap,Pt=v.alphaTest>0,Ot=!!v.alphaHash,re=!!v.extensions,wt=Ri;v.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(wt=n.toneMapping);let me=$t?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,Kt={shaderID:ct,shaderType:v.type,shaderName:v.name,vertexShader:ae,fragmentShader:ft,defines:v.defines,customVertexShaderID:X,customFragmentShaderID:j,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:nt,batching:At,batchingColor:At&&P._colorsTexture!==null,instancing:ot,instancingColor:ot&&P.instanceColor!==null,instancingMorph:ot&&P.morphTexture!==null,outputColorSpace:Y===null?n.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Ee.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:bt,matcap:Ct,envMap:Yt,envMapMode:Yt&&K.mapping,envMapPMREM:$t,envMapMaxLod:$t?me.length-1:null,envMapSize:$t?me[0].width:null,aoMap:Ht,lightMap:fe,bumpMap:Ae,normalMap:Ce,displacementMap:Re,emissiveMap:Ge,normalMapObjectSpace:Ce&&v.normalMapType===Qp,normalMapTangentSpace:Ce&&v.normalMapType===Kr,packedNormalMap:Ce&&v.normalMapType===Kr&&R1(v.normalMap.format),metalnessMap:Pe,roughnessMap:qe,anisotropy:D,anisotropyMap:zt,clearcoat:R,clearcoatMap:N,clearcoatNormalMap:A,clearcoatRoughnessMap:J,diffuseRoughness:q,diffuseRoughnessMap:Mt,dispersion:et,retroreflection:gt,iridescence:mt,iridescenceMap:Z,iridescenceThicknessMap:_t,sheen:Zt,sheenColorMap:St,sheenRoughnessMap:pt,specularMap:dt,specularColorMap:Rt,specularIntensityMap:Gt,transmission:Wt,transmissionMap:O,thicknessMap:ht,gradientMap:Et,opaque:v.transparent===!1&&v.blending===Zr&&v.alphaToCoverage===!1,alphaMap:It,alphaTest:Pt,alphaHash:Ot,combine:v.combine,mapUv:bt&&d(v.map.channel),aoMapUv:Ht&&d(v.aoMap.channel),lightMapUv:fe&&d(v.lightMap.channel),bumpMapUv:Ae&&d(v.bumpMap.channel),normalMapUv:Ce&&d(v.normalMap.channel),displacementMapUv:Re&&d(v.displacementMap.channel),emissiveMapUv:Ge&&d(v.emissiveMap.channel),metalnessMapUv:Pe&&d(v.metalnessMap.channel),roughnessMapUv:qe&&d(v.roughnessMap.channel),anisotropyMapUv:zt&&d(v.anisotropyMap.channel),clearcoatMapUv:N&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Mt&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:St&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:pt&&d(v.sheenRoughnessMap.channel),specularMapUv:dt&&d(v.specularMap.channel),specularColorMapUv:Rt&&d(v.specularColorMap.channel),specularIntensityMapUv:Gt&&d(v.specularIntensityMap.channel),transmissionMapUv:O&&d(v.transmissionMap.channel),thicknessMapUv:ht&&d(v.thicknessMap.channel),alphaMapUv:It&&d(v.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Ce||D),vertexNormals:!!k.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!k.attributes.uv&&(bt||It),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||k.attributes.normal===void 0&&Ce===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:$,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Ut,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:wt,decodeVideoTexture:bt&&v.map.isVideoTexture===!0&&Ee.getTransfer(v.map.colorSpace)===De,decodeVideoTextureEmissive:Ge&&v.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(v.emissiveMap.colorSpace)===De,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===un,flipSided:v.side===fn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:re&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&v.extensions.multiDraw===!0||At)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt}function p(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let T in v.defines)y.push(T),y.push(v.defines[T]);return v.isRawShaderMaterial===!1&&(x(y,v),m(y,v)),y.push(v.customProgramCacheKey),y.join()}function x(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapPMREM),v.push(y.envMapMaxLod),v.push(y.envMapSize),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.diffuseRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.numSunLights),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numSunLightShadows),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbeGrids),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function m(v,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let y=h[v.type],T;if(y){let I=Pi[y];T=pm.clone(I.uniforms)}else T=v.uniforms;return T}function S(v,y){let T=u.get(y);return T!==void 0?++T.usedTimes:(T=new E1(n,y,v,s),c.push(T),u.set(y,T)),T}function M(v){if(--v.usedTimes===0){let y=c.indexOf(v);c[y]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:S,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:b}}function I1(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function P1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Nm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Um(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,g,p,x,m){let _=n[t];return _===void 0?(_={id:h.id,object:h,geometry:d,material:g,materialVariant:a(h),groupOrder:p,renderOrder:h.renderOrder,z:x,group:m},n[t]=_):(_.id=h.id,_.object=h,_.geometry=d,_.material=g,_.materialVariant=a(h),_.groupOrder=p,_.renderOrder=h.renderOrder,_.z=x,_.group=m),t++,_}function l(h,d,g,p,x,m,_){_.reversedDepth===!0&&(x=-x);let S=o(h,d,g,p,x,m);g.transmission>0?i.push(S):g.transparent===!0?s.push(S):e.push(S)}function c(h,d,g,p,x,m){let _=o(h,d,g,p,x,m);g.transmission>0?i.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function u(h,d){e.length>1&&e.sort(h||P1),i.length>1&&i.sort(d||Nm),s.length>1&&s.sort(d||Nm)}function f(){for(let h=t,d=n.length;h<d;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function L1(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Um,n.set(i,[a])):s>=r.length?(a=new Um,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function D1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new ee};break;case"SpotLight":e={position:new W,direction:new W,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new W,halfWidth:new W,halfHeight:new W};break}return n[t.id]=e,e}}}function N1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var U1=0;function F1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function O1(n){let t=new D1,e=N1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new xe,a=new xe;function o(c){let u=0,f=0,h=0,d=0,g=0,p=0,x=0,m=0,_=0,S=0,M=0,w=0,b=0,v=0,y=0,T=0;c.sort(F1);for(let P=0,F=c.length;P<F;P++){let U=c[P],k=U.color,G=U.intensity,rt=U.distance,K=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===ms?K=U.shadow.map.texture:K=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=k.r*G,f+=k.g*G,h+=k.b*G;else if(U.isSunLight){let ct=t.get(U);if(ct.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let nt=U.shadow,lt=e.get(U);lt.shadowIntensity=nt.intensity,lt.shadowBias=nt.bias,lt.shadowNormalBias=nt.normalBias,lt.shadowRadius=nt.radius,lt.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),i.sunShadow[g]=lt,i.sunShadowMap[g]=K;let Tt=nt.getViewportCount();for(let Ut=0;Ut<Tt;Ut++)i.sunShadowMatrix[p+Ut]=nt.getMatrix(Ut),i.sunShadowCascade[p+Ut]=nt._cascadeData[Ut];p+=Tt,g++}i.sun[d]=ct,d++}else if(U.isDirectionalLight){let ct=t.get(U);if(ct.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let nt=U.shadow,lt=e.get(U);lt.shadowIntensity=nt.intensity,lt.shadowBias=nt.bias,lt.shadowNormalBias=nt.normalBias,lt.shadowRadius=nt.radius,lt.shadowMapSize=nt.mapSize,i.directionalShadow[x]=lt,i.directionalShadowMap[x]=K,i.directionalShadowMatrix[x]=U.shadow.matrix,w++}i.directional[x]=ct,x++}else if(U.isSpotLight){let ct=t.get(U);ct.position.setFromMatrixPosition(U.matrixWorld),ct.color.copy(k).multiplyScalar(G),ct.distance=rt,ct.coneCos=Math.cos(U.angle),ct.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),ct.decay=U.decay,i.spot[_]=ct;let nt=U.shadow;if(U.map&&(i.spotLightMap[y]=U.map,y++,nt.updateMatrices(U),U.castShadow&&T++),i.spotLightMatrix[_]=nt.matrix,U.castShadow){let lt=e.get(U);lt.shadowIntensity=nt.intensity,lt.shadowBias=nt.bias,lt.shadowNormalBias=nt.normalBias,lt.shadowRadius=nt.radius,lt.shadowMapSize=nt.mapSize,i.spotShadow[_]=lt,i.spotShadowMap[_]=K,v++}_++}else if(U.isRectAreaLight){let ct=t.get(U);ct.color.copy(k).multiplyScalar(G),ct.halfWidth.set(U.width*.5,0,0),ct.halfHeight.set(0,U.height*.5,0),i.rectArea[S]=ct,S++}else if(U.isPointLight){let ct=t.get(U);if(ct.color.copy(U.color).multiplyScalar(U.intensity),ct.distance=U.distance,ct.decay=U.decay,U.castShadow){let nt=U.shadow,lt=e.get(U);lt.shadowIntensity=nt.intensity,lt.shadowBias=nt.bias,lt.shadowNormalBias=nt.normalBias,lt.shadowRadius=nt.radius,lt.shadowMapSize=nt.mapSize,lt.shadowCameraNear=nt.camera.near,lt.shadowCameraFar=nt.camera.far,i.pointShadow[m]=lt,i.pointShadowMap[m]=K,i.pointShadowMatrix[m]=U.shadow.matrix,b++}i.point[m]=ct,m++}else if(U.isHemisphereLight){let ct=t.get(U);ct.skyColor.copy(U.color).multiplyScalar(G),ct.groundColor.copy(U.groundColor).multiplyScalar(G),i.hemi[M]=ct,M++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=kt.LTC_FLOAT_1,i.rectAreaLTC2=kt.LTC_FLOAT_2):(i.rectAreaLTC1=kt.LTC_HALF_1,i.rectAreaLTC2=kt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let I=i.hash;(I.sunLength!==d||I.directionalLength!==x||I.pointLength!==m||I.spotLength!==_||I.rectAreaLength!==S||I.hemiLength!==M||I.numSunShadows!==g||I.numDirectionalShadows!==w||I.numPointShadows!==b||I.numSpotShadows!==v||I.numSpotMaps!==y)&&(i.sun.length=d,i.directional.length=x,i.spot.length=_,i.rectArea.length=S,i.point.length=m,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=p,i.sunShadowCascade.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+y-T,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=T,I.sunLength=d,I.directionalLength=x,I.pointLength=m,I.spotLength=_,I.rectAreaLength=S,I.hemiLength=M,I.numSunShadows=g,I.numDirectionalShadows=w,I.numPointShadows=b,I.numSpotShadows=v,I.numSpotMaps=y,i.version=U1++)}function l(c,u){let f=0,h=0,d=0,g=0,p=0,x=0,m=u.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let M=c[_];if(M.isSunLight){let w=i.sun[f];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),f++}else if(M.isDirectionalLight){let w=i.directional[h];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),h++}else if(M.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let w=i.rectArea[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),p++}else if(M.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let w=i.hemi[x];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function Fm(n){let t=new O1(n),e=[],i=[],s=[];function r(f){u.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function B1(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Fm(n),t.set(s,[o])):r>=a.length?(o=new Fm(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var k1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z1=`uniform sampler2D shadow_pass;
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
}`,H1=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],G1=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Om=new xe,wo=new W,yd=new W;function V1(n,t,e){let i=new cs,s=new te,r=new te,a=new Oe,o=new ic,l=new sc,c={},u=e.maxTextureSize,f={[fs]:fn,[fn]:fs,[un]:un},h=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:k1,fragmentShader:z1}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ve;g.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new Ue(g,h),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$s;let m=this.type;this.render=function(b,v,y){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||b.length===0)return;this.type===Ip&&(le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$s);let T=n.getRenderTarget(),I=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Zs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let U=m!==this.type;U&&v.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(G=>G.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,G=b.length;k<G;k++){let rt=b[k],K=rt.shadow;if(K===void 0){le("WebGLShadowMap:",rt,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let ct=K.getFrameExtents();s.multiply(ct),r.copy(K.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ct.x),s.x=r.x*ct.x,K.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ct.y),s.y=r.y*ct.y,K.mapSize.y=r.y));let nt=n.state.buffers.depth.getReversed();if(K.camera._reversedDepth=nt,K.map===null||U===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===$r){if(rt.isPointLight){le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new zn(s.x,s.y,{format:ms,type:hi,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),K.map.texture.name=rt.name+".shadowMap",K.map.depthTexture=new Xi(s.x,s.y,Vn),K.map.depthTexture.name=rt.name+".shadowMapDepth",K.map.depthTexture.format=wi,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Ye,K.map.depthTexture.magFilter=Ye}else rt.isPointLight?(K.map=new Eo(s.x),K.map.depthTexture=new Qa(s.x,ci)):(K.map=new zn(s.x,s.y),K.map.depthTexture=new Xi(s.x,s.y,ci)),K.map.depthTexture.name=rt.name+".shadowMap",K.map.depthTexture.format=wi,this.type===$s?(K.map.depthTexture.compareFunction=nt?ad:rd,K.map.depthTexture.minFilter=Tn,K.map.depthTexture.magFilter=Tn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Ye,K.map.depthTexture.magFilter=Ye);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let lt=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();rt.isPointLight!==!0&&K.updateMatrices(rt,y);let Tt=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:y.layers;for(let Ut=0;Ut<lt;Ut++){let ae=K.getCamera(Ut);if(rt.isPointLight){let ft=K.camera,X=K.matrix,j=rt.distance||ft.far;j!==ft.far&&(ft.far=j,ft.updateProjectionMatrix()),wo.setFromMatrixPosition(rt.matrixWorld),ft.position.copy(wo),yd.copy(ft.position),yd.add(H1[Ut]),ft.up.copy(G1[Ut]),ft.lookAt(yd),ft.updateMatrixWorld(),X.makeTranslation(-wo.x,-wo.y,-wo.z),Om.multiplyMatrices(ft.projectionMatrix,ft.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Om,ft.coordinateSystem,ft.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)n.setRenderTarget(K.map,Ut),n.clear();else{Ut===0&&(n.setRenderTarget(K.map),n.clear());let ft=K.getViewport(Ut);a.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),F.viewport(a)}i=K.getFrustum(Ut),M(v,y,ae,rt,Tt,this.type)}K.isPointLightShadow!==!0&&this.type===$r&&_(K,y),K.needsUpdate=!1}m=this.type,x.needsUpdate=!1,n.setRenderTarget(T,I,P)};function _(b,v){let y=t.update(p);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new zn(s.x,s.y,{format:ms,type:hi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(v,null,y,h,p,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(v,null,y,d,p,null)}function S(b,v,y,T){let I=null,P=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)I=P;else if(I=y.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let F=I.uuid,U=v.uuid,k=c[F];k===void 0&&(k={},c[F]=k);let G=k[U];G===void 0&&(G=I.clone(),k[U]=G,v.addEventListener("dispose",w)),I=G}if(I.visible=v.visible,I.wireframe=v.wireframe,T===$r?I.side=v.shadowSide!==null?v.shadowSide:v.side:I.side=v.shadowSide!==null?v.shadowSide:f[v.side],I.alphaMap=v.alphaMap,I.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,I.map=v.map,I.clipShadows=v.clipShadows,I.clippingPlanes=v.clippingPlanes,I.clipIntersection=v.clipIntersection,I.displacementMap=v.displacementMap,I.displacementScale=v.displacementScale,I.displacementBias=v.displacementBias,I.wireframeLinewidth=v.wireframeLinewidth,I.linewidth=v.linewidth,y.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let F=n.properties.get(I);F.light=y}return I}function M(b,v,y,T,I,P){if(b.visible===!1)return;if(b.layers.test(I)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&P===$r)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let k=t.update(b),G=b.material;if(Array.isArray(G)){let rt=k.groups;for(let K=0,ct=rt.length;K<ct;K++){let nt=rt[K],lt=G[nt.materialIndex];if(lt&&lt.visible){let Tt=S(b,lt,T,P);b.onBeforeShadow(n,b,v,y,k,Tt,nt),n.renderBufferDirect(y,null,k,Tt,b,nt),b.onAfterShadow(n,b,v,y,k,Tt,nt)}}}else if(G.visible){let rt=S(b,G,T,P);b.onBeforeShadow(n,b,v,y,k,rt,null),n.renderBufferDirect(y,null,k,rt,b,null),b.onAfterShadow(n,b,v,y,k,rt,null)}}let U=b.children;for(let k=0,G=U.length;k<G;k++)M(U[k],v,y,T,I,P)}function w(b){b.target.removeEventListener("dispose",w);for(let y in c){let T=c[y],I=b.target.uuid;I in T&&(T[I].dispose(),delete T[I])}}}function W1(n,t){function e(){let O=!1,ht=new Oe,Et=null,It=new Oe(0,0,0,0);return{setMask:function(Pt){Et!==Pt&&!O&&(n.colorMask(Pt,Pt,Pt,Pt),Et=Pt)},setLocked:function(Pt){O=Pt},setClear:function(Pt,Ot,re,wt,me){me===!0&&(Pt*=wt,Ot*=wt,re*=wt),ht.set(Pt,Ot,re,wt),It.equals(ht)===!1&&(n.clearColor(Pt,Ot,re,wt),It.copy(ht))},reset:function(){O=!1,Et=null,It.set(-1,0,0,0)}}}function i(){let O=!1,ht=!1,Et=null,It=null,Pt=null;return{setReversed:function(Ot){if(ht!==Ot){let re=t.get("EXT_clip_control");Ot?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT),ht=Ot;let wt=Pt;Pt=null,this.setClear(wt)}},getReversed:function(){return ht},setTest:function(Ot){Ot?$(n.DEPTH_TEST):ot(n.DEPTH_TEST)},setMask:function(Ot){Et!==Ot&&!O&&(n.depthMask(Ot),Et=Ot)},setFunc:function(Ot){if(ht&&(Ot=cm[Ot]),It!==Ot){switch(Ot){case zl:n.depthFunc(n.NEVER);break;case Hl:n.depthFunc(n.ALWAYS);break;case Gl:n.depthFunc(n.LESS);break;case Or:n.depthFunc(n.LEQUAL);break;case Vl:n.depthFunc(n.EQUAL);break;case Wl:n.depthFunc(n.GEQUAL);break;case Xl:n.depthFunc(n.GREATER);break;case ql:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}It=Ot}},setLocked:function(Ot){O=Ot},setClear:function(Ot){Pt!==Ot&&(Pt=Ot,ht&&(Ot=1-Ot),n.clearDepth(Ot))},reset:function(){O=!1,Et=null,It=null,Pt=null,ht=!1}}}function s(){let O=!1,ht=null,Et=null,It=null,Pt=null,Ot=null,re=null,wt=null,me=null;return{setTest:function(Kt){O||(Kt?$(n.STENCIL_TEST):ot(n.STENCIL_TEST))},setMask:function(Kt){ht!==Kt&&!O&&(n.stencilMask(Kt),ht=Kt)},setFunc:function(Kt,Ft,he){(Et!==Kt||It!==Ft||Pt!==he)&&(n.stencilFunc(Kt,Ft,he),Et=Kt,It=Ft,Pt=he)},setOp:function(Kt,Ft,he){(Ot!==Kt||re!==Ft||wt!==he)&&(n.stencilOp(Kt,Ft,he),Ot=Kt,re=Ft,wt=he)},setLocked:function(Kt){O=Kt},setClear:function(Kt){me!==Kt&&(n.clearStencil(Kt),me=Kt)},reset:function(){O=!1,ht=null,Et=null,It=null,Pt=null,Ot=null,re=null,wt=null,me=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,g=[],p=null,x=!1,m=null,_=null,S=null,M=null,w=null,b=null,v=null,y=new ee(0,0,0),T=0,I=!1,P=null,F=null,U=null,k=null,G=null,rt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,ct=0,nt=n.getParameter(n.VERSION);nt.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(nt)[1]),K=ct>=1):nt.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),K=ct>=2);let lt=null,Tt={},Ut=n.getParameter(n.SCISSOR_BOX),ae=n.getParameter(n.VIEWPORT),ft=new Oe().fromArray(Ut),X=new Oe().fromArray(ae);function j(O,ht,Et,It){let Pt=new Uint8Array(4),Ot=n.createTexture();n.bindTexture(O,Ot),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let re=0;re<Et;re++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(ht,0,n.RGBA,1,1,It,0,n.RGBA,n.UNSIGNED_BYTE,Pt):n.texImage2D(ht+re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Pt);return Ot}let Y={};Y[n.TEXTURE_2D]=j(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=j(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=j(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=j(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(n.DEPTH_TEST),a.setFunc(Or),Ce(!1),Re(zu),$(n.CULL_FACE),fe(Zs);function $(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function ot(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function At(O,ht){return O===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===ht&&h[n.READ_FRAMEBUFFER]===ht?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ht),h[n.DRAW_FRAMEBUFFER]=ht,h[n.READ_FRAMEBUFFER]=ht,!0):h[O]===ht?!1:(n.bindFramebuffer(O,ht),h[O]=ht,!0)}function bt(O){return O===n.FRAMEBUFFER&&(O=n.DRAW_FRAMEBUFFER),h[O]||null}function Ct(O,ht){let Et=g,It=!1;if(O){Et=d.get(ht),Et===void 0&&(Et=[],d.set(ht,Et));let Pt=O.textures;if(Et.length!==Pt.length||Et[0]!==n.COLOR_ATTACHMENT0){for(let Ot=0,re=Pt.length;Ot<re;Ot++)Et[Ot]=n.COLOR_ATTACHMENT0+Ot;Et.length=Pt.length,It=!0}}else Et[0]!==n.BACK&&(Et[0]=n.BACK,It=!0);It&&n.drawBuffers(Et)}function Yt(O){return p!==O?(n.useProgram(O),p=O,!0):!1}let $t={[Js]:n.FUNC_ADD,[Lp]:n.FUNC_SUBTRACT,[Dp]:n.FUNC_REVERSE_SUBTRACT};$t[Np]=n.MIN,$t[Up]=n.MAX;let Ht={[Fp]:n.ZERO,[Op]:n.ONE,[Bp]:n.SRC_COLOR,[Vu]:n.SRC_ALPHA,[Wp]:n.SRC_ALPHA_SATURATE,[Gp]:n.DST_COLOR,[zp]:n.DST_ALPHA,[kp]:n.ONE_MINUS_SRC_COLOR,[Wu]:n.ONE_MINUS_SRC_ALPHA,[Vp]:n.ONE_MINUS_DST_COLOR,[Hp]:n.ONE_MINUS_DST_ALPHA,[Xp]:n.CONSTANT_COLOR,[qp]:n.ONE_MINUS_CONSTANT_COLOR,[Yp]:n.CONSTANT_ALPHA,[$p]:n.ONE_MINUS_CONSTANT_ALPHA};function fe(O,ht,Et,It,Pt,Ot,re,wt,me,Kt){if(O===Zs){x===!0&&(ot(n.BLEND),x=!1);return}if(x===!1&&($(n.BLEND),x=!0),O!==Pp){if(O!==m||Kt!==I){if((_!==Js||w!==Js)&&(n.blendEquation(n.FUNC_ADD),_=Js,w=Js),Kt)switch(O){case Zr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case uo:n.blendFunc(n.ONE,n.ONE);break;case Hu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:oe("WebGLState: Invalid blending: ",O);break}else switch(O){case Zr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case uo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Hu:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gu:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",O);break}S=null,M=null,b=null,v=null,y.set(0,0,0),T=0,m=O,I=Kt}return}Pt=Pt||ht,Ot=Ot||Et,re=re||It,(ht!==_||Pt!==w)&&(n.blendEquationSeparate($t[ht],$t[Pt]),_=ht,w=Pt),(Et!==S||It!==M||Ot!==b||re!==v)&&(n.blendFuncSeparate(Ht[Et],Ht[It],Ht[Ot],Ht[re]),S=Et,M=It,b=Ot,v=re),(wt.equals(y)===!1||me!==T)&&(n.blendColor(wt.r,wt.g,wt.b,me),y.copy(wt),T=me),m=O,I=!1}function Ae(O,ht){O.side===un?ot(n.CULL_FACE):$(n.CULL_FACE);let Et=O.side===fn;ht&&(Et=!Et),Ce(Et),O.blending===Zr&&O.transparent===!1?fe(Zs):fe(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let It=O.stencilWrite;o.setTest(It),It&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Pe(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):ot(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(O){P!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),P=O)}function Re(O){O!==Rp?($(n.CULL_FACE),O!==F&&(O===zu?n.cullFace(n.BACK):O===Cp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ot(n.CULL_FACE),F=O}function Ge(O){O!==U&&(K&&n.lineWidth(O),U=O)}function Pe(O,ht,Et){O?($(n.POLYGON_OFFSET_FILL),(k!==ht||G!==Et)&&(k=ht,G=Et,a.getReversed()&&(ht=-ht,Et=-Et),n.polygonOffset(ht,Et))):ot(n.POLYGON_OFFSET_FILL)}function qe(O){O?$(n.SCISSOR_TEST):ot(n.SCISSOR_TEST)}function D(O){O===void 0&&(O=n.TEXTURE0+rt-1),lt!==O&&(n.activeTexture(O),lt=O)}function R(O,ht,Et){Et===void 0&&(lt===null?Et=n.TEXTURE0+rt-1:Et=lt);let It=Tt[Et];It===void 0&&(It={type:void 0,texture:void 0},Tt[Et]=It),(It.type!==O||It.texture!==ht)&&(lt!==Et&&(n.activeTexture(Et),lt=Et),n.bindTexture(O,ht||Y[O]),It.type=O,It.texture=ht)}function q(){let O=Tt[lt];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function et(){try{n.compressedTexImage2D(...arguments)}catch(O){oe("WebGLState:",O)}}function gt(){try{n.compressedTexImage3D(...arguments)}catch(O){oe("WebGLState:",O)}}function mt(){try{n.texSubImage2D(...arguments)}catch(O){oe("WebGLState:",O)}}function Zt(){try{n.texSubImage3D(...arguments)}catch(O){oe("WebGLState:",O)}}function Wt(){try{n.compressedTexSubImage2D(...arguments)}catch(O){oe("WebGLState:",O)}}function zt(){try{n.compressedTexSubImage3D(...arguments)}catch(O){oe("WebGLState:",O)}}function N(){try{n.texStorage2D(...arguments)}catch(O){oe("WebGLState:",O)}}function A(){try{n.texStorage3D(...arguments)}catch(O){oe("WebGLState:",O)}}function J(){try{n.texImage2D(...arguments)}catch(O){oe("WebGLState:",O)}}function Mt(){try{n.texImage3D(...arguments)}catch(O){oe("WebGLState:",O)}}function Z(O){return f[O]!==void 0?f[O]:n.getParameter(O)}function _t(O,ht){f[O]!==ht&&(n.pixelStorei(O,ht),f[O]=ht)}function St(O){ft.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),ft.copy(O))}function pt(O){X.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),X.copy(O))}function dt(O,ht){let Et=c.get(ht);Et===void 0&&(Et=new WeakMap,c.set(ht,Et));let It=Et.get(O);It===void 0&&(It=n.getUniformBlockIndex(ht,O.name),n.uniformBlockBinding(ht,It,It),Et.set(O,It))}function Rt(O,ht,Et){let Pt=c.get(ht).get(O);l[Pt]!==Et&&(n.bindBufferBase(n.UNIFORM_BUFFER,Pt,Et),l[Pt]=Et)}function Gt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},lt=null,Tt={},h={},l={},d=new WeakMap,g=[],p=null,x=!1,m=null,_=null,S=null,M=null,w=null,b=null,v=null,y=new ee(0,0,0),T=0,I=!1,P=null,F=null,U=null,k=null,G=null,ft.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:ot,bindFramebuffer:At,getBoundFramebuffer:bt,drawBuffers:Ct,useProgram:Yt,setBlending:fe,setMaterial:Ae,setFlipSided:Ce,setCullFace:Re,setLineWidth:Ge,setPolygonOffset:Pe,setScissorTest:qe,activeTexture:D,bindTexture:R,unbindTexture:q,compressedTexImage2D:et,compressedTexImage3D:gt,texImage2D:J,texImage3D:Mt,pixelStorei:_t,getParameter:Z,updateUBOMapping:dt,uniformBlockBinding:Rt,texStorage2D:N,texStorage3D:A,texSubImage2D:mt,texSubImage3D:Zt,compressedTexSubImage2D:Wt,compressedTexSubImage3D:zt,scissor:St,viewport:pt,reset:Gt}}function X1(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new te,u=new WeakMap,f=new Set,h,d=new WeakMap,g=new Set,p=new FinalizationRegistry(N=>g.delete(N)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,A){return x?new OffscreenCanvas(N,A):za("canvas")}function _(N,A,J){let Mt=1,Z=zt(N);if((Z.width>J||Z.height>J)&&(Mt=J/Math.max(Z.width,Z.height)),Mt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let _t=Math.floor(Mt*Z.width),St=Math.floor(Mt*Z.height);h===void 0&&(h=m(_t,St));let pt=A?m(_t,St):h;return pt.width=_t,pt.height=St,pt.getContext("2d").drawImage(N,0,0,_t,St),le("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+_t+"x"+St+")."),pt}else return"data"in N&&le("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),N;return N}function S(N){return N.type===Vn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function M(N){n.generateMipmap(N)}function w(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(N,A,J,Mt,Z,_t=!1){if(N!==null){if(n[N]!==void 0)return n[N];le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let St;Mt&&(St=t.get("EXT_texture_norm16"),St||le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pt=A;if(A===n.RED&&(J===n.FLOAT&&(pt=n.R32F),J===n.HALF_FLOAT&&(pt=n.R16F),J===n.UNSIGNED_BYTE&&(pt=n.R8),J===n.UNSIGNED_SHORT&&St&&(pt=St.R16_EXT),J===n.SHORT&&St&&(pt=St.R16_SNORM_EXT)),A===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(pt=n.R8UI),J===n.UNSIGNED_SHORT&&(pt=n.R16UI),J===n.UNSIGNED_INT&&(pt=n.R32UI),J===n.BYTE&&(pt=n.R8I),J===n.SHORT&&(pt=n.R16I),J===n.INT&&(pt=n.R32I)),A===n.RG&&(J===n.FLOAT&&(pt=n.RG32F),J===n.HALF_FLOAT&&(pt=n.RG16F),J===n.UNSIGNED_BYTE&&(pt=n.RG8),J===n.UNSIGNED_SHORT&&St&&(pt=St.RG16_EXT),J===n.SHORT&&St&&(pt=St.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(pt=n.RG8UI),J===n.UNSIGNED_SHORT&&(pt=n.RG16UI),J===n.UNSIGNED_INT&&(pt=n.RG32UI),J===n.BYTE&&(pt=n.RG8I),J===n.SHORT&&(pt=n.RG16I),J===n.INT&&(pt=n.RG32I)),A===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(pt=n.RGB8UI),J===n.UNSIGNED_SHORT&&(pt=n.RGB16UI),J===n.UNSIGNED_INT&&(pt=n.RGB32UI),J===n.BYTE&&(pt=n.RGB8I),J===n.SHORT&&(pt=n.RGB16I),J===n.INT&&(pt=n.RGB32I)),A===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(pt=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(pt=n.RGBA16UI),J===n.UNSIGNED_INT&&(pt=n.RGBA32UI),J===n.BYTE&&(pt=n.RGBA8I),J===n.SHORT&&(pt=n.RGBA16I),J===n.INT&&(pt=n.RGBA32I)),A===n.RGB&&(J===n.UNSIGNED_SHORT&&St&&(pt=St.RGB16_EXT),J===n.SHORT&&St&&(pt=St.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&(pt=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(pt=n.R11F_G11F_B10F)),A===n.RGBA){let dt=_t?ka:Ee.getTransfer(Z);J===n.FLOAT&&(pt=n.RGBA32F),J===n.HALF_FLOAT&&(pt=n.RGBA16F),J===n.UNSIGNED_BYTE&&(pt=dt===De?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&St&&(pt=St.RGBA16_EXT),J===n.SHORT&&St&&(pt=St.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&(pt=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(pt=n.RGB5_A1)}return(pt===n.R16F||pt===n.R32F||pt===n.RG16F||pt===n.RG32F||pt===n.RGBA16F||pt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function v(N,A){let J;return N?A===null||A===ci||A===js?J=n.DEPTH24_STENCIL8:A===Vn?J=n.DEPTH32F_STENCIL8:A===Jr&&(J=n.DEPTH24_STENCIL8,le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ci||A===js?J=n.DEPTH_COMPONENT24:A===Vn?J=n.DEPTH_COMPONENT32F:A===Jr&&(J=n.DEPTH_COMPONENT16),J}function y(N,A){return S(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ye&&N.minFilter!==Tn?Math.log2(Math.max(A.width,A.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?A.mipmaps.length:1}function T(N){let A=new WeakRef(N);i.get(N).__ref=A,g.add(A),p.register(N,A,A)}function I(N){let A=i.get(N).__ref;A!==void 0&&(g.delete(A),p.unregister(A))}function P(N){U(N.target)}function F(N){k(N.target)}function U(N){N.removeEventListener("dispose",P),I(N),rt(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&f.delete(N)}function k(N){N.removeEventListener("dispose",F),I(N),ct(N)}function G(){for(let N of g){let A=N.deref();A!==void 0&&(A.isRenderTarget===!0?k(A):U(A))}g.clear(),f.clear()}function rt(N){let A=i.get(N);if(A.__webglInit===void 0)return;let J=N.source,Mt=d.get(J);if(Mt){let Z=Mt[A.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&K(N),Object.keys(Mt).length===0&&d.delete(J)}i.remove(N)}function K(N){let A=i.get(N);n.deleteTexture(A.__webglTexture);let J=N.source,Mt=d.get(J);delete Mt[A.__cacheKey],a.memory.textures--}function ct(N){let A=i.get(N);A.__depthDisposeCallback&&A.__depthDisposeCallback();let J=N.depthTexture;if(J&&J.renderTarget===N&&U(J),N.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(A.__webglFramebuffer[Z]))for(let _t=0;_t<A.__webglFramebuffer[Z].length;_t++)n.deleteFramebuffer(A.__webglFramebuffer[Z][_t]);else n.deleteFramebuffer(A.__webglFramebuffer[Z]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[Z])}else{if(Array.isArray(A.__webglFramebuffer))for(let Z=0;Z<A.__webglFramebuffer.length;Z++)n.deleteFramebuffer(A.__webglFramebuffer[Z]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Z=0;Z<A.__webglColorRenderbuffer.length;Z++)A.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[Z]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Mt=N.textures;for(let Z=0,_t=Mt.length;Z<_t;Z++){let St=i.get(Mt[Z]);St.__webglTexture&&(n.deleteTexture(St.__webglTexture),a.memory.textures--),i.remove(Mt[Z])}i.remove(N)}let nt=0;function lt(){nt=0}function Tt(){return nt}function Ut(N){nt=N}function ae(){let N=nt;return N>=s.maxTextures&&le("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),nt+=1,N}function ft(N){let A=[];return A.push(N.wrapS),A.push(N.wrapT),A.push(N.wrapR||0),A.push(N.magFilter),A.push(N.minFilter),A.push(N.anisotropy),A.push(N.internalFormat),A.push(N.format),A.push(N.type),A.push(N.generateMipmaps),A.push(N.mipmapsAutoUpdate),A.push(N.premultiplyAlpha),A.push(N.flipY),A.push(N.unpackAlignment),A.push(N.colorSpace),A.join()}function X(N,A){let J=i.get(N);if(N.isVideoTexture&&Zt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&J.__version!==N.version){let Mt=N.image;if(Mt===null)le("WebGLRenderer: Texture marked for update but no image data found.");else if(Mt.complete===!1)le("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(J,N,A);return}}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+A)}function j(N,A){let J=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){fe(J,N,A);return}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+A)}function Y(N,A){let J=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){fe(J,N,A);return}e.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+A)}function $(N,A){let J=i.get(N);if(N.version>0&&J.__version!==N.version){Ae(J,N,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+A)}let ot={[Br]:n.REPEAT,[Mi]:n.CLAMP_TO_EDGE,[Yl]:n.MIRRORED_REPEAT},At={[Ye]:n.NEAREST,[_c]:n.NEAREST_MIPMAP_NEAREST,[ju]:n.NEAREST_MIPMAP_LINEAR,[Tn]:n.LINEAR,[Kp]:n.LINEAR_MIPMAP_NEAREST,[Ks]:n.LINEAR_MIPMAP_LINEAR},bt={[em]:n.NEVER,[od]:n.ALWAYS,[nm]:n.LESS,[rd]:n.LEQUAL,[im]:n.EQUAL,[ad]:n.GEQUAL,[sm]:n.GREATER,[rm]:n.NOTEQUAL};function Ct(N,A){let J=A.magFilter,Mt=A.minFilter;if(A.type===Vn&&A.format!==wi&&A.format!==Ci&&t.has("OES_texture_float_linear")===!1&&((J!==Ye||Mt!==Ye&&Mt!==_c)&&bi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=Ye,Mt=Mt!==Ye&&Mt!==Tn&&A.mipmaps.length>0?_c:Ye),n.texParameteri(N,n.TEXTURE_WRAP_S,ot[A.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,ot[A.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,ot[A.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,At[J]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,At[Mt]),A.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,bt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ye||A.minFilter!==ju&&A.minFilter!==Ks||A.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Yt(N,A){let J=!1;N.__webglInit===void 0&&(N.__webglInit=!0,A.addEventListener("dispose",P),T(A));let Mt=A.source,Z=d.get(Mt);Z===void 0&&(Z={},d.set(Mt,Z));let _t=ft(A);if(_t!==N.__cacheKey){Z[_t]===void 0&&(Z[_t]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,J=!0),Z[_t].usedTimes++;let St=Z[N.__cacheKey];St!==void 0&&(Z[N.__cacheKey].usedTimes--,St.usedTimes===0&&K(A)),N.__cacheKey=_t,N.__webglTexture=Z[_t].texture}return J}function $t(N,A,J){return Math.floor(Math.floor(N/J)/A)}function Ht(N,A,J,Mt){let _t=N.updateRanges;if(_t.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,J,Mt,A.data);else{_t.sort((Gt,O)=>Gt.start-O.start);let St=0;for(let Gt=1;Gt<_t.length;Gt++){let O=_t[St],ht=_t[Gt],Et=O.start+O.count,It=$t(ht.start,A.width,4),Pt=$t(O.start,A.width,4);ht.start<=Et+1&&It===Pt&&$t(ht.start+ht.count-1,A.width,4)===It?O.count=Math.max(O.count,ht.start+ht.count-O.start):(++St,_t[St]=ht)}_t.length=St+1;let pt=e.getParameter(n.UNPACK_ROW_LENGTH),dt=e.getParameter(n.UNPACK_SKIP_PIXELS),Rt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let Gt=0,O=_t.length;Gt<O;Gt++){let ht=_t[Gt],Et=Math.floor(ht.start/4),It=Math.ceil(ht.count/4),Pt=Et%A.width,Ot=Math.floor(Et/A.width),re=It,wt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ot),e.texSubImage2D(n.TEXTURE_2D,0,Pt,Ot,re,wt,J,Mt,A.data)}N.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,pt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Rt)}}function fe(N,A,J){let Mt=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Mt=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Mt=n.TEXTURE_3D);let Z=Yt(N,A),_t=A.source;e.bindTexture(Mt,N.__webglTexture,n.TEXTURE0+J);let St=i.get(_t);if(_t.version!==St.__version||Z===!0){if(e.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let wt=Ee.getPrimaries(Ee.workingColorSpace),me=A.colorSpace===$i?null:Ee.getPrimaries(A.colorSpace),Kt=A.colorSpace===$i||wt===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let dt=_(A.image,!1,s.maxTextureSize);dt=Wt(A,dt);let Rt=r.convert(A.format,A.colorSpace),Gt=r.convert(A.type),O=b(A.internalFormat,Rt,Gt,A.normalized,A.colorSpace,A.isVideoTexture);Ct(Mt,A);let ht,Et=A.mipmaps,It=A.isVideoTexture!==!0,Pt=St.__version===void 0||Z===!0,Ot=_t.dataReady,re=y(A,dt);if(A.isDepthTexture)O=v(A.format===Ci,A.type),Pt&&(It?e.texStorage2D(n.TEXTURE_2D,1,O,dt.width,dt.height):e.texImage2D(n.TEXTURE_2D,0,O,dt.width,dt.height,0,Rt,Gt,null));else if(A.isDataTexture)if(Et.length>0){It&&Pt&&e.texStorage2D(n.TEXTURE_2D,re,O,Et[0].width,Et[0].height);for(let wt=0,me=Et.length;wt<me;wt++)ht=Et[wt],It?Ot&&e.texSubImage2D(n.TEXTURE_2D,wt,0,0,ht.width,ht.height,Rt,Gt,ht.data):e.texImage2D(n.TEXTURE_2D,wt,O,ht.width,ht.height,0,Rt,Gt,ht.data);A.generateMipmaps=!1}else It?(Pt&&e.texStorage2D(n.TEXTURE_2D,re,O,dt.width,dt.height),Ot&&Ht(A,dt,Rt,Gt)):e.texImage2D(n.TEXTURE_2D,0,O,dt.width,dt.height,0,Rt,Gt,dt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){It&&Pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,re,O,Et[0].width,Et[0].height,dt.depth);for(let wt=0,me=Et.length;wt<me;wt++)if(ht=Et[wt],A.format!==ui)if(Rt!==null)if(It){if(Ot)if(A.layerUpdates.size>0){let Kt=fd(ht.width,ht.height,A.format,A.type);for(let Ft of A.layerUpdates){let he=ht.data.subarray(Ft*Kt/ht.data.BYTES_PER_ELEMENT,(Ft+1)*Kt/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,wt,0,0,Ft,ht.width,ht.height,1,Rt,he)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,wt,0,0,0,ht.width,ht.height,dt.depth,Rt,ht.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,wt,O,ht.width,ht.height,dt.depth,0,ht.data,0,0);else le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?Ot&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,wt,0,0,0,ht.width,ht.height,dt.depth,Rt,Gt,ht.data):e.texImage3D(n.TEXTURE_2D_ARRAY,wt,O,ht.width,ht.height,dt.depth,0,Rt,Gt,ht.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{It&&Pt&&e.texStorage2D(n.TEXTURE_2D,re,O,Et[0].width,Et[0].height);for(let wt=0,me=Et.length;wt<me;wt++)ht=Et[wt],A.format!==ui?Rt!==null?It?Ot&&e.compressedTexSubImage2D(n.TEXTURE_2D,wt,0,0,ht.width,ht.height,Rt,ht.data):e.compressedTexImage2D(n.TEXTURE_2D,wt,O,ht.width,ht.height,0,ht.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?Ot&&e.texSubImage2D(n.TEXTURE_2D,wt,0,0,ht.width,ht.height,Rt,Gt,ht.data):e.texImage2D(n.TEXTURE_2D,wt,O,ht.width,ht.height,0,Rt,Gt,ht.data)}else if(A.isDataArrayTexture)if(It){if(Pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,re,O,dt.width,dt.height,dt.depth),Ot)if(A.layerUpdates.size>0){let wt=fd(dt.width,dt.height,A.format,A.type);for(let me of A.layerUpdates){let Kt=dt.data.subarray(me*wt/dt.data.BYTES_PER_ELEMENT,(me+1)*wt/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,me,dt.width,dt.height,1,Rt,Gt,Kt)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Rt,Gt,dt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,O,dt.width,dt.height,dt.depth,0,Rt,Gt,dt.data);else if(A.isData3DTexture)It?(Pt&&e.texStorage3D(n.TEXTURE_3D,re,O,dt.width,dt.height,dt.depth),Ot&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Rt,Gt,dt.data)):e.texImage3D(n.TEXTURE_3D,0,O,dt.width,dt.height,dt.depth,0,Rt,Gt,dt.data);else if(A.isFramebufferTexture){if(Pt)if(It)e.texStorage2D(n.TEXTURE_2D,re,O,dt.width,dt.height);else{let wt=dt.width,me=dt.height;for(let Kt=0;Kt<re;Kt++)e.texImage2D(n.TEXTURE_2D,Kt,O,wt,me,0,Rt,Gt,null),wt>>=1,me>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let wt=n.canvas;if(wt.getAttribute("content")!=="drawable"&&wt.setAttribute("content","drawable"),dt.hasAttribute("drawable")||dt.setAttribute("drawable",""),dt.parentNode!==wt){wt.appendChild(dt),f.add(A),wt.onpaint=he=>{let Ze=he.changedElements;for(let Fn of f)Ze.includes(Fn.image)&&(Fn.needsUpdate=!0)},wt.requestPaint();return}let me;try{me=wt.getElementImageDefaultSize(dt)}catch(he){if(he.name!=="InvalidStateError")throw he;wt.requestPaint();return}let Kt=Math.ceil(me.width),Ft=Math.ceil(me.height);if(Kt===0||Ft===0)return;(Pt||N.__width!==Kt||N.__height!==Ft)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Kt,Ft,0,n.RGBA,n.UNSIGNED_BYTE,null),N.__width=Kt,N.__height=Ft),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,dt,{width:Kt,height:Ft}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Et.length>0){if(It&&Pt){let wt=zt(Et[0]);e.texStorage2D(n.TEXTURE_2D,re,O,wt.width,wt.height)}for(let wt=0,me=Et.length;wt<me;wt++)ht=Et[wt],It?Ot&&e.texSubImage2D(n.TEXTURE_2D,wt,0,0,Rt,Gt,ht):e.texImage2D(n.TEXTURE_2D,wt,O,Rt,Gt,ht);A.generateMipmaps=!1}else if(It){if(Pt){let wt=zt(dt);e.texStorage2D(n.TEXTURE_2D,re,O,wt.width,wt.height)}Ot&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Rt,Gt,dt)}else e.texImage2D(n.TEXTURE_2D,0,O,Rt,Gt,dt);S(A)&&A.mipmapsAutoUpdate===!0&&M(Mt),St.__version=_t.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function Ae(N,A,J){if(A.image.length!==6)return;let Mt=Yt(N,A),Z=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+J);let _t=i.get(Z);if(Z.version!==_t.__version||Mt===!0){e.activeTexture(n.TEXTURE0+J);let St=Ee.getPrimaries(Ee.workingColorSpace),pt=A.colorSpace===$i?null:Ee.getPrimaries(A.colorSpace),dt=A.colorSpace===$i||St===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Rt=A.isCompressedTexture||A.image[0].isCompressedTexture,Gt=A.image[0]&&A.image[0].isDataTexture,O=[];for(let Ft=0;Ft<6;Ft++)!Rt&&!Gt?O[Ft]=_(A.image[Ft],!0,s.maxCubemapSize):O[Ft]=Gt?A.image[Ft].image:A.image[Ft],O[Ft]=Wt(A,O[Ft]);let ht=O[0],Et=r.convert(A.format,A.colorSpace),It=r.convert(A.type),Pt=b(A.internalFormat,Et,It,A.normalized,A.colorSpace),Ot=A.isVideoTexture!==!0,re=_t.__version===void 0||Mt===!0,wt=Z.dataReady,me=y(A,ht);Ct(n.TEXTURE_CUBE_MAP,A);let Kt;if(A.isDepthTexture){if(Pt=v(A.format===Ci,A.type),re)if(Ot)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Pt,ht.width,ht.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Pt,ht.width,ht.height,0,Et,It,null)}else if(Rt){Ot&&re&&e.texStorage2D(n.TEXTURE_CUBE_MAP,me,Pt,ht.width,ht.height);for(let Ft=0;Ft<6;Ft++){Kt=O[Ft].mipmaps;for(let he=0;he<Kt.length;he++){let Ze=Kt[he];A.format!==ui?Et!==null?Ot?wt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,he,0,0,Ze.width,Ze.height,Et,Ze.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,he,Pt,Ze.width,Ze.height,0,Ze.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,he,0,0,Ze.width,Ze.height,Et,It,Ze.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,he,Pt,Ze.width,Ze.height,0,Et,It,Ze.data)}}}else{if(Kt=A.mipmaps,Ot&&re){Kt.length>0&&me++;let Ft=zt(O[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,me,Pt,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(Gt){Ot?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,O[Ft].width,O[Ft].height,Et,It,O[Ft].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Pt,O[Ft].width,O[Ft].height,0,Et,It,O[Ft].data);for(let he=0;he<Kt.length;he++){let Fn=Kt[he].image[Ft].image;Ot?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,he+1,0,0,Fn.width,Fn.height,Et,It,Fn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,he+1,Pt,Fn.width,Fn.height,0,Et,It,Fn.data)}}else{Ot?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,Et,It,O[Ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Pt,Et,It,O[Ft]);for(let he=0;he<Kt.length;he++){let Ze=Kt[he];Ot?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,he+1,0,0,Et,It,Ze.image[Ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,he+1,Pt,Et,It,Ze.image[Ft])}}}S(A)&&A.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),_t.__version=Z.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function Ce(N,A,J,Mt,Z,_t){let St=r.convert(J.format,J.colorSpace),pt=r.convert(J.type),dt=b(J.internalFormat,St,pt,J.normalized,J.colorSpace),Rt=i.get(A),Gt=i.get(J);if(Gt.__renderTarget=A,!Rt.__hasExternalTextures){let O=Math.max(1,A.width>>_t),ht=Math.max(1,A.height>>_t);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?e.texImage3D(Z,_t,dt,O,ht,A.depth,0,St,pt,null):e.texImage2D(Z,_t,dt,O,ht,0,St,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),mt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Mt,Z,Gt.__webglTexture,0,gt(A)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Mt,Z,Gt.__webglTexture,_t),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Re(N,A,J){if(n.bindRenderbuffer(n.RENDERBUFFER,N),A.depthBuffer){let Mt=A.depthTexture,Z=Mt&&Mt.isDepthTexture?Mt.type:null,_t=v(A.stencilBuffer,Z),St=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;mt(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt(A),_t,A.width,A.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt(A),_t,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,_t,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,N)}else{let Mt=A.textures;for(let Z=0;Z<Mt.length;Z++){let _t=Mt[Z],St=r.convert(_t.format,_t.colorSpace),pt=r.convert(_t.type),dt=b(_t.internalFormat,St,pt,_t.normalized,_t.colorSpace);mt(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt(A),dt,A.width,A.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt(A),dt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,dt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ge(N,A,J){let Mt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=i.get(A.depthTexture);Z.__renderTarget=A;let _t=Mt?A.depthTexture.image[0]:A.depthTexture.image;(!Z.__webglTexture||_t.width!==A.width||_t.height!==A.height)&&(_t.width=A.width,_t.height=A.height,A.depthTexture.needsUpdate=!0),Mt?$(A.depthTexture,0):X(A.depthTexture,0);let St=Z.__webglTexture,pt=gt(A),dt=Mt?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,Rt=A.depthTexture.format===Ci?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===wi)mt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Rt,dt,St,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,Rt,dt,St,0);else if(A.depthTexture.format===Ci)mt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Rt,dt,St,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,Rt,dt,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pe(N){let A=i.get(N),J=N.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==N.depthTexture){let Mt=N.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Mt){let Z=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Mt.removeEventListener("dispose",Z)};Mt.addEventListener("dispose",Z),A.__depthDisposeCallback=Z}A.__boundDepthTexture=Mt}if(N.depthTexture&&!A.__autoAllocateDepthBuffer)if(J)for(let Mt=0;Mt<6;Mt++)Ge(A.__webglFramebuffer[Mt],N,Mt);else N.texture.mipmaps.length>0?Ge(A.__webglFramebuffer[0],N,0):Ge(A.__webglFramebuffer,N,0);else if(J){A.__webglDepthbuffer=[];for(let Mt=0;Mt<6;Mt++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[Mt]),A.__webglDepthbuffer[Mt]===void 0)A.__webglDepthbuffer[Mt]=n.createRenderbuffer(),Re(A.__webglDepthbuffer[Mt],N,!1);else{let Z=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=A.__webglDepthbuffer[Mt];n.bindRenderbuffer(n.RENDERBUFFER,_t),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,_t)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Re(A.__webglDepthbuffer,N,!1);else{let Z=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_t),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,_t)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function qe(N,A,J){let Mt=i.get(N);A!==void 0&&Ce(Mt.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&Pe(N)}function D(N){let A=N.texture,J=i.get(N),Mt=i.get(A);N.addEventListener("dispose",F),T(N);let Z=N.textures,_t=N.isWebGLCubeRenderTarget===!0,St=Z.length>1;if(St||(Mt.__webglTexture===void 0&&(Mt.__webglTexture=n.createTexture()),Mt.__version=A.version,a.memory.textures++),_t){J.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(A.mipmaps.length>0){J.__webglFramebuffer[pt]=[];for(let dt=0;dt<A.mipmaps.length;dt++)J.__webglFramebuffer[pt][dt]=n.createFramebuffer()}else J.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(A.mipmaps.length>0){J.__webglFramebuffer=[];for(let pt=0;pt<A.mipmaps.length;pt++)J.__webglFramebuffer[pt]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(St)for(let pt=0,dt=Z.length;pt<dt;pt++){let Rt=i.get(Z[pt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=n.createTexture(),a.memory.textures++)}if(N.samples>0&&mt(N)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let pt=0;pt<Z.length;pt++){let dt=Z[pt];J.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[pt]);let Rt=r.convert(dt.format,dt.colorSpace),Gt=r.convert(dt.type),O=b(dt.internalFormat,Rt,Gt,dt.normalized,dt.colorSpace,N.isXRRenderTarget===!0),ht=gt(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,O,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,J.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),Re(J.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_t){e.bindTexture(n.TEXTURE_CUBE_MAP,Mt.__webglTexture),Ct(n.TEXTURE_CUBE_MAP,A);for(let pt=0;pt<6;pt++)if(A.mipmaps.length>0)for(let dt=0;dt<A.mipmaps.length;dt++)Ce(J.__webglFramebuffer[pt][dt],N,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,dt);else Ce(J.__webglFramebuffer[pt],N,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);S(A)?M(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(St){for(let pt=0,dt=Z.length;pt<dt;pt++){let Rt=Z[pt],Gt=i.get(Rt),O=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(O=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(O,Gt.__webglTexture),Ct(O,Rt),Ce(J.__webglFramebuffer,N,Rt,n.COLOR_ATTACHMENT0+pt,O,0),S(Rt)&&M(O)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(pt=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,Mt.__webglTexture),Ct(pt,A),A.mipmaps.length>0)for(let dt=0;dt<A.mipmaps.length;dt++)Ce(J.__webglFramebuffer[dt],N,A,n.COLOR_ATTACHMENT0,pt,dt);else Ce(J.__webglFramebuffer,N,A,n.COLOR_ATTACHMENT0,pt,0);S(A)?M(pt):A.mipmaps.length>0&&n.texParameteri(pt,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&Pe(N)}function R(N){let A=N.textures;for(let J=0,Mt=A.length;J<Mt;J++){let Z=A[J];if(S(Z)&&Z.mipmapsAutoUpdate===!0){let _t=w(N),St=i.get(Z).__webglTexture;e.bindTexture(_t,St),M(_t),e.unbindTexture()}}}let q=[];function et(N){if(N.samples>0){if(mt(N)===!1){let A=N.textures,J=N.width,Mt=N.height,Z=n.COLOR_BUFFER_BIT,_t=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=i.get(N),pt=A.length>1;if(pt)for(let Rt=0;Rt<A.length;Rt++)e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Rt=0;Rt<A.length;Rt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,St.__webglColorRenderbuffer[Rt]);let Gt=i.get(A[Rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Gt,0)}n.blitFramebuffer(0,0,J,Mt,0,0,J,Mt,Z,n.NEAREST),l===!0&&(q.length=0,q.push(n.COLOR_ATTACHMENT0+Rt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&q.push(_t),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,q))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let Rt=0;Rt<A.length;Rt++){e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,St.__webglColorRenderbuffer[Rt]);let Gt=i.get(A[Rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,Gt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let A=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function gt(N){return Math.min(s.maxSamples,N.samples)}function mt(N){let A=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Zt(N){let A=a.render.frame;u.get(N)!==A&&(u.set(N,A),N.update())}function Wt(N,A){let J=N.colorSpace,Mt=N.format,Z=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||J!==Ba&&J!==$i&&(Ee.getTransfer(J)===De?(Mt!==ui||Z!==Dn)&&le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",J)),A}function zt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=ae,this.resetTextureUnits=lt,this.getTextureUnits=Tt,this.setTextureUnits=Ut,this.setTexture2D=X,this.setTexture2DArray=j,this.setTexture3D=Y,this.setTextureCube=$,this.rebindTextures=qe,this.setupRenderTarget=D,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=mt,this.dispose=G}function q1(n,t){function e(i,s=$i){let r,a=Ee.getTransfer(s);if(i===Dn)return n.UNSIGNED_BYTE;if(i===yc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Mc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ed)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===nd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Qu)return n.BYTE;if(i===td)return n.SHORT;if(i===Jr)return n.UNSIGNED_SHORT;if(i===vc)return n.INT;if(i===ci)return n.UNSIGNED_INT;if(i===Vn)return n.FLOAT;if(i===hi)return n.HALF_FLOAT;if(i===id)return n.ALPHA;if(i===sd)return n.RGB;if(i===ui)return n.RGBA;if(i===wi)return n.DEPTH_COMPONENT;if(i===Ci)return n.DEPTH_STENCIL;if(i===bc)return n.RED;if(i===Sc)return n.RED_INTEGER;if(i===ms)return n.RG;if(i===wc)return n.RG_INTEGER;if(i===Tc)return n.RGBA_INTEGER;if(i===xo||i===_o||i===vo||i===yo)if(a===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ec||i===Ac||i===Rc||i===Cc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ic||i===Pc||i===Lc||i===Dc||i===Nc||i===Mo||i===Uc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ic||i===Pc)return a===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Lc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Dc)return r.COMPRESSED_R11_EAC;if(i===Nc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Mo)return r.COMPRESSED_RG11_EAC;if(i===Uc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Fc||i===Oc||i===Bc||i===kc||i===zc||i===Hc||i===Gc||i===Vc||i===Wc||i===Xc||i===qc||i===Yc||i===$c||i===Zc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Fc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Oc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Bc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===kc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$c)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jc||i===Kc||i===jc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Jc)return a===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Qc||i===th||i===bo||i===eh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Qc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===th)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===eh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===js?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Y1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$1=`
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

}`,Rd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new to(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ln({vertexShader:Y1,fragmentShader:$1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ue(new _n(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cd=class extends Ti{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,g=null,p=typeof XRWebGLBinding<"u",x=new Rd,m={},_=e.getContextAttributes(),S=null,M=null,w=[],b=[],v=new te,y=null,T=null,I=new wn;I.viewport=new Oe;let P=new wn;P.viewport=new Oe;let F=[I,P],U=new gc,k=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ft){let X=w[ft];return X===void 0&&(X=new Gr,w[ft]=X),X.getTargetRaySpace()},this.getControllerGrip=function(ft){let X=w[ft];return X===void 0&&(X=new Gr,w[ft]=X),X.getGripSpace()},this.getHand=function(ft){let X=w[ft];return X===void 0&&(X=new Gr,w[ft]=X),X.getHandSpace()};function rt(ft){let X=b.indexOf(ft.inputSource);if(X===-1)return;let j=w[X];j!==void 0&&(j.update(ft.inputSource,ft.frame,c||a),j.dispatchEvent({type:ft.type,data:ft.inputSource}))}function K(){s.removeEventListener("select",rt),s.removeEventListener("selectstart",rt),s.removeEventListener("selectend",rt),s.removeEventListener("squeeze",rt),s.removeEventListener("squeezestart",rt),s.removeEventListener("squeezeend",rt),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",ct);for(let ft=0;ft<w.length;ft++){let X=b[ft];X!==null&&(b[ft]=null,w[ft].disconnect(X))}k=null,G=null,x.reset();for(let ft in m)delete m[ft];if(t.setRenderTarget(S),d=null,h=null,f=null,s=null,M=null,ae.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(v.width,v.height,!1),T!==null){let ft=T.camera;ft.fov=T.fov,ft.zoom=T.zoom,ft.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ft){r=ft,i.isPresenting===!0&&le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ft){o=ft,i.isPresenting===!0&&le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ft){c=ft},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&p&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ft){if(s=ft,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",rt),s.addEventListener("selectstart",rt),s.addEventListener("selectend",rt),s.addEventListener("squeeze",rt),s.addEventListener("squeezestart",rt),s.addEventListener("squeezeend",rt),s.addEventListener("end",K),s.addEventListener("inputsourceschange",ct),_.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(v),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,Y=null,$=null;_.depth&&($=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=_.stencil?Ci:wi,Y=_.stencil?js:ci);let ot={colorFormat:e.RGBA8,depthFormat:$,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(ot),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new zn(h.textureWidth,h.textureHeight,{format:ui,type:Dn,depthTexture:new Xi(h.textureWidth,h.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let j={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new zn(d.framebufferWidth,d.framebufferHeight,{format:ui,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ae.setContext(s),ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ct(ft){for(let X=0;X<ft.removed.length;X++){let j=ft.removed[X],Y=b.indexOf(j);Y>=0&&(b[Y]=null,w[Y].disconnect(j))}for(let X=0;X<ft.added.length;X++){let j=ft.added[X],Y=b.indexOf(j);if(Y===-1){for(let ot=0;ot<w.length;ot++)if(ot>=b.length){b.push(j),Y=ot;break}else if(b[ot]===null){b[ot]=j,Y=ot;break}if(Y===-1)break}let $=w[Y];$&&$.connect(j)}}function nt(ft,X){X===null?ft.matrixWorld.copy(ft.matrix):ft.matrixWorld.multiplyMatrices(X.matrixWorld,ft.matrix),ft.matrixWorldInverse.copy(ft.matrixWorld).invert()}this.updateCamera=function(ft){if(s===null)return;let X=ft.near,j=ft.far;x.texture!==null&&(x.depthNear>0&&(X=x.depthNear),x.depthFar>0&&(j=x.depthFar)),U.near=P.near=I.near=X,U.far=P.far=I.far=j,(k!==U.near||G!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),k=U.near,G=U.far),U.layers.mask=ft.layers.mask|6,I.layers.mask=U.layers.mask&-5,P.layers.mask=U.layers.mask&-3;let Y=ft.parent,$=U.cameras;nt(U,Y);for(let ot=0;ot<$.length;ot++)nt($[ot],Y);U.projectionMatrix.copy(I.projectionMatrix),U.projectionMatrixInverse.copy(I.projectionMatrixInverse),T===null&&ft.isPerspectiveCamera&&(T={camera:ft,fov:ft.fov,zoom:ft.zoom}),lt(ft,U,Y)};function lt(ft,X,j){j===null?ft.matrix.copy(X.matrixWorld):(ft.matrix.copy(j.matrixWorld),ft.matrix.invert(),ft.matrix.multiply(X.matrixWorld)),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.updateMatrixWorld(!0),ft.projectionMatrix.copy(X.projectionMatrix),ft.projectionMatrixInverse.copy(X.projectionMatrixInverse),ft.isPerspectiveCamera&&(ft.fov=Zl*2*Math.atan(1/ft.projectionMatrix.elements[5]),ft.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(ft){l=ft,h!==null&&(h.fixedFoveation=ft),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ft)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(U)},this.getCameraTexture=function(ft){return m[ft]};let Tt=null;function Ut(ft,X){if(u=X.getViewerPose(c||a),g=X,u!==null){let j=u.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Y=!1;j.length!==U.cameras.length&&(U.cameras.length=0,Y=!0);for(let bt=0;bt<j.length;bt++){let Ct=j[bt],Yt=null;if(d!==null)Yt=d.getViewport(Ct);else{let Ht=f.getViewSubImage(h,Ct);Yt=Ht.viewport,bt===0&&(t.setRenderTargetTextures(M,Ht.colorTexture,Ht.depthStencilTexture),t.setRenderTarget(M))}let $t=F[bt];$t===void 0&&($t=new wn,$t.layers.enable(bt),$t.viewport=new Oe,F[bt]=$t),$t.matrix.fromArray(Ct.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(Ct.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),bt===0&&(U.matrix.copy($t.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Y===!0&&U.cameras.push($t)}let $=s.enabledFeatures;if($&&$.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&p){f=i.getBinding();let bt=f.getDepthInformation(j[0]);bt&&bt.isValid&&bt.texture&&x.init(bt,s.renderState)}if($&&$.includes("camera-access")&&p){t.state.unbindTexture(),f=i.getBinding();for(let bt=0;bt<j.length;bt++){let Ct=j[bt].camera;if(Ct){let Yt=m[Ct];Yt||(Yt=new to,m[Ct]=Yt);let $t=f.getCameraImage(Ct);Yt.sourceTexture=$t}}}}for(let j=0;j<w.length;j++){let Y=b[j],$=w[j];Y!==null&&$!==void 0&&$.update(Y,X,c||a)}Tt&&Tt(ft,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),g=null}let ae=new Bm;ae.setAnimationLoop(Ut),this.setAnimationLoop=function(ft){Tt=ft},this.dispose=function(){}}},Z1=new xe,$m=new ue;$m.set(-1,0,0,0,1,0,0,0,1);function J1(n,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function i(x,m){m.color.getRGB(x.fogColor.value,hd(n)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,_,S,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(x,m):m.isMeshLambertMaterial?(r(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(x,m),f(x,m)):m.isMeshPhongMaterial?(r(x,m),u(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(x,m),h(x,m),m.isMeshPhysicalMaterial&&d(x,m,M)):m.isMeshMatcapMaterial?(r(x,m),g(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),p(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?l(x,m,_,S):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===fn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===fn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let _=t.get(m),S=_.envMap,M=_.envMapRotation;S&&(x.envMap.value=S,x.envMapRotation.value.setFromMatrix4(Z1.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply($m),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,_,S){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*_,x.scale.value=S*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function u(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function f(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function h(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function d(x,m,_){x.ior.value=m.ior,m.diffuseRoughness>0&&(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===fn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,m){m.matcap&&(x.matcap.value=m.matcap)}function p(x,m){let _=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function K1(n,t,e,i){let s={},r={};function a(_,S){let M=S.program;i.uniformBlockBinding(_,M,s[_.id])}function o(_,S){let M=s[_.id];M===void 0&&(g(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",x));let w=S.program;i.updateUBOMapping(_,w);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let S=n.createBuffer(),M=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(_){let S=s[_.id],M=_.uniforms,w=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let b=0,v=M.length;b<v;b++){let y=M[b];if(Array.isArray(y))for(let T=0,I=y.length;T<I;T++)u(y[T],b,T,w);else u(y,b,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,S,M,w){if(h(_,S,M,w)===!0){let b=_.__offset,v=_.value;if(Array.isArray(v)){let y=0;for(let T=0;T<v.length;T++){let I=v[T],P=p(I,!0);f(I,_.__data,y),y+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,_.__data)}}function f(_,S,M){typeof _=="number"||typeof _=="boolean"?S[M]=_:_.isMatrix3?(S[M]=_.elements[0],S[M+1]=_.elements[1],S[M+2]=_.elements[2],S[M+3]=0,S[M+4]=_.elements[3],S[M+5]=_.elements[4],S[M+6]=_.elements[5],S[M+7]=0,S[M+8]=_.elements[6],S[M+9]=_.elements[7],S[M+10]=_.elements[8],S[M+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-M),M):_.toArray(S,M)}function h(_,S,M,w){let b=_.value,v=S+"_"+M;if(Array.isArray(b)){w[v]===void 0&&(w[v]=[]);let y=w[v],T=!1;for(let I=0;I<b.length;I++)d(b[I],y,I)===!0&&(T=!0);return T}return d(b,w,v)}function d(_,S,M){if(S[M]===void 0)return typeof _=="number"||typeof _=="boolean"?S[M]=_:ArrayBuffer.isView(_)?S[M]=_.slice():S[M]=_.clone(),!0;{let w=S[M];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return S[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function g(_){let S=_.uniforms,M=0,w=16;for(let v=0,y=S.length;v<y;v++){let T=Array.isArray(S[v])?S[v]:[S[v]];for(let I=0,P=T.length;I<P;I++){let F=T[I],U=Array.isArray(F.value)?F.value:[F.value],k=Array.isArray(S[v])||Array.isArray(F.value),G=M;for(let K=0,ct=U.length;K<ct;K++){let nt=U[K],lt=p(nt,k),Tt=M%w,Ut=Tt%lt.boundary,ae=Tt+Ut;M+=Ut,ae!==0&&w-ae<lt.storage&&(M+=w-ae),K===0&&(G=M),M+=lt.storage}let rt=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new rt((M-G)/Float32Array.BYTES_PER_ELEMENT),F.__offset=G}}let b=M%w;return b>0&&(M+=w-b),_.__size=M,_.__cache={},this}function p(_,S){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):le("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function x(_){let S=_.target;S.removeEventListener("dispose",x),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var j1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function Q1(){return Ii===null&&(Ii=new Ja(j1,16,16,ms,hi),Ii.name="DFG_LUT",Ii.minFilter=Tn,Ii.magFilter=Tn,Ii.wrapS=Mi,Ii.wrapT=Mi,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var lh=class{constructor(t={}){let{canvas:e=am(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Dn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let p=d,x=new Set([Tc,wc,Sc]),m=new Set([Dn,ci,Jr,js,yc,Mc]),_=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,v=[],y=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,P=!1,F=null,U=null,k=null,G=null;this._outputColorSpace=cn;let rt=0,K=0,ct=null,nt=-1,lt=null,Tt=new Oe,Ut=new Oe,ae=null,ft=new ee(0),X=0,j=e.width,Y=e.height,$=1,ot=null,At=null,bt=new Oe(0,0,j,Y),Ct=new Oe(0,0,j,Y),Yt=!1,$t=new cs,Ht=new tc,fe=!1,Ae=!1,Ce=new xe,Re=new W,Ge=new Oe,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qe=!1;function D(){return ct===null?$:1}let R=i;function q(C,H){return e.getContext(C,H)}let et,gt,mt,Zt,Wt,zt,N,A,J,Mt,Z,_t,St,pt,dt,Rt,Gt,O,ht,Et,It,Pt,Ot;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",me,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),R===null){let H="webgl2";if(R=q(H,C),R===null)throw q(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(C){throw e.removeEventListener("webglcontextlost",me,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),oe("WebGLRenderer: "+C.message),C}function re(){et=new hy(R),et.init(),It=new q1(R,et),gt=new Qv(R,et,t,It),mt=new W1(R,et),gt.reversedDepthBuffer&&h&&mt.buffers.depth.setReversed(!0),U=R.createFramebuffer(),k=R.createFramebuffer(),G=R.createFramebuffer(),Zt=new fy(R),Wt=new I1,zt=new X1(R,et,mt,Wt,gt,It,Zt),N=new cy(I),A=new dx(R),Pt=new Kv(R,A),J=new uy(R,A,Zt,Pt),Mt=new my(R,J,A,Pt,Zt),O=new py(R,gt,zt),dt=new ty(Wt),Z=new C1(I,N,et,gt,Pt,dt),_t=new J1(I,Wt),St=new L1,pt=new B1(et),Gt=new Jv(I,N,mt,Mt,g,l),Rt=new V1(I,Mt,gt),Ot=new K1(R,Zt,gt,mt),ht=new jv(R,et,Zt),Et=new dy(R,et,Zt),Zt.programs=Z.programs,I.capabilities=gt,I.extensions=et,I.properties=Wt,I.renderLists=St,I.shadowMap=Rt,I.state=mt,I.info=Zt}p!==Dn&&(T=new xy(p,e.width,e.height,o,s,r));let wt=new Cd(I,R);this.xr=wt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let C=et.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=et.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(C){C===void 0||C===$||($=C,this.setSize(j,Y,!1))},this.getSize=function(C){return C.set(j,Y)},this.setSize=function(C,H,at=!0){if(wt.isPresenting){le("WebGLRenderer: Can't change size while VR device is presenting.");return}j=C,Y=H,e.width=Math.floor(C*$),e.height=Math.floor(H*$),at===!0&&(e.style.width=C+"px",e.style.height=H+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(j*$,Y*$).floor()},this.setDrawingBufferSize=function(C,H,at){j=C,Y=H,$=at,e.width=Math.floor(C*at),e.height=Math.floor(H*at),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,C,H)},this.setEffects=function(C){if(p===Dn){oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let H=0;H<C.length;H++)if(C[H].isOutputPass===!0){le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(Tt)},this.getViewport=function(C){return C.copy(bt)},this.setViewport=function(C,H,at,tt){C.isVector4?bt.set(C.x,C.y,C.z,C.w):bt.set(C,H,at,tt),mt.viewport(Tt.copy(bt).multiplyScalar(D()).round())},this.getScissor=function(C){return C.copy(Ct)},this.setScissor=function(C,H,at,tt){C.isVector4?Ct.set(C.x,C.y,C.z,C.w):Ct.set(C,H,at,tt),mt.scissor(Ut.copy(Ct).multiplyScalar(D()).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(C){mt.setScissorTest(Yt=C)},this.setOpaqueSort=function(C){ot=C},this.setTransparentSort=function(C){At=C},this.getClearColor=function(C){return C.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor(...arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,at=!0){let tt=0;if(C){let it=!1;if(ct!==null){let Lt=ct.texture.format;it=x.has(Lt)}if(it){let Lt=ct.texture.type,Vt=m.has(Lt),Dt=Gt.getClearColor(),Bt=Gt.getClearAlpha(),ne=Dt.r,ie=Dt.g,ve=Dt.b;Vt?(_[0]=ne,_[1]=ie,_[2]=ve,_[3]=Bt,R.clearBufferuiv(R.COLOR,0,_)):(S[0]=ne,S[1]=ie,S[2]=ve,S[3]=Bt,R.clearBufferiv(R.COLOR,0,S))}else tt|=R.COLOR_BUFFER_BIT}H&&(tt|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),at&&(tt|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&R.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),F=C},this.dispose=function(){e.removeEventListener("webglcontextlost",me,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),T!==null&&T.dispose(),Gt.dispose(),St.dispose(),pt.dispose(),zt.dispose(),Wt.dispose(),N.dispose(),Mt.dispose(),J.dispose(),Pt.dispose(),Ot.dispose(),Z.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",$n),wt.removeEventListener("sessionend",al),ei.stop()};function me(C){C.preventDefault(),Ha("WebGLRenderer: Context Lost."),P=!0}function Kt(){Ha("WebGLRenderer: Context Restored."),P=!1;let C=Zt.autoReset,H=Rt.enabled,at=Rt.autoUpdate,tt=Rt.needsUpdate,it=Rt.type;re(),Zt.autoReset=C,Rt.enabled=H,Rt.autoUpdate=at,Rt.needsUpdate=tt,Rt.type=it}function Ft(C){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function he(C){let H=C.target;H.removeEventListener("dispose",he),Ze(H)}function Ze(C){Fn(C),Wt.remove(C)}function Fn(C){let H=Wt.get(C).programs;H!==void 0&&(H.forEach(function(at){Z.releaseProgram(at)}),(C.isShaderMaterial||C.isNodeMaterial)&&Z.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,at,tt,it,Lt){H===null&&(H=Pe);let Vt=it.isMesh&&it.matrixWorld.determinantAffine()<0,Dt=mr(C,H,at,tt,it);mt.setMaterial(tt,Vt);let Bt=at.index,ne=1;if(tt.wireframe===!0){if(Bt=J.getWireframeAttribute(at),Bt===void 0)return;ne=2}let ie=at.drawRange,ve=at.attributes.position,qt=ie.start*ne,_e=(ie.start+ie.count)*ne;Lt!==null&&(qt=Math.max(qt,Lt.start*ne),_e=Math.min(_e,(Lt.start+Lt.count)*ne)),Bt!==null?(qt=Math.max(qt,0),_e=Math.min(_e,Bt.count)):ve!=null&&(qt=Math.max(qt,0),_e=Math.min(_e,ve.count));let E=_e-qt;if(E<0||E===1/0)return;Pt.setup(it,tt,Dt,at,Bt);let B,V=ht;if(Bt!==null&&(B=A.get(Bt),V=Et,V.setIndex(B)),it.isMesh)tt.wireframe===!0?(mt.setLineWidth(tt.wireframeLinewidth*D()),V.setMode(R.LINES)):V.setMode(R.TRIANGLES);else if(it.isLine){let Q=tt.linewidth;Q===void 0&&(Q=1),mt.setLineWidth(Q*D()),it.isLineSegments?V.setMode(R.LINES):it.isLineLoop?V.setMode(R.LINE_LOOP):V.setMode(R.LINE_STRIP)}else it.isPoints?V.setMode(R.POINTS):it.isSprite&&V.setMode(R.TRIANGLES);if(it.isBatchedMesh)if(et.get("WEBGL_multi_draw"))V.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let Q=it._multiDrawStarts,z=it._multiDrawCounts,st=it._multiDrawCount,ut=Bt?A.get(Bt).bytesPerElement:1,vt=Wt.get(tt).currentProgram.getUniforms();for(let xt=0;xt<st;xt++)vt.setValue(R,"_gl_DrawID",xt),V.render(Q[xt]/ut,z[xt])}else if(it.isInstancedMesh)V.renderInstances(qt,E,it.count);else if(at.isInstancedBufferGeometry){let Q=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,z=Math.min(at.instanceCount,Q);V.renderInstances(qt,E,z)}else V.render(qt,E)};function Ui(C,H,at,tt){F!==null&&C.isNodeMaterial&&F.setObject(tt,C),fe===!0&&dt.setState(C,at,!1),C.transparent===!0&&C.side===un&&C.forceSinglePass===!1?(C.side=fn,C.needsUpdate=!0,On(C,H,tt),C.side=fs,C.needsUpdate=!0,On(C,H,tt),C.side=un):On(C,H,tt)}this.compile=function(C,H,at=null){at===null&&(at=C),F!==null&&F.renderStart(C,H,at),b=pt.get(at),b.init(H),y.push(b),at.traverseVisible(function(it){it.isLight&&it.layers.test(H.layers)&&(b.pushLight(it),it.castShadow&&b.pushShadow(it))}),C!==at&&C.traverseVisible(function(it){it.isLight&&it.layers.test(H.layers)&&(b.pushLight(it),it.castShadow&&b.pushShadow(it))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),Ae=this.localClippingEnabled,fe=dt.init(this.clippingPlanes,Ae),fe===!0&&dt.setGlobalState(this.clippingPlanes,H),F!==null&&Rt.render(b.state.shadowsArray,at,H);let tt=new Set;return C.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let Lt=it.material;if(Lt)if(Array.isArray(Lt))for(let Vt=0;Vt<Lt.length;Vt++){let Dt=Lt[Vt];Ui(Dt,at,H,it),tt.add(Dt)}else Ui(Lt,at,H,it),tt.add(Lt)}),b=y.pop(),F!==null&&F.renderEnd(),tt},this.compileAsync=function(C,H,at=null){let tt=this.compile(C,H,at);return new Promise(it=>{function Lt(){if(tt.forEach(function(Vt){let Bt=Wt.get(Vt).currentProgram;(Bt===void 0||Bt.isReady())&&tt.delete(Vt)}),tt.size===0){it(C);return}setTimeout(Lt,10)}et.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let pr=null;function ru(C){pr&&pr(C)}function $n(){ei.stop()}function al(){ei.start()}let ei=new Bm;ei.setAnimationLoop(ru),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(C){pr=C,wt.setAnimationLoop(C),C===null?ei.stop():ei.start()},wt.addEventListener("sessionstart",$n),wt.addEventListener("sessionend",al),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;F!==null&&F.renderStart(C,H);let at=wt.enabled===!0&&wt.isPresenting===!0,tt=T!==null&&(ct===null||at)&&T.begin(I,ct);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(H),H=wt.getCamera()),C.isScene===!0&&C.onBeforeRender(I,C,H,ct),b=pt.get(C,y.length),b.init(H),b.state.textureUnits=zt.getTextureUnits(),y.push(b),Ce.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Ht.setFromArrayCamera(H):$t.setFromProjectionMatrix(Ce,Jn,H.reversedDepth),Ae=this.localClippingEnabled,fe=dt.init(this.clippingPlanes,Ae),w=St.get(C,v.length),w.init(),v.push(w),this.info.render.frame++,wt.enabled===!0&&wt.isPresenting===!0){let Vt=I.xr.getDepthSensingMesh();Vt!==null&&Is(Vt,H,-1/0,I.sortObjects)}Is(C,H,0,I.sortObjects),w.finish(),F!==null&&F.updateLights(b.state.lightsArray),I.sortObjects===!0&&w.sort(ot,At),qe=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,qe&&Gt.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),fe===!0&&dt.beginShadows();let it=b.state.shadowsArray;if(Rt.render(it,C,H),fe===!0&&dt.endShadows(),(tt&&T.hasRenderPass())===!1){let Vt=w.opaque,Dt=w.transmissive;if(b.setupLights(),H.isArrayCamera){let Bt=H.cameras;if(Dt.length>0)for(let ne=0,ie=Bt.length;ne<ie;ne++){let ve=Bt[ne];Ta(Vt,Dt,C,ve)}qe&&Gt.render(C);for(let ne=0,ie=Bt.length;ne<ie;ne++){let ve=Bt[ne];wa(w,C,ve,ve.viewport)}}else Dt.length>0&&Ta(Vt,Dt,C,H),qe&&Gt.render(C),wa(w,C,H)}ct!==null&&K===0&&(zt.updateMultisampleRenderTarget(ct),zt.updateRenderTargetMipmap(ct)),tt&&T.end(I),C.isScene===!0&&C.onAfterRender(I,C,H),Pt.resetDefaultState(),nt=-1,lt=null,y.pop(),y.length>0?(b=y[y.length-1],zt.setTextureUnits(b.state.textureUnits),fe===!0&&dt.setGlobalState(I.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,F!==null&&F.renderEnd()};function Is(C,H,at,tt){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)at=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)b.pushLight(C),C.castShadow&&b.pushShadow(C);else if(C.isSprite){let Vt=H.isArrayCamera?Ht:$t;if(!C.frustumCulled||C.intersectsFrustum(Vt)){tt&&Ge.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ce);let Dt=Mt.update(C),Bt=C.material;Bt.visible&&w.push(C,Dt,Bt,at,Ge.z,null,H)}}else if(C.isMesh||C.isLine||C.isPoints){let Vt=H.isArrayCamera?Ht:$t;if(!C.frustumCulled||C.intersectsFrustum(Vt)){let Dt=Mt.update(C),Bt=C.material;if(tt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ge.copy(C.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),Ge.copy(Dt.boundingSphere.center)),Ge.applyMatrix4(C.matrixWorld).applyMatrix4(Ce)),Array.isArray(Bt)){let ne=Dt.groups;for(let ie=0,ve=ne.length;ie<ve;ie++){let qt=ne[ie],_e=Bt[qt.materialIndex];_e&&_e.visible&&w.push(C,Dt,_e,at,Ge.z,qt,H)}}else Bt.visible&&w.push(C,Dt,Bt,at,Ge.z,null,H)}}}let Lt=C.children;for(let Vt=0,Dt=Lt.length;Vt<Dt;Vt++)Is(Lt[Vt],H,at,tt)}function wa(C,H,at,tt){let{opaque:it,transmissive:Lt,transparent:Vt}=C;b.setupLightsView(at),fe===!0&&dt.setGlobalState(I.clippingPlanes,at),tt&&mt.viewport(Tt.copy(tt)),it.length>0&&ni(it,H,at),Lt.length>0&&ni(Lt,H,at),Vt.length>0&&ni(Vt,H,at),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Ta(C,H,at,tt){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[tt.id]===void 0){let qt=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[tt.id]=new zn(1,1,{generateMipmaps:!0,type:qt?hi:Dn,minFilter:Ks,samples:Math.max(4,gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ee.workingColorSpace})}let Lt=b.state.transmissionRenderTarget[tt.id],Vt=tt.viewport||Tt;Lt.setSize(Vt.z*I.transmissionResolutionScale,Vt.w*I.transmissionResolutionScale);let Dt=I.getRenderTarget(),Bt=I.getActiveCubeFace(),ne=I.getActiveMipmapLevel();I.setRenderTarget(Lt),I.getClearColor(ft),X=I.getClearAlpha(),X<1&&I.setClearColor(16777215,.5),I.clear(),qe&&Gt.render(at);let ie=I.toneMapping;I.toneMapping=Ri;let ve=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),b.setupLightsView(tt),fe===!0&&dt.setGlobalState(I.clippingPlanes,tt),ni(C,at,tt),zt.updateMultisampleRenderTarget(Lt),zt.updateRenderTargetMipmap(Lt),et.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let _e=0,E=H.length;_e<E;_e++){let B=H[_e],{object:V,geometry:Q,material:z,group:st}=B;if(z.side===un&&V.layers.test(tt.layers)){let ut=z.side;z.side=fn,z.needsUpdate=!0,Ps(V,at,tt,Q,z,st),z.side=ut,z.needsUpdate=!0,qt=!0}}qt===!0&&(zt.updateMultisampleRenderTarget(Lt),zt.updateRenderTargetMipmap(Lt))}I.setRenderTarget(Dt,Bt,ne),I.setClearColor(ft,X),ve!==void 0&&(tt.viewport=ve),I.toneMapping=ie}function ni(C,H,at){let tt=H.isScene===!0?H.overrideMaterial:null;for(let it=0,Lt=C.length;it<Lt;it++){let Vt=C[it],{object:Dt,geometry:Bt,group:ne}=Vt,ie=Vt.material;ie.allowOverride===!0&&tt!==null&&(ie=tt),Dt.layers.test(at.layers)&&Ps(Dt,H,at,Bt,ie,ne)}}function Ps(C,H,at,tt,it,Lt){F!==null&&it.isNodeMaterial&&F.setObject(C,it),C.onBeforeRender(I,H,at,tt,it,Lt),C.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),it.onBeforeRender(I,H,at,tt,C,Lt),it.transparent===!0&&it.side===un&&it.forceSinglePass===!1?(it.side=fn,it.needsUpdate=!0,I.renderBufferDirect(at,H,tt,it,C,Lt),it.side=fs,it.needsUpdate=!0,I.renderBufferDirect(at,H,tt,it,C,Lt),it.side=un):I.renderBufferDirect(at,H,tt,it,C,Lt),C.onAfterRender(I,H,at,tt,it,Lt)}function xi(C){let H=0;for(let at of C)at.texture!==null&&H++;return H}function On(C,H,at){H.isScene!==!0&&(H=Pe);let tt=Wt.get(C),it=b.state.lights,Lt=b.state.shadowsArray,Vt=it.state.version,Dt=Z.getParameters(C,it.state,Lt,H,at,b.state.lightProbeGridArray),Bt=Z.getProgramCacheKey(Dt),ne=tt.programs;tt.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?H.environment:null,tt.fog=H.fog;let ie=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;tt.envMap=N.get(C.envMap||tt.environment,ie),tt.envMapRotation=tt.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,ne===void 0&&(C.addEventListener("dispose",he),ne=new Map,tt.programs=ne,tt.programVariants=new Map);let ve=ne.get(Bt);if(ve!==void 0){if(tt.currentProgram===ve&&tt.lightsStateVersion===Vt)return _i(C,Dt),ve}else Dt.uniforms=Z.getUniforms(C),F!==null&&C.isNodeMaterial&&F.build(C,at,Dt),C.onBeforeCompile(Dt,I),ve=Z.acquireProgram(Dt,Bt),ne.set(Bt,ve),tt.uniforms=Dt.uniforms;let qt=tt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(qt.clippingPlanes=dt.uniform),_i(C,Dt),tt.needsLights=Ea(C),tt.lightsStateVersion=Vt,tt.needsLights&&(qt.ambientLightColor.value=it.state.ambient,qt.sunLights.value=it.state.sun,qt.sunLightShadows.value=it.state.sunShadow,qt.directionalLights.value=it.state.directional,qt.directionalLightShadows.value=it.state.directionalShadow,qt.spotLights.value=it.state.spot,qt.spotLightShadows.value=it.state.spotShadow,qt.rectAreaLights.value=it.state.rectArea,qt.ltc_1.value=it.state.rectAreaLTC1,qt.ltc_2.value=it.state.rectAreaLTC2,qt.pointLights.value=it.state.point,qt.pointLightShadows.value=it.state.pointShadow,qt.hemisphereLights.value=it.state.hemi,qt.sunShadowMatrix.value=it.state.sunShadowMatrix,qt.sunShadowCascade.value=it.state.sunShadowCascade,qt.directionalShadowMatrix.value=it.state.directionalShadowMatrix,qt.spotLightMatrix.value=it.state.spotLightMatrix,qt.spotLightMap.value=it.state.spotLightMap,qt.pointShadowMatrix.value=it.state.pointShadowMatrix),tt.numLightProbeGrids=xi(b.state.lightProbeGridArray),tt.currentProgram=ve,tt.uniformsList=null,ve}function Ls(C,H,at,tt,it){let Lt=Wt.get(C),Vt=Lt.currentProgram.id+","+tt+","+it,Dt=Lt.programVariants.get(Vt);return Dt===void 0?(Dt=On(C,H,at),Lt.programVariants.set(Vt,Dt)):(Lt.currentProgram=Dt,Lt.uniformsList=null,Lt.outputColorSpace=tt,Lt.toneMapping=it),Dt}function Fi(C){if(C.uniformsList===null){let H=C.currentProgram.getUniforms();C.uniformsList=jr.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function _i(C,H){let at=Wt.get(C);at.outputColorSpace=H.outputColorSpace,at.batching=H.batching,at.batchingColor=H.batchingColor,at.instancing=H.instancing,at.instancingColor=H.instancingColor,at.instancingMorph=H.instancingMorph,at.skinning=H.skinning,at.morphTargets=H.morphTargets,at.morphNormals=H.morphNormals,at.morphColors=H.morphColors,at.morphTargetsCount=H.morphTargetsCount,at.numClippingPlanes=H.numClippingPlanes,at.numIntersection=H.numClipIntersection,at.vertexAlphas=H.vertexAlphas,at.vertexTangents=H.vertexTangents,at.toneMapping=H.toneMapping}function mr(C,H,at,tt,it){H.isScene!==!0&&(H=Pe),zt.resetTextureUnits();let Lt=H.fog,Vt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?H.environment:null,Dt=ct===null?I.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Ee.workingColorSpace,Bt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,ne=N.get(tt.envMap||Vt,Bt),ie=tt.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,ve=!!at.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),qt=!!at.morphAttributes.position,_e=!!at.morphAttributes.normal,E=!!at.morphAttributes.color,B=Ri;tt.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(B=I.toneMapping);let V=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,Q=V!==void 0?V.length:0,z=Wt.get(tt),st=b.state.lights;if(fe===!0&&(Ae===!0||C!==lt)){let Le=C===lt&&tt.id===nt;dt.setState(tt,C,Le)}let ut=!1,vt=!1;tt.version===z.__version?z.needsLights&&z.lightsStateVersion!==st.state.version||it.isBatchedMesh&&z.batching===!1||!it.isBatchedMesh&&z.batching===!0||it.isBatchedMesh&&z.batchingColor===!0&&it._colorsTexture===null||it.isBatchedMesh&&z.batchingColor===!1&&it._colorsTexture!==null||it.isInstancedMesh&&z.instancing===!1||!it.isInstancedMesh&&z.instancing===!0||it.isSkinnedMesh&&z.skinning===!1||!it.isSkinnedMesh&&z.skinning===!0||it.isInstancedMesh&&z.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&z.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&z.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&z.instancingMorph===!1&&it.morphTexture!==null||z.envMap!==ne||tt.fog===!0&&z.fog!==Lt||z.numClippingPlanes!==void 0&&(z.numClippingPlanes!==dt.numPlanes||z.numIntersection!==dt.numIntersection)||z.vertexAlphas!==ie||z.vertexTangents!==ve||z.morphTargets!==qt||z.morphNormals!==_e||z.morphColors!==E||z.morphTargetsCount!==Q||z.numLightProbeGrids!==xi(b.state.lightProbeGridArray)?ut=!0:(z.outputColorSpace!==Dt||z.toneMapping!==B)&&(vt=!0):(ut=!0,z.__version=tt.version);let xt=z.currentProgram;(ut===!0||vt===!0)&&(xt=vt===!0?Ls(tt,H,it,Dt,B):On(tt,H,it),F&&tt.isNodeMaterial&&F.onUpdateProgram(tt,xt,z));let jt=!1,pe=!1,Ie=!1,Qt=xt.getUniforms(),Be=z.uniforms;if(mt.useProgram(xt.program)&&(jt=!0,pe=!0,Ie=!0),tt.id!==nt&&(nt=tt.id,pe=!0),jt||lt!==C){mt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Qt.setValue(R,"projectionMatrix",C.projectionMatrix),Qt.setValue(R,"viewMatrix",C.matrixWorldInverse);let Ne=Qt.map.cameraPosition;Ne!==void 0&&Ne.setValue(R,Re.setFromMatrixPosition(C.matrixWorld)),gt.logarithmicDepthBuffer&&Qt.setValue(R,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Qt.setValue(R,"isOrthographic",C.isOrthographicCamera===!0),lt!==C&&(lt=C,pe=!0,Ie=!0)}if(z.needsLights&&(st.state.sunShadowMap.length>0&&Qt.setValue(R,"sunShadowMap",st.state.sunShadowMap,zt),st.state.directionalShadowMap.length>0&&Qt.setValue(R,"directionalShadowMap",st.state.directionalShadowMap,zt),st.state.spotShadowMap.length>0&&Qt.setValue(R,"spotShadowMap",st.state.spotShadowMap,zt),st.state.pointShadowMap.length>0&&Qt.setValue(R,"pointShadowMap",st.state.pointShadowMap,zt)),it.isSkinnedMesh){Qt.setOptional(R,it,"bindMatrix"),Qt.setOptional(R,it,"bindMatrixInverse");let Le=it.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),Qt.setValue(R,"boneTexture",Le.boneTexture,zt))}it.isBatchedMesh&&(Qt.setOptional(R,it,"batchingTexture"),Qt.setValue(R,"batchingTexture",it._matricesTexture,zt),Qt.setOptional(R,it,"batchingIdTexture"),Qt.setValue(R,"batchingIdTexture",it._indirectTexture,zt),Qt.setOptional(R,it,"batchingColorTexture"),it._colorsTexture!==null&&Qt.setValue(R,"batchingColorTexture",it._colorsTexture,zt));let ln=at.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&O.update(it,at,xt),(pe||z.receiveShadow!==it.receiveShadow)&&(z.receiveShadow=it.receiveShadow,Qt.setValue(R,"receiveShadow",it.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&H.environment!==null&&(Be.envMapIntensity.value=H.environmentIntensity),Be.dfgLUT!==void 0&&(Be.dfgLUT.value=Q1()),pe){if(Qt.setValue(R,"toneMappingExposure",I.toneMappingExposure),z.needsLights&&Ds(Be,Ie),Lt&&tt.fog===!0&&_t.refreshFogUniforms(Be,Lt),_t.refreshMaterialUniforms(Be,tt,$,Y,b.state.transmissionRenderTarget[C.id]),z.needsLights&&z.numLightProbeGrids>0){let Le=M,Ne=0;for(let In of b.state.lightProbeGridArray)In.texture!==null&&(Le.textures[Ne]=In.texture,Le.min[Ne]=In.boundingBox.min,Le.max[Ne]=In.boundingBox.max,Le.resolution[Ne]=In.resolution,Le.intensity[Ne]=In.intensity,Ne++);for(let In in Le)Le[In].length=Ne;Be.probesSH.value=Le.textures,Be.probesMin.value=Le.min,Be.probesMax.value=Le.max,Be.probesResolution.value=Le.resolution,Be.probesIntensity.value=Le.intensity}jr.upload(R,Fi(z),Be,zt)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(jr.upload(R,Fi(z),Be,zt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Qt.setValue(R,"center",it.center),Qt.setValue(R,"modelViewMatrix",it.modelViewMatrix),Qt.setValue(R,"normalMatrix",it.normalMatrix),Qt.setValue(R,"modelMatrix",it.matrixWorld),tt.uniformsGroups!==void 0){let Le=tt.uniformsGroups;for(let Ne=0,In=Le.length;Ne<In;Ne++){let gr=Le[Ne];Ot.update(gr,xt),Ot.bind(gr,xt)}}return xt}function Ds(C,H){C.ambientLightColor.needsUpdate=H,C.sunLights.needsUpdate=H,C.sunLightShadows.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function Ea(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return rt},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return ct},this.setRenderTargetTextures=function(C,H,at){let tt=Wt.get(C);tt.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),Wt.get(C.texture).__webglTexture=H,Wt.get(C.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:at,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){let at=Wt.get(C);at.__webglFramebuffer=H,at.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(C,H=0,at=0){ct=C,rt=H,K=at;let tt=null,it=!1,Lt=!1;if(C){let Dt=Wt.get(C);if(Dt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(R.FRAMEBUFFER,Dt.__webglFramebuffer),Tt.copy(C.viewport),Ut.copy(C.scissor),ae=C.scissorTest,mt.viewport(Tt),mt.scissor(Ut),mt.setScissorTest(ae),nt=-1;return}else if(Dt.__webglFramebuffer===void 0)zt.setupRenderTarget(C);else if(Dt.__hasExternalTextures)zt.rebindTextures(C,Wt.get(C.texture).__webglTexture,Wt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ie=C.depthTexture;if(Dt.__boundDepthTexture!==ie){if(ie!==null&&Wt.has(ie)&&(C.width!==ie.image.width||C.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(C)}}let Bt=C.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Lt=!0);let ne=Wt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ne[H])?tt=ne[H][at]:tt=ne[H],it=!0):C.samples>0&&zt.useMultisampledRTT(C)===!1?tt=Wt.get(C).__webglMultisampledFramebuffer:Array.isArray(ne)?tt=ne[at]:tt=ne,Tt.copy(C.viewport),Ut.copy(C.scissor),ae=C.scissorTest}else Tt.copy(bt).multiplyScalar($).round(),Ut.copy(Ct).multiplyScalar($).round(),ae=Yt;if(at!==0&&(tt=U),mt.bindFramebuffer(R.FRAMEBUFFER,tt)&&mt.drawBuffers(C,tt),mt.viewport(Tt),mt.scissor(Ut),mt.setScissorTest(ae),it){let Dt=Wt.get(C.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+H,Dt.__webglTexture,at)}else if(Lt){let Dt=H;for(let Bt=0;Bt<C.textures.length;Bt++){let ne=Wt.get(C.textures[Bt]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Bt,ne.__webglTexture,at,Dt)}}else if(C!==null&&at!==0){let Dt=Wt.get(C.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Dt.__webglTexture,at)}nt=-1};function Ns(C){let H=Wt.get(C);return(H.__readFormat!==C.format||H.__readType!==C.type)&&(H.__readFormat=C.format,H.__readType=C.type,H.__formatReadable=gt.textureFormatReadable(C.format),H.__typeReadable=gt.textureTypeReadable(C.type)),H}this.readRenderTargetPixels=function(C,H,at,tt,it,Lt,Vt,Dt=0){if(!(C&&C.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=Wt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Vt!==void 0&&(Bt=Bt[Vt]),Array.isArray(Bt)&&(Bt=Bt[0]),Bt){let ne=mt.getBoundFramebuffer(R.READ_FRAMEBUFFER);mt.bindFramebuffer(R.READ_FRAMEBUFFER,Bt);try{let ie=C.textures[Dt],ve=ie.format,qt=ie.type;C.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Dt);let _e=Ns(ie);if(_e.__formatReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_e.__typeReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-tt&&at>=0&&at<=C.height-it&&R.readPixels(H,at,tt,it,It.convert(ve),It.convert(qt),Lt)}finally{mt.bindFramebuffer(R.READ_FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(C,H,at,tt,it,Lt,Vt,Dt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=Wt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Vt!==void 0&&(Bt=Bt[Vt]),Array.isArray(Bt)&&(Bt=Bt[0]),Bt)if(H>=0&&H<=C.width-tt&&at>=0&&at<=C.height-it){let ne=mt.getBoundFramebuffer(R.READ_FRAMEBUFFER);mt.bindFramebuffer(R.READ_FRAMEBUFFER,Bt);let ie=C.textures[Dt],ve=ie.format,qt=ie.type;C.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Dt);let _e=Ns(ie);if(_e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let E=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,E),R.bufferData(R.PIXEL_PACK_BUFFER,Lt.byteLength,R.STREAM_READ),R.readPixels(H,at,tt,it,It.convert(ve),It.convert(qt),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(R.READ_FRAMEBUFFER,ne);let B=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await lm(R,B,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,E),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Lt),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(E),R.deleteSync(B),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,at=0){let tt=Math.pow(2,-at),it=Math.floor(C.image.width*tt),Lt=Math.floor(C.image.height*tt),Vt=H!==null?H.x:0,Dt=H!==null?H.y:0;zt.setTexture2D(C,0),mt.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,at,0,0,Vt,Dt,it,Lt),mt.unbindTexture()},this.copyTextureToTexture=function(C,H,at=null,tt=null,it=0,Lt=0){let Vt,Dt,Bt,ne,ie,ve,qt,_e,E,B=C.isCompressedTexture?C.mipmaps[Lt]:C.image;if(at!==null)Vt=at.max.x-at.min.x,Dt=at.max.y-at.min.y,Bt=at.isBox3?at.max.z-at.min.z:1,ne=at.min.x,ie=at.min.y,ve=at.isBox3?at.min.z:0;else{let Qt=Math.pow(2,-it);Vt=Math.floor(C.width*Qt),Dt=Math.floor(C.height*Qt),C.isDataArrayTexture?Bt=B.depth:C.isData3DTexture?Bt=Math.floor(B.depth*Qt):Bt=1,ne=0,ie=0,ve=0}tt!==null?(qt=tt.x,_e=tt.y,E=tt.z):(qt=0,_e=0,E=0);let V=It.convert(H.format),Q=It.convert(H.type),z;H.isData3DTexture?(zt.setTexture3D(H,0),z=R.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(zt.setTexture2DArray(H,0),z=R.TEXTURE_2D_ARRAY):(zt.setTexture2D(H,0),z=R.TEXTURE_2D),mt.activeTexture(R.TEXTURE0),mt.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,H.flipY),mt.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),mt.pixelStorei(R.UNPACK_ALIGNMENT,H.unpackAlignment);let st=mt.getParameter(R.UNPACK_ROW_LENGTH),ut=mt.getParameter(R.UNPACK_IMAGE_HEIGHT),vt=mt.getParameter(R.UNPACK_SKIP_PIXELS),xt=mt.getParameter(R.UNPACK_SKIP_ROWS),jt=mt.getParameter(R.UNPACK_SKIP_IMAGES);mt.pixelStorei(R.UNPACK_ROW_LENGTH,B.width),mt.pixelStorei(R.UNPACK_IMAGE_HEIGHT,B.height),mt.pixelStorei(R.UNPACK_SKIP_PIXELS,ne),mt.pixelStorei(R.UNPACK_SKIP_ROWS,ie),mt.pixelStorei(R.UNPACK_SKIP_IMAGES,ve);let pe=C.isDataArrayTexture||C.isData3DTexture,Ie=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){let Qt=Wt.get(C),Be=Wt.get(H),ln=Wt.get(Qt.__renderTarget),Le=Wt.get(Be.__renderTarget);mt.bindFramebuffer(R.READ_FRAMEBUFFER,ln.__webglFramebuffer),mt.bindFramebuffer(R.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ne=0;Ne<Bt;Ne++)pe&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Wt.get(C).__webglTexture,it,ve+Ne),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Wt.get(H).__webglTexture,Lt,E+Ne)),R.blitFramebuffer(ne,ie,ne+Vt,ie+Dt,qt,_e,qt+Vt,_e+Dt,R.DEPTH_BUFFER_BIT,R.NEAREST);mt.bindFramebuffer(R.READ_FRAMEBUFFER,null),mt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(it!==0||C.isRenderTargetTexture||Wt.has(C)){let Qt=Wt.get(C),Be=Wt.get(H);mt.bindFramebuffer(R.READ_FRAMEBUFFER,k),mt.bindFramebuffer(R.DRAW_FRAMEBUFFER,G);for(let ln=0;ln<Bt;ln++)pe?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Qt.__webglTexture,it,ve+ln):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Qt.__webglTexture,it),Ie?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Be.__webglTexture,Lt,E+ln):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Be.__webglTexture,Lt),it!==0?R.blitFramebuffer(ne,ie,ne+Vt,ie+Dt,qt,_e,qt+Vt,_e+Dt,R.COLOR_BUFFER_BIT,R.NEAREST):Ie?R.copyTexSubImage3D(z,Lt,qt,_e,E+ln,ne,ie,Vt,Dt):R.copyTexSubImage2D(z,Lt,qt,_e,ne,ie,Vt,Dt);mt.bindFramebuffer(R.READ_FRAMEBUFFER,null),mt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Ie?C.isDataTexture||C.isData3DTexture?R.texSubImage3D(z,Lt,qt,_e,E,Vt,Dt,Bt,V,Q,B.data):H.isCompressedArrayTexture?R.compressedTexSubImage3D(z,Lt,qt,_e,E,B.width,B.height,Bt,V,B.data):R.texSubImage3D(z,Lt,qt,_e,E,Vt,Dt,Bt,V,Q,B):C.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Lt,qt,_e,Vt,Dt,V,Q,B.data):C.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Lt,qt,_e,B.width,B.height,V,B.data):R.texSubImage2D(R.TEXTURE_2D,Lt,qt,_e,Vt,Dt,V,Q,B);mt.pixelStorei(R.UNPACK_ROW_LENGTH,st),mt.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ut),mt.pixelStorei(R.UNPACK_SKIP_PIXELS,vt),mt.pixelStorei(R.UNPACK_SKIP_ROWS,xt),mt.pixelStorei(R.UNPACK_SKIP_IMAGES,jt),Lt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&R.generateMipmap(z),mt.unbindTexture()},this.initRenderTarget=function(C){Wt.get(C).__webglFramebuffer===void 0&&zt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?zt.setTextureCube(C,0):C.isData3DTexture?zt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?zt.setTexture2DArray(C,0):zt.setTexture2D(C,0),mt.unbindTexture()},this.resetState=function(){rt=0,K=0,ct=null,mt.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}};var q0=Eg(jm(),1);var Qn=.016666666666666666,uh=30,ze=["#ff6b5e","#5bc0f8","#ffd84d","#5fe3a1","#b79cff","#ff9f45","#ff8ac9","#f4f1e8","#2fd3c9","#c5ec4b"],Qm=["Coral","Sky","Lemon","Mint","Lilac","Orange","Pink","White","Teal","Lime"],dh=[1,3,5,10],fh=[0,4,6,8,10],Pd={easy:.8,quick:.9,fierce:.985},Ld={off:0,normal:1,fast:2},t0=["day","sunset","overcast","dusk"],Ao=["country","town","forest","coast","hills"],ph={country:"Countryside",town:"Old town",forest:"Forest",coast:"Coast",hills:"Mountains"},e0=6.5+1.7,gs=1,na=2,Nn=4,Wn=8,xs=16,mh=32,gh=128;var _h=88,Co=19.5,Io=.0047,Ud=20,Fd=.0045,Dd=22,n0=900,tM=n0/_h**3,eM=13.5,nM=1.05,Xn=(n,t,e)=>n<t?t:n>e?e:n,xh=n=>(n=Xn(n,0,1),n*n*(3-2*n)),tn=[{k:"S",name:"Soft",mu:1.035,life:7e3,color:"#ff3b4e"},{k:"M",name:"Medium",mu:1,life:11e3,color:"#ffd21f"},{k:"H",name:"Hard",mu:.968,life:18e3,color:"#ffffff"}];function i0(n){if(!n.wm)return tn[n.ty].mu;let t=n.w,e=(n.temp-98)/100;return tn[n.ty].mu*(1-.055*Math.min(t,1)-.3*Math.max(0,Math.min(t,1.35)-.75))*(1-Math.min(.09,e*e*.8))}function Zi(n,t,e=n.wm){n.ty=t,n.wm=e,n.w=0,n.wt=[0,0,0,0],n.temp=82,n.mu=i0(n)}function _s(n){let t={id:n,x:0,z:0,y:0,yaw:0,vx:0,vz:0,r:0,steer:0,i:0,f:0,d:0,slope:0,speed:0,flags:0,hit:0,prog:0,pi:0,ers:.8,pit:0,box:!1,next:1,pen:0,hold:0,wm:0,slot:0,latG:0,lonG:0};return Zi(t,1),t}function Li(n,t,e){let i=n.n,s=0,r=0,a=1e12,o=e?0:t.i-7,l=e?i-1:t.i+7;for(let p=o;p<=l;p++){let x=(p+i)%i,m=(x+1)%i,_=n.x[x],S=n.z[x],M=n.x[m]-_,w=n.z[m]-S,b=Xn(((t.x-_)*M+(t.z-S)*w)/(M*M+w*w||1),0,1),v=t.x-_-M*b,y=t.z-S-w*b,T=v*v+y*y;T<a&&(a=T,s=x,r=b)}let c=(s+1)%i,u=n.tx[s]*(1-r)+n.tx[c]*r,f=n.tz[s]*(1-r)+n.tz[c]*r,h=Math.hypot(u,f)||1;u/=h,f/=h;let d=t.x-(n.x[s]+(n.x[c]-n.x[s])*r),g=t.z-(n.z[s]+(n.z[c]-n.z[s])*r);t.i=s,t.f=r,t.cx=u,t.cz=f,t.d=-d*f+g*u,t.y=n.h[s]+(n.h[c]-n.h[s])*r,t.slope=(n.h[c]-n.h[s])/n.ds,t.dist=Math.sqrt(a)}function vh(n,t){let e=(t.i+t.f)*n.ds,i=e-t.pi,s=n.len;i>s/2&&(i-=s),i<-s/2&&(i+=s);let r=Math.floor(t.prog/s);return t.pi=e,t.prog+=i,Math.floor(t.prog/s)>r&&t.prog>=s?1:0}function Po(n,t,e){let i=9+e*8,s=n.n,r=(Math.round(-i/n.ds)%s+s)%s,a=e%2?2.6:-2.6;t.x=n.x[r]-n.tz[r]*a,t.z=n.z[r]+n.tx[r]*a,t.yaw=Math.atan2(n.tx[r],n.tz[r]),t.vx=t.vz=t.r=t.steer=t.speed=t.hit=0,t.i=r,Li(n,t),t.pi=(t.i+t.f)*n.ds,t.prog=t.pi-n.len,t.slot=e}function yh(n,t){let e=t.i;t.x=n.x[e],t.z=n.z[e],t.yaw=Math.atan2(n.tx[e],n.tz[e]),t.vx=n.tx[e]*8,t.vz=n.tz[e]*8,t.r=0,Li(n,t)}function Mh(n,t,e,i,s=0){t.merge>0&&(t.merge-=i);let r=t.pit>=2,a=!r&&Math.abs(t.d)>6.5+.5,o=t.mu=i0(t),l=(a?.5:1)*o,c=Xn(e.steer,-1,1),u=(Math.abs(c)<Math.abs(t.steer)||c*t.steer<0?10:5.6)*i;t.steer+=Xn(c-t.steer,-u,u);let f=Math.sin(t.yaw),h=Math.cos(t.yaw),d=t.vx*f+t.vz*h,g=-t.vx*h+t.vz*f,p=e.brake,x=p>.05?0:e.throttle,m=Math.abs(d),_=Math.abs(t.steer),S=Xn(1-m/42,0,1),M=e.abs===!1&&p>.9&&d>9&&!a;M&&(p=.8);let w=(Co+Io*d*d)*l*(1-.05*s),b=w*Math.sqrt(1-(.52*p)**2)*(M?.38:1-.06*x*S),v=-t.steer*Math.sign(d||1)*Math.min(m/6.8,b*1.03/Math.max(m,1));t.r+=(v-t.r)*Math.min(1,(10+3*p)*i);let y=0,T=x*S*_;e.tc===!1?y=Xn((T-.3)*2.2,0,1):x*=1-.35*S*_*(o<.95?1.4:1),y&&(t.r+=-Math.sign(t.steer)*y*3.4*i),t.yaw+=t.r*i;let I=e.boost&&t.ers>.01&&x>.5&&d>15&&!r,P=0;x>0?P+=x*Math.min(eM*l*(1-.3*y),n0*(1+s*.2+(I?.2:0))/Math.max(d,1)):d>1&&(P-=2.2),P-=tM*(1-s*.2)*d*m+t.slope*6*(f*t.cx+h*t.cz)+(a?.2*d:0)+.028*Math.abs(t.r*d),p&&(d>.6?P-=(Ud+Fd*d*d)*l*p:P-=d>-7?7*p:0),t.ers=Xn(t.ers+(I?-i/8:p>.2&&d>12?i/7*p:x?i/60:i/22),0,1),f=Math.sin(t.yaw),h=Math.cos(t.yaw),d=t.vx*f+t.vz*h,g=-t.vx*h+t.vz*f;let F=d+P*i;p&&d>0&&F<0?d=0:d=F,!x&&!p&&Math.abs(d)<.4&&(d=0);let U=w*(1.12-.5*y)*i;g=Math.abs(g)<=U?0:g-Math.sign(g)*U;let k=Math.abs(g)>1.2;k&&d>0&&(d-=Math.min(d,Math.abs(g)*.5*i)),t.vx=f*d-h*g,t.vz=h*d+f*g,t.x+=t.vx*i,t.z+=t.vz*i,Li(n,t),t.hit=0;let G=t.d>0,rt=(G?n.lr[t.i]:n.ll[t.i])-nM,K=Math.abs(t.d)-rt;if(K>0){let ct=G?-t.cz:t.cz,nt=G?t.cx:-t.cx,lt=t.vx*ct+t.vz*nt;if(t.x-=ct*K,t.z-=nt*K,t.d-=G?K:-K,lt>0){t.vx-=ct*lt*1.25,t.vz-=nt*lt*1.25;let Tt=1-Math.min(.35,lt*.022);t.vx*=Tt,t.vz*=Tt,t.hit=lt;let Ut=Math.sin(t.yaw)*t.cx+Math.cos(t.yaw)*t.cz,ft=Math.atan2(t.cx*Math.sign(Ut||1),t.cz*Math.sign(Ut||1))-t.yaw;ft=Math.atan2(Math.sin(ft),Math.cos(ft)),t.yaw+=ft*Math.min(1,.05+lt*.02)}}if(t.speed=d,t.latG+=(t.r*d/9.8-t.latG)*Math.min(1,i*10),t.lonG+=(P/9.8-t.lonG)*Math.min(1,i*10),t.wm&&!r){let ct=Math.min(1.2,Math.abs(t.r*d)/(Co+Io*d*d)),nt=Math.abs(d)*i/tn[t.ty].life*t.wm*(.72+.55*ct*ct+(M?5:0)+(k?2.5:0)+y*3+(a?.6:0));t.w+=nt;let lt=t.r>0?1:-1,Tt=ct*.7;t.wt[0]+=nt*(1-Tt*lt+.25*p),t.wt[1]+=nt*(1+Tt*lt+.25*p),t.wt[2]+=nt*(1-Tt*lt+.2*x),t.wt[3]+=nt*(1+Tt*lt+.2*x),t.temp+=(74+30*ct+14*p+(k||M?34:0)+y*30+t.w*8-t.temp)*i/7}t.flags=(p>.2?gs:0)|(k||y>.3?na:0)|(a?Nn:0)|(t.pit||t.merge>0?Wn:0)|(M?xs:0)|(I?mh:0)}var iM=(n,t)=>{let e=(t.i+t.f)*n.ds;return e>n.len/2?e-n.len:e},sM=(n,t)=>n.pit.from+40+t*n.pit.gap;function bh(n,t,e){let i=n.pit;if(!i||!t.pit&&!t.box)return null;let s=iM(n,t),r=Math.max(0,t.speed);if(t.pit<2){if(s>i.from+14||s<i.from-190)return t.pit=0,null;let l=i.from-s,c=Math.sqrt(Dd**2+42*Math.max(0,l));return l>45&&r<c-1?null:(t.pit=1,l<=0&&(t.pit=2,t.box=!1),{...Ro(n,t,i.side*(6.5-2.2)*xh(1-l/60)),...Nd(r,c)})}let a=sM(n,t.slot),o=a-s;return t.pit===2?((o<.5&&r<1.2||o<-1)&&(t.pit=3,t.hold=2.1+Math.abs(Math.sin(t.slot*7+t.prog))*.7+t.pen,t.held=t.hold),{...Ro(n,t,i.side*(i.lane+(i.box-i.lane)*xh(1-(o-4)/13))),...Nd(r,Math.min(Dd,Math.sqrt(18*Math.max(0,o-.2))+.4))}):t.pit===3?(t.vx=t.vz=t.r=0,t.hold-=e,t.hold<=0&&(Zi(t,t.next),t.pit=4,t.served=!0),{steer:0,throttle:0,brake:1}):s>i.to?(t.pit=0,t.merge=2.5,null):{...Ro(n,t,i.side*(i.lane*(1-xh((s-i.to+32)/32))+(i.box-i.lane)*xh(1-(s-a)/13))),...Nd(r,s>i.to-34?60:Dd)}}var Nd=(n,t)=>({throttle:n<t-.4?1:n<t?.3:0,brake:n>t+.5?Xn((n-t)/3,.15,1):0});function Ro(n,t,e,i=0){let s=Math.max(t.speed,0),r=i||9+s*.3,a=Math.round(t.i+t.f+r/n.ds)%n.n,o=n.x[a]-n.tz[a]*e-t.x,l=n.z[a]+n.tx[a]*e-t.z,c=Math.atan2(o,l)-t.yaw;c=Math.atan2(Math.sin(c),Math.cos(c));let u=Math.min(Math.max(s,1)/6.8,(Co+Io*s*s)*(t.mu||1)/Math.max(s,1));return{steer:Xn(-(2*Math.max(s,4)*Math.sin(c)/r)/u,-1,1)}}var s0=(n,t)=>(n.flags|t.flags)&Wn||n.pit||t.pit;function Sh(n,t,e){let i=n.x-t.x,s=n.z-t.z;if(i*i+s*s>36||Math.abs(n.y-t.y)>3||s0(n,t))return 0;let r=Math.sin(n.yaw)*1.35,a=Math.cos(n.yaw)*1.35,o=Math.sin(t.yaw)*1.35,l=Math.cos(t.yaw)*1.35,c=0;for(let u=-1;u<=1;u+=2)for(let f=-1;f<=1;f+=2){let h=n.x+r*u-t.x-o*f,d=n.z+a*u-t.z-l*f,g=Math.hypot(h,d);if(g<2.05&&g>.001){let p=h/g,x=d/g,m=(2.05-g)*e*.7;n.x+=p*m,n.z+=x*m;let _=(n.vx-t.vx)*p+(n.vz-t.vz)*x;_<0&&(n.vx-=p*_*.62,n.vz-=x*_*.62,c=Math.max(c,-_))}}return c}function wh(n,t){let e=n.x-t.x,i=n.z-t.z;if(e*e+i*i>27||Math.abs(n.y-t.y)>3||s0(n,t))return null;let s=e*t.cx+i*t.cz,r=Math.abs(n.d-t.d);if(Math.abs(s)>4.7||r>1.8)return null;let a=Math.hypot(e,i)||1;return{v:-((n.vx-t.vx)*e+(n.vz-t.vz)*i)/a,f:s,along:-Math.sign(s)*((n.vx-t.vx)*t.cx+(n.vz-t.vz)*t.cz)}}function Th(n,t){let e=0;if(n.speed<30)return 0;let i=Math.sin(n.yaw),s=Math.cos(n.yaw);for(let r of t){if(r===n||Math.abs(n.y-r.y)>3)continue;let a=r.x-n.x,o=r.z-n.z,l=a*i+o*s;l>4&&l<38&&Math.abs(a*s-o*i)<1.8&&(e=Math.max(e,1-(l-4)/34))}return e}function r0(n,t,e){let i=t.i+t.f+Math.max(0,t.speed)*e/n.ds,s=Math.floor(i);return(n.v[s%n.n]+(n.v[(s+1)%n.n]-n.v[s%n.n])*(i-s))*Math.sqrt(Math.min(1.03,t.mu||1))}function Od(n,t,e,i){if(i.brake){let s=r0(n,t,.12)*.985,r=t.speed-s;r>1.2?(e.brake=Math.max(e.brake,Math.min(1,r/5)),e.throttle=0):r>0&&(e.throttle=Math.min(e.throttle,.3))}if(i.steer&&t.speed>6&&Math.abs(t.d)<6.5+4){let s=1-Math.min(1,Math.abs(e.steer)*1.6),r=Math.round(t.i+t.f+(9+t.speed*.3)/n.ds)%n.n,a=Xn(t.d,1.3-6.5,6.5-1.3);e.steer=Xn(e.steer+Ro(n,t,a+(n.line[r]-a)*.5*s).steer*(.7+.3*s),-1,1)}return e.tc=i.tc,e.abs=i.abs,e}function a0(n,t,e,i){let s=Math.max(t.speed,0),r=n.n,a=n.cn.length?n.cn[n.nx[t.i]]:null,o=a?(a[0]-t.i+r)%r*n.ds:999,l=a?a[1]:1,c=e.aggr??.4,u=null,f=40,h=null,d=-26;for(let y of i){if(y===t||Math.abs(y.y-t.y)>3||y.pit||y.flags&Wn)continue;let T=(y.x-t.x)*t.cx+(y.z-t.z)*t.cz;Math.abs(y.d-t.d)>9||(T>1&&T<f&&(f=T,u=y),T<0&&T>d&&(d=T,h=y))}if(a&&e.ck!==n.nx[t.i]&&(e.ck=n.nx[t.i],e.plan=0,e.late=1,e.rolled=!1,e.wide=Math.random()<(e.push??.3)),a&&!e.rolled&&o<60+s*1.3&&!e.done&&!e.tame){let y=Math.random(),T=h&&d>-14;if(e.rolled=!0,u&&f<11+s*.24&&s>u.speed-4&&y<c){let I=u.d*l>1.6;e.plan=I?2:1,e.late=I?1.01:1.045+c*.065}else T&&h.speed>s-3&&y<(e.def??.35)?e.plan=3:Math.random()<(e.slip??.025)*(T?1.8:1)&&(e.plan=4,e.late=1.06+Math.random()*.05)}let g=9+s*.3,p=Math.round(t.i+t.f+g/n.ds)%r,x=n.line[p]+e.lane,m=3.1;e.plan===1?(x=l*(6.5-1.5),m=0):e.plan===2?x=-l*(6.5-1.6):e.plan===3&&(x=o>40?l*(6.5-2.6):x*.5+l*(6.5-2.6)*.5);let _=r0(n,t,.1)*e.pace*(o>12&&e.late||1),S=!1,M=!1,w=0,b=0;for(let y of i){if(y===t||Math.abs(y.y-t.y)>3||y.pit||y.flags&Wn)continue;let T=y.x-t.x,I=y.z-t.z,P=T*t.cx+I*t.cz,F=y.d-t.d,U=Math.abs(F);P>0&&P<9+s*.25&&U<2.7&&y.speed<s+2?m&&(x+=(y.d>0?-1:1)*(e.clean?3.8:m)):Math.abs(P)<5.5&&U<3&&(x-=Math.sign(F||1)*(e.wide&&o>60?-(e.push??.3)*.9:1.2)),Math.abs(P)<4.7&&U<2.05&&(b=-Math.sign(F||1));let k=s-y.speed;if(P>0&&P<10+Math.max(0,k)**2/26&&k>-2){let G=F+((y.vx-t.vx)*-t.cz+(y.vz-t.vz)*t.cx)*Math.min(.5,P/Math.max(k,8));Math.min(U,Math.abs(G))<(e.plan===1?1.75:2.1)&&(_=Math.min(_,Math.max(y.speed<9?7:0,y.speed+Math.sqrt(34*Math.max(0,P-6.2))-(P<5.6?1.5:0)+(e.push>.5?1.2:0))))}s<8&&_>14&&T*T+I*I<25&&(S=!0,M=P>.3||P>-.3&&y.id<t.id,w=Math.sign(F||1))}if(e.off=e.off??t.d,e.off+=(x-e.off)*(e.plan===1?.06:.04),b){let y=t.d+b*(s<15?2.2:1.1);(y-e.off)*b>0&&(e.off+=(y-e.off)*.3)}if(e.jam=S?(e.jam||0)+1:Math.max(0,(e.jam||0)-3),e.jam>60&&(e.jam=0,M?e.lift=45:e.off=t.d-w*2.4),e.lift>0)return e.lift--,{steer:0,throttle:0,brake:s>.5?1:0};let v=o>90&&s>35&&!e.done&&(u&&f<26?t.ers>.12:h?t.ers>.3:t.ers>.85);return{...Ro(n,t,Xn(e.off,-6.5+1.2,6.5-1.2),g),throttle:s<_?1:s<_+1?.4:0,brake:s>_+1.5?Xn((s-_)/4.5,.2,1):0,boost:v}}var u0=17,yn=3,Ji=6.5*2+4.5,o0=7,l0=.095,on=(n,t)=>(n%t+t)%t;function di(n,t){let e=n.length,i=[0];for(let l=0;l<e;l++){let c=n[l],u=n[(l+1)%e];i.push(i[l]+Math.hypot(u[0]-c[0],u[1]-c[1]))}let s=i[e],r=Math.min(5e3,Math.max(12,Math.round(s/t)||12)),a=[],o=0;for(let l=0;l<r;l++){let c=l/r*s;for(;o<e-1&&i[o+1]<c;)o++;let u=n[o],f=n[(o+1)%e],h=(c-i[o])/(i[o+1]-i[o]||1);a.push([u[0]+(f[0]-u[0])*h,u[1]+(f[1]-u[1])*h])}return a}var Eh=n=>{let t=0;for(let e=0;e<n.length;e++){let i=n[(e+1)%n.length];t+=Math.hypot(i[0]-n[e][0],i[1]-n[e][1])}return t};function er(n,t){let e=n.length;for(let i=0;i<t;i++){let s=n.map(r=>[r[0],r[1]]);for(let r=0;r<e;r++){let a=s[(r+e-1)%e],o=s[(r+1)%e];n[r][0]=s[r][0]*.5+(a[0]+o[0])*.25,n[r][1]=s[r][1]*.5+(a[1]+o[1])*.25}}return n}function Fo(n){let t=n.length,e=new Float32Array(t);for(let i=0;i<t;i++){let s=n[(i+t-1)%t],r=n[i],a=n[(i+1)%t],o=r[0]-s[0],l=r[1]-s[1],c=a[0]-r[0],u=a[1]-r[1];e[i]=Math.atan2(o*u-l*c,o*c+l*u)/((Math.hypot(o,l)+Math.hypot(c,u))/2||1)}return e}function Lo(n,t){for(let e=0;e<14;e++){let i=0;for(let s=0;s<25;s++){let r=Fo(n),a=n.length,o=0,l=new Map;for(let c=0;c<a;c++)if(Math.abs(r[c])>1/u0){o++;for(let u=-2;u<=2;u++){let f=on(c+u,a),h=n[(f+a-1)%a],d=n[(f+1)%a];l.set(f,[(h[0]+d[0])/2-n[f][0],(h[1]+d[1])/2-n[f][1]])}}for(let[c,[u,f]]of l)n[c][0]+=u*.8,n[c][1]+=f*.8;if(i=o,!o)break}if(n=di(n,t),!i)break}return n}function ia(n){let t=n.length,e=[];for(let i=0;i<t;i++){let s=n[i],r=n[(i+1)%t],a=r[0]-s[0],o=r[1]-s[1];for(let l=i+2;l<t;l++){if(i===0&&l===t-1)continue;let c=n[l];if(Math.abs(c[0]-s[0])>14||Math.abs(c[1]-s[1])>14)continue;let u=n[(l+1)%t],f=u[0]-c[0],h=u[1]-c[1],d=a*h-o*f;if(!d)continue;let g=((c[0]-s[0])*h-(c[1]-s[1])*f)/d,p=((c[0]-s[0])*o-(c[1]-s[1])*a)/d;g>=0&&g<1&&p>=0&&p<1&&e.push({i,j:l,sin:Math.abs(d)/(Math.hypot(a,o)*Math.hypot(f,h)),x:s[0]+a*g,y:s[1]+o*g})}}return e}var No=(n,t,e)=>{let i=Math.abs(n-t);return Math.min(i,e-i)};function rM(n,t,e,i,s){for(let r of e){let a=(Ji*1.35/Math.max(.3,r.sin)+8)/s;if(No(n,r.i,i)<a&&No(t,r.j,i)<a||No(n,r.j,i)<a&&No(t,r.i,i)<a)return!0}return!1}function Bd(n,t,e,i){let s=n.length,r=Math.ceil(62/t),a=null;for(let o=0;o<s;o++)for(let l=o+r;l<s;l++){if(s-(l-o)<r)continue;let c=n[l][0]-n[o][0],u=n[l][1]-n[o][1];if(c>Ji||c<-Ji||u>Ji||u<-Ji)continue;let f=Math.hypot(c,u);if(!(f>=Ji||rM(o,l,e,s,t))&&((!a||f<a.d)&&(a={d:f,x:(n[o][0]+n[l][0])/2,y:(n[o][1]+n[l][1])/2}),i)){let h=(Ji+.6-f)*.22/(f||1);n[o][0]-=c*h,n[o][1]-=u*h,n[l][0]+=c*h,n[l][1]+=u*h}}return a}function c0(n,t,e){let i=n.length;if(!t.length)return new Float32Array(i);let s=t.map(o=>{let l=Math.ceil(((6.5+3)/Math.max(.3,o.sin)+9)/e),c=[],u=[];for(let f=-l;f<=l;f++)c.push(on(o.i+f,i)),u.push(on(o.j+f,i));return[c,u]}),r=null,a=1e9;for(let o=0;o<1<<t.length;o++){let l=new Float32Array(i),c=!1;for(let f=0;f<24;f++){let h=!1;if(s.forEach((d,g)=>{let[p,x]=o>>g&1?d:[d[1],d[0]],m=0;for(let _ of x)l[_]>m&&(m=l[_]);for(let _ of p)l[_]<m+o0-.01&&(l[_]=m+o0,h=!0)}),!h){c=!0;break}for(let d=0;d<2;d++){for(let g=0;g<i;g++){let p=l[on(g-1,i)]-l0*e;l[g]<p&&(l[g]=p)}for(let g=i-1;g>=0;g--){let p=l[(g+1)%i]-l0*e;l[g]<p&&(l[g]=p)}}}let u=Math.max(...l);c&&u<a&&(a=u,r=l)}if(!r||a>24)return null;for(let o=0;o<14;o++){let l=r.slice();for(let c=0;c<i;c++)r[c]=(l[on(c-1,i)]+l[c]*2+l[(c+1)%i])/4}for(let o of t)if(Math.abs(r[o.i]-r[o.j])<5.4)return null;return r}var Uo=.95,kd=1350,sa=4300,zd=4,Ah=135,vs=(n,t,e)=>Math.min(n.j-n.i,t-(n.j-n.i))*e;function Do(n,t,e){let i=n.filter(s=>s.bridge=s.sin>=.42&&vs(s,t,e)>=Ah);return i.length>zd&&i.sort((s,r)=>vs(r,t,e)-vs(s,t,e)).slice(zd).forEach(s=>s.bridge=!1),n}function h0(n,t,e){let{i,j:s}=t,r=n.length;return(s-i)*e<Ah?n.slice(0,i+1).concat(n.slice(s+1)):(r-(s-i))*e<Ah?n.slice(i+1,s+1):n.slice(0,i+1).concat(n.slice(i+1,s+1).reverse(),n.slice(s+1))}function aM(n,t){let e=0,i=0,s=0,r=0,a=0;for(let[d,g]of n)e+=d/n.length,i+=g/n.length;for(let[d,g]of n)s+=(d-e)**2,r+=(d-e)*(g-i),a+=(g-i)**2;let o=Math.atan2(2*r,s-a)/2,l=-Math.sin(o),c=Math.cos(o),u=1e9,f=-1e9;for(let[d,g]of n){let p=(d-e)*l+(g-i)*c;u=Math.min(u,p),f=Math.max(f,p)}if(f-u>=t)return;let h=t/Math.max(1,f-u)-1;for(let d of n){let g=((d[0]-e)*l+(d[1]-i)*c)*h;d[0]+=l*g,d[1]+=c*g}}function Di(n,t=!1,e=0){let i=[];for(let p of n)(!i.length||Math.hypot(p[0]-i[i.length-1][0],p[1]-i[i.length-1][1])>1e-6)&&i.push([+p[0],+p[1]]);let s=i.length>2?Eh(i):0;if(i.length<6||!(s>150))return{ok:!1,msg:"Draw a bigger loop."};let r=1e9,a=1e9,o=-1e9,l=-1e9;for(let[p,x]of i)r=Math.min(r,p),a=Math.min(a,x),o=Math.max(o,p),l=Math.max(l,x);let c=(r+o)/2,u=(a+l)/2,f=6,h=Uo,d=[],g=1;for(let p=0;p<16;p++){let x=p>=13;d=[];let m=di(i.map(U=>[(U[0]-c)*h,(U[1]-u)*h]),f);if(m=er(m,5+(p>4?(p-4)**2*5:0)),p>8&&aM(m,45*(p-8)),x){let U=m.length;m=di(er(di(m,Eh(m)/60),6+(p-13)*40),f)}let _=Eh(m);if(!(_>60))return{ok:!1,msg:"Draw a bigger loop."};if(_*g<kd||_>sa){let U=_>sa?sa*.97/_:kd*1.03/_;h*=U;for(let k of m)k[0]*=U,k[1]*=U;m=di(m,f)}let S=[];{let U=Fo(er(m.map(G=>G.slice()),1)),k=m.length;for(let G=0;G<k;G++)Math.abs(U[G])>1/(u0-2)&&Math.abs(U[G])>=Math.abs(U[on(G-1,k)])&&Math.abs(U[G])>Math.abs(U[(G+1)%k])&&S.push(m[G].slice())}m=Lo(m,f);let M=Do(ia(m),m.length,f),w=U=>(vs(U,m.length,f)>48&&d.push([U.x,U.y]),m=h0(m,U,f),m.length<24?!1:(m=Lo(er(di(m,f),4),f),M=Do(ia(m),m.length,f),!0)),b=!0;for(let U=0;U<40&&b;U++){let k=M.filter(G=>!G.bridge).sort((G,rt)=>vs(G,m.length,f)-vs(rt,m.length,f))[0];if(!k)break;b=w(k)}if(!b||M.some(U=>!U.bridge))continue;for(let U=0;U<60&&Bd(m,f,M,!0);U++)er(m,1),U%6===5&&(m=Lo(di(m,f),f),M=ia(m));m=Lo(di(m,f),f),m=er(di(m,yn),4),m=di(m,yn),M=Do(ia(m),m.length,yn);let v=Eh(m),y=Bd(m,yn,M,!1);if(M.some(U=>!U.bridge)){p>1&&(g=1);continue}if((!(v>kd*.72)||v>sa*1.15)&&!x){h*=v>sa?.93:1.1;continue}if(y&&y.d<Ji-2.2){v*1.13<sa&&(h*=1.13,g=9);continue}t&&(m.reverse(),M=Do(ia(m),m.length,yn));let T=c0(m,M,yn);if(!T){let U=M.sort((k,G)=>vs(k,m.length,yn)-vs(G,m.length,yn))[0];if(m=Lo(er(di(h0(m,U,yn),yn),6),yn),d.push([U.x,U.y]),M=Do(ia(m),m.length,yn),M.some(k=>!k.bridge)||(T=Bd(m,yn,M,!1))&&T.d<Ji-2.2||!(T=c0(m,M,yn)))continue}if(Fo(m).some(k=>Math.abs(k)>1/13))continue;let I=oM(m,T,M.length,e),P=U=>({x:U[0]/h+c,y:U[1]/h+u}),F=new Set;for(let U of S){let k=null,G=34;I.cn.forEach(([rt],K)=>{let ct=Math.hypot(I.x[rt]-U[0],I.z[rt]-U[1]);ct<G&&(G=ct,k=K+1)}),k&&F.add(k)}return{ok:!0,track:I,map:(U,k)=>[U/h+c,k/h+u],notes:{bridges:M.length,untangled:d.map(P),eased:[...F].sort((U,k)=>U-k),scaled:h>Uo*1.06?1:h<Uo*.94?-1:0}}}return{ok:!1,msg:"This line did not make a circuit. Undo, or draw another loop."}}function d0(n){let t=[];for(let f of n)(!t.length||Math.hypot(f[0]-t[t.length-1][0],f[1]-t[t.length-1][1])>.5)&&t.push(f);let e=7,i={corners:[],crossings:[],length:0,straight:0};if(t.length<4)return i;let s=[t[0].slice()],r=e/Uo;for(let f=1;f<t.length;f++){let[h,d]=t[f-1],[g,p]=t[f],x=Math.hypot(g-h,p-d);for(;x>=r;)h+=(g-h)*r/x,d+=(p-d)*r/x,s.push([h,d]),x=Math.hypot(g-h,p-d),r=e/Uo;r-=x}let a=s.length;if(i.length=a*e,a<8)return i;for(let f=0;f<7;f++){let h=s.map(d=>d.slice());for(let d=1;d<a-1;d++)for(let g of[0,1])s[d][g]=h[d][g]*.5+(h[d-1][g]+h[d+1][g])*.25}let o=new Float32Array(a);for(let f=1;f<a-1;f++){let h=s[f][0]-s[f-1][0],d=s[f][1]-s[f-1][1],g=s[f+1][0]-s[f][0],p=s[f+1][1]-s[f][1];o[f]=Math.atan2(h*p-d*g,h*g+d*p)/e}let l=0;for(let f=1;f<a-3;){let h=Math.abs(o[f])>.007692307692307693?Math.sign(o[f]):0;if(!h){l++,i.straight=Math.max(i.straight,l*e),f++;continue}let d=f,g=f,p=0;for(;d<a-1&&Math.sign(o[d])===h&&Math.abs(o[d])>1/130;)p+=Math.abs(o[d])*e,Math.abs(o[d])>Math.abs(o[g])&&(g=d),d++;if(p>.35&&d<a-2){let x=s[g-1],m=s[g+1],_=Math.hypot(m[0]-x[0],m[1]-x[1])||1;i.corners.push({x:s[g][0],y:s[g][1],ox:(m[1]-x[1])/_*h,oy:-(m[0]-x[0])/_*h}),l=0}f=d}let c=[];for(let f=0;f<a-1;f++){let h=s[f],d=s[f+1],g=d[0]-h[0],p=d[1]-h[1];for(let x=f+3;x<a-1;x++){let m=s[x];if(Math.abs(m[0]-h[0])>20||Math.abs(m[1]-h[1])>20)continue;let _=s[x+1][0]-m[0],S=s[x+1][1]-m[1],M=g*S-p*_;if(!M)continue;let w=((m[0]-h[0])*S-(m[1]-h[1])*_)/M,b=((m[0]-h[0])*p-(m[1]-h[1])*g)/M;w>=0&&w<1&&b>=0&&b<1&&c.push({x:h[0]+g*w,y:h[1]+p*w,arc:(x-f)*e,sin:Math.abs(M)/(Math.hypot(g,p)*Math.hypot(_,S))})}}let u=0;for(let f of c)f.bridge=f.sin>=.42&&f.arc>=Ah&&u<zd,f.bridge&&u++;return i.crossings=c,i}function f0(n){let t=n.length;if(t<6)return n;let e=n[t-1],i=n[0],s=Math.hypot(i[0]-e[0],i[1]-e[1]);if(s<8)return n;let r=(f,h)=>{let d=f,g=0;for(;d+h>=0&&d+h<t&&g<34;)g+=Math.hypot(n[d+h][0]-n[d][0],n[d+h][1]-n[d][1]),d+=h;let p=Math.hypot(n[d][0]-n[f][0],n[d][1]-n[f][1])||1;return[(n[f][0]-n[d][0])/p,(n[f][1]-n[d][1])/p]},a=r(t-1,-1),o=r(0,1),l=Math.min(s*.85,210)/3*1.25,c=n.slice(),u=Math.max(3,Math.round(s/7));for(let f=1;f<u;f++){let h=f/u,d=1-h;c.push([0,1].map(g=>d**3*e[g]+3*d*d*h*(e[g]+a[g]*l)+3*d*h*h*(i[g]+o[g]*l)+h**3*i[g]))}return c}function oM(n,t,e,i){let s=n.length,r=Fo(n);for(let _=0;_<6;_++){let S=r.slice();for(let M=0;M<s;M++)r[M]=(S[on(M-1,s)]+2*S[M]+S[(M+1)%s])/4}let a=0,o=-1;for(let _=0;_<s;_++){let S=0;for(;S<s&&Math.abs(r[(_+S)%s])<.0045&&t[(_+S)%s]<.3;)S++;S>o&&(o=S,a=_)}let l=on(a+Math.round(Math.min(Math.max(o*.45,Math.min(30,o*.8)),48)),s),c=!0,u=Math.round(o*yn),f=l;if(i){l=on(l+Math.round(i*s),s);for(let _=-30;_<6;_++){let S=on(l+_,s);(t[S]>.5||Math.abs(r[S])>1/70)&&(c=!1)}c||(l=f)}let h=_=>Array.from({length:s},(S,M)=>_[(M+l)%s]);n=h(n),t=h(t),r=h(r);let d=[],g=[];for(let _=0;_<s;_++){let S=n[on(_-1,s)],M=n[(_+1)%s],w=Math.hypot(M[0]-S[0],M[1]-S[1]),b=-(M[1]-S[1])/w,v=(M[0]-S[0])/w,y=t[_]>.8?6.5+1.3:6.5+6.5,T=y,I=y;for(let P=0;P<s;P++){if(No(_,P,s)*yn<45||Math.abs(t[_]-t[P])>4.5)continue;let F=n[P][0]-n[_][0],U=n[P][1]-n[_][1];if(Math.abs(F)>30||Math.abs(U)>30)continue;let k=Math.hypot(F,U),G=F*b+U*v,rt=Math.max(6.5+.9,k/2-.8);G>0?T=Math.min(T,rt):I=Math.min(I,rt)}g.push(T),d.push(I)}let p=_=>{let S=_.map((M,w)=>{let b=99;for(let v=-5;v<=5;v++)b=Math.min(b,_[on(w+v,s)]);return b});for(let M=0;M<6;M++)S=S.map((w,b)=>(S[on(b-1,s)]+2*w+S[(b+1)%s])/4);return S},x=[];for(let _=0;_<s;){let S=Math.abs(r[_])>.007692307692307693?Math.sign(r[_]):0;if(!S){_++;continue}let M=_,w=_;for(;M<s&&Math.sign(r[M])===S&&Math.abs(r[M])>1/130;)Math.abs(r[M])>Math.abs(r[w])&&(w=M),M++;M-_>5&&x.push([w,S]),_=M}let m=_=>_.map(S=>Math.round(S*100)/100);return Rh({x:m(n.map(_=>_[0])),z:m(n.map(_=>_[1])),h:m(t),ll:m(p(d)),lr:m(p(g)),cn:x,straight:u,bridges:e,startOk:c})}var p0=n=>({x:n.x,z:n.z,h:n.h,ll:n.ll,lr:n.lr,cn:n.cn,straight:n.straight,bridges:n.bridges});function Rh(n){let t=n.x.length,e=0;n.n=t,n.tx=new Float32Array(t),n.tz=new Float32Array(t);for(let h=0;h<t;h++){let d=on(h-1,t),g=(h+1)%t,p=n.x[g]-n.x[d],x=n.z[g]-n.z[d],m=Math.hypot(p,x)||1;n.tx[h]=p/m,n.tz[h]=x/m,e+=Math.hypot(n.x[g]-n.x[h],n.z[g]-n.z[h])}n.len=e,n.ds=e/t;let i=new Float32Array(t),s=h=>n.x[h]-n.tz[h]*i[h],r=h=>n.z[h]+n.tx[h]*i[h],a=6.5-1.7;for(let[h,d]of[[14,60],[8,80],[4,90],[2,60],[1,40]])for(let g=0;g<d;g++)for(let p=0;p<t;p++){let x=on(p-h,t),m=(p+h)%t,_=(s(x)+s(m))/2-s(p),S=(r(x)+r(m))/2-r(p);i[p]=Math.max(-a,Math.min(a,i[p]+(-_*n.tz[p]+S*n.tx[p])*.7))}for(let h=0;h<6;h++){let d=i.slice();for(let g=0;g<t;g++)i[g]=(d[on(g-1,t)]+2*d[g]+d[(g+1)%t])/4}n.line=i;let o=Array.from({length:t},(h,d)=>[s(d),r(d)]),l=new Float32Array(t),c=h=>{let d=o[(h+1)%t];return Math.hypot(d[0]-o[h][0],d[1]-o[h][1])},u=Fo(o);for(let h=0;h<4;h++){let d=u.slice();for(let g=0;g<t;g++)u[g]=(d[on(g-1,t)]+2*d[g]+d[(g+1)%t])/4}for(let h=0;h<t;h++){let d=1/Math.max(1e-5,Math.abs(u[h])),g=1-Io*.9*d;l[h]=g<=0?_h:Math.min(_h,Math.sqrt(Co*.9*d/g))}let f=l.slice();n.brake=new Uint8Array(t);for(let h=0;h<2;h++)for(let d=t-1;d>=0;d--){let g=Math.sqrt(l[(d+1)%t]**2+2*(Ud+Fd*l[(d+1)%t]**2)*.8*c(d));g<l[d]&&(l[d]=g)}for(let h=0;h<t;h++){let d=l[(h+1)%t];n.brake[h]=l[h]<f[h]-1&&d<l[h]-.15?1:0}if(n.nx=new Uint16Array(t),n.cn.length)for(let h=0;h<t;h++){let d=0,g=1e9;n.cn.forEach(([p],x)=>{let m=(p-h+t)%t;m<g&&(g=m,d=x)}),n.nx[h]=d}n.pit=lM(n),n.v=l,n.corners=n.cn.length,n.trap=Math.round(t*.12);{let h=0;for(let d=Math.round(20/n.ds);d<t;d++)n.brake[(d+1)%t]&&!n.brake[d]&&l[d]>h+.5&&(h=l[d],n.trap=(d-3+t)%t)}return n}function lM(n){let t=n.n,e=(a,o)=>{let l=h=>n.h[on(h,t)]<.6&&(!o||(a>0?n.lr:n.ll)[on(h,t)]>6.5+5.8),c=Math.min(140,n.len*.14),u=0,f=0;for(;u*n.ds<c&&l(-u-1);)u++;for(;f*n.ds<100&&l(f+1);)f++;return{side:a,wide:o,from:-u*n.ds,to:f*n.ds}},i=a=>a.to-a.from,s=a=>a.from<-50&&a.to>30&&i(a)>125,r=[e(1,!0),e(-1,!0)].sort((a,o)=>i(o)-i(a))[0];return s(r)||(r={...e(1,!1),wide:!1}),i(r)<110&&(r.from=-80,r.to=60),r.lane=r.wide?6.5+2.1:6.5-1.9,r.box=r.wide?6.5+4.45:6.5-.6,r.gap=Math.min(7.5,(i(r)-85)/9),r}var Hd=class{constructor(t){this.url=t+"?s="+Array.from(crypto.getRandomValues(new Uint8Array(16)),i=>i.toString(16).padStart(2,"0")).join(""),this.readyState=0,this.out=[],this.state=null,this.busy=0,this.bufferedAmount=0;let e=this.es=new EventSource(this.url);e.onopen=()=>{this.readyState||(this.readyState=1,this.onopen?.())},e.onmessage=i=>this.onmessage?.({data:i.data}),e.addEventListener("b",i=>{let s=atob(i.data),r=new Uint8Array(s.length);for(let a=0;a<s.length;a++)r[a]=s.charCodeAt(a);this.onmessage?.({data:r.buffer})}),e.onerror=()=>this.close()}send(t){this.readyState===1&&(typeof t=="string"?this.out.push(t):this.state=btoa(String.fromCharCode(...new Uint8Array(t))),this.t||(this.t=setTimeout(()=>this.flush(),typeof t=="string"?8:40)))}async flush(){if(this.t=0,this.busy>2){this.t=setTimeout(()=>this.flush(),30);return}let t=[...this.out,this.state].filter(Boolean).join(`
`);if(this.out=[],this.state=null,!!t){this.busy++;try{(await fetch(this.url,{method:"POST",body:t})).status===410&&this.close()}catch{this.close()}this.busy--}}close(){this.readyState!==3&&(this.readyState=3,clearTimeout(this.t),this.es.close(),setTimeout(()=>this.onclose?.({}),0))}},Ch=class{constructor(t){this.on=t,this.samples=[],this.offset=0,this.rtt=0,this.open=!1,this.stop=!1,this.slow=!1,this.fails=0}connect(t){this.hello=t,this.stop=!1,clearTimeout(this.swapT);let e=this.ws=this.dial(),i=!1;e.onopen=()=>{clearTimeout(s),this.fails=0,i=!0,this.open=!0,this.samples=[],this.send({t:"hello",...this.hello()}),this.sync(),this.on({t:"open"})};let s=setTimeout(()=>{!i&&this.ws===e&&(this.slow=!this.slow,e.onclose=null,e.close(),this.lost(e,!1))},6e3);this.listen(e),e.onclose=()=>{clearTimeout(s),!i&&++this.fails>=2&&(this.fails=0,this.slow=!this.slow),this.lost(e,i)},clearInterval(this.timer),this.timer=setInterval(()=>this.ping(),1e3)}dial(){let t=(document.querySelector("meta[name=chalk-server]")?.content||`${location.protocol==="https:"?"wss":"ws"}://${location.host}`)+"/ws";if(this.slow)return new Hd(t.replace(/^ws/,"http"));let e=new WebSocket(t);return e.binaryType="arraybuffer",e}sync(){for(let t=0;t<6;t++)setTimeout(()=>this.ping(),t*90)}lost(t,e){this.ws===t&&(this.open=!1,this.stop||(this.on({t:"down"}),setTimeout(()=>{this.ws===t&&!this.stop&&this.connect(this.hello)},e?150:500)))}listen(t){t.onmessage=e=>{if(this.ws!==t)return;if(typeof e.data!="string")return this.on({t:"snap",v:new DataView(e.data)});let i=JSON.parse(e.data);if(i.t==="pong"){let s=performance.now(),r=s-i.c;this.samples.push({rtt:r,off:i.s-(s-r/2)}),this.samples.length>12&&this.samples.shift();let a=this.samples.reduce((o,l)=>l.rtt<o.rtt?l:o);this.offset=a.off,this.rtt=r;return}i.t==="hi"&&(this.inst=i.inst,i.life&&this.plan(i.life*1e3-35e3)),this.on(i)}}plan(t){clearTimeout(this.swapT),this.swapT=setTimeout(()=>this.swap(),t)}swap(){let t=this.ws;if(this.stop||t?.readyState!==1)return;let e=this.dial(),i=()=>{this.ws===t&&(e.onmessage=e.onclose=null,e.close(),this.plan(4e3))},s=setTimeout(i,6e3);e.onclose=()=>{clearTimeout(s),i()},e.onopen=()=>e.send('{"t":"probe"}'),e.onmessage=r=>{let a;try{a=JSON.parse(r.data)}catch{return}if(a.t==="inst"){if(clearTimeout(s),a.inst!==this.inst||this.ws!==t)return i();t.onclose=null,this.ws=e,this.listen(e),e.onclose=()=>this.lost(e,!0),this.send({t:"hello",swap:!0,...this.hello()})}}}retry(){let t=this.ws;this.ws=null,t.onclose=null,t.close(),this.open=!1,setTimeout(()=>{!this.stop&&!this.ws&&this.connect(this.hello)},400)}ping(){this.ws?.readyState===1&&this.ws.send(`{"t":"ping","c":${performance.now()}}`)}send(t){this.ws?.readyState===1&&this.ws.send(JSON.stringify(t))}raw(t){this.ws?.readyState===1&&this.ws.bufferedAmount<4e3&&this.ws.send(t)}now(){return performance.now()+this.offset}};var ra=n=>{let t=[],e=n.length;for(let i=0;i<e;i++){let[s,r,a,o]=[-1,0,1,2].map(l=>n[(i+l+e)%e]);for(let l=0;l<1;l+=.1)t.push([0,1].map(c=>Math.round(.5*(2*r[c]+(a[c]-s[c])*l+(2*s[c]-5*r[c]+4*a[c]-o[c])*l*l+(3*r[c]-s[c]-3*a[c]+o[c])*l**3))))}return t},aa=[{id:"p1",name:"Kite Bay",env:"coast",desc:"Fast sweeps along the sea",pts:ra([[120,420],[420,430],[720,420],[880,330],[860,180],[700,110],[560,190],[420,230],[280,120],[120,140],[50,280]])},{id:"p2",name:"Shoelace",env:"country",desc:"Crosses over itself on a bridge",pts:ra([[80,470],[300,400],[520,270],[740,120],[900,110],[950,260],[860,420],[700,430],[520,270],[330,110],[130,90],[40,250]])},{id:"p3",name:"Paperclip",env:"forest",desc:"Long straights, slow hairpins",pts:ra([[80,500],[500,505],[860,490],[930,400],[830,330],[500,335],[250,320],[200,240],[290,170],[600,180],[840,160],[890,80],[780,20],[400,25],[90,40],[20,240]])},{id:"p4",name:"Bell Street",env:"town",desc:"Tight corners between houses",pts:ra([[100,480],[420,500],[640,400],[800,480],[940,400],[900,260],[760,210],[840,90],[700,20],[520,90],[470,240],[340,280],[240,160],[100,190],[40,340]])},{id:"p5",name:"Goat Pass",env:"hills",desc:"Mountain switchbacks",pts:ra([[60,520],[500,530],[900,510],[960,420],[860,350],[640,400],[520,330],[640,240],[860,250],[930,150],[820,60],[600,110],[430,60],[330,160],[380,300],[240,390],[110,300],[40,400]])},{id:"p6",name:"The Dish",env:"country",desc:"Two bends, nowhere to hide",pts:ra([[220,100],[500,90],[780,100],[930,200],[930,330],[780,430],[500,440],[220,430],[70,330],[70,200]])}];var m0=0,nr=0,en={now:()=>(nr||performance.now())-m0,get paused(){return!!nr},pause(){nr||(nr=performance.now())},resume(){nr&&(m0+=performance.now()-nr,nr=0)}};var He=()=>Math.round(en.now()),Gd=(n,t)=>String(n??"").replace(/[\u0000-\u001f<>]/g,"").trim().slice(0,t),Vd=n=>({len:Math.round(n.len),corners:n.corners,bridges:n.bridges,straight:n.straight}),cM=aa.map(n=>({id:n.id,name:n.name,by:"",color:7,pts:n.pts,flip:!1,start:0,env:n.env,desc:n.desc,...Vd(Di(n.pts).track)}));function g0(n,{urls:t,onKick:e,onChange:i,extra:s=[],recs:r={},rules:a={},roster:o=null,watch:l=!1}){let c=new Map,u=[];for(let D of s){let R=Di(D.pts,D.flip,D.start||0);R.ok&&u.push({by:"",color:7,start:0,...D,...Vd(R.track)})}for(let D of cM)u.push({...D});for(let D of u)r[D.id]&&(D.rec=r[D.id]);let f={laps:3,grid:6,pace:"quick",time:"day",wear:"normal",pens:!0,kind:"race",...a},h=1,d=1,g=0,p=null,x="lobby",m=(D,R)=>{D.ws?.open&&D.ws.send(JSON.stringify(R))},_=D=>{let R=JSON.stringify(D);for(let q of c.values())q.ws?.open&&q.ws.send(R)},S=()=>[...c.values()].filter(D=>D.ws);function M(){c.get(g)?.ws||(g=S()[0]?.id||0),i(),_({t:"lobby",phase:x,leader:g,set:f,urls:t(),players:[...c.values()].map(D=>({id:D.id,name:D.name,color:D.color,wins:D.wins,vote:D.vote,on:!!D.ws})),wall:u.map(D=>D.id)})}let w=D=>({t:"track",id:D.id,name:D.name,by:D.by,color:D.color,pts:D.pts,flip:D.flip,start:D.start,env:D.env,desc:D.desc||"",len:D.len,corners:D.corners,bridges:D.bridges,straight:D.straight,rec:D.rec?{name:D.rec.name,ms:D.rec.ms,color:D.rec.color}:null}),b=D=>{let R=new Set([...c.values()].map(q=>q.color));return Number.isInteger(D)&&ze[D]&&!R.has(D)?D:ze.findIndex((q,et)=>!R.has(et))};function v(D){c.delete(D.id);for(let R of c.values())u.some(q=>q.id===R.vote)||(R.vote=null)}let y=D=>[...c.values()].some(R=>R.token===D),T=()=>[...c.values()].filter(D=>D.ws||p?.cars.some(R=>R.id===D.id)).length>=10;function I(D){let R=[...c.values()].find(q=>q.token===D.token);if(R)R.name=D.name;else{for(let q of[...c.values()])c.size>=10&&!q.ws&&!p?.cars.some(et=>et.id===q.id)&&v(q);if(c.size>=10)return!1;for(;c.has(h)||p?.cars.some(q=>q.id===h);)h=h%199+1;R={id:h,token:D.token,name:D.name,color:b(D.color),wins:0,vote:null},h=h%199+1,c.set(R.id,R)}R.ws=D.ws,clearTimeout(R.bye),D.player=R,m(R,{t:"welcome",id:R.id,color:R.color,now:He(),room:{code:G.code,name:G.name,main:G.main}});for(let q of u)m(R,w(q));return M(),p&&(R.loaded=!1,m(R,lt()),p.goAt&&m(R,{t:"go",at:p.goAt}),x==="results"&&m(R,p.results)),!0}function P(D,R){let q=[...c.values()].find(et=>et.token===D.token);return q?(q.ws=D.ws,clearTimeout(q.bye),D.player=q,m(q,{t:"resumed"}),M(),p&&p.id!==R?(q.loaded=!1,m(q,lt())):!p&&R&&m(q,{t:"tolobby"}),p&&(p.goAt&&m(q,{t:"go",at:p.goAt}),x==="results"&&m(q,p.results)),!0):I(D)}function F(D,R){let q=D.player;if(D.player=null,!q||q.ws!==D.ws)return;q.ws=null;let et=p?.cars.find(gt=>gt.id===q.id);et&&(et.auto=!0),R?v(q):q.bye=setTimeout(()=>{!q.ws&&!p?.cars.some(gt=>gt.id===q.id)&&(v(q),M())},15e3),S().length||(p=null,x="lobby",U=He()),M(),Tt()}let U=He(),k=0,G={...n,enter:I,resume:P,leave:F,tick:Ge,holds:y,full:T,message:(D,R)=>D.player&&rt(D.player,R),state:(D,R)=>D.player&&Ut(D.player,R),rename:D=>{D.player&&(D.player.name=D.name,M())},invite:()=>{f.grid=0},get count(){return S().length},get phase(){return x},get idle(){return S().length?0:He()-U},close(){for(let D of c.values())clearTimeout(D.bye)}};function rt(D,R){let q=D.id===g;switch(R.t){case"me":return R.name&&(D.name=Gd(R.name,12)||D.name),x==="lobby"&&Number.isInteger(R.color)&&R.color!==D.color&&(D.color=b(R.color)===R.color?R.color:D.color),M();case"vote":return u.some(et=>et.id===R.id)&&(D.vote=D.vote===R.id?null:R.id),M();case"draw":{if(!Array.isArray(R.pts)||R.pts.length>400||He()-(D.lastDraw||-9e9)<700)return;D.lastDraw=He();let et=R.pts.filter(zt=>Array.isArray(zt)&&Number.isFinite(zt[0])&&Number.isFinite(zt[1])).map(zt=>[Math.round(Math.max(-5e3,Math.min(5e3,zt[0]))),Math.round(Math.max(-5e3,Math.min(5e3,zt[1])))]),gt=Number.isFinite(R.start)?Math.max(-1,Math.min(1,R.start)):0,mt=Di(et,!!R.flip,gt);if(!mt.ok)return m(D,{t:"toast",msg:mt.msg});let Zt={id:"t"+d++,name:Gd(R.name,18)||D.name+"'s loop",by:D.name,color:D.color,pts:et,flip:!!R.flip,start:gt,env:Ao.includes(R.env)?R.env:"country",...Vd(mt.track)};R.rec&&Number.isFinite(R.rec.ms)&&R.rec.ms>8e3&&R.rec.ms<9e5&&(Zt.rec={name:Gd(R.rec.name,12)||"A friend",ms:Math.round(R.rec.ms),color:7});let Wt=u.filter(zt=>!zt.id.startsWith("p"));if(Wt.length>=16){let zt=u.indexOf(Wt[0]);u.splice(zt,1);for(let N of c.values())N.vote===Wt[0].id&&(N.vote=null)}return u.unshift(Zt),D.vote=Zt.id,_(w(Zt)),M()}case"set":return q?(dh.includes(R.laps)&&(f.laps=R.laps),fh.includes(R.grid)&&(f.grid=R.grid),Object.hasOwn(Ld,R.wear)&&(f.wear=R.wear),typeof R.pens=="boolean"&&(f.pens=R.pens),(R.kind==="race"||R.kind==="practice")&&(f.kind=R.kind),Object.hasOwn(Pd,R.pace)&&(f.pace=R.pace),t0.includes(R.time)&&(f.time=R.time),M()):void 0;case"start":q&&x!=="race"&&nt(R.again?p?.wallId:null);return;case"restart":q&&p&&S().length===1&&nt(p.wallId);return;case"lobby":if(q&&p){p=null,x="lobby";for(let et of[...c.values()])et.ws||v(et);_({t:"tolobby"}),M()}return;case"loaded":return D.loaded=!0,Tt();case"tyre":if(tn[R.ty]){D.ty=R.ty;let et=p?.cars.find(gt=>gt.id===D.id);et&&!(p.goAt&&He()>p.goAt)&&Zi(et,R.ty)}return;case"pitin":case"pitout":{let et=p?.cars.find(gt=>gt.id===D.id);return!et||et.auto||!tn[R.ty]||He()-(et.pitAt||-9e9)<1e3?void 0:(R.t==="pitout"&&(et.pitAt=He()),Ct(et,R.t==="pitout",R.ty))}case"ghost":{let et=u.find(gt=>gt.id===R.id);if(!et?.rec||et.rec.pid!==D.id||et.rec.ms!==R.ms||!Array.isArray(R.d)||R.d.length>7200||R.d.length%3||!R.d.every(Number.isFinite))return;et.rec.ghost=R.d;return}case"touch":{let et=p?.cars.find(mt=>mt.id===D.id),gt=p?.cars.find(mt=>mt.id===R.id);return!p?.pens||x!=="race"||!et||!gt||et===gt||et.auto||![R.v,R.f,R.along].every(Number.isFinite)||Math.hypot(et.x-gt.x,et.z-gt.z)>25||et.pit||gt.pit||(et.flags|gt.flags)&Wn?void 0:Y(et,gt,R,He())}case"back":{let et=p?.cars.find(gt=>gt.id===D.id);et&&et.auto&&!et.done&&(et.auto=!1,et.at=He(),m(D,{t:"control",x:et.x,z:et.z,yaw:et.yaw,vx:et.vx,vz:et.vz,i:et.i,prog:et.prog,pi:et.pi,ty:et.ty,w:et.w,ers:et.ers,pen:et.pen}));return}case"kick":if(q&&R.id!==D.id){let et=c.get(R.id);et&&x==="lobby"&&(et.ws?e(et.token):v(et),M())}return}}let K=[{name:"Okafor",how:"Sits close and looks for a gap at every corner.",hunt:1,aggr:.7,push:.4},{name:"Lindqvist",how:"Hard to pass. Covers the inside.",guard:1,def:.85,push:.6},{name:"Moreau",how:"The same lap, every lap.",flat:1,slip:.004},{name:"Tanaka",how:"Quick, and sometimes too quick.",wild:1,aggr:.6,slip:.07},{name:"Haddad",how:"Gets faster when the end is in sight.",late:1,aggr:.5},{name:"Pires",how:"Best starts on the grid.",jump:1,def:.5},{name:"Novak",how:"Races clean and leaves you room.",clean:1,aggr:.3,push:0},{name:"Baines",how:"Slow to start, then relentless.",late:1,hunt:1,aggr:.6,push:.5},{name:"Iyer",how:"Brakes later than is sensible.",wild:1,hunt:1,aggr:.85,push:.7,slip:.055},{name:"Duval",how:"Never puts a wheel wrong.",flat:1,clean:1,aggr:.3,push:.1,slip:.003}];function ct(D){let R=u.find(mt=>mt.id===D);if(R)return R;let q=new Map;for(let mt of S())mt.vote&&q.set(mt.vote,(q.get(mt.vote)||0)+1);let et=Math.max(0,...q.values()),gt=et?u.filter(mt=>q.get(mt.id)===et):u;return gt[Math.floor(Math.random()*gt.length)]}function nt(D){let R=ct(D),q=Di(R.pts,R.flip,R.start).track,et=l?[]:S(),gt=[];for(let Z of[...c.values()])Z.ws||v(Z);let mt=[...et].sort((Z,_t)=>Z.wins-_t.wins||Math.random()-.5),Zt=Math.max(0,Math.min(10,f.grid)-et.length),Wt=new Set(et.map(Z=>Z.color)),zt=ze.map((Z,_t)=>_t).filter(Z=>!Wt.has(Z)),N=o?o.map(Z=>K.find(_t=>_t.name===Z)).filter(Boolean):[...K].sort(()=>Math.random()-.5);for(let Z=0;Z<Zt;Z++){let _t=_s(200+Z),St=N[Z];_t.how=St.how,_t.bot={...St,base:Pd[f.pace]*(1-Z*.007),pace:.8,lane:St.guard?1.1:(Z%5-2)*.5,react:St.jump?0:120+Math.random()*380,stopAt:.74+Math.random()*.12,form:0},f.pace==="easy"&&(_t.bot.aggr=(St.aggr??.4)*.45,_t.bot.push=(St.push??.3)*.4),_t.name=St.name,_t.color=zt[Z],gt.push(_t)}for(let Z of mt){let _t=_s(Z.id);_t.name=Z.name,_t.color=Z.color,_t.bot={base:.9,pace:.9,lane:0,react:0,tame:1},_t.human=!0,gt.push(_t)}let A=f.laps*q.len,J=Ld[f.wear],Mt=f.kind==="practice";gt.forEach((Z,_t)=>{Po(q,Z,_t),Zi(Z,Z.human?c.get(Z.id)?.ty??1:At(A,J),J),Z.pen=0,Z.pits=0,Z.cuts=0,Z.used=[Z.ty],Z.noted=0,Z.slot=_t,Z.auto=!Z.human,Z.stamp=Z.at=0,Z.best=0,Z.last=0,Z.lap=0,Z.done=0,Z.stuck=0,Z.sb=Z.sAt=0,Z.pbs=[0,0,0],Z.laps=[],Z.hist=[],Z.top=0,Z.cut=!1});for(let Z of et)Z.loaded=!1;p={id:++k,wallId:R.id,w:R,track:q,packed:p0(q),cars:gt,laps:Mt?999:f.laps,practice:Mt,pens:f.pens&&!Mt,wm:J,inc:[],pairs:new Map,time:f.time,goAt:0,made:He(),endAt:0,ord:[],sbest:[0,0,0],fl:null},x="race",M(),_(lt())}let lt=()=>({t:"race",id:p.id,track:p.packed,name:p.w.name,by:p.w.by,color:p.w.color,wall:p.wallId,env:p.w.env,desc:p.w.desc||"",rec:p.w.rec?{name:p.w.rec.name,ms:p.w.rec.ms,ghost:p.w.rec.ghost||null}:null,laps:p.laps,practice:p.practice,pens:p.pens,wm:p.wm,time:p.time,cars:p.cars.map(D=>({id:D.id,name:D.name,color:D.color,bot:!D.human,slot:D.slot,how:D.how,ty:D.ty}))});function Tt(){if(!(!p||p.goAt||x!=="race"||S().filter(R=>p.cars.some(q=>q.id===R.id)&&!R.loaded).length&&He()-p.made<15e3)){p.goAt=He()+(l?400:p.practice?5200:8200);for(let R of p.cars)R.at=p.goAt;_({t:"go",at:p.goAt})}}function Ut(D,R){if(!p||x!=="race"||R.byteLength<31)return;let q=new DataView(R.buffer,R.byteOffset,R.byteLength);if(q.getUint8(0)!==1)return;let et=p.cars.find(zt=>zt.id===D.id);if(!et||et.auto||et.done)return;let gt=q.getUint32(1,!0),mt=[5,9,13,17,21,25].map(zt=>q.getFloat32(zt,!0));if(!mt.every(Number.isFinite))return;if(!p.goAt||He()<p.goAt-50){et.at=He();return}let Zt=et.prog,Wt=et.stamp||p.goAt;[et.x,et.z,et.yaw,et.vx,et.vz,et.r]=mt,et.steer=q.getInt8(29)/100,et.flags=q.getUint8(30)&127,et.stamp=Math.min(gt,He()+5),et.at=He(),et.speed=et.vx*Math.sin(et.yaw)+et.vz*Math.cos(et.yaw),Li(p.track,et),et.dist>40&&Li(p.track,et,!0),ae(et,Zt,Wt,et.stamp)}function ae(D,R,q,et){let gt=vh(p.track,D),mt=p.track.len,Zt=mt/3;if(D.done)return;if(D.speed>D.top&&(D.top=D.speed),!D.cut&&Math.abs(D.d)>e0&&D.speed>12&&D.prog>0&&!(D.flags&Wn)&&D.pit<2){D.cut=!0;let St=c.get(D.id);St&&!D.auto&&m(St,{t:"cut"}),j(D)}for(let St=Math.floor(R/Zt)+1;St<=Math.floor(D.prog/Zt);St++)if(St>=1&&St>D.sb){let pt=q+(et-q)*Math.min(1,Math.max(0,(St*Zt-R)/(D.prog-R||1)))-p.goAt,dt=Math.round(pt-D.sAt),Rt=(St-1)%3;D.sAt=pt,D.sb=St;let Gt=!p.sbest[Rt]||dt<p.sbest[Rt],O=!D.pbs[Rt]||dt<D.pbs[Rt];Gt&&(p.sbest[Rt]=dt),O&&(D.pbs[Rt]=dt),_({t:"sec",id:D.id,k:Rt,ms:dt,c:Gt?2:O?1:0})}if(!gt)return;let Wt=Math.floor(D.prog/mt)*mt;if(Wt/mt<=D.lap)return;let zt=q+(et-q)*Math.min(1,Math.max(0,(Wt-R)/(D.prog-R||1)))-p.goAt,N=zt-D.last;D.lap++,D.last=zt;let A=!D.cut,J=Math.round(N);D.cut=!1,D.laps.push(A?J:-J),A&&(!D.best||N<D.best)&&(D.best=N);let Mt=A&&(!p.fl||J<p.fl.ms);Mt&&(p.fl={id:D.id,ms:J}),D.hist.push(Yt().indexOf(D)+1);let Z=p.w,_t=c.get(D.id);if(A&&_t&&!D.auto&&(!Z.rec||J<Z.rec.ms)&&(Z.rec={name:D.name,ms:J,color:D.color,pid:D.id},m(_t,{t:"record",id:Z.id,ms:J}),_(w(Z))),_({t:"lap",id:D.id,lap:D.lap,ms:J,ok:A,fl:Mt,total:Math.round(zt)}),D.lap>=p.laps&&!D.done){D.done=Math.round(zt),D.auto=!0,D.bot.pace=.72,D.bot.done=1;let St=He()+(D.human?45e3:7e4);(!p.endAt||D.human&&!p.humanIn&&St<p.endAt)&&(p.endAt=St,_({t:"closing",at:St})),D.human&&(p.humanIn=!0)}}let ft=D=>D.done+D.pen*1e3;function X(D,R,q){!p.pens||D.done&&p.fin||(D.pen+=R,_({t:"pen",id:D.id,sec:R,why:q,pen:D.pen}))}function j(D){p.pens&&(D.cuts++,D.cuts===3?_({t:"warn",id:D.id}):D.cuts>3&&X(D,5,"track limits"))}function Y(D,R,q,et){if(q.v<5.5)return;let gt=Math.min(D.id,R.id)*1e3+Math.max(D.id,R.id);if(et-(p.pairs.get(gt)||-9e9)<5e3||(p.pairs.set(gt,et),_({t:"hit",a:D.id,b:R.id,v:Math.round(q.v)}),Math.abs(q.f)<1.6||q.along<4||et-p.goAt<7e3))return;let mt=q.f>0?D:R,Zt=q.f>0?R:D;p.inc.push({at:et+2e3,front:mt,rear:Zt,v:q.along,u:mt.speed,off:mt.flags&Nn})}function $(D){if(!p.pens)return;let R=p.cars;for(let q=0;q<R.length;q++)for(let et=q+1;et<R.length;et++){let gt=wh(R[q],R[et]);gt&&Y(R[q],R[et],gt,D)}for(;p.inc.length&&p.inc[0].at<D;){let q=p.inc.shift(),et=q.front;et.done||q.rear.done||q.off||D-(q.rear.judged||-9e9)<12e3||(et.flags&Nn&&et.prog<q.rear.prog+40||et.speed<q.u*.5&&et.speed<ot(et)*.5||q.v>9&&et.prog<q.rear.prog)&&(q.rear.judged=D,X(q.rear,q.v>15?10:5,"causing a collision"))}}let ot=D=>p.track.v[D.i];function At(D,R){let q=Math.random();if(!R)return q<.5?0:1;let et=gt=>tn[gt].life/R;return D<et(0)*.95?q<.75?0:1:D<et(1)?q<.35?0:q<.9?1:2:q<.4?0:q<.8?1:2}function bt(D){let R=p.wm,q=p.laps*p.track.len-D.prog;if(!R||D.done||D.box||D.pit||p.practice)return;let et=D.w+q/(tn[D.ty].life/R);D.w>D.bot.stopAt&&et>1.12&&q>p.track.len*1.1&&(D.box=!0,D.next=q<tn[0].life/R*.9?0:q<tn[1].life/R?1:2)}function Ct(D,R,q){if(!R)return _({t:"pitin",id:D.id});D.pits++;let et=D.pen;D.pen=0,D.human&&!D.auto&&(D.ty=q,D.w=0),D.used.push(D.ty),_({t:"pitout",id:D.id,ty:D.ty,served:et})}function Yt(){return[...p.cars].sort((R,q)=>p.practice?(R.best||9e9)-(q.best||9e9)||R.slot-q.slot:R.done&&q.done?ft(R)-ft(q):R.done?-1:q.done?1:q.prog-R.prog||R.slot-q.slot)}function $t(){if(!p.practice&&p.cars.some(q=>q.done)){for(let q of p.cars)if(!q.done){let et=He()-p.goAt;q.done=Math.round(et+Math.max(.1,p.laps*p.track.len-q.prog)/Math.max(15,q.prog/et*1e3)*1e3),q.proj=!0}}let D=Yt();x="results";let R=D.find(q=>q.done&&q.human&&!q.proj)&&D[0].human?c.get(D[0].id):null;R&&R.wins++,p.results={t:"results",name:p.w.name,rows:D.map((q,et)=>({id:q.id,name:q.name,color:q.color,bot:!q.human,pos:et+1,total:q.done&&ft(q),proj:q.proj,pen:q.pen,pits:q.pits,used:q.used,best:Math.round(q.best),lap:q.lap,laps:q.laps,hist:q.hist,top:Math.round(q.top*3.6),slot:q.slot+1}))},_(p.results),M()}let Ht=en.now(),fe=0,Ae=0,Ce=new Uint8Array(276),Re=new DataView(Ce.buffer);function Ge(){let D=en.now();for(D-Ht>250&&(Ht=D-250);D-Ht>=Qn*1e3;)Ht+=Qn*1e3,p&&x!=="lobby"&&p.goAt&&Ht>=p.goAt&&Pe(Ht);if(p&&x!=="lobby"&&D-fe>=1e3/uh-2&&(fe=D,qe()),p&&x==="race"&&D-Ae>250){Ae=D,Tt();let R=Yt(),q=p.track.len,et=R.map(Zt=>[Zt.id,Zt.lap,Math.round(Zt.prog),Zt.done,Zt.pen,Zt.ty,Zt.pits,Math.round(Zt.best||0)]);_({t:"ord",o:et});let gt=p.cars.filter(Zt=>Zt.human),mt=()=>p.cars;p.goAt&&!(p.practice&&gt.some(Zt=>c.get(Zt.id)?.ws))&&((gt.length?gt:mt()).every(Zt=>Zt.done||Zt.human&&!c.get(Zt.id)?.ws)||p.endAt&&He()>p.endAt)&&(p.fin?He()>p.fin&&$t():p.fin=He()+2500)}}function Pe(D){let{track:R,cars:q}=p,et=q.map(gt=>{if(gt.auto)return gt;let mt=gt.ghost||(gt.ghost=_s(gt.id)),Zt=Math.min(.15,Math.max(0,(D-gt.stamp)/1e3));return gt.stamp?(Object.assign(mt,{x:gt.x+gt.vx*Zt,z:gt.z+gt.vz*Zt,vx:gt.vx,vz:gt.vz,yaw:gt.yaw+gt.r*Zt,y:gt.y,d:gt.d,speed:gt.speed,auto:!1,of:gt}),mt):gt});for(let gt of q){if(!gt.auto)if(He()-gt.at>1500)gt.auto=!0;else continue;let mt=gt.bot,Zt=D-p.goAt,Wt=gt.prog/(p.laps*R.len),zt=gt.prog;gt.done||(mt.pace=mt.base*(1+(mt.late?-.02+.05*Math.max(0,Wt):0)+(mt.wild?.025*Math.sin(Zt/5200+gt.slot*2)+.012:0)+(mt.flat?.006:0)+(mt.form||0))),!gt.human&&gt.lap!==mt.lapSeen&&(mt.lapSeen=gt.lap,mt.form=mt.flat?0:Math.max(-.012,Math.min(.012,(mt.form||0)+(Math.random()-.5)*.014))),gt.human||bt(gt);let N=gt.pit,A=bh(R,gt,Qn)||a0(R,gt,mt,et);gt.pit===2&&N<2&&Ct(gt,!1),gt.served&&(gt.served=!1,Ct(gt,!0,gt.ty)),Zt<mt.react?A.throttle=0:mt.jump&&Zt<3500&&(A.throttle=1),Mh(R,gt,A,Qn,Th(gt,et)*(mt.hunt?1.25:1));for(let J of et)J!==gt&&Sh(gt,J,J.auto?.5:1);gt.stuck=Math.abs(gt.speed)<2&&gt.pit<2?gt.stuck+Qn:0,gt.stuck>2.5&&(yh(R,gt),gt.stuck=0),gt.stamp=Math.round(D),ae(gt,zt,D-Qn*1e3,D)}$(D)}function qe(){Re.setUint8(0,2),Re.setUint32(1,He(),!0),Re.setUint8(5,p.cars.length);let D=6;for(let q of p.cars)Re.setUint8(D,q.id),Re.setUint32(D+1,q.stamp||0,!0),Re.setFloat32(D+5,q.x,!0),Re.setFloat32(D+9,q.z,!0),Re.setFloat32(D+13,q.yaw,!0),Re.setInt16(D+17,Math.round(q.vx*100),!0),Re.setInt16(D+19,Math.round(q.vz*100),!0),Re.setInt16(D+21,Math.round(Math.max(-9,Math.min(9,q.r))*3e3),!0),Re.setInt8(D+23,Math.round(q.steer*100)),Re.setUint8(D+24,q.flags&127|(q.auto?gh:0)),Re.setUint16(D+25,q.i,!0),D+=27;let R=Ce.slice(0,D);for(let q of c.values())q.ws?.open&&!(q.ws.queued>2e4)&&q.ws.send(R)}return G}var Oo=class{constructor(t){this.on=t,this.rtt=0,this.open=!1,this.run=0}begin(t,e={}){this.end();let i=++this.run;this.open=!0,en.resume(),this.room=g0({code:"SOLO",name:"",group:"",main:!1},{urls:()=>[],onKick(){},onChange(){},...e});let s=r=>queueMicrotask(()=>{i===this.run&&this.on(typeof r=="string"?JSON.parse(r):{t:"snap",v:new DataView(r.buffer,r.byteOffset,r.byteLength)})});this.seat={token:"me",name:t.name,color:t.color,player:null,ws:{open:!0,queued:0,send:s}},this.room.enter(this.seat),this.timer=setInterval(()=>{en.paused||this.room.tick()},4)}end(){this.run++,clearInterval(this.timer),this.room?.close(),this.room=null,this.open=!1,en.resume()}send(t){this.room?.message(this.seat,t)}raw(t){this.room?.state(this.seat,new Uint8Array(t))}now(){return en.now()}};var Bh={};$f(Bh,{awake:()=>Lh,beep:()=>Un,decode:()=>$d,engines:()=>Nh,gear:()=>Dh,music:()=>Qi,muted:()=>ha,probe:()=>fM,quiet:()=>ua,raw:()=>Yd,scratch:()=>Ho,setMusic:()=>Oh,setMuted:()=>Ph,sleep:()=>da,tap:()=>Kd,thud:()=>Fh,tune:()=>Jd,tyres:()=>Uh,unlock:()=>ji,voice:()=>Zd});var Jt=null,Ki,Bo,ir,Ih=0,x0=[],ha=!1;function ji(){if(Jt){Jt.state!=="running"&&Jt.resume().catch(()=>{});return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Jt=new n,Ki=Jt.createGain(),Ki.gain.value=ha?0:.5;let t=Jt.createDynamicsCompressor();Ki.connect(t),t.connect(Jt.destination),Bo=Jt.createGain(),Bo.gain.value=ha?0:.95;{let s=Jt.createBiquadFilter(),r=Jt.createBiquadFilter();s.type="highpass",s.frequency.value=130,r.type="peaking",r.frequency.value=2600,r.gain.value=4,Bo.connect(s),s.connect(r),r.connect(t)}let e=Jt.createBuffer(1,Jt.sampleRate,Jt.sampleRate),i=e.getChannelData(0);for(let s=0;s<i.length;s++)i[s]=Math.random()*2-1;ir=Jt.createBufferSource(),ir.buffer=e,ir.loop=!0,ir.start();for(let s=0;s<3;s++){let r=Jt.createBiquadFilter(),a=Jt.createGain(),o=Jt.createOscillator(),l=Jt.createOscillator(),c=Jt.createGain();r.type="lowpass",r.Q.value=1.2,a.gain.value=0,o.type="sawtooth",l.type="square",c.gain.value=.35,o.connect(r),l.connect(c),c.connect(r),r.connect(a),a.connect(Ki),o.start(),l.start(),x0.push({f:r,g:a,a:o,s:l})}_0=Wd(1500,3),v0=Wd(500,.6),sr=Wd(3400,.9),Jt.resume?.().catch(()=>{}),uM()}var _0,v0,sr;function Wd(n,t){let e=Jt.createBiquadFilter(),i=Jt.createGain();return e.type="bandpass",e.frequency.value=n,e.Q.value=t,i.gain.value=0,ir.connect(e),e.connect(i),i.connect(Ki),{f:e,g:i}}function Ph(n){ha=n,Jt&&(qd(),Bo.gain.setTargetAtTime(n?0:.95,Jt.currentTime,.03))}var qd=()=>Ki.gain.setTargetAtTime(ha?0:Ih?.2:.5,Jt.currentTime,Ih?.06:.3),Lh=()=>Jt?.state==="running"&&!ha;function Yd(n,t){let e=Jt.createBuffer(1,n.length,t);return e.copyToChannel(n,0),e}var $d=n=>new Promise((t,e)=>Jt.decodeAudioData(n,t,e));function Zd(n,t,e){let i=Jt.createBufferSource();i.buffer=n,i.playbackRate.value=t,i.connect(Bo),Ih++,qd();let s=!1,r=a=>{s||(s=!0,Ih--,qd(),a&&e())};return i.onended=()=>r(!0),i.start(),()=>{r(!1);try{i.stop()}catch{}}}function Dh(n){n=Math.max(0,n);let t=Math.min(7,Math.floor(n/11)),e=t*11;return{n:t+1,rpm:t>=7?.55+Math.min(.45,(n-77)/14):(t?.5:.15)+(t?.5:.85)*(n-e)/11}}function Nh(n){if(!Jt)return;let t=Jt.currentTime;for(let e=0;e<3;e++){let i=x0[e],s=n[e];if(!s){i.g.gain.setTargetAtTime(0,t,.08);continue}let r=62+Dh(s.u).rpm*205;i.a.frequency.setTargetAtTime(r,t,.025),i.s.frequency.setTargetAtTime(r*.5,t,.025),i.f.frequency.setTargetAtTime(500+r*(s.gas?7:3),t,.05),i.g.gain.setTargetAtTime(s.vol*(s.gas?.15:.09),t,.05)}}function Uh(n,t){if(!Jt)return;let e=Jt.currentTime;_0.g.gain.setTargetAtTime(n*.16,e,.05),v0.g.gain.setTargetAtTime(Math.min(.09,t*.0011),e,.1)}function ua(){Jt&&(Nh([]),Uh(0,0))}function Un(n=440,t=.16,e=.3,i="square"){if(!Jt)return;let s=Jt.createOscillator(),r=Jt.createGain(),a=Jt.currentTime;s.type=i,s.frequency.value=n,r.gain.setValueAtTime(e,a),r.gain.exponentialRampToValueAtTime(.001,a+t),s.connect(r),r.connect(Ki),s.start(),s.stop(a+t)}function Fh(n){if(!Jt)return;let t=Jt.createBiquadFilter(),e=Jt.createGain(),i=Jt.currentTime;t.type="lowpass",t.frequency.value=420,e.gain.setValueAtTime(Math.min(.8,n*.06),i),e.gain.exponentialRampToValueAtTime(.001,i+.22),ir.connect(t),t.connect(e),e.connect(Ki),setTimeout(()=>{ir.disconnect(t),e.disconnect()},260)}function Jd(){[523,659,784,1047].forEach((n,t)=>setTimeout(()=>Un(n,.3,.2,"triangle"),t*110))}function da(n){Jt&&(n?Jt.suspend():Jt.resume())?.catch?.(()=>{})}function Ho(n){Jt&&(sr.g.gain.setTargetAtTime(Math.min(.32,n*.02),Jt.currentTime,.02),sr.f.frequency.setTargetAtTime(2600+Math.min(2200,n*60),Jt.currentTime,.04))}function Kd(){if(!Jt)return;let n=Jt.currentTime;sr.g.gain.cancelScheduledValues(n),sr.g.gain.setValueAtTime(.22,n),sr.g.gain.exponentialRampToValueAtTime(.001,n+.07),sr.g.gain.setValueAtTime(0,n+.08)}var hM=7680/148,Xd=.5,ko=null,zo=[],Ms,oa,la,ca="off",y0=!0;async function uM(){Ms=Jt.createGain(),oa=Jt.createGain(),la=Jt.createGain(),oa.gain.value=la.gain.value=0,Ms.gain.value=y0?1:0,oa.connect(Ms),la.connect(Ms),Ms.connect(Ki);try{ko=await Promise.all(["theme-calm.mp3","theme-drive.mp3"].map(async t=>{let e=await(await fetch(t)).arrayBuffer();return new Promise((i,s)=>Jt.decodeAudioData(e,i,s))}))}catch{return}let n=ca;ca="off",Qi(n)}function dM(){for(let t of zo)try{t.stop()}catch{}let n=Jt.currentTime+.03;zo=ko.map((t,e)=>{let i=Jt.createBufferSource();return i.buffer=t,i.loop=!0,i.loopStart=Xd,i.loopEnd=Xd+hM,i.connect(e?la:oa),i.start(n,Xd),i})}function Qi(n){if(n===ca)return;let t=ca;if(ca=n,!Jt||!ko)return;let e=Jt.currentTime,i=(o,l,c)=>{o.gain.cancelScheduledValues(e),o.gain.setTargetAtTime(l,e,c)};(n==="menu"&&t!=="race"&&t!=="last"&&t!=="results"||n==="race"&&t!=="last"||!zo.length)&&dM();let[s,r,a]={off:[0,0,.2],menu:[.62,0,.5],grid:[0,0,.5],race:[.3,.42,.02],last:[.33,.48,.1],results:[.6,.25,.6]}[n];i(oa,s,a),i(la,r,a);for(let o of zo)o.playbackRate.setTargetAtTime(n==="last"?1.075:1,e,.25)}function Oh(n){y0=n,Jt&&Ms&&Ms.gain.setTargetAtTime(n?1:0,Jt.currentTime,.08)}var fM=()=>({ready:!!ko,mode:ca,state:Jt?.state,calm:oa?.gain.value,drive:la?.gain.value,rate:zo[0]?.playbackRate.value,length:ko?.[0].duration,bus:Ms,A:Jt});var jd={};function tf(n,t){if(!jd[t]){let e=document.createElement("canvas");e.width=e.height=96;let i=e.getContext("2d"),s=i.createImageData(96,96),r=parseInt(t.slice(1),16);for(let a=0;a<s.data.length;a+=4)s.data[a]=r>>16,s.data[a+1]=r>>8&255,s.data[a+2]=r&255,s.data[a+3]=Math.random()<.16?70:190+Math.random()*65;i.putImageData(s,0,0),jd[t]=e}return n.createPattern(jd[t],"repeat")}var Go=(n,t,e)=>{n.beginPath(),t.forEach((i,s)=>s?n.lineTo(i[0],i[1]):n.moveTo(i[0],i[1])),e&&n.closePath()};function pa(){let n="http://www.w3.org/2000/svg",t=document.createElementNS(n,"svg"),e=document.createElementNS(n,"use");return e.setAttribute("href","#car"),t.setAttribute("class","car"),t.setAttribute("viewBox","0 0 86 40"),t.setAttribute("aria-hidden","true"),t.append(e),t}var fa=new Map;function zh(n){if(!fa.has(n.id)){let t=Di(n.pts,n.flip,n.start||0);fa.set(n.id,t.ok?t.track:null),fa.size>60&&fa.delete(fa.keys().next().value)}return fa.get(n.id)}function S0(n,t,e,{color:i="#ffffff",w:s=4,full:r=!0,u:a=1,trace:o}={}){let l=t.n,c=[];for(let h=0;h<l;h+=2)c.push(e(h));if(n.save(),n.lineJoin=n.lineCap="round",r&&t.bridges){n.lineWidth=s*3,n.strokeStyle="rgba(255,255,255,.2)";for(let h=0;h<l;h++)t.h[h]>4&&(Go(n,[e(h),e((h+1)%l)]),n.stroke())}n.strokeStyle=tf(n,i),n.lineWidth=s,Go(n,c,!0),n.stroke(),o&&(n.strokeStyle="#ffd21f",n.lineWidth=s*.6,Go(n,o),n.stroke());let u=h=>{let d=e((h-2+l)%l),g=e((h+2)%l),p=Math.hypot(g[0]-d[0],g[1]-d[1])||1;return[(g[0]-d[0])/p,(g[1]-d[1])/p]},f=(h,d,g,p)=>{let x=e(h),m=u(h);n.strokeStyle=p,n.lineWidth=g,n.lineCap="butt",n.beginPath(),n.moveTo(x[0]-m[1]*d,x[1]+m[0]*d),n.lineTo(x[0]+m[1]*d,x[1]-m[0]*d),n.stroke()};if(f(0,s*2.6,Math.max(3,s*1.3),"#ffd21f"),r){n.textAlign="center",n.textBaseline="middle";let h=e(0),d=u(0),g=[h[0]+d[1]*25*a,h[1]-d[0]*25*a];n.lineCap="round",n.strokeStyle="#ffd21f",n.lineWidth=2.5*a,n.beginPath(),n.moveTo(g[0]-d[0]*15*a,g[1]-d[1]*15*a),n.lineTo(g[0]+d[0]*15*a,g[1]+d[1]*15*a);for(let x of[-1,1])n.moveTo(g[0]+d[0]*15*a,g[1]+d[1]*15*a),n.lineTo(g[0]+d[0]*7*a-d[1]*6*a*x,g[1]+d[1]*7*a+d[0]*6*a*x);n.stroke();let p=t.cn.map(([x,m])=>{let _=e(x),S=u(x),M=24*a*-m;return[_[0]-S[1]*M,_[1]+S[0]*M]}).concat([g]);n.font=`600 ${15*a}px "Barlow Condensed",sans-serif`;for(let[x,m]of[[Math.round(l/3),"S1"],[Math.round(l*2/3),"S2"],[t.trap,"Trap"]]){let _=e(x),S=u(x);f(x,9*a,2*a,"#ffffff"),n.fillStyle="#cfe0ff";let M=T=>[_[0]+S[1]*T*a,_[1]-S[0]*T*a],w=T=>Math.min(...p.map(I=>Math.hypot(I[0]-T[0],I[1]-T[1]))),b=M(22),v=M(-22),y=w(b)>26*a||w(b)>=w(v)?b:v;n.fillText(m,y[0],y[1])}n.font=`700 ${16*a}px "Barlow Condensed",sans-serif`,t.cn.forEach(([x,m],_)=>{let S=e(x),M=u(x),w=24*a*-m,b=S[0]-M[1]*w,v=S[1]+M[0]*w;n.beginPath(),n.arc(b,v,12*a,0,7),n.fillStyle="#ffffff",n.fill(),n.fillStyle="#0c2a6b",n.fillText(_+1,b,v+a)})}n.restore()}function pM(n,t,e,i){let s=1e9,r=1e9,a=-1e9,o=-1e9;for(let c=0;c<n.n;c++)s=Math.min(s,n.x[c]),a=Math.max(a,n.x[c]),r=Math.min(r,n.z[c]),o=Math.max(o,n.z[c]);let l=Math.min((t-i*2)/(a-s),(e-i*2)/(o-r));return{k:l,x:t/2-(s+a)/2*l,y:e/2-(r+o)/2*l}}function ma(n,t,e={}){let i=n.getBoundingClientRect(),s=e.size?1:Math.min(2,devicePixelRatio||1),r=e.size?e.size[0]:i.width,a=e.size?e.size[1]:i.height;if(r<4||a<4)return;n.width=r*s,n.height=a*s;let o=n.getContext("2d");o.scale(s,s);let l=e.u||Math.max(.62,Math.min(1.05,a/420)),c=pM(t,r,a,e.full===!1?r*.07:46*l);S0(o,t,u=>[t.x[u]*c.k+c.x,t.z[u]*c.k+c.y],{u:l,w:e.full===!1?Math.max(2.5,r/62):5*l,...e,trace:e.trace?.map(u=>[u[0]*c.k+c.x,u[1]*c.k+c.y])})}function ef(n,t){if(n.length<3)return n;let e=new Uint8Array(n.length);e[0]=e[n.length-1]=1;let i=[[0,n.length-1]];for(;i.length;){let[s,r]=i.pop(),[a,o]=n[s],l=n[r][0]-a,c=n[r][1]-o,u=Math.hypot(l,c),f=t,h=-1;for(let d=s+1;d<r;d++){let g=u?Math.abs((n[d][0]-a)*c-(n[d][1]-o)*l)/u:Math.hypot(n[d][0]-a,n[d][1]-o);g>f&&(f=g,h=d)}h>0&&(e[h]=1,i.push([s,h],[h,r]))}return n.filter((s,r)=>e[r])}var kh=class{constructor(t,e){this.cv=t,this.onChange=e,this.color="#ffffff",this.past=[],this.blank();let i=null,s="",r=o=>{let l=t.getBoundingClientRect();return[o.clientX-l.left,o.clientY-l.top]},a=(o,l,c)=>Math.hypot(o[0]-l[0],o[1]-l[1])<c;t.addEventListener("pointerdown",o=>{if(i!==null||this.anim)return;o.preventDefault(),i=o.pointerId;try{t.setPointerCapture(i)}catch{}let l=r(o);if(this.res?.ok&&a(l,this.pt(0),30)){s="start",this.save();return}this.save(),s="draw",this.open&&a(l,this.raw[this.raw.length-1],34)?this.res=null:(this.blank(),this.raw=[l]),this.tip=l,this.read(!0),this.live=!0,this.open=!1,this.tell()}),t.addEventListener("pointermove",o=>{if(o.pointerId===i){if(s==="start"){let l=r(o),c=this.res.track,u=0,f=1e9;for(let p=0;p<c.n;p++){let x=this.pt(p),m=Math.hypot(x[0]-l[0],x[1]-l[1]);m<f&&(f=m,u=p)}let d=this.start+u/c.n;d>.5&&(d-=1),d<-.5&&(d+=1);let g=Di(this.pts,this.flip,d);g.ok&&g.track.startOk?(this.start=d,this.res=g,this.note=""):this.note="The start line needs a flat, straight bit of track.",this.tell();return}for(let l of o.getCoalescedEvents?.().length?o.getCoalescedEvents():[o]){let c=r(l),u=this.raw[this.raw.length-1],f=[u[0]+(c[0]-u[0])*.55,u[1]+(c[1]-u[1])*.55],h=Math.hypot(f[0]-u[0],f[1]-u[1]);this.tip=c,h>1.4&&(this.raw.push(f),Ho(h*1.8),clearTimeout(this.hush),this.hush=setTimeout(()=>Ho(0),60))}this.queue(),o.timeStamp-(this.readAt||0)>80&&(this.readAt=o.timeStamp,this.read())}});for(let o of["pointerup","pointercancel"])t.addEventListener(o,l=>{l.pointerId===i&&(i=null,this.live=!1,Ho(0),s==="draw"&&(this.raw.length>1&&this.tip&&this.raw.push(this.tip),this.tip=null,this.read(),this.finish(!1)))});addEventListener("resize",()=>{document.body.dataset.screen==="draw"&&(this.size(),this.frame())}),t.addEventListener("keydown",o=>{let l=o.shiftKey?40:10,c={ArrowLeft:[-l,0],ArrowRight:[l,0],ArrowUp:[0,-l],ArrowDown:[0,l]}[o.key];if(this.cur||(this.cur=[this.w/2,this.h/2]),c)this.cur=[Math.max(0,Math.min(this.w,this.cur[0]+c[0])),Math.max(0,Math.min(this.h,this.cur[1]+c[1]))];else if(o.key===" ")this.keys||(this.save(),this.blank(),this.keys=[]),this.keys.push(this.cur.slice()),this.raw=mM(this.keys);else if(o.key==="Enter"&&this.keys?.length>3)this.finish(!0),this.keys=null;else return;o.preventDefault(),this.paint()})}blank(){this.raw=[],this.res=null,this.pts=null,this.flip=!1,this.start=0,this.live=!1,this.open=!1,this.note="",this.keys=null,this.info=null,this.marks=[],this.rings=[],this.home=!1,this.view=null,this.anim=this.mix=null}get k(){return 1e3/Math.max(this.w,this.h)}read(t){let e=this.k,i=this.info=d0(this.raw.map(c=>[c[0]*e,c[1]*e])),s=performance.now(),r=(c,u,f)=>Math.hypot(c.x-u.x,c.y-u.y)>f;i.corners.forEach((c,u)=>{let f=this.marks[u];f?Object.assign(f,c):(this.marks.push({...c,t:s}),!t&&this.live&&Un(520+Math.min(12,u)*35,.07,.1,"triangle"))}),this.marks.length=i.corners.length;let a=null,o=i.crossings.map(c=>{let u=this.rings.find(f=>!r(f,c,30));return u||(a=c),{...c,t:u?u.t:s}});this.rings=o,a&&!t&&this.live&&Un(a.bridge?392:220,.16,.14,"triangle");let l=this.live&&this.canClose();a&&(this.said=s),l?this.note="Let go to close the loop.":a?this.note=a.bridge?"The line crosses itself here. It becomes a bridge.":"The line crosses itself here. This crossing will be untangled.":this.live&&(this.home||s-(this.said||0)>2600)&&(this.note=""),this.home=l,this.tell()}span(){let t=0;for(let e=1;e<this.raw.length;e++)t+=Math.hypot(this.raw[e][0]-this.raw[e-1][0],this.raw[e][1]-this.raw[e-1][1]);return t}canClose(){let t=this.span();if(t*this.k<200||this.raw.length<8)return!1;let e=this.raw[0],i=this.live&&this.tip||this.raw[this.raw.length-1];return Math.hypot(e[0]-i[0],e[1]-i[1])<Math.min(60,Math.max(30,t*.07))}save(){this.past.push({raw:this.raw.slice(),res:this.res,pts:this.pts,flip:this.flip,start:this.start,open:this.open,view:this.view}),this.past.length>30&&this.past.shift()}undo(){let t=this.past.pop();t&&(this.blank(),Object.assign(this,t,{raw:t.raw.slice()}),this.open?(this.read(!0),this.note="Keep going from the ring, or close the loop."):this.res&&(this.note=this.res.ok?b0(this.res.notes):this.res.msg),this.tell())}clear(){!this.raw.length&&!this.pts||(this.save(),this.blank(),this.note="Cleared. Undo brings it back.",this.tell())}load(t){this.blank(),this.pts=t.pts,this.flip=t.flip,this.start=t.start||0,this.raw=[],this.check()}size(){let t=Math.min(2,devicePixelRatio||1),e=this.cv.getBoundingClientRect();this.cv.width=e.width*t,this.cv.height=e.height*t,this.g=this.cv.getContext("2d"),this.g.setTransform(t,0,0,t,0,0),this.w=e.width,this.h=e.height,this.paint()}queue(){this.q||(this.q=!0,requestAnimationFrame(()=>{this.q=!1,this.paint()}))}tell(){this.paint(),this.onChange(this)}finish(t){let e=this.raw[0],i=this.raw.length>1?this.span():0;if(this.raw.length<8||i*this.k<160){let c=this.past.pop();return this.blank(),c&&Object.assign(this,c),this.note="Draw a bigger loop.",this.tell()}let s=-1;if(!t){let c=Math.min(46,Math.max(24,i*.05));for(let u=Math.floor(this.raw.length*.7);u<this.raw.length;u++){let f=Math.hypot(this.raw[u][0]-e[0],this.raw[u][1]-e[1]);f<c&&(c=f,s=u)}if(s<0&&!this.canClose())return this.open=!0,this.note="Keep going from the ring, or close the loop.",this.tell()}let r=s>0?this.raw.slice(0,s+1):this.raw,a=this.keys?r:f0(r),o=a.slice(r.length);this.open=!1,this.raw=r,this.marks=this.info?.corners.length?this.marks:[],this.note="";let l=()=>{this.raw=a;let c=this.k,u=a.map(d=>[d[0]*c,d[1]*c]),f=1.1,h=ef(u,f);for(;h.length>360;)h=ef(u,f*=1.5);this.pts=h.map(d=>[Math.round(d[0]),Math.round(d[1])]),this.flip=!1,this.start=0,this.check(),this.res.ok&&(Un(660,.18,.16,"triangle"),this.morph(a))};if(!o.length||Qd())return l();this.play(180,c=>{this.raw=r.concat(o.slice(0,Math.ceil(c*o.length)))},l),this.onChange(this)}play(t,e,i){let s=performance.now(),r=this.anim={},a=()=>{if(this.anim!==r)return;let o=Math.min(1,(performance.now()-s)/t);e(o),o>=1?(this.anim=null,i?.(),this.paint()):(this.paint(),requestAnimationFrame(a))};a()}morph(t){if(Qd())return;let e=240,i=this.res.track,s=M0(Array.from({length:i.n},(l,c)=>this.pt(c)),e),r=M0(t,e),a=1e18,o=r;for(let l of[r,r.slice().reverse()])for(let c=0;c<e;c+=4){let u=0;for(let f=0;f<e;f+=6){let h=l[(f+c)%e],d=s[f];u+=(h[0]-d[0])**2+(h[1]-d[1])**2}u<a&&(a=u,o=l.map((f,h)=>l[(h+c)%e]))}this.play(420,l=>{let c=l*l*(3-2*l);this.mix=o.map((u,f)=>[u[0]+(s[f][0]-u[0])*c,u[1]+(s[f][1]-u[1])*c])},()=>{this.mix=null})}check(){this.anim=this.mix=null,this.res=Di(this.pts,this.flip,this.start),this.note=this.res.ok?b0(this.res.notes):this.res.msg,this.marks=[],this.rings=[],this.view=null,this.tell(),this.frame()}frame(){if(this.view=null,!this.res?.ok||!this.room)return;let[t,e]=this.room(),i=34,s=this.res.track,r=1e9,a=1e9,o=-1e9,l=-1e9;for(let h=0;h<s.n;h+=2){let d=this.pt(h);r=Math.min(r,d[0]),o=Math.max(o,d[0]),a=Math.min(a,d[1]),l=Math.max(l,d[1])}if(r>i*.6&&o<this.w-i*.6&&a>t+14&&l<e-14)return this.paint();let c=Math.max(80,e-t-i*2),u=Math.min(1,(this.w-i*2)/(o-r),c/(l-a)),f=Math.max(i-r*u,Math.min(this.w-i-o*u,(r+o)/2*(1-u)));this.view=[u,f,Math.max(t+i-a*u,Math.min(e-i-l*u,(a+l)/2*(1-u)))],this.paint()}pt(t){let e=this.res.track,i=1e3/Math.max(this.w,this.h),s=this.res.map(e.x[t],e.z[t]),r=this.view||[1,0,0];return[s[0]/i*r[0]+r[1],s[1]/i*r[0]+r[2]]}paint(){let t=this.g;if(!t)return;t.clearRect(0,0,this.w,this.h),t.lineJoin=t.lineCap="round";let e=this.res,i=Math.max(.72,Math.min(1.1,this.h/620)),s=this.k;if(this.mix)t.strokeStyle=tf(t,"#ffffff"),t.lineWidth=5.5*i,Go(t,this.mix,!0),t.stroke();else if(e?.ok){S0(t,e.track,a=>this.pt(a),{u:i,w:5.5*i});let r=this.pt(0);t.strokeStyle="rgba(255,210,31,.55)",t.lineWidth=2,t.setLineDash([5,5]),t.beginPath(),t.arc(r[0],r[1],26,0,7),t.stroke(),t.setLineDash([])}else if(this.raw.length){t.strokeStyle=tf(t,"#ffffff"),t.lineWidth=6,Go(t,this.live&&this.tip?[...this.raw,this.tip]:this.raw,!!e),t.stroke();let r=this.raw[0],a=this.raw[this.raw.length-1],o=performance.now(),l=c=>{let u=Math.min(1,(o-c)/160);return u<1&&this.queue(),Qd()?1:u*(2-u)};for(let c of this.rings){let u=c.x/s,f=c.y/s;t.strokeStyle=c.bridge?"#ffd21f":"#ffffff",t.lineWidth=2.5,t.setLineDash(c.bridge?[]:[5,5]),t.beginPath(),t.arc(u,f,20*i*(1.6-.6*l(c.t)),0,7),t.stroke(),t.setLineDash([])}if(t.textAlign="center",t.textBaseline="middle",this.marks.forEach((c,u)=>{let f=l(c.t),h=c.x/s+c.ox*24*i,d=c.y/s+c.oy*24*i;t.beginPath(),t.arc(h,d,12*i*f,0,7),t.fillStyle="#ffffff",t.fill(),t.font=`700 ${16*i*f}px "Barlow Condensed",sans-serif`,t.fillStyle="#0c2a6b",t.fillText(u+1,h,d+i)}),this.live||this.open){t.strokeStyle="#ffd21f",t.lineWidth=3;for(let c of this.open?[r,a]:[r])t.beginPath(),t.arc(c[0],c[1],this.home?24:15,0,7),this.home&&(t.fillStyle="rgba(255,210,31,.3)",t.fill()),t.stroke()}}if(this.keys)for(let r of this.keys)t.fillStyle="#ffd21f",t.beginPath(),t.arc(r[0],r[1],5,0,7),t.fill();if(this.cur&&document.activeElement===this.cv){let[r,a]=this.cur;t.strokeStyle="#ffd21f",t.lineWidth=2,t.beginPath(),t.moveTo(r-16,a),t.lineTo(r+16,a),t.moveTo(r,a-16),t.lineTo(r,a+16),t.stroke()}}},Qd=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;function M0(n,t){let e=n.length,i=[0];for(let a=0;a<e;a++){let o=n[a],l=n[(a+1)%e];i.push(i[a]+Math.hypot(l[0]-o[0],l[1]-o[1]))}let s=[],r=0;for(let a=0;a<t;a++){let o=i[e]*a/t;for(;i[r+1]<o;)r++;let l=(o-i[r])/(i[r+1]-i[r]||1),c=n[r],u=n[(r+1)%e];s.push([c[0]+(u[0]-c[0])*l,c[1]+(u[1]-c[1])*l])}return s}function b0(n){let t=[],e=n.untangled.length,i=n.eased;return n.bridges&&t.push(`The line crosses itself, so there ${n.bridges>1?`are ${n.bridges} bridges`:"is a bridge"}.`),e&&t.push(`${e>1?`${e} crossings`:"One crossing"} had no room for a bridge and ${e>1?"were":"was"} untangled.`),i.length&&t.push(i.length===1?`Corner ${i[0]} was too tight for a car, so it is wider.`:"The tightest corners were too tight for a car, so they are wider."),n.scaled&&t.push(n.scaled>0?"The loop was short, so it is scaled up.":"The loop was long for one lap, so it is scaled down."),t.slice(0,2).join(" ")}function mM(n){if(n.length<3)return n;let t=[],e=n.length;for(let i=0;i<e;i++)for(let s=0;s<1;s+=.1){let[r,a,o,l]=[-1,0,1,2].map(c=>n[(i+c+e)%e]);t.push([0,1].map(c=>.5*(2*a[c]+(o[c]-r[c])*s+(2*r[c]-5*a[c]+4*o[c]-l[c])*s*s+(3*a[c]-r[c]-3*o[c]+l[c])*s**3)))}return t}var gM=n=>btoa(unescape(encodeURIComponent(n))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),xM=n=>decodeURIComponent(escape(atob(n.replace(/-/g,"+").replace(/_/g,"/"))));function w0(n,t,e){let i=t.pts,s=1.5;for(;i.length>110;)i=ef(t.pts,s*=1.4);let r=[],a=0,o=0;for(let l of i)r.push(l[0]-a,l[1]-o),[a,o]=l;return`${n}?c=${gM(JSON.stringify([1,t.name,t.env,t.flip?1:0,+(t.start||0).toFixed(4),r,e?[e.name,e.ms]:0]))}`}function T0(n){try{let[t,e,i,s,r,a,o]=JSON.parse(xM(n));if(t!==1||!Array.isArray(a)||a.length<16)return null;let l=[],c=0,u=0;for(let f=0;f+1<a.length;f+=2)l.push([c+=+a[f],u+=+a[f+1]]);return Di(l,!!s,r).ok?{name:String(e),env:i,flip:!!s,start:r,pts:l,rec:o?{name:String(o[0]),ms:+o[1]}:null}:null}catch{return null}}function E0(n,t,e,i){let s=i?1080:1200,r=i?1350:630;n.width=s,n.height=r;let a=n.getContext("2d"),o=(h,d,g,p,x=700,m="#fff",_="left")=>{a.font=`${x} ${p}px "Barlow Condensed",sans-serif`,a.fillStyle=m,a.textAlign=_,a.textBaseline="alphabetic",a.fillText(h,d,g,s-100)};a.fillStyle="#14409b",a.fillRect(0,0,s,r),a.strokeStyle="rgba(255,255,255,.09)",a.lineWidth=1;for(let h=0;h<s;h+=30)a.beginPath(),a.moveTo(h,0),a.lineTo(h,r),a.stroke();for(let h=0;h<r;h+=30)a.beginPath(),a.moveTo(0,h),a.lineTo(s,h),a.stroke();let l=document.createElement("canvas");ma(l,t,{size:[i?1e3:640,i?760:560],u:i?1.7:1.3,w:i?9:7}),a.drawImage(l,i?40:530,i?250:35),o("CHALK GP",50,78,40,800,"#ffd21f"),o(e.name,50,i?190:175,i?116:92,800);let f=i?1080:300;o(e.head,50,f,i?84:66,800,"#ffd21f"),e.lines.forEach((h,d)=>o(h,50,f+(i?62:48)*(d+1),i?46:36,600,"#dfe9ff"))}var A0={day:{top:"#2f6fb5",low:"#c4dcea",grass:"#6d8250",grass2:"#5c7343",road:"#74767b",sun:"#fff1d6",sunI:3.4,hemi:"#bcd6f2",gnd:"#77705a",hemiI:1.55,dir:[-.55,.62,.35],hill:["#6f8f86","#9ab6c0"],fog:[240,1700],cloud:"#ffffff",cloudO:.95,lit:0,sea:"#2f7f97",exp:1.02},sunset:{top:"#38568f",low:"#f3c59c",grass:"#7d8242",grass2:"#6b7038",road:"#767679",sun:"#ffb878",sunI:4,hemi:"#d3cdd2",gnd:"#8a7a68",hemiI:1.9,dir:[-.8,.3,.5],hill:["#7c6f82","#c29a8f"],fog:[200,1450],cloud:"#ffd8bd",cloudO:.9,lit:.7,sea:"#5f7f92",exp:1.05},overcast:{top:"#8a99a6",low:"#c9d0d3",grass:"#647558",grass2:"#56664b",road:"#5c6066",sun:"#e8eef2",sunI:1.1,hemi:"#d3dde4",gnd:"#6f6f64",hemiI:2.5,dir:[-.3,.85,.3],hill:["#7d8d8c","#a6b1b4"],fog:[130,1e3],cloud:"#e4e9ec",cloudO:.8,lit:.35,sea:"#5d7a85",exp:1},dusk:{top:"#131c40",low:"#7b6a9c",grass:"#3f5a4c",grass2:"#364d42",road:"#6a6e7c",sun:"#a5b4f5",sunI:1.5,hemi:"#a3abc9",gnd:"#555a66",hemiI:2.2,dir:[.5,.55,-.5],hill:["#363d63","#574f80"],fog:[150,1200],cloud:"#81759f",cloudO:.7,lit:1.6,sea:"#2a3f66",exp:1.15}},_M=[["NORRVIK TYRES","#10243f","#ffffff"],["Pemba Coffee","#6b2f1a","#ffe9c9"],["HALDEN","#ffffff","#c8202f"],["Kestrel Air","#0f6d8c","#ffffff"],["BRIGHTWELL OIL","#ffd21f","#1b1b1f"],["orla radio","#5b2a86","#ffffff"],["Volta Foods","#1f7a4d","#ffffff"],["CHALK GP","#123a8c","#ffffff"]],de=n=>{let t=new ee(n);return[t.r,t.g,t.b]};function vM(n){let t=(n|0)%2147483646+1;return()=>(t=t*16807%2147483647)/2147483647}function fi(n,t,e){let i=document.createElement("canvas");return i.width=n,i.height=t,e(i.getContext("2d"),n,t),i}function pi(n,t=!0,e=4){let i=new Wi(n);return i.colorSpace=cn,t&&(i.wrapS=i.wrapT=Br),i.anisotropy=e,i}var We=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}tri(t,e,i,s,r,a,o,l){this.p.push(...t,...e,...i);for(let c=0;c<3;c++)this.n.push(...s),this.c.push(...r);this.u.push(...a,...o,...l)}quad(t,e,i,s,r,a,o){if(!o){let l=e[0]-t[0],c=e[1]-t[1],u=e[2]-t[2],f=s[0]-t[0],h=s[1]-t[1],d=s[2]-t[2];o=[c*d-u*h,u*f-l*d,l*h-c*f];let g=Math.hypot(...o)||1;o=o.map(p=>p/g)}a||(a=[[0,0],[1,0],[1,1],[0,1]]),this.tri(t,e,s,o,r,a[0],a[1],a[3]),this.tri(e,i,s,o,r,a[1],a[2],a[3])}box(t,e,i,s,r,a,o,l){let c=new Je(s,r,a);c.translate(t,e,i),l&&c.applyMatrix4(l),this.add(c,o)}add(t,e){t=t.index?t.toNonIndexed():t;let i=t.attributes.position.array,s=t.attributes.normal.array,r=t.attributes.uv?.array;for(let a=0;a<i.length;a++)this.p.push(i[a]),this.n.push(s[a]);for(let a=0;a<i.length/3;a++)this.c.push(...e),this.u.push(r?r[a*2]:0,r?r[a*2+1]:0)}done(){let t=new Ve;return t.setAttribute("position",new ye(this.p,3)),t.setAttribute("normal",new ye(this.n,3)),t.setAttribute("color",new ye(this.c,3)),t.setAttribute("uv",new ye(this.u,2)),this.p=this.n=this.c=this.u=null,t.computeBoundingSphere(),t}};function nf(n,t,e){let i={...A0[t.time]||A0.day},s=t.env||"country",r=vM(n.len*7+n.n),a=n.n,o=new Vs,l=e==="high",c=e==="low";o.fog=new Wa(i.low,i.fog[0],i.fog[1]);let u=(E,B,V)=>(E=(E+a)%a,[n.x[E]-n.tz[E]*B,n.h[E]+V,n.z[E]+n.tx[E]*B]),f=new Float32Array(a);for(let E=0;E<a;E++){let B=0;for(let V=-3;V<3;V++){let Q=(E+V+a)%a,z=(Q+1)%a;B+=n.tx[Q]*n.tz[z]-n.tz[Q]*n.tx[z]}f[E]=B/(6*n.ds)}let h=(E,B,V=3)=>{let Q=1e9;for(let z=0;z<a;z+=V){let st=n.x[z]-E,ut=n.z[z]-B,vt=st*st+ut*ut;vt<Q&&(Q=vt)}return Math.sqrt(Q)};s==="coast"&&(i.grass2="#8a8654"),s==="forest"&&(i.grass="#5d7540",i.grass2="#4c6236"),s==="hills"&&(i.grass="#74804f",i.grass2="#7f7a60"),t.time==="dusk"&&(i.grass="#3f5a4c",i.grass2="#364d42");let d=c?256:512,g=pi(fi(d,d*2,(E,B,V)=>{E.fillStyle="#d6d6d6",E.fillRect(0,0,B,V);for(let Q=0;Q<B*60;Q++){let z=140+Math.random()*115|0;E.fillStyle=`rgba(${z},${z},${z},.5)`,E.fillRect(Math.random()*B,Math.random()*V,1.5,1.5)}for(let Q=0;Q<5;Q++)E.fillStyle=`rgba(${Q&1?0:255},${Q&1?0:255},${Q&1?0:255},.05)`,E.fillRect(Math.random()*B*.7,Math.random()*V*.8,B*(.2+Math.random()*.4),V*(.06+Math.random()*.2));E.strokeStyle="rgba(20,20,22,.4)",E.lineWidth=B/230;for(let Q=0;Q<4;Q++){E.beginPath();let z=Math.random()*B,st=Math.random()*V;E.moveTo(z,st);for(let ut=0;ut<9;ut++)E.lineTo(z+=(Math.random()-.5)*B*.13,st+=(Math.random()-.3)*V*.05);E.stroke()}E.fillStyle="rgba(0,0,0,.2)",E.fillRect(B*.498,0,B*.006,V)}),!0,c?2:8),p=pi(fi(64,256,(E,B,V)=>{let Q=E.createImageData(B,V);for(let z=0;z<V;z++)for(let st=0;st<B;st++){let ut=st/B,vt=Math.exp(-(((ut-.3)/.11)**2))+Math.exp(-(((ut-.7)/.11)**2)),xt=(z*B+st)*4;Q.data[xt]=Q.data[xt+1]=Q.data[xt+2]=14,Q.data[xt+3]=Math.min(150,vt*105*(.75+Math.random()*.5)+34*Math.sin(Math.PI*ut))}E.putImageData(Q,0,0)})),x=pi(fi(256,256,(E,B)=>{E.fillStyle="#f2f2f2",E.fillRect(0,0,B,B);for(let V=0;V<5200;V++){let Q=195+Math.random()*60|0;E.fillStyle=`rgba(${Q},${Q},${Q-12},.6)`,E.fillRect(Math.random()*B,Math.random()*B,1.5,2+Math.random()*4)}}),!0,c?2:4),m=pi(fi(64,256,(E,B,V)=>{let Q=E.createImageData(B,V);for(let z=0;z<V;z++)for(let st=0;st<B;st++){let ut=Math.min(st,B-1-st)/B,vt=Math.min(1,ut*7)*(Math.random()<.2?.12:.6+Math.random()*.4),xt=(z*B+st)*4;Q.data[xt]=Q.data[xt+1]=Q.data[xt+2]=255,Q.data[xt+3]=vt*235}E.putImageData(Q,0,0)})),_=new We,S=new We,M=new We,w=new We,b=de("#eceae4"),v=de("#7d7f85"),y=de("#a9a8a2"),T=de("#f3f1ea"),I=de(t.color===7?"#ff6b5e":ze[t.color]||"#ff6b5e"),P=de(i.grass),F=de(i.road),U=de("#5f6066"),k=de("#"+new ee(i.grass).lerp(new ee(i.grass2),.75).getHexString()),G=de(t.time==="dusk"?"#6d6a68":"#b8a37c"),rt=de("#a7adb3"),K=de("#6d7379"),ct=de("#c4242f"),nt=s==="town",lt=new Uint8Array(a);for(let E=0;E<a;E++)if(n.h[E]>4){for(let B=0;B<a;B++)if(n.h[E]-n.h[B]>4&&(n.x[E]-n.x[B])**2+(n.z[E]-n.z[B])**2<260){lt[E]=1;break}}let Tt=[0,1,0],Ut=6.5-.32,ae=de(t.time==="dusk"?"#55575e":"#7b7d83"),ft=(E,B)=>{let V=E*n.ds>n.len/2?E*n.ds-n.len:E*n.ds;return n.pit.wide&&B===n.pit.side&&V>n.pit.from+6&&V<n.pit.to-6};for(let E=0;E<a;E++){let B=(E+1)%a,V=E*n.ds/9,Q=(E+1)*n.ds/9,z=(vt,xt,jt,pe,Ie,Qt,Be,ln,Le,Ne,In,gr)=>vt.quad(u(E,xt,jt),u(E,Qt,Be),u(B,ln,Le),u(B,pe,Ie),Ne,In,gr);z(_,-Ut,0,-Ut,0,0,0,0,0,F,[[0,V],[.5,V],[.5,Q],[0,Q]],Tt),z(_,0,0,0,0,Ut,0,Ut,0,F,[[.5,V],[1,V],[1,Q],[.5,Q]],Tt);let st=Math.abs(f[E])>1/120||Math.abs(f[(E+4)%a])>1/120,ut=E&1?T:ct;for(let vt of[-1,1]){let xt=vt>0?n.lr[E]:n.ll[E],jt=vt>0?n.lr[B]:n.ll[B],pe=(Pn,Us,Fs,Os,ii,Aa,Vf,Wf,Xf,qf,xr,Yf)=>vt>0?z(Pn,Us,Fs,Os,ii,Aa,Vf,Wf,Xf,qf,xr,Yf):z(Pn,-Aa,Vf,-Wf,Xf,-Us,Fs,-Os,ii,qf,xr&&[xr[1],xr[0],xr[3],xr[2]],Yf);pe(M,Ut,0,Ut,0,6.5-.1,0,6.5-.1,0,b,null,Tt);let Ie=6.5+.75;if(pe(M,6.5-.1,0,6.5-.1,0,Ie,st?.06:0,Ie,st?.06:0,st?ut:F,null,Tt),xt>Ie+.05||jt>Ie+.05){let Pn=u(E,vt*Ie,0),Us=u(E,vt*xt,0),Fs=u(B,vt*jt,0),Os=u(B,vt*Ie,0),ii=Aa=>[Aa[0]/14,Aa[2]/14];pe(S,Ie,0,Ie,0,xt,0,jt,0,n.h[E]>.8?v:ft(E,vt)?ae:nt?y:Math.abs(f[E])>1/95&&(f[E]>0?vt<0:vt>0)?G:E>>2&1?P:k,[ii(Pn),ii(Us),ii(Fs),ii(Os)],Tt)}let Qt=.85,Be=nt||n.h[E]>.5||n.h[B]>.5;if(Be){let Pn=st&&!nt?E>>1&1?b:ct:y;pe(M,xt,0,jt,0,xt,Qt,jt,Qt,Pn),pe(M,xt,Qt,jt,Qt,xt+.35,Qt,jt+.35,Qt,b,null,Tt)}else if(pe(M,xt,.34,jt,.34,xt-.07,.47,jt-.07,.47,K),pe(M,xt-.07,.47,jt-.07,.47,xt,.58,jt,.58,rt),pe(M,xt,.58,jt,.58,xt-.07,.71,jt-.07,.71,K),pe(M,xt-.07,.71,jt-.07,.71,xt,.84,jt,.84,rt),pe(M,xt,.84,jt,.84,xt+.05,.3,jt+.05,.3,K),E%2===0){let Pn=u(E,vt*(xt+.14),.45);M.box(Pn[0],Pn[1],Pn[2],.12,.95,.12,K)}let ln=E*n.ds,Le=ln<90||ln>n.len-130;if(!c&&!(lt[E]||lt[B])&&(nt||Le)){let Pn=xt+.3,Us=jt+.3,Fs=E*n.ds/2.4,Os=(E+1)*n.ds/2.4;if(pe(w,Pn,.8,Us,.8,Pn,3.6,Us,3.6,[1,1,1],[[Fs,0],[Fs,1],[Os,1],[Os,0]]),E%3===0){let ii=u(E,vt*Pn,1.9);M.box(ii[0],ii[1],ii[2],.1,3.7,.1,K)}}let Ne=lt[E]||lt[B],In=Ne?-1.3:-n.h[E]-.1,gr=Ne?-1.3:-n.h[B]-.1;(Be||Ne)&&pe(M,xt+.35,Qt,jt+.35,Qt,xt+.35,In,jt+.35,gr,y)}if((lt[E]||lt[B])&&z(M,n.lr[E]+.35,-1.3,n.lr[B]+.35,-1.3,-n.ll[E]-.35,-1.3,-n.ll[B]-.35,-1.3,U),lt[E]!==lt[B]){let vt=lt[E]?B:E,xt=u(vt,-n.ll[vt]-.35,-1.3),jt=u(vt,n.lr[vt]+.35,-1.3),pe=[jt[0],-.1,jt[2]],Ie=[xt[0],-.1,xt[2]];M.quad(xt,jt,pe,Ie,y),M.quad(jt,xt,Ie,pe,y)}}let X=new We;for(let E=0;E<2;E++)for(let B=0;B<12;B++){let V=Ut*2/12,Q=-Ut+B*V,z=E*.7,st=(ut,vt)=>{let xt=u(0,ut,.02);return[xt[0]+n.tx[0]*vt,xt[1],xt[2]+n.tz[0]*vt]};X.quad(st(Q,z),st(Q+V,z),st(Q+V,z+.7),st(Q,z+.7),B+E&1?b:de("#2a2b30"),null,Tt)}for(let E=0;E<10;E++){let B=9+E*8-3,V=(Math.round(-B/n.ds)%a+a)%a,Q=E%2?2.6:-2.6,z=(st,ut)=>{let vt=u(V,Q+st,.02);return[vt[0]+n.tx[V]*ut,vt[1],vt[2]+n.tz[V]*ut]};X.quad(z(-1.3,0),z(1.3,0),z(1.3,.16),z(-1.3,.16),b,null,Tt);for(let st of[-1.3,1.14])X.quad(z(st,-1.3),z(st+.16,-1.3),z(st+.16,0),z(st,0),b,null,Tt)}{let E=n.pit,B=E.side,V=st=>(Math.round(st/n.ds)%a+a)%a,Q=(st,ut,vt,xt,jt,pe)=>{let Ie=V(st),Qt=(ln,Le)=>{let Ne=u(Ie,B*(ut+ln),.022);return[Ne[0]+n.tx[Ie]*Le,Ne[1],Ne[2]+n.tz[Ie]*Le]},Be=B>0?[Qt(0,vt),Qt(xt,vt),Qt(xt,vt+jt),Qt(0,vt+jt)]:[Qt(xt,vt),Qt(0,vt),Qt(0,vt+jt),Qt(xt,vt+jt)];X.quad(...Be,pe,null,Tt)};if(E.wide){for(let st=E.from+26;st<E.to-26;st+=n.ds)Q(st,6.5+.82,0,.18,n.ds+.05,b);for(let st of[E.from+14,E.to-30])Q(st,6.5+.9,0,4.6,.5,de("#ff3048"))}let z=E.wide?E.box-1.35:6.5-1.7;for(let st of t.cars){let ut=E.from+40+st.slot*E.gap,vt=Math.min(5.2,E.gap-1),xt=de(ze[st.color]);Q(ut,z,-vt/2,E.wide?2.5:1.5,.22,xt),Q(ut,z,vt/2-.2,E.wide?2.5:1.5,.22,xt),Q(ut,z+(E.wide?2.3:1.3),-vt/2,.22,vt,xt)}}let j=new We;for(let E=0;E<a;E++){let B=(E+1)%a,V=1.75,Q=[1,1,1],z=st=>Math.max(-6.5+2.1,Math.min(6.5-2.1,n.line[st]));j.quad(u(E,z(E)-V,.012),u(E,z(E)+V,.012),u(B,z(B)+V,.012),u(B,z(B)-V,.012),Q,[[0,E*.12],[1,E*.12],[1,E*.12+.12],[0,E*.12+.12]],Tt)}let Y=new We,$=de("#ffffff"),ot=de("#ff3048");for(let E=0;E<a;E++){let B=(E+1)%a,V=.13;!n.brake[E]&&E%4>1||Y.quad(u(E,n.line[E]-V,.02),u(E,n.line[E]+V,.02),u(B,n.line[B]+V,.02),u(B,n.line[B]-V,.02),n.brake[E]?ot:$,[[0,E*.4],[1,E*.4],[1,E*.4+.4],[0,E*.4+.4]],Tt)}let At=1e9,bt=1e9,Ct=-1e9,Yt=-1e9;for(let E=0;E<a;E++)At=Math.min(At,n.x[E]),Ct=Math.max(Ct,n.x[E]),bt=Math.min(bt,n.z[E]),Yt=Math.max(Yt,n.z[E]);let $t=(At+Ct)/2,Ht=(bt+Yt)/2,fe=new _n(4200,4200,70,70);fe.rotateX(-Math.PI/2),fe.translate($t,-.07,Ht);{let E=fe.attributes.position,B=fe.attributes.uv,V=new Float32Array(E.count*3),Q=new ee(i.grass),z=new ee(i.grass2),st=new ee;for(let ut=0;ut<E.count;ut++){let vt=E.getX(ut),xt=E.getZ(ut);B.setXY(ut,vt/14,xt/14),st.lerpColors(Q,z,.5+.5*Math.sin(vt*.013+Math.sin(xt*.009)*2)*Math.cos(xt*.011)),st.toArray(V,ut*3)}fe.setAttribute("color",new hn(V,3))}let Ae=E=>new sn({vertexColors:!0,...E}),Ce=Ae({map:x}),Re=Ae(),Ge=Ae({polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Pe=(E,B,V)=>{let Q=new Ue(E,B);return Q.matrixAutoUpdate=!1,l&&(Q.receiveShadow=!0,Q.castShadow=!!V),o.add(Q),Q};if(Pe(fe,Ce),Pe(_.done(),Ae({map:g})),Pe(S.done(),Ce),Pe(M.done(),Re),Pe(X.done(),Ge).renderOrder=2,Pe(j.done(),new sn({map:p,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),w.p.length){let E=pi(fi(64,64,(V,Q)=>{V.clearRect(0,0,Q,Q),V.strokeStyle="rgba(196,203,209,.5)",V.lineWidth=1.2;for(let z=-64;z<128;z+=16)V.beginPath(),V.moveTo(z,0),V.lineTo(z+64,64),V.moveTo(z+64,0),V.lineTo(z,64),V.stroke();V.fillStyle="rgba(190,198,205,.9)",V.fillRect(0,0,64,3)}),!0,4),B=Pe(w.done(),new sn({map:E,transparent:!0,depthWrite:!1,side:un}));B.receiveShadow=!1,B.renderOrder=6}let qe=Pe(Y.done(),new xn({opacity:.62,vertexColors:!0,map:m,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));qe.renderOrder=2,qe.visible=t.showLine!==!1;let D=new ho(i.sun,i.sunI),R=new W(...i.dir).normalize();if(D.position.copy(R).multiplyScalar(120),o.add(D,D.target),o.add(new oo(i.hemi,i.gnd,i.hemiI)),l){D.castShadow=!0,D.shadow.mapSize.set(2048,2048);let E=D.shadow.camera;E.left=E.bottom=-65,E.right=E.top=65,E.near=1,E.far=320,D.shadow.bias=-6e-4,D.shadow.normalBias=.05}let q=new Ue(new qi(2600,24,14),new Ln({side:fn,depthWrite:!1,fog:!1,uniforms:{a:{value:new ee(i.top)},b:{value:new ee(i.low)},s:{value:R},k:{value:new ee(i.sun)}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 a,b,s,k;varying vec3 d;void main(){vec3 n=normalize(d);float h=max(n.y,0.);vec3 c=mix(b,a,pow(min(h*1.7,1.),.62));float q=max(dot(n,s),0.);c+=k*(pow(q,900.)*1.5+pow(q,14.)*.16);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));q.renderOrder=-10,o.add(q);let et=new We;i.hill.forEach((E,B)=>{let V=de(E),Q=1500+B*420,z=s==="hills"?200:120,st=s==="hills"?3.2:s==="coast"?.55:1,ut=vt=>st*(40+B*70+62*Math.sin(vt*3+B*2)*Math.sin(vt*5+B)+34*Math.sin(vt*11+B*4)+(s==="hills"?26:14)*Math.abs(Math.sin(vt*23)));for(let vt=0;vt<z;vt++){let xt=vt/z*6.2832,jt=(vt+1)/z*6.2832,pe=(Ie,Qt)=>[Math.cos(Ie)*Q,Qt,Math.sin(Ie)*Q];et.quad(pe(xt,-20),pe(jt,-20),pe(jt,ut(jt)),pe(xt,ut(xt)),V,null,Tt)}});let gt=new Ue(et.done(),new xn({vertexColors:!0,fog:!1,side:un}));o.add(gt),gt.renderOrder=-8;let mt=pi(fi(256,128,(E,B,V)=>{for(let Q=0;Q<70;Q++){let z=40+Math.random()*176,st=82-Math.random()*46*(1-Math.abs(z-128)/105),ut=7+Math.random()*20,vt=E.createRadialGradient(z,st,0,z,st,ut),xt=200+Math.max(0,82-st)*1.2|0;vt.addColorStop(0,`rgba(${xt},${xt},${xt},.34)`),vt.addColorStop(1,"rgba(255,255,255,0)"),E.fillStyle=vt,E.fillRect(0,0,B,V)}}),!1),Zt=new We;for(let E=0;E<(t.time==="overcast"?30:17);E++){let B=r()*6.283,V=1900,Q=260+r()*r()*900,z=260+r()*420,st=z*(.2+r()*.12),ut=[Math.cos(B)*V,Q,Math.sin(B)*V],vt=[-Math.sin(B)*z,0,Math.cos(B)*z];Zt.quad([ut[0]-vt[0],Q-st,ut[2]-vt[2]],[ut[0]+vt[0],Q-st,ut[2]+vt[2]],[ut[0]+vt[0],Q+st,ut[2]+vt[2]],[ut[0]-vt[0],Q+st,ut[2]-vt[2]],[1,1,1])}let Wt=new Ue(Zt.done(),new xn({map:mt,color:i.cloud,transparent:!0,depthWrite:!1,fog:!1,side:un,opacity:i.cloudO}));Wt.renderOrder=-9,o.add(Wt);let zt=new xe,N=new dn,A=new W,J=new W,Mt=new W(0,1,0),Z=new ee,_t=(E,B,V,Q)=>{if(!V.length)return null;let z=new Ai(E,B,V.length);return V.forEach((st,ut)=>{z.setMatrixAt(ut,zt.compose(A.set(st.x,st.y||0,st.z),N.setFromAxisAngle(Mt,st.r||0),J.set(st.s||1,st.sy||st.s||1,st.sz||st.s||1))),st.c&&z.setColorAt(ut,Z.set(st.c))}),z.computeBoundingSphere(),l&&(z.castShadow=Q,z.receiveShadow=!1),z.matrixAutoUpdate=!1,o.add(z),z},St=de("#5b4636"),pt=new We,dt=new We,Rt=(E,B,V)=>{let Q=E.p,z=E.c;for(let st=0;st<Q.length;st+=3)if(z[st]>.99){let ut=.42+.58*Math.max(0,Math.min(1,(Q[st+1]-B)/(V-B)));z[st]=z[st+1]=z[st+2]=ut}return E},Gt=(E,B,V,Q,z=1)=>{let st=new qs(E,z),ut=st.attributes.position;for(let xt=0;xt<ut.count;xt++){let jt=ut.getX(xt),pe=ut.getY(xt),Ie=ut.getZ(xt),Qt=1+.16*Math.sin(jt*5.1+B*3)*Math.cos(pe*4.3+Q)+.1*Math.sin(Ie*7+V);ut.setXYZ(xt,jt*Qt,pe*Qt*.86,Ie*Qt)}let vt=st.attributes.normal;for(let xt=0;xt<ut.count;xt++){let jt=Math.hypot(ut.getX(xt),ut.getY(xt),ut.getZ(xt))||1;vt.setXYZ(xt,ut.getX(xt)/jt,ut.getY(xt)/jt,ut.getZ(xt)/jt)}return st.translate(B,V,Q)};pt.add(new jn(.16,.3,1.8,5).translate(0,.9,0),St);for(let[E,B,V]of[[2,2.7,2.7],[1.7,2.6,4.2],[1.3,2.4,5.7],[.85,2.3,7.1]].slice(c?1:0))pt.add(new qr(E,B,8,1,!0).translate(0,V,0),[1,1,1]);Rt(pt,1.2,8),dt.add(new jn(.18,.36,2.6,6).translate(0,1.3,0),St);for(let E of[[1.9,0,4.1,0],[1.45,1.35,3.5,.5],[1.4,-1.2,3.7,.7],[1.35,.2,3.5,-1.3],[1.35,.3,5.4,.2]].slice(0,c?3:5))dt.add(Gt(...E),[1,1,1]);Rt(dt,2.1,6.2);let O={country:1,town:.55,forest:1.9,coast:.5,hills:.95}[s],ht=[[],[]],Et=(c?210:l?620:400)*O|0,It=t.time==="dusk"?["#35574f","#2f4d4c","#40625a","#3a5a4a"]:t.time==="sunset"?["#7d7a3c","#6d7038","#94803f","#5f6a38"]:s==="forest"?["#3f6237","#34552f","#4d6d3c","#3c5a3a"]:["#567a37","#4a6d33","#688a40","#3f6233"],Pt=Yt+74,Ot=[],re=s==="forest"?-1.5:-.1;for(let E=0;E<12e3&&ht[0].length+ht[1].length<Et;E++){let B=At-170+r()*(Ct-At+340),V=bt-170+r()*(Yt-bt+340),Q=r()<.62;if(Q){let ut=r()*a|0,vt=r()<.5?-1:1,xt=u(ut,vt*((vt>0?n.lr[ut]:n.ll[ut])+7+r()*r()*60),0);B=xt[0],V=xt[2]}if(s==="coast"&&V>Pt-26||!Q&&Math.sin(B*.021+2)+Math.sin(V*.024+1)+Math.sin((B+V)*.012)<re+r()*.8||h(B,V)<18.5)continue;let st=s==="forest"||s==="hills"?r()<.82:Math.sin(B*.006)+Math.cos(V*.007)>.7;ht[st?0:1].push({x:B,z:V,r:r()*6.28,s:.85+r()*.8,c:It[r()*4|0]})}let wt=(E,B,V)=>ht.forEach((Q,z)=>{ht[z]=Q.filter(st=>(st.x-E)**2+(st.z-B)**2>V*V)}),me=fi(128,128,(E,B)=>{E.fillStyle="#fff",E.fillRect(0,0,B,B);for(let V=0;V<3;V++)for(let Q=0;Q<3;Q++)E.fillStyle="#4b5a70",E.fillRect(15+Q*39,12+V*40,20,25),E.fillStyle="#e9e6dc",E.fillRect(12+Q*39,37+V*40,26,3)}),Kt=fi(128,128,(E,B)=>{E.fillStyle="#000",E.fillRect(0,0,B,B),E.fillStyle="#ffce7a",[[0,0],[2,0],[1,1],[2,1],[0,2]].forEach(([V,Q])=>E.fillRect(15+V*39,12+Q*40,20,25))}),Ft={country:16,town:120,forest:5,coast:34,hills:10}[s]*(c?.5:1),he=[];for(let E=0;E<4e3&&he.length<Ft;E++){let B=r()*a|0,V=r()<.5?-1:1,Q=V>0?n.lr[B]:n.ll[B],z=s==="town"?Q+9+r()*5:34+r()*26,st=u(B,V*z,0),ut=7+r()*4;s==="town"&&(B*n.ds<70||B*n.ds>n.len-110)||s==="coast"&&st[2]>Pt-20||h(st[0],st[2])<(s==="town"?Q+6.5:30)||he.some(vt=>(vt.x-st[0])**2+(vt.z-st[2])**2<150)||(he.push({x:st[0],z:st[2],r:Math.atan2(n.tx[B],n.tz[B]),s:ut,sy:s==="town"?8+r()*6:5+r()*4,sz:ut+2,c:(s==="coast"?["#eae6da","#f0ece2","#dfe3e2","#e9dcc6"]:["#cdb893","#bd8f76","#cfc6b3","#a9907a","#c9ad78","#b7a99a"])[r()*4|0]}),wt(st[0],st[2],9))}let Ze=new Je(1,1,1).translate(0,.5,0),Fn=new qr(.82,.5,4,1).rotateY(Math.PI/4).translate(0,.25,0);_t(Ze,new sn({map:pi(me,!1),emissive:"#ffffff",emissiveMap:pi(Kt,!1),emissiveIntensity:i.lit}),he,!0),_t(Fn,new sn({flatShading:!0}),he.map(E=>({...E,y:E.sy,sy:6,c:["#8e4636","#7a3f35","#54565c"][E.s*7%3|0]})),!0);let Ui=new We,pr=[],ru=de("#9fa2a4"),$n=de("#4c535c"),al=de("#d5d9dc"),ei=(E,B,V)=>{let Q=Math.max(n.lr[E],n.ll[E]);if(n.h[E]>.3)return;let z=u(E,B*(Q+10),0);if(h(z[0],z[2])<15)return;let st=u(E,B*(Q+19),0);if(h(st[0],st[2])<21)return;let ut=new xe().makeRotationY(Math.atan2(B*-n.tz[E],B*n.tx[E])).setPosition(...u(E,B*(Q+3),0)),vt=new W;for(let xt=0;xt<6;xt++){Ui.box(0,.7+xt*.75,xt*1.5,V,1.4+xt*1.5>0?.75:0,1.6,ru,ut);for(let jt=0;jt<V/.85;jt++)r()<(c?.4:.78)&&(vt.set(-V/2+.5+jt*.85,1.05+xt*.75,xt*1.5).applyMatrix4(ut),pr.push({x:vt.x,y:vt.y,z:vt.z,r:Math.atan2(B*-n.tz[E],B*n.tx[E]),s:.9+r()*.25,c:["#b3282e","#d8dadb","#28406e","#d9a520","#2e2f34","#e2e0d6","#7b8a94","#c8622d"][r()*8|0]}))}Ui.box(0,2.2,9.4,V,4.4,.3,$n,ut),Ui.box(0,9,5,V+2,.3,11,al,ut);for(let xt=0;xt<=4;xt++)Ui.box(-V/2+xt*V/4,5.6,9.4,.3,6.8,.3,$n,ut);wt(z[0],z[2],V*.7+6)};ei((a-Math.round(26/n.ds))%a,-1,58),ei((a-Math.round(30/n.ds))%a,1,40);{let E=[...n.v.keys()].sort((V,Q)=>n.v[V]-n.v[Q]),B=[0];for(let V of E){if(B.length>4)break;B.some(Q=>Math.min(Math.abs(Q-V),a-Math.abs(Q-V))*n.ds<160)||(B.push(V),ei((V+a-12)%a,f[V]>0?-1:1,30))}}Ui.p.length&&Pe(Ui.done(),Re,!0);let Is=new We;Is.box(0,.4,0,.5,.8,.35,[1,1,1]),Is.add(new qs(.2,0).translate(0,1,0),de("#e8b48c"));let wa={value:0},Ta=Ae();Ta.onBeforeCompile=E=>{E.uniforms.uT=wa,E.vertexShader=`uniform float uT;
`+E.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y+=max(0.,sin(uT*7.+instanceMatrix[3][0]*1.7+instanceMatrix[3][2]))*.22;`)},_t(Is.done(),Ta,pr,!1);let ni=new We,Ps=Math.max(n.ll[0],n.lr[0])+.9,xi=new xe().makeRotationY(Math.atan2(n.tx[0],n.tz[0])).setPosition(...u(0,0,0)),On=7;for(let E of[-1,1])ni.box(E*Ps,3.9,On,.5,7.8,.5,$n,xi);for(let E of[7.2,8.9])for(let B of[-.45,.45])ni.box(0,E,On+B,Ps*2+.5,.14,.14,$n,xi);for(let E=0;E<Ps;E++){let B=-Ps+1+E*2;ni.box(B,8.05,On,.1,1.7,.1,$n,xi),ni.add(new Je(.09,2.55,.09).rotateZ(E&1?.87:-.87).translate(B+1,8.05,On-.45).applyMatrix4(xi),$n)}ni.box(0,6.1,On-.05,6.4,.9,.35,de("#22242b"),xi),Pe(ni.done(),Re,!0);let Ls=new Ue(new _n(9.5,1.5),new xn({map:pi(fi(1024,134,(E,B,V)=>{E.fillStyle="#123a8c",E.fillRect(0,0,B,V),E.fillStyle="#ffffff",E.font='700 104px "Barlow Condensed",sans-serif',E.textAlign="center",E.textBaseline="middle",E.fillText(t.name,B/2,V/2+8,B-60)}),!1)}));Ls.applyMatrix4(new xe().makeRotationY(Math.PI)),Ls.position.set(0,8.05,On-.56),Ls.updateMatrix(),Ls.applyMatrix4(xi),o.add(Ls);let Fi=new Ai(new Xs(.36,16).rotateY(Math.PI),new xn,5);for(let E=0;E<5;E++)Fi.setMatrixAt(E,zt.makeTranslation((E-2)*-1.15,6.1,On-.26).premultiply(xi)),Fi.setColorAt(E,Z.set("#3b1d22"));o.add(Fi),Fi.computeBoundingSphere();let _i=new We,mr=de("#1f2a36"),Ds=de("#d9dcdd"),Ea=de("#123a8c"),Ns=(E,B,V)=>new xe().makeRotationY(Math.atan2(B*-n.tz[E],B*n.tx[E])).setPosition(...u(E,B*V,0)),C=(a-Math.round(14/n.ds))%a;for(let E of[84,60,36]){let B=n.lr[C]+12;if(![-.5,-.25,0,.25,.5].every(st=>{let ut=new W(st*E,0,6).applyMatrix4(Ns(C,1,B));return h(ut.x,ut.z,1)>n.lr[C]+5})||s==="none")continue;let Q=Ns(C,1,B),z=(...st)=>_i.box(...st,Q);z(0,2,5,E,4,10,Ds),z(0,5.6,5.4,E-2,3.2,9,mr),z(0,7.5,4.6,E+3,.5,12.5,Ds),z(0,4.1,-.6,E,.3,2.4,Ea);for(let st=0;st<E/6-1;st++){let ut=-E/2+6+st*6;z(ut,1.6,-.03,4.2,3,.2,mr),z(ut+3,5.6,.85,.25,3.2,.2,Ds)}z(-E/2+6,10,6,8,5,7,Ds),z(-E/2+6,10.8,6,8.3,2,7.3,mr),z(-E/2+6,12.8,6,9.2,.4,8.2,Ea);for(let st=0;st<E/9;st++)z(-E/2+5+st*9,.7,-7.5,1.6,1.4,.5,st&1?Ea:Ds);{let st=new W(0,0,5).applyMatrix4(Q);wt(st.x,st.z,E*.56+4)}break}let H=[];if(s==="town"||t.time==="dusk")for(let E=6;E<a;E+=Math.round(42/n.ds)){let B=(E/14|0)&1?1:-1,V=(B>0?n.lr[E]:n.ll[E])+.9,Q=Ns(E,B,V);n.h[E]>.3||(_i.box(0,3.6,0,.16,7.2,.16,$n,Q),_i.box(0,7.2,-1.1,.14,.12,2.4,$n,Q),H.push(new W(0,7.1,-2.1).applyMatrix4(Q)))}let at=[],tt=de("#e0661f"),it=[];for(let[E,B]of n.cn){let V=B>0?-1:1;if(Math.abs(f[E])<1/85||n.h[E]>.3)continue;for(let ut=-7;ut<=7;ut++){let vt=(E+ut+a)%a,xt=(V>0?n.lr[vt]:n.ll[vt])-.42;if(!(xt<6.5+1.6))for(let jt=0;jt<3;jt++){let pe=u(vt,V*xt,.02+jt*.27);at.push({x:pe[0],y:pe[1],z:pe[2],c:ut+8>>1&1?"#26272b":jt===1?"#c4242f":"#e6e4de"},{x:pe[0]+n.tx[vt]*1.1,y:pe[1],z:pe[2]+n.tz[vt]*1.1,c:ut+8>>1&1?"#26272b":jt===1?"#c4242f":"#e6e4de"})}}let Q=(E+11)%a,z=(V>0?n.lr[Q]:n.ll[Q])+2.4,st=Ns(Q,V,z);h(...[0,2].map(ut=>u(Q,V*z,0)[ut]),1)>6.5+3&&n.h[Q]<.3&&(_i.box(0,1.2,0,2.2,2.4,1.8,tt,st),_i.box(0,1.6,-.92,1.5,.8,.05,mr,st))}if(at.length&&_t(new jn(.42,.42,.26,9).translate(0,.13,0),new sn,at,!0),_i.p.length&&Pe(_i.done(),Re,!0),H.length&&i.lit>.5){let E=new Ve().setFromPoints(H),B=pi(fi(64,64,(Q,z)=>{let st=Q.createRadialGradient(32,32,0,32,32,32);st.addColorStop(0,"rgba(255,240,205,1)"),st.addColorStop(.2,"rgba(255,214,140,.6)"),st.addColorStop(1,"rgba(255,200,120,0)"),Q.fillStyle=st,Q.fillRect(0,0,z,z)}),!1),V=new Ws(E,new Xr({map:B,size:6,transparent:!0,depthWrite:!1,blending:uo}));V.renderOrder=7,o.add(V)}let Lt=t.cars.filter(E=>!E.bot).concat(t.cars.filter(E=>E.bot)).slice(0,5),Vt=16,Dt=pi(fi(c?512:1024,c?1024:2048,(E,B,V)=>{let Q=V/Vt;for(let z=0;z<Vt;z++){let st=z*Q;if(z>=13){E.fillStyle="#f2f0ea",E.fillRect(0,st,B,Q),E.fillStyle="#17181c",E.font=`800 ${Q*.95}px "Barlow Condensed",sans-serif`,E.textAlign="center",E.textBaseline="middle",E.fillText(["150","100","50"][z-13],B/8,st+Q*.56,B/4-10);continue}let ut=z<8?_M[z]:[Lt[(z-8)%Lt.length].name.toUpperCase(),ze[Lt[(z-8)%Lt.length].color],"#17181c"];E.fillStyle=ut[1],E.fillRect(0,st,B,Q),E.fillStyle=ut[2],E.font=`800 ${Q*.74}px "Barlow Condensed",sans-serif`,E.textAlign="center",E.textBaseline="middle",E.fillText(ut[0],B/2,st+Q*.55,B-40)}}),!1,8),Bt=new We,ne=(E,B,V,Q,z=1)=>{let st=new _n(B,V).applyMatrix4(Q),ut=st.attributes.uv;for(let vt=0;vt<4;vt++)ut.setXY(vt,ut.getX(vt)*z,1-(E+1-ut.getY(vt))/Vt);Bt.add(st,[1,1,1])},ie=(E,B,V)=>{E=(E+a)%a;let Q=(B>0?n.lr[E]:n.ll[E])+.55,z=u(E,B*Q,0);n.h[E]>.3||h(z[0],z[2],1)<Q-1.2||ne(V,7.6,.95,new xe().makeRotationY(Math.atan2(B*-n.tz[E],B*n.tx[E])+Math.PI).setPosition(z[0],1.36,z[2]))},ve=Math.round(8/n.ds),qt=r()*8|0;for(let E=-10;E<9;E++)ie(E*ve,-1,(qt+(E+10>>1))%8),Math.abs(E)>5&&ie(E*ve,1,(qt+E+12)%13);for(let[E,B]of n.cn)for(let V=-3;V<=3;V++)ie(E+6+V*ve,B>0?-1:1,(qt+E+(V>>1)+9)%13);for(let E=0;E<a;E++)if(n.brake[E]&&!n.brake[(E+1)%a]){let B=E;for(;n.brake[(B-1+a)%a]&&E-B<80;)B--;if(n.v[(B+a)%a]-n.v[E]<16)continue;[150,100,50].forEach((V,Q)=>{let z=((E-Math.round(V/n.ds))%a+a)%a,st=1,ut=n.lr[z]-.5,vt=u(z,st*ut,0),xt=new xe().makeRotationY(Math.atan2(n.tx[z],n.tz[z])+Math.PI).setPosition(vt[0],vt[1]+1.55,vt[2]);ne(13+Q,1.5,1.05,xt,.25)})}if(Bt.p.length){let E=new Ue(Bt.done(),new sn({map:Dt,side:un}));E.matrixAutoUpdate=!1,E.receiveShadow=l,o.add(E)}if(s==="coast"){let E=new Ue(new _n(4200,46).rotateX(-Math.PI/2).translate($t,-.045,Pt+6),new sn({color:t.time==="dusk"?"#6f6d70":"#cdb98c",map:x}));E.geometry.attributes.uv.array.forEach((Q,z,st)=>{st[z]=Q*(z&1?3:280)});let B=new Ue(new _n(4200,2e3).rotateX(-Math.PI/2).translate($t,-.03,Pt+1024),new so({color:i.sea,shininess:90,specular:"#9fb4bd"}));o.add(E,B);let V=new We;for(let Q=0;Q<9;Q++){let z=At-120+r()*(Ct-At+240),st=Pt+90+r()*240,ut=new xe().makeRotationY(r()*6).setPosition(z,0,st);V.box(0,.5,0,2.2,1.2,7,b,ut),V.box(0,5,0,.15,9,.15,$n,ut);let vt=new W(0,1.4,.3).applyMatrix4(ut),xt=new W(0,9,.2).applyMatrix4(ut),jt=new W(0,1.4,3.4).applyMatrix4(ut);for(let pe of[[vt,xt,jt],[vt,jt,xt]])V.tri(...pe.map(Ie=>Ie.toArray()),[0,.4,.9],de("#f3efe4"),[0,0],[0,0],[0,0])}Pe(V.done(),Re)}if(s==="hills"||s==="coast"){let E=[];for(let B=0;B<900&&E.length<(c?40:110);B++){let V=At-140+r()*(Ct-At+280),Q=bt-140+r()*(Yt-bt+280);if(h(V,Q)<21||s==="coast"&&Math.abs(Q-Pt)>22)continue;let z=.8+r()*r()*(s==="hills"?7:2.5);E.push({x:V,z:Q,y:z*.2,r:r()*6,s:z,sy:z*(.6+r()*.5),sz:z,c:["#86827a","#77756f","#97917f"][r()*3|0]})}_t(new qs(1,0),new sn({flatShading:!0}),E,!0)}if(s==="country"){let E=[];for(let B=0;B<400&&E.length<34;B++){let V=At-60+r()*(Ct-At+120),Q=bt-60+r()*(Yt-bt+120);h(V,Q)<26||E.push({x:V,z:Q,r:r()*6,c:"#c9ad62"})}_t(new jn(.75,.75,1.3,12).rotateZ(Math.PI/2).translate(0,.75,0),new sn,E,!0)}ht.forEach((E,B)=>_t((B?dt:pt).done(),Ae(),E,!0));let _e=-1;return{scene:o,sun:D,pal:i,aid:qe,follow(E,B){if(q.position.set(B.position.x,0,B.position.z),gt.position.set(B.position.x*.9,0,B.position.z*.9),Wt.position.copy(q.position),l){let V=.0634765625,Q=Math.round(E.x/V)*V,z=Math.round(E.z/V)*V;D.target.position.set(Q,E.y,z),D.position.set(Q+R.x*150,E.y+R.y*150,z+R.z*150)}},time(E){wa.value=E},lights(E){if(E!==_e){_e=E;for(let B=0;B<5;B++)Fi.setColorAt(B,Z.set(E===9?"#46f08c":B<E?"#ff2a3c":"#3b1d22"));Fi.instanceColor.needsUpdate=!0}},shadows(E){D.castShadow=E&&l},dispose(){o.traverse(E=>{if(E.geometry?.dispose(),E.material){for(let B of["map","emissiveMap"])E.material[B]?.dispose();E.material.dispose()}E.shadow?.map?.dispose(),E.isInstancedMesh&&E.dispose()})}}}function Vo(n,t=14,e=.62,i=0){let s=[],r=[];n.forEach(([l,c,u,f])=>{for(let h=0;h<t;h++){let d=h/t*Math.PI*2,g=Math.cos(d),p=Math.sin(d);s.push(i+Math.sign(g)*Math.abs(g)**e*c,(u+f)/2+Math.sign(p)*Math.abs(p)**e*(f-u)/2,l)}});for(let l=0;l<n.length-1;l++)for(let c=0;c<t;c++){let u=l*t+c,f=l*t+(c+1)%t,h=u+t,d=f+t;r.push(u,f,h,f,d,h)}let a=(l,c)=>{let u=n[l],f=s.length/3;s.push(i,(u[2]+u[3])/2,u[0]);for(let h=0;h<t;h++){let d=l*t+h,g=l*t+(h+1)%t;c?r.push(f,g,d):r.push(f,d,g)}};a(0,!0),a(n.length-1,!1);let o=new Ve;return o.setAttribute("position",new ye(s,3)),o.setIndex(r),o.computeVertexNormals(),o}var C0=[["c","w","c","w"],["w","c","c","k"],["k","c","c","k"],["c","c","k","w"],["w","w","c","c"],["c","k","w","c"]];function R0(n,t,e){let i=new We,s={c:de(n),w:de("#eeece6"),k:de("#1c1e23")},[r,a,o,l]=C0[t%6].map(g=>s[g]),c=s.c,u=de("#17181c"),f=de("#23252b"),h=de("#6f747c"),d=e?10:18;i.add(Vo([[1,.3,.19,.58],[1.5,.235,.22,.51],[2,.175,.25,.42],[2.35,.13,.26,.36],[2.58,.085,.27,.33]],d,.7),r),i.add(Vo([[-1.98,.13,.3,.5],[-1.6,.27,.2,.7],[-.9,.41,.14,.82],[-.35,.42,.13,.74],[.1,.4,.13,.68],[.55,.35,.15,.645],[1.02,.3,.19,.58]],d,.66),a),i.add(Vo([[-1.98,.035,.55,.66],[-1.4,.1,.58,.92],[-.85,.17,.6,1.1],[-.55,.185,.62,1.17],[-.44,.15,.74,1.14]],d,.75),l),i.add(Vo([[-.47,.115,.86,1.09],[-.42,.1,.88,1.07]],10),u),i.box(0,1.02,-1.3,.025,.36,.9,l);for(let g of[-1,1]){i.add(Vo([[-1.75,.05,.17,.3],[-1.3,.17,.15,.43],[-.8,.27,.13,.55],[-.2,.33,.13,.63],[.2,.31,.17,.63],[.34,.25,.24,.6]],d-4,.6,g*.58),o),i.box(g*.6,.43,.35,.38,.2,.03,u),i.box(g*.6,.655,-.15,.3,.02,.4,u),i.box(g*.8,.2,.55,.03,.28,.5,f),i.box(g*.87,.09,-.2,.05,.06,2.7,c),i.add(new Je(.2,.11,.09).rotateY(g*-.12).translate(g*.63,.8,.5),r),i.box(g*.63,.8,.452,.17,.085,.01,de("#8fa3b5")),i.box(g*.47,.75,.5,.22,.025,.04,f);for(let[p,x,m]of[[1.62,.22,.4],[-1.5,.24,.46]])for(let[_,S]of[[.26,x],[-.26,x],[.18,m],[-.18,m]]){let M=new xe().makeRotationY(g*(_>0?-.3:.3)).setPosition(g*.46,S,p+_*.55);i.box(0,0,0,.66,.03,.055,f,M)}i.box(g*.96,.24,2.36,.025,.26,.6,c),i.box(g*.9,.3,2.22,.2,.025,.24,c),i.add(new Je(.035,.82,.66).translate(g*.7,.78,-2.17),u),i.box(g*.722,.98,-2.17,.012,.32,.6,c)}i.box(0,.095,-.3,1.72,.04,3.1,f),i.add(new Je(1.3,.03,.62).rotateX(.42).translate(0,.24,-2.02),f);for(let g of[-.45,-.15,.15,.45])i.box(g,.22,-2.05,.025,.22,.55,u);i.box(0,.15,2.5,1.9,.03,.28,c),i.add(new Je(1.84,.022,.17).rotateX(.24).translate(0,.21,2.33),s.w),i.add(new Je(1.8,.022,.15).rotateX(.42).translate(0,.28,2.18),c),i.add(new Je(1.38,.045,.4).rotateX(-.12).translate(0,1.02,-2.12),c),i.add(new Je(1.38,.035,.22).rotateX(-.62).translate(0,1.14,-2.35),s.w),i.box(0,.52,-2.16,1.34,.03,.24,f);for(let g of[-.11,.11])i.box(g,.76,-2.06,.035,.52,.2,u);i.add(new jn(.075,.09,.34,10,1,!0).rotateX(Math.PI/2).translate(0,.58,-2.06),h),i.add(new qi(.34,14,6,0,6.3,0,1.2).scale(.82,.28,1.35).translate(0,.62,.12),u),i.add(new qi(.165,14,10).scale(1,1.05,1.12).translate(0,.84,-.1),t%2?s.w:c),i.add(new qi(.17,12,6,0,6.3,1.25,.5).scale(1,1,1.12).translate(0,.85,-.095),de("#1a2434"));{let g=new no(.33,.032,7,18,Math.PI);g.rotateX(-Math.PI/2),g.rotateY(Math.PI),g.scale(1,1,1.55),g.translate(0,.99,-.02),i.add(g,f),i.add(new Je(.045,.36,.05).rotateX(-.5).translate(0,.84,.57),f);for(let p of[-1,1])i.add(new Je(.05,.3,.1).rotateX(.35).translate(p*.33,.86,-.08),f)}return i.done()}function yM(n){let t=n?16:26,e=new We,i=de("#1b1c1f"),s=de("#8d939b"),r=de("#303339"),a=[[.6,-.5],[.93,-.5],[.985,-.44],[1,-.34],[1,.34],[.985,.44],[.93,.5],[.6,.5]];e.add(new eo(a.map(o=>new te(...o)),t).rotateZ(-Math.PI/2),i);for(let o of[-1,1]){e.add(new Ys(.74,.8,t).rotateY(o*Math.PI/2).translate(o*.505,0,0),de("#26272b")),e.add(new Xs(.6,t).rotateY(o*Math.PI/2).translate(o*.3,0,0),r),e.add(new Ys(.52,.61,t).rotateY(o*Math.PI/2).translate(o*.49,0,0),s);for(let l=0;l<(n?5:9);l++)e.add(new Je(.05,.56,.1).translate(o*.43,.3,0).rotateX(l/(n?5:9)*6.2832),s);e.add(new jn(.13,.13,.1,8).rotateZ(Math.PI/2).translate(o*.46,0,0),r)}return e.done()}function MM(n,t,e,i){let s=e?256:512,r=document.createElement("canvas");r.width=s,r.height=s/2;let a=r.getContext("2d"),o=s/2,l=(p,x,m,_,S,M)=>{a.fillStyle=M,a.font=`800 ${x}px "Barlow Condensed",sans-serif`,a.fillText(p,m,_,S)};a.textAlign="center",a.textBaseline="middle",l("CHALK GP",o*.3,s*.5,o*.16,s*.94,"#17181c"),l(String(t),o*.56,s*.25,o*.67,s*.4,"#17181c"),l(String(t),o*.56,s*.75,o*.67,s*.4,"#ffffff");let c=new Wi(r);c.colorSpace=cn,c.anisotropy=4;let u=new We,f=(p,x,m,_,S)=>{let M=p.attributes.uv;for(let w=0;w<M.count;w++)M.setXY(w,x+(_-x)*M.getX(w),m+(S-m)*M.getY(w));u.add(p,[1,1,1])},h=C0[i%6];f(new _n(1.24,.2).rotateY(Math.PI).rotateX(.95).translate(0,1.158,-2.363),0,.68,1,1);let d=h[0]==="k"?[.5,1]:[0,.5],g=h[3]==="k"?[.5,1]:[0,.5];f(new _n(.3,.34).rotateX(-Math.PI/2+.13).rotateY(Math.PI).translate(0,.572,1.32),d[0],0,d[1],.64);for(let p of[-1,1])f(new _n(.42,.3).rotateY(p*Math.PI/2).translate(p*.024,1.03,-1.27),g[0],0,g[1],.64);return new Ue(u.done(),new sn({map:c,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}))}function bM(n,t){let e=document.createElement("canvas");e.width=256,e.height=56;let i=e.getContext("2d");i.font='700 38px "Barlow Condensed",sans-serif';let s=Math.min(240,i.measureText(n).width+30);i.fillStyle="rgba(11,30,74,.88)",i.fillRect(128-s/2,4,s,44),i.fillStyle=ze[t],i.fillRect(128-s/2,44,s,6),i.textAlign="center",i.textBaseline="middle",i.fillText(n,128,28,226);let r=new Wi(e);r.colorSpace=cn;let a=new $a(new Wr({map:r,depthWrite:!1,transparent:!0,fog:!1}));return a.renderOrder=20,a}var Wo=class{constructor(t,e,i,s,r){this.scene=t,this.tier=i;let a=e.length,o=i==="high",l=i==="low",c=l?new sn({vertexColors:!0}):new io({vertexColors:!0,roughness:.32,metalness:.12,envMap:r,envMapIntensity:.62});this.mat=c,this.items=new Map,this.lampOn=new xn({color:"#ff2a3c"}),this.lampOff=new xn({color:"#5a1a22"});let u=new Je(.16,.16,.05);e.forEach((_,S)=>{let M=new Si,w=new Si,b=new Ue(R0(ze[_.color],_.slot,l),c),v=new Ue(u,this.lampOff);v.position.set(0,.34,-2.08),b.castShadow=o,b.receiveShadow=o,w.add(b,v,MM(_,_.id%99+1,l,_.slot)),M.add(w),M.rotation.order="YXZ";let y=bM(_.name,_.color);t.add(M,y),this.items.set(_.id,{k:S,root:M,shell:w,lamp:v,tag:y,spin:0,roll:0,pitch:0,u:0,last:[null,null]})}),this.wheels=new Ai(yM(l),new sn({vertexColors:!0}),a*4),this.wheels.frustumCulled=!1,this.wheels.castShadow=o,t.add(this.wheels);let f=new We;for(let _ of[-1,1])f.add(new Ys(.7,.84,l?16:26).rotateY(_*Math.PI/2).translate(_*.512,0,0),[1,1,1]);this.bands=new Ai(f.done(),new sn({vertexColors:!0,side:un}),a*4),this.bands.frustumCulled=!1,t.add(this.bands),this.C=new ee,e.forEach(_=>this.tyre(_.id,_.ty??1));let h=document.createElement("canvas");h.width=h.height=64;let d=h.getContext("2d");d.filter="none";let g=d.createRadialGradient(32,32,4,32,32,32);g.addColorStop(0,"rgba(0,0,0,.62)"),g.addColorStop(.6,"rgba(0,0,0,.42)"),g.addColorStop(1,"rgba(0,0,0,0)"),d.fillStyle=g,d.fillRect(0,0,64,64),this.blob=new Ai(new _n(2.7,6).rotateX(-Math.PI/2),new xn({map:new Wi(h),transparent:!0,depthWrite:!1,opacity:o?.55:.95,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),a),this.blob.frustumCulled=!1,this.blob.renderOrder=4,t.add(this.blob),this.sn=i==="low"?300:1100,this.si=0,this.sp=new Float32Array(this.sn*12);let p=new Ve;this.sa=new hn(this.sp,3).setUsage(So),p.setAttribute("position",this.sa);let x=[];for(let _=0;_<this.sn;_++)x.push(_*4,_*4+1,_*4+2,_*4+1,_*4+3,_*4+2);p.setIndex(x),this.skids=new Ue(p,new xn({color:"#17181c",transparent:!0,opacity:.42,depthWrite:!1,side:un,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.skids.frustumCulled=!1,this.skids.renderOrder=3,t.add(this.skids),this.dn=i==="low"?50:150,this.di=0,this.dp=new Float32Array(this.dn*3).fill(-99),this.dd=new Float32Array(this.dn*4),this.dv=new Float32Array(this.dn*3);let m=new Ve;this.pa=new hn(this.dp,3).setUsage(So),this.qa=new hn(this.dd,4).setUsage(So),m.setAttribute("position",this.pa),m.setAttribute("data",this.qa),this.uS={value:500},this.dust=new Ws(m,new Ln({transparent:!0,depthWrite:!1,uniforms:{s:this.uS},vertexShader:"attribute vec4 data;varying vec4 v;uniform float s;void main(){v=data;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(220.,s*(1.+(1.-data.a)*2.4)/max(.5,-p.z));}",fragmentShader:`varying vec4 v;void main(){float d=length(gl_PointCoord-.5)*2.;float a=v.a*(1.-smoothstep(.2,1.,d))*.42;if(a<.01)discard;gl_FragColor=vec4(v.rgb,a);
#include <colorspace_fragment>
}`})),this.dust.frustumCulled=!1,this.dust.renderOrder=8,t.add(this.dust),this.cSmoke=de("#eeeae4"),this.cDust=de(s.grass),this.M=new xe,this.W=new xe,this.E=new Hn(0,0,0,"YXZ"),this.Q=new dn,this.V=new W,this.S=new W}tyre(t,e){let i=this.items.get(t)?.k;if(i!==void 0){for(let s=0;s<4;s++)this.bands.setColorAt(i*4+s,this.C.set(tn[e].color));this.bands.instanceColor.needsUpdate=!0}}puff(t,e,i,s,r,a){let o=this.di=(this.di+1)%this.dn;this.dp.set([t,e,i],o*3),this.dv.set([s,.9,r],o*3),this.dd.set([a[0],a[1],a[2],1],o*4)}mark(t,e,i,s,r,a,o){let l=t.last[e],c=t.last[e]=[i-a*.19,s,r-o*.19,i+a*.19,s,r+o*.19];if(!l)return;let u=(l[0]-c[0])**2+(l[2]-c[2])**2;if(u<.5){t.last[e]=l;return}if(u>40)return;let f=this.si=(this.si+1)%this.sn,h=f*12;this.sp.set(l,h),this.sp.set(c,h+6),this.sa.addUpdateRange(h,12),this.sa.needsUpdate=!0}pose(t,e,i,s,r){let a=this.items.get(t);if(!a)return;let o=Math.sin(e.yaw),l=Math.cos(e.yaw),c=(e.speed-a.u)/Math.max(i,.004);a.u=e.speed;let u=Math.min(1,i*8),f=-Math.atan(e.slope*(o*e.cx+l*e.cz));a.pitch+=(Math.max(-.045,Math.min(.045,-c*.0018))-a.pitch)*u,a.roll+=(Math.max(-.05,Math.min(.05,e.r*e.speed*.0012))-a.roll)*u,a.grade=(a.grade??f)+(f-(a.grade??f))*u,a.root.position.set(e.x,e.y,e.z),a.root.rotation.set(a.grade,e.yaw,0),a.shell.rotation.set(a.pitch,0,a.roll),a.shell.position.y=e.flags&Nn?Math.random()*.035:0,a.lamp.material=e.flags&gs?this.lampOn:this.lampOff,a.spin+=e.speed*i/.35,a.root.updateMatrix();for(let p=0;p<4;p++){let x=p<2,m=p&1?1:-1,_=x?.335:.36;this.E.set(a.spin%6.2832,x?-e.steer*.32:0,0),this.W.compose(this.V.set(m*(x?.82:.8),_,x?1.62:-1.5),this.Q.setFromEuler(this.E),this.S.set(x?.33:.44,_,_)),this.W.premultiply(a.root.matrix),this.wheels.setMatrixAt(a.k*4+p,this.W),this.bands.setMatrixAt(a.k*4+p,this.W)}this.M.copy(a.root.matrix).multiply(this.W.makeTranslation(0,.035,0)),this.blob.setMatrixAt(a.k,this.M);let h=Math.hypot(s.position.x-e.x,s.position.z-e.z),d=e.flags&(na|xs),g=e.flags&Nn;if(d&&!g&&h<120){let p=e.flags&xs?-1.6:1.5;for(let x=0;x<2;x++){let m=x?.79:-.79;this.mark(a,x,e.x-o*p-l*m,e.y+.025,e.z-l*p+o*m,-l,o)}}else a.last[0]=a.last[1]=null;if((d||g)&&Math.abs(e.speed)>9&&h<70&&Math.random()<i*(this.tier==="low"?14:34)){let p=Math.random()<.5?.8:-.8;this.puff(e.x-o*1.7-l*p,e.y+.3,e.z-l*1.7+o*p,e.vx*.25,e.vz*.25,g?this.cDust:this.cSmoke)}if(a.tag.visible=!r&&h<130&&h>5,a.tag.visible){let p=Math.max(2.6,h*.115);a.tag.position.set(e.x,e.y+1.7+p*.14,e.z),a.tag.scale.set(p,p*.22,1),a.tag.material.opacity=Math.min(1,(130-h)/40)}}end(t,e){this.uS.value=e,this.bands.instanceMatrix.needsUpdate=this.wheels.instanceMatrix.needsUpdate=this.blob.instanceMatrix.needsUpdate=!0;for(let i=0;i<this.dn;i++)this.dd[i*4+3]<=0||(this.dd[i*4+3]=Math.max(0,this.dd[i*4+3]-t*1.5),this.dp[i*3]+=this.dv[i*3]*t,this.dp[i*3+1]+=this.dv[i*3+1]*t,this.dp[i*3+2]+=this.dv[i*3+2]*t);this.pa.needsUpdate=this.qa.needsUpdate=!0}ghost(t){if(!this.gh){let e=new Ue(R0("#ffffff",4,!0),new xn({color:"#9fd0ff",transparent:!0,opacity:.34,depthWrite:!1}));e.renderOrder=9,this.scene.add(e),this.gh=e}this.gh.visible=!!t,t&&(this.gh.position.set(t.x,t.y,t.z),this.gh.rotation.y=t.yaw)}hide(t,e){let i=this.items.get(t);i&&(i.root.visible=!e)}};var Mn={steer:0,throttle:0,brake:0,touch:matchMedia("(pointer: coarse)").matches},bs=new Set,Xo=0,af=!1,of=!1,lf=!1,sf=0,ti=new Set,rf={ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",ArrowUp:"g",KeyW:"g",ArrowDown:"b",KeyS:"b",Space:"b",ShiftLeft:"x",ShiftRight:"x"};addEventListener("keydown",n=>{n.target.matches?.("input")||(rf[n.code]&&(bs.add(rf[n.code]),document.body.dataset.screen==="race"&&n.preventDefault()),n.repeat||ti.add(n.code))});addEventListener("keyup",n=>bs.delete(rf[n.code]));addEventListener("blur",()=>{bs.clear(),af=of=lf=!1,Xo=0});function I0(n,t,e,i,s){let r=null,a=0,o=()=>Math.min(78,Math.max(48,innerWidth*.085)),l=t.parentElement,c=h=>{let d=o(),g=h-a;g>d&&(a=h-d,g=d),g<-d&&(a=h+d,g=-d);let p=g/d;Xo=Math.sign(p)*Math.max(0,(Math.abs(p)-.06)/.94)**1.25,t.style.transform=`translateX(${g}px)`};n.addEventListener("pointerdown",h=>{if(r===null){r=h.pointerId;try{n.setPointerCapture(r)}catch{}a=h.clientX,l.style.left=a+"px",l.style.top=h.clientY+"px",l.classList.add("on"),c(h.clientX),h.preventDefault()}}),n.addEventListener("pointermove",h=>{h.pointerId===r&&c(h.clientX)});let u=h=>{h.pointerId===r&&(r=null,Xo=0,t.style.transform="",l.classList.remove("on"))};for(let h of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(h,u);let f=(h,d)=>{let g=new Set,p=x=>{g.delete(x.pointerId),d(g.size>0),h.classList.toggle("on",g.size>0)};h.addEventListener("pointerdown",x=>{x.preventDefault(),g.add(x.pointerId);try{h.setPointerCapture(x.pointerId)}catch{}d(!0),h.classList.add("on")});for(let x of["pointerup","pointercancel","lostpointercapture"])h.addEventListener(x,p)};f(e,h=>af=h),f(i,h=>of=h),f(s,h=>lf=h)}function P0(n){let t=(bs.has("r")?1:0)-(bs.has("l")?1:0),e=bs.has("g")?1:0,i=bs.has("b")?1:0;Xo&&(t=Xo),af&&(e=1),of&&(i=1);let s=bs.has("x")||lf,r=navigator.getGamepads?.()||[];for(let a of r){if(!a?.connected)continue;let o=a.axes[0]||0;Math.abs(o)>.12&&(t=Math.sign(o)*((Math.abs(o)-.12)/.88)**1.4),e=Math.max(e,a.buttons[7]?.value||0,a.buttons[0]?.pressed?1:0),i=Math.max(i,a.buttons[6]?.value||0,a.buttons[2]?.pressed?1:0),a.buttons[5]?.pressed&&(s=!0);let l=(a.buttons[3]?.pressed?1:0)|(a.buttons[12]?.pressed?2:0);l&~sf&1&&ti.add("KeyB"),l&~sf&2&&ti.add("KeyT"),sf=l}return n&&!i&&(e=1),Mn.steer=t,Mn.throttle=e,Mn.brake=i,Mn.boost=s,Mn}var yf={};$f(yf,{call:()=>nn,enable:()=>pf,expert:()=>Yh,hush:()=>$o,info:()=>wM,learn:()=>xf,prime:()=>vf,setup:()=>ff,silence:()=>$h,spoken:()=>gf});var Hh={start:["{n} gets a brilliant start!"],leader:["{n} takes the lead!","And it is {n} who leads the race!"],pass:["{n} goes through!","{n}, down the inside, and makes it stick!","Brilliant move from {n}!"],dive:["{n} dives down the inside!","Late on the brakes, {n}!"],lost:["{n} loses a place."],off:["{n} goes off the line!","{n} is off the road!"],lock:["{n} locks the front wheels!"],spin:["{n} is in trouble!"],contact:["Contact! {n} is involved!"],pit:["{n} is into the pits.","In comes {n} for new tyres."],out:["{n} is back out on fresh tyres."],worn:["The tyres are gone for {n}."],penalty:["{n} gets a five second penalty."],limits:["{n} is on a warning for track limits."],fastest:["Fastest lap of the race, {n}!"],last:["Last lap for {n}."],win:["{n} wins the race!","{n} takes the chequered flag!"],podium:["{n} is on the podium!"],practice:["{n} is out on track."]},cf={hello:["Welcome to Chalk G P. The grid is set.","Engines are running. We are nearly ready."],go:["It's lights out, and away we go!","Go, go, go! And we are racing!"],side:["Side by side into the corner!","They are wheel to wheel!","They are nose to tail!"],wow:["What a move!","Oh, that is sensational!"],final:["This is the final lap!","One lap to go!"],flag:["And there is the chequered flag!"],contact:["Contact! There is contact!"],green:["The pit lane is open. Practice is under way."]},Gh={start:["Watch the run down to turn one. Everybody wants the same piece of road.","Cold tyres here. Be careful with that first corner."],pass:["Braked later, hit the apex, job done. Textbook.","That was set up two corners ago. Lovely to watch.","You leave the door open, somebody walks through it."],dive:["That was late. Very late. But it is a move.","That came from a long way back. Brave."],off:["Too much speed on the way in. Simply ran out of road.","Once you are on the dirt, there is no grip at all."],lock:["Lock the fronts and you go straight on. You have to come off the brake."],contact:["The stewards will want to look at that.","Not enough room for two cars there."],penalty:["Five seconds. That could cost two or three places.","I think that is fair. The other car had nowhere to go."],limits:["The white line is the white line. Everyone gets the same rule."],pit:["Fresh rubber now. Watch how much quicker that car is through the corners.","You lose the time now, and you get it back later. That is the gamble."],worn:["Look at the car sliding. Those tyres are finished.","Time to stop. The grip has fallen off a cliff."],close:["The gap is under a second. That is striking distance.","In the tow now. This is the moment."],final:["Everything you have left, you use it now."],win:["Controlled from start to finish. Well driven.","That is how you win a race. No mistakes when it mattered."],quiet:["The leaders are managing their tyres. The race is won in the last few laps.","It is all about the exits here. Get on the power early.","Smooth hands, clean lines. That is where the lap time is.","Look how much downforce these cars have in the fast corners.","Save the battery for the straight. That is where you want it."],practice:["No pressure here. Find your braking points, then build up.","Try a different tyre. Learn what each one does."]};var L0=1.05;var SM=24e3,xa=new Map,Vh={},Xh=null,D0=null,hf=null,Ss=null,qo=new Set,Yo=!0,qh=()=>{},rr=()=>{},mi=null,ga=null,df=0,ar="off",ff=n=>{qh=n.caption,rr=n.status},pf=n=>{Yo=n,n||$o()},wM=()=>({state:ar,live:xa.size,stock:!!Xh,asked:qo.size});async function mf(){return hf||(hf=(async()=>{try{let[n,t]=await Promise.all([fetch("voice.json"),fetch("voice.bin")]);D0=await t.arrayBuffer(),Xh=await n.json()}catch{hf=null}})())}var N0=()=>new Promise((n,t)=>{try{let e=indexedDB.open("chalk-voice",1);e.onupgradeneeded=()=>e.result.createObjectStore("c"),e.onsuccess=()=>n(e.result),e.onerror=t}catch(e){t(e)}}),TM=async(n,t)=>{try{(await N0()).transaction("c","readwrite").objectStore("c").put(t,n)}catch{}},EM=async n=>{try{let t=(await N0()).transaction("c").objectStore("c");return Promise.all(n.map(e=>new Promise(i=>{let s=t.get(e);s.onsuccess=()=>i(s.result),s.onerror=()=>i()})))}catch{return[]}},AM=["pass","leader","win","off","start","pit","lost","penalty","last","fastest","lock","contact","podium","out","dive","limits","worn","practice","spin"],gf=n=>String(n||"").replace(/[^\p{L}\p{N} '.-]/gu," ").replace(/\s+/g," ").trim();async function xf(n){if(!Yo)return;mf();let t=[];for(let e of n.map(gf).filter(Boolean)){if(qo.has(e))continue;qo.add(e);let i=[];for(let r=0;r<3;r++)for(let a of AM)Hh[a][r]&&i.push({id:`N.${a}.${r}.${e}`,text:Hh[a][r].replaceAll("{n}",e)});let s=await EM(i.map(r=>r.id));i.forEach((r,a)=>s[a]?xa.set(r.id,s[a]):t.push(r))}if(!t.length){qo.size&&rr(ar="ready");return}if(!Ss){try{Ss=new Worker("tts.js",{type:"module"})}catch{return rr(ar="fail")}Ss.onmessage=e=>{let i=e.data;i.t==="clip"?(xa.set(i.id,i.x),TM(i.id,i.x)):i.t==="load"?i.label==="model"&&rr(ar="load",i.p):i.t==="ready"?rr(ar="ready"):(rr(ar="fail"),Ss.terminate(),Ss=null,qo.clear())},Ss.onerror=()=>{rr(ar="fail"),Ss=null}}Ss.postMessage({jobs:t})}var _f=(n,t)=>{let e=n[t]?.length;if(!e)return-1;let i=Math.random()*e|0;return e>1&&i===Vh[t]&&(i=(i+1)%e),Vh[t]=i,i};async function RM(n){if(xa.has(n))return Yd(xa.get(n),SM);await mf();let t=Xh?.[n];return t?$d(D0.slice(t[0],t[0]+t[1])):null}function CM(n,t){if(t){let i=gf(t),s=(Hh[n]||[]).map((r,a)=>[`N.${n}.${a}.${i}`,r.replaceAll("{n}",i)]).filter(([r])=>xa.has(r)||Xh?.[r]);if(s.length){let r=Math.random()*s.length|0;return s.length>1&&s[r][0]===Vh.n&&(r=(r+1)%s.length),Vh.n=s[r][0],s[r]}if(n={pass:"wow",leader:"wow",win:"flag",last:"final",contact:"contact"}[n],!n)return null}let e=_f(cf,n);return e<0?null:[`L.${n}.${e}`,cf[n][e]]}function nn(n,{name:t="",level:e=2,then:i="",chance:s=.5}={}){if(!Yo||!Lh())return;let r={what:n,name:t,level:e,then:i&&Math.random()<s?i:"",at:performance.now()};if(mi)if(e>mi.level+1)$o();else{(!ga||e>=ga.level)&&(ga=r);return}Wh(r)}async function Wh(n){mi=n;let t=n.pundit?[`P.${n.pundit}`,Gh[n.pundit.split(".")[0]][+n.pundit.split(".")[1]]]:CM(n.what,n.name),e=t&&await RM(t[0]).catch(()=>null);if(mi===n){if(!e)return uf(n);qh(t[1],!!n.pundit),n.stop=Zd(e,L0*(n.pundit?.98:1),()=>uf(n)),n.end=setTimeout(()=>uf(n),e.duration*1e3+1500)}}function uf(n){if(mi!==n)return;clearTimeout(n.end),mi=null,df=performance.now(),qh("");let t=ga;if(ga=null,t&&performance.now()-t.at<2600)return void Wh(t);if(n.then){let e=_f(Gh,n.then);e>=0&&setTimeout(()=>{mi||Wh({pundit:`${n.then}.${e}`,level:1})},220)}}function Yh(n){if(Yo&&Lh()&&!mi){let t=_f(Gh,n);t>=0&&Wh({pundit:`${n}.${t}`,level:1})}}var $h=()=>mi?0:performance.now()-df;function $o(){let n=mi;mi=ga=null,n&&(clearTimeout(n.end),n.stop?.(),qh(""))}var vf=()=>{df=performance.now(),Yo&&mf()};var IM="http://www.w3.org/2000/svg",Ke=(n,t,e,i)=>{let s=document.createElementNS(IM,n);for(let r in t)s.setAttribute(r,t[r]);return i!==void 0&&(s.textContent=i),e?.append(s),s};var Zo=(n,t)=>[130+n*Math.cos(t*Math.PI/180),130+n*Math.sin(t*Math.PI/180)],Mf=(n,t,e)=>{let[i,s]=Zo(n,t),[r,a]=Zo(n,e);return`M${i.toFixed(2)} ${s.toFixed(2)}A${n} ${n} 0 ${Math.abs(e-t)>180?1:0} ${e>t?1:0} ${r.toFixed(2)} ${a.toFixed(2)}`},Zh=class{constructor(t){let e=this.v=Ke("svg",{viewBox:"0 0 260 226","aria-hidden":"true"});t.append(e),this.m={};let i=(s,r,a,o,l)=>(Ke("path",{d:Mf(s,r,a),class:"trk","stroke-width":o},e),Ke("path",{d:Mf(s,r,a),class:l,"stroke-width":o,pathLength:100,"stroke-dasharray":"0 200"},e));Ke("circle",{cx:130,cy:130,r:126,class:"face"},e),this.speed=i(103,144,396,9,"spd");for(let s=0;s<=340;s+=20){let r=144+s/340*252,a=s%100===0,[o,l]=Zo(97,r),[c,u]=Zo(a?88:93,r);if(Ke("line",{x1:o,y1:l,x2:c,y2:u,class:a?"tk b":"tk"},e),a){let[f,h]=Zo(77,r);Ke("text",{x:f,y:h+5,class:"num"},e,s)}}this.leds=Array.from({length:15},(s,r)=>Ke("path",{d:Mf(119,198+r*9.7,198+r*9.7+7.4),class:"led "+(r<5?"g":r<10?"r":"b"),"stroke-width":8},e)),this.gas=i(64,158,262,7,"gas"),this.brk=i(64,382,278,7,"brk"),this.gear=Ke("text",{x:130,y:128,class:"gear"},e,"N"),this.kmh=Ke("text",{x:130,y:171,class:"kmh"},e,"0"),Ke("text",{x:130,y:187,class:"unit"},e,"km/h"),Ke("rect",{x:82,y:203,width:96,height:11,rx:2,class:"cell"},e),this.ers=Ke("rect",{x:84,y:205,width:92,height:7,class:"ers"},e),this.et=Ke("text",{x:130,y:224,class:"unit"},e,"")}set(t,e,i){this.m[t]!==e&&(this.m[t]=e,i(e))}draw({u:t,rpm:e,gear:i,gas:s,brk:r,ers:a,boost:o,flash:l}){let c=(f,h,d)=>this.set(h,Math.round(Math.max(0,Math.min(1,d))*250),g=>f.setAttribute("stroke-dasharray",`${g/2.5} 200`)),u=Math.abs(t)*3.6;c(this.speed,"s",u/340),c(this.gas,"g",s),c(this.brk,"b",r),this.set("n",Math.round(e*15),f=>this.leds.forEach((h,d)=>h.classList.toggle("on",d<f))),this.set("fl",l,f=>this.v.classList.toggle("shift",f)),this.set("k",Math.round(u),f=>this.kmh.textContent=f),this.set("ge",i,f=>this.gear.textContent=f),this.set("e",Math.round(a*92),f=>this.ers.setAttribute("width",f)),this.set("bo",!!o,f=>this.v.classList.toggle("boost",f))}},PM=n=>n<80?"#5aa9ff":n<112?"#3ddc84":n<124?"#ffb020":"#ff3b4e",LM=n=>n<.5?"#3ddc84":n<.78?"#ffd21f":"#ff3b4e",Jh=class{constructor(t){let e=this.v=Ke("svg",{viewBox:"0 0 96 112",role:"img","aria-label":"Tyre condition"});t.append(e),Ke("path",{d:"M48 8l6 16v24l8 10v26l-8 12H42l-8-12V58l8-10V24z",class:"chassis"},e),this.t=[[4,10],[66,10],[4,66],[66,66]].map(([i,s])=>(Ke("rect",{x:i,y:s,width:26,height:36,rx:5,class:"tb"},e),{x:i,y:s,fill:Ke("rect",{x:i+2,y:s+2,width:22,height:32,rx:3},e),rim:Ke("rect",{x:i+.5,y:s+.5,width:25,height:35,rx:5,class:"rim"},e),n:Ke("text",{x:i+13,y:s+23.5},e,"")})),this.ring=Ke("circle",{cx:48,cy:57,r:12,class:"ring"},e),this.k=Ke("text",{x:48,y:62.5,class:"kind"},e,""),this.key=""}draw(t,e,i){let s=t.map(r=>Math.round(r*100)).join()+(e/3|0)+i.k;s!==this.key&&(this.key=s,this.ring.setAttribute("stroke",i.color),this.k.textContent=i.k,t.forEach((r,a)=>{let o=this.t[a],l=Math.max(0,Math.min(1,1-r));o.fill.setAttribute("height",32*l),o.fill.setAttribute("y",o.y+2+32*(1-l)),o.fill.setAttribute("fill",LM(r)),o.rim.setAttribute("stroke",PM(e)),o.n.textContent=Math.round(l*100)}))}};var Nt=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e!==void 0&&(i.textContent=e),i},L=n=>document.getElementById(n),Xe=document.body,Ko=n=>new Promise(t=>setTimeout(t,n)),Xt={get(n,t){try{let e=localStorage.getItem("chalk."+n);return e===null?t:JSON.parse(e)}catch{return t}},set(n,t){try{localStorage.setItem("chalk."+n,JSON.stringify(t))}catch{}},del(n){try{localStorage.removeItem("chalk."+n)}catch{}}},Qh=Mn.touch;Xe.classList.toggle("touch",Qh);addEventListener("touchstart",()=>{Xe.classList.contains("touch")||(Mn.touch=!0,Xe.classList.add("touch"))},{once:!0,passive:!0});var ce={aid:Xt.get("aid",Xt.get("abs",!0)?"full":"some"),com:Xt.get("com",!0),nam:Xt.get("nam",!Qh),tyre:Xt.get("tyre",1),gas:Xt.get("gas",Qh),snd:Xt.get("snd",!0),mus:Xt.get("mus",!0),gfx:Xt.get("gfx","auto"),man:Xt.get("man",!1),line:Xt.get("line",!0),ghost:Xt.get("ghost",!0)},Qo=Xt.get("token","");Qo||(Qo=Array.from({length:4},()=>Math.random().toString(36).slice(2,10)).join(""),Xt.set("token",Qo));new URLSearchParams(location.search).has("guest")&&(Qo+=Math.random().toString(36).slice(2));var Ni=n=>{Xe.dataset.screen=n,n!=="race"&&Qi("menu")};function An(n){return n=Math.max(0,Math.round(n)),`${Math.floor(n/6e4)}:${(n%6e4/1e3).toFixed(3).padStart(6,"0")}`}var U0,dr=n=>{L("toast").textContent=n,L("toast").classList.add("on"),clearTimeout(U0),U0=setTimeout(()=>L("toast").classList.remove("on"),2600)},F0=T0(new URLSearchParams(location.search).get("c")||"");addEventListener("click",n=>{n.target.closest?.("button")&&Kd()});document.addEventListener("gesturestart",n=>n.preventDefault());document.addEventListener("contextmenu",n=>{n.target.tagName!=="INPUT"&&n.preventDefault()});document.addEventListener("dblclick",n=>n.preventDefault());location.hostname==="127.0.0.1"&&/[?&]host/.test(location.search)&&(window.__host=new Worker("host.js"+location.search));var Jo=0,Se=0,fr=!1,Yn="",DM={},qn=null,bn=null,is=new Map,yt=null,As=new Oo(n=>se===As&&Z0(n)),Rn=new Ch(n=>se===Rn&&Z0(n)),se=As,Cn="menu",Fe=()=>se===As,Df=()=>Xt.get("name","")||"You";Oh(ce.mus);Ph(!ce.snd);Xt.get("guest","")||Xt.set("guest",`Player ${10+Math.random()*89|0}`);var Y0={full:{brake:!0,steer:!0,tc:!0,abs:!0},some:{tc:!0,abs:!0},none:{tc:!1,abs:!1}},NM=()=>({name:Xt.get("name","")||Xt.get("guest","Player"),ty:ce.tyre,color:Xt.get("color",null)});function $0(n=""){Cn="friends",As.end(),Es(!0),se=Rn,Yn="",bn=null,qn=null,Ni("hall"),L("name").value=Xt.get("name","")||Xt.get("guest",""),L("people2").textContent="",L("rooms").textContent="",L("roomsbox").hidden=!0,L("alone").textContent="",L("joinmsg").textContent="Connecting\u2026",L("link").textContent="",rl(),fr=!0;let t=n;Rn.connect(()=>{let e=t;return{...NM(),token:Qo,visible:Xt.get("vis",!0),room:Yn||e,resume:Yn,race:yt?.m.id||0}}),Gf()}function sl(){Rn.stop=!0,fr=!1;let n=Rn.ws;Rn.ws=null,clearTimeout(Rn.swapT);try{n?.close()}catch{}Yn="",bn=null;for(let t of hr.values())t.remove();hr.clear()}addEventListener("pointerdown",()=>ji(),!0);addEventListener("pointerup",()=>setTimeout(Sa,1500),{once:!0});addEventListener("keydown",()=>ji(),{once:!0});function Z0(n){switch(n.t){case"hi":case"resumed":Jo=n.t==="resumed"?0:Jo;break;case"hall":qn=n,FM();break;case"hallway":if(n.miss&&Jo++<5){se.retry();break}Jo=0,Yn="",Se=0,bn=null,yt&&!yt.show&&Es(!0),Sf(),Ni("hall"),L("joinmsg").textContent=n.msg||"",Gf();break;case"challenged":OM(n);break;case"unask":hr.get(n.id)?.remove(),hr.delete(n.id);break;case"welcome":Jo=0,(Yn!==n.room.code||Fe())&&(Sf(),yt&&!yt.show&&Es(!0)),Yn=n.room.code,DM=n.room,Se=n.id,setTimeout(()=>se.send({t:"tyre",ty:ce.tyre}),0),is.clear(),Fe()||(Ni("lobby"),L("joinmsg").textContent="");break;case"down":Xe.dataset.screen==="hall"?L("joinmsg").textContent="Cannot reach the game server. Trying again. Solo modes still work.":dr("Lost the host. Reconnecting\u2026");break;case"replaced":UM("You joined from another tab, so this one stopped.");break;case"toast":dr(n.msg);break;case"track":{let t=is.get(n.id);is.set(n.id,n),t&&ss.has(n.id)&&(ss.get(n.id).remove(),ss.delete(n.id),bn&&ya());break}case"sec":yt&&YM(n);break;case"cut":yt&&(gi("Track limits, lap deleted",2400,"bad"),yt.cut=!0);break;case"pen":yt&&kM(n);break;case"warn":if(yt){let t=yt.byId.get(n.id);n.id===Se&&gi("Final warning: track limits",2600,"bad"),ns(n.id)&&nn("limits",{name:t?.name,level:2,then:"limits"})}break;case"hit":if(yt&&!yt.done){let t=ns(n.a)||ns(n.b);n.v>8&&t&&nn("contact",{name:yt.byId.get(n.a===Se||n.b!==Se&&ns(n.a)?n.a:n.b)?.name,level:3,then:"contact"})}break;case"pitin":if(yt){let t=yt.byId.get(n.id);ns(n.id)&&nn("pit",{name:t?.name,level:2,then:"pit",chance:.4}),n.id!==Se&&ig(`${t?.name} in the pits`)}break;case"pitout":if(yt){let t=yt.byId.get(n.id);t&&(t.ty=n.ty,yt.f.tyre(n.id,n.ty)),n.id===Se&&(nn("out",{name:t?.name,level:1}),n.served&&gi(`${n.served} second penalty served`,2200))}break;case"record":if(yt){if(Fe()&&yt.lastTrace?.length>60){let t=is.get(n.id);Xt.set("rec."+n.id,{name:Df(),ms:n.ms,color:7,ghost:yt.lastTrace})}yt.beat=n.ms,yt.lastTrace?.length>60&&se.send({t:"ghost",id:n.id,ms:n.ms,d:yt.lastTrace})}break;case"lobby":bn=n,ya();break;case"race":XM(n);break;case"go":yt&&(yt.goAt=n.at);break;case"snap":yt&&og(n.v);break;case"control":yt?.mine&&(Object.assign(yt.mine,{x:n.x,z:n.z,yaw:n.yaw,vx:n.vx,vz:n.vz,i:n.i,prog:n.prog,pi:n.pi,r:0,steer:0,ers:n.ers??.5,pen:n.pen||0,pit:0,box:!1}),n.ty!==yt.mine.ty&&Zi(yt.mine,n.ty),yt.mine.w=n.w||0,yt.mine.wt=yt.mine.wt.map(()=>yt.mine.w),yt.auto=!1,Li(yt.t,yt.mine));break;case"ord":yt&&(yt.ord=n.o,zM(yt));break;case"lap":yt&&qM(n);break;case"closing":yt&&(yt.closeAt=n.at);break;case"results":yt&&fg(n);break;case"tolobby":Es();break}}function UM(n){sl(),Cs(),dr(n)}function Sf(){for(let n of ss.values())n.remove();ss.clear(),Rs=""}var hr=new Map;function FM(){L("joinmsg").textContent="",L("link").textContent=`Connected${Rn.rtt?`, ${Math.round(Rn.rtt)} ms`:""}.${Rn.slow?" This network blocks live connections, so the game is using a slower route.":""}`,(!document.querySelector("#hall .colors [aria-checked=true]")||Xt.get("color",null)===null)&&rl();let n=qn.people.filter(r=>r.id!==qn.me),t=qn.people.find(r=>r.id===qn.me),e=L("people2");e.textContent="",L("near").textContent=n.filter(r=>r.room!==Yn).length||"",L("alone").textContent=qn.visible?n.length?"Tap a player to challenge them.":"Nobody else is here yet. Anyone on the same Wi-Fi who opens Play friends shows up. On different networks? Host a game and give them the code.":"You are hidden, so nobody can see or challenge you. Change it in More settings.";let i=(r,a)=>{let o=Nt("li",a?"own":r.state);if(o.style.setProperty("--c",ze[r.color??7]||ze[7]),o.append(pa(),Nt("b","",r.name),Nt("em","",a?qn.visible?"You":"You, hidden":r.state==="free"?"Free to race":r.state==="room"?"In a room":"Racing now")),!a){let l=Nt("button",r.state==="free"?"go":"","Challenge");l.disabled=r.state==="racing"||!qn.visible,l.onclick=()=>{ji(),l.disabled=!0,se.send({t:"challenge",id:r.id})},o.append(l)}e.append(o)};for(let r of n.sort((a,o)=>(a.state==="racing")-(o.state==="racing")||a.name.localeCompare(o.name)))i(r);let s=L("rooms");s.textContent="",L("roomsbox").hidden=!qn.rooms.length;for(let r of qn.rooms){let a=Nt("li"),o=Nt("button","",r.full?"Full":r.phase==="lobby"?"Join":"Watch");o.disabled=r.full,o.onclick=()=>{ji(),se.send({t:"enter",code:r.code})},a.append(Nt("span","",r.name),Nt("em","",`${r.n} of ${10}${r.phase==="lobby"?"":", racing"}${r.near?", nearby":""}`),o),s.append(a)}}function OM(n){hr.get(n.id)?.remove();let t=Nt("div","ask"),e=Nt("button","go","Race"),i=Nt("button","","Not now");t.style.setProperty("--c",ze[n.color??7]||ze[7]),t.append(Nt("b","",`${n.name} challenges you`)),n.room&&t.append(Nt("small","",n.room));let s=a=>{ji(),se.send({t:"answer",id:n.id,yes:a}),t.remove(),hr.delete(n.id)};e.onclick=()=>s(!0),i.onclick=()=>s(!1);let r=Nt("div","acts");r.append(e,i),t.append(r),L("asks").append(t),hr.set(n.id,t),Un(660,.15,.2,"triangle"),setTimeout(()=>Un(880,.2,.2,"triangle"),140),If(12)}L("openroom").onclick=()=>{ji(),se.send({t:"open"})};L("tohall").onclick=()=>se.send({t:"exit"});L("hallback").onclick=()=>{sl(),Cs()};L("name").onchange=()=>{let n=L("name").value.trim();n&&(Xt.set("name",n),L("name0").value=n,Sa(),fr&&Rn.send({t:"me",name:n}))};L("codeform").onsubmit=n=>{n.preventDefault();let t=L("code").value.trim();t.length===4&&se.send({t:"enter",code:t}),L("code").blur()};L("o-vis").checked=Xt.get("vis",!0);L("o-vis").onchange=n=>{Xt.set("vis",n.target.checked),se.send({t:"visible",on:n.target.checked})};var or=()=>bn?.leader===Se,Nf=()=>bn?.players.find(n=>n.id===Se),wf={day:"Noon",sunset:"Golden hour",overcast:"Overcast",dusk:"Dusk"},Tf={easy:"Easy",quick:"Normal",fierce:"Hard"},Ef={laps:["Laps",dh,n=>n],grid:["Cars",fh,n=>n||"No bots"],pace:["Difficulty",Object.keys(Tf),n=>Tf[n]],time:["Time of day",Object.keys(wf),n=>wf[n]],wear:["Tyre wear",["off","normal","fast"],n=>({off:"Off",normal:"Normal",fast:"Fast"})[n]],pens:["Penalties",[!0,!1],n=>n?"On":"Off"],kind:["Session",["race","practice"],n=>n==="race"?"Race":"Practice"]};for(let n in Ef){let[t,e,i]=Ef[n],s=Nt("div","seg");s.setAttribute("role","radiogroup"),s.setAttribute("aria-label",t),s.id="r-"+n;for(let r of e){let a=Nt("button","",i(r));a.dataset.v=r,a.onclick=()=>se.send({t:"set",[n]:r}),s.append(a)}{let r=Nt("p","lab",t);r.dataset.k=s.dataset.k=n,L("rules").append(r,s)}}{let n=Nt("div","seg"),t=Nt("p","lab","Your tyre");n.id="r-tyre",n.setAttribute("role","radiogroup"),n.setAttribute("aria-label","Your tyre"),tn.forEach((e,i)=>{let s=Nt("button","ty",e.name);s.style.setProperty("--t",e.color),s.onclick=()=>J0(i),n.append(s)}),L("rules").prepend(t,n),t.dataset.k=n.dataset.k="tyre"}function J0(n){ce.tyre=n,Xt.set("tyre",n),se.send({t:"tyre",ty:n}),[...L("r-tyre").children].forEach((t,e)=>t.setAttribute("aria-checked",e===n))}[...L("r-tyre").children].forEach((n,t)=>n.setAttribute("aria-checked",t===ce.tyre));var K0=()=>{L("setup").insertBefore(L("rules"),L("setup").querySelector(".acts")),L("setup").showModal()};L("setupbtn").onclick=K0;L("setupclose").onclick=()=>L("setup").close();var ss=new Map,O0="",Rs="",tu=()=>Xt.get("mine",[]),BM=()=>{let n=new Map;for(let e of bn.players)e.vote&&n.set(e.vote,(n.get(e.vote)||0)+1);let t=null;for(let[e,i]of n)(!t||i>n.get(t))&&(t=e);return t};function ya(){Fe()?(L("setup").open||L("solobox").append(L("rules")),Xe.dataset.mode=Cn,Xt.set("level",bn.set.pace)):Xe.dataset.mode="friends";let n=bn,t=L("players"),e=Math.max(0,n.set.grid-n.players.length);t.textContent="";for(let h=0;h<10;h++){let d=n.players[h],g=!d&&h<n.players.length+e,p=Nt("li",d?d.on?"":"off":g?"bot":"empty");if(p.append(Nt("i","n",h+1)),t.append(p),!d){g&&p.append(pa(),Nt("b","","Bot"));continue}if(p.style.setProperty("--c",ze[d.color]),p.append(pa(),Nt("b","",d.name),Nt("em","",d.on?[d.id===Se&&"you",d.id===n.leader&&"leader",d.wins&&`${d.wins} win${d.wins>1?"s":""}`].filter(Boolean).join(", "):"away")),or()&&d.id!==Se&&n.phase==="lobby"){let x=Nt("button","x","\xD7");x.setAttribute("aria-label",`Remove ${d.name}`),x.onclick=()=>se.send({t:"kick",id:d.id}),p.append(x)}}let i=/^(localhost|127\.|\[)/.test(location.hostname),s=i&&n.urls[0]?n.urls[0]:location.origin+(location.pathname==="/"?"":location.pathname),r=`${s}${s.endsWith("/")?"":"/"}?r=${Yn}`;if(Af=s,L("url").textContent=s.replace(/^https?:\/\//,"")+`  code ${Yn}`,O0!==r){O0=r;let h=(0,q0.default)(0,"L");h.addData(r),h.make();let d=h.getModuleCount(),g=L("qr");g.width=g.height=d+4;let p=g.getContext("2d");p.fillStyle="#fff",p.fillRect(0,0,d+4,d+4),p.fillStyle="#071a45";for(let x=0;x<d;x++)for(let m=0;m<d;m++)h.isDark(x,m)&&p.fillRect(m+2,x+2,1,1)}let a=n.urls.filter(h=>h!==s);L("others").hidden=!a.length,L("alts").textContent=a.map(h=>h.replace("http://","")).join("   ");let o=L("wall"),l=BM(),c=Nf()?.vote,u=is.get(c||l||n.wall[0]);for(let[h,d]of ss)n.wall.includes(h)||(d.remove(),ss.delete(h));if(n.wall.forEach((h,d)=>{let g=is.get(h);if(!g)return;let p=ss.get(h);if(!p){p=Nt("li");let x=Nt("button"),m=Nt("canvas"),_=Nt("div","votes");x.append(m,Nt("b","",g.name),Nt("small","",g.desc||(g.by?`Drawn by ${g.by}`:"")),_),x.onclick=()=>se.send({t:"vote",id:h}),p.append(x),p.b=x,p.v=_,ss.set(h,p);let S=zh(g);S&&ma(m,S,{size:[280,168],full:!1,color:g.by?ze[g.color]:"#ffffff"})}o.children[d]!==p&&o.insertBefore(p,o.children[d]||null),p.v.textContent="";for(let x of n.players)if(x.vote===h){let m=pa();m.style.setProperty("--c",ze[x.color]),p.v.append(m)}p.b.setAttribute("aria-pressed",c===h)}),u){let h=zh(u),d=u.id+innerWidth+innerHeight;L("fname").textContent=u.name,L("fdesc").textContent=u.desc||[u.by&&`Drawn by ${u.by}`,ph[u.env].toLowerCase()].filter(Boolean).join(", "),h&&Rs!==d&&Xe.dataset.screen==="lobby"&&(Rs=d,requestAnimationFrame(()=>ma(L("fplan"),h))),j0(L("fstats"),h,u.rec)}for(let h in Ef)for(let d of L("r-"+h).children)d.setAttribute("aria-checked",String(n.set[h])===d.dataset.v),d.disabled=!or();if(L("summary").textContent=`${n.set.kind==="practice"?"Practice":`${n.set.laps} lap${n.set.laps>1?"s":""}`}, ${n.set.grid?`${Math.max(n.set.grid,n.players.length)} cars, ${Tf[n.set.pace].toLowerCase()} bots`:"no bots"}, ${wf[n.set.time].toLowerCase()}`,Xe.classList.toggle("solo",Fe()),L("forget").hidden=!(Fe()&&u&&String(u.id).startsWith("m")),L("start").textContent=n.set.kind==="practice"?"Go out on track":Fe()?"Race":"Start race",Fe()){let h={...n.set};delete h.kind,Xt.set(Cn==="time"?"rulesT":Cn==="prac"?"rulesP":"rules",h)}let f=n.players.find(h=>h.id===n.leader);L("start").hidden=!or(),L("waiting").hidden=or(),L("waiting").textContent=n.phase==="lobby"?`Waiting for ${f?.name||"the leader"} to start`:"A race is on",L("rematch").hidden=L("tolobby").hidden=!or(),_g(),L("rwait").textContent=or()?"":`${f?.name||"The leader"} picks what happens next.`,rl()}var Af=location.origin;function j0(n,t,e){if(n.textContent="",!t)return;let i=(s,r)=>{let a=Nt("div");a.append(Nt("dt","",s),Nt("dd","",r)),n.append(a)};i("Length",`${(t.len/1e3).toFixed(3)} km`),i("Corners",t.corners),i("Longest straight",`${t.straight} m`),t.bridges&&i("Bridges",t.bridges),e!==void 0&&i("Lap record",e?`${An(e.ms)} ${e.name}`:"Not set")}addEventListener("resize",()=>{Rs="",bn&&Xe.dataset.screen==="lobby"&&ya()});L("start").onclick=()=>{ji(),se.send({t:"start"})};L("rematch").onclick=()=>se.send({t:"start",again:!0});L("tolobby").onclick=()=>{Fe()&&Cn==="draw"&&(Cn="quick"),se.send({t:"lobby"})};L("helpbtn").onclick=()=>L("help").showModal();L("helpclose").onclick=()=>L("help").close();var B0=["Mango","Monsoon","Copper","Lantern","Harbour","Quarry","Saffron","Willow","Falcon","Marble"],k0=["Ring","Mile","Park","Bend","Circuit","Heights","Loop","Cross"],Uf="country",Ff=!1;for(let n of Ao){let t=Nt("button","",ph[n]);t.type="button",t.dataset.v=n,t.onclick=()=>{Uf=n,Q0()},L("envs").append(t)}var Q0=()=>{for(let n of L("envs").children)n.setAttribute("aria-checked",n.dataset.v===Uf)};Q0();var $e=new kh(L("sheet"),n=>{Xe.classList.toggle("live",n.live);let t=n.res?.ok;if(L("tools").hidden=!t,L("close").hidden=!n.open,L("coach").hidden=n.live||!!n.raw.length||!!n.pts,L("note").textContent=n.note,L("note").classList.toggle("bad",!!n.res&&!t),L("undo").disabled=!n.past.length,L("clear").disabled=!n.raw.length&&!n.pts,t)j0(L("stats"),n.res.track),Xt.set("drawing",{pts:n.pts,flip:n.flip,start:n.start}),(!L("tname").value||!Ff&&!n.live&&!n.flip&&!n.start)&&(L("tname").value=`${B0[Math.random()*B0.length|0]} ${k0[Math.random()*k0.length|0]}`);else{L("stats").textContent="";let e=n.info;if(e&&n.raw.length>5&&!n.pts)for(let[i,s]of[["Length",`${(e.length/1e3).toFixed(2)} km`],["Corners",e.corners.length],["Longest straight",`${Math.round(e.straight/10)*10} m`]]){let r=Nt("div");r.append(Nt("dt","",i),Nt("dd","",String(s))),L("stats").append(r)}}L("tname").hidden=!t});$e.room=()=>{let n=L("sheet").getBoundingClientRect().top,t=e=>L(e).getBoundingClientRect();return[(L("note").textContent?t("note"):t("tname")).bottom-n,t("pin").top-n]};L("tname").oninput=()=>Ff=!0;var tg=()=>{Ni("draw"),L("drawgo").textContent=Fe()?"Race this circuit":"Add this circuit",L("drawset").hidden=!Fe(),$e.past=[],$e.blank(),$e.size(),Ff=!1,L("tname").value="",L("last").hidden=!Xt.get("drawing",null),$e.tell()};L("drawbtn").onclick=tg;L("drawset").onclick=()=>K0();L("drawback").onclick=()=>{if(Cn==="draw")return Cs();Ni("lobby"),Rs="",ya()};L("undo").onclick=()=>$e.undo();L("clear").onclick=()=>$e.clear();L("last").onclick=()=>{let n=Xt.get("drawing",null);n&&($e.save(),$e.load(n))};L("close").onclick=()=>{$e.save(),$e.finish(!0)};L("flip").onclick=()=>{$e.save(),$e.flip=!$e.flip,$e.start=-$e.start,$e.check()};addEventListener("keydown",n=>{Xe.dataset.screen==="draw"&&(n.ctrlKey||n.metaKey)&&n.key==="z"&&(n.preventDefault(),$e.undo())});L("pin").onsubmit=n=>{if(n.preventDefault(),!$e.res?.ok)return;L("tname").blur();let t={name:L("tname").value.trim()||"My circuit",env:Uf,pts:$e.pts,flip:$e.flip,start:$e.start};if(Fe())return gg(t);se.send({t:"draw",...t}),Ni("lobby"),Rs="",L("strip").scrollLeft=0};function rl(){let n=new Set(Fe()?[]:bn?.players.map(e=>e.color)),t=Nf()?.color??Xt.get("color",null)??qn?.people.find(e=>e.id===qn.me)?.color??0;for(let e of document.querySelectorAll(".colors"))e.textContent="",ze.forEach((i,s)=>{let r=Nt("button");r.type="button",r.style.setProperty("--c",i),r.setAttribute("role","radio"),r.setAttribute("aria-label",Qm[s]),r.setAttribute("aria-checked",s===t),r.disabled=n.has(s)&&s!==t||!!yt&&!yt.show,r.onclick=()=>{Xt.set("color",s),se.send({t:"me",color:s}),rl()},e.append(r)})}var ba=()=>{for(let n of["aid","com","nam","gas","snd","mus","gfx","man","line","ghost"])Xt.set(n,ce[n]);Xe.classList.toggle("autogas",ce.gas),Ph(!ce.snd),Oh(ce.mus),pf(ce.com);for(let n of L("aid").children)n.setAttribute("aria-checked",n.dataset.v===ce.aid);L("aidnote").textContent={full:"Brakes for corners and helps you turn in. You choose the line.",some:"You brake and steer. Anti-lock brakes and traction control stay on.",none:"No help. Brake too hard and the wheels lock, too much throttle and the car slides."}[ce.aid],yt?.w&&!yt.show&&(yt.w.aid.visible=ce.line),Hf()};L("o-com").checked=ce.com;L("o-nam").checked=ce.nam;for(let n of L("aid").children)n.onclick=()=>{ce.aid=n.dataset.v,ba()};L("o-gas").checked=ce.gas;L("o-snd").checked=ce.snd;L("o-mus").checked=ce.mus;L("o-gfx").value=ce.gfx;L("o-man").checked=ce.man;L("o-line").checked=ce.line;L("o-ghost").checked=ce.ghost;ba();for(let[n,t]of[["o-com","com"],["o-nam","nam"],["o-gas","gas"],["o-snd","snd"],["o-mus","mus"],["o-man","man"],["o-line","line"],["o-ghost","ghost"]])L(n).onchange=e=>{ce[t]=e.target.checked,ba(),(t==="com"||t==="nam")&&Sa()};L("o-gfx").onchange=n=>{ce.gfx=n.target.value,ba(),yt&&dr("Graphics change from the next race.")};var nu=()=>{rl(),L("leaveroom").hidden=Fe()||!Yn,L("perf").textContent=yt?`${Math.round(be.fps)} fps, ${Math.round(se.rtt)} ms to the host`:"",L("opts").open||L("opts").showModal()},Of=()=>{let n=yt;if(!n?.ready||n.show||!L("results").hidden)return nu();if(L("pause").open)return L("pause").close();Fe()&&(en.pause(),ua(),da(!0)),L("ptitle").textContent=Fe()?"Paused":"Menu",L("pnote").textContent=`Yellow is the line you drove.${Fe()?"":" The race keeps going while this is open."}`,L("restart").hidden=!Fe(),L("endrace").hidden=Fe()||!or(),L("leaveroom2").textContent=Fe()?"Quit":"Leave game";let t=n.ord.findIndex(i=>i[0]===n.watch),e=n.ord[t];L("pwhere").textContent=n.m.name+(e?`, lap ${Math.min(n.m.laps,e[1]+1)} of ${n.m.laps}, P${t+1} of ${n.cars.length}`:""),L("pause").showModal(),ma(L("pplan"),n.t,{trace:n.trace?.length>2?n.trace:null})};L("pause").addEventListener("close",()=>{L("opts").open||eg()});L("opts").addEventListener("close",()=>eg());function eg(){en.paused&&!document.hidden&&(en.resume(),da(!1),ur=performance.now())}L("restart").onclick=()=>{L("pause").close(),se.send({t:"restart"})};L("mine").onclick=nu;L("menu").onclick=Of;L("resume").onclick=()=>L("pause").close();L("psettings").onclick=()=>{nu(),L("pause").close()};L("leaveroom").onclick=L("leaveroom2").onclick=()=>{L("opts").close(),L("pause").close(),Fe()?Cs():se.send({t:"exit"})};L("optclose").onclick=()=>L("opts").close();L("endrace").onclick=()=>{L("pause").close(),se.send({t:"lobby"})};{let n=document.documentElement,t=n.requestFullscreen||n.webkitRequestFullscreen;L("full").hidden=!t,L("full").onclick=()=>{document.fullscreenElement?document.exitFullscreen?.():Promise.resolve(t.call(n)).then(()=>window.screen.orientation?.lock?.("landscape").catch(()=>{})).catch(()=>{}),L("opts").close()}}var z0;ff({caption:(n,t)=>{clearTimeout(z0),n?(L("cap").textContent=n,L("cap").className="on"+(t?" second":"")):z0=setTimeout(()=>L("cap").classList.remove("on"),350)},status:(n,t)=>{L("namnote").textContent={load:`Loading the voice, ${Math.round(t*100)}%`,ready:"Ready. The voice runs on this device.",fail:"The voice could not start here. You still get the other commentary."}[n]||ng}});var ng="Downloads a 38 MB voice once. It runs on this device.";L("namnote").textContent=ng;function Sa(){if(!ce.com||(vf(),!ce.nam))return;let n=Xt.get("name",""),t=Fe()?[]:(bn?.players||[]).filter(e=>e.id!==Se).map(e=>e.name).slice(0,Qh?1:5);xf([n,...t].filter(Boolean))}var ns=n=>{let t=yt;if(!t)return!1;let e=t.ord.findIndex(s=>s[0]===n),i=t.ord.findIndex(s=>s[0]===t.watch);return n===Se||n===t.watch||e<3||Math.abs(e-i)<2},ig=n=>{let t=yt;!t||t.done||(L("feed").textContent=n,L("feed").classList.add("on"),clearTimeout(t.feedT),t.feedT=setTimeout(()=>L("feed").classList.remove("on"),2600))};function kM(n){let t=yt.byId.get(n.id);t&&(t.pen=n.pen,n.id===Se?(gi(`+${n.sec} seconds: ${n.why}`,3200,"bad"),Un(196,.4,.25)):ig(`${t.name} +${n.sec}s, ${n.why}`),ns(n.id)&&nn("penalty",{name:t.name,level:3,then:"penalty",chance:.6}))}function zM(n){let t=n.ord,e=performance.now();if(!n.goAt||se.now()<n.goAt||n.m.practice||n.done)return;let i=se.now()-n.goAt,s=t.map(l=>l[0]);if(t.forEach(l=>{let c=n.byId.get(l[0]);c&&(c.pen=c===n.mine?c.pen:l[4],c!==n.mine&&l[5]!==void 0&&c.ty!==l[5]&&(c.ty=l[5],n.f?.tyre(c.id,l[5])))}),!n.said){n.said=s;return}if(i<9e3){if(i>6500&&!n.launch){n.launch=!0;let l=s.map((f,h)=>[n.byId.get(f),n.byId.get(f).slot-h]).sort((f,h)=>h[1]-f[1])[0],c=s.indexOf(Se),u=c>=0&&n.mine.slot-c>1?n.mine:l[1]>1?l[0]:null;u&&nn("start",{name:u.name,level:2,then:"start"}),n.said=s}return}if(s.join()!==n.maybe)n.maybe=s.join(),n.maybeAt=e;else if(e-n.maybeAt>700&&n.maybe!==n.said.join()){let l=n.said;n.said=s;let c=s.filter((d,g)=>{let p=n.byId.get(d);return g<l.indexOf(d)&&!(p.flags&Wn)&&!l.slice(g,l.indexOf(d)).every(x=>n.byId.get(x)?.flags&Wn)}),u=s[0]!==l[0]&&c.includes(s[0]),f=u?s[0]:c.includes(Se)?Se:c.find(ns),h=s.indexOf(Se)>l.indexOf(Se)&&Se&&s.includes(Se);if(f){let d=n.byId.get(f),g=d.flags&gs||n.t.brake[d.i];nn(u?"leader":g&&Math.random()<.5?"dive":"pass",{name:d.name,level:u?4:f===Se?3:2,then:g?"dive":"pass",chance:.4})}else h&&!(n.mine.flags&Wn)&&nn("lost",{name:n.mine.name,level:2})}let r=s.indexOf(n.watch),a=t[r-1],o=t[r];if(a&&o&&o[1]>0){let l=(a[2]-o[2])/55;n.close=l<.9&&l>.12?(n.close||0)+1:0,n.close===24&&Yh("close"),l<.1&&$h()>9e3&&nn("side",{level:1})}$h()>21e3&&!n.closeAt&&Yh("quiet")}function HM(n){let t=performance.now();for(let i of n.cars){let s=i.flags,r=i.wasF||0;i.wasF=s,!(!ns(i.id)||t-(i.told||0)<9e3)&&(s&Nn&&!(r&Nn)&&(i.offAt=t),s&Nn&&i.offAt&&t-i.offAt>450&&Math.abs(i.speed)>8?(i.offAt=0,i.told=t,nn("off",{name:i.name,level:2,then:"off",chance:.4})):s&xs&&!(r&xs)&&(i.told=t,nn("lock",{name:i.name,level:2,then:"lock",chance:.3})))}let e=n.mine;e&&e.w>.86&&!n.wornSaid&&(n.wornSaid=!0,nn("worn",{name:e.name,level:2,then:"worn"})),e&&e.w<.3&&(n.wornSaid=!1)}var je=null,ge=new wn(62,1,.3,3e3),be={tier:"mid",cap:1.5,scale:1,fps:60,n:0,t:0,last:99,stuck:0,warm:0,shadows:!0};function GM(){if(ce.gfx!=="auto")return ce.gfx;let n="";try{let t=je.getContext(),e=t.getExtension("WEBGL_debug_renderer_info");n=String(t.getParameter(e?e.UNMASKED_RENDERER_WEBGL:t.RENDERER))}catch{}return/swiftshader|llvmpipe|basic render|mali-[4t]|adreno.*[ (][2-5]\d\d|powervr/i.test(n)||(navigator.deviceMemory||8)<=3?"low":Mn.touch||/intel|uhd|iris/i.test(n)||(navigator.hardwareConcurrency||8)<=4?"mid":"high"}function sg(){je||(je=new lh({canvas:L("gl"),antialias:!0,powerPreference:"high-performance",stencil:!1}),je.shadowMap.type=$s,je.toneMapping=po,je.info.autoReset=!0,L("gl").addEventListener("webglcontextlost",t=>t.preventDefault()),L("gl").addEventListener("webglcontextrestored",()=>{yt&&location.reload()}));let n=GM();(be.tier!==n||!be.set)&&(be.scale=1,be.shadows=!0),be.set=!0,be.tier=n,be.cap=n==="low"?1:1.5,be.warm=0,be.stuck=0,be.last=99,je.shadowMap.enabled=n==="high",Bf()}function Bf(){if(!je)return;let n=innerWidth,t=innerHeight;je.setPixelRatio(Math.min(devicePixelRatio||1,be.cap)*be.scale),je.setSize(n,t,!1),ge.aspect=n/t,ge.updateProjectionMatrix()}addEventListener("resize",()=>{Bf(),yt&&dg()});function rg(n){let t=new Qr(je),e=new Vs,i=n.scene.children.find(r=>r.renderOrder===-10);e.add(i.clone());let s=t.fromScene(e,.02,1,3e3);return t.dispose(),s}function VM(n){if(be.t+=n,be.n++,be.t<1.2)return;let t=be.t/be.n*1e3;if(be.fps=1e3/t,be.t=be.n=0,!(++be.warm<3||document.hidden)&&t>18.6){if(be.stuck>=2)return;be.last-t<.8&&be.last<90&&be.stuck++,be.last=t,be.scale>.62?(be.scale=Math.max(.6,be.scale*.86),Bf()):be.shadows&&be.tier==="high"&&(be.shadows=!1,yt?.w.shadows(!1))}}var WM=new DataView(new ArrayBuffer(31)),lr=new W,bf=new W,ts=new W,cr=new W,tl=Xt.get("cam",0);async function XM(n){Es(!0),Ni("race"),Xe.classList.remove("show"),L("opts").open&&L("opts").close(),L("loading").classList.remove("off"),L("loadname").textContent=n.name,Qi("grid"),L("loadby").textContent=`${n.practice?"Free practice":`${n.laps} lap${n.laps>1?"s":""}`}, ${n.desc||(n.by?`drawn by ${n.by}`:ph[n.env])}`,L("loadgrid").textContent="";for(let o of n.cars){let l=Nt("li");l.style.setProperty("--c",ze[o.color]),l.append(Nt("i","n",o.slot+1),pa(),Nt("b","",o.name),Nt("span","",o.how||(o.id===Se?"You":""))),L("loadgrid").append(l)}L("results").hidden=!0,L("msg").classList.remove("on"),L("lights").className="",L("pause").open&&L("pause").close(),L("setup").open&&L("setup").close(),L("sharebox").open&&L("sharebox").close(),n.showLine=ce.line;let t=yt={m:n,t:null,cars:[],byId:new Map,mine:null,auto:!1,goAt:0,acc:0,sent:0,ord:[],lapT:0,best:0,last:0,stage:-1,cam:0,wrong:0,hud:0,ready:!1,watch:0,done:0,beat:n.rec?.ms||0,trace:[],lap:[],lapAt:0,secs:[],gearN:1};try{await Promise.race([Promise.all([700,800].map(o=>document.fonts.load(`${o} 40px 'Barlow Condensed'`))),Ko(1500)])}catch{}if(await Ko(40),yt!==t)return;let e=t.t=Rh(n.track);if(ma(L("loadpic"),e),await Ko(60),yt!==t)return;sg();for(let o of n.cars){let l=_s(o.id);Object.assign(l,{name:o.name,color:o.color,bot:o.bot,ty:o.ty??1,ex:0,ez:0,eyaw:0,snap:null}),Po(e,l,o.slot),Zi(l,o.ty??1,n.wm||0),l.next=l.ty,l.speed=0,t.cars.push(l),t.byId.set(o.id,l),o.id===Se&&(t.mine=l)}t.watch=t.mine?Se:n.cars[n.cars.length-1].id,t.w=nf(e,n,be.tier),je.toneMappingExposure=t.w.pal.exp,t.env=be.tier==="low"?null:rg(t.w),t.f=new Wo(t.w.scene,n.cars,be.tier,t.w.pal,t.env?.texture),t.w.shadows(be.shadows);let i=1e9,s=-1e9,r=1e9,a=-1e9;for(let o=0;o<e.n;o++)i=Math.min(i,e.x[o]),s=Math.max(s,e.x[o]),r=Math.min(r,e.z[o]),a=Math.max(a,e.z[o]);t.box={x:(i+s)/2,z:(r+a)/2,w:s-i,h:a-r},dg(),L("best").textContent=L("lastl").textContent="-:--.---",L("beatk").hidden=L("beat").hidden=!t.beat,L("beat").textContent=t.beat?`${An(t.beat)}`:"";for(let o of L("secs").children)o.className="";L("board").textContent="";for(let o in Ma)delete Ma[o];t.rows=n.cars.map(()=>{let o=Nt("li"),l=Nt("b","n"),c=Nt("i"),u=Nt("span"),f=Nt("small"),h=Nt("u");return o.append(l,c,u,h,f),L("board").append(o),{li:o,n:l,s:u,q:f,y:h,key:""}});for(let o of t.cars)t.f.pose(o.id,o,.016,ge,!0);t.f.end(.016,500),Cf(t,0),t.w.follow(t.cars[0],ge),je.compile(t.w.scene,ge),je.render(t.w.scene,ge),await Ko(30),yt===t&&(t.ready=!0,Xe.classList.toggle("practice",!!n.practice),L("tyres").hidden=!n.wm,Sa(),setTimeout(()=>yt===t&&nn(n.practice?"practice":"hello",{name:n.practice?t.mine?.name:"",level:1,then:n.practice?"practice":""}),900),se.send({t:"loaded"}),L("loading").classList.add("off"),ur=performance.now(),nl||(nl=!0,requestAnimationFrame(eu)))}function ag(n){if(n?.w){n.env?.dispose(),n.f.wheels.dispose(),n.f.blob.dispose();for(let t of n.f.items.values())t.tag.material.map.dispose();n.w.dispose(),je.renderLists.dispose()}}function Es(n){let t=yt;yt=null,en.paused&&en.resume(),$o(),ua(),t?.show&&va.end(),ag(t),Xe.classList.remove("show"),L("results").hidden=!0,Xe.classList.remove("intro-on"),L("pause").open&&L("pause").close(),!n&&Yn&&(Rs="",Ni("lobby"),bn&&ya())}function Rf(n,t,e,i){let s=Math.max(0,Math.min(.25,(e-t.stamp)/1e3)),r=t.r*s/2,a=Math.cos(r),o=Math.sin(r);return i.x=t.x+(t.vx*a+t.vz*o)*s,i.z=t.z+(t.vz*a-t.vx*o)*s,i.yaw=t.yaw+t.r*s,i}var Ts={},Kh={},kf=n=>Math.atan2(Math.sin(n),Math.cos(n));function og(n){let t=yt;if(!t.ready)return;let e=t.show?en.now():se.now(),i=6;for(let s=n.getUint8(5);s--;i+=27){let r=t.byId.get(n.getUint8(i));if(!r)continue;let a=r.spare||{};if(a.stamp=n.getUint32(i+1,!0),a.x=n.getFloat32(i+5,!0),a.z=n.getFloat32(i+9,!0),a.yaw=n.getFloat32(i+13,!0),a.vx=n.getInt16(i+17,!0)/100,a.vz=n.getInt16(i+19,!0)/100,a.r=n.getInt16(i+21,!0)/3e3,a.steer=n.getInt8(i+23)/100,a.flags=n.getUint8(i+24),a.i=n.getUint16(i+25,!0),r===t.mine){let o=t.auto;if(t.auto=!!(a.flags&gh),t.auto&&!o&&(r.ex=r.ez=r.eyaw=0,r.snap=null),!t.auto){r.spare=a;continue}}r.snap&&(Rf(r,r.snap,e,Ts),Rf(r,a,e,Kh),r.ex+=Ts.x-Kh.x,r.ez+=Ts.z-Kh.z,r.eyaw=kf(r.eyaw+Ts.yaw-Kh.yaw),Math.hypot(r.ex,r.ez)>14&&(r.ex=r.ez=r.eyaw=0)),r.spare=r.snap,r.snap=a}}function qM(n){let t=yt,e=t.byId.get(n.id)?.name;if(n.id===t.mine?.id){t.last=n.ms,t.lapT=n.total,t.cut=!1,el("lastl",An(n.ms)),L("lastl").className=n.ok?"":"bad";let i=n.ok&&(!t.best||n.ms<t.best);i&&(t.best=n.ms,el("best",An(n.ms))),L("best").className=n.fl?"purple":"",n.lap>=t.m.laps?(t.done=n.total,gi("Finished",4e3),Jd(),Qi("results")):(n.lap===t.m.laps-1&&Qi("last"),n.lap===t.m.laps-1&&!t.fin&&(t.fin=!0,nn("last",{name:e,level:4,then:"final"})),gi(n.lap===t.m.laps-1?"Last lap":n.fl&&n.lap>1?"Fastest lap":i&&n.lap>1?"Best lap":An(n.ms),2200,n.fl&&n.lap>1?"purple":""),Un(880,.12,.2,"triangle"))}else n.lap>=t.m.laps&&!t.first?gi(`${e} wins`,2600):n.fl&&n.lap>1&&gi(`Fastest lap ${e} ${An(n.ms)}`,2200,"purple");n.fl&&n.lap>1&&n.lap<t.m.laps&&ns(n.id)&&nn("fastest",{name:e,level:2}),n.lap>=t.m.laps&&!t.first?nn("win",{name:e,level:5,then:"win",chance:.7}):n.lap>=t.m.laps&&n.id===t.mine?.id&&t.ord.findIndex(i=>i[0]===Se)<3&&nn("podium",{name:e,level:4}),n.lap>=t.m.laps&&(t.first=!0)}function YM(n){let t=yt;if(n.id!==t.watch)return;if(n.k===0)for(let i of L("secs").children)i.className="";let e=L("secs").children[n.k];e.className=["yellow","green","purple"][n.c],e.textContent=(n.ms/1e3).toFixed(2),clearTimeout(t.secT),n.k===2&&(t.secT=setTimeout(()=>{[...L("secs").children].forEach((i,s)=>{i.className="",i.textContent="S"+(s+1)})},4e3))}var H0;function gi(n,t,e=""){L("msg").textContent=n,L("msg").className="on "+e,clearTimeout(H0),H0=setTimeout(()=>L("msg").classList.remove("on"),t)}function Cf(n,t){let e=n.box,i=Math.tan(ge.fov*Math.PI/360),s=Math.max(e.h/2/i,e.w/2/i/ge.aspect)*1.18+20;ts.set(e.x,s,e.z+1),cr.set(e.x,0,e.z),t||(ge.up.set(0,0,-1),ge.position.copy(ts),ge.lookAt(cr),ge.up.set(0,1,0)),n.w.scene.fog.near=260+(1-t)*4e3,n.w.scene.fog.far=1700+(1-t)*6e3}var G0=new dn,V0=new dn,jh=new W;function W0(n,t,e,i){let s=Math.sin(t.yaw),r=Math.cos(t.yaw),a=Math.max(0,t.speed),o=tl;if(o===2)ts.set(t.x-s*.35,t.y+1.12,t.z-r*.35),cr.set(t.x+s*14,t.y+.8,t.z+r*14),lr.copy(ts),bf.copy(cr);else{let c=(o?4.7:6.4)+a*.012,u=o?1.7:2.5,f=n.camYaw??t.yaw;f+=kf(t.yaw-f)*(i?1:1-Math.exp(-e*7)),n.camYaw=f;let h=Math.sin(f),d=Math.cos(f);ts.set(t.x-h*c,t.y+u,t.z-d*c),n.camY=i||n.camY==null?ts.y:n.camY+(ts.y-n.camY)*(1-Math.exp(-e*9)),ts.y=Math.max(n.camY,t.y+.9),cr.set(t.x+h*7,t.y+1,t.z+d*7),lr.copy(ts),bf.copy(cr)}let l=62+Math.min(16,a*.2);Math.abs(ge.fov-l)>.05&&(ge.fov+=(l-ge.fov)*(i?1:Math.min(1,e*4)),ge.updateProjectionMatrix()),t.flags&Nn&&a>6&&!matchMedia("(prefers-reduced-motion:reduce)").matches&&(lr.y+=(Math.random()-.5)*.07),ge.position.copy(lr),ge.lookAt(bf)}var ur=0,nl=!1;function eu(n){let t=yt;if(!t||!t.ready){t?requestAnimationFrame(eu):nl=!1;return}if(requestAnimationFrame(eu),en.paused){ur=n;return}let e=(n-ur)/1e3;if(e<=0)return;ur=n;let i=Math.min(.1,e),s=t.show?en.now():se.now(),r=t.t,a=t.mine,o=t.goAt&&s>=t.goAt;e<.3&&VM(e);let l=P0(ce.gas),c=a&&!t.auto;ti.has("KeyC")&&cg(),ti.has("KeyR")&&lg(),ti.has("KeyH")&&Xe.classList.toggle("nohud"),ti.has("KeyE")&&(t.gearN=Math.min(8,t.gearN+1)),ti.has("KeyQ")&&(t.gearN=Math.max(1,t.gearN-1)),ti.has("KeyB")&&ug(),ti.has("KeyT")&&zf(),ti.clear();for(let _ of t.cars){if(_===a&&c)continue;let S=_.snap;if(S){Rf(_,S,s,Ts);let M=Math.exp(-i*8);_.ex*=M,_.ez*=M,_.eyaw*=M,_.x=Ts.x+_.ex,_.z=Ts.z+_.ez,_.yaw=Ts.yaw+_.eyaw,_.vx=S.vx,_.vz=S.vz,_.r=S.r,_.steer=S.steer,_.flags=S.flags,_.i=S.i,_.speed=S.vx*Math.sin(_.yaw)+S.vz*Math.cos(_.yaw),Li(r,_)}}if(t.show)return ub(t,i,s,n);if(c){if(o){t.acc=Math.min(t.acc+i,.12);let _={steer:l.steer,throttle:l.throttle,brake:l.brake,boost:l.boost};if(ce.man&&!Mn.touch){let M=a.speed,w=(t.gearN-1)*11,b=t.gearN*11.6;t.gearN<8&&M>b?_.throttle=0:M<w*.8&&(_.throttle*=.4)}for(a.pit||Od(r,a,_,Y0[ce.aid]);t.acc>=Qn;){t.acc-=Qn;let M=Th(a,t.cars);t.tow=M;let w=a.pit,b=bh(r,a,Qn);a.pit===2&&w<2&&se.send({t:"pitin",ty:a.ty}),a.served&&(a.served=!1,se.send({t:"pitout",ty:a.ty}),a.pen=0,t.f.tyre(Se,a.ty),Un(660,.12,.2,"triangle")),Mh(r,a,b||_,Qn,M),b?t.pg=b:t.pg=null,a.hit>2.5&&(Fh(a.hit),If(a.hit));for(let v of t.cars)if(v!==a){let y=wh(a,v);y&&y.v>5.5&&s-(v.metAt||-9e9)>1500&&(v.metAt=s,se.send({t:"touch",id:v.id,v:y.v,f:y.f,along:y.along}));let T=Sh(a,v,.5);T>1.5&&(Fh(T),If(T))}vh(r,a)&&(t.lastTrace=t.lap,t.lap=[],t.lapAt=s,t.trace=[])}for(t.lapAt||(t.lapAt=t.goAt);t.lap.length/3*100<=s-t.lapAt&&t.lap.length<7200;)t.lap.push(Math.round(a.x*10),Math.round(a.z*10),Math.round(a.yaw*100));s-(t.trT||0)>120&&(t.trT=s,t.trace.push([a.x,a.z]),t.trace.length>1400&&t.trace.shift()),t.gas=(t.pg||_).throttle,t.brk=(t.pg||_).brake,HM(t);let S=Math.sin(a.yaw)*a.cx+Math.cos(a.yaw)*a.cz<-.2;t.wrong=S||Math.abs(a.speed)<2.5&&s-t.goAt>4e3?t.wrong+i:0,L("putback").hidden=!(t.wrong>1.4&&!t.done),a.pit&&(t.wrong=0),S&&t.wrong>.6&&s-(t.ww||0)>1500&&(t.ww=s,gi("Wrong way",1600,"bad"))}s-t.sent>1e3/uh-3&&(t.sent=s,$M(a,s-t.acc*1e3))}else t.auto&&!t.done&&o&&!document.hidden&&s-(t.askT||0)>600&&(t.askT=s,t.acc=0,se.send({t:"back"}));let u=a&&!t.done;u&&(t.watch=a.id);let f=t.byId.get(t.watch)||t.cars[0];Xe.classList.toggle("idle",!u),L("watch").hidden!==!!u&&(L("watch").hidden=!!u);let h=a?.x,d=a?.z,g=a?.yaw;c&&o&&(a.x+=a.vx*t.acc,a.z+=a.vz*t.acc,a.yaw+=a.r*t.acc);let p=t.goAt?t.goAt-s:1e9,x=1-Math.max(0,Math.min(1,(p-4300)/2900));if(Xe.classList.toggle("intro-on",x<=.35),x<=0)Cf(t,0),t.w.scene.fog.near=4e3,t.w.scene.fog.far=9e3;else if(x<1){ge.fov=62,ge.updateProjectionMatrix(),Cf(t,0),jh.copy(ge.position),G0.copy(ge.quaternion),t.camYaw=null,W0(t,f,i,!0),V0.copy(ge.quaternion),lr.copy(ge.position);let _=x*x*(3-2*x),S=_**.55;ge.position.lerpVectors(jh,lr,S),ge.position.y=jh.y+(lr.y-jh.y)*S,ge.quaternion.slerpQuaternions(G0,V0,_*_);let M=t.w.pal.fog;t.w.scene.fog.near=4e3+(M[0]-4e3)*_,t.w.scene.fog.far=9e3+(M[1]-9e3)*_}else t.w.scene.fog.near=t.w.pal.fog[0],t.w.scene.fog.far=t.w.pal.fog[1],W0(t,f,i,t.lastWatch!==t.watch),t.lastWatch=t.watch;for(let _ of t.cars)t.f.pose(_.id,_,i,ge,_===f);{let _=t.m.rec?.ghost,S=null;if(_&&ce.ghost&&o&&u&&t.lapAt){let M=(s-t.lapAt)/100,w=Math.floor(M)*3,b=M%1;if(w>=0&&w+5<_.length){let v=t.gc||(t.gc=_s(0));v.x=(_[w]+(_[w+3]-_[w])*b)/10,v.z=(_[w+1]+(_[w+4]-_[w+1])*b)/10,v.yaw=_[w+2]/100+kf((_[w+5]-_[w+2])/100)*b,Li(r,v,!t.gi),t.gi=1,S=v}}(S||t.f.gh)&&t.f.ghost(S)}t.f.hide(f.id,tl===2&&x>=1),t.f.end(i,je.domElement.height*.9),t.w.follow(f,ge),t.w.time(n/1e3);let m=!t.goAt||p>4e3?0:p>0?Math.min(5,1+Math.floor((4e3-p)/800)):p>-1300?9:10;if(m!==t.stage){t.stage=m,t.w.lights(m===10?0:m);let _=L("lights");_.className=m>0&&m<10?m===9?"on g":"on":"",[..._.children].forEach((S,M)=>S.className=m<9&&M<m?"r":""),m>0&&m<6&&Un(392,.14,.22),m===9&&(Un(784,.5,.28),Qi("race"),nn(t.m.practice?"green":"go",{level:5}))}je.render(t.w.scene,ge),c&&(a.x=h,a.z=d,a.yaw=g),jM(t,f,l,o,u),n-t.hud>90&&(t.hud=n,tb(t,f,l,s,o,u))}function $M(n,t){if(!se.open)return;let e=WM;e.setUint8(0,1),e.setUint32(1,Math.max(0,Math.round(t)),!0),[n.x,n.z,n.yaw,n.vx,n.vz,n.r].forEach((i,s)=>e.setFloat32(5+s*4,i,!0)),e.setInt8(29,Math.round(n.steer*100)),e.setUint8(30,n.flags),se.raw(e.buffer)}var If=n=>{if(Mn.touch)try{navigator.vibrate?.(Math.min(60,n*5))}catch{}};function lg(){let n=yt;!n?.mine||n.auto||!n.goAt||se.now()<n.goAt||se.now()-(n.putT||0)<2500||(n.putT=se.now(),yh(n.t,n.mine),n.wrong=0,L("putback").hidden=!0,n.camYaw=null)}L("putback").onclick=lg;var cg=()=>{tl=(tl+1)%3,Xt.set("cam",tl)};L("cam").onclick=cg;var hg=n=>{let t=yt;if(!t)return;let e=t.cars.findIndex(i=>i.id===t.watch);t.watch=t.cars[(e+n+t.cars.length)%t.cars.length].id};L("prev").onclick=()=>hg(-1);L("next").onclick=()=>hg(1);I0(L("steer"),document.querySelector("#stick b"),L("gas"),L("brake"),L("boostb"));var Ma={},el=(n,t)=>{Ma[n]!==t&&(Ma[n]=t,L(n).textContent=t)},ZM=()=>{let n=navigator.getGamepads&&[...navigator.getGamepads()].some(t=>t?.connected);return Mn.touch?[ce.gas?"Throttle is automatic. Drag on the left to steer.":"Hold Throttle when the lights go green.","Drag anywhere on the left half to steer.","Pit when the tyre blocks turn red."]:n?["Hold the right trigger when the lights go green.","Steer with the left stick.","Left trigger brakes."]:[ce.gas?"Throttle is automatic.":"Hold the up arrow when the lights go green.","Steer with the left and right arrows.","Shift is boost. B calls a pit stop."]},JM=new Zh(L("dial")),KM=new Jh(L("tyres"));function jM(n,t,e,i,s){let r=Dh(t.speed),a=ce.man&&!Mn.touch&&s,o=a?Math.max(.08,Math.min(1,(t.speed-(n.gearN-1)*9)/24)):r.rpm,l=!i&&s;JM.draw({u:t.speed,rpm:l?e.throttle*(.7+Math.random()*.08)+.1:o,gear:t.speed<-.5?"R":l||t.pit===3?"N":a?n.gearN:r.n,gas:s&&i?n.gas||0:s?e.throttle:t.flags&gs?0:1,brk:s&&i?n.brk||0:t.flags&gs?1:0,ers:s?t.ers:1,boost:t.flags&mh,flash:o>.95&&r.n<8&&!l})}function ug(){let n=yt?.mine;if(!(!n||yt.auto||!yt.goAt||yt.done)&&!(n.pit>=2)){if(se.now()<yt.goAt)return zf();n.box=!n.box,n.pit=0,gi(n.box?`Pitting this lap for ${tn[n.next].name.toLowerCase()} tyres`:"Stop cancelled",1800)}}function zf(){let n=yt?.mine;!n||yt.auto||yt.done||!yt.m.wm||(n.next=(n.next+1)%3,(!yt.goAt||se.now()<yt.goAt)&&(Zi(n,n.next),yt.f.tyre(Se,n.next),J0(n.next)),yt.pk="")}L("pitbtn").onclick=n=>{n.target.closest("i")?zf():ug()};function QM(n,t){let e=n.mine,i=L("pitbtn");if(i.hidden=!t||!n.m.wm,!t||!e)return;n.m.wm&&KM.draw(e.wt,e.temp,tn[e.ty]);let s=!n.goAt||se.now()<n.goAt,r=tn[e.next],a=s?"Start on":e.pit===3?`Stopped ${Math.max(0,e.hold).toFixed(1)}`:e.pit>=2?"Pit lane":e.box?"Pit this lap":"Pit for",o=a+e.next+(e.w>.75);if(o===n.pk)return;n.pk=o,i.textContent="",i.className=e.box||e.pit?"on":e.w>.75?"warn":"";let l=Nt("i","",r.name);l.style.setProperty("--t",r.color),i.append(Nt("span","",a),l),Mn.touch||i.append(Nt("kbd","",s?"T":"B"))}function tb(n,t,e,i,s,r){let a=n.ord.length?n.ord:n.cars.map(p=>[p.id,0,p.prog,0]),o=a.findIndex(p=>p[0]===t.id),l=a[o];QM(n,r),el("lap",n.m.practice?`Practice, lap ${(l?.[1]||0)+1}`:`Lap ${Math.min(n.m.laps,(l?.[1]||0)+1)} of ${n.m.laps}`),el("now",n.done?An(n.done):s?An(i-n.goAt-(r?n.lapT:0)):"0:00.000"),L("now").className=n.cut?"bad":"",r||el("who",`${n.done?"Watching":"Spectating"} ${t.name}`);let c=a[0],u=innerHeight<480||innerWidth<innerHeight,f=u?Math.max(0,Math.min(o-2,a.length-5)):0,h=u?f+5:99;if(a.forEach((p,x)=>{let m=n.rows[x],_=n.byId.get(p[0]);if(!m||!_)return;let S=p[4]?` +${p[4]}s`:"",M=n.m.practice?p[7]?An(p[7]):"No time":(_.flags&Wn?"Pit":p[3]?"Finished":x?"+"+(Math.max(0,c[2]-p[2])/Math.max(28,_.speed)).toFixed(1):"Leader")+S,w=x>=f&&x<h,b=tn[_===n.mine?_.ty:p[5]??1],v=p[0]+M+w+b.k;m.key!==v&&(m.key=v,m.n.textContent=x+1,m.s.textContent=_.name,m.q.textContent=M,m.q.className=S?"pen":"",m.y.textContent=n.m.wm?b.k:"",m.y.style.setProperty("--t",b.color),m.li.style.setProperty("--c",ze[_.color]),m.li.className=_.id===n.mine?.id?"me":"",m.li.hidden=!w)}),n.closeAt&&!n.done&&r){let p=Math.ceil((n.closeAt-i)/1e3);p>=0&&p!==n.cs&&(p%10===0||p<=5)&&(n.cs=p,gi(`Race closes in ${p}`,900))}let d="";if(r&&Xt.get("taught",0)<2){let p=n.hints||(n.hints=ZM()),x=i-n.goAt;d=!n.goAt||x<2500?n.goAt&&x>-5e3?p[0]:"":x<7500?p[1]:x<13e3?p[2]:"",x>13500&&!n.taught&&(n.taught=!0,Xt.set("taught",Xt.get("taught",0)+1))}Ma.hint2!==d&&(d&&(L("hint2").textContent=d),Ma.hint2=d,L("hint2").classList.toggle("on",!!d)),eb(n,t);let g=n.cars.map(p=>({u:p.speed,gas:p===t?p===n.mine&&!s?e.throttle:!(p.flags&1):!0,vol:p===t?1:Math.max(0,1-Math.hypot(p.x-t.x,p.z-t.z)/60)*.7})).filter(p=>p.vol>0).sort((p,x)=>x.vol-p.vol).slice(0,3);!s&&g[0]&&e.throttle&&(g[0].u=9+Math.random()*2),L("results").hidden&&(Nh(g),Uh(t.flags&na&&!(t.flags&Nn)?1:0,t.speed))}var jo=null,es=null;function dg(){let n=yt;if(!n?.t)return;let t=L("map"),e=Math.min(2,devicePixelRatio||1),i=t.getBoundingClientRect(),s=Math.max(80,i.width)*e;t.width=t.height=s,jo=document.createElement("canvas"),jo.width=jo.height=s;let r=jo.getContext("2d"),a=n.box,o=(s-34*e)/Math.max(a.w,a.h);es={k:o,x:s/2-a.x*o,y:s/2-a.z*o,d:e};let l=()=>{r.beginPath();for(let c=0;c<n.t.n;c+=2)r.lineTo(n.t.x[c]*o+es.x,n.t.z[c]*o+es.y);r.closePath()};r.lineJoin="round",r.strokeStyle="#ffffff",r.lineWidth=3*e,l(),r.stroke()}function eb(n,t){let e=L("map"),i=e.getContext("2d");i.clearRect(0,0,e.width,e.height),i.drawImage(jo,0,0);let s=(r,a)=>{i.beginPath(),i.arc(r.x*es.k+es.x,r.z*es.k+es.y,a*es.d,0,7),i.fillStyle=ze[r.color],i.fill(),i.lineWidth=1.5*es.d,i.strokeStyle=r===t?"#fff":"#23252c",i.stroke()};for(let r of n.cars)r!==t&&s(r,4);s(t,6.5)}var _a=null,ws="class";function fg(n){let t=yt;_a=n,ua(),Qi("results"),L("pause").open&&L("pause").close();let e=n.rows.findIndex(a=>a.id===Se),i=n.rows[0],s=n.rows[e];L("winner").textContent=e===0?"You win":e>0?`You finished P${e+1}`:`${i.name} wins`;let r=n.rows.filter(a=>a.best).sort((a,o)=>a.best-o.best)[0];L("rsub").textContent=[`${t.m.name}, ${t.m.laps} lap${t.m.laps>1?"s":""}`,r&&`Fastest lap ${An(r.best)} by ${r.id===Se?"you":r.name}`].filter(Boolean).join(". "),ws="class",Cn==="tour"&&ab(n),L("tabs").lastElementChild.hidden=Cn!=="tour",_g(),pg(),L("results").hidden=!1,L("putback").hidden=!0,t.done||(t.done=1),L("share").hidden=!is.get(t.m.wall)}for(let n of L("tabs").children)n.onclick=()=>{ws=n.dataset.t,pg()};function pg(){if(ws==="tour")return ob();let n=_a,t=L("rbody");t.textContent="";for(let u of L("tabs").children)u.setAttribute("aria-checked",u.dataset.t===ws);let e=Math.min(...n.rows.filter(u=>u.best).map(u=>u.best)),i=n.rows[0].total,s=Math.max(...n.rows.map(u=>u.top||0)),r=u=>{let f=Nt("td","who"),h=Nt("i");return h.style.setProperty("--c",ze[u.color]),f.append(h,Nt("b","",u.name)),f},a=u=>{let f=Nt("td","used");for(let h of u.used||[]){let d=Nt("u","",tn[h].k);d.style.setProperty("--t",tn[h].color),f.append(d)}return f},o=Nt("table",ws),l=Nt("tr"),c=(...u)=>u.forEach(f=>l.append(Nt("th","",f)));if(ws==="class")c("","Driver","Time","Penalty","Best lap","Tyres","Top speed","Started"),o.append(l),n.rows.forEach(u=>{let f=Nt("tr",u.id===Se?"me":""),h=u.slot-u.pos,d=Nt("td",h>0?"up":h<0?"dn":"",`P${u.slot}${h?` ${h>0?"\u25B2":"\u25BC"}${Math.abs(h)}`:""}`);f.append(Nt("td","n",u.pos),r(u),Nt("td","",u.total?u.pos===1?An(u.total):`+${((u.total-i)/1e3).toFixed(3)}`:`Lap ${u.lap+1}, not finished`),Nt("td",u.pen?"pn":"",u.pen?`+${u.pen}s`:""),Nt("td",u.best===e?"purple":"",u.best?An(u.best):""),a(u),Nt("td",u.top===s?"purple":"",u.top?`${u.top} km/h`:""),d),o.append(f)});else if(ws==="laps"){c("Driver");let u=Math.max(1,...n.rows.map(f=>f.laps?.length||0));for(let f=0;f<u;f++)c(`Lap ${f+1}`);o.append(l);for(let f of n.rows){let h=Nt("tr",f.id===Se?"me":"");h.append(r(f));for(let d=0;d<u;d++){let g=f.laps?.[d];h.append(Nt("td",g?g<0?"bad":g===e?"purple":g===f.best?"green":"":"",g?An(Math.abs(g)):""))}o.append(h)}}else{let u=n.rows.length,f=Math.max(1,...n.rows.map(S=>S.hist?.length||0)),h=900,d=46*u+30,g=S=>60+S/f*(h-240),p=S=>28+(S-1)*46,x="http://www.w3.org/2000/svg",m=(S,M,w)=>{let b=document.createElementNS(x,S);for(let v in M)b.setAttribute(v,M[v]);return w!==void 0&&(b.textContent=w),b},_=m("svg",{viewBox:`0 0 ${h} ${d}`,class:"chart"});for(let S=0;S<=f;S++)_.append(m("line",{x1:g(S),x2:g(S),y1:10,y2:d-26,class:"gl"}),m("text",{x:g(S),y:d-4,"text-anchor":"middle",class:"ax"},S?f<12||S%2===0?`Lap ${S}`:"":"Grid"));for(let S of[...n.rows].reverse()){let M=[S.slot,...S.hist||[]],w=ze[S.color];_.append(m("polyline",{points:M.map((b,v)=>`${g(v)},${p(b)}`).join(" "),stroke:w,class:S.id===Se?"mine":""})),M.forEach((b,v)=>_.append(m("circle",{cx:g(v),cy:p(b),r:S.id===Se?7:5,fill:w}))),_.append(m("text",{x:44,y:p(S.slot)+6,"text-anchor":"end"},S.slot),m("text",{x:g(M.length-1)+16,y:p(M[M.length-1])+6,class:S.id===Se?"mt":""},S.name))}t.append(_);return}t.append(o)}var Pf=0,mg=()=>{let n=is.get(yt?.m.wall),t=_a?.rows.find(e=>e.id===Se);for(let e of L("shape").children)e.setAttribute("aria-checked",+e.dataset.s===Pf);n&&E0(L("card"),zh(n),{name:n.name,head:t?`P${t.pos} of ${_a.rows.length}`:`${_a.rows[0].name} wins`,lines:[t?.best&&`Best lap ${An(t.best)}`,`${(n.len/1e3).toFixed(2)} km, ${n.corners} corners`,n.by?`Drawn by ${n.by}`:""].filter(Boolean)},!!Pf)};L("share").onclick=()=>{mg(),L("sharebox").showModal()};L("shareclose").onclick=()=>L("sharebox").close();for(let n of L("shape").children)n.onclick=()=>{Pf=+n.dataset.s,mg()};L("saveimg").onclick=()=>L("card").toBlob(n=>{let t=new File([n],"chalk-gp.png",{type:"image/png"});if(Mn.touch&&navigator.canShare?.({files:[t]}))return navigator.share({files:[t]}).catch(()=>{});let e=Nt("a");e.href=URL.createObjectURL(n),e.download="chalk-gp.png",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),4e3)},"image/png");L("copylink").onclick=async()=>{let n=is.get(yt?.m.wall),t=_a?.rows.find(i=>i.id===Se);if(!n)return;let e=w0(Af+(Af.endsWith("/")?"":"/"),n,t?.best?{name:t.name,ms:t.best}:n.rec);try{await navigator.clipboard.writeText(e)}catch{let i=Nt("textarea");i.value=e,L("sharebox").append(i),i.select();let s=document.execCommand("copy");if(i.remove(),!s)return dr("The browser blocked copying.")}dr("Link copied. Send it to anyone who can open this site.")};addEventListener("keydown",n=>{n.target.matches?.("input")||(Xe.dataset.screen==="race"&&(n.key==="Escape"||n.code==="KeyP")&&!document.querySelector("dialog[open]")&&(n.preventDefault(),Of()),n.code==="KeyM"&&fr&&(ce.snd=!ce.snd,L("o-snd").checked=ce.snd,ba(),dr(ce.snd?"Sound on":"Sound off")))});document.addEventListener("visibilitychange",()=>{document.hidden?(Fe()&&yt&&!yt.show&&yt.ready&&L("results").hidden&&!L("pause").open&&Of(),ua(),da(!0)):(ur=performance.now(),en.paused||da(!1),fr&&!Rn.open&&Rn.ws?.readyState>1&&Rn.connect(Rn.hello))});function il(){return Xt.get("level","quick")}var Lf=()=>({laps:3,grid:8,time:"day",...Xt.get("rules",{}),pace:il()}),nb=[["p1","day"],["p2","sunset"],["p4","overcast"],["p3","day"],["p6","sunset"],["p5","dusk"]],ib=["Okafor","Lindqvist","Tanaka","Haddad","Pires","Novak","Duval"],X0=[10,8,6,5,4,3,2,1],sb=n=>{let t={};for(let e of[...aa.map(i=>i.id),...n.map(i=>i.id)]){let i=Xt.get("rec."+e,null);i&&(t[e]=i)}return t};function iu(n,t={}){Cn=n,fr&&sl(),se=As,Es(!0),Sa(),Xe.classList.remove("show");let e=tu();As.begin({name:Df(),color:Xt.get("color",null)??0},{extra:e,recs:sb(e),rules:Lf(),...t})}function Cs(){Cn="menu",As.end(),Yn="",bn=null,Sf(),yt&&!yt.show&&Es(!0),fr&&sl(),se=As,L("results").hidden=!0,Ni("home"),Hf();let n=Xt.get("tour",null);L("tourline").textContent=n?.i?`Race ${n.i+1} of 6 is next`:"Six circuits, points for every finish",Gf(!0)}var su=n=>{iu(n,n==="prac"?{rules:{...Lf(),grid:0,...Xt.get("rulesP",{}),kind:"practice",pace:il()}}:n==="time"?{rules:{...Lf(),laps:5,...Xt.get("rulesT",{}),grid:0,wear:"off",pens:!1,pace:il()}}:{}),L("solobox").append(L("rules")),Rs="",Ni("lobby"),rb()},rb=()=>setTimeout(()=>bn&&ya(),0);L("m-prac").onclick=()=>su("prac");L("name0").value=Xt.get("name","");L("name0").onchange=()=>{let n=L("name0").value.trim();Xt.set("name",n),L("name").value=n,Sa()};L("name0").onkeydown=n=>{n.key==="Enter"&&L("name0").blur()};L("m-quick").onclick=()=>su("quick");L("m-time").onclick=()=>su("time");L("m-friends").onclick=()=>$0();L("m-draw").onclick=()=>{iu("draw"),setTimeout(tg,0)};L("lobbyback").onclick=()=>{Fe()?Cs():se.send({t:"exit"})};L("tomenu").onclick=()=>{Fe()||sl(),Cs()};function gg(n,t){let e=tu(),i="m"+Date.now().toString(36);for(e.unshift({id:i,desc:"Your circuit",...n});e.length>12;)Xt.del("rec."+e.pop().id);Xt.set("mine",e),t&&Xt.set("rec."+i,{...t,color:7}),iu("draw"),setTimeout(()=>{se.send({t:"vote",id:i}),se.send({t:"start"})},0)}L("forget").onclick=()=>{let n=Nf()?.vote||tu()[0]?.id;Xt.set("mine",tu().filter(t=>t.id!==n)),Xt.del("rec."+n),su(Cn)};L("m-tour").onclick=()=>{let n=Xt.get("tour",null);(!n||n.i>=6)&&Xt.set("tour",{i:0,pts:{}}),xg()};function xg(){let n=Xt.get("tour",{i:0,pts:{}}),[t,e]=nb[n.i];iu("tour",{roster:ib,rules:{laps:3,grid:8,time:e,pace:il()}}),setTimeout(()=>{se.send({t:"vote",id:t}),se.send({t:"start"})},0)}function ab(n){let t=Xt.get("tour",{i:0,pts:{}});if(!yt.scored){yt.scored=!0;for(let e of n.rows){let i=e.id===Se?"*":e.name;t.pts[i]=(t.pts[i]||0)+(X0[e.pos-1]||0)}if(t.i++,t.last=Object.fromEntries(n.rows.map(e=>[e.id===Se?"*":e.name,X0[e.pos-1]||0])),Xt.set("tour",t),yt.tour=t,t.i>=6){let e=Object.entries(t.pts).sort((i,s)=>s[1]-i[1])[0][0];L("winner").textContent=e==="*"?"You win the tour":`${e} wins the tour`,ws="tour"}}}function ob(){let n=yt.tour,t=L("rbody"),e=Nt("table","class"),i=Nt("tr");t.textContent="";for(let s of L("tabs").children)s.setAttribute("aria-checked",s.dataset.t==="tour");for(let s of["","Driver","This race","Points"])i.append(Nt("th","",s));e.append(i),Object.entries(n.pts).sort((s,r)=>r[1]-s[1]).forEach(([s,r],a)=>{let o=Nt("tr",s==="*"?"me":""),l=Nt("td","who");l.append(Nt("b","",s==="*"?Df():s)),o.append(Nt("td","n",a+1),l,Nt("td","",`+${n.last[s]||0}`),Nt("td","",r)),e.append(o)}),t.append(e)}function _g(){let n=Cn==="tour"&&yt?.tour;L("nextrace").hidden=!n,L("nextrace").textContent=n&&n.i>=6?"New tour":"Next race",L("rematch").classList.toggle("go",!n),Cn==="tour"&&(L("rematch").hidden=L("tolobby").hidden=!0),L("tomenu").textContent=Fe()?"Main menu":"Leave",L("rwait").textContent=Fe()?n&&n.i<6?`Race ${n.i} of 6 done`:"":L("rwait").textContent}L("nextrace").onclick=()=>{yt.tour.i>=6&&Xt.set("tour",{i:0,pts:{}}),xg()};function Hf(){let n=[["t-gas","gas","Auto throttle"],["t-snd","snd","Sound"],["t-mus","mus","Music"]];for(let[t,e,i]of n)L(t).textContent=`${i}: ${ce[e]?"on":"off"}`,L(t).setAttribute("aria-pressed",ce[e]),L("o-"+e).checked=ce[e];for(let t of L("level").children)t.setAttribute("aria-checked",t.dataset.v===il())}for(let n of["gas","snd","mus"])L("t-"+n).onclick=()=>{ce[n]=!ce[n],ba()};for(let n of L("level").children)n.onclick=()=>{Xt.set("level",n.dataset.v),Hf()};L("t-more").onclick=nu;if(F0){let n=F0;L("m-dare").hidden=!1,L("m-draw").classList.remove("go"),L("m-dare").children[0].textContent=`Race ${n.name}`,L("m-dare").children[1].textContent=n.rec?`${n.rec.name} set ${An(n.rec.ms)}. Your turn.`:"Someone sent you this circuit.",L("m-dare").onclick=()=>{history.replaceState(null,"",location.pathname+location.hash),L("m-dare").hidden=!0,L("m-draw").classList.add("go"),gg({name:n.name.slice(0,18),env:Ao.includes(n.env)?n.env:"country",pts:n.pts,flip:n.flip,start:n.start,desc:"From a challenge"},n.rec)}}var lb=matchMedia("(prefers-reduced-motion:reduce)").matches,va=new Oo(n=>cb(n));function Gf(){if(lb||yt?.show)return;Es(!0);let n=aa[Math.random()*aa.length|0];va.begin({name:"",color:9},{watch:!0,rules:{laps:10,grid:8,pace:"quick",time:["day","sunset","overcast"][Math.random()*3|0]}}),setTimeout(()=>{va.send({t:"vote",id:n.id}),va.send({t:"start"})},30)}function cb(n){n.t==="race"?hb(n):yt?.show&&(n.t==="go"?yt.goAt=n.at:n.t==="snap"?og(n.v):n.t==="ord"?yt.ord=n.o:n.t==="results"&&va.send({t:"restart"}))}async function hb(n){if(yt&&!yt.show)return;if(yt?.show){let s=yt;yt=null,ag(s)}let t=yt={m:n,show:!0,cars:[],byId:new Map,mine:null,goAt:0,ord:[],ready:!1};try{await document.fonts.load("700 40px 'Barlow Condensed'")}catch{}if(await Ko(60),yt!==t)return;let e=t.t=Rh(n.track);n.showLine=!1,sg();for(let s of n.cars){let r=_s(s.id);Object.assign(r,{name:s.name,color:s.color,bot:!0,ex:0,ez:0,eyaw:0,snap:null}),Po(e,r,s.slot),t.cars.push(r),t.byId.set(s.id,r)}let i=be.tier==="high"?"mid":be.tier;t.w=nf(e,n,i),je.toneMappingExposure=t.w.pal.exp,t.env=i==="low"?null:rg(t.w),t.f=new Wo(t.w.scene,n.cars,i,t.w.pal,t.env?.texture);for(let s of t.f.items.values())s.tag.material.opacity=0;t.cam=null,t.ready=!0,va.send({t:"loaded"}),Xe.classList.add("show"),ur=performance.now(),nl||(nl=!0,requestAnimationFrame(eu))}function ub(n,t,e,i){let s=Xe.dataset.screen;if(s!=="home"&&s!=="hall")return;let r=n.t,a=n.byId.get(n.ord[1]?.[0]??n.cars[0].id)||n.cars[0],o=r.n,l=n.cam,c=l?((l.i-a.i)%o+o)%o:0;if(!l||i-l.t0>9e3||c>24&&c<o-26&&i-l.t0>2500&&c>60){let d=(a.i+38)%o,g=Math.random()<.5?1:-1,p=(g>0?r.lr[d]:r.ll[d])-1.6,x=1.6+Math.random()*3.4;l=n.cam={i:d,t0:i,p:new W(r.x[d]-r.tz[d]*p*g,r.h[d]+x,r.z[d]+r.tx[d]*p*g),look:null}}let u=cr.set(a.x,a.y+.7,a.z);l.look=l.look?l.look.lerp(u,1-Math.exp(-t*7)):u.clone(),ge.position.copy(l.p),ge.up.set(0,1,0),ge.lookAt(l.look);let f=l.p.distanceTo(l.look),h=Math.max(24,Math.min(58,1500/f));ge.fov+=(h-ge.fov)*Math.min(1,t*3),ge.updateProjectionMatrix(),innerWidth>900?ge.setViewOffset(innerWidth,innerHeight,-innerWidth*.17,0,innerWidth,innerHeight):ge.clearViewOffset(),n.w.scene.fog.near=n.w.pal.fog[0],n.w.scene.fog.far=n.w.pal.fog[1];for(let d of n.cars)n.f.pose(d.id,d,t,ge,!0);n.f.end(t,je.domElement.height*.9),n.w.follow(a,ge),n.w.time(i/1e3),je.render(n.w.scene,ge),ge.clearViewOffset()}{let n=new URLSearchParams(location.search).get("r");n?(history.replaceState(null,"",location.pathname+location.hash),$0(n)):Cs()}location.hash==="#debug"&&(window.__dbg={board:$e,booth:yf,opt:ce,assist:Od,AIDS:Y0,get G(){return yt},perf:be,get R3(){return je},cam3:ge,input:Mn,snd:Bh,showResults:fg,clock:en,get mode(){return Cn},get net(){return se}});
