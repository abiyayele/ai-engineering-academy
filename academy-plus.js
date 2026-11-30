(function(){
'use strict';
let lessonRecords={},courseRecords=[],enrollmentRecords=[],certificateRecords=[];
const h=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const message=(t)=>alert(t);
const adminOnly=()=>!!person&&!!instructor;
const safeVideoLink=u=>{try{let x=new URL(u);return x.protocol==='https:'?x.href:''}catch{return ''}};
const lessonKey=(w,l)=>'w'+(w+1)+'l'+(l+1);
const record=(w,l)=>lessonRecords[lessonKey(w,l)];
async function hydrate(){
 if(!api)return;
 try{
  const {data,error}=await api.from('lesson_content').select('*').order('lesson_id');
  if(error)throw error;
  lessonRecords=Object.fromEntries((data||[]).map(x=>[x.lesson_id,x]));
  if(person){
   const {data:e}=await api.from('enrollments').select('*');
   enrollmentRecords=e||[];
   const {data:c}=await api.from('certificates').select('*');
   certificateRecords=c||[];
  }else{enrollmentRecords=[];certificateRecords=[]}
  if(instructor){
   const {data:co}=await api.from('courses').select('*');
   courseRecords=co||[];
  }
  draw();
 }catch(e){console.error('Academy course load:',e)}
}
const originalDraw=draw;
draw=function(){
 originalDraw();
 const navEl=document.getElementById('nav');
 if(instructor && !document.getElementById('academyAdminTab')){
  const btn=document.createElement('button');btn.id='academyAdminTab';btn.textContent='Course Admin';btn.onclick=()=>nav('admin');navEl.appendChild(btn)
 }
 if(!instructor)document.getElementById('academyAdminTab')?.remove();
 if(page==='admin'){
  $('main').innerHTML=adminOnly()?adminPage():'<div class="note">Instructor permission required.</div>';
  wireAdmin();
 }else if(page==='lesson'){
  appendLessons();
 }else if(page==='dashboard'){
  appendCertificates();
 }else if(page==='instructor'&&adminOnly()){
  appendStudentManagement();
 }
};
function appendLessons(){
 const container=$('main');if(!container)return;
 const cards=[...container.querySelectorAll('.lesson')];
 cards.forEach((card,l)=>{
  const rec=record(week,l);if(!rec){if(api){card.innerHTML='<div class="note">This lesson has not been published by the instructor yet.</div>';}return;}
  const objectives=Array.isArray(rec.objectives)?rec.objectives:[];
  const plan=rec.plan&&typeof rec.plan==='object'?rec.plan:{};
  const agenda=Array.isArray(plan.agenda)?plan.agenda:[];
  const resources=Array.isArray(plan.resources)?plan.resources:[];
  const detail=document.createElement('div');detail.className='lesson-plan';
  let html='<details style="margin-top:18px;border-top:1px solid #354c65;padding-top:12px" open><summary style="cursor:pointer;color:var(--accent);font-weight:750">Detailed lesson plan · '+h(plan.duration_minutes||120)+' minutes</summary>';
  html+='<h4>Learning objectives</h4><ol>'+objectives.map(x=>'<li>'+h(x)+'</li>').join('')+'</ol>';
  html+='<h4>Instructor-led learning sequence</h4><ol>'+agenda.map(a=>'<li><b>'+h(a.segment)+' ('+h(a.minutes)+' min)</b><p>'+h(a.instructions)+'</p></li>').join('')+'</ol>';
  if(plan.assessment)html+='<h4>Assessment and acceptance criteria</h4><p>'+h(plan.assessment.task||'')+'</p><ul>'+(plan.assessment.criteria||[]).map(x=>'<li>'+h(x)+'</li>').join('')+'</ul>';
  html+='<h4>Independent assignment</h4><p>'+h(plan.homework||'')+'</p>';
  if(resources.length)html+='<h4>External resources</h4>'+resources.map(x=>'<p><a class="link" target="_blank" rel="noopener noreferrer" href="'+h(x.url)+'">'+h(x.label)+'</a></p>').join('');
  if(rec.video_url){const link=safeVideoLink(rec.video_url);if(link)html+='<p><a class="link" target="_blank" rel="noopener noreferrer" href="'+h(link)+'">▶ Watch lesson video</a></p>'}
  if(rec.video_path)html+='<button type="button" class="view-video" data-path="'+h(rec.video_path)+'">▶ Play uploaded lesson video</button>';
  html+='</details>';
  detail.innerHTML=html;card.appendChild(detail);
  detail.querySelectorAll('.view-video').forEach(button=>button.onclick=async()=>{
   if(!person)return openAuth('login');
   const {data,error}=await api.storage.from('academy-videos').createSignedUrl(button.dataset.path,3600);
   if(error)return message(error.message);
   window.open(data.signedUrl,'_blank','noopener,noreferrer');
  });
 });
}
function appendCertificates(){
 if(!person)return;
 const c=certificateRecords.find(x=>x.user_id===person.id);
 const block=document.createElement('section');block.className='card';block.innerHTML='<h2>Certificate of completion</h2>'+(c?'<p>Certificate issued on '+h(new Date(c.issued_at).toLocaleDateString())+'. Certificate code: <code>'+h(c.certificate_code)+'</code></p><button id="printMyCertificate" class="primary">Print certificate</button>':'<p>Complete all 36 lessons and have all 12 weekly projects approved. An instructor can then issue your certificate.</p>');
 $('main').appendChild(block);
 if(c)$('printMyCertificate').onclick=()=>printCertificate(profile?.name||person.email,c);
}
function printCertificate(name,c){
 const section=document.createElement('div');section.innerHTML='<div style="font-family:Georgia,serif;text-align:center;padding:80px 55px;border:12px double #375d69;color:#12243a;background:white;max-width:1000px;margin:40px auto"><h1 style="font-size:45px">Certificate of Completion</h1><p style="font-size:22px">AI Engineering Academy</p><p>This certificate is proudly presented to</p><h2 style="font-size:38px">'+h(name)+'</h2><p>For successfully completing the 12-week AI Systems Engineering course</p><p style="margin-top:60px">Issued '+h(new Date(c.issued_at).toLocaleDateString())+'</p><small>Certificate code: '+h(c.certificate_code)+'</small></div>';
 const wnd=window.open('','_blank');if(!wnd)return message('Allow popups to print a certificate');
 wnd.document.open();wnd.document.write('<!doctype html><html><head><title>Certificate</title></head><body>'+section.innerHTML+'</body></html>');wnd.document.close();wnd.focus();wnd.print();
}
function adminPage(){
 const course=courseRecords.find(x=>x.id==='ai-engineering')||{};
 return '<div class="kicker">Instructor / Course management</div><h1>Academy administration</h1><p>Manage your course content, lesson videos, student enrollments and completion certificates.</p>'+
 '<section class="card"><h2>Course settings</h2><form id="courseSettings"><label>Title<input name="title" value="'+h(course.title||'AI Engineering Academy')+'" required maxlength="200"></label><label>Course description<textarea name="description" maxlength="4000">'+h(course.description||'')+'</textarea></label><label><input name="published" type="checkbox" style="width:auto" '+(course.published!==false?'checked':'')+'> Published to students</label><button class="primary">Save course</button></form></section>'+
 '<section class="card"><h2>Edit any lesson</h2><label>Choose lesson<select id="editLesson" style="display:block;width:100%;padding:12px;background:#0b192c;color:white;border:1px solid #405470;border-radius:8px;margin-top:8px">'+units.flatMap((u,w)=>u[2].map((l,i)=>'<option value="'+lessonKey(w,i)+'">Week '+(w+1)+', Lesson '+(i+1)+' — '+h(l[0])+'</option>')).join('')+'</select></label><div id="lessonEditor"></div></section>'+
 '<section class="card"><h2>Student enrollment and certificates</h2><p>Suspend or activate course access. Certificates require 36 completed lessons and 12 approved projects.</p><div id="enrollmentTable">'+studentRows()+'</div></section>';
}
function studentRows(){
 if(!cohort.length)return '<p>No student profiles available.</p>';
 return cohort.map(s=>{
  const e=enrollmentRecords.find(x=>x.user_id===s.id),c=certificateRecords.find(x=>x.user_id===s.id);
  const a=allSubs.filter(x=>x.user_id===s.id&&x.status==='approved').length;
  return '<div class="sub"><div class="inline"><div><b>'+h(s.name||s.id)+'</b><p>'+h(s.count)+'/36 lessons · '+a+'/12 projects approved · '+(c?'Certified':'Not certified')+'</p></div><div><select data-user="'+h(s.id)+'" class="enrollment-select" style="padding:8px;background:#0b192c;color:white"><option value="active" '+(e?.status==='active'?'selected':'')+'>Active</option><option value="suspended" '+(e?.status==='suspended'?'selected':'')+'>Suspended</option><option value="completed" '+(e?.status==='completed'?'selected':'')+'>Completed</option></select> <button class="issue-cert" data-user="'+h(s.id)+'">Issue certificate</button></div></div></div>';
 }).join('')
}
function appendStudentManagement(){
 const el=document.createElement('section');el.className='card';el.innerHTML='<h2>Enrollment and certification</h2>'+studentRows();$('main').appendChild(el);wireStudents(el);
}
function wireStudents(root){
 root.querySelectorAll('.enrollment-select').forEach(el=>el.onchange=async()=>{
  let {error}=await api.rpc('manage_student_enrollment',{p_user:el.dataset.user,p_status:el.value});
  if(error)message(error.message);else await Promise.all([reload(),hydrate()]);
 });
 root.querySelectorAll('.issue-cert').forEach(button=>button.onclick=async()=>{
  if(!confirm('Issue completion certificate? This requires 36 lessons and 12 approved projects.'))return;
  let {error}=await api.rpc('issue_course_certificate',{p_user:button.dataset.user});
  if(error)return message(error.message);
  message('Certificate issued.');await Promise.all([reload(),hydrate()]);
 });
}
function wireAdmin(){
 if(!adminOnly())return;
 $('courseSettings').onsubmit=async ev=>{
  ev.preventDefault();const f=ev.currentTarget;
  const {error}=await api.from('courses').update({title:f.elements.title.value.trim(),description:f.elements.description.value.trim(),published:f.elements.published.checked}).eq('id','ai-engineering');
  if(error)return message(error.message);message('Course saved');await hydrate();
 };
 $('editLesson').onchange=fillEditor;
 fillEditor();wireStudents($('enrollmentTable'));
}
function fillEditor(){
 const key=$('editLesson').value,rec=lessonRecords[key]||{};
 const plan=rec.plan||{};
 const agenda=Array.isArray(plan.agenda)?plan.agenda:[];
 $('lessonEditor').innerHTML='<form id="lessonEditForm"><label>Lesson title<input name="title" required maxlength="200" value="'+h(rec.title||'')+'"></label><label>Overview<textarea name="overview" required>'+h(rec.overview||'')+'</textarea></label><label>Learning objectives (one per line)<textarea name="objectives" rows="4">'+h((rec.objectives||[]).join('\n'))+'</textarea></label><label>Instructor preparation (one per line)<textarea name="prep">'+h((plan.prep||[]).join('\n'))+'</textarea></label><label>Teaching agenda (one segment per line, format: minutes | title | instructions)<textarea name="agenda" rows="10">'+h(agenda.map(x=>x.minutes+' | '+x.segment+' | '+x.instructions).join('\n'))+'</textarea></label><label>Homework<textarea name="homework">'+h(plan.homework||'')+'</textarea></label><label>Video URL (YouTube, Vimeo or other HTTPS source)<input name="video_url" value="'+h(rec.video_url||'')+'" type="url"></label><label>Resource links (each line: label | https://url)<textarea name="resources">'+h((rec.resources||[]).map(x=>x.label+' | '+x.url).join('\n'))+'</textarea></label><label>Upload a lesson video (MP4/WebM, max 50 MB)<input name="video" type="file" accept="video/mp4,video/webm"></label><label><input type="checkbox" name="published" style="width:auto" '+(rec.published!==false?'checked':'')+'> Publish lesson</label><div class="actions"><button type="submit" class="primary">Save lesson</button><button type="button" id="previewLesson">Preview student view</button></div></form><p id="editorResult" role="status"></p>';
 $('previewLesson').onclick=()=>{const match=key.match(/^w(\d+)l(\d+)$/);week=Number(match[1])-1;nav('lesson')};
 $('lessonEditForm').onsubmit=saveLesson;
}
async function saveLesson(ev){
 ev.preventDefault();const f=ev.currentTarget,key=$('editLesson').value,old=lessonRecords[key]||{};
 const lines=s=>s.split('\n').map(x=>x.trim()).filter(Boolean);
 const agenda=lines(f.elements.agenda.value).map(x=>{const parts=x.split('|').map(z=>z.trim());return{minutes:Number(parts[0])||10,segment:parts[1]||'Activity',instructions:parts.slice(2).join(' | ')||'Instructor-led activity'}});
 const resources=lines(f.elements.resources.value).map(x=>{const p=x.split('|').map(y=>y.trim());return {label:p[0],url:p[1]||''}}).filter(x=>safeVideoLink(x.url));
 const videoUrl=f.elements.video_url.value.trim();
 if(videoUrl&&!safeVideoLink(videoUrl))return message('Video URL must use HTTPS');
 const nextPlan={...(old.plan||{}),agenda,prep:lines(f.elements.prep.value),homework:f.elements.homework.value};
 let videoPath=old.video_path||'';
 const video=f.elements.video.files[0];
 if(video){
  if(video.size>50*1024*1024)return message('Video must be 50 MB or smaller.');
  if(!['video/mp4','video/webm'].includes(video.type))return message('Only MP4 or WebM videos are accepted.');
  videoPath=key+'/'+Date.now()+'-'+video.name.replace(/[^a-zA-Z0-9._-]/g,'_');
  const {error:uploadError}=await api.storage.from('academy-videos').upload(videoPath,video,{contentType:video.type,upsert:false});
  if(uploadError)return message(uploadError.message);
 }
 const {error}=await api.from('lesson_content').update({title:f.elements.title.value.trim(),overview:f.elements.overview.value.trim(),objectives:lines(f.elements.objectives.value),plan:nextPlan,video_url:videoUrl,video_path:videoPath,resources,published:f.elements.published.checked,updated_at:new Date().toISOString()}).eq('lesson_id',key);
 if(error)return message(error.message);message('Lesson updated');await hydrate();
}
const priorReload=reload;
reload=async function(){await priorReload();await hydrate()};
if(api)hydrate();else {
 // Wait for the existing sign-in SDK initialization without blocking course browsing.
 const poll=window.setInterval(()=>{if(api){window.clearInterval(poll);hydrate()}},500);
 window.setTimeout(()=>window.clearInterval(poll),15000);
}
})();