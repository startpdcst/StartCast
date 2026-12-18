# Site do StartCast

Página com todos os episódios do canal (atualizada automaticamente todo dia) e calendário das próximas publicações.

## Arquivos
- `index.html` — a página (não precisa mexer)
- `agenda.js` — **o único arquivo que você edita**: datas do calendário, horário padrão, links do Spotify/Deezer/Apple
- `episodes.json` — lista de episódios, preenchida sozinha pelo robô
- `scripts/` e `.github/workflows/` — a atualização diária automática
- `assets/` — logo e banner

## Colocar no ar (GitHub Pages, grátis) — ~10 minutos
1. Crie uma conta em github.com e clique em **New repository** (nome sugerido: `startcast`, público).
2. Clique em **uploading an existing file** e arraste TODO o conteúdo desta pasta (inclusive a pasta `.github`; se ela não aparecer ao arrastar, use Add file > Create new file e digite `.github/workflows/atualizar-episodios.yml`, colando o conteúdo do arquivo). Clique em **Commit changes**.
3. Em **Settings > Pages**: Source = *Deploy from a branch*, Branch = `main` e pasta `/ (root)`. Salve. Em ~1 minuto o endereço aparece ali (algo como `seuusuario.github.io/startcast`).
4. Em **Settings > Actions > General > Workflow permissions**: marque **Read and write permissions** e salve.
5. Vá na aba **Actions**, escolha **Atualizar episódios** e clique em **Run workflow**. Em segundos o `episodes.json` é preenchido e os episódios aparecem na página.

A partir daí o robô roda todo dia às 6h (e aos sábados às 19h, logo após a estreia). Nada mais a fazer.

## Listar TODOS os episódios (chave gratuita do YouTube) — opcional mas recomendado
Sem chave, o site mostra os 15 vídeos mais recentes. Com chave, mostra todos.
1. Acesse console.cloud.google.com, crie um projeto e ative a **YouTube Data API v3**.
2. Em **Credenciais > Criar credenciais > Chave de API**, copie a chave.
3. No GitHub: **Settings > Secrets and variables > Actions > New repository secret**. Nome: `YT_API_KEY`, valor: a chave.
4. Rode o workflow de novo (Actions > Run workflow).

## Atualizar o calendário
No GitHub, abra `agenda.js`, clique no lápis (editar), adicione uma linha como as existentes, e clique em **Commit changes**. A página se atualiza em ~1 minuto. Datas passadas somem sozinhas.

## Observações
- Se não houver nenhuma alteração no repositório por 60 dias, o GitHub pausa agendamentos. Como o calendário é editado com frequência (e o robô grava novos episódios), isso não deve ocorrer; se acontecer, basta clicar em "Enable workflow" na aba Actions.
- Para usar um domínio próprio (ex.: startcast.com.br): Settings > Pages > Custom domain.

## Se a lista de episódios ainda estiver vazia
Enquanto o robô não rodou pela primeira vez, a página tenta buscar os vídeos direto do canal (uma reserva que mostra só os mais recentes). Depois de rodar o workflow uma vez (passo 5), a lista completa passa a vir do `episodes.json`.

## Vendo no celular
O jeito certo é abrir o **link do site** (GitHub Pages) no navegador do celular. Abrir só o arquivo `index.html` baixado ou a prévia do arquivo (WhatsApp, Drive, e-mail) não funciona direito: a pasta `assets` e o `episodes.json` não vêm junto. A página agora tem logo, banner e uma cópia da agenda embutidos, então mostra o essencial mesmo assim, mas a lista completa de episódios só aparece no site publicado.
Se editar `agenda.js`, a cópia embutida no `index.html` não muda sozinha; no site publicado isso não importa, pois o `agenda.js` é carregado primeiro.

## Fale conosco: ligar o recebimento das mensagens (3 minutos, grátis)
O formulário já está na página, mas precisa de um endereço para onde mandar as mensagens. O jeito mais simples é o Formspree:
1. Crie uma conta em **formspree.io** (plano gratuito: até 50 mensagens por mês) e clique em **New Form**.
2. Informe o e-mail onde quer receber as mensagens e dê um nome (ex.: "StartCast").
3. Copie o endereço do formulário, parecido com `https://formspree.io/f/abcdwxyz`.
4. No `agenda.js`, cole entre as aspas de `endpoint: ""` e salve (commit no GitHub).
Pronto: cada mensagem chega no seu e-mail e fica guardada no painel do Formspree, onde dá para ver todas, filtrar e exportar.

O que chega para vocês: tipo (pergunta, comentário ou sugestão), a mensagem e, se a pessoa se identificou, nome, e-mail e se pode citar o nome no episódio. No modo anônimo, nome e e-mail não são enviados. Observação: como em qualquer formulário na internet, o serviço de envio pode guardar dados técnicos da conexão, então evite prometer "anonimato total".

## Novidades

### Episódio agendado no YouTube: "Em breve"
Quando você agenda uma estreia no YouTube, a lista de episódios mostra a data da estreia (por exemplo, "1 de janeiro de 2027 · estreia às 18h30") com a etiqueta **Em breve**. Na data e hora marcadas, a etiqueta passa sozinha para **Mais recente**, mesmo que a página esteja aberta.
O robô percebe o agendamento lendo a página do vídeo no YouTube. Não pude testar isso com o YouTube de verdade, então confira depois que você agendar o próximo. Se o episódio aparecer com a data errada, use o plano B: na linha da agenda em `agenda.js`, acrescente o link do vídeo agendado:
`{ data: "2027-01-01", titulo: "Especial de Ano Novo", video: "https://www.youtube.com/watch?v=CODIGO" }`
Com isso a página usa a data e o horário da agenda para o "Em breve".

### Instagram
O botão do Instagram fica no topo e no rodapé. O link está em `agenda.js`, no campo `instagram` (deixe vazio para esconder o botão).

### Bastidores: como postar fotos
A seção **Bastidores** mostra as fotos das gravações, do estúdio e dos convidados, com filtro (Todas, Bastidores, Convidados) e foto ampliada ao clicar.
Para postar: no GitHub, abra a pasta `fotos/bastidores` (gravações e estúdio) ou `fotos/convidados` (fotos com convidados), clique em **Add file > Upload files**, arraste as fotos e clique em **Commit changes**. Em alguns minutos elas aparecem no site. Não precisa editar mais nada.
- **Legenda:** é o nome do arquivo. Ex.: `2026-12-12 Gravação do episódio 5.jpg` vira a legenda "Gravação do episódio 5".
- **Data:** o começo do nome (AAAA-MM-DD) é opcional e serve para ordenar, com as mais recentes primeiro. Nomes padrão de celular (IMG_1234.jpg) ficam sem legenda.
- **Formatos:** JPG, PNG e WEBP. Fotos de iPhone (HEIC) também costumam funcionar.
- **Tamanho:** pode subir as fotos originais. O robô cria versões leves para o site e não mexe nas suas.
- **Apagar uma foto:** exclua o arquivo da pasta `fotos/...` no GitHub. Ela some do site em alguns minutos.
- **Conferir:** aba **Actions** do GitHub, execução "Atualizar site". Se alguma foto tiver problema, o aviso aparece lá.
Mostre só fotos de pessoas que autorizaram a publicação.
