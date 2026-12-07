'use strict'
fetch('https://reqres.in/api/users/')
    .then(res => {
        if(!res.ok) throw new Error('Something went wrong!');
        return res.json()})
    .then(res =>console.log(res.data))
    .catch(err=>console.log(err))
