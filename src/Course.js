import { Component } from "react";

class Course extends Component {
    constructor() {
        super();
        this.state = {
            count: 1,
            fisrtName: 'Sasidhar',
        };
    }
    increment = () => {
        this.setState({ count: this.state.count + 1 });
    };
    decrement = () => {
        this.setState({ count: this.state.count - 1 });
    };
    changeName = () => {
        this.setState({ fisrtName: 'Sasi' })
    }
    render() {
        return (
            <div>
                <h1>
                    {this.state.fisrtName}
                </h1>
                <p>
                    This is class Component example
                </p>
                <p>{this.state.count}</p>
                <button type="button" onClick={this.increment}>+</button>
                <button type="button" onClick={this.decrement}>-</button>
                <button type="button" onClick={this.changeName}>ChangeName</button>
            </div>
        );
    }
}
export default Course;