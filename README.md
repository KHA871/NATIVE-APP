# Native App Platform

A platform for creating native apps powered by Claude AI.

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Claude API Key
- Copy `.env.example` to `.env`
- Add your Claude API key:
```bash
cp .env.example .env
```
- Open `.env` and replace `your_claude_api_key_here` with your actual API key from [Claude API](https://console.anthropic.com/)

### 3. Run the Application
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## Project Structure
```
native-app/
├── index.js           # Main application entry point
├── package.json       # Project dependencies and scripts
├── .env.example       # Environment variables template
├── .gitignore         # Git ignore rules
└── README.md          # This file
```

## Next Steps

1. Set up your Claude API key in `.env`
2. Run `npm install` to install dependencies
3. Test with `npm start`
4. Start building your native app platform features!

## Features to Add

- [ ] Native app code generation
- [ ] UI/UX design suggestions
- [ ] Architecture planning
- [ ] Code review and optimization
- [ ] Error handling and debugging

## License

MIT
