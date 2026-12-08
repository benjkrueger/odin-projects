import { Component } from 'react';

class ClassInput extends Component {
  constructor(props) {
    super(props);

    this.state = {
      todos: ['Just some demo tasks', 'As an example'],
      isEditing: [false, false],
      inputVal: '',
      editVal: '',
      count: 2
    };

    this.handleInputChange = this.handleInputChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleDelete = this.handleDelete.bind(this);
    this.handleEditValChange = this.handleEditValChange.bind(this);
  }

  handleInputChange(e) {
    this.setState((state) => ({
      ...state,
      inputVal: e.target.value,
    }));
  }

  handleSubmit(e) {
    e.preventDefault();
    this.setState((state) => ({
      ...state,
      todos: state.todos.concat(state.inputVal),
      isEditing: state.isEditing.concat(false),
      count: state.count + 1
    }));
  }

  handleDelete(index) {
    this.setState((state) => ({
      ...state,
      todos: state.todos.toSpliced(index, 1),
      isEditing: state.isEditing.toSpliced(index, 1),
      count: state.count - 1
    }));
  }

  handleEdit(index) {
    if (this.state.isEditing[index]) {
      this.setState((state) => ({
        ...state,
        isEditing: state.isEditing.with(index, !state.isEditing[index]),
        todos: state.todos.with(index, state.editVal)
      }))
    } else {
      this.setState((state) => ({
        ...state,
        isEditing: state.isEditing.with(index, !state.isEditing[index]),
        editVal: state.todos[index]
    }))
    }
    
  }

  handleEditValChange(e) {
    this.setState((state) => ({
      ...state,
      editVal: e.target.value,
    }));
  }

  render() {
    return (
      <section>
        <h3>{this.props.name}</h3>
        
        {/* The input field to enter To-Do's */}
        <form onSubmit={this.handleSubmit}>
          <label htmlFor="task-entry">Enter a task: </label>
          <input
            type="text"
            name="task-entry"
            value={this.state.inputVal}
            onChange={this.handleInputChange}
          />
          <button type="submit">Submit</button>
        </form>
        <h4>All the tasks!</h4>
        <p>Count: {this.state.count}</p>
        {/* The list of all the To-Do's, displayed */}
        <ul>
          {this.state.todos.map((todo, index) => (
            <li key={todo}>
              {this.state.isEditing[index] ? <input type="text" defaultValue={todo} onChange={this.handleEditValChange}></input> : todo}
              <button type="button" onClick={() => this.handleEdit(index)}>{this.state.isEditing[index] ? "Resubmit" : "Edit"}</button>
              <button type="button" onClick={() => this.handleDelete(index)}>Delete</button>
          </li>
          ))}
          
        </ul>
      </section>
    );
  }
}

export default ClassInput;
