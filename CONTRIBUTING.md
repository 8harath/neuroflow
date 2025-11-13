# Contributing to Neuroflow

First off, thank you for considering contributing to Neuroflow! 🎉

It's people like you that make Neuroflow such a great tool. We welcome contributions from everyone, whether it's:

- 🐛 Reporting a bug
- 💡 Discussing the current state of the code
- 🔧 Submitting a fix
- 🚀 Proposing new features
- 📝 Improving documentation
- ✨ Becoming a maintainer

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [How to Contribute](#how-to-contribute)
- [Style Guidelines](#style-guidelines)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)
- [Community](#community)

## 📜 Code of Conduct

This project and everyone participating in it is governed by our [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code.

## 🚀 Getting Started

### Prerequisites

- Node.js 20 or higher
- npm or yarn
- Git
- A GitHub account

### Setting Up Your Development Environment

1. **Fork the repository** on GitHub

2. **Clone your fork locally:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/neuroflow.git
   cd neuroflow
   ```

3. **Add the upstream repository:**
   ```bash
   git remote add upstream https://github.com/8harath/neuroflow.git
   ```

4. **Install dependencies:**
   ```bash
   npm install --legacy-peer-deps
   ```

5. **Create a branch for your changes:**
   ```bash
   git checkout -b feature/your-feature-name
   ```

6. **Start the development server:**
   ```bash
   npm run dev
   ```

7. **Open http://localhost:3000** in your browser

## 🔄 Development Workflow

### Running the Application

```bash
# Development mode with hot reload
npm run dev

# Production build
npm run build
npm start
```

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run tests with UI
npm run test:ui
```

### Code Quality Checks

```bash
# Lint code
npm run lint

# Type check
npx tsc --noEmit

# Format code (if Prettier is set up)
npm run format
```

### Before Committing

Always run these commands before committing:

```bash
npm run lint      # Fix linting issues
npm test          # Ensure all tests pass
npm run build     # Verify build succeeds
```

## 🤝 How to Contribute

### Reporting Bugs

Before creating bug reports, please check the existing issues to avoid duplicates.

When you create a bug report, include as many details as possible:

- **Use a clear and descriptive title**
- **Describe the exact steps to reproduce the problem**
- **Provide specific examples**
- **Describe the behavior you observed and what you expected**
- **Include screenshots if applicable**
- **Specify your environment** (OS, browser, Node version)

**Bug Report Template:**

```markdown
## Bug Description
A clear and concise description of what the bug is.

## Steps to Reproduce
1. Go to '...'
2. Click on '...'
3. See error

## Expected Behavior
What you expected to happen.

## Actual Behavior
What actually happened.

## Screenshots
If applicable, add screenshots.

## Environment
- OS: [e.g., macOS 14.0]
- Browser: [e.g., Chrome 120]
- Node Version: [e.g., 20.10.0]
- Neuroflow Version: [e.g., 1.0.0]

## Additional Context
Add any other context about the problem.
```

### Suggesting Features

Feature suggestions are welcome! Please create an issue with:

- **Clear title** describing the feature
- **Detailed description** of the feature
- **Use cases** - why would this be useful?
- **Possible implementation** - how might this work?
- **Alternatives considered** - what else did you think about?

**Feature Request Template:**

```markdown
## Feature Description
A clear description of the feature you'd like to see.

## Problem It Solves
What problem does this feature address?

## Proposed Solution
How should this feature work?

## Alternatives Considered
What other solutions did you consider?

## Additional Context
Mockups, examples, or other context.
```

### Contributing Code

#### Types of Contributions We're Looking For

- 🐛 **Bug Fixes** - Fix reported issues
- ✨ **Features** - Implement new functionality
- 📝 **Documentation** - Improve docs, add examples
- 🎨 **UI/UX** - Improve design and user experience
- ⚡ **Performance** - Optimize code
- ♿ **Accessibility** - Improve a11y
- 🧪 **Tests** - Add or improve test coverage
- 🔧 **Refactoring** - Improve code quality

#### Before You Start

1. **Check existing issues** - Someone might already be working on it
2. **Create an issue first** - Discuss your approach before writing code
3. **Get feedback** - Wait for approval on major changes
4. **Small PRs** - Break large changes into smaller PRs

#### Development Process

1. **Create a branch** from `main`:
   ```bash
   git checkout -b feature/my-feature
   # or
   git checkout -b fix/bug-description
   ```

2. **Make your changes** following our style guidelines

3. **Write/update tests** for your changes

4. **Update documentation** if needed

5. **Commit your changes** following commit guidelines

6. **Push to your fork**:
   ```bash
   git push origin feature/my-feature
   ```

7. **Create a Pull Request** to the `main` branch

## 🎨 Style Guidelines

### TypeScript Guidelines

- ✅ Use TypeScript strict mode
- ✅ No `any` types (use `unknown` if needed)
- ✅ Prefer interfaces over types
- ✅ Use descriptive variable names
- ✅ Add JSDoc comments for public APIs
- ✅ Keep functions small and focused

**Example:**

```typescript
// ✅ Good
interface UserProfile {
  id: string
  name: string
  email: string
}

function getUserById(userId: string): Promise<UserProfile> {
  // Implementation
}

// ❌ Bad
function getData(id: any): any {
  // Implementation
}
```

### React Guidelines

- ✅ Use functional components with hooks
- ✅ Use `memo` for expensive components
- ✅ Use `useCallback` and `useMemo` appropriately
- ✅ Extract reusable logic into custom hooks
- ✅ Keep components small and focused
- ✅ Use proper TypeScript types for props

**Example:**

```typescript
// ✅ Good
interface ButtonProps {
  label: string
  onClick: () => void
  disabled?: boolean
}

export const Button = memo(({ label, onClick, disabled = false }: ButtonProps) => {
  return (
    <button onClick={onClick} disabled={disabled}>
      {label}
    </button>
  )
})

// ❌ Bad
export const Button = (props: any) => {
  return <button onClick={props.onClick}>{props.label}</button>
}
```

### File Naming

- ✅ Components: `kebab-case.tsx` (e.g., `custom-node.tsx`)
- ✅ Hooks: `use-hook-name.ts` (e.g., `use-graph-state.ts`)
- ✅ Utils: `kebab-case.ts` (e.g., `validation.ts`)
- ✅ Tests: `file-name.test.ts` (e.g., `validation.test.ts`)

### Testing Guidelines

- ✅ Write tests for all new features
- ✅ Test edge cases and error conditions
- ✅ Use descriptive test names
- ✅ Keep tests simple and focused
- ✅ Mock external dependencies

**Example:**

```typescript
describe("sanitizeUserInput", () => {
  it("should trim whitespace from input", () => {
    const result = sanitizeUserInput("  hello  ")
    expect(result).toBe("hello")
  })

  it("should strip HTML tags", () => {
    const result = sanitizeUserInput("<script>alert('xss')</script>")
    expect(result).not.toContain("<script>")
  })
})
```

## 📝 Commit Guidelines

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification.

### Commit Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, semicolons, etc.)
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `chore`: Maintenance tasks
- `ci`: CI/CD changes

### Examples

```bash
# Feature
feat(graph): add undo/redo functionality

# Bug fix
fix(import): resolve validation error on malformed JSON

# Documentation
docs(readme): add deployment instructions

# Refactor
refactor(hooks): extract common logic to shared hook

# Performance
perf(canvas): optimize rendering for large graphs

# Test
test(validation): add edge case tests for node data
```

### Writing Good Commit Messages

✅ **Good:**
```
feat(auth): add user authentication with JWT

Implement JWT-based authentication system with:
- Login/logout endpoints
- Token refresh mechanism
- Protected route middleware

Resolves #123
```

❌ **Bad:**
```
fixed stuff
```

## 🔄 Pull Request Process

### Before Submitting

- ✅ All tests pass (`npm test`)
- ✅ Build succeeds (`npm run build`)
- ✅ Linting passes (`npm run lint`)
- ✅ Code is formatted consistently
- ✅ No console logs or debugging code
- ✅ Documentation is updated
- ✅ CHANGELOG is updated (for significant changes)

### PR Checklist

Use this checklist in your PR description:

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix (non-breaking change which fixes an issue)
- [ ] New feature (non-breaking change which adds functionality)
- [ ] Breaking change (fix or feature that would cause existing functionality to not work as expected)
- [ ] Documentation update

## Testing
- [ ] All tests pass
- [ ] Added tests for new functionality
- [ ] Tested manually in browser

## Screenshots (if applicable)
Add screenshots for UI changes

## Checklist
- [ ] My code follows the project's style guidelines
- [ ] I have performed a self-review of my code
- [ ] I have commented my code, particularly in hard-to-understand areas
- [ ] I have made corresponding changes to the documentation
- [ ] My changes generate no new warnings
- [ ] I have added tests that prove my fix is effective or that my feature works
- [ ] New and existing unit tests pass locally with my changes
```

### Review Process

1. **Submit PR** - Create your pull request
2. **CI Checks** - Automated tests must pass
3. **Code Review** - Maintainers will review your code
4. **Address Feedback** - Make requested changes
5. **Approval** - Get approval from maintainers
6. **Merge** - PR will be merged by maintainers

### After Your PR is Merged

- Delete your branch
- Pull the latest changes from upstream
- Thank you! 🎉

## 🌟 Recognition

Contributors will be:
- ✨ Listed in the CHANGELOG
- 🏆 Mentioned in release notes
- 👥 Added to the contributors list
- 💚 Given credit in documentation

## 💬 Community

### Where to Get Help

- 📖 **Documentation**: Check the README and docs
- 💡 **Discussions**: Use GitHub Discussions for questions
- 🐛 **Issues**: Report bugs via GitHub Issues
- 💬 **Chat**: Join our community (if available)

### Ways to Contribute Beyond Code

- 📝 Improve documentation
- 🎨 Design UI/UX mockups
- 🐛 Report bugs
- 💡 Suggest features
- 🌍 Translate documentation
- 📹 Create tutorials
- 📢 Spread the word

## 🙏 Thank You

Your contributions make Neuroflow better for everyone. We appreciate your time and effort!

---

**Questions?** Don't hesitate to ask! Create a discussion or reach out to the maintainers.

Happy coding! 🚀
