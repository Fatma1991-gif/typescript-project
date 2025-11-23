import React from "react";

interface CounterState {
  count: number;
}

class Counter extends React.Component<{}, CounterState> {

  state: CounterState = {
    count: 0,
  };

  increment = (): void => {
    this.setState((prevState) => ({
      count: prevState.count + 1,
    }));
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
