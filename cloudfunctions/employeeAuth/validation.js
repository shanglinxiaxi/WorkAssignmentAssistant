function normalizeRegistration(input = {}) {
  const name = String(input.name || '').trim().slice(0, 30);
  const employeeCode = String(input.employeeCode || '').trim().slice(0, 40);
  const department = String(input.department || '').trim().slice(0, 60);
  return { name, employeeCode, department, valid: Boolean(name && employeeCode) };
}
module.exports = { normalizeRegistration };
