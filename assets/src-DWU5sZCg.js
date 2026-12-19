import{o as e,t}from"./rolldown-runtime-C0FnF6B9.js";import{Er as n,J as r,Mn as i,Rn as a,Tr as o,hn as s,nr as c,q as l}from"./app-core-BcCrHbcn.js";import{A as u,Ct as d,Dn as f,Et as p,F as m,Fi as h,G as g,J as _,K as v,Pt as y,R as b,V as x,bt as S,ht as C,mi as w,q as T,tt as E,ut as D,z as O}from"./vendor-CIDoxeFW.js";import{t as k}from"./Grid-DxeKSgqE.js";import{n as A,t as j}from"./Tabs-_XSdTVPJ.js";import{t as M}from"./CodeBlock-BVzt_aMB.js";import{t as N}from"./PageHeader-DLxaJar9.js";import{t as P}from"./allStats-LxP8mNBE.js";import{t as F}from"./statPercent-CIuJoRXW.js";var I=t((e=>{var t=f();Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var n=t(g()),r=w();e.default=(0,n.default)((0,r.jsx)(`path`,{d:`M16.01 11H4v2h12.01v3L20 12l-3.99-4z`}),`ArrowRightAlt`)})),L=e(h()),R=e(I()),z=`https://stellaroptimizer.com/#/teams/import?data=z.<base64url(deflateRaw(JSON))>`;function B(){return T(o,{children:_(S,{sx:{display:`flex`,flexDirection:`column`,gap:1.5},children:[T(y,{variant:`h5`,children:`Team links`}),T(y,{children:`A team link opens a team from another site in Stellar Optimizer: its members, their builds and its rotation. The player imports it as a new team, then runs it on those builds or switches to their own. No server or API is needed: the team rides in the link.`}),T(M,{text:z}),T(y,{children:`The format (fields, rules, rotation syntax and code to make the link) is on its own page.`}),T(`div`,{children:T(d,{variant:`outlined`,color:`inherit`,href:`/import-spec/`,target:`_blank`,rel:`noopener`,children:`Team link format`})})]})})}function V(){let{params:{currentTab:e}}=x(`/doc/:currentTab`)??{params:{currentTab:``}};return _(p,{display:`flex`,flexDirection:`column`,gap:1,children:[T(N,{title:`Documentation`,actions:T(n,{color:`info`,children:`Version 3`})}),T(o,{children:T(S,{children:_(k,{container:!0,spacing:1,children:[T(k,{item:!0,xs:12,md:2,children:T(o,{bgt:`light`,sx:{height:`100%`},children:_(j,{orientation:`vertical`,value:e,"aria-label":`Documentation Navigation`,sx:{borderRight:1,borderColor:`divider`},children:[T(A,{label:`Overview`,value:``,component:m,to:``}),T(A,{label:`Key naming convention`,value:`KeyNaming`,component:m,to:`KeyNaming`}),T(A,{label:T(`code`,{children:`StatKey`}),value:`StatKey`,component:m,to:`StatKey`}),T(A,{label:T(`code`,{children:`ArtifactSetKey`}),value:`ArtifactSetKey`,component:m,to:`ArtifactSetKey`}),T(A,{label:T(`code`,{children:`CharacterKey`}),value:`CharacterKey`,component:m,to:`CharacterKey`}),T(A,{label:T(`code`,{children:`WeaponKey`}),value:`WeaponKey`,component:m,to:`WeaponKey`}),T(A,{label:T(`code`,{children:`MaterialKey`}),value:`MaterialKey`,component:m,to:`MaterialKey`}),T(A,{label:`Team links`,value:`TeamLink`,component:m,to:`TeamLink`}),T(A,{label:`Version History`,value:`VersionHistory`,component:m,to:`VersionHistory`})]})})}),T(k,{item:!0,xs:12,md:10,children:T(o,{bgt:`light`,sx:{height:`100%`},children:T(S,{children:T(L.Suspense,{fallback:T(E,{variant:`rectangular`,width:`100%`,height:600}),children:_(O,{children:[T(b,{index:!0,element:T(K,{})}),T(b,{path:`/VersionHistory`,element:T($,{})}),T(b,{path:`/MaterialKey`,element:T(Q,{})}),T(b,{path:`/ArtifactSetKey`,element:T(Y,{})}),T(b,{path:`/WeaponKey`,element:T(Z,{})}),T(b,{path:`/CharacterKey`,element:T(X,{})}),T(b,{path:`/StatKey`,element:T(J,{})}),T(b,{path:`/KeyNaming`,element:T(q,{})}),T(b,{path:`/TeamLink`,element:T(B,{})})]})})})})})]})})})]})}var H=`interface IGOOD {
  format: "GOOD" // A way for people to recognize this format.
  version: number // GOOD API version.
  source: string // The app that generates this data.
  characters?: ICharacter[]
  artifacts?: IArtifact[]
  weapons?: IWeapon[]
  materials?: { // Added in version 2
    [key:MaterialKey]: number
  }
}`,U=`interface IArtifact {
  setKey: SetKey //e.g. "GladiatorsFinale"
  slotKey: SlotKey //e.g. "plume"
  level: number //0-20 inclusive
  rarity: number //1-5 inclusive
  mainStatKey: StatKey
  location: CharacterKey|"" //where "" means not equipped.
  lock: boolean //Whether the artifact is locked in game.
  substats: ISubstat[]
  // Below are new to GOOD 3
  totalRolls?: number // 3-9 for valid 5* artifacts; includes starting rolls
  astralMark?: boolean // Favorite star in-game
  elixirCrafted?: boolean // Flag for if the artifact was created using Sanctifying Elixir. This guarantees the main stat + 2 additional rolls on the first 2 substats
  unactivatedSubstats?: ISubstat[] // Unactivated substat(s). Once a substat is activated, it should be moved to \`substats\` instead
}

interface ISubstat {
  key: StatKey //e.g. "critDMG_"
  value: number //e.g. 19.4
  // Below is new to GOOD 3
  initialValue?: number // Initial roll of the artifact, if it is known. This includes the first roll of this stat, even if it was not revealed initially e.g. from \`unactivatedSubstats\`
}

type SlotKey = "flower" | "plume" | "sands" | "goblet" | "circlet"`,W=`interface IWeapon {
  key: WeaponKey //"CrescentPike"
  level: number //1-90 inclusive
  ascension: number //0-6 inclusive. need to disambiguate 80/90 or 80/80
  refinement: number //1-5 inclusive
  location: CharacterKey | "" //where "" means not equipped.
  lock: boolean //Whether the weapon is locked in game.
}`,G=`interface ICharacter {
  key: CharacterKey //e.g. "Rosaria"
  level: number //1-100 inclusive
  constellation: number //0-6 inclusive
  ascension: number //0-6 inclusive. need to disambiguate 80/90 or 80/80
  talent: { //does not include boost from constellations. 1-15 inclusive
    auto: number
    skill: number
    burst: number
  }
}`;function K(){return _(v,{children:[T(y,{gutterBottom:!0,variant:`h4`,children:`Genshin Open Object Description (GOOD)`}),_(y,{gutterBottom:!0,children:[T(`strong`,{children:`GOOD`}),` is a data format description to map Genshin Data into a parsable JSON. This is intended to be a standardized format to allow Genshin developers/programmers to transfer data without needing manual conversion.`]}),T(y,{gutterBottom:!0,children:`Stellar Optimizer's database export conforms to this format. For compatibility with other GOOD tools, exports keep the source name shown in the examples below.`}),T(M,{text:H}),T(`br`,{}),T(y,{gutterBottom:!0,variant:`h4`,children:`Artifact data representation`}),T(M,{text:U}),T(`br`,{}),T(y,{gutterBottom:!0,variant:`h4`,children:`Weapon data representation`}),T(M,{text:W}),T(`br`,{}),T(y,{gutterBottom:!0,variant:`h4`,children:`Character data representation`}),T(M,{text:G})]})}function q(){return _(o,{children:[T(S,{children:T(y,{children:`Key Naming Convention`})}),T(C,{}),_(S,{children:[_(y,{gutterBottom:!0,children:[`The keys in the GOOD format, like Artifact sets, weapon keys, character keys, are all in `,T(`strong`,{children:`PascalCase`}),`. This makes the name easy to derive from the in-game text, assuming no renames occur. If a rename is needed, then the standard will have to increment versions. (Last change was in 1.2 when the Prototype weapons were renamed)`]}),_(y,{gutterBottom:!0,children:[` `,`To derive the PascalKey from a specific name, remove all symbols from the name, and Capitalize each word:`]}),_(y,{children:[T(`code`,{children:`Gladiator's Finale`}),` `,T(R.default,{sx:{verticalAlign:`bottom`}}),` `,T(`code`,{children:`GladiatorsFinale`})]}),_(y,{children:[T(`code`,{children:`Spirit Locket of Boreas`}),` `,T(R.default,{sx:{verticalAlign:`bottom`}}),` `,T(`code`,{children:`SpiritLocketOfBoreas`})]}),_(y,{children:[T(`code`,{children:`"The Catch"`}),` `,T(R.default,{sx:{verticalAlign:`bottom`}}),` `,T(`code`,{children:`TheCatch`})]})]})]})}function J(){let{t:e}=u(`statKey_gen`),t=`type StatKey\n  = ${[`hp`,`hp_`,`atk`,`atk_`,`def`,`def_`,`eleMas`,`enerRech_`,`heal_`,`critRate_`,`critDMG_`,`physical_dmg_`,`anemo_dmg_`,`geo_dmg_`,`electro_dmg_`,`hydro_dmg_`,`pyro_dmg_`,`cryo_dmg_`,`dendro_dmg_`].map(t=>`"${t}" //${e(t)}${F(t)}`).join(`
  | `)}`;return _(v,{children:[T(y,{gutterBottom:!0,variant:`h4`,children:`StatKey`}),T(M,{text:t})]})}function Y(){let{t:e}=u(`artifactNames_gen`),t=`type ArtifactSetKey\n  = ${[...new Set(c)].sort().map(t=>`"${t}" //${e(`artifactNames_gen:${t}`)}`).join(`
  | `)}`;return _(v,{children:[T(y,{gutterBottom:!0,variant:`h4`,children:`ArtifactSetKey`}),T(M,{text:t})]})}function X(){let{t:e}=u(`charNames_gen`),t=r(),{gender:n}=l(),o=`type CharacterKey\n  = ${[...new Set(i)].sort().map(r=>`"${r}" //${e(`charNames_gen:${a(t.chars.LocationToCharacterKey(r),n)}`)}`).join(`
  | `)}`;return _(v,{children:[T(y,{gutterBottom:!0,variant:`h4`,children:`CharacterKey`}),T(M,{text:o})]})}function Z(){let{t:e}=u(`weaponNames_gen`),t=`type WeaponKey\n  = ${[...new Set(s)].sort().map(t=>`"${t}" //${e(`weaponNames_gen:${t}`)}`).join(`
  | `)}`;return _(v,{children:[T(y,{gutterBottom:!0,variant:`h4`,children:`WeaponKey`}),T(M,{text:t})]})}function Q(){let{t:e}=u(`material_gen`),t=`type MaterialKey\n  = ${Object.keys(P.material).sort().map(t=>`"${t}" // ${e(`${t}.name`)}`).join(`
  | `)}`;return _(v,{children:[T(y,{gutterBottom:!0,variant:`h4`,children:`MaterialKey`}),_(y,{gutterBottom:!0,children:[`The item names are taken from the english translation, and then converted into`,` `,T(D,{component:m,to:`KeyNaming`,children:T(`code`,{children:`PascalCase`})}),`.`]}),T(M,{text:t})]})}function $(){return _(p,{display:`flex`,flexDirection:`column`,gap:2,children:[T(y,{gutterBottom:!0,variant:`h4`,children:`Version History`}),_(o,{children:[T(S,{children:T(y,{children:`Version 1`})}),T(C,{}),T(S,{children:_(y,{children:[`Created general `,T(`code`,{children:`IGOOD`}),` format with character, weapon, artifact fields.`]})})]}),_(o,{children:[T(S,{children:T(y,{children:`Version 2`})}),T(C,{}),T(S,{children:_(y,{children:[`Adds `,T(`code`,{children:`materials`}),` field to `,T(`code`,{children:`IGOOD`}),`. All other fields remain the same. V2 is backwards compatible with V1.`]})})]}),_(o,{children:[T(S,{children:T(y,{children:`Version 3`})}),T(C,{}),T(S,{children:_(y,{children:[`Adds new fields to `,T(`code`,{children:`IArtifact`}),` to represent new in-game properties, store initial rolls for reroll information, and help differentiate between 3 and 4-line starts for 5* artifacts. All other fields remain the same. V3 is backwards compatible with V2.`,T(`br`,{}),`New fields for `,T(`code`,{children:`IArtifact`}),`:`,` `,T(`code`,{children:`totalRolls, astralMark, elixirCrafted, unactivatedSubstats`}),T(`br`,{}),`New field for `,T(`code`,{children:`ISubstat`}),`: `,T(`code`,{children:`initialValue`})]})})]})]})}export{V as default};