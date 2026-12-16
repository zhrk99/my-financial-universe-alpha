import {validateState,emptyState} from './core.mjs';
export const STORE_KEY='mfu_v12_alpha';
export function load(){const raw=localStorage.getItem(STORE_KEY);if(!raw)return emptyState();const parsed=JSON.parse(raw);validateState(parsed);return parsed}
export function save(state){validateState(state);localStorage.setItem(STORE_KEY,JSON.stringify(state))}
export function exportJson(state){validateState(state);return JSON.stringify(state,null,2)}
export function importJson(raw){const state=JSON.parse(raw);validateState(state);return state}
