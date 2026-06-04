I will remove the image from Section 3 ("O poder do Extrato de Neem") on the Product page and center the text content for a clean, balanced look.

### Steps
1. Open `src/pages/Produto.tsx`.
2. Remove the image column (the `motion.div` containing `productHeroJpg` and the floating "100% Natural" badge).
3. Adjust the layout of the text content to be centered and have an appropriate maximum width.
4. Update the container classes to ensure the section looks good without the side image.

### Technical Details
- File: `src/pages/Produto.tsx`.
- Remove lines 75-101.
- Update line 74 classes to center the content.
- Update line 110-111 to center text and limit width.
