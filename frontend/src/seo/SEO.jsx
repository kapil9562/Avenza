
import { Helmet } from "react-helmet-async";
import { BASE_URL, DEFAULT_IMAGE } from "./seoConfig";

const SEO = ({
    title,
    description,
    path = "/",
    image = DEFAULT_IMAGE,
    index = true,
    canonical = true,
}) => {
    const canonicalUrl = `${BASE_URL}${path}`;
    const imageUrl = image.startsWith("http")
        ? image
        : `${BASE_URL}${image}`;

    return (
        <Helmet>
            {/* Basic SEO */}
            <title>{title}</title>
            <meta name="description" content={description} />

            <meta
                name="robots"
                content={index ? "index, follow" : "noindex, nofollow"}
            />

            {canonical && (
                <link rel="canonical" href={canonicalUrl} />
            )}

            {/* Open Graph */}
            <meta property="og:type" content="website" />
            <meta property="og:site_name" content="Avenza" />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={imageUrl} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />

            {canonical && (
                <meta property="og:url" content={canonicalUrl} />
            )}

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={imageUrl} />
        </Helmet>
    );
};

export default SEO;
