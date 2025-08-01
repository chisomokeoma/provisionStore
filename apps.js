var createError = require("http-errors");
var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");

var indexRouter = require("./routes/index");
var usersRouter = require("./routes/users");

var app = express();

// view engine setup
// app.set("views", path.join(__dirname, "views"));
// app.set("view engine", "jade");

// app.use(logger("dev"));
app.use(express.json());
// app.use(express.urlencoded({ extended: false }));
// app.use(cookieParser());
// app.use(express.static(path.join(__dirname, "public")));

const todo = [];
app.get("/", (req, res, next) => {
  res.send(todo);
});

app.post("/todo", (req, res, next) => {
  const id = Math.floor(Math.random() * 10000);
  const title = req.body.title;
  const description = req.body.description;
  const isDone = false;
  todo.push({ id, title, description, isDone: false });
  res.status(201).send({ message: "Todo added successfullly", todo });
});

app.get("/:id", (req, res, next) => {
  const id = res.params.id;
  let todoFound;

  for (let i = 0; i < todo.length; i++) {
    if (todo[i].id == id) {
      todoFound = todo[i];
      return;
    }
  }
  if (!todoFound) {
    res.status(404).send("Todo doesn't exist ");
    return;
  }

  res.send({
    message: "Details of this particualr todo",
    todoFound,
  });
});

app.patch("/:id", (req, res, next) => {
  const id = req.params.id;
  const isDone = req.body.isDone;

  const updatedTodo = [];

  for (let i = 0; i < todo.length; i++) {
    if (todo.id == id) {
      todo[i].isDone = isDone;
    }
    updatedTodo = todo[i];
  }
  todo = updatedTodo;
  res.send({
    message: "Todo updated successfully",
    todo,
  });
});

app.delete("/:id", (req, res, nest) => {
  const id = req.params.id;
  const updatedTodo = [];
  let deletedTodo;

  for (let i = 0; i < todo.length; i++) {
    if (todo[i].id != id) {
      updatedTodo.push(todo[i]);
    } else {
      deletedTodo = todo[i];
    }
  }
  todo = updatedTodo;
  res.send({ message: "Todo deleted successfully", deletedTodo });
});

// app.use("/", indexRouter);
// app.use("/users", usersRouter);

// catch 404 and forward to error handler
// app.use(function (req, res, next) {
//   next(createError(404));
// });

// error handler
// app.use(function (err, req, res, next) {
//   // set locals, only providing error in development
//   res.locals.message = err.message;
//   res.locals.error = req.app.get("env") === "development" ? err : {};

//   // render the error page
//   res.status(err.status || 500);
//   res.render("error");
// });

app.listen(3000, () => {
  console.log("server has started on port 3000");
});

module.exports = app;
