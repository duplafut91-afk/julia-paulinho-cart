;u++){let d=c[u],p=c[u+1],v=d.distanceTo(p),m=new O().subVectors(p,d).normalize();for(let[g,M]of[[o,.18],[l,.6]]){let b=new Z(new Ct(M,M,v,5,1,!0),g);b.position.copy(d).addScaledVector(m,v/2),b.quaternion.setFromUnitVectors(f,m),a.add(b)}}return a.userData.mats=[o,l],a}function RM(){let r=new Kt;return r.add(new Z(new Ht(.75,14,10),new Bt({color:16765802}))),r.add(new Z(new Ht(1.15,14,10),new Bt({color:16734720,transparent:!0,opacity:.45,blending:Te,depthWrite:!1}))),r}function AM(){let r=new Kt,t=new Z(new Ht(.95,16,12),ki(1842212,{metalness:.5,roughness:.35}));t.castShadow=!0,r.add(t);let e=new Z(new Ct(.28,.32,.35,10),ki(5592422,{metalness:.7}));e.position.y=.95,r.add(e);let i=new Z(new Ct(.05,.05,.5,5),ki(13149290));i.position.set(.1,1.3,0),i.rotation.z=-.4,r.add(i);let n=new Z(new Ht(.14,8,6),new Bt({color:16769357}));n.position.set(.22,1.55,0),r.add(n);let s=new Z(new Be(.96,.06,6,20),ki(16722541,{emissive:16722541,emissiveIntensity:.4}));return s.rotation.x=Math.PI/2,r.add(s),r.userData.spark=n,r.userData.band=s,r}function CM(){let r=new Kt,t=ki(13204010,{roughness:.5}),e=ki(2792847);for(let i of[-1,1]){let n=new Z(new ht(1.8,.14,.42),t);n.position.set(i*.6,0,-.45),n.rotation.y=i*.75,n.castShadow=!0,r.add(n);let s=new Z(new ht(.3,.16,.44),e);s.position.set(i*1.05,0,-.85),s.rotation.y=i*.75,r.add(s)}return r}function PM(){let r=new Kt,t=new Z(new gi(.45,2.2,4,10).rotateX(Math.PI/2),new Bt({color:15269887}));r.add(t);let e=new Z(new gi(1,3.2,4,10).rotateX(Math.PI/2),new Bt({color:4120831,transparent:!0,opacity:.45,blending:Te,depthWrite:!1}));r.add(e);for(let i=0;i<3;i++){let n=new Z(new Be(1.1,.06,5,20),new Bt({color:10155775,transparent:!0,opacity:.8,blending:Te,depthWrite:!1}));n.position.z=-.8-i*1.1,r.add(n)}return r}function IM(){let r=new Kt,t=new Z(new Be(6,.45,10,48),new Bt({color:448160}));r.add(t);let e=new Z(new Be(6.3,.9,8,48),new Bt({color:4128712,transparent:!0,opacity:.25,blending:Te,depthWrite:!1}));r.add(e);let i=new Z(new ii(5.8,40),new Bt({color:9109472,transparent:!0,opacity:.18,side:me,blending:Te,depthWrite:!1}));return r.add(i),r.userData={ring:t,ring2:e,film:i},r}function F0(){let r=new Kt,t=new Z(new Di(1.6,0),ki(3811874,{emissive:16730624,emissiveIntensity:.8,roughness:.9,flatShading:!0}));return t.castShadow=!0,r.add(t),r.add(new Z(new Ht(2.4,10,8),new Bt({color:16738816,transparent:!0,opacity:.35,blending:Te,depthWrite:!1}))),r.userData.rock=t,r}var DM=new Set(["missile","freezeShot","fireball","energyCannon","boomerang","coconut","bomb"]),LM=new Set(["fireball","coconut","bomb","mine","boomerang","energyCannon"]),Tc=class{constructor(t,e,i,n){this.scene=t,this.track=e,this.fx=i,this.race=n,this.group=new Kt,t.add(this.group),this.boxes=[],this.entities=[],this.lastUse={},this.portals=[],this.enabled=!0;let s=new ht(1.7,1.7,1.7),a=new fe({map:If(),emissive:16777215,emissiveMap:If(),emissiveIntensity:.45,transparent:!0,opacity:.88,roughness:.2}),o=new Bt({color:16777215,transparent:!0,opacity:.6}),l=e.def.itemRows||[],c=Math.max(1,l.length*4);this.boxInst=new Bi(s,a,c),this.coreInst=new Bi(new _n(.45),o,c),this.boxInst.castShadow=!0,this.boxInst.frustumCulled=!1,this.coreInst.frustumCulled=!1,this.group.add(this.boxInst,this.coreInst);for(let h of l){let f=e.frameAt(h);for(let u of[-.6,-.2,.2,.6]){let d=new Ne,p=new Ne;d.add(p);let v=f.x+f.rx*u*e.halfW,m=f.z+f.rz*u*e.halfW;d.position.set(v,1.4,m),this.boxes.push({x:v,z:m,mesh:d,inner:p,respawn:0,phase:Math.random()*6})}}this.boxInst.count=this.coreInst.count=this.boxes.length,this._syncBoxes()}_syncBoxes(){let t=new ie().makeScale(0,0,0);this.boxes.forEach((e,i)=>{if(!e.mesh.visible){this.boxInst.setMatrixAt(i,t),this.coreInst.setMatrixAt(i,t);return}e.mesh.updateMatrixWorld(!0),this.boxInst.setMatrixAt(i,e.inner.matrixWorld),this.coreInst.setMatrixAt(i,e.mesh.matrixWorld)}),this.boxInst.instanceMatrix.needsUpdate=!0,this.coreInst.instanceMatrix.needsUpdate=!0}dispose(){this.scene.remove(this.group)}emit(t,e){this.race.onItemEvent(t,e)}groundHazards(){return this.entities.filter(t=>t.type==="coconut"&&t.onGround||t.type==="mine"||t.type==="tornado"||t.type==="bomb"||t.type==="meteorRock")}incoming(t,e=26){return this.entities.filter(i=>!i.dead&&i.owner!==t&&(i.type==="fireball"||i.type==="energyCannon"||i.type==="boomerang"||i.type==="bomb"||i.type==="coconut")&&Math.hypot(i.x-t.x,i.z-t.z)<e)}isTargeted(t){return this.entities.some(e=>(e.type==="missile"||e.type==="freezeShot")&&e.target===t)}cooldownReady(t){let e=Vt[t]&&Vt[t].cooldown||0;return this.race.time-(this.lastUse[t]??-999)>e}_projectileHit(t,e,i){if(t.ghostT>0||LM.has(e.type)&&t.y-(t.groundY||0)>1.15)return"dodged";if(t.reflectT>0&&DM.has(e.type)&&e.owner&&e.owner!==t&&!e.reflected){e.reflected=!0;let n=e.owner;if(e.owner=t,e.target=n,e.age=0,e.heading!==void 0&&(e.heading=Math.atan2(n.x-e.x,n.z-e.z)),e.vx!==void 0){let s=Math.hypot(e.vx,e.vz)||30,a=Math.atan2(n.x-e.x,n.z-e.z);e.vx=Math.sin(a)*s,e.vz=Math.cos(a)*s}return e.type==="boomerang"&&(e.phase="out",e.dirX=Math.sin(e.heading),e.dirZ=Math.cos(e.heading),e.dist=0,e.hit=new Set([t])),this.fx.ring(t.x,1.2,t.z,16771496,22,9),this.emit("reflect",{kart:t,x:t.x,z:t.z}),"reflected"}return this._hitKart(t,i,e)}update(t,e,i){for(let s of this.boxes){if(s.respawn>0){s.respawn-=t,s.respawn<=0&&(s.mesh.visible=!0,s.mesh.scale.setScalar(.1));continue}s.mesh.scale.x<1&&s.mesh.scale.setScalar(Math.min(1,s.mesh.scale.x+t*3)),s.inner.rotation.x+=t*1.1,s.inner.rotation.y+=t*1.7,s.mesh.position.y=1.4+Math.sin(i*2.5+s.phase)*.25;for(let a of e){if(a.respawnT>0)continue;let o=a.x-s.x,l=a.z-s.z,c=a.magnetT>0&&o*o+l*l<Vt.magnet.boxRange**2&&(!a.item||!a.reserve);if(o*o+l*l<2.6*2.6&&a.y<3.5||c){if(s.respawn=3.5,s.mesh.visible=!1,this.fx.ring(s.x,1.4,s.z,16765503,18,9),this.fx.sparks(s.x,1.4,s.z,16736210,10,10),c)for(let h=0;h<10;h++){let f=h/10;this.fx.glow.emit({x:s.x+(a.x-s.x)*f,y:1.4,z:s.z+(a.z-s.z)*f,vx:0,vy:0,vz:0,life:.3,size:.9,size1:.2,color:16731501})}if(a.rouletteT<=0&&this.enabled&&(!a.item||!a.reserve)&&(a.rollToReserve=!!a.item,a.rouletteT=1.1,this.emit("boxPick",{kart:a})),!c)break}}}this.boxes.length&&this._syncBoxes();let n=e.length;for(let s of e){if(s.rouletteT>0&&(s.rouletteT-=t,s.rouletteT<=0)){let a=n>1?(s.place-1)/(n-1):0,o=this.race.time-(this.lastLightning??-99)>Vt.lightning.cooldown,l=xp(a,this.race.mode,{lightningReady:o,cooldown:c=>this.cooldownReady(c)});l==="lightning"&&(this.lastLightning=this.race.time),Vt[l]&&Vt[l].cooldown&&(this.lastUse[l]=this.race.time),s.rollToReserve&&s.item?(s.reserve=l,s.reserveCount=ks[l].charges||1):(s.item=l,s.itemCount=ks[l].charges||1),s.rollToReserve=!1,this.emit("itemGet",{kart:s,item:l})}s.input.useItem&&s.item&&s.respawnT<=0&&s.itemCool<=0&&this.race.running&&!(s.rouletteT>0&&!s.rollToReserve)&&(s.itemCool=Vt.useCooldown,this.use(s,s.input.throwForward),!s.item&&s.reserve&&(s.item=s.reserve,s.itemCount=s.reserveCount,s.reserve=null,s.reserveCount=0))}for(let s=this.entities.length-1;s>=0;s--){let a=this.entities[s];a.life-=t,this["_update_"+a.type](a,t,e,i),(a.dead||a.life<=0)&&(!a.dead&&(a.type==="missile"||a.type==="energyCannon")&&this._explode(a.x,a.y,a.z,1),!a.dead&&a.type==="bomb"&&this._bombBlast(a),a.type==="meteorRock"&&this._removeObstacle(a),a.type==="tornado"&&!a.dead&&this.fx.ring(a.x,1,a.z,13625599,20,8),this.group.remove(a.mesh),a.mesh.traverse(o=>{o.geometry&&o.geometry.dispose(),o.material&&o.material.dispose&&o.material.dispose()}),this.entities.splice(s,1))}}use(t,e){let i=t.item;t.itemCount=Math.max(0,(t.itemCount||1)-1),t.item=t.itemCount>0?i:null;let n=Math.sin(t.heading),s=Math.cos(t.heading);switch(i){case"tripleMissile":{let a=t.itemCount,o=this._aheadList(t,400),l=o[Math.min(o.length-1,2-a)]||this._targetAhead(t),c=(a-1)*.35,h=B0(),f={type:"missile",owner:t,target:l,x:t.x+n*3-s*c*3,y:t.y+1.2,z:t.z+s*3+n*c*3,heading:t.heading+c*.25,speed:Math.max(56,t.speed+20),life:12,mesh:h,age:0,q:{index:t.q.index},wobble:c,turn:6+Math.random()};this._add(f),this.emit("missile",{kart:t,x:f.x,z:f.z});break}case"fireball":{let a=Vt.fireball,o=1,l={type:"fireball",owner:t,x:t.x+n*3,y:t.y+.9,z:t.z+s*3,vx:n*a.speed*o,vz:s*a.speed*o,bounces:0,life:a.life,mesh:RM(),age:0,q:{index:t.q.index}};this._add(l),this.emit("fireball",{kart:t,x:l.x,z:l.z});break}case"bomb":{let a=AM(),o=e?{type:"bomb",owner:t,x:t.x+n*3,y:t.y+1.6,z:t.z+s*3,vx:n*(t.speed+24),vy:10,vz:s*(t.speed+24),fuse:Vt.bomb.fuse,life:10,mesh:a,age:0,onGround:!1}:{type:"bomb",owner:t,x:t.x-n*3.5,y:t.y+1,z:t.z-s*3.5,vx:-n*5,vy:4,vz:-s*5,fuse:Vt.bomb.fuse,life:10,mesh:a,age:0,onGround:!1};this._add(o),this.emit("throw",{kart:t,x:o.x,z:o.z});break}case"boomerang":{let a={type:"boomerang",owner:t,x:t.x+n*2.5,y:t.y+1.1,z:t.z+s*2.5,heading:t.heading,dirX:n,dirZ:s,dist:0,phase:"out",hit:new Set,life:4.5,mesh:CM(),age:0};this._add(a),this.emit("boomerang",{kart:t,x:a.x,z:a.z});break}case"energyCannon":{let a=this._nearestAhead(t,160),o={type:"energyCannon",owner:t,target:a,x:t.x+n*3,y:t.y+1.1,z:t.z+s*3,heading:t.heading,speed:Vt.energyCannon.speed,life:Vt.energyCannon.life,mesh:PM(),age:0,q:{index:t.q.index}};this._add(o),t.extX-=n*6,t.extZ-=s*6,this.fx.ring(o.x,o.y,o.z,4120831,20,10),this.emit("energyCannon",{kart:t,x:o.x,z:o.z});break}case"globalLightning":this._globalLightning(t);break;case"shockwave":this._shockwave(t);break;case"speedPortal":{let a=this.track,o=(t.t+Vt.speedPortal.ahead/a.length)%1,l=a.frameAt(o),c=IM(),h={type:"portal",owner:t,x:l.x,y:0,z:l.z,tx:l.tx,tz:l.tz,life:Vt.speedPortal.life,mesh:c,age:0,used:new Set,skipPos:!0};c.position.set(l.x,6.2,l.z),c.rotation.y=l.heading,this._add(h),this.emit("portal",{kart:t,x:l.x,z:l.z});break}case"magnet":t.clearGuards(),t.magnetT=Vt.magnet.time,this.emit("magnet",{kart:t});break;case"ghost":t.clearGuards(),t.ghostT=Vt.ghost.time,this.emit("ghost",{kart:t});break;case"reflector":t.clearGuards(),t.reflectT=Vt.reflector.time,this.emit("reflector",{kart:t});break;case"meteors":{this.lastUse.meteors=this.race.time,this._add({type:"meteorStorm",owner:t,x:t.x,y:0,z:t.z,life:Vt.meteors.time,next:0,mesh:new Kt,age:0}),this.emit("meteors",{kart:t});break}case"superTurbo":t.giveBoost(Vt.superTurbo.boost,"super"),this.emit("superTurbo",{kart:t});break;case"speedMult":t.speedMultT=Vt.speedMult.time,this.emit("speedMult",{kart:t});break;case"forcefield":t.clearGuards(),t.forceT=Vt.forcefield.time,this.emit("forcefield",{kart:t});break;case"lightning":this._lightning(t);break;case"freeze":{let a=this._nearestAhead(t,Vt.freeze.range),o={type:"freezeShot",owner:t,target:a,x:t.x+n*3,y:t.y+1.2,z:t.z+s*3,heading:t.heading,speed:Math.max(75,t.speed+30),life:3,mesh:EM(),age:0,q:{index:t.q.index}};this._add(o),this.emit("freezeShot",{kart:t,x:o.x,z:o.z});break}case"tornado":{let a=!e,o={type:"tornado",owner:t,x:t.x+n*(a?-6:6),y:0,z:t.z+s*(a?-6:6),dir:a?-1:1,launch:a?0:1.1,life:Vt.tornado.life,mesh:SM(),age:0,q:{index:t.q.index},phase:Math.random()*6,hitT:new Map};this._add(o),this.emit("tornado",{kart:t,x:o.x,z:o.z});break}case"teleport":this._teleport(t);break;case"missile":{let a=this._targetAhead(t),o=B0(),l={type:"missile",owner:t,target:a,x:t.x+n*3,y:t.y+1.2,z:t.z+s*3,heading:t.heading,speed:Math.max(58,t.speed+22),life:12,mesh:o,age:0,q:{index:t.q.index}};this._add(l),this.emit("missile",{kart:t,x:l.x,z:l.z});break}case"coconut":{let a=TM(),o;e?o={type:"coconut",owner:t,x:t.x+n*3,y:t.y+1.5,z:t.z+s*3,vx:n*(t.speed+22),vy:9,vz:s*(t.speed+22),onGround:!1,life:50,mesh:a,age:0}:o={type:"coconut",owner:t,x:t.x-n*3.2,y:t.y+1,z:t.z-s*3.2,vx:-n*4,vy:3,vz:-s*4,onGround:!1,life:50,mesh:a,age:0},this._add(o),this.emit("throw",{kart:t,x:o.x,z:o.z});break}case"mine":{let a=wM(),o={type:"mine",owner:t,x:t.x-n*3.5,y:t.y+.5,z:t.z-s*3.5,vy:2,armT:.9,life:Vt.mine.life,mesh:a,r:Vt.mine.radius,age:0};this._add(o),this.emit("drop",{kart:t,x:o.x,z:o.z});break}case"nitro":t.giveBoost(Vt.nitro.boost,"nitro"),this.emit("nitro",{kart:t});break;case"hyper":t.hyperT=Vt.hyper.time,t.speed=Math.max(t.speed,t.stats.maxSpeed*1.2),t.spinT>0&&(t.spinT=0),this.emit("hyper",{kart:t});break;case"shield":t.shieldT=Vt.shield.time,this.emit("shield",{kart:t});break;default:break}}_aheadList(t,e){let i=this.track;return this.race.karts.filter(n=>n!==t&&!n.finished&&n.respawnT<=0&&n.progress>t.progress&&(n.progress-t.progress)*i.length<e).sort((n,s)=>n.progress-s.progress)}_nearestAhead(t,e){let i=this._aheadList(t,e);if(i.length)return i[0];let n=Math.sin(t.heading),s=Math.cos(t.heading),a=null,o=e;for(let l of this.race.karts){if(l===t||l.finished)continue;let c=l.x-t.x,h=l.z-t.z,f=c*n+h*s,u=Math.hypot(c,h);f>0&&u<o&&(o=u,a=l)}return a}_lightning(t){let e=Vt.lightning,i=this._aheadList(t,e.range).slice(0,e.maxTargets);i.length||(i=this.race.karts.filter(n=>n!==t&&!n.finished&&n.respawnT<=0).sort((n,s)=>Math.hypot(n.x-t.x,n.z-t.z)-Math.hypot(s.x-t.x,s.z-t.z)).slice(0,2)),this.lastLightning=this.race.time;for(let n of i){let s=U0(n.x+(Math.random()-.5)*8,n.y+60,n.z+(Math.random()-.5)*8,n.x,n.y+1,n.z);this._add({type:"bolt",x:n.x,y:0,z:n.z,life:.45,mesh:s,age:0,dead:!1,skipPos:!0}),this.fx.ring(n.x,.6,n.z,10147839,24,12),this.fx.sparks(n.x,n.y+1,n.z,16774816,18,12),this._hitKart(n,"zap",{owner:t,type:"lightning"})}this.emit("lightning",{kart:t,targets:i})}_teleport(t){let e=this.track,i=Vt.teleport,n=t.x,s=t.z,a=(t.t+i.dist/e.length)%1;for(let c=0;c<20&&e.isGap(a,10);c++)a=(a+6/e.length)%1;let o=e.frameAt(a),l=Math.max(-.5,Math.min(.5,(t.q.lateral||0)/e.halfW))*e.halfW;t.x=o.x+o.rx*l,t.z=o.z+o.rz*l,t.heading=o.heading,t.lateral=0,t.yawRate=0,t.extX=0,t.extZ=0,t.y=Math.max(t.y,.6),t.vy=2,t.grounded=!1,t.q.index=o.index,t.invulnT=Math.max(t.invulnT,i.invuln),t.speed=Math.max(t.speed,t.stats.maxSpeed*.8);for(let[c,h]of[[n,s],[t.x,t.z]]){this.fx.ring(c,1,h,13724671,30,10);for(let f=0;f<24;f++)this.fx.glow.emit({x:c+(Math.random()-.5)*3,y:Math.random()*4,z:h+(Math.random()-.5)*3,vx:0,vy:4+Math.random()*6,vz:0,life:.6,size:1,size1:.1,color:15780095,color1:9054975})}this.emit("teleport",{kart:t,fromX:n,fromZ:s})}_add(t){t.skipPos||t.mesh.position.set(t.x,t.y,t.z),this.group.add(t.mesh),this.entities.push(t)}_targetAhead(t){let e=[...this.race.karts].sort((n,s)=>n.place-s.place),i=e.indexOf(t);for(let n=i-1;n>=0;n--)if(!e[n].finished)return e[n];return null}_explode(t,e,i,n){this.fx.explosion(t,e,i,n),this.emit("explosion",{x:t,z:i})}_hitKart(t,e,i){let n=t.hit(e);return n==="blocked"?this.emit("blocked",{kart:t}):n==="hit"&&this.emit("hitKart",{kart:t,kind:e,by:i.owner,item:i.type}),n}_update_missile(t,e,i){let n=this.track;t.age+=e,n.contact(t.x,t.z,t.q,t.q.index);let s,a,o=t.target&&!t.target.finished&&t.target.respawnT<=0?t.target:null,l=o?Math.hypot(o.x-t.x,o.z-t.z):1/0;if(o&&l<28)s=o.x,a=o.z;else{let u=(t.q.index+Math.round(14/n.segLen))%n.n,d=0;o&&(d=oe(o.q.lateral||0,-n.halfW*.6,n.halfW*.6)),s=n.px[u]-n.tz[u]*d,a=n.pz[u]+n.tx[u]*d}let c=Math.atan2(s-t.x,a-t.z)+(t.wobble?Math.sin(t.age*3+t.wobble*4)*.15*Math.min(1,l/30):0),h=Sn(c-t.heading),f=(t.turn||7)*(l<10?.7:1);t.heading+=oe(h,-f*e,f*e),t.x+=Math.sin(t.heading)*t.speed*e,t.z+=Math.cos(t.heading)*t.speed*e,t.y=1.2+Math.max(0,t.q.ground||0),t.mesh.position.set(t.x,t.y,t.z),t.mesh.rotation.set(0,t.heading,Math.sin(t.age*10)*.3),this.fx.glow.emit({x:t.x-Math.sin(t.heading)*1.2,y:t.y,z:t.z-Math.cos(t.heading)*1.2,vx:0,vy:.5,vz:0,life:.3,size:1.3,size1:.2,color:16773280,color1:16727296}),this.fx.smoke.emit({x:t.x-Math.sin(t.heading)*1.4,y:t.y,z:t.z-Math.cos(t.heading)*1.4,vx:Math.random()-.5,vy:.6,vz:Math.random()-.5,life:1.1,size:.9,size1:3.2,color:13619151,color1:9079434,alpha:.55,alpha1:0,drag:1});for(let u of i)if(!(u===t.owner&&t.age<1)&&!(u.respawnT>0)&&Math.hypot(u.x-t.x,u.z-t.z)<2.6&&Math.abs(u.y+1-t.y)<3){let d=this._projectileHit(u,t,"launch");if(d==="dodged"||d==="reflected")continue;this._explode(t.x,t.y,t.z,1),t.dead=!0;return}for(let u of this.entities)if(!(u===t||u.dead||u.type!=="coconut"&&u.type!=="mine")&&Math.hypot(u.x-t.x,u.z-t.z)<2.2){u.dead=!0,this._explode(t.x,t.y,t.z,1),t.dead=!0;return}}_update_coconut(t,e,i,n){if(t.age+=e,t.onGround)t.mesh.rotation.y+=e*.5;else{t.vy-=30*e,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e;let s=this.track.contact(t.x,t.z,t.q||(t.q={}),t.q.index??-1);if(s.wallExcess>0&&(t.x+=s.wallNx*s.wallExcess,t.z+=s.wallNz*s.wallExcess,t.vx*=-.3,t.vz*=-.3),t.y<=s.ground+.85){if(s.hazard){this.fx.splash(t.x,-1,t.z,s.hazard==="lava"?16738816:12578815,15),t.dead=!0;return}Math.abs(t.vy)>6&&Math.hypot(t.vx,t.vz)>10?(t.vy=-t.vy*.45,t.vx*=.7,t.vz*=.7,t.y=s.ground+.85,this.emit("bounce",{x:t.x,z:t.z})):(t.onGround=!0,t.y=s.ground+.85)}t.mesh.rotation.x+=e*10}t.mesh.position.set(t.x,t.y,t.z);for(let s of i)if(!(s===t.owner&&t.age<.6)&&!(s.respawnT>0)&&Math.hypot(s.x-t.x,s.z-t.z)<pi+.85&&Math.abs(s.y-t.y+.85)<2.2){let a=this._projectileHit(s,t,"spin");if(a==="dodged"||a==="reflected")continue;this.fx.sparks(t.x,t.y,t.z,13010498,14,10),t.dead=!0;return}}_update_bolt(t,e){let i=Math.max(0,t.life/.45);for(let n of t.mesh.userData.mats)n.opacity=i*(Math.random()<.3?.4:1)}_update_freezeShot(t,e,i,n){let s=this.track;t.age+=e,s.contact(t.x,t.z,t.q,t.q.index);let a=t.target&&!t.target.finished&&t.target.respawnT<=0?t.target:null,o,l;if(a&&Math.hypot(a.x-t.x,a.z-t.z)<40)o=a.x,l=a.z;else{let h=(t.q.index+Math.round(14/s.segLen))%s.n;o=s.px[h],l=s.pz[h]}let c=Sn(Math.atan2(o-t.x,l-t.z)-t.heading);t.heading+=oe(c,-9*e,9*e),t.x+=Math.sin(t.heading)*t.speed*e,t.z+=Math.cos(t.heading)*t.speed*e,t.y=1.2+Math.max(0,t.q.ground||0)+Math.sin(t.age*12)*.15,t.mesh.position.set(t.x,t.y,t.z),t.mesh.rotation.set(0,t.heading,t.age*8),this.fx.glow.emit({x:t.x,y:t.y,z:t.z,vx:(Math.random()-.5)*2,vy:(Math.random()-.5)*2,vz:(Math.random()-.5)*2,life:.4,size:1.1,size1:.1,color:15268607,color1:6281471});for(let h of i)if(!(h===t.owner&&t.age<.6)&&!(h.respawnT>0)&&Math.hypot(h.x-t.x,h.z-t.z)<2.4&&Math.abs(h.y+1-t.y)<3){if(this._projectileHit(h,t,"freeze")==="reflected")continue;this.fx.splash(t.x,t.y,t.z,15268607,30),this.emit("freezeHit",{kart:h,x:t.x,z:t.z}),t.dead=!0;return}}_update_tornado(t,e,i,n){let s=this.track;t.age+=e,s.contact(t.x,t.z,t.q,t.q.index);let a=t.launch>0?42:Vt.tornado.speed;t.launch>0&&(t.launch-=e);let o=(t.q.index+t.dir*Math.round(6/s.segLen)+s.n)%s.n,l=Math.sin(n*.9+t.phase)*.55*s.halfW,c=s.px[o]-s.tz[o]*l,h=s.pz[o]+s.tx[o]*l,f=c-t.x,u=h-t.z,d=Math.hypot(f,u)||1;t.x+=f/d*a*e,t.z+=u/d*a*e,t.q.wallExcess>0&&(t.x+=t.q.wallNx*t.q.wallExcess,t.z+=t.q.wallNz*t.q.wallExcess);let p=Math.min(1,t.age*3)*Math.min(1,t.life*2);if(t.mesh.position.set(t.x,Math.max(0,t.q.ground||0),t.z),t.mesh.scale.set(p,p,p),t.mesh.userData.layers.forEach((m,g)=>{m.rotation.y+=e*(6+g*3)*(g%2?-1:1)}),Math.random()<.7){let m=Math.random()*Math.PI*2,g=1+Math.random()*3,M=Math.random()*8;this.fx.smoke.emit({x:t.x+Math.cos(m)*g,y:M,z:t.z+Math.sin(m)*g,vx:-Math.sin(m)*9,vy:3+Math.random()*3,vz:Math.cos(m)*9,life:.6,size:1+Math.random(),size1:2.5,color:this.race.karts[0]&&this.race.karts[0]._dustColor||13152906,alpha:.5,alpha1:0,drag:1})}let v=Vt.tornado.radius;for(let m of i){if(m.respawnT>0||m.y>6||m===t.owner&&t.age<1.5)continue;let g=Math.hypot(m.x-t.x,m.z-t.z);if(g<v+pi*.6){let M=t.hitT.get(m)||-9;n-M>2.5&&(t.hitT.set(m,n),this._hitKart(m,"tornado",t))}else if(g<v*2.6){let M=(t.x-m.x)/g,b=(t.z-m.z)/g,T=(1-g/(v*2.6))*14*e;m.extX+=(M*.4-b)*T*3,m.extZ+=(b*.4+M)*T*3}}}_update_mine(t,e,i,n){if(t.age+=e,t.y>.75&&(t.vy-=30*e,t.y=Math.max(.75,t.y+t.vy*e)),t.mesh.position.set(t.x,t.y,t.z),t.mesh.rotation.y+=e,t.armT>0){t.armT-=e,t.armT<=0&&this.emit("mineArm",{x:t.x,z:t.z}),t.mesh.userData.light.visible=!0;return}t.mesh.userData.light.visible=Math.floor(n*4)%2===0;for(let s of i)if(!(s.respawnT>0)&&Math.hypot(s.x-t.x,s.z-t.z)<t.r&&s.y<3){if(s.ghostT>0||s.y-(s.groundY||0)>1.15)continue;this._explode(t.x,t.y,t.z,1.3),this.fx.ring(t.x,.5,t.z,11766015,40,18);for(let a of i)Math.hypot(a.x-t.x,a.z-t.z)<t.r+1.5&&this._hitKart(a,"launch",t);t.dead=!0;return}}_globalLightning(t){this.lastUse.globalLightning=this.race.time;let e=this.race.karts.filter(s=>s!==t&&s.respawnT<=0&&!s.finished),i=[],n=[];for(let s of e){let a=U0(s.x+(Math.random()-.5)*10,s.y+80,s.z+(Math.random()-.5)*10,s.x,s.y+1,s.z);this._add({type:"bolt",x:s.x,y:0,z:s.z,life:.6,mesh:a,age:0,skipPos:!0}),this.fx.ring(s.x,.6,s.z,16773994,26,12),this.fx.sparks(s.x,s.y+1,s.z,16777215,16,12),this.fx.groundRing(s.x,(s.groundY||0)+.1,s.z,16773994,6,.5);let o=s.hit("global");o==="hit"?(i.push(s),this.emit("hitKart",{kart:s,kind:"global",by:t,item:"globalLightning"})):o==="blocked"&&(n.push(s),this.emit("blocked",{kart:s}))}this.emit("globalLightning",{kart:t,hit:i,blocked:n})}_shockwave(t){let e=Vt.shockwave;this.fx.groundRing(t.x,(t.groundY||0)+.12,t.z,11766015,e.radius,.45),this.fx.ring(t.x,1,t.z,14072063,40,26);for(let i of this.race.karts){if(i===t||i.respawnT>0||i.ghostT>0)continue;let n=i.x-t.x,s=i.z-t.z,a=Math.hypot(n,s);if(a>e.radius||Math.abs(i.y-t.y)>4)continue;let o=n/(a||1),l=s/(a||1),c=1-a/e.radius;i.extX+=o*e.push*(.4+c),i.extZ+=l*e.push*(.4+c),a<e.hitRadius&&this._hitKart(i,"shock",{owner:t,type:"shockwave"})}this.emit("shockwave",{kart:t,x:t.x,z:t.z})}_bombBlast(t){let e=Vt.bomb;this.fx.explosion(t.x,t.y,t.z,1.6),this.fx.groundRing(t.x,.12,t.z,16752704,e.radius*1.3,.45),this.emit("explosion",{x:t.x,z:t.z,big:!0});for(let i of this.race.karts){if(i.respawnT>0)continue;let n=Math.hypot(i.x-t.x,i.z-t.z);n>e.radius||i.y>t.y+5||i.ghostT>0||this._hitKart(i,n<e.launchRadius?"launch":"spin",t)}}_removeObstacle(t){let e=this.race.obstacles,i=e.indexOf(t.obstacle);i>=0&&e.splice(i,1)}_update_fireball(t,e,i){let n=this.track;t.age+=e,t.x+=t.vx*e,t.z+=t.vz*e;let s=n.contact(t.x,t.z,t.q,t.q.index??-1),a=!1,o=0,l=0;s.wallExcess>0&&(o=s.wallNx,l=s.wallNz,t.x+=o*s.wallExcess,t.z+=l*s.wallExcess,a=!0);for(let c of this.race.obstacles){let h=t.x-c.x,f=t.z-c.z,u=Math.hypot(h,f);if(u<c.r+.8){o=h/u,l=f/u,a=!0;break}}if(a){if(t.bounces>=Vt.fireball.bounces){this.fx.explosion(t.x,t.y,t.z,.5),this.emit("fireHit",{x:t.x,z:t.z}),t.dead=!0;return}let c=t.vx*o+t.vz*l;t.vx-=2*c*o,t.vz-=2*c*l,t.bounces++,this.fx.sparks(t.x,t.y,t.z,16752704,12,10),this.emit("bounce",{x:t.x,z:t.z})}if(s.hazard&&t.y<1){t.dead=!0;return}t.y=.9+Math.max(0,s.ground)+Math.abs(Math.sin(t.age*9))*.5,t.mesh.position.set(t.x,t.y,t.z),t.mesh.children[1].scale.setScalar(1+Math.sin(t.age*30)*.15);for(let c=0;c<2;c++)this.fx.glow.emit({x:t.x,y:t.y,z:t.z,vx:(Math.random()-.5)*3,vy:1+Math.random()*2,vz:(Math.random()-.5)*3,life:.35,size:1.6,size1:.3,color:16765056,color1:16722432});Math.random()<.4&&this.fx.dust(t.x,t.y,t.z,3813424,1,.8);for(let c of i)if(!(c===t.owner&&t.age<.5)&&!(c.respawnT>0)&&Math.hypot(c.x-t.x,c.z-t.z)<pi+.9&&Math.abs(c.y+.5-t.y)<2.5){let h=this._projectileHit(c,t,"burn");if(h==="dodged"||h==="reflected")continue;this.fx.explosion(t.x,t.y,t.z,.6),this.emit("fireHit",{x:t.x,z:t.z}),t.dead=!0;return}}_update_bomb(t,e,i,n){if(t.age+=e,t.fuse-=e,!t.onGround){t.vy-=30*e,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e;let o=this.track.contact(t.x,t.z,t.q||(t.q={}),t.q.index??-1);if(o.wallExcess>0&&(t.x+=o.wallNx*o.wallExcess,t.z+=o.wallNz*o.wallExcess,t.vx*=-.3,t.vz*=-.3),t.y<=o.ground+.95){if(o.hazard){this.fx.splash(t.x,-1,t.z,o.hazard==="lava"?16738816:12578815,15),t.dead=!0;return}Math.abs(t.vy)>6?(t.vy=-t.vy*.35,t.vx*=.6,t.vz*=.6,t.y=o.ground+.95,this.emit("bounce",{x:t.x,z:t.z})):(t.onGround=!0,t.y=o.ground+.95)}t.mesh.rotation.x+=e*6}t.mesh.position.set(t.x,t.y,t.z);let s=t.fuse<.8?14:t.fuse<1.6?7:3,a=Math.floor(n*s)%2===0;if(t.mesh.userData.band.material.emissiveIntensity=a?1.6:.2,t.mesh.scale.setScalar(1+(t.fuse<.8&&a?.12:0)),Math.random()<.7){let o=t.mesh.userData.spark;this.fx.sparks(t.x+.22,t.y+.6,t.z,16769357,1,3),o.visible=a}if(a&&!t.beeped?(t.beeped=!0,this.emit("bombTick",{x:t.x,z:t.z})):a||(t.beeped=!1),t.fuse<=0){this._bombBlast(t),t.dead=!0;return}for(let o of i)if(!(o===t.owner&&t.age<.8)&&!(o.respawnT>0)&&Math.hypot(o.x-t.x,o.z-t.z)<pi+1&&Math.abs(o.y-t.y+.9)<2.2){if(o.ghostT>0||o.y-(o.groundY||0)>1.15)continue;this._bombBlast(t),t.dead=!0;return}}_update_boomerang(t,e,i){let n=Vt.boomerang;t.age+=e;let s=t.owner;if(t.phase==="out"){t.x+=t.dirX*n.speed*e,t.z+=t.dirZ*n.speed*e,t.dist+=n.speed*e;let a=this.track.contact(t.x,t.z,t.q||(t.q={}),t.q.index??-1);(t.dist>n.range||a.wallExcess>1)&&(t.phase="back")}else{let a=s.x-t.x,o=s.z-t.z,l=Math.hypot(a,o),c=n.speed*1.1+Math.max(0,s.speed);if(t.x+=a/(l||1)*c*e,t.z+=o/(l||1)*c*e,l<2.5||t.age>4){this.fx.ring(t.x,1.1,t.z,13204010,12,5),this.emit("boomerangBack",{kart:s,x:t.x,z:t.z}),t.dead=!0;return}}t.y=1.1+Math.max(0,t.q&&t.q.ground||0),t.mesh.position.set(t.x,t.y,t.z),t.mesh.rotation.y+=e*22,Math.random()<.5&&this.fx.glow.emit({x:t.x,y:t.y,z:t.z,vx:0,vy:0,vz:0,life:.25,size:.9,size1:.1,color:16765578});for(let a of i)if(!(a===s||t.hit.has(a)||a.respawnT>0)){if(t.hit.size>=n.maxHits)break;if(Math.hypot(a.x-t.x,a.z-t.z)<pi+1.2&&Math.abs(a.y+1-t.y)<2.2){t.hit.add(a);let o=this._projectileHit(a,t,"spin");if(o==="reflected")return;o==="hit"&&this.fx.sparks(a.x,a.y+1,a.z,16765578,12,8)}}}_update_energyCannon(t,e,i){t.age+=e;let n=t.target&&t.target.respawnT<=0?t.target:null;if(n){let a=Math.atan2(n.x-t.x,n.z-t.z),o=Sn(a-t.heading);Math.abs(o)<.5&&(t.heading+=oe(o,-1.6*e,1.6*e))}t.x+=Math.sin(t.heading)*t.speed*e,t.z+=Math.cos(t.heading)*t.speed*e;let s=this.track.contact(t.x,t.z,t.q,t.q.index);t.y=1.1+Math.max(0,s.ground),t.mesh.position.set(t.x,t.y,t.z),t.mesh.rotation.set(0,t.heading,t.age*20);for(let a=0;a<3;a++)this.fx.glow.emit({x:t.x-Math.sin(t.heading)*a*1.5,y:t.y,z:t.z-Math.cos(t.heading)*a*1.5,vx:(Math.random()-.5)*2,vy:(Math.random()-.5)*2,vz:(Math.random()-.5)*2,life:.3,size:1.5,size1:.2,color:15269887,color1:2788095});if(s.wallExcess>.5){this._energyBlast(t);return}for(let a of i)if(!(a===t.owner&&t.age<.4)&&!(a.respawnT>0)&&Math.hypot(a.x-t.x,a.z-t.z)<2.8&&Math.abs(a.y+1-t.y)<2.6){let o=this._projectileHit(a,t,"launch");if(o==="dodged"||o==="reflected")continue;this._energyBlast(t);return}}_energyBlast(t){this.fx.explosion(t.x,t.y,t.z,1.2,4120831),this.fx.groundRing(t.x,.12,t.z,4120831,9,.4),this.emit("energyBlast",{x:t.x,z:t.z}),t.dead=!0}_update_portal(t,e,i,n){t.age+=e;let s=t.mesh.userData,a=Math.min(1,t.age*3)*Math.min(1,t.life*2);if(t.mesh.scale.setScalar(Math.max(.01,a)),s.film.material.opacity=.12+Math.sin(n*6)*.06,s.ring2.rotation.z+=e*2,Math.random()<.6){let o=Math.random()*Math.PI*2;this.fx.glow.emit({x:t.x+Math.cos(o)*6*-t.tz,y:6.2+Math.sin(o)*6,z:t.z+Math.cos(o)*6*t.tx,vx:t.tx*6,vy:0,vz:t.tz*6,life:.5,size:1,size1:.2,color:9109472})}for(let o of i){if(t.used.has(o)||o.respawnT>0)continue;let l=o.x-t.x,c=o.z-t.z,h=l*t.tx+c*t.tz,f=l*-t.tz+c*t.tx;Math.abs(h)<2.2&&Math.abs(f)<6.2&&o.y<8&&(t.used.add(o),o.giveBoost(Vt.speedPortal.boost,"portal"),this.fx.ring(o.x,1,o.z,448160,24,10),this.emit("portalPass",{kart:o,x:o.x,z:o.z}))}}_update_meteorStorm(t,e,i){let n=Vt.meteors,s=this.track;if(t.next-=e,t.next>0)return;t.next=n.every*(.6+Math.random()*.8);let a=t.owner,o=this._aheadList(a,260),l;if(o.length&&Math.random()<.55){let m=o[Math.floor(Math.random()*o.length)];l=m.t+m.speed*1.4/s.length}else l=a.t+(30+Math.random()*220)/s.length;if(l=(l%1+1)%1,s.isGap(l,6))return;let c=s.frameAt(l),h=(Math.random()-.5)*1.5*s.halfW,f=c.x+c.rx*h,u=c.z+c.rz*h,d=new Z(new Mn(3.4,4.4,24).rotateX(-Math.PI/2),new Bt({color:16727296,transparent:!0,opacity:.6,depthWrite:!1}));d.position.set(f,.13,u);let p=F0();p.add(d),d.position.set(0,0,0);let v={type:"meteor",owner:a,x:f,y:0,z:u,tx:f,tz:u,t:0,dur:1.4,life:3,mesh:p,ring:d,age:0,skipPos:!0,sx:f+40+Math.random()*20,sz:u-30};p.position.set(v.sx,90,v.sz),this.group.add(d),d.position.set(f,.13,u),v.ringMesh=d,this._add(v),this.emit("meteorFall",{x:f,z:u})}_update_meteor(t,e,i,n){t.t+=e;let s=Math.min(1,t.t/t.dur),a=t.mesh;a.position.set(t.sx+(t.tx-t.sx)*s,90*(1-s)+1.4,t.sz+(t.tz-t.sz)*s),a.userData.rock.rotation.x+=e*6,t.ringMesh.material.opacity=.3+.5*Math.abs(Math.sin(n*12)),t.ringMesh.scale.setScalar(1.3-s*.3);for(let c=0;c<2;c++)this.fx.glow.emit({x:a.position.x,y:a.position.y,z:a.position.z,vx:(Math.random()-.5)*2,vy:2,vz:(Math.random()-.5)*2,life:.5,size:2.4,size1:.4,color:16760928,color1:16719872});if(Math.random()<.25&&this.fx.smoke.emit({x:a.position.x,y:a.position.y,z:a.position.z,vx:0,vy:1,vz:0,life:.9,size:1.2,size1:3,color:8022624,alpha:.3,alpha1:0}),s<1)return;this.group.remove(t.ringMesh),t.ringMesh.geometry.dispose(),t.ringMesh.material.dispose(),this.fx.explosion(t.tx,.5,t.tz,1.1),this.fx.groundRing(t.tx,.12,t.tz,16738816,8,.4),this.emit("explosion",{x:t.tx,z:t.tz});for(let c of i)c.respawnT<=0&&c.y<3&&Math.hypot(c.x-t.tx,c.z-t.tz)<4.5&&this._hitKart(c,"launch",t);let o=F0();o.children[1].visible=!1,o.scale.set(1.3,.8,1.3);let l={x:t.tx,z:t.tz,r:2.1,type:"meteor"};this.race.obstacles.push(l),this._add({type:"meteorRock",x:t.tx,y:.6,z:t.tz,r:2.1,life:Vt.meteors.obstacleLife,mesh:o,age:0,obstacle:l}),t.dead=!0}_update_meteorRock(t,e){t.age+=e,Math.random()<.3&&this.fx.smoke.emit({x:t.x+(Math.random()-.5),y:1.2,z:t.z+(Math.random()-.5),vx:0,vy:1.5,vz:0,life:1.5,size:1,size1:3,color:5592405,alpha:.4,alpha1:0}),t.life<1&&(t.mesh.scale.y=.8*t.life)}_update_meteorStormDummy(){}};var zM=`
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
varying vec4 vColor;
void main() {
  vColor = aColor;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = aSize * uScale / max(0.1, -mv.z);
  gl_Position = projectionMatrix * mv;
}`,NM=`
varying vec4 vColor;
uniform float uSoft;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  if (d > 0.5) discard;
  float a = smoothstep(0.5, 0.5 - uSoft, d);
  gl_FragColor = vec4(vColor.rgb, vColor.a * a);
}`,wc=class{constructor(t=2e3,e=!0){this.max=t,this.pos=new Float32Array(t*3),this.size=new Float32Array(t),this.color=new Float32Array(t*4),this.p=[];for(let n=0;n<t;n++)this.p.push({alive:!1});this.free=[];for(let n=t-1;n>=0;n--)this.free.push(n);let i=new Me;this.posAttr=new Ve(this.pos,3).setUsage(Tn),this.sizeAttr=new Ve(this.size,1).setUsage(Tn),this.colAttr=new Ve(this.color,4).setUsage(Tn),i.setAttribute("position",this.posAttr),i.setAttribute("aSize",this.sizeAttr),i.setAttribute("aColor",this.colAttr),i.boundingSphere=new on(new O,1e6),this.material=new Le({vertexShader:zM,fragmentShader:NM,uniforms:{uScale:{value:500},uSoft:{value:e?.5:.25}},transparent:!0,depthWrite:!1,blending:e?Te:hs}),this.points=new ss(i,this.material),this.points.frustumCulled=!1,this.points.renderOrder=5,this._c0=new Nt,this._c1=new Nt}emit(t){if(!this.free.length)return;let e=this.free.pop(),i=this.p[e];i.alive=!0,i.x=t.x,i.y=t.y,i.z=t.z,i.vx=t.vx||0,i.vy=t.vy||0,i.vz=t.vz||0,i.life=i.maxLife=t.life||.6,i.s0=t.size??1,i.s1=t.size1??i.s0,this._c0.set(t.color??16777215),this._c1.set(t.color1??t.color??16777215),i.r0=this._c0.r,i.g0=this._c0.g,i.b0=this._c0.b,i.r1=this._c1.r,i.g1=this._c1.g,i.b1=this._c1.b,i.a0=t.alpha??1,i.a1=t.alpha1??0,i.grav=t.gravity||0,i.drag=t.drag||0}burst(t,e){for(let i=0;i<t;i++)this.emit(e(i))}update(t,e,i){this.material.uniforms.uScale.value=i/(2*Math.tan(e.fov*Math.PI/360));for(let n=0;n<this.max;n++){let s=this.p[n];if(!s.alive){this.size[n]=0,this.color[n*4+3]=0;continue}if(s.life-=t,s.life<=0){s.alive=!1,this.free.push(n),this.size[n]=0,this.color[n*4+3]=0;continue}if(s.vy-=s.grav*t,s.drag){let o=Math.exp(-s.drag*t);s.vx*=o,s.vy*=o,s.vz*=o}s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t;let a=1-s.life/s.maxLife;this.pos[n*3]=s.x,this.pos[n*3+1]=s.y,this.pos[n*3+2]=s.z,this.size[n]=s.s0+(s.s1-s.s0)*a,this.color[n*4]=s.r0+(s.r1-s.r0)*a,this.color[n*4+1]=s.g0+(s.g1-s.g0)*a,this.color[n*4+2]=s.b0+(s.b1-s.b0)*a,this.color[n*4+3]=s.a0+(s.a1-s.a0)*a}this.posAttr.needsUpdate=!0,this.sizeAttr.needsUpdate=!0,this.colAttr.needsUpdate=!0}clear(){for(let t=0;t<this.max;t++)this.p[t].alive&&(this.p[t].alive=!1,this.free.push(t))}},Ec=class{constructor(t,e){let i=e==="low"?.4:e==="medium"?.65:1;this.glow=new wc(Math.floor(2500*i),!0),this.smoke=new wc(Math.floor(1800*i),!1),t.add(this.glow.points),t.add(this.smoke.points),this.quality=e,this.scene=t,this.rings=[];let n=new Mn(.82,1,48).rotateX(-Math.PI/2);for(let s=0;s<10;s++){let a=new Z(n,new Bt({color:16777215,transparent:!0,opacity:0,blending:Te,depthWrite:!1,side:me}));a.visible=!1,a.renderOrder=6,a.frustumCulled=!1,t.add(a),this.rings.push({m:a,t:0,dur:1,r:1})}this.light=null,e!=="low"&&(this.light=new va(16755285,0,45,1.6),this.light.position.set(0,-100,0),t.add(this.light),this.lightT=0,this.lightMax=0)}update(t,e,i){this.glow.update(t,e,i),this.smoke.update(t,e,i);for(let n of this.rings){if(!n.m.visible)continue;n.t+=t;let s=n.t/n.dur;if(s>=1){n.m.visible=!1;continue}let a=1-Math.pow(1-s,3);n.m.scale.setScalar(.3+a*n.r),n.m.material.opacity=(1-s)*n.a}this.light&&this.lightT>0&&(this.lightT-=t,this.light.intensity=Math.max(0,this.lightT/this.lightDur)**2*this.lightMax,this.lightT<=0&&(this.light.intensity=0))}setView(t,e){let i=e/(2*Math.tan(t.fov*Math.PI/360));this.glow.material.uniforms.uScale.value=i,this.smoke.material.uniforms.uScale.value=i}clear(){this.glow.clear(),this.smoke.clear()}groundRing(t,e,i,n,s=6,a=.5,o=.9){let l=this.rings.find(c=>!c.m.visible);l||(l=this.rings.reduce((c,h)=>c.t/c.dur>h.t/h.dur?c:h)),l.m.visible=!0,l.t=0,l.dur=a,l.r=s,l.a=o,l.m.position.set(t,e,i),l.m.material.color.set(n)}flash(t,e,i,n=16755285,s=60,a=.35){this.light&&(this.lightT>0&&this.lightMax>s||(this.light.position.set(t,e+2,i),this.light.color.set(n),this.lightMax=s,this.lightT=a,this.lightDur=a))}explosion(t,e,i,n=1,s=null){let a=s??16769162,o=s||16727296;this.glow.emit({x:t,y:e+1,z:i,life:.22,size:9*n,size1:3*n,color:16777215,color1:a,alpha:1,alpha1:0}),this.glow.burst(Math.floor(50*n),()=>{let l=Math.random()*Math.PI*2,c=Math.random()*Math.PI-Math.PI/2,h=(8+Math.random()*16)*n;return{x:t,y:e+1,z:i,vx:Math.cos(l)*Math.cos(c)*h,vy:Math.abs(Math.sin(c))*h+3,vz:Math.sin(l)*Math.cos(c)*h,life:.5+Math.random()*.5,size:2.5*n,size1:.5,color:a,color1:o,alpha:1,alpha1:0,gravity:12,drag:2}}),this.glow.burst(Math.floor(14*n),()=>({x:t,y:e+1,z:i,vx:(Math.random()-.5)*26*n,vy:8+Math.random()*12,vz:(Math.random()-.5)*26*n,life:.9,size:.5,size1:.3,color:16765056,color1:16728064,gravity:30})),this.smoke.burst(Math.floor(18*n),l=>({x:t+(Math.random()-.5)*3*n,y:e+1+l%3,z:i+(Math.random()-.5)*3*n,vx:(Math.random()-.5)*6,vy:3+Math.random()*6,vz:(Math.random()-.5)*6,life:.9+Math.random()*.9,size:2.4*n,size1:6.5*n,color:l%4===0?8020048:5921370,color1:3815994,alpha:.5,alpha1:0,drag:1.4})),this.groundRing(t,Math.max(.1,e-.8),i,s??16752704,7*n,.45),this.flash(t,e,i,s??16752704,70*n,.4)}sparks(t,e,i,n,s=3,a=4){for(let o=0;o<s;o++)this.glow.emit({x:t,y:e,z:i,vx:(Math.random()-.5)*a,vy:2+Math.random()*4,vz:(Math.random()-.5)*a,life:.25+Math.random()*.2,size:.7,size1:.1,color:n,color1:n,alpha:1,alpha1:0,gravity:18})}dust(t,e,i,n=13152906,s=1,a=1){for(let o=0;o<s;o++)this.smoke.emit({x:t+(Math.random()-.5),y:e+.3,z:i+(Math.random()-.5),vx:(Math.random()-.5)*2,vy:1+Math.random()*1.5,vz:(Math.random()-.5)*2,life:.6+Math.random()*.4,size:1.2*a,size1:3.2*a,color:n,alpha:.45,alpha1:0,drag:2})}ring(t,e,i,n,s=30,a=14){for(let o=0;o<s;o++){let l=o/s*Math.PI*2;this.glow.emit({x:t,y:e,z:i,vx:Math.cos(l)*a,vy:.5,vz:Math.sin(l)*a,life:.45,size:1.6,size1:.3,color:n,alpha:1,alpha1:0,drag:3})}}tireSmoke(t,e,i,n=1){this.smoke.emit({x:t+(Math.random()-.5)*.6,y:e+.25,z:i+(Math.random()-.5)*.6,vx:(Math.random()-.5)*1.5,vy:.8+Math.random()*1.2,vz:(Math.random()-.5)*1.5,life:.6+Math.random()*.4,size:.9*n,size1:2.6*n,color:15263980,color1:13619158,alpha:.26,alpha1:0,drag:1.8})}surface(t,e,i,n,s,a,o){switch(t){case"dust":this.smoke.emit({x:e,y:i+.3,z:n,vx:s+(Math.random()-.5)*2,vy:1+Math.random()*1.5,vz:a+(Math.random()-.5)*2,life:.7+Math.random()*.5,size:1.3,size1:4,color:o||11569754,alpha:.45,alpha1:0,drag:2});break;case"sand":this.smoke.emit({x:e,y:i+.3,z:n,vx:s+(Math.random()-.5)*3,vy:1.5+Math.random()*2,vz:a+(Math.random()-.5)*3,life:.8,size:1.4,size1:4.6,color:15126424,alpha:.5,alpha1:0,drag:1.8}),Math.random()<.5&&this.smoke.emit({x:e,y:i+.2,z:n,vx:s*1.5,vy:3+Math.random()*2,vz:a*1.5,life:.5,size:.4,size1:.3,color:14203e3,alpha:.9,alpha1:0,gravity:18});break;case"grass":this.smoke.emit({x:e,y:i+.2,z:n,vx:s+(Math.random()-.5)*3,vy:2+Math.random()*3,vz:a+(Math.random()-.5)*3,life:.6,size:.45,size1:.35,color:Math.random()<.5?5020202:8018480,alpha:1,alpha1:0,gravity:16});break;case"snow":this.smoke.emit({x:e,y:i+.3,z:n,vx:s+(Math.random()-.5)*3,vy:2+Math.random()*2.5,vz:a+(Math.random()-.5)*3,life:.9,size:1.1,size1:3.4,color:16777215,alpha:.75,alpha1:0,drag:1.4,gravity:3});break;case"ice":Math.random()<.3&&this.glow.emit({x:e,y:i+.15,z:n,vx:s*.5+(Math.random()-.5)*2,vy:1+Math.random()*2,vz:a*.5+(Math.random()-.5)*2,life:.35,size:.35,size1:.1,color:15268607,gravity:10});break;case"splash":for(let l=0;l<2;l++)this.smoke.emit({x:e,y:i+.2,z:n,vx:s*.6+(Math.random()-.5)*5,vy:3+Math.random()*4,vz:a*.6+(Math.random()-.5)*5,life:.55,size:.7,size1:1.4,color:14218495,alpha:.8,alpha1:0,gravity:22});break;default:break}}splash(t,e,i,n=12578815,s=40){this.smoke.burst(s,()=>({x:t,y:e,z:i,vx:(Math.random()-.5)*10,vy:6+Math.random()*10,vz:(Math.random()-.5)*10,life:.8+Math.random()*.5,size:1.2,size1:.4,color:n,alpha:.9,alpha1:0,gravity:22}))}};var vs=22,Sc=class{constructor(t,e){this.scene=t,this.enabled=e!=="low",this.list=new Map}_make(t){let e=new Float32Array(vs*2*3),i=new Float32Array(vs*2),n=[];for(let l=0;l<vs-1;l++){let c=l*2;n.push(c,c+1,c+2,c+1,c+3,c+2)}let s=new Me;s.setAttribute("position",new Ve(e,3).setUsage(Tn)),s.setAttribute("alpha",new Ve(i,1).setUsage(Tn)),s.setIndex(n);let a=new Le({transparent:!0,depthWrite:!1,blending:Te,side:me,uniforms:{color:{value:new Nt(t)}},vertexShader:"attribute float alpha; varying float vA; void main(){ vA = alpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 color; varying float vA; void main(){ gl_FragColor = vec4(color * vA, vA); }"}),o=new Z(s,a);return o.frustumCulled=!1,o.renderOrder=6,this.scene.add(o),{mesh:o,pts:[],color:a.uniforms.color.value,active:!1}}update(t,e,i){if(!this.enabled)return;let n=this.list.get(t),s=t.boosting&&!t.falling&&t.respawnT<=0;if(!n){if(!s)return;n=this._make(16752704),this.list.set(t,n)}let a=t.hyperT>0?8388564:t.boostKind==="super"?16734746:t.boostKind==="mini"?6998271:16756800;if(n.color.setHex(a),s){i.set(0,.45,-1.6).applyMatrix4(t.object.matrixWorld);let c=Math.sin(t.heading),h=Math.cos(t.heading);n.pts.unshift({x:i.x,y:i.y,z:i.z,rx:-h,rz:c,life:1}),n.pts.length>vs&&(n.pts.length=vs)}for(let c of n.pts)c.life-=e*3.2;for(;n.pts.length&&n.pts[n.pts.length-1].life<=0;)n.pts.pop();if(n.mesh.visible=n.pts.length>1,!n.mesh.visible)return;let o=n.mesh.geometry.attributes.position,l=n.mesh.geometry.attributes.alpha;for(let c=0;c<vs;c++){let h=n.pts[Math.min(c,n.pts.length-1)],f=.55*Math.max(0,h.life)*(1-c/vs);o.setXYZ(c*2,h.x+h.rx*f,h.y,h.z+h.rz*f),o.setXYZ(c*2+1,h.x-h.rx*f,h.y,h.z-h.rz*f);let u=c<n.pts.length?Math.max(0,h.life)*(1-c/vs)*.85:0;l.setX(c*2,u),l.setX(c*2+1,u)}o.needsUpdate=!0,l.needsUpdate=!0}dispose(){for(let t of this.list.values())this.scene.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose();this.list.clear()}};var Rc=class{constructor(t,e){if(this.max=e==="low"?0:e==="medium"?500:1100,this.enabled=this.max>0,!this.enabled)return;let i=new De(1,1).rotateX(-Math.PI/2),n=new Bt({color:1118484,transparent:!0,opacity:.38,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3});this.mesh=new Bi(i,n,this.max),this.mesh.instanceMatrix.setUsage(Tn),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,t.add(this.mesh),this.i=0,this.last=new Map,this.d=new Ne,this.tmp=new O}update(t){if(!this.enabled)return;let e=t.grounded&&t.respawnT<=0&&(t.surface==="road"||t.surface==="puddle"||t.surface==="ice")&&Math.abs(t.speed)>8&&(t.drifting||t.slip>.22||t.input.brake>.6&&t.speed>14||t.wheelslip>.3),i=t.model,n=this.last.get(t);if(!e){n&&this.last.delete(t);return}let s=i.rearWheels.map(a=>this.tmp.copy(a).applyMatrix4(t.object.matrixWorld).clone());if(!n){this.last.set(t,s);return}for(let a=0;a<2;a++){let o=n[a],l=s[a],c=l.x-o.x,h=l.z-o.z,f=Math.hypot(c,h);if(!(f<.6)){if(f>6){n[a]=l;continue}this.d.position.set((o.x+l.x)/2,(t.groundY||0)+.065,(o.z+l.z)/2),this.d.rotation.set(0,Math.atan2(c,h),0),this.d.scale.set(.42,1,f+.05),this.d.updateMatrix(),this.mesh.setMatrixAt(this.i,this.d.matrix),this.i=(this.i+1)%this.max,this.mesh.count=Math.min(this.max,this.mesh.count+1),n[a]=l,this.mesh.instanceMatrix.needsUpdate=!0}}}};var Cn={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Ni=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},BM=new zs(-1,1,1,-1,0,1),qf=class extends Me{constructor(){super(),this.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Jt([0,2,0,0,2,0],2))}},UM=new qf,Pn=class{constructor(t){this._mesh=new Z(UM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,BM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Cr=class extends Ni{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Le?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Li.clone(t.uniforms),this.material=new Le({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Pn(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ja=class extends Ni{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let n=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}},Ac=class extends Ni{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Cc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new gt);this._width=i.width,this._height=i.height,e=new Xe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Je}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Cr(Cn),this.copyPass.material.blending=di,this.timer=new _a}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let n=0,s=this.passes.length;n<s;n++){let a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ja!==void 0&&(a instanceof ja?i=!0:a instanceof Ac&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new gt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Pc=class extends Ni{constructor(t,e,i=null,n=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Nt}render(t,e,i){let n=t.autoClear;t.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=n}};var O0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Nt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Pr=class r extends Ni{constructor(t,e=1,i,n){super(),this.strength=e,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new gt(t.x,t.y):new gt(256,256),this.clearColor=new Nt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Xe(s,a,{type:Je,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new Xe(s,a,{type:Je,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new Xe(s,a,{type:Je,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),s=Math.round(s/2),a=Math.round(a/2)}let o=O0;this.highPassUniforms=Li.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Le({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new gt(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Li.clone(Cn.uniforms),this.blendMaterial=new Le({uniforms:this.copyUniforms,vertexShader:Cn.vertexShader,fragmentShader:Cn.fragmentShader,premultipliedAlpha:!0,blending:Te,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Nt,this._oldClearAlpha=1,this._basic=new Bt,this._fsQuad=new Pn(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new gt(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let n=[],s=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;n.push((a*o+(a+1)*l)/c),s.push(c)}return new Le({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new gt(.5,.5)},direction:{value:new gt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:n},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Le({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Pr.BlurDirectionX=new gt(1,0);Pr.BlurDirectionY=new gt(0,1);var Qa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Ic=class extends Ni{constructor(){super(),this.isOutputPass=!0,this.uniforms=Li.clone(Qa.uniforms),this.material=new gr({name:Qa.name,uniforms:this.uniforms,vertexShader:Qa.vertexShader,fragmentShader:Qa.fragmentShader}),this._fsQuad=new Pn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ge.getTransfer(this._outputColorSpace)===Ae&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ta?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===wa?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ea?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Bs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ra?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Aa?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Sa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var to={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new gt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ie},cameraProjectionMatrixInverse:{value:new ie},cameraWorldMatrix:{value:new ie},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new O(-1,-1,-1)},sceneBoxMax:{value:new O(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},eo={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Dc={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function H0(r=5){let t=Math.floor(r)%2===0?Math.floor(r)+1:Math.floor(r),e=FM(t),i=e.length,n=new Uint8Array(i*4);for(let a=0;a<i;++a){let o=e[a],l=2*Math.PI*o/i,c=new O(Math.cos(l),Math.sin(l),0).normalize();n[a*4]=(c.x*.5+.5)*255,n[a*4+1]=(c.y*.5+.5)*255,n[a*4+2]=127,n[a*4+3]=255}let s=new On(n,t,t);return s.wrapS=je,s.wrapT=je,s.needsUpdate=!0,s}function FM(r){let t=Math.floor(r)%2===0?Math.floor(r)+1:Math.floor(r),e=t*t,i=Array(e).fill(0),n=Math.floor(t/2),s=t-1;for(let a=1;a<=e;){if(n===-1&&s===t?(s=t-2,n=0):(s===t&&(s=0),n<0&&(n=t-1)),i[n*t+s]!==0){s-=2,n++;continue}else i[n*t+s]=a++;s++,n--}return i}var io={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Xf(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new gt},cameraProjectionMatrixInverse:{value:new ie},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Xf(r,t,e){let i=OM(r,t,e),n="vec3[SAMPLES](";for(let s=0;s<r;s++){let a=i[s];n+=`vec3(${a.x}, ${a.y}, ${a.z})${s<r-1?",":")"}`}return n}function OM(r,t,e){let i=[];for(let n=0;n<r;n++){let s=2*Math.PI*t*n/r,a=Math.pow(n/(r-1),e);i.push(new O(Math.cos(s),Math.sin(s),a))}return i}var Lc=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let i,n,s,a=.5*(Math.sqrt(3)-1),o=(t+e)*a,l=Math.floor(t+o),c=Math.floor(e+o),h=(3-Math.sqrt(3))/6,f=(l+c)*h,u=l-f,d=c-f,p=t-u,v=e-d,m,g;p>v?(m=1,g=0):(m=0,g=1);let M=p-m+h,b=v-g+h,T=p-1+2*h,w=v-1+2*h,y=l&255,x=c&255,_=this.perm[y+this.perm[x]]%12,E=this.perm[y+m+this.perm[x+g]]%12,S=this.perm[y+1+this.perm[x+1]]%12,R=.5-p*p-v*v;R<0?i=0:(R*=R,i=R*R*this._dot(this.grad3[_],p,v));let C=.5-M*M-b*b;C<0?n=0:(C*=C,n=C*C*this._dot(this.grad3[E],M,b));let D=.5-T*T-w*w;return D<0?s=0:(D*=D,s=D*D*this._dot(this.grad3[S],T,w)),70*(i+n+s)}noise3d(t,e,i){let n,s,a,o,c=(t+e+i)*.3333333333333333,h=Math.floor(t+c),f=Math.floor(e+c),u=Math.floor(i+c),d=1/6,p=(h+f+u)*d,v=h-p,m=f-p,g=u-p,M=t-v,b=e-m,T=i-g,w,y,x,_,E,S;M>=b?b>=T?(w=1,y=0,x=0,_=1,E=1,S=0):M>=T?(w=1,y=0,x=0,_=1,E=0,S=1):(w=0,y=0,x=1,_=1,E=0,S=1):b<T?(w=0,y=0,x=1,_=0,E=1,S=1):M<T?(w=0,y=1,x=0,_=0,E=1,S=1):(w=0,y=1,x=0,_=1,E=1,S=0);let R=M-w+d,C=b-y+d,D=T-x+d,A=M-_+2*d,z=b-E+2*d,U=T-S+2*d,F=M-1+3*d,$=b-1+3*d,B=T-1+3*d,L=h&255,q=f&255,ot=u&255,et=this.perm[L+this.perm[q+this.perm[ot]]]%12,J=this.perm[L+w+this.perm[q+y+this.perm[ot+x]]]%12,k=this.perm[L+_+this.perm[q+E+this.perm[ot+S]]]%12,Y=this.perm[L+1+this.perm[q+1+this.perm[ot+1]]]%12,V=.6-M*M-b*b-T*T;V<0?n=0:(V*=V,n=V*V*this._dot3(this.grad3[et],M,b,T));let X=.6-R*R-C*C-D*D;X<0?s=0:(X*=X,s=X*X*this._dot3(this.grad3[J],R,C,D));let K=.6-A*A-z*z-U*U;K<0?a=0:(K*=K,a=K*K*this._dot3(this.grad3[k],A,z,U));let xt=.6-F*F-$*$-B*B;return xt<0?o=0:(xt*=xt,o=xt*xt*this._dot3(this.grad3[Y],F,$,B)),32*(n+s+a+o)}noise4d(t,e,i,n){let s=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,f,u,d,p,v=(t+e+i+n)*l,m=Math.floor(t+v),g=Math.floor(e+v),M=Math.floor(i+v),b=Math.floor(n+v),T=(m+g+M+b)*c,w=m-T,y=g-T,x=M-T,_=b-T,E=t-w,S=e-y,R=i-x,C=n-_,D=E>S?32:0,A=E>R?16:0,z=S>R?8:0,U=E>C?4:0,F=S>C?2:0,$=R>C?1:0,B=D+A+z+U+F+$,L=a[B][0]>=3?1:0,q=a[B][1]>=3?1:0,ot=a[B][2]>=3?1:0,et=a[B][3]>=3?1:0,J=a[B][0]>=2?1:0,k=a[B][1]>=2?1:0,Y=a[B][2]>=2?1:0,V=a[B][3]>=2?1:0,X=a[B][0]>=1?1:0,K=a[B][1]>=1?1:0,xt=a[B][2]>=1?1:0,vt=a[B][3]>=1?1:0,Mt=E-L+c,kt=S-q+c,st=R-ot+c,lt=C-et+c,yt=E-J+2*c,Pt=S-k+2*c,At=R-Y+2*c,te=C-V+2*c,Gt=E-X+3*c,re=S-K+3*c,ae=R-xt+3*c,ve=C-vt+3*c,W=E-1+4*c,We=S-1+4*c,he=R-1+4*c,Pe=C-1+4*c,St=m&255,Ue=g&255,$t=M&255,Qt=b&255,N=o[St+o[Ue+o[$t+o[Qt]]]]%32,P=o[St+L+o[Ue+q+o[$t+ot+o[Qt+et]]]]%32,j=o[St+J+o[Ue+k+o[$t+Y+o[Qt+V]]]]%32,_t=o[St+X+o[Ue+K+o[$t+xt+o[Qt+vt]]]]%32,dt=o[St+1+o[Ue+1+o[$t+1+o[Qt+1]]]]%32,Tt=.6-E*E-S*S-R*R-C*C;Tt<0?h=0:(Tt*=Tt,h=Tt*Tt*this._dot4(s[N],E,S,R,C));let Rt=.6-Mt*Mt-kt*kt-st*st-lt*lt;Rt<0?f=0:(Rt*=Rt,f=Rt*Rt*this._dot4(s[P],Mt,kt,st,lt));let rt=.6-yt*yt-Pt*Pt-At*At-te*te;rt<0?u=0:(rt*=rt,u=rt*rt*this._dot4(s[j],yt,Pt,At,te));let ct=.6-Gt*Gt-re*re-ae*ae-ve*ve;ct<0?d=0:(ct*=ct,d=ct*ct*this._dot4(s[_t],Gt,re,ae,ve));let wt=.6-W*W-We*We-he*he-Pe*Pe;return wt<0?p=0:(wt*=wt,p=wt*wt*this._dot4(s[dt],W,We,he,Pe)),27*(h+f+u+d+p)}_dot(t,e,i){return t[0]*e+t[1]*i}_dot3(t,e,i,n){return t[0]*e+t[1]*i+t[2]*n}_dot4(t,e,i,n,s){return t[0]*e+t[1]*i+t[2]*n+t[3]*s}};var Ir=class r extends Ni{constructor(t,e,i=512,n=512,s,a,o){super(),this.width=i,this.height=n,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=H0(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Xe(this.width,this.height,{type:Je,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Le({defines:Object.assign({},to.defines),uniforms:Li.clone(to.uniforms),vertexShader:to.vertexShader,fragmentShader:to.fragmentShader,blending:di,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new da,this.normalMaterial.blending=di,this.pdMaterial=new Le({defines:Object.assign({},io.defines),uniforms:Li.clone(io.uniforms),vertexShader:io.vertexShader,fragmentShader:io.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Le({defines:Object.assign({},eo.defines),uniforms:Li.clone(eo.uniforms),vertexShader:eo.vertexShader,fragmentShader:eo.fragmentShader,blending:di}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Le({uniforms:Li.clone(Cn.uniforms),vertexShader:Cn.vertexShader,fragmentShader:Cn.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:ba,blendDst:Ns,blendEquation:ji,blendSrcAlpha:Ma,blendDstAlpha:Ns,blendEquationAlpha:ji}),this.blendMaterial=new Le({uniforms:Li.clone(Dc.uniforms),vertexShader:Dc.vertexShader,fragmentShader:Dc.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:ul,blendSrc:ba,blendDst:Ns,blendEquation:ji,blendSrcAlpha:Ma,blendDstAlpha:Ns,blendEquationAlpha:ji}),this._fsQuad=new Pn(null),this._originalClearColor=new Nt,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget&&this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){if(t!==void 0)this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let n=new cn;n.format=fn,n.type=Vn,this.normalRenderTarget=new Xe(this.width,this.height,{minFilter:Qe,magFilter:Qe,type:Je,depthTexture:n})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let i=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Xf(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case r.OUTPUT.Off:break;case r.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=di,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case r.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=di,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case r.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=di,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case r.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case r.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=di,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case r.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=di,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,i,n,s){t.getClearColor(this._originalClearColor);let a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,n!=null&&(t.setClearColor(n),t.setClearAlpha(s||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=o,t.setClearColor(this._originalClearColor),t.setClearAlpha(a)}_renderOverride(t,e,i,n,s){t.getClearColor(this._originalClearColor);let a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,n=e.clearColor||n,s=e.clearAlpha||s,n!=null&&(t.setClearColor(n),t.setClearAlpha(s||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=o,t.setClearColor(this._originalClearColor),t.setClearAlpha(a)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,e.push(i))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new Lc,i=t*t*4,n=new Uint8Array(i);for(let a=0;a<t;a++)for(let o=0;o<t;o++){let l=a,c=o;n[(a*t+o)*4]=(e.noise(l,c)*.5+.5)*255,n[(a*t+o)*4+1]=(e.noise(l+t,c)*.5+.5)*255,n[(a*t+o)*4+2]=(e.noise(l,c+t)*.5+.5)*255,n[(a*t+o)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}let s=new On(n,t,t,Xi,Ti);return s.wrapS=je,s.wrapT=je,s.needsUpdate=!0,s}};Ir.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var HM={uniforms:{tDiffuse:{value:null},saturation:{value:1.12},contrast:{value:1.06},tint:{value:new Nt(1,1,1)},lift:{value:new Nt(0,0,0)},vignette:{value:.28},speed:{value:0},distort:{value:0},time:{value:0},flash:{value:0},flashColor:{value:new Nt(1,1,1)},darken:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float saturation, contrast, vignette, speed, distort, time, flash, darken;
    uniform vec3 tint, lift, flashColor; varying vec2 vUv;
    void main() {
      vec2 uv = vUv;
      vec2 c = uv - 0.5;
      float r = length(c);
      if (distort > 0.001) {
        uv += c * sin(r * 28.0 - time * 14.0) * 0.012 * distort;
      }
      vec3 col;
      if (distort > 0.001) {
        vec2 o = c * 0.012 * distort;
        col = vec3(texture2D(tDiffuse, uv + o).r, texture2D(tDiffuse, uv).g, texture2D(tDiffuse, uv - o).b);
      } else col = texture2D(tDiffuse, uv).rgb;
      // borr\xE3o de movimento radial (s\xF3 nas bordas, centro n\xEDtido)
      if (speed > 0.01) {
        float m = smoothstep(0.18, 0.62, r) * speed;
        vec3 acc = col;
        for (int i = 1; i <= 5; i++) acc += texture2D(tDiffuse, uv - c * float(i) * 0.012 * m).rgb;
        col = acc / 6.0;
      }
      col = col * tint + lift;
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(l), col, saturation);
      col = (col - 0.5) * contrast + 0.5;
      col *= 1.0 - vignette * smoothstep(0.35, 0.85, r);
      col *= 1.0 - darken * 0.55;
      col = mix(col, flashColor, clamp(flash, 0.0, 1.0) * 0.75);
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }`},kM={tropical:{tint:[1.02,1,.97],sat:1.15},island:{tint:[1.04,1,.95],sat:1.15},urban:{tint:[.98,.97,1.04],sat:1.12},metro:{tint:[1,.96,1.06],sat:1.18,lift:[.01,0,.025]},volcano:{tint:[1.05,.98,.94],sat:1.1},forest:{tint:[.99,1.02,.97],sat:1.12},desert:{tint:[1.05,1,.92],sat:1.08},ice:{tint:[.96,1,1.05],sat:1.05}};function k0(r,t,e){let i=r.post||"auto";return i!=="auto"?i:r.quality==="low"?"off":r.quality==="medium"||e&&t?"light":"full"}var zc=class{constructor(t,e,i,n,s){this.renderer=t,this.scene=e,this.mode=i,this.views=[],this.grade=kM[n]||{},this.night=s,this.enabled=i!=="off"&&t.capabilities.isWebGL2}_make(t){let e=this.renderer,i=this.mode==="full"?4:2,n=new Xe(16,16,{type:Je,samples:i}),s=new Cc(e,n);s.setPixelRatio(e.getPixelRatio());let a=new Pc(this.scene,t);s.addPass(a);let o=null;this.mode==="full"&&(o=new Ir(this.scene,t,16,16),o.output=Ir.OUTPUT.Default,o.blendIntensity=.85,o.updateGtaoMaterial({radius:.6,distanceExponent:1.5,thickness:1,scale:1,samples:12}),o.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12}),s.addPass(o));let l=new Pr(new gt(16,16),this.night?.55:.28,.45,this.night?.75:1.6);s.addPass(l),s.addPass(new Ic);let c=new Cr(HM),h=this.grade;return h.tint&&c.uniforms.tint.value.setRGB(...h.tint),h.lift&&c.uniforms.lift.value.setRGB(...h.lift),c.uniforms.saturation.value=h.sat||1.12,s.addPass(c),{comp:s,rp:a,ao:o,bloom:l,grade:c,w:0,h:0,pr:0}}render(t,e,i,n={}){let s=this.views[t];s||(s=this.views[t]=this._make(e));let a=this.renderer,o=a.getPixelRatio();(s.w!==i.w||s.h!==i.h||s.pr!==o)&&(s.w=i.w,s.h=i.h,s.pr=o,s.comp.setPixelRatio(o),s.comp.setSize(i.w,i.h),s.ao&&s.ao.setSize(Math.floor(i.w*o*.5),Math.floor(i.h*o*.5))),s.rp.camera=e,s.ao&&(s.ao.camera=e);let l=s.grade.uniforms;l.speed.value=n.speed||0,l.distort.value=n.distort||0,l.time.value=n.time||0,l.flash.value=n.flash||0,n.flashColor!==void 0&&l.flashColor.value.setHex(n.flashColor),l.darken.value=n.darken||0,a.setViewport(i.x,i.y,i.w,i.h),a.setScissor(i.x,i.y,i.w,i.h),a.setScissorTest(!0),s.comp.render()}dispose(){for(let t of this.views){t.comp.renderTarget1.dispose(),t.comp.renderTarget2.dispose();for(let e of t.comp.passes)e.dispose&&e.dispose()}this.views=[]}};var Nc=class{constructor(t,e){this.camera=t,this.settings=e,this.pos=new O,this.look=new O,this.shakeT=0,this.shakeMag=0,this.fov=70,this.mode="chase",this.orbitA=0,this.initialized=!1,this.camHeading=0}shake(t=.5,e=.3){this.shakeMag=Math.max(this.shakeMag,t),this.shakeT=Math.max(this.shakeT,e)}snap(t){this.initialized=!1,this.update(.016,t,{})}update(t,e,{lookBack:i=!1,intro:n=0,introCenter:s=null,finished:a=!1}={}){let o=this.camera;if(n>0&&s){let x=n*.9+.6,_=26+n*10;o.position.set(s.x+Math.sin(x+s.h)*_,8+n*4,s.z+Math.cos(x+s.h)*_),o.lookAt(s.x,2,s.z),o.fov=60*(this.fovScale||1),o.updateProjectionMatrix(),this.initialized=!1;return}let l=7.2*this.settings.cameraDistance,c=e.speed;this.initialized||(this.camHeading=e.heading);let f=e.heading-e.driftVisual*.5-this.camHeading;for(;f>Math.PI;)f-=Math.PI*2;for(;f<-Math.PI;)f+=Math.PI*2;this.camHeading+=f*(1-Math.exp(-(e.spinT>0?2:7)*t));let u=Math.sin(this.camHeading),d=Math.cos(this.camHeading),p,v,m,g,M,b;if(a)this.orbitA+=t*.35,p=e.x+Math.sin(this.orbitA+e.heading)*9,v=e.y+3.2,m=e.z+Math.cos(this.orbitA+e.heading)*9,g=e.x,M=e.y+1.2,b=e.z;else if(i)p=e.x+u*(l*.9),v=e.y+3,m=e.z+d*(l*.9),g=e.x-u*12,M=e.y+1.2,b=e.z-d*12;else{let x=l+oe(c,0,50)*.04;p=e.x-u*x,v=e.y*.85+3.1*this.settings.cameraDistance,m=e.z-d*x,g=e.x+u*5,M=e.y+1.4,b=e.z+d*5}if(!this.initialized||i!==this._lastLookBack?(this.pos.set(p,v,m),this.look.set(g,M,b),this.initialized=!0):(this.pos.x=ri(this.pos.x,p,14,t),this.pos.z=ri(this.pos.z,m,14,t),this.pos.y=ri(this.pos.y,v,6,t),this.look.x=ri(this.look.x,g,18,t),this.look.z=ri(this.look.z,b,18,t),this.look.y=ri(this.look.y,M,8,t)),this._lastLookBack=i,o.position.copy(this.pos),this.shakeT>0){this.shakeT-=t;let x=this.shakeMag*Math.max(0,this.shakeT)*3;o.position.x+=(Math.random()-.5)*x,o.position.y+=(Math.random()-.5)*x,o.position.z+=(Math.random()-.5)*x,this.shakeT<=0&&(this.shakeMag=0)}o.lookAt(this.look);let w=66+oe(Math.abs(c)/e.stats.maxSpeed,0,1.5)*10+(e.boosting?8:0);this.fov=ri(this.fov,w,4,t);let y=this.fov*(this.fovScale||1);Math.abs(o.fov-y)>.01&&(o.fov=y,o.updateProjectionMatrix())}};var Dr=1/120,G0=3,V0=3,W0=45,GM=[16765503,4120831],VM={tropical:14732437,volcano:5915712,urban:10132132,forest:9071162,desert:14729354,ice:16777215,island:15127194,metro:9079460};function WM(r,t){let e=r.shadows||"auto";if(e!=="auto")return e;let i=r.quality;return i==="low"?"off":i==="medium"?t?"off":"low":"high"}var qM=()=>new Promise(r=>typeof requestAnimationFrame<"u"?requestAnimationFrame(()=>r()):setTimeout(r,0)),Bc=class{constructor(t){this.opts=t;let{renderer:e,audio:i,settings:n,mode:s,difficulty:a,level:o=0,players:l}=t;this.renderer=e,this.audio=i,this.settings=n,this.mode=s,this.laps=s==="training"?Math.max(3,n.laps):n.laps;let c=Rr[a]||Rr.normal;this.diff={...c,aiSpeed:c.aiSpeed+o*.025,skill:Math.min(1,c.skill+o*.08),itemAggro:Math.min(1,c.itemAggro+o*.08)},this.level=o,this.messages=[],this.time=0,this.raceTime=0,this.state="intro",this.stateT=G0,this.running=!1,this.paused=!1,this.acc=0,this.multi=l.length>1,this.shadowMode=WM(n,this.multi),this.realShadows=this.shadowMode!=="off",this.ready=!1}async build(t=()=>{}){let{renderer:e,audio:i,settings:n,trackDef:s,mode:a,players:o,rivalChar:l=null}=this.opts,c=n.quality,h=this.multi,f=async(et,J)=>{t(et,J),await qM()};Hp(c),P0(c),await f(.05,"Preparando a pista\u2026");let u=new is;this.scene=u;let d=s.sky,p=c==="low"?.7:c==="medium"?.85:1;u.fog=new Rs(d.fog,d.fogNear*p,d.fogFar*p),this.fogBase={near:u.fog.near,far:u.fog.far,color:new Nt(d.fog)},this.viewFar=Math.max(400,d.fogFar*p*1.05),this.skyGroup=Ff(s),u.add(this.skyGroup);let v=c!=="low",m=new Ls(d.hemi[0],d.hemi[1],d.hemi[2]*(v?.7:1));u.add(m);let g=new ls(d.sun,d.sunI);this.sunOffset=new O(-60,110,-40),g.castShadow=this.realShadows;let M=this.shadowMode,b=!!this.opts.mobile,T=M==="high"?b?2048:4096:b?1024:2048;g.shadow.mapSize.set(T,T);let w=g.shadow.camera,y=M==="high"?62:52;this.shadowExt=y,w.left=-y,w.right=y,w.top=y,w.bottom=-y,w.near=10,w.far=320,g.shadow.bias=-25e-5,g.shadow.normalBias=.35,g.shadow.radius=M==="high"?4:2.2,g.shadow.blurSamples=16,"intensity"in g.shadow&&(g.shadow.intensity=s.night?.55:.72),u.add(g),u.add(g.target),this.sun=g,this.hemi=m,this.baseLight={sun:g.intensity,hemi:m.intensity},e.shadowMap.enabled=this.realShadows,e.shadowMap.type=kn,s.night&&u.add(new ya(6316192,.5)),v&&(await f(.12,"Ilumina\xE7\xE3o\u2026"),this._buildEnvironment(e,s)),await f(.2,"Construindo a pista\u2026"),this.track=new Ar(s);let x=o0(this.track,c);u.add(x.group),this.trackAnim=x.anim,await f(.38,"Plantando o cen\xE1rio\u2026");let _=R0(this.track,c);u.add(_.group),this.sceneryAnim=_.anim,this.lod=_.lod;let E=S0(this.track);u.add(E.group),this.obstacles=E.list,await f(.55,"Otimizando\u2026");for(let et of[x.group,_.group,E.group])z0(et);await f(.62,"Obst\xE1culos e efeitos\u2026"),this.fx=new Ec(u,c),this.trails=new Sc(u,c),this.skids=new Rc(u,c),this.hazards=new bc(u,this.track,this.fx,this),await f(.7,"Pilotos na largada\u2026"),this.karts=[],this.humans=[];let S=o.map((et,J)=>{let k=zi[et.char],Y=An[et.body],V=new Ja({id:100+J,character:k,body:Y,stats:ka(k,Y),isPlayer:!0,name:h?`J${J+1}`:"Voc\xEA"});V.speedMul=this.diff.speedMul,V.model.marker.visible=!1;let X=new ui(70,1,.3,this.viewFar);return V.human={index:J,input:et.input,camera:X,camRig:new Nc(X,n),messages:[],throttleDownAt:null,prevThrottle:!1,lookBack:!1,label:h?`Jogador ${J+1}`:"Voc\xEA",color:GM[J]},this.humans.push(V),V});this.player=S[0],this.camera=this.player.human.camera;let R=S.length,D=Math.max(0,(a==="training"?R:a==="versus"?2:8)-R),A=zi.map((et,J)=>J).filter(et=>!o.some(J=>J.char===et)),z=[];if(a==="versus"&&D>0)z.push(l??dp(A));else for(;z.length<D&&A.length;)z.push(A.splice(Math.floor(Math.random()*A.length),1)[0]);this.ais=[];let U=z.map((et,J)=>{let k=zi[et],Y=An[Math.floor(Math.random()*An.length)],V=new Ja({id:J+1,character:k,body:Y,stats:ka(k,Y),name:k.name}),X=new Ka(V,this.track,this.diff);return V.ai=X,V.baseMul=this.diff.speedMul*this.diff.aiSpeed*Yi(.985,1.015),V.speedMul=V.baseMul,this.ais.push(X),V}),F=R+U.length,$;a==="versus"&&R===1?$=[1]:a==="training"||a==="versus"?$=S.map((et,J)=>J):$=S.map((et,J)=>F-R+J);let B=new Array(F);S.forEach((et,J)=>{B[$[J]]=et});let L=0;for(let et=0;et<F;et++)B[et]||(B[et]=U[L++]);let q=VM[s.theme]||13152906;B.forEach((et,J)=>{let k=this.track.gridSlot(J);et.reset(k.x,k.z,k.heading),this.track.contact(et.x,et.z,et.q),et.t=et.q.t,et.prevT=et.t,et.place=J+1,et.blobShadow=!0,et._dustColor=q,this.realShadows&&et.object.traverse(Y=>{Y.isMesh&&Y!==et.model.blob&&Y!==et.model.shield&&Y!==et.model.marker&&(Y.castShadow=!0)}),u.add(et.object),this.karts.push(et)}),this.realShadows&&this.karts[0]?this.karts[0].model.blob.material.opacity=.5:this.karts[0]&&(this.karts[0].model.blob.material.opacity=1),this.items=new Tc(u,this.track,this.fx,this),this.postMode=k0(n,h,!!this.opts.mobile),this.post=new zc(e,u,this.postMode,s.theme,!!s.night),this.post.enabled||(this.post=null),this.storm=0,this.stormFlashT=0,c==="low"&&N0(u);for(let et of this.humans)et.human.engine=i.createEngine(!0);this.aiEngines=[];for(let et=0;et<(c==="high"?3:2);et++)this.aiEngines.push(i.createEngine(!1));this.ambience=i.createAmbience(s.theme);let ot=this.track.frameAt(0);this.introCenter={x:ot.x,z:ot.z,h:ot.heading},this.countLights=x.anim.lights,this.lastCountShown=4,this.finishOrder=[],this.onFinish=null,this.deadline=null;for(let et of this.humans)et.human.camRig.update(0,et,{intro:G0,introCenter:this.introCenter});await f(.86,"Preparando os gr\xE1ficos\u2026");try{e.compileAsync?await Promise.race([e.compileAsync(u,this.camera),new Promise(et=>setTimeout(et,4e3))]):e.compile(u,this.camera)}catch{}await f(1,"Pronto!");for(let et of zi)et.voice&&i.loadVoice(et.id,et.voice);return i.playMusic(s.music),i.setMusicTempo(1),this.message(s.name,2.6,"big"),this.ready=!0,this}_buildEnvironment(t,e){let i=new is;i.add(Ff(e));let n=new Z(new ii(400,24),new Bt({color:e.sky.hemi[1]}));if(n.rotation.x=-Math.PI/2,n.position.y=-20,i.add(n),e.night)for(let a=0;a<8;a++){let o=new Z(new ht(60,8,4),new Bt({color:[16722541,4120831,11766015][a%3]})),l=a/8*Math.PI*2;o.position.set(Math.cos(l)*300,30+a%3*25,Math.sin(l)*300),o.lookAt(0,30,0),i.add(o)}else{let a=new Z(new Ht(30,12,8),new Bt({color:new Nt(e.sky.sun).multiplyScalar(6)}));a.position.set(-60,110,-40).normalize().multiplyScalar(600),i.add(a)}let s=new wr(t);this.envRT=s.fromScene(i,0,.1,2e3),s.dispose(),i.traverse(a=>{a.geometry&&a.geometry.dispose(),a.material&&a.material.dispose()}),this.scene.environment=this.envRT.texture,this.scene.environmentIntensity=e.night?.7:.85}message(t,e=1.6,i="normal",n=null){let s={text:t,t:e,kind:i,id:Math.random()};n&&n.human?n.human.messages.push(s):n||this.messages.push(s)}dispose(){this.audio.stopEngines(),this.ambience&&this.audio.stopAmbience(this.ambience),this.scene&&(this.items&&this.items.dispose(),this.hazards&&this.hazards.dispose(),this.trails&&this.trails.dispose(),this.scene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>e.dispose())}),this.envRT&&(this.envRT.dispose(),this.envRT=null),this.post&&(this.post.dispose(),this.post=null),this.scene.environment=null)}isHuman(t){return!!(t&&t.human)}spatial(t,e){let i=null,n=1/0;for(let c of this.humans){let h=Math.hypot(t-c.x,e-c.z);h<n&&(n=h,i=c)}if(!i)return{v:0,pan:0};let s=oe(1-n/90,0,1)*.85,a=-Math.cos(i.heading),o=Math.sin(i.heading),l=oe(((t-i.x)*a+(e-i.z)*o)/18,-1,1)*.7;return this.humans.length>1&&(l=oe(l*.5+(i.human.index===0?-.45:.45),-1,1)),{v:s,pan:l}}volFor(t,e){return this.spatial(t,e).v}sfxAt(t,e,i,n={}){let{v:s,pan:a}=this.spatial(e,i);s>.03&&this.audio.sfx(t,{...n,volume:(n.volume??1)*s,pan:n.pan??a})}sfxFor(t,e,i={}){let n=this.humans.length>1?t.human.index?.45:-.45:0;this.audio.sfx(e,{pan:n,...i})}rumble(t,e,i,n){t&&t.human&&t.human.input.rumble(e,i,n)}shake(t,e,i){t&&t.human&&t.human.camRig.shake(e,i)}onItemEvent(t,e){let i=e.kart,n=this.isHuman(i);switch(t){case"boxPick":n&&this.sfxFor(i,"roulette");break;case"itemGet":n&&this.sfxFor(i,"itemGet");break;case"missile":this.sfxAt("missile",e.x,e.z,{volume:n?1.2:1});for(let s of this.humans)s!==i&&this.items.isTargeted(s)&&this.message("\u26A0 Foguete vindo atr\xE1s de voc\xEA!",1.6,"warn",s);break;case"freezeShot":this.sfxAt("freezeShot",e.x,e.z,{volume:n?1.2:1});for(let s of this.humans)s!==i&&this.items.isTargeted(s)&&this.message("\u2744 Raio congelante vindo!",1.4,"warn",s);break;case"freezeHit":this.sfxAt("freeze",e.x,e.z),this.isHuman(i)&&this.message("\u2744 Congelado! Dire\xE7\xE3o travada",1.8,"bad",i);break;case"throw":this.sfxAt("throw",e.x,e.z);break;case"drop":this.sfxAt("drop",e.x,e.z);break;case"mineArm":this.sfxAt("mineArm",e.x,e.z);break;case"bounce":this.sfxAt("bump",e.x,e.z,{volume:.4});break;case"nitro":this.sfxAt("boost",i.x,i.z,{volume:n?1.2:1}),this.shake(i,.2,.3);break;case"superTurbo":this.sfxAt("superTurbo",i.x,i.z,{volume:n?1.2:1}),this.shake(i,.35,.4),this.fx.ring(i.x,.6,i.z,16743168,22,10),n&&this.rumble(i,.4,.8,200);break;case"speedMult":this.sfxAt("speedMult",i.x,i.z),this.fx.ring(i.x,.8,i.z,16765503,26,9),n&&this.message("Velocidade x1,25!",1.2,"good",i);break;case"forcefield":this.sfxAt("forcefield",i.x,i.z),this.fx.ring(i.x,1.2,i.z,8189439,30,7);break;case"hyper":this.sfxAt("super",i.x,i.z),this.fx.ring(i.x,1,i.z,448160,30,12);break;case"shield":this.sfxAt("shield",i.x,i.z);break;case"lightning":this.audio.sfx("lightning",{volume:1});for(let s of e.targets)this.fx.flash(s.x,4,s.z,12574975,90,.35);for(let s of this.humans)this.flash(s,.35),e.targets.includes(s)&&this.message(`\u26A1 Raio de ${i.human?i.human.label:i.name}!`,1.5,"bad",s);n&&this.message(`\u26A1 Raio em ${e.targets.length} advers\xE1rio${e.targets.length>1?"s":""}!`,1.4,"good",i);break;case"tornado":this.sfxAt("tornado",e.x,e.z,{volume:1.1});break;case"fireball":this.sfxAt("fireball",e.x,e.z,{volume:n?1.1:.9});break;case"fireHit":this.sfxAt("fireHit",e.x,e.z),this.fx.flash(e.x,1,e.z,16738816,40,.3);break;case"boomerang":this.sfxAt("boomerang",e.x,e.z);break;case"boomerangBack":n&&this.sfxFor(i,"catch");break;case"energyCannon":this.sfxAt("energyCannon",e.x,e.z,{volume:1.2}),this.fx.flash(e.x,1,e.z,4120831,60,.25),n&&(this.shake(i,.45,.25),this.rumble(i,.8,.5,160));break;case"energyBlast":this.sfxAt("energyBlast",e.x,e.z,{volume:1.2});for(let s of this.humans){let a=Math.hypot(e.x-s.x,e.z-s.z);a<35&&(this.shake(s,.7*(1-a/35),.4),s.human.distort=Math.max(s.human.distort||0,.5*(1-a/35)))}break;case"bombTick":this.sfxAt("bombTick",e.x,e.z,{volume:.7});break;case"shockwave":this.sfxAt("shockwave",e.x,e.z,{volume:1.2}),this.fx.flash(e.x,1,e.z,11766015,70,.35);for(let s of this.humans){let a=Math.hypot(e.x-s.x,e.z-s.z);a<30&&(this.shake(s,.6,.35),s.human.distort=Math.max(s.human.distort||0,.8*(1-a/30)))}break;case"portal":this.sfxAt("portal",e.x,e.z),n&&this.message("Portal de velocidade \xE0 frente!",1.2,"good",i);break;case"portalPass":this.sfxAt("portalPass",e.x,e.z,{volume:this.isHuman(i)?1.2:.8}),this.isHuman(i)&&(this.flash(i,.2,448160),i.human.distort=.35);break;case"magnet":this.sfxAt("magnet",i.x,i.z),n&&this.message("Campo magn\xE9tico! Atraindo itens",1.2,"good",i);break;case"ghost":this.sfxAt("ghost",i.x,i.z),n&&this.message("\u{1F47B} Fantasma! Atravesse tudo",1.2,"good",i);break;case"reflector":this.sfxAt("reflector",i.x,i.z),n&&this.message("Escudo refletor ativo",1.2,"good",i);break;case"reflect":this.sfxAt("reflect",e.x,e.z,{volume:1.1}),n&&this.message("Devolvido! \u21A9",1,"good",i);break;case"meteors":this.audio.sfx("meteorStart",{volume:.9});for(let s of this.humans)s!==i&&this.message("\u2604 Chuva de meteoros!",1.8,"warn",s);n&&this.message("\u2604 Chuva de meteoros lan\xE7ada!",1.4,"good",i);break;case"meteorFall":this.sfxAt("meteorFall",e.x,e.z,{volume:.8});break;case"globalLightning":{this.storm=1,this.stormFlashT=0,this.audio.sfx("globalLightning",{volume:1.2}),this.fx.flash(this.player.x,30,this.player.z,16774848,140,.6);for(let s of this.humans)this.flash(s,.7,16774848),this.shake(s,.9,.6),s.human.distort=.6,e.hit.includes(s)?(this.message(`\u26A1 RAIO GLOBAL de ${i.human?i.human.label:i.name}!`,2,"bad",s),this.rumble(s,1,1,450)):e.blocked.includes(s)?this.message("Seu escudo segurou o raio global!",1.6,"good",s):s===i&&this.message("\u26A1 RAIO GLOBAL em todos!",1.6,"good",s);break}case"teleport":this.sfxAt("teleport",e.fromX,e.fromZ,{volume:1.1}),n&&(this.flash(i,.25,13724671),this.message("Teletransporte!",1,"good",i));break;case"mushroom":this.sfxAt("mushroom",e.x,e.z),n&&this.rumble(i,.3,.5,120);break;case"roller":this.sfxAt(e.kind==="snowball"?"avalanche":e.kind==="log"?"logRoll":"tumble",e.x,e.z,{volume:.9});break;case"lavaLaunch":this.sfxAt("lavaLaunch",e.x,e.z,{volume:.7});break;case"laserOn":this.sfxAt("laser",e.x,e.z,{volume:.8});break;case"explosion":this.sfxAt(e.big?"bigExplosion":"explosion",e.x,e.z);for(let s of this.humans)Math.hypot(e.x-s.x,e.z-s.z)<30&&this.shake(s,.6,.4);break;case"blocked":this.sfxAt("shieldPop",i.x,i.z),n&&this.message(i.forceT>0?"Campo de for\xE7a bloqueou!":"Escudo bloqueou!",1.2,"good",i);break;case"geyser":this.sfxAt("geyser",e.x,e.z);break;case"bump":n&&e.impact>4&&(this.sfxFor(i,"bump"),this.rumble(i,.5,.3,120));break;case"hitKart":{if(n){let s={lightning:"Raio",freezeShot:"Raio congelante",tornado:"Tornado",fireball:"Bola de fogo",bomb:"Bomba",boomerang:"Bumerangue",energyCannon:"Canh\xE3o",shockwave:"Onda de choque",meteor:"Meteoro",globalLightning:"Raio global"}[e.item];this.message(e.by&&e.by!==i?`${s?s+" de ":"Atingido por "}${e.by.human?e.by.human.label:e.by.name}!`:"Ai!",1.5,"bad",i),this.rumble(i,1,.8,350),this.shake(i,.8,.5)}if(e.by&&e.by.human&&e.by!==i){let s=e.by.human;s.hitMsg&&s.hitMsg.t>1.2&&this.time-s.hitMsgAt<.3?(s.hitMsgN++,s.hitMsg.text=`Acertou ${s.hitMsgN} advers\xE1rios! \u{1F3AF}`):(s.hitMsgN=1,s.hitMsgAt=this.time,this.message(`Acertou ${i.human?i.human.label:i.name}! \u{1F3AF}`,1.4,"good",e.by),s.hitMsg=s.messages[s.messages.length-1])}if(e.by&&e.by!==i&&e.by.character.voice){let s=1,a=0;if(e.by.human)this.humans.length>1&&(a=e.by.human.index?.4:-.4);else{let o=Math.min(...this.humans.map(l=>Math.hypot(l.x-e.by.x,l.z-e.by.z)));s=oe(1-o/70,0,1)}s>.15&&this.audio.playVoice(e.by.character.id,{volume:s,pan:a})}break}case"hazardHit":n&&(this.rumble(i,.9,.7,300),this.shake(i,.6,.4));break;default:break}}flash(t,e,i=16777215){t&&t.human&&(t.human.flash=Math.max(t.human.flash||0,e),t.human.flashColor=i)}handleKartEvents(t){let e=this.isHuman(t);for(let i of t.events)switch(i.type){case"hop":e&&this.sfxFor(t,"hop");break;case"jump":(e||this.volFor(t.x,t.z)>.3)&&this.sfxAt(i.manual?"jumpHop":"jump",t.x,t.z,{volume:i.big?1.2:.9}),i.manual&&(this.fx.dust(t.x,t.y,t.z,t._dustColor,4,.9),this.fx.groundRing(t.x,t.y+.08,t.z,16777215,2.5,.35));break;case"jumpLand":this.fx.dust(t.x,t.y,t.z,t._dustColor,5,1),e&&(this.sfxFor(t,"land",{volume:.6}),this.rumble(t,.25,.2,60));break;case"bounce":e&&this.message("Boing!",.7,"good",t);break;case"driftStart":e&&this.sfxFor(t,"skid");break;case"driftTier":e&&(this.sfxFor(t,"sparkTier",{f:[0,900,1200,1600][i.tier]}),this.rumble(t,.1,.3,60));break;case"miniTurbo":this.sfxAt("miniTurbo",t.x,t.z),e&&this.fx.ring(t.x,.5,t.z,Wf[i.tier],16,8);break;case"boost":i.kind==="pad"&&this.sfxAt("boost",t.x,t.z,{volume:.8}),i.kind==="trick"&&e&&this.sfxFor(t,"miniTurbo");break;case"trick":e&&(this.sfxFor(t,"sparkTier",{f:1500}),this.message("Manobra!",.8,"good",t));break;case"hit":i.kind==="zap"||i.kind==="global"?this.sfxAt("zap",t.x,t.z):i.kind==="burn"?this.sfxAt("burn",t.x,t.z):i.kind==="shock"?this.sfxAt("spin",t.x,t.z,{volume:.7}):i.kind==="freeze"||this.sfxAt("spin",t.x,t.z);break;case"unfreeze":this.sfxAt("iceBreak",t.x,t.z,{volume:.7}),this.fx.splash(t.x,t.y+1,t.z,15268607,20);break;case"shieldPop":this.sfxAt("shieldPop",t.x,t.z);break;case"forceBlock":this.sfxAt("forceBlock",t.x,t.z),this.fx.ring(t.x,1.2,t.z,8189439,18,6);break;case"wall":i.impact>9&&(this.sfxAt("wall",t.x,t.z,{volume:Math.min(1,i.impact/25)}),this.fx.sparks(t.x,t.y+.6,t.z,16769162,Math.min(20,6+i.impact*.5),9)),e&&i.impact>9&&(this.rumble(t,Math.min(1,i.impact/25),.4,140),this.shake(t,Math.min(.6,i.impact/40),.25));break;case"bump":this.sfxAt("bump",t.x,t.z),this.fx.sparks(t.x,t.y+.8,t.z,16777215,8,7),e&&(this.rumble(t,.6,.4,120),this.shake(t,.3,.2));break;case"land":(e||this.volFor(t.x,t.z)>.3)&&this.sfxAt("land",t.x,t.z,{volume:Math.min(1.2,i.impact/14)}),this.fx.dust(t.x,t.y,t.z,t._dustColor,6,1.2),e&&i.impact>11&&this.shake(t,.25,.15);break;case"fall":i.hazard==="lava"?(this.sfxAt("lava",t.x,t.z),this.fx.explosion(t.x,-1.5,t.z,.7)):i.hazard==="void"?this.sfxAt("fallVoid",t.x,t.z):(this.sfxAt("splash",t.x,t.z),this.fx.splash(t.x,-1,t.z)),e&&(this.message(i.hazard==="lava"?"Caiu na lava!":i.hazard==="void"?"Caiu no v\xE3o!":"Splash!",1.4,"bad",t),this.rumble(t,.8,.8,300));break;case"respawn":e&&this.sfxFor(t,"respawn");break;case"lap":this.onLap(t,i.lap);break;default:break}t.events.length=0}onLap(t,e){let i=this.isHuman(t);if(e>=2){let n=this.raceTime-t.lapStart;t.lapTimes.push(n),t.bestLap=Math.min(t.bestLap,n)}if(t.lapStart=this.raceTime,e>this.laps&&!t.finished){t.finished=!0,t.finishTime=this.raceTime,this.finishOrder.push(t),i&&this.humanFinished(t);return}i&&e>=2&&(e===this.laps?(this.audio.sfx("finalLap"),this.message("VOLTA FINAL!",2.2,"big",t),this._finalTempo||(this._finalTempo=!0,this.audio.setMusicTempo(1.12))):(this.audio.sfx("lap"),this.message(`Volta ${e}/${this.laps}`,1.6,"big",t)))}humanFinished(t){this.audio.sfx("finish");let e=this.finishOrder.indexOf(t)+1;this.message(e===1?"\u{1F3C6} VIT\xD3RIA!":`Chegada: ${e}\xBA lugar`,4,"big",t),t.ai=new Ka(t,this.track,{...this.diff,skill:.8}),t.model.marker.visible=!1;let i=this.humans.filter(n=>!n.finished);if(!i.length)this.state="finished",this.stateT=0;else if(this.deadline===null){this.deadline=this.raceTime+W0;for(let n of i)this.message(`\u23F1 ${W0}s para cruzar a chegada!`,2.5,"warn",n)}}estimateFinishes(){for(let t of this.karts){if(t.finished){this.finishOrder.includes(t)||(isFinite(t.finishTime)||(t.finishTime=this.raceTime),this.finishOrder.push(t));continue}let e=(this.laps+1-t.progress)*this.track.length,i=Math.max(18,t.stats.maxSpeed*t.speedMul*.85);t.finishTime=this.raceTime+e/i,t.finished=!0,t.estimated=!0,this.finishOrder.push(t)}this.finishOrder.sort((t,e)=>t.finishTime-e.finishTime),this.finishOrder.forEach((t,e)=>{t.place=e+1})}update(t){if(!this.ready)return;if(this.paused){this._muteEngines();return}if(t=Math.min(t,1/20),this.time+=t,this.state==="intro"){if(this.stateT-=t,this.stateT<=0||this.humans.some(a=>a.human.input.justPressed("confirm"))){this.state="countdown",this.stateT=V0;for(let a of this.humans)a.human.camRig.initialized=!1}}else if(this.state==="countdown"){this.stateT-=t;let a=Math.ceil(this.stateT);a!==this.lastCountShown&&a>=1&&(this.lastCountShown=a,this.audio.sfx("count"));for(let o of this.humans){let l=o.human,c=l.input.value("accelerate")>.5;c&&!l.prevThrottle&&(l.throttleDownAt=this.stateT),c||(l.throttleDownAt=null),l.prevThrottle=c}this.stateT<=0&&this.startRace()}else this.state==="finished"&&(this.stateT+=t,this.stateT>5&&!this.resultsShown&&(this.resultsShown=!0,this.estimateFinishes(),this.onFinish&&this.onFinish(this.results())));if(this.running&&(this.raceTime+=t),this.deadline!==null&&this.state==="running"&&this.raceTime>=this.deadline){for(let a of this.humans)a.finished||this.message("Tempo esgotado!",3,"bad",a);this.state="finished",this.stateT=2}for(let a of this.humans){let o=a.human,l=o.input;if(o.lookBack=l.pressed("lookBack")&&this.state!=="intro",a.ai)continue;let c=a.input;c.throttle=l.value("accelerate"),c.brake=l.value("brake"),c.steer=l.steer(),c.driftHeld=l.pressed("drift"),c.driftPressed=l.justPressed("drift"),c.jumpPressed=l.justPressed("jump"),l.justPressed("item")&&(c.useItem=!0),c.throwForward=l.pressed("throwForward"),l.justPressed("horn")&&(this.sfxFor(a,"horn",{char:a.character.id}),this._honk(a))}this.acc+=t;let e=!0,i=0;for(;this.acc>=Dr&&i<8;){this.acc-=Dr,i++;for(let a of this.karts)a.ai&&(this.running||a.human)&&a.ai.update(Dr,this),a.step(Dr,this.track,this.obstacles,this.running),e&&(a.input.driftPressed=!1,a.input.jumpPressed=!1);if(this._kartCollisions(),e=!1,i%2===1){this.items.update(Dr*2,this.karts,this.time);for(let a of this.karts)a.input.useItem=!1;this.hazards.update(Dr*2,this.karts,this.time)}}i>=8&&(this.acc=0),this._updatePlaces(),this._rubberBand();for(let a of this.karts)this.handleKartEvents(a);let n=this._tmpV||(this._tmpV=new O);for(let a of this.karts){a.object.updateMatrixWorld();let o=1/0;for(let l of this.humans)o=Math.min(o,Math.hypot(a.x-l.x,a.z-l.z));a.updateVisual(t,o<120?this.fx:null,this.time),o<140&&this.trails.update(a,t,n),o<110&&this.skids.update(a)}this._animateWorld(t);let s=this.state==="intro"?this.stateT:0;for(let a of this.humans){let o=a.human;o.camRig.update(t,a,{lookBack:o.lookBack,intro:s,introCenter:this.introCenter,finished:a.finished}),o.flash>0&&(o.flash=Math.max(0,o.flash-t*2.5)),o.distort>0&&(o.distort=Math.max(0,o.distort-t*1.6))}this.fx.update(t,this.player.human.camera,this.renderer.domElement.height),this._audio(t);for(let a of this.messages)a.t-=t;this.messages=this.messages.filter(a=>a.t>0);for(let a of this.humans){for(let o of a.human.messages)o.t-=t;a.human.messages=a.human.messages.filter(o=>o.t>0)}}splitMode(t,e){let i=this.settings.splitLayout||"auto";if(i==="side"||i==="stack")return i;let n=1.45,s=Math.abs(Math.log(t/2/e/n)),a=Math.abs(Math.log(t/(e/2)/n));return s<=a?"side":"stack"}viewports(t,e){if(this.humans.length===1)return this.layout="single",[{x:0,y:0,w:t,h:e}];if(this.layout=this.splitMode(t,e),this.layout==="stack"){let n=Math.floor(e/2);return[{x:0,y:e-n+1,w:t,h:n-1},{x:0,y:0,w:t,h:e-n-1}]}let i=Math.floor(t/2);return[{x:0,y:0,w:i-1,h:e},{x:i+1,y:0,w:t-i-1,h:e}]}render(t){if(!this.ready)return;let e=t.getSize(this._size||(this._size=new gt)),i=this.viewports(e.x,e.y),n=i.length>1;n&&(t.setScissorTest(!1),t.setClearColor(0),t.clear(),t.setScissorTest(!0));let s=this.scene.fog;this.humans.forEach((a,o)=>{let l=i[o],c=a.human.camera,h=l.w/l.h;Math.abs(c.aspect-h)>.001&&(c.aspect=h,c.updateProjectionMatrix()),a.human.camRig.fovScale=h>2.6?.72:1,this._markersFor(a),this.fx.setView(c,t.domElement.height);let f=this.shadowExt*.35,u=Math.sin(a.heading)*f+a.x,d=Math.cos(a.heading)*f+a.z,p=this.shadowExt*2/this.sun.shadow.mapSize.x,v=Math.round(u/p)*p,m=Math.round(d/p)*p;this.sun.position.set(v+this.sunOffset.x,this.sunOffset.y,m+this.sunOffset.z),this.sun.target.position.set(v,0,m),this.sun.target.updateMatrixWorld();for(let M of this.items.entities){if(M.type!=="mine")continue;let b=M.owner===a||!a.human;M.mesh.visible=b||Math.hypot(M.x-a.x,M.z-a.z)<9}this.lod&&this.lod.update(c,this.viewFar);let g=this.hazards.stormAt(a);if(g>0?(s.near=this.fogBase.near+(6-this.fogBase.near)*g,s.far=this.fogBase.far+(110-this.fogBase.far)*g,s.color.copy(this.fogBase.color).lerp(this._sandCol||(this._sandCol=new Nt(14200954)),g)):s.near!==this.fogBase.near&&(s.near=this.fogBase.near,s.far=this.fogBase.far,s.color.copy(this.fogBase.color)),this.post){let M=a.human,b=Math.abs(a.speed)/(a.stats.maxSpeed*a.speedMul),T=oe((b-.92)*2.5,0,.6)+(a.boosting?.4:0);this.post.render(o,c,l,{speed:T,distort:M.distort||0,time:this.time,flash:M.flash||0,flashColor:M.flashColor||16777215,darken:this.storm})}else n&&(t.setViewport(l.x,l.y,l.w,l.h),t.setScissor(l.x,l.y,l.w,l.h)),t.render(this.scene,c)}),(n||this.post)&&(t.setScissorTest(!1),t.setViewport(0,0,e.x,e.y))}_markersFor(t){for(let e of this.karts){let i=e.model.marker;if(e===t){i.visible=!1;continue}this.items.entities.some(s=>(s.type==="missile"||s.type==="freezeShot")&&s.target===e&&s.owner===t)?(i.visible=!0,i.material.color.set(16724821)):e.human&&this.state!=="intro"?(i.visible=!0,i.material.color.set(e.human.color)):i.visible=!1}}_honk(t){for(let e of this.karts){if(e===t||!e.ai||e.human)continue;let i=e.x-t.x,n=e.z-t.z;Math.hypot(i,n)<25&&(e.ai.laneTarget=(e.q.lateral||0)>(t.q.lateral||0)?.6:-.6)}}startRace(){this.state="running",this.running=!0,this.raceTime=0,this.audio.sfx("go"),this.message("J\xC1!",1,"go");for(let t of this.karts)t.lapStart=0;for(let t of this.humans){let e=t.human.throttleDownAt;e!==null&&(e<=1.3&&e>=.2?(t.giveBoost(1.1,"start"),this.sfxFor(t,"boost"),this.message("LARGADA TURBO!",1.4,"good",t)):e>1.9&&(t.spinT=.7,this.sfxFor(t,"stall"),this.message("Motor afogou!",1.2,"bad",t)))}for(let t of this.karts)t.ai&&!t.human&&Math.random()<t.ai.skill*.7&&t.giveBoost(.8,"start")}_kartCollisions(){let t=this.karts;for(let e=0;e<t.length;e++){let i=t[e];if(!(i.respawnT>0))for(let n=e+1;n<t.length;n++){let s=t[n];if(s.respawnT>0||i.ghostT>0||s.ghostT>0)continue;let a=s.x-i.x,o=s.z-i.z,l=pi*2+(i.forceT>0||s.forceT>0?1.2:0),c=a*a+o*o;if(c>=l*l||Math.abs(i.y-s.y)>2)continue;let h=Math.sqrt(c)||.01,f=a/h,u=o/h,d=E=>E.hyperT>0||E.forceT>0?4:1,p=i.stats.weight*d(i),v=s.stats.weight*d(s),m=l-h,g=v/(p+v),M=p/(p+v);i.x-=f*m*g,i.z-=u*m*g,s.x+=f*m*M,s.z+=u*m*M;let b=Math.sin(i.heading)*i.speed+i.extX,T=Math.cos(i.heading)*i.speed+i.extZ,w=Math.sin(s.heading)*s.speed+s.extX,y=Math.cos(s.heading)*s.speed+s.extZ,x=(b-w)*f+(T-y)*u,_=Vt.forcefield.push;if(i.forceT>0&&s.forceT<=0&&(s.extX+=f*_,s.extZ+=u*_),s.forceT>0&&i.forceT<=0&&(i.extX-=f*_,i.extZ-=u*_),x>0){let E=x*1.1+3;i.extX-=f*E*g,i.extZ-=u*E*g,s.extX+=f*E*M,s.extZ+=u*E*M;let S=Math.sin(i.heading)*f+Math.cos(i.heading)*u;S>.5&&(i.speed*=1-.25*S*g);let R=-(Math.sin(s.heading)*f+Math.cos(s.heading)*u);R>.5&&(s.speed*=1-.25*R*M);let C=Math.sin(i.heading)*u-Math.cos(i.heading)*f,D=Math.sin(s.heading)*u-Math.cos(s.heading)*f;i.yawRate-=C*Math.min(1.2,x*.05)*g,s.yawRate+=D*Math.min(1.2,x*.05)*M,i.hyperT>0&&s.hyperT<=0&&s.hit("spin"),s.hyperT>0&&i.hyperT<=0&&i.hit("spin"),x>4&&(this.sfxAt("bump",(i.x+s.x)/2,(i.z+s.z)/2,{volume:Math.min(1,x/15)}),this.fx.sparks((i.x+s.x)/2,i.y+.8,(i.z+s.z)/2,16777215,5,6),this.rumble(i,Math.min(1,x/15),.4,100),this.rumble(s,Math.min(1,x/15),.4,100),x>9&&(this.shake(i,.25,.15),this.shake(s,.25,.15)))}}}}_updatePlaces(){let t=[...this.karts];t.sort((e,i)=>e.finished&&i.finished?e.finishTime-i.finishTime:e.finished?-1:i.finished?1:i.progress-e.progress),t.forEach((e,i)=>{e.place=i+1}),this.standings=t}_rubberBand(){if(this.mode==="training"||!this.running||!this.ais.length)return;let t=null;for(let e of this.humans)!e.finished&&(!t||e.progress>t.progress)&&(t=e);t||(t=this.player);for(let e of this.karts){if(e.human||!e.baseMul)continue;let i=t.progress-e.progress;e.speedMul=e.baseMul*(1+oe(i*2.2,-1,1)*this.diff.rubber)}}_animateWorld(t){let e=this.trackAnim,i=this.time;for(let h of e.pads)h.offset.y-=t*1.6;e.lava&&(e.lava.offset.x+=t*.008,e.lava.offset.y+=t*.004);for(let h of e.waterN)h.tex.offset.x+=h.sx*t,h.tex.offset.y+=h.sy*t;for(let h of e.extra)h.flag&&(h.flag.rotation.y=Math.sin(i*6+h.s)*.35,h.flag.rotation.x=Math.sin(i*4.3)*.08);let n=this.countLights;if(n&&n.length){let h=0,f=!1;this.state==="countdown"?h=oe(Math.floor(V0-this.stateT)+1,0,3):this.state==="running"&&this.raceTime<2&&(f=!0);let u=f?"g":h;u!==this._lightKey&&(this._lightKey=u,n.forEach((d,p)=>{f?(d.material.color.set(2293589),d.material.emissive.set(2293589)):p<h?(d.material.color.set(16720418),d.material.emissive.set(16720418)):(d.material.color.set(2236962),d.material.emissive.set(0))}))}let s=this.sceneryAnim,a=this.settings.quality==="low",o=this.humans.length;s.volcanoTop&&Math.random()<(a?.25:.5)&&(this.fx.smoke.emit({x:s.volcanoTop.x+(Math.random()-.5)*20,y:s.volcanoTop.y,z:s.volcanoTop.z+(Math.random()-.5)*20,vx:2+Math.random()*3,vy:6+Math.random()*4,vz:(Math.random()-.5)*3,life:6,size:12,size1:40,color:3813424,color1:1709076,alpha:.5,alp