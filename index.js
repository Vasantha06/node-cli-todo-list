import fs from "fs";

// add new todo
// list all todos
//delete a todo
// update a todo

const initializeDb = () => {
	try {
		if (!fs.existsSync("db.json")) {
			fs.writeFileSync("db.json", JSON.stringify([]), "utf-8");
		}
	} catch (error) {
		console.error("Error initializing database:", error);
	}
};

const readDb = () => {
	try {
		const data = fs.readFileSync("db.json", "utf-8");
		return JSON.parse(data);
	} catch (error) {
		console.error("Error reading database:", error);
	}
};

const writeDb = (content) => {
	try {
		fs.writeFileSync("db.json", JSON.stringify(content, null, 2), "utf-8");
	} catch (error) {
		console.error("Error updating database:", error);
	}
};

const addTodo = (description) => {
	try {
		if (!description) {
			console.error("Description is required to add a todo.");
			return;
		}

		const todos = readDb();

		let newTodo = {
			title: description,
			completed: false,
			createdAt: new Date().toISOString(),
			id: Date.now().toString(),
		};
		todos.push(newTodo);
		writeDb(todos);
		console.log("Todo added successfully:", newTodo);
	} catch (error) {
		console.error("Error adding todo:", error);
	}
};

const listTodos = (filter) => {
	try {
		const todo = readDb();
		if (!todo || todo.length === 0) {
			console.log("No todos found.");
			return;
		}

		let filteredTodos = todo;
		switch (filter) {
			case "completed":
				filteredTodos = todo.filter((t) => t.completed);
				break;
			case "pending":
				filteredTodos = todo.filter((t) => !t.completed);
				break;
			default:
				break;
		}
		if (filteredTodos?.length === 0) {
			console.log(`No todos found for the specified filter: ${filter}`);
			return;
		}

		console.log(`Listing todos with filter: ${filter?.toUpperCase()}`);
		for (let i = 0; i < filteredTodos.length; i++) {
			const todo = filteredTodos[i];
			console.log(
				`${i + 1}. ${todo.completed ? "✅" : "⏳"} ${todo.title} (Created at: ${
					todo.createdAt
				})`
			);
		}
		return;
	} catch (error) {
		console.error("Error listing todos:", error);
	}
};

const deleteTodos = (id) => {
    try {
        const todos = readDb();
        if (!todos || todos.length === 0){
            console.error("No todos found to delete.");
            return;
        }
        const todoIndex = todos.findIndex((todo) => todo.id === id);
        if (todoIndex === -1) {
            console.log(`Todo with id ${id} not found.`);
            return;
        }
        todos.splice(todoIndex, 1);
        writeDb(todos);
        console.log(`Todo with id ${id} deleted successfully.`);
    } catch (error) {
        console.error("Error deleting todo:", error);
    }
};

const updateTodo = (id, newDescription) => {
    try {
       const todos = readDb();
       if (!todos || todos.length === 0) {
        console.error("No todos found to update.");
        return;
       }
        const todoIndex = todos.findIndex((todo) => todo.id === id);
        if (todoIndex === -1) {
            console.log(`Todo with id ${id} not found.`);
            return;
        }
        
        if(!newDescription) {
            console.error("New description is required to update a todo.");
            return;
        }

        todos[todoIndex].title = newDescription;
        writeDb(todos);
        console.log(`Todo with id${id} updated successfully.`);
    } catch (error) {
        console.error("Error updating todos:", error);
    }
};

const changeStatusOfTodo = (id, value) => {
    try {
       const todos = readDb();
       if (!todos || todos.length === 0) {
        console.error("No todos found to update.");
        return;
       }
        const todoIndex = todos.findIndex((todo) => todo.id === id);
        if (todoIndex === -1) {
            console.log(`Todo with id ${id} not found.`);
            return;
        }
       

        todos[todoIndex].completed = value;
        writeDb(todos);
        console.log(`Todo with id${id} updated successfully.`);
    } catch (error) {
        console.error("Error updating todos:", error);
    }
};

const showHelp = () => {
   console.log(`
Usage: node index.js <command> [options]
Commands:
  add <description>       Add a new todo with the specified description.
  ls, list [filter]       List all todos. Optionally filter by 'completed' or 'pending'.
  del, delete <id>        Delete a todo by its ID.
  update <id> <newDesc>   Update a todo's description by its ID.
  complete <id>           Mark a todo as completed by its ID.
  uncomplete <id>         Mark a todo as uncompleted by its ID.
  help                    Show this help message.
`);
}

const main = () => {
	// add all the logics
	initializeDb();
	const args = process.argv.slice(2);
	const mainArg = args?.[0];
    let id = args?.[1];
	switch (mainArg) {
		case "add":
			const description = args?.slice(1).join(" ");
			addTodo(description);
			// Logic to add a new todo
			break;

		case "ls":
		case "list":
			const filter = args?.[1] || "all";
			listTodos(filter);
			break;

        case "del":
        case "delete":
         
            deleteTodos(id);
            break; 

        case "update":
            
            const newDescription = args?.slice(2).join(" ");
            updateTodo(id, newDescription);
            break;

        case "complete":
            
            changeStatusOfTodo(id,true)
            break;
        
        case "uncomplete":
           
            changeStatusOfTodo(id,false)
            break;

        case "help":
            showHelp();
            break;
		default:
			console.log(
				"Unknown command. Please use help command to see  all the available commands"
			);
	}
};

main();