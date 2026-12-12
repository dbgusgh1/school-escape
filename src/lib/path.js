
var OB=[[-18,13.1,-6.3,-5.7],[16.9,18,-6.3,-5.7],[12.75,13.1,-6,-1],[16.9,17.25,-6,-1],[-14.5,-13.5,-4.5,3.5],[-10.5,-9.5,-4.5,3.5],[-6.5,-5.5,-4.5,3.5],[-2.5,-1.5,-4.5,3.5],[5,9,-3.3,-1.7],[5,9,1.7,3.3],[-14.5,-9.5,7.8,9.2]];
function blocked(x,z){if(!(x>=-17.4&&x<=17.4&&z>=-11.5&&z<=11.6))return true;for(var i=0;i<OB.length;i++){var o=OB[i];if(x>o[0]-0.32&&x<o[1]+0.32&&z>o[2]-0.32&&z<o[3]+0.32)return true;}return false;}
function los(x0,z0,x1,z1){var d=Math.hypot(x1-x0,z1-z0),n=Math.ceil(d/0.25);for(var i=1;i<=n;i++){var k=i/n;if(blocked(x0+(x1-x0)*k,z0+(z1-z0)*k))return false;}return true;}
var GS=0.5,GXN=71,GZN=48,FREE=[];
function gx(i){return -17.5+i*GS;}function gz(j){return -11.75+j*GS;}
(function(){for(var j=0;j<GZN;j++)for(var i=0;i<GXN;i++)FREE.push(!blocked(gx(i),gz(j)));})();
function nearCell(x,z){var bi=-1,bd=1e9;if(!(x===x&&z===z))return 35+24*GXN;var ci=Math.round((x+17.5)/GS),cj=Math.round((z+11.75)/GS);
for(var r=0;r<12&&bi<0;r++)for(var j=cj-r;j<=cj+r;j++)for(var i=ci-r;i<=ci+r;i++){if(i<0||j<0||i>=GXN||j>=GZN||!FREE[i+j*GXN])continue;var d=(gx(i)-x)*(gx(i)-x)+(gz(j)-z)*(gz(j)-z);if(d<bd){bd=d;bi=i+j*GXN;}}
return bi<0?35+24*GXN:bi;}
function route(x0,z0,x1,z1){if(blocked(x1,z1)){var c=nearCell(x1,z1);x1=gx(c%GXN);z1=gz(Math.floor(c/GXN));}
if(!blocked(x0,z0)&&los(x0,z0,x1,z1))return [[x1,z1]];
var s=nearCell(x0,z0),e=nearCell(x1,z1),nx=new Int32Array(GXN*GZN).fill(-2),q=[e],h=0;nx[e]=-1;
while(h<q.length&&nx[s]===-2){var c=q[h++],ci=c%GXN,cj=Math.floor(c/GXN);for(var dj=-1;dj<=1;dj++)for(var di=-1;di<=1;di++){if(!di&&!dj)continue;var i=ci+di,j=cj+dj;if(i<0||j<0||i>=GXN||j>=GZN)continue;var n=i+j*GXN;if(!FREE[n]||nx[n]!==-2)continue;if(di&&dj&&(!FREE[ci+di+cj*GXN]||!FREE[ci+(cj+dj)*GXN]))continue;nx[n]=c;q.push(n);}}
if(nx[s]===-2)return [[x1,z1]];var pts=[],c2=s,guard=0;while(c2!==-1&&guard++<4000){pts.push([gx(c2%GXN),gz(Math.floor(c2/GXN))]);c2=nx[c2];}pts.push([x1,z1]);
var out=[],cur=[x0,z0],k=0;if(blocked(x0,z0)){out.push(pts[0]);cur=pts[0];k=1;}
while(k<pts.length){var m=pts.length-1;while(m>k&&!los(cur[0],cur[1],pts[m][0],pts[m][1]))m--;out.push(pts[m]);cur=pts[m];k=m+1;}return out;}
function floorY(x,z){if(z<-6)return 1.5;if(x>13.1&&x<16.9&&z<-1)return 1.5*(-1-z)/5;return 0;}
