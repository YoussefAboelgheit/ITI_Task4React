import { useState } from "react";

const TRUNCATE_LENGTH = 80;

const ProductCard = ({ product }) => {
    const [expanded, setExpanded] = useState(false);
    const desc = product.description || "";
    const isLong = desc.length > TRUNCATE_LENGTH;
    const displayText =
        expanded || !isLong ? desc : desc.slice(0, TRUNCATE_LENGTH) + "...";

    return (
        <div className="card">
            <div className="card-image-wrap">
                <img src={product.thumbnail} alt={product.title} loading="lazy" />
                <span className="card-badge">{product.category}</span>
                <span className="card-price">${product.price}</span>
            </div>
            <div className="card-body">
                <h3 className="card-title">{product.title}</h3>
                <div className="card-rating">
                    {"★".repeat(Math.round(product.rating))}
                    {"☆".repeat(5 - Math.round(product.rating))}
                    <span className="rating-num">{product.rating}</span>
                </div>
                <p className="card-desc">
                    {displayText}
                    {isLong && (
                        <button
                            className="toggle-btn"
                            onClick={() => setExpanded((v) => !v)}
                        >
                            {expanded ? " Show Less" : " Show More"}
                        </button>
                    )}
                </p>
            </div>
        </div>
    );
};

export default ProductCard;