import React from 'react';
import {AbsoluteFill, Composition, Easing, interpolate, registerRoot, spring, useCurrentFrame} from 'remotion';

const C = {paper:'#FFF8E7', ink:'#161616', muted:'#383838', line:'#161616', blue:'#3155FF', cyan:'#C4F34B', light:'#FFC4DD', white:'#FFFDF5'};
const ease = Easing.bezier(.22,1,.36,1);
const between=(f:number,a:number,b:number,x=0,y=1)=>interpolate(f,[a,b],[x,y],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:ease});
const pop=(f:number,d:number)=>spring({frame:f-d,fps:30,config:{damping:10,stiffness:220,mass:.6}});
const Draw:React.FC<{d:string;f:number;delay:number;stroke?:string;w?:number}>=({d,f,delay,stroke=C.blue,w=5})=><path d={d} fill="none" stroke={stroke} strokeWidth={w} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1-between(f,delay,delay+22)}/>;
const Person:React.FC<{x:number;y:number;teacher?:boolean;f:number}>=({x,y,teacher=false,f})=><g transform={`translate(${x} ${y+Math.sin(f/22+x)*1.2})`}>
  <circle cy="-25" r="15" fill={C.ink}/><path d="M-23 30V8Q-23 -8 0 -8Q23 -8 23 8V30Z" fill={teacher?C.blue:C.cyan}/>
  <path d="M-10 30V58M12 30V58" stroke={C.ink} strokeWidth="10" strokeLinecap="round"/>
  {teacher&&<path d="M20 5L52 -18" stroke={C.ink} strokeWidth="8" strokeLinecap="round"/>}
</g>;
const Monitor:React.FC<{x:number;y:number;small?:boolean}>=({x,y,small=false})=><g transform={`translate(${x} ${y}) scale(${small?.7:1})`}>
  <rect x="-38" y="-32" width="76" height="49" rx="5" fill={C.white} stroke={C.blue} strokeWidth="4"/><path d="M-23 -15H12M-23 -3H24" stroke={C.cyan} strokeWidth="4" strokeLinecap="round"/><path d="M0 17V31M-19 32H19" stroke={C.ink} strokeWidth="5" strokeLinecap="round"/>
</g>;

const Campus:React.FC<{f:number}>=({f})=>{
 const teaching=pop(f,13),research=pop(f,25),compute=pop(f,39);
 return <svg width="900" height="720" viewBox="0 0 900 720" style={{overflow:'visible'}}>
   <Draw d="M205 310V150Q205 125 230 125H670Q695 125 695 150V310" f={f} delay={55} stroke={C.line} w={8}/>
   <Draw d="M205 445V555Q205 580 230 580H670Q695 580 695 555V445" f={f} delay={61} stroke={C.line} w={8}/>
   <Draw d="M450 125V64M450 580V620" f={f} delay={72} stroke={C.blue} w={6}/>
   <g opacity={between(f,55,78)}><rect x="324" y="20" width="252" height="75" rx="20" fill={C.blue}/><text x="450" y="68" textAnchor="middle" fontSize="31" fontWeight="700" fill="white">校园 AI 服务</text></g>
   <g transform={`translate(35 ${230+(1-teaching)*130}) rotate(${(1-teaching)*-10} 175 128) scale(${.88+teaching*.12})`} opacity={Math.max(0,teaching)}>
     <rect x="11" y="11" width="350" height="257" fill={C.ink}/><rect x="0" y="0" width="350" height="257" rx="13" fill={C.white} stroke={C.ink} strokeWidth="4"/>
     <path d="M-10 1H360V-30H-10Z" fill={C.blue}/><rect x="20" y="-79" width="134" height="44" rx="10" fill={C.ink}/><text x="87" y="-47" textAnchor="middle" fill="white" fontSize="27" fontWeight="650">课堂实训</text>
     <rect x="25" y="24" width="184" height="83" rx="5" fill={C.light}/><path d="M46 46H145M46 65H172M46 84H118" stroke={C.blue} strokeWidth="7" strokeLinecap="round"/>
     <Person x={270} y={86} teacher f={f}/><Person x={80} y={161} f={f}/><Person x={194} y={161} f={f+20}/>
     <path d="M34 207H241M48 207V238M225 207V238" stroke={C.ink} strokeWidth="7" strokeLinecap="round"/><Monitor x={80} y={178} small/><Monitor x={193} y={178} small/>
   </g>
   <g transform={`translate(515 ${230+(1-research)*130}) rotate(${(1-research)*10} 175 128) scale(${.88+research*.12})`} opacity={Math.max(0,research)}>
     <rect x="11" y="11" width="350" height="257" fill={C.ink}/><rect width="350" height="257" rx="13" fill={C.white} stroke={C.ink} strokeWidth="4"/><path d="M-10 1H360V-30H-10Z" fill={C.cyan}/>
     <rect x="20" y="-79" width="134" height="44" rx="10" fill={C.ink}/><text x="87" y="-47" textAnchor="middle" fill="white" fontSize="27" fontWeight="650">科研实验</text>
     <rect x="22" y="24" width="306" height="94" rx="7" fill={C.light}/>
     {[0,1,2].map(i=><React.Fragment key={i}><circle cx={65+i*105} cy={57+(i%2)*26} r="13" fill={C.blue}/>{i<2&&<path d={`M${78+i*105} ${57+(i%2)*26}L${157+i*105} ${57+((i+1)%2)*26}`} stroke={C.blue} strokeWidth="4"/>}</React.Fragment>)}
     <Person x={76} y={173} teacher f={f+8}/><Person x={260} y={173} f={f+32}/><Monitor x={176} y={160}/>
     <path d="M40 207H310M53 207V239M297 207V239" stroke={C.ink} strokeWidth="7" strokeLinecap="round"/>
   </g>
   <g transform={`translate(320 ${544+(1-compute)*80})`} opacity={Math.max(0,compute)}>
     <rect width="260" height="135" rx="17" fill={C.ink}/>
     {[0,1,2].map(i=><g key={i} transform={`translate(${20+i*78} 19)`}><rect width="64" height="94" rx="6" fill={C.blue}/>{[0,1,2,3].map(j=><g key={j}><path d={`M12 ${20+j*19}H37`} stroke="white" strokeWidth="4" strokeLinecap="round"/><circle cx="49" cy={20+j*19} r="3" fill={((f/10+i+j)|0)%3===0?C.cyan:'white'}/></g>)}</g>)}
     <text x="130" y="177" textAnchor="middle" fontSize="30" fontWeight="650" fill={C.ink}>统一算力机房</text>
   </g>
   {f>75&&[0,1,2].map((i)=>{const t=((f-75)/80+i/3)%1;const x=t<.5?205+980*t:695-(t-.5)*980;const y=t<.5?125:580;return <rect key={i} x={x-9} y={y-9} width="18" height="18" rx="5" fill={C.blue}/>;})}
 </svg>;
};

const Resource:React.FC<{f:number;delay:number;x:number;name:string}>=({f,delay,x,name})=>{const p=pop(f,delay);return <g opacity={Math.max(0,p)} transform={`translate(${x} ${(1-p)*45})`}><rect width="128" height="66" rx="12" fill={C.white} stroke={C.blue} strokeWidth="3"/><text x="64" y="44" textAnchor="middle" fontSize="30" fontWeight="700" fill={C.blue}>{name}</text></g>};

const Architecture:React.FC<{f:number}>=({f})=>{
 const base=pop(f,9),model=pop(f,37),apps=pop(f,66);
 const levels=[{y:514,p:base,color:'#C4F34B',n:'01',name:'算力层',detail:'异构资源 · 统一调度',chips:['GPU','NPU']},{y:288,p:model,color:'#FFB6D4',n:'02',name:'模型层',detail:'训练 · 推理 · 服务网关',chips:[]},{y:62,p:apps,color:'#FFE04B',n:'03',name:'应用层',detail:'知识库 · RAG · 智能体',chips:[]}];
 return <svg width="860" height="880" viewBox="0 0 860 880" style={{overflow:'visible'}}>
   <g opacity={between(f,24,51)}><path d="M58 131H31V595H58" stroke={C.blue} strokeWidth="4" fill="none"/><text transform="translate(9 365) rotate(-90)" textAnchor="middle" fill={C.blue} fontWeight="650" fontSize="25" letterSpacing="3">统一运营门户</text></g>
   {[{y:478,d:30},{y:252,d:60}].map(({y,d})=><g key={y} opacity={between(f,d,d+12)}><path d={`M417 ${y+29}V${y-6}M403 ${y+8}L417 ${y-6}L431 ${y+8}`} stroke={C.blue} fill="none" strokeWidth="5" strokeLinecap="round"/></g>)}
   {levels.map(l=><g key={l.n} transform={`translate(${86+(1-l.p)*160} ${l.y})`} opacity={Math.max(0,l.p)}>
     <rect x="12" y="13" width="660" height="160" fill={C.ink}/><rect width="660" height="160" fill={l.color}/>
     <path d="M560 23H629M560 34H629" stroke={C.ink} strokeWidth="4"/>
     <text x="28" y="44" fill={C.ink} fontSize="24" opacity="1" fontWeight="700">{l.n}</text>
     <text x="81" y="67" fill={C.ink} fontSize="52" fontWeight="750">{l.name}</text>
     <text x="81" y="125" fill={C.ink} fontSize="37">{l.detail}</text>
     {l.chips.length>0&&<g><rect x="413" y="35" width="94" height="47" rx="9" fill={C.ink} fillOpacity=".15"/><text x="460" y="69" textAnchor="middle" fill={C.ink} fontSize="25" fontWeight="700">GPU</text><rect x="521" y="35" width="94" height="47" rx="9" fill={C.ink} fillOpacity=".15"/><text x="568" y="69" textAnchor="middle" fill={C.ink} fontSize="25" fontWeight="700">NPU</text></g>}
   </g>)}
   <g transform="translate(169 730)"><Resource f={f} delay={83} x={0} name="教师"/><Resource f={f} delay={88} x={167} name="学生"/><Resource f={f} delay={93} x={334} name="课题组"/></g>
   <g opacity={between(f,92,108)}><path d="M417 680V705M233 706H601" stroke={C.line} strokeWidth="4" fill="none"/><text x="417" y="856" textAnchor="middle" fontSize="28" fontWeight="600" fill={C.muted}>从一个入口，获取 AI 服务</text></g>
   {f>45&&[0,1].map(i=>{const t=((f-45)/42+i*.5)%1;return <circle key={i} cx={417} cy={495-t*240} r="7" fill={C.cyan} opacity={f<90?1:0}/>;})}
 </svg>;
};


const Panel:React.FC<{x:number;y:number;w:number;h:number;color:string;children:React.ReactNode}>=({x,y,w,h,color,children})=><g transform={`translate(${x} ${y})`}><rect x="11" y="12" width={w} height={h} fill={C.ink}/><rect width={w} height={h} fill={color}/>{children}</g>;
const Cases:React.FC<{f:number}>=({f})=>{
 const teacher=pop(f,12),research=pop(f,115);
 return <svg width="860" height="880" viewBox="0 0 860 880">
  <g transform={`translate(0 ${(1-teacher)*55})`} opacity={Math.max(0,teacher)}>
   <Panel x={12} y={15} w={806} h={345} color="#FFE04B">
    <text x="30" y="54" fontSize="28">01 / 课堂实训</text><text x="30" y="111" fontSize="46">一次开通，全班就绪</text>
    <Person x={88} y={204} teacher f={f}/><text x="87" y="304" textAnchor="middle" fontSize="25">教师</text>
    <Draw d="M153 207H675" f={f} delay={32} stroke={C.ink} w={5}/>
    {[0,1,2].map(i=>{const a=pop(f,43+i*13);return <g key={i} opacity={Math.max(0,a)} transform={`translate(${224+i*184} ${180+(1-a)*35})`}><rect width="147" height="99" fill={C.white}/><rect width="147" height="22" fill={C.blue}/><text x="74" y="61" fontSize="23" textAnchor="middle">Notebook</text><path d="M64 77l8 8 16 -18" fill="none" stroke={C.ink} strokeWidth="4"/><text x="74" y="130" fontSize="24" textAnchor="middle">独立环境</text></g>})}
   </Panel>
  </g>
  <g transform={`translate(0 ${(1-research)*55})`} opacity={Math.max(0,research)}>
   <Panel x={12} y={405} w={806} h={355} color="#FFB6D4">
    <text x="30" y="54" fontSize="28">02 / 科研实验</text><text x="30" y="111" fontSize="46">按项目申请，开展训练</text>
    {['课题组','算力资源','模型训练'].map((n,i)=>{const a=pop(f,130+i*18);return <g key={n} opacity={Math.max(0,a)} transform={`translate(${31+i*259} ${170+(1-a)*30})`}><rect width="224" height="107" fill={i===1?'#C4F34B':C.white}/><text x="112" y="64" textAnchor="middle" fontSize="31">{n}</text>{i<2&&<path d="M227 54h25m-10 -9 10 9 -10 9" fill="none" stroke={C.ink} strokeWidth="4"/>}</g>})}
    <g opacity={between(f,200,218)}><rect x="31" y="302" width="743" height="21" fill={C.white}/><rect x="31" y="302" width={743*between(f,200,270)} height="21" fill={C.blue}/></g>
   </Panel>
  </g>
  <text x="416" y="839" textAnchor="middle" fontSize="26" fill={C.muted}>师生与实验环境为流程示意</text>
 </svg>;
};
const Outcomes:React.FC<{f:number}>=({f})=>{
 const end=between(f,245,265);
 return <svg width="860" height="900" viewBox="0 0 860 900">
  <g opacity={1-end}>
   <path d="M220 88H648V283H220Z" fill="none" stroke={C.ink} strokeWidth="5"/>
   {['申请','交付','计量','回收'].map((t,i)=>{const pos=[[32,20],[464,20],[464,220],[32,220]][i];const a=pop(f,i*17+5);return <g key={t} opacity={Math.max(0,a)} transform={`translate(${pos[0]} ${pos[1]+(1-a)*30})`}><rect x="8" y="9" width="324" height="113" fill={C.ink}/><rect width="324" height="113" fill={['#FFE04B','#C4F34B','#FFB6D4','#FFFDF5'][i]}/><text x="162" y="73" textAnchor="middle" fontSize="45">{t}</text></g>})}
   <g opacity={between(f,70,90)}><text x="425" y="189" textAnchor="middle" fontSize="27">服务闭环</text></g>
   {f>20&&<rect x={204+Math.cos((f-20)/28)*215} y={178+Math.sin((f-20)/28)*98} width="16" height="16" fill={C.blue}/>}
   {[['减少环境搭建工作','#C4F34B',102],['提升实验课程效率','#FFE04B',157],['科研算力按需获取','#FFB6D4',195]].map(([n,col,d],i)=>{const a=pop(f,Number(d));return <g key={String(n)} transform={`translate(${28+(1-a)*160} ${422+i*128})`} opacity={Math.max(0,a)}><rect x="9" y="9" width="770" height="99" fill={C.ink}/><rect width="770" height="99" fill={String(col)}/><text x="32" y="66" fontSize="43">✓ {n}</text></g>})}
  </g>
  <g opacity={end} transform={`translate(0 ${(1-end)*35})`}>
   <Panel x={30} y={80} w={770} h={440} color="#C4F34B"><text x="385" y="135" textAnchor="middle" fontSize="63">谐云科技</text><text x="385" y="230" textAnchor="middle" fontSize="62">高校 MaaS</text><text x="385" y="330" textAnchor="middle" fontSize="37">让教学科研，更高效</text></Panel>
   <text x="415" y="652" textAnchor="middle" fontSize="32">算力 · 模型 · 应用</text><text x="415" y="715" textAnchor="middle" fontSize="27">一站式 AI 服务平台</text>
  </g>
 </svg>;
};

const captions=[{"start": 0.256, "end": 1.2, "text": "谐云科技"}, {"start": 1.28, "end": 2.2, "text": "源自浙大"}, {"start": 2.304, "end": 4.0, "text": "专注 AI 与云原生"}, {"start": 5.299, "end": 6.699, "text": "统一管理异构算力"}, {"start": 6.835, "end": 8.021, "text": "贯通模型训练"}, {"start": 8.2, "end": 9.771, "text": "推理与智能体应用"}, {"start": 9.864, "end": 11.904, "text": "师生从一个入口获取服务"}, {"start": 15.0, "end": 17.078, "text": "在某省属重点公办本科院校"}, {"start": 17.299, "end": 19.168, "text": "教师批量开通实验环境"}, {"start": 19.475, "end": 21.344, "text": "课题组按项目申请算力"}, {"start": 21.438, "end": 22.582, "text": "开展模型训练"}, {"start": 25.0, "end": 26.57, "text": "从申请到交付"}, {"start": 26.749, "end": 27.978, "text": "计量和回收"}, {"start": 28.071, "end": 29.301, "text": "形成服务闭环"}, {"start": 29.736, "end": 31.221, "text": "减少环境搭建工作"}, {"start": 31.314, "end": 32.927, "text": "让教学科研更高效"}];
const Preview=()=>{
 const f=useCurrentFrame();const stage=f<150?0:f<450?1:f<750?2:3;const second=stage===1;const local=f-[0,150,450,750][stage];
 const enter=between(local,0,12);const limit=[150,300,300,300][stage];const leave=stage===3?1:1-between(local,limit-10,limit);
 const cue=captions.find(c=>f/30>=c.start&&f/30<c.end);const caption=cue?.text||'';
 const wipeLocal=[150,450,750].map(t=>f-t).find(d=>d>=-8&&d<=8);const wipe=wipeLocal===undefined?2000:interpolate(wipeLocal,[-8,0,8],[-1400,0,1400]);
 return <AbsoluteFill style={{backgroundColor:C.paper,color:C.ink,fontFamily:'"PingFang SC", "Hiragino Sans GB", sans-serif',overflow:'hidden'}}>
   <AbsoluteFill style={{backgroundImage:'radial-gradient(#161616 1.6px,transparent 1.6px)',backgroundSize:'25px 25px',opacity:.13}}/>
   <style>{`svg rect {stroke:#161616;stroke-width:5px;stroke-linejoin:miter;rx:0px;} svg text {font-weight:800;} `}</style>
   <div style={{position:'absolute',left:26,right:26,top:116,bottom:264,border:'5px solid #161616',pointerEvents:'none'}}/>
   <svg width="1080" height="1920" style={{position:'absolute',inset:0,pointerEvents:'none'}}>
     <path d="M936 345l13 28 31 -15 -15 31 28 13 -30 8 7 31 -26 -21 -22 24 3 -33 -33 -4 30 -16 -16 -28 29 15z" fill="#FF74AF" stroke="#161616" strokeWidth="5" transform={`rotate(${f*.18} 936 395)`}/>
     <path d="M78 1375l40 -10 -23 37 40 -10" stroke="#161616" strokeWidth="7" fill="none"/>
   </svg>
   <div style={{position:'absolute',left:78,top:153,display:'flex',alignItems:'center',gap:15}}><div style={{width:34,height:34,background:C.blue,borderRadius:8,transform:`rotate(${between(f,0,25,-90,0)}deg)`}}/><span style={{fontWeight:750,fontSize:30,letterSpacing:-1}}>谐云科技</span><span style={{fontSize:22,letterSpacing:1,color:C.muted,marginLeft:2}}>HarmonyCloud</span></div>
   <div style={{position:'absolute',right:105,top:153,fontSize:21,color:C.ink,fontWeight:900,background:'#C4F34B',border:'3px solid #161616',padding:'7px 11px',boxShadow:'5px 5px 0 #161616',transform:'rotate(3deg)'}}>高校 MaaS</div>
   <div style={{position:'absolute',left:78,top:237,display:'flex',gap:10}}>{['公司','产品','场景','成效'].map((t,i)=><div key={t} style={{width:185}}><div style={{height:9,borderRadius:0,background:i===stage?C.blue:'#FFFDF5',border:'2px solid #161616'}}/><div style={{marginTop:15,fontSize:22,fontWeight:i===stage?700:400,color:i===stage?C.blue:C.muted}}>{String(i+1).padStart(2,'0')} {t}</div></div>)}</div>
   <div style={{position:'absolute',inset:0,opacity:leave*enter,transform:`translateY(${(1-enter)*28}px)`}}>
    {stage>=2?<>
      <div style={{position:'absolute',left:78,top:350,fontSize:78,lineHeight:1.26,fontWeight:850,letterSpacing:-3}}>{stage===2?<>在高校<br/><span style={{background:'#FFB6D4',padding:'0 9px',border:'4px solid #161616',boxShadow:'8px 8px 0 #161616'}}>把 AI 用起来</span></>:<>从资源申请<br/><span style={{background:'#C4F34B',padding:'0 9px',border:'4px solid #161616',boxShadow:'8px 8px 0 #161616'}}>到服务闭环</span></>}</div>
      <div style={{position:'absolute',left:78,top:594,fontSize:27,color:C.muted}}>{stage===2?'某省属重点公办本科院校':'减少搭建工作 · 支撑教学科研'}</div>
      <div style={{position:'absolute',left:71,top:660}}>{stage===2?<Cases f={local}/>:<Outcomes f={local}/>}</div>
    </>:second?<>
     <div style={{position:'absolute',left:78,top:355,fontSize:83,lineHeight:1.2,fontWeight:800,letterSpacing:-4}}>一套平台<br/><span style={{color:C.ink,background:'#C4F34B',padding:'0 9px',boxShadow:'8px 8px 0 #161616',border:'4px solid #161616'}}>打通三层能力</span></div>
     <div style={{position:'absolute',left:78,top:594,fontSize:27,color:C.muted,letterSpacing:1}}>高校 MaaS · 算力 / 模型 / 应用</div>
     <div style={{position:'absolute',left:71,top:655}}><Architecture f={local}/></div>
    </>:<>
     <div style={{position:'absolute',left:78,top:351,fontSize:95,lineHeight:1.16,fontWeight:800,letterSpacing:-5}}>让 <span style={{color:C.ink,background:'#FFE04B',padding:'0 10px',border:'4px solid #161616',boxShadow:'8px 8px 0 #161616'}}>AI</span> 服务<br/>发生在校园</div>
     <div style={{position:'absolute',left:81,top:604,fontSize:29,color:C.muted}}>源自浙大 ｜ AI 原生 × 云原生</div>
     <div style={{position:'absolute',left:44,top:688}}><Campus f={local}/></div>
    </>}
   </div>
   {caption&&<div style={{position:'absolute',left:78,right:145,bottom:350,display:'flex',justifyContent:'center'}}><div style={{background:C.ink,color:'white',fontSize:35,fontWeight:600,padding:'16px 29px',borderRadius:0,letterSpacing:.2,border:'4px solid #161616',boxShadow:'8px 8px 0 #FF74AF'}}>{caption}</div></div>}
   <div style={{position:'absolute',left:0,right:0,bottom:0,height:260,background:'#3155FF',borderTop:'6px solid #161616'}}/>
   <div style={{position:'absolute',left:78,bottom:282,fontSize:20,color:C.ink,letterSpacing:1.3}}>高校 AI 服务平台 · 场景与架构示意</div>
   <div style={{position:'absolute',left:0,top:0,width:1300,height:1920,background:'#C4F34B',borderLeft:'18px solid #161616',borderRight:'18px solid #161616',transform:`translateX(${wipe}px) skewX(-8deg)`,pointerEvents:'none'}}/>
 </AbsoluteFill>;
};

registerRoot(()=> <Composition id="CampusMaaSSample" component={Preview} width={1080} height={1920} fps={30} durationInFrames={1050}/>);
