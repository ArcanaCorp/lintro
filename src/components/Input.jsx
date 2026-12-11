export default function Input({id,label,error,icon,className="",...props}) {
 return <div className="field">{label&&<label className="field-label" htmlFor={id}>{label}</label>}<div className={icon?"input-wrap":""}>{icon&&<span className="input-wrap-icon" aria-hidden="true">{icon}</span>}<input id={id} className={["input",error?"input-error":"",className].filter(Boolean).join(" ")} aria-invalid={Boolean(error)} {...props}/></div>{error&&<span className="field-error">{error}</span>}</div>;
}
