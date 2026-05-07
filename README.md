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

## 🔥 Strong Mental Model for State

> State is any data that can change over time and whose change should reflect in the UI.

Lock this in

## Important Distinction

`Not all data is state`

This is where beginners get confused.

## Ask these three questions

When ever you create data, ask:

1. Can it change over time?

   If NO —> Probably not state

   ```js
   const url = 'https://api.adviceslip.com/advice'
   ```

2. If it changes, should it update UI?

   If NO —> not UI state

   Example:

   ```js
   const timeoutId = setTimeout(...)
   ```

3. Is it part of app's current "snapshot"?

   If YES —> State

   Example:

   ```
   loading

   error

   advice

   count
   ```

These define:

`"what should the user currently see"`

## 🔥 GOLDEN RULE

> State exists to drive UI

## ⚛️ Modern Frontend Mental Model

Async apps are usually just:

```
Idle State
Loading State
Success State
Error State
```

## 🧠 Deep Important Realization

You are NOT managing DOM.

You are managing:

> "Application states over time"

DOM is only the visual output.

This is a **MASSIVE** mindset shift.

## 🔥 Another Important Distinction

You currently do:

`adviceElem.textContent = advice`

This is:

`Imperative UI Programming`

Meaning:

```
Find element
Update element
Manually sync UI
```

React instead wants:

```
State changes —> UI automatically derives from state
```

Declarative Model.

## 🧠 Very Important Planning Skill

Before coding, think:

**What can the user see changing?**

In your app:

- advice text
- loading text
- error message
- count

Those become state candidates

## 🧠 Extremely Important UI Engineering Mindset

A frontend engineer is constantly asking:

> "What is the minimum state required to correctly represent the UI"

This reduces:

- bugs
- sync problems
- dublicated logic

## ⚡ Your Current App (Architecturally)

Your app is already basically:

```
Event
|
Async Operation
|
State transition
|
Manual UI update
```

"React changes only the last part"

# 🔥 Final Refined Mental Model

## Frontend apps are about:

```
Managing state transitions over time
and reflecting them in UI
```

## State is:

```
Data that changes over time
and affects what the user sees
```

## Async Programming introduces

```
loading
error
data (success)
```

states.

## Vanilla JS pain is:

`Manual DOM synchronisation`

## React's philosophy is:

```
UI should automatically derive from state
```

You are building correct foundation.
This is exactly the correct thinking path before React abstractions.
