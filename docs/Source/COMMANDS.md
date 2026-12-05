# NEXUS command directory

Generated directly from the runtime manifest. 100 top-level slash commands; 184 invocations including nested subcommands. Angle brackets indicate required arguments; square brackets optional. All use the per-server default cooldown (3 seconds unless configured), with command manager overrides, and feature action cooldowns. /nexus manage requires Moderate Members for history/notes, Ban Members for tempban, Manage Nicknames for nickname, and Manage Messages for purge. /nexus support requires the configured staff role or Manage Channels. /nexus rescue requires guild owner where applicable.

Independent aliases: /bal → /balance, /baltop → /richlist; /rank and /level show XP, /rankcard creates PNG. Basic text commands: configured prefix or bot mention + help, ping, serverinfo (opt-in).

## Moderation

- **`/ban <user> <reason>`** — Moderation: ban. Permission: BanMembers. Arguments: user (Discord member); reason (Required moderation reason).
- **`/softban <user> <reason>`** — Moderation: softban. Permission: BanMembers. Arguments: user (Discord member); reason (Required moderation reason).
- **`/kick <user> <reason>`** — Moderation: kick. Permission: KickMembers. Arguments: user (Discord member); reason (Required moderation reason).
- **`/timeout <user> <seconds> <reason>`** — Moderation: timeout. Permission: ModerateMembers. Arguments: user (Discord member); seconds (seconds); reason (Required moderation reason).
- **`/unmute <user> <reason>`** — Moderation: unmute. Permission: ModerateMembers. Arguments: user (Discord member); reason (Required moderation reason).
- **`/warn <user> <reason>`** — Moderation: warn. Permission: ModerateMembers. Arguments: user (Discord member); reason (Required moderation reason).
- **`/unban <user_id> <reason>`** — Unban a user by ID. Permission: BanMembers. Arguments: user_id (User ID); reason (Required moderation reason).
- **`/warnings <user>`** — View active warnings. Permission: ModerateMembers. Arguments: user (Discord member).
- **`/clearwarns <user> <reason>`** — Deactivate warnings. Permission: ModerateMembers. Arguments: user (Discord member); reason (Required moderation reason).
- **`/case <case_id>`** — View case. Permission: ModerateMembers. Arguments: case_id (case id).
- **`/purge <count> <reason>`** — Delete up to 100 recent unpinned messages. Permission: ManageMessages. Arguments: count (count); reason (Required moderation reason).
- **`/slowmode <seconds>`** — Set channel slowmode. Permission: ManageChannels. Arguments: seconds (seconds).
- **`/lock <reason>`** — Lock current channel. Permission: ManageChannels. Arguments: reason (Required moderation reason).
- **`/unlock <reason>`** — Restore Nexus channel lock. Permission: ManageChannels. Arguments: reason (Required moderation reason).

## Economy

- **`/balance [user]`** — Nexus virtual economy: balance. Permission: Any member. Arguments: user (Discord member).
- **`/bal [user]`** — Nexus virtual economy: bal. Permission: Any member. Arguments: user (Discord member).
- **`/deposit <amount>`** — Nexus virtual economy: deposit. Permission: Any member. Arguments: amount (Positive amount or all).
- **`/withdraw <amount>`** — Nexus virtual economy: withdraw. Permission: Any member. Arguments: amount (Positive amount or all).
- **`/work`** — Nexus virtual economy: work. Permission: Any member.
- **`/daily`** — Nexus virtual economy: daily. Permission: Any member.
- **`/weekly`** — Nexus virtual economy: weekly. Permission: Any member.
- **`/crime`** — Nexus virtual economy: crime. Permission: Any member.
- **`/hunt`** — Nexus virtual economy: hunt. Permission: Any member.
- **`/fish`** — Nexus virtual economy: fish. Permission: Any member.
- **`/richlist`** — Nexus virtual economy: richlist. Permission: Any member.
- **`/baltop`** — Nexus virtual economy: baltop. Permission: Any member.
- **`/give <user> <amount>`** — Nexus virtual economy: give. Permission: Any member. Arguments: user (Discord member); amount (amount).
- **`/rob <user>`** — Nexus virtual economy: rob. Permission: Any member. Arguments: user (Discord member).
- **`/rob-optin <allow>`** — Allow or block fictional robbery of your virtual points. Permission: Any member. Arguments: allow (Opt in).
- **`/credit <user> <amount>`** — Nexus virtual economy: credit. Permission: Administrator. Arguments: user (Discord member); amount (amount).
- **`/debit <user> <amount>`** — Nexus virtual economy: debit. Permission: Administrator. Arguments: user (Discord member); amount (amount).
- **`/shop`** — Virtual shop: shop. Permission: Any member.
- **`/buy <item>`** — Virtual shop: buy. Permission: Any member. Arguments: item (Item ID).
- **`/inventory`** — Virtual shop: inventory. Permission: Any member.
- **`/use <item>`** — Virtual shop: use. Permission: Any member. Arguments: item (Item ID).

## Leveling

- **`/rank [user]`** — View member XP. Permission: Any member. Arguments: user (Discord member).
- **`/level [user]`** — View member XP. Permission: Any member. Arguments: user (Discord member).
- **`/rankcard [user]`** — View member XP. Permission: Any member. Arguments: user (Discord member).
- **`/levels`** — XP leaderboard. Permission: Any member.
- **`/leaderboard`** — XP leaderboard. Permission: Any member.
- **`/addxp <user> <amount>`** — Adjust member XP. Permission: Administrator. Arguments: user (Discord member); amount (amount).
- **`/removexp <user> <amount>`** — Adjust member XP. Permission: Administrator. Arguments: user (Discord member); amount (amount).
- **`/setlevel <user> <level>`** — Adjust member XP. Permission: Administrator. Arguments: user (Discord member); level (level).
- **`/resetxp <user>`** — Adjust member XP. Permission: Administrator. Arguments: user (Discord member).

## Games

- **`/connect4 <user>`** — Challenge a member to Connect Four. Permission: Any member. Arguments: user (Discord member).
- **`/tictactoe <user>`** — Play a persistent Tic-Tac-Toe match. Permission: Any member. Arguments: user (Discord member).
- **`/rps <choice>`** — Rock paper scissors against Nexus. Permission: Any member. Arguments: choice (Your choice; choices rock, paper, scissors).
- **`/8ball <question>`** — Ask the magic ball. Permission: Any member. Arguments: question (Question).
- **`/td`** — Community-safe Truth or Dare. Permission: Any member.
- **`/trivia [answer]`** — Trivia challenge. Permission: Any member. Arguments: answer (What planet is known as the red planet?).
- **`/wordguess [guess]`** — Guess the word. Permission: Any member. Arguments: guess (A five-letter fruit).
- **`/slots`** — Free simulation; no wagering or value. Permission: Any member.
- **`/flip`** — Free simulation; no wagering or value. Permission: Any member.
- **`/bet`** — Free simulation; no wagering or value. Permission: Any member.

## Fun

- **`/joke`** — Community-safe joke. Permission: Any member.
- **`/meme`** — Original text meme. Permission: Any member.
- **`/roast [user]`** — A friendly fictional roast. Permission: Any member. Arguments: user (Discord member).
- **`/compliment [user]`** — A kind compliment. Permission: Any member. Arguments: user (Discord member).
- **`/wanted [user]`** — Fictional wanted poster. Permission: Any member. Arguments: user (Discord member).
- **`/color`** — Random RGB/HEX color. Permission: Any member.
- **`/colorgrid`** — Color palette. Permission: Any member.
- **`/colorrole`** — Select an administrator-configured color role. Permission: Any member.
- **`/dog`** — Random dog picture. Permission: Any member.
- **`/cat`** — Random cat picture. Permission: Any member.
- **`/fox`** — Random fox picture. Permission: Any member.
- **`/panda`** — Random panda picture. Permission: Any member.
- **`/bird`** — Random bird picture. Permission: Any member.

## Utilities

- **`/ping`** — Check gateway latency. Permission: Any member.
- **`/uptime`** — Runtime uptime. Permission: Any member.
- **`/roll [sides]`** — Roll a die. Permission: Any member. Arguments: sides (sides).
- **`/coinflip`** — Flip a virtual coin. Permission: Any member.
- **`/userinfo [user]`** — Inspect a member. Permission: Any member. Arguments: user (Discord member).
- **`/serverinfo`** — Server statistics. Permission: Any member.
- **`/roleinfo <role>`** — Role information. Permission: Any member. Arguments: role (Discord role).
- **`/channelinfo`** — Current channel information. Permission: Any member.
- **`/avatar [user]`** — Member avatar. Permission: Any member. Arguments: user (Discord member).
- **`/banner [user]`** — Member banner. Permission: Any member. Arguments: user (Discord member).
- **`/afk [reason]`** — Set away status. Permission: Any member. Arguments: reason (Reason).
- **`/pickteam <names>`** — Shuffle participants into two teams. Permission: Any member. Arguments: names (Comma-separated participant names).
- **`/lovecalc <user>`** — Fictional entertainment score. Permission: Any member. Arguments: user (Discord member).
- **`/help [command]`** — Show Nexus commands. Permission: Any member. Arguments: command (Command name).

## Platform

- **`/nexus status`** — Nexus status and setup. Permission: Any member.
- **`/nexus setup`** — Nexus status and setup. Permission: Any member.
- **`/nexus sync`** — Nexus status and setup. Permission: Any member.
- **`/nexus rescue-issue`** — Nexus status and setup. Permission: Any member.
- **`/nexus rescue-use <key>`** — Nexus status and setup. Permission: Any member. Arguments: key (One-time key).
- **`/nexus appeal <case_id> <reason>`** — Nexus status and setup. Permission: Any member. Arguments: case_id (case id); reason (Appeal reason).
- **`/nexus report <target> <reason>`** — Nexus status and setup. Permission: Any member. Arguments: target (Member to report); reason (Report reason).
- **`/nexus fun content <kind>`** — Nexus status and setup. Permission: Any member. Arguments: kind (Choose kind; choices joke, riddle, conversation, compliment, challenge, fact, wouldyou).
- **`/nexus fun social <action> <user>`** — Nexus status and setup. Permission: Any member. Arguments: action (Choose action; choices hug, pat, high-five, wave, cheer, poke, dance, cuddle); user (Discord member).
- **`/nexus fun rep <user>`** — Nexus status and setup. Permission: Any member. Arguments: user (Discord member).
- **`/nexus fun profile [user]`** — Nexus status and setup. Permission: Any member. Arguments: user (Discord member).
- **`/nexus puzzle play <game>`** — Nexus status and setup. Permission: Any member. Arguments: game (Choose game; choices hangman, scramble, number, math, trivia, higher-lower, memory, typing, daily).
- **`/nexus puzzle scores <game>`** — Nexus status and setup. Permission: Any member. Arguments: game (Choose game; choices hangman, scramble, number, math, trivia, higher-lower, memory, typing, daily, 2048, snake, battleship, reaction).
- **`/nexus puzzle arcade <game>`** — Nexus status and setup. Permission: Any member. Arguments: game (Choose game; choices 2048, snake, battleship, reaction).
- **`/nexus manage amend <case> <note>`** — Nexus status and setup. Permission: Any member. Arguments: case (case); note (Amendment).
- **`/nexus manage evidence <case> <file>`** — Nexus status and setup. Permission: Any member. Arguments: case (case); file (Evidence attachment, max 1 MB).
- **`/nexus manage materials <case>`** — Nexus status and setup. Permission: Any member. Arguments: case (case).
- **`/nexus manage lockdown`** — Nexus status and setup. Permission: Any member.
- **`/nexus manage unlockdown`** — Nexus status and setup. Permission: Any member.
- **`/nexus manage tempban <user> <minutes> <reason>`** — Nexus status and setup. Permission: Any member. Arguments: user (Discord member); minutes (minutes); reason (Required reason).
- **`/nexus manage note <user> <reason>`** — Nexus status and setup. Permission: Any member. Arguments: user (Discord member); reason (Note).
- **`/nexus manage history <user>`** — Nexus status and setup. Permission: Any member. Arguments: user (Discord member).
- **`/nexus manage nickname <user> <name>`** — Nexus status and setup. Permission: Any member. Arguments: user (Discord member); name (New nickname).
- **`/nexus manage purge <count> <filter> [user]`** — Nexus status and setup. Permission: Any member. Arguments: count (count); filter (Choose filter; choices bots, links, attachments, member); user (Discord member).
- **`/nexus support claim`** — Nexus status and setup. Permission: Any member.
- **`/nexus support priority <priority>`** — Nexus status and setup. Permission: Any member. Arguments: priority (Choose priority; choices low, normal, high, urgent).
- **`/nexus support transcript`** — Nexus status and setup. Permission: Any member.
- **`/nexus support add <user>`** — Nexus status and setup. Permission: Any member. Arguments: user (Discord member).
- **`/nexus support remove <user>`** — Nexus status and setup. Permission: Any member. Arguments: user (Discord member).
- **`/nexus support close`** — Nexus status and setup. Permission: Any member.
- **`/nexus support reopen`** — Nexus status and setup. Permission: Any member.
- **`/nexus support rate <ticket> <rating>`** — Nexus status and setup. Permission: Any member. Arguments: ticket (Ticket ID); rating (rating).
- **`/nexus earn monthly`** — Nexus status and setup. Permission: Any member.
- **`/nexus earn mine`** — Nexus status and setup. Permission: Any member.
- **`/nexus earn trade-offer <user> <give> <want>`** — Nexus status and setup. Permission: Any member. Arguments: user (Discord member); give (Your item ID); want (Their item ID).
- **`/nexus earn trade-accept <offer>`** — Nexus status and setup. Permission: Any member. Arguments: offer (Offer ID).
- **`/nexus earn trade-cancel <offer>`** — Nexus status and setup. Permission: Any member. Arguments: offer (Offer ID).
- **`/nexus adventure jobs`** — Nexus status and setup. Permission: Any member.
- **`/nexus adventure job-select <id>`** — Nexus status and setup. Permission: Any member. Arguments: id (Profession ID).
- **`/nexus adventure job-shift`** — Nexus status and setup. Permission: Any member.
- **`/nexus adventure recipes`** — Nexus status and setup. Permission: Any member.
- **`/nexus adventure craft <id>`** — Nexus status and setup. Permission: Any member. Arguments: id (Recipe ID).
- **`/nexus adventure pet-adopt <species> <name>`** — Nexus status and setup. Permission: Any member. Arguments: species (Choose species; choices fox, cat, owl, dragon, rabbit); name (Pet name).
- **`/nexus adventure pet`** — Nexus status and setup. Permission: Any member.
- **`/nexus adventure pet-feed`** — Nexus status and setup. Permission: Any member.
- **`/nexus adventure quest`** — Nexus status and setup. Permission: Any member.
- **`/nexus adventure quest-claim`** — Nexus status and setup. Permission: Any member.
- **`/nexus auction create <item> <minimum> <hours>`** — Nexus status and setup. Permission: Any member. Arguments: item (Item ID); minimum (minimum); hours (hours).
- **`/nexus auction list`** — Nexus status and setup. Permission: Any member.
- **`/nexus auction bid <id> <amount>`** — Nexus status and setup. Permission: Any member. Arguments: id (Auction ID); amount (amount).
- **`/nexus auction cancel <id>`** — Nexus status and setup. Permission: Any member. Arguments: id (Auction ID).
- **`/nexus auction credits`** — Nexus status and setup. Permission: Any member.
- **`/nexus auction claim`** — Nexus status and setup. Permission: Any member.
- **`/nexus rankings weekly`** — Nexus status and setup. Permission: Any member.
- **`/nexus rankings monthly`** — Nexus status and setup. Permission: Any member.
- **`/nexus rankings profile`** — Nexus status and setup. Permission: Any member.
- **`/nexus rankings prestige`** — Nexus status and setup. Permission: Any member.
- **`/nexus bonds preferences <allow>`** — Nexus status and setup. Permission: Any member. Arguments: allow (Allow requests and friendly actions).
- **`/nexus bonds request <user>`** — Nexus status and setup. Permission: Any member. Arguments: user (Discord member).
- **`/nexus bonds accept <id>`** — Nexus status and setup. Permission: Any member. Arguments: id (Request ID).
- **`/nexus bonds decline <id>`** — Nexus status and setup. Permission: Any member. Arguments: id (Request ID).
- **`/nexus bonds status`** — Nexus status and setup. Permission: Any member.
- **`/nexus bonds end`** — Nexus status and setup. Permission: Any member.
- **`/nexus community giveaway-reroll <id>`** — Nexus status and setup. Permission: Any member. Arguments: id (Giveaway ID).
- **`/nexus community count-status`** — Nexus status and setup. Permission: Any member.
- **`/nexus community count-reset`** — Nexus status and setup. Permission: Any member.
- **`/nexus community voice-name <name>`** — Nexus status and setup. Permission: Any member. Arguments: name (Room name).
- **`/nexus community voice-limit <limit>`** — Nexus status and setup. Permission: Any member. Arguments: limit (limit).
- **`/nexus community voice-lock`** — Nexus status and setup. Permission: Any member.
- **`/nexus community voice-unlock`** — Nexus status and setup. Permission: Any member.
- **`/nexus community voice-transfer <user>`** — Nexus status and setup. Permission: Any member. Arguments: user (Discord member).
- **`/nexus lookup weather <query>`** — Nexus status and setup. Permission: Any member. Arguments: query (Lookup query).
- **`/nexus lookup dictionary <query>`** — Nexus status and setup. Permission: Any member. Arguments: query (Lookup query).
- **`/nexus lookup github <query>`** — Nexus status and setup. Permission: Any member. Arguments: query (Lookup query).
- **`/nexus lookup steam <query>`** — Nexus status and setup. Permission: Any member. Arguments: query (Lookup query).
- **`/nexus lookup timezone <query>`** — Nexus status and setup. Permission: Any member. Arguments: query (Lookup query).
- **`/nexus lookup translate <query> <language>`** — Nexus status and setup. Permission: Any member. Arguments: query (Text to translate); language (Language pair e.g. en|fr).
- **`/nexus tools timestamp <seconds>`** — Nexus status and setup. Permission: Any member. Arguments: seconds (seconds).
- **`/nexus tools convert <value> <unit>`** — Nexus status and setup. Permission: Any member. Arguments: value (value); unit (Choose unit; choices km-mi, mi-km, kg-lb, lb-kg, c-f, f-c).
- **`/nexus tools choose <options>`** — Nexus status and setup. Permission: Any member. Arguments: options (List of choices).
- **`/settings view`** — View or modify selected Nexus settings. Permission: Administrator.
- **`/settings set <cooldown>`** — View or modify selected Nexus settings. Permission: Administrator. Arguments: cooldown (cooldown).
- **`/privacy preferences`** — Manage your personal Nexus data. Permission: Any member.
- **`/privacy export`** — Manage your personal Nexus data. Permission: Any member.
- **`/privacy delete`** — Manage your personal Nexus data. Permission: Any member.
- **`/bookmark save <link>`** — Manage private references to messages. Permission: Any member. Arguments: link (Discord message link).
- **`/bookmark list`** — Manage private references to messages. Permission: Any member.
- **`/bookmark remove <id>`** — Manage private references to messages. Permission: Any member. Arguments: id (Bookmark ID).

## Messaging

- **`/tag <name> [args]`** — Run a server-defined tag. Permission: Any member. Arguments: name (Name); args (Optional text).
- **`/custom <name> [args]`** — Run a server-defined custom. Permission: Any member. Arguments: name (Name); args (Optional text).
- **`/ticket`** — Open a private support channel. Permission: Any member.
- **`/ticketclose`** — Archive your ticket by hiding it from the opener. Permission: Any member.
- **`/giveaway <prize> <minutes> <winners>`** — Start a free giveaway. Permission: ManageGuild. Arguments: prize (Prize description); minutes (minutes); winners (winners).

## Community

- **`/form <name>`** — Open a configured application form. Permission: Any member. Arguments: name (Form name).
- **`/poll <question> <option1> <option2>`** — Create a two-option community poll. Permission: ManageMessages. Arguments: question (Poll question); option1 (First choice); option2 (Second choice).
- **`/suggest <idea>`** — Post a community suggestion. Permission: Any member. Arguments: idea (Your suggestion).
- **`/temprole <user> <reason>`** — Assign the configured temporary role. Permission: ManageRoles. Arguments: user (Discord member); reason (Reason).
- **`/faction <name>`** — Join an administrator-configured faction. Permission: Any member. Arguments: name (Faction name).
- **`/birthday-remove`** — Remove your saved birthday. Permission: Any member.
- **`/remind <minutes> <message>`** — Set a private reminder. Permission: Any member. Arguments: minutes (minutes); message (Reminder text).
- **`/verify [answer]`** — Request the configured verified role. Permission: Any member. Arguments: answer (answer).
- **`/backup`** — Capture roles and channels metadata snapshot. Permission: Administrator.
- **`/birthday <month> <day>`** — Save an opt-in birthday without year. Permission: Any member. Arguments: month (month); day (day).

Examples: `/nexus puzzle play game:hangman`, `/nexus manage tempban user:@Member minutes:30 reason:Repeated abuse`, `/nexus fun content kind:riddle`, `/nexus earn monthly`, `/nexus support claim`, `/settings set cooldown:5`.

## Discord context menus

- **NEXUS User Profile** (user menu): private account summary; any member when enabled.
- **NEXUS Save Bookmark** (message menu): private bookmark of accessible message; requires View Channel and Read Message History.
Both use the configurable server command cooldown and context-menu module controls.
