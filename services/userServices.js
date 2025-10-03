let users = []
export const addUser = (user)=>{
    users.push(user)
    return user
}

export const findUserById = (id) => users.find(u=>u.id===id)
