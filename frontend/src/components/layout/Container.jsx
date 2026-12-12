import Layout from './Layout';
import {HomeBanner} from '../index';
import { useParams } from 'react-router-dom';
import { SEO, seoConfig } from '../../seo';

function Container() {
    const { category } = useParams();  
    const activeCategory = category || "HOME";

    return (
        <div className="w-full min-h-full bg-(--bg-primary)">

            <SEO {...seoConfig.home} />

            <div>
                {/* Home Banner */}
                {activeCategory === "HOME" && <HomeBanner />}

                {/* Category Layout */}
                <Layout category={activeCategory} />
            </div>
        </div>
    )
}

export default Container;
