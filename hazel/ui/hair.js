    // Boundaries traced in the coordinates of the supplied 834 x 822 cut.
    // West/east refer to the drawing. L and R refer to the character.
    // The last mask owns junction pixels. Draw from the back to the front.
    const capCuts=[
      ['crown-core','发顶 · 中央分缝','Hair_Parting','M382 5 Q406 32 394 79 L387 106 L377 115 H422 L410 94 Q401 56 451 4 L439 -2Z',0,8,51,.43,21,.78],
      ['bob-west','侧发 · 右内扣发尖','Hair_Side_Mid_R',
        'M0 0H401 Q297 40 207 151 Q98 299 156 515 L267 645 246 813 H0Z',
        -1,82,245,2.2,12.8,.73],
      ['bob-east','侧发 · 左内扣发尖','Hair_Side_Mid_L',
        'M395 0 H834 V819 H550 L569 623 C737 436 704 103 395 0Z',
        1,80,236,2.45,13.1,.7],
      ['hem-west','侧发 · 右颈后尖束','Hair_Side_Lower_R',
        'M94 453 Q88 559 148 642 Q187 658 239 639 L249 804 H123 Q82 622 94 453Z',
        -1,152,258,3.41,9.73,.66],
      ['hem-east','侧发 · 左颈后尖束','Hair_Side_Lower_L',
        'M757 417 Q765 556 684 648 L665 688 L736 736 790 666 Q808 552 757 417Z',
        1,151,231,3.25,10.81,.61],
      ['side-tip-west','侧发 · 右外翘短束','Hair_Side_Outer_R',
        'M0 480 Q66 500 87 430 C85 508 88.5 608 115.7 624.8 Q119.9 626.5 115.6 627.2 C118.2 659 114.27 691 142.6 707.94 L158 710.1 V740 H0Z',
        -1,135,239,3.9,9.04,.67],
      ['side-tip-east','侧发 · 左外翘短束','Hair_Side_Outer_L',
        'M765.2 372 C796.2 466 789.9 539.6 767.1 594.8 Q761.1 623.4 747 652.1 Q742.2 666.1 736.7 678.7 L766 708 H834 V390Z',
        1,149,218,3.4,9.81,.58],
      // The small forks leave the temple before the larger bob turns
      // behind the ear. Both are cuts from the supplied frontal plate.
      ['temple-wing-west','鬓角 · 右外缘回钩','Hair_Side_Wing_R',
        'M76.1 358.7 C71.9 390 84.69 422.64 79.77 452.23 C65.79 484.96 40.98 524.52 40.94 556.98 '+
        'C40.44 576.72 44.4 592.4 58.9 596.42 L59.2 602 L53 605 L10 561 L26.8 503 C46 471 55 425 76.1 358.7Z',
        -1,121,199,3.45,10.45,.57],
      ['temple-wing-east','鬓角 · 左外缘回钩','Hair_Side_Wing_L',
        'M754 341 C751.21 386.4 755.1 428.08 761.34 441.69 C784.8 484.34 796.78 562.7 785.08 606.04 '+
        'C782.72 624.84 776.14 636.1 771.26 642.13 Q764.8 650.39 758.25 646.74 C757.71 650.11 762.98 652.19 766.73 651.94 L771.6 652.22 '+
        'L792.1 662.84 Q813.9 605.13 812.68 565.2 C815.55 509.34 786.72 405.2 754 341Z',
        1,122,217,3.05,8.91,.74],
      ['temple-west','鬓角 · 右前长束','Hair_Side_Front_R',
        'M398 66 C392 4 266 9 160 218 C110 314 70 395 103 513 C118 568 160 629 201 663 '+
        'Q214 669 220 665 L208 642 L286 648 L257 467 L307 238 L397 109Z',
        -1,41,218,2.55,14.74,.64],
      ['temple-east','鬓角 · 左前长束','Hair_Side_Front_L',
        'M400 80 C424 -63 692 91 709 351 C741 466 772 572 631 655 Q609 670 583 678 '+
        'L549 618 L613 314 L541 166 L399 103Z',
        1,42,211,2.8,14.22,.64],
      ['curl-east','耳后 · 左回卷','Hair_Side_Curl_L',
        'M762 540 Q711 639 634.5 659.7 L549 687 L516 822 H684 L756 615Z',
        1,188,269,2.8,9.12,.64],
      ['temple-tip-west','鬓角 · 右贴颊尖发','Hair_Side_Tips_R',
        'M119 375 C121 491 163 557 241 609 L284 594 L222 414 L218 184 C158 238 116 309 119 375Z',
        -1,131,201,2.45,12.35,.54],
      ['temple-tip-east','鬓角 · 左贴颊尖发','Hair_Side_Tips_L',
        'M688 271 C717 435 677 588 569 637 L538 604 L587 282 L612 163 Q665 198 688 271Z',
        1,132,208,2.2,12.62,.56],
      // One source mask for both sides of the silver crown. Sample only
      // its pigment into the bob. It has no part, spring or draw order.
      ['dome-pigment',null,null,
        'M0 0 H387 Q412 45 393 77 C371 14 274 15 164 171 Q113 244 74 369 L46 449 H0Z '+
        'M406 0 H834 V440 L799 455 Q742 244 667 158 C564 14 428 -28 405 65 L399 65Z'],
      ['ridge-west','发根 · 右侧暗面','Hair_Root_R',
        'M388 98 C375 47 332 63 251 163 Q326 93 388 101Z',
        -1,22,52,.64,22,.8],
      ['ridge-east','发根 · 左侧暗面','Hair_Root_L',
        'M409 96 Q425 48 491 85 Q538 111 585 170 Q503 85 408 99Z',
        1,22,53,.72,21.5,.8],
      ['wisp-west','外沿 · 右细发','Hair_Stray_R',
        'M147 141 Q98 220 73 255 C41 292 59 371 32.5 478 L30 504 H0 V144Z',
        -1,55,162,4.96,8.8,.5],
      ['wisp-east','外沿 · 左细发','Hair_Stray_L',
        'M769 314 Q789 377 804 438 C815 500 824 570 811 605 Q807 629 791 638 L834 677 V247Z',
        1,93,210,5.1,8.61,.54]
    ].map(([key,label,role,path,side,hinge,end,travel,frequency,damping])=>
      ({key,label,role,path,side,hinge,end,travel,frequency,damping}));

    // Sample each real cut, including the two separated curls. Store the
    // outlines in model coordinates. Re-projecting these rows with the
    // actual hinge follows both texture edits and the lag of a moving tip.
    function lockOutline(spec){
      const img=partSheets.get(spec.key),{width:w,height:h}=img;
      if(spec.outline&&spec.outlineSource===img)return spec.outline;
      // An unpacked PSD edit loads as HTMLImageElement. Only generated
      // sheets are canvases. Rebuild the outline if the user swaps a cut.
      const source=img.getContext?img:partCanvas(w,h);
      const ctx=source.getContext('2d',{willReadFrequently:true});
      if(source!==img)ctx.drawImage(img,0,0);
      const alpha=ctx.getImageData(0,0,w,h).data;
      spec.outlineSource=img;
      const left=[],right=[];
      const base=layerMeta['front hair'];
      for(let y=0;y<h;y+=8){
        const edge=(x,step)=>{
          while(x>=0&&x<w&&alpha[4*(w*y+x)+3]<110)x+=step;
          return x;
        };
        const a=edge(0,1),b=edge(w-1,-1);
        if(a>b)continue;
        const py=base.y+(spec.t+y+.5)/DENSITY;
        left.push([base.x+(spec.l+a)/DENSITY,py]);
        right.push([base.x+(spec.l+b+1)/DENSITY,py]);
      }
      return spec.outline=left.concat(right.reverse());
    }

    // A single contact field for all overlapping locks. Blur its painted
    // opacity only, never the head or line art. The shadow follows the
    // wearer's jaw and both temples, with light fixed above screen right.
    const rearField=[-158,6,316,300];
    function rearShadow(r){
      if(!state.layerVisible['back hair']||!state.fringeShadow||renderer.rearLight===false)return null;
      const [x0,y0,w,h]=rearField;
      const d=1.5;
      const canvas=id=>{
        if(!materialSheets.has(id))materialSheets.set(id,partCanvas(w*d,h*d));
        return materialSheets.get(id);
      };
      const blockers=canvas('rear-blockers'),map=canvas('rear-contact');
      const ink=blockers.getContext('2d'),g=map.getContext('2d');
      const c=Math.cos(r.headRotation)/r.headScale,s=Math.sin(r.headRotation)/r.headScale;
      const reach=1-.15*r.pitch;
      const dx=(-1.86*c+4.48*s)*reach,dy=(4.48*c+1.86*s)*reach;
      ink.resetTransform();ink.clearRect(0,0,blockers.width,blockers.height);
      ink.setTransform(d*c,-d*s,d*s,d*c,
        d*(dx-x0-c*r.headX-s*r.headY),d*(dy-y0+PIVOT_Y+s*r.headX-c*r.headY));
      if(state.layerVisible['front hair']){
        for(const spec of boundHair.values()){
          if(!spec.key.startsWith('temple-')||state.layerVisible[spec.key]===false)continue;
          const owner=spec.side<0?'temple-west':'temple-east';
          if(!castsHairShadow(owner))continue;
          const near=arSmoothstep((-spec.side*r.yaw+.14)/.89);
          const spread=spec.side*(1.15+3.05*near);
          const wing=spec.key.startsWith('temple-wing');
          ink.beginPath();
          for(const [x,y] of lockOutline(spec)){
            const point=crownPoint(r,spec,x,y);
            ink.lineTo(point[0]+spread,point[1]);
          }
          ink.closePath();
          ink.fillStyle=wing?'#302633c2':'#302633';
          ink.fill();
        }
      }
      if(state.layerVisible.face&&state.layerVisible['face-skin']){
        ink.beginPath();
        for(const p of jawProjection(r)){
          const [x,y]=r.head(...p);
          ink.lineTo(x,y);
        }
        ink.closePath();ink.fillStyle='#352936e0';ink.fill();
      }
      // Both convolutions use the union of the blockers, preventing
      // several overlaid locks from making the crease opaque.
      g.clearRect(0,0,map.width,map.height);
      g.save();g.globalAlpha=.147;
      g.filter='blur('+(d*6.2*reach)+'px)';
      g.drawImage(blockers,d*.51*dx,d*.51*dy);
      g.globalAlpha=.115;g.filter='blur('+(d*1.32*reach)+'px)';
      g.drawImage(blockers,0,0);g.restore();
      // The silver cap and temple lie on the same visible surface.
      // Only loose ends over the ear and the jaw can shade the lining.
      // Cut the contact field after filtering, in the head's own frame.
      g.save();
      g.globalCompositeOperation='destination-in';
      const receiver=g.createLinearGradient(0,(181-y0)*d,0,(225-y0)*d);
      receiver.addColorStop(0,'rgba(0,0,0,0)');
      receiver.addColorStop(.52,'rgba(0,0,0,.17)');
      receiver.addColorStop(1,'#000');
      g.fillStyle=receiver;
      g.fillRect(0,0,map.width,map.height);g.restore();
      return map;
    }

    // Draw before the body, eyes, cheek and ornament. Only the underlying
    // hair can receive this material. The destination alpha stays intact.
    function shadeRearHair(r){
      const image=rearShadow(r);
      if(!image)return;
      const [x0,y0,w,h]=rearField;
      renderer.surface('rear-contact',image,[CX+x0,y0,w,h],1,1,r.head,
        {dynamic:true,blend:'multiply'});
      return image;
    }

    // Feather only the lighting material at the knot. The underlying
    // hair stays opaque, even between the two reflected strands.
    function knotFeather(g,mode,y,rx,ry,stopsAlpha,x=79,angle=-.29){
      g.save();
      g.translate(x,y);
      g.rotate(angle);
      g.scale(rx,ry);
      g.globalCompositeOperation=mode;
      g.fillStyle=stops(g.createRadialGradient(0,0,0,0,0,1),stopsAlpha);
      g.fillRect(-1,-1,2,2);
      g.restore();
    }

    // On the tied side, the underside turns into the knot instead of
    // continuing the loose bob's horizontal reflection across its root.
    // The two UVs share the same tangent at (79,200) in skull space.
    function paintKnotReturn(g){
      knotFeather(g,'destination-out',200,20,37,
        [[0,'#ffffffff'],[.43,'#fffffff4'],[.72,'#ffffff87'],[1,'#ffffff00']]);
      const x=49,y=155,w=62,h=92;
      const patch=partCanvas(w*DENSITY,h*DENSITY);
      const ink=patch.getContext('2d');
      ink.setTransform(DENSITY,0,0,DENSITY,-x*DENSITY,-y*DENSITY);
      ink.fillStyle=stops(ink.createLinearGradient(75,170,82,222),
        [[0,'#5a505b00'],[.36,'#5b515d05'],[.55,'#55495a29'],[.78,'#45384b90'],[1,'#4a414c9e']]);
      ink.fillRect(x,y,w,h);
      ink.fillStyle=stops(ink.createLinearGradient(69,181,78,219),
        [[0,'#48354a00'],[.48,'#382a4028'],[.86,'#37293d14'],[1,'#49354900']]);
      ink.fill(new Path2D('M63 170 Q73 187 72.5 203 Q71 198 69 197 '+
        'C75 210 74 216 74 220 Q76 207 70 189 Q73 192 73 193 Q69 179 63 170Z'));
      ink.fillStyle=stops(ink.createLinearGradient(72,179,78,227),
        [[0,'#eadad600'],[.42,'#e9cfd40d'],[.77,'#ffe2ce21'],[1,'#ecd2cc00']]);
      ink.fill(new Path2D('M67 175 Q75 191 74.5 204 Q74.2 200 72.6 198 '+
        'C77 214 76 218 74 228 Q77 219 77.3 211 Q77 192 67 175Z'));
      knotFeather(ink,'destination-in',200,19,36,
        [[0,'#ffffffff'],[.45,'#ffffffff'],[.72,'#ffffff9f'],[1,'#ffffff00']]);
      g.drawImage(patch,x,y,w,h);
      knotFeather(g,'source-over',225,15,16,
        [[0,'#7b6879cb'],[.31,'#70636db7'],[.68,'#6b5a673b'],[1,'#5d4f6100']],84,-.12);
    }

    // On the tied side the fork sits on a separate curved lock. Carry
    // the turn of the light into this cut in its own brush coordinates.
    // Its upper fold and lower reflected tip converge at the hair tie.
    function gatherLight(r){
      if(renderer.domeInk===false||r.yaw>=-.046)return null;
      const cache='gather-ink',rect=groups.get('rear-gather').rect;
      let atlas=materialSheets.get(cache);
      if(!atlas){
        const [x,y,w,h]=rect;
        atlas=partCanvas(w*DENSITY,h*DENSITY);
        materialSheets.set(cache,atlas);
        const g=atlas.getContext('2d');
        g.setTransform(DENSITY,0,0,DENSITY,(CX-x)*DENSITY,-y*DENSITY);
        const fold=(curve,axis,ramp)=>{
          g.fillStyle=stops(g.createLinearGradient(...axis),ramp);
          g.fill(new Path2D(curve));
        };
        g.fillStyle=stops(g.createLinearGradient(102,99,93,251),
          [[0,'#62545e00'],[.37,'#594c5927'],[.68,'#5d515f69'],[.86,'#4a414e74'],[1,'#86717518']]);
        g.fillRect(51,80,84,197);
        fold('M68 111 C88 128 109 170 106 199 Q104 190 99 185 '+
          'C106 209 97 217 98 232 Q96 227 96 220 Q91 241 65 254Z',
          [84,130,95,237],[[0,'#5e515e00'],[.4,'#6955630f'],[.73,'#433a4d78'],[1,'#49404b25']]);
        fold('M86 131 C109 158 119 186 110 215 Q111 206 107 198 '+
          'C114 187 100 151 86 131Z',[89,139,110,214],
          [[0,'#f2e9ee00'],[.60,'#f4ece752'],[1,'#e5d9ce00']]);
        fold('M112 151 C122 188 112 223 92 245 Q108 230 111 224 '+
          'Q108 236 99 245 Q130 228 119 160Z',[105,158,116,240],
          [[0,'#503f5300'],[.48,'#4e425551'],[.83,'#4f415660'],[1,'#4e425500']]);
        fold('M75 181 Q94 199 88 226 Q92 200 75 181Z',[80,184,89,229],
          [[0,'#eedadc00'],[.65,'#eadfd368'],[1,'#eaded000']]);
        knotFeather(g,'destination-out',197,12,17,
          [[0,'#00000029'],[.35,'#00000024'],[.84,'#0000000b'],[1,'#00000000']]);
        knotFeather(g,'source-over',223.8,11.5,12.5,
          [[0,'#514552bb'],[.42,'#50445093'],[.72,'#584d563e'],[1,'#635a6000']],84,-.23);
        fold('M81 207 C84 210 86.4 217 85.9 222 Q86.7 220 86.5 218 Q87.2 222 84 233 Q95 217 81 207Z',
          [88,210,84,230],[[0,'#63596100'],[.43,'#51455a59'],[.7,'#46374949'],[1,'#50425100']]);
        fold('M86 202 C93 214 90 224 88 229 Q89 220 88 218 Q90 219 89 221 Q91 213 86 202Z',
          [88,207,87,235],[[0,'#eee0db00'],[.46,'#efd6cb2f'],[.65,'#dfcccc24'],[1,'#eee4d800']]);
      }
      const roll=arSmoothstep((.06-Math.sin(r.headRotation))/.47);
      const gain=arSmoothstep((-r.yaw-.046)/.79)*(.48+.48*roll);
      return {atlas,gain,dx:.8*roll+.12*looseEnd('rear-gather'),dy:1.65*r.pitch};
    }

    // This surface sits in front of the first spiral. The same projected
    // field is attached to it in a second pass, without tinting the bead.
    function renderRearGather(r,cast){
      if(!state.layerVisible['back hair']||!state.layerVisible['rear-gather'])return;
      const map=(x,y)=>gatherVertex(r,x,y);
      const tone={aa:true,domeDetail:gatherLight(r)};
      if(renderer.gl&&!cast){renderDetailGroup('rear-gather',map,tone);return;}
      const [x,y,w,h]=rearField;
      const light=()=>renderer.surface('rear-contact',cast,[CX+x,y,w,h],1,1,r.head,
        {dynamic:true,blend:'multiply',clip:9});
      if(renderer.gl){
        renderDetailGroup('rear-gather',map,{...tone,mask:9});
        light();
      }else{
        // Isolate the tuft for source-atop in Canvas. Reusing this small
        // scratch surface avoids copying the full transparent stage.
        const {scale,x:tx,y:ty}=renderer.camera;
        const dest=renderer.g,buf=renderer.hairShade;
        const [ox,oy]=r.head(CX+55,171);
        const pad=Math.ceil(142*r.headScale*scale);
        if(buf.canvas.width<2*pad)buf.canvas.width=2*pad;
        if(buf.canvas.height<2*pad)buf.canvas.height=2*pad;
        buf.resetTransform();buf.clearRect(0,0,2*pad,2*pad);
        // Match stage pixel centres for both lighting states. A fractional
        // blit would resample the tip and move its silhouette on toggles.
        const left=Math.round(ox*scale+tx)-pad,top=Math.round(oy*scale+ty)-pad;
        buf.setTransform(scale,0,0,scale,tx-left,ty-top);
        renderer.g=buf;
        try{renderDetailGroup('rear-gather',map,tone);if(cast)light();}
        finally{renderer.g=dest;}
        dest.save();dest.resetTransform();
        dest.drawImage(buf.canvas,0,0,2*pad,2*pad,left,top,2*pad,2*pad);
        dest.restore();
      }
    }

    // Locate the ink separating the inner temple lock from the two
    // panels behind it, measured on the original 4x plate. Coordinates
    // are distances from the part, not a new screen-space silhouette.
    const templeRims=[
      [[0,50],[1.5,45.7],[5,42],[8.25,40],[13.4,38.6],[17.6,38.27],
       [22,38.58],[27,39.91],[32,41.79],[37,44],[40.75,46],[46.75,50],
       [55,56],[59.25,60],[65,66],[69.75,72],[74,78],[78.25,84],[82,90],
       [85.75,96],[88.75,102],[91.75,108],[94.5,114],[97,120],[99.5,126],
       [101.5,132],[103.75,138]],
      [[0,54.5],[2.25,48],[4.25,44],[6.75,40],[11,36],[14.75,34.3],
       [20,33.45],[25.5,34],[29,34.84],[33.75,36],[39.25,38],[43.5,40],
       [47.5,42],[51.25,44],[54.75,46],[58.25,48],[61,50],[63.75,52],
       [66.25,54],[68.75,56],[71.25,58],[73.75,60],[80.25,66],[85.5,72],
       [90.25,78],[94.5,84],[98.25,90],[101.75,96],[105.25,102],[108.25,108],
       [110.5,114],[113,120],[115.5,126]]
    ];

    function templeInk(side){
      const p=templeRims[side<0?0:1],edge=new Path2D();
      const xy=([x,y])=>[(132+side*x)*3,(y-25.8)*3];
      edge.moveTo(...xy(p[0]));
      for(let i=1;i<p.length;i++)edge.lineTo(...xy(p[i]));
      return edge;
    }

    // Complete the return with a common tangent before it meets the lower
    // split. Keep the two halves asymmetric, following the painted bob.
    function templeFork(edge,west){
      if(west){
        edge.bezierCurveTo(71.5,366.5,66.42,388.7,68.8,412.28);
        edge.bezierCurveTo(70.75,431.85,75.27,450.18,77.34,467.65);
        edge.bezierCurveTo(81.7,504.58,92.26,545.32,116.88,582.45);
        edge.bezierCurveTo(136.6,611.2,177.59,637.7,210.4,645.52);
        edge.quadraticCurveTo(225.15,649.54,253,650);
      }else{
        edge.bezierCurveTo(766.7,345.95,768.58,381.34,762.84,422.76);
        edge.bezierCurveTo(758.77,452.24,756.73,463.49,755.98,480.28);
        edge.bezierCurveTo(754.16,520.91,741.03,555.9,715.3,586.8);
        edge.bezierCurveTo(686.42,622.62,636,659.17,578,668.2);
      }
    }

    // Extend the existing fine outline where the original painting only
    // has a solid fill. This is local ink, fixed in the material coordinates.
    function lineTempleFork(g,west,l,t,scale){
      const p=templeRims[west?0:1].at(-1);
      const line=new Path2D();
      line.moveTo((132+(west?-1:1)*p[0])*3,(p[1]-25.8)*3);
      templeFork(line,west);
      g.save();
      g.setTransform(scale,0,0,scale,-l,-t);
      g.globalCompositeOperation='source-atop';
      // The painted silver fork and the temple are continuous through
      // the join. Ink only the exposed lower return. Extending it upwards
      // crosses the bright, narrow hook when the head rolls past centre.
      g.strokeStyle=stops(g.createLinearGradient(0,west?461:447,0,west?567:559),[
        [0,'#56505200'],[.32,'#605e6054'],[.57,'#5f595b66'],
        [.81,'#5450523e'],[1,'#534f5100']]);
      g.lineWidth=3.17;
      g.stroke(line);
      g.restore();
    }

    // Transfer the shared line to the lock that actually owns it.
    // Retain the original pixel colours, including antialiasing.
    function traceTempleInk(ctx,owner,raw,scale,side){
      const west=side<0,suffix=west?'west':'east';
      const index=key=>capCuts.findIndex(p=>p.key===key+'-'+suffix);
      const temple=index('temple'),arc=capCuts.findIndex(p=>p.key==='dome-pigment'),bob=index('bob');
      const edge=templeInk(side);
      const {width:w,height:h}=ctx.canvas;
      templeFork(edge,west);
      if(west)edge.lineTo(285,666);
      edge.lineTo(396,662);edge.closePath();
      ctx.resetTransform();ctx.clearRect(0,0,w,h);
      ctx.setTransform(scale,0,0,scale,0,0);ctx.fill(edge);
      ctx.lineWidth=1.72;ctx.lineJoin='round';ctx.stroke(edge);
      const mask=ctx.getImageData(0,0,w,h).data;
      const lip=index('hem'),outer=index('side-tip');
      const wing=index('temple-wing');
      const valid=new Set([temple,arc,bob,outer,lip,wing]);
      const limit=Math.min(w*h,Math.floor((west?223:226)*DENSITY)*w);
      for(let k=0;k<limit;k++){
        if(!raw[4*k+3]||!valid.has(owner[k]))continue;
        // The narrow bridge of original paint across the centre notch
        // belongs to the parting, including the few pixels above the fork.
        const d=side*(k%w/DENSITY-132),v=Math.floor(k/w)/DENSITY;
        if(d>=-.65&&d<(west?18:20)&&v<28){
          // Preserve a continuous arc over the part. The short bridge
          // comes from the original mass above the inner ink line.
          const junction=arSmoothstep((d-.6)/(west?16.3:18));
          const crest=west?29.1:29.35-3.27*arSmoothstep(d/14);
          if(v+25.8>=mix(crest-.88,west?37.75:32.89,junction)){
            owner[k]=d<1.65?0:temple;
            continue;
          }
        }
        if(mask[4*k+3]>=153)owner[k]=temple;
        else if(owner[k]===temple)owner[k]=v>150?lip:bob;
      }
    }

    const crownSections=capCuts.filter(p=>p.key!=='curl-east'&&p.key!=='dome-pigment');
    const capTuning=new Map(crownSections.map(p=>[p.key,p]));
    for(const spec of crownSections)capDynamics.set(spec.key,{...spec,x:0,v:0,tip:0,tipV:0});
    const shineLocks=['fringe-left','fringe-right','fringe-center'];
    const boundHair=new Map();
    const hairRoles={
      'fringe-left':'Hair_Front_R','fringe-right':'Hair_Front_L','fringe-center':'Hair_Front_C',
      'fringe-thread-left':'Hair_Front_Strands_C','fringe-thread-right':'Hair_Front_Strands_L',
      'rear-base':'Hair_Back_Main',
      'rear-west':'Hair_Back_R','rear-east':'Hair_Back_L','rear-mint':'Hair_Back_InnerGreen',
      'rear-gather':'Hair_Back_Gather_L','nape-tie':'Hair_Back_Tie_L',
      'nape-lock-west':'Hair_Nape_Fold_R','nape-lock-east':'Hair_Nape_Fold_L',
      'side-mint':'Hair_Inner_Side_L','ahoge':'Ahoge_Main','hair-shadow':'Hair_Front_Shadow',
      'tail-root':'Ponytail_Root','tail-upper':'Ponytail_Spiral_Outer','tail-mid':'Ponytail_Spiral_Outer_Mid',
      'tail-low':'Ponytail_Spiral_Outer_Low','tail-end':'Ponytail_Tips','tail-mint':'Ponytail_Spiral_Inner',
      'bow-0-silk':'Ribbon_Tail_Front','bow-1-silk':'Ribbon_Tail_Back',
      'bead-0-body':'Ornament_Cherry_Front','bead-1-body':'Ornament_Cherry_Front_Upper'
    };

    // A hook crosses a second tip on the silver plate. Its continuous
    // dark ink belongs to the hook. Restore the narrow band behind that
    // ink by matching the two visible rims row by row, in atlas space.
    // Only fill the display underlap. Every PSD pixel has a single owner.
    function bridgeSideTip(g,l,t,scale){
      const {width:w,height:h}=g.canvas;
      const image=g.getImageData(0,0,w,h),rgba=image.data;
      const top=Math.round(644*scale)-t,base=Math.round(654.1*scale)-t;
      const x0=Math.round(756*scale)-l,x1=Math.round(772*scale)-l;
      const rim=y=>{
        let x=x1;
        while(x>x0&&rgba[4*(y*w+x)+3]<90)x--;
        return x;
      };
      const a=rim(top),b=rim(base);
      if(a<=x0||b<=x0)return;
      for(let y=top+1;y<base;y++){
        const u=(y-top)/(base-top),xEdge=mix(a,b,u),right=Math.ceil(xEdge);
        for(let x=x0;x<=x1;x++){
          const k=4*(y*w+x);
          if(x>right){rgba[k+3]=0;continue;}
          // Follow the ink inward, keeping the antialiased outer edge.
          const offset=right-x;
          for(let c=0;c<4;c++){
            const v=mix(rgba[4*(top*w+a-offset)+c],rgba[4*(base*w+b-offset)+c],u);
            rgba[k+c]=c===3&&!offset?v*(1+xEdge-right):v;
          }
        }
      }
      g.putImageData(image,0,0);
    }

    // Even out just the thick spot at the junction of the temple ink
    // and the hook. Keep the original antialias coverage and highlight.
    function finishHookRoot(ink,left,top){
      const {width,height}=ink.canvas;
      const image=ink.getImageData(0,0,width,height);
      for(let j=0;j<height;j++){
        const y=25.8+(j+top+.5)/DENSITY;
        const weight=.96*arSmoothstep((y-157)/13)*(1-arSmoothstep((y-183)/14));
        if(!weight)continue;
        const u=y-172;
        const edge=-122.26-.287*u+.0012*u*u;
        for(let i=0;i<width;i++){
          const k=4*(j*width+i),d=245.4+(i+left+.5)/DENSITY-CX-edge;
          if(!image.data[k+3]||d>2.2)continue;
          const tone=mix(145,78,arSmoothstep((d+.58)/.65))+128*arSmoothstep((d-.23)/.68);
          const a=weight*(1-arSmoothstep((d-1.3)/.87));
          image.data[k]=mix(image.data[k],tone,a);
          image.data[k+1]=mix(image.data[k+1],tone+1.5,a);
          image.data[k+2]=mix(image.data[k+2],tone+1,a);
        }
      }
      ink.putImageData(image,0,0);
    }

    // Three ends of the original matte contain isolated opaque samples
    // along the final few texels. Refit just these short contours, using
    // atlas coordinates at 4x. No pose or colour sampling from the stage.
    function finishHookTip(ink,spec){
      const profiles={
        'temple-tip-east':{
          clip:[750,825,53,13],
          path:'M783.7 824.9 L799.7 824.9 C789 829.7 772 835.5 757.8 831.7 '+
            'C768.5 831.4 775.2 829.7 783.7 824.9Z',
          tint:null
        },
        'temple-wing-west':{
          clip:[55,789,29,13],
          path:'M58 789 H64.8 Q69.1 795.6 78.1 796.9 '+
            'Q66.1 799.2 58 789Z',
          tint:'#414544'
        },
        'temple-wing-east':{
          clip:[1009,859,42,14],
          path:'M1031.3 859 H1046.8 C1035.3 869.9 1019.1 873.5 1011.1 862.5 '+
            'C1018.6 866.1 1025.1 863.5 1031.3 859Z',
          tint:'#444747'
        }
      };
      const p=profiles[spec.key];
      if(!p)return;
      const scale=DENSITY/4;
      const edge=new Path2D(p.path);
      ink.save();
      ink.setTransform(scale,0,0,scale,-spec.left,-spec.top);
      ink.beginPath();ink.rect(...p.clip);ink.clip();
      ink.globalCompositeOperation='source-over';
      ink.clearRect(...p.clip);
      ink.fillStyle=p.tint||stops(ink.createLinearGradient(0,825,0,832),
        [[0,'#b4adac'],[1,'#877e7e']]);
      ink.fill(edge);
      ink.restore();
    }

    // Two fine points next to the cherry have holes and stray opaque
    // samples from the original matte. Reconstruct only their exposed
    // edges at atlas resolution, without altering the editable source.
    function finishSilverEdge(g,spec){
      const outer=spec.key==='side-tip-east';
      const {left,top}=spec,d=DENSITY/3;
      // Only the thin sliver along the outside needs to be reconstructed.
      // Keep both halves of the original fork and the interior pigment.
      const edge=new Path2D(outer
        ?'M767.28 646.4 Q758.04 663.98 737.05 678.6'
        :'M739.91 672 Q736.46 683.6 729.16 693.13 C728.92 687.67 733.33 678.88 735.71 671.31');
      const cut=new Path2D(edge);
      if(outer)cut.quadraticCurveTo(744.15,656.47,755.61,646.4);
      cut.closePath();
      const area=new Path2D(outer?'M755.61 646.4 H782 V689 H732 Q746 659 755.61 646.4Z'
        :'M720 670 L739.91 672 H753 V702 H720Z');
      g.save();g.setTransform(d,0,0,d,-left,-top);
      g.clip(area);
      g.globalCompositeOperation='destination-in';g.fillStyle='#fff';g.fill(cut);
      g.globalCompositeOperation='destination-over';
      g.fillStyle=outer?'#b7b1b2':'#a39fa2';
      g.fill(cut);
      g.globalCompositeOperation='source-over';
      g.strokeStyle=stops(g.createLinearGradient(0,outer?644:674,0,outer?657:689),[
        [0,'#49454800'],[.42,'#565052de'],[1,'#524d51ee']]);
      g.lineWidth=outer?1.22:1.03;g.stroke(edge);
      g.restore();
    }

    // One ownership map also drives the atlas audit. Release it after
    // building the textures. No runtime mask for a separate outer lock.
    function classifyCrown(){
      const source=materialSheets.get('crown'),w=source.width,h=source.height;
      const ctx=partCanvas(w,h).getContext('2d',{willReadFrequently:true});
      ctx.drawImage(source,0,0);
      const raw=ctx.getImageData(0,0,w,h).data;
      const owner=new Uint8Array(w*h);
      const bounds=capCuts.map(()=>[w,h,-1,-1]);
      const scale=DENSITY/3;
      for(let k=0;k<owner.length;k++)owner[k]=k%w<396*scale?1:2;
      // Cut the fork before the flyaways and the tiny bridge. Trace the
      // temple last so turning the fork away never takes the upper rim.
      const order=capCuts.map((_,i)=>i);
      const priority=spec=>spec.side===0?3:spec.key.startsWith('wisp')?2:
        spec.key.startsWith('temple-wing-')?1:0;
      order.sort((a,b)=>priority(capCuts[a])-priority(capCuts[b]));
      for(const j of order){
        const spec=capCuts[j];
        ctx.resetTransform();ctx.clearRect(0,0,w,h);
        ctx.setTransform(scale,0,0,scale,0,0);
        ctx.fill(new Path2D(spec.path));
        const mask=ctx.getImageData(0,0,w,h).data;
        for(let k=0;k<owner.length;k++){
          if(mask[k*4+3]<128||!raw[k*4+3])continue;
          if(spec.key.startsWith('ridge')&&raw[4*k]>162)continue;
          owner[k]=j;
        }
      }
      for(const side of [-1,1])traceTempleInk(ctx,owner,raw,scale,side);
      // The ink across the temple is one continuous stroke. A strip of
      // 1–4 source texels used to travel on the lower bob, away from the
      // wing that owns it. Reassign it before deriving masks and bounds.
      const idFor=key=>capCuts.findIndex(p=>p.key===key);
      const west=idFor('bob-west'),east=idFor('side-tip-east');
      const westWing=idFor('temple-wing-west'),eastWing=idFor('temple-wing-east');
      const shoulder=idFor('bob-east');
      for(let v=Math.floor(308*scale);v<=480*scale;v++){
        // Continue the tied side upwards to the same point, without
        // leaving a horizontal end where the two source cuts meet.
        const longitude=774.65-(373.5-v/scale)*.53;
        for(let u=0;u<94*scale;u++){
          const a=v*w+u,b=(v+1)*w-1-u;
          if(owner[a]===west&&raw[4*a+3]&&v>=381*scale)owner[a]=westWing;
          const upper=owner[b]===shoulder&&w-1-u<longitude*scale;
          if((upper||owner[b]===east)&&raw[4*b+3])owner[b]=eastWing;
        }
      }
      // Trace the two loose strands through the gap to the silver cap.
      // The ink leaves the shoulder at different latitudes on the two
      // sides. Each row keeps all its original coverage and pigment.
      const splitWisp=(side,stations)=>{
        const suffix=side<0?'west':'east';
        const arc=idFor('dome-pigment'),wisp=idFor('wisp-'+suffix);
        const d=DENSITY/4;
        let j=1;
        for(let row=0;row<stations.at(-1)[0]*d;row++){
          const y=row/d;
          while(y>stations[j][0])j++;
          const [y0,x0]=stations[j-1],[y1,x1]=stations[j];
          const cut=mix(x0,x1,arClamp((y-y0)/(y1-y0),0,1))*d;
          for(let i=0;i<224*d;i++){
            const u=side<0?i:w-1-i,k=w*row+u;
            if((owner[k]!==arc&&owner[k]!==wisp)||!raw[4*k+3])continue;
            owner[k]=y>=stations[0][0]&&(u+.5-cut)*side>=0?wisp:arc;
          }
        }
      };
      splitWisp(-1,[[223,171],[240,162],[260,150.8],[274,141.7],[302,126],
        [342,102],[382,85],[417,74],[451,62],[482,48]]);
      splitWisp(1,[[450,1038],[469,1042],[488,1045.6],[501,1049.4],[515,1053.8],
        [538,1058.6],[570,1066],[600,1076]]);
      const dome=idFor('dome-pigment');
      const endsAt=Math.floor(158*DENSITY)*w;
      for(let k=0;k<owner.length;k++)if(raw[k*4+3]){
        // The two lower turns share an old cut with slivers of silver
        // above the ear. Route those texels to the dome, not the tips.
        if(k<endsAt&&(owner[k]===west||owner[k]===shoulder))owner[k]=dome;
        const b=bounds[owner[k]],u=k%w,v=Math.floor(k/w);
        if(u<b[0])b[0]=u;if(v<b[1])b[1]=v;
        if(u>b[2])b[2]=u;if(v>b[3])b[3]=v;
      }
      return {raw,owner,bounds,w,h,scale};
    }

    function buildCrownSections(base){
      const {raw,owner,bounds,w,h,scale}=classifyCrown();
      for(const [i,p] of capCuts.entries()){
        const [l,t,r,b]=bounds[i];
        if(l>r)throw Error('Empty crown mask '+p.key);
        if(p.key==='dome-pigment'){
          materialSheets.set(p.key,domePalette(raw,w,h,owner,i,base));
          continue;
        }
        const W=r-l+1,H=b-t+1;
        const plane=partCanvas(W,H),g=plane.getContext('2d',{willReadFrequently:true});
        const layer=g.createImageData(W,H);
        for(let y=0;y<H;y++)for(let x=0;x<W;x++){
          const k=(t+y)*w+x+l;
          if(owner[k]!==i)continue;
          const o=4*(y*W+x);
          for(let c=0;c<4;c++)layer.data[o+c]=raw[4*k+c];
        }
        g.putImageData(layer,0,0);
        if(p.key==='temple-west'||p.key==='temple-east')lineTempleFork(g,p.side<0,l,t,scale);
        const id=p.key==='curl-east'?'curl-lock':p.key==='crown-core'?'crown':'cap-'+p.key;
        const rect=[base[0]+l/DENSITY,base[1]+t/DENSITY,W/DENSITY,H/DENSITY];
        const group=createGroup(id,'front hair',p.label,rect,Math.ceil(W/24),Math.ceil(H/24));
        const part=registerPart(group,p.key,p.label,plane,{role:p.role});
        part.x=Math.round(base[0]*DENSITY)+l;part.y=Math.round(base[1]*DENSITY)+t;
        if(p.key==='curl-east')continue;
        const loose=p.key.startsWith('wisp');
        const pad=loose?2:Math.ceil(DENSITY*1.73);
        const left=Math.max(0,l-pad),top=Math.max(0,t-pad);
        const width=Math.min(w,r+1+pad)-left;
        const height=Math.min(h,b+1+pad)-top;
        const mask=partCanvas(width,height),ink=mask.getContext('2d');
        ink.drawImage(plane,l-left,t-top);
        ink.globalCompositeOperation='source-in';
        ink.fillStyle='white';ink.fillRect(0,0,width,height);
        const alpha=ink.getImageData(0,0,width,height),v=alpha.data;
        for(let j=3;j<v.length;j+=4)if(v[j])v[j]=255;
        if(!loose){
          // Two 1-D dilations produce a gap-free overlap without duplicating
          // an outline or changing the opacity of the antialiased silhouette.
          for(const step of [1,width]){
            const a=v.slice();
            for(let y=0;y<height;y++)for(let x=0;x<width;x++){
              const j=(top+y)*w+left+x,k=(y*width+x)*4+3;
              if(v[k]||owner[j]<=i||!raw[4*j+3]||capCuts[owner[j]].key==='curl-east')continue;
              const neighbour=capCuts[owner[j]];
              if(!outsideTemple(p)&&outsideTemple(neighbour))continue;
              if(neighbour.key.startsWith('wisp-')&&
                (y+top)/DENSITY>(p.side<0?68:124))continue;
              // Pad the root only. Carry a narrow strip of pigment into
              // the joint, tapering to zero before the hook opens.
              const paired=p.key.startsWith('temple-wing-')&&neighbour.key.startsWith('temple-');
              const depth=paired?Math.round(pad*(1-arSmoothstep(((y+top)/scale-420)/31))):pad;
              // The narrow undercurl remains exposed after the larger rim
              // turns away. Its filter border cannot borrow a wisp or arc.
              if(forkBacking(p.key)&&outsideTemple(neighbour)&&!forkBacking(neighbour.key))continue;
              if(!behindBeads.has(p.key)&&behindBeads.has(neighbour.key))continue;
              const u=step===1?x:y,max=step===1?width:height;
              for(let d=1;d<=depth;d++)if((u>=d&&a[k-4*d*step])||(u+d<max&&a[k+4*d*step])){
                v[k]=255;break;
              }
            }
          }
        }
        ink.putImageData(alpha,0,0);
        const rectDraw=[base[0]+left/DENSITY,base[1]+top/DENSITY,width/DENSITY,height/DENSITY];
        boundHair.set(p.key,{...p,l,t,left,top,width,height,rect:rectDraw,mask,plane:partCanvas(width,height)});
      }
    }

    // Fit coverage from the original opacity integral along a short
    // tangent, once when building the material. Treat each side of a fork
    // independently. A fibre narrower than three texels is left intact.
    function polishHairRim(plane){
      const ink=plane.getContext('2d',{willReadFrequently:true});
      const {width:w,height:h}=plane;
      const frame=ink.getImageData(0,0,w,h);
      const out=frame.data,src=out.slice();
      // The profile can turn through 90 degrees. Switch scan axes at
      // 45 degrees so a steep diagonal never becomes a wide soft filter.
      const sweep=(width,height,step,line)=>{
        const edges=new Float32Array(width*height);
        const indices=[];
        for(let v=0;v<height;v++){
          const row=line*v+3;
          for(let u=3,k=row+step*3;u<width-3;u++,k+=step){
            const sign=src[k]>=128?1:-1;
            if((src[k-step]>=128)===(sign===1))continue;
            const f=sign*step,start=sign===1?k:k-step;
            if(src[start-3*f]>8||src[start+2*f]<247)continue;
            const sum=(src[start-2*f]+src[start-f]+src[start]+src[start+f])/255;
            const i=v*width+u;
            edges[i]=u*sign+2-sum;
            indices.push(i);
          }
        }
        for(const idx of indices){
          const u=idx%width,v=(idx/width)|0;
          if(v<4||v>=height-4)continue;
          const sign=Math.sign(edges[idx]);
          let slope=0,area=0,weight=0,span=0;
          for(let j=-4;j<=4;j++){
            const row=idx+j*width;
            let best=Infinity;
            const range=Math.min(Math.abs(j)+1,u,width-1-u);
            for(let d=-range;d<=range;d++){
              const e=edges[row+d];
              if(e*sign<=0)continue;
              const delta=(e-edges[idx])*sign;
              if(Math.abs(delta)<Math.abs(best))best=delta;
            }
            if(!Number.isFinite(best))continue;
            const b=5-Math.abs(j);
            weight+=b;
            slope+=b*j*best;
            span+=b*j*j;
            area+=b*best;
          }
          if(weight!==25)continue;
          const tangent=slope/span,shift=area/weight;
          if(Math.abs(tangent)>1||Math.abs(shift)>.95)continue;
          const edge=edges[idx]*sign+shift;
          for(let d=-2;d<=1;d++){
            const k=line*v+3+step*(u+d);
            const centre=.5+sign*(u+d+.5-edge);
            const coverage=arClamp(centre-.375*tangent,0,1)+arClamp(centre-.125*tangent,0,1)
              +arClamp(centre+.125*tangent,0,1)+arClamp(centre+.375*tangent,0,1);
            const alpha=Math.round(63.75*coverage);
            if(!src[k]&&alpha){
              const old=k+step*sign;
              const paint=src[old]?old:old+step*sign;
              for(let c=1;c<=3;c++)out[k-c]=src[paint-c];
            }
            out[k]=alpha;
          }
        }
      };
      sweep(w,h,4,w*4);
      sweep(h,w,w*4,4);
      ink.putImageData(frame,0,0);
    }

    // Reconstruct coverage along the *tangent* of a hard cut. The colour
    // owner is unchanged, including on a transparent stage. Only work on
    // edges with a solid side and an empty side across five atlas pixels.
    // This skips the painted antialiasing, narrow filaments and fork tips.
    function refineCutCoverage(plane){
      const {width:w,height:h}=plane;
      const ink=plane.getContext('2d',{willReadFrequently:true});
      const image=ink.getImageData(0,0,w,h),out=image.data,src=out.slice();
      const stride=w*4;
      for(let y=2;y<h-2;y++){
        for(let x=2,k=y*stride+11;x<w-2;x++,k+=4){
          const a=src[k];
          if(a!==0&&a!==255)continue;
          const gx=src[k+4]-src[k-4],gy=src[k+stride]-src[k-stride];
          if(Math.max(Math.abs(gx),Math.abs(gy))<252)continue;
          const across=Math.abs(gx)>=Math.abs(gy);
          const normal=across?4*Math.sign(gx):stride*Math.sign(gy);
          const along=across?stride:4;
          // Orient the five parallel scans from empty to solid.
          let area=0,weight=0,slant=0;
          for(let j=-2;j<=2;j++){
            const t=k+j*along;
            if(src[t-normal*2]>7||src[t+normal*2]<248)continue;
            const sum=(src[t-normal]+src[t]+src[t+normal])/255-1;
            const importance=3-Math.abs(j);
            weight+=importance;
            area+=importance*sum;
            slant+=importance*j*sum;
          }
          if(weight<7)continue;
          // Approximate analytical pixel coverage of the fitted line.
          // Limit redistribution to the two pixels touching the contour.
          const position=area/weight;
          const slope=Math.min(1,Math.abs(slant)/12);
          const cover=(arClamp(position-.375*slope,0,1)+arClamp(position-.125*slope,0,1)
            +arClamp(position+.125*slope,0,1)+arClamp(position+.375*slope,0,1))*.25;
          const alpha=Math.round(cover*255);
          if(!a&&alpha){
            for(let j=k-3;j<k;j++)out[j]=src[j+normal];
          }
          out[k]=alpha;
        }
      }
      ink.putImageData(image,0,0);
    }

    // Retain the original short split but let the dome alone draw the
    // upper contour. This is a fixed cut in source UV, not pose opacity.
    function trimParting(ink,spec){
      const {width,height,left,top}=spec;
      const data=ink.getImageData(0,0,width,height);
      for(let x=0;x<width;x++){
        const at=245.4+(left+x+.5)/DENSITY;
        const edge=crestEdge(at)[0]-25.8;
        for(let y=0;y<height;y++){
          const gap=(top+y+.5)/DENSITY-edge;
          if(gap>=7)break;
          const distance=at-377.4;
          // Seat the short right return inside the outer contour. Its
          // painted end used to cut across the outline at high pitch.
          const returnEnd=arSmoothstep((distance-1)/13);
          const shelf=arSmoothstep((-distance-18)/10);
          const shoulder=arSmoothstep((Math.abs(distance)-10)/17);
          const inset=2.72-1.1*shoulder+2.03*returnEnd+1.15*shelf;
          const trim=arSmoothstep((gap-inset)/2.12);
          const i=4*(y*width+x);
          data.data[i+3]*=trim;
        }
      }
      ink.putImageData(data,0,0);
    }

    let capRevision=0;
    function crownGuide(){
      // Source colours are shared, depth is fixed independently of yaw.
      // Changing camera side must never swap the underlying material.
      const key='combined-crown';
      let sheet=materialSheets.get(key);
      if(sheet&&!crownSections.some(spec=>groups.get(parts.get(spec.key).group).dirty))return sheet;
      const {w,h}=layerMeta['front hair'];
      if(!sheet){sheet=partCanvas(w*DENSITY,h*DENSITY);materialSheets.set(key,sheet);}
      const g=sheet.getContext('2d',{willReadFrequently:true});
      sheet.rear??=partCanvas(sheet.width,sheet.height);
      const back=sheet.rear.getContext('2d');
      g.clearRect(0,0,sheet.width,sheet.height);
      for(const spec of boundHair.values()){
        const group=groups.get(parts.get(spec.key).group);
        group.dirty=false;
        if(outsideTemple(spec)||spec.key.startsWith('temple-wing-')||state.layerVisible[spec.key]===false)continue;
        g.drawImage(partSheets.get(spec.key),spec.l,spec.t);
      }
      // Only the rear islands carry a tiny bleed from the same
      // source plate. The camera-facing side never borrows a rear edge.
      back.globalCompositeOperation='copy';back.drawImage(sheet,0,0);
      back.globalCompositeOperation='source-over';
      for(const spec of boundHair.values()){
        if(!outsideTemple(spec)||state.layerVisible[spec.key]===false)continue;
        back.drawImage(partSheets.get(spec.key),spec.l,spec.t);
      }
      // Bake ownership into the colour at atlas resolution once per edit.
      // Filtering two independent masks caused thin edges to sparkle at
      // fractional zoom. Premultiplication must precede mip generation.
      for(const spec of boundHair.values()){
        const {l,t,left,top,width,height,mask,plane}=spec;
        const ink=plane.getContext('2d',{willReadFrequently:true});
        ink.globalCompositeOperation='copy';
        ink.drawImage(outsideTemple(spec)?sheet.rear:sheet,left,top,width,height,0,0,width,height);
        // A hook has a movable root. Only it can borrow the underlying
        // rim, never the other way around when the hook rolls underneath.
        if(spec.key.startsWith('temple-wing-')){
          ink.globalCompositeOperation='source-over';
          ink.drawImage(partSheets.get(spec.key),l-left,t-top);
        }
        ink.globalCompositeOperation='destination-in';ink.drawImage(mask,0,0);
        const custom=MANIFEST.overrides.includes(spec.key);
        if(!custom&&['crown-core','temple-west','temple-east'].includes(spec.key))trimParting(ink,spec);
        if(!custom&&spec.key==='side-tip-east')bridgeSideTip(ink,left,top,DENSITY/3);
        const silver=!custom&&(spec.key.startsWith('temple-')||forkBacking(spec.key));
        if(silver)polishHairRim(plane);
        else if(!spec.key.startsWith('wisp'))refineCutCoverage(plane);
        if(!custom){
          if(spec.key==='side-tip-east'||spec.key==='hem-east')finishSilverEdge(ink,spec);
          if(spec.key.startsWith('temple-wing-')||spec.key==='temple-tip-east')finishHookTip(ink,spec);
          if(spec.key==='temple-wing-west')finishHookRoot(ink,left,top);
          finishHairContour(plane,spec.key,left,top);
        }
        if(renderer?.gl){
          const tex=renderer.images.get(plane);
          if(tex){renderer.gl.deleteTexture(tex);renderer.images.delete(plane);}
        }
      }
      sheet.revision=++capRevision;
      groups.get('crown').revision=capRevision;
      return sheet;
    }

    // The top of the ornament must stay in front of the ear-side locks,
    // while the two cheek points remain free to swing over it. Both passes
    // sample the very same edge and sheet for this frame.
    const behindBeads=new Set(['bob-east','side-tip-east','hem-east','wisp-east']);
    // The short blades on either side belong in front of the dome.
    // The lining and the complete fork travel below the cherry.
    function overNape(spec){
      return forkBacking(spec.key)||spec.key.startsWith('wisp-');
    }

    // Continuation of the dome fold on the short grey lock. Measure
    // distances from its own painted edge, so the light turns with the
    // silver strand. Keep a definite break only at the two free points.
    function paintShortFold(g,rect){
      const [left,top]=rect;
      const plate=boundHair.get('side-tip-west').plane;
      const {width:w,height:h}=plate;
      const raw=plate.getContext('2d').getImageData(0,0,w,h).data;
      const image=g.createImageData(w,h);
      for(let j=0;j<h;j++){
        const y=top+(j+.5)/DENSITY;
        if(y<176||y>246)continue;
        let edge=0;
        while(edge<w&&raw[4*(j*w+edge)+3]<60)edge++;
        if(edge===w)continue;
        const blend=arSmoothstep((y-173)/19)*(1-arSmoothstep((y-209)/37));
        const shade=arSmoothstep((y-189)/15)*(1-arSmoothstep((y-207)/13));
        const tone=150-19*shade-13*arSmoothstep((y-216)/19);
        // Trace the original dark line where the inner fold meets the
        // lower tip. Let a soft reflection break it before the tips part.
        const line=-114.5+.024*(y-189)+.0086*Math.max(0,y-207)**2+.016*Math.max(0,y-221)**2;
        const returnLight=arSmoothstep((y-178)/17)*(1-arSmoothstep((y-226)/7));
        for(let i=0;i<w;i++){
          const k=4*(j*w+i),dx=(i-edge)/DENSITY;
          const rim=1-arSmoothstep((dx-1.12)/2.55);
          const inner=arSmoothstep((dx-4)/7);
          const x=left+(i+.5)/DENSITY-CX;
          const across=1-arSmoothstep((Math.abs(x-line)-.46)/1.85);
          const link=across*returnLight;
          const v=mix(tone-43*rim-28*inner,142-22*shade,link*.82);
          image.data[k]=v;image.data[k+1]=v-4;image.data[k+2]=v+3;
          image.data[k+3]=255*mix(blend*(.50+.24*rim+.08*inner),.92,link);
        }
      }
      g.putImageData(image,0,0);
      g.setTransform(DENSITY,0,0,DENSITY,(CX-left)*DENSITY,-top*DENSITY);
      g.fillStyle=stops(g.createLinearGradient(-114,192,-111,237),
        [[0,'#f5dfdc00'],[.38,'#e6dddb31'],[.69,'#fff6f243'],[1,'#ead4d600']]);
      g.fill(new Path2D('M-120.9 187 C-123 212 -116 235 -107 247 Q-114 236 -117.6 215 '+
        'Q-115.9 222 -115.6 221 Q-119 209 -120.9 187Z'));
      g.fillStyle=stops(g.createLinearGradient(-113,182,-110,244),
        [[0,'#4b3e4700'],[.43,'#42344430'],[.83,'#46384532'],[1,'#413b4500']]);
      g.fill(new Path2D('M-115 183 C-113 203 -120 234 -101 240 C-117 233 -111 196 -115 183Z'));
    }

    // The grey reverse of a cheek lock sits beneath the pale hooked end.
    // Follow the grain of each cut separately, including its painted bend.
    // Shapes use normalised local UVs so PSD overrides keep the same pose.
    function paintFoldLight(key,rect){
      const [, ,w,h]=rect,atlas=partCanvas(w*DENSITY,h*DENSITY);
      const g=atlas.getContext('2d');
      if(key==='side-tip-west'&&!MANIFEST.overrides.includes(key)){
        paintShortFold(g,rect);
        return atlas;
      }
      const east=key.endsWith('east'),wing=key.startsWith('temple-wing');
      g.setTransform(atlas.width/100,0,0,atlas.height/100,0,0);
      const fill=(curve,ramp)=>{
        g.fillStyle=stops(g.createLinearGradient(0,0,0,100),ramp);
        g.fill(new Path2D(curve));
      };
      if(wing){
        // Bright on the exposed face, tapering to the much darker lip.
        fill(east?'M-4 9 Q49 41 50 66 Q54 91 -1 100 H-12Z':
          'M108 7 C72 28 4 65 31 84 Q39 94 66 100 H110Z',
          [[0,'#51445600'],[.26,'#66586c07'],[.61,'#60536450'],[.88,'#3e34405c'],[1,'#504d5500']]);
        fill(east?'M16 18 Q96 56 74 81 Q88 62 16 18Z':
          'M76 21 C51 32 3 66 19 81 C17 67 42 43 76 21Z',
          [[0,'#fff4e800'],[.32,'#f8f0ee4a'],[.67,'#e9e5ea25'],[1,'#e3e8e000']]);
      }else{
        // The inner reverse remains dark where the hook peels away.
        g.fillStyle=stops(g.createLinearGradient(0,0,0,100),
          [[0,'#39334400'],[.21,'#443b4d42'],[.49,'#473e4c91'],[.73,'#4f465661'],[1,'#776a7600']]);
        g.fillRect(-4,-4,108,108);
        fill(east?'M101 14 Q67 75 0 97 Q41 50 101 14Z':
          'M50 6 C35 29 61 59 78 71 Q60 66 51 59 Q53 64 62 69 C27 47 32 28 50 6Z',
          [[0,'#493d5000'],[.2,'#5247565f'],[.5,'#43394b53'],[.72,'#473d4e00'],[1,'#51455600']]);
        fill(east?'M84 39 Q74 69 28 84 Q65 67 84 39Z':
          'M25 23 C23 52 51 76 70 84 Q28 54 25 23Z',
          [[0,'#cfb8bd00'],[.36,'#c8b4c01e'],[.7,'#fff1d940'],[1,'#bca7b000']]);
      }
      return atlas;
    }

    function foldLight(r,spec,rect){
      if(renderer.domeInk!==false&&state.hairStyle==='bob'&&!renderer.bobView&&
        (spec.key==='temple-east'||spec.key==='temple-west')&&!MANIFEST.overrides.includes(spec.key)){
        const side=spec.side;
        const turn=side*r.sinYaw;
        return {atlas:strandLight(spec.key,rect),gain:.72+.17*arSmoothstep(-r.pitch),
          dx:side*(4.7*turn-1.85*looseEnd(spec.key)),dy:6.8*r.pitch-2.5*turn};
      }
      if(renderer.domeInk===false||!spec.key.startsWith('side-tip-')&&
         !spec.key.startsWith('temple-wing-'))return null;
      const {side,key}=spec;
      const turn=-side*r.yaw;
      if(turn<=.046)return null;
      const cache='fold-ink-'+key;
      let atlas=materialSheets.get(cache);
      if(!atlas){
        atlas=paintFoldLight(key,rect);
        materialSheets.set(cache,atlas);
      }
      if(key==='side-tip-west'&&!MANIFEST.overrides.includes(key)){
        return {atlas,gain:arSmoothstep((turn-.075)/.74),dx:0,dy:0};
      }
      const tilt=arSmoothstep((.065-side*Math.sin(r.headRotation))/.44);
      const gain=arSmoothstep((turn-.046)/.78)*(.46+.54*tilt)*(side<0?1:.76);
      const tip=looseEnd(key);
      return {atlas,gain,dx:side*(.44*tilt+.08*tip),dy:1.75*r.pitch+.17*tip};
    }

    // From the front the loose side reads as a single long bevel. Only
    // the pointed lining and a fine free hook separate from that edge.
    // Keep the original cuts together when an artist replaces the PSD.
    function useSoftBob(){
      return state.hairStyle==='bob'&&!renderer.bobView&&
        !MANIFEST.overrides?.some(id=>cheekFork(id)||id==='temple-wing-west');
    }

    function softBobEdge(r,spec,shadow){
      const key=spec.key;
      const wing=key==='temple-wing-west',lining=key==='side-tip-west';
      const angle=arSmoothstep(r.yaw/.85),far=arSmoothstep(-r.yaw/.85);
      const a=capDynamics.get(key);
      // At a reversal the backing stays close to the neck. The thin
      // outside lock carries its old tangent past the silver edge.
      const lag=layerMotion(key)*Math.tanh(.76*mix(a.x,a.tip,wing?1:lining?.68:.36));
      const recoil=wing?layerMotion(key)*Math.tanh(a.tipV/3.6):0;
      const c=r.headScale*Math.cos(r.headRotation),s=r.headScale*Math.sin(r.headRotation);
      const point=(x,y)=>{
        const p=crownPoint(r,spec,x,y);
        const h=arSmoothstep((y-(wing?134:198))/(wing?88:81));
        const sweep=wing?-7.2*lag-1.1-7.3*far:-(lining?4.2:5.1)*lag;
        const inner=lining?arSmoothstep((x-302)/32):0;
        // The lining starts its return before the longer silver tip.
        // Keep it just outside the tip once the cheek turns away.
        const reveal=lining?inner*(1.9+3.6*lag):.4;
        const tuck=3.4*inner*(1-far)*(1-angle);
        // The lip leaves the temple below the brow. Keep the upper
        // section seated as the tip opens a gap beside the cheek.
        const lip=wing?3.2*arSmoothstep((y-115)/38)*(1-arSmoothstep((y-165)/35))*(1-far)*(1-angle):0;
        const dx=lip+h*(sweep+(wing?1.45*h*recoil:(lining?1.5:1)-7*angle-10*far+reveal*far-tuck));
        const dy=h*(wing?3-7*far+1.4*lag-1.8*recoil:(lining?-4:9)*angle+
          (lining?(-8+13*inner):6)*far-2.5*lag);
        p[0]+=dx*c-dy*s;p[1]+=dy*c+dx*s;
        if(wing)p[2]*=1-.31*angle;
        else if(!lining)p[2]*=1+.065*far*h+.114*angle*h;
        return p;
      };
      const id='bob-curve-'+key;
      if(wing){
        lookCut(id,[246,113,41,120],12,44,g=>{
          const {fill,wash}=brushLook(g);
          fill('M283 115 C257 146 241 202 267 229 C245 200 271 148 283 115Z',
            wash(250,130,267,229,[[0,'#aba6a9'],[.68,'#d3cdcd'],[1,'#ada8acd6']]),
            wash(260,129,260,227,[[0,'#60545d00'],[.47,'#554e58'],[.87,'#4c464ee8'],[1,'#514a53a0']]),.68);
        },point,{receiver:true,shadow,compact:[6,22]});
      }else if(lining){
        lookCut(id,[259,152,96,137],22,43,g=>{
          const {fill,line,wash}=brushLook(g);
          fill('M278 158 C265 210 303 242 293 273 Q300 267 302 248 '+
            'Q321 257 342 282 Q337 269 338 244 L348 191Z',
            wash(279,204,333,258,[[0,'#8f8a8e'],[.41,'#726c72'],[.67,'#48434d'],[1,'#514c53']]),'#453f4b',.81);
          fill('M284 205 Q300 245 335 256 L339 276 Q301 250 284 205Z',
            wash(303,224,332,272,[[0,'#39354300'],[.68,'#7b9e9a99'],[1,'#b6e3cdc8']]));
          line('M302 232 Q323 259 336 262','#39323d82',.72);
        },point,{compact:[10,22]});
      }else{
        lookCut(id,[258,137,81,149],21,49,g=>{
          const {fill,line,wash}=brushLook(g);
          const shape=fill('M272 139 C253 213 288 266 334 281 Q309 259 302 215 L304 154Z',
            wash(268,150,312,276,[[0,'#c8c3c4'],[.54,'#c1bcbd'],[.82,'#c7c2c1'],[1,'#a39da1']]));
          g.save();g.clip(shape);
          fill('M268 174 C295 237 296 238 335 281 L331 179Z',
            wash(288,209,322,276,[[0,'#756c7529'],[.67,'#635d6782'],[1,'#a49d9f36']]));
          fill('M265 183 Q270 254 318 273 Q271 248 265 183Z','#f7f3eb62');
          line('M274 206 Q280 252 325 276','#776f785b',.73);
          g.restore();
          line('M272 139 C253 213 288 266 334 281 Q309 259 302 215',
            wash(283,158,278,268,[[0,'#50495900'],[.47,'#504959d5'],[1,'#423944']]),.93);
        },point,{compact:[9,23]});
      }
    }

    // Give the long end a single swept edge. The original short point
    // remains on its own spring and can pass across the silver bevel.
    // Keep the editable atlas intact for other looks and PSD overrides.
    function cheekSilver(spec){
      const {plane,rect}=spec;
      if(state.hairStyle!=='bob'||renderer.bobView||
         MANIFEST.overrides.some(id=>id==='temple-east'||id==='temple-tip-east'))return plane;
      if(spec.silverRevision===capRevision)return spec.silver;
      const img=spec.silver??=partCanvas(plane.width,plane.height);
      const g=img.getContext('2d');
      g.save();
      g.globalCompositeOperation='copy';
      g.drawImage(plane,0,0);
      g.setTransform(DENSITY,0,0,DENSITY,-rect[0]*DENSITY,-rect[1]*DENSITY);
      g.lineJoin='round';g.lineCap='round';
      const {wash,line,fill}=brushLook(g);
      g.globalCompositeOperation='destination-out';
      g.fillStyle=wash(0,190,0,212,[[0,'#0000'],[1,'#000']]);
      g.fillRect(405,190,100,66);
      g.globalCompositeOperation='source-over';
      const curve='M498 176 C496 218 468 259 432 239 Q447 241 454 228 Q446 232 438 233 C454 217 466 188 475 174';
      const shape=fill(curve+'Z',wash(0,176,0,248,[[0,'#c4bfc000'],[.16,'#c4bfc0ad'],
        [.31,'#c4bfc0'],[.65,'#cfc9c9'],[.88,'#c5bfc1'],[1,'#a29ba0']]));
      g.save();g.clip(shape);
      fill('M479 163 Q488 208 439 245 Q471 223 479 163Z',
        wash(0,183,0,248,[[0,'#f6ede900'],[.48,'#fff7ed49'],[1,'#fff8f12c']]));
      fill('M497 181 C487 224 468 241 449 249 L499 254Z',
        wash(0,182,0,246,[[0,'#60596a00'],[.71,'#60596a1a'],[1,'#52455865']]));
      line('M491 194 Q478 236 447 244','#756a782b',.75);
      g.restore();
      line(curve,
        wash(0,177,0,245,[[0,'#60566100'],[.44,'#55495569'],[1,'#514952d9']]),.74);
      g.restore();
      if(renderer.gl&&renderer.images.has(img)){
        renderer.gl.deleteTexture(renderer.images.get(img));renderer.images.delete(img);
      }
      spec.silverRevision=capRevision;
      return img;
    }

    function drawCrownSections(r,templeShadow,pass='all',side=0){
      const soft=useSoftBob();
      for(let spec of boundHair.values()){
        // The dark lining goes down before the long silver bevel. Test
        // visibility after choosing the actual piece for this depth.
        if(soft&&spec.key==='hem-west')spec=boundHair.get('side-tip-west');
        else if(soft&&spec.key==='side-tip-west')spec=boundHair.get('hem-west');
        if(state.layerVisible[spec.key]===false)continue;
        if(!state.layerVisible['front hair'])continue;
        if(state.hairStyle==='twin'&&!renderer.bobView&&spec.key.startsWith('temple-wing-'))continue;
        // The pale edge passes in front of the jaw while its dark
        // backing stays behind the ear. Keep their shared projection.
        const under=outsideTemple(spec)&&!(soft&&spec.key==='hem-west');
        if(side&&spec.side!==side)continue;
        if(pass==='front'?under:!under)continue;
        if(pass==='below'&&overNape(spec))continue;
        if(pass==='rim'&&!overNape(spec))continue;
        const receiver=spec.key.startsWith('temple-');
        const owner=spec.side<0?'temple-west':'temple-east';
        const shadow=receiver&&castsHairShadow(owner)?templeShadow:null;
        if(soft&&(spec.key==='hem-west'||spec.key==='side-tip-west'||spec.key==='temple-wing-west')){
          softBobEdge(r,spec,shadow);
          continue;
        }
        const {rect}=spec;
        const plane=spec.key==='temple-east'?cheekSilver(spec):spec.plane;
        const id=spec.key==='crown-core'?'front hair':spec.key;
        const {cols:col,rows:row,flow,compact}=hairGrid(spec,rect);
        const project=(x,y)=>crownPoint(r,spec,x,y);
        const exclude=(under&&behindBeads.has(spec.key))||spec.key==='temple-wing-east'?4:0;
        const mark=receiver&&spec.side>0&&!exclude?8:0;
        renderer.surface(id,plane,rect,col,row,project,{aa:true,shadow,exclude,flow,compact,receiver,mask:mark,
          domeDetail:foldLight(r,spec,rect)});
      }
    }

    const sheen=new Map([
      ['fringe-left',['shine-west','高光 · 右次束','Hair_Front_Highlight_R',.88]],
      ['fringe-right',['shine-east','高光 · 左次束','Hair_Front_Highlight_L',1.16]],
      ['fringe-center',['shine-center','高光 · 中央主束','Hair_Front_Highlight',1]]
    ]);

    // The source stores the mint reflection in the RGB channels of each
    // lock. Reconstruct a neutral silver ground, then solve the inverse of
    // screen blending per channel. Do not move line art with the reflection.
    function separateFringeLight(lock,group){
      const source=materialSheets.get(lock.key);
      const [, ,w,h]=group.rect;
      const {key,label}=lock;
      if(!sheen.has(key)){
        addDrawing(group,key,label,g=>g.drawImage(source,0,0,w,h));
        return;
      }
      const ground=partCanvas(w*DENSITY,h*DENSITY),W=ground.width,H=ground.height;
      const ink=ground.getContext('2d',{willReadFrequently:true});
      ink.drawImage(source,0,0,W,H);
      const base=ink.getImageData(0,0,W,H),light=ink.createImageData(W,H);
      const rgb=base.data,out=light.data;
      for(let y=0;y<H;y++){
        const v=lock.box[1]+y/DENSITY;
        if(v<42||v>110)continue;
        for(let x=0;x<W;x++){
          const j=(y*W+x)*4,r=rgb[j],g=rgb[j+1],b=rgb[j+2];
          if(r<172||g<184||g<r-1||g<b||rgb[j+3]<208)continue;
          if(key==='fringe-center'&&v<61||key==='fringe-right'&&v<47||key==='fringe-left'&&v<56)continue;
          const t=arSmoothstep((g-r+2)/14)*arSmoothstep((g-184)/30);
          const gray=r-10*t;
          const floor=[Math.min(r,gray),Math.min(g,gray-4*t),Math.min(b,gray-5*t)];
          let level=0;
          for(let c=0;c<3;c++){
            const bg=rgb[j+c],f=Math.round(floor[c]);
            rgb[j+c]=f;
            out[j+c]=255*(bg-f)/Math.max(1,255-f);
            level=Math.max(level,out[j+c]);
          }
          if(level<1)continue;
          out[j+3]=level;
          for(let c=0;c<3;c++)out[j+c]=255*out[j+c]/level;
        }
      }
      cleanFringeSeam(lock,base);
      splitEndLocks(key,base,ground,lock,group);
      ink.putImageData(base,0,0);
      registerPart(group,key,label,ground);
      const [id,title,role]=sheen.get(key);
      const plane=partCanvas(W,H);
      plane.getContext('2d',{willReadFrequently:true}).putImageData(light,0,0);
      const glint=createGroup(id,'front hair',title,group.rect,group.cols,group.rows);
      registerPart(glint,id,title,plane,{role,blend:'screen',attached:key});
    }

    // The matte used to include a wedge of the other lock's dark rim.
    // Blend into the local ash first, then taper the hand-drawn line out
    // at the junction. The source plate and the six source cuts stay intact.
    function cleanFringeSeam(lock,base){
      const {data,width,height}=base;
      if(lock.key==='fringe-center'){
        for(let y=0;y<height;y++){
          const v=lock.box[1]+y/DENSITY;
          if(v<95||v>120)continue;
          const amount=arSmoothstep((v-96)/10)*(1-arSmoothstep((v-112)/6));
          const start=103.54+.036*(v-113);
          for(let x=0;x<width;x++){
            const u=lock.box[0]+x/DENSITY;
            if(u>107)break;
            const i=4*(y*width+x);
            const t=amount*(1-arSmoothstep((u-start-.32)/1.54));
            if(!t||!data[i+3])continue;
            const dark=arSmoothstep((u-start+.04)/1.04);
            const value=mix(201,129,dark);
            for(let c=0;c<3;c++)data[i+c]=mix(data[i+c],value-(c?4:0),t);
            data[i+3]*=1-arSmoothstep((v-108)/6)*arSmoothstep((start-u)/.48);
          }
        }
      }else if(lock.key==='fringe-left'){
        for(let y=0;y<height;y++){
          const v=lock.box[1]+y/DENSITY;
          if(v<169)continue;
          for(let x=0;x<width;x++)data[(y*width+x)*4+3]*=1-arSmoothstep((v-169)/4.7);
        }
      }
    }

    // Use the same local affine light band in both renderers. As the
    // lock rounds the temple a smaller, fainter section faces the light.
    // Only the reflection moves through these UVs. The ink stays put.
    function fringeLight(r,lock){
      const [id,,,factor]=sheen.get(lock.key);
      const lag=hairDynamics.get(lock.key);
      const wind=Math.tanh((lag.tip-lag.root)*.20);
      const gain=layerMotion(id)*factor;
      const centre=lock.margin*50;
      const far=Math.max(0,lock.margin*r.yaw);
      const roll=Math.sin(r.headRotation);
      const slope=(.089*r.yaw-.15*roll-.034*wind-.032*lock.margin*r.pitch)*gain;
      const dx=(-6.18*r.yaw+1.42*wind+1.46*r.pitch*lock.margin-2.9*roll)*gain;
      const dy=(-4.32*r.pitch+.97*wind+.81*far)*gain+slope*centre;
      return {
        u:132+centre-lock.box[0],v:82-lock.box[1],dx,dy,slope,
        width:1+gain*(.076-.089*far-.047*r.yaw*r.yaw),
        height:1+gain*(.09+.117*r.pitch-.145*far-.085*lock.margin*roll),
        energy:arClamp(1-gain*(.35*far+.11*r.yaw*r.yaw+.10*Math.max(0,-r.pitch)
          +.059*wind*lock.margin+.065*lock.margin*roll),.41,1)
      };
    }

    // A contact is cast onto the actual preceding, visible strands.
    // Do not include the common root. Its apparent width is a drawing
    // boundary, while the fork farther down has a real depth difference.
    function lockContact(r,part,end=null){
      if(!castsHairShadow(part.key))return null;
      const a=hairDynamics.get(part.key);
      const v=end?looseEnd(end.key)*.48:Math.tanh((a.tip-a.root)*.17);
      const thin=end||part.parent,centre=!!part.wrap;
      const near=Math.max(0,-part.margin*r.yaw);
      // During a reversal both neighbours can be in flight. Interpolate the
      // actual support height so the contact does not jump across zero yaw.
      const first=hairDynamics.get(part.parent||(centre?'fringe-left':'fringe-center'));
      const other=centre?hairDynamics.get('fringe-right'):first;
      const weight=centre?arSmoothstep((r.yaw+.28)/.56):0;
      // The shadow belongs to the casting lock. Its separation depends on
      // the neighbouring surface, even while both move in the same direction.
      const separation=Math.tanh((a.tip-mix(first.tip,other.tip,weight))*.28);
      const height=Math.tanh((a.lift-mix(first.lift,other.lift,weight))*.5);
      const spread=Math.abs(v)+.42*Math.abs(separation);
      const dx=thin?1.67-.61*r.yaw+.58*v:
        centre?.79-2.46*r.yaw+1.05*v:.68-1.37*r.yaw+2.08*part.margin+.61*v;
      const dy=(thin?.88:1.98)+.78*spread+.51*near-.57*r.pitch-.4*height;
      const alpha=(thin?.196:centre?.217:.133)+.055*spread+.04*near+.015*r.yaw*r.yaw;
      return {dx:(dx-.64*separation)*r.headScale,dy:dy*r.headScale,alpha,
        start:end?.52:part.parent?.23:.24,end:end?.74:part.parent?.46:.62};
    }

    function illuminateLock(r,part,rect,{cols,rows,flow,compact},shadow){
      const img=groupSheet('lock-'+part.key);
      const lighting=sheen.get(part.key);
      const show=lighting&&!renderer.bobView&&state.layerVisible[lighting[0]]!==false;
      const point=(x,y)=>fringePoint(r,part,x,y);
      const material={aa:true,shadow,flow,compact,receiver:true,contact:renderer.bobView?null:lockContact(r,part)};
      if(!show){renderer.surface(part.key,img,rect,cols,rows,point,material);return;}
      const id=lighting[0],shine=groupSheet(id);
      const {u,v,dx,dy,width,height,slope,energy}=fringeLight(r,part);
      const tx=dx+(1-width)*u,ty=dy+(1-height)*v-slope*u;
      if(!renderer.gl){
        // Composite once in local UV. Padding adjacent translucent triangles
        // in screen space would otherwise brighten each shared diagonal.
        let sheet=materialSheets.get('lit-'+id);
        if(!sheet){
          sheet=partCanvas(img.width,img.height);
          materialSheets.set('lit-'+id,sheet);
        }
        const g=sheet.getContext('2d');
        g.resetTransform();
        g.globalCompositeOperation='copy';g.drawImage(img,0,0);
        g.save();
        g.globalCompositeOperation='screen';g.globalAlpha=energy;
        g.setTransform(width,slope,0,height,tx*DENSITY,ty*DENSITY);
        g.drawImage(shine,0,0);
        g.restore();
        g.globalCompositeOperation='destination-in';g.drawImage(img,0,0);
        renderer.surface(part.key,sheet,rect,cols,rows,point,material);
        return;
      }
      const stencil=5+shineLocks.indexOf(part.key);
      renderer.surface(part.key,img,rect,cols,rows,point,{...material,mask:stencil});
      renderer.surface(id,shine,rect,cols,rows,(px,py)=>{
        const a=px-rect[0],b=py-rect[1];
        const p=point(rect[0]+width*a+tx,rect[1]+slope*a+height*b+ty);
        p[3]=(p[3]??1)*energy;
        return p;
      },{flow,blend:'screen',clip:stencil});
    }

    // This is also the layer map for the editable PSD. The centre keeps
    // the existing PSD identifier. Each other shadow has its own owner.
    const hairShadows=[
      ['hair-shadow','fringe-center','中束','Hair_Front_Shadow'],
      ['hair-shadow-west','fringe-left','右次束','Hair_Front_Shadow_R'],
      ['hair-shadow-east','fringe-right','左次束','Hair_Front_Shadow_L'],
      ['hair-shadow-fine','fringe-thread-left','眉心碎发','Hair_Strands_Shadow_C'],
      ['hair-shadow-wing','fringe-thread-right','弧形碎发','Hair_Strands_Shadow_L'],
      ['hair-shadow-temple-west','temple-west','右鬓角','Hair_Temple_Shadow_R'],
      ['hair-shadow-temple-east','temple-east','左鬓角','Hair_Temple_Shadow_L']
    ];
    const shadowFor=new Map(hairShadows.map(([id,key])=>[key,id]));
    function castsHairShadow(key){
      return state.fringeShadow&&state.layerVisible[shadowFor.get(key)]!==false;
    }

    // Register the neutral pose in head space. At playback, deform and
    // project the actual coloured mesh, including its free tips, each frame.
    function buildFringeShadow(base){
      const face=parts.get('face-skin');
      for(const [id,key,name,role] of hairShadows){
        const group=createGroup(id,'front hair','投影 · '+name,base);
        const lock=lockByKey.get(key);
        addDrawing(group,id,group.label,g=>{
          if(lock){
            const [x,y,w,h]=lock.box;
            const gap=4.5+.13*lock.depth+(lock.wrap?.6:0);
            g.drawImage(materialSheets.get(key),x+.69,y+(lock.parent?gap*.61:gap),w,h);
          }else{
            for(const owner of [key,key.replace('temple-','temple-tip-')]){
              const p=parts.get(owner);
              g.drawImage(partSheets.get(owner),p.x/DENSITY-base[0]+.6,
                p.y/DENSITY-base[1]+2.75,p.width/DENSITY,p.height/DENSITY);
            }
          }
          g.globalCompositeOperation='source-in';
          const alpha=lock?(lock.parent?.062:.106):.075;
          g.fillStyle='rgba(77,41,56,'+alpha+')';g.fillRect(0,0,base[2],base[3]);
          g.globalCompositeOperation='destination-in';
          g.drawImage(partSheets.get(face.key),face.x/DENSITY-base[0],face.y/DENSITY-base[1],
            face.width/DENSITY,face.height/DENSITY);
        },{dynamic:true,blend:'multiply',role,attached:key});
      }
    }

    // The split continues below the first fork. These two points have their
    // own ink outlines in the supplied art. Hinge them on the parent mesh.
    const endLocks=[
      {key:'brow-fine',parent:'fringe-center',role:'Hair_Front_Strands_C_Inner',label:'刘海 · 眉心内尖束',
        shape:'M102.8 119 C101 137 107 160 118.8 191 L134.2 191.25 Q128 180 126.5 175.88 '+
          'C122.6 165 114.6 148 111.77 117 Q109.61 103 112.2 95Z',
        side:-1,hinge:145,end:188,travel:2.58,frequency:10.3,damping:.51},
      {key:'brow-wing',parent:'fringe-right',role:'Hair_Front_Strands_L_Inner',label:'刘海 · 左次束内尖',
        shape:'M161.52 109.6 Q157 136 187 158 L196.74 163 C199.6 136 185 111 175.2 84 '+
          'L171.7 77 Q173 92 161.52 109.6Z',
        side:1,hinge:123,end:163,travel:2.64,frequency:10.74,damping:.46}
    ];
    const looseSpec=[
      ...endLocks,...templeReturns(),
      {key:'ahoge',side:0,travel:5.6,frequency:15.71,damping:.29},
      {key:'side-mint',side:1,travel:2.14,frequency:10.8,damping:.6},
      {key:'tail-mint',side:1,travel:1.2,frequency:8.34,damping:.55},
      {key:'nape-lock-west',side:-1,travel:3.84,frequency:9.1,damping:.61},
      {key:'nape-lock-east',side:1,travel:3.25,frequency:9.68,damping:.63},
      {key:'rear-west',side:-1,travel:4.2,frequency:9.84,damping:.57},
      {key:'rear-east',side:1,travel:3.81,frequency:10.26,damping:.56},
      {key:'rear-mint',side:1,travel:3.01,frequency:9.05,damping:.59},
      {key:'rear-gather',side:1,travel:2.61,frequency:12.36,damping:.62}
    ];
    for(const p of looseSpec)capDynamics.set(p.key,{...p,x:0,v:0,tip:0,tipV:0});
    function looseEnd(key){
      const a=capDynamics.get(key);
      return a.travel*layerMotion(key)*Math.tanh(mix(a.x,a.tip,.72)*.58);
    }

    function splitEndLocks(key,base,ground,lock,group){
      const spec=endLocks.find(p=>p.parent===key);
      if(!spec)return;
      const {width:w,height:h,data:src}=base;
      const g=ground.getContext('2d',{willReadFrequently:true});
      const fragment=partCanvas(w,h),q=fragment.getContext('2d',{willReadFrequently:true});
      q.setTransform(DENSITY,0,0,DENSITY,-lock.box[0]*DENSITY,-lock.box[1]*DENSITY);
      q.fill(new Path2D(spec.shape));
      const cut=q.getImageData(0,0,w,h),dst=cut.data;
      // Use a narrow underpaint in neutral ash grey. It has no edge line
      // and only extends into the existing locks, never past a free tip.
      const under=g.createImageData(w,h);
      for(let j=0;j<src.length;j+=4){
        if(dst[j+3]<128||!src[j+3]){
          dst[j]=dst[j+1]=dst[j+2]=dst[j+3]=0;
          continue;
        }
        for(let c=0;c<4;c++)dst[j+c]=src[j+c];
        src[j]=src[j+1]=src[j+2]=src[j+3]=0;
      }
      for(let y=0;y<h;y++)for(let x=0;x<w;x++){
        const j=4*(y*w+x);
        if(!dst[j+3])continue;
        // Both insets lie on the screen-left edge of their parent.
        // 'side' controls motion, not which direction contains hair.
        const v=lock.box[1]+y/DENSITY;
        const reach=spec.key==='brow-wing'?4.65:3.54;
        for(let d=1;d<=DENSITY*reach&&x+d<w;d++){
          const n=j+4*d;
          if(src[n+3]<224)continue;
          const sample=n+4*DENSITY;
          const t=x+d+DENSITY<w&&src[sample+3]>=224?sample:n;
          for(let c=0;c<3;c++)under.data[j+c]=Math.max(155,src[t+c]);
          const taper=1-arSmoothstep((v-spec.end+6)/5);
          under.data[j+3]=dst[j+3]*taper;
          break;
        }
      }
      q.putImageData(cut,0,0);
      const plane=partCanvas(w,h);
      plane.getContext('2d').putImageData(under,0,0);
      materialSheets.set('padding-'+key,plane);
      const piece=createGroup(spec.key,'front hair',spec.label,group.rect);
      registerPart(piece,spec.key,spec.label,fragment,{role:spec.role,attached:key});
    }

    function tipPoint(r,spec,x,y){
      const parent=lockByKey.get(spec.parent);
      const meta=layerMeta[fringe.source];
      if(y<=meta.y+spec.hinge)return fringePoint(r,parent,x,y);
      const [progress,axis,slope]=freeEndFrame(spec,y-meta.y);
      const h=arSmoothstep(progress);
      const seam=arSmoothstep((x-meta.x-axis+6)/13);
      const grip=1-(spec.side>0?.61:.19)*seam;
      const a=capDynamics.get(spec.key);
      const swing=a.travel*layerMotion(spec.key)*Math.tanh(mix(a.x,a.tip,.24+.54*h)*.58);
      const d=swing*h*grip*(1-.27*r.yaw*r.yaw);
      const free=-d+.48*r.yaw*h*grip;
      const dx=spec.key==='brow-fine'?1.26*Math.tanh(free/1.26):free;
      const dy=-dx*slope*.62-.026*d*d;
      return fringePoint(r,parent,x+dx,y+dy);
    }

    function drawEndLocks(r,part,rect,shadow){
      for(const spec of endLocks){
        if(spec.parent!==part.key||state.layerVisible[spec.key]===false)continue;
        const {cols,rows,flow,compact}=hairGrid(spec,rect);
        renderer.surface(spec.key,groupSheet(spec.key),rect,cols,rows,
          (x,y)=>tipPoint(r,spec,x,y),{aa:true,flow,compact,receiver:true,contact:renderer.bobView?null:lockContact(r,part,spec),
            shadow:shadow?fringeProjection(r,shadow[0],.81*shadow[1],.068):null});
      }
    }

    // The reverse face of a cheek lock sits underneath the original
    // side plate. The outline and return folds are measured in head units.
    function paintTempleReturn(g,west){
      const lip=new Path2D(west
        ? 'M94 122 C111.47 129.6 117.76 155 118.32 191.14 '+
          'C116.51 224.46 90.42 261.73 54.76 275.38 '+
          'C64.65 265.57 65.99 249.2 71.36 235.32 Q91 212 94.3 184.1Z'
        : 'M86 115 C106.32 118.86 120.43 155.36 113.4 178.9 '+
          // Return into the broad silver tip. The mint fork already
          // supplies the two visible ends when this temple swings out.
          'C105 204 88 218 66.2 231.5 C73.6 217.7 83.7 204.1 89.1 186.28 Q91 153 86 115Z');
      g.fillStyle=stops(g.createLinearGradient(0,125,0,west?275:238),[
        [0,'#c7c3c3'],[.46,'#c6c2c1'],[.75,'#bcb7b7'],[1,'#a9a5a7']]);
      g.fill(lip);g.save();g.clip(lip);
      g.fillStyle=stops(g.createLinearGradient(0,180,0,west?274:238),[
        [0,'#98939400'],[.68,'#a09b9bc4'],[1,'#898486']]);
      g.fill(new Path2D(west
        ?'M103 208 C102 235 66.22 265.12 53 273 Q115 252 121 210Z'
        :'M98.2 187 C96 211 78.35 230.6 49 233 Q81.92 253 116 194Z'));
      g.fillStyle=stops(g.createLinearGradient(0,185,0,255),[[0,'#928e8e00'],[1,'#928e8e85']]);
      g.fill(new Path2D(west?'M103 208 Q95.15 238.2 68 257.13 Q95 242 112 217Z'
        :'M110 161 Q111 208 73.5 225.7 Q107 199 110 161Z'));
      g.fillStyle='#e4e0df44';
      g.fill(new Path2D('M103.7 144.47 C116 171 112 198 94 222 Q108 192 103.7 144.47Z'));
      g.restore();
      g.strokeStyle=stops(g.createLinearGradient(0,135,0,west?246:226),[
        [0,'#544e5200'],[.28,'#514c4c54'],[.67,'#565152cc'],[1,'#464243']]);
      g.lineJoin='round';g.lineWidth=west?1.03:.7;g.stroke(lip);
    }

    // The registration rectangles contain both return faces in the
    // neutral pose. Local x points away from the face in either direction.
    function templeReturns(){
      return [
        {key:'temple-return-west',parent:'temple-west',side:-1,role:'Hair_Side_Fold_R',
          label:'鬓角 · 右内弧背面',rect:[CX-108,108,42,108],sx:.425,sy:.587,ox:51.4,oy:46,
          travel:1.89,frequency:11.35,damping:.59},
        {key:'temple-return-east',parent:'temple-east',side:1,role:'Hair_Side_Fold_L',
          label:'鬓角 · 左薄荷背面',rect:[CX+83,131,39,94],sx:.404,sy:.657,ox:68.85,oy:58.5,
          travel:1.57,frequency:11.9,damping:.62}
      ];
    }

    function paintReturnSheet(g,spec){
      const {side,ox,oy,sx,sy,rect}=spec;
      g.translate(CX+side*ox-rect[0],oy-rect[1]);
      g.scale(side*sx,sy);
      paintTempleReturn(g,side<0);
    }

    function buildTempleReturns(){
      for(const spec of templeReturns()){
        const {key,label,role,parent,rect}=spec;
        const group=createGroup(key,'front hair',label,rect,19,38);
        addDrawing(group,key,label,g=>paintReturnSheet(g,spec),{role,attached:parent});
        // A turn magnifies the ear-side curve by up to 1/sx in X.
        // Rasterise the original path at that density once. The editable
        // sheet, its UV bounds and any replacement artwork stay at 4x.
        if(!MANIFEST.overrides.includes(key)){
          const d=DENSITY*Math.ceil(1/spec.sx);
          const high=partCanvas(rect[2]*d,rect[3]*d);
          const g=high.getContext('2d');
          g.lineCap='round';g.lineJoin='round';g.scale(d,d);
          paintReturnSheet(g,spec);
          group.returnInk=high;
        }
      }
    }

    function templeReturnPoint(r,spec,x,y){
      const {side,sx,sy,ox,oy}=spec;
      const u=(side*(x-CX)-ox)/sx,v=(y-oy)/sy;
      const west=side<0;
      const exposure=arSmoothstep((-side*r.yaw-.045)/.87);
      const lower=arSmoothstep((v-149)/80);
      // The reverse side of the loose temple curves up under the
      // visible tips. Its root stays registered to the original ink.
      const tuck=west?arSmoothstep((v-195)/82):0;
      const endX=west?u-5.46+lower*3.78+5.35*tuck:u-6.7+lower*8.75;
      const swing=looseEnd(spec.key)*lower*exposure;
      // The same displacement field drives the covering lock, even
      // when this underside is completely behind it.
      const px=mix(x,CX+side*endX,exposure)-swing;
      const py=mix(y,v+(west?-4.28:6.55)-19.7*tuck,exposure)+side*.17*swing;
      return crownPoint(r,capTuning.get(spec.parent),px,py);
    }

    // A thin sliver of the reverse face continues under the mint hook.
    // Its visible length changes as the ear turns towards the viewer.
    function drawTempleSlip(r){
      const owner='temple-east',key='temple-return-east';
      if(state.hairStyle!=='bob'||renderer.bobView||!state.layerVisible[owner]||
         !state.layerVisible[key]||MANIFEST.overrides.some(id=>id===key||id===owner))return;
      const exposure=arSmoothstep(-r.yaw/.82),away=arSmoothstep(r.yaw/.82);
      const carry=looseEnd(key),parent=capTuning.get(owner);
      const root=crownPoint(r,parent,482,204);
      const end=crownPoint(r,parent,442,254);
      const c=Math.cos(r.headRotation)*r.headScale,s=Math.sin(r.headRotation)*r.headScale;
      const dx=11-12*exposure+5*away-1.8*carry;
      const dy=-18+16*exposure+17*away+.52*carry;
      // Between the two projected anchors the slip bows out on its own
      // chord. It must not inherit the tight corner of the broad hook.
      const vx=(end[0]+c*dx-s*dy-root[0])/80,vy=(end[1]+s*dx+c*dy-root[1])/80;
      const point=(x,y)=>{
        const t=y/80,arch=4*t*(1-t);
        const width=x+exposure*(1.51*(x-11*arch)*(1-arSmoothstep((t-.72)/.28))
          -5.23*arch)*arSmoothstep(y/34);
        return [root[0]+vx*y+vy*width,root[1]+vy*y-vx*width,1];
      };
      lookCut('bob-mint-slip',[-2,-2,19,84],6,22,g=>{
        const {fill,wash}=brushLook(g);
        fill('M0 0 C13 35 13 61 0 80 C16 62 16 25 0 0Z',
          wash(0,19,0,80,[[0,'#817980'],[.75,'#ada7a9'],[1,'#c6c2bf']]),
          wash(0,24,0,80,[[0,'#5a505600'],[.75,'#594e56b7'],[1,'#443b45bd']]),.64);
      },point,{compact:[4,13]});
    }

    function renderTempleReturns(r,shadow){
      drawTempleSlip(r);
      for(const spec of templeReturns()){
        if(state.layerVisible[spec.parent]===false)continue;
        const group=groups.get(spec.key);
        if(!state.layerVisible[group.parent]||state.layerVisible[spec.key]===false)continue;
        renderer.surface(spec.key,group.returnInk||groupSheet(group),group.rect,group.cols,group.rows,
          (x,y)=>templeReturnPoint(r,spec,x,y),
          {aa:true,receiver:true,mask:spec.side>0?8:0,shadow:castsHairShadow(spec.parent)?shadow:null});
      }
    }

    function buildFineHair(){
      buildTempleReturns();
      // A short internal stroke returning to the right-hand part. The
      // outer contour is reserved for the single rear dome.
      const strand=createGroup('ahoge','front hair','呆毛 · 分缝细弧',[345,14,72,43],18,11);
      addDrawing(strand,'ahoge',strand.label,g=>{
        g.translate(0,7.41);
        const curve=new Path2D('M32.4 17.52 C38.22 10.61 55.34 4.76 64.72 18.13 '+
          'C54.06 6.89 40.56 11.44 33.17 19.8Z');
        g.fillStyle=stops(g.createLinearGradient(31,17,63,15),[
          [0,'#d6d0cf00'],[.22,'#d8d3d3'],[.69,'#cfcdcb'],[1,'#c9c6c68f']]);
        g.fill(curve);
        g.lineWidth=.49;g.strokeStyle=stops(g.createLinearGradient(32,17,65,15),[
          [0,'#645f6100'],[.32,'#696567cc'],[.75,'#565555e5'],[1,'#58555512']]);
        g.stroke(new Path2D('M32.4 17.52 C38.22 10.61 55.34 4.76 64.72 18.13'));
      });
      // The cool strip follows the underside of the short lock crossing
      // the left ear. It appears as the bob swings clear of the cheek.
      const side=createGroup('side-mint','front hair','左鬓角 · 内层薄荷绿',[430,158,72,99],18,24);
      addDrawing(side,'side-mint',side.label,g=>{
        const path=new Path2D('M7.03 75.65 C32.4 66.49 46 41.3 48.55 18.6 '+
          'C46.03 53.13 32.87 73.44 7.03 75.65Z');
        g.fillStyle=stops(g.createLinearGradient(12,74,46,24),[
          [0,'#8eb8a0ad'],[.37,'#b9dcc9bd'],[.78,'#c2d9cb8c'],[1,'#aac5bc00']]);
        g.fill(path);
      });
    }

    function ahogePoint(r,x,y){
      const ax=377.4,ay=38.93;
      const t=arSmoothstep((x-ax)/31);
      const bend=looseEnd('ahoge');
      const a=.018*bend+.018*r.yaw;
      const u=(x-ax)*(1-.045*r.yaw),v=y-ay+t*(.18*bend+.26*r.pitch);
      const dx=Math.cos(a)*u-Math.sin(a)*v,dy=Math.sin(a)*u+Math.cos(a)*v;
      const rise=arSmoothstep((x-ax)/23);
      const p=crownPoint(r,capTuning.get('crown-core'),ax+dx,ay+dy+rise*1.85-2.78*t*t);
      p[3]=.79+.2*t;
      return p;
    }

    function sideColourPoint(r,x,y){
      const t=arSmoothstep((y-177)/54),swing=looseEnd('side-mint')*t;
      // The cool ribbon sits in the shorter fork. Narrow its free
      // length on approach to the upper tip and stay inside the ink.
      // Sliding it down the old straight chord crossed the air gap.
      const u=arClamp((x-437)/42,0,1);
      const seat=10.65*(1-u);
      const slide=(.46*r.yaw+.22*swing)*t;
      const bevel=state.hairStyle==='bob'&&!renderer.bobView&&
        !MANIFEST.overrides.some(id=>id==='side-mint'||id==='temple-east'||id==='temple-tip-east')
        ?arSmoothstep((y-177)/49):0;
      return crownPoint(r,capTuning.get('temple-east'),x+seat+slide+3.8*bevel,
        y-(2.82+.21*r.pitch)*t-1.42*Math.sin(Math.PI*u)+swing*.085+5.1*bevel);
    }

    // The underside of the bob narrows into the first spiral under the
    // two cherries. Its upper end belongs to the skull, the lower end to
    // the knot. It is painted behind both, never over an ear or a ribbon.
    const tieRect=[CX+34,198,72,91];
    function drawNapeTie(g){
      g.translate(-34,-198);
      const edge=new Path2D('M47.2 211 C71.4 209 84 206 96 219.2 '+
        'Q94.8 240.7 88.1 251.4 Q85 264 80.6 280.3 L64.7 284.3 '+
        'C58.4 273.4 51.18 263.59 52.6 251.9 Q55.2 233.8 47.2 211Z');
      g.fillStyle=stops(g.createLinearGradient(53,244,88,269),[
        [0,'#534e54'],[.3,'#49464e'],[.7,'#413e46'],[1,'#5d5559']]);
      g.fill(edge);g.save();g.clip(edge);
      g.fillStyle=stops(g.createLinearGradient(60,240,66,271),[
        [0,'#54686200'],[.55,'#72918aab'],[1,'#85b3a490']]);
      g.fill(new Path2D('M64 238 C54 249 56.8 268 68.2 277 Q53.6 261 64 238Z'));
      g.fillStyle='#28243355';
      g.fill(new Path2D('M58 238 C54 250 65 270 84 274 L88 229Z'));
      g.restore();g.strokeStyle='#3e393e';g.lineWidth=.84;g.stroke(edge);
    }
    function tieVertex(r,x,y){
      // The old low, flat end was hidden by the wide spiral. Keep it
      // inside the new, higher pin, without moving the skull outline.
      const binding=sideBinding(r);
      if(binding.wave){
        const u=x-CX-69,v=y-280;
        return r.head(binding.x-4+.84*u+.42*v,binding.y+.53*v+3,.94);
      }
      if(!r.tieEnds){
        const [u,v]=napeVertex(r,CX+68,212);
        const {ax,ay,open}=hairGather(r);
        const upper=r.head(CX+68,212),lower=r.head(470,254),knot=r.head(ax,ay);
        r.tieEnds=[u-upper[0],v-upper[1],knot[0]-lower[0],knot[1]-lower[1],open];
      }
      const [ux,uy,dx,dy,open]=r.tieEnds;
      const t=arClamp((y-212)/64,0,1);
      const u=x-CX-69;
      const q=r.head(x+(.28+.18*open)*t*(1-t)*u,y,1-.087*t-.05*open);
      q[0]+=mix(ux,dx,t);q[1]+=mix(uy,dy,t);
      return q;
    }
    const rearPass=key=>key==='rear-west'?'tips':'shell';
    const rearLayers=[
      ['nape-tie','nape-tie','后发 · 耳后束口内衬'],
      ['rear-base','lining','后发 · 后脑、发根与两侧外缘'],
      ['nape-lock-west','nape-lock-west','后发 · 右颈后折束'],
      ['nape-lock-east','nape-lock-east','后发 · 左颈后折束'],
      ['rear-west','rear-west','后发 · 右外侧碎发'],
      ['rear-east','rear-east','后发 · 左外侧碎发'],
      ['rear-mint','rear-mint','后发 · 绿底衬']
    ];
    // The source has a narrow silver band on either side. Sample its
    // opaque paint by latitude without carrying the outline (or the alpha)
    // onto a second surface. Both sides are baked into the one bob texture.
    function domePalette(data,w,h,owner,slot,[X,Y]){
      const bands=[[],[]];
      for(let y=0;y<h;y++){
        const v=Y+(y+.5)/DENSITY;
        if(v<30||v>160)continue;
        const bin=Math.round((v-30)/5);
        for(let x=0;x<w;x++){
          const j=4*(y*w+x);
          if(owner[y*w+x]!==slot||data[j+3]<245||data[j]<142||data[j]>236)continue;
          const shelf=bands[+(X+(x+.5)/DENSITY>CX)];
          const tone=shelf[bin]??=[0,0,0,0];
          for(let c=0;c<3;c++)tone[c]+=data[j+c];
          tone[3]++;
        }
      }
      return bands.map(side=>Array.from({length:27},(_,i)=>{
        const tone=[0,0,0];
        let weight=0;
        for(let k=-2;k<=2;k++){
          const p=side[i+k];
          if(!p)continue;
          const w=3-Math.abs(k);
          for(let c=0;c<3;c++)tone[c]+=p[c]*w/p[3];
          weight+=w;
        }
        return weight?tone.map(v=>Math.round(v/weight)):[209,205,205];
      }));
    }

    // No pose-dependent masks. Carry the paint over the curvature of the
    // crown in rest UVs. Keep the ink, reflected strokes and tip coverage.
    function finishDomeSurface(g,rect){
      const palette=materialSheets.get('dome-pigment');
      const [left,top]=rect,{width,height}=g.canvas;
      const image=g.getImageData(0,0,width,height),data=image.data;
      for(let y=0;y<height;y++){
        const v=top+(y+.5)*rect[3]/height;
        if(v<33||v>191)continue;
        const t=arClamp((v-38)/5,0,25.999);
        const k=Math.floor(t),f=t-k;
        const depth=((v-156)/122)**2;
        const gain=(.16+.16*arSmoothstep((v-61)/61))*(1-arSmoothstep((v-141)/50));
        for(let x=0;x<width;x++){
          const j=4*(y*width+x);
          if(data[j+3]!==255||data[j]<123)continue;
          const u=left+(x+.5)*rect[2]/width-CX;
          const radius=depth+(u/112)**2;
          if(radius<=.60)continue;
          const a=gain*arSmoothstep((radius-.60)/.37)*arSmoothstep((data[j]-123)/60);
          const row=palette[+(u>0)];
          for(let c=0;c<3;c++)data[j+c]=mix(data[j+c],mix(row[k][c],row[k+1][c],f),a);
        }
      }
      g.putImageData(image,0,0);
    }

    // Native painting coordinates and the neutral PSD share UVs. The full
    // UV plate has room for the lift and width at rest, including the
    // painted return below the ear. No pose resampling on load or playback.
    const bobRest=[258,25,254,266];
    const domeArt=[250,18,270,273];
    function buildRearLayers(){
      // A wrapped lock grows out of the back of the bob. Its lower
      // lip covers the cut edge of the silver return at the binding.
      const gather=createGroup('rear-gather','back hair','耳后 · 左收束发',[440,88,72,180],24,52);
      addDrawing(gather,'rear-gather',gather.label,g=>{
        g.translate(CX-440,-88);
        const shell=new Path2D('M76.3 92 C98 110 116.8 151.2 117.8 183 '+
          'C119 212.08 109.5 236.7 97.8 249.5 Q102.7 238.4 102.17 230.7 '+
          'C96.4 242.5 86.3 246.5 75.56 247.26 C87.4 240 87.1 227.9 83.3 210.51 '+
          'Q79.24 199.43 76.62 188.7 Q72 151 76.3 92Z');
        g.fillStyle=stops(g.createLinearGradient(78,105,110,248),[
          [0,'#d6d1d1'],[.36,'#ccc8c8'],[.66,'#c1bdbd'],[1,'#9a9797']]);
        g.fill(shell);g.save();g.clip(shell);
        const shade=new Path2D('M71 109 Q110 180 93.86 221.4 C89 237.84 87 238 75 248 H55 V121Z');
        g.fillStyle=stops(g.createLinearGradient(0,178,0,236),[
          [0,'#726a7000'],[.49,'#817a7d30'],[.88,'#655e604d'],[1,'#5752545e']]);
        g.fill(shade);
        g.fillStyle='#68636566';
        g.fill(new Path2D('M116.63 174.38 Q112.86 224.75 91.7 241.41 L102.82 247.67 Q121 228 116.63 174.38Z'));
        g.fillStyle='#e3dedc60';
        g.fill(new Path2D('M102.93 142.4 C115.7 177 111.4 201.47 99.1 216.65 Q104.7 205 105.32 194.33 Q110.56 167 102.93 142.4Z'));
        g.restore();
        g.lineWidth=.84;g.strokeStyle=stops(g.createLinearGradient(0,130,0,226),[
          [0,'#4b484900'],[.48,'#514c4e3a'],[1,'#413d40df']]);
        // Only the free outside edge and the two lower turns carry
        // an outline. The inner seam is continuous with the nape.
        g.stroke(new Path2D('M76.3 92 C98 110 116.8 151.2 117.8 183 '+
          'C119 212.08 109.5 236.7 97.8 249.5 Q102.7 238.4 102.17 230.7 '+
          'C96.4 242.5 86.3 246.5 75.56 247.26'));
      });
      // One painted dome remains behind the free ends at every angle.
      for(const [key,id,label] of rearLayers){
        if(key==='nape-tie'){
          const tie=createGroup(id,'back hair',label,tieRect,15,21);
          addDrawing(tie,key,label,drawNapeTie,{attached:'tail-root'});
          continue;
        }
        const folded=key.startsWith('nape-lock');
        const rect=folded?[key.endsWith('west')?CX-106:CX+24,176,82,114]:bobRest;
        const art=key==='rear-base'?domeArt:rect;
        const group=createGroup(id,'back hair',label,art,folded?17:42,folded?24:46);
        if(!folded)group.flow=bobFlow(rect);
        addDrawing(group,key,label,g=>{
          g.scale(art[2]/rect[2],art[3]/rect[3]);
          g.translate(-rect[0],-rect[1]);
          drawNape(g,key);
          if(key==='rear-base')finishDomeSurface(g,rect);
        });
      }
    }
    // The tie spring carries pitch through the bottom of a bow. Its
    // displacement is shared with the stage and decays on the way up.
    function bowFollow(){
      return arSmoothstep(-phys.ptBounceY/1.25);
    }
    function rearLayerPoint(r,key,x,y){
      if(key==='rear-base')return napeVertex(r,x,y,true);
      if(key==='nape-tie')return tieVertex(r,x,y);
      const side=capDynamics.get(key).side;
      if(key.startsWith('nape-lock')){
        // Let the skull carry a hidden tuft. Giving it extra travel
        // under the raised jaw would flatten the compressed far surface.
        const free=arSmoothstep((y-207)/77)*arSmoothstep(side*(x-CX)/28)
          *(1-arSmoothstep((side*r.yaw-.15)/.67));
        const open=-r.yaw*side,far=Math.max(0,-open);
        // Let the lit lip come forward below the ear. Move each point
        // in the local skull frame so it also wraps behind the raised jaw.
        const swing=looseEnd(key)*free*.23;
        const bend=side<0?arSmoothstep((y-239)/44)*arSmoothstep((CX-x-8)/27):0;
        const follow=side<0?bowFollow()*layerMotion(key):0;
        const hold=side<0?arSmoothstep(-phys.backAngle/6)*layerMotion(key):0;
        const exposed=side<0?arSmoothstep((open+.19*follow+.24*hold)/.85)*arSmoothstep((y-219)/63):0;
        const rollIn=side<0?arSmoothstep(open/.76)*arSmoothstep((y-155)/44)
          *(1-arSmoothstep((y-200)/44)):0;
        const dx=(side*(2.85*open-1.17*r.pitch)*free-swing)*(1-.58*far)
          +bend*(3.15+3.8*arSmoothstep(open))-11.6*exposed+4.2*rollIn;
        const dy=free*(-2.74*far-2.45*open-1.51*r.pitch)+.31*side*swing
          +exposed*(2.6+8.7*arSmoothstep(-r.pitch/.72)+4.5*follow+4*hold);
        // Project the root on the same side of the skull as the lining.
        // Bending before projection can cross the midline at strong pitch.
        const point=napeVertex(r,x,y);
        const c=r.headScale*Math.cos(r.headRotation),s=r.headScale*Math.sin(r.headRotation);
        point[0]+=c*dx-s*dy;point[1]+=s*dx+c*dy;
        point[2]*=1+free*(.108*open+.062*r.pitch-.02*side*swing);
        if(side<0&&far>.20){
          // The folded layer behind the far cheek hangs below the
          // temple, even after the raised underside of the cap clears it.
          const wrap=arSmoothstep((far-.20)/.55);
          const tip=arSmoothstep((y-246)/38);
          // Tuck the middle of the fold behind the cheek before its
          // tip swings down. A parallel edge would double the jaw ink.
          const tucked=5.15*Math.exp(-(((y-254)/11)**2));
          const fall=r.head(x-far*(27-tucked-9.6*tip*tip)-swing,
            y+2.7+tip*(1.4-4*r.pitch-4.4*tip*tip),1-.04*tip);
          for(let i=0;i<3;i++)point[i]=mix(point[i],fall[i],wrap);
        }
        return drapeLock(r,key,x,y,point);
      }
      const tip=arSmoothstep((y-158)/112);
      const sway=tip*(1-.78*Math.max(0,r.yaw*side))*looseEnd(key);
      // Keep the rear point inside the short bob as the front two
      // strands pass over it. Release it only from the outer contour.
      const release=arSmoothstep((side*r.yaw+.58)/.32);
      const tucked=(key==='rear-west'||key==='rear-east')?
        release*(1-arSmoothstep((side*r.yaw-.16)/.38))*arSmoothstep((y-182)/91)
          *arSmoothstep((side*(x-CX)-34)/30):0;
      // Slide in scalp coordinates before projection. The far rim already
      // compresses vertically, so shortening it in screen space folds it.
      const p=napeVertex(r,x-side*tucked*1.65,y-(key==='rear-west'?18.8:25.6)*tucked);
      const parallax=key==='rear-mint'?2.74:1.3;
      // The rear tufts rotate behind the cheek before the longer
      // foreground ends arrive. Move only the two free locks, leaving
      // the full opaque lining in place under the ear.
      const farLock=(key==='rear-west'||key==='rear-east')
        ?arSmoothstep((side*r.yaw-.07)/.46):0;
      const dx=-(sway+tip*r.yaw*parallax)-side*farLock*17;
      const dy=side*sway*.36-13*farLock;
      const c=r.headScale*Math.cos(r.headRotation),s=r.headScale*Math.sin(r.headRotation);
      p[0]+=dx*c-dy*s;p[1]+=dx*s+dy*c;
      if(key==='rear-west'){
        // The long pale point hangs behind the ear. It clears the
        // nape as the head turns, before the short cheek lock returns.
        // Bind the root under the dome and let the free end keep its
        // own inertia instead of projecting it through the front fork.
        const hinge=capDynamics.get(key);
        const delay=.22*Math.tanh(hinge.x)*layerMotion(key);
        // Allow the tip to finish crossing after the face passes zero.
        // Gating the delay by the current yaw snaps it under the bob.
        const follow=bowFollow()*layerMotion(key);
        const join=arSmoothstep((r.yaw-delay+.14*follow)/.67);
        const end=arSmoothstep((y-185)/89);
        const across=arSmoothstep((y-206)/45);
        const trail=4.3*Math.tanh(phys.backAngle/9)*layerMotion(key);
        const bridge=arSmoothstep((y-164)/47)*(1-arSmoothstep((y-213)/55));
        const back=r.head(x-5.5-6.6*across-6.5*bridge-(sway+trail+3.4*follow)*end,
          y+end*(5.4+5.6*r.pitch+6.5*follow)-2.3*r.dz,1-.075*end);
        for(let i=0;i<3;i++)p[i]=mix(p[i],back[i],join);
      }
      return p;
    }

    // Isolate the coloured inner band of the side spiral. Preserve the
    // grey edge, cap pixels and silhouette underneath it as an occluder.
    function splitTail(tail){
      const source=loadedImgs.ponytail_left;
      const w=source.width,h=source.height;
      const outer=partCanvas(w,h),inner=partCanvas(w,h);
      const g=outer.getContext('2d',{willReadFrequently:true});
      g.drawImage(source,0,0);
      // The bottom of the knot contains a rectangular registration
      // remnant in the transparent notch. Follow the painted curl and
      // first silver rim, sharing exactly the same trim with the green.
      g.save();
      g.globalCompositeOperation='destination-in';
      g.fill(new Path2D('M0 0 H424 V848 H0 V233 L92 222 L145 201.3 '+
        'C113.1 199.5 69.6 191.6 32.4 159.3 L0 159Z'));
      g.restore();
      const ground=g.getImageData(0,0,w,h),colour=g.createImageData(w,h);
      const a=ground.data,b=colour.data;
      for(let j=0;j<a.length;j+=4){
        if(!a[j+3])continue;
        const r=a[j],green=a[j+1],blue=a[j+2];
        const amount=arSmoothstep((green-r-3)/11)*arSmoothstep((green-blue-1)/8);
        if(!amount)continue;
        const gray=.34*r+.52*green+.14*blue;
        for(let k=0;k<3;k++){
          b[j+k]=a[j+k];
          a[j+k]=mix(a[j+k],gray+(k?-1:2),amount);
        }
        b[j+3]=amount*a[j+3];
      }
      g.putImageData(ground,0,0);
      inner.getContext('2d',{willReadFrequently:true}).putImageData(colour,0,0);
      const inset=createGroup('tail-mint',tail.id,'侧马尾 · 内卷薄荷绿',tail.rect,tail.cols,tail.rows);
      registerPart(inset,'tail-mint',inset.label,inner);
      return outer;
    }

    // Boundaries are in the supplied 424 x 848 painting. The underside
    // runs from a fold on the left to the next coil on the right. Keep
    // each return behind BOTH faces. A turn never reverses that order.
    const spiralCuts=[
      ['tail-root','束口','Ponytail_Root',0,0,51,0,''],
      ['tail-end','发梢','Ponytail_Tips',1,166,212,1.65,
        'M249 666 Q234 694 218 705 L163 714 V848 H424 V661Z'],
      ['tail-return-low','下卷内弧','Ponytail_Return_Low',-1,151,177,1.5,
        'M146 605 H296 L229 701 L170 715Z'],
      ['tail-return-mid','中卷内弧','Ponytail_Return_Mid',-1,125,147,1.87,
        'M57 498 H297 L292 580 L165 606 H58Z'],
      ['tail-return-upper','上卷内弧','Ponytail_Return_Upper',-1,83,109,2.2,
        'M62 331 H353 V449 H57Z'],
      ['tail-low','下卷正面','Ponytail_Spiral_Outer_Low',1,131,171,1.31,
        'M134 660 C142 614 174 593 204 578 Q250 541 277 528 L326 521 V610 '+
        'L282 620 C258 644 197 684 151 690Z'],
      ['tail-mid','中卷正面','Ponytail_Spiral_Outer_Mid',1,91,145,1.72,
        'M45 508 Q53 470 125 438 C196 382 238 361 336 363 L369 384 V508 L297 510 '+
        'C249 525 159 516 108 562 Q91 576 105 584 L39 583Z'],
      ['tail-upper','上卷正面','Ponytail_Spiral_Outer',1,26,104,1.96,
        'M0 218 L154 201 Q180 193 200 178 Q250 166 373 111 L416 85 L424 97 V337 '+
        'C337 359 210 336 132 370 Q64 405 88 427 L62 436 H0Z']
    ].map(([key,name,role,order,start,end,radius,path],i)=>({
      key,name:'侧马尾 · '+name,role,order,start,end,radius,path,
      id:i?key:'ponytail_left',stencil:10+i
    }));
    const spiralPlanes=new Map();
    for(const p of spiralCuts){
      if(!p.order)continue;
      capDynamics.set(p.key,{key:p.key,side:1,frequency:14.8-.034*p.start+(p.order>0?.58:-.85),
        damping:p.order<0?.62:.68,x:0,v:0,tip:0,tipV:0});
    }
    // Relative exposure to translation. The bound crown, the knot and
    // the painted highlights stay on their parents. Existing per-layer
    // springs also carry this motion to the numeric stage output.
    for(const [key,loose] of Object.entries({
      'temple-wing-west':1.24,'temple-wing-east':.84,'temple-return-east':1.05,'hem-west':.41,
      'side-tip-west':.72,'wisp-east':.92,'wisp-west':.85,
      'tail-upper':.19,'tail-low':.32,'tail-end':.71,
      'tail-return-upper':1.18,'tail-return-low':.89
    }))capDynamics.get(key).loose=loose;

    function buildSpiral(){
      const {x,y,w,h}=layerMeta.ponytail_left,W=w*DENSITY,H=h*DENSITY;
      const grey=splitTail({id:'ponytail_left',rect:[x,y,w,h],cols:32,rows:70});
      const source=grey.getContext('2d').getImageData(0,0,W,H).data;
      const g=partCanvas(W,H).getContext('2d',{willReadFrequently:true});
      const owner=new Uint8Array(W*H);
      for(const [index,cut] of spiralCuts.entries()){
        if(!cut.path)continue;
        g.clearRect(0,0,W,H);
        g.fill(new Path2D(cut.path));
        const mask=g.getImageData(0,0,W,H).data;
        for(let k=0;k<owner.length;k++)if(mask[4*k+3]>=128)owner[k]=index;
      }
      // The endpoint wraps in front of the last return, underneath
      // the silver face. Keep the mint tip attached to the return.
      for(let v=205;v<H;v++)for(let u=0;u<W;u++){
        const k=v*W+u;
        if(!source[k*4+3])continue;
        // Do not leave any isolated antialias pixels on the root. Keep
        // all the line art of the pale rim on the outward-facing coil.
        if(!owner[k])owner[k]=v<377?7:v<441?4:v<530?6:v<581?3:v<660?5:v<712?2:1;
        if(owner[k]===2&&v>=667&&(v>=713||u>249-.79*(v-667)))owner[k]=1;
        if(owner[k]===4&&v<373&&source[k*4]>127&&u<260)owner[k]=7;
        if(owner[k]===3&&v<538&&source[k*4]>130&&u<230)owner[k]=6;
      }
      for(const [index,cut] of spiralCuts.entries()){
        let l=W,t=H,r=0,b=0;
        for(let k=0;k<owner.length;k++){
          if(owner[k]!==index||!source[k*4+3])continue;
          const u=k%W,v=Math.floor(k/W);
          l=Math.min(l,u);r=Math.max(r,u);t=Math.min(t,v);b=Math.max(b,v);
        }
        if(r<l||b<t)throw Error('Empty coil '+cut.key);
        // Extrude only UNDER the neighbouring face. A second copy of
        // its contour would produce a moving outline on the return.
        const padding=index<5?16:0;
        l=Math.max(0,l-padding);t=Math.max(0,t-padding);
        const width=Math.min(W,r+1+padding)-l,height=Math.min(H,b+1+padding)-t;
        const rect=[x+l/DENSITY,y+t/DENSITY,width/DENSITY,height/DENSITY];
        const outer=partCanvas(width,height);
        const ctx=outer.getContext('2d',{willReadFrequently:true});
        const region=ctx.createImageData(width,height),pixels=region.data;
        const edge=ctx.createImageData(width,height);
        const dist=new Uint8Array(width*height);
        for(let j=0;j<dist.length;j++){
          const k=(t+Math.floor(j/width))*W+l+j%width;
          if(!source[4*k+3])continue;
          if(owner[k]===index){
            for(let c=0;c<4;c++)pixels[4*j+c]=source[4*k+c];
            if(pixels[4*j+3]>210)dist[j]=1;
          }else if(owner[k]>index&&source[4*k+3]>235)dist[j]=255;
        }
        for(let d=1;d<=padding;d++){
          for(let j=0;j<dist.length;j++){
            if(dist[j]!==255)continue;
            const step=dist[j-width]===d?width:dist[j+width]===d?-width:
              j%width&&dist[j-1]===d?1:(j+1)%width&&dist[j+1]===d?-1:0;
            if(!step)continue;
            const q=j-step;
            const src=d===1?pixels:edge.data;
            for(let c=0;c<4;c++)edge.data[4*j+c]=src[4*q+c];
            dist[j]=d+1;
          }
        }
        if(padding){
          const plane=partCanvas(width,height);
          // Keep line pixels out of the exposed dark filler. The base
          // colour of each return is measured from the original fold.
          if(cut.order<0){
            for(let j=0;j<dist.length;j++){
              const q=4*j;
              if(!edge.data[q+3])continue;
              const value=arClamp(edge.data[q],72,116);
              for(let i=0;i<3;i++)edge.data[q+i]=mix(value,cut.key==='tail-return-low'?129:91,.62);
            }
          }
          plane.getContext('2d').putImageData(edge,0,0);
          materialSheets.set('padding-'+cut.key,plane);
        }
        ctx.putImageData(region,0,0);
        const group=createGroup(cut.id,'ponytail_left',cut.name,rect,
          Math.max(8,Math.ceil(rect[2]/3.25)),Math.max(9,Math.ceil(rect[3]/2.85)));
        const piece=registerPart(group,cut.key,cut.name,outer,{role:cut.role});
        piece.x=Math.round(x*DENSITY)+l+piece.left;
        piece.y=Math.round(y*DENSITY)+t+piece.top;
        spiralPlanes.set(cut.key,{...cut,group,l,t,width,height,
          uv:[l/W,t/H,width/W,height/H]});
      }
    }

    // Curved rows follow the rising diagonal of each turn. Pin the box
    // boundary, including all four corners, for watertight rest UVs.
    function spiralFlow(cut){
      const slope=cut.key==='tail-end'?.095:cut.order<0?-.098:-.176;
      return (u,v)=>[u,v+4*v*(1-v)*slope*Math.sin((u-.5)*Math.PI)];
    }

    function spiralOffset(cut,u,v,yaw,twist,lag){
      if(!cut.order)return [0,0];
      const t=arClamp((v-cut.start)/(cut.end-cut.start),0,1);
      const round=Math.sin(Math.PI*t);
      const ramp=arSmoothstep((v-18)/45);
      const drag=mix(twist,lag,arSmoothstep((v-55)/103));
      const motion=layerMotion(cut.key);
      const coil=capDynamics.get(cut.key);
      const slip=coil?Math.tanh(coil.tip*.48):0;
      const rad=cut.radius*ramp*(.38+.62*round)*motion;
      const projection=.72*yaw+.75*drag-.33*slip;
      const skew=arClamp((u-51)/52,-1,1);
      const dx=rad*(cut.order*projection-.19*skew*yaw*yaw);
      const dy=rad*(.33*cut.order*(drag-.67*skew*yaw)-.21*slip);
      return [dx,dy];
    }

    function tailSlip(v,twist,lag,yaw=0){
      const t=arSmoothstep((v-40)/98);
      const osc=Math.sin((v-57)*Math.PI/66);
      const depth=layerMotion('tail-mint')*arSmoothstep((v-24)/31);
      const slide=t*looseEnd('tail-mint');
      return [.62*slide-.54*depth*(twist*(1-t)+lag*t)*osc-.48*yaw*depth,
        .36*slide*osc+.31*depth*lag-.14*yaw*depth*osc];
    }

    // PSD edits address the original split spiral by its source UVs.
    // Keep that full set together when any of its pieces were replaced.
    function useSideWave(){
      return !MANIFEST.overrides?.some(key=>key==='curl-east'||key==='nape-tie'||key.startsWith('tail-'));
    }

    // The upper fold faces the light while the lower turn rolls away.
    // Translate colour across their own UVs, leaving coverage, mint ink
    // and the knot on the very same vertices at every pitch.
    function waveLightPose(r,key,twist,lag){
      const upper=key==='tail-upper',lower=key==='tail-low';
      const roll=Math.sin(r.headRotation);
      const turn=upper?twist:lower?lag:.5*(twist+lag);
      const facing=arClamp(.62*r.sinYaw+.31*roll+.41*turn,-1,1);
      const down=mix(arSmoothstep(-r.pitch/.76),bowFollow(),upper?.24:.49);
      return {
        gain:.68+.18*down+.10*Math.abs(facing),
        dx:(upper?-8:lower?7:4.5)*facing,
        dy:(upper?6.4:lower?-5:3.6)*down+turn*2.2-2.4*r.pitch
      };
    }

    function strandLight(key,rect){
      const id='strand-light-'+key;
      let atlas=materialSheets.get(id);
      if(!atlas){
        const [x,y,w,h]=rect;
        atlas=partCanvas(w*DENSITY,h*DENSITY);
        const g=atlas.getContext('2d');
        g.setTransform(DENSITY,0,0,DENSITY,-x*DENSITY,-y*DENSITY);
        const soft=(u,v,rx,ry,angle,color)=>{
          g.save();
          g.translate(u,v);g.rotate(angle);g.scale(rx,ry);
          const grad=g.createRadialGradient(0,0,0,0,0,1);
          grad.addColorStop(0,color);
          grad.addColorStop(1,color.slice(0,7)+'00');
          g.fillStyle=grad;g.fillRect(-1,-1,2,2);
          g.restore();
        };
        if(key==='temple-east'){
          soft(481,180,12,48,.3,'#fff9ef41');
          soft(479,223,13,44,.79,'#6357635b');
          soft(459,236,22,7,-.49,'#fbece942');
        }else if(key==='temple-west'){
          soft(280,169,17,50,-.2,'#fff9ef35');
          soft(291,219,11,37,-.75,'#5549565d');
          soft(312,231,26,7,.54,'#fcf0df54');
        }else if(key==='tail-upper'){
          // Contact with the ribbon, the rounded silver face, then
          // reflected light where it curls under the green edge.
          soft(12,9,26,17,.53,'#50404e96');
          soft(37,44,16,34,-.22,'#fff5ed6b');
          soft(32,77,29,12,-.51,'#62576770');
        }else if(key==='tail-mid'){
          soft(19,45,12,40,.32,'#433c4c84');
          soft(1,58,8,29,.42,'#fff1ea4d');
          soft(5,92,25,14,.64,'#4e414f73');
        }else{
          soft(-16,64,27,24,.2,'#55455769');
          soft(-8,106,31,13,.72,'#fff7ec69');
          soft(24,139,18,14,-.41,'#53445881');
        }
        materialSheets.set(id,atlas);
      }
      return atlas;
    }

    function waveLight(r,key,rect,twist,lag){
      if(renderer.domeInk===false||!['tail-upper','tail-mid','tail-low'].includes(key))return null;
      return {atlas:strandLight(key,rect),...waveLightPose(r,key,twist,lag)};
    }

    // The silver side lock turns over twice. Each plate is cached once
    // in strand space, then skinned to the tangent field of the binding.
    function drawSideWave(r,tail,twist,lag){
      if(!state.layerVisible.ponytail_left)return;
      const ink='#514951',edge='#625961',glint='#fffaf2a8';
      const up=layerMotion('tail-upper')*twist;
      const roll=layerMotion('tail-mid')*lag;
      const slip=Math.tanh((phys.tipAngle-r.tailEnd)/8);
      // The short top fold releases before the long bottom turn. Apply
      // the bend across neighbouring plates, never at an ink boundary.
      const carry=key=>{
        const hinge=capDynamics.get(key);
        return layerMotion(key)*Math.tanh(.62*hinge.tip);
      };
      const high=carry('tail-upper'),low=carry('tail-low');
      const end=layerMotion('tail-end')*slip;
      // Relative motion across the coil. Use the velocity of each
      // damped tip so braking releases the outer hair even when the head
      // stops at a nonzero angle. These terms vanish in a held pose.
      const release=key=>layerMotion(key)*Math.tanh(capDynamics.get(key).tipV/3.8);
      const brake=release('tail-upper'),swing=release('tail-low');
      const trail=release('tail-return-upper'),flick=release('tail-end');
      const wisp=carry('tail-return-upper');
      // Preserve the full stroke when the lock reverses rapidly. The
      // smaller displacement is visible as the two folds settle.
      const settle=4.8*(wisp-high)*(1-arSmoothstep(Math.hypot(wisp,high,trail)/.53));
      const fold=16*Math.tanh((10*high+9*low-7*roll-10*brake)/16);
      const lower=14*Math.tanh((4*low-11*swing+3*roll)/14);
      const nod=arSmoothstep(-r.pitch/.68);
      const hang=bowFollow()*layerMotion('tail-return-upper');
      const near=arSmoothstep(-r.yaw/.77);
      const lean=arSmoothstep(r.dz);
      const first=2.9*up-1.6*high-5.6+1.9*near+4.6*nod+3.8*lean;
      const middle=fold-5.7+6.2*near+3.2*lean;
      const last=lower-2.1+3*near;
      const bounce=5.3*Math.tanh(.87*high-1.4*low-.86*phys.ptBounceY);
      const lift=5.8*Math.tanh(2.1*(low-high)-.95*carry('tail-end')+.66*nod+.42*brake);
      // As the lower coil catches up it briefly takes up the slack at
      // shoulder height. The upper wisp never shares this vertical pull.
      const slack=5.2*Math.tanh((phys.rootAngle-phys.tipAngle)/4);
      const shoulder=-6+10*Math.tanh((-1.9+1.4*nod+bounce+lift+slack)/10);
      const curlBack=Math.tanh(capDynamics.get('tail-return-low').tipV/3.8);
      const mint=state.layerVisible['tail-mint'];
      const mintWash=(wash,x,y,x1,y1)=>wash(x,y,x1,y1,[
        [0,'#64817854'],[.32,'#a9e4c9dc'],[.67,'#a6dfc6b0'],[1,'#719d9088']]);
      const plate=(key,rect,paint,drift=0,colour=false)=>{
        if(!state.layerVisible[key])return;
        const [,,w,h]=rect;
        const slide=drift*layerMotion(key);
        const point=(x,y)=>{
          const t=arSmoothstep((y-4)/44),bend=arSmoothstep((y-24)/70);
          const u=arSmoothstep((y-86)/66);
          const spread=1+.065*up*t*(1-bend)-.07*roll*bend+.062*r.sinYaw
            +.14*u-.09*arSmoothstep((y-155)/28);
          // Roll around the tie first, then pass the bend through the
          // shoulder. The front face and its shaded back share this map.
          const free=arSmoothstep((y-139)/51);
          const fibre=key==='tail-return-upper'?arSmoothstep((y-8)/53):0;
          // The loose end follows the first turn only. Carrying the
          // shoulder's bend into it makes an unwanted corner on a nod.
          const path=mix(mix(first,middle,bend),last,u);
          const arc=first+2.7*high-4.6*trail+1.5*near-settle;
          // As the tie dips, the outside of the arc separates before
          // its point follows. Let the point hang back at the reversal.
          const fan=2.5*hang-2.9*nod-1.7*bend-3.7*Math.max(0,hang-nod);
          // Keep the lower edge of the first coil tucked under its
          // fullest section. Carry the loose end a fraction of the way
          // into the next bend, without pulling it across the shoulder.
          const dome=arSmoothstep((y-6)/40)*(1-arSmoothstep((y-46)/48));
          const belly=dome*arSmoothstep((x-11)/31)*(3.6-1.9*nod-1.3*up);
          const tuck=arSmoothstep((y-50)/37)*(3.4+1.7*nod);
          const dx=t*slide+mix(t*path+belly,arc+.24*(middle-first)*bend-tuck+fan,fibre)
            -free*9*flick+u*end*4.3;
          const rise=arSmoothstep((y-45)/40)*(1-arSmoothstep((y-89)/55));
          const dy=t*(1.5*up+nod*6.5-.2)+rise*shoulder*(1-fibre)
            -2.45*u*roll+fibre*(-1.1+2.8*trail+bend*(1.5*nod+2.7*hang))-free*3.5*end*end;
          return tail(468+x*spread+dx,259+.956*y+dy);
        };
        const id='wave-'+key+(colour&&mint?'-mint':'');
        lookCut(id,rect,Math.ceil(w/5),Math.ceil(h/3),g=>paint(brushLook(g)),point,
          {compact:[Math.ceil(w/11),Math.ceil(h/6)],mipmaps:true,
            domeDetail:waveLight(r,key,rect,up,roll)});
      };
      plate('tail-root',[-17,-10,57,53],({fill,wash})=>{
        fill('M-13 0 Q-3 -13 20 1 Q34 9 37 32 L8 40 Q5 18 -13 12Z',
          wash(4,0,18,38,[[0,'#50454f'],[.6,'#797176'],[1,'#aea6a8']]),ink,.78);
      });
      // Loose filament behind the top fold, with a second, shorter hook.
      plate('tail-return-upper',[0,-8,64,101],({fill,line,wash})=>{
        fill('M4 -4 C31 1 58 27 58 59 C58 77 48 86 34 89 C48 82 51 71 50.5 57 C50 24 31 6 4 -4Z',
          '#d6d0cf54',wash(42,6,48,89,[[0,edge],[.7,'#514851df'],[1,'#554d5787']]),.69);
        line('M4 -5 C44 -4 55 14 51 44',wash(30,0,50,44,[[0,edge],[.68,'#524852be'],[1,'#52485200']]),.76);
      },2.2*up+1.2*r.sinYaw-1.6*high);
      plate('tail-return-low',[-19,102,63,82],({fill,wash})=>{
        fill('M-8 105 C20 113 59 119 30 142 C53 121 17 114 -8 105Z',
          '#cac3c5dc',edge,.61);
        fill('M-14 114 C36 119 41 150 6 165 Q-8 172 -4 181 C-22 168 7 161 9 147 Q11 130 -14 114Z',
          wash(4,127,21,165,[[0,'#514953'],[.46,'#807880'],[1,'#b5aeb0']]),ink,.77);
      },-2*roll+3.1*curlBack-3*low);
      plate('tail-end',[-21,123,58,76],({fill,line,wash})=>{
        fill('M19 125 C42 145 22 157 6 168 Q-16 182 9 197 Q-38 183 -10 160 C5 151 21 144 19 125Z',
          wash(18,139,-2,181,[[0,'#7c737e'],[.32,'#948c96'],[.66,'#cac3c5'],[.85,'#d6cfce'],[1,'#b8b0b5']]),edge,.71);
        line('M17 151 C10 162 -20 172 -7 186','#ece5dfb5',.85);
        line('M13 157 Q-22 180 1 196','#504855a0',.63);
      },2*slip);
      plate('tail-return-mid',[-42,48,63,81],({fill,line,wash})=>{
        fill('M12 50 Q-5 62 -28 81 C-53 109 -22 122 18 124 L-8 105 Q-33 95 12 50Z',
          wash(-31,80,-3,125,[[0,'#bcb4b5'],[.54,'#d6cfce'],[1,'#827780']]),edge,.84);
        line('M-19 74 Q-60 109 -10 123','#6d646fbe',.72);
        line('M-24 83 Q-48 116 -9 118',glint,.94);
      },-2.85*roll);
      // The darker underside runs behind the mint return and under the
      // shoulder fold. The two changes in depth need different shading.
      plate('tail-mid',[-25,0,64,108],({fill,line,wash})=>{
        fill('M1 2 C22 34 -13 50 -13 70 C-13 90 1 100 13 106 C5 78 34 74 32 44 Q31 11 1 2Z',
          wash(-11,42,25,79,[[0,'#837984'],[.23,'#aba5a9'],[.44,'#b6afb1'],[.68,'#a49ea4'],[.84,'#908995'],[1,'#77707a']]),ink,.78);
        line('M14 24 C23 54 1 68 -2 80',wash(14,22,1,80,[[0,'#f7efe900'],[.65,'#f7efe962'],[1,'#f7efe900']]),1.12);
        line('M1 9 Q16 29 1 53','#554d594f',.82);
      });
      plate('tail-upper',[-4,-7,61,95],({fill,line,wash})=>{
        fill('M0 -4 C29 -2 49 18 49 45 C49 68 33 76 9 84 C28 60 29 25 0 -4Z',
          wash(13,34,50,44,[[0,'#98919a'],[.22,'#b6afb3'],[.43,'#c5bfc1'],[.67,'#d0cbca'],[.83,'#cbc6c8'],[1,'#afa8ad']]),
          wash(0,3,0,84,[[0,'#51495177'],[.54,'#514951'],[1,'#514951a9']]),.76);
        fill('M3 0 Q33 10 44 31 Q32 18 25 22 Q15 8 3 0Z',
          wash(6,1,42,28,[[0,'#fff9ed00'],[.65,'#fff9ed32'],[1,'#fff9ed00']]));
        if(mint)fill('M6 2 C36 23 39 65 10 83 C25 59 27 26 6 2Z',mintWash(wash,8,3,24,76));
        line('M15 10 C37 33 32 61 11 80','#fffdf645',.81);
        line('M34 11 C47 27 57 58 32 73',wash(32,15,39,73,[[0,'#82798000'],[.54,'#82798063'],[1,'#82798000']]),.64);
      },0,true);
      if(state.layerVisible['back hair']){
        plate('curl-east',[-4,9,30,79],({fill,line})=>{
          fill('M8 13 C27 34 23 65 10 82 C20 65 20 37 8 13Z','#efeae581');
          line('M10 15 C27 38 24 65 10 82','#645c6599',.58);
        },2.8*up);
      }
      plate('tail-low',[-32,57,72,106],({fill,line,wash})=>{
        // Fade the crease where the two surfaces meet. An outline all
        // the way around the cut would draw a spike through the return.
        fill('M-4 58 C-25 90 2 101 22 112 C42 124 35 144 12 157 C32 126 -9 131 -24 108 Q-40 86 -4 58Z',
          wash(-17,61,-4,151,[[0,'#a099a100'],[.14,'#aaa3a8'],[.29,'#c0babc'],[.55,'#d6cfce'],[.74,'#c9c1c3'],[1,'#736d78']]),
          wash(0,60,0,91,[[0,'#51495100'],[.39,'#51495155'],[1,ink]]),.93);
        fill('M-28 93 C-19 117 20 115 25 137 Q-3 120 -13 117 Q-27 107 -28 93Z','#f6eee85e');
        if(mint)fill('M-9 66 C-22 94 5 105 20 119 C-3 110 -36 105 -9 66Z',
          mintWash(wash,-14,65,17,122));
        line('M-16 79 C-18 106 21 112 26 131','#f7fff55a',1.05);
        line('M-20 110 Q-14 119 11 125','#75697380',.65);
        line('M0 99 C42 113 42 137 22 151','#786c79ab',.73);
        line('M-18 75 C-33 117 65 99 25 147',wash(-16,74,26,148,[[0,'#625a6400'],[.56,'#625a645e'],[1,'#625a649c']]),.59);
      },0,true);
    }

    function drawSpiral(r,tail,twist,lag){
      if(!state.layerVisible.ponytail_left)return;
      const mint=state.layerVisible['tail-mint']?groupSheet('tail-mint'):null;
      const {x:x0,y:y0}=layerMeta.ponytail_left;
      for(const cut of spiralPlanes.values()){
        if(!state.layerVisible[cut.key])continue;
        const {id,group,stencil,l,t,width,height}=cut;
        const {rect,cols,rows}=group;
        const shadow=[2,3,.11,1],flow=spiralFlow(cut);
        const project=(x,y)=>{
          const [du,dv]=spiralOffset(cut,x-x0,y-y0,r.yaw,twist,lag);
          const p=tail(x+du,y+dv);
          if(cut.order<0)p[2]*=1-.075*Math.abs(r.yaw)-.046*Math.abs(lag);
          return p;
        };
        const grey=groupSheet(group);
        if(renderer.gl){
          renderer.surface(id,grey,rect,cols,rows,project,{flow,shadow,aa:true,mask:stencil});
          if(mint)renderer.surface('mint-'+id,mint,rect,cols,rows,(x,y)=>{
            const [dx,dy]=tailSlip(y-y0,twist,lag,r.yaw);
            return project(x+dx,y+dy);
          },{flow,clip:stencil,aa:true,uv:cut.uv});
        }else{
          let sheet=grey;
          if(mint){
            sheet=cut.sheet??=partCanvas(width,height);
            const g=sheet.getContext('2d');
            g.globalCompositeOperation='copy';g.drawImage(grey,0,0);
            g.globalCompositeOperation='source-atop';
            for(let top=0;top<height;top+=8){
              const v=(t+top)/DENSITY;
              const [du,dv]=tailSlip(v,twist,lag,r.yaw);
              const [nu,nv]=tailSlip(v+8/DENSITY,twist,lag,r.yaw);
              g.drawImage(mint,l,t+top-dv*DENSITY,width,8+(dv-nv)*DENSITY,
                (du+nu)*.5*DENSITY,top,width,8);
            }
          }
          renderer.surface(id,sheet,rect,cols,rows,project,{flow});
        }
      }
    }



