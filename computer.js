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
