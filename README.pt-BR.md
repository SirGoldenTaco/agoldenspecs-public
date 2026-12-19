<!-- source-sha256: 05af193cb4327428872611c39d2f78653d6b1b92d0fbcb31272176a6cd3aefd3 -->
> Esta página foi traduzida automaticamente e pode conter erros. A página em inglês é a referência: [README.md](README.md).

# aGoldenSpecs

Um relatório de especificações do dispositivo em que é executado: PCs com Windows e Linux, celulares e tablets Android, e Android TV / Google TV.

Gratuito e de código aberto. Os downloads são gerados a partir do código deste repositório pelo GitHub, e você pode verificar isso por conta própria (veja [Verificando por conta própria](#checking-it-yourself)).

## Idiomas

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. O francês foi escrito manualmente; os outros foram traduzidos com modelos
de IA (um local, e o Claude para as linhas novas na 2.0) e depois revisados: algumas linhas podem soar um pouco rígidas.
Correções são bem-vindas (abra uma issue).

O app abre no idioma do seu dispositivo, se disponível; caso contrário, abre em inglês. **Configurações → Idioma** permite alterá-lo a qualquer momento: um menu que pode ser recolhido, com uma caixa de pesquisa, cada idioma escrito em seu próprio nome. Todo o texto está no próprio app (`web/lang/`): nada é traduzido online e nada é baixado. O relatório na tela, tanto as imagens quanto o relatório .txt, seguem o idioma (títulos, rótulos e valores; os nomes dos modelos permanecem como estão). No Android, alguns valores compostos por várias partes ainda podem ser exibidos em inglês.

## Agradecimentos especiais

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): cérebro humano, testes e ideias
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cérebro humano, testes e ideias
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cérebro humano, testes e ideias
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cérebro humano, testes e ideias

## Prévia

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-dark.png"><img src="docs/screenshots/specs-specs-dark.png" width="420" alt="A tela de Especificações"></a><br><b>A tela de Especificações</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-build-dark.png"><img src="docs/screenshots/specs-build-dark.png" width="420" alt="Editor de build"></a><br><b>Editor de build</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-light.png"><img src="docs/screenshots/specs-specs-light.png" width="420" alt="Muito detalhado (leve)"></a><br><b>Muito detalhado (leve)</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-settings-dark.png"><img src="docs/screenshots/specs-settings-dark.png" width="420" alt="Configurações"></a><br><b>Configurações</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/specs-phone-amoled.png"><img src="docs/screenshots/specs-phone-amoled.png" width="220" alt="Aparência de celular (AMOLED)"></a><br><b>Aparência de celular (AMOLED)</b></td></tr>
</table>

<sub>As capturas de tela mostram as próprias telas do aplicativo com um PC fictício e um celular fictício (nomes de peças reais, nenhum dispositivo de ninguém): nada nelas foi lido de um computador real. A imagem do celular é a mesma página em tamanho de celular.</sub>

## Primeiro início

Na primeira vez que você abrir (e uma vez após uma atualização), um breve **Iniciar configuração** percorre todas as configurações. Nada muda a menos que você mude; **Manter tudo e iniciar** deixa tudo como está, e Configurações → Iniciar configuração → **Executar a configuração inicial novamente** mostra novamente. Em um computador, as etapas são ícones em um caminho no topo (clique em qualquer um para pular para ele), cada etapa mostra o que você mudou com **Desfazer**, e Voltar e Avançar permanecem visíveis. Em um tablet, é uma única tela de revisão rápida; em um celular, um grupo por tela. **Perguntar antes de sair** (Configurações, desativado) faz com que o X e Sair perguntem primeiro.

## O que ele faz

- **A tela de Especificações:** seu dispositivo como um banner com suas principais peças e uma pontuação geral; em uma janela de computador larga, também **Agora** (o quão ocupados estão o processador, a placa de vídeo e a memória e o quão cheio está o disco do sistema, lido deste PC a cada 3 segundos enquanto a tela estiver aberta) e um cartão para cada peça principal com sua pontuação.
- **Quatro níveis:** Mínimo, Geral, Detalhado e Altamente detalhado.
- **Um cartão por peça:** sistema, processador, gráficos, memória, placa-mãe, discos, telas, rede, áudio, bateria, câmeras, sistema operacional…
- **Quatro abas adicionais (Windows e Linux):**
  - **Editor de configuração:** suas peças à esquerda; selecione uma e escolha outra da lista completa (busca, ordenação, **Apenas o que cabe**) para ver a pontuação que o PC editado teria para jogos, trabalho e uso diário, as verificações de **Antes de comprar** (soquete e placa, tipo de memória, fonte de alimentação, o comprimento da placa em relação ao seu gabinete, um processador que limitaria a placa) e uma estimativa de fps para 12 jogos. O Windows não consegue ler a fonte de alimentação, o gabinete ou o cooler, então você os digita uma vez. **Salvar como configuração**, **Obter seu código de compartilhamento**, **Comparar com meu PC**, **Redefinir para meu PC**.
  - **Comparar:** suas configurações salvas (renomear, remover) e códigos de compartilhamento. Um código (como `AGS1-0400-800N-…`) contém apenas as peças: sem nomes e sem números de série. Ambas as pontuações lado a lado, peça por peça e por uso.
  - **Ranking:** onde seu PC se situa entre 5.000 PCs típicos, com busca e filtros, sua peça mais fraca e onde uma troca o colocaria. Os PCs típicos são compostos com base na frequência de cada peça (partes da Steam Hardware Survey, mantidas dentro do aplicativo): eles não são PCs de pessoas reais.
  - **Verificações:** avisos (discos ficando cheios, saúde dos discos, memória abaixo de sua velocidade nominal ou um único pente, BIOS antiga, discos rígidos, desgaste da bateria), **O que ainda pode suportar** (slots de memória, discos, telas, USB, energia), **Alterado desde** um scan anterior (um scan por dia é mantido, os 30 mais recentes) e **Consegue rodar este jogo?** (veja *O que ele envia pela internet*).
  - As pontuações vêm de uma lista de peças dentro do aplicativo (`web/parts.js`); **Buscar novamente** obtém a cópia mais recente desse arquivo deste repositório.
- **Salvar como JPEG + TXT:** `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (Windows) ou `~/aGolden/aGoldenSpecs/Files` (Linux), ou a pasta que você escolher (veja *Onde ele guarda as coisas*); `Documents/aGoldenApps/aGoldenSpecs` no Android: uma imagem de todo o hardware e a mesma lista como texto.
- **Imagem de resumo rápido:** uma imagem para compartilhar. Em uma janela larga, ela fica ao lado do relatório, exatamente como será salva, com **Salvar imagem** e **Copiar imagem** (copia para a área de transferência, apenas quando você pressionar). Acima dela, os quatro níveis são quatro pequenas imagens: pressione uma para escolher o nível. Em uma janela estreita, o botão **Imagem de resumo rápido** salva. Ela segue o nível que você escolhe e contém o que o relatório contém naquele nível: Mínimo mostra as seis peças principais apenas com o nome de cada item; os outros níveis mostram cada peça e cada item (cada disco, cada tela) com seus próprios fatos. Nada é cortado ou resumido, então a imagem cresce com o nível. O nível é escrito na parte inferior da imagem.
- **Seguro para compartilhar:** o nome que você deu ao dispositivo (por exemplo "PC do Alex") e os nomes dos dispositivos Bluetooth são excluídos da página, dos arquivos salvos, dos nomes dos arquivos e da imagem de resumo; o fabricante e o modelo são mostrados em vez disso. Eles permanecem ocultos até você pressionar **Mostrar informações pessoais** na tela de Especificações ou ativar **Configurações → Privacidade → Mostrar informações pessoais (nomes do dispositivo, usuário e Bluetooth)**, desligado inicialmente.
- **Adicionar um link "Feito com" (opcional, desligado):** uma caixa de seleção na tela de Especificações. Se marcada, a imagem e o texto salvos terminam com um link para este repositório; se desmarcada, eles nomeiam o aplicativo e sua versão, mas não carregam nenhum link.
- **Buscar ↗:** ao lado de cada peça: uma busca por ela (no site do próprio fabricante quando o fabricante é conhecido), no seu navegador.
- **✨ Explicar (opcional, IA inicia em Desligado):** o que o dispositivo é bom e fraco, e o que atualizar primeiro, da IA que você escolher.
- **Internet inicia desligada.** Configurações → IA/Internet → **Internet** está desligado na primeira vez que você abre o aplicativo: **Buscar novamente** fica invisível e **Consegue rodar este jogo?** diz *Internet está desligada neste aplicativo* até você ativá-la. Desligá-la novamente primeiro lista tudo o que para. Não parado por isso: *Verificar atualizações* (seus próprios interruptores sob Atualizações).
- **IA inicia em Desligado.** Configurações → IA/Internet → **Quem responde ✨** inicia em **Desligado**: o botão ✨ fica invisível e nada é enviado para uma IA. As escolhas: **Claude** (sua própria chave de API Claude), **OpenRouter** (sua própria chave OpenRouter; modelos gratuitos ou pagos), **Outro serviço** (qualquer endereço e chave compatíveis com OpenAI que você digitar) e **Neste PC (Ollama)** (um modelo neste computador: nada sai dele). Com a Internet desligada, apenas o Ollama pode responder.
- **Backup (opcional, desligado, Windows e Linux):** o ícone de salvar ao lado de Configurações. Uma cópia das configurações do aplicativo (suas chaves apenas em uma cópia bloqueada com senha) vai para os lugares que você escolher: **uma pasta** (pastas do OneDrive, Google Drive ou Dropbox também funcionam), **uma chave USB** (copiada quando estiver conectada) ou **WebDAV / Nextcloud** (um endereço que você digita; apenas enquanto a Internet estiver ligada). **A cada alteração**, **Uma vez por dia** ou **Apenas quando eu pressionar**; as últimas 10 cópias são mantidas em cada lugar, e cada cópia também é mantida em `C:\Users\<you>\aGolden\aGoldenSpecs\Backups`. **Bloquear com senha**: a cópia é criptografada (AES-256-GCM, com uma chave feita a partir da sua senha por scrypt); a senha não pode ser recuperada. **Comparar** mostra o que uma cópia alteraria e **Restaurar** a restaura (uma cópia de como as coisas estão agora é feita primeiro). Cada cópia nomeia o dispositivo com um rótulo inventado (como *PC 4F2A*), nunca o nome do seu PC.
- **Configurações → Logs (Windows e Linux):** o aplicativo mantém uma lista curta de seus próprios erros apenas neste computador (`Settings\logs\errors.txt`, no máximo 512 KB, um arquivo mais antigo mantido; Redefinir o esvazia). Nada é enviado. **Exportar meus logs** salva uma cópia com detalhes pessoais removidos primeiro (seu nome de usuário, o nome deste computador, sua pasta inicial, endereços de e-mail e internet, chaves) e a mostra antes de você salvá-la.
- **Configurações em uma janela larga:** cada grupo é um cartão, em 2 ou 3 colunas, com uma busca no topo (ela também encontra correspondências próximas), e Atualizações e a Zona de Perigo na parte inferior. **Onde o aplicativo está** mostra o .exe (AppImage) com **Mostrar** e **Mover…**.
- **Telas de toque:** deslize para a esquerda ou para a direita para mudar de aba. Uma pré-visualização de imagem abre maior quando você a pressiona.
- **Sem números de série, sem endereços MAC, sem endereços IP, sem nomes de Wi-Fi:** eles nunca são coletados. Um adaptador de rede cuja velocidade o Windows não relata mostra **Desconhecido** em vez de um número inventado.
- **Salvar um relatório por si só (opcional, desligado):** salva um novo relatório quando algo mudou. Desligado: relatórios são salvos apenas quando você pressiona Salvar.
- **Atualizações:** *Verificar atualizações* (no topo e em Configurações → Atualizações; Android: puxe para baixo) abre uma tela com cada etapa; instalado apenas quando você pressiona Atualizar. *Verificar atualizações quando o aplicativo abre* é opcional. *Instalar imediatamente quando eu pressionar Verificar atualizações* (Configurações → Atualizações, desligado) instala uma versão que uma verificação iniciada por você encontra.
- **Seu visual:** temas Claro, Escuro e AMOLED, tamanho do texto, opções da bandeja e *Iniciar com o Windows* (Linux: *Iniciar quando eu fizer login*), todos desligados. No Linux, o ícone da bandeja precisa de suporte a AppIndicator (no GNOME, uma extensão).

**Tudo começa desligado.** Todas as opções em Configurações estão desligadas na primeira vez que você abre o app (incluindo Internet e IA, que está em Off), e o app não se conecta à internet até você ativar Internet e pressionar algo (ou pressionar *Verificar atualizações*). O tema segue a configuração de claro / escuro do seu dispositivo até você escolher um.

## Baixar e executar

### Windows 10 / 11 (64-bit)
1. Baixe **`aGoldenSpecs.exe`** do [último lançamento](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest).
2. Execute-o. Nada a instalar.
3. O arquivo não possui assinatura digital (isso custa dinheiro todos os anos), então o Windows pode exibir a mensagem *"O Windows protegeu seu PC"*: clique em **Mais informações → Executar mesmo assim**. Para ter certeza de que o arquivo foi realmente compilado a partir deste código, consulte [Verifique você mesmo](#checking-it-yourself).

### Linux (64-bit)
1. Baixe **`aGoldenSpecs.AppImage`** do [último lançamento](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest).
2. Torne-o executável: clique com o botão direito → Propriedades → *Permitir executar arquivo como programa*, ou `chmod +x aGoldenSpecs.AppImage`.
3. Abra-o. Nada para instalar, sem privilégios de administrador. Se não abrir, inicie-o a partir de um terminal para ver o motivo; alguns sistemas precisam do FUSE 2 para AppImages (Ubuntu 24.04 ou mais novo: `sudo apt install libfuse2t64`).

### Android 10 ou mais novo (celulares, tablets, TVs)
1. Baixe **`aGoldenSpecs.apk`** da [última versão](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) no seu celular.
2. Abra-o e permita que seu navegador instale aplicativos quando o Android solicitar.
3. Instale. As atualizações vêm apenas deste repositório.

Ou instale-o a partir do [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), que instala e atualiza todos os aplicativos aGolden.

O .exe e o AppImage são executados a partir de qualquer pasta em que você os coloque, e você pode movê-los a qualquer momento: o que o aplicativo mantém está
na própria pasta dele (veja [Onde ele guarda as coisas](#where-it-keeps-things)), nunca ao lado dela.

## Onde ele guarda as coisas

- **Windows:** tudo que o app mantém está em uma única pasta da sua conta do Windows, `C:\Users\<you>\aGolden\aGoldenSpecs`:
  `Settings` (suas configurações, posição da janela, suas chaves se você adicionar alguma, seus builds salvos e as partes que você digitou, um scan por dia para Checks (os 30 mais recentes, apenas partes), os jogos que você verificou, e a lista de partes se você pressionar *Fetch again*, e `logs` com seus próprios erros), `Files` (os relatórios que você salva, a menos que escolha outra pasta), `Backups` (apenas se você usar Backup) e, se o app precisar de um programa auxiliar, `bin` (verificado contra seu
  SHA-256 antes de cada inicialização; nada é executado de uma pasta temporária). Apenas sua conta pode abri-la, então cada conta
  em um PC compartilhado tem a sua.
- **Linux:** o mesmo, em `~/aGolden/aGoldenSpecs`.
- **Android:** configurações e chaves ficam dentro do app; arquivos que você salva vão para `Documents/aGoldenApps/aGoldenSpecs` (pastas antigas são movidas para lá uma vez; um arquivo que o Android não permite mover fica onde está).
- **O .exe (ou AppImage) pode ficar em qualquer pasta** e você pode movê-lo a qualquer momento: nada depende de onde ele está. Ele nunca
  se move sozinho.
- **Vindo de uma versão anterior:** suas configurações são movidas para cá uma vez de `%APPDATA%\aGoldenSpecs` (Linux `~/.config/aGoldenSpecs`);
  a pasta antiga é removida apenas após a cópia ser verificada. Uma pasta de arquivos usada por uma versão anterior que ainda contém
  arquivos continua sendo usada (nada se move sozinho).
- **Chaves e senhas (suas chaves de IA, e as senhas de WebDAV e Backup) são mantidas criptografadas:** no Windows com a proteção própria do Windows para sua conta (DPAPI), no Linux no
  cofre de chaves do sistema (sem cofre de chaves: apenas enquanto o app está em execução, então você insere novamente na próxima vez), no Android no Android Keystore.
  Uma que uma versão anterior mantinha em texto puro é criptografada na primeira vez que é lida.

**Settings → Where files are saved → Change…** escolhe outra pasta; **Use the default** volta. Quando você altera, o app pergunta se deve mover o que já está salvo: nada é movido de uma pasta que você escolheu (apenas da própria pasta Files); qualquer outra coisa nessa pasta permanece, e se não houver nada da própria pasta, nada é perguntado. Settings → **This app's folder** → **Open** mostra onde o próprio app está.

## No que ele mexe no seu PC

### Windows
| | |
|---|---|
| **Lê** | Informações de hardware e do Windows, por meio da biblioteca de código aberto `systeminformation` (que consulta o próprio Windows, por exemplo, com WMI). Nada é alterado. Enquanto a tela de Especificações mostra **Agora**, a carga do processador, da memória e do disco do sistema é lida a cada 3 segundos. |
| **Executa** | Apenas para o medidor de gráficos de **Agora**, e apenas se houver uma placa NVIDIA: `nvidia-smi` (a própria ferramenta da NVIDIA, instalada com seu driver) a cada 3 segundos enquanto essa tela estiver aberta, para ler o quanto a placa está ocupada. Sem janela, nada é alterado; sem ele, o medidor indica que não é conhecido. |
| **Notas de aGoldenHub** | Enquanto o aplicativo está em execução, ele procura cerca de duas vezes por segundo por dois pequenos arquivos de nota na própria pasta `Settings`: `quit.txt`, deixado por [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de atualizar, desinstalar ou fechar o aplicativo, ou por uma segunda cópia deste aplicativo quando você escolher seu **Forçar encerramento** (a cópia aberta então sai da maneira normal), e `raise.txt`, deixado por aGoldenHub quando você clica no aplicativo lá enquanto ele já está aberto (ele vem para a frente). O aplicativo exclui a nota e não lê nada dela; ele também exclui uma nota restante quando inicia. Nada vai para a internet. |
| **Escreve** | `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (os relatórios que você salva) e `C:\Users\<you>\aGolden\aGoldenSpecs\Settings` (configurações, posição da janela, suas chaves se você adicionar alguma, criptografadas, builds salvas, partes digitadas, um scan por dia para Verificações, jogos verificados). Apenas com Backup ativado: suas cópias em `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` e na pasta ou chave USB que você escolher. |
| **Alterações no Windows** | Apenas se você ativar *Iniciar com o Windows*: uma entrada na lista de inicialização do seu usuário (Gerenciador de Tarefas → Aplicativos de inicialização), removida quando você desativar. |
| **Permissões de administrador** | Nunca solicitadas. |

### Linux
| | |
|---|---|
| **Leituras** | Informações de hardware e do sistema, por meio da biblioteca open-source `systeminformation` (que lê os próprios arquivos e ferramentas do Linux, como `/proc`, `/sys` e `lsblk`). Nada é alterado. Alguns detalhes (módulos de memória, placa-mãe e BIOS) só podem ser lidos pelo administrador do sistema, portanto podem estar ausentes; o aplicativo nunca solicita privilégios de administrador. **No momento**, lê a carga a cada 3 segundos enquanto está visível e executa `nvidia-smi` para o medidor de gráficos, se uma placa NVIDIA o tiver (como no Windows). |
| **Escritas** | `~/aGolden/aGoldenSpecs/Settings` (configurações, posição da janela, suas chaves, se você adicionar alguma, criptografadas, builds salvas, partes digitadas, uma verificação por dia para Checks, jogos verificados) e `~/aGolden/aGoldenSpecs/Files` (os relatórios que você salva). Apenas com Backup ativado: suas cópias em `~/aGolden/aGoldenSpecs/Backups` e na pasta ou chave USB que você escolher. Durante a instalação de uma atualização que você escolheu: o novo `.AppImage` é baixado ao lado do que você está executando e renomeado sobre ele. |
| **Alterações no seu sistema** | Apenas se você ativar *Iniciar quando eu fizer login*: um arquivo em `~/.config/autostart`, removido quando você desativar. |
| **Privilégios de administrador** | Nunca solicitados. |

### Android
| | |
|---|---|
| **Lê** | Informações de hardware e do sistema do Android. |
| **Escreve** | `Documents/aGoldenApps/aGoldenSpecs` (os relatórios que você salva) e seu próprio armazenamento privado. |
| **Permissões** | Internet; estado do Wi-Fi (detalhes do adaptador Wi-Fi); instalar suas próprias atualizações (o Android solicita). |
| **Root (opcional)** | Apenas se você permitir: adiciona detalhes que o Android só mostra para root (como tamanhos das partições de armazenamento), lidos com `cat` / `blockdev`. Nada é alterado. |

## O que ele envia pela internet

**Por si só:** nada. **Internet** (Configurações → AI/Internet) começa desligada: até você ativá-la, *Buscar novamente*, *Consegue rodar este jogo?*, backups WebDAV e as opções de IA online não acessam a internet. As atualizações têm seus próprios interruptores: ele só verifica atualizações quando você pressiona *Verificar atualizações* (Windows e Linux; ou puxe para baixo no Android), ou a cada vez que abre se você ativar *Verificar atualizações quando o app abre*. Ele nunca instala sozinho: você pressiona Atualizar, a menos que ative *Instalar imediatamente quando eu pressionar Verificar atualizações* (então uma verificação que você inicia instala o que encontra).

- **No Windows,** o verificador ortográfico embutido está desligado, então nenhum dicionário de ortografia é baixado quando o app abre.

Tudo o mais acontece apenas quando você usa o recurso:

- **Verificações de atualização:** Windows e Linux perguntam a `github.com`: para onde o endereço de "última liberação" deste repositório aponta (que é a versão mais recente) e o link de download simples do arquivo quando você pressiona Atualizar. Android pergunta a `api.github.com` pela última liberação deste repositório. No Windows e Linux, o GitHub não conta nenhuma das duas contra seu limite horário; se ele disser "muitas requisições", o app informa a hora para tentar novamente.
- **✨ Explicar (opcional, IA começa em Desligado):** o relatório como texto (sem números de série ou endereços MAC) para a IA que você escolheu: `api.anthropic.com` (Claude, sua chave), `openrouter.ai` (OpenRouter, sua chave), o endereço que você digitou (Outro serviço, sua chave) ou `127.0.0.1:11434` (Ollama neste computador: nada sai dele).
- **Buscar novamente (Editor de Build, Comparar, Ranking; Internet ligada):** baixa a lista de peças mais recente, `web/parts.js` deste repositório, de `raw.githubusercontent.com`. Nada sobre seu PC é enviado.
- **Consegue rodar este jogo? (Verificações; Internet ligada):** quando você pressiona **Verificar**, o nome que você digitou vai para a busca da loja Steam (`store.steampowered.com`), e então os requisitos daquele jogo são lidos dos detalhes da loja para ele. Nada sobre seu PC é enviado: a comparação é feita no app.
- **Backup para WebDAV / Nextcloud (opcional, desligado):** cada cópia vai para o endereço que você digitou, com seu nome de usuário e senha, apenas enquanto a Internet estiver ligada.
- **Buscar ↗:** abre `duckduckgo.com` ou o site do fabricante da peça no seu navegador, apenas quando você clica nele.

- **O cartão e a barra do aGoldenHub** (Configurações → aGoldenHub): o cartão exibe um dos outros aplicativos públicos da aGolden, com um link para
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostrar a barra do aGoldenHub na parte inferior do aplicativo** (desativada inicialmente) adiciona uma barra que percorre esses aplicativos. Ambos são
  apenas links: nada é carregado ou enviado até você clicar em um deles.

Essa é a lista completa de endereços no código. Não há conta, anúncios, análise de dados nem servidor de logs. Uma chave de IA, se você adicionar uma, permanece no seu dispositivo e é enviada apenas para o serviço ao qual pertence (com o Claude, cada resposta custa alguns centavos na sua própria conta Claude Console).

## Pop-ups e janelas de comando

Cada pergunta e mensagem é um pop-up próprio do aplicativo, com sua própria aparência. Uma janela de comando aparece apenas em dois casos, e um pop-up dentro do aplicativo avisa isso primeiro, explicando o que ele faz: durante a instalação de uma atualização (**Atualizar para v…**, **Forçar atualização** ou **Instalar imediatamente quando eu pressionar Verificar atualizações**: o próprio prompt de comando do Windows aguarda o fechamento do aplicativo, substitui o antigo .exe pela nova versão, abre o aplicativo novamente e fecha-se) e para **Redefinir o aplicativo** / **Desinstalar** na Zona de Perigo (ele conclui a tarefa após o aplicativo ter sido fechado).

**Forçar encerramento** (oferecido quando você abre uma segunda cópia enquanto uma já está aberta): se a cópia aberta estiver sendo executada como administrador e o Windows se recusar a encerrá-la, um pop-up informará isso e fará a pergunta primeiro. Somente após **Sim** o aplicativo inicia o Windows PowerShell uma vez, sem uma janela, para solicitar ao Windows privilégios de administrador (o Windows exibe sua própria pergunta) e encerrar aquela cópia; nada mais é executado. **Não** mantém tudo como está.

A pergunta **Sair …?** (exibida quando **Perguntar antes de sair** está ativado) possui uma caixa **Não perguntar novamente**: ao marcá-la e pressionar **Sair**, a opção **Perguntar antes de sair** é desativada, e as Configurações a reativam. Nenhum outro pop-up possui tal caixa; a Zona de Perigo e qualquer ação que mova ou exclua arquivos perguntam sempre.

## Verifique você mesmo

- **O código:** tudo o que o app executa está neste repositório (`desktop/` e `web/` para Windows e Linux, `android/` para Android).
- **Construído pelo GitHub:** cada lançamento é feito pelo GitHub Actions a partir deste código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), nas próprias máquinas do GitHub; nada é enviado manualmente. Cada lançamento nomeia o commit e faz link para a build exata.
- **Atestações assinadas:** o GitHub assina um registro de qual build gerou cada arquivo. Com o [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenSpecs.exe -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.apk -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.AppImage -R SirGoldenTaco/agoldenspecs-public
  ```

- **SHA-256 e VirusTotal:** cada lançamento lista o SHA-256 de cada arquivo e faz link para a verificação no VirusTotal (cerca de 70 motores de antivírus).
- **Sem servidor de logs:** o aplicativo não possui nenhum endereço para onde enviar logs ou relatórios.
- **A chave de assinatura do Android** pertence apenas às edições públicas da aGolden; seu certificado não nomeia nenhuma pessoa (`CN=aGolden public edition`).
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

> ⚠️ **Resetar o app** e **Desinstalar** não podem ser desfeitos: eles apagam suas configurações, suas chaves, builds salvos, scans mantidos e seu log de erros. **Arquivos que você salvou permanecem**, a menos que você marque a caixa abaixo, e assim como as cópias do Backup (`Backups`, e os locais que você escolheu): exclua-os você mesmo se quiser que desapareçam.

**Pelo app:** Configurações → **Zona de perigo** (vermelho escuro, recolhida até você abri-la). Pressione um botão 3 vezes, então o app
pergunta mais uma vez e mostra exatamente o que vai e o que fica; nada acontece a menos que você diga Sim.

- **Resetar o app** esvazia sua pasta `Settings` e a abre novamente.
- **Desinstalar** remove suas pastas `Settings` e `bin`, seus atalhos e iniciar com o Windows (Linux: ao fazer login), então informa
  onde o .exe está (ele também é excluído apenas quando está dentro da pasta do app; caso contrário, exclua-o você mesmo).
  **Relatórios que você salvou permanecem**, a menos que você marque **Também excluir meus arquivos salvos (N arquivos, X MB)** (desmarcado inicialmente). Uma pasta que
  você escolheu você mesmo sempre permanece. A pasta do app é removida apenas se nada ficar nela.

**Manualmente:**

**Windows:** Feche-o (também da bandeja) e exclua `aGoldenSpecs.exe` onde você o colocou, depois `C:\Users\<you>\aGolden\aGoldenSpecs`
(sua pasta `Files` contém o que você salvou: mantenha-a se quiser). Se você ativou *Iniciar com o Windows*, desative-o primeiro.

**Linux:** Feche-o (também da bandeja) e exclua `aGoldenSpecs.AppImage`, depois `~/aGolden/aGoldenSpecs`. Se você ativou *Iniciar quando eu fizer login*,
desative-o primeiro (ou exclua seu arquivo em `~/.config/autostart`). Uma chave mantida em seu cofre de chaves do sistema permanece lá até você removê-la
com o app de cofre de chaves do seu desktop.

**Android:** Configurações → Zona de perigo → **Desinstalar** (com a mesma caixa: quando marcada, seus arquivos salvos em
`Documents/aGoldenApps/aGoldenSpecs` são excluídos imediatamente, mesmo se você cancelar a desinstalação própria do Android), ou desinstale-o
como qualquer app (pressione e segure seu ícone → Desinstalar): suas configurações e chaves vão com ele; arquivos que você salvou em
`Documents/aGoldenApps/aGoldenSpecs` permanecem.

## Observações

- Windows 10 / 11 (64 bits), Linux (64 bits), Android 10 ou mais recente, Android TV / Google TV.
- Alguns detalhes dependem do que o hardware relata (notebooks, máquinas virtuais e TVs relatam menos).
- Um projeto de hobby, fornecido como está, sem garantia.
- Encontrou um bug? [Abra uma issue](../../issues/new/choose) (mantenha detalhes pessoais fora dela). Um problema de segurança? Veja [SECURITY.md](.github/SECURITY.md).

## O que mudou

Veja [CHANGELOG.md](CHANGELOG.md). Cada lançamento também lista os arquivos alterados desde o anterior, com um link para a comparação linha a linha.

## Licença

[MIT](LICENSE).

## Sobre

Um relatório de especificações do dispositivo em que é executado (PCs com Windows e Linux, celulares, tablets e TVs com Android), salvo como uma imagem e um arquivo de texto. Sem conta, sem rastreamento.
