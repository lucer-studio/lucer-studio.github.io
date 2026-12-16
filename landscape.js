// Illustrazioni deterministiche. Nessun ciclo di rendering continuo.
function landscape(canvas, mode) {
  const ctx=canvas.getContext('2d');
  if (!ctx) return;
  const w=canvas.width, h=canvas.height, narrow=w/h<1.12;
  let seed=341+mode*741;
  function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  const colors=[
    ['#171338','#574585','#df738c','#ffbf80','#fff6cf','#ad5576','#703965','#412856','#271e42','#16142f','#0a0a18'],
    ['#07152f','#154069','#168d94','#9fe8c4','#e0ffff','#42869a','#255671','#183653','#122741','#091a2c','#070c18'],
    ['#1b103e','#573da1','#9978ee','#ffaddd','#ffeaff','#9161cb','#6345ae','#422c80','#30205d','#191738','#0d0a22']
  ][mode];
  const sx=narrow?w*.5:w*.737, horizon=h*(narrow?.79:.685), sy=horizon-h*(narrow?.108:.202);
  function grad(a,b,stops){
    const g=ctx.createLinearGradient(0,a,0,b);
    stops.forEach(([n,c])=>g.addColorStop(n,c));
    return g;
  }
  ctx.fillStyle=grad(0,horizon,[[0,colors[0]],[.44,colors[1]],[.77,colors[2]],[1,colors[3]]]);
  ctx.fillRect(0,0,w,h);
  const glow=ctx.createRadialGradient(sx,sy,0,sx,sy,w*.43);
  glow.addColorStop(0,colors[3]);glow.addColorStop(1,colors[3]+'00');
  ctx.fillStyle=glow;ctx.fillRect(0,0,w,horizon);
  for(let i=0;i<320;i++){
    ctx.fillStyle='rgba(255,255,255,'+rand()*.72+')';
    const s=rand()*w*.0013;
    ctx.fillRect(rand()*w,rand()*sy,s,s);
  }
  if(mode===1){
    for(let i=0;i<420;i++){
      const x=w*i/420, y=horizon*(.54+.19*Math.sin(i/61)+.04*Math.sin(i/13));
      ctx.fillStyle=grad(y-h*.42,y,[[0,'#52ffd200'],[.92,'#52ffd244'],[1,'#52ffd200']]);
      ctx.fillRect(x,y-h*.42,w/420+1,h*.42);
    }
  }
  const r=Math.min(w*.088,h*.136)*(mode===1?.44:1);
  ctx.fillStyle=grad(sy-r,sy+r,[[0,colors[4]],[1,colors[3]]]);ctx.beginPath();ctx.arc(sx,sy,r,0,Math.PI*2);ctx.fill();
  for(let i=0;i<50;i++){
    const x=rand()*w,y=sy+(rand()-.5)*h*.26;
    ctx.fillStyle=colors[4]+'24';ctx.beginPath();ctx.ellipse(x,y,w*(.01+.083*rand()),h*.0025*rand(),-.03,0,Math.PI*2);ctx.fill();
  }
  const relief=narrow?.43:1;
  for(let layer=0;layer<5;layer++){
    const side=layer%2?1:-1;
    const points=[];
    for(let i=0;i<=16;i++){
      const x=i/16, dist=Math.abs(x-sx/w);
      points.push(.14-layer*.03+dist*(.22+rand()*.42)+rand()*.085+side*(x-sx/w)*.18);
    }
    function split(v,amp){
      const next=[];
      for(let j=1;j<v.length;j++)next.push(v[j-1],(v[j-1]+v[j])*.5+(rand()-.5)*amp);
      next.push(v.at(-1));return next;
    }
    let ridge=points;
    for(let k=0;k<7;k++)ridge=split(ridge,.08*Math.pow(.57,k));
    ctx.beginPath();ctx.moveTo(0,horizon);
    ridge.forEach((v,i)=>ctx.lineTo(w*i/(ridge.length-1),horizon-v*h*relief));
    ctx.lineTo(w,horizon);ctx.closePath();
    ctx.fillStyle=grad(horizon-h*.25,horizon,[[0,colors[layer+5]],[1,colors[layer+4]]]);ctx.fill();
  }
  ctx.fillStyle=grad(horizon,h,[[0,colors[3]],[.22,colors[5]],[.7,colors[8]],[1,colors[10]]]);
  ctx.fillRect(0,horizon,w,h-horizon);
  for(let i=0;i<1700;i++){
    const d=rand(),x=rand()*w;
    ctx.fillStyle=Math.abs(x-sx)<w*(.015+rand()*.085)*(.3+d)?colors[4]+'99':colors[7]+'38';
    ctx.fillRect(x,horizon+d*(h-horizon),w*(.002+rand()*.024),.4+d*h*.002);
  }
  function pine(x,y,size){
    ctx.fillRect(x-size*.014,y-size,size*.028,size);
    for(let k=1;k<16;k++){
      const b=k/16,t=y-size+b*size*.9,span=size*(.018+b*.14);
      ctx.beginPath();ctx.moveTo(x,t-size*.13);
      for(let j=-5;j<=5;j++)ctx.lineTo(x+span*(j/5)*(.85+rand()*.3),t+size*(Math.abs(j)*.009+rand()*.07));
      ctx.fill();
    }
  }
  for(let j=0;j<4;j++){
    ctx.fillStyle=colors[j<2?9:10];
    const left=j%2===0, wide=j<2, len=w*(wide?(left?.64:.20):(left?.57:.14))*(narrow?.68:1);
    const n=wide?240:65;
    for(let i=0;i<n;i++){
      const d=i/n,x=left?len*(1-d):w-len*(1-d);
      const coast=horizon+(wide?.05:.32)*h;
      const y=coast-h*relief*Math.pow(d,.65)*((wide?.18:.32)+.032*Math.sin(13*d));
      ctx.fillRect(x-len/n,y,len/n*2+1,horizon+(wide?.05:.32)*h-y);
      pine(x,y+1,h*relief*Math.min(1,d*14)*(.01+(.25+d)*rand()*(wide?.044:.23)));
    }
  }
}