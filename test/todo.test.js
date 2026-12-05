"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { TodoList } = require("../src/todo.js");

test("add returns the new item with an id", () => {
  const todos = new TodoList();
  const item = todos.add("Buy milk");
  assert.deepEqual(item, { id: 1, title: "Buy milk", done: false });
});

test("list returns items in the order they were added", () => {
  const todos = new TodoList();
  todos.add("a");
  todos.add("b");
  assert.deepEqual(
    todos.list().map((i) => i.title),
    ["a", "b"],
  );
});

test("get finds an item by id", () => {
  const todos = new TodoList();
  const { id } = todos.add("x");
  assert.equal(todos.get(id).title, "x");
  assert.equal(todos.get(999), undefined);
});
