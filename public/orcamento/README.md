# Orçamentos — páginas de cliente (geradas, não editar à mão)

Os arquivos `ze-maria/index.html` e `posto-w3/index.html` são as páginas de
proposta de cada cliente, geradas a partir da plataforma de orçamentos da
Muse (artefato `plataforma-de-orcamentos-bonelli-arquitetura`, v6) pelo
botão "Baixar página do cliente" — com o aceite completo (escolha de
projetos dentro do aceite, selo "15% OFF" no Pix, nome, "Li e confirmo" e
botão único) e o checkout gerado na hora via API do InfinitePay
(handle `brabalab`).

Como ficam no `public/`, o build do Vite as copia para a saída e elas
sobrevivem a rebuilds do site — NÃO estão em `docs/` à mão. Para
atualizar uma página (novo cliente, valor ou texto): gerar de novo na
plataforma e substituir o `index.html` correspondente aqui; depois
rebuild + publicar `docs/`.

Rotas ao vivo:
- /orcamento/ze-maria/ — proposta única, R$ 996, SEM pagamento configurado
- /orcamento/posto-w3/ — 2 propostas, R$ 997 cada, checkout dinâmico

As páginas NÃO aparecem no menu público do site — o acesso é só pelo
link direto que o Vítor manda ao cliente.
