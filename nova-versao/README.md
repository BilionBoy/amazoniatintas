# Amazônia Tintas — nova versão

Redesign independente em HTML, CSS e JavaScript, sem comando de build, com Leaflet incluído localmente. O site anterior na raiz do repositório foi preservado.

## Prévia local

```sh
python3 -m http.server 8003 --bind 127.0.0.1
```

Abra http://localhost:8003.

## Funcionalidades

- Página única responsiva para tintas imobiliárias, automotivas e industriais.
- Simulador com 40 tons, incluindo uma aba de cores fortes, dois ambientes de inspiração, seletor de cor livre e comparação com o ambiente original.
- A cor escolhida segue na mensagem de orçamento do WhatsApp.
- Seletor de três unidades, com contatos separados.
- Mapa único com as três unidades; links de rota no Google Maps.
- Contato e orçamento principal: +55 69 8415-0010. Os botões das unidades mantêm seus contatos específicos.
- Menu de celular, navegação por teclado e respeito à preferência por movimento reduzido.
- Calculadora de estimativa de tinta com rendimento configurável e envio dos dados pelo WhatsApp principal.
- Dúvidas frequentes com respostas expansíveis.

## Unidades

- Centro: Rua Rafael Vaz e Silva, 974, Roque. WhatsApp: (69) 99221-4505.
- Zona Sul: Av. Jatuarana, 6387, Floresta. WhatsApp: (69) 99236-4367.
- Zona Leste: Av. Amazonas, 7777, Escola de Polícia. WhatsApp: (69) 98428-0005.

Endereços e telefones vêm dos dados e prints enviados pelo usuário. Horários, preços, avaliações e dados legais não foram presumidos.

## Simulador

O simulador altera apenas a região da parede por uma máscara sobre a foto da sala. As cores são inspirações, sem códigos comerciais oficiais. A luz, a tela e o substrato influenciam o resultado. É necessário confirmar o tom no catálogo e na amostra física da loja.

## Imagens

- Hero: imagem enviada pelo usuário, otimizada para WebP.
- Marca: recorte do logotipo real do print do Instagram enviado pelo usuário. Substituir por arquivo original de marca quando disponível.
- Sala: https://images.unsplash.com/photo-1600210492486-724fe5c67fb0
- Pintura: https://images.unsplash.com/photo-1562259949-e8e7689d7828
- Cards: fotografias de ambiente residencial (Unsplash), carro (Unsplash) e galpão industrial (Pexels, foto 236705).
- Segunda sala: https://images.unsplash.com/photo-1616486338812-3dadae4b4ace
- Logos: arquivos dos sites oficiais Coral, Alessi, Skylack, Eucatex e Atlas.
- Mapa: Leaflet 1.9.4 e tiles do OpenStreetMap, com atribuição visível.
- Fontes locais: Manrope e DM Serif Display, do Google Fonts.

## Publicação

Publique o conteúdo desta pasta como site estático. Há configurações para Netlify e Vercel, sem build. Se usar este repositório inteiro, selecione `nova-versao` como pasta do projeto/base e `.` como pasta de publicação. Não substitua o site anterior antes de revisar a nova versão.
