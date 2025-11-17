# NexaShare — Patch Notes

Versão base: 1.0
Data do snapshot atual: 2025-11-16
Versão atual : 2.0

Resumo
---
Este documento lista as mudanças aplicadas ao projeto NexaShare desde a "versão 1.0" até o estado atual (snapshot em 2025-11-16). As alterações focam em organização de ativos (CSS/JS), correções de UX, persistência de tema/sessão, proteção de funcionalidades e inclusão de materiais com links e PDFs locais.

Principais alterações (visão geral)
- Centralização de estilos e scripts: remoção de estilos e scripts inline quando possível; regras principais consolidadas em `ldpg.css` e `script.js`.
- Autenticação simulada: login/registro via `localStorage` com saudação do usuário (ex.: 'Olá, <username>') e proteção da calculadora (só acessível estando logado).
- Tema escuro: botão de alternância de tema adicionado e persistido entre páginas via `localStorage`. Botão fixo no canto inferior esquerdo em páginas relevantes (ex.: calculadora).
- Materiais: criação da página `Materiais.html` com seções (Português, Matemática, História); inclusão de links externos (TodaMatéria, Wikipédia) e PDFs locais em `assets/pdfs/`.
- Carousel: imagens do carrossel na `Página Inicial.html` tornadas clicáveis com links internos (antes apontavam para caminhos locais `file://`).

Arquivos adicionados / reorganizados
- `assets/pdfs/` — nova pasta com PDFs usados pelas seções de materiais:
  - `Historia.pdf`
  - `Lingua-Portuguesa-GRAFICA-Texto.pdf`
  - `Matemática Básica I-Livro.pdf`
- `PATCH_NOTES.md` — este arquivo

Principais arquivos modificados
- `ldpg.css` — centralização de regras, remoção de divisória global do header, estilos para `.materials-header` e regras de tema.
- `script.js` — lógica de tema, persistência, saudação e proteção de calculadora (nota: o arquivo foi alterado e o usuário devolveu versões manuais; verificar a versão final antes de deploy).
- `Materiais.html` — seções por matéria, links para PDFs locais e TodaMatéria/Wikipedia, botões de abrir/baixar atualizados.
- `Página Inicial.html` — carousel atualizado com links relativos internos.
- `calculadora.html` — adição de `body` com classe de página (`page-calculadora`) e ajustes visuais (gradiente, navbar mais escura no modo escuro).

UX / Visual
- Removida a linha divisória global do header; adicionada linha divisória específica em `.materials-header` e reposicionada conforme pedido.
- Navbar compactada (padding reduzido) mantendo logo em tamanho controlado; navbar altera visual no modo escuro.
- Botão de alternância de tema estilizado e posicionado (fixo em páginas específicas).

Materiais e ativos
- PDFs movidos para `assets/pdfs/` e integrados como links de download nas seções.
- Links externos (TodaMatéria e Wikipédia) adicionados como leitura complementar.
- Botões e itens que apontavam para `#` (placeholders) foram removidos ou atualizados para apontar para os PDFs/recursos reais.

Comportamento funcional
- Login redireciona para `Página Inicial.html` quando bem-sucedido.
- Saudação do usuário exibida na navbar usando o campo `username` salvo no cadastro.
- Calculadora permanece bloqueada para usuários não autenticados (ver `script.js`).

Como testar rapidamente (local)
1. Abra `Página Inicial.html` no navegador a partir da pasta do projeto (recomendado: servir por um servidor local, ex. python -m http.server).
2. Verifique o carrossel: clique nas imagens — devem redirecionar para `Materiais.html` e `calculadora.html`.
3. Abra `Materiais.html`: verifique que cada seção possui botão "Abrir material completo (PDF)" e "Baixar pacote (PDF)" e que os downloads funcionam (apontam para `assets/pdfs/`).
4. Teste login em `login.html` (use credenciais de teste criadas via `cadastro.html` se necessário). Verifique a saudação na navbar e a liberação da calculadora.
5. Altere o tema (botão de tema) e recarregue a página — o tema deve persistir.

Notas importantes / pendências
- `script.js` foi modificado várias vezes; o usuário reverteu manualmente em determinado ponto.
- Transições suaves no navbar/links ainda não implementadas (pendente).
- Remoção completa de comentários e documentação em headers dos arquivos ainda pendente (pendente).

Próximos passos 
- Finalizar revisão e unificação de `script.js` (merge/restore) e rodar testes funcionais.
- Implementar transições CSS para navbar e links (melhora visual ao alternar tema).
- (Opcional) Criar páginas individuais de material com visualizador (iframe/pdf.js) e mini-resumos.

Versão
— pequenas melhorias e organização de ativos; mantém retrocompatibilidade com v1.0.

— Fim do patch notes —
