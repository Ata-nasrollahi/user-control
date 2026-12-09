'use strict'
const userBox = document.querySelector('.users')
const apiName = 'https://6b18f565024dcaf4a4c1a04d.mockapi.io/api/users/users'

const userDatas = [
    {
        email: 'george.bluth@reqres.in',
        first_name: 'George',
        last_name: 'Bluth',
        avatar: 'https://reqres.in/img/faces/1-image.jpg',
        id: 1
    },
    {
        email: 'janet.weaver@reqres.in',
        first_name: 'Janet',
        last_name: 'Weaver',
        avatar: 'https://reqres.in/img/faces/2-image.jpg',
        id: 2
    },
    {
        email: 'emma.wong@reqres.in',
        first_name: 'Emma',
        last_name: 'Wong',
        avatar: 'https://reqres.in/img/faces/3-image.jpg',
        id: 3
    },
    {
        email: 'eve.holt@reqres.in',
        first_name: 'Eve',
        last_name: 'Holt',
        avatar: 'https://reqres.in/img/faces/4-image.jpg',
        id: 4
    },
    {
        email: 'charles.morris@reqres.in',
        first_name: 'Charles',
        last_name: 'Morris',
        avatar: 'https://reqres.in/img/faces/5-image.jpg',
        id: 5
    },
    {
        email: 'tracey.ramos@reqres.in',
        first_name: 'Tracey',
        last_name: 'Ramos',
        avatar: 'https://reqres.in/img/faces/6-image.jpg',
        id: 6
    }
];




//adding users from database
function addUsersHtml(users) {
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
async function fetchUsers() {
    try {
        const users = await fetch(apiName)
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
    preSettingBox = settingBox.classList.contains('show') ? settingBox : null;
})

//controlling setting menu buttons: .del-user
userBox.addEventListener('click', event => {
    const delUser = event.target.closest('.del-user');
    if (!delUser) return;
    const user = event.target.closest('.user')
    const userId = event.target.closest('.user').getAttribute('data-id')
    user.remove()
    fetch(`${apiName}/${userId}`, {
        method: 'DELETE'
    });
})

const bg = document.querySelector('.edit-bg')
const box = bg.querySelector('.edit-box')
const form = bg.querySelector('.edit-form')
const preview = bg.querySelector('.photo-preview')
const fileInput = bg.querySelector('.photo-input')
const saveBtn = bg.querySelector('.edit-save')
const errorText = bg.querySelector('.edit-error')
const fields = form.elements
let currentCard = null
const MAX_CHARS = 20000
const PLACEHOLDER = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">' +
    '<rect width="96" height="96" fill="#cdcdcd"/><circle cx="48" cy="38" r="16" fill="white"/>' +
    '<path d="M16 96c0-20 14-32 32-32s32 12 32 32z" fill="white"/></svg>')

let mode = 'edit'  // 'edit' | 'create'
let openId = 0

function openModal(newMode, card = null) {
    mode = newMode
    currentCard = card
    openId++
    fileInput.value = ''
    errorText.textContent = ''
    saveBtn.disabled = false

    if (mode === 'create') {
        form.reset()
        preview.src = PLACEHOLDER
        saveBtn.textContent = 'Add user'
        box.setAttribute('aria-label', 'Add user')
    } else {
        const name = card.querySelector('.user-name')
        const [first, ...rest] = name.textContent.trim().split(' ')
        fields.first_name.value = name.dataset.first ?? first
        fields.last_name.value = name.dataset.last ?? rest.join(' ')
        fields.email.value = card.querySelector('.user-email').textContent.trim()
        preview.src = card.querySelector('.user-img').getAttribute('src')
        saveBtn.textContent = 'Save changes'
        box.setAttribute('aria-label', 'Edit user')
        card.querySelector('.setting-box').classList.remove('show')
    }
    bg.classList.add('open')
    fields.first_name.focus()
}

function closeModal() {
    bg.classList.remove('open')
    currentCard = null
}

userBox.addEventListener('click', event => {
    const editButton = event.target.closest('.edit-user')
    if (editButton) openModal('edit', editButton.closest('.user'))
    })

document.querySelector('.add-user').addEventListener('click', () => openModal('create'))


document.addEventListener('click', event => {
    const closeBut = event.target.closest('.edit-close')
    if (closeBut) closeModal()
})
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeModal() })


//profile selection
bg.querySelector('.photo-btn').addEventListener('click', () => fileInput.click())

fileInput.addEventListener('change', async () => {
    const file = fileInput.files[0]
    if (!file) return
    try {
        const img = await createImageBitmap(file)
        const side = Math.min(img.width, img.height)
        const sx = (img.width - side) / 2
        const sy = (img.height - side) / 2
        const canvas = document.createElement('canvas')
        const ctx = canvas.getContext('2d')
        let url = ''

        for (const size of [256, 192, 128, 96, 64]) {
            canvas.width = canvas.height = size
            ctx.fillStyle = 'white'
            ctx.fillRect(0, 0, size, size)
            ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size)
            url = canvas.toDataURL('image/jpeg', 0.75)
            if (url.length <= MAX_CHARS) break
        }

        preview.src = url
        errorText.textContent = ''
    } catch {
        errorText.textContent = 'This file could not be read. Choose a JPG or PNG image.'
    }
})


//api calls
async function createUser(data) {
    const res = await fetch(apiName, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    if (!res.ok) throw new Error(`Create failed: ${res.status}`)
    const created = await res.json()
    addUsersHtml([{ ...data, ...created }])
}

async function updateUser(card, data) {
    const res = await fetch(`${apiName}/${card.dataset.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    if (!res.ok) throw new Error(`Save failed: ${res.status}`)

    const name = card.querySelector('.user-name')
    name.textContent = `${data.first_name} ${data.last_name}`
    name.dataset.first = data.first_name
    name.dataset.last = data.last_name
    card.querySelector('.user-email').textContent = data.email
    card.querySelector('.user-img').src = data.avatar
}

//submit button: create or update depending on the mode
form.addEventListener('submit', async event => {
    event.preventDefault()
    const thisOpen = openId
    const thisMode = mode
    const card = currentCard
    const data = {
        first_name: fields.first_name.value.trim(),
        last_name: fields.last_name.value.trim(),
        email: fields.email.value.trim(),
        avatar: preview.getAttribute('src')
    }
    saveBtn.disabled = true
    errorText.textContent = ''

    try {
        if (thisMode === 'create') await createUser(data)
        else await updateUser(card, data)
        if (openId === thisOpen) closeModal()
    } catch (error) {
        console.log(error)
        if (openId === thisOpen) {
            errorText.textContent = 'Not saved. Check your connection and try again.'
            saveBtn.disabled = false
        }
    }
})


fetchUsers()