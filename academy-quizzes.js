(function(){
'use strict';
const h=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let quizRenderId=0;
const earlierDraw=draw;
draw=function(){
 earlierDraw();
 if(page==='lesson'&&person&&api){renderQuizzes(++quizRenderId)}
 if(page==='admin'&&instructor&&api){attachQuizEditor()}
};
async function renderQuizzes(id){
 const elements=[...$('main').querySelectorAll('article.lesson')];
 const targetWeek=week;
 for(let l=0;l<elements.length;l++){
  const card=elements[l];if(!card)continue;
  const key='w'+(targetWeek+1)+'l'+(l+1);
  const placeholder=document.createElement('section');
  placeholder.className='note';placeholder.innerHTML='<b>Knowledge check</b><p>Loading this lesson’s self-check question…</p>';
  card.appendChild(placeholder);
  try{
   const {data,error}=await api.rpc('get_lesson_quiz',{p_lesson:key});
   if(id!==quizRenderId||page!=='lesson'||week!==targetWeek)return;
   if(error)throw error;
   if(!data){placeholder.remove();continue}
   placeholder.innerHTML='<h4>Knowledge check</h4><p>'+h(data.prompt)+'</p><form class="quiz-check">'+(data.choices||[]).map((text,index)=>'<label style="margin:5px 0"><input type="radio" name="answer" required value="'+index+'" style="width:auto"> '+h(text)+'</label>').join('')+'<button class="primary" type="submit">Check answer</button><p class="quiz-result" aria-live="polite"></p></form>';
   const form=placeholder.querySelector('form');
   form.onsubmit=async e=>{
    e.preventDefault();
    let choice=Number(new FormData(form).get('answer'));
    const {data:result,error:answerError}=await api.rpc('submit_lesson_answer',{p_quiz:data.id,p_answer:choice});
    const p=form.querySelector('.quiz-result');
    p.textContent=answerError?answerError.message:(result.correct?'✓ Correct! ':'Not quite. ')+(result?.explanation||'');
   };
  }catch(e){if(id===quizRenderId)placeholder.innerHTML='<p>Knowledge check unavailable: '+h(e.message)+'</p>'}
 }
}
async function attachQuizEditor(){
 const editor=$('lessonEditor');
 if(!editor)return;
 const wrap=document.createElement('section');wrap.className='card';wrap.style.marginTop='16px';wrap.id='quizEditor';
 wrap.innerHTML='<h3>Lesson self-check question</h3><div id="quizFields"><p>Loading…</p></div>';editor.after(wrap);
 const select=$('editLesson');
 select.addEventListener('change',()=>loadEditorQuiz(select.value));
 await loadEditorQuiz(select.value);
}
async function loadEditorQuiz(key){
 const field=$('quizFields');if(!field)return;
 const {data,error}=await api.from('lesson_quizzes').select('*').eq('lesson_id',key).maybeSingle();
 if(error){field.textContent=error.message;return}
 const q=data||{};
 field.innerHTML='<form id="quizEditForm"><label>Question<textarea name="prompt" required>'+h(q.prompt||'')+'</textarea></label>'+
 [0,1,2,3].map(i=>'<label>Option '+(i+1)+'<input name="option'+i+'" required value="'+h(q.choices?.[i]||'')+'"></label>').join('')+
 '<label>Correct option (1–4)<input type="number" name="correct" min="1" max="4" required value="'+(Number(q.correct_index??0)+1)+'"></label>'+
 '<label>Explanation<textarea name="explanation">'+h(q.explanation||'')+'</textarea></label>'+
 '<label><input type="checkbox" name="published" style="width:auto" '+(q.published!==false?'checked':'')+'> Publish knowledge check</label><button class="primary">Save self-check</button></form>';
 $('quizEditForm').onsubmit=async e=>{
  e.preventDefault();const f=e.currentTarget;
  const entry={lesson_id:$('editLesson').value,prompt:f.elements.prompt.value.trim(),choices:[0,1,2,3].map(i=>f.elements['option'+i].value.trim()),correct_index:Number(f.elements.correct.value)-1,explanation:f.elements.explanation.value.trim(),published:f.elements.published.checked};
  const {error}=await api.from('lesson_quizzes').upsert(entry,{onConflict:'lesson_id'});
  if(error)return alert(error.message);
  alert('Knowledge check saved.');
 };
}
})();