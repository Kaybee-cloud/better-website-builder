# WasteWise

A waste-education website with a level check, learning paths and a private question studio.

## Languages and tools

- **TypeScript** is the main programming language. It is JavaScript with checks that help catch mistakes.
- **TSX** means TypeScript with HTML-like page markup. React uses it to describe what appears on screen.
- **CSS** controls colours, spacing and layouts in `src/styles.css`; Tailwind CSS is also available.
- **SQL** defines the stored data and access rules in Lovable Cloud. Ask Lovable to change those rules rather than editing generated files.
- **React** creates the interface, and **TanStack Start** connects pages and server functions. These are tools, not programming languages.

## Where to start

| What you want to change | Where to look |
| --- | --- |
| Home page text and sections | `src/routes/index.tsx` |
| Level-check screen | `src/routes/assessment.tsx` |
| Placement rules, learning paths and lessons | `src/lib/learning.ts` |
| Lesson library | `src/routes/learn.tsx` |
| Individual lesson page | `src/routes/lesson.$lessonId.tsx` |
| Shared navigation and footer | `src/components/site.tsx` |
| Colours, fonts and spacing | `src/styles.css` |
| Question studio screen | `src/routes/questions.tsx` |
| Question loading, saving and removal | `src/lib/questions.functions.ts` |

Files inside `src/routes` describe pages. For example, `about.tsx` is the `/about` page. Keep reusable content outside that folder.

## Add a lesson

Open `src/lib/learning.ts`, find `export const lessons`, and add an object inside that array. This example is a template, not an already-added lesson:

```ts
{
  id: "campus-reuse", // A unique name used in the lesson's address.
  level: "Foundations", // Foundations, Systems or Advanced.
  title: "Reuse on campus",
  text: "Reusable bottles and containers can help prevent everyday waste.",
  task: "Choose one disposable item to replace this week.",
},
```

Keep the commas between objects. A lesson with an existing level appears automatically in that path's lesson library. The topic lists on the home-page cards are separate: update `paths` in the same file if you want a new topic listed there too.

## Add or edit assessment questions

Use `/questions` and sign in with an authorised editor account. Questions are stored in Lovable Cloud, and students receive them when they start a level check.

The `questions` array in `learning.ts` contains starter examples for tests; changing it does **not** change the live assessment. For code examples, `correct: 0` means option A, `1` means B, `2` means C, and `3` means D.

The question studio requires owner approval. Signing up alone does not grant editing access.

## Understand placement

The `placement` function in `learning.ts` checks the two question groups:

1. Below 75% correct in basic questions: **Foundations**.
2. At least 75% in basic, but below 75% in deeper questions: **Systems**.
3. At least 75% in both groups: **Advanced**.

An empty group is not a pass. If you change these rules, update `src/test/placement.test.ts` and run the tests.

## Run and check your changes

```sh
bun install                 # Install the project's packages.
bun run dev                 # Open the local website (use the address printed).
bun run test --maxWorkers=2  # Run the automated tests.
```

When working in Lovable, the preview already runs for you. Change one small thing at a time, check the preview, and run tests after changing learning rules. Running this project outside Lovable also requires its Cloud connection settings; never put private credentials in code.

## Files to leave alone

Do not manually change `src/routeTree.gen.ts`, generated connection files, generated data types or lockfiles. Keep the sign-in and editor permission checks: they protect question editing. There is no need to remove the supporting framework files to add lessons or change page text.
