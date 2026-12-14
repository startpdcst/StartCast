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
