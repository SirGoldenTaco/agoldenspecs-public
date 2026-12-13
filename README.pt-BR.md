<!-- source-sha256: 241ed2a3ad5c9da6d14244a5ca019924191cb110039c06ab3346427b584075ef -->
> Esta página foi traduzida automaticamente e pode conter erros. A página em inglês é a referência: [README.md](README.md).

# aGoldenSpecs

Um relatório de especificações de qualquer dispositivo em que ele seja executado: PCs Windows e Linux, telefones e tablets Android e Android TV / Google TV.

Livre e de código aberto. Os downloads são criados a partir do código neste repositório pelo GitHub, e você pode verificar isso por conta própria (veja [Checking it yourself](#checking-it-yourself)).

## Idiomas

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: Inglês, Francês, Espanhol, Alemão, Português (Brasil), Italiano, Holandês, Polonês, Russo,
Ucraniano, Turco, Japonês, Coreano, Chinês Simplificado e Chinês Tradicional. O Francês é escrito à mão; os outros foram traduzidos com modelos de IA (um local, e o Claude para as linhas novas da 2.0) e depois verificados: algumas linhas podem soar um pouco rígidas. Correções são bem-vindas (abra uma issue).

O app abre no idioma do seu dispositivo, se disponível, ou em inglês caso contrário. **Configurações → Idioma** permite alterá-lo a qualquer momento: um menu que pode ser recolhido, com uma caixa de pesquisa, e cada idioma escrito em seu próprio nome. Todo o texto está dentro do app (`web/lang/`): nada é traduzido online e nada é baixado. O relatório na tela, tanto as imagens quanto o relatório .txt, seguem o idioma selecionado (títulos, rótulos e valores; os nomes dos modelos permanecem inalterados). No Android, alguns valores compostos por várias partes ainda podem aparecer em inglês.

## Agradecimentos especiais

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): cérebro humano, testes e ideias
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cérebro humano, testes e ideias
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cérebro humano, testes e ideias
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cérebro humano, testes e ideias

## Prévia

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-dark.png"><img src="docs/screenshots/specs-specs-dark.png" width="420" alt="A tela de Especificações"></a><br><b>A tela de Especificações</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-build-dark.png"><img src="docs/screenshots/specs-build-dark.png" width="420" alt="Editor de montagem"></a><br><b>Editor de montagem</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-light.png"><img src="docs/screenshots/specs-specs-light.png" width="420" alt="Altamente detalhado (claro)"></a><br><b>Altamente detalhado (claro)</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-settings-dark.png"><img src="docs/screenshots/specs-settings-dark.png" width="420" alt="Configurações"></a><br><b>Configurações</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/specs-phone-amoled.png"><img src="docs/screenshots/specs-phone-amoled.png" width="220" alt="Visual de celular (AMOLED)"></a><br><b>Visual de celular (AMOLED)</b></td></tr>
</table>

<sub>As capturas de tela mostram as próprias telas do aplicativo com um PC inventado e um celular inventado (nomes reais de peças, o dispositivo de ninguém): nada nelas foi lido de um computador real. A imagem do celular é a mesma página no tamanho de celular.</sub>

## Primeira inicialização

Na primeira vez que você o abrir (e uma vez após uma atualização), um breve **Configuração inicial** percorre cada configuração. Nada muda a menos que você altere; **Manter tudo e começar** deixa tudo como está, e Configurações → Configuração inicial → **Executar a configuração inicial novamente** o mostra novamente. Em um computador, as etapas são ícones em um caminho no topo (clique em qualquer um para ir direto a ele), cada etapa mostra o que você alterou com **Desfazer**, e Voltar e Próximo ficam sempre à vista. Em um tablet é uma única tela de revisão rápida; em um celular, um grupo por tela. **Perguntar antes de sair** (Configurações, desativado) faz com que o X e Sair perguntem primeiro.

## O que ele faz

- **A tela de Especificações:** seu dispositivo como um banner com suas partes principais e uma pontuação geral; em uma janela larga de computador, também **Agora** (o quanto o processador, a placa de vídeo e a memória estão ocupados e o quanto a unidade do sistema está cheia, lido deste PC a cada 3 segundos enquanto a tela está aberta) e um cartão por parte principal com sua pontuação.
- **Quatro níveis:** Mínimo, Geral, Detalhado e Altamente detalhado.
- **Um cartão por parte:** sistema, processador, placa de vídeo, memória, placa-mãe, unidades, telas, rede, áudio, bateria, câmeras, sistema operacional…
- **Mais quatro abas (Windows e Linux):**
  - **Editor de montagem:** suas peças à esquerda; escolha uma e troque por outra da lista completa (pesquisa, ordenação, **Só o que cabe**) para ver a pontuação que o PC editado teria em jogos, trabalho e uso diário, as verificações de **Antes de comprar** (soquete e placa-mãe, tipo de memória, fonte de alimentação, o comprimento da placa de vídeo em relação ao seu gabinete, um processador que limitaria a placa de vídeo) e uma estimativa de fps para 12 jogos. O Windows não consegue ler a fonte, o gabinete nem o cooler, então você os digita uma vez. **Salvar como montagem**, **Obter o código de compartilhamento**, **Comparar com meu PC**, **Voltar ao meu PC**.
  - **Comparar:** suas montagens salvas (renomear, remover) e códigos de compartilhamento. Um código (como `AGS1-0400-800N-…`) contém apenas as peças: nenhum nome e nenhum número de série. As duas pontuações lado a lado, peça por peça e por uso.
  - **Ranking:** onde seu PC fica entre 5.000 PCs típicos, com pesquisa e filtros, sua peça mais fraca e onde uma troca colocaria você. Os PCs típicos são montados conforme o quanto cada peça é comum (participações do Steam Hardware Survey, guardadas dentro do app): não são PCs de pessoas reais.
  - **Verificações:** avisos (unidades ficando cheias, saúde das unidades, memória abaixo da velocidade nominal ou um único pente, um BIOS antigo, discos rígidos, desgaste da bateria), **O que ainda cabe** (slots de memória, unidades, telas, USB, energia), **Mudou desde** uma análise anterior (uma análise por dia é guardada, as 30 mais recentes) e **Ele roda este jogo?** (veja *O que ele envia pela internet*).
  - As pontuações vêm de uma lista de peças dentro do app (`web/parts.js`); **Buscar de novo** baixa a cópia mais recente desse arquivo deste repositório.
- **Salve como JPEG + TXT:** `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (Windows) ou `~/aGolden/aGoldenSpecs/Files` (Linux), ou a pasta que você escolher (veja *Onde ele guarda as coisas*); `Documents/aGoldenApps/aGoldenSpecs` no Android: uma imagem de todo o hardware e a mesma lista como texto.
- **Imagem de resumo rápido:** uma imagem para compartilhar. Em uma janela larga, ela fica ao lado do relatório, exatamente como será salva, com **Salvar imagem** e **Copiar imagem** (copia para a área de transferência, apenas quando você pressionar). Acima dela, os quatro níveis são quatro pequenas imagens: pressione uma para escolher o nível. Em uma janela estreita, o botão **Imagem de resumo rápido** a salva. Ela segue o nível que você escolher e mantém o que o relatório mantém nesse nível: Mínimo mostra as seis partes principais com cada item apenas pelo nome; os outros níveis mostram cada parte e cada item (cada unidade, cada tela) com seus próprios dados. Nada é cortado ou resumido, então a imagem cresce com o nível. O nível é escrito na parte inferior da imagem.
- **Seguro para compartilhar:** o nome que você deu ao dispositivo (por exemplo, "PC do Alex") e os nomes dos dispositivos Bluetooth são omitidos da página, dos arquivos salvos, seus nomes de arquivo e da imagem de resumo; o fabricante e o modelo são mostrados em vez disso. Eles permanecem ocultos até que você pressione **Mostrar informações pessoais** na tela de Especificações ou ative **Configurações → Privacidade → Mostrar informações pessoais (dispositivo, usuário e nomes Bluetooth)**, desativado por padrão.
- **Adicionar um link "Feito com" (opcional, desativado):** uma caixa de seleção na tela de Especificações. Marcada, a imagem e o texto salvos terminam com um link para este repositório; desmarcada, eles nomeiam o aplicativo e sua versão, mas não carregam nenhum link.
- **Pesquisar ↗:** ao lado de cada parte: uma pesquisa sobre ela (no site do próprio fabricante quando o fabricante é conhecido), no seu navegador.
- **✨ Explique (opcional, a IA começa em Desligado):** no que o dispositivo é bom e fraco, e o que atualizar primeiro, pela IA que você escolher.
- **A internet começa desligada.** Configurações → IA/Internet → **Internet** está desligada na primeira vez que você abre o app: **Buscar de novo** fica fora da vista e **Ele roda este jogo?** diz *A internet está desligada neste app* até que você a ligue. Desligá-la de novo primeiro lista tudo o que ela interrompe. Não é interrompido por ela: *Verificar atualizações* (com seus próprios interruptores em Atualizações).
- **A IA começa em Desligado.** Configurações → IA/Internet → **Quem responde ao ✨** começa em **Desligado**: o botão ✨ fica fora da vista e nada é enviado para uma IA. As opções: **Claude** (sua própria chave de API Claude), **OpenRouter** (sua própria chave OpenRouter; modelos gratuitos ou pagos), **Outro serviço** (qualquer endereço compatível com OpenAI e a chave que você digitar) e **Neste PC (Ollama)** (um modelo neste computador: nada sai dele). Com a internet desligada, só o Ollama pode responder.
- **Backup (opcional, desativado, Windows e Linux):** o ícone de salvar ao lado de Configurações. Uma cópia das configurações do app (suas chaves só em uma cópia bloqueada com senha) vai para os lugares que você escolher: **uma pasta** (pastas do OneDrive, Google Drive ou Dropbox também funcionam), **um pendrive USB** (copiado quando está conectado) ou **WebDAV / Nextcloud** (um endereço que você digita; só enquanto a internet está ligada). **A cada alteração**, **Uma vez por dia** ou **Só quando eu clicar**; as últimas 10 cópias são mantidas em cada lugar, e toda cópia também é guardada em `C:\Users\<you>\aGolden\aGoldenSpecs\Backups`. **Bloquear com senha**: a cópia é criptografada (AES-256-GCM, com uma chave gerada a partir da sua senha por scrypt); a senha não pode ser recuperada. **Comparar** mostra o que uma cópia mudaria e **Restaurar** a restaura (antes é feita uma cópia do estado atual). Cada cópia nomeia o dispositivo com um rótulo inventado (como *PC 4F2A*), nunca com o nome do seu PC.
- **Configurações em uma janela larga:** cada grupo é um cartão, em 2 ou 3 colunas, com uma única pesquisa no topo, e Atualizações e a Zona de perigo ocupando toda a parte de baixo.
- **Telas sensíveis ao toque:** deslize para a esquerda ou para a direita para trocar de aba.
- **Sem números de série, sem endereços MAC, sem endereços IP, sem nomes de Wi-Fi:** eles nunca são coletados. Um adaptador de rede cuja velocidade o Windows não relata mostra **Desconhecido** em vez de um número inventado.
- **Salvar um relatório sozinho (opcional, desativado):** salva um novo relatório quando algo for alterado. Desativado: os relatórios são salvos apenas quando você pressionar Salvar.
- **Atualizações:** *Verificar atualizações* (no topo e em Configurações → Atualizações; Android: arraste para baixo) abre uma tela com cada etapa; instaladas apenas quando você pressionar Atualizar. *Verificar atualizações quando o aplicativo abrir* é opcional. *Instalar imediatamente quando eu pressionar Verificar atualizações* (Configurações → Atualizações, desativado) instala uma versão que uma verificação que você iniciou encontra.
- **Sua aparência:** Temas Claro, Escuro e AMOLED, tamanho do texto, opções da bandeja do sistema e *Iniciar com o Windows* (Linux: *Iniciar quando eu fizer login*), tudo desativado. No Linux, o ícone da bandeja do sistema precisa de suporte ao AppIndicator (no GNOME, uma extensão).

**Tudo começa desativado.** Cada interruptor em Configurações está desativado na primeira vez que você o abre (a internet também, e a IA em Desligado), e o aplicativo não se conecta à internet até que você ligue a internet e pressione algo (ou pressione *Verificar atualizações*). O tema segue a configuração clara/escura do seu dispositivo até que você escolha um.

## Baixe e execute

### Windows 10 / 11 (64-bit)
1. Baixe **`aGoldenSpecs.exe`** da [última versão](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest).
2. Execute-o. Nada para instalar.
3. O arquivo não é assinado digitalmente (isso custa dinheiro todos os anos), então o Windows pode dizer *"O Windows protegeu seu PC"*: clique em **Mais informações → Executar de qualquer forma**. Para ter certeza de que o arquivo é realmente construído a partir deste código, veja [Verificando por conta própria](#checking-it-yourself).

### Linux (64-bit)
1. Baixe **`aGoldenSpecs.AppImage`** da [última versão](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest).
2. Torne-o executável: clique com o botão direito → Propriedades → *Permitir executar arquivo como programa*, ou `chmod +x aGoldenSpecs.AppImage`.
3. Abra-o. Nada para instalar, sem necessidade de direitos de administrador. Se não abrir, inicie-o a partir de um terminal para ver o motivo; alguns sistemas precisam do FUSE 2 para AppImages (Ubuntu 24.04 ou mais recente: `sudo apt install libfuse2t64`).

### Android 10 ou mais recente (celulares, tablets, TVs)
1. Baixe **`aGoldenSpecs.apk`** da [última versão](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) no seu celular.
2. Abra-o e permita que seu navegador instale aplicativos quando o Android perguntar.
3. Instale. As atualizações vêm apenas deste repositório.

Ou instale-o a partir do [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), que instala e atualiza todos os aplicativos aGolden.

O .exe e o AppImage são executados de qualquer pasta que você os coloque, e você pode movê-los a qualquer momento: o que o aplicativo mantém está em
sua própria pasta (veja [Onde ele guarda as coisas](#where-it-keeps-things)), nunca ao lado dele.

## Onde ele guarda as coisas

- **Windows:** tudo que o app guarda fica em uma pasta da sua conta Windows, `C:\Users\<you>\aGolden\aGoldenSpecs`:
  `Settings` (suas configurações, posição da janela, suas chaves se você adicionar alguma, suas montagens salvas e as peças que você digitou, uma análise por dia para Verificações (as 30 mais recentes, só peças), os jogos que você verificou, e a lista de peças se você clicar em *Buscar de novo*), `Files` (os relatórios que você salva, a menos que escolha outra pasta), `Backups` (só se você usar o Backup) e, se o app precisar de um programa auxiliar, `bin` (verificado com seu
  SHA-256 antes de cada inicialização; nada é executado de uma pasta temporária). Somente sua conta pode acessá-la, então cada conta
  em um PC compartilhado tem a sua própria.
- **Linux:** o mesmo, em `~/aGolden/aGoldenSpecs`.
- **Android:** configurações e chaves ficam dentro do app; arquivos que você salva vão para `Documents/aGoldenApps/aGoldenSpecs` (pastas mais antigas são movidas para lá uma vez; um arquivo que o Android não permite mover permanece onde está).
- **O .exe (ou AppImage) pode ficar em qualquer pasta** e você pode movê-lo a qualquer momento: nada depende de onde ele está. Ele nunca
  se move sozinho.
- **Migrando de uma versão anterior:** suas configurações são movidas para cá uma vez de `%APPDATA%\aGoldenSpecs` (Linux `~/.config/aGoldenSpecs`);
  a pasta antiga é removida somente após a cópia ser verificada. Uma pasta de arquivos que uma versão anterior usava e que ainda contém
  arquivos continua sendo usada (nada se move sozinho).
- **Chaves e senhas (suas chaves de IA, e as senhas do WebDAV e do Backup) são guardadas criptografadas:** no Windows com a proteção própria do Windows para sua conta (DPAPI), no Linux no
  keyring do sistema (sem keyring: somente enquanto o app está rodando, então você a insere novamente na próxima vez), no Android no Android Keystore.
  Uma chave que uma versão anterior guardava em texto simples é criptografada na primeira vez que é lida.

**Configurações → Onde os arquivos são salvos → Alterar…** escolhe outra pasta; **Usar o padrão** volta atrás. Quando você a altera, o app pergunta se deve mover o que já foi salvo: nada é movido de uma pasta que você escolheu (somente de sua própria pasta Files); qualquer outra coisa nessa pasta permanece, e se não houver nada próprio, nada é perguntado. Configurações → **Pasta deste app** → **Abrir** mostra onde o app está.

## O que ele toca no seu PC

### Windows
| | |
|---|---|
| **Reads** | Informações de hardware e do Windows, através da biblioteca de código aberto `systeminformation` (que consulta o próprio Windows, por exemplo com WMI). Nada é alterado. Enquanto a tela de Especificações mostra **Agora**, a carga do processador, da memória e da unidade do sistema é lida a cada 3 segundos. |
| **Executa** | Só para o medidor de gráficos de **Agora**, e só se houver uma placa NVIDIA: `nvidia-smi` (a ferramenta da própria NVIDIA, instalada com o driver dela) a cada 3 segundos enquanto essa tela está aberta, para ler o quanto a placa está ocupada. Sem janela, nada é alterado; sem ele, o medidor diz que o valor não é conhecido. |
| **Notas do aGoldenHub** | Enquanto o app está rodando, ele verifica a cada dois segundos dois pequenos arquivos de nota em sua própria pasta `Settings`: `quit.txt`, deixado por [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de atualizar, desinstalar ou fechar o app, ou por uma segunda cópia deste app quando você escolhe **Forçar fechamento** (a cópia aberta então fecha da maneira normal), e `raise.txt`, deixado por aGoldenHub quando você clica no app lá enquanto ele já está aberto (ele vem para a frente). O app exclui a nota e não lê nada dela; ele também exclui um arquivo restante quando inicia. Nada é enviado online. |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (os relatórios que você salva) e `C:\Users\<you>\aGolden\aGoldenSpecs\Settings` (configurações, posição da janela, suas chaves se você adicionar alguma, criptografadas, montagens salvas, peças digitadas, uma análise por dia para Verificações, jogos verificados). Só com o Backup ligado: suas cópias em `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` e na pasta ou no pendrive USB que você escolher. |
| **Changes to Windows** | Apenas se você ativar *Iniciar com o Windows*: uma entrada na lista de inicialização do seu usuário (Gerenciador de Tarefas → Aplicativos de inicialização), removida quando você desativar. |
| **Administrator rights** | Nunca solicitado. |

### Linux
| | |
|---|---|
| **Lê** | Informações de hardware e do sistema, através da biblioteca de código aberto `systeminformation` (que lê os próprios arquivos e ferramentas do Linux, como `/proc`, `/sys` e `lsblk`). Nada é alterado. Alguns detalhes (módulos de memória, placa-mãe e BIOS) só são legíveis pelo administrador do sistema, então podem estar faltando; o aplicativo nunca solicita direitos de administrador. **Agora** lê a carga a cada 3 segundos enquanto é exibido, e executa `nvidia-smi` para o medidor de gráficos se uma placa NVIDIA o tiver (como no Windows). |
| **Escreve** | `~/aGolden/aGoldenSpecs/Settings` (configurações, posição da janela, suas chaves se você adicionar alguma, criptografadas, montagens salvas, peças digitadas, uma análise por dia para Verificações, jogos verificados) e `~/aGolden/aGoldenSpecs/Files` (os relatórios que você salva). Só com o Backup ligado: suas cópias em `~/aGolden/aGoldenSpecs/Backups` e na pasta ou no pendrive USB que você escolher. Durante uma atualização que você escolher: o novo `.AppImage` é baixado ao lado do que você está executando e renomeado sobre ele. |
| **Alterações no seu sistema** | Apenas se você ativar *Iniciar quando eu fizer login*: um arquivo em `~/.config/autostart`, removido quando você desativar. |
| **Direitos de administrador** | Nunca solicitado. |

### Android
| | |
|---|---|
| **Lê** | Informações de hardware e do sistema Android. |
| **Escreve** | `Documents/aGoldenApps/aGoldenSpecs` (os relatórios que você salva) e seu próprio armazenamento privado. |
| **Permissões** | Internet; estado do Wi-Fi (detalhes do adaptador Wi-Fi); instalar suas próprias atualizações (o Android pergunta). |
| **Root (opcional)** | Apenas se você permitir: adiciona detalhes que o Android só mostra para root (como tamanhos de partição de armazenamento), lidos com `cat` / `blockdev`. Nada é alterado. |

## O que ele envia pela internet

**Por si só:** nada. A **Internet** (Configurações → IA/Internet) começa desligada: até que você a ligue, *Buscar de novo*, *Ele roda este jogo?*, os backups no WebDAV e as opções de IA online não se conectam. As atualizações têm seus próprios interruptores: ele só verifica se há atualizações quando você pressiona *Verificar atualizações* (Windows e Linux; ou desliza para baixo no Android), ou cada vez que ele abre se você ativar *Verificar atualizações quando o aplicativo abrir*. Ele nunca instala sozinho: você pressiona Atualizar, a menos que ative *Instalar imediatamente quando eu pressionar Verificar atualizações* (então uma verificação que você inicia instala o que encontra).

- **No Windows,** o corretor ortográfico integrado está desativado, então nenhum dicionário de ortografia é baixado quando o aplicativo abre.

Tudo o mais acontece apenas quando você usa o recurso:

- **Verificações de atualização:** Windows e Linux consultam `github.com`: onde o endereço do "último lançamento" deste repositório aponta (ou seja, a versão mais recente) e o link de download simples do arquivo quando você pressiona Atualizar. O Android consulta `api.github.com` para o lançamento mais recente deste repositório. No Windows e no Linux, o GitHub não conta nenhum dos dois para seu limite de hora em hora; se algum dia disser "muitos", o aplicativo informa a você o horário para tentar novamente.
- **✨ Explique isso (opcional, a IA começa em Desligado):** o relatório como texto (sem números de série ou endereços MAC) para a IA que você escolheu: `api.anthropic.com` (Claude, sua chave), `openrouter.ai` (OpenRouter, sua chave), o endereço que você digitou (Outro serviço, sua chave) ou `127.0.0.1:11434` (Ollama neste computador: nada sai dele).
- **Buscar de novo (Editor de montagem, Comparar, Ranking; internet ligada):** baixa a lista de peças mais recente, `web/parts.js` deste repositório, de `raw.githubusercontent.com`. Nada sobre o seu PC é enviado.
- **Ele roda este jogo? (Verificações; internet ligada):** quando você clica em **Verificar**, o nome que você digitou vai para a pesquisa da loja Steam (`store.steampowered.com`), e então os requisitos desse jogo são lidos da página dele na loja. Nada sobre o seu PC é enviado: a comparação é feita no app.
- **Backup para WebDAV / Nextcloud (opcional, desativado):** cada cópia vai para o endereço que você digitou, com seu nome de usuário e senha, só enquanto a internet está ligada.
- **Pesquisar ↗:** abre `duckduckgo.com` ou o site do fabricante da peça em seu navegador, apenas quando você clica nele.

- **O cartão e a barra aGoldenHub** (Configurações → aGoldenHub): o cartão mostra um dos outros aplicativos públicos aGolden, com um link para [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostrar a barra aGoldenHub na parte inferior do aplicativo** (desativado por padrão) adiciona uma barra que passa por eles. Ambos são links simples: nada é carregado ou enviado até que você clique em um.

Essa é a lista completa de endereços no código. Não há conta, sem anúncios, sem análises e sem servidor de registro. Uma chave de IA, se você adicionar uma, permanece em seu dispositivo e vai apenas para o serviço ao qual pertence (com o Claude, cada resposta custa alguns centavos em sua própria conta Claude Console).

## Pop-ups e janelas de comando

Toda pergunta e mensagem é uma pop-up própria do app, com sua própria aparência. Uma janela de comando aparece apenas em dois casos, e uma pop-up interna avisa antes, com o que ela faz: durante a instalação de uma atualização (**Atualizar para v…**, **Forçar atualização** ou **Instalar agora ao pressionar Verificar atualizações**: o prompt de comando do Windows aguarda o fechamento do app, coloca a nova versão no lugar do .exe antigo, abre o app novamente e se fecha), e para **Restaurar o app** / **Desinstalar** na Zona de Perigo (ele finaliza o trabalho assim que o app for fechado).

**Forçar fechamento** (oferecido ao abrir uma segunda cópia enquanto uma já está aberta): se a cópia aberta estiver rodando como administrador e o Windows se recusar a fechá-la, uma pop-up informa e pergunta primeiro. Somente após **Sim** o app inicia o Windows PowerShell uma vez, sem janela, para pedir ao Windows direitos de administrador (o Windows exibe sua própria pergunta) e fechar essa cópia; nada mais é executado. **Não** deixa tudo como está.

A pergunta **Sair…?** (exibida quando **Perguntar antes de sair** está ativada) tem uma caixa **Não perguntar novamente**: marcar ela e pressionar **Sair** desativa **Perguntar antes de sair**, e as Configurações a reativam. Nenhuma outra pop-up tem essa caixa; a Zona de Perigo e qualquer coisa que mova ou exclua arquivos perguntam a cada vez.

## Verificando você mesmo

- **O código:** tudo que o app executa está neste repositório (`desktop/` e `web/` para Windows e Linux, `android/` para Android).
- **Construído pelo GitHub:** cada lançamento é feito por GitHub Actions a partir deste código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), nas máquinas do próprio GitHub; nada é enviado manualmente. Cada lançamento nomeia o commit e vincula à construção exata.
- **Declarações assinadas:** o GitHub assina um registro de qual construção gerou cada arquivo. Com o [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenSpecs.exe -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.apk -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.AppImage -R SirGoldenTaco/agoldenspecs-public
  ```

- **SHA-256 e VirusTotal:** cada lançamento lista o SHA-256 de cada arquivo e vincula a análise do VirusTotal (cerca de 70 mecanismos antivírus).
- **Sem servidor de logs:** o aplicativo não possui endereço para enviar logs ou relatórios.
- **A chave de assinatura do Android** pertence apenas às edições públicas do aGolden; seus nomes de certificado não identificam nenhuma pessoa (`CN=aGolden public edition`).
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

## Removing it

> ⚠️ **Reset the app** e **Uninstall** não podem ser desfeitos: eles excluem suas configurações, suas chaves, montagens salvas e análises guardadas. **Arquivos que você salvou permanecem** a menos que você marque a caixa abaixo, assim como as cópias do Backup (`Backups`, e os lugares que você escolheu): exclua-as você mesmo se quiser que sumam.

**From the app:** Settings → **Danger zone** (vermelho escuro, recolhido até que você o abra). Pressione um botão 3 vezes, então o app
pergunta mais uma vez e mostra exatamente o que vai e o que permanece; nada acontece a menos que você diga Sim.

- **Reset the app** esvazia sua pasta `Settings` e a abre novamente.
- **Uninstall** remove suas pastas `Settings` e `bin`, seus atalhos e o início com Windows (Linux: ao fazer login), então informa
  onde o .exe está (ele também é excluído apenas quando estiver dentro da pasta do app; caso contrário, exclua-o você mesmo).
  **Relatórios que você salvou permanecem**, a menos que você marque **Also delete my saved files (N files, X MB)** (desmarcada por padrão). Uma pasta que
  você escolheu sempre permanece. A pasta do app só é excluída se não houver nada nela.

**By hand:**

**Windows:** Feche-o (também da bandeja) e exclua `aGoldenSpecs.exe` onde quer que você o coloque, então `C:\Users\<you>\aGolden\aGoldenSpecs`
(sua pasta `Files` contém o que você salvou: mantenha-a se quiser). Se você ativou *Start with Windows*, desative-o primeiro.

**Linux:** Feche-o (também da bandeja) e exclua `aGoldenSpecs.AppImage`, então `~/aGolden/aGoldenSpecs`. Se você ativou *Start when I sign in*,
desative-o primeiro (ou exclua seu arquivo em `~/.config/autostart`). Uma chave mantida em seu sistema keyring permanece lá até que você a remova
com o app keyring da sua área de trabalho.

**Android:** Settings → Danger zone → **Uninstall** (com a mesma caixa: quando marcada, seus arquivos salvos em
`Documents/aGoldenApps/aGoldenSpecs` são excluídos imediatamente, mesmo que você então cancele a desinstalação do próprio Android), ou desinstale-o
como qualquer app (pressione e segure seu ícone → Uninstall): suas configurações e chaves são excluídas com ele; arquivos que você salvou em
`Documents/aGoldenApps/aGoldenSpecs` permanecem.

## Notas

- Windows 10 / 11 (64-bit), Linux (64-bit), Android 10 ou mais recente, Android TV / Google TV.
- Alguns detalhes dependem do que o hardware relata (laptops, máquinas virtuais e TVs relatam menos).
- Um projeto pessoal, fornecido como está, sem garantia.
- Encontrou um bug? [Abrir uma issue](../../issues/new/choose) (mantenha detalhes pessoais fora dele). Um problema de segurança? Veja [SECURITY.md](.github/SECURITY.md).

## O que mudou

Veja [CHANGELOG.md](CHANGELOG.md). Cada lançamento também lista os arquivos alterados desde o anterior, com um link para a comparação linha a linha.

## Licença

[MIT](LICENSE).

## Sobre

Um relatório de especificações do dispositivo em que ele é executado (PCs Windows e Linux, telefones, tablets e TVs Android), salvo como uma imagem e um arquivo de texto. Sem conta, sem rastreamento.
