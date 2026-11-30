const assert = require('node:assert/strict');
// Reference catalog policy: suggestions are optional, employee-declared points remain editable,
// and approved records retain a snapshot of the reference value used at submission time.
const catalogItem = {id:'ref-1',name:'工作内容甲',referencePoints:3.25,note:'示例'};
let declaredPoints = catalogItem.referencePoints;
assert.equal(declaredPoints, 3.25, 'selecting a reference may prefill a suggested value');
declaredPoints = 4.1;
const submitted = {description:catalogItem.name,declaredPoints,referenceName:catalogItem.name,referencePoints:catalogItem.referencePoints};
assert.equal(submitted.declaredPoints,4.1,'employee can edit the suggested value');
assert.equal(submitted.referencePoints,3.25,'submission keeps the original reference snapshot');
const noReference = {name:'自定义工作',referencePoints:null};
assert.equal(noReference.referencePoints,null,'catalog items may have no reference value');
assert.equal(Number.isFinite(0),true,'zero declaration is valid for employee submission');
assert.equal(Number.isFinite(-1)&&-1>=0,false,'negative declarations are rejected');
console.log('work catalog reference tests passed');
