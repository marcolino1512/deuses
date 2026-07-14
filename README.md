# Deuses — Carrossel do Olimpo

Site em HTML, CSS e JavaScript puro que apresenta um carrossel em tela cheia com deuses da mitologia grega (Zeus, Poseidon, Afrodite, Hera) e o Olimpo, com miniaturas de navegação, setas de avanço/retrocesso, avanço automático dos slides e um botão para tocar uma trilha sonora de fundo.

## Funcionalidades

- Carrossel em tela cheia com transições animadas (CSS `@keyframes`).
- Miniaturas sincronizadas com o slide atual, clicáveis pelas setas `<` / `>`.
- Avanço automático dos slides a cada 9 segundos, com barra de progresso.
- Botão de música (`🎵`) que toca/pausa uma trilha de fundo (`som/song.mp3`).
- Layout responsivo, adaptado para tablets e celulares.

## Estrutura do projeto

```
├── index.html      # Marcação da página e estrutura do carrossel
├── style.css        # Estilos, animações e responsividade (mobile)
├── main.js           # Lógica do carrossel e do player de música
├── img/                # Imagens dos slides e miniaturas
│   ├── olimpo.jpg
│   ├── zeus.jpg
│   ├── poseidon.jpg
│   ├── Afrodite.jpg
│   └── Hera.jpg
└── som/
    └── song.mp3        # Trilha sonora de fundo
```

## Como executar

Não há build nem dependências — basta abrir o `index.html` no navegador.

Para evitar eventuais bloqueios do navegador ao carregar arquivos locais (áudio/fontes), é recomendável servir a pasta com um servidor local, por exemplo:

```bash
npx serve .
# ou
python -m http.server 8000
```

Depois acesse `http://localhost:8000` (ou a porta exibida pelo `serve`).

## Responsividade

O layout possui breakpoints em `style.css` para:

- **até 768px** (tablets/celulares maiores): as miniaturas migram do canto direito para uma faixa centralizada no rodapé, as setas de navegação são centralizadas e os títulos/botões dos slides são reduzidos.
- **até 480px** (celulares menores): fontes, botões, miniaturas e setas são reduzidos ainda mais para caber confortavelmente na tela.

## Tecnologias e recursos externos

- [Google Fonts](https://fonts.google.com/) — famílias "Grenze Gotisch", "Montserrat" e "Oswald".
- [Boxicons](https://boxicons.com/) — ícone do botão de música.

## Licença

Distribuído sob a licença MIT — veja o arquivo [LICENSE](LICENSE) para mais detalhes.
