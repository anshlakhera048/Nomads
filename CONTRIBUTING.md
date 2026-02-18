# Contributing to Nomad

Thank you for your interest in contributing to Nomad! This document provides guidelines for contributing to the project.

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers and help them learn
- Focus on what is best for the community
- Show empathy towards other community members

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in Issues
2. If not, create a new issue with:
   - Clear title and description
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - Environment details (OS, browser, versions)

### Suggesting Features

1. Check if the feature has been suggested
2. Create an issue with:
   - Clear use case description
   - Expected behavior
   - Why it would be useful
   - Possible implementation approach

### Pull Requests

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Make your changes following our coding standards
4. Write/update tests
5. Ensure all tests pass
6. Update documentation
7. Commit with clear messages
8. Push to your fork
9. Open a Pull Request

## Development Setup

### Backend

```bash
cd backend
./mvnw clean install
./mvnw spring-boot:run
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Coding Standards

### Backend (Java)

- Follow Java naming conventions
- Use meaningful variable/method names
- Add JavaDoc for public methods
- Keep methods focused and small
- Use dependency injection
- Handle exceptions appropriately
- Write unit tests for new features

### Frontend (TypeScript/React)

- Use functional components with hooks
- Follow React best practices
- Use TypeScript types (avoid `any`)
- Keep components small and focused
- Use meaningful component/variable names
- Add comments for complex logic
- Test user-facing features

### General

- Write clear commit messages
- One feature/fix per pull request
- Update documentation for changes
- Add tests for new features
- Follow existing code style

## Commit Message Format

```
type(scope): subject

body (optional)

footer (optional)
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting)
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Build process or auxiliary tool changes

**Examples:**
```
feat(auth): add password reset functionality

fix(booking): resolve payment processing error

docs(api): update endpoint documentation
```

## Testing

### Backend Tests

```bash
cd backend
./mvnw test
```

### Frontend Tests

```bash
cd frontend
npm test
```

## Code Review Process

1. Maintainers review all PRs
2. At least one approval required
3. All checks must pass
4. Changes may be requested
5. Once approved, maintainer will merge

## Questions?

- Open an issue for questions
- Join our community discussions
- Check existing documentation

Thank you for contributing! 🎉
