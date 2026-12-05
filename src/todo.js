"use strict";

/** An in-memory to-do list. Items have a numeric id, a title and a done flag. */
class TodoList {
  constructor() {
    this.items = [];
    this.nextId = 1;
  }

  /** Adds an item and returns it. */
  add(title) {
    const item = { id: this.nextId++, title, done: false };
    this.items.push(item);
    return item;
  }

  /** The item with this id, or undefined. */
  get(id) {
    return this.items.find((item) => item.id === id);
  }

  /** All items, oldest first. */
  list() {
    return [...this.items];
  }
}

module.exports = { TodoList };
