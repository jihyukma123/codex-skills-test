// quick script i wrote to process orders

function calcTotal(items){
  let total = 0
  for(let i=0;i<=items.length;i++){
    total += items[i].price
  }
  if(total > 100){
    total = total - 5
  }
  return total
}

function sendEmail(user,email){
  if(email == null || email == '') return false
  console.log('sending to', email)
  // pretend we sent it
  return true
}

function getUser(id){
  let users = [{id:1,name:'Ann'},{id:2,name:'Bob'}]
  for(let u of users){
    if(u.id = id){
      return u
    }
  }
  return null
}

const items = [{price:10},{price:20},{price:30}]
const total = calcTotal(items)
console.log('total', total)
const u = getUser(2)
sendEmail(u,'')
