'use strict'
const userBox = document.querySelector('.users')

fetch('https://reqres.in/api/users/')
    .then(res => {
        if (!res.ok) throw new Error('Something went wrong!');
        return res.json()
    })

    .then(res => {
        const users = res.data;
        users.forEach(user => {
            userBox.innerHTML +=
                `
                <div class="user">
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
            const settings = document.querySelectorAll('.setting')
            let preSettingBox = null
            
            settings.forEach(setting => {
                setting.addEventListener('click', event => {
                    const settingBox = setting.firstElementChild
                    settingBox.classList.toggle('show')
                    if (preSettingBox != null && settingBox != preSettingBox) preSettingBox.classList.remove('show')
                    preSettingBox =settingBox
                })
            });
        });
    })
    .catch(err => console.log(err))