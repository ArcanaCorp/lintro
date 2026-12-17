import { ChevronRight } from "lucide-react";
import Link from "next/link";

export default function CardStatics ({ ico, title='Cliks Link', value='0', url='/' }) {
    return (
        <div className="bg-page border p-md rounded flex flex-column gap-md items-start">
            <span className="badge badge--outline">{ico}</span>
            <p className="text-sm font-medium text-muted uppercase">{title}</p>
            <h3 className="text-3xl">{value}</h3>
            <div className="w-full bg-border" style={{height: '1px'}} />
            <Link href={url} className="btn btn--ghost">Ver detalles <ChevronRight/></Link>
        </div>
    )
}