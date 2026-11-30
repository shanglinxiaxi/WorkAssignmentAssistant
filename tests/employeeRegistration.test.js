const assert = require('assert');
const { normalizeRegistration } = require('../cloudfunctions/employeeAuth/validation');
const valid = normalizeRegistration({ name: '  张三 ', employeeCode: ' A-001 ', department: ' 质检 ' });
assert.deepStrictEqual(valid, { name: '张三', employeeCode: 'A-001', department: '质检', valid: true });
assert.strictEqual(normalizeRegistration({ name: '', employeeCode: 'E1' }).valid, false);
assert.strictEqual(normalizeRegistration({ name: '李四', employeeCode: '' }).valid, false);
assert.strictEqual(normalizeRegistration({ name: '王五', employeeCode: 'E2', department: 'x'.repeat(90) }).department.length, 60);
console.log('employeeRegistration tests passed');
