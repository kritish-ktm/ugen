import assert from 'node:assert/strict'
import test from 'node:test'
import {providerJson} from '../../lib/provider-json.ts'

test('expired cached provider data is replaced by a single uncached request',async()=>{
  const calls=[]
  const value=await providerJson('https://provider.test/data',900,data=>data.current,async(url,options)=>{
    calls.push({url,options})
    return Response.json(calls.length===1?{current:false,rate:1}:{current:true,rate:2})
  })
  assert.equal(value.rate,2)
  assert.equal(calls.length,2)
  assert.equal(calls[0].options.next.revalidate,900)
  assert.equal(calls[1].options.cache,'no-store')
  assert.equal(calls[1].options.next,undefined)
})

test('usable cached data needs no extra provider request',async()=>{
  let requests=0
  const result=await providerJson('https://provider.test/data',300,data=>data.current,async()=>{
    requests++
    return Response.json({current:true})
  })
  assert.equal(result.current,true)
  assert.equal(requests,1)
})

test('unusable live data is rejected after one retry and provider failures stay failures',async()=>{
  let requests=0
  await assert.rejects(()=>providerJson('https://provider.test/data',300,()=>false,async()=>{
    requests++
    return Response.json({current:false})
  }),/outdated or invalid/)
  assert.equal(requests,2)
  await assert.rejects(()=>providerJson('https://provider.test/data',300,()=>true,async()=>new Response('unavailable',{status:503})),/unavailable/)
})
