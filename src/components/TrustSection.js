import React from 'react';
import { ShieldCheck, Globe, Heart, Leaf } from 'lucide-react';

const TrustSection = () => {
    const badges = [
        {
            icon: <ShieldCheck size={48} />,
            title: "FDA Certified",
            desc: "Food and Drug Administration has certified all biological formulations for our skin products and toys."
        },
        {
            icon: <Globe size={48} />,
            title: "Make in India",
            desc: "Every offering in our product line is derived from our nature-enriched land, inspired and derived in India."
        },
        {
            icon: <Heart size={48} />,
            title: "Cruelty-Free",
            desc: "Every care under Unique Touch certified Animal cruelty-free to support natural sustainability."
        },
        {
            icon: <Leaf size={48} />,
            title: "Plant-based Formulations",
            desc: "We have replaced every formulation with plant-based articulations derived from golden ingredients."
        }
    ];

    return (
        <section className="trust-section">
            <div className="container">
                <div className="trust-grid">
                    {badges.map((badge, index) => (
                        <div key={index} className="trust-item">
                            <div className="trust-icon-circle">
                                {badge.icon}
                            </div>
                            <h4>{badge.title}</h4>
                            <p>{badge.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TrustSection;
