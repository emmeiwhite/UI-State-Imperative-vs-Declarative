# Vanilla JS

Manual DOM updates imperatively --- Pain for complex projects.
Keeping UI in sync with the data is very challenging as the project grows.

# React JS

Updates DOM on state changes. Keeping UI in sync with State is breeze.

# ⚡ One-liner (What we observed so far, even in traditional JS)

**🧠 Clean mental model**

- Events are the cause
- State is the source of truth
- UI is the result

> Events change state. State drives UI.

# React Model

Perfect next step. Keep it tight.

---

## 🧠 Core Answer

> **State changes because of events.**

That’s it.

---

## 🔥 What is an “event”?

Anything that _happens_ and triggers a change.

### 1. User events

- click
- typing
- submit

```jsx
<button onClick={increase}>Click</button>
```

---

### 2. System events

- data from API arrives
- timer finishes
- page loads

---

## ⚛️ In React (important shift)

Events don’t change UI directly.

> **Events → change state → UI updates**

---

## 🔁 The full loop (lock this)

```text
Event → State Change → Re-render → Updated UI
```

---

## 🧩 Example (connect to your counter)

### Event:

User clicks button

### Handler runs:

```js
setCount(count + 1)
```

### Then React:

- updates state
- re-runs component
- updates UI

---

## ⚠️ Critical rule

> ❌ Events should NOT manually update the DOM
> ✅ Events should ONLY update state

---

## 🧠 Clean mental model

> Events are the **cause**
> State is the **source of truth**
> UI is the **result**

---

## ⚡ One-liner

> **Events change state. State drives UI.**

---

If this is clear, next natural step:

👉 _“Where should state live?”_ (local vs shared)
or
👉 _“Why does React re-render instead of updating directly?”_

Both are big clarity boosters.
