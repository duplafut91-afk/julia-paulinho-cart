(()=>{var If=Object.create;var ph=Object.defineProperty;var Pf=Object.getOwnPropertyDescriptor;var Lf=Object.getOwnPropertyNames;var Df=Object.getPrototypeOf,Nf=Object.prototype.hasOwnProperty;var Uf=(s,t)=>()=>{try{return t||s((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Ff=(s,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Lf(t))!Nf.call(s,i)&&i!==e&&ph(s,i,{get:()=>t[i],enumerable:!(n=Pf(t,i))||n.enumerable});return s};var Of=(s,t,e)=>(e=s!=null?If(Df(s)):{},Ff(t||!s||!s.__esModule?ph(e,"default",{value:s,enumerable:!0}):e,s));var Ad=Uf((wd,Ed)=>{var Td=(function(){var s=function(M,A){var T=236,b=17,_=M,p=e[A],g=null,y=0,w=null,E=[],I={},L=function(k,W){y=_*4+17,g=(function(G){for(var H=new Array(G),j=0;j<G;j+=1){H[j]=new Array(G);for(var ft=0;ft<G;ft+=1)H[j][ft]=null}return H})(y),P(0,0),P(y-7,0),P(0,y-7),O(),N(),q(k,W),_>=7&&tt(k),w==null&&(w=ot(_,p,E)),X(w,W)},P=function(k,W){for(var G=-1;G<=7;G+=1)if(!(k+G<=-1||y<=k+G))for(var H=-1;H<=7;H+=1)W+H<=-1||y<=W+H||(0<=G&&G<=6&&(H==0||H==6)||0<=H&&H<=6&&(G==0||G==6)||2<=G&&G<=4&&2<=H&&H<=4?g[k+G][W+H]=!0:g[k+G][W+H]=!1)},F=function(){for(var k=0,W=0,G=0;G<8;G+=1){L(!0,G);var H=i.getLostPoint(I);(G==0||k>H)&&(k=H,W=G)}return W},N=function(){for(var k=8;k<y-8;k+=1)g[k][6]==null&&(g[k][6]=k%2==0);for(var W=8;W<y-8;W+=1)g[6][W]==null&&(g[6][W]=W%2==0)},O=function(){for(var k=i.getPatternPosition(_),W=0;W<k.length;W+=1)for(var G=0;G<k.length;G+=1){var H=k[W],j=k[G];if(g[H][j]==null)for(var ft=-2;ft<=2;ft+=1)for(var lt=-2;lt<=2;lt+=1)ft==-2||ft==2||lt==-2||lt==2||ft==0&&lt==0?g[H+ft][j+lt]=!0:g[H+ft][j+lt]=!1}},tt=function(k){for(var W=i.getBCHTypeNumber(_),G=0;G<18;G+=1){var H=!k&&(W>>G&1)==1;g[Math.floor(G/3)][G%3+y-8-3]=H}for(var G=0;G<18;G+=1){var H=!k&&(W>>G&1)==1;g[G%3+y-8-3][Math.floor(G/3)]=H}},q=function(k,W){for(var G=p<<3|W,H=i.getBCHTypeInfo(G),j=0;j<15;j+=1){var ft=!k&&(H>>j&1)==1;j<6?g[j][8]=ft:j<8?g[j+1][8]=ft:g[y-15+j][8]=ft}for(var j=0;j<15;j+=1){var ft=!k&&(H>>j&1)==1;j<8?g[8][y-j-1]=ft:j<9?g[8][15-j-1+1]=ft:g[8][15-j-1]=ft}g[y-8][8]=!k},X=function(k,W){for(var G=-1,H=y-1,j=7,ft=0,lt=i.getMaskFunction(W),yt=y-1;yt>0;yt-=2)for(yt==6&&(yt-=1);;){for(var Ft=0;Ft<2;Ft+=1)if(g[H][yt-Ft]==null){var Nt=!1;ft<k.length&&(Nt=(k[ft]>>>j&1)==1);var It=lt(H,yt-Ft);It&&(Nt=!Nt),g[H][yt-Ft]=Nt,j-=1,j==-1&&(ft+=1,j=7)}if(H+=G,H<0||y<=H){H-=G,G=-G;break}}},K=function(k,W){for(var G=0,H=0,j=0,ft=new Array(W.length),lt=new Array(W.length),yt=0;yt<W.length;yt+=1){var Ft=W[yt].dataCount,Nt=W[yt].totalCount-Ft;H=Math.max(H,Ft),j=Math.max(j,Nt),ft[yt]=new Array(Ft);for(var It=0;It<ft[yt].length;It+=1)ft[yt][It]=255&k.getBuffer()[It+G];G+=Ft;var ce=i.getErrorCorrectPolynomial(Nt),me=a(ft[yt],ce.getLength()-1),_e=me.mod(ce);lt[yt]=new Array(ce.getLength()-1);for(var It=0;It<lt[yt].length;It+=1){var pn=It+_e.getLength()-lt[yt].length;lt[yt][It]=pn>=0?_e.getAt(pn):0}}for(var Ie=0,It=0;It<W.length;It+=1)Ie+=W[It].totalCount;for(var $e=new Array(Ie),Ve=0,It=0;It<H;It+=1)for(var yt=0;yt<W.length;yt+=1)It<ft[yt].length&&($e[Ve]=ft[yt][It],Ve+=1);for(var It=0;It<j;It+=1)for(var yt=0;yt<W.length;yt+=1)It<lt[yt].length&&($e[Ve]=lt[yt][It],Ve+=1);return $e},ot=function(k,W,G){for(var H=o.getRSBlocks(k,W),j=l(),ft=0;ft<G.length;ft+=1){var lt=G[ft];j.put(lt.getMode(),4),j.put(lt.getLength(),i.getLengthInBits(lt.getMode(),k)),lt.write(j)}for(var yt=0,ft=0;ft<H.length;ft+=1)yt+=H[ft].dataCount;if(j.getLengthInBits()>yt*8)throw"code length overflow. ("+j.getLengthInBits()+">"+yt*8+")";for(j.getLengthInBits()+4<=yt*8&&j.put(0,4);j.getLengthInBits()%8!=0;)j.putBit(!1);for(;!(j.getLengthInBits()>=yt*8||(j.put(T,8),j.getLengthInBits()>=yt*8));)j.put(b,8);return K(j,H)};I.addData=function(k,W){W=W||"Byte";var G=null;switch(W){case"Numeric":G=c(k);break;case"Alphanumeric":G=h(k);break;case"Byte":G=f(k);break;case"Kanji":G=d(k);break;default:throw"mode:"+W}E.push(G),w=null},I.isDark=function(k,W){if(k<0||y<=k||W<0||y<=W)throw k+","+W;return g[k][W]},I.getModuleCount=function(){return y},I.make=function(){if(_<1){for(var k=1;k<40;k++){for(var W=o.getRSBlocks(k,p),G=l(),H=0;H<E.length;H++){var j=E[H];G.put(j.getMode(),4),G.put(j.getLength(),i.getLengthInBits(j.getMode(),k)),j.write(G)}for(var ft=0,H=0;H<W.length;H++)ft+=W[H].dataCount;if(G.getLengthInBits()<=ft*8)break}_=k}L(!1,F())},I.createTableTag=function(k,W){k=k||2,W=typeof W>"u"?k*4:W;var G="";G+='<table style="',G+=" border-width: 0px; border-style: none;",G+=" border-collapse: collapse;",G+=" padding: 0px; margin: "+W+"px;",G+='">',G+="<tbody>";for(var H=0;H<I.getModuleCount();H+=1){G+="<tr>";for(var j=0;j<I.getModuleCount();j+=1)G+='<td style="',G+=" border-width: 0px; border-style: none;",G+=" border-collapse: collapse;",G+=" padding: 0px; margin: 0px;",G+=" width: "+k+"px;",G+=" height: "+k+"px;",G+=" background-color: ",G+=I.isDark(H,j)?"#000000":"#ffffff",G+=";",G+='"/>';G+="</tr>"}return G+="</tbody>",G+="</table>",G},I.createSvgTag=function(k,W,G,H){var j={};typeof arguments[0]=="object"&&(j=arguments[0],k=j.cellSize,W=j.margin,G=j.alt,H=j.title),k=k||2,W=typeof W>"u"?k*4:W,G=typeof G=="string"?{text:G}:G||{},G.text=G.text||null,G.id=G.text?G.id||"qrcode-description":null,H=typeof H=="string"?{text:H}:H||{},H.text=H.text||null,H.id=H.text?H.id||"qrcode-title":null;var ft=I.getModuleCount()*k+W*2,lt,yt,Ft,Nt,It="",ce;for(ce="l"+k+",0 0,"+k+" -"+k+",0 0,-"+k+"z ",It+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',It+=j.scalable?"":' width="'+ft+'px" height="'+ft+'px"',It+=' viewBox="0 0 '+ft+" "+ft+'" ',It+=' preserveAspectRatio="xMinYMin meet"',It+=H.text||G.text?' role="img" aria-labelledby="'+dt([H.id,G.id].join(" ").trim())+'"':"",It+=">",It+=H.text?'<title id="'+dt(H.id)+'">'+dt(H.text)+"</title>":"",It+=G.text?'<description id="'+dt(G.id)+'">'+dt(G.text)+"</description>":"",It+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',It+='<path d="',Ft=0;Ft<I.getModuleCount();Ft+=1)for(Nt=Ft*k+W,lt=0;lt<I.getModuleCount();lt+=1)I.isDark(Ft,lt)&&(yt=lt*k+W,It+="M"+yt+","+Nt+ce);return It+='" stroke="transparent" fill="black"/>',It+="</svg>",It},I.createDataURL=function(k,W){k=k||2,W=typeof W>"u"?k*4:W;var G=I.getModuleCount()*k+W*2,H=W,j=G-W;return v(G,G,function(ft,lt){if(H<=ft&&ft<j&&H<=lt&&lt<j){var yt=Math.floor((ft-H)/k),Ft=Math.floor((lt-H)/k);return I.isDark(Ft,yt)?0:1}else return 1})},I.createImgTag=function(k,W,G){k=k||2,W=typeof W>"u"?k*4:W;var H=I.getModuleCount()*k+W*2,j="";return j+="<img",j+=' src="',j+=I.createDataURL(k,W),j+='"',j+=' width="',j+=H,j+='"',j+=' height="',j+=H,j+='"',G&&(j+=' alt="',j+=dt(G),j+='"'),j+="/>",j};var dt=function(k){for(var W="",G=0;G<k.length;G+=1){var H=k.charAt(G);switch(H){case"<":W+="&lt;";break;case">":W+="&gt;";break;case"&":W+="&amp;";break;case'"':W+="&quot;";break;default:W+=H;break}}return W},J=function(k){var W=1;k=typeof k>"u"?W*2:k;var G=I.getModuleCount()*W+k*2,H=k,j=G-k,ft,lt,yt,Ft,Nt,It={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},ce={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},me="";for(ft=0;ft<G;ft+=2){for(yt=Math.floor((ft-H)/W),Ft=Math.floor((ft+1-H)/W),lt=0;lt<G;lt+=1)Nt="\u2588",H<=lt&&lt<j&&H<=ft&&ft<j&&I.isDark(yt,Math.floor((lt-H)/W))&&(Nt=" "),H<=lt&&lt<j&&H<=ft+1&&ft+1<j&&I.isDark(Ft,Math.floor((lt-H)/W))?Nt+=" ":Nt+="\u2588",me+=k<1&&ft+1>=j?ce[Nt]:It[Nt];me+=`
`}return G%2&&k>0?me.substring(0,me.length-G-1)+Array(G+1).join("\u2580"):me.substring(0,me.length-1)};return I.createASCII=function(k,W){if(k=k||1,k<2)return J(W);k-=1,W=typeof W>"u"?k*2:W;var G=I.getModuleCount()*k+W*2,H=W,j=G-W,ft,lt,yt,Ft,Nt=Array(k+1).join("\u2588\u2588"),It=Array(k+1).join("  "),ce="",me="";for(ft=0;ft<G;ft+=1){for(yt=Math.floor((ft-H)/k),me="",lt=0;lt<G;lt+=1)Ft=1,H<=lt&&lt<j&&H<=ft&&ft<j&&I.isDark(yt,Math.floor((lt-H)/k))&&(Ft=0),me+=Ft?Nt:It;for(yt=0;yt<k;yt+=1)ce+=me+`
`}return ce.substring(0,ce.length-1)},I.renderTo2dContext=function(k,W){W=W||2;for(var G=I.getModuleCount(),H=0;H<G;H++)for(var j=0;j<G;j++)k.fillStyle=I.isDark(H,j)?"black":"white",k.fillRect(H*W,j*W,W,W)},I};s.stringToBytesFuncs={default:function(M){for(var A=[],T=0;T<M.length;T+=1){var b=M.charCodeAt(T);A.push(b&255)}return A}},s.stringToBytes=s.stringToBytesFuncs.default,s.createStringToBytes=function(M,A){var T=(function(){for(var _=S(M),p=function(){var N=_.read();if(N==-1)throw"eof";return N},g=0,y={};;){var w=_.read();if(w==-1)break;var E=p(),I=p(),L=p(),P=String.fromCharCode(w<<8|E),F=I<<8|L;y[P]=F,g+=1}if(g!=A)throw g+" != "+A;return y})(),b=63;return function(_){for(var p=[],g=0;g<_.length;g+=1){var y=_.charCodeAt(g);if(y<128)p.push(y);else{var w=T[_.charAt(g)];typeof w=="number"?(w&255)==w?p.push(w):(p.push(w>>>8),p.push(w&255)):p.push(b)}}return p}};var t={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},e={L:1,M:0,Q:3,H:2},n={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},i=(function(){var M=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],A=1335,T=7973,b=21522,_={},p=function(g){for(var y=0;g!=0;)y+=1,g>>>=1;return y};return _.getBCHTypeInfo=function(g){for(var y=g<<10;p(y)-p(A)>=0;)y^=A<<p(y)-p(A);return(g<<10|y)^b},_.getBCHTypeNumber=function(g){for(var y=g<<12;p(y)-p(T)>=0;)y^=T<<p(y)-p(T);return g<<12|y},_.getPatternPosition=function(g){return M[g-1]},_.getMaskFunction=function(g){switch(g){case n.PATTERN000:return function(y,w){return(y+w)%2==0};case n.PATTERN001:return function(y,w){return y%2==0};case n.PATTERN010:return function(y,w){return w%3==0};case n.PATTERN011:return function(y,w){return(y+w)%3==0};case n.PATTERN100:return function(y,w){return(Math.floor(y/2)+Math.floor(w/3))%2==0};case n.PATTERN101:return function(y,w){return y*w%2+y*w%3==0};case n.PATTERN110:return function(y,w){return(y*w%2+y*w%3)%2==0};case n.PATTERN111:return function(y,w){return(y*w%3+(y+w)%2)%2==0};default:throw"bad maskPattern:"+g}},_.getErrorCorrectPolynomial=function(g){for(var y=a([1],0),w=0;w<g;w+=1)y=y.multiply(a([1,r.gexp(w)],0));return y},_.getLengthInBits=function(g,y){if(1<=y&&y<10)switch(g){case t.MODE_NUMBER:return 10;case t.MODE_ALPHA_NUM:return 9;case t.MODE_8BIT_BYTE:return 8;case t.MODE_KANJI:return 8;default:throw"mode:"+g}else if(y<27)switch(g){case t.MODE_NUMBER:return 12;case t.MODE_ALPHA_NUM:return 11;case t.MODE_8BIT_BYTE:return 16;case t.MODE_KANJI:return 10;default:throw"mode:"+g}else if(y<41)switch(g){case t.MODE_NUMBER:return 14;case t.MODE_ALPHA_NUM:return 13;case t.MODE_8BIT_BYTE:return 16;case t.MODE_KANJI:return 12;default:throw"mode:"+g}else throw"type:"+y},_.getLostPoint=function(g){for(var y=g.getModuleCount(),w=0,E=0;E<y;E+=1)for(var I=0;I<y;I+=1){for(var L=0,P=g.isDark(E,I),F=-1;F<=1;F+=1)if(!(E+F<0||y<=E+F))for(var N=-1;N<=1;N+=1)I+N<0||y<=I+N||F==0&&N==0||P==g.isDark(E+F,I+N)&&(L+=1);L>5&&(w+=3+L-5)}for(var E=0;E<y-1;E+=1)for(var I=0;I<y-1;I+=1){var O=0;g.isDark(E,I)&&(O+=1),g.isDark(E+1,I)&&(O+=1),g.isDark(E,I+1)&&(O+=1),g.isDark(E+1,I+1)&&(O+=1),(O==0||O==4)&&(w+=3)}for(var E=0;E<y;E+=1)for(var I=0;I<y-6;I+=1)g.isDark(E,I)&&!g.isDark(E,I+1)&&g.isDark(E,I+2)&&g.isDark(E,I+3)&&g.isDark(E,I+4)&&!g.isDark(E,I+5)&&g.isDark(E,I+6)&&(w+=40);for(var I=0;I<y;I+=1)for(var E=0;E<y-6;E+=1)g.isDark(E,I)&&!g.isDark(E+1,I)&&g.isDark(E+2,I)&&g.isDark(E+3,I)&&g.isDark(E+4,I)&&!g.isDark(E+5,I)&&g.isDark(E+6,I)&&(w+=40);for(var tt=0,I=0;I<y;I+=1)for(var E=0;E<y;E+=1)g.isDark(E,I)&&(tt+=1);var q=Math.abs(100*tt/y/y-50)/5;return w+=q*10,w},_})(),r=(function(){for(var M=new Array(256),A=new Array(256),T=0;T<8;T+=1)M[T]=1<<T;for(var T=8;T<256;T+=1)M[T]=M[T-4]^M[T-5]^M[T-6]^M[T-8];for(var T=0;T<255;T+=1)A[M[T]]=T;var b={};return b.glog=function(_){if(_<1)throw"glog("+_+")";return A[_]},b.gexp=function(_){for(;_<0;)_+=255;for(;_>=256;)_-=255;return M[_]},b})();function a(M,A){if(typeof M.length>"u")throw M.length+"/"+A;var T=(function(){for(var _=0;_<M.length&&M[_]==0;)_+=1;for(var p=new Array(M.length-_+A),g=0;g<M.length-_;g+=1)p[g]=M[g+_];return p})(),b={};return b.getAt=function(_){return T[_]},b.getLength=function(){return T.length},b.multiply=function(_){for(var p=new Array(b.getLength()+_.getLength()-1),g=0;g<b.getLength();g+=1)for(var y=0;y<_.getLength();y+=1)p[g+y]^=r.gexp(r.glog(b.getAt(g))+r.glog(_.getAt(y)));return a(p,0)},b.mod=function(_){if(b.getLength()-_.getLength()<0)return b;for(var p=r.glog(b.getAt(0))-r.glog(_.getAt(0)),g=new Array(b.getLength()),y=0;y<b.getLength();y+=1)g[y]=b.getAt(y);for(var y=0;y<_.getLength();y+=1)g[y]^=r.gexp(r.glog(_.getAt(y))+p);return a(g,0).mod(_)},b}var o=(function(){var M=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],A=function(_,p){var g={};return g.totalCount=_,g.dataCount=p,g},T={},b=function(_,p){switch(p){case e.L:return M[(_-1)*4+0];case e.M:return M[(_-1)*4+1];case e.Q:return M[(_-1)*4+2];case e.H:return M[(_-1)*4+3];default:return}};return T.getRSBlocks=function(_,p){var g=b(_,p);if(typeof g>"u")throw"bad rs block @ typeNumber:"+_+"/errorCorrectionLevel:"+p;for(var y=g.length/3,w=[],E=0;E<y;E+=1)for(var I=g[E*3+0],L=g[E*3+1],P=g[E*3+2],F=0;F<I;F+=1)w.push(A(L,P));return w},T})(),l=function(){var M=[],A=0,T={};return T.getBuffer=function(){return M},T.getAt=function(b){var _=Math.floor(b/8);return(M[_]>>>7-b%8&1)==1},T.put=function(b,_){for(var p=0;p<_;p+=1)T.putBit((b>>>_-p-1&1)==1)},T.getLengthInBits=function(){return A},T.putBit=function(b){var _=Math.floor(A/8);M.length<=_&&M.push(0),b&&(M[_]|=128>>>A%8),A+=1},T},c=function(M){var A=t.MODE_NUMBER,T=M,b={};b.getMode=function(){return A},b.getLength=function(g){return T.length},b.write=function(g){for(var y=T,w=0;w+2<y.length;)g.put(_(y.substring(w,w+3)),10),w+=3;w<y.length&&(y.length-w==1?g.put(_(y.substring(w,w+1)),4):y.length-w==2&&g.put(_(y.substring(w,w+2)),7))};var _=function(g){for(var y=0,w=0;w<g.length;w+=1)y=y*10+p(g.charAt(w));return y},p=function(g){if("0"<=g&&g<="9")return g.charCodeAt(0)-48;throw"illegal char :"+g};return b},h=function(M){var A=t.MODE_ALPHA_NUM,T=M,b={};b.getMode=function(){return A},b.getLength=function(p){return T.length},b.write=function(p){for(var g=T,y=0;y+1<g.length;)p.put(_(g.charAt(y))*45+_(g.charAt(y+1)),11),y+=2;y<g.length&&p.put(_(g.charAt(y)),6)};var _=function(p){if("0"<=p&&p<="9")return p.charCodeAt(0)-48;if("A"<=p&&p<="Z")return p.charCodeAt(0)-65+10;switch(p){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+p}};return b},f=function(M){var A=t.MODE_8BIT_BYTE,T=M,b=s.stringToBytes(M),_={};return _.getMode=function(){return A},_.getLength=function(p){return b.length},_.write=function(p){for(var g=0;g<b.length;g+=1)p.put(b[g],8)},_},d=function(M){var A=t.MODE_KANJI,T=M,b=s.stringToBytesFuncs.SJIS;if(!b)throw"sjis not supported.";(function(g,y){var w=b(g);if(w.length!=2||(w[0]<<8|w[1])!=y)throw"sjis not supported."})("\u53CB",38726);var _=b(M),p={};return p.getMode=function(){return A},p.getLength=function(g){return~~(_.length/2)},p.write=function(g){for(var y=_,w=0;w+1<y.length;){var E=(255&y[w])<<8|255&y[w+1];if(33088<=E&&E<=40956)E-=33088;else if(57408<=E&&E<=60351)E-=49472;else throw"illegal char at "+(w+1)+"/"+E;E=(E>>>8&255)*192+(E&255),g.put(E,13),w+=2}if(w<y.length)throw"illegal char at "+(w+1)},p},u=function(){var M=[],A={};return A.writeByte=function(T){M.push(T&255)},A.writeShort=function(T){A.writeByte(T),A.writeByte(T>>>8)},A.writeBytes=function(T,b,_){b=b||0,_=_||T.length;for(var p=0;p<_;p+=1)A.writeByte(T[p+b])},A.writeString=function(T){for(var b=0;b<T.length;b+=1)A.writeByte(T.charCodeAt(b))},A.toByteArray=function(){return M},A.toString=function(){var T="";T+="[";for(var b=0;b<M.length;b+=1)b>0&&(T+=","),T+=M[b];return T+="]",T},A},m=function(){var M=0,A=0,T=0,b="",_={},p=function(y){b+=String.fromCharCode(g(y&63))},g=function(y){if(!(y<0)){if(y<26)return 65+y;if(y<52)return 97+(y-26);if(y<62)return 48+(y-52);if(y==62)return 43;if(y==63)return 47}throw"n:"+y};return _.writeByte=function(y){for(M=M<<8|y&255,A+=8,T+=1;A>=6;)p(M>>>A-6),A-=6},_.flush=function(){if(A>0&&(p(M<<6-A),M=0,A=0),T%3!=0)for(var y=3-T%3,w=0;w<y;w+=1)b+="="},_.toString=function(){return b},_},S=function(M){var A=M,T=0,b=0,_=0,p={};p.read=function(){for(;_<8;){if(T>=A.length){if(_==0)return-1;throw"unexpected end of file./"+_}var y=A.charAt(T);if(T+=1,y=="=")return _=0,-1;if(y.match(/^\s$/))continue;b=b<<6|g(y.charCodeAt(0)),_+=6}var w=b>>>_-8&255;return _-=8,w};var g=function(y){if(65<=y&&y<=90)return y-65;if(97<=y&&y<=122)return y-97+26;if(48<=y&&y<=57)return y-48+52;if(y==43)return 62;if(y==47)return 63;throw"c:"+y};return p},x=function(M,A){var T=M,b=A,_=new Array(M*A),p={};p.setPixel=function(E,I,L){_[I*T+E]=L},p.write=function(E){E.writeString("GIF87a"),E.writeShort(T),E.writeShort(b),E.writeByte(128),E.writeByte(0),E.writeByte(0),E.writeByte(0),E.writeByte(0),E.writeByte(0),E.writeByte(255),E.writeByte(255),E.writeByte(255),E.writeString(","),E.writeShort(0),E.writeShort(0),E.writeShort(T),E.writeShort(b),E.writeByte(0);var I=2,L=y(I);E.writeByte(I);for(var P=0;L.length-P>255;)E.writeByte(255),E.writeBytes(L,P,255),P+=255;E.writeByte(L.length-P),E.writeBytes(L,P,L.length-P),E.writeByte(0),E.writeString(";")};var g=function(E){var I=E,L=0,P=0,F={};return F.write=function(N,O){if(N>>>O)throw"length over";for(;L+O>=8;)I.writeByte(255&(N<<L|P)),O-=8-L,N>>>=8-L,P=0,L=0;P=N<<L|P,L=L+O},F.flush=function(){L>0&&I.writeByte(P)},F},y=function(E){for(var I=1<<E,L=(1<<E)+1,P=E+1,F=w(),N=0;N<I;N+=1)F.add(String.fromCharCode(N));F.add(String.fromCharCode(I)),F.add(String.fromCharCode(L));var O=u(),tt=g(O);tt.write(I,P);var q=0,X=String.fromCharCode(_[q]);for(q+=1;q<_.length;){var K=String.fromCharCode(_[q]);q+=1,F.contains(X+K)?X=X+K:(tt.write(F.indexOf(X),P),F.size()<4095&&(F.size()==1<<P&&(P+=1),F.add(X+K)),X=K)}return tt.write(F.indexOf(X),P),tt.write(L,P),tt.flush(),O.toByteArray()},w=function(){var E={},I=0,L={};return L.add=function(P){if(L.contains(P))throw"dup key:"+P;E[P]=I,I+=1},L.size=function(){return I},L.indexOf=function(P){return E[P]},L.contains=function(P){return typeof E[P]<"u"},L};return p},v=function(M,A,T){for(var b=x(M,A),_=0;_<A;_+=1)for(var p=0;p<M;p+=1)b.setPixel(p,_,T(p,_));var g=u();b.write(g);for(var y=m(),w=g.toByteArray(),E=0;E<w.length;E+=1)y.writeByte(w[E]);return y.flush(),"data:image/gif;base64,"+y};return s})();(function(){Td.stringToBytesFuncs["UTF-8"]=function(s){function t(e){for(var n=[],i=0;i<e.length;i++){var r=e.charCodeAt(i);r<128?n.push(r):r<2048?n.push(192|r>>6,128|r&63):r<55296||r>=57344?n.push(224|r>>12,128|r>>6&63,128|r&63):(i++,r=65536+((r&1023)<<10|e.charCodeAt(i)&1023),n.push(240|r>>18,128|r>>12&63,128|r>>6&63,128|r&63))}return n}return t(s)}})();(function(s){typeof define=="function"&&define.amd?define([],s):typeof wd=="object"&&(Ed.exports=s())})(function(){return Td})});var Wh=0,zl=1,Xh=2;var $i=1,qh=2,Ls=3,Ii=0,qe=1,Re=2,Zi=0,Pi=1,mr=2,kl=3,Hl=4,Yh=5;var Ji=100,$h=101,Zh=102,Jh=103,Kh=104,jh=200,Qh=201,tu=202,eu=203,Gl=204,Vl=205,nu=206,iu=207,su=208,ru=209,au=210,ou=211,lu=212,cu=213,hu=214,ha=0,ua=1,da=2,_s=3,fa=4,pa=5,ma=6,ga=7,Ha=0,uu=1,du=2,qn=0,Wl=1,Xl=2,ql=3,gr=4,Yl=5,$l=6,Zl=7;var Jl=300,Ki=301,Ds=302,Ga=303,Va=304,xn=1e3,Gn=1001,xa=1002,He=1003,fu=1004;var xr=1005;var rn=1006,Wa=1007;var ui=1008;var cn=1009,Kl=1010,jl=1011,Ns=1012,Xa=1013,Bn=1014,Cn=1015,zn=1016,qa=1017,Ya=1018,ji=1020,Ql=35902,tc=35899,ec=1021,nc=1022,kn=1023,li=1026,di=1027,$a=1028,Za=1029,Li=1030,Ja=1031;var Ka=1033,vr=33776,_r=33777,yr=33778,Mr=33779,ja=35840,Qa=35841,to=35842,eo=35843,no=36196,io=37492,so=37496,ro=37488,ao=37489,br=37490,oo=37491,lo=37808,co=37809,ho=37810,uo=37811,fo=37812,po=37813,mo=37814,go=37815,xo=37816,vo=37817,_o=37818,yo=37819,Mo=37820,bo=37821,So=36492,To=36494,wo=36495,Eo=36283,Ao=36284,Sr=36285,Ro=36286;var $s=2300,va=2301,la=2302,Pl=2303,Ll=2400,Dl=2401,Nl=2402;var pu=3200;var Tr=0,mu=1,fi="",sn="srgb",Zs="srgb-linear",Js="linear",de="srgb";var ca=7680;var gu=519,xu=512,vu=513,_u=514,ic=515,yu=516,Mu=517,sc=518,rc=519,bu=35044,wr=35048;var ac="300 es",En=2e3,ys=2001;function Bf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function zf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ks(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Su(){let s=Ks("canvas");return s.style.display="block",s}var mh={},Ms=null;function oc(...s){let t="THREE."+s.shift();Ms?Ms("log",t,...s):console.log(t,...s)}function Tu(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function kt(...s){s=Tu(s);let t="THREE."+s.shift();if(Ms)Ms("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Ht(...s){s=Tu(s);let t="THREE."+s.shift();if(Ms)Ms("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Ys(...s){let t=s.join(" ");t in mh||(mh[t]=!0,kt(...s))}function wu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Eu={[ha]:ha,[da]:ma,[fa]:fa,[_s]:pa,[ua]:ua,[ma]:da,[ga]:ga,[pa]:_s},Vn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var al=Math.PI/180,_a=180/Math.PI;function Er(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[s&255]+Ke[s>>8&255]+Ke[s>>16&255]+Ke[s>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function ee(s,t,e){return Math.max(t,Math.min(e,s))}function kf(s,t){return(s%t+t)%t}function ol(s,t,e){return(1-e)*s+e*t}function Au(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function lc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hf(s,t){if(t.constructor===Float32Array)return s;let e=lc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Gf(s,t){if(t.constructor===Float32Array)return s;let e=lc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var pc=class pc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};pc.prototype.isVector2=!0;var Wt=pc,An=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],d=r[a+0],u=r[a+1],m=r[a+2],S=r[a+3];if(f!==S||l!==d||c!==u||h!==m){let x=l*d+c*u+h*m+f*S;x<0&&(d=-d,u=-u,m=-m,S=-S,x=-x);let v=1-o;if(x<.9995){let M=Math.acos(x),A=Math.sin(M);v=Math.sin(v*M)/A,o=Math.sin(o*M)/A,l=l*v+d*o,c=c*v+u*o,h=h*v+m*o,f=f*v+S*o}else{l=l*v+d*o,c=c*v+u*o,h=h*v+m*o,f=f*v+S*o;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=r[a],d=r[a+1],u=r[a+2],m=r[a+3];return t[e]=o*m+h*f+l*u-c*d,t[e+1]=l*m+h*d+c*f-o*u,t[e+2]=c*m+h*u+o*d-l*f,t[e+3]=h*m-o*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),f=o(r/2),d=l(n/2),u=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"YZX":this._x=d*h*f+c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f-d*u*m;break;case"XZY":this._x=d*h*f-c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f+d*u*m;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-i)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-i)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},mc=class mc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=i+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ll.copy(this).projectOnVector(t),this.sub(ll)}reflect(t){return this.sub(ll.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};mc.prototype.isVector3=!0;var z=mc,ll=new z,gh=new An,gc=class gc{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],m=n[8],S=i[0],x=i[3],v=i[6],M=i[1],A=i[4],T=i[7],b=i[2],_=i[5],p=i[8];return r[0]=a*S+o*M+l*b,r[3]=a*x+o*A+l*_,r[6]=a*v+o*T+l*p,r[1]=c*S+h*M+f*b,r[4]=c*x+h*A+f*_,r[7]=c*v+h*T+f*p,r[2]=d*S+u*M+m*b,r[5]=d*x+u*A+m*_,r[8]=d*v+u*T+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,m=e*f+n*d+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/m;return t[0]=f*S,t[1]=(i*c-h*n)*S,t[2]=(o*n-i*a)*S,t[3]=d*S,t[4]=(h*e-i*l)*S,t[5]=(i*r-o*e)*S,t[6]=u*S,t[7]=(n*l-c*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ys("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cl.makeScale(t,e)),this}rotate(t){return Ys("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cl.makeRotation(-t)),this}translate(t,e){return Ys("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};gc.prototype.isMatrix3=!0;var Gt=gc,cl=new Gt,xh=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vh=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vf(){let s={enabled:!0,workingColorSpace:Zs,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===de&&(i.r=oi(i.r),i.g=oi(i.g),i.b=oi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===de&&(i.r=vs(i.r),i.g=vs(i.g),i.b=vs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===fi?Js:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Zs]:{primaries:t,whitePoint:n,transfer:Js,toXYZ:xh,fromXYZ:vh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:n,transfer:de,toXYZ:xh,fromXYZ:vh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),s}var se=Vf();function oi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function vs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ss,ya=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ss===void 0&&(ss=Ks("canvas")),ss.width=t.width,ss.height=t.height;let i=ss.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ss}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ks("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=oi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(oi(e[n]/255)*255):e[n]=oi(e[n]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wf=0,bs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=Er(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(hl(i[a].image)):r.push(hl(i[a]))}else r=hl(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function hl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ya.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}var Xf=0,ul=new z,an=class s extends Vn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Gn,i=Gn,r=rn,a=ui,o=kn,l=cn,c=s.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Er(),this.name="",this.source=new bs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ul).x}get height(){return this.source.getSize(ul).y}get depth(){return this.source.getSize(ul).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xn:t.x=t.x-Math.floor(t.x);break;case Gn:t.x=t.x<0?0:1;break;case xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xn:t.y=t.y-Math.floor(t.y);break;case Gn:t.y=t.y<0?0:1;break;case xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Jl;an.DEFAULT_ANISOTROPY=1;var xc=class xc{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],m=l[9],S=l[2],x=l[6],v=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-S)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+S)<.1&&Math.abs(m+x)<.1&&Math.abs(c+u+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,T=(u+1)/2,b=(v+1)/2,_=(h+d)/4,p=(f+S)/4,g=(m+x)/4;return A>T&&A>b?A<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(A),i=_/n,r=p/n):T>b?T<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(T),n=_/i,r=g/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=p/r,i=g/r),this.set(n,i,r,e),this}let M=Math.sqrt((x-m)*(x-m)+(f-S)*(f-S)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(x-m)/M,this.y=(f-S)/M,this.z=(d-h)/M,this.w=Math.acos((c+u+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xc.prototype.isVector4=!0;var we=xc,Ma=class extends Vn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new an({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new bs(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends Ma{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},js=class extends an{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ba=class extends an{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ka=class ka{constructor(t,e,n,i,r,a,o,l,c,h,f,d,u,m,S,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,f,d,u,m,S,x)}set(t,e,n,i,r,a,o,l,c,h,f,d,u,m,S,x){let v=this.elements;return v[0]=t,v[4]=e,v[8]=n,v[12]=i,v[1]=r,v[5]=a,v[9]=o,v[13]=l,v[2]=c,v[6]=h,v[10]=f,v[14]=d,v[3]=u,v[7]=m,v[11]=S,v[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ka().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/rs.setFromMatrixColumn(t,0).length(),r=1/rs.setFromMatrixColumn(t,1).length(),a=1/rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,u=a*f,m=o*h,S=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+m*c,e[5]=d-S*c,e[9]=-o*l,e[2]=S-d*c,e[6]=m+u*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,m=c*h,S=c*f;e[0]=d+S*o,e[4]=m*o-u,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-m,e[6]=S+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,m=c*h,S=c*f;e[0]=d-S*o,e[4]=-a*f,e[8]=m+u*o,e[1]=u+m*o,e[5]=a*h,e[9]=S-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,u=a*f,m=o*h,S=o*f;e[0]=l*h,e[4]=m*c-u,e[8]=d*c+S,e[1]=l*f,e[5]=S*c+d,e[9]=u*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,u=a*c,m=o*l,S=o*c;e[0]=l*h,e[4]=S-d*f,e[8]=m*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+m,e[10]=d-S*f}else if(t.order==="XZY"){let d=a*l,u=a*c,m=o*l,S=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+S,e[5]=a*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=o*h,e[10]=S*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qf,t,Yf)}lookAt(t,e,n){let i=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),_i.crossVectors(n,mn),_i.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),_i.crossVectors(n,mn)),_i.normalize(),zr.crossVectors(mn,_i),i[0]=_i.x,i[4]=zr.x,i[8]=mn.x,i[1]=_i.y,i[5]=zr.y,i[9]=mn.y,i[2]=_i.z,i[6]=zr.z,i[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],m=n[2],S=n[6],x=n[10],v=n[14],M=n[3],A=n[7],T=n[11],b=n[15],_=i[0],p=i[4],g=i[8],y=i[12],w=i[1],E=i[5],I=i[9],L=i[13],P=i[2],F=i[6],N=i[10],O=i[14],tt=i[3],q=i[7],X=i[11],K=i[15];return r[0]=a*_+o*w+l*P+c*tt,r[4]=a*p+o*E+l*F+c*q,r[8]=a*g+o*I+l*N+c*X,r[12]=a*y+o*L+l*O+c*K,r[1]=h*_+f*w+d*P+u*tt,r[5]=h*p+f*E+d*F+u*q,r[9]=h*g+f*I+d*N+u*X,r[13]=h*y+f*L+d*O+u*K,r[2]=m*_+S*w+x*P+v*tt,r[6]=m*p+S*E+x*F+v*q,r[10]=m*g+S*I+x*N+v*X,r[14]=m*y+S*L+x*O+v*K,r[3]=M*_+A*w+T*P+b*tt,r[7]=M*p+A*E+T*F+b*q,r[11]=M*g+A*I+T*N+b*X,r[15]=M*y+A*L+T*O+b*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],m=t[3],S=t[7],x=t[11],v=t[15],M=l*u-c*d,A=o*u-c*f,T=o*d-l*f,b=a*u-c*h,_=a*d-l*h,p=a*f-o*h;return e*(S*M-x*A+v*T)-n*(m*M-x*b+v*_)+i*(m*A-S*b+v*p)-r*(m*T-S*_+x*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],m=t[12],S=t[13],x=t[14],v=t[15],M=e*o-n*a,A=e*l-i*a,T=e*c-r*a,b=n*l-i*o,_=n*c-r*o,p=i*c-r*l,g=h*S-f*m,y=h*x-d*m,w=h*v-u*m,E=f*x-d*S,I=f*v-u*S,L=d*v-u*x,P=M*L-A*I+T*E+b*w-_*y+p*g;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/P;return t[0]=(o*L-l*I+c*E)*F,t[1]=(i*I-n*L-r*E)*F,t[2]=(S*p-x*_+v*b)*F,t[3]=(d*_-f*p-u*b)*F,t[4]=(l*w-a*L-c*y)*F,t[5]=(e*L-i*w+r*y)*F,t[6]=(x*T-m*p-v*A)*F,t[7]=(h*p-d*T+u*A)*F,t[8]=(a*I-o*w+c*g)*F,t[9]=(n*w-e*I-r*g)*F,t[10]=(m*_-S*T+v*M)*F,t[11]=(f*T-h*_-u*M)*F,t[12]=(o*y-a*E-l*g)*F,t[13]=(e*E-n*y+i*g)*F,t[14]=(S*A-m*b-x*M)*F,t[15]=(h*b-f*A+d*M)*F,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,m=r*f,S=a*h,x=a*f,v=o*f,M=l*c,A=l*h,T=l*f,b=n.x,_=n.y,p=n.z;return i[0]=(1-(S+v))*b,i[1]=(u+T)*b,i[2]=(m-A)*b,i[3]=0,i[4]=(u-T)*_,i[5]=(1-(d+v))*_,i[6]=(x+M)*_,i[7]=0,i[8]=(m+A)*p,i[9]=(x-M)*p,i[10]=(1-(d+S))*p,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=rs.set(i[0],i[1],i[2]).length(),o=rs.set(i[4],i[5],i[6]).length(),l=rs.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Ln.copy(this);let c=1/a,h=1/o,f=1/l;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=f,Ln.elements[9]*=f,Ln.elements[10]*=f,e.setFromRotationMatrix(Ln),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=En,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),m,S;if(l)m=r/(a-r),S=a*r/(a-r);else if(o===En)m=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===ys)m=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=En,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-i),d=-(e+t)/(e-t),u=-(n+i)/(n-i),m,S;if(l)m=1/(a-r),S=a/(a-r);else if(o===En)m=-2/(a-r),S=-(a+r)/(a-r);else if(o===ys)m=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ka.prototype.isMatrix4=!0;var Jt=ka,rs=new z,Ln=new Jt,qf=new z(0,0,0),Yf=new z(1,1,1),_i=new z,zr=new z,mn=new z,_h=new Jt,yh=new An,Rn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],f=i[2],d=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _h.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_h,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yh.setFromEuler(this),this.setFromQuaternion(yh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var Qs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$f=0,Mh=new z,as=new An,ni=new Jt,kr=new z,Hs=new z,Zf=new z,Jf=new An,bh=new z(1,0,0),Sh=new z(0,1,0),Th=new z(0,0,1),wh={type:"added"},Kf={type:"removed"},os={type:"childadded",child:null},dl={type:"childremoved",child:null},Me=class s extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new z,e=new Rn,n=new An,i=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Gt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.multiply(as),this}rotateOnWorldAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.premultiply(as),this}rotateX(t){return this.rotateOnAxis(bh,t)}rotateY(t){return this.rotateOnAxis(Sh,t)}rotateZ(t){return this.rotateOnAxis(Th,t)}translateOnAxis(t,e){return Mh.copy(t).applyQuaternion(this.quaternion),this.position.add(Mh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bh,t)}translateY(t){return this.translateOnAxis(Sh,t)}translateZ(t){return this.translateOnAxis(Th,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?kr.copy(t):kr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Hs,kr,this.up):ni.lookAt(kr,Hs,this.up),this.quaternion.setFromRotationMatrix(ni),i&&(ni.extractRotation(i.matrixWorld),as.setFromRotationMatrix(ni),this.quaternion.premultiply(as.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wh),os.child=t,this.dispatchEvent(os),os.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kf),dl.child=t,this.dispatchEvent(dl),dl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wh),os.child=t,this.dispatchEvent(os),os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,t,Zf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,Jf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),u=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Me.DEFAULT_UP=new z(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ae=class extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}},jf={type:"move"},Ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let S of t.hand.values()){let x=e.getJointPose(S,n),v=this._getHandJoint(c,S);x!==null&&(v.matrix.fromArray(x.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=x.radius),v.visible=x!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;c.inputState.pinching&&d>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jf)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},Hr={h:0,s:0,l:0};function fl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=se.workingColorSpace){if(t=kf(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=fl(a,r,t+1/3),this.g=fl(a,r,t),this.b=fl(a,r,t-1/3)}return se.colorSpaceToWorking(this,i),this}setStyle(t,e=sn){function n(r){r!==void 0&&parseFloat(r)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let n=Ru[t.toLowerCase()];return n!==void 0?this.setHex(n,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return se.workingToColorSpace(je.copy(this),t),Math.round(ee(je.r*255,0,255))*65536+Math.round(ee(je.g*255,0,255))*256+Math.round(ee(je.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(je.copy(this),e);let n=je.r,i=je.g,r=je.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=sn){se.workingToColorSpace(je.copy(this),t);let e=je.r,n=je.g,i=je.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(yi),this.setHSL(yi.h+t,yi.s+e,yi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(yi),t.getHSL(Hr);let n=ol(yi.h,Hr.h,e),i=ol(yi.s,Hr.s,e),r=ol(yi.l,Hr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new Ot;Ot.NAMES=Ru;var Vi=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ot(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Wi=class extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Dn=new z,ii=new z,pl=new z,si=new z,ls=new z,cs=new z,Eh=new z,ml=new z,gl=new z,xl=new z,vl=new we,_l=new we,yl=new we,Ti=class s{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Dn.subVectors(t,e),i.cross(Dn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Dn.subVectors(i,e),ii.subVectors(n,e),pl.subVectors(t,e);let a=Dn.dot(Dn),o=Dn.dot(ii),l=Dn.dot(pl),c=ii.dot(ii),h=ii.dot(pl),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,si.x),l.addScaledVector(a,si.y),l.addScaledVector(o,si.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return vl.setScalar(0),_l.setScalar(0),yl.setScalar(0),vl.fromBufferAttribute(t,e),_l.fromBufferAttribute(t,n),yl.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(vl,r.x),a.addScaledVector(_l,r.y),a.addScaledVector(yl,r.z),a}static isFrontFacing(t,e,n,i){return Dn.subVectors(n,e),ii.subVectors(t,e),Dn.cross(ii).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Dn.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;ls.subVectors(i,n),cs.subVectors(r,n),ml.subVectors(t,n);let l=ls.dot(ml),c=cs.dot(ml);if(l<=0&&c<=0)return e.copy(n);gl.subVectors(t,i);let h=ls.dot(gl),f=cs.dot(gl);if(h>=0&&f<=h)return e.copy(i);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ls,a);xl.subVectors(t,r);let u=ls.dot(xl),m=cs.dot(xl);if(m>=0&&u<=m)return e.copy(r);let S=u*c-l*m;if(S<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(cs,o);let x=h*m-u*f;if(x<=0&&f-h>=0&&u-m>=0)return Eh.subVectors(r,i),o=(f-h)/(f-h+(u-m)),e.copy(i).addScaledVector(Eh,o);let v=1/(x+S+d);return a=S*v,o=d*v,e.copy(n).addScaledVector(ls,a).addScaledVector(cs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Nn):Nn.fromBufferAttribute(r,a),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gr.copy(n.boundingBox)),Gr.applyMatrix4(t.matrixWorld),this.union(Gr)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gs),Vr.subVectors(this.max,Gs),hs.subVectors(t.a,Gs),us.subVectors(t.b,Gs),ds.subVectors(t.c,Gs),Mi.subVectors(us,hs),bi.subVectors(ds,us),zi.subVectors(hs,ds);let e=[0,-Mi.z,Mi.y,0,-bi.z,bi.y,0,-zi.z,zi.y,Mi.z,0,-Mi.x,bi.z,0,-bi.x,zi.z,0,-zi.x,-Mi.y,Mi.x,0,-bi.y,bi.x,0,-zi.y,zi.x,0];return!Ml(e,hs,us,ds,Vr)||(e=[1,0,0,0,1,0,0,0,1],!Ml(e,hs,us,ds,Vr))?!1:(Wr.crossVectors(Mi,bi),e=[Wr.x,Wr.y,Wr.z],Ml(e,hs,us,ds,Vr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ri=[new z,new z,new z,new z,new z,new z,new z,new z],Nn=new z,Gr=new Wn,hs=new z,us=new z,ds=new z,Mi=new z,bi=new z,zi=new z,Gs=new z,Vr=new z,Wr=new z,ki=new z;function Ml(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ki.fromArray(s,r);let o=i.x*Math.abs(ki.x)+i.y*Math.abs(ki.y)+i.z*Math.abs(ki.z),l=t.dot(ki),c=e.dot(ki),h=n.dot(ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Le=new z,Xr=new Wt,Qf=0,Ce=class extends Vn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=bu,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=t!==void 0?lc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xr.fromBufferAttribute(this,e),Xr.applyMatrix3(t),this.setXY(e,Xr.x,Xr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gf(t,this.array)}};var tr=class extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var er=class extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Xt=class extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}},tp=new Wn,Vs=new z,bl=new z,Fn=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):tp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vs.subVectors(t,this.center);let e=Vs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Vs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vs.copy(t.center).add(bl)),this.expandByPoint(Vs.copy(t.center).sub(bl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ep=0,wn=new Jt,Sl=new Me,fs=new z,gn=new Wn,Ws=new Wn,ke=new z,xe=class s extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bf(t)?er:tr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return Sl.lookAt(t),Sl.updateMatrix(),this.applyMatrix4(Sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ws.setFromBufferAttribute(o),this.morphTargetsRelative?(ke.addVectors(gn.min,Ws.min),gn.expandByPoint(ke),ke.addVectors(gn.max,Ws.max),gn.expandByPoint(ke)):(gn.expandByPoint(Ws.min),gn.expandByPoint(Ws.max))}gn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)ke.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ke));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ke.fromBufferAttribute(o,c),l&&(fs.fromBufferAttribute(t,c),ke.add(fs)),i=Math.max(i,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ce(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let y=0;y<n.count;y++)o[y]=new z,l[y]=new z;let h=new z,f=new z,d=new z,u=new Wt,m=new Wt,S=new Wt,x=new z,v=new z;function M(y,w,E){c[y]=c[w]=c[E]=1,h.fromBufferAttribute(n,y),f.fromBufferAttribute(n,w),d.fromBufferAttribute(n,E),u.fromBufferAttribute(r,y),m.fromBufferAttribute(r,w),S.fromBufferAttribute(r,E),f.sub(h),d.sub(h),m.sub(u),S.sub(u);let I=1/(m.x*S.y-S.x*m.y);isFinite(I)&&(x.copy(f).multiplyScalar(S.y).addScaledVector(d,-m.y).multiplyScalar(I),v.copy(d).multiplyScalar(m.x).addScaledVector(f,-S.x).multiplyScalar(I),o[y].add(x),o[w].add(x),o[E].add(x),l[y].add(v),l[w].add(v),l[E].add(v))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let y=0,w=A.length;y<w;++y){let E=A[y],I=E.start,L=E.count;for(let P=I,F=I+L;P<F;P+=3)M(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let T=new z,b=new z,_=new z,p=new z;function g(y){_.fromBufferAttribute(i,y),p.copy(_);let w=o[y];T.copy(w),T.sub(_.multiplyScalar(_.dot(w))).normalize(),b.crossVectors(p,w);let I=b.dot(l[y])<0?-1:1;a.setXYZW(y,T.x,T.y,T.z,I)}for(let y=0,w=n.count;y<w;++y)c[y]&&g(y);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,f=new z;if(t)for(let d=0,u=t.count;d<u;d+=3){let m=t.getX(d+0),S=t.getX(d+1),x=t.getX(d+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,x),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,x),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),u=0,m=0;for(let S=0,x=l.length;S<x;S++){o.isInterleavedBufferAttribute?u=l[S]*o.data.stride+o.offset:u=l[S]*h;for(let v=0;v<h;v++)d[m++]=c[u++]}return new Ce(d,h,f)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Tl=new z,np=new z,ip=new Gt,Un=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Tl.subVectors(n,e).cross(np.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Tl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ip.getNormalMatrix(t),i=this.coplanarPoint(Tl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},sp=0,Xn=class extends Vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Er(),this.name="",this.type="Material",this.blending=Pi,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gl,this.blendDst=Vl,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ca,this.stencilZFail=ca,this.stencilZPass=ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Un().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ai=new z,wl=new z,qr=new z,Yr=new z,nr=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){wl.copy(t).add(e).multiplyScalar(.5),qr.copy(e).sub(t).normalize(),Yr.copy(this.origin).sub(wl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(qr),o=Yr.dot(this.direction),l=-Yr.dot(qr),c=Yr.lengthSq(),h=Math.abs(1-a*a),f,d,u,m;if(h>0)if(f=a*l-o,d=a*o-l,m=r*h,f>=0)if(d>=-m)if(d<=m){let S=1/h;f*=S,d*=S,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(wl).addScaledVector(qr,d),u}intersectSphere(t,e){if(t.radius<0)return null;ai.subVectors(t.center,this.origin);let n=ai.dot(this.direction),i=ai.dot(ai)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,d=t.y-a.y,u=t.z-a.z,m=e.x-a.x,S=e.y-a.y,x=e.z-a.z,v=n.x-a.x,M=n.y-a.y,A=n.z-a.z,T=Math.abs(l),b=Math.abs(c),_=Math.abs(h),p,g,y,w,E,I,L,P,F,N,O,tt;if(T>=b&&T>=_?(y=l,I=f,F=m,tt=v,l>=0?(p=c,g=h,w=d,E=u,L=S,P=x,N=M,O=A):(p=h,g=c,w=u,E=d,L=x,P=S,N=A,O=M)):b>=_?(y=c,I=d,F=S,tt=M,c>=0?(p=h,g=l,w=u,E=f,L=x,P=m,N=A,O=v):(p=l,g=h,w=f,E=u,L=m,P=x,N=v,O=A)):(y=h,I=u,F=x,tt=A,h>=0?(p=l,g=c,w=f,E=d,L=m,P=S,N=v,O=M):(p=c,g=l,w=d,E=f,L=S,P=m,N=M,O=v)),y===0)return null;let q=p/y,X=g/y,K=1/y,ot=w-q*I,dt=E-X*I,J=L-q*F,k=P-X*F,W=N-q*tt,G=O-X*tt,H=W*k-G*J,j=ot*G-dt*W,ft=J*dt-k*ot;if(i){if(H<0||j<0||ft<0)return null}else if((H<0||j<0||ft<0)&&(H>0||j>0||ft>0))return null;let lt=H+j+ft;if(lt===0)return null;let yt=K*(H*I+j*F+ft*tt);return(lt>0?yt<0:yt>0)?null:this.at(yt/lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fe=class extends Xn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Ha,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ah=new Jt,Hi=new nr,$r=new Fn,Rh=new z,Zr=new z,Jr=new z,Kr=new z,El=new z,jr=new z,Ch=new z,Qr=new z,ht=class extends Me{constructor(t=new xe,e=new fe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){jr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(El.fromBufferAttribute(f,t),a?jr.addScaledVector(El,h):jr.addScaledVector(El.sub(e),h))}e.add(jr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(r),Hi.copy(t.ray).recast(t.near),!($r.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere($r,Rh)===null||Hi.origin.distanceToSquared(Rh)>(t.far-t.near)**2))&&(Ah.copy(r).invert(),Hi.copy(t.ray).applyMatrix4(Ah),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hi)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,S=d.length;m<S;m++){let x=d[m],v=a[x.materialIndex],M=Math.max(x.start,u.start),A=Math.min(o.count,Math.min(x.start+x.count,u.start+u.count));for(let T=M,b=A;T<b;T+=3){let _=o.getX(T),p=o.getX(T+1),g=o.getX(T+2);i=ta(this,v,t,n,c,h,f,_,p,g),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=x.materialIndex,e.push(i))}}else{let m=Math.max(0,u.start),S=Math.min(o.count,u.start+u.count);for(let x=m,v=S;x<v;x+=3){let M=o.getX(x),A=o.getX(x+1),T=o.getX(x+2);i=ta(this,a,t,n,c,h,f,M,A,T),i&&(i.faceIndex=Math.floor(x/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,S=d.length;m<S;m++){let x=d[m],v=a[x.materialIndex],M=Math.max(x.start,u.start),A=Math.min(l.count,Math.min(x.start+x.count,u.start+u.count));for(let T=M,b=A;T<b;T+=3){let _=T,p=T+1,g=T+2;i=ta(this,v,t,n,c,h,f,_,p,g),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=x.materialIndex,e.push(i))}}else{let m=Math.max(0,u.start),S=Math.min(l.count,u.start+u.count);for(let x=m,v=S;x<v;x+=3){let M=x,A=x+1,T=x+2;i=ta(this,a,t,n,c,h,f,M,A,T),i&&(i.faceIndex=Math.floor(x/3),e.push(i))}}}};function rp(s,t,e,n,i,r,a,o){let l;if(t.side===qe?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Ii,o),l===null)return null;Qr.copy(o),Qr.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Qr);return c<e.near||c>e.far?null:{distance:c,point:Qr.clone(),object:s}}function ta(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Zr),s.getVertexPosition(l,Jr),s.getVertexPosition(c,Kr);let h=rp(s,t,e,n,Zr,Jr,Kr,Ch);if(h){let f=new z;Ti.getBarycoord(Ch,Zr,Jr,Kr,f),i&&(h.uv=Ti.getInterpolatedAttribute(i,o,l,c,f,new Wt)),r&&(h.uv1=Ti.getInterpolatedAttribute(r,o,l,c,f,new Wt)),a&&(h.normal=Ti.getInterpolatedAttribute(a,o,l,c,f,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new z,materialIndex:0};Ti.getNormal(Zr,Jr,Kr,d.normal),h.face=d,h.barycoord=f}return h}var ir=class extends an{constructor(t=null,e=1,n=1,i,r,a,o,l,c=He,h=He,f,d){super(null,a,o,l,c,h,i,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ts=class extends Ce{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ps=new Jt,Ih=new Jt,ea=[],Ph=new Wn,ap=new Jt,Xs=new ht,qs=new Fn,On=class extends ht{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ts(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ap)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ps),Ph.copy(t.boundingBox).applyMatrix4(ps),this.boundingBox.union(Ph)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ps),qs.copy(t.boundingSphere).applyMatrix4(ps),this.boundingSphere.union(qs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Xs.geometry=this.geometry,Xs.material=this.material,Xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qs.copy(this.boundingSphere),qs.applyMatrix4(n),t.ray.intersectsSphere(qs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ps),Ih.multiplyMatrices(n,ps),Xs.matrixWorld=Ih,Xs.raycast(t,ea);for(let a=0,o=ea.length;a<o;a++){let l=ea[a];l.instanceId=r,l.object=this,e.push(l)}ea.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ir(new Float32Array(i*this.count),i,this.count,$a,Cn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gi=new Fn,op=new Wt(.5,.5),na=new z,wi=class{constructor(t=new Un,e=new Un,n=new Un,i=new Un,r=new Un,a=new Un){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=En,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],m=r[8],S=r[9],x=r[10],v=r[11],M=r[12],A=r[13],T=r[14],b=r[15];if(i[0].setComponents(c-a,u-h,v-m,b-M).normalize(),i[1].setComponents(c+a,u+h,v+m,b+M).normalize(),i[2].setComponents(c+o,u+f,v+S,b+A).normalize(),i[3].setComponents(c-o,u-f,v-S,b-A).normalize(),n)i[4].setComponents(l,d,x,T).normalize(),i[5].setComponents(c-l,u-d,v-x,b-T).normalize();else if(i[4].setComponents(c-l,u-d,v-x,b-T).normalize(),e===En)i[5].setComponents(c+l,u+d,v+x,b+T).normalize();else if(e===ys)i[5].setComponents(l,d,x,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){Gi.center.set(0,0,0);let e=op.distanceTo(t.center);return Gi.radius=.7071067811865476+e,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(na.x=i.normal.x>0?t.max.x:t.min.x,na.y=i.normal.y>0?t.max.y:t.min.y,na.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(na)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lh=new Jt,Sa=class s{constructor(){this.coordinateSystem=En,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Lh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new wi),n[i].setFromProjectionMatrix(Lh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new wi),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var ws=class extends Xn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Dh=new Jt,Ul=new nr,ia=new Fn,sa=new z,Xi=class extends Me{constructor(t=new xe,e=new ws){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(i),ia.radius+=r,t.ray.intersectsSphere(ia)===!1)return;Dh.copy(i).invert(),Ul.copy(t.ray).applyMatrix4(Dh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let m=d,S=u;m<S;m++){let x=c.getX(m);sa.fromBufferAttribute(f,x),Nh(sa,x,l,i,t,e,this)}}else{let d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let m=d,S=u;m<S;m++)sa.fromBufferAttribute(f,m),Nh(sa,m,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Nh(s,t,e,n,i,r,a){let o=Ul.distanceSqToPoint(s);if(o<e){let l=new z;Ul.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var sr=class extends an{constructor(t=[],e=Ki,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},qi=class extends an{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ci=class extends an{constructor(t,e,n=Bn,i,r,a,o=He,l=He,c,h=li,f=1){if(h!==li&&h!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new bs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},rr=class extends ci{constructor(t,e=Bn,n=Ki,i,r,a=He,o=He,l,c=li){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ar=class extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Lt=class s extends xe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,u=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(f,2));function m(S,x,v,M,A,T,b,_,p,g,y){let w=T/p,E=b/g,I=T/2,L=b/2,P=_/2,F=p+1,N=g+1,O=0,tt=0,q=new z;for(let X=0;X<N;X++){let K=X*E-L;for(let ot=0;ot<F;ot++){let dt=ot*w-I;q[S]=dt*M,q[x]=K*A,q[v]=P,c.push(q.x,q.y,q.z),q[S]=0,q[x]=0,q[v]=_>0?1:-1,h.push(q.x,q.y,q.z),f.push(ot/p),f.push(1-X/g),O+=1}}for(let X=0;X<g;X++)for(let K=0;K<p;K++){let ot=d+K+F*X,dt=d+K+F*(X+1),J=d+(K+1)+F*(X+1),k=d+(K+1)+F*X;l.push(ot,dt,k),l.push(dt,J,k),tt+=6}o.addGroup(u,tt,y),u+=tt,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Es=class s extends xe{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,f=Math.PI/2*t,d=e,u=2*f+d,m=n*2+r,S=i+1,x=new z,v=new z;for(let M=0;M<=m;M++){let A=0,T=0,b=0,_=0;if(M<=n){let y=M/n,w=y*Math.PI/2;T=-h-t*Math.cos(w),b=t*Math.sin(w),_=-t*Math.cos(w),A=y*f}else if(M<=n+r){let y=(M-n)/r;T=-h+y*e,b=t,_=0,A=f+y*d}else{let y=(M-n-r)/n,w=y*Math.PI/2;T=h+t*Math.sin(w),b=t*Math.cos(w),_=t*Math.sin(w),A=f+d+y*f}let p=Math.max(0,Math.min(1,A/u)),g=0;M===0?g=.5/i:M===m&&(g=-.5/i);for(let y=0;y<=i;y++){let w=y/i,E=w*Math.PI*2,I=Math.sin(E),L=Math.cos(E);v.x=-b*L,v.y=T,v.z=b*I,o.push(v.x,v.y,v.z),x.set(-b*L,_,b*I),x.normalize(),l.push(x.x,x.y,x.z),c.push(w+g,p)}if(M>0){let y=(M-1)*S;for(let w=0;w<i;w++){let E=y+w,I=y+w+1,L=M*S+w,P=M*S+w+1;a.push(E,I,L),a.push(I,P,L)}}}this.setIndex(a),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},hi=class s extends xe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new z,h=new Wt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=n+f/e*i;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(o,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Yt=class s extends xe{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],d=[],u=[],m=0,S=[],x=n/2,v=0;M(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Xt(f,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(u,2));function M(){let T=new z,b=new z,_=0,p=(e-t)/n;for(let g=0;g<=r;g++){let y=[],w=g/r,E=w*(e-t)+t;for(let I=0;I<=i;I++){let L=I/i,P=L*l+o,F=Math.sin(P),N=Math.cos(P);b.x=E*F,b.y=-w*n+x,b.z=E*N,f.push(b.x,b.y,b.z),T.set(F,p,N).normalize(),d.push(T.x,T.y,T.z),u.push(L,1-w),y.push(m++)}S.push(y)}for(let g=0;g<i;g++)for(let y=0;y<r;y++){let w=S[y][g],E=S[y+1][g],I=S[y+1][g+1],L=S[y][g+1];(t>0||y!==0)&&(h.push(w,E,L),_+=3),(e>0||y!==r-1)&&(h.push(E,I,L),_+=3)}c.addGroup(v,_,0),v+=_}function A(T){let b=m,_=new Wt,p=new z,g=0,y=T===!0?t:e,w=T===!0?1:-1;for(let I=1;I<=i;I++)f.push(0,x*w,0),d.push(0,w,0),u.push(.5,.5),m++;let E=m;for(let I=0;I<=i;I++){let P=I/i*l+o,F=Math.cos(P),N=Math.sin(P);p.x=y*N,p.y=x*w,p.z=y*F,f.push(p.x,p.y,p.z),d.push(0,w,0),_.x=F*.5+.5,_.y=N*.5*w+.5,u.push(_.x,_.y),m++}for(let I=0;I<i;I++){let L=b+I,P=E+I;T===!0?h.push(P,P+1,L):h.push(P+1,P,L),g+=3}c.addGroup(v,g,T===!0?1:2),v+=g}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ee=class s extends Yt{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},As=class s extends xe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let A=new z,T=new z,b=new z;for(let _=0;_<e.length;_+=3)u(e[_+0],A),u(e[_+1],T),u(e[_+2],b),l(A,T,b,M)}function l(M,A,T,b){let _=b+1,p=[];for(let g=0;g<=_;g++){p[g]=[];let y=M.clone().lerp(T,g/_),w=A.clone().lerp(T,g/_),E=_-g;for(let I=0;I<=E;I++)I===0&&g===_?p[g][I]=y:p[g][I]=y.clone().lerp(w,I/E)}for(let g=0;g<_;g++)for(let y=0;y<2*(_-g)-1;y++){let w=Math.floor(y/2);y%2===0?(d(p[g][w+1]),d(p[g+1][w]),d(p[g][w])):(d(p[g][w+1]),d(p[g+1][w+1]),d(p[g+1][w]))}}function c(M){let A=new z;for(let T=0;T<r.length;T+=3)A.x=r[T+0],A.y=r[T+1],A.z=r[T+2],A.normalize().multiplyScalar(M),r[T+0]=A.x,r[T+1]=A.y,r[T+2]=A.z}function h(){let M=new z;for(let A=0;A<r.length;A+=3){M.x=r[A+0],M.y=r[A+1],M.z=r[A+2];let T=x(M)/2/Math.PI+.5,b=v(M)/Math.PI+.5;a.push(T,1-b)}m(),f()}function f(){for(let M=0;M<a.length;M+=6){let A=a[M+0],T=a[M+2],b=a[M+4],_=Math.max(A,T,b),p=Math.min(A,T,b);_>.9&&p<.1&&(A<.2&&(a[M+0]+=1),T<.2&&(a[M+2]+=1),b<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function u(M,A){let T=M*3;A.x=t[T+0],A.y=t[T+1],A.z=t[T+2]}function m(){let M=new z,A=new z,T=new z,b=new z,_=new Wt,p=new Wt,g=new Wt;for(let y=0,w=0;y<r.length;y+=9,w+=6){M.set(r[y+0],r[y+1],r[y+2]),A.set(r[y+3],r[y+4],r[y+5]),T.set(r[y+6],r[y+7],r[y+8]),_.set(a[w+0],a[w+1]),p.set(a[w+2],a[w+3]),g.set(a[w+4],a[w+5]),b.copy(M).add(A).add(T).divideScalar(3);let E=x(b);S(_,w+0,M,E),S(p,w+2,A,E),S(g,w+4,T,E)}}function S(M,A,T,b){b<0&&M.x===1&&(a[A]=M.x-1),T.x===0&&T.z===0&&(a[A]=b/2/Math.PI+.5)}function x(M){return Math.atan2(M.z,-M.x)}function v(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},or=class s extends As{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Ta=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],d=n[i+1]-h,u=(a-h)/d;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new Wt:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new z,i=[],r=[],a=[],o=new z,l=new Jt;for(let u=0;u<=t;u++){let m=u/t;i[u]=this.getTangentAt(m,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ee(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,m))}a[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(ee(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],u*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function cc(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,u*=h,i(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var Uh=new z,Fh=new z,Al=new cc,Rl=new cc,Cl=new cc,Rs=class extends Ta{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new z){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Fh.subVectors(i[0],i[1]).add(i[0]),c=Fh);let f=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Uh.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Uh),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),u),S=Math.pow(f.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(h),u);S<1e-4&&(S=1),m<1e-4&&(m=S),x<1e-4&&(x=S),Al.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,m,S,x),Rl.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,m,S,x),Cl.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,m,S,x)}else this.curveType==="catmullrom"&&(Al.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Rl.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Cl.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Al.calc(l),Rl.calc(l),Cl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new z().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Cs=class s extends As{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var lr=class s extends As{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ue=class s extends xe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,f=t/o,d=e/l,u=[],m=[],S=[],x=[];for(let v=0;v<h;v++){let M=v*d-a;for(let A=0;A<c;A++){let T=A*f-r;m.push(T,-M,0),S.push(0,0,1),x.push(A/o),x.push(1-v/l)}}for(let v=0;v<l;v++)for(let M=0;M<o;M++){let A=M+c*v,T=M+c*(v+1),b=M+1+c*(v+1),_=M+1+c*v;u.push(A,T,_),u.push(T,b,_)}this.setIndex(u),this.setAttribute("position",new Xt(m,3)),this.setAttribute("normal",new Xt(S,3)),this.setAttribute("uv",new Xt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},cr=class s extends xe{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],f=t,d=(e-t)/i,u=new z,m=new Wt;for(let S=0;S<=i;S++){for(let x=0;x<=n;x++){let v=r+x/n*a;u.x=f*Math.cos(v),u.y=f*Math.sin(v),l.push(u.x,u.y,u.z),c.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,h.push(m.x,m.y)}f+=d}for(let S=0;S<i;S++){let x=S*(n+1);for(let v=0;v<n;v++){let M=v+x,A=M,T=M+n+1,b=M+n+2,_=M+1;o.push(A,T,_),o.push(T,b,_)}}this.setIndex(o),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var re=class s extends xe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new z,d=new z,u=[],m=[],S=[],x=[];for(let v=0;v<=n;v++){let M=[],A=v/n,T=a+A*o,b=t*Math.cos(T),_=Math.sqrt(t*t-b*b),p=0;v===0&&a===0?p=.5/e:v===n&&l===Math.PI&&(p=-.5/e);for(let g=0;g<=e;g++){let y=g/e,w=i+y*r;f.x=-_*Math.cos(w),f.y=b,f.z=_*Math.sin(w),m.push(f.x,f.y,f.z),d.copy(f).normalize(),S.push(d.x,d.y,d.z),x.push(y+p,1-A),M.push(c++)}h.push(M)}for(let v=0;v<n;v++)for(let M=0;M<e;M++){let A=h[v][M+1],T=h[v][M],b=h[v+1][M],_=h[v+1][M+1];(v!==0||a>0)&&u.push(A,T,_),(v!==n-1||l<Math.PI)&&u.push(T,b,_)}this.setIndex(u),this.setAttribute("position",new Xt(m,3)),this.setAttribute("normal",new Xt(S,3)),this.setAttribute("uv",new Xt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var _n=class s extends xe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],f=[],d=new z,u=new z,m=new z;for(let S=0;S<=n;S++){let x=a+S/n*o;for(let v=0;v<=i;v++){let M=v/i*r;u.x=(t+e*Math.cos(x))*Math.cos(M),u.y=(t+e*Math.cos(x))*Math.sin(M),u.z=e*Math.sin(x),c.push(u.x,u.y,u.z),d.x=t*Math.cos(M),d.y=t*Math.sin(M),m.subVectors(u,d).normalize(),h.push(m.x,m.y,m.z),f.push(v/i),f.push(S/n)}}for(let S=1;S<=n;S++)for(let x=1;x<=i;x++){let v=(i+1)*S+x-1,M=(i+1)*(S-1)+x-1,A=(i+1)*(S-1)+x,T=(i+1)*S+x;l.push(v,M,T),l.push(M,A,T)}this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Qi(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Oh(i))i.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Oh(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Qe(s){let t={};for(let e=0;e<s.length;e++){let n=Qi(s[e]);for(let i in n)t[i]=n[i]}return t}function Oh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function lp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function hc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var Cu={clone:Qi,merge:Qe},cp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends Xn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cp,this.fragmentShader=hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qi(t.uniforms),this.uniformsGroups=lp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Ot().setHex(i.value);break;case"v2":this.uniforms[n].value=new Wt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new z().fromArray(i.value);break;case"v4":this.uniforms[n].value=new we().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Gt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Jt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},wa=class extends ln{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ve=class extends Xn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tr,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var hr=class extends Xn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tr,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Ha,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ea=class extends Xn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Aa=class extends Xn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ms(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ra(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Ei=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ra=class extends Ei{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ll,endingEnd:Ll}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Dl:r=t,o=2*e-n;break;case Nl:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Dl:a=t,l=2*n-e;break;case Nl:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-e)/(i-e),S=m*m,x=S*m,v=-d*x+2*d*S-d*m,M=(1+d)*x+(-1.5-2*d)*S+(-.5+d)*m+1,A=(-1-u)*x+(1.5+u)*S+.5*m,T=u*x-u*S;for(let b=0;b!==o;++b)r[b]=v*a[h+b]+M*a[c+b]+A*a[l+b]+T*a[f+b];return r}},Ca=class extends Ei{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},Ia=class extends Ei{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Pa=class extends Ei{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(i-e),S=1-m;for(let x=0;x!==o;++x)r[x]=a[c+x]*S+a[l+x]*m;return r}let d=o*2,u=t-1;for(let m=0;m!==o;++m){let S=a[c+m],x=a[l+m],v=u*d+m*2,M=f[v],A=f[v+1],T=t*d+m*2,b=h[T],_=h[T+1],p=dp(n,e,M,b,i);r[m]=Iu(p,S,A,_,x)}return r}};function Iu(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function up(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function dp(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=Iu(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=up(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var yn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ms(e,this.TimeBufferType),this.values=ms(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ms(t.times,Array),values:ms(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),ra(t.settings)&&(n.settings={inTangents:ms(t.settings.inTangents,Array),outTangents:ms(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Pa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case $s:e=this.InterpolantFactoryMethodDiscrete;break;case va:e=this.InterpolantFactoryMethodLinear;break;case la:e=this.InterpolantFactoryMethodSmooth;break;case Pl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return va;case this.InterpolantFactoryMethodSmooth:return la;case this.InterpolantFactoryMethodBezier:return Pl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;ra(this.settings)&&(Bh(this.settings.inTangents,t),Bh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;ra(this.settings)&&(zh(this.settings.inTangents,t),zh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ht("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ht("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&zf(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===la,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let f=o*n,d=f-n,u=f+n;for(let m=0;m!==n;++m){let S=e[f+m];if(S!==e[d+m]||S!==e[u+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,ra(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Bh(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function zh(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=va;var Ai=class extends yn{constructor(t,e,n){super(t,e,n)}};Ai.prototype.ValueTypeName="bool";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=$s;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends yn{constructor(t,e,n,i){super(t,e,n,i)}};La.prototype.ValueTypeName="color";var Da=class extends yn{constructor(t,e,n,i){super(t,e,n,i)}};Da.prototype.ValueTypeName="number";var Na=class extends Ei{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)An.slerpFlat(r,0,a,c-o,a,c,l);return r}},ur=class extends yn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Na(this.times,this.values,this.getValueSize(),t)}};ur.prototype.ValueTypeName="quaternion";ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends yn{constructor(t,e,n){super(t,e,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=$s;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends yn{constructor(t,e,n,i){super(t,e,n,i)}};Ua.prototype.ValueTypeName="vector";var Fa=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],m=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Pu=new Fa,Oa=class{constructor(t){this.manager=t!==void 0?t:Pu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Oa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Is=class extends Me{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Yi=class extends Is{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Il=new Jt,kh=new z,Hh=new z,Ba=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Wt(512,512),this.mapType=cn,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wi,this._frameExtents=new Wt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;kh.setFromMatrixPosition(t.matrixWorld),e.position.copy(kh),Hh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Il.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Il,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===ys||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Il)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},aa=new z,oa=new An,Hn=new z,dr=class extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(aa,oa,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(aa,oa,Hn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(aa,oa,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(aa,oa,Hn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Si=new z,Gh=new Wt,Vh=new Wt,Xe=class extends dr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_a*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(al*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _a*2*Math.atan(Math.tan(al*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Si.x,Si.y).multiplyScalar(-t/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-t/Si.z)}getViewSize(t,e){return this.getViewBounds(t,Gh,Vh),e.subVectors(Vh,Gh)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(al*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var fr=class extends dr{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fl=class extends Ba{constructor(){super(new fr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ci=class extends Is{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new Fl}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},pr=class extends Is{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var gs=-90,xs=1,Ps=class extends Me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Xe(gs,xs,t,e);i.layers=this.layers,this.add(i);let r=new Xe(gs,xs,t,e);r.layers=this.layers,this.add(r);let a=new Xe(gs,xs,t,e);a.layers=this.layers,this.add(a);let o=new Xe(gs,xs,t,e);o.layers=this.layers,this.add(o);let l=new Xe(gs,xs,t,e);l.layers=this.layers,this.add(l);let c=new Xe(gs,xs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===En)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},za=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var uc="\\[\\]\\.:\\/",fp=new RegExp("["+uc+"]","g"),dc="[^"+uc+"]",pp="[^"+uc.replace("\\.","")+"]",mp=/((?:WC+[\/:])*)/.source.replace("WC",dc),gp=/(WCOD+)?/.source.replace("WCOD",pp),xp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dc),vp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dc),_p=new RegExp("^"+mp+gp+xp+vp+"$"),yp=["material","materials","bones","map"],Ol=class{constructor(t,e,n){let i=n||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},be=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fp,"")}static parseTrackName(t){let e=_p.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);yp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=Ol;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var n_=new Float32Array(1);var vc=class vc{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};vc.prototype.isMatrix2=!0;var Bl=vc;function fc(s,t,e,n){let i=Mp(n);switch(e){case ec:return s*t;case $a:return s*t/i.components*i.byteLength;case Za:return s*t/i.components*i.byteLength;case Li:return s*t*2/i.components*i.byteLength;case Ja:return s*t*2/i.components*i.byteLength;case nc:return s*t*3/i.components*i.byteLength;case kn:return s*t*4/i.components*i.byteLength;case Ka:return s*t*4/i.components*i.byteLength;case vr:case _r:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case yr:case Mr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Qa:case eo:return Math.max(s,16)*Math.max(t,8)/4;case ja:case to:return Math.max(s,8)*Math.max(t,8)/2;case no:case io:case ro:case ao:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case so:case br:case oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case lo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case co:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ho:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case uo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case fo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case po:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case mo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case go:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case xo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case vo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case _o:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case yo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Mo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case bo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case So:case To:case wo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Eo:case Ao:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Sr:case Ro:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mp(s){switch(s){case cn:case Kl:return{byteLength:1,components:1};case Ns:case jl:case zn:return{byteLength:2,components:1};case qa:case Ya:return{byteLength:2,components:4};case Bn:case Xa:case Cn:return{byteLength:4,components:1};case Ql:case tc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Qu(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Cp(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(s.bindBuffer(c,o),f.length===0)s.bufferSubData(c,0,h);else{f.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<f.length;u++){let m=f[d],S=f[u];S.start<=m.start+m.count+1?m.count=Math.max(m.count,S.start+S.count-m.start):(++d,f[d]=S)}f.length=d+1;for(let u=0,m=f.length;u<m;u++){let S=f[u];s.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Ip=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pp=`#ifdef USE_ALPHAHASH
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
#endif`,Lp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Up=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Op=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bp=`#ifdef USE_BATCHING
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
#endif`,zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vp=`#ifdef USE_IRIDESCENCE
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
#endif`,Wp=`#ifdef USE_BUMPMAP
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
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qp=`#define PI 3.141592653589793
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
} // validated`,tm=`vec3 transformedNormal = objectNormal;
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
#endif`,em=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,im=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rm="gl_FragColor = linearToOutputTexel( gl_FragColor );",am=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,om=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cm=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,xm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ym=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Mm=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,bm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Em=`PhysicalMaterial material;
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
#endif`,Am=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Rm=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Cm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Im=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Lm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Om=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zm=`#if defined( USE_POINTS_UV )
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
#endif`,km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Wm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xm=`#ifdef USE_MORPHTARGETS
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
#endif`,qm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$m=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Km=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jm=`#ifdef USE_NORMALMAP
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
#endif`,Qm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,d0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p0=`float getShadowMask() {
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
}`,m0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g0=`#ifdef USE_SKINNING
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
#endif`,x0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v0=`#ifdef USE_SKINNING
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
#endif`,_0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S0=`#ifdef USE_TRANSMISSION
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
#endif`,T0=`#ifdef USE_TRANSMISSION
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I0=`uniform sampler2D t2D;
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`#include <common>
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
}`,F0=`#if DEPTH_PACKING == 3200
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
}`,O0=`#define DISTANCE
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
}`,B0=`#define DISTANCE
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
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H0=`uniform float scale;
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
}`,G0=`uniform vec3 diffuse;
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
}`,V0=`#include <common>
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#define LAMBERT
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
}`,q0=`#define LAMBERT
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
}`,Y0=`#define MATCAP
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
}`,$0=`#define MATCAP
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
}`,Z0=`#define NORMAL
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
}`,J0=`#define NORMAL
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
}`,K0=`#define PHONG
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
}`,j0=`#define PHONG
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
}`,Q0=`#define STANDARD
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
}`,tg=`#define STANDARD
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
}`,eg=`#define TOON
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
}`,ng=`#define TOON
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
}`,ig=`uniform float size;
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#include <common>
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
}`,ag=`uniform vec3 color;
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
}`,og=`uniform float rotation;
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
}`,lg=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Ip,alphahash_pars_fragment:Pp,alphamap_fragment:Lp,alphamap_pars_fragment:Dp,alphatest_fragment:Np,alphatest_pars_fragment:Up,aomap_fragment:Fp,aomap_pars_fragment:Op,batching_pars_vertex:Bp,batching_vertex:zp,begin_vertex:kp,beginnormal_vertex:Hp,bsdfs:Gp,iridescence_fragment:Vp,bumpmap_pars_fragment:Wp,clipping_planes_fragment:Xp,clipping_planes_pars_fragment:qp,clipping_planes_pars_vertex:Yp,clipping_planes_vertex:$p,color_fragment:Zp,color_pars_fragment:Jp,color_pars_vertex:Kp,color_vertex:jp,common:Qp,defaultnormal_vertex:tm,displacementmap_pars_vertex:em,displacementmap_vertex:nm,emissivemap_fragment:im,emissivemap_pars_fragment:sm,colorspace_fragment:rm,colorspace_pars_fragment:am,envmap_fragment:om,envmap_common_pars_fragment:lm,envmap_pars_fragment:cm,envmap_pars_vertex:hm,envmap_physical_pars_fragment:Mm,envmap_vertex:um,fog_vertex:dm,fog_pars_vertex:fm,fog_fragment:pm,fog_pars_fragment:mm,gradientmap_pars_fragment:gm,lightmap_pars_fragment:xm,lights_lambert_fragment:vm,lights_lambert_pars_fragment:_m,lights_pars_begin:ym,lights_toon_fragment:bm,lights_toon_pars_fragment:Sm,lights_phong_fragment:Tm,lights_phong_pars_fragment:wm,lights_physical_fragment:Em,lights_physical_pars_fragment:Am,lights_fragment_begin:Rm,lights_fragment_maps:Cm,lights_fragment_end:Im,lightprobes_pars_fragment:Pm,logdepthbuf_fragment:Lm,logdepthbuf_pars_fragment:Dm,logdepthbuf_pars_vertex:Nm,logdepthbuf_vertex:Um,map_fragment:Fm,map_pars_fragment:Om,map_particle_fragment:Bm,map_particle_pars_fragment:zm,metalnessmap_fragment:km,metalnessmap_pars_fragment:Hm,morphinstance_vertex:Gm,morphcolor_vertex:Vm,morphnormal_vertex:Wm,morphtarget_pars_vertex:Xm,morphtarget_vertex:qm,normal_fragment_begin:Ym,normal_fragment_maps:$m,normal_pars_fragment:Zm,normal_pars_vertex:Jm,normal_vertex:Km,normalmap_pars_fragment:jm,clearcoat_normal_fragment_begin:Qm,clearcoat_normal_fragment_maps:t0,clearcoat_pars_fragment:e0,iridescence_pars_fragment:n0,opaque_fragment:i0,packing:s0,premultiplied_alpha_fragment:r0,project_vertex:a0,dithering_fragment:o0,dithering_pars_fragment:l0,roughnessmap_fragment:c0,roughnessmap_pars_fragment:h0,shadowmap_pars_fragment:u0,shadowmap_pars_vertex:d0,shadowmap_vertex:f0,shadowmask_pars_fragment:p0,skinbase_vertex:m0,skinning_pars_vertex:g0,skinning_vertex:x0,skinnormal_vertex:v0,specularmap_fragment:_0,specularmap_pars_fragment:y0,tonemapping_fragment:M0,tonemapping_pars_fragment:b0,transmission_fragment:S0,transmission_pars_fragment:T0,uv_pars_fragment:w0,uv_pars_vertex:E0,uv_vertex:A0,worldpos_vertex:R0,background_vert:C0,background_frag:I0,backgroundCube_vert:P0,backgroundCube_frag:L0,cube_vert:D0,cube_frag:N0,depth_vert:U0,depth_frag:F0,distance_vert:O0,distance_frag:B0,equirect_vert:z0,equirect_frag:k0,linedashed_vert:H0,linedashed_frag:G0,meshbasic_vert:V0,meshbasic_frag:W0,meshlambert_vert:X0,meshlambert_frag:q0,meshmatcap_vert:Y0,meshmatcap_frag:$0,meshnormal_vert:Z0,meshnormal_frag:J0,meshphong_vert:K0,meshphong_frag:j0,meshphysical_vert:Q0,meshphysical_frag:tg,meshtoon_vert:eg,meshtoon_frag:ng,points_vert:ig,points_frag:sg,shadow_vert:rg,shadow_frag:ag,sprite_vert:og,sprite_frag:lg},wt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},$n={basic:{uniforms:Qe([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Qe([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Qe([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Qe([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Qe([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Qe([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Qe([wt.points,wt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Qe([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Qe([wt.common,wt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Qe([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Qe([wt.sprite,wt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:Qe([wt.common,wt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:Qe([wt.lights,wt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};$n.physical={uniforms:Qe([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Co={r:0,b:0,g:0},cg=new Jt,td=new Gt;td.set(-1,0,0,0,1,0,0,0,1);function hg(s,t,e,n,i,r){let a=new Ot(0),o=i===!0?0:1,l,c,h=null,f=0,d=null;function u(M){let A=M.isScene===!0?M.background:null;if(A&&A.isTexture){let T=M.backgroundBlurriness>0;A=t.get(A,T)}return A}function m(M){let A=!1,T=u(M);T===null?x(a,o):T&&T.isColor&&(x(T,1),A=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function S(M,A){let T=u(A);T&&T.isCubeTexture?(c===void 0&&(c=new ht(new Lt(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:Qi($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,_,p){this.matrixWorld.copyPosition(p.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=T,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(cg.makeRotationFromEuler(A.backgroundRotation)).transpose(),T.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(td),c.material.toneMapped=se.getTransfer(T.colorSpace)!==de,(h!==T||f!==T.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=T,f=T.version,d=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new ht(new Ue(2,2),new ln({name:"BackgroundMaterial",uniforms:Qi($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=se.getTransfer(T.colorSpace)!==de,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||f!==T.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=T,f=T.version,d=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function x(M,A){M.getRGB(Co,hc(s)),e.buffers.color.setClear(Co.r,Co.g,Co.b,A,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,A=1){a.set(M),o=A,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,x(a,o)},render:m,addToRenderList:S,dispose:v}}function ug(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(E,I,L,P,F){let N=!1,O=f(E,P,L,I);r!==O&&(r=O,c(r.object)),N=u(E,P,L,F),N&&m(E,P,L,F),F!==null&&t.update(F,s.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,T(E,I,L,P),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return s.createVertexArray()}function c(E){return s.bindVertexArray(E)}function h(E){return s.deleteVertexArray(E)}function f(E,I,L,P){let F=P.wireframe===!0,N=n[I.id];N===void 0&&(N={},n[I.id]=N);let O=E.isInstancedMesh===!0?E.id:0,tt=N[O];tt===void 0&&(tt={},N[O]=tt);let q=tt[L.id];q===void 0&&(q={},tt[L.id]=q);let X=q[F];return X===void 0&&(X=d(l()),q[F]=X),X}function d(E){let I=[],L=[],P=[];for(let F=0;F<e;F++)I[F]=0,L[F]=0,P[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:P,object:E,attributes:{},index:null}}function u(E,I,L,P){let F=r.attributes,N=I.attributes,O=0,tt=L.getAttributes();for(let q in tt)if(tt[q].location>=0){let K=F[q],ot=N[q];if(ot===void 0&&(q==="instanceMatrix"&&E.instanceMatrix&&(ot=E.instanceMatrix),q==="instanceColor"&&E.instanceColor&&(ot=E.instanceColor)),K===void 0||K.attribute!==ot||ot&&K.data!==ot.data)return!0;O++}return r.attributesNum!==O||r.index!==P}function m(E,I,L,P){let F={},N=I.attributes,O=0,tt=L.getAttributes();for(let q in tt)if(tt[q].location>=0){let K=N[q];K===void 0&&(q==="instanceMatrix"&&E.instanceMatrix&&(K=E.instanceMatrix),q==="instanceColor"&&E.instanceColor&&(K=E.instanceColor));let ot={};ot.attribute=K,K&&K.data&&(ot.data=K.data),F[q]=ot,O++}r.attributes=F,r.attributesNum=O,r.index=P}function S(){let E=r.newAttributes;for(let I=0,L=E.length;I<L;I++)E[I]=0}function x(E){v(E,0)}function v(E,I){let L=r.newAttributes,P=r.enabledAttributes,F=r.attributeDivisors;L[E]=1,P[E]===0&&(s.enableVertexAttribArray(E),P[E]=1),F[E]!==I&&(s.vertexAttribDivisor(E,I),F[E]=I)}function M(){let E=r.newAttributes,I=r.enabledAttributes;for(let L=0,P=I.length;L<P;L++)I[L]!==E[L]&&(s.disableVertexAttribArray(L),I[L]=0)}function A(E,I,L,P,F,N,O){O===!0?s.vertexAttribIPointer(E,I,L,F,N):s.vertexAttribPointer(E,I,L,P,F,N)}function T(E,I,L,P){S();let F=P.attributes,N=L.getAttributes(),O=I.defaultAttributeValues;for(let tt in N){let q=N[tt];if(q.location>=0){let X=F[tt];if(X===void 0&&(tt==="instanceMatrix"&&E.instanceMatrix&&(X=E.instanceMatrix),tt==="instanceColor"&&E.instanceColor&&(X=E.instanceColor)),X!==void 0){let K=X.normalized,ot=X.itemSize,dt=t.get(X);if(dt===void 0)continue;let J=dt.buffer,k=dt.type,W=dt.bytesPerElement,G=k===s.INT||k===s.UNSIGNED_INT||X.gpuType===Xa;if(X.isInterleavedBufferAttribute){let H=X.data,j=H.isInterleavedBuffer===!0?H.stride:H.itemSize,ft=X.offset;if(H.isInstancedInterleavedBuffer||H.isInstancedBufferAttribute){for(let lt=0;lt<q.locationSize;lt++)v(q.location+lt,H.meshPerAttribute);E.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let lt=0;lt<q.locationSize;lt++)x(q.location+lt);s.bindBuffer(s.ARRAY_BUFFER,J);for(let lt=0;lt<q.locationSize;lt++)A(q.location+lt,ot/q.locationSize,k,K,j*W,(ft+ot/q.locationSize*lt)*W,G)}else{if(X.isInstancedBufferAttribute){for(let H=0;H<q.locationSize;H++)v(q.location+H,X.meshPerAttribute);E.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let H=0;H<q.locationSize;H++)x(q.location+H);s.bindBuffer(s.ARRAY_BUFFER,J);for(let H=0;H<q.locationSize;H++)A(q.location+H,ot/q.locationSize,k,K,ot*W,ot/q.locationSize*H*W,G)}}else if(O!==void 0){let K=O[tt];if(K!==void 0)switch(K.length){case 2:s.vertexAttrib2fv(q.location,K);break;case 3:s.vertexAttrib3fv(q.location,K);break;case 4:s.vertexAttrib4fv(q.location,K);break;default:s.vertexAttrib1fv(q.location,K)}}}}M()}function b(){y();for(let E in n){let I=n[E];for(let L in I){let P=I[L];for(let F in P){let N=P[F];for(let O in N)h(N[O].object),delete N[O];delete P[F]}}delete n[E]}}function _(E){if(n[E.id]===void 0)return;let I=n[E.id];for(let L in I){let P=I[L];for(let F in P){let N=P[F];for(let O in N)h(N[O].object),delete N[O];delete P[F]}}delete n[E.id]}function p(E){for(let I in n){let L=n[I];for(let P in L){let F=L[P];if(F[E.id]===void 0)continue;let N=F[E.id];for(let O in N)h(N[O].object),delete N[O];delete F[E.id]}}}function g(E){for(let I in n){let L=n[I],P=E.isInstancedMesh===!0?E.id:0,F=L[P];if(F!==void 0){for(let N in F){let O=F[N];for(let tt in O)h(O[tt].object),delete O[tt];delete F[N]}delete L[P],Object.keys(L).length===0&&delete n[I]}}}function y(){w(),a=!0,r!==i&&(r=i,c(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:y,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:_,releaseStatesOfObject:g,releaseStatesOfProgram:p,initAttributes:S,enableAttribute:x,disableUnusedAttributes:M}}function dg(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function fg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(p){return!(p!==kn&&n.convert(p)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let g=p===zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==cn&&p!==Cn&&!g&&n.convert(p)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),A=s.getParameter(s.MAX_VARYING_VECTORS),T=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),_=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:S,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:T,maxSamples:b,samples:_}}function pg(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Un,o=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||i;return i=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let m=f.clippingPlanes,S=f.clipIntersection,x=f.clipShadows,v=s.get(f);if(!i||m===null||m.length===0||r&&!x)r?h(null):c();else{let M=r?0:n,A=M*4,T=v.clippingState||null;l.value=T,T=h(m,d,A,u);for(let b=0;b!==A;++b)T[b]=e[b];v.clippingState=T,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,m){let S=f!==null?f.length:0,x=null;if(S!==0){if(x=l.value,m!==!0||x===null){let v=u+S*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(x===null||x.length<v)&&(x=new Float32Array(v));for(let A=0,T=u;A!==S;++A,T+=4)a.copy(f[A]).applyMatrix4(M,o),a.normal.toArray(x,T),x[T+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,x}}var Cr=class extends vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new sr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Lt(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:Zi});r.uniforms.tEquirect.value=e;let a=new ht(i,r),o=e.minFilter;return e.minFilter===ui&&(e.minFilter=rn),new Ps(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Lu=256,mg=3,gg=20,ed=256,nd=16,xg=3,vg=new z,_g=new Ot,Po=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ps(1,10,null),this._boxMesh=new ht(new Lt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=vg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,m=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(_g));let x=new Ps(n,i,h);return x.position.copy(o),x.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=m,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Lu,Au(t))}_fromTexture(t,e){t.mapping===Ki||t.mapping===Ds?this._setSize(t.image.length===0?Lu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Du(t,!1,!1),n=Math.log2(t)-mg;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Du(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ki||t.mapping===Ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=yg(),this._integrationMaterial=Mg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/nd);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-xg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ed*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=bg());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function Du(s,t,e){return new Cr(s,{minFilter:ui,generateMipmaps:t,type:zn,colorSpace:Zs,depthBuffer:e})}function Ir(s,t,e){return new ln({name:s,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:qe,blending:Zi,depthTest:!1,depthWrite:!1})}function yg(){return Ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ed}u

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
	`)}function Mg(){return Ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nd}},`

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
	`)}function bg(){return Ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gg}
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
	`)}function Nu(){return Ir("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Uu(){return Ir("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Sg(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===Ga||u===Va)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let S=new Cr(m.height);return S.fromEquirectangularTexture(s,d),t.set(d,S),d.addEventListener("dispose",c),o(S.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,m=u===Ga||u===Va,S=u===Ki||u===Ds;if(m||S){let x=e.get(d),v=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==v)return n===null&&(n=new Po(s)),x=m?n.fromEquirectangular(d,x):n.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),x.texture;if(x!==void 0)return x.texture;{let M=d.image;return m&&M&&M.height>0||S&&M&&l(M)?(n===null&&(n=new Po(s)),x=m?n.fromEquirectangular(d):n.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),d.addEventListener("dispose",h),x.texture):null}}}return d}function o(d,u){return u===Ga?d.mapping=Ki:u===Va&&(d.mapping=Ds),d}function l(d){let u=0,m=6;for(let S=0;S<m;S++)d[S]!==void 0&&u++;return u===m}function c(d){let u=d.target;u.removeEventListener("dispose",c);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function Tg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Ys("WebGLRenderer: "+n+" extension not supported."),i}}}function wg(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(m=>delete i[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let x in m.attributes)t.remove(m.attributes[x]);m.removeEventListener("dispose",o),delete i[m.id],a.unregister(m);let S=r.get(m);S&&(t.remove(S),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,S){return i[S.id]!==void 0||(S.addEventListener("dispose",o),i[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function h(m){let S=m.attributes;for(let x in S)t.update(S[x],s.ARRAY_BUFFER)}function f(m){let S=m.index,x=m.attributes.position,v=0;if(x===void 0)return;let M=S!==null?S.array.length:x.array.length/3-1,A=x.count>=65535?er:tr,T=new A(Math.ceil(M/3)*6,1),b=T.array;if(S!==null){let p=S.array;v=S.version;for(let g=0,y=0;g<M;g+=3){let w=p[g+0],E=p[g+1],I=p[g+2];b[y++]=w,b[y++]=E,b[y++]=E,b[y++]=I,b[y++]=I,b[y++]=w}}else{v=x.version;for(let p=0,g=0;p<M;p+=3){let y=p+0,w=p+1,E=p+2;b[g++]=y,b[g++]=w,b[g++]=w,b[g++]=E,b[g++]=E,b[g++]=y}}T.version=v;let _=r.get(m);_&&t.remove(_),r.set(m,T)}function d(m){let S=r.get(m);if(S){let x=m.index;x!==null&&S.version<x.version&&f(m)}else f(m);return r.get(m)}function u(){for(let m in i){let S=i[m].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function Eg(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,u){u!==0&&(s.drawElementsInstanced(n,d,r,f*a,u),e.update(d,n,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let S=0;for(let x=0;x<u;x++)S+=d[x];e.update(S,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ag(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Ht("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Rg(s,t,e){let n=new WeakMap,i=new we;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let y=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],A=0;u===!0&&(A=1),m===!0&&(A=2),S===!0&&(A=3);let T=o.attributes.position.count*A,b=1;T>t.maxTextureSize&&(b=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let _=new Float32Array(T*b*4*f),p=new js(_,T,b,f);p.type=Cn,p.needsUpdate=!0;let g=A*4;for(let w=0;w<f;w++){let E=x[w],I=v[w],L=M[w],P=T*b*4*w;for(let F=0;F<E.count;F++){let N=F*g;u===!0&&(i.fromBufferAttribute(E,F),_[P+N+0]=i.x,_[P+N+1]=i.y,_[P+N+2]=i.z,_[P+N+3]=0),m===!0&&(i.fromBufferAttribute(I,F),_[P+N+4]=i.x,_[P+N+5]=i.y,_[P+N+6]=i.z,_[P+N+7]=0),S===!0&&(i.fromBufferAttribute(L,F),_[P+N+8]=i.x,_[P+N+9]=i.y,_[P+N+10]=i.z,_[P+N+11]=L.itemSize===4?i.w:1)}}d={count:f,texture:p,size:new Wt(T,b)},n.set(o,d),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let u=0;for(let S=0;S<c.length;S++)u+=c[S];let m=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Cg(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Ig={[Wl]:"LINEAR_TONE_MAPPING",[Xl]:"REINHARD_TONE_MAPPING",[ql]:"CINEON_TONE_MAPPING",[gr]:"ACES_FILMIC_TONE_MAPPING",[$l]:"AGX_TONE_MAPPING",[Zl]:"NEUTRAL_TONE_MAPPING",[Yl]:"CUSTOM_TONE_MAPPING"};function Pg(s,t,e,n,i,r){let a=new vn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new xe;h.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let f=new wa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ht(h,f),u=new fr(-1,1,1,-1,0,1),m=null,S=null,x=!1,v,M=null,A=[],T=!1;this.setSize=function(b,_){a.setSize(b,_),o!==null&&o.setSize(b,_),l!==null&&l.setSize(b,_);for(let p=0;p<A.length;p++){let g=A[p];g.setSize&&g.setSize(b,_)}},this.setEffects=function(b){A=b,T=A.length>0&&A[0].isRenderPass===!0;let _=a.width,p=a.height;A.length>0&&o===null&&(o=new vn(_,p,{type:zn,depthBuffer:!1,stencilBuffer:!1}),l=new vn(_,p,{type:zn,depthBuffer:!1,stencilBuffer:!1}));let g=i===!0&&A.some(y=>y.needsDepthTexture===!0);g!==(a.depthTexture!==null)&&(g===!0&&c===null&&(c=new ci(_,p),r===!0&&(c.format=di,c.type=ji)),a.dispose(),a.depthTexture=g?c:null,a.resolveDepthBuffer=g,a.storeMultisampledDepthBuffer=g);for(let y=0;y<A.length;y++){let w=A[y];w.setSize&&w.setSize(_,p),g&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(b,_){if(x||b.toneMapping===qn&&A.length===0)return!1;if(M=_,_!==null){let p=_.width,g=_.height;(a.width!==p||a.height!==g)&&this.setSize(p,g)}return T===!1&&b.setRenderTarget(a),v=b.toneMapping,b.toneMapping=qn,!0},this.hasRenderPass=function(){return T},this.end=function(b,_){b.toneMapping=v,x=!0;let p=a,g=o;for(let y=0;y<A.length;y++){let w=A[y];w.enabled!==!1&&(w.render(b,g,p,_),w.needsSwap!==!1&&(p=g,g=g===o?l:o))}if(m!==b.outputColorSpace||S!==b.toneMapping){m=b.outputColorSpace,S=b.toneMapping,f.defines={},se.getTransfer(m)===de&&(f.defines.SRGB_TRANSFER="");let y=Ig[S];y&&(f.defines[y]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=p.texture,b.setRenderTarget(M),b.render(d,u),M=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var id=new an,sd=new ci(1,1),rd=new rr(1),ad=new js,od=new ba,ld=new sr,Fu=[],Ou=[],Bu=new Float32Array(16),zu=new Float32Array(9),ku=new Float32Array(4);function Fs(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Fu[i];if(r===void 0&&(r=new Float32Array(i),Fu[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Fe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Oe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Do(s,t){let e=Ou[t];e===void 0&&(e=new Int32Array(t),Ou[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Lg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Dg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;s.uniform2fv(this.addr,t),Oe(e,t)}}function Ng(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;s.uniform3fv(this.addr,t),Oe(e,t)}}function Ug(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;s.uniform4fv(this.addr,t),Oe(e,t)}}function Fg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;ku.set(n),s.uniformMatrix2fv(this.addr,!1,ku),Oe(e,n)}}function Og(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;zu.set(n),s.uniformMatrix3fv(this.addr,!1,zu),Oe(e,n)}}function Bg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Bu.set(n),s.uniformMatrix4fv(this.addr,!1,Bu),Oe(e,n)}}function zg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function kg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;s.uniform2iv(this.addr,t),Oe(e,t)}}function Hg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;s.uniform3iv(this.addr,t),Oe(e,t)}}function Gg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;s.uniform4iv(this.addr,t),Oe(e,t)}}function Vg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Wg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;s.uniform2uiv(this.addr,t),Oe(e,t)}}function Xg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;s.uniform3uiv(this.addr,t),Oe(e,t)}}function qg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;s.uniform4uiv(this.addr,t),Oe(e,t)}}function No(s){return s.version===0&&(s.compareFunction=rc,s.needsUpdate=!0),s}function Yg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=No(sd):r=id,e.setTexture2D(t||r,i)}function $g(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||od,i)}function Zg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=No(rd):r=ld,e.setTextureCube(t||r,i)}function Jg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ad,i)}function Kg(s){switch(s){case 5126:return Lg;case 35664:return Dg;case 35665:return Ng;case 35666:return Ug;case 35674:return Fg;case 35675:return Og;case 35676:return Bg;case 5124:case 35670:return zg;case 35667:case 35671:return kg;case 35668:case 35672:return Hg;case 35669:case 35673:return Gg;case 5125:return Vg;case 36294:return Wg;case 36295:return Xg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return $g;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return Jg}}function jg(s,t){s.uniform1fv(this.addr,t)}function Qg(s,t){let e=Fs(t,this.size,2);s.uniform2fv(this.addr,e)}function tx(s,t){let e=Fs(t,this.size,3);s.uniform3fv(this.addr,e)}function ex(s,t){let e=Fs(t,this.size,4);s.uniform4fv(this.addr,e)}function nx(s,t){let e=Fs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function ix(s,t){let e=Fs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function sx(s,t){let e=Fs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function rx(s,t){s.uniform1iv(this.addr,t)}function ax(s,t){s.uniform2iv(this.addr,t)}function ox(s,t){s.uniform3iv(this.addr,t)}function lx(s,t){s.uniform4iv(this.addr,t)}function cx(s,t){s.uniform1uiv(this.addr,t)}function hx(s,t){s.uniform2uiv(this.addr,t)}function ux(s,t){s.uniform3uiv(this.addr,t)}function dx(s,t){s.uniform4uiv(this.addr,t)}function fx(s,t,e){let n=this.cache,i=t.length,r=Do(e,i);Fe(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=No(sd):a=id;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function px(s,t,e){let n=this.cache,i=t.length,r=Do(e,i);Fe(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||od,r[a])}function mx(s,t,e){let n=this.cache,i=t.length,r=Do(e,i);Fe(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=No(rd):a=ld;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function gx(s,t,e){let n=this.cache,i=t.length,r=Do(e,i);Fe(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||ad,r[a])}function xx(s){switch(s){case 5126:return jg;case 35664:return Qg;case 35665:return tx;case 35666:return ex;case 35674:return nx;case 35675:return ix;case 35676:return sx;case 5124:case 35670:return rx;case 35667:case 35671:return ax;case 35668:case 35672:return ox;case 35669:case 35673:return lx;case 5125:return cx;case 36294:return hx;case 36295:return ux;case 36296:return dx;case 35678:case 36198:case 36298:case 36306:case 35682:return fx;case 35679:case 36299:case 36307:return px;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}var Mc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Kg(e.type)}},bc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xx(e.type)}},Sc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},_c=/(\w+)(\])?(\[|\.)?/g;function Hu(s,t){s.seq.push(t),s.map[t.id]=t}function vx(s,t,e){let n=s.name,i=n.length;for(_c.lastIndex=0;;){let r=_c.exec(n),a=_c.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Hu(e,c===void 0?new Mc(o,s,t):new bc(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new Sc(o),Hu(e,f)),e=f}}}var Us=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);vx(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Gu(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var _x=37297,yx=0;function Mx(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Vu=new Gt;function bx(s){se._getMatrix(Vu,se.workingColorSpace,s);let t=`mat3( ${Vu.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(s)){case Js:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Wu(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Mx(s.getShaderSource(t),o)}else return r}function Sx(s,t){let e=bx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Tx={[Wl]:"Linear",[Xl]:"Reinhard",[ql]:"Cineon",[gr]:"ACESFilmic",[$l]:"AgX",[Zl]:"Neutral",[Yl]:"Custom"};function wx(s,t){let e=Tx[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Io=new z;function Ex(){se.getLuminanceCoefficients(Io);let s=Io.x.toFixed(4),t=Io.y.toFixed(4),e=Io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ax(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function Rx(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Cx(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Rr(s){return s!==""}function Xu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function qu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ix=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tc(s){return s.replace(Ix,Px)}function Px(s,t){let e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Tc(e)}var Lx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yu(s){return s.replace(Lx,Dx)}function Dx(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function $u(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Nx={[$i]:"SHADOWMAP_TYPE_PCF",[Ls]:"SHADOWMAP_TYPE_VSM"};function Ux(s){return Nx[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Fx={[Ds]:"ENVMAP_MODE_REFRACTION"};function Ox(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Fx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Bx={[Ha]:"ENVMAP_BLENDING_MULTIPLY",[uu]:"ENVMAP_BLENDING_MIX",[du]:"ENVMAP_BLENDING_ADD"};function zx(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Bx[s.combine]||"ENVMAP_BLENDING_NONE"}function kx(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Ux(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ox(e),f=zx(e),d=Ax(e),u=Rx(r),m=i.createProgram(),S,x,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Rr).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Rr).join(`
`),x.length>0&&(x+=`
`)):(S=[$u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),x=[$u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qn?"#define TONE_MAPPING":"",e.toneMapping!==qn?Qt.tonemapping_pars_fragment:"",e.toneMapping!==qn?wx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Sx("linearToOutputTexel",e.outputColorSpace),Ex(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rr).join(`
`)),a=Tc(a),a=Xu(a,e),a=qu(a,e),o=Tc(o),o=Xu(o,e),o=qu(o,e),a=Yu(a),o=Yu(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",e.glslVersion===ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=v+S+a,A=v+x+o,T=Gu(i,i.VERTEX_SHADER,M),b=Gu(i,i.FRAGMENT_SHADER,A);i.attachShader(m,T),i.attachShader(m,b),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function _(w){if(s.debug.checkShaderErrors){let E=i.getProgramInfoLog(m)||"",I=i.getShaderInfoLog(T)||"",L=i.getShaderInfoLog(b)||"",P=E.trim(),F=I.trim(),N=L.trim(),O=!0,tt=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,T,b);else{let q=Wu(i,T,"vertex"),X=Wu(i,b,"fragment");Ht("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+P+`
`+q+`
`+X)}else P!==""?kt("WebGLProgram: Program Info Log:",P):(F===""||N==="")&&(tt=!1);tt&&(w.diagnostics={runnable:O,programLog:P,vertexShader:{log:F,prefix:S},fragmentShader:{log:N,prefix:x}})}i.deleteShader(T),i.deleteShader(b),p=new Us(i,m),g=Cx(i,m)}let p;this.getUniforms=function(){return p===void 0&&_(this),p};let g;this.getAttributes=function(){return g===void 0&&_(this),g};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(m,_x)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=b,this}var Hx=0,wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ec(t),e.set(t,n)),n}},Ec=class{constructor(t){this.id=Hx++,this.code=t,this.usedTimes=0}};function Gx(s){return s===Li||s===br||s===Sr}function Vx(s,t,e,n,i,r){let a=new Qs,o=new wc,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,g,y,w,E,I){let L=w.fog,P=E.geometry,F=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?w.environment:null,N=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,O=t.get(p.envMap||F,N),tt=d[p.type],q=n.precision;p.precision!==null&&(q=n.getMaxPrecision(p.precision),q!==p.precision&&kt("WebGLProgram.getParameters:",p.precision,"not supported, using",q,"instead."));let X=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,K=X!==void 0?X.length:0,ot=0;P.morphAttributes.position!==void 0&&(ot=1),P.morphAttributes.normal!==void 0&&(ot=2),P.morphAttributes.color!==void 0&&(ot=3);let dt,J,k,W;if(tt){let Tt=$n[tt];dt=Tt.vertexShader,J=Tt.fragmentShader}else{dt=p.vertexShader,J=p.fragmentShader;let Tt=o.getVertexShaderStage(p),pe=o.getFragmentShaderStage(p);o.update(p,Tt,pe),k=Tt.id,W=pe.id}let G=s.getRenderTarget(),H=s.state.buffers.depth.getReversed(),j=E.isInstancedMesh===!0,ft=E.isBatchedMesh===!0,lt=!!p.map,yt=!!p.matcap,Ft=!!O,Nt=Ft&&O.isPMREMTexture===!0,It=!!p.aoMap,ce=!!p.lightMap,me=!!p.bumpMap&&p.wireframe===!1,_e=!!p.normalMap,pn=!!p.displacementMap,Ie=!!p.emissiveMap,$e=!!p.metalnessMap,Ve=!!p.roughnessMap,Sn=p.anisotropy>0,V=p.clearcoat>0,Tn=p.diffuseRoughness>0,Se=p.dispersion>0,Te=p.retroreflectivity>0,St=p.iridescence>0,Ne=p.sheen>0,zt=p.transmission>0,Vt=Sn&&!!p.anisotropyMap,D=V&&!!p.clearcoatMap,R=V&&!!p.clearcoatNormalMap,$=V&&!!p.clearcoatRoughnessMap,ct=Tn&&!!p.diffuseRoughnessMap,at=St&&!!p.iridescenceMap,mt=St&&!!p.iridescenceThicknessMap,Mt=Ne&&!!p.sheenColorMap,it=Ne&&!!p.sheenRoughnessMap,st=!!p.specularMap,xt=!!p.specularColorMap,U=!!p.specularIntensityMap,rt=zt&&!!p.transmissionMap,et=zt&&!!p.thicknessMap,vt=!!p.gradientMap,pt=!!p.alphaMap,gt=p.alphaTest>0,Dt=!!p.alphaHash,jt=!!p.extensions,ut=qn;p.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(ut=s.toneMapping);let Ut=Nt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Kt={shaderID:tt,shaderType:p.type,shaderName:p.name,vertexShader:dt,fragmentShader:J,defines:p.defines,customVertexShaderID:k,customFragmentShaderID:W,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:q,batching:ft,batchingColor:ft&&E._colorsTexture!==null,instancing:j,instancingColor:j&&E.instanceColor!==null,instancingMorph:j&&E.morphTexture!==null,outputColorSpace:G===null?s.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:se.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:lt,matcap:yt,envMap:Ft,envMapMode:Ft&&O.mapping,envMapPMREM:Nt,envMapMaxLod:Nt?Ut.length-1:null,envMapSize:Nt?Ut[0].width:null,aoMap:It,lightMap:ce,bumpMap:me,normalMap:_e,displacementMap:pn,emissiveMap:Ie,normalMapObjectSpace:_e&&p.normalMapType===mu,normalMapTangentSpace:_e&&p.normalMapType===Tr,packedNormalMap:_e&&p.normalMapType===Tr&&Gx(p.normalMap.format),metalnessMap:$e,roughnessMap:Ve,anisotropy:Sn,anisotropyMap:Vt,clearcoat:V,clearcoatMap:D,clearcoatNormalMap:R,clearcoatRoughnessMap:$,diffuseRoughness:Tn,diffuseRoughnessMap:ct,dispersion:Se,retroreflection:Te,iridescence:St,iridescenceMap:at,iridescenceThicknessMap:mt,sheen:Ne,sheenColorMap:Mt,sheenRoughnessMap:it,specularMap:st,specularColorMap:xt,specularIntensityMap:U,transmission:zt,transmissionMap:rt,thicknessMap:et,gradientMap:vt,opaque:p.transparent===!1&&p.blending===Pi&&p.alphaToCoverage===!1,alphaMap:pt,alphaTest:gt,alphaHash:Dt,combine:p.combine,mapUv:lt&&u(p.map.channel),aoMapUv:It&&u(p.aoMap.channel),lightMapUv:ce&&u(p.lightMap.channel),bumpMapUv:me&&u(p.bumpMap.channel),normalMapUv:_e&&u(p.normalMap.channel),displacementMapUv:pn&&u(p.displacementMap.channel),emissiveMapUv:Ie&&u(p.emissiveMap.channel),metalnessMapUv:$e&&u(p.metalnessMap.channel),roughnessMapUv:Ve&&u(p.roughnessMap.channel),anisotropyMapUv:Vt&&u(p.anisotropyMap.channel),clearcoatMapUv:D&&u(p.clearcoatMap.channel),clearcoatNormalMapUv:R&&u(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&u(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&u(p.diffuseRoughnessMap.channel),iridescenceMapUv:at&&u(p.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&u(p.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&u(p.sheenColorMap.channel),sheenRoughnessMapUv:it&&u(p.sheenRoughnessMap.channel),specularMapUv:st&&u(p.specularMap.channel),specularColorMapUv:xt&&u(p.specularColorMap.channel),specularIntensityMapUv:U&&u(p.specularIntensityMap.channel),transmissionMapUv:rt&&u(p.transmissionMap.channel),thicknessMapUv:et&&u(p.thicknessMap.channel),alphaMapUv:pt&&u(p.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(_e||Sn),vertexNormals:!!P.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!P.attributes.uv&&(lt||pt),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||P.attributes.normal===void 0&&_e===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:H,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:ot,numSunLights:g.sun.length,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numSunLightShadows:g.sunShadowMap.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numLightProbeGrids:I.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:s.shadowMap.enabled&&y.length>0,shadowMapType:s.shadowMap.type,toneMapping:ut,decodeVideoTexture:lt&&p.map.isVideoTexture===!0&&se.getTransfer(p.map.colorSpace)===de,decodeVideoTextureEmissive:Ie&&p.emissiveMap.isVideoTexture===!0&&se.getTransfer(p.emissiveMap.colorSpace)===de,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Re,flipSided:p.side===qe,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:jt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&p.extensions.multiDraw===!0||ft)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt}function S(p){let g=[];if(p.shaderID?g.push(p.shaderID):(g.push(p.customVertexShaderID),g.push(p.customFragmentShaderID)),p.defines!==void 0)for(let y in p.defines)g.push(y),g.push(p.defines[y]);return p.isRawShaderMaterial===!1&&(x(g,p),v(g,p),g.push(s.outputColorSpace)),g.push(p.customProgramCacheKey),g.join()}function x(p,g){p.push(g.precision),p.push(g.outputColorSpace),p.push(g.envMapMode),p.push(g.envMapPMREM),p.push(g.envMapMaxLod),p.push(g.envMapSize),p.push(g.mapUv),p.push(g.alphaMapUv),p.push(g.lightMapUv),p.push(g.aoMapUv),p.push(g.bumpMapUv),p.push(g.normalMapUv),p.push(g.displacementMapUv),p.push(g.emissiveMapUv),p.push(g.metalnessMapUv),p.push(g.roughnessMapUv),p.push(g.anisotropyMapUv),p.push(g.clearcoatMapUv),p.push(g.clearcoatNormalMapUv),p.push(g.clearcoatRoughnessMapUv),p.push(g.diffuseRoughnessMapUv),p.push(g.iridescenceMapUv),p.push(g.iridescenceThicknessMapUv),p.push(g.sheenColorMapUv),p.push(g.sheenRoughnessMapUv),p.push(g.specularMapUv),p.push(g.specularColorMapUv),p.push(g.specularIntensityMapUv),p.push(g.transmissionMapUv),p.push(g.thicknessMapUv),p.push(g.combine),p.push(g.fogExp2),p.push(g.sizeAttenuation),p.push(g.morphTargetsCount),p.push(g.numSunLights),p.push(g.numDirLights),p.push(g.numPointLights),p.push(g.numSpotLights),p.push(g.numSpotLightMaps),p.push(g.numHemiLights),p.push(g.numRectAreaLights),p.push(g.numSunLightShadows),p.push(g.numDirLightShadows),p.push(g.numPointLightShadows),p.push(g.numSpotLightShadows),p.push(g.numSpotLightShadowsWithMaps),p.push(g.numLightProbes),p.push(g.numLightProbeGrids),p.push(g.shadowMapType),p.push(g.toneMapping),p.push(g.numClippingPlanes),p.push(g.numClipIntersection),p.push(g.depthPacking)}function v(p,g){a.disableAll(),g.instancing&&a.enable(0),g.instancingColor&&a.enable(1),g.instancingMorph&&a.enable(2),g.matcap&&a.enable(3),g.envMap&&a.enable(4),g.normalMapObjectSpace&&a.enable(5),g.normalMapTangentSpace&&a.enable(6),g.clearcoat&&a.enable(7),g.iridescence&&a.enable(8),g.alphaTest&&a.enable(9),g.vertexColors&&a.enable(10),g.vertexAlphas&&a.enable(11),g.vertexUv1s&&a.enable(12),g.vertexUv2s&&a.enable(13),g.vertexUv3s&&a.enable(14),g.vertexTangents&&a.enable(15),g.anisotropy&&a.enable(16),g.alphaHash&&a.enable(17),g.batching&&a.enable(18),g.dispersion&&a.enable(19),g.retroreflection&&a.enable(24),g.diffuseRoughness&&a.enable(25),g.batchingColor&&a.enable(20),g.gradientMap&&a.enable(21),g.packedNormalMap&&a.enable(22),g.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),g.fog&&a.enable(0),g.useFog&&a.enable(1),g.flatShading&&a.enable(2),g.logarithmicDepthBuffer&&a.enable(3),g.reversedDepthBuffer&&a.enable(4),g.skinning&&a.enable(5),g.morphTargets&&a.enable(6),g.morphNormals&&a.enable(7),g.morphColors&&a.enable(8),g.premultipliedAlpha&&a.enable(9),g.shadowMapEnabled&&a.enable(10),g.doubleSided&&a.enable(11),g.flipSided&&a.enable(12),g.useDepthPacking&&a.enable(13),g.dithering&&a.enable(14),g.transmission&&a.enable(15),g.sheen&&a.enable(16),g.opaque&&a.enable(17),g.pointsUvs&&a.enable(18),g.decodeVideoTexture&&a.enable(19),g.decodeVideoTextureEmissive&&a.enable(20),g.alphaToCoverage&&a.enable(21),g.numLightProbeGrids>0&&a.enable(22),g.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function M(p){let g=d[p.type],y;if(g){let w=$n[g];y=Cu.clone(w.uniforms)}else y=p.uniforms;return y}function A(p,g){let y=h.get(g);return y!==void 0?++y.usedTimes:(y=new kx(s,g,p,i),c.push(y),h.set(g,y)),y}function T(p){if(--p.usedTimes===0){let g=c.indexOf(p);c[g]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function b(p){o.remove(p)}function _(){o.dispose()}return{getParameters:m,getProgramCacheKey:S,getUniforms:M,acquireProgram:A,releaseProgram:T,releaseShaderCache:b,programs:c,dispose:_}}function Wx(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Xx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Zu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ju(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,m,S,x,v){let M=s[t];return M===void 0?(M={id:d.id,object:d,geometry:u,material:m,materialVariant:a(d),groupOrder:S,renderOrder:d.renderOrder,z:x,group:v},s[t]=M):(M.id=d.id,M.object=d,M.geometry=u,M.material=m,M.materialVariant=a(d),M.groupOrder=S,M.renderOrder=d.renderOrder,M.z=x,M.group=v),t++,M}function l(d,u,m,S,x,v,M){M.reversedDepth===!0&&(x=-x);let A=o(d,u,m,S,x,v);m.transmission>0?n.push(A):m.transparent===!0?i.push(A):e.push(A)}function c(d,u,m,S,x,v){let M=o(d,u,m,S,x,v);m.transmission>0?n.unshift(M):m.transparent===!0?i.unshift(M):e.unshift(M)}function h(d,u){e.length>1&&e.sort(d||Xx),n.length>1&&n.sort(u||Zu),i.length>1&&i.sort(u||Zu)}function f(){for(let d=t,u=s.length;d<u;d++){let m=s[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:h}}function qx(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Ju,s.set(n,[a])):i>=r.length?(a=new Ju,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Yx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new Ot};break;case"SpotLight":e={position:new z,direction:new z,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new z,halfWidth:new z,halfHeight:new z};break}return s[t.id]=e,e}}}function $x(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Zx=0;function Jx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Kx(s){let t=new Yx,e=$x(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let i=new z,r=new Jt,a=new Jt;function o(c){let h=0,f=0,d=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let u=0,m=0,S=0,x=0,v=0,M=0,A=0,T=0,b=0,_=0,p=0,g=0,y=0,w=0;c.sort(Jx);for(let I=0,L=c.length;I<L;I++){let P=c[I],F=P.color,N=P.intensity,O=P.distance,tt=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Li?tt=P.shadow.map.texture:tt=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=F.r*N,f+=F.g*N,d+=F.b*N;else if(P.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(P.sh.coefficients[q],N);w++}else if(P.isSunLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,K=e.get(P);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[m]=K,n.sunShadowMap[m]=tt;let ot=X.getViewportCount();for(let dt=0;dt<ot;dt++)n.sunShadowMatrix[S+dt]=X.getMatrix(dt),n.sunShadowCascade[S+dt]=X._cascadeData[dt];S+=ot,m++}n.sun[u]=q,u++}else if(P.isDirectionalLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,K=e.get(P);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,n.directionalShadow[x]=K,n.directionalShadowMap[x]=tt,n.directionalShadowMatrix[x]=P.shadow.matrix,b++}n.directional[x]=q,x++}else if(P.isSpotLight){let q=t.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(F).multiplyScalar(N),q.distance=O,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[M]=q;let X=P.shadow;if(P.map&&(n.spotLightMap[g]=P.map,g++,X.updateMatrices(P),P.castShadow&&y++),n.spotLightMatrix[M]=X.matrix,P.castShadow){let K=e.get(P);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,n.spotShadow[M]=K,n.spotShadowMap[M]=tt,p++}M++}else if(P.isRectAreaLight){let q=t.get(P);q.color.copy(F).multiplyScalar(N),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[A]=q,A++}else if(P.isPointLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){let X=P.shadow,K=e.get(P);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,K.shadowCameraNear=X.camera.near,K.shadowCameraFar=X.camera.far,n.pointShadow[v]=K,n.pointShadowMap[v]=tt,n.pointShadowMatrix[v]=P.shadow.matrix,_++}n.point[v]=q,v++}else if(P.isHemisphereLight){let q=t.get(P);q.skyColor.copy(P.color).multiplyScalar(N),q.groundColor.copy(P.groundColor).multiplyScalar(N),n.hemi[T]=q,T++}}A>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let E=n.hash;(E.sunLength!==u||E.directionalLength!==x||E.pointLength!==v||E.spotLength!==M||E.rectAreaLength!==A||E.hemiLength!==T||E.numSunShadows!==m||E.numDirectionalShadows!==b||E.numPointShadows!==_||E.numSpotShadows!==p||E.numSpotMaps!==g||E.numLightProbes!==w)&&(n.sun.length=u,n.directional.length=x,n.spot.length=M,n.rectArea.length=A,n.point.length=v,n.hemi.length=T,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+g-y,n.spotLightMap.length=g,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=w,E.sunLength=u,E.directionalLength=x,E.pointLength=v,E.spotLength=M,E.rectAreaLength=A,E.hemiLength=T,E.numSunShadows=m,E.numDirectionalShadows=b,E.numPointShadows=_,E.numSpotShadows=p,E.numSpotMaps=g,E.numLightProbes=w,n.version=Zx++)}function l(c,h){let f=0,d=0,u=0,m=0,S=0,x=0,v=h.matrixWorldInverse;for(let M=0,A=c.length;M<A;M++){let T=c[M];if(T.isSunLight){let b=n.sun[f];b.direction.setFromMatrixPosition(T.matrixWorld),b.direction.transformDirection(v),f++}else if(T.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(v),d++}else if(T.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(v),b.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(v),m++}else if(T.isRectAreaLight){let b=n.rectArea[S];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(v),a.identity(),r.copy(T.matrixWorld),r.premultiply(v),a.extractRotation(r),b.halfWidth.set(T.width*.5,0,0),b.halfHeight.set(0,T.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),S++}else if(T.isPointLight){let b=n.point[u];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(v),u++}else if(T.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(T.matrixWorld),b.direction.transformDirection(v),x++}}}return{setup:o,setupView:l,state:n}}function Ku(s){let t=new Kx(s),e=[],n=[],i=[];function r(f){h.camera=f,e.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),i.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function jx(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Ku(s),t.set(i,[o])):r>=a.length?(o=new Ku(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ev=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],nv=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],ju=new Jt,Ar=new z,yc=new z;function iv(s,t,e){let n=new wi,i=new Wt,r=new Wt,a=new we,o=new Ea,l=new Aa,c={},h=e.maxTextureSize,f={[Ii]:qe,[qe]:Ii,[Re]:Re},d=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:Qx,fragmentShader:tv}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new xe;m.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new ht(m,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$i;let v=this.type;this.render=function(_,p,g){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||_.length===0)return;this.type===qh&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$i);let y=s.getRenderTarget(),w=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),I=s.state;I.setBlending(Zi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let L=v!==this.type;L&&p.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(F=>F.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,F=_.length;P<F;P++){let N=_[P],O=N.shadow;if(O===void 0){kt("WebGLShadowMap:",N,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let tt=O.getFrameExtents();i.multiply(tt),r.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/tt.x),i.x=r.x*tt.x,O.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/tt.y),i.y=r.y*tt.y,O.mapSize.y=r.y));let q=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=q,O.map===null||L===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Ls){if(N.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new vn(i.x,i.y,{format:Li,type:zn,minFilter:rn,magFilter:rn,generateMipmaps:!1}),O.map.texture.name=N.name+".shadowMap",O.map.depthTexture=new ci(i.x,i.y,Cn),O.map.depthTexture.name=N.name+".shadowMapDepth",O.map.depthTexture.format=li,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=He,O.map.depthTexture.magFilter=He}else N.isPointLight?(O.map=new Cr(i.x),O.map.depthTexture=new rr(i.x,Bn)):(O.map=new vn(i.x,i.y),O.map.depthTexture=new ci(i.x,i.y,Bn)),O.map.depthTexture.name=N.name+".shadowMap",O.map.depthTexture.format=li,this.type===$i?(O.map.depthTexture.compareFunction=q?sc:ic,O.map.depthTexture.minFilter=rn,O.map.depthTexture.magFilter=rn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=He,O.map.depthTexture.magFilter=He);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==i.x||O.map.height!==i.y)&&O.map.setSize(i.x,i.y);let X=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();N.isPointLight!==!0&&O.updateMatrices(N,g);let K=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:g.layers;for(let ot=0;ot<X;ot++){let dt=O.getCamera(ot);if(N.isPointLight){let J=O.camera,k=O.matrix,W=N.distance||J.far;W!==J.far&&(J.far=W,J.updateProjectionMatrix()),Ar.setFromMatrixPosition(N.matrixWorld),J.position.copy(Ar),yc.copy(J.position),yc.add(ev[ot]),J.up.copy(nv[ot]),J.lookAt(yc),J.updateMatrixWorld(),k.makeTranslation(-Ar.x,-Ar.y,-Ar.z),ju.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),O._frustum.setFromProjectionMatrix(ju,J.coordinateSystem,J.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,ot),s.clear();else{ot===0&&(s.setRenderTarget(O.map),s.clear());let J=O.getViewport(ot);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),I.viewport(a)}n=O.getFrustum(ot),T(p,g,dt,N,K,this.type)}O.isPointLightShadow!==!0&&this.type===Ls&&M(O,g),O.needsUpdate=!1}v=this.type,x.needsUpdate=!1,s.setRenderTarget(y,w,E)};function M(_,p){let g=t.update(S);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,u.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),_.mapPass===null?_.mapPass=new vn(i.x,i.y,{format:Li,type:zn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),d.uniforms.shadow_pass.value=_.map.depthTexture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,s.setRenderTarget(_.mapPass),s.clear(),s.renderBufferDirect(p,null,g,d,S,null),u.uniforms.shadow_pass.value=_.mapPass.texture,u.uniforms.resolution.value.set(_.map.width,_.map.height),u.uniforms.radius.value=_.radius,s.setRenderTarget(_.map),s.clear(),s.renderBufferDirect(p,null,g,u,S,null)}function A(_,p,g,y){let w=null,E=g.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(E!==void 0)w=E;else if(w=g.isPointLight===!0?l:o,s.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let I=w.uuid,L=p.uuid,P=c[I];P===void 0&&(P={},c[I]=P);let F=P[L];F===void 0&&(F=w.clone(),P[L]=F,p.addEventListener("dispose",b)),w=F}if(w.visible=p.visible,w.wireframe=p.wireframe,y===Ls?w.side=p.shadowSide!==null?p.shadowSide:p.side:w.side=p.shadowSide!==null?p.shadowSide:f[p.side],w.alphaMap=p.alphaMap,w.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,w.map=p.map,w.clipShadows=p.clipShadows,w.clippingPlanes=p.clippingPlanes,w.clipIntersection=p.clipIntersection,w.displacementMap=p.displacementMap,w.displacementScale=p.displacementScale,w.displacementBias=p.displacementBias,w.wireframeLinewidth=p.wireframeLinewidth,w.linewidth=p.linewidth,g.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let I=s.properties.get(w);I.light=g}return w}function T(_,p,g,y,w,E){if(_.visible===!1)return;if(_.layers.test(w)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&E===Ls)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,_.matrixWorld);let P=t.update(_),F=_.material;if(Array.isArray(F)){let N=P.groups;for(let O=0,tt=N.length;O<tt;O++){let q=N[O],X=F[q.materialIndex];if(X&&X.visible){let K=A(_,X,y,E);_.onBeforeShadow(s,_,p,g,P,K,q),s.renderBufferDirect(g,null,P,K,_,q),_.onAfterShadow(s,_,p,g,P,K,q)}}}else if(F.visible){let N=A(_,F,y,E);_.onBeforeShadow(s,_,p,g,P,N,null),s.renderBufferDirect(g,null,P,N,_,null),_.onAfterShadow(s,_,p,g,P,N,null)}}let L=_.children;for(let P=0,F=L.length;P<F;P++)T(L[P],p,g,y,w,E)}function b(_){_.target.removeEventListener("dispose",b);for(let g in c){let y=c[g],w=_.target.uuid;w in y&&(y[w].dispose(),delete y[w])}}}function sv(s,t){function e(){let U=!1,rt=new we,et=null,vt=new we(0,0,0,0);return{setMask:function(pt){et!==pt&&!U&&(s.colorMask(pt,pt,pt,pt),et=pt)},setLocked:function(pt){U=pt},setClear:function(pt,gt,Dt,jt,ut){ut===!0&&(pt*=jt,gt*=jt,Dt*=jt),rt.set(pt,gt,Dt,jt),vt.equals(rt)===!1&&(s.clearColor(pt,gt,Dt,jt),vt.copy(rt))},reset:function(){U=!1,et=null,vt.set(-1,0,0,0)}}}function n(){let U=!1,rt=!1,et=null,vt=null,pt=null;return{setReversed:function(gt){if(rt!==gt){let Dt=t.get("EXT_clip_control");gt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),rt=gt;let jt=pt;pt=null,this.setClear(jt)}},getReversed:function(){return rt},setTest:function(gt){gt?H(s.DEPTH_TEST):j(s.DEPTH_TEST)},setMask:function(gt){et!==gt&&!U&&(s.depthMask(gt),et=gt)},setFunc:function(gt){if(rt&&(gt=Eu[gt]),vt!==gt){switch(gt){case ha:s.depthFunc(s.NEVER);break;case ua:s.depthFunc(s.ALWAYS);break;case da:s.depthFunc(s.LESS);break;case _s:s.depthFunc(s.LEQUAL);break;case fa:s.depthFunc(s.EQUAL);break;case pa:s.depthFunc(s.GEQUAL);break;case ma:s.depthFunc(s.GREATER);break;case ga:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}vt=gt}},setLocked:function(gt){U=gt},setClear:function(gt){pt!==gt&&(pt=gt,rt&&(gt=1-gt),s.clearDepth(gt))},reset:function(){U=!1,et=null,vt=null,pt=null,rt=!1}}}function i(){let U=!1,rt=null,et=null,vt=null,pt=null,gt=null,Dt=null,jt=null,ut=null;return{setTest:function(Ut){U||(Ut?H(s.STENCIL_TEST):j(s.STENCIL_TEST))},setMask:function(Ut){rt!==Ut&&!U&&(s.stencilMask(Ut),rt=Ut)},setFunc:function(Ut,Kt,Tt){(et!==Ut||vt!==Kt||pt!==Tt)&&(s.stencilFunc(Ut,Kt,Tt),et=Ut,vt=Kt,pt=Tt)},setOp:function(Ut,Kt,Tt){(gt!==Ut||Dt!==Kt||jt!==Tt)&&(s.stencilOp(Ut,Kt,Tt),gt=Ut,Dt=Kt,jt=Tt)},setLocked:function(Ut){U=Ut},setClear:function(Ut){ut!==Ut&&(s.clearStencil(Ut),ut=Ut)},reset:function(){U=!1,rt=null,et=null,vt=null,pt=null,gt=null,Dt=null,jt=null,ut=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,m=[],S=null,x=!1,v=null,M=null,A=null,T=null,b=null,_=null,p=null,g=new Ot(0,0,0),y=0,w=!1,E=null,I=null,L=null,P=null,F=null,N=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,tt=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(q)[1]),O=tt>=1):q.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),O=tt>=2);let X=null,K={},ot=s.getParameter(s.SCISSOR_BOX),dt=s.getParameter(s.VIEWPORT),J=new we().fromArray(ot),k=new we().fromArray(dt);function W(U,rt,et,vt){let pt=new Uint8Array(4),gt=s.createTexture();s.bindTexture(U,gt),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Dt=0;Dt<et;Dt++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(rt,0,s.RGBA,1,1,vt,0,s.RGBA,s.UNSIGNED_BYTE,pt):s.texImage2D(rt+Dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,pt);return gt}let G={};G[s.TEXTURE_2D]=W(s.TEXTURE_2D,s.TEXTURE_2D,1),G[s.TEXTURE_CUBE_MAP]=W(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[s.TEXTURE_2D_ARRAY]=W(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),G[s.TEXTURE_3D]=W(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),H(s.DEPTH_TEST),a.setFunc(_s),me(!1),_e(zl),H(s.CULL_FACE),It(Zi);function H(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function j(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function ft(U,rt){return d[U]!==rt?(s.bindFramebuffer(U,rt),d[U]=rt,U===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=rt),U===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=rt),!0):!1}function lt(U,rt){let et=m,vt=!1;if(U){et=u.get(rt),et===void 0&&(et=[],u.set(rt,et));let pt=U.textures;if(et.length!==pt.length||et[0]!==s.COLOR_ATTACHMENT0){for(let gt=0,Dt=pt.length;gt<Dt;gt++)et[gt]=s.COLOR_ATTACHMENT0+gt;et.length=pt.length,vt=!0}}else et[0]!==s.BACK&&(et[0]=s.BACK,vt=!0);vt&&s.drawBuffers(et)}function yt(U){return S!==U?(s.useProgram(U),S=U,!0):!1}let Ft={[Ji]:s.FUNC_ADD,[$h]:s.FUNC_SUBTRACT,[Zh]:s.FUNC_REVERSE_SUBTRACT};Ft[Jh]=s.MIN,Ft[Kh]=s.MAX;let Nt={[jh]:s.ZERO,[Qh]:s.ONE,[tu]:s.SRC_COLOR,[Gl]:s.SRC_ALPHA,[au]:s.SRC_ALPHA_SATURATE,[su]:s.DST_COLOR,[nu]:s.DST_ALPHA,[eu]:s.ONE_MINUS_SRC_COLOR,[Vl]:s.ONE_MINUS_SRC_ALPHA,[ru]:s.ONE_MINUS_DST_COLOR,[iu]:s.ONE_MINUS_DST_ALPHA,[ou]:s.CONSTANT_COLOR,[lu]:s.ONE_MINUS_CONSTANT_COLOR,[cu]:s.CONSTANT_ALPHA,[hu]:s.ONE_MINUS_CONSTANT_ALPHA};function It(U,rt,et,vt,pt,gt,Dt,jt,ut,Ut){if(U===Zi){x===!0&&(j(s.BLEND),x=!1);return}if(x===!1&&(H(s.BLEND),x=!0),U!==Yh){if(U!==v||Ut!==w){if((M!==Ji||b!==Ji)&&(s.blendEquation(s.FUNC_ADD),M=Ji,b=Ji),Ut)switch(U){case Pi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mr:s.blendFunc(s.ONE,s.ONE);break;case kl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Hl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ht("WebGLState: Invalid blending: ",U);break}else switch(U){case Pi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case kl:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hl:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",U);break}A=null,T=null,_=null,p=null,g.set(0,0,0),y=0,v=U,w=Ut}return}pt=pt||rt,gt=gt||et,Dt=Dt||vt,(rt!==M||pt!==b)&&(s.blendEquationSeparate(Ft[rt],Ft[pt]),M=rt,b=pt),(et!==A||vt!==T||gt!==_||Dt!==p)&&(s.blendFuncSeparate(Nt[et],Nt[vt],Nt[gt],Nt[Dt]),A=et,T=vt,_=gt,p=Dt),(jt.equals(g)===!1||ut!==y)&&(s.blendColor(jt.r,jt.g,jt.b,ut),g.copy(jt),y=ut),v=U,w=!1}function ce(U,rt){U.side===Re?j(s.CULL_FACE):H(s.CULL_FACE);let et=U.side===qe;rt&&(et=!et),me(et),U.blending===Pi&&U.transparent===!1?It(Zi):It(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let vt=U.stencilWrite;o.setTest(vt),vt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ie(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?H(s.SAMPLE_ALPHA_TO_COVERAGE):j(s.SAMPLE_ALPHA_TO_COVERAGE)}function me(U){E!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),E=U)}function _e(U){U!==Wh?(H(s.CULL_FACE),U!==I&&(U===zl?s.cullFace(s.BACK):U===Xh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):j(s.CULL_FACE),I=U}function pn(U){U!==L&&(O&&s.lineWidth(U),L=U)}function Ie(U,rt,et){U?(H(s.POLYGON_OFFSET_FILL),(P!==rt||F!==et)&&(P=rt,F=et,a.getReversed()&&(rt=-rt,et=-et),s.polygonOffset(rt,et))):j(s.POLYGON_OFFSET_FILL)}function $e(U){U?H(s.SCISSOR_TEST):j(s.SCISSOR_TEST)}function Ve(U){U===void 0&&(U=s.TEXTURE0+N-1),X!==U&&(s.activeTexture(U),X=U)}function Sn(U,rt,et){et===void 0&&(X===null?et=s.TEXTURE0+N-1:et=X);let vt=K[et];vt===void 0&&(vt={type:void 0,texture:void 0},K[et]=vt),(vt.type!==U||vt.texture!==rt)&&(X!==et&&(s.activeTexture(et),X=et),s.bindTexture(U,rt||G[U]),vt.type=U,vt.texture=rt)}function V(){let U=K[X];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Tn(){try{s.compressedTexImage2D(...arguments)}catch(U){Ht("WebGLState:",U)}}function Se(){try{s.compressedTexImage3D(...arguments)}catch(U){Ht("WebGLState:",U)}}function Te(){try{s.texSubImage2D(...arguments)}catch(U){Ht("WebGLState:",U)}}function St(){try{s.texSubImage3D(...arguments)}catch(U){Ht("WebGLState:",U)}}function Ne(){try{s.compressedTexSubImage2D(...arguments)}catch(U){Ht("WebGLState:",U)}}function zt(){try{s.compressedTexSubImage3D(...arguments)}catch(U){Ht("WebGLState:",U)}}function Vt(){try{s.texStorage2D(...arguments)}catch(U){Ht("WebGLState:",U)}}function D(){try{s.texStorage3D(...arguments)}catch(U){Ht("WebGLState:",U)}}function R(){try{s.texImage2D(...arguments)}catch(U){Ht("WebGLState:",U)}}function $(){try{s.texImage3D(...arguments)}catch(U){Ht("WebGLState:",U)}}function ct(U){return f[U]!==void 0?f[U]:s.getParameter(U)}function at(U,rt){f[U]!==rt&&(s.pixelStorei(U,rt),f[U]=rt)}function mt(U){J.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),J.copy(U))}function Mt(U){k.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),k.copy(U))}function it(U,rt){let et=c.get(rt);et===void 0&&(et=new WeakMap,c.set(rt,et));let vt=et.get(U);vt===void 0&&(vt=s.getUniformBlockIndex(rt,U.name),s.uniformBlockBinding(rt,vt,vt),et.set(U,vt))}function st(U,rt,et){let pt=c.get(rt).get(U);l[pt]!==et&&(s.bindBufferBase(s.UNIFORM_BUFFER,pt,et),l[pt]=et)}function xt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},X=null,K={},d={},l={},u=new WeakMap,m=[],S=null,x=!1,v=null,M=null,A=null,T=null,b=null,_=null,p=null,g=new Ot(0,0,0),y=0,w=!1,E=null,I=null,L=null,P=null,F=null,J.set(0,0,s.canvas.width,s.canvas.height),k.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:H,disable:j,bindFramebuffer:ft,drawBuffers:lt,useProgram:yt,setBlending:It,setMaterial:ce,setFlipSided:me,setCullFace:_e,setLineWidth:pn,setPolygonOffset:Ie,setScissorTest:$e,activeTexture:Ve,bindTexture:Sn,unbindTexture:V,compressedTexImage2D:Tn,compressedTexImage3D:Se,texImage2D:R,texImage3D:$,pixelStorei:at,getParameter:ct,updateUBOMapping:it,uniformBlockBinding:st,texStorage2D:Vt,texStorage3D:D,texSubImage2D:Te,texSubImage3D:St,compressedTexSubImage2D:Ne,compressedTexSubImage3D:zt,scissor:mt,viewport:Mt,reset:xt}}function rv(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Wt,h=new WeakMap,f=new Set,d,u=new WeakMap,m=new Set,S=new FinalizationRegistry(D=>m.delete(D)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(D,R){return x?new OffscreenCanvas(D,R):Ks("canvas")}function M(D,R,$){let ct=1,at=Vt(D);if((at.width>$||at.height>$)&&(ct=$/Math.max(at.width,at.height)),ct<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let mt=Math.floor(ct*at.width),Mt=Math.floor(ct*at.height);d===void 0&&(d=v(mt,Mt));let it=R?v(mt,Mt):d;return it.width=mt,it.height=Mt,it.getContext("2d").drawImage(D,0,0,mt,Mt),kt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+mt+"x"+Mt+")."),it}else return"data"in D&&kt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),D;return D}function A(D){return D.generateMipmaps}function T(D){s.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(D,R,$,ct,at,mt=!1){if(D!==null){if(s[D]!==void 0)return s[D];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Mt;ct&&(Mt=t.get("EXT_texture_norm16"),Mt||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=R;if(R===s.RED&&($===s.FLOAT&&(it=s.R32F),$===s.HALF_FLOAT&&(it=s.R16F),$===s.UNSIGNED_BYTE&&(it=s.R8),$===s.UNSIGNED_SHORT&&Mt&&(it=Mt.R16_EXT),$===s.SHORT&&Mt&&(it=Mt.R16_SNORM_EXT)),R===s.RED_INTEGER&&($===s.UNSIGNED_BYTE&&(it=s.R8UI),$===s.UNSIGNED_SHORT&&(it=s.R16UI),$===s.UNSIGNED_INT&&(it=s.R32UI),$===s.BYTE&&(it=s.R8I),$===s.SHORT&&(it=s.R16I),$===s.INT&&(it=s.R32I)),R===s.RG&&($===s.FLOAT&&(it=s.RG32F),$===s.HALF_FLOAT&&(it=s.RG16F),$===s.UNSIGNED_BYTE&&(it=s.RG8),$===s.UNSIGNED_SHORT&&Mt&&(it=Mt.RG16_EXT),$===s.SHORT&&Mt&&(it=Mt.RG16_SNORM_EXT)),R===s.RG_INTEGER&&($===s.UNSIGNED_BYTE&&(it=s.RG8UI),$===s.UNSIGNED_SHORT&&(it=s.RG16UI),$===s.UNSIGNED_INT&&(it=s.RG32UI),$===s.BYTE&&(it=s.RG8I),$===s.SHORT&&(it=s.RG16I),$===s.INT&&(it=s.RG32I)),R===s.RGB_INTEGER&&($===s.UNSIGNED_BYTE&&(it=s.RGB8UI),$===s.UNSIGNED_SHORT&&(it=s.RGB16UI),$===s.UNSIGNED_INT&&(it=s.RGB32UI),$===s.BYTE&&(it=s.RGB8I),$===s.SHORT&&(it=s.RGB16I),$===s.INT&&(it=s.RGB32I)),R===s.RGBA_INTEGER&&($===s.UNSIGNED_BYTE&&(it=s.RGBA8UI),$===s.UNSIGNED_SHORT&&(it=s.RGBA16UI),$===s.UNSIGNED_INT&&(it=s.RGBA32UI),$===s.BYTE&&(it=s.RGBA8I),$===s.SHORT&&(it=s.RGBA16I),$===s.INT&&(it=s.RGBA32I)),R===s.RGB&&($===s.UNSIGNED_SHORT&&Mt&&(it=Mt.RGB16_EXT),$===s.SHORT&&Mt&&(it=Mt.RGB16_SNORM_EXT),$===s.UNSIGNED_INT_5_9_9_9_REV&&(it=s.RGB9_E5),$===s.UNSIGNED_INT_10F_11F_11F_REV&&(it=s.R11F_G11F_B10F)),R===s.RGBA){let st=mt?Js:se.getTransfer(at);$===s.FLOAT&&(it=s.RGBA32F),$===s.HALF_FLOAT&&(it=s.RGBA16F),$===s.UNSIGNED_BYTE&&(it=st===de?s.SRGB8_ALPHA8:s.RGBA8),$===s.UNSIGNED_SHORT&&Mt&&(it=Mt.RGBA16_EXT),$===s.SHORT&&Mt&&(it=Mt.RGBA16_SNORM_EXT),$===s.UNSIGNED_SHORT_4_4_4_4&&(it=s.RGBA4),$===s.UNSIGNED_SHORT_5_5_5_1&&(it=s.RGB5_A1)}return(it===s.R16F||it===s.R32F||it===s.RG16F||it===s.RG32F||it===s.RGBA16F||it===s.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function p(D,R){let $;return D?R===null||R===Bn||R===ji?$=s.DEPTH24_STENCIL8:R===Cn?$=s.DEPTH32F_STENCIL8:R===Ns&&($=s.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Bn||R===ji?$=s.DEPTH_COMPONENT24:R===Cn?$=s.DEPTH_COMPONENT32F:R===Ns&&($=s.DEPTH_COMPONENT16),$}function g(D,R){return A(D)===!0||D.isFramebufferTexture&&D.minFilter!==He&&D.minFilter!==rn?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function y(D){let R=new WeakRef(D);n.get(D).__ref=R,m.add(R),S.register(D,R,R)}function w(D){let R=n.get(D).__ref;R!==void 0&&(m.delete(R),S.unregister(R))}function E(D){L(D.target)}function I(D){P(D.target)}function L(D){D.removeEventListener("dispose",E),w(D),N(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&f.delete(D)}function P(D){D.removeEventListener("dispose",I),w(D),tt(D)}function F(){for(let D of m){let R=D.deref();R!==void 0&&(R.isRenderTarget===!0?P(R):L(R))}m.clear(),f.clear()}function N(D){let R=n.get(D);if(R.__webglInit===void 0)return;let $=D.source,ct=u.get($);if(ct){let at=ct[R.__cacheKey];at.usedTimes--,at.usedTimes===0&&O(D),Object.keys(ct).length===0&&u.delete($)}n.remove(D)}function O(D){let R=n.get(D);s.deleteTexture(R.__webglTexture);let $=D.source,ct=u.get($);delete ct[R.__cacheKey],a.memory.textures--}function tt(D){let R=n.get(D);R.__depthDisposeCallback&&R.__depthDisposeCallback();let $=D.depthTexture;if($&&$.renderTarget===D&&L($),D.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(R.__webglFramebuffer[at]))for(let mt=0;mt<R.__webglFramebuffer[at].length;mt++)s.deleteFramebuffer(R.__webglFramebuffer[at][mt]);else s.deleteFramebuffer(R.__webglFramebuffer[at]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[at])}else{if(Array.isArray(R.__webglFramebuffer))for(let at=0;at<R.__webglFramebuffer.length;at++)s.deleteFramebuffer(R.__webglFramebuffer[at]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let at=0;at<R.__webglColorRenderbuffer.length;at++)R.__webglColorRenderbuffer[at]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[at]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let ct=D.textures;for(let at=0,mt=ct.length;at<mt;at++){let Mt=n.get(ct[at]);Mt.__webglTexture&&(s.deleteTexture(Mt.__webglTexture),a.memory.textures--),n.remove(ct[at])}n.remove(D)}let q=0;function X(){q=0}function K(){return q}function ot(D){q=D}function dt(){let D=q;return D>=i.maxTextures&&kt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+i.maxTextures),q+=1,D}function J(D){let R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.mipmapsAutoUpdate),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function k(D,R){let $=n.get(D);if(D.isVideoTexture&&Ne(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&$.__version!==D.version){let ct=D.image;if(ct===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{ce($,D,R);return}}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,$.__webglTexture,s.TEXTURE0+R)}function W(D,R){let $=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){ce($,D,R);return}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,$.__webglTexture,s.TEXTURE0+R)}function G(D,R){let $=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){ce($,D,R);return}e.bindTexture(s.TEXTURE_3D,$.__webglTexture,s.TEXTURE0+R)}function H(D,R){let $=n.get(D);if(D.version>0&&$.__version!==D.version){me($,D,R);return}e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture,s.TEXTURE0+R)}let j={[xn]:s.REPEAT,[Gn]:s.CLAMP_TO_EDGE,[xa]:s.MIRRORED_REPEAT},ft={[He]:s.NEAREST,[fu]:s.NEAREST_MIPMAP_NEAREST,[xr]:s.NEAREST_MIPMAP_LINEAR,[rn]:s.LINEAR,[Wa]:s.LINEAR_MIPMAP_NEAREST,[ui]:s.LINEAR_MIPMAP_LINEAR},lt={[xu]:s.NEVER,[rc]:s.ALWAYS,[vu]:s.LESS,[ic]:s.LEQUAL,[_u]:s.EQUAL,[sc]:s.GEQUAL,[yu]:s.GREATER,[Mu]:s.NOTEQUAL};function yt(D,R){if(R.type===Cn&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===rn||R.magFilter===Wa||R.magFilter===xr||R.magFilter===ui||R.minFilter===rn||R.minFilter===Wa||R.minFilter===xr||R.minFilter===ui)&&kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,j[R.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,j[R.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,j[R.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,ft[R.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,ft[R.minFilter]),R.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,lt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===He||R.minFilter!==xr&&R.minFilter!==ui||R.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");s.texParameterf(D,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Ft(D,R){let $=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",E),y(R));let ct=R.source,at=u.get(ct);at===void 0&&(at={},u.set(ct,at));let mt=J(R);if(mt!==D.__cacheKey){at[mt]===void 0&&(at[mt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,$=!0),at[mt].usedTimes++;let Mt=at[D.__cacheKey];Mt!==void 0&&(at[D.__cacheKey].usedTimes--,Mt.usedTimes===0&&O(R)),D.__cacheKey=mt,D.__webglTexture=at[mt].texture}return $}function Nt(D,R,$){return Math.floor(Math.floor(D/$)/R)}function It(D,R,$,ct){let mt=D.updateRanges;if(mt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,$,ct,R.data);else{mt.sort((U,rt)=>U.start-rt.start);let Mt=0;for(let U=1;U<mt.length;U++){let rt=mt[Mt],et=mt[U],vt=rt.start+rt.count,pt=Nt(et.start,R.width,4),gt=Nt(rt.start,R.width,4);et.start<=vt+1&&pt===gt&&Nt(et.start+et.count-1,R.width,4)===pt?rt.count=Math.max(rt.count,et.start+et.count-rt.start):(++Mt,mt[Mt]=et)}mt.length=Mt+1;let it=e.getParameter(s.UNPACK_ROW_LENGTH),st=e.getParameter(s.UNPACK_SKIP_PIXELS),xt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let U=0,rt=mt.length;U<rt;U++){let et=mt[U],vt=Math.floor(et.start/4),pt=Math.ceil(et.count/4),gt=vt%R.width,Dt=Math.floor(vt/R.width),jt=pt,ut=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(s.TEXTURE_2D,0,gt,Dt,jt,ut,$,ct,R.data)}D.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,it),e.pixelStorei(s.UNPACK_SKIP_PIXELS,st),e.pixelStorei(s.UNPACK_SKIP_ROWS,xt)}}function ce(D,R,$){let ct=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ct=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ct=s.TEXTURE_3D);let at=Ft(D,R),mt=R.source;e.bindTexture(ct,D.__webglTexture,s.TEXTURE0+$);let Mt=n.get(mt);if(mt.version!==Mt.__version||at===!0){if(e.activeTexture(s.TEXTURE0+$),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let ut=se.getPrimaries(se.workingColorSpace),Ut=R.colorSpace===fi?null:se.getPrimaries(R.colorSpace),Kt=R.colorSpace===fi||ut===Ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt)}e.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment);let st=M(R.image,!1,i.maxTextureSize);st=zt(R,st);let xt=r.convert(R.format,R.colorSpace),U=r.convert(R.type),rt=_(R.internalFormat,xt,U,R.normalized,R.colorSpace,R.isVideoTexture);yt(ct,R);let et,vt=R.mipmaps,pt=R.isVideoTexture!==!0,gt=Mt.__version===void 0||at===!0,Dt=mt.dataReady,jt=g(R,st);if(R.isDepthTexture)rt=p(R.format===di,R.type),gt&&(pt?e.texStorage2D(s.TEXTURE_2D,1,rt,st.width,st.height):e.texImage2D(s.TEXTURE_2D,0,rt,st.width,st.height,0,xt,U,null));else if(R.isDataTexture)if(vt.length>0){pt&&gt&&e.texStorage2D(s.TEXTURE_2D,jt,rt,vt[0].width,vt[0].height);for(let ut=0,Ut=vt.length;ut<Ut;ut++)et=vt[ut],pt?Dt&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,et.width,et.height,xt,U,et.data):e.texImage2D(s.TEXTURE_2D,ut,rt,et.width,et.height,0,xt,U,et.data);R.generateMipmaps=!1}else pt?(gt&&e.texStorage2D(s.TEXTURE_2D,jt,rt,st.width,st.height),Dt&&It(R,st,xt,U)):e.texImage2D(s.TEXTURE_2D,0,rt,st.width,st.height,0,xt,U,st.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){pt&&gt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,jt,rt,vt[0].width,vt[0].height,st.depth);for(let ut=0,Ut=vt.length;ut<Ut;ut++)if(et=vt[ut],R.format!==kn)if(xt!==null)if(pt){if(Dt)if(R.layerUpdates.size>0){let Kt=fc(et.width,et.height,R.format,R.type);for(let Tt of R.layerUpdates){let pe=et.data.subarray(Tt*Kt/et.data.BYTES_PER_ELEMENT,(Tt+1)*Kt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,Tt,et.width,et.height,1,xt,pe)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,et.width,et.height,st.depth,xt,et.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ut,rt,et.width,et.height,st.depth,0,et.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?Dt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,et.width,et.height,st.depth,xt,U,et.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ut,rt,et.width,et.height,st.depth,0,xt,U,et.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{pt&&gt&&e.texStorage2D(s.TEXTURE_2D,jt,rt,vt[0].width,vt[0].height);for(let ut=0,Ut=vt.length;ut<Ut;ut++)et=vt[ut],R.format!==kn?xt!==null?pt?Dt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ut,0,0,et.width,et.height,xt,et.data):e.compressedTexImage2D(s.TEXTURE_2D,ut,rt,et.width,et.height,0,et.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?Dt&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,et.width,et.height,xt,U,et.data):e.texImage2D(s.TEXTURE_2D,ut,rt,et.width,et.height,0,xt,U,et.data)}else if(R.isDataArrayTexture)if(pt){if(gt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,jt,rt,st.width,st.height,st.depth),Dt)if(R.layerUpdates.size>0){let ut=fc(st.width,st.height,R.format,R.type);for(let Ut of R.layerUpdates){let Kt=st.data.subarray(Ut*ut/st.data.BYTES_PER_ELEMENT,(Ut+1)*ut/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ut,st.width,st.height,1,xt,U,Kt)}R.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,xt,U,st.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,rt,st.width,st.height,st.depth,0,xt,U,st.data);else if(R.isData3DTexture)pt?(gt&&e.texStorage3D(s.TEXTURE_3D,jt,rt,st.width,st.height,st.depth),Dt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,xt,U,st.data)):e.texImage3D(s.TEXTURE_3D,0,rt,st.width,st.height,st.depth,0,xt,U,st.data);else if(R.isFramebufferTexture){if(gt)if(pt)e.texStorage2D(s.TEXTURE_2D,jt,rt,st.width,st.height);else{let ut=st.width,Ut=st.height;for(let Kt=0;Kt<jt;Kt++)e.texImage2D(s.TEXTURE_2D,Kt,rt,ut,Ut,0,xt,U,null),ut>>=1,Ut>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in s){let ut=s.canvas;if(ut.hasAttribute("layoutsubtree")||ut.setAttribute("layoutsubtree","true"),st.parentNode!==ut){ut.appendChild(st),f.add(R),ut.onpaint=Ut=>{let Kt=Ut.changedElements;for(let Tt of f)Kt.includes(Tt.image)&&(Tt.needsUpdate=!0)},ut.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,st);else{let Kt=s.RGBA,Tt=s.RGBA,pe=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Kt,Tt,pe,st)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(vt.length>0){if(pt&&gt){let ut=Vt(vt[0]);e.texStorage2D(s.TEXTURE_2D,jt,rt,ut.width,ut.height)}for(let ut=0,Ut=vt.length;ut<Ut;ut++)et=vt[ut],pt?Dt&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,xt,U,et):e.texImage2D(s.TEXTURE_2D,ut,rt,xt,U,et);R.generateMipmaps=!1}else if(pt){if(gt){let ut=Vt(st);e.texStorage2D(s.TEXTURE_2D,jt,rt,ut.width,ut.height)}Dt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,xt,U,st)}else e.texImage2D(s.TEXTURE_2D,0,rt,xt,U,st);A(R)&&R.mipmapsAutoUpdate===!0&&T(ct),Mt.__version=mt.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function me(D,R,$){if(R.image.length!==6)return;let ct=Ft(D,R),at=R.source;e.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+$);let mt=n.get(at);if(at.version!==mt.__version||ct===!0){e.activeTexture(s.TEXTURE0+$);let Mt=se.getPrimaries(se.workingColorSpace),it=R.colorSpace===fi?null:se.getPrimaries(R.colorSpace),st=R.colorSpace===fi||Mt===it?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let xt=R.isCompressedTexture||R.image[0].isCompressedTexture,U=R.image[0]&&R.image[0].isDataTexture,rt=[];for(let Tt=0;Tt<6;Tt++)!xt&&!U?rt[Tt]=M(R.image[Tt],!0,i.maxCubemapSize):rt[Tt]=U?R.image[Tt].image:R.image[Tt],rt[Tt]=zt(R,rt[Tt]);let et=rt[0],vt=r.convert(R.format,R.colorSpace),pt=r.convert(R.type),gt=_(R.internalFormat,vt,pt,R.normalized,R.colorSpace),Dt=R.isVideoTexture!==!0,jt=mt.__version===void 0||ct===!0,ut=at.dataReady,Ut=g(R,et);yt(s.TEXTURE_CUBE_MAP,R);let Kt;if(R.isDepthTexture){if(gt=p(R.format===di,R.type),jt)if(Dt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,gt,et.width,et.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,gt,et.width,et.height,0,vt,pt,null)}else if(xt){Dt&&jt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ut,gt,et.width,et.height);for(let Tt=0;Tt<6;Tt++){Kt=rt[Tt].mipmaps;for(let pe=0;pe<Kt.length;pe++){let Be=Kt[pe];R.format!==kn?vt!==null?Dt?ut&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,pe,0,0,Be.width,Be.height,vt,Be.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,pe,gt,Be.width,Be.height,0,Be.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,pe,0,0,Be.width,Be.height,vt,pt,Be.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,pe,gt,Be.width,Be.height,0,vt,pt,Be.data)}}}else{if(Kt=R.mipmaps,Dt&&jt){Kt.length>0&&Ut++;let Tt=Vt(rt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ut,gt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(U){Dt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,rt[Tt].width,rt[Tt].height,vt,pt,rt[Tt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,gt,rt[Tt].width,rt[Tt].height,0,vt,pt,rt[Tt].data);for(let pe=0;pe<Kt.length;pe++){let xi=Kt[pe].image[Tt].image;Dt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,pe+1,0,0,xi.width,xi.height,vt,pt,xi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,pe+1,gt,xi.width,xi.height,0,vt,pt,xi.data)}}else{Dt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,vt,pt,rt[Tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,gt,vt,pt,rt[Tt]);for(let pe=0;pe<Kt.length;pe++){let Be=Kt[pe];Dt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,pe+1,0,0,vt,pt,Be.image[Tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,pe+1,gt,vt,pt,Be.image[Tt])}}}A(R)&&R.mipmapsAutoUpdate===!0&&T(s.TEXTURE_CUBE_MAP),mt.__version=at.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function _e(D,R,$,ct,at,mt){let Mt=r.convert($.format,$.colorSpace),it=r.convert($.type),st=_($.internalFormat,Mt,it,$.normalized,$.colorSpace),xt=n.get(R),U=n.get($);if(U.__renderTarget=R,!xt.__hasExternalTextures){let rt=Math.max(1,R.width>>mt),et=Math.max(1,R.height>>mt);at===s.TEXTURE_3D||at===s.TEXTURE_2D_ARRAY?e.texImage3D(at,mt,st,rt,et,R.depth,0,Mt,it,null):e.texImage2D(at,mt,st,rt,et,0,Mt,it,null)}e.bindFramebuffer(s.FRAMEBUFFER,D),St(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ct,at,U.__webglTexture,0,Te(R)):(at===s.TEXTURE_2D||at>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ct,at,U.__webglTexture,mt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function pn(D,R,$){if(s.bindRenderbuffer(s.RENDERBUFFER,D),R.depthBuffer){let ct=R.depthTexture,at=ct&&ct.isDepthTexture?ct.type:null,mt=p(R.stencilBuffer,at),Mt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;St(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Te(R),mt,R.width,R.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,Te(R),mt,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,mt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Mt,s.RENDERBUFFER,D)}else{let ct=R.textures;for(let at=0;at<ct.length;at++){let mt=ct[at],Mt=r.convert(mt.format,mt.colorSpace),it=r.convert(mt.type),st=_(mt.internalFormat,Mt,it,mt.normalized,mt.colorSpace);St(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Te(R),st,R.width,R.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,Te(R),st,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,st,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ie(D,R,$){let ct=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(R.depthTexture);at.__renderTarget=R;let mt=ct?R.depthTexture.image[0]:R.depthTexture.image;(!at.__webglTexture||mt.width!==R.width||mt.height!==R.height)&&(mt.width=R.width,mt.height=R.height,R.depthTexture.needsUpdate=!0),ct?H(R.depthTexture,0):k(R.depthTexture,0);let Mt=at.__webglTexture,it=Te(R),st=ct?s.TEXTURE_CUBE_MAP_POSITIVE_X+$:s.TEXTURE_2D,xt=R.depthTexture.format===di?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(R.depthTexture.format===li)St(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xt,st,Mt,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,xt,st,Mt,0);else if(R.depthTexture.format===di)St(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xt,st,Mt,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,xt,st,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(D){let R=n.get(D),$=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){let ct=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ct){let at=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ct.removeEventListener("dispose",at)};ct.addEventListener("dispose",at),R.__depthDisposeCallback=at}R.__boundDepthTexture=ct}if(D.depthTexture&&!R.__autoAllocateDepthBuffer)if($)for(let ct=0;ct<6;ct++)Ie(R.__webglFramebuffer[ct],D,ct);else D.texture.mipmaps.length>0?Ie(R.__webglFramebuffer[0],D,0):Ie(R.__webglFramebuffer,D,0);else if($){R.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[ct]),R.__webglDepthbuffer[ct]===void 0)R.__webglDepthbuffer[ct]=s.createRenderbuffer(),pn(R.__webglDepthbuffer[ct],D,!1);else{let at=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=R.__webglDepthbuffer[ct];s.bindRenderbuffer(s.RENDERBUFFER,mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,mt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),pn(R.__webglDepthbuffer,D,!1);else{let at=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,mt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ve(D,R,$){let ct=n.get(D);R!==void 0&&_e(ct.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),$!==void 0&&$e(D)}function Sn(D){let R=D.texture,$=n.get(D),ct=n.get(R);D.addEventListener("dispose",I),y(D);let at=D.textures,mt=D.isWebGLCubeRenderTarget===!0,Mt=at.length>1;if(Mt||(ct.__webglTexture===void 0&&(ct.__webglTexture=s.createTexture()),ct.__version=R.version,a.memory.textures++),mt){$.__webglFramebuffer=[];for(let it=0;it<6;it++)if(R.mipmaps.length>0){$.__webglFramebuffer[it]=[];for(let st=0;st<R.mipmaps.length;st++)$.__webglFramebuffer[it][st]=s.createFramebuffer()}else $.__webglFramebuffer[it]=s.createFramebuffer()}else{if(R.mipmaps.length>0){$.__webglFramebuffer=[];for(let it=0;it<R.mipmaps.length;it++)$.__webglFramebuffer[it]=s.createFramebuffer()}else $.__webglFramebuffer=s.createFramebuffer();if(Mt)for(let it=0,st=at.length;it<st;it++){let xt=n.get(at[it]);xt.__webglTexture===void 0&&(xt.__webglTexture=s.createTexture(),a.memory.textures++)}if(D.samples>0&&St(D)===!1){$.__webglMultisampledFramebuffer=s.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let it=0;it<at.length;it++){let st=at[it];$.__webglColorRenderbuffer[it]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,$.__webglColorRenderbuffer[it]);let xt=r.convert(st.format,st.colorSpace),U=r.convert(st.type),rt=_(st.internalFormat,xt,U,st.normalized,st.colorSpace,D.isXRRenderTarget===!0),et=Te(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,et,rt,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+it,s.RENDERBUFFER,$.__webglColorRenderbuffer[it])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&($.__webglDepthRenderbuffer=s.createRenderbuffer(),pn($.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(mt){e.bindTexture(s.TEXTURE_CUBE_MAP,ct.__webglTexture),yt(s.TEXTURE_CUBE_MAP,R);for(let it=0;it<6;it++)if(R.mipmaps.length>0)for(let st=0;st<R.mipmaps.length;st++)_e($.__webglFramebuffer[it][st],D,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+it,st);else _e($.__webglFramebuffer[it],D,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);A(R)?T(s.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let it=0,st=at.length;it<st;it++){let xt=at[it],U=n.get(xt),rt=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(rt=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(rt,U.__webglTexture),yt(rt,xt),_e($.__webglFramebuffer,D,xt,s.COLOR_ATTACHMENT0+it,rt,0),A(xt)&&T(rt)}e.unbindTexture()}else{let it=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(it=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(it,ct.__webglTexture),yt(it,R),R.mipmaps.length>0)for(let st=0;st<R.mipmaps.length;st++)_e($.__webglFramebuffer[st],D,R,s.COLOR_ATTACHMENT0,it,st);else _e($.__webglFramebuffer,D,R,s.COLOR_ATTACHMENT0,it,0);A(R)?T(it):R.mipmaps.length>0&&s.texParameteri(it,s.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&$e(D)}function V(D){let R=D.textures;for(let $=0,ct=R.length;$<ct;$++){let at=R[$];if(A(at)&&at.mipmapsAutoUpdate===!0){let mt=b(D),Mt=n.get(at).__webglTexture;e.bindTexture(mt,Mt),T(mt),e.unbindTexture()}}}let Tn=[];function Se(D){if(D.samples>0){if(St(D)===!1){let R=D.textures,$=D.width,ct=D.height,at=s.COLOR_BUFFER_BIT,mt=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=n.get(D),it=R.length>1;if(it)for(let xt=0;xt<R.length;xt++)e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let xt=0;xt<R.length;xt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(at|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(at|=s.STENCIL_BUFFER_BIT)),it){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[xt]);let U=n.get(R[xt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,U,0)}s.blitFramebuffer(0,0,$,ct,0,0,$,ct,at,s.NEAREST),l===!0&&(Tn.length=0,Tn.push(s.COLOR_ATTACHMENT0+xt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Tn.push(mt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Tn))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),it)for(let xt=0;xt<R.length;xt++){e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[xt]);let U=n.get(R[xt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,U,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let R=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function Te(D){return Math.min(i.maxSamples,D.samples)}function St(D){let R=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ne(D){let R=a.render.frame;h.get(D)!==R&&(h.set(D,R),D.update())}function zt(D,R){let $=D.colorSpace,ct=D.format,at=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||$!==Zs&&$!==fi&&(se.getTransfer($)===de?(ct!==kn||at!==cn)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",$)),R}function Vt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=dt,this.resetTextureUnits=X,this.getTextureUnits=K,this.setTextureUnits=ot,this.setTexture2D=k,this.setTexture2DArray=W,this.setTexture3D=G,this.setTextureCube=H,this.rebindTextures=Ve,this.setupRenderTarget=Sn,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=St,this.dispose=F}function av(s,t){function e(n,i=fi){let r,a=se.getTransfer(i);if(n===cn)return s.UNSIGNED_BYTE;if(n===qa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ya)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ql)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===tc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kl)return s.BYTE;if(n===jl)return s.SHORT;if(n===Ns)return s.UNSIGNED_SHORT;if(n===Xa)return s.INT;if(n===Bn)return s.UNSIGNED_INT;if(n===Cn)return s.FLOAT;if(n===zn)return s.HALF_FLOAT;if(n===ec)return s.ALPHA;if(n===nc)return s.RGB;if(n===kn)return s.RGBA;if(n===li)return s.DEPTH_COMPONENT;if(n===di)return s.DEPTH_STENCIL;if(n===$a)return s.RED;if(n===Za)return s.RED_INTEGER;if(n===Li)return s.RG;if(n===Ja)return s.RG_INTEGER;if(n===Ka)return s.RGBA_INTEGER;if(n===vr||n===_r||n===yr||n===Mr)if(a===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ja||n===Qa||n===to||n===eo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===to)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===no||n===io||n===so||n===ro||n===ao||n===br||n===oo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===no||n===io)return a===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===so)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ro)return r.COMPRESSED_R11_EAC;if(n===ao)return r.COMPRESSED_SIGNED_R11_EAC;if(n===br)return r.COMPRESSED_RG11_EAC;if(n===oo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===xo||n===vo||n===_o||n===yo||n===Mo||n===bo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===co)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ho)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===po)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===go)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_o)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===So||n===To||n===wo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===So)return a===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===To)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Eo||n===Ao||n===Sr||n===Ro)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Eo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ao)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ro)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ji?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var ov=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lv=`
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

}`,Ac=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ar(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ln({vertexShader:ov,fragmentShader:lv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ht(new Ue(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rc=class extends Vn{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,m=null,S=typeof XRWebGLBinding<"u",x=new Ac,v={},M=e.getContextAttributes(),A=null,T=null,b=[],_=[],p=new Wt,g=null,y=null,w=new Xe;w.viewport=new we;let E=new Xe;E.viewport=new we;let I=[w,E],L=new za,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let k=b[J];return k===void 0&&(k=new Ss,b[J]=k),k.getTargetRaySpace()},this.getControllerGrip=function(J){let k=b[J];return k===void 0&&(k=new Ss,b[J]=k),k.getGripSpace()},this.getHand=function(J){let k=b[J];return k===void 0&&(k=new Ss,b[J]=k),k.getHandSpace()};function N(J){let k=_.indexOf(J.inputSource);if(k===-1)return;let W=b[k];W!==void 0&&(W.update(J.inputSource,J.frame,c||a),W.dispatchEvent({type:J.type,data:J.inputSource}))}function O(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",tt);for(let J=0;J<b.length;J++){let k=_[J];k!==null&&(_[J]=null,b[J].disconnect(k))}P=null,F=null,x.reset();for(let J in v)delete v[J];if(t.setRenderTarget(A),u=null,d=null,f=null,i=null,T=null,dt.stop(),n.isPresenting=!1,t.setPixelRatio(g),t.setSize(p.width,p.height,!1),y!==null){let J=y.camera;J.fov=y.fov,J.zoom=y.zoom,J.updateProjectionMatrix(),y=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(A=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",O),i.addEventListener("inputsourceschange",tt),M.xrCompatible!==!0&&await e.makeXRCompatible(),g=t.getPixelRatio(),t.getSize(p),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let W=null,G=null,H=null;M.depth&&(H=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,W=M.stencil?di:li,G=M.stencil?ji:Bn);let j={colorFormat:e.RGBA8,depthFormat:H,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(j),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new vn(d.textureWidth,d.textureHeight,{format:kn,type:cn,depthTexture:new ci(d.textureWidth,d.textureHeight,G,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let W={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,W),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),T=new vn(u.framebufferWidth,u.framebufferHeight,{format:kn,type:cn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),dt.setContext(i),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function tt(J){for(let k=0;k<J.removed.length;k++){let W=J.removed[k],G=_.indexOf(W);G>=0&&(_[G]=null,b[G].disconnect(W))}for(let k=0;k<J.added.length;k++){let W=J.added[k],G=_.indexOf(W);if(G===-1){for(let j=0;j<b.length;j++)if(j>=_.length){_.push(W),G=j;break}else if(_[j]===null){_[j]=W,G=j;break}if(G===-1)break}let H=b[G];H&&H.connect(W)}}function q(J,k){k===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(k.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let k=J.near,W=J.far;x.texture!==null&&(x.depthNear>0&&(k=x.depthNear),x.depthFar>0&&(W=x.depthFar)),L.near=E.near=w.near=k,L.far=E.far=w.far=W,(P!==L.near||F!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),P=L.near,F=L.far),L.layers.mask=J.layers.mask|6,w.layers.mask=L.layers.mask&-5,E.layers.mask=L.layers.mask&-3;let G=J.parent,H=L.cameras;q(L,G);for(let j=0;j<H.length;j++)q(H[j],G);L.projectionMatrix.copy(w.projectionMatrix),L.projectionMatrixInverse.copy(w.projectionMatrixInverse),y===null&&J.isPerspectiveCamera&&(y={camera:J,fov:J.fov,zoom:J.zoom}),X(J,L,G)};function X(J,k,W){W===null?J.matrix.copy(k.matrixWorld):(J.matrix.copy(W.matrixWorld),J.matrix.invert(),J.matrix.multiply(k.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(k.projectionMatrix),J.projectionMatrixInverse.copy(k.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=_a*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(L)},this.getCameraTexture=function(J){return v[J]};let K=null;function ot(J,k){if(h=k.getViewerPose(c||a),m=k,h!==null){let W=h.views;u!==null&&(t.setRenderTargetFramebuffer(T,u.framebuffer),t.setRenderTarget(T));let G=!1;W.length!==L.cameras.length&&(L.cameras.length=0,G=!0);for(let lt=0;lt<W.length;lt++){let yt=W[lt],Ft=null;if(u!==null)Ft=u.getViewport(yt);else{let It=f.getViewSubImage(d,yt);Ft=It.viewport,lt===0&&(t.setRenderTargetTextures(T,It.colorTexture,It.depthStencilTexture),t.setRenderTarget(T))}let Nt=I[lt];Nt===void 0&&(Nt=new Xe,Nt.layers.enable(lt),Nt.viewport=new we,I[lt]=Nt),Nt.matrix.fromArray(yt.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(yt.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),lt===0&&(L.matrix.copy(Nt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),G===!0&&L.cameras.push(Nt)}let H=i.enabledFeatures;if(H&&H.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&S){f=n.getBinding();let lt=f.getDepthInformation(W[0]);lt&&lt.isValid&&lt.texture&&x.init(lt,i.renderState)}if(H&&H.includes("camera-access")&&S){t.state.unbindTexture(),f=n.getBinding();for(let lt=0;lt<W.length;lt++){let yt=W[lt].camera;if(yt){let Ft=v[yt];Ft||(Ft=new ar,v[yt]=Ft);let Nt=f.getCameraImage(yt);Ft.sourceTexture=Nt}}}}for(let W=0;W<b.length;W++){let G=_[W],H=b[W];G!==null&&H!==void 0&&H.update(G,k,c||a)}K&&K(J,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),m=null}let dt=new Qu;dt.setAnimationLoop(ot),this.setAnimationLoop=function(J){K=J},this.dispose=function(){}}},cv=new Jt,cd=new Gt;cd.set(-1,0,0,0,1,0,0,0,1);function hv(s,t){function e(x,v){x.matrixAutoUpdate===!0&&x.updateMatrix(),v.value.copy(x.matrix)}function n(x,v){v.color.getRGB(x.fogColor.value,hc(s)),v.isFog?(x.fogNear.value=v.near,x.fogFar.value=v.far):v.isFogExp2&&(x.fogDensity.value=v.density)}function i(x,v,M,A,T){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(x,v):v.isMeshLambertMaterial?(r(x,v),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(x,v),f(x,v)):v.isMeshPhongMaterial?(r(x,v),h(x,v),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(x,v),d(x,v),v.isMeshPhysicalMaterial&&u(x,v,T)):v.isMeshMatcapMaterial?(r(x,v),m(x,v)):v.isMeshDepthMaterial?r(x,v):v.isMeshDistanceMaterial?(r(x,v),S(x,v)):v.isMeshNormalMaterial?r(x,v):v.isLineBasicMaterial?(a(x,v),v.isLineDashedMaterial&&o(x,v)):v.isPointsMaterial?l(x,v,M,A):v.isSpriteMaterial?c(x,v):v.isShadowMaterial?(x.color.value.copy(v.color),x.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(x,v){x.opacity.value=v.opacity,v.color&&x.diffuse.value.copy(v.color),v.emissive&&x.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(x.map.value=v.map,e(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,e(v.alphaMap,x.alphaMapTransform)),v.bumpMap&&(x.bumpMap.value=v.bumpMap,e(v.bumpMap,x.bumpMapTransform),x.bumpScale.value=v.bumpScale,v.side===qe&&(x.bumpScale.value*=-1)),v.normalMap&&(x.normalMap.value=v.normalMap,e(v.normalMap,x.normalMapTransform),x.normalScale.value.copy(v.normalScale),v.side===qe&&x.normalScale.value.negate()),v.displacementMap&&(x.displacementMap.value=v.displacementMap,e(v.displacementMap,x.displacementMapTransform),x.displacementScale.value=v.displacementScale,x.displacementBias.value=v.displacementBias),v.emissiveMap&&(x.emissiveMap.value=v.emissiveMap,e(v.emissiveMap,x.emissiveMapTransform)),v.specularMap&&(x.specularMap.value=v.specularMap,e(v.specularMap,x.specularMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest);let M=t.get(v),A=M.envMap,T=M.envMapRotation;A&&(x.envMap.value=A,x.envMapRotation.value.setFromMatrix4(cv.makeRotationFromEuler(T)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(cd),x.reflectivity.value=v.reflectivity,x.ior.value=v.ior,x.refractionRatio.value=v.refractionRatio),v.lightMap&&(x.lightMap.value=v.lightMap,x.lightMapIntensity.value=v.lightMapIntensity,e(v.lightMap,x.lightMapTransform)),v.aoMap&&(x.aoMap.value=v.aoMap,x.aoMapIntensity.value=v.aoMapIntensity,e(v.aoMap,x.aoMapTransform))}function a(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,v.map&&(x.map.value=v.map,e(v.map,x.mapTransform))}function o(x,v){x.dashSize.value=v.dashSize,x.totalSize.value=v.dashSize+v.gapSize,x.scale.value=v.scale}function l(x,v,M,A){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.size.value=v.size*M,x.scale.value=A*.5,v.map&&(x.map.value=v.map,e(v.map,x.uvTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,e(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function c(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.rotation.value=v.rotation,v.map&&(x.map.value=v.map,e(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,e(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function h(x,v){x.specular.value.copy(v.specular),x.shininess.value=Math.max(v.shininess,1e-4)}function f(x,v){v.gradientMap&&(x.gradientMap.value=v.gradientMap)}function d(x,v){x.metalness.value=v.metalness,v.metalnessMap&&(x.metalnessMap.value=v.metalnessMap,e(v.metalnessMap,x.metalnessMapTransform)),x.roughness.value=v.roughness,v.roughnessMap&&(x.roughnessMap.value=v.roughnessMap,e(v.roughnessMap,x.roughnessMapTransform)),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)}function u(x,v,M){x.ior.value=v.ior,v.diffuseRoughness>0&&(x.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=v.diffuseRoughnessMap,e(v.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),v.sheen>0&&(x.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),x.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(x.sheenColorMap.value=v.sheenColorMap,e(v.sheenColorMap,x.sheenColorMapTransform)),v.sheenRoughnessMap&&(x.sheenRoughnessMap.value=v.sheenRoughnessMap,e(v.sheenRoughnessMap,x.sheenRoughnessMapTransform))),v.clearcoat>0&&(x.clearcoat.value=v.clearcoat,x.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(x.clearcoatMap.value=v.clearcoatMap,e(v.clearcoatMap,x.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,e(v.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(x.clearcoatNormalMap.value=v.clearcoatNormalMap,e(v.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===qe&&x.clearcoatNormalScale.value.negate())),v.dispersion>0&&(x.dispersion.value=v.dispersion),v.retroreflectivity>0&&(x.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(x.iridescence.value=v.iridescence,x.iridescenceIOR.value=v.iridescenceIOR,x.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(x.iridescenceMap.value=v.iridescenceMap,e(v.iridescenceMap,x.iridescenceMapTransform)),v.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=v.iridescenceThicknessMap,e(v.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),v.transmission>0&&(x.transmission.value=v.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),v.transmissionMap&&(x.transmissionMap.value=v.transmissionMap,e(v.transmissionMap,x.transmissionMapTransform)),x.thickness.value=v.thickness,v.thicknessMap&&(x.thicknessMap.value=v.thicknessMap,e(v.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=v.attenuationDistance,x.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(x.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(x.anisotropyMap.value=v.anisotropyMap,e(v.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=v.specularIntensity,x.specularColor.value.copy(v.specularColor),v.specularColorMap&&(x.specularColorMap.value=v.specularColorMap,e(v.specularColorMap,x.specularColorMapTransform)),v.specularIntensityMap&&(x.specularIntensityMap.value=v.specularIntensityMap,e(v.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,v){v.matcap&&(x.matcap.value=v.matcap)}function S(x,v){let M=t.get(v).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function uv(s,t,e,n){let i={},r={};function a(M,A){let T=A.program;n.uniformBlockBinding(M,T,i[M.id])}function o(M,A){let T=i[M.id];T===void 0&&(m(M),T=l(M),i[M.id]=T,M.addEventListener("dispose",x));let b=A.program;n.updateUBOMapping(M,b);let _=t.render.frame;r[M.id]!==_&&(c(M),r[M.id]=_)}function l(M){let A=s.createBuffer(),T=M.__size,b=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,A),s.bufferData(s.UNIFORM_BUFFER,T,b),s.bindBuffer(s.UNIFORM_BUFFER,null),A}function c(M){let A=i[M.id],T=M.uniforms,b=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,A);for(let _=0,p=T.length;_<p;_++){let g=T[_];if(Array.isArray(g))for(let y=0,w=g.length;y<w;y++)h(g[y],_,y,b);else h(g,_,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(M,A,T,b){if(d(M,A,T,b)===!0){let _=M.__offset,p=M.value;if(Array.isArray(p)){let g=0;for(let y=0;y<p.length;y++){let w=p[y],E=S(w,!0);f(w,M.__data,g),g+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,M.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,_,M.__data)}}function f(M,A,T){typeof M=="number"||typeof M=="boolean"?A[T]=M:M.isMatrix3?(A[T]=M.elements[0],A[T+1]=M.elements[1],A[T+2]=M.elements[2],A[T+3]=0,A[T+4]=M.elements[3],A[T+5]=M.elements[4],A[T+6]=M.elements[5],A[T+7]=0,A[T+8]=M.elements[6],A[T+9]=M.elements[7],A[T+10]=M.elements[8],A[T+11]=0):ArrayBuffer.isView(M)?A.set(M.subarray(0,A.length-T),T):M.toArray(A,T)}function d(M,A,T,b){let _=M.value,p=A+"_"+T;if(Array.isArray(_)){b[p]===void 0&&(b[p]=[]);let g=b[p],y=!1;for(let w=0;w<_.length;w++)u(_[w],g,w)===!0&&(y=!0);return y}return u(_,b,p)}function u(M,A,T){if(A[T]===void 0)return typeof M=="number"||typeof M=="boolean"?A[T]=M:ArrayBuffer.isView(M)?A[T]=M.slice():A[T]=M.clone(),!0;{let b=A[T];if(typeof M=="number"||typeof M=="boolean"){if(b!==M)return A[T]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(b.equals(M)===!1)return b.copy(M),!0}}return!1}function m(M){let A=M.uniforms,T=0,b=16;for(let p=0,g=A.length;p<g;p++){let y=Array.isArray(A[p])?A[p]:[A[p]];for(let w=0,E=y.length;w<E;w++){let I=y[w],L=Array.isArray(I.value)?I.value:[I.value],P=Array.isArray(A[p])||Array.isArray(I.value),F=T;for(let O=0,tt=L.length;O<tt;O++){let q=L[O],X=S(q,P),K=T%b,ot=K%X.boundary,dt=K+ot;T+=ot,dt!==0&&b-dt<X.storage&&(T+=b-dt),O===0&&(F=T),T+=X.storage}let N=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new N((T-F)/Float32Array.BYTES_PER_ELEMENT),I.__offset=F}}let _=T%b;return _>0&&(T+=b-_),M.__size=T,M.__cache={},this}function S(M,A){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=16,T.storage=48):M.isMatrix4?(T.boundary=16,T.storage=64):M.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(T.boundary=16,T.storage=M.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",M),A===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function x(M){let A=M.target;A.removeEventListener("dispose",x),s.deleteBuffer(i[A.id]),delete i[A.id],delete r[A.id]}function v(){for(let M in i)s.deleteBuffer(i[M]);i={},r={}}return{bind:a,update:o,dispose:v}}var dv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yn=null;function fv(){return Yn===null&&(Yn=new ir(dv,16,16,Li,zn),Yn.name="DFG_LUT",Yn.minFilter=rn,Yn.magFilter=rn,Yn.wrapS=Gn,Yn.wrapT=Gn,Yn.generateMipmaps=!1,Yn.needsUpdate=!0),Yn}var Lo=class{constructor(t={}){let{canvas:e=Su(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=cn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let S=u,x=new Set([Ka,Ja,Za]),v=new Set([cn,Bn,Ns,ji,qa,Ya]),M=new Uint32Array(4),A=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[]},b=null,_=null,p=[],g=[],y=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,E=!1,I=null,L=null,P=null,F=null;this._outputColorSpace=sn;let N=0,O=0,tt=null,q=-1,X=null,K=new we,ot=new we,dt=null,J=new Ot(0),k=0,W=e.width,G=e.height,H=1,j=null,ft=null,lt=new we(0,0,W,G),yt=new we(0,0,W,G),Ft=!1,Nt=new wi,It=new Sa,ce=!1,me=!1,_e=new Jt,pn=new z,Ie=new we,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function Sn(){return tt===null?H:1}let V=n;function Tn(C,B){return e.getContext(C,B)}let Se,Te,St,Ne,zt,Vt,D,R,$,ct,at,mt,Mt,it,st,xt,U,rt,et,vt,pt,gt,Dt;try{let C={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),V===null){let B="webgl2";if(V=Tn(B,C),V===null)throw Tn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(C){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Ht("WebGLRenderer: "+C.message),C}function jt(){Se=new Tg(V),Se.init(),pt=new av(V,Se),Te=new fg(V,Se,t,pt),St=new sv(V,Se),Te.reversedDepthBuffer&&d&&St.buffers.depth.setReversed(!0),L=V.createFramebuffer(),P=V.createFramebuffer(),F=V.createFramebuffer(),Ne=new Ag(V),zt=new Wx,Vt=new rv(V,Se,St,zt,Te,pt,Ne),D=new Sg(w),R=new Cp(V),gt=new ug(V,R),$=new wg(V,R,Ne,gt),ct=new Cg(V,$,R,gt,Ne),rt=new Rg(V,Te,Vt),st=new pg(zt),at=new Vx(w,D,Se,Te,gt,st),mt=new hv(w,zt),Mt=new qx,it=new jx(Se),U=new hg(w,D,St,ct,m,l),xt=new iv(w,ct,Te),Dt=new uv(V,Ne,Te,St),et=new dg(V,Se,Ne),vt=new Eg(V,Se,Ne),Ne.programs=at.programs,w.capabilities=Te,w.extensions=Se,w.properties=zt,w.renderLists=Mt,w.shadowMap=xt,w.state=St,w.info=Ne}S!==cn&&(y=new Pg(S,e.width,e.height,o,i,r));let ut=new Rc(w,V);this.xr=ut,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let C=Se.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Se.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(C){C!==void 0&&(H=C,this.setSize(W,G,!1))},this.getSize=function(C){return C.set(W,G)},this.setSize=function(C,B,Q=!0){if(ut.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}W=C,G=B,e.width=Math.floor(C*H),e.height=Math.floor(B*H),Q===!0&&(e.style.width=C+"px",e.style.height=B+"px"),y!==null&&y.setSize(e.width,e.height),this.setViewport(0,0,C,B)},this.getDrawingBufferSize=function(C){return C.set(W*H,G*H).floor()},this.setDrawingBufferSize=function(C,B,Q){W=C,G=B,H=Q,e.width=Math.floor(C*Q),e.height=Math.floor(B*Q),this.setViewport(0,0,C,B)},this.setEffects=function(C){if(S===cn){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let B=0;B<C.length;B++)if(C[B].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(K)},this.getViewport=function(C){return C.copy(lt)},this.setViewport=function(C,B,Q,Y){C.isVector4?lt.set(C.x,C.y,C.z,C.w):lt.set(C,B,Q,Y),St.viewport(K.copy(lt).multiplyScalar(Sn()).round())},this.getScissor=function(C){return C.copy(yt)},this.setScissor=function(C,B,Q,Y){C.isVector4?yt.set(C.x,C.y,C.z,C.w):yt.set(C,B,Q,Y),St.scissor(ot.copy(yt).multiplyScalar(Sn()).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(C){St.setScissorTest(Ft=C)},this.setOpaqueSort=function(C){j=C},this.setTransparentSort=function(C){ft=C},this.getClearColor=function(C){return C.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(C=!0,B=!0,Q=!0){let Y=0;if(C){let Z=!1;if(tt!==null){let bt=tt.texture.format;Z=x.has(bt)}if(Z){let bt=tt.texture.type,At=v.has(bt),_t=U.getClearColor(),Et=U.getClearAlpha(),Pt=_t.r,qt=_t.g,ne=_t.b;At?(M[0]=Pt,M[1]=qt,M[2]=ne,M[3]=Et,V.clearBufferuiv(V.COLOR,0,M)):(A[0]=Pt,A[1]=qt,A[2]=ne,A[3]=Et,V.clearBufferiv(V.COLOR,0,A))}else Y|=V.COLOR_BUFFER_BIT}B&&(Y|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Y|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&V.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),I=C},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),U.dispose(),Mt.dispose(),it.dispose(),Vt.dispose(),zt.dispose(),D.dispose(),ct.dispose(),$.dispose(),gt.dispose(),Dt.dispose(),at.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",sh),ut.removeEventListener("sessionend",rh),Fi.stop()};function Ut(C){C.preventDefault(),oc("WebGLRenderer: Context Lost."),E=!0}function Kt(){oc("WebGLRenderer: Context Restored."),E=!1;let C=Ne.autoReset,B=xt.enabled,Q=xt.autoUpdate,Y=xt.needsUpdate,Z=xt.type;jt(),Ne.autoReset=C,xt.enabled=B,xt.autoUpdate=Q,xt.needsUpdate=Y,xt.type=Z}function Tt(C){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function pe(C){let B=C.target;B.removeEventListener("dispose",pe),Be(B)}function Be(C){xi(C),zt.remove(C)}function xi(C){let B=zt.get(C).programs;B!==void 0&&(B.forEach(function(Q){at.releaseProgram(Q)}),C.isShaderMaterial&&at.releaseShaderCache(C))}this.renderBufferDirect=function(C,B,Q,Y,Z,bt){B===null&&(B=$e);let At=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,_t=Af(C,B,Q,Y,Z);St.setMaterial(Y,At);let Et=Q.index,Pt=1;if(Y.wireframe===!0){if(Et=$.getWireframeAttribute(Q),Et===void 0)return;Pt=2}let qt=Q.drawRange,ne=Q.attributes.position,Rt=qt.start*Pt,ie=(qt.start+qt.count)*Pt;bt!==null&&(Rt=Math.max(Rt,bt.start*Pt),ie=Math.min(ie,(bt.start+bt.count)*Pt)),Et!==null?(Rt=Math.max(Rt,0),ie=Math.min(ie,Et.count)):ne!=null&&(Rt=Math.max(Rt,0),ie=Math.min(ie,ne.count));let Pe=ie-Rt;if(Pe<0||Pe===1/0)return;gt.setup(Z,Y,_t,Q,Et);let ye,ge=et;if(Et!==null&&(ye=R.get(Et),ge=vt,ge.setIndex(ye)),Z.isMesh)Y.wireframe===!0?(St.setLineWidth(Y.wireframeLinewidth*Sn()),ge.setMode(V.LINES)):ge.setMode(V.TRIANGLES);else if(Z.isLine){let Ze=Y.linewidth;Ze===void 0&&(Ze=1),St.setLineWidth(Ze*Sn()),Z.isLineSegments?ge.setMode(V.LINES):Z.isLineLoop?ge.setMode(V.LINE_LOOP):ge.setMode(V.LINE_STRIP)}else Z.isPoints?ge.setMode(V.POINTS):Z.isSprite&&ge.setMode(V.TRIANGLES);if(Z.isBatchedMesh)if(Se.get("WEBGL_multi_draw"))ge.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Ze=Z._multiDrawStarts,Ct=Z._multiDrawCounts,nn=Z._multiDrawCount,he=Et?R.get(Et).bytesPerElement:1,Oi=zt.get(Y).currentProgram.getUniforms();for(let Je=0;Je<nn;Je++)Oi.setValue(V,"_gl_DrawID",Je),ge.render(Ze[Je]/he,Ct[Je])}else if(Z.isInstancedMesh)ge.renderInstances(Rt,Pe,Z.count);else if(Q.isInstancedBufferGeometry){let Ze=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ct=Math.min(Q.instanceCount,Ze);ge.renderInstances(Rt,Pe,Ct)}else ge.render(Rt,Pe)};function ih(C,B,Q,Y){I!==null&&C.isNodeMaterial&&I.setObject(Y,C),ce===!0&&st.setState(C,Q,!1),C.transparent===!0&&C.side===Re&&C.forceSinglePass===!1?(C.side=qe,C.needsUpdate=!0,ks(C,B,Y),C.side=Ii,C.needsUpdate=!0,ks(C,B,Y),C.side=Re):ks(C,B,Y)}this.compile=function(C,B,Q=null){Q===null&&(Q=C),I!==null&&I.renderStart(C,B,Q),_=it.get(Q),_.init(B),g.push(_),Q.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(_.pushLight(Z),Z.castShadow&&_.pushShadow(Z))}),C!==Q&&C.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(_.pushLight(Z),Z.castShadow&&_.pushShadow(Z))}),_.setupLights(),I!==null&&I.updateLights(_.state.lightsArray),me=this.localClippingEnabled,ce=st.init(this.clippingPlanes,me),ce===!0&&st.setGlobalState(this.clippingPlanes,B),I!==null&&xt.render(_.state.shadowsArray,Q,B);let Y=new Set;return C.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let bt=Z.material;if(bt)if(Array.isArray(bt))for(let At=0;At<bt.length;At++){let _t=bt[At];ih(_t,Q,B,Z),Y.add(_t)}else ih(bt,Q,B,Z),Y.add(bt)}),_=g.pop(),I!==null&&I.renderEnd(),Y},this.compileAsync=function(C,B,Q=null){let Y=this.compile(C,B,Q);return new Promise(Z=>{function bt(){if(Y.forEach(function(At){let Et=zt.get(At).currentProgram;(Et===void 0||Et.isReady())&&Y.delete(At)}),Y.size===0){Z(C);return}setTimeout(bt,10)}Se.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let sl=null;function wf(C){sl&&sl(C)}function sh(){Fi.stop()}function rh(){Fi.start()}let Fi=new Qu;Fi.setAnimationLoop(wf),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(C){sl=C,ut.setAnimationLoop(C),C===null?Fi.stop():Fi.start()},ut.addEventListener("sessionstart",sh),ut.addEventListener("sessionend",rh),this.render=function(C,B){if(B!==void 0&&B.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;I!==null&&I.renderStart(C,B);let Q=ut.enabled===!0&&ut.isPresenting===!0,Y=y!==null&&(tt===null||Q)&&y.begin(w,tt);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(B),B=ut.getCamera()),C.isScene===!0&&C.onBeforeRender(w,C,B,tt),_=it.get(C,g.length),_.init(B),_.state.textureUnits=Vt.getTextureUnits(),g.push(_),_e.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?It.setFromArrayCamera(B):Nt.setFromProjectionMatrix(_e,En,B.reversedDepth),me=this.localClippingEnabled,ce=st.init(this.clippingPlanes,me),b=Mt.get(C,p.length),b.init(),p.push(b),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let At=w.xr.getDepthSensingMesh();At!==null&&rl(At,B,-1/0,w.sortObjects)}rl(C,B,0,w.sortObjects),b.finish(),I!==null&&I.updateLights(_.state.lightsArray),w.sortObjects===!0&&b.sort(j,ft),Ve=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Ve&&U.addToRenderList(b,C),this.info.autoReset===!0&&this.info.reset(),ce===!0&&st.beginShadows();let Z=_.state.shadowsArray;if(xt.render(Z,C,B),ce===!0&&st.endShadows(),(Y&&y.hasRenderPass())===!1){let At=b.opaque,_t=b.transmissive;if(_.setupLights(),B.isArrayCamera){let Et=B.cameras;if(_t.length>0)for(let Pt=0,qt=Et.length;Pt<qt;Pt++){let ne=Et[Pt];oh(At,_t,C,ne)}Ve&&U.render(C);for(let Pt=0,qt=Et.length;Pt<qt;Pt++){let ne=Et[Pt];ah(b,C,ne,ne.viewport)}}else _t.length>0&&oh(At,_t,C,B),Ve&&U.render(C),ah(b,C,B)}tt!==null&&O===0&&(Vt.updateMultisampleRenderTarget(tt),Vt.updateRenderTargetMipmap(tt)),Y&&y.end(w),C.isScene===!0&&C.onAfterRender(w,C,B),gt.resetDefaultState(),q=-1,X=null,g.pop(),g.length>0?(_=g[g.length-1],Vt.setTextureUnits(_.state.textureUnits),ce===!0&&st.setGlobalState(w.clippingPlanes,_.state.camera)):_=null,p.pop(),p.length>0?b=p[p.length-1]:b=null,I!==null&&I.renderEnd()};function rl(C,B,Q,Y){if(C.visible===!1)return;if(C.layers.test(B.layers)){if(C.isGroup)Q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(B);else if(C.isLight)_.pushLight(C),C.castShadow&&_.pushShadow(C);else if(C.isSprite){let At=B.isArrayCamera?It:Nt;if(!C.frustumCulled||C.intersectsFrustum(At)){Y&&Ie.setFromMatrixPosition(C.matrixWorld).applyMatrix4(_e);let _t=ct.update(C),Et=C.material;Et.visible&&b.push(C,_t,Et,Q,Ie.z,null,B)}}else if(C.isMesh||C.isLine||C.isPoints){let At=B.isArrayCamera?It:Nt;if(!C.frustumCulled||C.intersectsFrustum(At)){let _t=ct.update(C),Et=C.material;if(Y&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ie.copy(C.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Ie.copy(_t.boundingSphere.center)),Ie.applyMatrix4(C.matrixWorld).applyMatrix4(_e)),Array.isArray(Et)){let Pt=_t.groups;for(let qt=0,ne=Pt.length;qt<ne;qt++){let Rt=Pt[qt],ie=Et[Rt.materialIndex];ie&&ie.visible&&b.push(C,_t,ie,Q,Ie.z,Rt,B)}}else Et.visible&&b.push(C,_t,Et,Q,Ie.z,null,B)}}}let bt=C.children;for(let At=0,_t=bt.length;At<_t;At++)rl(bt[At],B,Q,Y)}function ah(C,B,Q,Y){let{opaque:Z,transmissive:bt,transparent:At}=C;_.setupLightsView(Q),ce===!0&&st.setGlobalState(w.clippingPlanes,Q),Y&&St.viewport(K.copy(Y)),Z.length>0&&Or(Z,B,Q),bt.length>0&&Or(bt,B,Q),At.length>0&&Or(At,B,Q),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function oh(C,B,Q,Y){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[Y.id]===void 0){let Rt=Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[Y.id]=new vn(1,1,{generateMipmaps:!0,type:Rt?zn:cn,minFilter:ui,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:se.workingColorSpace})}let bt=_.state.transmissionRenderTarget[Y.id],At=Y.viewport||K;bt.setSize(At.z*w.transmissionResolutionScale,At.w*w.transmissionResolutionScale);let _t=w.getRenderTarget(),Et=w.getActiveCubeFace(),Pt=w.getActiveMipmapLevel();w.setRenderTarget(bt),w.getClearColor(J),k=w.getClearAlpha(),k<1&&w.setClearColor(16777215,.5),w.clear(),Ve&&U.render(Q);let qt=w.toneMapping;w.toneMapping=qn;let ne=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),_.setupLightsView(Y),ce===!0&&st.setGlobalState(w.clippingPlanes,Y),Or(C,Q,Y),Vt.updateMultisampleRenderTarget(bt),Vt.updateRenderTargetMipmap(bt),Se.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let ie=0,Pe=B.length;ie<Pe;ie++){let ye=B[ie],{object:ge,geometry:Ze,material:Ct,group:nn}=ye;if(Ct.side===Re&&ge.layers.test(Y.layers)){let he=Ct.side;Ct.side=qe,Ct.needsUpdate=!0,lh(ge,Q,Y,Ze,Ct,nn),Ct.side=he,Ct.needsUpdate=!0,Rt=!0}}Rt===!0&&(Vt.updateMultisampleRenderTarget(bt),Vt.updateRenderTargetMipmap(bt))}w.setRenderTarget(_t,Et,Pt),w.setClearColor(J,k),ne!==void 0&&(Y.viewport=ne),w.toneMapping=qt}function Or(C,B,Q){let Y=B.isScene===!0?B.overrideMaterial:null;for(let Z=0,bt=C.length;Z<bt;Z++){let At=C[Z],{object:_t,geometry:Et,group:Pt}=At,qt=At.material;qt.allowOverride===!0&&Y!==null&&(qt=Y),_t.layers.test(Q.layers)&&lh(_t,B,Q,Et,qt,Pt)}}function lh(C,B,Q,Y,Z,bt){I!==null&&Z.isNodeMaterial&&I.setObject(C,Z),C.onBeforeRender(w,B,Q,Y,Z,bt),C.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Z.onBeforeRender(w,B,Q,Y,C,bt),Z.transparent===!0&&Z.side===Re&&Z.forceSinglePass===!1?(Z.side=qe,Z.needsUpdate=!0,w.renderBufferDirect(Q,B,Y,Z,C,bt),Z.side=Ii,Z.needsUpdate=!0,w.renderBufferDirect(Q,B,Y,Z,C,bt),Z.side=Re):w.renderBufferDirect(Q,B,Y,Z,C,bt),C.onAfterRender(w,B,Q,Y,Z,bt)}function ch(C){let B=0;for(let Q of C)Q.texture!==null&&B++;return B}function ks(C,B,Q){B.isScene!==!0&&(B=$e);let Y=zt.get(C),Z=_.state.lights,bt=_.state.shadowsArray,At=Z.state.version,_t=at.getParameters(C,Z.state,bt,B,Q,_.state.lightProbeGridArray),Et=at.getProgramCacheKey(_t),Pt=Y.programs;Y.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?B.environment:null,Y.fog=B.fog;let qt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Y.envMap=D.get(C.envMap||Y.environment,qt),Y.envMapRotation=Y.environment!==null&&C.envMap===null?B.environmentRotation:C.envMapRotation,Pt===void 0&&(C.addEventListener("dispose",pe),Pt=new Map,Y.programs=Pt,Y.programVariants=new Map);let ne=Pt.get(Et);if(ne!==void 0){if(Y.currentProgram===ne&&Y.lightsStateVersion===At)return uh(C,_t),ne}else _t.uniforms=at.getUniforms(C),I!==null&&C.isNodeMaterial&&I.build(C,Q,_t),C.onBeforeCompile(_t,w),ne=at.acquireProgram(_t,Et),Pt.set(Et,ne),Y.uniforms=_t.uniforms;let Rt=Y.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Rt.clippingPlanes=st.uniform),uh(C,_t),Y.needsLights=Cf(C),Y.lightsStateVersion=At,Y.needsLights&&(Rt.ambientLightColor.value=Z.state.ambient,Rt.lightProbe.value=Z.state.probe,Rt.sunLights.value=Z.state.sun,Rt.sunLightShadows.value=Z.state.sunShadow,Rt.directionalLights.value=Z.state.directional,Rt.directionalLightShadows.value=Z.state.directionalShadow,Rt.spotLights.value=Z.state.spot,Rt.spotLightShadows.value=Z.state.spotShadow,Rt.rectAreaLights.value=Z.state.rectArea,Rt.ltc_1.value=Z.state.rectAreaLTC1,Rt.ltc_2.value=Z.state.rectAreaLTC2,Rt.pointLights.value=Z.state.point,Rt.pointLightShadows.value=Z.state.pointShadow,Rt.hemisphereLights.value=Z.state.hemi,Rt.sunShadowMatrix.value=Z.state.sunShadowMatrix,Rt.sunShadowCascade.value=Z.state.sunShadowCascade,Rt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Rt.spotLightMatrix.value=Z.state.spotLightMatrix,Rt.spotLightMap.value=Z.state.spotLightMap,Rt.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=ch(_.state.lightProbeGridArray),Y.currentProgram=ne,Y.uniformsList=null,ne}function Ef(C,B,Q,Y,Z){let bt=zt.get(C),At=bt.currentProgram.id+","+Y+","+Z,_t=bt.programVariants.get(At);return _t===void 0?(_t=ks(C,B,Q),bt.programVariants.set(At,_t)):(bt.currentProgram=_t,bt.uniformsList=null,bt.outputColorSpace=Y,bt.toneMapping=Z),_t}function hh(C){if(C.uniformsList===null){let B=C.currentProgram.getUniforms();C.uniformsList=Us.seqWithValue(B.seq,C.uniforms)}return C.uniformsList}function uh(C,B){let Q=zt.get(C);Q.outputColorSpace=B.outputColorSpace,Q.batching=B.batching,Q.batchingColor=B.batchingColor,Q.instancing=B.instancing,Q.instancingColor=B.instancingColor,Q.instancingMorph=B.instancingMorph,Q.skinning=B.skinning,Q.morphTargets=B.morphTargets,Q.morphNormals=B.morphNormals,Q.morphColors=B.morphColors,Q.morphTargetsCount=B.morphTargetsCount,Q.numClippingPlanes=B.numClippingPlanes,Q.numIntersection=B.numClipIntersection,Q.vertexAlphas=B.vertexAlphas,Q.vertexTangents=B.vertexTangents,Q.toneMapping=B.toneMapping}function Af(C,B,Q,Y,Z){B.isScene!==!0&&(B=$e),Vt.resetTextureUnits();let bt=B.fog,At=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?B.environment:null,_t=tt===null?w.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:se.workingColorSpace,Et=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Pt=D.get(Y.envMap||At,Et),qt=Y.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ne=!!Q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Rt=!!Q.morphAttributes.position,ie=!!Q.morphAttributes.normal,Pe=!!Q.morphAttributes.color,ye=qn;Y.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(ye=w.toneMapping);let ge=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ze=ge!==void 0?ge.length:0,Ct=zt.get(Y),nn=_.state.lights;if(ce===!0&&(me===!0||C!==X)){let Ae=C===X&&Y.id===q;st.setState(Y,C,Ae)}let he=!1,Oi=!1;Y.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==nn.state.version||Z.isBatchedMesh&&Ct.batching===!1||!Z.isBatchedMesh&&Ct.batching===!0||Z.isBatchedMesh&&Ct.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ct.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ct.instancing===!1||!Z.isInstancedMesh&&Ct.instancing===!0||Z.isSkinnedMesh&&Ct.skinning===!1||!Z.isSkinnedMesh&&Ct.skinning===!0||Z.isInstancedMesh&&Ct.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ct.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ct.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ct.instancingMorph===!1&&Z.morphTexture!==null||Ct.envMap!==Pt||Y.fog===!0&&Ct.fog!==bt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==st.numPlanes||Ct.numIntersection!==st.numIntersection)||Ct.vertexAlphas!==qt||Ct.vertexTangents!==ne||Ct.morphTargets!==Rt||Ct.morphNormals!==ie||Ct.morphColors!==Pe||Ct.morphTargetsCount!==Ze||Ct.numLightProbeGrids!==ch(_.state.lightProbeGridArray)?he=!0:(Ct.outputColorSpace!==_t||Ct.toneMapping!==ye)&&(Oi=!0):(he=!0,Ct.__version=Y.version);let Je=Ct.currentProgram;(he===!0||Oi===!0)&&(Je=Oi===!0?Ef(Y,B,Z,_t,ye):ks(Y,B,Z),I&&Y.isNodeMaterial&&I.onUpdateProgram(Y,Je,Ct));let Br=!1,vi=!1,Bi=!1,le=Je.getUniforms(),We=Ct.uniforms;if(St.useProgram(Je.program)&&(Br=!0,vi=!0,Bi=!0),Y.id!==q&&(q=Y.id,vi=!0),Br||X!==C){St.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),le.setValue(V,"projectionMatrix",C.projectionMatrix),le.setValue(V,"viewMatrix",C.matrixWorldInverse);let ze=le.map.cameraPosition;ze!==void 0&&ze.setValue(V,pn.setFromMatrixPosition(C.matrixWorld)),Te.logarithmicDepthBuffer&&le.setValue(V,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&le.setValue(V,"isOrthographic",C.isOrthographicCamera===!0),X!==C&&(X=C,vi=!0,Bi=!0)}if(Ct.needsLights&&(nn.state.sunShadowMap.length>0&&le.setValue(V,"sunShadowMap",nn.state.sunShadowMap,Vt),nn.state.directionalShadowMap.length>0&&le.setValue(V,"directionalShadowMap",nn.state.directionalShadowMap,Vt),nn.state.spotShadowMap.length>0&&le.setValue(V,"spotShadowMap",nn.state.spotShadowMap,Vt),nn.state.pointShadowMap.length>0&&le.setValue(V,"pointShadowMap",nn.state.pointShadowMap,Vt)),Z.isSkinnedMesh){le.setOptional(V,Z,"bindMatrix"),le.setOptional(V,Z,"bindMatrixInverse");let Ae=Z.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),le.setValue(V,"boneTexture",Ae.boneTexture,Vt))}Z.isBatchedMesh&&(le.setOptional(V,Z,"batchingTexture"),le.setValue(V,"batchingTexture",Z._matricesTexture,Vt),le.setOptional(V,Z,"batchingIdTexture"),le.setValue(V,"batchingIdTexture",Z._indirectTexture,Vt),le.setOptional(V,Z,"batchingColorTexture"),Z._colorsTexture!==null&&le.setValue(V,"batchingColorTexture",Z._colorsTexture,Vt));let Pn=Q.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&rt.update(Z,Q,Je),(vi||Ct.receiveShadow!==Z.receiveShadow)&&(Ct.receiveShadow=Z.receiveShadow,le.setValue(V,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&B.environment!==null&&(We.envMapIntensity.value=B.environmentIntensity),We.dfgLUT!==void 0&&(We.dfgLUT.value=fv()),vi){if(le.setValue(V,"toneMappingExposure",w.toneMappingExposure),Ct.needsLights&&Rf(We,Bi),bt&&Y.fog===!0&&mt.refreshFogUniforms(We,bt),mt.refreshMaterialUniforms(We,Y,H,G,_.state.transmissionRenderTarget[C.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let Ae=T,ze=0;for(let ei of _.state.lightProbeGridArray)ei.texture!==null&&(Ae.textures[ze]=ei.texture,Ae.min[ze]=ei.boundingBox.min,Ae.max[ze]=ei.boundingBox.max,Ae.resolution[ze]=ei.resolution,ze++);for(let ei in Ae)Ae[ei].length=ze;We.probesSH.value=Ae.textures,We.probesMin.value=Ae.min,We.probesMax.value=Ae.max,We.probesResolution.value=Ae.resolution}Us.upload(V,hh(Ct),We,Vt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Us.upload(V,hh(Ct),We,Vt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&le.setValue(V,"center",Z.center),le.setValue(V,"modelViewMatrix",Z.modelViewMatrix),le.setValue(V,"normalMatrix",Z.normalMatrix),le.setValue(V,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let Ae=Y.uniformsGroups;for(let ze=0,ei=Ae.length;ze<ei;ze++){let fh=Ae[ze];Dt.update(fh,Je),Dt.bind(fh,Je)}}return Je}function Rf(C,B){C.ambientLightColor.needsUpdate=B,C.lightProbe.needsUpdate=B,C.sunLights.needsUpdate=B,C.sunLightShadows.needsUpdate=B,C.directionalLights.needsUpdate=B,C.directionalLightShadows.needsUpdate=B,C.pointLights.needsUpdate=B,C.pointLightShadows.needsUpdate=B,C.spotLights.needsUpdate=B,C.spotLightShadows.needsUpdate=B,C.rectAreaLights.needsUpdate=B,C.hemisphereLights.needsUpdate=B}function Cf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(C,B,Q){let Y=zt.get(C);Y.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),zt.get(C.texture).__webglTexture=B,zt.get(C.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:Q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,B){let Q=zt.get(C);Q.__webglFramebuffer=B,Q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(C,B=0,Q=0){tt=C,N=B,O=Q;let Y=null,Z=!1,bt=!1;if(C){let _t=zt.get(C);if(_t.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(V.FRAMEBUFFER,_t.__webglFramebuffer),K.copy(C.viewport),ot.copy(C.scissor),dt=C.scissorTest,St.viewport(K),St.scissor(ot),St.setScissorTest(dt),q=-1;return}else if(_t.__webglFramebuffer===void 0)Vt.setupRenderTarget(C);else if(_t.__hasExternalTextures)Vt.rebindTextures(C,zt.get(C.texture).__webglTexture,zt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let qt=C.depthTexture;if(_t.__boundDepthTexture!==qt){if(qt!==null&&zt.has(qt)&&(C.width!==qt.image.width||C.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(C)}}let Et=C.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(bt=!0);let Pt=zt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Pt[B])?Y=Pt[B][Q]:Y=Pt[B],Z=!0):C.samples>0&&Vt.useMultisampledRTT(C)===!1?Y=zt.get(C).__webglMultisampledFramebuffer:Array.isArray(Pt)?Y=Pt[Q]:Y=Pt,K.copy(C.viewport),ot.copy(C.scissor),dt=C.scissorTest}else K.copy(lt).multiplyScalar(H).floor(),ot.copy(yt).multiplyScalar(H).floor(),dt=Ft;if(Q!==0&&(Y=L),St.bindFramebuffer(V.FRAMEBUFFER,Y)&&St.drawBuffers(C,Y),St.viewport(K),St.scissor(ot),St.setScissorTest(dt),Z){let _t=zt.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+B,_t.__webglTexture,Q)}else if(bt){let _t=B;for(let Et=0;Et<C.textures.length;Et++){let Pt=zt.get(C.textures[Et]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Et,Pt.__webglTexture,Q,_t)}}else if(C!==null&&Q!==0){let _t=zt.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,_t.__webglTexture,Q)}q=-1};function dh(C){let B=zt.get(C);return(B.__readFormat!==C.format||B.__readType!==C.type)&&(B.__readFormat=C.format,B.__readType=C.type,B.__formatReadable=Te.textureFormatReadable(C.format),B.__typeReadable=Te.textureTypeReadable(C.type)),B}this.readRenderTargetPixels=function(C,B,Q,Y,Z,bt,At,_t=0){if(!(C&&C.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=zt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&At!==void 0&&(Et=Et[At],Array.isArray(Et)&&(Et=Et[0])),Et){St.bindFramebuffer(V.FRAMEBUFFER,Et);try{let Pt=C.textures[_t],qt=Pt.format,ne=Pt.type;C.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+_t);let Rt=dh(Pt);if(Rt.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Rt.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=C.width-Y&&Q>=0&&Q<=C.height-Z&&V.readPixels(B,Q,Y,Z,pt.convert(qt),pt.convert(ne),bt)}finally{let Pt=tt!==null?zt.get(tt).__webglFramebuffer:null;St.bindFramebuffer(V.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(C,B,Q,Y,Z,bt,At,_t=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=zt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&At!==void 0&&(Et=Et[At],Array.isArray(Et)&&(Et=Et[0])),Et)if(B>=0&&B<=C.width-Y&&Q>=0&&Q<=C.height-Z){St.bindFramebuffer(V.FRAMEBUFFER,Et);let Pt=C.textures[_t],qt=Pt.format,ne=Pt.type;C.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+_t);let Rt=dh(Pt);if(Rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,ie),V.bufferData(V.PIXEL_PACK_BUFFER,bt.byteLength,V.STREAM_READ),V.readPixels(B,Q,Y,Z,pt.convert(qt),pt.convert(ne),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let Pe=tt!==null?zt.get(tt).__webglFramebuffer:null;St.bindFramebuffer(V.FRAMEBUFFER,Pe);let ye=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await wu(V,ye,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,ie),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,bt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(ie),V.deleteSync(ye),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,B=null,Q=0){let Y=Math.pow(2,-Q),Z=Math.floor(C.image.width*Y),bt=Math.floor(C.image.height*Y),At=B!==null?B.x:0,_t=B!==null?B.y:0;Vt.setTexture2D(C,0),V.copyTexSubImage2D(V.TEXTURE_2D,Q,0,0,At,_t,Z,bt),St.unbindTexture()},this.copyTextureToTexture=function(C,B,Q=null,Y=null,Z=0,bt=0){let At,_t,Et,Pt,qt,ne,Rt,ie,Pe,ye=C.isCompressedTexture?C.mipmaps[bt]:C.image;if(Q!==null)At=Q.max.x-Q.min.x,_t=Q.max.y-Q.min.y,Et=Q.isBox3?Q.max.z-Q.min.z:1,Pt=Q.min.x,qt=Q.min.y,ne=Q.isBox3?Q.min.z:0;else{let le=Math.pow(2,-Z);At=Math.floor(ye.width*le),_t=Math.floor(ye.height*le),C.isDataArrayTexture?Et=ye.depth:C.isData3DTexture?Et=Math.floor(ye.depth*le):Et=1,Pt=0,qt=0,ne=0}Y!==null?(Rt=Y.x,ie=Y.y,Pe=Y.z):(Rt=0,ie=0,Pe=0);let ge=pt.convert(B.format),Ze=pt.convert(B.type),Ct;B.isData3DTexture?(Vt.setTexture3D(B,0),Ct=V.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Vt.setTexture2DArray(B,0),Ct=V.TEXTURE_2D_ARRAY):(Vt.setTexture2D(B,0),Ct=V.TEXTURE_2D),St.activeTexture(V.TEXTURE0),St.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,B.flipY),St.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),St.pixelStorei(V.UNPACK_ALIGNMENT,B.unpackAlignment);let nn=St.getParameter(V.UNPACK_ROW_LENGTH),he=St.getParameter(V.UNPACK_IMAGE_HEIGHT),Oi=St.getParameter(V.UNPACK_SKIP_PIXELS),Je=St.getParameter(V.UNPACK_SKIP_ROWS),Br=St.getParameter(V.UNPACK_SKIP_IMAGES);St.pixelStorei(V.UNPACK_ROW_LENGTH,ye.width),St.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ye.height),St.pixelStorei(V.UNPACK_SKIP_PIXELS,Pt),St.pixelStorei(V.UNPACK_SKIP_ROWS,qt),St.pixelStorei(V.UNPACK_SKIP_IMAGES,ne);let vi=C.isDataArrayTexture||C.isData3DTexture,Bi=B.isDataArrayTexture||B.isData3DTexture;if(C.isDepthTexture){let le=zt.get(C),We=zt.get(B),Pn=zt.get(le.__renderTarget),Ae=zt.get(We.__renderTarget);St.bindFramebuffer(V.READ_FRAMEBUFFER,Pn.__webglFramebuffer),St.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let ze=0;ze<Et;ze++)vi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,zt.get(C).__webglTexture,Z,ne+ze),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,zt.get(B).__webglTexture,bt,Pe+ze)),V.blitFramebuffer(Pt,qt,Pt+At,qt+_t,Rt,ie,Rt+At,ie+_t,V.DEPTH_BUFFER_BIT,V.NEAREST);St.bindFramebuffer(V.READ_FRAMEBUFFER,null),St.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Z!==0||C.isRenderTargetTexture||zt.has(C)){let le=zt.get(C),We=zt.get(B);St.bindFramebuffer(V.READ_FRAMEBUFFER,P),St.bindFramebuffer(V.DRAW_FRAMEBUFFER,F);for(let Pn=0;Pn<Et;Pn++)vi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,le.__webglTexture,Z,ne+Pn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,le.__webglTexture,Z),Bi?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,We.__webglTexture,bt,Pe+Pn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,We.__webglTexture,bt),Z!==0?V.blitFramebuffer(Pt,qt,Pt+At,qt+_t,Rt,ie,Rt+At,ie+_t,V.COLOR_BUFFER_BIT,V.NEAREST):Bi?V.copyTexSubImage3D(Ct,bt,Rt,ie,Pe+Pn,Pt,qt,At,_t):V.copyTexSubImage2D(Ct,bt,Rt,ie,Pt,qt,At,_t);St.bindFramebuffer(V.READ_FRAMEBUFFER,null),St.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Bi?C.isDataTexture||C.isData3DTexture?V.texSubImage3D(Ct,bt,Rt,ie,Pe,At,_t,Et,ge,Ze,ye.data):B.isCompressedArrayTexture?V.compressedTexSubImage3D(Ct,bt,Rt,ie,Pe,At,_t,Et,ge,ye.data):V.texSubImage3D(Ct,bt,Rt,ie,Pe,At,_t,Et,ge,Ze,ye):C.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,bt,Rt,ie,At,_t,ge,Ze,ye.data):C.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,bt,Rt,ie,ye.width,ye.height,ge,ye.data):V.texSubImage2D(V.TEXTURE_2D,bt,Rt,ie,At,_t,ge,Ze,ye);St.pixelStorei(V.UNPACK_ROW_LENGTH,nn),St.pixelStorei(V.UNPACK_IMAGE_HEIGHT,he),St.pixelStorei(V.UNPACK_SKIP_PIXELS,Oi),St.pixelStorei(V.UNPACK_SKIP_ROWS,Je),St.pixelStorei(V.UNPACK_SKIP_IMAGES,Br),bt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&V.generateMipmap(Ct),St.unbindTexture()},this.initRenderTarget=function(C){zt.get(C).__webglFramebuffer===void 0&&Vt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Vt.setTextureCube(C,0):C.isData3DTexture?Vt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Vt.setTexture2DArray(C,0):Vt.setTexture2D(C,0),St.unbindTexture()},this.resetState=function(){N=0,O=0,tt=null,St.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var ud="turbokart.settings.v1",dd="turbokart.records.v1",hd={masterVolume:.8,musicVolume:.55,sfxVolume:.9,quality:null,splitLayout:"auto",dynamicResolution:!0,showFps:!1,cameraDistance:1,deadzone:.15,steerCurve:1.3,vibration:!0,difficulty:"normal",laps:3,bindings:{},keyboard:null,lastCharacter:0,lastBody:0,players:1,p2Character:1,p2Body:2};function Ic(){let s=navigator.userAgent||"",t=navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;return/iPhone|iPad|iPod|Android|Mobile/i.test(s)||t}function Cc(s,t){let e=Array.isArray(s)?[...s]:{...s};if(!t||typeof t!="object")return e;for(let n of Object.keys(t)){let i=t[n];i&&typeof i=="object"&&!Array.isArray(i)&&s[n]&&typeof s[n]=="object"&&!Array.isArray(s[n])?e[n]=Cc(s[n],i):e[n]=i}return e}function fd(){let s;try{let t=localStorage.getItem(ud);s=Cc(hd,t?JSON.parse(t):{})}catch(t){console.warn("Falha ao carregar configura\xE7\xF5es",t),s=Cc(hd,{})}return s.quality||(s.quality=Ic()?"medium":"high"),s}function pd(s){try{localStorage.setItem(ud,JSON.stringify(s))}catch(t){console.warn(t)}}function md(){try{return JSON.parse(localStorage.getItem(dd)||"{}")}catch{return{}}}function gd(s){try{localStorage.setItem(dd,JSON.stringify(s))}catch(t){console.warn(t)}}var Fo=[{id:"steerLeft",label:"Virar \xE0 esquerda",group:"race",analog:!0},{id:"steerRight",label:"Virar \xE0 direita",group:"race",analog:!0},{id:"accelerate",label:"Acelerar",group:"race",analog:!0},{id:"brake",label:"Frear / R\xE9",group:"race",analog:!0},{id:"drift",label:"Derrapagem (Drift)",group:"race"},{id:"item",label:"Usar item",group:"race"},{id:"lookBack",label:"Olhar para tr\xE1s",group:"race"},{id:"horn",label:"Buzina",group:"race"},{id:"throwForward",label:"Mirar item p/ frente",group:"race"},{id:"pause",label:"Pausar (Start/Menu)",group:"system"},{id:"options",label:"Op\xE7\xF5es (Select/View)",group:"system"},{id:"confirm",label:"Menu: confirmar",group:"menu"},{id:"back",label:"Menu: voltar",group:"menu"},{id:"menuUp",label:"Menu: cima",group:"menu"},{id:"menuDown",label:"Menu: baixo",group:"menu"},{id:"menuLeft",label:"Menu: esquerda",group:"menu"},{id:"menuRight",label:"Menu: direita",group:"menu"}],un=Fo.map(s=>s.id),ue=s=>({t:"button",i:s}),hn=(s,t,e=0)=>({t:"axis",i:s,d:t,rest:e}),ts=(s,t)=>({t:"hat",i:s,dir:t});function Pr(){return{steerLeft:[hn(0,-1),ue(14)],steerRight:[hn(0,1),ue(15)],accelerate:[ue(7)],brake:[ue(6)],drift:[ue(0),ue(5)],item:[ue(1),ue(4)],lookBack:[ue(2)],horn:[ue(3)],throwForward:[hn(1,-1),ue(12)],pause:[ue(9)],options:[ue(8)],confirm:[ue(0)],back:[ue(1)],menuUp:[hn(1,-1),ue(12)],menuDown:[hn(1,1),ue(13)],menuLeft:[hn(0,-1),ue(14)],menuRight:[hn(0,1),ue(15)]}}function Pc(s){let t=s?s.buttons.length:16,e=s?s.axes.length:4,n=s?pv(s):-1,i={steerLeft:[hn(0,-1)],steerRight:[hn(0,1)],accelerate:[ue(Math.min(7,t-1))],brake:[ue(Math.min(6,t-1))],drift:[ue(0)],item:[ue(1)],lookBack:[ue(2)],horn:[ue(3)],throwForward:[hn(1,-1)],pause:[ue(Math.min(9,t-1))],options:[ue(Math.min(8,t-1))],confirm:[ue(0)],back:[ue(1)],menuUp:[hn(1,-1)],menuDown:[hn(1,1)],menuLeft:[hn(0,-1)],menuRight:[hn(0,1)]};return n>=0&&(i.steerLeft.push(ts(n,"left")),i.steerRight.push(ts(n,"right")),i.menuUp.push(ts(n,"up")),i.menuDown.push(ts(n,"down")),i.menuLeft.push(ts(n,"left")),i.menuRight.push(ts(n,"right")),i.throwForward.push(ts(n,"up"))),e<2&&(i.menuUp=[ue(12)],i.menuDown=[ue(13)]),i}function pv(s){for(let t=0;t<s.axes.length;t++){let e=s.axes[t];if(e>1.1&&e<1.5)return t}return-1}var mv=[{v:-1,d:["up"]},{v:-.714,d:["up","right"]},{v:-.428,d:["right"]},{v:-.142,d:["down","right"]},{v:.142,d:["down"]},{v:.428,d:["down","left"]},{v:.714,d:["left"]},{v:1,d:["up","left"]}];function Lc(s){if(s===void 0||s>1.1||s<-1.1)return[];let t=null,e=.1;for(let n of mv){let i=Math.abs(n.v-s);i<e&&(e=i,t=n)}return t?t.d:[]}function Dc(s){return s?s.t==="button"?Uo[s.i]?`Bot\xE3o ${s.i} (${Uo[s.i]})`:`Bot\xE3o ${s.i}`:s.t==="axis"?`${Nc[s.i]||`Eixo ${s.i}`} ${s.d>0?"+":"\u2212"}`:s.t==="hat"?`D-pad (eixo ${s.i}) ${{up:"\u2191",down:"\u2193",left:"\u2190",right:"\u2192"}[s.dir]}`:s.t==="key"?`Tecla ${s.code}`:"?":"\u2014"}var Uo=["A","B","X","Y","LB","RB","LT","RT","View/Select","Menu/Start","L3","R3","D-pad \u2191","D-pad \u2193","D-pad \u2190","D-pad \u2192","Home"],Nc=["Anal\xF3g. esq. X","Anal\xF3g. esq. Y","Anal\xF3g. dir. X","Anal\xF3g. dir. Y"],xd={steerLeft:["ArrowLeft","KeyA"],steerRight:["ArrowRight","KeyD"],accelerate:["ArrowUp","KeyW"],brake:["ArrowDown","KeyS"],drift:["Space","ShiftLeft"],item:["KeyE","ControlLeft"],lookBack:["KeyQ"],horn:["KeyH"],throwForward:["KeyF"],pause:["Escape","KeyP"],options:["KeyO"],confirm:["Enter","Space"],back:["Escape","Backspace"],menuUp:["ArrowUp","KeyW"],menuDown:["ArrowDown","KeyS"],menuLeft:["ArrowLeft","KeyA"],menuRight:["ArrowRight","KeyD"]};var te=(s,t,e)=>s<t?t:s>e?e:s,gv=(s,t,e)=>s+(t-s)*e,Ge=(s,t,e,n)=>gv(s,t,1-Math.exp(-e*n));var Di=s=>{for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s};var bn=(s=0,t=1)=>s+Math.random()*(t-s);var vd=s=>s[Math.floor(Math.random()*s.length)];function pi(s){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Zn(s){if(!isFinite(s)||s<0)return"--:--.---";let t=Math.floor(s/60),e=Math.floor(s%60),n=Math.floor(s*1e3%1e3);return`${t}:${String(e).padStart(2,"0")}.${String(n).padStart(3,"0")}`}function _d(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,e}var xv=.55,Uc=.3,vv=70,_v=.38,yv=.11,Oo=class{constructor(t,e){this.settings=t,this.onSettingsChanged=e||(()=>{}),this.pads=new Map,this.activeIndex=-1,this.lastPadSnapshot=new Map,this.listeners={connect:[],disconnect:[],any:[]},this.keys=new Set,this.keyBindings=t.keyboard||xd,this.state={};for(let n of un)this.state[n]={value:0,pressed:!1,just:!1,released:!1,lastEdge:0,held:0,repeatT:0,repeatFire:!1};this.capture=null,this.lastDevice="keyboard",this.remotes=new Map,this.remoteProfile=Pr(),this.players=[new Bo(this,0),new Bo(this,1)],this.supported=typeof navigator<"u"&&typeof navigator.getGamepads=="function",this._bindDom()}_bindDom(){window.addEventListener("gamepadconnected",t=>{t.gamepad&&this._registerPad(t.gamepad)}),window.addEventListener("gamepaddisconnected",t=>{t.gamepad&&this._unregisterPad(t.gamepad.index)}),window.addEventListener("keydown",t=>{if(this.capture&&t.code==="Escape"){this.cancelCapture(),t.preventDefault();return}["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(t.code)&&t.preventDefault(),t.repeat||this.keys.add(t.code),this.lastDevice="keyboard",this._emit("any",{device:"keyboard"})}),window.addEventListener("keyup",t=>{this.keys.delete(t.code)}),window.addEventListener("blur",()=>{this.keys.clear()})}on(t,e){this.listeners[t].push(e)}_emit(t,e){for(let n of this.listeners[t])n(e)}_registerPad(t){let e=this.pads.get(t.index);if(e&&e.id===t.id)return;let n={id:t.id,index:t.index,mapping:t.mapping,connectedAt:performance.now(),buttons:t.buttons.length,axes:t.axes.length};this.pads.set(t.index,n),n.rest=Array.from(t.axes),this.activeIndex<0&&(this.activeIndex=t.index),this._ensureProfile(t),this._emit("connect",n)}_unregisterPad(t){let e=this.pads.get(t);if(e){if(this.pads.delete(t),this.lastPadSnapshot.delete(t),this.activeIndex===t){let n=this.pads.keys().next();this.activeIndex=n.done?-1:n.value}this._emit("disconnect",e)}}_ensureProfile(t){let e=this.settings.bindings;if(!e[t.id])e[t.id]={auto:!0,mapping:t.mapping,actions:t.mapping==="standard"?Pr():Pc(t)};else{let n=t.mapping==="standard"?Pr():Pc(t);for(let i of un)e[t.id].actions[i]||(e[t.id].actions[i]=n[i])}}getProfile(t){return t?(this._ensureProfile(t),this.settings.bindings[t.id]):null}resetProfile(t){t&&(delete this.settings.bindings[t.id],this._ensureProfile(t),this.onSettingsChanged())}setBinding(t,e,n){let i=this.getProfile(t);i.actions[e]=n,i.auto=!1,this.onSettingsChanged()}setRemote(t,e){let n=!this.remotes.has(t),i=this.remotes.get(t)||{id:t,buttons:new Array(17).fill(0),axes:[0,0,0,0],label:"Celular",connectedAt:performance.now()};return Object.assign(i,e),this.remotes.set(t,i),n&&this._emit("connect",{id:i.label,remote:!0,mapping:"standard",remoteId:t}),i}updateRemoteState(t,e,n){let i=this.remotes.get(t);i&&(e&&(i.buttons=e),n&&(i.axes=n),i.lastAt=this.clock||0)}removeRemote(t){let e=this.remotes.get(t);e&&(this.remotes.delete(t),this._emit("disconnect",{id:e.label,remote:!0,remoteId:t}))}assignment(){let t=Array.from(this.pads.values()).sort((r,a)=>r.connectedAt-a.connectedAt),e=Array.from(this.remotes.values()).sort((r,a)=>r.connectedAt-a.connectedAt),n=[{kind:"keyboard"}],i=[];return t.length?(n.push({kind:"pad",index:t[0].index,label:t[0].id}),e.length?i.push({kind:"remote",id:e[0].id,label:e[0].label}):t.length>1&&i.push({kind:"pad",index:t[1].index,label:t[1].id})):e.length&&(n.push({kind:"remote",id:e[0].id,label:e[0].label}),e[1]&&i.push({kind:"remote",id:e[1].id,label:e[1].label})),[n,i]}getActivePad(){if(!this.supported)return null;let t=navigator.getGamepads?navigator.getGamepads():[];if(this.activeIndex>=0&&t[this.activeIndex]&&t[this.activeIndex].connected)return t[this.activeIndex];for(let e of t)if(e&&e.connected)return e;return null}hasGamepad(){return this.pads.size>0}padList(){return Array.from(this.pads.values())}readDescriptor(t,e){if(!t||!e)return 0;if(e.t==="button"){let n=t.buttons[e.i];if(!n)return 0;let i=typeof n=="object"?Math.max(n.value||0,n.pressed?1:0):n?1:0;return te(i,0,1)}if(e.t==="axis"){let n=t.axes[e.i];if(n===void 0||n>1.05||n<-1.05)return 0;let i=e.rest||0,r=e.d>0?1-i:1+i;return r<.2?0:te((n-i)*e.d/r,0,1)}return e.t==="hat"&&Lc(t.axes[e.i]).includes(e.dir)?1:0}poll(t){this.clock=(this.clock||0)+t*1e3;let e=this.clock,n=null;if(this.supported){let l=navigator.getGamepads()||[],c=new Set;for(let h of l){if(!h||!h.connected)continue;c.add(h.index),(!this.pads.has(h.index)||this.pads.get(h.index).id!==h.id)&&this._registerPad(h);let f=this.lastPadSnapshot.get(h.index),d=!1;if(f){for(let u=0;u<h.buttons.length;u++){let m=h.buttons[u].value||(h.buttons[u].pressed?1:0);if(Math.abs(m-(f.b[u]||0))>.5){d=!0;break}}if(!d){for(let u=0;u<Math.min(h.axes.length,4);u++)if(Math.abs(h.axes[u]-(f.a[u]||0))>.6&&Math.abs(h.axes[u])>.6){d=!0;break}}}this.lastPadSnapshot.set(h.index,{b:h.buttons.map(u=>u.value||(u.pressed?1:0)),a:Array.from(h.axes)}),d&&(this.activeIndex=h.index,this.lastDevice="gamepad",this._emit("any",{device:"gamepad",index:h.index}))}for(let h of Array.from(this.pads.keys()))c.has(h)||this._unregisterPad(h);n=this.getActivePad()}this.capture&&(this._pollCapture(n,e),this.capture||(this._suppress=!0));let i=new Map,r={};for(let l of un){let c=this.keyBindings[l]||[],h=0;for(let f of c)if(this.keys.has(f)){h=1;break}r[l]=h}if(i.set("keyboard",r),this.supported&&!this.capture){let l=navigator.getGamepads()||[];for(let c of l){if(!c||!c.connected||!this.pads.has(c.index))continue;let h=this.getProfile(c),f={};for(let d of un){let u=0;for(let m of h.actions[d]||[]){let S=this.readDescriptor(c,m);S>u&&(u=S)}f[d]=u}i.set("pad:"+c.index,f)}}for(let l of this.remotes.values()){let c={buttons:l.buttons.map(f=>({value:f,pressed:f>.5})),axes:l.axes},h={};for(let f of un){let d=0;for(let u of this.remoteProfile[f]||[]){let m=this.readDescriptor(c,u);m>d&&(d=m)}h[f]=d}i.set("remote:"+l.id,h)}let a={};for(let l of un){let c=0;for(let h of i.values())h[l]>c&&(c=h[l]);a[l]=c}yd(this.state,a,t,e,this._suppress);let o=this.assignment();if(this.players.forEach((l,c)=>{let h=o[c];l.devices=h;let f={};for(let d of un){let u=0;for(let m of h){let S=m.kind==="keyboard"?"keyboard":m.kind==="pad"?"pad:"+m.index:"remote:"+m.id,x=i.get(S);x&&x[d]>u&&(u=x[d])}f[d]=u}yd(l.state,f,t,e,this._suppress)}),this._suppress&&(this._suppress=un.some(l=>this.state[l].value>Uc),this._suppress))for(let l of un)this.state[l].repeatFire=!1}value(t){return this.state[t].value}pressed(t){return this.state[t].pressed}justPressed(t){return this.state[t].just}justReleased(t){return this.state[t].released}repeat(t){return this.state[t].repeatFire}steer(){let t=this.state.steerRight.value-this.state.steerLeft.value,e=this.settings.deadzone,n=Math.abs(t);if(n<e)return 0;let i=te((n-e)/(1-e),0,1);return Math.sign(t)*Math.pow(i,this.settings.steerCurve)}consume(t){this.state[t].just=!1,this.state[t].repeatFire=!1}consumeAll(){for(let t of un)this.consume(t);for(let t of this.players)t.consumeAll()}startCapture(t,e){let n=this.getActivePad();this.capture={onCapture:t,onCancel:e,started:this.clock||0,armed:!1,baseAxes:n?Array.from(n.axes):[],baseButtons:n?n.buttons.map(i=>i.value):[],gpIndex:n?n.index:-1}}cancelCapture(){let t=this.capture;this.capture=null,t&&t.onCancel&&t.onCancel()}_pollCapture(t,e){let n=this.capture;if(t){if(!n.armed){let i=t.buttons.some(r=>r.value>.3||r.pressed);e-n.started>300&&!i&&(n.armed=!0,n.baseAxes=Array.from(t.axes),n.gpIndex=t.index);return}for(let i=0;i<t.buttons.length;i++){let r=t.buttons[i];if((r.value||0)>.6||r.pressed){this.capture=null,n.onCapture({t:"button",i},t);return}}for(let i=0;i<t.axes.length;i++){let r=n.baseAxes[i]??0,a=t.axes[i];if(r>1.1){let o=Lc(a);if(o.length===1){this.capture=null,n.onCapture({t:"hat",i,dir:o[0]},t);return}continue}if(Math.abs(a-r)>.6){let o=Math.abs(r)>.8?Math.sign(r):0,l=a-r>0?1:-1;this.capture=null,n.onCapture({t:"axis",i,d:l,rest:o},t);return}}}}rumblePad(t,e,n,i){try{let r=(navigator.getGamepads?navigator.getGamepads():[])[t],a=r&&r.vibrationActuator;a&&a.playEffect&&a.playEffect("dual-rumble",{duration:i,strongMagnitude:e,weakMagnitude:n}).catch(()=>{})}catch{}}rumble(t=.5,e=.5,n=120){if(!this.settings.vibration)return;let i=this.getActivePad();try{i&&i.vibrationActuator&&i.vibrationActuator.playEffect&&i.vibrationActuator.playEffect("dual-rumble",{duration:n,strongMagnitude:t,weakMagnitude:e}).catch(()=>{})}catch{}}};function Mv(){let s={};for(let t of un)s[t]={value:0,pressed:!1,just:!1,released:!1,lastEdge:0,held:0,repeatT:0,repeatFire:!1};return s}function yd(s,t,e,n,i){for(let r of un){let a=s[r],o=t[r]||0;a.value=o,a.just=!1,a.released=!1,a.repeatFire=!1;let l=a.pressed,c=l?o>Uc:o>xv;c!==l&&(n-a.lastEdge<vv?c=l:(a.lastEdge=n,c?a.just=!0:a.released=!0)),i&&(a.just=!1,a.released=!1,c=o>Uc,a.lastEdge=n),a.pressed=c,c?(a.held+=e,a.just?(a.repeatFire=!0,a.repeatT=_v):(a.repeatT-=e,a.repeatT<=0&&(a.repeatFire=!0,a.repeatT=yv))):a.held=0,i&&(a.repeatFire=!1)}}var Bo=class{constructor(t,e){this.mgr=t,this.index=e,this.state=Mv(),this.devices=[]}get settings(){return this.mgr.settings}get connected(){return this.devices.some(t=>t.kind!=="keyboard")}get lastDevice(){return this.devices.some(t=>t.kind==="remote")?"remote":this.devices.some(t=>t.kind==="pad")?this.mgr.lastDevice==="keyboard"&&this.index===0?"keyboard":"gamepad":"keyboard"}deviceLabel(){let t=this.devices.find(e=>e.kind!=="keyboard");return t?t.kind==="remote"?"\u{1F4F1} "+t.label:"\u{1F3AE} "+t.label:this.index===0?"Teclado":"Nenhum"}value(t){return this.state[t].value}pressed(t){return this.state[t].pressed}justPressed(t){return this.state[t].just}justReleased(t){return this.state[t].released}repeat(t){return this.state[t].repeatFire}steer(){let t=this.state.steerRight.value-this.state.steerLeft.value,e=this.mgr.settings.deadzone,n=Math.abs(t);if(n<e)return 0;let i=te((n-e)/(1-e),0,1);return Math.sign(t)*Math.pow(i,this.mgr.settings.steerCurve)}consume(t){this.state[t].just=!1,this.state[t].repeatFire=!1}consumeAll(){for(let t of un)this.consume(t)}rumble(t=.5,e=.5,n=120){if(this.mgr.settings.vibration){for(let i of this.devices)if(i.kind==="pad")this.mgr.rumblePad(i.index,t,e,n);else if(i.kind==="remote"){let r=this.mgr.remotes.get(i.id);r&&r.rumble&&r.rumble(t,n)}}}};var mi=s=>440*Math.pow(2,(s-69)/12),Md={menu:{bpm:108,root:60,scale:[0,2,4,7,9],prog:[0,5,3,4],lead:"triangle",bass:"sine",swing:.1,drums:"soft"},tropical:{bpm:126,root:62,scale:[0,2,4,7,9],prog:[0,3,4,3],lead:"triangle",bass:"triangle",swing:.12,drums:"reggae"},urban:{bpm:132,root:57,scale:[0,3,5,7,10],prog:[0,5,3,6],lead:"square",bass:"sawtooth",swing:.05,drums:"funk"},volcano:{bpm:144,root:50,scale:[0,1,3,5,7,8,10],prog:[0,1,0,6],lead:"sawtooth",bass:"sawtooth",swing:0,drums:"rock"},results:{bpm:116,root:60,scale:[0,2,4,5,7,9,11],prog:[0,3,4,0],lead:"triangle",bass:"sine",swing:.08,drums:"soft"}},bv=[0,2,4,5,7,9,11],zo=class{constructor(t){this.settings=t,this.ctx=null,this.enabled=!0,this.music=null,this.engines=[]}init(){if(this.ctx)return;let t=window.AudioContext||window.webkitAudioContext;if(!t){this.enabled=!1;return}try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}this.ctx=new t({latencyHint:"interactive"});let e=this.ctx;this.master=e.createGain(),this.comp=e.createDynamicsCompressor(),this.comp.threshold.value=-14,this.comp.ratio.value=4,this.master.connect(this.comp),this.comp.connect(e.destination),this.sfxBus=e.createGain(),this.sfxBus.connect(this.master),this.musicBus=e.createGain(),this.musicBus.connect(this.master);let n=e.sampleRate*2;this.noiseBuf=e.createBuffer(1,n,e.sampleRate);let i=this.noiseBuf.getChannelData(0);for(let r=0;r<n;r++)i[r]=Math.random()*2-1;this.applyVolumes()}resume(){this.ctx||this.init(),this.ctx&&this.ctx.state!=="running"&&this.ctx.state!=="closed"&&this.ctx.resume().catch(()=>{})}get running(){return this.ctx&&this.ctx.state==="running"}applyVolumes(){if(!this.ctx)return;let t=this.settings;this.master.gain.value=t.masterVolume,this.sfxBus.gain.value=t.sfxVolume,this.musicBus.gain.value=t.musicVolume*.55}_tone({f:t=440,f2:e=null,dur:n=.15,type:i="square",vol:r=.2,at:a=0,attack:o=.005,bus:l=null,pan:c=0,curve:h="exp"}){let f=this.ctx;if(!f)return;let d=f.currentTime+a,u=f.createOscillator(),m=f.createGain();u.type=i,u.frequency.setValueAtTime(t,d),e&&(h==="exp"?u.frequency.exponentialRampToValueAtTime(Math.max(20,e),d+n):u.frequency.linearRampToValueAtTime(e,d+n)),m.gain.setValueAtTime(1e-4,d),m.gain.exponentialRampToValueAtTime(r,d+o),m.gain.exponentialRampToValueAtTime(1e-4,d+n);let S=m;if(c&&f.createStereoPanner){let x=f.createStereoPanner();x.pan.value=c,m.connect(x),S=x}u.connect(m),S.connect(l||this.sfxBus),u.start(d),u.stop(d+n+.05)}_noise({dur:t=.3,vol:e=.3,at:n=0,filter:i="lowpass",freq:r=1200,freq2:a=null,q:o=1,bus:l=null,attack:c=.005}){let h=this.ctx;if(!h)return;let f=h.currentTime+n,d=h.createBufferSource();d.buffer=this.noiseBuf;let u=h.createBiquadFilter();u.type=i,u.frequency.setValueAtTime(r,f),u.Q.value=o,a&&u.frequency.exponentialRampToValueAtTime(a,f+t);let m=h.createGain();m.gain.setValueAtTime(1e-4,f),m.gain.exponentialRampToValueAtTime(e,f+c),m.gain.exponentialRampToValueAtTime(1e-4,f+t),d.connect(u),u.connect(m),m.connect(l||this.sfxBus),d.start(f,Math.random()*1.5),d.stop(f+t+.05)}sfx(t,e={}){if(!this.ctx||!this.enabled)return;let n=e.volume??1;switch(t){case"menuMove":this._tone({f:660,dur:.05,type:"square",vol:.06*n});break;case"menuSelect":this._tone({f:523,dur:.07,type:"square",vol:.08*n}),this._tone({f:784,dur:.12,type:"square",vol:.08*n,at:.06});break;case"menuBack":this._tone({f:500,f2:300,dur:.12,type:"square",vol:.07*n});break;case"count":this._tone({f:440,dur:.35,type:"square",vol:.15});break;case"go":this._tone({f:880,dur:.7,type:"square",vol:.16}),this._tone({f:1320,dur:.7,type:"triangle",vol:.1});break;case"roulette":this._tone({f:1e3+Math.random()*600,dur:.04,type:"triangle",vol:.06*n});break;case"itemGet":[0,4,7,12].forEach((i,r)=>this._tone({f:mi(76+i),dur:.1,type:"triangle",vol:.12*n,at:r*.05}));break;case"missile":this._noise({dur:.6,vol:.25*n,filter:"bandpass",freq:600,freq2:2400,q:2}),this._tone({f:200,f2:900,dur:.5,type:"sawtooth",vol:.06*n});break;case"explosion":this._noise({dur:.9,vol:.55*n,filter:"lowpass",freq:2200,freq2:90}),this._tone({f:120,f2:35,dur:.6,type:"sine",vol:.5*n});break;case"throw":this._tone({f:300,f2:700,dur:.15,type:"triangle",vol:.12*n}),this._noise({dur:.15,vol:.08*n,filter:"highpass",freq:2e3});break;case"drop":this._tone({f:500,f2:180,dur:.18,type:"square",vol:.09*n});break;case"spin":for(let i=0;i<6;i++)this._tone({f:900-i*90,dur:.07,type:"square",vol:.07*n,at:i*.07});this._noise({dur:.5,vol:.15*n,filter:"bandpass",freq:1500,freq2:400});break;case"shield":this._tone({f:300,f2:1200,dur:.4,type:"sine",vol:.18*n}),this._tone({f:600,f2:1800,dur:.4,type:"triangle",vol:.06*n,at:.05});break;case"shieldPop":this._noise({dur:.25,vol:.25*n,filter:"highpass",freq:1500}),this._tone({f:1400,f2:300,dur:.25,type:"sine",vol:.15*n});break;case"boost":this._noise({dur:.7,vol:.28*n,filter:"bandpass",freq:400,freq2:3e3,q:1.5}),this._tone({f:220,f2:660,dur:.4,type:"sawtooth",vol:.06*n});break;case"miniTurbo":this._noise({dur:.4,vol:.18*n,filter:"bandpass",freq:800,freq2:2500,q:2});break;case"super":[0,4,7,11,14,19].forEach((i,r)=>this._tone({f:mi(72+i),dur:.15,type:"square",vol:.08*n,at:r*.045})),this._noise({dur:1,vol:.25*n,filter:"bandpass",freq:500,freq2:4e3});break;case"mineArm":this._tone({f:1200,dur:.06,type:"square",vol:.07*n}),this._tone({f:1600,dur:.06,type:"square",vol:.07*n,at:.1});break;case"horn":this._tone({f:392,dur:.38,type:"square",vol:.14*n,attack:.01}),this._tone({f:494,dur:.38,type:"square",vol:.12*n,attack:.01}),this._tone({f:196,dur:.38,type:"sawtooth",vol:.05*n,attack:.01});break;case"bump":this._tone({f:140,f2:60,dur:.18,type:"sine",vol:.4*n}),this._noise({dur:.12,vol:.2*n,filter:"lowpass",freq:900});break;case"wall":this._tone({f:110,f2:50,dur:.2,type:"triangle",vol:.35*n}),this._noise({dur:.18,vol:.25*n,filter:"lowpass",freq:600});break;case"land":this._noise({dur:.18,vol:.2*n,filter:"lowpass",freq:500}),this._tone({f:90,f2:50,dur:.15,type:"sine",vol:.3*n});break;case"hop":this._tone({f:300,f2:520,dur:.08,type:"triangle",vol:.06*n});break;case"sparkTier":this._tone({f:e.f||1200,dur:.1,type:"triangle",vol:.06*n});break;case"skid":this._noise({dur:.2,vol:.05*n,filter:"bandpass",freq:2500,q:3});break;case"splash":this._noise({dur:.8,vol:.35*n,filter:"lowpass",freq:3e3,freq2:300}),this._tone({f:300,f2:80,dur:.4,type:"sine",vol:.2*n});break;case"lava":this._noise({dur:1,vol:.4*n,filter:"lowpass",freq:1200,freq2:100}),this._tone({f:80,f2:40,dur:.8,type:"sawtooth",vol:.15*n});break;case"geyser":this._noise({dur:1.4,vol:.25*n,filter:"bandpass",freq:300,freq2:1500,q:.8,attack:.2});break;case"lap":[0,7,12].forEach((i,r)=>this._tone({f:mi(72+i),dur:.14,type:"square",vol:.1,at:r*.1}));break;case"finalLap":[0,4,7,12,16].forEach((i,r)=>this._tone({f:mi(67+i),dur:.16,type:"square",vol:.11,at:r*.09}));break;case"finish":[0,4,7,12,7,12,16,19].forEach((i,r)=>this._tone({f:mi(72+i),dur:.2,type:"square",vol:.11,at:r*.12})),this._tone({f:mi(48),dur:1.2,type:"triangle",vol:.15,at:.9});break;case"wrongWay":this._tone({f:300,dur:.15,type:"square",vol:.08}),this._tone({f:250,dur:.2,type:"square",vol:.08,at:.17});break;case"respawn":this._tone({f:400,f2:900,dur:.4,type:"sine",vol:.12});break;case"stall":this._tone({f:90,f2:40,dur:.5,type:"sawtooth",vol:.15});break;default:break}}createEngine(t=!1){if(!this.ctx)return null;let e=this.ctx,n=e.createOscillator();n.type="sawtooth";let i=e.createOscillator();i.type="square";let r=e.createOscillator();r.frequency.value=18;let a=e.createGain();a.gain.value=4,r.connect(a),a.connect(n.frequency),a.connect(i.frequency);let o=e.createBiquadFilter();o.type="lowpass",o.frequency.value=600,o.Q.value=3;let l=e.createGain();l.gain.value=0;let c=l,h=null;e.createStereoPanner&&(h=e.createStereoPanner(),l.connect(h),c=h),n.connect(o),i.connect(o),o.connect(l),c.connect(this.sfxBus),n.start(),i.start(),r.start();let f={o1:n,o2:i,lfo:r,f:o,g:l,pan:h,isPlayer:t,stopped:!1};return this.engines.push(f),f}updateEngine(t,e,n,i,r=1,a=0){if(!t||!this.ctx||t.stopped)return;let o=this.ctx.currentTime,l=55+e*130+n*18+(i?35:0);t.o1.frequency.setTargetAtTime(l,o,.05),t.o2.frequency.setTargetAtTime(l*.5,o,.05),t.lfo.frequency.setTargetAtTime(12+e*30,o,.1),t.f.frequency.setTargetAtTime(400+e*1600+n*400+(i?900:0),o,.05);let c=(t.isPlayer?.07:.05)*(.45+.55*Math.max(n,e))*r;t.g.gain.setTargetAtTime(c,o,.08),t.pan&&t.pan.pan.setTargetAtTime(Math.max(-1,Math.min(1,a)),o,.1)}stopEngines(){for(let t of this.engines)if(!t.stopped){t.stopped=!0;try{t.g.gain.setTargetAtTime(0,this.ctx.currentTime,.05),t.o1.stop(this.ctx.currentTime+.3),t.o2.stop(this.ctx.currentTime+.3),t.lfo.stop(this.ctx.currentTime+.3)}catch{}}this.engines=[]}playMusic(t){if(!this.ctx||this.music&&this.music.name===t)return;this.stopMusic();let e=Md[t]||Md.menu,n=this.ctx.createGain();n.gain.value=0,n.gain.setTargetAtTime(1,this.ctx.currentTime,.4),n.connect(this.musicBus);let i={name:t,th:e,bus:n,step:0,nextTime:this.ctx.currentTime+.1,tempoMul:1,seed:7},r=t.length*97,a=()=>(r=(r*9301+49297)%233280,r/233280);i.melody=[];for(let o=0;o<4;o++){let l=[];for(let c=0;c<16;c++){let h=a()<(c%4===0?.85:c%2===0?.5:.25);l.push(h?Math.floor(a()*5):-1)}i.melody.push(l)}this.music=i,i.timer=setInterval(()=>this._schedule(),25)}setMusicTempo(t){this.music&&(this.music.tempoMul=t)}stopMusic(){if(!this.music)return;clearInterval(this.music.timer);let t=this.music.bus;try{t.gain.setTargetAtTime(0,this.ctx.currentTime,.2)}catch{}setTimeout(()=>{try{t.disconnect()}catch{}},1500),this.music=null}_schedule(){let t=this.music;if(!t)return;let e=this.ctx,n=60/(t.th.bpm*t.tempoMul)/4;for(;t.nextTime<e.currentTime+.12;){this._playStep(t,t.step,t.nextTime);let i=t.step%2===0?1+t.th.swing:1-t.th.swing;t.nextTime+=n*i,t.step++}}_playStep(t,e,n){let i=t.th,r=e%16,a=Math.floor(e/16)%4,o=i.prog[a],l=i.scale.length===7?i.scale:bv,c=i.root+(l[o%l.length]||0),h=n-this.ctx.currentTime,f=t.bus,d=i.drums,u=d==="rock"?r%4===0||r===10:d==="reggae"?r===0||r===8:d==="funk"?r===0||r===7||r===10:r===0||r===8,m=d==="reggae"?r===8:r===4||r===12;if(u&&this._tone({f:150,f2:40,dur:.18,type:"sine",vol:.45,at:h,bus:f}),m&&this._noise({dur:.14,vol:d==="soft"?.08:.16,filter:"highpass",freq:1500,at:h,bus:f}),(r%2===0||d==="rock")&&this._noise({dur:.035,vol:.04,filter:"highpass",freq:7e3,at:h,bus:f}),(d==="reggae"?[0,3,6,10,12]:d==="funk"?[0,3,6,8,11,14]:d==="rock"?[0,2,4,6,8,10,12,14]:[0,6,8,14]).includes(r)){let v=c-24+(r===6||r===14?7:0);this._tone({f:mi(v),dur:.16,type:i.bass,vol:.16,at:h,bus:f,attack:.01})}(d==="reggae"&&(r===4||r===12)||d!=="reggae"&&r===0)&&[0,i.scale.includes(3)?3:4,7].forEach(M=>this._tone({f:mi(c+M),dur:d==="reggae"?.12:.5,type:"triangle",vol:.035,at:h,bus:f,attack:.01}));let x=t.melody[a][r];if(x>=0){let v=i.scale,M=i.root+12+v[x%v.length]+(x>=v.length?12:0);this._tone({f:mi(M),dur:.13,type:i.lead,vol:i.lead==="sawtooth"?.035:.05,at:h,bus:f,attack:.008})}}};var ko=class{constructor(t,e){this.input=t,this.audio=e,this.root=null,this.items=[],this.focused=null,this.onBack=null,this.locked=!1}setRoot(t,{onBack:e=null,focus:n=null}={}){if(this.root=t,this.onBack=e,this.focused&&this.focused.classList.remove("focus"),this.focused=null,!t){this.items=[],this.input.consumeAll();return}this.refresh();let i=n?t.querySelector(n):t.querySelector("[data-autofocus]")||this.items[0];this.focus(i,!1),this.input.consumeAll()}refresh(){if(!this.root){this.items=[];return}this.items=Array.from(this.root.querySelectorAll(".focusable")).filter(t=>t.offsetParent!==null&&!t.disabled);for(let t of this.items)t._navBound||(t._navBound=!0,t.addEventListener("mouseenter",()=>this.focus(t,!1)));this.focused&&!this.items.includes(this.focused)&&this.focus(this.items[0],!1)}focus(t,e=!0){t&&(this.focused&&this.focused.classList.remove("focus"),this.focused=t,t.classList.add("focus"),t.scrollIntoView?.({block:"nearest",inline:"nearest"}),e&&this.audio.sfx("menuMove"),t._onFocus&&t._onFocus())}move(t,e){let n=this.focused;if(!n){this.focus(this.items[0]);return}let i=n.getBoundingClientRect(),r=i.left+i.width/2,a=i.top+i.height/2,o=null,l=1/0;for(let c of this.items){if(c===n)continue;let h=c.getBoundingClientRect(),f=h.left+h.width/2,d=h.top+h.height/2,u=f-r,m=d-a,S=u*t+m*e;if(S<=4)continue;let x=Math.abs(u*e-m*t),v=S+x*2.5;v<l&&(l=v,o=c)}o&&this.focus(o)}update(){if(!this.root||this.locked)return;let t=this.input,e=this.focused,n=e&&e.dataset.kind==="opt";t.repeat("menuUp")?this.move(0,-1):t.repeat("menuDown")?this.move(0,1):t.repeat("menuLeft")?n?(e._change(-1),this.audio.sfx("menuMove")):this.move(-1,0):t.repeat("menuRight")&&(n?(e._change(1),this.audio.sfx("menuMove")):this.move(1,0)),t.justPressed("confirm")&&e?(t.consume("confirm"),n?(e._change(1),this.audio.sfx("menuMove")):(this.audio.sfx("menuSelect"),e.click())):t.justPressed("back")&&this.onBack&&(t.consume("back"),this.audio.sfx("menuBack"),this.onBack())}};function nt(s,t={},...e){let n=document.createElement(s);for(let[i,r]of Object.entries(t))i==="class"?n.className=r:i==="html"?n.innerHTML=r:i.startsWith("on")?n.addEventListener(i.slice(2).toLowerCase(),r):r!==!1&&r!==null&&r!==void 0&&n.setAttribute(i,r);for(let i of e.flat())i!=null&&i!==!1&&n.append(i.nodeType?i:document.createTextNode(String(i)));return n}function oe(s,t,{cls:e="",sub:n=null,autofocus:i=!1}={}){let r=nt("button",{class:`btn focusable ${e}`,"data-autofocus":i?"1":null},nt("span",{},s,n?nt("small",{},n):null));return r.addEventListener("click",t),r}function De(s,{get:t,set:e,values:n=null,format:i=null,min:r=0,max:a=1,step:o=.1,slider:l=!1}){let c=nt("span",{class:"val"}),h=nt("div",{class:"opt focusable","data-kind":"opt"},nt("span",{},s),c),f=()=>{let d=t();if(l){let u=(d-r)/(a-r);c.innerHTML=`<span class="arrow">\u25C0</span><span class="slider"><i style="width:${Math.round(u*100)}%"></i></span><span>${i?i(d):Math.round(u*100)+"%"}</span><span class="arrow">\u25B6</span>`}else c.innerHTML=`<span class="arrow">\u25C0</span><span>${i?i(d):d}</span><span class="arrow">\u25B6</span>`};return h._change=d=>{let u=t();if(n){let m=n.indexOf(u);e(n[(m+d+n.length)%n.length])}else e(Math.round(Math.min(a,Math.max(r,u+d*o))*1e3)/1e3);f()},h.addEventListener("click",d=>{let u=c.getBoundingClientRect();h._change(d.clientX<u.left+u.width/2?-1:1)}),h.addEventListener("contextmenu",d=>{d.preventDefault(),h._change(-1)}),h._render=f,f(),h}var dn=[{id:"rex",name:"Rex",desc:"Dinossauro brutamontes",color:4177738,accent:16765503,skin:5821544,feature:"dino",weight:5,speed:1,accel:-1,handling:-.5},{id:"kiko",name:"Kiko",desc:"Macaco equilibrado",color:12741166,accent:16773577,skin:9063205,feature:"monkey",weight:3,speed:0,accel:0,handling:0},{id:"nina",name:"Nina",desc:"Gata \xE1gil",color:10182117,accent:16777215,skin:15918847,feature:"cat",weight:1,speed:-.5,accel:1.2,handling:.6},{id:"bolt",name:"Bolt",desc:"Rob\xF4 veloz",color:5032432,accent:2238513,skin:12109007,feature:"robot",weight:4,speed:.8,accel:-.4,handling:0},{id:"pepa",name:"Pepa",desc:"Pinguim habilidosa",color:2841027,accent:16747586,skin:1908526,feature:"penguin",weight:2,speed:-.2,accel:.5,handling:1},{id:"flama",name:"Flama",desc:"Drag\xE3ozinho ousado",color:15672124,accent:16758531,skin:16734815,feature:"dragon",weight:4,speed:.6,accel:0,handling:-.3},{id:"zulu",name:"Zulu",desc:"Zebra estilosa",color:16053492,accent:1118481,skin:15658734,feature:"zebra",weight:3,speed:.2,accel:.2,handling:.2},{id:"momo",name:"Momo",desc:"Panda tranquilo",color:448160,accent:1118481,skin:16777215,feature:"panda",weight:4,speed:.3,accel:-.2,handling:.3}],Jn=[{id:"faisca",name:"Fa\xEDsca",desc:"Cl\xE1ssico equilibrado",model:"classic",speed:3,accel:3,handling:3,offroad:0},{id:"trovao",name:"Trov\xE3o",desc:"Muscle car pesado",model:"muscle",speed:5,accel:2,handling:2,offroad:0,weight:1},{id:"bolha",name:"Bolha",desc:"Compacto e \xE1gil",model:"bubble",speed:2,accel:5,handling:4,offroad:0,weight:-1},{id:"cometa",name:"Cometa",desc:"Foguete de corrida",model:"rocket",speed:5,accel:3,handling:1,offroad:0},{id:"bug",name:"Buggy",desc:"Bom na terra",model:"buggy",speed:3,accel:4,handling:3,offroad:.25},{id:"monstro",name:"Monstro",desc:"Rodas gigantes",model:"monster",speed:3,accel:2,handling:3,offroad:.4,weight:1}];function Lr(s,t){let e=t.speed+s.speed,n=t.accel+s.accel,i=t.handling+s.handling;return{maxSpeed:31.5+e*1.05,accel:15+n*2.3,handling:1.5+i*.11,weight:.75+(s.weight+(t.weight||0))*.12,offroad:t.offroad,display:{speed:e,accel:n,handling:i,weight:s.weight+(t.weight||0)}}}var Os={easy:{name:"F\xE1cil (50cc)",speedMul:.84,aiSpeed:.88,skill:.35,itemAggro:.35,rubber:.1},normal:{name:"Normal (100cc)",speedMul:.93,aiSpeed:.97,skill:.65,itemAggro:.65,rubber:.08},hard:{name:"Dif\xEDcil (150cc)",speedMul:1,aiSpeed:1.02,skill:.9,itemAggro:.9,rubber:.06}},Fc=["easy","normal","hard"],Oc={missile:{name:"Foguete Teleguiado",short:"Foguete",color:"#ff4d4d"},coconut:{name:"Coco Saltitante",short:"Coco",color:"#a0522d"},nitro:{name:"Nitro",short:"Nitro",color:"#ffb703"},shield:{name:"Bolha Escudo",short:"Escudo",color:"#4cc9f0"},mine:{name:"Mina El\xE9trica",short:"Mina",color:"#9b5de5"},hyper:{name:"Hiper Impulso",short:"Hiper",color:"#06d6a0"}};function bd(s,t){if(t==="training")return"nitro";let e=[["coconut",34-s*28],["mine",20-s*12],["shield",18-s*6],["missile",6+s*24-Math.max(0,s-.8)*20],["nitro",10+s*22],["hyper",Math.max(0,(s-.45)*40)]],n=0;for(let[,r]of e)n+=Math.max(0,r);let i=Math.random()*n;for(let[r,a]of e)if(i-=Math.max(0,a),i<=0)return r;return"nitro"}var Dr=[15,12,10,8,6,4,2,1],Kn=[{id:"tropical",name:"Ba\xEDa Coqueiral",subtitle:"Praias, palmeiras e uma ponte sobre o rio",theme:"tropical",music:"tropical",width:24,points:[[-40,-200],[80,-205],[180,-180],[240,-120],[250,-50],[300,10],[320,90],[280,160],[215,195],[130,225],[50,195],[-10,240],[-90,280],[-175,250],[-205,170],[-160,105],[-200,30],[-255,-50],[-215,-150],[-130,-195]],startT:0,ramps:[{t:.135,len:12,height:2.4},{t:.7,len:12,height:2.6}],boostPads:[{t:.04,lat:-.35},{t:.45,lat:.4},{t:.82,lat:0}],itemRows:[.09,.3,.5,.63,.9],bridges:[{t0:.545,t1:.585,hazard:"water"}],shortcuts:[{p0:4,p1:8,width:9,surface:"dirt",bend:[0,0]}],obstacles:[{t:.16,lat:.55,r:2.2,type:"tiki"},{t:.4,lat:-.5,r:2.4,type:"rock"},{t:.74,lat:.45,r:2.2,type:"tiki"},{t:.93,lat:-.55,r:2.4,type:"rock"}],hazards:[{type:"crab",t:.48},{type:"crab",t:.66},{type:"crab",t:.97}],sky:{top:3117055,bottom:12577023,fog:12577023,fogNear:220,fogFar:900,sun:16774102,sunI:3,hemi:[12577023,9140810,1.1]}},{id:"urban",name:"Neon Avenida",subtitle:"Arranha-c\xE9us, t\xFAneis e curvas fechadas",theme:"urban",music:"urban",width:21,points:[[-150,-170],[0,-172],[130,-170],[185,-188],[232,-168],[245,-118],[222,-72],[200,-30],[185,-5],[150,5],[90,8],[40,12],[5,40],[-5,95],[20,120],[70,125],[95,165],[100,215],[125,245],[190,250],[215,280],[200,320],[100,330],[-60,325],[-140,300],[-175,240],[-170,160],[-200,100],[-215,0],[-205,-120]],startT:0,ramps:[{t:.33,len:12,height:2.3},{t:.795,len:12,height:2.4}],boostPads:[{t:.07,lat:.3},{t:.42,lat:-.3},{t:.63,lat:.3},{t:.95,lat:0}],itemRows:[.1,.36,.56,.82],tunnels:[{t0:.85,t1:.92},{t0:.66,t1:.75}],bridges:[],shortcuts:[{p0:2,p1:7,width:9,surface:"road",bend:[0,0]}],obstacles:[{t:.5,lat:0,r:2.3,type:"pillar"},{t:.97,lat:.45,r:2,type:"planter"},{t:.29,lat:-.5,r:2,type:"planter"}],hazards:[{type:"traffic",t:.05,lane:-.45,speed:15},{type:"traffic",t:.4,lane:.45,speed:17},{type:"traffic",t:.72,lane:-.4,speed:14}],night:!0,sky:{top:723498,bottom:5974650,fog:2758720,fogNear:160,fogFar:700,sun:12109055,sunI:1.2,hemi:[6970061,1710638,.9]}},{id:"volcano",name:"Cratera Escaldante",subtitle:"Lava, pontes estreitas e g\xEAiseres",theme:"volcano",music:"volcano",width:20,points:[[0,-215],[130,-205],[215,-150],[225,-60],[180,0],[190,70],[260,110],[265,190],[190,240],[110,222],[60,285],[-20,315],[-100,285],[-160,215],[-150,130],[-90,80],[-150,20],[-230,-20],[-250,-110],[-160,-195]],startT:0,ramps:[{t:.255,len:12,height:2.6},{t:.69,len:12,height:2.6}],boostPads:[{t:.1,lat:.35},{t:.415,lat:0},{t:.78,lat:.3}],itemRows:[.07,.33,.58,.85],bridges:[{t0:.155,t1:.21,hazard:"lava"},{t0:.5,t1:.555,hazard:"lava"},{t0:.9,t1:.94,hazard:"lava"}],shortcuts:[{p0:9,p1:13,width:8,surface:"dirt",bend:[0,-6],bridge:"lava"}],obstacles:[{t:.3,lat:.5,r:2.6,type:"spire"},{t:.42,lat:-.45,r:2.6,type:"spire"},{t:.645,lat:.4,r:2.6,type:"spire"},{t:.98,lat:-.4,r:2.4,type:"spire"}],hazards:[{type:"geyser",t:.37,lat:.1},{type:"geyser",t:.76,lat:-.25},{type:"geyser",t:.83,lat:.3},{type:"geyser",t:.06,lat:-.3}],sky:{top:2755082,bottom:16738877,fog:7023130,fogNear:150,fogFar:650,sun:16756874,sunI:2,hemi:[16747100,3805200,.9]}}],Nr={quick:{name:"Corrida R\xE1pida",desc:"Escolha a pista e corra contra 7 advers\xE1rios.",racers:8,items:!0},championship:{name:"Campeonato",desc:"3 pistas seguidas, pontua\xE7\xE3o acumulada e IA cada vez mais forte.",racers:8,items:!0},versus:{name:"Contra o Computador",desc:"Duelo 1 contra 1 com um rival de sua escolha.",racers:2,items:!0},training:{name:"Treino",desc:"Contra-rel\xF3gio sozinho. Itens d\xE3o apenas Nitro. Recordes salvos.",racers:1,items:!0}};var Sd=1200,Sv=7,Ni=24,Bs=class{constructor(t){this.def=t,this.halfW=t.width/2,this.wallDist=this.halfW+Sv;let e=t.points.map(([l,c])=>new z(l,0,c));this.curve=new Rs(e,!0,"centripetal");let n=this.curve.getSpacedPoints(Sd),i=Sd;this.n=i,this.px=new Float32Array(i),this.pz=new Float32Array(i),this.tx=new Float32Array(i),this.tz=new Float32Array(i),this.cum=new Float32Array(i+1);let r=Math.round((t.startT||0)*i);for(let l=0;l<i;l++){let c=n[(l+r)%i];this.px[l]=c.x,this.pz[l]=c.z}let a=0;for(let l=0;l<i;l++){let c=(l+1)%i,h=this.px[c]-this.px[l],f=this.pz[c]-this.pz[l];this.cum[l]=a,a+=Math.hypot(h,f)}this.cum[i]=a,this.length=a;for(let l=0;l<i;l++){let c=(l-1+i)%i,h=(l+1)%i,f=this.px[h]-this.px[c],d=this.pz[h]-this.pz[c],u=Math.hypot(f,d)||1;this.tx[l]=f/u,this.tz[l]=d/u}this.curv=new Float32Array(i);let o=Math.max(2,Math.round(8/(a/i)));for(let l=0;l<i;l++){let c=(l+o)%i,h=this.tx[l]*this.tz[c]-this.tz[l]*this.tx[c],f=this.tx[l]*this.tx[c]+this.tz[l]*this.tz[c];this.curv[l]=Math.atan2(h,f)}this.segLen=a/i,this.bridges=(t.bridges||[]).map(l=>({...l})),this.tunnels=(t.tunnels||[]).map(l=>({...l})),this.ramps=(t.ramps||[]).map(l=>({...l,s0:l.t*a})),this.boostPads=(t.boostPads||[]).map(l=>{let c=this.frameAt(l.t);return{...l,x:c.x+c.rx*l.lat*this.halfW,z:c.z+c.rz*l.lat*this.halfW,tx:c.tx,tz:c.tz}}),this.shortcuts=(t.shortcuts||[]).map(l=>this._buildShortcut(l))}frameAt(t,e={}){t=(t%1+1)%1;let n=t*this.n,i=Math.floor(n)%this.n,r=(i+1)%this.n,a=n-Math.floor(n);e.x=this.px[i]+(this.px[r]-this.px[i])*a,e.z=this.pz[i]+(this.pz[r]-this.pz[i])*a;let o=this.tx[i]+(this.tx[r]-this.tx[i])*a,l=this.tz[i]+(this.tz[r]-this.tz[i])*a,c=Math.hypot(o,l)||1;return o/=c,l/=c,e.tx=o,e.tz=l,e.rx=-l,e.rz=o,e.index=i,e.heading=Math.atan2(o,l),e}indexToT(t){return this.cum[(t%this.n+this.n)%this.n]/this.length}tOfPoint(t,e){let n=0,i=1/0;for(let r=0;r<this.n;r++){let a=(this.px[r]-t)**2+(this.pz[r]-e)**2;a<i&&(i=a,n=r)}return this.cum[n]/this.length}_buildShortcut(t){if(t.p0!==void 0){let u=this.def.points;t={...t,t0:this.tOfPoint(u[t.p0][0],u[t.p0][1]),t1:this.tOfPoint(u[t.p1][0],u[t.p1][1])}}let e=this.frameAt(t.t0),n=this.frameAt(t.t1),i=new z((e.x+n.x)/2+(t.bend?.[0]||0),0,(e.z+n.z)/2+(t.bend?.[1]||0)),r=16,a=[new z(e.x-e.tx*6,0,e.z-e.tz*6),new z(e.x+e.tx*r,0,e.z+e.tz*r),i,new z(n.x-n.tx*r,0,n.z-n.tz*r),new z(n.x+n.tx*6,0,n.z+n.tz*6)],o=new Rs(a,!1,"centripetal"),l=o.getLength(),c=Math.max(10,Math.round(l/2.5)),h=o.getSpacedPoints(c),f=new Float32Array(c+1),d=new Float32Array(c+1);return h.forEach((u,m)=>{f[m]=u.x,d[m]=u.z}),{...t,px:f,pz:d,m:c+1,halfW:t.width/2,corridor:t.width/2+2.5,length:l}}_projectPoly(t,e,n,i,r,a,o,l=1,c=-1){let h=0,f=1/0;if(c>=0&&l>1)for(let m=-30;m<=30;m++){let S=i?(c+m+n)%n:te(c+m,0,n-1),x=r-t[S],v=a-e[S],M=x*x+v*v;M<f&&(f=M,h=S)}if(c<0||f>900){for(let m=0;m<n;m+=l){let S=r-t[m],x=a-e[m],v=S*S+x*x;v<f&&(f=v,h=m)}if(l>1){let m=h;for(let S=-l;S<=l;S++){let x=i?(m+S+n)%n:te(m+S,0,n-1),v=r-t[x],M=a-e[x],A=v*v+M*M;A<f&&(f=A,h=x)}}}let d=1/0,u=[h-1,h];for(let m of u){let S,x;if(i)S=(m+n)%n,x=(S+1)%n;else if(S=m,x=m+1,S<0||x>=n)continue;let v=t[S],M=e[S],A=t[x]-v,T=e[x]-M,b=A*A+T*T||1e-6,_=te(((r-v)*A+(a-M)*T)/b,0,1),p=v+A*_,g=M+T*_,y=r-p,w=a-g,E=y*y+w*w;if(E<d){d=E;let I=Math.sqrt(b),L=A/I,P=T/I;o.index=S,o.u=_,o.cx=p,o.cz=g,o.segTx=L,o.segTz=P,o.lateral=y*-P+w*L}}return o.dist=Math.sqrt(d),o}contact(t,e,n={},i=-1){let r=this._projectPoly(this.px,this.pz,this.n,!0,t,e,n,4,i),a=this.cum[r.index]+r.u*(this.cum[r.index+1]-this.cum[r.index]);n.s=a,n.t=a/this.length,n.tangentX=this.tx[r.index],n.tangentZ=this.tz[r.index],n.cp=Math.floor(n.t*Ni)%Ni,n.sc=null,n.scDist=1/0;for(let u of this.shortcuts){let m=this._scTmp||(this._scTmp={});this._projectPoly(u.px,u.pz,u.m,!1,t,e,m),m.dist<n.scDist&&(n.scDist=m.dist,n.sc=u,n.scCx=m.cx,n.scCz=m.cz,n.scLat=m.lateral,n.scIndex=m.index)}let o=r.dist<=this.halfW,l=n.sc&&n.scDist<=n.sc.halfW,c=n.sc&&n.scDist<=n.sc.corridor;n.surface=o?"road":l?n.sc.surface:"offroad",n.onRoad=o||l&&n.sc.surface==="road";let h=0;if(n.hazard=null,o)for(let u of this.ramps){let m=a-u.s0;if(m<-this.length/2&&(m+=this.length),m>=0&&m<=u.len){h=m/u.len*u.height,n.onRamp=!0;break}}if(n.sc&&n.sc.bridge&&r.dist>this.wallDist-2&&n.scDist>n.sc.halfW+.5&&n.scDist<n.sc.corridor+30&&(h=-40,n.hazard=n.sc.bridge),!o&&!c)for(let u of this.bridges)this.inRange(n.t,u.t0,u.t1)&&r.dist>this.halfW+.6&&(h=-40,n.hazard=u.hazard);n.ground=h,n.wallExcess=0;let f=r.dist-this.wallDist,d=n.sc?n.scDist-n.sc.corridor:1/0;if(f>0&&d>0)if(f<=d){n.wallExcess=f;let u=1/(r.dist||1);n.wallNx=-(t-r.cx)*u,n.wallNz=-(e-r.cz)*u}else{n.wallExcess=d;let u=1/(n.scDist||1);n.wallNx=-(t-n.scCx)*u,n.wallNz=-(e-n.scCz)*u}if(n.boostPad=!1,o)for(let u of this.boostPads){let m=t-u.x,S=e-u.z,x=m*u.tx+S*u.tz,v=m*-u.tz+S*u.tx;if(Math.abs(x)<3.5&&Math.abs(v)<3.2){n.boostPad=!0;break}}return n}inRange(t,e,n){return e<=n?t>=e&&t<=n:t>=e||t<=n}isBridge(t){return this.bridges.some(e=>this.inRange(t,e.t0,e.t1))}isTunnel(t){return this.tunnels.some(e=>this.inRange(t,e.t0,e.t1))}distanceToRoads(t,e){let n={};this._projectPoly(this.px,this.pz,this.n,!0,t,e,n,4);let i=n.dist-this.halfW;for(let r of this.shortcuts){let a={};this._projectPoly(r.px,r.pz,r.m,!1,t,e,a),i=Math.min(i,a.dist-r.halfW)}return i}gridSlot(t){let e=Math.floor(t/2),n=t%2,r=1-(8+e*7.5)/this.length,a=this.frameAt(r),o=(n===0?-.38:.38)*this.halfW+0,l=n===1?3:0,c=this.frameAt(r-l/this.length);return{x:c.x+c.rx*o,z:c.z+c.rz*o,heading:a.heading,t:r}}bounds(){let t=1/0,e=-1/0,n=1/0,i=-1/0;for(let r=0;r<this.n;r++)t=Math.min(t,this.px[r]),e=Math.max(e,this.px[r]),n=Math.min(n,this.pz[r]),i=Math.max(i,this.pz[r]);return{minX:t,maxX:e,minZ:n,maxZ:i}}};var Rd=Of(Ad()),Ho=s=>"#"+s.toString(16).padStart(6,"0");function In(s,...t){return nt("div",{class:`screen ${s}`},...t)}function Cd(s){return{el:In("bg",nt("div",{class:"logo"},nt("h1",{},"Julia e Paulinho",nt("span",{},"CART")),nt("p",{},"CORRIDA ARCADE 3D")),nt("div",{class:"menu"},oe("\u{1F3C1}  Jogar",()=>s.go("modes"),{cls:"center",autofocus:!0}),oe("\u{1F4F1}  Conectar celular (Jogador 2)",()=>s.go("lobby",{from:"title"}),{cls:"center"}),oe("\u{1F3AE}  Configurar controle",()=>s.go("controller",{from:"title"}),{cls:"center"}),oe("\u2699\uFE0F  Op\xE7\xF5es",()=>s.go("settings",{from:"title"}),{cls:"center"}),oe("\u{1F3C6}  Recordes",()=>s.go("records"),{cls:"center"})),nt("div",{class:"hint",html:'Controle: <span class="key">A</span> confirmar \xB7 <span class="key">B</span> voltar \xB7 tamb\xE9m d\xE1 para tocar na tela'})),onBack:null,title:"Menu principal"}}function Id(s){let t={quick:"\u26A1",championship:"\u{1F3C6}",versus:"\u{1F916}",training:"\u23F1\uFE0F"},e=s.settings,n=(c,h)=>s.players>1&&c==="versus"?"Jogador 1 contra Jogador 2, sem a CPU":s.players>1&&c==="training"?"Os dois jogadores treinam juntos, sem rivais":h.desc,i=nt("div",{class:"sub",style:"margin:8px 0 0;min-height:22px"}),r=()=>{let[c,h]=s.input.assignment(),f=c.find(u=>u.kind!=="keyboard"),d=h[0];i.innerHTML=s.players>1?`J1: <b>${f?f.kind==="remote"?"\u{1F4F1} celular":"\u{1F3AE} "+f.label.slice(0,28):"teclado/toque"}</b> \xB7 J2: <b style="color:${d?"#06d6a0":"#ffd23f"}">${d?d.kind==="remote"?"\u{1F4F1} celular conectado":"\u{1F3AE} "+d.label.slice(0,28):"sem controle \u2014 conecte o celular"}</b>`:"",o.forEach((u,m)=>{let S=Object.keys(Nr)[m];u.querySelector("small").textContent=n(S,Nr[S])})},a=c=>{s.cfg.mode=c,s.players>1&&!s.input.assignment()[1].length?s.go("lobby",{next:"character"}):s.go("character",{player:0})},o=Object.entries(Nr).map(([c,h],f)=>oe(`${t[c]}  ${h.name}`,()=>a(c),{sub:h.desc,autofocus:f===0})),l=In("bg",nt("h2",{class:"title"},"Modo de jogo"),nt("div",{class:"menu",style:"min-width:560px"},De("Jogadores",{get:()=>e.players,set:c=>{e.players=c,s.saveSettings(),c>1&&s.host.start(),r()},values:[1,2],format:c=>c===1?"\u{1F464} 1 jogador":"\u{1F465} 2 jogadores (tela dividida)"}),...o),i);return r(),{el:l,onBack:()=>s.go("title"),onDevices:r,title:"Modo de jogo"}}function Tv(s){let t=(e,n,i)=>nt("div",{},nt("label",{},e),nt("div",{class:"bar"},nt("i",{style:`width:${Math.max(5,Math.min(100,n/i*100))}%`})));return nt("div",{class:"stats"},t("Velocidade",s.display.speed+1,7),t("Acelera\xE7\xE3o",s.display.accel+1,7),t("Controle",s.display.handling+1,7),t("Peso",s.display.weight,7))}function Pd(s,{player:t=0}={}){let e=s.settings,n=t===0?"lastCharacter":"p2Character",i=t===0?"lastBody":"p2Body",r=s.players>1,a=nt("div",{}),o=nt("div",{}),l=()=>{let u=dn[e[n]],m=Jn[e[i]];o.innerHTML=`<h3 style="margin:0;font-size:30px;color:${Ho(u.color===16053492?14540253:u.color)}">${u.name}</h3><p style="margin:2px 0 8px;opacity:.8">${u.desc} \xB7 kart <b>${m.name}</b> (${m.desc})</p>`,a.replaceChildren(Tv(Lr(u,m))),s.preview.setKart(e[n],e[i])},c=De("Personagem",{get:()=>e[n],set:u=>{e[n]=u,l()},values:dn.map((u,m)=>m),format:u=>dn[u].name}),h=De("Kart",{get:()=>e[i],set:u=>{e[i]=u,l()},values:Jn.map((u,m)=>m),format:u=>Jn[u].name}),f=nt("div",{class:"row",style:"gap:8px;margin:8px 0;max-width:470px"},...dn.map((u,m)=>nt("div",{class:"card",style:`width:52px;height:52px;padding:0;border-radius:50%;background:${Ho(u.color)};display:flex;align-items:center;justify-content:center;font-weight:900;color:#000;font-size:20px`,title:u.name,onClick:()=>{e[n]=m,c._render(),l()}},u.name[0]))),d=In("",nt("div",{style:"position:absolute;left:30px;top:30px;bottom:30px;width:520px;display:flex;flex-direction:column;justify-content:center"},nt("div",{class:"panel"},nt("h2",{class:"title",style:`text-align:left;${t?"color:#3ee0ff":""}`},r?`Jogador ${t+1}: piloto e kart`:"Piloto e kart"),o,f,nt("div",{class:"menu",style:"min-width:0"},c,h),a,nt("div",{style:"margin-top:16px"},oe("Confirmar \u25B6",()=>{s.saveSettings(),r&&t===0?s.go("character",{player:1}):s.go(s.cfg.mode==="championship"?"champSetup":"track")},{cls:"primary"})),nt("div",{class:"hint",html:'Use <span class="key">\u25C0 \u25B6</span> para trocar \xB7 <span class="key">A</span> confirma'}))));return d.style.background="linear-gradient(90deg, rgba(12,8,32,.85) 0%, rgba(12,8,32,.4) 45%, transparent 60%)",l(),s.preview.show(!0),{el:d,onBack:()=>{t>0?s.go("character",{player:0}):(s.preview.show(!1),s.go("modes"))},focus:".opt",onLeave:()=>s.preview.show(!1),title:`Escolha do piloto (J${t+1})`,p2Turn:t===1}}function Ld(s){let t=nt("canvas",{width:520,height:360}),e=new Bs(s),n=t.getContext("2d"),i=e.bounds(),r=Math.min(480/(i.maxX-i.minX),320/(i.maxZ-i.minZ)),a=260-(i.minX+i.maxX)/2*r,o=180-(i.minZ+i.maxZ)/2*r,l=s.theme==="tropical"?"#3fbf4a":s.theme==="urban"?"#b388ff":"#ff6a00";n.lineCap="round",n.lineJoin="round",n.beginPath();for(let h=0;h<=e.n;h+=3){let f=e.px[h%e.n]*r+a,d=e.pz[h%e.n]*r+o;h?n.lineTo(f,d):n.moveTo(f,d)}n.closePath(),n.strokeStyle=l,n.lineWidth=22,n.stroke(),n.strokeStyle="#fff",n.lineWidth=10,n.stroke();for(let h of e.shortcuts){n.beginPath();for(let f=0;f<h.m;f++){let d=h.px[f]*r+a,u=h.pz[f]*r+o;f?n.lineTo(d,u):n.moveTo(d,u)}n.setLineDash([8,8]),n.strokeStyle="#ffd23f",n.lineWidth=5,n.stroke(),n.setLineDash([])}let c=e.frameAt(0);return n.fillStyle="#ff2a6d",n.beginPath(),n.arc(c.x*r+a,c.z*r+o,9,0,7),n.fill(),t}function Dd(s){let t=s.settings,e=s.cfg;e.track===void 0&&(e.track=0);let n=Kn.map((o,l)=>{let c=s.records[o.id],h=nt("div",{class:"card track focusable"+(l===e.track?" sel":"")},Ld(o),nt("h3",{},o.name),nt("p",{},o.subtitle),nt("p",{style:"margin-top:6px;color:#ffd23f"},c&&c.bestLap?`Melhor volta: ${Zn(c.bestLap)}`:" "));return h.addEventListener("click",()=>{e.track=l,r()}),h._onFocus=()=>{n.forEach(f=>f.classList.remove("sel")),h.classList.add("sel"),e.track=l},h}),i=[];e.mode!=="training"&&i.push(De("Dificuldade",{get:()=>t.difficulty,set:o=>{t.difficulty=o},values:Fc,format:o=>Os[o].name})),i.push(De("Voltas",{get:()=>t.laps,set:o=>{t.laps=o},values:[1,2,3,4,5]})),e.mode==="versus"&&s.players===1&&((e.rival===void 0||e.rival===t.lastCharacter)&&(e.rival=(t.lastCharacter+1)%dn.length),i.push(De("Rival",{get:()=>e.rival,set:o=>{e.rival=o},values:dn.map((o,l)=>l).filter(o=>o!==t.lastCharacter),format:o=>dn[o].name})));let r=()=>{s.saveSettings(),s.startRace({mode:e.mode,trackIndex:e.track,difficulty:t.difficulty,rival:e.rival,level:0})};return{el:In("bg",nt("h2",{class:"title"},"Escolha a pista"),nt("p",{class:"sub"},Nr[e.mode].name),nt("div",{class:"row"},...n),nt("div",{class:"menu",style:"margin-top:18px;min-width:460px"},...i,oe("\u{1F3C1}  Correr!",r,{cls:"primary"}))),onBack:()=>s.go("character",{player:s.players-1}),focus:".card.sel",title:"Escolha da pista"}}function Nd(s){let t=s.settings;return{el:In("bg",nt("h2",{class:"title"},"\u{1F3C6} Campeonato"),nt("p",{class:"sub"},"Tr\xEAs pistas seguidas. A IA fica mais forte a cada corrida. Pontos: "+Dr.join(" \xB7 ")),nt("div",{class:"row",style:"margin-bottom:18px"},...Kn.map((n,i)=>nt("div",{class:"card track"},Ld(n),nt("h3",{},`${i+1}. ${n.name}`)))),nt("div",{class:"menu",style:"min-width:460px"},De("Dificuldade inicial",{get:()=>t.difficulty,set:n=>{t.difficulty=n},values:Fc,format:n=>Os[n].name}),De("Voltas",{get:()=>t.laps,set:n=>{t.laps=n},values:[1,2,3,4,5]}),oe("\u{1F3C1}  Come\xE7ar campeonato",()=>{s.saveSettings(),s.startChampionship()},{cls:"primary",autofocus:!0}))),onBack:()=>s.go("character",{player:s.players-1}),title:"Campeonato"}}function Bc(s,{from:t="title",overlay:e=!1}={}){let n=s.settings,i=()=>{s.applySettings()},r=In(e?"dim":"bg",nt("h2",{class:"title"},"\u2699\uFE0F Op\xE7\xF5es"),nt("div",{class:"panel"},nt("div",{class:"menu",style:"min-width:520px"},De("Volume geral",{get:()=>n.masterVolume,set:o=>{n.masterVolume=o,i()},slider:!0}),De("M\xFAsica",{get:()=>n.musicVolume,set:o=>{n.musicVolume=o,i()},slider:!0}),De("Efeitos",{get:()=>n.sfxVolume,set:o=>{n.sfxVolume=o,i()},slider:!0}),De("Qualidade gr\xE1fica",{get:()=>n.quality,set:o=>{n.quality=o,i()},values:["low","medium","high"],format:o=>({low:"Baixa",medium:"M\xE9dia",high:"Alta"})[o]}),De("Tela dividida (2 jogadores)",{get:()=>n.splitLayout||"auto",set:o=>{n.splitLayout=o,i()},values:["auto","side","stack"],format:o=>({auto:"Autom\xE1tica",side:"Lado a lado",stack:"Em cima / embaixo"})[o]}),De("Resolu\xE7\xE3o autom\xE1tica",{get:()=>n.dynamicResolution,set:o=>{n.dynamicResolution=o,i()},values:[!0,!1],format:o=>o?"Ligada (mais fluido)":"Desligada"}),De("Dist\xE2ncia da c\xE2mera",{get:()=>n.cameraDistance,set:o=>{n.cameraDistance=o,i()},min:.8,max:1.4,step:.1,slider:!0,format:o=>o.toFixed(1)+"x"}),De("Zona morta do anal\xF3gico",{get:()=>n.deadzone,set:o=>{n.deadzone=o,i()},min:.05,max:.4,step:.01,slider:!0,format:o=>Math.round(o*100)+"%"}),De("Sensibilidade da dire\xE7\xE3o",{get:()=>n.steerCurve,set:o=>{n.steerCurve=o,i()},values:[1,1.15,1.3,1.5,1.8],format:o=>({1:"Linear",1.15:"Suave",1.3:"Padr\xE3o",1.5:"Precisa",1.8:"Muito precisa"})[o]}),De("Vibra\xE7\xE3o do controle",{get:()=>n.vibration,set:o=>{n.vibration=o,i(),o&&s.input.rumble(.6,.6,200)},values:[!0,!1],format:o=>o?"Ligada":"Desligada"}),De("Mostrar FPS",{get:()=>n.showFps,set:o=>{n.showFps=o,i()},values:[!1,!0],format:o=>o?"Sim":"N\xE3o"}),oe("\u{1F3AE}  Configurar controle",()=>s.go("controller",{from:e?"pauseOptions":"settings",overlay:e}),{cls:"center"}),oe("\u25C0  Voltar",()=>a(),{cls:"center"}))),nt("div",{class:"hint"},"As op\xE7\xF5es s\xE3o salvas automaticamente. A qualidade gr\xE1fica vale a partir da pr\xF3xima corrida. No celular, \u201CM\xE9dia\u201D \xE9 o melhor equil\xEDbrio; use \u201CBaixa\u201D se o jogo ficar lento com 2 jogadores.")),a=()=>{s.saveSettings(),e?s.go("pause"):s.go(t==="title"?"title":t)};return{el:r,onBack:a}}function Ud(s,{from:t="title",overlay:e=!1}={}){let n=s.input,i=nt("div",{class:"pad-info"}),r=nt("div",{}),a=nt("div",{class:"pad-buttons"}),o=nt("div",{}),l=nt("div",{class:"bind-list"}),c=null,h=null,f=Fo.map(b=>{let _=nt("span",{class:"cur"}),p=nt("span",{class:"live"},nt("i",{style:"width:0%"})),g=nt("div",{class:"bind focusable"},nt("span",{},b.label),_,p);return g.addEventListener("click",()=>u(b,g)),g._cur=_,g._live=p.firstChild,g._action=b,g});l.append(...f);let d=()=>{let b=n.getActivePad(),_=b?n.getProfile(b):null;for(let p of f){if(p===c){p._cur.textContent="\u23FA Pressione o bot\xE3o/eixo\u2026 (Esc cancela)";continue}p._cur.textContent=_?(_.actions[p._action.id]||[]).map(Dc).join(" \xB7 ")||"\u2014":"Sem controle"}},u=(b,_)=>{if(!n.getActivePad()){s.toast("Conecte o controle e pressione um bot\xE3o primeiro.","warn");return}c&&c.classList.remove("listening"),c=_,_.classList.add("listening"),s.nav.locked=!0,d();let g=setTimeout(()=>n.cancelCapture(),8e3);n.startCapture((w,E)=>{clearTimeout(g),n.setBinding(E,b.id,[w]),s.audio.sfx("menuSelect"),s.toast(`${b.label}: ${Dc(w)}`),y(),h&&S()},()=>{clearTimeout(g),y(),h=null,s.toast("Mapeamento cancelado","warn")});let y=()=>{_.classList.remove("listening"),c=null,s.nav.locked=!1,d()}},m=["steerLeft","steerRight","accelerate","brake","drift","item","lookBack","horn","pause","options","confirm","back"],S=()=>{if(!h)return;let b=m[h.i++];if(!b){h=null,s.toast("\u2714 Assistente conclu\xEDdo! Mapeamento salvo.");return}let _=f.find(p=>p._action.id===b);s.nav.focus(_,!1),setTimeout(()=>u(_._action,_),250)},x=nt("div",{class:"row",style:"justify-content:flex-start;margin:12px 0"},oe("\u{1F9D9} Assistente de mapeamento",()=>{if(!n.getActivePad()){s.toast("Nenhum controle detectado. Pressione um bot\xE3o do controle.","warn");return}h={i:0},S()}),oe("\u21BA Restaurar padr\xE3o",()=>{let b=n.getActivePad();b&&(n.resetProfile(b),s.toast("Mapeamento padr\xE3o restaurado"),d())}),oe("\u{1F4F3} Testar vibra\xE7\xE3o",()=>n.rumble(1,1,400))),v=In(e?"dim":"bg",nt("h2",{class:"title"},"\u{1F3AE} Controle"),nt("div",{class:"pad-layout"},nt("div",{class:"panel"},nt("h3",{style:"margin-top:0"},"Controles detectados"),i,r,nt("h3",{},"Bot\xF5es (ao vivo)"),a,nt("h3",{},"Eixos (ao vivo)"),o),nt("div",{class:"panel"},nt("h3",{style:"margin-top:0"},"Mapeamento (clique/A em uma a\xE7\xE3o para trocar)"),l,x,oe("\u25C0  Voltar",()=>M(),{cls:"center"})))),M=()=>{if(c){n.cancelCapture();return}s.saveSettings(),e?s.go("pauseOptions"):s.go(t==="settings"?"settings":"title",{from:"title"})},A="";return{el:v,onBack:M,update:()=>{let b=n.padList(),_=n.getActivePad(),p=b.map(g=>g.index+g.id+g.mapping).join("|")+(_?_.index:"");p!==A&&(A=p,b.length?(i.innerHTML=b.map(g=>`${g.index===_?.index?"\u25B6 <b>ATIVO</b>":"\u2022"} [${g.index}] ${g.id}<br>&nbsp;&nbsp;mapeamento: <b>${g.mapping||"n\xE3o-padr\xE3o"}</b> \xB7 ${g.buttons} bot\xF5es \xB7 ${g.axes} eixos`).join("<br>"),r.innerHTML=_&&_.mapping!=="standard"?'<div class="warnbox">\u26A0 Este controle usa <b>mapeamento n\xE3o-padr\xE3o</b> (comum no modo Android/HID via Bluetooth). Os \xEDndices podem diferir do modo XInput/dongle. Use o <b>Assistente de mapeamento</b> para configurar \u2014 o mapeamento fica salvo para este controle.</div>':'<div class="warnbox" style="border-color:rgba(6,214,160,.6);background:rgba(6,214,160,.12)">\u2714 Mapeamento padr\xE3o (W3C) \u2014 bot\xF5es reconhecidos automaticamente. Se algo n\xE3o bater, use o assistente.</div>'):(i.innerHTML='<b style="color:#ffd23f">Nenhum controle detectado.</b><br>Conecte o GameSir (Bluetooth ou dongle) e <b>pressione qualquer bot\xE3o</b> \u2014 por seguran\xE7a, os navegadores s\xF3 mostram o controle depois do primeiro bot\xE3o pressionado.',r.innerHTML=""),a.innerHTML="",o.innerHTML="",_&&(_.buttons.forEach((g,y)=>a.append(nt("div",{class:"pb"},nt("div",{class:"fill",style:"height:0%"}),nt("b",{},String(y)),_.mapping==="standard"&&Uo[y]||""))),_.axes.forEach((g,y)=>o.append(nt("div",{class:"axis"},nt("span",{style:"width:130px"},_.mapping==="standard"?Nc[y]||`Eixo ${y}`:`Eixo ${y}`),nt("div",{class:"track"},nt("i")),nt("span",{class:"v",style:"width:52px;text-align:right"},"0.00"))))),d()),_&&(_.buttons.forEach((g,y)=>{let w=a.children[y];if(!w)return;let E=Math.max(g.value||0,g.pressed?1:0);w.firstChild.style.height=Math.round(E*100)+"%",w.classList.toggle("on",g.pressed||E>.5)}),_.axes.forEach((g,y)=>{let w=o.children[y];if(!w)return;let E=w.children[1].firstChild,I=Math.max(-1,Math.min(1,g));E.style.left=(I<0?50+I*50:50)+"%",E.style.width=Math.abs(I)*50+"%",w.children[2].textContent=g.toFixed(2)}));for(let g of f)g._live.style.width=Math.round(n.value(g._action.id)*100)+"%"},onLeave:()=>{c&&n.cancelCapture()}}}function Fd(s){return{el:In("dim",nt("h2",{class:"title"},"\u23F8 Pausado"),nt("div",{class:"menu"},oe("\u25B6  Continuar",()=>s.resume(),{cls:"center",autofocus:!0}),oe("\u21BA  Reiniciar corrida",()=>s.restartRace(),{cls:"center"}),oe("\u2699\uFE0F  Op\xE7\xF5es",()=>s.go("pauseOptions"),{cls:"center"}),oe("\u{1F3AE}  Controle",()=>s.go("controller",{overlay:!0}),{cls:"center"}),oe("\u{1F4F1}  Conectar celular",()=>s.go("lobby",{overlay:!0}),{cls:"center"}),oe("\u{1F3E0}  Sair para o menu",()=>s.quitToMenu(),{cls:"center"})),nt("div",{class:"hint",html:'<span class="key">Start</span> continua \xB7 <span class="key">B</span> volta'})),onBack:()=>s.resume(),title:"Pausa"}}var wv=(s,t)=>s.isPlayer?t?`${s.label} (${s.character.name})`:`Voc\xEA (${s.character.name})`:s.name;function Od(s,{results:t,mode:e,champ:n,trackDef:i,newRecord:r,multi:a=!1}){let o=t.map(u=>nt("tr",{class:u.isPlayer?"me"+(a?" pl"+(u.playerIndex+1):""):""},nt("td",{class:"pos"},`${u.place}\xBA`),nt("td",{},nt("span",{style:`display:inline-block;width:14px;height:14px;border-radius:50%;margin-right:8px;background:${Ho(u.character.color)};border:2px solid #fff`}),wv(u,a)),nt("td",{style:"font-variant-numeric:tabular-nums"},u.estimated?`~${Zn(u.time)}`:Zn(u.time)),nt("td",{style:"opacity:.8;font-size:15px"},isFinite(u.bestLap)?`melhor volta ${Zn(u.bestLap)}`:""),e==="championship"?nt("td",{style:"color:#ffd23f;font-weight:900"},`+${Dr[u.place-1]||0}`):null)),c=t.filter(u=>u.isPlayer).sort((u,m)=>u.place-m.place)[0],h="Resultado";e==="training"&&!a?h="\u23F1 Treino conclu\xEDdo":a&&c?h=c.place===1?`\u{1F3C6} ${c.label} venceu!`:`${c.label} chegou na frente!`:c&&c.place===1&&t.length>1&&(h="\u{1F3C6} Vit\xF3ria!");let f=[];return e==="championship"?n.index<Kn.length-1?f.push(oe("\u25B6  Ver classifica\xE7\xE3o",()=>s.go("champStandings"),{cls:"primary",autofocus:!0})):f.push(oe("\u{1F3C6}  Resultado final",()=>s.go("champStandings"),{cls:"primary",autofocus:!0})):(f.push(oe("\u21BA  Correr de novo",()=>s.restartRace(),{cls:"primary",autofocus:!0})),f.push(oe("\u{1F5FA}  Escolher outra pista",()=>{s.endRace(),s.state="menu",s.go("track")},{cls:"center"}))),f.push(oe("\u{1F3E0}  Menu principal",()=>s.quitToMenu(),{cls:"center"})),{el:In("dim",nt("h2",{class:"title"},h),nt("p",{class:"sub"},i.name+(r?" \xB7 \u2B50 NOVO RECORDE!":"")),nt("div",{class:"panel"},nt("table",{class:"res"},...o)),nt("div",{class:"menu row",style:"margin-top:14px;flex-direction:row;min-width:0"},...f)),onBack:null,title:"Resultado"}}function Bd(s){let t=s.champ,e=Object.values(t.points).sort((d,u)=>u.pts-d.pts),n=t.index>=Kn.length-1,i=!!t.multi,r=d=>d.isPlayer?i?`${d.label} (${d.name})`:`Voc\xEA (${d.name})`:d.name,a=d=>d.isPlayer?i?d.label:"Voc\xEA":d.name,o=e.map((d,u)=>nt("tr",{class:d.isPlayer?"me":""},nt("td",{class:"pos"},`${u+1}\xBA`),nt("td",{},nt("span",{style:`display:inline-block;width:14px;height:14px;border-radius:50%;margin-right:8px;background:${Ho(d.color)};border:2px solid #fff`}),r(d)),nt("td",{style:"color:#ffd23f;font-weight:900"},`${d.pts} pts`))),l=e.findIndex(d=>d.isPlayer)+1,c=e[0]?a(e[0]):"",h=n?nt("div",{class:"podium"},...[1,0,2].map(d=>e[d]?nt("div",{style:`height:${[96,72,54][d]}px`},`${d+1}\xBA`,nt("br"),a(e[d])):null)):null;return{el:In("bg",nt("h2",{class:"title"},n?i?`\u{1F3C6} Campe\xE3o: ${c}!`:l===1?"\u{1F3C6} Campe\xE3o!":`Campeonato encerrado: ${l}\xBA lugar`:`Classifica\xE7\xE3o \u2014 ap\xF3s corrida ${t.index+1}/${Kn.length}`),h,nt("div",{class:"panel"},nt("table",{class:"res"},...o)),nt("div",{class:"menu",style:"margin-top:18px"},n?oe("\u{1F3E0}  Menu principal",()=>s.quitToMenu(),{cls:"primary",autofocus:!0}):oe(`\u25B6  Pr\xF3xima: ${Kn[t.index+1].name}`,()=>s.nextChampRace(),{cls:"primary",autofocus:!0}),n?null:oe("\u{1F3E0}  Abandonar campeonato",()=>s.quitToMenu(),{cls:"center"}))),onBack:null}}function zd(s){let t=Kn.map(n=>{let i=s.records[n.id]||{};return nt("tr",{},nt("td",{},n.name),nt("td",{},i.bestLap?`Volta: ${Zn(i.bestLap)}`:"Volta: \u2014"),nt("td",{},i.bestRace?`Corrida: ${Zn(i.bestRace)} (${i.bestRaceLaps} voltas)`:"Corrida: \u2014"),nt("td",{},`Vit\xF3rias: ${i.wins||0}`))});return{el:In("bg",nt("h2",{class:"title"},"\u{1F3C6} Recordes"),nt("div",{class:"panel"},nt("table",{class:"res"},...t)),nt("div",{class:"menu",style:"margin-top:18px"},oe("\u25C0  Voltar",()=>s.go("title"),{cls:"center",autofocus:!0}))),onBack:()=>s.go("title")}}function Ev(s){let t=(0,Rd.default)(0,"M");return t.addData(s),t.make(),t.createSvgTag({cellSize:6,margin:2,scalable:!0})}function kd(s,{next:t=null,from:e="title",overlay:n=!1}={}){let i=s.host;i.start();let r=nt("div",{class:"qr-box"}),a=nt("div",{class:"qr-status"}),o=nt("div",{class:"qr-url"}),l=nt("div",{class:"slots"}),c=nt("div",{}),h="",f=location.protocol==="file:"||location.protocol==="http:"&&!/^(localhost|127\.|192\.168\.|10\.|172\.)/.test(location.hostname),d=()=>{let v=i.status;a.innerHTML=v==="ready"?'<b style="color:#06d6a0">\u25CF Pronto</b> \u2014 escaneie com a c\xE2mera do outro celular':v==="connecting"?'<b style="color:#ffd23f">\u25CF Conectando ao servidor de pareamento\u2026</b>':v==="error"?`<b style="color:#ff5a6a">\u25CF ${i.error||"Sem conex\xE3o"}</b> (tentando de novo\u2026)`:"";let M=i.joinUrl();M!==h&&(v==="ready"||v==="connecting")&&(h=M,r.innerHTML=Ev(M),o.textContent=M),r.style.opacity=v==="ready"?"1":"0.35",c.innerHTML=location.protocol==="file:"?'<div class="warnbox">\u26A0 O jogo foi aberto como arquivo local. Para o outro celular conseguir abrir o controle, abra o jogo pelo endere\xE7o <b>https</b> (veja o LEIA-ME).</div>':f?'<div class="warnbox">\u26A0 Endere\xE7o sem https: alguns celulares bloqueiam o controle e a Gamepad API. Prefira o endere\xE7o https.</div>':"";let[A,T]=s.input.assignment(),b=A.find(y=>y.kind!=="keyboard"),_=i.peerList(),p=y=>{let w=_.find(E=>E.id===y);return w?` \xB7 ${w.via==="rtc"?"Wi-Fi direto":"via internet"}${w.lat!==null&&w.lat!==void 0?` \xB7 ${w.lat} ms`:""}`:""},g=(y,w,E)=>`<div class="slot" style="border-color:${E}"><b style="color:${E}">Jogador ${y}</b><span>${w?w.kind==="remote"?"\u{1F4F1} "+w.label+" (celular)"+p(w.id):"\u{1F3AE} "+w.label.slice(0,40):y===1?"Teclado / toque \u2014 conecte o GameSir":"\u2014 aguardando celular \u2014"}</span></div>`;l.innerHTML=g(1,b,"#ffd23f")+g(2,T[0],"#3ee0ff")},u=[];t&&u.push(oe("Continuar \u25B6",()=>s.go(t,{player:0}),{cls:"primary",autofocus:!0})),u.push(oe("\u21BB  Gerar novo c\xF3digo",async()=>{await i.renewRoom(),h="",d()},{cls:"center"})),u.push(oe("\u25C0  Voltar",()=>m(),{cls:"center",autofocus:!t}));let m=()=>{n?s.go("pause"):t?s.go("modes"):s.go(e==="title"?"title":e)},S=In(n?"dim":"bg",nt("h2",{class:"title"},"\u{1F4F1} Conectar celular como controle"),nt("div",{class:"lobby"},nt("div",{class:"panel qr-panel"},r,a),nt("div",{class:"panel",style:"flex:1;min-width:0"},nt("ol",{class:"steps"},nt("li",{html:"No <b>outro celular</b>, abra a <b>c\xE2mera</b> e aponte para o QR Code."}),nt("li",{html:"Toque no link que aparecer. O controle abre no navegador."}),nt("li",{html:"Deite o celular (horizontal). Pronto: ele vira o controle do <b>Jogador 2</b>."})),l,c,nt("div",{class:"hint",style:"text-align:left;margin-top:8px"},"Os dois celulares precisam de internet. Na mesma rede Wi-Fi a conex\xE3o fica direta e mais r\xE1pida. Se o controle fechar, \xE9 s\xF3 abrir o mesmo link de novo."),o,nt("div",{class:"menu row",style:"flex-direction:row;margin-top:10px;min-width:0;justify-content:flex-start"},...u))));d();let x=setInterval(d,1e3);return{el:S,onBack:m,onNetStatus:d,onDevices:d,onLeave:()=>clearInterval(x),title:"Conectar celular"}}var Hc={missile:'<svg viewBox="0 0 64 64"><g transform="rotate(-45 32 32)"><rect x="24" y="14" width="16" height="34" rx="6" fill="#e63946" stroke="#3a0000" stroke-width="2"/><path d="M24 18 Q32 0 40 18Z" fill="#fff" stroke="#3a0000" stroke-width="2"/><path d="M24 40 L14 52 L24 48Z M40 40 L50 52 L40 48Z" fill="#ffd23f" stroke="#3a0000" stroke-width="2"/><circle cx="32" cy="26" r="4" fill="#3ee0ff"/><path d="M27 50 Q32 64 37 50Z" fill="#ff9f1c"/></g></svg>',coconut:'<svg viewBox="0 0 64 64"><circle cx="32" cy="34" r="22" fill="#7a4a24" stroke="#2a1500" stroke-width="3"/><circle cx="26" cy="22" r="3.5" fill="#2a1500"/><circle cx="36" cy="20" r="3.5" fill="#2a1500"/><circle cx="32" cy="29" r="3.5" fill="#2a1500"/><path d="M18 40 Q24 46 30 44" stroke="#a06a3a" stroke-width="3" fill="none"/></svg>',nitro:'<svg viewBox="0 0 64 64"><rect x="20" y="16" width="24" height="40" rx="8" fill="#ffb703" stroke="#5a2a00" stroke-width="3"/><rect x="26" y="8" width="12" height="10" rx="3" fill="#888" stroke="#333" stroke-width="2"/><path d="M34 22 L26 38 L32 38 L28 50 L40 32 L34 32 L38 22Z" fill="#fff"/></svg>',shield:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="24" fill="rgba(76,201,240,.45)" stroke="#4cc9f0" stroke-width="4"/><ellipse cx="24" cy="22" rx="8" ry="5" fill="rgba(255,255,255,.75)" transform="rotate(-30 24 22)"/></svg>',mine:'<svg viewBox="0 0 64 64"><g stroke="#9b5de5" stroke-width="5" stroke-linecap="round"><path d="M32 6V58M6 32H58M13 13L51 51M51 13L13 51"/></g><circle cx="32" cy="32" r="17" fill="#3a2a5a" stroke="#120020" stroke-width="3"/><circle cx="32" cy="27" r="4" fill="#ff2a6d"/></svg>',hyper:'<svg viewBox="0 0 64 64"><defs><linearGradient id="hg" x1="0" x2="1"><stop offset="0" stop-color="#06d6a0"/><stop offset=".5" stop-color="#3ee0ff"/><stop offset="1" stop-color="#b388ff"/></linearGradient></defs><path d="M38 4 L14 36 L30 36 L24 60 L50 24 L34 24Z" fill="url(#hg)" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg>'},zc=Object.keys(Hc),kc=s=>"#"+s.toString(16).padStart(6,"0"),Gc=class{constructor(t,e){let n=document.createElement("div");n.className="hud-view p"+(e+1),n.innerHTML=`
      <div class="hud-tag">J${e+1}</div>
      <div class="hud-place"><span class="hud-place-n">8</span><span class="hud-place-s">\xBA</span><small class="hud-place-of">/8</small></div>
      <div class="hud-lap">VOLTA <b class="hud-lap-n">1/3</b></div>
      <div class="hud-time">0:00.000</div>
      <div class="hud-laptimes"></div>
      <div class="hud-item"><div class="hud-item-icon"></div><div class="hud-item-name"></div><div class="hud-item-hint">B</div></div>
      <div class="hud-speed"><svg viewBox="0 0 120 70"><path d="M10 64 A50 50 0 0 1 110 64" class="spd-bg"/><path d="M10 64 A50 50 0 0 1 110 64" class="spd-fg"/></svg><div><b class="hud-speed-n">0</b><small>km/h</small></div></div>
      <div class="hud-drift"><span></span><span></span><span></span></div>
      <div class="hud-center"></div>
      <div class="hud-count"></div>
      <div class="hud-timeleft hidden"></div>
      <div class="hud-wrong hidden">\u27F2 CONTRAM\xC3O!</div>
      <div class="hud-lookback hidden">\u{1F440} OLHANDO PARA TR\xC1S</div>
      <div class="hud-done hidden">\u{1F3C1} Chegou! Aguarde\u2026</div>`,t.appendChild(n),this.el=n;let i=r=>n.querySelector("."+r);this.$={};for(let r of["hud-place","hud-place-n","hud-place-of","hud-lap-n","hud-time","hud-laptimes","hud-item","hud-item-icon","hud-item-name","hud-item-hint","hud-speed","hud-speed-n","hud-drift","hud-center","hud-count","hud-wrong","hud-lookback","hud-timeleft","hud-done"])this.$[r]=i(r);this.arc=n.querySelector(".spd-fg"),this.lastItem=void 0,this.rollIdx=0,this.lastCount=0,this._lt="",this.speedCanvas=document.createElement("canvas"),this.speedCanvas.className="speedlines",n.prepend(this.speedCanvas),this.slCtx=this.speedCanvas.getContext("2d")}remove(){this.el.remove()}update(t,e){let n=this.$;n["hud-place-n"].textContent=t.place,n["hud-place-of"].textContent="/"+t.n,n["hud-place"].classList.toggle("p1",t.place===1),n["hud-place"].style.display=t.n>1?"":"none",n["hud-lap-n"].textContent=`${t.lap}/${t.laps}`,n["hud-time"].textContent=Zn(t.time);let i="";t.multi||t.lapTimes.forEach((u,m)=>{i+=`<div>V${m+1}: ${Zn(u)}${u===t.bestLap?" \u2B50":""}</div>`}),this._lt!==i&&(n["hud-laptimes"].innerHTML=i,this._lt=i);let r=n["hud-item"];t.roulette?(this.rollIdx=(this.rollIdx+1)%(zc.length*4),this.rollIdx%4===0&&(n["hud-item-icon"].innerHTML=Hc[zc[this.rollIdx/4%zc.length]]),r.classList.add("rolling"),r.classList.remove("ready"),n["hud-item-name"].textContent="",this.lastItem="__roll"):t.item!==this.lastItem&&(this.lastItem=t.item,r.classList.remove("rolling"),r.classList.toggle("ready",!!t.item),n["hud-item-icon"].innerHTML=t.item?Hc[t.item]:"",n["hud-item-name"].textContent=t.item?Oc[t.item].name:"");let a=e?e.lastDevice:"gamepad",o=a==="keyboard"?"E":a==="remote"?"ITEM":"B";n["hud-item-hint"].textContent!==o&&(n["hud-item-hint"].textContent=o);let l=Math.round(t.speed);n["hud-speed-n"].textContent=l,this.arc.style.strokeDashoffset=String(157*(1-Math.min(1,l/170))),n["hud-speed"].classList.toggle("boost",t.boosting);let c=n["hud-drift"];c.classList.toggle("on",t.driftTier>=0);for(let u=0;u<3;u++)c.children[u].className=t.driftTier>u?"t"+(u+1):"";t.countdown!==this.lastCount&&(this.lastCount=t.countdown,n["hud-count"].innerHTML=t.countdown>0?`<span class="n">${t.countdown}</span>`:"");let h=n["hud-center"],f=new Set(t.messages.map(u=>String(u.id)));for(let u of Array.from(h.children))f.has(u.dataset.id)||u.remove();for(let u of t.messages)if(!h.querySelector(`[data-id="${u.id}"]`)){let m=document.createElement("div");m.className="msg "+u.kind,m.dataset.id=u.id,m.textContent=u.text,h.appendChild(m)}n["hud-wrong"].classList.toggle("hidden",!t.wrongWay),n["hud-lookback"].classList.toggle("hidden",!t.lookBack),n["hud-done"].classList.toggle("hidden",!(t.multi&&t.finished&&t.state==="running"));let d=n["hud-timeleft"];t.timeLeft!==null&&t.timeLeft!==void 0?(d.classList.remove("hidden"),d.textContent=`\u23F1 ${Math.ceil(t.timeLeft)}s`,d.classList.toggle("urgent",t.timeLeft<10)):d.classList.add("hidden"),this.drawSpeedLines(t)}drawSpeedLines(t){let e=this.speedCanvas,n=this.slCtx,i=Math.max(64,Math.floor(this.el.clientWidth/3)),r=Math.max(64,Math.floor(this.el.clientHeight/3));(e.width!==i||e.height!==r)&&(e.width=i,e.height=r);let a=t.kart,o=(t.boosting?1:0)+Math.max(0,Math.abs(a.speed)/a.stats.maxSpeed-.85)*3;if(o<=.05||t.state==="intro"){this._slDrawn&&(n.clearRect(0,0,i,r),this._slDrawn=!1);return}n.clearRect(0,0,i,r),this._slDrawn=!0;let l=i/2,c=r*.55,h=Math.floor(10+o*18);n.strokeStyle=t.hyper?"rgba(160,255,230,0.35)":"rgba(255,255,255,0.28)",n.lineWidth=1.5;for(let f=0;f<h;f++){let d=Math.random()*Math.PI*2,u=Math.max(i,r)*(.35+Math.random()*.25),m=12+Math.random()*35*Math.min(1.5,o);n.beginPath(),n.moveTo(l+Math.cos(d)*u,c+Math.sin(d)*u*.7),n.lineTo(l+Math.cos(d)*(u+m),c+Math.sin(d)*(u+m)*.7),n.stroke()}}},Go=class{constructor(){this.el=document.getElementById("hud"),this.mm=document.getElementById("minimap"),this.mmCtx=this.mm.getContext("2d"),this.standEl=document.getElementById("hud-standings"),this.views=[],this.standTick=0}show(t){this.el.classList.toggle("hidden",!t)}setup(t){for(let e of this.views)e.remove();this.views=t.humans.map((e,n)=>new Gc(this.el,n)),this.el.classList.toggle("split",t.humans.length>1),this.stack=null,this.setTrack(t.track)}setTrack(t){this.track=t;let e=t.bounds(),n=30,i=e.maxX-e.minX+n*2,r=e.maxZ-e.minZ+n*2,a=200/Math.max(i,r);this.mmT={s:a,ox:110-(e.minX+e.maxX)/2*a,oz:110-(e.minZ+e.maxZ)/2*a};let o=document.createElement("canvas");o.width=220,o.height=220;let l=o.getContext("2d"),c=(m,S)=>[m*a+this.mmT.ox,S*a+this.mmT.oz];l.lineCap="round",l.lineJoin="round";let h=()=>{l.beginPath();for(let m=0;m<=t.n;m+=4){let[S,x]=c(t.px[m%t.n],t.pz[m%t.n]);m?l.lineTo(S,x):l.moveTo(S,x)}l.closePath()};l.strokeStyle="rgba(0,0,0,.6)",l.lineWidth=12,h(),l.stroke(),l.strokeStyle="#e8e8f0",l.lineWidth=7,h(),l.stroke();for(let m of t.shortcuts){l.strokeStyle=m.bridge?"#ff8a3a":"#c9a36a",l.lineWidth=4,l.setLineDash([4,4]),l.beginPath();for(let S=0;S<m.m;S++){let[x,v]=c(m.px[S],m.pz[S]);S?l.lineTo(x,v):l.moveTo(x,v)}l.stroke(),l.setLineDash([])}let f=t.frameAt(0),[d,u]=c(f.x,f.z);l.fillStyle="#ffd23f",l.fillRect(d-5,u-5,10,10),this.mmBase=o}update(t){if(!this.views.length)return;let e=t.layout==="stack";e!==this.stack&&(this.stack=e,this.el.classList.toggle("stack",e)),t.humans.forEach((i,r)=>{this.views[r]&&this.views[r].update(t.hudState(i),i.human.input)}),this.standTick++;let n=t.humans.length>1;if(this.standTick%10===0){let i="";if(t.karts.length>1&&!n)for(let r of t.standings||t.karts)i+=`<div class="${r.human?"me":""}">${r.human?"Voc\xEA":r.name}<i style="background:${kc(r.character.color)}"></i><em>${r.place}\xBA</em></div>`;this._stand!==i&&(this.standEl.innerHTML=i,this._stand=i)}this.drawMinimap(t)}drawMinimap(t){let e=this.mmCtx;e.clearRect(0,0,220,220),this.mmBase&&e.drawImage(this.mmBase,0,0);let{s:n,ox:i,oz:r}=this.mmT;for(let o of t.items.entities)o.type==="missile"&&(e.fillStyle="#ff3355",e.beginPath(),e.arc(o.x*n+i,o.z*n+r,3,0,7),e.fill());let a=[...t.karts].sort((o,l)=>(o.human?1:0)-(l.human?1:0));for(let o of a){let l=o.x*n+i,c=o.z*n+r;o.human?(e.save(),e.translate(l,c),e.rotate(-o.heading),e.fillStyle=kc(o.human.color),e.strokeStyle="#000",e.lineWidth=2,e.beginPath(),e.moveTo(0,8),e.lineTo(6,-6),e.lineTo(-6,-6),e.closePath(),e.fill(),e.stroke(),e.restore()):(e.fillStyle=kc(o.character.color),e.strokeStyle="#fff",e.lineWidth=1.5,e.beginPath(),e.arc(l,c,4.5,0,7),e.fill(),e.stroke())}}};var Vc=new Map,Gd=4;function Vd(s){Gd=s}function on(s,t,e,n,{repeat:i=!0,srgb:r=!0}={}){if(Vc.has(s))return Vc.get(s);let a=_d(t,e),o=a.getContext("2d");n(o,t,e);let l=new qi(a);return i&&(l.wrapS=xn,l.wrapT=xn),r&&(l.colorSpace=sn),l.anisotropy=Gd,l.needsUpdate=!0,Vc.set(s,l),l}function jn(s,t,e,n,i,r,a=1,o=2){let l=pi(a);s.fillStyle=n,s.fillRect(0,0,t,e);for(let c=0;c<r;c++){let h=(l()-.5)*i;s.fillStyle=h>0?`rgba(255,255,255,${h})`:`rgba(0,0,0,${-h})`;let f=o*(.5+l());s.fillRect(l()*t,l()*e,f,f)}}function Wc(s){return on("road-"+s,256,512,(t,e,n)=>{jn(t,e,n,s==="volcano"?"#3a3433":s==="urban"?"#2c2d33":"#6d6a66",.25,9e3,3,2);let r=s==="volcano"?"#ff8c3a":s==="urban"?"#f8f8f8":"#ffffff";t.fillStyle=r,t.globalAlpha=.85,t.fillRect(10,0,6,n),t.fillRect(e-16,0,6,n),t.fillStyle=s==="urban"?"#ffd23f":s==="volcano"?"#ffb070":"#ffffff",t.globalAlpha=.8;for(let a=0;a<n;a+=128)t.fillRect(e/2-4,a,8,64);t.globalAlpha=1,t.fillStyle="rgba(0,0,0,0.12)",t.fillRect(e*.3,0,14,n),t.fillRect(e*.66,0,14,n)})}function Wd(s){return on("curb-"+s,64,128,(t,e,n)=>{let i=s==="volcano"?"#ff6a00":s==="urban"?"#ff2a6d":"#e63946",r=s==="volcano"?"#222":"#ffffff";t.fillStyle=i,t.fillRect(0,0,e,n/2),t.fillStyle=r,t.fillRect(0,n/2,e,n/2)})}function es(s){return on("ground-"+s,512,512,(t,e,n)=>{let i=pi(s.length*31);if(s==="grass"){jn(t,e,n,"#5fb442",.22,3e4,5,2);for(let r=0;r<60;r++)t.fillStyle=`rgba(40,110,30,${.15+i()*.2})`,t.beginPath(),t.arc(i()*e,i()*n,10+i()*30,0,7),t.fill()}else if(s==="sand"){jn(t,e,n,"#ecd59a",.18,3e4,6,2);for(let r=0;r<40;r++)t.fillStyle=`rgba(200,170,100,${.1+i()*.15})`,t.beginPath(),t.arc(i()*e,i()*n,10+i()*40,0,7),t.fill()}else if(s==="dirt")jn(t,e,n,"#a87a4a",.25,25e3,7,3);else if(s==="rock"){jn(t,e,n,"#4a3b36",.3,3e4,8,3),t.strokeStyle="rgba(255,90,20,0.35)",t.lineWidth=2;for(let r=0;r<25;r++){t.beginPath();let a=i()*e,o=i()*n;t.moveTo(a,o);for(let l=0;l<6;l++)a+=(i()-.5)*50,o+=(i()-.5)*50,t.lineTo(a,o);t.stroke()}}else if(s==="concrete"){jn(t,e,n,"#55565e",.18,2e4,9,2),t.strokeStyle="rgba(0,0,0,0.35)",t.lineWidth=3;for(let r=0;r<=4;r++)t.beginPath(),t.moveTo(r*e/4,0),t.lineTo(r*e/4,n),t.stroke(),t.beginPath(),t.moveTo(0,r*n/4),t.lineTo(e,r*n/4),t.stroke()}else s==="asphaltCity"&&jn(t,e,n,"#26262e",.2,2e4,10,2)})}function Wo(){return on("lava",256,256,(s,t,e)=>{let n=s.createLinearGradient(0,0,t,e);n.addColorStop(0,"#ff3d00"),n.addColorStop(.5,"#ff9100"),n.addColorStop(1,"#ff3d00"),s.fillStyle=n,s.fillRect(0,0,t,e);let i=pi(42);for(let r=0;r<70;r++)s.fillStyle=`rgba(60,10,0,${.3+i()*.5})`,s.beginPath(),s.ellipse(i()*t,i()*e,6+i()*26,4+i()*14,i()*3,0,7),s.fill();for(let r=0;r<40;r++)s.fillStyle=`rgba(255,240,120,${.3+i()*.5})`,s.beginPath(),s.arc(i()*t,i()*e,2+i()*6,0,7),s.fill()})}function Xc(){return on("water",256,256,(s,t,e)=>{s.fillStyle="#1aa5c8",s.fillRect(0,0,t,e);let n=pi(11);for(let i=0;i<160;i++){s.strokeStyle=`rgba(255,255,255,${.08+n()*.25})`,s.lineWidth=1+n()*2;let r=n()*t,a=n()*e,o=8+n()*20;s.beginPath(),s.moveTo(r,a),s.quadraticCurveTo(r+o/2,a-3,r+o,a),s.stroke()}})}function Xd(s="#ffb703"){return on("chev-"+s,128,128,(t,e,n)=>{t.fillStyle="#20140a",t.fillRect(0,0,e,n),t.fillStyle=s;for(let i=0;i<2;i++){let r=i*n/2;t.beginPath(),t.moveTo(10,r+56),t.lineTo(e/2,r+12),t.lineTo(e-10,r+56),t.lineTo(e-10,r+40),t.lineTo(e/2,r-4+12),t.lineTo(10,r+40),t.closePath(),t.fill()}})}function qd(){return on("ramp",128,128,(s,t,e)=>{s.fillStyle="#ffd23f",s.fillRect(0,0,t,e),s.fillStyle="#222";for(let n=-2;n<6;n++)s.beginPath(),s.moveTo(n*32,0),s.lineTo(n*32+16,0),s.lineTo(n*32+16+64,e),s.lineTo(n*32+64,e),s.fill()})}function Yd(){return on("checker",128,32,(s,t,e)=>{for(let i=0;i<e/16;i++)for(let r=0;r<t/16;r++)s.fillStyle=(r+i)%2?"#111":"#fff",s.fillRect(r*16,i*16,16,16)})}function qc(s){return on("wall-"+s,256,64,(t,e,n)=>{if(s==="tropical"){jn(t,e,n,"#b7834a",.25,3e3,12,2),t.fillStyle="rgba(70,40,10,0.6)";for(let i=0;i<e;i+=32)t.fillRect(i,0,3,n);t.fillStyle="#ffffff",t.fillRect(0,0,e,6)}else if(s==="urban"){for(let i=0;i<e;i+=64)t.fillStyle="#e8e8ea",t.fillRect(i,0,32,n),t.fillStyle="#ff2a6d",t.fillRect(i+32,0,32,n);t.fillStyle="rgba(0,0,0,0.2)",t.fillRect(0,n-10,e,10)}else jn(t,e,n,"#2e2422",.3,4e3,13,3),t.fillStyle="#ff6a00",t.fillRect(0,0,e,4)})}function $d(s=1,t=!0){return on("win-"+s+t,128,256,(e,n,i)=>{let r=pi(s*77);e.fillStyle=t?"#141826":"#8aa0b8",e.fillRect(0,0,n,i);let a=4,o=8;for(let l=0;l<o;l++)for(let c=0;c<a;c++){let h=r()<.55,f=r()<.7?"255,214,140":r()<.5?"140,220,255":"255,120,200";e.fillStyle=t?h?`rgba(${f},${.7+r()*.3})`:"rgba(40,50,70,1)":h?"#cfe6ff":"#5a7088",e.fillRect(c*(n/a)+6,l*(i/o)+6,n/a-12,i/o-12)}})}function Zd(s=1){return on("winE-"+s,128,256,(t,e,n)=>{let i=pi(s*77);t.fillStyle="#000",t.fillRect(0,0,e,n);let r=4,a=8;for(let o=0;o<a;o++)for(let l=0;l<r;l++){let c=i()<.55,h=i()<.7?"255,200,120":i()<.5?"120,210,255":"255,100,190";i(),i(),c&&(t.fillStyle=`rgba(${h},1)`,t.fillRect(l*(e/r)+6,o*(n/a)+6,e/r-12,n/a-12))}})}function Yc(s,{w:t=512,h:e=128,bg:n="#111",fg:i="#fff",font:r="bold 72px sans-serif",border:a=null}={}){return on("txt-"+s+n+i,t,e,o=>{o.fillStyle=n,o.fillRect(0,0,t,e),a&&(o.strokeStyle=a,o.lineWidth=8,o.strokeRect(4,4,t-8,e-8)),o.fillStyle=i,o.font=r,o.textAlign="center",o.textBaseline="middle",o.fillText(s,t/2,e/2+4)},{repeat:!1})}var Hd=["JULIA","PAULINHO","NITRO","KART CITY","PIZZA 24H","NEON","ARCADE","HOTEL","CAF\xC9"],Vo=["#ff2a6d","#3ee0ff","#ffd23f","#06d6a0","#b388ff"];function Jd(){return{texture:on("neon-atlas",768,384,r=>{for(let a=0;a<18;a++){let o=a%3*256,l=Math.floor(a/3)*64,c=Hd[a%Hd.length],h=Vo[a%Vo.length],f=Vo[(a*2+1)%Vo.length];r.fillStyle="#0a0a14",r.fillRect(o,l,256,64),r.strokeStyle=f,r.lineWidth=4,r.strokeRect(o+3,l+3,250,58),r.fillStyle=h,r.font="bold 36px sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(c,o+128,l+32+2,236)}},{repeat:!1}),count:18,uv:r=>{let a=r%3,o=Math.floor(r/3);return[a/3,1-(o+1)/6,(a+1)/3,1-o/6]}}}function Kd(){return on("tunnel",256,128,(s,t,e)=>{jn(s,t,e,"#4a4a52",.2,6e3,14,2),s.fillStyle="rgba(0,0,0,0.3)";for(let n=0;n<t;n+=32)s.fillRect(n,0,2,e)})}function $c(){return on("itembox",128,128,(s,t,e)=>{let n=s.createLinearGradient(0,0,t,e);n.addColorStop(0,"#ff5fd2"),n.addColorStop(.33,"#ffd23f"),n.addColorStop(.66,"#3ee0ff"),n.addColorStop(1,"#8a5cff"),s.fillStyle=n,s.fillRect(0,0,t,e),s.fillStyle="rgba(255,255,255,0.9)",s.font="bold 84px sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText("?",t/2,e/2+6)},{repeat:!1})}function gi(s,t,e,n,i,r,a={}){let{y0:o=0,y1:l=o,skip:c=null,uv:h="along",vScale:f=10,uScale:d=20,step:u=1}=a,m=[],S=[],x=[],v=new Float32Array(e),M=new Float32Array(e);for(let g=0;g<e;g++){let y=n?(g-1+e)%e:Math.max(0,g-1),w=n?(g+1)%e:Math.min(e-1,g+1),E=s[w]-s[y],I=t[w]-t[y],L=Math.hypot(E,I)||1;v[g]=E/L,M[g]=I/L}let A=0,T=-1,b=n?e+1:e,_=-1;for(let g=0;g<b;g+=u){let y=g%e;if(_>=0&&(A+=Math.hypot(s[y]-s[_],t[y]-t[_])),_=y,c&&c(y)){T=-1;continue}let E=-M[y],I=v[y],L=m.length/3;if(m.push(s[y]+E*i,o,t[y]+I*i),m.push(s[y]+E*r,l,t[y]+I*r),h==="world"?S.push((s[y]+E*i)/d,(t[y]+I*i)/d,(s[y]+E*r)/d,(t[y]+I*r)/d):S.push(0,A/f,1,A/f),T>=0){let P=L-2,F=L-1,N=L,O=L+1;x.push(P,F,N,F,O,N)}T=L}let p=new xe;return p.setAttribute("position",new Xt(m,3)),p.setAttribute("uv",new Xt(S,2)),p.setIndex(x),p.computeVertexNormals(),p}function Xo(s,t,e,n,i,r,a={}){let{skip:o=null,vScale:l=6,base:c=0}=a,h=[],f=[],d=[],u=n?e+1:e,m=0,S=-1,x=!1;for(let M=0;M<u;M++){let A=M%e,T=n?(A-1+e)%e:Math.max(0,A-1),b=n?(A+1)%e:Math.min(e-1,A+1),_=s[b]-s[T],p=t[b]-t[T],g=Math.hypot(_,p)||1,y=-p/g,w=_/g;if(S>=0&&(m+=Math.hypot(s[A]-s[S],t[A]-t[S])),S=A,o&&o(A)){x=!1;continue}let E=s[A]+y*i,I=t[A]+w*i,L=h.length/3;h.push(E,c,I,E,c+r,I),f.push(m/l,0,m/l,1),x&&(i>0?d.push(L-2,L-1,L,L-1,L+1,L):d.push(L-2,L,L-1,L-1,L,L+1)),x=!0}let v=new xe;return v.setAttribute("position",new Xt(h,3)),v.setAttribute("uv",new Xt(f,2)),v.setIndex(d),v.computeVertexNormals(),v}function Ye(s){return new ve({roughness:.9,metalness:0,...s})}function Qd(s,t){let e=new ae,n=s.def,i=n.theme,{px:r,pz:a,n:o}=s,l=s.halfW,c={pads:[],water:null,lava:null,lights:[],extra:[]},h=b=>s.isBridge(s.indexToT(b)),f=Wc(i),d=new ht(gi(r,a,o,!0,-l,l,{y0:.03,vScale:14}),Ye({map:f,roughness:.85}));d.receiveShadow=!0,e.add(d);let u=Wd(i),m=Ye({map:u,roughness:.7});for(let b of[-1,1]){let _=gi(r,a,o,!0,b<0?-l-1.6:l,b<0?-l:l+1.6,{y0:.045,vScale:4}),p=new ht(_,m);p.receiveShadow=!0,e.add(p)}{let b=s.frameAt(0),_=new Ue(n.width,3.2),p=Yd().clone();p.needsUpdate=!0,p.wrapS=p.wrapT=xn,p.repeat.set(n.width/8,1);let g=new ht(_,Ye({map:p}));g.rotation.x=-Math.PI/2,g.rotation.z=b.heading,g.position.set(b.x,.06,b.z),g.receiveShadow=!0,e.add(g);let y=new ae,w=Ye({color:i==="volcano"?3355443:15658734,metalness:.4,roughness:.4});for(let P of[-1,1]){let F=new ht(new Lt(1.2,12,1.2),w);F.position.set(P*(l+2.5),6,0),F.castShadow=!0,y.add(F)}let E=new ht(new Lt(n.width+6.2,4.4,1),w);E.position.set(0,10.6,0),E.castShadow=!0,y.add(E);let I=new ht(new Ue(n.width*.9,2),new fe({map:Yc("JULIA E PAULINHO CART",{w:1024,h:112,font:"bold 78px sans-serif",bg:"#14213d",fg:"#ffd23f",border:"#ff2a6d"})}));I.position.set(0,11.6,-.52),I.rotation.y=Math.PI,y.add(I);let L=[];for(let P=0;P<4;P++){let F=new ve({color:2236962,emissive:0,emissiveIntensity:2}),N=new ht(new re(.55,16,12),F);N.position.set(-2.1+P*1.4,9.4,-.7),y.add(N),L.push(N)}c.lights=L,y.position.set(b.x,0,b.z),y.rotation.y=b.heading,e.add(y)}let S=qc(i),x=Ye({map:S,side:Re,roughness:.8}),v=(b,_,p)=>s.shortcuts.some(g=>{for(let y=0;y<g.m;y++)if((g.px[y]-b)**2+(g.pz[y]-_)**2<(g.corridor+p)**2)return!0;return!1}),M={};for(let b of[-1,1]){let _=y=>{let w=s.indexToT(y);if(s.isBridge(w))return!0;let E=r[y]+-s.tz[y]*b*s.wallDist,I=a[y]+s.tx[y]*b*s.wallDist;return v(E,I,1.5)},p=i==="urban"?1.3:1.1,g=new ht(Xo(r,a,o,!0,b*s.wallDist,p,{skip:_}),x);g.castShadow=!0,g.receiveShadow=!0,e.add(g)}let A=60;if(i==="tropical"||i==="volcano"){let _=es(i==="tropical"?"grass":"rock"),p=Ye({map:_,side:Re}),g=es(i==="tropical"?"sand":"rock"),y=Ye({map:g,side:Re});for(let L of[-1,1]){let P=L*(l+1.5),F=L*(s.wallDist+2),N=L*A,O=L*(A+14),tt=gi(r,a,o,!0,Math.min(P,F),Math.max(P,F),{y0:0,uv:"world",uScale:18,skip:h}),q=gi(r,a,o,!0,Math.min(F,N),Math.max(F,N),{y0:-.02,uv:"world",uScale:30,skip:h,step:2}),X=gi(r,a,o,!0,Math.min(N,O),Math.max(N,O),{y0:L<0?-2.6:-.02,y1:L<0?-.02:-2.6,uv:"world",uScale:18,skip:h,step:2}),K=new ht(tt,y);K.receiveShadow=!0,e.add(K);let ot=new ht(q,p);ot.receiveShadow=!0,e.add(ot);let dt=new ht(X,y);dt.receiveShadow=!0,e.add(dt)}let w=i==="volcano",E=(w?Wo():Xc()).clone();E.needsUpdate=!0,E.wrapS=E.wrapT=xn,E.repeat.set(120,120);let I=new ht(new Ue(4e3,4e3),w?new ve({map:E,emissive:16734720,emissiveMap:E,emissiveIntensity:1.3,roughness:.6}):new ve({map:E,color:10479871,roughness:.15,metalness:.1,transparent:!0,opacity:.92}));if(I.rotation.x=-Math.PI/2,I.position.y=w?-1.8:-1.2,I.receiveShadow=!w,e.add(I),w?c.lava=E:c.water=E,!w){let L=new ht(new Ue(4e3,4e3),Ye({color:14206090}));L.rotation.x=-Math.PI/2,L.position.y=-3.2,e.add(L)}}else{let b=es("asphaltCity").clone();b.needsUpdate=!0,b.wrapS=b.wrapT=xn,b.repeat.set(80,80);let _=new ht(new Ue(2400,2400),Ye({map:b}));_.rotation.x=-Math.PI/2,_.position.y=-.05,_.receiveShadow=!0,e.add(_);let p=Ye({map:es("concrete")});for(let g of[-1,1]){let y=g*(l+1.5),w=g*(s.wallDist+8),E=gi(r,a,o,!0,Math.min(y,w),Math.max(y,w),{y0:.01,uv:"world",uScale:12}),I=new ht(E,p);I.receiveShadow=!0,e.add(I)}}for(let b of s.shortcuts){let _=b.surface==="road"?Wc(i):es(i==="volcano"?"rock":"dirt"),p=new ht(gi(b.px,b.pz,b.m,!1,-b.halfW,b.halfW,{y0:.025,vScale:12,uv:b.surface==="road"?"along":"world",uScale:10}),Ye({map:_,color:i==="volcano"?9071194:16777215}));if(p.receiveShadow=!0,e.add(p),b.bridge){let g=Ye({color:3878186});for(let y of[-1,1]){let w=new ht(Xo(b.px,b.pz,b.m,!1,y*b.halfW,3.5,{base:-3.4}),g);e.add(w)}for(let y=4;y<b.m-4;y+=10){let w=new ht(new Yt(1.2,1.8,5,7),g);w.position.set(b.px[y],-3.5,b.pz[y]),e.add(w)}}else{let y=Ye({map:es(i==="tropical"?"sand":i==="volcano"?"rock":"concrete"),side:Re}),w=new ht(gi(b.px,b.pz,b.m,!1,-b.corridor-14,b.corridor+14,{y0:-.01,uv:"world",uScale:18}),y);w.receiveShadow=!0,e.add(w);let E=I=>{let L=b.px[I],P=b.pz[I];return s.distanceToRoads?(()=>{let F={};return s._projectPoly(r,a,o,!0,L,P,F,4),F.dist<s.wallDist+3})():!1};for(let I of[-1,1]){let L=new ht(Xo(b.px,b.pz,b.m,!1,I*b.corridor,1.1,{skip:E}),x);L.castShadow=!0,e.add(L)}}}for(let b of s.bridges){let _=Ye({color:b.hazard==="lava"?3090213:9067051,map:b.hazard==="lava"?null:qc("tropical")}),p=Math.floor(b.t0*o),g=Math.ceil(b.t1*o),y=E=>!(E>=p-1&&E<=g+1);for(let E of[-1,1]){let I=new ht(Xo(r,a,o,!0,E*(l+1.6),3.2,{skip:y,base:-3.15}),_);e.add(I)}let w=new ht(gi(r,a,o,!0,-l-1.6,l+1.6,{y0:-.5,skip:y}),_);e.add(w);for(let E=p+4;E<g;E+=12)for(let I of[-1,1]){let L=r[E]-s.tz[E]*I*(l+1.2),P=a[E]+s.tx[E]*I*(l+1.2),F=new ht(new Yt(.35,.35,1.6,6),_);F.position.set(L,.8,P),F.castShadow=!0,e.add(F);let N=new ht(new Yt(.9,1.2,6,8),_);N.position.set(L,-3.5,P),e.add(N)}if(b.hazard==="water"){let E=s.frameAt((b.t0+b.t1)/2),I=(b.t1-b.t0)*s.length,L=Xc().clone();L.needsUpdate=!0,L.wrapS=L.wrapT=xn,L.repeat.set(4,40);let P=new ht(new Ue(I-6,260),new ve({map:L,color:10479871,roughness:.15,transparent:!0,opacity:.9}));P.rotation.x=-Math.PI/2,P.rotation.z=E.heading+Math.PI/2,P.position.set(E.x,-.9,E.z),e.add(P),c.extra.push({tex:L,speed:[0,.3]})}}let T=Ye({map:qd(),roughness:.6});for(let b of s.ramps){let _=s.frameAt(b.t),p=n.width+3.2,g=new xe,y=b.len,w=b.height,E=p/2,I=[-E,.03,0,E,.03,0,-E,w,y,E,w,y,-E,0,y,E,0,y],L=[0,2,1,1,2,3,2,4,3,3,4,5,0,4,2,1,3,5];g.setAttribute("position",new Xt(I,3)),g.setAttribute("uv",new Xt([0,0,p/6,0,0,y/6,p/6,y/6,0,0,p/6,0],2)),g.setIndex(L),g.computeVertexNormals();let P=new ht(g,T);P.position.set(_.x,0,_.z),P.rotation.y=_.heading,P.castShadow=!0,P.receiveShadow=!0,e.add(P)}for(let b of s.boostPads){let _=Xd("#ffb703").clone();_.needsUpdate=!0,_.wrapS=_.wrapT=xn,_.repeat.set(1,1.5);let p=new ht(new Ue(6.4,7),new ve({map:_,emissive:16749824,emissiveMap:_,emissiveIntensity:1.4,roughness:.4}));p.rotation.x=-Math.PI/2,p.rotation.z=Math.atan2(b.tx,b.tz)+Math.PI,p.position.set(b.x,.07,b.z),e.add(p),c.pads.push(_)}for(let b of s.tunnels){let _=Math.floor(b.t0*o),p=Math.ceil(b.t1*o),g=s.wallDist+.3,y=14,w=[],E=[],I=[],L=0;for(let ot=_;ot<=p;ot+=2){let dt=ot%o,J=-s.tz[dt],k=s.tx[dt];for(let W=0;W<=y;W++){let G=W/y*Math.PI,H=Math.cos(G),j=Math.sin(G);w.push(r[dt]+J*H*g,j*g*.62,a[dt]+k*H*g),E.push(W/y*4,L*.25)}if(L>0){let W=(L-1)*(y+1),G=L*(y+1);for(let H=0;H<y;H++)I.push(W+H,G+H,W+H+1,W+H+1,G+H,G+H+1)}L++}let P=new xe;P.setAttribute("position",new Xt(w,3)),P.setAttribute("uv",new Xt(E,2)),P.setIndex(I),P.computeVertexNormals();let F=new ht(P,Ye({map:Kd(),side:Re,color:10066346}));F.castShadow=!0,F.receiveShadow=!0,e.add(F);let N=new fe({color:16773312}),O=new Lt(2.2,.2,5),tt=Math.floor((p-_)/6),q=new On(O,N,tt*2),X=new Me,K=0;for(let ot=_+3;ot<p&&K<tt*2;ot+=6){let dt=ot%o;for(let J of[-1,1]){let k=-s.tz[dt],W=s.tx[dt],G=J<0?Math.PI*.62:Math.PI*.38;X.position.set(r[dt]+k*Math.cos(G)*(g-.4),Math.sin(G)*g*.62-.3,a[dt]+W*Math.cos(G)*(g-.4)),X.rotation.set(0,Math.atan2(s.tx[dt],s.tz[dt]),0),X.updateMatrix(),q.setMatrixAt(K++,X.matrix)}}q.count=K,e.add(q);for(let ot of[_,p]){let dt=ot%o,J=new ht(new Lt(g*2+6,4,2.5),Ye({color:3816008}));J.position.set(r[dt],g*.62+1,a[dt]),J.rotation.y=Math.atan2(s.tx[dt],s.tz[dt]),J.castShadow=!0,e.add(J);let k=new ht(new Ue(14,2.6),new fe({map:Yc("T\xDANEL NEON",{bg:"#120d2a",fg:"#3ee0ff",border:"#ff2a6d"}),side:Re}));k.position.copy(J.position),k.position.y+=.1,k.rotation.y=J.rotation.y,k.translateZ(ot===_?-1.3:1.3),ot===_&&(k.rotation.y+=Math.PI),e.add(k)}}return{group:e,anim:c}}function ns(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new xe;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let f=s[h],d=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==s[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,f=[];for(let d=0;d<s.length;++d){let u=s[d].index;for(let m=0;m<u.count;++m)f.push(u.getX(m)+h);h+=s[d].attributes.position.count}l.setIndex(f)}for(let h in r){let f=tf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let S=0;S<a[h].length;++S)u.push(a[h][S][d]);let m=tf(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function tf(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ce(a,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let d=0,u=h.count;d<u;d++)for(let m=0;m<e;m++){let S=h.getComponent(d,m);o.setComponent(d+f,m,S)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}function Zt(s,t){let e=s.index?s.toNonIndexed():s,n=new Ot(t),i=e.attributes.position.count,r=new Float32Array(i*3);for(let a=0;a<i;a++)r[a*3]=n.r,r[a*3+1]=n.g,r[a*3+2]=n.b;return e.setAttribute("color",new Ce(r,3)),e.attributes.uv||e.setAttribute("uv",new Ce(new Float32Array(i*2),2)),e.attributes.normal||e.computeVertexNormals(),e}function $t(s,t,e,n,i=0,r=0,a=0,o=1,l=1,c=1){let h=new Jt().compose(new z(t,e,n),new An().setFromEuler(new Rn(i,r,a)),new z(o,l,c));return s.applyMatrix4(h),s}function tn(s){let t=ns(s.map(e=>{let n=e.clone();for(let i of Object.keys(n.attributes))["position","normal","uv","color"].includes(i)||n.deleteAttribute(i);return n}),!1);return t.computeBoundingSphere(),t}var ef=(s={})=>new ve({vertexColors:!0,roughness:.85,flatShading:!0,...s});function Rv(){let s=[],t=0,e=0;for(let n=0;n<6;n++){let i=Zt(new Yt(.42-n*.04,.5-n*.04,1.7,7),n%2?9132587:10251066),r=n*.07;$t(i,t,e+.85,0,0,0,-r),s.push(i),t+=Math.sin(r)*1.7,e+=Math.cos(r)*1.7}for(let n=0;n<8;n++){let i=n/8*Math.PI*2,r=Zt(new Ee(.9,5.2,4),n%2?3055162:4177738);$t(r,0,2.4,0,Math.PI/2,0,0,1,1,.25);let a=new Jt().makeRotationX(.45);r.applyMatrix4(a),r.applyMatrix4(new Jt().makeRotationY(i)),r.applyMatrix4(new Jt().makeTranslation(t,e,0)),s.push(r)}for(let n=0;n<3;n++)s.push($t(Zt(new re(.35,6,5),5913114),t+Math.cos(n*2)*.4,e-.3,Math.sin(n*2)*.4));return tn(s)}function Zc(s=9080729){return tn([$t(Zt(new or(1.4,0),s),0,.6,0,.3,.5,.2,1,.7,1.1)])}function Cv(){return tn([$t(Zt(new Lt(5,3,5),13146989),0,1.5,0),$t(Zt(new Ee(4.6,3,4),14729320),0,4.5,0,0,Math.PI/4,0),$t(Zt(new Lt(1.4,2,.2),5913114),0,1,2.55),...[-1,1].flatMap(s=>[$t(Zt(new Yt(.2,.2,3.2,5),7029795),s*2.6,1.6,2.6)])])}function Iv(s){return tn([$t(Zt(new Yt(.1,.1,3.2,5),15658734),0,1.6,0),$t(Zt(new Ee(2.2,.9,8),s),0,3.3,0),$t(Zt(new Lt(1.6,.15,3),16777215),1.8,.3,0)])}function Pv(){return tn([$t(Zt(new Yt(1.4,1.6,5,8),8014372),0,2.5,0),$t(Zt(new Lt(1.8,.5,.6),16765503),0,3.5,1.2),$t(Zt(new Lt(.5,.5,.4),1118481),-.5,3.6,1.45),$t(Zt(new Lt(.5,.5,.4),1118481),.5,3.6,1.45),$t(Zt(new Lt(1.4,.4,.4),15087942),0,2.2,1.45),$t(Zt(new Ee(1.8,1.2,8),4177738),0,5.6,0)])}function Lv(){return tn([$t(Zt(new Yt(.15,.22,7,6),3158586),0,3.5,0),$t(Zt(new Lt(.2,.2,2.4),3158586),0,7,1.1)])}function Dv(s=2792778){return tn([$t(Zt(new Yt(.25,.35,3,6),7029795),0,1.5,0),$t(Zt(new Cs(1.8,0),s),0,4,0)])}function nf(){return tn([$t(Zt(new Ee(2.6,9,6),2826528),0,4.5,0),$t(Zt(new Ee(1.6,6,5),3812136),1.2,3,.6,.1,0,-.2),$t(Zt(new _n(2.2,.15,4,12),16738816),0,1.5,0,Math.PI/2,0,0)])}function Nv(){return tn([$t(Zt(new Yt(.2,.35,5,5),1774610),0,2.5,0),$t(Zt(new Yt(.1,.18,2.6,4),1774610),.7,4,0,0,0,-.8),$t(Zt(new Yt(.1,.18,2.2,4),1774610),-.6,3.4,0,0,0,.9)])}function Uv(){return tn([$t(Zt(new Yt(2.1,2.3,14,10),9145238),0,7,0),$t(Zt(new Lt(30,2,6),7039862),0,14.5,0)])}function Fv(){return tn([$t(Zt(new Yt(1.9,2,1.2,8),11579576),0,.6,0),$t(Zt(new Cs(1.7,0),2792778),0,2.2,0)])}function fn(s,t,e,{cast:n=!0,receive:i=!1}={}){let r=new On(s,t,Math.max(1,e.length)),a=new Me;return e.forEach((o,l)=>{a.position.set(o.x,o.y||0,o.z),a.rotation.set(0,o.ry||0,0),a.scale.setScalar(o.s||1),o.sy&&(a.scale.y=o.sy),a.updateMatrix(),r.setMatrixAt(l,a.matrix)}),r.count=e.length,r.castShadow=n,r.receiveShadow=i,r}function Qn(s,t,e,n,i,r,a){let o=[],l=0;for(;o.length<e&&l<e*25;){l++;let c=Math.floor(t()*s.n),h=s.indexToT(c);if(s.isBridge(h)||s.bridges.some(x=>s.inRange(h,x.t0-.02,x.t1+.02)))continue;let f=t()<.5?-1:1,d=n+t()*(i-n),u=s.px[c]-s.tz[c]*f*d,m=s.pz[c]+s.tx[c]*f*d;s.distanceToRoads(u,m)<r||a&&!a(u,m)||o.push({x:u,z:m,ry:t()*Math.PI*2,s:.8+t()*.6,i:c,side:f})}return o}function sf(s){let t=new ae,e=[],n={tiki:Pv(),rock:Zc(9080729),pillar:Uv(),planter:Fv(),spire:nf()},i=ef();for(let r of s.def.obstacles||[]){let a=s.frameAt(r.t),o=a.x+a.rx*r.lat*s.halfW,l=a.z+a.rz*r.lat*s.halfW,c=new ht(n[r.type]||n.rock,i);c.position.set(o,0,l),c.rotation.y=a.heading,r.type==="rock"&&c.scale.set(1.6,1.4,1.6),c.castShadow=!0,c.receiveShadow=!0,t.add(c),e.push({x:o,z:l,r:r.r,type:r.type})}return{group:t,list:e}}function rf(s){let t=new re(1800,32,16),e=new ln({side:qe,depthWrite:!1,fog:!1,uniforms:{top:{value:new Ot(s.sky.top)},bottom:{value:new Ot(s.sky.bottom)}},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); vec3 d = (viewMatrix * vec4(position, 0.0)).xyz; vec4 p = projectionMatrix * vec4(d, 1.0); gl_Position = p.xyww; gl_Position.z *= 0.99999; }",fragmentShader:"uniform vec3 top; uniform vec3 bottom; varying vec3 vP; void main(){ float h = clamp(vP.y*1.6+0.15,0.0,1.0); gl_FragColor = vec4(mix(bottom, top, pow(h,0.8)),1.0); }"}),n=new ht(t,e);return n.renderOrder=-1,n.frustumCulled=!1,n}function af(s,t){let e=new ae,n={smoke:[],spin:[],neon:[],embers:null},i=s.def,r=pi(i.id.length*1013+7),a=t==="low"?.45:t==="medium"?.75:1,o=ef(),l=60;if(i.theme==="tropical"){let c=Qn(s,r,Math.floor(170*a),s.wallDist+3,l-6,s.wallDist-s.halfW+2.5);e.add(fn(Rv(),o,c.map(_=>({..._,s:.9+r()*.6}))));let h=Qn(s,r,Math.floor(50*a),s.wallDist+2,l-4,s.wallDist-s.halfW+2);e.add(fn(Zc(10130568),o,h));let f=Qn(s,r,9,s.wallDist+10,l-10,s.wallDist-s.halfW+8);e.add(fn(Cv(),o,f.map(_=>({..._,s:1})))),[15087942,16758531,5032432,10182117].forEach(_=>{let p=Qn(s,r,6,s.wallDist+4,l-8,s.wallDist-s.halfW+3);e.add(fn(Iv(_),o,p.map(g=>({...g,s:1}))))});let u=s.bounds(),m=(u.minX+u.maxX)/2,S=(u.minZ+u.maxZ)/2,x=[];for(let _=0;_<9;_++){let p=_/9*Math.PI*2+r(),g=520+r()*260;x.push({x:m+Math.cos(p)*g,z:S+Math.sin(p)*g,s:1+r()*2})}let v=tn([$t(Zt(new Ee(30,24,9),4165434),0,8,0),$t(Zt(new Yt(34,38,3,10),15521178),0,-.5,0)]);e.add(fn(v,o,x,{cast:!1}));let M=tn([$t(Zt(new Yt(2.2,3.2,22,10),16777215),0,11,0),$t(Zt(new Yt(2.25,2.6,3,10),15087942),0,6,0),$t(Zt(new Yt(2,2.3,3,10),15087942),0,15,0),$t(Zt(new Yt(2.6,2.6,3,8),3355443),0,23.5,0)]),A=Qn(s,r,1,l-15,l-10,30)[0];if(A){let _=new ht(M,o);_.position.set(A.x,0,A.z),_.castShadow=!0,e.add(_)}let T=tn([$t(Zt(new Lt(3,1.2,8),16777215),0,0,0),$t(Zt(new Yt(.12,.12,7,4),7029795),0,3.5,0),$t(Zt(new Ee(2.5,6,3),16765503),0,4,.8,0,0,0,.2,1,1)]),b=[];for(let _=0;_<7;_++){let p=r()*Math.PI*2,g=380+r()*120;b.push({x:m+Math.cos(p)*g,y:-.9,z:S+Math.sin(p)*g,ry:r()*6})}e.add(fn(T,o,b,{cast:!1}))}if(i.theme==="urban"){let c=[[],[],[],[]],h=[],f=(p,g,y,w,E,I)=>{let L=new Lt(y,E,w),P=L.attributes.uv;for(let F=0;F<6;F++)for(let N=0;N<4;N++){let O=F*4+N,tt=P.getX(O),q=P.getY(O);F===2||F===3?(tt*=.01,q*=.01):(tt*=(F<2?w:y)/10,q*=E/14),P.setXY(O,tt,q)}$t(L,p,E/2,g,0,I,0),c[Math.floor(r()*4)].push(L)};for(let p=0;p<s.n;p+=14)for(let g of[-1,1]){if(r()<.15)continue;let y=14+r()*16,w=14+r()*14,E=18+r()*r()*90,I=s.wallDist+9+w/2+r()*10,L=s.px[p]-s.tz[p]*g*I,P=s.pz[p]+s.tx[p]*g*I,F=Math.hypot(y,w)/2;if(!(s.distanceToRoads(L,P)<F+8)&&!h.some(N=>Math.hypot(N.x-L,N.z-P)<(N.rad+F)*.8)&&(h.push({x:L,z:P,rad:F}),f(L,P,y,w,E,Math.atan2(s.tx[p],s.tz[p])),r()<.22)){let N=Jd();n.neonMat||(n.neonMat=new fe({map:N.texture,side:Re,fog:!0}));let O=new Ue(y*.9,y*.22),[tt,q,X,K]=N.uv(Math.floor(r()*N.count)),ot=O.attributes.uv;for(let J=0;J<ot.count;J++)ot.setXY(J,ot.getX(J)?X:tt,ot.getY(J)?K:q);let dt=new ht(O,n.neonMat);dt.position.set(L,E+y*.13,P),dt.rotation.y=Math.atan2(s.tx[p],s.tz[p])+Math.PI/2,e.add(dt),n.neon.push(dt)}}let d=s.bounds(),u=(d.minX+d.maxX)/2,m=(d.minZ+d.maxZ)/2;for(let p=0;p<70;p++){let g=p/70*Math.PI*2,y=420+r()*200;f(u+Math.cos(g)*y,m+Math.sin(g)*y,25+r()*25,25+r()*25,60+r()*140,-g)}c.forEach((p,g)=>{if(!p.length)return;let y=ns(p,!1),w=new ve({map:$d(g+1,!0),emissive:16777215,emissiveMap:Zd(g+1),emissiveIntensity:1.1,roughness:.7}),E=new ht(y,w);E.castShadow=!0,E.receiveShadow=!0,e.add(E)});let S=[];for(let p=0;p<s.n;p+=22)for(let g of[-1,1]){let y=s.indexToT(p);if(s.isTunnel(y))continue;let w=s.wallDist+1.5,E=s.px[p]-s.tz[p]*g*w,I=s.pz[p]+s.tx[p]*g*w;s.distanceToRoads(E,I)<s.wallDist-s.halfW||S.push({x:E,z:I,ry:Math.atan2(s.tx[p],s.tz[p])+(g>0?-Math.PI/2:Math.PI/2),s:1})}e.add(fn(Lv(),o,S));let x=S.map(p=>({x:p.x+Math.sin(p.ry)*2.2,y:6.8,z:p.z+Math.cos(p.ry)*2.2,s:1}));e.add(fn(new re(.45,8,6),new fe({color:16771496}),x,{cast:!1}));let v=new On(new hi(5,16),new fe({color:16765578,transparent:!0,opacity:.12,depthWrite:!1}),x.length),M=new Me;x.forEach((p,g)=>{M.position.set(p.x,.08,p.z),M.rotation.set(-Math.PI/2,0,0),M.updateMatrix(),v.setMatrixAt(g,M.matrix)}),e.add(v);let A=Qn(s,r,Math.floor(40*a),s.wallDist+2,s.wallDist+6,s.wallDist-s.halfW+1);e.add(fn(Dv(2792778),o,A));let T=new xe,b=[];for(let p=0;p<800;p++){let g=r()*Math.PI*2,y=.15+r()*1.3;b.push(Math.cos(g)*Math.cos(y)*1500,Math.sin(y)*1500,Math.sin(g)*Math.cos(y)*1500)}T.setAttribute("position",new Xt(b,3)),e.add(new Xi(T,new ws({color:16777215,size:2.2,sizeAttenuation:!1,fog:!1})));let _=new ht(new re(40,20,14),new fe({color:16774872,fog:!1}));_.position.set(u-900,700,m-900),e.add(_)}if(i.theme==="volcano"){let c=Qn(s,r,Math.floor(70*a),s.wallDist+3,l-5,s.wallDist-s.halfW+3);e.add(fn(nf(),o,c.map(g=>({...g,s:.7+r()*1.2,sy:.8+r()*1.6}))));let h=Qn(s,r,Math.floor(50*a),s.wallDist+3,l-5,s.wallDist-s.halfW+2);e.add(fn(Nv(),o,h));let f=Qn(s,r,Math.floor(60*a),s.wallDist+2,l-3,s.wallDist-s.halfW+2);e.add(fn(Zc(3812136),o,f));let d=Qn(s,r,14,s.wallDist+8,l-10,s.wallDist-s.halfW+6),u=Wo(),m=new ve({map:u,emissive:16734720,emissiveMap:u,emissiveIntensity:1.4});e.add(fn(new hi(4,14).rotateX(-Math.PI/2).translate(0,.06,0),m,d,{cast:!1}));let S=40,x=40,v=tn([$t(Zt(new Yt(18,75,110,20,6),3810850),0,53,0),$t(Zt(new Yt(20,24,6,20),2759192),0,109,0)]),M=new ht(v,o);M.position.set(S,-2,x),M.castShadow=!0,e.add(M);let A=new ht(new hi(17,20),new fe({color:16752704}));A.rotation.x=-Math.PI/2,A.position.set(S,110,x),e.add(A);for(let g=0;g<6;g++){let y=g/6*Math.PI*2+.3,w=new Me;w.rotation.y=-y;let E=new ht(new Ue(4,120),new fe({color:16738816,side:Re}));E.position.set(46.6,0,0),E.rotation.set(-Math.atan2(57,110),Math.PI/2,0,"YXZ"),w.add(E),w.position.set(S,51,x),e.add(w)}n.volcanoTop=new z(S,112,x);let T=s.bounds(),b=(T.minX+T.maxX)/2,_=(T.minZ+T.maxZ)/2,p=[];for(let g=0;g<26;g++){let y=g/26*Math.PI*2+r()*.2,w=560+r()*200;p.push({x:b+Math.cos(y)*w,z:_+Math.sin(y)*w,s:1+r()*1.5,sy:.8+r()})}e.add(fn(tn([$t(Zt(new Ee(70,110,8),2759192),0,50,0)]),o,p,{cast:!1}))}return{group:e,anim:n}}var Jc=null;function Ov(){return Jc||(Jc=new ve({vertexColors:!0,roughness:.42,metalness:.22})),Jc}var Kc=null;function Bv(){if(!Kc){let s=document.createElement("canvas");s.width=s.height=64;let t=s.getContext("2d"),e=t.createRadialGradient(32,32,4,32,32,32);e.addColorStop(0,"rgba(0,0,0,0.65)"),e.addColorStop(.6,"rgba(0,0,0,0.35)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,64,64);let n=new qi(s),i=new Ue(1,1);i.rotateX(-Math.PI/2),Kc={geo:i,mat:new fe({map:n,transparent:!0,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2})}}return Kc}function jc(s,t=[]){s.updateMatrixWorld(!0);let e=new Jt().copy(s.matrixWorld).invert(),n=[],i=[],r=c=>{for(let h=c;h&&h!==s;h=h.parent)if(t.includes(h))return!0;return!1};s.traverse(c=>{if(!c.isMesh||c===s||r(c))return;let h=c.material;if(h&&h.emissive&&h.emissive.getHex()!==0)return;let f=c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone();f.deleteAttribute("uv");let d=new Jt().multiplyMatrices(e,c.matrixWorld);f.applyMatrix4(d);let u=h&&h.color?h.color:new Ot(1,1,1),m=f.attributes.position.count,S=new Float32Array(m*3);for(let x=0;x<m;x++)S[x*3]=u.r,S[x*3+1]=u.g,S[x*3+2]=u.b;f.setAttribute("color",new Ce(S,3)),n.push(f),i.push(c)});for(let c of i)c.parent.remove(c);let a=c=>{for(let h of[...c.children])a(h),h.isGroup&&!h.children.length&&!t.includes(h)&&c.remove(h)};if(a(s),!n.length)return null;let o=ns(n,!1);for(let c of n)c.dispose();let l=new ht(o,Ov());return l.castShadow=!0,s.add(l),l}var en=(s,t={})=>new ve({color:s,roughness:.45,metalness:.15,...t});function Bt(s,t,e=0,n=0,i=0,r=0,a=0,o=0){let l=new ht(s,t);return l.position.set(e,n,i),l.rotation.set(r,a,o),l.castShadow=!0,l}function zv(s,t,e,n,i=!1){let r=new ae,a=new ae;r.add(a);let o=new ht(new Yt(s,s,t,i?10:18),e);o.rotation.z=Math.PI/2,o.castShadow=!0,a.add(o);let l=new ht(new Yt(s*.55,s*.55,t+.04,8),n);l.rotation.z=Math.PI/2,a.add(l);let c=new ht(new Lt(t+.08,s*.95,s*.18),e);a.add(c);let h=c.clone();if(h.rotation.x=Math.PI/2,a.add(h),i)for(let f=0;f<10;f++){let d=new ht(new Lt(t*1.05,.18,.25),e),u=f/10*Math.PI*2;d.position.set(0,Math.cos(u)*s,Math.sin(u)*s),d.rotation.x=u,a.add(d)}return r.userData.spin=a,r}function kv(s){let t=new ae,e=en(s.color,{roughness:.6}),n=en(s.skin,{roughness:.7}),i=en(s.accent,{roughness:.5}),r=en(1118481);t.add(Bt(new Es(.45,.5,4,10),e,0,.55,0));for(let h of[-1,1]){let f=Bt(new Es(.14,.6,3,6),e,h*.42,.7,.35,1.1,0,-h*.2);t.add(f)}let a=new ae;a.position.set(0,1.45,0),t.add(a),t.userData.head=a;let o=s.feature;if(o==="robot")return a.add(Bt(new Lt(.85,.75,.8),n,0,0,0)),a.add(Bt(new Lt(.7,.22,.1),new ve({color:58879,emissive:47316,emissiveIntensity:1.5}),0,.05,.42)),a.add(Bt(new Yt(.04,.04,.5),r,0,.6,0)),a.add(Bt(new re(.12,8,6),new ve({color:16722541,emissive:16722541,emissiveIntensity:1.2}),0,.88,0)),t;a.add(Bt(new re(.52,18,14),n,0,0,0));let l=en(16777215,{roughness:.3});for(let h of[-1,1])a.add(Bt(new re(.13,10,8),l,h*.19,.08,.43)),a.add(Bt(new re(.065,8,6),r,h*.19,.08,.54));let c=Bt(new re(.56,18,10,0,Math.PI*2,0,Math.PI*.42),i,0,.04,-.03,-.25);if(a.add(c),o==="dino"){a.add(Bt(new Lt(.55,.35,.45),n,0,-.15,.45));for(let h=0;h<4;h++)a.add(Bt(new Ee(.1,.3,5),i,0,.35-h*.18,-.45-h*.06,-.9))}else if(o==="monkey"){a.add(Bt(new re(.32,12,10),en(15848360),0,-.15,.32));for(let h of[-1,1])a.add(Bt(new re(.2,10,8),n,h*.55,.05,0))}else if(o==="cat"){for(let h of[-1,1])a.add(Bt(new Ee(.18,.4,4),n,h*.3,.55,0,0,0,-h*.3));a.add(Bt(new re(.07,8,6),en(16743074),0,-.08,.52))}else if(o==="penguin")a.add(Bt(new re(.4,14,10),en(16777215),0,-.08,.2)),a.add(Bt(new Ee(.12,.35,6),en(16747586),0,-.12,.62,Math.PI/2));else if(o==="dragon"){for(let h of[-1,1])a.add(Bt(new Ee(.09,.45,6),en(16773577),h*.28,.55,-.1,-.4,0,-h*.3));a.add(Bt(new Lt(.5,.3,.4),n,0,-.15,.4))}else if(o==="zebra"){for(let h=0;h<3;h++)a.add(Bt(new _n(.5,.05,4,16),r,0,-.2+h*.16,0,Math.PI/2+.3));for(let h of[-1,1])a.add(Bt(new Ee(.12,.4,5),n,h*.32,.5,0));a.add(Bt(new Lt(.4,.3,.35),en(3355443),0,-.2,.42))}else if(o==="panda")for(let h of[-1,1])a.add(Bt(new re(.17,10,8),r,h*.36,.42,0)),a.add(Bt(new re(.15,10,8),r,h*.19,.08,.4));return t}function qo(s,t){let e=new ae,n=new ae;e.add(n);let i=en(s.color,{metalness:.35,roughness:.35}),r=en(s.accent,{metalness:.2,roughness:.4}),a=en(1908004,{roughness:.6}),o=en(14540253,{metalness:.9,roughness:.2}),l=en(1579036,{roughness:.95,metalness:0}),c=t.model,h=.55,f=.5,d=1.15,u=-1.1,m=.95,S=.55,x=.55,v=!1,M=[[-.35,.55,-1.75],[.35,.55,-1.75]];if(c==="classic"){n.add(Bt(new Lt(1.5,.45,2.9),i,0,.55,0)),n.add(Bt(new Lt(1.2,.3,.9),i,0,.6,1.75,.25)),n.add(Bt(new Lt(2.1,.12,.5),r,0,.45,2.1)),n.add(Bt(new Lt(1.9,.1,.55),r,0,1.45,-1.45));for(let L of[-1,1])n.add(Bt(new Lt(.1,.7,.4),a,L*.75,1.1,-1.45))}else if(c==="muscle")h=.6,f=.6,m=1.05,d=1.35,u=-1.25,n.add(Bt(new Lt(1.9,.55,3.5),i,0,.6,0)),n.add(Bt(new Lt(.7,.25,1.4),r,0,.95,1)),n.add(Bt(new Lt(.5,.35,.5),o,0,1.1,.9)),n.add(Bt(new Lt(2,.2,.3),o,0,.45,1.82)),n.add(Bt(new Lt(2,.2,.3),o,0,.45,-1.82)),M=[[-.6,.5,-1.95],[.6,.5,-1.95]];else if(c==="bubble"){h=.45,f=.45,m=.85,d=.95,u=-.95,S=.45;let L=Bt(new re(1.1,20,14),i,0,.85,0);L.scale.set(.85,.55,1.25),n.add(L),n.add(Bt(new _n(.9,.12,6,20),r,0,.6,0,Math.PI/2)),M=[[0,.6,-1.45]]}else if(c==="rocket"){h=.5,m=.95,d=1.25,u=-1,n.add(Bt(new Yt(.62,.7,2.6,14),i,0,.65,-.1,Math.PI/2)),n.add(Bt(new Ee(.62,1.4,14),i,0,.65,1.9,Math.PI/2)),n.add(Bt(new Yt(.5,.36,.5,12),o,0,.65,-1.6,Math.PI/2));for(let L of[-1,1])n.add(Bt(new Lt(.08,.9,.9),r,L*.55,1.15,-1.1,0,0,L*.3));n.add(Bt(new Lt(.08,1,.9),r,0,1.35,-1.15)),M=[[0,.65,-1.95]]}else if(c==="buggy"){h=.68,f=.55,m=1.05,d=1.25,u=-1.15,S=.7,v=!0,x=.7,n.add(Bt(new Lt(1.3,.25,2.6),a,0,.6,0));let L=(P,F,N,O,tt,q)=>{let X=new z(P,F,N),K=new z(O,tt,q),ot=X.distanceTo(K),dt=new ht(new Yt(.07,.07,ot,6),i);dt.position.copy(X).add(K).multiplyScalar(.5),dt.quaternion.setFromUnitVectors(new z(0,1,0),K.clone().sub(X).normalize()),dt.castShadow=!0,n.add(dt)};for(let P of[-1,1])L(P*.6,.7,-.6,P*.5,2.1,-.4),L(P*.5,2.1,-.4,P*.55,1.3,.8),L(P*.6,.7,1.2,P*.55,1.3,.8);L(-.5,2.1,-.4,.5,2.1,-.4),n.add(Bt(new Lt(1.4,.35,.6),i,0,.8,1.45)),n.add(Bt(new Lt(1,.6,.6),r,0,.95,-1.35))}else if(c==="monster"){h=1,f=.75,m=1.25,d=1.3,u=-1.25,S=1,v=!0,x=1.25,n.add(Bt(new Lt(1.8,.6,3.2),i,0,1.35,0)),n.add(Bt(new Lt(1.4,.15,3),a,0,.9,0));for(let L of[-1,1])n.add(Bt(new Lt(.15,.3,3.6),r,L*.95,1.2,0));n.add(Bt(new Lt(1.2,.1,.4),o,0,1.75,-1.6)),M=[[-.5,1.3,-1.7],[.5,1.3,-1.7]]}let A=Bt(new Lt(.9,.7,.25),a,0,x+.5,-.65,-.2);n.add(A);let T=new ae;T.position.set(0,x+.75,.55),T.rotation.x=-.9,T.add(Bt(new _n(.28,.05,6,14),a)),n.add(T);for(let L of M)n.add(Bt(new Yt(.12,.14,.4,8),o,L[0],L[1],L[2]+.15,Math.PI/2));let b=kv(s);b.position.set(0,x,-.3),n.add(b);let _=[],p=[];for(let[L,P,F]of[[-m,d,!0],[m,d,!0],[-m,u,!1],[m,u,!1]]){let N=new ae;N.position.set(L,h,P);let O=zv(F?h:h*(c==="muscle"?1.12:1),f,l,o,v);N.add(O),e.add(N),_.push(O.userData.spin),F&&p.push(N)}let g=new ht(new re(2.4,24,16),new ve({color:5032432,emissive:5032432,emissiveIntensity:.6,transparent:!0,opacity:.28,depthWrite:!1,roughness:.1}));g.position.y=1.1,g.visible=!1,e.add(g);let y=new ht(new Ee(.35,.7,4),new fe({color:16765503}));y.rotation.x=Math.PI,y.position.y=3.6+(S-.55),y.visible=!1,e.add(y);let w=Bv(),E=new ht(w.geo,w.mat);E.scale.set(m*2+1.4,1,d-u+2.4),E.position.set(0,.05,(d+u)/2),E.userData.sx=E.scale.x,E.userData.sz=E.scale.z,E.renderOrder=1,E.visible=!1,e.add(E);let I=b.userData.head;jc(I),jc(n,[I]);for(let L of _)jc(L);return{root:e,chassis:n,wheels:_,steerPivots:p,wheelRadius:h,shield:g,marker:y,blob:E,head:b.userData.head,exhaust:M.map(L=>new z(L[0],L[1],L[2]-.1)),rearWheels:[new z(-m,.1,u),new z(m,.1,u)],height:S}}var of=32,ti=1.45,Qc=[.8,1.7,2.7],Hv=[0,.7,1.25,1.9],th=[16777215,4106495,16751918,14048511],Ur=class{constructor({id:t,character:e,body:n,stats:i,isPlayer:r=!1,name:a}){this.id=t,this.character=e,this.body=n,this.stats=i,this.isPlayer=r,this.name=a||e.name,this.model=qo(e,n),this.object=this.model.root,this.speedMul=1,this.input={throttle:0,brake:0,steer:0,driftHeld:!1,driftPressed:!1},this.q={},this.reset(0,0,0)}reset(t,e,n){this.x=t,this.z=e,this.y=0,this.vy=0,this.heading=n,this.speed=0,this.lateral=0,this.extX=0,this.extZ=0,this.grounded=!0,this.steerSmooth=0,this.drifting=!1,this.driftDir=0,this.driftCharge=0,this.driftTier=0,this.driftVisual=0,this.boostT=0,this.hyperT=0,this.shieldT=0,this.spinT=0,this.spinAngle=0,this.invulnT=0,this.launchT=0,this.tumble=0,this.trick=!1,this.trickSpin=0,this.airFromRamp=!1,this.respawnT=0,this.falling=!1,this.item=null,this.itemCount=0,this.rouletteT=0,this.rouletteItem=null,this.lap=0,this.lastCp=Ni-1,this.t=.99,this.prevT=.99,this.progress=0,this.finished=!1,this.finishTime=0,this.place=1,this.lapStart=0,this.lapTimes=[],this.bestLap=1/0,this.wrongWayT=0,this.stuckT=0,this.events=[],this.counters={},this.wheelSpin=0,this.hitCount=0}get fx(){return Math.sin(this.heading)}get fz(){return Math.cos(this.heading)}get boosting(){return this.boostT>0||this.hyperT>0}emit(t,e={}){this.events.push({type:t,...e}),this.counters[t]=(this.counters[t]||0)+1}giveBoost(t,e="boost"){this.boostT=Math.max(this.boostT,t),this.speed=Math.max(this.speed,this.stats.maxSpeed*this.speedMul*1.05),this.emit("boost",{kind:e})}hit(t){return this.respawnT>0||this.finished&&!this.isPlayer||this.hyperT>0||this.invulnT>0?"ignored":this.shieldT>0?(this.shieldT=0,this.invulnT=.6,this.emit("shieldPop"),"blocked"):(this.drifting=!1,this.driftCharge=0,this.driftTier=0,this.boostT=0,this.hitCount++,t==="launch"?(this.vy=11,this.grounded=!1,this.spinT=1.7,this.launchT=1.7,this.speed*=.15,this.invulnT=2.4):(this.spinT=1.15,this.speed*=.35,this.invulnT=1.9),this.emit("hit",{kind:t}),"hit")}step(t,e,n,i){let r=this.stats,a=this.input;if(this.boostT>0&&(this.boostT-=t),this.hyperT>0&&(this.hyperT-=t),this.shieldT>0&&(this.shieldT-=t),this.invulnT>0&&(this.invulnT-=t),this.launchT>0&&(this.launchT-=t),this.spinT>0?(this.spinT-=t,this.spinAngle+=t*(this.launchT>0?9:13)*Math.min(1,this.spinT+.3)):this.spinAngle=Ge(this.spinAngle,Math.round(this.spinAngle/(Math.PI*2))*Math.PI*2,8,t),this.respawnT>0){this.respawnT-=t,this.respawnT<=.8&&this.falling&&this._doRespawn(e),this.respawnT<=0&&(this.respawnT=0),this.falling||(this.vy-=of*.4*t,this.y=Math.max(0,this.y+this.vy*t),this.y<=0&&(this.y=0,this.vy=0,this.grounded=!0));return}let o=e.contact(this.x,this.z,this.q,this.q.index??-1),l=1;o.surface==="offroad"?l=.5+r.offroad:o.surface==="dirt"&&(l=.8+r.offroad*.6),l=Math.min(1,l),this.boostT>0&&(l=Math.max(l,.95)),this.hyperT>0&&(l=1),this.surface=o.surface;let c=r.maxSpeed*this.speedMul*l;this.boostT>0&&(c*=1.3),this.hyperT>0&&(c*=1.42);let h=a.throttle,f=a.brake,d=a.steer,u=i&&this.spinT<=0;if(u||(h=0,f=0,d=this.spinT>0?0:d*0),this.finished&&this.isPlayer&&this.autoDrive,this.grounded){if(this.boostT>0||this.hyperT>0?this.speed=Math.min(c,this.speed+70*t):h>.05&&this.speed<c&&(this.speed+=r.accel*h*t*(1-.6*Math.max(0,this.speed)/c)+(this.speed<0?30*t:0),this.speed=Math.min(this.speed,c)),this.speed>c&&(this.speed=Math.max(c,this.speed-(this.speed-c)*2.2*t-4*t)),f>.05&&(this.speed>.5?this.speed-=42*f*t:this.speed=Math.max(-11,this.speed-20*f*t)),h<=.05&&f<=.05&&!this.boosting){let E=Math.min(Math.abs(this.speed),(this.spinT>0?30:9)*t);this.speed-=Math.sign(this.speed)*E}}else this.speed*=1-.05*t;this.steerSmooth=Ge(this.steerSmooth,d,11,t);let m=Math.abs(this.speed),S=te(m/7,0,1),x=1-.28*te(m/r.maxSpeed,0,1.3),v;if(this.drifting?v=r.handling*this.driftDir*(.6+.5*this.steerSmooth*this.driftDir)*1.12:v=r.handling*this.steerSmooth*S*x,this.grounded||(v*=.45),this.spinT>0&&(v=0),this.heading=Di(this.heading-v*t*(this.speed<-.5?-1:1)),a.driftPressed&&this.grounded&&u&&m>3&&(this.vy=4.2,this.grounded=!1,this.emit("hop")),a.driftPressed&&!this.grounded&&this.airFromRamp&&!this.trick&&u&&(this.trick=!0,this.trickSpin=0,this.emit("trick")),u&&a.driftHeld&&!this.drifting&&m>13&&Math.abs(d)>.3&&this.y<1.2&&(this.drifting=!0,this.driftDir=Math.sign(d),this.driftCharge=0,this.driftTier=0,this.emit("driftStart")),this.drifting){if(!a.driftHeld||m<9||!u)this.driftTier>0&&u&&(this.giveBoost(Hv[this.driftTier],"mini"),this.emit("miniTurbo",{tier:this.driftTier})),this.drifting=!1,this.driftCharge=0,this.driftTier=0;else if(this.grounded){let E=Math.max(0,this.steerSmooth*this.driftDir);this.driftCharge+=t*(.8+.8*E);let I=this.driftCharge>=Qc[2]?3:this.driftCharge>=Qc[1]?2:this.driftCharge>=Qc[0]?1:0;I>this.driftTier&&(this.driftTier=I,this.emit("driftTier",{tier:I}))}}let M=this.drifting?-this.driftDir*m*.17:0;this.lateral=Ge(this.lateral,M,this.drifting?4:9,t);let A=Math.sin(this.heading),T=Math.cos(this.heading),b=-T,_=A,p=A*this.speed+b*this.lateral+this.extX,g=T*this.speed+_*this.lateral+this.extZ;this.extX=Ge(this.extX,0,4,t),this.extZ=Ge(this.extZ,0,4,t),this.x+=p*t,this.z+=g*t;let y=e.contact(this.x,this.z,this.q,this.q.index),w=y.ground;if(this.groundY=w,this.grounded&&(w<this.y-.35?(this.grounded=!1,this.airFromRamp=this.vy>4):(this.vy=te((w-this.y)/t,-5,14),this.y=w)),!this.grounded&&(this.vy-=of*t,this.y+=this.vy*t,this.trick&&(this.trickSpin=Math.min(Math.PI*2,this.trickSpin+t*14)),this.y<=w&&this.vy<=0)){let E=-this.vy;this.y=w,this.vy=0,this.grounded=!0,this.trick&&(this.giveBoost(.8,"trick"),this.emit("trickBoost")),this.trick=!1,this.trickSpin=0,this.airFromRamp=!1,E>7&&this.emit("land",{impact:E})}if(this.y<-2.5&&y.hazard){this.emit("fall",{hazard:y.hazard}),this.falling=!0,this.respawnT=1.8,this.drifting=!1,this.speed=0;return}if(this.y<-8){this.falling=!0,this.respawnT=1.6,this.speed=0;return}if(y.wallExcess>0){let E=y.wallNx,I=y.wallNz;this.x+=E*y.wallExcess,this.z+=I*y.wallExcess,p=A*this.speed+b*this.lateral,g=T*this.speed+_*this.lateral;let L=-(p*E+g*I);if(L>0){let P=te(L/Math.max(4,Math.abs(this.speed)),0,1);this.speed*=1-.6*P,this.lateral*=.3,this.extX+=E*L*.5,this.extZ+=I*L*.5;let F=-I,N=E,O=A*F+T*N,tt=Math.atan2(O>=0?F:-F,O>=0?N:-N);this.heading=Di(this.heading+Di(tt-this.heading)*.3*P),L>6&&this.emit("wall",{impact:L}),P>.55&&(this.drifting=!1,this.driftCharge=0,this.driftTier=0)}}for(let E of n){let I=this.x-E.x,L=this.z-E.z,P=E.r+ti,F=I*I+L*L;if(F<P*P&&Math.abs(this.y)<3){let N=Math.sqrt(F)||.01,O=I/N,tt=L/N;this.x=E.x+O*P,this.z=E.z+tt*P;let q=-(A*this.speed*O+T*this.speed*tt);q>0&&(this.hyperT>0?(this.extX+=O*6,this.extZ+=tt*6):(this.speed*=q>12?.25:.6,this.extX+=O*Math.min(14,q*.6),this.extZ+=tt*Math.min(14,q*.6),this.drifting=!1,q>5&&this.emit("bump",{impact:q,obstacle:!0})))}}y.boostPad&&this.grounded&&this.boostT<.7&&this.respawnT<=0&&this.giveBoost(1.1,"pad"),this._updateRaceProgress(e,y,t)}_updateRaceProgress(t,e,n=1/120){let i=e.t,r=this.t;this.prevT=r,this.t=i;let a=e.cp;if(r>.85&&i<.15)(this.lap===0||this.lastCp>=Ni-6)&&(this.lap++,this.lastCp=0,this.emit("lap",{lap:this.lap}));else if(r<.15&&i>.85&&this.lap>0)this.lap--,this.lastCp=Ni-1;else{let l=(a-this.lastCp+Ni)%Ni;l>=1&&l<=6&&(this.lastCp=a)}this.progress=this.lap+i,Math.sin(this.heading)*e.tangentX+Math.cos(this.heading)*e.tangentZ<-.4&&Math.abs(this.speed)>6?this.wrongWayT+=n:this.wrongWayT=Math.max(0,this.wrongWayT-n*2)}startFallRespawn(){this.falling=!0,this.respawnT=1.6,this.speed=0}_doRespawn(t){this.falling=!1;let e=this.t-8/t.length,n=t.frameAt(e);this.x=n.x,this.z=n.z,this.heading=n.heading,this.y=4,this.vy=0,this.grounded=!1,this.speed=0,this.lateral=0,this.extX=0,this.extZ=0,this.invulnT=2,this.spinT=0,this.q.index=n.index,this.emit("respawn")}updateVisual(t,e,n){let i=this.model,r=this.object,a=this.respawnT>0&&this.falling&&this.respawnT<1.2;r.visible=!a,this.invulnT>0&&!this.falling&&this.respawnT<=0&&this.spinT<=0&&(r.visible=Math.floor(n*16)%2===0||this.invulnT<.2),r.position.set(this.x,this.y,this.z),this.driftVisual=Ge(this.driftVisual,this.drifting?this.driftDir*.42:0,8,t),r.rotation.y=this.heading-this.driftVisual+this.spinAngle;let o=i.chassis,l=this.grounded?0:te(-this.vy*.025,-.35,.35);o.rotation.x=Ge(o.rotation.x,l+(this.trick?-this.trickSpin*0:0),10,t),o.rotation.z=Ge(o.rotation.z,-this.steerSmooth*.06*te(this.speed/20,0,1)+(this.drifting?-this.driftDir*.08:0),8,t),o.position.y=this.grounded?Math.sin(n*30+this.id)*.02*te(Math.abs(this.speed)/30,0,1):0,this.trick&&(o.rotation.z=this.trickSpin),this.launchT>0&&(o.rotation.x=this.launchT*6),this.wheelSpin+=this.speed/i.wheelRadius*t;for(let d of i.wheels)d.rotation.x=this.wheelSpin;for(let d of i.steerPivots)d.rotation.y=-this.steerSmooth*.45;if(i.head&&(i.head.rotation.y=Ge(i.head.rotation.y,-this.steerSmooth*.35,8,t)),i.blob&&this.blobShadow){let d=this.groundY??0,u=this.y-d;i.blob.visible=d>-5&&u<14,i.blob.position.y=.06-u;let m=Math.max(.4,1-u*.06);i.blob.scale.x=i.blob.userData.sx*m,i.blob.scale.z=i.blob.userData.sz*m}if(i.shield.visible=this.shieldT>0,i.shield.visible&&(i.shield.rotation.y+=t*2,i.shield.scale.setScalar(1+Math.sin(n*6)*.03)),!e||a)return;let c=Math.sin(this.heading),h=Math.cos(this.heading),f=this._tmpV||(this._tmpV=new z);if(this.drifting&&this.grounded){let d=th[this.driftTier];for(let u of i.rearWheels)f.copy(u).applyMatrix4(r.matrixWorld),e.sparks(f.x,f.y+.2,f.z,d,this.driftTier>0?2:1,5),Math.random()<.3&&e.dust(f.x,f.y,f.z,14540253,1,.8)}if(this.boosting)for(let d of i.exhaust){f.copy(d).applyMatrix4(r.matrixWorld);let u=this.hyperT>0;e.glow.emit({x:f.x,y:f.y,z:f.z,vx:-c*8+(Math.random()-.5)*2,vy:Math.random()*1.5,vz:-h*8+(Math.random()-.5)*2,life:.22,size:1.5,size1:.3,color:u?8388564:16773280,color1:u?9067775:16729344,alpha:1,alpha1:0})}else if(Math.abs(this.speed)>2&&Math.random()<.15){let d=i.exhaust[0];f.copy(d).applyMatrix4(r.matrixWorld),e.dust(f.x,f.y,f.z,8947848,1,.4)}if(this.grounded&&(this.surface==="offroad"||this.surface==="dirt")&&Math.abs(this.speed)>8){let d=this._dustColor||13152906;for(let u of i.rearWheels)f.copy(u).applyMatrix4(r.matrixWorld),Math.random()<.6&&e.dust(f.x,f.y,f.z,d,1,1)}this.spinT>0&&Math.random()<.4&&e.sparks(this.x,this.y+1.5,this.z,16777062,1,3)}};var Ui=(s,t={})=>new ve({color:s,roughness:.5,metalness:.1,...t});function Gv(){let s=new ae,t=Ui(14828591),e=new ht(new re(1.2,14,10),t);e.scale.set(1.3,.6,1),e.position.y=.9,e.castShadow=!0,s.add(e);let n=[];for(let i of[-1,1]){for(let l=0;l<3;l++){let c=new ht(new Yt(.1,.08,1.3,5),t);c.position.set(i*1.3,.5,-.5+l*.5),c.rotation.z=i*.9,c.castShadow=!0,s.add(c),n.push(c)}let r=new ht(new re(.45,10,8),t);r.position.set(i*1.1,1.1,1.2),r.scale.set(1,.7,1.3),r.castShadow=!0,s.add(r);let a=new ht(new re(.18,8,6),Ui(16777215));a.position.set(i*.35,1.6,.7),s.add(a);let o=new ht(new re(.09,6,5),Ui(0));o.position.set(i*.35,1.62,.86),s.add(o)}return s.scale.setScalar(1.15),s.userData.legs=n,s}function Vv(s,t=!1){let e=new ae,n=Ui(s,{metalness:.4,roughness:.35}),i=t?10:5.2,r=t?3:2.4,a=t?3.4:1.4,o=new ht(new Lt(r,a,i),n);if(o.position.y=a/2+.5,o.castShadow=!0,e.add(o),t){let h=new ht(new Lt(r+.02,.9,i*.85),Ui(2241348,{metalness:.6,roughness:.15}));h.position.set(0,a*.75+.5,0),e.add(h)}else{let h=new ht(new Lt(r*.85,1,i*.5),Ui(2241348,{metalness:.6,roughness:.15}));h.position.set(0,a+1,-.2),h.castShadow=!0,e.add(h)}let l=new fe({color:16774848}),c=new fe({color:16719904});for(let h of[-1,1]){let f=new ht(new Lt(.5,.3,.1),l);f.position.set(h*r*.32,1.1,i/2+.02),e.add(f);let d=new ht(new Lt(.5,.3,.1),c);d.position.set(h*r*.32,1.1,-i/2-.02),e.add(d);for(let u of[i*.33,-i*.33]){let m=new ht(new Yt(.5,.5,.4,12),Ui(1118481));m.rotation.z=Math.PI/2,m.position.set(h*r/2,.5,u),e.add(m)}}return e.userData.len=i,e.userData.wid=r,e}function Wv(){let s=new ae,t=new ht(new _n(2.6,.7,8,18),Ui(2826013,{roughness:.9}));t.rotation.x=Math.PI/2,t.position.y=.2,t.castShadow=!0,s.add(t);let e=new ht(new hi(2.3,18),new fe({color:16738816}));e.rotation.x=-Math.PI/2,e.position.y=.15,s.add(e);let n=new ht(new Yt(1.6,2.2,14,14,1,!0),new fe({color:16747034,transparent:!0,opacity:.85,side:Re}));n.position.y=7,n.visible=!1,s.add(n);let i=new ht(new cr(3.2,3.8,24),new fe({color:16765503,transparent:!0,opacity:.8,side:Re}));return i.rotation.x=-Math.PI/2,i.position.y=.1,i.visible=!1,s.add(i),s.userData={pool:e,col:n,warn:i},s}var Yo=class{constructor(t,e,n,i){this.scene=t,this.track=e,this.fx=n,this.race=i,this.group=new ae,t.add(this.group),this.list=[];let r=[16765503,5032432,448160,16747586,16777215],a=0;for(let o of e.def.hazards||[])o.type==="crab"?this.list.push(this._crab(o)):o.type==="traffic"?this.list.push(this._traffic(o,r[a++%r.length],a%3===0)):o.type==="geyser"&&this.list.push(this._geyser(o))}dispose(){this.scene.remove(this.group)}update(t,e,n){for(let i of this.list)i.update(t,e,n)}_crab(t){let e=this.track,n=e.frameAt(t.t),i=Gv();this.group.add(i);let r=Math.random()*6,a={x:n.x,z:n.z,r:1.7,dangerAt:()=>({x:a.x,z:a.z,r:1.7}),update:(o,l,c)=>{let h=Math.sin(c*.45+r)*.78*e.halfW;a.x=n.x+n.rx*h,a.z=n.z+n.rz*h,i.position.set(a.x,0,a.z),i.rotation.y=n.heading+Math.PI/2*(Math.cos(c*.45+r)>0,0),i.userData.legs.forEach((f,d)=>{f.rotation.x=Math.sin(c*14+d)*.4});for(let f of l){if(f.respawnT>0)continue;let d=f.x-a.x,u=f.z-a.z,m=Math.hypot(d,u);if(m<a.r+ti&&f.y<2){let S=d/(m||1),x=u/(m||1);f.x=a.x+S*(a.r+ti),f.z=a.z+x*(a.r+ti);let v=f.hit("spin");v==="hit"?this.race.onItemEvent("hazardHit",{kart:f,what:"crab"}):v==="blocked"&&this.race.onItemEvent("blocked",{kart:f})}}}};return a}_traffic(t,e,n){let i=this.track,r=Vv(e,n);this.group.add(r);let a=r.userData.len,o={},l={t:t.t,x:0,z:0,heading:0,dangerAt:()=>({x:l.x,z:l.z,r:a/2}),update:(c,h)=>{l.t=(l.t+t.speed*c/i.length)%1,i.frameAt(l.t,o),l.x=o.x+o.rx*t.lane*i.halfW,l.z=o.z+o.rz*t.lane*i.halfW,l.heading=o.heading,r.position.set(l.x,0,l.z),r.rotation.y=o.heading;for(let f of h)if(!(f.respawnT>0||f.y>4))for(let d of[-a*.28,a*.28]){let u=l.x+o.tx*d,m=l.z+o.tz*d,S=f.x-u,x=f.z-m,v=Math.hypot(S,x),M=1.7+ti;if(v<M){let A=S/(v||1),T=x/(v||1);f.x=u+A*M,f.z=m+T*M;let b=Math.abs(f.speed-t.speed);if(f.extX+=A*12,f.extZ+=T*12,f.hyperT>0)break;f.speed*=.5,b>14?f.hit("spin")==="hit"&&this.race.onItemEvent("hazardHit",{kart:f,what:"car"}):this.race.onItemEvent("bump",{kart:f,impact:b});break}}}};return l}_geyser(t){let e=this.track,n=e.frameAt(t.t),i=Wv(),r=n.x+n.rx*(t.lat||0)*e.halfW,a=n.z+n.rz*(t.lat||0)*e.halfW;i.position.set(r,0,a),this.group.add(i);let o=Math.random()*7,l=!1,c={x:r,z:a,r:3.4,state:"idle",dangerAt:()=>c.state!=="idle"?{x:r,z:a,r:3.6}:null,update:(h,f,d)=>{let u=(d+o)%7,m=i.userData;if(c.state=u<4.2?"idle":u<5.4?"warn":"erupt",m.warn.visible=c.state==="warn",m.warn.visible&&(m.warn.material.opacity=.4+.5*Math.abs(Math.sin(d*10))),m.col.visible=c.state==="erupt",c.state==="erupt"){m.col.scale.set(1+Math.sin(d*20)*.08,Math.min(1,(u-5.4)*4),1+Math.cos(d*17)*.08),m.col.position.y=7*m.col.scale.y;for(let S=0;S<3;S++)this.fx.glow.emit({x:r+(Math.random()-.5)*2,y:1+Math.random()*12,z:a+(Math.random()-.5)*2,vx:(Math.random()-.5)*6,vy:8+Math.random()*10,vz:(Math.random()-.5)*6,life:.7,size:1.8,size1:.3,color:16765056,color1:16722432,gravity:20});l||this.race.onItemEvent("geyser",{x:r,z:a});for(let S of f)S.respawnT>0||Math.hypot(S.x-r,S.z-a)<c.r+1&&S.hit("launch")==="hit"&&(this.race.onItemEvent("hazardHit",{kart:S,what:"geyser"}),this.fx.explosion(S.x,S.y,S.z,.6))}else Math.random()<(c.state==="warn"?.6:.08)&&this.fx.glow.emit({x:r+(Math.random()-.5)*3,y:.3,z:a+(Math.random()-.5)*3,vx:0,vy:2+Math.random()*3,vz:0,life:.5,size:.9,size1:.2,color:16752704,color1:16722432,gravity:6});l=c.state==="erupt"}};return c}};function cf(s){s.updateMatrixWorld(!0);let t=new Jt().copy(s.matrixWorld).invert(),e=new Map;s.traverse(i=>{if(!i.isMesh||i.isInstancedMesh||i.isSkinnedMesh||!i.visible||i.userData.noMerge||Array.isArray(i.material)||i.geometry.morphAttributes.position)return;let r=i.geometry,a=Object.keys(r.attributes).sort().join(","),o=`${i.material.uuid}|${a}|${i.castShadow?1:0}${i.receiveShadow?1:0}|${i.renderOrder}`,l=e.get(o);l||(l=[],e.set(o,l)),l.push(i)});let n=0;for(let i of e.values()){if(i.length<2)continue;let r=i.map(c=>{let h=c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone();return h.clearGroups(),h.applyMatrix4(new Jt().multiplyMatrices(t,c.matrixWorld)),h}),a=ns(r,!1);for(let c of r)c.dispose();if(!a)continue;let o=i[0],l=new ht(a,o.material);l.castShadow=o.castShadow,l.receiveShadow=o.receiveShadow,l.renderOrder=o.renderOrder,s.add(l);for(let c of i)c.parent.remove(c),n++}return n}var lf=new Map;function hf(s){let t=e=>{if(!e||!e.isMeshStandardMaterial)return e;let n=lf.get(e.uuid);return n||(n=new hr({color:e.color,map:e.map,emissive:e.emissive,emissiveMap:e.emissiveMap,emissiveIntensity:e.emissiveIntensity,transparent:e.transparent,opacity:e.opacity,side:e.side,vertexColors:e.vertexColors,fog:e.fog,depthWrite:e.depthWrite,alphaTest:e.alphaTest,polygonOffset:e.polygonOffset,polygonOffsetFactor:e.polygonOffsetFactor}),n.userData.src=e,lf.set(e.uuid,n)),n};s.traverse(e=>{e.isMesh&&(e.material=Array.isArray(e.material)?e.material.map(t):t(e.material))})}var Fr=class{constructor(t,e,n,i={}){this.kart=t,this.track=e,this.diff=n,this.skill=te(n.skill+(i.skill??bn(-.08,.08)),.1,1),this.aggro=te(n.itemAggro+bn(-.1,.1),.1,1),this.lane=bn(-.45,.45),this.laneTarget=this.lane,this.laneTimer=bn(2,5),this.avoid=0,this.followSc=null,this.scDecided=new Set,this.driftHold=!1,this.itemHeld=0,this.itemDelay=bn(.5,2),this.stuckT=0,this.reverseT=0,this.prevDrift=!1,this.mistakeT=0}update(t,e){let n=this.kart,i=this.track,r=n.q;if(r.index===void 0)return;let a=n.input,o=Math.abs(n.speed);this.laneTimer-=t,this.laneTimer<=0&&(this.laneTarget=bn(-.5,.5),this.laneTimer=bn(2,6)),this.lane+=(this.laneTarget-this.lane)*Math.min(1,t*.8);for(let N of i.shortcuts){let O=N.t0+":"+n.lap,tt=(N.t0-n.t+1)%1*i.length;if(tt<60&&tt>20&&!this.scDecided.has(O)){this.scDecided.add(O);let q=n.item==="nitro"||n.item==="hyper",X=!!N.bridge,K=this.skill*(X?.45:.6)+(q?.3:0);Math.random()<K&&(this.followSc=N)}}this.followSc&&(r.sc===this.followSc&&r.scIndex>=this.followSc.m-4?this.followSc=null:(n.t-this.followSc.t1+1)%1<.2&&r.sc===this.followSc&&r.scIndex>this.followSc.m/2&&r.scDist>15&&(this.followSc=null));let l=9+o*.5,c,h,f=0,d=0,u=i.segLen,m=r.index;for(let N=12;N<=12+o*1.3;N+=6){let O=(m+Math.round(N/u))%i.n;f=Math.max(f,Math.abs(i.curv[O])),N<50&&(d+=i.curv[O])}let S=i.isBridge(n.t)||i.isBridge((n.t+40/i.length)%1);if(this.followSc&&r.sc===this.followSc){let N=this.followSc,O=Math.min(N.m-1,r.scIndex+Math.round(l/2.5));c=N.px[O],h=N.pz[O],S=S||!!N.bridge}else if(this.followSc){let N=this.followSc,O=Math.min(N.m-1,6);c=N.px[O],h=N.pz[O]}else{let N=(m+Math.round(l/u))%i.n,O=S?this.lane*.2:this.lane,tt=te(i.curv[N]*4,-.5,.5)*this.skill;O=te(O+tt+this.avoid,-.75,.75),c=i.px[N]-i.tz[N]*O*i.halfW,h=i.pz[N]+i.tx[N]*O*i.halfW}this.avoid*=Math.exp(-t*1.5);let x=Math.sin(n.heading),v=Math.cos(n.heading),M=-v,A=x,T=(N,O,tt,q)=>{let X=N-n.x,K=O-n.z,ot=X*x+K*v;if(ot<2||ot>30+o*.4)return;let dt=X*M+K*A;Math.abs(dt)<tt+2.2&&(this.avoid+=(dt>0?-1:1)*q*t*3*this.skill)};for(let N of e.obstacles)T(N.x,N.z,N.r,1.5);for(let N of e.items.groundHazards())T(N.x,N.z,N.r,1.2);for(let N of e.hazards.list)if(N.dangerAt){let O=N.dangerAt();O&&T(O.x,O.z,O.r,1.4)}this.avoid=te(this.avoid,-.7,.7);let b=Math.atan2(c-n.x,h-n.z),_=Di(b-n.heading),p=te(-_*2.6,-1,1);n.speed<-.5&&(p=-p);let g=1,y=0,w=n.stats.handling*.78,E=Math.min(60,Math.max(15,8*w/Math.max(f,.01)*(.85+this.skill*.35)));o>E&&!n.drifting&&(g=.4,o>E+6&&(y=.5)),this.mistakeT-=t,this.mistakeT<-bn(6,14)&&(this.mistakeT=bn(.3,.9)*(1-this.skill)),this.mistakeT>0&&!S&&(g*=.55);let I=!1,L=!1,P=Math.abs(d)/6,F=Math.sign(d);if(!this.driftHold&&!S&&o>20&&P>.07&&Math.abs(p)>.35&&Math.sign(p)===F&&Math.random()<.02+this.skill*.12&&(this.driftHold=!0),this.driftHold){I=!0;let N=Math.abs(_)>1.2||n.q.wallExcess>0||n.drifting&&F!==0&&F!==n.driftDir&&P>.04,O=P<.035;n.drifting&&(O||N)?(this.driftHold=!1,I=!1):!n.drifting&&(this.driftWait=(this.driftWait||0)+t)>.5&&(this.driftHold=!1,I=!1,this.driftWait=0),n.drifting&&(this.driftWait=0)}I&&!this.prevDrift&&!n.drifting&&(L=!0),this.prevDrift=I,e.running&&!n.finished&&(o<2.5&&n.spinT<=0&&n.respawnT<=0?this.stuckT+=t:this.stuckT=Math.max(0,this.stuckT-t),this.stuckT>1.4&&this.reverseT<=0&&(this.reverseT=1.1),this.stuckT>6&&(this.stuckT=0,n.startFallRespawn()),this.progT=(this.progT||0)+t,this.progRef===void 0&&(this.progRef=n.progress),n.progress-this.progRef>.01||n.respawnT>0||n.spinT>0?(this.progRef=n.progress,this.progT=0):this.progT>4&&(this.progT=0,this.progRef=n.progress,n.startFallRespawn())),this.reverseT>0&&(this.reverseT-=t,g=0,y=1,p=-p,I=!1,L=!1),a.throttle=g,a.brake=y,a.steer=p,a.driftHeld=I,a.driftPressed=L,n.item&&n.rouletteT<=0?(this.itemHeld+=t,this.itemHeld>this.itemDelay/this.aggro&&this._decideItem(e,f)):this.itemHeld=0}_decideItem(t,e){let n=this.kart,i=n.input,r=n.item,a=!1,o=t.karts.filter(h=>h!==n&&!h.finished),l=o.some(h=>{let f=h.x-n.x,d=h.z-n.z,u=f*Math.sin(n.heading)+d*Math.cos(n.heading);return u<-3&&u>-28&&Math.hypot(f,d)<30}),c=o.find(h=>{let f=h.x-n.x,d=h.z-n.z,u=f*Math.sin(n.heading)+d*Math.cos(n.heading),m=Math.abs(f*-Math.cos(n.heading)+d*Math.sin(n.heading));return u>5&&u<45&&m<4});switch(i.throwForward=!1,r){case"missile":a=n.place>1||this.itemHeld>8;break;case"coconut":c&&Math.random()<.5?(a=!0,i.throwForward=!0):a=l||this.itemHeld>9;break;case"mine":a=l||this.itemHeld>7;break;case"nitro":case"hyper":a=e<.05&&!this.track.isBridge(n.t)||n.surface!=="road"||this.itemHeld>10;break;case"shield":a=t.items.isTargeted(n)||this.itemHeld>3;break;default:a=!0}i.throwForward=i.throwForward&&a,a&&(i.useItem=!0,this.itemHeld=0,this.itemDelay=bn(.6,2.5))}};var is=(s,t={})=>new ve({color:s,roughness:.4,metalness:.2,...t});function Xv(){let s=new ae,t=new ht(new Yt(.35,.35,1.8,12),is(15087942,{metalness:.5}));t.rotation.x=Math.PI/2,s.add(t);let e=new ht(new Ee(.35,.8,12),is(16777215));e.rotation.x=Math.PI/2,e.position.z=1.3,s.add(e);for(let i=0;i<4;i++){let r=new ht(new Lt(.06,.6,.5),is(16765503));r.position.z=-.7,r.rotation.z=i*Math.PI/2,r.translateY(.4),s.add(r)}let n=new ht(new re(.12,8,6),new fe({color:65535}));return n.position.set(0,.25,.9),s.add(n),s.traverse(i=>{i.castShadow=!0}),s}function qv(){let s=new ae,t=new ht(new re(.85,14,10),is(8014372,{roughness:.9,metalness:0}));t.castShadow=!0,s.add(t);for(let e=0;e<3;e++){let n=new ht(new re(.14,6,5),is(2759178)),i=e/3*Math.PI*2;n.position.set(Math.cos(i)*.25,.78,Math.sin(i)*.25),s.add(n)}return s}function Yv(){let s=new ae,t=new ht(new re(.8,14,10),is(3811930,{metalness:.6}));t.castShadow=!0,s.add(t);let e=is(10182117,{metalness:.5}),n=[[1,0,0],[-1,0,0],[0,1,0],[0,0,1],[0,0,-1],[.7,.7,0],[-.7,.7,0],[0,.7,.7],[0,.7,-.7]];for(let r of n){let a=new ht(new Ee(.16,.5,6),e),o=new z(...r).normalize();a.position.copy(o).multiplyScalar(.85),a.quaternion.setFromUnitVectors(new z(0,1,0),o),s.add(a)}let i=new ht(new re(.18,8,6),new fe({color:16722541}));return i.position.y=.85,s.add(i),s.userData.light=i,s}var $o=class{constructor(t,e,n,i){this.scene=t,this.track=e,this.fx=n,this.race=i,this.group=new ae,t.add(this.group),this.boxes=[],this.entities=[],this.enabled=!0;let r=new Lt(1.7,1.7,1.7),a=new ve({map:$c(),emissive:16777215,emissiveMap:$c(),emissiveIntensity:.45,transparent:!0,opacity:.88,roughness:.2}),o=new fe({color:16777215,transparent:!0,opacity:.6}),l=e.def.itemRows||[],c=Math.max(1,l.length*4);this.boxInst=new On(r,a,c),this.coreInst=new On(new lr(.45),o,c),this.boxInst.castShadow=!0,this.boxInst.frustumCulled=!1,this.coreInst.frustumCulled=!1,this.group.add(this.boxInst,this.coreInst);for(let h of l){let f=e.frameAt(h);for(let d of[-.6,-.2,.2,.6]){let u=new Me,m=new Me;u.add(m);let S=f.x+f.rx*d*e.halfW,x=f.z+f.rz*d*e.halfW;u.position.set(S,1.4,x),this.boxes.push({x:S,z:x,mesh:u,inner:m,respawn:0,phase:Math.random()*6})}}this.boxInst.count=this.coreInst.count=this.boxes.length,this._syncBoxes()}_syncBoxes(){let t=new Jt().makeScale(0,0,0);this.boxes.forEach((e,n)=>{if(!e.mesh.visible){this.boxInst.setMatrixAt(n,t),this.coreInst.setMatrixAt(n,t);return}e.mesh.updateMatrixWorld(!0),this.boxInst.setMatrixAt(n,e.inner.matrixWorld),this.coreInst.setMatrixAt(n,e.mesh.matrixWorld)}),this.boxInst.instanceMatrix.needsUpdate=!0,this.coreInst.instanceMatrix.needsUpdate=!0}dispose(){this.scene.remove(this.group)}emit(t,e){this.race.onItemEvent(t,e)}groundHazards(){return this.entities.filter(t=>t.type==="coconut"&&t.onGround||t.type==="mine")}isTargeted(t){return this.entities.some(e=>e.type==="missile"&&e.target===t)}update(t,e,n){for(let r of this.boxes){if(r.respawn>0){r.respawn-=t,r.respawn<=0&&(r.mesh.visible=!0,r.mesh.scale.setScalar(.1));continue}r.mesh.scale.x<1&&r.mesh.scale.setScalar(Math.min(1,r.mesh.scale.x+t*3)),r.inner.rotation.x+=t*1.1,r.inner.rotation.y+=t*1.7,r.mesh.position.y=1.4+Math.sin(n*2.5+r.phase)*.25;for(let a of e){if(a.respawnT>0)continue;let o=a.x-r.x,l=a.z-r.z;if(o*o+l*l<2.6*2.6&&a.y<3.5){r.respawn=3.5,r.mesh.visible=!1,this.fx.ring(r.x,1.4,r.z,16765503,18,9),this.fx.sparks(r.x,1.4,r.z,16736210,10,10),!a.item&&a.rouletteT<=0&&this.enabled&&(a.rouletteT=1.1,this.emit("boxPick",{kart:a}));break}}}this.boxes.length&&this._syncBoxes();let i=e.length;for(let r of e){if(r.rouletteT>0&&(r.rouletteT-=t,r.rouletteT<=0)){let a=i>1?(r.place-1)/(i-1):0;r.item=bd(a,this.race.mode),this.emit("itemGet",{kart:r,item:r.item})}r.input.useItem&&r.item&&r.rouletteT<=0&&r.respawnT<=0&&this.race.running&&this.use(r,r.input.throwForward)}for(let r=this.entities.length-1;r>=0;r--){let a=this.entities[r];a.life-=t,this["_update_"+a.type](a,t,e,n),(a.dead||a.life<=0)&&(!a.dead&&a.type==="missile"&&this._explode(a.x,a.y,a.z,1),this.group.remove(a.mesh),this.entities.splice(r,1))}}use(t,e){let n=t.item;t.item=null;let i=Math.sin(t.heading),r=Math.cos(t.heading);switch(n){case"missile":{let a=this._targetAhead(t),o=Xv(),l={type:"missile",owner:t,target:a,x:t.x+i*3,y:t.y+1.2,z:t.z+r*3,heading:t.heading,speed:Math.max(58,t.speed+22),life:12,mesh:o,age:0,q:{index:t.q.index}};this._add(l),this.emit("missile",{kart:t,x:l.x,z:l.z});break}case"coconut":{let a=qv(),o;e?o={type:"coconut",owner:t,x:t.x+i*3,y:t.y+1.5,z:t.z+r*3,vx:i*(t.speed+22),vy:9,vz:r*(t.speed+22),onGround:!1,life:50,mesh:a,age:0}:o={type:"coconut",owner:t,x:t.x-i*3.2,y:t.y+1,z:t.z-r*3.2,vx:-i*4,vy:3,vz:-r*4,onGround:!1,life:50,mesh:a,age:0},this._add(o),this.emit("throw",{kart:t,x:o.x,z:o.z});break}case"mine":{let a=Yv(),o={type:"mine",owner:t,x:t.x-i*3.5,y:t.y+.5,z:t.z-r*3.5,vy:2,armT:.9,life:45,mesh:a,r:3.6,age:0};this._add(o),this.emit("drop",{kart:t,x:o.x,z:o.z});break}case"nitro":t.giveBoost(1.6,"nitro"),this.emit("nitro",{kart:t});break;case"hyper":t.hyperT=3.4,t.speed=Math.max(t.speed,t.stats.maxSpeed*1.2),t.spinT>0&&(t.spinT=0),this.emit("hyper",{kart:t});break;case"shield":t.shieldT=10,this.emit("shield",{kart:t});break;default:break}}_add(t){t.mesh.position.set(t.x,t.y,t.z),this.group.add(t.mesh),this.entities.push(t)}_targetAhead(t){let e=[...this.race.karts].sort((i,r)=>i.place-r.place),n=e.indexOf(t);for(let i=n-1;i>=0;i--)if(!e[i].finished)return e[i];return null}_explode(t,e,n,i){this.fx.explosion(t,e,n,i),this.emit("explosion",{x:t,z:n})}_hitKart(t,e,n){let i=t.hit(e);return i==="blocked"?this.emit("blocked",{kart:t}):i==="hit"&&this.emit("hitKart",{kart:t,kind:e,by:n.owner,item:n.type}),i}_update_missile(t,e,n){let i=this.track;t.age+=e,i.contact(t.x,t.z,t.q,t.q.index);let r,a,o=t.target&&!t.target.finished&&t.target.respawnT<=0?t.target:null,l=o?Math.hypot(o.x-t.x,o.z-t.z):1/0;if(o&&l<28)r=o.x,a=o.z;else{let f=(t.q.index+Math.round(14/i.segLen))%i.n,d=0;o&&(d=te(o.q.lateral||0,-i.halfW*.6,i.halfW*.6)),r=i.px[f]-i.tz[f]*d,a=i.pz[f]+i.tx[f]*d}let c=Math.atan2(r-t.x,a-t.z),h=Di(c-t.heading);t.heading+=te(h,-7*e,7*e),t.x+=Math.sin(t.heading)*t.speed*e,t.z+=Math.cos(t.heading)*t.speed*e,t.y=1.2+Math.max(0,t.q.ground||0),t.mesh.position.set(t.x,t.y,t.z),t.mesh.rotation.set(0,t.heading,Math.sin(t.age*10)*.3),this.fx.glow.emit({x:t.x-Math.sin(t.heading)*1.2,y:t.y,z:t.z-Math.cos(t.heading)*1.2,vx:0,vy:.5,vz:0,life:.3,size:1.3,size1:.2,color:16773280,color1:16727296}),Math.random()<.5&&this.fx.dust(t.x,t.y-.5,t.z,11184810,1,.7);for(let f of n)if(!(f===t.owner&&t.age<1)&&!(f.respawnT>0)&&Math.hypot(f.x-t.x,f.z-t.z)<2.6&&Math.abs(f.y+1-t.y)<3){this._hitKart(f,"launch",t),this._explode(t.x,t.y,t.z,1),t.dead=!0;return}for(let f of this.entities)if(!(f===t||f.dead||f.type!=="coconut"&&f.type!=="mine")&&Math.hypot(f.x-t.x,f.z-t.z)<2.2){f.dead=!0,this._explode(t.x,t.y,t.z,1),t.dead=!0;return}}_update_coconut(t,e,n,i){if(t.age+=e,t.onGround)t.mesh.rotation.y+=e*.5;else{t.vy-=30*e,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e;let r=this.track.contact(t.x,t.z,t.q||(t.q={}),t.q.index??-1);if(r.wallExcess>0&&(t.x+=r.wallNx*r.wallExcess,t.z+=r.wallNz*r.wallExcess,t.vx*=-.3,t.vz*=-.3),t.y<=r.ground+.85){if(r.hazard){this.fx.splash(t.x,-1,t.z,r.hazard==="lava"?16738816:12578815,15),t.dead=!0;return}Math.abs(t.vy)>6&&Math.hypot(t.vx,t.vz)>10?(t.vy=-t.vy*.45,t.vx*=.7,t.vz*=.7,t.y=r.ground+.85,this.emit("bounce",{x:t.x,z:t.z})):(t.onGround=!0,t.y=r.ground+.85)}t.mesh.rotation.x+=e*10}t.mesh.position.set(t.x,t.y,t.z);for(let r of n)if(!(r===t.owner&&t.age<.6)&&!(r.respawnT>0)&&Math.hypot(r.x-t.x,r.z-t.z)<ti+.85&&Math.abs(r.y-t.y+.85)<2.2){this._hitKart(r,"spin",t),this.fx.sparks(t.x,t.y,t.z,13010498,14,10),t.dead=!0;return}}_update_mine(t,e,n,i){if(t.age+=e,t.y>.75&&(t.vy-=30*e,t.y=Math.max(.75,t.y+t.vy*e)),t.mesh.position.set(t.x,t.y,t.z),t.mesh.rotation.y+=e,t.armT>0){t.armT-=e,t.armT<=0&&this.emit("mineArm",{x:t.x,z:t.z}),t.mesh.userData.light.visible=!0;return}t.mesh.userData.light.visible=Math.floor(i*4)%2===0;for(let r of n)if(!(r.respawnT>0)&&Math.hypot(r.x-t.x,r.z-t.z)<t.r&&r.y<3){this._explode(t.x,t.y,t.z,1.3),this.fx.ring(t.x,.5,t.z,11766015,40,18);for(let a of n)Math.hypot(a.x-t.x,a.z-t.z)<t.r+1.5&&this._hitKart(a,"launch",t);t.dead=!0;return}}};var $v=`
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
varying vec4 vColor;
void main() {
  vColor = aColor;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = aSize * uScale / max(0.1, -mv.z);
  gl_Position = projectionMatrix * mv;
}`,Zv=`
varying vec4 vColor;
uniform float uSoft;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  if (d > 0.5) discard;
  float a = smoothstep(0.5, 0.5 - uSoft, d);
  gl_FragColor = vec4(vColor.rgb, vColor.a * a);
}`,Zo=class{constructor(t=2e3,e=!0){this.max=t,this.pos=new Float32Array(t*3),this.size=new Float32Array(t),this.color=new Float32Array(t*4),this.p=[];for(let i=0;i<t;i++)this.p.push({alive:!1});this.free=[];for(let i=t-1;i>=0;i--)this.free.push(i);let n=new xe;this.posAttr=new Ce(this.pos,3).setUsage(wr),this.sizeAttr=new Ce(this.size,1).setUsage(wr),this.colAttr=new Ce(this.color,4).setUsage(wr),n.setAttribute("position",this.posAttr),n.setAttribute("aSize",this.sizeAttr),n.setAttribute("aColor",this.colAttr),n.boundingSphere=new Fn(new z,1e6),this.material=new ln({vertexShader:$v,fragmentShader:Zv,uniforms:{uScale:{value:500},uSoft:{value:e?.5:.25}},transparent:!0,depthWrite:!1,blending:e?mr:Pi}),this.points=new Xi(n,this.material),this.points.frustumCulled=!1,this.points.renderOrder=5,this._c0=new Ot,this._c1=new Ot}emit(t){if(!this.free.length)return;let e=this.free.pop(),n=this.p[e];n.alive=!0,n.x=t.x,n.y=t.y,n.z=t.z,n.vx=t.vx||0,n.vy=t.vy||0,n.vz=t.vz||0,n.life=n.maxLife=t.life||.6,n.s0=t.size??1,n.s1=t.size1??n.s0,this._c0.set(t.color??16777215),this._c1.set(t.color1??t.color??16777215),n.r0=this._c0.r,n.g0=this._c0.g,n.b0=this._c0.b,n.r1=this._c1.r,n.g1=this._c1.g,n.b1=this._c1.b,n.a0=t.alpha??1,n.a1=t.alpha1??0,n.grav=t.gravity||0,n.drag=t.drag||0}burst(t,e){for(let n=0;n<t;n++)this.emit(e(n))}update(t,e,n){this.material.uniforms.uScale.value=n/(2*Math.tan(e.fov*Math.PI/360));for(let i=0;i<this.max;i++){let r=this.p[i];if(!r.alive){this.size[i]=0,this.color[i*4+3]=0;continue}if(r.life-=t,r.life<=0){r.alive=!1,this.free.push(i),this.size[i]=0,this.color[i*4+3]=0;continue}if(r.vy-=r.grav*t,r.drag){let o=Math.exp(-r.drag*t);r.vx*=o,r.vy*=o,r.vz*=o}r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t;let a=1-r.life/r.maxLife;this.pos[i*3]=r.x,this.pos[i*3+1]=r.y,this.pos[i*3+2]=r.z,this.size[i]=r.s0+(r.s1-r.s0)*a,this.color[i*4]=r.r0+(r.r1-r.r0)*a,this.color[i*4+1]=r.g0+(r.g1-r.g0)*a,this.color[i*4+2]=r.b0+(r.b1-r.b0)*a,this.color[i*4+3]=r.a0+(r.a1-r.a0)*a}this.posAttr.needsUpdate=!0,this.sizeAttr.needsUpdate=!0,this.colAttr.needsUpdate=!0}clear(){for(let t=0;t<this.max;t++)this.p[t].alive&&(this.p[t].alive=!1,this.free.push(t))}},Jo=class{constructor(t,e){let n=e==="low"?.4:e==="medium"?.65:1;this.glow=new Zo(Math.floor(2500*n),!0),this.smoke=new Zo(Math.floor(1800*n),!1),t.add(this.glow.points),t.add(this.smoke.points),this.quality=e}update(t,e,n){this.glow.update(t,e,n),this.smoke.update(t,e,n)}setView(t,e){let n=e/(2*Math.tan(t.fov*Math.PI/360));this.glow.material.uniforms.uScale.value=n,this.smoke.material.uniforms.uScale.value=n}clear(){this.glow.clear(),this.smoke.clear()}explosion(t,e,n,i=1){this.glow.burst(Math.floor(60*i),()=>{let r=Math.random()*Math.PI*2,a=Math.random()*Math.PI-Math.PI/2,o=(8+Math.random()*16)*i;return{x:t,y:e+1,z:n,vx:Math.cos(r)*Math.cos(a)*o,vy:Math.abs(Math.sin(a))*o+3,vz:Math.sin(r)*Math.cos(a)*o,life:.5+Math.random()*.5,size:2.5*i,size1:.5,color:16769162,color1:16727296,alpha:1,alpha1:0,gravity:12,drag:2}}),this.smoke.burst(Math.floor(25*i),()=>({x:t+(Math.random()-.5)*3,y:e+1,z:n+(Math.random()-.5)*3,vx:(Math.random()-.5)*6,vy:3+Math.random()*5,vz:(Math.random()-.5)*6,life:1+Math.random()*.8,size:3*i,size1:7*i,color:4473924,color1:2236962,alpha:.7,alpha1:0,drag:1.5}))}sparks(t,e,n,i,r=3,a=4){for(let o=0;o<r;o++)this.glow.emit({x:t,y:e,z:n,vx:(Math.random()-.5)*a,vy:2+Math.random()*4,vz:(Math.random()-.5)*a,life:.25+Math.random()*.2,size:.7,size1:.1,color:i,color1:i,alpha:1,alpha1:0,gravity:18})}dust(t,e,n,i=13152906,r=1,a=1){for(let o=0;o<r;o++)this.smoke.emit({x:t+(Math.random()-.5),y:e+.3,z:n+(Math.random()-.5),vx:(Math.random()-.5)*2,vy:1+Math.random()*1.5,vz:(Math.random()-.5)*2,life:.6+Math.random()*.4,size:1.2*a,size1:3.2*a,color:i,alpha:.45,alpha1:0,drag:2})}ring(t,e,n,i,r=30,a=14){for(let o=0;o<r;o++){let l=o/r*Math.PI*2;this.glow.emit({x:t,y:e,z:n,vx:Math.cos(l)*a,vy:.5,vz:Math.sin(l)*a,life:.45,size:1.6,size1:.3,color:i,alpha:1,alpha1:0,drag:3})}}splash(t,e,n,i=12578815,r=40){this.smoke.burst(r,()=>({x:t,y:e,z:n,vx:(Math.random()-.5)*10,vy:6+Math.random()*10,vz:(Math.random()-.5)*10,life:.8+Math.random()*.5,size:1.2,size1:.4,color:i,alpha:.9,alpha1:0,gravity:22}))}};var Ko=class{constructor(t,e){this.camera=t,this.settings=e,this.pos=new z,this.look=new z,this.shakeT=0,this.shakeMag=0,this.fov=70,this.mode="chase",this.orbitA=0,this.initialized=!1,this.camHeading=0}shake(t=.5,e=.3){this.shakeMag=Math.max(this.shakeMag,t),this.shakeT=Math.max(this.shakeT,e)}snap(t){this.initialized=!1,this.update(.016,t,{})}update(t,e,{lookBack:n=!1,intro:i=0,introCenter:r=null,finished:a=!1}={}){let o=this.camera;if(i>0&&r){let p=i*.9+.6,g=26+i*10;o.position.set(r.x+Math.sin(p+r.h)*g,8+i*4,r.z+Math.cos(p+r.h)*g),o.lookAt(r.x,2,r.z),o.fov=60*(this.fovScale||1),o.updateProjectionMatrix(),this.initialized=!1;return}let l=7.2*this.settings.cameraDistance,c=e.speed;this.initialized||(this.camHeading=e.heading);let f=e.heading-e.driftVisual*.5-this.camHeading;for(;f>Math.PI;)f-=Math.PI*2;for(;f<-Math.PI;)f+=Math.PI*2;this.camHeading+=f*(1-Math.exp(-(e.spinT>0?2:7)*t));let d=Math.sin(this.camHeading),u=Math.cos(this.camHeading),m,S,x,v,M,A;if(a)this.orbitA+=t*.35,m=e.x+Math.sin(this.orbitA+e.heading)*9,S=e.y+3.2,x=e.z+Math.cos(this.orbitA+e.heading)*9,v=e.x,M=e.y+1.2,A=e.z;else if(n)m=e.x+d*(l*.9),S=e.y+3,x=e.z+u*(l*.9),v=e.x-d*12,M=e.y+1.2,A=e.z-u*12;else{let p=l+te(c,0,50)*.04;m=e.x-d*p,S=e.y*.85+3.1*this.settings.cameraDistance,x=e.z-u*p,v=e.x+d*5,M=e.y+1.4,A=e.z+u*5}if(!this.initialized||n!==this._lastLookBack?(this.pos.set(m,S,x),this.look.set(v,M,A),this.initialized=!0):(this.pos.x=Ge(this.pos.x,m,14,t),this.pos.z=Ge(this.pos.z,x,14,t),this.pos.y=Ge(this.pos.y,S,6,t),this.look.x=Ge(this.look.x,v,18,t),this.look.z=Ge(this.look.z,A,18,t),this.look.y=Ge(this.look.y,M,8,t)),this._lastLookBack=n,o.position.copy(this.pos),this.shakeT>0){this.shakeT-=t;let p=this.shakeMag*Math.max(0,this.shakeT)*3;o.position.x+=(Math.random()-.5)*p,o.position.y+=(Math.random()-.5)*p,o.position.z+=(Math.random()-.5)*p,this.shakeT<=0&&(this.shakeMag=0)}o.lookAt(this.look);let b=66+te(Math.abs(c)/e.stats.maxSpeed,0,1.5)*10+(e.boosting?8:0);this.fov=Ge(this.fov,b,4,t);let _=this.fov*(this.fovScale||1);Math.abs(o.fov-_)>.01&&(o.fov=_,o.updateProjectionMatrix())}};var zs=1/120,uf=3,df=3,ff=45,Jv=[16765503,4120831],jo=class{constructor(t){this.opts=t;let{renderer:e,audio:n,settings:i,trackDef:r,mode:a,difficulty:o,level:l=0,players:c,rivalChar:h=null}=t;this.renderer=e,this.audio=n,this.settings=i,this.mode=a,this.laps=a==="training"?Math.max(3,i.laps):i.laps;let f=Os[o]||Os.normal;this.diff={...f,aiSpeed:f.aiSpeed+l*.025,skill:Math.min(1,f.skill+l*.08),itemAggro:Math.min(1,f.itemAggro+l*.08)},this.level=l,this.messages=[],this.time=0,this.raceTime=0,this.state="intro",this.stateT=uf,this.running=!1,this.paused=!1,this.acc=0;let d=i.quality,u=c.length>1;this.multi=u,this.realShadows=d==="high"&&!u;let m=new Wi;this.scene=m;let S=r.sky,x=d==="low"?.7:d==="medium"?.85:1;m.fog=new Vi(S.fog,S.fogNear*x,S.fogFar*x),this.viewFar=Math.max(400,S.fogFar*x*1.05),m.add(rf(r));let v=new Yi(S.hemi[0],S.hemi[1],S.hemi[2]);m.add(v);let M=new Ci(S.sun,S.sunI);this.sunOffset=new z(-60,110,-40),M.castShadow=this.realShadows,M.shadow.mapSize.set(2048,2048);let A=M.shadow.camera;A.left=-70,A.right=70,A.top=70,A.bottom=-70,A.near=10,A.far=300,M.shadow.bias=-6e-4,M.shadow.normalBias=.6,m.add(M),m.add(M.target),this.sun=M,r.night&&m.add(new pr(6316192,.5)),this.track=new Bs(r);let T=Qd(this.track,d);m.add(T.group),this.trackAnim=T.anim;let b=af(this.track,d);m.add(b.group),this.sceneryAnim=b.anim;let _=sf(this.track);m.add(_.group),this.obstacles=_.list;for(let X of[T.group,b.group,_.group])cf(X);this.fx=new Jo(m,d),this.hazards=new Yo(m,this.track,this.fx,this),this.karts=[],this.humans=[];let p=c.map((X,K)=>{let ot=dn[X.char],dt=Jn[X.body],J=new Ur({id:100+K,character:ot,body:dt,stats:Lr(ot,dt),isPlayer:!0,name:u?`J${K+1}`:"Voc\xEA"});J.speedMul=this.diff.speedMul,J.model.marker.visible=!1;let k=new Xe(70,1,.3,this.viewFar);return J.human={index:K,input:X.input,camera:k,camRig:new Ko(k,i),messages:[],throttleDownAt:null,prevThrottle:!1,lookBack:!1,label:u?`Jogador ${K+1}`:"Voc\xEA",color:Jv[K]},this.humans.push(J),J});this.player=p[0],this.camera=this.player.human.camera;let g=p.length,w=Math.max(0,(a==="training"?g:a==="versus"?2:8)-g),E=dn.map((X,K)=>K).filter(X=>!c.some(K=>K.char===X)),I=[];if(a==="versus"&&w>0)I.push(h??vd(E));else for(;I.length<w&&E.length;)I.push(E.splice(Math.floor(Math.random()*E.length),1)[0]);this.ais=[];let L=I.map((X,K)=>{let ot=dn[X],dt=Jn[Math.floor(Math.random()*Jn.length)],J=new Ur({id:K+1,character:ot,body:dt,stats:Lr(ot,dt),name:ot.name}),k=new Fr(J,this.track,this.diff);return J.ai=k,J.baseMul=this.diff.speedMul*this.diff.aiSpeed*bn(.985,1.015),J.speedMul=J.baseMul,this.ais.push(k),J}),P=g+L.length,F;a==="versus"&&g===1?F=[1]:a==="training"||a==="versus"?F=p.map((X,K)=>K):F=p.map((X,K)=>P-g+K);let N=new Array(P);p.forEach((X,K)=>{N[F[K]]=X});let O=0;for(let X=0;X<P;X++)N[X]||(N[X]=L[O++]);N.forEach((X,K)=>{let ot=this.track.gridSlot(K);X.reset(ot.x,ot.z,ot.heading),this.track.contact(X.x,X.z,X.q),X.t=X.q.t,X.prevT=X.t,X.place=K+1,X.blobShadow=!this.realShadows,m.add(X.object),this.karts.push(X)}),this.items=new $o(m,this.track,this.fx,this);let tt=r.theme==="tropical"?14732437:r.theme==="volcano"?5915712:10132132;this.karts.forEach(X=>{X._dustColor=tt}),d==="low"&&hf(m);for(let X of this.humans)X.human.engine=n.createEngine(!0);this.aiEngines=[n.createEngine(!1),n.createEngine(!1)];let q=this.track.frameAt(0);this.introCenter={x:q.x,z:q.z,h:q.heading},this.countLights=T.anim.lights,this.lastCountShown=4,this.finishOrder=[],this.onFinish=null,this.deadline=null;for(let X of this.humans)X.human.camRig.update(0,X,{intro:uf,introCenter:this.introCenter});n.playMusic(r.music),n.setMusicTempo(1),this.message(r.name,2.6,"big")}message(t,e=1.6,n="normal",i=null){let r={text:t,t:e,kind:n,id:Math.random()};i&&i.human?i.human.messages.push(r):i||this.messages.push(r)}dispose(){this.audio.stopEngines(),this.items.dispose(),this.hazards.dispose(),this.scene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>e.dispose())})}isHuman(t){return!!(t&&t.human)}volFor(t,e){let n=1/0;for(let i of this.humans)n=Math.min(n,Math.hypot(t-i.x,e-i.z));return te(1-n/90,0,1)*.85}sfxAt(t,e,n,i={}){let r=this.volFor(e,n);r>.03&&this.audio.sfx(t,{...i,volume:(i.volume??1)*r})}rumble(t,e,n,i){t&&t.human&&t.human.input.rumble(e,n,i)}shake(t,e,n){t&&t.human&&t.human.camRig.shake(e,n)}onItemEvent(t,e){let n=e.kart,i=this.isHuman(n);switch(t){case"boxPick":i&&this.audio.sfx("roulette");break;case"itemGet":i&&this.audio.sfx("itemGet");break;case"missile":this.sfxAt("missile",e.x,e.z,{volume:i?1.2:1});for(let r of this.humans)r!==n&&this.items.isTargeted(r)&&this.message("\u26A0 Foguete vindo atr\xE1s de voc\xEA!",1.6,"warn",r);break;case"throw":this.sfxAt("throw",e.x,e.z);break;case"drop":this.sfxAt("drop",e.x,e.z);break;case"mineArm":this.sfxAt("mineArm",e.x,e.z);break;case"bounce":this.sfxAt("bump",e.x,e.z,{volume:.4});break;case"nitro":this.sfxAt("boost",n.x,n.z,{volume:i?1.2:1}),this.shake(n,.2,.3);break;case"hyper":this.sfxAt("super",n.x,n.z),this.fx.ring(n.x,1,n.z,448160,30,12);break;case"shield":this.sfxAt("shield",n.x,n.z);break;case"explosion":this.sfxAt("explosion",e.x,e.z);for(let r of this.humans)Math.hypot(e.x-r.x,e.z-r.z)<30&&this.shake(r,.6,.4);break;case"blocked":this.sfxAt("shieldPop",n.x,n.z),i&&this.message("Escudo bloqueou!",1.2,"good",n);break;case"geyser":this.sfxAt("geyser",e.x,e.z);break;case"bump":i&&e.impact>4&&(this.audio.sfx("bump"),this.rumble(n,.5,.3,120));break;case"hitKart":{i&&(this.message(e.by&&e.by!==n?`Atingido por ${e.by.human?e.by.human.label:e.by.name}!`:"Ai!",1.5,"bad",n),this.rumble(n,1,.8,350),this.shake(n,.8,.5)),e.by&&e.by.human&&e.by!==n&&this.message(`Acertou ${n.human?n.human.label:n.name}! \u{1F3AF}`,1.4,"good",e.by);break}case"hazardHit":i&&(this.rumble(n,.9,.7,300),this.shake(n,.6,.4));break;default:break}}handleKartEvents(t){let e=this.isHuman(t);for(let n of t.events)switch(n.type){case"hop":e&&this.audio.sfx("hop");break;case"driftStart":e&&this.audio.sfx("skid");break;case"driftTier":e&&(this.audio.sfx("sparkTier",{f:[0,900,1200,1600][n.tier]}),this.rumble(t,.1,.3,60));break;case"miniTurbo":this.sfxAt("miniTurbo",t.x,t.z),e&&this.fx.ring(t.x,.5,t.z,th[n.tier],16,8);break;case"boost":n.kind==="pad"&&this.sfxAt("boost",t.x,t.z,{volume:.8}),n.kind==="trick"&&e&&this.audio.sfx("miniTurbo");break;case"trick":e&&(this.audio.sfx("sparkTier",{f:1500}),this.message("Manobra!",.8,"good",t));break;case"hit":this.sfxAt("spin",t.x,t.z);break;case"shieldPop":this.sfxAt("shieldPop",t.x,t.z);break;case"wall":n.impact>9&&(this.sfxAt("wall",t.x,t.z,{volume:Math.min(1,n.impact/25)}),this.fx.sparks(t.x,t.y+.6,t.z,16769162,8,8)),e&&n.impact>9&&(this.rumble(t,.6,.4,140),this.shake(t,.3,.2));break;case"bump":this.sfxAt("bump",t.x,t.z),e&&this.rumble(t,.6,.4,120);break;case"land":(e||this.volFor(t.x,t.z)>.3)&&this.sfxAt("land",t.x,t.z),this.fx.dust(t.x,t.y,t.z,t._dustColor,6,1.2);break;case"fall":n.hazard==="lava"?(this.sfxAt("lava",t.x,t.z),this.fx.explosion(t.x,-1.5,t.z,.7)):(this.sfxAt("splash",t.x,t.z),this.fx.splash(t.x,-1,t.z)),e&&(this.message(n.hazard==="lava"?"Caiu na lava!":"Splash!",1.4,"bad",t),this.rumble(t,.8,.8,300));break;case"respawn":e&&this.audio.sfx("respawn");break;case"lap":this.onLap(t,n.lap);break;default:break}t.events.length=0}onLap(t,e){let n=this.isHuman(t);if(e>=2){let i=this.raceTime-t.lapStart;t.lapTimes.push(i),t.bestLap=Math.min(t.bestLap,i)}if(t.lapStart=this.raceTime,e>this.laps&&!t.finished){t.finished=!0,t.finishTime=this.raceTime,this.finishOrder.push(t),n&&this.humanFinished(t);return}n&&e>=2&&(e===this.laps?(this.audio.sfx("finalLap"),this.message("VOLTA FINAL!",2.2,"big",t),this._finalTempo||(this._finalTempo=!0,this.audio.setMusicTempo(1.12))):(this.audio.sfx("lap"),this.message(`Volta ${e}/${this.laps}`,1.6,"big",t)))}humanFinished(t){this.audio.sfx("finish");let e=this.finishOrder.indexOf(t)+1;this.message(e===1?"\u{1F3C6} VIT\xD3RIA!":`Chegada: ${e}\xBA lugar`,4,"big",t),t.ai=new Fr(t,this.track,{...this.diff,skill:.8}),t.model.marker.visible=!1;let n=this.humans.filter(i=>!i.finished);if(!n.length)this.state="finished",this.stateT=0;else if(this.deadline===null){this.deadline=this.raceTime+ff;for(let i of n)this.message(`\u23F1 ${ff}s para cruzar a chegada!`,2.5,"warn",i)}}estimateFinishes(){for(let t of this.karts){if(t.finished){this.finishOrder.includes(t)||(isFinite(t.finishTime)||(t.finishTime=this.raceTime),this.finishOrder.push(t));continue}let e=(this.laps+1-t.progress)*this.track.length,n=Math.max(18,t.stats.maxSpeed*t.speedMul*.85);t.finishTime=this.raceTime+e/n,t.finished=!0,t.estimated=!0,this.finishOrder.push(t)}this.finishOrder.sort((t,e)=>t.finishTime-e.finishTime),this.finishOrder.forEach((t,e)=>{t.place=e+1})}update(t){if(this.paused){this._muteEngines();return}if(t=Math.min(t,1/20),this.time+=t,this.state==="intro"){if(this.stateT-=t,this.stateT<=0||this.humans.some(a=>a.human.input.justPressed("confirm"))){this.state="countdown",this.stateT=df;for(let a of this.humans)a.human.camRig.initialized=!1}}else if(this.state==="countdown"){this.stateT-=t;let a=Math.ceil(this.stateT);a!==this.lastCountShown&&a>=1&&(this.lastCountShown=a,this.audio.sfx("count"));for(let o of this.humans){let l=o.human,c=l.input.value("accelerate")>.5;c&&!l.prevThrottle&&(l.throttleDownAt=this.stateT),c||(l.throttleDownAt=null),l.prevThrottle=c}this.stateT<=0&&this.startRace()}else this.state==="finished"&&(this.stateT+=t,this.stateT>5&&!this.resultsShown&&(this.resultsShown=!0,this.estimateFinishes(),this.onFinish&&this.onFinish(this.results())));if(this.running&&(this.raceTime+=t),this.deadline!==null&&this.state==="running"&&this.raceTime>=this.deadline){for(let a of this.humans)a.finished||this.message("Tempo esgotado!",3,"bad",a);this.state="finished",this.stateT=2}for(let a of this.humans){let o=a.human,l=o.input;if(o.lookBack=l.pressed("lookBack")&&this.state!=="intro",a.ai)continue;let c=a.input;c.throttle=l.value("accelerate"),c.brake=l.value("brake"),c.steer=l.steer(),c.driftHeld=l.pressed("drift"),c.driftPressed=l.justPressed("drift"),l.justPressed("item")&&(c.useItem=!0),c.throwForward=l.pressed("throwForward"),l.justPressed("horn")&&(this.audio.sfx("horn"),this._honk(a))}this.acc+=t;let e=!0,n=0;for(;this.acc>=zs&&n<8;){this.acc-=zs,n++;for(let a of this.karts)a.ai&&(this.running||a.human)&&a.ai.update(zs,this),a.step(zs,this.track,this.obstacles,this.running),e&&(a.input.driftPressed=!1);if(this._kartCollisions(),e=!1,n%2===1){this.items.update(zs*2,this.karts,this.time);for(let a of this.karts)a.input.useItem=!1;this.hazards.update(zs*2,this.karts,this.time)}}n>=8&&(this.acc=0),this._updatePlaces(),this._rubberBand();for(let a of this.karts)this.handleKartEvents(a);for(let a of this.karts)a.object.updateMatrixWorld(),a.updateVisual(t,this.fx,this.time);this._animateWorld(t);let i=this.state==="intro"?this.stateT:0;for(let a of this.humans){let o=a.human;o.camRig.update(t,a,{lookBack:o.lookBack,intro:i,introCenter:this.introCenter,finished:a.finished})}let r=this.player;this.sun.position.set(r.x+this.sunOffset.x,this.sunOffset.y,r.z+this.sunOffset.z),this.sun.target.position.set(r.x,0,r.z),this.fx.update(t,r.human.camera,this.renderer.domElement.height),this._audio(t);for(let a of this.messages)a.t-=t;this.messages=this.messages.filter(a=>a.t>0);for(let a of this.humans){for(let o of a.human.messages)o.t-=t;a.human.messages=a.human.messages.filter(o=>o.t>0)}}splitMode(t,e){let n=this.settings.splitLayout||"auto";if(n==="side"||n==="stack")return n;let i=1.45,r=Math.abs(Math.log(t/2/e/i)),a=Math.abs(Math.log(t/(e/2)/i));return r<=a?"side":"stack"}viewports(t,e){if(this.humans.length===1)return this.layout="single",[{x:0,y:0,w:t,h:e}];if(this.layout=this.splitMode(t,e),this.layout==="stack"){let i=Math.floor(e/2);return[{x:0,y:e-i+1,w:t,h:i-1},{x:0,y:0,w:t,h:e-i-1}]}let n=Math.floor(t/2);return[{x:0,y:0,w:n-1,h:e},{x:n+1,y:0,w:t-n-1,h:e}]}render(t){let e=t.getSize(new Wt),n=this.viewports(e.x,e.y),i=n.length>1;i&&(t.setScissorTest(!1),t.setClearColor(0),t.clear(),t.setScissorTest(!0)),this.humans.forEach((r,a)=>{let o=n[a],l=r.human.camera,c=o.w/o.h;Math.abs(l.aspect-c)>.001&&(l.aspect=c,l.updateProjectionMatrix()),r.human.camRig.fovScale=c>2.6?.72:1,this._markersFor(r),this.fx.setView(l,t.domElement.height),i&&(t.setViewport(o.x,o.y,o.w,o.h),t.setScissor(o.x,o.y,o.w,o.h)),t.render(this.scene,l)}),i&&(t.setScissorTest(!1),t.setViewport(0,0,e.x,e.y))}_markersFor(t){for(let e of this.karts){let n=e.model.marker;if(e===t){n.visible=!1;continue}this.items.entities.some(r=>r.type==="missile"&&r.target===e&&r.owner===t)?(n.visible=!0,n.material.color.set(16724821)):e.human&&this.state!=="intro"?(n.visible=!0,n.material.color.set(e.human.color)):n.visible=!1}}_honk(t){for(let e of this.karts){if(e===t||!e.ai||e.human)continue;let n=e.x-t.x,i=e.z-t.z;Math.hypot(n,i)<25&&(e.ai.laneTarget=(e.q.lateral||0)>(t.q.lateral||0)?.6:-.6)}}startRace(){this.state="running",this.running=!0,this.raceTime=0,this.audio.sfx("go"),this.message("J\xC1!",1,"go");for(let t of this.karts)t.lapStart=0;for(let t of this.humans){let e=t.human.throttleDownAt;e!==null&&(e<=1.3&&e>=.2?(t.giveBoost(1.1,"start"),this.audio.sfx("boost"),this.message("LARGADA TURBO!",1.4,"good",t)):e>1.9&&(t.spinT=.7,this.audio.sfx("stall"),this.message("Motor afogou!",1.2,"bad",t)))}for(let t of this.karts)t.ai&&!t.human&&Math.random()<t.ai.skill*.7&&t.giveBoost(.8,"start")}_kartCollisions(){let t=this.karts;for(let e=0;e<t.length;e++){let n=t[e];if(!(n.respawnT>0))for(let i=e+1;i<t.length;i++){let r=t[i];if(r.respawnT>0)continue;let a=r.x-n.x,o=r.z-n.z,l=ti*2,c=a*a+o*o;if(c>=l*l||Math.abs(n.y-r.y)>2)continue;let h=Math.sqrt(c)||.01,f=a/h,d=o/h,u=n.stats.weight*(n.hyperT>0?4:1),m=r.stats.weight*(r.hyperT>0?4:1),S=l-h,x=m/(u+m),v=u/(u+m);n.x-=f*S*x,n.z-=d*S*x,r.x+=f*S*v,r.z+=d*S*v;let M=Math.sin(n.heading)*n.speed+n.extX,A=Math.cos(n.heading)*n.speed+n.extZ,T=Math.sin(r.heading)*r.speed+r.extX,b=Math.cos(r.heading)*r.speed+r.extZ,_=(M-T)*f+(A-b)*d;if(_>0){let p=_*1.1+3;n.extX-=f*p*x,n.extZ-=d*p*x,r.extX+=f*p*v,r.extZ+=d*p*v;let g=Math.sin(n.heading)*f+Math.cos(n.heading)*d;g>.5&&(n.speed*=1-.25*g*x);let y=-(Math.sin(r.heading)*f+Math.cos(r.heading)*d);y>.5&&(r.speed*=1-.25*y*v),n.hyperT>0&&r.hyperT<=0&&r.hit("spin"),r.hyperT>0&&n.hyperT<=0&&n.hit("spin"),_>4&&(this.sfxAt("bump",(n.x+r.x)/2,(n.z+r.z)/2,{volume:Math.min(1,_/15)}),this.fx.sparks((n.x+r.x)/2,n.y+.8,(n.z+r.z)/2,16777215,5,6),this.rumble(n,Math.min(1,_/15),.4,100),this.rumble(r,Math.min(1,_/15),.4,100))}}}}_updatePlaces(){let t=[...this.karts];t.sort((e,n)=>e.finished&&n.finished?e.finishTime-n.finishTime:e.finished?-1:n.finished?1:n.progress-e.progress),t.forEach((e,n)=>{e.place=n+1}),this.standings=t}_rubberBand(){if(this.mode==="training"||!this.running||!this.ais.length)return;let t=null;for(let e of this.humans)!e.finished&&(!t||e.progress>t.progress)&&(t=e);t||(t=this.player);for(let e of this.karts){if(e.human||!e.baseMul)continue;let n=t.progress-e.progress;e.speedMul=e.baseMul*(1+te(n*2.2,-1,1)*this.diff.rubber)}}_animateWorld(t){let e=this.trackAnim;for(let a of e.pads)a.offset.y-=t*1.6;e.water&&(e.water.offset.x+=t*.01,e.water.offset.y+=t*.006),e.lava&&(e.lava.offset.x+=t*.008,e.lava.offset.y+=t*.004);for(let a of e.extra)a.tex.offset.x+=a.speed[0]*t,a.tex.offset.y+=a.speed[1]*t;let n=this.countLights;if(n&&n.length){let a=0,o=!1;this.state==="countdown"?a=te(Math.floor(df-this.stateT)+1,0,3):this.state==="running"&&this.raceTime<2&&(o=!0);let l=o?"g":a;l!==this._lightKey&&(this._lightKey=l,n.forEach((c,h)=>{o?(c.material.color.set(2293589),c.material.emissive.set(2293589)):h<a?(c.material.color.set(16720418),c.material.emissive.set(16720418)):(c.material.color.set(2236962),c.material.emissive.set(0))}))}let i=this.sceneryAnim,r=this.settings.quality==="low";if(i.volcanoTop&&Math.random()<(r?.25:.5)&&(this.fx.smoke.emit({x:i.volcanoTop.x+(Math.random()-.5)*20,y:i.volcanoTop.y,z:i.volcanoTop.z+(Math.random()-.5)*20,vx:2+Math.random()*3,vy:6+Math.random()*4,vz:(Math.random()-.5)*3,life:6,size:12,size1:40,color:3813424,color1:1709076,alpha:.5,alpha1:0}),Math.random()<.3&&this.fx.glow.emit({x:i.volcanoTop.x,y:i.volcanoTop.y,z:i.volcanoTop.z,vx:(Math.random()-.5)*20,vy:20+Math.random()*15,vz:(Math.random()-.5)*20,life:2.5,size:5,size1:1,color:16760928,color1:16719872,gravity:15})),this.track.def.theme==="volcano")for(let a of this.humans)Math.random()>(r?.3:.6)/this.humans.length||this.fx.glow.emit({x:a.x+(Math.random()-.5)*80,y:.5,z:a.z+(Math.random()-.5)*80,vx:Math.random()-.5,vy:2+Math.random()*2,vz:Math.random()-.5,life:3,size:.5,size1:.1,color:16752704,color1:16719872});i.neonMat&&i.neonMat.color.setScalar(.85+.15*Math.sin(this.time*3))}_muteEngines(){for(let t of this.humans)this.audio.updateEngine(t.human.engine,0,0,!1,0);for(let t of this.aiEngines)this.audio.updateEngine(t,0,0,!1,0)}_audio(){let t=this.humans.length>1;this.humans.forEach((n,i)=>{let r=t?i===0?-.45:.45:0;this.audio.updateEngine(n.human.engine,Math.abs(n.speed)/40,n.input.throttle,n.boosting,(n.respawnT>0?.2:1)*(t?.75:1),r)});let e=[];for(let n of this.karts){if(n.human)continue;let i=null;for(let r of this.humans){let a=Math.hypot(n.x-r.x,n.z-r.z);(!i||a<i.d)&&(i={d:a,h:r})}i&&e.push({k:n,d:i.d,h:i.h})}e.sort((n,i)=>n.d-i.d),this.aiEngines.forEach((n,i)=>{let r=e[i];if(!r){this.audio.updateEngine(n,0,0,!1,0);return}let a=te(1-r.d/60,0,1),o=r.h,l=-Math.cos(o.heading),c=Math.sin(o.heading),h=te(((r.k.x-o.x)*l+(r.k.z-o.z)*c)/20,-1,1);t&&(h=te(h*.5+(o.human.index===0?-.4:.4),-1,1)),this.audio.updateEngine(n,Math.abs(r.k.speed)/40,r.k.input.throttle,r.k.boosting,a,h)})}results(){return this.finishOrder.map(t=>({name:t.name,character:t.character,isPlayer:!!t.human,playerIndex:t.human?t.human.index:-1,label:t.human?t.human.label:t.name,time:t.finishTime,estimated:!!t.estimated,bestLap:t.bestLap,place:t.place}))}hudState(t=this.player){let e=t.human;return{place:t.place,n:this.karts.length,lap:te(t.lap,1,this.laps),laps:this.laps,time:this.raceTime,speed:Math.abs(t.speed)*3.6*.9,item:t.item,roulette:t.rouletteT>0,driftTier:t.drifting?t.driftTier:-1,boosting:t.boosting,hyper:t.hyperT>0,shield:t.shieldT>0,wrongWay:t.wrongWayT>1.2&&this.running&&!t.finished,countdown:this.state==="countdown"?Math.ceil(this.stateT):0,state:this.state,lapTimes:t.lapTimes,bestLap:t.bestLap,lapTime:this.raceTime-t.lapStart,messages:e?this.messages.concat(e.messages):this.messages,mode:this.mode,standings:this.standings||this.karts,lookBack:e?e.lookBack:!1,finished:t.finished,timeLeft:!t.finished&&this.deadline!==null?Math.max(0,this.deadline-this.raceTime):null,multi:this.humans.length>1,playerIndex:e?e.index:0,kart:t}}};var mf=new TextEncoder,pf=new TextDecoder;function Qo(s){let t=mf.encode(s);return[t.length>>8,t.length&255,...t]}function Kv(s){let t=[];do{let e=s%128;s=Math.floor(s/128),s>0&&(e|=128),t.push(e)}while(s>0);return t}function eh(s,t){return new Uint8Array([s,...Kv(t.length),...t])}var tl=class{constructor(t,e,{keepAlive:n=30,onMessage:i=null,onClose:r=null}={}){this.url=t,this.clientId=e,this.keepAlive=n,this.onMessage=i,this.onClose=r,this.ws=null,this.buf=new Uint8Array(0),this.packetId=1,this.connected=!1,this.subs=new Set}connect(t=7e3){return new Promise((e,n)=>{let i=!1,r=l=>{if(!i){i=!0;try{this.ws&&this.ws.close()}catch{}n(l)}},a=setTimeout(()=>r(new Error("timeout")),t),o;try{o=new WebSocket(this.url,["mqtt"])}catch(l){clearTimeout(a),r(l);return}this.ws=o,o.binaryType="arraybuffer",o.onopen=()=>{let l=[...Qo("MQTT"),4,2,this.keepAlive>>8,this.keepAlive&255,...Qo(this.clientId)];o.send(eh(16,l))},o.onerror=()=>{clearTimeout(a),r(new Error("ws error"))},o.onclose=()=>{clearTimeout(a);let l=this.connected;this.connected=!1,clearInterval(this.pingTimer),i?l&&this.onClose&&this.onClose():r(new Error("closed"))},o.onmessage=l=>{let c=new Uint8Array(l.data),h=new Uint8Array(this.buf.length+c.length);h.set(this.buf),h.set(c,this.buf.length),this.buf=h,this._parse((f,d)=>{f===2&&(clearTimeout(a),d[1]===0?(this.connected=!0,i=!0,this.pingTimer=setInterval(()=>this._send(new Uint8Array([192,0])),this.keepAlive*1e3/2),e(this)):r(new Error("connack "+d[1])))})}})}_parse(t){for(;;){let e=this.buf;if(e.length<2)return;let n=1,i=0,r=1,a;do{if(r>=e.length)return;a=e[r++],i+=(a&127)*n,n*=128}while(a&128);if(e.length<r+i)return;let o=e[0]>>4,l=e.subarray(r,r+i);if(o===3){let c=l[0]<<8|l[1],h=pf.decode(l.subarray(2,2+c)),f=e[0]>>1&3,d=2+c+(f>0?2:0),u=pf.decode(l.subarray(d));if(this.onMessage)try{this.onMessage(h,u)}catch(m){console.error(m)}}else t(o,l);this.buf=e.slice(r+i)}}_send(t){this.ws&&this.ws.readyState===1&&this.ws.send(t)}subscribe(t){this.subs.add(t);let e=this.packetId++&65535||1;this._send(eh(130,[e>>8,e&255,...Qo(t),0]))}publish(t,e){let n=mf.encode(typeof e=="string"?e:JSON.stringify(e)),i=Qo(t),r=new Uint8Array(i.length+n.length);r.set(i),r.set(n,i.length),this._send(eh(48,Array.from(r)))}close(){clearInterval(this.pingTimer),this.connected=!1;try{this._send(new Uint8Array([224,0])),this.ws&&this.ws.close()}catch{}}};var vf=["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt"],_f=[{urls:["stun:stun.l.google.com:19302","stun:stun1.l.google.com:19302"]}],yf="jpcart/v1/",Mf=s=>`${yf}${s}/h`,bf=(s,t)=>`${yf}${s}/c/${t}`;function el(s=10){let t="abcdefghjkmnpqrstuvwxyz23456789",e=new Uint32Array(s);crypto.getRandomValues(e);let n="";for(let i=0;i<s;i++)n+=t[e[i]%t.length];return n}function Sf(s){let t=new Array(17).fill(0);for(let e=0;e<17;e++)s.m&1<<e&&(t[e]=1);return t[6]=gf(s.l),t[7]=gf(s.r),{buttons:t,axes:[xf(s.x),xf(s.y),0,0]}}var gf=s=>Math.max(0,Math.min(1,Number(s)||0)),xf=s=>Math.max(-1,Math.min(1,Number(s)||0));var nl=class{constructor(t,e,{onOpen:n=null,onMessage:i=null,onClose:r=null}={}){if(this.role=t,this.sendSignal=e,this.onOpen=n,this.onMessage=i,this.onClose=r,this.open=!1,this.pendingIce=[],typeof RTCPeerConnection>"u"){this.unsupported=!0;return}let a=new RTCPeerConnection({iceServers:_f});this.pc=a,a.onicecandidate=o=>{o.candidate&&this.sendSignal({ice:o.candidate.toJSON?o.candidate.toJSON():o.candidate})},a.onconnectionstatechange=()=>{["failed","closed","disconnected"].includes(a.connectionState)&&this.open&&(this.open=!1,this.onClose&&this.onClose())},t==="offer"?(this._setupChannel(a.createDataChannel("in",{ordered:!1,maxRetransmits:0})),a.createOffer().then(o=>a.setLocalDescription(o)).then(()=>this.sendSignal({sdp:a.localDescription.toJSON?a.localDescription.toJSON():a.localDescription})).catch(()=>{})):a.ondatachannel=o=>this._setupChannel(o.channel)}_setupChannel(t){this.ch=t,t.onopen=()=>{this.open=!0,this.onOpen&&this.onOpen()},t.onclose=()=>{this.open&&(this.open=!1,this.onClose&&this.onClose())},t.onmessage=e=>{if(this.onMessage)try{this.onMessage(JSON.parse(e.data))}catch{}}}async handleSignal(t){if(!this.pc)return;let e=this.pc;try{if(t.sdp){await e.setRemoteDescription(t.sdp);for(let n of this.pendingIce)await e.addIceCandidate(n).catch(()=>{});if(this.pendingIce=[],t.sdp.type==="offer"){let n=await e.createAnswer();await e.setLocalDescription(n),this.sendSignal({sdp:e.localDescription.toJSON?e.localDescription.toJSON():e.localDescription})}}else t.ice&&(e.remoteDescription?await e.addIceCandidate(t.ice).catch(()=>{}):this.pendingIce.push(t.ice))}catch{}}send(t){if(!this.open||!this.ch||this.ch.readyState!=="open")return!1;try{return this.ch.send(JSON.stringify(t)),!0}catch{return!1}}close(){try{this.ch&&this.ch.close(),this.pc&&this.pc.close()}catch{}this.open=!1}};var Tf="jpcart.room",jv=2,Qv=5e3,il=class{constructor({onJoin:t,onLeave:e,onInput:n,onStatus:i}){this.cb={onJoin:t,onLeave:e,onInput:n,onStatus:i},this.peers=new Map,this.status="idle",this.error="",this.mqtt=null,this.brokerIndex=-1,this.started=!1;let r=new URLSearchParams(location.search);this.brokerOverride=r.get("broker");try{this.room=localStorage.getItem(Tf)}catch{this.room=null}this.room||this.newRoomId(),this.hostId="h"+el(8),this.sweep=setInterval(()=>this._sweep(),1e3)}newRoomId(){this.room=el(10);try{localStorage.setItem(Tf,this.room)}catch{}}_status(t,e=""){this.status=t,this.error=e,this.cb.onStatus&&this.cb.onStatus(t)}brokers(){return this.brokerOverride?[this.brokerOverride]:vf}async start(){this.started||(this.started=!0,await this._connect())}async _connect(){this._status("connecting");let t=this.brokers();for(let e=0;e<t.length;e++){let n=new tl(t[e],this.hostId+el(3),{onMessage:(i,r)=>this._onMqtt(i,r),onClose:()=>this._lost()});try{await n.connect(6e3),this.mqtt=n,this.brokerIndex=e,n.subscribe(Mf(this.room)),this._status("ready"),this.retry=0;return}catch{}}this.mqtt=null,this._status("error","Sem acesso ao servidor de pareamento. Verifique a internet do celular."),this._scheduleRetry()}_lost(){this.mqtt=null,this._status("connecting"),this._scheduleRetry()}_scheduleRetry(){clearTimeout(this.retryTimer),this.retry=Math.min(5,(this.retry||0)+1),this.retryTimer=setTimeout(()=>this._connect(),1500*this.retry)}async renewRoom(){for(let e of Array.from(this.peers.keys()))this._leave(e,!0);let t=this.mqtt;this.newRoomId(),t&&(t.close(),this.mqtt=null),clearTimeout(this.retryTimer),this.started&&await this._connect()}joinUrl(){let t=new URL("controller.html",location.href);return t.search="",t.hash="",t.searchParams.set("r",this.room),this.brokerOverride?t.searchParams.set("bu",this.brokerOverride):this.brokerIndex>=0&&t.searchParams.set("b",String(this.brokerIndex)),t.toString()}_onMqtt(t,e){let n;try{n=JSON.parse(e)}catch{return}!n||typeof n.from!="string"||n.from.length>32||this._handle(n.from,n,"mqtt")}_handle(t,e,n){let i=this.peers.get(t);if(e.t==="hello"){if(i)this.send(t,{t:"welcome"});else{if(this.peers.size>=jv){this._publish(t,{t:"full"});return}i={id:t,name:String(e.name||"Celular").slice(0,24),lastSeen:performance.now(),rtc:null,via:"mqtt",lat:null},this.peers.set(t,i),this.send(t,{t:"welcome"}),this.cb.onJoin&&this.cb.onJoin(t,i)}i.lastSeen=performance.now();return}if(!i){e.t!=="bye"&&this._publish(t,{t:"who"});return}switch(i.lastSeen=performance.now(),e.t){case"in":{if(typeof e.s=="number"){if(i.seq!==void 0&&e.s<=i.seq&&i.seq-e.s<1e3)return;i.seq=e.s}let r=Sf(e);this.cb.onInput&&this.cb.onInput(t,r.buttons,r.axes);break}case"sig":i.rtc||(i.rtc=new nl("answer",r=>this._publish(t,{t:"sig",...r}),{onOpen:()=>{i.via="rtc",this.cb.onStatus&&this.cb.onStatus(this.status)},onMessage:r=>this._handle(t,r,"rtc"),onClose:()=>{i.via="mqtt",this.cb.onStatus&&this.cb.onStatus(this.status)}})),i.rtc.handleSignal(e);break;case"ping":this.send(t,{t:"pong",ts:e.ts});break;case"lat":i.lat=Math.round(e.v);break;case"bye":this._leave(t);break;default:break}}_publish(t,e){this.mqtt&&this.mqtt.connected&&this.mqtt.publish(bf(this.room,t),{...e,from:this.hostId})}send(t,e){let n=this.peers.get(t);n&&n.rtc&&n.rtc.send(e)||this._publish(t,e)}_leave(t,e=!1){let n=this.peers.get(t);n&&(e&&this._publish(t,{t:"kicked"}),n.rtc&&n.rtc.close(),this.peers.delete(t),this.cb.onLeave&&this.cb.onLeave(t))}_sweep(){let t=performance.now();for(let e of Array.from(this.peers.values()))t-e.lastSeen>Qv&&this._leave(e.id)}peerList(){return Array.from(this.peers.values()).map(t=>({id:t.id,name:t.name,via:t.via,lat:t.lat}))}};var t_=720,nh=class{constructor(){this.mobile=Ic(),document.body.classList.toggle("touch",this.mobile||navigator.maxTouchPoints>0),this.settings=fd(),this.records=md(),this.input=new Oo(this.settings,()=>this.saveSettings()),this.audio=new zo(this.settings),this.nav=new ko(this.input,this.audio),this.hud=new Go,this.cfg={mode:"quick",track:0},this.uiRoot=document.getElementById("ui"),this.overlay=document.getElementById("overlay"),this.race=null,this.state="menu",this.current=null;let t=!this.mobile&&this.settings.quality==="high",e=new Lo({antialias:t,powerPreference:"high-performance",stencil:!1});e.shadowMap.enabled=!0,e.shadowMap.type=$i,e.toneMapping=gr,e.toneMappingExposure=1.05,document.getElementById("game").appendChild(e.domElement),this.renderer=e,Vd(Math.min(this.mobile?4:8,e.capabilities.getMaxAnisotropy())),this.renderScale=1,this.applyQuality();let n=()=>this.resize();window.addEventListener("resize",n),window.addEventListener("orientationchange",()=>setTimeout(n,250)),window.visualViewport&&window.visualViewport.addEventListener("resize",n),this.resize(),this._buildPreview(),this._bindPadEvents(),this._bindAudioUnlock(),this._bindLifecycle(),this._initRemoteControllers(),this.players>1&&this.host.start(),this.last=performance.now(),this.fpsAcc=0,this.fpsFrames=0,this.perf={acc:0,frames:0,slowFor:0,fastFor:0,warm:0},this.go("title"),requestAnimationFrame(i=>this.loop(i))}get players(){return Math.min(2,Math.max(1,this.settings.players||1))}saveSettings(){pd(this.settings)}applySettings(){this.audio.applyVolumes(),this.saveSettings(),document.getElementById("fps").classList.toggle("hidden",!this.settings.showFps)}maxPixelRatio(){let t=this.settings.quality,e=window.devicePixelRatio||1,n=this.mobile?t==="high"?2:t==="medium"?1.5:1.1:t==="high"?2:t==="medium"?1.5:1;return Math.min(e,n)}applyQuality(){let t=Math.max(.5,this.maxPixelRatio()*this.renderScale);Math.abs(this.renderer.getPixelRatio()-t)>.01&&this.renderer.setPixelRatio(t),this.renderer.shadowMap.enabled=this.settings.quality==="high"}resize(){let t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e),this.previewCam&&(this.previewCam.aspect=t/e,this.previewCam.updateProjectionMatrix());let n=getComputedStyle(document.getElementById("safe-probe")),i=parseFloat(n.paddingLeft)||0,r=parseFloat(n.paddingRight)||0,a=parseFloat(n.paddingTop)||0,o=parseFloat(n.paddingBottom)||0,l=Math.max(200,t-i-r),c=Math.max(200,e-a-o),h=c/t_,f=l/h;f<1100&&(h=l/1100,f=1100);let d=c/h,u=this.overlay;u.style.width=f+"px",u.style.height=d+"px",u.style.transform=`translate(${i}px, ${a}px) scale(${h})`,this.uiScale=h}toast(t,e=""){let n=document.getElementById("toast"),i=document.createElement("div");i.className=e,i.textContent=t,n.appendChild(i),setTimeout(()=>i.remove(),3500)}_bindPadEvents(){this.input.on("connect",t=>{t.remote?this.toast("\u{1F4F1} Celular conectado como controle"):this.toast(`\u{1F3AE} Controle conectado: ${t.id.slice(0,60)}${t.mapping==="standard"?"":" (mapeamento n\xE3o-padr\xE3o \u2014 veja Configurar controle)"}`),this.audio.sfx("menuSelect"),this._padStatus(),this.current&&this.current.onDevices&&this.current.onDevices()}),this.input.on("disconnect",t=>{this.toast(t.remote?"\u26A0 Celular (controle) desconectou":`\u26A0 Controle desconectado: ${t.id.slice(0,50)}`,"bad"),this._padStatus(),this.current&&this.current.onDevices&&this.current.onDevices(),this.state==="race"&&this.race&&!this.race.paused&&this.race.state!=="finished"&&this.pause()}),this.input.on("any",t=>{t.device==="gamepad"&&this.audio.resume()}),this._padStatus()}_padStatus(){let t=document.getElementById("pad-status"),e=this.input.padList().length,n=this.input.remotes.size;t.className=e||n?"ok":"none";let i=[];e&&i.push(`\u{1F3AE} ${e} controle${e>1?"s":""}`),n&&i.push(`\u{1F4F1} ${n} celular${n>1?"es":""}`),t.textContent=i.length?i.join(" \xB7 "):"\u{1F3AE} Nenhum controle \u2014 conecte e pressione um bot\xE3o",!this.input.supported&&!n&&(t.textContent="\u26A0 Navegador sem suporte \xE0 Gamepad API")}_bindAudioUnlock(){let t=()=>{this.audio.resume(),!this.audio.music&&this.audio.running&&this.audio.playMusic("menu"),this._audioHint()};for(let e of["pointerdown","pointerup","touchend","click","keydown"])window.addEventListener(e,t,{passive:!0});setInterval(()=>this._audioHint(),1e3)}_audioHint(){let t=this.audio.running;document.getElementById("audio-hint").classList.toggle("hidden",!!t),t&&!this.audio.music&&this.state==="menu"&&this.audio.playMusic("menu")}_bindLifecycle(){this.wakeLock=null;let t=async()=>{try{"wakeLock"in navigator&&document.visibilityState==="visible"&&!this.wakeLock&&(this.wakeLock=await navigator.wakeLock.request("screen"),this.wakeLock.addEventListener("release",()=>{this.wakeLock=null}))}catch{}};document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"?(t(),this.audio.resume(),this.last=performance.now()):this.state==="race"&&this.race&&!this.race.paused&&this.race.state!=="finished"&&this.pause()});for(let e of["pointerup","keydown"])window.addEventListener(e,t,{passive:!0});this.input.on("any",t),document.addEventListener("gesturestart",e=>e.preventDefault()),document.addEventListener("dblclick",e=>e.preventDefault()),t()}_initRemoteControllers(){this.host=new il({onJoin:(t,e)=>{this.input.setRemote(t,{label:e.name||"Celular",rumble:(n,i)=>this.host.send(t,{t:"vib",ms:i,s:n})}),this._sendControllerState(!0)},onInput:(t,e,n)=>this.input.updateRemoteState(t,e,n),onLeave:t=>this.input.removeRemote(t),onStatus:()=>{this.current&&this.current.onNetStatus&&this.current.onNetStatus()}}),this._ctrlStateT=0}_sendControllerState(t=!1){if(!this.host||!this.host.peers.size)return;let e,n=this.race&&this.race.humans.find(r=>r.human.input.devices.some(a=>a.kind==="remote"));n&&this.state==="race"?e={t:"state",screen:"race",player:n.human.index+1,place:n.place,n:this.race.karts.length,lap:Math.max(1,Math.min(n.lap,this.race.laps)),laps:this.race.laps,item:n.item,rolling:n.rouletteT>0,finished:!!n.finished}:e={t:"state",screen:this.state==="paused"?"pause":"menu",title:this.current&&this.current.title?this.current.title:"",yourTurn:!!(this.current&&this.current.p2Turn)};let i=JSON.stringify(e);if(!(!t&&i===this._lastCtrlSig)){this._lastCtrlSig=i;for(let r of this.host.peers.keys())this.host.send(r,e)}}_buildPreview(){let t=new Wi;t.background=new Ot(1313840),t.fog=new Vi(1313840,20,60),t.add(new Yi(11575551,3154e3,1.4));let e=new Ci(16777215,2.6);e.position.set(5,10,6),t.add(e);let n=new Ci(16722541,2);n.position.set(-6,4,-6),t.add(n);let i=new ht(new Yt(4.2,4.5,.5,48),new ve({color:2760540,metalness:.5,roughness:.3}));i.position.y=-.25,t.add(i);let r=new ht(new _n(4.35,.08,8,64),new fe({color:4120831}));r.rotation.x=Math.PI/2,r.position.y=.02,t.add(r);let a=new ae;t.add(a),this.previewScene=t,this.previewTurn=a,this.previewCam=new Xe(40,window.innerWidth/window.innerHeight,.1,100),this.previewCam.position.set(-.5,3.6,12.5),this.previewCam.lookAt(-.5,.9,0),this.previewVisible=!1,this.preview={show:o=>{this.previewVisible=o},setKart:(o,l)=>{a.clear();let c=qo(dn[o],Jn[l]);c.blob.visible=!0,a.add(c.root)}},a.position.x=2.6,i.position.x=2.6,r.position.x=2.6}go(t,e={}){this.current&&this.current.onLeave&&this.current.onLeave();let i={title:Cd,modes:Id,character:r=>Pd(r,e),track:Dd,champSetup:Nd,settings:r=>Bc(r,e),pauseOptions:r=>Bc(r,{overlay:!0}),controller:r=>Ud(r,e),pause:Fd,results:r=>Od(r,e),champStandings:Bd,records:zd,lobby:r=>kd(r,e)}[t](this,e);this.uiRoot.replaceChildren(i.el),this.current=i,this.currentName=t,this.nav.input=i.input||this.input,this.nav.setRoot(i.el,{onBack:i.onBack,focus:i.focus}),this.state==="menu"&&t!=="character"&&(this.previewVisible=!1),this._sendControllerState()}hideUi(){this.uiRoot.replaceChildren(),this.current=null,this.nav.input=this.input,this.nav.setRoot(null)}startRace(t){this.lastRaceCfg=t,this.endRace(),this.uiRoot.replaceChildren(Object.assign(document.createElement("div"),{className:"screen bg",innerHTML:'<div class="loading">Carregando pista\u2026</div>'})),this.current=null,this.nav.setRoot(null),this.audio.resume(),setTimeout(()=>{this.renderScale=1,this.applyQuality();let e=Kn[t.trackIndex],n=this.settings,i=[{char:n.lastCharacter,body:n.lastBody,input:this.input.players[0]}];this.players>1&&i.push({char:n.p2Character,body:n.p2Body,input:this.input.players[1]}),this.race=new jo({renderer:this.renderer,audio:this.audio,settings:n,trackDef:e,mode:t.mode,difficulty:t.difficulty,level:t.level||0,players:i,rivalChar:t.rival}),this.race.onFinish=r=>this.onRaceFinished(r),this.resize(),this.hud.setup(this.race),this.hud.show(!0),this.hideUi(),this.state="race",document.body.classList.add("racing"),this.renderer.compile(this.race.scene,this.race.camera),this.perf={acc:0,frames:0,slowFor:0,fastFor:0,warm:1.5},this._sendControllerState(!0)},30)}restartRace(){this.lastRaceCfg&&this.startRace(this.lastRaceCfg)}endRace(){this.race&&(this.race.dispose(),this.race=null),this.hud.show(!1),document.body.classList.remove("racing")}quitToMenu(){this.endRace(),this.champ=null,this.state="menu",this.audio.playMusic("menu"),this.go("title")}pause(){!this.race||this.race.paused||(this.race.paused=!0,this.state="paused",this.go("pause"))}resume(){this.race&&(this.race.paused=!1,this.state="race",this.hideUi(),this.input.consumeAll(),this._sendControllerState(!0))}onRaceFinished(t){let e=this.race,n=e.track.def,i=t.filter(o=>o.isPlayer),r=this.records[n.id]||(this.records[n.id]={}),a=!1;for(let o of i)isFinite(o.bestLap)&&(!r.bestLap||o.bestLap<r.bestLap)&&(r.bestLap=o.bestLap,a=!0),!o.estimated&&(!r.bestRace||e.laps>(r.bestRaceLaps||0)||e.laps===r.bestRaceLaps&&o.time<r.bestRace)&&(r.bestRace=o.time,r.bestRaceLaps=e.laps);if(i.some(o=>o.place===1)&&t.length>1&&(r.wins=(r.wins||0)+1),gd(this.records),e.mode==="championship"&&this.champ)for(let o of t){let l=o.isPlayer?"__p"+o.playerIndex:o.character.id,c=this.champ.points[l]||(this.champ.points[l]={name:o.isPlayer?o.character.name:o.name,label:o.label,isPlayer:o.isPlayer,playerIndex:o.playerIndex,color:o.character.color,pts:0});c.pts+=Dr[o.place-1]||0}this.audio.playMusic("results"),this.state="results",this.go("results",{results:t,mode:e.mode,champ:this.champ,trackDef:n,newRecord:a,multi:e.multi})}startChampionship(){this.champ={index:0,points:{},difficulty:this.settings.difficulty,multi:this.players>1},this.startRace({mode:"championship",trackIndex:0,difficulty:this.settings.difficulty,level:0})}nextChampRace(){let t=this.champ;t.index++,this.startRace({mode:"championship",trackIndex:t.index,difficulty:t.difficulty,level:t.index})}loop(t){requestAnimationFrame(n=>this.loop(n));let e=Math.min(.1,Math.max(0,(t-this.last)/1e3));this.last=t,this.frame(e),this.fpsAcc+=e,this.fpsFrames++,this.fpsAcc>.5&&(this.fps=this.fpsFrames/this.fpsAcc,this.settings.showFps&&(document.getElementById("fps").textContent=`${this.fps.toFixed(0)} FPS \xB7 ${this.renderer.getPixelRatio().toFixed(2)}x`),this.fpsAcc=0,this.fpsFrames=0),this._dynamicResolution(e)}_dynamicResolution(t){if(!this.settings.dynamicResolution||!this.race||this.state!=="race")return;let e=this.perf;if(e.warm>0){e.warm-=t;return}if(e.acc+=t,e.frames++,e.acc<1)return;let n=e.frames/e.acc;e.acc=0,e.frames=0,n<50?(e.slowFor++,e.fastFor=0):n>57?(e.fastFor++,e.slowFor=0):(e.slowFor=0,e.fastFor=0);let i=.55;e.slowFor>=2&&this.renderScale>i?(this.renderScale=Math.max(i,this.renderScale-.1),e.slowFor=0,this.applyQuality()):e.fastFor>=4&&this.renderScale<1&&(this.renderScale=Math.min(1,this.renderScale+.05),e.fastFor=0,this.applyQuality())}frame(t){this.input.poll(t);let e=this.input;this.state==="race"&&this.race?e.justPressed("pause")&&this.race.state!=="finished"?(e.consume("pause"),this.pause()):e.justPressed("options")&&this.race.state!=="finished"&&(e.consume("options"),this.pause(),this.go("pauseOptions")):this.state==="paused"&&e.justPressed("pause")&&this.currentName==="pause"&&(e.consume("pause"),this.resume()),this.current&&(this.nav.update(),this.current&&this.current.update&&this.current.update(t)),this.race?(this.race.update(t),(this.state==="race"||this.state==="paused"||this.state==="results")&&this.hud.update(this.race),this.race.render(this.renderer)):this.previewVisible?(this.previewTurn.rotation.y+=t*.6,this.renderer.render(this.previewScene,this.previewCam)):(this.renderer.setClearColor(788512),this.renderer.clear()),this._ctrlStateT-=t,this._ctrlStateT<=0&&(this._ctrlStateT=.2,this._sendControllerState())}};window.addEventListener("DOMContentLoaded",()=>{try{window.__app=new nh}catch(s){console.error(s),document.body.innerHTML=`<div style="color:#fff;padding:40px;font-family:sans-serif"><h2>N\xE3o foi poss\xEDvel iniciar o jogo</h2><p>${s.message}</p><p>Verifique se o navegador suporta WebGL.</p></div>`}});"serviceWorker"in navigator&&location.protocol==="https:"&&window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
