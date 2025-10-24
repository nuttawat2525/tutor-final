export default function getTodoById(req, res) {
    const todoId = req.params.todoId;

    res.status(200).json ({ message: "get todo by Id success" })
};