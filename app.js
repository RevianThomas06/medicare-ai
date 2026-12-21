'use strict';
const query={specialty:'General consultation',format:'In person',language:'Any'};
let doctor=Model.roster[0], day=16, slot='', bookings=[], remindersOn=true;
const format=t=>new Date(t).toLocaleString('en-GB',{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',timeZone:'UTC'});
function render(){
  if(page===0){
    const options=Model.matches(query);
    show('Request an appointment','Browse a fictional clinic by visit type, format and language.',
      pair(panel('Visit preferences',
        choose('Type of visit','specialty',['General consultation','Follow-up visit'],query.specialty)+
        choose('Format','format',['In person','Video'],query.format)+
        choose('Preferred language','language',['Any','English','Tamil','Hindi','French'],query.language)+
        '<p class="info">This scheduling demo uses your selections only. It does not collect symptoms or provide medical advice.</p>'),
      panel('Available practitioners',options.length?options.map(p=>
        `<div class="doctor"><div>${pill(p.format)}<h3>${p.name}</h3><p>${p.specialty} · ${p.languages.join(' and ')}</p></div></div>`+
        row('June openings',p.days.join(', '))+actions(button('Choose a time →','choose','primary',p.name))).join(''):
        '<p>No match for these preferences. Try a different format or choose Any language.</p>')));
  } else if(page===1){
    const available=Model.slots(doctor,day,bookings);
    show('Choose a time','The example clinic runs on a fixed June 2026 calendar in UTC.',
      pair(panel('June 2026','<div class="week">'+['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d,i)=>
        `<button data-action="day" data-value="${i+15}" aria-pressed="${i+15===day}" ${doctor.days.includes(i+15)?'':'disabled'}>${d}<b>${i+15}</b></button>`).join('')+'</div>'+
        (available.length?actions(...available.map(t=>button(t,'slot',slot===t?'primary':'',t))):'<p>No times left on this date.</p>')),
      panel('Review appointment',pill(doctor.format)+'<h3>'+doctor.name+'</h3><p>'+doctor.specialty+'</p>'+
        row('Date',day+' June 2026')+row('Time',slot||'Select a slot')+
        actions(button('Reserve demo slot','reserve','primary'),button('Back','go','',0)))),'');
  } else {
    show('Appointment reminders','Preview two reminders for each visit. No messages leave your device.',
      bookings.length?`<div class="pair">${bookings.map(b=>panel(format(b.at),pill(b.format)+'<h3>'+b.name+'</h3><p>'+b.specialty+'</p>'+
        (remindersOn?Model.reminders(b).map(r=>row(r.hours+' hours before',format(r.at))).join(''):'<p>Reminders paused</p>')+
        actions(button('Cancel visit','cancel','',b.at)))).join('')}</div>`:
        panel('No appointments yet','<p>Reserve an opening to preview reminders.</p>'+actions(go('Start a request',0))),
        button(remindersOn?'Pause reminders':'Resume reminders','toggle'));
  }
}
document.addEventListener('change',e=>{
  if(Object.hasOwn(query,e.target.name)){ query[e.target.name]=e.target.value; render(); }
});
function act(action,value){
  if(action==='choose'){
    doctor=Model.roster.find(d=>d.name===value);
    day=doctor.days[0];slot='';navigate(1);return;
  }
  if(action==='day'){ day=Number(value);slot=''; }
  if(action==='slot') slot=value;
  if(action==='reserve'){
    try{ bookings=Model.reserve(bookings,doctor.name,day,slot); }
    catch(err){ notice(err.message);return; }
    slot='';navigate(2);notice('Demo slot reserved.');return;
  }
  if(action==='cancel') bookings=bookings.filter(b=>b.at!==Number(value));
  if(action==='toggle') remindersOn=!remindersOn;
  render();
}

render();
