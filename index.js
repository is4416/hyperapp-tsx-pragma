import { h, text } from 'hyperapp'

function flattenAll(input, result = []) {
	input.forEach(x => {
		if (Array.isArray(x)) flattenAll(x, result)
		else result.push(x)
	})
	return result
}

// undefined 以外を文字に変換する
function toText(child) {
	try {
		return typeof child === "object"
			? text(JSON.stringify(child))
			: text(child)
	} catch {
		return text("[Unserializable Object]")
	}
}

// オブジェクトがVNodeか判定
// _VNode: boolean は罠なので使えない
function isVNode(child) {
	if (child === null || typeof child !== "object") return false
	if (typeof child.tag === "function" && "memo" in child) return true
	return "tag"      in child &&
		"props"    in child &&
		"key"      in child &&
		"children" in child &&
		"node"     in child
}

/*
export default (type, props, ...children) =>
	typeof type === 'function'
		? type(props, flattenAll(children))
		: h(
			  type,
			  props || {},
			  flattenAll(children).map(child =>
				  typeof child === 'string' || typeof child === 'number'
					  ? text(child)
					  : child
			  )
		  )
*/

export default (type, props, ...children) =>
	typeof type === 'function'
		? type(props, flattenAll(children))
		: h(
			type,
			props || {},
			flattenAll(children).map(child =>
				child == null || typeof child == "boolean"
					? child
					: isVNode(child)
						? child
						: toText(child)
			)
		)
