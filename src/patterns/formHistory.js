// Pattern: Command
// Purpose: Encapsulates actions as objects, enabling undo/redo functionality for forms.

export class FormCommandManager {
  constructor(updateStateCallback) {
    this.history = [];
    this.redoStack = [];
    this.updateState = updateStateCallback; // Function to physically update React state
  }

  execute(command) {
    // A command is an object like { field, oldValue, newValue }
    this.updateState(command.field, command.newValue);
    this.history.push(command);
    this.redoStack = []; // Clear redo stack on new action
  }

  undo() {
    if (this.history.length === 0) return false;
    
    const command = this.history.pop();
    this.updateState(command.field, command.oldValue);
    this.redoStack.push(command);
    return true;
  }

  redo() {
    if (this.redoStack.length === 0) return false;
    
    const command = this.redoStack.pop();
    this.updateState(command.field, command.newValue);
    this.history.push(command);
    return true;
  }
  
  canUndo() {
    return this.history.length > 0;
  }
  
  canRedo() {
    return this.redoStack.length > 0;
  }
}
