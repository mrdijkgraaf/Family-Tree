// Seeded pen-and-ink illustration, independent of the family graph.
function landscape(canvas){
 const g=canvas.getContext('2d')
 canvas.width=1600; canvas.height=1200
 g.scale(2,2)
 let seed=413
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 function line(x,y,u,v,w,c){
  g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()
 }
 g.fillStyle='#dca16b';g.beginPath();g.arc(577,222,128,0,7);g.fill()
 for(let i=0;i<220;i++){
  const y=114+rand()*280
  line(290+rand()*210,y,580+rand()*100,y,rand(),'#faf1dc88')
 }
 for(let i=0;i<4;i++){
  for(let x=0;x<800;x+=1.3){
   const y=455+12*i+Math.sin(x/95+i*2)*16+Math.sin(x/32)*3
   line(x,y-rand()**5*17,x,513,1.6,['#b1b8a5','#889e91','#577e72','#315b52'][i])
  }
 }
 for(let i=0;i<1300;i++){
  const x=rand()*800,y=513+rand()**2*81
  line(x,y,x+rand()*64,y,rand()*1.3,y>560?'#25473825':'#30584c65')
 }
 g.lineCap='round'
 function grow(x,y,a,l,w,d){
  const u=x+l*Math.cos(a),v=y+l*Math.sin(a)
  line(x,y,u,v,w,'#193d35')
  for(let i=0;i<w*.7;i++){
   const off=(rand()-.5)*w*.85
   line(x+off,y,u+off*.75,v,rand()*.95,'#f4dda555')
  }
  if(d<5 && v<458)for(let i=0;i<9;i++){
   const X=u+rand()*23-12,Y=v+rand()*20-10
   line(X,Y,X+rand()*6-3,Y-rand()*5,rand()*2.9,['#123b33bc','#486144ae','#244e40da','#8d853d94'][Math.floor(rand()*4)])
  }
  if(!d || (y>375 && v>y))return
  grow(u,v,a+.12*(Math.PI*-0.5-a)+rand()*.55-.28,l*(.72+rand()*.21),w*.75,d-1)
  grow(u,v,a+(rand()<.5?1:-1)*(.35+rand()*.68),l*(.55+rand()*.34),w*.57,d-1)
 }
 for(let i=0;i<8;i++)grow(370,490,-1.55,63,26,1)
 for(let i=0;i<10;i++)grow(370,428,-2.8+i*.27,60+rand()*18,18,10)
 for(let i=0;i<530;i++){
  const x=rand()*500+120,y=514-26*Math.sin((x-120)*Math.PI/500)
  line(x,514,x+rand()*12-6,y-rand()*10,2.4,'#173e34')
 }
 for(let i=0;i<7;i++){
  const x=570+rand()*160,y=94+rand()*78
  line(x,y,x-9,y-4,1.5,'#193d35');line(x,y,x+6,y-6,1.3,'#193d35')
 }
}
landscape(document.querySelector('canvas.cover'))
