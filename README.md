# dev-toolkit-91

A comprehensive TypeScript utility library designed to streamline game logic implementation and asset management. This toolkit provides high-performance modules for developers building 2D web-based gaming experiences.

## Features

*   **Collision Detection Engine:** High-precision AABB and circular collision detection algorithms optimized for real-time loops.
*   **Asset Preloader:** A robust promise-based manager for handling image, audio, and JSON manifest loading with progress tracking.
*   **State Machine Manager:** A lightweight finite state machine implementation for managing complex player and entity behaviors.
*   **Vector Math Utilities:** A collection of optimized vector operations for simplified physics and trajectory calculations.

## Installation

Install the package via npm or yarn:

```bash
npm install dev-toolkit-91
# or
yarn add dev-toolkit-91
```

## Usage

Import the necessary modules into your game loop or component architecture:

```typescript
import { Collision, Vector2, StateMachine } from 'dev-toolkit-91';

// Initialize a vector for character movement
const position = new Vector2(0, 0);

// Define collision boundaries
const player = { x: 10, y: 10, width: 32, height: 32 };
const wall = { x: 50, y: 10, width: 32, height: 32 };

if (Collision.checkAABB(player, wall)) {
  console.log("Collision detected!");
}
```

## License

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.