# **App Name**: RenderRival

## Core Features:

- PixiJS Render: Implements rendering and interactive features with PixiJS in /pixi.
- Phaser Render: Implements the same functionality using Phaser in /phaser for direct comparison.
- Dataset Manager: Generates and manages a dataset of 5,000 nodes connected by edges for consistent benchmarking.
- Performance Metrics: Tracks FPS, node render count, frame render time, and potentially memory usage for performance analysis.
- Draggable Nodes: Enables users to drag nodes and edges to observe interactive performance.
- Code Organization: Organizes codebase into /pixi and /phaser directories to compartmentalize dependencies.

## Style Guidelines:

- Primary color: Medium blue (#4285F4) for a modern tech feel.
- Background color: Light gray (#F5F5F5) to ensure readability and reduce eye strain.
- Accent color: Soft green (#34A853) for interactive elements.
- Body and headline font: 'Inter' (sans-serif) for a clean, readable interface.
- Use simple, outlined icons to represent performance metrics, where appropriate.
- Display performance metrics at the top right corner, or using a minimal HUD style.
- Smoothen node dragging to maintain performance consistency and feel.