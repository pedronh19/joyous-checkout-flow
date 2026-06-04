### Proposed Changes
Redesign the \"O poder do Extrato de Neem\" section to be more visually engaging without a large photo, using a card-based layout with icons.

#### Visual Redesign
- Replace the simple text list with a grid of 3 interactive cards.
- Add meaningful icons (`Shield`, `Leaf`, `Sparkles`) to represent each benefit.
- Use a soft glassmorphism effect (semi-transparent background with blur) for the cards.
- Improve typography and spacing to give it a more \"premium\" and \"natural\" feel.
- Keep the background decorative elements to maintain depth.

#### Technical Details
- Update `src/pages/Produto.tsx`.
- Refactor the mapping of the 3 benefit items to include Lucide icons.
- Change the layout from a centered list to a `grid-cols-1 md:grid-cols-3` layout.
- Use Framer Motion for subtle hover effects on the cards.
