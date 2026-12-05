> Historical V2 reference. For Legendary Edition, use the root Markdown files; concepts may still apply but counts/scope can differ.

# Slash-command registry (100 names)

REST registration uses Discord.js and one application ID. Commands are guild-only; permissions remain immutable floors, configurable role/channel restrictions and per-user cooldowns apply. Default reply is ephemeral except public multiplayer game challenges and commands that intentionally publish separate messages. All names are present in the actual manifest; registration against real Discord was not tested.

| Command | Purpose | Options | Permission bit floor | Module | Execution source |
|---|---|---|---|---|---|
| /8ball | Ask the magic ball | question [type 3, required] | 0 | global | bot/commands/games_cmds.js |
| /addxp | Adjust member XP | user [type 6, required]; amount [type 4, required, 0–1000000] | 8 | levels | bot/commands/leveling_cmds.js |
| /afk | Set away status | reason [type 3, optional] | 0 | global | bot/commands/utility_cmds.js |
| /avatar | Member avatar | user [type 6, optional] | 0 | global | bot/commands/utility_cmds.js |
| /backup | Capture roles and channels metadata snapshot | none | 8 | global | bot/features/security_nuke_feature.js |
| /bal | Nexus virtual economy: bal | user [type 6, optional] | 0 | economy | bot/commands/economy_cmds.js |
| /balance | Nexus virtual economy: balance | user [type 6, optional] | 0 | economy | bot/commands/economy_cmds.js |
| /baltop | Nexus virtual economy: baltop | none | 0 | economy | bot/commands/economy_cmds.js |
| /ban | Moderation: ban | user [type 6, required]; reason [type 3, required] | 4 | global | bot/commands/moderation_cmds.js |
| /banner | Member banner | user [type 6, optional] | 0 | global | bot/commands/utility_cmds.js |
| /bet | Free simulation; no wagering or value | none | 0 | global | bot/commands/games_cmds.js |
| /bird | Random bird picture | none | 0 | global | bot/commands/fun_color_cmds.js |
| /birthday | Save opt-in month/day | month [type 4, required, 1–12]; day [type 4, required, 1–31] | 0 | birthdays | bot/index.js |
| /birthday-remove | Remove your saved birthday | none | 0 | global | bot/features/community_feature.js |
| /bookmark | Manage private references to messages | save(link [type 3, required]); list(); remove(id [type 3, required]) | 0 | global | bot/commands/platform_cmds.js |
| /buy | Virtual shop: buy | item [type 3, required] | 0 | economy | bot/commands/shop_cmds.js |
| /case | View case | case_id [type 4, required, 1–100000000] | 1099511627776 | global | bot/commands/moderation_cmds.js |
| /cat | Random cat picture | none | 0 | global | bot/commands/fun_color_cmds.js |
| /channelinfo | Current channel information | none | 0 | global | bot/commands/utility_cmds.js |
| /clearwarns | Deactivate warnings | user [type 6, required]; reason [type 3, required] | 1099511627776 | global | bot/commands/moderation_cmds.js |
| /coinflip | Flip a virtual coin | none | 0 | global | bot/commands/utility_cmds.js |
| /color | Random RGB/HEX color | none | 0 | global | bot/commands/fun_color_cmds.js |
| /colorgrid | Color palette | none | 0 | global | bot/commands/fun_color_cmds.js |
| /colorrole | Select an administrator-configured color role | none | 0 | global | bot/commands/fun_color_cmds.js |
| /compliment | A kind compliment | user [type 6, optional] | 0 | global | bot/commands/fun_color_cmds.js |
| /connect4 | Challenge a member to Connect Four | user [type 6, required] | 0 | global | bot/commands/games_cmds.js |
| /credit | Nexus virtual economy: credit | user [type 6, required]; amount [type 4, required, 1–100000000] | 8 | economy | bot/commands/economy_cmds.js |
| /crime | Nexus virtual economy: crime | none | 0 | economy | bot/commands/economy_cmds.js |
| /custom | Run a server-defined custom | name [type 3, required]; args [type 3, optional] | 0 | custom | bot/features/messaging_events_feature.js |
| /daily | Nexus virtual economy: daily | none | 0 | economy | bot/commands/economy_cmds.js |
| /debit | Nexus virtual economy: debit | user [type 6, required]; amount [type 4, required, 1–100000000] | 8 | economy | bot/commands/economy_cmds.js |
| /deposit | Nexus virtual economy: deposit | amount [type 3, required] | 0 | economy | bot/commands/economy_cmds.js |
| /dog | Random dog picture | none | 0 | global | bot/commands/fun_color_cmds.js |
| /faction | Join an administrator-configured faction | name [type 3, required] | 0 | factions | bot/features/community_feature.js |
| /fish | Nexus virtual economy: fish | none | 0 | economy | bot/commands/economy_cmds.js |
| /flip | Free simulation; no wagering or value | none | 0 | global | bot/commands/games_cmds.js |
| /form | Open a configured application form | name [type 3, required] | 0 | forms | bot/features/community_feature.js |
| /fox | Random fox picture | none | 0 | global | bot/commands/fun_color_cmds.js |
| /give | Nexus virtual economy: give | user [type 6, required]; amount [type 4, required, 1–100000000] | 0 | economy | bot/commands/economy_cmds.js |
| /giveaway | Start a free giveaway | prize [type 3, required]; minutes [type 4, required, 1–10080]; winners [type 4, required, 1–20] | 32 | giveaways | bot/features/messaging_events_feature.js |
| /help | Show Nexus commands | command [type 3, optional] | 0 | global | bot/commands/utility_cmds.js |
| /hunt | Nexus virtual economy: hunt | none | 0 | economy | bot/commands/economy_cmds.js |
| /inventory | Virtual shop: inventory | none | 0 | economy | bot/commands/shop_cmds.js |
| /joke | Community-safe joke | none | 0 | global | bot/commands/fun_color_cmds.js |
| /kick | Moderation: kick | user [type 6, required]; reason [type 3, required] | 2 | global | bot/commands/moderation_cmds.js |
| /leaderboard | XP leaderboard | none | 0 | levels | bot/commands/leveling_cmds.js |
| /level | View member XP | user [type 6, optional] | 0 | levels | bot/commands/leveling_cmds.js |
| /levels | XP leaderboard | none | 0 | levels | bot/commands/leveling_cmds.js |
| /lock | Lock current channel | reason [type 3, required] | 16 | global | bot/commands/moderation_cmds.js |
| /lovecalc | Fictional entertainment score | user [type 6, required] | 0 | love | bot/commands/utility_cmds.js |
| /meme | Original text meme | none | 0 | global | bot/commands/fun_color_cmds.js |
| /nexus | Nexus status and setup | status(); setup(); sync(); rescue-issue(); rescue-use(key [type 3, required]); appeal(case_id [type 4, required, 1–100000000], reason [type 3, required]); report(target [type 6, required], reason [type 3, required]) | 0 | global | bot/commands/platform_cmds.js |
| /panda | Random panda picture | none | 0 | global | bot/commands/fun_color_cmds.js |
| /pickteam | Shuffle participants into two teams | names [type 3, required] | 0 | global | bot/commands/utility_cmds.js |
| /ping | Check gateway latency | none | 0 | global | bot/commands/utility_cmds.js |
| /poll | Create a two-option community poll | question [type 3, required]; option1 [type 3, required]; option2 [type 3, required] | 8192 | polls | bot/features/community_feature.js |
| /privacy | Manage your personal Nexus data | preferences(); export(); delete() | 0 | global | bot/commands/platform_cmds.js |
| /purge | Delete up to 100 recent unpinned messages | count [type 4, required, 1–100]; reason [type 3, required] | 8192 | global | bot/commands/moderation_cmds.js |
| /rank | View member XP | user [type 6, optional] | 0 | levels | bot/commands/leveling_cmds.js |
| /rankcard | View member XP | user [type 6, optional] | 0 | levels | bot/commands/leveling_cmds.js |
| /remind | Set a private reminder | minutes [type 4, required, 1–43200]; message [type 3, required] | 0 | global | bot/features/community_feature.js |
| /removexp | Adjust member XP | user [type 6, required]; amount [type 4, required, 0–1000000] | 8 | levels | bot/commands/leveling_cmds.js |
| /resetxp | Adjust member XP | user [type 6, required] | 8 | levels | bot/commands/leveling_cmds.js |
| /richlist | Nexus virtual economy: richlist | none | 0 | economy | bot/commands/economy_cmds.js |
| /roast | A friendly fictional roast | user [type 6, optional] | 0 | global | bot/commands/fun_color_cmds.js |
| /rob | Nexus virtual economy: rob | user [type 6, required] | 0 | economy | bot/commands/economy_cmds.js |
| /rob-optin | Allow or block fictional robbery of your virtual points | allow [type 5, required] | 0 | economy | bot/commands/economy_cmds.js |
| /roleinfo | Role information | role [type 8, required] | 0 | global | bot/commands/utility_cmds.js |
| /roll | Roll a die | sides [type 4, optional, 2–1000000] | 0 | global | bot/commands/utility_cmds.js |
| /rps | Rock paper scissors against Nexus | choice [type 3, required] | 0 | global | bot/commands/games_cmds.js |
| /serverinfo | Server statistics | none | 0 | global | bot/commands/utility_cmds.js |
| /setlevel | Adjust member XP | user [type 6, required]; level [type 4, required, 0–1000000] | 8 | levels | bot/commands/leveling_cmds.js |
| /settings | View or modify selected Nexus settings | view(); set(cooldown [type 4, required, 0–3600]) | 8 | global | bot/commands/platform_cmds.js |
| /shop | Virtual shop: shop | none | 0 | economy | bot/commands/shop_cmds.js |
| /slots | Free simulation; no wagering or value | none | 0 | global | bot/commands/games_cmds.js |
| /slowmode | Set channel slowmode | seconds [type 4, required, 0–21600] | 16 | global | bot/commands/moderation_cmds.js |
| /softban | Moderation: softban | user [type 6, required]; reason [type 3, required] | 4 | global | bot/commands/moderation_cmds.js |
| /suggest | Post a community suggestion | idea [type 3, required] | 0 | suggestions | bot/features/community_feature.js |
| /tag | Run a server-defined tag | name [type 3, required]; args [type 3, optional] | 0 | tags | bot/features/messaging_events_feature.js |
| /td | Community-safe Truth or Dare | none | 0 | global | bot/commands/games_cmds.js |
| /temprole | Assign the configured temporary role | user [type 6, required]; reason [type 3, required] | 268435456 | temporary_roles | bot/features/community_feature.js |
| /ticket | Open a private support channel | none | 0 | tickets | bot/features/messaging_events_feature.js |
| /ticketclose | Archive your ticket by hiding it from the opener | none | 0 | tickets | bot/features/messaging_events_feature.js |
| /tictactoe | Play a persistent Tic-Tac-Toe match | user [type 6, required] | 0 | global | bot/commands/games_cmds.js |
| /timeout | Moderation: timeout | user [type 6, required]; seconds [type 4, required, 1–2419200]; reason [type 3, required] | 1099511627776 | global | bot/commands/moderation_cmds.js |
| /trivia | Trivia challenge | answer [type 3, optional] | 0 | global | bot/commands/games_cmds.js |
| /unban | Unban a user by ID | user_id [type 3, required]; reason [type 3, required] | 4 | global | bot/commands/moderation_cmds.js |
| /unlock | Restore Nexus channel lock | reason [type 3, required] | 16 | global | bot/commands/moderation_cmds.js |
| /unmute | Moderation: unmute | user [type 6, required]; reason [type 3, required] | 1099511627776 | global | bot/commands/moderation_cmds.js |
| /uptime | Runtime uptime | none | 0 | global | bot/commands/utility_cmds.js |
| /use | Virtual shop: use | item [type 3, required] | 0 | economy | bot/commands/shop_cmds.js |
| /userinfo | Inspect a member | user [type 6, optional] | 0 | global | bot/commands/utility_cmds.js |
| /verify | Request the configured verified role | none | 0 | verification | bot/features/raid_verify_feature.js |
| /wanted | Fictional wanted poster | user [type 6, optional] | 0 | global | bot/commands/fun_color_cmds.js |
| /warn | Moderation: warn | user [type 6, required]; reason [type 3, required] | 1099511627776 | global | bot/commands/moderation_cmds.js |
| /warnings | View active warnings | user [type 6, required] | 1099511627776 | global | bot/commands/moderation_cmds.js |
| /weekly | Nexus virtual economy: weekly | none | 0 | economy | bot/commands/economy_cmds.js |
| /withdraw | Nexus virtual economy: withdraw | amount [type 3, required] | 0 | economy | bot/commands/economy_cmds.js |
| /wordguess | Guess the word | guess [type 3, optional] | 0 | global | bot/commands/games_cmds.js |
| /work | Nexus virtual economy: work | none | 0 | economy | bot/commands/economy_cmds.js |
