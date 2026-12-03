import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {filterItems} from '../src/logic.js';
const items=JSON.parse(readFileSync(new URL('../src/data/items.json',import.meta.url)));
test('all items',()=>assert.equal(filterItems(items,'','all').length,items.length));
test('status filter',()=>assert.ok(filterItems(items,'','done').every(x=>x.status==='done')));
test('search ignores case and spaces',()=>assert.equal(filterItems(items,' ПРОЕКТ ','all').length,1));
test('empty result',()=>assert.deepEqual(filterItems(items,'not-found','all'),[]));
