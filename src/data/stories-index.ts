import { FIRST_STORIES } from "./stories";
import { STORIES_1 } from "./stories-1";
import { STORIES_2 } from "./stories-2";
import { STORIES_3 } from "./stories-3";
import { STORIES_4 } from "./stories-4";
import { STORIES_5 } from "./stories-5";
import { STORIES_6 } from "./stories-6";

export const STORIES = [...FIRST_STORIES, ...STORIES_1, ...STORIES_2, ...STORIES_3, ...STORIES_4, ...STORIES_5, ...STORIES_6];

export const STORY_TOPICS = [...new Set(STORIES.map((s) => s.topic ?? "Other"))];
