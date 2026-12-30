<!-- source-sha256: 23c2b5531302c3e9dd777c647f5c9e52c701721ee2558e6fc43ca2b1fed642ce -->
> Esta página foi traduzida automaticamente e pode conter erros. A página em inglês é a referência: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenSpecs" width="100%"></p>

# aGoldenSpecs

Um relatório de especificações do dispositivo em que é executado: PCs com Windows e Linux, celulares e tablets Android, e Android TV / Google TV.

Livre e de código aberto. Os downloads são compilados a partir do código deste repositório pelo GitHub, e você pode verificar isso por conta própria (veja [Verificando por conta própria](#checking-it-yourself)).

## Idiomas

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. O francês foi escrito manualmente; os outros foram traduzidos com modelos de IA
(um local, e o Claude para as linhas novas desde a 2.0) e depois verificados: algumas linhas podem soar um pouco rígidas.
Correções são bem-vindas (abra uma issue).

O app abre no idioma do seu dispositivo, se disponível, ou em inglês caso contrário. **Configurações → Idioma** altera isso a qualquer momento: um menu que pode ser recolhido, com uma caixa de busca, cada idioma escrito em seu próprio nome. Todo o texto está no próprio app (`web/lang/`): nada é traduzido online e nada é baixado. O relatório na tela, tanto as imagens quanto o relatório .txt, seguem o idioma (títulos, rótulos e valores; os nomes dos modelos permanecem como estão). No Android, alguns valores compostos por várias partes ainda podem aparecer em inglês.

## Agradecimentos especiais

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cérebro humano, testes e ideias
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cérebro humano, testes e ideias
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cérebro humano, testes e ideias
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cérebro humano, testes e ideias

## Prévia

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-dark.png"><img src="docs/screenshots/specs-specs-dark.png" width="420" alt="A tela Especificações"></a><br><b>A tela Especificações</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-build-dark.png"><img src="docs/screenshots/specs-build-dark.png" width="420" alt="Editor de Compilação"></a><br><b>Editor de Compilação</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-light.png"><img src="docs/screenshots/specs-specs-light.png" width="420" alt="Altamente detalhado (claro)"></a><br><b>Altamente detalhado (claro)</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-settings-dark.png"><img src="docs/screenshots/specs-settings-dark.png" width="420" alt="Configurações"></a><br><b>Configurações</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-speed-dark.png"><img src="docs/screenshots/specs-speed-dark.png" width="420" alt="Teste de velocidade"></a><br><b>Teste de velocidade</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-phone-amoled.png"><img src="docs/screenshots/specs-phone-amoled.png" width="220" alt="Aparência de celular (AMOLED)"></a><br><b>Aparência de celular (AMOLED)</b></td></tr>
</table>

<sub>As capturas de tela mostram as próprias telas do aplicativo com um PC fictício e um celular fictício (nomes de peças reais, nenhum dispositivo real): nada nelas foi lido de um computador real. A imagem do celular é a mesma página no tamanho de celular.</sub>

## Primeiro início

Na primeira vez que você abrir (e uma vez após uma atualização), um breve **Iniciar configuração** percorre todas as configurações. Nada muda a menos que você mude; **Manter tudo e iniciar** deixa tudo como está, e Configurações → Iniciar configuração → **Executar a configuração inicial novamente** mostra novamente. Em um computador, as etapas são ícones em um caminho na parte superior (clique em qualquer um para pular para ele), cada etapa mostra o que você mudou com **Desfazer**, e Voltar e Próximo permanecem visíveis. Em um tablet, é uma única tela de revisão rápida, em um celular, um grupo por tela. **Perguntar antes de sair** (Configurações, desativado) faz com que o X e Sair perguntem primeiro.

## O que ele faz

- **A tela de Especificações:** seu dispositivo como um banner com suas principais partes e uma pontuação geral; em uma janela de computador larga, também **Agora** (o quão ocupados estão o processador, a placa de vídeo e a memória e o quão cheio está o disco do sistema, lido deste PC a cada 3 segundos enquanto a tela estiver aberta) e um cartão para cada parte principal com sua pontuação.
- **Quatro níveis:** Mínimo, Geral, Detalhado e Altamente detalhado.
- **Um cartão para cada parte:** sistema, processador, gráficos, memória, placa-mãe, discos, telas, rede, áudio, bateria, câmeras, sistema operacional…
- **Quatro abas adicionais (Windows e Linux):**
  - **Editor de compilação:** suas partes à esquerda; escolha uma e selecione outra da lista completa (pesquisar, ordenar, **Apenas o que cabe**) para ver a pontuação que o PC editado teria para jogos, trabalho e uso diário, as verificações **Antes de comprar** (soquete e placa, tipo de memória, fonte de alimentação, o comprimento do cartão em relação ao seu gabinete, um processador que limitaria o cartão) e uma estimativa de fps para 12 jogos. O Windows não consegue ler a fonte de alimentação, o gabinete ou o cooler, então você os digita uma vez. **Salvar como compilação**, **Obter seu código de compartilhamento**, **Comparar com meu PC**, **Redefinir para meu PC**. Para processadores, placas de vídeo e memória há a escolha **Peças de desktop**, **Peças de notebook** ou **Desktop e notebook**: chips de notebook (Laptop GPU, Max-Q e modelos M) e memória de notebook (SODIMM) também estão na lista, marcados como só notebook.
  - **Comparar:** suas compilações salvas (renomear, remover) e códigos de compartilhamento. Um código (como `AGS1-0400-800N-…`) contém apenas as partes: sem nomes e sem números de série. Ambas as pontuações lado a lado, parte por parte e por uso.
  - **Ranking:** onde seu PC se situa entre 5.000 PCs típicos, com pesquisa e filtros, sua parte mais fraca e onde uma troca o colocaria. Os PCs típicos são compostos com base na frequência de cada parte (partes da Steam Hardware Survey, mantidas dentro do app): eles não são PCs de pessoas reais.
  - **Verificações:** avisos (discos enchendo, saúde do disco, memória abaixo de sua velocidade nominal ou um único pente, BIOS antiga, discos rígidos, desgaste da bateria), **O que ainda pode suportar** (slots de memória, discos, telas, USB, energia), **Alterado desde** um scan anterior (um scan por dia é mantido, os 30 mais recentes) e **Consegue rodar este jogo?** (veja *O que ele envia pela internet*).
  - As pontuações vêm de uma lista de partes dentro do app (`web/parts.js`); **Buscar novamente** obtém a cópia mais recente desse arquivo deste repositório.
- **Teste de velocidade (aba própria, também em celulares e tablets):** o ping, o download e o upload desta conexão, para que ela serve (chamadas de vídeo, filmes em 4K, jogos online, quanto demora um jogo de 100 GB), seus testes anteriores em lista ou gráfico, e uma imagem ou um texto para compartilhar. Só começa quando você pressiona **Iniciar teste** e precisa da Internet ligada (desligada no início); enquanto está desligada, o botão abre essa configuração.
- **Salvar como JPEG + TXT:** `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (Windows) ou `~/aGolden/aGoldenSpecs/Files` (Linux), ou a pasta que você escolher (veja *Onde ele guarda as coisas*); `Documents/aGoldenApps/aGoldenSpecs` no Android: uma imagem de todo o hardware e a mesma lista como texto.
- **Imagem de resumo rápido:** uma imagem para compartilhar. Em uma janela larga, ela fica ao lado do relatório, exatamente como será salva, com **Salvar imagem** e **Copiar imagem** (copia para a área de transferência, apenas quando você pressionar). Acima dela, os quatro níveis são quatro pequenas imagens: pressione uma para escolher o nível. Em uma janela estreita, o botão **Imagem de resumo rápido** salva. Ela segue o nível que você escolhe e contém o que o relatório contém naquele nível: Mínimo mostra as seis partes principais apenas com o nome de cada item; os outros níveis mostram cada parte e cada item (cada disco, cada tela) com seus próprios fatos. Nada é cortado ou resumido, então a imagem cresce com o nível. O nível é escrito na parte inferior da imagem.
- **Seguro para compartilhar:** o nome próprio do dispositivo (por exemplo, "PC do Alex") nunca é exibido nem salvo: o fabricante e o modelo são mostrados no lugar. Os nomes dos dispositivos Bluetooth ficam fora da página, dos arquivos salvos, de seus nomes de arquivo e da imagem de resumo até você tocar em **Mostrar informações pessoais** na tela **Especificações** ou ativar **Configurações → Privacidade → Mostrar informações pessoais (nomes dos dispositivos Bluetooth)**, desativado no início.
- **Adicionar um link "Feito com" (opcional, desligado):** uma caixa de seleção na tela de Especificações. Selecionada, a imagem e o texto salvos terminam com um link para este repositório; não selecionada, eles nomeiam o app e sua versão, mas não carregam nenhum link.
- **Pesquisar ↗:** ao lado de cada parte: uma pesquisa para ela (no site do próprio fabricante quando o fabricante é conhecido), no seu navegador.
- **✨ Explique (opcional, IA inicia em Desligado):** o que o dispositivo é bom e fraco, e o que atualizar primeiro, da IA que você escolher.
- **Internet inicia desligada.** Configurações → IA/Internet → **Internet** está desligada na primeira vez que você abre o app: **Buscar novamente** fica invisível e **Consegue rodar este jogo?** diz *Internet está desligada neste app* até você ativá-la. Desligá-la novamente primeiro lista tudo o que para. Não parado por isso: *Verificar atualizações* (seus próprios interruptores sob Atualizações).
- **IA inicia em Desligado.** Configurações → IA/Internet → **Quem responde ✨** inicia em **Desligado**: o botão ✨ fica invisível e nada é enviado para uma IA. As escolhas: **Claude** (sua própria chave de API Claude), **OpenRouter** (sua própria chave OpenRouter; modelos gratuitos ou pagos), **Outro serviço** (qualquer endereço e chave compatíveis com OpenAI que você digitar) e **Neste PC (Ollama)** (um modelo neste computador: nada sai dele). Com a Internet desligada, apenas o Ollama pode responder.
- **Backup (opcional, desligado, Windows, Linux e Android):** o ícone de salvar ao lado de Configurações. Uma cópia das configurações do app (suas chaves apenas em uma cópia bloqueada com senha) vai para os lugares que você escolher: **uma pasta** (pastas do OneDrive, Google Drive ou Dropbox também funcionam), **uma chave USB** (copiada quando estiver conectada) ou **WebDAV / Nextcloud** (um endereço que você digita; apenas enquanto a Internet estiver ligada). **A cada alteração**, **Uma vez por dia** ou **Apenas quando eu pressionar**; as últimas 10 cópias são mantidas em cada lugar, e cada cópia também é mantida em `C:\Users\<you>\aGolden\aGoldenSpecs\Backups`. **Bloquear com senha**: a cópia é criptografada (AES-256-GCM, com uma chave feita a partir da sua senha por scrypt); a senha não pode ser recuperada. **Comparar** mostra o que uma cópia alteraria e **Restaurar** a recupera (uma cópia de como as coisas estão agora é feita primeiro). Cada cópia nomeia o dispositivo com um rótulo inventado (como *PC 4F2A*), nunca o nome do seu PC.
- **Configurações → Logs (Windows e Linux):** o app mantém uma lista curta de seus próprios erros apenas neste computador (`Settings\logs\errors.txt`, no máximo 512 KB, um arquivo mais antigo mantido; Redefinir o esvazia). Nada é enviado. **Exportar meus logs** salva uma cópia com detalhes pessoais removidos primeiro (seu nome de usuário, o nome deste computador, sua pasta inicial, endereços de e-mail e internet, chaves) e a mostra antes de você salvá-la.
- **Configurações em uma janela larga:** cada grupo é um cartão, em 2 ou 3 colunas, com uma pesquisa no topo (ela também encontra correspondências próximas), e Atualizações e a Zona de Perigo na parte inferior. **Onde o app está** mostra o .exe (AppImage) com **Mostrar** e **Mover…**.
- **Telas de toque:** deslize para a esquerda ou para a direita para mudar de abas. Uma pré-visualização de imagem abre maior quando você a pressiona.
- **Sem números de série, sem endereços MAC, sem endereços IP, sem nomes de Wi-Fi:** eles nunca são coletados. Um adaptador de rede cuja velocidade o Windows não relata mostra **Desconhecido** em vez de um número inventado.
- **Salvar um relatório por si só (opcional, desligado):** salva um novo relatório quando algo mudou. Desligado: relatórios são salvos apenas quando você pressiona Salvar.
- **Atualizações:** *Verificar atualizações* (no topo e em Configurações → Atualizações; Android: puxe para baixo) abre uma tela com cada etapa; instalado apenas quando você pressiona Atualizar. *Verificar atualizações ao abrir o app* é opcional. *Instalar imediatamente quando eu pressionar Verificar atualizações* (Configurações → Atualizações, desligado) instala uma versão que uma verificação iniciada por você encontra.
- **Seu visual:** temas Claro, Escuro e AMOLED, tamanho do texto, movimento, opções da bandeja e *Iniciar com o Windows* (Linux: *Iniciar quando eu fizer login*), todos desligados. No Linux, o ícone da bandeja precisa de suporte a AppIndicator (no GNOME, uma extensão).

**Tudo começa desligado.** Todas as chaves em Configurações estão desligadas na primeira vez que você abre o app (Internet também, e IA em Off), e o app não vai online até você ligar Internet e pressionar algo (ou pressionar *Check for updates*). O tema segue a configuração de claro / escuro do seu dispositivo até você escolher um.

## Baixar e executar

### Windows 10 / 11 (64-bit)
1. Baixe **`aGoldenSpecs.exe`** do [último lançamento](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest).
2. Execute-o. Nada a instalar.
3. O arquivo não possui assinatura de código (isso custa dinheiro todos os anos), portanto, o Windows pode exibir *"O Windows protegeu seu PC"*: clique em **Mais informações → Executar mesmo assim**. Para ter certeza de que o arquivo foi realmente compilado a partir deste código, consulte [Verificando por conta própria](#checking-it-yourself).

### Linux (64-bit)
1. Baixe **`aGoldenSpecs.AppImage`** do [último lançamento](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest).
2. Torne-o executável: clique com o botão direito → Propriedades → *Permitir executar arquivo como programa*, ou `chmod +x aGoldenSpecs.AppImage`.
3. Abra-o. Nada para instalar, sem direitos de administrador. Se não abrir, inicie-o a partir de um terminal para ver o motivo; alguns sistemas precisam do FUSE 2 para AppImages (Ubuntu 24.04 ou mais novo: `sudo apt install libfuse2t64`).

### Android 10 ou mais novo (celulares, tablets, TVs)
1. Baixe **`aGoldenSpecs.apk`** da [última versão](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) no seu celular.
2. Abra-o e permita que seu navegador instale aplicativos quando o Android solicitar.
3. Instale. As atualizações vêm apenas deste repositório.

Ou instale-o a partir do [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), que instala e atualiza todos os aplicativos aGolden.

O .exe e o AppImage são executados a partir de qualquer pasta em que você os coloque, e você pode movê-los a qualquer momento: o que o aplicativo mantém está em
sua própria pasta (veja [Onde ele guarda as coisas](#where-it-keeps-things)), nunca ao lado dela.

## Onde ele guarda as coisas

- **Windows:** tudo que o app mantém fica em uma única pasta da sua conta do Windows, `C:\Users\<you>\aGolden\aGoldenSpecs`:
  `Settings` (suas configurações, posição da janela, suas chaves se você adicionar alguma, seus builds salvos e as partes que você digitou, um scan por dia para Checks (os 30 mais recentes, apenas partes), os jogos que você verificou, seus testes de velocidade (os 100 mais recentes), e a lista de partes se você pressionar *Fetch again*, e `logs` com seus próprios erros), `Files` (os relatórios que você salva, a menos que escolha outra pasta), `Backups` (apenas se você usar Backup) e, se o app precisar de um programa auxiliar, `bin` (verificado contra seu
  SHA-256 antes de cada inicialização; nada é executado de uma pasta temporária). Apenas a sua conta pode abri-la, então cada conta
  em um PC compartilhado tem a sua própria.
- **Linux:** o mesmo, em `~/aGolden/aGoldenSpecs`.
- **Android:** configurações e chaves ficam dentro do app; os arquivos que você salva vão para `Documents/aGoldenApps/aGoldenSpecs` (pastas antigas são movidas para lá uma vez; um arquivo que o Android não permite mover fica onde está).
- **O .exe (ou AppImage) pode ficar em qualquer pasta** e você pode movê-lo a qualquer momento: nada depende de onde ele está. Ele nunca
  se move sozinho.
- **Vindo de uma versão anterior:** suas configurações são movidas para cá uma vez de `%APPDATA%\aGoldenSpecs` (Linux `~/.config/aGoldenSpecs`);
  a pasta antiga é removida apenas após a cópia ser verificada. Uma pasta de arquivos usada por uma versão anterior que ainda contém
  arquivos continua sendo usada (nada se move sozinho).
- **Chaves e senhas (suas chaves de IA, e as senhas de WebDAV e Backup) são mantidas criptografadas:** no Windows com a proteção própria do Windows para a sua conta (DPAPI), no Linux no
  cofre de chaves do sistema (sem cofre de chaves: apenas enquanto o app está em execução, então você insere novamente na próxima vez), no Android no Android Keystore.
  Uma que uma versão anterior mantinha em texto puro é criptografada na primeira vez que é lida.

**Configurações → Where files are saved → Change…** escolhe outra pasta; **Use the default** volta. Quando você muda, o app pergunta se deve mover o que já está salvo: nada é movido de uma pasta que você escolheu (apenas da sua própria pasta Files); qualquer outra coisa nessa pasta permanece, e se não houver nada próprio, nada é perguntado. Configurações → **This app's folder** → **Open** mostra onde o próprio app está.

## No que ele mexe no seu PC

### Windows
| | |
|---|---|
| **Reads** | Informações de hardware e do Windows, por meio da biblioteca de código aberto `systeminformation` (que consulta o próprio Windows, por exemplo, com WMI). Nada é alterado. Enquanto a tela Especificações mostra **Right now**, a carga do processador, da memória e do disco do sistema é lida a cada 3 segundos. |
| **Runs** | Apenas para o medidor de gráficos de **Right now**, e apenas se houver uma placa NVIDIA: `nvidia-smi` (a própria ferramenta da NVIDIA, instalada com seu driver) a cada 3 segundos enquanto essa tela estiver aberta, para ler o quanto a placa está ocupada. Sem janela, nada é alterado; sem ela, o medidor indica que não é conhecido. |
| **Notes from aGoldenHub** | Enquanto o aplicativo está em execução, ele procura cerca de duas vezes por segundo por dois pequenos arquivos de notas na própria pasta `Configurações`: `quit.txt`, deixado pelo [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de atualizar, desinstalar ou fechar o aplicativo, ou por uma segunda cópia deste aplicativo quando você escolher seu **Force close** (a cópia aberta então sai da maneira normal), e `raise.txt`, deixado pelo aGoldenHub quando você clica no aplicativo lá enquanto ele já está aberto (ele vem para a frente). O aplicativo exclui a nota e não lê nada dela; ele também exclui uma nota restante quando inicia. Nada vai para a internet. |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (os relatórios que você salva) e `C:\Users\<you>\aGolden\aGoldenSpecs\Settings` (configurações, posição da janela, suas chaves se você adicionar alguma, criptografadas, builds salvas, partes digitadas, um scan por dia para Checks, jogos verificados, testes de velocidade). Apenas com Backup ativado: suas cópias em `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` e na pasta ou chave USB que você escolher. |
| **Entrada no menu Iniciar** | O Windows recebe uma para o aplicativo na primeira vez que ele mostra um aviso. A cada início, o aplicativo verifica se essa entrada (e uma cópia fixada na barra de tarefas) abre o `.exe` que você guarda, para que o ícone e a entrada continuem funcionando depois de uma atualização. Nada mais no menu Iniciar é alterado. |
| **Changes to Windows** | Apenas se você ativar *Start with Windows*: uma entrada na lista de inicialização do seu usuário (Gerenciador de Tarefas → Aplicativos de inicialização), removida quando você desativá-la. |
| **Administrator rights** | Nunca solicitadas. |

### Linux
| | |
|---|---|
| **Reads** | Informações de hardware e do sistema, por meio da biblioteca de código aberto `systeminformation` (que lê os próprios arquivos e ferramentas do Linux, como `/proc`, `/sys` e `lsblk`). Nada é alterado. Alguns detalhes (módulos de memória, placa-mãe e BIOS) só podem ser lidos pelo administrador do sistema, portanto podem estar ausentes; o aplicativo nunca solicita privilégios de administrador. **Right now** lê a carga a cada 3 segundos enquanto está visível e executa `nvidia-smi` para o medidor de gráficos, se uma placa NVIDIA tiver (como no Windows). |
| **Writes** | `~/aGolden/aGoldenSpecs/Settings` (configurações, posição da janela, suas chaves, se você adicionar alguma, criptografadas, builds salvas, partes digitadas, uma verificação por dia para Checks, jogos verificados, testes de velocidade) e `~/aGolden/aGoldenSpecs/Files` (os relatórios que você salva). Somente com Backup ativado: suas cópias em `~/aGolden/aGoldenSpecs/Backups` e na pasta ou chave USB que você escolher. Durante a instalação de uma atualização que você escolheu: o novo `.AppImage` é baixado ao lado do que você está executando e renomeado sobre ele. |
| **Changes to your system** | Somente se você ativar *Start when I sign in*: um arquivo em `~/.config/autostart`, removido quando você o desativa. |
| **Administrator rights** | Nunca solicitados. |

### Android
| | |
|---|---|
| **Lê** | Informações de hardware e do sistema do Android. |
| **Escreve** | `Documents/aGoldenApps/aGoldenSpecs` (os relatórios que você salva) e seu próprio armazenamento privado. Somente com o Backup ativado: cópias das configurações na pasta que você escolher. |
| **Permissões** | Internet; estado do Wi-Fi (detalhes do adaptador Wi-Fi); instalar seus próprios atualizações (o Android solicita). |
| **Root (opcional)** | Somente se você permitir: adiciona detalhes que o Android só mostra para root (como tamanhos de partições de armazenamento), lidos com `cat` / `blockdev`. Nada é alterado. |

## O que ele envia pela internet

**Sozinho:** nada. **Internet** (Configurações → AI/Internet) começa desligada: até você ativá-la, *Fetch again*, *Can it run this game?*, *Teste de velocidade*, backups WebDAV e as opções de IA online não acessam a internet. As atualizações têm seus próprios interruptores: ele só verifica atualizações quando você pressiona *Check for updates* (Windows e Linux; ou puxe para baixo no Android), ou a cada abertura se você ativar *Verificar atualizações ao abrir o app*. Ele nunca instala sozinho: você pressiona Atualizar, a menos que ative *Install right away when I press Check for updates* (então uma verificação que você inicia instala o que encontrar).

- **No Windows,** o verificador ortográfico embutido está desligado, então nenhum dicionário de ortografia é baixado quando o app abre.

Tudo o mais acontece apenas quando você usa o recurso:

- **Verificações de atualização:** Windows e Linux perguntam a `github.com`: para onde aponta o endereço de "newest release" deste repositório (que é a versão mais recente), e o link de download simples do arquivo quando você pressiona Atualizar. Android pergunta a `api.github.com` pela versão mais recente deste repositório. No Windows e Linux, o GitHub não conta nenhuma das duas contra seu limite horário; se ele disser "too many", o app informa a hora para tentar novamente.
- **✨ Explique (opcional, IA começa em Off):** o relatório como texto (sem números de série ou endereços MAC) para a IA que você escolheu: `api.anthropic.com` (Claude, sua chave), `openrouter.ai` (OpenRouter, sua chave), o endereço que você digitou (Other service, sua chave) ou `127.0.0.1:11434` (Ollama neste computador: nada sai dele).
- **Fetch again (editor de Compilação, Compare, Ranking; Internet ligada):** baixa a lista de peças mais recente, `web/parts.js` deste repositório, de `raw.githubusercontent.com`. Nada sobre seu PC é enviado.
- **Can it run this game? (Checks; Internet ligada):** quando você pressiona **Check**, o nome que você digitou vai para a pesquisa da loja Steam (`store.steampowered.com`), e então os requisitos daquele jogo são lidos dos detalhes da loja para ele. Nada sobre seu PC é enviado: a comparação é feita no app.
- **Teste de velocidade (Internet ligada):** quando você pressiona **Iniciar teste**, o app baixa e envia dados de teste sem significado com os servidores de teste de velocidade da Cloudflare (`speed.cloudflare.com`): até 40 MB (Pequeno), 260 MB (Normal) ou 650 MB (Longo). A Cloudflare vê seu endereço de internet, como qualquer site que você abre; o app não acrescenta nada sobre seu dispositivo. Ele nunca lê, guarda ou compartilha seu endereço, seu provedor ou onde você está. **Parar** encerra o teste na hora.
- **Backup para WebDAV / Nextcloud (opcional, desligado):** cada cópia vai para o endereço que você digitou, com seu nome de usuário e senha, apenas enquanto a Internet estiver ligada.
- **Pesquisar ↗:** abre `duckduckgo.com` ou o site do fabricante da peça no seu navegador, apenas quando você clica nele.

- **O cartão e a barra do aGoldenHub** (Configurações → aGoldenHub): o cartão exibe um dos outros aplicativos públicos da aGolden, com um link para
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostrar a barra do aGoldenHub na parte inferior do aplicativo** (desativada inicialmente) adiciona uma barra que percorre esses aplicativos. Ambos são
  links simples: nada é carregado ou enviado até você clicar em um deles.

Essa é a lista completa de endereços no código. Não há conta, anúncios, análise de dados nem servidor de logs. Uma chave de IA, se você adicionar uma, permanece no seu dispositivo e é enviada apenas para o serviço ao qual pertence (com o Claude, cada resposta custa alguns centavos na sua própria conta do Claude Console).

## Pop-ups e janelas de comando

Todas as perguntas e mensagens são pop-ups próprios do aplicativo, com sua própria aparência. Uma janela de comando só aparece em dois casos, e um pop-up dentro do aplicativo avisa isso primeiro, explicando o que ele faz: durante a instalação de uma atualização (**Atualizar para v…**, **Forçar atualização** ou **Instalar imediatamente quando eu pressionar Verificar atualizações**: o próprio prompt de comando do Windows aguarda o fechamento do aplicativo, coloca a nova versão no lugar do antigo .exe, abre o aplicativo novamente e fecha-se) e para **Redefinir o aplicativo** / **Desinstalar** na Zona de Perigo (ele conclui o trabalho depois que o aplicativo tiver fechado).

**Forçar encerramento** (oferecido quando você abre uma segunda cópia enquanto uma já está aberta): se a cópia aberta estiver executando como administrador e o Windows se recusar a encerrá-la, uma janela pop-up informará isso e fará a pergunta primeiro. Somente após **Sim** o aplicativo inicia o Windows PowerShell uma vez, sem uma janela, para solicitar ao Windows permissões de administrador (o Windows exibe sua própria pergunta) e encerrar aquela cópia; nada mais é executado. **Não** deixa tudo como está.

A pergunta **Sair …?** (exibida quando **Perguntar antes de sair** está ativado) possui uma caixa **Não perguntar novamente**: marcá-la e pressionar **Sair** desativa **Perguntar antes de sair**, e Configurações a reativa. Nenhum outro pop-up possui tal caixa; a Zona de perigo e qualquer coisa que mova ou exclua arquivos perguntam sempre.

## Verifique você mesmo

- **O código:** tudo o que o app executa está neste repositório (`desktop/` e `web/` para Windows e Linux, `android/` para Android).
- **Construído pelo GitHub:** cada release é feita pelo GitHub Actions a partir deste código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), nas próprias máquinas do GitHub; nada é enviado manualmente. Cada release nomeia o commit e faz link para o build exato.
- **Atestações assinadas:** o GitHub assina um registro de qual build gerou cada arquivo. Com o [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenSpecs.exe -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.apk -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.AppImage -R SirGoldenTaco/agoldenspecs-public
  ```

- **SHA-256 e VirusTotal:** cada lançamento lista o SHA-256 de cada arquivo e vincula sua varredura no VirusTotal (cerca de 70 motores de antivírus).
- **Sem servidor de logs:** o aplicativo não possui endereço para enviar logs ou relatórios.
- **A chave de assinatura do Android** pertence apenas às edições públicas do aGolden; seu certificado não nomeia nenhuma pessoa (`CN=aGolden public edition`).
- **Compile você mesmo:** faça um fork do repositório e execute o workflow *Build apps*, ou no seu PC:

  Windows (Node.js 22):

  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

  Linux (Node.js 22):

  ```
  cd desktop
  cp -r ../web web
  npm install
  npm run dist:linux
  ```

  Android (JDK 17, Android SDK, Gradle 8.9):

  ```
  cd android
  gradle :app:assembleRelease
  ```

## Removendo-o

> ⚠️ **Reset the app** e **Uninstall** não podem ser desfeitos: eles apagam as configurações, suas chaves, builds salvos, testes de velocidade, scans mantidos e seu log de erros. **Os arquivos que você salvou permanecem**, a menos que você marque a caixa abaixo, e assim como as cópias do Backup (`Backups`, e os locais que você escolheu): exclua-os você mesmo se quiser que desapareçam.

**Pelo app:** Configurações → **Danger zone** (vermelho escuro, recolhido até você abri-lo). Pressione um botão 3 vezes, então o app
pergunta mais uma vez e mostra exatamente o que vai e o que fica; nada acontece a menos que você diga Sim.

- **Reset the app** esvazia sua pasta `Settings` e a abre novamente.
- **Uninstall** remove suas pastas `Settings` e `bin`, seus atalhos e iniciar com o Windows (Linux: ao fazer login), então informa
  onde o .exe está (ele é excluído também apenas quando está dentro da pasta do app; caso contrário, exclua-o você mesmo).
  **Relatórios que você salvou permanecem**, a menos que você marque **Also delete my saved files (N files, X MB)** (desmarcado inicialmente). Uma pasta que
  você escolheu você mesmo sempre permanece. A pasta do app vai embora apenas se nada ficar nela.

**Manualmente:**

**Windows:** Feche-o (também da bandeja) e exclua `aGoldenSpecs.exe` onde você o colocou, então `C:\Users\<you>\aGolden\aGoldenSpecs`
(sua pasta `Files` contém o que você salvou: mantenha-a se quiser). Se você ativou *Start with Windows*, desative-o primeiro.

**Linux:** Feche-o (também da bandeja) e exclua `aGoldenSpecs.AppImage`, então `~/aGolden/aGoldenSpecs`. Se você ativou *Start when I sign in*,
desative-o primeiro (ou exclua seu arquivo em `~/.config/autostart`). Uma chave mantida em seu keyring do sistema permanece lá até você removê-la
com o app de keyring do seu desktop.

**Android:** Configurações → Danger zone → **Uninstall** (com a mesma caixa: quando marcada, seus arquivos salvos em
`Documents/aGoldenApps/aGoldenSpecs` são excluídos imediatamente, mesmo se você depois cancelar a desinstalação própria do Android), ou desinstale-o
como qualquer app (pressione e segure seu ícone → Uninstall): suas configurações e chaves vão com ele; arquivos que você salvou em
`Documents/aGoldenApps/aGoldenSpecs` permanecem.

## Observações

- Windows 10 / 11 (64 bits), Linux (64 bits), Android 10 ou mais recente, Android TV / Google TV.
- Alguns detalhes dependem do que o hardware relata (notebooks, máquinas virtuais e TVs relatam menos).
- Um projeto de hobby, fornecido como está, sem garantia.
- Encontrou um bug? [Abra uma issue](../../issues/new/choose) (mantenha detalhes pessoais fora dela). Um problema de segurança? Veja [SECURITY.md](.github/SECURITY.md). No app: **Configurações → Sugerir uma ideia ou relatar um bug** (abre esta página; o app em si não envia nada).

## O que mudou

Veja [CHANGELOG.md](CHANGELOG.md). Cada lançamento também lista os arquivos alterados desde o anterior, com um link para a comparação linha a linha.

## Licença

[MIT](LICENSE).

## Sobre

Um relatório de especificações do dispositivo em que é executado (PCs com Windows e Linux, celulares, tablets e TVs com Android), salvo como uma imagem e um arquivo de texto. Sem conta, sem rastreamento.
