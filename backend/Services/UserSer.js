const user=require ('C:\\Users\\USER\Desktop\Event-Ticketing-Platform\\backend\\models\\UserSer.js')

const createUser = async(name,age,email,phoneNO,role)=>{

const newUser= await user.create({

name,
age,
email,
phoneNO,
role,

})
return newUser
}


createUser("ahmed",12,"ahdhs@","01010","Atendee")

