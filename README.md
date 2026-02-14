# Optional Arguments Function

**Repository:** [optional-orguments-function](https://github.com/Rustom-yadav/optional-orguments-function)

A small JavaScript demo showing a function that accepts optional arguments and supports both direct and curried invocation.

## What it does

`addTogether(a, b)` adds two numbers. It can be called in two ways:

- **Two arguments:** `addTogether(4, 5)` → `9`
- **Curried:** `addTogether(4)(5)` → `9`

Invalid inputs (non-numbers) return `undefined`.

## Usage

```javascript
addTogether(4, 5);   // 9
addTogether(4)(5);   // 9
const sum = addTogether(4);
sum(5);              // 9
```

## Run

```bash
node script.js
```

## License

MIT — see [LICENSE](LICENSE).
