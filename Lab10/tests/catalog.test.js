import {test} from 'node:test';
import assert from 'node:assert/strict';
import {filterCourses,rub} from '../utils.js';
test('catalog filtering',()=>{const c=[{title:'Python',description:'Анализ',teacher:'Алексей',category:'Аналитика'}];assert.equal(filterCourses(c,' python ','Все').length,1);assert.equal(filterCourses(c,'','Дизайн').length,0);assert.equal(rub(0),'Бесплатно')});
