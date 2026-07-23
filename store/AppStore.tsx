import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Card, CollectionItem, Trade, UserSettings, WishlistItem } from '@/types';
import { registerApiCards } from '@/data/cards';

const KEY = '@cardfolio/state/v1';
const defaults: UserSettings = {
  collectorName: 'Alex Morgan', currency: 'USD', defaultCondition: 'Near Mint',
  theme: 'system', dealThresholds: { great: -15, good: -5, fair: 5 },
};
const sampleCollection: CollectionItem[] = [
  { id:'c1', cardId:'sv03pt5-199', condition:'Near Mint', purchasePrice:138, purchaseDate:'2025-11-04', quantity:1, status:'Owned' },
  { id:'c2', cardId:'swsh12pt5-GG44', condition:'Near Mint', purchasePrice:72, purchaseDate:'2025-09-18', quantity:1, status:'Owned' },
  { id:'c3', cardId:'sv02-203', condition:'Lightly Played', purchasePrice:92, purchaseDate:'2025-06-12', quantity:1, status:'Owned' },
  { id:'c4', cardId:'base1-2', condition:'Moderately Played', purchasePrice:68, purchaseDate:'2024-12-20', quantity:1, status:'Owned' },
];
const sampleWishlist: WishlistItem[] = [
  { id:'w1', cardId:'neo4-109', targetPrice:400, priority:1, notes:'Prefer clean holo.' },
  { id:'w2', cardId:'sv02-269', targetPrice:90, priority:2 },
  { id:'w3', cardId:'sv05-208', targetPrice:45, priority:3 },
];
type State = {
  collection: CollectionItem[]; wishlist: WishlistItem[]; trades: Trade[]; settings: UserSettings; hydrated: boolean;
  apiCards: Card[]; registerCard: (card: Card) => void;
  addCollection: (item: Omit<CollectionItem,'id'>) => void; updateCollection: (id:string, patch:Partial<CollectionItem>) => void;
  removeCollection: (id:string) => void; addWishlist: (cardId:string, targetPrice:number) => void; removeWishlist:(id:string)=>void;
  purchaseWishlist:(id:string)=>void; saveTrade:(trade:Trade)=>void; updateSettings:(patch:Partial<UserSettings>)=>void; reset:()=>void;
};
const Ctx = createContext<State | null>(null);
export function AppStoreProvider({ children }: { children: React.ReactNode }) {
  const [collection,setCollection]=useState(sampleCollection); const [wishlist,setWishlist]=useState(sampleWishlist);
  const [trades,setTrades]=useState<Trade[]>([]); const [settings,setSettings]=useState(defaults); const [hydrated,setHydrated]=useState(false);
  const [apiCards,setApiCards]=useState<Card[]>([]);
  useEffect(()=>{ AsyncStorage.getItem(KEY).then(raw=>{ if(raw){const s=JSON.parse(raw);setCollection(s.collection);setWishlist(s.wishlist);setTrades(s.trades||[]);setSettings({...defaults,...s.settings});const saved=s.apiCards||[];setApiCards(saved);registerApiCards(saved);} }).finally(()=>setHydrated(true)); },[]);
  useEffect(()=>{ if(hydrated) AsyncStorage.setItem(KEY,JSON.stringify({collection,wishlist,trades,settings,apiCards})); },[collection,wishlist,trades,settings,apiCards,hydrated]);
  const value=useMemo<State>(()=>({
    collection,wishlist,trades,settings,hydrated,apiCards,
    registerCard:card=>setApiCards(v=>{registerApiCards([card]);return v.some(x=>x.id===card.id)?v.map(x=>x.id===card.id?card:x):[...v,card];}),
    addCollection:item=>setCollection(v=>[...v,{...item,id:`c${Date.now()}`}]),
    updateCollection:(id,patch)=>setCollection(v=>v.map(x=>x.id===id?{...x,...patch}:x)),
    removeCollection:id=>setCollection(v=>v.filter(x=>x.id!==id)),
    addWishlist:(cardId,targetPrice)=>setWishlist(v=>v.some(x=>x.cardId===cardId)?v:[...v,{id:`w${Date.now()}`,cardId,targetPrice,priority:2}]),
    removeWishlist:id=>setWishlist(v=>v.filter(x=>x.id!==id)),
    purchaseWishlist:id=>{const item=wishlist.find(x=>x.id===id);if(item){setCollection(v=>[...v,{id:`c${Date.now()}`,cardId:item.cardId,condition:settings.defaultCondition,purchasePrice:item.targetPrice,purchaseDate:new Date().toISOString().slice(0,10),quantity:1,status:'Owned'}]);setWishlist(v=>v.filter(x=>x.id!==id));}},
    saveTrade:trade=>setTrades(v=>[trade,...v]), updateSettings:patch=>setSettings(v=>({...v,...patch})),
    reset:()=>{setCollection(sampleCollection);setWishlist(sampleWishlist);setTrades([]);setSettings(defaults);setApiCards([]);}
  }),[collection,wishlist,trades,settings,apiCards,hydrated]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export const useAppStore=()=>{const v=useContext(Ctx);if(!v)throw new Error('useAppStore requires provider');return v;};
