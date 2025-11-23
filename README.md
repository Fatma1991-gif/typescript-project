# Building React Apps with TypeScript — Checkpoint

This repository contains the solution for the Checkpoint: Building React Apps with TypeScript.  
The task was to convert two React JavaScript components into fully typed TypeScript components, including explanations and comments.

## Project Overview

The checkpoint required converting:

1. A functional component (Greeting) that receives props
2. A class-based component (Counter) that manages internal state

The conversion includes:

- Using .tsx file extension
- Creating interfaces for props and state
- Adding TypeScript types to methods, props, and component structure
- Writing clear comments explaining each change


## Greeting Component (TypeScript)
```tsx
import React from "react";

// Props interface describing the expected data
interface GreetingProps {
  name: string;
}

// Typed functional component using React.FC
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;


---
 
## Counter Component (TypeScript)

import React, { Component } from "react";

// State interface to type the component state
interface CounterState {
  count: number;
}

// Class component typed with <Props, State>
// We have no props, so {} is used for Props
class Counter extends Component<{}, CounterState> {
  
  // Strongly typed state
  state: CounterState = {
    count: 0,
  };

  // Event handler typed as returning void
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  // render method typed as returning React.ReactNode
  render(): React.ReactNode {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
---

## How to Run This Project

1.Clone the repository
git clone https://github.com/your-username/your-repo-name.git

2.Install dependencies
npm install

3.Start the development server
npm run dev
(or npm start depending on your React setup) 



## 👩‍💻 Author  
**Chenkaoui Fatma**  
Student — GOMYCODE TATAOUINE






