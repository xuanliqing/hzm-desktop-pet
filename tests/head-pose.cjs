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
