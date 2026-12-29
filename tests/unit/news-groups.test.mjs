import assert from 'node:assert/strict'
import test from 'node:test'
import {groupHeadlines} from '../../lib/news-groups.ts'

const headline=(title,source='DR',extra={})=>({title,source,url:'https://example.test/'+source,published:'2026-12-20T12:00:00Z',category:'domestic',...extra})

test('duplicate publisher headlines form one story while retaining each distinct article and the newest lead',()=>{
  const a=headline('Politiet undersøger alvorlig brand på fabrik i København – DR','DR')
  const b=headline('Politiet undersøger en alvorlig brand på en fabrik i København','TV 2',{published:'2026-12-20T13:00:00Z'})
  const groups=groupHeadlines([a,b])
  assert.equal(groups.length,1)
  assert.equal(groups[0].lead,b)
  assert.deepEqual(groups[0].related,[a])
  assert.equal(a.title,'Politiet undersøger alvorlig brand på fabrik i København – DR')
  assert.equal(groupHeadlines([a,headline('POLITIET UNDERSØGER ALVORLIG BRAND PÅ FABRIK I KØBENHAVN','Politiken')]).length,1)
})

test('different numbers, negation, people, places and subject changes remain separate',()=>{
  for(const [a,b] of [
    ['Politiet efterlyser 2 mænd efter alvorlig brand på fabrik i København','Politiet efterlyser 3 mænd efter alvorlig brand på fabrik i København'],
    ['Politiet har fundet spor efter alvorlig brand på fabrik i København','Politiet har ikke fundet spor efter alvorlig brand på fabrik i København'],
    ['Politiet undersøger alvorlig brand på stor fabrik i København','Politiet undersøger alvorlig brand på stor fabrik i Aarhus'],
    ['Trump godkender ny aftale om handel med europæiske lande','Biden godkender ny aftale om handel med europæiske lande'],
    ['Politiet efterlyser mand efter alvorligt overfald på kvinde i København','Politiet efterlyser kvinde efter alvorligt overfald på mand i København'],
  ]) assert.equal(groupHeadlines([headline(a),headline(b,'TV 2')]).length,2,a)
})

test('minor editorial additions across publishers still show one story',()=>{
  for(const [a,b] of [
    ['Svinevalg kom bag på Mette Frederiksen','Svinevalg kom fuldstændig bag på Mette Frederiksen'],
    ['25-årig varetægtsfængslet efter trusler','25-årig varetægtsfængslet efter trusler i tog'],
  ]) assert.equal(groupHeadlines([headline(a),headline(b,'TV 2')]).length,1,a)
})

test('short generic headlines and separate days are not mistaken for one story',()=>{
  assert.equal(groupHeadlines([headline('Seneste nyt'),headline('Seneste nyt','TV 2')]).length,2)
  const title='Politiet undersøger alvorlig brand på fabrik i København'
  assert.equal(groupHeadlines([headline(title),headline(title,'TV 2',{published:'2026-12-18T12:00:00Z'})]).length,2)
})

test('tracking-only URL duplicates collapse while meaningful query parameters stay distinct',()=>{
  const a=headline('Seneste nyt','DR',{url:'https://example.test/article?id=1&utm_source=rss#top'})
  const b=headline('Opdateret','DR',{url:'https://example.test/article?utm_medium=feed&id=1'})
  const grouped=groupHeadlines([a,b])
  assert.equal(grouped.length,1)
  assert.equal(grouped[0].related.length,0)
  assert.equal(groupHeadlines([a,{...b,url:'https://example.test/article?id=2'}]).length,2)
})
