export type Rating = 'again' | 'hard' | 'good' | 'easy';
export interface UserProfile { current:number; target:number; exam:string; minutes:number; module:'academic'|'general'; newLimit:number }
export interface Word { id:string; category:string; en:string; ru:string; example:string; theme?:string; ipa?:string; pos?:string; definition?:string; collocations?:string[]; audio?:string }
export interface Deck { id:string; title:string; description:string }
export interface ReviewState { introduced:boolean; repetitions:number; lapses:number; interval:number; due:number; lastReviewed?:number; starred?:boolean }
export interface Question { id:string; prompt:string; options?:string[]; answers:string[]; explanation:string }
export interface Task { id:string; title:string; section:string; prompt?:string; questions?:Question[]; source:string }
export interface Draft { text?:string; answers?:Record<string,string>; checked?:boolean[]; remaining?:number; deadline?:number|null; updated?:number; completed?:boolean }
export interface Attempt { id:string; taskId:string; section:string; title:string; at:number; correct?:number; total?:number; text?:string; words?:number; note?:string }
export interface PrepState { version:number; profile:UserProfile|null; drafts:Record<string,Draft>; attempts:Attempt[]; lastView:string; reviewLog:{at:number; cardId:string; rating:Rating; isNew:boolean}[] }
