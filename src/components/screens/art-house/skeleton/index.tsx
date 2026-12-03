import React from 'react';

import cn from 'classnames';

import styles from './styles.module.sass';


export type ArtHouseSkeletonVariant = 'home' | 'about';

interface Props {
    variant?: ArtHouseSkeletonVariant;
};

const Bar = ({ className }: { className?: string }) => (
    <span className={cn(styles.bar, className)} aria-hidden />
);

const AboutBlock = () => (
    <div className={styles.about}>
        <Bar className={styles.aboutTitle} />
        <div className={styles.aboutSplit}>
            <div className={styles.aboutCopy}>
                {Array.from({ length: 8 }).map((_, index) => (
                    <Bar
                        key={index}
                        className={cn(styles.line, index % 3 === 2 && styles.lineShort)}
                    />
                ))}
            </div>
            <Bar className={styles.aboutImage} />
        </div>
    </div>
);

const HomeBlock = () => (
    <>
        <section className={styles.hero}>
            <div className={styles.heroRow}>
                <span className={styles.clock} />
                <div className={styles.heroCenter}>
                    <span className={styles.logo} />
                    <Bar className={styles.heroText} />
                </div>
                <span className={styles.flash} />
            </div>
        </section>
        <section className={styles.branches}>
            <div className={styles.branchCards}>
                {Array.from({ length: 3 }).map((_, index) => (
                    <div key={index} className={styles.branchCard}>
                        <span className={styles.branchLogo} />
                        <Bar className={styles.branchLine} />
                        <Bar className={cn(styles.branchLine, styles.branchLineShort)} />
                    </div>
                ))}
            </div>
        </section>
        <section className={styles.progress}>
            <div className={styles.progressRow}>
                {Array.from({ length: 4 }).map((_, index) => (
                    <div key={index} className={styles.progressItem}>
                        <span className={styles.progressCircle} />
                        <Bar className={styles.progressLabel} />
                    </div>
                ))}
            </div>
        </section>
        <section className={styles.partners}>
            <Bar className={styles.partnersTitle} />
            <div className={styles.partnerRow}>
                {Array.from({ length: 5 }).map((_, index) => (
                    <Bar key={index} className={styles.partnerLogo} />
                ))}
            </div>
        </section>
    </>
);

const renderVariant = (variant: ArtHouseSkeletonVariant) => {
    switch (variant) {
        case 'about':
            return <AboutBlock />;
        case 'home':
        default:
            return <HomeBlock />;
    }
};

const ArtHouseSkeleton = ({ variant = 'home' }: Readonly<Props>) => (
    <main className={cn(styles.page, variant === 'home' && styles.homePage)} aria-busy="true" aria-label="Loading">
        {renderVariant(variant)}
    </main>
);

export default ArtHouseSkeleton;
