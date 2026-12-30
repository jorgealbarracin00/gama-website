import assert from 'node:assert/strict'
import test from 'node:test'
import {readFileSync} from 'node:fs'
const entries=JSON.parse(readFileSync('registry/products.json'))
const game=entries.find(p=>p.id==='wings'),apple=game.channels[0],web=game.channels.find(c=>c.web)
const html=p=>readFileSync('.next/server/app/games/parachute'+p+'.html','utf8').split('<script>self.__next_f')[0]
test('native and browser availability are independent',()=>{
 assert.equal(apple.status,game.availability)
 assert.equal(apple.url,game.access)
 assert(!apple.devices.some(d=>web.devices.includes(d)))
 assert.equal(web.status==='Available Now',web.web.sales||web.web.demo)
 const page=html('')
 for(const action of ['play','restore','install'])assert(page.includes(web.web.base+'?action='+action))
 assert.equal(page.includes(web.web.base+'?action=buy'),web.web.sales)
 assert.equal(page.includes('including applicable tax'),web.web.sales)
 assert.equal(page.includes('Web account and purchase recovery'),!(web.web.sales||web.web.demo))
 assert.equal(page.includes('apps.apple.com'),!!game.store)
 assert(html('/support').includes('?action=restore'))
 assert(html('/privacy').includes('GAMA Identity'))
})
test('origin-only GAMA Identity callbacks lead into the account flow',()=>{
 const {redirects}=JSON.parse(readFileSync('.next/routes-manifest.json'))
 for(const code of ['verify-email','reset-password']){
  const route=redirects.find(r=>r.source==='/auth/'+code)
  assert.equal(route.destination,web.web.base+'?action='+code.split('-')[0])
 }
})
