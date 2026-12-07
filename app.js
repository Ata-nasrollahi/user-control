'use strict'
const userBox=document.querySelector('.users')

fetch('https://reqres.in/api/users/')
    .then(res => {
        if(!res.ok) throw new Error('Something went wrong!');
        return res.json()}) 

    .then(res=>{
        const users = res.data;
        users.forEach(user => {
            userBox.innerHTML+=`
            <div class="user fl-dir-col flex border-radius shadow ">
            <div class="info flex">
                <img class="user-img " src="${user.avatar}" alt="user-img">
                <div class="info-text flex fl-dir-col">
                    <p class="user-name">${user.first_name} ${user.last_name}</p>
                    <p class="user-email">${user.email}</p>

                </div>

                <svg class="setting flex" width="800px" height="800px" viewBox="0 0 16 16"
                    xmlns="http://www.w3.org/2000/svg" fill="#000000" class="bi bi-three-dots-vertical">
                    <path
                        d="M9.5 13a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zm0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zm0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z" />
                </svg>

            </div>

            <div class="message-box">
                <p>message</p>
            </div>

        </div>
            `
        });
    })
    .catch(err=>console.log(err))

