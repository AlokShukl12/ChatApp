const mongoose = require('mongoose');
const path = require('path');
const chat = require('./models/chat.js');

main().then(()=>{
  console.log("connected successfull"
  )
}).catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/chat');
}
let chat1 = [
   {
  from:"sumit",
  to:"sagar",
  msg:"hello beta kaise ho",
  created_at:Date.now(),
},
{
  from:"sundram",
  to:"adj",
  msg:"ka ho beta",
  created_at:Date.now(),
},
{
  from:"rahul",
  to:"sumit",
  msg:"hello beta ",
  created_at:Date.now(),
},
];

chat.insertMany(chat1);
