import { Router } from 'express'
import getAllTodoController from '../controllers/todo/getAll.controller';
import getTodoById from '../controllers/todo/getTodoById.controller';
import createTodoController from '../controllers/todo/create-todo.controller';

const todoRouter = Router()

// get all todo
todoRouter.get('/', getAllTodoController);

// get by todo Id
// http://localhost:3333/api/v1/todo/{todoId}
todoRouter.get('/:todoId', getTodoById);


// create todo
// http://localhost:3333/api/v1/todo/{todoId}
todoRouter.post('/', createTodoController);
    

// update todo
// http://localhost:3333/api/v1/todo/{todoId}
todoRouter.put('/:todoId', (req, res) => {
    const todoId = req.params.todoId;

    res.status(201).json ({ message: "get by todo Id success" })
});

// delete todo
// http://localhost:3333/api/v1/todo/{todoId}
todoRouter.delete('/:todoId', (req, res) => {
    const todoId = req.params.todoId;

    res.status(201).json ();
});

export default todoRouter;