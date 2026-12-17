"use client";

import { useCallback, useState } from "react";
import { getLinksAll } from "@/features/links/services/link.service";

export const useLinks = () => {
    const [links, setLinks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const getLinks = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            const result = await getLinksAll();
            if (!result.ok) throw result.error;
            setLinks(result.data ?? []);
            return result.data ?? [];
        } catch (requestError) {
            setError(requestError);
            console.error("Error al cargar enlaces:", requestError);
            return [];
        } finally {
            setLoading(false);
        }
    }, []);

    return {
        links,
        loading,
        error,
        getLinks,
        refresh: getLinks,
    };
};
