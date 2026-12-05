# Configuration

See INSTALLATION_GUIDE.md for environment variables. Set BOT_OWNER_IDS to comma-separated user snowflakes to enable global presence management. Configure Twitch provider only if used; YouTube uses public feeds. The dashboard validates revision and live guild resources on save. For multi-selects, Ctrl/Cmd click to select; missing resources are labeled and require correction. Settings are cached for at most five seconds and invalidated after save. Discord role IDs are retained for prior configs, and rules use guild-local resource IDs.

## Settings (`settings`)

Configure settings for this server.

| Field | Type | Default |
|---|---|---|
| Default slash command cooldown (seconds) (`commandCooldown`) | number [0–3600] | `3` |
| Enable slash commands (`slashEnabled`) | boolean | `true` |
| Enable basic text commands (`prefixEnabled`) | boolean | `false` |
| Text command prefix (`prefix`) | text | `"!"` |

## Custom Profile (`profile`)

Configure custom profile for this server.

| Field | Type | Default |
|---|---|---|
| Server nickname (`nickname`) | text | `""` |

## Join welcome (`join`)

Configure join welcome for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Destination channel (`channel`) | channel | `""` |
| Message (`message`) | message | `{"content":"Welcome {user.mention} to {server.name}!","embeds":[]}` |
| Ignore bots (`skipBots`) | boolean | `true` |

## Welcome Image (`welcome_image`)

Configure welcome image for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Channel (`channel`) | channel | `""` |
| Card title (`title`) | text | `"Welcome to {server.name}"` |
| Subtitle (`subtitle`) | text | `"{user.username}"` |
| Background HEX (`background`) | text | `"#102949"` |
| Text HEX (`foreground`) | text | `"#F0F6FF"` |
| Accent HEX (`accent`) | text | `"#378BFF"` |
| Card artwork (`template`) | select diagonal, orbit, minimal | `"diagonal"` |
| Show member avatar (`showAvatar`) | boolean | `true` |
| Avatar placement (`avatarPosition`) | select left, right | `"left"` |
| Font family (`font`) | select sans-serif, serif, monospace | `"sans-serif"` |

## Welcome DM (`welcome_dm`)

Configure welcome dm for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Message (`message`) | message | `{"content":"Welcome to {server.name}!","embeds":[]}` |
| Ignore bots (`skipBots`) | boolean | `true` |

## Leave (`leave`)

Configure leave for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Destination channel (`channel`) | channel | `""` |
| Message (`message`) | message | `{"content":"{user.username} has left {server.name}.","embeds":[]}` |
| Ignore bots (`skipBots`) | boolean | `true` |

## Ban announcements (`ban`)

Configure ban announcements for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Destination channel (`channel`) | channel | `""` |
| Message (`message`) | message | `{"content":"{user.username} was banned.","embeds":[]}` |
| Ignore bots (`skipBots`) | boolean | `true` |

## Boost announcements (`boost`)

Configure boost announcements for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Destination channel (`channel`) | channel | `""` |
| Message (`message`) | message | `{"content":"Thanks {user.mention} for boosting!","embeds":[]}` |
| Ignore bots (`skipBots`) | boolean | `true` |

## Auto Responders (`autoresponders`)

Configure auto responders for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Keyword (`keyword`) | text | `""` |
| Match type (`match`) | select contains, exact, starts, ends | `"contains"` |
| Case sensitive (`caseSensitive`) | boolean | `false` |
| Only in channel (`channel`) | channel | `""` |
| Per user cooldown (seconds) (`cooldown`) | number [0–3600] | `15` |
| Reply (`message`) | message | `{"content":"Hello {user.mention}!","embeds":[]}` |

## Auto Threads (`autothreads`)

Configure auto threads for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Source channel (`channel`) | channel | `""` |
| Thread name (`name`) | text | `"Discussion by {user.username}"` |
| Minimum characters (`minimum`) | number [0–2000] | `1` |

## Sticky Messages (`sticky`)

Configure sticky messages for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Channel (`channel`) | channel | `""` |
| Minimum seconds between posts (`interval`) | number [30–3600] | `60` |
| Sticky message (`message`) | message | `{"content":"Remember the server rules.","embeds":[]}` |

## Ticketing (`tickets`)

Configure ticketing for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Ticket category (`category`) | category | `""` |
| Support role (`supportRole`) | role | `""` |
| Maximum panel tickets per member (`maxOpen`) | number [1–10] | `1` |
| Auto-close inactive panel tickets (0 off) (`inactiveHours`) | number [0–720] | `0` |
| Ticket blacklist roles (`blacklistRoles`) | roles | `[]` |
| Panel ticket name template (`name`) | text | `"ticket-{user.username}"` |
| Opening message (`message`) | message | `{"content":"Welcome {user.mention}! Describe your request.","embeds":[]}` |

## Giveaways (`giveaways`)

Configure giveaways for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Required role (`requiredRole`) | role | `""` |
| Minimum account age in days (`minAccountAge`) | number [0–3650] | `0` |

## Server Calendar (`calendar`)

Configure server calendar for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |

## Forms (`forms`)

Configure forms for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Private review channel (`channel`) | channel | `""` |
| Reviewer role (`reviewRole`) | role | `""` |

## Polls (`polls`)

Configure polls for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |

## Suggestions (`suggestions`)

Configure suggestions for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Suggestion channel (`channel`) | channel | `""` |

## Actions (`actions`)

Configure actions for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Trigger (`trigger`) | select join, leave, boost | `"join"` |
| Destination channel (`channel`) | channel | `""` |
| Action message (`message`) | message | `{"content":"{user.username} triggered an automation.","embeds":[]}` |

## Tags (`tags`)

Configure tags for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |

## Response Rules (`automation_plus`)

Configure multiple bounded keyword, exact, starts, ends and wildcard responses. First matching rule responds.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |

## Context Menus (`context_menu`)

Configure context menus for this server.

| Field | Type | Default |
|---|---|---|
| Enable context menus (`enabled`) | boolean | `true` |
| User Profile (`profile`) | boolean | `true` |
| Save Bookmark (`bookmark`) | boolean | `true` |

## Custom Commands (`custom`)

Configure custom commands for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |

## Levels (`levels`)

Configure levels for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Minimum XP (`min`) | number [0–100] | `5` |
| Maximum XP (`max`) | number [0–100] | `15` |
| XP cooldown seconds (`cooldown`) | number [5–3600] | `60` |
| Minimum message length (`minimum`) | number [0–2000] | `3` |
| Level-up channel (`announce`) | channel | `""` |
| Reward role (`rewardRole`) | role | `""` |
| Reward level (`rewardLevel`) | number [1–1000] | `5` |
| Enable member XP rankings (`leaderboard`) | boolean | `false` |

## Temporary Voice (`temporary_voice`)

Configure temporary voice for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Join-to-create hub (`hub`) | voice | `""` |
| Category (`category`) | category | `""` |
| User limit (`limit`) | number [0–99] | `0` |
| Room name (`name`) | text | `"{user.username} room"` |

## Statistics Channels (`statistics_channels`)

Configure statistics channels for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Counter channel (`channel`) | voice | `""` |
| Channel name (`template`) | text | `"Members: {member.count}"` |

## Starboard (`starboard`)

Configure starboard for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Source channel (`source`) | channel | `""` |
| Destination channel (`channel`) | channel | `""` |
| Unicode emoji (`emoji`) | text | `"⭐"` |
| Custom server emoji (`customEmoji`) | emoji | `""` |
| Required stars (`threshold`) | number [1–1000] | `3` |

## Birthdays (`birthdays`)

Configure birthdays for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Birthday announcement channel (`channel`) | channel | `""` |
| Birthday message (`message`) | message | `{"content":"Happy birthday {user.mention}!","embeds":[]}` |

## Voice Text Linking (`voice_text`)

Configure voice text linking for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Voice channel (`voice`) | voice | `""` |
| Text category (`category`) | category | `""` |

## Temporary Roles (`temporary_roles`)

Configure temporary roles for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Temporary role (`role`) | role | `""` |
| Duration in minutes (`duration`) | number [1–43200] | `60` |

## Factions (`factions`)

Configure factions for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |

## Auto Roles (`auto_roles`)

Configure auto roles for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Join role (`role`) | role | `""` |
| Ignore bots (`skipBots`) | boolean | `true` |
| Additional human roles (`extraRoles`) | roles | `[]` |
| Bot-only role (`botRole`) | role | `""` |
| Delay human role assignment seconds (`delay`) | number [0–86400] | `0` |

## Reaction Roles (`reaction_roles`)

Configure reaction roles for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Message ID (`messageId`) | text | `""` |
| Channel (`channel`) | channel | `""` |
| Unicode reaction emoji (`emoji`) | text | `"✅"` |
| Custom server emoji (`customEmoji`) | emoji | `""` |
| Role (`role`) | role | `""` |

## Persistent Roles (`persistent_roles`)

Configure persistent roles for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Role to restore (`role`) | role | `""` |

## Auto Nicks (`auto_nicks`)

Configure auto nicks for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Nickname template (`format`) | text | `"{user.username}"` |

## Anti-Nuke & Quarantine (`anti_nuke`)

Configure anti-nuke & quarantine for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Security alert channel (`channel`) | channel | `""` |
| Admin actions per minute (`threshold`) | number [2–100] | `5` |
| Threshold response (`action`) | select alert, quarantine | `"alert"` |
| Quarantine role (`quarantineRole`) | role | `""` |
| Exempt trusted role (`trustedRole`) | role | `""` |

## Emergency Lockdown (`emergency`)

Owner-only emergency locks. Restores only the prior @everyone Send Messages setting; explicit role allows are not altered.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Text / announcement channels to lock (`channels`) | channels | `[]` |
| Lock selected channels on join wave (`autoRaid`) | boolean | `false` |

## Counting (`counting`)

Configure counting for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Counting channel (`channel`) | channel | `""` |
| Starting number (`start`) | number [0–1000000] | `1` |
| Require different consecutive users (`alternate`) | boolean | `true` |
| Reset on wrong number (`resetOnError`) | boolean | `false` |

## Anti-Raid & Lockdowns (`anti_raid`)

Configure anti-raid & lockdowns for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Minimum account age in days (`minAge`) | number [0–3650] | `7` |
| Check default avatars (`defaultAvatar`) | boolean | `false` |
| Join wave count (0 off) (`waveThreshold`) | number [0–100] | `8` |
| Join wave window seconds (`waveWindow`) | number [5–120] | `30` |
| Join wave response (`waveAction`) | select alert, timeout | `"alert"` |
| Action (`action`) | select alert, timeout, kick | `"alert"` |
| Alert channel (`channel`) | channel | `""` |

## Verification System (`verification`)

Configure verification system for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Verified role (`role`) | role | `""` |
| Require short arithmetic challenge (`challenge`) | boolean | `false` |
| Challenge instructions (`message`) | text | `"Solve the sum using /verify answer."` |

## Heat Automod & Filters (`automod`)

Configure heat automod & filters for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Blocked words (comma separated) (`blacklist`) | text | `""` |
| Maximum mentions (`maxMentions`) | number [0–100] | `5` |
| Maximum characters (`maxLength`) | number [1–2000] | `2000` |
| Block invite links (`blockInvites`) | boolean | `false` |
| Action (`action`) | select delete, timeout | `"delete"` |
| Timeout seconds (`timeout`) | number [1–2419200] | `60` |
| Log channel (`channel`) | channel | `""` |

## Permits, Rescue Key & Appeals (`permits`)

Configure permits, rescue key & appeals for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Member reports (`reportEnabled`) | boolean | `false` |
| Case appeals (`appealEnabled`) | boolean | `false` |
| Private staff notification channel (`channel`) | channel | `""` |

## Honeypot (`honeypot`)

Configure honeypot for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Trap channel (`channel`) | channel | `""` |
| Action (`action`) | select alert, timeout | `"alert"` |
| Log channel (`log`) | channel | `""` |

## Logs (`logs`)

Configure logs for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Log channel (`channel`) | channel | `""` |
| Member joins (`joins`) | boolean | `true` |
| Member leaves (`leaves`) | boolean | `true` |
| Message edits/deletes (`messages`) | boolean | `false` |
| Role changes (`roles`) | boolean | `false` |
| Channel changes (`channels`) | boolean | `false` |
| Voice changes (`voice`) | boolean | `false` |
| Nickname changes (`nicknames`) | boolean | `false` |
| Server settings changes (`server`) | boolean | `false` |
| Emoji changes (`emoji`) | boolean | `false` |
| Sticker changes (`stickers`) | boolean | `false` |
| Permission updates (`permissions`) | boolean | `false` |
| Exclude channels (`exemptChannels`) | channels | `[]` |
| Store event metadata days (0 off) (`retentionDays`) | number [0–180] | `30` |
| joins override channel (`joinsChannel`) | channel | `""` |
| leaves override channel (`leavesChannel`) | channel | `""` |
| messages override channel (`messagesChannel`) | channel | `""` |
| roles override channel (`rolesChannel`) | channel | `""` |
| channels override channel (`channelsChannel`) | channel | `""` |
| voice override channel (`voiceChannel`) | channel | `""` |
| nicknames override channel (`nicknamesChannel`) | channel | `""` |
| server override channel (`serverChannel`) | channel | `""` |
| emoji override channel (`emojiChannel`) | channel | `""` |
| stickers override channel (`stickersChannel`) | channel | `""` |
| permissions override channel (`permissionsChannel`) | channel | `""` |

## Auto Delete & Auto Purge (`auto_delete`)

Configure auto delete & auto purge for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Target channel (`channel`) | channel | `""` |
| Delete after seconds (`seconds`) | number [10–86400] | `60` |

## Slowmode (`slowmode`)

Configure slowmode for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Channel (`channel`) | channel | `""` |
| Slowmode seconds (`seconds`) | number [0–21600] | `5` |

## YouTube (`youtube`)

Configure youtube for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| YouTube channel ID (`creator`) | text | `""` |
| Notification channel (`channel`) | channel | `""` |
| Notification (`message`) | message | `{"content":"New video: {title} — {url}","embeds":[]}` |

## Twitch (`twitch`)

Configure twitch for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Twitch login (`creator`) | text | `""` |
| Notification channel (`channel`) | channel | `""` |
| Notification (`message`) | message | `{"content":"{creator.name} is live: {url}","embeds":[]}` |

## Custom Protection Rules (`custom_guard`)

Independent safe regex or text rules with per-rule action, timeout and exemptions.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Security log channel (`channel`) | channel | `""` |

## Adaptive Protection (`advanced_guard`)

Configure adaptive protection for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Security log (`channel`) | channel | `""` |
| Trusted roles (`exemptRoles`) | roles | `[]` |
| Exempt channels (`exemptChannels`) | channels | `[]` |
| Flood window seconds (`window`) | number [2–60] | `10` |
| Messages within window (0 off) (`flood`) | number [0–50] | `6` |
| Identical messages (0 off) (`duplicates`) | number [0–20] | `3` |
| Uppercase percentage (0 off) (`caps`) | number [0–100] | `80` |
| Maximum emoji (0 off) (`emoji`) | number [0–100] | `12` |
| Block all web links (`blockLinks`) | boolean | `false` |
| Blocked domains, comma separated (`blockedDomains`) | text | `""` |
| Response (`action`) | select delete, timeout, alert | `"delete"` |
| Timeout seconds (`timeout`) | number [1–2419200] | `60` |

## Punishment Policy (`mod_policy`)

Configure punishment policy for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Evidence retention days (0 off) (`evidenceDays`) | number [0–365] | `90` |
| Notify users privately (`dm`) | boolean | `true` |
| Punishment notification (`notice`) | message | `{"content":"Case {case_id}: {reason}","embeds":[]}` |
| Case log channel (`log`) | channel | `""` |
| Warnings before escalation (0 off) (`threshold`) | number [0–15] | `3` |
| Escalation timeout seconds (`timeout`) | number [1–2419200] | `600` |

## Progression Plus (`engagement_plus`)

Configure progression plus for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| XP excluded roles (`excludedRoles`) | roles | `[]` |
| XP excluded channels (`excludedChannels`) | channels | `[]` |
| Bonus XP roles (`bonusRoles`) | roles | `[]` |
| Bonus XP channels (`bonusChannels`) | channels | `[]` |
| Bonus XP percent (`multiplier`) | number [100–500] | `150` |
| XP per active voice minute (`voiceXP`) | number [0–100] | `2` |
| Track weekly and monthly XP rankings (`periodRankings`) | boolean | `false` |
| Enable additional level reward rules (`rewardRules`) | boolean | `false` |
| Stack reward roles (`stackRewards`) | boolean | `true` |
| Prestige eligibility level (0 off) (`prestigeLevel`) | number [0–1000] | `0` |
| Level-up announcement (`announcement`) | message | `{"content":"{user.username} reached level {level}!","embeds":[]}` |

## Social & Puzzles (`social`)

Configure social & puzzles for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `true` |
| Allowed text channels (empty means all) (`channels`) | channels | `[]` |
| Social cooldown seconds (`cooldown`) | number [0–3600] | `15` |
| Puzzle timeout minutes (`gameMinutes`) | number [1–30] | `5` |
| Allow reputation (`reputation`) | boolean | `true` |
| Require opt-in to friendly actions (`requireOptIn`) | boolean | `false` |
| Enable consent-based community bonds (`relationships`) | boolean | `false` |

## Mini-Games (`games`)

Configure mini-games for this server.

| Field | Type | Default |
|---|---|---|
| Enable games (`enabled`) | boolean | `true` |
| Enable free chance simulations (`chance`) | boolean | `false` |

## External Lookups (`utility_plus`)

External lookups are opt-in. No credentials required for public endpoints; provider limits apply.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Time zone clock (`timezone`) | boolean | `true` |
| Open-Meteo weather (`weather`) | boolean | `false` |
| English dictionary (`dictionary`) | boolean | `false` |
| GitHub public repository lookup (`github`) | boolean | `false` |
| Steam public app lookup (`steam`) | boolean | `false` |
| MyMemory translation (sends entered text externally) (`translate`) | boolean | `false` |

## LoveCalc (`love`)

Configure lovecalc for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |

## Master Settings & Currency (`economy`)

Configure master settings & currency for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Currency name (`currency`) | text | `"Nexus Coins"` |
| Starting wallet (`startingWallet`) | number [0–100000000] | `100` |
| Starting bank (`startingBank`) | number [0–100000000] | `0` |
| Bank capacity (`cap`) | number [0–100000000] | `1000000` |
| Wallet capacity (`walletCap`) | number [1–100000000] | `1000000` |
| Enable transfers (`transfers`) | boolean | `true` |
| Enable wealth rankings (`leaderboard`) | boolean | `false` |
| Enable opt-in fictional robbery (`robEnabled`) | boolean | `false` |
| Robbery maximum virtual points (`robMax`) | number [1–100000] | `50` |
| Robbery cooldown seconds (`robCooldown`) | number [60–86400] | `3600` |

## Earning, Risk & Cooldowns (`earning`)

Configure earning, risk & cooldowns for this server.

| Field | Type | Default |
|---|---|---|
| Fictional crime success percent (`crimeSuccess`) | number [0–100] | `50` |
| Maximum crime failure fine (`crimeFine`) | number [0–100000] | `20` |
| Enable work (`workEnabled`) | boolean | `true` |
| work minimum reward (`workMin`) | number [0–1000000] | `10` |
| work maximum reward (`workMax`) | number [0–1000000] | `100` |
| work cooldown seconds (`workCooldown`) | number [1–2592000] | `60` |
| Enable daily (`dailyEnabled`) | boolean | `true` |
| daily minimum reward (`dailyMin`) | number [0–1000000] | `10` |
| daily maximum reward (`dailyMax`) | number [0–1000000] | `100` |
| daily cooldown seconds (`dailyCooldown`) | number [1–2592000] | `86400` |
| Enable weekly (`weeklyEnabled`) | boolean | `true` |
| weekly minimum reward (`weeklyMin`) | number [0–1000000] | `10` |
| weekly maximum reward (`weeklyMax`) | number [0–1000000] | `100` |
| weekly cooldown seconds (`weeklyCooldown`) | number [1–2592000] | `604800` |
| Enable monthly (`monthlyEnabled`) | boolean | `true` |
| monthly minimum reward (`monthlyMin`) | number [0–1000000] | `10` |
| monthly maximum reward (`monthlyMax`) | number [0–1000000] | `100` |
| monthly cooldown seconds (`monthlyCooldown`) | number [1–2592000] | `2592000` |
| Enable crime (`crimeEnabled`) | boolean | `false` |
| crime minimum reward (`crimeMin`) | number [0–1000000] | `10` |
| crime maximum reward (`crimeMax`) | number [0–1000000] | `100` |
| crime cooldown seconds (`crimeCooldown`) | number [1–2592000] | `60` |
| Enable hunt (`huntEnabled`) | boolean | `true` |
| hunt minimum reward (`huntMin`) | number [0–1000000] | `10` |
| hunt maximum reward (`huntMax`) | number [0–1000000] | `100` |
| hunt cooldown seconds (`huntCooldown`) | number [1–2592000] | `60` |
| Enable fish (`fishEnabled`) | boolean | `true` |
| fish minimum reward (`fishMin`) | number [0–1000000] | `10` |
| fish maximum reward (`fishMax`) | number [0–1000000] | `100` |
| fish cooldown seconds (`fishCooldown`) | number [1–2592000] | `60` |
| Enable mine (`mineEnabled`) | boolean | `true` |
| mine minimum reward (`mineMin`) | number [0–1000000] | `10` |
| mine maximum reward (`mineMax`) | number [0–1000000] | `100` |
| mine cooldown seconds (`mineCooldown`) | number [1–2592000] | `60` |

## Economy Adventure (`adventure`)

Configure economy adventure for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Enable virtual item auctions (`auctions`) | boolean | `false` |
| Virtual pet adoption price (`petCost`) | number [0–100000000] | `100` |
| Pet food shop item ID (`petFood`) | text | `""` |
| Daily earning activities required (`questCount`) | number [1–100] | `3` |
| Daily quest reward (`questReward`) | number [0–1000000] | `100` |

## Shop & Role Picker Builder (`shop`)

Configure shop & role picker builder for this server.

| Field | Type | Default |
|---|---|---|
| Enabled (`enabled`) | boolean | `false` |
| Allow consensual collectible swaps (`trades`) | boolean | `false` |
