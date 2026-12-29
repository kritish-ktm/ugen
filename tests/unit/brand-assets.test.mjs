import assert from 'node:assert/strict'
import test from 'node:test'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {XMLValidator} from 'fast-xml-parser'
import {brandAssets,findBrandAsset} from '../../lib/brand-assets.ts'
import {supermarkets} from '../../lib/supermarkets.ts'
import {newsSources} from '../../lib/news-sources.ts'
import {directoryEntries} from '../../lib/directories.ts'

test('all displayed retailers, publishers and directory companies have a verified local identity',()=>{
  for(const entry of [...supermarkets,...newsSources,...directoryEntries]) assert.ok(findBrandAsset(entry.name),entry.name)
  for(const name of ['DMI','Frankfurter','Rejseplanen','Kalendarium','DSB','Metro']) assert.ok(findBrandAsset(name),name)
  assert.equal(findBrandAsset('Netto+'),brandAssets['store-netto'])
  assert.equal(findBrandAsset('foetex'),brandAssets['store-foetex'])
  assert.equal(findBrandAsset('unknown publisher'),undefined)
})

test('brand files match provenance hashes and contain no executable or externally referenced SVG content',()=>{
  const manifest=JSON.parse(readFileSync('public/brands/manifest.json','utf8'))
  assert.equal(manifest.length,Object.keys(brandAssets).length)
  for(const asset of manifest){
    assert.match(asset.src,/^\/brands\/[a-z0-9-]+\.(?:svg|webp)$/)
    assert.equal(new URL(asset.sourcePage).protocol,'https:')
    const bytes=readFileSync('public'+asset.src)
    assert.equal(createHash('sha256').update(bytes).digest('hex'),asset.sha256,asset.id)
    assert.equal(bytes.length,asset.bytes)
    assert.ok(asset.width>0&&asset.height>0)
    if(asset.src.endsWith('.svg')){
      const svg=bytes.toString('utf8')
      assert.equal(XMLValidator.validate(svg),true,asset.id)
      assert.doesNotMatch(svg,/<script\b|<foreignObject\b|\son[a-z]+\s*=|@import|(?:href|src)="(?!#)[^"]+"|url\(\s*['"]?https?:/i,asset.id)
    }
  }
})
