import {ticketPanelInteraction} from '../features/support_panels.js';
import {arcadeInteraction} from '../features/arcade.js';
import {puzzleInteraction} from '../features/legendary_games.js';
import {rolePanelInteraction} from '../features/role_panels.js';
import {communityInteraction} from '../features/community_feature.js';
import {gameButton,c4Button} from '../commands/games_cmds.js';
import {giveawayButton} from '../features/messaging_events_feature.js';
export async function component(i){if(/^nx:ticket(?:panel|answer):/.test(i.customId))return ticketPanelInteraction(i);if(i.customId.startsWith('nx:arc:'))return arcadeInteraction(i);if(/^nx:lg(?:answer)?:/.test(i.customId))return puzzleInteraction(i);if(i.customId.startsWith('nx:rolepanel:'))return rolePanelInteraction(i);if(i.customId.startsWith('nx:c4:'))return c4Button(i);if(i.customId.startsWith('nx:ttt:'))return gameButton(i);if(i.customId.startsWith('nx:giveaway:'))return giveawayButton(i);return communityInteraction(i)}
