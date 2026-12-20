'use strict';
// Configuration transcribed from the seven existing project spreadsheet tabs.
// No personal measurements are sent to the spreadsheet or any remote service.
const names=['Master smartwatch','Headband','Left shoulder','Right shoulder','Left arm','Right arm','Waist strap','Left knee','Right knee','Left ankle','Right ankle'];
const modules=['Cardiovascular','Metabolic','Musculoskeletal','Respiratory','Neurological','Digestive','Urinary','Endocrine','Immune','Lymphatic','Integumentary','Reproductive'];
// Synthetic sample panels are independent of BMI and never represent the user.
// Ranges below are simulation generator settings, not clinical reference intervals.
const modulePanels=[
 {focus:'Heart and circulation',readings:[['Heart rate','bpm',64,96,0],['Systolic blood pressure','mmHg',105,135,0],['Diastolic blood pressure','mmHg',62,85,0],['Pulse waveform amplitude','demo units',40,85,0]]},
 {focus:'Energy and metabolism',readings:[['Sample glucose','mg/dL',82,130,0],['Sample total cholesterol','mg/dL',150,220,0],['Sample triglycerides','mg/dL',70,160,0],['Energy signal','demo units',40,90,0]]},
 {focus:'Muscles, joints and movement',readings:[['Left knee flexion','°',100,135,0],['Right knee flexion','°',100,135,0],['Grip force','kgf',18,36,1],['Balance signal','demo units',45,90,0]]},
 {focus:'Lungs and breathing',readings:[['Breathing rate','breaths/min',12,22,0],['Oxygen saturation sample','%',95,100,0],['Breath volume sample','mL',350,650,0],['Breathing rhythm','demo units',40,90,0]]},
 {focus:'Brain and nerve signals',readings:[['Reaction time','ms',220,380,0],['Signal amplitude','demo units',30,80,0],['Coordination signal','demo units',45,90,0],['Left/right response difference','ms',5,45,0]]},
 {focus:'Stomach and intestines',readings:[['Bowel sound events','events/min',3,18,0],['Motility signal','demo units',30,90,0],['Gastric rhythm','demo units',40,95,0],['Hydration signal','demo units',35,85,0]]},
 {focus:'Kidneys and urinary tract',readings:[['Filtration demo','demo units',30,85,0],['Urinary flow demo','demo units',25,90,0],['Fluid balance demo','demo units',40,95,0],['Bladder signal demo','demo units',20,75,0]]},
 {focus:'Hormone signaling and glands',readings:[['Thyroid signal demo','demo units',25,85,0],['Insulin signal demo','demo units',30,90,0],['Adrenal signal demo','demo units',20,80,0],['Hormone rhythm demo','demo units',35,95,0]]},
 {focus:'Immune response and defense',readings:[['Immune cell activity demo','demo units',25,80,0],['Antibody signal demo','demo units',20,90,0],['Inflammation signal demo','demo units',15,75,0],['Defense response demo','demo units',30,95,0]]},
 {focus:'Lymph vessels and nodes',readings:[['Lymph flow demo','demo units',25,80,0],['Node signal demo','demo units',20,85,0],['Tissue fluid demo','demo units',30,90,0],['Drainage rhythm demo','demo units',35,95,0]]},
 {focus:'Skin and surface monitoring',readings:[['Surface temperature example','°C',30,35,1],['Skin moisture demo','demo units',20,85,0],['Skin conductance demo','demo units',15,80,0],['Surface signal demo','demo units',35,95,0]]},
 {focus:'Reproductive system demonstration',readings:[['Hormone signaling demo','demo units',20,90,0],['Pelvic circulation demo','demo units',30,85,0],['Tissue response demo','demo units',25,80,0],['Rhythm signal demo','demo units',35,95,0]]}
];
// Broad schematic scan regions, not a map of actual organ locations.
const regionMap=[
 {name:'Chest',x:160,y:95,rx:21,ry:22},
 {name:'Torso',x:160,y:118,rx:24,ry:34},
 {name:'Arms and legs',x:160,y:192,rx:38,ry:74},
 {name:'Chest',x:160,y:85,rx:29,ry:26},
 {name:'Head',x:160,y:32,rx:24,ry:25},
 {name:'Abdomen',x:160,y:130,rx:25,ry:23},
 {name:'Lower torso',x:160,y:143,rx:23,ry:19},
 {name:'Neck and torso',x:160,y:86,rx:22,ry:36},
 {name:'Torso',x:160,y:106,rx:29,ry:42},
 {name:'Shoulders and torso',x:160,y:92,rx:44,ry:36},
 {name:'Body surface',x:160,y:145,rx:63,ry:116},
 {name:'Pelvic region',x:160,y:154,rx:23,ry:18}
];
function scanStageMarkup(indices){
 return '<ol class="scan-stages" id="scanStages">'+indices.map(i=>'<li id="stage-'+i+'"><span class="stage-dot"></span><span>'+modules[i]+'</span><small id="stageText-'+i+'">Waiting</small></li>').join('')+'</ol>';
}
function updateScanStage(indices,position){
 const i=indices[position],r=regionMap[i],highlight=$('regionHighlight');
 if(highlight){for(const [key,value] of Object.entries({cx:r.x,cy:r.y,rx:r.rx,ry:r.ry}))highlight.setAttribute(key,String(value));highlight.style.opacity='1'}
 $('regionLabel').textContent=r.name+' · illustrated scan region';
 $('scanStatus').textContent='Simulating '+modules[i]+' ('+(position+1)+'/'+indices.length+')';
 indices.forEach((id,j)=>{const stage=$('stage-'+id),label=$('stageText-'+id);if(stage)stage.className=j<position?'done':j===position?'active':'';if(label)label.textContent=j<position?'Done':j===position?'Scanning':'Waiting'});
}
// Educational organ and structure catalog; all demo signal values are synthetic.
const organs=[
 ['heart',0,'Heart','Chest','Pumps blood through the circulatory system.','Contraction signal','Rhythm signal'],
 ['arteries',0,'Arteries','Throughout body','Carry blood away from the heart.','Flow signal','Wall motion signal'],
 ['veins',0,'Veins','Throughout body','Return blood toward the heart.','Return flow signal','Valve motion signal'],
 ['liver',1,'Liver','Upper abdomen','Processes nutrients and produces bile.','Nutrient processing demo','Bile signal demo'],
 ['pancreas',1,'Pancreas','Upper abdomen','Produces digestive enzymes and hormones involved in glucose regulation.','Enzyme signal demo','Hormone release demo'],
 ['muscles',2,'Skeletal muscles','Arms and legs','Contract to move the skeleton.','Contraction demo','Coordination demo'],
 ['bones',2,'Bones','Throughout body','Support the body and protect organs.','Structure signal demo','Load signal demo'],
 ['joints',2,'Joints','Throughout body','Connect bones and allow movement.','Mobility demo','Movement signal demo'],
 ['lungs',3,'Lungs','Chest','Exchange oxygen and carbon dioxide.','Expansion demo','Airflow demo'],
 ['diaphragm',3,'Diaphragm','Lower chest','A muscle that helps move air into and out of the lungs.','Movement demo','Rhythm demo'],
 ['brain',4,'Brain','Head','Processes information and coordinates many body functions.','Response signal demo','Activity signal demo'],
 ['spinal-cord',4,'Spinal cord','Back','Carries signals between the brain and much of the body.','Transmission demo','Response demo'],
 ['nerves',4,'Peripheral nerves','Throughout body','Carry signals between body tissues and the central nervous system.','Signal timing demo','Response demo'],
 ['stomach',5,'Stomach','Upper abdomen','Mixes food with digestive juices.','Mixing signal demo','Motility demo'],
 ['small-intestine',5,'Small intestine','Abdomen','Digests food and absorbs many nutrients.','Movement demo','Absorption signal demo'],
 ['large-intestine',5,'Large intestine','Abdomen','Absorbs water and helps form stool.','Movement demo','Fluid signal demo'],
 ['gallbladder',5,'Gallbladder','Upper abdomen','Stores and releases bile.','Storage signal demo','Release signal demo'],
 ['kidneys',6,'Kidneys','Lower back','Filter blood and help regulate fluid balance.','Filtration demo','Fluid balance demo'],
 ['bladder',6,'Urinary bladder','Pelvis','Stores urine before it leaves the body.','Storage signal demo','Flow demo'],
 ['thyroid',7,'Thyroid gland','Neck','Produces hormones involved in regulating metabolism.','Hormone signal demo','Release rhythm demo'],
 ['adrenal',7,'Adrenal glands','Above kidneys','Produce hormones involved in stress response and other functions.','Hormone signal demo','Rhythm demo'],
 ['pituitary',7,'Pituitary gland','Head','Releases hormones that regulate several body processes.','Release signal demo','Rhythm demo'],
 ['spleen',8,'Spleen','Upper abdomen','Filters blood and supports immune function.','Filtering demo','Defense signal demo'],
 ['thymus',8,'Thymus','Upper chest','Supports development of certain immune cells.','Cell activity demo','Defense signal demo'],
 ['marrow',8,'Bone marrow','Inside bones','Produces blood cells, including immune cells.','Cell production demo','Activity signal demo'],
 ['lymph-nodes',9,'Lymph nodes','Throughout body','Filter lymph and support immune responses.','Filtering demo','Flow signal demo'],
 ['lymph-vessels',9,'Lymphatic vessels','Throughout body','Transport lymph through the body.','Flow demo','Drainage signal demo'],
 ['skin',10,'Skin','Body surface','Forms a protective barrier and helps regulate body temperature.','Surface signal demo','Barrier signal demo'],
 ['sweat-glands',10,'Sweat glands','Skin','Produce sweat, which helps cool the body.','Secretion demo','Surface signal demo'],
 ['ovaries',11,'Ovaries','Pelvis','Produce egg cells and reproductive hormones.','Hormone signal demo','Rhythm signal demo'],
 ['uterus',11,'Uterus','Pelvis','A muscular organ that can support pregnancy.','Tissue signal demo','Motion signal demo'],
 ['testes',11,'Testes','Scrotum','Produce sperm cells and reproductive hormones.','Hormone signal demo','Tissue signal demo'],
 ['prostate',11,'Prostate','Pelvis','Produces fluid that contributes to semen.','Secretion demo','Tissue signal demo']
];
let organFilter='all',organQuery='',selectedOrgan=null,organReportId=null,organReturn='Organ Library';
function organSamples(module){
 return organs.filter(o=>o[1]===module).map(o=>({id:o[0],signals:[o[5],o[6]].map(label=>({label,value:(20+Math.random()*70).toFixed(0),unit:'demo units'}))}));
}
function organLinks(module,reportId=null){
 return '<div class="organ-links">'+organs.filter(o=>o[1]===module).map(o=>'<button class="secondary organ-link" onclick="openOrgan(\''+o[0]+'\','+(reportId===null?'null':reportId)+')">'+o[2]+'</button>').join('')+'</div>';
}
function organLibrary(){
 return notice+'<p>Explore '+organs.length+' organs and structures across '+modules.length+' modules. The catalog describes body structures, not your personal anatomy. Reproductive profiles are examples and do not assume which organs you have.</p><label>Filter by module<select id="organFilter" onchange="filterOrgans()"><option value="all">All modules</option>'+modules.map((m,i)=>'<option value="'+i+'" '+(String(i)===organFilter?'selected':'')+'>'+m+'</option>').join('')+'</select></label><label>Search organs and structures<input id="organSearch" type="search" value="'+escapeHtml(organQuery)+'" placeholder="Search e.g. heart, liver, brain" oninput="filterOrgans()"></label><div id="organResults">'+organResults()+'</div>';
}
function organResults(){
 const q=organQuery.trim().toLowerCase();
 const list=organs.filter(o=>(organFilter==='all'||o[1]===Number(organFilter))&&(!q||[o[2],o[3],modules[o[1]]].join(' ').toLowerCase().includes(q)));
 return '<p class="muted">'+list.length+' matching profiles</p>'+list.map(o=>'<button class="organ-card secondary" onclick="openOrgan(\''+o[0]+'\')"><strong>'+o[2]+'</strong><span>'+modules[o[1]]+' · '+o[3]+'</span></button>').join('')+(list.length?'':'<p>No matching organs or structures.</p>');
}
function filterOrgans(){organFilter=$('organFilter').value;organQuery=$('organSearch').value;$('organResults').innerHTML=organResults()}
function openOrgan(id,reportId=null){
 const organ=organs.find(o=>o[0]===id);if(!organ)return;
 selectedOrgan=organ;organReportId=reportId;organReturn=currentPage==='Reports'?'Reports':currentPage==='Diagnostics'?'Diagnostics':'Organ Library';
 show('Organ Profile');window.scrollTo(0,0);
}
function organProfile(){
 if(!selectedOrgan)return organLibrary();
 const o=selectedOrgan,m=o[1];
 const report=organReportId===null?reports.find(r=>r.panels.some(p=>p.module===m)):reports.find(r=>r.id===organReportId);
 const panel=report?.panels.find(p=>p.module===m),sample=panel?.organs?.find(v=>v.id===o[0]);
 return notice+'<button class="secondary" onclick="show(organReturn)">‹ Back</button><h2>'+o[2]+'</h2><p class="muted">'+modules[m]+' · '+o[3]+'</p><h3>Function</h3><p>'+o[4]+'</p><div class="scan-result"><h3>Organ demo signals</h3>'+(sample?'<p class="sample-label">Saved fictional sample · report #'+report.id+'</p><dl class="reading-grid">'+sample.signals.map(v=>'<div><dt>'+v.label+'</dt><dd>'+v.value+' <small>'+v.unit+'</small></dd></div>').join('')+'</dl><p class="muted">These fictional signal names illustrate aspects of this organ’s function. The values are arbitrary, have no clinical reference range, and cannot establish whether the organ is healthy.</p>':'<p>No saved fictional sample for this organ yet. Run its module to generate one.</p>')+'</div>'+(panel?'<div class="scan-result"><h3>Related module context</h3><p class="muted">These are shared '+modules[m]+' module readings, not measurements of this individual organ.</p>'+panelMarkup(panel,true)+'</div>':'')+'<button class="wide" onclick="selectModule('+m+')" '+(!ready()?'disabled':'')+'>Simulate '+modules[m]+' module</button>'+prerequisites()+'<button class="wide secondary" onclick="show(\'Organ Library\')">Browse organ library</button>';
}
function samplePanels(indices=modules.map((_,i)=>i)){
 return indices.map(i=>({module:i,organs:organSamples(i),readings:modulePanels[i].readings.map(([label,unit,min,max,dp])=>({label,unit,value:(min+Math.random()*(max-min)).toFixed(dp)}))}));
}
// Educational references for adult examples, never inferred from a user's profile.
const reportSources={
 vital:['MedlinePlus — Vital signs','https://medlineplus.gov/ency/article/002341.htm'],
 bp:['American Heart Association — Blood pressure readings','https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings'],
 glucose:['MedlinePlus — Blood sugar test','https://medlineplus.gov/ency/article/003482.htm'],
 diabetes:['CDC — Diabetes testing','https://www.cdc.gov/diabetes/diabetes-testing/index.html'],
 lipid:['MedlinePlus — Cholesterol levels','https://medlineplus.gov/cholesterollevelswhatyouneedtoknow.html'],
 cholesterol:['NHLBI — Total cholesterol categories','https://www.nhlbi.nih.gov/files/docs/guidelines/atglance.pdf'],
 oxygen:['MedlinePlus — Pulse oximetry','https://medlineplus.gov/lab-tests/pulse-oximetry/'],
 bmi:['CDC — Adult BMI categories','https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html'],
 ecg:['MedlinePlus — Electrocardiogram','https://medlineplus.gov/lab-tests/electrocardiogram/'],
 liver:['MedlinePlus — Liver function tests','https://medlineplus.gov/lab-tests/liver-function-tests/'],
 lung:['MedlinePlus — Lung function tests','https://medlineplus.gov/lab-tests/lung-function-tests/'],
 neuro:['MedlinePlus — Neurological exam','https://medlineplus.gov/lab-tests/neurological-exam/'],
 kidney:['NIDDK — Kidney tests and diagnosis','https://www.niddk.nih.gov/health-information/kidney-disease/chronic-kidney-disease-ckd/tests-diagnosis'],
 thyroid:['MedlinePlus — TSH test','https://medlineplus.gov/lab-tests/tsh-thyroid-stimulating-hormone-test/'],
 cbc:['MedlinePlus — Complete blood count','https://medlineplus.gov/lab-tests/complete-blood-count-cbc/'],
 crp:['MedlinePlus — C-reactive protein test','https://medlineplus.gov/lab-tests/c-reactive-protein-crp-test/'],
 fsh:['MedlinePlus — FSH test','https://medlineplus.gov/lab-tests/follicle-stimulating-hormone-fsh-levels-test/']
};
// Bounds and interpretations are intentionally separate from sample generator settings.
const referenceReadings={
 'Heart rate':{range:'60–100 bpm (resting adult)',source:'vital',meaning:'Heartbeats per minute; reflects how quickly the heart pumps blood.',classify:v=>v<60?'Below range':v>100?'Above range':'Within range',note:'Activity, fitness, stress and some medicines can affect a measured pulse. A real pulse measurement is needed.'},
 'Systolic blood pressure':{range:'90 to less than 120 mmHg (resting adult, upper number)',source:'bp',meaning:'Arterial pressure while the heart contracts.',classify:v=>v<90?'Below range':v<120?'Within range':v<130?'Elevated':v<140?'High range':'High range',note:'Interpret the upper and lower numbers together. A real reading can vary with activity, stress and measurement technique; repeat measurements are needed.'},
 'Diastolic blood pressure':{range:'60 to less than 80 mmHg (resting adult, lower number)',source:'bp',meaning:'Arterial pressure between heartbeats.',classify:v=>v<60?'Below range':v<80?'Within range':'High range',note:'The complete blood pressure pair matters, not this component alone. A real measurement with an appropriate cuff is needed.'},
 'Sample glucose':{range:'70–99 mg/dL (if fasting)',source:'glucose',meaning:'Blood sugar supplies energy; insulin helps regulate its concentration.',classify:v=>v<70?'Below fasting range':v<100?'Within fasting range':v<126?'Elevated fasting example':'High fasting example',note:'This comparison assumes a fasting laboratory example. Meals, illness and medicines can change glucose; a real result needs proper testing and clinical interpretation.',explain:v=>v>=126?'If this were a confirmed fasting laboratory result, it would meet the diabetes screening threshold.':v>=100?'If this were a fasting laboratory result, it would fall in the prediabetes screening range.':v<70?'If fasting, the number is below the usual reference interval.':'If fasting, the number is within the usual reference interval.'},
 'Sample total cholesterol':{range:'Less than 200 mg/dL (desirable for adults age 20+)',source:'cholesterol',meaning:'The combined amount of cholesterol carried in the blood.',classify:v=>v<200?'Within desirable range':v<240?'Borderline high':'High range',note:'A full lipid panel, including LDL and HDL, and other clinical factors are needed to assess cardiovascular risk.'},
 'Sample triglycerides':{range:'Less than 150 mg/dL (adult desirable level)',source:'lipid',meaning:'Triglycerides are fats in the blood used to store and transport energy.',classify:v=>v<150?'Within desirable range':v<200?'Borderline high':'High range',note:'Meals, metabolism and other factors affect real triglyceride measurements. A lipid test is needed.'},
 'Breathing rate':{range:'12–18 breaths/min (resting adult)',source:'vital',meaning:'Number of breaths in one minute.',classify:v=>v<12?'Below range':v>18?'Above range':'Within range',note:'Activity, fever, anxiety and respiratory conditions can affect breathing rate. It must be measured at rest.'},
 'Oxygen saturation sample':{range:'95–100% (typical)',source:'oxygen',meaning:'An estimate of the percentage of oxygen-carrying hemoglobin with oxygen attached.',classify:v=>v<=92?'Lower oxygen example':v<95?'Below range':v>100?'Invalid example':'Within range',note:'Altitude, lung conditions and limitations of pulse oximeters can affect real results. An actual measurement and context are needed.'}
};

// Equal-size CATEGORY bands intentionally do not depict a linear measurement scale.
// Marker selection follows the actual numeric cutoffs, including exact boundaries.
const referenceBands={
 'Heart rate':[
  ['blue','Below','<60',v=>v<60],['green','Typical','60–100',v=>v>=60&&v<=100],['yellow','Above','>100',v=>v>100]],
 'Systolic blood pressure':[
  ['blue','Below','<90',v=>v<90],['green','Typical','90–<120',v=>v>=90&&v<120],['yellow','Elevated','120–<130',v=>v>=120&&v<130],['red','High','≥130',v=>v>=130]],
 'Diastolic blood pressure':[
  ['blue','Below','<60',v=>v<60],['green','Typical','60–<80',v=>v>=60&&v<80],['red','High','≥80',v=>v>=80]],
 'Sample glucose':[
  ['blue','Below','<70',v=>v<70],['green','Typical','70–<100',v=>v>=70&&v<100],['yellow','Elevated','100–<126',v=>v>=100&&v<126],['red','High','≥126',v=>v>=126]],
 'Sample total cholesterol':[
  ['green','Desirable','<200',v=>v<200],['yellow','Borderline','200–<240',v=>v>=200&&v<240],['red','High','≥240',v=>v>=240]],
 'Sample triglycerides':[
  ['green','Desirable','<150',v=>v<150],['yellow','Borderline','150–<200',v=>v>=150&&v<200],['red','High','≥200',v=>v>=200]],
 'Breathing rate':[
  ['blue','Below','<12',v=>v<12],['green','Typical','12–18',v=>v>=12&&v<=18],['yellow','Above','>18',v=>v>18]],
 'Oxygen saturation sample':[
  ['red','Lower','≤92',v=>v<=92],['blue','Below','>92–<95',v=>v>92&&v<95],['green','Typical','95–100',v=>v>=95&&v<=100]],
 'BMI':[
  ['blue','Underweight','<18.5',v=>v<18.5],['green','Reference','18.5–<25',v=>v>=18.5&&v<25],['yellow','Overweight','25–<30',v=>v>=25&&v<30],['red','Obesity','≥30',v=>v>=30]]
};
function referenceGauge(label,value){
 const bands=referenceBands[label],n=Number(value);
 if(!bands||!Number.isFinite(n)||n<0)return null;
 const active=bands.findIndex(b=>b[3](n));
 return active<0?null:{bands,active,color:bands[active][0],label:bands[active][1]};
}
function gaugeMarkup(label,value,unit,displayValue=value){
 const g=referenceGauge(label,value);
 if(!g)return '';
 const spoken=g.bands.map((b,i)=>b[1]+' '+b[2]+(i===g.active?' (selected)':'')).join('; ');
 return '<div class="reference-gauge" role="img" aria-label="'+escapeHtml(label+': '+displayValue+' '+unit+'. '+spoken+'. Category bands not to scale.')+'"><div class="gauge-caption"><span>Reference category</span><strong>'+escapeHtml(displayValue)+' '+escapeHtml(unit)+'</strong></div><div class="gauge-bands" style="--bands:'+g.bands.length+'" aria-hidden="true">'+g.bands.map((b,i)=>'<div class="gauge-cell '+b[0]+(i===g.active?' selected':'')+'"><div class="gauge-track">'+(i===g.active?'<span class="gauge-marker"></span>':'')+'</div><span class="gauge-name">'+escapeHtml(b[1])+'</span><span class="gauge-threshold">'+escapeHtml(b[2])+'</span></div>').join('')+'</div><small class="gauge-foot">Marker indicates the category · bands are not to scale.</small></div>';
}
function gaugeColorFor(row){return referenceGauge(row.label,row.value)?.color||'neutral'}

const conceptDescriptions=[
 ['Heartbeats.','Arterial pressure during a heartbeat.','Arterial pressure between heartbeats.','Illustrates the strength of a pulse-shaped signal; it is not a measure of circulation or blood pressure.'],
 ['Blood sugar.','Total cholesterol.','Blood fats.','Illustrates energy-related activity, not calories, metabolism or a measured biological process.'],
 ['The angle through which the left knee bends; measurement position and technique matter.','The angle through which the right knee bends; range depends on measurement position and individual mobility.','Illustrates hand squeezing strength; age, hand, body size and testing method affect real readings.','Illustrates postural stability; it is not a validated balance test.'],
 ['Number of breaths.','Blood oxygen estimate.','Illustrates the air moved in one breath; body size, rest or activity and test method affect true volumes.','Illustrates regularity of breathing; the value is not a clinical rhythm measurement.'],
 ['Time between a stimulus and a response; results depend on device, task and testing conditions.','Illustrates the size of a nerve-like signal, not measured nerve activity.','Illustrates how movements might be coordinated, not an examination of coordination.','Illustrates the time difference between responses on two sides; no validated test protocol is specified.'],
 ['Illustrates sounds produced as contents move through intestines; a count alone does not establish digestive health.','Illustrates movement of contents through the digestive tract.','Illustrates recurring stomach activity; not an electrical recording.','Illustrates water-balance concepts; not a hydration measurement.'],
 ['Illustrates how kidneys filter blood, not eGFR or kidney function.','Illustrates urine movement, not measured flow rate.','Illustrates how the body regulates water, not measured fluid balance.','Illustrates bladder activity, not urine volume or pressure.'],
 ['Illustrates thyroid hormone regulation, not TSH or thyroid hormone levels.','Illustrates insulin regulation, not a blood insulin test.','Illustrates adrenal hormone activity, not measured cortisol.','Illustrates hormone changes over time, not a clinical endocrine test.'],
 ['Illustrates immune-cell activity, not a blood cell count.','Illustrates antibody responses, not an antibody test.','Illustrates inflammation concepts, not CRP or other measured markers.','Illustrates immune defenses, not immune competence.'],
 ['Illustrates the movement of lymph, not measured lymph flow.','Illustrates lymph-node activity, not node size or pathology.','Illustrates fluid around tissues, not a test for swelling.','Illustrates lymph drainage patterns, not measured drainage.'],
 ['Illustrates skin temperature; surface temperature is not core body temperature and varies by site and environment.','Illustrates skin moisture, not a validated hydration or skin-barrier test.','Illustrates electrical properties of the skin, not a medical conductance measurement.','Illustrates a synthetic surface signal, not a skin examination.'],
 ['Illustrates reproductive hormone signaling, not a laboratory hormone result.','Illustrates blood movement in the pelvic region, not measured circulation.','Illustrates tissue response, not imaging or a tissue examination.','Illustrates recurring reproductive signals, not a cycle, fertility or health assessment.']
];

// Interpretation of synthetic values for education only; no estimate of personal health.
function exampleBP(s,d){
 if(!Number.isFinite(s)||!Number.isFinite(d)||s<=0||d<=0||s<=d)return {category:'Example pair not interpretable',detail:'Systolic pressure should exceed diastolic pressure in a valid paired reading.',color:'neutral'};
 const low=s<90||d<60;
 let category,color;
 if(s>180||d>120){category='Severe high-pressure example range';color='red'}
 else if(s>=140||d>=90){category='Stage 2 high-pressure example range';color='red'}
 else if(s>=130||d>=80){category='Stage 1 high-pressure example range';color='red'}
 else if(s>=120){category='Elevated pressure example range';color='yellow'}
 else if(low){category='Below common resting reference';color='blue'}
 else{category='Typical resting example range';color='green'}
 const detail=(s>=130||d>=80?'The higher category of the two components determines the high-pressure category.':s>=120?'The upper number is elevated while the lower number is below the high-pressure cutoff.':low?'At least one component is below the usual resting reference.':'Both numbers fit the common resting reference.')+(low&&(s>=120||d>=80)?' One component is also below the usual resting reference; the pair needs context.':'')+' No real pressure was measured; a clinical diagnosis requires properly obtained readings.';
 return {category,detail,color};
}
function namedReading(panel,label){
 return panel.readings.find(r=>r.label===label)||null;
}
function sampleStatus(panel,label){
 const r=namedReading(panel,label);
 if(!r)return 'not included';
 const a=readingAnalysis(panel,r,panel.readings.indexOf(r));
 return r.value+' '+r.unit+' ('+a.status.toLowerCase()+')';
}
function exampleValue(panel,label){
 const row=namedReading(panel,label);return row?Number(row.value):NaN;
}
function specificReadingAnalysis(row){
 const v=Number(row.value),r=referenceGauge(row.label,v);
 if(!r)return null;
 switch(row.label){
 case 'Heart rate':return v<60?'The example has fewer than 60 beats per minute. A low resting pulse can be seen with physical conditioning or medicines, but pulse rhythm and symptoms matter.':v>100?'The example exceeds 100 beats per minute at rest. A faster rate can reflect activity, stress, or illness; the rate alone does not identify the cause.':'The example fits the usual resting pulse interval. Heart rate measures speed, not whether the rhythm is regular or circulation is adequate.';
 case 'Systolic blood pressure':return v<90?'This upper number is below the common resting reference. The lower number and actual clinical context are essential.':v<120?'The upper number falls within the typical resting interval. The lower number could still place the pair in a higher category.':v<130?'This upper number meets the elevated component threshold. The paired lower number determines whether the complete reading is in a higher category.':'This upper number reaches a high-pressure component threshold. The complete pair and repeated validated measurements matter.';
 case 'Diastolic blood pressure':return v<60?'The lower number is below the common resting reference. A single component cannot establish low blood pressure.':v<80?'The lower number falls within the usual resting interval. It does not rule out an elevated upper number.':'This lower number reaches a high-pressure component threshold, even if the upper number is below 130.';
 case 'Sample glucose':return v<70?'The example falls below the commonly used fasting reference interval. Actual interpretation depends on measurement conditions, medicines and symptoms.':v<100?'If this were a fasting blood sample, the number would fit the usual reference. A single fasting result does not describe long-term glucose patterns.':v<126?'If obtained by a properly performed fasting test, this value would be in the prediabetes screening interval. Meals, illness, medications, and testing conditions affect actual results.':'If obtained by a valid fasting lab test, the example reaches the diabetes screening threshold; the diagnosis ordinarily requires confirmation. No blood sample was collected here.';
 case 'Sample total cholesterol':return v<200?'This total falls below the desirable cutoff. Total cholesterol combines multiple types of cholesterol, so it cannot establish cardiovascular risk by itself.':v<240?'This hypothetical total lies in the borderline-high interval. The amount carried by LDL and HDL, along with history and other risk factors, determines its significance.':'This hypothetical total reaches the high category. A full lipid panel is needed to understand which lipoproteins contribute.';
 case 'Sample triglycerides':return v<150?'The hypothetical value is below the usual desirable adult threshold. Other lipid measurements can still be outside their references.':v<200?'The example falls in the borderline-high range. Triglycerides vary with meals and metabolic conditions; the sampling context matters.':'The example reaches the high triglyceride category. A real lipid test and clinical context would be needed to determine its significance.';
 case 'Breathing rate':return v<12?'The example is below the usual resting breathing interval. Actual rate varies with sleep, medication and clinical context.':v>18?'The example exceeds the usual resting rate. Activity, stress and illness can change measured breathing; rate does not measure gas exchange.':'The example fits the conventional resting interval. It describes breathing frequency, not lung capacity or oxygen transfer.';
 case 'Oxygen saturation sample':return v<=92?'The example is in a lower oxygen-saturation band. Actual oxygen readings depend on measurement accuracy, altitude and clinical context; the generated number is not a medical alert.':v<95?'The example is below the usual saturation interval. Real pulse oximetry readings depend on device performance and the measurement context.':'The example fits the usual saturation interval. Oxygen saturation and breathing rate measure different aspects of respiration; neither alone establishes lung health.';
 default:return null;
 }
}
const moduleClinicalContext=[
 {test:'Properly measured pulse and repeat blood pressure readings; an ECG records heart electrical activity when clinically indicated.',limit:'These readings do not show vessel blockages, electrical rhythm or heart pumping strength.',sources:['bp','ecg']},
 {test:'A laboratory fasting glucose test or A1C (longer-term glucose patterns), and a full lipid panel including LDL and HDL. A liver panel measures substances such as liver enzymes and bilirubin when indicated.',limit:'No glucose or lipid blood test or liver or pancreatic function test was performed.',sources:['diabetes','lipid','liver']},
 {test:'Standardized joint range-of-motion and strength testing, alongside physical examination and functional history.',limit:'A numerical difference between sides does not establish injury, arthritis or disability.',sources:[]},
 {test:'Measured resting respiratory rate, pulse oximetry and, when appropriate, lung-function testing such as spirometry for airflow.',limit:'No airflow, lung-volume measurement, or oxygen measurement was performed.',sources:['vital','oxygen','lung']},
 {test:'Neurological examination can assess reflexes, strength, sensation, coordination and other functions; specialized tests depend on the clinical question.',limit:'The sample response times and arbitrary signals cannot establish nerve damage, stroke or brain function.',sources:['neuro']},
 {test:'Symptoms, history, abdominal examination and appropriate tests selected for the clinical concern.',limit:'Bowel sound examples cannot diagnose obstruction, digestion problems, or hydration status.',sources:[]},
 {test:'Blood creatinine may be used to estimate filtration (eGFR); urine albumin can help detect kidney damage. Other urine tests may be used when appropriate.',limit:'The filtration demo is not eGFR. Neither the kidney nor bladder has been tested.',sources:['kidney']},
 {test:'Laboratory TSH and free T4 may be used to assess thyroid function; other hormone tests depend on the clinical question.',limit:'The arbitrary signals are not measured TSH, thyroid hormones, insulin or cortisol concentrations.',sources:['thyroid']},
 {test:'A complete blood count measures blood-cell quantities. CRP is an inflammation marker; it is not a test for the specific cause of inflammation.',limit:'Synthetic cell, inflammation and antibody signals cannot show infection, allergy or immunity.',sources:['cbc','crp']},
 {test:'A clinical examination can assess lymph nodes and tissue swelling. Imaging may be selected when indicated.',limit:'These arbitrary values do not measure lymph transport or establish a lymphatic condition.',sources:[]},
 {test:'Examination of skin appearance and symptoms, and an appropriate temperature measurement when needed.',limit:'Skin surface temperature varies with the site and environment; it is not the same as internal body temperature.',sources:[]},
 {test:'History and examination appropriate to the individual; when indicated, laboratory hormone tests such as FSH may help answer certain reproductive questions.',limit:'No anatomy, fertility, menstrual status or reproductive hormone level can be inferred from this example.',sources:['fsh']}
];
function moduleAnalysis(panel){
 const ctx=moduleClinicalContext[panel.module],readings=panel.readings;
 const comparable=readings.filter(r=>gaugeColorFor(r)!=='neutral');
 const exceptional=comparable.filter(r=>gaugeColorFor(r)!=='green');
 let observation='This module provides concepts rather than clinically interpretable results. Its synthetic signals do not have reference intervals.';
 let extra=null;
 switch(panel.module){
 case 0:{
  const s=exampleValue(panel,'Systolic blood pressure'),d=exampleValue(panel,'Diastolic blood pressure'),pair=exampleBP(s,d);
  observation='Pulse: '+sampleStatus(panel,'Heart rate')+'. A pulse is a measurement of beat frequency, while blood pressure describes arterial pressure.';
  if(Number.isFinite(s)&&Number.isFinite(d))extra={title:'Blood pressure pair: '+s+'/'+d+' mmHg',status:pair.category,color:pair.color,detail:pair.detail};
  break;
 }
 case 1:observation='Hypothetical fasting glucose: '+sampleStatus(panel,'Sample glucose')+'. Total cholesterol: '+sampleStatus(panel,'Sample total cholesterol')+'. Triglycerides: '+sampleStatus(panel,'Sample triglycerides')+'. These reflect different metabolic processes; one value does not explain the others or a specific disease.';break;
 case 2:{
  const left=exampleValue(panel,'Left knee flexion'),right=exampleValue(panel,'Right knee flexion');
  observation=Number.isFinite(left)&&Number.isFinite(right)?'Left knee: '+left+'°, right knee: '+right+'°. Absolute difference: '+Math.abs(left-right).toFixed(0)+'°. This is an arithmetic comparison of generated samples, not a clinical judgment about movement.':'The synthetic motion examples lack a standardized testing protocol.';
  observation+=' Grip strength in this example is '+(namedReading(panel,'Grip force')?.value??'not available')+' kgf; interpretation would require a standardized method and context.';
  break;
 }
 case 3:observation='Breathing frequency: '+sampleStatus(panel,'Breathing rate')+'. Oxygen saturation: '+sampleStatus(panel,'Oxygen saturation sample')+'. Breathing rate describes how often breaths occur; saturation estimates oxygen carried in blood. One typical example does not cancel an outside-reference example.';break;
 case 4:observation='Response-time example: '+(namedReading(panel,'Reaction time')?.value??'not available')+' ms; side-to-side difference: '+(namedReading(panel,'Left/right response difference')?.value??'not available')+' ms. Task, timing method and conditions are unspecified, so no clinical cutoff applies.';break;
 case 5:observation='The example contains '+(namedReading(panel,'Bowel sound events')?.value??'no')+' generated bowel-sound events per minute, along with arbitrary digestive signals. The count alone has no established interpretation in this simulator.';break;
 case 6:observation='The filtration, flow, bladder and fluid-balance values are artificial indices, not quantified measurements of blood filtration, urine output or bladder pressure.';break;
 case 7:observation='Four conceptual signals illustrate thyroid, insulin, adrenal and hormone rhythms. None is a measured hormone concentration or a test for an endocrine condition.';break;
 case 8:observation='The cell, antibody and inflammation examples represent different immune concepts. No blood cells, antibodies or inflammatory markers were measured.';break;
 case 9:observation='The lymph flow, node and drainage examples do not measure the size of lymph nodes or the movement of fluid in the actual body.';break;
 case 10:observation='Generated skin surface temperature: '+(namedReading(panel,'Surface temperature example')?.value??'not available')+' °C. Skin readings depend on measurement location and the surroundings. They cannot establish fever or internal body temperature.';break;
 case 11:observation='Synthetic reproductive signals illustrate hormone, circulation and tissue concepts. They cannot establish reproductive anatomy, fertility or hormonal function.';break;
 }
 return {observation,extra,comparable:comparable.length,outside:exceptional.length,test:ctx.test,limit:ctx.limit,sources:ctx.sources};
}
function moduleAnalysisMarkup(panel){
 const a=moduleAnalysis(panel),count=a.comparable;
 return '<div class="system-analysis"><h4>System interpretation</h4><p class="system-coverage">'+(count?escapeHtml(a.outside+' outside reference · '+(count-a.outside)+' within reference · '+(panel.readings.length-count)+' not comparable'):'No clinically comparable sample readings')+'</p>'+(a.extra?'<div class="paired-finding '+a.extra.color+'"><strong>'+escapeHtml(a.extra.title)+'</strong><span class="analysis-status '+a.extra.color+'">'+escapeHtml(a.extra.status)+'</span><p>'+escapeHtml(a.extra.detail)+'</p></div>':'')+'<p><strong>What the sample shows:</strong> '+escapeHtml(a.observation)+'</p><p><strong>What it cannot tell us:</strong> '+escapeHtml(a.limit)+'</p><p><strong>Real-world assessment examples:</strong> '+escapeHtml(a.test)+'</p>'+(a.sources.length?'<div class="system-sources">'+a.sources.map(key=>'<a class="analysis-source" href="'+reportSources[key][1]+'" target="_blank" rel="noopener noreferrer">'+escapeHtml(reportSources[key][0])+'</a>').join('')+'</div>':'')+'</div>';
}
function reportHighlights(r){
 const results=[];
 for(const p of r.panels){
  for(const [i,row] of p.readings.entries()){
   const color=gaugeColorFor(row);
   if(color==='neutral'||color==='green')continue;
   const info=readingAnalysis(p,row,i);
   results.push({module:p.module,label:row.label,value:row.value+' '+row.unit,status:info.status,color,analysis:info.analysis});
  }
 }
 return results;
}
function reportHighlightsMarkup(r){
 const list=reportHighlights(r),stats=reportAnalysisStats(r),total=stats.within+stats.outside;
 const coverage=r.panels.length+' of '+modules.length+' body systems simulated; '+total+' of '+(total+stats.neutral)+' generated module readings have a stated comparison reference.';
 const empty=total?'All comparable sample readings fall within their stated ranges. This is not evidence that a person or any organ is healthy.':'This scan has no readings with an applicable clinical comparison. It is an educational demonstration only.';
 return '<div class="report-findings"><h2>Key findings in this example</h2><p>'+escapeHtml(coverage)+'</p>'+(list.length?'<div class="finding-list">'+list.map(f=>'<a class="finding-row" href="#report-module-'+f.module+'"><div class="finding-top"><strong>'+escapeHtml(f.label)+'</strong><span class="analysis-status '+f.color+'">'+escapeHtml(f.status)+'</span></div><span class="finding-value">'+escapeHtml(f.value)+'</span><small>'+escapeHtml(modules[f.module])+' · View system interpretation</small></a>').join('')+'</div>':'<p class="notice">'+escapeHtml(empty)+'</p>')+'<p class="muted">These are educational comparisons, grouped by body system, not a ranking of medical risk. No disease has been detected and no particular tests or treatments are recommended based on this simulation.</p><details><summary>Jump to a scanned body system</summary><div class="system-nav">'+r.panels.map(p=>'<a href="#report-module-'+p.module+'">'+escapeHtml(modules[p.module])+'</a>').join('')+'</div></details></div>';
}

const moduleNotes=[
 'The heart and vessels circulate blood. Actual cardiovascular assessment may use a pulse, blood pressure measurements, examination or ECG.',
 'Metabolism involves energy use and storage. Real blood glucose and lipid tests require appropriate sampling; these examples cannot identify a metabolic disorder.',
 'Muscles and joints support motion. Function is assessed with properly performed strength, mobility and physical examinations.',
 'Breathing exchanges oxygen and carbon dioxide. Real respiratory assessment depends on measured vital signs, symptoms and sometimes lung-function testing.',
 'The brain and nerves coordinate sensation and motion. A neurological examination or validated test is needed to interpret responses.',
 'The digestive tract breaks down food and absorbs nutrients. Symptoms, examination and appropriate tests provide real clinical context.',
 'Kidneys regulate fluids and filter waste. Actual kidney assessment can include blood creatinine, estimated filtration rate and urine tests.',
 'Glands produce hormones that regulate body processes. Actual hormone measurements and clinical context are needed.',
 'The immune system helps defend against infection. Real immune and inflammation assessments require appropriate clinical or laboratory testing.',
 'Lymphatic vessels return tissue fluid and support immunity. Real lymphatic concerns require examination and sometimes imaging.',
 'Skin protects the body and helps regulate temperature. A real skin assessment uses examination and relevant measurements.',
 'Reproductive anatomy and hormones vary among individuals. Real assessment depends on the appropriate history, examination and tests.'
];
function readingAnalysis(panel,row,index){
 const spec=referenceReadings[row.label],v=Number(row.value);
 if(spec&&referenceGauge(row.label,v)){
  const status=spec.classify(v),within=status.startsWith('Within');
  return {range:spec.range,status,tone:within?'within':'outside',meaning:spec.meaning,analysis:specificReadingAnalysis(row)||(within?'The generated number falls within this educational reference.':'The generated number falls outside the stated educational reference.'),note:spec.note,source:spec.source};
 }
 const demo=row.unit==='demo units';
 return {range:demo?'Not applicable — fictional units':'No single comparison range for this sample',status:demo?'Demo only':'Context needed',tone:'neutral',meaning:conceptDescriptions[panel.module]?.[index]||'Illustrative sample.',analysis:demo?'This synthetic number has no clinical scale; neither a higher nor lower number establishes disease or health.':'This example lacks the specific measurement protocol and individual context needed to classify it.',note:''};
}
function reportAnalysisStats(r){
 const all=r.panels.flatMap(p=>p.readings.map(row=>gaugeColorFor(row)));
 const count=color=>all.filter(v=>v===color).length;
 return {blue:count('blue'),within:count('green'),yellow:count('yellow'),red:count('red'),outside:count('blue')+count('yellow')+count('red'),neutral:count('neutral')};
}
function reportAnalysisSummary(r){
 const s=reportAnalysisStats(r),total=s.blue+s.within+s.yellow+s.red,counts=[['blue',s.blue,'Below reference'],['green',s.within,'Within reference'],['yellow',s.yellow,'Above / borderline'],['red',s.red,'High / lower band']];
 return '<div class="analysis-summary"><h2>Report analysis</h2>'+(total?'<div class="summary-bar" role="img" aria-label="'+escapeHtml(counts.map(c=>c[1]+' '+c[2]).join(', '))+'">'+counts.filter(c=>c[1]).map(c=>'<span class="'+c[0]+'" style="flex:'+c[1]+'"></span>').join('')+'</div>':'')+'<div class="analysis-counts">'+counts.map(c=>'<div class="'+c[0]+'"><strong>'+c[1]+'</strong><small>'+c[2]+'</small></div>').join('')+'</div><p>Colors compare generated numbers to reference categories, not health or urgency. Blue is below the reference, green is within the reference, yellow is above or borderline, and red is a designated high or low band. The bar counts '+total+' comparable fictional module readings; '+s.neutral+' have no applicable comparison. Blood pressure components are counted separately; glucose assumes a fasting example.</p><p><strong>Calculated BMI:</strong> '+fmt(r.profile.bmi)+' kg/m² · '+categories[band(r.profile.bmi)]+'<br><strong>Adult reference:</strong> 18.5 to less than 25 kg/m² (age 20+). BMI compares weight with height; it does not measure organ health or body composition.</p>'+gaugeMarkup('BMI',r.profile.bmi,'kg/m²',r.profile.bmi.toFixed(2))+'<small>Calculated from entered measurements; colors show BMI categories only, not personal health.</small></div>';
}
function readingCard(panel,row,i){
 const a=readingAnalysis(panel,row,i),g=gaugeColorFor(row);
 return '<article class="analysis-reading"><div class="report-head"><h4>'+escapeHtml(row.label)+'</h4><span class="analysis-status '+g+'">'+escapeHtml(a.status)+'</span></div><p class="analysis-value">'+escapeHtml(row.value)+' <small>'+escapeHtml(row.unit)+'</small></p><p class="analysis-range"><strong>Reference:</strong> '+escapeHtml(a.range)+'</p>'+gaugeMarkup(row.label,row.value,row.unit)+'<p><strong>What it means:</strong> '+escapeHtml(a.meaning)+'</p><p><strong>Analysis:</strong> '+escapeHtml(a.analysis)+'</p>'+(a.note?'<p class="muted"><strong>Real-world context:</strong> '+escapeHtml(a.note)+'</p>':'')+(a.source?'<a class="analysis-source" href="'+reportSources[a.source][1]+'" target="_blank" rel="noopener noreferrer">'+escapeHtml(reportSources[a.source][0])+'</a>':'')+'</article>';
}
function reportSourceMarkup(){
 return '<details class="scan-result"><summary><strong>Educational reference sources</strong></summary><p>Ranges apply to typical adult examples under the stated conditions, not all people. They are not laboratory-specific reference intervals or personal targets.</p><ul class="detail-list">'+Object.values(reportSources).map(v=>'<li><a href="'+v[1]+'" target="_blank" rel="noopener noreferrer">'+escapeHtml(v[0])+'</a></li>').join('')+'</ul></details>';
}

function panelMarkup(panel,detailed=false){
 if(detailed)return '<p class="muted">'+modulePanels[panel.module].focus+'</p>'+moduleAnalysisMarkup(panel)+'<p class="sample-label">Generated example readings — not your readings</p><div class="analysis-list">'+panel.readings.map((row,i)=>readingCard(panel,row,i)).join('')+'</div><p class="module-context"><strong>About this system:</strong> '+moduleNotes[panel.module]+'</p>';
 return '<p class="muted">'+modulePanels[panel.module].focus+'</p><p class="sample-label">Generated example readings — not your readings</p><dl class="reading-grid">'+panel.readings.map(row=>'<div><dt>'+row.label+'</dt><dd>'+row.value+' <small>'+row.unit+'</small></dd></div>').join('')+'</dl>';
}
function scenarioMarkup(list){
 return list.length?list.map(e=>'<div class="event-row"><strong>'+e.name+'</strong><p class="'+(e.triggered?'warning':'muted')+'">'+(e.triggered?'Fictional event triggered':'Fictional event not triggered')+'</p><small>Game weight: '+e.weight+'% · not a clinical probability</small><p class="muted">'+scenarioLimits[e.name]+'</p></div>').join(''):'<p class="muted">No spreadsheet event is defined for this module. Sample signals only; no biological measurement collected.</p>';
}
const matrix=[
 ['Blood pressure scenario',[10,10,20,35,45,60],0],
 ['Glucose scenario',[5,5,15,25,35,45],1],
 ['Joint strain scenario',[10,10,20,35,50,65],2],
 ['Cholesterol scenario',[10,10,20,30,40,50],0],
 ['Sleep breathing scenario',[5,5,10,20,35,50],3],
 ['Nutrition concern scenario',[40,10,10,10,10,10],5]
];
const scenarioLimits={
 'Blood pressure scenario':'A blood pressure measurement is needed to assess actual blood pressure.',
 'Glucose scenario':'BMI cannot measure blood glucose.',
 'Joint strain scenario':'Joint symptoms and function require actual assessment.',
 'Cholesterol scenario':'A lipid blood test is needed to measure cholesterol.',
 'Sleep breathing scenario':'Actual sleep breathing requires appropriate assessment or testing.',
 'Nutrition concern scenario':'BMI cannot establish nutrient deficiencies.'
};
const categories=['Underweight','Healthy weight range','Overweight','Obesity class I','Obesity class II','Obesity class III'];
const notice='<p class="notice"><strong>Simulation only.</strong> No real sensors or biological readings are collected. Fictional events are game outcomes, not medical findings or personal risk estimates.</p>';
let checked=new Set(),profile=null,draft={units:'us',h:'',hin:'',w:''},reports=[],activeReport=null,calTimer=null,scanTimer=null,dashTimer=null,paused=false,lastEvents=null,cycle=0,scanProgress=0,lastPanels=null,scanSelection=null;
const $=id=>document.getElementById(id);
const fmt=n=>Number(n).toFixed(1);
const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Trend samples are session-only and derived from the same generated dashboard panels.
let trends=[],monitorRate=5000,trendModule=0,trendSignal='module:0',trendReportModule=0,trendReportSignal='module:0';
const MAX_TREND=24;
function trendChoices(module){
 const readings=modulePanels[module].readings.map((row,j)=>({key:'module:'+j,label:row[0],unit:row[1]}));
 const organReadings=organs.filter(o=>o[1]===module).flatMap(o=>[o[5],o[6]].map((label,j)=>({key:o[0]+':'+j,label:o[2]+' — '+label,unit:'demo units'})));
 return readings.concat(organReadings);
}
function trendValue(panel,key){
 if(!panel)return null;
 const [id,index]=key.split(':');return Number(id==='module'?panel.readings[+index]?.value:panel.organs.find(o=>o.id===id)?.signals[+index]?.value);
}
function resetTrends(){trends=[];lastPanels=null;lastEvents=null;cycle=0}
function driftPanel(next,previous){
 if(!previous)return next;
 function smooth(rows,old){return rows.map((row,i)=>{const before=Number(old[i]?.value),after=Number(row.value);const dp=(row.value.split('.')[1]||'').length;return {...row,value:(Number.isFinite(before)?before+(after-before)*.55:after).toFixed(dp)}})}
 return next.map(panel=>{const old=previous.find(p=>p.module===panel.module);if(!old)return panel;return {...panel,readings:smooth(panel.readings,old.readings),organs:panel.organs.map(o=>({...o,signals:smooth(o.signals,old.organs.find(v=>v.id===o.id)?.signals||[])}))}});
}
function recordTrend(){
 trends.push({time:Date.now(),cycle,panels:JSON.parse(JSON.stringify(lastPanels))});
 if(trends.length>MAX_TREND)trends.shift();
}
function trendControls(report=false){
 const m=report?trendReportModule:trendModule,key=report?trendReportSignal:trendSignal,prefix=report?'report':'live';
 return '<div class="trend-controls"><label>Module<select id="'+prefix+'TrendModule" onchange="changeTrendModule('+report+')">'+modules.map((name,i)=>'<option value="'+i+'" '+(i===m?'selected':'')+'>'+name+'</option>').join('')+'</select></label><label>Signal<select id="'+prefix+'TrendSignal" onchange="changeTrendSignal('+report+')">'+trendChoices(m).map(v=>'<option value="'+v.key+'" '+(v.key===key?'selected':'')+'>'+v.label+'</option>').join('')+'</select></label></div>';
}
function trendGraph(data,module,key){
 const option=trendChoices(module).find(o=>o.key===key)||trendChoices(module)[0];
 const points=data.map(t=>({time:t.time,cycle:t.cycle,value:trendValue(t.panels.find(p=>p.module===module),option.key)})).filter(p=>Number.isFinite(p.value));
 if(!points.length)return '<div class="trend-empty">No sample history yet. Start virtual monitoring to display a trend.</div>';
 const vals=points.map(p=>p.value),rawMin=Math.min(...vals),rawMax=Math.max(...vals);
 const pad=Math.max((rawMax-rawMin)*.15,Math.abs(rawMax)*.015,.5),low=rawMin-pad,high=rawMax+pad;
 const x=i=>44+(points.length===1?0:i/(points.length-1))*260,y=v=>16+(high-v)/(high-low)*112;
 const fmtAxis=v=>Number(v.toFixed(2)).toString(),last=points[points.length-1];
 const line=points.map((p,i)=>x(i).toFixed(2)+','+y(p.value).toFixed(2)).join(' ');
 const grid=[0,.5,1].map(f=>{const yy=16+112*f;return '<line x1="44" y1="'+yy+'" x2="304" y2="'+yy+'" stroke="#b8ccc2" stroke-dasharray="3 3"/><text x="39" y="'+(yy+3)+'" text-anchor="end" fill="#536b60" font-size="10">'+fmtAxis(high-f*(high-low))+'</text>'}).join('');
 const time=t=>new Date(t).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',second:'2-digit'});
 return '<div class="trend-current"><span>'+option.label+'</span><strong>'+fmtAxis(last.value)+' <small>'+option.unit+'</small></strong></div><svg class="trend-chart" viewBox="0 0 320 155" role="img" aria-label="Fictional '+option.label+' trend in '+option.unit+' across '+points.length+' samples">'+grid+(points.length>1?'<polyline class="trend-line" points="'+line+'" fill="none" stroke="#147b55" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>':'')+points.map((p,i)=>'<circle cx="'+x(i)+'" cy="'+y(p.value)+'" r="'+(i===points.length-1?3.5:1.7)+'" fill="#147b55"><title>Sample '+p.cycle+': '+p.value+' '+option.unit+'</title></circle>').join('')+'<text x="44" y="146" font-size="10" fill="#536b60">#'+points[0].cycle+'</text>'+(points.length>1?'<text x="304" y="146" text-anchor="end" font-size="10" fill="#536b60">#'+last.cycle+'</text>':'')+'</svg><p class="muted trend-caption">'+points.length+' / '+MAX_TREND+' samples · '+time(points[0].time)+(points.length>1?' – '+time(last.time):'')+' · plotted in sample order</p><p class="muted trend-caption">Chart scale fits these fictional sample values, not a clinical reference range.</p><details class="trend-data"><summary>Sample values</summary><table><thead><tr><th>Sample</th><th>Time</th><th>Value</th></tr></thead><tbody>'+points.slice().reverse().map(p=>'<tr><td>#'+p.cycle+'</td><td>'+time(p.time)+'</td><td>'+fmtAxis(p.value)+' '+option.unit+'</td></tr>').join('')+'</tbody></table></details>';
}
function renderTrend(report=false){
 const prefix=report?'report':'live',target=$(prefix+'TrendChart'),data=report?(activeReport?.trend||[]):trends;
 if(!target)return;
 const expanded=target.querySelector?.('details[open]')!=null;
 target.innerHTML=trendGraph(data,report?trendReportModule:trendModule,report?trendReportSignal:trendSignal);
 if(expanded)target.querySelector?.('details')?.setAttribute('open','');
}
function changeTrendModule(report=false){
 const prefix=report?'report':'live',m=Number($(prefix+'TrendModule').value);
 if(!Number.isInteger(m)||m<0||m>=modules.length)return;
 if(report){trendReportModule=m;trendReportSignal='module:0'}else{trendModule=m;trendSignal='module:0'}
 $(prefix+'TrendSignal').innerHTML=trendChoices(m).map(v=>'<option value="'+v.key+'">'+v.label+'</option>').join('');
 renderTrend(report);
}
function changeTrendSignal(report=false){
 const prefix=report?'report':'live',key=$(prefix+'TrendSignal').value,m=report?trendReportModule:trendModule;
 if(!trendChoices(m).some(o=>o.key===key))return;
 if(report)trendReportSignal=key;else trendSignal=key;renderTrend(report);
}
function setMonitorRate(){
 const rate=Number($('monitorRate').value);if(![1000,5000,10000,30000].includes(rate))return;
 monitorRate=rate;clearInterval(dashTimer);dashTimer=setInterval(()=>tick(),monitorRate);
}
function trendSection(report=false){
 const prefix=report?'report':'live',data=report?(activeReport?.trend||[]):trends,m=report?trendReportModule:trendModule,key=report?trendReportSignal:trendSignal;
 return '<div class="monitor-card"><h2>'+(report?'Saved trend snapshot':'Live signal monitor')+'</h2>'+trendControls(report)+(report?'':'<label>Refresh interval<select id="monitorRate" onchange="setMonitorRate()">'+[1000,5000,10000,30000].map(ms=>'<option value="'+ms+'" '+(monitorRate===ms?'selected':'')+'>'+ms/1000+' seconds</option>').join('')+'</select></label>')+'<div id="'+prefix+'TrendChart">'+trendGraph(data,m,key)+'</div></div>';
}
function band(b){return b<18.5?0:b<25?1:b<30?2:b<35?3:b<40?4:5}
function measurement(feet,inches,weight,units){
 const m=units==='us'?(feet*12+inches)*.0254:feet/100;
 const k=units==='us'?weight*.45359237:weight;
 if(!Number.isFinite(m)||!Number.isFinite(k)||m<=0||k<=0)throw Error('Enter valid positive height and weight.');
 return {m,k,bmi:k/(m*m)};
}
function show(p){
 clearInterval(dashTimer);
 // Leaving a running calibration/scan cancels it; completed reports remain available.
 if(currentPage==='Calibration'&&p!=='Calibration'&&calTimer){clearInterval(calTimer);calTimer=null}
 if(['Full Body Scan','Diagnostics'].includes(currentPage)&&p!==currentPage&&scanTimer){clearInterval(scanTimer);scanTimer=null;scanProgress=0}
 if(p!=='Full Body Scan')scanSelection=null;
 currentPage=p;renderMenu();
 if(standardPages[p]){main.innerHTML=standardPages[p];return}
 let body='';
 switch(p){
 case 'Welcome': body='<h2>Explore a future wearable diagnostic system</h2>'+notice+'<p>Connect eleven virtual sensors, enter an adult example profile, then watch a full-body scan and explore fictional results.</p><div class="actions"><button onclick="show(\'Calibration\')">Begin calibration</button><button class="secondary" onclick="show(\'Live Dashboard\')">Live Dashboard</button></div><button class="wide secondary" onclick="show(\'Organ Library\')">Explore organ library</button><button class="wide secondary" onclick="installStandard()">Install App</button><p data-install-note class="muted">Use your browser menu if installation is not offered.</p>';break;
 case 'Calibration':body=calibration();break;
 case 'Body Profile':body=profilePage();break;
 case 'Body Mapping':body=notice+bodyVisual()+ '<p>Green markers represent connected virtual sensors. Gray markers are offline.</p>'+names.map((n,i)=>'<div class="sensor-status"><span class="dot '+(checked.has(i)?'on':'')+'"></span>'+n+'</div>').join('')+'<button class="wide" onclick="scanSelection=null;show(\'Full Body Scan\')">Continue to Full Body Scan</button>';break;
 case 'Full Body Scan':body=scanPage();break;
 case 'Diagnostics':body=diagnosticsPage();break;
 case 'Organ Library':body=organLibrary();break;
 case 'Organ Profile':body=organProfile();break;
 case 'Live Dashboard':body=dashboard();break;
 case 'Reports':body=reportPage(activeReport);break;
 case 'History':body=historyPage();break;
 case 'Compare Reports':body=comparisonPage();break;
 }
 main.innerHTML='<section><h1>'+p+'</h1>'+body+'</section>';
 if(p==='Live Dashboard'){tick(false);dashTimer=setInterval(()=>tick(),monitorRate)}
}
function bodyVisual(progress=null){
 const pts=[[100,135],[160,22],[126,74],[194,74],[111,113],[209,113],[160,139],[143,204],[177,204],[140,251],[180,251]];
 return '<div class="body-visual"><svg viewBox="0 0 320 280" role="img" aria-label="Schematic virtual body sensor locations"><g fill="#a4bdb2" stroke="#477b69"><circle cx="160" cy="32" r="22"/><path d="M151 50 L169 50 L192 64 L185 130 L180 153 L140 153 L135 130 L128 64 Z"/><path d="M128 65 L111 72 L94 135 L106 143 L132 96 Z M192 65 L209 72 L226 135 L214 143 L188 96 Z M140 150 L137 207 L132 260 L149 260 L160 173 L171 260 L188 260 L183 207 L180 150 Z"/></g>'+(progress!==null?'<ellipse id="regionHighlight" cx="160" cy="90" rx="0" ry="0" fill="#f4ba55" fill-opacity=".32" stroke="#a56c18" stroke-width="2" stroke-dasharray="5 3" style="opacity:0"/>':'')+pts.map((p,i)=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="6" fill="'+(checked.has(i)?'#147b55':'#89968e')+'" stroke="white"><title>'+names[i]+'</title></circle>').join('')+'</svg>'+(progress!==null?'<span id="beam" class="scan-beam" style="top:'+progress+'%"></span>':'')+'</div>';
}
function calibration(){
 return notice+'<p id="sensorCount" aria-live="polite">'+checked.size+' / '+names.length+' virtual sensors connected</p><progress id="calProgress" class="calibration-progress" max="'+names.length+'" value="'+checked.size+'"></progress>'+bodyVisual()+names.map((n,i)=>'<label class="sensor"><span class="sensor-status"><span class="dot '+(checked.has(i)?'on':'')+'"></span>'+n+'</span><input aria-label="'+n+'" type="checkbox" '+(checked.has(i)?'checked':'')+' onchange="toggle('+i+',this.checked)" '+(calTimer?'disabled':'')+'></label>').join('')+'<div class="actions"><button onclick="connectAll()" '+(calTimer?'disabled':'')+'>'+(calTimer?'Connecting…':'Simulate all connections')+'</button><button class="secondary" onclick="resetSensors()">Reset</button></div><button class="wide" '+(checked.size!==names.length?'disabled':'')+' onclick="show(\'Body Profile\')">Next: Body Profile</button>';
}
function toggle(i,v){if(checked.has(i)!==v)resetTrends();v?checked.add(i):checked.delete(i);show('Calibration')}
function resetSensors(){clearInterval(calTimer);calTimer=null;checked.clear();resetTrends();show('Calibration')}
function connectAll(){
 if(calTimer)return;
 const pending=names.map((_,i)=>i).filter(i=>!checked.has(i));
 if(!pending.length)return;
 calTimer=setInterval(()=>{checked.add(pending.shift());if(!pending.length){clearInterval(calTimer);calTimer=null}show('Calibration')},240);
 show('Calibration');
}
function profilePage(){
 const saved=profile?'<p class="reading">BMI '+fmt(profile.bmi)+'</p><p>Adult BMI category: '+categories[band(profile.bmi)]+'</p>':'';
 return notice+'<p>Enter adult example measurements. You can use fictional values; these stay in this session only. BMI is arithmetic, not a diagnosis.</p><label>Units<select id="units" onchange="unitLabels()"><option value="us" '+(draft.units==='us'?'selected':'')+'>US (ft / in / lb)</option><option value="metric" '+(draft.units==='metric'?'selected':'')+'>Metric (cm / kg)</option></select></label><form id="measureForm" onsubmit="event.preventDefault();calculate()"><div class="measure-grid"><label id="heightLabel">'+(draft.units==='us'?'Height (feet)':'Height (cm)')+'<input id="h" required type="number" min="'+(draft.units==='us'?0:1)+'" step="'+(draft.units==='us'?1:'any')+'" value="'+escapeHtml(draft.h)+'" oninput="captureDraft()"></label><label id="inchwrap" '+(draft.units==='metric'?'hidden':'')+'>Height (inches)<input id="hin" type="number" min="0" max="11.9" step="any" value="'+escapeHtml(draft.hin)+'" oninput="captureDraft()"></label></div><label id="weightLabel">'+(draft.units==='us'?'Weight (lb)':'Weight (kg)')+'<input id="w" required type="number" min="0.01" step="any" value="'+escapeHtml(draft.w)+'" oninput="captureDraft()"></label><div class="actions"><button type="submit">Calculate BMI</button><button type="button" class="secondary" onclick="useExample()">Use fictional example</button></div></form><div id="result" aria-live="polite">'+saved+'</div><button id="nextProfile" class="wide" '+(!profile?'disabled':'')+' onclick="show(\'Body Mapping\')">Next: Body Mapping</button>';
}
function captureDraft(){
 draft={units:$('units').value,h:$('h').value,hin:$('hin').value,w:$('w').value};
 profile=null;resetTrends();$('result').textContent='Calculate BMI to apply these measurements.';$('nextProfile').disabled=true;
}
function unitLabels(){draft={units:$('units').value,h:'',hin:'',w:''};profile=null;resetTrends();show('Body Profile')}
function useExample(){draft=draft.units==='us'?{units:'us',h:'5',hin:'0',w:'140'}:{units:'metric',h:'152.4',hin:'',w:'63.5029318'};show('Body Profile');calculate()}
function calculate(){
 const u=$('units').value,h=$('h').value,w=$('w').value,inch=$('hin').value;
 if(!h||!w){$('result').textContent='Enter height and weight or select a fictional example.';return}
 if(u==='us'&&(!Number.isInteger(+h)||+h<0||+inch<0||+inch>=12)){$('result').textContent='Enter whole feet and inches from 0 to less than 12.';return}
 try{profile=measurement(+h,+inch,+w,u);resetTrends();draft={units:u,h,hin:inch,w};$('result').innerHTML='<p class="reading">BMI '+fmt(profile.bmi)+'</p><p>Adult BMI category: '+categories[band(profile.bmi)]+'</p><p class="muted">BMI alone cannot determine organ health.</p>';$('nextProfile').disabled=false}catch(e){$('result').textContent=e.message}
}
function ready(){return checked.size===names.length&&profile!==null}
function prerequisites(){return (checked.size!==names.length?'<button class="wide secondary" onclick="show(\'Calibration\')">Complete calibration ('+checked.size+'/11)</button>':'')+(!profile?'<button class="wide secondary" onclick="show(\'Body Profile\')">Enter an example body profile</button>':'')}
function events(){
 const i=band(profile.bmi);
 return matrix.map(([name,weights,module])=>({name,module,weight:weights[i],triggered:Math.random()*100<weights[i]}))
}
function diagnosticsPage(){
 return notice+'<p>Select one of twelve modules to generate a standalone fictional readings report, or scan all twelve at once.</p>'+prerequisites()+modules.map((m,i)=>'<div class="scan-result"><h3>'+m+'</h3><p class="muted">'+modulePanels[i].focus+'</p><p>'+modulePanels[i].readings.length+' example readings</p>'+organLinks(i)+'<button class="wide secondary" onclick="selectModule('+i+')" '+(!ready()?'disabled':'')+'>Simulate '+m+'</button></div>').join('')+'<button class="wide" onclick="scanSelection=null;show(\'Full Body Scan\')">Scan all twelve modules</button>';
}
function selectModule(i){if(!ready()||!Number.isInteger(i)||i<0||i>=modules.length)return;scanSelection=i;show('Full Body Scan')}
function scanPage(){
 return notice+'<p><strong>'+(scanSelection===null?'All twelve modules':modules[scanSelection]+' module')+'</strong></p>'+bodyVisual(scanProgress)+'<p id="regionLabel" class="region-label">Illustrated scan region</p><p id="scanStatus" aria-live="polite">'+(ready()?'Ready for fictional scan.':'Complete calibration and example body profile to begin.')+'</p><progress id="scanProgress" max="100" value="'+scanProgress+'"></progress><div class="actions"><button id="startScan" onclick="startScan()" '+(!ready()||scanTimer?'disabled':'')+'>Start simulated scan</button><button id="cancelScan" class="secondary" onclick="cancelScan()" '+(!scanTimer?'disabled':'')+'>Cancel</button></div>'+scanStageMarkup(scanSelection===null?modules.map((_,i)=>i):[scanSelection])+prerequisites()+'<p class="muted">Example readings are generated independently from your body profile. No disease is detected.</p>'+(activeReport?'<button class="wide secondary" onclick="show(\'Reports\')">View latest fictional report</button>':'');
}
function startScan(){
 if(!ready()||scanTimer)return;
 const indices=scanSelection===null?modules.map((_,i)=>i):[scanSelection];
 scanProgress=0;$('scanProgress').value=0;$('beam').style.top='0%';$('startScan').disabled=true;$('cancelScan').disabled=false;
 let ticks=0,position=0;
 const ticksPerStage=indices.length===1?15:5,totalTicks=indices.length*ticksPerStage;
 updateScanStage(indices,0);
 scanTimer=setInterval(()=>{
  ticks++;scanProgress=Math.min(100,Math.round(ticks*100/totalTicks));$('scanProgress').value=scanProgress;$('beam').style.top=scanProgress+'%';
  const next=Math.min(indices.length-1,Math.floor(ticks/ticksPerStage));
  if(next!==position){position=next;updateScanStage(indices,position)}
  if(ticks>=totalTicks){clearInterval(scanTimer);scanTimer=null;scanProgress=0;saveReport(events().filter(e=>indices.includes(e.module)),indices.length===modules.length?'Full body scan':modules[indices[0]]+' scan',samplePanels(indices));scanSelection=null;show('Reports');window.scrollTo(0,0)}
 },200);
}
function cancelScan(){clearInterval(scanTimer);scanTimer=null;scanProgress=0;show(currentPage);$('scanStatus').textContent='Scan cancelled. No report was created.'}
function saveReport(e,kind,panels=samplePanels(),trend=[]){activeReport={id:nextReportId++,date:new Date().toLocaleString(),kind,profile:{...profile},events:e,panels:JSON.parse(JSON.stringify(panels)),trend:JSON.parse(JSON.stringify(trend))};reports.unshift(activeReport);if(historyEnabled)writeSavedHistory();else if(!historyBlocked)historyStatus='This report is held only in the current session.';return activeReport}
function reportPage(r){
 if(!r)return notice+'<p>No fictional report yet.</p><button class="wide" onclick="scanSelection=null;show(\'Full Body Scan\')">Run full body scan</button>';
 return notice+'<div class="report-head"><strong>'+r.kind+' #'+r.id+'</strong><span class="pill">Fictional</span></div><p class="coverage">'+r.panels.length+' / '+modules.length+' modules · '+r.panels.reduce((total,panel)=>total+panel.readings.length,0)+' module readings · '+r.panels.reduce((total,panel)=>total+panel.organs.reduce((n,o)=>n+o.signals.length,0),0)+' organ demo signals</p><p class="muted">'+escapeHtml(r.date)+'</p><button class="wide" onclick="downloadDiagnosticPDF()">Download PDF report</button><button class="wide secondary" onclick="openComparison('+r.id+')" '+(reports.length<2?'disabled':'')+'>Compare with another report</button><p id="pdfStatus" class="muted" role="status"></p>'+(historyStatus?'<p class="muted" role="status">'+escapeHtml(historyStatus)+'</p>':'')+reportAnalysisSummary(r)+reportHighlightsMarkup(r)+'<p>Sample readings are fictional. Only the original spreadsheet scenarios have arbitrary game weights. A non-triggered event is not evidence of health.</p>'+(r.trend?.length?trendSection(true):'')+r.panels.map(panel=>'<div class="scan-result report-module" id="report-module-'+panel.module+'"><h3>'+modules[panel.module]+'</h3>'+panelMarkup(panel,true)+'<h4>Organs and structures</h4>'+organLinks(panel.module,r.id)+'<h4>Fictional events</h4>'+scenarioMarkup(r.events.filter(e=>e.module===panel.module))+'</div>').join('')+reportSourceMarkup()+'<p class="muted">'+(historyEnabled?'Local report saving is enabled; snapshots can survive a reload. Manage storage in History.':'Report history is stored only in this open session and is cleared when you reload.')+'</p><div class="actions"><button onclick="show(\'History\')">Report history</button><button class="secondary" onclick="scanSelection=null;show(\'Full Body Scan\')">New scan</button></div>';
}
// Compare immutable session snapshots. Differences are arithmetic only.
// Comparison analysis uses the same reference bands as an individual report.
// The direction A -> B is selected by the viewer, not necessarily time order.
function compareReferencePair(left,right,module){
 if(!left||!right||left.label!==right.label||left.unit!==right.unit||!Number.isFinite(Number(left.value))||!Number.isFinite(Number(right.value)))return null;
 const ga=referenceGauge(left.label,left.value),gb=referenceGauge(right.label,right.value);
 const delta=readDifference(left,right),numeric=Number(right.value)-Number(left.value);
 if(!ga||!gb)return {module,label:left.label,unit:left.unit,a:left.value,b:right.value,delta,numeric,reference:false};
 const statusA=referenceReadings[left.label]?.classify(Number(left.value))||ga.label,statusB=referenceReadings[right.label]?.classify(Number(right.value))||gb.label;
 const change=ga.active!==gb.active;
 const transition=!change?'Same reference band':ga.color==='green'?'Moved outside reference':gb.color==='green'?'Moved within reference':'Changed outside-reference band';
 return {module,label:left.label,unit:left.unit,a:left.value,b:right.value,delta,numeric,reference:true,ga,gb,statusA,statusB,change,transition};
}
function comparisonAnalysisData(a,b){
 const aa=a.panels.map(p=>p.module),bb=b.panels.map(p=>p.module);
 const shared=aa.filter(i=>bb.includes(i)).sort((x,y)=>x-y),union=[...new Set([...aa,...bb])].sort((x,y)=>x-y);
 const modulePairs=shared.map(i=>{
  const p=a.panels.find(v=>v.module===i),q=b.panels.find(v=>v.module===i);
  const all=p.readings.map(r=>compareReferencePair(r,q.readings.find(v=>v.label===r.label),i)).filter(Boolean);
  const reference=all.filter(r=>r.reference),changed=reference.filter(r=>r.change);
  return {module:i,all,reference,changed,unclassified:all.filter(r=>!r.reference).length};
 });
 const all=modulePairs.flatMap(p=>p.all),comparable=all.filter(p=>p.reference);
 const changed=comparable.filter(p=>p.change);
 return {shared,union,modulePairs,all,comparable,changed,unchanged:comparable.length-changed.length,
  into:changed.filter(p=>p.gb.color==='green').length,out:changed.filter(p=>p.ga.color==='green').length,
  different:changed.filter(p=>p.ga.color!=='green'&&p.gb.color!=='green').length,
  unclassified:all.filter(p=>!p.reference).length,
  sameProfile:a.profile.m===b.profile.m&&a.profile.k===b.profile.k};
}
function miniReferenceBand(g){
 if(!g)return '';
 const alt=g.bands.map((v,i)=>v[1]+(i===g.active?' (selected)':'')).join(', ');
 return '<div class="mini-reference" role="img" aria-label="'+escapeHtml(alt)+'">'+g.bands.map((v,i)=>'<span class="'+v[0]+(i===g.active?' selected':'')+'"></span>').join('')+'</div>';
}
function comparePairMarkup(p){
 return '<article class="compare-reading-card"><div class="report-head"><h4>'+escapeHtml(p.label)+'</h4><span class="compare-transition '+(p.change?'changed':'')+'">'+escapeHtml(p.transition)+'</span></div><div class="compare-pair"><div><small>Report A</small><strong>'+escapeHtml(p.a)+' <small>'+escapeHtml(p.unit)+'</small></strong>'+miniReferenceBand(p.ga)+'<span class="analysis-status '+p.ga.color+'">'+escapeHtml(p.statusA)+'</span></div><div><small>Report B</small><strong>'+escapeHtml(p.b)+' <small>'+escapeHtml(p.unit)+'</small></strong>'+miniReferenceBand(p.gb)+'<span class="analysis-status '+p.gb.color+'">'+escapeHtml(p.statusB)+'</span></div></div><p class="comparison-difference"><strong>Difference (B − A):</strong> '+escapeHtml(p.delta)+' '+escapeHtml(p.unit)+'</p></article>';
}
function comparePairContext(left,right){
 if(left.module!==0)return null;
 const s1=exampleValue(left,'Systolic blood pressure'),d1=exampleValue(left,'Diastolic blood pressure'),s2=exampleValue(right,'Systolic blood pressure'),d2=exampleValue(right,'Diastolic blood pressure');
 const a=exampleBP(s1,d1),b=exampleBP(s2,d2);
 if(![s1,d1,s2,d2].every(Number.isFinite))return null;
 return {a:s1+'/'+d1+' mmHg',b:s2+'/'+d2+' mmHg',aStatus:a.category,bStatus:b.category,aColor:a.color,bColor:b.color,changed:a.category!==b.category};
}
function comparisonSystemMarkup(left,right){
 const all=left.readings.map(r=>compareReferencePair(r,right.readings.find(v=>v.label===r.label),left.module)).filter(Boolean),ref=all.filter(p=>p.reference),changed=ref.filter(p=>p.change);
 const bp=comparePairContext(left,right);
 let html='<div class="system-analysis"><h4>Reference category comparison</h4><p class="system-coverage">'+(ref.length?changed.length+' changed bands · '+(ref.length-changed.length)+' stayed in the same band': 'No shared readings with applicable reference categories')+'</p>';
 if(bp)html+='<div class="compare-bp"><strong>Combined blood pressure pair</strong><div class="compare-pair"><div><small>A</small><strong>'+escapeHtml(bp.a)+'</strong><span class="analysis-status '+bp.aColor+'">'+escapeHtml(bp.aStatus)+'</span></div><div><small>B</small><strong>'+escapeHtml(bp.b)+'</strong><span class="analysis-status '+bp.bColor+'">'+escapeHtml(bp.bStatus)+'</span></div></div><p>'+ (bp.changed?'The simulated pair changed category.':'The simulated pair remained in the same category.')+' This grouped interpretation is separate from the individual-component counts.</p></div>';
 if(ref.length)html+=ref.map(comparePairMarkup).join('');
 else html+='<p>The numeric table below compares generated examples only. No clinical band comparison is available.</p>';
 if(all.length>ref.length)html+='<p class="muted">'+(all.length-ref.length)+' shared reading(s) have no applicable reference comparison; their numeric differences are shown separately below.</p>';
 return html+'</div>';
}
function jumpComparisonModule(i){
 if(!Number.isInteger(i)||!modules[i])return;
 compareModule=String(i);
 const target=$('compareContent');if(!target)return;
 target.innerHTML=comparisonContent();
 $('compared-module-'+i)?.scrollIntoView({behavior:'smooth',block:'start'});
}
function comparisonOverview(a,b){
 const d=comparisonAnalysisData(a,b);
 const text=d.shared.length?(d.comparable.length?'Only shared readings with reference bands in both reports contribute to the category counts.':'The shared readings have no applicable reference categories; only numerical differences can be compared.'):'These scans have no shared body systems, so reference categories cannot be compared.';
 return '<div class="comparison-insight"><h2>Comparison analysis</h2><div class="comparison-counts"><div><strong>'+d.comparable.length+'</strong><small>Shared reference readings</small></div><div><strong>'+d.changed.length+'</strong><small>Changed band</small></div><div><strong>'+d.unchanged+'</strong><small>Same band</small></div><div><strong>'+d.unclassified+'</strong><small>No band comparison</small></div></div><p>'+escapeHtml(text)+'</p><p><strong>Profile:</strong> '+(d.sameProfile?'Same entered height and weight in both examples.':'The entered height or weight differs between examples.')+' Fictional readings are generated independently of body measurements; their changes cannot be attributed to BMI, treatment or a real health change.</p>'+(d.changed.length?'<h3>Reference band changes</h3><div class="comparison-flow"><div><strong>'+d.into+'</strong><small>Outside → within</small></div><div><strong>'+d.out+'</strong><small>Within → outside</small></div><div><strong>'+d.different+'</strong><small>Other band change</small></div></div><div class="comparison-jumps">'+d.changed.map(p=>'<button class="comparison-jump" onclick="jumpComparisonModule('+p.module+')"><span><strong>'+escapeHtml(p.label)+'</strong><small>'+escapeHtml(modules[p.module])+' · '+escapeHtml(p.transition)+'</small></span><span class="jump-values"><span class="analysis-status '+p.ga.color+'">'+escapeHtml(p.a)+'</span><span aria-hidden="true">→</span><span class="analysis-status '+p.gb.color+'">'+escapeHtml(p.b)+'</span> <small>'+escapeHtml(p.unit)+'</small></span></button>').join('')+'</div>':d.comparable.length?'<p><strong>No reference bands changed.</strong> Numerical values may still differ; this is not evidence of stable health.</p>':'')+'<p class="muted">Direction is always A to B, even if A is the newer report. Band changes do not indicate medical improvement or deterioration.</p><button class="wide secondary" onclick="downloadComparisonPDF()">Download comparison summary PDF</button><p id="comparisonPdfStatus" class="muted" role="status"></p></div>';
}

let compareA=null,compareB=null,compareModule='all';
function comparisonDefaults(){
 if(reports.length<2)return;
 if(!reports.some(r=>r.id===compareA))compareA=reports[1].id;
 if(!reports.some(r=>r.id===compareB))compareB=reports[0].id;
 if(compareA===compareB)compareA=reports.find(r=>r.id!==compareB).id;
}
function openComparison(id=null){
 if(id!==null&&reports.length>=2){
  compareB=id;compareA=(reports.find(r=>r.id<id)||reports.find(r=>r.id!==id))?.id??null;
 }
 compareModule='all';show('Compare Reports');window.scrollTo(0,0);
}
function compareSelection(){
 compareA=Number($('compareA').value);compareB=Number($('compareB').value);compareModule='all';
 $('compareContent').innerHTML=comparisonContent();
}
function compareFilter(){compareModule=$('compareModule').value;$('compareContent').innerHTML=comparisonContent()}
function swapComparison(){[compareA,compareB]=[compareB,compareA];show('Compare Reports')}
function diffNumber(a,b,dp=1){
 const n=Number(b)-Number(a),rounded=Number(n.toFixed(dp));
 return (rounded>0?'+':'')+rounded.toFixed(dp);
}
function readDifference(a,b){
 if(!a||!b||a.unit!==b.unit)return '—';
 const precision=Math.max((String(a.value).split('.')[1]||'').length,(String(b.value).split('.')[1]||'').length);
 return diffNumber(a.value,b.value,precision);
}
function compareTable(rows,heading='Reading / unit'){
 return '<table class="compare-table"><thead><tr><th>'+heading+'</th><th>A</th><th>B</th><th>B − A</th></tr></thead><tbody>'+rows.map(row=>'<tr><th scope="row">'+escapeHtml(row.label)+'</th><td>'+escapeHtml(row.a)+'</td><td>'+escapeHtml(row.b)+'</td><td class="delta">'+escapeHtml(row.delta)+'</td></tr>').join('')+'</tbody></table>';
}
function compareReadingRows(a,b){
 const left=a||[],right=b||[],labels=[...new Set([...left,...right].map(v=>v.label))];
 return labels.map(label=>{const x=left.find(v=>v.label===label),y=right.find(v=>v.label===label);return {label:label+' ('+(x?.unit||y?.unit||'')+')',a:x?.value??'—',b:y?.value??'—',delta:readDifference(x,y)}});
}
function eventComparison(a,b,i){
 const left=a.events.filter(e=>e.module===i),right=b.events.filter(e=>e.module===i),names=[...new Set([...left,...right].map(e=>e.name))];
 if(!names.length)return '<p class="muted">No weighted spreadsheet event for this module.</p>';
 const status=e=>!e?'Not included':e.triggered?'Triggered':'Not triggered';
 return '<ul class="compare-events">'+names.map(name=>{const x=left.find(e=>e.name===name),y=right.find(e=>e.name===name);return '<li><strong>'+name+'</strong><p>A: '+status(x)+(x?' ('+x.weight+'% game weight)':'')+'<br>B: '+status(y)+(y?' ('+y.weight+'% game weight)':'')+'</p></li>'}).join('')+'</ul>';
}
function comparedModule(a,b,i){
 const left=a.panels.find(p=>p.module===i),right=b.panels.find(p=>p.module===i);
 if(!left||!right)return '<div class="scan-result"><h3>'+modules[i]+'</h3><p class="muted">Not comparable: '+(!left&&!right?'not included in either report':!left?'not included in report A':'not included in report B')+'.</p></div>';
 const organIds=[...new Set([...(left.organs||[]),...(right.organs||[])].map(o=>o.id))];
 return '<div class="scan-result report-module" id="compared-module-'+i+'"><h3>'+modules[i]+'</h3>'+comparisonSystemMarkup(left,right)+compareTable(compareReadingRows(left.readings,right.readings))+'<details class="compare-details"><summary>Organ signals ('+organIds.length+' structures)</summary>'+organIds.map(id=>{const o=organs.find(o=>o[0]===id),x=left.organs.find(v=>v.id===id),y=right.organs.find(v=>v.id===id);return '<h4>'+o[2]+'</h4>'+compareTable(compareReadingRows(x?.signals,y?.signals),'Demo signal / unit')}).join('')+'</details><details class="compare-details"><summary>Fictional event comparison</summary>'+eventComparison(a,b,i)+'</details></div>';
}
function comparisonContent(){
 const a=reports.find(r=>r.id===compareA),b=reports.find(r=>r.id===compareB);
 if(!a||!b||a.id===b.id)return '<p class="notice">Select two different saved reports.</p>';
 const includedA=a.panels.map(p=>p.module),includedB=b.panels.map(p=>p.module),shared=includedA.filter(i=>includedB.includes(i)),union=[...new Set([...includedA,...includedB])];
 const metrics=[['Height (cm)',a.profile.m*100,b.profile.m*100],['Weight (lb)',a.profile.k/.45359237,b.profile.k/.45359237],['Calculated BMI',a.profile.bmi,b.profile.bmi]];
 return '<div class="compare-summary"><p><strong>A · #'+a.id+' '+a.kind+'</strong><br><small>'+escapeHtml(a.date)+'</small></p><p><strong>B · #'+b.id+' '+b.kind+'</strong><br><small>'+escapeHtml(b.date)+'</small></p></div><p class="coverage">'+shared.length+' shared modules · '+(union.length-shared.length)+' included in only one report</p><p class="notice">Positive and negative differences are arithmetic only. These fictional readings do not indicate improvement, deterioration, diagnosis or health status.</p>'+comparisonOverview(a,b)+'<h2>Example body profile</h2>'+compareTable(metrics.map(([label,x,y])=>({label,a:x.toFixed(1),b:y.toFixed(1),delta:diffNumber(x.toFixed(1),y.toFixed(1))})),'Measurement')+'<p class="muted">A: '+categories[band(a.profile.bmi)]+' · B: '+categories[band(b.profile.bmi)]+'</p><h2>Module comparison</h2><label>Filter module<select id="compareModule" onchange="compareFilter()"><option value="all">All modules included in either report</option>'+union.slice().sort((x,y)=>x-y).map(i=>'<option value="'+i+'" '+(String(i)===compareModule?'selected':'')+'>'+modules[i]+(shared.includes(i)?'':' (one report only)')+'</option>').join('')+'</select></label>'+(shared.length?'':'<p class="muted">There are no shared modules. Only the example body profile can be compared.</p>')+(compareModule==='all'?union.slice().sort((x,y)=>x-y):union.includes(Number(compareModule))?[Number(compareModule)]:union.slice().sort((x,y)=>x-y)).map(i=>comparedModule(a,b,i)).join('');
}
function comparisonPage(){
 if(reports.length<2)return notice+'<p>Save at least two fictional scans or dashboard snapshots to compare.</p><button class="wide" onclick="show(\'Full Body Scan\')">Run a scan</button><button class="wide secondary" onclick="show(\'History\')">Report history</button>';
 comparisonDefaults();const opts=id=>reports.map(r=>'<option value="'+r.id+'" '+(r.id===id?'selected':'')+'>#'+r.id+' '+r.kind+' - '+escapeHtml(r.date)+'</option>').join('');
 return notice+'<div class="compare-select"><label>Report A<select id="compareA" onchange="compareSelection()">'+opts(compareA)+'</select></label><label>Report B<select id="compareB" onchange="compareSelection()">'+opts(compareB)+'</select></label></div><button class="secondary wide" onclick="swapComparison()">Swap A and B</button><div id="compareContent">'+comparisonContent()+'</div><button class="wide secondary" onclick="show(\'History\')">Back to history</button>';
}
// Opt-in persistence of saved report snapshots only. No network or account sync.
// All restored fields are validated against the trusted in-app catalog.
const HISTORY_KEY='plass-body-diagnostics:reports:v1';
let historyEnabled=false,historyRaw=null,historyStatus='',historyBlocked=false,nextReportId=1;
function storedNumeric(value){
 if(typeof value!=='string'||!/^[-+]?\d+(?:\.\d+)?$/.test(value)||!Number.isFinite(Number(value))||Math.abs(Number(value))>1e8)throw Error('Invalid reading');
 return value;
}
function restorePanels(panels){
 if(!Array.isArray(panels)||!panels.length||panels.length>modules.length)throw Error('Invalid panels');
 const used=new Set();
 return panels.map(panel=>{
  const i=panel.module;
  if(!Number.isInteger(i)||i<0||i>=modules.length||used.has(i))throw Error('Invalid module');used.add(i);
  const config=modulePanels[i].readings,expected=organs.filter(o=>o[1]===i);
  if(!Array.isArray(panel.readings)||panel.readings.length!==config.length||!Array.isArray(panel.organs)||panel.organs.length!==expected.length)throw Error('Invalid panel contents');
  return {module:i,readings:config.map((row,j)=>({label:row[0],unit:row[1],value:storedNumeric(panel.readings[j]?.value)})),organs:expected.map(o=>{
   const entry=panel.organs.find(v=>v.id===o[0]);if(!entry||!Array.isArray(entry.signals)||entry.signals.length!==2)throw Error('Invalid organ signals');
   return {id:o[0],signals:[o[5],o[6]].map((label,j)=>({label,unit:'demo units',value:storedNumeric(entry.signals[j]?.value)}))};
  })};
 });
}
function restoreReport(r){
 if(!Number.isSafeInteger(r.id)||r.id<1||typeof r.date!=='string'||r.date.length>120)throw Error('Invalid report');
 const m=r.profile?.m,k=r.profile?.k;
 if(!Number.isFinite(m)||!Number.isFinite(k)||m<=0||k<=0||!Number.isFinite(k/(m*m)))throw Error('Invalid profile');
 const panels=restorePanels(r.panels),moduleIds=panels.map(p=>p.module);
 const kind=r.kind==='Dashboard snapshot'&&panels.length===modules.length?'Dashboard snapshot':panels.length===modules.length?'Full body scan':panels.length===1?modules[panels[0].module]+' scan':null;
 if(!kind||!Array.isArray(r.events)||r.events.length>matrix.length)throw Error('Invalid report type');
 const used=new Set();
 const events=r.events.map(e=>{
  const row=matrix.find(v=>v[0]===e.name);
  if(!row||!moduleIds.includes(row[2])||used.has(e.name)||!row[1].includes(e.weight)||typeof e.triggered!=='boolean')throw Error('Invalid fictional event');used.add(e.name);
  return {name:row[0],module:row[2],weight:e.weight,triggered:e.triggered};
 });
 const trend=Array.isArray(r.trend)?r.trend:[];
 if(trend.length>MAX_TREND)throw Error('Invalid trend');
 return {id:r.id,date:r.date,kind,profile:{m,k,bmi:k/(m*m)},panels,events,trend:trend.map(t=>{
  if(!Number.isFinite(t.time)||!Number.isSafeInteger(t.cycle)||t.cycle<1||Math.abs(t.time)>8.64e15)throw Error('Invalid trend sample');
  return {time:t.time,cycle:t.cycle,panels:restorePanels(t.panels)};
 })};
}
function loadSavedHistory(){
 try{
  historyRaw=localStorage.getItem(HISTORY_KEY);
  if(historyRaw===null)return;
  const data=JSON.parse(historyRaw);
  if(data?.version!==1||!Array.isArray(data.reports)||data.reports.length>100)throw Error('Invalid history');
  const restored=data.reports.map(restoreReport),ids=new Set(restored.map(r=>r.id));
  if(ids.size!==restored.length)throw Error('Duplicate report ID');
  reports=restored.sort((a,b)=>b.id-a.id);activeReport=reports[0]||null;nextReportId=Math.max((reports[0]?.id||0)+1,Number.isSafeInteger(data.nextId)&&data.nextId>0?data.nextId:1);historyEnabled=true;
  historyStatus='Restored '+reports.length+' saved fictional reports from this browser.';
 }catch(e){historyEnabled=false;historyBlocked=true;historyStatus='Saved history could not be read. You can remove the saved copy in History; otherwise it is left unchanged.'}
}
function writeSavedHistory(list=reports){
 try{
  if(localStorage.getItem(HISTORY_KEY)!==historyRaw)throw Error('History changed in another tab');
  if(list.length>100)throw Error('Report limit');
  const raw=JSON.stringify({version:1,nextId:nextReportId,reports:list});
  localStorage.setItem(HISTORY_KEY,raw);historyRaw=raw;historyStatus='Saved locally: '+list.length+' fictional report'+(list.length===1?'':'s')+'.';return true;
 }catch(e){historyStatus='Could not save this update. Browser storage may be full, unavailable, or changed in another tab. The current report remains in this session.';return false}
}
function enableHistory(){
 if(historyBlocked){historyStatus='Remove the unreadable saved copy or reload before enabling storage.';show('History');return}
 if(!confirm('Save fictional reports, including entered body measurements, in this browser? This is not encrypted. Other users of this device or pages on the same website may access it. No reports are sent to PLASS.'))return;
 if(writeSavedHistory()){historyEnabled=true;historyBlocked=false}
 show('History');
}
function removeSavedHistory(){
 try{
  localStorage.removeItem(HISTORY_KEY);
  historyRaw=null;historyEnabled=false;historyBlocked=false;historyStatus='Local saved copy removed. Reports currently open remain in this session.';return true;
 }catch(e){historyStatus='Could not remove the browser copy. Use your browser site-data settings to remove it.';return false}
}
function disableHistory(){
 if(!confirm('Stop local saving and remove the saved browser copy? Reports in this open session will remain until you close, reload or delete them.'))return;
 removeSavedHistory();show('History');
}
function storageControls(){
 return '<div class="scan-result storage-panel"><h2>Report storage</h2><p><strong>'+(historyEnabled?'Local saving enabled':'Session only (default)')+'</strong></p><p>Optional local saving stores report snapshots, including entered example measurements, in this browser. It is not encrypted, not synced and not uploaded. On a shared device, leave it off. Storage is limited to up to 100 reports or available browser capacity, whichever is lower.</p>'+(historyEnabled||historyBlocked?'<button class="wide secondary" onclick="disableHistory()">Stop saving and remove browser copy</button>':'<button class="wide secondary" onclick="enableHistory()">Enable local report saving</button>')+'<p class="muted" role="status">'+escapeHtml(historyStatus)+'</p></div>';
}
function deleteOneReport(id){
 const r=reports.find(v=>v.id===id);if(!r||!confirm('Delete fictional report #'+id+'?'))return;
 const next=reports.filter(v=>v.id!==id);
 if(historyBlocked){historyStatus='Local history could not be changed. Reload or remove the saved browser copy first.';show('History');return}if(historyEnabled&&!writeSavedHistory(next)){show('History');return}
 reports=next;if(activeReport?.id===id)activeReport=reports[0]||null;
 if(compareA===id)compareA=null;if(compareB===id)compareB=null;
 show('History');
}
if(typeof window.addEventListener==='function')window.addEventListener('storage',event=>{
 if(event.key!==HISTORY_KEY&&event.key!==null)return;
 historyEnabled=false;historyBlocked=true;historyStatus='Local history changed in another tab. This tab will not overwrite that copy; reload to see the saved history.';
 if(currentPage==='History')show('History');
});
function historyPage(){return notice+storageControls()+(reports.length>=2?'<button class="wide" onclick="openComparison()">Compare reports</button>':'')+(reports.length?reports.map(r=>'<div class="scan-result"><strong>'+r.kind+' #'+r.id+'</strong><p>'+escapeHtml(r.date)+'</p><p class="muted">'+r.panels.length+' modules · '+r.panels.reduce((total,panel)=>total+panel.readings.length,0)+' module readings · '+r.panels.reduce((total,panel)=>total+panel.organs.reduce((n,o)=>n+o.signals.length,0),0)+' organ demo signals</p><button class="wide secondary" onclick="openReport('+r.id+')">View fictional report</button><button class="wide secondary" onclick="deleteOneReport('+r.id+')">Delete report</button></div>').join('')+'<button class="wide secondary" onclick="clearReports()">Delete all reports</button>':'<p>No fictional reports in this session.</p>')}
function clearReports(){if(!confirm('Delete all fictional reports from this session and this browser? Downloaded PDFs are not deleted.'))return;if((historyEnabled||historyBlocked||historyRaw!==null)&&!removeSavedHistory()){show('History');return}reports=[];activeReport=null;compareA=null;compareB=null;compareModule='all';nextReportId=1;historyStatus='All fictional reports deleted. Local saving is off.';show('History')}
function openReport(id){activeReport=reports.find(r=>r.id===id);show('Reports')}
function dashboard(){
 return notice+bodyVisual()+'<p>Virtual sensors: '+checked.size+'/11</p>'+(profile?'<p>Example BMI: <strong>'+fmt(profile.bmi)+'</strong></p>':'<p>No example profile entered.</p>')+prerequisites()+'<h2>Virtual monitoring</h2><p id="dashlog" aria-live="polite" style="white-space:pre-line">Waiting for virtual monitoring.</p><div class="actions"><button onclick="paused=!paused;this.textContent=paused?\'▶ Resume\':\'Ⅱ Pause\';tick(!paused)">'+(paused?'▶ Resume':'Ⅱ Pause')+'</button><button class="secondary" onclick="tick(true)" '+(!ready()?'disabled':'')+'>Refresh scan</button></div><button class="wide" onclick="saveDash()" '+(!ready()?'disabled':'')+'>Save fictional report</button>'+trendSection()+'<div id="dashEvents"></div><button class="wide secondary" onclick="scanSelection=null;show(\'Full Body Scan\')">Full Body Scan</button>';
}
function tick(force=false){if(!ready()){$('dashlog').textContent='Waiting for calibration and example profile.';return}const changed=!paused||force||!lastEvents||!lastPanels;if(changed){lastEvents=events();lastPanels=driftPanel(samplePanels(),lastPanels);cycle++;recordTrend()}
 $('dashlog').textContent='Virtual cycle '+cycle+' · '+(paused?'Paused':'Simulated');
 const container=$('dashEvents');
 if(!changed&&container.innerHTML)return;
 renderTrend();
 const open=container.querySelectorAll?Array.from(container.querySelectorAll('details[open]')).map(el=>el.dataset.module):[];
 container.innerHTML=lastPanels.map(panel=>'<details class="scan-result" data-module="'+panel.module+'" '+(open.includes(String(panel.module))?'open':'')+'><summary>'+modules[panel.module]+' · '+panel.readings.length+' sample readings</summary>'+panelMarkup(panel)+'<h4>Fictional events</h4>'+scenarioMarkup(lastEvents.filter(e=>e.module===panel.module))+'</details>').join('');
}
function saveDash(){if(!ready())return;if(!lastEvents)tick(true);saveReport(lastEvents.map(e=>({...e})),'Dashboard snapshot',lastPanels,trends);show('Reports')}
loadSavedHistory();
show('Welcome');
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(e=>console.warn('Offline setup unavailable',e));
