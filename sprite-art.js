(() => {
  'use strict';
  const ink='#252320';
  const shapes=new Map();
  function form(ctx,data,fill,edge=null,width=1.18){
    if(!shapes.has(data))shapes.set(data,new Path2D(data));
    const shape=shapes.get(data);
    if(fill){ctx.fillStyle=fill;ctx.fill(shape)}
    if(edge){ctx.strokeStyle=edge;ctx.lineWidth=width;ctx.stroke(shape)}
  }
  function oval(ctx,x,y,rx,ry,fill,edge=null,width=1.1,angle=0){
    ctx.beginPath();ctx.ellipse(x,y,rx,ry,angle,0,Math.PI*2);
    ctx.fillStyle=fill;ctx.fill();
    if(edge){ctx.strokeStyle=edge;ctx.lineWidth=width;ctx.stroke()}
  }
  function pair(ctx,draw){
    draw(1);
    ctx.save();ctx.scale(-1,1);draw(-1);ctx.restore();
  }
  function eyes(ctx,x,y,r,iris,aspect=1,front=-.24,blink=false){
    pair(ctx,()=>{
      if(blink){oval(ctx,x,y,r*aspect,r*.19,'#30251f');return}
      oval(ctx,x,y,r*aspect,r,iris);
      oval(ctx,x,y+r*front,r*.45,r*.5,'#25201c');
    });
  }
  function softLegs(ctx,tone,spread,frame){
    pair(ctx,side=>{
      ctx.save();ctx.rotate(side*Math.sin(frame)*.053);
      form(ctx,`M7 -7 Q10.6 -8.3 13.2 ${-11-spread}
              M9 0 Q13.9 .15 16.5 -1.05 M7.8 6.2 Q11.7 8.55 13.3 ${12.1+spread}`,null,tone,2.48);
      ctx.restore();
    });
  }
  const ladybugShell='M0 -9.2 C-8.5 -9.45 -12 -3.5 -11.15 3.73 C-10.3 10.7 -5.74 15.1 0 15.13 C5.9 15.1 10.34 10.65 11.17 3.73 C12 -3.5 8.3 -9.32 0 -9.2 Z';
  function ladybug(ctx,frame,blink,gold=false){
    const trim=gold?'#674318':ink;
    const legs=gold?'#9a5820':'#322b24';
    if(gold){
      const gloss=ctx.createRadialGradient(0,1,7,0,1,20);
      gloss.addColorStop(0,'#e7ac4740');gloss.addColorStop(1,'#e7ac4700');
      oval(ctx,0,1,20,20,gloss);
    }
    softLegs(ctx,legs,0,frame);
    pair(ctx,()=>{
      form(ctx,'M3.8 -12.3 Q5.6 -16 8 -17.5',null,legs,1.86);
    });
    oval(ctx,0,-10.7,7.15,5.5,gold?'#573923':'#39332b',trim,1.2);
    eyes(ctx,2.92,-12.55,1.30,gold?'#fff2ba':'#fff1d2',1.08,-.24,blink);
    form(ctx,ladybugShell,gold?'#f5bf42':'#e54c36',trim,1.55);
    form(ctx,'M.53 -8.43 C6.93 -8.99 11.06 -3.74 10.49 3.42 C9.90 9.23 5.51 14.19 .30 14.45 Q.63 12.4 .45 10.5 C7.44 9.65 10.66 -2.23 .53 -8.43 Z',
      gold?'#d18f27':'#ba382b');
    form(ctx,'M-9.25 -.12 Q-8.70 -6.36 -2.33 -7.78 L-2.76 -6.22 Q-6.62 -4.98 -8.60 -.4 Z',gold?'#ffefa2':'#ff9a70');
    form(ctx,'M0 -8.9 Q-.39 2.30 .13 14.55',null,trim,gold?1.35:1.46);
    pair(ctx,()=>{
      oval(ctx,4.72,-.8,2.20,2.13,gold?'#785022':'#383026',null,0,.12);
      oval(ctx,4.64,6.10,2.37,2.51,gold?'#785022':'#383026',null,0,-.16);
    });
    if(gold)form(ctx,ladybugShell,null,'#ffd879',.67);
  }
  function beetle(ctx,frame,blink,armored=false){
    const border='#222e25';
    softLegs(ctx,border,.85,frame);
    if(!armored)pair(ctx,()=>{
      form(ctx,'M3.2 -12.45 C3.12 -15.05 6.62 -15.25 6.22 -18.38 Q6.08 -19.53 5.27 -19.70 Q4.60 -18.75 3.09 -18.12 C.97 -17.12 1.1 -15.12 1.36 -13.3 Z',
        '#4b5432',border,1.24);
    });
    oval(ctx,0,-10.3,7.4,5.6,'#404737',border,1.22);
    eyes(ctx,2.78,-12.13,.90,'#eab568',1.53,-.24,blink);
    form(ctx,'M0 -8.13 C-7.2 -9.20 -11.70 -5.46 -11.62 2.74 C-11.53 10.15 -7.63 15.42 0 15.70 C7.7 15.42 11.68 10.35 11.62 2.75 C11.55 -5.50 7.3 -9.20 0 -8.13 Z',
      '#698349',border,1.45);
    form(ctx,'M.36 -7.66 Q11.12 -8.68 10.95 2.67 Q10.6 13.82 .41 14.97 L.41 11.23 C6.98 9.8 8.68 -2.09 .36 -7.66 Z','#477044');
    form(ctx,'M-9.49 1.1 Q-8.95 -5.44 -3.11 -6.25 L-3.27 -4.60 Q-7.45 -3.22 -8.45 1.19 Z','#a0b872');
    form(ctx,'M.0 -7.65 Q-.41 4.94 .08 15.15',null,border,1.35);
  }
  function butterfly(ctx,frame,blink){
    pair(ctx,()=>{
      ctx.save();ctx.rotate(Math.sin(frame)*.061);
      form(ctx,'M1.95 .62 C5.25 -4.1 12.85 -4.34 16.29 -.35 C20.17 4.18 16.16 12.9 11.10 13.35 C5.86 13.65 2.03 7.25 1.95 .62 Z',
        '#cf88b4','#784c86',1.02);
      form(ctx,'M4.95 7.55 Q10.58 11.32 16.21 6.11 Q13.97 13.42 9.97 12.26 Q6.61 11.29 4.95 7.55 Z','#ac629c');
      form(ctx,'M2.28 -.75 C3.98 -8.03 11.45 -15.62 17.32 -13.87 C23.3 -12.22 20.51 -4.35 17.31 -.68 C12.72 4.62 6.45 4.25 2.28 -.75 Z',
        '#957bd2','#554680',1.1);
      form(ctx,'M5.35 -.01 Q14.96 3.17 20.3 -9.3 Q19.92 -2.73 14.97 .55 Q10.30 3.55 5.35 -.01 Z','#7656b1');
      oval(ctx,13.3,-6.62,2.58,1.64,'#ffe196',null,0,-.58);
      ctx.restore();
      form(ctx,'M1.9 -10.7 Q4.43 -15.9 8.1 -17.6',null,'#4a344e',1.45);
    });
    oval(ctx,0,2.1,3.01,10.95,'#4d3a4d','#3c2d40',.75);
    oval(ctx,0,-9.30,3.9,3.64,'#51404d','#3c2d40',.73);
    eyes(ctx,1.52,-10.40,1.02,'#fff1cd',1,-.24,blink);
  }
  function knight(ctx,frame,blink){
    ladybug(ctx,frame,blink);
    form(ctx,'M-8.05 -12.5 C-7.20 -17.43 -3.8 -19.20 0 -19.06 C4.41 -19.26 7.19 -16.96 8.18 -12.47 Q7.72 -9.73 4.99 -8.43 Q.17 -9.57 -5.03 -8.48 Q-7.81 -9.80 -8.05 -12.5 Z','#8b9b90','#34362e',1.15);
    form(ctx,'M-6.71 -13.15 Q-4.16 -17.99 .32 -17.90 Q1.18 -17.88 2.14 -17.20 Q-1.77 -17.86 -5.81 -12.26 Z','#d2d4b8');
    form(ctx,'M-6.66 -12.74 Q0 -13.84 6.67 -12.74 Q6.98 -10.58 4.94 -9.77 Q0 -10.74 -4.81 -9.77 Q-6.93 -10.68 -6.66 -12.74 Z','#39352f');
    eyes(ctx,2.68,-11.95,.82,'#f5d8a2',1.08,-.24,blink);
    form(ctx,'M-1.61 -18.83 Q.68 -23.72 6.85 -21.99 Q3.44 -20.53 1.62 -17.02 Z','#b8413e','#60342d',.93);
    form(ctx,'M-11.25 -1.16 Q-8.93 -.09 -6.28 -1.12 Q-4.72 4.53 -3.26 9.89 Q-5.33 13.09 -8.86 14.05 Q-12.36 10.68 -13.57 3.39 Z',
      '#ab4941','#5d332b',1.10);
    form(ctx,'M-11.03 .07 Q-8.95 .92 -7 -.03 L-4.47 9.55 Q-6.22 11.96 -8.65 12.78 Q-11.55 9.3 -12.47 3.48 Z',null,'#e2ad5c',.79);
    form(ctx,'M-10.63 8.2 Q-10.83 4.45 -7.08 3.5 Q-7.32 6.03 -10.63 8.2 Z','#e8b761');
  }
  function ironGuard(ctx,frame,blink){
    beetle(ctx,frame,blink,true);
    form(ctx,'M-8.24 -10.84 C-7.74 -16.59 -4.27 -18.07 .10 -18.0 C4.41 -18.02 7.72 -15.98 8.18 -10.87 Q7.31 -8.97 5.62 -8.60 Q.15 -9.66 -5.59 -8.65 Q-7.4 -9.03 -8.24 -10.84 Z',
      '#8a9d93','#2f3e35',1.26);
    form(ctx,'M-1.91 -16.54 Q-.81 -20.53 .0 -21.76 Q2.71 -19.72 2.35 -16.29 Q1.21 -15.21 -1.91 -16.54 Z',
      '#aab6a6','#3d4b3d',.83);
    form(ctx,'M-7.00 -12.41 Q.18 -13.64 6.96 -12.32 L6.57 -10.47 Q.06 -11.23 -6.41 -10.5 Z','#33423a');
    eyes(ctx,2.74,-11.90,.75,'#f0bf7b',1.52,-.24,blink);
    form(ctx,'M-9.76 -3.67 Q-6.82 -8.20 -.21 -7.95 L-.29 .75 Q-2.83 3.71 -5.82 4.25 Q-9.30 2.7 -9.76 -3.67 Z','#6d857a','#364e41',1.05);
    form(ctx,'M.35 -7.94 Q7.45 -7.70 9.80 -3.67 Q9.66 1.82 5.81 4.26 Q2.85 3.59 .29 .75 Z','#7c8f83','#364e41',1.05);
    form(ctx,'M-8.48 -3.97 Q-5.31 -6.61 -1.31 -6.51 M1.54 -6.54 Q5.55 -6.36 8.33 -3.99',null,'#c8bd87',.91);
    form(ctx,'M-10.23 3.4 Q-7.25 2.39 -5.18 4.08 Q-5.41 10.97 -7.39 13.00 Q-10.73 12.53 -12.25 9.1 Q-12.01 5.85 -10.23 3.4 Z',
      '#5e766e','#334741',1.06);
    form(ctx,'M-10.28 5.25 Q-8.93 4.30 -7.25 4.87 L-7.91 10.15 Q-9.41 10.61 -10.52 8.47 Z',
      '#b49f65');
  }
  function wingedHerald(ctx,frame,blink){
    butterfly(ctx,frame,blink);
    form(ctx,'M-4.3 4.85 Q-.1 2.7 4.18 4.85 L5.66 13.91 Q4.72 15.61 2.82 16.61 L0 13.86 L-2.7 16.46 Q-4.56 15.49 -5.58 13.86 Z',
      '#794b69','#493341',1.08);
    form(ctx,'M0 -14.18 C2.57 -14.12 4.41 -12.09 4.53 -9.52 Q3.37 -7.77 .00 -8.10 Q-3.51 -7.82 -4.47 -9.61 C-4.39 -12.11 -2.41 -14.30 0 -14.18 Z',
      '#a49380','#534138',1.02);
    form(ctx,'M-3.08 -10.91 Q.13 -11.74 3.09 -10.90 L2.6 -9.36 Q.16 -10.0 -2.57 -9.36 Z','#463640');
    eyes(ctx,1.39,-10.45,.66,'#fff0c8',1.08,-.24,blink);
    form(ctx,'M-3.61 -6.95 Q-.13 -8.11 3.55 -6.95 C3.29 -3.8 4.46 4.57 3.48 7.83 Q.18 9.93 -3.38 7.92 C-4.3 4.58 -3.34 -3.53 -3.61 -6.95 Z',
      '#926075','#553647',1.05);
    form(ctx,'M-2.81 -6.41 Q-.16 -7.25 2.73 -6.39 M-2.79 7.26 Q.05 8.99 2.72 7.25',
      null,'#e0ac75',.82);
    form(ctx,'M-1.67 1.85 Q-.65 -1.06 1.69 -1.78 Q1.81 .93 -1.67 1.85 Z','#f2ca87');
  }
  const players={ladybug,beetle,butterfly,golden:(ctx,frame,blink)=>ladybug(ctx,frame,blink,true)};
  const outfits={ladybug:knight,beetle:ironGuard,butterfly:wingedHerald};
  const scales={ladybug:1.054,beetle:1.267,butterfly:1.085,golden:1.109};
  const armorScales={ladybug:1.132,beetle:1.15,butterfly:1.04};
  window.BBRoundedPlayerPaint=(ctx,id,r,armor,frame,blink=false)=>{
    const outfit=armor&&outfits[id];
    const paint=outfit||players[id]||players.ladybug;
    const scale=(outfit?armorScales[id]:scales[id]||scales.ladybug)*r/16;
    ctx.save();ctx.scale(scale,scale);ctx.lineCap='round';ctx.lineJoin='round';
    paint(ctx,frame,blink);
    ctx.restore();
  };
})();


(() => {
  'use strict';

  const ink = '#292522';
  const cream = '#ffe0a0';
  const silver = '#c7cec0';
  const brass = '#d3a055';
  const darkBrass = '#8b663e';
  const mail = '#81978e';
  const charcoal = '#414943';
  const shapes = new Map();

  function form(ctx, data, fill, edge = null, width = 1.18) {
    if (!shapes.has(data)) shapes.set(data, new Path2D(data));
    const shape = shapes.get(data);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill(shape);
    }
    if (edge) {
      ctx.strokeStyle = edge;
      ctx.lineWidth = width;
      ctx.stroke(shape);
    }
  }

  function oval(ctx, x, y, rx, ry, fill, edge = null, width = 1.1, angle = 0) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    if (edge) {
      ctx.strokeStyle = edge;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  }

  function pair(ctx, draw) {
    draw(1);
    ctx.save();
    ctx.scale(-1, 1);
    draw(-1);
    ctx.restore();
  }

  function eyes(ctx, x, y, r, iris = '#ff7257', aspect = 1) {
    pair(ctx, () => {
      oval(ctx, x, y, r * aspect, r, iris);
      oval(ctx, x, y - r * .24, r * .45, r * .5, '#25201c');
    });
  }

  function legs(ctx, frame, data, color = ink, width = 2.25) {
    pair(ctx, side => {
      ctx.save();
      ctx.rotate(side * .105 * Math.sin(frame) + .032 * (Math.cos(frame) - 1));
      form(ctx, data, null, color, width);
      ctx.restore();
    });
  }

  function studs(ctx, points, color = cream) {
    for (const [x, y] of points) oval(ctx, x, y, .53, .51, color);
  }

  function ant(ctx, armor, frame) {
    const brown = '#533025';
    legs(ctx, frame, 'M4 -5.7 Q8.7 -10.9 13.15 -10.8 M5.4 -.9 Q10.55 -1.25 15.35 2.1 M5.1 3.1 Q10.25 7.15 11.95 10.5', brown, 2.15);
    form(ctx, 'M-3.67 -13.2 Q-5.05 -17.6 -9.15 -18.6 M3.72 -13.8 Q5.03 -17.9 9.65 -18.24', null, brown, 1.82);
    form(ctx, 'M-3.05 3.41 C-7.69 4.61 -11.31 11.58 -8.55 16.30 C-5.57 21.44 3.56 21.18 7.4 17.12 C12.1 12.46 8.15 5.19 3.16 3.36 Q.15 2.64 -3.05 3.41 Z', '#b84b38', brown, 1.5);
    form(ctx, 'M-8.05 12.92 Q-5.39 17.24 1.18 16.94 Q6.74 15.95 8.65 11.45 C8.49 18.23 3.1 20.34 -1.76 19.52 Q-6.43 19.06 -8.05 12.92 Z', '#8c3933');
    form(ctx, 'M-7.09 10.22 Q-5.72 5.93 -.99 5.86 L-1.11 7.39 Q-4.31 8.28 -5.51 10.45 Z', '#e58756');
    oval(ctx, 0, 3.76, 3.45, 3.15, '#884239', brown, 1.22);
    oval(ctx, 0, -2.64, 5.95, 6.42, '#a84839', brown, 1.27);
    form(ctx, 'M-4.62 -4.7 Q-4.37 -7.11 -.56 -8.27 L-.46 -6.85 Q-2.14 -5.74 -2.97 -4.52 Z', '#d36d4c');
    form(ctx, 'M-8.46 -11.75 C-8.35 -16.3 -4.46 -17.6 -.46 -16.98 C3.7 -17.57 7.73 -15.83 8.06 -12.11 C8.57 -8.1 4.78 -5.75 .08 -5.95 C-4.85 -5.78 -8.24 -8.27 -8.46 -11.75 Z', '#7e4133', brown, 1.4);
    form(ctx, 'M-6.6 -13.35 Q-5.18 -16.36 -1.18 -15.91 L-.96 -14.9 Q-3.61 -14.73 -5.11 -13.42 Z', '#b06746');
    if (armor) {
      form(ctx, 'M-7.46 8.95 Q-.03 4.02 7.5 9.14 Q8.07 16.11 3.44 18.46 Q0 20 -3.62 18.21 Q-7.73 16.16 -7.46 8.95 Z', '#814f3d', brown, 1.05);
      form(ctx, 'M-7.05 9.16 Q.13 6.5 7.11 9.28 L6.56 11.81 Q.12 14.5 -6.6 11.88 Z M-6.35 13.21 Q0 15.4 6.27 13.15 L5.41 15.54 Q0 17.97 -5.37 15.57 Z', '#b7794d', '#63422f', .66);
      form(ctx, 'M-5.35 9.39 Q-.28 7.69 4.94 9.42', null, '#e7b775', .66);
      studs(ctx, [[-4.9,10.65],[4.9,10.65],[-3.8,14.65],[3.8,14.65]]);
      form(ctx, 'M-7.77 -12.77 C-6.54 -16.92 -3.51 -18.2 .39 -18.01 Q6.38 -17.78 7.56 -12.92 L5.32 -13.26 Q0 -15.19 -5.3 -13.21 Z', mail, charcoal, 1.05);
      form(ctx, 'M-6.98 -13.74 Q-6.44 -12.07 -6.2 -10.32 L-7.67 -9.74 L-8.36 -12.68 Z M6.92 -13.7 Q6.42 -12.2 6.17 -10.3 L7.62 -9.76 L8.35 -12.57 Z', '#62756d', charcoal, .65);
      form(ctx, 'M-5.54 -15.72 Q-3.37 -17.12 1.42 -17.09', null, silver, .61);
    }
    eyes(ctx, 2.95, -11.9, 1.34, '#fa7458', 1.11);
  }

  function beetle(ctx, armor, frame) {
    const border = '#283b34';
    legs(ctx, frame, 'M9.5 -6.45 Q14.35 -8.7 17.2 -8.06 M10.8 .85 Q15.65 -.62 19.5 1.65 M10.12 8.85 Q14.5 10.8 16.75 14.15', border, 2.65);
    form(ctx, 'M-6.1 -12.8 Q-10.62 -15.53 -10.2 -19.05 M6.1 -12.8 Q10.62 -15.53 10.2 -19.05', null, border, 1.91);
    pair(ctx, () => {
      form(ctx, 'M6.2 -10.65 C9.65 -10.14 11.31 -13.1 10.93 -17.12 Q10.8 -18.1 10.05 -18.44 Q10.01 -16.03 8.86 -15.24 Q7.21 -14.12 6.48 -16.33 Q5.48 -16 5.43 -14.6 Z', '#497764', border, 1.13);
    });
    oval(ctx, 0, -11.13, 7.8, 5.85, '#3d6054', border, 1.32);
    eyes(ctx, 2.96, -12.04, 1.27, '#f48061', 1.16);
    form(ctx, 'M-.32 -8.75 C-8.74 -9.89 -13.42 -3.19 -12.95 5.46 C-12.35 14.73 -6.91 18.72 0 18.92 C7.51 18.76 12.46 14.35 12.98 5.43 C13.4 -3.04 8.33 -9.87 -.32 -8.75 Z', '#4f927e', border, 1.72);
    form(ctx, 'M.36 -8.01 C9.62 -9.16 12.61 -2.05 12.23 5.36 C11.65 13.39 7.04 17.79 .44 18.19 L.52 15.52 C8.16 14.41 10.35 7.5 8.48 1.03 Q6.44 -4.27 .36 -8.01 Z', '#397360');
    form(ctx, 'M-10.55 2.22 Q-9.4 -4.78 -3.47 -6.77 L-3.54 -5.37 Q-7.81 -3.33 -9.12 2.09 Z', '#90bda0');
    form(ctx, 'M-.23 -8.41 Q-.81 5.88 -.05 18.3', null, border, 1.33);
    if (armor) {
      form(ctx, 'M-11.07 -1.54 Q-8.33 -7.37 -2.15 -7.11 L-.76 -5.22 L-.8 17.52 Q-8.78 17.13 -11.28 10.48 Q-12.91 4.49 -11.07 -1.54 Z M11.07 -1.45 Q8.33 -7.37 2.15 -7.11 L.76 -5.22 L.8 17.52 Q8.78 17.13 11.28 10.48 Q12.91 4.49 11.07 -1.45 Z', mail, charcoal, 1.1);
      form(ctx, 'M-11 4.55 Q-7.97 8.92 -1.6 9.77 L-1.59 16.8 Q-7.83 16.46 -10.29 10.52 Z M11 4.55 Q7.97 8.92 1.6 9.77 L1.59 16.8 Q7.83 16.46 10.29 10.52 Z', '#536c64');
      form(ctx, 'M-10.2 -1.53 Q-8.23 -5.83 -3.94 -6.13 M-11.14 3.14 L-11.17 4.78 M4.01 -6.12 Q8.61 -5.66 10.46 -1.15', null, silver, .78);
      form(ctx, 'M-.08 -6.38 Q-.56 5.55 .09 16.94', null, brass, .93);
      studs(ctx, [[-7.6,-2.25],[7.5,-2.25],[-8.72,9.06],[8.7,9.06],[-4.0,14.5],[4,14.5]]);
      form(ctx, 'M-7.08 -13.34 Q-6.44 -17.82 -2.53 -18.31 Q3.85 -19.5 6.79 -15.36 L7.08 -13.34 Q3.85 -15.54 .19 -15.39 Q-4.05 -15.44 -7.08 -13.34 Z', '#71887e', charcoal, 1.03);
      form(ctx, 'M-5.49 -15.75 Q-3.15 -17.37 .78 -17.62', null, silver, .65);
    }
  }

  function spider(ctx, armor, frame) {
    const edge = '#463149';
    legs(ctx, frame, 'M5.85 -6.95 Q12.12 -12.18 18.03 -10.93 Q20.05 -11.74 21.15 -15.55 M6.9 -2.55 Q13.37 -7.16 20.03 -5.57 Q21.26 -5.13 23.26 -6.14 M7.73 1.95 Q16.55 -.41 21.51 3.94 Q23.03 5.17 24.63 5.34 M7.42 5.94 Q15.67 8.13 18.47 12.52 Q19.89 14.65 21.1 15.62', edge, 2.55);
    form(ctx, 'M-.29 -2.88 C-8.94 -3.68 -12.42 3.02 -11.54 9.84 C-10.71 16.37 -5.06 19.82 .12 19.69 C6.45 19.44 10.85 15.37 11.43 9.36 C12.03 3.03 8.38 -3.26 -.29 -2.88 Z', '#775077', edge, 1.6);
    form(ctx, 'M-9.76 6.22 Q-8.79 .77 -4.51 -1.17 Q.27 -2.97 4.69 -.26 Q-2.85 -.26 -8.41 6.33 Z', '#ac7193');
    form(ctx, 'M.63 5.42 Q3.4 9.11 6.83 10.49 Q3.87 11.73 1.05 15.72 Q-1.35 12.23 -4.49 10.87 Q-1.33 9.31 .63 5.42 Z', '#bd77a0');
    oval(ctx, 0, -5.89, 8.55, 6.25, '#775681', edge, 1.38);
    form(ctx, 'M-6.18 -7.52 Q-4.57 -11.0 -.75 -10.95 L-.3 -9.89 Q-3.36 -9.33 -4.92 -7.59 Z', '#a581a0');
    oval(ctx, 0, -10.29, 3.82, 2.03, '#48334a');
    pair(ctx, () => {
      form(ctx, 'M3.09 -10.67 Q3.6 -13.53 1.24 -14.15 Q1.96 -12.71 1.62 -11.47 Z', '#eed1ab', edge, .69);
    });
    if (armor) {
      form(ctx, 'M-9.5 4.08 Q-7.53 -1 -3.61 -.86 L-.02 .93 L3.64 -.87 Q8.18 -.69 9.49 4.41 Q11.66 10.8 6.56 15.26 Q3.66 17.83 0 18.24 Q-5.44 17.23 -8.73 12.76 Q-10.93 9.84 -9.5 4.08 Z', '#887f91', '#504156', 1.13);
      form(ctx, 'M-7.9 4.2 Q-5.91 1.39 -3.65 .89 Q-.08 3.8 3.7 1.06 Q5.93 1.61 7.26 3.49', null, '#cdbcc6', .72);
      form(ctx, 'M.05 4.6 L.04 15.77 M-6.0 8.1 Q-2.63 7.24 .05 4.61 Q2.87 7.19 6.12 8.16 M-6.06 10.87 Q-2.44 9.82 .04 8.24 Q2.61 9.92 6.13 10.86', null, brass, .81);
      studs(ctx, [[-6.91,6.92],[6.96,6.92],[.04,15.61]]);
      form(ctx, 'M-8.3 -8.87 Q-8.65 -11.32 -6.72 -13.02 Q-5.88 -11 -5.94 -8.85 Q-5.66 -5.11 -3.98 -3.63 Q-.22 -1.8 4.1 -3.63 Q5.86 -5 6 -8.85 Q5.91 -11.03 6.73 -13.02 Q8.57 -11.33 8.25 -8.85 L7.74 -4.85 Q4.72 -.73 .01 -.72 Q-4.67 -.73 -7.76 -4.82 Z', '#877d92', '#514254', .93);
      form(ctx, 'M-6.71 -9.62 L-6.25 -6.45 M-4.27 -3.19 Q-.14 -1.37 4.05 -3.17', null, '#cdbbcf', .62);
    }
    eyes(ctx, 3.04, -7.22, 1.44, '#f2746c', 1.05);
  }

  function wasp(ctx, armor, frame) {
    // The approved four wing paths and core silhouette are retained.
    pair(ctx, side => {
      ctx.save();
      ctx.rotate(side * .087 * Math.sin(frame) + .027 * (Math.cos(frame) - 1));
      form(ctx, 'M2.7 -4.65 C5.6 -9 14.58 -12.1 17.55 -8.7 C19.86 -5.78 15.75 -2.49 12.54 -1.44 Q6.02 1.02 2.7 -4.65 Z',
        '#abd9cebd', '#7ba797', .81);
      form(ctx, 'M3.10 -.83 C8.33 -4.49 15.0 -3.45 15.6 -.7 C16.38 2.44 11.9 4.43 8.65 3.54 Q5.22 2.54 3.10 -.83 Z',
        '#8dbbabba', '#709889', .75);
      ctx.restore();
      form(ctx, 'M4.28 -9.41 Q4.71 -13.96 7.09 -14.33', null, '#4d3024', 1.80);
      ctx.save();
      ctx.rotate(side * .106 * Math.sin(frame) + .032 * (Math.cos(frame) - 1));
      form(ctx, 'M4.94 2.1 Q9.2 3.38 10.9 7.34 M5.07 6.04 Q8.6 9.3 10.85 12.31', null, '#4d3024', 1.80);
      ctx.restore();
    });
    form(ctx, 'M-2 13.88 Q.01 19 .70 21.25 Q2.16 17.6 2.12 13.95 Z', '#452a20');
    form(ctx, 'M.26 -2.51 C-6.55 -3.47 -8.48 3.21 -6.77 8.39 C-5.71 12.77 -3.12 16.48 .52 16.42 C4.32 16.5 6.59 12.54 7.32 7.96 C8.4 2.87 6.7 -3.08 .26 -2.51 Z',
      '#efb744', '#513322', 1.17);
    form(ctx, 'M-7.42 4.15 Q.35 7.49 7.81 3.82 L7.65 6.49 Q.28 9.57 -7.03 6.78 Z M-5.85 10.29 Q.39 12.85 6.27 9.75 L5.54 12.32 Q.29 14.76 -4.78 12.68 Z', '#684220');
    form(ctx, 'M-5.95 3.34 Q-5 1.38 -3.59 1.18', null, '#ffdb83', .85);
    oval(ctx, 0, -4.15, 4.93, 4.25, '#84512b', '#513322', .85);
    oval(ctx, 0, -9.21, 5.01, 4.11, '#855331', '#533523', 1.05);
    if (armor) {
      form(ctx, 'M-4.54 -5.78 Q-.46 -7.61 4.62 -5.58 L4.04 -3.14 L2.59 -1.27 L.06 -2.31 L-2.65 -1.28 L-4.23 -3.47 Z', '#9e844e', '#654a2e', .86);
      form(ctx, 'M-3.55 -5.34 Q-.27 -6.44 3.66 -5.26', null, cream, .65);
      form(ctx, 'M-6.53 5.29 Q.25 8.44 7.06 4.91 L6.85 6.46 Q.19 9.86 -6.24 7.19 Z', brass, darkBrass, .63);
      form(ctx, 'M4.08 -4.2 Q8.29 -3.85 10.91 -.24 Q10.98 1.76 14.17 2.91 Q10.44 4.51 8.54 .84 Q6.9 -1.25 4.23 -1.63 Z', '#ad5748', '#704134', .83);
      form(ctx, 'M6.71 -2.6 Q9.21 -1.54 10.07 .25', null, '#e89465', .56);
      form(ctx, 'M-4.64 -10.78 Q-4.09 -14.57 -.06 -14.56 Q4.21 -14.57 4.78 -10.83 L3.46 -11.12 Q-.02 -12.45 -3.37 -11.11 Z', mail, charcoal, .91);
      form(ctx, 'M-3.66 -12.47 Q-2.58 -13.76 .49 -13.7', null, silver, .59);
      studs(ctx, [[-2.94,-4.23],[2.96,-4.23],[-4.79,6.59],[4.85,6.49]]);
    }
    eyes(ctx, 2.0, -9.86, 1.27, '#ff7257');
  }

  function stink(ctx, armor, frame) {
    const edge = '#434729';
    legs(ctx, frame, 'M8.01 -6.13 Q12.45 -9.46 15.66 -8.40 M9.78 -.65 Q14.21 -1.22 18.04 1.23 M8.33 6.37 Q12.65 8.81 15.76 11.6', edge, 2.29);
    form(ctx, 'M-3.8 -11.81 Q-5.77 -16.49 -9.32 -17.49 M3.78 -11.81 Q6.03 -16.83 10.11 -17.57', null, edge, 1.8);
    oval(ctx, 0, -10.4, 6.4, 5.55, '#687242', edge, 1.23);
    eyes(ctx, 2.55, -11.85, 1.18, '#fa8d58', 1.07);
    form(ctx, 'M-6.48 -8.58 Q-.25 -11.17 6.56 -8.58 Q11.81 -6.36 12.65 -1.5 Q13.01 5.64 8.31 12.04 Q4.21 16.01 .05 17.42 Q-4.61 15.84 -8.37 12.1 Q-13 6.33 -12.53 -1.64 Q-11.63 -6.42 -6.48 -8.58 Z', '#86a052', edge, 1.55);
    form(ctx, 'M-10.17 -2.42 Q-7.36 -7.48 -3.26 -7.36 L3.34 -7.41 Q7.46 -7.25 10.47 -2.58 Q5.85 2.23 .01 3.93 Q-6.05 2.29 -10.17 -2.42 Z', '#a0b166');
    form(ctx, 'M10.37 -2.31 Q12 2.96 8.05 9.96 Q4.44 14.63 .15 16.55 L.15 13.52 Q6.56 6.52 10.37 -2.31 Z', '#667f48');
    form(ctx, 'M-9.1 -3.25 Q-7.23 -6.69 -3.92 -6.79 M-7.72 7.75 Q-6.15 9.64 -4.94 10.54', null, '#b7c687', .93);
    oval(ctx, -6.5, -.15, 1.31, .96, '#cfb16a', null, 0, -.39);
    oval(ctx, 6.34, -.26, 1.05, .79, '#cfb16a', null, 0, .42);
    if (armor) {
      form(ctx, 'M-9.75 -3.29 Q-6.45 -7.26 -.13 -7.28 Q6.42 -7.31 9.81 -3.25 L9.86 3.55 Q6.64 12.14 .04 15.32 Q-6.85 12.12 -9.83 3.65 Z', '#5d7960', '#48563a', 1.14);
      form(ctx, 'M-8.71 -2.93 Q-5.46 -6.21 -.04 -6.18 Q5.33 -6.24 8.72 -2.93 L8.58 3.42 Q5.93 10.79 0 14.12 Q-6.17 10.91 -8.55 3.49 Z', null, brass, .99);
      form(ctx, 'M-3.67 -2.14 Q-.14 -3.47 3.58 -2.14 L4.17 1.22 Q3.32 5.84 0 8.4 Q-3.52 5.82 -4.13 1.15 Z', '#425c46', '#40543c', .73);
      form(ctx, 'M-2.01 .27 Q-.96 .68 0 1.99 Q.88 .68 1.94 .24 M0 2 L0 6.1', null, '#afb077', .77);
      studs(ctx, [[-7.08,1.24],[7.05,1.24],[0,11.8]]);
      form(ctx, 'M-5.52 -12.66 Q-4.53 -16.82 -.06 -17.22 Q4.45 -16.8 5.48 -12.65 L3.94 -13.16 Q-.04 -14.49 -3.95 -13.14 Z', mail, '#4e5b46', .91);
      form(ctx, 'M-4.35 -14.5 Q-2.77 -16.13 .19 -16.2', null, silver, .63);
    }
  }

  function mosquito(ctx, armor, frame) {
    const dark = '#403c31';
    legs(ctx, frame, 'M3.28 -4.15 Q9.13 -7.44 12.88 -6.39 M4.1 .15 Q10.74 1.51 14.77 6.54 M3.62 4.6 Q9.48 8.59 10.86 14.35', dark, 1.67);
    pair(ctx, side => {
      ctx.save();
      ctx.rotate(side * .13 * Math.sin(frame));
      form(ctx, 'M2.3 -4.01 C7.33 -11.83 17.54 -12.71 19.72 -8.49 C21.24 -5.42 15.82 -1.91 11.39 -.71 Q6.33 .03 2.3 -4.01 Z',
        '#bedacec5', '#739489', .86);
      form(ctx, 'M6.43 -4.98 Q11.66 -9.13 17.44 -8.47', null, '#eff1d4', .69);
      ctx.restore();
    });
    form(ctx, 'M-4.54 .6 Q-.2 -4.18 4.12 .57 C7.02 6.11 4.63 14.93 .59 18.52 Q.29 19.01 -.04 18.65 C-5.12 15.46 -6.93 6.84 -4.54 .6 Z', '#8b5141', dark, 1.22);
    form(ctx, 'M-4.18 5.75 Q.09 7.85 4.16 5.65 M-3.12 10.48 Q.02 12.04 3.17 10.53', null, '#67433b', .97);
    form(ctx, 'M-3.44 4.02 Q-2.91 1.71 -.72 1.19', null, '#c88762', .76);
    oval(ctx, 0, -2.77, 4.86, 5.17, '#54634d', dark, 1.12);
    form(ctx, 'M.23 -11.98 Q-.29 -19.02 .32 -25.5', null, dark, 1.68);
    form(ctx, 'M-.06 -16.39 L-.17 -20.4', null, '#967d64', .53);
    form(ctx, 'M-2.48 -10.94 Q-5.14 -16.1 -7.12 -16.57 M2.39 -10.91 Q5.22 -16.16 7.28 -16.57', null, dark, 1.28);
    oval(ctx, 0, -9.89, 4.54, 4.5, '#647052', dark, 1.09);
    if (armor) {
      form(ctx, 'M-4.44 -3.4 Q0 -5.93 4.42 -3.35 L4.03 1.21 Q.36 4.54 -3.91 1.44 Z M-4.02 4.7 Q.06 6.26 4.34 4.72 L3.8 7.49 Q.3 10.25 -3.67 7.48 Z', '#748e7f', '#414f42', .9);
      form(ctx, 'M-3.45 -3.03 Q-.13 -4.29 3.25 -2.97', null, silver, .61);
      form(ctx, 'M-4.15 -10.45 Q-3.55 -14.72 0 -14.83 Q3.66 -14.75 4.21 -10.48 L3 -11.13 Q0 -12.76 -3.1 -11.07 Z', mail, charcoal, .83);
      form(ctx, 'M-3.26 -12.31 Q-2.51 -13.63 -.93 -13.82', null, silver, .56);
      studs(ctx, [[-.08,.65],[.02,7.06]]);
    }
    eyes(ctx, 1.82, -9.87, 1.26, '#fd765b', .96);
  }

  function stickBug(ctx, armor, frame, pose) {
    const edge='#332119',light='#e0a86a';
    const raise=pose<8?0:pose<12?(pose-8)/4:pose<=19?1:(23-pose)/4;
    const swipe=pose<12?0:pose<=19?(pose-12)/7:raise;
    const step=pose<8?frame:0;
    oval(ctx,1,7,7,24,'#18201244',null,0,-.07);
    pair(ctx,side=>{
      for(let row=0;row<3;row++){
        const gait=Math.sin(step+(row%2)*Math.PI+(side<0?Math.PI:0))*(1-raise*.85);
        const hingeY=row===0?-8:row===1?1:7;
        let kneeX=row===2?12:14,kneeY=hingeY-4+row*4+gait*3;
        let toeX=row===2?18:22,toeY=hingeY-7+row*8+gait*5;
        if(row===0){
          const opening=(.50+.62*raise)*(1-swipe)+.08*swipe;
          const reach=24+11*raise+5*swipe;
          kneeX=10+5*raise-7*swipe;
          kneeY=-14-9*raise-7*swipe+gait*2;
          toeX=Math.sin(opening)*reach;
          toeY=-Math.cos(opening)*reach-4+gait*3;
        }
        ctx.beginPath();
        ctx.moveTo(2.7,hingeY);ctx.lineTo(kneeX,kneeY);ctx.lineTo(toeX,toeY);
        ctx.strokeStyle=edge;ctx.lineWidth=row===0?3.45:3.25;ctx.stroke();
        ctx.strokeStyle=row===0&&raise>.5?'#d89b5c':'#a16d49';ctx.lineWidth=row===0?1.85:1.55;ctx.stroke();
        oval(ctx,kneeX,kneeY,1.65,1.42,edge);
        oval(ctx,kneeX,kneeY-.2,.97,.83,light);
      }
    });
    form(ctx,'M-3.7 2C-5 8-4.3 20-1.5 29Q0 31 1.5 29C4.2 20 5.5 10 3.7 2Z','#a76538',edge,1.6);
    form(ctx,'M-1.5 6-1.8 15-.6 25',null,'#d29357',.85);
    form(ctx,'M.6 7 2.8 8 M-3 13-.7 14 2.7 13 M-2.6 20-.6 21 2.2 20 M-1.3 25 1.3 26',null,'#78452d',1);
    form(ctx,'M-3.5-14Q-5-9-3.8-2Q-4.9 4 0 8Q4.9 4 3.8-2Q5-9 3.5-14Z','#b87540',edge,1.6);
    form(ctx,'M-1.7-12-2.1-6-1.4.9',null,'#e1a768',1.12);
    form(ctx,'M-3.35-2-.2-1.2 3.5-2',null,'#75462e',.9);
    pair(ctx,side=>{
      const tip=6.4-swipe*2.7+.9*Math.sin(step*.65+side)*(1-raise*.6)*side;
      ctx.beginPath();ctx.moveTo(1.7,-17);ctx.lineTo(4.5,-23);ctx.lineTo(tip,-27.5);
      ctx.strokeStyle=edge;ctx.lineWidth=1.95;ctx.stroke();
      ctx.strokeStyle='#b97948';ctx.lineWidth=.84;ctx.stroke();
    });
    oval(ctx,0,-14.7,4.9,4.1,edge);
    oval(ctx,0,-14.9,3.9,3.25,'#c98b50');
    if(armor){
      form(ctx,'M-3.7-11Q0-13 3.7-11L3.9-5Q0-3-3.9-5Z','#858779','#42372a',1.04);
      form(ctx,'M-3.4-8Q0-10 3.4-8',null,brass,.85);
    }
    pair(ctx,()=>{
      oval(ctx,2.3,-15.75,1.63,1.53,'#4b2d21');
      oval(ctx,2.3,-15.9,1.22,1.15,'#ffe0a4');
      oval(ctx,2,-16.1,.65,.68,'#39271d');
      oval(ctx,1.78,-16.4,.24,.23,'#fff6d4');
    });
  }

  const artists = {ant, beetle, spider, wasp, stink, mosquito, stickBug};

  window.BBRoundedRegular = (ctx, kind, r, { armor = false, frame = 0, pose = 0 } = {}) => {
    const paint = artists[kind];
    if (!paint) return false;
    const scale = r / 16;
    ctx.save();
    ctx.scale(scale, scale);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    paint(ctx, armor, frame, pose);
    ctx.restore();
    return true;
  };
})();


(() => {
  'use strict';

  const ink = '#302620';
  const cream = '#fff1d2';
  const sporeEye = '#edaff2';
  const shapes = new Map();

  function form(ctx, data, fill, edge = null, width = 1.18) {
    if (!shapes.has(data)) shapes.set(data, new Path2D(data));
    const shape = shapes.get(data);
    if (fill) { ctx.fillStyle = fill; ctx.fill(shape); }
    if (edge) { ctx.strokeStyle = edge; ctx.lineWidth = width; ctx.stroke(shape); }
  }

  function oval(ctx, x, y, rx, ry, fill, edge = null, width = 1.1, angle = 0) {
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
    ctx.fillStyle = fill; ctx.fill();
    if (edge) { ctx.strokeStyle = edge; ctx.lineWidth = width; ctx.stroke(); }
  }

  function pair(ctx, draw) {
    for (const side of [1, -1]) {
      ctx.save();
      ctx.scale(side, 1);
      draw(side);
      ctx.restore();
    }
  }

  function flex(ctx, frame, amplitude, draw, x = 5, y = 0, bias = 0) {
    pair(ctx, side => {
      ctx.translate(x, y);
      ctx.rotate(Math.sin(frame + (side < 0 ? Math.PI : 0)) * amplitude + bias);
      ctx.translate(-x, -y);
      draw();
    });
  }

  function eyes(ctx, x, y, r, iris, aspect = 1, front = -.19) {
    pair(ctx, () => {
      oval(ctx, x, y, r * aspect, r * .88, iris, null, 0, -.13);
      oval(ctx, x - .1, y + r * front, r * .47, r * .48, '#25201c');
    });
  }

  function stern(ctx, x, y, r, iris = cream, edge = ink, aspect = 1.18) {
    eyes(ctx, x, y, r, iris, aspect);
    pair(ctx, () => {
      const spread = r * 1.1;
      form(ctx, 'M' + (x - spread) + ' ' + (y - r * .40) + ' Q' + x + ' ' + (y - r * .92) + ' ' + (x + spread) + ' ' + (y - r * 1.12), null, edge, Math.max(.68, r * .55));
    });
  }

  function socketLegs(ctx, frame, edge, inner, scale = 1) {
    flex(ctx, frame, .085, () => {
      ctx.scale(scale, scale);
      for (const [data,width] of [
        ['M7 -6.5 Q13.2 -7.8 16.55 -11.3',2.45],
        ['M9 .2 Q16.5 .9 19.0 -1.6',2.7],
        ['M7.8 6.1 Q14.55 9.0 17.1 13.0',2.45],
      ]) {
        form(ctx,data,null,edge,width);
        form(ctx,data,null,inner,width*.41);
      }
    });
  }

  function feelers(ctx, edge, lift = 17) {
    pair(ctx, () => {
      form(ctx,'M3.8 -11.4 Q5.9 -15.9 8.7 '+(-lift),null,edge,1.9);
    });
  }

  const fungalShapes = {
    shelves(ctx) {
      form(ctx,'M-4.54 1.18 Q-3.16 -1.84 .51 -1.26 Q4.33 -1.96 5.0 .89 Q5.0 2.37 2.62 2.72 Q.13 4.31 -2.43 2.83 Q-4.44 2.7 -4.54 1.18 Z','#523a63');
      form(ctx,'M-2.68 .78 Q-4.30 -.05 -3.71 -1.42 Q-2.97 -3.36 .23 -3.38 Q3.41 -3.48 3.94 -1.48 Q4.08 .58 1.99 1.18 Q-.37 1.68 -2.68 .78 Z','#96659f','#674675',.58);
      form(ctx,'M-3.23 -1.14 Q-.14 -2.18 3.63 -1.33 Q3.04 .17 .31 .22 Q-1.73 .38 -3.23 -1.14 Z','#b78abb');
      form(ctx,'M-4.35 1.2 Q-3.52 -.84 -1.2 .12 Q-.17 .52 -.05 1.35 Q-1.76 2.68 -4.08 2.08 Q-4.6 1.82 -4.35 1.2 Z M1.04 1.89 Q2.14 .2 4.08 .66 Q5.17 1.08 4.81 2.1 Q3.44 3.54 1.2 2.68 Z',
        '#9d70aa','#704d7e',.5);
      form(ctx,'M-2.64 1.01 Q-1.94 1.34 -1.09 1.19 M1.96 2.15 Q3.28 2.55 4.14 1.66',null,'#d1a7cc',.49);
    },
    mat(ctx) {
      form(ctx,'M-4.45 1.30 Q-3.61 -.52 -2.64 -.50 Q-2.68 -2.34 -.56 -2.3 Q1.31 -3.09 1.77 -1.76 Q3.93 -2.19 4.08 -.68 Q5.09 .24 4.00 1.05 Q3.53 2.74 2.01 2.30 Q1.34 3.53 -.87 2.60 Q-2.6 3.41 -3.28 2.43 Q-4.11 2.46 -4.45 1.30 Z',
        '#775084','#554068',.58);
      form(ctx,'M-3.08 .78 Q-1.14 -.59 -.27 .04 Q.74 -1.74 2.67 -1.57 Q3.88 -.67 2.91 .08 Q2.27 1.3 1.33 .88 Q.30 1.89 -1.27 1.19 Q-2.18 1.59 -3.08 .78 Z','#a476ae');
      form(ctx,'M-2.07 1.11 Q-.82 1.22 .44 .26 M-.24 .65 Q.29 .95 .64 1.62 M.40 .28 Q1.25 .39 2 -.54',null,'#c497c5',.48);
      form(ctx,'M-3.01 2.0 Q-4.04 3.13 -5.05 3.15 M.64 2.56 Q.70 3.72 1.78 4.25 M3.34 1.38 Q4.4 1.78 5.14 1.13',null,'#a774ac',.57);
    },
    sprigs(ctx) {
      form(ctx,'M-3.86 .71 Q-1.72 -1.18 .14 .04 Q.97 -1.01 2.8 -.99 Q4.2 -.35 4.16 .71 Q3.73 1.94 1.35 1.5 Q-.15 2.54 -2.43 1.68 Q-3.91 1.68 -3.86 .71 Z','#785084');
      form(ctx,'M-2.94 1.58 Q-1.85 .28 -1.76 -1.53 M-.28 1.44 Q1.11 .03 1.08 -1.55 M1.34 1.74 Q2.82 1.15 3.48 -1.08',null,'#a878af',.65);
      form(ctx,'M-2.67 -1.34 Q-2.58 -2.29 -1.79 -2.2 Q-.96 -2.14 -.88 -1.23 Q-1.79 -.94 -2.67 -1.34 Z M.13 -1.43 Q.31 -2.49 1.26 -2.39 Q2.16 -2.3 2.24 -1.31 Q1.24 -1.09 .13 -1.43 Z M2.77 -.97 Q3.03 -1.73 3.64 -1.65 Q4.34 -1.54 4.42 -.82 Q3.57 -.62 2.77 -.97 Z','#ba87be');
    }
  };

  function fungalGrowth(ctx, pattern, x, y, scale, angle = 0) {
    ctx.save();
    ctx.translate(x,y);ctx.rotate(angle);ctx.scale(scale,scale);
    fungalShapes[pattern](ctx);
    ctx.restore();
  }

  function amberWings(ctx, frame, front, rear, trim) {
    flex(ctx, frame, .14, () => {
      form(ctx,'M4.2 .06 C9.05 -2.61 15.97 -1.32 17.88 2.24 C19.58 5.91 10.42 6.61 5.64 3.24Z',rear,trim,.88);
      form(ctx,'M3.8 -3.83 C8.72 -9.9 18.59 -14.5 21.08 -9.12 C23.10 -3.88 14.99 -.19 8.33 .54 Q5.94 -.15 3.8 -3.83Z',front,trim,.94);
      form(ctx,'M7.5 -3.32 Q12.79 -6.5 18.89 -8.6',null,'#fff2c894',.64);
    },4,-3);
  }

  function hornet(ctx, frame, spored, pose) {
    const edge='#422920';
    flex(ctx,frame,.075,()=>{
      form(ctx,'M5.77 -9.0 Q11.01 -9.7 14.55 -14.0 M7.05 -4.4 Q13.3 -3.23 17.45 -5.71 M4.4 1.19 Q9.23 5.01 13.17 8.14',null,edge,2.27);
      form(ctx,'M10.11 -10.40 Q12.57 -11.44 13.98 -13.28 M12.35 -3.74 Q14.67 -3.98 16.07 -5.0 M7.8 3.88 L11.11 6.39',null,'#965536',.83);
    },4,-5);
    flex(ctx,frame,.115,()=>{
      form(ctx,'M4.67 -1.61 Q11.08 -2.42 17.91 1.57 C20.29 3.02 21.1 6.52 18.48 7.21 C13.4 8.56 7.15 4.79 4.67 -1.61 Z',
        '#afab84','#796b55',.82);
      form(ctx,'M4.99 -7.84 C8.60 -11.08 17.69 -12.03 21.91 -6.11 Q25.04 -.98 21.15 1.33 C15.72 4.08 8.04 -.22 4.99 -7.84 Z',
        '#ead7a9','#827056',.96);
      form(ctx,'M8.12 -6.67 Q14.80 -7.44 20.19 -3.19 M13.64 -5.73 Q15.04 -2.95 19.04 -.78',null,'#faf0c3',.68);
    },4,-4);
    ctx.save();ctx.translate(0,18);ctx.scale(1,1+pose.strike*.68);ctx.rotate(pose.wind*.37);ctx.translate(0,-18);
    form(ctx,'M-2.62 18.21 Q-1.75 23.32 1.37 25.44 Q3.10 23.05 3.22 18.74 Z','#4d2e25',edge,1.04);
    if(pose.strike>0)form(ctx,'M.51 20.17 Q.79 22.12 1.47 23.11',null,spored?'#f2c8e4':'#ffdb81',.87);
    ctx.restore();
    oval(ctx,.05,-.68,4.02,4.0,'#70442b',edge,1.13);
    form(ctx,'M.19 .04 C-4.89 .03 -8.57 3.65 -8.07 8.81 C-7.93 14.71 -4.42 20.82 .32 21.74 C5.04 20.56 8.41 14.43 8.52 8.20 C8.62 3.71 5.21 .19 .19 .04 Z','#e3a83b',edge,1.47);
    form(ctx,'M1.09 1.25 Q8.36 3.77 7.91 8.82 Q7.59 17.98 .59 20.92 L.32 18.72 Q4.79 16.56 4.49 8.36 Q4.76 3.99 1.09 1.25 Z','#b9782c');
    form(ctx,'M-8.08 6.75 Q-.16 8.84 8.51 6.36 L8.39 9.62 Q.11 12.44 -7.80 10.18 Z M-6.66 13.70 Q.18 15.97 7.40 12.91 L6.09 16.52 Q.29 19.27 -5.01 16.88 Z','#573525');
    form(ctx,'M.5 -13.07 C-4.92 -13.47 -8.73 -9.83 -8.26 -6.13 Q-7.7 -1.88 -1.08 -.82 Q5.6 -.97 8.17 -5.98 C9.00 -10.43 5.27 -13.06 .5 -13.07 Z','#945b35',edge,1.44);
    form(ctx,'M-6.39 -7.3 Q-5.41 -10.65 -1.15 -10.68 Q-2.6 -9.22 -2.79 -7.94 Z','#bf7c45');
    pair(ctx,()=>{
      form(ctx,'M3.03 -17.4 Q4.85 -21.16 8.58 -23.15 Q10.10 -24.00 9.61 -25.28',null,edge,1.83);
      form(ctx,'M1.91 -17.83 Q2.40 -21.96 5.13 -21.48 Q6.16 -19.48 4.59 -17.86 Z','#a3693d',edge,.93);
    });
    form(ctx,'M-8.39 -12.66 C-8.83 -16.07 -6.29 -18.58 -2.76 -19.36 Q.32 -18.61 2.58 -19.53 C6.32 -18.78 8.73 -16.33 8.13 -13.01 C6.89 -9.94 3.61 -9.37 .16 -9.63 Q-5.51 -9.15 -8.39 -12.66 Z','#a96b3f',edge,1.4);
    form(ctx,'M-6.87 -14.47 Q-6.47 -17.22 -2.82 -18.33 L-2.13 -17.19 Q-4.58 -16.32 -5.28 -14.82 Z','#d78f50');
    pair(ctx,()=>{
      form(ctx,'M1.72 -13.85 Q3.55 -16.42 6.48 -15.76 Q5.94 -12.9 3.64 -12.5 Q2.24 -12.57 1.72 -13.85 Z',
        spored?sporeEye:'#ffb869',edge,.77);
      oval(ctx,3.52,-14.18,.64,.86,'#2e241f',null,0,-.2);
      form(ctx,'M1.73 -14.05 Q3.79 -16.29 6.49 -15.9',null,edge,.83);
    });
    if (spored){
      fungalGrowth(ctx,'shelves',5.63,-6.05,.76*(1+pose.strike*.14),.30);
      fungalGrowth(ctx,'mat',-4.4,10.80,.79,-.57);
      fungalGrowth(ctx,'sprigs',.93,18.02,.43,-.24);
    }
  }

  function stagBeetle(ctx, frame, spored, pose) {
    const edge='#492d25';
    socketLegs(ctx,frame,edge,'#9d603e',1.04);
    flex(ctx,frame,.088,() => {
      form(ctx,'M2.55 -11.55 Q3.9 -16.83 8.16 -18.65 Q12.93 -20.66 12.66 -25.83 C16.53 -24.72 17.22 -20.83 15.82 -18.48 Q13.96 -15.9 11.08 -14.78 Q11.31 -16.58 10.55 -17.08 Q9.18 -14.89 7.05 -14.02 L6.03 -11.07Z','#935838',edge,1.42);
      form(ctx,'M5.88 -14.87 Q7.39 -17.66 10.20 -18.97 Q13.31 -20.36 13.71 -23.26',null,'#d4945e',.9);
    },3,-12,pose.wind*.26-pose.strike*.37);
    form(ctx,'M0 -6.7 C-6.95 -9.11 -13.58 -4.44 -13.35 3.51 C-13.14 12.6 -7.46 18.9 .03 19.24 C7.33 18.91 13.03 12.73 13.51 3.75 C13.8 -4.34 6.95 -9.1 0 -6.7Z','#925635',edge,1.47);
    form(ctx,'M1.35 -6.73 Q13.47 -7.3 12.66 3.68 Q11.96 16.34 .60 18.58 L.81 14.42 Q7.69 13.7 10.19 5.47 Q12.1 -2.04 1.35 -6.73Z','#744431');
    form(ctx,'M-12.03 1.12 Q-11.65 -1.07 -9.63 -2.77 L-8.47 -1.42 Q-10.1 .40 -10.47 2.67Z','#cd8c59');
    oval(ctx,0,-7.7,10.23,5.95,'#9f603b',edge,1.22);
    form(ctx,'M0 -8.78 Q-.89 4.91 .02 18.61',null,edge,1.68);
    form(ctx,'M-.62 -7.94 Q-.78 -4.52 -.73 -2.23',null,'#ebaf61',.78);
    oval(ctx,0,-12.2,7.3,5.17,'#6b442e',edge,1.35);
    stern(ctx,2.83,-12.95,1.42,'#f1be77',edge);
    pair(ctx, () => {
      oval(ctx,5.49,6.54,1.63,1.95,'#bd804d',null,0,.3);
      oval(ctx,3.95,11.14,1.17,1.26,'#b97b49');
    });
  }

  function queen(ctx, frame, spored, pose) {
    flex(ctx, frame, .052, () => {
      form(ctx,'M7 -6.15 Q11.40 -14.05 17.73 -15.77 Q21.45 -15.97 22.80 -19.3 M8.35 -2.26 Q15.71 -9.14 22.32 -7.41 Q24.04 -6.59 26.30 -8.02 M10.2 3.1 Q19.39 -.56 24.00 4.82 Q25.38 6.10 27.29 6.87 M9.55 7.62 Q16.55 10.04 20.22 15.94 Q21.22 17.47 22.73 18.7',null,'#3e2848',2.55);
      form(ctx,'M10.77 -10.72 Q14.44 -14.54 18.43 -15.82 M12.9 -5.29 Q18.14 -8.27 22.49 -7.35 M14.06 2 Q20 1.8 23.69 4.512 M13.78 9.66 Q17.25 11.51 19.39 14.78',null,'#aa6e9f',.75);
    },5,-1,pose.wind*.19+pose.strike*.10);
    form(ctx,'M0 -3.74 C9.63 -4.35 13.5 1.88 12.76 9.72 C11.85 16.08 6.22 19.97 0 20.12 C-6.22 19.97 -12 16.12 -12.8 9.73 C-13.61 1.88 -9.63 -4.35 0 -3.74 Z','#694676','#3c2a48',1.56);
    form(ctx,'M.62 3.8 Q2.72 9.20 7.13 12.5 Q3.35 12.52 .18 16.16 Q-3.22 13.36 -6.44 12.31 Q-2.52 9.86 .62 3.8 Z','#c37da6');
    oval(ctx,0,-6.05,9.1,6.68,'#785482','#422d4b',1.36);
    oval(ctx,0,-11.40,3.65,1.92,'#3d2944');
    flex(ctx, frame, .018 * pose.strike, () => {
      ctx.translate(0,-pose.strike*2.6);
      form(ctx,'M2.95 -11.24 Q2.95 -13.36 .42 -13.25 Q1.85 -12.64 1.69 -11.65 Z','#edc6ac');
    },2.5,-11,pose.wind*.28-pose.strike*.22);
    if(pose.strike>0)oval(ctx,0,-13.8,1.6*pose.strike,1.18*pose.strike,'#d59ade');
    stern(ctx,3.13,-7.41,1.47,spored?sporeEye:'#f2887f','#422d4b',1.08);
    if (spored){
      fungalGrowth(ctx,'shelves',-7.71,7.51,.98*(1+pose.strike*.16),-.55);
      fungalGrowth(ctx,'mat',7.25,11.96,.78,.70);
      fungalGrowth(ctx,'sprigs',6.5,-3.06,.48,.58);
    }
  }

  function moleCricket(ctx, frame, spored, pose) {
    const edge='#62452f';
    socketLegs(ctx,frame,edge,'#92704b',.96);
    flex(ctx,frame,.17+pose.wind*.32,() => {
      form(ctx,'M6.1 -7.6 C8.91 -12.32 14.98 -12.31 18.45 -12.93 Q20.56 -13.84 20.83 -11.93 Q20.77 -10.7 19.21 -10.12 C22.24 -11.2 22.59 -8.69 21.21 -7.77 L19.93 -7.08 C22.18 -7.72 22.07 -5.64 20.87 -4.73 Q14.18 -1.05 8.43 -2.67Z','#cea061',edge,1.28);
      form(ctx,'M10.62 -6.85 Q13.26 -9.89 16.76 -9.11 M16.69 -6.09 L19.91 -8.1',null,'#997447',.92);
    },7,-3,-pose.wind*.32+pose.strike*.64);
    form(ctx,'M0 -9.4 C-9.69 -10.46 -12.24 -3.92 -10.93 5.83 C-9.95 12.53 -5.61 18 0 18.14 C6.48 18.18 10.6 12.45 11.22 5.56 C12.12 -3.73 9.3 -9.48 0 -9.4Z','#956e49',edge,1.39);
    form(ctx,'M.98 -8.01 Q10.22 -8.1 10.63 1.87 Q10.43 14.3 1.97 17.07 Q6.86 13.98 7.93 6.25 Q8.9 -.84 .98 -8.01Z','#7a553b');
    for (const y of [3.9,8.5,12.45]) form(ctx,'M-4.75 '+y+' Q.35 '+(y+2.35)+' 4.86 '+y,null,'#75513a',.97);
    pair(ctx, () => {
      oval(ctx,5.7,-12.45,3.05,3.5,'#b28453',edge,1.17,.19);
      oval(ctx,5.77,-12.8,1.6,1.7,'#d6a172');
    });
    form(ctx,'M-7.22 -9.05 Q-6.05 -12.98 0 -16.65 Q7.52 -12.1 7.82 -8.27 Q7.42 -4.76 0 -3.8 Q-7.58 -4.83 -7.22 -9.05Z','#b98c5b',edge,1.24);
    oval(ctx,0,-14.68,1.88,1.37,'#614630');
    stern(ctx,2.79,-9.74,1.36,'#f3d6a4',edge);
    pair(ctx, () => form(ctx,'M5.8 -10.05 Q9.02 -11.05 11.1 -10.64 M6.36 -8.47 Q9.47 -8.72 11.39 -8.13',null,'#e4bd86',.59));
  }

  function bloodSucker(ctx, frame, spored, pose) {
    const edge='#49352f';
    socketLegs(ctx,frame,edge,'#735546',.91);
    amberWings(ctx,frame,'#b9d9cecc','#83aca2bd','#728c83');
    form(ctx,'M0 1.55 C-6.32 1.3 -9.64 7.37 -8.83 13.46 C-8.27 18.75 -5.75 21.75 -.04 22.25 C5.57 22.08 8.76 18.53 9.0 13.07 C9.38 7.13 6.18 1.85 0 1.55Z','#b74941','#673334',1.38);
    form(ctx,'M1.3 2 Q8.79 2.92 8.48 12.6 Q8.36 20.28 2.5 21.1 Q5.17 17.84 5.55 13.46 Q6.48 6.69 1.3 2Z','#923b35');
    form(ctx,'M-6.65 8.41 Q-5.25 4.1 -2.53 4.81 Q-4.11 6.2 -4.64 10.68Z','#ed7f65');
    form(ctx,'M-8.67 11.93 Q.22 15.57 8.62 11.95 M-7.63 17.17 Q.40 19.86 7.62 16.88',null,'#843434',1.16);
    oval(ctx,0,-2.23,6.45,7.37,'#504038',edge,1.2);
    feelers(ctx,edge,18.4);
    oval(ctx,0,-9.61,6.9,4.85,'#765748',edge,1.25);
    ctx.save();ctx.translate(0,-12.2);ctx.scale(1,1-pose.wind*.25+pose.strike*.48);ctx.translate(0,12.2);
    form(ctx,'M-1.48 -12.22 Q-1.92 -18.92 .36 -24.92 Q2.1 -20.4 1.83 -15.4 L1.57 -12.2Z','#985949',edge,1.02);
    form(ctx,'M.56 -24.08 L.72 -17.57',null,'#d78a68',.53);
    if(pose.strike>0)oval(ctx,.38,-24.62,1.26*pose.strike,1.69*pose.strike,'#f48978');
    ctx.restore();
    stern(ctx,3.05,-10.27,1.61,spored?sporeEye:'#fa8465',edge);
    if (spored){
      fungalGrowth(ctx,'mat',-4.68,10.62,.87,.47);
      fungalGrowth(ctx,'shelves',4.39,-3.76,.72*(1+pose.strike*.16),.95);
      fungalGrowth(ctx,'sprigs',1.06,18.30,.47,-.21);
    }
  }

  function lancer(ctx, frame, spored, pose) {
    flex(ctx, frame, .14, () => {
      form(ctx,'M2.51 -3.35 C8.42 -10.56 21.25 -11.84 24.79 -7.90 C27.63 -4.54 21.23 -1.10 12.27 -.23 Q6.92 -.18 2.51 -3.35 Z','#bfe5dbbc','#6eafa8',.86);
      form(ctx,'M2.21 .25 C7.65 -.12 19.37 3.1 21.05 6.72 C22.27 9.47 18.37 9.95 13.73 7.75 Q7.63 5.19 2.21 .25 Z','#92cfc3a8','#639d98',.77);
      form(ctx,'M5.88 -3.5 Q16.09 -6.43 23.32 -6.33 M6.36 1.88 Q12.48 3.5 19.67 6.7',null,'#e0f7e685',.55);
      if(pose.strike>0){
        ctx.save();ctx.globalAlpha*=pose.strike*.48;
        form(ctx,'M19.48 2.85 Q23.46 7.59 21.49 17.82 M23.37 1.11 Q26.92 6.04 25.55 13.58',null,'#c3f8df',.97);
        ctx.restore();
      }
    },3,-1,pose.strike*.48-pose.wind*.18);
    form(ctx,'M-4.51 1.95 Q-.04 -2.02 4.26 1.95 Q3.7 15.54 1.45 23.25 Q.00 26 -1.36 23.43 Q-3.67 14.76 -4.51 1.95 Z','#397872','#285957',1.03);
    form(ctx,'M-3.1 9.80 Q.20 10.99 3.06 9.6 M-2.59 14.31 Q.10 15.19 2.47 14.23 M-1.75 18.72 Q.18 19.91 1.66 18.69',null,'#67a397',.85);
    oval(ctx,0,-1.66,5.2,7.34,'#5ba59c','#316d67',1.13);
    oval(ctx,0,-9.30,6.49,4.95,'#72b9aa','#316d67',1.03);
    stern(ctx,2.88,-9.90,2.05,'#e4f2cf','#3b7169',.96);
  }

  function mantis(ctx, frame, spored, pose) {
    const edge='#475d31';
    socketLegs(ctx,frame,edge,'#7f9a50',.83);
    form(ctx,'M0 -10.5 C-6.59 -8.72 -8.81 .18 -8.5 7.15 C-7.95 12.86 -3.74 18.84 .25 21.45 C4.47 18.87 7.91 12.26 8.46 6.89 C9.19 -.85 6.17 -8.75 0 -10.5Z','#8cad54',edge,1.36);
    form(ctx,'M.52 -7.72 Q8.66 -7.25 7.91 6.9 Q7.32 14.63 .40 20.65 Q3.41 14.59 3.7 7.45 Q4.49 -2.44 .52 -7.72Z','#628646');
    form(ctx,'M-5.89 -2.08 Q-7.28 5.96 -4.03 12.66',null,'#b7ca73',.95);
    flex(ctx,frame,.155,() => {
      form(ctx,'M4.13 -6.92 Q9.47 -10.65 12.34 -14.32',null,edge,3.33);
      form(ctx,'M4.13 -7.09 Q9.53 -11.08 11.93 -14.18',null,'#8da44f',1.30);
      form(ctx,'M11.36 -13.2 Q11.59 -19.03 16.75 -20.76 Q19.40 -21.63 22.26 -21.13 Q21.50 -18.15 19.04 -16.07 Q17.20 -14.58 16.22 -12.11 Q15.76 -11.19 14.84 -12.03 L14.64 -12.92 Q13.85 -11.77 12.77 -11.88Z','#aac266',edge,1.22);
      form(ctx,'M14.03 -15.15 Q15 -18.44 20.46 -19.92',null,'#d5dd92',.85);
    },4,-7,pose.wind*.46-pose.strike*.58);
    feelers(ctx,edge,22);
    form(ctx,'M-8.44 -14.82 C-7.37 -18.24 -4.46 -18.4 -.17 -15.77 C3.9 -18.3 7.01 -18.44 8.7 -14.9 Q8.38 -10.74 .21 -7.33 Q-7.8 -10.63 -8.44 -14.82Z','#a7bf65',edge,1.19);
    stern(ctx,3.64,-13.58,1.52,spored?sporeEye:'#eee4a5',edge);
    if (spored){
      fungalGrowth(ctx,'mat',4.95,8.99,.81,.53);
      fungalGrowth(ctx,'sprigs',-3.55,-2.71,.71,-.42);
      fungalGrowth(ctx,'shelves',-3.33,14.32,.45*(1+pose.strike*.16),-.48);
    }
  }

  const centiSegment = 'M-1 -2.95 C-4.72 -2.88 -6.23 -1.26 -5.71 1.31 C-5.03 3.95 -2.56 4.35 .22 4.32 C3.64 4.3 5.69 3.42 5.99 1.06 C6.21 -1.51 3.56 -3.38 -1 -2.95Z';
  function centipede(ctx, frame, spored, pose) {
    const edge='#673329';
    for (let i=6;i>=0;i--) {
      const x = Math.sin(i*.74+frame)*(1.45+pose.strike*i*.67);
      const y = -9.4+i*(4.91-pose.wind*.64+pose.strike*.28);
      const scale = 1 - i*.043;
      ctx.save(); ctx.translate(x,y); ctx.scale(scale,scale);
      flex(ctx,frame+i*.48,.17,() => {
        form(ctx,'M4.16 -.65 Q7.69 -.74 9.8 1.69 Q10.45 2.51 10.29 3.58',null,edge,1.75);
        form(ctx,'M4.84 -.68 Q7.51 -.63 9.11 .88',null,'#bd6c48',.69);
      },3,0);
      form(ctx,centiSegment,i%2?'#bd5643':'#cc6247',edge,1.11);
      form(ctx,'M-4.08 -.51 Q-2.49 -1.9 -.43 -1.77',null,'#ec8861',.74);
      ctx.restore();
    }
    ctx.save();ctx.translate(Math.sin(frame)*1.45,0);
    flex(ctx,frame,.13,() => {
      form(ctx,'M3.52 -15.88 Q5.84 -19.60 8.48 -21.07',null,edge,1.36);
      form(ctx,'M2.61 -15.70 Q2.82 -18.98 5.79 -18.62 Q6.92 -17.88 5.99 -16.6 Q5.07 -17.67 4.67 -16.77 L4.37 -15.03Z','#ef9f64',edge,.75);
    },3,-16);
    form(ctx,'M-6.74 -12.70 C-6.82 -16.49 -2.77 -17.61 .05 -17.61 C3.41 -17.58 6.93 -16.11 6.93 -12.69 C6.65 -9.41 4.16 -8.23 0 -8.15 Q-6.12 -8.42 -6.74 -12.70Z','#dd714c',edge,1.20);
    stern(ctx,2.64,-13.49,1.49,cream,edge);
    ctx.restore();
  }

  function earwig(ctx, frame, spored, pose) {
    const edge='#633c2c';
    socketLegs(ctx,frame,edge,'#926348');
    form(ctx,'M-2.79 16.41 Q-1.64 20.07 1.09 22.12 Q2.67 19.47 3.24 16.05Z','#8d593e',edge,1.05);
    form(ctx,'M0 -7.61 C-8.46 -8.48 -11.52 -4.89 -11.27 2.99 C-11 11.41 -5.78 17.78 .61 18.38 C7.27 17.66 11.19 10.06 10.93 2.7 C10.96 -4.92 7.74 -8.34 0 -7.61Z','#a7734d',edge,1.43);
    form(ctx,'M.34 -6.54 Q10.59 -7.65 10.36 2.89 Q9.94 13.89 .61 17.51 L.84 14.28 Q7.31 11.24 7.22 3.12 Q7.10 -3.0 .34 -6.54Z','#82553f');
    for (const y of [-.15,4.5,9.2]) form(ctx,'M-8.75 '+y+' Q.27 '+(y+2.7)+' 9.02 '+y,null,'#794a36',1.22);
    flex(ctx,frame,.20*(1-pose.pinch*.89),() => {
      form(ctx,'M3.43 -11.03 C4.44 -15.17 5.03 -21.86 12.29 -23.06 Q16.34 -23.46 17.56 -20.24 Q12.28 -22.01 10.59 -17.90 Q9.48 -15.3 11.04 -13.78 L7.47 -11.01Z','#bd8655',edge,1.42);
      form(ctx,'M11.41 -19.51 Q14.27 -21.48 16.15 -20.57 L14.5 -18.83 L12.09 -18.31Z','#e4c994','#85613c',.68);
      form(ctx,'M6.31 -14.61 Q7.68 -19.92 11.57 -20.99',null,'#e4ab71',.83);
    },4,-12,pose.wind*.38-pose.pinch*1.08-pose.strike*.12);
    oval(ctx,0,-10.93,7.18,5.47,'#bc895b',edge,1.35);
    stern(ctx,2.95,-11.42,1.47,cream,edge);
  }

  function cicada(ctx, frame, spored, pose) {
    const edge='#4b603c';
    socketLegs(ctx,frame,edge,'#88994e');
    flex(ctx,frame,.10,() => {
      form(ctx,'M6.07 -1.5 C10.65 -6.07 19.18 -5.85 22.02 -.19 C24.46 4.73 19.03 11.92 14.1 14.52 Q8.64 12.49 6.07 -1.5Z','#c7db9ab9','#8da474',.93);
      form(ctx,'M9.08 .2 Q17.07 3.06 20.09 9.3 M13.84 2.91 L18.91 -.18 M16.63 6.22 L20.52 4.78',null,'#9db17bd1',.72);
    },5,0,pose.wind*.15-pose.strike*.43);
    form(ctx,'M0 -7.59 C-7.67 -8.46 -11.27 -3.09 -10.7 5.38 C-10.05 13.84 -5.29 19.47 .38 19.69 C6.13 19.54 10.33 13.22 10.6 5.63 C11.14 -3.5 7.4 -8.35 0 -7.59Z','#768e4f',edge,1.46);
    form(ctx,'M.8 -6.67 Q10.38 -7.53 9.91 5.44 Q9.58 15.77 .79 18.9 L1.42 15.78 Q7.63 11.4 7.13 4.42 Q7.7 -2.81 .8 -6.67Z','#5d7545');
    for (const y of [4.1,8.8,13.25]) form(ctx,'M-7.55 '+y+' Q-.1 '+(y+2.76)+' 7.68 '+y,null,'#547044',.94);
    feelers(ctx,edge,17.8);
    form(ctx,'M-9.18 -9.8 C-10.05 -13.83 -5.06 -16.48 0 -16.58 C4.96 -16.57 10.24 -13.94 9.31 -9.63 Q8.31 -5.74 0 -5.86 Q-8.56 -5.93 -9.18 -9.8Z','#91a764',edge,1.32);
    stern(ctx,5.35,-11.32,1.75,'#e7eeb1',edge,1.04);
    form(ctx,'M.98 -5.51 L-3.28 -.76 L-.10 -.76 L-2.18 4.38 L4.3 -2.36 L1.54 -2.41 L3.17 -5.50Z',pose.strike>0?'#fff5a5':'#f3df86','#667044',.79);
    if(pose.strike>0){
      ctx.save();ctx.globalAlpha*=pose.strike*.85;
      form(ctx,'M-12.3 -4.1 L-16.1 -3.1 L-13.8 -1.6 L-17.4 .6 M12.3 -4.1 L16.1 -3.1 L13.8 -1.6 L17.4 .6',null,'#eafcb4',.91);
      ctx.restore();
    }
  }

  function bombardier(ctx, frame, spored, pose) {
    const edge='#3c4030';
    socketLegs(ctx,frame,edge,'#806c4f',1.04);
    flex(ctx,frame,0,() => {
      form(ctx,'M5.1 13.26 Q8.44 17.19 9.19 20.06',null,'#784930',3.09);
      oval(ctx,9.39,20.03,1.57,1.49,'#6b4934','#4c392a',.95);
      oval(ctx,9.42,20.04,.64+pose.strike*.55,.61+pose.strike*.48,pose.strike>0?'#fff5a2':'#da8a43');
      if(pose.strike>0){
        ctx.save();ctx.globalAlpha*=pose.strike*.84;
        form(ctx,'M8.21 20.76 Q10.52 22.19 11.11 25.93 Q9.64 24.61 8.21 20.76Z','#ffb65d');
        ctx.restore();
      }
    },5.1,13.26,-pose.wind*.31+pose.strike*.31);
    form(ctx,'M0 -6.45 C-8.91 -8.03 -13.46 -4.9 -13.32 4.72 C-13.3 13.6 -7.66 19.55 .25 20.13 C8.08 19.49 13.72 12.93 13.61 4.52 C13.52 -4.92 9.04 -7.98 0 -6.45Z','#505a45',edge,1.51);
    form(ctx,'M.63 -5.79 Q13.22 -7.35 12.96 4.49 Q12.84 15.89 .65 19.46 L.95 15.95 Q10.23 12.4 10.06 4.67 Q10.5 -2.72 .63 -5.79Z','#39483a');
    form(ctx,'M-11.42 2.12 Q-6.8 -1.33 -1.25 .43 L-1.34 3.34 Q-7.69 2.27 -11.34 5.14Z M1.25 .44 Q7.24 -1.13 11.73 .75 L11.49 4.35 Q7.17 2.4 1.31 3.52Z M-10.71 8.06 Q-5.80 5.53 -1.71 6.59 L-2.04 9.63 Q-6.17 9.07 -9.69 11.12Z M1.88 6.44 Q7.13 5.57 10.75 7.04 L10.39 9.67 Q6.61 8.69 2.09 9.86Z','#bd703c');
    form(ctx,'M0 -5.71 Q-.67 4.24 .18 14.89',null,edge,1.31);
    oval(ctx,0,15.98,5.66,5.05,'#a35336','#663d2d',1.27);
    oval(ctx,-.41,15.4,3.74,3.05,'#e0944d');
    oval(ctx,-.55,14.97,1.44,1.34,'#f7ce79');
    feelers(ctx,edge,16.91);
    oval(ctx,0,-9.72,8.01,5.39,'#697356',edge,1.27);
    stern(ctx,3.32,-10.57,1.54,'#ebd39e',edge);
  }

  function moth(ctx, frame, spored, pose) {
    const edge='#65465e';
    flex(ctx,frame,.12+pose.strike*.28,() => {
      ctx.scale(1-pose.wind*.23+pose.strike*.19,1+pose.strike*.1);
      form(ctx,'M2.83 1.56 C8.14 -3.15 17.85 -.31 20.53 5.22 C23.35 11.54 18.53 16.38 14.52 16.62 C9.44 16.82 4.69 10.18 2.83 1.56Z','#b17d96',edge,1.17);
      form(ctx,'M7.8 6.87 Q14.97 13.29 19.68 7.9 Q18.85 15.88 13.96 15.43 Q10.18 14.19 7.8 6.87Z','#986783');
      form(ctx,'M3.62 -2.79 C7.57 -10.43 18.48 -17.63 24.14 -14.66 C28.69 -11.62 25.54 -4.74 20.92 -.42 Q11.49 7.3 3.62 -2.79Z','#a181a2',edge,1.24);
      form(ctx,'M7.3 -1.92 Q17.84 2.81 24.91 -10.68 Q25.13 -4.8 19.58 -.41 Q13.79 5.13 7.3 -1.92Z','#836281');
      oval(ctx,18.01,-7.19,3.81,2.27,'#d7acb0','#a37896',.61,-.58);
      oval(ctx,18.25,-7.30,1.8,1.2,'#886581',null,0,-.58);
    },3,-1,pose.wind*.34-pose.strike*.24);
    form(ctx,'M0 -8.55 C-5.25 -8.74 -6.57 -5.5 -5.41 -.80 Q-6.02 2.37 -5.25 5.29 Q-5.6 8.53 -4.68 11.36 Q-4.6 15.74 0 17.64 Q4.54 15.78 4.87 11.37 Q5.84 8.41 5.35 5.22 Q6.11 2.39 5.67 -.74 C6.99 -5.7 5.25 -8.64 0 -8.55Z','#806683',edge,1.25);
    pair(ctx, () => {
      form(ctx,'M2.7 -11.30 Q4.4 -16.34 9.2 -18.97',null,edge,1.58);
      form(ctx,'M4.83 -15.25 L6.19 -18.44 M6.84 -17.16 L9.3 -20.22',null,'#926a88',.79);
    });
    oval(ctx,0,-10.4,5.28,4.28,'#97798e',edge,1.12);
    stern(ctx,2.12,-10.98,1.25,'#f8dfb9',edge);
  }

  function strider(ctx, frame, spored, pose) {
    const edge='#3e635c';
    flex(ctx,frame,.14*(1-pose.strike*.7),() => {
      ctx.scale(1+pose.strike*.20,1);
      form(ctx,'M5.1 -5.11 Q10.45 -10.28 13.27 -10.25 Q16.49 -8.96 22.9 -4.75 M5.52 4.28 Q10.65 1.26 14.41 4.05 Q18.6 6.45 23.55 12.5',null,edge,2.60);
      form(ctx,'M10.97 -9.55 Q13.04 -10.64 15.41 -9.12 M10.9 2.77 Q12.92 2.66 14.97 4.42',null,'#7fa594',1.13);
      oval(ctx,23.03,-4.51,2.59,1.27,'#9abca8',edge,.92,.53);
      oval(ctx,23.58,12.61,2.59,1.28,'#96b9a3',edge,.92,.73);
      if(pose.strike>0){
        ctx.save();ctx.globalAlpha*=pose.strike*.74;
        form(ctx,'M22.8 13.4 Q22.7 18.75 24.5 23.76 M25.27 -4.03 Q26.24 -.29 26.14 5.31',null,'#c3e3c7',.83);
        ctx.restore();
      }
    },5,0,-pose.wind*.25+pose.strike*.27);
    form(ctx,'M0 -10.25 C-5.39 -10.35 -7.98 -5.6 -7.55 2.32 C-7.08 10.41 -4.71 16.57 .29 20.44 Q6.7 13.86 7.88 2.21 C8.36 -5.52 5.35 -10.46 0 -10.25Z','#5f8a77',edge,1.31);
    form(ctx,'M.33 -7.25 Q7.96 -7.8 7.25 2.23 Q6.43 13.43 .7 19.45 L1.25 14.3 Q5.35 7.71 4.04 1.13 Q3.52 -3.57 .33 -7.25Z','#487565');
    form(ctx,'M-5.17 1.54 Q-5.13 -3.83 -2.55 -5.44 L-2.4 -3.38 Q-4.1 -.94 -4.25 1.53Z','#a2c8a8');
    form(ctx,'M.1 -5.4 Q-.37 7.29 .26 16.75',null,'#385f53',1.13);
    feelers(ctx,edge,18.86);
    oval(ctx,0,-11.51,6.61,4.95,'#7aa390',edge,1.19);
    stern(ctx,2.82,-12.77,1.43,'#f0edbd',edge);
  }

  function weevil(ctx, frame, spored, pose) {
    const edge='#4c5d36';
    socketLegs(ctx,frame,edge,'#839d52');
    pair(ctx, () => {
      form(ctx,'M7.71 -4.53 Q9.12 -7.13 12.73 -7.7 L12.37 -3.49 Q14.37 -1.89 14.39 .07 L12.86 1.42 Q14.6 3.49 14.23 5.28 L12.45 5.96 Q13.51 8.22 12.88 9.84 L10.44 10.26 L9.71 4.46Z','#7f924a',edge,1.03);
    });
    form(ctx,'M0 -7.86 C-8.16 -8.57 -12.79 -3.57 -12.37 4.9 C-11.9 12.6 -6.93 17.91 .32 19.67 C7.38 17.88 11.9 11.86 12.63 4.77 C13.28 -3.84 8.27 -8.53 0 -7.86Z','#9ba258',edge,1.43);
    form(ctx,'M.71 -6.72 Q12.52 -7.52 11.97 4.64 Q11.37 14.79 .73 18.78 L.93 14.24 Q8.66 9.96 8.58 3.84 Q8.96 -2.15 .71 -6.72Z','#788c4c');
    form(ctx,'M0 -6.24 Q-.62 5.27 .21 17.85 M-.2 3.87 Q-4.39 2.94 -6.77 -.23 M-.23 8.57 Q5.76 6.78 8.13 4.45 M-.01 13.03 Q-4.3 11.24 -6.27 9.11',null,'#5e7341',1);
    oval(ctx,0,-10.69,7.22,5.20,'#879650',edge,1.19);
    ctx.save();ctx.translate(0,-13);ctx.scale(1+pose.strike*.09,1+pose.wind*.38-pose.strike*.42);ctx.translate(0,13);
    form(ctx,'M-1.63 -13.79 Q-2.91 -18.41 .99 -23.26 Q3.51 -26.21 5.81 -24.48 Q6.85 -23.03 4.81 -21.81 Q2.27 -19.94 2.07 -16.08 L2.08 -12.96Z','#a2a661',edge,1.23);
    form(ctx,'M.43 -18.58 Q1.52 -22.50 4.3 -24.03',null,'#d2c886',.67);
    ctx.restore();
    pair(ctx,()=>form(ctx,'M2 -17.58 Q3.88 -19.02 6.83 -19.2',null,edge,1.17));
    stern(ctx,3.21,-11.8,1.38,'#efdfaa',edge);
  }

  function tarantula(ctx, frame, spored, pose) {
    const edge='#493842';
    flex(ctx,frame,.09,()=>{
      form(ctx,'M6.22 -7.48 Q12.08 -13.22 16.94 -14.1 Q19.95 -14.97 24.59 -11.73 M7.71 -3.5 Q15.43 -9.74 19.21 -7.82 L27.11 -4.79 M9.18 .39 Q17.09 -1.92 21.59 1.35 Q24.82 3.45 28.65 5.55 M8.95 5.12 Q15.73 7.25 20.24 11.43 L25.26 15.94',null,edge,3.74);
      form(ctx,'M12.69 -12.24 Q16.26 -14.13 19.67 -13.76 M14.83 -7.91 Q17.68 -8.75 19.56 -7.61 M16.21 -.47 Q19.1 -.54 22.4 1.9 M15.07 7.79 Q18.61 9.57 20.94 11.97',null,'#a57b68',1.18);
    },4,-1,pose.wind*.24-pose.strike*.32);
    if(pose.wind>0||pose.strike>0){
      ctx.save();ctx.globalAlpha*=Math.max(pose.wind*.58,pose.strike*.87);
      form(ctx,'M-.3 19.2 Q-6.75 23.03 -9.56 27.46 M.54 19.09 Q2.84 23.59 -.15 29.33 M.81 20.02 Q8.91 22.34 10.7 27.4 M-7.69 25.16 Q.4 22.84 8.5 24.94',null,'#e6d8dd',.92);
      ctx.restore();
    }
    form(ctx,'M0 -4.35 C-8.79 -4.33 -14.27 .93 -13.81 9.2 C-13.32 17.4 -6.56 21.54 0 21.59 C6.76 21.53 13.56 17.49 13.85 9.32 C14.32 1.08 8.55 -4.23 0 -4.35Z','#745763',edge,1.59);
    form(ctx,'M1.24 -3.68 Q13.71 -3.81 13.21 9.41 Q12.48 19.78 .94 20.87 L.66 17.46 Q10.5 16.48 10.66 8.51 Q10.97 2.42 1.24 -3.68Z','#5e4557');
    form(ctx,'M0 2.0 Q2.65 6.53 6.71 9.2 Q3.67 9.87 0 14.91 Q-4.4 10.59 -6.98 9.55 Q-3.08 6.88 0 2.0Z','#c4a17e');
    oval(ctx,0,-6.25,9.79,7.24,'#765c68',edge,1.41);
    pair(ctx, () => {
      form(ctx,'M3.77 -11.44 Q5.15 -13.96 6.95 -15.16 Q7.26 -15.63 7.18 -16.4 Q9.25 -16.24 8.61 -14.15 Q7.86 -12.57 5.86 -10.73Z','#ddc29c','#6a4e48',.78);
      oval(ctx,6.95,-7.23,1.01,1.0,'#e99172');
    });
    stern(ctx,3.08,-7.87,1.66,'#f2a279',edge);
  }

  function rootBorer(ctx, frame, spored, pose) {
    const edge='#5d4231';
    socketLegs(ctx,frame,edge,'#9d6e4d',1.1);
    flex(ctx,frame*(1+pose.strike*1.8),.12+pose.strike*.33,() => {
      form(ctx,'M2.91 -11.58 C3.21 -15.44 6.06 -18.92 10.91 -21.36 Q14.40 -22.94 15.78 -23.25 Q16.00 -20.43 13.39 -17.34 Q11.49 -15.05 9.35 -14.38 L8.87 -15.76 Q7.43 -13.88 6.64 -11.16Z','#a6754b',edge,1.32);
      form(ctx,'M5.35 -13.15 Q6.97 -17.1 12.71 -20.67',null,'#d9a66d',.78);
    },3,-13,pose.wind*.22-pose.strike*.34);
    form(ctx,'M0 -8.05 C-7.81 -8.77 -12.96 -4.14 -13.04 3.41 C-13.01 11.15 -8.53 17.26 -1.46 20.4 Q.35 21.2 2.02 20.3 C8.03 17.82 13.38 11.61 13.54 3.45 C13.6 -4.53 7.22 -8.56 0 -8.05Z','#a47750',edge,1.46);
    form(ctx,'M.18 -7.25 Q12.99 -8.11 12.85 3.72 Q12.4 15.28 1.4 19.8 L1.27 16.06 Q9.43 13.83 10.05 3.38 Q10.17 -2.9 .18 -7.25Z','#805d44');
    form(ctx,'M0 -7.1 Q-1.39 -1.81 -.29 3.01 Q1.16 8.36 .73 19.34 M-8.34 3.18 Q-6.44 7.49 -7.26 11.31 M6.34 -.84 Q5.53 3.94 7.61 7.26',null,'#79543e',1.3);
    form(ctx,'M-11.16 1.82 Q-10.83 -2.18 -7.03 -3.67 L-6.82 -1.9 Q-9.18 -.01 -9.59 3.27Z','#c48d5a');
    oval(ctx,0,-10.94,8.22,5.36,'#8e694b',edge,1.38);
    stern(ctx,3.43,-11.8,1.54,'#f1d2a0',edge);
  }

  function sporeBeetle(ctx, frame, spored, pose) {
    const edge='#4f3855';
    socketLegs(ctx,frame,edge,'#936a92',1.03);
    feelers(ctx,edge,18.6);
    oval(ctx,0,-11.12,7.62,5.54,'#76527e',edge,1.31);
    stern(ctx,3.1,-12.02,1.56,sporeEye,edge);
    form(ctx,'M0 -7.66 C-9.03 -8.13 -12.63 -2.75 -12.55 4.79 C-12.18 13.42 -7.17 19.04 .13 19.42 C7.53 19.07 12.55 13.16 12.63 4.68 C12.72 -3.18 8.35 -8.01 0 -7.66Z','#9a699b',edge,1.48);
    form(ctx,'M.69 -6.73 Q12.2 -7.8 11.97 4.57 Q12.28 14.9 .69 18.66 L.52 15.49 Q10.45 12.87 9.68 4.79 Q9.63 -.75 .69 -6.73Z','#7e5687');
    form(ctx,'M-.15 -6.58 Q.77 1.3 -.34 7.89 Q-.58 12.59 .17 18.5',null,edge,1.36);
    for (const [x,y,rad] of [[-5.92,1.17,2.14],[5.45,2.44,2.32],[-6.28,9.41,1.8],[5.45,11.48,2.0]]) oval(ctx,x,y,rad,rad*.91,'#6a4976');
    const flare=pose.wind*.16+pose.strike*.37;
    fungalGrowth(ctx,'shelves',-8.78-flare*3,-1.86,.83*(1+flare),-.53-flare);
    fungalGrowth(ctx,'mat',7.95,8.46,.98,.49);
    fungalGrowth(ctx,'sprigs',-4.68,13.09,.74*(1+flare),-.40);
    if(pose.strike>0){
      ctx.save();ctx.globalAlpha*=pose.strike*.72;
      for(const [x,y] of [[-14,-1],[-15,2],[11,9],[-6,16]]) oval(ctx,x,y,.76,.76,'#e7c6f0');
      ctx.restore();
    }
  }

  function cap(ctx,x,y,scale,fill,shade,highlight) {
    ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
    oval(ctx,0,2.5,1.86,3.97,'#c79988','#785467',.92);
    form(ctx,'M-6.37 .79 C-5.68 -3.95 -2.95 -6.36 .02 -6.33 C3.18 -6.30 6.25 -3.84 6.72 .80 Q.30 3.09 -6.37 .79Z',fill,'#79516c',.97);
    form(ctx,'M.68 -5.76 Q5.99 -4.52 6.17 .45 Q3.75 1.34 .97 1.61 Q4.3 -.59 .68 -5.76Z',shade);
    oval(ctx,-2.1,-3.32,1.12,.68,highlight,null,0,-.31);
    oval(ctx,-.75,-4.43,.7,.43,highlight);
    ctx.restore();
  }

  function behemoth(ctx, frame, spored, pose) {
    const edge='#5e3d58';
    flex(ctx,frame,.095,() => {
      form(ctx,'M9.8 -7.02 Q15.65 -12.92 18.69 -8.39 Q20.67 -6.63 23.88 -8.5 M13.83 -1.96 Q19.87 -3.29 22.7 1.07 Q25.26 4.54 23.1 6.61 M10.51 9.67 Q17.87 10.55 19.39 16.48 Q20.1 18.19 22.62 19.23',null,edge,3.45);
      form(ctx,'M15.7 -9.76 Q17.47 -9.8 19.93 -7.16 M17.31 -.87 Q20.19 -.51 21.29 1.04 M14.83 11.17 Q17.78 12.45 19.22 15.86',null,'#9c6b92',1.33);
    },7,-1);
    form(ctx,'M-.25 -14.4 C2.81 -16.68 7.28 -14.68 8.96 -12.3 Q13.88 -13.06 15.17 -8.16 Q17.71 -7.84 16.77 -4.28 C20.09 -2.76 19.54 1.76 17.49 3.46 Q19.41 7.77 16.02 10.28 Q16.36 15.09 11.96 16.66 Q10.13 21.4 4.56 20.03 Q.24 23.35 -4.41 20.06 Q-9.69 20.47 -11.88 16.43 Q-16.75 16.37 -16.46 11.56 Q-19.76 8.75 -17.68 4.72 Q-20.23 .77 -17.34 -2.1 Q-18.14 -6.13 -14.85 -7.97 Q-14.34 -12.59 -9.85 -12.74 Q-4.9 -16.37 -.25 -14.4Z','#8d5d81',edge,1.52);
    form(ctx,'M1.4 -13.94 Q7.26 -14.88 9.14 -11.58 Q13.62 -12.14 14.6 -7.73 Q17.09 -7.47 16.29 -3.87 Q19.34 -2.51 16.76 3.22 Q18.71 7.32 15.37 10.14 Q15.72 14.46 11.37 16.14 Q9.74 20.24 4.52 19.39 Q.56 22.19 -1.17 20.49 Q3.84 14.9 3.88 8.17 Q12.23 -.81 1.4 -13.94Z','#735272');
    cap(ctx,-8.57,-11.85,.83,'#b17a93','#956782','#e4a3ad');
    cap(ctx,8.3,-12.23,.89,'#b47896','#976681','#eca5ae');
    ctx.save();ctx.rotate(Math.sin(frame)*(.025+pose.strike*.12));
    cap(ctx,-.12,-17.03,1.04,'#c6849b','#a67390','#f1b2b3');
    ctx.restore();
    ctx.save();ctx.translate(0,7);ctx.scale(1+pose.strike*.23,1+pose.wind*.17+pose.strike*.36);ctx.translate(0,-7);
    form(ctx,'M-.35 -2.2 C-6.36 -2.26 -9.12 2.30 -8.44 7.09 C-7.85 12.57 -3.83 15.92 .23 15.93 C4.47 15.82 8.06 11.8 8.47 6.84 C8.79 1.73 5.18 -2.29 -.35 -2.2Z','#4f354b','#5d394e',1.38);
    form(ctx,'M-5.08 9.6 Q-.19 6.91 4.63 9.52 Q2.75 14.59 .19 14.80 Q-3.15 14.11 -5.08 9.6Z','#a76b82');
    for (const [x,y,tilt] of [[-3.7,.73,-.48],[.2,-.65,.1],[3.58,.79,.49],[-5.7,8.6,-2.1],[-3.27,12.16,-2.85],[1.75,13.29,2.88],[5.18,10.27,2.16]]) {
      ctx.save();ctx.translate(x,y);ctx.rotate(tilt);
      form(ctx,'M-1.25 -.20 Q.01 -.68 1.35 -.16 Q.88 1.33 .3 2.28 Q-.03 2.56 -.31 2.28 Q-.78 1.57 -1.25 -.20Z','#e1bb9b');
      ctx.restore();
    }
    if(pose.strike>0){
      ctx.save();ctx.globalAlpha*=pose.strike*.82;
      oval(ctx,0,5.4,2.3,1.6,'#edb8e3');
      oval(ctx,-3.3,5.8,.81,.78,'#e8b1cd');
      oval(ctx,3.4,7.7,.82,.74,'#e8b1cd');
      ctx.restore();
    }
    ctx.restore();
    stern(ctx,4.09,-5.71,1.8,'#eca9cd',edge);
    pair(ctx,()=>oval(ctx,9.02,-3.32,.93,.85,'#e9a0c6'));
    fungalGrowth(ctx,'mat',-12.21,6.16,.85,-.48);
    fungalGrowth(ctx,'shelves',12.41,8.59,.93,.42);
    fungalGrowth(ctx,'sprigs',-8.42,14.44,.81,-.33);
  }

  const designs = Object.freeze({
    hornet, stagBeetle, queenSpider: queen, moleCricket, bigBloodSucker: bloodSucker,
    dragonflyBoss: lancer, mantisBoss: mantis, centipede, earwig, cicada, bombardier,
    mothBoss: moth, waterStrider: strider, weevil, tarantula, rootBorer, sporeBeetle, gardenHeart: behemoth,
  });

  const restingBoss = Object.freeze({wind:0, strike:0, pinch:0});
  window.BBRoundedBoss = (ctx, kind, r, {spored = false, frame = 0, pose = restingBoss} = {}) => {
    const paint = Object.hasOwn(designs, kind) ? designs[kind] : null;
    if (!paint || !Number.isFinite(r) || r <= 0) return false;
    ctx.save();
    ctx.scale(r/16,r/16);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    paint(ctx, Number.isFinite(frame) ? frame : 0, spored, pose || restingBoss);
    ctx.restore();
    return true;
  };
})();




(() => {
  'use strict';

  const artRadius = 16;
  const tileExtent = 40;
  const frameCount = 8;
  const frameAngle = 2 * Math.PI / frameCount;
  const cachedFrames = new Map();
  const blinkFrames = new Map();
  const stickBugFrames = new Map();
  const cacheLimit = 72;
  const regularKinds = new Set(['ant', 'mosquito', 'beetle', 'wasp', 'stink', 'spider', 'stickBug']);
  const bossScales = {queenSpider: .8, dragonflyBoss: 1.3};

  function frameIndex(phase) {
    if (!Number.isFinite(phase)) return 0;
    const frame = Math.round(phase / frameAngle) % frameCount;
    return frame < 0 ? frame + frameCount : frame;
  }

  function tile(group, kind, variant, frame, blink = false) {
    const stickBugArt=group==='regular'&&kind==='stickBug';
    const cache = stickBugArt ? stickBugFrames : blink ? blinkFrames : cachedFrames;
    const key = group + ':' + kind + ':' + Number(variant) + ':' + frame;
    const existing = cache.get(key);
    if (existing) return existing;

    const tilePixels = stickBugArt ? 200 : group === 'regular' ? 176 : 224;
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = tilePixels;
    const ctx = canvas.getContext('2d');
    const resolution = tilePixels / (2 * (stickBugArt?50:tileExtent));
    ctx.setTransform(resolution, 0, 0, resolution, tilePixels / 2, tilePixels / 2);
    if (group === 'player') {
      window.BBRoundedPlayerPaint(ctx, kind, artRadius, variant, frame * frameAngle, blink);
    } else if (group === 'boss') {
      if (!window.BBRoundedBoss(ctx, kind, artRadius * (bossScales[kind] || 1), {spored: variant, frame: frame * frameAngle})) return null;
    } else {
      window.BBRoundedRegular(ctx, kind, artRadius * (kind === 'wasp' ? 1.3 : 1), {armor: variant, frame: frame * frameAngle, pose:frame});
    }

    // Bake only the painted rectangle. The origin remains aligned to the actor.
    const pixels = ctx.getImageData(0, 0, tilePixels, tilePixels);
    const [left, top, width, height] = opaqueBounds(pixels);
    const trimmed = document.createElement('canvas');
    trimmed.width = width;
    trimmed.height = height;
    trimmed.getContext('2d').putImageData(pixels, -left, -top, left, top, width, height);
    const record = {
      canvas: trimmed,
      left: (left - tilePixels / 2) / resolution,
      top: (top - tilePixels / 2) / resolution,
      width: width / resolution,
      height: height / resolution,
    };
    if (cache.size >= (blink ? frameCount : cacheLimit)) cache.delete(cache.keys().next().value);
    cache.set(key, record);
    return record;
  }

  function stamp(ctx, tile, r) {
    const scale = r / artRadius;
    ctx.drawImage(tile.canvas, tile.left * scale, tile.top * scale, tile.width * scale, tile.height * scale);
  }

  function opaqueBounds({data, width, height}) {
    let left = width, top = height, right = -1, bottom = -1;
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        if (data[(y * width + x) * 4 + 3] < 5) continue;
        left = Math.min(left, x);
        top = Math.min(top, y);
        right = Math.max(right, x);
        bottom = Math.max(bottom, y);
      }
    }
    if (right < left || bottom < top) return [0, 0, width, height];
    return [left, top, right - left + 1, bottom - top + 1];
  }

  const enemyMotion = new WeakMap();
  const flyers = new Set(['mosquito','wasp','hornet','bigBloodSucker','dragonflyBoss','mothBoss','cicada']);
  const bursts = new Set(['dash','pounce','skyExit','skyDash','pinchStrike','centiRun']);

  function poseEnemy(ctx, enemy, heading, now, seed) {
    if (enemy.dying) return seed;
    const radius = enemy.r;
    const winged = flyers.has(enemy.kind);
    const windup = enemy.state === 'telegraph' || enemy.state?.endsWith('Windup');
    const burst = bursts.has(enemy.state);
    let pose = enemyMotion.get(enemy);
    const elapsed = pose && now - pose.time;
    if (!pose || elapsed > 150 || elapsed < 0) {
      pose = {
        x: enemy.x, y: enemy.y, time: now, heading, phase: seed, bank: 0,
        length: windup ? .86 : burst ? 1.13 : 1,
        pitch: windup ? .10 : burst ? -.09 : 0,
      };
      enemyMotion.set(enemy, pose);
    } else if (elapsed > 0) {
      const dx = enemy.x - pose.x, dy = enemy.y - pose.y;
      const distance = Math.hypot(dx, dy);
      const speed = Math.min(1, distance * 1000 / (elapsed * Math.max(64, enemy.speed || 100)));
      const side = (dy * Math.cos(heading) - dx * Math.sin(heading)) / Math.max(1, radius * .28);
      let turn = heading - pose.heading;
      if (turn > Math.PI) turn -= Math.PI * 2;
      if (turn < -Math.PI) turn += Math.PI * 2;
      const lean = Math.max(-1, Math.min(1, turn * 3.25 + side * .7));
      const bank = lean * (enemy.boss ? .22 : .13);
      const length = windup ? .86 : burst ? 1.18 : 1 + speed * .042;
      const pitch = windup ? .12 : burst ? -.11 : speed * -.018;
      const ease = Math.min(1, elapsed / (burst ? 38 : 68));
      pose.bank += (bank - pose.bank) * ease;
      pose.length += (length - pose.length) * ease;
      pose.pitch += (pitch - pose.pitch) * ease;
      const pace = winged ? 11 + speed * 11 : 5 + speed * 12;
      pose.phase = (pose.phase + elapsed * .001 * (pace + (burst ? 5 : 0))) % (2 * Math.PI);
      pose.x = enemy.x;
      pose.y = enemy.y;
      pose.heading = heading;
      pose.time = now;
    }
    // A small shear keeps the head leading the turn, without moving the actor.
    ctx.transform(1 - (pose.length - 1) * .31, 0, -pose.bank, pose.length, 0, pose.pitch * radius);
    return pose.phase;
  }

  window.BBRoundedSprites = {
    poseEnemy,
    player(ctx, kind, size, glow, phase, motion, armored, blink = false) {
      const record = tile('player', kind, !!armored, motion >= 1 ? frameIndex(phase) : 0, blink);
      if (glow) {
        ctx.save();
        ctx.shadowColor = '#e9b7ff';
        ctx.shadowBlur = 10;
      }
      stamp(ctx, record, size / 2.05);
      if (glow) ctx.restore();
    },

    regular(ctx, kind, r, armor, phase, state, progress) {
      if (!regularKinds.has(kind)) return false;
      let frame=frameIndex(phase);
      if(kind==='stickBug'&&Number.isFinite(progress)){
        const q=Math.max(0,Math.min(1,progress));
        if(state==='stickBrace')frame=8+Math.round(q*4);
        else if(state==='stickSweep')frame=12+Math.round(q*7);
        else if(state==='stickRecover')frame=19+Math.round(q*4);
      }
      const record = tile('regular', kind, !!armor, frame);
      stamp(ctx, record, r);
      return true;
    },

    boss(ctx, kind, r, spored, phase, pose) {
      return window.BBRoundedBoss(ctx, kind, r * (bossScales[kind] || 1), {spored, frame: phase, pose});
    },

    portrait(ctx, kind, boss, width, height, armor = false, padding = 7) {
      if (!boss && !regularKinds.has(kind)) return false;
      const record = tile(boss ? 'boss' : 'regular', kind, !!armor, 0);
      if (!record) return false;
      const {width: w, height: h} = record.canvas;
      const scale = Math.min((width - padding * 2) / w, (height - padding * 2) / h);
      const dw = w * scale, dh = h * scale;
      ctx.drawImage(record.canvas, (width - dw) / 2, (height - dh) / 2, dw, dh);
      return true;
    }
  };
})();
