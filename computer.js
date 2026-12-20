(() => {
  const canvas = document.getElementById('computer');
  const c = canvas?.getContext('2d');
  if (!c) return;
  const BLUE = '#0000cd', LIGHT = '#e9ebff', MID = '#b7bcf9', WHITE = '#fff';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const polygon = (points, fill, stroke = BLUE) => {
    c.beginPath(); points.forEach(([x,y],i) => i ? c.lineTo(x,y) : c.moveTo(x,y));
    c.closePath(); if (fill) {c.fillStyle=fill;c.fill();} if(stroke){c.strokeStyle=stroke;c.stroke();}
  };
  const line = (points, stroke=BLUE) => {
    c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=stroke;c.stroke();
  };
  const rect = (x,y,w,h,fill,stroke) => {
    if(fill){c.fillStyle=fill;c.fillRect(x,y,w,h);}
    if(stroke){c.strokeStyle=stroke;c.strokeRect(x+.5,y+.5,w-1,h-1);}
  };
  const globe = (angle) => {
    const cx=154, cy=75, radius=39, tilt=-.27;
    const proj = (lat,lon) => {
      const x=radius*Math.cos(lat)*Math.sin(lon+angle);
      const y=radius*Math.sin(lat);
      const z=radius*Math.cos(lat)*Math.cos(lon+angle);
      return [cx+x*Math.cos(tilt)-y*Math.sin(tilt),cy+x*Math.sin(tilt)+y*Math.cos(tilt),z];
    };
    const curve = (points) => {
      for(let i=1;i<points.length;i++){
        const p=points[i-1],q=points[i];
        if(p[2]>=-.5&&q[2]>=-.5)line([[Math.round(p[0]),Math.round(p[1])],[Math.round(q[0]),Math.round(q[1])]]);
      }
    };
    for(let k=-3;k<=3;k++){
      const lat=k*Math.PI/8;
      curve(Array.from({length:73},(_,i)=>proj(lat,i*Math.PI/36)));
    }
    for(let k=0;k<12;k++){
      const lon=k*Math.PI/6;
      curve(Array.from({length:41},(_,i)=>proj(-Math.PI/2+i*Math.PI/40,lon)));
    }
    c.beginPath();c.arc(cx,cy,radius+.3,0,Math.PI*2);c.strokeStyle=BLUE;c.stroke();
  };
  function draw(angle) {
    c.clearRect(0,0,canvas.width,canvas.height);
    c.lineWidth=1;
    // Case, bezel and side panel, in one-bit computer-manual style.
    polygon([[44,20],[244,20],[269,35],[269,142],[244,161],[44,161]],WHITE);
    polygon([[244,20],[269,35],[269,142],[244,161]],LIGHT);
    for(let y=39;y<145;y+=5)line([[249,y],[264,y+8]], '#8288df');
    rect(44,20,201,141,WHITE,BLUE);
    rect(51,27,187,119,LIGHT,BLUE);
    rect(57,33,175,107,WHITE,BLUE);
    // CRT display, globe, status text and scan lines.
    rect(63,39,163,95,LIGHT,BLUE);
    c.save();c.beginPath();c.rect(64,40,161,93);c.clip();
    for(let y=41;y<134;y+=4)line([[64,y],[224,y]], '#d9ddfb');
    globe(angle);c.restore();
    c.fillStyle=BLUE;c.font='8px monospace';c.fillText('ONLINE',68,128);
    for(let x=199;x<221;x+=5)rect(x,124,3,3,BLUE);
    rect(52,150,6,4,BLUE);
    line([[65,152],[96,152]]);
    rect(222,149,10,5,WHITE,BLUE);
    // Stand and desktop keyboard.
    polygon([[111,161],[179,161],[184,172],[106,172]],LIGHT);
    rect(91,172,109,7,WHITE,BLUE);
    polygon([[56,184],[221,184],[241,201],[229,209],[42,209],[29,201]],WHITE);
    polygon([[29,201],[241,201],[229,209],[42,209]],LIGHT);
    for(let row=0;row<3;row++){
      for(let col=0;col<16;col++){
        const x=47+col*11-row*3,y=187+row*4;
        rect(x,y,8,2,(row===2 && col>4 && col<11)?MID:BLUE);
      }
    }
    rect(98,197,77,3,WHITE,BLUE);
    // Cord and mouse.
    line([[235,194],[257,194],[257,179],[273,179],[273,187]]);
    polygon([[263,187],[280,187],[287,196],[284,211],[261,211],[256,201]],WHITE);
    line([[272,187],[272,199]]);line([[259,199],[285,199]]);
  }
  let start=0,last=0,raf=0;
  function animate(t) {
    if (!start) start=t;
    if(t-last>90){draw((t-start)/3900);last=t;}
    raf=requestAnimationFrame(animate);
  }
  function update(){
    cancelAnimationFrame(raf);
    draw(0.4);
    if(!reduce.matches&&!document.hidden)raf=requestAnimationFrame(animate);
  }
  reduce.addEventListener?.('change',update);
  document.addEventListener('visibilitychange',update);
  update();
})();

// Each outline is traced in the original photo's coordinate system.
// The crops, ink and paper edges are display styles. All photos stay intact.
(() => {
  const intro = document.querySelector('.hero h1')?.parentElement;
  if (!intro) return;
  const base = document.currentScript?.src || document.baseURI;
  const photos = [
    ['sahil.webp',1152,1536,282,275,485,485,-10,2,2,
    '296,746 303,684 321,652 362,635 415,619 429,590 459,574 455,556 428,554 412,540 410,521 405,504 409,490 395,476 403,458 394,444 398,426 413,423 411,392 395,369 401,343 421,334 435,315 468,301 511,297 554,305 589,324 611,357 617,399 610,435 580,499 576,549 607,584 620,615 724,653 746,690 758,750 663,760 480,757'],
    ['glasses.webp',1152,1536,316,271,470,470,5,0,4,
    '319,735 321,630 352,616 406,592 430,551 460,548 452,487 435,451 434,428 447,422 450,367 458,343 480,321 516,302 548,292 586,300 617,318 635,351 638,393 628,435 658,434 681,447 695,471 707,526 724,578 742,598 748,644 781,715 778,740 534,730',
    '619,504 652,470 667,488 666,511 651,521 619,514'],
    ['cafe.webp',864,1536,124,260,716,716,8,3,3,
    '131,937 141,824 161,757 180,703 201,606 230,577 270,535 312,498 331,494 309,429 309,395 322,357 346,329 380,307 423,292 457,287 484,295 514,308 536,330 552,356 560,392 564,456 578,451 592,473 589,511 582,532 570,536 558,534 573,588 603,589 623,612 656,636 806,672 836,685 838,970 548,961 374,973 216,961',
    '212,887 220,805 242,675 263,625 301,630 386,610 429,646 452,684 413,699 380,718 375,739 340,763 319,797 283,823 280,834 257,848 239,876']
  ];
  const style = document.createElement('style');
  style.textContent = `
    .souvenirs {position:relative;width:min(96%,336px);aspect-ratio:2.4;margin:0 0 22px;isolation:isolate}
    .souvenir {position:absolute;width:39%;aspect-ratio:1;transform:rotate(var(--angle));filter:drop-shadow(2px 0 white) drop-shadow(-2px 0 white) drop-shadow(0 2px white) drop-shadow(0 -2px white) drop-shadow(0 1px 1.2px #15158060)}
    .souvenir-ink {position:absolute;inset:0;background:#08089a;isolation:isolate;overflow:hidden}
    .souvenir img {position:absolute;max-width:none;height:auto;filter:grayscale(1) brightness(1.18) contrast(1.16);mix-blend-mode:screen}
    .souvenir:nth-child(-n+2) img {filter:grayscale(1) brightness(1.52) contrast(1.14)}
    .souvenir-ink:after {content:"";position:absolute;inset:0;background:radial-gradient(circle,#00008055 .55px,transparent .85px) 0 0/2.2px 2.2px}
    @media(max-width:700px){.souvenirs{width:min(94%,295px);margin:0 0 18px}}
  `;
  document.head.append(style);
  const group=document.createElement('div');
  group.className='souvenirs';
  group.setAttribute('role','img');
  group.setAttribute('aria-label','Three blue café portraits of Sahil.');
  photos.forEach(([file,w,h,x,y,size,height,angle,offset,z,outline,hole],i)=>{
    const piece=document.createElement('div');
    piece.className='souvenir';
    piece.style.cssText='left:'+([1,31,61][i])+'%;top:'+offset+'%;z-index:'+z+';--angle:'+angle+'deg';
    const ink=document.createElement('div');
    ink.className='souvenir-ink';
    const points=outline.split(' ');
    if(hole) points.push(points[0],...hole.split(' '),hole.split(' ')[0],points[0]);
    ink.style.clipPath='polygon(evenodd,'+points.map(pair=>{
      const [a,b]=pair.split(',').map(Number);
      return (a-x)*100/size+'% '+(b-y)*100/height+'%';
    }).join(',')+')';
    const img=new Image(w,h);
    img.alt='';
    img.style.cssText='width:'+w*100/size+'%;left:'+(-x*100/size)+'%;top:'+(-y*100/height)+'%';
    img.src=new URL(file,base).href;
    ink.append(img);
    piece.append(ink);
    group.append(piece);
  });
  intro.prepend(group);
})();
