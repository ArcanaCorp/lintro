import { createClient } from "@/lib/supabase/client";
import { mediaService } from "@/features/media/services/mediaService";

export const onboardingService = {
    async createPage({ userId, formData, products }) {
        if (!userId) {
            throw new Error("No se encontró la sesión del usuario.");
        }

        const supabase = createClient();
        let logoUrl = null;

        if (formData.logoFile) {
            const uploadedLogo = await mediaService.uploadImage(
                formData.logoFile,
                "avatar"
            );

            logoUrl = uploadedLogo.publicUrl;
        }

        const content = {
            brand_name: formData.brandName.trim(),
            description: formData.description.trim(),
            logo_url: logoUrl,
            whatsapp: formData.whatsapp.trim(),
            email: formData.email.trim(),
            instagram: formData.instagram.trim(),
            website: formData.website.trim(),
            primary_color: formData.primaryColor,
            title: formData.title.trim(),
            subtitle: formData.subtitle.trim(),
            button_text: formData.buttonText.trim(),
            button_url: formData.buttonUrl.trim(),
        };

        const { data: page, error: pageError } = await supabase
            .from("pages")
            .insert({
                user_id: userId,
                slug: formData.slug.trim(),
                type: formData.pageType,
                status: "draft",
                content,
            })
            .select("id, slug, type, status")
            .single();

        if (pageError) {
            throw pageError;
        }

        if (formData.pageType === "ecommerce" && products.length > 0) {
            const productRows = products.map((product, index) => ({
                page_id: page.id,
                name: product.name.trim(),
                price: product.price === "" ? null : Number(product.price),
                currency: "PEN",
                sort_order: index,
            }));

            const { error: productsError } = await supabase
                .from("products")
                .insert(productRows);

            if (productsError) {
                await supabase.from("pages").delete().eq("id", page.id);
                throw productsError;
            }
        }

        return page;
    },
};
