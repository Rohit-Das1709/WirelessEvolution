const byId = id => document.getElementById(id);
const labels = ['Radio technology','Example bands','Data rate','Advantage','Limitation','Application'];
// Each row follows the order in labels. Future rows describe possibilities only.
const generations = [
  {era:'1980s', title:'Voice goes mobile', story:'A call could continue as a car moved between cells. In AMPS, each conversation used a dedicated pair of frequencies, one for each direction. The voice travelled as an analogue signal.',
   facts:['AMPS · analogue FM, FDMA','800 MHz band (US AMPS)','Analogue voice, no native packet data','Handover extended calls beyond one cell.','Limited channel capacity and little privacy','Car phones and early handheld calls']},
  {era:'1990s', title:'The first text messages', story:'GSM encoded speech as digital bits. By taking turns in time slots, several callers could share a radio carrier. Short messages could travel over signalling channels.',
   facts:['GSM · TDMA and FDMA','900 and 1800 MHz','9.6 kbps per early GSM data slot','More calls per carrier and support for SMS','Slow data transfers, even with later GPRS improvements','Text alerts and basic mobile browsing with GPRS']},
  {era:'2000s', title:'The web leaves the desk', story:'Instead of assigning every caller a separate time slot, WCDMA used codes to distinguish transmissions sharing a wide channel. Later HSPA upgrades made mobile broadband faster.',
   facts:['UMTS · WCDMA, later HSPA','850, 900 and 2100 MHz','384 kbps early UMTS example, later HSPA reached Mbps','Practical internet access while moving','Users share capacity and interference can reduce speed','Email attachments, maps and video calls']},
  {era:'2010s', title:'Streaming on the move', story:'LTE divided the downlink into many narrow subcarriers and assigned them to users as needed. Multiple antennas could send parallel data streams. LTE-Advanced later combined carriers for more bandwidth.',
   facts:['LTE / LTE-Advanced · OFDMA downlink, MIMO','700, 1800 and 2600 MHz','100 Mbps peak downlink for LTE Category 3','Lower delay and higher throughput than early 3G','Busy cells can still slow down at peak hours','HD video, app-based transport and VoLTE calls']},
  {era:'2020s', title:'Beams, bandwidth and billions of devices', story:'5G began commercial rollout in 2019. New Radio can use large antenna arrays to focus energy towards a device. A low band can cover a wide area, while a wide high-frequency channel can add capacity locally.',
   facts:['5G NR · flexible OFDM, massive MIMO and beamforming','700 MHz, 3.5 GHz and 26 GHz','20 Gbps IMT-2020 peak downlink requirement under ideal conditions','Flexible deployment for capacity or coverage','Millimetre waves are easily blocked and often need denser sites','Fixed wireless home internet and private factory networks']},
  {era:'2030s?', title:'Could a network sense its surroundings?', story:'The ITU IMT-2030 framework describes research directions for 6G. A base station might use reflected radio signals to detect movement while also transmitting data. Implementation and performance are still under study.',
   facts:['Research into joint sensing and communication and AI-assisted radio','No final global plan. Higher bands including above 100 GHz are being studied.','50–200 Gbps illustrative peak values in the ITU framework, no guaranteed rate','Potentially combines sensing and connectivity in one infrastructure','Energy use, sensing privacy and high-frequency coverage remain open questions','Possible detection of moving objects in a smart warehouse']},
  {era:'Unknown', title:'One network across Earth and space?', story:'Imagine a phone moving seamlessly between a ground station, an airborne relay and a satellite. Satellite links already exist. Calling a future, fully coordinated version “7G” is a creative hypothesis.',
   facts:['No agreed standard. Autonomous coordination is one idea.','Unspecified','Unknown. No verified target.','Wider access in remote regions might be possible.','Cost, orbital coverage and the speed of light would still limit performance.','Imagined emergency links after terrestrial towers fail']}
];
const statusOf = i => i<5 ? 'Established' : i===5 ? 'Research outlook' : 'Speculative';
const nameOf = i => (i+1)+'G';
generations.forEach((item,i)=>{
  const button=document.createElement('button');
  button.innerHTML='<strong>'+nameOf(i)+'</strong><span class="date">'+item.era+'</span>';
  button.onclick=()=>showStory(i);
  byId('track').append(button);
  for(const id of ['left','right']) byId(id).add(new Option(nameOf(i),i));
});
function showStory(i){
  const item=generations[i];
  [...byId('track').children].forEach((btn,n)=>btn.setAttribute('aria-pressed',n===i));
  byId('story').style.setProperty('--color',['#62f1d2','#bd9bff','#ffbf78'][Math.max(0,i-4)]);
  byId('story').innerHTML='<div class="tag">'+nameOf(i)+' / '+statusOf(i).toUpperCase()+'</div><h3>'+item.title+'</h3><p>'+item.story+'</p><div class="grid">'+item.facts.map((fact,n)=>'<div><small>'+labels[n]+'</small>'+fact+'</div>').join('')+'</div>';
}
showStory(0);
const left=byId('left'), right=byId('right');
left.value=1;
right.value=4;
function compare(){
  const a=Number(left.value), b=Number(right.value);
  const row=(label,x,y)=>'<small>'+label+'</small><div class="values"><div>'+x+'</div><div>'+y+'</div></div>';
  byId('comparison').innerHTML=row('Status',statusOf(a),statusOf(b))+labels.map((label,i)=>row(label,generations[a].facts[i],generations[b].facts[i])).join('');
}
for(const field of [left,right]) field.onchange=()=>{
  if(left.value===right.value) (field===left?right:left).value=(Number(field.value)+1)%7;
  compare();
};
compare();

// Each question has four choices, a zero-based answer index and a short explanation.
const questions=[
 ['What made a 1G AMPS call different from a GSM call?',['It used video','It carried analogue voice','It used Wi-Fi','It used satellites'],1,'AMPS varied a radio wave with the voice signal. GSM encoded speech digitally.'],
 ['Which service became a hallmark of 2G?',['4K streaming','Cloud gaming','SMS','Virtual reality'],2,'GSM introduced short text messaging alongside digital calls.'],
 ['How could WCDMA separate users sharing a channel?',['Different codes','Different phone colours','Separate satellites','One tower per user'],0,'A receiver uses codes to distinguish signals on the same wide channel.'],
 ['What does LTE-Advanced carrier aggregation combine?',['Passwords','Batteries','Phone numbers','Multiple radio carriers'],3,'Combining carriers gives a device access to more bandwidth.'],
 ['Why might a 26 GHz 5G link weaken indoors?',['It uses analogue voice','Walls can block it','It only supports SMS','It needs daylight'],1,'High-frequency millimetre waves can lose significant power through walls.'],
 ['Which statement is accurate?',['7G has a launch date','6G guarantees 200 Gbps','IMT-2030 guides 6G research','7G has fixed bands'],2,'The ITU framework sets directions for 6G. There is no agreed 7G specification.']
];
let index=0,score=0;
const game=byId('game');
function ask(){
  if(index===questions.length){
    game.innerHTML='<h3>Score · '+score+' / '+index+'</h3><button class="primary">Try again ↻</button>';
    game.querySelector('button').onclick=()=>{index=score=0;ask()};
    return;
  }
  const [prompt,choices,answer,reason]=questions[index];
  game.innerHTML='<div class="tag">QUESTION '+(index+1)+' / '+questions.length+'</div><h3>'+prompt+'</h3><div class="options">'+choices.map(c=>'<button>'+c+'</button>').join('')+'</div>';
  const buttons=game.querySelectorAll('button');
  buttons.forEach((button,i)=>button.onclick=()=>{
    buttons.forEach(b=>b.disabled=true);
    buttons[answer].className='good';
    if(i===answer) score++;
    else button.className='bad';
    game.insertAdjacentHTML('beforeend','<p>'+(i===answer?'Correct! ':'Answer — '+choices[answer]+'. ')+reason+'</p><button class="primary">'+(index===questions.length-1?'See score':'Next question')+' →</button>');
    game.lastElementChild.onclick=()=>{index++;ask()};
    game.lastElementChild.focus({preventScroll:true});
  });
}
ask();

// Draw the landscape once per resize. Only the signal rings move.
const sky=byId('sky'), ctx=sky.getContext('2d');
const scenery=document.createElement('canvas'), pen=scenery.getContext('2d');
let width,height,x,y,unit,ratio,frame;
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
function landscape(){
  width=sky.clientWidth;
  height=sky.clientHeight;
  ratio=Math.min(devicePixelRatio,2);
  sky.width=scenery.width=width*ratio;
  sky.height=scenery.height=height*ratio;
  pen.scale(ratio,ratio);
  const small=width<=760;
  x=width*(small?.68:.745);
  unit=small?215:Math.min(height*.63,width*.32);
  y=height-unit*1.12;
  let seed=272;
  function random(){seed=seed*16807%2147483647;return seed/2147483647}
  function line(points,color,weight=1){
    pen.beginPath();
    for(const [a,b] of points) pen.lineTo(a,b);
    pen.strokeStyle=color;pen.lineWidth=weight;pen.stroke();
  }
  function dot(a,b,r,color){
    pen.fillStyle=color;pen.beginPath();pen.arc(a,b,r,0,Math.PI*2);pen.fill();
  }
  const glow=pen.createRadialGradient(x,height-unit*.23,0,x,height-unit*.23,unit*1.63);
  ['#ffa992','#ae71c5','#5a50a3','#263764','#101d39','#091222'].forEach((c,i)=>glow.addColorStop(i/5,c));
  pen.fillStyle=glow;pen.fillRect(0,0,width,height);
  for(let n=0;n<width*.42;n++){
    const a=random()*width,b=random()*height;
    dot(a,b,random()*1.1,'rgba(210,240,255,'+random()*.8+')');
    if(n%47===0){
      line([[a-4,b],[a+4,b]],'#ffffff99');
      line([[a,b-4],[a,b+4]],'#ffffff99');
    }
  }
  // Distant ridges, then nearer pine trees.
  ['#574885','#383766','#232950','#131d38','#080f1c'].forEach((color,k)=>{
    let noise=0;
    for(let a=0;a<=width;a+=2){
      noise=noise*.92+random()*5-2.5;
      const t=(a-x)/unit;
      const ridge=.38-.081*k+.09*Math.sin(t*6+k*3)+.04*Math.cos(t*15+k)+.018*Math.sin(t*37)+.12*Math.abs(t);
      const b=height-unit*(k===4?.08+.08*Math.cos(t*6)+.12*Math.abs(t):ridge)+noise;
      pen.fillStyle=color;pen.fillRect(a,b,2.5,height);
      if(k>=2 && random()<.32){
        const h=(random()+.2)*unit*(k-1)*.043;
        for(let j=0;j<4;j++){
          pen.beginPath();pen.moveTo(a,b-h+j*h*.2);
          pen.lineTo(a-h*(.08+j*.035),b-h*.54+j*h*.2);
          pen.lineTo(a+h*(.08+j*.035),b-h*.54+j*h*.2);pen.fill();
        }
      }
    }
  });
  for(let j=0;j<130;j++){
    const a=x+(random()-.5)*unit*1.65;
    dot(a,height-unit*(.19+random()*.08+.05*Math.sin(a/21)),random()*1.4,'#ffce96');
  }
  // Steel lattice mast with diagonal braces and panel antennas.
  pen.save();pen.translate(x,y);pen.scale(unit/350,unit/350);
  const steel='#080f23';
  const half=d=>5+32*(d/350)**1.6;
  for(let d=32;d<350;d+=30){
    let a=half(d), b=half(d+30);
    for(const side of [-1,1]){
      line([[side*a,d],[side*b,d+30]],steel,5);
      line([[side*a,d],[-side*b,d+30]],steel,2.6);
    }
    line([[-a,d],[a,d]],steel,3);
  }
  line([[0,0],[0,350]],steel,3);
  for(const d of [48,106]){
    line([[-29,d],[29,d]],steel,5);
    for(const s of [-1,1]){
      line([[0,d+19],[s*24,d]],steel,2);
      pen.fillStyle=steel;pen.fillRect(s*24-4,d-25,8,35);
      line([[s*24+3,d-24],[s*24+3,d+9]],'#7784b3',1.6);
    }
    dot(0,d,2,'#ff806b');
  }
  pen.shadowColor='#62ffef';pen.shadowBlur=21;
  dot(0,0,8,'#52ffdb');dot(0,0,4,'white');pen.restore();
  const shade=pen.createLinearGradient(0,0,small?0:width,small?height:0);
  shade.addColorStop(0,'#080f1cff');shade.addColorStop(small?.51:.31,'#080f1cda');shade.addColorStop(small?.76:.65,'#080f1c00');
  pen.fillStyle=shade;pen.fillRect(0,0,width,height);
  const fade=pen.createLinearGradient(0,height-65,0,height);
  fade.addColorStop(0,'#080f1c00');fade.addColorStop(1,'#080f1c');
  pen.fillStyle=fade;pen.fillRect(0,height-65,width,65);
  draw();
}
function draw(time=0){
  cancelAnimationFrame(frame);
  ctx.setTransform(1,0,0,1,0,0);
  ctx.drawImage(scenery,0,0);ctx.scale(ratio,ratio);
  for(let n=0;n<7;n++){
    const progress=(n+(time%2100)/2100)/7;
    const radius=unit*(.05+progress*.87);
    ctx.globalAlpha=Math.sin(Math.PI*progress)**.6*(1-progress);
    ctx.strokeStyle='#7bffe8';ctx.lineWidth=1.6;
    ctx.beginPath();ctx.arc(x,y,radius,0,Math.PI*2);ctx.stroke();
    const angle=n*2.41+.4;
    ctx.fillStyle='#cafffe';ctx.beginPath();ctx.arc(x+radius*Math.cos(angle),y+radius*Math.sin(angle),3,0,Math.PI*2);ctx.fill();
  }
  ctx.globalAlpha=1;
  if(!paused) frame=requestAnimationFrame(draw);
}
function motionLabel(){
  byId('motion').textContent=paused?'▶':'Ⅱ';
  byId('motion').setAttribute('aria-label',paused?'Play animation':'Pause animation');
}
byId('motion').onclick=()=>{paused=!paused;motionLabel();if(paused)cancelAnimationFrame(frame);else draw()};
motionLabel();
window.addEventListener('resize',landscape);
landscape();
