export type Process = { id: string; name: string; subtitle: string; note: string; steps: { title: string; body: string; artifact: string }[] };
export const processes: Process[] = [
  {id:'grocerymaster',name:'GroceryMaster',subtitle:'A household has more than one memory.',note:'A public explanation of the current native app. The diagram illustrates the process; it is not a live household connection.',steps:[
    {title:'Find the right item',body:'A structured catalogue gives groceries names, imagery, categories and aliases. Search helps people reach the item they mean.',artifact:'CATALOGUE / SEARCH'},
    {title:'Add it to the Living List',body:'An item joins the household list with its quantity and shop. The list belongs to the household, so everyone works with the same grocery needs.',artifact:'ITEM / QUANTITY / SHOP'},
    {title:'Take the list shopping',body:'Shopping Mode makes buying the focus. Household updates keep the shared list useful when plans change at home or in the aisle.',artifact:'SHOPPING / SHARED STATE'},
    {title:'Remember what is at home',body:'Pantry tracks the items the household already has. Buy Again makes previous purchases useful for the next shop.',artifact:'PANTRY / PURCHASE MEMORY'}]},
  {id:'cashcast',name:'CashCast',subtitle:'Timing changes the story your balance tells.',note:'CashCast is now a PWA. Earlier native applications are obsolete. A forecast is an exploration of assumptions, not a guaranteed outcome.',steps:[
    {title:'Start with a position',body:'Money available today becomes the starting point. Planned income and commitments add a time dimension to a static balance.',artifact:'TODAY / STARTING POSITION'},
    {title:'Place events in time',body:'Income and expenses have dates. Their order matters: money arriving on Friday cannot pay a bill due on Tuesday.',artifact:'DATES / INCOME / EXPENSES'},
    {title:'Explore another path',body:'Scenario exploration asks what changes when an amount, date or decision changes. The financial timeline makes the effect visible.',artifact:'SCENARIO / TIMELINE'},
    {title:'Keep the decision human',body:'The forecast helps a person understand a possible future. Experimental ideas and earlier prototypes remain part of the history, not promises about the live PWA.',artifact:'UNDERSTAND / DECIDE'}]},
];
export const interfaceScreens = [
 {id:'list',label:'Living List',src:'/laboratory/grocerymaster/01-living-list.webp',title:'A list with a life around it.',body:'Shop tabs, quantities and familiar grocery imagery sit inside the current book-like interface. One place to see what the household needs.'},
 {id:'shopping',label:'Shopping Mode',src:'/laboratory/grocerymaster/02-shopping-mode.webp',title:'The same household. A different task.',body:'A focused shopping surface for the person in the store. Planning the shop and doing the shop deserve different interactions.'},
 {id:'pantry',label:'Pantry',src:'/laboratory/grocerymaster/03-pantry.webp',title:'Remember the shelf, too.',body:'The pantry gives the things already at home a place in the system. Buying starts with knowing what is there.'},
 {id:'catalogue',label:'Catalogue',src:'/laboratory/grocerymaster/04-visual-catalogue.webp',title:'A vocabulary for everyday things.',body:'The real visual picker uses grocery artwork to make the catalogue easier to recognise. This screen stocks the pantry.'},
 {id:'household',label:'Household',src:'/laboratory/grocerymaster/06-household.webp',title:'Built for more than one person.',body:'The household is part of the interface and the data model. Shared groceries need shared context.'},
];

// Inspection and coordination are explained at the workflow boundary only.
processes.push(
 {id:'access-model',name:'Access management',subtitle:'One person. The right organisation. The right access.',note:'A high-level coordination model. This diagram does not expose live users, permissions, private infrastructure or administrative controls.',steps:[
 {title:'Identify the user',body:'Start with the person using a connected GAMA product. Identity answers who that person is.',artifact:'USER / IDENTITY'},
 {title:'Establish the organisation',body:'An organisation gives the work its context. Membership and the active context determine which organisation is involved.',artifact:'ORGANISATION / MEMBERSHIP'},
 {title:'Check permissions',body:'Access depends on the person’s permitted role and scope. Knowing a person’s identity is separate from allowing an action.',artifact:'ROLE / PERMISSION'},
 {title:'Coordinate connected modules',body:'Connected modules use the appropriate organisational and permission context. The same person can have different permissions in each organisation.',artifact:'MODULE / CONTEXT'}]}
);
