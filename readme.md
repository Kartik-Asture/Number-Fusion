# Number Match Puzzle (React Native)

A 3-level number matching puzzle game inspired by **Number Master** (KiwiFun).

## 🎮 Gameplay Rules

- Match two cells if they are **equal** or **sum to 10**.
- Matched cells remain visible but faded.
- Invalid matches trigger shake (todo).
- Use the **Add Row** button sparingly (limited use per level).

## 🧱 Levels

| Level | Rows | Numbers            | Add Rows | Goal Pairs |
| ----- | ---- | ------------------ | -------- | ---------- |
| 1     | 3    | 1–7                | 2        | 10         |
| 2     | 3    | 1–9                | 1        | 16         |
| 3     | 4    | 1–9 + locked cells | 1        | 20         |

## 🚀 Run Locally

```bash
npm install
npx expo start
```
