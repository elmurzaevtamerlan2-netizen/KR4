import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {filterItems} from '../src/logic.js';
const read=name=>JSON.parse(readFileSync(new URL('../src/data/'+name,import.meta.url)));
const items=read('items.json');
for(const c of read('edge_cases.json'))test('query '+JSON.stringify(c.query),()=>assert.equal(filterItems(items,c.query,'all').length,c.expected));
