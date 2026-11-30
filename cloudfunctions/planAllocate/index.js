'use strict';
const { allocate } = require('./planEngine');
exports.main = async (event) => {
  if (!event || !Array.isArray(event.people) || !Array.isArray(event.tasks)) {
    return {ok:false, code:'INVALID_INPUT', message:'请求必须包含 people 和 tasks 数组。'};
  }
  return allocate(event);
};
