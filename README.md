# ServerTimeline

A [Vencord](https://vencord.dev) plugin. All your Discord servers on a timeline: when you joined, how long you've stayed and how many you joined per year.

Right-click any server icon and pick **Server Timeline**, or use **Server Timeline** in the Vencord toolbox (needs the VencordToolbox plugin).

🇧🇷 [Leia em português](#português)

## Features

- Stats: number of servers, servers joined this year, average stay, servers you own, your oldest and newest server
- A chart of servers joined per year
- A list sortable by join date, server age or name; click a server to open it
- **Copy summary** copies your timeline stats to paste in chat

## Installation

This is a third-party plugin, so Vencord has to be built from source ([official guide](https://docs.vencord.dev/installing/custom-plugins/)).

1. Install [Git](https://git-scm.com), [Node.js](https://nodejs.org) and pnpm (`npm i -g pnpm`).
2. Clone and set up Vencord:
   ```sh
   git clone https://github.com/Vendicated/Vencord
   cd Vencord
   pnpm install
   ```
3. Put this repository's files in `Vencord/src/userplugins/serverTimeline/`.
4. Run `pnpm build`, then `pnpm inject`.
5. Restart Discord and turn the plugin on under Settings → Vencord → Plugins.

To update, replace the files, run `pnpm build` again and press Ctrl+R in Discord.

---

## Português

Plugin para o [Vencord](https://vencord.dev). Todos os seus servidores do Discord em uma linha do tempo: quando você entrou, quanto tempo ficou e quantos entrou por ano.

Clique com o botão direito em qualquer servidor e escolha **Server Timeline**, ou use **Server Timeline** no menu de ferramentas do Vencord (precisa do plugin VencordToolbox).

### Instalação

Plugins de terceiros exigem o Vencord compilado a partir do código-fonte ([guia oficial](https://docs.vencord.dev/installing/custom-plugins/)).

1. Instale o [Git](https://git-scm.com), o [Node.js](https://nodejs.org) e o pnpm (`npm i -g pnpm`).
2. Baixe e prepare o Vencord:
   ```sh
   git clone https://github.com/Vendicated/Vencord
   cd Vencord
   pnpm install
   ```
3. Coloque os arquivos deste repositório em `Vencord/src/userplugins/serverTimeline/`.
4. Rode `pnpm build` e depois `pnpm inject`.
5. Reinicie o Discord e ative o plugin em Configurações → Vencord → Plugins.

---

Part of the Insights series by **lucas.vmm**, with [ServerInsights](https://github.com/lvmmkkj/serverInsights), [ServerHealthCheck](https://github.com/lvmmkkj/serverHealthCheck), [UserInsights](https://github.com/lvmmkkj/userInsights), [ChannelInsights](https://github.com/lvmmkkj/channelInsights) and [ServerTimeline](https://github.com/lvmmkkj/serverTimeline).

Made with help from Claude Code. Licensed under [GPL-3.0](LICENSE).

---

<!-- assinatura -->
Feito por **Lucas Vinicius de Moura Medeiros** ([lvmmkkj](https://github.com/lvmmkkj) · yngs_ · yngskkj · yangss666 · lucas.vmm) · [yngs.dev](https://yngs.dev)
