# Template variables

Every variable is replaced as literal text, with no code execution. Unknown and unavailable context resolves to empty text. The default renderer disables pings. Embed URL fields require a valid HTTP(S) URL after substitution. The builder inserts supported names, but not all variables are populated in every event. Presence has a separate, two-variable owner-only renderer.

| Variable | Description / availability |
|---|---|
| `{user}` | Display username |
| `{user.display_name}` | Global display name |
| `{user.created_at}` | Account creation ISO datetime |
| `{server.icon}` | Guild icon URL |
| `{server.member_count}` | Guild member count |
| `{user_count}` | Sum of guild member counts (not distinct users) |
| `{server_count}` | Connected guild count |
| `{case_id}` | Case number if explicitly supplied |
| `{balance}` | Balance if explicitly supplied by a caller |
| `{date}` | UTC date |
| `{time}` | UTC time |
| `{user.mention}` | Discord mention (no ping by default) |
| `{user.username}` | Discord username |
| `{user.tag}` | Context-specific user tag; populated only if handler supplies it |
| `{user.id}` | Discord user snowflake |
| `{user.avatar}` | Discord avatar URL |
| `{user.nick}` | Context-specific user nick; populated only if handler supplies it |
| `{user1}` | Context-specific user1; populated only if handler supplies it |
| `{user2}` | Context-specific user2; populated only if handler supplies it |
| `{percent}` | Context-specific percent; populated only if handler supplies it |
| `{server.name}` | Guild name |
| `{server.id}` | Guild ID |
| `{server.memberCount}` | Context-specific server memberCount; populated only if handler supplies it |
| `{member.count}` | Context-specific member count; populated only if handler supplies it |
| `{server.onlineCount}` | Context-specific server onlineCount; populated only if handler supplies it |
| `{server.boosts}` | Context-specific server boosts; populated only if handler supplies it |
| `{channel.mention}` | Context-specific channel mention; populated only if handler supplies it |
| `{channel.name}` | Context-specific channel name; populated only if handler supplies it |
| `{vc.name}` | Context-specific vc name; populated only if handler supplies it |
| `{role.name}` | Context-specific role name; populated only if handler supplies it |
| `{role.mention}` | Context-specific role mention; populated only if handler supplies it |
| `{role.duration}` | Context-specific role duration; populated only if handler supplies it |
| `{faction.name}` | Context-specific faction name; populated only if handler supplies it |
| `{color.role}` | Context-specific color role; populated only if handler supplies it |
| `{bot.name}` | Context-specific bot name; populated only if handler supplies it |
| `{bot.ping}` | Context-specific bot ping; populated only if handler supplies it |
| `{prefix}` | Context-specific prefix; populated only if handler supplies it |
| `{command.name}` | Context-specific command name; populated only if handler supplies it |
| `{args}` | Context-specific args; populated only if handler supplies it |
| `{trigger}` | Context-specific trigger; populated only if handler supplies it |
| `{keyword}` | Context-specific keyword; populated only if handler supplies it |
| `{response}` | Context-specific response; populated only if handler supplies it |
| `{tag.name}` | Context-specific tag name; populated only if handler supplies it |
| `{thread.name}` | Context-specific thread name; populated only if handler supplies it |
| `{embed.title}` | Context-specific embed title; populated only if handler supplies it |
| `{message.content}` | Context-specific message content; populated only if handler supplies it |
| `{before.content}` | Context-specific before content; populated only if handler supplies it |
| `{after.content}` | Context-specific after content; populated only if handler supplies it |
| `{author.tag}` | Context-specific author tag; populated only if handler supplies it |
| `{message.link}` | Context-specific message link; populated only if handler supplies it |
| `{count}` | Context-specific count; populated only if handler supplies it |
| `{case.id}` | Context-specific case id; populated only if handler supplies it |
| `{moderator.mention}` | Context-specific moderator mention; populated only if handler supplies it |
| `{moderator.tag}` | Context-specific moderator tag; populated only if handler supplies it |
| `{target.mention}` | Context-specific target mention; populated only if handler supplies it |
| `{reason}` | Context-specific reason; populated only if handler supplies it |
| `{duration}` | Context-specific duration; populated only if handler supplies it |
| `{warns.count}` | Context-specific warns count; populated only if handler supplies it |
| `{violation.type}` | Context-specific violation type; populated only if handler supplies it |
| `{honeypot.channel}` | Context-specific honeypot channel; populated only if handler supplies it |
| `{slowmode.delay}` | Context-specific slowmode delay; populated only if handler supplies it |
| `{wallet}` | Context-specific wallet; populated only if handler supplies it |
| `{bank}` | Context-specific bank; populated only if handler supplies it |
| `{currency}` | Context-specific currency; populated only if handler supplies it |
| `{amount}` | Context-specific amount; populated only if handler supplies it |
| `{fine}` | Context-specific fine; populated only if handler supplies it |
| `{cooldown}` | Context-specific cooldown; populated only if handler supplies it |
| `{level}` | Level when event supplies it |
| `{xp}` | XP when event supplies it |
| `{rank}` | Context-specific rank; populated only if handler supplies it |
| `{points}` | Context-specific points; populated only if handler supplies it |
| `{stars}` | Context-specific stars; populated only if handler supplies it |
| `{item.name}` | Context-specific item name; populated only if handler supplies it |
| `{item.price}` | Context-specific item price; populated only if handler supplies it |
| `{stock}` | Context-specific stock; populated only if handler supplies it |
| `{ticket.id}` | Context-specific ticket id; populated only if handler supplies it |
| `{ticket.number}` | Context-specific ticket number; populated only if handler supplies it |
| `{ticket.opener}` | Context-specific ticket opener; populated only if handler supplies it |
| `{prize}` | Context-specific prize; populated only if handler supplies it |
| `{winners}` | Context-specific winners; populated only if handler supplies it |
| `{ends_at}` | Context-specific ends_at; populated only if handler supplies it |
| `{form.answer}` | Context-specific form answer; populated only if handler supplies it |
| `{event.title}` | Context-specific event title; populated only if handler supplies it |
| `{event.time}` | Context-specific event time; populated only if handler supplies it |
| `{birthday.user}` | Context-specific birthday user; populated only if handler supplies it |
| `{game.winner}` | Context-specific game winner; populated only if handler supplies it |
| `{stat.value}` | Context-specific stat value; populated only if handler supplies it |
| `{platform}` | Context-specific platform; populated only if handler supplies it |
| `{creator.name}` | Context-specific creator name; populated only if handler supplies it |
| `{title}` | Context-specific title; populated only if handler supplies it |
| `{url}` | Context-specific url; populated only if handler supplies it |
| `{artist.name}` | Context-specific artist name; populated only if handler supplies it |

Example: Welcome {user.username} to {server.name}! Progress: {level} ({xp} XP).
