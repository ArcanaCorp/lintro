"use client";
export default function Button({children,variant="primary",size="md",isLoading=false,loading=false,fullWidth=false,disabled=false,leftIcon,rightIcon,href,type="button",className="",onClick,...props}) {
 const busy=isLoading||loading; const classes=["btn",`btn-${variant}`,size==="sm"?"btn-sm":"",size==="lg"?"btn-lg":"",fullWidth?"btn-block":"",className].filter(Boolean).join(" ");
 const content=<>{leftIcon}{busy?"Cargando...":children}{rightIcon}</>;
 if(href) return <a className={classes} href={href} aria-disabled={disabled||busy} {...props}>{content}</a>;
 return <button type={type} className={classes} disabled={disabled||busy} onClick={onClick} aria-busy={busy||undefined} {...props}>{content}</button>;
}
