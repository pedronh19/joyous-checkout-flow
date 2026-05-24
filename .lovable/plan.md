# Frasco 3D interativo na seção Benefícios

Vamos substituir a imagem 2D atual (com tilt) do shampoo na seção "Benefícios exclusivos para você" por um modelo 3D real do frasco, construído com Three.js / react-three-fiber, usando as duas fotos (frente e verso) que você enviou.

## Como vai funcionar visualmente

- O frasco fica centralizado no mesmo lugar de hoje, com as 5 linhas SVG conectando os textos ao centro.
- O usuário pode **arrastar com o mouse** para girar o frasco em 360°, revelando frente e verso.
- Rotação suave e automática lenta quando o usuário não está interagindo (gira sozinho devagar).
- Iluminação ambiente suave + luz direcional para dar profundidade e brilho realista.
- Sombra projetada embaixo para "ancorar" o frasco.
- Sem alteração no hero, nas linhas SVG, nos textos ou em qualquer outra seção.

## Estrutura técnica

```text
src/
├── assets/
│   ├── shampoo-front.png   ← imagem 20 (frente)
│   └── shampoo-back.png    ← imagem 21 (verso)
├── components/
│   └── Bottle3D.tsx        ← novo componente Three.js
└── pages/
    └── Home.tsx            ← substitui <TiltImage> por <Bottle3D>
```

### Abordagem 3D

Como as imagens são fotos planas (não um modelo .glb real), vamos usar a técnica de **dupla face curva**:

1. Dois planos curvos (cylinder segments meio-cilindro, ~160° cada) posicionados costa-com-costa.
2. Plano frontal recebe a textura da imagem da frente; plano traseiro recebe a do verso.
3. PNGs com fundo transparente garantem que apenas o contorno do frasco apareça — sem bordas retangulares visíveis.
4. Grupo inteiro gira no eixo Y conforme o drag do usuário.
5. Material com `transparent: true` e `alphaTest` para limpar as bordas.

Isso entrega 3D real (rotação completa, perspectiva, iluminação, sombra) sem precisar modelar geometria customizada de garrafa — e o resultado fica visualmente fiel às fotos reais do produto.

### Dependências

Versões obrigatórias (React 18):
- `three@^0.160.0`
- `@react-three/fiber@^8.18.0`
- `@react-three/drei@^9.122.0`

### Interações

- **Drag horizontal**: gira o frasco no eixo Y.
- **Idle**: auto-rotação lenta (~0.3 rad/s) para chamar atenção.
- **Hover**: pausa a auto-rotação.
- Performance: `Canvas` com `dpr={[1, 2]}`, `frameloop="demand"` quando idle estático não for usado, suspense fallback com a imagem 2D atual enquanto carrega.

## Passos de implementação

1. Copiar `user-uploads://image-20.png` → `src/assets/shampoo-front.png` (frente)
2. Copiar `user-uploads://image-21.png` → `src/assets/shampoo-back.png` (verso) — opcionalmente passar pelo edit_image para remover fundo branco e deixar transparente, garantindo bordas limpas no 3D
3. Instalar as três dependências nas versões fixadas acima
4. Criar `src/components/Bottle3D.tsx` com Canvas, dois half-cylinders texturizados, OrbitControls (apenas eixo Y, sem zoom/pan), auto-rotação e iluminação
5. Em `src/pages/Home.tsx`, substituir o `<TiltImage src={productHero} ... />` dentro do bloco "Center — shampoo with SVG connectors" por `<Bottle3D />`. Manter o resto da seção (linhas SVG, textos, posicionamentos) intocado
6. Verificar no preview que as linhas SVG continuam alinhadas e que o frasco gira suavemente

## O que NÃO muda

- Hero do topo continua com a imagem 2D atual
- Linhas SVG conectoras permanecem idênticas
- Posicionamento e estilo dos 5 textos dos benefícios permanecem
- Nenhuma outra página é tocada
