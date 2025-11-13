# Neuroflow - Neural Network Cognitive Mapping Platform

![Build Status](https://github.com/yourusername/neuroflow/workflows/CI%2FCD%20Pipeline/badge.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

**Neuroflow** is a sophisticated web-based visual editor for creating, organizing, and managing interconnected networks of ideas, concepts, and information. Perfect for knowledge workers, researchers, students, and anyone who needs to visualize complex relationships between concepts.

## ✨ Features

### Core Functionality
- 🎨 **Interactive Visual Canvas** - Drag-and-drop node creation and connection
- 💾 **Auto-Save** - localStorage persistence with automatic saving
- 🔄 **Import/Export** - Save and load graphs as JSON files
- 🎯 **5 Node Types** - Insight, Decision, Process, Question, Resource
- 🏷️ **Rich Metadata** - Tags, confidence levels, priorities, and status tracking
- 🔗 **Weighted Connections** - Visual relationships between concepts
- ⌨️ **Keyboard Shortcuts** - Efficient workflow with hotkeys

### Security & Reliability
- 🔒 **Input Validation** - Zod schema validation for all data
- 🛡️ **XSS Protection** - DOMPurify sanitization on all user inputs
- 🔐 **Security Headers** - CSP, X-Frame-Options, HSTS, and more
- 🚨 **Error Boundaries** - Graceful error handling with recovery options
- ✅ **Type Safety** - Full TypeScript coverage with strict mode

### Developer Experience
- 🧪 **Test Suite** - 25+ tests with Vitest and React Testing Library
- 🔄 **CI/CD Pipeline** - Automated testing and builds with GitHub Actions
- 📦 **Modern Stack** - Next.js 15, React 19, TypeScript
- 🎭 **Component Library** - Radix UI for accessibility
- 🎨 **Styling** - Tailwind CSS with dark theme

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- npm or yarn

### Installation

\`\`\`bash
# Clone the repository
git clone https://github.com/yourusername/neuroflow.git
cd neuroflow

# Install dependencies
npm install --legacy-peer-deps

# Run development server
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Building for Production

\`\`\`bash
# Build the application
npm run build

# Start production server
npm start
\`\`\`

## 📚 Usage Guide

### Creating Nodes

1. **Right-click** on the canvas to open the context menu
2. Select a node type: Insight 💡, Decision 🎯, Process ⚙️, Question ❓, or Resource 📚
3. Click on a node to edit its properties in the right panel

### Node Properties

Each node can have:
- **Label** - Short descriptive name (max 200 chars)
- **Description** - Detailed explanation (max 5000 chars)
- **Tags** - Multiple custom labels for organization (max 20 tags)
- **Confidence Level** - 0-100% certainty indicator
- **Priority** - Low, Medium, High, or Critical
- **Status** - Draft, Active, Completed, or Archived

### Connecting Nodes

- Drag from a node's handle to another node to create a connection
- Edges can have labels and weights
- Animated connections show active relationships

### Keyboard Shortcuts

- `Ctrl+E` - Export current graph
- `Delete` - Remove selected node
- `Escape` - Deselect node and close menus

### Saving & Loading

- **Auto-Save**: Graphs are automatically saved to localStorage every second
- **Export**: Click "Export" to download graph as JSON
- **Import**: Click "Import" to load a saved JSON file

## 🏗️ Architecture

### Project Structure

\`\`\`
neuroflow/
├── app/                          # Next.js app directory
│   ├── page.tsx                 # Main application entry
│   ├── layout.tsx               # Root layout
│   └── globals.css              # Global styles
├── components/                   # React components
│   ├── custom-node.tsx          # Node visualization
│   ├── custom-edge.tsx          # Edge/connection component
│   ├── command-bar.tsx          # Top navigation
│   ├── properties-panel.tsx     # Node editor panel
│   ├── context-menu.tsx         # Right-click menu
│   ├── error-boundary.tsx       # Error handling
│   └── ui/                      # Radix UI components
├── hooks/                        # Custom React hooks
│   ├── use-graph-state.ts       # Graph CRUD operations
│   ├── use-keyboard-shortcuts.ts # Keyboard handling
│   └── use-local-storage-persistence.ts # Auto-save
├── lib/                          # Utilities
│   ├── validation.ts            # Zod schemas
│   └── sanitize.ts              # XSS prevention
├── types/                        # TypeScript definitions
│   └── graph.ts                 # Core data structures
├── __tests__/                    # Test suite
├── middleware.ts                 # Security headers
└── vitest.config.ts             # Test configuration
\`\`\`

### Tech Stack

**Frontend:**
- Next.js 15.2.4 - React framework
- React 19 - UI library
- TypeScript 5 - Type safety
- ReactFlow - Graph visualization
- Radix UI - Accessible components
- Tailwind CSS - Styling

**State Management:**
- React Hooks (useState, useCallback)
- Custom hooks for business logic

**Security:**
- Zod - Runtime validation
- DOMPurify - XSS prevention
- Next.js Middleware - Security headers

**Testing:**
- Vitest - Test runner
- React Testing Library - Component testing
- jsdom - DOM environment

## 🧪 Testing

### Running Tests

\`\`\`bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage

# Run tests with UI
npm run test:ui
\`\`\`

### Test Coverage

- **Validation**: 10 tests covering Zod schema validation
- **Sanitization**: 15 tests covering XSS prevention
- **Target**: 70%+ coverage on critical paths

## 🔒 Security

### Implemented Security Measures

1. **Input Validation**
   - Zod schemas validate all imported data
   - File size limits (10MB max)
   - File type validation (.json only)

2. **XSS Prevention**
   - DOMPurify sanitization on all user inputs
   - HTML stripping from labels, descriptions, tags
   - Content Security Policy headers

3. **Security Headers**
   - Content-Security-Policy
   - X-Frame-Options: DENY
   - X-Content-Type-Options: nosniff
   - X-XSS-Protection
   - Strict-Transport-Security (production)
   - Referrer-Policy

4. **Error Handling**
   - React Error Boundaries
   - Comprehensive try-catch blocks
   - User-friendly error messages
   - Recovery options

## 🚀 Deployment

### Environment Variables

Create a \`.env.local\` file:

\`\`\`bash
# Optional: Add environment variables
NEXT_PUBLIC_APP_VERSION=1.0.0
\`\`\`

### Deployment Platforms

**Vercel (Recommended)**
\`\`\`bash
npm install -g vercel
vercel
\`\`\`

**Other Platforms**
- Netlify: Connect GitHub repository
- AWS Amplify: Configure build settings
- Docker: Use provided Dockerfile (if created)

### Build Configuration

The application is configured for production with:
- Strict TypeScript checking
- ESLint enforcement
- Image optimization
- Compression enabled
- Source maps disabled in production

## 🤝 Contributing

### Development Workflow

1. Fork the repository
2. Create a feature branch: \`git checkout -b feature/amazing-feature\`
3. Make your changes
4. Run tests: \`npm test\`
5. Build: \`npm run build\`
6. Commit: \`git commit -m 'Add amazing feature'\`
7. Push: \`git push origin feature/amazing-feature\`
8. Open a Pull Request

### Code Style

- TypeScript strict mode
- ESLint rules enforced
- No \`any\` types
- Functional components with hooks
- Descriptive variable names

### Pull Request Process

1. Ensure all tests pass
2. Update documentation if needed
3. Add tests for new features
4. Follow existing code style
5. Get approval from maintainers

## 📝 API Reference

### Graph Data Structure

\`\`\`typescript
interface GraphData {
  metadata: {
    id: string
    title: string
    created: string
    modified: string
    version: string
  }
  nodes: Array<{
    id: string
    type: string
    position: { x: number; y: number }
    data: NodeData
  }>
  edges: Array<{
    id: string
    source: string
    target: string
    data?: EdgeData
  }>
  layout: {
    algorithm: string
    viewport: { x: number; y: number; zoom: number }
  }
}
\`\`\`

### Node Data Schema

\`\`\`typescript
interface NodeData {
  label: string              // 1-200 characters
  type: NodeType             // insight | decision | process | question | resource
  description: string        // 0-5000 characters
  tags: string[]             // max 20 tags, 50 chars each
  confidence: number         // 0-1 (0-100%)
  priority: Priority         // low | medium | high | critical
  status: Status             // draft | active | completed | archived
}
\`\`\`

## 🐛 Troubleshooting

### Common Issues

**Build fails with TypeScript errors**
\`\`\`bash
# Clean build cache
rm -rf .next
npm run build
\`\`\`

**Tests failing**
\`\`\`bash
# Update test snapshots
npm test -- -u

# Run tests in debug mode
npm test -- --reporter=verbose
\`\`\`

**localStorage full**
\`\`\`bash
# Clear browser data or export your graphs first
\`\`\`

### Getting Help

- 📖 [Documentation](https://github.com/yourusername/neuroflow/wiki)
- 🐛 [Issue Tracker](https://github.com/yourusername/neuroflow/issues)
- 💬 [Discussions](https://github.com/yourusername/neuroflow/discussions)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [ReactFlow](https://reactflow.dev/) - Graph visualization library
- [Radix UI](https://www.radix-ui.com/) - Accessible component primitives
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Next.js](https://nextjs.org/) - React framework
- [Vercel](https://vercel.com/) - Deployment platform

## 📊 Project Status

### Production Readiness: 8.5/10

✅ **Completed:**
- Build configuration hardened
- localStorage auto-save
- Error boundaries
- Security headers
- Input validation & sanitization
- Test suite (25 tests)
- CI/CD pipeline
- Documentation

🚧 **Recommended Enhancements:**
- Sentry error monitoring
- Backend API for persistence
- User authentication
- Real-time collaboration
- Advanced search/filter
- Undo/redo system
- Mobile responsiveness improvements

---

Built with ❤️ by [Your Team]
