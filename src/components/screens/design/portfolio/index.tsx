'use client'

import { useEffect, useState } from 'react';

import { useSearchParams } from 'next/navigation';
import useEmblaCarousel from 'embla-carousel-react';

import Fancybox from '@/src/components/components/fancybox';
import NextImage from '@/src/components/components/image';

import { options } from '@/src/components/components/fancybox/options';
import { designFont } from '@/src/constants/font';
import { keepWords } from '@/src/components/screens/design/keepWords';
import { urlForImage } from '@/sanity/imageUrlBuilder';
import {
    getPortfolioItemKey,
    getPortfolioItemKeyFromLocation,
} from '@/src/utils/portfolio-item-key';

import cn from 'classnames';

import styles from './styles.module.sass';


const renderGalleryTitle = (title: string) => {
    const trimmed = title.trim();
    const splitAt = trimmed.indexOf(' ');

    if (splitAt <= 0) {
        return keepWords(trimmed);
    }

    return (
        <>
            {keepWords(trimmed.slice(0, splitAt))}{' '}
            <em className={styles.emphasis}>{keepWords(trimmed.slice(splitAt + 1))}</em>
        </>
    );
};

interface Props {
    data: COURSES_DESIGN_QUERYResult;
    initialKey?: string | null;
};

const pickPortfolio = (
    portfolios: PORTFOLIO[] | undefined,
    key: string | null,
) => {
    if (!portfolios?.length) return [];
    const match = key ? portfolios.find((item) => item._key === key) : undefined;
    return match ? [match] : [portfolios[0]];
};

const Home = ({ data, initialKey = null }: Readonly<Props>) => {
    const searchParams = useSearchParams();
    const [portfolio, setPortfolio] = useState<PORTFOLIO[]>(() =>
        pickPortfolio(data.portfolios, initialKey || getPortfolioItemKey(searchParams)),
    );

    useEffect(() => {
        let key = getPortfolioItemKeyFromLocation(searchParams) || initialKey;

        if (!key) {
            key = localStorage.getItem('name');
        }

        if (!key) {
            key = data.portfolios?.[0]?._key ?? null;
        }

        if (!key) return;

        localStorage.setItem('name', key);

        const filtered = pickPortfolio(data.portfolios, key);
        if (filtered.length) {
            setPortfolio(filtered);
        }
    }, [searchParams, data.portfolios, initialKey]);

    const current = portfolio[0];
    if (!current) return null;

    const coverSource = current.background_image || current.image;
    const cover = coverSource ? urlForImage(coverSource, 1600) : undefined;

    return (
        <article className={cn(styles.page, designFont.ui)} data-portfolio-page>
            <header className={styles.hero}>
                {cover?.src && (
                    <NextImage
                        src={cover.src}
                        alt={coverSource?.alt || current.author || data.course_name || ''}
                        className={styles.heroImage}
                        width={cover.width}
                        height={cover.height}
                        sizes="100vw"
                        priority
                    />
                )}
                <div className={styles.heroCopy}>
                    <h1 className={cn(styles.author, designFont.serif)}>{keepWords(current.author)}</h1>
                    <p className={styles.course}>{data.course_name}</p>
                </div>
            </header>

            {(current.title_images_array || []).map((works) => (
                <GalleryRow key={works._key} works={works} />
            ))}
        </article>
    );
};

const GalleryRow = ({ works }: { works: WORK }) => {
    const [emblaRef] = useEmblaCarousel({
        align: 'start',
        dragFree: true,
        containScroll: 'trimSnaps',
    });
    const shots = (works.images || []).filter((image) => urlForImage(image, 900)?.src);

    if (!shots.length && !works.title) return null;

    return (
        <section className={styles.section}>
            {works.title && (
                <h2 className={cn(styles.sectionTitle, designFont.serif)}>
                    {renderGalleryTitle(works.title)}
                </h2>
            )}
            {shots.length > 0 && (
                <div className={styles.rail} ref={emblaRef}>
                    <Fancybox options={options}>
                        <div className={styles.track}>
                            {shots.map((image, index) => {
                                const thumb = urlForImage(image, 900);
                                const full = urlForImage(image, 2400);
                                if (!thumb?.src || !full?.src) return null;

                                return (
                                    <a
                                        key={image.asset?._ref || `${works._key}-${index}`}
                                        data-fancybox="gallery"
                                        href={full.src}
                                        data-width={String(full.width)}
                                        data-height={String(full.height)}
                                        className={styles.shot}
                                    >
                                        <span className={styles.shotFrame}>
                                            <NextImage
                                                src={thumb.src}
                                                alt={image.alt || works.title || ''}
                                                className={styles.shotImage}
                                                width={thumb.width}
                                                height={thumb.height}
                                                sizes="418px"
                                            />
                                        </span>
                                    </a>
                                );
                            })}
                        </div>
                    </Fancybox>
                </div>
            )}
        </section>
    );
};

export default Home;
