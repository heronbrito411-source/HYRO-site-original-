HYRO — SITE OFICIAL
===================

Projeto estático em HTML5, CSS3 e JavaScript, preparado para GitHub Pages.
O aplicativo original não é alterado por este projeto.

ENDEREÇOS
---------
Site planejado: https://heronbrito411.github.io/HYRO-site/
Aplicativo:     https://heronbrito411-source.github.io/HYRO-aplicativo-/
Repositório do site: HYRO-site
Usuário GitHub: heronbrito411

ATENÇÃO SOBRE O APLICATIVO E PWA
--------------------------------
Na verificação realizada durante a criação deste pacote, o endereço do aplicativo
retornou HTTP 404 para a ferramenta de acesso. Portanto, não foi possível confirmar
que o endereço esteja publicado nem verificar manifest.json, Service Worker,
ícones, HTTPS, start_url, scope ou display: standalone.

O site mantém os dois botões apontando exatamente para o endereço fornecido.
O botão de instalação usa o evento beforeinstallprompt quando o navegador e o
aplicativo o disponibilizam; caso contrário, abre o aplicativo e apresenta as
orientações manuais. Não há promessa de instalação PWA garantida.

Os cartões de recursos estão identificados como ESCOPO PLANEJADO. Isso evita
apresentar funcionalidades ainda não confirmadas como se já estivessem ativas.
A imagem de telas do telefone é uma ilustração demonstrativa, não uma captura real.

PUBLICAR PELO CELULAR ANDROID
-----------------------------
1. Baixe o arquivo ZIP do projeto.
2. Abra o gerenciador de arquivos do Android e localize o ZIP baixado.
3. Toque em Extrair/Descompactar. Será criada a pasta HYRO-site.
4. Abra o navegador e entre em https://github.com/.
5. Entre na sua conta GitHub (ou crie uma, se ainda não tiver).
6. Toque no botão + e escolha New repository.
7. Digite HYRO-site como nome do repositório.
8. Selecione Public e crie o repositório.
9. Dentro do repositório, escolha Add file > Upload files.
10. No seletor de arquivos, abra a pasta HYRO-site extraída e selecione
    os arquivos index.html, styles.css, script.js, README.txt e a pasta assets.
    Se o seletor permitir, selecione todos os itens de dentro da pasta.
11. IMPORTANTE: index.html deve ficar diretamente na raiz do repositório,
    não dentro de uma segunda pasta HYRO-site/HYRO-site/.
12. Role até Commit changes, escreva uma mensagem (por exemplo, "Publica site HYRO")
    e confirme em Commit changes.
13. Abra Settings no repositório.
14. No menu lateral, abra Pages.
15. Em Build and deployment, escolha Deploy from a branch.
16. Em Branch, selecione main.
17. Na pasta, selecione /(root).
18. Toque em Save.
19. Aguarde alguns minutos. Volte à página Pages para conferir o endereço publicado.
20. Abra https://heronbrito411.github.io/HYRO-site/ e teste o site no celular.

DICA: a interface do GitHub para celular pode variar. Se não encontrar algum menu,
ative a opção "Site para computador" do navegador.

ERROS COMUNS
-------------
- Enviar o ZIP sem extrair: GitHub Pages não publica o conteúdo interno do ZIP.
  Extraia primeiro e envie os arquivos e a pasta assets.
- Criar uma pasta extra: se o repositório mostrar apenas uma pasta HYRO-site e
  index.html estiver dentro dela, mova os itens para a raiz.
- Esquecer o GitHub Pages: confira Settings > Pages e configure main / (root).
- Página 404: confirme que o repositório é público, chama-se HYRO-site, que
  index.html está na raiz e que a publicação terminou.
- Estilos ou imagens ausentes: não renomeie styles.css, script.js ou assets;
  preserve a estrutura de pastas e os caminhos relativos.

COMO TESTAR O SITE
------------------
- Abra o endereço publicado e confira cabeçalho, menu, âncoras e todas as seções.
- Em celular, teste o menu, os botões e a rolagem; não deve haver rolagem horizontal.
- Confirme que INSTALAR HYRO e ABRIR APLICATIVO levam a:
  https://heronbrito411-source.github.io/HYRO-aplicativo-/
- Compartilhe o link do site em um aplicativo que mostre prévia para conferir título,
  descrição e imagem Open Graph. A prévia pode levar algum tempo para atualizar por cache.

COMO TESTAR A INSTALAÇÃO DO APLICATIVO
--------------------------------------
1. Primeiro confirme que o endereço do app abre normalmente.
2. Android: abra no Chrome. Se aparecer "Instalar app" no menu, selecione e confirme.
   Se aparecer apenas "Adicionar à tela inicial", siga essa opção.
3. iPhone: abra no Safari, toque em Compartilhar e depois em Adicionar à Tela de Início.
4. Se a opção não aparecer, isso não significa que o site oficial esteja com defeito:
   a instalação depende de o aplicativo estar preparado como PWA e das regras do navegador.
5. Para confirmar a configuração técnica do app, o desenvolvedor deve verificar no
   repositório HYRO-app- a existência e o funcionamento de manifest.json, Service Worker,
   ícones, HTTPS, start_url, scope e display: standalone. Este pacote não modifica esse
   repositório nem consegue certificar esses requisitos.

ARQUIVOS
--------
index.html       Página principal e metadados sociais
styles.css       Identidade visual e layout responsivo
script.js        Menu mobile, ano automático e tentativa real de instalação PWA
assets/logo.svg  Marca vetorial HYRO (H com quatro traços laterais)
assets/icon.svg  Ícone monocromático
assets/og-image.png Imagem de compartilhamento 1200 x 630

Não há banco de dados, dependências de build ou serviços pagos.
