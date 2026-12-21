'use client';

import React from 'react';

import { useLocale, useTranslations } from 'next-intl';

import Container from '@/src/components/components/container';
import BlogBackLink from '@/src/components/blog/BackLink';
import { BLOG_SITE_CONFIG, BlogSiteKey } from '@/src/components/blog/config';
import PostCard from '@/src/components/blog/PostCard';

import { TitleLine } from '@/src/components/screens/design/titlePeriod';
import { designFont } from '@/src/constants/font';
import Logo from '@/src/lib/icons/language/Logo';

import colors from '@/src/themes';

import cn from 'classnames';

import styles from './styles.module.sass';

const BLOG_ACCENT: Record<BlogSiteKey, string> = {
    educational: '#DF362D',
    design: '#ce2421',
    language: '#006ED2',
};

interface Props {
    siteKey: BlogSiteKey;
    posts: BLOG_POST[];
    section?: BLOG_SECTION;
}

const ListPage = ({ siteKey, posts, section }: Readonly<Props>) => {
    const locale = useLocale();
    const config = BLOG_SITE_CONFIG[siteKey];
    const t = useTranslations('navigation');
    const textsT = useTranslations('texts');
    const designBlogT = useTranslations('design-blog-section');
    const sectionTitle = siteKey === 'design'
        ? designBlogT('line-1')
        : (section?.section_title || t('blog'));
    const sectionSubtitle = siteKey === 'design'
        ? designBlogT('line-2')
        : section?.section_subtitle;
    const sectionEmphasis = siteKey === 'design' ? designBlogT('emphasis') : '';
    const eyebrow = siteKey === 'design'
        ? designBlogT('eyebrow')
        : (config.heroEyebrowKey ? textsT(config.heroEyebrowKey) : '');
    const blogAccent = BLOG_ACCENT[siteKey];

    return (
        <section
            className={cn(styles.section, config.bodyFont.className)}
            data-variant={siteKey}
            data-blog-page
            style={{ '--blog-accent': blogAccent } as React.CSSProperties}
        >
            <div className={styles.hero}>
                <Container className='container'>
                    <div className={styles.heroTop}>
                        <BlogBackLink
                            href={`/${locale}${config.siteHome}`}
                            config={config}
                        />
                    </div>
                    <div className={styles.header}>
                        {config.heroLogo ? (
                            <span className={styles.eyebrowLogo} aria-label={eyebrow || 'Art House Language Center'}>
                                <Logo width={255.53} height={80} fill={colors.yellow} />
                            </span>
                        ) : eyebrow ? (
                            <span className={cn(styles.eyebrow, config.bodyFont.className)}>
                                {eyebrow}
                            </span>
                        ) : null}
                        {siteKey === 'design' && sectionTitle ? (
                            <h1 className={cn(styles.title, styles.designTitle, designFont.serif)}>
                                <span>{sectionTitle}</span>
                                {sectionSubtitle && (
                                    <span>
                                        <TitleLine
                                            line={sectionSubtitle}
                                            emphasis={sectionEmphasis}
                                            emphasisClassName={styles.designEmphasis}
                                        />
                                    </span>
                                )}
                            </h1>
                        ) : (
                            <>
                                {sectionTitle && (
                                    <h1 className={cn(styles.title, config.titleFont.className)}>
                                        {sectionTitle}
                                    </h1>
                                )}
                                {sectionSubtitle && (
                                    <p className={cn(styles.subtitle, config.bodyFont.className)}>
                                        {sectionSubtitle}
                                    </p>
                                )}
                            </>
                        )}
                    </div>
                </Container>
            </div>
            <Container className='container'>
                <div className={styles.grid}>
                    {posts.map((post) => (
                        <PostCard key={post._id} post={post} siteKey={siteKey} config={config} />
                    ))}
                </div>
            </Container>
        </section>
    );
};

export default React.memo(ListPage);
