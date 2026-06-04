The goal is to hide the WhatsApp button whenever the cart drawer is open to prevent visual overlap. I will implement a global state or a listener to manage the visibility of the `WhatsAppButton` based on the cart's status.

### Proposed Changes

#### 1. State Management
- I will check if there is an existing state management for the cart. Since `CartDrawer` is likely used in `Produto.tsx` (or globally in a layout), I'll see if I can use a simpler approach like an event listener or checking for the existence of the `CartDrawer`'s open state in a common parent if available.
- However, the most robust way to handle this without complex global state is to check for the presence of the cart's open class/attribute or use a custom hook/context if it exists.
- Looking at `Produto.tsx`, it probably renders `CartDrawer`. I will check how `isOpen` is managed.

#### 2. Component Updates
- **`src/components/WhatsAppButton.tsx`**: Add a check to hide itself if the cart is open. I can use `useEffect` to listen for the drawer's state or check for a specific class on the `body` (like `overflow-hidden` which `CartDrawer` might set, or a custom one I'll add).
- **`src/components/CartDrawer.tsx`**: Add a mechanism to signal that the cart is open (e.g., adding a class to the `body`).

### Technical Details
- In `CartDrawer.tsx`, add a `useEffect` that toggles a data attribute on the `document.body` (e.g., `data-cart-open="true"`) when `isOpen` changes.
- In `WhatsAppButton.tsx`, use a `MutationObserver` or a simple state with an interval/event to check for this attribute and hide the button accordingly.
- Alternatively, if `CartDrawer` and `WhatsAppButton` are siblings in a layout, I can lift the state. I'll check `src/pages/Produto.tsx` and `src/App.tsx` first to see the structure.

#### Refined Approach:
1.  **`src/components/CartDrawer.tsx`**: Update the `isOpen` effect to add/remove a `data-cart-open` attribute to `document.documentElement` or `document.body`.
2.  **`src/components/WhatsAppButton.tsx`**: Update the component to check for this attribute and conditionally render.

This avoids adding new context providers if they aren't already used, keeping the fix localized.
