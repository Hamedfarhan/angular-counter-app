# Angular 14 Counter App

This is a minimal Angular 14 project implementing the requested Counter App with history tracking.

## Requirements
- Node.js (14+ recommended)
- npm

## How to run
1. Extract the project and open its folder.
2. Run `npm install` to install dependencies.
3. Run `npx -p @angular/cli@14 ng serve` or `npm start` (if @angular/cli@14 is installed globally) to start the dev server.
4. Open http://localhost:4200 in your browser.

Notes:
- The code requested was implemented inside `src/app/app.component.ts` and `src/app/app.component.html`.
- History entries are prepended (newest first). Clear history button is provided.
- A small CSS 'bump' animation is used when the counter changes.
