
let phoneBooks=[];

const addContact=(name,phone,email)=>{
    let contact={
        name:name,
        phone:phone,
        email:email
    }
    phoneBooks.push(contact);
    return contact;
}

const display=(phoneBooks)=>{
    if(phoneBooks.length===0){
        console.log("Danh bạ rỗng");
        return;
    }
    phoneBooks.forEach(contact=>{
        console.log(`Tên: ${contact.name}
Số điện thoại: ${contact.phone}
Email: ${contact.email}`);
    })
}

addContact("Nguyễn Văn A","0123456789","@.com");
addContact("Nguyễn Văn B","0123456789","@.com");
addContact("Nguyễn Văn C","0123456789","@.com");
display(phoneBooks);