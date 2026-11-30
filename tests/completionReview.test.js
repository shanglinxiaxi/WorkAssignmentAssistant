const assert=require('node:assert/strict');
// Review gate regression checks: pending work must not count until approved.
const record={personId:4,points:2,status:'pending'};
let workload=10;
function approve(r){if(r.status!=='pending')return false;r.status='approved';workload+=r.points;return true}
function reject(r){if(r.status!=='pending')return false;r.status='rejected';return true}
assert.equal(workload,10,'pending submission is not counted');
assert.equal(approve(record),true);
assert.equal(workload,12,'approval adds workload once');
assert.equal(approve(record),false,'duplicate approval must not add points again');
assert.equal(workload,12);
const rejected={personId:1,points:3,status:'pending'};
assert.equal(reject(rejected),true);
assert.equal(approve(rejected),false,'rejected record cannot be approved without resubmission');
assert.equal(workload,12,'rejected submission does not count');
console.log('completion review gate tests passed');
