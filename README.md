# dev-toolkit-91

A robust TypeScript-based utility suite designed to streamline game development workflows and engine integration tasks. This toolkit provides specialized modules for high-performance math operations, asset serialization, and state management tailored for interactive experiences.

## Features

*   **Engine-Agnostic Math Lib:** Optimized vector, quaternion, and matrix math primitives for complex 3D transformations.
*   **Asset Pipeline Hooks:** Automated TypeScript interfaces generation for JSON-based game assets and sprite-sheet configurations.
*   **State Snapshotting:** Lightweight middleware for real-time game state serialization, ideal for debugging and save-game implementation.
*   **Performance Profiling:** Built-in decorators to track execution time and memory allocation across your game’s main loop.

## Installation

Install the package via npm or yarn:

```bash
npm install dev-toolkit-91
# or
yarn add dev-toolkit-91
```

## Usage

Import the required modules to manage your game state and perform high-speed calculations:

```typescript
import { Vector3, StateManager } from 'dev-toolkit-91';

// Perform optimized math operations
const position = new Vector3(0, 10, 0);
const velocity = new Vector3(1, 0, 0);
const nextPos = position.add(velocity);

// Initialize a game state tracker
const state = new StateManager({ score: 0, level: 1 });
state.update({ score: 100 });
```

## License

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Distributed under the MIT License. See `LICENSE` for more information.