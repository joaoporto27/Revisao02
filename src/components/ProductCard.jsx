import React from "react";
import Image from "next/image";
import styles from "../styles/ProductCard.module.css";

export default function ProductCard({ product }) {
  return (
    <div className={styles.productCard}>
      <div className={styles.productImage}>
        {product.image ? (
          <Image
            src={product.image}
            alt={product.title}
            width={300}
            height={200}
            style={{ objectFit: "cover", borderRadius: 4 }}
          />
        ) : (
          <span>{product.title.split(" ")[0]}</span>
        )}
      </div>
      <div className={styles.productTitle}>{product.title}</div>
      <div className={styles.productPrice}>{product.price}</div>
      <div className={styles.productDescription}>{product.description}</div>
      <div className={styles.productRating}>
        <span className={styles.stars}>⭐⭐⭐⭐⭐</span>
        <span>
          ({product.rating.count}) - {product.rating.reviews.toLocaleString()} avaliações
        </span>
      </div>
    </div>
  );
}
