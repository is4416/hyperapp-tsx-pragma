# hyperapp-tsx-pragma

This library allows you to write your hyperapp views in TSX.

Forked from [hyperapp-jsx-pragma](https://github.com/zaceno/hyperapp-jsx-pragma), with TypeScript definitions and improved child handling.

**_ `my-component.tsx` _**

```tsx
import h from 'hyperapp-tsx-pragma'

export default props => (
    <div>
        <h1>Hello, {props.name}</h1>
        {props.clickable && <button onclick={props.onclick}>Click me</button>}
    </div>
)
