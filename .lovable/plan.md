I will redesign the checkout experience to match the Nike style, which typically features a minimalist, clean, and structured multi-step process. Instead of a sidebar drawer, the checkout will transition to a dedicated full-screen or focused layout with a clear separation between items, shipping, and payment.

### Nike-style Checkout Features:
- **Clean Typography**: Using bold headings and clear labels.
- **Two-Column Layout**: Summary on the right, forms/actions on the left (on desktop).
- **Progressive Disclosure**: Clearly defined steps (Cart -> Delivery -> Payment).
- **Minimalist Branding**: Focus on the product and the action.
- **Mobile Optimized**: Stacked layout with sticky summaries.

### Technical Details:
- **Refactor `CartDrawer.tsx`**:
    - Update the visual layout to be wider or full-page on the checkout step.
    - Implement a "Bag" view that looks like Nike's cart (bold items, clear "Guest Checkout" vs "Member" style logic - even if we only use guest).
    - Use more white space and thinner borders.
    - Update the "Summary" section to match Nike's aesthetic (Order Summary, Subtotal, Estimated Shipping, Total).
- **Styling**:
    - Use sharp edges or very slight rounding (Nike uses 0 or small radius).
    - High contrast buttons (Black/White).
    - Distinct sectioning for Delivery details.

### Implementation Plan:
1.  **Update `CartDrawer` Layout**: Expand the width for the checkout phase to allow for a Nike-like layout.
2.  **Redesign Cart Step**:
    - Bold product names.
    - Clear price display.
    - Simplified quantity selectors.
3.  **Redesign Checkout Step**:
    - Structured form layout.
    - Sticky "Order Summary" on desktop.
    - Clean input fields with clear labels.
4.  **Final Touches**:
    - Match Nike's "Checkout" vs "Bag" header styles.
    - Ensure smooth transitions between steps.
