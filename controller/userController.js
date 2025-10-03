let users = { id: 1, name: "shilja" }
export const getUser = (req, res) => {
    res.json(users)
}
export const createUser = (req, res) => {
    const { name } = req.body
    const newUser = { id: users.length + 1, name }
    users.push(newUser)
    res.status(201).json(newUser)
}

export const updateUser = (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (req.body.name) user.name = req.body.name;
    if (req.body.age) user.age = req.body.age;

    res.json({ message: 'User updated successfully', user });
};