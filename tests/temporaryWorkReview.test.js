const assert = require('node:assert/strict');
// Temporary-work accounting policy: pending/rejected records never affect workload.
let workload = 8;
const record = { status: 'pending', points: 0, approvedPoints: null };
function approve(r, points) {
  if (r.status !== 'pending' || !Number.isFinite(points) || points < 0) return false;
  r.status = 'approved'; r.points = points; r.approvedPoints = points; workload += points; return true;
}
function reject(r) { if (r.status !== 'pending') return false; r.status = 'rejected'; return true; }
assert.equal(workload, 8);
assert.equal(approve(record, 2.5), true);
assert.equal(workload, 10.5, 'approved points enter workload');
assert.equal(approve(record, 2.5), false, 'duplicate approval is blocked');
assert.equal(workload, 10.5);
const r2 = { status: 'pending', points: 0 };
assert.equal(reject(r2), true);
assert.equal(approve(r2, 9), false, 'rejected item cannot be approved');
assert.equal(workload, 10.5);
assert.equal(approve({status:'pending'}, -1), false, 'negative score rejected');
console.log('temporary work review tests passed');
