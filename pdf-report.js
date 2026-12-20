'use strict';
// Minimal dependency-free, local-only PDF export. All text is normalized to PDF-safe ASCII.
function createDiagnosticPDF(report,selectedModule=0,selectedSignal='module:0'){
 if(!report||!report.panels?.length)throw Error('No saved report to export.');
 const W=612,H=792,M=42,R=570,green=[.20,.34,.29],ink=[.13,.22,.19],muted=[.31,.42,.37],pale=[.93,.96,.94],rule=[.82,.88,.84];
 const ascii=v=>String(v??'').replace(/°/g,' deg').replace(/≥/g,'>=').replace(/≤/g,'<=').replace(/[–—−]/g,'-').replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/·/g,' / ').replace(/[^\x20-\x7e]/g,' ');
 const esc=v=>ascii(v).replace(/([\\()])/g,'\\$1');
 const num=n=>Number(n.toFixed(2)).toString();
 const color=c=>c.map(num).join(' ');
 let pages=[],cmd=[],y=0;
 function text(t,x,yy,size=10,bold=false,c=ink){cmd.push('BT /'+(bold?'F2':'F1')+' '+size+' Tf '+color(c)+' rg '+num(x)+' '+num(yy)+' Td ('+esc(t)+') Tj ET')}
 function rect(x,yy,w,h,c){cmd.push(color(c)+' rg '+[x,yy,w,h].map(num).join(' ')+' re f')}
 function line(x1,y1,x2,y2,c=rule,width=.7){cmd.push(color(c)+' RG '+width+' w '+[x1,y1].map(num).join(' ')+' m '+[x2,y2].map(num).join(' ')+' l S')}
 function wrap(t,max=82){let out=[],row='';for(const word of ascii(t).split(/\s+/)){if(!word)continue;if(row&&(row+' '+word).length>max){out.push(row);row=word}else row+=(row?' ':'')+word}if(row)out.push(row);return out}
 function paragraph(t,size=10,c=muted,max=93){for(const v of wrap(t,max)){text(v,M,y,size,false,c);y-=size+4}}
 function fresh(){
  if(cmd.length)pages.push(cmd);
  cmd=[];rect(0,738,W,54,green);text('PLASS Body Diagnostics',M,759,19,true,[1,1,1]);text('FICTIONAL SIMULATION  |  Report #'+report.id,M,720,11,true,green);
  y=696;
 }
 function ensure(space){if(y-space<50)fresh()}
 function section(title){ensure(36);rect(M,y-15,R-M,25,pale);text(title,M+9,y-6,13,true,green);y-=34}
 function row(label,value){text(label,M+5,y,10,false);text(value,365,y,10,true);line(M+5,y-5,R-5,y-5);y-=17}

 const gaugeColors={blue:[.204,.498,.792],green:[.169,.612,.396],yellow:[.937,.749,.259],red:[.835,.298,.298],neutral:[.651,.702,.667]};
 function gaugePDF(label,value){
  const g=referenceGauge(label,value);if(!g)return;
  const width=(R-M)/g.bands.length;
  for(let i=0;i<g.bands.length;i++){
   const b=g.bands[i],x=M+i*width;
   rect(x+2,y-12,width-4,10,gaugeColors[b[0]]);
   if(i===g.active){
    const mid=x+width/2;
    cmd.push(color(ink)+' rg '+num(mid-5)+' '+num(y+8)+' m '+num(mid+5)+' '+num(y+8)+' l '+num(mid)+' '+num(y)+' l h f');
    line(x+2,y-14,x+width-2,y-14,ink,1.5);
   }
   text(b[1]+(i===g.active?' *':''),x+5,y-25,9,i===g.active,ink);
   text(b[2],x+5,y-37,9,i===g.active,ink);
  }
  text('* Selected category; bands are not to scale.',M,y-50,8,false,muted);y-=60;
 }

 fresh();
 text(report.kind+' #'+report.id,M,y,20,true);y-=25;
 paragraph('Created: '+report.date,10);
 paragraph('Educational fictional simulation only. No actual sensor or biological measurements were collected. This is not a medical diagnosis or a personal health risk estimate.',11,green,84);
 y-=6;section('Example body profile');
 const totalIn=Math.round(report.profile.m/.0254*10)/10,ft=Math.floor(totalIn/12),inch=totalIn-ft*12;
 row('Height',ft+' ft '+inch.toFixed(1)+' in / '+(report.profile.m*100).toFixed(1)+' cm');
 row('Weight',(report.profile.k/.45359237).toFixed(1)+' lb / '+report.profile.k.toFixed(1)+' kg');
 row('Calculated adult BMI',report.profile.bmi.toFixed(1));
 row('Adult BMI category',categories[band(report.profile.bmi)]);
 row('Module coverage',report.panels.length+' of '+modules.length);
 row('Module sample readings',String(report.panels.reduce((n,p)=>n+p.readings.length,0)));
 row('Organ demo signals',String(report.panels.reduce((n,p)=>n+(p.organs||[]).reduce((j,o)=>j+o.signals.length,0),0)));
 y-=8;paragraph('BMI is arithmetic and does not establish organ health. All sample readings and organ signals are generated fictional values; demo units have no clinical reference range.',10);
 y-=12;
 section('Educational report analysis');
 const stats=reportAnalysisStats(report);
 row('Below educational reference (blue)',String(stats.blue));
 row('Within educational reference (green)',String(stats.within));
 row('Above / borderline (yellow)',String(stats.yellow));
 row('High / lower band (red)',String(stats.red));
 row('No applicable comparison',String(stats.neutral));
 const countBands=[['blue',stats.blue],['green',stats.within],['yellow',stats.yellow],['red',stats.red]],total=countBands.reduce((n,v)=>n+v[1],0);let xpos=M;
 if(total){ensure(22);for(const [key,n] of countBands){const w=(R-M)*n/total;if(w)rect(xpos,y-10,w,10,gaugeColors[key]);xpos+=w;}y-=20;}
 paragraph('Colors show reference categories, not medical urgency or personal health. The colored bar counts only fictional readings with reference comparisons. Blood pressure components are counted separately; glucose assumes a fasting example.',10,muted,80);
 paragraph('Adult BMI reference (age 20+): 18.5 to less than 25 kg/m2. BMI compares weight to height and does not measure organ health or body composition.',10,muted,80);
 ensure(70);gaugePDF('BMI',report.profile.bmi);y-=12;
 const findings=reportHighlights(report),comparable=stats.within+stats.outside;
 ensure(105);section('Key findings in this example');
 paragraph(report.panels.length+' of '+modules.length+' body systems simulated; '+comparable+' generated module readings have a stated comparison reference. The findings are grouped by body system, not medical urgency.',10,muted,80);
 if(!findings.length){ensure(55);paragraph(comparable?'All comparable fictional numbers fit the stated references. This is not evidence that a person or any organ is healthy.':'This scan has no readings with applicable clinical comparisons.',10,ink,80);}
 for(const f of findings){
  const lines=[modules[f.module]+' | '+f.label+': '+f.value+' - '+f.status,f.analysis];
  ensure(lines.reduce((sum,t)=>sum+wrap(t,80).length*14,0)+10);
  paragraph(lines[0],10,ink,80);paragraph(lines[1],9,muted,80);y-=5;
 }
 y-=10;
 for(const panel of report.panels){
  const modEvents=report.events.filter(e=>e.module===panel.module),organRows=panel.organs||[];
  ensure(170);
  section(modules[panel.module]);
  const interpretation=moduleAnalysis(panel);
  const overview=['System interpretation: '+(interpretation.comparable?interpretation.outside+' outside reference; '+(interpretation.comparable-interpretation.outside)+' within reference; '+(panel.readings.length-interpretation.comparable)+' not comparable.':'No clinically comparable sample readings.')];
  if(interpretation.extra){overview.push(interpretation.extra.title+' | '+interpretation.extra.status+'. '+interpretation.extra.detail);}
  overview.push('What the sample shows: '+interpretation.observation,'What it cannot tell us: '+interpretation.limit,'Real-world assessment examples: '+interpretation.test);
  for(const field of overview){ensure(wrap(field,80).length*13+10);paragraph(field,9,ink,80);y-=4;}
  y-=5;
  for(let i=0;i<panel.readings.length;i++){
   const reading=panel.readings[i],a=readingAnalysis(panel,reading,i);
   const fields=['Reference: '+a.range,'What it means: '+a.meaning,'Analysis: '+a.analysis+(a.note?' '+a.note:'')];
   if(a.source)fields.push('Source: '+reportSources[a.source][0]);
   const count=fields.reduce((n,t)=>n+wrap(t,80).length,0);
   ensure(40+count*13+(referenceGauge(reading.label,reading.value)?60:0));
   text(reading.label+'  |  '+reading.value+' '+reading.unit,M,y,11,true,green);y-=15;
   text('Status: '+a.status,M,y,10,true);y-=15;
   gaugePDF(reading.label,reading.value);
   for(const field of fields)paragraph(field,9,muted,80);
   line(M,y,R,y);y-=9;
  }
  const context='About this system: '+moduleNotes[panel.module];
  ensure(14*wrap(context,80).length+12);paragraph(context,10,ink,80);y-=6;
  ensure(74);text('Organ / structure demo signals (no clinical range)',M+5,y,10,true,green);y-=15;
  paragraph('These fictional values illustrate organ functions; they cannot determine organ health.',9,muted,80);
  for(const entry of organRows){
   ensure(54);
   const organ=organs.find(o=>o[0]===entry.id);
   text(organ?.[2]||entry.id,M+5,y,10,true);y-=13;
   for(const sig of entry.signals){text(sig.label+': '+sig.value+' '+sig.unit,M+5,y,9,false,muted);y-=12}
   y-=6;
  }
  ensure(55);
  if(modEvents.length){
   for(const event of modEvents){
    const context=scenarioLimits[event.name]||'';
    ensure(35+wrap(context,80).length*13);
    text(event.name,M+5,y,10,true);y-=13;
    text((event.triggered?'Fictional event triggered':'Fictional event not triggered')+' | Game weight '+event.weight+'% (not clinical probability)',M+5,y,9,false,muted);y-=16;
    paragraph(context,9,muted,80);y-=5;
   }
  }else{paragraph('No spreadsheet event is defined. Sample signals only.',9);y-=1}
  y-=12;
 }
 function graph(module,key,x,top,w,h){
  const option=trendChoices(module).find(item=>item.key===key);if(!option)return;
  const points=report.trend.map(t=>({cycle:t.cycle,time:t.time,value:trendValue(t.panels.find(p=>p.module===module),key)})).filter(p=>Number.isFinite(p.value));
  if(!points.length)return;
  rect(x,top-h,w,h,pale);text(modules[module],x+10,top-16,10,true,green);
  const title=wrap(option.label+' ('+option.unit+')',43);
  title.slice(0,2).forEach((t,i)=>text(t,x+10,top-30-i*11,9,true));
  const vals=points.map(p=>p.value),min=Math.min(...vals),max=Math.max(...vals),pad=Math.max((max-min)*.15,Math.abs(max)*.015,.5),low=min-pad,high=max+pad;
  const left=x+41,right=x+w-11,bottom=top-h+33,upper=top-60,px=i=>left+(points.length===1?0:i/(points.length-1))*(right-left),py=v=>bottom+(v-low)/(high-low)*(upper-bottom);
  for(const frac of [0,.5,1]){const yy=bottom+frac*(upper-bottom);line(left,yy,right,yy);text(num(low+frac*(high-low)),x+6,yy-3,7,false,muted)}
  for(let i=1;i<points.length;i++)line(px(i-1),py(points[i-1].value),px(i),py(points[i].value),green,1.6);
  for(let i=0;i<points.length;i++)rect(px(i)-1,py(points[i].value)-1,2,2,green);
  text('#'+points[0].cycle,left,bottom-11,8,false,muted);
  if(points.length>1)text('#'+points.at(-1).cycle,right-17,bottom-11,8,false,muted);
  text(points.length+' samples | Latest: '+num(points.at(-1).value)+' '+option.unit,x+10,top-h+9,8.5,false,ink);
 }
 if(report.trend?.length){
  fresh();section('Saved monitoring trends');
  paragraph('Graphs show saved fictional sample values in sample order. Scales fit these sample values, not clinical reference ranges.',10);
  paragraph('Includes one overview signal per scanned module and the selected report signal if different.',10);
  const first=report.trend[0],last=report.trend.at(-1);
  paragraph('Sample range: #'+first.cycle+' - #'+last.cycle+' | '+new Date(first.time).toLocaleTimeString()+' - '+new Date(last.time).toLocaleTimeString(),10);
  y-=4;
  const configs=report.panels.map(p=>[p.module,'module:0']);
  if(report.panels.some(p=>p.module===selectedModule)&&selectedSignal!=='module:0'&&trendChoices(selectedModule).some(c=>c.key===selectedSignal))configs.unshift([selectedModule,selectedSignal]);
  for(let i=0;i<configs.length;i+=2){
   ensure(155);const top=y;for(let j=0;j<2&&i+j<configs.length;j++)graph(configs[i+j][0],configs[i+j][1],M+j*270,top,258,143);y-=155;
  }
 }else{ensure(40);paragraph('No monitoring trend history was saved with this scan. Event game weights are arbitrary and not medical probabilities.',10)}
 ensure(70);section('Educational reference sources');
 for(const item of Object.values(reportSources)){
  ensure(42);paragraph(item[0],10,ink,80);paragraph(item[1],9,muted,90);y-=5;
 }
 if(cmd.length)pages.push(cmd);
 return encodeDiagnosticPages(pages,W,H,M,muted);
}
function encodeDiagnosticPages(pages,W=612,H=792,M=42,muted=[.31,.42,.37]){
 const color=c=>c.map(n=>Number(n.toFixed(2))).join(' ');
 // Page objects, standard PDF fonts, and byte-accurate xref table for ASCII streams.
 const objects=[null,'<< /Type /Catalog /Pages 2 0 R >>',null,'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>'];
 const refs=[];
 pages.forEach((commands,index)=>{
  const pageId=objects.length,streamId=pageId+1;refs.push(pageId+' 0 R');
  const footer='BT /F1 9 Tf '+color(muted)+' rg '+M+' 29 Td (Simulation only - not a medical record | Michelle Abaya) Tj ET\nBT /F1 9 Tf '+color(muted)+' rg 515 29 Td ('+(index+1)+' / '+pages.length+') Tj ET';
  const stream=commands.join('\n')+'\n'+footer+'\n';
  objects.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+W+' '+H+'] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents '+streamId+' 0 R >>');
  objects.push('<< /Length '+stream.length+' >>\nstream\n'+stream+'endstream');
 });
 objects[2]='<< /Type /Pages /Kids ['+refs.join(' ')+'] /Count '+refs.length+' >>';
 let pdf='%PDF-1.4\n',offsets=[0];
 for(let i=1;i<objects.length;i++){offsets[i]=pdf.length;pdf+=i+' 0 obj\n'+objects[i]+'\nendobj\n'}
 const xref=pdf.length;pdf+='xref\n0 '+objects.length+'\n0000000000 65535 f \n';
 for(let i=1;i<objects.length;i++)pdf+=String(offsets[i]).padStart(10,'0')+' 00000 n \n';
 pdf+='trailer\n<< /Size '+objects.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n';
 return new Uint8Array(Array.from(pdf,c=>c.charCodeAt(0)));
}
function downloadDiagnosticPDF(){
 if(!activeReport)return;
 const status=document.getElementById('pdfStatus');
 try{
  const bytes=createDiagnosticPDF(activeReport,trendReportModule,trendReportSignal),blob=new Blob([bytes],{type:'application/pdf'});
  const url=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=url;a.download='PLASS-Body-Diagnostics-Fictional-Report-'+activeReport.id+'.pdf';document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
  if(status)status.textContent='PDF created locally. Check your browser downloads.';
 }catch(e){if(status)status.textContent='PDF could not be created. Please try again.';console.error(e)}
}

// Compact comparison summary. The individual reports retain organ-level and trend detail.
function createComparisonPDF(a,b){
 if(!a||!b||a.id===b.id)throw Error('Choose two different saved reports.');
 const data=comparisonAnalysisData(a,b),W=612,H=792,M=42,R=570,ink=[.13,.22,.19],muted=[.31,.42,.37],green=[.20,.34,.29],pale=[.93,.96,.94];
 const colors={blue:[.204,.498,.792],green:[.169,.612,.396],yellow:[.937,.749,.259],red:[.835,.298,.298],neutral:[.651,.702,.667]};
 const num=n=>Number(n.toFixed(2)).toString(),color=c=>c.map(num).join(' ');
 const ascii=v=>String(v??'').replace(/°/g,' deg').replace(/≥/g,'>=').replace(/≤/g,'<=').replace(/[–—−]/g,'-').replace(/→/g,' to ').replace(/·/g,' / ').replace(/[^\x20-\x7e]/g,' ');
 const esc=v=>ascii(v).replace(/([\\()])/g,'\\$1');
 let pages=[],cmd=[],y=0;
 function txt(t,x,z,size=10,bold=false,c=ink){cmd.push('BT /'+(bold?'F2':'F1')+' '+size+' Tf '+color(c)+' rg '+num(x)+' '+num(z)+' Td ('+esc(t)+') Tj ET')}
 function rect(x,z,w,h,c){cmd.push(color(c)+' rg '+[x,z,w,h].map(num).join(' ')+' re f')}
 function stroke(x,z,w,h){cmd.push(color(ink)+' RG 1 w '+[x,z,w,h].map(num).join(' ')+' re S')}
 function wrap(t,max=80){const result=[];let row='';for(const word of ascii(t).split(/\s+/)){if(!word)continue;if(row&&(row+' '+word).length>max){result.push(row);row=word}else row+=(row?' ':'')+word}if(row)result.push(row);return result}
 function newPage(){if(cmd.length)pages.push(cmd);cmd=[];rect(0,738,W,54,green);txt('PLASS Body Diagnostics',M,759,19,true,[1,1,1]);txt('FICTIONAL COMPARISON  |  A #'+a.id+'  /  B #'+b.id,M,720,11,true,green);y=696}
 function ensure(n){if(y-n<52)newPage()}
 function para(t,size=10,c=muted){const lines=wrap(t,80);ensure(lines.length*(size+4)+7);for(const line of lines){txt(line,M,y,size,false,c);y-=size+4}}
 function heading(t){ensure(64);rect(M,y-15,R-M,25,pale);txt(t,M+9,y-6,13,true,green);y-=34}
 function mini(g,x,z,w){const width=w/g.bands.length;for(let i=0;i<g.bands.length;i++){rect(x+i*width,z,width-3,8,colors[g.bands[i][0]]);if(i===g.active)stroke(x+i*width-1,z-1,width-1,10)}}
 function pairRow(p){
  ensure(82);txt(p.label,M,y,11,true);y-=16;
  txt('A: '+p.a+' '+p.unit,M,y,10,true);txt('B: '+p.b+' '+p.unit,M+270,y,10,true);y-=13;
  mini(p.ga,M,y-7,235);mini(p.gb,M+270,y-7,235);y-=19;
  txt(p.statusA,M,y,9,false);txt(p.statusB,M+270,y,9,false);y-=14;
  txt('B - A: '+p.delta+' '+p.unit+' | '+p.transition,M,y,9,true,green);y-=18;
 }
 newPage();heading('Comparison analysis');
 para('A: '+a.kind+' #'+a.id+' | '+a.date,10,ink);para('B: '+b.kind+' #'+b.id+' | '+b.date,10,ink);
 para('This comparison uses two fictional snapshots. A to B is the selected direction, not necessarily chronological. No biological measurements were collected. Changes do not indicate health improvement, deterioration, or medical diagnoses.',10,green);
 heading('Comparison coverage');
 para(data.shared.length+' shared modules; '+(data.union.length-data.shared.length)+' included in just one report.',10,ink);
 para(data.comparable.length+' shared reference readings; '+data.changed.length+' changed reference bands; '+data.unchanged+' remained in their band; '+data.unclassified+' shared readings have no applicable band.',10,ink);
 para('Band transitions: '+data.into+' outside to within; '+data.out+' within to outside; '+data.different+' other band changes.',10,ink);
 para(data.sameProfile?'Both reports use the same example body profile.':'The example height or weight differs between reports.',10);
 para('Calculated BMI: A '+a.profile.bmi.toFixed(1)+' ('+categories[band(a.profile.bmi)]+'); B '+b.profile.bmi.toFixed(1)+' ('+categories[band(b.profile.bmi)]+'); B - A '+diffNumber(a.profile.bmi,b.profile.bmi,1)+'. The fictional module readings are independently generated.',10);
 heading('Reference band changes');
 if(!data.changed.length)para(data.comparable.length?'No shared comparable readings changed bands. This does not indicate stable health.':'No shared readings have reference comparisons.',10,ink);
 else for(const entry of data.changed){ensure(95);txt(modules[entry.module],M,y,9,true,green);y-=13;pairRow(entry)}
 for(const i of data.union){
  const left=a.panels.find(v=>v.module===i),right=b.panels.find(v=>v.module===i);
  heading(modules[i]);
  if(!left||!right){para('Not comparable: included only in report '+(left?'A':'B')+'.');continue;}
  const group=data.modulePairs.find(x=>x.module===i);
  const bp=comparePairContext(left,right);
  if(bp){para('Combined blood pressure pair: A '+bp.a+' ('+bp.aStatus+'); B '+bp.b+' ('+bp.bStatus+'). '+(bp.changed?'The example pair changed category.':'The example pair stayed in the same category.')+' The grouped pair is separate from the component counts.',10,ink);}
  if(group.reference.length){for(const entry of group.reference)pairRow(entry)}
  else para('No shared readings have applicable reference categories.',10);
  const context=group.all.filter(x=>!x.reference);
  if(context.length){
   ensure(42);txt('Other shared example readings (numeric differences only)',M,y,10,true,green);y-=17;
   for(const entry of context)para(entry.label+': A '+entry.a+' '+entry.unit+'; B '+entry.b+' '+entry.unit+'; B - A '+entry.delta+' '+entry.unit+'.',9);
  }
 }
 heading('Scope of this summary');
 para('This PDF includes shared module readings and reference-band comparisons. For organ signals, fictional game events, and saved trend charts, use each original full report or the in-app comparison.',10);
 para('Reference category definitions are provided in the individual reports. The color indicators identify categories only, not medical urgency.',10);
 if(cmd.length)pages.push(cmd);
 return encodeDiagnosticPages(pages,W,H,M,muted);
}
function downloadComparisonPDF(){
 const status=document.getElementById('comparisonPdfStatus');
 try{
  const a=reports.find(r=>r.id===compareA),b=reports.find(r=>r.id===compareB);
  const bytes=createComparisonPDF(a,b),blob=new Blob([bytes],{type:'application/pdf'}),url=URL.createObjectURL(blob),link=document.createElement('a');
  link.href=url;link.download='PLASS-Body-Diagnostics-Comparison-A'+a.id+'-B'+b.id+'.pdf';
  document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
  if(status)status.textContent='Comparison PDF created locally. Check your browser downloads.';
 }catch(e){if(status)status.textContent='Comparison PDF could not be created. Please choose two reports and try again.';console.error(e)}
}
