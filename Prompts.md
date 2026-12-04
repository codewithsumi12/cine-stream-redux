# Prompts Used

This file lists the main prompts I used while adding Redux Toolkit global state to Cine-Stream in Sprint 10.

## Prompt 1
"How do I set up a Redux Toolkit store in a Next.js 15 App Router project? Where should the Provider go, and why does the store need a client component wrapper?"

## Prompt 2
"Show me how to create a slice with createSlice for a favorites list, with a toggle action that adds the item if it is missing and removes it if it is already there."

## Prompt 3
"I have favorites managed with the Context API and a custom hook. How do I migrate that logic to a Redux slice and change my components to useSelector and useDispatch?"

## Prompt 4
"Redux state is lost on page refresh. How can I sync one slice with localStorage by subscribing to the store, and load the saved value when the app starts?"

## Prompt 5
"How do I keep sidebar filter values (genre, minimum rating, sort order) in a Redux slice so that changing a filter updates the movie grid instantly?"

## Prompt 6
"When should I use useMemo and useCallback in a page that filters a large array from store state? Show an example with a filtered list and a stable click handler."

## Prompt 7
"How do I build a dark / light theme manager where the theme value lives in a Redux slice and components read it with a typed useSelector hook?"
