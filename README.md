# Jardins Íntegra - Landing Page

Landing page profissional para a empresa Jardins Íntegra, especializada em segurança condominial.

## 📋 Descrição

Esta landing page foi desenvolvida para promover os serviços de segurança condominial da Jardins Íntegra, apresentando uma interface moderna, responsiva e otimizada para performance e SEO.

## 🎨 Características

- **Design Responsivo**: Layout adaptável para desktop, tablet e mobile
- **Performance Otimizada**: Lighthouse Score > 90
- **SEO Otimizado**: Meta tags, structured data e conteúdo otimizado
- **Acessibilidade**: Suporte para leitores de tela e navegação por teclado
- **Análise de Dados**: Integração com Google Analytics
- **Formulário de Contato**: Validação em tempo real e processamento assíncrono

## 🚀 Tecnologias Utilizadas

- **HTML5**: Estrutura semântica e tags modernas
- **CSS3**: Estilos modernos com variáveis CSS e animações
- **JavaScript ES6**: Interatividade e funcionalidades dinâmicas
- **SVG**: Imagens vetoriais otimizadas e escaláveis

## 📁 Estrutura do Projeto

```
landingpage_jardins/
├── index.html              # Página principal
├── css/
│   ├── styles.css         # Estilos principais
│   └── responsive.css     # Media queries para responsividade
├── js/
│   ├── main.js           # JavaScript principal
│   └── form-handler.js   # Processamento do formulário
├── assets/
│   ├── icons/            # Ícones SVG dos serviços
│   │   ├── communication.svg
│   │   ├── camera.svg
│   │   ├── vehicle.svg
│   │   ├── post.svg
│   │   ├── training.svg
│   │   └── surveillance.svg
│   ├── images/          # Imagens otimizadas
│   │   ├── hero-condominium.svg
│   │   ├── service-card-bg.svg
│   │   └── contact-form-bg.svg
│   └── fonts/           # Fontes (se necessário)
├── docs/                # Documentação adicional
└── README.md           # Este arquivo
```

## 🛠️ Instalação

### Pré-requisitos

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Servidor web local (opcional, mas recomendado)

### Passos de Instalação

1. **Clone ou baixe o projeto**
   ```bash
   # Clone o repositório
   git clone [url-do-repositorio]
   
   # Ou baixe o arquivo ZIP e extraia
   ```

2. **Navegue até o diretório do projeto**
   ```bash
   cd landingpage_jardins
   ```

3. **Opções para executar localmente:**

   **Opção 1 - Servidor Python (se tiver Python instalado)**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   ```

   **Opção 2 - Servidor Node.js (se tiver Node.js instalado)**
   ```bash
   # Instale o http-server globalmente
   npm install -g http-server
   
   # Execute o servidor
   http-server -p 8000
   ```

   **Opção 3 - Extensão Live Server (VS Code)**
   - Instale a extensão "Live Server" no VS Code
   - Clique com o botão direito no `index.html`
   - Selecione "Open with Live Server"

   **Opção 4 - Abrir diretamente no navegador**
   - Simplesmente abra o arquivo `index.html` no navegador
   - Note que algumas funcionalidades podem não funcionar corretamente sem um servidor

4. **Acesse a landing page**
   - Abra o navegador e acesse: `http://localhost:8000`

## 🎯 Configuração

### Google Analytics

Para ativar o Google Analytics, substitua o código `GA_MEASUREMENT_ID` no `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=SEU_ID_AQUI"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'SEU_ID_AQUI');
</script>
```

### Formulário de Contato

Configure o endpoint do formulário no arquivo `js/form-handler.js`:

```javascript
const CONFIG = {
    API_ENDPOINT: '/api/contact', // Substitua pelo seu endpoint real
    // ... outras configurações
};
```

### Cores da Marca

As cores podem ser personalizadas no arquivo `css/styles.css`:

```css
:root {
    --primary-white: #FFFFFF;
    --primary-red: #DC143C;
    --text-dark: #333333;
    --text-medium: #666666;
    /* ... outras variáveis */
}
```

## 📱 Responsividade

A landing page é totalmente responsiva com breakpoints em:

- **Desktop**: 1200px e acima
- **Tablet**: 768px - 1199px
- **Mobile**: 480px - 767px
- **Small Mobile**: Abaixo de 480px

## 🎨 Personalização

### Textos e Conteúdo

Edite diretamente o arquivo `index.html` para modificar:
- Títulos e descrições
- Informações de contato
- Textos dos botões
- Meta tags SEO

### Imagens

Substitua as imagens na pasta `assets/images/` mantendo:
- Formato SVG para ícones e gráficos vetoriais
- Otimização para web (compressão adequada)
- Dimensões apropriadas para cada uso

### Estilos

Modifique os arquivos CSS para:
- Cores da marca
- Tipografia
- Espaçamentos
- Animações

## 🔧 Funcionalidades

### Navegação Smooth Scroll
- Transições suaves entre seções
- Menu ativo baseado na rolagem
- Suporte para dispositivos móveis

### Validação de Formulário
- Validação em tempo real
- Feedback visual para erros
- Máscara de telefone brasileiro
- Upload de arquivos com preview

### Animações
- Animações suaves ao rolar a página
- Efeitos hover em cards e botões
- Transições de elementos

### Acessibilidade
- Suporte para leitores de tela
- Navegação por teclado
- Contraste adequado de cores
- Textos alternativos em imagens

## 📊 Performance

A landing page foi otimizada para:
- **Carregamento rápido**: Imagens otimizadas e lazy loading
- **SEO**: Meta tags apropriadas e structured data
- **Acessibilidade**: WCAG 2.1 Level AA compliance
- **Mobile**: Experiência otimizada para dispositivos móveis

## 🌐 Compatibilidade

Testado e compatível com:
- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+
- Dispositivos móveis modernos

## 📝 Licença

Este projeto está licenciado sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

## 🤝 Suporte

Para suporte ou dúvidas:
- Email: contato@jardinsintegra.com.br
- Telefone: (11) 1234-5678

## 🔄 Atualizações

Para manter a landing page atualizada:
1. Monitore o desempenho com Lighthouse
2. Atualize regularmente as dependências
3. Mantenha o conteúdo relevante e atualizado
4. Teste em diferentes dispositivos e navegadores

## 📈 Melhorias Futuras

Possíveis melhorias para considerar:
- [ ] Integração com CRM
- [ ] Chat ao vivo
- [ ] Sistema de blog
- [ ] Multi-idioma
- [ ] Integração com redes sociais
- [ ] Newsletter
- [ ] PWA (Progressive Web App)

---

**Desenvolvido com ❤️ para Jardins Íntegra**