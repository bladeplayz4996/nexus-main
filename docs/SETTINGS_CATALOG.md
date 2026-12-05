> Historical V2 reference. For Legendary Edition, use the root Markdown files; concepts may still apply but counts/scope can differ.

# Implemented setting catalog

Shared storage: MongoDB configurations (guild_id + module) and revisions. API: GET/PUT /api/v1/guilds/:guildId/config/:module, current authorized admin/owner; config_service schema and revision. The UI derives each field directly from the registry. Config revision apply status is visible via operations. Verification: syntax/build & isolated DB config revision check; Discord consumer paths are not credential-tested.

| Module | UI label | Stable key | Type | Default | Bounds / choices | Runtime consumer |
|---|---|---|---|---|---|---|
| General / Settings | Default slash command cooldown (seconds) | settings.commandCooldown | number | 3 | 0–3600 | bot/index.js; platform_cmds.js |
| General / Settings | Enable slash commands | settings.slashEnabled | boolean | true | schema | bot/index.js; platform_cmds.js |
| General / Custom Profile | Server nickname | profile.nickname | text | "" | max 32 | operation_worker.js (nickname) |
| Messaging / Join welcome | Enabled | join.enabled | boolean | false | schema | messaging_events_feature.js / guildMemberAdd |
| Messaging / Join welcome | Destination channel | join.channel | channel | "" | schema | messaging_events_feature.js / guildMemberAdd |
| Messaging / Join welcome | Message | join.message | message | {"content":"Welcome {user.mention} to {server.name}!","embeds":[]} | schema | messaging_events_feature.js / guildMemberAdd |
| Messaging / Join welcome | Ignore bots | join.skipBots | boolean | true | schema | messaging_events_feature.js / guildMemberAdd |
| Messaging / Welcome Image | Enabled | welcome_image.enabled | boolean | false | schema | community_feature.js / guildMemberAdd |
| Messaging / Welcome Image | Channel | welcome_image.channel | channel | "" | schema | community_feature.js / guildMemberAdd |
| Messaging / Welcome Image | Card title | welcome_image.title | text | "Welcome to {server.name}" | max 100 | community_feature.js / guildMemberAdd |
| Messaging / Welcome Image | Subtitle | welcome_image.subtitle | text | "{user.username}" | max 150 | community_feature.js / guildMemberAdd |
| Messaging / Welcome Image | Background HEX | welcome_image.background | text | "#102949" | max 7 | community_feature.js / guildMemberAdd |
| Messaging / Welcome Image | Text HEX | welcome_image.foreground | text | "#F0F6FF" | max 7 | community_feature.js / guildMemberAdd |
| Messaging / Welcome DM | Enabled | welcome_dm.enabled | boolean | false | schema | messaging_events_feature.js / guildMemberAdd |
| Messaging / Welcome DM | Message | welcome_dm.message | message | {"content":"Welcome to {server.name}!","embeds":[]} | schema | messaging_events_feature.js / guildMemberAdd |
| Messaging / Welcome DM | Ignore bots | welcome_dm.skipBots | boolean | true | schema | messaging_events_feature.js / guildMemberAdd |
| Messaging / Leave | Enabled | leave.enabled | boolean | false | schema | messaging_events_feature.js / guildMemberRemove |
| Messaging / Leave | Destination channel | leave.channel | channel | "" | schema | messaging_events_feature.js / guildMemberRemove |
| Messaging / Leave | Message | leave.message | message | {"content":"{user.username} has left {server.name}.","embeds":[]} | schema | messaging_events_feature.js / guildMemberRemove |
| Messaging / Leave | Ignore bots | leave.skipBots | boolean | true | schema | messaging_events_feature.js / guildMemberRemove |
| Messaging / Ban announcements | Enabled | ban.enabled | boolean | false | schema | messaging_events_feature.js / guildBanAdd |
| Messaging / Ban announcements | Destination channel | ban.channel | channel | "" | schema | messaging_events_feature.js / guildBanAdd |
| Messaging / Ban announcements | Message | ban.message | message | {"content":"{user.username} was banned.","embeds":[]} | schema | messaging_events_feature.js / guildBanAdd |
| Messaging / Ban announcements | Ignore bots | ban.skipBots | boolean | true | schema | messaging_events_feature.js / guildBanAdd |
| Messaging / Boost announcements | Enabled | boost.enabled | boolean | false | schema | messaging_events_feature.js / guildMemberUpdate |
| Messaging / Boost announcements | Destination channel | boost.channel | channel | "" | schema | messaging_events_feature.js / guildMemberUpdate |
| Messaging / Boost announcements | Message | boost.message | message | {"content":"Thanks {user.mention} for boosting!","embeds":[]} | schema | messaging_events_feature.js / guildMemberUpdate |
| Messaging / Boost announcements | Ignore bots | boost.skipBots | boolean | true | schema | messaging_events_feature.js / guildMemberUpdate |
| Messaging / Auto Responders | Enabled | autoresponders.enabled | boolean | false | schema | messaging_events_feature.js / messaging |
| Messaging / Auto Responders | Keyword | autoresponders.keyword | text | "" | max 200 | messaging_events_feature.js / messaging |
| Messaging / Auto Responders | Match type | autoresponders.match | select | "contains" | contains, exact, starts, ends | messaging_events_feature.js / messaging |
| Messaging / Auto Responders | Case sensitive | autoresponders.caseSensitive | boolean | false | schema | messaging_events_feature.js / messaging |
| Messaging / Auto Responders | Only in channel | autoresponders.channel | channel | "" | schema | messaging_events_feature.js / messaging |
| Messaging / Auto Responders | Per user cooldown (seconds) | autoresponders.cooldown | number | 15 | 0–3600 | messaging_events_feature.js / messaging |
| Messaging / Auto Responders | Reply | autoresponders.message | message | {"content":"Hello {user.mention}!","embeds":[]} | schema | messaging_events_feature.js / messaging |
| Messaging / Auto Threads | Enabled | autothreads.enabled | boolean | false | schema | messaging_events_feature.js / messaging |
| Messaging / Auto Threads | Source channel | autothreads.channel | channel | "" | schema | messaging_events_feature.js / messaging |
| Messaging / Auto Threads | Thread name | autothreads.name | text | "Discussion by {user.username}" | max 100 | messaging_events_feature.js / messaging |
| Messaging / Auto Threads | Minimum characters | autothreads.minimum | number | 1 | 0–2000 | messaging_events_feature.js / messaging |
| Messaging / Sticky Messages | Enabled | sticky.enabled | boolean | false | schema | messaging_events_feature.js / messaging |
| Messaging / Sticky Messages | Channel | sticky.channel | channel | "" | schema | messaging_events_feature.js / messaging |
| Messaging / Sticky Messages | Minimum seconds between posts | sticky.interval | number | 60 | 30–3600 | messaging_events_feature.js / messaging |
| Messaging / Sticky Messages | Sticky message | sticky.message | message | {"content":"Remember the server rules.","embeds":[]} | schema | messaging_events_feature.js / messaging |
| Messaging / Ticketing | Enabled | tickets.enabled | boolean | false | schema | messaging_events_feature.js / ticket & ticketclose |
| Messaging / Ticketing | Ticket category | tickets.category | category | "" | schema | messaging_events_feature.js / ticket & ticketclose |
| Messaging / Ticketing | Support role | tickets.supportRole | role | "" | schema | messaging_events_feature.js / ticket & ticketclose |
| Messaging / Ticketing | Opening message | tickets.message | message | {"content":"Welcome {user.mention}! Describe your request.","embeds":[]} | schema | messaging_events_feature.js / ticket & ticketclose |
| Messaging / Giveaways | Enabled | giveaways.enabled | boolean | false | schema | messaging_events_feature.js / giveaway |
| Messaging / Server Calendar | Enabled | calendar.enabled | boolean | false | schema | collection schedules + operation_worker.js |
| Messaging / Forms | Enabled | forms.enabled | boolean | false | schema | community_feature.js / form & modal |
| Messaging / Forms | Private review channel | forms.channel | channel | "" | schema | community_feature.js / form & modal |
| Messaging / Forms | Reviewer role | forms.reviewRole | role | "" | schema | community_feature.js / form & modal |
| Messaging / Polls | Enabled | polls.enabled | boolean | false | schema | community_feature.js / poll & button |
| Messaging / Suggestions | Enabled | suggestions.enabled | boolean | false | schema | community_feature.js / suggest |
| Messaging / Suggestions | Suggestion channel | suggestions.channel | channel | "" | schema | community_feature.js / suggest |
| Messaging / Actions | Enabled | actions.enabled | boolean | false | schema | community_feature.js / eventAction |
| Messaging / Actions | Trigger | actions.trigger | select | "join" | join, leave, boost | community_feature.js / eventAction |
| Messaging / Actions | Destination channel | actions.channel | channel | "" | schema | community_feature.js / eventAction |
| Messaging / Actions | Action message | actions.message | message | {"content":"{user.username} triggered an automation.","embeds":[]} | schema | community_feature.js / eventAction |
| Messaging / Tags | Enabled | tags.enabled | boolean | false | schema | messaging_events_feature.js / tag |
| Commands / Custom Commands | Enabled | custom.enabled | boolean | false | schema | messaging_events_feature.js / custom |
| Server Engagement / Levels | Enabled | levels.enabled | boolean | false | schema | roles_engagement_feature.js; leveling_cmds.js |
| Server Engagement / Levels | Minimum XP | levels.min | number | 5 | 0–100 | roles_engagement_feature.js; leveling_cmds.js |
| Server Engagement / Levels | Maximum XP | levels.max | number | 15 | 0–100 | roles_engagement_feature.js; leveling_cmds.js |
| Server Engagement / Levels | XP cooldown seconds | levels.cooldown | number | 60 | 5–3600 | roles_engagement_feature.js; leveling_cmds.js |
| Server Engagement / Levels | Minimum message length | levels.minimum | number | 3 | 0–2000 | roles_engagement_feature.js; leveling_cmds.js |
| Server Engagement / Levels | Level-up channel | levels.announce | channel | "" | schema | roles_engagement_feature.js; leveling_cmds.js |
| Server Engagement / Levels | Reward role | levels.rewardRole | role | "" | schema | roles_engagement_feature.js; leveling_cmds.js |
| Server Engagement / Levels | Reward level | levels.rewardLevel | number | 5 | 1–1000 | roles_engagement_feature.js; leveling_cmds.js |
| Server Engagement / Levels | Enable member XP rankings | levels.leaderboard | boolean | false | schema | roles_engagement_feature.js; leveling_cmds.js |
| Server Engagement / Temporary Voice | Enabled | temporary_voice.enabled | boolean | false | schema | roles_engagement_feature.js / voice |
| Server Engagement / Temporary Voice | Join-to-create hub | temporary_voice.hub | voice | "" | schema | roles_engagement_feature.js / voice |
| Server Engagement / Temporary Voice | Category | temporary_voice.category | category | "" | schema | roles_engagement_feature.js / voice |
| Server Engagement / Temporary Voice | User limit | temporary_voice.limit | number | 0 | 0–99 | roles_engagement_feature.js / voice |
| Server Engagement / Temporary Voice | Room name | temporary_voice.name | text | "{user.username} room" | max 100 | roles_engagement_feature.js / voice |
| Server Engagement / Statistics Channels | Enabled | statistics_channels.enabled | boolean | false | schema | roles_engagement_feature.js / counter |
| Server Engagement / Statistics Channels | Counter channel | statistics_channels.channel | voice | "" | schema | roles_engagement_feature.js / counter |
| Server Engagement / Statistics Channels | Channel name | statistics_channels.template | text | "Members: {member.count}" | max 100 | roles_engagement_feature.js / counter |
| Server Engagement / Starboard | Enabled | starboard.enabled | boolean | false | schema | roles_engagement_feature.js / reaction |
| Server Engagement / Starboard | Source channel | starboard.source | channel | "" | schema | roles_engagement_feature.js / reaction |
| Server Engagement / Starboard | Destination channel | starboard.channel | channel | "" | schema | roles_engagement_feature.js / reaction |
| Server Engagement / Starboard | Emoji | starboard.emoji | text | "⭐" | max 100 | roles_engagement_feature.js / reaction |
| Server Engagement / Starboard | Required stars | starboard.threshold | number | 3 | 1–1000 | roles_engagement_feature.js / reaction |
| Server Engagement / Birthdays | Enabled | birthdays.enabled | boolean | false | schema | bot/index.js / periodic job |
| Server Engagement / Birthdays | Birthday announcement channel | birthdays.channel | channel | "" | schema | bot/index.js / periodic job |
| Server Engagement / Birthdays | Birthday message | birthdays.message | message | {"content":"Happy birthday {user.mention}!","embeds":[]} | schema | bot/index.js / periodic job |
| Server Engagement / Voice Text Linking | Enabled | voice_text.enabled | boolean | false | schema | community_feature.js / voiceText |
| Server Engagement / Voice Text Linking | Voice channel | voice_text.voice | voice | "" | schema | community_feature.js / voiceText |
| Server Engagement / Voice Text Linking | Text category | voice_text.category | category | "" | schema | community_feature.js / voiceText |
| Roles / Temporary Roles | Enabled | temporary_roles.enabled | boolean | false | schema | community_feature.js / temprole; worker |
| Roles / Temporary Roles | Temporary role | temporary_roles.role | role | "" | schema | community_feature.js / temprole; worker |
| Roles / Temporary Roles | Duration in minutes | temporary_roles.duration | number | 60 | 1–43200 | community_feature.js / temprole; worker |
| Roles / Factions | Enabled | factions.enabled | boolean | false | schema | community_feature.js / faction |
| Roles / Auto Roles | Enabled | auto_roles.enabled | boolean | false | schema | roles_engagement_feature.js / joinRoles |
| Roles / Auto Roles | Join role | auto_roles.role | role | "" | schema | roles_engagement_feature.js / joinRoles |
| Roles / Auto Roles | Ignore bots | auto_roles.skipBots | boolean | true | schema | roles_engagement_feature.js / joinRoles |
| Roles / Reaction Roles | Enabled | reaction_roles.enabled | boolean | false | schema | roles_engagement_feature.js / reaction |
| Roles / Reaction Roles | Message ID | reaction_roles.messageId | text | "" | max 22 | roles_engagement_feature.js / reaction |
| Roles / Reaction Roles | Channel | reaction_roles.channel | channel | "" | schema | roles_engagement_feature.js / reaction |
| Roles / Reaction Roles | Reaction emoji | reaction_roles.emoji | text | "✅" | max 100 | roles_engagement_feature.js / reaction |
| Roles / Reaction Roles | Role | reaction_roles.role | role | "" | schema | roles_engagement_feature.js / reaction |
| Roles / Persistent Roles | Enabled | persistent_roles.enabled | boolean | false | schema | roles_engagement_feature.js / joinRoles & leaveRoles |
| Roles / Persistent Roles | Role to restore | persistent_roles.role | role | "" | schema | roles_engagement_feature.js / joinRoles & leaveRoles |
| Moderation / Auto Nicks | Enabled | auto_nicks.enabled | boolean | false | schema | raid_verify_feature.js / joinGate |
| Moderation / Auto Nicks | Nickname template | auto_nicks.format | text | "{user.username}" | max 100 | raid_verify_feature.js / joinGate |
| Moderation / Anti-Nuke & Quarantine | Enabled | anti_nuke.enabled | boolean | false | schema | security_nuke_feature.js / auditEntry |
| Moderation / Anti-Nuke & Quarantine | Security alert channel | anti_nuke.channel | channel | "" | schema | security_nuke_feature.js / auditEntry |
| Moderation / Anti-Nuke & Quarantine | Admin actions per minute | anti_nuke.threshold | number | 5 | 2–100 | security_nuke_feature.js / auditEntry |
| Moderation / Anti-Raid & Lockdowns | Enabled | anti_raid.enabled | boolean | false | schema | raid_verify_feature.js / joinGate |
| Moderation / Anti-Raid & Lockdowns | Minimum account age in days | anti_raid.minAge | number | 7 | 0–3650 | raid_verify_feature.js / joinGate |
| Moderation / Anti-Raid & Lockdowns | Check default avatars | anti_raid.defaultAvatar | boolean | false | schema | raid_verify_feature.js / joinGate |
| Moderation / Anti-Raid & Lockdowns | Action | anti_raid.action | select | "alert" | alert, timeout, kick | raid_verify_feature.js / joinGate |
| Moderation / Anti-Raid & Lockdowns | Alert channel | anti_raid.channel | channel | "" | schema | raid_verify_feature.js / joinGate |
| Moderation / Verification System | Enabled | verification.enabled | boolean | false | schema | raid_verify_feature.js / verify |
| Moderation / Verification System | Verified role | verification.role | role | "" | schema | raid_verify_feature.js / verify |
| Moderation / Heat Automod & Filters | Enabled | automod.enabled | boolean | false | schema | automod_logs_feature.js / automod |
| Moderation / Heat Automod & Filters | Blocked words (comma separated) | automod.blacklist | text | "" | max 1000 | automod_logs_feature.js / automod |
| Moderation / Heat Automod & Filters | Maximum mentions | automod.maxMentions | number | 5 | 0–100 | automod_logs_feature.js / automod |
| Moderation / Heat Automod & Filters | Maximum characters | automod.maxLength | number | 2000 | 1–2000 | automod_logs_feature.js / automod |
| Moderation / Heat Automod & Filters | Block invite links | automod.blockInvites | boolean | false | schema | automod_logs_feature.js / automod |
| Moderation / Heat Automod & Filters | Action | automod.action | select | "delete" | delete, timeout | automod_logs_feature.js / automod |
| Moderation / Heat Automod & Filters | Timeout seconds | automod.timeout | number | 60 | 1–2419200 | automod_logs_feature.js / automod |
| Moderation / Heat Automod & Filters | Log channel | automod.channel | channel | "" | schema | automod_logs_feature.js / automod |
| Moderation / Honeypot | Enabled | honeypot.enabled | boolean | false | schema | bot/index.js / messageCreate |
| Moderation / Honeypot | Trap channel | honeypot.channel | channel | "" | schema | bot/index.js / messageCreate |
| Moderation / Honeypot | Action | honeypot.action | select | "alert" | alert, timeout | bot/index.js / messageCreate |
| Moderation / Honeypot | Log channel | honeypot.log | channel | "" | schema | bot/index.js / messageCreate |
| Moderation / Logs | Enabled | logs.enabled | boolean | false | schema | automod_logs_feature.js / logEvent |
| Moderation / Logs | Log channel | logs.channel | channel | "" | schema | automod_logs_feature.js / logEvent |
| Moderation / Logs | Member joins | logs.joins | boolean | true | schema | automod_logs_feature.js / logEvent |
| Moderation / Logs | Member leaves | logs.leaves | boolean | true | schema | automod_logs_feature.js / logEvent |
| Moderation / Logs | Message edits/deletes | logs.messages | boolean | false | schema | automod_logs_feature.js / logEvent |
| Moderation / Logs | Role changes | logs.roles | boolean | false | schema | automod_logs_feature.js / logEvent |
| Moderation / Logs | Channel changes | logs.channels | boolean | false | schema | automod_logs_feature.js / logEvent |
| Moderation / Logs | Voice changes | logs.voice | boolean | false | schema | automod_logs_feature.js / logEvent |
| Moderation / Auto Delete & Auto Purge | Enabled | auto_delete.enabled | boolean | false | schema | messaging_events_feature.js / operation_worker.js |
| Moderation / Auto Delete & Auto Purge | Target channel | auto_delete.channel | channel | "" | schema | messaging_events_feature.js / operation_worker.js |
| Moderation / Auto Delete & Auto Purge | Delete after seconds | auto_delete.seconds | number | 60 | 10–86400 | messaging_events_feature.js / operation_worker.js |
| Moderation / Slowmode | Enabled | slowmode.enabled | boolean | false | schema | operation_worker.js |
| Moderation / Slowmode | Channel | slowmode.channel | channel | "" | schema | operation_worker.js |
| Moderation / Slowmode | Slowmode seconds | slowmode.seconds | number | 5 | 0–21600 | operation_worker.js |
| Social Feeds / YouTube | Enabled | youtube.enabled | boolean | false | schema | social_feeds_feature.js / feed |
| Social Feeds / YouTube | YouTube channel ID | youtube.creator | text | "" | max 40 | social_feeds_feature.js / feed |
| Social Feeds / YouTube | Notification channel | youtube.channel | channel | "" | schema | social_feeds_feature.js / feed |
| Social Feeds / YouTube | Notification | youtube.message | message | {"content":"New video: {title} — {url}","embeds":[]} | schema | social_feeds_feature.js / feed |
| Social Feeds / Twitch | Enabled | twitch.enabled | boolean | false | schema | social_feeds_feature.js / feed |
| Social Feeds / Twitch | Twitch login | twitch.creator | text | "" | max 40 | social_feeds_feature.js / feed |
| Social Feeds / Twitch | Notification channel | twitch.channel | channel | "" | schema | social_feeds_feature.js / feed |
| Social Feeds / Twitch | Notification | twitch.message | message | {"content":"{creator.name} is live: {url}","embeds":[]} | schema | social_feeds_feature.js / feed |
| Utilities / Mini-Games | Enable games | games.enabled | boolean | true | schema | bot/index.js / interactionCreate |
| Utilities / Mini-Games | Enable free chance simulations | games.chance | boolean | false | schema | bot/index.js / interactionCreate |
| Utilities / LoveCalc | Enabled | love.enabled | boolean | false | schema | utility_cmds.js / lovecalc |
| Economy Engine / Master Settings & Currency | Enabled | economy.enabled | boolean | false | schema | economy_shop_feature.js / economy |
| Economy Engine / Master Settings & Currency | Currency name | economy.currency | text | "Nexus Coins" | max 32 | economy_shop_feature.js / economy |
| Economy Engine / Master Settings & Currency | Starting wallet | economy.startingWallet | number | 100 | 0–100000000 | economy_shop_feature.js / economy |
| Economy Engine / Master Settings & Currency | Starting bank | economy.startingBank | number | 0 | 0–100000000 | economy_shop_feature.js / economy |
| Economy Engine / Master Settings & Currency | Bank capacity | economy.cap | number | 1000000 | 0–100000000 | economy_shop_feature.js / economy |
| Economy Engine / Master Settings & Currency | Wallet capacity | economy.walletCap | number | 1000000 | 1–100000000 | economy_shop_feature.js / economy |
| Economy Engine / Master Settings & Currency | Enable transfers | economy.transfers | boolean | true | schema | economy_shop_feature.js / economy |
| Economy Engine / Master Settings & Currency | Enable wealth rankings | economy.leaderboard | boolean | false | schema | economy_shop_feature.js / economy |
| Economy Engine / Master Settings & Currency | Enable opt-in fictional robbery | economy.robEnabled | boolean | false | schema | economy_shop_feature.js / economy |
| Economy Engine / Master Settings & Currency | Robbery maximum virtual points | economy.robMax | number | 50 | 1–100000 | economy_shop_feature.js / economy |
| Economy Engine / Master Settings & Currency | Robbery cooldown seconds | economy.robCooldown | number | 3600 | 60–86400 | economy_shop_feature.js / economy |
| Economy Engine / Earning, Risk & Cooldowns | Fictional crime success percent | earning.crimeSuccess | number | 50 | 0–100 | economy_shop_feature.js / earning |
| Economy Engine / Earning, Risk & Cooldowns | Maximum crime failure fine | earning.crimeFine | number | 20 | 0–100000 | economy_shop_feature.js / earning |
| Economy Engine / Earning, Risk & Cooldowns | Enable work | earning.workEnabled | boolean | true | schema | economy_shop_feature.js / earning |
| Economy Engine / Earning, Risk & Cooldowns | work minimum reward | earning.workMin | number | 10 | 0–1000000 | economy_shop_feature.js / earning |
| Economy Engine / Earning, Risk & Cooldowns | work maximum reward | earning.workMax | number | 100 | 0–1000000 | economy_shop_feature.js / earning |
| Economy Engine / Earning, Risk & Cooldowns | work cooldown seconds | earning.workCooldown | number | 60 | 1–604800 | economy_shop_feature.js / earning |
| Economy Engine / Earning, Risk & Cooldowns | Enable daily | earning.dailyEnabled | boolean | true | schema | economy_shop_feature.js / earning |
| Economy Engine / Earning, Risk & Cooldowns | daily minimum reward | earning.dailyMin | number | 10 | 0–1000000 | economy_shop_feature.js / earning |
| Economy Engine / Earning, Risk & Cooldowns | daily maximum reward | earning.dailyMax | number | 100 | 0–1000000 | economy_shop_feature.js / earning |
| Economy Engine / Earning, Risk & Cooldowns | daily cooldown seconds | earning.dailyCooldown | number | 86400 | 1–604800 | economy_shop_feature.js / earning |
| Economy Engine / Earning, Risk & Cooldowns | Enable weekly | earning.weeklyEnabled | boolean | true | schema | economy_shop_feature.js / earning |
| Economy Engine / Earning, Risk & Cooldowns | weekly minimum reward | earning.weeklyMin | number | 10 | 0–1000000 | economy_shop_feature.js / earning |
| Economy Engine / Earning, Risk & Cooldowns | weekly maximum reward | earning.weeklyMax | number | 100 | 0–1000000 | economy_shop_feature.js / earning |
| Economy Engine / Earning, Risk & Cooldowns | weekly cooldown seconds | earning.weeklyCooldown | number | 604800 | 1–604800 | economy_shop_feature.js / earning |
| Economy Engine / Earning, Risk & Cooldowns | Enable crime | earning.crimeEnabled | boolean | false | schema | economy_shop_feature.js / earning |
| Economy Engine / Earning, Risk & Cooldowns | crime minimum reward | earning.crimeMin | number | 10 | 0–1000000 | economy_shop_feature.js / earning |
| Economy Engine / Earning, Risk & Cooldowns | crime maximum reward | earning.crimeMax | number | 100 | 0–1000000 | economy_shop_feature.js / earning |
| Economy Engine / Earning, Risk & Cooldowns | crime cooldown seconds | earning.crimeCooldown | number | 60 | 1–604800 | economy_shop_feature.js / earning |
| Economy Engine / Earning, Risk & Cooldowns | Enable hunt | earning.huntEnabled | boolean | true | schema | economy_shop_feature.js / earning |
| Economy Engine / Earning, Risk & Cooldowns | hunt minimum reward | earning.huntMin | number | 10 | 0–1000000 | economy_shop_feature.js / earning |
| Economy Engine / Earning, Risk & Cooldowns | hunt maximum reward | earning.huntMax | number | 100 | 0–1000000 | economy_shop_feature.js / earning |
| Economy Engine / Earning, Risk & Cooldowns | hunt cooldown seconds | earning.huntCooldown | number | 60 | 1–604800 | economy_shop_feature.js / earning |
| Economy Engine / Earning, Risk & Cooldowns | Enable fish | earning.fishEnabled | boolean | true | schema | economy_shop_feature.js / earning |
| Economy Engine / Earning, Risk & Cooldowns | fish minimum reward | earning.fishMin | number | 10 | 0–1000000 | economy_shop_feature.js / earning |
| Economy Engine / Earning, Risk & Cooldowns | fish maximum reward | earning.fishMax | number | 100 | 0–1000000 | economy_shop_feature.js / earning |
| Economy Engine / Earning, Risk & Cooldowns | fish cooldown seconds | earning.fishCooldown | number | 60 | 1–604800 | economy_shop_feature.js / earning |
| Economy Engine / Shop & Role Picker Builder | Enabled | shop.enabled | boolean | false | schema | economy_shop_feature.js / shop & buy |
| Moderation / Anti-Nuke & Quarantine | Threshold response | anti_nuke.action | select | "alert" | alert, quarantine | security_nuke_feature.js |
| Moderation / Anti-Nuke & Quarantine | Quarantine role | anti_nuke.quarantineRole | role | "" | schema | security_nuke_feature.js |
| Moderation / Anti-Nuke & Quarantine | Exempt trusted role | anti_nuke.trustedRole | role | "" | schema | security_nuke_feature.js |
| Moderation / Permits, Rescue Key & Appeals | Enabled | permits.enabled | boolean | false | schema | recovery_appeals.js |
| Moderation / Permits, Rescue Key & Appeals | Member reports | permits.reportEnabled | boolean | false | schema | recovery_appeals.js |
| Moderation / Permits, Rescue Key & Appeals | Case appeals | permits.appealEnabled | boolean | false | schema | recovery_appeals.js |
| Moderation / Permits, Rescue Key & Appeals | Private staff notification channel | permits.channel | channel | "" | schema | recovery_appeals.js |

## Variable registry

- `{user.mention}`
- `{user.username}`
- `{user.tag}`
- `{user.id}`
- `{user.avatar}`
- `{user.nick}`
- `{user1}`
- `{user2}`
- `{percent}`
- `{server.name}`
- `{server.id}`
- `{server.memberCount}`
- `{member.count}`
- `{server.onlineCount}`
- `{server.boosts}`
- `{channel.mention}`
- `{channel.name}`
- `{vc.name}`
- `{role.name}`
- `{role.mention}`
- `{role.duration}`
- `{faction.name}`
- `{color.role}`
- `{bot.name}`
- `{bot.ping}`
- `{prefix}`
- `{command.name}`
- `{args}`
- `{trigger}`
- `{keyword}`
- `{response}`
- `{tag.name}`
- `{thread.name}`
- `{embed.title}`
- `{message.content}`
- `{before.content}`
- `{after.content}`
- `{author.tag}`
- `{message.link}`
- `{count}`
- `{case.id}`
- `{moderator.mention}`
- `{moderator.tag}`
- `{target.mention}`
- `{reason}`
- `{duration}`
- `{warns.count}`
- `{violation.type}`
- `{honeypot.channel}`
- `{slowmode.delay}`
- `{wallet}`
- `{bank}`
- `{currency}`
- `{amount}`
- `{fine}`
- `{cooldown}`
- `{level}`
- `{xp}`
- `{rank}`
- `{points}`
- `{stars}`
- `{item.name}`
- `{item.price}`
- `{stock}`
- `{ticket.id}`
- `{ticket.number}`
- `{ticket.opener}`
- `{prize}`
- `{winners}`
- `{ends_at}`
- `{form.answer}`
- `{event.title}`
- `{event.time}`
- `{birthday.user}`
- `{game.winner}`
- `{stat.value}`
- `{platform}`
- `{creator.name}`
- `{title}`
- `{url}`
- `{artist.name}`

Unavailable variables render empty by design; see variable_parser.js for actual event context. The complete expanded catalog is not yet implemented.
