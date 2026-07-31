# @macropage/macrochat-contract

macroChat ka API contract. Backend, dashboard aur widget — teeno isi pe depend karte hain.

## Install kaise hota hai

npm pe publish **nahi** hota. Seedha git se aata hai:

```json
"@macropage/macrochat-contract": "github:macropage/macrochat-contract#main"
```

`prepare` script install ke waqt khud `tsc` chala deta hai. Koi publish nahi,
koi version bump nahi. Latest chahiye to:

```bash
pnpm update @macropage/macrochat-contract
```

## Badalne ka tareeka

1. `src/types.ts` mein badlo, push karo
2. Dono dev `pnpm update` chalayein
3. `pnpm typecheck` — kahin toota to yahin dikh jaayega

Bas. Version bump nahi, publish nahi.

## Version kab lagana shuru karna hai

**Jab pehla client live ho jaaye.** Us din `#main` hata ke tag pe pin kar dijiye
(`#v1.0.0`) — kyunki tab tootne pe asli client ka bot band hota hai, sirf aapka
laptop nahi.

Us waqt tak `#main` hi theek hai.

## Ek rule jo baat-cheet se hal nahi hota

Dono dev roz baat karte hain — accha hai. Par **widget 50 client ki website pe
cached pada hai.** Usko aap instant update nahi kar sakte, chahe kitni bhi baat kar lo.

Isliye `types.ts` mein:

- **Field kabhi mat hataao.** Sirf add karo.
- **Rename mat karo.** Naya naam add karo, purana 6 mahine chalne do.
- **Naya event type** aisa ho ki purana widget usko chup-chaap ignore kar de.

Ye compiler nahi pakadta. Ye sirf discipline se aata hai.
