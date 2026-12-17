import { getLinksAll } from "@/services/link.service";
import { useState } from "react"

export const useLinks = () => {

    const [ links, setLinks ] = useState([]);
    const [ loading, setLoading ] = useState(true);

    const getLinks = async () => {
        try {
            const data = await getLinksAll();
            if (!data.ok) return;
            setLinks(data.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    return {
        links,
        loading,
        getLinks,
        refresh: getLinks
    }

}