

## Plano: Mapa interativo Leaflet com popups ricos estilo Google Maps

### Resumo

Implementar a página `/farmacias` com mapa Leaflet interativo, filtros de Estado/Cidade, e popups ricos nos markers que mostram foto da farmácia, nome, endereço, telefone e horário — similar à experiência do Google Maps.

### Mudanças

**1. Instalar dependências**
- `leaflet`, `react-leaflet`, `@types/leaflet`

**2. Reescrever `src/pages/Farmacias.tsx`**

- **Dados**: Array de farmácias com campos: `name`, `address`, `city`, `state`, `phone`, `hours`, `image` (URL de foto), `lat`, `lng` (dados placeholder por enquanto)
- **Filtros**: Dois `<Select>` no topo — Estado e Cidade. Selecionar estado filtra cidades disponíveis e faz zoom no estado. Selecionar cidade faz zoom na cidade.
- **Mapa**: `MapContainer` com tiles OpenStreetMap, ~400px de altura, centralizado no Brasil inicialmente
- **Markers**: Pin para cada farmácia filtrada
- **Popups ricos**: Ao clicar num pin, abre popup estilizado com:
  - Foto da farmácia (imagem placeholder por enquanto)
  - Nome da farmácia em destaque
  - Endereço completo
  - Telefone (clicável)
  - Horário de funcionamento
  - Estilo card com bordas arredondadas e sombra dentro do popup
- **Cards abaixo do mapa**: Grid filtrado, clicar num card centraliza o mapa e abre o popup correspondente
- **Seção parceira**: Mantida no final
- **Componente `ChangeView`**: Para animar pan/zoom ao mudar filtro ou clicar num card
- **CSS do Leaflet**: Importado no componente + estilos customizados para popup

### Dados placeholder

6 farmácias no RJ com coordenadas aproximadas e imagens placeholder. Quando você enviar a lista real, substituirei tudo.

