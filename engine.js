'use strict';
const Model = (()=>{
  const roster=[
    {name:'Dr S. Rao',specialty:'General consultation',languages:['English','Tamil'],format:'In person',days:[16,18,20]},
    {name:'Dr A. Roy',specialty:'General consultation',languages:['English','Hindi'],format:'Video',days:[15,16,17]},
    {name:'Dr L. Diaz',specialty:'Follow-up visit',languages:['English','French'],format:'Video',days:[17,19,20]},
    {name:'Dr N. Kumar',specialty:'Follow-up visit',languages:['English','Tamil'],format:'In person',days:[15,18,19]}
  ];
  const times=['10:30','11:00','11:30','14:00','15:30','16:45'];
  const matches=q=>roster.filter(p=>p.specialty===q.specialty && p.format===q.format &&
    (q.language==='Any' || p.languages.includes(q.language)));
  const stamp=(day,time)=>Date.parse(`2026-06-${day}T${time}:00Z`);
  function slots(p,day,bookings){
    if(!p.days.includes(day)) return [];
    return times.filter(t=>!bookings.some(b=>b.name===p.name && b.at===stamp(day,t)));
  }
  function reserve(bookings,name,day,time){
    const p=roster.find(p=>p.name===name);
    if(!p || !slots(p,day,bookings).includes(time)) throw Error('Choose an available time.');
    const at=stamp(day,time);
    if(bookings.some(b=>b.at===at)) throw Error('You already have a booking at this time.');
    return [...bookings,{...p,at}].sort((a,b)=>a.at-b.at);
  }
  const reminders=b=>[24,2].map(h=>({hours:h,at:b.at-h*3600000}));
  return {roster,times,matches,slots,reserve,reminders};
})();
if (typeof module !== 'undefined') module.exports = Model;
