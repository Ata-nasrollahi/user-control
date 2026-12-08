'use strict'
const userBox = document.querySelector('.users')
const apiName='https://cac05da5b158b77eff8d.free.beeceptor.com/api/users'

const userDatas = [
    {
        email: 'george.bluth@reqres.in',
        first_name: 'George',
        last_name: 'Bluth',
        avatar: 'https://reqres.in/img/faces/1-image.jpg',
        id:1
    },
    {
        email: 'janet.weaver@reqres.in',
        first_name: 'Janet',
        last_name: 'Weaver',
        avatar: 'https://reqres.in/img/faces/2-image.jpg',
        id:2
    },
    {
        email: 'emma.wong@reqres.in',
        first_name: 'Emma',
        last_name: 'Wong',
        avatar: 'https://reqres.in/img/faces/3-image.jpg',
        id:3
    },
    {
        email: 'eve.holt@reqres.in',
        first_name: 'Eve',
        last_name: 'Holt',
        avatar: 'https://reqres.in/img/faces/4-image.jpg',
        id:4
    },
    {
        email: 'charles.morris@reqres.in',
        first_name: 'Charles',
        last_name: 'Morris',
        avatar: 'https://reqres.in/img/faces/5-image.jpg',
        id:5
    },
    {
        email: 'tracey.ramos@reqres.in',
        first_name: 'Tracey',
        last_name: 'Ramos',
        avatar: 'https://reqres.in/img/faces/6-image.jpg',
        id:6
    }
];




//adding users from database
function addUsersHtml(users){
    users.forEach(user => {
        userBox.innerHTML +=
        `
        <div class="user" data-id="${user.id}">
        <div class="info-box">
        <img class="user-img" src="${user.avatar}" alt="user image">
        <div class="info-text">
        <p class="user-name">${user.first_name} ${user.last_name}</p>
        <p class="user-email">${user.email}</p>
        </div>
        <div class="setting">
        <div class="setting-box">
        <div class="row edit-user" style="border-bottom: 1px solid #ebebeb;">
        <p class="row-text">edit user</p>
        </div>
        <div class="row del-user" style="border-top: 1px solid #ebebeb;">
        <p class="row-text">delete user</p>
        </div>
        </div>
        <svg class="tree-dot" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
        class="bi bi-three-dots-vertical" viewBox="0 0 16 16">
        <path
        d="M9.5 13a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0" />
        </svg>
        </div>
        </div>
        <div class="message-but">
        <p class="message">message</p>
        </div>
        </div>
        ` 
    })
}


//main function
async function fetchUsers(){
    try {
        const users= await fetch(apiName)
        .then(res => {
            if (!res.ok) throw new Error('Something went wrong!');
            return res.json()
        })
        
        //adding user
        addUsersHtml(users)
        
    } catch (error) {
        console.log(error)
    }
    
}

let preSettingBox = null

//controlling setting menu
userBox.addEventListener('click', event => {
    const dots = event.target.closest('.tree-dot');
    if (!dots) return;
    const settingBox = event.target.closest('.setting').querySelector('.setting-box');
    if (preSettingBox && settingBox !== preSettingBox) {
        preSettingBox.classList.remove('show');
    }
    settingBox.classList.toggle('show');
    preSettingBox = settingBox.classList.contains('show') ? settingBox: null;
}) 

//controlling setting menu buttons: .del-user
userBox.addEventListener('click', event => {
    const delUser = event.target.closest('.del-user');
    if (!delUser) return;
    const user = deevent.target.lUser.closest('.user')
    const userId = event.target.closest('.user').getAttribute('data-id')
    console.log(userId)
    user.remove()
    fetch(`${apiName}/${userId}`, {
        method: 'DELETE'
    });
}) 


//controlling setting menu buttons: .edit-user
// userBox.addEventListener('click', event => {
    
//     const editUser = event.target.closest('.edit-user');
//     if (!editUser) return;
//     const user = deevent.target.lUser.closest('.user')
//     const userId = event.target.closest('.user').getAttribute('data-id')
//     fetch(`${apiName}/${userId}`, {
//         method: '.'
//     })
// }); 
    
fetchUsers()