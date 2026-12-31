'use strict';

// Exercise Hazel's actual face mesh and pointer springs without loading
// the studio, artwork, Electron or a conversation service.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname, '..', 'hazel', 'ui', file), 'utf8');
const manifest = {...JSON.parse(read('manifest.json')), fringe:JSON.parse(read('fringe.json'))};
const modules = ['controls','expressions','physics','body','face','mesh','rig','fringe',
  'hair','parts','looks','twintails','accessories','headwear','hats','beret','raccoon','motion','render'];
const source = modules.map(name => read(name+'.js')).join('\n');

function check() {
  state.poseLock = true;
  const pose = (x,y,z,depth=0) =>
    evaluateRig(0,x,y,z,0,depth,computeLeanRig(depth,'hybrid'),0,0,0,0);
  const box = layerMeta.face;
  const meshes = [[72,52],[34,25]].map(([cols,rows]) =>
    new Surface([box.x,box.y,box.w,box.h],cols,rows,[0,0,1,1]));
  let poses = 0, triangles = 0;
  for (const x of [-25,-15,0,15,25]) for (const y of [-30,-15,0,15,30])
  for (const z of [-30,0,30]) for (const depth of [-1,0,1]) for (const open of [0,1]) {
    state.jaw = state.p.ParamPuff = open;
    const r = pose(x,y,z,depth);
    const f = faceAnchors(r);
    const tag = JSON.stringify({x,y,z,depth,open});
    for (const mesh of meshes) {
      mesh.project((u,v) => r.head(...projectFace(r,u,v)));
      const result = mesh.audit();
      assert.equal(result.failed,0,'folded face '+tag);
      triangles += result.triangles;
    }
    const {centres,bridge,map} = spectaclePose(r,f);
    for (const lens of centres) {
      assert.ok(lens.width>0 && map(lens)(0,0).every(Number.isFinite),tag);
      const a = map(lens)(-lens.side*29,0), b = map(bridge)(lens.side*15,0);
      assert.ok(Math.hypot(a[0]-b[0],a[1]-b[1])<.001,'detached bridge '+tag);
    }
    const frame = frameModel({width:1280,height:720},r,324);
    for (const pt of jawProjection(r)) {
      const [,v] = r.head(...pt);
      assert.ok(frame.top+frame.height-v>10,'cropped jaw '+tag);
    }
    poses++;
  }
  state.jaw = state.p.ParamPuff = 0;
  // Measure the central neck opening against the actual collar. The
  // chin must clear the collar on a bow with the jaw fully open.
  function neckGap(r) {
    return projectVest(r,CX,324)[1]-r.head(...faceAnchors(r).chin)[1];
  }
  const gap = neckGap(pose(0,0,0));
  assert.ok(gap>31 && gap<36,'resting neck length');
  state.jaw = 1;
  for (const depth of [0,.5,1]) {
    assert.ok(neckGap(pose(0,-30,0,depth))>5,'chin reached collar');
  }
  state.jaw = 0;
  // Verify the two back locks and the skull edge independently of
  // the painted foreground. A hidden tip can still have a valid mesh.
  const paleTip = r => rearLayerPoint(r,'rear-west',CX-81.42,272.91);
  const sideView = pose(25,0,0);
  const [tx,ty] = paleTip(sideView);
  const [ux] = rearLayerPoint(sideView,'nape-lock-west',CX-42.38,282.88);
  assert.ok(ux-tx>20 && ty-sideView.headY>24,'rear point buried in short fork');
  const dome = new Surface(bobRest,42,46,[0,0,1,1],bobFlow(bobRest));
  for (const direction of [-1,1]) {
    let previous;
    for (let i=0;i<=60;i++) {
      const x = direction*25*Math.cos(Math.PI*i/60);
      const speed = -direction*50*Math.PI*Math.sin(Math.PI*i/60);
      stepFringe(1/120,x,0,0,speed,0,0);
      const r = pose(x,0,0);
      const tip = paleTip(r);
      if (previous) assert.ok(Math.hypot(tip[0]-previous[0],tip[1]-previous[1])<6,'rear point jumped');
      previous = tip;
      dome.project((u,v) => napeVertex(r,u,v,true));
      assert.equal(dome.audit().failed,0,'folded rear crown');
    }
  }
  clearFringeMotion();
  for (const pitch of [-30,0,30]) {
    let last;
    for (let i=-100;i<=100;i++) {
      const x = i/4, f = faceAnchors(pose(x,pitch,0));
      const rolled = faceAnchors(pose(x,pitch,22));
      const points = [f.a.x,f.b.x,f.nose[0],f.mx,f.chin[0]];
      if (last) points.forEach((v,k) => {
        assert.ok(v>last[k] && v-last[k]<.8,'landmark reversal or jump at '+[x,pitch,k]);
      });
      last = points;
      for (const eye of ['a','b']) {
        assert.equal(f[eye].x,rolled[eye].x);
        assert.equal(f[eye].y,rolled[eye].y);
      }
      if (x) assert.ok(x*(f.a.scale-f.b.scale)>0,'far lid should narrow');
    }
  }
  // Hold the turn through a nod. A translated or uniformly scaled
  // expression plate loses both the nose lead and the changing arcs.
  const bang = lockByKey.get('fringe-center');
  for (const side of [-1,1]) {
    const turn = pitch => pose(25*side,pitch,0);
    const atTip = pitch => side*fringeOffset(turn(pitch),bang,...bang.tip)[0];
    assert.ok(atTip(0)>6 && atTip(0)<10,'centre bang crossed too far over the iris');
    assert.ok(fringeOffset(turn(0),bang,...bang.tip)[1]<-4,'far edge dropped onto lash');
    assert.ok(atTip(-24)>atTip(0),'fringe should overlap more on a bow');
    // Measure the projected outline seven model units above the chin.
    // Both views should roll up sooner on the far cheek, with a longer
    // unbroken slope on the visible side towards the ear.
    const contour=jawProjection(turn(0));
    const [cx,cy]=contour.reduce((a,b)=>a[1]>b[1]?a:b);
    const spans=contour.filter(p=>p[1]>=cy-7).map(p=>side*(p[0]-cx));
    const nearWidth=-Math.min(...spans),farWidth=Math.max(...spans);
    assert.ok(nearWidth>17 && nearWidth<25 && farWidth>11 && farWidth<18,
      'flat or pinched chin at '+side);
    assert.ok(nearWidth>1.2*farWidth,'jaw lost its side profile');
    // A correct chin can still lead into a square corner under the ear.
    // Sample horizontal sections of the actual outline in head space.
    // The upper third must still be widening as it approaches the ear.
    for (const pitch of [-18,0,18]) {
      const r=turn(pitch), line=jawProjection(r);
      const [x0,y0]=line.reduce((a,b)=>a[1]>b[1]?a:b);
      const reach=(dir,y)=>{
        const crossings=[];
        for (let i=1;i<line.length;i++) {
          const [x1,y1]=line[i-1], [x2,y2]=line[i];
          if ((y1>y)===(y2>y)) continue;
          crossings.push(dir*(mix(x1,x2,(y-y1)/(y2-y1))-x0));
        }
        assert.equal(crossings.length,2,'broken cheek outline');
        return Math.max(...crossings);
      };
      const [lower,middle,upper]=[20,40,60].map(h=>reach(-side,y0-h));
      const run=(upper-middle)/(middle-lower);
      assert.ok(upper-middle>9 && run>.39 && run<.8,'abrupt jaw corner at '+[side,pitch]);
      // Only the outer rim of the far ear should peek past the cheek.
      const [ex,ey]=earLocal(r,side,side<0?291.6:478,208);
      const visible=side*(ex-x0)-reach(side,ey);
      assert.ok(visible>3 && visible<10,'far ear buried or detached at '+[side,pitch]);
      const cheek=reach(side,y0-52)-reach(side,y0-42);
      assert.ok(cheek>1.4 && cheek<4,'flat or flared cheek under outer lash');
    }
    for (const pitch of [-30,0,30]) {
      const f = faceAnchors(turn(pitch));
      const mouth = MANIFEST.mouth_center[0]+f.mx;
      assert.ok(side*(f.nose[0]-mouth)>5 && side*(mouth-f.chin[0])>3,
        'nose, lips and chin lost their depth order');
      const [near,far] = side>0 ? [f.a,f.b] : [f.b,f.a];
      assert.ok(far.scale/near.scale<.74 && far.scale/near.scale>.6);
      for (const eye of [near,far]) {
        const lid = lidGeometry(1,0,0,eye);
        const corners = lid.outer.x+lid.inner.x;
        assert.ok(eye===near ? corners<-2 : corners>2,'flat eyelid chord');
        for (const gaze of [-1,0,1]) {
          const iris = irisPose(eye===f.a?1:-1,gaze,0,eye);
          assert.ok(iris.x>lid.outer.x && iris.x<lid.inner.x && iris.width>0);
        }
        const closed = lidGeometry(0,1,0,eye);
        assert.deepEqual(closed.upper,closed.lower,'open seam in a blink');
      }
    }
  }
  // Simulate a fast reversal and let the same tip settle without
  // resetting the springs. Its fine neighbour inherits the same motion.
  const moving = pose(-17,0,0);
  const tipX = () => fringeOffset(moving,bang,...bang.tip)[0];
  const still = tipX();
  for (let i=0;i<30;i++) stepFringe(1/120,25-42*(i+1)/30,0,0,-168,0,0);
  const delay = tipX()-still;
  assert.ok(delay>6 && delay<15,'turning fringe should trail the eye');
  for (let i=0;i<240;i++) stepFringe(1/120,-17,0,0,0,0,0);
  assert.ok(Math.abs(tipX()-still)<1,'fringe did not settle');
  clearFringeMotion();
  // Project the actual side-lock plates without a canvas. Check both
  // draw order and orientation during a reversal, including a held nod.
  const plates = new Map(), savedCut = lookCut, savedLayers = state.layerVisible;
  const flags = Object.fromEntries(spiralCuts.map(cut=>[cut.key,true]));
  state.layerVisible = {...flags,ponytail_left:true,'tail-mint':true,'curl-east':true,'back hair':true};
  const grids = new Map();
  lookCut = (id,rect,cols,rows,paint,project) => {
    if (!grids.has(id)) grids.set(id,new Surface(rect,cols,rows,[0,0,1,1]));
    const grid = grids.get(id);
    grid.project(project);
    assert.equal(grid.audit().failed,0,'folded '+id);
    plates.set(id,project);
  };
  const originalRenderer = renderer;
  renderer = {bobView:'',domeInk:false};
  MANIFEST.overrides = [];
  state.layerVisible['temple-east']=state.layerVisible['temple-return-east']=true;
  assert.ok(useSoftBob());
  // Opposite sides of a coil must catch light at different times. The
  // shade can move across its plate but never change the alpha mask.
  const lit=(r,key,a=0,b=0)=>waveLightPose(r,'tail-'+key,a,b);
  for(const sign of [-1,1]){
    const profile=pose(25*sign,0,0), bow=pose(25*sign,-23,0);
    assert.ok(lit(profile,'upper').dx*lit(profile,'low').dx<0,'flat coil at profile');
    assert.ok(lit(bow,'upper').dy>lit(profile,'upper').dy+4,'static ribbon shadow');
    assert.ok(lit(bow,'low').dy<lit(profile,'low').dy,'lower fold follows upper light');
    for(const key of ['upper','mid','low']){
      const shade=lit(bow,key,sign,-sign);
      assert.ok(shade.gain>0 && shade.gain<=1);
      assert.ok(Math.abs(shade.dx)<=8 && Math.abs(shade.dy)<12,'unbounded light');
    }
    const main=capTuning.get('temple-east'),short=capTuning.get('temple-tip-east');
    for(const r of [profile,bow]){
      const a=crownPoint(r,main,432,239),b=crownPoint(r,short,441,232);
      const drop=(a[1]-b[1])*Math.cos(r.headRotation)-(a[0]-b[0])*Math.sin(r.headRotation);
      assert.ok(drop>3*r.headScale,'silver point crossed the short tip');
    }
  }
  let separation = 0, previousTip;
  for (let i=0;i<=96;i++) {
    const x = 25*Math.sin(Math.PI*i/48), y = -24*Math.sin(Math.PI*i/96);
    stepPhysics(1/120,1,x,y,-x*.62,0,false);
    const r = pose(x,y,-x*.62,.5);
    plates.clear();
    renderOrnament(r,true);
    const upper = plates.get('wave-tail-upper-mint'), low = plates.get('wave-tail-low-mint');
    assert.ok(upper && low && plates.size===9);
    assert.deepEqual(upper(0,0),low(0,0),'unbound side lock');
    separation = Math.max(separation,Math.abs(phys.rootAngle-phys.tipAngle));
    for (const key of ['hem-west','side-tip-west','temple-wing-west']) {
      softBobEdge(r,capTuning.get(key),null);
    }
    drawTempleSlip(r);
    assert.equal(plates.size,13,'missing cheek layer');
    const wing = plates.get('bob-curve-temple-wing-west');
    const start = crownPoint(r,capTuning.get('temple-wing-west'),283,115);
    assert.deepEqual(wing(283,115).slice(0,2),start.slice(0,2),'free hook lost its root');
    const tip = wing(269,227);
    if (previousTip)assert.ok(Math.hypot(tip[0]-previousTip[0],tip[1]-previousTip[1])<9,
      'loose hook jumped on reversal');
    previousTip = tip;
  }
  assert.ok(separation>1,'tip moved rigidly with the root');
  const order = [...plates.keys()];
  for (const [back,front] of [['return-upper','upper-mint'],['return-mid','mid'],['return-low','low-mint']]) {
    assert.ok(order.indexOf('wave-tail-'+back)<order.indexOf('wave-tail-'+front));
  }
  // Only the free end should move when the wisp reverses independently.
  // Probe the rendered positions, including the underlying tail transform.
  const held = pose(-20,-8,0);
  const strand = capDynamics.get('tail-return-upper');
  const sampleWave = () => {
    plates.clear();
    renderOrnament(held,true);
    const outer = plates.get('wave-tail-return-upper');
    const upper = plates.get('wave-tail-upper-mint');
    assert.deepEqual(outer(4,-4),upper(4,-4),'wisp slid off the tie');
    return [upper(49,50),outer(34,89),plates.get('wave-tail-low-mint')(22,112),
      plates.get('wave-tail-end')(9,197)];
  };
  const savedVelocity = strand.tipV;
  strand.tipV = -4;
  const outgoing = sampleWave();
  strand.tipV = 4;
  const returning = sampleWave();
  strand.tipV = savedVelocity;
  assert.deepEqual(outgoing[0],returning[0]);
  assert.deepEqual(outgoing[2],returning[2]);
  assert.ok(outgoing[1][0]-returning[1][0]>4,'outer strand stuck to first fold');
  // Repeat the same turn and stop. No reset or time-driven flutter
  // while the head holds its pose, even after a fast reversal.
  const atRest = () => {
    for(let i=0;i<360;i++)stepPhysics(1/120,1,-20,-8,0,0,false);
    return sampleWave();
  };
  const rest = atRest();
  for(const fps of [30,60,120]){
    for(const sign of [1,-1]){
      for(let i=1;i<=fps/5;i++)
        stepPhysics(1/fps,1,sign*(40*i/(fps/5)-20),-8,0,0,false);
    }
    const stop = sampleWave();
    stepPhysics(.1,1,-20,-8,0,0,false);
    const later = sampleWave();
    assert.ok(Math.abs(later[1][0]-stop[1][0])>1,'wisp froze at a stop');
    const settled = atRest();
    for(let j=0;j<rest.length;j++)assert.ok(
      Math.hypot(...settled[j].map((a,k)=>a-rest[j][k]))<.01,'hair drift at '+fps);
  }
  // Only the unadorned bob needs the wider crown. Keep the forehead
  // parting and the lower seam on their original projections.
  const frontBob=pose(0,0,0), turnedBob=pose(25,0,0);
  assert.equal(bobSpread(frontBob,0,110),0);
  assert.equal(bobSpread(frontBob,100,219),0);
  assert.ok(bobSpread(frontBob,-100,110)<-9);
  assert.ok(bobSpread(frontBob,100,110)>bobSpread(turnedBob,100,110));
  for(const key of ['hat','catEars','hairStyle']){
    const previous=state[key];
    state[key]=key==='hairStyle'?'long':true;
    assert.equal(bobSpread(frontBob,100,110),0);
    assert.equal(bobCrownRise(frontBob,55),0);
    state[key]=previous;
  }
  // Shoulder motion at fixed head angles should move a loose tip more
  // than the heavy hem. A cut, a reset or a steady pose creates no gust.
  const hook=capDynamics.get('temple-wing-west'),hem=capDynamics.get('hem-west');
  const shift=(fps,vertical)=>{
    clearFringeMotion();
    const drive=(d,dt=1/fps)=>stepPhysics(dt,1,-20,-8,0,0,false,
      {x:18+(vertical?0:d),y:vertical?d:0});
    drive(0);
    assert.equal(hook.tip,0);
    for(let i=1;i<=fps/2;i++)drive(8*i/fps);
    const tip=hook.tip;
    assert.ok(Math.abs(tip)>.02 && Math.abs(tip)>1.4*Math.abs(hem.tip),'rigid layers');
    for(let i=0;i<3*fps;i++)drive(4);
    assert.ok(Math.abs(hook.tip)<.001 && Math.abs(strand.tip)<.001,'motion at rest');
    drive(-12,.25);
    assert.ok(Math.abs(hook.tip)<.001,'impulse after pause');
    return tip;
  };
  for(const vertical of [false,true]){
    const tip=shift(120,vertical);
    for(const fps of [30,60])assert.ok(Math.abs(shift(fps,vertical)-tip)<.001);
  }
  clearFringeMotion();
  // Isolate pitch at the tie. The loose point must drop through the
  // reversal even when the skull has already returned to level.
  for(const fps of [30,60,120]){
    const nod=(pitch,frames)=>{
      for(let i=0;i<frames;i++)stepPhysics(1/fps,1,0,pitch,0,0,false);
      const r=pose(0,pitch,0);
      plates.clear();
      drawSideWave(r,(x,y)=>[x,y],0,0);
      const outer=plates.get('wave-tail-return-upper');
      assert.deepEqual(outer(4,-4),plates.get('wave-tail-upper-mint')(4,-4));
      return [...outer(34,89),lit(r,'upper').dy,lit(r,'low').dy];
    };
    const level=nod(0,3*fps),bottom=nod(-20,3*fps),rise=nod(0,fps/30);
    assert.ok(bottom[1]>level[1]+9 && rise[1]>level[1]+1 && rise[1]<bottom[1]);
    assert.ok(rise[2]>0 && rise[2]<bottom[2] && rise[3]<0 && rise[3]>bottom[3],
      'curl highlights snapped back at '+fps);
    nod(0,3*fps).forEach((v,k)=>assert.ok(Math.abs(v-level[k])<.01,'drift after bow'));
  }
  clearFringeMotion();
  // The silver end clears the ear before reaching the jaw. A bow
  // brings it level with the chin without dropping onto the collar.
  for(const pitch of [0,-20]){
    for(let i=0;i<360;i++)stepPhysics(1/120,1,25,pitch,0,0,false);
    const r=pose(25,pitch,0);
    softBobEdge(r,capTuning.get('hem-west'),null);
    const [x,y]=plates.get('bob-curve-hem-west')(334,281);
    const [cx,cy]=r.head(...faceAnchors(r).chin);
    assert.ok(x<cx-15 && x>cx-48,'unbound cheek tip');
    assert.ok(pitch===0 ? cy-y>6 && cy-y<18 : Math.abs(cy-y)<5,'tip missed the jaw');
  }
  clearFringeMotion();
  state.layerVisible['tail-mint']=state.layerVisible['tail-low']=false;
  plates.clear(); renderOrnament(pose(0,0,0),true);
  assert.ok(plates.has('wave-tail-upper') && !plates.has('wave-tail-low'));
  state.layerVisible.ponytail_left=false;
  plates.clear(); renderOrnament(pose(0,0,0),true);
  assert.equal(plates.size,0);
  lookCut=savedCut; state.layerVisible=savedLayers;
  MANIFEST.overrides=['tail-mid'];
  assert.ok(!useSideWave(),'custom coil ignored');
  MANIFEST.overrides=['temple-tip-east'];
  const customPlane={plane:{}};
  assert.equal(cheekSilver(customPlane),customPlane.plane,'overpainted a custom cheek');
  MANIFEST.overrides=['hem-west'];
  assert.ok(!useSoftBob(),'custom side lock ignored');
  MANIFEST.overrides=[];
  renderer=originalRenderer;
  for(let i=0;i<360;i++)stepPhysics(1/120,1,0,0,0,0,false);
  for (const a of [phys.rootAngle,phys.midAngle,phys.tipAngle])assert.ok(Math.abs(a)<.001,'tail drift');
  clearFringeMotion();
  state.poseLock = false;
  let peak = 0;
  function track(x,y,seconds) {
    state.targetMouse = {x,y};
    for (let i=0;i<seconds*120;i++) {
      followPointer(1/120);
      const p = state.p;
      stepPhysics(1/120,1,p.ParamAngleX,p.ParamAngleY,p.ParamAngleZ,1,false);
      peak = Math.max(peak,Math.abs(phys.rollBend));
    }
    return state.p.ParamAngleZ;
  }
  const level = track(.73,0,1);
  track(-.73,0,1);
  assert.ok(track(.73,-.59,1)>level+4,'low diagonal should bank more');
  track(0,0,2);
  assert.ok(peak>1 && peak<15,'unbounded fringe swing');
  for (const v of [state.p.ParamAngleX,state.p.ParamAngleY,state.p.ParamAngleZ,
    phys.rollBend,phys.rollFree,phys.gazeX,phys.gazeY]) assert.ok(Math.abs(v)<.001,'residual drift');

  // The Canvas fallback resolves the antialiased rear lock into a
  // temporary crop before placing that crop on the transparent stage.
  const stage = Object.create(SkinRenderer.prototype);
  stage.camera = {scale:2,x:-500.25,y:9.75};
  stage.canvas = {width:900,height:900};
  stage.hairPlate = {canvas:{},resetTransform(){},clearRect(){},setTransform(){}};
  stage.software = () => {};
  let dx,dy;
  stage.g = stage.hairShade = {
    save(){}, restore(){}, resetTransform(){dx=dy=0;},
    getTransform:() => ({e:stage.camera.x-317,f:stage.camera.y-42}),
    setTransform(a,b,c,d,x,y){dx=x;dy=y;},
    drawImage(img,u,v,w,h,left,top){
      assert.equal(left+dx+317,Math.floor(440*2+stage.camera.x)-2);
      assert.equal(top+dy+42,Math.floor(88*2+stage.camera.y)-2);
    }
  };
  stage.softwareHair({vertices:[440,88,0,0,0,0,512,268,0,0,0,0]},null,{});
  assert.equal(dx,-317);
  console.log({poses,triangles,peak,folds:0});
}
new Function('MANIFEST','assert',source+'\n('+check.toString()+')()')(manifest,assert);
