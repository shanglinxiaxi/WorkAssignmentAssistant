const assert=require('node:assert/strict');
const ledger=[];
function balance(personId){return ledger.filter(e=>e.personId===personId).reduce((s,e)=>s+e.points,0)}
function append(entry){if(ledger.some(e=>e.sourceId===entry.sourceId&&e.type===entry.type))return false;ledger.push(entry);return true}
assert.equal(balance(1),0);
assert.equal(append({personId:1,points:5,type:'completion',sourceId:'task-1'}),true);
assert.equal(balance(1),5);
assert.equal(append({personId:1,points:5,type:'completion',sourceId:'task-1'}),false,'same approval source cannot be counted twice');
assert.equal(balance(1),5);
assert.equal(append({personId:1,points:-2,type:'adjustment',sourceId:'correction-1'}),true);
assert.equal(balance(1),3,'adjustment changes derived balance without overwriting original');
assert.equal(append({personId:1,points:2,type:'temporary',sourceId:'temp-1'}),true);
assert.equal(balance(1),5);
console.log('workload ledger tests passed');
