# Dining Philosophers – Resource Contention Simulation

**Student ID:** 525K0012  
**Topic:** Dining Philosophers  
**Course Assignment:** Demonstrating resource contention and synchronization

---

## Overview

This is an interactive web simulation of the classic **Dining Philosophers** problem. It demonstrates how multiple processes (philosophers) compete for shared resources (chopsticks) and how proper resource management prevents conflicts.

Each philosopher needs **both** adjacent chopsticks to eat. When two neighboring philosophers become hungry at the same time, only one can eat — the other must wait until the shared chopstick is released.

---

## Features

- 5 philosophers arranged around a table
- Clear visual states: **Thinking**, **Hungry**, **Eating**
- Real-time chopsticks status (which chopsticks are free / held by whom)
- Event log showing every action (request, wait, start eating, release)
- Eating duration of 5 seconds (so you can create new requests while a resource is occupied)
- Restart button that fully resets the simulation
- Responsive design (works on desktop and mobile)

---

## Project Structure

```
├── index.html      # Main HTML structure
├── style.css       # All styles
├── script.js       # Simulation logic
└── README.md       # This file
```

---

## How to Run

### Option 1: Open locally
1. Download all files (`index.html`, `style.css`, `script.js`)
2. Keep them in the **same folder**
3. Open `index.html` in any modern browser (Chrome, Firefox, Edge, Safari)

### Option 2: Live demo (GitHub Pages)
After pushing to GitHub and enabling Pages, your live link will be:  
`https://your-username.github.io/repository-name/`

---

## How to Use

1. Click **Make Hungry** on any philosopher.
2. A philosopher can only start eating when **both** left and right chopsticks are free.
3. While eating, the two chopsticks are held for 5 seconds.
4. Neighboring philosophers must wait if they share a chopstick.
5. When a philosopher finishes, the chopsticks are released and any waiting philosopher that can now eat will automatically start.
6. Click **Restart** to return all philosophers to the Thinking state.

---

## Required Test Scenario

According to the assignment:

> Make two neighboring philosophers hungry at the same time.  
> They must take turns eating because they share a chopstick.

**Suggested test steps:**
1. Click **Make Hungry** on Philosopher 1 → he starts eating.
2. Immediately click **Make Hungry** on Philosopher 2 → he must wait.
3. Observe that Philosopher 2 only starts eating after Philosopher 1 releases the chopsticks.
4. Try the same with any other pair of neighbors (e.g. 3 & 4, 5 & 1).

---

## Technologies

- HTML5
- CSS3 (modern layout, animations, responsive design)
- Vanilla JavaScript (no frameworks or libraries)

---

## Author

**Student ID:** 525K0012
