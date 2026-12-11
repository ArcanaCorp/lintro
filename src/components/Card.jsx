export default function Card({as:Component="section",children,className="",...props}) { return <Component className={["card",className].filter(Boolean).join(" ")} {...props}>{children}</Component>; }
