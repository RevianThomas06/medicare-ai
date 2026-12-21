const {test} = require('node:test');
const assert = require('node:assert/strict');
const m = require('../engine.js');

const doctor=m.roster[0];
test('language, specialty and format must all match',()=>{
  assert.deepEqual(m.matches({...doctor,language:'Tamil'}),[doctor]);
  assert.deepEqual(m.matches({...doctor,language:'French'}),[]);
});
test('reserved slots disappear and cannot be reserved twice',()=>{
  const b=m.reserve([],doctor.name,16,'10:30');
  assert.ok(!m.slots(doctor,16,b).includes('10:30'));
  assert.throws(()=>m.reserve(b,doctor.name,16,'10:30'));
  assert.throws(()=>m.reserve(b,m.roster[1].name,16,'10:30'));
  assert.throws(()=>m.reserve([],doctor.name,17,'10:30'));
  assert.throws(()=>m.reserve([],doctor.name,16,'09:32'));
});
test('reminders cross day boundaries correctly',()=>{
  const [visit]=m.reserve([],doctor.name,16,'10:30');
  assert.equal(m.reminders(visit)[0].at,Date.UTC(2026,5,15,10,30));
  assert.equal(m.reminders(visit)[1].at,Date.UTC(2026,5,16,8,30));
});
